import { and, asc, eq, isNull, sql } from "drizzle-orm";
import { db } from "@/db";
import { answers, books, choices, examAttempts, questions } from "@/db/schema";
import type { BookListItem } from "@/lib/learn";

export const BANK_TARGET = 100;
export const BANK_PASS_SCORE = 75;

export type BankBookItem = BookListItem & {
  bankQuestionCount: number;
  correctCount: number;
  bestScore: number | null;
};

export type BankChoiceView = {
  id: string;
  label: string;
  textAr: string;
};

export type BankQuestionView = {
  id: string;
  promptAr: string;
  promptId: string;
  hint: string | null;
  explanationAr: string;
  explanationId: string;
  position: number;
  choices: BankChoiceView[];
};

export type BankExam = {
  bookId: string;
  bookSlug: string;
  bookTitle: string;
  bookTitleAr: string;
  questions: BankQuestionView[];
};

export async function getBankBooks(userId: string): Promise<BankBookItem[]> {
  const rows = await db
    .select({
      id: books.id,
      slug: books.slug,
      title: books.title,
      titleAr: books.titleAr,
      author: books.author,
      level: books.level,
      description: books.description,
      bankQuestionCount: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
    })
    .from(books)
    .leftJoin(
      questions,
      and(eq(questions.bookId, books.id), isNull(questions.lessonId)),
    )
    .groupBy(books.id)
    .orderBy(asc(books.level), asc(books.title));

  const [correctRows, attemptRows] = await Promise.all([
    db
      .select({
        bookId: questions.bookId,
        total: sql<number>`count(distinct ${questions.id})::int`.mapWith(Number),
      })
      .from(answers)
      .innerJoin(questions, eq(questions.id, answers.questionId))
      .innerJoin(choices, eq(choices.id, answers.choiceId))
      .where(
        and(
          eq(answers.userId, userId),
          isNull(questions.lessonId),
          eq(choices.isCorrect, true),
        ),
      )
      .groupBy(questions.bookId),
    db
      .select({
        bookId: examAttempts.bookId,
        best: sql<number>`max(${examAttempts.score})::int`.mapWith(Number),
      })
      .from(examAttempts)
      .where(eq(examAttempts.userId, userId))
      .groupBy(examAttempts.bookId),
  ]);

  const correctMap = new Map(correctRows.map((row) => [row.bookId, row.total]));
  const bestMap = new Map(attemptRows.map((row) => [row.bookId, row.best]));

  return rows.map((row) => {
    const bankQuestionCount = row.bankQuestionCount;
    const target = bankQuestionCount > 0 ? bankQuestionCount : BANK_TARGET;
    return {
      ...row,
      chapterCount: 0,
      lessonCount: target,
      questionCount: bankQuestionCount,
      answeredCount: correctMap.get(row.id) ?? 0,
      completedLessonCount: correctMap.get(row.id) ?? 0,
      bankQuestionCount,
      correctCount: correctMap.get(row.id) ?? 0,
      bestScore: bestMap.get(row.id) ?? null,
    };
  });
}

export async function getBankExam(slug: string): Promise<BankExam | null> {
  const [book] = await db
    .select({
      id: books.id,
      slug: books.slug,
      title: books.title,
      titleAr: books.titleAr,
    })
    .from(books)
    .where(eq(books.slug, slug))
    .limit(1);

  if (!book) return null;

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
    .where(and(eq(questions.bookId, book.id), isNull(questions.lessonId)))
    .orderBy(asc(questions.position));

  if (questionRows.length === 0) {
    return {
      bookId: book.id,
      bookSlug: book.slug,
      bookTitle: book.title,
      bookTitleAr: book.titleAr,
      questions: [],
    };
  }

  const choiceRows = await db
    .select({
      id: choices.id,
      questionId: choices.questionId,
      label: choices.label,
      textAr: choices.textAr,
      position: choices.position,
    })
    .from(choices)
    .innerJoin(questions, eq(questions.id, choices.questionId))
    .where(and(eq(questions.bookId, book.id), isNull(questions.lessonId)))
    .orderBy(asc(questions.position), asc(choices.position));

  const choiceMap = new Map<string, BankChoiceView[]>();
  for (const choice of choiceRows) {
    const list = choiceMap.get(choice.questionId) ?? [];
    list.push({ id: choice.id, label: choice.label, textAr: choice.textAr });
    choiceMap.set(choice.questionId, list);
  }

  return {
    bookId: book.id,
    bookSlug: book.slug,
    bookTitle: book.title,
    bookTitleAr: book.titleAr,
    questions: questionRows.map((question) => ({
      ...question,
      choices: choiceMap.get(question.id) ?? [],
    })),
  };
}
