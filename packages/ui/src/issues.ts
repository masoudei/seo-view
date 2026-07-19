import type { RuleResult, Severity } from "@contentpilot/core";

export interface SeverityIcon {
  readonly icon: string;
  readonly color: string;
  readonly label: string;
}

const SEVERITY_META: Record<Severity, SeverityIcon> = {
  error: { icon: "✕", color: "#ef4444", label: "Error" },
  warning: { icon: "⚠", color: "#eab308", label: "Warning" },
  info: { icon: "ℹ", color: "#3b82f6", label: "Info" },
  off: { icon: "○", color: "#9ca3af", label: "Off" },
};

export function getSeverityIcon(severity: Severity): SeverityIcon {
  return SEVERITY_META[severity];
}

export interface GroupedResult {
  readonly severity: Severity;
  readonly icon: SeverityIcon;
  readonly results: RuleResult[];
  readonly count: number;
}

export function groupBySeverity(results: readonly RuleResult[]): GroupedResult[] {
  const order: Severity[] = ["error", "warning", "info", "off"];
  const map = new Map<Severity, RuleResult[]>();
  for (const r of results) {
    const list = map.get(r.severity) ?? [];
    list.push(r);
    map.set(r.severity, list);
  }
  return order
    .filter((s) => (map.get(s)?.length ?? 0) > 0)
    .map((severity) => ({
      severity,
      icon: SEVERITY_META[severity],
      results: map.get(severity)!,
      count: map.get(severity)!.length,
    }));
}

export function summaryLine(results: readonly RuleResult[]): string {
  const grouped = groupBySeverity(results);
  return (
    grouped.map((g) => `${g.count} ${g.icon.label}${g.count === 1 ? "" : "s"}`).join(", ") ||
    "No issues"
  );
}
