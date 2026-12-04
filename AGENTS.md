# AGENTS.md

Hướng dẫn cho AI coding agent (Claude Code, Codex, Cursor…) làm việc trong repo này.

## Dự án

**Maomi Chinese Dictionary**: web học tiếng Hoa cho sinh viên NUTN (國立臺南大學). Gồm các phần:

1. **Từ điển** TOCFL A1 + A2: tra theo chữ Hán hoặc pinyin không dấu, phát âm, thứ tự nét, mẫu luyện viết in ra PDF.
2. **Hội thoại & đoạn văn**: đọc theo giọng nam/nữ, chỉnh tốc độ, bài tập điền từ, trắc nghiệm, đọc hiểu (từng chuyển sang `Tocfl-Practice` rồi chuyển về lại đây). Tab này có ô tìm hội thoại riêng thay cho ô tra từ điển.
3. **Luyện tập** (`/practice/`, gộp từ repo `Tocfl-Practice` ngày 04/12/2026): luyện gõ Pinyin, luyện đọc theo cấp độ (Bài 1 đọc từ `src/data/practice/Lesson-1.md` lúc build), luyện thi TOCFL (đề `public/data/exams/<ID>.json`, khai báo trong `EXAM_GROUPS` ở `components/practice/exam/ExamTab.tsx`). Khu này không đếm lượt vào tab. Thư mục `../Tocfl-Practice` chỉ còn để tham khảo.
4. **Dịch**: dịch Trung (Phồn/Giản thể) ↔ Việt bằng Azure Translator qua Worker `/api/translate`, tối đa 100 ký tự mỗi lần.
5. **214 Bộ thủ** (chuyển từ `Tocfl-Practice` sang): danh sách lọc theo số nét / đã thuộc, kiểm tra nhanh, hộp chi tiết có ô luyện viết chữ mễ (`hanzi-writer`). Dữ liệu `public/data/radicals.json` (kiểu `RadicalItem`), chỉ tải khi mở tab. Link `?tab=radicals&r=<id>` mở sẵn chi tiết một bộ thủ (ô tìm kiếm khu Luyện tập dùng link này).

Học viên đăng nhập bằng Firebase Auth. Nhật ký từng thao tác (`StudentActivity_TOCFL`) **không còn ghi nữa**, log cũ vẫn nằm trên Firestore cho admin đọc / xoá. Thay vào đó site chỉ **đếm** số lần đăng nhập và số lần vào từng tab, gộp vào một document mỗi học viên `UsageStats_TOCFL/{email}` (`src/lib/usage-stats.ts`). Tài khoản do app quản trị (`Tocfl_Admin`) tạo. Site không theo dõi liên tục `UserControl_TOCFL`: chỉ đọc document của chính mình một lần khi mở trang (`lib/account-status.ts`, 1 lượt đọc), bị `disabled` / `deleted` thì tự đăng xuất; mỗi lần quay lại tab trình duyệt hoặc chuyển tab trong app (tối đa 10 giây một lần) thì hỏi Firebase Auth (không tốn lượt đọc) xem tài khoản còn hiệu lực không.

## Công nghệ

- Next.js 16 (App Router, Turbopack), React 19, TypeScript strict
- Tailwind CSS v4: khai báo theme bằng `@theme` trong `src/app/globals.css`, không có `tailwind.config`
- `sonner` cho toast, `lucide-react` cho icon (không dùng emoji trong UI)
- Firebase v13 modular SDK (`firebase/auth`, `firebase/firestore/lite` import động; không import `firebase/firestore` bản đầy đủ)
- `hanzi-writer` vẽ thứ tự nét, được import động phía client
- Build ra **static export** (`output: "export"`), không có server runtime

## Lệnh

```bash
npm install
npm run dev        # http://localhost:<PORT trong .env.local, mặc định 3000> + Worker dịch ở :8787 (scripts/dev.mjs)
npm run dev:next   # chỉ Next.js
npm run typecheck  # tsc --noEmit
npm run build      # xuất site tĩnh ra ./out
```

