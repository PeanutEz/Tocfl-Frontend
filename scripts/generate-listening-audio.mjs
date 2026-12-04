import { mkdir, readFile, rm, stat, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { EdgeTTS } from "node-edge-tts";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const examPath = path.join(root, "public", "data", "exams", "A_3.json");
const outputDir = path.join(root, "public", "audio", "Test_03");
const tempDir = path.join(root, ".tmp-listening-tts");

// Giọng chuẩn Đài Loan đồng nhất với Maomi Từ điển và Practice
const FEMALE_VOICE = "zh-TW-HsiaoChenNeural";
const MALE_VOICE = "zh-TW-YunJheNeural";
const OUTPUT_FORMAT = "audio-24khz-96kbitrate-mono-mp3";
const RATE = "-10%";

const force = process.argv.includes("--force");

/**
 * Tạo đoạn im lặng MP3 chuẩn MPEG-2 Layer 3, 24kHz, 96kbps, mono (24ms / frame, 288 bytes / frame).
 * Khớp hoàn toàn với định dạng audio-24khz-96kbitrate-mono-mp3 của Edge TTS.
 */
function makeSilenceMp3(durationMs) {
  const frameBytes = 288;
  const frameCount = Math.max(1, Math.round(durationMs / 24));
  const frame = Buffer.alloc(frameBytes, 0);
  // MPEG-2 (id=0), Layer III (layer=01), no CRC (1) -> 0xFF 0xF3
  // Bitrate 96kbps for MPEG2 L3 (index 10 = 0b1010), 24kHz (0b01), padding=0, private=0 -> 0xA4
  // Mono (channel mode 11), etc. -> 0xC4
  frame[0] = 0xff;
  frame[1] = 0xf3;
  frame[2] = 0xa4;
  frame[3] = 0xc4;
  return Buffer.concat(Array.from({ length: frameCount }, () => frame));
}

const PAUSE_SHORT = makeSilenceMp3(450);
const PAUSE_LONG = makeSilenceMp3(750);

/** Strip ID3v2 header if present so concatenated MP3 segments stay clean. */
function stripId3(buf) {
  if (buf.length > 10 && buf[0] === 0x49 && buf[1] === 0x44 && buf[2] === 0x33) {
    const size =
      ((buf[6] & 0x7f) << 21) |
      ((buf[7] & 0x7f) << 14) |
      ((buf[8] & 0x7f) << 7) |
      (buf[9] & 0x7f);
    return buf.subarray(10 + size);
  }
  return buf;
}

function sleep(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

async function synthesizeToBuffer(text, voice, tempFile) {
  for (let attempt = 1; attempt <= 4; attempt++) {
    try {
      const tts = new EdgeTTS({
        voice,
        lang: "zh-TW",
        outputFormat: OUTPUT_FORMAT,
        rate: RATE,
        timeout: 25000,
      });
      await tts.ttsPromise(text, tempFile);
      const buf = await readFile(tempFile);
      await rm(tempFile, { force: true });
      if (buf.length < 200) throw new Error("Empty MP3 buffer");
      return stripId3(buf);
    } catch (err) {
      await rm(tempFile, { force: true }).catch(() => {});
      if (attempt === 4) throw err;
      await sleep(attempt * 1200);
    }
  }
  throw new Error("Unreachable");
}

/**
 * Chuyển transcript của 1 câu thành danh sách phân đoạn { voice, text, pauseAfter }.
 * - Phần 1 (câu 1-15): Có câu hỏi + (A)(B)(C). Dùng cả nam & nữ trong mỗi câu (câu lẻ: Nam hỏi, Nữ đọc A/B/C; câu chẵn: Nữ hỏi, Nam đọc A/B/C).
 * - Phần 2, 3, 4 (câu 16-50): Phân đúng vai 男 (YunJhe) / 女 (HsiaoChen), và câu hỏi 問： đọc rõ ràng sau khoảng lặng.
 */
function buildSegments(q) {
  const lines = q.transcript
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (q.part === 1) {
    const askVoice = q.id % 2 === 1 ? MALE_VOICE : FEMALE_VOICE;
    const optVoice = q.id % 2 === 1 ? FEMALE_VOICE : MALE_VOICE;
    return lines.map((line, idx) => {
      // Đọc rõ nhãn lựa chọn (A) -> "A，"
      const spoken = line.replace(/^\(([A-D])\)\s*/, "$1，");
      return {
        voice: idx === 0 ? askVoice : optVoice,
        text: spoken,
        pauseAfter: idx === 0 ? PAUSE_LONG : PAUSE_SHORT,
      };
    });
  }

  const segments = [];
  for (let i = 0; i < lines.length; i++) {
    const line = lines[i];
    if (line.startsWith("男：") || line.startsWith("男:")) {
      segments.push({
        voice: MALE_VOICE,
        text: line.slice(2).trim(),
        pauseAfter: PAUSE_SHORT,
      });
    } else if (line.startsWith("女：") || line.startsWith("女:")) {
      segments.push({
        voice: FEMALE_VOICE,
        text: line.slice(2).trim(),
        pauseAfter: PAUSE_SHORT,
      });
    } else if (line.startsWith("問：") || line.startsWith("問:")) {
      // Khoảng lặng dài hơn trước câu hỏi
      if (segments.length > 0) {
        segments[segments.length - 1].pauseAfter = PAUSE_LONG;
      }
      // Giọng hỏi xen kẽ để tự nhiên
      const qVoice = q.id % 2 === 1 ? FEMALE_VOICE : MALE_VOICE;
      segments.push({
        voice: qVoice,
        text: `請問，${line.slice(2).trim()}`,
        pauseAfter: null,
      });
    } else {
      segments.push({
        voice: FEMALE_VOICE,
        text: line,
        pauseAfter: PAUSE_SHORT,
      });
    }
  }
  return segments;
}

async function main() {
  const exam = JSON.parse(await readFile(examPath, "utf8"));
  const questions = exam.listening || [];
  if (questions.length === 0) {
    console.error("Không có câu nghe nào trong A_3.json.");
    process.exit(1);
  }

  await mkdir(outputDir, { recursive: true });
  await mkdir(tempDir, { recursive: true });

  let created = 0;
  let skipped = 0;
  let failed = 0;

  for (const q of questions) {
    const outFile = path.join(outputDir, `q${q.id}.mp3`);
    if (!force) {
      const existing = await stat(outFile).catch(() => null);
      if (existing?.isFile() && existing.size > 1000) {
        skipped++;
        continue;
      }
    }

    try {
      const segments = buildSegments(q);
      const buffers = [];
      for (let si = 0; si < segments.length; si++) {
        const seg = segments[si];
        const tmpFile = path.join(tempDir, `q${q.id}_s${si}.mp3`);
        const segBuf = await synthesizeToBuffer(seg.text, seg.voice, tmpFile);
        buffers.push(segBuf);
        if (si < segments.length - 1 && seg.pauseAfter) {
          buffers.push(seg.pauseAfter);
        }
      }
      await writeFile(outFile, Buffer.concat(buffers));
      created++;
      console.log(`[${created + skipped}/${questions.length}] Đã tạo q${q.id}.mp3 (${segments.length} lượt thoại)`);
    } catch (err) {
      failed++;
      console.error(`Lỗi q${q.id}.mp3:`, err?.message || err);
    }
  }

  await rm(tempDir, { recursive: true, force: true }).catch(() => {});
  console.log(`Hoàn tất: ${created} mới, ${skipped} đã có, ${failed} lỗi / ${questions.length} câu.`);
  if (failed > 0) process.exitCode = 1;
}

main();
