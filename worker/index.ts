// Cloudflare Worker: phục vụ site tĩnh trong `out/` và API `/api/*`: đăng nhập (tài khoản trong Supabase), dịch.
// Key Azure, secret key Supabase chỉ nằm ở đây (biến bí mật của Worker), không bao giờ vào bundle trình duyệt.

import {
  clearedCookie,
  createSession,
  currentUser,
  isSessionConfigured,
  sameOrigin,
  sessionCookie,
  toIdentity,
  type SessionEnv,
} from "./session";
import { DbError, isSupabaseConfigured, rpc, type SessionRecord } from "./supabase";

interface Env extends SessionEnv {
  ASSETS: { fetch(request: Request): Promise<Response> };
  AZURE_TRANSLATOR_KEY?: string;
  AZURE_TRANSLATOR_REGION?: string;
  AZURE_TRANSLATOR_ENDPOINT?: string;
  /** Secret key Cloudflare Turnstile, kiểm tra trong `/api/login`. Bỏ trống thì không cần xác minh. */
  TURNSTILE_SECRET_KEY?: string;
  /** Giới hạn số lần thử đăng nhập theo IP (wrangler.jsonc, ratelimits). */
  LOGIN_LIMITER?: { limit(options: { key: string }): Promise<{ success: boolean }> };
}

const MAX_CHARS = 100;
const SOURCE_LANGS = new Set(["auto", "zh-Hant", "zh-Hans", "vi"]);
const TARGET_LANGS = new Set(["vi", "zh-Hant", "zh-Hans"]);

export default {
  async fetch(request: Request, env: Env): Promise<Response> {
    const url = new URL(request.url);
    // Chống CSRF: yêu cầu ghi phải đến từ chính trang này (thêm vào SameSite=Strict của cookie)
    if (url.pathname.startsWith("/api/") && request.method !== "GET" && !sameOrigin(request)) return json({ error: "bad_origin" }, 403);
    if (url.pathname === "/api/login") return handleLogin(request, env);
    if (url.pathname === "/api/logout") return handleLogout(request);
    if (url.pathname === "/api/me") return handleMe(request, env);
    if (url.pathname === "/api/translate") return handleTranslate(request, env);
    return env.ASSETS.fetch(request);
  },
};

function json(body: unknown, status = 200, headers: Record<string, string> = {}): Response {
  return new Response(JSON.stringify(body), {
    status,
    headers: { "Content-Type": "application/json; charset=utf-8", "Cache-Control": "no-store", ...headers },
  });
}

// ---------- Đăng nhập ----------

/** Đổi lỗi Supabase thành mã lỗi cho trình duyệt; không trả nguyên văn lỗi của database. */
function dbError(e: unknown): Response {
  if (e instanceof DbError) {
    if (e.code === "PGRST202") return json({ error: "schema_missing" }, 503);
    // Không trả 401: trình duyệt coi 401 là mất phiên
    if (e.status === 401 || e.status === 403) return json({ error: "bad_key" }, 503);
  }
  console.error("supabase", e instanceof Error ? e.message : e);
  return json({ error: "upstream" }, 502);
}

const isConfigured = (env: Env) => isSupabaseConfigured(env) && isSessionConfigured(env);

