"use client";

import { useEffect, useRef, useState } from "react";
import { FileDown, Play, RotateCcw, X } from "lucide-react";
import { toast } from "sonner";
import { useTheme } from "@/hooks/use-theme";
import { openPracticeSheet } from "@/lib/practice-sheet";

type Props = { chars: string[]; pinyin: string; hanViet: string };

type CharStrokeData = {
  strokes: string[];
  transform: string;
};

type HanziWriterInstance = {
  animateCharacter: () => void;
  animateStroke: (strokeNum: number) => void;
};

/**
 * HanziWriter gắn clip-path theo URL tuyệt đối của trang (url("http://…/?page=2#mask")).
 * MainApp đổi query string bằng replaceState, URL cũ không còn khớp nên mặt nạ mất tác dụng
 * và nét vẽ hiện thành vệt bút dày. Đổi về dạng tương đối url(#mask) để luôn trỏ đúng.
 */
function fixClipPaths(el: HTMLElement | null) {
  el?.querySelectorAll<SVGElement>("[clip-path]").forEach((node) => {
    const value = node.getAttribute("clip-path") ?? "";
    const id = value.match(/#([^"')]+)["']?\)\s*$/)?.[1];
    if (id && value !== `url(#${id})`) node.setAttribute("clip-path", `url(#${id})`);
  });
}

// Màu nét theo giao diện: sáng vẽ đen, tối vẽ trắng; nét mờ (chưa vẽ tới) là bản nhạt của nền
const STROKE_COLORS = {
  light: {
    strokeColor: "#111111",
    drawingColor: "#111111",
    outlineColor: "#DDDDDD",
    activeStroke: "#b22222",
    doneStroke: "#2c3e50",
    ghostStroke: "#e2e5e9",
  },
  dark: {
    strokeColor: "#FFFFFF",
    drawingColor: "#FFFFFF",
    outlineColor: "#3A424A",
    activeStroke: "#ef6b5c",
    doneStroke: "#e4e7ea",
    ghostStroke: "#323a42",
  },
} as const;

const PREVIEW_SIZE = 110;
const DETAIL_SIZE = 176;
const STEP_SIZE = 56;

/** Ô vẽ thứ tự nét cho từng chữ (HanziWriter) kèm xem chi tiết bút thuận + từng nét và nút tải mẫu luyện viết. */
export default function StrokeOrder({ chars, pinyin, hanViet }: Props) {
  const boxes = useRef<(HTMLDivElement | null)[]>([]);
  const writers = useRef<HanziWriterInstance[]>([]);
  const rowRef = useRef<HTMLDivElement>(null);
  const { resolved } = useTheme();

  // Chữ đang được bấm để xem chi tiết chạy bút thuận + danh sách từng nét
  const [selected, setSelected] = useState<{ char: string; index: number } | null>(null);

  // Đóng khung chi tiết khi chuyển sang từ khác
  useEffect(() => {
    setSelected(null);
  }, [chars]);

  useEffect(() => {
    let cancelled = false;
    let ready = false;
    let visible = false;
    let played = false; // đã vẽ trong lần hiện ra này chưa

    const play = () => {
      if (!ready || !visible || played) return;
      played = true;
      writers.current.forEach((w, i) => {
        fixClipPaths(boxes.current[i]);
        w?.animateCharacter();
      });
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) play();
        else played = false;
      },
      { threshold: 0.5 },
    );
    if (rowRef.current) observer.observe(rowRef.current);

    import("hanzi-writer").then(({ default: HanziWriter }) => {
      if (cancelled) return;
      const { strokeColor, drawingColor, outlineColor } = STROKE_COLORS[resolved];
      chars.forEach((char, i) => {
        const el = boxes.current[i];
        if (!el) return;
        el.innerHTML = "";
        writers.current[i] = HanziWriter.create(el, char, {
          width: PREVIEW_SIZE,
          height: PREVIEW_SIZE,
          padding: 6,
          showOutline: true,
          strokeColor,
          drawingColor,
          outlineColor,
          showCharacter: false,
          strokeAnimationSpeed: 1.4,
          delayBetweenStrokes: 60,
          onLoadCharDataSuccess: () => requestAnimationFrame(() => fixClipPaths(el)),
          onLoadCharDataError: () => {
            el.innerHTML = `<span style="font-size:66px;line-height:${PREVIEW_SIZE}px">${char}</span>`;
          },
        });
      });
      ready = true;
      play();
    });

    return () => {
      cancelled = true;
      observer.disconnect();
      boxes.current.forEach((el) => el && (el.innerHTML = ""));
      writers.current = [];
    };
  }, [chars, resolved]);

  if (chars.length === 0) return null;

  return (
    <div className="my-4">
      <div ref={rowRef} className="flex flex-wrap gap-4">
        {chars.map((char, i) => {
          const isSelected = selected?.index === i && selected?.char === char;
          return (
            <div key={`${char}-${i}`} className="flex flex-col items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  fixClipPaths(boxes.current[i]);
                  writers.current[i]?.animateCharacter();
                  setSelected((cur) => (cur?.index === i && cur.char === char ? null : { char, index: i }));
                }}
                aria-expanded={isSelected}
                title="Bấm để xem chạy bút thuận và chi tiết từng nét"
                className={`group relative flex h-[110px] w-[110px] cursor-pointer items-center justify-center rounded-lg border border-dashed bg-surface transition active:scale-[0.98] ${
                  isSelected
                    ? "border-brand ring-2 ring-brand/25"
                    : "border-line-strong hover:border-brand"
                }`}
              >
                <div
                  ref={(el) => {
                    boxes.current[i] = el;
                  }}
                  className="h-[110px] w-[110px]"
                />
                <span className="pointer-events-none absolute bottom-1 right-1 flex h-5 w-5 items-center justify-center rounded-full bg-brand/10 text-brand opacity-80 transition group-hover:bg-brand group-hover:text-white group-hover:opacity-100">
                  <Play size={10} fill="currentColor" />
                </span>
              </button>

              <button
                type="button"
                onClick={() => {
                  if (!openPracticeSheet(char, pinyin, hanViet)) {
                    toast.error("Trình duyệt đang chặn cửa sổ mới", {
                      description: "Hãy cho phép pop-up với trang này để tải mẫu luyện viết.",
                    });
                  }
                }}
                className="inline-flex cursor-pointer items-center gap-1.5 rounded-md border border-danger bg-surface px-3 py-1 text-xs font-medium text-danger transition hover:bg-danger hover:text-white"
              >
                <FileDown size={14} /> Mẫu luyện viết
              </button>
            </div>
          );
        })}
      </div>

      {selected && (
        <StrokeDetailPanel
          key={`${selected.char}-${selected.index}`}
          char={selected.char}
          resolved={resolved}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

/** Khung chi tiết chạy bút thuận lớn + lưới từng bước nét (1 → N). */
function StrokeDetailPanel({
  char,
  resolved,
  onClose,
}: {
  char: string;
  resolved: "light" | "dark";
  onClose: () => void;
}) {
  const animBoxRef = useRef<HTMLDivElement>(null);
  const animWriterRef = useRef<HanziWriterInstance | null>(null);
  const [data, setData] = useState<CharStrokeData | null>(null);
  const [error, setError] = useState(false);
  const [activeStep, setActiveStep] = useState<number | null>(null);

  useEffect(() => {
    let cancelled = false;
    setData(null);
    setError(false);
    setActiveStep(null);

    const { strokeColor, drawingColor, outlineColor } = STROKE_COLORS[resolved];

    import("hanzi-writer").then(async ({ default: HanziWriter }) => {
      if (cancelled) return;

      // 1. Tạo ô chạy bút thuận lớn
      const el = animBoxRef.current;
      if (el) {
        el.innerHTML = "";
        const writer = HanziWriter.create(el, char, {
          width: DETAIL_SIZE,
          height: DETAIL_SIZE,
          padding: 12,
          showOutline: true,
          strokeColor,
          drawingColor,
          outlineColor,
          radicalColor: STROKE_COLORS[resolved].activeStroke,
          strokeAnimationSpeed: 1,
          delayBetweenStrokes: 240,
          onLoadCharDataSuccess: () => {
            if (cancelled) return;
            requestAnimationFrame(() => {
              fixClipPaths(el);
              writer.animateCharacter();
            });
          },
          onLoadCharDataError: () => {
            if (!cancelled) setError(true);
          },
        });
        animWriterRef.current = writer;
      }

      // 2. Tải dữ liệu vector từng nét để vẽ danh sách các bước bút thuận
      try {
        const charData = await HanziWriter.loadCharacterData(char);
        if (cancelled) return;
        if (charData && Array.isArray(charData.strokes) && charData.strokes.length > 0) {
          const { transform } = HanziWriter.getScalingTransform(STEP_SIZE, STEP_SIZE, 4);
          setData({ strokes: charData.strokes, transform });
        } else {
          setError(true);
        }
      } catch {
        if (!cancelled) setError(true);
      }
    });

    return () => {
      cancelled = true;
      if (animBoxRef.current) animBoxRef.current.innerHTML = "";
      animWriterRef.current = null;
    };
  }, [char, resolved]);

  const colors = STROKE_COLORS[resolved];

  const replayAll = () => {
    setActiveStep(null);
    fixClipPaths(animBoxRef.current);
    animWriterRef.current?.animateCharacter();
  };

  const playStep = (stepIndex: number) => {
    setActiveStep(stepIndex);
    fixClipPaths(animBoxRef.current);
    animWriterRef.current?.animateStroke(stepIndex);
  };

  return (
    <section
      aria-label={`Bút thuận chữ ${char}`}
      className="fade-in mt-3 rounded-lg border border-line bg-soft p-3 sm:p-4"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-line pb-2">
        <div className="flex items-center gap-2">
          <span className="text-base font-bold text-ink">
            Bút thuận chữ <span className="text-brand">{char}</span>
          </span>
          {data && (
            <span className="rounded bg-brand/10 px-2 py-0.5 text-xs font-semibold text-brand">
              {data.strokes.length} nét
            </span>
          )}
        </div>
        <div className="flex items-center gap-1.5">
          {!error && (
            <button
              type="button"
              onClick={replayAll}
              className="inline-flex cursor-pointer items-center gap-1 rounded-md bg-brand px-2.5 py-1 text-xs font-semibold text-white transition hover:bg-brand-dark active:scale-95"
            >
              <RotateCcw size={13} />
              Chạy lại
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng khung bút thuận"
            title="Đóng"
            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-full text-muted transition hover:bg-contrast/10 hover:text-ink"
          >
            <X size={16} />
          </button>
        </div>
      </div>

      {error ? (
        <p className="py-3 text-sm text-muted">
          Chưa có dữ liệu bút thuận cho chữ <strong>{char}</strong> hoặc đang ngoại tuyến.
        </p>
      ) : (
        <div className="flex flex-col items-center gap-4 sm:flex-row sm:items-start">
          {/* Ô chạy bút thuận lớn */}
          <div className="flex shrink-0 flex-col items-center gap-1.5">
            <div
              onClick={replayAll}
              title="Bấm để chạy lại thứ tự nét"
              className="mizige-grid flex h-[176px] w-[176px] cursor-pointer items-center justify-center overflow-hidden rounded-lg border-2 border-sand bg-surface shadow-[0_2px_6px_rgba(0,0,0,0.06)]"
            >
              <div ref={animBoxRef} className="h-[176px] w-[176px]" />
            </div>
            <span className="text-xs text-muted">Bấm vào ô để chạy lại</span>
          </div>

          {/* Danh sách từng nét theo thứ tự 1 -> N */}
          <div className="min-w-0 flex-1">
            <p className="mb-2 text-xs font-semibold text-subtle">
              Thứ tự từng nét (bấm vào từng ô để xem mô phỏng riêng nét đó):
            </p>
            {!data ? (
              <div className="flex flex-wrap gap-2">
                {Array.from({ length: 8 }, (_, i) => (
                  <div key={i} className="h-[56px] w-[56px] animate-pulse rounded-md bg-soft-strong" />
                ))}
              </div>
            ) : (
              <ol className="flex flex-wrap gap-2">
                {data.strokes.map((_, stepIdx) => {
                  const isCurrent = activeStep === stepIdx;
                  return (
                    <li key={stepIdx}>
                      <button
                        type="button"
                        onClick={() => playStep(stepIdx)}
                        title={`Xem nét thứ ${stepIdx + 1}`}
                        className={`relative flex h-[56px] w-[56px] cursor-pointer items-center justify-center rounded-md border bg-surface transition active:scale-95 ${
                          isCurrent
                            ? "border-brand ring-2 ring-brand/25"
                            : "border-line hover:border-line-strong"
                        }`}
                      >
                        <span className="pointer-events-none absolute left-1 top-0.5 text-[10px] font-bold leading-none text-muted">
                          {stepIdx + 1}
                        </span>
                        <svg width={STEP_SIZE} height={STEP_SIZE} viewBox={`0 0 ${STEP_SIZE} ${STEP_SIZE}`} aria-hidden="true">
                          <g transform={data.transform}>
                            {/* Nền mờ toàn chữ */}
                            {data.strokes.map((d, j) => (
                              <path key={`g-${j}`} d={d} fill={colors.ghostStroke} />
                            ))}
                            {/* Các nét đã viết xong */}
                            {data.strokes.slice(0, stepIdx).map((d, j) => (
                              <path key={`d-${j}`} d={d} fill={colors.doneStroke} />
                            ))}
                            {/* Nét của bước hiện tại tô màu đỏ nổi bật */}
                            <path d={data.strokes[stepIdx]} fill={colors.activeStroke} />
                          </g>
                        </svg>
                      </button>
                    </li>
                  );
                })}
              </ol>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
