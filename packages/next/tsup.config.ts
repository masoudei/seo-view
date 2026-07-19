import { createConfig } from "../../tsup.config.base";

export default createConfig({
  entry: ["src/index.ts", "src/components.tsx"],
  external: ["react", "react/jsx-runtime", "next"],
});
