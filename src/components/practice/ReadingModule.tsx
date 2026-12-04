"use client";

import React, { useMemo, useState } from "react";
import {
  AlertTriangle,
  Award,
  BookOpen,
  Check,
  CheckCircle2,
  ClipboardCheck,
  Copy,
  Eye,
  Languages,
  Lightbulb,
  Play,
  RotateCcw,
  Target,
  Volume2,
  X,
  XCircle,
} from "lucide-react";
import { toast } from "sonner";
import type {
  ReadingPassage,
  TransformQuestion,
  TranslationQuestion,
} from "@/data/practice/readingPassages";
import { ConfirmDialog, SpeakButton, speakChinese } from "@/components/practice/ui";

type ReadingLevel = 1 | 2 | 3;
type SectionTab = "passage" | "comprehension" | "translation";

function scoreTransformItem(answer: string, item: TransformQuestion) {
  const clean = answer.replace(/[？?\s。,.，]/g, "");
  if (!clean) {
    return { earned: 0, status: "empty" as const, message: "Chưa nhập câu trả lời." };
  }
  const expectsMa = item.modelAnswer.includes("嗎") || item.modelAnswer.includes("吗");
  if (!expectsMa && (clean.includes("嗎") || clean.includes("吗"))) {
    return {
      earned: 0,
      status: "wrong" as const,
      message: "Câu này không dùng thêm trợ từ 嗎 ở cuối câu.",
    };
  }
  if (item.fullPatterns.some((p) => clean.includes(p))) {
    return {
      earned: item.points,
      status: "full" as const,
      message: `Chính xác (+${item.points} điểm).`,
    };
  }
  if (item.partialPatterns.some((p) => clean.includes(p))) {
    return {
      earned: item.partialPoints,
      status: "partial" as const,
      message: `Đúng cấu trúc chính nhưng còn thiếu ý (+${item.partialPoints}/${item.points} điểm).`,
    };
  }
  return {
    earned: 0,
    status: "wrong" as const,
    message: `Chưa đúng. Đáp án chuẩn: ${item.modelAnswer}`,
  };
}

