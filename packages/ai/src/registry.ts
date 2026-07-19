import type { AiProvider, AiSuggestion, AiSuggestionRequest } from "@contentpilot/core";

/**
 * Holds registered providers and routes suggestion requests. Consumers
 * depend only on this and the core AiProvider interface, never on a vendor
 * SDK, so OpenAI/Anthropic/local providers are drop-in.
 */
export class AiRegistry {
  private readonly providers = new Map<string, AiProvider>();
  private defaultId: string | undefined;

  register(provider: AiProvider, asDefault = false): this {
    this.providers.set(provider.id, provider);
    if (asDefault || this.defaultId === undefined) this.defaultId = provider.id;
    return this;
  }

  get(id?: string): AiProvider {
    const key = id ?? this.defaultId;
    const provider = key ? this.providers.get(key) : undefined;
    if (!provider) throw new Error(`No AI provider registered${id ? ` for id "${id}"` : ""}.`);
    return provider;
  }

  async suggest(request: AiSuggestionRequest, providerId?: string): Promise<AiSuggestion[]> {
    return this.get(providerId).suggest(request);
  }
}
