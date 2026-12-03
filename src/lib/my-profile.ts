import { useEffect, useState } from "react";
import type { User } from "firebase/auth";

// Hồ sơ do app quản trị (Tocfl_Admin) ghi ở AdminAccounts_TOCFL/{email}: họ tên, ngày sinh, role.
// Học viên chỉ đọc (get) được document của chính mình (xem Tocfl_Admin/firestore.rules). Đọc 1 lượt mỗi lần mở trang,
// nhớ trong localStorage để lần sau hiện tên ngay. Đọc lỗi (mạng, Rules chưa cập nhật) thì dùng bản đã nhớ, rồi tới email.
const ACCOUNT_COLLECTION = "AdminAccounts_TOCFL";
const CACHE_KEY = "my-profile";

export type Role = "student" | "teacher" | "admin";
export const ROLE_LABELS: Record<Role, string> = { student: "Học viên", teacher: "Giáo viên", admin: "Quản trị" };

export type MyProfile = {
  uid: string;
  /** Họ tên; hồ sơ chưa có thì lấy tên hiển thị của Firebase Auth, không có nữa thì rỗng. */
  name: string;
  /** Ngày sinh YYYY-MM-DD. */
  birthday: string | null;
  role: Role;
  /** Ngày tạo tài khoản (ISO). */
  createdAt: string | null;
};

const text = (v: unknown) => (typeof v === "string" ? v.trim() : "");

function readCache(uid: string): MyProfile | null {
  try {
    const v = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null") as MyProfile | null;
    return v && v.uid === uid ? v : null;
  } catch {
    return null;
  }
}

async function fetchProfile(user: User): Promise<MyProfile> {
  const { doc, getDoc, getFirestore, Timestamp } = await import("firebase/firestore/lite");
  const data = (await getDoc(doc(getFirestore(), ACCOUNT_COLLECTION, (user.email ?? "").toLowerCase()))).data() ?? {};
  // Hồ sơ gắn uid khác là của tài khoản cũ cùng email: không dùng
  const own = !text(data.uid) || data.uid === user.uid;
  const role = own && ["student", "teacher", "admin"].includes(data.role) ? (data.role as Role) : "student";
  const created = own && data.createdAt instanceof Timestamp ? data.createdAt.toDate() : null;
  const authCreated = user.metadata.creationTime ? new Date(user.metadata.creationTime) : null;
  return {
    uid: user.uid,
    name: (own && text(data.name)) || text(user.displayName),
    birthday: (own && text(data.birthday)) || null,
    role,
    createdAt: (created ?? authCreated)?.toISOString() ?? null,
  };
}

/** Hồ sơ của người đang đăng nhập. `loading` true khi chưa có cả bản nhớ lẫn bản mới. */
export function useMyProfile(user: User): { profile: MyProfile | null; loading: boolean; error: boolean } {
  const [profile, setProfile] = useState<MyProfile | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    let alive = true;
    // Đọc localStorage trong effect để không lệch với HTML tĩnh
    const cached = readCache(user.uid);
    setProfile(cached);
    setLoading(!cached);
    setError(false);
    fetchProfile(user)
      .then((p) => {
        if (!alive) return;
        setProfile(p);
        try {
          localStorage.setItem(CACHE_KEY, JSON.stringify(p));
        } catch {}
      })
      .catch((e) => {
        console.warn("Không đọc được hồ sơ:", e);
        if (alive) setError(true);
      })
      .finally(() => alive && setLoading(false));
    return () => {
      alive = false;
    };
  }, [user]);

  return { profile, loading, error };
}

/** Xoá hồ sơ đã nhớ (khi đăng xuất). */
export function clearMyProfile(): void {
  try {
    localStorage.removeItem(CACHE_KEY);
  } catch {}
}

/** "2004-05-06" thành "06/05/2004". */
export const formatBirthday = (v: string | null) => (v ? v.split("-").reverse().join("/") : "Chưa cập nhật");
