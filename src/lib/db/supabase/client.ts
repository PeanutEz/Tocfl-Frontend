// Khởi tạo Supabase. URL và anon key là thông tin công khai (như cấu hình web Firebase), nhúng lúc build từ .env.local.
// Bảo mật thật nằm ở RLS (Tocfl_Admin/supabase/schema.sql + supabase/schema.sql). Không bao giờ đưa service role key vào giao diện.
// SDK import động: bản build Firebase (mặc định) không phải tải supabase-js lúc mở trang.
import type { SupabaseClient } from "@supabase/supabase-js";
import { makeTimers } from "../timeout";

export const supabaseConfig = {
  url: process.env.NEXT_PUBLIC_SUPABASE_URL,
  anonKey: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
};

export const isSupabaseConfigured = Boolean(supabaseConfig.url && supabaseConfig.anonKey);

/** Tên bảng trong Postgres (tương ứng collection Firestore), dùng chung với Tocfl_Admin. */
export const TABLES = {
  accounts: "admin_accounts_tocfl", // AdminAccounts_TOCFL
  controls: "user_control_tocfl", // UserControl_TOCFL
  usage: "usage_stats_tocfl", // UsageStats_TOCFL
} as const;

/** Hàm RPC (supabase/schema.sql của repo này). */
export const RPC = {
  usageIncrement: "usage_stats_increment",
} as const;

export const STORAGE_KEY = "maomi-tocfl-auth";

let client: Promise<SupabaseClient> | null = null;

export function supabase(): Promise<SupabaseClient> {
  if (!isSupabaseConfigured) return Promise.reject(new Error("Bản build này thiếu cấu hình Supabase (NEXT_PUBLIC_SUPABASE_*)."));
  client ??= import("@supabase/supabase-js").then(({ createClient }) =>
    createClient(supabaseConfig.url!, supabaseConfig.anonKey!, {
      auth: { persistSession: true, autoRefreshToken: true, detectSessionInUrl: false, storageKey: STORAGE_KEY },
    }),
  );
  return client;
}

export const { timedRead, timedWrite } = makeTimers("Supabase");

/** Lỗi PostgREST / RPC, giữ mã để errorCode() đổi về mã kiểu Firebase. */
export class SupabaseDbError extends Error {
  constructor(
    message: string,
    public code: string,
    public status: number,
  ) {
    super(message);
    this.name = "SupabaseDbError";
  }
}

type Result<T> = { data: T; error: { message: string; code?: string } | null; status?: number };

/** Chờ truy vấn (có giới hạn thời gian), lỗi thì ném SupabaseDbError. */
export async function run<T>(query: PromiseLike<Result<T>>, mode: "read" | "write" = "read", ms?: number): Promise<Result<T>> {
  const res = await (mode === "read" ? timedRead(query, ms) : timedWrite(query, ms));
  if (res.error) throw new SupabaseDbError(res.error.message, res.error.code ?? "", res.status ?? 0);
  return res;
}
