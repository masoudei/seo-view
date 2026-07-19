import type { Category, CategoryScore, RuleResult, Severity } from "@contentpilot/core";
import { CATEGORIES } from "@contentpilot/core";

/**
 * Category weights for the overall score. Sum is normalized at runtime, so
 * these are relative. SEO and content lead; performance/technical are hints.
 */
const CATEGORY_WEIGHTS: Record<Category, number> = {
  seo: 3,
  content: 3,
  metadata: 2,
  readability: 2,
  accessibility: 2,
  links: 1.5,
  images: 1.5,
  schema: 1,
  technical: 1,
  performance: 1,
  ai: 0.5,
};

/** `off` results never affect the score. */
export function isScored(severity: Severity): boolean {
  return severity !== "off";
}

export function clampScore(value: number): number {
  if (value < 0) return 0;
  if (value > 100) return 100;
  return Math.round(value);
}

export function scoreByCategory(results: readonly RuleResult[]): CategoryScore[] {
  const penalties = new Map<Category, number>();
  const counts = new Map<Category, number>();

  for (const r of results) {
    if (!isScored(r.severity)) continue;
    penalties.set(r.category, (penalties.get(r.category) ?? 0) + Math.abs(r.scoreDelta));
    counts.set(r.category, (counts.get(r.category) ?? 0) + 1);
  }

  return CATEGORIES.map((category) => ({
    category,
    score: clampScore(100 - (penalties.get(category) ?? 0)),
    resultCount: counts.get(category) ?? 0,
  }));
}

export function overallScore(categories: readonly CategoryScore[]): number {
  let weighted = 0;
  let totalWeight = 0;
  for (const c of categories) {
    const w = CATEGORY_WEIGHTS[c.category];
    weighted += c.score * w;
    totalWeight += w;
  }
  return totalWeight === 0 ? 100 : clampScore(weighted / totalWeight);
}
