import { describe, expect, it } from "vitest";
import { CATEGORIES, SEVERITIES } from "./categories.js";

describe("categories", () => {
  it("has known categories", () => {
    expect(CATEGORIES).toContain("seo");
    expect(CATEGORIES).toContain("metadata");
    expect(CATEGORIES).toContain("content");
  });
});

describe("severities", () => {
  it("has known severities", () => {
    expect(SEVERITIES).toContain("error");
    expect(SEVERITIES).toContain("off");
  });
});
