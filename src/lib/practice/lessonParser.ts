import fs from "fs";
import path from "path";

export interface VocabItem {
  id: string;
  hanzi: string;
  pinyin: string;
  meaning: string;
  radicalTip: string;
  example: string;
  part: 1 | 2;
}

export interface DialogueLine {
  id: string;
  speaker: string;
  hanzi: string;
  pinyin: string;
  vietnamese: string;
}

export interface CharacterInfo {
  name: string;
  sinoVietnamese: string;
  intro: string;
}

export interface PatternRow {
  pattern: string;
  meaning: string;
}

export interface GrammarQuizItem {
  id: string;
  topic: string;
  prompt: string;
  hint: string;
  options: string[];
  answer: string;
  explanation: string;
}

export interface LessonData {
  title: string;
  subtitle: string;
  note: string;
  selfIntro: {
    question: string;
    template: string;
    shortTemplate: string;
    countries: string[];
    patterns: PatternRow[];
  };
  characters: CharacterInfo[];
  vocabPart1: VocabItem[];
  vocabPart2: VocabItem[];
  allVocab: VocabItem[];
  introPatterns: PatternRow[];
  dialogue1: {
    title: string;
    lines: DialogueLine[];
  };
  dialogue2: {
    title: string;
    lines: DialogueLine[];
  };
  reviewDialogue: DialogueLine[];
  grammarSections: {
    id: string;
    title: string;
    summary: string;
    examples: string[];
    note?: string;
  }[];
  quizzes: GrammarQuizItem[];
}

function parseMarkdownTable(sectionText: string): string[][] {
  const lines = sectionText.split(/\r?\n/);
  const rows: string[][] = [];
  let inTable = false;

  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (line.startsWith("|") && line.endsWith("|")) {
      const cells = line
        .slice(1, -1)
        .split("|")
        .map((c) => c.trim());
      // Skip separator row |---|---|
      if (cells.every((c) => /^:?-+:?$/.test(c))) {
        inTable = true;
        continue;
      }
      if (!inTable) {
        // Header row
        inTable = true;
        continue;
      }
      rows.push(cells);
    } else if (inTable && line === "") {
      break;
    }
  }
  return rows;
}

function extractSection(md: string, startHeading: string, endHeading?: string): string {
  const startIdx = md.indexOf(startHeading);
  if (startIdx === -1) return "";
  const afterStart = md.slice(startIdx + startHeading.length);
  if (!endHeading) return afterStart;
  const endIdx = afterStart.indexOf(endHeading);
  return endIdx === -1 ? afterStart : afterStart.slice(0, endIdx);
}

function parseDialogue(block: string, prefix: string): DialogueLine[] {
  const lines = block.split(/\r?\n/).map((l) => l.trim());
  const result: DialogueLine[] = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];
    const match = line.match(/^\*\*(.+?)：\*\*\s*(.+)$/);
    if (match) {
      const speaker = match[1].trim();
      const hanzi = match[2].trim();
      let pinyin = "";
      let vietnamese = "";

      if (i + 1 < lines.length && lines[i + 1].startsWith("*") && lines[i + 1].endsWith("*")) {
        pinyin = lines[i + 1].slice(1, -1).trim();
        i++;
      }
      if (
        i + 1 < lines.length &&
        lines[i + 1] &&
        !lines[i + 1].startsWith("**") &&
        !lines[i + 1].startsWith("---")
      ) {
        vietnamese = lines[i + 1].trim();
        i++;
      }

      result.push({
        id: `${prefix}-${result.length + 1}`,
        speaker,
        hanzi,
        pinyin,
        vietnamese,
      });
    }
    i++;
  }

  return result;
}

