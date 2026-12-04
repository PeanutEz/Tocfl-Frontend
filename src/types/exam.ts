// Kiểu dữ liệu của public/data/exams/*.json (chuyển từ Maomi Dictionary sang).

export type ExamOption = { label: string; text?: string; image?: string };

export type ReadingQuestion = {
  id: number;
  type: string; // "text_choice" | "image_choice"
  passage_zh?: string;
  question_image?: string;
  question_zh: string;
  question_vn?: string;
  options: ExamOption[];
  correctAnswer: string;
  explanation: string;
};

export type ReadingSection = {
  part_name: string;
  description_zh: string;
  questions: ReadingQuestion[];
};

export type ListeningQuestion = {
  id: number;
  part: number;
  audio: string;
  question_image?: string;
  options: ExamOption[];
  correctAnswer: string;
  transcript?: string;
  explanation?: string;
};

export type Exam = {
  id: string;
  title: string;
  description: string;
  reading: ReadingSection[];
  listening: ListeningQuestion[];
};
