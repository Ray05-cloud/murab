import { and, asc, eq, gt } from "drizzle-orm";
import { db } from "@/db";
import { chapters, lessons, lessonProgress } from "@/db/schema";

export type ProgressEntry = { status: string; bestScore: number | null };
export type ProgressMap = Map<string, ProgressEntry>;

export async function getProgressMap(
  userId: string,
  bookId: string,
): Promise<ProgressMap> {
  const rows = await db
    .select({
      lessonId: lessonProgress.lessonId,
      status: lessonProgress.status,
      bestScore: lessonProgress.bestScore,
    })
    .from(lessonProgress)
    .innerJoin(lessons, eq(lessons.id, lessonProgress.lessonId))
    .innerJoin(chapters, eq(chapters.id, lessons.chapterId))
    .where(and(eq(lessonProgress.userId, userId), eq(chapters.bookId, bookId)));

  return new Map(
    rows.map((row) => [row.lessonId, { status: row.status, bestScore: row.bestScore }]),
  );
}

export async function findNextLesson(chapterId: string): Promise<{
  lessonId: string;
  chapterId: string;
  title: string;
} | null> {
  const [current] = await db
    .select({ bookId: chapters.bookId, position: chapters.position })
    .from(chapters)
    .innerJoin(lessons, eq(lessons.chapterId, chapters.id))
    .where(eq(lessons.chapterId, chapterId))
    .limit(1);

  if (!current) return null;

  const [row] = await db
    .select({
      lessonId: lessons.id,
      chapterId: chapters.id,
      title: chapters.title,
    })
    .from(chapters)
    .innerJoin(lessons, eq(lessons.chapterId, chapters.id))
    .where(and(eq(chapters.bookId, current.bookId), gt(chapters.position, current.position)))
    .orderBy(asc(chapters.position))
    .limit(1);

  return row ?? null;
}
