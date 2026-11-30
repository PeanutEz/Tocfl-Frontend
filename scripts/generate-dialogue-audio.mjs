import { mkdir, readFile, rm, stat } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EdgeTTS } from "node-edge-tts";
import { sha1 } from "js-sha1";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const dialoguesPath = path.join(root, "public", "data", "dialogues.json");
const outputDirectory = path.join(root, "public", "audio", "dialogues");

// Giọng chuẩn Đài Loan (zh-TW) đồng nhất với từ điển: nữ HsiaoChen, nam YunJhe.
const VOICES = {
  female: "zh-TW-HsiaoChenNeural",
  male: "zh-TW-YunJheNeural",
};

const concurrency = 3;
const maxAttempts = 3;
const limitIndex = process.argv.indexOf("--limit");
const limit = limitIndex === -1 ? undefined : Number(process.argv[limitIndex + 1]);
const dryRun = process.argv.includes("--dry-run");

if (limitIndex !== -1 && (!Number.isInteger(limit) || limit < 1)) {
  throw new Error("Giới hạn phải là số nguyên dương, ví dụ: --limit 10");
}

function cleanText(text) {
  return text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/[【】（）()：:]/g, " ")
    .trim();
}

function audioFilename(gender, text) {
  return `line-${gender}-${sha1(text)}.mp3`;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function loadItems() {
  const dialogues = JSON.parse(await readFile(dialoguesPath, "utf8"));
  const map = new Map();

  const add = (gender, raw) => {
    if (typeof raw !== "string") return;
    const text = cleanText(raw);
    if (!text) return;
    const g = gender === "male" ? "male" : "female";
    const key = `${g}:${text}`;
    if (!map.has(key)) map.set(key, { gender: g, text });
  };

  for (const d of dialogues) {
    for (const line of d.content ?? []) {
      add(line.gender, line.zh);
    }
    if (d.reading?.paragraph?.zh) {
      add("female", d.reading.paragraph.zh);
    }
  }

  const all = [...map.values()];
  return limit ? all.slice(0, limit) : all;
}

const items = await loadItems();
if (items.length === 0) throw new Error(`Không tìm thấy nội dung hội thoại trong ${dialoguesPath}`);

if (dryRun) {
  const maleCount = items.filter((i) => i.gender === "male").length;
  const femaleCount = items.length - maleCount;
  console.log(`Tìm thấy ${items.length} câu cần tạo (${femaleCount} nữ, ${maleCount} nam)${limit ? ` [giới hạn ${limit}]` : ""}.`);
  console.log(
    items
      .slice(0, 10)
      .map((i) => `[${i.gender}] ${i.text}`)
      .join("\n"),
  );
  process.exit(0);
}

await mkdir(outputDirectory, { recursive: true });

let nextIndex = 0;
let completed = 0;
let generated = 0;
let skipped = 0;
let failed = 0;

function report(status, item) {
  completed += 1;
  if (completed % 25 === 0 || completed === items.length || status === "Thất bại") {
    console.log(`${completed}/${items.length} ${status} [${item.gender}]: ${item.text.slice(0, 40)}`);
  }
}

async function processItem(item, ttsMap) {
  const outputPath = path.join(outputDirectory, audioFilename(item.gender, item.text));

  try {
    const existing = await stat(outputPath).catch((error) => {
      if (error.code === "ENOENT") return null;
      throw error;
    });
    if (existing && existing.size > 0) {
      skipped += 1;
      report("Bỏ qua", item);
      return;
    }

    const tts = ttsMap[item.gender];
    for (let attempt = 1; attempt <= maxAttempts; attempt += 1) {
      try {
        await tts.ttsPromise(item.text, outputPath);
        generated += 1;
        report("Đã tạo", item);
        return;
      } catch (error) {
        await rm(outputPath, { force: true });
        if (attempt === maxAttempts) throw error;
        const delay = 1000 * 2 ** (attempt - 1);
        await sleep(delay);
      }
    }
  } catch (error) {
    failed += 1;
    report("Thất bại", item);
    console.error(error);
  }
}

async function worker() {
  const ttsMap = {
    female: new EdgeTTS({
      voice: VOICES.female,
      lang: "zh-TW",
      outputFormat: "audio-24khz-96kbitrate-mono-mp3",
      rate: "-10%",
    }),
    male: new EdgeTTS({
      voice: VOICES.male,
      lang: "zh-TW",
      outputFormat: "audio-24khz-96kbitrate-mono-mp3",
      rate: "-10%",
    }),
  };

  while (nextIndex < items.length) {
    const index = nextIndex;
    nextIndex += 1;
    await processItem(items[index], ttsMap);
  }
}

await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, worker));
console.log(`Hoàn tất: ${generated} mới, ${skipped} đã có, ${failed} lỗi trên ${items.length} câu.`);

if (failed > 0) process.exitCode = 1;
