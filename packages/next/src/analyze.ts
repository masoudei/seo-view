import type { AnalysisReport, AnalyzeOptions, SourceFormat } from "@seopilot/core";
import { createEngine } from "@seopilot/engine";
import { allRules } from "@seopilot/rules";
import { parse } from "@seopilot/parser";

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
