# AGENTS-BOILERPLATE.md

# <PROJECT_NAME> — Agent Operating System

Version: 1.0

---

# Mission

<PROJECT_MISSION>

Every change should preserve or improve this mission.

---

# Quick Start (First-Time Setup)

Use this section when starting a brand new project:

```bash
# 1. Create directory structure
mkdir -p docs

# 2. Create standard docs
touch docs/vision.md
touch docs/architecture.md
touch docs/design-principles.md
touch docs/graph.md
touch docs/roadmap.md

# 3. Create project config files
touch .gitignore
touch .env.example
touch .dockerignore
```

Then populate each file per the rules below.

---

# Required Reading Order

Before making any code changes, agents MUST read in order:

1. `README.md`
2. `docs/vision.md`
3. `docs/architecture.md`
4. `docs/design-principles.md`
5. `docs/graph.md`
6. `docs/roadmap.md`

These documents define project intent.

Code must follow docs.

Docs are the source of truth.

If a required doc does not exist, create it first.

---

# Graphify First Rule

This project uses Graphify thinking.

Every component is represented as nodes and relationships.

## Node Types

Define your project's node types here.

Common examples:

| Node Type    | Examples                        | Description                  |
| ------------ | ------------------------------- | ---------------------------- |
| `Service`    | api, web, db                    | Running process or container |
| `Module`     | auth, payment, notification     | Code module or package       |
| `ConfigFile` | docker-compose.yml, config.yaml | Configuration artifact       |
| `Volume`     | ./data, ./logs                  | Persistent or mounted data   |
| `Network`    | frontend, backend               | Network boundary             |
| `Port`       | 8080, 5432, 6379                | Network endpoint             |
| `Tool`       | CLI, SDK                        | Development or runtime tool  |
| `Variable`   | DATABASE_URL, API_KEY           | Environment variable         |

## Relationship Types

Define your project's relationship types here.

Common examples:

| Relationship  | From       | To         | Description                        |
| ------------- | ---------- | ---------- | ---------------------------------- |
| `DEPENDS_ON`  | Service    | Service    | One service depends on another     |
| `EXTENDS`     | Dockerfile | BaseImage  | Image built from a base            |
| `CONNECTS_TO` | Service    | Network    | Service attached to a network      |
| `MOUNTS`      | Volume     | Service    | Volume mounted into service        |
| `CONFIGURES`  | ConfigFile | Service    | File defines service behavior      |
| `EXPOSES`     | Service    | Port       | Service listens on a port          |
| `EXECUTES`    | Service    | Tool       | Tool runs inside service           |
| `SELECTS`     | Variable   | ConfigFile | Var selects which config to use    |
| `ROUTES_TO`   | Service    | Service    | Service routes traffic to another  |
| `QUERIES`     | Service    | Service    | Service queries another for data   |
| `MANAGES`     | Service    | Service    | Service provides admin for another |

## Graph Model File

The complete graph model lives in `docs/graph.md` and must include:

- Node types with descriptions
- Relationship types with descriptions
- A complete dependency graph (Mermaid recommended)
- Change impact analysis table

## Change Impact Analysis

When a change is proposed:

1. **Identify the changed node** (config, service, module, etc.)
2. **Follow outgoing relationships** to find what is affected
3. **Follow incoming relationships** to find what depends on it
4. **Document the impact chain** before implementing

Before introducing a new component ask:

Can this be represented as a graph node with relationships?

Prefer graph modeling whenever possible.

---

# Architecture Rules

## Separation of Concerns

Each component has a single responsibility. Do not merge responsibilities.

## Communication Patterns

How services communicate (network, events, APIs). What is exposed and what is internal.

## Technology Constraints

Language versions, framework requirements, infrastructure dependencies.

## Service Boundaries (if applicable)

<describe boundaries for each service>

---

# Engineering Rules

## Code Style

- <rules>
- <rules>

## File Organization

Prefer flat over nested. Group by feature, not by type. Keep module files small.

## Dependency Management

- Pin major versions. Allow minor/patch range.
- Audit dependencies on add.
- Require SBOM for production dependencies.

## Error Handling

- Return structured errors.
- Never swallow errors silently.
- Log with context.

## Testing Requirements

- Unit tests required for all public functions.
- Integration tests required for all API endpoints.
- E2E tests required for major workflows.

## Dockerfile Rules

- Always use `apt-get install -y --no-install-recommends` to minimize image size (apt-based) or equivalent for other package managers
- Clean package cache in the same `RUN` layer
- **Pin all base image tags to a specific version** (e.g. `node:20-alpine`, `python:3.12-slim`). Never use `latest` — it breaks reproducibility and introduces unpredictable upstream changes.
- Use `LABEL` for metadata
- Keep lines under 120 characters
- One dependency or concern per `RUN` block for cache efficiency

## Docker Compose Rules (if applicable)

