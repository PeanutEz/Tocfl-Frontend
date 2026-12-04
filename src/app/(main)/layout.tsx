import AuthGate from "@/components/auth/AuthGate";
import FeedbackPanda from "@/components/ui/FeedbackPanda";

/**
 * Khung chung của các trang cần đăng nhập ("/" Từ điển và "/practice/" Luyện tập).
 * AuthGate đặt ở layout nên chuyển qua lại giữa hai khu không phải kiểm tra đăng nhập lại, không hiện lại màn hình chờ.
 * Mèo mời đánh giá cũng đặt ở đây để hiện ở cả hai khu (và giữ nguyên vị trí / trạng thái bong bóng khi chuyển khu).
 */
export default function MainLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthGate>
      {children}
      <FeedbackPanda />
    </AuthGate>
  );
}
