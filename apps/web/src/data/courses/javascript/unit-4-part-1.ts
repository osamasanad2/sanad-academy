import type { CourseLesson } from "@/data/course-types";

export const jsUnit4Part1: CourseLesson[] = [
  {
    slug: "event-loop-microtasks",
    titleAr:
      "حلقة الأحداث والمهام الدقيقة: نموذج الخيط الواحد، المكدّس، الطوابير، والتوقيت",
    titleEn:
      "Event Loop & Microtasks: single-threaded runtime, call stack, queues, and timing",
    summaryAr:
      "كيف تنفّذ JavaScript عمليات غير متزامنة رغم أنها أحادية الخيط بالاستعانة بواجهات البيئة المضيفة، والفرق الدقيق بين مكدّس الاستدعاء (Call Stack) وطابور المهام الكبرى (Macrotask/Task Queue) وطابور المهام الدقيقة (Microtask Queue)، ومتى تحدث فرصة التصيير (Rendering Opportunity)، ولماذا يسبق `Promise.resolve().then(...)` دائمًا `setTimeout(fn, 0)`، وخطر تجويع المهام الدقيقة مع ألغاز تتبّع خطوة بخطوة.",
    summaryEn:
      "How single-threaded JavaScript achieves non-blocking concurrency via host APIs, the Call Stack vs Macrotask (Task) queue vs Microtask queue (`Promise.then`, `queueMicrotask`), rendering opportunity timing, why `Promise.resolve().then(...)` always beats `setTimeout(fn, 0)`, microtask starvation warnings, and step-by-step execution-order trace puzzles.",
    duration: "95 دقيقة",
    source:
      "https://html.spec.whatwg.org/multipage/webappapis.html#event-loops",
    prerequisitesAr: [
      "الوحدة الأولى والثانية: الدوال، الإغلاقات (Closures)، سياقات التنفيذ، وبنية الكائنات.",
    ],
    prerequisitesEn: [
      "Units 1 and 2: functions, closures, execution contexts, and object fundamentals.",
    ],
    objectivesAr: [
      "تفسير كيف يعمل محرّك JavaScript أحادي الخيط بالتكامل مع واجهات البيئة المضيفة (Host APIs) ومبدأ Run-to-Completion.",
      "التمييز الدقيق بين مكدّس الاستدعاء، وطابور المهام الكبرى (Tasks)، وطابور المهام الدقيقة (Microtasks)، وموعد فرصة التصيير.",
      "توقّع ترتيب تنفيذ أي شيفرة تمزج بين الكود المتزامن و`queueMicrotask` و`Promise.then` و`setTimeout(fn, 0)`.",
      "تشخيص تجويع حلقة الأحداث (Microtask Starvation) وتفادي أنماط الجدولة التي تجمّد واجهة المستخدم.",
    ],
    objectivesEn: [
      "Explain how a single-threaded JavaScript engine cooperates with host APIs under the run-to-completion guarantee.",
      "Distinguish the Call Stack, Task (Macrotask) queue, Microtask queue, and rendering opportunity timing.",
      "Trace the exact execution order of code mixing synchronous statements, `queueMicrotask`, `Promise.then`, and `setTimeout(fn, 0)`.",
      "Recognize and prevent microtask starvation that freezes rendering and macrotask processing.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "محرّك أحادي الخيط وواجهات البيئة المضيفة ومبدأ Run-to-Completion",
          en: "Single-threaded runtime, host APIs, and run-to-completion",
        },
        paragraphs: {
          ar: [
            "ينفّذ محرّك JavaScript (وفق معيار **ECMA-262**) شيفرة كل وكيل (**Agent**) على **خيط تنفيذ رئيسي واحد** يمتلك **مكدّس استدعاء (Call Stack)** واحدًا فقط. أي أنه في أي لحظة زمنية لا يمكن لدالتَين من JavaScript أن تعملا معًا بالتوازي على الخيط نفسه. كما يضمن المحرّك مبدأ **Run-to-Completion**: بمجرد بدء تشغيل دالة، لا يمكن مقاطعتها في منتصفها لتشغيل ردّ نداء (callback) آخر إلا بعد عودة المكدّس فارغًا.",
            "إذن كيف لا تتجمّد التطبيقات عند انتظار مؤقّت أو طلب شبكة؟ السر أن **البيئة المضيفة (Host Environment)** — المتصفح عبر Web APIs أو Node.js عبر libuv — تتولّى العمليات البطيئة في خيوط أو آليات نظام تشغيل منفصلة. عندما تستدعي `setTimeout(cb, 100)` يسجّل المضيف المؤقّت خارج المكدّس ثم يعود فورًا، وبعد انقضاء المهلة يضع ردّ النداء `cb` داخل **طابور المهام** لينتظر حتى يفرغ مكدّس الاستدعاء.",
            "تقع **حلقة الأحداث (Event Loop)** — الموصوفة في معيار **WHATWG HTML Living Standard** لا في ECMA-262 وحده — دور الوسيط بين المكدّس والطوابير: تراقب فراغ المكدّس، وتستفرغ طابور المهام الدقيقة كاملًا، ثم تختار المهمة التالية وتدفعها إلى المكدّس.",
          ],
          en: [
            "Under **ECMA-262**, a JavaScript **Agent** runs script code on a **single main thread** with a single **Call Stack**. Two JavaScript functions never execute simultaneously on the same thread. The engine also guarantees **run-to-completion**: once a function frame starts, no callback can preempt it mid-execution until the stack unwinds back to empty.",
            "Non-blocking I/O and timers work because the **host environment** — browser Web APIs or Node.js via libuv — offloads waiting to OS primitives or background threads. Calling `setTimeout(cb, 100)` registers a timer with the host and returns immediately; when the delay expires, the host enqueues `cb` onto a **task queue** rather than interrupting running code.",
            "The **Event Loop** (formally specified in the **WHATWG HTML Living Standard**, complementing ECMA-262's Job Queues) coordinates the stack and queues: it drains microtasks whenever the stack empties, decides whether a rendering opportunity is due, and picks the next macrotask to execute.",
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "تسمية المعيار: Jobs مقابل Microtasks",
            en: "Spec terminology: Jobs vs Microtasks",
          },
          body: {
            ar: "يستخدم معيار ECMA-262 مصطلح **Promise Jobs** و**Job Queue**، بينما يوحّد معيار HTML ذلك مع `queueMicrotask()` و`MutationObserver` ضمن **Microtask Queue**. في Node.js توجد أيضًا `process.nextTick` التي تُفرَغ في طابور خاص يسبق حتى مهام Promises الدقيقة.",
            en: "ECMA-262 calls them **Promise Jobs** on a **Job Queue**, while the HTML spec unifies them with `queueMicrotask()` and `MutationObserver` in the **Microtask Queue**. Node.js additionally exposes `process.nextTick`, which drains even before Promise microtasks.",
          },
        },
      },
      {
        title: {
          ar: "طابور المهام الكبرى (Macrotasks) مقابل طابور المهام الدقيقة (Microtasks) وفرصة التصيير",
          en: "Macrotask (Task) queue vs Microtask queue and rendering opportunity timing",
        },
        paragraphs: {
          ar: [
            "في كل دورة من حلقة الأحداث في المتصفح تسحب الحلقة **مهمة كبرى (Task / Macrotask) واحدة فقط** من طابور المهام (مثل تنفيذ `<script>`، أو ردّ نداء `setTimeout`/`setInterval`، أو حدث مستخدم مثل النقر، أو استجابة I/O). بعد انتهاء تلك المهمة وخلوّ مكدّس الاستدعاء، تُجري الحلقة فورًا **نقطة تفتيش المهام الدقيقة (Microtask Checkpoint)**.",
            "خلال نقطة التفتيش، تُفرَغ **جميع** المهام الدقيقة الموجودة في **Microtask Queue** — بما في ذلك أي مهمة دقيقة جديدة أضافتها مهمة دقيقة أخرى أثناء التفريغ — إلى أن يصبح الطابور فارغًا تمامًا. تشمل المهام الدقيقة ردود نداء `Promise.prototype.then/catch/finally`، واستكمال الدوال بعد `await`، و`queueMicrotask(fn)`، و`MutationObserver`.",
            "هنا يظهر الفارق الحاسم في **فرصة التصيير (Rendering Opportunity)**: لا يستطيع المتصفح حساب التخطيط (Layout) أو رسم البكسلات (Paint) أو تشغيل `requestAnimationFrame` **إلا بعد فراغ طابور المهام الدقيقة**! لذلك فإن تحديث حالة واجهة المستخدم داخل `Promise.then` يُرى قبل الإطار التالي، بينما حشر عمل ثقيل أو لا نهائي في المهام الدقيقة يؤخّر التصيير كليًا.",
          ],
          en: [
            "Each turn of the browser event loop pulls **exactly one Task (Macrotask)** from a task queue — such as running a `<script>`, firing a `setTimeout`/`setInterval` callback, handling a click event, or processing I/O. As soon as that task finishes and the Call Stack is empty, the loop immediately performs a **microtask checkpoint**.",
            "During that checkpoint, the engine drains **every** job currently in the **Microtask Queue** — including any new microtasks enqueued while draining — until the queue is completely empty. Microtasks include `Promise.prototype.then/catch/finally` reactions, post-`await` continuations, `queueMicrotask(fn)`, and `MutationObserver` callbacks.",
            "This directly governs **rendering opportunity timing**: in browsers, style calculation, layout, paint, and `requestAnimationFrame` callbacks can only run **after the microtask checkpoint completes**. Consequently, microtasks scheduled before paint are reflected in the upcoming frame, whereas endless microtasks block rendering altogether.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة مهام Macrotask مقابل Microtask مقابل التصيير",
            en: "Macrotasks vs Microtasks vs Rendering steps",
          },
          headers: {
            ar: [
              "الفئة",
              "أمثلة شائعة",
              "عدد التنفيذ لكل دورة",
              "العلاقة بالتصيير",
            ],
            en: [
              "Category",
              "Common sources",
              "Executed per loop turn",
              "Relation to rendering",
            ],
          },
          rows: [
            {
              cellsAr: [
                "متزامن (Call Stack)",
                "الشيفرة العليا، استدعاءات الدوال المباشرة",
                "حتى يفرغ المكدّس تمامًا",
                "يمنع التصيير حتى ينتهي",
              ],
              cellsEn: [
                "Synchronous (Call Stack)",
                "Top-level script, direct calls",
                "Runs until stack empties",
                "Blocks rendering until done",
              ],
            },
            {
              cellsAr: [
                "مهام دقيقة (Microtasks)",
                "Promise.then/catch/finally، queueMicrotask، await، MutationObserver",
                "تُفرَغ كلها بما فيها المضافة أثناء التفريغ",
                "تسبق فرصة التصيير دائمًا",
              ],
              cellsEn: [
                "Microtasks",
                "Promise.then/catch/finally, queueMicrotask, await, MutationObserver",
                "All drained, incl. newly queued",
                "Always before rendering",
              ],
            },
            {
              cellsAr: [
                "مهام كبرى (Macrotasks / Tasks)",
                "setTimeout، setInterval، أحداث DOM، MessageChannel",
                "مهمة واحدة لكل دورة ثم نقطة تفتيش دقيقة",
                "قد يتبعها تصيير بعد تفريغ الدقيقة",
              ],
              cellsEn: [
                "Tasks (Macrotasks)",
                "setTimeout, setInterval, UI events, MessageChannel",
                "One per turn, then microtask checkpoint",
                "Rendering may follow after microtasks",
              ],
            },
            {
              cellsAr: [
                "فرصة التصيير (Rendering)",
                "requestAnimationFrame، Style، Layout، Paint",
                "مرة لكل إطار (~16.6ms عند 60Hz) إن لزم",
                "تتأخر إذا استمر المكدّس أو الدقيقة",
              ],
              cellsEn: [
                "Rendering opportunity",
                "requestAnimationFrame, Style, Layout, Paint",
                "Up to once per frame (~16.6ms @ 60Hz)",
                "Starved if stack or microtasks stay busy",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "لماذا يسبق `Promise.resolve().then(...)` دائمًا `setTimeout(fn, 0)`؟",
          en: "Why `Promise.resolve().then(...)` always runs before `setTimeout(fn, 0)`",
        },
        paragraphs: {
          ar: [
            "القيمة `0` في `setTimeout(fn, 0)` لا تعني «نفّذ الآن فورًا»؛ بل تعني «جدول ردّ النداء كمهمة كبرى (Task) في أقرب فرصة ممكنة بعد انتهاء الشيفرة الحالية وجميع المهام الدقيقة المعلّقة». علاوة على ذلك، ينصّ معيار HTML على أنه عند تداخل المؤقّتات لأكثر من 5 مستويات يُفرض حدّ أدنى قدره **4 مللي ثانية** (`clamping`) لمنع استنزاف المعالج.",
            "بالمقابل، استدعاء `Promise.resolve().then(fn)` أو `queueMicrotask(fn)` يضع `fn` في **طابور المهام الدقيقة** الخاص بالدورة الحالية نفسها. وبما أن نقطة تفتيش المهام الدقيقة تُنفَّذ قبل أن تنتقل حلقة الأحداث إلى المهمة الكبرى التالية، فإن `fn` سيعمل حتمًا قبل `setTimeout(fn, 0)` حتى لو كُتب `setTimeout` قبل السطر الخاص بالوعد!",
          ],
          en: [
            "The `0` in `setTimeout(fn, 0)` does not mean “execute immediately.” It means “enqueue a **Task (Macrotask)** to run on a future turn after the current script and all pending microtasks finish.” Furthermore, per the HTML timers spec, nested timers beyond depth 5 are **clamped to at least 4ms** to avoid burning CPU cycles.",
            "By contrast, `Promise.resolve().then(fn)` and `queueMicrotask(fn)` enqueue onto the **Microtask Queue** of the current turn. Because the microtask checkpoint completes before the event loop ever dequeues the next macrotask, those microtasks always beat `setTimeout(fn, 0)` — even when `setTimeout` appears earlier in source order.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `console.log("1: sync start");

setTimeout(() => console.log("2: setTimeout 0"), 0);

Promise.resolve().then(() => {
  console.log("3: promise then");
  queueMicrotask(() => console.log("4: nested microtask"));
});

queueMicrotask(() => console.log("5: queueMicrotask"));

console.log("6: sync end");`,
          explanation: {
            ar: "المتزامن أولًا (`1` ثم `6`)، ثم تفريغ المهام الدقيقة (`3` ثم `5` ثم `4` المضافة أثناء التفريغ)، وأخيرًا المهمة الكبرى (`2`).",
            en: "Synchronous code runs first (`1`, `6`), then the microtask checkpoint drains (`3`, `5`, and the nested `4`), and finally the macrotask (`2`).",
          },
          expectedOutput: `1: sync start
6: sync end
3: promise then
5: queueMicrotask
4: nested microtask
2: setTimeout 0`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير حرج: تجويع المهام الدقيقة (Microtask Starvation)",
            en: "Critical warning: Microtask starvation",
          },
          body: {
            ar: "إذا أعادت مهمة دقيقة جدولة مهمة دقيقة أخرى بلا شرط توقّف (مثل `function spin() { queueMicrotask(spin); }`) فلن يفرغ طابور المهام الدقيقة أبدًا. النتيجة: تتجمّد جميع المؤقّتات (`setTimeout`) وأحداث المستخدم وفرص التصيير كليًا لأن الحلقة عالقة في نقطة التفتيش! عند الحاجة لتقسيم عمل طويل مع السماح بالتصيير، استخدم مهمة كبرى (`setTimeout(step, 0)`).",
            en: "If a microtask unconditionally queues another microtask (e.g., `function spin() { queueMicrotask(spin); }`), the microtask queue never empties. Timers, user input, and rendering freeze indefinitely because the loop never leaves the checkpoint. To yield to painting and input, schedule a macrotask (`setTimeout(step, 0)`) instead.",
          },
        },
      },
      {
        title: {
          ar: "لغز تتبّع خطوة بخطوة (Execution-Order Trace Puzzle)",
          en: "Step-by-step execution-order trace puzzle",
        },
        paragraphs: {
          ar: [
            "لاختبار فهمك العميق، تتبّع الشيفرة التالية كالمحرّك تمامًا: تذكّر أن **الدالة المنفِّذة `new Promise((resolve) => { ... })` تعمل متزامنةً فورًا**؛ أما ردّ النداء داخل `.then()` فهو الذي يُجدوَل كمهمة دقيقة فقط عند استدعاء `resolve()`.",
            "لاحظ أيضًا أن `setTimeout` الأول يضيف مهمة دقيقة داخله: عند تشغيل تلك المهمة الكبرى لاحقًا، ستُفرَغ مهمتها الدقيقة **فور انتهائها** وقبل بدء `setTimeout` الثاني! هذه قاعدة ذهبية: لكل مهمة كبرى نقطة تفتيش دقيقة خاصة بها.",
          ],
          en: [
            "Trace the following puzzle like the engine: remember that the **`Promise` executor function runs synchronously** right when `new Promise(...)` is called; only the `.then()` reaction is scheduled as a microtask once `resolve()` executes.",
            "Also watch the first `setTimeout`: when that macrotask runs, it enqueues a microtask. That microtask drains **immediately after the first timer finishes**, before the second `setTimeout` ever starts. Golden rule: every macrotask gets its own microtask checkpoint.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `console.log("A");

setTimeout(() => {
  console.log("B");
  Promise.resolve().then(() => console.log("C"));
}, 0);

setTimeout(() => console.log("D"), 0);

new Promise((resolve) => {
  console.log("E");
  resolve();
  console.log("F");
}).then(() => console.log("G"));

console.log("H");`,
          explanation: {
            ar: "المتزامن: `A` ثم `E` ثم `F` ثم `H` (منفّذ الوعد متزامن!). نقطة التفتيش الأولى: `G`. المهمة الكبرى الأولى: `B`، وتُفرَغ مهمتها الدقيقة `C` فورًا قبل المهمة الكبرى الثانية `D`.",
            en: "Sync: `A`, `E`, `F`, `H` (executor is sync). Checkpoint 1: `G`. Task 1: `B`, immediately followed by its microtask `C`, before Task 2 runs `D`.",
          },
          expectedOutput: `A
E
F
H
G
B
C
D`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتقاد أن `new Promise((resolve) => ...)` غير متزامن كله",
          en: "Assuming the `new Promise` executor runs asynchronously",
        },
        body: {
          ar: "جسم دالة المنفِّذ (Executor) يعمل **متزامنًا** داخل `Call Stack` عند الإنشاء. غير المتزامن فقط هو ردود الفعل المسجَّلة عبر `.then`/`.catch`/`.finally`.",
          en: "The executor callback runs **synchronously** on the Call Stack during construction. Only handlers attached via `.then`/`.catch`/`.finally` run asynchronously as microtasks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `setTimeout(fn, 0)` ليكون آخر شيء في كل الحالات",
          en: "Using `setTimeout(fn, 0)` as a brittle ordering hack",
        },
        body: {
          ar: "الاعتماد على توقيت المؤقّتات لفرض ترتيب الأعمال يجعل الشيفرة هشّة وعرضةً لظروف السباق (Race Conditions). استخدم سلاسل `Promise` أو `async/await` للتعبير الصريح عن التبعيات.",
          en: "Relying on timer delays to enforce ordering creates flaky race conditions. Express dependencies explicitly with Promises or `async/await`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حل لغز ترتيب تنفيذ متداخل",
          en: "Exercise 1: Trace a nested microtask + macrotask puzzle",
        },
        prompt: {
          ar: "توقّع مخرج الشيفرة التالية بدقة قبل تشغيلها: وعد يُنشئ `setTimeout`، و`setTimeout` آخر يطلق `Promise.resolve().then(...)` و`queueMicrotask`. ثم تحقّق من الترتيب في الطرفية.",
          en: "Predict the exact output before running a script combining a Promise queuing a timer and a timer queuing both a Promise reaction and `queueMicrotask`. Then run it to verify.",
        },
        hint: {
          ar: "تذكّر FIFO داخل كل طابور، وأن المهمة الدقيقة المضافة أثناء المهمة الكبرى تسبق المهمة الكبرى التالية.",
          en: "Remember FIFO inside each queue, and that microtasks queued inside a macrotask run before the next macrotask.",
        },
        solution: {
          language: "JavaScript",
          code: `console.log("S1");
Promise.resolve().then(() => {
  console.log("M1");
  setTimeout(() => console.log("T2"), 0);
});
setTimeout(() => {
  console.log("T1");
  Promise.resolve().then(() => console.log("M2"));
  queueMicrotask(() => console.log("M3"));
}, 0);
console.log("S2");
// ترتيب متوقع: S1 وS2 وM1 وT1 وM2 وM3 وT2`,
          explanation: {
            ar: "`S1` و`S2` متزامنان؛ `M1` مهمة دقيقة تُجدوِل `T2` خلف `T1`؛ وعند تشغيل `T1` تُفرَغ `M2` ثم `M3` قبل بدء `T2`.",
            en: "`S1`, `S2` are sync; `M1` runs in checkpoint 1 and queues `T2` behind `T1`; after `T1`, both `M2` and `M3` drain before `T2` executes.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: التنازل للحلقة (Yielding) بدون تجويع",
          en: "Exercise 2: Chunked work yielding to the event loop",
        },
        prompt: {
          ar: "لديك 6 عناصر لمعالجتها على دفعات بحجم 2 مع إتاحة فرصة لبقية المهام الكبرى والتصيير بين كل دفعة وأخرى. اكتب دالة `processInChunks(items, size)` تستخدم `setTimeout(step, 0)` بدل `queueMicrotask`.",
          en: "Process 6 items in chunks of 2 while yielding to macrotasks and rendering between chunks. Implement `processInChunks(items, size)` using `setTimeout(step, 0)` instead of `queueMicrotask`.",
        },
        hint: {
          ar: "احتفظ بفهرس `i`، عالج `items.slice(i, i + size)`، ثم إن بقي عناصر جدول `setTimeout(step, 0)`.",
          en: "Track an index `i`, process `items.slice(i, i + size)`, and schedule `setTimeout(step, 0)` if more items remain.",
        },
        solution: {
          language: "JavaScript",
          code: `function processInChunks(items, size, onDone) {
  let i = 0;
  function step() {
    const chunk = items.slice(i, i + size);
    console.log("chunk:", chunk);
    i += size;
    if (i < items.length) {
      setTimeout(step, 0);
    } else {
      onDone();
    }
  }
  step();
}

setTimeout(() => console.log("other macrotask ran!"), 0);
processInChunks([1, 2, 3, 4, 5, 6], 2, () => console.log("all done"));`,
          explanation: {
            ar: "استخدام `setTimeout(step, 0)` يسمح للمهمة الكبرى الأخرى (`other macrotask ran!`) بالعمل بين الدفعات دون تجويع.",
            en: "Scheduling each chunk with `setTimeout(step, 0)` lets other macrotasks run between chunks instead of starving the loop.",
          },
        },
      },
    ],
    takeawaysAr: [
      "JavaScript أحادية الخيط بمبدأ Run-to-Completion؛ التزامن غير الحاجب يأتي من واجهات البيئة المضيفة.",
      "كل دورة في حلقة الأحداث تشغّل مهمة كبرى واحدة ثم تُفرِغ **كامل** طابور المهام الدقيقة قبل التصيير أو المهمة التالية.",
      "المهام الدقيقة (`Promise.then`, `queueMicrotask`) تسبق دائمًا `setTimeout(fn, 0)`.",
      "تجنّب جدولة مهام دقيقة متكررة بلا حدّ حتى لا تسبّب Microtask Starvation وتجميد التطبيق.",
    ],
    takeawaysEn: [
      "JavaScript is single-threaded with run-to-completion semantics; non-blocking waiting comes from host APIs.",
      "Each event loop turn runs one macrotask and then drains the **entire** microtask queue before rendering or the next task.",
      "Microtasks (`Promise.then`, `queueMicrotask`) always execute before `setTimeout(fn, 0)`.",
      "Never recursively schedule unbounded microtasks — it starves rendering and macrotasks.",
    ],
    glossary: [
      {
        term: "Call Stack",
        definition: {
          ar: "بنية LIFO تحتفظ بسياقات التنفيذ النشطة؛ لا تسحب حلقة الأحداث مهام جديدة ما لم يكن فارغًا.",
          en: "LIFO structure tracking active execution contexts; the event loop waits until it is empty before dispatching queued work.",
        },
      },
      {
        term: "Microtask Queue",
        definition: {
          ar: "طابور عالي الأولوية لمهام مثل `Promise.then` و`queueMicrotask` يُفرَغ بالكامل بعد كل مهمة كبرى وقبل التصيير.",
          en: "High-priority queue for `Promise.then` and `queueMicrotask` callbacks, drained completely after each task and before rendering.",
        },
      },
      {
        term: "Microtask Starvation",
        definition: {
          ar: "حالة تمنع فيها المهام الدقيقة المتجدّدة باستمرار حلقة الأحداث من الوصول إلى التصيير أو المهام الكبرى.",
          en: "Condition where continuously queued microtasks prevent the event loop from reaching rendering or macrotasks.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `console.log("1: sync start");

setTimeout(() => {
  console.log("5: macrotask 1");
  Promise.resolve().then(() => console.log("6: microtask inside macrotask 1"));
}, 0);

setTimeout(() => {
  console.log("7: macrotask 2");
}, 0);

new Promise((resolve) => {
  console.log("2: promise executor (sync)");
  resolve();
}).then(() => {
  console.log("4: promise .then microtask");
});

queueMicrotask(() => {
  console.log("4b: queueMicrotask");
});

console.log("3: sync end");`,
    quiz: [
      {
        questionAr:
          "ما ترتيب الطباعة الدقيق لـ: `setTimeout(() => log('T'), 0); Promise.resolve().then(() => log('P')); log('S');`؟",
        questionEn:
          "What is the exact output order of `setTimeout(() => log('T'), 0); Promise.resolve().then(() => log('P')); log('S');`?",
        optionsAr: ["T, P, S", "S, T, P", "S, P, T", "P, S, T"],
        optionsEn: ["T, P, S", "S, T, P", "S, P, T", "P, S, T"],
        answer: 2,
        explanationAr:
          "يعمل المتزامن (`S`) أولًا، ثم يُفرَغ طابور المهام الدقيقة (`P`)، وأخيرًا المهمة الكبرى (`T`).",
        explanationEn:
          "Synchronous code (`S`) executes first, followed by the microtask checkpoint (`P`), and finally the macrotask (`T`).",
      },
      {
        questionAr:
          "متى يختار المتصفح إجراء فرصة التصيير (Rendering Opportunity) في دورة حلقة الأحداث؟",
        questionEn:
          "When can a browser perform a rendering opportunity during an event loop turn?",
        optionsAr: [
          "بعد تنفيذ مهمة كبرى وتفريغ طابور المهام الدقيقة بالكامل",
          "في منتصف تنفيذ دالة متزامنة إذا طال وقتها",
          "قبل تفريغ مهام `Promise.then` المعلّقة",
          "فقط عند استدعاء `setTimeout`",
        ],
        optionsEn: [
          "After a macrotask finishes and the microtask queue is completely drained",
          "Mid-way through a long synchronous function",
          "Before pending `Promise.then` microtasks run",
          "Only when `setTimeout` is invoked",
        ],
        answer: 0,
        explanationAr:
          "يجب إكمال المهمة الكبرى الحالية وتفريغ جميع المهام الدقيقة قبل حساب التخطيط والرسم، ولهذا يسبّب تكرار المهام الدقيقة تجويع التصيير.",
        explanationEn:
          "Style, layout, and paint can only run after the current task finishes and the entire microtask queue drains.",
      },
      {
        questionAr:
          "ماذا يحدث عندما تستدعي دالة داخل `queueMicrotask` نفسها مجدّدًا دون شرط توقّف؟",
        questionEn:
          "What happens if a `queueMicrotask` callback unconditionally schedules itself again?",
        optionsAr: [
          "ينتقل المحرّك تلقائيًا لتنفيذها عبر `setTimeout`",
          "تتجاهل حلقة الأحداث التكرار بعد 5 مرّات",
          "يعمل التصيير طبيعيًا بالتوازي معها",
          "يحدث تجويع للمهام الدقيقة (Starvation) فتتجمّد المهام الكبرى والتصيير",
        ],
        optionsEn: [
          "The engine automatically downgrades it to `setTimeout`",
          "The loop drops duplicates after 5 iterations",
          "Rendering continues normally in parallel",
          "Microtask starvation freezes macrotasks and rendering",
        ],
        answer: 3,
        explanationAr:
          "تستمر نقطة تفتيش المهام الدقيقة حتى يفرغ الطابور تمامًا، فلا تصل الحلقة أبدًا إلى المهام الكبرى أو التصيير.",
        explanationEn:
          "The microtask checkpoint drains until empty, so an unbounded self-scheduling microtask blocks tasks and painting forever.",
      },
      {
        questionAr:
          "أي جزء من `new Promise((resolve) => { log('A'); resolve(); }).then(() => log('B'))` يعمل متزامنًا؟",
        questionEn:
          "Which part of `new Promise((resolve) => { log('A'); resolve(); }).then(() => log('B'))` runs synchronously?",
        optionsAr: [
          "لا شيء؛ كلاهما يعمل كمهمة كبرى",
          "جسم المنفِّذ (`log('A')`) فقط؛ أما `log('B')` فمهمة دقيقة",
          "`log('B')` فقط",
          "كلاهما يعمل متزامنًا",
        ],
        optionsEn: [
          "Neither; both run as macrotasks",
          "Only the executor body (`log('A')`); `log('B')` is a microtask",
          "Only `log('B')`",
          "Both execute synchronously",
        ],
        answer: 1,
        explanationAr:
          "دالة المنفِّذ تُستدعى فورًا عند بناء الوعد داخل المكدّس، بينما ردّ الفعل داخل `.then` يُجدوَل دائمًا في طابور المهام الدقيقة.",
        explanationEn:
          "The executor runs immediately on the Call Stack during construction, while `.then` reactions are always queued as microtasks.",
      },
    ],
  },
  {
    slug: "promises-internals",
    titleAr:
      "بنية الوعود الداخلية (Promises): آلة الحالات، التسلسل، المجمِّعات، وأدوات المساعدة",
    titleEn:
      "Promises Internals: state machine, chaining, combinators, and practical helpers",
    summaryAr:
      "فهم آلة الحالات الصارمة للوعد (`pending` ← `fulfilled` أو `rejected`) وعدم قابلية التسوية للتغيير، وانتقال القيم والأخطاء عبر `then`/`catch`/`finally`، وكشف الرفض غير المعالَج، ومقارنة مجمِّعات الوعود الأربعة (`all`/`allSettled`/`race`/`any`)، وميزة `Promise.withResolvers()` (ES2024)، وبناء دالّتَي `delay(ms)` و`withTimeout(promise, ms)`.",
    summaryEn:
      "The Promise state machine (`pending` -> `fulfilled`/`rejected`, immutable settlement), `then`/`catch`/`finally` chaining and propagation, unhandled rejections, combinators comparison (`all`, `allSettled`, `race`, `any`), ES2024 `Promise.withResolvers()`, and `delay(ms)` / `withTimeout(promise, ms)` helpers.",
    duration: "80 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise",
    prerequisitesAr: [
      "الدرس السابق: حلقة الأحداث وطابور المهام الدقيقة (`Microtask Queue`).",
    ],
    prerequisitesEn: ["Previous lesson: Event Loop and the Microtask Queue."],
    objectivesAr: [
      "تفسير آلة حالات الوعد الداخلية (`[[PromiseState]]` و`[[PromiseResult]]`) وقاعدة التسوية غير القابلة للعكس.",
      "بناء سلاسل `then`/`catch`/`finally` صحيحة مع فهم انتشار القيم والأخطاء وكشف الرفض غير المعالَج.",
      "اختيار المجمِّع الأنسب (`Promise.all`, `allSettled`, `race`, `any`) بناءً على شرط النجاح والرفض وسلوك المصفوفة الفارغة.",
      "استخدام `Promise.withResolvers()` (ES2024) وكتابة دالّتَي `delay(ms)` و`withTimeout(promise, ms)` مع تنظيف المؤقّتات.",
    ],
    objectivesEn: [
      "Explain the Promise state machine (`[[PromiseState]]`, `[[PromiseResult]]`) and immutable one-time settlement.",
      "Chain `then`/`catch`/`finally` properly with accurate value/error propagation and unhandled rejection awareness.",
      "Choose between `Promise.all`, `allSettled`, `race`, and `any` based on settlement rules and empty-iterable behavior.",
      "Apply ES2024 `Promise.withResolvers()` and implement leak-free `delay(ms)` and `withTimeout(promise, ms)` helpers.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "آلة الحالات الداخلية وعدم قابلية التسوية للتغيير",
          en: "Promise state machine and immutable settlement",
        },
        paragraphs: {
          ar: [
            "وفق معيار **ECMA-262** يملك كل كائن `Promise` فتحات داخلية أبرزها **`[[PromiseState]]`** التي لا تأخذ إلا ثلاث حالات: **`pending`** (معلّق)، أو **`fulfilled`** (متحقّق)، أو **`rejected`** (مرفوض)، وفتحة **`[[PromiseResult]]`** التي تخزّن القيمة أو سبب الرفض. بمجرد انتقال الوعد من `pending` إلى `fulfilled` أو `rejected` يُقال إنه **مسوّى (`settled`)**، ويصبح مقفلًا للأبد: أي استدعاء لاحق لـ `resolve()` أو `reject()` يُتجاهَل بصمت ولا يغيّر الحالة أو النتيجة.",
            "ميّز المعيار بدقة بين **resolved** و**fulfilled**: إذا استدعيت `resolve(otherPromise)` فإن الوعد الخارجي يتبنّى مصير `otherPromise` (تُسمّى العملية *thenable unwrapping*)؛ فقد يظل `pending` أو ينتهي `rejected` إذا رُفض الوعد الداخلي!",
          ],
          en: [
            "Per **ECMA-262**, every `Promise` tracks internal slots including **`[[PromiseState]]`** — strictly one of **`pending`**, **`fulfilled`**, or **`rejected`** — and **`[[PromiseResult]]`** holding its value or rejection reason. Once a promise leaves `pending` it is **settled** and immutable forever: any subsequent `resolve()` or `reject()` call is silently ignored.",
            "The spec also distinguishes **resolved** from **fulfilled**: calling `resolve(otherPromise)` adopts `otherPromise`'s state (thenable unwrapping). The outer promise may remain `pending` or end up `rejected` if the inner promise rejects.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const p = new Promise((resolve, reject) => {
  resolve("first wins");
  resolve("ignored");
  reject(new Error("also ignored"));
});

p.then((value) => console.log("fulfilled with:", value));

// تبنّي وعد آخر عبر resolve()
const outer = new Promise((resolve) => {
  resolve(Promise.reject("inner failed"));
});
outer.catch((reason) => console.log("outer rejected:", reason));`,
          explanation: {
            ar: "التسوية الأولى تثبّت حالة الوعد نهائيًا. وعند تمرير وعد مرفوض إلى `resolve` يأخذ الوعد الخارجي حالة الرفض.",
            en: "The first settlement locks the promise permanently. Passing a rejected promise into `resolve` causes the outer promise to reject too.",
          },
          expectedOutput: `fulfilled with: first wins
outer rejected: inner failed`,
        },
      },
      {
        title: {
          ar: "سلاسل `then` / `catch` / `finally` وانتشار الأخطاء والرفض غير المعالَج",
          en: "Chaining `then`/`catch`/`finally`, propagation, and unhandled rejections",
        },
        paragraphs: {
          ar: [
            "كل استدعاء لـ `then()` أو `catch()` أو `finally()` يعيد **وعدًا جديدًا**؛ وهذا ما يتيح التسلسل (Chaining) المسطّح بدل تداخل ردود النداء. القيمة المُرجَعة من ردّ نداء `.then()` تُحقَّق الوعد الجديد بها (وإن كانت وعدًا فينتظره المحرّك)، وأي `throw` متزامن داخل `.then()` يحوّل الوعد الجديد فورًا إلى `rejected`.",
            "يمرّر غياب المعالج القيمة أو الخطأ تلقائيًا إلى الحلقة التالية (**Pass-through**). فعلى سبيل المثال، `catch(fn)` ليس سوى اختصار لـ `then(undefined, fn)`. أما `finally(cb)` فلا يستقبل أي معاملات ويمرّر القيمة أو الرفض الأصلي كما هو — إلا إذا رمى `cb` خطأً أو أعاد وعدًا مرفوضًا، فعندها يطغى الرفض الجديد.",
            "إذا رُفض وعد ولم يُربط به أي معالج رفض في نفس الدورة، يُبلّغ المضيف عن **رفض غير معالَج (`Unhandled Promise Rejection`)** عبر الحدث `unhandledrejection` في المتصفح (أو يوقف العملية في الإصدارات الحديثة من Node.js). لذلك اربط `.catch()` دائمًا أو تعامل مع الرفض عند مصدره.",
          ],
          en: [
            "Every call to `then()`, `catch()`, or `finally()` returns a **brand-new Promise**, enabling flat chains. Returning a value fulfills the next promise (and returning a Promise adopts it), while throwing synchronously rejects it.",
            "Omitted handlers trigger **pass-through** propagation: `catch(fn)` is simply `then(undefined, fn)`. `finally(cb)` receives no arguments and preserves the original value or rejection — unless `cb` itself throws or returns a rejected promise, in which case the new rejection overrides.",
            "When a promise rejects with no rejection handler attached before the end of the turn, the host emits an **unhandled rejection** (`unhandledrejection` event in browsers, process crash by default in modern Node.js). Always attach rejection handlers promptly.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `Promise.resolve(2)
  .then((x) => x * 3)          // 6
  .then(() => {
    throw new Error("boom");
  })
  .then((x) => x + 100)        // تُخطي (الخطأ يفقع)
  .catch((err) => {
    console.log("caught:", err.message);
    return 42;                 // يستعيد السلسلة
  })
  .finally(() => {
    console.log("cleanup runs either way");
    return 999;                // متجاهَل عند إكمال عادي
  })
  .then((finalVal) => console.log("final:", finalVal));`,
          explanation: {
            ar: "تخطّى الخطأ حلقة `.then` اللاحقة حتى التقطه `.catch` وأعاد القيمة `42` التي حافظت عليها `finally` رغم أنها أعادت `999`.",
            en: "The thrown error skips the next `.then`, is recovered to `42` by `.catch`, and `finally` preserves `42` while ignoring its own `999` return value.",
          },
          expectedOutput: `caught: boom
cleanup runs either way
final: 42`,
        },
      },
      {
        title: {
          ar: "مجمِّعات الوعود (Combinators) الأربعة",
          en: "Promise combinators compared",
        },
        paragraphs: {
          ar: [
            "توفر لغة JavaScript أربعة دوال ساكنة لتنسيق عدّة وعود متزامنة الإطلاق: **`Promise.all`** و**`Promise.allSettled`** و**`Promise.race`** و**`Promise.any`**. اختيار الدالة الصحيحة يحدّد سلوك تطبيقك عند الفشل الجزئي أو عندما تكون المصفوفة فارغة.",
            "لاحظ خصوصًا فرق المصفوفة الفارغة: `Promise.all([])` و`Promise.allSettled([])` يتحقّقان فورًا بـ `[]`، بينما `Promise.race([])` **يبقى معلّقًا للأبد**، و`Promise.any([])` يُرفض فورًا بخطأ `AggregateError`.",
          ],
          en: [
            "JavaScript provides four static combinators to coordinate concurrent promises: **`Promise.all`**, **`Promise.allSettled`**, **`Promise.race`**, and **`Promise.any`**. Picking the right one determines how partial failures and empty inputs behave.",
            "Pay special attention to empty iterables: `Promise.all([])` and `Promise.allSettled([])` fulfill immediately with `[]`, `Promise.race([])` **stays pending forever**, and `Promise.any([])` rejects immediately with an `AggregateError`.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة مجمِّعات الوعود القياسية",
            en: "Standard Promise combinators matrix",
          },
          headers: {
            ar: ["المجمِّع", "يتحقّق عندما", "يُرفض عندما", "سلوك `[]`"],
            en: ["Combinator", "Fulfills when", "Rejects when", "Empty `[]`"],
          },
          rows: [
            {
              cellsAr: [
                "Promise.all",
                "تتحقّق جميع الوعود (مصفوفة قيم)",
                "يُرفض أوّل وعد (Fail-fast)",
                "يتحقّق بـ `[]`",
              ],
              cellsEn: [
                "Promise.all",
                "All promises fulfill (array of values)",
                "Any promise rejects (fail-fast)",
                "Fulfills with `[]`",
              ],
            },
            {
              cellsAr: [
                "Promise.allSettled",
                "تُسَوّى كلها (حالات fulfilled/rejected)",
                "لا يُرفض أبدًا",
                "يتحقّق بـ `[]`",
              ],
              cellsEn: [
                "Promise.allSettled",
                "All settle (status objects)",
                "Never rejects",
                "Fulfills with `[]`",
              ],
            },
            {
              cellsAr: [
                "Promise.race",
                "أوّل وعد يُسَوّى إن كان fulfilled",
                "أوّل وعد يُسَوّى إن كان rejected",
                "معلّق للأبد",
              ],
              cellsEn: [
                "Promise.race",
                "First settled promise fulfills",
                "First settled promise rejects",
                "Pending forever",
              ],
            },
            {
              cellsAr: [
                "Promise.any",
                "يتحقّق أوّل وعد ناجح",
                "تُرفض كلها (`AggregateError`)",
                "يُرفض بـ `AggregateError`",
              ],
              cellsEn: [
                "Promise.any",
                "First promise fulfills",
                "All reject (`AggregateError`)",
                "Rejects (`AggregateError`)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "`Promise.withResolvers()` (ES2024) وأدوات `delay` و`withTimeout`",
          en: "`Promise.withResolvers()` (ES2024), `delay(ms)`, and `withTimeout(promise, ms)`",
        },
        paragraphs: {
          ar: [
            "كثيرًا ما نحتاج لإنشاء وعد وتسويته من **خارج** دالة المنفِّذ (مثل ربط حدث أو مؤقّت أو إلغاء خارجي). قديمًا كنا نضطر لتعريف متغيرات `let res, rej` ثم إسنادها داخل `new Promise(...)`. أضاف معيار **ES2024** الدالة **`Promise.withResolvers()`** التي تعيد `{ promise, resolve, reject }` مباشرة وبوضوح.",
            "أما أكثر دالّتين مساعدتين شيوعًا في المشاريع الواقعية فهما **`delay(ms)`** (وعد ينتظر مهلة زمنية) و**`withTimeout(promise, ms)`** (تحديد مهلة قصوى لأي وعد باستخدام `Promise.race`). لا تنسَ أبدًا استدعاء **`clearTimeout(timerId)`** داخل `.finally()` أو بعد التسوية لتجنّب تسريب المؤقّتات في الذاكرة أو إبقاء عملية Node.js حيّة دون داعٍ!",
          ],
          en: [
            "When bridging event APIs or external triggers, you often need `resolve` and `reject` **outside** the `Promise` constructor. Instead of the old `let res, rej` boilerplate, **ES2024** provides **`Promise.withResolvers()`**, returning `{ promise, resolve, reject }` directly.",
            "Two essential production helpers are **`delay(ms)`** and **`withTimeout(promise, ms)`** (racing the work against a timer). Always call **`clearTimeout(timerId)`** once settled so dangling timers do not leak memory or keep a Node.js event loop alive.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `// 1. Promise.withResolvers() في ES2024
const { promise: manual, resolve } = Promise.withResolvers();
setTimeout(() => resolve("triggered externally"), 10);
manual.then((msg) => console.log("manual:", msg));

// 2. delay(ms)
const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

// 3. withTimeout(promise, ms) بتنظيف مؤقت سليم
function withTimeout(promise, ms, message = "Operation timed out") {
  let timerId;
  const timeout = new Promise((_, reject) => {
    timerId = setTimeout(() => reject(new Error(message)), ms);
  });
  return Promise.race([promise, timeout]).finally(() => clearTimeout(timerId));
}

withTimeout(delay(5, "fast"), 50).then((v) => console.log("ok:", v));
withTimeout(delay(80, "slow"), 20).catch((e) => console.log("err:", e.message));`,
          explanation: {
            ar: "`clearTimeout` داخل `.finally()` يضمن تنظيف المؤقّت فور نجاح الوعد السريع حتى لا يظل معلّقًا في المضيف.",
            en: "Calling `clearTimeout` inside `.finally()` guarantees the timer is cleaned up as soon as the wrapped promise wins the race.",
          },
          expectedOutput: `ok: fast
manual: triggered externally
err: Operation timed out`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان `return` داخل `.then()`",
          en: "Forgetting `return` inside `.then()`",
        },
        body: {
          ar: "إذا استدعيت دالة غير متزامنة داخل `.then()` دون `return`، فلن تنتظرها الحلقة التالية وستستقبل `undefined` فورًا كما قد يُفقد الخطأ ويصبح رفضًا غير معالَج.",
          en: "Calling an async function inside `.then()` without returning it breaks chaining: the next handler receives `undefined` immediately and rejections may go unhandled.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عدم مسح المؤقّت في `withTimeout`",
          en: "Leaking timers in `withTimeout`",
        },
        body: {
          ar: "استعمال `Promise.race([work, delayReject])` بدون `clearTimeout` يترك المؤقّت حيًا حتى لو انتهى العمل مبكرًا.",
          en: "Racing work against a raw `setTimeout` rejection without `clearTimeout` leaks active timers even when the work completes quickly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: جمع النتائج الجزئية بـ `Promise.allSettled`",
          en: "Exercise 1: Partition results with `Promise.allSettled`",
        },
        prompt: {
          ar: "اكتب دالة `partitionResults(promises)` تستخدم `Promise.allSettled` وتعيد كائنًا `{ ok: [...values], failed: [...reasons] }`.",
          en: "Write `partitionResults(promises)` using `Promise.allSettled` to return `{ ok: [...values], failed: [...reasons] }`.",
        },
        hint: {
          ar: "افحص الخاصية `entry.status === 'fulfilled'` لتمييز `entry.value` عن `entry.reason`.",
          en: "Check `entry.status === 'fulfilled'` to pull `entry.value` vs `entry.reason`.",
        },
        solution: {
          language: "JavaScript",
          code: `function partitionResults(promises) {
  return Promise.allSettled(promises).then((results) => {
    const ok = [];
    const failed = [];
    for (const r of results) {
      if (r.status === "fulfilled") ok.push(r.value);
      else failed.push(r.reason);
    }
    return { ok, failed };
  });
}

partitionResults([
  Promise.resolve(1),
  Promise.reject("bad"),
  Promise.resolve(3),
]).then(console.log);`,
          explanation: {
            ar: "`Promise.allSettled` لا تفشل عند رفض عنصر واحد، ما يتيح فصل القيم الناجحة عن الأسباب الفاشلة بنظافة.",
            en: "`Promise.allSettled` never short-circuits on rejection, allowing clean separation of successes and errors.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أول استجابة ناجحة من مرايا متعددة",
          en: "Exercise 2: Fastest mirror using `Promise.any`",
        },
        prompt: {
          ar: "لديك 3 وعود تمثّل خوادم بديلة (أحدها سريع لكنه يفشل، واثنان ينجحان بسرعتين مختلفتين). استخدم `Promise.any` للحصول على أسرع نتيجة ناجحة، وعالج حالة `AggregateError` عند فشل الجميع.",
          en: "Given 3 mirror promises (one fails fast, two succeed at different speeds), use `Promise.any` to pick the fastest fulfillment and handle `AggregateError` if all reject.",
        },
        hint: {
          ar: "مرّر المصفوفة إلى `Promise.any`، واقرأ `err.errors` داخل `.catch()` عند رفض الكل.",
          en: "Pass the array to `Promise.any` and inspect `err.errors` in `.catch()`.",
        },
        solution: {
          language: "JavaScript",
          code: `const failFast = Promise.reject("mirror 1 down");
const slowOk = new Promise((r) => setTimeout(() => r("mirror 2"), 30));
const fastOk = new Promise((r) => setTimeout(() => r("mirror 3"), 10));

Promise.any([failFast, slowOk, fastOk])
  .then((winner) => console.log("winner:", winner))
  .catch((err) => console.log("all failed:", err.errors));`,
          explanation: {
            ar: "يتجاهل `Promise.any` الرفض المبكر من `mirror 1` ويعيد أسرع نجاح (`mirror 3`).",
            en: "`Promise.any` ignores the fast failure from `mirror 1` and resolves with the fastest successful mirror (`mirror 3`).",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوعد آلة حالات صارمة (`pending` → `fulfilled` | `rejected`)؛ التسوية الأولى نهائية وغير قابلة للتغيير.",
      "كل `.then`/`.catch`/`.finally` تعيد وعدًا جديدًا؛ حافظ على `return` وربط معالجات الرفض دائمًا.",
      "اختر المجمِّع بدقة: `all` (فشل سريع)، `allSettled` (كل النتائج)، `race` (أول تسوية)، `any` (أول نجاح).",
      "استخدم `Promise.withResolvers()` للتسوية الخارجية، ونظّف مؤقّتات `withTimeout` بـ `clearTimeout`.",
    ],
    takeawaysEn: [
      "A Promise is a strict state machine (`pending` -> `fulfilled` | `rejected`) whose first settlement is immutable.",
      "Every `.then`/`.catch`/`.finally` returns a new Promise; always return chained promises and handle rejections.",
      "Pick the right combinator: `all` (fail-fast), `allSettled` (all outcomes), `race` (first settled), `any` (first fulfilled).",
      "Use ES2024 `Promise.withResolvers()` for external settlement and always clear timers inside `withTimeout`.",
    ],
    glossary: [
      {
        term: "Settled",
        definition: {
          ar: "حالة الوعد بعد خروجه من `pending` إلى `fulfilled` أو `rejected` بصورة نهائية.",
          en: "A promise that has permanently transitioned out of `pending` into either `fulfilled` or `rejected`.",
        },
      },
      {
        term: "Thenable",
        definition: {
          ar: "أي كائن أو دالة يمتلك خاصية `then` قابلة للاستدعاء؛ يلتقطه `Promise.resolve` ويفكّ تغليفه.",
          en: "Any object or function with a callable `then` property that Promises assimilate and unwrap.",
        },
      },
      {
        term: "AggregateError",
        definition: {
          ar: "نوع خطأ قياسي يجمع عدّة أخطاء داخل خاصية `errors`؛ يرميه `Promise.any` عند رفض جميع الوعود.",
          en: "Built-in error wrapping multiple errors in `.errors`, thrown by `Promise.any` when every input promise rejects.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `const delay = (ms, value) =>
  new Promise((resolve) => setTimeout(() => resolve(value), ms));

function withTimeout(promise, ms) {
  let id;
  const timer = new Promise((_, reject) => {
    id = setTimeout(() => reject(new Error("timeout")), ms);
  });
  return Promise.race([promise, timer]).finally(() => clearTimeout(id));
}

// ثبات آلة حالات
const locked = new Promise((resolve, reject) => {
  resolve("locked value");
  reject("too late");
});
locked.then((v) => console.log("locked:", v));

// تسلسل + حفظ finally
Promise.resolve(10)
  .then((n) => n * 2)
  .finally(() => console.log("finally ran"))
  .then((n) => console.log("chained:", n));

// Combinators
Promise.allSettled([
  Promise.resolve("A"),
  Promise.reject("B failed"),
]).then((res) => console.log("allSettled:", JSON.stringify(res)));

Promise.any([
  Promise.reject("err1"),
  delay(10, "mirror-2"),
]).then((res) => console.log("any:", res));

// مساعد withTimeout
withTimeout(delay(5, "done"), 40).then((r) => console.log("withTimeout ok:", r));
withTimeout(delay(50, "slow"), 15).catch((e) => console.log("withTimeout err:", e.message));`,
    quiz: [
      {
        questionAr:
          "ماذا يفعل `Promise.resolve(1).then(() => { resolve2(); })` إذا استُدعي `reject()` بعد `resolve()` داخل منفِّذ الوعد نفسه؟",
        questionEn:
          "Inside `new Promise((resolve, reject) => { resolve('ok'); reject('err'); })`, what is the promise's state?",
        optionsAr: [
          "rejected بقيمة `'err'`",
          "fulfilled بقيمة `'ok'` (يُتجاهَل `reject`)",
          "pending للأبد",
          "يرمي TypeError متزامنًا",
        ],
        optionsEn: [
          "rejected with `'err'`",
          "fulfilled with `'ok'` (`reject` is ignored)",
          "pending forever",
          "Throws a synchronous TypeError",
        ],
        answer: 1,
        explanationAr:
          "تسوية الوعد غير قابلة للعكس؛ أول استدعاء لـ `resolve` أو `reject` يثبّت الحالة ويُتجاهَل ما بعده بصمت.",
        explanationEn:
          "Promise settlement is immutable; the first `resolve`/`reject` wins and subsequent calls are silently ignored.",
      },
      {
        questionAr:
          "ما سلوك كلٍّ من `Promise.race([])` و`Promise.any([])` على الترتيب؟",
        questionEn:
          "How do `Promise.race([])` and `Promise.any([])` behave respectively?",
        optionsAr: [
          "كلاهما يتحقّق بـ `[]`",
          "كلاهما يُرفض بخطأ `RangeError`",
          "`race` يتحقّق بـ `undefined` و`any` معلّق للأبد",
          "`race` يبقى معلّقًا للأبد و`any` يُرفض بـ `AggregateError`",
        ],
        optionsEn: [
          "Both fulfill with `[]`",
          "Both reject with `RangeError`",
          "`race` fulfills with `undefined` and `any` stays pending",
          "`race` stays pending forever and `any` rejects with `AggregateError`",
        ],
        answer: 3,
        explanationAr:
          "لا يوجد وعد يتسابق في `Promise.race([])` فيبقى `pending`؛ بينما تفشل `Promise.any([])` فورًا بـ `AggregateError` لغياب أي نجاح.",
        explanationEn:
          "With no contenders, `Promise.race([])` never settles, whereas `Promise.any([])` rejects immediately with `AggregateError`.",
      },
      {
        questionAr:
          "ماذا يعيد `.finally(() => 999)` إذا كان الوعد السابق متحقّقًا بالقيمة `42`؟",
        questionEn:
          "What does `Promise.resolve(42).finally(() => 999)` fulfill with?",
        optionsAr: ["42", "999", "undefined", "[42, 999]"],
        optionsEn: ["42", "999", "undefined", "[42, 999]"],
        answer: 0,
        explanationAr:
          "`finally` تحافظ على القيمة أو الخطأ الأصلي وتتجاهل القيمة المُرجَعة ما لم ترمِ خطأً أو تُعد وعدًا مرفوضًا.",
        explanationEn:
          "`finally` passes through the original fulfillment value (`42`) and ignores normal return values unless it throws or rejects.",
      },
      {
        questionAr:
          "ما الفائدة الأساسية من `Promise.withResolvers()` في ES2024؟",
        questionEn:
          "What is the main purpose of ES2024 `Promise.withResolvers()`?",
        optionsAr: [
          "إلغاء وعد جارٍ تلقائيًا",
          "تشغيل الوعود بالتوازي على خيوط متعددة",
          "الحصول على `{ promise, resolve, reject }` مباشرة للتسوية من خارج المنفِّذ",
          "تحويل الدوال المتزامنة إلى async",
        ],
        optionsEn: [
          "Automatically canceling an in-flight promise",
          "Running promises across multiple CPU threads",
          "Returning `{ promise, resolve, reject }` directly for external settlement",
          "Converting synchronous functions into async functions",
        ],
        answer: 2,
        explanationAr:
          "تغني `Promise.withResolvers()` عن نمط تعريف `let resolve, reject` قبل `new Promise(...)` لتسوية الوعد من خارج دالة المنفِّذ.",
        explanationEn:
          "It eliminates the `let resolve, reject` boilerplate when a promise must be settled outside its constructor executor.",
      },
    ],
  },
  {
    slug: "async-await-concurrency",
    titleAr:
      "`async/await` وإدارة التزامن: الإزالة السكرية، التسلسل مقابل التوازي، الإلغاء، وإعادة المحاولة",
    titleEn:
      "`async/await` & Concurrency: desugaring, sequential vs parallel, cancellation, and retries",
    summaryAr:
      "دلالات إرجاع الدوال `async`، وكيف يُفكَّك `await` داخليًا إلى سلاسل `Promise`، والمقارنة بين `try/catch` و`.catch()`، وفخّ الحلقات المتسلسلة مقابل `Promise.all`، وبناء محدِّد تزامن (Concurrency Pool)، و`await` على المستوى الأعلى (ES2022)، والإلغاء بـ `AbortSignal`، وإعادة المحاولة بالتراجع الأسّي والتذبذب العشوائي (Exponential Backoff + Jitter).",
    summaryEn:
      "`async` return semantics, `await` desugaring, `try/catch` vs `.catch()`, sequential loop pitfall vs `Promise.all`, controlled concurrency limiter (pool), top-level `await`, `AbortSignal` cancellation, and retry with exponential backoff + jitter.",
    duration: "80 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Statements/async_function",
    prerequisitesAr: [
      "الدرسان السابقان: حلقة الأحداث والمهام الدقيقة وبنية الوعود الداخلية.",
    ],
    prerequisitesEn: [
      "Previous two lessons: Event Loop & microtasks, and Promises internals.",
    ],
    objectivesAr: [
      "تفسير دلالات `async/await` وكيف يُحوّل المحرّك الكود بعد `await` إلى مهمة دقيقة (Continuation).",
      "تجنّب فخّ التنفيذ المتسلسل داخل الحلقات وتوظيف `Promise.all` ومحدِّد التزامن (Concurrency Pool) بفاعلية.",
      "إدارة الأخطاء عبر `try/catch` (بما فيها دقة `return await`) ومقارنتها بـ `.catch()`، ومعرفة قيود Top-level `await`.",
      "تطبيق الإلغاء التعاوني بـ `AbortSignal` ونمط إعادة المحاولة بالتراجع الأسّي مع Jitter.",
    ],
    objectivesEn: [
      "Explain `async` return semantics and how `await` desugars into microtask continuations.",
      "Avoid sequential-loop bottlenecks using `Promise.all` and controlled concurrency pools.",
      "Handle errors cleanly with `try/catch` (including `return await`) vs `.catch()`, and reason about top-level `await`.",
      "Implement cooperative cancellation with `AbortSignal` and retry with exponential backoff + jitter.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "دلالات إرجاع `async` وتفكيك `await` (Desugaring)",
          en: "`async` return semantics and `await` desugaring",
        },
        paragraphs: {
          ar: [
            "الدالة المصرَّح عنها بـ **`async`** تعيد **دائمًا `Promise`**: إذا أرجعت قيمة عادية مثل `42` يلفّها المحرّك في `Promise.resolve(42)`، وإذا رمت خطأً بـ `throw` يتحوّل فورًا إلى `Promise.reject(err)`. لكن انتبه إلى أن كل ما يقع **قبل أوّل `await`** يعمل **متزامنًا** داخل `Call Stack` تمامًا كمنفِّذ الوعد.",
            "أما كلمة **`await expr`** فتُفكَّك مفاهيميًا إلى: «مرّر `expr` عبر `Promise.resolve(expr)`، علّق تنفيذ هذه الدالة `async` فقط (وليس الخيط الرئيسي!)، وضع بقية الدالة داخل ردّ فعل `.then()` في طابور المهام الدقيقة». لذلك لا يمكن للخيط أن ينتظر بـ `await` دون السماح لبقية الكود المتزامن في المكدّس بالمتابعة.",
          ],
          en: [
            "An **`async` function always returns a `Promise`**: returning a plain value wraps it in `Promise.resolve(value)`, and throwing synchronously turns into a rejected promise. Critically, everything **before the first `await`** runs **synchronously** on the Call Stack.",
            "Conceptually, **`await expr`** desugars into wrapping `expr` via `Promise.resolve(expr)`, suspending **only this async function** (never the main thread), and scheduling the remainder of its body as a microtask continuation (`.then()`).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `async function demo() {
  console.log("2: inside async (sync before await)");
  const val = await Promise.resolve("hello");
  console.log("4: resumed in microtask ->", val);
  return val.toUpperCase();
}

console.log("1: before call");
const resultPromise = demo();
console.log("3: after call (caller continues)");
resultPromise.then((v) => console.log("5: returned ->", v));`,
          explanation: {
            ar: "تنفّذ الدالة `demo` السطر الأول متزامنًا (`2`)، ثم تتوقف عند `await` وتعود للخارج (`3`)، ثم تُستأنف في طابور المهام الدقيقة (`4`).",
            en: "`demo` logs `2` synchronously, yields control at `await` so `3` logs immediately, and resumes as a microtask for `4`.",
          },
          expectedOutput: `1: before call
2: inside async (sync before await)
3: after call (caller continues)
4: resumed in microtask -> hello
5: returned -> HELLO`,
        },
      },
      {
        title: {
          ar: "`try/catch` مقابل `.catch()` وقاعدة `return await`",
          en: "`try/catch` vs `.catch()` and the `return await` rule",
        },
        paragraphs: {
          ar: [
            "يتيح `try/catch` حول `await` معالجة الأخطاء المتزامنة وغير المتزامنة في كتلة موحّدة وبوضوح عالٍ. بالمقابل، يفيد `.catch()` عند الحاجة لإرجاع قيمة بديلة سريعة لتعبير واحد (`const data = await getData().catch(() => null)`).",
            "هناك دقّة مهمة يخطئ فيها كثيرون: **داخل كتلة `try/catch`**, كتابة `return somePromise()` تعيد الوعد مباشرةً إلى المستدعي **دون انتظار**؛ فإذا رُفض الوعد لن تلتقطه كتلة `catch` المحلية! لكي يلتقطه `catch` يجب كتابة **`return await somePromise()`**.",
          ],
          en: [
            "Wrapping `await` in `try/catch` unifies synchronous throws and async rejections in one control-flow block. Chaining `.catch()` shines for concise per-call fallbacks such as `const data = await getData().catch(() => null)`.",
            "Watch one subtle rule: **inside `try/catch`**, `return somePromise()` hands the promise straight back to the caller, so a rejection **bypasses the local `catch`**. Always write **`return await somePromise()`** when you need the surrounding `catch` (or `finally` timing) to handle the failure.",
          ],
        },
      },
      {
        title: {
          ar: "فخّ الحلقة المتسلسلة مقابل `Promise.all` ومحدِّد التزامن (Pool)",
          en: "Sequential loop pitfall vs `Promise.all` and concurrency pool",
        },
        paragraphs: {
          ar: [
            "استخدام `await` داخل حلقة `for...of` يجعل كل مهمة **تنتظر انتهاء سابقتها** حتى لو كانت المهام مستقلة تمامًا؛ فإذا استغرقت 4 طلبات 100ms لكل منها يكون الزمن الكلي `400ms` بدل `~100ms` باستخدام `Promise.all(items.map(fn))`.",
            "لكن إطلاق 10,000 طلب معًا بـ `Promise.all` قد يغرق الخادم أو يستنزف الذاكرة والمنافذ! الحل الهندسي هو **محدِّد التزامن (Concurrency Limiter / Pool)**: نشغّل عددًا ثابتًا من العمال (`limit`) يسحب كل منهم المهمة التالية بمجرد إنهائه لمهمته الحالية.",
          ],
          en: [
            "Putting `await` inside a `for...of` loop serializes independent tasks: four 100ms calls take `400ms` instead of `~100ms` with `Promise.all(items.map(fn))`.",
            "Conversely, firing 10,000 concurrent requests with unbounded `Promise.all` can overwhelm APIs or exhaust memory. A **concurrency pool** launches at most `limit` worker loops that each grab the next index as soon as their current task finishes.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "async function mapWithConcurrency(items, limit, worker) {\n  const results = new Array(items.length);\n  let nextIndex = 0;\n\n  async function runWorker() {\n    while (nextIndex < items.length) {\n      const i = nextIndex++; // ادّعِ الفهرس تزامنيًا قبل await\n      results[i] = await worker(items[i], i);\n    }\n  }\n\n  const workers = Array.from(\n    { length: Math.min(limit, items.length) },\n    () => runWorker()\n  );\n  await Promise.all(workers);\n  return results;\n}\nconsole.log(await mapWithConcurrency([1, 2, 3], 2, async (x) => x * 2));",
          expectedOutput: "[ 2, 4, 6 ]",
          explanation: {
            ar: "التقاط `const i = nextIndex++` يحدث متزامنًا قبل `await`، فلا يتشارك عاملان نفس الفهرس أبدًا، وتُحفظ النتائج بالترتيب الأصلي.",
            en: "Claiming `const i = nextIndex++` happens synchronously before `await`, preventing duplicate work while preserving input order.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "`await` على المستوى الأعلى (Top-Level `await` — ES2022)",
            en: "Top-Level `await` (ES2022)",
          },
          body: {
            ar: "يسمح معيار **ES2022** بكتابة `await` خارج الدوال `async` **داخل وحدات ES Modules فقط** (لا في السكربتات التقليدية). لكنه يوقف تنفيذ الوحدات المستورِدة حتى يسوّى الوعد، لذا تجنّبه في الوحدات الأساسية ذات الاعتمادات الدائرية لتفادي الجمود (Deadlock).",
            en: "**ES2022** allows `await` at module top level **only inside ES modules**. Because importing modules wait for it to settle, use it carefully to avoid slowing startup or creating dependency deadlocks in circular imports.",
          },
        },
      },
      {
        title: {
          ar: "الإلغاء التعاوني بـ `AbortSignal` وإعادة المحاولة بـ Backoff + Jitter",
          en: "`AbortSignal` cancellation and retry with exponential backoff + jitter",
        },
        paragraphs: {
          ar: [
            "لا تدعم الوعود الإلغاء القسري؛ بل تعتمد على **الإلغاء التعاوني (Cooperative Cancellation)** عبر `AbortController` و**`AbortSignal`**. عند استدعاء `controller.abort(reason)` تتغيّر `signal.aborted` إلى `true` ويُطلَق الحدث `abort`. مرّر `signal` إلى `fetch` أو المؤقّتات ونظّف المستمعين باستخدام `{ once: true }` أو `removeEventListener`.",
            "وعند التعامل مع أخطاء الشبكة العابرة، استخدم **إعادة المحاولة بالتراجع الأسّي والتذبذب العشوائي (`Exponential Backoff + Jitter`)**: تضاعف المهلة مع كل محاولة (`base * 2^attempt`) مع إضافة عشوائية (Jitter) تمنع اصطدام آلاف العملاء بالخادم في اللحظة نفسها (**Thundering Herd**).",
          ],
          en: [
            "Promises cannot be forcibly aborted from outside; JavaScript uses **cooperative cancellation** via `AbortController` and **`AbortSignal`**. Calling `controller.abort(reason)` flips `signal.aborted` to `true` and fires an `abort` event. Always honor `signal.aborted` and clean up listeners (`{ once: true }` / `removeEventListener`).",
            "For transient failures, combine **exponential backoff** (`base * 2^attempt`, capped at `maxDelay`) with random **jitter** so retries from many clients spread out instead of creating a **thundering herd**.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "function abortableDelay(ms, signal) {\n  return new Promise((resolve, reject) => {\n    if (signal?.aborted) {\n      return reject(signal.reason ?? new Error(\"Aborted\"));\n    }\n    const timer = setTimeout(() => {\n      signal?.removeEventListener(\"abort\", onAbort);\n      resolve();\n    }, ms);\n    function onAbort() {\n      clearTimeout(timer);\n      reject(signal.reason ?? new Error(\"Aborted\"));\n    }\n    signal?.addEventListener(\"abort\", onAbort, { once: true });\n  });\n}\n\nasync function retry(fn, { retries = 3, baseMs = 15, maxMs = 200, signal } = {}) {\n  for (let attempt = 0; ; attempt++) {\n    try {\n      return await fn(attempt);\n    } catch (err) {\n      if (attempt >= retries || signal?.aborted) throw err;\n      const exp = Math.min(maxMs, baseMs * 2 ** attempt);\n      const jitter = Math.random() * exp * 0.5;\n      await abortableDelay(Math.round(exp + jitter), signal);\n    }\n  }\n}\nlet tries = 0;\nconst value = await retry(async () => {\n  tries += 1;\n  if (tries < 3) throw new Error(\"flaky\");\n  return \"ok\";\n}, { retries: 3, baseMs: 1, maxMs: 5 });\nconsole.log(value, \"after\", tries, \"tries\");",
          expectedOutput: "ok after 3 tries",
          explanation: {
            ar: "`abortableDelay` تزيل مستمع الحدث عند انتهاء المؤقّت لتفادي تسريب الذاكرة، وتُعيد `retry` المحاولة بمهلة أسّية + تذبذب عشوائي حتى `retries` أو الإلغاء.",
            en: "`abortableDelay` removes its abort listener when the timer completes, and `retry` applies capped exponential backoff plus random jitter while respecting `signal`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كتابة `return promise` بدل `return await promise` داخل `try/catch`",
          en: "Writing `return promise` instead of `return await promise` in `try/catch`",
        },
        body: {
          ar: "بدون `await` تخرج الدالة من كتلة `try` قبل رفض الوعد، فلا يعمل `catch` المحلي أبدًا.",
          en: "Without `await`, the function exits the `try` block before the promise settles, so the local `catch` never triggers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `forEach(async (item) => ...)`",
          en: "Using `forEach(async (item) => ...)`",
        },
        body: {
          ar: "`Array.prototype.forEach` تتجاهل الوعود المُرجَعة من ردّ النداء ولا تنتظرها. استخدم `for...of` للتسلسل أو `Promise.all(arr.map(...))` للتوازي.",
          en: "`forEach` discards returned promises and never awaits them. Use `for...of` for sequential execution or `Promise.all(arr.map(...))` for concurrent work.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل حلقة متسلسلة إلى محدِّد تزامن بحد 2",
          en: "Exercise 1: Run tasks with concurrency limit 2",
        },
        prompt: {
          ar: "نفّذ 4 مهام غير متزامنة `[10, 20, 15, 5]` (تمثّل أزمنة بالمللي ثانية) عبر `mapWithConcurrency` بحدّ تزامن `2` واطبع النتيجة المرتّبة.",
          en: "Run 4 async tasks with delays `[10, 20, 15, 5]` using a concurrency limit of `2` and log the ordered result array.",
        },
        hint: {
          ar: "استخدم نفس نمط `nextIndex++` داخل دالّة `runWorker` مع `Promise.all`.",
          en: "Reuse the `nextIndex++` worker pattern with `Promise.all`.",
        },
        solution: {
          language: "JavaScript",
          code: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function mapWithLimit(items, limit, fn) {
  const out = new Array(items.length);
  let idx = 0;
  const run = async () => {
    while (idx < items.length) {
      const current = idx++;
      out[current] = await fn(items[current]);
    }
  };
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, run)
  );
  return out;
}

mapWithLimit([10, 20, 15, 5], 2, async (ms) => {
  await sleep(ms);
  return ms * 2;
}).then(console.log);`,
          explanation: {
            ar: "تُحفظ النتائج بترتيب الإدخال `[20, 40, 30, 10]` بينما لا يعمل أكثر من مهمّتين في اللحظة نفسها.",
            en: "Results preserve input order `[20, 40, 30, 10]` while guaranteeing at most 2 tasks run concurrently.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعادة محاولة لدالة غير مستقرّة",
          en: "Exercise 2: Retry a flaky async operation",
        },
        prompt: {
          ar: "اكتب اختبارًا لدالة تفشل في أوّل محاولتَين وتنجح في الثالثة، واستدعها عبر `retry` مع طباعة رقم المحاولة الناجحة.",
          en: "Simulate an operation that fails twice before succeeding on attempt 3, and run it through `retry`.",
        },
        hint: {
          ar: "احفظ عدّادًا أو استخدم معامل `attempt` الذي تمرّره `retry`.",
          en: "Track a counter or use the `attempt` argument passed by `retry`.",
        },
        solution: {
          language: "JavaScript",
          code: `const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function retrySimple(fn, retries = 3, baseMs = 10) {
  for (let i = 0; ; i++) {
    try {
      return await fn(i);
    } catch (err) {
      if (i >= retries) throw err;
      await wait(baseMs * 2 ** i + Math.random() * 5);
    }
  }
}

retrySimple(async (attempt) => {
  if (attempt < 2) throw new Error("fail #" + attempt);
  return "succeeded on attempt " + attempt;
}).then(console.log);`,
          explanation: {
            ar: "بعد فشل المحاولة `0` و`1` بمهل متزايدة، تنجح المحاولة `2` وتُعيد النتيجة.",
            en: "After attempts `0` and `1` fail with increasing delays, attempt `2` succeeds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل دالة `async` تعيد وعدًا؛ ما قبل أوّل `await` متزامن، وما بعده استئناف في طابور المهام الدقيقة.",
      "استخدم `return await` داخل `try/catch` لكي يلتقط `catch` المحلي أي رفض.",
      "تجنّب `await` المتسلسل للمهام المستقلة و`forEach(async ...)`؛ استخدم `Promise.all` أو Concurrency Pool.",
      "ادعم الإلغاء بـ `AbortSignal` ونفّذ إعادة المحاولة بتراجع أسّي مع Jitter.",
    ],
    takeawaysEn: [
      "Every `async` function returns a Promise; code before the first `await` is synchronous and after it resumes as a microtask.",
      "Use `return await` inside `try/catch` so local error handling catches rejections.",
      "Avoid sequential `await` loops for independent work and never use `forEach(async ...)`; prefer `Promise.all` or a concurrency pool.",
      "Use cooperative `AbortSignal` cancellation and exponential backoff + jitter for retries.",
    ],
    glossary: [
      {
        term: "Concurrency Pool",
        definition: {
          ar: "نمط يقصر عدد العمليات غير المتزامنة النشطة في اللحظة نفسها على حدٍّ أقصى لتفادي إرهاق الموارد.",
          en: "Pattern capping the number of in-flight async operations at once to avoid exhausting resources.",
        },
      },
      {
        term: "AbortSignal",
        definition: {
          ar: "واجهة قياسية تمرِّر إشارة إلغاء تعاونية من `AbortController` إلى العمليات غير المتزامنة.",
          en: "Standard object carrying cooperative cancellation notifications from an `AbortController` to async APIs.",
        },
      },
      {
        term: "Jitter",
        definition: {
          ar: "إضافة إزاحة عشوائية إلى مهلة إعادة المحاولة لمنع تزامن طلبات العملاء معًا (Thundering Herd).",
          en: "Random delay offset added to retry backoff to prevent synchronized retry storms (thundering herd).",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// 1. تجمع تزامن متحكم به
async function pool(items, limit, worker) {
  const out = new Array(items.length);
  let i = 0;
  async function next() {
    while (i < items.length) {
      const idx = i++;
      out[idx] = await worker(items[idx]);
    }
  }
  await Promise.all(
    Array.from({ length: Math.min(limit, items.length) }, next)
  );
  return out;
}

// 2. تأخير قابل للإلغاء + إعادة محاولة بتراجع أسي واهتزاز
function abortableDelay(ms, signal) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) return reject(new Error("aborted"));
    const id = setTimeout(() => {
      signal?.removeEventListener("abort", onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(id);
      reject(new Error("aborted"));
    };
    signal?.addEventListener("abort", onAbort, { once: true });
  });
}

async function retry(fn, retries = 3, baseMs = 10, signal) {
  for (let attempt = 0; ; attempt++) {
    try {
      return await fn(attempt);
    } catch (err) {
      if (attempt >= retries || signal?.aborted) throw err;
      const delay = baseMs * 2 ** attempt + Math.random() * 5;
      await abortableDelay(delay, signal);
    }
  }
}

async function main() {
  const res = await pool([1, 2, 3, 4], 2, async (n) => {
    await sleep(10);
    return n * 10;
  });
  console.log("pool:", res);

  const ok = await retry(async (a) => {
    if (a < 2) throw new Error("transient " + a);
    return "ok on attempt " + a;
  });
  console.log("retry:", ok);

  const ctrl = new AbortController();
  setTimeout(() => ctrl.abort(), 5);
  try {
    await abortableDelay(50, ctrl.signal);
  } catch (e) {
    console.log("cancel:", e.message);
  }
}

main();`,
    quiz: [
      {
        questionAr:
          "لماذا لا يلتقط `catch` المحلي الخطأ في `try { return fetchData(); } catch (e) { ... }`؟",
        questionEn:
          "Why does `try { return fetchData(); } catch (e) { ... }` fail to catch an async rejection?",
        optionsAr: [
          "`try/catch` لا يعمل داخل الدوال `async`",
          "`fetchData` يجب أن تُستدعى مع `.then()` فقط",
          "`return` يجب أن تكون قبل `try`",
          "لأن الدالة أعادت الوعد دون `await` فخرجت من `try` قبل تسويته",
        ],
        optionsEn: [
          "`try/catch` does not work inside `async` functions",
          "`fetchData` can only be used with `.then()`",
          "`return` must appear outside `try`",
          "Without `await`, the promise is returned directly and exits `try` before settling",
        ],
        answer: 3,
        explanationAr:
          "استخدام `return await fetchData()` يبقي التنفيذ داخل `try` حتى يُسوَّى الوعد فيلتقط `catch` أي رفض.",
        explanationEn:
          "Writing `return await fetchData()` keeps execution inside the `try` block until settlement so `catch` can intercept rejections.",
      },
      {
        questionAr:
          "ما مشكلة استدعاء `items.forEach(async (item) => { await work(item); })`؟",
        questionEn:
          "What is wrong with `items.forEach(async (item) => { await work(item); })`?",
        optionsAr: [
          "`forEach` لا تنتظر الوعود المُرجَعة من ردّ النداء",
          "ترمي خطأ SyntaxError",
          "تشغّل العناصر بترتيب عكسي",
          "تجمّد المكدّس تمامًا",
        ],
        optionsEn: [
          "`forEach` ignores and never awaits returned promises",
          "It throws a SyntaxError",
          "It executes items in reverse order",
          "It permanently freezes the Call Stack",
        ],
        answer: 0,
        explanationAr:
          "تتجاهل `forEach` القيمة المُرجَعة دائمًا؛ استخدم `for...of` للتسلسل أو `Promise.all(items.map(...))` للتوازي.",
        explanationEn:
          "`forEach` always discards callback return values; use `for...of` for serial execution or `Promise.all(items.map(...))` for concurrency.",
      },
      {
        questionAr:
          "ما الغرض من إضافة Jitter إلى مهلة التراجع الأسّي (Exponential Backoff)؟",
        questionEn: "Why add jitter to exponential backoff retries?",
        optionsAr: [
          "لزيادة استهلاك الشبكة",
          "لتجاوز حدود الذاكرة في المحرّك",
          "لتوزيع محاولات إعادة الاتصال عشوائيًا ومنع تزامنها (Thundering Herd)",
          "لإلغاء الوعود تلقائيًا",
        ],
        optionsEn: [
          "To increase network throughput",
          "To bypass engine memory limits",
          "To spread retries out and avoid synchronized thundering-herd spikes",
          "To cancel promises automatically",
        ],
        answer: 2,
        explanationAr:
          "عند سقوط خدمة ثم عودتها، يمنع التذبذب العشوائي جميع العملاء من إعادة الطلب في اللحظة نفسها.",
        explanationEn:
          "Random jitter prevents many clients recovering from an outage from retrying at the exact same instant.",
      },
      {
        questionAr:
          "أين يُسمح باستخدام `await` على المستوى الأعلى (Top-Level `await`) منذ ES2022؟",
        questionEn: "Where is top-level `await` (ES2022) permitted?",
        optionsAr: [
          "داخل جميع ملفات JavaScript بما فيها السكربتات الكلاسيكية",
          "داخل وحدات ES Modules فقط",
          "داخل دوال المنشئ (`constructor`) فقط",
          "داخل دوال `setTimeout` فقط",
        ],
        optionsEn: [
          "In all JavaScript files including classic scripts",
          "Only inside ES modules",
          "Only inside class constructors",
          "Only inside `setTimeout` callbacks",
        ],
        answer: 1,
        explanationAr:
          "يُسمح بـ Top-Level `await` حصريًا داخل ES Modules لأن محمّل الوحدات يعرف كيف يعلّق تقييم الوحدات المعتمدة عليها.",
        explanationEn:
          "Top-level `await` is restricted to ES modules because the module loader coordinates dependent module evaluation.",
      },
    ],
  },
];
