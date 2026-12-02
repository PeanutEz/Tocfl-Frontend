"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Reveal from "@/components/ui/Reveal";
import {
  Check,
  ChevronLeft,
  ChevronRight,
  HelpCircle,
  Image as ImageIcon,
  Lightbulb,
  PenTool,
  RotateCcw,
  Search,
  X,
} from "lucide-react";
import { toast } from "sonner";
import type { RadicalItem } from "@/types";
import { EmptyNote, SpeakButton } from "@/components/ui";
import { WritingPad } from "./WritingPad";
import { RadicalImage, stripToneMarks } from "./helpers";

const STORAGE_KEY = "maomi_radicals_learned_v1";

type FilterStatus = "all" | "learned" | "unlearned";

export function RadicalsModule({
  radicals: RADICALS_214,
  externalSelectedId,
  onClearExternal,
}: {
  radicals: RadicalItem[];
  externalSelectedId?: number | null;
  onClearExternal?: () => void;
}) {
  const [strokeFilter, setStrokeFilter] = useState<number | "all">("all");
  const [statusFilter, setStatusFilter] = useState<FilterStatus>("all");
  const [query, setQuery] = useState("");
  const [learnedIds, setLearnedIds] = useState<number[]>([]);
  const [activeRadical, setActiveRadical] = useState<RadicalItem | null>(null);
  const [showImages, setShowImages] = useState(true);
  const [quizOpen, setQuizOpen] = useState(false);
  const STROKE_COUNTS = useMemo(() => [...new Set(RADICALS_214.map((r) => r.strokes))].sort((a, b) => a - b), [RADICALS_214]);

  // Quiz state
  const [quizQuestion, setQuizQuestion] = useState<{
    target: RadicalItem;
    options: RadicalItem[];
  } | null>(null);
  const [quizSelected, setQuizSelected] = useState<number | null>(null);
  const [quizScore, setQuizScore] = useState({ correct: 0, total: 0 });

  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) setLearnedIds(parsed);
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    if (externalSelectedId) {
      const found = RADICALS_214.find((r) => r.id === externalSelectedId);
      if (found) setActiveRadical(found);
      onClearExternal?.();
    }
  }, [externalSelectedId, onClearExternal, RADICALS_214]);

  const toggleLearned = (id: number, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setLearnedIds((prev) => {
      const exists = prev.includes(id);
      const next = exists ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      toast.success(
        exists ? `Đã bỏ đánh dấu bộ thủ ${id}.` : `Đã đánh dấu thuộc bộ thủ ${id}.`
      );
      return next;
    });
  };

  const filtered = useMemo(() => {
    const q = stripToneMarks(query.trim());
    return RADICALS_214.filter((r) => {
      if (strokeFilter !== "all" && r.strokes !== strokeFilter) return false;
      if (statusFilter === "learned" && !learnedIds.includes(r.id)) return false;
      if (statusFilter === "unlearned" && learnedIds.includes(r.id)) return false;
      if (!q) return true;
      return (
        String(r.id) === q ||
        r.radical.includes(query.trim()) ||
        r.variants.some((v) => v.includes(query.trim())) ||
        stripToneMarks(r.pinyin).includes(q) ||
        r.sinoVietnamese.toLowerCase().includes(q) ||
        r.meaning.toLowerCase().includes(q)
      );
    });
  }, [strokeFilter, statusFilter, query, learnedIds, RADICALS_214]);

  // Modal keyboard accessibility + body scroll lock
  useEffect(() => {
    if (!activeRadical) return;
    closeBtnRef.current?.focus();
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveRadical(null);
      } else if (e.key === "ArrowLeft") {
        const idx = filtered.findIndex((r) => r.id === activeRadical.id);
        if (idx > 0) setActiveRadical(filtered[idx - 1]);
      } else if (e.key === "ArrowRight") {
        const idx = filtered.findIndex((r) => r.id === activeRadical.id);
        if (idx >= 0 && idx < filtered.length - 1) setActiveRadical(filtered[idx + 1]);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [activeRadical, filtered]);

  const generateQuizQuestion = () => {
    const pool = filtered.length >= 4 ? filtered : RADICALS_214;
    const target = pool[Math.floor(Math.random() * pool.length)];
    const others: RadicalItem[] = [];
    while (others.length < 3) {
      const cand = RADICALS_214[Math.floor(Math.random() * RADICALS_214.length)];
      if (cand.id !== target.id && !others.some((o) => o.id === cand.id)) {
        others.push(cand);
      }
    }
    const options = [target, ...others].sort(() => Math.random() - 0.5);
    setQuizQuestion({ target, options });
    setQuizSelected(null);
  };

  const openQuiz = () => {
    setQuizOpen(true);
    setQuizScore({ correct: 0, total: 0 });
    generateQuizQuestion();
  };

  const handleQuizAnswer = (optId: number) => {
    if (!quizQuestion || quizSelected !== null) return;
    setQuizSelected(optId);
    const isCorrect = optId === quizQuestion.target.id;
    setQuizScore((s) => ({
      correct: s.correct + (isCorrect ? 1 : 0),
      total: s.total + 1,
    }));
  };

  const activeIdx = activeRadical
    ? filtered.findIndex((r) => r.id === activeRadical.id)
    : -1;

  return (
    <div className="tab-enter space-y-4">
      {/* Header summary + controls */}
      <div className="rounded-lg border border-line bg-soft p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-xl font-bold text-ink sm:text-2xl">
              214 Bộ thủ Khang Hi — Cách viết & Mẹo nhớ
            </h2>
            <p className="mt-0.5 text-sm text-subtle">
              Đã thuộc{" "}
              <strong className="text-success">{learnedIds.length}</strong> / 214 bộ thủ. Bấm vào từng bộ để xem mẹo nhớ và mở ô luyện viết Khải thư.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowImages((v) => !v)}
              aria-pressed={showImages}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md border px-3 py-2 text-sm font-semibold transition active:scale-95 ${
                showImages
                  ? "border-brand/40 bg-brand/10 text-brand"
                  : "border-line bg-surface text-ink hover:border-line-strong"
              }`}
            >
              <ImageIcon className="h-4 w-4" />
              {showImages ? "Đang hiện hình minh họa" : "Hiện hình minh họa"}
            </button>
            <button
              type="button"
              onClick={openQuiz}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-brand px-3.5 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
            >
              <HelpCircle className="h-4 w-4" />
              Kiểm tra nhanh bộ thủ
            </button>
          </div>
        </div>

        {/* Filter bar */}
        <div className="mt-3 flex flex-col gap-3 border-t border-line pt-3 md:flex-row md:items-center md:justify-between">
          <div className="relative flex-1 md:max-w-sm">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-faint" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Tìm số thứ tự, chữ Hán, Hán Việt, Pinyin, nghĩa..."
              className="w-full rounded-full border border-line-strong bg-surface py-1.5 pl-9 pr-4 text-sm text-ink outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20"
            />
          </div>

          <div
            role="radiogroup"
            aria-label="Lọc trạng thái thuộc"
            className="inline-flex rounded-md border border-line bg-surface p-0.5"
          >
            {(
              [
                ["all", "Tất cả (214)"],
                ["unlearned", "Chưa thuộc"],
                ["learned", `Đã thuộc (${learnedIds.length})`],
              ] as [FilterStatus, string][]
            ).map(([val, label]) => (
              <button
                key={val}
                type="button"
                role="radio"
                aria-checked={statusFilter === val}
                onClick={() => setStatusFilter(val)}
                className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition sm:text-sm ${
                  statusFilter === val
                    ? "bg-brand text-white"
                    : "text-subtle hover:text-ink"
                }`}
              >
                {label}
              </button>
            ))}
          </div>
        </div>

        {/* Stroke count pills */}
        <div className="mt-3 flex flex-wrap items-center gap-1.5">
          <span className="mr-1 text-xs font-bold uppercase text-muted">Số nét:</span>
          <button
            type="button"
            onClick={() => setStrokeFilter("all")}
            aria-pressed={strokeFilter === "all"}
            className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition active:scale-95 ${
              strokeFilter === "all"
                ? "bg-accent text-white"
                : "border border-line bg-surface text-subtle hover:border-line-strong hover:text-ink"
            }`}
          >
            Tất cả
          </button>
          {STROKE_COUNTS.map((s) => (
            <button
              key={s}
              type="button"
              onClick={() => setStrokeFilter(s)}
              aria-pressed={strokeFilter === s}
              className={`cursor-pointer rounded px-2 py-1 text-xs font-semibold transition active:scale-95 ${
                strokeFilter === s
                  ? "bg-accent text-white"
                  : "border border-line bg-surface text-subtle hover:border-line-strong hover:text-ink"
              }`}
            >
              {s} nét
            </button>
          ))}
        </div>
      </div>

      {/* Inline Quiz Panel */}
      {quizOpen && quizQuestion && (
        <div className="slide-down rounded-lg border border-sand bg-paper p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2 border-b border-sand-light pb-3">
            <div>
              <h3 className="font-serif-tc text-lg font-bold text-exam sm:text-xl">
                Kiểm tra nhanh bộ thủ
              </h3>
              <p className="text-xs text-slate-exam sm:text-sm">
                Điểm hiện tại: <strong>{quizScore.correct}/{quizScore.total}</strong> câu đúng
              </p>
            </div>
            <button
              type="button"
              onClick={() => setQuizOpen(false)}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-surface px-3 py-1.5 text-xs font-semibold text-ink transition hover:bg-soft-strong active:scale-95"
            >
              <X className="h-4 w-4" />
              Đóng kiểm tra
            </button>
          </div>

          <div className="mt-4 flex flex-col items-center gap-4 md:flex-row md:items-start md:justify-between">
            <div className="flex flex-col items-center rounded-lg border border-sand-light bg-cream px-8 py-5 text-center md:w-56">
              <span className="text-xs font-bold text-muted">
                Bộ {quizQuestion.target.id} • {quizQuestion.target.strokes} nét
              </span>
              <div className="font-kai mt-2 text-7xl font-bold leading-none text-ink sm:text-8xl">
                {quizQuestion.target.radical}
              </div>
              {quizQuestion.target.variants.length > 0 && (
                <span className="mt-1 text-xs text-subtle">
                  Biến thể: {quizQuestion.target.variants.join(", ")}
                </span>
              )}
              <div className="mt-2">
                <SpeakButton text={quizQuestion.target.radical} size={18} />
              </div>
            </div>

            <div className="w-full flex-1 space-y-2.5">
              <p className="text-sm font-semibold text-ink">
                Chọn tên Hán Việt và nghĩa đúng của bộ thủ trên:
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {quizQuestion.options.map((opt) => {
                  const isPicked = quizSelected === opt.id;
                  const isRight = opt.id === quizQuestion.target.id;
                  let style =
                    "border-sand-light bg-cream text-ink hover:border-sand";
                  if (quizSelected !== null) {
                    if (isRight) {
                      style = "border-success bg-success/10 text-success";
                    } else if (isPicked) {
                      style = "border-danger bg-danger/10 text-danger";
                    }
                  }
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleQuizAnswer(opt.id)}
                      className={`cursor-pointer rounded-md border p-3 text-left transition active:scale-[0.98] ${style}`}
                    >
                      <div className="font-bold">
                        {opt.sinoVietnamese}{" "}
                        <span className="text-xs font-normal text-link">({opt.pinyin})</span>
                      </div>
                      <div className="mt-0.5 text-xs text-subtle">{opt.meaning}</div>
                    </button>
                  );
                })}
              </div>

              {quizSelected !== null && (
                <div className="flex flex-col gap-3 rounded-md border border-line bg-surface p-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex items-center gap-3">
                    <RadicalImage id={quizQuestion.target.id}
                      alt={`Minh họa bộ thủ ${quizQuestion.target.radical} (${quizQuestion.target.sinoVietnamese})`}
                      className="h-16 w-24 shrink-0"
                    />
                    <p className="text-xs leading-relaxed text-ink sm:text-sm">
                      <strong>Mẹo nhớ:</strong> {quizQuestion.target.mnemonic}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={generateQuizQuestion}
                    className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-brand px-3.5 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 sm:text-sm"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    Câu tiếp theo
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Radicals Grid */}
      {filtered.length === 0 ? (
        <EmptyNote>Không tìm thấy bộ thủ nào khớp với bộ lọc hiện tại.</EmptyNote>
      ) : (
        <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
          {filtered.map((item, i) => {
            const isLearned = learnedIds.includes(item.id);
            return (
              <Reveal key={item.id} index={i} cols={5}>
                <div
                  role="button"
                  tabIndex={0}
                  onClick={() => setActiveRadical(item)}
                  onKeyDown={(e) => {
                    if (e.key === "Enter" || e.key === " ") {
                      e.preventDefault();
                      setActiveRadical(item);
                    }
                  }}
                  className={`lift-card group relative flex h-full cursor-pointer flex-col justify-between rounded-lg border bg-surface p-3 hover:border-brand/40 ${
                    isLearned ? "border-success/50" : "border-line"
                  }`}
                >
                  <div className="flex items-start justify-between gap-1">
                    <span className="rounded bg-soft px-1.5 py-0.5 text-[11px] font-bold text-muted">
                      {item.id} • {item.strokes}n
                    </span>
                    <button
                      type="button"
                      onClick={(e) => toggleLearned(item.id, e)}
                      aria-label={isLearned ? "Bỏ đánh dấu đã thuộc" : "Đánh dấu đã thuộc"}
                      title={isLearned ? "Đã thuộc" : "Đánh dấu đã thuộc"}
                      aria-pressed={isLearned}
                      className={`inline-flex h-6 w-6 cursor-pointer items-center justify-center rounded-full transition active:scale-90 ${
                        isLearned
                          ? "bg-success text-white"
                          : "bg-soft-strong text-muted hover:text-ink"
                      }`}
                    >
                      <Check className="h-3.5 w-3.5" />
                    </button>
                  </div>

                  {showImages ? (
                    <div className="my-2">
                      <RadicalImage id={item.id}
                        alt={`Hình minh họa bộ thủ ${item.radical} - ${item.sinoVietnamese}`}
                        className="aspect-[3/2] w-full"
                      />
                      {item.variants.length > 0 && (
                        <div className="mt-1 text-center text-xs font-medium text-muted">
                          Biến thể: {item.variants.join(" ")}
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="my-2 text-center">
                      <div className="font-kai text-6xl font-bold leading-none text-ink transition group-hover:text-brand sm:text-7xl">
                        {item.radical}
                      </div>
                      {item.variants.length > 0 && (
                        <div className="mt-1.5 text-xs font-medium text-muted">
                          Biến thể: {item.variants.join(" ")}
                        </div>
                      )}
                    </div>
                  )}

                  <div className="border-t border-line pt-2 text-center">
                    <div className="flex items-baseline justify-center gap-1.5 text-sm font-bold text-ink">
                      {showImages && (
                        <span className="font-kai text-2xl font-bold leading-none text-brand">
                          {item.radical}
                        </span>
                      )}
                      <span>{item.sinoVietnamese}</span>
                      <span className="font-normal text-link">({item.pinyin})</span>
                    </div>
                    <p className="mt-0.5 line-clamp-2 text-xs text-subtle">
                      {item.meaning}
                    </p>
                  </div>
                </div>
              </Reveal>
            );
          })}
        </div>
      )}

      {/* Radical Detail + Writing Pad Dialog (Portaled to body so fixed centers in viewport) */}
      {activeRadical &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            className="fade-in fixed inset-0 z-[60] flex items-center justify-center bg-black/50 p-3 sm:p-5"
            onClick={() => setActiveRadical(null)}
          >
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="radical-dialog-title"
              className="slide-down max-h-[94vh] w-full max-w-6xl overflow-y-auto rounded-lg border border-line bg-surface p-4 shadow-[0_20px_50px_rgba(0,0,0,0.3)] sm:p-7"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Dialog top bar */}
              <div className="flex items-center justify-between gap-2 border-b border-line pb-3">
                <div className="flex items-center gap-2">
                  <span className="rounded bg-gold px-2 py-0.5 text-xs font-bold text-white">
                    Bộ thủ {activeRadical.id} / 214
                  </span>
                  <span className="rounded bg-soft-strong px-2 py-0.5 text-xs font-semibold text-subtle">
                    {activeRadical.strokes} nét
                  </span>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    disabled={activeIdx <= 0}
                    onClick={() => activeIdx > 0 && setActiveRadical(filtered[activeIdx - 1])}
                    aria-label="Bộ thủ trước"
                    title="Bộ thủ trước (Mũi tên trái)"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-soft-strong text-ink transition hover:bg-line active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    disabled={activeIdx < 0 || activeIdx >= filtered.length - 1}
                    onClick={() =>
                      activeIdx >= 0 &&
                      activeIdx < filtered.length - 1 &&
                      setActiveRadical(filtered[activeIdx + 1])
                    }
                    aria-label="Bộ thủ tiếp theo"
                    title="Bộ thủ tiếp theo (Mũi tên phải)"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-soft-strong text-ink transition hover:bg-line active:scale-95 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    ref={closeBtnRef}
                    type="button"
                    onClick={() => setActiveRadical(null)}
                    aria-label="Đóng chi tiết bộ thủ"
                    title="Đóng (Esc)"
                    className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-soft-strong text-ink transition hover:bg-line active:scale-95"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              {/* Dialog body */}
              <div className="mt-4 grid items-start gap-5 md:grid-cols-2">
                {/* Left: info, illustration, mnemonic, writing tip, examples */}
                <div className="space-y-3">
                  <div className="flex items-center gap-4">
                    <div className="font-kai flex h-28 w-28 shrink-0 items-center justify-center rounded-lg border border-line bg-soft text-7xl font-bold leading-none text-ink sm:h-32 sm:w-32 sm:text-8xl">
                      {activeRadical.radical}
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <h3 id="radical-dialog-title" className="text-2xl font-bold text-ink sm:text-3xl">
                          {activeRadical.sinoVietnamese}
                        </h3>
                        <SpeakButton text={activeRadical.radical} size={18} />
                      </div>
                      <p className="text-xl font-semibold text-link">{activeRadical.pinyin}</p>
                      <p className="text-sm text-subtle sm:text-base">{activeRadical.meaning}</p>
                      {activeRadical.variants.length > 0 && (
                        <p className="mt-1 text-xs font-semibold text-muted">
                          Biến thể thường gặp:{" "}
                          <span className="font-kai text-xl text-ink">
                            {activeRadical.variants.join(" / ")}
                          </span>
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Illustration card */}
                  <RadicalImage id={activeRadical.id}
                    alt={`Hình minh họa bộ thủ ${activeRadical.radical} - ${activeRadical.sinoVietnamese}`}
                    className="aspect-[3/2] w-full shadow-[0_8px_20px_rgba(0,0,0,0.12)]"
                  />

                  {/* Mnemonic block */}
                  <div className="block-radical rounded-md p-3">
                    <p className="block-radical-label flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                      <Lightbulb className="h-4 w-4" />
                      Mẹo nhớ nhanh
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">
                      {activeRadical.mnemonic}
                    </p>
                  </div>

                  {/* Writing tip block */}
                  <div className="rounded-md border-l-[5px] border-brand bg-soft p-3">
                    <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-brand">
                      <PenTool className="h-4 w-4" />
                      Cách viết chuẩn
                    </p>
                    <p className="mt-1 text-sm leading-relaxed text-ink">
                      {activeRadical.writingTip}
                    </p>
                  </div>

                  {/* Examples block */}
                  <div className="block-example rounded-md p-3">
                    <p className="text-xs font-bold uppercase tracking-wide text-link">
                      Chữ Hán chứa bộ thủ này
                    </p>
                    <div className="mt-1.5 flex flex-wrap gap-1.5">
                      {activeRadical.examples.map((ex, i) => (
                        <span
                          key={i}
                          className="rounded border border-line bg-surface px-2 py-0.5 text-xs font-medium text-ink"
                        >
                          {ex}
                        </span>
                      ))}
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => toggleLearned(activeRadical.id)}
                    className={`inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-md px-4 py-2 text-sm font-semibold transition active:scale-[0.98] ${
                      learnedIds.includes(activeRadical.id)
                        ? "bg-success text-white"
                        : "bg-soft-strong text-ink hover:bg-line"
                    }`}
                  >
                    <Check className="h-4 w-4" />
                    {learnedIds.includes(activeRadical.id)
                      ? "Đã thuộc bộ thủ này"
                      : "Đánh dấu đã thuộc"}
                  </button>
                </div>

                {/* Right: Interactive Writing Pad */}
                <div className="flex flex-col items-center justify-start rounded-lg border border-line bg-soft/60 p-4 sm:p-5">
                  <p className="mb-3 text-xs font-bold uppercase tracking-wide text-muted">
                    Ô luyện viết Khải thư (米字格)
                  </p>
                  <WritingPad character={activeRadical.radical} />
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
