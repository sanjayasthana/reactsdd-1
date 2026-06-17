<!--
Sync Impact Report

- Version change: [UNSET] -> 1.0.0
- Modified principles: [TEMPLATE_PLACEHOLDERS] -> Clean Code; Simple UX; Responsive Design; Minimal Dependencies & Unit Tests; Simplicity & Maintainability
- Added sections: Constitution Alignment (specs) and Constitution Check (plans)
- Removed sections: none
- Templates requiring updates: [.specify/templates/plan-template.md](.specify/templates/plan-template.md) ✅ updated
	[.specify/templates/spec-template.md](.specify/templates/spec-template.md) ✅ updated
	[.specify/templates/tasks-template.md](.specify/templates/tasks-template.md) ✅ updated
- Follow-up TODOs: RATIFICATION_DATE deferred (TODO)
-->

# my-server-components-app Constitution

## Core Principles

### I. Clean Code (NON-NEGOTIABLE)
Code MUST be readable, well-typed, and easy to reason about. Teams MUST prefer small, focused functions and components, explicit types (TypeScript), and comprehensive linting and formatting. Complex solutions MUST be justified in PR descriptions and have accompanying tests. Code that violates readability or maintainability standards MUST be refactored before merge.

### II. Simple UX
User interfaces MUST prioritize clarity and minimal friction. Designs MUST favor discoverability, clear affordances, accessible defaults (a11y), and progressive disclosure. Any UI change that adds user cognitive load MUST include rationale and user scenarios showing benefits.

### III. Responsive Design
Applications MUST be mobile-first and responsive across common breakpoints. Layouts and interactions MUST degrade gracefully on constrained devices. Testing across device sizes and with keyboard/screen-reader navigation is REQUIRED for all user-facing features.

### IV. Minimal Dependencies & Unit Tests (NON-NEGOTIABLE)
Dependency additions MUST be evaluated for security, size, maintenance cost, and licensing. The project SHOULD prefer native APIs and lightweight libraries. All feature code MUST include unit tests that run locally and in CI; tests MUST be written before implementation where practical (TDD encouraged).

### V. Simplicity & Maintainability
Architectural decisions MUST favor simplicity and clear ownership. Avoid premature optimization; prefer readable implementations with benchmarks where performance is critical. Public interfaces MUST be stable and documented.

## Constitution Alignment (Project constraints)
The project is a Next.js + React application. Implementations MUST use React and Next conventions (see `package.json`). UI components SHOULD be server/client components as appropriate and follow the project's styling system. Unit tests MUST be present for all new feature code.

## Development Workflow & Quality Gates
- All PRs MUST reference the relevant spec and plan and include a short Compliance Checklist showing how the change satisfies the Constitution principles.
- Tests: Unit tests are REQUIRED. CI MUST run linting, typechecks, and unit tests before merge.
- Reviews: At least one code reviewer MUST verify readability, testing coverage, and dependency additions.

## Governance
The Constitution is the authoritative set of project-level engineering principles. Amendments require a documented proposal, review by at least two maintainers, and a migration plan for any breaking changes.

- Versioning: Semantic versioning applied to the Constitution document itself (MAJOR.MINOR.PATCH).
- Amendment policy: MAJOR changes require maintainer sign-off and migration steps; MINOR changes may be accepted after consensus; PATCHes cover editorial clarifications.

**Version**: 1.0.0 | **Ratified**: TODO(RATIFICATION_DATE): set on adoption | **Last Amended**: 2026-06-17

