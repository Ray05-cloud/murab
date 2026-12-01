import { pgTable, uuid, text, timestamp, boolean, integer, index, uniqueIndex } from "drizzle-orm/pg-core";

const timestamps = {
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
};

export const users = pgTable(
  "users",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    name: text("name").notNull(),
    email: text("email").notNull(),
    emailVerified: boolean("email_verified").default(false).notNull(),
    image: text("image"),
    ...timestamps,
  },
  (table) => [uniqueIndex("users_email_unique").on(table.email)],
);

export const sessions = pgTable(
  "sessions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    token: text("token").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    ipAddress: text("ip_address"),
    userAgent: text("user_agent"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("sessions_token_unique").on(table.token),
    index("sessions_user_id_idx").on(table.userId),
  ],
);

export const accounts = pgTable(
  "accounts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    accountId: text("account_id").notNull(),
    providerId: text("provider_id").notNull(),
    accessToken: text("access_token"),
    refreshToken: text("refresh_token"),
    idToken: text("id_token"),
    accessTokenExpiresAt: timestamp("access_token_expires_at"),
    refreshTokenExpiresAt: timestamp("refresh_token_expires_at"),
    scope: text("scope"),
    password: text("password"),
    ...timestamps,
  },
  (table) => [
    uniqueIndex("accounts_provider_account_unique").on(table.providerId, table.accountId),
    index("accounts_user_id_idx").on(table.userId),
  ],
);

export const verifications = pgTable(
  "verifications",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    identifier: text("identifier").notNull(),
    value: text("value").notNull(),
    expiresAt: timestamp("expires_at").notNull(),
    ...timestamps,
  },
  (table) => [index("verifications_identifier_idx").on(table.identifier)],
);

export const books = pgTable(
  "books",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    slug: text("slug").notNull(),
    title: text("title").notNull(),
    titleAr: text("title_ar").notNull(),
    author: text("author").notNull(),
    level: text("level").notNull(),
    description: text("description").notNull(),
    ...timestamps,
  },
  (table) => [uniqueIndex("books_slug_unique").on(table.slug)],
);

export const chapters = pgTable(
  "chapters",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    bookId: uuid("book_id")
      .notNull()
      .references(() => books.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    description: text("description").notNull(),
    ...timestamps,
  },
  (table) => [index("chapters_book_id_idx").on(table.bookId)],
);

export const lessons = pgTable(
  "lessons",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    chapterId: uuid("chapter_id")
      .notNull()
      .references(() => chapters.id, { onDelete: "cascade" }),
    title: text("title").notNull(),
    position: integer("position").notNull(),
    status: text("status").default("terkunci").notNull(),
    content: text("content"),
    ...timestamps,
  },
  (table) => [index("lessons_chapter_id_idx").on(table.chapterId)],
);

export const lessonProgress = pgTable(
  "lesson_progress",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    lessonId: uuid("lesson_id")
      .notNull()
      .references(() => lessons.id, { onDelete: "cascade" }),
    status: text("status").default("terkunci").notNull(),
    bestScore: integer("best_score"),
    questionCount: integer("question_count").default(0).notNull(),
    ...timestamps,
  },
  (table) => [
    index("lesson_progress_user_id_idx").on(table.userId),
    uniqueIndex("lesson_progress_user_lesson_unique").on(table.userId, table.lessonId),
  ],
);

export const questions = pgTable(
  "questions",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    lessonId: uuid("lesson_id").references(() => lessons.id, { onDelete: "cascade" }),
    bookId: uuid("book_id").references(() => books.id, { onDelete: "cascade" }),
    promptAr: text("prompt_ar").notNull(),
    promptId: text("prompt_id").notNull(),
    hint: text("hint"),
    explanationAr: text("explanation_ar").notNull(),
    explanationId: text("explanation_id").notNull(),
    position: integer("position").notNull(),
    ...timestamps,
  },
  (table) => [
    index("questions_lesson_id_idx").on(table.lessonId),
    index("questions_book_id_idx").on(table.bookId),
  ],
);

export const choices = pgTable(
  "choices",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    questionId: uuid("question_id")
      .notNull()
      .references(() => questions.id, { onDelete: "cascade" }),
    label: text("label").notNull(),
    textAr: text("text_ar").notNull(),
    descriptionId: text("description_id").notNull(),
    isCorrect: boolean("is_correct").default(false).notNull(),
    position: integer("position").notNull(),
    ...timestamps,
  },
  (table) => [index("choices_question_id_idx").on(table.questionId)],
);

export const examAttempts = pgTable(
  "exam_attempts",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    bookId: uuid("book_id")
      .notNull()
      .references(() => books.id, { onDelete: "cascade" }),
    score: integer("score").notNull(),
    passed: boolean("passed").default(false).notNull(),
    submittedAt: timestamp("submitted_at"),
    ...timestamps,
  },
  (table) => [
    index("exam_attempts_user_id_idx").on(table.userId),
    index("exam_attempts_book_id_idx").on(table.bookId),
  ],
);

export const answers = pgTable(
  "answers",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => questions.id, { onDelete: "cascade" }),
    attemptId: uuid("attempt_id").references(() => examAttempts.id, { onDelete: "cascade" }),
    choiceId: uuid("choice_id")
      .notNull()
      .references(() => choices.id, { onDelete: "cascade" }),
    flagged: boolean("flagged").default(false).notNull(),
    ...timestamps,
  },
  (table) => [
    index("answers_user_id_idx").on(table.userId),
    index("answers_question_id_idx").on(table.questionId),
    index("answers_attempt_id_idx").on(table.attemptId),
  ],
);

export const bookmarks = pgTable(
  "bookmarks",
  {
    id: uuid("id").primaryKey().defaultRandom(),
    userId: uuid("user_id")
      .notNull()
      .references(() => users.id, { onDelete: "cascade" }),
    questionId: uuid("question_id")
      .notNull()
      .references(() => questions.id, { onDelete: "cascade" }),
    ...timestamps,
  },
  (table) => [
    index("bookmarks_user_id_idx").on(table.userId),
    uniqueIndex("bookmarks_user_question_unique").on(table.userId, table.questionId),
  ],
);

export type User = typeof users.$inferSelect;
export type Book = typeof books.$inferSelect;
export type Chapter = typeof chapters.$inferSelect;
export type Lesson = typeof lessons.$inferSelect;
export type Question = typeof questions.$inferSelect;
export type Choice = typeof choices.$inferSelect;
export type ExamAttempt = typeof examAttempts.$inferSelect;
export type Answer = typeof answers.$inferSelect;
export type Bookmark = typeof bookmarks.$inferSelect;
