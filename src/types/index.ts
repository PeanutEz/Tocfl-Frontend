// Kiểu dữ liệu cho các file JSON trong public/data.

export type Phrase = { tc: string; py: string; vn: string };

export type Word = {
  word: string;
  pinyin: string;
  ipa?: string;
  hanViet: string;
  image?: string;
  radical: string;
  explanation: string;
  compounds?: Phrase[];
  examples?: Phrase[];
  idiom?: string;
  level?: string;
};

export type Trilingual = { zh: string; py?: string; vn?: string };

export type ChoiceOption = string | { zh?: string; vn?: string };

export type ChoiceQuestion = {
  question: string | Trilingual;
  options: ChoiceOption[];
  correct: number;
};

export type ClozeQuestion = {
  sentence: string | Trilingual;
  options: ChoiceOption[];
  correct: number;
};

export type DialogueLine = {
  sp: string;
  gender: string;
  zh: string;
  py: string;
  vn: string;
};

export type Dialogue = {
  title: string;
  lesson: string;
  level?: string;
  content: DialogueLine[];
  quizzes?: ChoiceQuestion[];
  clozes?: ClozeQuestion[];
  reading?: {
    paragraph: { zh: string; py: string; vn: string };
    questions: ChoiceQuestion[];
  };
};

/** Một chủ đề trong public/data/topics.json: chỉ liệt kê `word` của các từ đã có trong từ điển. */
export type Topic = {
  id: string;
  name: string;
  icon: string; // tên icon lucide-react, ánh xạ trong components/topics/topic-icons.ts
  words: string[];
};

/** Một điểm ngữ pháp trong public/data/grammar.json. */
export type GrammarPoint = {
  id: string;
  level: string; // "TOCFL A1" | "TOCFL A2"
  title: string;
  pattern: string;
  explanation: string; // có thể chứa HTML đơn giản (<br>, <b>)
  examples: Phrase[];
  note?: string;
};

/** Một bộ thủ trong public/data/radicals.json (214 bộ thủ Khang Hi). */
export type RadicalItem = {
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
};
