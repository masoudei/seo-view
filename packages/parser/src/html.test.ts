import { describe, expect, it } from "vitest";
import { parseHtml, stripTags } from "./html.js";

describe("parseHtml", () => {
  it("extracts title", () => {
    const doc = parseHtml("<html><head><title>Hello World</title></head></html>");
    expect(doc.meta.title).toBe("Hello World");
  });

  it("extracts meta description", () => {
    const doc = parseHtml(`<meta name="description" content="A test page">`);
    expect(doc.meta.description).toBe("A test page");
  });

  it("extracts headings", () => {
    const doc = parseHtml("<h1>Main</h1><h2 id='sub'>Sub</h2>");
    expect(doc.headings).toHaveLength(2);
    expect(doc.headings[0]?.text).toBe("Main");
    expect(doc.headings[0]?.level).toBe(1);
    expect(doc.headings[1]?.id).toBe("sub");
  });

  it("extracts links", () => {
    const doc = parseHtml('<a href="https://example.com">Example</a>');
    expect(doc.links).toHaveLength(1);
    expect(doc.links[0]?.href).toBe("https://example.com");
    expect(doc.links[0]?.external).toBe(true);
  });

  it("extracts images", () => {
    const doc = parseHtml('<img src="pic.jpg" alt="Photo">');
    expect(doc.images).toHaveLength(1);
    expect(doc.images[0]?.alt).toBe("Photo");
  });

  it("extracts canonical", () => {
    const doc = parseHtml('<link rel="canonical" href="https://example.com/">');
    expect(doc.meta.canonical).toBe("https://example.com/");
  });

  it("extracts lang", () => {
    const doc = parseHtml('<html lang="en">');
    expect(doc.meta.lang).toBe("en");
  });

  it("extracts JSON-LD", () => {
    const doc = parseHtml(
      '<script type="application/ld+json">{"@context":"https://schema.org"}</script>',
    );
    expect(doc.jsonLd).toHaveLength(1);
  });

  it("strips tags for visible text", () => {
    const doc = parseHtml("<p>Hello <strong>world</strong></p>");
    expect(doc.text).toContain("Hello world");
  });
});

describe("stripTags", () => {
  it("removes HTML tags", () => {
    expect(stripTags("<p>foo</p>")).toBe("foo");
  });

  it("removes script content", () => {
    expect(stripTags("<script>alert('x')</script><p>ok</p>")).toBe("ok");
  });
});
