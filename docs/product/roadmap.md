# Product Roadmap

This roadmap is sequencing, not a claim that features are implemented.

## Phase 0 — Engineering foundation
- [ ] Reconcile dependency versions and package manager lockfile.
- [ ] Establish environment validation and Prisma baseline.
- [ ] Add CI for lint, typecheck, tests, and build.
- [ ] Publish requirements, architecture, contribution, security, and learning docs.
- [ ] Review existing branches and closed PRs before reuse.

**Exit:** clean setup documented; CI reproducible; architecture decisions approved.

## Phase 1 — Learner foundation
- [ ] Authentication and verified role hydration.
- [ ] Profile and multiple learning workspaces.
- [ ] Goal, subject, topic, and manual progress CRUD.
- [ ] Private content metadata and secure upload lifecycle.
- [ ] Basic dashboard and navigation.

**Exit:** learner can create a workspace and manage learning content without AI.

## Phase 2 — AI content intelligence
- [ ] Async document processing pipeline.
- [ ] Extraction status, retries, and failure handling.
- [ ] Editable syllabus/topic outline with source references.
- [ ] PYQ/question classification and topic mapping.
- [ ] AI provider abstraction, usage limits, and audit metadata.

**Exit:** AI output is reviewable, traceable, and never silently treated as verified fact.

## Phase 3 — Plan and execute
- [ ] Editable study planner.
- [ ] Focus sessions and session history.
- [ ] Practice and revision checkpoints.
- [ ] Progress analytics with explicit metric definitions.

## Phase 4 — Shared learning ecosystem
- [ ] Contributor resource submission.
- [ ] Moderation queue, reports, takedowns.
- [ ] Searchable public resource catalogue.
- [ ] Attribution and license enforcement.

## Phase 5 — Scale and specialization
- [ ] Institution/course templates.
- [ ] Advanced adaptive planning.
- [ ] More file formats and languages.
- [ ] Mobile experience and integrations based on validated demand.

## Release gates

Every phase requires tests, security review, documentation, accessibility review, and a deployable migration path. Do not start broad feature work while the foundation is unstable.
