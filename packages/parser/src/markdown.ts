import type { HeadingNode, ImageNode, LinkNode, ParsedDocument, Parser } from "@contentpilot/core";
import { contentHash } from "./hash.js";

/**
 * Minimal, dependency-free Markdown parser focused on SEO-relevant structure.
 * Supports YAML-ish frontmatter, ATX headings, links, images, and produces
 * clean visible text.
 * ponytail: does not handle setext headings, reference links, or nested
 * emphasis edge cases; upgrade to `remark` if full CommonMark fidelity is
 * needed.
 */

interface Frontmatter {
  readonly data: Record<string, string>;
  readonly body: string;
  readonly offset: number;
}

function parseFrontmatter(source: string): Frontmatter {
  const m = source.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?/);
  if (!m) return { data: {}, body: source, offset: 0 };
  const data: Record<string, string> = {};
  for (const line of (m[1] ?? "").split(/\r?\n/)) {
    const kv = line.match(/^([A-Za-z0-9_-]+)\s*:\s*(.*)$/);
    if (kv) data[kv[1] as string] = (kv[2] ?? "").replace(/^["']|["']$/g, "").trim();
  }
  return { data, body: source.slice(m[0].length), offset: m[0].length };
}

function parseHeadings(body: string, offset: number): HeadingNode[] {
  const out: HeadingNode[] = [];
  const re = /^(#{1,6})\s+(.+?)\s*#*\s*$/gm;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    out.push({
      level: (m[1] as string).length as HeadingNode["level"],
      text: (m[2] as string).trim(),
      span: { start: offset + m.index, end: offset + m.index + m[0].length },
    });
  }
  return out;
}

function parseLinksAndImages(
  body: string,
  offset: number,
): { links: LinkNode[]; images: ImageNode[] } {
  const links: LinkNode[] = [];
  const images: ImageNode[] = [];
  const re = /(!?)\[([^\]]*)\]\(([^)\s]+)(?:\s+"[^"]*")?\)/g;
  let m: RegExpExecArray | null;
  while ((m = re.exec(body))) {
    const isImg = m[1] === "!";
    const label = m[2] ?? "";
    const url = m[3] ?? "";
    const span = { start: offset + m.index, end: offset + m.index + m[0].length };
    if (isImg) {
      images.push({ src: url, ...(label ? { alt: label } : {}), span });
    } else {
      links.push({ href: url, text: label, external: /^https?:\/\//i.test(url), span });
    }
  }
  return { links, images };
}

function toText(body: string): string {
  return body
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/`[^`]*`/g, " ")
    .replace(/!\[[^\]]*\]\([^)]*\)/g, " ")
    .replace(/\[([^\]]*)\]\([^)]*\)/g, "$1")
    .replace(/^#{1,6}\s+/gm, "")
    .replace(/[*_>#-]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseMarkdown(source: string): ParsedDocument {
  const { data, body, offset } = parseFrontmatter(source);
  const { links, images } = parseLinksAndImages(body, offset);
  return {
    format: "markdown",
    raw: source,
    text: toText(body),
    meta: {
      ...(data.title ? { title: data.title } : {}),
      ...(data.description ? { description: data.description } : {}),
      ...(data.canonical ? { canonical: data.canonical } : {}),
      ...(data.lang ? { lang: data.lang } : {}),
      other: data,
    },
    headings: parseHeadings(body, offset),
    links,
    images,
    jsonLd: [],
    hash: contentHash(source),
  };
}

export const markdownParser: Parser = { format: "markdown", parse: parseMarkdown };
