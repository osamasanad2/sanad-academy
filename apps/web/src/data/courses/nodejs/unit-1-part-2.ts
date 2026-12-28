import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "nodejs-events-async-patterns",
    titleAr: "EventEmitter والأنماط غير المتزامنة وإلغاء العمليات",
    titleEn: "EventEmitter, async patterns, and AbortSignal",
    summaryAr:
      "بناء أنظمة Node.js 22 غير متزامنة وموثوقة بالاعتماد على `EventEmitter` وبروتوكول الإلغاء القياسي `AbortSignal`: تفادي انهيار العملية بسبب أحداث `'error'` غير المعالَجة، الجسر بين الأحداث والوعود عبر `events.once` و`events.on`، فرض مهل زمنية حتمية عبر `AbortController` و`AbortSignal.timeout()` و`AbortSignal.any()`، تنسيق المهام المتوازية المرنة بـ`Promise.allSettled`، ومنع تسرب المستمعين والذاكرة بالتنظيف المنهجي.",
    summaryEn:
      "Designing resilient asynchronous Node.js 22 architectures with `EventEmitter` and standard `AbortSignal` cancellation: preventing process crashes from unhandled `'error'` events, bridging events to promises with `events.once` and `events.on`, enforcing deterministic timeouts with `AbortController`, `AbortSignal.timeout()`, and `AbortSignal.any()`, coordinating resilient concurrency via `Promise.allSettled`, and eliminating listener memory leaks through deterministic cleanup.",
    duration: "115 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/events.html",
    prerequisitesAr: [
      "فهم حلقة الأحداث (`Event Loop`) وطوابير المهام الدقيقة (`Microtasks`) في Node.js.",
      "إتقان `Promise` و`async`/`await` وكتابة الأنواع في TypeScript الصارم (`strict`).",
      "إلمام أساسي بوحدات Node.js المدمجة ببادئة `node:` ونظام الوحدات ESM.",
    ],
    prerequisitesEn: [
      "Understanding of the Node.js Event Loop and microtask vs macrotask scheduling.",
      "Solid fluency with `Promise`, `async`/`await`, and strict TypeScript types.",
      "Basic familiarity with ESM imports and `node:` built-in module specifiers.",
    ],
    objectivesAr: [
      "تصميم فئات ناقلة للأحداث باستخدام `EventEmitter` من `node:events` مع معالجة إلزامية لحدث `'error'` لمنع توقف العملية المفاجئ.",
      "التحويل الآمن من نموذج ردّ النداء المبني على الأحداث إلى `async`/`await` باستخدام `once()` و`on()` مع دعم الإلغاء عبر `AbortSignal`.",
      "تطبيق إلغاء تعاوني ومهل زمنية صارمة عبر `AbortController` و`AbortSignal.timeout()` و`AbortSignal.any()` لحماية الموارد من الاستنزاف.",
      "تنسيق العمليات غير المتزامنة المتوازية بدقة باستخدام `Promise.all` و`Promise.allSettled` و`Promise.race` وفق متطلبات تحمل الأعطال.",
      "تشخيص تسرب المستمعين (`MaxListenersExceededWarning`) وإغلاقه بتفكيك المستمعين عبر `off()` و`{ once: true }` وربط دورة الحياة بـ`AbortSignal`.",
    ],
    objectivesEn: [
      "Build strongly typed event-driven components on `EventEmitter` from `node:events` while guarding `'error'` events against uncaught process crashes.",
      "Bridge event-driven APIs into `async`/`await` workflows safely with `events.once()` and `events.on()` integrated with `AbortSignal`.",
      "Enforce cooperative cancellation and hard deadlines across I/O calls using `AbortController`, `AbortSignal.timeout()`, and `AbortSignal.any()`.",
      "Choose deliberately between `Promise.all`, `Promise.allSettled`, and `Promise.race` for partial-failure resilience in concurrent pipelines.",
      "Diagnose and eliminate listener memory leaks (`MaxListenersExceededWarning`) using `off()`, `{ once: true }`, and signal-scoped cleanup.",
    ],
    explanationAr: [
      "تُشكّل بنية **البرمجة المدفوعة بالأحداث (`Event-Driven Architecture`)** العمود الفقري لبيئة Node.js؛ فمعظم الكائنات الجوهرية مثل خوادم `node:http` وتدفقات `node:stream` والعمليات الفرعية `node:child_process` ترث من الفئة الأساسية `EventEmitter` في الوحدة `node:events`. وعلى عكس الاعتقاد الشائع، فإن استدعاء `emitter.emit()` يُنفّذ جميع المستمعين **بشكل متزامن وبنفس ترتيب تسجيلهم**، مما يمنحك سلوكًا حتميًا ويجنّب سباقات التزامن (`Race Conditions`)، غير أن له قاعدةً خاصةً وحاسمة: إذا أُطلق حدث باسم `'error'` ولم يكن هناك أي مستمع مسجّل له، يرمي Node.js استثناءً غير ملتقط يؤدي فورًا إلى إنهاء العملية برمز خروج غير صفري.",
      "ومع تطور Node.js الحديث إلى `async`/`await` والمكررات غير المتزامنة (`Async Iterators`)، لم يعد من الضروري خلط ردود النداء المتداخلة مع الوعود يدويًا. توفّر الوحدة `node:events` الدالة `once(emitter, name, { signal })` لانتظار وقوع حدث واحد كـ`Promise` يُرفض تلقائيًا إذا وقع حدث `'error'` أو انطلقت إشارة الإلغاء، وكذلك الدالة `on(emitter, name, { signal })` لتحويل سلسلة مستمرة من الأحداث إلى حلقة `for await...of` نظيفة ومنضبطة الذاكرة.",
      "ولإدارة عمليات الشبكة والأنظمة الموزعة بأمان في Node.js 22، أصبح بروتوكول **`AbortController` و`AbortSignal`** المعيار الموحد للإلغاء التعاوني عبر `fetch` ومؤقتات `node:timers/promises` وقراءة الملفات و`events.once`. تتيح الدالة `AbortSignal.timeout(ms)` فرض مهلة زمنية سطرًا واحدًا دون إدارة `setTimeout` يدويًا، بينما تدمج `AbortSignal.any([userSignal, timeoutSignal])` بين إلغاء العميل والمهلة القصوى للخادم في إشارة مركّبة واحدة تمنع بقاء الطلبات معلّقةً إلى الأبد.",
      "أما عند تشغيل مهام غير متزامنة متعددة بالتوازي، فيحدد اختيار أداة التنسيق مدى صمود الخدمة أمام الأعطال الجزئية: فـ`Promise.all` تفشل فورًا عند أول رفض (`Fail-Fast`)، بينما تنتظر `Promise.allSettled` اكتمال كل المهام وتعيد حالة كل مهمة (`fulfilled` أو `rejected`) على حدة لتتمكن من إرجاع نتائج جزئية موثوقة وتسجيل الأعطال دون إسقاط الطلب بأكمله. وأخيرًا، يجب التعامل مع تسجيل المستمعين كحجز مورد صريح؛ إذ إن ربط مستمعين متكررين بكائن طويل العمر دون إزالتهم عبر `off()` أو `{ signal }` يسبب تسربًا تدريجيًا للذاكرة يُنذر به Node.js عبر تحذير `MaxListenersExceededWarning`.",
    ],
    explanationEn: [
      "An **event-driven architecture** sits at the heart of Node.js: core primitives including `node:http` servers, `node:stream` pipelines, and `node:child_process` handles all inherit from `EventEmitter` in `node:events`. Contrary to a common misconception, `emitter.emit()` invokes registered listeners **synchronously in registration order**, preserving deterministic state transitions. However, `'error'` events follow a strict runtime rule: emitting `'error'` with zero attached listeners causes Node.js to throw an uncaught exception and crash the process immediately.",
      "Modern Node.js 22 codebases bridge classic event emitters seamlessly into `async`/`await` and async iteration without hand-rolled `new Promise` wrappers. `events.once(emitter, eventName, { signal })` resolves on the next occurrence of an event while automatically rejecting if the emitter fires `'error'` or the signal aborts, and `events.on(emitter, eventName, { signal })` exposes continuous event streams to `for await...of` loops with automatic listener detachment upon break or abort.",
      "Across Node.js 22 built-ins—`fetch`, `node:timers/promises`, `node:fs/promises`, and `node:events`—**`AbortController` and `AbortSignal`** form the universal cooperative cancellation contract. `AbortSignal.timeout(ms)` attaches a deterministic deadline without leaking timers, while `AbortSignal.any([callerSignal, AbortSignal.timeout(ms)])` composes caller-initiated cancellation with server-enforced timeouts so slow upstream dependencies can never pin sockets or memory indefinitely.",
      "For concurrent fan-out workloads, choosing the right Promise combinator defines your fault-tolerance boundary: `Promise.all` is fail-fast for all-or-nothing transactions, whereas `Promise.allSettled` captures every fulfilled value and rejection reason so non-critical failures degrade gracefully. Above all, treat every event listener as a managed resource: attaching listeners to long-lived emitters without removing them via `off()`, `{ once: true }`, or an `AbortSignal` causes steady heap growth signaled by `MaxListenersExceededWarning`.",
    ],
    sections: [
      {
        title: {
          ar: "أساسيات `EventEmitter` وقاعدة حدث `'error'` الصارمة",
          en: "`EventEmitter` mechanics and the unhandled `'error'` rule",
        },
        paragraphs: {
          ar: [
            "عندما ترث فئة مجالية من `EventEmitter`، يمكنك فصل منتج الحدث عن مستهلكيه دون اقتران مباشر (`Decoupling`). في TypeScript الحديث وNode.js 22، يدعم `EventEmitter<EventMap>` معامل نوع عام يحدد أسماء الأحداث وأنواع حمولتها بدقة في وقت الترجمة، ما يمنع الأخطاء الإملائية في أسماء الأحداث وعدم تطابق المعاملات.",
            "احذر دائمًا من حالتين جوهريتين: أولاهما أن إطلاق `'error'` دون مستمع واحد على الأقل يُسقط عملية Node.js بالكامل. وثانيتهما أن استخدام دالة `async` كمستمع مباشر لـ`EventEmitter` قد يُنتج وعدًا مرفوضًا غير معالَج (`UnhandledPromiseRejection`) إلا إذا غلّفت جسم المستمع بـ`try/catch` أو فعّلت الخيار `{ captureRejections: true }` على المثيل مع تعريف معالج `'error'` يلتقط تلك الرفوضات بأمان.",
          ],
          en: [
            "Extending `EventEmitter` decouples domain producers from downstream observers such as metrics collectors, audit loggers, and webhook dispatchers. In Node.js 22 with TypeScript, `EventEmitter<EventMap>` accepts a generic event map that enforces event names and listener payload tuples at compile time, eliminating silent string typos.",
            "Two runtime semantics require constant discipline: first, emitting `'error'` with no registered `'error'` listener crashes the Node.js process immediately. Second, attaching an `async` function directly as a listener can trigger an unhandled promise rejection unless you wrap the callback in `try/catch` or construct the emitter with `{ captureRejections: true }` paired with an `'error'` handler.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// job-queue-emitter.ts (Node.js 22 ESM + TypeScript)
import { EventEmitter } from "node:events";

interface JobPayload {
  jobId: string;
  durationMs: number;
}

interface JobQueueEvents {
  queued: [job: JobPayload];
  completed: [job: JobPayload];
  error: [err: Error];
}

export class JobQueue extends EventEmitter<JobQueueEvents> {
  constructor() {
    // Route rejected async listeners into the 'error' event instead of crashing
    super({ captureRejections: true });
  }

  enqueue(job: JobPayload): void {
    if (!job.jobId.trim()) {
      this.emit("error", new Error("Job ID must be a non-empty string"));
      return;
    }
    this.emit("queued", job);
    this.emit("completed", job);
  }
}

const queue = new JobQueue();

// Mandatory: attach an 'error' listener BEFORE emitting any events
queue.on("error", (err) => {
  console.error("[JobQueue error]", err.message);
});

queue.on("queued", (job) => {
  console.log(\`Queued job \${job.jobId}\`);
});

queue.on("completed", async (job) => {
  if (job.durationMs > 5000) {
    throw new Error(\`Job \${job.jobId} exceeded SLA threshold\`);
  }
  console.log(\`Completed job \${job.jobId} in \${job.durationMs}ms\`);
});

queue.enqueue({ jobId: "transcode-101", durationMs: 420 });
queue.enqueue({ jobId: "transcode-102", durationMs: 6500 });
queue.enqueue({ jobId: "   ", durationMs: 10 });`,
          explanation: {
            ar: "نُمرّر `{ captureRejections: true }` إلى `super()` ونُسجّل مستمع `'error'` قبل إطلاق أي حدث؛ وبذلك يُحوَّل أي رفض داخل مستمع `async` أو أي خطأ صريح إلى معالج `'error'` المركزي دون إسقاط العملية.",
            en: "Passing `{ captureRejections: true }` to `super()` and attaching an `'error'` listener before emitting ensures both explicit errors and rejected `async` listeners route safely into the error handler instead of terminating the process.",
          },
          expectedOutput: `Queued job transcode-101
Completed job transcode-101 in 420ms
Queued job transcode-102
[JobQueue error] Job transcode-102 exceeded SLA threshold
[JobQueue error] Job ID must be a non-empty string`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: استدعاء `emit()` متزامن ولا يُفرغ حلقة الأحداث",
            en: "Warning: `emit()` executes listeners synchronously",
          },
          body: {
            ar: "إذا سجّلت عشرة مستمعين وأجريت عملية حسابية ثقيلة داخل المستمع الثاني، سيتأخر المستمع الثالث وبقية طلبات HTTP في العملية كلها. حافظ على خفّة المستمعين أو فوض الأعمال الكثيفة إلى قوائم عمل غير متزامنة.",
            en: "If listener #2 performs heavy synchronous CPU work inside `emit()`, listener #3 and every incoming HTTP request on the Event Loop are blocked until it finishes. Keep listeners fast and offload CPU-heavy work.",
          },
        },
      },
      {
        title: {
          ar: "الجسر بين الأحداث والوعود عبر `events.once` و`events.on`",
          en: "Bridging events to `async`/`await` with `events.once` and `events.on`",
        },
        paragraphs: {
          ar: [
            "كتابة `new Promise((resolve, reject) => ...)` حول `EventEmitter` يدويًا غالبًا ما تؤدي إلى نسيان إزالة مستمع الخطأ عند النجاح أو نسيان إزالة مستمع النجاح عند الفشل. تحل الدالة المساعدة `once(emitter, eventName, { signal })` من `node:events` هذه المشكلة جذريًا: فهي تسجل مستمعًا مؤقتًا للحدث المطلوب وآخر لـ`'error'`، ثم تُنظّف المستمعين تلقائيًا فور تحقق الحدث أو وقوع خطأ أو إلغاء الإشارة.",
            "وعندما تحتاج إلى استهلاك **سلسلة مستمرة من الأحداث** بأسلوب `async`/`await` (مثل أحداث جاهزية الدفعات أو رسائل WebSocket الداخلية)، استخدم `on(emitter, eventName, { signal })` التي تعيد `AsyncIterableIterator` يعمل مع `for await...of` ويُغلق نفسه تلقائيًا عند الخروج بـ`break` أو عند انتهاء مهلة `signal`.",
          ],
          en: [
            "Hand-rolling `new Promise((resolve, reject) => ...)` around an `EventEmitter` frequently leaks either the `'error'` listener on success or the success listener on failure. `once(emitter, eventName, { signal })` from `node:events` handles both listeners atomically, resolving with an array of emitted arguments and detaching all temporary listeners on resolve, error, or abort.",
            "When consuming a **stream of repeated events** in modern async code, `on(emitter, eventName, { signal })` returns an `AsyncIterableIterator` compatible with `for await...of`. Breaking out of the loop or aborting the signal immediately removes the underlying listener so no dangling callbacks survive.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// event-async-bridge.ts
import { EventEmitter, once, on } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

interface TelemetryReading {
  sensorId: string;
  celsius: number;
}

const broker = new EventEmitter();

// Producer: emits a 'ready' event, then three readings
async function startSensorFeed(): Promise<void> {
  await delay(50);
  broker.emit("ready", { version: "2.1" });

  for (const celsius of [23.4, 24.1, 25.8]) {
    await delay(40);
    broker.emit("reading", { sensorId: "lab-01", celsius } satisfies TelemetryReading);
  }
}

async function run(): Promise<void> {
  void startSensorFeed();

  // 1) Wait for a single lifecycle event with a 1-second hard deadline
  const [readyMeta] = (await once(broker, "ready", {
    signal: AbortSignal.timeout(1000),
  })) as [{ version: string }];
  console.log("Broker ready, protocol:", readyMeta.version);

  // 2) Consume continuous events cleanly with AbortSignal cancellation
  const controller = new AbortController();
  let count = 0;

  try {
    for await (const [reading] of on(broker, "reading", {
      signal: controller.signal,
    }) as AsyncIterable<[TelemetryReading]>) {
      count += 1;
      console.log(\`#\${count} \${reading.sensorId}: \${reading.celsius}C\`);
      if (count === 3) {
        controller.abort(); // Detaches listener cleanly and exits loop
      }
    }
  } catch (err) {
    if (err instanceof Error && err.name === "AbortError") {
      console.log("Telemetry stream closed cleanly.");
      return;
    }
    throw err;
  }
}

await run();`,
          explanation: {
            ar: "ننتظر حدث `'ready'` مرة واحدة بمهلة ثانية واحدة عبر `once()`، ثم نستهلك أحداث `'reading'` عبر `for await...of` مع `on()`، وعند اكتمال 3 قراءات نُطلق `controller.abort()` ونلتقط `AbortError` بوصفه إغلاقًا مقصودًا.",
            en: "We await the one-time `'ready'` event with a 1-second deadline via `once()`, then consume continuous `'reading'` events with `on()` and `for await...of`, calling `controller.abort()` after 3 readings and handling `AbortError` as expected shutdown.",
          },
          expectedOutput: `Broker ready, protocol: 2.1
#1 lab-01: 23.4C
#2 lab-01: 24.1C
#3 lab-01: 25.8C
Telemetry stream closed cleanly.`,
        },
      },
      {
        title: {
          ar: "الإلغاء التعاوني عبر `AbortController` و`AbortSignal.timeout()` و`Promise.allSettled`",
          en: "Cooperative cancellation (`AbortController`, `AbortSignal.timeout`) and `Promise.allSettled`",
        },
        paragraphs: {
          ar: [
            "في خوادم الإنتاج، يُعدّ استدعاء أي خدمة خارجية عبر `fetch` أو مؤقت دون مهلة زمنية خطرًا تشغيليًا مباشرًا؛ فإذا تعطل مزوّد خارجي وبقي الاتصال مفتوحًا، ستتراكم الطلبات المعلّقة حتى تستنزف الذاكرة ومنافذ TCP. يوفّر Node.js 22 الدالة الثابتة `AbortSignal.timeout(ms)` التي تُنشئ إشارةً تُلغى تلقائيًا بخطأ اسمه `'TimeoutError'` بعد المهلة المحددة، كما يوفّر `AbortSignal.any([signalA, signalB])` لدمج إشارة إلغاء المستدعي (مثل إغلاق المتصفح للاتصال) مع مهلة الخادم القصوى.",
            "وعندما تجمع الخدمة نتائج من عدة مصادر مستقلة في وقت واحد (مثل استدعاء 3 خدمات فرعية لبناء لوحة معلومات)، فإن استخدام `Promise.all` يُسقط اللوحة كاملةً إذا تأخرت خدمة ثانوية واحدة. أما `Promise.allSettled` فتضمن استلام مصفوفة نتائج مفصّلة لكل مصدر (`status: \"fulfilled\"` أو `status: \"rejected\"`)، مما يتيح تطبيق مبدأ **التدهور الرشيق (`Graceful Degradation`)** مع الاحتفاظ بمهلة زمنية صارمة لكل استدعاء.",
          ],
          en: [
            "Issuing outbound `fetch` calls or waiting on external services without deadlines is a classic production outage trigger: a hung upstream server pins sockets and memory until the Node.js instance runs out of capacity. Node.js 22 ships `AbortSignal.timeout(ms)`—which automatically aborts with a `TimeoutError`—and `AbortSignal.any([...])` to compose caller cancellation (such as a disconnected client) with per-request server deadlines.",
            "When fanning out to multiple independent backends simultaneously, `Promise.all` fails the entire request if even one non-critical service times out. `Promise.allSettled` waits for all bounded tasks to settle and returns discriminated results (`fulfilled` or `rejected`), enabling **graceful degradation** where partial results still render while failures are logged cleanly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// resilient-fanout.ts
import { setTimeout as delay } from "node:timers/promises";

interface ServiceCheck {
  name: string;
  latencyMs: number;
  shouldFail?: boolean;
}

async function probeService(
  service: ServiceCheck,
  parentSignal?: AbortSignal,
): Promise<{ name: string; status: "up" }> {
  // Combine caller cancellation with a strict 300ms per-service timeout
  const timeoutSignal = AbortSignal.timeout(300);
  const combinedSignal = parentSignal
    ? AbortSignal.any([parentSignal, timeoutSignal])
    : timeoutSignal;

  await delay(service.latencyMs, undefined, { signal: combinedSignal });

  if (service.shouldFail) {
    throw new Error(\`\${service.name} returned HTTP 503\`);
  }
  return { name: service.name, status: "up" };
}

async function runHealthFanout(parentSignal?: AbortSignal): Promise<void> {
  const targets: ServiceCheck[] = [
    { name: "auth-service", latencyMs: 80 },
    { name: "search-service", latencyMs: 600 }, // Exceeds 300ms timeout
    { name: "billing-service", latencyMs: 120, shouldFail: true },
  ];

  const settled = await Promise.allSettled(
    targets.map((target) => probeService(target, parentSignal)),
  );

  for (const [index, result] of settled.entries()) {
    const targetName = targets[index].name;
    if (result.status === "fulfilled") {
      console.log(\`[OK] \${result.value.name}: \${result.value.status}\`);
    } else {
      const reason =
        result.reason instanceof Error ? \`\${result.reason.name}: \${result.reason.message}\` : String(result.reason);
      console.warn(\`[DEGRADED] \${targetName} -> \${reason}\`);
    }
  }
}

await runHealthFanout();`,
          explanation: {
            ar: "نجمع بين إشارة المستدعي و`AbortSignal.timeout(300)` عبر `AbortSignal.any()` لضمان عدم انتظار أي خدمة لأكثر من 300 مللي ثانية، ثم نستخدم `Promise.allSettled` لعرض حالة كل خدمة دون أن يُلغي فشل واحدة منها تقارير الأخريات.",
            en: "We compose the parent signal with `AbortSignal.timeout(300)` via `AbortSignal.any()` so no single check hangs past 300ms, then use `Promise.allSettled` to aggregate every service outcome independently.",
          },
          expectedOutput: `[OK] auth-service: up
[DEGRADED] search-service -> TimeoutError: The operation was aborted due to timeout
[DEGRADED] billing-service -> Error: billing-service returned HTTP 503`,
        },
        table: {
          title: {
            ar: "مقارنة أدوات تنسيق الوعود المتوازية في Node.js",
            en: "Comparing Promise concurrency combinators in Node.js",
          },
          headers: {
            ar: ["الأداة", "متى تكتمل؟", "سلوك الفشل", "حالة الاستخدام المثلى"],
            en: ["Combinator", "Settlement trigger", "Failure behavior", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "`Promise.all`",
                "عند نجاح جميع الوعود",
                "ترفض فورًا عند أول خطأ (`Fail-Fast`)",
                "عمليات مترابطة لا يصح إكمالها عند فشل أحد أجزائها",
              ],
              cellsEn: [
                "`Promise.all`",
                "All promises fulfill",
                "Rejects immediately on first failure (fail-fast)",
                "All-or-nothing lookups where every result is mandatory",
              ],
            },
            {
              cellsAr: [
                "`Promise.allSettled`",
                "عند انتهاء كل الوعود نجاحًا أو فشلًا",
                "لا ترفض أبدًا؛ تعيد كائن حالة لكل وعد",
                "لوحات المعلومات، فحوص الصحة، والإشعارات المستقلة",
              ],
              cellsEn: [
                "`Promise.allSettled`",
                "Every promise settles",
                "Never rejects; returns `{ status, value | reason }` array",
                "Dashboards, health checks, and resilient batch fan-out",
              ],
            },
            {
              cellsAr: [
                "`Promise.race`",
                "عند حسم أسرع وعد (نجاحًا أو فشلًا)",
                "تأخذ نتيجة أو خطأ الأسرع",
                "سباق بين عملية ومؤقت مهلة (يُفضَّل `AbortSignal.timeout` الآن)",
              ],
              cellsEn: [
                "`Promise.race`",
                "First promise settles (fulfill or reject)",
                "Adopts the outcome of the fastest promise",
                "Racing fallbacks (prefer `AbortSignal.timeout` for deadlines)",
              ],
            },
            {
              cellsAr: [
                "`Promise.any`",
                "عند نجاح أول وعد واحد",
                "ترفض بـ`AggregateError` فقط إذا فشلت كلها",
                "الاستعلام من عدة مرايا/عقد نسخ احتياطية وأخذ أسرع استجابة صالحة",
              ],
              cellsEn: [
                "`Promise.any`",
                "First promise fulfills",
                "Rejects with `AggregateError` only if every input rejects",
                "Hedged reads across redundant replicas",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منع تسرب المستمعين (`Listener Leaks`) والتنظيف الحتمي للموارد",
          en: "Preventing listener memory leaks and enforcing deterministic cleanup",
        },
        paragraphs: {
          ar: [
            "يُطلق Node.js افتراضيًا تحذير `MaxListenersExceededWarning` عندما يتجاوز عدد المستمعين المسجّلين لحدث واحد على نفس `EventEmitter` عشرة مستمعين (`defaultMaxListeners = 10`). هذا التحذير ليس خطأً عشوائيًا يجب إسكاته برفع الحدّ عبر `setMaxListeners(1000)`، بل هو غالبًا مؤشر مبكر على **تسرب ذاكرة (`Memory Leak`)**: كأن تسجل مستمعًا على كائن عام طويل العمر (مثل `process` أو ناقل أحداث مشترك) داخل كل طلب HTTP دون إزالته عند انتهاء الطلب.",
            "الحل الهندسي السليم هو ربط دورة حياة كل مستمع بنطاق العملية التي أنشأته: احتفظ بمرجع الدالة المستمعة وأزلها في كتلة `finally` عبر `emitter.off(event, handler)`، أو استخدم `emitter.once()` للأحداث أحادية الوقوع، أو استفد من `addAbortListener(signal, fn)` في `node:events` التي تدعم `Symbol.dispose` مع `using` في TypeScript لإلغاء التسجيل تلقائيًا ومنع احتباس الإغلاقات (`Closures`) في الذاكرة.",
          ],
          en: [
            "Node.js emits `MaxListenersExceededWarning` by default once more than 10 listeners attach to the same event on an `EventEmitter`. Treating this warning as noise by blindly calling `setMaxListeners(1000)` hides a severe **memory leak**: attaching a new listener to a long-lived singleton (such as `process` or a shared event bus) on every incoming HTTP request without detaching it retains request closures on the heap indefinitely.",
            "The production fix is deterministic lifecycle scoping: always retain a named listener reference and remove it in a `finally` block via `emitter.off(event, listener)`, use `emitter.once()` for one-shot events, or register cancellation callbacks through `addAbortListener(signal, fn)` from `node:events` so cleanup runs reliably even when errors occur.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// leak-free-subscription.ts
import { EventEmitter, addAbortListener } from "node:events";

const globalBus = new EventEmitter();

async function handleRequest(requestId: string, signal: AbortSignal): Promise<void> {
  const onBroadcast = (message: string) => {
    console.log(\`[\${requestId}] received: \${message}\`);
  };

  globalBus.on("broadcast", onBroadcast);

  // Register cleanup tied to the request's AbortSignal
  const abortHandle = addAbortListener(signal, () => {
    globalBus.off("broadcast", onBroadcast);
  });

  try {
    globalBus.emit("broadcast", "system-sync");
    // Simulate per-request work here...
  } finally {
    // Always detach both the bus listener and the abort listener
    globalBus.off("broadcast", onBroadcast);
    abortHandle[Symbol.dispose]();
  }
}

// Simulate 25 sequential requests: listener count stays 0 after completion
for (let i = 1; i <= 25; i += 1) {
  const controller = new AbortController();
  await handleRequest(\`req-\${i}\`, controller.signal);
}

console.log("Remaining listeners on globalBus:", globalBus.listenerCount("broadcast"));`,
          explanation: {
            ar: "تُزيل كتلة `finally` كلًّا من مستمع `globalBus` ومستمع الإشارة عبر `abortHandle[Symbol.dispose]()` بعد كل طلب، فيبقى `listenerCount(\"broadcast\")` مساويًا للصفر حتى بعد آلاف الطلبات دون إطلاق أي تحذير تسرب.",
            en: "The `finally` block detaches both the bus listener and the `AbortSignal` listener via `abortHandle[Symbol.dispose]()`, keeping `listenerCount(\"broadcast\")` at zero across arbitrary request volume.",
          },
          expectedOutput: `[req-1] received: system-sync
...
[req-25] received: system-sync
Remaining listeners on globalBus: 0`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: أحداث `'error'` غير المعالَجة وغياب المهل الزمنية يفتحان باب حجب الخدمة (`DoS`)",
            en: "Security: Unhandled `'error'` events and missing timeouts enable Denial of Service (DoS)",
          },
          body: {
            ar: "في خوادم Node.js أحادية العملية، يمكن لطلب واحد مُضلِّل يُثير حدث `'error'` غير معالَج على تدفق أو `EventEmitter` أن يُسقط الخادم بأكمله ويقطع الخدمة عن جميع المستخدمين فورًا. وبالمثل، فإن ترك عمليات الإدخال/الإخراج بدون `AbortSignal.timeout()` أو ترك مستمعين متسربين يمكّن المهاجم من استنزاف الذاكرة والمنافذ عبر عدد محدود من الطلبات البطيئة (`Resource Exhaustion`). التزم دائمًا بثلاثة ضوابط: مستمع `'error'` صريح، مهلة `AbortSignal.timeout()` لكل عملية خارجية، وتنظيف حتمي في `finally`.",
            en: "Because Node.js serves many concurrent connections inside one process, a single malformed input that triggers an unhandled `'error'` event on a stream or emitter crashes the entire server for every user. Likewise, unbounded async operations without `AbortSignal.timeout()` or leaking per-request listeners allow attackers to exhaust heap memory and file descriptors with minimal traffic. Enforce three invariants everywhere: explicit `'error'` listeners, bounded `AbortSignal.timeout()` deadlines, and deterministic `finally` cleanup.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "إسكات `MaxListenersExceededWarning` برفع `setMaxListeners` بدل إصلاح التسرب",
          en: "Silencing `MaxListenersExceededWarning` with `setMaxListeners()` instead of fixing the leak",
        },
        body: {
          ar: "استدعاء `emitter.setMaxListeners(0)` أو `setMaxListeners(500)` لا يعالج المشكلة عندما ينمو عدد المستمعين مع كل طلب؛ بل يُخفي الإنذار فقط حتى تنفد الذاكرة (`OOM Crash`) في الإنتاج. افحص `emitter.listenerCount(event)` في الاختبارات وأزل كل مستمع في `finally`.",
          en: "Setting `emitter.setMaxListeners(0)` or `500` when listeners accumulate per request merely hides the alarm until the process dies with an Out-Of-Memory crash in production. Assert `emitter.listenerCount(event)` in tests and detach listeners inside `finally`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تمرير دالة مجهولة جديدة إلى `emitter.off()` بدل مرجع الدالة الأصلية",
          en: "Passing a fresh anonymous arrow function to `emitter.off()`",
        },
        body: {
          ar: "كتابة `emitter.on('data', () => log())` ثم `emitter.off('data', () => log())` لا تُزيل المستمع أبدًا لأن كل دالة سهمية تُنشئ مرجعًا مختلفًا في الذاكرة. خزّن الدالة في متغير ثابت `const onData = () => ...` ومرّره نفسه إلى `on` و`off`.",
          en: "Calling `emitter.off('data', () => log())` never removes a listener added with `emitter.on('data', () => log())` because each arrow literal creates a distinct function reference. Store the callback in a `const` variable and pass that exact reference to both `on` and `off`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء دالة انتظار حدث بمهلة وإلغاء مركّب (`waitForEventWithBudget`)",
          en: "Build a deadline-bounded, cancellable event waiter (`waitForEventWithBudget`)",
        },
        prompt: {
          ar: "اكتب دالة عامة `waitForEventWithBudget<T>(emitter, eventName, timeoutMs, callerSignal?)` تستخدم `events.once` و`AbortSignal.timeout` و`AbortSignal.any` لانتظار حدث محدد مع مهلة صارمة وإمكانية الإلغاء من المستدعي، وتعيد `null` فقط عند انتهاء المهلة (`TimeoutError`) بينما تُعيد رمي الأخطاء الحقيقية.",
          en: "Write a generic helper `waitForEventWithBudget<T>(emitter, eventName, timeoutMs, callerSignal?)` using `events.once`, `AbortSignal.timeout`, and `AbortSignal.any` that awaits an event with a strict timeout and optional caller cancellation, returning `null` only on `TimeoutError` while rethrowing real errors.",
        },
        requirements: {
          ar: [
            "التحقق من أن `timeoutMs` رقم موجب قبل بدء الانتظار.",
            "دمج `callerSignal` (إن وُجد) مع `AbortSignal.timeout(timeoutMs)` عبر `AbortSignal.any()`.",
            "استخدام `once()` من `node:events` لالتقاط أول معامل للحدث وضمان إزالة المستمعين تلقائيًا.",
            "إرجاع `null` عند `TimeoutError` فقط، وإعادة رمي أي خطأ آخر (بما في ذلك أحداث `'error'` وإلغاء المستدعي).",
          ],
          en: [
            "Validate that `timeoutMs` is a positive finite number before awaiting.",
            "Compose `callerSignal` (when provided) with `AbortSignal.timeout(timeoutMs)` using `AbortSignal.any()`.",
            "Use `once()` from `node:events` to resolve the first emitted payload argument with automatic listener cleanup.",
            "Return `null` exclusively on `TimeoutError`, rethrowing emitter `'error'` events and caller aborts.",
          ],
        },
        hint: {
          ar: "تُعيد `events.once()` مصفوفة معاملات `[payload]`، وعند انتهاء مهلة `AbortSignal.timeout()` يكون `err.name === \"TimeoutError\"` (أما الإلغاء اليدوي بـ`controller.abort()` فيحمل الاسم `\"AbortError\"`).",
          en: "`events.once()` resolves to an argument tuple `[payload]`. A `AbortSignal.timeout()` rejection has `err.name === \"TimeoutError\"`, whereas manual `controller.abort()` raises `\"AbortError\"`.",
        },
        solution: {
          language: "typescript",
          code: `import { EventEmitter, once } from "node:events";

export async function waitForEventWithBudget<T>(
  emitter: EventEmitter,
  eventName: string,
  timeoutMs: number,
  callerSignal?: AbortSignal,
): Promise<T | null> {
  if (!Number.isFinite(timeoutMs) || timeoutMs <= 0) {
    throw new RangeError("timeoutMs must be a positive finite number");
  }

  const timeoutSignal = AbortSignal.timeout(timeoutMs);
  const signal = callerSignal
    ? AbortSignal.any([callerSignal, timeoutSignal])
    : timeoutSignal;

  try {
    const [payload] = (await once(emitter, eventName, { signal })) as [T];
    return payload;
  } catch (err) {
    if (err instanceof Error && err.name === "TimeoutError") {
      return null;
    }
    throw err;
  }
}

// Quick verification
const bus = new EventEmitter();
const missed = await waitForEventWithBudget<string>(bus, "ready", 50);
console.log("Missed result:", missed);
console.log("Leftover listeners:", bus.listenerCount("ready"));`,
          explanation: {
            ar: "تحققنا من صلاحية المهلة، ودمجنا إشارة المستدعي بالمهلة عبر `AbortSignal.any`، وميّزنا بين `TimeoutError` (إرجاع `null`) وبين بقية الأخطاء مع التأكد أن `once` يترك صفر مستمعين بعد الانتهاء.",
            en: "We validate `timeoutMs`, combine caller and deadline signals via `AbortSignal.any`, distinguish `TimeoutError` from caller aborts or emitter errors, and rely on `once()` to leave zero dangling listeners.",
          },
        },
      },
      {
        title: {
          ar: "تجميع بيانات متوازي مرن بـ`Promise.allSettled` مع مهلة إجمالية",
          en: "Build a fault-tolerant parallel aggregator with `Promise.allSettled` and a shared budget",
        },
        prompt: {
          ar: "لديك دالة `fetchMetrics(sources, budgetMs)` تستدعي عدة دوال غير متزامنة `(signal: AbortSignal) => Promise<number>` بالتوازي. اكتبها بحيث تشترك كل المهام في مهلة `budgetMs` واحدة، وتعيد كائنًا يحتوي على `succeeded` (النتائج الناجحة) و`failed` (أسماء المصادر وأسباب الفشل) دون إسقاط العملية عند فشل مصدر واحد.",
          en: "Implement `fetchMetrics(sources, budgetMs)` that runs an array of `{ id: string; load: (signal: AbortSignal) => Promise<number> }` tasks concurrently under a shared `budgetMs` deadline and returns `{ succeeded, failed }` without failing the whole batch when one source errors or times out.",
        },
        requirements: {
          ar: [
            "إنشاء إشارة مهلة مشتركة عبر `AbortSignal.timeout(budgetMs)` وتمريرها لكل دالة `load(signal)`.",
            "استخدام `Promise.allSettled` لجمع كافة النتائج الناجحة والفاشلة مع الاحتفاظ بمعرّف كل مصدر `id`.",
            "توحيد رسالة الخطأ بأمان دون افتراض أن `reason` هو دائمًا كائن `Error`.",
          ],
          en: [
            "Create a shared `AbortSignal.timeout(budgetMs)` and pass it into every `load(signal)` call.",
            "Use `Promise.allSettled` to partition results into `succeeded` and `failed` arrays preserving each source `id`.",
            "Normalize rejection reasons safely even if a thrown value is not an `Error` instance.",
          ],
        },
        hint: {
          ar: "اربط النتيجة بـ`sources[index].id` أثناء المرور على مصفوفة `Promise.allSettled` لأن الترتيب محفوظ دائمًا.",
          en: "`Promise.allSettled` preserves input array order, so `sources[index].id` always matches `results[index]`.",
        },
        solution: {
          language: "typescript",
          code: `export interface MetricSource {
  id: string;
  load: (signal: AbortSignal) => Promise<number>;
}

export interface MetricsReport {
  succeeded: Array<{ id: string; value: number }>;
  failed: Array<{ id: string; reason: string }>;
}

export async function fetchMetrics(
  sources: readonly MetricSource[],
  budgetMs: number,
): Promise<MetricsReport> {
  const signal = AbortSignal.timeout(budgetMs);
  const settled = await Promise.allSettled(
    sources.map((source) => source.load(signal)),
  );

  const succeeded: MetricsReport["succeeded"] = [];
  const failed: MetricsReport["failed"] = [];

  for (const [index, outcome] of settled.entries()) {
    const { id } = sources[index];
    if (outcome.status === "fulfilled") {
      succeeded.push({ id, value: outcome.value });
    } else {
      const reason =
        outcome.reason instanceof Error
          ? \`\${outcome.reason.name}: \${outcome.reason.message}\`
          : String(outcome.reason);
      failed.push({ id, reason });
    }
  }

  return { succeeded, failed };
}`,
          explanation: {
            ar: "تشترك كل المصادر في `AbortSignal.timeout(budgetMs)`، وتصنّف `Promise.allSettled` كل نتيجة بوضوح إلى `succeeded` أو `failed` مع تحويل أي سبب رفض إلى نص آمن.",
            en: "All sources share one `AbortSignal.timeout(budgetMs)` budget, and `Promise.allSettled` partitions fulfilled and rejected outcomes cleanly with safe error normalization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أضف دائمًا مستمع `'error'` لأي `EventEmitter`، وفعّل `{ captureRejections: true }` عند وجود مستمعين من نوع `async` لتفادي انهيار العملية.",
      "استخدم `events.once` و`events.on` من `node:events` لتحويل الأحداث إلى وعود ومكررات غير متزامنة مع تنظيف تلقائي للمستمعين.",
      "احمِ كل عملية غير متزامنة خارجية بـ`AbortSignal.timeout()` وادمجها مع إشارة المستدعي عبر `AbortSignal.any()` لمنع استنزاف الموارد.",
      "اختر `Promise.allSettled` للتدهور الرشيق عند فشل مصادر غير حرجة، واحتفظ بـ`Promise.all` للعمليات التي تتطلب نجاح الكل.",
      "عالج تحذير `MaxListenersExceededWarning` بإزالة المستمعين في `finally` أو عبر `AbortSignal`، لا برفع الحد الأقصى عشوائيًا.",
    ],
    takeawaysEn: [
      "Always attach an `'error'` listener to every `EventEmitter` and enable `{ captureRejections: true }` when registering `async` listeners.",
      "Prefer `events.once()` and `events.on()` over manual `new Promise` wrappers so listener cleanup is automatic on resolve, error, or abort.",
      "Bound every external async call with `AbortSignal.timeout()` and compose caller cancellation via `AbortSignal.any()` to prevent hung resources.",
      "Use `Promise.allSettled` for partial-failure resilience and reserve `Promise.all` for strict all-or-nothing operations.",
      "Resolve `MaxListenersExceededWarning` by detaching listeners deterministically in `finally`—never by masking leaks with `setMaxListeners()`.",
    ],
    glossary: [
      {
        term: "EventEmitter",
        definition: {
          ar: "الفئة الأساسية في `node:events` لتطبيق نمط النشر والاشتراك داخل Node.js عبر تسجيل المستمعين بـ`on`/`once` وإطلاق الأحداث بـ`emit`.",
          en: "The core pub/sub class in `node:events` that registers listeners via `on`/`once` and invokes them synchronously via `emit`.",
        },
      },
      {
        term: "AbortController / AbortSignal",
        definition: {
          ar: "آلية الإلغاء التعاونية القياسية التي تسمح بإرسال إشارة إيقاف أو انتهاء مهلة إلى `fetch` والمؤقتات و`events.once` وغيرها من واجهات Node.js.",
          en: "The standard cooperative cancellation mechanism that propagates abort and timeout signals across `fetch`, timers, `events.once`, and other Node.js APIs.",
        },
      },
      {
        term: "captureRejections",
        definition: {
          ar: "خيار في مُنشئ `EventEmitter` يوجّه الوعود المرفوضة داخل المستمعين من نوع `async` تلقائيًا إلى حدث `'error'` بدل تحولها إلى رفض غير معالَج.",
          en: "An `EventEmitter` constructor option that routes rejected promises returned by `async` listeners directly to the `'error'` event.",
        },
      },
      {
        term: "MaxListenersExceededWarning",
        definition: {
          ar: "تحذير يطلقه Node.js عند تجاوز عدد المستمعين لحدث واحد الحدَّ الافتراضي (10)، ويشير غالبًا إلى تسرب مستمعين غير مُزالين.",
          en: "A Node.js runtime warning emitted when more than 10 listeners attach to one event, typically signaling an uncleaned listener memory leak.",
        },
      },
      {
        term: "Promise.allSettled",
        definition: {
          ar: "مُنسّق وعود ينتظر اكتمال جميع الوعود المتوازية ويعيد مصفوفة تصف نجاح أو فشل كل وعد على حدة دون الإيقاف المبكر.",
          en: "A Promise combinator that waits for every input promise to settle and returns an array of `{ status, value | reason }` descriptors.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// complete-events-abort-demo.mjs (Node.js 22 LTS ESM)
import { EventEmitter, once } from "node:events";
import { setTimeout as delay } from "node:timers/promises";

class TaskCoordinator extends EventEmitter {
  constructor() {
    super({ captureRejections: true });
  }
}

const coordinator = new TaskCoordinator();
coordinator.on("error", (err) => {
  console.error("[Coordinator error]", err.message);
});

async function runTask(name, ms, signal) {
  await delay(ms, undefined, { signal });
  if (name === "analytics") {
    throw new Error("Analytics warehouse unavailable");
  }
  return { name, ok: true };
}

// Emit startup signal after 40ms
setTimeout(() => coordinator.emit("bootstrapped", { pid: process.pid }), 40);

// 1) Await one-off lifecycle event with a 500ms budget
const [boot] = await once(coordinator, "bootstrapped", {
  signal: AbortSignal.timeout(500),
});
console.log("Coordinator ready on PID:", boot.pid);

// 2) Parallel fan-out with a shared 250ms deadline and graceful degradation
const controller = new AbortController();
const sharedSignal = AbortSignal.any([
  controller.signal,
  AbortSignal.timeout(250),
]);

const tasks = [
  { name: "profile", ms: 60 },
  { name: "analytics", ms: 90 },
  { name: "recommendations", ms: 500 },
];

const results = await Promise.allSettled(
  tasks.map((t) => runTask(t.name, t.ms, sharedSignal)),
);

for (const [i, res] of results.entries()) {
  if (res.status === "fulfilled") {
    console.log(\`[OK] \${tasks[i].name}\`);
  } else {
    console.warn(\`[FALLBACK] \${tasks[i].name} -> \${res.reason.name}: \${res.reason.message}\`);
  }
}`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث في Node.js إذا استدعيت `emitter.emit('error', new Error('boom'))` ولم يكن هناك أي مستمع مسجّل لحدث `'error'`؟",
        questionEn:
          "What happens in Node.js if `emitter.emit('error', new Error('boom'))` runs with no `'error'` listener attached?",
        optionsAr: [
          "يتجاهل Node.js الحدث بصمت مثل أي حدث عادي آخر.",
          "يُرمى الخطأ كاستثناء غير ملتقط ويُنهي عملية Node.js برمز خروج غير صفري.",
          "يُخزَّن الخطأ في طابور مؤقت حتى يُسجَّل مستمع لاحقًا.",
          "يُطبع تحذير فقط وتستمر العملية في العمل بشكل طبيعي.",
        ],
        optionsEn: [
          "Node.js silently ignores the event just like any other event name.",
          "Node.js throws an uncaught exception and crashes the process with a non-zero exit code.",
          "Node.js queues the error until a listener is attached later.",
          "Node.js logs a warning and continues serving traffic normally.",
        ],
        answer: 1,
        explanationAr:
          "حدث `'error'` له معاملة خاصة في `EventEmitter`: غياب أي مستمع له يحوّله فورًا إلى استثناء غير ملتقط يُسقط العملية.",
        explanationEn:
          "`'error'` is a special event in `EventEmitter`: emitting it with zero registered listeners throws an uncaught exception that terminates the Node.js process.",
      },
      {
        questionAr:
          "ما الفائدة الأساسية من تمرير `{ signal: AbortSignal.any([reqSignal, AbortSignal.timeout(3000)]) }` إلى `events.once` أو `fetch`؟",
        questionEn:
          "What is the primary advantage of passing `{ signal: AbortSignal.any([reqSignal, AbortSignal.timeout(3000)]) }` to `events.once` or `fetch`?",
        optionsAr: [
          "تسريع تنفيذ الدالة بمقدار الضعف عبر تشغيلها في خيطَين متوازيَين.",
          "إلغاء العملية فورًا إذا ألغى المستدعي الطلب أو إذا تجاوزت المهلة 3 ثوانٍ أيهما يحدث أولًا، مع تنظيف المستمعين.",
          "منع `fetch` من إعادة أخطاء الشبكة وتحويلها تلقائيًا إلى `200 OK`.",
          "تمديد المهلة تلقائيًا كلما فشل الاتصال الخارجي.",
        ],
        optionsEn: [
          "Running the operation on two worker threads to double throughput.",
          "Aborting immediately if either the caller cancels or the 3-second deadline expires—whichever comes first—while cleaning up listeners.",
          "Suppressing network errors and converting them into `200 OK` responses.",
          "Automatically retrying failed network calls with exponential backoff.",
        ],
        answer: 1,
        explanationAr:
          "تدمج `AbortSignal.any()` عدة إشارات في إشارة واحدة تُفعَّل عند انطلاق أول إشارة منها، مما يحمي الخادم من الطلبات المعلّقة ومن مواصلة العمل لعميل قطع اتصاله.",
        explanationEn:
          "`AbortSignal.any()` aborts as soon as any input signal aborts, combining client disconnect propagation with a hard server timeout and automatic cleanup.",
      },
      {
        questionAr:
          "متى يكون `Promise.allSettled` أفضل من `Promise.all` عند تنفيذ عدة طلبات خلفية متوازية؟",
        questionEn:
          "When is `Promise.allSettled` preferable to `Promise.all` for concurrent backend calls?",
        optionsAr: [
          "عندما يجب أن تنجح كل الطلبات معًا وإلا يجب رفض الاستجابة فورًا.",
          "عندما تريد تنفيذ الطلبات بالتتابع واحدًا تلو الآخر.",
          "عندما تريد تجميع نتائج المصادر الناجحة وتطبيق تدهور رشيق للمصادر الفاشلة دون إسقاط الطلب بأكمله.",
          "عندما تحتاج إلى نتيجة أسرع مصدر واحد فقط وتجاهل الباقي.",
        ],
        optionsEn: [
          "When every single request is mandatory and the entire batch must fail fast.",
          "When requests must execute sequentially one after another.",
          "When you want to use fulfilled results and degrade gracefully on partial failures without aborting the entire response.",
          "When you only need the single fastest fulfilled response.",
        ],
        answer: 2,
        explanationAr:
          "`Promise.allSettled` لا يرفض عند أول فشل بل يعيد حالة كل مهمة (`fulfilled` أو `rejected`)، ما يجعله مثاليًا للتدهور الرشيق في فحوص الصحة ولوحات البيانات.",
        explanationEn:
          "`Promise.allSettled` never short-circuits on a single rejection and reports every task's status individually, making it ideal for graceful degradation.",
      },
      {
        questionAr:
          "ظهر في سجلات الإنتاج التحذير `MaxListenersExceededWarning` على ناقل أحداث مشترك بعد تشغيل الخادم لساعة. ما الإجراء الهندسي الصحيح؟",
        questionEn:
          "Your production logs show `MaxListenersExceededWarning` on a shared event bus after an hour of traffic. What is the correct engineering fix?",
        optionsAr: [
          "استدعاء `bus.setMaxListeners(0)` لإخفاء التحذير نهائيًا.",
          "إعادة تشغيل الخادم كل 30 دقيقة بواسطة cron.",
          "تتبع موضع تسجيل المستمعين لكل طلب وإزالتهم حتميًا في `finally` عبر `bus.off()` أو ربطهم بـ`AbortSignal`.",
          "استبدال `bus.on()` بـ`bus.prependListener()`.",
        ],
        optionsEn: [
          "Call `bus.setMaxListeners(0)` to silence the warning permanently.",
          "Restart the Node.js server every 30 minutes via cron.",
          "Locate where per-request listeners are attached and detach them deterministically in `finally` via `bus.off()` or an `AbortSignal`.",
          "Replace `bus.on()` with `bus.prependListener()`.",
        ],
        answer: 2,
        explanationAr:
          "ارتفاع عدد المستمعين مع الوقت يشير إلى تسرب مستمعين وذاكرة؛ والحل هو إزالة كل مستمع عند انتهاء الطلب لا إخفاء التحذير.",
        explanationEn:
          "Growing listener counts over time indicate a memory leak; listeners attached per request must be detached in `finally` or tied to a request `AbortSignal`.",
      },
    ],
  },
  {
    slug: "nodejs-http-server-routing",
    titleAr: "بناء خوادم HTTP الأساسية بـnode:http والتوجيه الآمن",
    titleEn: "Building HTTP servers with node:http and safe request handling",
    summaryAr:
      "فهم الطبقة الجوهرية لخوادم الويب في Node.js 22 عبر `node:http` دون أطر خارجية: تشريح `IncomingMessage` و`ServerResponse`، تحليل المسارات والاستعلامات بأمان عبر واجهة WHATWG `URL`، قراءة جسم JSON كتيار (`Stream`) مع حدّ أقصى صارم للبايتات (`413 Payload Too Large`)، تحصين الخادم ضد هجمات Slowloris بـ`headersTimeout` و`requestTimeout`، وإرجاع استجابات أخطاء JSON مهيكلة لا تُسرّب أبدًا مكدّس الاستدعاءات (`Stack Trace`).",
    summaryEn:
      "Mastering Node.js 22's foundational `node:http` server layer without frameworks: dissecting `IncomingMessage` and `ServerResponse`, safe path and query parsing via WHATWG `URL`, streaming JSON body parsing with a strict max-byte cap (`413 Payload Too Large`), defending against Slowloris attacks via `headersTimeout` and `requestTimeout`, and returning structured JSON errors that never leak stack traces.",
    duration: "110 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/http.html",
    prerequisitesAr: [
      "معرفة أساسيات بروتوكول HTTP: الطرق (`GET`/`POST`/`PATCH`/`DELETE`)، الترويسات، ورموز الحالة.",
      "فهم التدفقات القابلة للقراءة (`Readable Streams`) والـ`Buffer` في Node.js.",
      "إلمام بـ`EventEmitter` ومعالجة الأخطاء غير المتزامنة في TypeScript.",
    ],
    prerequisitesEn: [
      "Core HTTP fundamentals: methods (`GET`/`POST`/`PATCH`/`DELETE`), headers, and status codes.",
      "Understanding of Node.js `Readable` streams and `Buffer` byte handling.",
      "Familiarity with `EventEmitter` and async error handling in TypeScript.",
    ],
    objectivesAr: [
      "إنشاء خادم HTTP نظيف بـ`http.createServer` وفهم العلاقة بين `IncomingMessage` (تيار قابل للقراءة) و`ServerResponse` (تيار قابل للكتابة).",
      "تحليل مسار الطلب ومعاملات الاستعلام بأمان عبر `new URL(req.url, ...)` وبناء موجّه مسارات (`Router`) يفحص طريقة HTTP ويُرجع `404` و`405` بدقة.",
      "كتابة قارئ جسم JSON تدفّقي يتحقق من `Content-Type` ويفرض حدًا أقصى صارمًا لحجم البايتات مع إرجاع `413` أو `400` عند المخالفة.",
      "ضبط مهل الحماية في الخادم (`headersTimeout` و`requestTimeout` و`keepAliveTimeout`) لصدّ هجمات Slowloris وإغلاق الاتصالات البطيئة.",
      "تصميم طبقة استجابات أخطاء JSON موحّدة تُسجّل التفاصيل داخليًا بـ`requestId` ولا تُسرّب أبدًا `err.stack` أو تفاصيل داخلية إلى العميل.",
    ],
    objectivesEn: [
      "Build a clean HTTP server with `http.createServer` and understand `IncomingMessage` (`Readable`) and `ServerResponse` (`Writable`) lifecycles.",
      "Parse request paths and query strings safely with WHATWG `URL` and implement method-aware routing returning accurate `404` and `405` responses.",
      "Implement a streaming JSON body reader that enforces `Content-Type` checks and a strict byte limit (`413 Payload Too Large` / `400 Bad Request`).",
      "Configure server timeout defenses (`headersTimeout`, `requestTimeout`, `keepAliveTimeout`) to mitigate Slowloris and resource-starvation attacks.",
      "Design structured JSON error responses carrying a correlation `requestId` while keeping stack traces and internal errors strictly in server logs.",
    ],
    explanationAr: [
      "قبل استخدام أي إطار ويب عالي المستوى، يمنحك فهم الوحدة المدمجة **`node:http`** رؤيةً واضحة لما يحدث فعليًا على الشبكة في Node.js. كل طلب وارد يمرّ عبر دالة المعالج كزوج من الكائنات: **`req` (`IncomingMessage`)** وهو تيار قابل للقراءة (`Readable Stream`) يحمل طريقة الطلب (`method`) ومساره (`url`) وترويساته (`headers` بأحرف صغيرة دائمًا) ومقاطع جسم الطلب (`chunks`)، و**`res` (`ServerResponse`)** وهو تيار قابل للكتابة (`Writable Stream`) تكتب عبره رمز الحالة والترويسات ثم الجسم عبر `res.writeHead()` و`res.end()`.",
      "لا تقتصر مسؤولية التوجيه (`Routing`) على مطابقة نص `req.url`؛ لأن `req.url` قد يحتوي معاملات استعلام (`?page=2&limit=10`) أو أحرفًا مُرمَّزة (`%2F`) أو حتى يكون غير معرّف. لذا نستخدم واجهة **WHATWG `URL`** القياسية مع أصل ثابت محلي (`new URL(req.url ?? \"/\", \"http://localhost\")`) لاستخراج `pathname` و`searchParams` بأمان دون الاعتماد الأعمى على ترويسة `Host` التي يتحكم فيها المهاجم، ثم نفحص كلًّا من المسار وطريقة HTTP لنُميّز بين مسار غير موجود (`404 Not Found`) وطريقة غير مسموح بها على مسار موجود (`405 Method Not Allowed` مع ترويسة `Allow`).",
      "وعند استقبال جسم الطلب في طلبات `POST` أو `PUT` أو `PATCH`، يخطئ المبتدئون بتجميع كل المقاطع بلا سقف حجم (`chunks.push(chunk)` حتى ينتهي التيار)، ما يتيح لأي عميل إرسال 500 ميغابايت من البيانات وإسقاط الخادم بنفاد الذاكرة (`OOM`). الطريقة الإنتاجية هي قراءة `req` عبر حلقة `for await (const chunk of req)` مع عدّاد بايتات تراكمي (`totalBytes += chunk.byteLength`)؛ فما إن يتجاوز الحد المسموح (مثل 64 كيلوبايت لمسار JSON) حتى نوقف القراءة فورًا ونُرجع `413 Payload Too Large`.",
      "أخيرًا، يتطلب تشغيل خادم `node:http` في الإنتاج تحصينًا على مستويين: **مستوى مهل الاتصال** بضبط `server.headersTimeout` و`server.requestTimeout` و`server.keepAliveTimeout` لإحباط هجمات الاتصالات البطيئة (`Slowloris`)، و**مستوى معالجة الأخطاء** بتوحيد الاستجابات في صيغة JSON مهيكلة تحمل رمز خطأ واضحًا ومعرّف تتبّع (`requestId`)، مع تسجيل `err.stack` داخل سجلات الخادم فقط وعدم إرساله مطلقًا في استجابة HTTP كي لا نكشف بنية الملفات أو إصدارات المكتبات للمهاجمين.",
    ],
    explanationEn: [
      "Understanding Node.js's built-in **`node:http`** module demystifies every web framework built on top of it. Each incoming HTTP request invokes your handler with two stream-backed objects: **`req` (`IncomingMessage`)**, a `Readable` stream exposing `method`, `url`, lowercased `headers`, and body chunks; and **`res` (`ServerResponse`)**, a `Writable` stream where you commit status codes, response headers, and body bytes via `res.writeHead()` and `res.end()`.",
      "Safe routing never matches `req.url` with naive string checks because `req.url` mixes path segments with query strings and percent-encoding. Parsing with the standard WHATWG **`URL`** constructor against a fixed dummy origin (`new URL(req.url ?? \"/\", \"http://localhost\")`) isolates `pathname` and `searchParams` without trusting the attacker-controlled `Host` header. Proper routers also distinguish missing routes (`404 Not Found`) from unsupported verbs on valid routes (`405 Method Not Allowed` paired with an `Allow` header).",
      "For `POST`, `PUT`, and `PATCH` payloads, buffering incoming request chunks without a byte ceiling is an immediate Out-Of-Memory vulnerability. A production-grade reader iterates `for await (const chunk of req)` while tracking `totalBytes += chunk.byteLength`, aborting immediately with `413 Payload Too Large` the moment the cap (e.g., 64 KiB) is crossed, verifying `Content-Type: application/json`, and returning `400 Bad Request` on malformed JSON.",
      "Finally, production `node:http` servers enforce two non-negotiable security controls: **connection timeouts** (`headersTimeout`, `requestTimeout`, `keepAliveTimeout`) to defeat Slowloris attacks that trickle bytes to hold sockets open, and **structured JSON error handling** that attaches a server-generated `requestId` for log correlation while strictly keeping `err.stack`, SQL messages, and filesystem paths out of client responses.",
    ],
    sections: [
      {
        title: {
          ar: "تشريح `IncomingMessage` و`ServerResponse` وتحليل `URL` والتوجيه",
          en: "`IncomingMessage`, `ServerResponse`, safe `URL` parsing, and method-aware routing",
        },
        paragraphs: {
          ar: [
            "يُطبّع Node.js جميع أسماء الترويسات الواردة في `req.headers` إلى أحرف إنجليزية صغيرة (`content-type` و`authorization`)، ولذلك يمكنك فحصها بثبات دون القلق من حالة الأحرف. وعند تحليل `req.url`، تجنّب تمرير `http://${req.headers.host}` كأصل مباشر لـ`new URL()` ما لم تتحقق من `Host` ضد قائمة سماح (`Allowlist`)؛ لأن استخدام أصل ثابت مثل `\"http://internal.local\"` يغنيك تمامًا عن ثغرات حقن ترويسة `Host` عند استخراج `pathname` و`searchParams`.",
            "احرص دائمًا على إرسال ترويسة `Content-Type: application/json; charset=utf-8` وحساب `Content-Length` بدقة بالبايتات عبر `Buffer.byteLength(body)` (وليس `body.length` لأن الحروف العربية تأخذ أكثر من بايت في UTF-8)، كما يجب تعيين ترويسات أمان أساسية مثل `X-Content-Type-Options: nosniff`.",
          ],
          en: [
            "Node.js automatically lowercases all keys in `req.headers` (e.g., `content-type`), ensuring predictable lookups. When constructing `new URL(req.url ?? \"/\", \"http://internal.local\")`, using a constant internal base origin avoids `Host`-header injection bugs while cleanly separating `pathname` and `searchParams`.",
            "Always serialize JSON responses with `Content-Type: application/json; charset=utf-8`, compute `Content-Length` in UTF-8 bytes via `Buffer.byteLength(payload)` (never `.length`, which miscounts multi-byte Arabic characters), and attach baseline security headers such as `X-Content-Type-Options: nosniff`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// http-router-core.ts (Node.js 22 LTS + TypeScript)
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";

export function sendJson(
  res: ServerResponse,
  statusCode: number,
  payload: unknown,
  extraHeaders: Record<string, string> = {},
): void {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": String(Buffer.byteLength(body)),
    "X-Content-Type-Options": "nosniff",
    "Cache-Control": "no-store",
    ...extraHeaders,
  });
  res.end(body);
}

const courses = [
  { slug: "nodejs-core", title: "Node.js 22 Core" },
  { slug: "typescript-strict", title: "Strict TypeScript" },
];

export const server = createServer((req: IncomingMessage, res: ServerResponse) => {
  const requestId = randomUUID();
  const url = new URL(req.url ?? "/", "http://internal.local");
  const method = req.method ?? "GET";

  if (url.pathname === "/health") {
    if (method !== "GET") {
      sendJson(res, 405, { error: "METHOD_NOT_ALLOWED", requestId }, { Allow: "GET" });
      return;
    }
    sendJson(res, 200, { status: "ok", requestId });
    return;
  }

  if (url.pathname === "/api/courses") {
    if (method !== "GET") {
      sendJson(res, 405, { error: "METHOD_NOT_ALLOWED", requestId }, { Allow: "GET" });
      return;
    }
    const query = url.searchParams.get("q")?.trim().toLowerCase() ?? "";
    const filtered = query
      ? courses.filter((c) => c.title.toLowerCase().includes(query))
      : courses;
    sendJson(res, 200, { items: filtered, count: filtered.length, requestId });
    return;
  }

  sendJson(res, 404, { error: "NOT_FOUND", message: "Route not found", requestId });
});`,
          explanation: {
            ar: "نستخدم `Buffer.byteLength(body)` لحساب `Content-Length` بدقة حتى مع النصوص العربية، ونحلل المسار عبر أصل ثابت `http://internal.local`، ونميز بدقة بين `405` مع ترويسة `Allow` وبين `404`.",
            en: "We compute UTF-8 `Content-Length` via `Buffer.byteLength(body)`, parse `req.url` against a fixed internal origin, and return spec-compliant `405` (with `Allow`) vs `404` JSON responses.",
          },
          expectedOutput: `GET /health -> 200 OK {"status":"ok","requestId":"..."}
POST /health -> 405 Method Not Allowed (Allow: GET)
GET /api/courses?q=node -> 200 OK {"items":[{"slug":"nodejs-core","title":"Node.js 22 Core"}],"count":1,"requestId":"..."}`,
        },
      },
      {
        title: {
          ar: "قارئ جسم JSON تدفّقي بحدّ أقصى صارم للبايتات (`413 Payload Too Large`)",
          en: "Streaming JSON body reader with strict max-byte enforcement",
        },
        paragraphs: {
          ar: [
            "لا يقرأ `node:http` جسم الطلب تلقائيًا في الذاكرة — وهذه ميزة أمنية وأدائية مهمة تمنحك السيطرة الكاملة. قبل البدء بقراءة أي بايت من `req`، افحص أولًا ترويسة `content-type` للتأكد من أنها `application/json` (أو رفضها بـ`415 Unsupported Media Type`)، وافحص `content-length` كرفض مبكر سريع إذا تجاوزت السقف المعلن.",
            "ومع ذلك، لا يجوز الاعتماد على `content-length` وحدها لأن العميل قد يرسل جسمًا بترميز مجزّأ (`Transfer-Encoding: chunked`) دون ترويسة `content-length` أو بقيمة مضلِّلة. لذلك نحسب الحجم الفعلي لكل مقطع وارد عبر `chunk.byteLength` داخل `for await (const chunk of req)`، وما إن يتجاوز الحدّ (مثل `16 * 1024` بايت) حتى نرفض الطلب بخطأ `HttpError(413)` ونستدعي `req.resume()` أو نُغلق الاتصال بأمان لمنع تسرب الموارد.",
          ],
          en: [
            "`node:http` intentionally leaves request body buffering to your application so you control memory bounds. Before consuming stream bytes, verify `content-type` includes `application/json` (otherwise return `415 Unsupported Media Type`) and fast-reject obviously oversized `content-length` headers.",
            "Never trust `content-length` alone: attackers can omit it via `Transfer-Encoding: chunked` or lie about body size. Always accumulate actual bytes (`totalBytes += chunk.byteLength`) inside `for await (const chunk of req)`, aborting immediately with a `413 Payload Too Large` error once `maxBytes` is exceeded, then parse with `JSON.parse` wrapped in a `400 Bad Request` boundary.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// json-body-reader.ts
import type { IncomingMessage } from "node:http";

export class HttpError extends Error {
  constructor(
    public readonly statusCode: number,
    public readonly code: string,
    public readonly publicMessage: string,
  ) {
    super(publicMessage);
    this.name = "HttpError";
  }
}

export async function readJsonBody<T = unknown>(
  req: IncomingMessage,
  maxBytes = 16 * 1024, // 16 KiB default limit
): Promise<T> {
  const contentType = req.headers["content-type"] ?? "";
  if (!contentType.toLowerCase().startsWith("application/json")) {
    throw new HttpError(
      415,
      "UNSUPPORTED_MEDIA_TYPE",
      "Content-Type must be application/json",
    );
  }

  const declaredLength = Number(req.headers["content-length"]);
  if (Number.isFinite(declaredLength) && declaredLength > maxBytes) {
    throw new HttpError(
      413,
      "PAYLOAD_TOO_LARGE",
      \`Request body exceeds \${maxBytes} bytes limit\`,
    );
  }

  const chunks: Buffer[] = [];
  let totalBytes = 0;

  for await (const rawChunk of req) {
    const chunk = Buffer.isBuffer(rawChunk) ? rawChunk : Buffer.from(rawChunk);
    totalBytes += chunk.byteLength;

    if (totalBytes > maxBytes) {
      // Stop buffering immediately and drain/destroy to protect memory
      req.destroy();
      throw new HttpError(
        413,
        "PAYLOAD_TOO_LARGE",
        \`Request body exceeds \${maxBytes} bytes limit\`,
      );
    }
    chunks.push(chunk);
  }

  if (totalBytes === 0) {
    throw new HttpError(400, "EMPTY_BODY", "Request body must not be empty");
  }

  try {
    const text = Buffer.concat(chunks, totalBytes).toString("utf8");
    return JSON.parse(text) as T;
  } catch {
    throw new HttpError(400, "INVALID_JSON", "Request body contains malformed JSON");
  }
}`,
          explanation: {
            ar: "نجمع بين الرفض المبكر لترويسات `content-type` و`content-length` وبين عدّ البايتات الفعلي أثناء التدفق، وعند تجاوز الحدّ نُدمّر تيار الطلب فورًا بـ`req.destroy()` ونرمي `HttpError(413)`، بينما يُحوَّل فشل `JSON.parse` إلى `400 INVALID_JSON` نظيف.",
            en: "We validate `content-type` and `content-length` upfront, enforce the actual byte cap during streaming (destroying the request stream on overflow), and map empty or invalid JSON cleanly to `400`.",
          },
          expectedOutput: `POST /api/enroll (Content-Type: text/plain) -> 415 UNSUPPORTED_MEDIA_TYPE
POST /api/enroll (32 KiB body, max 16 KiB) -> 413 PAYLOAD_TOO_LARGE
POST /api/enroll ("{bad json") -> 400 INVALID_JSON
POST /api/enroll ('{"courseSlug":"nodejs-core"}') -> parsed object`,
        },
      },
      {
        title: {
          ar: "تحصين الخادم ضد هجمات Slowloris بمهل `headersTimeout` و`requestTimeout`",
          en: "Slowloris defense with `headersTimeout`, `requestTimeout`, and `keepAliveTimeout`",
        },
        paragraphs: {
          ar: [
            "تستهدف هجمة **Slowloris** (واتصالات HTTP البطيئة) استنزاف اتصالات الخادم وموارده بفتح مئات أو آلاف المقابس وإرسال الترويسات أو جسم الطلب ببطء شديد (بايت واحد كل بضع ثوانٍ) كي يظل الخادم منتظرًا اكتمال الطلب دون أن يغلق الاتصال. ولتصدي Node.js 22 لهذه الهجمات بفعالية، يجب ضبط أربع خصائص مهلة صراحةً على كائن `http.Server` بما يتلاءم مع طبقة الموازن العكسي (`Reverse Proxy` مثل Nginx أو Cloudflare).",
            "تتحكم `headersTimeout` بأقصى زمن مسموح به لاستلام ترويسات HTTP كاملةً (مثل 10 ثوانٍ)، وتتحكم `requestTimeout` بالمهلة الكلية لاستلام الطلب كاملًا بما فيه الجسم (مثل 30 ثانية)، وتتحكم `keepAliveTimeout` بمدة بقاء اتصال Keep-Alive الخامل مفتوحًا (ويجب أن تكون أطول قليلًا من مهلة الخمول في الموازن العكسي لمنع أخطاء `502 Bad Gateway`)، بينما تحدّ `maxHeadersCount` من إغراق الترويسات.",
          ],
          en: [
            "**Slowloris** and slow-body attacks starve a server by opening hundreds or thousands of TCP sockets and trickling headers or body bytes at one byte every few seconds so connections never complete. Node.js 22 exposes explicit timeout controls on `http.Server` that should always be configured deliberately alongside your reverse proxy.",
            "`headersTimeout` caps the time allowed to finish receiving all HTTP headers (e.g., 10s), `requestTimeout` bounds the entire incoming request including body transfer (e.g., 30s), `keepAliveTimeout` governs idle HTTP/1.1 persistent connections (typically slightly higher than an upstream load balancer's idle timeout to avoid `502` race conditions), and `maxHeadersCount` caps header-flood abuse.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// hardened-http-server.ts
import { createServer } from "node:http";

const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ ok: true }));
});

// Explicit Slowloris & connection-exhaustion defenses (Node.js 22)
server.keepAliveTimeout = 5_000;   // 5s idle keep-alive window
server.headersTimeout = 10_000;    // Must be > keepAliveTimeout; caps slow headers
server.requestTimeout = 30_000;    // Hard ceiling for full request + body
server.maxHeadersCount = 64;       // Prevent excessive header flooding
server.maxRequestsPerSocket = 100; // Rotate long-lived sockets periodically

// Handle malformed raw HTTP packets gracefully instead of leaking socket errors
server.on("clientError", (err, socket) => {
  if (!socket.writable) return;
  const code = (err as NodeJS.ErrnoException).code;
  const statusLine =
    code === "HPE_HEADER_OVERFLOW"
      ? "HTTP/1.1 431 Request Header Fields Too Large"
      : "HTTP/1.1 400 Bad Request";
  socket.end(\`\${statusLine}\\r\\nConnection: close\\r\\n\\r\\n\`);
});

server.listen(3000, "127.0.0.1", () => {
  console.log("Hardened HTTP server listening on http://127.0.0.1:3000");
});`,
          explanation: {
            ar: "نضبط `headersTimeout` أكبر من `keepAliveTimeout` وفق توصية توثيق Node.js 22، ونفرض `requestTimeout` و`maxHeadersCount`، ونعالج حدث `'clientError'` بإغلاق المقبس برمز `400` أو `431` نظيف عند وصول حزم HTTP تالفة.",
            en: "Following Node.js 22 guidance, `headersTimeout` is set higher than `keepAliveTimeout`, `requestTimeout` caps total upload time, and `'clientError'` terminates malformed raw HTTP traffic cleanly with `400` or `431`.",
          },
          expectedOutput: `Hardened HTTP server listening on http://127.0.0.1:3000
(Slowloris client stalling headers > 10s -> connection terminated by server)`,
        },
        table: {
          title: {
            ar: "إعدادات تحصين خادم `http.Server` في Node.js 22",
            en: "Node.js 22 `http.Server` timeout and limit hardening settings",
          },
          headers: {
            ar: ["الخاصية", "القيمة الافتراضية في Node 22", "التوصية الإنتاجية", "التهديد الذي تمنعه"],
            en: ["Property", "Node 22 default", "Production guideline", "Mitigated threat"],
          },
          rows: [
            {
              cellsAr: [
                "`headersTimeout`",
                "`60_000` ms (60 ثانية)",
                "`10_000`–`15_000` ms (أكبر من `keepAliveTimeout`)",
                "هجمة Slowloris بإبطاء إرسال الترويسات",
              ],
              cellsEn: [
                "`headersTimeout`",
                "`60_000` ms (60s)",
                "`10_000`–`15_000` ms (must exceed `keepAliveTimeout`)",
                "Slowloris slow-header socket exhaustion",
              ],
            },
            {
              cellsAr: [
                "`requestTimeout`",
                "`300_000` ms (5 دقائق)",
                "`15_000`–`30_000` ms لمسارات JSON API",
                "هجمات Slow POST بإبطاء إرسال جسم الطلب",
              ],
              cellsEn: [
                "`requestTimeout`",
                "`300_000` ms (5 min)",
                "`15_000`–`30_000` ms for JSON APIs",
                "Slow-body POST exhaustion attacks",
              ],
            },
            {
              cellsAr: [
                "`keepAliveTimeout`",
                "`5_000` ms (5 ثوانٍ)",
                "متوافق مع الموازن العكسي (`5_000`–`65_000` ms)",
                "استبقاء المقابس الخاملة ومنع سباق `502`",
              ],
              cellsEn: [
                "`keepAliveTimeout`",
                "`5_000` ms (5s)",
                "Aligned with reverse proxy idle timeout",
                "Idle socket pinning and proxy `502` races",
              ],
            },
            {
              cellsAr: [
                "`maxHeadersCount`",
                "`2000`",
                "`64`–`100` لخدمات API القياسية",
                "إغراق الترويسات واستهلاك الذاكرة والمعالج",
              ],
              cellsEn: [
                "`maxHeadersCount`",
                "`2000`",
                "`64`–`100` for standard APIs",
                "Header flooding CPU/memory pressure",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: اجمع دائمًا بين سقف البايتات ومهل Slowloris",
            en: "Security: Pair strict body-size limits with Slowloris timeouts",
          },
          body: {
            ar: "حماية واحدة منهما لا تكفي وحدها: فسقف البايتات (`maxBytes`) يمنع مهاجمًا سريعًا من إغراق الذاكرة بملف ضخم، لكنه لا يوقف مهاجمًا يرسل 1 بايت كل ثانية لمدة ساعة؛ بينما توقف `headersTimeout` و`requestTimeout` المهاجم البطيء، لكنها لا تمنع مهاجمًا سريعًا من ضخ 200 ميغابايت خلال ثانية واحدة. طبّق الآليتين معًا على كل خادم HTTP.",
            en: "Neither defense suffices alone: a `maxBytes` cap stops a fast client from OOM-killing the server with a 200 MB payload, but does not stop a client trickling 1 byte/second; conversely, `headersTimeout`/`requestTimeout` defeat Slowloris, but cannot stop a fast gigabit flood inside 2 seconds. Always enforce both.",
          },
        },
      },
      {
        title: {
          ar: "استجابات الأخطاء المهيكلة (`Structured JSON Errors`) دون تسريب `Stack Trace`",
          en: "Structured JSON error responses that never leak stack traces",
        },
        paragraphs: {
          ar: [
            "عندما يفشل معالج `async` داخل `http.createServer`، لا يلتقط `node:http` تلقائيًا الرفض المرمي من دالة الاستماع إلا إذا غلّفت المعالج بحدّ `try/catch` مركزي. وإذا فلت استثناء غير متوقع، فإن أسوأ ممارسة هي إرسال `err.message` الخام أو `err.stack` إلى العميل؛ لأن ذلك يكشف مسارات الملفات الداخلية، وبنية قاعدة البيانات، وأسماء المكتبات، مما يسهّل على المهاجم صياغة هجمات موجهة.",
            "النمط الصحيح هو التمييز الصريح بين **الأخطاء التشغيلية المتوقعة (`HttpError`)** التي تحمل رمز HTTP ورسالة عامة آمنة للمستخدم، وبين **الأخطاء الداخلية غير المتوقعة** التي يُسجّل كامل تفاصيلها ومكدّسها (`err.stack`) في سجلات الخادم المهيكلة مقرونةً بـ`requestId`، بينما يتلقى العميل استجابة `500 Internal Server Error` نظيفة تحمل `requestId` نفسه لتسهيل الدعم الفني دون أي تسريب.",
          ],
          en: [
            "`http.createServer` does not automatically translate rejected `async` request handlers into HTTP `500` responses—you must wrap dispatch in a central `try/catch` boundary. When an unexpected error occurs, returning raw `err.message` or `err.stack` leaks internal file paths, SQL schemas, and dependency versions directly to potential attackers.",
            "Separating **expected operational errors (`HttpError`)**—which expose safe status codes and client-facing messages—from **unexpected internal failures** ensures clients only ever see a sanitized `500 Internal Server Error` plus a correlation `requestId`, while the full `err.stack` stays strictly inside structured server logs.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// safe-error-boundary.ts
import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";
import { HttpError, readJsonBody } from "./json-body-reader.js";

function writeJson(res: ServerResponse, status: number, body: unknown): void {
  if (res.headersSent) return;
  const serialized = JSON.stringify(body);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": String(Buffer.byteLength(serialized)),
    "X-Content-Type-Options": "nosniff",
  });
  res.end(serialized);
}

async function routeRequest(
  req: IncomingMessage,
  res: ServerResponse,
  requestId: string,
): Promise<void> {
  const url = new URL(req.url ?? "/", "http://internal.local");

  if (url.pathname === "/api/echo" && req.method === "POST") {
    const payload = await readJsonBody<{ message?: unknown }>(req, 8 * 1024);
    if (typeof payload.message !== "string" || payload.message.trim().length === 0) {
      throw new HttpError(422, "VALIDATION_ERROR", "Field 'message' must be a non-empty string");
    }
    writeJson(res, 200, { echo: payload.message.trim(), requestId });
    return;
  }

  throw new HttpError(404, "NOT_FOUND", "The requested endpoint does not exist");
}

export const apiServer = createServer((req, res) => {
  const requestId = randomUUID();

  void routeRequest(req, res, requestId).catch((err: unknown) => {
    if (err instanceof HttpError) {
      writeJson(res, err.statusCode, {
        error: { code: err.code, message: err.publicMessage, requestId },
      });
      return;
    }

    // Log internal details ONLY on the server; never expose err.stack to clients
    console.error(
      JSON.stringify({
        level: "error",
        requestId,
        method: req.method,
        path: req.url,
        error: err instanceof Error ? { name: err.name, message: err.message, stack: err.stack } : String(err),
      }),
    );

    writeJson(res, 500, {
      error: {
        code: "INTERNAL_SERVER_ERROR",
        message: "An unexpected error occurred. Reference the requestId when contacting support.",
        requestId,
      },
    });
  });
});`,
          explanation: {
            ar: "نُمرّر كل معالجة الطلب عبر `.catch()` مركزي يفصل `HttpError` المتوقعة عن الأخطاء الداخلية غير المتوقعة، ويتحقق من `res.headersSent` قبل الكتابة، ويحفظ `stack` داخل سجل JSON الخادمي فقط.",
            en: "A single `.catch()` boundary separates expected `HttpError` instances from unexpected crashes, guards against `res.headersSent`, logs structured stack traces strictly server-side, and sends a clean `500` with `requestId`.",
          },
          expectedOutput: `POST /api/echo {"message":""} -> 422 {"error":{"code":"VALIDATION_ERROR","message":"Field 'message' must be a non-empty string","requestId":"..."}}
Unexpected throw -> 500 {"error":{"code":"INTERNAL_SERVER_ERROR","message":"An unexpected error occurred...","requestId":"..."}} (no stack trace in response)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تحقّق دائمًا من `res.headersSent` داخل معالجات الأخطاء",
            en: "Always guard error writers with `res.headersSent`",
          },
          body: {
            ar: "إذا وقع خطأ بعد بدء إرسال الترويسات أو تدفق الاستجابة، فإن استدعاء `res.writeHead(500)` مرة ثانية يرمي `ERR_HTTP_HEADERS_SENT`. التحقق من `if (res.headersSent)` ثم إغلاق الاستجابة بأمان يمنع تعطل معالج الأخطاء نفسه.",
            en: "Calling `res.writeHead(500)` after headers were already flushed throws `ERR_HTTP_HEADERS_SENT`. Checking `if (res.headersSent)` prevents your error handler from throwing a secondary crash.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "قراءة `req` بالكامل قبل التحقق من الحجم أو الوثوق بترويسة `Content-Length` وحدها",
          en: "Buffering the entire request stream before checking size or trusting `Content-Length` alone",
        },
        body: {
          ar: "إهمال حساب `totalBytes` أثناء التدفق يسمح لهجوم طلب واحد ضخم (أو طلب `chunked` بدون `Content-Length`) باستنزاف ذاكرة الـHeap وإسقاط الخادم. افحص الحدّ عند كل مقطع ودمّر التيار فور التجاوز.",
          en: "Omitting a streaming byte counter lets a single oversized or chunked payload exhaust V8 heap memory and crash the process. Check `totalBytes` on every chunk and destroy the stream on overflow.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حساب `Content-Length` بـ`string.length` بدل `Buffer.byteLength()`",
          en: "Setting `Content-Length` from `string.length` instead of `Buffer.byteLength()`",
        },
        body: {
          ar: "طول السلسلة في JavaScript يُقاس بوحدات UTF-16 لا ببايتات UTF-8؛ فالنص العربي `\"مرحبا\"` طوله 5 محارف لكنه 10 بايتات في UTF-8. استخدام `.length` يقطع نهاية استجابة JSON ويُفسدها لدى العميل.",
          en: "`string.length` counts UTF-16 code units, not UTF-8 bytes. Arabic text like `\"مرحبا\"` has `.length === 5` but occupies 10 UTF-8 bytes; using `.length` truncates the JSON payload mid-stream.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء نقطة نهاية `POST /api/notes` محصّنة بـ`node:http`",
          en: "Build a hardened `POST /api/notes` endpoint with `node:http`",
        },
        prompt: {
          ar: "اكتب خادم `node:http` يستقبل `POST /api/notes` بجسم JSON يحتوي `{ title, content }` بحد أقصى `4096` بايت، ويتحقق من أن `title` نص بطول 3 إلى 80 حرفًا و`content` نص بطول 1 إلى 1000 حرف، ويعيد `201 Created` مع معرّف الملاحظة الجديد، أو استجابة خطأ JSON مهيكلة عند أي مخالفة.",
          en: "Build a `node:http` server handling `POST /api/notes` with a `4096`-byte JSON body cap, validating `title` (3–80 chars) and `content` (1–1000 chars), returning `201 Created` with the created record, and enforcing `405`, `413`, `415`, `400`, and `422` structured JSON errors.",
        },
        requirements: {
          ar: [
            "ضبط `headersTimeout = 10_000` و`requestTimeout = 20_000` و`keepAliveTimeout = 5_000` على الخادم.",
            "فرض حدّ `4096` بايت تدفّقيًا مع رفض غير `application/json` بـ`415`.",
            "إرجاع `405` مع ترويسة `Allow: POST` إذا وصلت طريقة غير `POST` إلى `/api/notes`.",
            "عدم تسريب `err.stack` في أي استجابة خطأ وإرفاق `requestId` مع كل استجابة.",
          ],
          en: [
            "Configure `headersTimeout = 10_000`, `requestTimeout = 20_000`, and `keepAliveTimeout = 5_000` on the server.",
            "Enforce a streaming `4096`-byte body cap and reject non-`application/json` requests with `415`.",
            "Return `405` with `Allow: POST` for unsupported methods on `/api/notes`.",
            "Include a `requestId` on every response and never expose `err.stack` to clients.",
          ],
        },
        hint: {
          ar: "استخدم دالة `readJsonBody(req, 4096)` وتأكد من استخدام `Buffer.byteLength` عند كتابة الاستجابة وإرجاع `201` عند الإنشاء الناجح.",
          en: "Reuse a streaming `readJsonBody(req, 4096)` helper, compute `Content-Length` via `Buffer.byteLength`, and respond with HTTP `201` on creation.",
        },
        solution: {
          language: "typescript",
          code: `import { createServer, type IncomingMessage, type ServerResponse } from "node:http";
import { randomUUID } from "node:crypto";

class HttpError extends Error {
  constructor(
    public readonly status: number,
    public readonly code: string,
    public readonly publicMessage: string,
  ) {
    super(publicMessage);
  }
}

function sendJson(
  res: ServerResponse,
  status: number,
  data: unknown,
  headers: Record<string, string> = {},
): void {
  if (res.headersSent) return;
  const body = JSON.stringify(data);
  res.writeHead(status, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": String(Buffer.byteLength(body)),
    "X-Content-Type-Options": "nosniff",
    ...headers,
  });
  res.end(body);
}

async function readJson(req: IncomingMessage, maxBytes: number): Promise<Record<string, unknown>> {
  const ct = req.headers["content-type"] ?? "";
  if (!ct.toLowerCase().startsWith("application/json")) {
    throw new HttpError(415, "UNSUPPORTED_MEDIA_TYPE", "Expected application/json");
  }
  const chunks: Buffer[] = [];
  let bytes = 0;
  for await (const part of req) {
    const buf = Buffer.isBuffer(part) ? part : Buffer.from(part);
    bytes += buf.byteLength;
    if (bytes > maxBytes) {
      req.destroy();
      throw new HttpError(413, "PAYLOAD_TOO_LARGE", "Payload exceeds 4096 bytes");
    }
    chunks.push(buf);
  }
  try {
    const parsed = JSON.parse(Buffer.concat(chunks, bytes).toString("utf8"));
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      throw new HttpError(400, "INVALID_JSON", "Body must be a JSON object");
    }
    return parsed as Record<string, unknown>;
  } catch (err) {
    if (err instanceof HttpError) throw err;
    throw new HttpError(400, "INVALID_JSON", "Malformed JSON body");
  }
}

export const notesServer = createServer((req, res) => {
  const requestId = randomUUID();

  void (async () => {
    const url = new URL(req.url ?? "/", "http://internal.local");
    if (url.pathname !== "/api/notes") {
      throw new HttpError(404, "NOT_FOUND", "Endpoint not found");
    }
    if (req.method !== "POST") {
      sendJson(res, 405, { error: { code: "METHOD_NOT_ALLOWED", requestId } }, { Allow: "POST" });
      return;
    }

    const body = await readJson(req, 4096);
    const title = typeof body.title === "string" ? body.title.trim() : "";
    const content = typeof body.content === "string" ? body.content.trim() : "";

    if (title.length < 3 || title.length > 80 || content.length < 1 || content.length > 1000) {
      throw new HttpError(422, "VALIDATION_ERROR", "Invalid title or content length");
    }

    sendJson(res, 201, {
      id: randomUUID(),
      title,
      content,
      requestId,
    });
  })().catch((err: unknown) => {
    if (err instanceof HttpError) {
      sendJson(res, err.status, {
        error: { code: err.code, message: err.publicMessage, requestId },
      });
      return;
    }
    console.error("Unhandled server error", { requestId, err });
    sendJson(res, 500, {
      error: { code: "INTERNAL_SERVER_ERROR", message: "Internal error", requestId },
    });
  });
});

notesServer.keepAliveTimeout = 5_000;
notesServer.headersTimeout = 10_000;
notesServer.requestTimeout = 20_000;`,
          explanation: {
            ar: "يتحقق الخادم من المسار والطريقة ونوع المحتوى وسقف 4096 بايت أثناء التدفق، ثم يتحقق من الحقول ويعيد `201` أو استجابة خطأ مهيكلة دون أي تسريب لمكدس الاستدعاءات.",
            en: "The server enforces method checks, `application/json`, a streaming 4096-byte cap, schema validation, Slowloris timeouts, and sanitized JSON errors with `requestId`.",
          },
        },
      },
      {
        title: {
          ar: "تحليل معاملات التصفح (`Pagination`) بأمان من `URL.searchParams`",
          en: "Safely parsing bounded pagination parameters from `URL.searchParams`",
        },
        prompt: {
          ar: "اكتب دالة `parsePagination(reqUrl)` تستخرج `page` و`limit` من `req.url` عبر `new URL()`، بحيث تكون القيم الافتراضية `page = 1` و`limit = 20`، وترفض القيم السالبة أو غير الصحيحة أو التي تتجاوز `limit > 100` برمي `HttpError(400)`.",
          en: "Write `parsePagination(reqUrl)` using WHATWG `URL` to parse `page` (default `1`) and `limit` (default `20`), rejecting non-integer, negative, zero, or `limit > 100` values with `HttpError(400)`.",
        },
        requirements: {
          ar: [
            "استخدام `new URL(reqUrl ?? \"/\", \"http://internal.local\")` دون الاعتماد على ترويسة `Host`.",
            "التحقق من أن المدخل يتكون من أرقام صحيحة فقط (`/^[1-9]\\d*$/`) بدل `parseInt` المتساهل الذي يقبل `\"10abc\"`.",
            "فرض سقف `limit <= 100` لحماية قاعدة البيانات من استعلامات ضخمة.",
          ],
          en: [
            "Parse using `new URL(reqUrl ?? \"/\", \"http://internal.local\")` without trusting `Host`.",
            "Validate strict positive integer strings (`/^[1-9]\\d*$/`) rather than loose `parseInt`.",
            "Cap `limit` at `100` to prevent abusive full-table queries.",
          ],
        },
        hint: {
          ar: "الدالة `parseInt(\"20xyz\", 10)` تُرجع `20` بصمت! استخدم تعبيرًا نمطيًا `/^[1-9]\\d*$/` ثم `Number(raw)` و`Number.isSafeInteger()`.",
          en: "`parseInt(\"20xyz\", 10)` silently returns `20`. Check `/^[1-9]\\d*$/` first, then convert with `Number(raw)` and verify `Number.isSafeInteger()`.",
        },
        solution: {
          language: "typescript",
          code: `export interface PaginationParams {
  page: number;
  limit: number;
  offset: number;
}

const POSITIVE_INT = /^[1-9]\\d*$/;

function parsePositiveInt(
  raw: string | null,
  fallback: number,
  max: number,
  field: string,
): number {
  if (raw === null || raw === "") return fallback;
  if (!POSITIVE_INT.test(raw)) {
    throw new Error(\`Invalid '\${field}': must be a positive integer\`);
  }
  const value = Number(raw);
  if (!Number.isSafeInteger(value) || value > max) {
    throw new Error(\`Invalid '\${field}': must be between 1 and \${max}\`);
  }
  return value;
}

export function parsePagination(reqUrl: string | undefined): PaginationParams {
  const url = new URL(reqUrl ?? "/", "http://internal.local");
  const page = parsePositiveInt(url.searchParams.get("page"), 1, 10_000, "page");
  const limit = parsePositiveInt(url.searchParams.get("limit"), 20, 100, "limit");
  return { page, limit, offset: (page - 1) * limit };
}

console.log(parsePagination("/api/courses?page=2&limit=25"));`,
          explanation: {
            ar: "نرفض أي سلاسل غير رقمية صارمة ونضع سقفًا أعلى لكل من `page` و`limit` ونحسب `offset` بأمان دون إمكانية تمرير قيم خبيثة إلى قاعدة البيانات.",
            en: "Strict regex plus `Number.isSafeInteger` and explicit upper bounds keep pagination inputs clean and prevent oversized database scans.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`IncomingMessage` تيار قابل للقراءة و`ServerResponse` تيار قابل للكتابة؛ احسب `Content-Length` دائمًا عبر `Buffer.byteLength()` لدعم UTF-8 والعربية بدقة.",
      "حلّل `req.url` عبر `new URL(req.url ?? \"/\", \"http://internal.local\")` لفصل `pathname` و`searchParams` بأمان دون الوثوق بترويسة `Host`.",
      "اقرأ جسم JSON تدفّقيًا مع عدّاد بايتات صارم ورفض فوري بـ`413 Payload Too Large` و`415 Unsupported Media Type` و`400 Bad Request`.",
      "اضبط `headersTimeout` و`requestTimeout` و`keepAliveTimeout` ومعالج `'clientError'` لحماية الخادم من هجمات Slowloris.",
      "وحّد استجابات الأخطاء بصيغة JSON تحمل `requestId`، واحتفظ بـ`err.stack` في سجلات الخادم فقط دون إرساله للعميل مطلقًا.",
    ],
    takeawaysEn: [
      "`IncomingMessage` is a `Readable` stream and `ServerResponse` is a `Writable` stream; always compute `Content-Length` with `Buffer.byteLength()` for UTF-8 safety.",
      "Parse `req.url` with `new URL(req.url ?? \"/\", \"http://internal.local\")` to isolate paths and query params without trusting the `Host` header.",
      "Stream JSON request bodies with a strict byte ceiling (`413`), media-type validation (`415`), and malformed-JSON handling (`400`).",
      "Configure `headersTimeout`, `requestTimeout`, `keepAliveTimeout`, and `'clientError'` handlers to mitigate Slowloris and malformed-packet abuse.",
      "Return structured JSON error payloads with a correlation `requestId`, keeping `err.stack` and internal diagnostics strictly in server logs.",
    ],
    glossary: [
      {
        term: "IncomingMessage",
        definition: {
          ar: "كائن الطلب (`req`) في `node:http` الذي يرث من `stream.Readable` ويوفّر `method` و`url` و`headers` وتدفق بايتات الجسم.",
          en: "The `node:http` request object (`req`) extending `stream.Readable`, exposing `method`, `url`, lowercased `headers`, and body chunks.",
        },
      },
      {
        term: "ServerResponse",
        definition: {
          ar: "كائن الاستجابة (`res`) في `node:http` الذي يرث من `stream.Writable` لكتابة رمز الحالة والترويسات ومحتوى الاستجابة.",
          en: "The `node:http` response object (`res`) extending `stream.Writable` for committing status codes, headers, and response payloads.",
        },
      },
      {
        term: "Slowloris",
        definition: {
          ar: "هجمة حجب خدمة تعتمد على إبقاء اتصالات HTTP مفتوحة بإرسال الترويسات أو الجسم ببطء شديد لاستنزاف مقابس الخادم.",
          en: "A denial-of-service attack that opens many HTTP connections and trickles headers or body bytes slowly to exhaust server sockets.",
        },
      },
      {
        term: "413 Payload Too Large",
        definition: {
          ar: "رمز حالة HTTP يُعيده الخادم عند تجاوز حجم جسم الطلب الحدّ الأقصى المسموح به حمايةً للذاكرة.",
          en: "The HTTP status code returned when a request body exceeds the server's configured maximum byte threshold.",
        },
      },
      {
        term: "requestId (Correlation ID)",
        definition: {
          ar: "معرّف فريد يُنشأ لكل طلب ويُرفق في استجابة العميل وسجلات الخادم لربط البلاغات بالأعطال دون كشف تفاصيل تقنية حساسة.",
          en: "A unique per-request identifier shared between client error responses and server logs to trace incidents without leaking internals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// safe-http-server-demo.mjs (Node.js 22 LTS ESM)
import { createServer } from "node:http";
import { randomUUID } from "node:crypto";

const MAX_BODY_BYTES = 16 * 1024;

function sendJson(res, statusCode, payload, extraHeaders = {}) {
  if (res.headersSent) return;
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": String(Buffer.byteLength(body)),
    "X-Content-Type-Options": "nosniff",
    ...extraHeaders,
  });
  res.end(body);
}

async function readJsonBody(req, maxBytes = MAX_BODY_BYTES) {
  const ct = req.headers["content-type"] ?? "";
  if (!ct.toLowerCase().startsWith("application/json")) {
    throw Object.assign(new Error("Expected application/json"), { statusCode: 415, code: "UNSUPPORTED_MEDIA_TYPE" });
  }
  const chunks = [];
  let total = 0;
  for await (const chunk of req) {
    total += chunk.byteLength;
    if (total > maxBytes) {
      req.destroy();
      throw Object.assign(new Error("Payload too large"), { statusCode: 413, code: "PAYLOAD_TOO_LARGE" });
    }
    chunks.push(chunk);
  }
  try {
    return JSON.parse(Buffer.concat(chunks, total).toString("utf8"));
  } catch {
    throw Object.assign(new Error("Malformed JSON"), { statusCode: 400, code: "INVALID_JSON" });
  }
}

const server = createServer((req, res) => {
  const requestId = randomUUID();
  void (async () => {
    const url = new URL(req.url ?? "/", "http://internal.local");
    if (url.pathname === "/health" && req.method === "GET") {
      return sendJson(res, 200, { status: "ok", requestId });
    }
    if (url.pathname === "/api/ping" && req.method === "POST") {
      const data = await readJsonBody(req);
      return sendJson(res, 200, { received: data, requestId });
    }
    sendJson(res, 404, { error: { code: "NOT_FOUND", requestId } });
  })().catch((err) => {
    const status = typeof err?.statusCode === "number" ? err.statusCode : 500;
    if (status === 500) console.error({ requestId, err });
    sendJson(res, status, {
      error: {
        code: status === 500 ? "INTERNAL_SERVER_ERROR" : err.code,
        message: status === 500 ? "Unexpected server error" : err.message,
        requestId,
      },
    });
  });
});

server.keepAliveTimeout = 5_000;
server.headersTimeout = 10_000;
server.requestTimeout = 30_000;
server.maxHeadersCount = 64;

server.listen(3000, "127.0.0.1", () => {
  console.log("Safe HTTP server ready at http://127.0.0.1:3000");
});`,
    quiz: [
      {
        questionAr:
          "لماذا لا يكفي فحص ترويسة `Content-Length` وحدها لحماية الخادم من أجسام الطلبات الضخمة؟",
        questionEn:
          "Why is checking the `Content-Length` header alone insufficient to protect a `node:http` server from oversized request bodies?",
        optionsAr: [
          "لأن Node.js لا يقرأ ترويسة `Content-Length` في طلبات `POST`.",
          "لأن العميل قد يستخدم `Transfer-Encoding: chunked` دون `Content-Length` أو يرسل قيمة غير مطابقة، لذا يجب عدّ البايتات فعليًا أثناء قراءة التيار.",
          "لأن `Content-Length` تُحسب بالبتات لا بالبايتات.",
          "لأن متصفحات الويب لا تسمح بأجسام أكبر من 1 كيلوبايت.",
        ],
        optionsEn: [
          "Because Node.js ignores `Content-Length` headers on `POST` requests.",
          "Because a client can use `Transfer-Encoding: chunked` without `Content-Length` or send misleading headers, so actual streamed bytes must be counted.",
          "Because `Content-Length` is measured in bits rather than bytes.",
          "Because HTTP forbids payloads larger than 1 KiB.",
        ],
        answer: 1,
        explanationAr:
          "الترويسة `Content-Length` مدخل يأتي من العميل ويمكن غيابه في `chunked` أو تزويره؛ لذا يُعدّ حساب `chunk.byteLength` أثناء التدفق وإيقاف القراءة عند تجاوز `maxBytes` شرطًا أمنيًا إلزاميًا.",
        explanationEn:
          "`Content-Length` is client-supplied and absent in `chunked` transfers; enforcing an exact byte counter on streamed chunks is required to guarantee memory bounds.",
      },
      {
        questionAr:
          "ما الغرض الرئيسي من ضبط `server.headersTimeout` و`server.requestTimeout` على خادم `node:http`؟",
        questionEn:
          "What is the primary security purpose of configuring `server.headersTimeout` and `server.requestTimeout` on a `node:http` server?",
        optionsAr: [
          "تشفير حركة المرور باستخدام TLS تلقائيًا.",
          "إحباط هجمات Slowloris والاتصالات البطيئة التي تحجز مقابس الخادم لفترة طويلة بإرسال البايتات ببطء شديد.",
          "ضغط استجابات JSON بـgzip تلقائيًا.",
          "منع هجمات حقن SQL داخل قاعدة البيانات.",
        ],
        optionsEn: [
          "Automatically enabling TLS encryption on the socket.",
          "Mitigating Slowloris and slow-body attacks that hold server sockets open by trickling bytes slowly.",
          "Automatically compressing JSON responses with gzip.",
          "Preventing SQL injection inside database queries.",
        ],
        answer: 1,
        explanationAr:
          "تقطع `headersTimeout` و`requestTimeout` الاتصالات التي تتباطأ عمدًا في إرسال الترويسات أو جسم الطلب قبل أن تستنزف مقابس الخادم.",
        explanationEn:
          "`headersTimeout` and `requestTimeout` terminate clients that deliberately stall header or body transmission before they can starve server sockets.",
      },
      {
        questionAr:
          "لماذا يجب استخدام `Buffer.byteLength(body)` بدل `body.length` عند تعيين ترويسة `Content-Length` في استجابة JSON تحتوي نصًا عربيًا؟",
        questionEn:
          "Why must `Content-Length` be computed with `Buffer.byteLength(body)` rather than `body.length` for JSON responses containing Arabic text?",
        optionsAr: [
          "لأن `body.length` غير مدعوم في Node.js 22.",
          "لأن `Content-Length` يُقاس ببايتات UTF-8 بينما يقيس `body.length` وحدات UTF-16، مما يؤدي إلى بتر النص متعدد البايتات.",
          "لأن `Buffer.byteLength` يُشفّر النص قبل الإرسال.",
          "لأن `JSON.stringify` يعيد كائن `Buffer` لا سلسلة نصية.",
        ],
        optionsEn: [
          "Because `string.length` is deprecated in Node.js 22.",
          "Because HTTP `Content-Length` expects UTF-8 byte count whereas `body.length` counts UTF-16 code units, truncating multi-byte characters.",
          "Because `Buffer.byteLength` automatically escapes HTML characters.",
          "Because `JSON.stringify` returns a `Buffer` rather than a string.",
        ],
        answer: 1,
        explanationAr:
          "الحروف العربية والرموز التعبيرية تأخذ أكثر من بايت واحد في UTF-8، فإذا أرسلت `body.length` سيقطع العميل نهاية الاستجابة ويحصل على JSON مكسور.",
        explanationEn:
          "Arabic characters and emoji take multiple bytes in UTF-8; passing `body.length` under-reports byte size and truncates the JSON payload.",
      },
      {
        questionAr:
          "وقع خطأ داخلي غير متوقع أثناء معالجة طلب HTTP. ما الاستجابة الصحيحة أمنيًا التي يجب إرجاعها للعميل؟",
        questionEn:
          "An unexpected internal exception occurs while handling an HTTP request. What is the security-correct response to send back to the client?",
        optionsAr: [
          "إرجاع `500` مع `err.stack` كاملًا ليتمكن المستخدم من قراءة رقم السطر.",
          "إرجاع `200 OK` مع حقل `{ error: true }` دون تسجيل أي شيء.",
          "تسجيل تفاصيل الخطأ و`err.stack` في سجلات الخادم مقرونًا بـ`requestId`، وإرجاع `500` مهيكلة تحتوي رسالة عامة و`requestId` فقط.",
          "إغلاق عملية Node.js فورًا دون إرسال أي استجابة.",
        ],
        optionsEn: [
          "Return `500` containing the full `err.stack` so callers see exact file paths and line numbers.",
          "Return `200 OK` with `{ error: true }` and skip server logging.",
          "Log full error details and `err.stack` server-side with a `requestId`, and return a sanitized `500` JSON body containing only a generic message and that `requestId`.",
          "Exit the Node.js process immediately without replying.",
        ],
        answer: 2,
        explanationAr:
          "تسريب `err.stack` يكشف مسارات الخادم والمكتبات للمهاجمين؛ بينما يمنح `requestId` فريق التطوير القدرة الكاملة على التتبع في السجلات دون كشف الأسرار الداخلية.",
        explanationEn:
          "Returning `err.stack` leaks internal paths and stack details to attackers; pairing server-side stack logs with a client-visible `requestId` keeps diagnostics actionable and safe.",
      },
    ],
  },
  {
    slug: "nodejs-env-config-child-processes",
    titleAr: "متغيرات البيئة والإعدادات والعمليات الفرعية الآمنة",
    titleEn: "Environment configuration, process, and safe child processes",
    summaryAr:
      "إدارة إعدادات التشغيل والعمليات الفرعية في Node.js 22 بأمان الإنتاج: التحقق الصارم من `process.env` عند الإقلاع (`Fail-Fast`)، التحميل المدمج لملفات البيئة في Node 22 عبر `--env-file` و`process.loadEnvFile()`، تنقيح الأسرار من السجلات، تشغيل الأوامر الخارجية بأمان عبر `execFile` و`spawn` بمصفوفات معاملات (`shell: false`) مقارنةً بخطر حقن الصدفة في `exec`، حظر تنفيذ شيفرة المستخدم داخل عملية الخادم الرئيسية، والإغلاق الرشيق لإشارات `SIGTERM` و`SIGINT`.",
    summaryEn:
      "Production-grade configuration, process lifecycle, and child process security in Node.js 22: strict fail-fast `process.env` validation at startup, native `--env-file` and `process.loadEnvFile()`, secret redaction from logs, safe `execFile`/`spawn` argument arrays (`shell: false`) vs `exec` shell command injection, never executing untrusted user code in the main Node process, and graceful `SIGTERM`/`SIGINT` shutdown.",
    duration: "120 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/child_process.html",
    prerequisitesAr: [
      "فهم خادم `node:http` ومعالجة الأحداث والإلغاء عبر `AbortSignal`.",
      "إلمام أساسي بسطر الأوامر ومتغيرات البيئة وإشارات نظام التشغيل في Linux.",
      "إتقان TypeScript الصارم وبناء كائنات إعدادات مُجمَّدة (`readonly`).",
    ],
    prerequisitesEn: [
      "Familiarity with `node:http` servers, `EventEmitter`, and `AbortSignal` cancellation.",
      "Basic understanding of POSIX shells, environment variables, and OS process signals.",
      "Fluency with strict TypeScript types and immutable configuration objects.",
    ],
    objectivesAr: [
      "استخدام دعم Node.js 22 المدمج لملفات البيئة (`--env-file` و`--env-file-if-exists`) وبناء مدقّق إقلاع صارم (`Fail-Fast`) لـ`process.env` مع تنقيح الأسرار من السجلات.",
      "التمييز الأمني الجذري بين `execFile`/`spawn` بمصفوفات معاملات (`shell: false`) وبين `exec` المعرّض لحقن أوامر الصدفة (`Command Injection`).",
      "تطبيق ضوابط العزل الصارمة لمنع تنفيذ شيفرة المستخدم غير الموثوقة داخل عملية Backend الرئيسية في Node.js.",
      "تنفيذ إغلاق رشيق (`Graceful Shutdown`) عند استقبال `SIGTERM` أو `SIGINT` يشمل إيقاف قبول اتصالات جديدة وتصريف الطلبات الجارية وفرض مهلة خروج قصوى.",
    ],
    objectivesEn: [
      "Leverage Node.js 22's built-in `--env-file` / `--env-file-if-exists` support and build a fail-fast typed `process.env` validator with log secret redaction.",
      "Contrast `execFile`/`spawn` with explicit argument arrays (`shell: false`) against shell-invoking `exec` to eliminate command injection vulnerabilities.",
      "Enforce strict process isolation boundaries so untrusted user code is never evaluated inside the main Node.js backend process.",
      "Implement deterministic graceful shutdown on `SIGTERM` and `SIGINT` that stops new traffic, drains in-flight requests, closes resources, and exits with proper status codes.",
    ],
    explanationAr: [
      "تبدأ موثوقية أي خدمة خلفية من طريقة إدارتها لمتغيرات البيئة (`process.env`). في التطبيقات الضعيفة، يُقرأ `process.env.DATABASE_URL` عشوائيًا داخل عشرات الملفات، فلا يُكتشف غيابه أو خطؤه إلا بعد ساعات حين يصل طلب مستخدم إلى ذلك المسار! أما في الهندسة الإنتاجية، فنُطبّق مبدأ **الفشل السريع عند الإقلاع (`Fail-Fast Startup Validation`)**: نتحقق من كل متغير بيئة مرة واحدة في ملف `config.ts` مركزي قبل فتح منفذ HTTP، ونحوّله إلى كائن مُنوَّع ومُجمَّد (`Object.freeze`)، وإذا نقص أي متغير إلزامي نطبع اسم المتغير الناقص فقط — دون طباعة قيم الأسرار مطلقًا — ونُنهي العملية برمز خروج `1`. وفي **Node.js 22 LTS**، أصبح تحميل ملفات `.env` مدمجًا مباشرةً عبر العلم `--env-file=.env` أو `--env-file-if-exists=.env` دون الحاجة إلى تبعيات خارجية، مع التزام قاعدة Git الصارمة: لا يُحفظ إلا `.env.example` في المستودع وتُبقى الأسرار الفعلية خارج Git.",
      "وعندما تحتاج الخدمة إلى استدعاء أداة نظام خارجية (مثل `ffmpeg` أو `git` أو `pdftotext`) عبر الوحدة `node:child_process`، يظهر أحد أخطر أنماط الثغرات الأمنية في الويب: **حقن أوامر الصدفة (`OS Command Injection`)**. الدالة `exec(commandString)` تُمرّر السلسلة النصية إلى صدفة نظام التشغيل (`/bin/sh -c`) التي تفسّر المحارف الخاصة مثل `;` و`|` و`&&` و`` ` `` و`$()`، مما يسمح لمدخل خبيث واحد بتنفيذ أوامر اعتباطية على الخادم. الحل القطعي هو استخدام **`execFile(binary, argsArray, { shell: false })`** أو **`spawn(binary, argsArray, { shell: false })`**؛ فهاتان الدالتان تستدعيان البرنامج مباشرةً عبر نواة النظام وتمرّران كل عنصر في المصفوفة كمعامل حرفي لا تمرّ به الصدفة أبدًا، مع ضرورة فرض `timeout` و`maxBuffer` وقائمة سماح (`Allowlist`) للمعاملات.",
      "قاعدة أمنية أخرى غير قابلة للتفاوض هي: **لا تنفّذ شيفرة المستخدم غير الموثوقة داخل عملية Node.js الرئيسية أبدًا** — لا عبر `eval()` ولا `new Function()` ولا حتى الوحدة المدمجة `node:vm`! فوثائق Node.js الرسمية تحذّر صراحةً من أن `node:vm` ليس آلية عزل أمني (`Security Sandbox`) ويمكن الهروب منه للوصول إلى `process` ونظام الملفات ومتغيرات البيئة. أي منصة تعليمية أو خدمة تُشغّل شيفرة مستخدم يجب أن تُنفّذها داخل بيئة معزولة بالكامل خارج عملية الخادم (مثل حاوية معزولة بلا شبكة وبصلاحيات دنيا وحدود CPU/RAM وزمن تنفيذ صارمة).",
      "أخيرًا، أثناء النشر المتجدد (`Rolling Deploys`) في Docker وKubernetes، لا يقتل المنسّق الحاوية فجأةً؛ بل يرسل أولًا إشارة **`SIGTERM`** (أو **`SIGINT`** عند `Ctrl+C` محليًا) ويمنح التطبيق مهلةً محددةً قبل إرسال `SIGKILL`. يلتقط الخادم الاحترافي هذه الإشارات لتنفيذ **إغلاق رشيق (`Graceful Shutdown`)**: يُغلق خادم HTTP عبر `server.close()` لوقف استقبال اتصالات جديدة مع إتمام الطلبات الجارية، ويغلق اتصالات قاعدة البيانات وRedis، ويُلغي أي عمليات فرعية جارية، ويضع مؤقت طوارئ `unref()` لضمان خروج العملية بنظافة (`exitCode = 0`) وعدم تعلقها إلى الأبد.",
    ],
    explanationEn: [
      "Backend reliability starts with configuration discipline. Scattered `process.env.DATABASE_URL` lookups defer missing-config bugs until a live user hits that code path. Production services enforce **fail-fast startup validation**: parse and validate every environment variable once in a dedicated `config.ts` module before binding any port, freeze the typed result with `Object.freeze`, and exit with status `1` if required keys are missing or malformed—logging only variable names and never printing secret values. **Node.js 22 LTS** includes native `.env` loading via `--env-file=.env` and `--env-file-if-exists=.env` (or `process.loadEnvFile()`), removing extra dependencies while preserving the strict rule that only `.env.example` is committed to Git.",
      "When a backend invokes external binaries (such as `git`, `ffmpeg`, or image processors) through `node:child_process`, **OS Command Injection** is one of the highest-impact vulnerabilities on the web. `exec(cmdString)` spawns a shell (`/bin/sh -c`) that interprets metacharacters like `;`, `|`, `&&`, backticks, and `$()`, letting a single untrusted parameter execute arbitrary commands. The mandatory defense is **`execFile(binary, argsArray, { shell: false })`** or **`spawn(binary, argsArray, { shell: false })`**, which invoke the executable directly with literal arguments bypassing the shell—paired with strict input allowlists, `timeout` deadlines, and `maxBuffer` caps.",
      "Equally non-negotiable: **never execute untrusted user code inside the main Node.js backend process**—not with `eval()`, not with `new Function()`, and not with `node:vm`. Official Node.js documentation explicitly warns that `node:vm` is not a security sandbox and can be escaped to reach `process.env` and the host filesystem. Any user-code execution feature must run in an isolated execution boundary outside the main API process (such as an ephemeral, unprivileged, network-disabled container with strict CPU, memory, and time quotas).",
      "Finally, during zero-downtime deployments under Docker or Kubernetes, orchestrators send **`SIGTERM`** (or **`SIGINT`** locally via `Ctrl+C`) before force-killing with `SIGKILL`. A production Node.js process catches both signals to run **graceful shutdown**: stop accepting new TCP connections with `server.close()`, let in-flight requests finish, close database/cache pools, cancel child processes via `AbortSignal`, and arm an `.unref()` failsafe timer so the process exits cleanly instead of hanging.",
    ],
    sections: [
      {
        title: {
          ar: "التحقق الصارم من `process.env` عند الإقلاع ودعم `--env-file` في Node.js 22",
          en: "Strict fail-fast `process.env` validation and Node.js 22 `--env-file`",
        },
        paragraphs: {
          ar: [
            "يتيح Node.js 22 تشغيل التطبيق بملف بيئة محلي مباشرةً بالأمر `node --env-file-if-exists=.env dist/server.js` (حيث لا يفشل الأمر في الإنتاج إذا غاب ملف `.env` واعتمدت الحاوية على متغيرات البيئة المحقونة من المنصّة). وبمجرد بدء التشغيل، يجب التحقق من كل قيمة: فـ`PORT` يجب أن يكون عددًا صحيحًا بين `1` و`65535`، و`DATABASE_URL` يجب أن يبدأ ببروتوكول صالح مثل `postgres://`، و`SESSION_SECRET` يجب ألا يقل عن 32 حرفًا.",
            "ومن الضوابط الأمنية الأساسية أيضًا **تنقيح الأسرار في السجلات (`Secret Redaction`)**: لا تطبع كائن `config` كاملًا أو `process.env` في `console.log`، بل اصنع دالة مخصّصة تطبع نسخةً منقَّحةً تُخفي المفاتيح الحساسة وتستبدلها بـ`\"[REDACTED]\"`.",
          ],
          en: [
            "Node.js 22 lets you start local servers natively via `node --env-file-if-exists=.env dist/server.js`—loading `.env` during development while seamlessly falling back to platform-injected environment variables in production. At startup, validate every setting strictly: `PORT` must be an integer in `1..65535`, `DATABASE_URL` must parse as a valid URL with an expected scheme, and `SESSION_SECRET` must satisfy a minimum entropy length.",
            "Equally vital is **log secret redaction**: never dump raw `process.env` or the full `config` object to `stdout`. Expose a dedicated `getSafeConfigSummary()` helper that explicitly masks secrets as `\"[REDACTED]\"` so tokens and passwords can never leak into log aggregators.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// config.ts (Run locally with: node --env-file-if-exists=.env server.js)
export interface AppConfig {
  readonly nodeEnv: "development" | "test" | "production";
  readonly port: number;
  readonly databaseUrl: string;
  readonly sessionSecret: string;
}

function requireEnv(env: NodeJS.ProcessEnv, key: string): string {
  const value = env[key]?.trim();
  if (!value) {
    throw new Error(\`Missing required environment variable: \${key}\`);
  }
  return value;
}

export function loadConfig(env: NodeJS.ProcessEnv = process.env): AppConfig {
  const rawEnv = env.NODE_ENV ?? "development";
  if (rawEnv !== "development" && rawEnv !== "test" && rawEnv !== "production") {
    throw new Error("NODE_ENV must be 'development', 'test', or 'production'");
  }

  const rawPort = env.PORT ?? "3000";
  const port = Number(rawPort);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("PORT must be an integer between 1 and 65535");
  }

  const databaseUrl = requireEnv(env, "DATABASE_URL");
  const parsedDb = new URL(databaseUrl);
  if (parsedDb.protocol !== "postgres:" && parsedDb.protocol !== "postgresql:") {
    throw new Error("DATABASE_URL must use postgres:// or postgresql:// protocol");
  }

  const sessionSecret = requireEnv(env, "SESSION_SECRET");
  if (sessionSecret.length < 32) {
    throw new Error("SESSION_SECRET must be at least 32 characters long");
  }

  return Object.freeze({
    nodeEnv: rawEnv,
    port,
    databaseUrl,
    sessionSecret,
  });
}

// Safe for startup logs: masks every secret field
export function getSafeConfigForLogs(config: AppConfig): Record<string, unknown> {
  const db = new URL(config.databaseUrl);
  return {
    nodeEnv: config.nodeEnv,
    port: config.port,
    databaseHost: db.hostname,
    databaseName: db.pathname.replace(/^\\//, ""),
    sessionSecret: "[REDACTED]",
  };
}`,
          explanation: {
            ar: "نستدعي `loadConfig()` عند الإقلاع للتحقق الصارم من كل متغير وتجميد الكائن بـ`Object.freeze`، بينما توفر `getSafeConfigForLogs()` ملخصًا آمنًا للسجلات يعرض مضيف قاعدة البيانات فقط ويُخفي كلمة المرور و`sessionSecret` تمامًا.",
            en: "`loadConfig()` fails fast at startup and returns a frozen typed config object, while `getSafeConfigForLogs()` strips database credentials and replaces `sessionSecret` with `\"[REDACTED]\"` before logging.",
          },
          expectedOutput: `Startup config: {"nodeEnv":"production","port":3000,"databaseHost":"db.internal","databaseName":"academy","sessionSecret":"[REDACTED]"}
Missing key -> Error: Missing required environment variable: SESSION_SECRET (process exits with code 1)`,
        },
      },
      {
        title: {
          ar: "العمليات الفرعية الآمنة: `execFile` و`spawn` ضد حقن أوامر الصدفة في `exec`",
          en: "Safe child processes: `execFile` and `spawn` vs shell injection in `exec`",
        },
        paragraphs: {
          ar: [
            "تُعدّ الدالة `exec(\`git log --grep=\${userInput}\`)` ثغرةً حرجةً (`CWE-78: OS Command Injection`): إذا أدخل المستخدم `foo; cat /etc/passwd`، ستنفّذ الصدفة أمر `git` ثم تنفّذ فورًا `cat /etc/passwd` بصلاحيات الخادم! ومحاولة \"تنظيف\" النص بـ`replace` لحذف `;` هي محاولة خاسرة دائمًا بسبب تعدد محارف الصدفة (`|`, `&`, `$(...)`, `` ` ``, أسطر جديدة `\\n`).",
            "الحل الجذري هو **تجنّب الصدفة كليًا**: استخدم `execFile(file, args, { shell: false, timeout, maxBuffer, signal })` للأوامر قصيرة المخرجات، أو `spawn(file, args, { shell: false, signal })` عندما يكون المخرج كبيرًا ويحتاج إلى تدفق (`Streaming`) دون تحميله كاملًا في الذاكرة. وتذكّر أيضًا تمرير خيار `--` قبل المعاملات المشتقة من المستخدم في أدوات POSIX لمنع تفسير قيمة تبدأ بشرطة (`--upload-pack=...`) كخيار أمر (`Argument Injection`).",
          ],
          en: [
            "Building a shell string with `exec(\`git log --grep=\${userInput}\`)` is a textbook **OS Command Injection (`CWE-78`)** vulnerability: an input like `foo; id` executes `id` directly in `/bin/sh`. Trying to blacklist `;` or `|` with regexes is notoriously bypassable via `$()`, backticks, newlines, or IFS tricks.",
            "The definitive fix is to **never spawn a shell**: call `execFile(binary, args, { shell: false, timeout, maxBuffer, signal })` for bounded buffered output, or `spawn(binary, args, { shell: false, signal })` when streaming large stdout/stderr payloads. Additionally, validate inputs against strict allowlists and pass `--` before positional user arguments so values starting with `-` cannot inject CLI flags (**Argument Injection**).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// safe-child-process.ts
import { execFile as execFileCb, spawn } from "node:child_process";
import { promisify } from "node:util";

const execFile = promisify(execFileCb);

const SAFE_REF_PATTERN = /^[a-zA-Z0-9._/-]{1,64}$/;

// SAFE: invokes 'git' directly with an argument array (no shell)
export async function getCommitSubject(
  repoDir: string,
  gitRef: string,
): Promise<string> {
  if (!SAFE_REF_PATTERN.test(gitRef) || gitRef.startsWith("-")) {
    throw new Error("Invalid git reference format");
  }

  const { stdout } = await execFile(
    "git",
    ["show", "-s", "--format=%s", "--", gitRef],
    {
      cwd: repoDir,
      shell: false,               // Never invoke /bin/sh
      timeout: 5_000,             // Kill if child hangs > 5s
      maxBuffer: 64 * 1024,       // Cap buffered stdout at 64 KiB
      env: {                      // Minimal environment: do NOT leak DB secrets!
        PATH: process.env.PATH ?? "/usr/bin:/bin",
        LC_ALL: "C",
      },
    },
  );

  return stdout.trim();
}

// SAFE streaming alternative with spawn + AbortSignal
export async function streamLineCount(
  filePath: string,
  signal: AbortSignal,
): Promise<number> {
  return await new Promise<number>((resolve, reject) => {
    const child = spawn("wc", ["-l", "--", filePath], {
      shell: false,
      signal,
      env: { PATH: process.env.PATH ?? "/usr/bin:/bin" },
    });

    let out = "";
    child.stdout.setEncoding("utf8");
    child.stdout.on("data", (chunk: string) => {
      out += chunk;
    });
    child.on("error", reject);
    child.on("close", (code) => {
      if (code !== 0) {
        reject(new Error(\`wc exited with code \${code}\`));
        return;
      }
      resolve(Number.parseInt(out.trim().split(/\\s+/)[0] ?? "0", 10));
    });
  });
}`,
          explanation: {
            ar: "نستخدم `execFile` بمصفوفة معاملات و`shell: false`، ونمرّر `--` ونرفض أي مرجع يبدأ بـ`-` لمنع حقن الخيارات، ونمرّر كائن `env` مصغّرًا يحتوي `PATH` فقط حتى لا ترث العملية الفرعية أسرار `DATABASE_URL` أو `SESSION_SECRET` من `process.env`!",
            en: "We invoke `git` via `execFile` with an argument array and `shell: false`, guard against flag injection with `--` and an allowlist, enforce `timeout`/`maxBuffer`, and pass a minimal `env` so child processes never inherit `DATABASE_URL` or `SESSION_SECRET`.",
          },
          expectedOutput: `getCommitSubject("/repo", "HEAD") -> "feat: add hardened http server"
getCommitSubject("/repo", "HEAD; whoami") -> Error: Invalid git reference format`,
        },
        table: {
          title: {
            ar: "مقارنة دوال `node:child_process` من حيث الأمان وتدفق البيانات",
            en: "Security and streaming comparison of `node:child_process` APIs",
          },
          headers: {
            ar: ["الدالة", "تشغيل الصدفة افتراضيًا؟", "إدارة المخرجات", "الحكم الأمني"],
            en: ["API", "Spawns shell by default?", "Output handling", "Security guidance"],
          },
          rows: [
            {
              cellsAr: [
                "`exec(cmd)`",
                "نعم (`/bin/sh -c`)",
                "يُخزَّن في الذاكرة حتى `maxBuffer`",
                "تجنّبها تمامًا مع أي مدخل مستخدم (خطر Command Injection)",
              ],
              cellsEn: [
                "`exec(cmd)`",
                "Yes (`/bin/sh -c`)",
                "Buffered up to `maxBuffer`",
                "Avoid whenever any user input is involved (Command Injection risk)",
              ],
            },
            {
              cellsAr: [
                "`execFile(bin, args)`",
                "لا (`shell: false`)",
                "يُخزَّن في الذاكرة حتى `maxBuffer`",
                "موصى بها للأوامر القصيرة مع مصفوفة معاملات ومهلة `timeout`",
              ],
              cellsEn: [
                "`execFile(bin, args)`",
                "No (`shell: false`)",
                "Buffered up to `maxBuffer`",
                "Recommended for short commands with arg arrays and `timeout`",
              ],
            },
            {
              cellsAr: [
                "`spawn(bin, args)`",
                "لا (`shell: false`)",
                "تدفق حيّ (`stdout`/`stderr` streams)",
                "الأمثل للمخرجات الكبيرة أو العمليات الطويلة مع `AbortSignal`",
              ],
              cellsEn: [
                "`spawn(bin, args)`",
                "No (`shell: false`)",
                "Streamed (`stdout`/`stderr`)",
                "Best for large outputs or long-running tools paired with `AbortSignal`",
              ],
            },
            {
              cellsAr: [
                "`execSync` / `spawnSync`",
                "حسب الدالة",
                "يحجب حلقة الأحداث بالكامل",
                "ممنوع في مسارات خادم الويب (يُستخدم فقط في سكربتات CLI/البناء)",
              ],
              cellsEn: [
                "`execSync` / `spawnSync`",
                "Depends on API",
                "Blocks the Event Loop completely",
                "Never use inside HTTP server request paths (CLI/build scripts only)",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: حقن الصدفة في `exec` وتسريب الأسرار وتنفيذ شيفرة المستخدم",
            en: "Security: Shell injection via `exec`, secret leakage, and untrusted code execution",
          },
          body: {
            ar: "تتكامل أربع قواعد ذهبية لحماية خادم Node.js: (1) لا تستخدم `exec` أو `shell: true` مع أي بيانات غير موثوقة — استخدم `execFile`/`spawn` بمصفوفة معاملات. (2) لا تُورّث `process.env` كاملًا للعمليات الفرعية ولا تطبع كلمات المرور أو الرموز في السجلات. (3) لا تُشغّل شيفرة المستخدم أبدًا داخل عملية Backend الرئيسية عبر `eval` أو `new Function` أو `node:vm`؛ استخدم بيئة عزل خارجية (`Container/MicroVM`). (4) افحص المعاملات ضد قائمة سماح واستخدم `--` لمنع حقن الخيارات.",
            en: "Four rules protect a Node.js backend: (1) Never pass untrusted data to `exec()` or `shell: true`—use `execFile`/`spawn` argument arrays. (2) Never inherit full `process.env` into child processes and always redact secrets from logs. (3) Never evaluate untrusted user code inside the main backend process via `eval`, `new Function`, or `node:vm`—run it in an isolated container/microVM boundary. (4) Validate inputs against allowlists and insert `--` to block flag injection.",
          },
        },
      },
      {
        title: {
          ar: "لماذا لا يُشغَّل كود المستخدم داخل عملية Node.js الرئيسية؟",
          en: "Why untrusted user code must never run inside the main Node.js process",
        },
        paragraphs: {
          ar: [
            "في منصات التعليم البرمجي أو أدوات الاختبار الآلي، قد يخطر للمطوّر تشغيل شيفرة الطالب داخل خادم Node.js باستخدام `node:vm` (`vm.runInNewContext`) أو `Worker Threads`. لكن توثيق Node.js الرسمي يضع تحذيرًا أحمر صريحًا: **`node:vm` ليس آلية أمان**؛ إذ يمكن لشيفرة خبيثة قصيرة استغلال سلسلة النموذج الأولي (`this.constructor.constructor('return process')()`) للخروج من السياق والوصول إلى `process.env` وملفات الخادم بالكامل، كما أن حلقة لا نهائية أو استهلاكًا ضخمًا للذاكرة يُسقط العملية الرئيسية أو يبطئ جميع المستخدمين.",
            "المعمارية الآمنة هي فصل التنفيذ تمامًا عبر **طبقة تنفيذ معزولة (`Isolated Sandbox Runner`)**: يُرسل خادم API الطلب عبر طابور مهام (مثل Redis) إلى عامل منفصل يُطلق حاوية مؤقتة بصلاحية غير جذرية (`--user`), وبنظام ملفات للقراءة فقط (`--read-only`), وبلا شبكة (`--network=none`), وبحدود صارمة للمعالج والذاكرة والوقت (مثل 128 MB و3 ثوانٍ)، ثم يعيد المخرج المحدود الحجم كنص عادي فقط.",
          ],
          en: [
            "When building coding platforms or webhook scripting features, developers are often tempted to run user code inside the API server via `node:vm` (`vm.runInNewContext`) or `Worker` threads. Official Node.js documentation explicitly warns that **`node:vm` is not a security mechanism**: a one-line prototype-chain escape (`this.constructor.constructor('return process')()`) grants full access to `process.env` and the filesystem, and memory bombs or infinite loops destabilize the main server.",
            "The safe architecture isolates untrusted execution behind a dedicated **sandbox runner boundary**: the main API validates and enqueues jobs to a separate worker service that launches an ephemeral, unprivileged container (`--network=none`, `--read-only`, strict cgroup CPU/RAM limits, hard wall-clock timeout) and returns only size-capped stdout/stderr.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// sandbox-job-client.ts
// Main API NEVER runs user code directly; it delegates to an isolated runner service.
export interface CodeExecutionRequest {
  language: "javascript" | "python";
  sourceCode: string;
}

export interface CodeExecutionResult {
  stdout: string;
  stderr: string;
  exitCode: number;
  timedOut: boolean;
}

const MAX_SOURCE_BYTES = 16 * 1024;

export async function submitToIsolatedRunner(
  runnerBaseUrl: string,
  req: CodeExecutionRequest,
): Promise<CodeExecutionResult> {
  if (Buffer.byteLength(req.sourceCode, "utf8") > MAX_SOURCE_BYTES) {
    throw new Error("Submitted source code exceeds 16 KiB limit");
  }

  // Strictly bounded remote call to an isolated container/microVM runner
  const response = await fetch(\`\${runnerBaseUrl}/internal/execute\`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      language: req.language,
      sourceCode: req.sourceCode,
      limits: { timeoutMs: 3_000, memoryMb: 128, network: "none" },
    }),
    signal: AbortSignal.timeout(5_000),
  });

  if (!response.ok) {
    throw new Error(\`Runner service unavailable (\${response.status})\`);
  }

  return (await response.json()) as CodeExecutionResult;
}`,
          explanation: {
            ar: "لا يُقيّم خادم API الشيفرة محليًا أبدًا، بل يتحقق من حجمها ويُفوّض تنفيذها إلى خدمة تشغيل معزولة بقيود ذاكرة وزمن وشبكة معطّلة وبمهلة `AbortSignal.timeout(5_000)`.",
            en: "The main API never evaluates user code locally; it caps source size and delegates execution to a separate isolated runner with memory, timeout, and no-network limits enforced.",
          },
          expectedOutput: `POST /internal/execute (isolated container, --network=none, 128MB, 3s)
-> {"stdout":"Hello from sandbox\\n","stderr":"","exitCode":0,"timedOut":false}`,
        },
      },
      {
        title: {
          ar: "الإغلاق الرشيق لإشارات `SIGTERM` و`SIGINT` وتصريف الاتصالات",
          en: "Graceful shutdown on `SIGTERM` and `SIGINT` with connection draining",
        },
        paragraphs: {
          ar: [
            "عند توقيف خادم Node.js بدون معالج إغلاق رشيق، تُقطع طلبات المستخدمين الجارية في منتصف الكتابة إلى قاعدة البيانات وتُترك معاملات مفتوحة أو استجابات مبتورة (`502 Bad Gateway`). لتطبيق إغلاق رشيق متقن، نستخدم حارس إعادة دخول (`let shuttingDown = false`) كي لا يُنفّذ الإغلاق مرتين إذا وصلت إشارتا `SIGINT` و`SIGTERM` متتابعتين.",
            "يتبع الإغلاق الرشيق أربع خطوات متسلسلة: (1) إلغاء `shutdownController.abort()` لإبلاغ أي مهام خلفية أو عمليات فرعية بالتوقف، (2) استدعاء `server.close()` لوقف استقبال اتصالات جديدة وانتظار إتمام الطلبات الجارية (مع `server.closeIdleConnections()` المتاحة في Node.js 22 لإغلاق اتصالات Keep-Alive الخاملة فورًا)، (3) إغلاق اتصالات قواعد البيانات وRedis، و(4) تشغيل مؤقت طوارئ `setTimeout(...).unref()` (مثل 10 ثوانٍ) يُنهي العملية بـ`process.exit(1)` فقط إذا تعثّر الإغلاق، مع ضبط `process.exitCode = 0` عند الإغلاق السليم بدل استدعاء `process.exit(0)` الفوري الذي قد يقطع تفريغ السجلات.",
          ],
          en: [
            "Terminating a Node.js server abruptly drops in-flight HTTP requests mid-transaction and triggers `502 Bad Gateway` errors during deployments. A resilient shutdown routine guards against duplicate signals with a `shuttingDown` boolean flag so back-to-back `SIGINT`/`SIGTERM` signals run cleanup exactly once.",
            "Clean shutdown follows four ordered phases: (1) trigger `shutdownController.abort()` to cancel background tasks and child processes, (2) call `server.close()` plus Node.js 22's `server.closeIdleConnections()` so idle keep-alive sockets close immediately while active requests finish, (3) close database/cache pools, and (4) arm a `.unref()` failsafe timer (e.g., 10s) that forces exit only if draining stalls—preferring `process.exitCode = 0` on clean exit so stdout/stderr logs flush completely.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// graceful-shutdown.ts (Node.js 22 LTS)
import { createServer, type Server } from "node:http";

interface ClosableResource {
  close: () => Promise<void>;
}

export function registerGracefulShutdown(
  server: Server,
  shutdownController: AbortController,
  resources: readonly ClosableResource[],
  graceMs = 10_000,
): void {
  let shuttingDown = false;

  const shutdown = async (signal: NodeJS.Signals): Promise<void> => {
    if (shuttingDown) return;
    shuttingDown = true;
    console.log(\`Received \${signal}. Starting graceful shutdown...\`);

    // Failsafe timer: does not keep the event loop alive on its own (.unref)
    const forceTimer = setTimeout(() => {
      console.error("Graceful shutdown timed out; forcing exit.");
      process.exit(1);
    }, graceMs);
    forceTimer.unref();

    try {
      // 1) Signal in-flight background work and child processes to abort
      shutdownController.abort(new Error(\`Shutdown triggered by \${signal}\`));

      // 2) Stop accepting new connections and close idle keep-alive sockets
      const serverClosed = new Promise<void>((resolve, reject) => {
        server.close((err) => (err ? reject(err) : resolve()));
      });
      server.closeIdleConnections();
      await serverClosed;

      // 3) Close database / Redis pools cleanly
      await Promise.allSettled(resources.map((r) => r.close()));

      console.log("Shutdown complete. Exiting cleanly.");
      process.exitCode = 0;
    } catch (err) {
      console.error("Error during graceful shutdown:", err);
      process.exitCode = 1;
    } finally {
      clearTimeout(forceTimer);
    }
  };

  process.once("SIGTERM", () => void shutdown("SIGTERM"));
  process.once("SIGINT", () => void shutdown("SIGINT"));
}

// Usage wiring
const shutdownController = new AbortController();
const server = createServer((_req, res) => {
  res.writeHead(200, { "Content-Type": "application/json" });
  res.end(JSON.stringify({ status: "ok" }));
});

registerGracefulShutdown(server, shutdownController, [
  { close: async () => console.log("Closed PostgreSQL pool.") },
]);

server.listen(3000, "127.0.0.1");`,
          explanation: {
            ar: "نستدعي `server.closeIdleConnections()` مع `server.close()` لئلا تُبقي اتصالات Keep-Alive الخاملة الخادم معلّقًا، ونستخدم `forceTimer.unref()` كشبكة أمان لا تمنع الخروج الطبيعي، ونستخدم `process.exitCode = 0` ليتمكن Node.js من تفريغ السجلات قبل الخروج.",
            en: "Pairing `server.close()` with Node.js 22's `server.closeIdleConnections()` avoids hanging on idle keep-alive sockets, `forceTimer.unref()` acts as a non-blocking failsafe, and setting `process.exitCode = 0` allows buffered logs to flush before exit.",
          },
          expectedOutput: `Received SIGTERM. Starting graceful shutdown...
Closed PostgreSQL pool.
Shutdown complete. Exiting cleanly.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم `process.exitCode` بدل `process.exit(0)` عند الإغلاق الطبيعي",
            en: "Prefer `process.exitCode = 0` over immediate `process.exit(0)`",
          },
          body: {
            ar: "استدعاء `process.exit(0)` فورًا قد يقطع كتابة السجلات غير المتزامنة إلى `stdout`/`stderr` قبل وصولها لنظام المراقبة. إغلاق الخادم والموارد والمؤقتات ثم تعيين `process.exitCode = 0` يسمح لحلقة الأحداث بالانتهاء الطبيعي النظيف، ولا نلجأ لـ`process.exit(1)` إلا داخل مؤقت الطوارئ عند تعلّق الإغلاق.",
            en: "Calling `process.exit(0)` abruptly can drop buffered async logs before they flush to `stdout`/`stderr`. Closing servers, pools, and timers while setting `process.exitCode = 0` lets the Event Loop drain naturally, reserving `process.exit(1)` strictly for the timeout failsafe.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "استخدام `exec()` أو `{ shell: true }` مع معاملات قادمة من المستخدم أو توريث `process.env` كاملًا",
          en: "Using `exec()` or `{ shell: true }` with user input, or leaking full `process.env` to child processes",
        },
        body: {
          ar: "تمرير مدخل مستخدم إلى `exec()` يفتح ثغرة تنفيذ أوامر عن بُعد (`RCE`) فورًا. كما أن ترك `env` على قيمته الافتراضية في `spawn`/`execFile` يمرّر جميع أسرار التطبيق (`DATABASE_URL`, `API_KEY`) إلى العملية الفرعية. استخدم دائمًا `execFile`/`spawn` بمصفوفة معاملات مع `shell: false` وكائن `env` محصور بالحد الأدنى.",
          en: "Interpolating user input into `exec()` creates an immediate Remote Code Execution vulnerability, and omitting `env` exposes every backend secret (`DATABASE_URL`, `SESSION_SECRET`) to the child process. Always use `execFile`/`spawn` with `shell: false`, argument arrays, and a minimal `env` object.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `server.close()` وحده دون `server.closeIdleConnections()` عند وجود Keep-Alive",
          en: "Calling `server.close()` without `server.closeIdleConnections()` under HTTP Keep-Alive",
        },
        body: {
          ar: "في HTTP/1.1 تُبقي المتصفحات والموازنات العكسية مقابس Keep-Alive مفتوحةً لعدة ثوانٍ حتى مع عدم وجود طلب نشط؛ ما يجعل `server.close()` ينتظر حتى انتهاء المهلة أو تفعيل مؤقت القتل القسري. استدعِ `server.closeIdleConnections()` مباشرةً بعد `server.close()` لإغلاق المقابس الخاملة فورًا مع إبقاء الطلبات الجارية حتى تكتمل.",
          en: "Under HTTP/1.1 Keep-Alive, idle client or proxy sockets delay `server.close()` until they time out. Call `server.closeIdleConnections()` immediately after `server.close()` so idle sockets close right away while active in-flight requests finish cleanly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بناء وحدة إعدادات إقلاع آمنة مع دعم قوائم السماح وتنقيح الأسرار",
          en: "Build a fail-fast startup config loader with CORS allowlist and secret redaction",
        },
        prompt: {
          ar: "اكتب دالة `loadServerConfig(env)` تتحقق من `PORT` و`JWT_SECRET` (32 حرفًا فأكثر) و`ALLOWED_ORIGINS` (قائمة عناوين `https://` أو `http://localhost` مفصولة بفواصل)، وتُرجع كائنًا مجمّدًا (`Object.freeze`) بالإضافة إلى دالة `formatConfigForLog(cfg)` تُخفي `JWT_SECRET` تمامًا.",
          en: "Implement `loadServerConfig(env)` validating `PORT`, `JWT_SECRET` (min 32 chars), and comma-separated `ALLOWED_ORIGINS` (valid `http:`/`https:` origins), returning a frozen config object plus a `formatConfigForLog(cfg)` helper that redacts `JWT_SECRET`.",
        },
        requirements: {
          ar: [
            "تجميع كل أخطاء التحقق في قائمة واحدة ورمي خطأ واضح يذكر أسماء المتغيرات غير الصالحة دون طباعة قيم الأسرار.",
            "التحقق من كل أصل في `ALLOWED_ORIGINS` باستخدام `new URL(origin)` ورفض أي أصل غير صالح أو `\"*\"` في بيئة `production`.",
            "إرجاع `Object.freeze` للكائن وللمصفوفة `allowedOrigins`.",
          ],
          en: [
            "Collect all validation errors and throw a single clear error naming offending variables without ever printing secret values.",
            "Validate each entry in `ALLOWED_ORIGINS` with `new URL(origin)` and reject wildcards (`\"*\"`) in production.",
            "Freeze both the returned config object and the `allowedOrigins` array.",
          ],
        },
        hint: {
          ar: "تحقّق عبر `const u = new URL(item)` أن `u.origin === item` لضمان عدم وجود مسارات زائدة بعد اسم النطاق.",
          en: "Checking `new URL(item).origin === item` guarantees each entry is a clean origin without trailing paths or query strings.",
        },
        solution: {
          language: "typescript",
          code: `export interface ServerConfig {
  readonly nodeEnv: "development" | "production" | "test";
  readonly port: number;
  readonly jwtSecret: string;
  readonly allowedOrigins: readonly string[];
}

export function loadServerConfig(env: NodeJS.ProcessEnv = process.env): ServerConfig {
  const errors: string[] = [];
  const nodeEnv = (env.NODE_ENV ?? "development") as ServerConfig["nodeEnv"];
  if (!["development", "production", "test"].includes(nodeEnv)) {
    errors.push("NODE_ENV must be development, test, or production");
  }

  const port = Number(env.PORT ?? "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    errors.push("PORT must be an integer in 1..65535");
  }

  const jwtSecret = env.JWT_SECRET?.trim() ?? "";
  if (jwtSecret.length < 32) {
    errors.push("JWT_SECRET must be set and at least 32 characters");
  }

  const rawOrigins = (env.ALLOWED_ORIGINS ?? "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean);

  const allowedOrigins: string[] = [];
  for (const origin of rawOrigins) {
    if (origin === "*" && nodeEnv === "production") {
      errors.push("ALLOWED_ORIGINS cannot contain '*' in production");
      continue;
    }
    try {
      const parsed = new URL(origin);
      if (
        (parsed.protocol !== "https:" && parsed.protocol !== "http:") ||
        parsed.origin !== origin
      ) {
        errors.push(\`ALLOWED_ORIGINS contains invalid origin: \${origin}\`);
      } else {
        allowedOrigins.push(origin);
      }
    } catch {
      errors.push(\`ALLOWED_ORIGINS contains unparseable origin: \${origin}\`);
    }
  }

  if (allowedOrigins.length === 0) {
    errors.push("ALLOWED_ORIGINS must specify at least one valid origin");
  }

  if (errors.length > 0) {
    throw new Error(\`Configuration validation failed:\\n- \${errors.join("\\n- ")}\`);
  }

  return Object.freeze({
    nodeEnv,
    port,
    jwtSecret,
    allowedOrigins: Object.freeze(allowedOrigins),
  });
}

export function formatConfigForLog(cfg: ServerConfig): Record<string, unknown> {
  return {
    nodeEnv: cfg.nodeEnv,
    port: cfg.port,
    allowedOrigins: cfg.allowedOrigins,
    jwtSecret: "[REDACTED]",
  };
}`,
          explanation: {
            ar: "نجمع كل أخطاء الإعدادات معًا لتسهيل إصلاحها دفعة واحدة، ونمنع `\"*\"` في الإنتاج، ونحمي `jwtSecret` من الظهور في أي رسالة خطأ أو سجل.",
            en: "All config errors are aggregated upfront, wildcard origins are rejected in production, and `jwtSecret` is never included in errors or log summaries.",
          },
        },
      },
      {
        title: {
          ar: "إعادة كتابة استدعاء `exec` المصاب بحقن الصدفة إلى `execFile` محصّن",
          en: "Refactor a shell-injection-vulnerable `exec()` call into hardened `execFile()`",
        },
        prompt: {
          ar: "لديك الدالة المصابة التالية: `exec(\`sha256sum \${fileName}\`)`. أعد كتابتها باسم `computeFileSha256(baseDir, fileName, signal)` باستخدام `execFile` مع منع اجتياز المسار (`Path Traversal`)، وحظر حقن الخيارات (`--`)، وتقليص `env`، وفرض مهلة زمنية وسقف `maxBuffer`.",
          en: "Refactor the vulnerable snippet `exec(\`sha256sum \${fileName}\`)` into a hardened `computeFileSha256(baseDir, fileName, signal)` using `execFile` with path-traversal prevention, flag-injection protection (`--`), minimal `env`, timeout, and `maxBuffer`.",
        },
        requirements: {
          ar: [
            "التحقق من أن `fileName` يطابق اسم ملف بسيطًا (`/^[a-zA-Z0-9._-]+$/`) وحلّه داخل `baseDir` مع التحقق من البادئة.",
            "استخدام `execFile(\"sha256sum\", [\"--\", resolvedPath], { shell: false, timeout: 5000, maxBuffer: 4096, signal, env: { PATH: ... } })`.",
            "استخراج التجزئة السداسية عشرية (`64` حرفًا) والتحقق من صحتها قبل إرجاعها.",
          ],
          en: [
            "Validate `fileName` against a strict filename pattern (`/^[a-zA-Z0-9._-]+$/`) and verify the resolved path stays inside `baseDir`.",
            "Call `execFile(\"sha256sum\", [\"--\", resolvedPath], { shell: false, timeout: 5000, maxBuffer: 4096, signal, env: { PATH: ... } })`.",
            "Extract and validate the 64-char hex digest before returning.",
          ],
        },
        hint: {
          ar: "استخدم `path.resolve(baseDir, fileName)` وتأكد من أن النتيجة تبدأ بـ`path.resolve(baseDir) + path.sep`، وملاحظة إضافية: في الإنتاج يمكنك أيضًا حساب SHA-256 مباشرةً بـ`node:crypto` دون إطلاق عملية فرعية أصلًا!",
          en: "Verify `resolvedPath.startsWith(path.resolve(baseDir) + path.sep)`. Bonus production insight: for hashing itself, `node:crypto` avoids spawning any child process at all!",
        },
        solution: {
          language: "typescript",
          code: `import { execFile as execFileCb } from "node:child_process";
import path from "node:path";
import { promisify } from "node:util";

const execFile = promisify(execFileCb);
const SAFE_FILENAME = /^[a-zA-Z0-9._-]+$/;
const SHA256_HEX = /^[a-f0-9]{64}$/;

export async function computeFileSha256(
  baseDir: string,
  fileName: string,
  signal?: AbortSignal,
): Promise<string> {
  if (!SAFE_FILENAME.test(fileName) || fileName === "." || fileName === "..") {
    throw new Error("Invalid file name");
  }

  const root = path.resolve(baseDir);
  const resolved = path.resolve(root, fileName);
  if (!resolved.startsWith(root + path.sep)) {
    throw new Error("Path traversal attempt rejected");
  }

  const { stdout } = await execFile("sha256sum", ["--", resolved], {
    shell: false,
    timeout: 5_000,
    maxBuffer: 4_096,
    signal,
    env: {
      PATH: process.env.PATH ?? "/usr/bin:/bin",
      LC_ALL: "C",
    },
  });

  const digest = stdout.trim().split(/\\s+/)[0] ?? "";
  if (!SHA256_HEX.test(digest)) {
    throw new Error("Unexpected sha256sum output");
  }

  return digest;
}`,
          explanation: {
            ar: "تغلق الدالة جميع ثغرات السلسلة النصية: تمنع حقن الصدفة (`shell: false` ومصفوفة معاملات)، وتمنع اجتياز المسار (`startsWith(root + path.sep)`), وتمنع حقن الخيارات (`--`)، وتحصر بيئة العملية الفرعية بـ`PATH` فقط.",
            en: "This eliminates shell injection (`shell: false` + arg array), path traversal (`startsWith(root + path.sep)`), flag injection (`--`), and secret inheritance via a minimal `env`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تحقّق من كل متغيرات `process.env` مرة واحدة عند الإقلاع (`Fail-Fast`) وجمّد كائن الإعدادات، واستخدم `--env-file-if-exists=.env` في Node.js 22 دون إدخال أسرار إلى Git.",
      "نقّح جميع الأسرار (`[REDACTED]`) قبل كتابة أي سجل، ولا تُورّث `process.env` كاملًا إلى العمليات الفرعية.",
      "استخدم دائمًا `execFile` أو `spawn` بمصفوفة معاملات و`shell: false` مع `--` وقائمة سماح ومهلة `timeout`، وتجنّب `exec` تمامًا مع مدخلات المستخدم.",
      "لا تنفّذ شيفرة المستخدم غير الموثوقة أبدًا داخل عملية Node.js الرئيسية (بما في ذلك `eval` و`node:vm`)؛ اعزلها في حاوية أو MicroVM منفصلة.",
      "التقط `SIGTERM` و`SIGINT` لتنفيذ إغلاق رشيق بـ`server.close()` و`server.closeIdleConnections()` وتصريف الموارد ومؤقت أمان `.unref()`.",
    ],
    takeawaysEn: [
      "Validate `process.env` once at startup (fail-fast), freeze the typed config, and leverage Node.js 22's `--env-file-if-exists=.env` while keeping secrets out of Git.",
      "Always redact secrets before logging and pass minimal `env` objects to child processes so credentials never leak across process boundaries.",
      "Use `execFile` or `spawn` with argument arrays, `shell: false`, `--`, input allowlists, and `timeout`—never pass user input to `exec()`.",
      "Never run untrusted user code inside the main Node.js process (`eval`, `new Function`, or `node:vm`); isolate it in a dedicated container or microVM runner.",
      "Handle `SIGTERM` and `SIGINT` with `server.close()`, `server.closeIdleConnections()`, resource teardown, and a `.unref()` timeout failsafe.",
    ],
    glossary: [
      {
        term: "Fail-Fast Startup Validation",
        definition: {
          ar: "نمط التحقق الفوري من جميع متغيرات البيئة والإعدادات قبل بدء الخادم وإنهاء العملية فورًا عند نقص أو خطأ أي إعداد.",
          en: "Validating every required environment variable at process boot and exiting immediately on misconfiguration before accepting traffic.",
        },
      },
      {
        term: "--env-file / --env-file-if-exists",
        definition: {
          ar: "أعلام مدمجة في Node.js 22 لتحميل متغيرات البيئة من ملف `.env` محليًا دون الحاجة لمكتبات خارجية.",
          en: "Native Node.js 22 CLI flags that load environment variables from a `.env` file without external packages.",
        },
      },
      {
        term: "OS Command Injection (CWE-78)",
        definition: {
          ar: "ثغرة أمنية خطيرة تحدث عند تمرير مدخل غير موثوق إلى صدفة النظام عبر `exec` أو `shell: true` مما يسمح بتنفيذ أوامر اعتباطية.",
          en: "A critical vulnerability where untrusted input reaches an OS shell (e.g., `exec()` or `shell: true`), enabling arbitrary command execution.",
        },
      },
      {
        term: "execFile / spawn",
        definition: {
          ar: "دالتان في `node:child_process` تشغّلان الملف التنفيذي مباشرةً بمصفوفة معاملات دون صدفة (`shell: false`) لمنع حقن الأوامر.",
          en: "`node:child_process` APIs that execute a binary directly with an argument array (`shell: false`), preventing shell metacharacter interpretation.",
        },
      },
      {
        term: "Graceful Shutdown",
        definition: {
          ar: "إجراء منظم عند استقبال `SIGTERM`/`SIGINT` يوقف قبول اتصالات جديدة ويُتم الطلبات الجارية ويغلق قواعد البيانات قبل إنهاء العملية.",
          en: "An orderly termination sequence on `SIGTERM`/`SIGINT` that stops new traffic, drains in-flight requests, and closes pools cleanly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// production-bootstrap-demo.mjs (Run: node --env-file-if-exists=.env production-bootstrap-demo.mjs)
import { createServer } from "node:http";
import { execFile as execFileCb } from "node:child_process";
import { promisify } from "node:util";

const execFile = promisify(execFileCb);

// 1) Strict startup config validation (fail-fast)
function loadConfig(env = process.env) {
  const port = Number(env.PORT ?? "3000");
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error("Invalid PORT environment variable");
  }
  const secret = env.APP_SECRET;\n  if (!secret) throw new Error("APP_SECRET is required (no default secret, ever)");
  if (secret.length < 32) {
    throw new Error("APP_SECRET must be at least 32 characters");
  }
  return Object.freeze({ port, secret });
}

const config = loadConfig();
console.log("Boot config:", { port: config.port, secret: "[REDACTED]" });

// 2) Safe child process call (no shell, minimal env, timeout)
const { stdout: nodeVersion } = await execFile(process.execPath, ["--version"], {
  shell: false,
  timeout: 3_000,
  maxBuffer: 1024,
  env: { PATH: process.env.PATH ?? "/usr/bin:/bin" },
});

// 3) HTTP server with graceful SIGTERM/SIGINT shutdown
const shutdownController = new AbortController();
const server = createServer((req, res) => {
  res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
  res.end(JSON.stringify({ ok: true, runtime: nodeVersion.trim() }));
});

let shuttingDown = false;
async function shutdown(signal) {
  if (shuttingDown) return;
  shuttingDown = true;
  console.log(\`Received \${signal}, draining connections...\`);

  const forceTimer = setTimeout(() => process.exit(1), 10_000);
  forceTimer.unref();

  shutdownController.abort();
  server.closeIdleConnections();
  await new Promise((resolve) => server.close(resolve));
  clearTimeout(forceTimer);
  process.exitCode = 0;
}

process.once("SIGTERM", () => void shutdown("SIGTERM"));
process.once("SIGINT", () => void shutdown("SIGINT"));

server.listen(config.port, "127.0.0.1", () => {
  console.log(\`Server listening on http://127.0.0.1:\${config.port}\`);
});`,
    quiz: [
      {
        questionAr:
          "لماذا تُعدّ `execFile('git', ['status', '--', target], { shell: false })` آمنةً ضد حقن الصدفة مقارنةً بـ`exec(\`git status \${target}\`)`؟",
        questionEn:
          "Why is `execFile('git', ['status', '--', target], { shell: false })` safe against shell command injection compared to `exec(\`git status \${target}\`)`?",
        optionsAr: [
          "لأن `execFile` تحذف جميع الفواصل المنقوطة تلقائيًا من النص قبل إرساله للصدفة.",
          "لأن `execFile` مع `shell: false` تستدعي الملف التنفيذي مباشرةً وتمرّر كل عنصر كمعامل حرفي دون تشغيل `/bin/sh`، كما يمنع `--` حقن الخيارات.",
          "لأن `execFile` تعمل داخل متصفح المستخدم لا على الخادم.",
          "لأن `exec` لا تدعم نظام Linux.",
        ],
        optionsEn: [
          "Because `execFile` strips semicolons from strings before invoking `/bin/sh`.",
          "Because `execFile` with `shell: false` invokes the binary directly with literal argument elements without spawning a shell, and `--` prevents flag injection.",
          "Because `execFile` runs in the client browser instead of the server.",
          "Because `exec` is unsupported on Linux.",
        ],
        answer: 1,
        explanationAr:
          "عدم تشغيل الصدفة يعني أن محارف مثل `;` و`|` و`$()` تُعامل كحروف عادية ضمن المعامل لا كأوامر قابلة للتنفيذ، ويمنع `--` تفسير المعاملات التي تبدأ بشرطة كخيارات للأداة.",
        explanationEn:
          "Bypassing the OS shell ensures metacharacters like `;`, `|`, and `$()` are passed literally as argument strings rather than executed, while `--` stops option-flag injection.",
      },
      {
        questionAr:
          "تريد منصتك التعليمية تشغيل شيفرة JavaScript يكتبها الطلاب وعرض مخرجاتها. ما القرار المعماري الآمن؟",
        questionEn:
          "Your learning platform needs to execute student-submitted JavaScript and return its output. Which architecture is secure?",
        optionsAr: [
          "تنفيذها داخل مسار API الرئيسي عبر `vm.runInNewContext(code)` لأن `node:vm` يعزلها تمامًا.",
          "تنفيذها بـ`new Function(code)()` مع حظر كلمة `process` باستخدام `regex`.",
          "عدم تنفيذ شيفرة المستخدم داخل عملية Backend الرئيسية مطلقًا، بل تفويضها إلى بيئة عزل خارجية (حاوية/MicroVM بلا شبكة وبحدود ذاكرة ومعالج ووقت).",
          "تنفيذها عبر `exec(\`node -e \${code}\`)` مباشرةً على الخادم.",
        ],
        optionsEn: [
          "Run it inside the main API handler with `vm.runInNewContext(code)` since `node:vm` is a security sandbox.",
          "Run it with `new Function(code)()` after blocking the word `process` via regex.",
          "Never execute untrusted user code inside the main Node.js backend process; delegate it to an isolated container/microVM boundary with no network and strict CPU/RAM/time limits.",
          "Execute it directly on the host with `exec(\`node -e \${code}\`)`.",
        ],
        answer: 2,
        explanationAr:
          "توثيق Node.js يحذّر صراحةً أن `node:vm` ليس صندوق عزل أمني ويمكن الهروب منه للوصول إلى `process.env` ونظام الملفات؛ لذا يجب عزل شيفرة المستخدم خارج عملية الخادم تمامًا.",
        explanationEn:
          "Node.js explicitly states that `node:vm` is not a security sandbox and can be escaped; untrusted code must always run in an isolated external sandbox boundary.",
      },
      {
        questionAr:
          "ما السلوك الصحيح أمنيًا وتشغيليًا عند التحقق من `process.env` أثناء إقلاع خادم Node.js 22؟",
        questionEn:
          "What is the secure and operationally sound pattern for `process.env` handling when booting a Node.js 22 server?",
        optionsAr: [
          "حفظ ملف `.env` الحقيقي داخل Git لتسهيل النشر، وطباعة `process.env` كاملًا عند الإقلاع.",
          "قراءة `process.env` عشوائيًا داخل المعالجات وتعيين كلمة مرور افتراضية ثابتة إن غابت.",
          "التحقق الصارم عند الإقلاع (`Fail-Fast`)، وحفظ `.env.example` فقط في Git، وتنقيح الأسرار بـ`[REDACTED]` في السجلات.",
          "تعطيل `process.env` وتخزين الأسرار داخل ملف `config.json` عام في المستودع.",
        ],
        optionsEn: [
          "Commit the real `.env` file to Git for convenience and log full `process.env` on boot.",
          "Read `process.env` lazily inside route handlers with hardcoded fallback secrets.",
          "Validate all required env vars fail-fast at startup, commit only `.env.example` to Git, and redact secrets as `[REDACTED]` in logs.",
          "Store production secrets inside a tracked `config.json` file.",
        ],
        answer: 2,
        explanationAr:
          "الفشل السريع عند الإقلاع يكشف أخطاء التهيئة قبل استقبال أي طلب، وحفظ `.env.example` فقط مع تنقيح السجلات يمنع تسرب الأسرار.",
        explanationEn:
          "Fail-fast startup validation catches misconfiguration before serving traffic, while committing only `.env.example` and redacting logs protects secrets.",
      },
      {
        questionAr:
          "أثناء الإغلاق الرشيق (`Graceful Shutdown`) عند استقبال `SIGTERM`، لماذا نستدعي `forceTimer.unref()` على مؤقت الطوارئ؟",
        questionEn:
          "During graceful shutdown on `SIGTERM`, why do we call `.unref()` on the failsafe force-exit timer?",
        optionsAr: [
          "لإلغاء المؤقت فورًا قبل أن يعمل.",
          "حتى لا يُبقي مؤقت الطوارئ حلقة الأحداث قيد التشغيل بعد انتهاء إغلاق الخادم وقواعد البيانات بنجاح.",
          "لمضاعفة مهلة الإغلاق تلقائيًا عند وجود اتصالات نشطة.",
          "لتشغيل المؤقت داخل عملية فرعية منفصلة.",
        ],
        optionsEn: [
          "To cancel the timer immediately before it starts.",
          "So the failsafe timer itself does not keep the Event Loop alive once the server and database pools have already closed cleanly.",
          "To automatically double the timeout when requests are active.",
          "To run the timer inside a separate child process.",
        ],
        answer: 1,
        explanationAr:
          "استدعاء `.unref()` يسمح لـNode.js بالخروج فورًا بمجرد إغلاق الخادم والموارد، مع إبقاء المؤقت جاهزًا لفرض الخروج فقط إذا ظلّ هناك مورد عالق يُبقي حلقة الأحداث حيةً.",
        explanationEn:
          "`.unref()` allows Node.js to exit immediately once servers and pools close, while still firing to force-exit if a stalled handle keeps the Event Loop alive past the grace window.",
      },
    ],
  },
];
