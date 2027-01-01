import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import test from "node:test";
import { PGlite } from "@electric-sql/pglite";
import { questionInsights, type InsightDatabase } from "../src/modules/intelligence/question-insights.ts";

const schema = await readFile(new URL("../prisma/question-insights.sql", import.meta.url), "utf8");
const scope = { workspaceId: "workspace-a", collectionId: "language-practice" };
const question = { paperId: "set-a", questionRef: "Q1", text: "Translate this sentence.", year: 2022 };

function service(db: PGlite, selected = scope) {
  const client: InsightDatabase = {
    async $executeRaw(query, ...values) {
      return (await db.sql(query, ...values)).affectedRows ?? 0;
    },
    async $queryRaw<T>(query: TemplateStringsArray, ...values: unknown[]) {
      return (await db.sql(query, ...values)).rows as T;
    },
  };
  return questionInsights(client, selected);
}

test("manual mappings survive reopening the database and duplicate imports", async (t) => {
  const dir = await mkdtemp(join(tmpdir(), "quantx-insights-"));
  let db = new PGlite(dir);
  t.after(async () => {
    await db.close();
    await rm(dir, { recursive: true, force: true });
  });
  await db.exec(schema);
  const first = service(db);
  assert.equal(await first.recordQuestion(question), 1);
  assert.equal(await first.tagQuestion(question, "Verb tense"), 1);
  assert.equal(await first.tagQuestion(question, "  VERB   TENSE  "), 0);
  assert.equal(await first.recordQuestion(question), 0);
  await first.tagQuestion(question, "Vocabulary");
  await db.close();
  db = new PGlite(dir);
  const { overall } = await service(db).read();
  assert.equal(overall.sampleSize, 1);
  assert.equal(overall.tagged, 1);
  assert.deepEqual(overall.topics, [
    { topic: "Verb tense", count: 1, evidence: [question] },
    { topic: "Vocabulary", count: 1, evidence: [question] },
  ]);
  assert.match(overall.limitations.join(" "), /Small sample/);
});

test("period counts include untagged questions and omit undated records from year filters", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(schema);
  const insights = service(db);
  const next = { ...question, paperId: "set-b", year: 2024 };
  await insights.recordQuestion(question);
  await insights.recordQuestion(next);
  await insights.recordQuestion({ ...next, questionRef: "Q2" });
  await insights.recordQuestion({ ...question, questionRef: "Q3", year: null });
  await insights.tagQuestion(question, "Vocabulary");
  await insights.tagQuestion(next, "Vocabulary");

  const all = await insights.read();
  assert.equal(all.overall.sampleSize, 4);
  assert.equal(all.overall.untagged, 2);
  assert.equal(all.undated, 1);
  assert.deepEqual(all.overall.topics[0].evidence, [question, next]);
  assert.deepEqual(all.byYear.map((p) => [p.year, p.sampleSize, p.untagged]), [
    [2022, 1, 0], [2024, 2, 1],
  ]);
  const filtered = await insights.read({ fromYear: 2024, toYear: 2024 });
  assert.equal(filtered.overall.sampleSize, 2);
  assert.equal(filtered.overall.topics[0].count, 1);
  assert.deepEqual(filtered.overall.topics[0].evidence, [next]);
  assert.equal((await insights.read({ toYear: 2022 })).overall.sampleSize, 1);
  assert.equal((await insights.read({ fromYear: 2024 })).overall.sampleSize, 2);
  await assert.rejects(insights.read({ fromYear: 2025, toYear: 2024 }), RangeError);
});

test("empty and untagged collections return coverage without rankings", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(schema);
  const insights = service(db);
  const empty = await insights.read();
  assert.equal(empty.overall.sampleSize, 0);
  assert.deepEqual(empty.overall.topics, []);
  assert.deepEqual(empty.byYear, []);
  await insights.recordQuestion(question);
  const partial = await insights.read();
  assert.deepEqual(partial.overall.topics, []);
  assert.equal(partial.overall.untagged, 1);
  assert.match(partial.overall.limitations.join(" "), /without topic tags: 1 of 1/);
  await assert.rejects(insights.tagQuestion(question, "  "), TypeError);
  await assert.rejects(insights.recordQuestion({ ...question, year: 0 }), RangeError);
});

test("a different workspace or collection cannot read or tag the owner's question", async (t) => {
  const db = new PGlite();
  t.after(() => db.close());
  await db.exec(schema);
  const owner = service(db);
  await owner.recordQuestion(question);
  for (const selected of [
    { ...scope, workspaceId: "workspace-b" },
    { ...scope, collectionId: "another-subject" },
  ]) {
    const other = service(db, selected);
    assert.equal((await other.read()).overall.sampleSize, 0);
    await assert.rejects(other.tagQuestion(question, "Vocabulary"), { code: "23503" });
  }
  assert.deepEqual((await owner.read()).overall.topics, []);
});
