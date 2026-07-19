import { describe, expect, it } from "vitest";
import { parseMarkdown } from "./markdown.js";

describe("parseMarkdown", () => {
  it("extracts frontmatter", () => {
    const doc = parseMarkdown("---\ntitle: Hello\ndescription: A post\n---\n\nContent.");
    expect(doc.meta.title).toBe("Hello");
    expect(doc.meta.description).toBe("A post");
  });

  it("extracts headings", () => {
    const doc = parseMarkdown("# Title\n\n## Section\n\n### Sub");
    expect(doc.headings).toHaveLength(3);
    expect(doc.headings[0]?.level).toBe(1);
    expect(doc.headings[1]?.level).toBe(2);
  });

  it("extracts links", () => {
    const doc = parseMarkdown("[Example](https://example.com)");
    expect(doc.links).toHaveLength(1);
    expect(doc.links[0]?.href).toBe("https://example.com");
  });

  it("extracts images", () => {
    const doc = parseMarkdown("![Alt](img.jpg)");
    expect(doc.images).toHaveLength(1);
    expect(doc.images[0]?.alt).toBe("Alt");
  });

  it("produces clean visible text without markdown syntax", () => {
    const doc = parseMarkdown("# Hello\n\nThis is **bold** and `code`.");
    expect(doc.text).toContain("Hello");
    expect(doc.text).toContain("bold");
    expect(doc.text).not.toContain("**");
  });
});
