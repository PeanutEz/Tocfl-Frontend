# Chuyển Tocfl (Từ điển + Luyện tập) sang Supabase

Site đang chạy bằng **Firebase** (mặc định). Mọi lượt đăng nhập / đọc / ghi đi qua lớp dữ liệu `src/lib/db/` (cùng
quy ước với `Tocfl_Admin/src/lib/db/`), nên muốn đổi sang Supabase chỉ cần chạy SQL, điền khoá và đổi một biến.
Không phải sửa code giao diện.

```
src/lib/db/
  types.ts        interface chung: AuthService, UsersRepository, UsageRepository, Db
  index.ts        chọn nhà cung cấp theo NEXT_PUBLIC_DB_PROVIDER, export `db`
  timeout.ts      timedRead / timedWrite (20 giây)
  firebase/       bản Firebase (Auth + Firestore lite), giữ nguyên cách làm cũ; client.ts là chỗ khởi tạo Firebase
  supabase/       bản Supabase (Supabase Auth + Postgres qua @supabase/supabase-js)
```

Code nghiệp vụ (`lib/account-status.ts`, `lib/my-profile.ts`, `lib/usage-stats.ts`, `lib/translate.ts`) và giao diện
(`AuthGate`, `LoginScreen`, `MainApp`, `PracticeApp`) chỉ import `{ db } from "@/lib/db"`. Không import thẳng
`firebase/*` hay `@supabase/*` ngoài `src/lib/db/firebase/` và `src/lib/db/supabase/`.

Site dùng gì của cơ sở dữ liệu:

| Việc | Firestore | Supabase |
|---|---|---|
| Đăng nhập email + mật khẩu, kiểm tra phiên còn hiệu lực | Firebase Auth | Supabase Auth |
| Đọc hồ sơ của chính mình (họ tên, ngày sinh, vai trò) | `AdminAccounts_TOCFL/{email}` | `admin_accounts_tocfl` |
| Đọc dấu khoá / xoá của chính mình | `UserControl_TOCFL/{email}` | `user_control_tocfl` |
| Cộng số lần đăng nhập / vào tab | `UsageStats_TOCFL/{email}` (`increment()`) | `usage_stats_tocfl` (RPC `usage_stats_increment`) |
| Token gửi kèm `/api/translate` | Firebase ID token | access token Supabase |

Tiến độ khu Luyện tập, trang lần trước, kiểu chữ... chỉ nằm trong `localStorage`, không lên cơ sở dữ liệu.

## 1. Tạo project và bảng

Site dùng **chung project Supabase với Tocfl_Admin** (chung tài khoản và chung bảng số lần dùng).

1. Làm theo `Tocfl_Admin/supabase/README.md` mục 1–2: tạo project, bật đăng nhập Email (nên tắt "Confirm email"),
   chạy **`Tocfl_Admin/supabase/schema.sql` trước**. File đó tạo cả ba bảng site này dùng, RLS và trigger kiểm tra số.
2. **SQL Editor > New query**, dán toàn bộ `Tocfl/supabase/schema.sql`, bấm **Run**. File này chỉ thêm hàm
   `usage_stats_increment` (và hàm phụ `usage_add_tabs`), không tạo bảng mới. Chạy lại nhiều lần không sao.
3. **Authentication > URL Configuration**: thêm domain site (vd `https://tocfl.honghbvn.workers.dev`) và
   `http://localhost:3000` vào Redirect URLs.

## 2. Điền khoá

**Project Settings > API** (hoặc Data API): chép **Project URL** và khoá **anon / publishable** vào `Tocfl/.env.local`
(đã có sẵn tên biến, để trống):

Danh sách biến liên quan trong `.env.local`: `NEXT_PUBLIC_DB_PROVIDER`, `NEXT_PUBLIC_SUPABASE_URL`,
`NEXT_PUBLIC_SUPABASE_ANON_KEY` (lúc build, phía trình duyệt) và `SUPABASE_SECRET_KEY` (chỉ Worker).

```
NEXT_PUBLIC_DB_PROVIDER=firebase
NEXT_PUBLIC_SUPABASE_URL=https://xxxx.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJ...   (hoặc sb_publishable_...)
```

