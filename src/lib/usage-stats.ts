import { db, type SessionUser as User } from "@/lib/db";

// Đếm số lần đăng nhập và số lần vào từng tab của mỗi học viên, gộp vào MỘT document UsageStats_TOCFL/{email}:
//   { email, logins, tabs: { dict, topic, grammar, speak, radicals, translate },
//     months: { "YYYY-MM": { logins, tabs: { ... } } }, lastMonth: "YYYY-MM" }
// logins / tabs là tổng từ trước tới nay; months tách cùng số đó theo tháng (giờ máy học viên) để Admin lọc theo tháng / năm.
// Mỗi lần ghi chỉ đụng MỘT tháng và ghi tháng đó vào lastMonth: Rules dùng lastMonth để kiểm tra tháng được ghi.
// App quản trị (Tocfl_Admin) đọc đúng cấu trúc này, Rules (Tocfl_Admin/firestore.rules) kiểm tra nó.
// Không ghi mốc giờ, từ khoá hay nhật ký từng thao tác.
//
// Số đếm cộng dồn trong localStorage (theo uid) rồi gửi gộp một lần, nên mỗi phiên chỉ tốn khoảng 1–3 lượt ghi.
// Ghi qua db.usage.increment() (lib/db): Firestore setDoc merge + increment(), hoặc hàm RPC usage_stats_increment của Supabase.
// Không ghi gì lúc đóng tab: phần chưa gửi nằm lại trong localStorage, lần mở sau gửi tiếp.
export const TAB_IDS = ["dict", "topic", "grammar", "speak", "radicals", "translate"] as const;
export type TabId = (typeof TAB_IDS)[number];

type Counts = { logins: number; tabs: Partial<Record<TabId, number>> };
/** Số đếm chưa gửi, tách theo tháng: "YYYY-MM" -> số đếm. */
type Pending = Record<string, Counts>;

const FIRST_FLUSH_MS = 30_000; // lần gửi đầu sau khi mở trang; cũng là khoảng gom tối thiểu
const FLUSH_INTERVAL_MS = 10 * 60_000;

// Giữ dưới trần của Tocfl_Admin/firestore.rules (logins +50, mỗi tab +500 trong một lần ghi, tính cho tổng của mọi tháng
// gửi trong lần đó nên từng tháng cũng dưới trần). Phần dư để lần gửi sau.
const MAX_LOGINS_PER_FLUSH = 40;
const MAX_TAB_PER_FLUSH = 400;
// localStorage sửa được bằng tay: số vô lý thì cắt bớt
const MAX_PENDING = 5_000;

// --- Số đếm chưa gửi (localStorage, theo uid) ---

const PENDING_PREFIX = "usagePending:";
/** Dự phòng khi trình duyệt chặn localStorage: vẫn đếm được trong lúc trang còn mở. */
const memoryPending = new Map<string, string>();

const isEmpty = (c: Counts) => !c.logins && TAB_IDS.every((id) => !c.tabs[id]);
const isEmptyPending = (p: Pending) => Object.values(p).every(isEmpty);

const toCount = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) && v >= 1 ? Math.min(Math.floor(v), MAX_PENDING) : 0;

const MONTH_RE = /^20\d{2}-(0[1-9]|1[0-2])$/;
const pad2 = (n: number) => String(n).padStart(2, "0");

