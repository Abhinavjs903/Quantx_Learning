# Historical question insights

The server-side module in `src/modules/intelligence/question-insights.ts` summarizes
manual topic tags for any learning collection. It reports observations from the
selected questions, with no rankings, forecasts, or automatic classification.

## Integration

The workspace and content services must verify membership and resolve the
collection and paper IDs before calling the module. Pass a server-side Prisma
client with `$queryRaw` and `$executeRaw` and use scope IDs from that authorization
step. The module scopes every query to the workspace and collection. It exposes
no public route.

```ts
const insights = questionInsights(prisma, { workspaceId, collectionId });
const source = { paperId, questionRef: "page 3, question 2" };
await insights.recordQuestion({ ...source, text: "Explain the water cycle.", year: 2024 });
await insights.tagQuestion(source, "Evaporation");
const report = await insights.read({ fromYear: 2020, toYear: 2024 });
```

Use a stable paper ID and a stable question location within that paper. Repeated
imports leave the original record and tags intact. A repeated tag is ignored
after whitespace, Unicode and case normalization. Each topic includes its
source questions with paper ID, location, text and year.

## Reading the counts

- `overall` and each entry in `byYear` report the sample size, tagged and untagged
  questions, and counts by topic. A question contributes once to the sample and
  once to each of its topics. Topic totals can exceed the sample size.
- Year bounds are inclusive. A filtered report excludes questions with no year.
  An unfiltered report includes them in `overall` and reports them in `undated`.
  Only years with observations appear in `byYear`.
- Topics are alphabetical. Empty samples, missing tags and samples smaller
  than five questions carry coverage notes. Five is a display threshold, not
  a statistical confidence level.

## Storage and verification

`prisma/question-insights.sql` is a standalone PostgreSQL schema for integration
testing. The project still needs its shared Prisma migration baseline (#34),
workspaces (#37) and content processing before deployment. Incorporate these
tables into that migration flow and connect the IDs to the corresponding
entities when their contracts are available. For a disposable test database,
rollback drops `learning_question_topic` first, then `learning_question`.

Run `npm test` with Node 22.18 or newer. The tests use PGlite, including a
temporary on-disk database that is closed and reopened to check persistence.
No external database, credentials or learner documents are required.