export function loadLesson1(): LessonData {
  const filePath = path.join(process.cwd(), "src", "data", "practice", "Lesson-1.md");
  const md = fs.readFileSync(filePath, "utf-8");

  const titleMatch = md.match(/^#\s+(.+)$/m);
  const subtitleMatch = md.match(/^\*\*(.+?)\*\*(.*)$/m);
  const noteMatch = md.match(/^>\s*Ghi chú:\s*(.+)$/m);

  // Section 1: Tự giới thiệu
  const sec1 = extractSection(md, "## 1. Tự giới thiệu (自我介紹)", "## 2. Nhân vật");
  const sec1QuestionMatch = sec1.match(/Câu hỏi:\s*\*\*(.+?)\*\*\s*\((.+?)\)/);
  const sec1TemplateMatch = sec1.match(/^>\s*(.+)$/m);
  const sec1ShortMatch = sec1.match(/Mẫu ngắn:\s*(.+)$/m);
  const sec1CountriesMatch = sec1.match(/\*\*Quốc gia gợi ý:\*\*\s*(.+)$/m);
  const sec1Patterns = parseMarkdownTable(sec1).map((r) => ({
    pattern: r[0] || "",
    meaning: r[1] || "",
  }));

  // Section 2: Nhân vật
  const sec2 = extractSection(md, "## 2. Nhân vật", "## 3. Phần 1");
  const characters: CharacterInfo[] = parseMarkdownTable(sec2).map((r) => ({
    name: r[0] || "",
    sinoVietnamese: r[1] || "",
    intro: r[2] || "",
  }));

  // Section 3: Phần 1
  const sec31 = extractSection(md, "### 3.1. Từ vựng", "### 3.2. Mẫu câu giới thiệu");
  const vocabPart1: VocabItem[] = parseMarkdownTable(sec31).map((r, idx) => ({
    id: `p1-${idx + 1}`,
    hanzi: r[0] || "",
    pinyin: r[1] || "",
    meaning: r[2] || "",
    radicalTip: r[3] || "",
    example: r[4] || "",
    part: 1,
  }));

  const sec32 = extractSection(md, "### 3.2. Mẫu câu giới thiệu", "### 3.3. Hội thoại 1");
  const introPatterns: PatternRow[] = parseMarkdownTable(sec32).map((r) => ({
    pattern: r[0] || "",
    meaning: r[1] || "",
  }));

  const sec33 = extractSection(md, "### 3.3. Hội thoại 1: Đón ở sân bay", "## 4. Phần 2");
  const dialogue1Lines = parseDialogue(sec33, "d1");

  // Section 4: Phần 2
  const sec41 = extractSection(md, "### 4.1. Từ vựng", "### 4.2. Hội thoại 2");
  const vocabPart2: VocabItem[] = parseMarkdownTable(sec41).map((r, idx) => ({
    id: `p2-${idx + 1}`,
    hanzi: r[0] || "",
    pinyin: r[1] || "",
    meaning: r[2] || "",
    radicalTip: r[3] || "",
    example: r[4] || "",
    part: 2,
  }));

  const sec42 = extractSection(md, "### 4.2. Hội thoại 2: Uống trà", "## 5. Ngữ pháp");
  const dialogue2Lines = parseDialogue(sec42, "d2");

  // Section 6.3: Review dialogue
  const reviewDialogue: DialogueLine[] = [
    {
      id: "rev-1",
      speaker: "開文",
      hanzi: "你好，我姓王，叫開文，我是美國人。你呢？",
      pinyin: "Nǐ hǎo, wǒ xìng Wáng, jiào Kāiwén, wǒ shì Měiguó rén. Nǐ ne?",
      vietnamese: "Chào bạn, tôi họ Vương, tên Khai Văn, tôi là người Mỹ. Còn bạn thì sao?",
    },
    {
      id: "rev-2",
      speaker: "美月",
      hanzi: "我叫國生美月，我是日本人。",
      pinyin: "Wǒ jiào Guóshēng Měiyuè, wǒ shì Rìběn rén.",
      vietnamese: "Tôi tên là Quốc Sinh Mỹ Nguyệt, tôi là người Nhật Bản.",
    },
  ];

  // Grammar summary extracted cleanly from Section 5 (no emoji)
  const grammarSections = [
    {
      id: "g-a-bu-a",
      title: "1. Câu hỏi chính phản (A 不 A)",
      summary: "Động từ / Tính từ + 不 + Động từ / Tính từ. Với động từ 2 âm tiết thường chỉ lặp chữ đầu (X不XY), ví dụ: 喜歡 → 喜不喜歡.",
      examples: [
        "王先生要不要喝咖啡？ (Anh Vương có muốn uống cà phê không?)",
        "這是不是烏龍茶？ (Đây có phải trà Ô Long không?)",
        "臺灣人喜不喜歡喝茶？ (Người Đài Loan có thích uống trà không?)",
      ],
      note: "Chú ý: Dạng V不V và trợ từ nghi vấn 嗎 không được dùng chung trong cùng một câu.",
    },
    {
      id: "g-ma",
      title: "2. Câu hỏi với trợ từ 嗎",
      summary: "Đặt 嗎 ở cuối câu khẳng định hoặc câu phủ định để tạo câu hỏi có/không.",
      examples: [
        "你好嗎？ (Bạn khỏe không?)",
        "你來接我們嗎？ (Anh đến đón chúng tôi phải không?)",
        "你不是臺灣人嗎？ (Bạn không phải người Đài Loan sao?)",
      ],
    },
    {
      id: "g-answer",
      title: "3. Cách trả lời khẳng định & phủ định",
      summary: "Trả lời khẳng định lặp lại động từ chính (是 / 來 / 喜歡). Trả lời phủ định dùng 不 + động từ hoặc 不是.",
      examples: [
        "他是不是臺灣人？ → 是，他是臺灣人。",
        "他要不要喝咖啡？ → 不要。",
        "你姓陳嗎？ → 不，我不姓陳。(姓 và 叫 phải đi kèm tân ngữ khi phủ định)",
      ],
    },
    {
      id: "g-hen",
      title: "4. Phó từ mức độ 很",
      summary: "Cấu trúc S + 很 + Động từ trạng thái (Vs). Thường dùng để câu tự nhiên hơn hoặc nhấn mạnh mức độ.",
      examples: [
        "我很好。 (Tôi rất khỏe.)",
        "烏龍茶很好喝。 (Trà Ô Long uống rất ngon.)",
        "他很喜歡臺灣。 (Anh ấy rất thích Đài Loan.)",
      ],
    },
    {
      id: "g-ne",
      title: "5. Câu hỏi tỉnh lược với 呢",
      summary: "Dùng để hỏi ngược lại dựa trên ngữ cảnh trước đó: S1 + V + O，S2 呢？ hoặc S + V + O1，O2 呢？",
      examples: [
        "我是越南人，你呢？ (Tôi là người Việt Nam, còn bạn thì sao?)",
        "你喜歡喝茶，咖啡呢？ (Bạn thích uống trà, còn cà phê thì sao?)",
        "陳小姐來臺北，王先生呢？ (Chị Trần đến Đài Bắc, còn anh Vương thì sao?)",
      ],
    },
  ];

  // Interactive quizzes built directly from Lesson-1.md exercises
  const quizzes: GrammarQuizItem[] = [
    {
      id: "q1",
      topic: "Dạng A不A",
      prompt: "李明華 ____ 不 ____ 美國人？",
      hint: "Câu gợi ý: 李明華是美國人。",
      options: ["是 ... 是", "來 ... 來", "喝 ... 喝", "要 ... 要"],
      answer: "是 ... 是",
      explanation: "Động từ chính là 是 (là), dạng câu hỏi A不A là 是不是.",
    },
    {
      id: "q2",
      topic: "Dạng A不A",
      prompt: "陳月美 ____ 不 ____ 臺灣？",
      hint: "Câu gợi ý: 陳月美來臺灣。",
      options: ["來 ... 來", "是 ... 是", "叫 ... 叫", "姓 ... 姓"],
      answer: "來 ... 來",
      explanation: "Động từ chính là 來 (đến), dạng A不A là 來不來.",
    },
    {
      id: "q3",
      topic: "Dạng A不A (2 âm tiết)",
      prompt: "王先生 ____ 喝咖啡？",
      hint: "Câu gợi ý: 王先生喜歡喝咖啡。",
      options: ["喜不喜歡", "喜歡不喜歡嗎", "不喜歡嗎", "是不是喜歡嗎"],
      answer: "喜不喜歡",
      explanation: "Động từ 2 âm tiết 喜歡 dùng dạng X不XY là 喜不喜歡, và không dùng kèm 嗎.",
    },
    {
      id: "q4",
      topic: "Quy tắc dùng 嗎",
      prompt: "Câu nào sau đây đúng ngữ pháp?",
      hint: "Nhớ quy tắc giữa V不V và 嗎.",
      options: [
        "你要喝茶嗎？",
        "這是不是茶嗎？",
        "你們要不要喝烏龍茶嗎？",
        "他喝不喝咖啡嗎？",
      ],
      answer: "你要喝茶嗎？",
      explanation: "Không dùng đồng thời dạng A不A (是不是, 要不要, 喝不喝) và trợ từ 嗎 trong cùng một câu.",
    },
    {
      id: "q5",
      topic: "Phủ định 姓 / 叫",
      prompt: "A: 你姓陳嗎？ — Cách trả lời phủ định tự nhiên nhất là gì?",
      hint: "Lưu ý quy tắc đặc biệt của động từ 姓 và 叫.",
      options: ["不，我不姓陳。", "不姓。", "不，我姓。", "不要姓陳。"],
      answer: "不，我不姓陳。",
      explanation: "姓 và 叫 là 2 động từ đặc biệt; khi phủ định phải đi kèm từ được phủ định (我不姓陳).",
    },
    {
      id: "q6",
      topic: "Câu hỏi với 呢",
      prompt: "你不喝咖啡，________？",
      hint: "Cấu trúc cùng chủ ngữ, khác tân ngữ (hỏi về trà).",
      options: ["茶呢", "茶嗎", "喝不喝呢", "茶很好喝"],
      answer: "茶呢",
      explanation: "Cấu trúc S + V + O1，O2 呢？ dùng để hỏi tiếp về đối tượng thứ hai (茶呢？).",
    },
    {
      id: "q7",
      topic: "Đọc hiểu Hội thoại 1",
      prompt: "Trong Hội thoại 1 (Đón ở sân bay), ai là người ra sân bay đón陳月美 và 王開文?",
      hint: "Xem lại lời thoại tự giới thiệu trong Hội thoại 1.",
      options: ["李明華", "王開文", "陳月美", "國生美月"],
      answer: "李明華",
      explanation: "明華 hỏi '請問你是陳月美小姐嗎？' và 月美 cảm ơn '謝謝你來接我們。'",
    },
    {
      id: "q8",
      topic: "Đọc hiểu Hội thoại 2",
      prompt: "Trong Hội thoại 2 (Uống trà), 王開文 là người nước nào và thích uống gì?",
      hint: "Đọc kỹ đoạn đối thoại khi 明華 mời uống trà và cà phê.",
      options: [
        "Người Mỹ, thích uống trà",
        "Người Nhật, thích uống cà phê",
        "Người Đài Loan, thích uống trà Ô Long",
        "Người Việt Nam, không uống trà",
      ],
      answer: "Người Mỹ, thích uống trà",
      explanation: "開文 nói '我是美國人。' và '我不喝咖啡，我喜歡喝茶。'",
    },
  ];

  // Deduplicate vocab if needed for combined list
  const seen = new Set<string>();
  const allVocab: VocabItem[] = [];
  for (const item of [...vocabPart1, ...vocabPart2]) {
    if (!seen.has(item.hanzi)) {
      seen.add(item.hanzi);
      allVocab.push(item);
    }
  }

  return {
    title: titleMatch ? titleMatch[1].trim() : "第一課：歡迎你來台灣",
    subtitle: subtitleMatch
      ? `${subtitleMatch[1].trim()}${subtitleMatch[2]?.trim() ? ` ${subtitleMatch[2].trim()}` : ""}`
      : "Bài 1: Chào mừng bạn đến Đài Loan (chữ phồn thể)",
    note: noteMatch ? noteMatch[1].trim() : "",
    selfIntro: {
      question: sec1QuestionMatch
        ? `${sec1QuestionMatch[1]} (${sec1QuestionMatch[2]})`
        : "A 幾歲？ (Bạn A bao nhiêu tuổi?)",
      template: sec1TemplateMatch ? sec1TemplateMatch[1].trim() : "",
      shortTemplate: sec1ShortMatch ? sec1ShortMatch[1].trim() : "",
      countries: sec1CountriesMatch
        ? sec1CountriesMatch[1].split(",").map((s) => s.trim())
        : [],
      patterns: sec1Patterns,
    },
    characters,
    vocabPart1,
    vocabPart2,
    allVocab,
    introPatterns,
    dialogue1: {
      title: "Hội thoại 1: Đón ở sân bay",
      lines: dialogue1Lines,
    },
    dialogue2: {
      title: "Hội thoại 2: Uống trà",
      lines: dialogue2Lines,
    },
    reviewDialogue,
    grammarSections,
    quizzes,
  };
}
