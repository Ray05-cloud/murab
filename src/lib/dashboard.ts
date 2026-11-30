import { and, count, eq, gte, sql } from "drizzle-orm";
import { db } from "@/db";
import { answers, books, choices, questions } from "@/db/schema";

export type BookProgress = {
  id: string;
  title: string;
  titleAr: string;
  level: string;
  total: number;
  done: number;
};

export type ActivityPoint = {
  label: string;
  date: string;
  answered: number;
  correct: number;
};

export type DashboardData = {
  totalQuestions: number;
  answered: number;
  correct: number;
  bookCount: number;
  activity: ActivityPoint[];
  bookProgress: BookProgress[];
};

const DAY_MS = 24 * 60 * 60 * 1000;

function localKey(date: Date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export async function getDashboardData(userId: string): Promise<DashboardData> {
  const [[questionTotal], [answerTotals], [bookTotal]] = await Promise.all([
    db.select({ total: count() }).from(questions),
    db
      .select({
        answered: count(answers.id),
        correct: sql<number>`count(*) filter (where ${choices.isCorrect})`.mapWith(Number),
      })
      .from(answers)
      .innerJoin(choices, eq(choices.id, answers.choiceId))
      .where(eq(answers.userId, userId)),
    db.select({ total: count() }).from(books),
  ]);

  const start = new Date();
  start.setHours(0, 0, 0, 0);
  start.setDate(start.getDate() - 6);

  const [activityRows, totalRows, doneRows, bookRows] = await Promise.all([
    db
      .select({
        day: sql<string>`to_char(date_trunc('day', ${answers.createdAt}), 'YYYY-MM-DD')`,
        answered: count(answers.id),
        correct: sql<number>`count(*) filter (where ${choices.isCorrect})`.mapWith(Number),
      })
      .from(answers)
      .innerJoin(choices, eq(choices.id, answers.choiceId))
      .where(and(eq(answers.userId, userId), gte(answers.createdAt, start)))
      .groupBy(sql`date_trunc('day', ${answers.createdAt})`),
    db
      .select({ bookId: questions.bookId, total: count(questions.id) })
      .from(questions)
      .groupBy(questions.bookId),
    db
      .select({ bookId: questions.bookId, done: count(answers.questionId) })
      .from(answers)
      .innerJoin(questions, eq(questions.id, answers.questionId))
      .where(eq(answers.userId, userId))
      .groupBy(questions.bookId),
    db
      .select({ id: books.id, title: books.title, titleAr: books.titleAr, level: books.level })
      .from(books)
      .orderBy(books.level, books.title),
  ]);

  const byDay = new Map(activityRows.map((row) => [row.day, row]));

  const activity: ActivityPoint[] = Array.from({ length: 7 }, (_, index) => {
    const date = new Date(start.getTime() + index * DAY_MS);
    const key = localKey(date);
    const row = byDay.get(key);
    return {
      label: date.toLocaleDateString("id-ID", { weekday: "short" }),
      date: key,
      answered: row?.answered ?? 0,
      correct: row?.correct ?? 0,
    };
  });

  const totalMap = new Map(totalRows.map((row) => [row.bookId ?? "", row.total]));
  const doneMap = new Map(doneRows.map((row) => [row.bookId ?? "", row.done]));

  return {
    totalQuestions: questionTotal?.total ?? 0,
    answered: answerTotals?.answered ?? 0,
    correct: answerTotals?.correct ?? 0,
    bookCount: bookTotal?.total ?? 0,
    activity,
    bookProgress: bookRows.map((book) => ({
      ...book,
      total: totalMap.get(book.id) ?? 0,
      done: doneMap.get(book.id) ?? 0,
    })),
  };
}
