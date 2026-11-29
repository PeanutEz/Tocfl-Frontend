"use client";

import { useCallback, useEffect, useSyncExternalStore } from "react";
import { flushSync } from "react-dom";
import { THEME_STORAGE_KEY as STORAGE_KEY } from "@/lib/theme";

export type ThemeChoice = "light" | "dark" | "system";
/** Điểm bắt đầu hiệu ứng đổi giao diện (thường là tâm nút vừa bấm), toạ độ theo viewport. */
export type ThemeOrigin = { x: number; y: number };

const REVEAL_MS = 500;
const FADE_MS = 300;

const listeners = new Set<() => void>();

function readChoice(): ThemeChoice {
  try {
    const t = localStorage.getItem(STORAGE_KEY);
    // Chưa chọn gì thì mặc định là Sáng
    return t === "dark" || t === "system" ? t : "light";
  } catch {
    return "light";
  }
}

function systemDark(): boolean {
  return window.matchMedia("(prefers-color-scheme: dark)").matches;
}

function isDark(choice: ThemeChoice): boolean {
  return choice === "dark" || (choice === "system" && systemDark());
}

function apply(choice: ThemeChoice) {
  document.documentElement.classList.toggle("dark", isDark(choice));
}

/** Tâm của phần tử (dùng cho nút bấm, kể cả khi bấm bằng bàn phím: clientX/Y lúc đó là 0). */
export function originOf(el: Element): ThemeOrigin {
  const r = el.getBoundingClientRect();
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 };
}

/**
 * Đổi giao diện có hiệu ứng:
 * - Trình duyệt có View Transitions: giao diện mới lan ra thành vòng tròn từ nút vừa bấm.
 * - Không có: các màu chuyển mờ dần (class .theme-fade trong globals.css).
 * - Người dùng bật "giảm chuyển động": đổi ngay.
 */
function applyAnimated(choice: ThemeChoice, origin?: ThemeOrigin) {
  const root = document.documentElement;
  const commit = () => {
    apply(choice);
    notify();
  };
  // Giao diện thực tế không đổi (vd Tối -> Theo máy khi máy đang tối): không cần hiệu ứng
  if (root.classList.contains("dark") === isDark(choice) || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    commit();
    return;
  }

  if (typeof document.startViewTransition !== "function") {
    root.classList.add("theme-fade");
    commit();
    window.setTimeout(() => root.classList.remove("theme-fade"), FADE_MS);
    return;
  }

  const x = origin?.x ?? window.innerWidth / 2;
  const y = origin?.y ?? 0;
  const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  // flushSync: icon Sáng/Tối và nút đang chọn đổi ngay trong ảnh chụp "sau", không đổi trễ khi hiệu ứng xong
  const transition = document.startViewTransition(() => flushSync(commit));
  transition.ready
    .then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: REVEAL_MS, easing: "cubic-bezier(0.22, 1, 0.36, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {
      // Hiệu ứng bị huỷ (vd tab bị ẩn): giao diện vẫn đã đổi
    });
}

function subscribe(cb: () => void) {
  listeners.add(cb);
  return () => listeners.delete(cb);
}

function notify() {
  listeners.forEach((cb) => cb());
}

/** Lựa chọn giao diện của học viên (Sáng / Tối / Theo máy) và giao diện đang hiển thị thực tế. */
export function useTheme() {
  const choice = useSyncExternalStore(subscribe, readChoice, () => "light" as ThemeChoice);
  const resolved = useSyncExternalStore(
    subscribe,
    (): "dark" | "light" => (document.documentElement.classList.contains("dark") ? "dark" : "light"),
    () => "light" as const,
  );

  // "Theo máy": đổi theo hệ điều hành ngay khi người dùng đổi cài đặt máy
  useEffect(() => {
    const mq = window.matchMedia("(prefers-color-scheme: dark)");
    const onChange = () => {
      if (readChoice() === "system") applyAnimated("system");
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  /** origin: điểm bắt đầu hiệu ứng vòng tròn, thường là originOf(nút vừa bấm). */
  const setTheme = useCallback((next: ThemeChoice, origin?: ThemeOrigin) => {
    try {
      localStorage.setItem(STORAGE_KEY, next);
    } catch {
      // Trình duyệt chặn localStorage: vẫn đổi giao diện cho phiên hiện tại
    }
    applyAnimated(next, origin);
  }, []);

  return { choice, resolved, setTheme };
}
