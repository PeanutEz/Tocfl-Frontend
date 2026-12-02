# Style Guide — Maomi Chinese Dictionary (NUTN)

Tài liệu quy chuẩn giao diện và phong cách thiết kế cho dự án **Maomi Chinese Dictionary** (Next.js 16 + Tailwind CSS v4). Toàn bộ token được khai báo bằng `@theme` trong `src/app/globals.css` (không dùng `tailwind.config`).

---

## 1. Triết lý thiết kế

- **Gọn, rõ, nhất quán:** phong cách sản phẩm học thuật – doanh nghiệp, đưa nội dung học lên màn hình sớm nhất có thể.
- **Humanize UI/UX:** văn bản tiếng Việt tự nhiên, ngắn gọn, trực diện; nút bấm ghi rõ hành động (`Nộp bài`, `Làm lại`, `Ở lại làm tiếp`); thông báo nói rõ chuyện gì xảy ra và bước tiếp theo. Không dùng văn mẫu sáo rỗng.
- **Không dùng emoji:** tuyệt đối không dùng emoji trong UI, code, toast hay dữ liệu JSON. Dùng icon từ `lucide-react`.
- **Đầy đủ trạng thái:** mọi màn hình/tác vụ đều có giao diện cho 4 trạng thái: đang tải (skeleton / spinner), rỗng (`EmptyNote`), lỗi (`ErrorBlock`), và hoàn tất (`toast`).

---

## 2. Hệ thống màu sắc (Design Tokens)

Mọi màu mới đều phải dùng token trong `src/app/globals.css` để tự động thích ứng giữa chế độ **Sáng** và **Tối** (`.dark` trên `<html>`, đổi qua `localStorage["theme"]`).

### 2.1. Màu thương hiệu & ngữ nghĩa

| Token | Tailwind class ví dụ | Sáng (Light) | Tối (Dark) | Mục đích sử dụng |
| --- | --- | --- | --- | --- |
| `--color-brand` | `bg-brand`, `text-brand` | `#b22222` | `#c0332c` | Header, thanh dính, nút chính, thanh cuộn, tab active |
| `--color-brand-dark` | `hover:bg-brand-dark` | `#8f1b1b` | `#9c2722` | Trạng thái hover của `brand` |
| `--color-accent` | `bg-accent`, `text-accent` | `#d84b6b` | `#e06a85` | Màn đăng nhập, phân trang, badge cấp độ, gợi ý đang chọn |
| `--color-link` | `text-link`, `bg-link/10` | `#2980b9` | `#5dade2` | Pinyin, nút phát âm (`SpeakButton`), nhãn ví dụ |
| `--color-gold` | `bg-gold` | `#f39c12` | `#f39c12` | Badge cấp độ TOCFL (`TOCFL A1`, `TOCFL A2`) |
| `--color-success` | `text-success` | `#27ae60` | `#3fbf73` | Đáp án đúng, trạng thái hoàn thành |
| `--color-danger` | `text-danger`, `border-danger` | `#e74c3c` | `#ef6b5c` | Báo lỗi, đáp án sai, viền khối từ ghép |

### 2.2. Màu trung tính (Surface, Border, Text)

| Token | Sáng (Light) | Tối (Dark) | Mục đích sử dụng |
| --- | --- | --- | --- |
| `--color-page` | `#f0f2f5` | `#0f1215` | Nền toàn trang (`body`) |
| `--color-surface` | `#ffffff` | `#1a1f24` | Nền khung chính, thẻ (`WordCard`, `TopicCard`), ô nhập, menu, modal |
| `--color-soft` | `#f8f9fa` | `#22282e` | Nền phụ bên trong thẻ, khối giải thích, khung xương tải |
| `--color-soft-strong` | `#e9ecef` | `#2c333a` | Nút phụ (`Trở về`, phân trang), hover trên `bg-soft` |
| `--color-line` | `#e5e5e5` | `#2f363d` | Viền mảnh của thẻ, đường ngăn cách |
| `--color-line-strong` | `#c4c9cc` | `#4a535c` | Viền ô nhập, viền hover của thẻ, viền nét đứt |
| `--color-ink` | `#2c3e50` | `#e4e7ea` | Màu chữ chính |
| `--color-subtle` | `#666666` | `#b4bcc3` | Chữ phụ đậm (nghĩa ngắn, mô tả đề thi, phụ chú) |
| `--color-muted` | `#7f8c8d` | `#919ca5` | Chữ mờ trung bình (IPA, số lượng từ, nhãn phụ) |
| `--color-faint` | `#a0a0a0` | `#7c868f` | Placeholder, `EmptyNote`, dấu phân cách |
| `--color-contrast` | `#000000` | `#ffffff` | Dùng kèm độ mờ (`bg-contrast/10`, `border-contrast/10`) cho hover/viền tinh tế |

