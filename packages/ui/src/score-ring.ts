export const SCORE_COLORS = {
  excellent: "#22c55e",
  good: "#eab308",
  needsWork: "#f97316",
  poor: "#ef4444",
} as const;

export function getScoreColor(score: number): string {
  if (score >= 90) return SCORE_COLORS.excellent;
  if (score >= 70) return SCORE_COLORS.good;
  if (score >= 50) return SCORE_COLORS.needsWork;
  return SCORE_COLORS.poor;
}

export function getScoreLabel(score: number): string {
  if (score >= 90) return "Excellent";
  if (score >= 70) return "Good";
  if (score >= 50) return "Needs Work";
  return "Poor";
}

export interface ScoreRingVisual {
  readonly color: string;
  readonly label: string;
  readonly score: number;
  readonly circumference: number;
  readonly offset: number;
  readonly radius: number;
}

export function computeScoreRing(score: number, size = 120, strokeWidth = 8): ScoreRingVisual {
  const clamped = Math.min(100, Math.max(0, score));
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - clamped / 100);
  return {
    color: getScoreColor(clamped),
    label: getScoreLabel(clamped),
    score: Math.round(clamped),
    circumference,
    offset,
    radius,
  };
}
