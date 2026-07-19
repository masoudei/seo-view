export interface SeoPilotNextOptions {
  /** Reserved for future build-time analysis hooks. */
  enabled?: boolean;
}

type NextConfig = Record<string, unknown>;

/**
 * Next.js config wrapper. Transpiles the SeoPilot workspace packages so
 * they work in both the App and Pages routers without extra setup.
 * ponytail: no build-time content scanning yet; add a webpack/turbopack loader
 * here when static analysis at build time is wanted.
 */
export function withSeoPilot(
  nextConfig: NextConfig = {},
  _options: SeoPilotNextOptions = {},
): NextConfig {
  void _options;
  const existing = Array.isArray(nextConfig.transpilePackages)
    ? (nextConfig.transpilePackages as string[])
    : [];
  const pkgs = [
    "@seopilot/core",
    "@seopilot/engine",
    "@seopilot/parser",
    "@seopilot/rules",
    "@seopilot/ui",
    "@seopilot/next",
  ];
  return {
    ...nextConfig,
    transpilePackages: [...new Set([...existing, ...pkgs])],
  };
}