### 2.3. Bảng màu khu Luyện thi TOCFL

| Token | Sáng (Light) | Tối (Dark) | Mục đích sử dụng |
| --- | --- | --- | --- |
| `--color-exam` | `#a8342f` | `#c94a43` | Tiêu đề đề thi, nút chọn kỹ năng đang mở |
| `--color-paper` | `#f8f1de` | `#29251d` | Nền giấy thi, nút kỹ năng chưa chọn |
| `--color-cream` | `#fdfaf1` | `#201d18` | Nền thẻ câu hỏi / đoạn đọc |
| `--color-sand` | `#c8b997` | `#6b604a` | Viền nút và khung khu luyện thi |
| `--color-sand-light` | `#e6dfcc` | `#3a3428` | Viền phụ, đường kẻ ngăn trong đề thi |
| `--color-slate-exam` | `#3b4d61` | `#b9c7d6` | Chữ nhấn phụ trong khu luyện thi |

### 2.4. Màu khối nội dung trong `WordCard`

- **Bộ thủ & cấu tạo:** `border-l-4 border-[#1abc9c] bg-[#e8f6f3]`, nhãn `text-[#16a085]`.
- **Từ ghép:** `border-l-4 border-danger bg-[#fff8f8]`, thẻ con `border-[#ffcccc] bg-surface`, chữ Hán `text-[#d35400]`, nhãn `text-[#c0392b]`.
- **Giải thích:** `border-l-[5px] border-brand bg-soft`.
- **Ví dụ:** `bg-[#f0f7ff]`, nhãn `text-link`.

> Các mã hex nhấn nhạt ở trên đều đã có quy tắc chuyển sang nền mờ trong `.dark` tại `src/app/globals.css`. Khi tạo thành phần mới, ưu tiên dùng token `@theme` thay vì mã hex cứng.

---

## 3. Kiểu chữ (Typography)

### 3.1. Bộ font

| Token | Class | Font stack | Dùng cho |
| --- | --- | --- | --- |
| `--font-sans` | `font-sans` (mặc định) | `"Segoe UI", system-ui, -apple-system, "Microsoft JhengHei", "PingFang TC", Arial, sans-serif` | Toàn bộ giao diện, chữ Việt + chữ Hán phổ thông |
| `--font-serif-tc` | `font-serif-tc` | `"Noto Serif", "Times New Roman", "Noto Serif TC", "PMingLiU", "Songti TC", serif` | Tiêu đề đề thi, phần thi TOCFL (font Latin có đủ dấu tiếng Việt đặt trước để tránh vỡ dấu) |
| `--font-kai` | `font-kai` | `"Kaiti TC", "STKaiti", "KaiTi", serif` | Chữ Hán kiểu Khải thư (luyện viết / minh hoạ nét chữ) |

### 3.2. Thang cỡ chữ & độ giãn dòng

- **Chữ nền (`body`):**
  - Mobile (`< 640px`): `17px`, `line-height: 1.65`
  - Tablet & Desktop (`≥ 640px`): `20px`, `line-height: 1.7`
- **Thang chữ thường dùng trong UI:**
  - Tiêu đề ứng dụng (`<h1>`): `text-[22px] sm:text-[28px] font-bold leading-tight`
  - Tiêu đề mục / đề thi (`<h2>`): `text-xl sm:text-2xl font-bold` (khu thi dùng `font-serif-tc text-[21px] sm:text-[26px]`)
  - Chữ Hán chính trong `WordCard`: `text-[42px] sm:text-[48px] md:text-[64px] font-bold leading-tight`
  - Pinyin: `text-[1.5em] text-link` (trong thẻ từ điển), `text-[0.85em] text-muted` (trong thẻ gọn của Chủ đề)
  - Nút tab & nút hành động: `text-[15px] font-bold` hoặc `text-base font-semibold`
  - Nhãn phụ / metadata / badge: `text-xs` – `text-sm`

---

## 4. Bố cục, Khoảng cách & Responsive

### 4.1. Khung trang & thanh dính

- `body`: `min-h-screen px-1.5 py-2 antialiased sm:px-5 sm:py-5`
- Khung chứa chính (`MainApp`): `mx-auto w-full max-w-[1400px] rounded-lg bg-surface p-2 shadow-[0_5px_15px_rgba(0,0,0,0.1)] sm:w-[96%] sm:p-5`
- Header đỏ (`bg-brand rounded-t-lg`): gọn (`px-4 pt-3 sm:px-5 sm:pt-4`).
- Thanh tìm kiếm + tab (`sticky top-0 z-40 rounded-b-lg bg-brand px-2.5 py-2.5 sm:px-4`): khi cuộn quá `120px` thêm bóng `shadow-[0_8px_24px_rgba(0,0,0,0.25)]`. Chiều cao thực tế được đồng bộ vào biến CSS `--sticky-h` qua `ResizeObserver` để các thanh dính phụ bên dưới bám sát không bị che.
- Nội dung chính (`<main>`): `mt-4 sm:mt-5`.

