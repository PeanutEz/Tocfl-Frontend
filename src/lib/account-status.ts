import { db, type SessionUser } from "@/lib/db";

// App quản trị (Tocfl_Admin) ghi UserControl_TOCFL/{email}: disabled (khoá) hoặc deleted (đã xoá).
// Chỉ đọc một lần mỗi khi mở trang (1 lượt đọc), không theo dõi liên tục để tiết kiệm hạn mức.
/** Hỏi lại máy chủ đăng nhập (không tốn lượt đọc cơ sở dữ liệu): tài khoản bị xoá, vô hiệu hoá hoặc đổi mật khẩu thì trả true. */
export function isSessionGone(user: SessionUser): Promise<boolean> {
  return db.auth.isSessionGone(user);
}

const RECHECK_EVENT = "session-recheck";

/** Nhờ AuthGate kiểm tra lại phiên ngay (vd lúc chuyển tab trong app). AuthGate tự giới hạn tần suất. */
export function requestSessionCheck(): void {
  window.dispatchEvent(new Event(RECHECK_EVENT));
}

/** AuthGate đăng ký hàm kiểm tra; trả về hàm huỷ đăng ký. */
export function onSessionCheckRequest(handler: () => void): () => void {
  window.addEventListener(RECHECK_EVENT, handler);
  return () => window.removeEventListener(RECHECK_EVENT, handler);
}

/** Tài khoản bị khoá hoặc xoá từ app quản trị. Lỗi đọc (mạng, hết hạn mức, Rules) thì coi như bình thường. */
export async function isBlocked(user: SessionUser): Promise<boolean> {
  if (!user.email) return false;
  try {
    const data = await db.users.getControl(user.email.toLowerCase());
    return data?.disabled === true || data?.deleted === true;
  } catch (e) {
    console.warn("Không đọc được trạng thái tài khoản:", e);
    return false;
  }
}
