// Đăng nhập bằng Supabase Auth, cùng interface với bản Firebase.
import type { User } from "@supabase/supabase-js";
import type { AuthService, SessionUser } from "../types";
import { isSupabaseConfigured, supabase } from "./client";

/** Lỗi đăng nhập mang sẵn mã kiểu Firebase (errorCode() đọc thẳng). */
export class SupabaseAuthCodeError extends Error {
  constructor(public code: string) {
    super(code);
    this.name = "SupabaseAuthCodeError";
  }
}

const text = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : null);

const toSession = (u: User): SessionUser => ({
  uid: u.id,
  email: u.email?.toLowerCase() ?? null,
  displayName: text(u.user_metadata?.full_name) ?? text(u.user_metadata?.name),
  createdAt: u.created_at ?? null,
});

const banned = (u: User) => {
  const until = (u as User & { banned_until?: string | null }).banned_until;
  return !!until && new Date(until).getTime() > Date.now();
};

// Người đang đăng nhập, cập nhật ngay khi Supabase báo (currentUser() cần trả lời đồng bộ như Firebase)
let current: SessionUser | null = null;
let listening = false;

function listen(): void {
  if (listening || !isSupabaseConfigured) return;
  listening = true;
  void supabase().then((c) =>
    c.auth.onAuthStateChange((_event, session) => {
      current = session?.user ? toSession(session.user) : null;
    }),
  );
}

export const supabaseAuthService: AuthService = {
  configured: isSupabaseConfigured,
  envHint: "NEXT_PUBLIC_SUPABASE_URL, NEXT_PUBLIC_SUPABASE_ANON_KEY",

  onUserChanged(cb) {
    listen();
    // Supabase báo cả lúc làm mới token: chỉ gọi lại khi người đăng nhập thực sự đổi
    let last: string | null | undefined;
    let stopped = false;
    let unsubscribe: (() => void) | null = null;
    supabase().then(
      (c) => {
        if (stopped) return;
        const { data } = c.auth.onAuthStateChange((_event, session) => {
          const user = session?.user ? toSession(session.user) : null;
          current = user;
          const uid = user?.uid ?? null;
          if (uid === last) return;
          last = uid;
          // Không gọi Supabase ngay trong callback (khoá phiên nội bộ): chuyển sang lượt sau
          setTimeout(() => !stopped && cb(user), 0);
        });
        unsubscribe = () => data.subscription.unsubscribe();
      },
      (e) => {
        // Không tải được SDK (mất mạng): coi như chưa đăng nhập để hiện màn đăng nhập
        console.warn("Không khởi tạo được Supabase:", e);
        if (!stopped) cb(null);
      },
    );
    return () => {
      stopped = true;
      unsubscribe?.();
    };
  },

  currentUser() {
    listen();
    return current;
  },

  async signIn(email, password) {
    const { error } = await (await supabase()).auth.signInWithPassword({ email, password });
    if (error) throw error;
  },

  async signOut() {
    const client = await supabase();
    const { error } = await client.auth.signOut();
    if (error) {
      // Mất mạng: vẫn xoá phiên trên máy
      await client.auth.signOut({ scope: "local" });
    }
  },

  async isSessionGone(user) {
    try {
      const { data, error } = await (await supabase()).auth.getUser();
      if (error) return error.status === 401 || error.status === 403 || error.status === 404; // lỗi mạng: giữ phiên
      return !data.user || data.user.id !== user.uid || banned(data.user);
    } catch {
      return false;
    }
  },

  async getIdToken() {
    const { data } = await (await supabase()).auth.getSession();
    return data.session?.access_token ?? null;
  },
};