### 4.2. Quy tắc khoảng cách (Spacing)

- Ưu tiên thang nhỏ, gọn mắt, không để khoảng trắng thừa:
  - Khoảng cách phần tử (`gap`): `gap-2` đến `gap-4` (8px–16px).
  - Đệm khung (`padding`): mobile giảm một bậc so với desktop, ví dụ `p-3.5 sm:p-5` hoặc `px-3.5 py-2.5 sm:px-4 sm:py-3`.
  - Khoảng cách dọc giữa các khối: `my-4` – `my-6`; hạn chế vượt quá `8` (`32px`) trừ khi tách khối lớn.

### 4.3. Breakpoints & Mobile-first

Hỗ trợ từ **375px** đến desktop rộng:
- `< 640px` (mobile): xếp dọc, ẩn thanh `TabBar`, chuyển điều hướng + tài khoản + cài đặt vào `MobileMenu` (nút hamburger `h-11 w-11` bên trái `SearchBox`).
- `sm` (`≥ 640px`): hiện `TabBar`, hiện nút `FullscreenToggle`, `ThemeToggle`, `AccountMenu` trên header, tăng cỡ chữ nền lên `20px`.
- `md` (`≥ 768px`): lưới 2 cột cho danh sách từ theo chủ đề, bố cục ngang cho đầu `WordCard` (chữ bên trái, ảnh minh hoạ bên phải).
- `lg` (`≥ 1024px`): lưới 4 cột cho danh sách chủ đề (`TopicList`).

---

## 5. Bo góc, Viền & Đổ bóng

### 5.1. Bo góc (Border Radius)

- **Khung lớn / thẻ / modal / dropdown:** `rounded-lg` (`8px`)
- **Nút bấm / ô nhập / hộp nội dung nhỏ / viên tab:** `rounded-md` (`6px`)
- **Badge / nhãn nhỏ:** `rounded` (`4px`)
- **Hình tròn (`rounded-full`):** chỉ dùng cho phần tử vốn tròn như avatar, nút chỉ có icon (`SpeakButton`, nút đóng modal, nút lên đầu trang, nút menu mobile) và ô tìm kiếm kiểu pill (`SearchBox`).

### 5.2. Viền (Border)

- Viền thẻ tiêu chuẩn: `border border-line` (hover nâng lên `hover:border-line-strong`).
- Thẻ bấm được (`.lift-card`): rê chuột thì viền chuyển đỏ nhạt `hover:border-brand/40`. Thẻ nền `bg-soft` không viền thì thêm `border border-transparent` để lúc thường vẫn không thấy viền.
- Khối nhấn bên trong thẻ từ: viền trái dày `border-l-4` hoặc `border-l-[5px]`.
- Dòng ngăn cách trong danh sách ví dụ: `border-b border-dashed border-line-strong last:border-0`.

### 5.3. Đổ bóng (Elevation)

- Thẻ nội dung thông thường: `shadow-[0_2px_6px_rgba(0,0,0,0.04)]` hoặc `shadow-[0_5px_15px_rgba(0,0,0,0.05)]`
- Khung chính / hộp đăng nhập: `shadow-[0_5px_15px_rgba(0,0,0,0.1)]`
- Dropdown / gợi ý tìm kiếm / khung ảnh minh hoạ: `shadow-[0_8px_20px_rgba(0,0,0,0.12)]` – `rgba(0,0,0,0.15)`
- Thanh dính khi cuộn: `shadow-[0_8px_24px_rgba(0,0,0,0.25)]`
- Modal (`WordDialog`, `ConfirmDialog`): `shadow-[0_20px_50px_rgba(0,0,0,0.3)]` với nền phủ `bg-black/45`.

---

## 6. Icon, Hình ảnh & Nội dung văn bản

- **Icon:** dùng `lucide-react`, cỡ phổ biến `16px`–`22px` (icon lớn trong thẻ nổi bật/đăng nhập `30px`), kế thừa màu chữ hoặc màu nhạt hơn (`text-muted`, `text-faint`).
- **Hình ảnh:** luôn hiển thị trọn hình (`object-contain`), bọc bằng component `SmartImage` để có khung xương khi đang tải, và bọc đường dẫn bằng `asset()`. Ảnh tắt kéo thả mặc định (`-webkit-user-drag: none`).
- **HTML từ dữ liệu biên soạn:** render qua `<Rich>` hoặc `<RichLines>` (`src/components/ui/index.tsx`). `RichLines` tự động nhận diện các tiền tố `Mẹo nhớ:`, `Ví dụ:`, `Tục ngữ:` để gắn icon tương ứng (`Lightbulb`, `Quote`, `ScrollText`). Không truyền input người dùng vào `Rich`.

