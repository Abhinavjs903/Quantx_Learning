# Product Requirements — Quantx Learning

**Status:** Proposed baseline  
**Product direction:** AI-powered learning workspace for everyone  
**Content ownership:** Personal uploads and shared platform resources  
**AI role:** Core capability, with human-verifiable outputs

## 1. Problem

Learning material is fragmented across PDFs, notes, syllabi, question papers, links, and platforms. Learners struggle to understand what material contains, what to study next, how to plan realistic sessions, and whether their learning is improving.

Quantx should connect material, understanding, planning, practice, and progress in one workflow.

## 2. Target users

The product supports a common learning model for:
- University and college learners.
- Competitive-exam learners.
- Independent and lifelong learners.
- Educators and resource contributors.
- Moderators and platform administrators.

The first release should validate the shared learner workflow, not build a separate specialized product for every segment.

## 3. Product principles

1. Learner-controlled workspace and privacy by default.
2. Evidence before AI confidence: cite source pages or passages where possible.
3. No fabricated syllabus coverage, exam weightage, or predictions.
4. AI assists learning; learners retain control of plans and decisions.
5. Shared content has attribution, provenance, moderation, and licensing metadata.
6. A useful non-AI fallback exists for core navigation and manual organization.
7. Accessibility, reliability, and low-friction use are product requirements.

## 4. Core user journeys

### J1 — Create a learning workspace
A user registers, verifies their email, signs in, creates a workspace, chooses a learning goal and optionally defines a course, exam, subject, or custom topic.

**Acceptance:** user can create, edit, switch, and delete their workspace; private data is visible only to authorized members.

### J2 — Add learning material
A learner uploads a syllabus, notes, question paper, or other supported file, or saves a shared resource.

**Acceptance:** uploads are validated, stored privately by default, linked to the correct workspace, and shown with processing status and ownership.

### J3 — Understand material with AI
Quantx extracts document text, identifies structure and topics, and proposes a structured outline with source references and confidence/uncertainty.

**Acceptance:** learner can inspect, edit, accept, or reject extracted topics. AI must distinguish source facts from inferred suggestions.

### J4 — Build a study plan
The learner provides a goal, deadline, availability, and priorities. Quantx proposes a schedule and revision checkpoints.

**Acceptance:** plan is editable; workload is visible; no plan is silently imposed; conflicts and assumptions are surfaced.

### J5 — Study and practice
Learner starts a focus session, studies a topic, records completion, and optionally attempts generated or curated practice.

**Acceptance:** sessions persist accurately; user can pause/end; practice answers have explanations and source context where available.

### J6 — Track progress
Learner sees completed topics, planned versus actual sessions, practice performance, and revision status.

**Acceptance:** metrics are derived from recorded activity and clearly defined. Do not equate time spent with mastery.

### J7 — Contribute shared resources
A contributor submits a resource with metadata and rights declaration. Moderators review it before broad publication.

**Acceptance:** publication state, author, source, license, version, and moderation history are retained.

## 5. Functional requirements

### Identity and access
- Email/password registration and sign-in, email verification, sign-out, password reset.
- OAuth may be added after the baseline auth flow is stable.
- Roles: learner, contributor, moderator, administrator. Role assignment is trusted server-side.
- Resource/workspace access is enforced server-side, not merely by UI visibility.
- Account export and deletion workflows must be designed before public launch.

### Learning workspace
- Multiple workspaces per user.
- Workspace goal types: course, exam, skill, subject, custom.
- Configurable hierarchy; do not assume every learner has a university semester.
- Learner-controlled goals, availability, target date, and preferences.

### Content library
- Support PDF and common text/document formats in staged rollout.
- Private uploads and moderated shared resources.
- Metadata: title, description, file type, size, owner, source, license, visibility, checksum, version, timestamps.
- Upload lifecycle: pending, scanning, processing, ready, failed, rejected.
- Search and filtering by workspace, subject, topic, type, and source.

### AI learning intelligence
- Document extraction and structure detection.
- Syllabus/topic mapping.
- Question and PYQ classification and topic mapping.
- Study-plan suggestions and explanations.
- Practice generation only with explicit learner action and source context.
- Store model/provider, prompt/version, source references, output status, and user feedback.
- Handle prompt injection in documents; uploaded content is data, never trusted instructions.
- Provide retry, failure states, and manual correction.

### Study execution
- Focus timer/session records.
- Topic progress and learner notes.
- Revision scheduling.
- Quizzes/practice attempts with answer explanations.
- Progress summaries and learning analytics.

### Shared learning and moderation
- Resource submission, review, publish/unpublish, report, and takedown.
- Attribution and license metadata.
- No assumption that user-uploaded copyrighted material can be republished.

## 6. Non-functional requirements

- Security: least privilege, secure sessions, CSRF protections as appropriate, rate limiting, secure file handling.
- Privacy: private-by-default workspaces, explicit sharing, data minimization, deletion lifecycle.
- Reliability: idempotent background jobs and recoverable processing failures.
- Performance: paginate lists, stream or defer large file processing, avoid blocking requests on AI calls.
- Accessibility: keyboard navigation, labels, contrast, reduced-motion support, semantic structure.
- Observability: structured logs, request/job IDs, metrics, redaction of sensitive values.
- Maintainability: typed boundaries, documented modules, migrations, automated checks.
- Portability: provider adapters for AI and object storage; avoid vendor lock-in in domain logic.

## 7. MVP scope

### MVP includes
- Auth and learner profile.
- Personal learning workspace.
- Manual creation of goals, subjects/topics.
- Upload and private content library.
- Asynchronous extraction for supported files.
- AI-generated editable topic outline and basic study plan.
- Focus sessions and basic progress tracking.
- Tests, deployment configuration, documentation, and security baseline.

### Not MVP
- Public social feed or messaging.
- Live classes/video conferencing.
- Complex institution administration and fee/attendance systems.
- AI proctoring or high-stakes grading.
- Automatic exam prediction or guaranteed outcomes.
- Marketplace and monetization.
- Mobile native applications.

## 8. Success measures

- Activation: new users who create a workspace and add a first learning item.
- Time to first useful result: upload to reviewed topic outline.
- Plan usefulness: proportion of suggested plans edited/accepted and followed.
- Learning execution: completed study sessions and topic progression.
- Content quality: extraction correction rate, processing failure rate, resource reports.
- Retention: learners returning to continue an active goal.
- Trust: AI output feedback, source traceability, privacy incidents.

Do not optimize for raw AI generations or minutes in app as standalone success metrics.

## 9. Open product questions

- Which file formats and maximum sizes are supported at launch?
- Which AI provider/model and budget constraints apply?
- What moderation and licensing process is required for shared resources?
- What data retention and deletion policy will be published?
- Which learner segment will be used for the first usability pilot?
