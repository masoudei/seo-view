import { defineComponent, h, type PropType } from "vue";
import type { AnalysisReport, AiSuggestion, RuleResult } from "@contentpilot/core";
import {
  computeScoreRing,
  groupBySeverity,
  formatSuggestions,
  TOKENS,
  sidebar,
  scoreRing as ringStyles,
  issueList,
  suggestions as sugStyles,
} from "@contentpilot/ui";

/* ─── ScoreRing ─────────────────────────────────────────── */

export const ScoreRing = defineComponent({
  name: "ContentPilotScoreRing",
  props: {
    score: { type: Number, required: true },
    size: { type: Number, default: 120 },
    strokeWidth: { type: Number, default: 8 },
  },
  setup(props) {
    return () => {
      const v = computeScoreRing(props.score, props.size, props.strokeWidth);
      const cx = props.size / 2;
      const cy = props.size / 2;
      return h("div", { style: ringStyles.container }, [
        h(
          "svg",
          {
            width: props.size,
            height: props.size,
            viewBox: `0 0 ${props.size} ${props.size}`,
          },
          [
            h("circle", {
              cx,
              cy,
              r: v.radius,
              fill: "none",
              stroke: "#e5e7eb",
              "stroke-width": props.strokeWidth,
            }),
            h("circle", {
              cx,
              cy,
              r: v.radius,
              fill: "none",
              stroke: v.color,
              "stroke-width": props.strokeWidth,
              "stroke-linecap": "round",
              "stroke-dasharray": `${v.circumference}`,
              "stroke-dashoffset": `${v.offset}`,
              transform: `rotate(-90 ${cx} ${cy})`,
              style: { transition: "stroke-dashoffset 0.5s ease" },
            }),
            h(
              "text",
              {
                x: cx,
                y: cy,
                "text-anchor": "middle",
                "dominant-baseline": "central",
                fill: "#111827",
                "font-size": props.size > 80 ? "24px" : "16px",
                "font-weight": 700,
                "font-family": TOKENS.font,
              },
              `${v.score}`,
            ),
          ],
        ),
        h("span", { style: ringStyles.label }, v.label),
      ]);
    };
  },
});

/* ─── IssueList ─────────────────────────────────────────── */

export const IssueList = defineComponent({
  name: "ContentPilotIssueList",
  props: {
    results: { type: Array as PropType<readonly RuleResult[]>, required: true },
  },
  setup(props) {
    return () => {
      const groups = groupBySeverity(props.results);
      if (groups.length === 0) {
        return h(
          "p",
          {
            style: { color: TOKENS.textSecondary, fontSize: TOKENS.fontSize.sm },
          },
          "No issues found.",
        );
      }
      return h(
        "div",
        groups.map((g) =>
          h("div", { style: { marginTop: "8px" } }, [
            h(
              "div",
              {
                style: {
                  fontSize: TOKENS.fontSize.xs,
                  fontWeight: 600,
                  color: TOKENS.textSecondary,
                  marginBottom: "4px",
                },
              },
              `${g.count} ${g.icon.label}${g.count === 1 ? "" : "s"}`,
            ),
            ...g.results.map((r) =>
              h("div", { style: issueList.item }, [
                h("span", { style: { ...issueList.icon, color: g.icon.color } }, g.icon.icon),
                h(
                  "span",
                  {
                    style: issueList.message,
                    title: r.ruleId,
                  },
                  r.message,
                ),
              ]),
            ),
          ]),
        ),
      );
    };
  },
});

/* ─── SuggestionsPanel ──────────────────────────────────── */

export const SuggestionsPanel = defineComponent({
  name: "ContentPilotSuggestionsPanel",
  props: {
    suggestions: { type: Array as PropType<AiSuggestion[]>, required: true },
  },
  setup(props) {
    return () => {
      const items = formatSuggestions(props.suggestions);
      if (items.length === 0) {
        return h(
          "p",
          {
            style: { color: TOKENS.textSecondary, fontSize: TOKENS.fontSize.sm },
          },
          "No suggestions available.",
        );
      }
      return h(
        "div",
        items.map((item) =>
          h("div", { style: sugStyles.item }, [
            h("strong", { style: { fontWeight: 600 } }, item.title),
            item.confidenceLabel
              ? h("span", { style: sugStyles.badge }, item.confidenceLabel)
              : null,
            h("p", { style: { margin: "4px 0 0", color: TOKENS.textSecondary } }, item.body),
          ]),
        ),
      );
    };
  },
});

/* ─── Sidebar (composed) ────────────────────────────────── */

export const Sidebar = defineComponent({
  name: "ContentPilotSidebar",
  props: {
    report: { type: Object as PropType<AnalysisReport>, required: true },
    suggestions: { type: Array as PropType<AiSuggestion[]>, default: () => [] },
  },
  setup(props) {
    return () =>
      h("div", { style: sidebar.container }, [
        h("div", { style: sidebar.header }, "ContentPilot"),
        h(ScoreRing, { score: props.report.score, size: 100, strokeWidth: 6 }),
        h("div", { style: sidebar.section }, [
          h("div", { style: sidebar.sectionTitle }, "Issues"),
          h(IssueList, { results: props.report.results }),
        ]),
        props.suggestions.length > 0
          ? h("div", { style: sidebar.section }, [
              h("div", { style: sidebar.sectionTitle }, "Suggestions"),
              h(SuggestionsPanel, { suggestions: props.suggestions }),
            ])
          : null,
      ]);
  },
});