---

## 7. Thành phần UI & Phản hồi chuẩn

- **Toast (`sonner`):** cấu hình trong `ThemedToaster` (`position="top-right"`, `richColors`, `closeButton`, `duration={3500}`, `fontSize: 15`). Không dùng `alert()` / `confirm()`.
- **Xác nhận thao tác nguy hiểm:** dùng `ConfirmDialog` (ví dụ: đăng xuất hoặc đổi đề khi còn câu chưa nộp).
- **Trạng thái tải / lỗi / rỗng:**
  - Đang tải: skeleton `animate-pulse` với nền `bg-soft` / `bg-soft-strong` (ưu tiên cho danh sách/thẻ) hoặc `<LoadingBlock />`.
  - Lỗi: `<ErrorBlock message="..." />` (`border-danger/30 bg-danger/5 text-danger`).
  - Rỗng: `<EmptyNote>...</EmptyNote>` (`text-base italic text-faint`).
- **TabBar:** viên nền trắng cố định (`bg-white text-brand`) trượt mượt bằng `transform` + `ResizeObserver` khi đổi tab (giữ màu trắng cố định để nổi trên nền đỏ `bg-brand` ở cả Sáng lẫn Tối).
- **Phản hồi nhấn nút:** các nút tương tác dùng `cursor-pointer transition active:scale-95` (hoặc `active:scale-[0.98]` / `active:scale-[0.99]` với thẻ lớn).

---

## 8. Chuyển động & Hoạt ảnh (Motion)

Định nghĩa tập trung trong `src/app/globals.css`:

| Class | Thời lượng & easing | Công dụng |
| --- | --- | --- |
| `.page-enter` | `0.35s ease-out` | Nội dung trang/danh sách mới hiện dần lên (`translateY(8px) → 0`) |
| `.tab-enter` | `0.3s ease-out` | Hiệu ứng khi chuyển tab trong `MainApp` |
| `.slide-down` | `0.55s cubic-bezier(0.22, 1, 0.36, 1)` | Khung đăng nhập, hộp thoại trượt xuống |
| `.fade-in` | `0.6s ease-out` | Nền phủ modal, trích dẫn màn hình chờ |
| `.reveal` → `.reveal-in` | `0.3s ease-out` (opacity), `0.35s cubic-bezier(0.22, 1, 0.36, 1)` (translate) | Thẻ trong lưới hiện dần khi cuộn tới (`hooks/use-reveal.ts`), chỉ một lần; ô cùng hàng lệch nhau qua `--reveal-delay`. Bọc ngoài `.lift-card`, không gắn chung |
| `.flash` | `1.6s ease-out` | Viền xanh `#2ecc71` nháy nổi bật khi nhảy tới một mục cụ thể |
| `.loading-bar` / `.loading-m-bar` | `1.1s` / `1.75s infinite` | Thanh tiến trình chuyển trang và logo chữ M khi tải |
| Đổi Sáng / Tối | View Transitions API (fallback `.theme-fade` `0.3s ease`) | Hiệu ứng vòng tròn lan từ vị trí bấm nút đổi theme |

- **Tôn trọng cài đặt hệ thống:** toàn bộ animation trên tự động tắt khi người dùng bật `@media (prefers-reduced-motion: reduce)`.

---

## 9. Khả năng truy cập (Accessibility)

- Nút chỉ có icon bắt buộc có `aria-label` và `title`.
- Modal có `role="dialog"`, `aria-modal="true"`, tự focus nút đóng khi mở, hỗ trợ phím `Esc` để đóng (và `ArrowLeft` / `ArrowRight` trong `WordDialog`), trả focus về phần tử trước khi đóng.
- Ô tìm kiếm dùng `role="combobox"`, `aria-expanded`, `aria-autocomplete="list"`, danh sách gợi ý dùng `role="listbox"` / `role="option"` / `aria-selected`, hỗ trợ điều hướng bằng phím mũi tên và `Enter`.
- Nhóm nút chọn giao diện dùng `role="radiogroup"` / `role="radio"` / `aria-checked`; nút bật/tắt trạng thái dùng `aria-pressed`.
- Thanh cuộn tuỳ chỉnh đồng bộ màu thương hiệu (`scrollbar-color: var(--color-brand) var(--color-page)`).
