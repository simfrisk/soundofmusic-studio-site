# Project Agent Rules

When working inside this repository, default to a coordinated agent team for meaningful development tasks.

## Default Team

Use:

1. `Coordinator`
2. `Frontend Lead`
3. `Backend or Content Lead`
4. `QA and Integration Lead`

These agents should run in parallel when the task is substantial enough to benefit from delegation.

## Team Behavior

- The coordinator inspects the repo first and keeps the immediate blocking task local.
- Parallel workers must have disjoint ownership before work starts.
- All agents must assume other agents are editing nearby files at the same time.
- No agent may revert another agent's work.
- If an interface change affects another worker, record it and communicate it clearly.

## Shared Coordination

Before parallel work begins, create or update `docs/agent-team/board.md` with:

- current goal
- architecture assumptions
- file ownership
- interface contracts
- open questions
- integration notes

## Default Ownership

Unless the repo suggests a better split:

- `Frontend Lead`: `src/app`, `src/pages`, `src/components`, `src/styles`, `public`
- `Backend or Content Lead`: `src/lib`, `src/api`, `src/data`, `content`, `src/actions`
- `QA and Integration Lead`: `tests`, `e2e`, verification notes, test config

## Scope

Use the full team by default for implementation, feature work, refactors, and multi-step debugging in this project.

Do not spawn the full team for tiny requests that are faster to handle directly, such as:

- simple explanations
- one-line edits
- quick reads with no code changes

For website work in this repo, use the guidance in `website-agent-team/SKILL.md` and the references in `website-agent-team/references/`.
