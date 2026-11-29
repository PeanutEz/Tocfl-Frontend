import { ExternalLink, GraduationCap } from "lucide-react";
import { TOCFL_PRACTICE_URL } from "@/lib/links";

const FACEBOOK_URL = "https://www.facebook.com/profile.php?id=61590669837074";

function FacebookIcon({ size = 18 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M22 12.06C22 6.5 17.52 2 12 2S2 6.5 2 12.06c0 5.02 3.66 9.18 8.44 9.94v-7.03H7.9v-2.91h2.54V9.85c0-2.52 1.49-3.91 3.78-3.91 1.09 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.78-1.63 1.57v1.88h2.77l-.44 2.91h-2.33V22c4.78-.76 8.43-4.92 8.43-9.94Z" />
    </svg>
  );
}

export default function Footer() {
  return (
    <footer className="mt-6 border-t border-line pt-4 pb-1 sm:mt-8 sm:pt-5">
      <div className="flex flex-col items-center justify-between gap-2.5 text-center sm:flex-row sm:text-left">
        <p className="text-sm text-muted">Maomi Chinese Dictionary · 國立臺南大學 NUTN</p>
        <div className="flex flex-wrap items-center justify-center gap-2">
          <a
            href={TOCFL_PRACTICE_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Mở trang Luyện tập TOCFL ở tab mới"
            title="Luyện tập TOCFL"
            className="inline-flex items-center gap-1.5 rounded-md bg-soft px-3 py-1.5 text-sm font-medium text-ink transition hover:bg-soft-strong hover:text-brand active:scale-95"
          >
            <GraduationCap size={17} />
            <span>Luyện tập TOCFL</span>
            <ExternalLink size={14} className="opacity-70" aria-hidden />
          </a>
          <a
            href={FACEBOOK_URL}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Theo dõi trên Facebook"
            title="Facebook"
            className="inline-flex items-center gap-1.5 rounded-md bg-soft px-3 py-1.5 text-sm font-medium text-ink transition hover:bg-soft-strong hover:text-brand active:scale-95"
          >
            <FacebookIcon size={17} />
            <span>Facebook</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
