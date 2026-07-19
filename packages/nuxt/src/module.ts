import {
  addComponent,
  addImports,
  addServerHandler,
  createResolver,
  defineNuxtModule,
  useLogger,
} from "@nuxt/kit";
export { useSeoPilot } from "./composable.js";

export interface SeoPilotModuleOptions {
  /** Auto-register the sidebar components globally. Default: true. */
  components?: boolean;
  /** Prefix for registered component names. Default: "SeoPilot". */
  prefix?: string;
  /** Register Nuxt DevTools custom tab. Default: true. */
  devtools?: boolean;
}

export default defineNuxtModule<SeoPilotModuleOptions>({
  meta: {
    name: "@seopilot/nuxt",
    configKey: "seopilot",
    compatibility: { nuxt: ">=3.13.0" },
  },
  defaults: {
    components: true,
    prefix: "SeoPilot",
    devtools: true,
  },
  async setup(options: SeoPilotModuleOptions, nuxt: Record<string, unknown>) {
    const resolver = createResolver(import.meta.url);
    const from = resolver.resolve("./components");

    addImports({
      name: "useSeoPilot",
      from: resolver.resolve("./composable"),
    });

    if (options.components) {
      const prefix = options.prefix ?? "SeoPilot";
      for (const name of ["ScoreRing", "IssueList", "SuggestionsPanel", "Sidebar"]) {
        addComponent({ name: `${prefix}${name}`, export: name, filePath: from });
      }
      addComponent({
        name: `${prefix}Devtools`,
        export: "SeoPilotDevtools",
        filePath: resolver.resolve("./devtools"),
      });
    }

    // ── Server routes for DevTools API & UI ──
    if (options.devtools) {
      addServerHandler({
        route: "/__seopilot/report",
        handler: resolver.resolve("../src/runtime/server/routes/__seopilot/report.get.mjs"),
      });
      addServerHandler({
        route: "/__seopilot/devtools",
        handler: resolver.resolve("../src/runtime/server/routes/__seopilot/devtools.get.mjs"),
      });
    }

    // ── Nuxt DevTools custom tab ──
    if (options.devtools) {
      try {
        const { addCustomTab } = await import("@nuxt/devtools-kit");
        const logger = useLogger("@seopilot/nuxt");

        addCustomTab(
          {
            name: "seopilot",
            title: "SeoPilot",
            icon: "carbon:idea",
            category: "modules",
            view: {
              type: "iframe",
              src: "/__seopilot/devtools",
              persistent: false,
            },
          },
          nuxt,
        );

        logger.info("SeoPilot DevTools tab registered");
      } catch {
        // @nuxt/devtools-kit is optional; silently skip if missing
      }
    }
  },
});
