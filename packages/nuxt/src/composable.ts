import { computed, ref, type Ref } from "vue";
import type { AnalysisReport, AnalyzeOptions, SourceFormat } from "@seopilot/core";
import { createEngine } from "@seopilot/engine";
import { allRules } from "@seopilot/rules";
import { parse } from "@seopilot/parser";

const engine = createEngine(allRules);

export interface UseSeoPilot {
  readonly report: Ref<AnalysisReport | null>;
  readonly score: Ref<number>;
  analyze: (source: string, format: SourceFormat, options?: AnalyzeOptions) => AnalysisReport;
}

/**
 * Reactive analysis composable. Framework-independent engine + rules are
 * imported directly; this only adds Vue reactivity, so the same logic runs in
 * the CLI, tests, and other adapters unchanged.
 */
export function useSeoPilot(): UseSeoPilot {
  const report = ref<AnalysisReport | null>(null);
  const score = computed(() => report.value?.score ?? 0);

  function analyze(source: string, format: SourceFormat, options?: AnalyzeOptions): AnalysisReport {
    const doc = parse(source, format);
    const result = engine.analyze(doc, options);
    report.value = result;
    return result;
  }

  return { report, score, analyze };
}
