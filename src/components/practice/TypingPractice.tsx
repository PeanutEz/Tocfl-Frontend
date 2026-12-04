"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import {
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  EyeOff,
  Keyboard,
  Lightbulb,
  Loader2,
  RotateCcw,
  Shuffle,
  SkipForward,
  Trophy,
  Volume2,
  VolumeX,
} from "lucide-react";
import { toast } from "sonner";
import type { LessonData } from "@/lib/practice/lessonParser";
import { RADICALS_214 } from "@/data/practice/radicals214";
import {
  checkPinyinMatch,
  compactPinyin,
  getExpectedInput,
  type ToneMode,
} from "@/lib/practice/pinyin";
import { EmptyNote, SpeakButton, speakChinese } from "@/components/practice/ui";
import TypingNav, { type TypingNavStatus } from "@/components/practice/TypingNav";
import type { TocflLevel } from "@/components/practice/LevelFilter";
import { loadVocab, type VocabWord } from "@/lib/practice/vocab";

interface TypingEntry {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  tip?: string;
  example?: string;
  tag: string;
}

type SourceKey = "lesson1-all" | "lesson1-p1" | "lesson1-p2" | "lesson1-dialogue" | "radicals" | "vocab";
type Level = TocflLevel;

const VOCAB_GROUP = 40;
function vocabDeck(words: VocabWord[], level: Level, group: number): TypingEntry[] {
  return words.slice(group * VOCAB_GROUP, (group + 1) * VOCAB_GROUP).map((v) => ({
    id: v.id,
    hanzi: v.w,
    pinyin: v.py,
    meaning: v.vn,
    tip: v.tip || (v.hv ? `Hán Việt: ${v.hv}` : undefined),
    example: v.ex,
    tag: `Từ vựng TOCFL ${level} · Nhóm ${group + 1}`,
  }));
}
type PracticeMode = "plain" | "numbered" | "hanzi";

function buildPool(lesson: LessonData, source: SourceKey): TypingEntry[] {
  if (source === "lesson1-p1") {
    return lesson.vocabPart1.map((v) => ({
      id: v.id,
      hanzi: v.hanzi.split("/")[0].trim(),
      pinyin: v.pinyin,
      meaning: v.meaning,
      tip: v.radicalTip,
      example: v.example,
      tag: "Bài 1 - Phần 1",
    }));
  }
  if (source === "lesson1-p2") {
    return lesson.vocabPart2.map((v) => ({
      id: v.id,
      hanzi: v.hanzi.split("/")[0].trim(),
      pinyin: v.pinyin,
      meaning: v.meaning,
      tip: v.radicalTip,
      example: v.example,
      tag: "Bài 1 - Phần 2",
    }));
  }
  if (source === "lesson1-dialogue") {
    return [...lesson.dialogue1.lines, ...lesson.dialogue2.lines].map((d) => ({
      id: d.id,
      hanzi: d.hanzi,
      pinyin: d.pinyin,
      meaning: d.vietnamese,
      tip: `Nhân vật: ${d.speaker}`,
      tag: "Hội thoại Bài 1",
    }));
  }
  if (source === "radicals") {
    return RADICALS_214.slice(0, 40).map((r) => ({
      id: `rad-${r.id}`,
      hanzi: r.radical,
      pinyin: r.pinyin,
      meaning: `${r.sinoVietnamese} — ${r.meaning}`,
      tip: r.mnemonic,
      example: r.examples.join(", "),
      tag: `Bộ thủ #${r.id} (${r.strokes} nét)`,
    }));
  }
  return lesson.allVocab.map((v) => ({
    id: v.id,
    hanzi: v.hanzi.split("/")[0].trim(),
    pinyin: v.pinyin,
    meaning: v.meaning,
    tip: v.radicalTip,
    example: v.example,
    tag: `Bài 1 - Phần ${v.part}`,
  }));
}

/** Vạch chia giữa các nhóm trên thanh cài đặt (ẩn khi xuống dòng trên màn hình nhỏ). */
function BarDivider() {
  return <span aria-hidden className="hidden h-6 w-px bg-line-strong sm:block" />;
}