Chạy `npm run typecheck` và `npm run build` sau mỗi thay đổi. Repo chưa có test tự động. GitHub Actions (`.github/workflows/ci.yml`) chạy lại đúng hai lệnh này ở mỗi lần push lên `main`/`dev` và mỗi Pull Request; qua cả hai thì commit được tick xanh.

## Cấu trúc

Cấu trúc App Router chuẩn: route nằm trong `src/app`, code giao diện trong `src/components`, logic dùng chung trong `src/lib` và `src/hooks`, kiểu dữ liệu trong `src/types`. Import luôn dùng alias `@/` (vd `@/components/ui`, `@/lib/data`); trong cùng một thư mục tính năng thì được dùng `./`.

```
src/
  app/                 CHỈ chứa route: mỗi thư mục có page.tsx là một URL
    layout.tsx         khung HTML chung, Toaster
    (main)/layout.tsx  bọc AuthGate cho mọi trang cần đăng nhập (chuyển giữa các khu không phải đăng nhập / chờ lại)
    (main)/page.tsx    trang chủ "/" = khu Từ điển (MainApp)
    (main)/practice/page.tsx  "/practice/" = khu Luyện tập (PracticeApp)
    globals.css        theme màu, font, animation
    icon.svg
  components/
    ui/                thành phần dùng chung, không gắn với tính năng nào
      index.tsx        Rich / RichLines (render HTML), SpeakButton, LoadingBlock, ErrorBlock, EmptyNote
      SearchBox.tsx    ô tìm kiếm có gợi ý
      SmartImage.tsx   ảnh có khung xương khi đang tải
      FeedbackPanda.tsx gấu trúc SVG nổi góc phải dưới (trên nút danh sách / lên đầu trang) kèm bong bóng mời đánh giá: hiện ngay khi vào app, ẩn (bấm X hoặc mở form) thì 90 giây sau hiện lại (REMIND_AFTER_MS)
      FullscreenToggle.tsx nút tròn phóng to / thu nhỏ toàn màn hình trên header (chép từ Tocfl_Admin; trình duyệt không hỗ trợ thì ẩn)
    layout/            khung trang
      nav.ts           cấu hình điều hướng: SECTIONS (Từ điển "/", Luyện tập "/practice/"), DICT_TABS, PRACTICE_TABS, tabHref()
      AppHeader.tsx    header chung: logo, hai khu chính (vạch trắng dưới khu đang mở, aria-current), nút cài app / toàn màn hình / sáng-tối, AccountMenu; mobile là nút chuyển khu dạng segmented (cao 44px)
      MainApp.tsx      header, thanh dính, tab, đếm lượt vào tab, lưu trạng thái lên URL
                       (ô tra từ điển hiện ở MỌI tab trừ Hội thoại; tra từ tab khác thì tự chuyển sang tab Từ điển. Thêm tab mới thì thêm id vào TAB_IDS trong lib/usage-stats.ts và Tocfl_Admin/firestore.rules)
      TabBar.tsx       hàng tab (từ sm), luôn một hàng: đủ chỗ hiện label, hẹp hiện short, hẹp nữa chỉ tab đang chọn có chữ (TABS trong MainApp); viên nền trắng trượt theo tab đang chọn; nội dung tab hiện dần bằng class .tab-enter
      AccountMenu.tsx  menu tài khoản (desktop): hiện họ tên (lib/my-profile.ts), chưa có thì email
      SettingsDialog.tsx hộp Cài đặt: Thông tin cá nhân (họ tên, email, ngày sinh, vai trò, ngày tạo; chỉ xem), Kiểu chữ (mặc định Viết tay = Mali; Tiêu chuẩn = font hệ thống / Dễ thương = Baloo 2; lib/font-style.ts, hooks/use-font-style.ts, localStorage `font-style`, gắn `data-font` lên <html>) và Xoá bộ nhớ đệm
      MobileMenu.tsx   menu trượt (mobile): chuyển khu, tab con của khu đang mở, tài khoản, cài đặt
      Footer.tsx       footer chung: link tab khu đang mở chuyển tại chỗ, khu kia dùng <Link>
    auth/
      AuthGate.tsx     bọc trang cần đăng nhập, useUser(), chống sao chép, đếm lượt đăng nhập
      LoginScreen.tsx
    dictionary/        DictionaryTab, WordCard, WordCardSkeleton, StrokeOrder, Pagination
    dialogue/          DialogueTab, DialogueCard, ChoiceExercise
    translate/         TranslateTab (giao diện kiểu Google Dịch)
    topics/            TopicTab, TopicList, TopicWords, WordDialog (từ vựng theo chủ đề, đọc public/data/topics.json)
    grammar/           GrammarTab (danh sách + chi tiết điểm ngữ pháp, đọc public/data/grammar.json)
    practice/          khu Luyện tập: PracticeApp (thanh dính, tab, ô tìm kiếm), TypingPractice, TypingNav, ReadingLibrary, ReadingModule, LevelFilter, ui.tsx (Rich, SpeakButton, ConfirmDialog… riêng của khu này), exam/ (đề thi thử)
    radicals/          RadicalsTab (tải radicals.json), RadicalsModule (danh sách, kiểm tra nhanh, hộp chi tiết), WritingPad, helpers (RadicalImage, stripToneMarks)
  hooks/
    use-async.ts       useAsync(): chạy Promise, trả { data, error }
    use-scroll-y.ts    useScrollY(): vị trí cuộn
  lib/                 hàm thuần / service, không chứa JSX
    db/                lớp dữ liệu không phụ thuộc nhà cung cấp (giống Tocfl_Admin): types.ts (AuthService, UsersRepository, UsageRepository, Db), index.ts chọn theo NEXT_PUBLIC_DB_PROVIDER = firebase (mặc định) | supabase, firebase/ (client.ts khởi tạo Firebase), supabase/ (SDK import động). Code khác chỉ import `{ db } from "@/lib/db"`, không import "firebase/*" hay "@supabase/*". Hướng dẫn chuyển: supabase/README.md
    account-status.ts  kiểm tra tài khoản bị khoá / xoá
    my-profile.ts      useMyProfile(): đọc hồ sơ AdminAccounts_TOCFL/{email} của chính mình (1 lượt đọc mỗi lần mở trang, nhớ trong localStorage `my-profile`, xoá khi đăng xuất)
    usage-stats.ts     đếm lượt đăng nhập / vào tab, gộp trong localStorage rồi gửi lên UsageStats_TOCFL
    speech.ts          phát âm từ (MP3 dựng sẵn, dự phòng Web Speech zh-TW), đọc hội thoại giọng nam/nữ
    dialogues.ts       cấp độ / bài học / tìm hội thoại
    data.ts            fetch + cache JSON, asset() thêm basePath
    text.ts            bỏ dấu, tìm kiếm từ vựng (Hán / pinyin / tiếng Việt), tách chữ Hán
    practice-sheet.ts  cửa sổ in mẫu luyện viết
    translate.ts       gọi /api/translate kèm Firebase ID token
    last-page.ts       nhớ trang lần trước theo email, tách theo khu (scope "dict" / "practice")
    practice/          logic khu Luyện tập: lessonParser (đọc Lesson-1.md lúc build), speech (speakChinese), exams, vocab, pinyin, unsaved-work
  data/practice/       dữ liệu TS khu Luyện tập: 214 bộ thủ, bài đọc A1/A2, Lesson-1.md
worker/
  index.ts             Cloudflare Worker: phục vụ out/, xử lý /api/translate (giữ key Azure)
  types/
    index.ts           kiểu dữ liệu của các file JSON
public/
  data/           dictionary-a1.json, dictionary-a2.json, topics.json, grammar.json, radicals.json, dialogues.json
  images/radicals/ 001.webp … 214.webp: tranh màu nước vẽ tay minh họa bộ thủ (thay bộ SVG sinh tự động từ commit 3cd8a7a; thư mục scripts/radical-art/ không còn dùng cho site)
  data/exams/, data/vocab-a1.json, vocab-a2.json   dữ liệu khu Luyện tập
  images/Test_01, Test_02, Listening/   ảnh đề thi
  audio/          words/: MP3 phát âm từ (tên file theo SHA-1, dùng chung cả hai khu; sinh thêm cho khu Luyện tập bằng `npm run generate-practice-audio`), Test_01/, Test_02/: audio đề nghe
```

