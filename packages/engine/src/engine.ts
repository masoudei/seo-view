import type {
  AnalysisReport,
  AnalyzeOptions,
  Engine,
  ParsedDocument,
  Rule,
  RuleContext,
  RuleResult,
} from "@contentpilot/core";
import { overallScore, scoreByCategory } from "./scoring.js";

const now = (): number => {
  const perf =
    typeof globalThis !== "undefined" && typeof globalThis.performance?.now === "function"
      ? globalThis.performance
      : undefined;
  return perf ? perf.now() : Date.now();
};

class ContentPilotEngine implements Engine {
  readonly rules: readonly Rule[];
  /** Memoized reports keyed by document hash + options signature. */
  private readonly cache = new Map<string, AnalysisReport>();

  constructor(rules: readonly Rule[]) {
    this.rules = rules;
  }

  use(...rules: Rule[]): Engine {
    return new ContentPilotEngine([...this.rules, ...rules]);
  }

  analyze(document: ParsedDocument, options: AnalyzeOptions = {}): AnalysisReport {
    const cacheKey = `${document.hash}::${JSON.stringify(options)}`;
    const cached = this.cache.get(cacheKey);
    if (cached) return cached;

    const results: RuleResult[] = [];
    const perRuleMs: Record<string, number> = {};
    const startedAt = now();

    for (const rule of this.rules) {
      const cfg = options.rules?.[rule.id];
      if (cfg?.enabled === false) continue;

      const ctx: RuleContext = {
        document,
        options: cfg?.options ?? {},
        ...(options.keywords ? { keywords: options.keywords } : {}),
      };

      const ruleStart = now();
      const ruleResults = rule.analyze(ctx);
      perRuleMs[rule.id] = now() - ruleStart;

      const severityOverride = cfg?.severity;
      for (const res of ruleResults) {
        results.push(severityOverride ? { ...res, severity: severityOverride } : res);
      }
    }

    const categories = scoreByCategory(results);
    const report: AnalysisReport = {
      documentHash: document.hash,
      score: overallScore(categories),
      categories,
      results,
      timings: { totalMs: now() - startedAt, perRuleMs },
    };

    this.cache.set(cacheKey, report);
    return report;
  }
}

export function createEngine(rules: readonly Rule[] = []): Engine {
  return new ContentPilotEngine(rules);
}
