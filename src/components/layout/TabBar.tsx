"use client";

import { useCallback, useLayoutEffect, useRef, useState } from "react";
import type { LucideIcon } from "lucide-react";

type Tab<T extends string> = {
  id: T;
  label: string;
  /** Nhãn khi hàng tab không đủ chỗ; không có thì dùng label. */
  short?: string;
  icon: LucideIcon;
};
type Pill = { left: number; top: number; width: number; height: number };

/**
 * full: nhãn đầy đủ. short: nhãn ngắn. active: chỉ tab đang chọn có chữ, các tab khác còn icon.
 * Chọn kiểu dài nhất còn vừa một hàng.
 */
type Mode = "full" | "short" | "active";

const ITEM = "inline-flex items-center gap-1.5 whitespace-nowrap rounded-md px-3.5 py-1.5 text-[15px] font-bold";

/**
 * Hàng tab trên thanh dính (màn hình từ sm), luôn nằm trên một hàng: hẹp thì tự rút nhãn.
 * Tab đang chọn có một "viên" nền trắng trượt tới khi đổi tab.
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
  const fullRef = useRef<HTMLDivElement>(null);
  const shortRef = useRef<HTMLDivElement>(null);
  const btnRefs = useRef(new Map<T, HTMLButtonElement>());
  const [mode, setMode] = useState<Mode>("full");
  const [pill, setPill] = useState<Pill | null>(null);
  // Lần đo đầu chỉ đặt vị trí, không trượt từ góc trái vào
  const [animate, setAnimate] = useState(false);

  /** Kiểu nhãn vừa một hàng: so bề rộng thật của hai hàng đo ẩn với chỗ đang có. */
  const fit = useCallback(() => {
    const room = navRef.current?.clientWidth ?? 0;
    if (!room || !fullRef.current || !shortRef.current) return; // nav đang ẩn (màn hình nhỏ)
    setMode(fullRef.current.offsetWidth <= room ? "full" : shortRef.current.offsetWidth <= room ? "short" : "active");
  }, []);

  const measure = useCallback(() => {
    const el = btnRefs.current.get(current);
    if (!el || el.offsetWidth === 0) return;
    setPill({ left: el.offsetLeft, top: el.offsetTop, width: el.offsetWidth, height: el.offsetHeight });
  }, [current]);

  useLayoutEffect(() => {
    fit();
  }, [fit, tabs]);

  useLayoutEffect(() => {
    measure();
  }, [measure, mode]);

  useLayoutEffect(() => {
    if (!pill || animate) return;
    const r = requestAnimationFrame(() => setAnimate(true));
    return () => cancelAnimationFrame(r);
  }, [pill, animate]);

  // Đổi cỡ cửa sổ / font tải xong (hàng đo ẩn đổi bề rộng): chọn lại kiểu nhãn và đo lại viên nền
  useLayoutEffect(() => {
    const ro = new ResizeObserver(() => {
      fit();
      measure();
    });
    for (const el of [navRef.current, fullRef.current, shortRef.current]) if (el) ro.observe(el);
    return () => ro.disconnect();
  }, [fit, measure]);

  const ruler = (ref: React.RefObject<HTMLDivElement | null>, text: (t: Tab<T>) => string) => (
    <div ref={ref} className="absolute left-0 top-0 flex w-max gap-2">
      {tabs.map((t) => (
        <span key={t.id} className={ITEM}>
          <t.icon size={17} />
          {text(t)}
        </span>
      ))}
    </div>
  );

  return (
    <nav ref={navRef} className="relative mt-2 hidden items-stretch justify-center gap-2 sm:flex" aria-label="Chức năng">
      {/* Hai hàng đo: không hiện, không nhận focus, không làm trang cuộn ngang */}
      <div aria-hidden className="pointer-events-none invisible absolute inset-0 overflow-hidden">
        {ruler(fullRef, (t) => t.label)}
        {ruler(shortRef, (t) => t.short ?? t.label)}
      </div>
      {pill && (
        <span
          aria-hidden
          className={`pointer-events-none absolute left-0 top-0 rounded-md bg-white shadow-[0_2px_8px_rgba(0,0,0,0.18)] ${
            animate ? "transition-[transform,width,height] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" : ""
          }`}
          style={{ width: pill.width, height: pill.height, transform: `translate(${pill.left}px, ${pill.top}px)` }}
        />
      )}
      {tabs.map(({ id, label, short = label, icon: Icon }) => {
        const active = id === current;
        const text = mode === "full" ? label : mode === "short" || active ? short : "";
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
            aria-label={text === label ? undefined : label}
            title={text === label ? undefined : label}
            className={`relative z-10 cursor-pointer transition-colors duration-300 ${ITEM} ${
              active
                ? // Chưa đo xong thì tự tô nền trắng để không bị nháy
                  `text-brand ${pill ? "" : "bg-white"}`
                : "bg-white/15 text-white hover:bg-white/25"
            }`}
          >
            <Icon size={17} className={`shrink-0 transition-transform duration-300 ${active ? "scale-110" : ""}`} />
            {text}
          </button>
        );
      })}
    </nav>
  );
}
