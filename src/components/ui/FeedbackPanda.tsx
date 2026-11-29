"use client";

import { useEffect, useRef, useState } from "react";
import { Heart, X } from "lucide-react";
import { FEEDBACK_FORM_URL } from "@/lib/links";

/** Ẩn bong bóng (bấm X hoặc đã mở form) thì sau chừng này nó hiện lại. */
const REMIND_AFTER_MS = 90_000;
/** Ngưỡng di chuyển (px) để phân biệt kéo thả với bấm mở link. */
const DRAG_THRESHOLD_PX = 5;
const EDGE_MARGIN_PX = 8;

type Pos = { x: number; y: number };

function clampPos(x: number, y: number, w: number, h: number): Pos {
  const maxX = Math.max(EDGE_MARGIN_PX, window.innerWidth - w - EDGE_MARGIN_PX);
  const maxY = Math.max(EDGE_MARGIN_PX, window.innerHeight - h - EDGE_MARGIN_PX);
  return {
    x: Math.min(Math.max(EDGE_MARGIN_PX, x), maxX),
    y: Math.min(Math.max(EDGE_MARGIN_PX, y), maxY),
  };
}

/**
 * Mèo vàng chibi nổi ở góc phải dưới, phía trên các nút tròn (danh sách từ, lên đầu trang).
 * Bấm vào mèo hoặc bong bóng để mở Google Form đánh giá ở tab mới; kéo thả mèo để di chuyển sang vị trí khác.
 * Bong bóng hiện ngay khi vào app; ẩn đi thì 1 phút 30 giây sau hiện lại.
 */
