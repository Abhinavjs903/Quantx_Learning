# ADR 0001: Start with a modular monolith

- Status: Proposed
- Date: 2026-12-30

## Context
Quantx is at an early stage. The product needs clear boundaries, but there is no demonstrated scale or team-operational need for independently deployed services.

## Decision
Use one Next.js application with domain modules and explicit application interfaces. Introduce a separate worker only for durable asynchronous workloads when needed.

## Consequences
- Lower operational complexity and faster contributor onboarding.
- Domain boundaries can be tested without network/service orchestration.
- Teams must avoid cross-module database coupling and giant shared utility layers.
- Extraction to services remains possible if measured scaling or ownership needs justify it.
