import { defineConfig, type Options } from "tsup";

export function createConfig(overrides: Options = {}): Options {
  return defineConfig({
    entry: ["src/index.ts"],
    format: ["esm"],
    dts: true,
    sourcemap: true,
    clean: true,
    treeshake: true,
    target: "es2022",
    ...overrides,
  }) as Options;
}
