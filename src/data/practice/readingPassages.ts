import { READING_PASSAGES_A1_PART_1 } from "./readingPassagesA1Part1";
import { READING_PASSAGES_A1_PART_2 } from "./readingPassagesA1Part2";
import { READING_PASSAGES_A1_PART_3 } from "./readingPassagesA1Part3";
import { READING_PASSAGES_A2_PART_1 } from "./readingPassagesA2Part1";
import { READING_PASSAGES_A2_PART_2 } from "./readingPassagesA2Part2";
import { READING_PASSAGES_A2_PART_3 } from "./readingPassagesA2Part3";
import type { ReadingPassage } from "./readingPassagesTypes";

export * from "./readingPassagesTypes";

export const READING_PASSAGES: ReadingPassage[] = [
  ...READING_PASSAGES_A1_PART_1,
  ...READING_PASSAGES_A1_PART_2,
  ...READING_PASSAGES_A1_PART_3,
  ...READING_PASSAGES_A2_PART_1,
  ...READING_PASSAGES_A2_PART_2,
  ...READING_PASSAGES_A2_PART_3,
];
