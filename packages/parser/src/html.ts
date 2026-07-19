import type {
  DocumentMeta,
  HeadingNode,
  ImageNode,
  LinkNode,
  ParsedDocument,
  Parser,
} from "@contentpilot/core";
import { contentHash } from "./hash.js";

/**
 * Dependency-free HTML parser sufficient for SEO analysis. It extracts the
 * structural signals rules care about (meta, headings, links, images,
 * JSON-LD, visible text) without building a full DOM.
 * ponytail: regex-based, not a spec-compliant parser; swap in a real
 * tokenizer (e.g. parse5) if malformed/nested edge cases become important.
 */

const attr = (tag: string, name: string): string | undefined => {
  const m = tag.match(new RegExp(`${name}\\s*=\\s*("([^"]*)"|'([^']*)'|([^\\s>]+))`, "i"));
  return m ? (m[2] ?? m[3] ?? m[4]) : undefined;
};

const isExternal = (href: string): boolean => /^https?:\/\//i.test(href);

function parseMeta(html: string): DocumentMeta {
  const openGraph: Record<string, string> = {};
  const twitter: Record<string, string> = {};
  const other: Record<string, string> = {};

  const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
  const title = titleMatch?.[1]?.trim();

  let description: string | undefined;
  let robots: string | undefined;
  let canonical: string | undefined;

  for (const tag of html.match(/<meta\b[^>]*>/gi) ?? []) {
    const name = attr(tag, "name")?.toLowerCase();
    const property = attr(tag, "property")?.toLowerCase();
    const content = attr(tag, "content");
    if (content === undefined) continue;
    if (name === "description") description = content;
    else if (name === "robots") robots = content;
    else if (property?.startsWith("og:")) openGraph[property.slice(3)] = content;
    else if (name?.startsWith("twitter:")) twitter[name.slice(8)] = content;
    else if (name) other[name] = content;
  }

  for (const tag of html.match(/<link\b[^>]*>/gi) ?? []) {
    if (attr(tag, "rel")?.toLowerCase() === "canonical") canonical = attr(tag, "href");
  }

  const lang = attr(html.match(/<html\b[^>]*>/i)?.[0] ?? "", "lang");

  return {
    ...(title ? { title } : {}),
    ...(description ? { description } : {}),
    ...(canonical ? { canonical } : {}),
    ...(robots ? { robots } : {}),
    ...(lang ? { lang } : {}),
    openGraph,
    twitter,
    other,
  };
}

function parseHeadings(html: string): HeadingNode[] {
  const out: HeadingNode[] = [];
  const re = /<h([1-6])\b([^>]*)>([\s\S]*?)<\/h\1>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const level = Number(m[1]) as HeadingNode["level"];
    const id = attr(m[2] ?? "", "id");
    out.push({
      level,
      text: stripTags(m[3] ?? "").trim(),
      ...(id ? { id } : {}),
      span: { start: m.index, end: m.index + m[0].length },
    });
  }
  return out;
}

function parseLinks(html: string): LinkNode[] {
  const out: LinkNode[] = [];
  const re = /<a\b([^>]*)>([\s\S]*?)<\/a>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const href = attr(m[1] ?? "", "href");
    if (!href) continue;
    const rel = attr(m[1] ?? "", "rel");
    out.push({
      href,
      text: stripTags(m[2] ?? "").trim(),
      ...(rel ? { rel } : {}),
      external: isExternal(href),
      span: { start: m.index, end: m.index + m[0].length },
    });
  }
  return out;
}

function parseImages(html: string): ImageNode[] {
  const out: ImageNode[] = [];
  const re = /<img\b[^>]*>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    const tag = m[0];
    const src = attr(tag, "src");
    if (!src) continue;
    const alt = attr(tag, "alt");
    const width = attr(tag, "width");
    const height = attr(tag, "height");
    const loading = attr(tag, "loading");
    out.push({
      src,
      ...(alt !== undefined ? { alt } : {}),
      ...(width ? { width: Number(width) } : {}),
      ...(height ? { height: Number(height) } : {}),
      ...(loading === "eager" || loading === "lazy" ? { loading } : {}),
      span: { start: m.index, end: m.index + tag.length },
    });
  }
  return out;
}

function parseJsonLd(html: string): unknown[] {
  const out: unknown[] = [];
  const re = /<script\b[^>]*type\s*=\s*["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi;
  let m: RegExpExecArray | null;
  while ((m = re.exec(html))) {
    try {
      out.push(JSON.parse((m[1] ?? "").trim()));
    } catch {
      // Ignore malformed JSON-LD; a schema rule reports it separately.
    }
  }
  return out;
}

export function stripTags(html: string): string {
  return html
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, " ")
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/&nbsp;/gi, " ")
    .replace(/&amp;/gi, "&")
    .replace(/&lt;/gi, "<")
    .replace(/&gt;/gi, ">")
    .replace(/\s+/g, " ")
    .trim();
}

export function parseHtml(source: string): ParsedDocument {
  return {
    format: "html",
    raw: source,
    text: stripTags(source),
    meta: parseMeta(source),
    headings: parseHeadings(source),
    links: parseLinks(source),
    images: parseImages(source),
    jsonLd: parseJsonLd(source),
    hash: contentHash(source),
  };
}

export const htmlParser: Parser = { format: "html", parse: parseHtml };
