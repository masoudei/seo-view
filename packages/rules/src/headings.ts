import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";

export const singleH1Rule: Rule = defineRule({
  id: "content/single-h1",
  category: "content",
  severity: "error",
  meta: {
    title: "Single H1",
    description: "A page should have exactly one H1 heading.",
  },
  analyze({ document }): RuleResult[] {
    const h1 = document.headings.filter((h) => h.level === 1);
    if (h1.length === 1) return [];
    return [
      {
        ruleId: "content/single-h1",
        category: "content",
        severity: "error",
        message:
          h1.length === 0 ? "No H1 heading found." : `Found ${h1.length} H1 headings; use one.`,
        scoreDelta: -12,
        data: { count: h1.length },
      },
    ];
  },
});

export const headingHierarchyRule: Rule = defineRule({
  id: "content/heading-hierarchy",
  category: "content",
  severity: "warning",
  meta: {
    title: "Heading hierarchy",
    description: "Heading levels should not skip (e.g. H2 -> H4).",
  },
  analyze({ document }): RuleResult[] {
    const out: RuleResult[] = [];
    let prev = 0;
    for (const h of document.headings) {
      if (prev !== 0 && h.level > prev + 1) {
        out.push({
          ruleId: "content/heading-hierarchy",
          category: "content",
          severity: "warning",
          message: `Heading level skipped from H${prev} to H${h.level} at "${h.text}".`,
          scoreDelta: -4,
          ...(h.span ? { span: h.span } : {}),
        });
      }
      prev = h.level;
    }
    return out;
  },
});

export const emptyHeadingRule: Rule = defineRule({
  id: "content/empty-heading",
  category: "content",
  severity: "warning",
  meta: {
    title: "No empty headings",
    description: "Headings must contain text.",
  },
  analyze({ document }): RuleResult[] {
    return document.headings
      .filter((h) => h.text.trim() === "")
      .map((h) => ({
        ruleId: "content/empty-heading",
        category: "content" as const,
        severity: "warning" as const,
        message: `Empty H${h.level} heading.`,
        scoreDelta: -3,
        ...(h.span ? { span: h.span } : {}),
      }));
  },
});

export const headingsRules: readonly Rule[] = [
  singleH1Rule,
  headingHierarchyRule,
  emptyHeadingRule,
];
