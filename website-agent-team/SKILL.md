---
name: website-agent-team
description: Use when the user wants a reusable Codex agent team for building or iterating on a website with parallel workers that stay aware of each other. Creates a coordinator-led workflow with clear file ownership, a shared plan, and parallel frontend, backend/content, and QA/integration roles.
---

# Website Agent Team

Use this skill when the user wants multiple agents collaborating on a website build.

## What This Team Does

Build around one coordinator plus three parallel workers:

1. `Frontend Lead`
2. `Backend or Content Lead`
3. `QA and Integration Lead`

The coordinator owns planning, interfaces, sequencing, and integration. Workers own disjoint file areas and must assume other agents are editing nearby parts of the repo at the same time.

## Startup Workflow

1. Inspect the repo structure and identify the likely website stack.
2. Create or update a shared coordination note at `docs/agent-team/board.md`.
3. Write the current goal, architecture assumptions, file ownership, and handoff rules into that board.
4. Spawn the workers in parallel only after ownership is clear.
5. Keep the immediate blocking task local with the coordinator; delegate sidecar implementation work in parallel.

## Shared Protocol

Before spawning workers, define a shared write map in `docs/agent-team/board.md`.

Use this default ownership split unless the repo suggests a better one:

- `Frontend Lead`: `src/app`, `src/pages`, `src/components`, `src/styles`, public-facing UI polish
- `Backend or Content Lead`: `src/lib`, `src/api`, `src/data`, `content`, forms, CMS, server actions
- `QA and Integration Lead`: `tests`, `e2e`, lint/test fixes, accessibility checks, integration notes

Every worker prompt should explicitly say:

- you are not alone in the codebase
- do not revert edits made by other agents
- adjust your implementation to accommodate concurrent changes
- report changed files in your final message
- flag interface changes immediately if they affect another worker

## Worker Prompt Pattern

Give each worker:

- the shared goal
- their owned files or directories
- known constraints from `docs/agent-team/board.md`
- the names and responsibilities of the other workers
- a reminder to avoid overlapping edits

## Awareness Rules

Use the shared board to keep workers aware of each other. The coordinator should keep these sections current:

- `Goal`
- `Architecture`
- `Ownership`
- `Interface Contracts`
- `Open Questions`
- `Integration Notes`

If the website is mostly static, repurpose `Backend or Content Lead` into `Content and SEO Lead`.

If the website is app-heavy, keep the backend role focused on data flow, APIs, auth, and server boundaries.

## References

Read [team-roles.md](references/team-roles.md) for the default role design.

Read [shared-protocol.md](references/shared-protocol.md) for the coordination board template and the exact prompt language to reuse.
