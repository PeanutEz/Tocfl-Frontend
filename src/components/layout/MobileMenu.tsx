"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ChevronRight, LogOut, MessageSquareHeart, Settings, UserRound, X } from "lucide-react";
import ThemeSwitch from "@/components/ui/ThemeSwitch";
import InstallAppButton from "@/components/ui/InstallAppButton";
import BrandLogo from "@/components/ui/BrandLogo";
import { FEEDBACK_FORM_URL } from "@/lib/links";
import { DICT_TABS, PRACTICE_TABS, SECTIONS, tabHref, type NavTab, type SectionId } from "./nav";

type Props = {
  open: boolean;
  onClose: () => void;
  /** Khu đang mở (Từ điển / Luyện tập). */
  section: SectionId;
  /** Tab con của khu đang mở. */
  tabs: readonly NavTab[];
  current: string;
  onSelect: (id: string) => void;
  /** Họ tên (chưa có thì là email). */
  name: string;
  email: string;
  signingOut: boolean;
  onLogout: () => void;
  onOpenSettings: () => void;
};

/** Menu trượt từ trái cho màn hình nhỏ: chuyển khu, chuyển tab, xem tài khoản, đăng xuất. */
export default function MobileMenu({ open, onClose, section, tabs, current, onSelect, name, email, signingOut, onLogout, onOpenSettings }: Props) {
  const closeRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);
  onCloseRef.current = onClose;
  // Khu đang xem trong menu (có thể khác khu đang mở); mỗi lần mở menu quay về khu hiện tại
  const [viewing, setViewing] = useState<SectionId>(section);
  useEffect(() => {
    if (open) setViewing(section);
  }, [open, section]);
  const viewTabs: readonly NavTab[] = viewing === section ? tabs : viewing === "dict" ? DICT_TABS : PRACTICE_TABS;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onCloseRef.current();
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden"; // khoá cuộn trang phía sau
    closeRef.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [open]);

  return (
    <div className={`fixed inset-0 z-[60] sm:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
      <div
        onClick={onClose}
        className={`absolute inset-0 bg-black/45 transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
      />

      <aside
        id="mobile-menu"
        role="dialog"
        aria-modal="true"
        aria-label="Menu"
        className={`absolute inset-y-0 left-0 flex w-[82%] max-w-[320px] flex-col bg-surface shadow-2xl transition-transform duration-300 ease-out ${
          open ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between bg-brand px-4 py-4 text-white">
          <div className="flex items-center gap-2.5">
            <BrandLogo tone="plain" size={40} />
            <div>
              <p className="text-lg font-bold leading-tight">Maomi Chinese</p>
              <p className="text-xs text-white/75">國立臺南大學 NUTN</p>
            </div>
          </div>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label="Đóng menu"
            className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full hover:bg-white/15 focus-visible:outline-2 focus-visible:outline-white"
          >
            <X size={22} />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto p-3" aria-label="Điều hướng">
          {/* Hai khu chính: bấm chỉ đổi danh sách tab bên dưới, menu vẫn mở; bấm tab mới chuyển trang */}
          <div role="tablist" aria-label="Khu" className="mb-3 grid grid-cols-2 gap-2">
            {SECTIONS.map(({ id, label, hint, icon: Icon }) => {
              const active = id === viewing;
              return (
                <button
                  key={id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setViewing(id)}
                  className={`flex h-full min-h-11 cursor-pointer flex-col gap-1 rounded-lg border px-3 py-2.5 text-left transition ${
                    active ? "border-brand bg-brand text-white" : "border-line bg-surface text-ink hover:border-brand/40 hover:bg-page"
                  }`}
                >
                  <span className="flex items-center gap-2 text-base font-semibold">
                    <Icon size={18} aria-hidden />
                    {label}
                  </span>
                  <span className={`text-xs leading-snug ${active ? "text-white/80" : "text-muted"}`}>{hint}</span>
                </button>
              );
            })}
          </div>
          <p className="px-2 pb-2 pt-1 text-xs font-semibold uppercase tracking-wider text-muted">
            {SECTIONS.find((s) => s.id === viewing)!.label}
          </p>
          {viewTabs.map(({ id, label, icon: Icon }) => {
            const active = viewing === section && id === current;
            const className = `mb-1 flex min-h-11 w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-2.5 text-left text-base font-semibold transition ${
              active ? "bg-brand/10 text-brand" : "text-ink hover:bg-page"
            }`;
            const inner = (
              <>
                <span
                  className={`flex h-9 w-9 items-center justify-center rounded-md ${active ? "bg-brand text-white" : "bg-page text-muted"}`}
                >
                  <Icon size={18} />
                </span>
                <span className="flex-1">{label}</span>
                <ChevronRight size={18} className={active ? "text-brand" : "text-faint"} />
              </>
            );
            // Tab cùng khu: chuyển tại chỗ. Tab khu kia: sang trang đó, mở thẳng tab đã chọn.
            return viewing === section ? (
              <button key={id} type="button" onClick={() => onSelect(id)} aria-current={active ? "page" : undefined} className={className}>
                {inner}
              </button>
            ) : (
              <Link key={id} href={tabHref(viewing, id)} onClick={onClose} className={className}>
                {inner}
              </Link>
            );
          })}
          <InstallAppButton variant="menu" onDone={onClose} />
        </nav>

        <div className="border-t border-line px-1 py-1">
          <ThemeSwitch />
        </div>

        <div className="border-t border-line p-4">
          <div className="mb-3 flex items-center gap-3 text-sm text-subtle">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-page text-muted">
              <UserRound size={18} />
            </span>
            <span className="min-w-0" title={email}>
              <span className="block truncate font-semibold text-ink">{name}</span>
              {name !== email && <span className="block truncate">{email}</span>}
            </span>
          </div>
          <a
            href={FEEDBACK_FORM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="mb-2 flex w-full items-center justify-center gap-2 rounded-md bg-brand py-2.5 text-base font-semibold text-white transition hover:opacity-90"
          >
            <MessageSquareHeart size={18} />
            Đánh giá web
          </a>
          <button
            type="button"
            onClick={onOpenSettings}
            className="mb-2 flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-line py-2.5 text-base font-semibold text-ink transition hover:bg-contrast/5"
          >
            <Settings size={18} />
            Cài đặt
          </button>
          <button
            type="button"
            onClick={onLogout}
            disabled={signingOut}
            className="flex w-full cursor-pointer items-center justify-center gap-2 rounded-md border border-line py-2.5 text-base font-semibold text-subtle transition hover:border-danger hover:text-danger disabled:opacity-60"
          >
            <LogOut size={18} />
            {signingOut ? "Đang đăng xuất…" : "Đăng xuất"}
          </button>
        </div>
      </aside>
    </div>
  );
}
