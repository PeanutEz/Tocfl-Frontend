"use client";

import { useEffect, useId, useRef, useState } from "react";
import { Check, Info, Loader2, RotateCcw, X } from "lucide-react";
import { toast } from "sonner";
import { clearAppCache } from "@/lib/data";
import { useFontStyle } from "@/hooks/use-font-style";
import { FONT_STYLES } from "@/lib/font-style";
import { formatBirthday, ROLE_LABELS, type useMyProfile } from "@/lib/my-profile";

type Props = {
  open: boolean;
  onClose: () => void;
  email: string;
  me: ReturnType<typeof useMyProfile>;
};

const dateFmt = new Intl.DateTimeFormat("vi-VN", { day: "2-digit", month: "2-digit", year: "numeric" });

/** Tiêu đề nhỏ của từng mục trong hộp Cài đặt. */
function SectionTitle({ id, children, hint }: { id: string; children: React.ReactNode; hint?: string }) {
  return (
    <div className="mb-3">
      <h3 id={id} className="text-[15px] font-semibold tracking-wide text-muted uppercase">
        {children}
      </h3>
      {hint && <p className="mt-1 text-[15px] leading-snug text-subtle">{hint}</p>}
    </div>
  );
}

/** Thẻ hồ sơ: avatar chữ cái đầu, họ tên, email, vai trò và hai mốc ngày. */
function ProfileCard({ email, me }: { email: string; me: Props["me"] }) {
  if (me.loading) {
    return (
      <div className="rounded-lg border border-line p-4" aria-busy="true">
        <div className="flex items-center gap-3">
          <div className="h-14 w-14 animate-pulse rounded-full bg-soft-strong" />
          <div className="flex-1 space-y-2">
            <div className="h-4 w-1/2 animate-pulse rounded bg-soft-strong" />
            <div className="h-3 w-2/3 animate-pulse rounded bg-soft-strong" />
          </div>
        </div>
        <div className="mt-4 h-10 animate-pulse rounded-md bg-soft-strong" />
      </div>
    );
  }

  const name = me.profile?.name?.trim();
  const initial = (name || email).charAt(0).toUpperCase();
  const role = ROLE_LABELS[me.profile?.role ?? "student"];

  return (
    <div className="overflow-hidden rounded-lg border border-line">
      <div className="flex items-center gap-3 p-4">
        <span
          aria-hidden
          className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-brand text-[22px] font-bold text-white"
        >
          {initial}
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
            <p className="truncate text-[18px] font-bold text-ink">{name || "Chưa cập nhật họ tên"}</p>
            <span className="rounded bg-brand/10 px-1.5 py-0.5 text-[13px] font-semibold text-brand">{role}</span>
          </div>
          <p className="truncate text-[15px] text-subtle" title={email}>
            {email}
          </p>
        </div>
      </div>
      <dl className="grid grid-cols-2 divide-x divide-line border-t border-line bg-soft">
        <div className="px-4 py-2.5">
          <dt className="text-[13px] text-muted">Ngày sinh</dt>
          <dd className="text-[15px] font-semibold text-ink tabular-nums">{formatBirthday(me.profile?.birthday ?? null)}</dd>
        </div>
        <div className="px-4 py-2.5">
          <dt className="text-[13px] text-muted">Ngày tạo tài khoản</dt>
          <dd className="text-[15px] font-semibold text-ink tabular-nums">
            {me.profile?.createdAt ? dateFmt.format(new Date(me.profile.createdAt)) : "—"}
          </dd>
        </div>
      </dl>
    </div>
  );
}

/** Chọn kiểu chữ: nhóm radio (phím mũi tên chuyển lựa chọn), mỗi ô hiện mẫu bằng chính font đó. */
function FontStylePicker({ labelledBy }: { labelledBy: string }) {
  const { choice, setFontStyle } = useFontStyle();
  const refs = useRef<(HTMLButtonElement | null)[]>([]);

  function onKeyDown(e: React.KeyboardEvent, index: number) {
    const step = e.key === "ArrowDown" || e.key === "ArrowRight" ? 1 : e.key === "ArrowUp" || e.key === "ArrowLeft" ? -1 : 0;
    if (!step) return;
    e.preventDefault();
    const next = (index + step + FONT_STYLES.length) % FONT_STYLES.length;
    setFontStyle(FONT_STYLES[next].id);
    refs.current[next]?.focus();
  }

  return (
    <div role="radiogroup" aria-labelledby={labelledBy} className="grid grid-cols-3 gap-2">
      {FONT_STYLES.map(({ id, label, note, stack }, i) => {
        const active = choice === id;
        return (
          <button
            key={id}
            ref={(el) => {
              refs.current[i] = el;
            }}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={`${label}: ${note}`}
            tabIndex={active ? 0 : -1}
            onClick={() => setFontStyle(id)}
            onKeyDown={(e) => onKeyDown(e, i)}
            className={`relative flex cursor-pointer flex-col items-center rounded-md border px-2 pt-4 pb-3 text-center transition focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand ${
              active ? "border-brand bg-brand/5 ring-1 ring-brand" : "border-line hover:border-line-strong hover:bg-contrast/[0.03]"
            }`}
          >
            {active && (
              <span aria-hidden className="absolute top-1.5 right-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-brand text-white">
                <Check size={13} strokeWidth={3} />
              </span>
            )}
            <span aria-hidden style={{ fontFamily: stack }} className={`text-[32px] leading-none font-bold ${active ? "text-brand" : "text-ink"}`}>
              Aa
            </span>
            <span aria-hidden style={{ fontFamily: stack }} className="mt-1.5 text-[15px] text-subtle">
              nǐ hǎo 你好
            </span>
            <span className={`mt-2 text-[15px] font-semibold ${active ? "text-brand" : "text-ink"}`}>{label}</span>
          </button>
        );
      })}
    </div>
  );
}

