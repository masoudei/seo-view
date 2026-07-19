import { describe, expect, it } from "vitest";
import { analyzeContent } from "./analyze";

describe("analyzeContent (astro)", () => {
  it("analyzes markdown and returns a report", () => {
    const report = analyzeContent("---\ntitle: Hi\n---\n\nShort body.", "markdown");
    expect(report.score).toBeGreaterThanOrEqual(0);
    expect(report.score).toBeLessThanOrEqual(100);
  });
});

describe("contentPilot integration", () => {
  it("exposes a config-setup hook", async () => {
    const integration = (await import("./integration")).contentPilot();
    expect(integration.name).toBe("@contentpilot/astro");
    expect(typeof integration.hooks["astro:config:setup"]).toBe("function");
  });
});
