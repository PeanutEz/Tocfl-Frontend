const TONE_MAP: Record<string, [string, number]> = {
  ā: ["a", 1], á: ["a", 2], ǎ: ["a", 3], à: ["a", 4],
  ē: ["e", 1], é: ["e", 2], ě: ["e", 3], è: ["e", 4],
  ī: ["i", 1], í: ["i", 2], ǐ: ["i", 3], ì: ["i", 4],
  ō: ["o", 1], ó: ["o", 2], ǒ: ["o", 3], ò: ["o", 4],
  ū: ["u", 1], ú: ["u", 2], ǔ: ["u", 3], ù: ["u", 4],
  ǖ: ["v", 1], ǘ: ["v", 2], ǚ: ["v", 3], ǜ: ["v", 4],
  ü: ["v", 0],
};

function stripToneMarks(input: string): string {
  let out = "";
  for (const ch of input.toLowerCase()) {
    const mapped = TONE_MAP[ch];
    if (mapped) {
      out += mapped[0];
    } else if (ch === "ü") {
      out += "v";
    } else {
      out += ch;
    }
  }
  return out;
}

function pinyinToNumbered(input: string): string {
  const words = input.trim().toLowerCase().split(/\s+/);
  return words
    .map((word) => {
      let tone = 0;
      let base = "";
      for (const ch of word) {
        const mapped = TONE_MAP[ch];
        if (mapped) {
          base += mapped[0];
          if (mapped[1] > 0) tone = mapped[1];
        } else {
          base += ch;
        }
      }
      return tone > 0 ? `${base}${tone}` : base;
    })
    .join(" ");
}

function normalizePlainPinyin(input: string): string {
  return stripToneMarks(input)
    .replace(/[1-5]/g, "")
    .replace(/[^a-zv\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export function compactPinyin(input: string): string {
  return normalizePlainPinyin(input).replace(/\s+/g, "");
}

function normalizeNumberedPinyin(input: string): string {
  return pinyinToNumbered(input)
    .replace(/[^a-zv1-5\s]/g, "")
    .replace(/\s+/g, " ")
    .trim();
}

export type ToneMode = "plain" | "numbered";

export function checkPinyinMatch(
  userInput: string,
  targetPinyin: string,
  mode: ToneMode = "plain"
): boolean {
  const trimmed = userInput.trim();
  if (!trimmed) return false;

  // Support slash-separated variants like "Táiwān" or "tā"
  const variants = targetPinyin.split("/").map((v) => v.trim());

  for (const variant of variants) {
    if (mode === "plain") {
      const uCompact = compactPinyin(trimmed);
      const tCompact = compactPinyin(variant);
      if (uCompact && uCompact === tCompact) return true;
    } else {
      const uNum = normalizeNumberedPinyin(trimmed).replace(/\s+/g, "");
      const tNum = normalizeNumberedPinyin(variant).replace(/\s+/g, "");
      if (uNum && uNum === tNum) return true;
      // Also accept exact tone marks if typed directly
      if (
        trimmed.toLowerCase().replace(/\s+/g, "") ===
        variant.toLowerCase().replace(/\s+/g, "")
      ) {
        return true;
      }
    }
  }
  return false;
}

export function getExpectedInput(targetPinyin: string, mode: ToneMode): string {
  const primary = targetPinyin.split("/")[0].trim();
  if (mode === "numbered") {
    return normalizeNumberedPinyin(primary);
  }
  return normalizePlainPinyin(primary);
}
