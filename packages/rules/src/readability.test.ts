import { describe, expect, it } from "vitest";
import type { ParsedDocument } from "@contentpilot/core";
import {
  contentLengthRule,
  fleschRule,
  longSentenceRule,
  passiveVoiceRule,
  transitionWordsRule,
} from "./readability.js";

function doc(text: string): ParsedDocument {
  return {
    format: "html",
    raw: "",
    text,
    meta: {},
    headings: [],
    links: [],
    images: [],
    jsonLd: [],
    hash: "0",
  };
}

describe("contentLengthRule", () => {
  it("passes with sufficient words", () => {
    const r = contentLengthRule.analyze({ document: doc("word ".repeat(350)), options: {} });
    expect(r).toHaveLength(0);
  });

  it("fails with thin content", () => {
    const r = contentLengthRule.analyze({ document: doc("thin"), options: {} });
    expect(r).toHaveLength(1);
  });
});

describe("fleschRule", () => {
  it("passes with easy text", () => {
    const r = fleschRule.analyze({
      document: doc("The cat sat on the mat. It was happy. The dog ran."),
      options: {},
    });
    expect(r).toHaveLength(0);
  });

  it("fails with difficult text", () => {
    const r = fleschRule.analyze({
      document: doc(
        "Notwithstanding the aforementioned circumstances the paradigm shift necessitates comprehensive re evaluation. The aforementioned modifications will be implemented subsequent to the completion of the initial phase. Furthermore the comprehensive analysis demonstrated significant improvements. The implementation subsequently followed the established protocol. The committee deliberated extensively before reaching a conclusion. The aforementioned modifications require additional consideration. The department will implement the changes following the review period. The comprehensive evaluation revealed substantial benefits. The participants demonstrated remarkable improvement. The methodology was subsequently validated by independent researchers.",
      ),
      options: {},
    });
    expect(r).toHaveLength(1);
  });
});

describe("passiveVoiceRule", () => {
  it("passes with active voice", () => {
    const r = passiveVoiceRule.analyze({
      document: doc("The cat sat. The dog ran. The bird sang."),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});

describe("transitionWordsRule", () => {
  it("fails without transitions", () => {
    const r = transitionWordsRule.analyze({
      document: doc(
        "The cat sat. The dog ran. The bird sang. The fish swam. The cow jumped. The pig ate.",
      ),
      options: {},
    });
    expect(r).toHaveLength(1);
  });

  it("passes with transitions", () => {
    const r = transitionWordsRule.analyze({
      document: doc(
        "However it rained. Therefore we stayed. Meanwhile the cat napped. Finally we left. Consequently we arrived late.",
      ),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});

describe("longSentenceRule", () => {
  it("passes without long sentences", () => {
    const r = longSentenceRule.analyze({
      document: doc("Short is best. Keep it tight."),
      options: {},
    });
    expect(r).toHaveLength(0);
  });
});
