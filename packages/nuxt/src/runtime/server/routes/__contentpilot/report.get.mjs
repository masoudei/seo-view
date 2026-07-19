import { defineEventHandler, getQuery, setHeader } from "h3";
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const engine = createEngine(allRules);

export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const url = query.url;
  if (!url) return { error: "Missing ?url=" };

  try {
    const res = await fetch(url, {
      headers: { "User-Agent": "ContentPilot/1.0" },
    });
    if (!res.ok) return { error: "HTTP " + res.status };

    const html = await res.text();
    return engine.analyze(parse(html, "html"));
  } catch (e) {
    return { error: e instanceof Error ? e.message : String(e) };
  }
});