function highlightNewWords(text: string, newWords: string[]) {
  if (newWords.length === 0) return text;
  const escaped = newWords.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"));
  const regex = new RegExp(`(${escaped.join("|")})`, "g");
  const parts = text.split(regex);
  return parts.map((part, idx) =>
    newWords.includes(part) ? (
      <mark
        key={idx}
        className="rounded bg-gold/25 px-1 font-bold text-ink underline decoration-gold decoration-2 underline-offset-4"
        title="Từ mới trong bài"
      >
        {part}
      </mark>
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

function scoreTranslationItem(answer: string, item: TranslationQuestion) {
  const clean = answer.replace(/\s+/g, "");
  let earned = 0;
  const details = item.checks.map((c) => {
    const matched = c.patterns.some((p) => clean.includes(p));
    if (matched) earned += c.points;
    return { label: c.label, points: c.points, matched };
  });
  return { earned, details };
}

function getRankLabel(total: number): { label: string; colorClass: string } {
  if (total >= 90) return { label: "Xuất sắc", colorClass: "text-success" };
  if (total >= 75) return { label: "Tốt", colorClass: "text-link" };
  if (total >= 60) return { label: "Đạt", colorClass: "text-gold" };
  return { label: "Cần ôn lại", colorClass: "text-danger" };
}

export function ReadingModule({ passage }: { passage: ReadingPassage }) {
  const [level, setLevel] = useState<ReadingLevel>(1);
  const [section, setSection] = useState<SectionTab>("passage");
  const [speechRate, setSpeechRate] = useState<number>(1);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});
  const [showFullTranslation, setShowFullTranslation] = useState(false);

  // Phần B state
  const [tfAnswers, setTfAnswers] = useState<Record<string, boolean>>({});
  const [mcAnswers, setMcAnswers] = useState<Record<string, string>>({});
  const [oeAnswers, setOeAnswers] = useState<Record<string, string>>({});
  const [oeSelfScores, setOeSelfScores] = useState<Record<string, number>>({});
  const [abuaAnswers, setAbuaAnswers] = useState<Record<string, string>>({});
  const [partBSubmitted, setPartBSubmitted] = useState(false);

  // Phần C state
  const [trAnswers, setTrAnswers] = useState<Record<string, string>>({});
  const [partCSubmitted, setPartCSubmitted] = useState(false);

  // Confirm reset dialog
  const [confirmReset, setConfirmReset] = useState<"partB" | "partC" | null>(null);

  const newWordStrings = useMemo(
    () => passage.newWords.map((w) => w.word),
    [passage.newWords],
  );

  const toggleReveal = (id: string) => {
    setRevealedIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const playWholePassage = () => {
    const fullText = passage.paragraphs.map((p) => p.hanzi).join(" ");
    const ok = speakChinese(fullText, speechRate);
    if (!ok) {
      toast.error("Trình duyệt không hỗ trợ phát âm tự động.");
    } else {
      toast.info("Đang đọc toàn bộ đoạn văn.");
    }
  };

  // Scoring calculations
  const tfScore = useMemo(
    () =>
      passage.trueFalse.reduce(
        (sum, q) => sum + (tfAnswers[q.id] === q.answer ? q.points : 0),
        0,
      ),
    [passage.trueFalse, tfAnswers],
  );
  const tfMax = useMemo(
    () => passage.trueFalse.reduce((sum, q) => sum + q.points, 0),
    [passage.trueFalse],
  );

  const mcScore = useMemo(
    () =>
      passage.multipleChoice.reduce(
        (sum, q) => sum + (mcAnswers[q.id] === q.answer ? q.points : 0),
        0,
      ),
    [passage.multipleChoice, mcAnswers],
  );
  const mcMax = useMemo(
    () => passage.multipleChoice.reduce((sum, q) => sum + q.points, 0),
    [passage.multipleChoice],
  );

  const oeMax = useMemo(
    () => passage.openEnded.reduce((sum, q) => sum + q.points, 0),
    [passage.openEnded],
  );
  const oeScore = useMemo(
    () =>
      passage.openEnded.reduce(
        (sum, q) => sum + Math.min(q.points, Math.max(0, oeSelfScores[q.id] ?? 0)),
        0,
      ),
    [passage.openEnded, oeSelfScores],
  );

  const abuaEvaluation = useMemo(
    () =>
      passage.transformABuA.map((item) => ({
        item,
        ...scoreTransformItem(abuaAnswers[item.id] ?? "", item),
      })),
    [passage.transformABuA, abuaAnswers],
  );
  const abuaMax = useMemo(
    () => passage.transformABuA.reduce((sum, q) => sum + q.points, 0),
    [passage.transformABuA],
  );
  const abuaScore = useMemo(
    () => abuaEvaluation.reduce((sum, r) => sum + r.earned, 0),
    [abuaEvaluation],
  );

  const trEvaluation = useMemo(() => {
    return passage.translations.map((item) => ({
      item,
      ...scoreTranslationItem(trAnswers[item.id] ?? "", item),
    }));
  }, [passage.translations, trAnswers]);

  const trScore = useMemo(
    () => trEvaluation.reduce((sum, r) => sum + r.earned, 0),
    [trEvaluation],
  );
  const trMax = useMemo(
    () => passage.translations.reduce((sum, q) => sum + q.points, 0),
    [passage.translations],
  );

  const totalScore =
    (partBSubmitted ? tfScore + mcScore + oeScore + abuaScore : 0) +
    (partCSubmitted ? trScore : 0);
  const rank = getRankLabel(totalScore);

  const handleSubmitPartB = () => {
    const tfCount = Object.keys(tfAnswers).length;
    const mcCount = Object.keys(mcAnswers).length;
    const totalAuto = passage.trueFalse.length + passage.multipleChoice.length;
    const doneAuto = tfCount + mcCount;
    if (doneAuto < totalAuto) {
      toast.error(
        `Bạn mới chọn ${doneAuto}/${totalAuto} câu Bài 1 và Bài 2. Hãy hoàn thành hết trước khi nộp bài.`,
      );
      return;
    }
    setPartBSubmitted(true);
    toast.success(
      `Đã nộp Phần B: Bài 1 (${tfScore}/${tfMax}đ), Bài 2 (${mcScore}/${mcMax}đ), Bài 4 (${abuaScore}/${abuaMax}đ).`,
    );
  };

  const handleSubmitPartC = () => {
    const filled = passage.translations.filter((t) => (trAnswers[t.id] ?? "").trim().length > 0).length;
    if (filled === 0) {
      toast.error("Hãy nhập ít nhất một câu dịch tiếng Trung trước khi chấm bài.");
      return;
    }
    setPartCSubmitted(true);
    toast.success(`Đã chấm Phần C: đạt ước tính ${trScore}/${trMax} điểm.`);
  };

  const handleCopyAiPrompt = async () => {
    const lines = passage.translations.map(
      (t) => `(${t.index}) ${(trAnswers[t.id] ?? "").trim() || "..."}`,
    );
    const rubricLines = passage.translations.map(
      (t) => `(${t.index}) ${t.modelAnswer} (${t.points}đ: ${t.criteria})`,
    );
    const prompt = [
      "Bạn là giáo viên tiếng Trung chấm bài. Hãy chấm bài dịch Việt -> Trung của mình theo thang điểm sau:",
      "",
      "ĐỀ:",
      ...passage.translations.map((t) => `(${t.index}) ${t.vietnamese}`),
      "",
      "ĐÁP ÁN CHUẨN & ĐIỂM:",
      ...rubricLines,
      "",
      "Chấp nhận chữ giản thể và các cách nói đúng nghĩa tương đương.",
      passage.aiPromptNote,
      "",
      "YÊU CẦU: Chấm từng câu, ghi rõ ý nào đúng/sai, cho điểm từng câu, tổng điểm /40, sửa lỗi sai và giải thích ngắn bằng tiếng Việt, cuối cùng cho 1 lời khuyên ôn tập.",
      "",
      "BÀI LÀM CỦA MÌNH:",
      ...lines,
    ].join("\n");

    try {
      await navigator.clipboard.writeText(prompt);
      toast.success("Đã sao chép bài làm kèm mẫu prompt chấm bài.");
    } catch {
      toast.error("Không thể sao chép tự động. Vui lòng thử lại trên trình duyệt hỗ trợ Clipboard.");
    }
  };

  return (
    <div className="tab-enter space-y-4">
      {/* Header + Controls */}
      <div className="rounded-lg border border-line bg-soft p-3.5 sm:p-4">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded bg-gold px-2 py-0.5 text-xs font-bold text-white">
                TOCFL {passage.level}
              </span>
              <span className="text-xs font-semibold text-muted">
                {passage.courseTitle} · {passage.duration} · Thang {passage.maxScore} điểm
              </span>
            </div>
            <h2 className="mt-1 font-serif-tc text-xl font-bold text-ink sm:text-2xl">
              {passage.title}
            </h2>
            <p className="text-sm text-subtle">{passage.subtitle}</p>
            <p className="mt-1 text-xs text-muted">
              Nhân vật: {passage.characters.join(" · ")}
            </p>
          </div>

          {/* Reading Level + Speech Speed */}
          <div className="flex flex-col gap-2 sm:items-end">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-bold uppercase text-muted">Cấp độ đọc:</span>
              <div
                role="radiogroup"
                aria-label="Chọn cấp độ luyện đọc"
                className="inline-flex rounded-md border border-line bg-surface p-0.5"
              >
                {(
                  [
                    [1, "Cấp 1: Đầy đủ"],
                    [2, "Cấp 2: Ẩn dịch"],
                    [3, "Cấp 3: Thuần Hán"],
                  ] as [ReadingLevel, string][]
                ).map(([lv, label]) => (
                  <button
                    key={lv}
                    type="button"
                    role="radio"
                    aria-checked={level === lv}
                    onClick={() => {
                      setLevel(lv);
                      setRevealedIds({});
                    }}
                    className={`cursor-pointer rounded px-2.5 py-1 text-xs font-semibold transition sm:text-sm ${
                      level === lv ? "bg-brand text-white" : "text-subtle hover:text-ink"
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 text-xs">
              <Volume2 className="h-4 w-4 text-link" />
              <span className="font-semibold text-muted">Tốc độ đọc:</span>
              <button
                type="button"
                onClick={() => setSpeechRate(0.75)}
                aria-pressed={speechRate === 0.75}
                className={`cursor-pointer rounded px-2 py-0.5 font-semibold transition ${
                  speechRate === 0.75
                    ? "bg-link text-white"
                    : "border border-line bg-surface text-subtle"
                }`}
              >
                Chậm (0.75x)
              </button>
              <button
                type="button"
                onClick={() => setSpeechRate(1)}
                aria-pressed={speechRate === 1}
                className={`cursor-pointer rounded px-2 py-0.5 font-semibold transition ${
                  speechRate === 1
                    ? "bg-link text-white"
                    : "border border-line bg-surface text-subtle"
                }`}
              >
                Chuẩn (1x)
              </button>
            </div>
          </div>
        </div>

        {/* Section tabs */}
        <div className="mt-3 flex flex-wrap gap-2 border-t border-line pt-3">
          {(
            [
              ["passage", "Phần A · Đọc đoạn văn", BookOpen],
              ["comprehension", "Phần B · Đọc hiểu (60đ)", ClipboardCheck],
              ["translation", "Phần C · Dịch Việt → Trung (40đ)", Languages],
            ] as [SectionTab, string, React.ComponentType<{ className?: string }>][]
          ).map(([key, label, Icon]) => (
            <button
              key={key}
              type="button"
              onClick={() => setSection(key)}
              aria-pressed={section === key}
              className={`inline-flex cursor-pointer items-center gap-1.5 rounded-md px-3 py-1.5 text-sm font-semibold transition active:scale-95 ${
                section === key
                  ? "bg-exam text-white"
                  : "border border-sand bg-paper text-slate-exam hover:bg-cream"
              }`}
            >
              <Icon className="h-4 w-4" />
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* PHẦN A · ĐỌC ĐOẠN VĂN */}
      {section === "passage" && (
        <div className="space-y-4">
          {/* Objectives */}
          <div className="rounded-lg border border-line bg-surface p-4">
            <h3 className="flex items-center gap-2 text-base font-bold text-ink">
              <Target className="h-4 w-4 text-brand" />
              Mục tiêu bài đọc
            </h3>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-subtle">
              {passage.objectives.map((obj, idx) => (
                <li key={idx}>{obj}</li>
              ))}
            </ul>
          </div>

          {/* Passage text card */}
          <div className="rounded-lg border border-sand bg-paper p-4 sm:p-5">
            <div className="flex flex-col gap-3 border-b border-sand-light pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif-tc text-[21px] font-bold text-exam sm:text-[26px]">
                  Phần A · Đọc đoạn văn
                </h3>
                <p className="text-xs text-slate-exam sm:text-sm">
                  {level === 1 && "Cấp độ 1: Hiển thị đầy đủ chữ Hán, Pinyin và nghĩa tiếng Việt. Từ tô vàng là từ mới."}
                  {level === 2 && "Cấp độ 2: Ẩn nghĩa tiếng Việt — bấm vào từng đoạn để xem dịch."}
                  {level === 3 && "Cấp độ 3: Thuần chữ Hán Phồn thể — bấm vào từng đoạn để xem Pinyin và nghĩa."}
                </p>
              </div>
              <button
                type="button"
                onClick={playWholePassage}
                className="inline-flex shrink-0 cursor-pointer items-center gap-1.5 rounded-md bg-exam px-3.5 py-2 text-xs font-semibold text-white transition hover:opacity-90 active:scale-95 sm:text-sm"
              >
                <Play className="h-4 w-4" />
                Nghe toàn bộ đoạn văn
              </button>
            </div>

            <div className="mt-4 space-y-3">
              {passage.paragraphs.map((p, idx) => {
                const revealed = Boolean(revealedIds[p.id]);
                const showPinyin = level <= 2 || revealed;
                const showViet = level === 1 || revealed;

                return (
                  <div
                    key={p.id}
                    onClick={() => level > 1 && toggleReveal(p.id)}
                    className={`rounded-lg border border-sand-light bg-cream p-3.5 transition sm:p-4 ${
                      level > 1 ? "cursor-pointer hover:border-sand" : ""
                    }`}
                  >
                    <div className="flex items-start justify-between gap-3">
                      <div className="flex-1">
                        <div className="flex items-start gap-2.5">
                          <span className="mt-1 shrink-0 rounded bg-exam/10 px-2 py-0.5 text-xs font-bold text-exam">
                            Đoạn {idx + 1}
                          </span>
                          <p
                            lang="zh-Hant"
                            className="font-serif-tc text-xl font-bold leading-relaxed text-ink sm:text-2xl"
                          >
                            {highlightNewWords(p.hanzi, newWordStrings)}
                          </p>
                        </div>

                        {showPinyin && (
                          <p className="mt-2 text-sm font-medium text-link sm:text-base">
                            {p.pinyin}
                          </p>
                        )}

                        {showViet ? (
                          <p className="mt-1 text-sm leading-relaxed text-subtle sm:text-base">
                            {p.vietnamese}
                          </p>
                        ) : (
                          <p className="mt-2 inline-flex items-center gap-1 text-xs italic text-faint">
                            <Eye className="h-3.5 w-3.5" />
                            Bấm vào đoạn để xem {level === 3 ? "Pinyin và nghĩa tiếng Việt" : "bản dịch tiếng Việt"}
                          </p>
                        )}
                      </div>

                      <SpeakButton
                        text={p.hanzi}
                        rate={speechRate}
                        label={`Nghe đoạn ${idx + 1}`}
                        size="sm"
                      />
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Full translation toggle for quick review */}
            <div className="mt-4 border-t border-sand-light pt-3">
              <button
                type="button"
                onClick={() => setShowFullTranslation((v) => !v)}
                aria-expanded={showFullTranslation}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-sand bg-cream px-3 py-1.5 text-xs font-semibold text-slate-exam transition hover:bg-surface active:scale-95 sm:text-sm"
              >
                <Eye className="h-4 w-4" />
                {showFullTranslation ? "Ẩn bản dịch liền mạch" : "Xem bản dịch liền mạch (tham khảo)"}
              </button>
              {showFullTranslation && (
                <p className="mt-2.5 rounded-md border border-sand-light bg-cream p-3.5 text-sm leading-relaxed text-ink">
                  {passage.paragraphs.map((p) => p.vietnamese).join(" ")}
                </p>
              )}
            </div>
          </div>

          {/* New Words & Grammar Tip */}
          <div className="rounded-lg border border-line bg-surface p-4 sm:p-5">
            <h3 className="text-lg font-bold text-ink sm:text-xl">
              Từ mới trong bài ({passage.newWords.length} từ)
            </h3>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              {passage.newWords.map((w) => (
                <div
                  key={w.word}
                  className="rounded-lg border border-line bg-soft p-3.5"
                >
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <div className="flex flex-wrap items-baseline gap-2">
                        <span lang="zh-Hant" className="text-2xl font-bold text-ink">
                          {w.word}
                        </span>
                        <span className="text-base font-semibold text-link">{w.pinyin}</span>
                        <span className="rounded bg-soft-strong px-2 py-0.5 text-xs font-semibold text-muted">
                          {w.partOfSpeech}
                        </span>
                      </div>
                      <p className="mt-1 text-sm font-medium text-subtle">{w.meaning}</p>
                    </div>
                    <SpeakButton text={w.word} rate={speechRate} size="sm" />
                  </div>
                  <div className="block-example mt-2.5 rounded px-2.5 py-1.5 text-xs text-ink sm:text-sm">
                    <span className="font-bold text-link">Ví dụ: </span>
                    {w.example}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-4 rounded-md border-l-[5px] border-brand bg-soft p-3.5">
              <p className="flex items-center gap-1.5 text-sm font-bold text-brand">
                <Lightbulb className="h-4 w-4 shrink-0" />
                {passage.grammarTip.title}
              </p>
              <p className="mt-1 text-sm text-ink">{passage.grammarTip.detail}</p>
              <div className="mt-2 flex flex-wrap gap-3 text-sm">
                <span className="inline-flex items-center gap-1 font-semibold text-success">
                  <Check className="h-4 w-4" />
                  Đúng: <span lang="zh-Hant">{passage.grammarTip.correctExample}</span>
                </span>
                <span className="inline-flex items-center gap-1 font-semibold text-danger">
                  <X className="h-4 w-4" />
                  Sai: <span lang="zh-Hant">{passage.grammarTip.wrongExample}</span>
                </span>
              </div>
            </div>

            <p className="mt-3 text-xs italic text-muted">{passage.footerNote}</p>
          </div>
        </div>
      )}

      {/* PHẦN B · CÂU HỎI ĐỌC HIỂU (60 ĐIỂM) */}
      {section === "comprehension" && (
        <div className="space-y-4">
          <div className="rounded-lg border border-sand bg-paper p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-sand-light pb-3">
              <div>
                <h3 className="font-serif-tc text-[21px] font-bold text-exam sm:text-[26px]">
                  Phần B · Câu hỏi đọc hiểu (60 điểm)
                </h3>
                <p className="text-xs text-slate-exam sm:text-sm">
                  {partBSubmitted
                    ? `Bài 1: ${tfScore}/${tfMax}đ · Bài 2: ${mcScore}/${mcMax}đ · Bài 3 (tự chấm): ${oeScore}/${oeMax}đ · Bài 4: ${abuaScore}/${abuaMax}đ`
                    : "Hoàn thành Bài 1 (Đúng/Sai), Bài 2 (Trắc nghiệm), Bài 3 (Tự luận) và Bài 4 (A不A) rồi bấm Nộp bài."}
                </p>
              </div>
              <div className="flex gap-2">
                {partBSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset("partB")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Làm lại
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitPartB}
                    className="cursor-pointer rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
                  >
                    Nộp bài Phần B
                  </button>
                )}
              </div>
            </div>

            {/* Bài 1: Đúng hay Sai */}
            <div className="mt-4">
              <h4 className="text-base font-bold text-ink sm:text-lg">
                Bài 1 · Đúng hay Sai? ({passage.trueFalse.length} câu × {passage.trueFalse[0]?.points ?? 3} điểm = {tfMax} điểm)
              </h4>
              <div className="mt-2.5 space-y-2.5">
                {passage.trueFalse.map((q, idx) => {
                  const picked = tfAnswers[q.id];
                  const isCorrect = picked === q.answer;
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-sand-light bg-cream p-3.5"
                    >
                      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
                        <div className="flex items-center gap-2">
                          <span className="rounded bg-exam px-2 py-0.5 text-xs font-bold text-white">
                            {idx + 1}
                          </span>
                          <span lang="zh-Hant" className="font-serif-tc text-lg font-bold text-ink">
                            {q.statement}
                          </span>
                          <SpeakButton text={q.statement} rate={speechRate} size="sm" />
                        </div>

                        <div className="flex shrink-0 gap-2">
                          {[
                            { val: true, label: "Đúng" },
                            { val: false, label: "Sai" },
                          ].map(({ val, label }) => {
                            const selected = picked === val;
                            let cls =
                              "border-sand-light bg-surface text-ink hover:border-sand";
                            if (partBSubmitted) {
                              if (val === q.answer) {
                                cls = "border-success bg-success/15 text-success font-bold";
                              } else if (selected && val !== q.answer) {
                                cls = "border-danger bg-danger/15 text-danger";
                              }
                            } else if (selected) {
                              cls = "border-brand bg-brand text-white font-bold";
                            }
                            return (
                              <button
                                key={label}
                                type="button"
                                disabled={partBSubmitted}
                                onClick={() =>
                                  setTfAnswers((prev) => ({ ...prev, [q.id]: val }))
                                }
                                className={`cursor-pointer rounded-md border px-3.5 py-1.5 text-sm font-semibold transition active:scale-95 disabled:cursor-default ${cls}`}
                              >
                                {label}
                              </button>
                            );
                          })}
                        </div>
                      </div>

                      {partBSubmitted && (
                        <div
                          className={`mt-2.5 flex items-start gap-2 rounded-md px-3 py-2 text-xs sm:text-sm ${
                            isCorrect
                              ? "bg-success/10 text-success"
                              : "bg-danger/10 text-danger"
                          }`}
                        >
                          {isCorrect ? (
                            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                          ) : (
                            <XCircle className="mt-0.5 h-4 w-4 shrink-0" />
                          )}
                          <div>
                            <strong>
                              {isCorrect ? `+${q.points} điểm.` : "0 điểm."}
                            </strong>{" "}
                            <span className="text-ink">{q.explanation}</span>
                          </div>
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bài 2: Trắc nghiệm */}
            <div className="mt-6">
              <h4 className="text-base font-bold text-ink sm:text-lg">
                Bài 2 · Chọn đáp án đúng (4 câu × 5 điểm = {mcMax} điểm)
              </h4>
              <div className="mt-2.5 space-y-3">
                {passage.multipleChoice.map((q, idx) => {
                  const picked = mcAnswers[q.id];
                  const isCorrect = picked === q.answer;
                  return (
                    <div
                      key={q.id}
                      className="rounded-lg border border-sand-light bg-cream p-3.5 sm:p-4"
                    >
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-exam px-2 py-0.5 text-xs font-bold text-white">
                          Câu {idx + 1}
                        </span>
                        <span lang="zh-Hant" className="font-serif-tc text-lg font-bold text-ink">
                          {q.question}
                        </span>
                      </div>

                      <div className="mt-2.5 grid gap-2 sm:grid-cols-3">
                        {q.options.map((opt) => {
                          const selected = picked === opt.key;
                          let cls =
                            "border-sand-light bg-surface text-ink hover:border-sand";
                          if (partBSubmitted) {
                            if (opt.key === q.answer) {
                              cls = "border-success bg-success/15 text-success font-bold";
                            } else if (selected && opt.key !== q.answer) {
                              cls = "border-danger bg-danger/15 text-danger";
                            }
                          } else if (selected) {
                            cls = "border-brand bg-brand/10 text-brand font-bold";
                          }
                          return (
                            <button
                              key={opt.key}
                              type="button"
                              disabled={partBSubmitted}
                              onClick={() =>
                                setMcAnswers((prev) => ({ ...prev, [q.id]: opt.key }))
                              }
                              className={`cursor-pointer rounded-md border px-3 py-2 text-left text-sm transition active:scale-[0.99] disabled:cursor-default ${cls}`}
                            >
                              <span className="font-bold">{opt.key}.</span>{" "}
                              <span lang="zh-Hant">{opt.label}</span>
                            </button>
                          );
                        })}
                      </div>

                      {partBSubmitted && (
                        <p
                          className={`mt-2 text-xs font-semibold sm:text-sm ${
                            isCorrect ? "text-success" : "text-danger"
                          }`}
                        >
                          {isCorrect
                            ? `Chính xác (+${q.points} điểm).`
                            : `Chưa đúng. Đáp án đúng là ${q.answer}.`}
                        </p>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Bài 3: Trả lời bằng câu hoàn chỉnh */}
            <div className="mt-6">
              <h4 className="text-base font-bold text-ink sm:text-lg">
                Bài 3 · Trả lời bằng câu hoàn chỉnh tiếng Trung (3 câu = {oeMax} điểm)
              </h4>
              <div className="mt-2.5 space-y-3">
                {passage.openEnded.map((q, idx) => (
                  <div
                    key={q.id}
                    className="rounded-lg border border-sand-light bg-cream p-3.5 sm:p-4"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex items-center gap-2">
                        <span className="rounded bg-exam px-2 py-0.5 text-xs font-bold text-white">
                          Câu {idx + 1} ({q.points}đ)
                        </span>
                        <span lang="zh-Hant" className="font-serif-tc text-lg font-bold text-ink">
                          {q.question}
                        </span>
                      </div>
                      <SpeakButton text={q.question} rate={speechRate} size="sm" />
                    </div>
                    {q.note && (
                      <p className="mt-1 text-xs text-muted">{q.note}</p>
                    )}

                    <textarea
                      rows={2}
                      value={oeAnswers[q.id] ?? ""}
                      onChange={(e) =>
                        setOeAnswers((prev) => ({ ...prev, [q.id]: e.target.value }))
                      }
                      placeholder="Nhập câu trả lời tiếng Trung của bạn tại đây..."
                      className="mt-2.5 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-base"
                    />

                    {partBSubmitted && (
                      <div className="mt-3 space-y-2 rounded-md border border-line bg-surface p-3 text-xs sm:text-sm">
                        <p>
                          <strong className="text-success">Đáp án mẫu:</strong>{" "}
                          <span lang="zh-Hant" className="font-semibold text-ink">
                            {q.sampleAnswer}
                          </span>
                        </p>
                        <p className="text-subtle">
                          <strong>Cách chấm:</strong> {q.rubric}
                        </p>
                        <div className="flex flex-wrap items-center gap-2 pt-1">
                          <label
                            htmlFor={`self-score-${q.id}`}
                            className="font-semibold text-ink"
                          >
                            Tự chấm điểm (0–{q.points}đ):
                          </label>
                          <input
                            id={`self-score-${q.id}`}
                            type="number"
                            min={0}
                            max={q.points}
                            value={oeSelfScores[q.id] ?? 0}
                            onChange={(e) =>
                              setOeSelfScores((prev) => ({
                                ...prev,
                                [q.id]: Math.min(q.points, Math.max(0, Number(e.target.value) || 0)),
                              }))
                            }
                            className="w-20 rounded-md border border-line-strong bg-soft px-2.5 py-1 text-center font-bold text-ink outline-none focus:border-brand"
                          />
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
            {/* Bài 4: Luyện cấu trúc câu trọng tâm */}
            {passage.transformABuA.length > 0 && (
              <div className="mt-6">
                <h4 className="text-base font-bold text-ink sm:text-lg">
                  {passage.transformTitle ?? "Bài 4 · Đổi câu trần thuật thành câu hỏi dạng A不A"} ({passage.transformABuA.length} câu × {passage.transformABuA[0]?.points ?? 5} điểm = {abuaMax} điểm)
                </h4>
                <div className="mt-2.5 space-y-3">
                  {abuaEvaluation.map(({ item, earned, status, message }, idx) => (
                    <div
                      key={item.id}
                      className="rounded-lg border border-sand-light bg-cream p-3.5 sm:p-4"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded bg-exam px-2 py-0.5 text-xs font-bold text-white">
                            Câu {idx + 1} ({item.points}đ)
                          </span>
                          <span lang="zh-Hant" className="font-serif-tc text-lg font-bold text-ink">
                            {item.statement}
                          </span>
                          {passage.level !== "A2" &&
                            /[\u4e00-\u9fff]/.test(item.statement) &&
                            !/[a-zA-ZÀ-ỹ]/.test(item.statement) && (
                              <SpeakButton text={item.statement} rate={speechRate} size="sm" />
                            )}
                        </div>
                        {partBSubmitted && (
                          <span
                            className={`text-sm font-bold ${
                              status === "full"
                                ? "text-success"
                                : status === "partial"
                                  ? "text-gold"
                                  : "text-danger"
                            }`}
                          >
                            {earned}/{item.points} điểm
                          </span>
                        )}
                      </div>

                      <div className="mt-2.5 flex flex-wrap items-center gap-2">
                        <span lang="zh-Hant" className="font-serif-tc text-lg font-bold text-ink">
                          → {item.prefix}
                        </span>
                        <input
                          type="text"
                          value={abuaAnswers[item.id] ?? ""}
                          disabled={partBSubmitted}
                          onChange={(e) =>
                            setAbuaAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                          }
                          placeholder="Nhập phần câu trả lời tiếng Trung..."
                          className="min-w-[200px] flex-1 rounded-md border border-line-strong bg-surface px-3 py-1.5 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 disabled:opacity-80 sm:text-base"
                        />
                        <span className="font-serif-tc text-lg font-bold text-ink">
                          {item.modelAnswer.endsWith("？") ? "？" : "。"}
                        </span>
                      </div>

                      {partBSubmitted && (
                        <div
                          className={`mt-2.5 space-y-1 rounded-md px-3 py-2 text-xs sm:text-sm ${
                            status === "full"
                              ? "bg-success/10 text-success"
                              : status === "partial"
                                ? "bg-gold/15 text-ink"
                                : "bg-danger/10 text-danger"
                          }`}
                        >
                          <p className="font-semibold">{message}</p>
                          <p className="text-ink">
                            <strong>Đáp án chuẩn:</strong>{" "}
                            <span lang="zh-Hant" className="font-serif-tc font-bold">
                              {item.modelAnswer}
                            </span>
                          </p>
                          <p className="text-subtle">{item.note}</p>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {/* PHẦN C · DỊCH VIỆT -> TRUNG (40 ĐIỂM) */}
      {section === "translation" && (
        <div className="space-y-4">
          <div className="rounded-lg border border-sand bg-paper p-4 sm:p-5">
            <div className="flex flex-col gap-3 border-b border-sand-light pb-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <h3 className="font-serif-tc text-[21px] font-bold text-exam sm:text-[26px]">
                  Phần C · Dịch Việt → Trung ({trMax} điểm)
                </h3>
                <p className="text-xs text-slate-exam sm:text-sm">
                  Dịch 6 câu sau sang tiếng Trung (chữ phồn thể hoặc giản thể đều được). Tên người giữ nguyên: 明華, 月美, 開文.
                </p>
              </div>
              <div className="flex flex-wrap gap-2">
                <button
                  type="button"
                  onClick={handleCopyAiPrompt}
                  className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-sand bg-cream px-3 py-2 text-xs font-semibold text-ink transition hover:bg-surface active:scale-95 sm:text-sm"
                >
                  <Copy className="h-4 w-4 text-link" />
                  Sao chép kèm Prompt chấm AI
                </button>
                {partCSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setConfirmReset("partC")}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 sm:text-sm"
                  >
                    <RotateCcw className="h-4 w-4" />
                    Làm lại
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleSubmitPartC}
                    className="cursor-pointer rounded-md bg-brand px-4 py-2 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 sm:text-sm"
                  >
                    Chấm bài dịch
                  </button>
                )}
              </div>
            </div>

            <div className="mt-4 space-y-3">
              {trEvaluation.map(({ item, earned, details }) => (
                <div
                  key={item.id}
                  className="rounded-lg border border-sand-light bg-cream p-3.5 sm:p-4"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-2">
                      <span className="rounded bg-exam px-2 py-0.5 text-xs font-bold text-white">
                        ({item.index}) · {item.points}đ
                      </span>
                      <p className="text-sm font-bold text-ink sm:text-base">
                        {item.vietnamese}
                      </p>
                    </div>
                    {partCSubmitted && (
                      <span
                        className={`text-sm font-bold ${
                          earned === item.points
                            ? "text-success"
                            : earned > 0
                              ? "text-gold"
                              : "text-danger"
                        }`}
                      >
                        {earned}/{item.points} điểm
                      </span>
                    )}
                  </div>

                  <input
                    type="text"
                    value={trAnswers[item.id] ?? ""}
                    onChange={(e) =>
                      setTrAnswers((prev) => ({ ...prev, [item.id]: e.target.value }))
                    }
                    placeholder={`Nhập câu dịch (${item.index}) bằng chữ Hán...`}
                    className="mt-2.5 w-full rounded-md border border-line-strong bg-surface px-3 py-2 text-sm text-ink outline-none focus:border-brand focus:ring-2 focus:ring-brand/20 sm:text-base"
                  />

                  {partCSubmitted && (
                    <div className="mt-3 space-y-2 rounded-md border border-line bg-surface p-3 text-xs sm:text-sm">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p>
                            <strong className="text-success">Đáp án chuẩn:</strong>{" "}
                            <span lang="zh-Hant" className="font-serif-tc text-base font-bold text-ink">
                              {item.modelAnswer}
                            </span>
                          </p>
                          <p className="text-link">{item.pinyin}</p>
                        </div>
                        <SpeakButton text={item.modelAnswer} rate={speechRate} size="sm" />
                      </div>
                      <div className="flex flex-wrap gap-1.5 pt-1">
                        {details.map((d, i) => (
                          <span
                            key={i}
                            className={`inline-flex items-center gap-1 rounded px-2 py-0.5 text-xs font-semibold ${
                              d.matched
                                ? "bg-success/15 text-success"
                                : "bg-danger/10 text-danger"
                            }`}
                          >
                            {d.matched ? <Check className="h-3.5 w-3.5" /> : <X className="h-3.5 w-3.5" />}
                            {d.label} ({d.points}đ)
                          </span>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>

          {/* Accepted alternatives + Common Vietnamese learner mistakes (shown after submitting Part C) */}
          {partCSubmitted && (
            <div className="space-y-4">
              <div className="rounded-lg border border-line bg-surface p-4 sm:p-5">
                <h4 className="text-base font-bold text-ink sm:text-lg">
                  Các đáp án thay thế được chấp nhận
                </h4>
                <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-subtle">
                  {passage.acceptedAlternatives.map((alt, idx) => (
                    <li key={idx}>{alt}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-lg border border-line bg-surface p-4 sm:p-5">
                <h4 className="flex items-center gap-2 text-base font-bold text-danger sm:text-lg">
                  <AlertTriangle className="h-5 w-5" />
                  Lỗi thường gặp của người Việt
                </h4>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full border-collapse text-left text-sm">
                    <thead>
                      <tr className="border-b border-line bg-soft text-xs uppercase text-muted">
                        <th className="px-3 py-2">Lỗi sai</th>
                        <th className="px-3 py-2">Giải thích</th>
                        <th className="px-3 py-2">Cách sửa đúng</th>
                      </tr>
                    </thead>
                    <tbody>
                      {passage.commonMistakes.map((m, idx) => (
                        <tr key={idx} className="border-b border-dashed border-line last:border-0">
                          <td lang="zh-Hant" className="px-3 py-2 font-semibold text-danger">
                            {m.wrong}
                          </td>
                          <td className="px-3 py-2 text-subtle">{m.explanation}</td>
                          <td lang="zh-Hant" className="px-3 py-2 font-semibold text-success">
                            {m.correct}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* Bảng tổng kết điểm (hiện khi đã nộp ít nhất Phần B hoặc Phần C) */}
      {(partBSubmitted || partCSubmitted) && (
        <div className="rounded-lg border border-line bg-surface p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="flex items-center gap-2 text-lg font-bold text-ink">
              <Award className="h-5 w-5 text-gold" />
              Bảng tổng kết điểm
            </h3>
            <span className={`text-base font-bold ${rank.colorClass}`}>
              {totalScore}/{passage.maxScore} điểm — {rank.label}
            </span>
          </div>

          <div className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-5">
            <div className="rounded-md border border-line bg-soft p-3 text-center">
              <p className="text-xs font-semibold text-muted">B · Bài 1 (Đúng/Sai)</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {partBSubmitted ? `${tfScore}/${tfMax}` : "Chưa nộp"}
              </p>
            </div>
            <div className="rounded-md border border-line bg-soft p-3 text-center">
              <p className="text-xs font-semibold text-muted">B · Bài 2 (Trắc nghiệm)</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {partBSubmitted ? `${mcScore}/${mcMax}` : "Chưa nộp"}
              </p>
            </div>
            <div className="rounded-md border border-line bg-soft p-3 text-center">
              <p className="text-xs font-semibold text-muted">B · Bài 3 (Tự luận)</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {partBSubmitted ? `${oeScore}/${oeMax}` : "Chưa nộp"}
              </p>
            </div>
            <div className="rounded-md border border-line bg-soft p-3 text-center">
              <p className="text-xs font-semibold text-muted">B · Bài 4 (A不A)</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {partBSubmitted ? `${abuaScore}/${abuaMax}` : "Chưa nộp"}
              </p>
            </div>
            <div className="rounded-md border border-line bg-soft p-3 text-center">
              <p className="text-xs font-semibold text-muted">Phần C (Dịch Việt→Trung)</p>
              <p className="mt-1 text-lg font-bold text-ink">
                {partCSubmitted ? `${trScore}/${trMax}` : "Chưa nộp"}
              </p>
            </div>
          </div>

          <p className="mt-2.5 text-xs text-muted">
            Xếp loại: 90–100 Xuất sắc · 75–89 Tốt · 60–74 Đạt · Dưới 60 Cần ôn lại.
          </p>
        </div>
      )}

      <ConfirmDialog
        open={confirmReset !== null}
        title="Làm lại phần bài tập này?"
        message="Toàn bộ đáp án bạn đã chọn và nhập ở phần này sẽ bị xóa để làm lại từ đầu."
        confirmLabel="Làm lại"
        cancelLabel="Ở lại xem bài"
        onCancel={() => setConfirmReset(null)}
        onConfirm={() => {
          if (confirmReset === "partB") {
            setTfAnswers({});
            setMcAnswers({});
            setOeAnswers({});
            setOeSelfScores({});
            setAbuaAnswers({});
            setPartBSubmitted(false);
            toast.info("Đã đặt lại Phần B.");
          } else if (confirmReset === "partC") {
            setTrAnswers({});
            setPartCSubmitted(false);
            toast.info("Đã đặt lại Phần C.");
          }
          setConfirmReset(null);
        }}
      />
    </div>
  );
}
