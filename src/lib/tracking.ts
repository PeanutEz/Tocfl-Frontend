import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { firestore, isFirebaseConfigured } from "./firebase";
import { loadProfile } from "./session";

// Ghi lại hành vi học viên vào Firestore để phục vụ luận văn.
// Tên collection, actionType và nội dung `details` được giữ nguyên như bản HTML cũ
// để dữ liệu cũ và mới phân tích chung được. Đừng đổi các chuỗi này nếu không cần thiết.
export const ACTIVITY_COLLECTION = "StudentActivity_TOCFL";

export type ActionType =
  | "Login"
  | "Logout"
  | "CloseTab"
  | "SwitchTab"
  | "SearchWord"
  | "Search"
  | "SubmitTest"
  | "SessionTimeout";

/**
 * Công tắc ghi log. Đang TẮT theo yêu cầu (29/11/2026) để không tốn lượt ghi Firestore:
 * mọi lời gọi trackUserAction() vẫn giữ nguyên nhưng không ghi gì. Log cũ trong StudentActivity_TOCFL vẫn còn.
 * Muốn thu thập lại dữ liệu cho luận văn: đổi thành true, các chuỗi actionType / details không đổi.
 */
export const TRACKING_ENABLED = false;

export function trackUserAction(actionType: ActionType, details: string): void {
  if (!TRACKING_ENABLED || !isFirebaseConfigured) return;
  const email = loadProfile()?.email;
  if (!email) return; // Chưa đăng nhập thì không ghi

  addDoc(collection(firestore(), ACTIVITY_COLLECTION), {
    studentId: email,
    actionType,
    details,
    timestamp: serverTimestamp(),
  }).catch((error) => {
    console.error("Không ghi được hoạt động:", error);
  });
}
