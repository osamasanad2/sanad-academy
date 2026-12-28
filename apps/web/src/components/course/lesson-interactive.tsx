"use client";

import { useEffect, useRef, useState } from "react";
import type { LessonInteractive } from "@/data/lesson-interactives";

type Props = {
  interactive: LessonInteractive;
  locale: string;
};

const STEP_MS = 3400;

export function LessonInteractiveVisual({ interactive, locale }: Props) {
  const ar = locale === "ar";
  const [selected, setSelected] = useState(0);
  const [step, setStep] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const timer = useRef<ReturnType<typeof setInterval> | null>(null);

  const stop = () => {
    setPlaying(false);
    if (timer.current) clearInterval(timer.current);
    timer.current = null;
  };

  const goToStep = (index: number) => {
    const clamped = Math.max(0, Math.min(index, interactive.steps.length - 1));
    setStep(clamped);
    const nodeIndex = interactive.steps[clamped].nodeIndex;
    if (nodeIndex >= 0) setSelected(nodeIndex);
  };

  const play = () => {
    if (playing) {
      stop();
      return;
    }
    setPlaying(true);
    goToStep(step >= interactive.steps.length - 1 ? 0 : step + 1);
  };

  useEffect(() => {
    if (!playing) return;
    timer.current = setInterval(() => {
      setStep((current) => {
        if (current >= interactive.steps.length - 1) {
          stop();
          return current;
        }
        const next = current + 1;
        const nodeIndex = interactive.steps[next].nodeIndex;
        if (nodeIndex >= 0) setSelected(nodeIndex);
        return next;
      });
    }, STEP_MS);
    return () => {
      if (timer.current) clearInterval(timer.current);
    };
  }, [playing, interactive.steps]);

  const node = interactive.nodes[selected];
  const currentStep = step >= 0 ? interactive.steps[step] : undefined;
  const progress =
    step >= 0 ? ((step + 1) / interactive.steps.length) * 100 : 0;

  const labels = ar
    ? {
        play: "تشغيل الرحلة (Play)",
        pause: "إيقاف مؤقت (Pause)",
        restart: "إعادة (Restart)",
        prev: "الخطوة السابقة",
        next: "الخطوة التالية",
        examples: "أمثلة (Examples)",
        hint: "انقر أي عنصر لاستكشافه",
      }
    : {
        play: "Play the journey",
        pause: "Pause",
        restart: "Restart",
        prev: "Previous step",
        next: "Next step",
        examples: "Examples",
        hint: "Click any element to explore it",
      };

  return (
    <section
      id="interactive"
      aria-label={ar ? interactive.title.ar : interactive.title.en}
      className="mt-8 scroll-mt-24 overflow-hidden rounded-xl border border-border bg-surface shadow-sm"
    >
      <div className="bg-gradient-to-l from-primary/15 via-surface-soft to-accent/15 p-5 sm:p-7">
        <h2 className="text-xl font-black text-foreground sm:text-2xl">
          {ar ? interactive.title.ar : interactive.title.en}
        </h2>
        <p className="mt-2 leading-8 text-foreground-subtle">
          {ar ? interactive.intro.ar : interactive.intro.en}
        </p>
        <p className="mt-1 text-xs font-bold text-muted">{labels.hint}</p>
      </div>

      <div className="grid gap-5 p-5 sm:p-7 lg:grid-cols-[1.15fr_1fr]">
        {/* Diagram */}
        <div
          className={
            interactive.layout === "flow"
              ? "flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-stretch"
              : "flex flex-col gap-2"
          }
          role="listbox"
          aria-label={ar ? interactive.title.ar : interactive.title.en}
        >
          {interactive.nodes.map((item, index) => {
            const active = index === selected;
            const inStep = currentStep?.nodeIndex === index;
            return (
              <button
                aria-selected={active}
                className={`group relative overflow-hidden rounded-md border-2 text-start transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                  interactive.layout === "flow" ? "sm:min-w-36 sm:flex-1" : ""
                } ${
                  interactive.layout === "tree" && index > 0
                    ? "ms-6 sm:ms-10"
                    : ""
                } ${
                  active
                    ? "scale-[1.02] shadow-lg"
                    : "border-border hover:scale-[1.01] hover:shadow"
                }`}
                key={item.id}
                onClick={() => {
                  stop();
                  setSelected(index);
                }}
                role="option"
                style={{
                  borderColor: active
                    ? `hsl(${item.hue} 80% 45%)`
                    : undefined,
                  background: active
                    ? `linear-gradient(120deg, hsl(${item.hue} 85% 92%), hsl(${item.hue} 80% 82%))`
                    : `linear-gradient(120deg, hsl(${item.hue} 70% 97%), hsl(${item.hue} 70% 93%))`,
                }}
                type="button"
              >
                {inStep && currentStep?.payload ? (
                  <span className="interactive-payload absolute end-3 top-3 rounded-full bg-foreground px-2.5 py-0.5 font-mono text-[11px] font-bold text-background shadow">
                    {currentStep.payload}
                  </span>
                ) : null}
                <span className="flex items-center gap-3 px-4 py-3">
                  <span
                    aria-hidden="true"
                    className={`grid size-9 shrink-0 place-items-center rounded-full font-mono text-sm font-black text-white transition-transform duration-500 ${
                      active ? "scale-110" : ""
                    }`}
                    style={{
                      background: `linear-gradient(135deg, hsl(${item.hue} 85% 50%), hsl(${(item.hue + 40) % 360} 85% 42%))`,
                    }}
                  >
                    {index + 1}
                  </span>
                  <span className="min-w-0">
                    <span className="block truncate font-black text-foreground">
                      {ar ? item.label.ar : item.label.en}
                    </span>
                    <span className="block truncate text-sm text-foreground-subtle">
                      {ar ? item.role.ar : item.role.en}
                    </span>
                  </span>
                  {inStep ? (
                    <span
                      aria-hidden="true"
                      className="interactive-pulse ms-auto size-2.5 shrink-0 rounded-full"
                      style={{ background: `hsl(${item.hue} 85% 45%)` }}
                    />
                  ) : null}
                </span>
                <span
                  aria-hidden="true"
                  className="block h-1 transition-all duration-700"
                  style={{
                    width: active ? "100%" : "0%",
                    background: `linear-gradient(90deg, hsl(${item.hue} 85% 50%), hsl(${(item.hue + 60) % 360} 85% 45%))`,
                  }}
                />
              </button>
            );
          })}
        </div>

        {/* Detail + journey controls */}
        <div className="flex flex-col gap-4">
          <div
            className="interactive-fade rounded-md border border-border bg-surface-soft p-5"
            key={node.id}
          >
            <h3 className="font-black text-foreground">
              {ar ? node.label.ar : node.label.en}
            </h3>
            <p className="mt-2 leading-8 text-foreground-subtle">
              {ar ? node.detail.ar : node.detail.en}
            </p>
            <p className="mt-3 text-xs font-black uppercase tracking-wide text-muted">
              {labels.examples}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5" dir="ltr">
              {node.examples.map((example) => (
                <span
                  className="rounded-full border border-border bg-surface px-2.5 py-0.5 font-mono text-xs font-bold text-foreground"
                  key={example}
                >
                  {example}
                </span>
              ))}
            </div>
          </div>

          <div className="rounded-md border border-border p-5">
            <div
              aria-hidden="true"
              className="h-2 overflow-hidden rounded-full bg-surface-strong"
            >
              <div
                className="h-full rounded-full bg-gradient-to-l from-primary to-accent transition-all duration-700 ease-out"
                style={{ width: `${progress}%` }}
              />
            </div>

            {currentStep ? (
              <div className="interactive-fade mt-4" key={step}>
                <h3 className="font-black text-foreground">
                  {ar ? currentStep.title.ar : currentStep.title.en}
                </h3>
                <p className="mt-1.5 leading-8 text-foreground-subtle">
                  {ar ? currentStep.body.ar : currentStep.body.en}
                </p>
              </div>
            ) : (
              <p className="mt-4 leading-8 text-foreground-subtle">
                {ar
                  ? "شغّل الرحلة لترى البيانات تتحرك خطوة بخطوة، أو تنقّل بين الخطوات بنفسك."
                  : "Play the journey to watch the data move step by step, or step through it yourself."}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                className="rounded-full bg-primary px-5 py-2.5 font-black text-white shadow transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
                onClick={play}
                type="button"
              >
                {playing ? `❚❚ ${labels.pause}` : `▶ ${labels.play}`}
              </button>
              <button
                aria-label={labels.prev}
                className="rounded-full border border-border px-4 py-2.5 font-black text-foreground transition hover:border-primary/50 disabled:opacity-40"
                disabled={step <= 0}
                onClick={() => {
                  stop();
                  goToStep(step - 1);
                }}
                type="button"
              >
                <span className="inline-block rtl:rotate-180">←</span>
              </button>
              <button
                aria-label={labels.next}
                className="rounded-full border border-border px-4 py-2.5 font-black text-foreground transition hover:border-primary/50 disabled:opacity-40"
                disabled={step >= interactive.steps.length - 1}
                onClick={() => {
                  stop();
                  goToStep(step + 1);
                }}
                type="button"
              >
                <span className="inline-block rtl:rotate-180">→</span>
              </button>
              <button
                className="rounded-full border border-border px-4 py-2.5 text-sm font-black text-foreground transition hover:border-primary/50"
                onClick={() => {
                  stop();
                  goToStep(0);
                }}
                type="button"
              >
                ↺ {labels.restart}
              </button>
              <span className="ms-auto font-mono text-sm font-bold text-muted">
                {Math.max(step + 1, 0)}/{interactive.steps.length}
              </span>
            </div>

            <div className="mt-3 flex flex-wrap gap-1.5">
              {interactive.steps.map((item, index) => (
                <button
                  aria-label={ar ? item.title.ar : item.title.en}
                  className={`h-2.5 rounded-full transition-all duration-500 ${
                    index === step
                      ? "w-8 bg-primary"
                      : index < step
                        ? "w-2.5 bg-primary/50"
                        : "w-2.5 bg-surface-strong hover:bg-primary/30"
                  }`}
                  key={item.title.en}
                  onClick={() => {
                    stop();
                    goToStep(index);
                  }}
                  type="button"
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
