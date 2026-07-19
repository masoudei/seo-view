import { describe, expect, it } from "vitest";
import { AiRegistry } from "./registry.js";
import { offlineProvider } from "./offline-provider.js";

describe("AiRegistry", () => {
  it("registers a provider and makes it the default", () => {
    const r = new AiRegistry();
    r.register(offlineProvider, true);
    expect(r.get().id).toBe("offline");
  });

  it("returns a provider by id", () => {
    const r = new AiRegistry().register(offlineProvider);
    expect(r.get("offline").id).toBe("offline");
  });

  it("throws when no provider registered", () => {
    expect(() => new AiRegistry().get()).toThrow("No AI provider");
  });

  it("last registered becomes default", () => {
    const r = new AiRegistry();
    r.register(offlineProvider);
    expect(r.get().id).toBe("offline");
  });
});

describe("offlineProvider", () => {
  it("suggests fixes from rule results", async () => {
    const suggestions = await offlineProvider.suggest({
      text: "hello",
      results: [
        {
          ruleId: "test/r",
          category: "seo",
          severity: "warning",
          message: "Fix me",
          scoreDelta: -5,
        },
      ],
    });
    expect(suggestions).toHaveLength(1);
    expect(suggestions[0]?.ruleId).toBe("test/r");
  });

  it("flags missing keyword", async () => {
    const suggestions = await offlineProvider.suggest({ text: "hello", keywords: ["seo"] });
    expect(suggestions.some((s) => s.title.includes("keyword"))).toBe(true);
  });
});
