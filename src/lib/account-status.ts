import { FirebaseError } from "firebase/app";
import type { User } from "firebase/auth";

// App quản trị (Tocfl_Admin) ghi UserControl_TOCFL/{email}: disabled (khoá) hoặc deleted (đã xoá).
// Chỉ đọc một lần mỗi khi mở trang (1 lượt đọc Firestore), không theo dõi liên tục để tiết kiệm hạn mức.
const CONTROL_COLLECTION = "UserControl_TOCFL";

const GONE = new Set(["auth/user-token-expired", "auth/user-disabled", "auth/user-not-found", "auth/invalid-user-token"]);

/** Hỏi lại Firebase Auth (không tốn lượt đọc Firestore): tài khoản bị xoá, vô hiệu hoá hoặc đổi mật khẩu thì trả true. */
export async function isSessionGone(user: User): Promise<boolean> {
  try {
    await user.reload();
    return false;
  } catch (e) {
    return e instanceof FirebaseError && GONE.has(e.code); // lỗi mạng: giữ nguyên phiên
  }
}

/** Tài khoản bị khoá hoặc xoá từ app quản trị. Lỗi đọc (mạng, hết hạn mức, Rules) thì coi như bình thường. */
export async function isBlocked(user: User): Promise<boolean> {
  if (!user.email) return false;
  try {
    const { doc, getDoc, getFirestore } = await import("firebase/firestore/lite");
    const data = (await getDoc(doc(getFirestore(), CONTROL_COLLECTION, user.email.toLowerCase()))).data();
    return data?.disabled === true || data?.deleted === true;
  } catch (e) {
    console.warn("Không đọc được trạng thái tài khoản:", e);
    return false;
  }
}