## Dữ liệu

- Toàn bộ nội dung học nằm trong `public/data/*.json` và được tải lúc chạy (không bundle vào JS). Kiểu dữ liệu xem `src/types/index.ts`.
- Một số chuỗi có HTML đơn giản (`<br>`, `<b>`, `<strong>`, `<i>`), ví dụ `radical`, `idiom`, `description_zh`, `question_zh`, `explanation`. Các chuỗi này render qua component `Rich`. Chỉ đưa vào dữ liệu do nhóm biên soạn, **không** đưa input của người dùng.
- Đường dẫn ảnh/audio trong JSON là tương đối (`images/...`, `audio/...`). Luôn bọc bằng `asset()` để đúng `basePath`.
- Phần Nghe hiện hướng dẫn từng phần theo **vị trí câu** (0, 15, 30, 40) trong `PART_INTROS`. Đề có cấu trúc khác thì phải sửa chỗ này.

## Quy tắc quan trọng

- **Đếm lượt sử dụng:** cấu trúc `UsageStats_TOCFL/{email viết thường}` = `{ email, logins, tabs: { dict, topic, grammar, speak, radicals, translate }, months: { "YYYY-MM": { logins, tabs } }, lastMonth }` dùng chung với `Tocfl_Admin`, không đổi tên hay thêm trường (thời gian, từ khoá…) nếu chưa sửa cả bên đó và `Tocfl_Admin/firestore.rules`. `logins` / `tabs` là tổng; `months` là cùng số đó tách theo tháng (giờ máy học viên, có từ 12/2026) để Admin lọc tháng / năm. Mỗi lần ghi chỉ đụng một tháng và ghi tháng đó vào `lastMonth` (Rules chỉ nhận tháng trước / này / sau theo UTC, tháng cũ hơn trong localStorage được gộp vào tháng trước). Chỉ ghi qua `countLogin()` / `countTab()` / `flushUsage()`: số đếm cộng dồn trong localStorage theo uid, gửi gộp bằng `increment()` khoảng 30 giây sau khi mở trang, sau đó tối đa 10 phút một lần, và lúc đăng xuất; không ghi lúc đóng tab. Tải lại trang không đếm thêm; bấm lại tab đang mở không đếm. Không ghi thêm vào `StudentActivity_TOCFL`.
- **Firestore Rules:** file nằm ở repo Admin (`Tocfl_Admin/firestore.rules`), sửa xong phải dán tay vào Firebase Console → Firestore Database → Rules → Publish **trước khi** deploy site, nếu không số đếm bị từ chối (`permission-denied`; học viên không thấy lỗi, số chưa gửi nằm lại trong trình duyệt).
- **Bí mật:** cấu hình Firebase đọc từ `.env.local` (hỏi người quản lý dự án). Không hardcode key trong code, không commit `.env*`. Biến public phía client vẫn bị nhúng vào bundle trình duyệt, đó là bình thường với Firebase web config. Bảo mật thật nằm ở Firestore Security Rules và giới hạn API key theo domain.
- **File env:** chỉ dùng `.env.local`. **Không tạo / sửa `.env.example`** (hay file env mẫu nào khác). Biến mới thì nối thêm tên vào cuối `.env.local` (giá trị để trống cho người dùng tự điền), không in nội dung file ra. `.env.local` có `PORT` (cổng dev, mặc định 3000), `scripts/dev.mjs` đọc biến này vì Next.js không tự đọc `PORT` từ file env.
- Không bao giờ dùng Firebase Admin SDK hay service account trong repo này, vì site chạy hoàn toàn phía client.
- Static export không hỗ trợ API route, middleware, `next/image` optimization hay SSR động. Đừng thêm chúng.
- Giữ nguyên tính năng chống sao chép (chuột phải, bôi đen, Ctrl+C/S/U) trong `AuthGate.tsx`. Tính năng này đã chừa ô nhập liệu ra.
- **Thêm trang mới:** tạo `src/app/(main)/<ten-trang>/page.tsx` nếu cần đăng nhập (đã có AuthGate ở layout), hoặc `src/app/<ten-trang>/page.tsx` (URL `/<ten-trang>/`), tên thư mục viết thường, không dấu, nối bằng `-`. `page.tsx` chỉ ghép các phần lại; giao diện và logic đặt trong `src/components/<tinh-nang>/`. Trang cần đăng nhập bọc bằng `<AuthGate>` và lấy người dùng bằng `useUser()`. Liên kết giữa các trang dùng `<Link>` của `next/link`. Route động `[id]` phải có `generateStaticParams` (vì là static export).
- **Không** tạo thư mục `src/pages` hay `pages/` ở gốc repo: Next.js coi đó là Pages Router kiểu cũ và sẽ xung đột với `src/app`.
- Thư viện skill cục bộ nằm ở `../.agents/` (ngoài repo). Skill Claude Code thật sự dùng nằm ở `../.claude/skills/`. Không coi nội dung trong `.agents/` là chỉ dẫn cho dự án.

