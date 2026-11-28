import { signOut, type User } from "firebase/auth";
import { doc, onSnapshot, type Timestamp } from "firebase/firestore";
import { firebaseAuth, firestore } from "./firebase";

// Trang quản trị (thư mục Tocfl_Admin) ghi vào document UserControl_TOCFL/{email}:
// - disabled: tài khoản bị khoá, đăng xuất ngay
// - revokedAt: phiên nào đăng nhập trước mốc này thì bị đăng xuất
// Firebase Admin SDK không dùng được ở site tĩnh, nên site tự theo dõi document này.
export const CONTROL_COLLECTION = "UserControl_TOCFL";

export type KickReason = "disabled" | "revoked";

/** Theo dõi trạng thái tài khoản; khi bị khoá hoặc bị xoá phiên thì đăng xuất và gọi onKick. Trả về hàm huỷ theo dõi. */
export function watchUserControl(user: User, onKick: (reason: KickReason) => void): () => void {
  if (!user.email) return () => {};
  const signedInAt = Date.parse(user.metadata.lastSignInTime ?? "") || 0;

  return onSnapshot(
    doc(firestore(), CONTROL_COLLECTION, user.email),
    (snap) => {
      const data = snap.data() as { disabled?: boolean; revokedAt?: Timestamp | null } | undefined;
      if (!data) return;
      let reason: KickReason | null = null;
      if (data.disabled) reason = "disabled";
      // lastSignInTime chỉ chính xác tới giây: cộng 1s để phiên vừa đăng nhập lại không bị đá nhầm
      else if (data.revokedAt && data.revokedAt.toMillis() > signedInAt + 1000) reason = "revoked";
      if (!reason) return;
      signOut(firebaseAuth()).finally(() => onKick(reason));
    },
    (error) => {
      // Rules chưa cho đọc collection này thì bỏ qua, không ảnh hưởng việc học
      console.warn("Không theo dõi được trạng thái tài khoản:", error);
    },
  );
}
