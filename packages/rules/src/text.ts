/** Shared text-analysis helpers used by content & readability rules. */

export function words(text: string): string[] {
  return text.match(/[A-Za-z0-9']+/g) ?? [];
}

export function sentences(text: string): string[] {
  return text
    .split(/(?<=[.!?])\s+/)
    .map((s) => s.trim())
    .filter(Boolean);
}

/** Approximate syllable count for a single word (heuristic). */
export function syllables(word: string): number {
  const w = word.toLowerCase().replace(/[^a-z]/g, "");
  if (w.length <= 3) return 1;
  const groups = w
    .replace(/(?:[^laeiouy]es|ed|[^laeiouy]e)$/, "")
    .replace(/^y/, "")
    .match(/[aeiouy]{1,2}/g);
  return Math.max(1, groups?.length ?? 1);
}

/**
 * Flesch Reading Ease. Higher is easier (0-100+).
 * 60-70 is plain English; below 30 is very difficult.
 */
export function fleschReadingEase(text: string): number {
  const w = words(text);
  const s = sentences(text);
  if (w.length === 0 || s.length === 0) return 100;
  const syl = w.reduce((sum, word) => sum + syllables(word), 0);
  return 206.835 - 1.015 * (w.length / s.length) - 84.6 * (syl / w.length);
}

export function keywordDensity(text: string, keyword: string): number {
  const all = words(text.toLowerCase());
  if (all.length === 0) return 0;
  const kw = keyword.toLowerCase().trim();
  if (!kw) return 0;
  const kwWords = kw.split(/\s+/);
  let hits = 0;
  for (let i = 0; i <= all.length - kwWords.length; i++) {
    if (kwWords.every((k, j) => all[i + j] === k)) hits++;
  }
  return (hits * kwWords.length) / all.length;
}

const PASSIVE = /\b(?:am|is|are|was|were|be|been|being)\b\s+\w+(?:ed|en)\b/gi;
const PASSIVE_IRREGULAR = /\b(?:am|is|are|was|were|be|been|being)\b\s+(?:taken|known|shown|thrown|written|broken|driven|given|spoken|forgotten)\b/gi;

export function passiveSentenceRatio(text: string): number {
  const s = sentences(text);
  if (s.length === 0) return 0;
  const passiveRe = /(?:am|is|are|was|were|be|been|being)\b\s+(?:\w+(?:ed|en)|taken|known|shown|thrown|written|broken|driven|given|spoken|forgotten)\b/gi;
  const passive = s.filter((sentence) => passiveRe.test(sentence)).length;
  return passive / s.length;
}

const TRANSITIONS = new Set([
  "however",
  "therefore",
  "moreover",
  "furthermore",
  "consequently",
  "meanwhile",
  "nevertheless",
  "additionally",
  "similarly",
  "finally",
  "instead",
  "thus",
  "hence",
  "accordingly",
  "besides",
  "although",
  "because",
  "since",
]);

export function transitionSentenceRatio(text: string): number {
  const s = sentences(text);
  if (s.length === 0) return 0;
  const withTransition = s.filter((sentence) =>
    words(sentence).some((w) => TRANSITIONS.has(w.toLowerCase())),
  ).length;
  return withTransition / s.length;
}
