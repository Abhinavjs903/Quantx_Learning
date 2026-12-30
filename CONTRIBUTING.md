# Contributing to Quantx Learning

Thanks for helping build Quantx. We value small, reviewable, tested contributions over large unreviewed rewrites.

## Before coding

1. Read the product requirements and architecture docs.
2. Check existing issues and pull requests to avoid duplicate work.
3. For a substantial change, open an issue or discuss the design first.
4. Never commit secrets, real user data, credentials, or private learning documents.

## Workflow

1. Fork the repository and create a branch from the current default branch.
2. Use a descriptive branch name: `feat/short-name`, `fix/short-name`, `docs/short-name`, or `test/short-name`.
3. Keep a PR focused on one coherent change.
4. Add or update tests and documentation.
5. Run the checks available in the repository and report their exact results.
6. Open a PR using the template. Link the related issue.

## Pull request expectations

- Explain the problem and why the change is needed.
- Describe the implementation and alternatives considered.
- Include screenshots for UI changes where useful.
- Include migration and rollback notes for database changes.
- List tests run. Never claim checks passed if they were not run.
- Call out security, privacy, accessibility, and performance implications.

## Code standards

- TypeScript strictness should remain enabled.
- Validate untrusted input at server boundaries.
- Keep authorization checks on the server; hiding UI is not authorization.
- Do not expose secrets or private file URLs to clients.
- Make AI outputs traceable to source material and label estimates as estimates.
- Avoid coupling core learning flows to a specific AI provider.
- Prefer accessible semantic HTML and keyboard-operable controls.

## Review process

A reviewer checks correctness, security, data access, maintainability, tests, and product fit. Authors should respond to each substantive review thread. Maintainers merge only after required checks and approvals pass.

## Conduct

Be respectful, specific, and constructive. Follow the [Code of Conduct](CODE_OF_CONDUCT.md).
