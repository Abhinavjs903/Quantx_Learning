# ADR 0002: AI outputs must retain provenance

- Status: Proposed
- Date: 2026-12-30

## Context
Learners may rely on AI-generated syllabus breakdowns, explanations, topic mappings, and study plans. Unsupported confidence can mislead learners.

## Decision
Store AI artifacts separately from learner-approved learning data. Record provider/model, prompt and schema versions, processing status, and source references. Label inferred suggestions and allow learners to edit, accept, or reject them.

## Consequences
- More metadata and review UI are required.
- AI provider changes are easier to manage.
- Product analytics can measure correction rates and trust.
- No AI-derived exam weightage or prediction is presented as fact without evidence.
