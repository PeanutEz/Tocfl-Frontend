"use client";

import { Monitor, Moon, Sun, type LucideIcon } from "lucide-react";
import { Toaster } from "sonner";
import { originOf, useTheme, type ThemeChoice } from "@/hooks/use-theme";

const OPTIONS: { id: ThemeChoice; label: string; icon: LucideIcon }[] = [
  { id: "light", label: "Sáng", icon: Sun },
  { id: "dark", label: "Tối", icon: Moon },
  { id: "system", label: "Theo máy", icon: Monitor },
];

/** Nhóm 3 nút chọn giao diện, dùng trong menu tài khoản và menu mobile. */
export default function ThemeSwitch() {
  const { choice, setTheme } = useTheme();
  return (
    <div className="px-2 py-1.5 sm:px-3 sm:py-2">
      <p className="mb-1 text-[11px] font-semibold text-muted sm:mb-1.5 sm:text-xs">Giao diện</p>
      <div role="radiogroup" aria-label="Giao diện" className="grid grid-cols-3 gap-0.5 rounded-md bg-soft p-0.5 sm:gap-1 sm:p-1">
        {OPTIONS.map(({ id, label, icon: Icon }) => {
          const active = choice === id;
          return (
            <button
              key={id}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={(e) => setTheme(id, originOf(e.currentTarget))}
              className={`flex min-w-0 cursor-pointer items-center justify-center gap-1 whitespace-nowrap rounded px-1 py-1 text-[12px] font-semibold transition sm:gap-1.5 sm:px-2 sm:py-1.5 sm:text-[13px] ${
                active ? "bg-surface text-brand shadow-sm" : "text-subtle hover:text-ink"
              }`}
            >
              <Icon className="h-3.5 w-3.5 shrink-0 sm:h-[15px] sm:w-[15px]" />
              {label}
            </button>
          );
        })}
      </div>
    </div>
  );
}

/** Toaster của sonner đổi màu theo giao diện đang hiển thị. */
export function ThemedToaster() {
  const { resolved } = useTheme();
  return (
    <Toaster
      theme={resolved}
      position="top-right"
      richColors
      closeButton
      duration={3500}
      toastOptions={{ style: { fontSize: 15 } }}
    />
  );
}
