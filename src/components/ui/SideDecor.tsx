/**
 * Hình mèo vẽ nét mảnh màu đỏ thương hiệu, rất mờ ở hai bên lề trang (Maomi = 貓咪, mèo con).
 * - Hiện từ sm (640px): cột rộng đúng bằng lề ngoài khung chính, hình co theo bề rộng lề (lề hẹp thì mèo nhỏ) nên không che nội dung.
 * - Màn hình chờ (overlay) hiện cả trên điện thoại: dưới sm hai cột đổi thành hai dải ngang ở trên và dưới màn hình.
 * - Nằm dưới mọi nội dung (-z-10), không nhận chuột, trình đọc màn hình bỏ qua.
 * - Dùng chung cho Từ điển và Practice: `variant` đổi tư thế mèo bên trái và đồ vật bên phải.
 * File này giống hệt nhau ở ba dự án (Từ điển, Practice, Admin); sửa bên nào thì chép sang hai bên kia.
 */

import type React from "react";

type Variant = "dictionary" | "practice";

/** Dấu chân mèo: một đệm lớn + bốn ngón. */
function Paw({ x, y, r = 0, s = 1 }: { x: number; y: number; r?: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M-9 6 C-10 -2 10 -2 9 6 C8 12 -8 12 -9 6 Z" />
      <ellipse cx="-11" cy="-6" rx="3.6" ry="4.6" />
      <ellipse cx="-4" cy="-12" rx="3.6" ry="4.8" />
      <ellipse cx="4" cy="-12" rx="3.6" ry="4.8" />
      <ellipse cx="11" cy="-6" rx="3.6" ry="4.6" />
    </g>
  );
}

/** Mèo ngồi nhìn thẳng, mắt híp cười. `prop`: đồ cầm trên tay (sách cho Từ điển, bút lông cho Practice). */
function SittingCat({ prop }: { prop: Variant }) {
  return (
    <g>
      {/* đuôi */}
      <path d="M140 262 C182 258 186 214 160 196" />
      {/* thân */}
      <path d="M62 266 C56 206 76 172 100 168 C124 172 144 206 138 266" />
      <path d="M58 266 H142" />
      {/* đầu */}
      <path d="M68 126 C66 100 82 86 100 86 C118 86 134 100 132 126 C131 150 118 162 100 162 C82 162 69 150 68 126 Z" />
      <path d="M72 108 L66 72 L92 92" />
      <path d="M128 108 L134 72 L108 92" />
      {/* mắt híp, mũi, miệng */}
      <path d="M80 124 Q86 117 92 124" />
      <path d="M108 124 Q114 117 120 124" />
      <path d="M96 134 L100 138 L104 134" />
      <path d="M100 138 Q96 145 90 142 M100 138 Q104 145 110 142" />
      {/* má hồng: chấm nhỏ */}
      <path d="M76 136 h6 M118 136 h6" />
      {/* râu */}
      <path d="M68 132 L44 126 M68 140 L44 144 M132 132 L156 126 M132 140 L156 144" />
      {prop === "dictionary" ? (
        /* quyển sách mở trước ngực; tô màu nền để che nét thân phía sau */
        <g>
          <path d="M64 208 L100 220 L136 208 L136 248 L100 260 L64 248 Z" fill="var(--color-page)" />
          <path d="M100 220 V260" />
          <path d="M72 220 L92 226 M72 230 L92 236 M108 226 L128 220 M108 236 L128 230" />
          {/* hai bàn chân đỡ sách */}
          <path d="M60 238 q-4 10 6 12 M140 238 q4 10 -6 12" />
        </g>
      ) : (
        /* bút lông: cán chéo, đầu lông nhọn */
        <g>
          <path d="M84 232 L150 176" />
          <path d="M150 176 L162 160 C170 166 166 176 156 182 Z" fill="var(--color-page)" />
          <path d="M80 224 q-10 6 -2 14 q8 4 12 -4" fill="var(--color-page)" />
          <path d="M112 250 q6 -8 14 -2" />
        </g>
      )}
    </g>
  );
}

/** Mặt mèo tròn, mắt to, ngó lên. */
function CatFace() {
  return (
    <g>
      <path d="M58 122 C56 92 76 74 100 74 C124 74 144 92 142 122 C141 152 124 168 100 168 C76 168 59 152 58 122 Z" />
      <path d="M64 98 L58 56 L90 80" />
      <path d="M136 98 L142 56 L110 80" />
      <path d="M68 92 L70 72 M132 92 L130 72" />
      <ellipse cx="82" cy="118" rx="6" ry="8" />
      <ellipse cx="118" cy="118" rx="6" ry="8" />
      <circle cx="84" cy="115" r="1.5" fill="currentColor" />
      <circle cx="120" cy="115" r="1.5" fill="currentColor" />
      <path d="M96 134 L100 138 L104 134" />
      <path d="M100 138 Q95 146 88 142 M100 138 Q105 146 112 142" />
      <path d="M58 130 L32 124 M58 138 L32 142 M142 130 L168 124 M142 138 L168 142" />
    </g>
  );
}

