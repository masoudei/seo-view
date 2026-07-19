import { describe, expect, it } from "vitest";
import { useContentPilot } from "./composable";

describe("useContentPilot", () => {
  it("returns null report before analysis", () => {
    const { report, score } = useContentPilot();
    expect(report.value).toBeNull();
    expect(score.value).toBe(0);
  });

  it("analyzes markdown and populates score", () => {
    const { analyze, score, report } = useContentPilot();
    const r = analyze(
      "# Title\n\nNo meta description here, just body text without enough words.",
      "markdown",
    );
    expect(r.score).toBeGreaterThanOrEqual(0);
    expect(r.score).toBeLessThanOrEqual(100);
    expect(score.value).toBe(r.score);
    expect(report.value).toBeTruthy();
    expect(report.value?.score).toBe(r.score);
  });
});
