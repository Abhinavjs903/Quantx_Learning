/** Server-side operations for an authorized workspace and learning collection. */
export interface InsightDatabase {
  $executeRaw(query: TemplateStringsArray, ...values: unknown[]): Promise<number>;
  $queryRaw<T>(query: TemplateStringsArray, ...values: unknown[]): Promise<T>;
}

type QuestionRef = { paperId: string; questionRef: string };
type Question = QuestionRef & { text: string; year?: number | null };
type YearRange = { fromYear?: number; toYear?: number };
type Evidence = QuestionRef & { text: string; year: number | null };
type Row = Evidence & { topicKey: string | null; topic: string | null };
type TopicCount = { topic: string; count: number; evidence: Evidence[] };

function required(value: string, field: string) {
  if (typeof value !== "string" || !value.trim()) {
    throw new TypeError(`${field} is required`);
  }
  return value.trim();
}

function checkYear(year: number) {
  if (!Number.isInteger(year) || year < 1 || year > 9999) {
    throw new RangeError("Expected a year between 1 and 9999");
  }
  return year;
}

function summarize(rows: Row[]) {
  let tagged = 0;
  let untagged = 0;
  let previous: Evidence | undefined;
  const topics = new Map<string, TopicCount>();
  for (const { topicKey, topic, ...question } of rows) {
    // Rows for the same source question are adjacent, even with multiple tags.
    if (topicKey === null || topic === null) {
      untagged++;
      continue;
    }
    if (previous?.paperId !== question.paperId || previous.questionRef !== question.questionRef) {
      tagged++;
      previous = question;
    }
    let entry = topics.get(topicKey);
    if (!entry) {
      entry = { topic, count: 0, evidence: [] };
      topics.set(topicKey, entry);
    }
    entry.evidence.push(question);
    entry.count++;
  }
  const sampleSize = tagged + untagged;
  return {
    sampleSize,
    tagged,
    untagged,
    topics: Array.from(topics.values()).sort((a, b) => a.topic.localeCompare(b.topic)),
    limitations: [
      ...(sampleSize === 0 ? ["No questions in this sample."] : []),
      ...(untagged ? [`Questions without topic tags: ${untagged} of ${sampleSize}.`] : []),
      ...(sampleSize > 0 && sampleSize < 5 ? ["Small sample. Counts describe these questions only."] : []),
    ],
  };
}

/** The caller must verify membership and resolve the collection before creating this service. */
export function questionInsights(
  db: InsightDatabase,
  scope: { workspaceId: string; collectionId: string },
) {
  const workspace = required(scope.workspaceId, "workspaceId");
  const collection = required(scope.collectionId, "collectionId");

  return {
    async recordQuestion(input: Question) {
      const paper = required(input.paperId, "paperId");
      const ref = required(input.questionRef, "questionRef");
      const text = required(input.text, "text");
      const year = input.year == null ? null : checkYear(input.year);
      // Reprocessing a paper must preserve the question and its manual tags.
      return db.$executeRaw`
        INSERT INTO learning_question
          (workspace_id, collection_id, paper_id, question_ref, question_text, paper_year)
        VALUES (${workspace}, ${collection}, ${paper}, ${ref}, ${text}, ${year})
        ON CONFLICT (workspace_id, collection_id, paper_id, question_ref) DO NOTHING
      `;
    },

    async tagQuestion(input: QuestionRef, label: string) {
      const paper = required(input.paperId, "paperId");
      const ref = required(input.questionRef, "questionRef");
      const topic = required(label, "topic").replace(/\s+/g, " ");
      const key = topic.normalize("NFC").toLowerCase();
      return db.$executeRaw`
        INSERT INTO learning_question_topic
          (workspace_id, collection_id, paper_id, question_ref, topic_key, topic_label)
        VALUES (${workspace}, ${collection}, ${paper}, ${ref}, ${key}, ${topic})
        ON CONFLICT (workspace_id, collection_id, paper_id, question_ref, topic_key) DO NOTHING
      `;
    },

    async read(range: YearRange = {}) {
      const from = range.fromYear === undefined ? null : checkYear(range.fromYear);
      const to = range.toYear === undefined ? null : checkYear(range.toYear);
      if (from !== null && to !== null && from > to) {
        throw new RangeError("fromYear must not exceed toYear");
      }
      const rows = await db.$queryRaw<Row[]>`
        SELECT q.paper_id AS "paperId", q.question_ref AS "questionRef",
               q.question_text AS text, q.paper_year AS year,
               t.topic_key AS "topicKey", t.topic_label AS topic
        FROM learning_question q
        LEFT JOIN learning_question_topic t
          USING (workspace_id, collection_id, paper_id, question_ref)
        WHERE q.workspace_id = ${workspace} AND q.collection_id = ${collection}
          AND (${from}::int IS NULL OR q.paper_year >= ${from}::int)
          AND (${to}::int IS NULL OR q.paper_year <= ${to}::int)
        ORDER BY q.paper_year, q.paper_id, q.question_ref, t.topic_key
      `;
      const years = new Map<number, Row[]>();
      for (const row of rows) {
        if (row.year === null) continue;
        const group = years.get(row.year);
        if (group) group.push(row);
        else years.set(row.year, [row]);
      }
      const overall = summarize(rows);
      const byYear = Array.from(years, ([year, items]) => ({ year, ...summarize(items) }));
      const undated = overall.sampleSize - byYear.reduce((sum, item) => sum + item.sampleSize, 0);
      if (undated) {
        overall.limitations.push(`Undated questions omitted from yearly counts: ${undated}.`);
      }
      return { overall, byYear, undated };
    },
  };
}
