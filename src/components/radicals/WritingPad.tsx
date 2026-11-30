"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import {
  CheckCircle2,
  Eraser,
  Eye,
  EyeOff,
  PenTool,
  Play,
  RotateCcw,
  Undo2,
  XCircle,
} from "lucide-react";

type PadMode = "practice" | "animate";
type Feedback =
  | { kind: "idle" }
  | { kind: "stroke-ok"; done: number; total: number }
  | { kind: "wrong"; message: string; nonce: number }
  | { kind: "complete"; message: string; nonce: number };

type QuizStrokeData = {
  strokeNum: number;
  strokesRemaining: number;
  totalMistakes: number;
};

type WriterInstance = {
  animateCharacter: () => void;
  showOutline: () => void;
  hideOutline: () => void;
  cancelQuiz: () => void;
  quiz: (opts?: {
    showHintAfterMisses?: number;
    highlightOnComplete?: boolean;
    onMistake?: (data: QuizStrokeData) => void;
    onCorrectStroke?: (data: QuizStrokeData) => void;
    onComplete?: (summary: { character: string; totalMistakes: number }) => void;
  }) => void;
};

export function WritingPad({ character }: { character: string }) {
  const [padMode, setPadMode] = useState<PadMode>("practice");
  const [showGuide, setShowGuide] = useState(true);
  const [fallbackCanvas, setFallbackCanvas] = useState(false);
  const [strokesHistory, setStrokesHistory] = useState<ImageData[]>([]);
  const [writerLoading, setWriterLoading] = useState(true);
  const [animError, setAnimError] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<Feedback>({ kind: "idle" });

  const padBoxRef = useRef<HTMLDivElement>(null);
  const writerContainerRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<WriterInstance | null>(null);
  const showGuideRef = useRef(showGuide);
  showGuideRef.current = showGuide;

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);

  const startQuiz = useCallback((writer: WriterInstance) => {
    setFeedback({ kind: "idle" });
    writer.quiz({
      showHintAfterMisses: 2,
      highlightOnComplete: true,
      onCorrectStroke: (data) => {
        const done = data.strokeNum + 1;
        const total = done + data.strokesRemaining;
        if (data.strokesRemaining > 0) {
          setFeedback({ kind: "stroke-ok", done, total });
        }
      },
      onMistake: () => {
        setFeedback({
          kind: "wrong",
          message: "Chưa đúng nét, hãy viết lại theo hướng nét mẫu nhé.",
          nonce: Date.now(),
        });
      },
      onComplete: (summary) => {
        setFeedback({
          kind: "complete",
          message:
            summary.totalMistakes === 0
              ? "Chính xác! Bạn viết đúng hoàn toàn không sai nét nào."
              : `Hoàn thành! Bạn đã viết đúng chữ (nhầm ${summary.totalMistakes} nét).`,
          nonce: Date.now(),
        });
      },
    });
  }, []);

  const clearCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokesHistory([]);
    setFeedback({ kind: "idle" });
  }, []);

  // Reset khi đổi bộ thủ
  useEffect(() => {
    setFallbackCanvas(false);
    setAnimError(null);
    setFeedback({ kind: "idle" });
    setStrokesHistory([]);
  }, [character]);

  // Kích hoạt lại hiệu ứng rung / nháy xanh mỗi lần viết sai hoặc hoàn thành
  useEffect(() => {
    const el = padBoxRef.current;
    if (!el) return;
    if (feedback.kind === "wrong") {
      el.classList.remove("pad-shake");
      void el.offsetWidth;
      el.classList.add("pad-shake");
    } else if (feedback.kind === "complete") {
      el.classList.remove("flash");
      void el.offsetWidth;
      el.classList.add("flash");
    }
  }, [feedback]);

  // Khởi tạo HanziWriter cho cả chế độ Tự tập viết (quiz) và Mô phỏng nét
  useEffect(() => {
    if (padMode === "practice" && fallbackCanvas) return;
    const container = writerContainerRef.current;
    if (!container) return;

    container.innerHTML = "";
    writerRef.current = null;
    setAnimError(null);
    setWriterLoading(true);
    setFeedback({ kind: "idle" });

    let cancelled = false;
    const isDark = document.documentElement.classList.contains("dark");

    import("hanzi-writer")
      .then((mod) => {
        if (cancelled || !writerContainerRef.current) return;
        const HanziWriter = mod.default;
        const writer = HanziWriter.create(writerContainerRef.current, character, {
          width: 280,
          height: 280,
          padding: 16,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 260,
          strokeColor: isDark ? "#e4e7ea" : "#2c3e50",
          radicalColor: "#b22222",
          outlineColor: isDark ? "#6b604a" : "#c8b997",
          drawingColor: isDark ? "#e4e7ea" : "#1f2937",
          drawingWidth: 16,
          highlightColor: "#27ae60",
          highlightCompleteColor: "#27ae60",
          showOutline: padMode === "animate" ? true : showGuideRef.current,
          showCharacter: padMode === "animate",
          onLoadCharDataSuccess: () => {
            if (cancelled) return;
            setWriterLoading(false);
            if (padMode === "animate") {
              writer.animateCharacter();
            } else {
              startQuiz(writer as unknown as WriterInstance);
            }
          },
          onLoadCharDataError: () => {
            if (cancelled) return;
            setWriterLoading(false);
            if (padMode === "practice") {
              // Dự phòng sang bảng vẽ tự do nếu bộ thủ chưa có dữ liệu nét động
              setFallbackCanvas(true);
            } else {
              setAnimError(
                "Bộ thủ này chưa có dữ liệu nét động hoặc đang ngoại tuyến. Bạn có thể chuyển sang Tự tập viết để tô theo mẫu Khải thư."
              );
            }
          },
        }) as unknown as WriterInstance;

        writerRef.current = writer;
      })
      .catch(() => {
        if (cancelled) return;
        setWriterLoading(false);
        if (padMode === "practice") {
          setFallbackCanvas(true);
        } else {
          setAnimError("Không thể khởi tạo mô phỏng nét viết lúc này.");
        }
      });

    return () => {
      cancelled = true;
      writerRef.current?.cancelQuiz?.();
    };
  }, [padMode, character, fallbackCanvas, startQuiz]);

  // Ẩn / hiện chữ mẫu khi đang dùng HanziWriter quiz
  const toggleGuide = () => {
    setShowGuide((prev) => {
      const next = !prev;
      if (padMode === "practice" && !fallbackCanvas && writerRef.current) {
        if (next) writerRef.current.showOutline();
        else writerRef.current.hideOutline();
      }
      return next;
    });
  };

  const handleRestartQuiz = () => {
    if (writerRef.current) {
      startQuiz(writerRef.current);
    }
  };

  // --- Bảng vẽ dự phòng (canvas) khi bộ thủ không có dữ liệu HanziWriter ---
  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    canvas.setPointerCapture(e.pointerId);
    const snapshot = ctx.getImageData(0, 0, canvas.width, canvas.height);
    setStrokesHistory((prev) => [...prev.slice(-19), snapshot]);
    setFeedback({ kind: "idle" });

    const { x, y } = getPoint(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 14;
    ctx.strokeStyle = document.documentElement.classList.contains("dark") ? "#e4e7ea" : "#1f2937";
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLCanvasElement>) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const { x, y } = getPoint(e);
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const handlePointerUp = () => {
    isDrawingRef.current = false;
  };

  const handleUndo = () => {
    const canvas = canvasRef.current;
    if (!canvas || strokesHistory.length === 0) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const last = strokesHistory[strokesHistory.length - 1];
    ctx.putImageData(last, 0, 0);
    setStrokesHistory((prev) => prev.slice(0, -1));
    setFeedback({ kind: "idle" });
  };

  // Chấm nét vẽ trên canvas dự phòng bằng cách so độ trùng khớp với chữ mẫu Khải thư
  const checkCanvasDrawing = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;
    const userData = ctx.getImageData(0, 0, w, h).data;

    // Tạo vùng chữ mẫu có đệm viền để dung sai tự nhiên khi viết tay
    const refCanvas = document.createElement("canvas");
    refCanvas.width = w;
    refCanvas.height = h;
    const refCtx = refCanvas.getContext("2d");
    if (!refCtx) return;

    refCtx.font = `400px "Kaiti TC", "STKaiti", "KaiTi", serif`;
    refCtx.textAlign = "center";
    refCtx.textBaseline = "middle";
    refCtx.lineJoin = "round";
    refCtx.lineWidth = 36;
    refCtx.strokeStyle = "#000";
    refCtx.fillStyle = "#000";
    refCtx.strokeText(character, w / 2, h / 2 + 12);
    refCtx.fillText(character, w / 2, h / 2 + 12);
    const refData = refCtx.getImageData(0, 0, w, h).data;

    let userPixels = 0;
    let matchedPixels = 0;
    let refPixels = 0;
    let coveredRefPixels = 0;

    for (let i = 3; i < userData.length; i += 16) {
      const hasUser = userData[i] > 40;
      const hasRef = refData[i] > 40;
      if (hasRef) {
        refPixels++;
        if (hasUser) coveredRefPixels++;
      }
      if (hasUser) {
        userPixels++;
        if (hasRef) matchedPixels++;
      }
    }

    if (userPixels < 25) {
      setFeedback({
        kind: "wrong",
        message: "Bạn chưa viết nét nào. Hãy tô theo chữ mẫu trước khi kiểm tra.",
        nonce: Date.now(),
      });
      return;
    }

    const precision = matchedPixels / userPixels;
    const coverage = refPixels > 0 ? coveredRefPixels / refPixels : 0;

    if (precision >= 0.55 && coverage >= 0.2) {
      setFeedback({
        kind: "complete",
        message: "Chính xác! Nét viết của bạn khớp tốt với chữ mẫu.",
        nonce: Date.now(),
      });
    } else {
      setFeedback({
        kind: "wrong",
        message: "Chưa khớp chữ mẫu lắm, bạn thử viết lại gọn theo nét mẫu nhé.",
        nonce: Date.now(),
      });
    }
  };

  const boxBorderClass =
    feedback.kind === "complete"
      ? "border-success ring-4 ring-success/25"
      : feedback.kind === "wrong"
        ? "border-danger ring-4 ring-danger/20"
        : feedback.kind === "stroke-ok"
          ? "border-success/70"
          : "border-sand";

  return (
    <div className="flex flex-col items-center">
      {/* Mode toggle */}
      <div
        role="radiogroup"
        aria-label="Chế độ bảng luyện viết"
        className="mb-3 inline-flex rounded-md border border-line bg-soft p-0.5"
      >
        <button
          type="button"
          role="radio"
          aria-checked={padMode === "practice"}
          onClick={() => setPadMode("practice")}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1 text-xs font-semibold transition sm:text-sm ${
            padMode === "practice" ? "bg-brand text-white" : "text-subtle hover:text-ink"
          }`}
        >
          <PenTool className="h-3.5 w-3.5" />
          Tự tập viết
        </button>
        <button
          type="button"
          role="radio"
          aria-checked={padMode === "animate"}
          onClick={() => setPadMode("animate")}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1 text-xs font-semibold transition sm:text-sm ${
            padMode === "animate" ? "bg-brand text-white" : "text-subtle hover:text-ink"
          }`}
        >
          <Play className="h-3.5 w-3.5" />
          Mô phỏng nét
        </button>
      </div>

      {/* Writing box */}
      {padMode === "practice" && fallbackCanvas ? (
        <>
          <div
            ref={padBoxRef}
            className={`mizige-grid relative h-[280px] w-[280px] overflow-hidden rounded-lg border-2 shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition-colors ${boxBorderClass}`}
          >
            {showGuide && (
              <div
                aria-hidden="true"
                className="font-kai pointer-events-none absolute inset-0 flex select-none items-center justify-center text-[200px] leading-none text-ink/15"
              >
                {character}
              </div>
            )}
            <canvas
              ref={canvasRef}
              width={560}
              height={560}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={handlePointerUp}
              onPointerLeave={handlePointerUp}
              className="relative z-10 h-full w-full cursor-crosshair touch-none"
            />
          </div>

          <FeedbackBanner feedback={feedback} />

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={checkCanvasDrawing}
              disabled={strokesHistory.length === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <CheckCircle2 className="h-3.5 w-3.5" />
              Kiểm tra
            </button>
            <button
              type="button"
              onClick={toggleGuide}
              aria-pressed={showGuide}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-line-strong active:scale-95"
            >
              {showGuide ? <Eye className="h-3.5 w-3.5 text-link" /> : <EyeOff className="h-3.5 w-3.5 text-muted" />}
              {showGuide ? "Ẩn chữ mẫu" : "Hiện chữ mẫu"}
            </button>
            <button
              type="button"
              onClick={handleUndo}
              disabled={strokesHistory.length === 0}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-soft-strong px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:bg-line active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
            >
              <Undo2 className="h-3.5 w-3.5" />
              Hoàn tác
            </button>
            <button
              type="button"
              onClick={clearCanvas}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-soft-strong px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:bg-line active:scale-95"
            >
              <Eraser className="h-3.5 w-3.5" />
              Xóa bảng
            </button>
          </div>
        </>
      ) : (
        <>
          <div
            ref={padBoxRef}
            className={`mizige-grid relative flex h-[280px] w-[280px] items-center justify-center overflow-hidden rounded-lg border-2 shadow-[0_2px_6px_rgba(0,0,0,0.06)] transition-colors ${
              padMode === "practice" ? boxBorderClass : "border-sand"
            }`}
          >
            <div ref={writerContainerRef} className="h-[280px] w-[280px] touch-none" />
            {writerLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-cream/80 text-xs font-semibold text-subtle">
                Đang tải dữ liệu nét...
              </div>
            )}
          </div>

          {padMode === "practice" && <FeedbackBanner feedback={feedback} />}

          {padMode === "practice" ? (
            <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
              <button
                type="button"
                onClick={toggleGuide}
                aria-pressed={showGuide}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md border border-line bg-surface px-2.5 py-1.5 text-xs font-semibold text-ink transition hover:border-line-strong active:scale-95"
              >
                {showGuide ? <Eye className="h-3.5 w-3.5 text-link" /> : <EyeOff className="h-3.5 w-3.5 text-muted" />}
                {showGuide ? "Ẩn chữ mẫu" : "Hiện chữ mẫu"}
              </button>
              <button
                type="button"
                onClick={handleRestartQuiz}
                disabled={writerLoading}
                className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95 disabled:cursor-not-allowed disabled:opacity-45"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Viết lại
              </button>
            </div>
          ) : animError ? (
            <p className="mt-2 max-w-[260px] text-center text-xs leading-relaxed text-danger">{animError}</p>
          ) : (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => writerRef.current?.animateCharacter()}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md bg-brand px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Chạy lại thứ tự nét
              </button>
            </div>
          )}
        </>
      )}
    </div>
  );
}

