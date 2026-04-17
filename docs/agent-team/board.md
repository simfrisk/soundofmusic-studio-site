# Agent Board

## Goal

Rebuild Sound Of Music from the ground up as a modern, clean studio portfolio for Torbjorn "Toby" Frisk, preserving the real story, credits, and contact paths from the current site while upgrading the visual design and information architecture.

## Architecture

- Framework: Next.js app router with TypeScript
- Styling: handcrafted global CSS with CSS variables, layered gradients, and responsive sections
- Content model: local typed data in `src/data` for services, credits, featured projects, and releases
- Assets: selected local images pulled from the current WordPress site into `public/images`
- Deployment assumption: Node.js app intended for Liivo deployment once the project is in a git repository with a remote URL

## Ownership

- Coordinator: planning, interfaces, integration, final review
- Frontend Lead: `src/app`, `src/pages`, `src/components`, `src/styles`, `public`
- Backend or Content Lead: `src/lib`, `src/api`, `src/data`, `content`, `src/actions`
- QA and Integration Lead: `tests`, `e2e`, verification notes, test config

## Interface Contracts

- Routes: single-page marketing site at `/`
- Shared types: typed section data for services, credits, featured work, stats, and releases
- Data shape: arrays of structured objects rendered into reusable section components
- UI dependencies: hero, proof strip, services grid, selected work timeline, credits list, Analog Prophet release grid, contact CTA

## Open Questions

- Liivo deployment requires a git repository URL; the local workspace is not yet connected to a remote repository.
- Current site contains a large archive of posts; this rebuild will focus on a polished portfolio homepage rather than migrating the entire WordPress archive.

## Integration Notes

- All agents must assume concurrent edits.
- No agent should revert another agent's work.
- Interface changes should be reported quickly and reflected here.
- Research references used for direction: Sound Of Music current site, Current Sound, Ed Cabrera, and MusicWall.
