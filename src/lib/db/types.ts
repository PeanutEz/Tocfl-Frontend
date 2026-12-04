// Lớp truy cập dữ liệu, không phụ thuộc nhà cung cấp (cùng quy ước với Tocfl_Admin/src/lib/db). Code nghiệp vụ
// (lib/account-status.ts, lib/my-profile.ts, lib/usage-stats.ts, lib/translate.ts) và giao diện chỉ gọi các interface ở đây
// qua `db` của "@/lib/db"; bản Firebase nằm ở ./firebase, bản Supabase ở ./supabase.
// Chọn bằng NEXT_PUBLIC_DB_PROVIDER = "firebase" (mặc định) | "supabase" (./index.ts).

export type DbProvider = "firebase" | "supabase" | "api";

// ---------- Đăng nhập ----------

/** Người đang đăng nhập (Firebase User / Supabase User rút gọn). */
export type SessionUser = {
  uid: string;
  email: string | null;
  displayName: string | null;
  /** Lúc tạo tài khoản đăng nhập (chuỗi ngày giờ đọc được bằng new Date()), không rõ thì null. */
  createdAt: string | null;
};

export interface AuthService {
  /** Bản build có đủ cấu hình chưa. */
  readonly configured: boolean;
  /** Nhóm biến môi trường cần điền khi thiếu cấu hình (hiện trên màn hình báo lỗi). */
  readonly envHint: string;
  /**
   * Gọi lại ngay một lần với trạng thái hiện tại, rồi mỗi khi đăng nhập / đăng xuất / đổi tài khoản
   * (không gọi khi chỉ làm mới token). Trả hàm huỷ.
   */
  onUserChanged(cb: (user: SessionUser | null) => void): () => void;
  currentUser(): SessionUser | null;
  signIn(email: string, password: string): Promise<void>;
  signOut(): Promise<void>;
  /**
   * Hỏi lại máy chủ đăng nhập (không tốn lượt đọc cơ sở dữ liệu): tài khoản bị xoá, vô hiệu hoá hoặc phiên bị
   * thu hồi (đổi mật khẩu) thì true. Lỗi mạng thì false (giữ nguyên phiên).
   */
  isSessionGone(user: SessionUser): Promise<boolean>;
  /** Token gửi kèm API của Worker (/api/translate); chưa đăng nhập thì null. */
  getIdToken(): Promise<string | null>;
}

// ---------- Người dùng (AdminAccounts_TOCFL, UserControl_TOCFL; do Tocfl_Admin ghi, site chỉ đọc của chính mình) ----------

export interface UsersRepository {
  /** Hồ sơ của email (viết thường): { email, uid, name, birthday, role, createdAt: Date, modifiedAt: Date }. Không có / không được đọc thì null. */
  getProfile(email: string): Promise<Record<string, unknown> | null>;
  /** Dấu chặn của email: { uid, disabled, deleted }. Không có thì null. */
  getControl(email: string): Promise<Record<string, unknown> | null>;
}

// ---------- Số lần dùng (UsageStats_TOCFL, dùng chung với Tocfl_Admin) ----------

/** Một bộ số cộng thêm: chỉ có trường > 0 mới được gửi. tabs: id tab -> số lượt. */
export type UsageCounts = { logins: number; tabs: Partial<Record<string, number>> };

export interface UsageRepository {
  /** Nạp trước SDK, để increment() bắt đầu ghi ngay trong cùng lượt chạy (không có await trước lúc gửi). */
  prepare(): Promise<void>;
  /**
   * Một lần ghi: cộng `counts` vào số tổng và vào months[month] của UsageStats_TOCFL/{email}, đặt lastMonth = month.
   * Cấu trúc { email, logins, tabs, months: { "YYYY-MM": { logins, tabs } }, lastMonth } giữ nguyên.
   */
  increment(email: string, month: string, counts: UsageCounts): Promise<void>;
}

// ---------- Gộp ----------

export interface Db {
  provider: DbProvider;
  /** Tên hiện trong câu báo lỗi: "Firebase" / "Supabase". */
  label: string;
  /** Tên lớp phân quyền: "Firestore Rules" / "Supabase RLS". */
  rulesLabel: string;
  auth: AuthService;
  users: UsersRepository;
  usage: UsageRepository;
  /** Mã lỗi theo kiểu Firebase ("permission-denied", "auth/invalid-credential"...); lỗi khác thì "". */
  errorCode(e: unknown): string;
}
