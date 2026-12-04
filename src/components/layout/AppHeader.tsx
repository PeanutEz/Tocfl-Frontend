"use client";

import Link from "next/link";
import BrandLogo from "@/components/ui/BrandLogo";
import InstallAppButton from "@/components/ui/InstallAppButton";
import FullscreenToggle from "@/components/ui/FullscreenToggle";
import ThemeToggle from "@/components/ui/ThemeToggle";
import AccountMenu from "./AccountMenu";
import { SECTIONS, type SectionId } from "./nav";

type Props = {
  /** Khu đang mở: tô sáng mục tương ứng trên thanh điều hướng chính. */
  section: SectionId;
  /** Họ tên (chưa có thì là email). */
  name: string;
  email: string;
  signingOut: boolean;
  onLogout: () => void;
  onOpenSettings: () => void;
};

/**
 * Header chung của cả app (khu Từ điển và khu Luyện tập).
 * - Desktop (từ sm): logo, hai khu chính có vạch chỉ mục đang mở, bên phải là các nút tiện ích và tài khoản.
 * - Mobile: một hàng gọn gồm logo và nút chuyển khu (cao 44px); tab con, tài khoản, cài đặt nằm trong MobileMenu.
 */
export default function AppHeader({ section, name, email, signingOut, onLogout, onOpenSettings }: Props) {
  const current = SECTIONS.find((s) => s.id === section)!;
  return (
    <header className="on-brand rounded-t-lg border-b border-white/15 bg-brand text-white">
      <h1 className="sr-only">Maomi Chinese: {current.label}</h1>
      <div className="flex items-center gap-2 px-2.5 py-2 sm:gap-3 sm:px-4">
        <Link
          href="/"
          aria-label="Maomi Chinese, về trang Từ điển"
          className="flex min-w-0 shrink-0 items-center gap-2 rounded-md py-0.5 pr-1"
        >
          <BrandLogo tone="plain" size={34} className="shrink-0 sm:h-10 sm:w-10" />
          <span className="min-w-0 text-left leading-tight">
            <span className="block text-[17px] font-bold tracking-tight sm:text-lg">
              Maomi<span className="hidden min-[420px]:inline"> Chinese</span>
            </span>
            <span className="hidden text-xs font-medium text-white/75 min-[420px]:block">國立臺南大學 NUTN</span>
          </span>
        </Link>

        {/* Khu chính, desktop: chữ + vạch trắng dưới mục đang mở (nằm sát mép dưới header) */}
        <nav aria-label="Khu chính" className="ml-2 hidden self-stretch sm:flex lg:ml-4">
          <ul className="flex items-stretch gap-1">
            {SECTIONS.map(({ id, label, href, icon: Icon }) => {
              const active = id === section;
              return (
                <li key={id} className="flex">
                  <Link
                    href={href}
                    aria-current={active ? "page" : undefined}
                    className={`relative -my-2 flex items-center gap-2 rounded-md px-3 text-[15px] font-semibold transition-colors after:absolute after:inset-x-2 after:bottom-0 after:h-[3px] after:rounded-t-sm after:bg-white after:transition-opacity lg:px-3.5 ${
                      active ? "text-white after:opacity-100" : "text-white/75 after:opacity-0 hover:bg-white/10 hover:text-white"
                    }`}
                  >
                    <Icon size={18} aria-hidden />
                    {label}
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Khu chính, mobile: nút chuyển dạng segmented, mỗi nút cao 44px */}
        <nav aria-label="Khu chính" className="ml-auto flex rounded-md bg-black/15 p-0.5 sm:hidden">
          {SECTIONS.map(({ id, label, href, icon: Icon }) => {
            const active = id === section;
            return (
              <Link
                key={id}
                href={href}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-11 items-center gap-1.5 rounded-[5px] px-2.5 text-sm font-semibold transition-colors ${
                  active ? "bg-white text-brand shadow-[0_1px_4px_rgba(0,0,0,0.18)]" : "text-white/85 hover:text-white"
                }`}
              >
                <Icon size={16} aria-hidden className="max-[379px]:hidden" />
                {label}
              </Link>
            );
          })}
        </nav>

        <div className="ml-auto hidden min-w-0 items-center gap-1.5 sm:flex">
          <InstallAppButton variant="header" />
          <FullscreenToggle />
          <ThemeToggle />
          <span aria-hidden className="mx-1 h-6 w-px bg-white/20" />
          <AccountMenu name={name} email={email} signingOut={signingOut} onLogout={onLogout} onOpenSettings={onOpenSettings} />
        </div>
      </div>
    </header>
  );
}
