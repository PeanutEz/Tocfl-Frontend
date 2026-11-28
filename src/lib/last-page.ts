// Nhớ trang học viên đang xem (tab, từ khoá, số trang, chủ đề, điểm ngữ pháp) để lần sau mở lại đúng chỗ.
// MainApp đã ghi trạng thái này lên URL dạng query (?tab=topic&topic=...); ở đây chỉ lưu / đặt lại chuỗi query đó.
// Lưu theo từng email để nhiều học viên dùng chung một máy không mở nhầm trang của nhau.

const PREFIX = "lastPage:";
const key = (email: string) => PREFIX + email.toLowerCase();

/** Lưu query hiện tại (chuỗi rỗng = trang Từ điển đầu tiên). */
export function saveLastPage(email: string | null | undefined, query: string): void {
  if (!email) return;
  try {
    localStorage.setItem(key(email), query);
  } catch {
    // Trình duyệt chặn localStorage (chế độ riêng tư…): bỏ qua
  }
}

/**
 * Mở trang không kèm query (vd vào thẳng tên miền) thì đặt lại query đã lưu lên URL.
 * Gọi trước khi đọc URL để khôi phục trạng thái. Link có sẵn query (link chia sẻ, tải lại trang) được giữ nguyên.
 */
export function restoreLastPage(email: string | null | undefined): void {
  if (!email || window.location.search) return;
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(key(email));
  } catch {
    return;
  }
  if (!saved) return;
  window.history.replaceState(window.history.state, "", `${window.location.pathname}?${saved}${window.location.hash}`);
}
