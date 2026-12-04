# CLAUDE.md

Toàn bộ quy ước của dự án nằm trong AGENTS.md (dùng chung cho mọi agent):

@AGENTS.md

## Ghi chú riêng cho Claude Code

- Trả lời người dùng bằng tiếng Việt.
- Chạy `npm run typecheck` và `npm run build` sau mỗi thay đổi code. Kiểm tra UI bằng `npm run dev` trong trình duyệt có sẵn của app.
- Không đổi cấu trúc `UsageStats_TOCFL` (dùng chung với `Tocfl_Admin`) và không ghi lại nhật ký từng thao tác, trừ khi người dùng yêu cầu rõ. Sửa `Tocfl_Admin/firestore.rules` thì nhắc người dùng dán tay vào Firebase Console trước khi deploy.
- Không đọc hay in giá trị trong `.env.local` ra chat. Cần biết cấu hình nào đang dùng thì xem code đọc nó (`src/lib/db/firebase/client.ts`, `src/lib/db/supabase/client.ts`, `next.config.ts`, `worker/`) hoặc hỏi người dùng.
