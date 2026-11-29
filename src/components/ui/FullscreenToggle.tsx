"use client";

import { useEffect, useState } from "react";
import { Maximize, Minimize } from "lucide-react";
import { toast } from "sonner";

/**
 * Nút tròn trên header: phóng to cả trình duyệt thành toàn màn hình / thu nhỏ lại (Fullscreen API, phím tắt F11 cũng tương tự).
 * Trình duyệt không hỗ trợ (vd Safari trên iPhone) thì không hiện nút.
 */
export default function FullscreenToggle({ className = "" }: { className?: string }) {
  const [supported, setSupported] = useState(false);
  const [active, setActive] = useState(false);

  useEffect(() => {
    setSupported(typeof document !== "undefined" && document.fullscreenEnabled === true);
    const onChange = () => setActive(!!document.fullscreenElement);
    onChange();
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, []);

  if (!supported) return null;

  const toggle = () => {
    if (document.fullscreenElement) {
      void document.exitFullscreen().catch(() => {});
    } else {
      void document.documentElement.requestFullscreen().catch(() => toast.error("Trình duyệt không cho phép toàn màn hình."));
    }
  };

  const label = active ? "Thu nhỏ (thoát toàn màn hình)" : "Phóng to toàn màn hình";
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={label}
      title={label}
      aria-pressed={active}
      className={`flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white/15 text-white transition hover:bg-white/25 active:scale-95 ${className}`}
    >
      {active ? <Minimize size={18} /> : <Maximize size={18} />}
    </button>
  );
}
