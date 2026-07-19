export interface ContentPilotAstroOptions {
  /** Reserved for future build-time content scanning. */
  enabled?: boolean;
}

/**
 * Astro integration (Astro 4-7). Ensures the ContentPilot packages are
 * optimized by Vite so the components and analyze helpers work out of the box.
 * Typed loosely to avoid a hard dependency on Astro's evolving types.
 * ponytail: no build-time page scanning yet; add a `astro:build:done` hook
 * here to emit an SEO report per built page when desired.
 */
export function contentPilot(_options: ContentPilotAstroOptions = {}) {
  void _options;
  return {
    name: "@contentpilot/astro",
    hooks: {
      "astro:config:setup": ({ updateConfig }: { updateConfig: (c: unknown) => void }) => {
        updateConfig({
          vite: {
            optimizeDeps: {
              include: [
                "@contentpilot/core",
                "@contentpilot/engine",
                "@contentpilot/parser",
                "@contentpilot/rules",
                "@contentpilot/ui",
              ],
            },
          },
        });
      },
    },
  };
}

export default contentPilot;
