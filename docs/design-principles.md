# Design Principles

## Framework Agnostic

All business logic lives in core/parser/rules/engine/ai. Framework adapters (Nuxt, Next) are thin wrappers.

## TypeScript Only

100% typed. Strict mode, no `any`, `exactOptionalPropertyTypes`, `verbatimModuleSyntax`.

## ESM

Pure ESM. No CommonJS. Tree-shakeable by design.

## Zero Runtime Dependencies Where Possible

Core, parser, rules, engine — zero dependencies. AI package depends only on core types. Actual LLM SDKs are optional peer dependencies.

## Functional Over OOP

Pure functions, no classes (except where state encapsulation is required, e.g. Engine, AiRegistry). No side effects in rules or parsers.

## Incremental by Default

Engine memoizes results by document hash. Rules receive the full document but return only deltas. Target <50 ms for incremental analysis.

## Extensible

- New parsers: implement `Parser` interface.
- New rules: implement `Rule` interface + `defineRule()` helper.
- New AI providers: implement `AiProvider` interface + register via `AiRegistry`.
- New framework adapters: consume the engine + UI, provide framework-specific integration.
