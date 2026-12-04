// Bản "api": đăng nhập bằng cookie access-token / refresh-token (HttpOnly) do Worker cấp (worker/auth.ts), dữ liệu ở
// Supabase sau Worker (bảng users / roles / user_roles / user_activities, supabase/auth-schema.sql).
// Trình duyệt không bao giờ thấy token: mọi yêu cầu gửi `credentials: "include"`, hết hạn access-token thì gọi
// /api/auth/refresh một lần rồi thử lại.
import type { AuthService, Db, SessionUser, UsageRepository, UsersRepository } from "../types";

/**
 * Địa chỉ Worker. Production: cùng origin (""). `next dev`: NEXT_PUBLIC_AUTH_API, không có thì http://localhost:8787
 * (phải là "localhost" như trang, không dùng 127.0.0.1, để cookie SameSite được gửi kèm).
 */
export function apiBase(): string {
  const env = process.env.NEXT_PUBLIC_AUTH_API;
  if (env) return env.replace(/\/+$/, "");
  if (typeof location !== "undefined" && location.hostname === "localhost" && location.port !== "8787") return "http://localhost:8787";
  return "";
}

/** Lỗi API mang mã kiểu Firebase để errorCode() / câu báo dùng chung. */
export class ApiCodeError extends Error {
  constructor(
    public code: string,
    public status: number,
  ) {
    super(code);
    this.name = "ApiCodeError";
  }
}

export type ApiUser = {
  id: number;
  email: string;
  fullname: string | null;
  dateOfBirth: string | null;
  roles: string[];
  createdAt: string;
};

let refreshing: Promise<boolean> | null = null;

/** Đổi refresh-token lấy access-token mới; nhiều yêu cầu cùng lúc chỉ gọi một lần. */
function refreshSession(): Promise<boolean> {
  refreshing ??= fetch(`${apiBase()}/api/auth/refresh`, { method: "POST", credentials: "include" })
    .then((r) => r.ok)
    .catch(() => false)
    .finally(() => setTimeout(() => (refreshing = null), 0));
  return refreshing;
}

export async function apiFetch<T>(path: string, body?: unknown, opts: { retry?: boolean } = {}): Promise<T> {
  let res: Response;
  try {
    res = await fetch(`${apiBase()}${path}`, {
      method: body === undefined ? "GET" : "POST",
      credentials: "include",
      headers: body === undefined ? undefined : { "Content-Type": "application/json" },
      body: body === undefined ? undefined : JSON.stringify(body),
      cache: "no-store",
    });
  } catch {
    throw new ApiCodeError("unavailable", 0);
  }
  if (res.status === 401 && opts.retry !== false && !path.startsWith("/api/auth/login")) {
    if (await refreshSession()) return apiFetch<T>(path, body, { retry: false });
  }
  const data = (await res.json().catch(() => ({}))) as T & { error?: string };
  if (!res.ok || data.error) throw new ApiCodeError(data.error ?? `http_${res.status}`, res.status);
  return data;
}

// ---------- Đăng nhập ----------

const toSession = (u: ApiUser): SessionUser => ({
  uid: String(u.id),
  email: u.email,
  displayName: u.fullname,
  createdAt: u.createdAt,
});

let current: ApiUser | null = null;
const listeners = new Set<(u: SessionUser | null) => void>();
let started: Promise<void> | null = null;

function setCurrent(u: ApiUser | null): void {
  const changed = (current?.id ?? null) !== (u?.id ?? null);
  current = u;
  if (changed) for (const cb of listeners) cb(u ? toSession(u) : null);
}

/** Lần đầu mở trang: hỏi /me (tự làm mới bằng refresh-token nếu access-token đã hết). */
function start(): Promise<void> {
  started ??= apiFetch<{ user: ApiUser }>("/api/auth/me").then(
    ({ user }) => void (current = user),
    () => void (current = null),
  );
  return started;
}

const apiAuth: AuthService = {
  configured: true,
  envHint: "NEXT_PUBLIC_AUTH_API",

  onUserChanged(cb) {
    let stopped = false;
    void start().then(() => !stopped && cb(current ? toSession(current) : null));
    const listener = (u: SessionUser | null) => !stopped && cb(u);
    listeners.add(listener);
    return () => {
      stopped = true;
      listeners.delete(listener);
    };
  },

  currentUser: () => (current ? toSession(current) : null),

  async signIn(email, password) {
    const { user } = await apiFetch<{ user: ApiUser }>("/api/auth/login", { email, password });
    setCurrent(user);
  },

  async signOut() {
    try {
      await apiFetch("/api/auth/logout", {}, { retry: false });
    } catch {
      /* mất mạng: vẫn thoát trên máy; cookie hết hạn sau tối đa 15 phút */
    }
    setCurrent(null);
  },

  async isSessionGone(user) {
    try {
      const { user: u } = await apiFetch<{ user: ApiUser }>("/api/auth/me");
      current = u;
      return String(u.id) !== user.uid;
    } catch (e) {
      return e instanceof ApiCodeError && (e.status === 401 || e.status === 403);
    }
  },

  // Dịch dùng cookie; trả chuỗi giả để lib/translate.ts biết là đã đăng nhập
  getIdToken: async () => (current ? "cookie" : null),

};

// ---------- Hồ sơ / số lần dùng ----------

const apiUsers: UsersRepository = {
  async getProfile(email) {
    if (!current || current.email !== email) return null;
    const role = current.roles.includes("Admin") ? "admin" : "student";
    return {
      email: current.email,
      uid: String(current.id),
      name: current.fullname ?? "",
      birthday: current.dateOfBirth,
      role,
      createdAt: new Date(current.createdAt),
    };
  },
  // Khoá / xoá đã được Worker chặn ngay ở /api/auth/me (401), không còn bảng dấu chặn riêng
  getControl: async () => null,
};

const apiUsage: UsageRepository = {
  prepare: async () => {},
  /** Lượt đăng nhập do Worker tự ghi lúc /api/auth/login; ở đây chỉ gửi lượt vào tab (mỗi lượt một dòng user_activities). */
  async increment(_email, _month, counts) {
    const tabs = Object.fromEntries(Object.entries(counts.tabs).filter(([, n]) => (n ?? 0) > 0));
    if (Object.keys(tabs).length) await apiFetch("/api/activity", { tabs });
  },
};

const CODES: Record<string, string> = {
  invalid_credentials: "auth/invalid-credential",
  bad_request: "auth/invalid-email",
  user_disabled: "auth/user-disabled",
  unauthenticated: "auth/user-token-expired",
  unavailable: "auth/network-request-failed",
  forbidden: "permission-denied",
};

export const apiDb: Db = {
  provider: "api",
  label: "Máy chủ",
  rulesLabel: "Worker",
  auth: apiAuth,
  users: apiUsers,
  usage: apiUsage,
  errorCode: (e) => (e instanceof ApiCodeError ? (CODES[e.code] ?? e.code) : ""),
};
