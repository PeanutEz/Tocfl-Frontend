import type { TocflLevel } from "@/components/practice/LevelFilter";
import { asset } from "@/lib/data";

/** Từ vựng theo cấp độ (public/data/vocab-a1.json, vocab-a2.json: rút gọn từ từ điển Maomi). */
export type VocabWord = { id: string; w: string; py: string; vn: string; hv: string; tip?: string; ex?: string };

const cache = new Map<TocflLevel, Promise<VocabWord[]>>();

/** Tải từ vựng một cấp độ (có cache); lỗi thì cho phép thử lại ở lần gọi sau. */
export function loadVocab(level: TocflLevel): Promise<VocabWord[]> {
  let req = cache.get(level);
  if (!req) {
    req = fetch(asset(`data/vocab-${level.toLowerCase()}.json`)).then((res) => {
      if (!res.ok) throw new Error(`Không tải được từ vựng ${level} (${res.status})`);
      return res.json() as Promise<VocabWord[]>;
    });
    req.catch(() => cache.delete(level));
    cache.set(level, req);
  }
  return req;
}

/** Bỏ dấu thanh pinyin và khoảng trắng để gõ "qingwen" vẫn tìm ra "qǐngwèn". */
export function removeTones(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[ǚǜǘǖü]/g, "u")
    .replace(/\s+/g, "");
}

/** Chuẩn hoá tiếng Việt để so khớp không phân biệt dấu: "Xin chào" → "xin chao", "đi" → "di". */
export function normalizeVi(str: string): string {
  if (!str) return "";
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/đ/g, "d")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
}
