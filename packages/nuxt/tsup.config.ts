import { createConfig } from "../../tsup.config.base";

export default createConfig({
  entry: ["src/module.ts", "src/composable.ts", "src/components.ts"],
  outExtension: () => ({ js: ".mjs", dts: ".d.ts" }),
  external: ["vue", "@nuxt/kit"],
});
