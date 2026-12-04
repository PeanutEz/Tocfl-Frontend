"use client";

// Thành phần giao diện riêng của khu Luyện tập (chép từ Tocfl-Practice). Phần dùng chung cả app nằm ở components/ui.

import React, { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import {
  AlertCircle,
  Loader2,
  Volume2,
  X,
} from "lucide-react";
import { speakChinese } from "@/lib/practice/speech";

export { speakChinese };

/** Hiện chuỗi HTML đơn giản (<br>, <b>, <strong>, <i>) trong dữ liệu đề thi do nhóm biên soạn. Không đưa input người dùng vào đây. */
export function Rich({ html, as: Tag = "span", className = "" }: { html: string; as?: "span" | "div" | "p"; className?: string }) {
  return <Tag className={`rich ${className}`} dangerouslySetInnerHTML={{ __html: html }} />;
}

export function LoadingBlock({ label = "Đang tải dữ liệu..." }: { label?: string }) {
  return (
    <div
      className="flex flex-col items-center justify-center gap-3 rounded-lg border border-line bg-soft p-8 text-center"
      role="status"
      aria-live="polite"
    >
      <Loader2 className="h-6 w-6 animate-spin text-brand" />
      <p className="text-sm font-medium text-subtle">{label}</p>
    </div>
  );
}

export function ErrorBlock({
  message,
  onRetry,
}: {
  message: string;
  onRetry?: () => void;
}) {
  return (
    <div
      className="flex flex-col items-start gap-3 rounded-lg border border-danger/30 bg-danger/5 p-4 text-danger sm:flex-row sm:items-center sm:justify-between"
      role="alert"
    >
      <div className="flex items-start gap-2.5">
        <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />
        <p className="text-sm font-medium leading-relaxed">{message}</p>
      </div>
      {onRetry && (
        <button
          type="button"
          onClick={onRetry}
          className="cursor-pointer rounded-md border border-danger/40 bg-surface px-3 py-1.5 text-sm font-semibold text-danger transition hover:bg-danger/10 active:scale-95"
        >
          Thử lại
        </button>
      )}
    </div>
  );
}

export function EmptyNote({ children }: { children: React.ReactNode }) {
  return (
    <div className="rounded-lg border border-dashed border-line-strong bg-soft/60 px-4 py-8 text-center text-base italic text-faint">
      {children}
    </div>
  );
}

export function SpeakButton({
  text,
  rate = 1,
  label = "Nghe phát âm",
  size = "md",
  className = "",
  onSpeak,
}: {
  text: string;
  rate?: number;
  label?: string;
  size?: "sm" | "md";
  className?: string;
  /** Tự xử lý việc đọc (vd đọc hội thoại theo giọng nam / nữ); bỏ trống thì đọc bằng speakChinese. */
  onSpeak?: () => void;
}) {
  const [speaking, setSpeaking] = useState(false);

  const handleClick = (e: React.MouseEvent) => {
    e.stopPropagation();
    setSpeaking(true);
    if (onSpeak) onSpeak();
    else speakChinese(text, rate);
    window.setTimeout(() => setSpeaking(false), 900);
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      aria-label={label}
      title={label}
      className={`inline-flex cursor-pointer items-center justify-center rounded-full bg-link/10 text-link transition hover:bg-link/20 active:scale-95 ${
        size === "sm" ? "h-8 w-8" : "h-9 w-9"
      } ${speaking ? "ring-2 ring-link/40" : ""} ${className}`}
    >
      <Volume2 className={size === "sm" ? "h-4 w-4" : "h-[18px] w-[18px]"} />
    </button>
  );
}

export function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Xác nhận",
  cancelLabel = "Ở lại làm tiếp",
  onConfirm,
  onCancel,
}: {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  onConfirm: () => void;
  onCancel: () => void;
}) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onCancel();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, onCancel]);

  if (!open || typeof document === "undefined") return null;

  return createPortal(
    <div
      className="fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/45 p-4"
      onClick={onCancel}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="slide-down w-full max-w-md rounded-lg border border-line bg-surface p-5 shadow-[0_20px_50px_rgba(0,0,0,0.3)]"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-3">
          <h3 id="confirm-dialog-title" className="text-lg font-bold text-ink">
            {title}
          </h3>
          <button
            ref={closeRef}
            type="button"
            onClick={onCancel}
            aria-label="Đóng hộp thoại"
            title="Đóng"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-soft-strong hover:text-ink active:scale-95"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <p className="mt-2 text-sm leading-relaxed text-subtle">{message}</p>
        <div className="mt-5 flex justify-end gap-2">
          <button
            type="button"
            onClick={onCancel}
            className="cursor-pointer rounded-md bg-soft-strong px-4 py-2 text-sm font-semibold text-ink transition hover:bg-line active:scale-95"
          >
            {cancelLabel}
          </button>
          <button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>,
    document.body
  );
}
