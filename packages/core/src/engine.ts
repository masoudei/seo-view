import type { Category, Severity } from "./categories.js";
import type { ParsedDocument } from "./document.js";
import type { Rule, RuleResult } from "./rule.js";

/** Per-rule configuration overrides keyed by rule id. */
export interface RuleConfig {
  readonly severity?: Severity;
  readonly enabled?: boolean;
  readonly options?: Readonly<Record<string, unknown>>;
}

export interface AnalyzeOptions {
  readonly keywords?: readonly string[];
  readonly rules?: Readonly<Record<string, RuleConfig>>;
}

export interface CategoryScore {
  readonly category: Category;
  /** 0-100. 100 = no penalties. */
  readonly score: number;
  readonly resultCount: number;
}

export interface AnalysisReport {
  readonly documentHash: string;
  /** Weighted overall score, 0-100. */
  readonly score: number;
  readonly categories: readonly CategoryScore[];
  readonly results: readonly RuleResult[];
  readonly timings: {
    readonly totalMs: number;
    readonly perRuleMs: Readonly<Record<string, number>>;
  };
}

export interface Engine {
  readonly rules: readonly Rule[];
  /** Register additional rules (plugin system). Returns a new engine. */
  use(...rules: Rule[]): Engine;
  analyze(document: ParsedDocument, options?: AnalyzeOptions): AnalysisReport;
}
