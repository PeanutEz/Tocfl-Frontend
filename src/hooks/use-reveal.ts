"use client";

import { useEffect, useRef } from "react";

/**
 * Hiện dần phần tử khi cuộn tới (class `.reveal` -> `.reveal-in` trong globals.css), chỉ chạy một lần.
 * Đổi class trực tiếp trên DOM để không phải render lại. Giảm chuyển động / trình duyệt cũ: hiện ngay.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined" || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.classList.add("reveal-in");
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("reveal-in");
        io.disconnect();
      },
      { rootMargin: "0px 0px 6% 0px", threshold: 0 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}
