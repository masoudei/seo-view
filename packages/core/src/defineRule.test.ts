import { describe, expect, it } from "vitest";
import { defineRule } from "./rule.js";

describe("defineRule", () => {
  it("returns the rule as-is", () => {
    const rule = defineRule({
      id: "test/foo",
      category: "seo",
      severity: "error",
      meta: { title: "Test", description: "Testing." },
      analyze: () => [],
    });
    expect(rule.id).toBe("test/foo");
    expect(rule.analyze({ document: {} as never, options: {} })).toEqual([]);
  });
});
