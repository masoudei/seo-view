import { computed, ref, type Ref } from "vue";
import type { AnalysisReport, AnalyzeOptions, SourceFormat } from "@contentpilot/core";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

export interface UseContentPilot {
  readonly report: Ref<AnalysisReport | null>;
  readonly score: Ref<number>;
  analyze: (source: string, format: SourceFormat, options?: AnalyzeOptions) => AnalysisReport;
}

/**
 * Reactive analysis composable. Framework-independent engine + rules are
 * imported directly; this only adds Vue reactivity, so the same logic runs in
 * the CLI, tests, and other adapters unchanged.
 */
export function useContentPilot(): UseContentPilot {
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
