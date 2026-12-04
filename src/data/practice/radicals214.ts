import { RADICALS_PART_1 } from "./radicalsPart1";
import { RADICALS_PART_2 } from "./radicalsPart2";

export interface RadicalItem {
  id: number;
  radical: string;
  variants: string[];
  strokes: number;
  pinyin: string;
  sinoVietnamese: string;
  meaning: string;
  mnemonic: string;
  writingTip: string;
  examples: string[];
}

export const RADICALS_214: RadicalItem[] = [
  ...RADICALS_PART_1,
  ...RADICALS_PART_2,
];
