import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";

export const internalLinksRule: Rule = defineRule({
  id: "links/internal-present",
  category: "links",
  severity: "warning",
  meta: {
    title: "Internal links present",
    description: "Content should link to other internal pages.",
  },
  analyze({ document }): RuleResult[] {
    const internal = document.links.filter((l) => !l.external);
    if (internal.length > 0) return [];
    return [
      {
        ruleId: "links/internal-present",
        category: "links",
        severity: "warning",
        message: "No internal links found; add links to related content.",
        scoreDelta: -6,
      },
    ];
  },
});

export const descriptiveAnchorRule: Rule = defineRule({
  id: "links/descriptive-anchor",
  category: "links",
  severity: "warning",
  meta: {
    title: "Descriptive anchor text",
    description: "Avoid generic anchors like \"click here\" or \"read more\".",
  },
  analyze({ document }): RuleResult[] {
    const generic = new Set(["click here", "read more", "here", "this", "link", "more"]);
    return document.links
      .filter((l) => generic.has(l.text.trim().toLowerCase()))
      .map((l) => ({
        ruleId: "links/descriptive-anchor",
        category: "links" as const,
        severity: "warning" as const,
        message: `Non-descriptive anchor text: "${l.text}" (${l.href}).`,
        scoreDelta: -3,
        ...(l.span ? { span: l.span } : {}),
        data: { href: l.href, text: l.text },
      }));
  },
});

export const emptyAnchorRule: Rule = defineRule({
  id: "links/empty-anchor",
  category: "accessibility",
  severity: "error",
  meta: {
    title: "No empty links",
    description: "Links must have accessible text.",
  },
  analyze({ document }): RuleResult[] {
    return document.links
      .filter((l) => l.text.trim() === "")
      .map((l) => ({
        ruleId: "links/empty-anchor",
        category: "accessibility" as const,
        severity: "error" as const,
        message: `Link has no text: ${l.href}`,
        scoreDelta: -5,
        ...(l.span ? { span: l.span } : {}),
        data: { href: l.href },
      }));
  },
});

export const externalNoopenerRule: Rule = defineRule({
  id: "links/external-noopener",
  category: "technical",
  severity: "info",
  meta: {
    title: "External link rel",
    description: "External links opening new tabs should use rel=\"noopener\".",
  },
  analyze({ document }): RuleResult[] {
    return document.links
      .filter((l) => l.external && !(l.rel ?? "").includes("noopener"))
      .map((l) => ({
        ruleId: "links/external-noopener",
        category: "technical" as const,
        severity: "info" as const,
        message: `External link without rel="noopener": ${l.href}`,
        scoreDelta: -1,
        ...(l.span ? { span: l.span } : {}),
        data: { href: l.href },
      }));
  },
});

export const linksRules: readonly Rule[] = [
  internalLinksRule,
  descriptiveAnchorRule,
  emptyAnchorRule,
  externalNoopenerRule,
];
