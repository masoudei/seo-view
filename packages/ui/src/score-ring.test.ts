import { describe, expect, it } from "vitest";
import { computeScoreRing, getScoreColor, getScoreLabel } from "./score-ring.js";

describe("getScoreColor", () => {
  it("returns green for 90+", () => expect(getScoreColor(95)).toBe("#22c55e"));
  it("returns yellow for 70-89", () => expect(getScoreColor(75)).toBe("#eab308"));
  it("returns orange for 50-69", () => expect(getScoreColor(60)).toBe("#f97316"));
  it("returns red for < 50", () => expect(getScoreColor(30)).toBe("#ef4444"));
});

describe("getScoreLabel", () => {
  it("labels correctly", () => {
    expect(getScoreLabel(95)).toBe("Excellent");
    expect(getScoreLabel(75)).toBe("Good");
    expect(getScoreLabel(60)).toBe("Needs Work");
    expect(getScoreLabel(30)).toBe("Poor");
  });
});

describe("computeScoreRing", () => {
  it("computes SVG visual properties", () => {
    const v = computeScoreRing(75, 100, 6);
    expect(v.score).toBe(75);
    expect(v.color).toBe("#eab308");
    expect(v.radius).toBeGreaterThan(0);
    expect(v.circumference).toBeGreaterThan(0);
    expect(v.offset).toBeGreaterThan(0);
  });

  it("clamps score to 0-100", () => {
    expect(computeScoreRing(-10).score).toBe(0);
    expect(computeScoreRing(110).score).toBe(100);
  });
});
