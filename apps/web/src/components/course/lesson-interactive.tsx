"use client";

import { useEffect, useRef, useState } from "react";
import type { LessonInteractive } from "@/data/lesson-interactives";

type Props = {
  interactive: LessonInteractive;
  locale: string;
};

const STEP_MS = 3400;

function DeviceIcon({ icon, hue }: { icon?: string; hue: number }) {
  const stroke = `hsl(${hue} 80% 38%)`;
  const common = {
    fill: "none",
    stroke,
    strokeWidth: 2.4,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    viewBox: "0 0 48 48",
    className: "size-10 sm:size-12",
    "aria-hidden": true,
  };
  if (icon === "pc")
    return (
      <svg {...common}>
        <rect x="7" y="9" width="34" height="24" rx="3" />
        <path d="M18 41h12M24 33v8" />
      </svg>
    );
  if (icon === "switch")
    return (
      <svg {...common}>
        <rect x="5" y="17" width="38" height="14" rx="3" />
        <path d="M13 24h.1M21 24h.1M29 24h.1M37 24h.1M15 17V9M33 17V9" />
      </svg>
    );
  if (icon === "router")
    return (
      <svg {...common}>
        <rect x="8" y="26" width="32" height="12" rx="3" />
        <path d="M15 26 10 10M33 26l5-16M18 32h.1M26 32h.1" />
        <path d="M18 14a9 9 0 0 1 12 0" />
      </svg>
    );
  if (icon === "cloud")
    return (
      <svg {...common}>
        <path d="M14 36h20a8 8 0 0 0 1-15.9A12 12 0 0 0 12 24a7 7 0 0 0 2 12Z" />
      </svg>
    );
  return (
    <svg {...common}>
      <rect x="11" y="6" width="26" height="15" rx="3" />
      <rect x="11" y="27" width="26" height="15" rx="3" />
      <path d="M17 13.5h.1M17 34.5h.1" />
    </svg>
  );
}

// Edge nodes stay far enough from the sides that their labels are never
// clipped by the diagram frame, even on narrow phones.
const TOPOLOGY_POS = [
  { x: 15, y: 68 },
  { x: 32, y: 30 },
  { x: 50, y: 68 },
  { x: 68, y: 30 },
  { x: 85, y: 68 },
];

type DiagramProps = {
  interactive: LessonInteractive;
  ar: boolean;
  selected: number;
  step: number;
  currentStep?: LessonInteractive["steps"][number];
  onSelect: (index: number) => void;
};

