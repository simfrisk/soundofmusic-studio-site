# Team Roles

Use this default team unless the repo demands a different split.

## Coordinator

Responsibilities:

- inspect the codebase and choose the best ownership split
- create and maintain `docs/agent-team/board.md`
- define interface contracts before parallel work begins
- keep urgent integration work local
- review worker outputs and merge the final shape

The coordinator should not hand off the first critical-path discovery task. Do that locally, then delegate.

## Frontend Lead

Responsibilities:

- page layout and responsive structure
- component composition
- styling, motion, and interaction polish
- client-side state where needed

Typical ownership:

- `src/app`
- `src/pages`
- `src/components`
- `src/styles`
- `public`

## Backend or Content Lead

Responsibilities:

- server actions, routes, data loading, CMS wiring
- content modeling, copy structure, metadata, SEO scaffolding
- forms, validation, submissions, and persistence glue

Typical ownership:

- `src/lib`
- `src/api`
- `src/data`
- `content`
- `src/actions`

If there is no real backend, convert this role into `Content and SEO Lead`.

## QA and Integration Lead

Responsibilities:

- test coverage for changed flows
- lint, typecheck, and bug fixes within test scope
- accessibility and responsiveness spot checks
- release notes and integration notes for the coordinator

Typical ownership:

- `tests`
- `e2e`
- test config files
- docs tied to verification

This role should avoid wide product refactors unless needed to unblock verification.
