import { asc, eq } from "drizzle-orm";
import { db } from "@/db";
import { books, chapters, choices, lessons, questions } from "@/db/schema";

export type ChoiceView = {
  id: string;
  label: string;
  textAr: string;
  descriptionId: string;
};

export type QuestionView = {
  id: string;
  promptAr: string;
  promptId: string;
  hint: string | null;
  explanationAr: string;
  explanationId: string;
  position: number;
  choices: ChoiceView[];
};

export type LessonDetail = {
  lessonId: string;
  chapterId: string;
  title: string;
  chapterTitle: string;
  bookTitle: string;
  bookSlug: string;
  position: number;
  status: string;
  content: string | null;
  questions: QuestionView[];
};

export function isUuid(value: string): boolean {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-5][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i.test(value);
}

export async function getLessonDetail(
  bookSlug: string,
  chapterId: string,
): Promise<LessonDetail | null> {
  if (!isUuid(chapterId)) return null;

  const [row] = await db
    .select({
      lessonId: lessons.id,
      chapterId: chapters.id,
      title: lessons.title,
      chapterTitle: chapters.title,
      bookTitle: books.title,
      bookSlug: books.slug,
      position: chapters.position,
      status: lessons.status,
      content: lessons.content,
    })
    .from(chapters)
    .innerJoin(books, eq(books.id, chapters.bookId))
    .innerJoin(lessons, eq(lessons.chapterId, chapters.id))
    .where(eq(chapters.id, chapterId))
    .limit(1);

  if (!row || row.bookSlug !== bookSlug) return null;

  const questionRows = await db
    .select({
      id: questions.id,
      promptAr: questions.promptAr,
      promptId: questions.promptId,
      hint: questions.hint,
      explanationAr: questions.explanationAr,
      explanationId: questions.explanationId,
      position: questions.position,
    })
    .from(questions)
    .where(eq(questions.lessonId, row.lessonId))
    .orderBy(asc(questions.position));

  const choiceRows = await db
    .select({
      id: choices.id,
      questionId: choices.questionId,
      label: choices.label,
      textAr: choices.textAr,
      descriptionId: choices.descriptionId,
    })
    .from(choices)
    .innerJoin(questions, eq(questions.id, choices.questionId))
    .where(eq(questions.lessonId, row.lessonId))
    .orderBy(asc(choices.position));

  const choicesByQuestion = new Map<string, ChoiceView[]>();
  for (const choice of choiceRows) {
    const list = choicesByQuestion.get(choice.questionId) ?? [];
    list.push({
      id: choice.id,
      label: choice.label,
      textAr: choice.textAr,
      descriptionId: choice.descriptionId,
    });
    choicesByQuestion.set(choice.questionId, list);
  }

  return {
    ...row,
    questions: questionRows.map((question) => ({
      ...question,
      choices: choicesByQuestion.get(question.id) ?? [],
    })),
  };
}
