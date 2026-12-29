"use client";

import { useState } from "react";
import type { LessonQuizQuestion } from "@/data/course-types";
import { RichText } from "@/components/course/rich-text";
import { shuffledOptionOrder } from "@/lib/quiz-options";

type CourseQuizProps = {
  quiz: LessonQuizQuestion[];
  locale: string;
  title: string;
  resetLabel: string;
  correctLabel: string;
  incorrectLabel: string;
  previousLabel?: string;
  nextLabel?: string;
  submitLabel?: string;
  explanationLabel?: string;
  questionProgressLabel?: string;
};

export function CourseQuiz({
  quiz,
  locale,
  title,
  resetLabel,
  correctLabel,
  incorrectLabel,
  previousLabel,
  nextLabel,
  submitLabel,
  explanationLabel,
  questionProgressLabel,
}: CourseQuizProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    quiz.map(() => null),
  );
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  if (quiz.length === 0) return null;

  const ar = locale === "ar";
  const resolvedPrevious =
    previousLabel ?? (ar ? "السؤال السابق" : "Previous question");
  const resolvedNext = nextLabel ?? (ar ? "السؤال التالي" : "Next question");
  const resolvedSubmit =
    submitLabel ?? (ar ? "إرسال الإجابات" : "Submit answers");
  const resolvedExplanation =
    explanationLabel ?? (ar ? "التفسير" : "Explanation");
  const resolvedQuestionWord =
    questionProgressLabel ?? (ar ? "السؤال" : "Question");

  const correctCount = answers.filter(
    (answer, index) => answer === quiz[index]?.answer,
  ).length;

  function resetQuiz() {
    setAnswers(quiz.map(() => null));
    setCurrentQuestion(0);
    setSubmitted(false);
  }

  return (
    <section className="mt-8 rounded-md border border-border bg-surface p-5 sm:p-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="min-w-0">
          <h2 className="break-words text-xl font-black leading-snug text-foreground [overflow-wrap:anywhere]">
            {title}
          </h2>
          {!submitted && (
            <p className="mt-1 text-xs font-semibold text-muted">
              {resolvedQuestionWord} {currentQuestion + 1} / {quiz.length}
            </p>
          )}
        </div>
        <button
          className="max-w-full break-words text-start text-xs font-bold leading-6 text-primary hover:underline"
          onClick={resetQuiz}
          type="button"
        >
          {resetLabel}
        </button>
      </div>

      {submitted ? (
        <div className="mt-5">
          <div className="rounded-md bg-primary-soft p-5 text-center">
            <p className="break-words text-sm font-bold leading-7 text-primary [overflow-wrap:anywhere]">
              {title}
            </p>
            <p className="mt-2 text-4xl font-black text-foreground" dir="ltr">
              {Math.round((correctCount / quiz.length) * 100)}%
            </p>
            <p
              className="mt-1 text-xs font-semibold text-foreground-subtle"
              dir="ltr"
            >
              {correctCount} / {quiz.length}
            </p>
          </div>
          <div className="mt-5 grid gap-3">
            {quiz.map((item, index) => {
              const isCorrect = answers[index] === item.answer;
              const explanation = ar ? item.explanationAr : item.explanationEn;

              return (
                <div
                  className="rounded-md border border-border px-4 py-3"
                  key={`${index}-${ar ? item.questionAr : item.questionEn}`}
                >
                  <p className="break-words font-bold leading-8 text-foreground [overflow-wrap:anywhere]">
                    {index + 1}.{" "}
                    <RichText text={ar ? item.questionAr : item.questionEn} />
                  </p>
                  <p
                    className={
                      isCorrect
                        ? "mt-2 break-words text-sm font-bold leading-7 text-success [overflow-wrap:anywhere]"
                        : "mt-2 break-words text-sm font-bold leading-7 text-error [overflow-wrap:anywhere]"
                    }
                  >
                    {isCorrect ? (
                      correctLabel
                    ) : (
                      <>
                        {incorrectLabel} —{" "}
                        <RichText
                          text={
                            ar
                              ? item.optionsAr[item.answer]
                              : item.optionsEn[item.answer]
                          }
                        />
                      </>
                    )}
                  </p>
                  {explanation && (
                    <p className="mt-2 break-words rounded-sm bg-surface-soft px-3 py-2 text-sm leading-7 text-foreground-subtle [overflow-wrap:anywhere]">
                      <span className="font-bold text-foreground">
                        {resolvedExplanation}:{" "}
                      </span>
                      <RichText text={explanation} />
                    </p>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      ) : (
        quiz.map((item, questionIndex) =>
          questionIndex === currentQuestion ? (
            <fieldset
              className="mt-5 grid gap-3"
              key={`${questionIndex}-${ar ? item.questionAr : item.questionEn}`}
            >
              <legend className="mb-2 max-w-full break-words font-bold leading-8 text-foreground [overflow-wrap:anywhere]">
                {questionIndex + 1}.{" "}
                <RichText text={ar ? item.questionAr : item.questionEn} />
              </legend>
              {shuffledOptionOrder(item, questionIndex).map((optionIndex) => (
                // optionIndex is the original data index; display order is shuffled.
                <label
                  className="flex min-w-0 cursor-pointer items-start gap-3 rounded-md border border-border px-3 py-2.5 text-sm leading-7 text-foreground-subtle hover:bg-surface-soft"
                  key={`${questionIndex}-${optionIndex}`}
                >
                  <input
                    className="mt-1.5 shrink-0"
                    checked={answers[questionIndex] === optionIndex}
                    name={`question-${questionIndex}`}
                    onChange={() =>
                      setAnswers((current) =>
                        current.map((answer, index) =>
                          index === questionIndex ? optionIndex : answer,
                        ),
                      )
                    }
                    type="radio"
                  />
                  <span className="min-w-0 flex-1 break-words [overflow-wrap:anywhere]">
                    <RichText
                      text={(ar ? item.optionsAr : item.optionsEn)[optionIndex]}
                    />
                  </span>
                </label>
              ))}
              <div className="mt-3 flex flex-wrap items-center justify-between gap-3">
                {currentQuestion > 0 ? (
                  <button
                    className="max-w-full break-words rounded-md border border-border px-4 py-2 text-center text-sm font-bold leading-snug text-foreground-subtle hover:bg-surface-soft"
                    onClick={() =>
                      setCurrentQuestion((current) => Math.max(current - 1, 0))
                    }
                    type="button"
                  >
                    {resolvedPrevious}
                  </button>
                ) : (
                  <span />
                )}
                {currentQuestion < quiz.length - 1 ? (
                  <button
                    className="max-w-full break-words rounded-md bg-primary px-4 py-2 text-center text-sm font-bold leading-snug text-white disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={answers[currentQuestion] === null}
                    onClick={() => setCurrentQuestion((current) => current + 1)}
                    type="button"
                  >
                    {resolvedNext}
                  </button>
                ) : (
                  <button
                    className="max-w-full break-words rounded-md bg-primary px-5 py-2 text-center text-sm font-bold leading-snug text-white disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={answers[currentQuestion] === null}
                    onClick={() => setSubmitted(true)}
                    type="button"
                  >
                    {resolvedSubmit}
                  </button>
                )}
              </div>
            </fieldset>
          ) : null,
        )
      )}
    </section>
  );
}
