"use client";

import { useEffect, useState } from "react";
import { ChevronRight, Download } from "lucide-react";
import { toast } from "sonner";
import { INSTALL_EVENT, promptInstall, readInstallState, type InstallState } from "@/lib/pwa";

/**
 * Nút "Cài app" (PWA). Chỉ hiện khi cài được: trình duyệt có hộp thoại cài (Chrome, Edge…)
 * hoặc iPhone/iPad (hiện hướng dẫn thêm vào màn hình chính). Đang mở trong app đã cài thì ẩn.
 * - variant "header": nút trên header đỏ (màn hình từ sm).
 * - variant "menu": một dòng trong menu trượt (màn hình nhỏ).
 */
export default function InstallAppButton({ variant, onDone }: { variant: "header" | "menu"; onDone?: () => void }) {
  const [state, setState] = useState<InstallState | null>(null);

  useEffect(() => {
    const update = () => setState(readInstallState());
    update();
    window.addEventListener(INSTALL_EVENT, update);
    const mq = window.matchMedia("(display-mode: standalone)");
    mq.addEventListener("change", update);
    return () => {
      window.removeEventListener(INSTALL_EVENT, update);
      mq.removeEventListener("change", update);
    };
  }, []);

  if (!state || state.standalone || !(state.canPrompt || state.ios)) return null;

  async function install() {
    onDone?.();
    if (state?.canPrompt) {
      if (await promptInstall()) {
        toast.success("Đã cài app", { description: "Mở Maomi từ màn hình chính hoặc danh sách ứng dụng." });
      }
      return;
    }
    toast("Cài app trên iPhone / iPad", {
      description: "Trong Safari, bấm nút Chia sẻ (ô vuông có mũi tên lên) rồi chọn “Thêm vào MH chính”.",
      duration: 10000,
    });
  }

  if (variant === "menu") {
    return (
      <button
        type="button"
        onClick={install}
        className="mb-1 flex w-full cursor-pointer items-center gap-3 rounded-lg px-3 py-3 text-left text-base font-semibold text-ink transition hover:bg-page"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-md bg-page text-muted">
          <Download size={18} />
        </span>
        <span className="flex-1">Cài app</span>
        <ChevronRight size={18} className="text-faint" />
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={install}
      title="Cài Maomi thành app trên máy"
      aria-label="Cài app"
      className="flex h-9 shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-white/15 px-2.5 text-sm font-semibold text-white transition hover:bg-white/25 active:scale-95 lg:px-3"
    >
      <Download size={18} />
      <span className="hidden lg:inline">Cài app</span>
    </button>
  );
}
