# Roadmap

## Milestone 1 — Scaffold ✅

- [x] Monorepo with pnpm workspaces
- [x] TypeScript, ESLint, Prettier, Vitest
- [x] Changesets, GitHub Actions

## Milestone 2 — Core types ✅

- [x] Shared interfaces (Rule, Parser, Engine, AnalysisReport, AiProvider)
- [x] Category and severity system

## Milestone 3 — Parser layer ✅

- [x] HTML parser (meta, headings, links, images, JSON-LD)
- [x] Markdown parser (frontmatter, ATX headings, links, images)
- [x] MDX / Vue SFC / JSX normalization
- [x] Format detection from file path

## Milestone 4 — Rule engine & scoring ✅

- [x] Engine with memoization
- [x] Per-category scoring with weighted overall score
- [x] Rule-level config overrides (severity, enabled, options)
- [x] Plugin system via `.use()`

## Milestone 5 — First 25 rules ✅

- [x] Metadata: title presence, title length, description presence, description length, canonical, lang, Open Graph
- [x] Headings: single H1, hierarchy, empty headings
- [x] Images: alt text, empty alt, dimensions, lazy loading
- [x] Links: internal presence, descriptive anchor, empty anchor, external noopener
- [x] Readability: content length, Flesch ease, passive voice, transition words, long sentences
- [x] SEO: keyword in title, keyword density

## Milestone 6 — Sidebar UI ✅

- [x] `@contentpilot/ui` — framework-agnostic score ring math, issue grouping, severity icons, design tokens
- [x] Score ring component
- [x] Issue list with severity icons
- [x] Suggestions panel
- [x] Tree-shakeable components (consumed by framework adapters)

## Milestone 7 — Framework adapters ✅

- [x] `@contentpilot/nuxt` — Nuxt 4 module + Vue components + `useContentPilot` composable
- [x] `@contentpilot/next` — Next.js 16 integration + React components + `withContentPilot` config
- [x] `@contentpilot/astro` — Astro 7 integration + `.astro` components

## Milestone 8 — AI providers

- [x] Offline provider
- [ ] OpenAI provider
- [ ] Anthropic provider

## Milestone 9 — CLI

- [ ] CLI for static analysis (file, directory, stdin)
- [ ] JSON and pretty output

## Milestone 10 — Examples

- [ ] Nuxt example integration
- [ ] Next.js example integration
