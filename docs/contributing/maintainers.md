# Maintainer and Contributor Management

## Roles

- **Maintainers:** set direction, triage issues, review architecture/security-sensitive changes, manage releases, and merge PRs.
- **Module owners:** review changes in assigned domains and keep module documentation current.
- **Contributors:** submit focused changes, tests, and documentation.
- **Moderators (product role):** review shared learning resources; this is distinct from GitHub repository permissions.

## Triage labels

Recommended labels:
- `area:auth`, `area:content`, `area:ai`, `area:planner`, `area:ui`, `area:docs`, `area:infra`
- `good first issue`, `help wanted`, `needs design`, `needs tests`
- `bug`, `feature`, `security`, `blocked`, `duplicate`

## Assignment policy

Assign one directly responsible contributor per issue. Add reviewers based on code ownership and risk. Do not assign people without their agreement. Keep issue scope, acceptance criteria, and dependencies explicit.

## PR policy

- Prefer small PRs with one purpose.
- Require CI checks and at least one maintainer review.
- Require additional review for auth, authorization, migrations, storage, AI safety, and privacy changes.
- No self-approval for protected branches.
- Do not merge with unresolved blocking review threads.
- Use squash merge unless maintainers choose otherwise for a documented reason.

## Contributor tracking

Track work through GitHub issues and project board fields: status, priority, area, owner, milestone, and dependency. Avoid maintaining a second manually edited contributor roster that becomes stale; GitHub contributors and PR history are the source of activity.
