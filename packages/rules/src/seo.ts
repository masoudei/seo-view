import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";
import { keywordDensity, words } from "./text.js";

const DENSITY_MIN = 0.005;
const DENSITY_MAX = 0.03;

export const keywordInTitleRule: Rule = defineRule({
  id: "seo/keyword-in-title",
  category: "seo",
  severity: "warning",
  meta: {
    title: "Keyword in title",
    description: "The focus keyword should appear in the document title.",
  },
  analyze({ document, keywords }): RuleResult[] {
    const kw = keywords?.[0];
    if (!kw) return [];
    const title = document.meta.title?.toLowerCase() ?? "";
    if (title.includes(kw.toLowerCase())) return [];
    return [
      {
        ruleId: "seo/keyword-in-title",
        category: "seo",
        severity: "warning",
        message: `Focus keyword "${kw}" not found in the title.`,
        scoreDelta: -8,
        data: { keyword: kw },
      },
    ];
  },
});

export const keywordDensityRule: Rule = defineRule({
  id: "seo/keyword-density",
  category: "seo",
  severity: "warning",
  meta: {
    title: "Keyword density",
    description: `Keyword density should be between ${DENSITY_MIN * 100}% and ${DENSITY_MAX * 100}%.`,
  },
  analyze({ document, keywords }): RuleResult[] {
    const kw = keywords?.[0];
    if (!kw || words(document.text).length < 100) return [];
    const density = keywordDensity(document.text, kw);
    if (density >= DENSITY_MIN && density <= DENSITY_MAX) return [];
    return [
      {
        ruleId: "seo/keyword-density",
        category: "seo",
        severity: "warning",
        message:
          density < DENSITY_MIN
            ? `Keyword "${kw}" is underused (${(density * 100).toFixed(2)}%).`
            : `Keyword "${kw}" may be over-optimized (${(density * 100).toFixed(2)}%).`,
        scoreDelta: -6,
        data: { keyword: kw, density, min: DENSITY_MIN, max: DENSITY_MAX },
      },
    ];
  },
});

export const seoRules: readonly Rule[] = [keywordInTitleRule, keywordDensityRule];
