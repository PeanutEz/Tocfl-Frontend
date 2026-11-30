// Đăng nhập học viên qua Worker (worker/index.ts): tài khoản nằm trong Supabase, do trang quản trị (Tocfl_Admin) tạo / xoá.
// Phiên nằm trong cookie HttpOnly do Worker đặt, trình duyệt tự gửi kèm, JavaScript không đọc được.
// Lúc `npm run dev`, Next chuyển tiếp /api/* sang Worker ở cổng 8787 (next.config.ts).

export type SessionUser = { id: number; email: string; name: string | null };

/** Chỉ lưu hồ sơ (không có token) để mở lại trang hiện được ngay; Worker luôn kiểm tra lại cookie. */
const PROFILE_KEY = "tocfl:profile";

export function loadProfile(): SessionUser | null {
  try {
    const v = JSON.parse(localStorage.getItem(PROFILE_KEY) ?? "null") as SessionUser | null;
    return v?.id && v.email ? { id: v.id, email: v.email, name: v.name ?? null } : null;
  } catch {
    return null;
  }
}

export function saveProfile(user: SessionUser): void {
  try {
    localStorage.setItem(PROFILE_KEY, JSON.stringify(user));
  } catch {}
}

export function clearProfile(): void {
  try {
    localStorage.removeItem(PROFILE_KEY);
  } catch {}
}

/** Phát khi một API báo phiên không còn hiệu lực, để AuthGate kiểm tra lại và đưa về màn đăng nhập. */
export const SESSION_LOST_EVENT = "tocfl:session-lost";
export const notifySessionLost = () => window.dispatchEvent(new Event(SESSION_LOST_EVENT));

const LOGIN_ERRORS: Record<string, string> = {
  invalid_credentials: "Email hoặc mật khẩu không đúng.",
  too_many: "Bạn đã thử quá nhiều lần. Đợi một phút rồi đăng nhập lại.",
  captcha: "Xác minh không thành công. Vui lòng xác minh lại rồi đăng nhập.",
  bad_origin: "Yêu cầu bị chặn vì không đến từ trang này. Chạy local thì mở bằng http://localhost:3000.",
  not_configured: "Máy chủ chưa cấu hình đăng nhập.",
  schema_missing: "Máy chủ chưa cấu hình đăng nhập.",
  bad_key: "Máy chủ chưa cấu hình đăng nhập.",
  upstream: "Máy chủ đang bận. Vui lòng thử lại sau ít phút.",
};

const NETWORK_MESSAGE = "Không kết nối được máy chủ. Kiểm tra lại mạng giúp mình nhé.";

export async function login(email: string, password: string, captcha: string | null): Promise<SessionUser> {
  let res: Response;
  try {
    res = await fetch("/api/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, captcha }),
      signal: AbortSignal.timeout(30_000),
    });
  } catch {
    throw new Error(NETWORK_MESSAGE);
  }
  const data = (await res.json().catch(() => ({}))) as { user?: SessionUser; error?: string };
  if (!res.ok || !data.user) throw new Error(LOGIN_ERRORS[data.error ?? ""] ?? "Chưa đăng nhập được. Vui lòng thử lại.");
  return data.user;
}

/** Cookie HttpOnly chỉ Worker xoá được, nên đăng xuất phải gọi được Worker. */
export async function logout(): Promise<void> {
  const res = await fetch("/api/logout", { method: "POST", signal: AbortSignal.timeout(15_000) });
  if (!res.ok) throw new Error("logout");
}

/** "lost": phiên hết hạn, tài khoản bị xoá hoặc đổi mật khẩu. "error": lỗi tạm thời (mạng, máy chủ), giữ nguyên phiên. */
export async function fetchMe(): Promise<SessionUser | "lost" | "error"> {
  try {
    const res = await fetch("/api/me", { cache: "no-store", signal: AbortSignal.timeout(15_000) });
    if (res.status === 401) return "lost";
    if (!res.ok) return "error";
    const u = (await res.json()) as SessionUser;
    return u.id && u.email ? { id: u.id, email: u.email, name: u.name ?? null } : "error";
  } catch {
    return "error";
  }
}
