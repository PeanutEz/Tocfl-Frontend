import { MessageSquareHeart } from "lucide-react";
import { FEEDBACK_FORM_URL } from "@/lib/links";

/** Nút "Đánh giá" trên header: mở Google Form đánh giá web ở tab mới. */
export default function FeedbackButton({ className = "" }: { className?: string }) {
  return (
    <a
      href={FEEDBACK_FORM_URL}
      target="_blank"
      rel="noopener noreferrer"
      title="Đánh giá web (mở Google Form ở tab mới)"
      className={`flex h-9 items-center gap-1.5 rounded-md bg-white/15 px-3 text-sm font-semibold text-white transition hover:bg-white/25 active:scale-95 ${className}`}
    >
      <MessageSquareHeart size={18} />
      Đánh giá
    </a>
  );
}