/** Mèo cuộn tròn ngủ, kèm chữ z. */
function SleepingCat() {
  return (
    <g>
      <path d="M44 120 C40 82 80 64 116 68 C152 72 170 96 164 120 C160 138 136 146 100 146 C68 146 46 138 44 120 Z" />
      {/* đuôi quấn quanh */}
      <path d="M160 126 C168 150 120 162 76 152 C62 148 58 140 64 134" />
      {/* đầu tựa lên thân */}
      <path d="M50 116 C46 96 58 84 74 84 C90 84 100 96 98 112 C96 126 86 132 74 132 C60 132 52 126 50 116 Z" fill="var(--color-page)" />
      <path d="M54 96 L50 72 L68 86" />
      <path d="M90 92 L98 70 L80 84" />
      <path d="M62 110 Q66 114 70 110 M78 110 Q82 114 86 110" />
      <path d="M72 120 L74 122 L76 120" />
      {/* z z */}
      <path d="M112 40 h12 l-12 14 h12" />
      <path d="M132 18 h8 l-8 10 h8" />
    </g>
  );
}

/** Cuộn len với sợi chỉ thả xuống. */
function YarnBall() {
  return (
    <g>
      <circle cx="100" cy="100" r="34" />
      <path d="M72 82 C92 92 112 110 120 132" />
      <path d="M68 104 C88 108 108 122 112 134" />
      <path d="M84 70 C100 84 122 96 134 110" />
      <path d="M128 118 C150 140 132 160 150 178 C164 192 150 206 160 216" />
    </g>
  );
}

/** Vệt dấu chân đi xuống (cột trái). */
function PawTrail() {
  return (
    <>
      <Paw x={70} y={470} r={-12} />
      <Paw x={118} y={540} r={8} />
      <Paw x={74} y={610} r={-12} />
      <Paw x={122} y={680} r={8} />
    </>
  );
}

/** Hai dấu chân (cột phải). */
function PawPair() {
  return (
    <>
      <Paw x={128} y={420} r={14} s={0.85} />
      <Paw x={84} y={480} r={-6} s={0.85} />
    </>
  );
}

/** Mỗi hình là một SVG riêng: co theo bề rộng lề, không cao quá ~1/4 màn hình. */
function Item({ viewBox, maxW, children }: { viewBox: string; maxW: number; children: React.ReactNode }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={1.8}
      strokeLinecap="round"
      strokeLinejoin="round"
      // Nét luôn dày 1.8px dù hình to hay nhỏ, để lề hẹp vẫn thấy được
      className="h-auto max-h-[24vh] w-full [&_*]:[vector-effect:non-scaling-stroke]"
      style={{ maxWidth: maxW }}
    >
      {children}
    </svg>
  );
}

const COLUMN = "absolute inset-y-0 flex flex-col items-center justify-evenly py-8";

/**
 * overlay = false: nền trang, mỗi cột rộng đúng phần lề ngoài khung chính 1400px.
 * overlay = true: vẽ bên trong lớp phủ (màn hình chờ) không có khung chính, nên cột rộng theo màn hình.
 * columns: class vị trí / bề rộng riêng cho cột trái, phải (Admin có khung 1500px và menu bên trái).
 */
export default function SideDecor({
  variant,
  overlay = false,
  columns,
}: {
  variant: Variant;
  overlay?: boolean;
  columns?: { left: string; right: string };
}) {
  const dict = variant === "dictionary";
  const root = overlay
    ? "absolute inset-0"
    : "fixed inset-0 -z-10 hidden sm:block";
  // Màn hình chờ trên điện thoại: mỗi cột thành một dải ngang (trái ở trên, phải ở dưới), hình nhỏ lại để không đè chữ
  const col = overlay
    ? `absolute flex h-[24vh] flex-row items-center justify-evenly px-4 [&>svg]:max-h-[17vh] [&>svg]:w-[26%] sm:h-auto sm:w-[clamp(80px,14vw,240px)] sm:flex-col sm:px-3 sm:py-8 sm:[&>svg]:max-h-[24vh] sm:[&>svg]:w-full`
    : // Đúng bằng lề thật: body đệm 20px mỗi bên (sm:px-5), khung chính rộng 96% phần còn lại, tối đa 1400px
      `${COLUMN} w-[max(calc(20px+(100%-40px)*0.02),calc((100%-1400px)/2))] px-1 min-[1800px]:px-6`;
  return (
    <div aria-hidden className={`pointer-events-none text-brand opacity-[0.2] select-none dark:opacity-[0.28] ${root}`}>
      <div className={columns ? `${COLUMN} px-1 ${columns.left}` : `${col} ${overlay ? "inset-x-0 top-0 sm:right-auto sm:bottom-0" : "left-0"}`}>
        <Item viewBox="30 60 165 215" maxW={170}>
          <SittingCat prop={variant} />
        </Item>
        <Item viewBox="50 440 90 260" maxW={80}>
          <PawTrail />
        </Item>
        {dict ? (
          <Item viewBox="60 60 110 160" maxW={110}>
            <YarnBall />
          </Item>
        ) : (
          <Item viewBox="26 50 148 124" maxW={140}>
            <CatFace />
          </Item>
        )}
      </div>
      <div className={columns ? `${COLUMN} px-1 ${columns.right}` : `${col} ${overlay ? "inset-x-0 bottom-0 sm:top-0 sm:left-auto" : "right-0"}`}>
        {dict ? (
          <Item viewBox="26 50 148 124" maxW={140}>
            <CatFace />
          </Item>
        ) : (
          <Item viewBox="36 10 136 154" maxW={150}>
            <SleepingCat />
          </Item>
        )}
        <Item viewBox="66 400 80 100" maxW={70}>
          <PawPair />
        </Item>
        {dict ? (
          <Item viewBox="36 10 136 154" maxW={150}>
            <SleepingCat />
          </Item>
        ) : (
          <Item viewBox="60 60 110 160" maxW={110}>
            <YarnBall />
          </Item>
        )}
      </div>
    </div>
  );
}
