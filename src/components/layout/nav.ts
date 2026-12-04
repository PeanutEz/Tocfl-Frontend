// Cấu hình điều hướng dùng chung cho cả app: hai khu chính (Từ điển "/" và Luyện tập "/practice/")
// và các tab con của từng khu. Header (AppHeader), hàng tab (TabBar), menu mobile (MobileMenu) và Footer đều đọc từ đây.

import {
  BookOpen,
  ClipboardCheck,
  GraduationCap,
  Grid3x3,
  Keyboard,
  Languages,
  LayoutGrid,
  MessagesSquare,
  Puzzle,
  Search,
  type LucideIcon,
} from "lucide-react";
import type { TabId } from "@/lib/usage-stats";

export type SectionId = "dict" | "practice";
export type PracticeTabId = "typing" | "reading" | "exam";

export type NavTab<T extends string = string> = {
  id: T;
  label: string;
  /** Nhãn khi hàng tab không đủ chỗ; không có thì dùng label. */
  short?: string;
  icon: LucideIcon;
};

export type NavSection = {
  id: SectionId;
  label: string;
  /** Đường dẫn trang (có dấu / cuối vì next.config đặt trailingSlash). */
  href: string;
  icon: LucideIcon;
  /** Mô tả ngắn, hiện trong menu mobile. */
  hint: string;
};

export const SECTIONS: readonly NavSection[] = [
  { id: "dict", label: "Từ điển", href: "/", icon: BookOpen, hint: "Tra từ, chủ đề, ngữ pháp, hội thoại" },
  { id: "practice", label: "Luyện tập", href: "/practice/", icon: GraduationCap, hint: "Luyện gõ, luyện đọc, thi thử TOCFL" },
];

/** Tab của khu Từ điển. id phải khớp TAB_IDS trong lib/usage-stats.ts (đếm lượt vào tab). */
export const DICT_TABS: readonly NavTab<TabId>[] = [
  { id: "dict", label: "Tra từ", icon: Search },
  { id: "topic", label: "Từ vựng theo chủ đề", short: "Chủ đề", icon: LayoutGrid },
  { id: "grammar", label: "Ngữ pháp", icon: Puzzle },
  { id: "speak", label: "Hội thoại & đoạn văn", short: "Hội thoại", icon: MessagesSquare },
  { id: "radicals", label: "214 Bộ thủ", short: "Bộ thủ", icon: Grid3x3 },
  { id: "translate", label: "Dịch", icon: Languages },
];

/** Tab của khu Luyện tập (không đếm lượt sử dụng). */
export const PRACTICE_TABS: readonly NavTab<PracticeTabId>[] = [
  { id: "typing", label: "Luyện gõ Pinyin", short: "Luyện gõ", icon: Keyboard },
  { id: "reading", label: "Luyện đọc", icon: BookOpen },
  { id: "exam", label: "Luyện thi TOCFL", short: "Luyện thi", icon: ClipboardCheck },
];

/** Link tới một tab của một khu, vd tabHref("practice", "exam") = "/practice/?tab=exam". */
export function tabHref(section: SectionId, tab: string): string {
  const base = SECTIONS.find((s) => s.id === section)!.href;
  return `${base}?tab=${encodeURIComponent(tab)}`;
}
