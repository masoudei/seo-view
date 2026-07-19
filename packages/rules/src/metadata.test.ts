import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import {
  canonicalRule,
  descriptionLengthRule,
  descriptionPresenceRule,
  langRule,
  openGraphRule,
  titleLengthRule,
  titlePresenceRule,
} from "./metadata.js";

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

describe("titlePresenceRule", () => {
  it("passes when title exists", () => {
    const r = titlePresenceRule.analyze({
      document: doc({ meta: { title: "Hello" } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when title is missing", () => {
    const r = titlePresenceRule.analyze({ document: doc(), options: {} });
    expect(r).toHaveLength(1);
    expect(r[0]?.severity).toBe("error");
  });
});

describe("titleLengthRule", () => {
  it("passes when length is in range", () => {
    const r = titleLengthRule.analyze({
      document: doc({ meta: { title: "A".repeat(45) } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when title is too short", () => {
    const r = titleLengthRule.analyze({
      document: doc({ meta: { title: "Short" } }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("descriptionPresenceRule", () => {
  it("passes when description exists", () => {
    const r = descriptionPresenceRule.analyze({
      document: doc({ meta: { description: "A desc" } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when missing", () => {
    const r = descriptionPresenceRule.analyze({ document: doc(), options: {} });
    expect(r).toHaveLength(1);
  });
});

describe("descriptionLengthRule", () => {
  it("passes when in range", () => {
    const r = descriptionLengthRule.analyze({
      document: doc({ meta: { description: "A".repeat(120) } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when too short", () => {
    const r = descriptionLengthRule.analyze({
      document: doc({ meta: { description: "Short" } }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("canonicalRule", () => {
  it("passes when canonical exists", () => {
    const r = canonicalRule.analyze({
      document: doc({ meta: { canonical: "https://example.com/" } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});

describe("langRule", () => {
  it("passes when lang exists", () => {
    const r = langRule.analyze({ document: doc({ meta: { lang: "en" } }), options: {} });
    expect(r).toHaveLength(0);
  });
});

describe("openGraphRule", () => {
  it("passes when og tags exist", () => {
    const r = openGraphRule.analyze({
      document: doc({ meta: { openGraph: { title: "T", description: "D" } } }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when og tags missing", () => {
    const r = openGraphRule.analyze({ document: doc(), options: {} });
    expect(r).toHaveLength(1);
  });
});