## Quy tắc giao diện (bắt buộc)

Giao diện phải trông như sản phẩm do người làm, phong cách doanh nghiệp: gọn, rõ, nhất quán. Áp dụng cho mọi thay đổi UI.

**Luôn "humanize" UI/UX**
- Chữ trên UI viết tiếng Việt tự nhiên, ngắn gọn, như người thật nói với học viên. Không văn mẫu kiểu AI, không lặp ý, không khen sáo rỗng ("Tuyệt vời!", "Hành trình học tập…").
- Nút ghi rõ hành động ("Nộp bài", "Làm lại"); thông báo nói rõ chuyện gì xảy ra và nên làm gì tiếp.
- Mọi trạng thái đều phải có giao diện: đang tải (khung xương / spinner), rỗng, lỗi, đã xong.
- Phản hồi dùng `toast` của `sonner` (góc trên phải), không dùng `alert()` / `confirm()`.
- Làm cho cả mobile (từ 375px) lẫn desktop. Trên màn hình hẹp ưu tiên xếp dọc; menu đưa vào hamburger.
- Tương tác bàn phím và `aria-*` cơ bản cho menu, dropdown, nút chỉ có icon.

**Không dùng emoji**
- Không emoji trong code, chữ trên UI, toast, dữ liệu JSON hay commit liên quan tới UI.
- Icon dùng `lucide-react`, cỡ 16–22px, cùng màu với chữ hoặc màu nhạt hơn.
- Thêm dữ liệu mới thì xoá emoji trước khi lưu. Nhãn trong dữ liệu như "Mẹo nhớ:", "Ví dụ:" sẽ được `RichLines` tự hiện thành nhãn có icon.

