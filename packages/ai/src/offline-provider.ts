import type { AiProvider, AiSuggestion, AiSuggestionRequest } from "@contentpilot/core";

/**
 * Deterministic, dependency-free provider that turns rule findings into
 * actionable suggestions without calling an external model. Useful as a
 * default, for tests, and for offline/CI environments.
 * ponytail: heuristic templates only; real LLM providers implement the same
 * AiProvider interface and can replace this at runtime.
 */
export const offlineProvider: AiProvider = {
  id: "offline",
  async suggest(request: AiSuggestionRequest): Promise<AiSuggestion[]> {
    const out: AiSuggestion[] = [];
    for (const result of request.results ?? []) {
      out.push({
        title: `Fix: ${result.ruleId}`,
        body: result.fix?.description ?? result.message,
        ruleId: result.ruleId,
        confidence: 0.5,
      });
    }
    const kw = request.keywords?.[0];
    if (kw && !request.text.toLowerCase().includes(kw.toLowerCase())) {
      out.push({
        title: "Add focus keyword",
        body: `The focus keyword "${kw}" does not appear in the content. Work it naturally into an early paragraph.`,
        confidence: 0.6,
      });
    }
    return out;
  },
};
