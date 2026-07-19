# AGENTS.md

## Project

ContentPilot

Modern SEO & Content Intelligence for Nuxt, Next.js and Static Sites.

Mission:

Create the best developer-first alternative to Yoast SEO with AI-powered content analysis.

Every change should preserve or improve this mission.

---

## Principles

- Framework agnostic
- TypeScript only
- ESM
- Zero runtime dependencies where possible
- Tree-shakable
- Accessible
- Fast
- Modular
- Extensible

---

## Architecture

Never place logic inside UI.

Everything must flow through

Parser

↓

Rules Engine

↓

Analyzer

↓

Score Engine

↓

Suggestion Engine

↓

UI

### Separation of Concerns

Each package has a single responsibility. Do not merge responsibilities.

---

## Packages

packages/core

Shared interfaces

packages/parser

HTML

Markdown

MDX

Vue SFC

React

packages/rules

Every rule is isolated.

Example

TitleLengthRule

MetaDescriptionRule

HeadingHierarchyRule

AltTextRule

KeywordDensityRule

PassiveVoiceRule

TransitionWordsRule

InternalLinksRule

SchemaRule

ReadingTimeRule

etc.

packages/engine

Runs every rule.

Returns

Issues

Warnings

Suggestions

Scores

packages/ai

LLM abstraction.

Supports

OpenAI

Anthropic

Local models

packages/ui

Sidebar

Score ring

Issue list

Suggestions

packages/nuxt

Nuxt module

packages/next

Next plugin

---

## Rule API

Every rule implements

id

category

severity

analyze()

fix()

documentation()

Rules never depend on framework APIs.

---

## Categories

Metadata

SEO

Content

Accessibility

Images

Schema

Links

Technical

Performance

Readability

AI

---

## Scoring

Each rule returns

score delta

severity

reason

documentation

possible fix

---

## Performance

Incremental analysis

Memoization

Worker threads where appropriate

Debounced editor updates

Target <50 ms for incremental analysis

---

## Testing

Every rule requires:

unit tests

fixtures

edge cases

snapshot tests where useful

### Requirements

- Unit tests required for all public functions.
- Integration tests required for all API endpoints.
- The test suite must pass before any commit.

---

## Documentation

Every public API

Every rule

Every adapter

Must be documented.

---

## Code Style

Functional

Pure functions

No side effects

Strict TypeScript

No any

No classes unless required

100% typed

---

## Future

VS Code extension

Visual Studio extension

JetBrains plugin

CLI

GitHub Action

Cloud dashboard

Analytics

Competitor crawler

AI writing assistant

Content planning

Multi-language support

Enterprise rule packs

---

## Git Workflow

### Branching Strategy

```
main          — production-ready, protected
├── feat/*    — new features
├── fix/*     — bug fixes
├── refactor/*— code restructure, no behavior change
├── docs/*    — documentation only
├── test/*    — test additions/fixes
└── chore/*   — tooling, CI, dependencies
```

Rules:

- Branch off `main`.
- Keep branches short-lived.
- Delete branch after merge.
- Never commit directly to `main`.

### Commit Message Convention

```
<type>(<scope>): <imperative subject>
<BLANK LINE>
<body (optional)>
<BLANK LINE>
<footer (optional)>
```

Types:

| Type       | Usage                                 |
| ---------- | ------------------------------------- |
| `feat`     | New feature                           |
| `fix`      | Bug fix                               |
| `refactor` | Code restructure (no behavior change) |
| `docs`     | Documentation changes                 |
| `test`     | Adding or fixing tests                |
| `build`    | Build system, CI, dependencies        |
| `chore`    | Tooling, config, maintenance          |
| `perf`     | Performance improvement               |
| `style`    | Formatting (no logic change)          |

Scopes: core, parser, rules, engine, ai, ui, nuxt, next

Rules:

- Atomic commits: each commit is one logical change.
- Subject is lowercase, imperative, no period.
- Maximum 72 characters for subject.
- Body explains _what_ and _why_, not _how_.
- Never use `-m` for multi-line commits — write full message.

---

## Quality Gate

Before marking work complete:

- [ ] Tests pass
- [ ] Lint passes
- [ ] Build passes
- [ ] `git status` clean (no unintended files)
- [ ] Documentation updated
- [ ] `AGENTS.md` updated if new rule emerged
- [ ] Security reviewed: no secrets introduced
- [ ] Dependencies reviewed: no new vulnerabilities
- [ ] Commit message prepared
- [ ] Breaking changes documented (if any)

---

## Self Improvement Loop

After completing any significant task, run a reflection pass:

1. What was implemented?
2. Why was it implemented?
3. What architecture changed?
4. What assumptions were introduced?
5. What documentation should change?
6. Should `AGENTS.md` evolve?
7. What should be added to Learned Conventions?

If yes to any, update docs and `AGENTS.md`.

---

## Recursive Learning Loop

`AGENTS.md` is a living document.

Every task cycle follows: **Learn → Implement → Test → Think → Evolve**

1. **Learn** — Analyze what was built. What patterns emerged?
2. **Implement** — Did the code match the docs?
3. **Test** — Did tests pass? Did lint pass?
4. **Think** — Run the Reflection Pass (see Self Improvement Loop above)
5. **Evolve** — Update `AGENTS.md` with any new rule, convention, or pattern discovered

Examples of what to add:

- A naming convention that was ambiguous but is now settled
- A test pattern that worked well
- A library/package layout decision
- An API design rule discovered during implementation
- A graph node or relationship discovered during development

If the task reveals nothing new worth encoding, skip the update. But prefer to err on the side of documenting.

---

## Learned Conventions

This section records patterns, workarounds, and conventions discovered during development.

Populate as conventions emerge.
