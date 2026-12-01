"use client";

import { useActionState, useRef, useState } from "react";
import { useFormStatus } from "react-dom";
import { Check, Flag, X } from "lucide-react";
import { kirimUjianAction, type UjianResult } from "@/actions/bank-soal";
import type { ActionResult } from "@/types/action-result";
import type { BankQuestionView } from "@/lib/bank-soal";
import { BANK_PASS_SCORE } from "@/lib/bank-constants";

function SubmitButton({ total }: { total: number }) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#047857] px-6 text-sm font-bold text-white transition-colors hover:bg-[#036b4a] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Mengumpulkan..." : `Selesai & Kumpulkan (${total} soal)`}
    </button>
  );
}

export function BankExamForm({
  bookId,
  questions,
}: {
  bookId: string;
  questions: BankQuestionView[];
}) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [activeIndex, setActiveIndex] = useState(0);
  const [localError, setLocalError] = useState<string | null>(null);
  const questionRefs = useRef<Record<string, HTMLElement | null>>({});
  const [state, formAction] = useActionState<ActionResult<UjianResult> | null, FormData>(
    kirimUjianAction,
    null,
  );

  const payload = questions.map((q) => ({
    questionId: q.id,
    choiceId: selected[q.id] ?? "",
    flagged: Boolean(flagged[q.id]),
  }));
  const answeredCount = Object.keys(selected).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;
  const feedbackMap = new Map(
    state?.success ? state.data.feedback.map((item) => [item.questionId, item]) : [],
  );
  const locked = Boolean(state?.success);

  function scrollToQuestion(index: number) {
    setActiveIndex(index);
    const q = questions[index];
    if (!q) return;
    questionRefs.current[q.id]?.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (locked) {
          event.preventDefault();
          return;
        }
        const missing = questions.length - answeredCount;
        if (missing > 0) {
          event.preventDefault();
          setLocalError(`Masih ada ${missing} soal belum dijawab. Lengkapi dulu sebelum mengumpulkan.`);
          return;
        }
        setLocalError(null);
      }}
      className="grid gap-6 xl:grid-cols-[minmax(0,1fr)_320px]"
    >
      <input type="hidden" name="bookId" value={bookId} />
      <input type="hidden" name="answers" value={JSON.stringify(payload.filter((p) => p.choiceId))} />

      <div className="space-y-5">
        <div className="sticky top-0 z-10 -mx-1 rounded-2xl border border-slate-200 bg-white/95 px-4 py-3 shadow-sm backdrop-blur">
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            <p className="font-semibold text-slate-900">
              Terjawab <span className="tabular-nums text-[#047857]">{answeredCount}</span> /{" "}
              <span className="tabular-nums">{questions.length}</span>
            </p>
            <p className="text-slate-500">
              Ragu-ragu <span className="tabular-nums">{flaggedCount}</span>
            </p>
            <p className="text-slate-500">
              Lulus minimal <span className="font-semibold text-slate-700">{BANK_PASS_SCORE}</span>
            </p>
          </div>
        </div>

        {questions.map((question, index) => {
          const feedback = feedbackMap.get(question.id);
          const isFlagged = Boolean(flagged[question.id]);
          return (
            <fieldset
              key={question.id}
              ref={(el) => {
                questionRefs.current[question.id] = el;
              }}
              id={`soal-${index + 1}`}
              tabIndex={-1}
              onFocusCapture={() => setActiveIndex(index)}
              className={`scroll-mt-24 rounded-2xl border bg-white p-5 ${
                feedback
                  ? feedback.benar
                    ? "border-[#047857]/40 bg-[#047857]/[0.03]"
                    : "border-amber-300 bg-amber-50/40"
                  : isFlagged
                    ? "border-amber-300"
                    : "border-slate-200"
              }`}
            >
              <legend className="sr-only">Soal {index + 1}</legend>
              <div className="flex items-start gap-3">
                <span className="grid size-8 shrink-0 place-items-center rounded-lg bg-slate-100 text-xs font-bold tabular-nums text-slate-600">
                  {index + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p dir="rtl" lang="ar" className="font-arabic text-lg leading-loose text-slate-900">
                    {question.promptAr}
                  </p>
                  <p className="mt-1 text-sm text-slate-600">{question.promptId}</p>
                </div>
                <button
                  type="button"
                  disabled={locked}
                  onClick={() => setFlagged((prev) => ({ ...prev, [question.id]: !prev[question.id] }))}
                  className={`inline-flex shrink-0 items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    isFlagged
                      ? "border-amber-300 bg-amber-50 text-amber-700"
                      : "border-slate-200 text-slate-500 hover:border-amber-300 hover:text-amber-700"
                  }`}
                  aria-pressed={isFlagged}
                  aria-label={`Tandai ragu-ragu soal ${index + 1}`}
                >
                  <Flag aria-hidden="true" className="size-3.5" />
                  Ragu-ragu
                </button>
              </div>

              <div className="mt-4 grid gap-2">
                {question.choices.map((choice) => {
                  const isSelected = selected[question.id] === choice.id;
                  const isCorrectChoice = feedback?.benar && isSelected;
                  const isWrongChoice = feedback && !feedback.benar && isSelected;
                  return (
                    <label
                      key={choice.id}
                      className={`flex cursor-pointer items-center gap-3 rounded-xl border px-4 py-3 text-sm transition-colors ${
                        isCorrectChoice
                          ? "border-[#047857] bg-[#047857]/10"
                          : isWrongChoice
                            ? "border-amber-400 bg-amber-50"
                            : isSelected
                              ? "border-[#047857]/60 bg-[#047857]/5"
                              : "border-slate-200 hover:border-[#047857]/40"
                      } ${locked ? "cursor-default" : ""}`}
                    >
                      <input
                        type="radio"
                        name={`soal-${question.id}`}
                        value={choice.id}
                        checked={isSelected}
                        disabled={locked}
                        onChange={() => setSelected((prev) => ({ ...prev, [question.id]: choice.id }))}
                        className="size-4 shrink-0 accent-[#047857]"
                      />
                      <span className="w-6 shrink-0 text-xs font-bold text-slate-400">{choice.label}</span>
                      <span dir="rtl" lang="ar" className="font-arabic text-base text-slate-900">
                        {choice.textAr}
                      </span>
                      {isCorrectChoice ? <Check aria-label="Benar" className="ml-auto size-4 shrink-0 text-[#047857]" /> : null}
                      {isWrongChoice ? <X aria-label="Salah" className="ml-auto size-4 shrink-0 text-amber-600" /> : null}
                    </label>
                  );
                })}
              </div>

              {feedback ? (
                <div
                  className={`mt-4 rounded-xl border-l-4 px-4 py-3 ${
                    feedback.benar ? "border-[#047857] bg-[#047857]/5" : "border-amber-500 bg-amber-50"
                  }`}
                >
                  <p className="text-xs font-bold uppercase tracking-wide text-slate-500">Pembahasan</p>
                  <p dir="rtl" lang="ar" className="mt-1 font-arabic text-base leading-relaxed text-slate-900">
                    {feedback.explanationAr}
                  </p>
                  <p className="mt-1 text-sm text-slate-700">{feedback.explanationId}</p>
                </div>
              ) : null}
            </fieldset>
          );
        })}

        {(localError || (state && !state.success)) ? (
          <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
            {localError ?? (state && !state.success ? state.error : "")}
          </p>
        ) : null}

        {state?.success ? (
          <div
            role="status"
            className={`rounded-2xl border px-5 py-4 ${
              state.data.passed ? "border-[#047857]/30 bg-[#047857]/5" : "border-amber-300 bg-amber-50"
            }`}
          >
            <p className={`text-sm font-bold ${state.data.passed ? "text-[#047857]" : "text-amber-700"}`}>
              {state.data.passed ? "Lulus ujian" : "Belum lulus, coba lagi"}
            </p>
            <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
              {state.data.skor} / {state.data.total}
            </p>
            <p className="mt-1 text-sm text-slate-600">
              Nilai minimum lulus {BANK_PASS_SCORE}. {state.data.passed ? "Hasil tersimpan." : "Kamu bisa mengulang ujian ini."}
            </p>
          </div>
        ) : null}

        <div className="flex flex-wrap gap-3">
          {!locked ? <SubmitButton total={questions.length} /> : null}
          <button
            type="button"
            onClick={() => {
              setSelected({});
              setFlagged({});
              setLocalError(null);
              setActiveIndex(0);
              if (locked) window.location.reload();
            }}
            className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#047857]/40 hover:text-[#047857]"
          >
            {locked ? "Ulangi ujian" : "Reset jawaban"}
          </button>
        </div>
      </div>

      <aside className="xl:sticky xl:top-4 xl:self-start">
        <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
          <div className="flex items-center justify-between border-b border-slate-100 pb-3">
            <div>
              <h2 className="text-xs font-bold uppercase tracking-wider text-slate-900">
                Daftar Nomor Soal (1–{questions.length})
              </h2>
              <p className="mt-0.5 text-[11px] text-slate-500">Klik nomor untuk melompat ke soal</p>
            </div>
            <span className="rounded-md bg-emerald-50 px-2 py-1 text-xs font-bold text-[#047857]">
              {questions.length} Butir
            </span>
          </div>

          <div className="grid grid-cols-2 gap-2 border-b border-slate-100 py-3 text-[11px] font-medium text-slate-600">
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-[#047857]" />
              <span>Sudah Dijawab ({answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-400" />
              <span>Ragu-ragu ({flaggedCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border border-slate-200 bg-slate-100" />
              <span>Belum Dijawab ({questions.length - answeredCount})</span>
            </div>
            <div className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded border-2 border-[#047857] bg-white" />
              <span>Sedang Dibuka (#{activeIndex + 1})</span>
            </div>
          </div>

          <div className="max-h-[460px] overflow-y-auto py-3 pr-1">
            <div className="grid grid-cols-5 gap-1.5 sm:grid-cols-10 xl:grid-cols-5">
              {questions.map((q, index) => {
                const isActive = index === activeIndex;
                const isAnswered = Boolean(selected[q.id]);
                const isFlagged = Boolean(flagged[q.id]);
                let cls =
                  "h-8 rounded-lg text-xs font-semibold transition-all flex items-center justify-center border";
                if (isActive) {
                  cls += " bg-white text-[#047857] border-2 border-[#047857] ring-2 ring-[#047857]/20 font-bold";
                } else if (isFlagged) {
                  cls += " bg-amber-400 hover:bg-amber-500 text-white border-amber-400 font-bold";
                } else if (isAnswered) {
                  cls += " bg-[#047857] hover:bg-[#036b4a] text-white border-[#047857]";
                } else {
                  cls += " bg-slate-100 hover:bg-slate-200 text-slate-600 border-slate-200/50";
                }
                return (
                  <button
                    key={q.id}
                    type="button"
                    onClick={() => scrollToQuestion(index)}
                    className={cls}
                    aria-label={`Soal ${index + 1}${isAnswered ? ", sudah dijawab" : ", belum dijawab"}${isFlagged ? ", ragu-ragu" : ""}`}
                    aria-current={isActive ? "true" : undefined}
                  >
                    {index + 1}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="space-y-2 border-t border-slate-100 pt-3">
            <div className="flex items-center justify-between text-xs text-slate-500">
              <span>Target Kelulusan Ujian</span>
              <span className="font-bold text-slate-800">Min. {BANK_PASS_SCORE} / {questions.length} Nilai</span>
            </div>
            <div className="h-2 w-full overflow-hidden rounded-full bg-slate-100">
              <div
                className="h-full rounded-full bg-[#047857] transition-all duration-300"
                style={{ width: `${questions.length > 0 ? (answeredCount / questions.length) * 100 : 0}%` }}
              />
            </div>
            <p className="pt-1 text-center text-[11px] text-slate-400">
              Ujian mandiri ini tidak dibatasi waktu. Periksa kembali jawaban sebelum mengumpulkan.
            </p>
          </div>
        </div>
      </aside>
    </form>
  );
}