function FeedbackBanner({ feedback }: { feedback: Feedback }) {
  if (feedback.kind === "idle") {
    return (
      <p className="mt-2.5 min-h-[28px] text-center text-xs text-muted">
        Tô từng nét trực tiếp trong ô để hệ thống kiểm tra đúng / sai.
      </p>
    );
  }

  if (feedback.kind === "stroke-ok") {
    return (
      <div
        role="status"
        aria-live="polite"
        className="fade-in mt-2.5 inline-flex items-center gap-1.5 rounded-md border border-success/30 bg-success/10 px-3 py-1 text-xs font-semibold text-success"
      >
        <CheckCircle2 className="h-4 w-4 shrink-0" />
        Đúng nét {feedback.done}/{feedback.total}
      </div>
    );
  }

  if (feedback.kind === "wrong") {
    return (
      <div
        key={feedback.nonce}
        role="status"
        aria-live="polite"
        className="fade-in mt-2.5 inline-flex max-w-[300px] items-center gap-1.5 rounded-md border border-danger/35 bg-danger/10 px-3 py-1.5 text-xs font-semibold text-danger"
      >
        <XCircle className="h-4 w-4 shrink-0" />
        <span>{feedback.message}</span>
      </div>
    );
  }

  return (
    <div
      key={feedback.nonce}
      role="status"
      aria-live="polite"
      className="fade-in mt-2.5 inline-flex max-w-[300px] items-center gap-1.5 rounded-md border border-success/40 bg-success/15 px-3 py-1.5 text-xs font-semibold text-success"
    >
      <CheckCircle2 className="h-4 w-4 shrink-0" />
      <span>{feedback.message}</span>
    </div>
  );
}
