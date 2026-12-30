# Development Setup

## Prerequisites

- Git
- Node.js version supported by the pinned Next.js release
- The package manager matching the committed lockfile
- PostgreSQL for database-backed development

Exact versions will be pinned in the dependency-baseline change. Do not install a different major Prisma CLI and client version.

## Setup

1. Clone the repository.
2. Install dependencies using the committed lockfile.
3. Copy the environment template to `.env.local`.
4. Configure PostgreSQL and required secrets locally.
5. Run the documented database validation/migration commands once scripts are established.
6. Start the development server.

## Environment variables

Never commit real values. The environment template should document variable names, purpose, and whether each is required. Expected categories include database URL, auth secret, app URL, storage credentials, and AI provider key. Optional integrations must fail clearly when unconfigured.

## Before opening a PR

Run the repository's lint, typecheck, unit/integration tests, and production build scripts. Record commands and results in the PR. Do not claim a database integration test passed without a configured test database.