export default function FeedbackPanda() {
  const [bubble, setBubble] = useState(true);
  const [pos, setPos] = useState<Pos | null>(null);
  const [dragging, setDragging] = useState(false);

  const catRef = useRef<HTMLAnchorElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startClientX: number;
    startClientY: number;
    originX: number;
    originY: number;
    w: number;
    h: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    if (bubble) return;
    const timer = window.setTimeout(() => setBubble(true), REMIND_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [bubble]);

  // Giữ mèo nằm trong khung nhìn khi người dùng đổi kích thước cửa sổ
  useEffect(() => {
    if (!pos) return;
    const onResize = () => {
      const rect = catRef.current?.getBoundingClientRect();
      const w = rect?.width ?? 68;
      const h = rect?.height ?? 68;
      setPos((cur) => (cur ? clampPos(cur.x, cur.y, w, h) : null));
    };
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, [pos !== null]);

  const hideBubble = () => setBubble(false);

  function onPointerDown(e: React.PointerEvent<HTMLAnchorElement>) {
    // Chỉ kéo bằng chuột trái hoặc chạm cảm ứng
    if (e.pointerType === "mouse" && e.button !== 0) return;
    const rect = e.currentTarget.getBoundingClientRect();
    dragRef.current = {
      pointerId: e.pointerId,
      startClientX: e.clientX,
      startClientY: e.clientY,
      originX: rect.left,
      originY: rect.top,
      w: rect.width,
      h: rect.height,
      moved: false,
    };
    suppressClickRef.current = false;
    e.currentTarget.setPointerCapture(e.pointerId);
  }

  function onPointerMove(e: React.PointerEvent<HTMLAnchorElement>) {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    const dx = e.clientX - state.startClientX;
    const dy = e.clientY - state.startClientY;
    if (!state.moved) {
      if (Math.hypot(dx, dy) < DRAG_THRESHOLD_PX) return;
      state.moved = true;
      suppressClickRef.current = true;
      setDragging(true);
    }
    setPos(clampPos(state.originX + dx, state.originY + dy, state.w, state.h));
  }

  function endDrag(e: React.PointerEvent<HTMLAnchorElement>) {
    const state = dragRef.current;
    if (!state || state.pointerId !== e.pointerId) return;
    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }
    dragRef.current = null;
    if (state.moved) setDragging(false);
  }

  function onCatClick(e: React.MouseEvent<HTMLAnchorElement>) {
    if (suppressClickRef.current) {
      e.preventDefault();
      suppressClickRef.current = false;
    }
  }

  // Nếu mèo đang ở nửa trái màn hình thì lật bong bóng sang bên phải để không bị khuất
  const bubbleOnRight = pos !== null && typeof window !== "undefined" && pos.x < window.innerWidth / 2;

  return (
    <div
      style={pos ? { left: pos.x, top: pos.y } : undefined}
      className={
        pos
          ? "fixed z-30"
          : "fixed bottom-[124px] right-2.5 z-30 sm:bottom-[148px] sm:right-4 lg:bottom-[84px]"
      }
    >
      {bubble && (
        <div
          className={`fade-in absolute bottom-5 flex items-start rounded-md border border-line bg-surface py-1.5 pl-3 pr-1 text-sm text-ink shadow-[0_6px_18px_rgba(0,0,0,0.15)] ${
            bubbleOnRight ? "left-full ml-1.5" : "right-full mr-1.5"
          }`}
        >
          <a
            href={FEEDBACK_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={hideBubble}
            className="group whitespace-nowrap py-0.5 leading-snug"
          >
            <span className="block text-xs font-semibold text-accent">Xin chào!</span>
            <span className="flex items-center gap-1 font-semibold group-hover:text-accent">
              Giúp mình đánh giá web nhé!
              <Heart size={15} className="shrink-0 fill-accent text-accent" />
            </span>
            <span className="block text-xs text-muted">Bạn đánh giá rồi thì bỏ qua nha.</span>
          </a>
          <button
            type="button"
            onClick={hideBubble}
            aria-label="Ẩn lời nhắn đánh giá"
            className="ml-1 flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-faint transition hover:bg-contrast/5 hover:text-ink"
          >
            <X size={16} />
          </button>
          {/* Đuôi bong bóng chỉ về phía mèo */}
          <span
            className={`absolute bottom-3 h-3 w-3 rotate-45 bg-surface ${
              bubbleOnRight
                ? "-left-[6px] border-b border-l border-line"
                : "-right-[6px] border-r border-t border-line"
            }`}
          />
        </div>
      )}

      <a
        ref={catRef}
        href={FEEDBACK_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        draggable={false}
        onPointerDown={onPointerDown}
        onPointerMove={onPointerMove}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        onClick={onCatClick}
        aria-label="Đánh giá web (bấm để mở Google Form, kéo để di chuyển)"
        title="Bấm để đánh giá web · Kéo để di chuyển"
        className={`block h-[62px] w-[62px] shrink-0 touch-none select-none drop-shadow-[0_4px_8px_rgba(0,0,0,0.22)] transition-transform sm:h-[70px] sm:w-[70px] ${
          dragging ? "cursor-grabbing scale-105" : "panda-bob cursor-grab hover:scale-110 active:scale-95"
        }`}
      >
        <ChibiCatSvg />
      </a>
    </div>
  );
}

function ChibiCatSvg() {
  const stroke = "#4a3222";
  const fur = "#ffcb47";
  const stripe = "#e68a1e";
  const cream = "#fff5d6";
  const pink = "#ff9eb5";
  const eye = "#2c1d14";

  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      {/* Đuôi mèo cong phía sau */}
      <path
        d="M55 71 Q69 70 71 58 Q72 52 67 51"
        fill="none"
        stroke={stroke}
        strokeWidth="6.5"
        strokeLinecap="round"
      />
      <path
        d="M55 71 Q69 70 71 58 Q72 52 67 51"
        fill="none"
        stroke={fur}
        strokeWidth="3.5"
        strokeLinecap="round"
      />

      {/* Tai mèo tam giác bo tròn */}
      <path
        d="M16 34 Q13 13 21 11 Q28 11 33 22 Z"
        fill={fur}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      <path
        d="M64 34 Q67 13 59 11 Q52 11 47 22 Z"
        fill={fur}
        stroke={stroke}
        strokeWidth="2"
        strokeLinejoin="round"
      />
      {/* Tai trong màu hồng phấn */}
      <path d="M19 29 Q17.5 17 22 15.5 Q26 16 29.5 23 Z" fill={pink} />
      <path d="M61 29 Q62.5 17 58 15.5 Q54 16 50.5 23 Z" fill={pink} />

      {/* Thân chibi nhỏ nhắn */}
      <ellipse cx="40" cy="69" rx="18" ry="11" fill={fur} stroke={stroke} strokeWidth="2" />
      <ellipse cx="40" cy="71" rx="10.5" ry="7.5" fill={cream} />

      {/* Vòng cổ đỏ + chuông vàng */}
      <path d="M27 61 Q40 66 53 61" fill="none" stroke="#c0392b" strokeWidth="3.5" strokeLinecap="round" />
      <circle cx="40" cy="64.5" r="3.2" fill="#f7c948" stroke={stroke} strokeWidth="1.2" />

      {/* Đầu chibi to tròn */}
      <ellipse cx="40" cy="41" rx="27" ry="22.5" fill={fur} stroke={stroke} strokeWidth="2" />

      {/* Vằn trán mèo vàng */}
      <path d="M40 19.5 V26" stroke={stripe} strokeWidth="2.6" strokeLinecap="round" />
      <path d="M33.5 20.5 L35 25.5" stroke={stripe} strokeWidth="2.2" strokeLinecap="round" />
      <path d="M46.5 20.5 L45 25.5" stroke={stripe} strokeWidth="2.2" strokeLinecap="round" />

      {/* Vùng mõm sáng */}
      <ellipse cx="40" cy="51.5" rx="9" ry="5.5" fill={cream} />

      {/* Mắt chibi to tròn long lanh */}
      <g>
        {/* Mắt trái */}
        <ellipse cx="28.5" cy="41.5" rx="6.6" ry="7.3" fill={eye} />
        <ellipse cx="28.5" cy="45.2" rx="4.2" ry="2.2" fill="#ffd97d" opacity="0.32" />
        <circle cx="26.2" cy="38.6" r="2.7" fill="#ffffff" />
        <circle cx="31" cy="44" r="1.2" fill="#ffffff" />

        {/* Mắt phải */}
        <ellipse cx="51.5" cy="41.5" rx="6.6" ry="7.3" fill={eye} />
        <ellipse cx="51.5" cy="45.2" rx="4.2" ry="2.2" fill="#ffd97d" opacity="0.32" />
        <circle cx="49.2" cy="38.6" r="2.7" fill="#ffffff" />
        <circle cx="54" cy="44" r="1.2" fill="#ffffff" />
      </g>

      {/* Má hồng */}
      <ellipse cx="19.5" cy="49.5" rx="4.4" ry="2.5" fill="#ff7b9c" opacity="0.55" />
      <ellipse cx="60.5" cy="49.5" rx="4.4" ry="2.5" fill="#ff7b9c" opacity="0.55" />

      {/* Râu mèo */}
      <path d="M10 45.5 L17 47 M9.5 50.5 L16.5 50.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
      <path d="M70 45.5 L63 47 M70.5 50.5 L63.5 50.5" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />

      {/* Mũi hồng nhỏ + miệng mèo chữ w */}
      <polygon points="38.2,48.5 41.8,48.5 40,51" fill="#ff7b9c" />
      <path
        d="M35.5 53 Q37.8 56.2 40 53.3 Q42.2 56.2 44.5 53"
        fill="none"
        stroke={stroke}
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />

      {/* Tay trái ôm bụng */}
      <ellipse cx="25" cy="69" rx="5.2" ry="6" fill={fur} stroke={stroke} strokeWidth="1.8" />
      <ellipse cx="25" cy="70.5" rx="2.5" ry="2.2" fill={cream} />

      {/* Tay phải giơ lên vẫy */}
      <g className="panda-wave">
        <ellipse cx="62" cy="58" rx="5.5" ry="7.8" transform="rotate(22 62 58)" fill={fur} stroke={stroke} strokeWidth="1.8" />
        <circle cx="62.8" cy="54.8" r="2" fill={pink} opacity="0.85" />
      </g>
    </svg>
  );
}
