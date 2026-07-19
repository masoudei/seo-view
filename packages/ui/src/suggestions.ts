import type { AiSuggestion } from "@contentpilot/core";

export interface FormattedSuggestion {
  readonly title: string;
  readonly body: string;
  readonly ruleId?: string | undefined;
  readonly confidenceLabel: string;
}

export function formatConfidence(confidence?: number): string {
  if (confidence === undefined) return "";
  if (confidence >= 0.8) return "High";
  if (confidence >= 0.5) return "Medium";
  return "Low";
}

export function formatSuggestions(suggestions: readonly AiSuggestion[]): FormattedSuggestion[] {
  return suggestions.map((s) => ({
    title: s.title,
    body: s.body,
    ...(s.ruleId !== undefined ? { ruleId: s.ruleId } : {}),
    confidenceLabel: formatConfidence(s.confidence),
  }));
}
