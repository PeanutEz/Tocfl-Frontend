"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { ExternalLink, GraduationCap, type LucideIcon } from "lucide-react";
import { TOCFL_PRACTICE_URL } from "@/lib/links";

type Tab<T extends string> = { id: T; label: string; icon: LucideIcon };
type Pill = { left: number; top: number; width: number; height: number };

/**
 * Hàng tab trên thanh dính (màn hình từ sm). Tab đang chọn có một "viên" nền trắng trượt tới khi đổi tab.
 * Viên nền màu trắng cố định (không theo theme) để nổi trên nền đỏ ở cả giao diện sáng lẫn tối.
 */
export default function TabBar<T extends string>({
  tabs,
  current,
  onSelect,
}: {
  tabs: readonly Tab<T>[];
  current: T;
  onSelect: (id: T) => void;
}) {
  const navRef = useRef<HTMLElement>(null);
  const btnRefs = useRef(new Map<T, HTMLButtonElement>());
  const [pill, setPill] = useState<Pill | null>(null);
  // Lần đo đầu chỉ đặt vị trí, không trượt từ góc trái vào
  const [animate, setAnimate] = useState(false);

  const measure = useCallback(() => {
    const el = btnRefs.current.get(current);
    if (!el || el.offsetWidth === 0) return; // nav đang ẩn (màn hình nhỏ)
    setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
  }, [current]);

  useLayoutEffect(() => {
    measure();
  }, [measure]);

  useLayoutEffect(() => {
    if (!pill || animate) return;
    const r = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(r);
  }, [pill, animate]);

  // Đổi cỡ cửa sổ / font tải xong / tab xuống dòng: đo lại
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav) return;
    const ro = new ResizeObserver(() => measure());
    ro.observe(nav);
    return () => ro.disconnect();
  }, [measure]);

  return (
    <nav ref={navRef} className="relative mt-2 hidden flex-wrap items-center justify-center gap-2 sm:flex" aria-label="Chức năng">
      {pill && (
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.18)] ${
            animate ? "transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""
          }`}
          style={{ width: pill.width, height: pill.height, transform: `translate(${pill.left}px, ${pill.top}px)` }}
        />
      )}
      {tabs.map(({ id, label, icon: Icon }) => {
        const active = id === current;
        return (
          <button
            key={id}
            ref={(el) => {
              if (el) btnRefs.current.set(id, el);
              else btnRefs.current.delete(id);
            }}
            type="button"
            onClick={() => onSelect(id)}
            aria-current={active ? "page" : undefined}
            className={`relative z-10 inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3.5 py-1.5 text-[15px] font-bold transition-colors duration-300 ${
              active
                ? // Chưa đo xong thì tự tô nền trắng để không bị nháy
                  `text-brand ${pill ? "" : "bg-white"}`
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <Icon size={17} className={`transition-transform duration-300 ${active ? "scale-110" : ""}`} />
            {label}
          </button>
        );
      })}
      <a
        href={TOCFL_PRACTICE_URL}
        target="_blank"
        rel="noopener noreferrer"
        title="Mở trang Luyện tập TOCFL ở tab mới"
        className="relative z-10 inline-flex items-center gap-1.5 rounded-md bg-white/15 px-3.5 py-1.5 text-[15px] font-bold text-white transition-colors duration-300 hover:bg-white/25"
      >
        <GraduationCap size={17} />
        Luyện tập TOCFL
        <ExternalLink size={14} className="opacity-80" aria-hidden />
      </a>
    </nav>
  );
}
