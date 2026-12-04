// Chọn nhà cung cấp dữ liệu lúc build: NEXT_PUBLIC_DB_PROVIDER = "firebase" (mặc định) | "supabase" | "api"
// ("api" = đăng nhập cookie access-token / refresh-token qua Worker, xem ./api).
// Code nghiệp vụ và giao diện chỉ import từ "@/lib/db", không import thẳng "firebase/*" hay "@supabase/*".
import { apiDb } from "./api";
import { firebaseDb } from "./firebase";
import { supabaseDb } from "./supabase";
import type { Db, DbProvider } from "./types";

const RAW = process.env.NEXT_PUBLIC_DB_PROVIDER;
export const DB_PROVIDER: DbProvider = RAW === "supabase" || RAW === "api" ? RAW : "firebase";

export const db: Db = DB_PROVIDER === "api" ? apiDb : DB_PROVIDER === "supabase" ? supabaseDb : firebaseDb;

export { apiBase } from "./api";
export type * from "./types";
