# Security Policy

## Reporting a vulnerability

Do not disclose exploitable vulnerabilities in public issues or pull requests. Use GitHub's private vulnerability reporting feature if enabled, or contact the repository owner privately through GitHub.

Include affected versions/commits, impact, reproduction steps, and any suggested mitigation. Do not include real learner documents, passwords, tokens, or personal data.

## Security expectations

- Keep authentication and authorization server-side.
- Enforce per-user and per-resource access checks.
- Treat uploaded files and AI-extracted text as untrusted input.
- Restrict file type and size; scan uploads where infrastructure permits.
- Use private object storage and short-lived signed URLs.
- Never put API keys in client bundles or commit secrets.
- Log security events without logging passwords, tokens, or sensitive document contents.
