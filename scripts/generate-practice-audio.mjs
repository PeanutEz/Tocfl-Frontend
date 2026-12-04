import { mkdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EdgeTTS } from "node-edge-tts";
import { sha1 } from "js-sha1";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const outputDirectory = path.join(root, "public", "audio", "words");

// Cấu hình giọng đọc giống hệt Maomi Chinese Dictionary (Tocfl/scripts/generate-word-audio.mjs)
const voice = "zh-TW-HsiaoChenNeural";
const concurrency = 4;
const maxAttempts = 3;
const dryRun = process.argv.includes("--dry-run");

function cleanText(text) {
  return text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/[【】（）()：:]/g, " ")
    .trim();
}

function addText(texts, value) {
  if (typeof value !== "string") return;
  const cleaned = cleanText(value);
  if (cleaned && /[\u4e00-\u9fff]/.test(cleaned)) texts.add(cleaned);
}

async function collectReadingTexts(texts) {
  const partFiles = [
    path.join(root, "src", "data", "practice", "readingPassagesA1Part1.ts"),
    path.join(root, "src", "data", "practice", "readingPassagesA1Part2.ts"),
    path.join(root, "src", "data", "practice", "readingPassagesA1Part3.ts"),
    path.join(root, "src", "data", "practice", "readingPassagesA2Part1.ts"),
    path.join(root, "src", "data", "practice", "readingPassagesA2Part2.ts"),
    path.join(root, "src", "data", "practice", "readingPassagesA2Part3.ts"),
  ];

  for (const filePath of partFiles) {
    const content = await readFile(filePath, "utf8");

    // Extract each passage's paragraphs separately so full-passage audio matches ReadingModule
    const blocks = content.split(/paragraphs:\s*\[/).slice(1);
    for (const block of blocks) {
      const endIdx = block.indexOf("newWords:");
      const paraChunk = endIdx >= 0 ? block.slice(0, endIdx) : block;
      const paragraphs = [];
      for (const m of paraChunk.matchAll(/hanzi:\s*"([^"]+)"/g)) {
        const val = m[1].replace(/\\"/g, '"');
        paragraphs.push(val);
        addText(texts, val);
      }
      if (paragraphs.length > 0) {
        addText(texts, paragraphs.join(" "));
      }
    }

    for (const m of content.matchAll(/word:\s*"([^"]+)"/g)) {
      addText(texts, m[1]);
    }
    for (const m of content.matchAll(/statement:\s*"([^"]+)"/g)) {
      if (!/[a-zA-ZÀ-ỹ]/.test(m[1])) {
        addText(texts, m[1]);
      }
    }
    for (const m of content.matchAll(/question:\s*"([^"]+)"/g)) {
      addText(texts, m[1]);
    }
    for (const m of content.matchAll(/modelAnswer:\s*"([^"]+)"/g)) {
      addText(texts, m[1].replace(/\\"/g, '"'));
    }
  }
}

async function collectLesson1Texts(texts) {
  const filePath = path.join(root, "src", "data", "practice", "Lesson-1.md");
  const md = await readFile(filePath, "utf8");
  const lines = md.split(/\r?\n/);

  // Vocab table rows: | Chữ | Pinyin | ... |
  for (const line of lines) {
    const trimmed = line.trim();
    if (trimmed.startsWith("|") && trimmed.endsWith("|")) {
      const cells = trimmed.slice(1, -1).split("|").map((c) => c.trim());
      if (cells.length >= 4 && /[\u4e00-\u9fff]/.test(cells[0]) && !/^[0-9]+$/.test(cells[0])) {
        for (const variant of cells[0].split("/")) {
          addText(texts, variant);
        }
      }
    }
    // Dialogue lines: **明華：** 請問你是陳月美小姐嗎？
    const dlg = trimmed.match(/^\*\*(.+?)：\*\*\s*(.+)$/);
    if (dlg) {
      addText(texts, dlg[2]);
    }
  }
}

function audioFilename(text) {
  return `word-${sha1(text)}.mp3`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

const textSet = new Set();
await collectReadingTexts(textSet);
await collectLesson1Texts(textSet);
const texts = [...textSet];

if (dryRun) {
  console.log(`Tìm thấy ${texts.length} nội dung cần tạo âm thanh:`);
  for (const t of texts) console.log(`  - ${t}`);
  process.exit(0);
}

await mkdir(outputDirectory, { recursive: true });

let nextIndex = 0;
let completed = 0;
let generated = 0;
let skipped = 0;
let failed = 0;

async function processText(text, tts) {
  const outputPath = path.join(outputDirectory, audioFilename(text));
  try {
    const existing = await stat(outputPath).catch((err) => {
      if (err.code === "ENOENT") return null;
      throw err;
    });
    if (existing?.isFile()) {
      skipped += 1;
      completed += 1;
      return;
    }

    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        await tts.ttsPromise(text, outputPath);
        generated += 1;
        completed += 1;
        console.log(`${completed}/${texts.length} Đã tạo: ${text.slice(0, 40)}`);
        return;
      } catch (err) {
        await rm(outputPath, { force: true });
        if (attempt === maxAttempts) throw err;
        await sleep(1000 * 2 ** (attempt - 1));
      }
    }
  } catch (err) {
    failed += 1;
    completed += 1;
    console.error(`${completed}/${texts.length} Thất bại: ${text}`, err?.message ?? err);
  }
}

async function worker() {
  const tts = new EdgeTTS({
    voice,
    lang: "zh-TW",
    outputFormat: "audio-24khz-96kbitrate-mono-mp3",
    rate: "-10%",
  });

  while (nextIndex < texts.length) {
    const idx = nextIndex;
    nextIndex += 1;
    await processText(texts[idx], tts);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, texts.length) }, worker));
console.log(`Hoàn tất: ${generated} mới, ${skipped} đã có, ${failed} lỗi trên tổng ${texts.length} nội dung.`);
if (failed > 0) process.exitCode = 1;
