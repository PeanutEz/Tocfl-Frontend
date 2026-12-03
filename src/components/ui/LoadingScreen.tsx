"use client";

import { useEffect, useState } from "react";
import { STUDY_QUOTES, type Quote } from "@/lib/quotes";
import SideDecor from "@/components/ui/SideDecor";

/** Thời gian tối thiểu hiện màn hình chờ (khớp một vòng hiệu ứng trong globals.css). */
export const LOADING_MIN_MS = 1750;

// Mèo chữ M, cùng hình với logo (src/app/icon.svg, BrandLogo): nét chữ M và hai tai
const M_STROKE = "M16 41 L19 12.5 L32 28 L45 12.5 L48 41";
const M_EARS = "M14.4 22 L17.6 6.2 L26.2 18.2 Z M49.6 22 L46.4 6.2 L37.8 18.2 Z";
const PINK = "#ffb3c4";

/**
 * Màn hình chờ toàn trang: mèo chữ M của logo, thanh tải chạy qua thân chữ và hai tai, mặt mèo luôn hiện,
 * bên dưới là một câu cảm hứng học tập bằng tiếng Trung kèm pinyin.
 * Nhãn trạng thái chỉ dành cho trình đọc màn hình.
 */
export default function LoadingScreen({ label = "Đang chuẩn bị bài học…" }: { label?: string }) {
  // Chọn câu ngẫu nhiên sau khi mount để HTML tĩnh và lần render đầu trên trình duyệt giống nhau
  const [quote, setQuote] = useState<Quote | null>(null);
  useEffect(() => {
    setQuote(STUDY_QUOTES[Math.floor(Math.random() * STUDY_QUOTES.length)]);
  }, []);

  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-[70] flex items-center justify-center bg-[radial-gradient(ellipse_at_top,rgba(216,75,107,0.10),transparent_60%),radial-gradient(ellipse_at_bottom,rgba(178,34,34,0.06),transparent_55%)] bg-page/80 px-6 backdrop-blur-sm"
    >
      <span className="sr-only">{label}</span>

      <SideDecor variant="dictionary" overlay />
      <div className="relative flex max-w-lg flex-col items-center text-center">
        <svg viewBox="3 3 58 41" className="mb-6 h-auto w-28 sm:w-32" aria-hidden>
          <defs>
            <mask id="loading-m-mask" maskUnits="userSpaceOnUse" x="0" y="0" width="64" height="48">
              <path d={M_STROKE} fill="none" stroke="#fff" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
              <path d={M_EARS} fill="#fff" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
            </mask>
          </defs>
          {/* Thân chữ nhạt làm nền, thanh tải màu thương hiệu chạy bên trong */}
          <g opacity="0.15" className="text-brand">
            <path d={M_STROKE} fill="none" stroke="currentColor" strokeWidth="7.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d={M_EARS} fill="currentColor" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round" />
          </g>
          <g mask="url(#loading-m-mask)">
            <rect x="3" y="3" width="58" height="41" className="loading-m-bar fill-brand" />
          </g>
          {/* Lòng tai hồng và mặt mèo cười híp mắt */}
          <path d="M17.4 17.6 L18.6 11.2 L22.4 16.4 Z M46.6 17.6 L45.4 11.2 L41.6 16.4 Z" fill={PINK} stroke={PINK} strokeWidth="1.4" strokeLinejoin="round" />
          <g fill="none" strokeLinecap="round" className="stroke-brand">
            <path d="M23.2 35.6 q2.3 -2.8 4.6 0" strokeWidth="2" />
            <path d="M36.2 35.6 q2.3 -2.8 4.6 0" strokeWidth="2" />
            <path d="M29.4 40.2 q1.3 1.7 2.6 0 q1.3 1.7 2.6 0" strokeWidth="1.6" />
            <path d="M5.5 32.5 L11 34 M5.5 38.5 L11 37.6 M58.5 32.5 L53 34 M58.5 38.5 L53 37.6" strokeWidth="1.7" />
          </g>
          <path d="M30.4 37.4 h3.2 l-1.6 1.7 z" fill={PINK} stroke={PINK} strokeWidth="1" strokeLinejoin="round" />
          <circle cx="22.6" cy="39.4" r="1.6" fill={PINK} />
          <circle cx="41.4" cy="39.4" r="1.6" fill={PINK} />
        </svg>

        {/* Giữ chỗ cố định để khi câu trích dẫn hiện ra, chữ M không bị đẩy lên */}
        <div className="min-h-[112px]">
          {quote && (
            <figure className="fade-in">
              <blockquote lang="zh-Hant" className="font-serif-tc text-xl tracking-wider text-brand sm:text-2xl">
                {quote.zh}
              </blockquote>
              <p className="mt-2 text-sm italic text-muted">{quote.py}</p>
              <figcaption className="mt-1.5 text-sm font-medium text-ink sm:text-base">{quote.vi}</figcaption>
            </figure>
          )}
        </div>
      </div>
    </div>
  );
}
