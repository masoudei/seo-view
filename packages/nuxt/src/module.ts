import {
  addComponent,
  addImports,
  addServerHandler,
  createResolver,
  defineNuxtModule,
  useLogger,
} from "@nuxt/kit";
export { useContentPilot } from "./composable.js";

export interface ContentPilotModuleOptions {
  /** Auto-register the sidebar components globally. Default: true. */
  components?: boolean;
  /** Prefix for registered component names. Default: "ContentPilot". */
  prefix?: string;
  /** Register Nuxt DevTools custom tab. Default: true. */
  devtools?: boolean;
}

export default defineNuxtModule<ContentPilotModuleOptions>({
  meta: {
    name: "@contentpilot/nuxt",
    configKey: "contentpilot",
    compatibility: { nuxt: ">=3.13.0" },
  },
  defaults: {
    components: true,
    prefix: "ContentPilot",
    devtools: true,
  },
  async setup(options: ContentPilotModuleOptions, nuxt: Record<string, unknown>) {
    const resolver = createResolver(import.meta.url);
    const from = resolver.resolve("./components");

    addImports({
      name: "useContentPilot",
      from: resolver.resolve("./composable"),
    });

    if (options.components) {
      const prefix = options.prefix ?? "ContentPilot";
      for (const name of ["ScoreRing", "IssueList", "SuggestionsPanel", "Sidebar"]) {
        addComponent({ name: `${prefix}${name}`, export: name, filePath: from });
      }
      addComponent({
        name: `${prefix}Devtools`,
        export: "ContentPilotDevtools",
        filePath: resolver.resolve("./devtools"),
      });
    }

    // ── Server routes for DevTools API & UI ──
    if (options.devtools) {
      addServerHandler({
        route: "/__contentpilot/report",
        handler: resolver.resolve("../src/runtime/server/routes/__contentpilot/report.get.mjs"),
      });
      addServerHandler({
        route: "/__contentpilot/devtools",
        handler: resolver.resolve("../src/runtime/server/routes/__contentpilot/devtools.get.mjs"),
      });
    }

    // ── Nuxt DevTools custom tab ──
    if (options.devtools) {
      try {
        const { addCustomTab } = await import("@nuxt/devtools-kit");
        const logger = useLogger("@contentpilot/nuxt");

        addCustomTab(
          {
            name: "contentpilot",
            title: "ContentPilot",
            icon: "carbon:idea",
            category: "modules",
            view: {
              type: "iframe",
              src: "/__contentpilot/devtools",
              persistent: false,
            },
          },
          nuxt,
        );

        logger.info("ContentPilot DevTools tab registered");
      } catch {
        // @nuxt/devtools-kit is optional; silently skip if missing
      }
    }
  },
});