/** Version-control graph: commits on a main lane and a feature lane. */
function BranchDiagram({
  interactive,
  ar,
  selected,
  currentStep,
  onSelect,
}: DiagramProps) {
  const nodes = interactive.nodes;
  // Only true branch graphs carry lane data. Without it every node used to
  // sit on one row and the labels overlapped on phones, so stagger them.
  const hasFeatureLane = nodes.some((node) => (node.lane ?? 0) === 1);
  const pos = nodes.map((node, i) => ({
    x: nodes.length > 1 ? 14 + (i * 72) / (nodes.length - 1) : 50,
    y: hasFeatureLane
      ? (node.lane ?? 0) === 0
        ? 70
        : 28
      : i % 2 === 0
        ? 68
        : 30,
  }));
  const edges: Array<[number, number]> = nodes
    .slice(1)
    .map((_, i) => [i, i + 1]);
  nodes.forEach((node, i) => {
    if ((node.lane ?? 0) === 0 && i > 0 && (nodes[i - 1].lane ?? 0) === 1) {
      for (let j = i - 1; j >= 0; j -= 1) {
        if ((nodes[j].lane ?? 0) === 0) {
          edges.push([j, i]);
          break;
        }
      }
    }
  });
  const reached = currentStep?.nodeIndex ?? -1;
  return (
    <div
      aria-label={ar ? interactive.title.ar : interactive.title.en}
      className="relative min-h-80 min-w-0 overflow-hidden rounded-md border border-border bg-[radial-gradient(circle_at_1px_1px,rgba(100,116,139,0.35)_1px,transparent_0)] [background-size:22px_22px]"
      dir="ltr"
      role="listbox"
    >
      {hasFeatureLane ? (
        <>
          <span className="absolute start-3 top-[62%] rounded bg-slate-900/85 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
            main
          </span>
          <span className="absolute start-3 top-[20%] rounded bg-teal-700 px-2 py-0.5 font-mono text-[11px] font-bold text-white">
            feature
          </span>
        </>
      ) : null}
      <svg
        aria-hidden="true"
        className="absolute inset-0 h-full w-full"
        preserveAspectRatio="none"
        viewBox="0 0 100 100"
      >
        {edges.map(([a, b]) => {
          const lit = reached >= b;
          return (
            <line
              key={`${a}-${b}`}
              stroke={lit ? "#0d9488" : "#94a3b8"}
              strokeDasharray={lit ? "0" : "2 1.6"}
              strokeWidth={lit ? 1.2 : 0.7}
              x1={pos[a].x}
              x2={pos[b].x}
              y1={pos[a].y}
              y2={pos[b].y}
            />
          );
        })}
      </svg>
      {currentStep?.payload ? (
        <span
          aria-hidden="true"
          className="absolute z-20 max-w-36 -translate-x-1/2 -translate-y-1/2 break-words rounded-full bg-slate-900 px-2.5 py-1 text-center font-mono text-[11px] font-bold leading-tight text-white shadow-lg transition-all duration-1000 ease-in-out [overflow-wrap:anywhere]"
          style={{
            left: `clamp(4.5rem, ${pos[currentStep.nodeIndex]?.x ?? 50}%, calc(100% - 4.5rem))`,
            top: `${(pos[currentStep.nodeIndex]?.y ?? 50) - 16}%`,
          }}
        >
          {currentStep.payload}
        </span>
      ) : null}
      {nodes.map((item, index) => {
        const active = index === selected;
        const done = reached >= index;
        return (
          <button
            aria-selected={active}
            className="absolute z-10 flex w-[5.25rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-1 rounded-md px-0.5 py-1 text-center transition-all duration-500 focus-visible:outline-2 focus-visible:outline-primary sm:w-24 sm:px-1"
            key={item.id}
            onClick={() => onSelect(index)}
            role="option"
            style={{ left: `${pos[index].x}%`, top: `${pos[index].y}%` }}
            type="button"
          >
            <span
              aria-hidden="true"
              className={`grid size-11 place-items-center rounded-full border-4 font-mono text-sm font-black text-white shadow transition-all duration-500 ${active ? "scale-125 shadow-xl" : "hover:scale-110"}`}
              style={{
                borderColor: active ? `hsl(${item.hue} 85% 40%)` : "#e2e8f0",
                background: `linear-gradient(135deg, hsl(${item.hue} 85% ${done ? 45 : 62}%), hsl(${(item.hue + 40) % 360} 85% ${done ? 38 : 55}%))`,
              }}
            >
              {item.id.slice(0, 2).toUpperCase()}
            </span>
            <span className="max-w-full break-words rounded bg-white/85 px-1.5 py-0.5 text-[11px] font-black leading-tight text-slate-900 shadow-sm dark:bg-slate-900/85 dark:text-white">
              {ar ? item.label.ar : item.label.en}
            </span>
          </button>
        );
      })}
    </div>
  );
}

