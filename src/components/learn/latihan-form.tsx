"use client";

import { useActionState, useState } from "react";
import { useFormStatus } from "react-dom";
import { Check, X } from "lucide-react";
import Link from "next/link";
import { kirimLatihanAction, type LatihanResult } from "@/actions/latihan";
import type { ActionResult } from "@/types/action-result";
import type { QuestionView } from "@/lib/learn-lesson";

type SubmitButtonProps = { jumlahSoal: number };

function SubmitButton({ jumlahSoal }: SubmitButtonProps) {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex min-h-12 items-center justify-center rounded-xl bg-[#047857] px-6 text-sm font-bold text-white transition-colors hover:bg-[#036b4a] disabled:cursor-not-allowed disabled:opacity-60"
    >
      {pending ? "Memeriksa jawaban..." : "Periksa Jawaban"}
      <span className="sr-only"> untuk {jumlahSoal} soal</span>
    </button>
  );
}

export function LatihanForm({
  kitab,
  lessonId,
  questions,
}: {
  kitab: string;
  lessonId: string;
  questions: QuestionView[];
}) {
  const [selected, setSelected] = useState<Record<string, string>>({});
  const [localError, setLocalError] = useState<string | null>(null);
  const [state, formAction] = useActionState<
    ActionResult<LatihanResult> | null,
    FormData
  >(kirimLatihanAction, null);

  const payload = Object.entries(selected).map(([questionId, choiceId]) => ({
    questionId,
    choiceId,
  }));
  const feedbackMap = new Map(
    state?.success ? state.data.feedback.map((item) => [item.questionId, item]) : [],
  );

  return (
    <form
      action={formAction}
      onSubmit={(event) => {
        if (payload.length === 0) {
          event.preventDefault();
          setLocalError("Pilih satu jawaban terlebih dahulu");
          return;
        }
        setLocalError(null);
      }}
      className="space-y-5"
    >
      <input type="hidden" name="lessonId" value={lessonId} />
      <input type="hidden" name="answers" value={JSON.stringify(payload)} />

      <div className="flex items-center justify-between gap-3">
        <h2 className="text-lg font-bold text-slate-900">Latihan I&apos;rab</h2>
        <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
          {questions.length} soal pilihan ganda
        </p>
      </div>

      {questions.map((question, index) => {
        const feedback = feedbackMap.get(question.id);
        return (
          <fieldset
            key={question.id}
            className={`rounded-2xl border bg-white p-5 ${
              feedback
                ? feedback.benar
                  ? "border-[#047857]/40 bg-[#047857]/[0.03]"
                  : "border-amber-300 bg-amber-50/40"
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
                    }`}
                  >
                    <input
                      type="radio"
                      name={`soal-${question.id}`}
                      value={choice.id}
                      checked={isSelected}
                      onChange={() =>
                        setSelected((prev) => ({ ...prev, [question.id]: choice.id }))
                      }
                      className="size-4 shrink-0 accent-[#047857]"
                    />
                    <span dir="rtl" lang="ar" className="font-arabic text-base text-slate-900">
                      {choice.textAr}
                    </span>
                    {feedback ? (
                      <span className="ml-auto shrink-0 text-xs text-slate-500">
                        {choice.descriptionId}
                      </span>
                    ) : null}
                    {isCorrectChoice ? (
                      <Check aria-label="Benar" className="size-4 shrink-0 text-[#047857]" />
                    ) : null}
                    {isWrongChoice ? (
                      <X aria-label="Salah" className="size-4 shrink-0 text-amber-600" />
                    ) : null}
                  </label>
                );
              })}
            </div>

            {feedback ? (
              <div
                className={`mt-4 rounded-xl border-l-4 px-4 py-3 ${
                  feedback.benar
                    ? "border-[#047857] bg-[#047857]/5"
                    : "border-amber-500 bg-amber-50"
                }`}
              >
                <p className="text-xs font-bold uppercase tracking-wide text-slate-500">
                  Pembahasan
                </p>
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
          className="rounded-2xl border border-[#047857]/30 bg-[#047857]/5 px-5 py-4"
        >
          <p className="text-sm font-bold text-[#047857]">
            Tersimpan. Progres belajarmu diperbarui
          </p>
          <p className="mt-1 text-2xl font-bold tabular-nums text-slate-900">
            {state.data.skor} / {state.data.total}
          </p>
          {state.data.selesai && state.data.nextChapterId ? (
            <Link
              href={`/pembelajaran/${kitab}/${state.data.nextChapterId}`}
              className="mt-4 inline-flex min-h-11 items-center rounded-xl bg-[#047857] px-5 text-sm font-bold text-white transition-colors hover:bg-[#036b4a]"
            >
              Lanjut ke sub bab berikutnya
            </Link>
          ) : null}
          {state.data.selesai && !state.data.nextChapterId ? (
            <p className="mt-3 text-sm font-semibold text-[#047857]">
              Sub bab terakhir selesai. Kembali ke daftar untuk melihat progresmu.
            </p>
          ) : null}
        </div>
      ) : null}

      <div className="flex flex-wrap gap-3">
        <SubmitButton jumlahSoal={questions.length} />
        <button
          type="button"
          onClick={() => {
            setSelected({});
            setLocalError(null);
          }}
          className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-200 px-5 text-sm font-semibold text-slate-700 transition-colors hover:border-[#047857]/40 hover:text-[#047857]"
        >
          Ulangi latihan
        </button>
      </div>
    </form>
  );
}
