/**
 * Rule categories. Every rule belongs to exactly one category.
 * Scores are computed per-category and aggregated into an overall score.
 */
export const CATEGORIES = [
  "metadata",
  "seo",
  "content",
  "accessibility",
  "images",
  "schema",
  "links",
  "technical",
  "performance",
  "readability",
  "ai",
] as const;

export type Category = (typeof CATEGORIES)[number];

/**
 * Severity determines how an issue impacts the score and how it is surfaced
 * in the UI. `off` lets a rule emit informational results without penalty.
 */
export const SEVERITIES = ["error", "warning", "info", "off"] as const;

export type Severity = (typeof SEVERITIES)[number];