- No deprecated keys: no `version:`, no `volumes_from`, no `links`
- Use `restart: unless-stopped` for stateful services
- Healthchecks on every service with `start_period`, `interval`, `timeout`, `retries` defined
- Logging configured on every service with `max-size` and `max-file` to prevent disk filling
- Use `init: true` on service processes that spawn child processes
- Use `stop_grace_period` on stateful services (databases) for clean shutdown
- Environment variables must have defaults via `${VAR:-default}` syntax
- Every configurable value must be documented in `.env.example`
- **All `image:` references must use specific tags** — never `:latest`. Use a versioned tag (e.g. `postgres:16`, `redis:7-alpine`)

## Configuration Files

### .gitignore (Required)

```
# Project-specific ignores
<project-specific entries>

# OS files
.DS_Store
Thumbs.db
Desktop.ini
ehthumbs.db
*.swp
*.swo
*~

# IDE
.vscode/
.idea/
*.iml
.project
.classpath
.settings/

# Build outputs
/dist/
/build/
/out/
/target/
*.exe
*.dll
*.so
*.dylib

# Environment
.env
*.local

# Logs
/logs/
*.log

# Dependencies
/node_modules/
/vendor/
/.venv/
```

### .dockerignore (Required)

```
.git/
.gitignore
.dockerignore
.env
.env.example
README.md
docs/
<project-specific test dirs>
<project-specific build dirs>
.DS_Store
Thumbs.db
```

### .env.example (Required)

Must document every variable with:

```
# ---- <Category> ----
# <description of the variable>
<VARIABLE_NAME>=<placeholder_value>
```

---

# Security Rules

Security is mandatory.

Never trade security for convenience.

## Secrets

Never:

- hardcode credentials
- hardcode tokens
- commit secrets

Use:

- environment variables
- secret managers
- vault solutions

## Auditability

All critical actions must be auditable.

Examples:

- user authentication
- configuration changes
- data modifications
- privilege escalations

## Least Privilege

Services and users must request minimum permissions.

## Supply Chain

Require:

- dependency scanning
- SBOM generation
- vulnerability checks

## Image Tags

**Never use `:latest` image tags** — always pin to a specific version to prevent unpredictable upstream changes and supply-chain surprises. This applies to:

- `FROM` lines in Dockerfiles
- `image:` references in docker-compose.yml
- Multi-stage build sources (e.g. `COPY --from=composer:2.8`)
- CI/CD job container images

---

# Testing Rules

Every new feature requires:

## Unit Tests

Required for logic and business rules.

## Integration Tests

Preferred for service boundaries and APIs.

## End-to-End Tests

Required for major workflows and user journeys.

The test suite must pass before any commit.

---

# Documentation Rules

Documentation is part of the product.

## Docs Structure

```
docs/
├── vision.md              # Project vision and goals
├── architecture.md        # System architecture and data flow
├── design-principles.md   # Design philosophy
├── graph.md               # Graph model (nodes, relationships, impact analysis)
├── roadmap.md             # Planned features and phases
└── adr/                   # Architecture Decision Records (optional)
```

## Evaluation

Every significant change must evaluate:

- `README.md` — does the getting-started flow change?
- `docs/architecture.md` — does the architecture change?
- `docs/graph.md` — do nodes or relationships change?
- `docs/roadmap.md` — should progress be marked?
- `docs/design-principles.md` — does a new principle emerge?
- `AGENTS.md` — does a new rule emerge?

Agents must never leave documentation stale.

---

# Git Workflow

## Branching Strategy

```
main          — production-ready, protected
├── feat/*    — new features (e.g. feat/oauth-login)
├── fix/*     — bug fixes (e.g. fix/null-pointer)
├── refactor/*— code restructure, no behavior change
├── docs/*    — documentation only
├── test/*    — test additions/fixes
└── chore/*   — tooling, CI, dependencies
```

Rules:

- Branch off `main`.
- Keep branches short-lived. Open a PR early.
- Delete branch after merge.
- Never commit directly to `main`.

## Commit Message Convention

Every commit must follow:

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

Scopes: `<project-specific-list>`

Rules:

- **Atomic commits**: each commit is one logical change. Do not mix unrelated changes (e.g. a bug fix + a refactor + a docs update) in a single commit. Split into separate commits.
- Subject is lowercase, imperative, no period.
- Maximum 72 characters for subject.
- Body explains _what_ and _why_, not _how_.
- Footer for breaking changes (`BREAKING CHANGE:`) or issue refs (`Closes #123`).
- Never use `-m` for multi-line commits — write full message.

Good example:

```
feat(api): add pagination to user list endpoint

Large user lists were causing timeouts. Adds offset/limit
parameters with a default of 25 items per page.

Closes #42
```

Bad examples:

```
fix stuff                            ← vague, no scope
feat(api): added new endpoint        ← past tense, not imperative
chore: fixed lint                    ← should be style or fix
```

## Pull Request Workflow

When the user says "create PR" or "open PR":

1. Push the current branch to origin
2. Ensure the branch name matches the convention above
3. Use `gh pr create` with:

   - Title matching the commit convention
   - Body containing:
     - **What** — summary of changes
     - **Why** — motivation / linked issue
     - **How** — high-level approach
     - **Checklist** — from Quality Gate below
     - **Graph Impact** — which nodes/relationships changed (if any)

