import { describe, expect, it } from "vitest";
import {
  fleschReadingEase,
  keywordDensity,
  passiveSentenceRatio,
  sentences,
  syllables,
  transitionSentenceRatio,
  words,
} from "./text.js";

describe("words", () => {
  it("splits text into words", () => {
    expect(words("hello world")).toEqual(["hello", "world"]);
  });

  it("handles contractions", () => {
    expect(words("don't")).toEqual(["don't"]);
  });
});

describe("sentences", () => {
  it("splits on sentence boundaries", () => {
    expect(sentences("Hello. World! Is this?")).toHaveLength(3);
  });
});

describe("syllables", () => {
  it("counts syllables", () => {
    expect(syllables("hello")).toBe(2);
    expect(syllables("the")).toBe(1);
  });
});

describe("fleschReadingEase", () => {
  it("returns a high score for simple text", () => {
    const score = fleschReadingEase("The cat sat on the mat. It was happy.");
    expect(score).toBeGreaterThan(80);
  });

  it("returns a lower score for complex text", () => {
    const score = fleschReadingEase(
      "Notwithstanding the aforementioned circumstances, the aforementioned paradigm shift necessitates a comprehensive re-evaluation.",
    );
    expect(score).toBeLessThan(30);
  });
});

describe("keywordDensity", () => {
  it("returns the density as a ratio", () => {
    const d = keywordDensity("seo tips and seo tricks for better seo", "seo");
    expect(d).toBeGreaterThan(0.2);
    expect(d).toBeLessThan(0.5);
  });

  it("returns 0 for empty text", () => {
    expect(keywordDensity("", "seo")).toBe(0);
  });
});

describe("passiveSentenceRatio", () => {
  it("detects passive voice", () => {
    const r = passiveSentenceRatio("The ball was thrown by John. The cat sat.");
    expect(r).toBeGreaterThan(0);
  });
});

describe("transitionSentenceRatio", () => {
  it("detects transition words", () => {
    const r = transitionSentenceRatio("However, it was fine. The end.");
    expect(r).toBeGreaterThan(0.3);
  });
});
