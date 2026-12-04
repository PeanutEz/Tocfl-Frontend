"use client";

export type TocflLevel = "A1" | "A2";

const LEVELS: TocflLevel[] = ["A1", "A2"];

/** Hàng chọn cấp độ "Cấp độ: TOCFL A1 / TOCFL A2" (cùng kiểu với tab Hội thoại). */
export function LevelFilter({
  value,
  onChange,
  showLabel = true,
  compact = false,
}: {
  value: TocflLevel;
  onChange: (level: TocflLevel) => void;
  /** Ẩn chữ "Cấp độ" khi nơi dùng đã có nhãn riêng (vd hàng thiết lập của Luyện gõ). */
  showLabel?: boolean;
  /** Cỡ nhỏ hơn cho cùng hàng với các nhóm nút khác. */
  compact?: boolean;
}) {
  return (
    <div role="radiogroup" aria-label="Cấp độ" className="flex flex-wrap items-center gap-2.5">
      {showLabel && <span className="mr-1 text-base font-bold text-subtle">Cấp độ</span>}
      {LEVELS.map((lvl) => {
        const active = lvl === value;
        return (
          <button
            key={lvl}
            type="button"
            role="radio"
            aria-checked={active}
            onClick={() => onChange(lvl)}
            className={`cursor-pointer rounded-md border-2 border-accent font-bold transition active:scale-95 ${compact ? "px-3.5 py-1 text-sm" : "px-4 py-1.5 text-base"} ${
              active ? "bg-accent text-white" : "bg-surface text-accent hover:bg-accent/5"
            }`}
          >
            TOCFL {lvl}
          </button>
        );
      })}
    </div>
  );
}
