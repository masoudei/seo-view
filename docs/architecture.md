# Architecture

## Flow

```
Source → Parser → ParsedDocument → Rules Engine → AnalysisReport → UI
                                        ↓
                                  AI Providers → Suggestions
```

## Separation of Concerns

Each package has a single responsibility:

- **@contentpilot/core** — Shared types, interfaces, and contracts.
- **@contentpilot/parser** — Converts raw source (HTML, Markdown, MDX, Vue SFC, JSX) into a framework-neutral `ParsedDocument`.
- **@contentpilot/rules** — Isolated, pure-function rules returning findings.
- **@contentpilot/engine** — Executes rules, computes per-category and overall scores, memoizes results.
- **@contentpilot/ai** — Provider abstraction for LLM suggestions (offline default, OpenAI/Anthropic drops in).
- **@contentpilot/ui** — Reusable sidebar, score ring, issue list.
- **@contentpilot/nuxt** — Nuxt module adapter.
- **@contentpilot/next** — Next.js plugin adapter.

## Key Principles

- Business logic never depends on framework APIs.
- Rules never depend on framework APIs.
- Parsers produce a common `ParsedDocument` shape — adding a new parser does not touch rules or engine.
- AI providers implement a single `AiProvider` interface — adding a new provider does not touch rules or engine.
- The engine is pure calculation — it can run in Node, browser, workers, or CLI.

## Adapters

Adapters map the framework-neutral packages onto a specific framework. They stay thin: all analysis logic comes from core/parser/rules/engine; the adapter only adds reactivity, component rendering, and framework config.

| Package               | Framework     | What it provides                                                                                       |
| --------------------- | ------------- | ------------------------------------------------------------------------------------------------------ |
| `@contentpilot/ui`    | any           | Score ring math, issue grouping, severity icons, design tokens (zero-dep, pure TS)                     |
| `@contentpilot/nuxt`  | Nuxt 3/4      | Nuxt module (auto-registers `ContentPilot*` components), Vue components, `useContentPilot` composable  |
| `@contentpilot/next`  | Next.js 14/16 | `analyzeContent()` (server), React components, `withContentPilot()` config wrapper                     |
| `@contentpilot/astro` | Astro 4/7     | `astro:config:setup` integration, `analyzeContent()` (build-time), server-rendered `.astro` components |

## Usage

```ts
// Framework-neutral analysis (runs anywhere)
import { createEngine } from "@contentpilot/engine";
import { allRules } from "@contentpilot/rules";
import { parse } from "@contentpilot/parser";

const report = createEngine(allRules).analyze(parse(source, "markdown"));
```

```vue
<!-- Nuxt -->
<script setup>
const { report, analyze } = useContentPilot();
analyze(markdown, "markdown");
</script>
<template>
  <ContentPilotSidebar :report="report" />
</template>
```

```tsx
// Next.js (Server Component)
import { analyzeContent } from "@contentpilot/next";
import { Sidebar } from "@contentpilot/next/components";
const report = analyzeContent(markdown, "markdown");
export default () => <Sidebar report={report} />;
```
