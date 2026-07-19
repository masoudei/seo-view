import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import { emptyHeadingRule, headingHierarchyRule, singleH1Rule } from "./headings.js";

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

describe("singleH1Rule", () => {
  it("passes with one H1", () => {
    const r = singleH1Rule.analyze({
      document: doc({ headings: [{ level: 1, text: "Title" }] }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails with zero H1", () => {
    const r = singleH1Rule.analyze({ document: doc(), options: {} });
    expect(r).toHaveLength(1);
    expect(r[0]?.message).toContain("No H1");
  });

  it("fails with multiple H1", () => {
    const r = singleH1Rule.analyze({
      document: doc({
        headings: [
          { level: 1, text: "A" },
          { level: 1, text: "B" },
        ],
      }),
      options: {},
    });
    expect(r).toHaveLength(1);
    expect(r[0]?.message).toContain("2 H1 headings");
  });
});

describe("headingHierarchyRule", () => {
  it("passes with sequential levels", () => {
    const r = headingHierarchyRule.analyze({
      document: doc({
        headings: [
          { level: 1, text: "A" },
          { level: 2, text: "B" },
          { level: 2, text: "C" },
        ],
      }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when skipping levels", () => {
    const r = headingHierarchyRule.analyze({
      document: doc({
        headings: [
          { level: 1, text: "A" },
          { level: 3, text: "C" },
        ],
      }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("emptyHeadingRule", () => {
  it("fails for empty heading", () => {
    const r = emptyHeadingRule.analyze({
      document: doc({ headings: [{ level: 2, text: "" }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});
