import type { AnalysisReport, AnalyzeOptions, SourceFormat } from "@contentpilot/core";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

/**
 * Analyze content on the server (Server Component, route handler, or build
 * step). Uses the shared framework-neutral engine + rules unchanged.
 */
export function analyzeContent(
  source: string,
  format: SourceFormat,
  options?: AnalyzeOptions,
): AnalysisReport {
  return engine.analyze(parse(source, format), options);
}
