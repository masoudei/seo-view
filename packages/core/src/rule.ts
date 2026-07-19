import type { Category, Severity } from "./categories.js";
import type { ParsedDocument, TextSpan } from "./document.js";

/** A single finding produced by a rule for a document. */
export interface RuleResult {
  readonly ruleId: string;
  readonly category: Category;
  readonly severity: Severity;
  /** Human-readable explanation of the finding. */
  readonly message: string;
  /**
   * Score delta in the range [-100, 0]. `0` means the rule passed.
   * Negative values penalize the category score.
   */
  readonly scoreDelta: number;
  readonly span?: TextSpan;
  /** Optional structured data for the UI (counts, thresholds, etc.). */
  readonly data?: Readonly<Record<string, unknown>>;
  /** Optional suggested fix. */
  readonly fix?: RuleFix;
}

export interface RuleFix {
  readonly description: string;
  /** Replacement text to apply over `span` in the raw source. */
  readonly replacement?: string;
  readonly span?: TextSpan;
}

/**
 * Context passed to every rule. Extends over time without breaking the
 * public rule signature. Additional cross-document data (site graph,
 * previous results) lives here.
 */
export interface RuleContext {
  readonly document: ParsedDocument;
  /** User-tunable options resolved for this rule id. */
  readonly options: Readonly<Record<string, unknown>>;
  /** Focus keyword(s) for keyword-density / semantic rules. */
  readonly keywords?: readonly string[];
}

/**
 * The core rule contract. Rules are pure functions of context: no side
 * effects, no framework APIs. `analyze` may return zero, one, or many
 * results. Returning an empty array means the rule passed with no findings.
 */
export interface Rule {
  readonly id: string;
  readonly category: Category;
  readonly severity: Severity;
  readonly meta: RuleMeta;
  analyze(ctx: RuleContext): RuleResult[];
}

export interface RuleMeta {
  readonly title: string;
  readonly description: string;
  /** Link to documentation for this rule. */
  readonly url?: string;
  /** JSON-schema-ish description of accepted options, for editor tooling. */
  readonly options?: Readonly<Record<string, unknown>>;
}

/** Helper to author a rule with inference-friendly ergonomics. */
export function defineRule(rule: Rule): Rule {
  return rule;
}