Hai giá trị Supabase công khai (như cấu hình web Firebase), bảo mật nằm ở RLS. **Không** đưa `service_role` / secret
key vào `.env.local` hay site. Giữ nguyên mọi biến `NEXT_PUBLIC_FIREBASE_*` để quay lại Firebase được ngay.

Trên Cloudflare:

- **Settings > Build > Variables and secrets** (biến lúc build): `NEXT_PUBLIC_DB_PROVIDER`, `NEXT_PUBLIC_SUPABASE_URL`,
  `NEXT_PUBLIC_SUPABASE_ANON_KEY`.
- **Settings > Variables and secrets** của Worker (biến runtime, cho `/api/translate` kiểm tra token của học viên):
  `DB_PROVIDER=supabase`, `SUPABASE_URL` và **`SUPABASE_SECRET_KEY` đặt loại Secret** (khoá `sb_secret_...` /
  service role ở Project Settings > API Keys). Khoá này chỉ nằm ở Worker, **không bao giờ** đặt tên `NEXT_PUBLIC_*`
  và không đặt ở biến build. Lúc `npm run dev`, Wrangler đọc `.env.local` (có sẵn dòng `SUPABASE_SECRET_KEY=`, điền
  nếu muốn thử tab Dịch ở local); Worker tự dùng `NEXT_PUBLIC_DB_PROVIDER` / `NEXT_PUBLIC_SUPABASE_URL`. Chưa có secret
  key thì Worker tạm dùng anon key để hỏi token.

## 3. Đổi nhà cung cấp

Trong `.env.local` (và biến build trên Cloudflare):

```
NEXT_PUBLIC_DB_PROVIDER=supabase   # quay lại Firebase: firebase (hoặc xoá dòng này)
```

Biến được nhúng **lúc build**: chạy lại `npm run build` rồi deploy. Thiếu URL / anon key thì site hiện màn
"Thiếu cấu hình Supabase" thay cho màn đăng nhập.

Phải đổi **cùng lúc với Tocfl_Admin**, vì hai app dùng chung tài khoản và `usage_stats_tocfl`.

## 4. Chuyển dữ liệu từ Firestore (phác thảo)

Làm một lần cho cả hai app, theo `Tocfl_Admin/supabase/README.md` mục 5. Tóm tắt phần liên quan tới site này:

1. **Đóng băng ghi**: báo học viên tạm ngừng, hoặc làm vào giờ ít người dùng. Số đếm chưa gửi nằm lại trong
   `localStorage` của học viên và sẽ được gửi lên Supabase ở lần mở sau (cùng khoá theo uid, nhưng uid Supabase khác uid
   Firebase nên phần chưa gửi của phiên Firebase cũ sẽ bị bỏ qua, chấp nhận được).
2. **Tài khoản**: xuất bằng `firebase auth:export`, tạo lại trên Supabase (`auth.admin.createUser`, `email_confirm: true`)
   rồi gửi email đặt lại mật khẩu (Supabase không đọc được hash scrypt của Firebase). Ghi bảng đối chiếu uid cũ -> id mới.
3. **Dữ liệu** (script Node dùng service role key, xoá khoá sau khi xong):
   - `AdminAccounts_TOCFL` -> `admin_accounts_tocfl`: uid = id Supabase mới, `createdAt` / `modifiedAt` -> ISO.
   - `UserControl_TOCFL` -> `user_control_tocfl`.
   - `UsageStats_TOCFL` -> `usage_stats_tocfl`: `logins`, `tabs`, `months` giữ nguyên JSON, `lastMonth` -> `last_month`.
4. **Đối chiếu** số dòng với số document, đăng nhập thử một tài khoản học viên, mở vài tab, đợi khoảng 30 giây rồi kiểm
   tra dòng `usage_stats_tocfl` của tài khoản đó tăng đúng và Admin đọc được.
5. **Chuyển**: build cả hai app với `NEXT_PUBLIC_DB_PROVIDER=supabase`, đặt biến Worker, deploy. Giữ Firestore chỉ đọc
   vài tuần để quay lại nếu cần (đổi biến về `firebase` rồi build lại).
