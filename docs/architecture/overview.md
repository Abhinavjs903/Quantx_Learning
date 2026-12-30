# Architecture Overview

**Status:** Proposed baseline; implementation must be validated against the actual dependency versions and deployment environment.

## 1. Architectural approach

Start with a modular monolith. Quantx does not yet need microservices. Keep domain modules separate inside one Next.js application and move expensive document/AI work to asynchronous workers when infrastructure is selected.

### Logical components

- Web application: Next.js App Router, server-rendered pages, client components only where interaction requires them.
- Application services: use cases for workspaces, content, planning, sessions, and moderation.
- Domain layer: business rules and access policies independent of UI and AI vendors.
- Persistence: PostgreSQL through Prisma.
- Object storage: private bucket with signed upload/download URLs.
- Job processing: durable queue for extraction and AI tasks; exact provider to be selected.
- AI gateway: provider-neutral interface, structured outputs, validation, usage controls, and provenance.
- Observability: structured logs and job status; redact sensitive content.

## 2. Suggested source structure

```text
src/
  app/
    (marketing)/
    (auth)/
    (workspace)/
    api/
  modules/
    identity/
    workspaces/
    learning/
    content/
    intelligence/
    planning/
    sessions/
    analytics/
    community/
    moderation/
  lib/
    auth/
    db/
    storage/
    queue/
    ai/
    validation/
    observability/
  components/
  types/
prisma/
  schema.prisma
  migrations/
docs/
  product/
  architecture/
  contributing/
  learning/
```

Avoid turning every module into an independent service. Modules should expose explicit application interfaces and own their business rules.

## 3. Key flows

### Upload and analyze
1. Authenticated learner requests an upload.
2. Server authorizes workspace access and issues a constrained upload URL.
3. Object is stored privately; metadata record starts in PENDING.
4. Worker validates file, scans if configured, extracts text, and stores derived artifacts.
5. AI task produces structured candidates with page/section references.
6. Learner reviews and accepts/edits/rejects the proposed outline.
7. Job state, model metadata, and failures remain observable.

### Generate a study plan
1. Learner submits goal, deadline, availability, and selected topics.
2. Application validates workload and existing commitments.
3. Planning service creates a draft plan.
4. AI may suggest sequencing and explanations; deterministic rules validate dates and constraints.
5. Learner edits and explicitly saves the plan.

## 4. Security boundaries

- Browser never receives database credentials or AI provider secrets.
- Every workspace query is scoped by membership/ownership.
- Resource visibility is checked at every read/download endpoint.
- AI output is untrusted until schema validation and user review.
- Uploaded documents are untrusted data; defend against prompt injection and malicious files.
- Admin/moderator operations require explicit server-side authorization and audit trails.

## 5. Technology decisions to validate

- Keep Next.js/React/TypeScript if dependency baseline and deployment support are verified.
- PostgreSQL for relational domain data.
- Prisma only after CLI/client versions are aligned and schema validation passes.
- Select object storage and queue based on deployment, budget, and operational support.
- Select AI provider behind an adapter; do not bind domain models to provider-specific response types.
- Use a supported test runner and define unit, integration, and end-to-end layers.

## 6. Deployment shape

One web deployment, managed PostgreSQL, private object storage, and a worker process/queue when asynchronous processing is introduced. Secrets belong in the deployment secret manager. Local development must have a documented equivalent.
