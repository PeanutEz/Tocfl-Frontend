-- =====================================================================================================================
-- Tocfl (Từ điển + Luyện tập) trên Supabase: phần RIÊNG của site học viên.
--
-- CHẠY TRƯỚC: Tocfl_Admin/supabase/schema.sql. File đó đã tạo mọi bảng site này dùng (dùng chung với Admin),
-- chỉ mục, RLS, hàm my_email() / is_admin() và trigger usage_stats_guard. File này KHÔNG định nghĩa lại chúng.
--
--   Firestore (site dùng)              Postgres (schema public, tạo ở Tocfl_Admin/supabase/schema.sql)
--   AdminAccounts_TOCFL/{email}   ->   admin_accounts_tocfl   (site chỉ đọc hồ sơ của chính mình)
--   UserControl_TOCFL/{email}     ->   user_control_tocfl     (site chỉ đọc dòng của chính mình)
--   UsageStats_TOCFL/{email}      ->   usage_stats_tocfl      (site cộng số của chính mình, qua hàm dưới đây)
--
-- Không có collection nào chỉ Tocfl dùng (tiến độ khu Luyện tập, từ đã lưu... nằm trong localStorage), nên không có
-- bảng / policy mới. File chỉ thêm hàm RPC cộng số lần dùng một cách nguyên tử (thay increment() của Firestore).
-- Chạy lại được (create or replace).
-- =====================================================================================================================

-- a + b cho từng khoá số của hai object JSON ({ dict: 3 } + { dict: 1, topic: 2 } = { dict: 4, topic: 2 }).
create or replace function public.usage_add_tabs(a jsonb, b jsonb) returns jsonb
language sql immutable set search_path = '' as $$
  select coalesce(a, '{}'::jsonb) || coalesce((
    select jsonb_object_agg(d.key, coalesce((a ->> d.key)::numeric, 0) + (d.value #>> '{}')::numeric)
    from jsonb_each(coalesce(b, '{}'::jsonb)) d
  ), '{}'::jsonb)
$$;

-- Cộng số lượt đăng nhập / vào tab của người đang đăng nhập vào số tổng và vào months[p_month], đặt last_month.
-- Giữ nguyên cấu trúc UsageStats_TOCFL: { email, logins, tabs, months: { "YYYY-MM": { logins, tabs } }, lastMonth }.
-- security invoker: RLS của usage_stats_tocfl và trigger usage_stats_guard (Admin) vẫn áp dụng, nên giới hạn giống
-- firestore.rules: chỉ dòng của mình, số chỉ tăng, mỗi lần tối đa +50 lượt đăng nhập / +500 mỗi tab, đổi đúng MỘT tháng
-- (= last_month, trong khoảng tháng trước / này / sau theo UTC). Site gửi tối đa 40 / 400 mỗi lần (lib/usage-stats.ts).
create or replace function public.usage_stats_increment(p_email text, p_month text, p_logins integer, p_tabs jsonb)
returns void language plpgsql security invoker set search_path = '' as $$
declare
  v_email  text := lower(coalesce(p_email, ''));
  v_logins integer := greatest(coalesce(p_logins, 0), 0);
  v_tabs   jsonb := coalesce(p_tabs, '{}'::jsonb);
begin
  if auth.uid() is null or v_email = '' or v_email <> public.my_email() then
    raise exception 'permission denied' using errcode = '42501';
  end if;
  if p_month is null or p_month !~ '^\d{4}-(0[1-9]|1[0-2])$' or jsonb_typeof(v_tabs) <> 'object' then
    raise exception 'bad_request' using errcode = '22023';
  end if;

  insert into public.usage_stats_tocfl as u (email, logins, tabs, months, last_month)
  values (
    v_email, v_logins, v_tabs,
    jsonb_build_object(p_month, jsonb_build_object('logins', v_logins, 'tabs', v_tabs)),
    p_month
  )
  on conflict (email) do update set
    logins = coalesce(u.logins, 0) + v_logins,
    tabs = public.usage_add_tabs(u.tabs, v_tabs),
    months = coalesce(u.months, '{}'::jsonb) || jsonb_build_object(p_month, jsonb_build_object(
      'logins', coalesce((u.months -> p_month ->> 'logins')::integer, 0) + v_logins,
      'tabs', public.usage_add_tabs(u.months -> p_month -> 'tabs', v_tabs)
    )),
    last_month = p_month;
end $$;

revoke all on function public.usage_add_tabs(jsonb, jsonb) from public, anon;
revoke all on function public.usage_stats_increment(text, text, integer, jsonb) from public, anon;
grant execute on function public.usage_add_tabs(jsonb, jsonb) to authenticated;
grant execute on function public.usage_stats_increment(text, text, integer, jsonb) to authenticated;
