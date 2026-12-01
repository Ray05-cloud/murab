// Generic chapter seeder: fills lessons.content + 5 questions (+4 choices each)
// Usage: node --env-file=.env.local scripts/seed-chapters.mjs scripts/data/<file>.json
import { readFileSync } from "node:fs";
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

config({ path: ".env.local" });
const sql = neon(process.env.DATABASE_URL);

const file = process.argv[2];
if (!file) {
  console.error("Usage: node scripts/seed-chapters.mjs <json-file>");
  process.exit(1);
}

const payload = JSON.parse(readFileSync(file, "utf8"));
const bookSlug = payload.book;
const chapters = payload.chapters;

if (!bookSlug || !Array.isArray(chapters)) {
  console.error("Invalid payload: need { book, chapters[] }");
  process.exit(1);
}

let seeded = 0;
let skipped = 0;

for (const chapter of chapters) {
  if (!chapter.chapterTitle || !chapter.content || !Array.isArray(chapter.questions)) {
    console.log("SKIP invalid entry:", chapter.chapterTitle ?? "(no title)");
    skipped++;
    continue;
  }
  if (chapter.questions.length !== 5) {
    console.log("SKIP wrong question count:", chapter.chapterTitle, chapter.questions.length);
    skipped++;
    continue;
  }

  const found = await sql`
    SELECT c.id AS chapter_id, l.id AS lesson_id
    FROM chapters c
    JOIN lessons l ON l.chapter_id = c.id
    JOIN books b ON b.id = c.book_id
    WHERE b.slug = ${bookSlug} AND c.title = ${chapter.chapterTitle}
    LIMIT 1
  `;
  if (found.length === 0) {
    console.log("SKIP chapter not found:", chapter.chapterTitle);
    skipped++;
    continue;
  }
  const { chapter_id, lesson_id } = found[0];

  await sql`UPDATE lessons SET content = ${chapter.content} WHERE id = ${lesson_id}`;

  const existing = await sql`SELECT id FROM questions WHERE lesson_id = ${lesson_id} LIMIT 1`;
  if (existing.length > 0) {
    console.log("SKIP questions exist:", chapter.chapterTitle);
    skipped++;
    continue;
  }

  for (let i = 0; i < chapter.questions.length; i++) {
    const q = chapter.questions[i];
    const correct = q.choices.filter((c) => c.isCorrect).length;
    if (correct !== 1) {
      console.log("WARN correct count", correct, "in", chapter.chapterTitle, "q", i + 1);
    }
    const [inserted] = await sql`
      INSERT INTO questions (lesson_id, book_id, prompt_ar, prompt_id, hint, explanation_ar, explanation_id, position)
      SELECT ${lesson_id}, c.book_id, ${q.promptAr}, ${q.promptId}, ${q.hint ?? null}, ${q.explanationAr}, ${q.explanationId}, ${i + 1}
      FROM chapters c WHERE c.id = ${chapter_id}
      RETURNING id
    `;
    for (let j = 0; j < q.choices.length; j++) {
      const c = q.choices[j];
      await sql`
        INSERT INTO choices (question_id, label, text_ar, description_id, is_correct, position)
        VALUES (${inserted.id}, ${c.label}, ${c.textAr}, ${c.descriptionId}, ${c.isCorrect}, ${j + 1})
      `;
    }
  }
  console.log("SEEDED", chapter.chapterTitle);
  seeded++;
}

const summary = await sql`
  SELECT count(*)::int AS total,
         count(l.content)::int AS with_content,
         sum((SELECT count(*)::int FROM questions q WHERE q.lesson_id = l.id))::int AS questions
  FROM lessons l
  JOIN chapters c ON c.id = l.chapter_id
  JOIN books b ON b.id = c.book_id
  WHERE b.slug = ${bookSlug}
`;
console.log(`DONE seeded=${seeded} skipped=${skipped}`, JSON.stringify(summary[0]));
