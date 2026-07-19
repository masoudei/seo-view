import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import { keywordDensityRule, keywordInTitleRule } from "./seo.js";

function doc(overrides: Partial<ParsedDocument> = {}): ParsedDocument {
  return {
    format: "html",
    raw: "",
    text: "",
    meta: {},
    headings: [],
    links: [],
    images: [],
    jsonLd: [],
    hash: "0",
    ...overrides,
  };
}

const longText = Array.from({ length: 120 }, (_, i) => `word${i}`).join(" ");

describe("keywordInTitleRule", () => {
  it("passes when keyword is in title", () => {
    const r = keywordInTitleRule.analyze({
      document: doc({ meta: { title: "SEO Tips" } }),
      options: {},
      keywords: ["SEO"],
    });
    expect(r).toHaveLength(0);
  });

  it("fails when keyword is not in title", () => {
    const r = keywordInTitleRule.analyze({
      document: doc({ meta: { title: "Hello" } }),
      options: {},
      keywords: ["SEO"],
    });
    expect(r).toHaveLength(1);
  });

  it("returns empty when no keywords", () => {
    const r = keywordInTitleRule.analyze({
      document: doc({ meta: { title: "Hello" } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});

describe("keywordDensityRule", () => {
  it("passes with moderate density", () => {
    const r = keywordDensityRule.analyze({
      document: doc({ text: `seo ${longText}` }),
      options: {},
      keywords: ["seo"],
    });
    expect(r).toHaveLength(0);
  });

  it("fails when keyword is absent", () => {
    const r = keywordDensityRule.analyze({
      document: doc({ text: longText }),
      options: {},
      keywords: ["seo"],
    });
    expect(r).toHaveLength(1);
  });
});
