// Chép từ Tocfl_Admin. Gọi các hàm SQL của Supabase (định nghĩa ở Tocfl_Admin/supabase/migrations) qua PostgREST.
// Dùng secret key nên chỉ chạy trong Worker, không bao giờ vào bundle trình duyệt.

export type SupabaseEnv = {
  /** URL project. Local đọc NEXT_PUBLIC_SUPABASE_URL trong `.env.local`, trên Cloudflare đặt SUPABASE_URL. */
  SUPABASE_URL?: string;
  NEXT_PUBLIC_SUPABASE_URL?: string;
  SUPABASE_SECRET_KEY?: string;
};

export type UserRecord = {
  id: number;
  fullname: string;
  email: string;
  birthday: string | null;
  role: string;
  created_at: string;
  modified_at: string;
};

/** Hồ sơ kèm dấu vân tay mật khẩu (pv), chỉ dùng trong Worker để kiểm tra phiên. */
export type SessionRecord = UserRecord & { pv: string };

export class DbError extends Error {
  /** code: mã lỗi Postgres / PostgREST, vd "23505" là trùng email. */
  constructor(
    public status: number,
    public code: string,
    message: string,
  ) {
    super(message);
  }
}

const baseUrl = (env: SupabaseEnv) => (env.SUPABASE_URL || env.NEXT_PUBLIC_SUPABASE_URL || "").trim().replace(/\/+$/, "");

export const isSupabaseConfigured = (env: SupabaseEnv) => Boolean(baseUrl(env) && env.SUPABASE_SECRET_KEY?.trim());

export async function rpc<T>(env: SupabaseEnv, fn: string, args: Record<string, unknown> = {}): Promise<T> {
  const key = (env.SUPABASE_SECRET_KEY ?? "").trim();
  const headers: Record<string, string> = { "Content-Type": "application/json", apikey: key };
  // Key kiểu cũ (service_role, dạng JWT) phải gửi thêm Authorization; sb_secret_... thì chỉ cần apikey
  if (key.startsWith("eyJ")) headers.Authorization = `Bearer ${key}`;
  const res = await fetch(`${baseUrl(env)}/rest/v1/rpc/${fn}`, {
    method: "POST",
    headers,
    body: JSON.stringify(args),
    signal: AbortSignal.timeout(15_000),
  });
  if (!res.ok) {
    const data = (await res.json().catch(() => ({}))) as { code?: string; message?: string };
    throw new DbError(res.status, data.code ?? "", data.message ?? `supabase ${res.status}`);
  }
  return (await res.json()) as T;
}
