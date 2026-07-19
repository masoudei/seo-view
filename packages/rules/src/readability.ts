import type { Rule, RuleResult } from "@contentpilot/core";
import { defineRule } from "@contentpilot/core";
import {
  fleschReadingEase,
  passiveSentenceRatio,
  sentences,
  transitionSentenceRatio,
  words,
} from "./text.js";

const MIN_WORDS = 300;
const FLESCH_MIN = 50;
const PASSIVE_MAX = 0.1;
const TRANSITION_MIN = 0.3;
const LONG_SENTENCE_WORDS = 25;

export const contentLengthRule: Rule = defineRule({
  id: "content/length",
  category: "content",
  severity: "warning",
  meta: {
    title: "Content length",
    description: `Aim for at least ${MIN_WORDS} words of content.`,
  },
  analyze({ document }): RuleResult[] {
    const count = words(document.text).length;
    if (count >= MIN_WORDS) return [];
    return [
      {
        ruleId: "content/length",
        category: "content",
        severity: "warning",
        message: `Content is thin (${count} words, aim for ${MIN_WORDS}+).`,
        scoreDelta: -8,
        data: { words: count, min: MIN_WORDS },
      },
    ];
  },
});

export const fleschRule: Rule = defineRule({
  id: "readability/flesch",
  category: "readability",
  severity: "warning",
  meta: {
    title: "Reading ease",
    description: `Flesch Reading Ease should be at least ${FLESCH_MIN}.`,
  },
  analyze({ document }): RuleResult[] {
    if (words(document.text).length < 50) return [];
    const score = Math.round(fleschReadingEase(document.text));
    if (score >= FLESCH_MIN) return [];
    return [
      {
        ruleId: "readability/flesch",
        category: "readability",
        severity: "warning",
        message: `Text is hard to read (Flesch ${score}, aim for ${FLESCH_MIN}+).`,
        scoreDelta: -6,
        data: { flesch: score, min: FLESCH_MIN },
      },
    ];
  },
});

export const passiveVoiceRule: Rule = defineRule({
  id: "readability/passive-voice",
  category: "readability",
  severity: "info",
  meta: {
    title: "Passive voice",
    description: `Keep passive sentences under ${PASSIVE_MAX * 100}%.`,
  },
  analyze({ document }): RuleResult[] {
    if (sentences(document.text).length < 5) return [];
    const ratio = passiveSentenceRatio(document.text);
    if (ratio <= PASSIVE_MAX) return [];
    return [
      {
        ruleId: "readability/passive-voice",
        category: "readability",
        severity: "info",
        message: `High passive voice usage (${Math.round(ratio * 100)}%).`,
        scoreDelta: -4,
        data: { ratio },
      },
    ];
  },
});

export const transitionWordsRule: Rule = defineRule({
  id: "readability/transition-words",
  category: "readability",
  severity: "info",
  meta: {
    title: "Transition words",
    description: `At least ${TRANSITION_MIN * 100}% of sentences should use transitions.`,
  },
  analyze({ document }): RuleResult[] {
    if (sentences(document.text).length < 5) return [];
    const ratio = transitionSentenceRatio(document.text);
    if (ratio >= TRANSITION_MIN) return [];
    return [
      {
        ruleId: "readability/transition-words",
        category: "readability",
        severity: "info",
        message: `Few transition words (${Math.round(ratio * 100)}% of sentences).`,
        scoreDelta: -3,
        data: { ratio, min: TRANSITION_MIN },
      },
    ];
  },
});

export const longSentenceRule: Rule = defineRule({
  id: "readability/long-sentences",
  category: "readability",
  severity: "info",
  meta: {
    title: "Sentence length",
    description: `Flag sentences longer than ${LONG_SENTENCE_WORDS} words.`,
  },
  analyze({ document }): RuleResult[] {
    const long = sentences(document.text).filter(
      (s) => words(s).length > LONG_SENTENCE_WORDS,
    ).length;
    const total = sentences(document.text).length;
    if (total < 5 || long / total <= 0.25) return [];
    return [
      {
        ruleId: "readability/long-sentences",
        category: "readability",
        severity: "info",
        message: `${long} of ${total} sentences exceed ${LONG_SENTENCE_WORDS} words.`,
        scoreDelta: -3,
        data: { long, total },
      },
    ];
  },
});

export const readabilityRules: readonly Rule[] = [
  contentLengthRule,
  fleschRule,
  passiveVoiceRule,
  transitionWordsRule,
  longSentenceRule,
];
