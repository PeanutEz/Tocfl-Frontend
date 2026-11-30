// Phiên đăng nhập học viên, cùng cách làm với Tocfl_Admin/worker/admin-auth.ts: token ký HMAC-SHA256 trong cookie HttpOnly.
// Mỗi lần kiểm tra đều đọc lại user trong Supabase (nhớ CACHE_MS): bị xoá hoặc đổi mật khẩu thì phiên hết hiệu lực.

import { rpc, type SessionRecord, type SupabaseEnv } from "./supabase";

export type SessionEnv = SupabaseEnv & {
  /** Khoá ký phiên, ít nhất 32 ký tự ngẫu nhiên. Đổi khoá thì mọi người phải đăng nhập lại. */
  SESSION_SECRET?: string;
};

export type SessionUser = { id: number; email: string; name: string | null };
const SESSION_TTL_S = 7 * 24 * 60 * 60;
const CACHE_MS = 10_000;

type Payload = { sub: number; pv: string; exp: number };

// Chạy local (http): không dùng được tiền tố __Host- và Secure trên mọi trình duyệt (Safari), nên đổi tên cookie.
// Trên Cloudflare hostname không bao giờ là localhost, nên luôn là cookie __Host- có Secure.
const LOCAL_HOSTS = new Set(["localhost", "127.0.0.1"]);
const isLocal = (request: Request) => {
  const url = new URL(request.url);
  return url.protocol === "http:" && LOCAL_HOSTS.has(url.hostname);
};
const cookieName = (request: Request) => (isLocal(request) ? "tocfl-session" : "__Host-tocfl-session");
const cookie = (request: Request, value: string, maxAge: number) =>
  `${cookieName(request)}=${value}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${maxAge}${isLocal(request) ? "" : "; Secure"}`;

export const sessionCookie = (request: Request, token: string) => cookie(request, token, SESSION_TTL_S);
export const clearedCookie = (request: Request) => cookie(request, "", 0);

function readCookie(request: Request): string {
  const prefix = `${cookieName(request)}=`;
  const part = (request.headers.get("Cookie") ?? "").split(/;\s*/).find((c) => c.startsWith(prefix));
  return part ? part.slice(prefix.length) : "";
}

/** Header Origin đúng là trang này. Local thì Next dev (cổng khác) chuyển tiếp tới nên nhận mọi cổng localhost. */
export function sameOrigin(request: Request): boolean {
  const origin = request.headers.get("Origin");
  if (!origin) return false;
  if (origin === new URL(request.url).origin) return true;
  return isLocal(request) && /^http:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin);
}

const encoder = new TextEncoder();

const b64url = (bytes: Uint8Array) =>
  btoa(String.fromCharCode(...bytes))
    .replace(/\+/g, "-")
    .replace(/\//g, "_")
    .replace(/=+$/, "");

function b64urlDecode(input: string): Uint8Array<ArrayBuffer> {
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(input.length / 4) * 4, "=");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

export const isSessionConfigured = (env: SessionEnv) => (env.SESSION_SECRET ?? "").length >= 32;

const hmacKey = (env: SessionEnv) =>
  crypto.subtle.importKey("raw", encoder.encode(env.SESSION_SECRET), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);

export const toIdentity = (u: SessionRecord): SessionUser => ({ id: u.id, email: u.email, name: u.fullname || null });

export async function createSession(env: SessionEnv, user: SessionRecord): Promise<string> {
  const payload: Payload = { sub: user.id, pv: user.pv, exp: Math.floor(Date.now() / 1000) + SESSION_TTL_S };
  const body = b64url(encoder.encode(JSON.stringify(payload)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(env), encoder.encode(body));
  return `${body}.${b64url(new Uint8Array(sig))}`;
}

async function verifySession(env: SessionEnv, token: string): Promise<Payload | null> {
  try {
    const parts = token.split(".");
    if (parts.length !== 2) return null;
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(env), b64urlDecode(parts[1]), encoder.encode(parts[0]));
    if (!ok) return null;
    const payload = JSON.parse(new TextDecoder().decode(b64urlDecode(parts[0]))) as Payload;
    return payload.exp > Date.now() / 1000 ? payload : null;
  } catch {
    return null;
  }
}

const cache = new Map<number, { user: SessionRecord | null; at: number }>();

/** Người đang đăng nhập, hoặc null nếu không có phiên / phiên hết hiệu lực. */
export async function currentUser(request: Request, env: SessionEnv): Promise<SessionUser | null> {
  const token = readCookie(request);
  const payload = token ? await verifySession(env, token) : null;
  if (!payload) return null;

  const hit = cache.get(payload.sub);
  let user = hit && Date.now() - hit.at < CACHE_MS ? hit.user : null;
  // Không có trong cache, hoặc mật khẩu vừa đổi (phiên mới hơn cache): đọc lại
  if (!user || user.pv !== payload.pv) {
    user = await rpc<SessionRecord | null>(env, "admin_session", { p_id: payload.sub });
    cache.set(payload.sub, { user, at: Date.now() });
  }
  return user && user.pv === payload.pv ? toIdentity(user) : null;
}