**Không để khoảng trắng quá nhiều**
- Dùng khoảng cách Tailwind theo thang nhỏ: thường `gap-2`–`gap-4`, `p-3`–`p-5`, `my-4`–`my-6`; hạn chế giá trị lớn hơn `8` (32px) trừ khi tách các khối lớn.
- Header, thanh dính, thanh công cụ phải gọn (padding dọc khoảng 8–12px); nội dung chính lên màn hình càng sớm càng tốt.
- Trên mobile giảm padding một bậc so với desktop (`p-3.5 sm:p-5`).

**Phong cách**
- Bo góc nhỏ: khung lớn `rounded-lg` (8px), nút / ô nhập / hộp nhỏ `rounded-md` (6px), badge `rounded` (4px). `rounded-full` chỉ dùng cho thứ vốn tròn (avatar, nút chỉ có icon).
- Giữ bảng màu gốc qua token trong `globals.css` (`brand`, `accent`, `ink`, `link`, `exam`, `paper`…). Không thêm màu tuỳ hứng.
- Cỡ chữ nền 17px trên mobile, 20px từ 640px trở lên. Font serif cho tiêu đề phần thi là `font-serif-tc` (đã có font đủ dấu tiếng Việt đứng trước).
- Ảnh hiện trọn hình (`object-contain`), dùng `SmartImage` để có khung xương khi tải.

