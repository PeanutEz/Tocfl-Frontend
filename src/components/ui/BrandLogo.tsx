/**
 * Logo Maomi Từ điển: chữ "M" bo tròn có hai đỉnh là tai mèo, mặt mèo cười híp mắt,
 * hai "chân" chữ M ôm cuốn sách mở. Cùng hình với `src/app/icon.svg`.
 *
 * - `tone="tile"`: ô vuông bo góc màu thương hiệu (dùng trên nền sáng: footer, menu).
 * - `tone="plain"`: chỉ có mèo + sách, không nền (dùng trên khối đỏ: header, màn đăng nhập).
 */
type Props = {
  size?: number;
  tone?: "tile" | "plain";
  className?: string;
  /** Có chữ thay thế thì đọc được bằng trình đọc màn hình; mặc định là hình trang trí. */
  title?: string;
};

const PINK = "#ffb3c4";

export default function BrandLogo({ size = 40, tone = "tile", className = "", title }: Props) {
  return (
    <svg
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={`shrink-0 ${className}`}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
    >
      {tone === "tile" && <rect width="64" height="64" rx="14" className="fill-brand" />}
      {/* Cuốn sách mở */}
      <path
        d="M32 47.5 C25 43.5 16 43.5 8.5 45.5 L8.5 56.5 C16 54.5 25 54.5 32 58.5 C39 54.5 48 54.5 55.5 56.5 L55.5 45.5 C48 43.5 39 43.5 32 47.5 Z"
        fill="#f39c12"
        stroke="#f39c12"
        strokeWidth="1.5"
        strokeLinejoin="round"
      />
      <path d="M31 46.6 C25 43.2 17.5 43 11 44.4 L11 54.2 C17.5 52.8 25 53 31 56 Z" fill="#fdfaf1" />
      <path d="M33 46.6 C39 43.2 46.5 43 53 44.4 L53 54.2 C46.5 52.8 39 53 33 56 Z" fill="#fdfaf1" />
      <g fill="none" stroke="#b22222" strokeWidth="1.1" strokeLinecap="round" opacity="0.55">
        <path d="M21 48.6 C24 48.7 26.5 49.3 28.5 50.3" />
        <path d="M21 51.4 C24 51.5 26.5 52.1 28.5 53.1" />
        <path d="M35.5 50.3 C37.5 49.3 40 48.7 43 48.6" />
        <path d="M35.5 53.1 C37.5 52.1 40 51.5 43 51.4" />
      </g>
      <CatM />
    </svg>
  );
}

/** Mèo chữ M (dùng chung hình với logo Practice). */
function CatM() {
  return (
    <>
      <path
        d="M16 41 L19 12.5 L32 28 L45 12.5 L48 41"
        fill="none"
        stroke="#fff"
        strokeWidth="7.5"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M14.4 22 L17.6 6.2 L26.2 18.2 Z M49.6 22 L46.4 6.2 L37.8 18.2 Z" fill="#fff" stroke="#fff" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M17.4 17.6 L18.6 11.2 L22.4 16.4 Z M46.6 17.6 L45.4 11.2 L41.6 16.4 Z" fill={PINK} stroke={PINK} strokeWidth="1.4" strokeLinejoin="round" />
      <g fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round">
        <path d="M23.2 35.6 q2.3 -2.8 4.6 0" />
        <path d="M36.2 35.6 q2.3 -2.8 4.6 0" />
        <path d="M29.4 40.2 q1.3 1.7 2.6 0 q1.3 1.7 2.6 0" strokeWidth="1.6" />
        <path d="M5.5 32.5 L11 34 M5.5 38.5 L11 37.6 M58.5 32.5 L53 34 M58.5 38.5 L53 37.6" strokeWidth="1.7" />
      </g>
      <path d="M30.4 37.4 h3.2 l-1.6 1.7 z" fill={PINK} stroke={PINK} strokeWidth="1" strokeLinejoin="round" />
      <circle cx="22.6" cy="39.4" r="1.6" fill={PINK} opacity="0.7" />
      <circle cx="41.4" cy="39.4" r="1.6" fill={PINK} opacity="0.7" />
    </>
  );
}
