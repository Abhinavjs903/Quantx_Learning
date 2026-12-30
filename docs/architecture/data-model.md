# Data Model Direction

This is a conceptual model, not a ready-to-apply Prisma migration.

## Identity and access
- User
- Account / Session (depending on selected auth implementation)
- Workspace
- WorkspaceMember (role and membership status)

## Learning structure
- LearningGoal (course, exam, skill, subject, custom)
- LearningPath
- LearningItem (generic topic/skill node, parent-child structure)
- SubjectTemplate / AcademicProgram (optional reusable templates)
- LearnerProgress

A fixed Course → Semester → Subject → Unit hierarchy can remain as an academic template, but must not be mandatory for all learners.

## Content
- ContentItem (title, type, owner, workspace, visibility, status, source, license)
- StoredFile (object key, checksum, MIME type, size, scan status)
- ContentVersion
- ContentExtraction (text/structured extraction metadata)
- ContentTopicLink
- ResourceReview / Report

Private uploads and shared catalogue resources should share a content model but have explicit ownership and visibility policies.

## AI processing
- ProcessingJob (type, status, attempts, timestamps, error code)
- AIArtifact (structured result, schema version, provider/model, prompt version)
- SourceReference (document/page/section/offset)
- AI feedback and user acceptance/rejection events

Avoid storing raw sensitive prompts or full document contents in logs.

## Learning execution
- StudyPlan
- StudyPlanItem
- StudySession
- PracticeSet
- Question
- Attempt
- RevisionCheckpoint
- LearnerNote

## Governance
- Role and permission policy
- ModerationAction
- AuditEvent
- Notification (later)

## Modeling rules
- Use stable IDs and explicit foreign keys.
- Add unique constraints for natural uniqueness within a parent scope.
- Index common filters: owner/workspace, visibility, status, createdAt, and topic relationships.
- Define cascade/restrict behavior intentionally.
- Use soft deletion only where audit/legal requirements justify it; otherwise define hard-delete and object cleanup.
- Store object keys, not public permanent file URLs.
- Store AI provenance and source references separately from learner-approved domain facts.
- Avoid a single global ADMIN flag being sufficient for every organization-level action; define scope.
