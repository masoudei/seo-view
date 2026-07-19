import { defineComponent, h, onMounted, ref, type VNode, nextTick } from "vue";
import type { RuleResult } from "@contentpilot/core";
import { useContentPilot } from "./composable.js";
import { ScoreRing, IssueList } from "./components.js";

type Style = Record<string, string | number>;

const s = {
  overlay: {
    position: "fixed",
    top: "0",
    right: "0",
    zIndex: "9998",
    height: "100%",
    width: "400px",
    boxShadow: "0 0 40px rgba(0,0,0,0.15)",
    overflowY: "auto",
    background: "#fff",
    borderLeft: "1px solid #e5e7eb",
    fontFamily: 'system-ui, -apple-system, "Segoe UI", sans-serif',
    fontSize: "13px",
    color: "#1f2937",
    transition: "transform 0.25s ease",
  },
  header: {
    position: "sticky",
    top: "0",
    zIndex: "10",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "12px 20px",
    borderBottom: "1px solid #e5e7eb",
    background: "rgba(255,255,255,0.95)",
    backdropFilter: "blur(6px)",
  },
  section: {
    padding: "16px 20px",
    borderBottom: "1px solid #e5e7eb",
  },
  btn: {
    border: "none",
    background: "transparent",
    cursor: "pointer",
    color: "#9ca3af",
    padding: "4px 8px",
    borderRadius: "4px",
    fontSize: "10px",
    transition: "color 0.15s",
  },
  row: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    padding: "6px 12px",
    borderRadius: "6px",
    background: "#f9fafb",
    marginBottom: "4px",
  },
} as const;

function catScoreStyle(score: number): Style {
  return {
    fontSize: "12px",
    fontWeight: 600,
    fontVariantNumeric: "tabular-nums",
    color: score >= 90 ? "#16a34a" : score >= 70 ? "#ca8a04" : score >= 50 ? "#ea580c" : "#dc2626",
  };
}

const severityIcon = (sev: string) => (sev === "error" ? "✕" : sev === "warning" ? "⚠" : "ℹ");

const severityColor = (sev: string) =>
  sev === "error"
    ? "#ef4444"
    : sev === "warning"
      ? "#ca8a04"
      : sev === "info"
        ? "#3b82f6"
        : "#9ca3af";

function copy(text: string) {
  navigator.clipboard?.writeText(text).catch(() => {});
}

