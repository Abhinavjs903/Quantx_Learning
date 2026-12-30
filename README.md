# Quantx Learning

**An AI-powered learning workspace for every kind of learner.**

Quantx helps learners turn their own materials and trusted shared resources into structured learning paths, study plans, practice, and measurable progress.

> Status: foundation and architecture reset. Features described in the roadmap are planned until implemented and tested.

## Product pillars

- **Personal learning workspace:** goals, subjects, courses, exams, and self-directed learning paths.
- **Content library:** private uploads and shared resources with ownership, provenance, and access controls.
- **Learning intelligence:** AI-assisted document understanding, syllabus mapping, question analysis, explanations, and planning.
- **Learning execution:** focused study sessions, practice, revision, and progress tracking.
- **Community:** discover and contribute reviewed public learning resources.

## Technology

The current repository uses Next.js App Router, React, TypeScript, Tailwind CSS, Prisma, and PostgreSQL. Exact compatible framework and Prisma versions must be pinned and verified in the dependency baseline before database work.

## Getting started

1. Read [Product Requirements](docs/product/requirements.md).
2. Read [Architecture](docs/architecture/overview.md) and [ADRs](docs/architecture/decisions/).
3. Follow [Development Setup](docs/contributing/development-setup.md).
4. Pick a task from the GitHub issues labelled `good first issue` or `help wanted`.
5. Follow [Contribution Guide](CONTRIBUTING.md).

## Documentation map

| Area | Guide |
|---|---|
| Product scope | [Requirements](docs/product/requirements.md), [Roadmap](docs/product/roadmap.md) |
| System design | [Architecture](docs/architecture/overview.md), [Data model](docs/architecture/data-model.md) |
| Engineering | [Development setup](docs/contributing/development-setup.md), [Contribution guide](CONTRIBUTING.md) |
| Team workflow | [Maintainers](docs/contributing/maintainers.md), [Contributor learning path](docs/learning/README.md) |
| Security | [Security policy](SECURITY.md) |

## Project status

Quantx is being developed in phases. Do not assume a planned feature is available until it is present in the application and covered by tests. See the roadmap for sequencing and acceptance criteria.
