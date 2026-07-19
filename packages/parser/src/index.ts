import type { ParsedDocument, Parser, SourceFormat } from "@contentpilot/core";
import { htmlParser, parseHtml } from "./html.js";
import { markdownParser, parseMarkdown } from "./markdown.js";

export { parseHtml, htmlParser, stripTags } from "./html.js";
export { parseMarkdown, markdownParser } from "./markdown.js";
export { contentHash } from "./hash.js";

/**
 * MDX is parsed as Markdown; JSX component expressions are treated as inline
 * content. Vue SFC and JSX are parsed as HTML from their template/markup.
 * These share the underlying extractors so no new logic is duplicated.
 * ponytail: framework component props (e.g. <Meta title=... />) are not yet
 * mapped to DocumentMeta; add per-framework component resolvers when needed.
 */
export function parseMdx(source: string): ParsedDocument {
  return { ...parseMarkdown(source), format: "mdx" };
}

function extractVueTemplate(source: string): string {
  return source.match(/<template>([\s\S]*?)<\/template>/i)?.[1] ?? source;
}

export function parseVue(source: string): ParsedDocument {
  return { ...parseHtml(extractVueTemplate(source)), format: "vue", raw: source };
}

export function parseJsx(source: string): ParsedDocument {
  return { ...parseHtml(source), format: "jsx", raw: source };
}

const PARSERS: Record<SourceFormat, (s: string) => ParsedDocument> = {
  html: parseHtml,
  markdown: parseMarkdown,
  mdx: parseMdx,
  vue: parseVue,
  jsx: parseJsx,
  text: (s) => parseMarkdown(s),
};

export function parse(source: string, format: SourceFormat): ParsedDocument {
  return PARSERS[format](source);
}

/** Best-effort format detection from a filename extension. */
export function formatFromPath(path: string): SourceFormat {
  const ext = path.slice(path.lastIndexOf(".") + 1).toLowerCase();
  switch (ext) {
    case "html":
    case "htm":
      return "html";
    case "md":
    case "markdown":
      return "markdown";
    case "mdx":
      return "mdx";
    case "vue":
      return "vue";
    case "jsx":
    case "tsx":
      return "jsx";
    default:
      return "text";
  }
}

export const parsers: readonly Parser[] = [htmlParser, markdownParser];
