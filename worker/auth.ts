// Đăng nhập bằng cookie cho Tocfl và Tocfl_Admin (khi NEXT_PUBLIC_DB_PROVIDER=api), dữ liệu ở Supabase
// (bảng users / roles / user_roles / user_activities, xem supabase/auth-schema.sql, KHÔNG có FK).
// Refresh token nằm ở Redis (REDIS_URL), không còn bảng refresh_tokens. Nhật ký hoạt động: worker/logs.ts.
//
// Cookie (HttpOnly, Secure, trình duyệt không đọc được bằng JS):
//   access-token   JWT HS256 ký bằng JWT_SECRET, sống 15 phút, Path=/
//   refresh-token  chuỗi ngẫu nhiên, sống 30 ngày, Path=/api/auth; Redis chỉ lưu SHA-256; mỗi lần làm mới thì xoay vòng
//                  (token cũ bị dùng lại = nghi bị lộ -> thu hồi mọi phiên của user đó)
//
// Khoá Redis (tiền tố tocfl:):
//   tocfl:rt:<sha256>   "u:<userId>" token còn dùng được | "x:<userId>" đã xoay vòng (giữ lại để bắt dùng lại); TTL 30 ngày
//   tocfl:urt:<userId>  SET các sha256 còn dùng được của user, để thu hồi mọi phiên
//
// Worker nói chuyện với Supabase bằng SUPABASE_SECRET_KEY (bỏ qua RLS); bảng đóng hoàn toàn với anon.
import { countLegacy, deleteLegacy, insertLogs, readLegacy, usageMonthly, type ActivityRow, type Sb } from "./logs";
import { hashPassword, randomToken, sha256Hex, signJwt, verifyJwt, verifyPassword, type AccessClaims } from "./crypto";
import { withRedis } from "./redis";

export interface AuthEnv {
  SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
  /** Khoá ký access-token (Secret runtime của Worker), ít nhất 32 ký tự ngẫu nhiên. */
  JWT_SECRET?: string;
  /** Redis lưu refresh token (Secret runtime): redis://default:<mật khẩu>@<host>:<port>, rediss:// nếu bật TLS. */
  REDIS_URL?: string;
}

const ACCESS_TTL = 15 * 60; // giây
const REFRESH_TTL = 30 * 24 * 3600;
export const ACCESS_COOKIE = "access-token";
export const REFRESH_COOKIE = "refresh-token";
const REFRESH_PATH = "/api/auth";

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
/** Id tab được đếm (cùng TAB_IDS trong src/lib/usage-stats.ts). */
const TAB_IDS = new Set(["dict", "topic", "grammar", "speak", "radicals", "translate"]);
export const ROLE_NAMES = ["Admin", "Student"] as const;
type RoleName = (typeof ROLE_NAMES)[number];

// ---------- Trả lời ----------

type Cors = (request: Request) => Record<string, string>;

export class ApiError extends Error {
  constructor(
    public status: number,
    public code: string,
  ) {
    super(code);
  }
}

