import { asset } from "@/lib/data";
import SmartImage from "@/components/ui/SmartImage";

/** Đường dẫn hình minh họa bộ thủ (public/images/radicals/001.svg … 214.svg). */
export function radicalImagePath(id: number): string {
  return asset(`images/radicals/${String(id).padStart(3, "0")}.svg`);
}

const TONE_MAP: Record<string, string> = {
  ā: "a", á: "a", ǎ: "a", à: "a", ē: "e", é: "e", ě: "e", è: "e", ī: "i", í: "i", ǐ: "i", ì: "i",
  ō: "o", ó: "o", ǒ: "o", ò: "o", ū: "u", ú: "u", ǔ: "u", ù: "u", ǖ: "v", ǘ: "v", ǚ: "v", ǜ: "v", ü: "v",
};

/** Bỏ dấu thanh pinyin và đưa về chữ thường (giữ khoảng trắng): "chuò" → "chuo". */
export function stripToneMarks(input: string): string {
  let out = "";
  for (const ch of input.toLowerCase()) out += TONE_MAP[ch] ?? ch;
  return out;
}

/** Hình minh họa bộ thủ trong khung giấy kem, có khung xương khi đang tải. */
export function RadicalImage({ id, alt, className = "" }: { id: number; alt: string; className?: string }) {
  return (
    <SmartImage
      src={radicalImagePath(id)}
      alt={alt}
      className={`rounded-md border border-line bg-cream ${className}`}
      imgClassName="h-full w-full object-contain"
      placeholderClassName="h-full"
    />
  );
}
