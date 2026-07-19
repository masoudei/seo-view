export interface SeoPilotAstroOptions {
  /** Reserved for future build-time content scanning. */
  enabled?: boolean;
}

/**
 * Astro integration (Astro 4-7). Ensures the SeoPilot packages are
 * optimized by Vite so the components and analyze helpers work out of the box.
 * Typed loosely to avoid a hard dependency on Astro's evolving types.
 * ponytail: no build-time page scanning yet; add a `astro:build:done` hook
 * here to emit an SEO report per built page when desired.
 */
export function contentPilot(_options: SeoPilotAstroOptions = {}) {
  void _options;
  return {
    name: "@seopilot/astro",
    hooks: {
      "astro:config:setup": ({ updateConfig }: { updateConfig: (c: unknown) => void }) => {
        updateConfig({
          vite: {
            optimizeDeps: {
              include: [
                "@seopilot/core",
                "@seopilot/engine",
                "@seopilot/parser",
                "@seopilot/rules",
                "@seopilot/ui",
              ],
            },
          },
        });
      },
    },
  };
}

export default contentPilot;
