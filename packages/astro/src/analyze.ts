import type { AnalysisReport, AnalyzeOptions, SourceFormat } from "@contentpilot/core";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

/**
 * Analyze content at build time or in an Astro endpoint. Astro runs on the
 * server by default, so this is the primary integration point. Uses the
 * shared framework-neutral engine + rules unchanged.
 */
export function analyzeContent(
  source: string,
  format: SourceFormat,
  options?: AnalyzeOptions,
): AnalysisReport {
  return engine.analyze(parse(source, format), options);
}
