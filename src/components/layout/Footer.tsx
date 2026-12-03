import {
  BookOpen,
  ClipboardCheck,
  ExternalLink,
  Grid3x3,
  Keyboard,
  Languages,
  LayoutGrid,
  MessageSquareText,
  MessagesSquare,
  Puzzle,
  type LucideIcon,
} from "lucide-react";
import { FEEDBACK_FORM_URL, TOCFL_PRACTICE_URL } from "@/lib/links";
import type { TabId } from "@/lib/usage-stats";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61590669837074";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.77l-.44 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

/**
 * Hình mèo nét mảnh rất mờ nằm ở góc phải footer: mèo cuộn tròn ngủ + vệt dấu chân đi tới.
 * Cùng nét vẽ với SideDecor; footer.tsx của Practice có bản giống hệt, sửa bên nào thì chép sang bên kia.
 */
function FooterCats() {
  const paw = (x: number, y: number, r: number) => (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(0.7)`}>
      <path d="M-9 6 C-10 -2 10 -2 9 6 C8 12 -8 12 -9 6 Z" />
      <ellipse cx="-11" cy="-6" rx="3.6" ry="4.6" />
      <ellipse cx="-4" cy="-12" rx="3.6" ry="4.8" />
      <ellipse cx="4" cy="-12" rx="3.6" ry="4.8" />
      <ellipse cx="11" cy="-6" rx="3.6" ry="4.6" />
    </g>
  );
  return (
    <svg
      aria-hidden
      viewBox="0 0 420 170"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      className="pointer-events-none absolute right-0 bottom-0 h-[120px] w-auto text-brand opacity-[0.12] select-none sm:h-[170px] dark:opacity-[0.2] [&_*]:[vector-effect:non-scaling-stroke]"
    >
      {/* vệt dấu chân đi về phía mèo */}
      {paw(24, 150, 80)}
      {paw(62, 132, 100)}
      {paw(100, 152, 80)}
      {paw(138, 134, 100)}
      {paw(176, 150, 80)}
      {/* mèo cuộn tròn ngủ (dời sang phải, sát đáy) */}
      <g transform="translate(220 14)">
        <path d="M44 120 C40 82 80 64 116 68 C152 72 170 96 164 120 C160 138 136 146 100 146 C68 146 46 138 44 120 Z" />
        <path d="M160 126 C168 150 120 162 76 152 C62 148 58 140 64 134" />
        <path d="M50 116 C46 96 58 84 74 84 C90 84 100 96 98 112 C96 126 86 132 74 132 C60 132 52 126 50 116 Z" fill="var(--color-surface)" />
        <path d="M54 96 L50 72 L68 86" />
        <path d="M90 92 L98 70 L80 84" />
        <path d="M62 110 Q66 114 70 110 M78 110 Q82 114 86 110" />
        <path d="M72 120 L74 122 L76 120" />
        <path d="M112 40 h12 l-12 14 h12" />
        <path d="M132 18 h8 l-8 10 h8" />
      </g>
    </svg>
  );
}

type FooterLink = { label: string; icon: LucideIcon; tab?: TabId; href?: string };

const STUDY_LINKS: FooterLink[] = [
  { label: "Từ điển", icon: BookOpen, tab: "dict" },
  { label: "Từ vựng theo chủ đề", icon: LayoutGrid, tab: "topic" },
  { label: "Ngữ pháp", icon: Puzzle, tab: "grammar" },
  { label: "Hội thoại & đoạn văn", icon: MessagesSquare, tab: "speak" },
  { label: "214 Bộ thủ", icon: Grid3x3, tab: "radicals" },
  { label: "Dịch", icon: Languages, tab: "translate" },
];

const PRACTICE_LINKS: FooterLink[] = [
  { label: "Luyện gõ Pinyin", icon: Keyboard, href: `${TOCFL_PRACTICE_URL}?tab=typing` },
  { label: "Luyện đọc", icon: BookOpen, href: `${TOCFL_PRACTICE_URL}?tab=reading` },
  { label: "Luyện thi TOCFL", icon: ClipboardCheck, href: `${TOCFL_PRACTICE_URL}?tab=exam` },
];

const LINK_CLASS =
  "group inline-flex cursor-pointer items-center gap-2 rounded py-1 text-left text-sm text-subtle transition hover:text-brand focus-visible:text-brand focus-visible:outline-none";

function LinkColumn({ title, links, onSelectTab }: { title: string; links: FooterLink[]; onSelectTab: (t: TabId) => void }) {
  return (
    <nav aria-label={title}>
      <h3 className="mb-2 text-xs font-semibold tracking-wider text-ink uppercase">{title}</h3>
      <ul className="flex flex-col">
        {links.map(({ label, icon: Icon, tab, href }) => (
          <li key={label}>
            {tab ? (
              <button
                type="button"
                className={LINK_CLASS}
                onClick={() => {
                  onSelectTab(tab);
                  window.scrollTo({ top: 0, behavior: "smooth" });
                }}
              >
                <Icon size={16} className="shrink-0 text-faint transition group-hover:text-brand" />
                {label}
              </button>
            ) : (
              <a href={href} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                <Icon size={16} className="shrink-0 text-faint transition group-hover:text-brand" />
                {label}
                <ExternalLink size={12} className="opacity-50" aria-hidden />
              </a>
            )}
          </li>
        ))}
      </ul>
    </nav>
  );
}

export default function Footer({ onSelectTab }: { onSelectTab: (t: TabId) => void }) {
  const year = new Date().getFullYear();
  return (
    <footer className="relative mt-6 overflow-hidden border-t border-line pt-5 sm:mt-8 sm:pt-6">
      <FooterCats />

      <div className="relative grid grid-cols-2 gap-x-4 gap-y-5 sm:gap-x-6 lg:grid-cols-[1.5fr_1fr_1fr_1fr]">
        {/* Thương hiệu */}
        <div className="col-span-2 lg:col-span-1">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-md bg-brand font-serif-tc text-xl text-white">
              貓
            </span>
            <div className="leading-tight">
              <p className="font-semibold text-ink">Maomi Chinese Dictionary</p>
              <p className="text-sm text-muted">國立臺南大學 NUTN</p>
            </div>
          </div>
          <p className="mt-3 max-w-sm text-sm leading-relaxed text-subtle">
            Từ điển TOCFL A1–A2 cho sinh viên NUTN: tra từ, nghe phát âm, xem thứ tự nét và in mẫu luyện viết.
          </p>
        </div>

        <LinkColumn title="Học tập" links={STUDY_LINKS} onSelectTab={onSelectTab} />
        <LinkColumn title="Luyện tập" links={PRACTICE_LINKS} onSelectTab={onSelectTab} />

        <nav aria-label="Kết nối" className="col-span-2 sm:col-span-1">
          <h3 className="mb-2 text-xs font-semibold tracking-wider text-ink uppercase">Kết nối</h3>
          <ul className="flex flex-wrap gap-x-5 sm:flex-col sm:gap-x-0">
            <li>
              <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                <span className="shrink-0 text-faint transition group-hover:text-brand">
                  <FacebookIcon size={16} />
                </span>
                Facebook
                <ExternalLink size={12} className="opacity-50" aria-hidden />
              </a>
            </li>
            <li>
              <a href={FEEDBACK_FORM_URL} target="_blank" rel="noopener noreferrer" className={LINK_CLASS}>
                <MessageSquareText size={16} className="shrink-0 text-faint transition group-hover:text-brand" />
                Góp ý cho web
                <ExternalLink size={12} className="opacity-50" aria-hidden />
              </a>
            </li>
          </ul>
        </nav>
      </div>

      <div className="relative mt-5 flex flex-col gap-1 border-t border-line pt-3 pb-1 text-xs text-muted sm:flex-row sm:items-center sm:justify-between sm:text-sm">
        <p>© {year} Maomi Chinese · 國立臺南大學 NUTN</p>
      </div>
    </footer>
  );
}
