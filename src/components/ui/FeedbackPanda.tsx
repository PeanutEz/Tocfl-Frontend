"use client";

import { useEffect, useState } from "react";
import { Heart, X } from "lucide-react";
import { FEEDBACK_FORM_URL } from "@/lib/links";

/** Ẩn bong bóng (bấm X hoặc đã mở form) thì sau chừng này nó hiện lại. */
const REMIND_AFTER_MS = 90_000;

/**
 * Gấu trúc nổi ở góc phải dưới, phía trên các nút tròn (danh sách từ, lên đầu trang).
 * Bấm vào gấu hoặc bong bóng để mở Google Form đánh giá ở tab mới.
 * Bong bóng hiện ngay khi vào app; ẩn đi thì 1 phút 30 giây sau hiện lại.
 */
export default function FeedbackPanda() {
  const [bubble, setBubble] = useState(true);

  useEffect(() => {
    if (bubble) return;
    const timer = window.setTimeout(() => setBubble(true), REMIND_AFTER_MS);
    return () => window.clearTimeout(timer);
  }, [bubble]);

  const hideBubble = () => setBubble(false);

  return (
    <div className="fixed bottom-[124px] right-2.5 z-30 flex items-end gap-1 sm:bottom-[148px] sm:right-4 lg:bottom-[84px]">
      {bubble && (
        <div className="fade-in relative mb-5 flex items-start rounded-md border border-line bg-surface py-1.5 pl-3 pr-1 text-sm text-ink shadow-[0_6px_18px_rgba(0,0,0,0.15)]">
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
          {/* Đuôi bong bóng chỉ về phía gấu */}
          <span className="absolute -right-[6px] bottom-3 h-3 w-3 rotate-45 border-r border-t border-line bg-surface" />
        </div>
      )}

      <a
        href={FEEDBACK_FORM_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Đánh giá web (mở Google Form ở tab mới)"
        title="Đánh giá web"
        className="panda-bob block h-[60px] w-[60px] shrink-0 drop-shadow-[0_4px_8px_rgba(0,0,0,0.25)] transition-transform hover:scale-110 active:scale-95 sm:h-[68px] sm:w-[68px]"
      >
        <PandaSvg />
      </a>
    </div>
  );
}

function PandaSvg() {
  const dark = "#26282b";
  return (
    <svg viewBox="0 0 80 80" className="h-full w-full" aria-hidden="true">
      {/* Tai */}
      <circle cx="18" cy="20" r="10" fill={dark} />
      <circle cx="62" cy="20" r="10" fill={dark} />
      <circle cx="18" cy="20" r="4.5" fill="#4a4d52" />
      <circle cx="62" cy="20" r="4.5" fill="#4a4d52" />

      {/* Thân */}
      <ellipse cx="40" cy="70" rx="20" ry="11" fill={dark} />

      {/* Đầu */}
      <ellipse cx="40" cy="42" rx="27" ry="24" fill="#ffffff" stroke={dark} strokeWidth="2" />

      {/* Quầng mắt */}
      <ellipse cx="29" cy="40" rx="7" ry="9" transform="rotate(25 29 40)" fill={dark} />
      <ellipse cx="51" cy="40" rx="7" ry="9" transform="rotate(-25 51 40)" fill={dark} />
      {/* Mắt */}
      <circle cx="30" cy="39" r="3.2" fill="#ffffff" />
      <circle cx="50" cy="39" r="3.2" fill="#ffffff" />
      <circle cx="30.6" cy="39.6" r="1.7" fill={dark} />
      <circle cx="50.6" cy="39.6" r="1.7" fill={dark} />

      {/* Má hồng */}
      <ellipse cx="22" cy="52" rx="4.5" ry="2.8" fill="#d84b6b" opacity="0.45" />
      <ellipse cx="58" cy="52" rx="4.5" ry="2.8" fill="#d84b6b" opacity="0.45" />

      {/* Mũi + miệng */}
      <ellipse cx="40" cy="49" rx="3.6" ry="2.6" fill={dark} />
      <path d="M36 54 Q38 57.5 40 54.5 Q42 57.5 44 54" fill="none" stroke={dark} strokeWidth="1.8" strokeLinecap="round" />

      {/* Tay trái ôm bụng, tay phải vẫy */}
      <ellipse cx="22" cy="70" rx="6" ry="7" fill={dark} />
      <g className="panda-wave">
        <ellipse cx="64" cy="60" rx="6" ry="8.5" transform="rotate(20 64 60)" fill={dark} />
      </g>
    </svg>
  );
}
