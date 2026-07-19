import { describe, expect, it } from "vitest";
import { formatFromPath, parseMdx, parseVue, parseJsx } from "./index.js";

describe("formatFromPath", () => {
  it("detects html", () => expect(formatFromPath("page.html")).toBe("html"));
  it("detects htm", () => expect(formatFromPath("page.htm")).toBe("html"));
  it("detects markdown", () => expect(formatFromPath("post.md")).toBe("markdown"));
  it("detects mdx", () => expect(formatFromPath("post.mdx")).toBe("mdx"));
  it("detects vue", () => expect(formatFromPath("component.vue")).toBe("vue"));
  it("detects jsx", () => expect(formatFromPath("Component.tsx")).toBe("jsx"));
  it("defaults to text for unknown", () => expect(formatFromPath("file.txt")).toBe("text"));
});

describe("parseMdx", () => {
  it("parses as markdown with mdx format", () => {
    const doc = parseMdx("# Hello");
    expect(doc.format).toBe("mdx");
    expect(doc.headings).toHaveLength(1);
  });
});

describe("parseVue", () => {
  it("extracts template content", () => {
    const doc = parseVue("<template><h1>Hello</h1></template><script>//</script>");
    expect(doc.format).toBe("vue");
    expect(doc.headings).toHaveLength(1);
  });
});

describe("parseJsx", () => {
  it("parses JSX as html-ish", () => {
    const doc = parseJsx("<h1>Hello</h1>");
    expect(doc.format).toBe("jsx");
    expect(doc.headings).toHaveLength(1);
  });
});
