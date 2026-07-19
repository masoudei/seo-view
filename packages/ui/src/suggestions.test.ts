import { describe, expect, it } from "vitest";
import { formatConfidence, formatSuggestions } from "./suggestions.js";

describe("formatConfidence", () => {
  it("formats high", () => expect(formatConfidence(0.9)).toBe("High"));
  it("formats medium", () => expect(formatConfidence(0.6)).toBe("Medium"));
  it("formats low", () => expect(formatConfidence(0.3)).toBe("Low"));
  it("returns empty for undefined", () => expect(formatConfidence()).toBe(""));
});

describe("formatSuggestions", () => {
  it("formats suggestion items", () => {
    const f = formatSuggestions([
      { title: "Fix title", body: "Add meta title", ruleId: "meta/title", confidence: 0.8 },
    ]);
    expect(f).toHaveLength(1);
    expect(f[0]?.title).toBe("Fix title");
    expect(f[0]?.confidenceLabel).toBe("High");
  });
});
