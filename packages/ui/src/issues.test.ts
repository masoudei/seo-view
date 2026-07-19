import { describe, expect, it } from "vitest";
import type { RuleResult } from "@contentpilot/core";
import { getSeverityIcon, groupBySeverity, summaryLine } from "./issues.js";

describe("getSeverityIcon", () => {
  it("returns icon for each severity", () => {
    expect(getSeverityIcon("error").icon).toBe("✕");
    expect(getSeverityIcon("warning").icon).toBe("⚠");
    expect(getSeverityIcon("info").icon).toBe("ℹ");
  });
});

describe("groupBySeverity", () => {
  it("groups results by severity in order", () => {
    const results: RuleResult[] = [
      { ruleId: "r1", category: "seo", severity: "info", message: "m1", scoreDelta: -1 },
      { ruleId: "r2", category: "seo", severity: "error", message: "m2", scoreDelta: -5 },
      { ruleId: "r3", category: "seo", severity: "warning", message: "m3", scoreDelta: -3 },
    ];
    const groups = groupBySeverity(results);
    expect(groups).toHaveLength(3);
    expect(groups[0]?.severity).toBe("error");
    expect(groups[1]?.severity).toBe("warning");
    expect(groups[2]?.severity).toBe("info");
    expect(groups[0]?.count).toBe(1);
  });

  it("returns empty for no results", () => {
    expect(groupBySeverity([])).toHaveLength(0);
  });
});

describe("summaryLine", () => {
  it("generates a summary string", () => {
    const r: RuleResult[] = [
      { ruleId: "r1", category: "seo", severity: "error", message: "m", scoreDelta: -5 },
      { ruleId: "r2", category: "seo", severity: "warning", message: "m", scoreDelta: -3 },
    ];
    const s = summaryLine(r);
    expect(s).toContain("1 Error");
    expect(s).toContain("1 Warning");
  });

  it("returns placeholder for no issues", () => {
    expect(summaryLine([])).toBe("No issues");
  });
});
