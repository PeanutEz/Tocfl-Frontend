"use client";

import { createContext, useCallback, useContext, useEffect, useState } from "react";
import LoadingScreen, { LOADING_MIN_MS } from "@/components/ui/LoadingScreen";
import { clearProfile, fetchMe, loadProfile, logout, saveProfile, SESSION_LOST_EVENT, type SessionUser } from "@/lib/session";
import { trackUserAction } from "@/lib/tracking";
import LoginScreen from "./LoginScreen";

/** Chu kỳ kiểm tra lại phiên khi tab đang mở: tài khoản bị xoá thì tự thoát trong khoảng này (cộng thời gian nhớ của Worker). */
const RECHECK_MS = 30_000;

const UserContext = createContext<{ user: SessionUser; signOut: () => Promise<void> } | null>(null);

/** Người dùng đang đăng nhập. Chỉ gọi bên trong <AuthGate>. */
export function useUser(): SessionUser {
  return useSession().user;
}

/** Người dùng kèm hàm đăng xuất. Chỉ gọi bên trong <AuthGate>. */
export function useSession() {
  const ctx = useContext(UserContext);
  if (!ctx) throw new Error("useUser() / useSession() phải được dùng bên trong <AuthGate>.");
  return ctx;
}

const isEditable = (t: EventTarget | null) =>
  t instanceof HTMLElement && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable);

/** Hạn chế sao chép nội dung bài học (chuột phải, bôi đen, Ctrl+C/S/U), trừ trong ô nhập liệu. */
function useCopyProtection() {
  useEffect(() => {
    const onContextMenu = (e: MouseEvent) => e.preventDefault();
    const onSelectStart = (e: Event) => {
      if (!isEditable(e.target)) e.preventDefault();
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && ["c", "s", "u"].includes(e.key.toLowerCase()) && !isEditable(e.target)) {
        e.preventDefault();
      }
    };
    document.addEventListener("contextmenu", onContextMenu);
    document.addEventListener("selectstart", onSelectStart);
    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("contextmenu", onContextMenu);
      document.removeEventListener("selectstart", onSelectStart);
      document.removeEventListener("keydown", onKeyDown);
    };
  }, []);
}

/**
 * Bọc một trang cần đăng nhập: chưa đăng nhập thì hiện màn hình đăng nhập,
 * đã đăng nhập thì hiện nội dung và cho phép lấy user qua useUser().
 * Kèm luôn chống sao chép và ghi nhận sự kiện "Login" như bản gốc.
 */
export default function AuthGate({ children }: { children: React.ReactNode }) {
  // undefined = đang kiểm tra phiên đăng nhập
  const [user, setUser] = useState<SessionUser | null | undefined>(undefined);
  const [notice, setNotice] = useState<string | null>(null);
  // Giữ màn hình chờ ít nhất LOADING_MIN_MS để hiệu ứng chữ M chạy trọn, không bị chớp
  const [minDelayDone, setMinDelayDone] = useState(false);
  useCopyProtection();

  useEffect(() => {
    const t = setTimeout(() => setMinDelayDone(true), LOADING_MIN_MS);
    return () => clearTimeout(t);
  }, []);

  /** Hỏi Worker phiên còn hiệu lực không. Lỗi mạng tạm thời thì giữ nguyên, không đá học viên ra. */
  const check = useCallback(async () => {
    const known = loadProfile();
    const me = await fetchMe();
    if (loadProfile()?.id !== known?.id) return; // đã đăng nhập / đăng xuất trong lúc chờ
    if (me === "error") {
      setUser((u) => (u === undefined ? known : u));
    } else if (me === "lost") {
      clearProfile();
      if (known) setNotice("Phiên đăng nhập đã kết thúc. Tài khoản có thể đã bị xoá hoặc đổi mật khẩu; hãy đăng nhập lại.");
      setUser(null);
    } else {
      saveProfile(me);
      setUser((u) => (u && u.id === me.id && u.email === me.email && u.name === me.name ? u : me));
    }
  }, []);

  useEffect(() => {
    void check();
  }, [check]);

  // Kiểm tra định kỳ khi đang xem, khi quay lại tab, và ngay khi một API báo mất phiên
  const signedIn = !!user;
  useEffect(() => {
    if (!signedIn) return;
    const run = () => {
      if (document.visibilityState === "visible") void check();
    };
    const iv = window.setInterval(run, RECHECK_MS);
    document.addEventListener("visibilitychange", run);
    window.addEventListener(SESSION_LOST_EVENT, run);
    return () => {
      window.clearInterval(iv);
      document.removeEventListener("visibilitychange", run);
      window.removeEventListener(SESSION_LOST_EVENT, run);
    };
  }, [signedIn, check]);

  // Cookie dùng chung mọi tab: tab khác đăng xuất hoặc đổi tài khoản thì tab này theo
  useEffect(() => {
    const onStorage = () => {
      const profile = loadProfile();
      setUser((u) => (u === undefined || (u?.id ?? null) === (profile?.id ?? null) ? u : profile));
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  const userId = user?.id;
  useEffect(() => {
    if (userId) trackUserAction("Login", "Học sinh vừa truy cập vào hệ thống");
  }, [userId]);

  const onLoggedIn = useCallback((u: SessionUser) => {
    saveProfile(u);
    setNotice(null);
    setUser(u);
  }, []);

  const signOut = useCallback(async () => {
    await logout();
    clearProfile();
    setUser(null);
  }, []);

  if (user === undefined || !minDelayDone) return <LoadingScreen />;

  if (!user) return <LoginScreen notice={notice} onLoggedIn={onLoggedIn} />;

  return <UserContext.Provider value={{ user, signOut }}>{children}</UserContext.Provider>;
}
