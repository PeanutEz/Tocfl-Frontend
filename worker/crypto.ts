// Mã hoá dùng trong Worker (chỉ WebCrypto, không thư viện ngoài):
// - băm mật khẩu PBKDF2-SHA256 (Cloudflare giới hạn tối đa 100.000 vòng)
// - ký / kiểm JWT HS256 cho access-token
// - sinh refresh-token ngẫu nhiên và băm SHA-256 để lưu

const enc = new TextEncoder();

export function b64url(bytes: ArrayBuffer | Uint8Array): string {
  const arr = bytes instanceof Uint8Array ? bytes : new Uint8Array(bytes);
  let s = "";
  for (const b of arr) s += String.fromCharCode(b);
  return btoa(s).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

export function b64urlDecode(input: string): Uint8Array<ArrayBuffer> {
  const b64 = input.replace(/-/g, "+").replace(/_/g, "/").padEnd(Math.ceil(input.length / 4) * 4, "=");
  return Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
}

/** So sánh không lộ thời gian. */
function safeEqual(a: Uint8Array, b: Uint8Array): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a[i] ^ b[i];
  return diff === 0;
}

// ---------- Mật khẩu ----------

const PBKDF2_ITERATIONS = 100_000;

async function pbkdf2(password: string, salt: Uint8Array<ArrayBuffer>, iterations: number): Promise<Uint8Array> {
  const key = await crypto.subtle.importKey("raw", enc.encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits({ name: "PBKDF2", hash: "SHA-256", salt, iterations }, key, 256);
  return new Uint8Array(bits);
}

/** "pbkdf2_sha256$100000$<salt>$<hash>" (cùng định dạng với scripts/migrate-firebase.mjs). */
export async function hashPassword(password: string): Promise<string> {
  const salt = crypto.getRandomValues(new Uint8Array(16));
  const hash = await pbkdf2(password, salt, PBKDF2_ITERATIONS);
  return `pbkdf2_sha256$${PBKDF2_ITERATIONS}$${b64url(salt)}$${b64url(hash)}`;
}

export async function verifyPassword(password: string, stored: string | null): Promise<boolean> {
  const [algo, iter, salt, hash] = (stored ?? "").split("$");
  const iterations = Number(iter);
  if (algo !== "pbkdf2_sha256" || !salt || !hash || !Number.isInteger(iterations) || iterations < 1 || iterations > PBKDF2_ITERATIONS) {
    // Vẫn tốn thời gian như khi kiểm thật, để không đoán được email nào có tài khoản
    await pbkdf2(password, new Uint8Array(16), PBKDF2_ITERATIONS);
    return false;
  }
  return safeEqual(await pbkdf2(password, b64urlDecode(salt), iterations), b64urlDecode(hash));
}

// ---------- JWT HS256 ----------

export type AccessClaims = {
  sub: string; // users.id
  email: string;
  roles: string[];
  /** users.token_version lúc cấp */
  tv: number;
  iat: number;
  exp: number;
};

async function hmacKey(secret: string): Promise<CryptoKey> {
  return crypto.subtle.importKey("raw", enc.encode(secret), { name: "HMAC", hash: "SHA-256" }, false, ["sign", "verify"]);
}

export async function signJwt(claims: AccessClaims, secret: string): Promise<string> {
  const head = b64url(enc.encode(JSON.stringify({ alg: "HS256", typ: "JWT" })));
  const body = b64url(enc.encode(JSON.stringify(claims)));
  const sig = await crypto.subtle.sign("HMAC", await hmacKey(secret), enc.encode(`${head}.${body}`));
  return `${head}.${body}.${b64url(sig)}`;
}

/** Chữ ký đúng và chưa hết hạn thì trả claims, sai thì null. */
export async function verifyJwt(token: string, secret: string): Promise<AccessClaims | null> {
  const parts = token.split(".");
  if (parts.length !== 3 || token.length > 4096) return null;
  const [head, body, sig] = parts;
  try {
    const header = JSON.parse(new TextDecoder().decode(b64urlDecode(head))) as { alg?: string };
    if (header.alg !== "HS256") return null;
    const ok = await crypto.subtle.verify("HMAC", await hmacKey(secret), b64urlDecode(sig), enc.encode(`${head}.${body}`));
    if (!ok) return null;
    const claims = JSON.parse(new TextDecoder().decode(b64urlDecode(body))) as AccessClaims;
    const now = Math.floor(Date.now() / 1000);
    if (typeof claims.exp !== "number" || claims.exp <= now || !claims.sub) return null;
    return claims;
  } catch {
    return null;
  }
}

// ---------- Refresh token ----------

export const randomToken = () => b64url(crypto.getRandomValues(new Uint8Array(32)));

export async function sha256Hex(text: string): Promise<string> {
  const digest = await crypto.subtle.digest("SHA-256", enc.encode(text));
  return [...new Uint8Array(digest)].map((b) => b.toString(16).padStart(2, "0")).join("");
}
