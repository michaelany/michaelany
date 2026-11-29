# Project Instructions

Follow [Project Architecture](docs/architecture.md) and
[Code Style](docs/code-style.md) before changing project code. Task-specific user
instructions take precedence.

## Working Agreement

- Check comparable features first and reuse markup, styles and helpers that fit.
  Prefer the simplest approach that fits the project. Keep changes scoped and
  preserve unrelated edits. Add abstractions or dependencies for concrete needs.
- Defer low-impact improvements when they would add disproportionate complexity
  to the code.
- Install dependencies, format files, lint and start local servers as needed.
- Commit only when explicitly requested. Push, publish branches or tags, or
  create pull requests only if explicitly requested in the same turn.

## Validation

Run `npm run format:check` and `npm run lint` as appropriate. The user runs builds
and tests unless they explicitly ask you to run them. Mention any build or test
the change needs. Do not edit generated files in `dist/`.

Check layout and image sizing in the code. The user handles visual checks.
Check the rendered page in a browser only when the user explicitly asks.

## Maintaining the Docs

Record explicit agreements, recurring conventions you have verified and confirmed
project changes. Keep each rule in one place and this file brief. Split out a
linked document only when a topic becomes hard to navigate. Preserve the working
agreement and mention documentation changes in the handoff.
