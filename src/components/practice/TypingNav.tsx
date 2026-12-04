"use client";

import { useEffect, useRef, useState } from "react";
import { Check, List, PanelRightClose, PanelRightOpen, X } from "lucide-react";

export type TypingNavItem = { id: string; hanzi: string; pinyin: string; meaning: string };
export type TypingNavStatus = "current" | "correct" | "missed" | "pending";

type Props = {
  items: TypingNavItem[];
  statusOf: (index: number) => TypingNavStatus;
  /** Số mục đã làm (đúng + bỏ qua), hiện ở đầu khung. */
  doneCount: number;
  onJump: (index: number) => void;
};

const DOT: Record<TypingNavStatus, string> = {
  current: "bg-accent",
  correct: "bg-success",
  missed: "bg-danger",
  pending: "bg-line-strong",
};

/**
 * Danh sách mục trong lượt luyện gõ (giống danh sách từ bên trang Từ điển): bấm một mục để gõ mục đó.
 * Desktop (lg): cột dính bên phải, thu gọn / mở rộng được.
 * Màn hình hẹp: nút nổi góc dưới phải, bấm để mở danh sách.
 */
export default function TypingNav({ items, statusOf, doneCount, onJump }: Props) {
  const [expanded, setExpanded] = useState(true);
  const [sheetOpen, setSheetOpen] = useState(false);
  const listRef = useRef<HTMLOListElement>(null);
  const sheetListRef = useRef<HTMLOListElement>(null);
  const currentIndex = items.findIndex((_, i) => statusOf(i) === "current");

  // Giữ mục đang gõ luôn nằm trong khung danh sách khi chuyển mục
  useEffect(() => {
    for (const ol of [listRef.current, sheetListRef.current]) {
      const el = ol?.querySelector<HTMLElement>('[aria-current="step"]');
      el?.scrollIntoView({ block: "nearest" });
    }
  }, [currentIndex, expanded, sheetOpen]);

  useEffect(() => {
    if (!sheetOpen) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setSheetOpen(false);
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [sheetOpen]);

  const heading = (
    <div>
      <p className="text-sm font-bold text-brand">Danh sách luyện gõ</p>
      <p className="text-xs text-muted">
        Đã làm {doneCount}/{items.length} mục
      </p>
    </div>
  );

  const list = (ref: React.RefObject<HTMLOListElement | null>) => (
    <ol ref={ref} className="flex flex-col gap-0.5">
      {items.map((item, i) => {
        const status = statusOf(i);
        const isCurrent = status === "current";
        return (
          <li key={item.id}>
            <button
              type="button"
              onClick={() => {
                setSheetOpen(false);
                onJump(i);
              }}
              aria-current={isCurrent ? "step" : undefined}
              title={`${item.hanzi} (${item.pinyin}): ${item.meaning}`}
              className={`flex w-full cursor-pointer items-center gap-2 rounded-md px-2 py-1.5 text-left transition ${
                isCurrent ? "bg-accent/10" : "hover:bg-page"
              }`}
            >
              {status === "correct" ? (
                <Check size={12} strokeWidth={3} className="shrink-0 text-success" aria-label="Đã gõ đúng" />
              ) : (
                <span
                  className={`h-2 w-2 shrink-0 rounded-full ${DOT[status]}`}
                  aria-label={status === "missed" ? "Đã bỏ qua" : isCurrent ? "Đang gõ" : "Chưa làm"}
                />
              )}
              <span
                lang="zh-Hant"
                className={`max-w-[45%] shrink-0 truncate font-serif-tc text-base font-bold ${
                  isCurrent ? "text-accent" : status === "pending" ? "text-ink" : "text-subtle"
                }`}
              >
                {item.hanzi}
              </span>
              <span className="min-w-0 flex-1 truncate text-xs text-muted">
                <span className="text-link">{item.pinyin}</span>
                {item.meaning && ` · ${item.meaning}`}
              </span>
            </button>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      {/* Desktop: cột dính bên phải */}
      <aside
        aria-label="Danh sách luyện gõ"
        className={`sticky hidden shrink-0 self-start rounded-lg border border-line bg-surface shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition-[width] lg:block ${
          expanded ? "top-[calc(var(--sticky-h,4.5rem)+0.75rem)] w-64" : "top-[calc(var(--sticky-h,4.5rem)+0.75rem)] w-11"
        }`}
      >
        {expanded ? (
          <div className="flex max-h-[calc(100vh-var(--sticky-h,4.5rem)-1.5rem)] flex-col p-3">
            <div className="mb-2 flex items-start justify-between gap-2">
              {heading}
              <button
                type="button"
                onClick={() => setExpanded(false)}
                aria-label="Thu gọn danh sách luyện gõ"
                title="Thu gọn"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition hover:bg-page hover:text-ink"
              >
                <PanelRightClose size={18} />
              </button>
            </div>
            <div className="-mx-1 min-h-0 overflow-y-auto px-1">{list(listRef)}</div>
          </div>
        ) : (
          <button
            type="button"
            onClick={() => setExpanded(true)}
            aria-label="Mở danh sách luyện gõ"
            title="Mở danh sách"
            className="flex w-full cursor-pointer flex-col items-center gap-2 rounded-lg py-3 text-muted transition hover:bg-page hover:text-ink"
          >
            <PanelRightOpen size={18} />
            <span className="text-xs font-bold [writing-mode:vertical-rl]">{items.length} mục</span>
          </button>
        )}
      </aside>

      {/* Màn hình hẹp: nút nổi + danh sách bật lên */}
      <button
        type="button"
        onClick={() => setSheetOpen((o) => !o)}
        aria-label="Danh sách luyện gõ"
        aria-expanded={sheetOpen}
        className="fixed bottom-[72px] right-4 z-30 flex h-11 w-11 cursor-pointer items-center justify-center rounded-full bg-accent text-white shadow-[0_6px_16px_rgba(216,75,107,0.4)] transition active:scale-95 sm:bottom-[88px] sm:right-6 sm:h-12 sm:w-12 lg:hidden"
      >
        <List size={20} />
      </button>

      {sheetOpen && (
        <div className="lg:hidden">
          <div className="fixed inset-0 z-40 bg-black/25" onClick={() => setSheetOpen(false)} aria-hidden />
          <div
            role="dialog"
            aria-label="Danh sách luyện gõ"
            className="fixed inset-x-3 bottom-4 z-50 flex max-h-[70vh] flex-col rounded-lg border border-line bg-surface p-3.5 shadow-[0_10px_30px_rgba(0,0,0,0.25)] sm:inset-x-auto sm:right-6 sm:w-80"
          >
            <div className="mb-2 flex items-start justify-between gap-2">
              {heading}
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                aria-label="Đóng danh sách luyện gõ"
                className="flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-md text-muted transition hover:bg-page hover:text-ink"
              >
                <X size={18} />
              </button>
            </div>
            <div className="-mx-1 min-h-0 overflow-y-auto px-1">{list(sheetListRef)}</div>
          </div>
        </div>
      )}
    </>
  );
}