function reply(request: Request, cors: Cors, body: unknown, status = 200, cookies: string[] = []): Response {
  const headers = new Headers({ "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...cors(request) });
  for (const c of cookies) headers.append("Set-Cookie", c);
  return new Response(JSON.stringify(body), { status, headers });
}

// ---------- Cookie ----------

export function readCookie(request: Request, name: string): string | null {
  for (const part of (request.headers.get("Cookie") ?? "").split(";")) {
    const i = part.indexOf("=");
    if (i > 0 && part.slice(0, i).trim() === name) return decodeURIComponent(part.slice(i + 1).trim());
  }
  return null;
}

const cookie = (name: string, value: string, maxAge: number, path: string, sameSite: "Lax" | "Strict") =>
  `${name}=${encodeURIComponent(value)}; Max-Age=${maxAge}; Path=${path}; HttpOnly; Secure; SameSite=${sameSite}`;

const accessCookie = (token: string) => cookie(ACCESS_COOKIE, token, ACCESS_TTL, "/", "Lax");
const refreshCookie = (token: string) => cookie(REFRESH_COOKIE, token, REFRESH_TTL, REFRESH_PATH, "Strict");
const clearCookies = () => [cookie(ACCESS_COOKIE, "", 0, "/", "Lax"), cookie(REFRESH_COOKIE, "", 0, REFRESH_PATH, "Strict")];

// ---------- Supabase (PostgREST) ----------

function sbConfig(env: AuthEnv): { url: string; key: string; secret: string } {
  const url = (env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "").replace(/\/+$/, "");
  if (!url || !env.SUPABASE_SECRET_KEY || !env.JWT_SECRET || env.JWT_SECRET.length < 32) throw new ApiError(503, "not_configured");
  return { url, key: env.SUPABASE_SECRET_KEY, secret: env.JWT_SECRET };
}

async function sb<T>(env: AuthEnv, path: string, init: { method?: string; body?: unknown; prefer?: string } = {}): Promise<T> {
  const { url, key } = sbConfig(env);
  const headers: Record<string, string> = { apikey: key, Authorization: `Bearer ${key}`, "Content-Type": "application/json" };
  if (init.prefer) headers.Prefer = init.prefer;
  const res = await fetch(`${url}/rest/v1/${path}`, {
    method: init.method ?? "GET",
    headers,
    body: init.body === undefined ? undefined : JSON.stringify(init.body),
  });
  const text = await res.text();
  if (!res.ok) {
    const err = (text ? JSON.parse(text) : {}) as { code?: string; message?: string };
    if (err.code === "23505") throw new ApiError(409, "email_exists");
    console.error("supabase", path.split("?")[0], res.status, err.code, err.message);
    throw new ApiError(502, "upstream");
  }
  return (text ? JSON.parse(text) : null) as T;
}

const rpc = <T>(env: AuthEnv, fn: string, args: Record<string, unknown>) => sb<T>(env, `rpc/${fn}`, { method: "POST", body: args });

type AuthUserRow = {
  id: number;
  status: string;
  email: string;
  fullname: string | null;
  date_of_birth: string | null;
  password_hash: string | null;
  token_version: number;
  created_at: string;
  roles: string[];
};

async function loadUser(env: AuthEnv, by: { id?: number; email?: string }): Promise<AuthUserRow | null> {
  const rows = await rpc<AuthUserRow[]>(env, "auth_user", { p_id: by.id ?? null, p_email: by.email ?? null });
  return rows?.[0] ?? null;
}

const clientIp = (request: Request) => request.headers.get("CF-Connecting-IP") ?? request.headers.get("X-Forwarded-For")?.split(",")[0]?.trim() ?? null;

/** PostgREST gắn sẵn env, cho worker/logs.ts. */
const logsDb = (env: AuthEnv): Sb => (path, init) => sb(env, path, init);

/** App Tocfl_Admin (desktop) gọi Worker qua proxy luôn gửi User-Agent này (Tocfl_Admin/desktop/src/session-proxy.js). */
const fromAdminApp = (request: Request) => request.headers.get("User-Agent") === "MaomiAdmin";

/**
 * Ghi log; lỗi ghi log không được làm hỏng việc chính.
 * user_activities chỉ ghi hoạt động trên site Tocfl: app Admin (đăng nhập, đăng xuất, thao tác quản trị) không ghi.
 */
async function logActivity(env: AuthEnv, request: Request, rows: ActivityRow[]): Promise<void> {
  if (!rows.length || fromAdminApp(request)) return;
  try {
    await insertLogs(logsDb(env), rows, clientIp(request));
  } catch (e) {
    console.warn("log", e instanceof Error ? e.message : e);
  }
}

// ---------- Phiên ----------

/** Thông tin trả về cho giao diện (không bao giờ có password_hash). */
const publicUser = (u: AuthUserRow) => ({
  id: u.id,
  email: u.email,
  fullname: u.fullname,
  dateOfBirth: u.date_of_birth,
  roles: u.roles,
  createdAt: u.created_at,
});

async function issueAccess(env: AuthEnv, u: AuthUserRow): Promise<string> {
  const now = Math.floor(Date.now() / 1000);
  const claims: AccessClaims = {
    sub: String(u.id),
    email: u.email,
    roles: u.roles,
    tv: u.token_version,
    iat: now,
    exp: now + ACCESS_TTL,
  };
  return signJwt(claims, sbConfig(env).secret);
}

// ---------- Refresh token trong Redis ----------

const RK = "tocfl:";

function redisUrl(env: AuthEnv): string {
  if (!env.REDIS_URL) throw new ApiError(503, "not_configured");
  return env.REDIS_URL;
}

// Xoay vòng trong MỘT lệnh (Lua chạy nguyên khối, hai tab làm mới cùng lúc không lọt được cả hai).
// Trả userId, hoặc nil nếu token không có / đã hết hạn / đã bị dùng (khi đó thu hồi mọi phiên của user).
const ROTATE_LUA = `
local v = redis.call('GET', KEYS[1])
if not v then return false end
local state, uid = string.sub(v, 1, 1), string.sub(v, 3)
local set = ARGV[4] .. 'urt:' .. uid
if state ~= 'u' then
  for _, h in ipairs(redis.call('SMEMBERS', set)) do redis.call('DEL', ARGV[4] .. 'rt:' .. h) end
  redis.call('DEL', set)
  return false
end
redis.call('SET', KEYS[1], 'x:' .. uid, 'KEEPTTL')
redis.call('SET', KEYS[2], 'u:' .. uid, 'EX', ARGV[3])
redis.call('SREM', set, ARGV[1])
redis.call('SADD', set, ARGV[2])
redis.call('EXPIRE', set, ARGV[3])
return tonumber(uid)`;

// Đăng xuất một phiên.
const DROP_LUA = `
local v = redis.call('GET', KEYS[1])
if not v then return 0 end
redis.call('DEL', KEYS[1])
redis.call('SREM', ARGV[2] .. 'urt:' .. string.sub(v, 3), ARGV[1])
return 1`;

// Thu hồi mọi phiên của một user, trả số phiên còn sống đã xoá.
const DROP_ALL_LUA = `
local hs = redis.call('SMEMBERS', KEYS[1])
for _, h in ipairs(hs) do redis.call('DEL', ARGV[1] .. 'rt:' .. h) end
redis.call('DEL', KEYS[1])
return #hs`;

async function storeRefresh(env: AuthEnv, userId: number, token: string): Promise<void> {
  const h = await sha256Hex(token);
  await withRedis(redisUrl(env), (r) =>
    r.pipeline([
      ["SET", `${RK}rt:${h}`, `u:${userId}`, "EX", REFRESH_TTL],
      ["SADD", `${RK}urt:${userId}`, h],
      ["EXPIRE", `${RK}urt:${userId}`, REFRESH_TTL],
    ]),
  );
}

async function rotateRefresh(env: AuthEnv, oldToken: string, newToken: string): Promise<number | null> {
  const [oldH, newH] = await Promise.all([sha256Hex(oldToken), sha256Hex(newToken)]);
  const res = await withRedis(redisUrl(env), (r) =>
    r.cmd("EVAL", ROTATE_LUA, 2, `${RK}rt:${oldH}`, `${RK}rt:${newH}`, oldH, newH, REFRESH_TTL, RK),
  );
  return typeof res === "number" ? res : null;
}

async function dropRefresh(env: AuthEnv, token: string): Promise<void> {
  const h = await sha256Hex(token);
  await withRedis(redisUrl(env), (r) => r.cmd("EVAL", DROP_LUA, 1, `${RK}rt:${h}`, h, RK));
}

/** Thu hồi mọi phiên: tăng token_version (access-token cũ hết hiệu lực ở requireUser) và xoá refresh token trong Redis. */
async function revokeSessions(env: AuthEnv, userId: number): Promise<number> {
  await rpc(env, "revoke_user_sessions", { p_user_id: userId });
  const n = await withRedis(redisUrl(env), (r) => r.cmd("EVAL", DROP_ALL_LUA, 1, `${RK}urt:${userId}`, RK));
  return typeof n === "number" ? n : 0;
}

async function newSession(env: AuthEnv, u: AuthUserRow): Promise<string[]> {
  const refresh = randomToken();
  await storeRefresh(env, u.id, refresh);
  return [accessCookie(await issueAccess(env, u)), refreshCookie(refresh)];
}

/** Người gọi theo cookie access-token (chỉ kiểm chữ ký + hạn, không tốn lượt gọi DB). */
export async function sessionFromCookie(request: Request, env: AuthEnv): Promise<AccessClaims | null> {
  const token = readCookie(request, ACCESS_COOKIE);
  if (!token) return null;
  const { secret } = sbConfig(env);
  return verifyJwt(token, secret);
}

/** Như sessionFromCookie nhưng hỏi lại DB: user còn active, token_version khớp. Dùng cho việc nhạy cảm. */
async function requireUser(request: Request, env: AuthEnv, opts: { admin?: boolean } = {}): Promise<AuthUserRow> {
  const claims = await sessionFromCookie(request, env);
  if (!claims) throw new ApiError(401, "unauthenticated");
  const u = await loadUser(env, { id: Number(claims.sub) });
  if (!u || u.status !== "active" || u.token_version !== claims.tv) throw new ApiError(401, "unauthenticated");
  if (opts.admin && !u.roles.includes("Admin")) throw new ApiError(403, "forbidden");
  return u;
}

async function readBody(request: Request): Promise<Record<string, unknown>> {
  const parsed: unknown = await request.json().catch(() => null);
  if (typeof parsed !== "object" || parsed === null || Array.isArray(parsed)) throw new ApiError(400, "bad_request");
  return parsed as Record<string, unknown>;
}

const str = (v: unknown, max = 255) => (typeof v === "string" && v.trim().length <= max ? v.trim() : null);
const validPassword = (v: unknown): v is string => typeof v === "string" && v.length >= 6 && v.length <= 128;

// ---------- /api/auth/* ----------

async function login(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const body = await readBody(request);
  const email = str(body.email, 255)?.toLowerCase() ?? "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!EMAIL_RE.test(email) || !password || password.length > 128) throw new ApiError(400, "bad_request");

  const u = await loadUser(env, { email });
  const ok = await verifyPassword(password, u?.password_hash ?? null);
  if (!u || !ok) {
    if (u) await logActivity(env, request, [{ user_id: u.id, activity: "login_failed" }]);
    throw new ApiError(401, "invalid_credentials");
  }
  if (u.status !== "active") throw new ApiError(403, "user_disabled");

  const cookies = await newSession(env, u);
  await sb(env, `users?id=eq.${u.id}`, { method: "PATCH", body: { last_login_at: new Date().toISOString() }, prefer: "return=minimal" });
  await logActivity(env, request, [{ user_id: u.id, activity: "login" }]);
  return reply(request, cors, { user: publicUser(u) }, 200, cookies);
}

async function refresh(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const old = readCookie(request, REFRESH_COOKIE);
  if (!old) return reply(request, cors, { error: "unauthenticated" }, 401, clearCookies());
  const next = randomToken();
  const userId = await rotateRefresh(env, old, next);
  const u = userId ? await loadUser(env, { id: userId }) : null;
  if (!u || u.status !== "active") {
    if (u) await revokeSessions(env, u.id); // user đã bị khoá: không cấp tiếp, xoá luôn các phiên còn lại
    return reply(request, cors, { error: "unauthenticated" }, 401, clearCookies());
  }
  return reply(request, cors, { user: publicUser(u) }, 200, [accessCookie(await issueAccess(env, u)), refreshCookie(next)]);
}

async function logout(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const token = readCookie(request, REFRESH_COOKIE);
  const claims = await sessionFromCookie(request, env).catch(() => null);
  if (token) await dropRefresh(env, token).catch((e) => console.warn("logout", e instanceof Error ? e.message : e));
  if (claims) await logActivity(env, request, [{ user_id: Number(claims.sub), activity: "logout" }]);
  return reply(request, cors, { ok: true }, 200, clearCookies());
}

async function me(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const u = await requireUser(request, env);
  return reply(request, cors, { user: publicUser(u) });
}

/** Chỉ Admin tự đổi mật khẩu của mình; Student không có quyền (mật khẩu do Admin đặt). */
async function changePassword(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const u = await requireUser(request, env, { admin: true });
  const body = await readBody(request);
  if (typeof body.currentPassword !== "string" || !validPassword(body.newPassword)) throw new ApiError(400, "bad_request");
  if (body.newPassword === body.currentPassword) throw new ApiError(400, "same_password");
  if (!(await verifyPassword(body.currentPassword, u.password_hash))) throw new ApiError(403, "wrong_password");

  await sb(env, `users?id=eq.${u.id}`, {
    method: "PATCH",
    body: { password_hash: await hashPassword(body.newPassword), modified_by: u.id },
    prefer: "return=minimal",
  });
  // Đăng xuất mọi máy khác, cấp phiên mới cho máy này
  await revokeSessions(env, u.id);
  const fresh = (await loadUser(env, { id: u.id }))!;
  const cookies = await newSession(env, fresh);
  await logActivity(env, request, [{ user_id: u.id, activity: "password_change" }]);
  return reply(request, cors, { user: publicUser(fresh) }, 200, cookies);
}

// ---------- /api/activity: Tocfl gửi số lượt vào tab ----------

async function activity(request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const u = await requireUser(request, env);
  const body = await readBody(request);
  const tabs = typeof body.tabs === "object" && body.tabs !== null ? (body.tabs as Record<string, unknown>) : {};
  const rows: ActivityRow[] = [];
  for (const [tab, n] of Object.entries(tabs)) {
    if (!TAB_IDS.has(tab) || typeof n !== "number" || !Number.isInteger(n) || n < 1 || n > 500) throw new ApiError(400, "bad_request");
    for (let i = 0; i < n; i++) rows.push({ user_id: u.id, activity: "tab_open", resource: tab });
  }
  await logActivity(env, request, rows);
  return reply(request, cors, { ok: true, logged: rows.length });
}

// ---------- /api/admin/* (chỉ role Admin) ----------

type AdminUserRow = {
  id: number;
  status: string;
  email: string;
  fullname: string | null;
  date_of_birth: string | null;
  last_login_at: string | null;
  firebase_uid: string | null;
  created_by: number | null;
  created_at: string;
  modified_by: number | null;
  modified_at: string;
  roles: string[];
};

const readRole = (v: unknown): RoleName | null => (ROLE_NAMES.includes(v as RoleName) ? (v as RoleName) : null);
const readId = (v: unknown) => (typeof v === "number" && Number.isInteger(v) && v > 0 ? v : null);

async function targetUser(env: AuthEnv, body: Record<string, unknown>): Promise<AuthUserRow> {
  const id = readId(body.id);
  const email = str(body.email)?.toLowerCase();
  const u = id ? await loadUser(env, { id }) : email ? await loadUser(env, { email }) : null;
  if (!id && !email) throw new ApiError(400, "bad_request");
  if (!u) throw new ApiError(404, "user_not_found");
  return u;
}

async function adminRoute(path: string, request: Request, env: AuthEnv, cors: Cors): Promise<Response> {
  const admin = await requireUser(request, env, { admin: true });
  const ok = (body: unknown) => reply(request, cors, body);

  if (request.method === "GET") {
    const url = new URL(request.url);
    switch (path) {
      case "users":
        return ok({ users: await rpc<AdminUserRow[]>(env, "auth_list_users", {}) });
      case "usage": {
        const [rows, users] = await Promise.all([usageMonthly(logsDb(env)), sb<{ id: number; email: string }[]>(env, "users?select=id,email")]);
        return ok({ rows, users });
      }
      case "legacy-logs": {
        // Log cũ chuyển từ Firebase (activity bắt đầu bằng "legacy:"), phân trang theo id
        const after = Math.max(0, Number(url.searchParams.get("after")) || 0);
        const limit = Math.min(1000, Math.max(1, Number(url.searchParams.get("limit")) || 500));
        if (url.searchParams.get("count") === "1") return ok({ count: await countLegacy(logsDb(env)) });
        return ok({ rows: await readLegacy(logsDb(env), after, limit) });
      }
    }
    throw new ApiError(404, "not_found");
  }

  if (request.method !== "POST") throw new ApiError(405, "method");
  const body = await readBody(request);

  switch (path) {
    case "users/create": {
      const email = str(body.email)?.toLowerCase() ?? "";
      const role = readRole(body.role ?? "Student");
      const dob = body.dateOfBirth ?? null;
      if (!EMAIL_RE.test(email) || !validPassword(body.password) || !role || (dob !== null && (typeof dob !== "string" || !DATE_RE.test(dob)))) {
        throw new ApiError(400, "bad_request");
      }
      const [row] = await sb<{ id: number }[]>(env, "users?select=id", {
        method: "POST",
        body: {
          email,
          fullname: str(body.fullname) || null,
          date_of_birth: dob,
          password_hash: await hashPassword(body.password),
          created_by: admin.id,
          modified_by: admin.id,
        },
        prefer: "return=representation",
      });
      await rpc(env, "set_user_role", { p_user_id: row.id, p_role: role });
      return ok({ id: row.id });
    }

    case "users/update": {
      const u = await targetUser(env, body);
      const patch: Record<string, unknown> = { modified_by: admin.id };
      if ("fullname" in body) patch.fullname = str(body.fullname) || null;
      if ("dateOfBirth" in body) {
        const dob = body.dateOfBirth;
        if (dob !== null && (typeof dob !== "string" || !DATE_RE.test(dob))) throw new ApiError(400, "bad_request");
        patch.date_of_birth = dob;
      }
      let revoke = false;
      if ("status" in body) {
        if (body.status !== "active" && body.status !== "disabled") throw new ApiError(400, "bad_request");
        if (u.id === admin.id && body.status !== "active") throw new ApiError(400, "self");
        patch.status = body.status;
        revoke = body.status === "disabled";
      }
      await sb(env, `users?id=eq.${u.id}`, { method: "PATCH", body: patch, prefer: "return=minimal" });
      if ("role" in body) {
        const role = readRole(body.role);
        if (!role) throw new ApiError(400, "bad_request");
        if (u.id === admin.id && role !== "Admin") throw new ApiError(400, "self");
        await rpc(env, "set_user_role", { p_user_id: u.id, p_role: role });
        revoke = true; // vai trò nằm trong access-token: buộc cấp lại
      }
      if (revoke) await revokeSessions(env, u.id);
      return ok({ ok: true });
    }

    case "users/reset-password": {
      const u = await targetUser(env, body);
      if (!validPassword(body.password)) throw new ApiError(400, "bad_request");
      await sb(env, `users?id=eq.${u.id}`, {
        method: "PATCH",
        body: { password_hash: await hashPassword(body.password), modified_by: admin.id },
        prefer: "return=minimal",
      });
      await revokeSessions(env, u.id);
      return ok({ ok: true });
    }

    case "users/delete": {
      // Xoá cứng user và MỌI thứ liên quan: phiên trong Redis, rồi user, user_roles, user_activities trong một giao dịch.
      const id = readId(body.id);
      const email = str(body.email)?.toLowerCase();
      if (!id && !email) throw new ApiError(400, "bad_request");
      const u = id ? await loadUser(env, { id }) : await loadUser(env, { email });
      if (!u) return ok({ ok: true, deleted: null });
      if (u.id === admin.id) throw new ApiError(400, "self");
      const tokens = await revokeSessions(env, u.id);
      const counts = { ...(await rpc<Record<string, number>[]>(env, "auth_delete_user", { p_user_id: u.id }))[0], deleted_tokens: tokens };
      return ok({ ok: true, deleted: counts });
    }

    case "legacy-logs/delete": {
      const ids = Array.isArray(body.ids) ? body.ids.filter((v): v is number => readId(v) !== null).slice(0, 1000) : [];
      if (!ids.length) throw new ApiError(400, "bad_request");
      await deleteLegacy(logsDb(env), ids);
      return ok({ ok: true });
    }
  }
  throw new ApiError(404, "not_found");
}

// ---------- Định tuyến ----------

/** Origin của trang gọi phải là chính site hoặc localhost (chống CSRF). Không có Origin = không phải trình duyệt (proxy của app Admin). */
function originAllowed(request: Request): boolean {
  const origin = request.headers.get("Origin");
  if (!origin) return true;
  if (origin === new URL(request.url).origin) return true;
  return /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

/** Trả Response nếu đường dẫn thuộc phần này, null nếu không. */
export async function handleAuthApi(request: Request, env: AuthEnv, cors: Cors): Promise<Response | null> {
  const { pathname } = new URL(request.url);
  const isAuth = pathname.startsWith("/api/auth/");
  const isAdmin = pathname.startsWith("/api/admin/");
  if (!isAuth && !isAdmin && pathname !== "/api/activity") return null;
  if (request.method === "OPTIONS") return new Response(null, { status: 204, headers: cors(request) });

  try {
    if (!originAllowed(request)) throw new ApiError(403, "bad_origin");
    if (isAdmin) return await adminRoute(pathname.slice("/api/admin/".length), request, env, cors);

    const routes: Record<string, { method: string; run: (r: Request, e: AuthEnv, c: Cors) => Promise<Response> }> = {
      "/api/auth/login": { method: "POST", run: login },
      "/api/auth/refresh": { method: "POST", run: refresh },
      "/api/auth/logout": { method: "POST", run: logout },
      "/api/auth/me": { method: "GET", run: me },
      "/api/auth/change-password": { method: "POST", run: changePassword },
      "/api/activity": { method: "POST", run: activity },
    };
    const route = routes[pathname];
    if (!route) throw new ApiError(404, "not_found");
    if (request.method !== route.method) throw new ApiError(405, "method");
    return await route.run(request, env, cors);
  } catch (e) {
    if (e instanceof ApiError) return reply(request, cors, { error: e.code }, e.status);
    console.error("auth api", pathname, e instanceof Error ? e.message : e);
    return reply(request, cors, { error: "upstream" }, 502);
  }
}
