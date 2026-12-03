"use client";

import { useCallback, useSyncExternalStore } from "react";
import { DEFAULT_FONT_STYLE, FONT_STORAGE_KEY, isFontStyle, type FontStyleChoice } from "@/lib/font-style";

const listeners = new Set<() => void>();

/** Đọc từ <html data-font> (script trong <head> đã gắn theo localStorage), kể cả khi localStorage bị chặn. */
function readChoice(): FontStyleChoice {
  const f = document.documentElement.getAttribute("data-font");
  return isFontStyle(f) ? f : DEFAULT_FONT_STYLE;
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

/** Kiểu chữ học viên chọn trong Cài đặt (lưu localStorage, áp bằng data-font trên <html>). */
export function useFontStyle() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => DEFAULT_FONT_STYLE);

  const setFontStyle = useCallback((next: FontStyleChoice) => {
    try {
      // Luôn lưu, kể cả "default": mặc định giờ là Viết tay nên bỏ trống sẽ quay về Viết tay
      localStorage.setItem(FONT_STORAGE_KEY, next);
    } catch {
      // Trình duyệt chặn localStorage: vẫn đổi kiểu chữ cho phiên hiện tại
    }
    document.documentElement.setAttribute("data-font", next);
    listeners.forEach((cb) => cb());
  }, []);

  return { choice, setFontStyle };
}
