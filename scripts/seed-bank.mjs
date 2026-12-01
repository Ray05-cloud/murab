// Bank soal seeder: builds 100 exam questions per book from the existing lesson
// questions (lesson_id left NULL, book_id set). Idempotent: skips a book whose
// bank already holds TARGET questions.
// Usage: node --env-file=.env.local scripts/seed-bank.mjs <book-slug> [target]
import { neon } from "@neondatabase/serverless";
import { config } from "dotenv";

config({ path: ".env.local" });
const sql = neon(process.env.DATABASE_URL);

const bookSlug = process.argv[2];
const target = Number(process.argv[3] ?? 100);

if (!bookSlug) {
  console.error("Usage: node scripts/seed-bank.mjs <book-slug> [target]");
  process.exit(1);
}

const [book] = await sql`SELECT id, slug FROM books WHERE slug = ${bookSlug} LIMIT 1`;
if (!book) {
  console.error("Book not found:", bookSlug);
  process.exit(1);
}

const existing = await sql`
  SELECT count(*)::int AS total FROM questions
  WHERE book_id = ${book.id} AND lesson_id IS NULL
`;
if (existing[0].total >= target) {
  console.log(`SKIP ${bookSlug}: bank already has ${existing[0].total} questions`);
  process.exit(0);
}

// Pull lesson questions grouped per chapter so the bank covers every chapter.
const rows = await sql`
  SELECT q.id, q.prompt_ar, q.prompt_id, q.hint, q.explanation_ar, q.explanation_id,
         c.position AS chapter_position, q.position AS question_position
  FROM questions q
  JOIN lessons l ON l.id = q.lesson_id
  JOIN chapters c ON c.id = l.chapter_id
  WHERE c.book_id = ${book.id}
  ORDER BY c.position, q.position
`;

const byChapter = new Map();
for (const row of rows) {
  const list = byChapter.get(row.chapter_position) ?? [];
  list.push(row);
  byChapter.set(row.chapter_position, list);
}

// Round-robin across chapters: take the 1st question of every chapter, then the
// 2nd, and so on, until the target is met.
const picked = [];
let depth = 0;
const chapters = [...byChapter.keys()].sort((a, b) => a - b);
while (picked.length < target) {
  let added = 0;
  for (const position of chapters) {
    const list = byChapter.get(position);
    if (list && list[depth]) {
      picked.push(list[depth]);
      added++;
      if (picked.length >= target) break;
    }
  }
  if (added === 0) break;
  depth++;
}

if (picked.length < target) {
  console.error(`Not enough source questions: got ${picked.length}, need ${target}`);
  process.exit(1);
}

const choiceRows = await sql`
  SELECT ch.question_id, ch.label, ch.text_ar, ch.description_id, ch.is_correct, ch.position
  FROM choices ch
  JOIN questions q ON q.id = ch.question_id
  JOIN lessons l ON l.id = q.lesson_id
  JOIN chapters c ON c.id = l.chapter_id
  WHERE c.book_id = ${book.id}
  ORDER BY ch.position
`;
const choicesByQuestion = new Map();
for (const choice of choiceRows) {
  const list = choicesByQuestion.get(choice.question_id) ?? [];
  list.push(choice);
  choicesByQuestion.set(choice.question_id, list);
}

const LABELS = ["A", "B", "C", "D", "E"];

for (let i = 0; i < picked.length; i++) {
  const source = picked[i];
  const choices = choicesByQuestion.get(source.id) ?? [];
  if (choices.length === 0) {
    console.error("SKIP question without choices:", source.id);
    continue;
  }

  const [inserted] = await sql`
    INSERT INTO questions (lesson_id, book_id, prompt_ar, prompt_id, hint, explanation_ar, explanation_id, position)
    VALUES (NULL, ${book.id}, ${source.prompt_ar}, ${source.prompt_id}, ${source.hint},
            ${source.explanation_ar}, ${source.explanation_id}, ${i + 1})
    RETURNING id
  `;

  // Rotate the options so the correct answer is not always in the same slot.
  const offset = i % choices.length;
  const rotated = [...choices.slice(offset), ...choices.slice(0, offset)];

  for (let j = 0; j < rotated.length; j++) {
    const choice = rotated[j];
    await sql`
      INSERT INTO choices (question_id, label, text_ar, description_id, is_correct, position)
      VALUES (${inserted.id}, ${LABELS[j]}, ${choice.text_ar}, ${choice.description_id},
              ${choice.is_correct}, ${j + 1})
    `;
  }
}

const summary = await sql`
  SELECT count(*)::int AS questions,
         (SELECT count(*)::int FROM choices ch
          JOIN questions q2 ON q2.id = ch.question_id
          WHERE q2.book_id = ${book.id} AND q2.lesson_id IS NULL) AS choices
  FROM questions
  WHERE book_id = ${book.id} AND lesson_id IS NULL
`;
console.log(`DONE ${bookSlug}:`, JSON.stringify(summary[0]));
