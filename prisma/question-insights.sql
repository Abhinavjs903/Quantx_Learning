-- Standalone schema for the question insight module. Apply through the
-- shared migration baseline once workspace and content IDs are available.
CREATE TABLE learning_question (
    workspace_id text NOT NULL,
    collection_id text NOT NULL,
    paper_id text NOT NULL,
    question_ref text NOT NULL,
    question_text text NOT NULL,
    paper_year integer CHECK (paper_year BETWEEN 1 AND 9999),
    PRIMARY KEY (workspace_id, collection_id, paper_id, question_ref)
);

CREATE INDEX learning_question_period
    ON learning_question (workspace_id, collection_id, paper_year);

CREATE TABLE learning_question_topic (
    workspace_id text NOT NULL,
    collection_id text NOT NULL,
    paper_id text NOT NULL,
    question_ref text NOT NULL,
    topic_key text NOT NULL,
    topic_label text NOT NULL,
    PRIMARY KEY (workspace_id, collection_id, paper_id, question_ref, topic_key),
    FOREIGN KEY (workspace_id, collection_id, paper_id, question_ref)
        REFERENCES learning_question (workspace_id, collection_id, paper_id, question_ref)
        ON DELETE CASCADE
);
