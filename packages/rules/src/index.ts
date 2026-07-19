import type { Rule } from "@contentpilot/core";
import { metadataRules } from "./metadata.js";
import { headingsRules } from "./headings.js";
import { imagesRules } from "./images.js";
import { linksRules } from "./links.js";
import { readabilityRules } from "./readability.js";
import { seoRules } from "./seo.js";

export * from "./metadata.js";
export * from "./headings.js";
export * from "./images.js";
export * from "./links.js";
export * from "./readability.js";
export * from "./seo.js";
export * from "./text.js";

/** All built-in rules. Pass to `createEngine(allRules)`. */
export const allRules: readonly Rule[] = [
  ...metadataRules,
  ...headingsRules,
  ...imagesRules,
  ...linksRules,
  ...readabilityRules,
  ...seoRules,
];
