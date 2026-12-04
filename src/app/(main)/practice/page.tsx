import type { Metadata } from "next";
import { loadLesson1 } from "@/lib/practice/lessonParser";
import { PracticeApp } from "@/components/practice/PracticeApp";

export const metadata: Metadata = {
  title: "Luyện tập · Maomi Chinese · NUTN",
  description: "Luyện gõ chữ Hán theo pinyin, luyện đọc theo cấp độ và làm đề thi thử TOCFL.",
};

/** "/practice/": khu Luyện tập. Bài 1 (Lesson-1.md) được đọc lúc build rồi truyền xuống client. */
export default function PracticePage() {
  const lesson = loadLesson1();
  return <PracticeApp lesson={lesson} />;
}
