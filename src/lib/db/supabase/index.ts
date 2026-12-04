// Bản Supabase: Supabase Auth + Postgres (bảng, RLS ở Tocfl_Admin/supabase/schema.sql; hàm RPC riêng ở supabase/schema.sql).
// Chỉ thư mục này được import "@supabase/*".
import type { Db } from "../types";
import { supabaseAuthService, SupabaseAuthCodeError } from "./auth";
import { SupabaseDbError } from "./client";
import { supabaseUsage } from "./usage";
import { supabaseUsers } from "./users";

/** Mã lỗi Supabase Auth -> mã kiểu Firebase (cùng bảng với Tocfl_Admin). */
const AUTH_CODES: Record<string, string> = {
  invalid_credentials: "auth/invalid-credential",
  email_address_invalid: "auth/invalid-email",
  validation_failed: "auth/invalid-email",
  user_banned: "auth/user-disabled",
  over_request_rate_limit: "auth/too-many-requests",
  over_email_send_rate_limit: "auth/too-many-requests",
  user_already_exists: "auth/email-already-in-use",
  email_exists: "auth/email-already-in-use",
  weak_password: "auth/weak-password",
  session_not_found: "auth/user-token-expired",
  session_expired: "auth/user-token-expired",
  refresh_token_not_found: "auth/user-token-expired",
  refresh_token_already_used: "auth/user-token-expired",
  bad_jwt: "auth/user-token-expired",
  user_not_found: "auth/user-token-expired",
};

/** Mã lỗi Postgres / PostgREST -> mã kiểu Firestore. */
function dbCode(e: SupabaseDbError): string {
  if (e.code === "42501" || e.status === 403) return "permission-denied";
  if (e.code === "PGRST301" || e.code === "PGRST303" || e.status === 401) return "unauthenticated";
  if (e.status === 429) return "resource-exhausted";
  if (e.status >= 500 || e.status === 0) return "unavailable";
  return e.code || "unknown";
}

function errorCode(e: unknown): string {
  if (e instanceof SupabaseAuthCodeError) return e.code;
  if (e instanceof SupabaseDbError) return dbCode(e);
  if (e && typeof e === "object" && "__isAuthError" in e) {
    const err = e as { code?: string; status?: number; name?: string };
    if (err.name === "AuthRetryableFetchError") return "auth/network-request-failed";
    if (err.code && AUTH_CODES[err.code]) return AUTH_CODES[err.code];
    if (err.status === 429) return "auth/too-many-requests";
    return err.code ? `auth/${err.code}` : "";
  }
  // fetch không tới được máy chủ
  if (e instanceof TypeError && /fetch/i.test(e.message)) return "unavailable";
  return "";
}

export const supabaseDb: Db = {
  provider: "supabase",
  label: "Supabase",
  rulesLabel: "Supabase RLS",
  auth: supabaseAuthService,
  users: supabaseUsers,
  usage: supabaseUsage,
  errorCode,
};
