export const TOKENS = {
  font: "system-ui, -apple-system, 'Segoe UI', Roboto, sans-serif",
  fontSize: {
    xs: "11px",
    sm: "13px",
    base: "14px",
    lg: "16px",
    xl: "20px",
    xxl: "28px",
  },
  spacing: {
    xs: "4px",
    sm: "8px",
    md: "12px",
    lg: "16px",
    xl: "24px",
  },
  borderRadius: "8px",
  bg: "#ffffff",
  border: "#e5e7eb",
  text: "#111827",
  textSecondary: "#6b7280",
} as const;

export const sidebar = {
  container: {
    fontFamily: TOKENS.font,
    fontSize: TOKENS.fontSize.base,
    color: TOKENS.text,
    width: "320px",
    background: TOKENS.bg,
    border: `1px solid ${TOKENS.border}`,
    borderRadius: TOKENS.borderRadius,
    padding: TOKENS.spacing.lg,
    boxSizing: "border-box" as const,
  },
  header: {
    fontSize: TOKENS.fontSize.lg,
    fontWeight: 600,
    marginBottom: TOKENS.spacing.md,
  },
  section: {
    marginTop: TOKENS.spacing.lg,
  },
  sectionTitle: {
    fontSize: TOKENS.fontSize.sm,
    fontWeight: 600,
    textTransform: "uppercase" as const,
    color: TOKENS.textSecondary,
    marginBottom: TOKENS.spacing.sm,
    letterSpacing: "0.5px",
  },
};

export const scoreRing = {
  container: {
    display: "flex",
    flexDirection: "column" as const,
    alignItems: "center",
    gap: TOKENS.spacing.sm,
  },
  label: {
    fontSize: TOKENS.fontSize.sm,
    fontWeight: 500,
  },
};

export const issueList = {
  item: {
    display: "flex",
    gap: TOKENS.spacing.sm,
    padding: `${TOKENS.spacing.xs} 0`,
    fontSize: TOKENS.fontSize.sm,
    lineHeight: "1.4",
  },
  icon: {
    flexShrink: 0,
    width: "16px",
    textAlign: "center" as const,
    fontSize: TOKENS.fontSize.sm,
  },
  message: {
    flex: 1,
  },
};

export const suggestions = {
  item: {
    padding: `${TOKENS.spacing.sm} 0`,
    borderBottom: `1px solid ${TOKENS.border}`,
    fontSize: TOKENS.fontSize.sm,
  },
  badge: {
    display: "inline-block",
    padding: "1px 6px",
    borderRadius: "4px",
    fontSize: TOKENS.fontSize.xs,
    fontWeight: 500,
    marginLeft: TOKENS.spacing.xs,
  },
};