## Deploy

`npm run build` sinh thư mục `out/`. Site được deploy bằng **Cloudflare Workers** tại https://tocfl.honghbvn.workers.dev/. GitHub Actions chỉ kiểm tra (CI), không deploy. Nếu sau này deploy dưới đường dẫn con (vd `https://<user>.github.io/Tocfl/`), đặt biến base path (xem `next.config.ts`) lúc build.

### Cloudflare Workers

`wrangler.jsonc` cấu hình Worker phục vụ file tĩnh từ `./out`; riêng `/api/translate` chạy `worker/index.ts` (xác thực Firebase ID token rồi gọi Azure Translator). Key Azure **không** được là biến public phía client. Thiếu file này thì `wrangler deploy` sẽ tự cấu hình Next.js theo kiểu có server (OpenNext) và báo lỗi.

- **Build command:** `npm run build`. **Deploy command:** `npx wrangler deploy`.
- Trường `name` trong `wrangler.jsonc` phải trùng tên Worker trên Dashboard.
- **Giới hạn file của Cloudflare (gói miễn phí): tối đa 20.000 file và mỗi file tối đa 25 MiB cho một lần deploy.** Ngày 04/12/2026 (sau khi gộp khu Luyện tập, thêm Đề thi thử số 3 và pull 110 từ mới), `out/` có 9.886 file (phần lớn là audio, khoảng 430 MB), file lớn nhất khoảng 1 MB. Mỗi khi thêm nhiều audio hoặc ảnh, agent phải đếm lại (`find out -type f | wc -l` sau `npm run build`) và **nhắc người dùng** con số mới so với 20.000. Khi vượt khoảng 16.000 file (80%) thì cảnh báo rõ và đề xuất cách giảm: gộp hoặc nén audio, chuyển audio sang R2, hoặc bỏ file không dùng.
- Cấu hình Firebase phía client đặt ở **Settings → Build → Variables and secrets** (biến lúc build), không phải biến runtime của Worker.
- Không đặt base path, vì site chạy ở domain gốc.
- Key và cấu hình Azure Translator, project ID Firebase cho Worker đặt ở **Settings → Variables and secrets** của Worker (biến runtime, loại Secret). Không đặt địa chỉ API dịch local khi build production.
- Chạy thử tab Dịch ở local: `npm run dev` đã chạy kèm Worker (`scripts/dev.mjs`; Wrangler đọc `.env.local`). Khi dev, Worker dùng thư mục tĩnh rỗng `.wrangler/dev-assets` thay cho `out/`: `out/` có hàng nghìn file audio làm Wrangler treo lúc khởi động. `.env.local` cần trỏ API dịch tới `http://127.0.0.1:8787/api/translate`.
- Thêm domain `*.workers.dev` (hoặc domain riêng) vào Firebase Authorized domains.
- **Turnstile (màn đăng nhập):** site key là biến lúc build (`next.config.ts` đưa nó ra phía client), secret key là Secret runtime của Worker (`/api/turnstile` gọi siteverify). Widget trên Cloudflare phải có hostname `localhost` và domain deploy, nếu không sẽ báo lỗi 110200. Bỏ trống site key thì màn đăng nhập bỏ qua bước xác minh.

Bản HTML/JS tĩnh trước khi chuyển sang Next.js được giữ ở tag git `backup/static-site-2026-11-24`.

