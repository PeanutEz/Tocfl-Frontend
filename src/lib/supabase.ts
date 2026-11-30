import { createClient, type SupabaseClient } from "@supabase/supabase-js";

// Phải gọi đúng tên đầy đủ để Next.js nhúng biến NEXT_PUBLIC_* vào bundle (giống firebase.ts).
const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const publishableKey = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY;

export const isSupabaseConfigured = Boolean(url && publishableKey);

let client: SupabaseClient | null = null;

// Chỉ dùng trong Client Component (site là static export). Đăng nhập vẫn do Firebase lo nên không lưu
// phiên Supabase; mọi truy vấn chạy với role `anon`, quyền đọc / ghi do policy RLS quyết định.
export function supabase(): SupabaseClient {
  if (!url || !publishableKey) {
    throw new Error("Thiếu cấu hình Supabase. Hãy thêm NEXT_PUBLIC_SUPABASE_URL và NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY vào .env.local.");
  }
  client ??= createClient(url, publishableKey, {
    auth: { persistSession: false, autoRefreshToken: false, detectSessionInUrl: false },
  });
  return client;
}
