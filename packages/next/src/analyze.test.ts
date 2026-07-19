import { describe, expect, it } from "vitest";
import { analyzeContent } from "./analyze";

describe("analyzeContent", () => {
  it("analyzes html and returns a report", () => {
    const report = analyzeContent(
      "<html><head><title>My Page</title></head><body><h1>Hi</h1></body></html>",
      "html",
    );
    expect(report.score).toBeGreaterThanOrEqual(0);
    expect(report.score).toBeLessThanOrEqual(100);
    expect(report.results.length).toBeGreaterThan(0);
  });
});
