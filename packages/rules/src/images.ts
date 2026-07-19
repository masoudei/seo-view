import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";

export const altTextRule: Rule = defineRule({
  id: "images/alt-text",
  category: "accessibility",
  severity: "error",
  meta: {
    title: "Image alt text",
    description: "Every image must have a descriptive alt attribute.",
  },
  analyze({ document }): RuleResult[] {
    return document.images
      .filter((img) => img.alt === undefined)
      .map((img) => ({
        ruleId: "images/alt-text",
        category: "accessibility" as const,
        severity: "error" as const,
        message: `Image is missing alt text: ${img.src}`,
        scoreDelta: -6,
        ...(img.span ? { span: img.span } : {}),
        data: { src: img.src },
      }));
  },
});

export const emptyAltRule: Rule = defineRule({
  id: "images/empty-alt",
  category: "accessibility",
  severity: "info",
  meta: {
    title: "Empty alt text",
    description: "Empty alt is valid only for decorative images.",
  },
  analyze({ document }): RuleResult[] {
    return document.images
      .filter((img) => img.alt !== undefined && img.alt.trim() === "")
      .map((img) => ({
        ruleId: "images/empty-alt",
        category: "accessibility" as const,
        severity: "info" as const,
        message: `Image has empty alt (ok if decorative): ${img.src}`,
        scoreDelta: -1,
        ...(img.span ? { span: img.span } : {}),
        data: { src: img.src },
      }));
  },
});

export const imageDimensionsRule: Rule = defineRule({
  id: "images/dimensions",
  category: "performance",
  severity: "warning",
  meta: {
    title: "Image dimensions",
    description: "Explicit width/height prevent layout shift (CLS).",
  },
  analyze({ document }): RuleResult[] {
    return document.images
      .filter((img) => img.width === undefined || img.height === undefined)
      .map((img) => ({
        ruleId: "images/dimensions",
        category: "performance" as const,
        severity: "warning" as const,
        message: `Image lacks explicit width/height: ${img.src}`,
        scoreDelta: -3,
        ...(img.span ? { span: img.span } : {}),
        data: { src: img.src },
      }));
  },
});

export const lazyLoadingRule: Rule = defineRule({
  id: "images/lazy-loading",
  category: "performance",
  severity: "info",
  meta: {
    title: "Lazy loading",
    description: "Below-the-fold images should use loading=\"lazy\".",
  },
  analyze({ document }): RuleResult[] {
    return document.images
      .filter((img) => img.loading === undefined)
      .map((img) => ({
        ruleId: "images/lazy-loading",
        category: "performance" as const,
        severity: "info" as const,
        message: `Image has no loading strategy: ${img.src}`,
        scoreDelta: -1,
        ...(img.span ? { span: img.span } : {}),
        data: { src: img.src },
      }));
  },
});

export const imagesRules: readonly Rule[] = [
  altTextRule,
  emptyAltRule,
  imageDimensionsRule,
  lazyLoadingRule,
];
