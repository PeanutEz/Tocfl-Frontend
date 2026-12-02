import type { User } from "firebase/auth";
import { firebaseAuth } from "./firebase";

// Đếm số lần đăng nhập và số lần vào từng tab của mỗi học viên, gộp vào MỘT document UsageStats_TOCFL/{email}:
//   { email, logins, tabs: { dict, topic, grammar, speak, radicals, translate } }
// App quản trị (Tocfl_Admin) đọc đúng cấu trúc này. Không ghi thời gian, từ khoá hay nhật ký từng thao tác.
//
// Số đếm cộng dồn trong localStorage (theo uid) rồi gửi gộp một lần, nên mỗi phiên chỉ tốn khoảng 1–3 lượt ghi Firestore.
// Không ghi gì lúc đóng tab: phần chưa gửi nằm lại trong localStorage, lần mở sau gửi tiếp.
const USAGE_COLLECTION = "UsageStats_TOCFL";

export const TAB_IDS = ["dict", "topic", "grammar", "speak", "radicals", "translate"] as const;
export type TabId = (typeof TAB_IDS)[number];

type Counts = { logins: number; tabs: Partial<Record<TabId, number>> };

const FIRST_FLUSH_MS = 30_000; // lần gửi đầu sau khi mở trang; cũng là khoảng gom tối thiểu
const FLUSH_INTERVAL_MS = 10 * 60_000;

// Giữ dưới trần của Tocfl_Admin/firestore.rules (logins +50, mỗi tab +500 trong một lần ghi). Phần dư để lần gửi sau.
const MAX_LOGINS_PER_FLUSH = 40;
const MAX_TAB_PER_FLUSH = 400;
// localStorage sửa được bằng tay: số vô lý thì cắt bớt
const MAX_PENDING = 5_000;

// --- Số đếm chưa gửi (localStorage, theo uid) ---

const PENDING_PREFIX = "usagePending:";
/** Dự phòng khi trình duyệt chặn localStorage: vẫn đếm được trong lúc trang còn mở. */
const memoryPending = new Map<string, string>();

const isEmpty = (c: Counts) => !c.logins && TAB_IDS.every((id) => !c.tabs[id]);

const toCount = (v: unknown) =>
  typeof v === "number" && Number.isFinite(v) && v >= 1 ? Math.min(Math.floor(v), MAX_PENDING) : 0;

function loadPending(uid: string): Counts {
  const key = PENDING_PREFIX + uid;
  let raw: string | null = null;
  try {
    raw = localStorage.getItem(key);
  } catch {
    // localStorage bị chặn: dùng bản trong bộ nhớ
  }
  const counts: Counts = { logins: 0, tabs: {} };
  try {
    const data = JSON.parse(raw ?? memoryPending.get(key) ?? "null");
    counts.logins = toCount(data?.logins);
    for (const id of TAB_IDS) {
      const n = toCount(data?.tabs?.[id]);
      if (n) counts.tabs[id] = n;
    }
  } catch {
    // Nội dung hỏng: coi như chưa có gì, lần ghi sau sẽ thay bằng dữ liệu đúng
  }
  return counts;
}

function savePending(uid: string, counts: Counts): void {
  const key = PENDING_PREFIX + uid;
  const raw = isEmpty(counts) ? null : JSON.stringify(counts);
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

function addPending(uid: string, delta: Counts): void {
  const counts = loadPending(uid);
  counts.logins += delta.logins;
  for (const id of TAB_IDS) {
    const n = delta.tabs[id];
    if (n) counts.tabs[id] = (counts.tabs[id] ?? 0) + n;
  }
  savePending(uid, counts);
}

/** Lấy ra phần sẽ gửi (đồng bộ, để hai tab trình duyệt không gửi trùng), phần vượt trần để lại. */
function takePending(uid: string): Counts {
  const rest = loadPending(uid);
  const taken: Counts = { logins: Math.min(rest.logins, MAX_LOGINS_PER_FLUSH), tabs: {} };
  rest.logins -= taken.logins;
  for (const id of TAB_IDS) {
    const have = rest.tabs[id] ?? 0;
    const n = Math.min(have, MAX_TAB_PER_FLUSH);
    if (!n) continue;
    taken.tabs[id] = n;
    rest.tabs[id] = have - n;
  }
  if (!isEmpty(taken)) savePending(uid, rest);
  return taken;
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

const isCurrent = (user: User) => firebaseAuth().currentUser?.uid === user.uid;

function clearTimer(): void {
  if (timer !== null) clearTimeout(timer);
  timer = null;
}

function scheduleFlush(user: User): void {
  if (timer !== null || isEmpty(loadPending(user.uid))) return;
  const wait = lastFlush === null ? 0 : lastFlush + FLUSH_INTERVAL_MS - Date.now();
  timer = setTimeout(() => {
    timer = null;
    void flushUsage(user);
  }, Math.max(FIRST_FLUSH_MS, wait));
}

async function sendPending(user: User): Promise<void> {
  // Đã đăng xuất hoặc đổi tài khoản thì không gửi: số đếm vẫn nằm trong localStorage của đúng uid này
  if (!user.email || !isCurrent(user) || isEmpty(loadPending(user.uid))) return;
  lastFlush = Date.now();
  let taken: Counts | null = null;
  try {
    const { doc, getFirestore, increment, setDoc } = await import("firebase/firestore/lite");
    if (!isCurrent(user)) return;
    taken = takePending(user.uid); // từ đây tới setDoc() không được có await
    if (isEmpty(taken)) return; // tab khác vừa gửi xong

    const email = user.email.toLowerCase();
    const tabs = Object.fromEntries(Object.entries(taken.tabs).map(([id, n]) => [id, increment(n)]));
    // merge + increment lồng trong `tabs` chỉ đụng tới đúng các tab có mặt, số của tab khác giữ nguyên
    await setDoc(
      doc(getFirestore(), USAGE_COLLECTION, email),
      {
        email,
        ...(taken.logins ? { logins: increment(taken.logins) } : {}),
        ...(Object.keys(tabs).length ? { tabs } : {}),
      },
      { merge: true },
    );
  } catch (e) {
    // Hết hạn mức, mất mạng, Rules từ chối: trả số đếm lại, đợi lượt sau (không báo học viên)
    if (taken) addPending(user.uid, taken);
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
