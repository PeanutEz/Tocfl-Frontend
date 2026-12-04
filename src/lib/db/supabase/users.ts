// Hồ sơ (admin_accounts_tocfl) và dấu chặn (user_control_tocfl): site chỉ đọc dòng của chính mình (RLS ở Tocfl_Admin/supabase/schema.sql).
import type { UsersRepository } from "../types";
import { run, supabase, TABLES } from "./client";

type ProfileRow = {
  email: string;
  uid: string | null;
  name: string | null;
  birthday: string | null;
  role: string | null;
  created_at: string | null;
  modified_at: string | null;
};
type ControlRow = { email: string; uid: string | null; disabled: boolean | null; deleted: boolean | null };

const date = (v: string | null) => (v ? new Date(v) : null);

export const supabaseUsers: UsersRepository = {
  async getProfile(email) {
    const { data } = await run(
      (await supabase()).from(TABLES.accounts).select("email, uid, name, birthday, role, created_at, modified_at").eq("email", email).maybeSingle(),
    );
    const r = data as ProfileRow | null;
    if (!r) return null;
    return {
      email: r.email,
      uid: r.uid,
      name: r.name,
      birthday: r.birthday,
      role: r.role,
      createdAt: date(r.created_at),
      modifiedAt: date(r.modified_at),
    };
  },

  async getControl(email) {
    const { data } = await run((await supabase()).from(TABLES.controls).select("email, uid, disabled, deleted").eq("email", email).maybeSingle());
    const r = data as ControlRow | null;
    return r ? { uid: r.uid, disabled: r.disabled === true, deleted: r.deleted === true } : null;
  },
};
