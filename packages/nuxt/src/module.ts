import { addComponent, addImports, createResolver, defineNuxtModule } from "@nuxt/kit";
export { useContentPilot } from "./composable.js";

export interface ContentPilotModuleOptions {
  /** Auto-register the sidebar components globally. Default: true. */
  components?: boolean;
  /** Prefix for registered component names. Default: "ContentPilot". */
  prefix?: string;
}

/**
 * Nuxt module (Nuxt 3 & 4). Registers the `useContentPilot` composable and
 * ScoreRing / IssueList / SuggestionsPanel / Sidebar components. All heavy
 * lifting lives in the framework-neutral packages; this is a thin adapter.
 */
export default defineNuxtModule<ContentPilotModuleOptions>({
  meta: {
    name: "@contentpilot/nuxt",
    configKey: "contentpilot",
    compatibility: { nuxt: ">=3.13.0" },
  },
  defaults: {
    components: true,
    prefix: "ContentPilot",
  },
  setup(options: ContentPilotModuleOptions) {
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
    }
  },
});
