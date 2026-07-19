import type { CSSProperties } from "react";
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

type Style = CSSProperties;

export interface ScoreRingProps {
  score: number;
  size?: number;
  strokeWidth?: number;
}

export function ScoreRing({ score, size = 120, strokeWidth = 8 }: ScoreRingProps) {
  const v = computeScoreRing(score, size, strokeWidth);
  const cx = size / 2;
  const cy = size / 2;
  return (
    <div style={ringStyles.container as Style}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <circle
          cx={cx}
          cy={cy}
          r={v.radius}
          fill="none"
          stroke="#e5e7eb"
          strokeWidth={strokeWidth}
        />
        <circle
          cx={cx}
          cy={cy}
          r={v.radius}
          fill="none"
          stroke={v.color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeDasharray={v.circumference}
          strokeDashoffset={v.offset}
          transform={`rotate(-90 ${cx} ${cy})`}
          style={{ transition: "stroke-dashoffset 0.5s ease" }}
        />
        <text
          x={cx}
          y={cy}
          textAnchor="middle"
          dominantBaseline="central"
          fill="#111827"
          fontSize={size > 80 ? 24 : 16}
          fontWeight={700}
          fontFamily={TOKENS.font}
        >
          {v.score}
        </text>
      </svg>
      <span style={ringStyles.label as Style}>{v.label}</span>
    </div>
  );
}

export interface IssueListProps {
  results: readonly RuleResult[];
}

export function IssueList({ results }: IssueListProps) {
  const groups = groupBySeverity(results);
  if (groups.length === 0) {
    return (
      <p style={{ color: TOKENS.textSecondary, fontSize: TOKENS.fontSize.sm }}>No issues found.</p>
    );
  }
  return (
    <div>
      {groups.map((g) => (
        <div key={g.severity} style={{ marginTop: "8px" }}>
          <div
            style={{
              fontSize: TOKENS.fontSize.xs,
              fontWeight: 600,
              color: TOKENS.textSecondary,
              marginBottom: "4px",
            }}
          >
            {g.count} {g.icon.label}
            {g.count === 1 ? "" : "s"}
          </div>
          {g.results.map((r, i) => (
            <div key={`${r.ruleId}-${i}`} style={issueList.item as Style}>
              <span style={{ ...(issueList.icon as Style), color: g.icon.color }}>
                {g.icon.icon}
              </span>
              <span style={issueList.message as Style} title={r.ruleId}>
                {r.message}
              </span>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export interface SuggestionsPanelProps {
  suggestions: AiSuggestion[];
}

export function SuggestionsPanel({ suggestions }: SuggestionsPanelProps) {
  const items = formatSuggestions(suggestions);
  if (items.length === 0) {
    return (
      <p style={{ color: TOKENS.textSecondary, fontSize: TOKENS.fontSize.sm }}>
        No suggestions available.
      </p>
    );
  }
  return (
    <div>
      {items.map((item, i) => (
        <div key={`${item.title}-${i}`} style={sugStyles.item as Style}>
          <strong style={{ fontWeight: 600 }}>{item.title}</strong>
          {item.confidenceLabel ? (
            <span style={sugStyles.badge as Style}>{item.confidenceLabel}</span>
          ) : null}
          <p style={{ margin: "4px 0 0", color: TOKENS.textSecondary }}>{item.body}</p>
        </div>
      ))}
    </div>
  );
}

export interface SidebarProps {
  report: AnalysisReport;
  suggestions?: AiSuggestion[];
}

export function Sidebar({ report, suggestions = [] }: SidebarProps) {
  return (
    <div style={sidebar.container as Style}>
      <div style={sidebar.header as Style}>ContentPilot</div>
      <ScoreRing score={report.score} size={100} strokeWidth={6} />
      <div style={sidebar.section as Style}>
        <div style={sidebar.sectionTitle as Style}>Issues</div>
        <IssueList results={report.results} />
      </div>
      {suggestions.length > 0 ? (
        <div style={sidebar.section as Style}>
          <div style={sidebar.sectionTitle as Style}>Suggestions</div>
          <SuggestionsPanel suggestions={suggestions} />
        </div>
      ) : null}
    </div>
  );
}
