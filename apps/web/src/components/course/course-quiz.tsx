"use client";

import { useState } from "react";

type QuizItem = {
  questionAr: string;
  questionEn: string;
  optionsAr: string[];
  optionsEn: string[];
  answer: number;
};

type CourseQuizProps = {
  quiz: QuizItem[];
  locale: string;
  title: string;
  resetLabel: string;
  correctLabel: string;
  incorrectLabel: string;
};

export function CourseQuiz({
  quiz,
  locale,
  title,
  resetLabel,
  correctLabel,
  incorrectLabel,
}: CourseQuizProps) {
  const [answers, setAnswers] = useState<(number | null)[]>(
    quiz.map(() => null),
  );
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const ar = locale === "ar";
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
      <div className="flex items-center justify-between gap-4">
        <h2 className="text-xl font-black text-foreground">{title}</h2>
        <button
          className="text-xs font-bold text-primary"
          onClick={resetQuiz}
          type="button"
        >
          {resetLabel}
        </button>
      </div>
      {submitted ? (
        <div className="mt-5">
          <div className="rounded-md bg-primary-soft p-5 text-center">
            <p className="text-sm font-bold text-primary">{title}</p>
            <p className="mt-2 text-4xl font-black text-foreground" dir="ltr">
              {Math.round((correctCount / quiz.length) * 100)}%
            </p>
          </div>
          <div className="mt-5 grid gap-3">
            {quiz.map((item, index) => (
              <div
                className="rounded-md border border-border px-4 py-3"
                key={ar ? item.questionAr : item.questionEn}
              >
                <p className="font-bold text-foreground">
                  {index + 1}. {ar ? item.questionAr : item.questionEn}
                </p>
                <p
                  className={
                    answers[index] === item.answer
                      ? "mt-2 text-sm font-bold text-success"
                      : "mt-2 text-sm font-bold text-error"
                  }
                >
                  {answers[index] === item.answer
                    ? correctLabel
                    : `${incorrectLabel} — ${
                        ar
                          ? item.optionsAr[item.answer]
                          : item.optionsEn[item.answer]
                      }`}
                </p>
              </div>
            ))}
          </div>
        </div>
      ) : (
        quiz.map((item, questionIndex) =>
          questionIndex === currentQuestion ? (
            <fieldset
              className="mt-5 grid gap-3"
              key={ar ? item.questionAr : item.questionEn}
            >
              <legend className="mb-2 font-bold text-foreground">
                {questionIndex + 1}. {ar ? item.questionAr : item.questionEn}
              </legend>
              {(ar ? item.optionsAr : item.optionsEn).map(
                (option, optionIndex) => (
                  <label
                    className="flex cursor-pointer items-center gap-3 rounded-md border border-border px-3 py-2.5 text-sm text-foreground-subtle hover:bg-surface-soft"
                    key={option}
                  >
                    <input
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
                    {option}
                  </label>
                ),
              )}
              <div className="mt-3 flex justify-end">
                {currentQuestion < quiz.length - 1 ? (
                  <button
                    className="rounded-md bg-primary px-4 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={answers[currentQuestion] === null}
                    onClick={() => setCurrentQuestion((current) => current + 1)}
                    type="button"
                  >
                    {ar ? "السؤال التالي" : "Next question"}
                  </button>
                ) : (
                  <button
                    className="rounded-md bg-primary px-5 py-2 text-sm font-bold text-white disabled:cursor-not-allowed disabled:opacity-50"
                    disabled={answers[currentQuestion] === null}
                    onClick={() => setSubmitted(true)}
                    type="button"
                  >
                    {ar ? "إرسال الإجابات" : "Submit answers"}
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
