"use client";

import React, { useEffect, useRef, useState } from "react";
import { Eraser, Eye, EyeOff, PenTool, Play, RotateCcw, Undo2 } from "lucide-react";

type PadMode = "canvas" | "animate";

export function WritingPad({ character }: { character: string }) {
  const [padMode, setPadMode] = useState<PadMode>("canvas");
  const [showGuide, setShowGuide] = useState(true);
  const [strokesHistory, setStrokesHistory] = useState<ImageData[]>([]);
  const [animError, setAnimError] = useState<string | null>(null);
  const [animLoading, setAnimLoading] = useState(false);

  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isDrawingRef = useRef(false);
  const writerContainerRef = useRef<HTMLDivElement>(null);
  const writerInstanceRef = useRef<{ animateCharacter: () => void; quiz: () => void } | null>(null);

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setStrokesHistory([]);
  };

  // Clear canvas when character changes
  useEffect(() => {
    clearCanvas();
    setAnimError(null);
  }, [character]);

  // Initialize HanziWriter when in animate mode
  useEffect(() => {
    if (padMode !== "animate") return;
    const container = writerContainerRef.current;
    if (!container) return;
    container.innerHTML = "";
    writerInstanceRef.current = null;
    setAnimError(null);
    setAnimLoading(true);

    let cancelled = false;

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
          strokeColor: "#2c3e50",
          radicalColor: "#b22222",
          outlineColor: "#c8b997",
          showOutline: true,
          onLoadCharDataSuccess: () => {
            if (!cancelled) {
              setAnimLoading(false);
              writer.animateCharacter();
            }
          },
          onLoadCharDataError: () => {
            if (!cancelled) {
              setAnimLoading(false);
              setAnimError(
                "Bộ thủ này chưa có dữ liệu nét động hoặc đang ngoại tuyến. Bạn có thể chuyển sang bảng Tự tập viết để tô theo mẫu Khải thư."
              );
            }
          },
        });
        writerInstanceRef.current = writer;
      })
      .catch(() => {
        if (!cancelled) {
          setAnimLoading(false);
          setAnimError("Không thể khởi tạo mô phỏng nét viết lúc này.");
        }
      });

    return () => {
      cancelled = true;
    };
  }, [padMode, character]);

  const getPoint = (e: React.PointerEvent<HTMLCanvasElement>) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvas.width / rect.width;
    const scaleY = canvas.height / rect.height;
    return {
      x: (e.clientX - rect.left) * scaleX,
      y: (e.clientY - rect.top) * scaleY,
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

    const { x, y } = getPoint(e);
    isDrawingRef.current = true;
    ctx.beginPath();
    ctx.moveTo(x, y);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.lineWidth = 10;
    ctx.strokeStyle = document.documentElement.classList.contains("dark")
      ? "#e4e7ea"
      : "#1f2937";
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
  };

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
          aria-checked={padMode === "canvas"}
          onClick={() => setPadMode("canvas")}
          className={`inline-flex cursor-pointer items-center gap-1.5 rounded px-3 py-1 text-xs font-semibold transition sm:text-sm ${
            padMode === "canvas" ? "bg-brand text-white" : "text-subtle hover:text-ink"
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
      {padMode === "canvas" ? (
        <>
          <div className="mizige-grid relative h-[280px] w-[280px] overflow-hidden rounded-lg border-2 border-sand shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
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

          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            <button
              type="button"
              onClick={() => setShowGuide((g) => !g)}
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
          <div className="mizige-grid relative flex h-[280px] w-[280px] items-center justify-center overflow-hidden rounded-lg border-2 border-sand shadow-[0_2px_6px_rgba(0,0,0,0.06)]">
            <div ref={writerContainerRef} className="h-[280px] w-[280px]" />
            {animLoading && (
              <div className="absolute inset-0 flex items-center justify-center bg-cream/80 text-xs font-semibold text-subtle">
                Đang tải dữ liệu nét...
              </div>
            )}
          </div>
          {animError ? (
            <p className="mt-2 max-w-[260px] text-center text-xs leading-relaxed text-danger">
              {animError}
            </p>
          ) : (
            <div className="mt-3 flex flex-wrap justify-center gap-2">
              <button
                type="button"
                onClick={() => writerInstanceRef.current?.animateCharacter()}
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
