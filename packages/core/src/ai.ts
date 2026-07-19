import type { RuleResult } from "./rule.js";

/**
 * Provider-agnostic AI suggestion interface. Concrete providers (OpenAI,
 * Anthropic, local models) implement this. Engine and rules depend only on
 * this contract, never on a vendor SDK.
 */
export interface AiSuggestionRequest {
  readonly text: string;
  readonly keywords?: readonly string[];
  /** Findings the model should try to address. */
  readonly results?: readonly RuleResult[];
  readonly locale?: string;
}

export interface AiSuggestion {
  readonly title: string;
  readonly body: string;
  /** Optional rule id this suggestion relates to. */
  readonly ruleId?: string;
  readonly confidence?: number;
}

export interface AiProvider {
  readonly id: string;
  suggest(request: AiSuggestionRequest): Promise<AiSuggestion[]>;
}