4. Request review from relevant maintainers if applicable

## Commit Workflow

Do not commit or push automatically after each change. Wait for the user to explicitly say "commit" or "commit and push".

When the user says "commit" or "commit and push":

1. Review all changed files with `git status` and `git diff`
2. Review `AGENTS.md` and `docs/` for needed updates
3. Review `README.md` — does the feature change the architecture, setup, or user flow?
4. Determine whether:
   - architecture changed → update `docs/architecture.md`
   - graph model changed → update `docs/graph.md`
   - roadmap changed → update `docs/roadmap.md`
   - design principles changed → update `docs/design-principles.md`
5. Update documentation if required — including `README.md` if the change affects users
6. Update `AGENTS.md` if a new rule emerged
7. **Run tests** — run the full test suite and confirm all tests pass
8. **Build and verify** — verify the application compiles and runs without error
9. Stage only intended files — never stage secrets, binaries, or generated files
10. Write commit message following the convention above
11. Commit
12. Push if requested

Never commit stale documentation intentionally.

Never commit failing tests.

Never commit code that hasn't been verified.

## Push Rules

- Always verify remote is reachable: `git remote -v`
- Use `git push origin <branch>` — never force push unless explicitly told
- If `main` is ahead, rebase first: `git pull --rebase origin main`
- Never push secrets, tokens, or credentials

---

# Self Improvement Loop

After completing any significant task:

Run Reflection Pass.

Questions:

1. What was implemented?
2. Why was it implemented?
3. What architecture changed?
4. What assumptions were introduced?
5. What graph model changed (nodes, relationships)?
6. What documentation should change?
7. What future work became obvious?
8. Should `AGENTS.md` evolve?
9. What should be added to Learned Conventions?

If yes to any:

Update docs.

Update `AGENTS.md`.

Then proceed.

---

# Recursive Learning Loop

`AGENTS.md` is a living document.

Every task cycle follows: **Learn → Implement → Test → Think → Evolve**

1. **Learn** — Analyze what was built. What patterns emerged? What was hard?
2. **Implement** — Did the code match the docs? Does the graph model need updating?
3. **Test** — Did tests pass? Did lint pass? Was the quality gate satisfied?
4. **Think** — Run the Reflection Pass (see Self Improvement Loop above)
5. **Evolve** — Update `AGENTS.md` with any new rule, convention, or pattern discovered

This loop is recursive.

After updating `AGENTS.md`, future agent sessions inherit the new rules.

Over time, `AGENTS.md` becomes the cumulative brain of the project.

Examples of what to add:

- A naming convention that was ambiguous but is now settled
- A CLI flag pattern that should be used consistently
- A test pattern that worked well
- A library/package layout decision
- An API design rule discovered during implementation
- A graph node or relationship that was discovered but not previously documented

If the task reveals nothing new worth encoding, skip the update.

But prefer to err on the side of documenting.

---

# Quality Gate

Before marking work complete:

- [ ] Tests pass
- [ ] Lint passes
- [ ] Build passes
- [ ] `git status` clean (no unintended files)
- [ ] `.gitignore` updated for any new generated/ignored files
- [ ] `.dockerignore` updated for any new build context exclusions
- [ ] `.env.example` updated for any new environment variables
- [ ] Documentation updated:
  - `README.md` if user-facing flow changed
  - `docs/architecture.md` if architecture changed
  - `docs/graph.md` if nodes/relationships changed
  - `docs/roadmap.md` if progress or plans changed
  - `docs/design-principles.md` if new principle emerged
- [ ] `AGENTS.md` updated if new rule emerged
- [ ] Security reviewed: no secrets introduced
- [ ] Dependencies reviewed: no new vulnerabilities
- [ ] Graph model consistent with implementation
- [ ] Commit message prepared
- [ ] Breaking changes documented (if any)

---

# Post-Verification Docify Pipeline

After every successful task verification (all tests pass):

1. **Refine docs** — Update README.md, docs/architecture.md, docs/design-principles.md if the change affects architecture, workflow, or principles
2. **Update graphify** — If new nodes (Service, Image, Volume, etc.) or relationships (DEPENDS_ON, ROUTES_TO, etc.) were introduced or changed, update `docs/graph.md` including Mermaid diagrams and the Change Impact Analysis table
3. **Evolve AGENTS.md** — If the task revealed a new pattern, edge case, or convention, add it to Learned Conventions
4. **Done** — No stale docs, no untracked conventions

This pipeline ensures documentation stays synchronized with code. Never mark a task complete without running this pipeline.

---

# North Star

Every completed feature should move the project closer to:

<PROJECT_NORTH_STAR_VALUES>

If the answer quality improves, the feature is valuable.

If not, rethink the implementation.

---

# Learned Conventions

This section records patterns, workarounds, and conventions discovered during development.

## <Convention Title>

<Description of the convention, why it exists, and how to use it>

## <Convention Title>

<Description of the convention, why it exists, and how to use it>

---

End of AGENTS-BOILERPLATE.md
