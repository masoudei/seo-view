import {
  addComponent,
  addImports,
  addPlugin,
  addTemplate,
  createResolver,
  defineNuxtModule,
} from "@nuxt/kit";
export { useContentPilot } from "./composable.js";

export interface ContentPilotModuleOptions {
  /** Auto-register the sidebar components globally. Default: true. */
  components?: boolean;
  /** Prefix for registered component names. Default: "ContentPilot". */
  prefix?: string;
  /** Auto-mount DevTools overlay in dev mode. Default: true. */
  devtools?: boolean;
}

/**
 * Nuxt module (Nuxt 3 & 4). Registers the `useContentPilot` composable and
 * ScoreRing / IssueList / SuggestionsPanel / Sidebar / ContentPilotDevtools
 * components. All heavy lifting lives in the framework-neutral packages;
 * this is a thin adapter.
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
    devtools: true,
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
      addComponent({
        name: `${prefix}Devtools`,
        export: "ContentPilotDevtools",
        filePath: resolver.resolve("./devtools"),
      });
    }

    // Auto-mount devtools in dev mode (client-only plugin)
    if (options.devtools) {
      const { dst } = addTemplate({
        filename: "contentpilot-devtools.mjs",
        getContents: () =>
          `
import { defineNuxtPlugin, useNuxtApp } from '#app'
import { h, render } from 'vue'

export default defineNuxtPlugin({
  name: 'contentpilot-devtools',
  enforce: 'post',
  setup() {
    if (!import.meta.dev) return
    useNuxtApp().hook('app:created', () => {
      import('@contentpilot/nuxt/dist/devtools').then(({ ContentPilotDevtools }) => {
        const el = document.createElement('div')
        document.body.appendChild(el)
        render(h(ContentPilotDevtools), el)
      })
    })
  }
})
`.trim(),
      });
      addPlugin({ src: dst, mode: "client" });
    }
  },
});
