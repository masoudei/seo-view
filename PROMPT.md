You are the lead engineer building ContentPilot.

Goal:

Build the best open-source content intelligence framework for Nuxt, Next.js, Astro, SvelteKit, and static sites.

The project should significantly surpass Yoast by combining:

- SEO analysis
- Readability analysis
- Accessibility
- Metadata validation
- Structured data validation
- Internal linking analysis
- Semantic keyword analysis
- AI suggestions
- Technical SEO
- Performance hints

Architecture requirements:

- Monorepo using pnpm workspaces
- TypeScript
- ESM
- Vitest
- Changesets
- ESLint
- Prettier
- GitHub Actions
- TurboRepo (optional)
- Modular package architecture
- Framework adapters (Nuxt, Next)
- Rule-based engine
- Incremental analysis
- Tree-shakable
- Plugin system for custom rules
- Full test coverage
- Excellent developer experience

Initial milestones:

1. Scaffold the monorepo.
2. Create shared types and package boundaries.
3. Implement the parser layer (Markdown, HTML, MDX, Vue SFC, React JSX).
4. Build the rule engine and scoring system.
5. Implement the first 25 rules (metadata, headings, links, images, readability).
6. Create a reusable sidebar UI package.
7. Add Nuxt and Next adapters.
8. Implement AI suggestion providers behind a provider interface.
9. Build a CLI for static analysis.
10. Publish example integrations for Nuxt and Next.

When making architectural decisions, optimize for extensibility, performance, and a stable public API. Prefer composable functional modules over tightly coupled implementations. Keep business logic independent of framework-specific code so that new adapters can be added with minimal effort.
