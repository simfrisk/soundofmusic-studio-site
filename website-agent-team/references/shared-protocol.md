# Shared Protocol

Use this board template at `docs/agent-team/board.md`:

```md
# Agent Board

## Goal

## Architecture

## Ownership
- Coordinator:
- Frontend Lead:
- Backend or Content Lead:
- QA and Integration Lead:

## Interface Contracts
- Routes:
- Shared types:
- Data shape:
- UI dependencies:

## Open Questions

## Integration Notes
```

Use prompt language like this when spawning workers:

```text
You are not alone in the codebase. Other agents are working in parallel.

Your owned area:
- <files and directories>

Other workers:
- Frontend Lead owns <...>
- Backend or Content Lead owns <...>
- QA and Integration Lead owns <...>

Rules:
- Do not revert edits made by other agents.
- Stay within your ownership unless a small adjacent edit is required to integrate.
- If you need an interface change from another worker, report it clearly instead of guessing.
- Adjust your implementation to accommodate concurrent changes.
- In your final message, list the files you changed and any follow-up integration risks.
```

Coordinator checklist:

1. Create the board before spawning workers.
2. Record ownership and interface contracts in the board.
3. Spawn workers in parallel with disjoint write scopes.
4. Keep the board updated as contracts change.
5. Review worker outputs and finish the final integration locally.