/** Tháng theo giờ máy học viên, dạng "YYYY-MM". `offset`: lùi / tiến bao nhiêu tháng. */
function monthKey(offset = 0, now = new Date()): string {
  const d = new Date(now.getFullYear(), now.getMonth() + offset, 1);
  return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}`;
}

function toCounts(data: unknown): Counts {
  const raw = (data ?? {}) as { logins?: unknown; tabs?: Record<string, unknown> };
  const counts: Counts = { logins: toCount(raw.logins), tabs: {} };
  for (const id of TAB_IDS) {
    const n = toCount(raw.tabs?.[id]);
    if (n) counts.tabs[id] = n;
  }
  return counts;
}

function addCounts(into: Counts, delta: Counts): void {
  into.logins += delta.logins;
  for (const id of TAB_IDS) {
    const n = delta.tabs[id];
    if (n) into.tabs[id] = (into.tabs[id] ?? 0) + n;
  }
}

function mergePending(into: Pending, delta: Pending): void {
  for (const [month, counts] of Object.entries(delta)) {
    if (isEmpty(counts)) continue;
    addCounts((into[month] ??= { logins: 0, tabs: {} }), counts);
  }
}

function loadPending(uid: string): Pending {
  const key = PENDING_PREFIX + uid;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    // localStorage bị chặn: dùng bản trong bộ nhớ
  }
  const pending: Pending = {};
  try {
    const data = JSON.parse(raw ?? memoryPending.get(key) ?? "null");
    if (data && typeof data === "object" && data.months && typeof data.months === "object") {
      for (const [month, counts] of Object.entries(data.months as Record<string, unknown>)) {
        if (MONTH_RE.test(month)) mergePending(pending, { [month]: toCounts(counts) });
      }
    } else if (data) {
      // Bản cũ chưa tách tháng ({ logins, tabs }): tính vào tháng này
      mergePending(pending, { [monthKey()]: toCounts(data) });
    }
  } catch {
    // Nội dung hỏng: coi như chưa có gì, lần ghi sau sẽ thay bằng dữ liệu đúng
  }
  return pending;
}

function savePending(uid: string, pending: Pending): void {
  const key = PENDING_PREFIX + uid;
  const months = Object.fromEntries(Object.entries(pending).filter(([, c]) => !isEmpty(c)));
  const raw = Object.keys(months).length ? JSON.stringify({ months }) : null;
  memoryPending.delete(key);
  try {
    if (raw === null) localStorage.removeItem(key);
    else localStorage.setItem(key, raw);
  } catch {
    // Không ghi được (bị chặn, đầy): giữ số đếm trong bộ nhớ, xoá bản cũ nếu được để không gửi trùng
    if (raw !== null) memoryPending.set(key, raw);
    try {
      localStorage.removeItem(key);
    } catch {
      // Bị chặn hẳn
    }
  }
}

/** Cộng thêm vào số chưa gửi; không ghi rõ tháng thì tính vào tháng hiện tại. */
function addPending(uid: string, delta: Counts | Pending): void {
  const pending = loadPending(uid);
  mergePending(pending, "logins" in delta ? { [monthKey()]: delta as Counts } : (delta as Pending));
  savePending(uid, pending);
}

/**
 * Lấy ra phần sẽ gửi (đồng bộ, để hai tab trình duyệt không gửi trùng): MỘT tháng, cũ nhất trước; phần vượt trần
 * và các tháng khác để lần gửi sau. Rules chỉ nhận tháng trước, tháng này và tháng sau: tháng cũ hơn (học viên lâu
 * không mở trang) gộp vào tháng trước.
 */
function takePending(uid: string): { month: string; counts: Counts } | null {
  const rest = loadPending(uid);
  const oldest = monthKey(-1);
  for (const month of Object.keys(rest)) {
    if (month >= oldest) continue;
    mergePending(rest, { [oldest]: rest[month] });
    delete rest[month];
  }

  const month = Object.keys(rest)
    .filter((m) => !isEmpty(rest[m]))
    .sort()[0];
  if (!month) return null;
  const have = rest[month];
  const counts: Counts = { logins: Math.min(have.logins, MAX_LOGINS_PER_FLUSH), tabs: {} };
  have.logins -= counts.logins;
  for (const id of TAB_IDS) {
    const n = Math.min(have.tabs[id] ?? 0, MAX_TAB_PER_FLUSH);
    if (!n) continue;
    counts.tabs[id] = n;
    have.tabs[id] = (have.tabs[id] ?? 0) - n;
  }
  savePending(uid, rest);
  return { month, counts };
}

// --- Cờ "đã đếm trong phiên này" (sessionStorage, theo uid): tải lại trang không đếm thêm ---

/** clearAppCache() (lib/data.ts) giữ lại các khoá này khi dọn sessionStorage. */
export const SESSION_PREFIX = "usageSession:";
const memoryFlags = new Set<string>();

/** Trả true nếu đây là lần đầu trong phiên, đồng thời đánh dấu luôn. */
function markOnce(uid: string, what: "login" | "tab"): boolean {
  const key = `${SESSION_PREFIX}${uid}:${what}`;
  if (memoryFlags.has(key)) return false;
  memoryFlags.add(key);
  try {
    if (sessionStorage.getItem(key)) return false;
    sessionStorage.setItem(key, "1");
  } catch {
    // sessionStorage bị chặn: chỉ chống đếm trùng trong lúc trang còn mở
  }
  return true;
}

// --- Hẹn giờ gửi ---

let timer: ReturnType<typeof setTimeout> | null = null;
let lastFlush: number | null = null;
let queue: Promise<void> = Promise.resolve();

const isCurrent = (user: User) => db.auth.currentUser()?.uid === user.uid;

function clearTimer(): void {
  if (timer !== null) clearTimeout(timer);
  timer = null;
}

function scheduleFlush(user: User): void {
  if (timer !== null || isEmptyPending(loadPending(user.uid))) return;
  const wait = lastFlush === null ? 0 : lastFlush + FLUSH_INTERVAL_MS - Date.now();
  timer = setTimeout(() => {
    timer = null;
    void flushUsage(user);
  }, Math.max(FIRST_FLUSH_MS, wait));
}

async function sendPending(user: User): Promise<void> {
  // Đã đăng xuất hoặc đổi tài khoản thì không gửi: số đếm vẫn nằm trong localStorage của đúng uid này
  if (!user.email || !isCurrent(user) || isEmptyPending(loadPending(user.uid))) return;
  lastFlush = Date.now();
  let taken: { month: string; counts: Counts } | null = null;
  try {
    await db.usage.prepare();
    if (!isCurrent(user)) return;
    taken = takePending(user.uid); // từ đây tới lúc gửi (increment) không được có await
    if (!taken) return; // tab khác vừa gửi xong

    // Cùng số cộng vào tổng và vào tháng; chỉ đụng đúng tab / tháng có mặt
    await db.usage.increment(user.email.toLowerCase(), taken.month, taken.counts);
  } catch (e) {
    // Hết hạn mức, mất mạng, Rules từ chối: trả số đếm lại, đợi lượt sau (không báo học viên)
    if (taken) addPending(user.uid, { [taken.month]: taken.counts });
    console.warn("Chưa gửi được số lượt sử dụng, sẽ thử lại sau:", e);
  }
}

/** Gửi ngay phần chưa gửi (dùng lúc đăng xuất). Không bao giờ ném lỗi; nhiều lời gọi thì xếp hàng. */
export function flushUsage(user: User): Promise<void> {
  clearTimer();
  queue = queue
    .then(() => sendPending(user))
    .then(() => {
      if (isCurrent(user)) scheduleFlush(user);
    });
  return queue;
}

/** Gọi mỗi lần mở trang với tài khoản hợp lệ: chỉ lần đầu trong phiên được +1, đồng thời hẹn gửi phần còn sót. */
export function countLogin(user: User): void {
  if (!user.email) return;
  if (markOnce(user.uid, "login")) addPending(user.uid, { logins: 1, tabs: {} });
  scheduleFlush(user);
}

/** +1 cho tab vừa chuyển sang. */
export function countTab(user: User, tab: TabId): void {
  if (!user.email) return;
  addPending(user.uid, { logins: 0, tabs: { [tab]: 1 } });
  scheduleFlush(user);
}

/** +1 cho tab hiện ra lúc mở trang: mỗi phiên một lần, tải lại trang không đếm. */
export function countOpeningTab(user: User, tab: TabId): void {
  if (markOnce(user.uid, "tab")) countTab(user, tab);
}

/** Đăng xuất (kể cả bị buộc thoát) hoặc đổi tài khoản: bỏ cờ của các uid khác để lần đăng nhập sau được đếm. */
export function endOtherSessions(currentUid: string | null): void {
  const keep = currentUid === null ? null : `${SESSION_PREFIX}${currentUid}:`;
  const isStale = (key: string) => key.startsWith(SESSION_PREFIX) && (keep === null || !key.startsWith(keep));

  let ended = false;
  for (const key of [...memoryFlags]) {
    if (!isStale(key)) continue;
    memoryFlags.delete(key);
    ended = true;
  }
  try {
    for (const key of Object.keys(sessionStorage)) {
      if (isStale(key)) sessionStorage.removeItem(key);
    }
  } catch {
    // sessionStorage bị chặn
  }
  if (!ended) return;
  clearTimer();
  lastFlush = null;
}