export const ContentPilotDevtools = defineComponent({
  name: "ContentPilotDevtools",
  setup() {
    const { report, analyze } = useContentPilot();
    const open = ref(false);
    const loading = ref(true);

    onMounted(() => {
      nextTick(() => {
        try {
          analyze(document.documentElement.outerHTML, "html");
        } catch {
          // never break the page
        }
        loading.value = false;
      });
    });

    return () => {
      const children: VNode[] = [];

      // ── Toggle button ──
      children.push(
        h(
          "button",
          {
            style: {
              position: "fixed",
              bottom: "20px",
              right: "20px",
              zIndex: "9999",
              width: "44px",
              height: "44px",
              borderRadius: "50%",
              border: "none",
              cursor: "pointer",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontSize: "11px",
              fontWeight: 700,
              letterSpacing: "0.05em",
              transition: "all 0.2s",
              boxShadow: "0 4px 14px rgba(0,0,0,0.25)",
              background: open.value ? "#16a34a" : "#22c55e",
            },
            onClick: () => {
              open.value = !open.value;
            },
            title: open.value ? "Close ContentPilot" : "Open ContentPilot",
          },
          open.value ? "+" : "CP",
        ),
      );

      // ── Slide panel ──
      if (open.value) {
        const panel: VNode[] = [];

        // Header
        panel.push(
          h("div", { style: s.header }, [
            h(
              "span",
              {
                style: {
                  fontWeight: 600,
                  fontSize: "14px",
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                },
              },
              [
                h("span", {
                  style: {
                    display: "inline-block",
                    width: "8px",
                    height: "8px",
                    borderRadius: "50%",
                    background: "#22c55e",
                  },
                }),
                "ContentPilot",
              ],
            ),
            h("div", { style: { display: "flex", gap: "4px" } }, [
              h(
                "button",
                {
                  style: s.btn,
                  onClick: () => report.value && copy(JSON.stringify(report.value, null, 2)),
                  title: "Export JSON",
                },
                "⎘ JSON",
              ),
              h(
                "button",
                {
                  style: { ...s.btn, fontSize: "16px", lineHeight: "1" },
                  onClick: () => {
                    open.value = false;
                  },
                  title: "Close",
                },
                "✕",
              ),
            ]),
          ]),
        );

        if (loading.value) {
          panel.push(
            h(
              "div",
              {
                style: { padding: "80px 0", textAlign: "center", color: "#9ca3af" },
              },
              "Analyzing…",
            ),
          );
        } else if (report.value) {
          const r = report.value;

          // ── Score ring section ──
          panel.push(
            h(
              "div",
              {
                style: {
                  ...s.section,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                },
              },
              [
                h(ScoreRing, { score: r.score, size: 96, strokeWidth: 7 }),
                h(
                  "div",
                  {
                    style: {
                      marginTop: "8px",
                      display: "flex",
                      alignItems: "center",
                      gap: "12px",
                      fontSize: "11px",
                      color: "#9ca3af",
                    },
                  },
                  [
                    h("span", `${r.results.length} issue${r.results.length === 1 ? "" : "s"}`),
                    h("span", {
                      style: {
                        width: "4px",
                        height: "4px",
                        borderRadius: "50%",
                        background: "#d1d5db",
                        display: "inline-block",
                      },
                    }),
                    h("span", `${r.timings.totalMs.toFixed(0)}ms`),
                  ],
                ),
              ],
            ),
          );

          // ── Issues section ──
          panel.push(
            h("div", { style: s.section }, [
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  },
                },
                [
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "10px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "#9ca3af",
                      },
                    },
                    "Issues",
                  ),
                  h(
                    "button",
                    {
                      style: s.btn,
                      onClick: () => {
                        const data = r.results.map((x: RuleResult) => ({
                          rule: x.ruleId,
                          severity: x.severity,
                          message: x.message,
                          scoreDelta: x.scoreDelta,
                        }));
                        copy(JSON.stringify(data, null, 2));
                      },
                    },
                    "⎘ Copy",
                  ),
                ],
              ),
              h(IssueList, { results: r.results }),
            ]),
          );

          // ── Categories section ──
          panel.push(
            h("div", { style: s.section }, [
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  },
                },
                [
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "10px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "#9ca3af",
                      },
                    },
                    "Categories",
                  ),
                  h(
                    "button",
                    {
                      style: s.btn,
                      onClick: () => copy(JSON.stringify(r.categories, null, 2)),
                    },
                    "⎘ Copy",
                  ),
                ],
              ),
              h(
                "div",
                r.categories.map((cat) =>
                  h("div", { style: s.row }, [
                    h(
                      "span",
                      {
                        style: {
                          fontSize: "12px",
                          fontWeight: 500,
                          color: "#374151",
                          textTransform: "capitalize",
                        },
                      },
                      [
                        `${cat.category}`,
                        cat.resultCount > 0
                          ? h(
                              "span",
                              { style: { color: "#9ca3af", fontWeight: 400 } },
                              ` (${cat.resultCount})`,
                            )
                          : null,
                      ],
                    ),
                    h("span", { style: catScoreStyle(cat.score) }, `${cat.score}`),
                  ]),
                ),
              ),
            ]),
          );

          // ── All Issues (detail) section ──
          panel.push(
            h("div", { style: s.section }, [
              h(
                "div",
                {
                  style: {
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    marginBottom: "12px",
                  },
                },
                [
                  h(
                    "span",
                    {
                      style: {
                        fontSize: "10px",
                        fontWeight: 600,
                        textTransform: "uppercase",
                        letterSpacing: "0.05em",
                        color: "#9ca3af",
                      },
                    },
                    "All Issues",
                  ),
                  h(
                    "button",
                    {
                      style: s.btn,
                      onClick: () => copy(JSON.stringify(r.results, null, 2)),
                    },
                    "⎘ JSON",
                  ),
                ],
              ),
              ...r.results.map((res: RuleResult, i: number) =>
                h(
                  "div",
                  {
                    key: i,
                    style: {
                      display: "flex",
                      gap: "8px",
                      padding: "6px 8px",
                      borderRadius: "4px",
                      transition: "background 0.15s",
                      cursor: "default",
                    },
                    onMouseenter: (e: MouseEvent) => {
                      (e.currentTarget as HTMLElement).style.background = "#f9fafb";
                    },
                    onMouseleave: (e: MouseEvent) => {
                      (e.currentTarget as HTMLElement).style.background = "transparent";
                    },
                  },
                  [
                    h(
                      "span",
                      {
                        style: {
                          fontSize: "12px",
                          lineHeight: "1.4",
                          color: severityColor(res.severity),
                          flexShrink: 0,
                          width: "16px",
                          textAlign: "center",
                        },
                      },
                      severityIcon(res.severity),
                    ),
                    h("div", { style: { flex: 1, minWidth: 0 } }, [
                      h(
                        "p",
                        {
                          style: {
                            margin: 0,
                            fontSize: "12px",
                            lineHeight: "1.4",
                            color: "#374151",
                          },
                        },
                        res.message,
                      ),
                      h(
                        "p",
                        {
                          style: {
                            margin: "2px 0 0",
                            fontSize: "10px",
                            color: "#9ca3af",
                            fontFamily: "monospace",
                            overflow: "hidden",
                            textOverflow: "ellipsis",
                            whiteSpace: "nowrap",
                          },
                        },
                        [res.ruleId, res.scoreDelta ? ` · ${res.scoreDelta}` : ""],
                      ),
                    ]),
                    h(
                      "button",
                      {
                        style: {
                          ...s.btn,
                          opacity: "0",
                          transition: "opacity 0.15s",
                          alignSelf: "flex-start",
                        },
                        onMouseenter: (e: MouseEvent) => {
                          (e.currentTarget as HTMLElement).style.opacity = "1";
                        },
                        onMouseleave: (e: MouseEvent) => {
                          (e.currentTarget as HTMLElement).style.opacity = "0";
                        },
                        onClick: () => copy(JSON.stringify(res, null, 2)),
                        title: "Copy issue JSON",
                      },
                      "⎘",
                    ),
                  ],
                ),
              ),
            ]),
          );
        }

        panel.push(h("div", { style: { height: "1px" } }));

        children.push(h("aside", { style: s.overlay }, panel));
      }

      return children;
    };
  },
});
