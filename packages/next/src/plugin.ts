export interface ContentPilotNextOptions {
  /** Reserved for future build-time analysis hooks. */
  enabled?: boolean;
}

type NextConfig = Record<string, unknown>;

/**
 * Next.js config wrapper. Transpiles the ContentPilot workspace packages so
 * they work in both the App and Pages routers without extra setup.
 * ponytail: no build-time content scanning yet; add a webpack/turbopack loader
 * here when static analysis at build time is wanted.
 */
export function withContentPilot(
  nextConfig: NextConfig = {},
  _options: ContentPilotNextOptions = {},
): NextConfig {
  void _options;
  const existing = Array.isArray(nextConfig.transpilePackages)
    ? (nextConfig.transpilePackages as string[])
    : [];
  const pkgs = [
    "@contentpilot/core",
    "@contentpilot/engine",
    "@contentpilot/parser",
    "@contentpilot/rules",
    "@contentpilot/ui",
    "@contentpilot/next",
  ];
  return {
    ...nextConfig,
    transpilePackages: [...new Set([...existing, ...pkgs])],
  };
}
