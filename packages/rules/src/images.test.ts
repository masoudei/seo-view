import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import { altTextRule, emptyAltRule, imageDimensionsRule, lazyLoadingRule } from "./images.js";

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

describe("altTextRule", () => {
  it("passes when all images have alt", () => {
    const r = altTextRule.analyze({
      document: doc({ images: [{ src: "a.jpg", alt: "A" }] }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails when images miss alt", () => {
    const r = altTextRule.analyze({
      document: doc({ images: [{ src: "a.jpg" }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("emptyAltRule", () => {
  it("warns for empty alt", () => {
    const r = emptyAltRule.analyze({
      document: doc({ images: [{ src: "d.jpg", alt: "" }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("imageDimensionsRule", () => {
  it("fails when dimensions missing", () => {
    const r = imageDimensionsRule.analyze({
      document: doc({ images: [{ src: "a.jpg", alt: "A" }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("lazyLoadingRule", () => {
  it("fails when loading not set", () => {
    const r = lazyLoadingRule.analyze({
      document: doc({ images: [{ src: "a.jpg", alt: "A" }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});