/** Two source tables joining into result tables, row by row. */
function JoinDiagram({
  interactive,
  ar,
  selected,
  currentStep,
  onSelect,
}: DiagramProps) {
  const [left, right, ...results] = interactive.nodes;
  const renderTable = (
    item: LessonInteractive["nodes"][number],
    index: number,
  ) => {
    const active = index === selected;
    const rows = item.rows ?? item.examples;
    return (
      <button
        aria-selected={active}
        className={`w-full min-w-0 overflow-hidden rounded-md border-2 text-start shadow transition-all duration-500 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${active ? "scale-[1.02] shadow-xl" : "hover:scale-[1.01]"}`}
        key={item.id}
        onClick={() => onSelect(index)}
        role="option"
        style={{ borderColor: active ? `hsl(${item.hue} 80% 42%)` : "#cbd5e1" }}
        type="button"
      >
        <span
          className="block break-words px-3 py-2 text-sm font-black leading-snug text-white [overflow-wrap:anywhere]"
          style={{
            background: `linear-gradient(120deg, hsl(${item.hue} 80% 42%), hsl(${(item.hue + 40) % 360} 80% 36%))`,
          }}
        >
          {ar ? item.label.ar : item.label.en}
        </span>
        <span className="block bg-white dark:bg-slate-900" dir="ltr">
          {rows.map((row, rowIndex) => (
            <span
              className={`block whitespace-pre-wrap break-words px-3 py-1.5 font-mono text-xs leading-6 [overflow-wrap:anywhere] ${
                rowIndex === 0
                  ? "border-b border-slate-200 bg-slate-100 font-black text-slate-600 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-300"
                  : row.includes("NULL")
                    ? "bg-amber-100 font-bold text-amber-900 dark:bg-amber-900/40 dark:text-amber-200"
                    : active
                      ? "bg-teal-50 font-semibold text-slate-800 dark:bg-teal-900/30 dark:text-slate-100"
                      : "text-slate-700 dark:text-slate-300"
              }`}
              key={row}
            >
              {row}
            </span>
          ))}
        </span>
      </button>
    );
  };
  return (
    <div
      aria-label={ar ? interactive.title.ar : interactive.title.en}
      className="flex min-w-0 flex-col gap-3"
      role="listbox"
    >
      <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {left ? renderTable(left, 0) : null}
        {right ? renderTable(right, 1) : null}
      </div>
      <div aria-hidden="true" className="flex items-center gap-3">
        <span className="h-0.5 min-w-6 flex-1 rounded bg-gradient-to-l from-primary/60 to-accent/60" />
        <span className="max-w-full break-words rounded-full bg-slate-900 px-3 py-1 text-center font-mono text-[11px] font-bold leading-tight text-white shadow [overflow-wrap:anywhere]">
          {currentStep?.payload ?? "⋈ JOIN"}
        </span>
        <span className="h-0.5 min-w-6 flex-1 rounded bg-gradient-to-r from-primary/60 to-accent/60" />
      </div>
      <div className="grid items-start gap-3 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
        {results.map((item, i) => renderTable(item, i + 2))}
      </div>
    </div>
  );
}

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
        <h2 className="break-words text-xl font-black leading-snug text-foreground [overflow-wrap:anywhere] sm:text-2xl">
          {ar ? interactive.title.ar : interactive.title.en}
        </h2>
        <p className="mt-2 break-words leading-8 text-foreground-subtle [overflow-wrap:anywhere]">
          {ar ? interactive.intro.ar : interactive.intro.en}
        </p>
        <p className="mt-1 break-words text-xs font-bold leading-6 text-muted">
          {labels.hint}
        </p>
      </div>

      <div className="grid gap-5 p-4 sm:p-7 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)]">
        {interactive.layout === "branch" ? (
          <BranchDiagram
            ar={ar}
            currentStep={currentStep}
            interactive={interactive}
            onSelect={(index) => {
              stop();
              setSelected(index);
            }}
            selected={selected}
            step={step}
          />
        ) : interactive.layout === "join" ? (
          <JoinDiagram
            ar={ar}
            currentStep={currentStep}
            interactive={interactive}
            onSelect={(index) => {
              stop();
              setSelected(index);
            }}
            selected={selected}
            step={step}
          />
        ) : interactive.layout === "topology" ? (
          <div
            aria-label={ar ? interactive.title.ar : interactive.title.en}
            className="relative min-h-80 min-w-0 overflow-hidden rounded-md border border-border bg-[radial-gradient(circle_at_1px_1px,rgba(100,116,139,0.35)_1px,transparent_0)] [background-size:22px_22px]"
            dir="ltr"
            role="listbox"
          >
            <svg
              aria-hidden="true"
              className="absolute inset-0 h-full w-full"
              preserveAspectRatio="none"
              viewBox="0 0 100 100"
            >
              {interactive.nodes.slice(1).map((item, i) => {
                const a = TOPOLOGY_POS[i % TOPOLOGY_POS.length];
                const b = TOPOLOGY_POS[(i + 1) % TOPOLOGY_POS.length];
                const lit = currentStep !== undefined && step > i;
                return (
                  <line
                    key={item.id}
                    stroke={lit ? "#2563eb" : "#94a3b8"}
                    strokeDasharray={lit ? "0" : "2 1.6"}
                    strokeWidth={lit ? 1.1 : 0.7}
                    x1={a.x}
                    x2={b.x}
                    y1={a.y}
                    y2={b.y}
                  />
                );
              })}
            </svg>
            {currentStep ? (
              <span
                aria-hidden="true"
                className="absolute z-20 max-w-36 -translate-x-1/2 -translate-y-1/2 break-words rounded-full bg-slate-900 px-2.5 py-1 text-center font-mono text-[11px] font-bold leading-tight text-white shadow-lg transition-all duration-1000 ease-in-out [overflow-wrap:anywhere]"
                style={{
                  left: `clamp(4.5rem, ${TOPOLOGY_POS[currentStep.nodeIndex % TOPOLOGY_POS.length].x}%, calc(100% - 4.5rem))`,
                  top: `${TOPOLOGY_POS[currentStep.nodeIndex % TOPOLOGY_POS.length].y - 17}%`,
                }}
              >
                {currentStep.payload ?? "●"}
              </span>
            ) : null}
            {interactive.nodes.map((item, index) => {
              const pos = TOPOLOGY_POS[index % TOPOLOGY_POS.length];
              const active = index === selected;
              return (
                <button
                  aria-selected={active}
                  className={`absolute z-10 flex w-[4.5rem] -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 rounded-md border-2 px-1 py-2 text-center shadow transition-all duration-500 focus-visible:outline-2 focus-visible:outline-primary sm:w-24 ${active ? "scale-110 shadow-xl" : "hover:scale-105"}`}
                  key={item.id}
                  onClick={() => {
                    stop();
                    setSelected(index);
                  }}
                  role="option"
                  style={{
                    left: `${pos.x}%`,
                    top: `${pos.y}%`,
                    borderColor: active
                      ? `hsl(${item.hue} 80% 42%)`
                      : "#cbd5e1",
                    background: `linear-gradient(160deg, hsl(${item.hue} 85% 93%), hsl(${item.hue} 80% 82%))`,
                  }}
                  type="button"
                >
                  <DeviceIcon hue={item.hue} icon={item.icon} />
                  <span className="max-w-full break-words text-[11px] font-black leading-tight text-slate-900 [overflow-wrap:anywhere] sm:text-xs">
                    {ar ? item.label.ar : item.label.en}
                  </span>
                </button>
              );
            })}
          </div>
        ) : (
          <>
            {/* Diagram */}
            <div
              className={
                interactive.layout === "flow"
                  ? "grid min-w-0 content-start gap-2 sm:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]"
                  : "flex min-w-0 flex-col gap-2"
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
                    className={`group relative min-w-0 overflow-hidden rounded-md border-2 text-start transition-all duration-500 ease-out focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary ${
                      interactive.layout === "flow" &&
                      index === interactive.nodes.length - 1 &&
                      interactive.nodes.length % 2 === 1
                        ? "sm:col-span-2"
                        : ""
                    } ${
                      interactive.layout === "tree" && index > 0
                        ? "ms-4 sm:ms-10"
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
                        ? `linear-gradient(120deg, hsl(${item.hue} 85% 88%), hsl(${item.hue} 80% 76%))`
                        : `linear-gradient(120deg, hsl(${item.hue} 75% 93%), hsl(${item.hue} 75% 86%))`,
                    }}
                    type="button"
                  >
                    <span className="flex items-start gap-3 px-4 py-3">
                      <span
                        aria-hidden="true"
                        className={`mt-0.5 grid size-9 shrink-0 place-items-center rounded-full font-mono text-sm font-black text-white transition-transform duration-500 ${
                          active ? "scale-110" : ""
                        }`}
                        style={{
                          background: `linear-gradient(135deg, hsl(${item.hue} 85% 50%), hsl(${(item.hue + 40) % 360} 85% 42%))`,
                        }}
                      >
                        {index + 1}
                      </span>
                      <span className="min-w-0 flex-1">
                        <span className="block break-words text-[15px] font-black leading-snug text-slate-900 [overflow-wrap:anywhere] sm:text-base">
                          {ar ? item.label.ar : item.label.en}
                        </span>
                        <span className="mt-0.5 block break-words text-[13px] font-semibold leading-6 text-slate-700 [overflow-wrap:anywhere] sm:text-sm">
                          {ar ? item.role.ar : item.role.en}
                        </span>
                      </span>
                      {inStep ? (
                        <span
                          aria-hidden="true"
                          className="interactive-pulse mt-2 size-2.5 shrink-0 rounded-full"
                          style={{ background: `hsl(${item.hue} 85% 45%)` }}
                        />
                      ) : null}
                    </span>
                    {inStep && currentStep?.payload ? (
                      <span className="interactive-payload mx-4 mb-3 inline-block max-w-[calc(100%-2rem)] break-words rounded-full bg-slate-900 px-2.5 py-1 font-mono text-[11px] font-bold leading-tight text-white shadow [overflow-wrap:anywhere]">
                        {currentStep.payload}
                      </span>
                    ) : null}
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
          </>
        )}

        {/* Detail + journey controls */}
        <div className="flex min-w-0 flex-col gap-4">
          <div
            className="interactive-fade rounded-md border border-border bg-surface-soft p-5"
            key={node.id}
          >
            <h3 className="break-words font-black leading-snug text-foreground [overflow-wrap:anywhere]">
              {ar ? node.label.ar : node.label.en}
            </h3>
            <p className="mt-2 break-words leading-8 text-foreground-subtle [overflow-wrap:anywhere]">
              {ar ? node.detail.ar : node.detail.en}
            </p>
            <p className="mt-3 break-words text-xs font-black uppercase leading-6 tracking-wide text-muted">
              {labels.examples}
            </p>
            <div className="mt-1.5 flex flex-wrap gap-1.5" dir="ltr">
              {node.examples.map((example) => (
                <span
                  className="max-w-full break-words rounded-md border border-border bg-surface px-2.5 py-1 text-start font-mono text-xs font-bold leading-6 text-foreground [overflow-wrap:anywhere]"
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
                <h3 className="break-words font-black leading-snug text-foreground [overflow-wrap:anywhere]">
                  {ar ? currentStep.title.ar : currentStep.title.en}
                </h3>
                <p className="mt-1.5 break-words leading-8 text-foreground-subtle [overflow-wrap:anywhere]">
                  {ar ? currentStep.body.ar : currentStep.body.en}
                </p>
              </div>
            ) : (
              <p className="mt-4 break-words leading-8 text-foreground-subtle [overflow-wrap:anywhere]">
                {ar
                  ? "شغّل الرحلة لترى البيانات تتحرك خطوة بخطوة، أو تنقّل بين الخطوات بنفسك."
                  : "Play the journey to watch the data move step by step, or step through it yourself."}
              </p>
            )}

            <div className="mt-4 flex flex-wrap items-center gap-2">
              <button
                className="max-w-full break-words rounded-full bg-primary px-5 py-2.5 text-center font-black leading-snug text-white shadow transition hover:bg-primary-hover focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary"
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
                className="max-w-full break-words rounded-full border border-border px-4 py-2.5 text-center text-sm font-black leading-snug text-foreground transition hover:border-primary/50"
                onClick={() => {
                  stop();
                  goToStep(0);
                }}
                type="button"
              >
                ↺ {labels.restart}
              </button>
              <span
                className="ms-auto shrink-0 font-mono text-sm font-bold text-muted"
                dir="ltr"
              >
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
