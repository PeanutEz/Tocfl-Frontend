"use client";

import { useState } from "react";
import {
  ArrowLeft,
  BookOpen,
  ChevronRight,
  ClipboardCheck,
  FileText,
  Languages,
  Sparkles,
} from "lucide-react";
import type { ReadingPassage } from "@/data/practice/readingPassages";
import { ReadingModule } from "@/components/practice/ReadingModule";
import { LevelFilter, type TocflLevel } from "@/components/practice/LevelFilter";
import { stopSpeaking } from "@/lib/practice/speech";
import { useReveal } from "@/hooks/use-reveal";

/** Một ô trong lưới bài đọc: hiện dần khi cuộn tới, các ô cùng hàng lệch nhau một chút. */
function RevealItem({ index, children }: { index: number; children: React.ReactNode }) {
  const ref = useReveal<HTMLLIElement>();
  return (
    <li ref={ref} className="reveal" style={{ "--reveal-delay": `${(index % 3) * 40}ms` } as React.CSSProperties}>
      {children}
    </li>
  );
}

/**
 * Tab "Luyện đọc": danh sách bài đọc hiểu + bài tập dịch Việt -> Trung độc lập với bên Từ điển.
 * Thêm bài mới: bổ sung một mục vào `READING_PASSAGES` trong `src/data/readingPassages.ts`.
 */
export function ReadingLibrary({
  passages,
  openId,
  onOpen,
}: {
  passages: ReadingPassage[];
  openId: string | null;
  onOpen: (id: string | null) => void;
}) {
  const current = passages.find((r) => r.id === openId);
  const [level, setLevel] = useState<TocflLevel>("A1");
  const shown = passages.filter((r) => r.level === level);

  if (current) {
    return (
      <div>
        <div className="mb-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => {
              stopSpeaking();
              onOpen(null);
              window.scrollTo({ top: 0 });
            }}
            className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-[15px] font-semibold text-ink transition hover:bg-soft active:scale-95"
          >
            <ArrowLeft size={17} />
            Danh sách bài đọc
          </button>
          <span className="text-[15px] text-subtle">
            {current.label} · <span className="font-serif-tc">{current.courseTitle}</span>
          </span>
        </div>
        <ReadingModule key={current.id} passage={current} />
      </div>
    );
  }

  return (
    <section>
      <div className="mb-4">
        <h2 className="flex items-center gap-2 text-xl font-bold text-ink sm:text-2xl">
          <BookOpen size={22} className="text-brand" />
          Luyện đọc hiểu &amp; Dịch
        </h2>
        <p className="mt-1 text-[15px] text-subtle">
          Đọc đoạn văn mở rộng bám sát chương trình, trả lời câu hỏi đọc hiểu và luyện dịch Việt → Trung có chấm điểm.
        </p>
      </div>

      <div className="mb-4 rounded-lg border border-line bg-surface p-3.5 sm:p-4">
        <LevelFilter value={level} onChange={setLevel} />
      </div>

      {shown.length === 0 && (
        <p className="rounded-lg border border-dashed border-line-strong bg-soft px-4 py-8 text-center text-base text-muted">
          Chưa có bài đọc hiểu TOCFL {level}. Trong lúc chờ, bạn có thể luyện đọc hội thoại {level} bên trang Từ điển.
        </p>
      )}

      <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {shown.map((p, i) => {
          const totalComprehension =
            p.trueFalse.length +
            p.multipleChoice.length +
            p.openEnded.length +
            p.transformABuA.length;
          return (
            <RevealItem key={p.id} index={i}>
              <button
                type="button"
                onClick={() => {
                  onOpen(p.id);
                  window.scrollTo({ top: 0 });
                }}
                className="lift-card group relative flex h-full w-full cursor-pointer flex-col rounded-lg border border-line bg-surface p-4 text-left [--lift:1.02] hover:border-brand/40 sm:p-5"
              >
                <div className="mb-2 flex flex-wrap items-center gap-2">
                  <span className="inline-flex w-fit rounded bg-brand px-2.5 py-0.5 text-[13px] font-bold text-white">
                    {p.label}
                  </span>
                  <span className="text-xs font-semibold text-muted">{p.courseTitle}</span>
                </div>
                <span className="font-serif-tc text-xl font-bold leading-snug text-ink sm:text-[22px]">
                  {p.title}
                </span>
                <span className="mt-1 text-[15px] text-subtle">{p.subtitle}</span>

                <span className="mt-3 flex flex-wrap gap-2 text-sm text-muted">
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-soft px-2 py-1">
                    <FileText size={15} /> {p.paragraphs.length} đoạn văn
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-soft px-2 py-1">
                    <Sparkles size={15} /> {p.newWords.length} từ mới
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-soft px-2 py-1">
                    <ClipboardCheck size={15} /> {totalComprehension} câu đọc hiểu
                  </span>
                  <span className="inline-flex items-center gap-1.5 rounded-md bg-soft px-2 py-1">
                    <Languages size={15} /> {p.translations.length} câu dịch
                  </span>
                </span>

                <span className="mt-4 inline-flex items-center gap-1 text-[15px] font-bold text-brand">
                  Vào luyện đọc
                  <ChevronRight size={18} className="transition-transform group-hover:translate-x-0.5" />
                </span>
              </button>
            </RevealItem>
          );
        })}
      </ul>
    </section>
  );
}
