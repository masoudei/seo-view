import type { AnalysisReport, SourceFormat } from "@contentpilot/core";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

/** Analyze a URL's HTML content. Fetches the page and runs all rules. */
export async function analyzeUrl(url: string): Promise<AnalysisReport> {
  const res = await fetch(url, {
    headers: { "User-Agent": "ContentPilot/1.0" },
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}: ${res.statusText}`);
  const html = await res.text();
  const format: SourceFormat = "html";
  return engine.analyze(parse(html, format));
}