/** Nhóm nút chọn một (segmented control) cỡ gọn: nút đang chọn nền đỏ. `title` là tên đầy đủ khi nhãn được rút gọn,
 *  `caption` là dòng chú thích nhỏ bên dưới nhãn (nút hai dòng). */
function Segmented({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: { key: string; label: React.ReactNode; title?: string; caption?: string }[];
  onChange: (key: string) => void;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="inline-flex shrink-0 gap-0.5 rounded-md border border-line bg-surface p-0.5">
      {options.map((o) => {
        const active = o.key === value;
        return (
          <button
            key={o.key}
            type="button"
            role="radio"
            aria-checked={active}
            aria-label={o.title}
            title={o.title}
            onClick={() => onChange(o.key)}
            className={`inline-flex cursor-pointer rounded px-2.5 text-sm font-semibold transition active:scale-95 ${
              o.caption ? "flex-col items-center justify-center py-1 leading-tight" : "h-8 items-center"
            } ${active ? "bg-brand text-white" : "text-subtle hover:bg-soft hover:text-ink"}`}
          >
            {o.label}
            {o.caption && (
              <span aria-hidden className={`text-[11px] font-medium ${active ? "text-white/80" : "text-muted"}`}>
                {o.caption}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

export function TypingPractice({ lesson }: { lesson: LessonData }) {
  const [source, setSource] = useState<SourceKey>("lesson1-all");
  const [level, setLevel] = useState<Level>("A1");
  const [vocab, setVocab] = useState<VocabWord[] | null>(null);
  const [vocabGroup, setVocabGroup] = useState(0);
  const [vocabLoading, setVocabLoading] = useState(false);
  const [mode, setMode] = useState<PracticeMode>("plain");
  const [showPinyin, setShowPinyin] = useState(true);
  const [autoSpeak, setAutoSpeak] = useState(true);

  const [deck, setDeck] = useState<TypingEntry[]>(() => buildPool(lesson, "lesson1-all"));
  const [index, setIndex] = useState(0);
  const [input, setInput] = useState("");
  const [imeQuery, setImeQuery] = useState("");
  const [correctCount, setCorrectCount] = useState(0);
  const [attemptCount, setAttemptCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [bestStreak, setBestStreak] = useState(0);
  const [missedIds, setMissedIds] = useState<string[]>([]);
  // Các mục đã gõ đúng trong lượt này (để tô trong danh sách bên cạnh)
  const [doneIds, setDoneIds] = useState<string[]>([]);
  const [startedAt, setStartedAt] = useState<number | null>(null);
  const [finished, setFinished] = useState(false);
  const [shakeError, setShakeError] = useState(false);

  const inputRef = useRef<HTMLInputElement>(null);

  // Build local Pinyin -> Hanzi dictionary for built-in IME candidate bar
  const pinyinDict = useMemo(() => {
    const map = new Map<string, { hanzi: string; pinyin: string; meaning: string }[]>();
    const addEntry = (hanzi: string, pinyin: string, meaning: string) => {
      const key = compactPinyin(pinyin);
      if (!key) return;
      const list = map.get(key) || [];
      if (!list.some((x) => x.hanzi === hanzi)) {
        list.push({ hanzi, pinyin, meaning });
        map.set(key, list);
      }
    };
    for (const v of lesson.allVocab) {
      addEntry(v.hanzi.split("/")[0].trim(), v.pinyin, v.meaning);
    }
    for (const r of RADICALS_214) {
      addEntry(r.radical, r.pinyin, `${r.sinoVietnamese} (${r.meaning})`);
    }
    for (const v of vocab ?? []) {
      addEntry(v.w, v.py, v.vn);
    }
    return map;
  }, [lesson.allVocab, vocab]);

  const current = deck[index];

  const resetSession = (nextDeck: TypingEntry[], notify = false) => {
    setDeck(nextDeck);
    setIndex(0);
    setInput("");
    setImeQuery("");
    setCorrectCount(0);
    setAttemptCount(0);
    setStreak(0);
    setMissedIds([]);
    setDoneIds([]);
    setStartedAt(null);
    setFinished(false);
    setShakeError(false);
    if (notify) {
      toast.success("Đã bắt đầu lượt luyện gõ mới.");
    }
    window.setTimeout(() => inputRef.current?.focus(), 50);
  };

  // Mở một nhóm từ vựng của cấp độ (tải file từ vựng lần đầu)
  const openVocab = (lvl: Level, group: number) => {
    setSource("vocab");
    setVocabGroup(group);
    setVocabLoading(true);
    loadVocab(lvl)
      .then((words) => {
        setVocab(words);
        resetSession(vocabDeck(words, lvl, group));
      })
      .catch(() => toast.error("Không tải được danh sách từ vựng. Vui lòng thử lại."))
      .finally(() => setVocabLoading(false));
  };

  const handleSourceChange = (nextSource: SourceKey) => {
    if (nextSource === "vocab") return openVocab(level, 0);
    setSource(nextSource);
    resetSession(buildPool(lesson, nextSource));
  };

  // Đổi cấp độ: A1 về Bài 1, A2 mở nhóm từ vựng đầu tiên (Bài 1 và bộ thủ cơ bản thuộc A1)
  const handleLevelChange = (next: Level) => {
    if (next === level) return;
    setLevel(next);
    setVocab(null);
    if (next === "A1") {
      setSource("lesson1-all");
      resetSession(buildPool(lesson, "lesson1-all"));
    } else {
      openVocab("A2", 0);
    }
  };

  const vocabGroupCount = vocab ? Math.ceil(vocab.length / VOCAB_GROUP) : 0;

  const handleShuffle = () => {
    const copy = [...deck];
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    resetSession(copy);
    toast.info("Đã xáo trộn thứ tự từ vựng.");
  };

  useEffect(() => {
    if (current && autoSpeak && !finished) {
      speakChinese(current.hanzi, 1);
    }
  }, [current, autoSpeak, finished]);

  const candidates = useMemo(() => {
    if (mode !== "hanzi") return [];
    const q = compactPinyin(imeQuery);
    if (!q) return [];
    const results: { hanzi: string; pinyin: string; meaning: string }[] = [];
    for (const [key, items] of pinyinDict.entries()) {
      if (key === q || key.startsWith(q)) {
        for (const item of items) {
          if (!results.some((r) => r.hanzi === item.hanzi)) {
            results.push(item);
          }
          if (results.length >= 6) break;
        }
      }
      if (results.length >= 6) break;
    }
    return results;
  }, [imeQuery, mode, pinyinDict]);

  const advanceNext = (wasCorrect: boolean) => {
    if (!current) return;
    setAttemptCount((a) => a + 1);
    if (wasCorrect) {
      setCorrectCount((c) => c + 1);
      setDoneIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
      setMissedIds((prev) => prev.filter((id) => id !== current.id));
      setStreak((s) => {
        const next = s + 1;
        setBestStreak((b) => Math.max(b, next));
        return next;
      });
    } else {
      setStreak(0);
      setMissedIds((prev) => (prev.includes(current.id) ? prev : [...prev, current.id]));
    }

    setInput("");
    setImeQuery("");
    // Sang mục chưa làm kế tiếp (vòng lại từ đầu nếu cần), vì có thể đã nhảy mục từ danh sách bên cạnh.
    // Chỉ kết thúc lượt khi mọi mục đều đã gõ đúng hoặc bỏ qua.
    const answered = new Set([...doneIds, ...missedIds, current.id]);
    const order = [...deck.keys()].slice(index + 1).concat([...deck.keys()].slice(0, index));
    const nextIdx = order.find((i) => !answered.has(deck[i].id));
    if (nextIdx === undefined) {
      setFinished(true);
      toast.success("Hoàn thành phiên luyện gõ.");
    } else {
      setIndex(nextIdx);
      window.setTimeout(() => inputRef.current?.focus(), 30);
    }
  };

  const handleInputChange = (val: string) => {
    if (!startedAt && val.trim()) {
      setStartedAt(Date.now());
    }
    setShakeError(false);

    if (mode === "hanzi") {
      // If user is typing Latin letters, keep them in imeQuery for candidate lookup
      if (/^[a-zA-Z\s]+$/.test(val)) {
        setImeQuery(val);
      } else {
        setImeQuery("");
      }
      setInput(val);
      const cleanVal = val.replace(/[，。？！\s]/g, "");
      const cleanTarget = current.hanzi.replace(/[，。？！\s]/g, "");
      if (cleanVal && cleanVal === cleanTarget) {
        advanceNext(true);
      }
      return;
    }

    setInput(val);
    const toneMode: ToneMode = mode === "numbered" ? "numbered" : "plain";
    if (current && checkPinyinMatch(val, current.pinyin, toneMode)) {
      advanceNext(true);
    }
  };

  const selectCandidate = (hanzi: string) => {
    // Replace trailing Latin letters with selected Hanzi
    const withoutLatin = input.replace(/[a-zA-Z\s]+$/, "");
    const nextVal = withoutLatin + hanzi;
    setImeQuery("");
    setInput(nextVal);
    const cleanVal = nextVal.replace(/[，。？！\s]/g, "");
    const cleanTarget = current.hanzi.replace(/[，。？！\s]/g, "");
    if (cleanVal === cleanTarget) {
      advanceNext(true);
    } else {
      inputRef.current?.focus();
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Tab") {
      e.preventDefault();
      setShowPinyin((s) => !s);
      return;
    }
    if (mode === "hanzi" && candidates.length > 0) {
      if (e.key === " " || e.key === "Enter") {
        e.preventDefault();
        selectCandidate(candidates[0].hanzi);
        return;
      }
      const num = Number(e.key);
      if (num >= 1 && num <= candidates.length) {
        e.preventDefault();
        selectCandidate(candidates[num - 1].hanzi);
        return;
      }
    }
    if (e.key === "Enter" && current) {
      e.preventDefault();
      if (mode === "hanzi") {
        const ok =
          input.replace(/[，。？！\s]/g, "") ===
          current.hanzi.replace(/[，。？！\s]/g, "");
        if (ok) {
          advanceNext(true);
        } else {
          setShakeError(true);
          toast.error("Chữ Hán chưa khớp. Hãy chọn từ gợi ý hoặc kiểm tra lại.");
        }
      } else {
        const toneMode: ToneMode = mode === "numbered" ? "numbered" : "plain";
        if (checkPinyinMatch(input, current.pinyin, toneMode)) {
          advanceNext(true);
        } else {
          setShakeError(true);
          toast.error(`Chưa đúng. Phiên âm gợi ý: ${getExpectedInput(current.pinyin, toneMode)}`);
        }
      }
    }
  };

  const handleSkip = () => {
    if (!current) return;
    advanceNext(false);
  };

  const accuracy =
    attemptCount > 0 ? Math.round((correctCount / attemptCount) * 100) : 100;
  const elapsedMin = startedAt ? Math.max((Date.now() - startedAt) / 60000, 0.05) : 0;
  const wpm = startedAt && correctCount > 0 ? Math.round(correctCount / elapsedMin) : 0;

  const expectedPreview =
    current && mode !== "hanzi"
      ? getExpectedInput(current.pinyin, mode === "numbered" ? "numbered" : "plain")
      : "";

  const missedEntries = deck.filter((d) => missedIds.includes(d.id));

  // Số mục đã làm (gõ đúng hoặc bỏ qua), không phụ thuộc thứ tự vì có thể nhảy mục từ danh sách
  const doneCount = doneIds.length + missedIds.length;

  // Danh sách bên cạnh: bấm một mục để gõ mục đó (kể cả khi đã xong lượt)
  const navStatus = (i: number): TypingNavStatus => {
    const id = deck[i]?.id;
    if (!finished && i === index) return "current";
    if (doneIds.includes(id)) return "correct";
    if (missedIds.includes(id)) return "missed";
    return "pending";
  };
  const jumpTo = (i: number) => {
    setFinished(false);
    setIndex(i);
    setInput("");
    setImeQuery("");
    setShakeError(false);
    window.setTimeout(() => inputRef.current?.focus(), 30);
  };

  return (
    <div className="tab-enter space-y-4">
      {/* Control bar */}
      <div className="rounded-lg border border-line bg-soft p-3.5 sm:p-4">
        {/* Một thanh gọn: cấp độ | nội dung (+ nhóm từ) | cách gõ. Màn hình nhỏ tự xuống dòng. */}
        <div className="flex flex-wrap items-center gap-2">
          <Segmented
            label="Cấp độ TOCFL"
            value={level}
            onChange={(key) => handleLevelChange(key as Level)}
            options={[
              { key: "A1", label: "A1", title: "TOCFL A1" },
              { key: "A2", label: "A2", title: "TOCFL A2" },
            ]}
          />

          <BarDivider />

          {/* Nội dung + phạm vi gộp trong một danh sách chọn */}
          <select
            value={source}
            onChange={(e) => handleSourceChange(e.target.value as SourceKey)}
            aria-label="Nội dung luyện gõ"
            className="h-9 min-w-0 max-w-full cursor-pointer rounded-md border border-line bg-surface px-2.5 text-sm font-semibold text-ink outline-none transition hover:border-line-strong focus:border-brand"
          >
            {level === "A1" ? (
              <>
                <optgroup label={`Bài 1 · ${lesson.allVocab.length} từ`}>
                  <option value="lesson1-all">Bài 1 · Tất cả từ vựng</option>
                  <option value="lesson1-p1">Bài 1 · Phần 1 ({lesson.vocabPart1.length} từ)</option>
                  <option value="lesson1-p2">Bài 1 · Phần 2 ({lesson.vocabPart2.length} từ)</option>
                  <option value="lesson1-dialogue">
                    Bài 1 · Câu hội thoại ({lesson.dialogue1.lines.length + lesson.dialogue2.lines.length} câu)
                  </option>
                </optgroup>
                <optgroup label="Khác">
                  <option value="vocab">Từ vựng A1 (547 từ)</option>
                  <option value="radicals">Bộ thủ cơ bản (40 bộ, 1–3 nét)</option>
                </optgroup>
              </>
            ) : (
              <option value="vocab">Từ vựng A2 (643 từ)</option>
            )}
          </select>

          {source === "vocab" && (
            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={() => openVocab(level, vocabGroup - 1)}
                disabled={vocabGroup <= 0 || vocabLoading}
                aria-label="Nhóm trước"
                title="Nhóm trước"
                className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-ink transition hover:border-line-strong active:scale-95 disabled:cursor-default disabled:opacity-40"
              >
                <ChevronLeft className="size-4" />
              </button>
              <select
                value={vocabGroup}
                onChange={(e) => openVocab(level, Number(e.target.value))}
                aria-label="Chọn nhóm từ vựng"
                disabled={vocabGroupCount === 0}
                className="h-9 cursor-pointer rounded-md border border-line bg-surface px-2 text-sm font-semibold tabular-nums text-ink outline-none transition hover:border-line-strong focus:border-brand"
              >
                {vocabGroupCount === 0 && <option value={vocabGroup}>Đang tải…</option>}
                {Array.from({ length: vocabGroupCount }, (_, g) => (
                  <option key={g} value={g}>
                    Nhóm {g + 1}/{vocabGroupCount} · từ {g * VOCAB_GROUP + 1}–{Math.min((g + 1) * VOCAB_GROUP, vocab?.length ?? 0)}
                  </option>
                ))}
              </select>
              <button
                type="button"
                onClick={() => openVocab(level, vocabGroup + 1)}
                disabled={vocabGroup >= vocabGroupCount - 1 || vocabLoading}
                aria-label="Nhóm sau"
                title="Nhóm sau"
                className="flex size-9 cursor-pointer items-center justify-center rounded-md border border-line bg-surface text-ink transition hover:border-line-strong active:scale-95 disabled:cursor-default disabled:opacity-40"
              >
                <ChevronRight className="size-4" />
              </button>
              {vocabLoading && <Loader2 className="size-4 animate-spin text-brand" aria-label="Đang tải từ vựng" />}
            </div>
          )}

          <BarDivider />

          {/* Nút hai dòng: ví dụ cách gõ ở trên, tên chế độ ở dưới; tên đầy đủ nằm ở title / aria-label */}
          <Segmented
            label="Cách gõ"
            value={mode}
            onChange={(key) => {
              setMode(key as PracticeMode);
              setInput("");
              setImeQuery("");
              inputRef.current?.focus();
            }}
            options={[
              { key: "plain", label: "nihao", caption: "Không dấu", title: "Gõ pinyin không dấu" },
              { key: "numbered", label: "ni3hao3", caption: "Số thanh", title: "Gõ pinyin có số thanh" },
              { key: "hanzi", label: <span className="font-serif-tc">你好</span>, caption: "Chữ Hán", title: "Gõ chữ Hán" },
            ]}
          />
        </div>

        {/* Utility row */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2 border-t border-line pt-3">
          <div className="flex flex-wrap items-center gap-4 text-sm">
            <span className="font-semibold text-ink">
              Tiến độ:{" "}
              <span className="text-brand">
                {doneCount}/{deck.length}
              </span>
            </span>
            <span className="text-subtle">
              Chính xác: <strong className="text-success">{accuracy}%</strong>
            </span>
            <span className="text-subtle">
              Chuỗi đúng: <strong className="text-gold">{streak}</strong>
            </span>
            {wpm > 0 && (
              <span className="text-subtle">
                Tốc độ: <strong className="text-link">{wpm} từ/phút</strong>
              </span>
            )}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => setShowPinyin((s) => !s)}
              aria-pressed={showPinyin}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-line-strong active:scale-95 sm:text-sm"
            >
              {showPinyin ? <Eye className="h-4 w-4 text-link" /> : <EyeOff className="h-4 w-4 text-muted" />}
              {showPinyin ? "Đang hiện Pinyin" : "Đang ẩn Pinyin"}
            </button>
            <button
              type="button"
              onClick={() => setAutoSpeak((s) => !s)}
              aria-pressed={autoSpeak}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-line-strong active:scale-95 sm:text-sm"
            >
              {autoSpeak ? <Volume2 className="h-4 w-4 text-link" /> : <VolumeX className="h-4 w-4 text-muted" />}
              Tự đọc
            </button>
            <button
              type="button"
              onClick={handleShuffle}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-soft-strong px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:bg-line active:scale-95 sm:text-sm"
            >
              <Shuffle className="h-4 w-4" />
              Trộn thẻ
            </button>
            <button
              type="button"
              onClick={() => resetSession(buildPool(lesson, source), true)}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-soft-strong px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:bg-line active:scale-95 sm:text-sm"
            >
              <RotateCcw className="h-4 w-4" />
              Làm lại
            </button>
          </div>
        </div>
      </div>

      {/* Progress bar */}
      <div className="h-2 w-full overflow-hidden rounded-full bg-soft-strong">
        <div
          className="h-full bg-brand transition-all duration-300"
          style={{
            width: `${deck.length > 0 ? (doneCount / deck.length) * 100 : 0}%`,
          }}
        />
      </div>

      {/* Main typing card or completion summary + danh sách bên cạnh */}
      <div className="flex items-start gap-4">
      <div className="min-w-0 flex-1">
      {deck.length === 0 ? (
        <EmptyNote>Không có mục nào trong bộ luyện tập này.</EmptyNote>
      ) : finished ? (
        <div className="page-enter rounded-lg border border-line bg-surface p-6 text-center shadow-[0_5px_15px_rgba(0,0,0,0.05)]">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-success/10 text-success">
            <Trophy className="h-7 w-7" />
          </div>
          <h2 className="mt-3 text-xl font-bold text-ink sm:text-2xl">
            Hoàn thành lượt luyện gõ
          </h2>
          <p className="mt-1 text-sm text-subtle">
            Bạn đã gõ đúng {correctCount}/{deck.length} mục, độ chính xác {accuracy}%, chuỗi đúng dài nhất {bestStreak}.
          </p>

          {missedEntries.length > 0 && (
            <div className="mt-5 rounded-lg border border-line bg-soft p-4 text-left">
              <p className="text-sm font-bold text-danger">
                Các mục đã bỏ qua hoặc cần ôn lại ({missedEntries.length}):
              </p>
              <div className="mt-2.5 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {missedEntries.map((m) => (
                  <div
                    key={m.id}
                    className="flex items-center justify-between rounded-md border border-line bg-surface px-3 py-2"
                  >
                    <div>
                      <span className="font-bold text-ink">{m.hanzi}</span>{" "}
                      <span className="text-sm text-link">{m.pinyin}</span>
                      <p className="text-xs text-subtle">{m.meaning}</p>
                    </div>
                    <SpeakButton text={m.hanzi} size="sm" />
                  </div>
                ))}
              </div>
            </div>
          )}

          <div className="mt-5 flex flex-wrap justify-center gap-3">
            {missedEntries.length > 0 && (
              <button
                type="button"
                onClick={() => resetSession(missedEntries, true)}
                className="cursor-pointer rounded-md bg-accent px-4 py-2 text-sm font-semibold text-white transition hover:opacity-90 active:scale-95"
              >
                Luyện lại {missedEntries.length} mục chưa thuộc
              </button>
            )}
            <button
              type="button"
              onClick={() => resetSession(buildPool(lesson, source), true)}
              className="cursor-pointer rounded-md bg-brand px-4 py-2 text-sm font-semibold text-white transition hover:bg-brand-dark active:scale-95"
            >
              Làm lại từ đầu
            </button>
          </div>
        </div>
      ) : (
        <div className="rounded-lg border border-line bg-surface p-4 shadow-[0_5px_15px_rgba(0,0,0,0.05)] sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <span className="rounded bg-gold px-2 py-0.5 text-xs font-bold text-white">
              {current.tag}
            </span>
            <div className="flex items-center gap-2">
              <SpeakButton text={current.hanzi} label="Nghe phát âm mẫu" />
              <button
                type="button"
                onClick={handleSkip}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-soft-strong px-3 py-1.5 text-xs font-semibold text-subtle transition hover:text-ink active:scale-95 sm:text-sm"
              >
                <SkipForward className="h-4 w-4" />
                Bỏ qua
              </button>
            </div>
          </div>

          {/* Target Hanzi + Pinyin + Meaning */}
          <div className="mt-4 text-center">
            <div className="font-bold leading-tight text-ink text-[42px] sm:text-[48px] md:text-[64px]">
              {current.hanzi}
            </div>

            {showPinyin ? (
              <div className="mt-2 text-xl font-semibold text-link sm:text-2xl">
                {current.pinyin}
              </div>
            ) : (
              <div className="mt-2 text-sm italic text-faint">
                Phiên âm đang ẩn (nhấn phím Tab để hiện gợi ý)
              </div>
            )}

            <p className="mt-2 text-base font-medium text-subtle sm:text-lg">
              {current.meaning}
            </p>
          </div>

          {/* Input Box */}
          <div className="mx-auto mt-6 max-w-xl">
            <label htmlFor="typing-input" className="mb-1.5 flex items-center justify-between text-xs font-semibold text-muted">
              <span className="inline-flex items-center gap-1.5">
                <Keyboard className="h-4 w-4 text-brand" />
                {mode === "plain" && "Gõ phiên âm không dấu (ví dụ: ni hao hoặc nihao)"}
                {mode === "numbered" && "Gõ phiên âm kèm số thanh điệu 1-4 (ví dụ: ni3 hao3)"}
                {mode === "hanzi" && "Gõ chữ Hán bằng IME hoặc gõ Pinyin rồi bấm Space / số 1-6 để chọn"}
              </span>
              {mode !== "hanzi" && showPinyin && (
                <span className="font-mono text-link">{expectedPreview}</span>
              )}
            </label>

            <input
              ref={inputRef}
              id="typing-input"
              type="text"
              value={input}
              onChange={(e) => handleInputChange(e.target.value)}
              onKeyDown={handleKeyDown}
              autoComplete="off"
              autoCorrect="off"
              autoCapitalize="off"
              spellCheck={false}
              placeholder={
                mode === "hanzi"
                  ? "Nhập chữ Hán hoặc gõ phiên âm để chọn..."
                  : mode === "numbered"
                    ? "Ví dụ: qing3 wen4..."
                    : "Nhập phiên âm tại đây..."
              }
              className={`w-full rounded-md border bg-surface px-4 py-3 text-center text-lg font-semibold text-ink outline-none transition sm:text-xl ${
                shakeError
                  ? "border-danger ring-2 ring-danger/25"
                  : "border-line-strong focus:border-brand focus:ring-2 focus:ring-brand/20"
              }`}
            />

            {/* Built-in Pinyin -> Hanzi Candidate Bar */}
            {mode === "hanzi" && candidates.length > 0 && (
              <div className="mt-2 flex flex-wrap items-center gap-2 rounded-md border border-line bg-soft p-2">
                <span className="text-xs font-semibold text-muted">Gợi ý chữ Hán:</span>
                {candidates.map((cand, idx) => (
                  <button
                    key={cand.hanzi}
                    type="button"
                    onClick={() => selectCandidate(cand.hanzi)}
                    className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-line bg-surface px-2.5 py-1 text-sm font-semibold text-ink transition hover:border-brand hover:text-brand active:scale-95"
                  >
                    <span className="text-xs font-bold text-accent">{idx + 1}.</span>
                    <span>{cand.hanzi}</span>
                    <span className="text-xs text-muted">({cand.pinyin})</span>
                  </button>
                ))}
              </div>
            )}

            {/* Live character comparison for Pinyin modes */}
            {mode !== "hanzi" && showPinyin && input.length > 0 && (
              <div className="mt-2.5 flex flex-wrap justify-center gap-0.5 font-mono text-sm">
                {expectedPreview.split("").map((ch, idx) => {
                  const typed = input.toLowerCase()[idx];
                  const state =
                    typed === undefined
                      ? "text-faint"
                      : typed === ch
                        ? "text-success font-bold"
                        : "text-danger font-bold underline";
                  return (
                    <span key={idx} className={state}>
                      {ch === " " ? "\u00A0" : ch}
                    </span>
                  );
                })}
              </div>
            )}
          </div>

          {/* Radical tip & Example blocks from STYLE_GUIDE.md */}
          {/* Cùng bề rộng và căn giữa theo ô nhập ở trên; có cả hai khối thì xếp chồng */}
          <div className="mx-auto mt-5 flex max-w-xl flex-col gap-3 text-left">
            {current.tip && (
              <div className="block-radical rounded-md p-3">
                <p className="block-radical-label flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide">
                  <Lightbulb className="h-4 w-4" />
                  Bộ thủ & Mẹo nhớ
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{current.tip}</p>
              </div>
            )}
            {current.example && (
              <div className="block-example rounded-md p-3">
                <p className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wide text-link">
                  <CheckCircle2 className="h-4 w-4" />
                  Ví dụ sử dụng
                </p>
                <p className="mt-1 text-sm leading-relaxed text-ink">{current.example}</p>
              </div>
            )}
          </div>
        </div>
      )}
      </div>
      {deck.length > 0 && (
        <TypingNav
          items={deck}
          statusOf={navStatus}
          doneCount={doneCount}
          onJump={jumpTo}
        />
      )}
      </div>
    </div>
  );
}
