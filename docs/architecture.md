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
