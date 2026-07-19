import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import {
  descriptiveAnchorRule,
  emptyAnchorRule,
  externalNoopenerRule,
  internalLinksRule,
} from "./links.js";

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

describe("internalLinksRule", () => {
  it("passes with internal links", () => {
    const r = internalLinksRule.analyze({
      document: doc({ links: [{ href: "/about", text: "About", external: false }] }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails with no internal links", () => {
    const r = internalLinksRule.analyze({ document: doc(), options: {} });
    expect(r).toHaveLength(1);
  });
});

describe("descriptiveAnchorRule", () => {
  it("fails for click here", () => {
    const r = descriptiveAnchorRule.analyze({
      document: doc({ links: [{ href: "/x", text: "click here", external: false }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("emptyAnchorRule", () => {
  it("fails for empty anchor", () => {
    const r = emptyAnchorRule.analyze({
      document: doc({ links: [{ href: "/x", text: "", external: false }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("externalNoopenerRule", () => {
  it("fails when external link lacks rel", () => {
    const r = externalNoopenerRule.analyze({
      document: doc({ links: [{ href: "https://example.com", text: "Ex", external: true }] }),
      options: {},
    });
    expect(r).toHaveLength(1);
  });

  it("passes when rel includes noopener", () => {
    const r = externalNoopenerRule.analyze({
      document: doc({
        links: [{ href: "https://example.com", text: "Ex", external: true, rel: "noopener" }],
      }),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});
