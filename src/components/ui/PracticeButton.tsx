import { ExternalLink, GraduationCap } from "lucide-react";
import { TOCFL_PRACTICE_URL } from "@/lib/links";

/** Nút "Practice" trên header: mở trang Practice ở tab mới. Màn hình vừa chỉ còn icon để đủ chỗ. */
export default function PracticeButton() {
  return (
    <a
      href={TOCFL_PRACTICE_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Mở trang Practice ở tab mới"
      aria-label="Practice (mở ở tab mới)"
      className="flex h-9 shrink-0 items-center gap-1.5 rounded-md bg-white/15 px-2.5 text-sm font-semibold text-white transition hover:bg-white/25 active:scale-95 lg:px-3"
    >
      <GraduationCap size={18} />
      <span className="hidden lg:inline">Practice</span>
      <ExternalLink size={14} className="hidden opacity-80 lg:block" aria-hidden />
    </a>
  );
}
