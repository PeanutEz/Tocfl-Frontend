// Nhật ký hoạt động (bảng public.user_activities ở Supabase, xem supabase/auth-schema.sql). Không có FK: user_id trỏ
// tới users.id; xoá user thì auth_delete_user() xoá luôn log của user đó trong cùng giao dịch.

/** Hàm gọi PostgREST của auth.ts (truyền vào để file này không phụ thuộc ngược). */
export type Sb = <T>(path: string, init?: { method?: string; body?: unknown; prefer?: string }) => Promise<T>;

export type ActivityRow = { user_id: number | null; activity: string; resource?: string | null; details?: unknown };

export async function insertLogs(sb: Sb, rows: ActivityRow[], ip: string | null): Promise<void> {
  await sb("user_activities", {
    method: "POST",
    prefer: "return=minimal",
    body: rows.map((r) => ({
      user_id: r.user_id,
      activity: r.activity.slice(0, 255),
      resource: r.resource?.slice(0, 255) ?? null,
      ip_address: ip?.slice(0, 255) ?? null,
      details: r.details ?? null,
    })),
  });
}

export type UsageRow = { user_id: number; month: string; activity: string; resource: string; total: number };

/** Số lần đăng nhập / mở tab theo user, tháng (UTC). */
export const usageMonthly = (sb: Sb) => sb<UsageRow[]>("rpc/auth_usage_monthly", { method: "POST", body: {} });

const LEGACY = "activity=like.legacy:*";

export async function countLegacy(sb: Sb): Promise<number> {
  const rows = await sb<{ count: number }[]>(`user_activities?select=count&${LEGACY}`);
  return rows?.[0]?.count ?? 0;
}

export const readLegacy = (sb: Sb, after: number, limit: number) =>
  sb<{ id: number; user_id: number | null; activity: string; resource: string | null; details: unknown; created_at: string }[]>(
    `user_activities?select=id,user_id,activity,resource,details,created_at&${LEGACY}&id=gt.${after}&order=id&limit=${limit}`,
  );

export async function deleteLegacy(sb: Sb, ids: number[]): Promise<void> {
  await sb(`user_activities?${LEGACY}&id=in.(${ids.join(",")})`, { method: "DELETE", prefer: "return=minimal" });
}
