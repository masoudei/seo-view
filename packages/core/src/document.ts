/**
 * Framework-neutral representation of parsed content.
 * Parsers convert any source (Markdown, HTML, MDX, Vue SFC, JSX) into this
 * shape. Rules only ever operate on a ParsedDocument, never on raw source,
 * keeping business logic independent of source format and framework.
 */

export type SourceFormat = "html" | "markdown" | "mdx" | "vue" | "jsx" | "text";

export interface TextSpan {
  /** Character offset in the original source. */
  readonly start: number;
  readonly end: number;
}

export interface HeadingNode {
  readonly level: 1 | 2 | 3 | 4 | 5 | 6;
  readonly text: string;
  readonly id?: string;
  readonly span?: TextSpan;
}

export interface LinkNode {
  readonly href: string;
  readonly text: string;
  readonly rel?: string;
  readonly external: boolean;
  readonly span?: TextSpan;
}

export interface ImageNode {
  readonly src: string;
  readonly alt?: string;
  readonly width?: number;
  readonly height?: number;
  readonly loading?: "eager" | "lazy";
  readonly span?: TextSpan;
}

export interface DocumentMeta {
  readonly title?: string;
  readonly description?: string;
  readonly canonical?: string;
  readonly robots?: string;
  readonly lang?: string;
  readonly openGraph?: Readonly<Record<string, string>>;
  readonly twitter?: Readonly<Record<string, string>>;
  /** Raw name/property -> content for any meta tag not otherwise mapped. */
  readonly other?: Readonly<Record<string, string>>;
}

export interface ParsedDocument {
  readonly format: SourceFormat;
  /** Original raw source, retained for span-based fixes. */
  readonly raw: string;
  /** Visible, de-marked-up text content used for readability & keywords. */
  readonly text: string;
  readonly meta: DocumentMeta;
  readonly headings: readonly HeadingNode[];
  readonly links: readonly LinkNode[];
  readonly images: readonly ImageNode[];
  /** JSON-LD blocks discovered in the source, parsed where possible. */
  readonly jsonLd: readonly unknown[];
  /** Content hash used for memoization / incremental analysis. */
  readonly hash: string;
}

export interface Parser {
  readonly format: SourceFormat;
  parse(source: string): ParsedDocument;
}