const EMAIL_RE = /^[^\s@<>"]+@[^\s@<>"]+\.[^\s@<>"]+$/;

async function handleLogin(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method" }, 405);
  if (!isConfigured(env)) return json({ error: "not_configured" }, 503);

  const body = ((await request.json().catch(() => null)) ?? {}) as { email?: unknown; password?: unknown; captcha?: unknown };
  const email = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";
  const password = typeof body.password === "string" ? body.password : "";
  if (!EMAIL_RE.test(email) || email.length > 254 || !password || password.length > 128) {
    return json({ error: "invalid_credentials" }, 401);
  }
  if (env.LOGIN_LIMITER) {
    // Giới hạn theo IP + email: cả lớp dùng chung mạng trường (một IP) vẫn đăng nhập cùng lúc được
    const { success } = await env.LOGIN_LIMITER.limit({ key: `${request.headers.get("CF-Connecting-IP") ?? "local"}:${email}` });
    if (!success) return json({ error: "too_many" }, 429);
  }
  if (env.TURNSTILE_SECRET_KEY) {
    const passed = await verifyTurnstile(request, env.TURNSTILE_SECRET_KEY, body.captcha);
    if (!passed) return json({ error: "captcha" }, 403);
  }
  try {
    const user = await rpc<SessionRecord | null>(env, "admin_login", { p_email: email, p_password: password });
    if (!user) return json({ error: "invalid_credentials" }, 401);
    return json({ user: toIdentity(user) }, 200, { "Set-Cookie": sessionCookie(request, await createSession(env, user)) });
  } catch (e) {
    return dbError(e);
  }
}

function handleLogout(request: Request): Response {
  if (request.method !== "POST") return json({ error: "method" }, 405);
  return json({ ok: true }, 200, { "Set-Cookie": clearedCookie(request) });
}

/** Trang gọi lúc mở và định kỳ: tài khoản bị xoá / đổi mật khẩu thì trả 401 để tự thoát. */
async function handleMe(request: Request, env: Env): Promise<Response> {
  if (request.method !== "GET") return json({ error: "method" }, 405);
  if (!isConfigured(env)) return json({ error: "not_configured" }, 503);
  try {
    const user = await currentUser(request, env);
    return user ? json(user) : json({ error: "unauthorized" }, 401);
  } catch (e) {
    return dbError(e);
  }
}

// ---------- Gọi Azure Translator ----------

type AzureTranslation = {
  detectedLanguage?: { language: string; score: number };
  translations: { text: string; to: string; transliteration?: { text: string } }[];
};

async function azure<T>(env: Env, path: string, params: Record<string, string>, text: string): Promise<T> {
  const base = (env.AZURE_TRANSLATOR_ENDPOINT || "https://api.cognitive.microsofttranslator.com").replace(/\/+$/, "");
  const qs = new URLSearchParams({ "api-version": "3.0", ...params });
  const headers: Record<string, string> = {
    "Ocp-Apim-Subscription-Key": env.AZURE_TRANSLATOR_KEY!,
    "Content-Type": "application/json; charset=UTF-8",
  };
  if (env.AZURE_TRANSLATOR_REGION) headers["Ocp-Apim-Subscription-Region"] = env.AZURE_TRANSLATOR_REGION;
  const res = await fetch(`${base}/${path}?${qs}`, { method: "POST", headers, body: JSON.stringify([{ Text: text }]) });
  if (!res.ok) throw new Error(`azure ${res.status}`);
  return (await res.json()) as T;
}

/** Pinyin cho câu chữ Hán (dùng API transliterate). */
async function pinyinOf(env: Env, text: string, lang: string): Promise<string | undefined> {
  try {
    const [r] = await azure<{ text: string }[]>(
      env,
      "transliterate",
      { language: lang, fromScript: lang === "zh-Hant" ? "Hant" : "Hans", toScript: "Latn" },
      text,
    );
    return r?.text;
  } catch {
    return undefined; // thiếu pinyin không làm hỏng bản dịch
  }
}

async function handleTranslate(request: Request, env: Env): Promise<Response> {
  if (request.method !== "POST") return json({ error: "method" }, 405);

  if (!env.AZURE_TRANSLATOR_KEY || !isConfigured(env)) return json({ error: "not_configured" }, 503);
  try {
    if (!(await currentUser(request, env))) return json({ error: "unauthorized" }, 401);
  } catch (e) {
    return dbError(e);
  }

  let body: { text?: unknown; from?: unknown; to?: unknown };
  try {
    body = await request.json();
  } catch {
    return json({ error: "bad_request" }, 400);
  }
  const text = typeof body.text === "string" ? body.text.trim() : "";
  const from = typeof body.from === "string" ? body.from : "auto";
  const to = typeof body.to === "string" ? body.to : "vi";
  if (!text || !SOURCE_LANGS.has(from) || !TARGET_LANGS.has(to)) return json({ error: "bad_request" }, 400);
  if (text.length > MAX_CHARS) return json({ error: "too_long" }, 413);

  try {
    const params: Record<string, string> = { to };
    if (from !== "auto") params.from = from;
    if (to.startsWith("zh-")) params.toScript = "Latn"; // kèm pinyin cho bản dịch tiếng Hoa

    const [result] = await azure<AzureTranslation[]>(env, "translate", params, text);
    const out = result.translations[0];
    const detected = result.detectedLanguage?.language;
    const sourceLang = from === "auto" ? detected : from;
    const sourcePinyin = sourceLang?.startsWith("zh-") ? await pinyinOf(env, text, sourceLang) : undefined;

    return json({
      text: out.text,
      targetPinyin: out.transliteration?.text,
      detected,
      sourcePinyin,
    });
  } catch {
    return json({ error: "upstream" }, 502);
  }
}

// ---------- Xác minh Cloudflare Turnstile (màn đăng nhập) ----------

const SITEVERIFY_URL = "https://challenges.cloudflare.com/turnstile/v0/siteverify";

async function verifyTurnstile(request: Request, secret: string, token: unknown): Promise<boolean> {
  // Token Turnstile tối đa 2048 ký tự
  if (typeof token !== "string" || !token || token.length > 2048) return false;
  const form = new FormData();
  form.append("secret", secret);
  form.append("response", token);
  const ip = request.headers.get("CF-Connecting-IP");
  if (ip) form.append("remoteip", ip);
  try {
    const res = await fetch(SITEVERIFY_URL, { method: "POST", body: form });
    return ((await res.json()) as { success?: boolean }).success === true;
  } catch {
    return false;
  }
}
