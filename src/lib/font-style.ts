export const FONT_STORAGE_KEY = "font-style";

export type FontStyleChoice = "default" | "cute" | "hand";

/** Kiểu chữ khi học viên chưa chọn gì: Viết tay. Layout gắn sẵn data-font này lên <html> trong HTML tĩnh. */
export const DEFAULT_FONT_STYLE: FontStyleChoice = "hand";

/** Các kiểu chữ trong Cài đặt. `stack` là biến CSS khai báo trong globals.css (mục "Kiểu chữ").
 *  Font Latin có đủ dấu tiếng Việt và dấu pinyin; chữ Hán vẫn rơi xuống font CJK như mặc định. */
export const FONT_STYLES: { id: FontStyleChoice; label: string; note: string; stack: string }[] = [
  { id: "default", label: "Tiêu chuẩn", note: "Gọn, dễ đọc", stack: "var(--font-stack-default)" },
  { id: "cute", label: "Dễ thương", note: "Nét bo tròn mềm mại", stack: "var(--font-stack-cute)" },
  { id: "hand", label: "Viết tay", note: "Như chữ viết tay", stack: "var(--font-stack-hand)" },
];

export function isFontStyle(v: unknown): v is FontStyleChoice {
  return v === "cute" || v === "hand" || v === "default";
}

/** Đổi data-font trên <html> theo lựa chọn đã lưu trước khi trang hiện ra (đặt trong <head>) để không bị nháy kiểu chữ.
 *  Chưa lưu gì thì giữ data-font mặc định layout đã gắn sẵn. */
export const FONT_INIT_SCRIPT = `(function(){try{var f=localStorage.getItem("${FONT_STORAGE_KEY}");if(f==="default"||f==="cute"||f==="hand")document.documentElement.setAttribute("data-font",f);}catch(e){}})();`;
