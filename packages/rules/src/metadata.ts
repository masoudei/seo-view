import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";

const TITLE_MIN = 30;
const TITLE_MAX = 60;
const DESC_MIN = 70;
const DESC_MAX = 160;

export const titlePresenceRule: Rule = defineRule({
  id: "metadata/title-presence",
  category: "metadata",
  severity: "error",
  meta: {
    title: "Title present",
    description: "The document must define a non-empty title.",
  },
  analyze({ document }) {
    const title = document.meta.title?.trim();
    if (title) return [];
    return [
      {
        ruleId: "metadata/title-presence",
        category: "metadata",
        severity: "error",
        message: "Missing document title.",
        scoreDelta: -20,
      },
    ];
  },
});

export const titleLengthRule: Rule = defineRule({
  id: "metadata/title-length",
  category: "metadata",
  severity: "warning",
  meta: {
    title: "Title length",
    description: `Title should be between ${TITLE_MIN} and ${TITLE_MAX} characters.`,
  },
  analyze({ document }) {
    const title = document.meta.title?.trim();
    if (!title) return [];
    const len = title.length;
    if (len >= TITLE_MIN && len <= TITLE_MAX) return [];
    return [
      {
        ruleId: "metadata/title-length",
        category: "metadata",
        severity: "warning",
        message:
          len < TITLE_MIN
            ? `Title is too short (${len} chars, aim for ${TITLE_MIN}-${TITLE_MAX}).`
            : `Title is too long (${len} chars, aim for ${TITLE_MIN}-${TITLE_MAX}).`,
        scoreDelta: -8,
        data: { length: len, min: TITLE_MIN, max: TITLE_MAX },
      },
    ];
  },
});

export const descriptionPresenceRule: Rule = defineRule({
  id: "metadata/description-presence",
  category: "metadata",
  severity: "warning",
  meta: {
    title: "Meta description present",
    description: "The document should define a meta description.",
  },
  analyze({ document }) {
    if (document.meta.description?.trim()) return [];
    return [
      {
        ruleId: "metadata/description-presence",
        category: "metadata",
        severity: "warning",
        message: "Missing meta description.",
        scoreDelta: -12,
      },
    ];
  },
});

export const descriptionLengthRule: Rule = defineRule({
  id: "metadata/description-length",
  category: "metadata",
  severity: "warning",
  meta: {
    title: "Meta description length",
    description: `Description should be between ${DESC_MIN} and ${DESC_MAX} characters.`,
  },
  analyze({ document }) {
    const desc = document.meta.description?.trim();
    if (!desc) return [];
    const len = desc.length;
    if (len >= DESC_MIN && len <= DESC_MAX) return [];
    return [
      {
        ruleId: "metadata/description-length",
        category: "metadata",
        severity: "warning",
        message:
          len < DESC_MIN
            ? `Description is too short (${len} chars, aim for ${DESC_MIN}-${DESC_MAX}).`
            : `Description is too long (${len} chars, aim for ${DESC_MIN}-${DESC_MAX}).`,
        scoreDelta: -6,
        data: { length: len, min: DESC_MIN, max: DESC_MAX },
      },
    ];
  },
});

export const canonicalRule: Rule = defineRule({
  id: "metadata/canonical",
  category: "metadata",
  severity: "info",
  meta: {
    title: "Canonical URL",
    description: "A canonical URL helps avoid duplicate content issues.",
  },
  analyze({ document }) {
    if (document.meta.canonical?.trim()) return [];
    return [
      {
        ruleId: "metadata/canonical",
        category: "metadata",
        severity: "info",
        message: "No canonical URL declared.",
        scoreDelta: -4,
      },
    ];
  },
});

export const langRule: Rule = defineRule({
  id: "metadata/lang",
  category: "metadata",
  severity: "warning",
  meta: {
    title: "Document language",
    description: "The document should declare its language for accessibility and SEO.",
  },
  analyze({ document }) {
    if (document.meta.lang?.trim()) return [];
    return [
      {
        ruleId: "metadata/lang",
        category: "metadata",
        severity: "warning",
        message: "No document language declared.",
        scoreDelta: -5,
      },
    ];
  },
});

export const openGraphRule: Rule = defineRule({
  id: "metadata/open-graph",
  category: "metadata",
  severity: "info",
  meta: {
    title: "Open Graph tags",
    description: "og:title and og:description improve social sharing.",
  },
  analyze({ document }): RuleResult[] {
    const og = document.meta.openGraph ?? {};
    const missing = ["title", "description"].filter((k) => !og[k]);
    if (missing.length === 0) return [];
    return [
      {
        ruleId: "metadata/open-graph",
        category: "metadata",
        severity: "info",
        message: `Missing Open Graph tags: ${missing.map((m) => `og:${m}`).join(", ")}.`,
        scoreDelta: -3,
        data: { missing },
      },
    ];
  },
});

export const metadataRules: readonly Rule[] = [
  titlePresenceRule,
  titleLengthRule,
  descriptionPresenceRule,
  descriptionLengthRule,
  canonicalRule,
  langRule,
  openGraphRule,
];
