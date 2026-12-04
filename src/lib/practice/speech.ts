// Đồng bộ hệ thống giọng đọc với Maomi Chinese Dictionary (Tocfl):
// Ưu tiên file MP3 dựng sẵn (giọng zh-TW-HsiaoChenNeural, tốc độ -10%):
// 1. File /audio/words/word-<sha1>.mp3 (dùng chung kho audio của Từ điển, cùng tên miền)
// 2. Web Speech API giọng Đài Loan làm phương án dự phòng.

import { sha1 } from "js-sha1";
import { asset } from "@/lib/data";

let currentAudio: HTMLAudioElement | null = null;
let currentRequestId = 0;

function isSpeechSupported(): boolean {
  return typeof window !== "undefined" && "speechSynthesis" in window;
}

if (isSpeechSupported()) {
  window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
}

function cleanSpeechText(text: string): string {
  return text
    .replace(/<br\s*\/?>/gi, " ")
    .replace(/<[^>]+>/g, "")
    .replace(/[【】（）()：:]/g, " ")
    .trim();
}

export function stopSpeaking(): void {
  currentRequestId += 1;
  if (currentAudio) {
    currentAudio.onended = null;
    currentAudio.onerror = null;
    currentAudio.pause();
    currentAudio.currentTime = 0;
    currentAudio = null;
  }
  if (isSpeechSupported()) {
    window.speechSynthesis.cancel();
  }
}

function speakWithBrowser(text: string, rate = 1): void {
  if (!isSpeechSupported()) return;

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.lang = "zh-TW";
  // MP3 dựng sẵn ở -10%, nên tốc độ mặc định trên trình duyệt lấy 0.85 * rate cho đồng đều
  utterance.rate = Math.min(2, Math.max(0.5, 0.85 * rate));
  utterance.pitch = 1;

  const voices = window.speechSynthesis.getVoices();
  const taiwanVoices = voices.filter((v) => /(^|[-_])tw($|[-_])/i.test(v.lang));
  const preferred =
    taiwanVoices.find((v) =>
      ["Google", "Microsoft", "Yating", "Premium"].some((name) => v.name.includes(name)),
    ) ??
    taiwanVoices[0] ??
    voices.find((v) => v.lang.toLowerCase().startsWith("zh"));
  if (preferred) utterance.voice = preferred;

  window.speechSynthesis.speak(utterance);
}

function tryPlayUrl(
  url: string,
  rate: number,
  requestId: number,
  onFail: () => void,
): void {
  const audio = new Audio(url);
  audio.playbackRate = Math.min(2, Math.max(0.5, rate));
  currentAudio = audio;

  const handleFail = () => {
    if (currentRequestId !== requestId || currentAudio !== audio) return;
    currentAudio = null;
    audio.onended = null;
    audio.onerror = null;
    onFail();
  };

  audio.onended = () => {
    if (currentAudio === audio) currentAudio = null;
  };
  audio.onerror = handleFail;
  audio.play().catch(handleFail);
}

/**
 * Phát âm từ hoặc đoạn văn tiếng Trung với giọng chuẩn giống Maomi Dictionary.
 * @param text Chuỗi chữ Hán cần đọc
 * @param rate Hệ số tốc độ phát (mặc định 1 = chuẩn theo MP3 từ điển, 0.75 = chậm)
 */
export function speakChinese(text: string, rate = 1): boolean {
  if (!text || typeof window === "undefined") return false;
  stopSpeaking();

  const cleanedText = cleanSpeechText(text);
  if (!cleanedText) return false;

  const requestId = currentRequestId;
  const filename = `word-${sha1(cleanedText)}.mp3`;
  tryPlayUrl(asset(`audio/words/${filename}`), rate, requestId, () => {
    speakWithBrowser(cleanedText, rate);
  });

  return true;
}
