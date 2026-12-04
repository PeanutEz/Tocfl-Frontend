// Nhớ trang học viên đang xem (tab, từ khoá, số trang, chủ đề, điểm ngữ pháp) để lần sau mở lại đúng chỗ.
// MainApp đã ghi trạng thái này lên URL dạng query (?tab=topic&topic=...); ở đây chỉ lưu / đặt lại chuỗi query đó.
// Lưu theo từng email để nhiều học viên dùng chung một máy không mở nhầm trang của nhau.

const PREFIX = "lastPage:";

/**
 * Mỗi khu (route) nhớ riêng: "dict" = trang Từ điển "/" (giữ khoá cũ `lastPage:<email>`),
 * "practice" = khu Luyện tập "/practice/" (`lastPage:practice:<email>`).
 */
export type PageScope = "dict" | "practice";
const key = (email: string, scope: PageScope) => PREFIX + (scope === "dict" ? "" : `${scope}:`) + email.toLowerCase();

/** Lưu query hiện tại (chuỗi rỗng = tab đầu tiên của khu đó). */
export function saveLastPage(email: string | null | undefined, query: string, scope: PageScope = "dict"): void {
  if (!email) return;
  try {
    localStorage.setItem(key(email, scope), query);
  } catch {
    // Trình duyệt chặn localStorage (chế độ riêng tư…): bỏ qua
  }
}

/**
 * Mở trang không kèm query (vd vào thẳng tên miền) thì đặt lại query đã lưu lên URL.
 * Gọi trước khi đọc URL để khôi phục trạng thái. Link có sẵn query (link chia sẻ, tải lại trang) được giữ nguyên.
 */
export function restoreLastPage(email: string | null | undefined, scope: PageScope = "dict"): void {
  if (!email || window.location.search) return;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(key(email, scope));
  } catch {
    return;
  }
  if (!saved) return;
  window.history.replaceState(window.history.state, "", `${window.location.pathname}?${saved}${window.location.hash}`);
}
