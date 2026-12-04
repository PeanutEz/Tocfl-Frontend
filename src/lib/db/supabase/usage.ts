// usage_stats_tocfl: cùng hình dạng UsageStats_TOCFL (dùng chung với Tocfl_Admin). Cộng số bằng hàm RPC
// usage_stats_increment (supabase/schema.sql), chạy trong một câu lệnh như increment() của Firestore, nên hai tab
// trình duyệt gửi cùng lúc không ghi đè nhau. Trigger usage_stats_guard của Admin vẫn kiểm tra số như Firestore Rules.
import type { UsageRepository } from "../types";
import { RPC, run, supabase } from "./client";

export const supabaseUsage: UsageRepository = {
  async prepare() {
    await supabase(); // nạp SDK trước, để increment() không phải chờ
  },

  async increment(email, month, counts) {
    const tabs = Object.fromEntries(Object.entries(counts.tabs).filter(([, n]) => !!n));
    const client = await supabase();
    await run(
      client.rpc(RPC.usageIncrement, { p_email: email, p_month: month, p_logins: counts.logins || 0, p_tabs: tabs }),
      "write",
    );
  },
};
