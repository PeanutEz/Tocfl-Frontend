import type { TocflLevel } from "@/components/practice/LevelFilter";

export interface PassageParagraph {
  id: string;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
}

export interface PassageNewWord {
  word: string;
  pinyin: string;
  partOfSpeech: string;
  meaning: string;
  example: string;
}

export interface TrueFalseQuestion {
  id: string;
  statement: string;
  answer: boolean;
  points: number;
  explanation: string;
}

export interface MultipleChoiceQuestion {
  id: string;
  question: string;
  options: { key: string; label: string }[];
  answer: string;
  points: number;
}

export interface OpenEndedQuestion {
  id: string;
  question: string;
  points: number;
  note?: string;
  sampleAnswer: string;
  rubric: string;
}

export interface TransformQuestion {
  id: string;
  statement: string;
  prefix: string;
  suffix?: string;
  fullPatterns: string[];
  partialPatterns: string[];
  modelAnswer: string;
  points: number;
  partialPoints: number;
  note: string;
}

export interface TranslationCheck {
  label: string;
  points: number;
  patterns: string[];
}

export interface TranslationQuestion {
  id: string;
  index: number;
  vietnamese: string;
  modelAnswer: string;
  pinyin: string;
  points: number;
  criteria: string;
  checks: TranslationCheck[];
}

export interface CommonMistake {
  wrong: string;
  explanation: string;
  correct: string;
}

export interface ReadingPassage {
  id: string;
  label: string;
  level: TocflLevel;
  courseTitle: string;
  title: string;
  subtitle: string;
  characters: string[];
  duration: string;
  maxScore: number;
  objectives: string[];
  paragraphs: PassageParagraph[];
  newWords: PassageNewWord[];
  grammarTip: {
    title: string;
    detail: string;
    correctExample: string;
    wrongExample: string;
  };
  trueFalse: TrueFalseQuestion[];
  multipleChoice: MultipleChoiceQuestion[];
  openEnded: OpenEndedQuestion[];
  transformTitle?: string;
  transformABuA: TransformQuestion[];
  translations: TranslationQuestion[];
  acceptedAlternatives: string[];
  commonMistakes: CommonMistake[];
  aiPromptNote: string;
  footerNote: string;
}
