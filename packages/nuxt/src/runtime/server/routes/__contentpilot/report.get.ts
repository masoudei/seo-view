import type { AnalysisReport, SourceFormat } from "@contentpilot/core";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

export default defineEventHandler(async (event): Promise<AnalysisReport | { error: string }> => {
  const query = getQuery(event);
  const url = query.url as string | undefined;
  if (!url) return { error: "Missing ?url=" };

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "ContentPilot/1.0" },
    });
    if (!res.ok) return { error: `HTTP ${res.status}` };

    const html = await res.text();
    const format: SourceFormat = "html";
    return engine.analyze(parse(html, format));
  } catch (e: unknown) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
});