/** Hộp thoại Cài đặt mở từ menu tài khoản. */
export default function SettingsDialog({ open, onClose, email, me }: Props) {
  const titleId = useId();
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  const [clearing, setClearing] = useState(false);

  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement as HTMLElement | null;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("keydown", onKey);
      previous?.focus();
    };
  }, [open]);

  async function handleClear() {
    setClearing(true);
    try {
      await clearAppCache(); // thành công thì trang tự tải lại
    } catch {
      setClearing(false);
      toast.error("Chưa xoá được bộ nhớ đệm. Vui lòng thử lại.");
    }
  }

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[80] flex items-start justify-center p-3 sm:items-center sm:p-4">
      <div className="fade-in absolute inset-0 bg-black/45 backdrop-blur-[2px]" onClick={onClose} aria-hidden />
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        className="slide-down relative mt-8 flex max-h-[calc(100dvh-1.5rem)] w-full max-w-lg flex-col overflow-hidden rounded-lg border border-line bg-surface shadow-[0_24px_60px_rgba(0,0,0,0.22)] sm:mt-0"
      >
        <header className="flex shrink-0 items-center justify-between border-b border-line px-4 py-3 sm:px-5">
          <h2 id={titleId} className="text-[21px] font-bold text-ink">
            Cài đặt
          </h2>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng cài đặt"
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-contrast/5 hover:text-ink"
          >
            <X size={20} />
          </button>
        </header>

        <div className="flex-1 overflow-y-auto">
          <section className="px-4 pt-4 pb-5 sm:px-5" aria-labelledby={`${titleId}-me`}>
            <SectionTitle id={`${titleId}-me`}>Tài khoản</SectionTitle>
            <ProfileCard email={email} me={me} />
            <p className="mt-2 flex items-center gap-1.5 text-[15px] text-muted">
              <Info size={14} className="shrink-0" aria-hidden />
              {me.error && !me.profile ? "Chưa tải được thông tin, vui lòng thử lại sau." : "Thông tin sai thì báo giáo viên để sửa."}
            </p>
          </section>

          <section className="border-t border-line px-4 py-5 sm:px-5" aria-labelledby={`${titleId}-font`}>
            <SectionTitle id={`${titleId}-font`} hint="Áp dụng cho tiếng Việt và pinyin. Chữ Hán giữ nguyên.">
              Kiểu chữ
            </SectionTitle>
            <FontStylePicker labelledBy={`${titleId}-font`} />
          </section>

          <section className="border-t border-line px-4 py-5 sm:px-5" aria-labelledby={`${titleId}-cache`}>
            <SectionTitle id={`${titleId}-cache`}>Dữ liệu</SectionTitle>
            <div className="flex flex-col gap-3 rounded-lg border border-line p-3.5 sm:flex-row sm:items-center">
              <div className="min-w-0 flex-1">
                <p className="text-[17px] font-semibold text-ink">Xoá bộ nhớ đệm</p>
                <p className="mt-0.5 text-[15px] leading-snug text-subtle">
                  Tải lại bài học bản mới nhất khi trang vẫn hiện nội dung cũ. Không mất đăng nhập hay cài đặt.
                </p>
              </div>
              <button
                type="button"
                onClick={handleClear}
                disabled={clearing}
                className="inline-flex shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-md border border-line-strong bg-surface px-3.5 py-2 text-[15px] font-semibold text-ink transition hover:border-brand hover:text-brand disabled:cursor-wait disabled:opacity-70"
              >
                {clearing ? <Loader2 size={16} className="animate-spin" /> : <RotateCcw size={16} />}
                {clearing ? "Đang xoá…" : "Xoá và tải lại"}
              </button>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
}
