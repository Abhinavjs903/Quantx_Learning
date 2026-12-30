# Contributor Learning Path

This guide helps contributors understand the product and become productive without guessing at architecture.

## Path 1 — Everyone
1. Read the product requirements.
2. Understand the learner journey and product boundaries.
3. Read the contribution guide and development setup.
4. Pick a documentation or isolated UI issue.
5. Open a small PR with clear validation notes.

## Path 2 — Frontend
1. Learn the App Router and server/client component boundary.
2. Understand forms, validation, loading, empty, and error states.
3. Follow accessibility and responsive layout expectations.
4. Add component and interaction tests.

## Path 3 — Backend and data
1. Learn the domain model and workspace authorization.
2. Understand Prisma migrations and relational constraints.
3. Implement application services with server-side input validation.
4. Add integration tests for access boundaries and failure cases.

## Path 4 — AI and content
1. Understand upload lifecycle and untrusted-file handling.
2. Learn extraction, source references, and processing jobs.
3. Use typed structured outputs and schema validation.
4. Preserve provenance; separate suggestions from verified facts.
5. Test malformed documents, prompt injection, retries, and provider failures.

## First contribution checklist
- [ ] Issue is understood and not duplicated.
- [ ] Scope is small and acceptance criteria are clear.
- [ ] Tests cover the changed behavior.
- [ ] Docs are updated where needed.
- [ ] No secrets or personal data are included.
- [ ] PR explains commands run and known limitations.
