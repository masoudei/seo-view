import { describe, expect, it } from "vitest";
import type { ParsedDocument, Rule } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";
import { createEngine } from "./engine.js";
import { clampScore, isScored, overallScore } from "./scoring.js";

const passRule: Rule = defineRule({
  id: "test/pass",
  category: "seo",
  severity: "warning",
  meta: { title: "Pass", description: "Always passes." },
  analyze: () => [],
});

const failRule: Rule = defineRule({
  id: "test/fail",
  category: "seo",
  severity: "warning",
  meta: { title: "Fail", description: "Always fails." },
  analyze: () => [
    { ruleId: "test/fail", category: "seo", severity: "warning", message: "Nope", scoreDelta: -10 },
  ],
});

const doc: ParsedDocument = {
  format: "html",
  raw: "",
  text: "hello",
  meta: {},
  headings: [],
  links: [],
  images: [],
  jsonLd: [],
  hash: "abc",
};

describe("createEngine", () => {
  it("returns an empty report with no rules", () => {
    const report = createEngine().analyze(doc);
    expect(report.results).toEqual([]);
    expect(report.score).toBe(100);
  });

  it("runs all registered rules", () => {
    const report = createEngine([passRule, failRule]).analyze(doc);
    expect(report.results).toHaveLength(1);
    expect(report.results[0]?.ruleId).toBe("test/fail");
  });

  it("supports rule-level severity override", () => {
    const report = createEngine([failRule]).analyze(doc, {
      rules: { "test/fail": { severity: "info" } },
    });
    expect(report.results[0]?.severity).toBe("info");
  });

  it("supports disabling a rule", () => {
    const report = createEngine([failRule]).analyze(doc, {
      rules: { "test/fail": { enabled: false } },
    });
    expect(report.results).toHaveLength(0);
  });

  it("supports .use() to extend", () => {
    const engine = createEngine([passRule]).use(failRule);
    const report = engine.analyze(doc);
    expect(report.results).toHaveLength(1);
  });

  it("caches by document hash", () => {
    const engine = createEngine([failRule]);
    const r1 = engine.analyze(doc);
    const r2 = engine.analyze(doc);
    expect(r1).toBe(r2);
  });
});

describe("scoring", () => {
  it("overallScore returns 100 for perfect scores", () => {
    expect(overallScore([{ category: "seo", score: 100, resultCount: 0 }])).toBe(100);
  });

  it("overallScore penalizes low scores", () => {
    const score = overallScore([{ category: "seo", score: 50, resultCount: 1 }]);
    expect(score).toBeLessThan(100);
  });

  it("isScored returns false for off severity", () => {
    expect(isScored("off")).toBe(false);
    expect(isScored("error")).toBe(true);
  });

  it("clampScore clamps between 0 and 100", () => {
    expect(clampScore(-10)).toBe(0);
    expect(clampScore(150)).toBe(100);
    expect(clampScore(75)).toBe(75);
  });
});
