import type { CourseLesson } from "@/data/course-types";

export const nodejsUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "nodejs-worker-threads-cluster-scaling",
    titleAr: "خيوط العمال `Worker Threads` والتجميع `Cluster` والتوسّع الأفقي",
    titleEn: "Worker Threads, cluster, and horizontal scaling",
    summaryAr:
      "تجاوز حدود الخيط الواحد في Node.js 22 بوعي هندسي دقيق: التمييز بين الأعمال المرتبطة بالمعالج (`CPU-Bound`) والأعمال المرتبطة بالإدخال والإخراج (`I/O-Bound`)، استخدام `worker_threads` مع `Worker` و`parentPort` و`workerData` و`postMessage` ونقل الملكية عبر `transferList` والذاكرة المشتركة `SharedArrayBuffer` مع `Atomics`، بناء تجمّع عمال (`Worker Pool`) بطابور محدود يمارس ضغطًا عكسيًا (`Backpressure`) بدل تراكم الذاكرة، ثم الانتقال إلى وحدة `cluster` لتشغيل عمليات متعددة تتقاسم منفذًا واحدًا، وصولًا إلى التوسّع الأفقي بخدمات عديمة الحالة (`Stateless`) خلف موازِن أحمال (`Load Balancer`) مع فهم حدود التوسّع عندما تصبح قاعدة البيانات عنق الزجاجة الحقيقي.",
    summaryEn:
      "Moving beyond Node.js 22's single-threaded JavaScript execution with engineering precision: distinguishing CPU-bound from I/O-bound work, using `worker_threads` with `Worker`, `parentPort`, `workerData`, `postMessage`, zero-copy ownership transfer via `transferList`, and shared memory through `SharedArrayBuffer` plus `Atomics`, building a worker pool with a bounded queue that applies backpressure instead of unbounded memory growth, then scaling processes with the `cluster` module sharing one port, and finally scaling horizontally with stateless services behind a load balancer—while recognizing the limits that appear when the database becomes the real bottleneck.",
    duration: "140 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/worker_threads.html",
    prerequisitesAr: [
      "فهم معمارية Node.js وحلقة الأحداث (`Event Loop`) ولماذا يحجب تنفيذ JavaScript الطويل كل الطلبات الأخرى.",
      "إتقان `async`/`await` و`EventEmitter` و`AbortSignal` وبناء خادم `node:http` كما في الوحدتين الأولى والثانية.",
      "معرفة أساسية بأنواع البيانات الثنائية (`Buffer` و`ArrayBuffer` و`TypedArray`) ونسخ البيانات بين السياقات.",
    ],
    prerequisitesEn: [
      "Understanding of the Node.js architecture and event loop, and why long synchronous JavaScript blocks every other request.",
      "Fluency with `async`/`await`, `EventEmitter`, `AbortSignal`, and building a `node:http` server from Units 1–2.",
      "Basic familiarity with binary data types (`Buffer`, `ArrayBuffer`, `TypedArray`) and copying data between contexts.",
    ],
    objectivesAr: [
      "تصنيف أي عبء عمل إلى `CPU-Bound` أو `I/O-Bound` واختيار أداة التوازي المناسبة بدل اللجوء العشوائي إلى الخيوط.",
      "تشغيل حسابات ثقيلة في `worker_threads` مع تمرير البيانات بـ`workerData` و`postMessage` ونقل `ArrayBuffer` دون نسخ عبر `transferList`.",
      "مشاركة عدّادات وحالة منخفضة المستوى بين الخيوط بأمان باستخدام `SharedArrayBuffer` وعمليات `Atomics` الذرية.",
      "بناء تجمّع عمال (`Worker Pool`) بحجم مرتبط بـ`os.availableParallelism()` وطابور محدود يرفض الحمل الزائد بدل انهيار الذاكرة.",
      "توسيع خادم HTTP بعمليات `cluster` تتقاسم منفذًا واحدًا، ثم التوسّع أفقيًا بخدمات عديمة الحالة خلف موازِن أحمال مع إدراك حدود قاعدة البيانات.",
    ],
    objectivesEn: [
      "Classify any workload as CPU-bound or I/O-bound and pick the right parallelism tool instead of reaching for threads reflexively.",
      "Run heavy computation in `worker_threads`, passing data with `workerData` and `postMessage` and transferring `ArrayBuffer` ownership zero-copy via `transferList`.",
      "Share counters and low-level state safely across threads using `SharedArrayBuffer` and atomic `Atomics` operations.",
      "Build a worker pool sized by `os.availableParallelism()` with a bounded queue that sheds excess load instead of exhausting memory.",
      "Scale an HTTP server with `cluster` processes sharing one port, then scale horizontally with stateless services behind a load balancer while respecting database limits.",
    ],
    explanationAr: [
      "تعمل شيفرة JavaScript في عملية Node.js على خيط رئيسي واحد (`Main Thread`) يقود حلقة الأحداث (`Event Loop`). هذا التصميم ممتاز للأعمال **المرتبطة بالإدخال والإخراج (`I/O-Bound`)** — قراءة الشبكة، استعلامات `PostgreSQL`، طلبات `Redis` — لأن العملية تنتظر دون أن تحجب، وتخدم آلاف الاتصالات المتزامنة بذاكرة متواضعة. لكنه ينهار أمام الأعمال **المرتبطة بالمعالج (`CPU-Bound`)**: معالجة صورة، ضغط ملف، حساب تجزئة (`Hashing`) ثقيل، تحليل `JSON` ضخم، أو توليد تقرير. فبينما يحسب الخيط الرئيسي لمدة 800 مللي ثانية، تتجمد كل الطلبات الأخرى، وتتدهور مؤشرات `p95`/`p99`، وتفشل فحوص الصحة (`Health Checks`)، وقد يظن موازِن الأحمال أن النسخة ميتة فيعيد توجيه حركة المرور عنها. القاعدة الأولى إذن: **لا تحجب حلقة الأحداث أبدًا بحساب طويل**؛ انقل الحساب إلى مكان آخر.",
      "المكان الأول هو **`worker_threads`**: خيوط حقيقية داخل العملية نفسها، لكل منها محرك `V8` وحلقة أحداث مستقلان، تتواصل مع الخيط الرئيسي بتمرير الرسائل (`Message Passing`). تنشئ الخيط بـ`new Worker(filename, { workerData })` حيث `workerData` بيانات تُنسخ مرة واحدة عند البدء، ثم تتبادل الرسائل بـ`postMessage()` في الطرفين و`parentPort.on('message', ...)` داخل العامل. الرسائل العادية تُنسخ بخوارزمية النسخ الهيكلي (`Structured Clone`)، وهو ما يكلّف وقتًا وذاكرة مع البيانات الكبيرة؛ لذلك تتيح قائمة النقل (`transferList`) نقل ملكية `ArrayBuffer` إلى العامل دون نسخ إطلاقًا، مقابل أن يصبح المخزن غير قابل للاستخدام في الطرف المُرسل. وعند الحاجة إلى حالة مشتركة فعلية — عدّاد مهام، علم إلغاء، مخزن دائري — يوفر `SharedArrayBuffer` ذاكرة يراها الجميع، ولا تُلمس إلا عبر عمليات `Atomics` الذرية (`Atomics.add` و`Atomics.load` و`Atomics.wait`/`notify`) حتى لا تفسد السباقات (`Race Conditions`) القيم.",
      "غير أن إنشاء عامل جديد لكل مهمة خطأ إنتاجي شائع: بدء الخيط يكلّف عشرات المللي ثوانٍ وذاكرة لكل نسخة `V8`. النمط الصحيح هو **تجمّع العمال (`Worker Pool`)**: عدد ثابت من العمال طويلَي العمر — عادةً قريب من `os.availableParallelism()` الذي يعيد عدد الأنوية المتاحة فعليًا للعملية (مع مراعاة حدود الحاويات) — يوزّع عليهم الخيط الرئيسي المهام من **طابور محدود (`Bounded Queue`)**. تحديد الطابور ليس تفصيلًا تجميليًا بل آلية ضغط عكسي (`Backpressure`): إذا امتلأ الطابور نرفض المهمة فورًا بخطأ واضح يتحول إلى `503` مع `Retry-After`، بدل تكديس آلاف المهام في الذاكرة حتى تنهار العملية بـ`OOM`. وبالمقابل، لا تستخدم العمال أصلًا عندما يكون العمل `I/O-Bound` (الخيط الرئيسي ينتظره بكفاءة)، أو عندما تكون المهمة قصيرة جدًا بحيث تلتهم كلفة تمرير الرسائل مكسب التوازي، أو عندما تحتاج المهمة إلى حالة مشتركة معقدة قابلة للتعديل — عندها صمّم حدودًا نظيفة للبيانات أو انقل العمل إلى طابور مهام خلفية كما في الوحدة الثانية.",
      "أما توسيع خادم HTTP نفسه لاستغلال كل الأنوية فيتم على مستويين. داخل الجهاز الواحد، تتيح وحدة **`cluster`** للعملية الأولية (`Primary`) تفريع عمليات عاملة (`Workers`) عبر `cluster.fork()`، وتتقاسم كلها منفذ الاستماع نفسه (`Shared Port`) فيوزّع نظام التشغيل الاتصالات الواردة بينها؛ كل عملية لها ذاكرتها وحلقة أحداثها، وسقوط واحدة لا يُسقط الباقي. وعلى مستوى الأسطول، يأتي **التوسّع الأفقي (`Horizontal Scaling`)**: نسخ متعددة من الخدمة خلف موازِن أحمال (`Load Balancer`)، بشرط أن تكون الخدمة **عديمة الحالة (`Stateless`)** — لا جلسات في ذاكرة العملية، ولا ملفات محلية، ولا عدّادات محلية — بل تُحفظ الحالة المشتركة في `PostgreSQL` و`Redis` كما بنينا في الوحدة الثانية. احذر حل الجلسات اللاصقة (`Sticky Sessions`) الذي يربط العميل بنسخة بعينها؛ فهو يخفي مشكلة الحالة بدل حلّها، ويكسر التوازن عند سقوط النسخة أو نشر إصدار جديد. وأخيرًا تذكّر حد التوسّع الأهم: مضاعفة نسخ التطبيق تضاعف الاتصالات والاستعلامات على قاعدة البيانات، فإذا كانت `PostgreSQL` هي عنق الزجاجة فلن ينقذك أي عدد من العمال أو النسخ — عندها يكون الحل في الفهارس والتخزين المؤقت وتجميع الاتصالات (`Connection Pooling`) وقراءة النسخ المتماثلة (`Read Replicas`)، لا في مزيد من عمليات Node.js.",
    ],
    explanationEn: [
      "JavaScript in a Node.js process runs on a single main thread driving the event loop. That design excels at **I/O-bound** work—network reads, `PostgreSQL` queries, `Redis` calls—because the process waits without blocking and serves thousands of concurrent connections with modest memory. It collapses under **CPU-bound** work: image processing, compression, heavy hashing, parsing huge `JSON`, or report generation. While the main thread computes for 800 milliseconds, every other request freezes, `p95`/`p99` latency explodes, health checks time out, and the load balancer may conclude the instance is dead. The first rule follows: **never block the event loop with long computation**; move the computation somewhere else.",
      "The first destination is **`worker_threads`**: real threads inside the same process, each with its own `V8` isolate and event loop, communicating with the main thread by message passing. You create one with `new Worker(filename, { workerData })`, where `workerData` is cloned once at startup, then exchange messages with `postMessage()` on both sides and `parentPort.on('message', ...)` inside the worker. Ordinary messages are copied with the structured-clone algorithm, which costs time and memory for large payloads; the `transferList` therefore lets you transfer ownership of an `ArrayBuffer` to the worker with zero copying, at the price of the buffer becoming unusable in the sender. When genuinely shared state is required—a task counter, a cancellation flag, a ring buffer—`SharedArrayBuffer` provides memory visible to everyone, touched only through atomic `Atomics` operations (`Atomics.add`, `Atomics.load`, `Atomics.wait`/`notify`) so race conditions cannot corrupt values.",
      "Spawning a fresh worker per task, however, is a classic production mistake: thread startup costs tens of milliseconds and memory for each `V8` isolate. The correct pattern is a **worker pool**: a fixed set of long-lived workers—usually near `os.availableParallelism()`, which reports the cores actually available to the process, accounting for container limits—fed tasks from a **bounded queue**. Bounding the queue is not cosmetic; it is backpressure. When the queue is full you reject immediately with a clear error that becomes `503` plus `Retry-After`, instead of stacking thousands of tasks in memory until the process dies with `OOM`. Conversely, do not use workers at all when the work is I/O-bound (the main thread already waits efficiently), when tasks are so short that message-passing overhead eats the parallelism win, or when the task needs complex shared mutable state—in that case design clean data boundaries or move the work to a background job queue as in Unit 2.",
      "Scaling the HTTP server itself across cores happens on two levels. On one machine, the **`cluster`** module lets a primary process fork worker processes with `cluster.fork()`, all sharing the same listening port so the operating system distributes incoming connections among them; each process has its own memory and event loop, and one crashing does not take down the rest. Across a fleet comes **horizontal scaling**: multiple service replicas behind a load balancer, provided the service is **stateless**—no sessions in process memory, no local files, no local counters—with shared state kept in `PostgreSQL` and `Redis` as built in Unit 2. Beware sticky sessions, which pin a client to one replica; they hide the state problem instead of solving it and break balancing when that replica dies or a new version deploys. Finally, remember the most important scaling limit: multiplying application replicas multiplies connections and queries against the database, so if `PostgreSQL` is the bottleneck no number of workers or replicas will save you—the fix is indexes, caching, connection pooling, and read replicas, not more Node.js processes.",
    ],
    sections: [
      {
        title: {
          ar: "`worker_threads` عمليًا: الرسائل ونقل الملكية والذاكرة المشتركة",
          en: "`worker_threads` in practice: messages, ownership transfer, and shared memory",
        },
        paragraphs: {
          ar: [
            "يُحمَّل العامل عادةً من ملف مستقل عبر `new Worker(new URL('./checksum-worker.mjs', import.meta.url))` حتى يعمل مع `ESM` ويبقى قابلًا للاختبار وحده. البيانات الأولية الصغيرة (إعدادات، معرّفات) تمر عبر `workerData` وتُنسخ مرة واحدة، بينما تمر المهام المتكررة عبر `postMessage()`؛ وداخل العامل تستقبلها من `parentPort` وترد بالنتيجة بالآلية نفسها. راقب دائمًا حدثَي `error` و`exit` على كائن `Worker` في الخيط الرئيسي، فعاملٌ ينهار بصمت يعني مهام معلّقة إلى الأبد وطلبات HTTP لا تُجاب.",
            "عند تمرير مخازن كبيرة — بايتات صورة أو ملف — تجنّب النسخ الهيكلي بتمرير `ArrayBuffer` ضمن `transferList`؛ تنتقل الملكية فورًا ويصبح `buffer.byteLength` صفرًا في المُرسل، وهي علامة مفيدة للتحقق في الاختبارات. أما `SharedArrayBuffer` فيُستخدم بحذر ولأغراض ضيقة: عدّادات تقدّم، أعلام إلغاء تُقرأ بـ`Atomics.load`، أو تنسيق `Atomics.wait`/`Atomics.notify`. لا تبنِ فوقه هياكل بيانات معقدة بلا تصميم تزامن مدروس؛ فالرسائل المنسوخة أو المنقولة أوضح وأسهل في التصحيح في معظم الحالات.",
          ],
          en: [
            "A worker is normally loaded from its own file via `new Worker(new URL('./checksum-worker.mjs', import.meta.url))` so it works with ESM and stays independently testable. Small initial data (configuration, identifiers) travels through `workerData` and is cloned once, while repeated tasks flow through `postMessage()`; inside the worker you receive them from `parentPort` and reply the same way. Always observe the `error` and `exit` events on the `Worker` object in the main thread—a silently crashed worker means tasks pending forever and HTTP requests never answered.",
            "When passing large buffers—image or file bytes—avoid structured-clone copying by listing the `ArrayBuffer` in `transferList`; ownership moves instantly and `buffer.byteLength` becomes zero in the sender, a handy assertion in tests. Reserve `SharedArrayBuffer` for narrow purposes: progress counters, cancellation flags read with `Atomics.load`, or `Atomics.wait`/`Atomics.notify` coordination. Do not build complex data structures on top of it without a deliberate concurrency design; copied or transferred messages are clearer and easier to debug in most cases.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// checksum-worker.mjs — runs inside the worker thread
import { parentPort, workerData } from "node:worker_threads";

if (!parentPort) throw new Error("checksum-worker must run as a worker thread");

// Shared progress counter created by the main thread and passed via workerData.
const completed = new Int32Array(workerData.sharedCounter);

parentPort.on("message", ({ id, buffer }: { id: number; buffer: ArrayBuffer }) => {
  // \`buffer\` was transferred, not copied: this thread now owns it exclusively.
  const bytes = new Uint8Array(buffer);
  let checksum = 0;
  for (let round = 0; round < 2000; round += 1) {
    for (const byte of bytes) {
      checksum = (checksum * 31 + byte) >>> 0; // deliberately CPU-bound
    }
  }
  Atomics.add(completed, 0, 1); // atomic increment, safe across threads
  parentPort.postMessage({ id, checksum, byteLength: bytes.byteLength });
});

// ---- main thread (server.ts) ----
import { Worker } from "node:worker_threads";

const sharedCounter = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
const worker = new Worker(new URL("./checksum-worker.mjs", import.meta.url), {
  workerData: { sharedCounter },
});

worker.on("error", (err) => console.error("[worker] crashed:", err));
worker.on("exit", (code) => {
  if (code !== 0) console.error(\`[worker] exited with code \${code}\`);
});

const payload = new ArrayBuffer(64 * 1024);
new Uint8Array(payload).fill(7);

// transferList: zero-copy handoff. After this call payload.byteLength === 0
// in the main thread, because ownership moved to the worker.
worker.postMessage({ id: 1, buffer: payload }, [payload]);
console.log("after transfer, main-thread byteLength:", payload.byteLength);

const result = await new Promise<{ checksum: number; byteLength: number }>(
  (resolve) => worker.once("message", resolve),
);
console.log("checksum:", result.checksum, "bytes:", result.byteLength);
console.log("completed tasks:", Atomics.load(new Int32Array(sharedCounter), 0));
await worker.terminate();`,
          explanation: {
            ar: "يستقبل العامل المخزن المنقول عبر `parentPort` فيحسب المجموع الاختباري دون حجب حلقة أحداث الخيط الرئيسي، ويزيد عدّادًا مشتركًا بـ`Atomics.add`، بينما يتحقق الخيط الرئيسي من انتقال الملكية بملاحظة أن `payload.byteLength` أصبح صفرًا، ويراقب حدثَي `error` و`exit` لاكتشاف انهيار العامل.",
            en: "The worker receives the transferred buffer via `parentPort`, computes the checksum without blocking the main thread's event loop, and bumps a shared counter with `Atomics.add`, while the main thread verifies ownership transfer by observing `payload.byteLength` drop to zero and watches `error`/`exit` for worker crashes.",
          },
          expectedOutput: `after transfer, main-thread byteLength: 0
checksum: <uint32> bytes: 65536
completed tasks: 1`,
        },
        table: {
          title: {
            ar: "اختيار أداة التوازي المناسبة في Node.js 22",
            en: "Choosing the right parallelism tool in Node.js 22",
          },
          headers: {
            ar: ["الأداة", "وحدة العزل", "الأنسب لـ", "الثمن والمحاذير"],
            en: ["Tool", "Isolation unit", "Best for", "Cost and caveats"],
          },
          rows: [
            {
              cellsAr: [
                "الخيط الرئيسي + `async`",
                "لا عزل؛ حلقة أحداث واحدة",
                "أعمال `I/O-Bound`: شبكة وقواعد بيانات و`Redis`",
                "أي حساب طويل يحجب كل الطلبات؛ راقب تأخر حلقة الأحداث",
              ],
              cellsEn: [
                "Main thread + `async`",
                "None; one event loop",
                "I/O-bound work: network, databases, `Redis`",
                "Any long computation blocks all requests; watch event-loop lag",
              ],
            },
            {
              cellsAr: [
                "`worker_threads`",
                "خيط داخل العملية، `V8` مستقل",
                "حسابات `CPU-Bound` داخل الطلب: ضغط، تجزئة، معالجة وسائط",
                "كلفة تمرير الرسائل؛ صمّم حدود بيانات نظيفة وتجمّعًا محدودًا",
              ],
              cellsEn: [
                "`worker_threads`",
                "Thread in-process, own `V8` isolate",
                "CPU-bound work inside a request: compression, hashing, media",
                "Message-passing cost; design clean data boundaries and a bounded pool",
              ],
            },
            {
              cellsAr: [
                "`cluster`",
                "عملية كاملة بذاكرة مستقلة",
                "استغلال كل الأنوية لخادم HTTP على جهاز واحد",
                "لا ذاكرة مشتركة؛ الحالة يجب أن تكون خارجية (`Redis`/`PostgreSQL`)",
              ],
              cellsEn: [
                "`cluster`",
                "Full process, separate memory",
                "Using every core for an HTTP server on one machine",
                "No shared memory; state must live externally (`Redis`/`PostgreSQL`)",
              ],
            },
            {
              cellsAr: [
                "طابور مهام خلفية + عمال منفصلون",
                "عملية أو خدمة مستقلة",
                "أعمال طويلة غير متزامنة: بريد، تقارير، معالجة دفعات",
                "تعقيد تشغيلي أعلى؛ يحتاج إعادة محاولة وعدم تكرار (`Idempotency`)",
              ],
              cellsEn: [
                "Background job queue + separate workers",
                "Independent process or service",
                "Long asynchronous work: email, reports, batch processing",
                "More operational complexity; needs retries and idempotency",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجمّع العمال (`Worker Pool`) بطابور محدود وضغط عكسي",
          en: "A worker pool with a bounded queue and backpressure",
        },
        paragraphs: {
          ar: [
            "التجمّع الإنتاجي يقوم على ثلاث قواعد: عدد عمال ثابت يُشتق من `os.availableParallelism()` (وليس `os.cpus().length` الذي يتجاهل حدود الحاويات وحصص المعالج)، وطابور انتظار له سقف صريح، وربط كل مهمة بوعد (`Promise`) يُحسم عند وصول الرد أو رفضه عند انهيار العامل. عند امتلاء الطابور نرفض فورًا بدل الانتظار؛ فالرفض السريع بـ`503` يتيح للعميل وموازِن الأحمال إعادة المحاولة على نسخة أخرى، بينما الانتظار غير المحدود يحوّل ذروة قصيرة إلى انهيار ذاكرة شامل.",
            "أضف كذلك مهلة لكل مهمة (`Task Timeout`): عامل عالق في حلقة لا نهائية يجب أن يُنهى بـ`worker.terminate()` ويُستبدل بعامل جديد، وإلا تقلّص التجمّع تدريجيًا حتى يتوقف عن خدمة أي مهمة. وسجّل قياسات بسيطة — عمق الطابور، زمن انتظار المهمة، زمن تنفيذها — لأن قرار زيادة حجم التجمّع أو نقل العمل إلى طابور خلفية يجب أن يُبنى على أرقام، كما رأينا في درس المراقبة (`Observability`) من هذا الجزء.",
          ],
          en: [
            "A production pool rests on three rules: a fixed worker count derived from `os.availableParallelism()` (not `os.cpus().length`, which ignores container CPU quotas), a waiting queue with an explicit ceiling, and every task bound to a promise that resolves on reply or rejects when its worker crashes. When the queue is full, reject immediately instead of waiting; a fast `503` lets the client and load balancer retry on another replica, while unbounded waiting turns a short spike into a total memory collapse.",
            "Add a per-task timeout as well: a worker stuck in an infinite loop must be ended with `worker.terminate()` and replaced, or the pool silently shrinks until it serves nothing. Record simple metrics—queue depth, task wait time, task execution time—because decisions to grow the pool or move work to a background queue should rest on numbers, as covered in this unit's observability lesson.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// worker-pool.ts — bounded pool with backpressure and crash recovery
import { Worker } from "node:worker_threads";
import { availableParallelism } from "node:os";

export class PoolSaturatedError extends Error {
  constructor() {
    super("Worker pool queue is full");
    this.name = "PoolSaturatedError"; // map to HTTP 503 + Retry-After upstream
  }
}

type Task = {
  id: number;
  buffer: ArrayBuffer;
  resolve: (value: { checksum: number }) => void;
  reject: (err: Error) => void;
};

export class ChecksumPool {
  private readonly idle: Worker[] = [];
  private readonly queue: Task[] = [];
  private readonly pending = new Map<number, Task>();
  private nextId = 1;

  constructor(
    private readonly workerUrl: URL,
    private readonly maxQueue = 64,
    size = Math.max(1, availableParallelism() - 1), // leave a core for I/O
  ) {
    for (let i = 0; i < size; i += 1) this.spawn();
  }

  private spawn(): void {
    const worker = new Worker(this.workerUrl);
    worker.on("message", (msg: { id: number; checksum: number }) => {
      const task = this.pending.get(msg.id);
      this.pending.delete(msg.id);
      task?.resolve({ checksum: msg.checksum });
      this.dispatch(worker);
    });
    worker.on("error", (err) => this.replaceWorker(worker, err));
    worker.on("exit", (code) => {
      if (code !== 0) this.replaceWorker(worker, new Error(\`exit \${code}\`));
    });
    this.idle.push(worker);
  }

  private replaceWorker(dead: Worker, err: Error): void {
    // Reject only the task that was running on the dead worker, then respawn
    // so pool capacity is restored instead of silently shrinking.
    for (const [id, task] of this.pending) {
      task.reject(err);
      this.pending.delete(id);
      break;
    }
    void dead.terminate();
    this.spawn();
  }

  private dispatch(worker: Worker): void {
    const next = this.queue.shift();
    if (!next) {
      this.idle.push(worker);
      return;
    }
    this.pending.set(next.id, next);
    worker.postMessage({ id: next.id, buffer: next.buffer }, [next.buffer]);
  }

  run(buffer: ArrayBuffer): Promise<{ checksum: number }> {
    return new Promise((resolve, reject) => {
      const task: Task = { id: this.nextId++, buffer, resolve, reject };
      const worker = this.idle.pop();
      if (worker) {
        this.pending.set(task.id, task);
        worker.postMessage({ id: task.id, buffer }, [buffer]);
      } else if (this.queue.length < this.maxQueue) {
        this.queue.push(task);
      } else {
        reject(new PoolSaturatedError()); // shed load, do not grow memory
      }
    });
  }

  get queueDepth(): number {
    return this.queue.length;
  }
}`,
          explanation: {
            ar: "يشتق التجمّع حجمه من `availableParallelism()` مع ترك نواة لحلقة الأحداث، ويحدّ طابور الانتظار بـ`maxQueue` فيرفض بـ`PoolSaturatedError` عند التشبع، ويعيد توليد أي عامل منهار بعد رفض مهمته الجارية حتى لا تتآكل السعة بصمت.",
            en: "The pool sizes itself from `availableParallelism()` while leaving a core for the event loop, caps waiting work at `maxQueue` and rejects with `PoolSaturatedError` under saturation, and respawns any crashed worker after rejecting its in-flight task so capacity never silently erodes.",
          },
          expectedOutput: `pool size: availableParallelism() - 1 workers, queue ceiling: 64
burst of 500 tasks -> queued up to 64, the rest rejected immediately (503)
worker crash -> its task rejects, a replacement worker is spawned`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "متى لا تستخدم `worker_threads` أصلًا؟",
            en: "When should you not use `worker_threads` at all?",
          },
          body: {
            ar: "لا تستخدم العمال للأعمال `I/O-Bound` (انتظار شبكة أو قاعدة بيانات) فالخيط الرئيسي ينتظرها بكفاءة، ولا للمهام القصيرة جدًا التي تلتهم كلفة النسخ الهيكلي مكسبها، ولا كبديل عن إصلاح استعلام بطيء أو فهرس مفقود. العامل يعالج حسابًا ثقيلًا حقيقيًا، ولا يعالج تصميمًا بطيئًا.",
            en: "Do not use workers for I/O-bound work (waiting on network or database), which the main thread already awaits efficiently, nor for tiny tasks whose structured-clone cost eats the gain, nor as a substitute for fixing a slow query or a missing index. A worker fixes genuinely heavy computation, not a slow design.",
          },
        },
      },
      {
        title: {
          ar: "`cluster` والتوسّع الأفقي: خدمات عديمة الحالة وحدود قاعدة البيانات",
          en: "`cluster` and horizontal scaling: stateless services and database limits",
        },
        paragraphs: {
          ar: [
            "تفرّع وحدة `cluster` عمليات عاملة من العملية الأولية (`cluster.isPrimary`)، وتتقاسم كل العمليات منفذ الاستماع نفسه فيوزّع نظام التشغيل الاتصالات بينها دون موازِن خارجي. العملية الأولية لا تخدم طلبات؛ مهمتها الإشراف: إعادة تشغيل عامل سقط (مع حد لمعدل إعادة التشغيل حتى لا تدخل في حلقة انهيار)، وتمرير إشارات الإيقاف الرشيق كما في الدرس التالي. لاحظ أن لكل عملية ذاكرتها المنفصلة تمامًا: عدّاد في الذاكرة أو جلسة محلية أو ذاكرة تخزين مؤقت محلية ستختلف من عملية لأخرى، ولهذا تُنقل الحالة المشتركة إلى `Redis` و`PostgreSQL`.",
            "على مستوى الأسطول يتكرر النمط نفسه: نسخ عديمة الحالة (`Stateless Replicas`) خلف موازِن أحمال يوزّع الطلبات ويفحص الجاهزية (`Readiness`). تجنّب الجلسات اللاصقة (`Sticky Sessions`) لأنها تربط العميل بنسخة واحدة فتخفي حالة محلية غير مصممة، وتكسر التوازن، وتفقد الجلسة عند سقوط النسخة أو نشر إصدار جديد؛ الحل الصحيح جلسات في `Redis` أو رموز موقعة يتحقق منها أي خادم. وأخيرًا راقب حد التوسّع الحقيقي: كل نسخة جديدة تفتح تجمّع اتصالات (`Connection Pool`) نحو `PostgreSQL`، فعشر نسخ بتجمّع 20 اتصالًا تعني 200 اتصال على قاعدة البيانات. إذا تشبعت قاعدة البيانات، فالمزيد من النسخ يزيد الازدحام لا الإنتاجية؛ عندها عالج الفهارس والتخزين المؤقت ووسيط تجميع الاتصالات (`PgBouncer` مثلًا) والنسخ المتماثلة للقراءة قبل إضافة أي عملية Node.js جديدة.",
          ],
          en: [
            "The `cluster` module forks worker processes from a primary process (`cluster.isPrimary`), and all processes share the same listening port so the operating system distributes connections without an external balancer. The primary serves no requests; its job is supervision: restarting a crashed worker (rate-limited, so a crash loop cannot spin forever) and forwarding graceful-shutdown signals as in the next lesson. Note that each process has completely separate memory: an in-memory counter, a local session, or a local cache will differ per process, which is why shared state moves to `Redis` and `PostgreSQL`.",
            "At fleet level the same pattern repeats: stateless replicas behind a load balancer that distributes requests and checks readiness. Avoid sticky sessions, which pin a client to one replica, hiding undesigned local state, breaking balance, and losing the session when that replica dies or a new version deploys; the correct fix is sessions in `Redis` or signed tokens any server can verify. Finally, watch the real scaling limit: every new replica opens a connection pool toward `PostgreSQL`, so ten replicas with pools of 20 mean 200 database connections. If the database is saturated, more replicas add congestion, not throughput; then fix indexes, caching, a connection-pooling proxy (such as `PgBouncer`), and read replicas before adding any new Node.js process.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// cluster-server.ts — primary supervises, workers serve HTTP
import cluster from "node:cluster";
import { availableParallelism } from "node:os";
import { createServer } from "node:http";

const workerCount = Math.min(4, availableParallelism());
const port = Number(process.env.PORT ?? 3000);

if (cluster.isPrimary) {
  console.log(\`[primary \${process.pid}] forking \${workerCount} workers\`);
  let recentRestarts: number[] = [];

  for (let i = 0; i < workerCount; i += 1) cluster.fork();

  cluster.on("exit", (worker, code, signal) => {
    console.error(
      \`[primary] worker \${worker.process.pid} died (code=\${code} signal=\${signal})\`,
    );
    // Restart crashed workers, but cap restarts to avoid a crash loop
    // burning CPU when the bug is deterministic (e.g. bad config).
    const now = Date.now();
    recentRestarts = recentRestarts.filter((t) => now - t < 60_000);
    if (recentRestarts.length < 10) {
      recentRestarts.push(now);
      cluster.fork();
    } else {
      console.error("[primary] restart budget exhausted; not forking");
    }
  });
} else {
  // Stateless handler: sessions/cache live in Redis, data in PostgreSQL,
  // so any worker (or replica) can serve any request.
  const server = createServer((req, res) => {
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, pid: process.pid, path: req.url }));
  });

  // All workers listen on the SAME port; the OS balances connections.
  server.listen(port, () => {
    console.log(\`[worker \${process.pid}] listening on :\${port} (shared)\`);
  });
}`,
          explanation: {
            ar: "تفرّع العملية الأولية عمالًا بعدد الأنوية المتاحة وتراقب حدث `exit` لإعادة تشغيل من سقط ضمن ميزانية إعادة تشغيل محدودة، بينما يستمع كل عامل على المنفذ نفسه ويخدم طلبات عديمة الحالة بحيث يستطيع أي عامل أو نسخة خدمة أي طلب.",
            en: "The primary forks one worker per available core and watches `exit` to restart crashed workers within a bounded restart budget, while every worker listens on the same shared port and serves stateless requests so any worker or replica can handle any request.",
          },
          expectedOutput: `[primary 4101] forking 4 workers
[worker 4102] listening on :3000 (shared)
[worker 4103] listening on :3000 (shared)
... responses show different pid values as the OS balances connections`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "الجلسات اللاصقة (`Sticky Sessions`) حل ظاهري لمشكلة حقيقية",
            en: "Sticky sessions are a cosmetic fix for a real problem",
          },
          body: {
            ar: "إذا احتجت إلى ربط العميل بنسخة بعينها ليعمل تسجيل الدخول، فالمشكلة أن الجلسة محفوظة في ذاكرة العملية. انقل الجلسات إلى `Redis` (كما في وحدة المصادقة) أو استخدم رموزًا موقعة، وستعمل كل النسخ بالتساوي وينجو العميل من سقوط أي نسخة أو نشر إصدار جديد.",
            en: "If login only works when a client is pinned to one replica, the real problem is sessions stored in process memory. Move sessions to `Redis` (as in the auth unit) or use signed tokens, and every replica becomes interchangeable—clients survive replica crashes and deploys.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنشاء عامل جديد لكل مهمة أو لكل طلب HTTP",
          en: "Spawning a new worker for every task or HTTP request",
        },
        body: {
          ar: "بدء خيط `Worker` يكلّف عشرات المللي ثوانٍ وذاكرة نسخة `V8` جديدة؛ تحت الحمل يتحول ذلك إلى عاصفة خيوط تلتهم المعالج والذاكرة. أنشئ تجمّعًا ثابتًا عند إقلاع العملية وأعد استخدام عماله، واجعل إنشاء العامل حدثًا نادرًا (الإقلاع أو استبدال منهار).",
          en: "Starting a `Worker` thread costs tens of milliseconds plus memory for a fresh `V8` isolate; under load that becomes a thread storm consuming CPU and RAM. Create a fixed pool at process startup, reuse its workers, and make worker creation rare (boot or crash replacement only).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "طابور مهام غير محدود يخفي التشبع حتى انهيار `OOM`",
          en: "An unbounded task queue hides saturation until an `OOM` crash",
        },
        body: {
          ar: "إذا قبلت كل مهمة واردة وخزّنتها في مصفوفة انتظار، فإن ذروة حركة قصيرة تتحول إلى تراكم ذاكرة وزمن انتظار يقاس بالدقائق، ثم سقوط العملية وفقدان كل المهام معًا. حدّد سقف الطابور وارفض الزائد فورًا بـ`503` و`Retry-After`؛ الرفض السريع الصريح أفضل هندسيًا من الانهيار الصامت المتأخر.",
          en: "Accepting every incoming task into a waiting array turns a short traffic spike into memory growth and queue waits measured in minutes, then a process crash losing every task at once. Cap the queue and reject excess immediately with `503` and `Retry-After`; fast explicit rejection beats a late silent collapse.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تنفيذ شيفرة أو مدخلات غير موثوقة داخل العامل ظنًا أنه معزول أمنيًا",
          en: "Running untrusted code or input inside a worker as if it were a security sandbox",
        },
        body: {
          ar: "`worker_threads` آلية توازٍ لا حدّ أمني: العامل يشارك العملية نفسها ويستطيع الوصول إلى نظام الملفات والشبكة ومتغيرات البيئة بصلاحيات العملية ذاتها. لا تشغّل شيفرة مستخدمين داخل عامل في عملية الخادم الرئيسية؛ اعزل الشيفرة غير الموثوقة في عملية أو حاوية منفصلة بصلاحيات مقيدة، وتحقق دائمًا من حجم المدخلات قبل تمريرها للعمال.",
          en: "`worker_threads` is a parallelism mechanism, not a security boundary: a worker shares the process and can reach the filesystem, network, and environment with the same privileges. Never run user-supplied code in a worker inside the main server process; isolate untrusted code in a separate process or container with restricted permissions, and always validate input size before handing it to workers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نقل مخزن كبير إلى عامل دون نسخ والتحقق من انتقال الملكية",
          en: "Transfer a large buffer to a worker zero-copy and verify ownership moved",
        },
        prompt: {
          ar: "اكتب دالة `checksumInWorker(buffer: ArrayBuffer): Promise<number>` تنشئ عاملًا من ملف `checksum-worker.mjs`، وترسل المخزن عبر `transferList`، وتعيد المجموع الاختباري، مع رفض الوعد عند حدث `error` أو خروج غير صفري، وإنهاء العامل دائمًا في `finally`. تحقق في شيفرة الاختبار من أن `buffer.byteLength` أصبح صفرًا بعد الإرسال.",
          en: "Write `checksumInWorker(buffer: ArrayBuffer): Promise<number>` that spawns a worker from `checksum-worker.mjs`, sends the buffer via `transferList`, returns the checksum, rejects on `error` or non-zero exit, and always terminates the worker in `finally`. In your test code, assert that `buffer.byteLength` is zero after sending.",
        },
        requirements: {
          ar: [
            "استخدام `new Worker(new URL('./checksum-worker.mjs', import.meta.url))` وتمرير المخزن ضمن `transferList` لا نسخه.",
            "رفض الوعد عند حدثَي `error` و`exit` غير الصفري حتى لا يعلّق المستدعي إلى الأبد.",
            "استدعاء `worker.terminate()` في `finally`، والتحقق من `buffer.byteLength === 0` بعد الإرسال.",
          ],
          en: [
            "Use `new Worker(new URL('./checksum-worker.mjs', import.meta.url))` and pass the buffer in `transferList`, not as a clone.",
            "Reject the promise on `error` and on non-zero `exit` so the caller never hangs forever.",
            "Call `worker.terminate()` in `finally`, and assert `buffer.byteLength === 0` after sending.",
          ],
        },
        hint: {
          ar: "غلّف أحداث العامل في وعد واحد: `once('message')` للحل، و`once('error')` و`once('exit')` للرفض، وتذكّر أن النقل يحدث لحظة استدعاء `postMessage` لا عند وصول الرد.",
          en: "Wrap the worker events in one promise: `once('message')` to resolve, `once('error')` and `once('exit')` to reject, and remember the transfer happens at `postMessage` time, not when the reply arrives.",
        },
        solution: {
          language: "typescript",
          code: `// checksum-in-worker.ts
import { Worker } from "node:worker_threads";

export async function checksumInWorker(buffer: ArrayBuffer): Promise<number> {
  const worker = new Worker(
    new URL("./checksum-worker.mjs", import.meta.url),
  );
  try {
    const checksum = await new Promise<number>((resolve, reject) => {
      worker.once("message", (msg: { checksum: number }) =>
        resolve(msg.checksum),
      );
      worker.once("error", reject);
      worker.once("exit", (code) => {
        if (code !== 0) reject(new Error(\`worker exited with code \${code}\`));
      });
      // transferList moves ownership: no copy of the bytes is made.
      worker.postMessage({ id: 1, buffer }, [buffer]);
    });
    return checksum;
  } finally {
    await worker.terminate();
  }
}

// Usage / verification:
const payload = new ArrayBuffer(1024 * 1024);
new Uint8Array(payload).fill(3);
const pending = checksumInWorker(payload);
console.log("byteLength right after postMessage:", payload.byteLength); // 0
console.log("checksum:", await pending);`,
          explanation: {
            ar: "مرّرنا المخزن ضمن `transferList` فنُقلت ملكيته دون نسخ وأصبح `byteLength` صفرًا في الخيط الرئيسي فورًا، وربطنا الوعد بأحداث `message` و`error` و`exit` مع إنهاء العامل في `finally` مهما كانت النتيجة.",
            en: "Passing the buffer in `transferList` moves ownership without copying, so `byteLength` is zero in the main thread immediately; the promise is bound to `message`, `error`, and `exit`, and the worker is terminated in `finally` whatever happens.",
          },
        },
      },
      {
        title: {
          ar: "قرار توسّع مبني على الأرقام: متى تضيف نسخًا ومتى تصلح قاعدة البيانات؟",
          en: "A numbers-driven scaling decision: when to add replicas and when to fix the database",
        },
        prompt: {
          ar: "خدمة Node.js تعمل بنسختين خلف موازِن أحمال. عند ذروة الحمل: معالج كل نسخة عند 35%، زمن استجابة `p95` ارتفع من 120ms إلى 900ms، ومعالج `PostgreSQL` عند 96% مع 190 اتصالًا نشطًا من أصل 200. اكتب دالة `diagnoseScaling(metrics)` تعيد قرارًا نصيًا مبررًا: إضافة نسخ تطبيق، أو إضافة عمال، أو معالجة قاعدة البيانات أولًا، بناءً على عتبات صريحة تضعها وتوثّقها.",
          en: "A Node.js service runs two replicas behind a load balancer. At peak: each replica's CPU is at 35%, `p95` latency rose from 120ms to 900ms, and `PostgreSQL` CPU is at 96% with 190 of 200 connections active. Write `diagnoseScaling(metrics)` returning a justified decision—add app replicas, add workers, or fix the database first—based on explicit thresholds you define and document.",
        },
        requirements: {
          ar: [
            "إذا تجاوز معالج قاعدة البيانات 85% أو اتصالاتها 90% من الحد، أعد قرار معالجة قاعدة البيانات (فهارس، كاش، تجميع اتصالات) قبل أي توسّع تطبيقي.",
            "إذا كان معالج التطبيق فوق 80% وكانت قاعدة البيانات مرتاحة، أعد قرار إضافة نسخ أو عمال `cluster`.",
            "إذا كان كل شيء منخفضًا وبقي زمن الاستجابة مرتفعًا، أعد قرار التحقيق في انتظار `I/O` خارجي أو حجب حلقة الأحداث قبل التوسّع.",
          ],
          en: [
            "If database CPU exceeds 85% or connections exceed 90% of the limit, return a fix-the-database decision (indexes, cache, connection pooling) before any app scaling.",
            "If app CPU is above 80% while the database is comfortable, return an add-replicas-or-cluster-workers decision.",
            "If everything is low yet latency stays high, return an investigate-external-I/O-or-event-loop-blocking decision before scaling.",
          ],
        },
        hint: {
          ar: "رتّب الفحوص من عنق الزجاجة الأعمق إلى الأقرب: قاعدة البيانات أولًا، ثم معالج التطبيق، ثم الانتظار الخارجي؛ فإضافة نسخ فوق قاعدة مشبعة تزيد الاتصالات والازدحام.",
          en: "Order checks from the deepest bottleneck outward: database first, then app CPU, then external waiting; adding replicas on top of a saturated database only adds connections and congestion.",
        },
        solution: {
          language: "typescript",
          code: `export interface ScalingMetrics {
  appCpuPercent: number;      // per-replica CPU at peak
  dbCpuPercent: number;       // PostgreSQL CPU at peak
  dbConnectionsUsed: number;
  dbConnectionsLimit: number;
  p95LatencyMs: number;
  baselineP95Ms: number;
}

export function diagnoseScaling(m: ScalingMetrics): string {
  const dbConnRatio = m.dbConnectionsUsed / m.dbConnectionsLimit;

  // 1) Deepest bottleneck first: a saturated database gets WORSE with
  //    more app replicas (more pools, more queries, more contention).
  if (m.dbCpuPercent > 85 || dbConnRatio > 0.9) {
    return [
      "FIX_DATABASE_FIRST:",
      "add/verify indexes, cache hot reads in Redis,",
      "shrink per-replica pools or add PgBouncer, consider read replicas.",
      "Do NOT add app replicas yet.",
    ].join(" ");
  }

  // 2) App CPU saturated while the database has headroom:
  //    horizontal scaling (or cluster workers per machine) will help.
  if (m.appCpuPercent > 80) {
    return "SCALE_APP: add stateless replicas behind the load balancer " +
      "or cluster workers per machine; re-check DB headroom after.";
  }

  // 3) Nothing is saturated but latency tripled: the time is spent
  //    WAITING (slow downstream I/O) or BLOCKED (event-loop stalls).
  if (m.p95LatencyMs > m.baselineP95Ms * 3) {
    return "INVESTIGATE_WAITING: profile event-loop lag and downstream " +
      "latency (DB query time, Redis, third-party APIs) before scaling.";
  }

  return "HEALTHY: no scaling action justified by current metrics.";
}

// The scenario from the prompt:
console.log(diagnoseScaling({
  appCpuPercent: 35, dbCpuPercent: 96,
  dbConnectionsUsed: 190, dbConnectionsLimit: 200,
  p95LatencyMs: 900, baselineP95Ms: 120,
}));
// -> FIX_DATABASE_FIRST: ... (adding replicas would worsen contention)`,
          explanation: {
            ar: "فحصنا قاعدة البيانات أولًا لأنها عنق الزجاجة الأعمق: معالجها عند 96% واتصالاتها شبه ممتلئة، فإضافة نسخ تطبيق ستضيف تجمّعات اتصالات واستعلامات فوقها وتزيد الازدحام. لا يصبح التوسّع التطبيقي قرارًا صحيحًا إلا عندما يتشبع معالج التطبيق مع بقاء هامش مريح في قاعدة البيانات.",
            en: "The database is checked first because it is the deepest bottleneck: at 96% CPU with connections nearly exhausted, extra app replicas would add pools and queries on top and worsen contention. App scaling becomes correct only when app CPU saturates while the database still has comfortable headroom.",
          },
        },
      },
    ],
    takeawaysAr: [
      "صنّف العمل أولًا: `I/O-Bound` يبقى على الخيط الرئيسي مع `async`، و`CPU-Bound` الطويل ينتقل إلى `worker_threads` أو طابور خلفية حتى لا يحجب حلقة الأحداث.",
      "مرّر البيانات الكبيرة إلى العمال عبر `transferList` لنقل الملكية دون نسخ، واحصر `SharedArrayBuffer` و`Atomics` في عدّادات وأعلام ضيقة النطاق.",
      "ابنِ تجمّع عمال ثابتًا بحجم `os.availableParallelism()` وطابور محدود يرفض بـ`503` عند التشبع، مع استبدال العمال المنهارين ومهلة لكل مهمة.",
      "استخدم `cluster` لاستغلال أنوية جهاز واحد بمنفذ مشترك، وتوسّع أفقيًا بنسخ عديمة الحالة خلف موازِن أحمال دون جلسات لاصقة.",
      "تذكّر حد التوسّع: إذا تشبعت `PostgreSQL` فالمزيد من النسخ يفاقم الازدحام؛ عالج الفهارس والتخزين المؤقت وتجميع الاتصالات أولًا.",
    ],
    takeawaysEn: [
      "Classify work first: I/O-bound stays on the main thread with `async`; long CPU-bound work moves to `worker_threads` or a background queue so it never blocks the event loop.",
      "Pass large data to workers via `transferList` for zero-copy ownership transfer, and confine `SharedArrayBuffer` plus `Atomics` to narrow counters and flags.",
      "Build a fixed worker pool sized by `os.availableParallelism()` with a bounded queue that rejects with `503` under saturation, crash replacement, and per-task timeouts.",
      "Use `cluster` to exploit one machine's cores through a shared port, and scale horizontally with stateless replicas behind a load balancer—no sticky sessions.",
      "Respect the scaling limit: if `PostgreSQL` is saturated, more replicas worsen contention; fix indexes, caching, and connection pooling first.",
    ],
    glossary: [
      {
        term: "CPU-Bound vs I/O-Bound",
        definition: {
          ar: "عمل `CPU-Bound` يستهلك وقت المعالج في الحساب فيحجب حلقة الأحداث، بينما عمل `I/O-Bound` يقضي وقته منتظرًا الشبكة أو القرص أو قاعدة البيانات فيناسب نموذج Node.js غير الحاجب.",
          en: "CPU-bound work spends its time computing and blocks the event loop, while I/O-bound work spends its time waiting on network, disk, or database and fits Node.js's non-blocking model.",
        },
      },
      {
        term: "Worker Pool (Bounded Queue)",
        definition: {
          ar: "مجموعة ثابتة من خيوط العمال طويلة العمر تستقبل المهام من طابور انتظار له سقف صريح، فيُرفض الحمل الزائد فورًا بدل تراكمه في الذاكرة.",
          en: "A fixed set of long-lived worker threads fed from a waiting queue with an explicit ceiling, so excess load is rejected immediately instead of accumulating in memory.",
        },
      },
      {
        term: "TransferList (Zero-Copy Transfer)",
        definition: {
          ar: "قائمة كائنات قابلة للنقل مثل `ArrayBuffer` تنتقل ملكيتها إلى العامل دون نسخ بايتاتها، وتصبح غير قابلة للاستخدام في المُرسل.",
          en: "A list of transferable objects such as `ArrayBuffer` whose ownership moves to the worker without copying bytes, becoming unusable in the sender.",
        },
      },
      {
        term: "SharedArrayBuffer + Atomics",
        definition: {
          ar: "ذاكرة مشتركة تراها خيوط متعددة في الوقت نفسه، لا تُقرأ ولا تُكتب بأمان إلا عبر عمليات `Atomics` الذرية التي تمنع سباقات التزامن.",
          en: "Memory visible to multiple threads simultaneously, safely read and written only through atomic `Atomics` operations that prevent race conditions.",
        },
      },
      {
        term: "Stateless Service / Horizontal Scaling",
        definition: {
          ar: "خدمة لا تحفظ جلسات أو حالة في ذاكرة العملية بل في مخازن خارجية مشتركة، فيمكن تشغيل نسخ متماثلة منها خلف موازِن أحمال وإضافة نسخ أو حذفها بحرية.",
          en: "A service keeping no sessions or state in process memory—shared state lives in external stores—so identical replicas can run behind a load balancer and be added or removed freely.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// worker-pool-demo.mjs (Node.js 22 LTS ESM)
// Bounded worker pool: CPU-bound checksum tasks run off the main thread.
// In production the worker code lives in its own file loaded via
// new Worker(new URL("./checksum-worker.mjs", import.meta.url));
// { eval: true } keeps this demo self-contained in a single file.
import { Worker } from "node:worker_threads";
import { availableParallelism } from "node:os";

const workerSource = \`
const { parentPort, workerData } = require("node:worker_threads");
// Shared counter incremented atomically by every worker (demo of Atomics).
const counter = new Int32Array(workerData.sharedCounter);

parentPort.on("message", ({ id, buffer }) => {
  // The ArrayBuffer was transferred (zero-copy); this worker now owns it.
  const bytes = new Uint8Array(buffer);
  let checksum = 0;
  for (let round = 0; round < 2000; round += 1) {
    for (const byte of bytes) {
      checksum = (checksum * 31 + byte) >>> 0; // CPU-bound busy work
    }
  }
  Atomics.add(counter, 0, 1);
  parentPort.postMessage({ id, checksum, byteLength: bytes.byteLength });
});
\`;

class BoundedWorkerPool {
  #idle = [];
  #queue = [];
  #pending = new Map();
  #nextId = 1;

  constructor(size, maxQueue, sharedCounter) {
    this.maxQueue = maxQueue;
    for (let i = 0; i < size; i += 1) {
      const worker = new Worker(workerSource, {
        eval: true,
        workerData: { sharedCounter },
      });
      worker.on("message", ({ id, ...result }) => {
        this.#pending.get(id)?.resolve(result);
        this.#pending.delete(id);
        this.#dispatch(worker);
      });
      worker.on("error", (err) => console.error("worker error:", err));
      this.#idle.push(worker);
    }
    this.workers = [...this.#idle];
  }

  #dispatch(worker) {
    const next = this.#queue.shift();
    if (next) {
      this.#pending.set(next.id, next);
      worker.postMessage({ id: next.id, buffer: next.buffer }, [next.buffer]);
    } else {
      this.#idle.push(worker);
    }
  }

  run(buffer) {
    return new Promise((resolve, reject) => {
      const task = { id: this.#nextId++, buffer, resolve, reject };
      const worker = this.#idle.pop();
      if (worker) {
        this.#pending.set(task.id, task);
        // transferList moves ownership of the ArrayBuffer: no copy is made,
        // and the main thread can no longer use \`buffer\` afterwards.
        worker.postMessage({ id: task.id, buffer }, [buffer]);
      } else if (this.#queue.length < this.maxQueue) {
        this.#queue.push(task); // bounded queue = backpressure, not memory growth
      } else {
        reject(new Error("Pool queue full: shed load with 503 + Retry-After"));
      }
    });
  }

  async terminate() {
    await Promise.all(this.workers.map((worker) => worker.terminate()));
  }
}

const poolSize = Math.min(4, availableParallelism());
const sharedCounter = new SharedArrayBuffer(Int32Array.BYTES_PER_ELEMENT);
const pool = new BoundedWorkerPool(poolSize, 8, sharedCounter);

console.log(\`availableParallelism=\${availableParallelism()} poolSize=\${poolSize}\`);

// The event loop stays responsive while workers crunch: this timer fires
// on time even though 6 CPU-bound tasks are running in parallel.
const startedAt = Date.now();
setTimeout(() => {
  console.log(\`main thread timer fired after \${Date.now() - startedAt}ms (not blocked)\`);
}, 10);

const jobs = Array.from({ length: 6 }, (_, i) => {
  const buffer = new ArrayBuffer(4096);
  new Uint8Array(buffer).fill(i + 1);
  return pool.run(buffer);
});
const results = await Promise.all(jobs);
for (const [index, result] of results.entries()) {
  console.log(\`job \${index}: checksum=\${result.checksum} bytes=\${result.byteLength}\`);
}
console.log(
  "tasks completed (SharedArrayBuffer + Atomics):",
  Atomics.load(new Int32Array(sharedCounter), 0),
);

await pool.terminate();
console.log("pool terminated cleanly");`,
    quiz: [
      {
        questionAr:
          "نقطة نهاية توليد تقارير `PDF` تستغرق 900ms من الحساب المتزامن، وخلال الذروة تتجمد كل الطلبات الأخرى وتفشل فحوص الصحة. ما الإصلاح الهندسي الصحيح أولًا؟",
        questionEn:
          "A PDF report endpoint burns 900ms of synchronous computation; at peak every other request freezes and health checks fail. What is the correct first fix?",
        optionsAr: [
          "زيادة مهلة فحص الصحة حتى لا يفشل أثناء توليد التقرير.",
          "نقل توليد التقرير إلى تجمّع `worker_threads` محدود الطابور أو طابور مهام خلفية، فيبقى الخيط الرئيسي حرًا لخدمة الطلبات وفحوص الصحة.",
          "تشغيل نسخ إضافية من الخدمة مع بقاء الحساب على الخيط الرئيسي في كل نسخة.",
          "تغليف الحساب في `async` function مع `await` في بدايتها فقط.",
        ],
        optionsEn: [
          "Raise the health-check timeout so it stops failing during report generation.",
          "Move report generation into a bounded `worker_threads` pool or a background job queue, keeping the main thread free for requests and health checks.",
          "Run more replicas while keeping the computation on each replica's main thread.",
          "Wrap the computation in an `async` function with a single `await` at the top.",
        ],
        answer: 1,
        explanationAr:
          "المشكلة حجب حلقة الأحداث بحساب `CPU-Bound` طويل؛ رفع المهلة يخفي العرض، والنسخ الإضافية تتجمد كلها بالطريقة نفسها، و`await` واحد لا يقسّم الحساب. الحل نقل الحساب خارج الخيط الرئيسي مع طابور محدود يرفض الحمل الزائد صراحةً.",
        explanationEn:
          "The root cause is event-loop blocking by long CPU-bound computation; a longer timeout hides the symptom, extra replicas freeze identically, and one `await` does not split the computation. Move the work off the main thread behind a bounded queue that sheds excess load explicitly.",
      },
      {
        questionAr:
          "ترسل خدمة معالجة صور مخازن `ArrayBuffer` بحجم 20MB إلى العمال عبر `postMessage` العادي، فتتضاعف الذاكرة ويبطؤ كل طلب. ما التحسين الأدق؟",
        questionEn:
          "An image service sends 20MB `ArrayBuffer` payloads to workers via plain `postMessage`, doubling memory and slowing every request. What is the precise optimization?",
        optionsAr: [
          "تمرير المخزن ضمن `transferList` لنقل ملكيته إلى العامل دون نسخ بايتاته، مع عدم استخدامه في الخيط الرئيسي بعد الإرسال.",
          "تحويل المخزن إلى سلسلة `Base64` قبل إرساله إلى العامل.",
          "تقسيم المخزن إلى رسائل صغيرة كثيرة عبر `postMessage` متكرر.",
          "حفظ المخزن في `SharedArrayBuffer` وقراءته من كل الخيوط دون أي تنسيق.",
        ],
        optionsEn: [
          "Pass the buffer in `transferList` to transfer ownership to the worker without copying its bytes, and stop using it in the main thread after sending.",
          "Convert the buffer to a `Base64` string before sending it to the worker.",
          "Split the buffer into many small `postMessage` calls.",
          "Store it in a `SharedArrayBuffer` and let all threads read it with no coordination.",
        ],
        answer: 0,
        explanationAr:
          "`postMessage` العادي ينسخ البيانات بالنسخ الهيكلي، بينما `transferList` ينقل ملكية `ArrayBuffer` فورًا دون نسخ. `Base64` يكبّر البيانات، والتقسيم يضاعف كلفة الرسائل، والذاكرة المشتركة بلا تنسيق `Atomics` تفتح سباقات تزامن.",
        explanationEn:
          "Plain `postMessage` structured-clones the data, while `transferList` moves `ArrayBuffer` ownership instantly with no copy. Base64 inflates the payload, splitting multiplies message overhead, and uncoordinated shared memory invites race conditions.",
      },
      {
        questionAr:
          "أثناء ذروة مفاجئة امتلأ طابور تجمّع العمال. أي سلوك يحمي الخدمة ويمنح العملاء فرصة عادلة؟",
        questionEn:
          "During a sudden spike the worker pool queue fills up. Which behavior protects the service and treats clients fairly?",
        optionsAr: [
          "قبول كل المهام في مصفوفة انتظار غير محدودة حتى يفرغ العمال.",
          "إنشاء عامل جديد لكل مهمة زائدة حتى تنتهي الذروة.",
          "إنهاء العملية وإعادة تشغيلها لتفريغ الطابور.",
          "رفض المهام الزائدة فورًا بخطأ يتحول إلى `503` مع `Retry-After`، فيعيد العميل أو موازِن الأحمال المحاولة لاحقًا أو على نسخة أخرى.",
        ],
        optionsEn: [
          "Accept every task into an unbounded waiting array until workers drain it.",
          "Spawn a new worker for each excess task until the spike passes.",
          "Terminate and restart the process to clear the queue.",
          "Reject excess tasks immediately with an error mapped to `503` plus `Retry-After`, so clients or the load balancer retry later or on another replica.",
        ],
        answer: 3,
        explanationAr:
          "الطابور المحدود مع الرفض السريع هو ضغط عكسي (`Backpressure`) صريح: يحمي الذاكرة وزمن الانتظار، ويحوّل التشبع إلى إشارة واضحة قابلة لإعادة المحاولة، بدل انهيار `OOM` يفقد كل المهام أو عاصفة خيوط تلتهم الموارد.",
        explanationEn:
          "A bounded queue with fast rejection is explicit backpressure: it protects memory and wait times and turns saturation into a clear, retryable signal, instead of an OOM crash losing every task or a thread storm consuming all resources.",
      },
      {
        questionAr:
          "فريق يشغّل 6 نسخ خلف موازِن أحمال لكن تسجيل الدخول يفشل عشوائيًا ما لم تُفعَّل الجلسات اللاصقة، وقاعدة البيانات عند 95% من معالجها. ما التشخيص والقرار الصحيحان؟",
        questionEn:
          "A team runs 6 replicas behind a load balancer, but login fails randomly unless sticky sessions are enabled, and the database is at 95% CPU. What are the correct diagnosis and decision?",
        optionsAr: [
          "الجلسات محفوظة في ذاكرة كل عملية؛ انقلها إلى `Redis` لتصبح النسخ عديمة الحالة، وعالج تشبع قاعدة البيانات قبل إضافة أي نسخ جديدة.",
          "موازِن الأحمال معطّل؛ استبدله بآخر يدعم جلسات لاصقة أطول عمرًا.",
          "عدد النسخ غير كافٍ؛ ارفعه إلى 12 نسخة لتخفيف الضغط عن قاعدة البيانات.",
          "المشكلة في `cluster`؛ عطّله واعتمد على عملية واحدة كبيرة.",
        ],
        optionsEn: [
          "Sessions live in each process's memory; move them to `Redis` so replicas become stateless, and fix database saturation before adding replicas.",
          "The load balancer is broken; replace it with one supporting longer-lived sticky sessions.",
          "There are too few replicas; raise the count to 12 to relieve the database.",
          "The problem is `cluster`; disable it and rely on one large process.",
        ],
        answer: 0,
        explanationAr:
          "فشل الدخول دون جلسات لاصقة علامة كلاسيكية على حالة محلية في ذاكرة العملية؛ الحل جلسات مشتركة في `Redis`. وبما أن قاعدة البيانات مشبعة، فإن مضاعفة النسخ تضيف اتصالات واستعلامات فوقها فتزيد الازدحام بدل تخفيفه.",
        explanationEn:
          "Login failing without sticky sessions is the classic symptom of process-local state; shared sessions in `Redis` are the fix. And with the database saturated, doubling replicas adds connections and queries on top of it, worsening contention instead of relieving it.",
      },
    ],
  },
  {
    slug: "nodejs-production-deployment-graceful-shutdown",
    titleAr: "النشر الإنتاجي والإيقاف الرشيق وإدارة العمليات",
    titleEn: "Production deployment, graceful shutdown, and process management",
    summaryAr:
      "نقل خدمة Node.js 22 من جهاز التطوير إلى إنتاج آمن قابل للتشغيل والصيانة: ضبط `NODE_ENV=production` وإعدادات عامل اثني عشر (`Twelve-Factor`) تأتي كلها من متغيرات البيئة مع تحقق صارم عند الإقلاع، بناء صورة `Docker` متعددة المراحل (`Multi-Stage`) صغيرة تعمل بمستخدم غير جذري (`Non-Root`) مع `.dockerignore` وفحص صحة (`HEALTHCHECK`)، معالجة إشارتَي `SIGTERM` و`SIGINT` بإيقاف رشيق (`Graceful Shutdown`) يقلب الجاهزية أولًا ثم يصرّف الطلبات الجارية ويغلق تجمّعات `PostgreSQL` و`Redis` ضمن مهلة قسرية، والتمييز بين فحصَي الجاهزية (`Readiness`) والحيوية (`Liveness`)، وإنهاء `TLS` عند وكيل عكسي (`Reverse Proxy`)، واختيار مدير عمليات أو منسّق (`systemd`/`Kubernetes`) ونشر بلا توقف (`Zero-Downtime`)، مع سياسة صارمة لأخطاء `uncaughtException` و`unhandledRejection`: تسجيل ثم خروج وإعادة تشغيل.",
    summaryEn:
      "Taking a Node.js 22 service from a development machine to safe, operable production: setting `NODE_ENV=production` with twelve-factor configuration sourced entirely from environment variables and validated strictly at startup, building a small multi-stage Docker image that runs as a non-root user with `.dockerignore` and a `HEALTHCHECK`, handling `SIGTERM`/`SIGINT` with graceful shutdown that flips readiness first, drains in-flight requests, and closes `PostgreSQL`/`Redis` pools within a forced-exit deadline, distinguishing readiness from liveness probes, terminating TLS at a reverse proxy, choosing between process managers and orchestrators (`systemd`/`Kubernetes`) for zero-downtime deploys, and enforcing a strict `uncaughtException`/`unhandledRejection` policy: log, exit, restart.",
    duration: "150 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/process.html",
    prerequisitesAr: [
      "بناء خادم `node:http` مع تجمّعات اتصال `PostgreSQL` وعميل `Redis` كما في الوحدة الثانية، وفهم إغلاقها النظيف.",
      "أساسيات متغيرات البيئة (`process.env`) والفرق بين إعدادات التطوير والإنتاج، وعدم وضع الأسرار في الشيفرة.",
      "مفاهيم أولية عن الحاويات (`Docker`) والإشارات (`Signals`) في لينكس وموازِنات الأحمال وفحوص الصحة.",
    ],
    prerequisitesEn: [
      "Building a `node:http` server with `PostgreSQL` connection pools and a `Redis` client as in Unit 2, including closing them cleanly.",
      "Environment-variable basics (`process.env`), the development/production configuration split, and keeping secrets out of code.",
      "Introductory concepts of Docker containers, Linux signals, load balancers, and health probes.",
    ],
    objectivesAr: [
      "ضبط إعدادات الإنتاج بعامل اثني عشر: كل الإعدادات من البيئة، تحقق صارم يفشل سريعًا عند الإقلاع، و`NODE_ENV=production` دون أسرار في الصورة أو الشيفرة.",
      "بناء صورة `Docker` متعددة المراحل صغيرة بمستخدم غير جذري و`.dockerignore` وفحص صحة، واختيار واعٍ بين `node:22-alpine` و`node:22-slim`.",
      "تنفيذ إيقاف رشيق كامل عند `SIGTERM`/`SIGINT`: قلب الجاهزية، `server.close()`، إغلاق الاتصالات الخاملة، تصريف الطلبات، إغلاق التجمّعات، ومهلة خروج قسري.",
      "التمييز عمليًا بين فحص الجاهزية (`Readiness`) وفحص الحيوية (`Liveness`) وتوظيفهما في النشر بلا توقف خلف وكيل عكسي ينهي `TLS`.",
      "اختيار طبقة إدارة العمليات المناسبة (`systemd` أو مدير عمليات أو `Kubernetes`) وتطبيق سياسة تسجيل-ثم-خروج عند الأخطاء القاتلة غير الملتقطة.",
    ],
    objectivesEn: [
      "Configure production twelve-factor style: all configuration from the environment, strict fail-fast validation at startup, and `NODE_ENV=production` with no secrets in the image or code.",
      "Build a small multi-stage Docker image with a non-root user, `.dockerignore`, and a healthcheck, choosing deliberately between `node:22-alpine` and `node:22-slim`.",
      "Implement complete graceful shutdown on `SIGTERM`/`SIGINT`: flip readiness, `server.close()`, close idle connections, drain requests, close pools, and enforce a forced-exit deadline.",
      "Distinguish readiness from liveness probes in practice and use them for zero-downtime deploys behind a TLS-terminating reverse proxy.",
      "Choose the right process-management layer (`systemd`, a process manager, or `Kubernetes`) and enforce a log-then-exit policy for uncaught fatal errors.",
    ],
    explanationAr: [
      "الفرق بين خدمة تعمل على جهاز المطور وخدمة إنتاجية ليس في شيفرة الأعمال بل في كل ما حولها: كيف تُضبط، وكيف تُبنى، وكيف تُشغَّل، وكيف تتوقف، وكيف تُستبدل بإصدار جديد دون إسقاط طلبات المستخدمين. نقطة البداية هي **الإعدادات**: وفق منهجية العوامل الاثني عشر (`Twelve-Factor`) تأتي كل الإعدادات التي تختلف بين البيئات — المنفذ، روابط قاعدة البيانات و`Redis`، الأسرار، حدود التجمّعات — من متغيرات البيئة (`process.env`) لا من ملفات داخل المستودع، وتُقرأ مرة واحدة عند الإقلاع وتُتحقق بصرامة بحيث تفشل العملية فورًا برسالة واضحة إذا غاب متغير إلزامي أو كان غير صالح، بدل أن تنهار بعد ساعة عند أول طلب. وضبط `NODE_ENV=production` ليس شكليًا: مكتبات كثيرة تغيّر سلوكها بناءً عليه (رسائل خطأ مختصرة، تخزين مؤقت للقوالب، تعطيل أدوات تصحيح)، وتركه على `development` في الإنتاج يسرّب تفاصيل داخلية ويبطئ الخدمة.",
      "ثم تأتي **الحاوية**: صورة `Docker` متعددة المراحل (`Multi-Stage Build`) تبني التطبيق وتثبّت الاعتماديات في مرحلة بناء، ثم تنسخ الناتج فقط إلى صورة تشغيل نظيفة صغيرة. اختر قاعدة واعية: `node:22-alpine` أصغر لكنها تستخدم مكتبة `musl` التي قد تكسر الاعتماديات الأصلية (`Native Addons`) المبنية لـ`glibc`، بينما `node:22-slim` أكبر قليلًا وأكثر توافقًا؛ القرار يعتمد على اعتمادياتك لا على الموضة. داخل الصورة: شغّل العملية بمستخدم غير جذري (`USER node`) حتى لا يتحول أي اختراق إلى سيطرة كاملة على الحاوية، واكتب `.dockerignore` يستبعد `node_modules` و`.git` وملفات `.env` حتى لا تتسرب الأسرار أو تتضخم الصورة، وثبّت الاعتماديات من ملف القفل (`npm ci`) لبناء قابل للتكرار، وأضف `HEALTHCHECK` يستعلم نقطة حيوية خفيفة. ولا تضع الأسرار أبدًا في طبقات الصورة (`ENV SECRET=...` في `Dockerfile`)؛ تُحقن الأسرار وقت التشغيل من مدير أسرار أو متغيرات بيئة المنصة.",
      "قلب هذا الدرس هو **الإيقاف الرشيق (`Graceful Shutdown`)**، لأن كل نشر جديد وكل إعادة تشغيل وكل تقليص لعدد النسخ يبدأ بإشارة إيقاف: `SIGTERM` من المنسّق أو مدير العمليات، و`SIGINT` من الطرفية (`Ctrl+C`). العملية التي تتجاهل الإشارة أو تُقتل فورًا تقطع الطلبات الجارية في منتصفها: دفعات نصف مكتملة، معاملات قاعدة بيانات ملغاة، وردود `502` للمستخدمين. التسلسل الصحيح مرتب بعناية: أولًا اقلب علم الجاهزية (`Readiness`) إلى غير جاهز حتى يتوقف موازِن الأحمال عن إرسال طلبات جديدة، ثم استدعِ `server.close()` لرفض اتصالات جديدة مع إبقاء الجارية، وأغلق الاتصالات الخاملة (`server.closeIdleConnections()`) حتى لا تحجز اتصالات `Keep-Alive` الصامتة الإغلاق إلى الأبد — وكرر ذلك دوريًا لأن الاتصال المشغول يصبح خاملًا لحظة انتهاء رده — وانتظر تصريف (`Drain`) الطلبات الجارية، ثم أغلق تجمّعات `PostgreSQL` وعميل `Redis` بعد أن يستحيل أن يستخدمهما معالج، وكل ذلك ضمن مهلة قسرية (`Force-Exit Timeout`) أقصر من مهلة المنسّق قبل `SIGKILL`، تنهي العملية برمز غير صفري إذا علق التصريف. واجعل التسلسل آمنًا ضد إشارة ثانية أثناء الإيقاف حتى لا يبدأ مرتين.",
      "حول العملية تقف طبقة التشغيل: **وكيل عكسي (`Reverse Proxy`)** مثل `Nginx` أو موازِن أحمال سحابي ينهي اتصالات `TLS` (`TLS Termination`) ويمرر الطلبات إلى Node.js عبر شبكة داخلية، مع تمرير ترويسات موثوقة فقط (`X-Forwarded-For` من وكلاء معروفين كما تعلمنا في درس تحديد المعدل). ويدير عمر العملية إما `systemd` على خادم تقليدي (إعادة تشغيل عند الانهيار، إيقاف بـ`SIGTERM` مع مهلة)، أو مدير عمليات مثل `PM2`، أو منسّق حاويات مثل `Kubernetes` الذي يضيف فحوص جاهزية وحيوية ونشرًا متدحرجًا (`Rolling Update`): تبدأ النسخ الجديدة، تنجح جاهزيتها، ثم تُصرَّف القديمة وتُوقف رشيقيًا، فيتحقق النشر بلا توقف (`Zero-Downtime Deploy`). هنا يظهر الفرق الحاسم بين الفحصين: فشل **الجاهزية** يعني إخراج النسخة من موازِن الأحمال مؤقتًا دون قتلها (مثال: قاعدة البيانات غير متاحة لحظيًا أو الإيقاف جارٍ)، بينما فشل **الحيوية** يعني أن العملية عالقة ويجب إعادة تشغيلها؛ خلطهما — كجعل الحيوية تعتمد على قاعدة البيانات — يحوّل عطلًا عابرًا في قاعدة البيانات إلى عاصفة إعادة تشغيل لكل النسخ. وأخيرًا سياسة الأخطاء القاتلة: عند `uncaughtException` أو `unhandledRejection` تكون العملية في حالة غير معروفة قد تكون مفسدة، فلا تتابع العمل أملًا في النجاة؛ سجّل الخطأ بسياق كامل، أوقف قبول الطلبات، اخرج برمز غير صفري، ودع المشرف يعيد تشغيل نسخة نظيفة — الاستمرار بعد خطأ غير ملتقط مقامرة بسلامة البيانات.",
    ],
    explanationEn: [
      "The difference between a service that runs on a developer's machine and a production service is not the business code but everything around it: how it is configured, built, run, stopped, and replaced by a new version without dropping user requests. It starts with **configuration**: following the twelve-factor methodology, everything that varies between environments—port, database and `Redis` URLs, secrets, pool limits—comes from environment variables (`process.env`), not files in the repository, read once at startup and validated strictly so the process fails immediately with a clear message if a required variable is missing or invalid, instead of collapsing an hour later on the first request. Setting `NODE_ENV=production` is not cosmetic either: many libraries change behavior based on it (terse error messages, template caching, disabled debug tooling), and leaving it on `development` in production leaks internals and slows the service.",
      "Next comes the **container**: a multi-stage Docker image builds the app and installs dependencies in a build stage, then copies only the result into a small clean runtime image. Choose the base deliberately: `node:22-alpine` is smaller but uses the `musl` libc, which can break native addons built for `glibc`, while `node:22-slim` is slightly larger and more compatible; the decision depends on your dependencies, not fashion. Inside the image: run as a non-root user (`USER node`) so a compromise does not become full container control, write a `.dockerignore` excluding `node_modules`, `.git`, and `.env` files so secrets never leak and the image stays lean, install from the lockfile (`npm ci`) for reproducible builds, and add a `HEALTHCHECK` polling a lightweight liveness endpoint. Never bake secrets into image layers (`ENV SECRET=...` in the `Dockerfile`); secrets are injected at runtime from a secret manager or platform environment.",
      "The heart of this lesson is **graceful shutdown**, because every deploy, restart, and scale-down begins with a stop signal: `SIGTERM` from the orchestrator or process manager, `SIGINT` from the terminal (`Ctrl+C`). A process that ignores the signal or is killed instantly severs in-flight requests mid-flight: half-written batches, aborted database transactions, `502` responses for users. The correct sequence is carefully ordered: first flip the readiness flag to not-ready so the load balancer stops sending new requests, then call `server.close()` to refuse new connections while keeping existing ones, close idle connections (`server.closeIdleConnections()`) so silent keep-alive sockets cannot hold shutdown open forever—repeating this periodically, because a busy connection becomes idle the moment its response finishes—wait for in-flight requests to drain, then close the `PostgreSQL` pools and `Redis` client once no handler can use them, all within a forced-exit deadline shorter than the orchestrator's grace period before `SIGKILL`, exiting non-zero if draining stalls. Make the sequence safe against a second signal arriving mid-shutdown so it never runs twice.",
      "Around the process stands the operations layer: a **reverse proxy** such as `Nginx` or a cloud load balancer terminates TLS and forwards requests to Node.js over a private network, passing only trusted headers (`X-Forwarded-For` from known proxies, as learned in the rate-limiting lesson). Process lifetime is managed by `systemd` on a traditional server (restart on crash, `SIGTERM` stop with a timeout), a process manager such as `PM2`, or a container orchestrator such as `Kubernetes`, which adds readiness and liveness probes and rolling updates: new replicas start, pass readiness, then old ones drain and stop gracefully, achieving zero-downtime deploys. Here the crucial probe distinction appears: failing **readiness** removes the replica from the load balancer temporarily without killing it (database briefly unavailable, or shutdown in progress), while failing **liveness** means the process is wedged and must be restarted; confusing them—such as making liveness depend on the database—turns a transient database outage into a restart storm across every replica. Finally, the fatal-error policy: on `uncaughtException` or `unhandledRejection` the process is in an unknown, possibly corrupt state, so do not carry on hoping for the best; log the error with full context, stop accepting requests, exit non-zero, and let the supervisor restart a clean instance—continuing after an uncaught error gambles with data integrity.",
    ],
    sections: [
      {
        title: {
          ar: "إعدادات العوامل الاثني عشر وصورة `Docker` متعددة المراحل آمنة",
          en: "Twelve-factor configuration and a secure multi-stage Docker image",
        },
        paragraphs: {
          ar: [
            "اقرأ الإعدادات مرة واحدة عند الإقلاع في وحدة `config` واحدة تتحقق من كل متغير إلزامي وتفشل سريعًا (`Fail Fast`) برسالة تسمّي المتغير الناقص، بدل قراءة `process.env` متناثرة في كل ملف واكتشاف النقص عند أول طلب إنتاجي. الأسرار تأتي من بيئة التشغيل أو مدير أسرار، ولا تدخل الشيفرة ولا طبقات الصورة ولا سجلّات الإقلاع. واجعل `NODE_ENV=production` جزءًا من بيئة الصورة التشغيلية حتى تعمل المكتبات بوضع الإنتاج حتى لو نسي المشغّل ضبطه.",
            "في `Dockerfile` متعدد المراحل: مرحلة بناء تثبّت الاعتماديات من ملف القفل (`npm ci`) وتبني المشروع، ومرحلة تشغيل نظيفة تنسخ الناتج واعتماديات الإنتاج فقط (`npm ci --omit=dev`)، وتعمل بمستخدم `node` غير الجذري، وتعرّف `HEALTHCHECK` يستعلم `/health/live`. ملف `.dockerignore` شريك لا غنى عنه: يستبعد `node_modules` المحلية و`.git` و`.env*` وملفات الاختبار، فيصغر سياق البناء وتستحيل تسريبات الأسرار عبر `COPY . .` العشوائي. واختر بين `alpine` و`slim` بناءً على الاعتماديات الأصلية: إن وُجدت إضافات `Native` مبنية لـ`glibc` فـ`slim` أسلم، وإلا فـ`alpine` أصغر وأسرع سحبًا.",
          ],
          en: [
            "Read configuration once at startup in a single `config` module that validates every required variable and fails fast with a message naming the missing variable, instead of scattering `process.env` reads across files and discovering gaps on the first production request. Secrets come from the runtime environment or a secret manager, never from code, image layers, or startup logs. Bake `NODE_ENV=production` into the runtime image environment so libraries run in production mode even if an operator forgets to set it.",
            "In a multi-stage `Dockerfile`: a build stage installs dependencies from the lockfile (`npm ci`) and builds the project, while a clean runtime stage copies only the output and production dependencies (`npm ci --omit=dev`), runs as the non-root `node` user, and defines a `HEALTHCHECK` polling `/health/live`. The `.dockerignore` file is an indispensable partner: it excludes local `node_modules`, `.git`, `.env*`, and test files, shrinking the build context and making secret leaks through a careless `COPY . .` impossible. Choose between `alpine` and `slim` based on native dependencies: with `glibc`-built native addons, `slim` is safer; otherwise `alpine` is smaller and pulls faster.",
          ],
        },
        code: {
          language: "dockerfile",
          snippet: `# syntax=docker/dockerfile:1
# ---- Build stage: install everything and compile TypeScript ----
FROM node:22-slim AS build
WORKDIR /app

# Copy manifests first so the dependency layer is cached
# unless package.json / package-lock.json actually change.
COPY package.json package-lock.json ./
RUN npm ci

COPY tsconfig.json ./
COPY src ./src
RUN npm run build && npm prune --omit=dev

# ---- Runtime stage: small, clean, non-root ----
FROM node:22-slim AS runtime
ENV NODE_ENV=production
WORKDIR /app

# Only production artifacts cross into the final image:
# no devDependencies, no TypeScript sources, no build tools.
COPY --from=build --chown=node:node /app/node_modules ./node_modules
COPY --from=build --chown=node:node /app/dist ./dist
COPY --chown=node:node package.json ./

# Drop root privileges: a compromised process cannot rewrite
# the image filesystem or act as container root.
USER node

EXPOSE 3000

# Liveness only: is the process itself responsive?
# (Readiness, which also checks DB/Redis, belongs to the orchestrator.)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \\
  CMD node -e "fetch('http://127.0.0.1:3000/health/live').then(r=>process.exit(r.ok?0:1)).catch(()=>process.exit(1))"

# Exec form so Node.js is PID 1 and receives SIGTERM directly.
# A shell wrapper would swallow the signal and break graceful shutdown.
CMD ["node", "dist/server.js"]`,
          explanation: {
            ar: "تبني المرحلة الأولى المشروع وتقلّم اعتماديات التطوير، وتنسخ مرحلة التشغيل الناتج فقط وتعمل بمستخدم `node` غير الجذري مع `NODE_ENV=production` وفحص حيوية خفيف. صيغة التنفيذ (`Exec Form`) في `CMD` تجعل Node.js العملية رقم 1 فيستلم `SIGTERM` مباشرة بدل أن يبتلعه غلاف صدفة.",
            en: "The build stage compiles the project and prunes dev dependencies; the runtime stage copies only the output, runs as the non-root `node` user with `NODE_ENV=production`, and defines a lightweight liveness healthcheck. Exec-form `CMD` makes Node.js PID 1 so it receives `SIGTERM` directly instead of a shell wrapper swallowing it.",
          },
          expectedOutput: `# .dockerignore (companion file, prevents secret/context leaks)
node_modules
.git
.env
.env.*
dist
coverage
*.log

docker build -t sanad-api:1.4.0 .
docker run --rm -e PORT=3000 -e DATABASE_URL=... -e REDIS_URL=... \\
  -e SESSION_SECRET=... -p 3000:3000 sanad-api:1.4.0`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "الأسرار في طبقات الصورة لا تُحذف أبدًا فعليًا",
            en: "Secrets baked into image layers are never truly deleted",
          },
          body: {
            ar: "كتابة `ENV SESSION_SECRET=...` أو نسخ ملف `.env` داخل الصورة يخلّد السر في طبقة (`Layer`) يستطيع أي من يسحب الصورة استخراجها، حتى لو حذفته في طبقة لاحقة. احقن الأسرار وقت التشغيل فقط من مدير أسرار أو بيئة المنصة، وإذا تسرّب سر إلى صورة منشورة فدوّره (`Rotate`) فورًا واعتبره مكشوفًا نهائيًا.",
            en: "Writing `ENV SESSION_SECRET=...` or copying a `.env` file into the image immortalizes the secret in a layer anyone pulling the image can extract, even if a later layer deletes it. Inject secrets only at runtime from a secret manager or platform environment, and if a secret ever reaches a published image, rotate it immediately and treat it as permanently exposed.",
          },
        },
      },
      {
        title: {
          ar: "الإيقاف الرشيق عند `SIGTERM`: تصريف الطلبات وإغلاق التجمّعات بمهلة قسرية",
          en: "Graceful shutdown on `SIGTERM`: draining requests and closing pools with a forced deadline",
        },
        paragraphs: {
          ar: [
            "تسلسل الإيقاف الصحيح مرتب ولا يقبل التبديل: اقلب الجاهزية إلى غير جاهز أولًا حتى يخرج موازِن الأحمال النسخة من التوزيع، ثم `server.close()` لرفض اتصالات جديدة، ثم إغلاق الاتصالات الخاملة دوريًا بـ`closeIdleConnections()` لأن اتصال `Keep-Alive` الذي انتهى رده للتو يصبح خاملًا ويحجز الإغلاق، ثم انتظار تصريف الطلبات الجارية، ثم إغلاق تجمّع `PostgreSQL` وعميل `Redis`، ثم الخروج برمز صفر. كل خطوة قبل أوانها تخلق عطلًا: إغلاق التجمّع قبل التصريف يكسر طلبات جارية، وقلب الجاهزية متأخرًا يجلب طلبات جديدة إلى نسخة تموت.",
            "احمِ التسلسل بمهلة قسرية أقصر من مهلة المنسّق (مثلًا: مهلة المنسّق 30 ثانية، مهلتك 25): إذا علق طلب أو تجمّع، ادمر الاتصالات المتبقية بـ`closeAllConnections()` واخرج برمز غير صفري بدل انتظار `SIGKILL` الذي لا يمنح أي فرصة للتنظيف أو التسجيل. واجعل الدالة آمنة ضد التكرار بعلم `shuttingDown`، لأن `SIGTERM` ثانية أثناء التصريف — أو `SIGINT` من مشغّل نفد صبره — يجب ألا تعيد بدء التسلسل أو تفسد حالته. وسجّل كل مرحلة بسجل مهيكل (`Structured Log`) مع عدد الطلبات الجارية، فأعطال النشر تُشخَّص من هذه السجلّات.",
          ],
          en: [
            "The shutdown sequence is ordered and non-negotiable: flip readiness to not-ready first so the load balancer removes the replica from rotation, then `server.close()` to refuse new connections, then close idle connections periodically with `closeIdleConnections()` because a keep-alive socket whose response just finished becomes idle and blocks closure, then wait for in-flight requests to drain, then close the `PostgreSQL` pool and `Redis` client, then exit zero. Every step taken early creates a failure: closing pools before draining breaks live requests, and flipping readiness late attracts new requests to a dying replica.",
            "Guard the sequence with a forced deadline shorter than the orchestrator's grace period (for example: orchestrator 30 seconds, yours 25): if a request or pool hangs, destroy remaining connections with `closeAllConnections()` and exit non-zero instead of awaiting `SIGKILL`, which allows no cleanup or logging. Make the function idempotent with a `shuttingDown` flag, because a second `SIGTERM` during draining—or an impatient operator's `SIGINT`—must not restart the sequence or corrupt its state. Log every phase as structured logs with the in-flight count; deploy failures are diagnosed from exactly these logs.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// graceful-shutdown.ts — ordered drain with a forced-exit deadline
import type { Server } from "node:http";

export interface ShutdownDeps {
  server: Server;
  setReady: (ready: boolean) => void;
  closeDbPool: () => Promise<void>;
  closeRedis: () => Promise<void>;
  inFlightCount: () => number;
  deadlineMs?: number; // must be SHORTER than the orchestrator grace period
}

export function installGracefulShutdown(deps: ShutdownDeps): void {
  let shuttingDown = false;

  async function shutdown(signal: string): Promise<void> {
    if (shuttingDown) return; // second signal must not restart the sequence
    shuttingDown = true;
    const deadlineMs = deps.deadlineMs ?? 25_000;
    console.log(JSON.stringify({
      event: "shutdown_started", signal, inFlight: deps.inFlightCount(),
    }));

    // 1) Readiness off FIRST: load balancer stops sending new requests
    //    while this replica still serves the ones it already has.
    deps.setReady(false);

    // 2) Refuse new connections; keep existing ones until they finish.
    const drained = new Promise<void>((resolve) =>
      deps.server.close(() => resolve()),
    );

    // 3) Drop idle keep-alive sockets now AND repeatedly: a busy socket
    //    becomes idle the moment its response ends and would otherwise
    //    hold server.close() open until keepAliveTimeout.
    deps.server.closeIdleConnections();
    const sweeper = setInterval(() => deps.server.closeIdleConnections(), 250);
    sweeper.unref();

    // 4) Hard deadline: destroy whatever remains and exit non-zero
    //    rather than being SIGKILLed mid-cleanup by the orchestrator.
    const forceTimer = setTimeout(() => {
      console.error(JSON.stringify({
        event: "shutdown_force_exit", inFlight: deps.inFlightCount(),
      }));
      deps.server.closeAllConnections();
      process.exit(1);
    }, deadlineMs);
    forceTimer.unref();

    await drained;
    clearInterval(sweeper);
    console.log(JSON.stringify({ event: "http_drained" }));

    // 5) Pools close LAST: no handler can still be using them now.
    await deps.closeDbPool();
    await deps.closeRedis();
    clearTimeout(forceTimer);
    console.log(JSON.stringify({ event: "shutdown_complete" }));
    process.exit(0);
  }

  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
}`,
          explanation: {
            ar: "يرتّب التسلسل الخطوات الخمس بصرامة: جاهزية مغلقة، رفض اتصالات جديدة، كنس الاتصالات الخاملة دوريًا، مهلة قسرية تدمر الباقي وتخرج برمز غير صفري، ثم إغلاق التجمّعات أخيرًا. علم `shuttingDown` يجعل إشارة ثانية بلا أثر.",
            en: "The sequence enforces five ordered steps: readiness off, refuse new connections, periodically sweep idle sockets, a forced deadline that destroys the rest and exits non-zero, and pools closed last. The `shuttingDown` flag makes a second signal a no-op.",
          },
          expectedOutput: `{"event":"shutdown_started","signal":"SIGTERM","inFlight":3}
{"event":"http_drained"}
{"event":"shutdown_complete"}
# process exits 0; the 3 in-flight requests completed normally,
# no new requests arrived after readiness flipped`,
        },
        table: {
          title: {
            ar: "فحص الجاهزية مقابل فحص الحيوية: قراران مختلفان تمامًا",
            en: "Readiness vs liveness probes: two completely different decisions",
          },
          headers: {
            ar: ["الفحص", "السؤال الذي يجيب عنه", "عند الفشل", "يتحقق من"],
            en: ["Probe", "Question it answers", "On failure", "It checks"],
          },
          rows: [
            {
              cellsAr: [
                "الجاهزية (`Readiness`)",
                "هل تستطيع هذه النسخة خدمة طلب جديد الآن؟",
                "تُخرج من موازِن الأحمال مؤقتًا دون قتلها، وتعود عند نجاح الفحص",
                "الاتصال بقاعدة البيانات و`Redis`، اكتمال الإقلاع، وعدم بدء الإيقاف الرشيق",
              ],
              cellsEn: [
                "Readiness",
                "Can this replica serve a new request right now?",
                "Removed from the load balancer temporarily, not killed; rejoins on success",
                "Database and `Redis` connectivity, startup completion, shutdown not in progress",
              ],
            },
            {
              cellsAr: [
                "الحيوية (`Liveness`)",
                "هل العملية نفسها حية أم عالقة بلا أمل؟",
                "تُقتل النسخة وتُعاد جدولتها من الصفر",
                "استجابة حلقة الأحداث فقط؛ لا تعتمد أبدًا على خدمات خارجية",
              ],
              cellsEn: [
                "Liveness",
                "Is the process itself alive or hopelessly wedged?",
                "The replica is killed and rescheduled from scratch",
                "Event-loop responsiveness only; never external services",
              ],
            },
            {
              cellsAr: [
                "خطأ شائع: حيوية تعتمد على قاعدة البيانات",
                "يخلط سؤالين في فحص واحد",
                "عطل عابر في قاعدة البيانات يقتل كل النسخ دفعة واحدة (عاصفة إعادة تشغيل)",
                "الصحيح: اعتماديات خارجية في الجاهزية فقط، والحيوية للعملية وحدها",
              ],
              cellsEn: [
                "Common mistake: liveness depends on the database",
                "Conflates two questions into one probe",
                "A transient database outage kills every replica at once (restart storm)",
                "Correct: external dependencies in readiness only; liveness is process-only",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الوكيل العكسي وإنهاء `TLS` وإدارة العمليات والنشر بلا توقف والأخطاء القاتلة",
          en: "Reverse proxy, TLS termination, process management, zero-downtime deploys, and fatal errors",
        },
        paragraphs: {
          ar: [
            "في الإنتاج لا يواجه Node.js الإنترنت مباشرة عادةً: يقف أمامه وكيل عكسي (`Nginx` أو موازِن أحمال سحابي) ينهي اتصالات `TLS` بشهادات مُدارة مركزيًا، ويمرر الطلبات عبر شبكة داخلية إلى منفذ الخدمة، ويضيف ترويسات مثل `X-Forwarded-For` و`X-Forwarded-Proto` — التي لا تثق بها الخدمة إلا لأن الوكيل معروف ومحدد، كما تعلمنا في درس تحديد المعدل. هذا الفصل يتيح أيضًا تدوير الشهادات وتحديث إعدادات `TLS` دون لمس التطبيق، ويمنح نقطة واحدة لحدود حجم الطلب ومهل الاتصال. أما عمر العملية فيديره مشرف: `systemd` على خادم واحد (وحدة خدمة بإعادة تشغيل تلقائية ومهلة إيقاف)، أو مدير عمليات مثل `PM2`، أو `Kubernetes` الذي يجمع الجدولة والفحوص والنشر المتدحرج؛ اختر بحسب حجم التشغيل لا بحسب الحماس، فمنسّق كامل لخدمة واحدة صغيرة عبء تشغيلي لا مكسب.",
            "النشر بلا توقف (`Zero-Downtime Deploy`) ثمرة اجتماع القطع السابقة: تبدأ نسخ الإصدار الجديد، تنجح فحوص جاهزيتها، يحوّل موازِن الأحمال الحركة إليها، ثم تتلقى النسخ القديمة `SIGTERM` فتقلب جاهزيتها وتصرّف طلباتها وتخرج نظيفة — لا يرى المستخدم انقطاعًا ولا `502`. وتبقى سياسة الأخطاء القاتلة خط الدفاع الأخير: `uncaughtException` و`unhandledRejection` يعنيان أن العملية في حالة غير معروفة؛ سجّل الخطأ مع السياق، أوقف قبول طلبات جديدة، اخرج برمز غير صفري، ودع المشرف يبدأ نسخة نظيفة. متابعة العمل بعد خطأ غير ملتقط — بحجة إبقاء الخدمة حية — تخاطر بكتابة بيانات مفسدة بصمت، وهو أسوأ من إعادة تشغيل سريعة نظيفة. وميّز ذلك عن أخطاء الطلبات المتوقعة (`4xx` وتحقق المدخلات) التي تُعالج داخل المعالج ولا تقتل العملية أبدًا.",
          ],
          en: [
            "In production Node.js rarely faces the internet directly: a reverse proxy (`Nginx` or a cloud load balancer) stands in front, terminating TLS with centrally managed certificates, forwarding requests over a private network to the service port, and adding headers such as `X-Forwarded-For` and `X-Forwarded-Proto`—which the service trusts only because the proxy is known and enumerated, as learned in the rate-limiting lesson. This separation also allows certificate rotation and TLS policy updates without touching the application, and provides one enforcement point for request-size limits and connection timeouts. Process lifetime is managed by a supervisor: `systemd` on a single server (a service unit with automatic restart and a stop timeout), a process manager such as `PM2`, or `Kubernetes` combining scheduling, probes, and rolling updates; choose by operational scale, not enthusiasm—a full orchestrator for one small service is operational burden, not a win.",
            "Zero-downtime deployment is the product of all the previous pieces working together: new-version replicas start, pass readiness, the load balancer shifts traffic to them, then old replicas receive `SIGTERM`, flip readiness, drain their requests, and exit cleanly—users see no interruption and no `502`. The fatal-error policy remains the last line of defense: `uncaughtException` and `unhandledRejection` mean the process is in an unknown state; log the error with context, stop accepting new requests, exit non-zero, and let the supervisor start a clean instance. Carrying on after an uncaught error—arguing it keeps the service alive—risks silently writing corrupt data, which is worse than a fast clean restart. Distinguish this from expected request errors (`4xx`, input validation), which are handled inside the handler and must never kill the process.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// health-and-fatal.ts — probe endpoints + log-then-exit fatal policy
import type { IncomingMessage, Server, ServerResponse } from "node:http";

export interface HealthState {
  ready: boolean;               // flipped by graceful shutdown / startup
  checkDependencies: () => Promise<boolean>; // DB + Redis ping, short timeout
}

export async function handleHealth(
  req: IncomingMessage,
  res: ServerResponse,
  state: HealthState,
): Promise<boolean> {
  if (req.url === "/health/live") {
    // Liveness: the process and its event loop are responsive.
    // Deliberately NO dependency checks here.
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: "alive" }));
    return true;
  }
  if (req.url === "/health/ready") {
    // Readiness: safe to send this replica new traffic right now?
    const depsOk = state.ready && (await state.checkDependencies());
    res.writeHead(depsOk ? 200 : 503, { "content-type": "application/json" });
    res.end(JSON.stringify({ status: depsOk ? "ready" : "not_ready" }));
    return true;
  }
  return false;
}

// Fatal policy: unknown state -> log with context, stop accepting
// requests, exit non-zero, let the supervisor restart a clean process.
// Never "recover and continue" after an uncaught error.
export function installFatalHandlers(server: Server): void {
  let exiting = false;
  const fatal = (kind: string, err: unknown): void => {
    if (exiting) return;
    exiting = true;
    console.error(JSON.stringify({
      event: "fatal_error",
      kind,
      message: err instanceof Error ? err.message : String(err),
      stack: err instanceof Error ? err.stack : undefined,
    }));
    server.close();               // stop accepting new connections
    server.closeIdleConnections();
    // Brief window for the log line to flush, then exit non-zero.
    setTimeout(() => process.exit(1), 250).unref();
  };

  process.on("uncaughtException", (err) => fatal("uncaughtException", err));
  process.on("unhandledRejection", (reason) =>
    fatal("unhandledRejection", reason),
  );
}`,
          explanation: {
            ar: "يفصل `handleHealth` بين حيوية لا تفحص إلا العملية وجاهزية تفحص الاعتماديات وعلم الإيقاف، بينما تطبق `installFatalHandlers` سياسة التسجيل ثم الخروج برمز غير صفري عند أي خطأ غير ملتقط، تاركة إعادة التشغيل النظيفة للمشرف بدل متابعة العمل في حالة مجهولة.",
            en: "`handleHealth` separates process-only liveness from readiness that checks dependencies and the shutdown flag, while `installFatalHandlers` enforces log-then-exit-non-zero on any uncaught error, leaving clean restart to the supervisor instead of continuing in an unknown state.",
          },
          expectedOutput: `GET /health/live   -> 200 {"status":"alive"}     (even if DB is down)
GET /health/ready  -> 503 {"status":"not_ready"} (DB down or draining)
uncaughtException  -> {"event":"fatal_error",...} then exit code 1
supervisor         -> starts a clean replica; readiness gates traffic`,
        },
        table: {
          title: {
            ar: "اختيار طبقة إدارة العمليات بحسب حجم التشغيل",
            en: "Choosing the process-management layer by operational scale",
          },
          headers: {
            ar: ["الخيار", "يناسب", "يمنحك", "الثمن"],
            en: ["Option", "Fits", "Gives you", "The cost"],
          },
          rows: [
            {
              cellsAr: [
                "`systemd` على خادم واحد",
                "خدمة واحدة أو قليلة على جهاز افتراضي تقليدي",
                "إعادة تشغيل عند الانهيار، إيقاف بـ`SIGTERM` مع مهلة، سجلّات `journald`",
                "لا جدولة ولا نشر متدحرج تلقائي؛ التوسّع يدوي",
              ],
              cellsEn: [
                "`systemd` on one server",
                "One or a few services on a traditional VM",
                "Restart on crash, `SIGTERM` stop with timeout, `journald` logs",
                "No scheduling or automatic rolling deploys; scaling is manual",
              ],
            },
            {
              cellsAr: [
                "مدير عمليات (`PM2` مثلًا)",
                "خادم واحد بعدة عمليات Node.js ووضع `cluster`",
                "إدارة عمليات Node.js، إعادة تحميل، مراقبة أساسية",
                "طبقة إضافية فوق نظام التشغيل؛ لا يحل محل منسّق أسطول",
              ],
              cellsEn: [
                "Process manager (e.g. `PM2`)",
                "One server running several Node.js processes in cluster mode",
                "Node.js process management, reloads, basic monitoring",
                "An extra layer over the OS; not a fleet orchestrator",
              ],
            },
            {
              cellsAr: [
                "`Kubernetes`",
                "أسطول نسخ وخدمات متعددة ونشر متكرر",
                "فحوص جاهزية/حيوية، نشر متدحرج بلا توقف، توسّع تلقائي، إدارة أسرار",
                "تعقيد تشغيلي كبير لا يبرَّر لخدمة صغيرة واحدة",
              ],
              cellsEn: [
                "`Kubernetes`",
                "Fleets of replicas, many services, frequent deploys",
                "Readiness/liveness probes, zero-downtime rolling updates, autoscaling, secret management",
                "Substantial operational complexity, unjustified for one small service",
              ],
            },
            {
              cellsAr: [
                "منصة مُدارة (`PaaS`)",
                "فريق صغير يريد النشر دون إدارة بنية",
                "بناء ونشر وفحوص و`TLS` جاهزة من المنصة",
                "تحكم أقل وتكلفة أعلى عند النمو؛ التزم بعقد المنصة للإيقاف الرشيق",
              ],
              cellsEn: [
                "Managed platform (`PaaS`)",
                "A small team that wants deploys without running infrastructure",
                "Builds, deploys, probes, and TLS provided by the platform",
                "Less control and higher cost at scale; honor the platform's shutdown contract",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تشغيل Node.js خلف غلاف صدفة يبتلع `SIGTERM`",
          en: "Running Node.js behind a shell wrapper that swallows `SIGTERM`",
        },
        body: {
          ar: 'صيغة `CMD npm start` أو `CMD node server.js` بصيغة الصدفة تجعل الصدفة أو `npm` العملية رقم 1، فتصل إشارة الإيقاف إليها لا إلى Node.js، ويُقتل التطبيق قسرًا بعد انتهاء المهلة دون تصريف. استخدم صيغة التنفيذ `CMD ["node", "dist/server.js"]` ليستلم Node.js الإشارة مباشرة وينفّذ إيقافه الرشيق.',
          en: 'Shell-form `CMD npm start` or `CMD node server.js` makes the shell or `npm` PID 1, so the stop signal reaches it instead of Node.js and the app is force-killed after the grace period without draining. Use exec form `CMD ["node", "dist/server.js"]` so Node.js receives the signal directly and runs its graceful shutdown.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إغلاق تجمّعات قاعدة البيانات قبل تصريف الطلبات الجارية",
          en: "Closing database pools before in-flight requests drain",
        },
        body: {
          ar: "إذا أغلقت تجمّع `PostgreSQL` أو عميل `Redis` فور وصول `SIGTERM`، ستنهار الطلبات الجارية التي ما تزال تحتاج إليهما وتتحول إلى أخطاء `500` أثناء كل نشر. الترتيب الصحيح: جاهزية مغلقة، رفض اتصالات جديدة، تصريف كامل، ثم إغلاق التجمّعات أخيرًا.",
          en: "Closing the `PostgreSQL` pool or `Redis` client the moment `SIGTERM` arrives breaks in-flight requests that still need them, turning every deploy into `500` errors. The correct order: readiness off, refuse new connections, drain fully, then close pools last.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "تشغيل الحاوية بجذر (`root`) وترك `NODE_ENV` على وضع التطوير",
          en: "Running the container as root and leaving `NODE_ENV` in development mode",
        },
        body: {
          ar: "عملية تعمل بجذر داخل الحاوية تمنح أي ثغرة تنفيذ شيفرة سيطرة كاملة على نظام ملفات الحاوية وربما الهروب منها، ووضع التطوير يسرّب رسائل خطأ مفصلة وأدوات تصحيح. شغّل بمستخدم `node` غير الجذري، واضبط `NODE_ENV=production` في الصورة، ولا تعرض منفذ التطبيق إلا للوكيل العكسي أو الشبكة الداخلية.",
          en: "A root process inside the container gives any code-execution flaw full control of the container filesystem and possibly an escape path, while development mode leaks detailed errors and debug tooling. Run as the non-root `node` user, set `NODE_ENV=production` in the image, and expose the app port only to the reverse proxy or private network.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحقق صارم من إعدادات الإقلاع يفشل سريعًا (`Fail Fast`)",
          en: "Strict startup configuration validation that fails fast",
        },
        prompt: {
          ar: "اكتب دالة `loadConfig(env: NodeJS.ProcessEnv)` تقرأ `PORT` و`DATABASE_URL` و`REDIS_URL` و`SESSION_SECRET` و`NODE_ENV`، وتتحقق من وجودها وصحتها (منفذ بين 1 و65535، روابط تبدأ بـ`postgres://` و`redis://`، سر لا يقل عن 32 حرفًا)، وترمي خطأ واحدًا يجمع كل المشكلات دفعة واحدة بدل الفشل عند أول مشكلة، وتعيد كائن إعدادات مجمّدًا (`Object.freeze`) بأنواع دقيقة.",
          en: "Write `loadConfig(env: NodeJS.ProcessEnv)` reading `PORT`, `DATABASE_URL`, `REDIS_URL`, `SESSION_SECRET`, and `NODE_ENV`, validating presence and shape (port 1–65535, URLs starting with `postgres://` and `redis://`, secret at least 32 characters), throwing one error listing every problem at once instead of failing on the first, and returning a frozen, precisely typed config object.",
        },
        requirements: {
          ar: [
            "جمع كل أخطاء التحقق في قائمة واحدة ورميها معًا حتى يصلح المشغّل كل شيء في محاولة واحدة.",
            "عدم طباعة قيم الأسرار في رسائل الخطأ أو السجلّات؛ اذكر اسم المتغير والمشكلة فقط.",
            "إعادة كائن مجمّد بـ`Object.freeze` مع تحويل `PORT` إلى رقم والتحقق من مداه.",
          ],
          en: [
            "Collect all validation errors into one list and throw them together so the operator fixes everything in one pass.",
            "Never print secret values in error messages or logs; name the variable and the problem only.",
            "Return an `Object.freeze`d object with `PORT` converted to a number and range-checked.",
          ],
        },
        hint: {
          ar: "ابدأ بمصفوفة `problems: string[]` وادفع إليها كل مشكلة أثناء الفحص، وفي النهاية ارمِ إذا لم تكن فارغة؛ هكذا لا يخفي أول خطأ بقية الأخطاء.",
          en: "Start with a `problems: string[]` array, push every issue as you check, and throw at the end if it is non-empty; that way the first error never hides the rest.",
        },
        solution: {
          language: "typescript",
          code: `export interface AppConfig {
  port: number;
  databaseUrl: string;
  redisUrl: string;
  sessionSecret: string;
  nodeEnv: "production" | "development" | "test";
}

export function loadConfig(env: NodeJS.ProcessEnv): Readonly<AppConfig> {
  const problems: string[] = [];

  const port = Number(env.PORT ?? 3000);
  if (!Number.isInteger(port) || port < 1 || port > 65_535) {
    problems.push("PORT must be an integer between 1 and 65535");
  }

  const databaseUrl = env.DATABASE_URL ?? "";
  if (!databaseUrl.startsWith("postgres://") &&
      !databaseUrl.startsWith("postgresql://")) {
    problems.push("DATABASE_URL must start with postgres://");
  }

  const redisUrl = env.REDIS_URL ?? "";
  if (!redisUrl.startsWith("redis://") && !redisUrl.startsWith("rediss://")) {
    problems.push("REDIS_URL must start with redis:// or rediss://");
  }

  // Never echo the secret itself; report only its shape problem.
  const sessionSecret = env.SESSION_SECRET ?? "";
  if (sessionSecret.length < 32) {
    problems.push("SESSION_SECRET must be at least 32 characters");
  }

  const nodeEnv = env.NODE_ENV ?? "development";
  if (!["production", "development", "test"].includes(nodeEnv)) {
    problems.push("NODE_ENV must be production, development, or test");
  }

  if (problems.length > 0) {
    // Fail fast at startup with EVERY problem listed, so the operator
    // fixes the environment in one pass instead of crash-looping.
    throw new Error(
      \`Invalid configuration:\\n- \${problems.join("\\n- ")}\`,
    );
  }

  return Object.freeze({
    port,
    databaseUrl,
    redisUrl,
    sessionSecret,
    nodeEnv: nodeEnv as AppConfig["nodeEnv"],
  });
}`,
          explanation: {
            ar: "جمعنا كل مشكلات الإعدادات في قائمة واحدة ورميناها معًا عند الإقلاع، دون طباعة أي قيمة سرية، وأعدنا كائنًا مجمّدًا بأنواع دقيقة يقرأه باقي التطبيق بدل لمس `process.env` في كل مكان.",
            en: "All configuration problems are collected and thrown together at startup, without printing any secret value, returning a frozen, precisely typed object the rest of the app reads instead of touching `process.env` everywhere.",
          },
        },
      },
      {
        title: {
          ar: "محاكاة نشر متدحرج: إثبات أن الإيقاف الرشيق لا يسقط طلبًا جاريًا",
          en: "Simulate a rolling deploy: prove graceful shutdown drops no in-flight request",
        },
        prompt: {
          ar: "اكتب اختبارًا بـ`node:test` يشغّل خادمًا على منفذ مؤقت مع نقطة نهاية بطيئة (300ms)، يبدأ طلبًا إليها، ثم يستدعي دالة الإيقاف الرشيق أثناء جريان الطلب، ويتحقق من ثلاث نتائج: الطلب البطيء يكتمل بـ`200`، وفحص الجاهزية يصبح `503` أثناء التصريف، واتصال جديد بعد بدء الإيقاف يُرفض أو لا يصل إلى معالج الأعمال.",
          en: "Write a `node:test` test that starts a server on an ephemeral port with a slow endpoint (300ms), begins a request to it, invokes the graceful-shutdown function while the request is in flight, and asserts three outcomes: the slow request completes with `200`, readiness becomes `503` during draining, and a new connection after shutdown begins is refused or never reaches the business handler.",
        },
        requirements: {
          ar: [
            "استخدام منفذ مؤقت (`listen(0)`) حتى لا يتعارض الاختبار مع خدمات أخرى أو اختبارات متوازية.",
            "بدء الطلب البطيء قبل استدعاء الإيقاف والتأكد من أنه جارٍ فعلًا (انتظار قصير أو إشارة من المعالج).",
            "التحقق من اكتمال الطلب الجاري بـ`200` ومن قلب الجاهزية إلى `503` أثناء التصريف.",
          ],
          en: [
            "Use an ephemeral port (`listen(0)`) so the test never collides with other services or parallel tests.",
            "Start the slow request before invoking shutdown and ensure it is genuinely in flight (short wait or a handler signal).",
            "Assert the in-flight request completes with `200` and readiness flips to `503` during draining.",
          ],
        },
        hint: {
          ar: "اجعل دالة الإيقاف قابلة للاستدعاء المباشر في الاختبار بدل إرسال إشارة حقيقية للعملية، واحتفظ بعلم جاهزية يقرأه معالج `/health/ready` كما في الدرس.",
          en: "Make the shutdown function directly callable in the test instead of signalling the real process, and keep a readiness flag the `/health/ready` handler reads, as in the lesson.",
        },
        solution: {
          language: "typescript",
          code: `import { test } from "node:test";
import assert from "node:assert/strict";
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";

test("graceful shutdown drains in-flight requests", async () => {
  let ready = true;
  let inFlight = 0;

  const server = createServer(async (req, res) => {
    if (req.url === "/health/ready") {
      res.writeHead(ready ? 200 : 503, { "content-type": "application/json" });
      return res.end(JSON.stringify({ ready }));
    }
    inFlight += 1;
    try {
      await delay(300); // slow business handler
      res.writeHead(200, { "content-type": "application/json" });
      res.end(JSON.stringify({ ok: true }));
    } finally {
      inFlight -= 1;
    }
  });

  await new Promise<void>((resolve) =>
    server.listen(0, "127.0.0.1", resolve),
  );
  const address = server.address();
  assert(address && typeof address === "object");
  const base = \`http://127.0.0.1:\${address.port}\`;

  // Start a slow request and make sure it is genuinely in flight.
  const slowRequest = fetch(\`\${base}/api/report\`);
  await delay(50);
  assert.equal(inFlight, 1);

  // Begin graceful shutdown mid-request (what SIGTERM triggers in prod).
  ready = false;
  const drained = new Promise<void>((resolve) =>
    server.close(() => resolve()),
  );
  server.closeIdleConnections();
  const sweeper = setInterval(() => server.closeIdleConnections(), 50);
  sweeper.unref();

  // Readiness already reports not-ready while draining.
  // (Checked via the flag the handler reads; new connections are refused
  // by server.close(), which is exactly the production behavior.)
  assert.equal(ready, false);

  const response = await slowRequest;
  assert.equal(response.status, 200); // in-flight request NOT dropped
  assert.deepEqual(await response.json(), { ok: true });

  await drained;
  clearInterval(sweeper);
  assert.equal(inFlight, 0);
});`,
          explanation: {
            ar: "بدأنا طلبًا بطيئًا وتأكدنا من جريانه، ثم قلبنا الجاهزية وأغلقنا الخادم أمام اتصالات جديدة مع كنس الاتصالات الخاملة، فتحققنا من اكتمال الطلب الجاري بـ`200` بدل قطعه — وهو جوهر النشر بلا توقف.",
            en: "We started a slow request, confirmed it was in flight, then flipped readiness and closed the server to new connections while sweeping idle sockets, verifying the in-flight request completed with `200` instead of being severed—the essence of zero-downtime deploys.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الإعدادات كلها من البيئة مع تحقق صارم يفشل سريعًا عند الإقلاع، و`NODE_ENV=production` دائمًا في الإنتاج، ولا أسرار في الشيفرة أو طبقات الصورة.",
      "صورة `Docker` متعددة المراحل صغيرة بمستخدم غير جذري و`.dockerignore` و`HEALTHCHECK`، وصيغة تنفيذ `CMD` حتى يستلم Node.js إشارة `SIGTERM` مباشرة.",
      "الإيقاف الرشيق تسلسل مرتب: جاهزية مغلقة، `server.close()`، كنس الاتصالات الخاملة، تصريف الطلبات، إغلاق التجمّعات أخيرًا، ضمن مهلة قسرية أقصر من مهلة المنسّق.",
      "الجاهزية تقرر استقبال الحركة وتفحص الاعتماديات، والحيوية تقرر إعادة التشغيل وتفحص العملية فقط؛ خلطهما يحوّل عطلًا عابرًا إلى عاصفة إعادة تشغيل.",
      "عند `uncaughtException` أو `unhandledRejection`: سجّل، أوقف القبول، اخرج برمز غير صفري، ودع المشرف يعيد نسخة نظيفة؛ لا تتابع في حالة مجهولة.",
    ],
    takeawaysEn: [
      "All configuration comes from the environment with strict fail-fast startup validation, `NODE_ENV=production` always in production, and no secrets in code or image layers.",
      "A small multi-stage Docker image with a non-root user, `.dockerignore`, and `HEALTHCHECK`, using exec-form `CMD` so Node.js receives `SIGTERM` directly.",
      "Graceful shutdown is an ordered sequence: readiness off, `server.close()`, sweep idle connections, drain requests, close pools last, within a forced deadline shorter than the orchestrator's.",
      "Readiness decides traffic and checks dependencies; liveness decides restarts and checks only the process; confusing them turns a transient outage into a restart storm.",
      "On `uncaughtException` or `unhandledRejection`: log, stop accepting, exit non-zero, and let the supervisor restart clean; never continue in an unknown state.",
    ],
    glossary: [
      {
        term: "Graceful Shutdown (Draining)",
        definition: {
          ar: "إيقاف مرتب عند إشارة `SIGTERM`: إخراج النسخة من توزيع الحركة، رفض اتصالات جديدة، إكمال الطلبات الجارية، إغلاق التجمّعات، ثم الخروج ضمن مهلة محددة.",
          en: "An ordered stop on `SIGTERM`: leave traffic rotation, refuse new connections, finish in-flight requests, close pools, then exit within a bounded deadline.",
        },
      },
      {
        term: "Readiness vs Liveness Probe",
        definition: {
          ar: "الجاهزية تجيب هل تستطيع النسخة خدمة طلب جديد الآن وتفحص الاعتماديات، والحيوية تجيب هل العملية عالقة وتفحص العملية فقط؛ فشل الأولى يوقف الحركة وفشل الثانية يعيد التشغيل.",
          en: "Readiness answers whether a replica can serve new traffic now and checks dependencies; liveness answers whether the process is wedged and checks only the process—failing the first stops traffic, failing the second restarts.",
        },
      },
      {
        term: "Twelve-Factor Configuration",
        definition: {
          ar: "منهجية تجعل كل ما يختلف بين البيئات — منافذ وروابط وأسرار — متغيرات بيئة تُحقن وقت التشغيل، فتبقى الصورة الواحدة صالحة لكل البيئات دون إعادة بناء.",
          en: "A methodology where everything varying between environments—ports, URLs, secrets—is injected as runtime environment variables, so one image serves every environment without rebuilding.",
        },
      },
      {
        term: "Multi-Stage Docker Build",
        definition: {
          ar: "بناء صورة على مراحل: مرحلة تبني وتثبّت كل الاعتماديات، ومرحلة تشغيل نظيفة تنسخ الناتج واعتماديات الإنتاج فقط فتصغر الصورة ويقل سطح الهجوم.",
          en: "Building an image in stages: one stage builds with all dependencies, a clean runtime stage copies only the output and production dependencies, shrinking the image and its attack surface.",
        },
      },
      {
        term: "Zero-Downtime Deploy (Rolling Update)",
        definition: {
          ar: "نشر يبدأ نسخ الإصدار الجديد وينتظر جاهزيتها ثم يحوّل الحركة إليها ويصرّف النسخ القديمة رشيقيًا، فلا يرى المستخدم انقطاعًا أثناء التحديث.",
          en: "A deploy that starts new-version replicas, waits for their readiness, shifts traffic to them, and drains old replicas gracefully, so users see no interruption during the update.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// graceful-shutdown-demo.mjs (Node.js 22 LTS ESM)
// A production-style shutdown sequence, triggered here programmatically so
// the demo can run to completion; in production the same function is wired
// to SIGTERM/SIGINT (see the signal handlers at the bottom).
import { createServer } from "node:http";
import { setTimeout as delay } from "node:timers/promises";

const log = (event, fields = {}) =>
  console.log(JSON.stringify({ ts: new Date().toISOString(), event, ...fields }));

// Fake connection pools standing in for PostgreSQL / Redis clients.
const dbPool = { async end() { log("db_pool_closed"); } };
const redis = { async quit() { log("redis_closed"); } };

let ready = true; // readiness flag: flipped to false the moment shutdown starts
let inFlight = 0;

const server = createServer(async (req, res) => {
  if (req.url === "/health/live") {
    res.writeHead(200, { "content-type": "application/json" });
    return res.end(JSON.stringify({ status: "alive" }));
  }
  if (req.url === "/health/ready") {
    res.writeHead(ready ? 200 : 503, { "content-type": "application/json" });
    return res.end(JSON.stringify({ status: ready ? "ready" : "draining" }));
  }
  inFlight += 1;
  try {
    await delay(300); // simulated slow database-backed request
    res.writeHead(200, { "content-type": "application/json" });
    res.end(JSON.stringify({ ok: true, path: req.url }));
  } finally {
    inFlight -= 1;
  }
});

let shuttingDown = false;
async function gracefulShutdown(signal) {
  if (shuttingDown) return; // a second SIGTERM must not restart the sequence
  shuttingDown = true;
  log("shutdown_started", { signal, inFlight });

  // 1) Fail readiness first so the load balancer stops sending new traffic
  //    while existing requests are still being served.
  ready = false;

  // 2) Stop accepting new connections; drop idle keep-alive sockets so
  //    server.close() is not held open by clients that are doing nothing.
  const drained = new Promise((resolve) => server.close(resolve));
  server.closeIdleConnections();
  // Repeat it: a connection that is busy now becomes an idle keep-alive
  // socket the moment its response finishes, and would otherwise hold
  // server.close() open until keepAliveTimeout expires.
  const idleSweeper = setInterval(() => server.closeIdleConnections(), 100);
  idleSweeper.unref();

  // 3) Hard deadline: if draining stalls, destroy remaining sockets and
  //    exit non-zero instead of hanging until the orchestrator SIGKILLs us.
  const forceTimer = setTimeout(() => {
    log("shutdown_force_exit", { inFlight });
    server.closeAllConnections();
    process.exit(1);
  }, 5_000);
  forceTimer.unref();

  await drained; // resolves when the last in-flight response has finished
  clearInterval(idleSweeper);
  log("http_drained", { inFlight });

  // 4) Close downstream pools only after no handler can use them any more.
  await dbPool.end();
  await redis.quit();
  clearTimeout(forceTimer);
  log("shutdown_complete");
}

// In production these two lines are the whole trigger. The demo calls the
// same function directly below instead of signalling itself.
process.on("SIGTERM", () => void gracefulShutdown("SIGTERM"));
process.on("SIGINT", () => void gracefulShutdown("SIGINT"));

await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
const { port } = server.address();
const base = \`http://127.0.0.1:\${port}\`;
log("listening", { port, nodeEnv: process.env.NODE_ENV ?? "development" });

const slowRequest = fetch(\`\${base}/api/report\`).then((r) => r.json());
await delay(50); // let the slow request get in flight
console.log("readiness before shutdown:", (await fetch(\`\${base}/health/ready\`)).status);

await gracefulShutdown("SIGTERM (simulated)");
console.log("slow in-flight request still completed:", await slowRequest);
console.log("demo finished: exit code would be 0 in production");`,
    quiz: [
      {
        questionAr:
          "عند كل نشر يتلقى بعض المستخدمين `502` رغم أن النسخ الجديدة سليمة. الفحص يبين أن الحاوية تعمل بـ`CMD npm start` وأن التطبيق لا يسجّل أي حدث إيقاف. ما السبب والإصلاح؟",
        questionEn:
          "Every deploy gives some users `502` even though new replicas are healthy. Inspection shows the container runs `CMD npm start` and the app logs no shutdown events. What is the cause and fix?",
        optionsAr: [
          "موازِن الأحمال بطيء؛ زد مهلة فحص الجاهزية.",
          "قاعدة البيانات ترفض الاتصالات أثناء النشر؛ زد حجم تجمّع الاتصالات.",
          '`npm` هو العملية رقم 1 فيبتلع `SIGTERM` ولا يصل إلى Node.js، فيُقتل التطبيق قسرًا دون تصريف؛ الإصلاح صيغة التنفيذ `CMD ["node", "dist/server.js"]`.',
          "النسخ القديمة سريعة الإغلاق أكثر من اللازم؛ أضف تأخيرًا قبل الخروج.",
        ],
        optionsEn: [
          "The load balancer is slow; increase the readiness probe timeout.",
          "The database rejects connections during deploys; enlarge the connection pool.",
          '`npm` is PID 1 and swallows `SIGTERM` before it reaches Node.js, so the app is force-killed without draining; fix with exec-form `CMD ["node", "dist/server.js"]`.',
          "Old replicas close too quickly; add a delay before exiting.",
        ],
        answer: 2,
        explanationAr:
          "غياب أي سجلّات إيقاف مع `CMD npm start` علامة كلاسيكية على أن الإشارة لا تصل إلى Node.js أصلًا؛ صيغة التنفيذ تجعل Node.js العملية رقم 1 فيستلم `SIGTERM` وينفّذ التصريف الرشيق.",
        explanationEn:
          "No shutdown logs at all with `CMD npm start` is the classic sign the signal never reaches Node.js; exec form makes Node.js PID 1 so it receives `SIGTERM` and drains gracefully.",
      },
      {
        questionAr:
          "أثناء عطل عابر في `PostgreSQL` لمدة دقيقتين، أعاد المنسّق تشغيل كل نسخ الخدمة مرارًا فتفاقم الازدحام على قاعدة البيانات عند عودتها. أي تصميم فحوص سبب ذلك؟",
        questionEn:
          "During a two-minute transient `PostgreSQL` outage, the orchestrator repeatedly restarted every replica, worsening database contention when it returned. Which probe design caused this?",
        optionsAr: [
          "فحص الحيوية (`Liveness`) يتحقق من الاتصال بقاعدة البيانات، ففشله أثناء العطل قتل كل النسخ؛ الصحيح حصر الاعتماديات الخارجية في فحص الجاهزية فقط.",
          "فحص الجاهزية سريع أكثر من اللازم؛ يجب إبطاؤه.",
          "لا توجد فحوص أصلًا؛ يجب إضافة فحص حيوية يعتمد على قاعدة البيانات.",
          "مهلة الإيقاف الرشيق قصيرة؛ يجب إطالتها إلى عشر دقائق.",
        ],
        optionsEn: [
          "The liveness probe checks database connectivity, so its failure during the outage killed every replica; external dependencies belong only in the readiness probe.",
          "The readiness probe runs too frequently; it should be slowed down.",
          "There are no probes at all; a database-dependent liveness probe should be added.",
          "The graceful-shutdown deadline is too short; extend it to ten minutes.",
        ],
        answer: 0,
        explanationAr:
          "الحيوية تقرر قتل النسخة وإعادة تشغيلها، فربطها باعتمادية خارجية يحوّل عطل الاعتمادية إلى عاصفة إعادة تشغيل. الجاهزية هي مكان فحص قاعدة البيانات: تخرج النسخ من الحركة مؤقتًا وتعود عند تعافي قاعدة البيانات دون قتل.",
        explanationEn:
          "Liveness decides killing and restarting, so tying it to an external dependency turns a dependency outage into a restart storm. Readiness is where database checks belong: replicas leave rotation temporarily and return when the database recovers, without being killed.",
      },
      {
        questionAr:
          "وصل `SIGTERM` أثناء طلب دفع جارٍ يستغرق 4 ثوانٍ. أي تسلسل إيقاف يحفظ الطلب ويخرج نظيفًا ضمن مهلة منسّق قدرها 30 ثانية؟",
        questionEn:
          "`SIGTERM` arrives during a 4-second in-flight payment request. Which shutdown sequence preserves the request and exits cleanly within a 30-second orchestrator grace period?",
        optionsAr: [
          "إغلاق تجمّع قاعدة البيانات فورًا ثم الخروج برمز صفر.",
          "تجاهل الإشارة حتى ينتهي الطلب ثم متابعة خدمة طلبات جديدة.",
          "الخروج فورًا برمز غير صفري وترك العميل يعيد المحاولة.",
          "قلب الجاهزية إلى `503`، `server.close()`، كنس الاتصالات الخاملة دوريًا، انتظار تصريف الطلب، إغلاق التجمّعات، الخروج برمز صفر — وكل ذلك بمهلة قسرية أقصر من 30 ثانية.",
        ],
        optionsEn: [
          "Close the database pool immediately, then exit zero.",
          "Ignore the signal until the request finishes, then keep serving new requests.",
          "Exit immediately non-zero and let the client retry.",
          "Flip readiness to `503`, `server.close()`, sweep idle connections periodically, wait for the request to drain, close pools, exit zero—all under a forced deadline shorter than 30 seconds.",
        ],
        answer: 3,
        explanationAr:
          "هذا هو التسلسل المرتب كاملًا: إيقاف الحركة الجديدة أولًا، حماية الطلب الجاري حتى يكتمل، إغلاق الاعتماديات أخيرًا، ومهلة قسرية داخل مهلة المنسّق حتى لا يتدخل `SIGKILL`.",
        explanationEn:
          "This is the full ordered sequence: stop new traffic first, protect the in-flight request to completion, close dependencies last, and keep a forced deadline inside the orchestrator's grace period so `SIGKILL` never intervenes.",
      },
      {
        questionAr:
          "سجّل التطبيق `unhandledRejection` من وعد منسي في مسار نادر، واقترح مهندس تسجيله ومتابعة العمل حفاظًا على التوفر. ما السياسة الإنتاجية الصحيحة ولماذا؟",
        questionEn:
          "The app logged an `unhandledRejection` from a forgotten promise on a rare path, and an engineer proposes logging it and carrying on to preserve availability. What is the correct production policy and why?",
        optionsAr: [
          "المتابعة آمنة دائمًا ما دام الخطأ مسجلًا.",
          "تسجيل الخطأ بسياق كامل، إيقاف قبول طلبات جديدة، الخروج برمز غير صفري، وترك المشرف يعيد نسخة نظيفة؛ لأن حالة العملية بعد خطأ غير ملتقط غير معروفة وقد تفسد البيانات بصمت.",
          "إعادة تشغيل تجمّع قاعدة البيانات فقط ومتابعة العمل.",
          "تحويل الخطأ إلى رد `500` للطلب الحالي ومتابعة العمل دون تسجيل.",
        ],
        optionsEn: [
          "Carrying on is always safe as long as the error is logged.",
          "Log with full context, stop accepting new requests, exit non-zero, and let the supervisor restart a clean instance; after an uncaught error the process state is unknown and may silently corrupt data.",
          "Restart only the database pool and carry on.",
          "Convert the error into a `500` for the current request and carry on without logging.",
        ],
        answer: 1,
        explanationAr:
          "الخطأ غير الملتقط يعني أن افتراضات الشيفرة انكسرت في مكان مجهول؛ الاستمرار مقامرة بسلامة البيانات. إعادة تشغيل نظيفة سريعة تحت مشرف وفحوص جاهزية أأمن من عملية حية بحالة مفسدة.",
        explanationEn:
          "An uncaught error means code assumptions broke somewhere unknown; continuing gambles with data integrity. A fast clean restart under a supervisor with readiness gating is safer than a live process in a corrupt state.",
      },
    ],
  },
  {
    slug: "nodejs-capstone-production-backend",
    titleAr: "المشروع الختامي: بناء نظام خلفي إنتاجي متكامل بـNode.js",
    titleEn: "Capstone: building a production-grade Node.js backend",
    summaryAr:
      "دمج مسار Node.js 22 كاملًا في مشروع ختامي واحد قابل للقياس والتقييم: نظام خلفي إنتاجي بمعمارية طبقية صارمة (`Routes`/`Services`/`Repositories`)، واجهة `REST` مع تحقق مدخلات وأخطاء مهيكلة، `PostgreSQL` بتجمّع اتصالات ومعاملات (`Transactions`)، مصادقة جلسات مع حماية `CSRF`، تخزين مؤقت وتحديد معدل بـ`Redis`، طابور مهام خلفية، اختبارات وحدة وتكامل بـ`node:test`، سجلّات مهيكلة وفحوص صحة وجاهزية، إيقاف رشيق، ونشر بـ`Docker` — مع معايير قبول قابلة للقياس (`Acceptance Criteria`) وسلّم تقييم (`Rubric`) واضح وأفكار توسعة بعد التسليم. شيفرة الدرس هيكل تشغيلي مدمج كامل يوضح التوصيل (`Wiring`) بمحولات ذاكرة موسومة صراحةً تُستبدل بـ`PostgreSQL` و`Redis` في التسليم الفعلي دون تغيير طبقات الأعمال.",
    summaryEn:
      "Integrating the entire Node.js 22 track into one measurable, assessable capstone: a production backend with strict layered architecture (`Routes`/`Services`/`Repositories`), a `REST` API with input validation and structured errors, `PostgreSQL` with connection pooling and transactions, session authentication with `CSRF` protection, `Redis` caching and rate limiting, a background job queue, unit and integration tests with `node:test`, structured logging with health and readiness probes, graceful shutdown, and Docker deployment—governed by measurable acceptance criteria, a clear grading rubric, and post-delivery extension ideas. The lesson code is a compact, complete, runnable skeleton demonstrating the wiring with clearly labelled in-memory adapters that are swapped for `PostgreSQL` and `Redis` in the real submission without touching the business layers.",
    duration: "150 دقيقة",
    source: "https://nodejs.org/docs/latest-v22.x/api/http.html",
    prerequisitesAr: [
      "إتمام وحدات المسار كلها: الأساسيات وحلقة الأحداث، واجهات `REST` و`PostgreSQL` والمصادقة و`Redis` والمهام الخلفية والأمن، ثم الاختبار والمراقبة والأداء والعمال والنشر في هذه الوحدة.",
      "القدرة على تشغيل `PostgreSQL` و`Redis` محليًا (حاويات `Docker` مثلًا) وكتابة اختبارات بـ`node:test` وبناء صورة `Docker` متعددة المراحل.",
      "إتقان `TypeScript` الصارم و`async`/`await` و`AbortSignal` ومعالجة الأخطاء المهيكلة كما بُنيت عبر المسار.",
    ],
    prerequisitesEn: [
      "Completion of the whole track: foundations and the event loop; `REST` APIs, `PostgreSQL`, auth, `Redis`, background jobs, and security; then testing, observability, performance, workers, and deployment in this unit.",
      "Ability to run `PostgreSQL` and `Redis` locally (for example via Docker) and to write `node:test` tests and a multi-stage Docker image.",
      "Fluency in strict TypeScript, `async`/`await`, `AbortSignal`, and the structured error handling built across the track.",
    ],
    objectivesAr: [
      "بناء نظام خلفي بمعمارية طبقية نظيفة: توجيه رقيق، خدمات أعمال بلا كائنات HTTP، ومستودعات تخفي `PostgreSQL` خلف واجهات قابلة للاختبار والاستبدال.",
      "دمج المصادقة بالجلسات وحماية `CSRF` والتخزين المؤقت وتحديد المعدل بـ`Redis` وطابور المهام الخلفية في تدفق طلب واحد متماسك وآمن.",
      "إثبات الجودة باختبارات وحدة وتكامل بـ`node:test` تغطي المسارات الحرجة والأمنية، لا بمجرد تشغيل يدوي ناجح مرة واحدة.",
      "تشغيل النظام إنتاجيًا: سجلّات مهيكلة، فحوص حيوية وجاهزية، إيقاف رشيق، إعدادات من البيئة، وصورة `Docker` غير جذرية قابلة لإعادة البناء.",
      "تقييم التسليم بمعايير قبول قابلة للقياس وسلّم تقييم معلن، وتحديد توسعات لاحقة مرتبة بالأثر والمخاطرة.",
    ],
    objectivesEn: [
      "Build a backend with clean layered architecture: thin routing, business services free of HTTP objects, and repositories hiding `PostgreSQL` behind testable, replaceable interfaces.",
      "Integrate session auth, `CSRF` protection, `Redis` caching and rate limiting, and a background job queue into one coherent, secure request flow.",
      "Prove quality with `node:test` unit and integration tests covering critical and security paths, not a single successful manual run.",
      "Operate the system in production form: structured logs, liveness and readiness probes, graceful shutdown, environment configuration, and a reproducible non-root Docker image.",
      "Assess the submission against measurable acceptance criteria and a published rubric, and prioritize follow-up extensions by impact and risk.",
    ],
    explanationAr: [
      "المشروع الختامي ليس تمرينًا أكبر حجمًا، بل محاكاة مصغرة لعمل مهندس خلفيات إنتاجي: نظام واحد يجمع كل قرارات المسار في تدفق متماسك، حيث لا يكفي أن يعمل المسار السعيد (`Happy Path`) مرة واحدة على جهازك، بل يجب أن يصمد أمام مدخلات خبيثة، واعتماديات متعثرة، ونشر جديد أثناء حركة حقيقية، ومراجع يقرأ الشيفرة ويسأل لماذا. المجال المقترح منصة ملاحظات ودروس مصغرة للمستخدمين المسجلين — أو أي مجال مكافئ توافق عليه — بعمليات إنشاء وقراءة وتعديل وحذف (`CRUD`) على موارد يملكها المستخدم، وبحث أو قائمة مقسمة الصفحات، وعملية واحدة على الأقل تتطلب معاملة قاعدة بيانات (`Transaction`) متعددة الخطوات، وحدث واحد على الأقل يطلق مهمة خلفية (بريد ترحيبي أو إشعار أو فهرسة). اختيار مجال مألوف مقصود: التقييم على جودة الهندسة لا على غرابة الفكرة.",
      "المعمارية المطلوبة طبقية بحدود صارمة قابلة للفحص في مراجعة الشيفرة. طبقة **التوجيه (`Routes`)** رقيقة: تقرأ الطلب، تتحقق من الجلسة و`CSRF`، تستدعي خدمة، وترسم النتيجة أو الخطأ إلى رد `HTTP` — لا منطق أعمال ولا `SQL` فيها. طبقة **الخدمات (`Services`)** تحمل قواعد الأعمال والتحقق الدلالي وتنسيق المعاملات والكاش والطابور، ولا تعرف شيئًا عن `req`/`res` أو أكواد الحالة، فتُختبر وحدويًا بلا خادم. طبقة **المستودعات (`Repositories`)** وحدها تتكلم مع `PostgreSQL` عبر تجمّع اتصالات واستعلامات معلمية (`Parameterized Queries`)، وتخفي تفاصيل الجداول خلف واجهات بلغة المجال. وحولها محولات بنية تحتية (`Adapters`) لـ`Redis` (كاش وتحديد معدل وجلسات) وطابور المهام، تُحقن في جذر تركيب واحد (`Composition Root`) عند الإقلاع؛ هذا الحقن هو ما يجعل هيكل الدرس التشغيلي بمحولات ذاكرة موسومة ممكنًا، ويجعل استبدالها بـ`PostgreSQL` و`Redis` الحقيقيين في تسليمك تغييرًا في التوصيل لا إعادة كتابة.",
      "على مستوى الطلب الواحد يجب أن تظهر كل طبقات الحماية التي بنيناها عبر المسار متناسقة لا متراكبة عشوائيًا: تحديد معدل (`Rate Limiting`) مبكر رخيص قبل العمل المكلف، مصادقة جلسة بملف تعريف `HttpOnly` و`SameSite`، تحقق `CSRF` بزمن ثابت (`timingSafeEqual`) على كل طلب مغيّر للحالة، تحقق مدخلات صارم بحدود حجم ونوع وطول قبل لمس قاعدة البيانات، فحص ملكية (`Ownership`) داخل الخدمة حتى لا يقرأ مستخدم موارد غيره بتخمين المعرّف، أخطاء مهيكلة بغلاف ثابت (`{ error: { code, message, requestId } }`) لا تسرّب تفاصيل داخلية، وسجل مهيكل واحد على الأقل لكل طلب يحمل `requestId` يربط السجلّات بالردود. القراءات الساخنة تمر عبر كاش `Redis` بمفاتيح معزولة بالمستخدم و`TTL` صريح وإبطال عند الكتابة، والكتابة التي تطلق عملًا بطيئًا تدفع مهمة إلى الطابور وترد فورًا بدل حجز الطلب، والعمليات متعددة الخطوات تُغلَّف بمعاملة واحدة تنجح كلها أو تتراجع كلها.",
      "أما إثبات أن كل ذلك يعمل فليس لقطة شاشة بل منظومة تحقق قابلة لإعادة التشغيل: اختبارات وحدة لخدمات الأعمال والتحقق، واختبارات تكامل بـ`node:test` ترفع الخادم على منفذ مؤقت وتضرب واجهة `HTTP` الحقيقية (دخول، إنشاء بلا `CSRF` يُرفض، إنشاء صحيح ينجح، قائمة من الكاش، مورد مستخدم آخر يُخفى)، وتشغيل آلي في `CI` كما في درس الاختبار من هذه الوحدة. تشغيليًا: إعدادات من البيئة بتحقق يفشل سريعًا، صورة `Docker` متعددة المراحل غير جذرية، فحصا حيوية وجاهزية منفصلان بمعناهما الصحيح، إيقاف رشيق عند `SIGTERM` يصرّف الطلبات ويغلق التجمّعات، وسياسة أخطاء قاتلة تسجّل وتخرج. وكل ذلك مقيد بمعايير قبول قابلة للقياس وسلّم تقييم في القسم الثالث: أرقام وعتبات وأدلة، لا انطباعات؛ فالمهندس الإنتاجي يعرّف النجاح قبل أن يدّعيه.",
    ],
    explanationEn: [
      "The capstone is not a bigger exercise; it is a miniature simulation of production backend engineering: one system where every decision from the track must cohere, where a happy path working once on your machine is not enough, and where the system must withstand hostile input, faltering dependencies, a deploy during real traffic, and a reviewer reading the code asking why. The suggested domain is a notes-and-mini-lessons platform for registered users—or any equivalent domain you agree on—with `CRUD` over user-owned resources, search or paginated listing, at least one operation requiring a multi-step database transaction, and at least one event firing a background job (welcome email, notification, or indexing). A familiar domain is deliberate: grading targets engineering quality, not novelty of the idea.",
      "The required architecture is layered with boundaries a code review can inspect. The **routes** layer is thin: parse the request, check session and `CSRF`, call a service, map the result or error to an HTTP response—no business logic, no `SQL`. The **services** layer carries business rules, semantic validation, and coordination of transactions, cache, and queue, knowing nothing about `req`/`res` or status codes, so it unit-tests without a server. The **repositories** layer alone speaks to `PostgreSQL` through a connection pool and parameterized queries, hiding table details behind domain-language interfaces. Around them sit infrastructure adapters for `Redis` (cache, rate limiting, sessions) and the job queue, injected at a single composition root at startup; that injection is exactly what makes this lesson's runnable skeleton with labelled in-memory adapters possible, and what makes swapping in real `PostgreSQL` and `Redis` in your submission a wiring change rather than a rewrite.",
      "Within a single request, every protection layer built across the track must appear coherently, not piled up randomly: cheap early rate limiting before expensive work, session authentication with `HttpOnly` and `SameSite` cookies, constant-time `CSRF` verification (`timingSafeEqual`) on every state-changing request, strict input validation with size, type, and length bounds before touching the database, ownership checks inside the service so no user reads another's resources by guessing identifiers, structured errors in a fixed envelope (`{ error: { code, message, requestId } }`) leaking no internals, and at least one structured log per request carrying the `requestId` that ties logs to responses. Hot reads flow through `Redis` cache with user-scoped keys, explicit `TTL`s, and invalidation on write; writes that trigger slow work enqueue a job and respond immediately instead of holding the request; multi-step operations are wrapped in one transaction that commits entirely or rolls back entirely.",
      "Proving all of this works is not a screenshot but a re-runnable verification system: unit tests for business services and validation, integration tests with `node:test` that raise the server on an ephemeral port and hit the real HTTP interface (login, create without `CSRF` rejected, valid create succeeds, list served from cache, another user's resource hidden), and automated runs in `CI` as in this unit's testing lesson. Operationally: environment configuration with fail-fast validation, a multi-stage non-root Docker image, liveness and readiness probes with their correct distinct meanings, graceful shutdown on `SIGTERM` draining requests and closing pools, and a fatal-error policy that logs and exits. All of it is bound by the measurable acceptance criteria and rubric in the third section: numbers, thresholds, and evidence, not impressions—production engineers define success before claiming it.",
    ],
    sections: [
      {
        title: {
          ar: "مواصفة المشروع والمعمارية الطبقية وجذر التركيب (`Composition Root`)",
          en: "Project specification, layered architecture, and the composition root",
        },
        paragraphs: {
          ar: [
            "المواصفة الدنيا الملزمة: تسجيل دخول وخروج بجلسات خادمية، موارد يملكها المستخدم مع `CRUD` كامل وقائمة مقسمة الصفحات أو قابلة للبحث، عملية معاملة واحدة على الأقل (مثل نقل ملكية أو إنشاء مورد مع سجل تدقيق ذريًا)، مهمة خلفية واحدة على الأقل تُطلق من حدث أعمال وتُعالج خارج الطلب، وقراءة ساخنة واحدة على الأقل عبر كاش `Redis` مع إبطال صحيح. كل ما زاد عن ذلك توسعة اختيارية بعد استيفاء الأساس؛ فمشروع مكتمل الأساسيات بإتقان يتفوق تقييمًا على مشروع واسع الميزات مخترق الأمن أو غير مختبر.",
            "يُبنى النظام في جذر تركيب واحد (`Composition Root`) عند الإقلاع: تُقرأ الإعدادات وتُتحقق، تُنشأ التجمّعات والعملاء، تُحقن المستودعات والمحولات في الخدمات، وتُحقن الخدمات في الموجّه، فيعرف كل مكوّن اعتمادياته صراحةً من مُنشئه لا من متغيرات عامة متناثرة. ثمرة هذا الانضباط عملية جدًا: الاختبارات تحقن محولات ذاكرة، وهيكل هذا الدرس يعمل بمحولات موسومة، والإنتاج يحقن `PostgreSQL` و`Redis` الحقيقيين — وطبقات الأعمال لا تتغير في الحالات الثلاث. أي تسرب لاعتمادية عبر متغير عام أو استيراد جانبي يكسر هذا العقد ويظهر فورًا في مراجعة الشيفرة.",
          ],
          en: [
            "The binding minimum specification: login/logout with server-side sessions, user-owned resources with full `CRUD` and a paginated or searchable list, at least one transactional operation (such as ownership transfer, or creating a resource with an audit record atomically), at least one background job fired from a business event and processed outside the request, and at least one hot read through `Redis` cache with correct invalidation. Anything beyond that is optional extension after the foundation is complete; a project with flawless fundamentals outscores a feature-wide project with broken security or no tests.",
            "The system is assembled at a single composition root at startup: configuration is read and validated, pools and clients are created, repositories and adapters are injected into services, and services into the router, so every component knows its dependencies explicitly from its constructor rather than scattered globals. The payoff is practical: tests inject in-memory adapters, this lesson's skeleton runs on labelled adapters, and production injects real `PostgreSQL` and `Redis`—while business layers stay unchanged across all three. Any dependency leaking through a global or side-effect import breaks this contract and shows immediately in code review.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// composition-root.ts — the ONLY place that knows concrete adapters.
// Routes and services depend on interfaces, so tests inject in-memory
// fakes and production injects PostgreSQL/Redis without code changes.
import { createServer } from "node:http";
import { loadConfig } from "./config.js";
import { createPgPool } from "./infra/postgres.js";
import { createRedisClient } from "./infra/redis.js";
import { PgNotesRepository } from "./repositories/notes-repository.js";
import { RedisCache } from "./infra/redis-cache.js";
import { RedisJobQueue } from "./infra/job-queue.js";
import { NotesService } from "./services/notes-service.js";
import { createRouter } from "./routes/router.js";
import { installGracefulShutdown } from "./infra/graceful-shutdown.js";
import { installFatalHandlers } from "./infra/fatal-handlers.js";

export async function start(): Promise<void> {
  // 1) Configuration: environment only, validated, fail fast.
  const config = loadConfig(process.env);

  // 2) Infrastructure adapters (real PostgreSQL / Redis in production;
  //    the lesson skeleton swaps in labelled in-memory versions here).
  const pgPool = createPgPool(config.databaseUrl, { max: 10 });
  const redis = createRedisClient(config.redisUrl);
  await redis.connect();

  // 3) Repositories hide SQL; services hold business rules and receive
  //    every dependency explicitly through their constructors.
  const notesRepository = new PgNotesRepository(pgPool);
  const cache = new RedisCache(redis);
  const jobQueue = new RedisJobQueue(redis);
  const notesService = new NotesService(notesRepository, cache, jobQueue);

  // 4) Thin HTTP layer: routing, session/CSRF checks, error envelope.
  let ready = false;
  const router = createRouter({
    notesService,
    redis,
    isReady: () => ready,
    checkDependencies: async () => {
      try {
        await pgPool.query("SELECT 1");
        await redis.ping();
        return true;
      } catch {
        return false;
      }
    },
  });

  const server = createServer(router);
  installFatalHandlers(server);
  installGracefulShutdown({
    server,
    setReady: (value) => { ready = value; },
    closeDbPool: () => pgPool.end(),
    closeRedis: () => redis.quit(),
    inFlightCount: () => router.inFlightCount(),
  });

  await new Promise<void>((resolve) =>
    server.listen(config.port, resolve),
  );
  ready = true; // readiness flips only AFTER dependencies are verified
  console.log(JSON.stringify({
    event: "listening", port: config.port, nodeEnv: config.nodeEnv,
  }));
}`,
          explanation: {
            ar: "يجمع جذر التركيب كل التوصيل في مكان واحد: إعدادات متحقق منها، محولات `PostgreSQL` و`Redis` حقيقية، حقن صريح في الخدمات والموجّه، وتركيب الإيقاف الرشيق ومعالجات الأخطاء القاتلة، مع قلب الجاهزية بعد التحقق من الاعتماديات لا قبله.",
            en: "The composition root gathers all wiring in one place: validated configuration, real `PostgreSQL` and `Redis` adapters, explicit injection into services and router, graceful-shutdown and fatal-handler installation, and readiness flipped only after dependencies are verified.",
          },
          expectedOutput: `{"event":"listening","port":3000,"nodeEnv":"production"}
GET /health/ready -> 200 (only after DB + Redis checks pass)
SIGTERM -> readiness 503 -> drain -> pools closed -> exit 0`,
        },
        table: {
          title: {
            ar: "مسؤوليات الطبقات وحدودها القابلة للفحص في مراجعة الشيفرة",
            en: "Layer responsibilities and reviewable boundaries",
          },
          headers: {
            ar: ["الطبقة", "مسؤوليتها", "ممنوع فيها", "كيف تُختبر"],
            en: [
              "Layer",
              "Responsibility",
              "Forbidden inside",
              "How it is tested",
            ],
          },
          rows: [
            {
              cellsAr: [
                "التوجيه (`Routes`)",
                "قراءة الطلب، جلسة و`CSRF`، استدعاء خدمة، رسم الرد وغلاف الخطأ",
                "منطق أعمال، `SQL`، قواعد ملكية",
                "اختبارات تكامل `HTTP` على منفذ مؤقت",
              ],
              cellsEn: [
                "Routes",
                "Parse request, session + `CSRF`, call a service, map response and error envelope",
                "Business logic, `SQL`, ownership rules",
                "HTTP integration tests on an ephemeral port",
              ],
            },
            {
              cellsAr: [
                "الخدمات (`Services`)",
                "قواعد الأعمال، التحقق الدلالي، الملكية، تنسيق معاملة وكاش وطابور",
                "كائنات `req`/`res` وأكواد حالة `HTTP`",
                "اختبارات وحدة بمحولات ذاكرة محقونة",
              ],
              cellsEn: [
                "Services",
                "Business rules, semantic validation, ownership, transaction/cache/queue coordination",
                "`req`/`res` objects and HTTP status codes",
                "Unit tests with injected in-memory adapters",
              ],
            },
            {
              cellsAr: [
                "المستودعات (`Repositories`)",
                "كل `SQL` معلمي، تجمّع الاتصالات، حدود المعاملات",
                "قواعد أعمال أو قرارات صلاحيات",
                "اختبارات تكامل ضد `PostgreSQL` اختباري",
              ],
              cellsEn: [
                "Repositories",
                "All parameterized `SQL`, connection pooling, transaction boundaries",
                "Business rules or authorization decisions",
                "Integration tests against a test `PostgreSQL`",
              ],
            },
            {
              cellsAr: [
                "البنية التحتية (`Infra/Adapters`)",
                "`Redis` كاش وجلسات وتحديد معدل، طابور مهام، سجلّات، إيقاف رشيق",
                "معرفة بمجال الأعمال أو موارده",
                "اختبارات تكامل وفحوص تشغيلية (`Health`/`Shutdown`)",
              ],
              cellsEn: [
                "Infra / Adapters",
                "`Redis` cache, sessions, rate limiting, job queue, logging, graceful shutdown",
                "Knowledge of the business domain or its resources",
                "Integration tests plus operational checks (health/shutdown)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تدفق طلب واحد متكامل: أمن وكاش وطابور ومعاملة وأخطاء مهيكلة",
          en: "One integrated request flow: security, cache, queue, transaction, structured errors",
        },
        paragraphs: {
          ar: [
            "تتبّع طلب إنشاء مورد من الباب إلى الباب لتتحقق من تماسك التصميم: تحديد معدل رخيص أولًا يصد الإساءة قبل أي عمل مكلف، ثم مصادقة الجلسة، ثم تحقق `CSRF` بزمن ثابت لأن الطلب مغيّر للحالة، ثم قراءة جسم محدود الحجم وتحقق صارم من الحقول، ثم خدمة تفرض الملكية وتكتب عبر مستودع داخل معاملة إن لزم، وتبطل مفتاح كاش القائمة المعزول بالمستخدم، وتدفع مهمة خلفية للإشعار أو الفهرسة، وأخيرًا رد `201` بغلاف ثابت وسجل مهيكل يحمل `requestId`. أي خطأ في الطريق يتحول إلى غلاف خطأ مهيكل برمز مستقر (`VALIDATION_ERROR` و`CSRF_REJECTED` و`NOT_FOUND`) دون تسريب `SQL` أو مسارات ملفات أو تتبع مكدس للعميل، بينما يحتفظ السجل الداخلي بالتفاصيل الكاملة مرتبطة بالمعرّف نفسه.",
            "قراءة القائمة تسلك الطريق المعاكس اقتصادًا: جلسة، ثم مفتاح كاش معزول بالمستخدم (`notes:{userId}:page:{n}`) بـ`TTL` صريح قصير؛ إصابة تعيد فورًا، وإخفاق يقرأ من المستودع ويملأ الكاش. الإبطال عند كل كتابة يمنع قوائم قديمة، وعزل المفتاح بالمستخدم يمنع تسرب بيانات مستخدم لآخر — وهما خطآن يختبرهما التقييم صراحةً. وتذكّر قرارات الأداء من هذه الوحدة: لا حساب `CPU-Bound` طويل على الخيط الرئيسي (انقله لعامل أو مهمة)، ولا انتظار عمل بطيء داخل الطلب إن أمكن تأجيله لطابور، وقياس قبل التحسين كما في درس الأداء والتنميط (`Profiling`).",
          ],
          en: [
            "Trace a create-resource request end to end to verify design coherence: cheap rate limiting first, deflecting abuse before any expensive work; then session authentication; then constant-time `CSRF` verification because the request changes state; then size-bounded body parsing and strict field validation; then a service enforcing ownership, writing through a repository inside a transaction when needed, invalidating the user-scoped list cache key, and enqueueing a background job for notification or indexing; finally a `201` in a fixed envelope with a structured log carrying the `requestId`. Any failure along the way becomes a structured error envelope with a stable code (`VALIDATION_ERROR`, `CSRF_REJECTED`, `NOT_FOUND`) leaking no `SQL`, file paths, or stack traces to the client, while the internal log retains full detail under the same identifier.",
            "Listing takes the economical reverse path: session, then a user-scoped cache key (`notes:{userId}:page:{n}`) with an explicit short `TTL`; a hit returns immediately, a miss reads the repository and fills the cache. Invalidation on every write prevents stale lists, and user-scoping the key prevents one user's data leaking to another—both errors the grading tests explicitly. Remember this unit's performance decisions too: no long CPU-bound computation on the main thread (move it to a worker or job), no waiting on slow work inside a request when it can be deferred to a queue, and measure before optimizing, as in the performance and profiling lesson.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// notes-service.ts — business layer: no req/res, no SQL, fully testable
import { randomUUID } from "node:crypto";

export class AppError extends Error {
  constructor(
    readonly status: number,
    readonly code: string,
    message: string,
  ) {
    super(message);
  }
}

export interface Note {
  id: string;
  ownerId: string;
  title: string;
  body: string;
}

export interface NotesRepository {
  insertWithAudit(note: Note): Promise<Note>; // one DB transaction inside
  listByOwner(ownerId: string, limit: number, offset: number): Promise<Note[]>;
  findById(id: string): Promise<Note | null>;
}

export interface Cache {
  get<T>(key: string): Promise<T | null>;
  set(key: string, value: unknown, ttlSeconds: number): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface JobQueue {
  enqueue(type: string, payload: unknown): Promise<void>;
}

export class NotesService {
  constructor(
    private readonly repo: NotesRepository,
    private readonly cache: Cache,
    private readonly queue: JobQueue,
  ) {}

  async createNote(
    ownerId: string,
    input: { title?: unknown; body?: unknown },
  ): Promise<Note> {
    // Strict validation BEFORE touching the database.
    if (typeof input.title !== "string" ||
        input.title.trim().length < 3 || input.title.length > 120) {
      throw new AppError(422, "VALIDATION_ERROR", "title must be 3-120 chars");
    }
    if (typeof input.body !== "string" || input.body.length > 5000) {
      throw new AppError(422, "VALIDATION_ERROR", "body must be <= 5000 chars");
    }

    const note: Note = {
      id: randomUUID(),
      ownerId,
      title: input.title.trim(),
      body: input.body,
    };

    // Repository wraps note + audit row in ONE PostgreSQL transaction:
    // both commit or both roll back. The service never sees SQL.
    const saved = await this.repo.insertWithAudit(note);

    // Invalidate the owner's cached lists, then defer slow work
    // (notification/indexing) to the background queue.
    await this.cache.delete(\`notes:\${ownerId}:list\`);
    await this.queue.enqueue("note.created", { noteId: saved.id, ownerId });
    return saved;
  }

  async listNotes(ownerId: string): Promise<{ notes: Note[]; cache: string }> {
    // User-scoped key: another user's list can never be served here.
    const key = \`notes:\${ownerId}:list\`;
    const cached = await this.cache.get<Note[]>(key);
    if (cached) return { notes: cached, cache: "hit" };

    const notes = await this.repo.listByOwner(ownerId, 50, 0);
    await this.cache.set(key, notes, 30); // explicit short TTL, always
    return { notes, cache: "miss" };
  }

  async getOwnedNote(ownerId: string, noteId: string): Promise<Note> {
    const note = await this.repo.findById(noteId);
    // Ownership failure looks exactly like absence: no existence oracle
    // for attackers guessing identifiers.
    if (!note || note.ownerId !== ownerId) {
      throw new AppError(404, "NOT_FOUND", "note not found");
    }
    return note;
  }
}`,
          explanation: {
            ar: "تجمع الخدمة التحقق الصارم وفرض الملكية دون كشف وجود موارد الغير وإبطال الكاش المعزول بالمستخدم ودفع مهمة خلفية، بينما تخفي واجهة المستودع معاملة `PostgreSQL` الذرية؛ لا كائنات `HTTP` ولا `SQL` في طبقة الأعمال فتُختبر وحدويًا بمحولات ذاكرة.",
            en: "The service combines strict validation, ownership enforcement without revealing other users' resources, user-scoped cache invalidation, and background-job enqueueing, while the repository interface hides the atomic `PostgreSQL` transaction; no HTTP objects or `SQL` in the business layer, so it unit-tests with in-memory adapters.",
          },
          expectedOutput: `POST /api/notes (session + CSRF)        -> 201 { data: { id, title, ... } }
POST /api/notes (session, no CSRF)      -> 403 { error: { code: "CSRF_REJECTED" } }
GET  /api/notes (1st)                   -> 200 x-cache: miss
GET  /api/notes (2nd)                   -> 200 x-cache: hit
GET  /api/notes/{otherUserNoteId}       -> 404 { error: { code: "NOT_FOUND" } }`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قائمة فحص أمنية لا يقبل المشروع دونها",
            en: "A security checklist the capstone cannot pass without",
          },
          body: {
            ar: "كلمات مرور مجزأة بخوارزمية بطيئة مخصصة (`scrypt`/`argon2`/`bcrypt`) لا نصية ولا `SHA-256` سريع، جلسات `HttpOnly` و`SameSite` و`Secure` خلف `TLS`، `CSRF` على كل طلب مغيّر للحالة، استعلامات معلمية فقط، فحص ملكية في الخدمة، حدود حجم للجسم، تحديد معدل على الدخول، وأسرار من البيئة فقط. أي بند مفقود يوقف التقييم حتى يُصلح، مهما كانت الميزات مبهرة.",
            en: "Passwords hashed with a slow dedicated algorithm (`scrypt`/`argon2`/`bcrypt`), never plaintext or fast `SHA-256`; `HttpOnly`, `SameSite`, `Secure` sessions behind TLS; `CSRF` on every state-changing request; parameterized queries only; ownership checks in the service; body size limits; rate limiting on login; secrets from the environment only. Any missing item halts grading until fixed, however impressive the features.",
          },
        },
      },
      {
        title: {
          ar: "التحقق والتشغيل ومعايير القبول القابلة للقياس وسلّم التقييم والتوسعات",
          en: "Verification, operations, measurable acceptance criteria, rubric, and extensions",
        },
        paragraphs: {
          ar: [
            "معايير القبول ملزمة وقابلة للقياس، ويُقدَّم دليل كل معيار مع التسليم: (1) الاختبارات: ما لا يقل عن 10 اختبارات آلية بـ`node:test` (وحدة وتكامل) تنجح كلها بأمر واحد موثق، وتشمل صراحةً رفض إنشاء بلا `CSRF`، وإخفاء مورد مستخدم آخر بـ`404`، وإبطال الكاش بعد الكتابة، وتراجع المعاملة عند فشل خطوتها الثانية. (2) الأمن: بنود قائمة الفحص الأمنية في القسم السابق كلها محققة وقابلة للإشارة في الشيفرة. (3) التشغيل: صورة `Docker` تُبنى من الصفر وتعمل بمستخدم غير جذري، وفحصا `/health/live` و`/health/ready` بمعناهما الصحيح، و`SIGTERM` أثناء طلب بطيء يكمله ويخرج برمز صفر خلال المهلة. (4) الأداء المحلي الموثق: قائمة مخزنة مؤقتًا تستجيب بزمن `p95` أقل من 200ms تحت حمل محلي معلن (مثل 50 طلبًا/ثانية لمدة 30 ثانية) مع ذكر أداة القياس وبيئته، لا رقمًا مجردًا. (5) التوثيق: `README` يشرح التشغيل والمتغيرات والمعمارية وقراراتها في صفحة واحدة قابلة للتنفيذ من مهندس جديد دون سؤالك.",
            "يوزّع سلّم التقييم الدرجة على ما يهم إنتاجيًا لا على عدد الميزات: المعمارية والحدود الطبقية، الأمن، صحة البيانات والمعاملات والكاش، الاختبارات وأدلتها، والتشغيل والنشر، مع خصم صريح لتسرب الأسرار أو غياب فحص ملكية أو اختبارات لا تعمل. بعد استيفاء الأساس، التوسعات مرتبة بالأثر: بحث نصي كامل في `PostgreSQL`، رفع ملفات عبر `Streams` مع حدود حجم وفحص نوع، عامل `worker_threads` لمعالجة وسائط أو تقارير، نسخ عديمة الحالة خلف موازِن أحمال مع جلسات `Redis`، قياسات ومقاييس (`Metrics`) وتنبيهات، ثم واجهة `OpenAPI` موثقة. كل توسعة تُقدَّم باختباراتها ودليل قياسها، وإلا فهي عبء لا إنجاز.",
          ],
          en: [
            "Acceptance criteria are binding and measurable, with evidence for each submitted alongside the project: (1) Tests: at least 10 automated `node:test` tests (unit and integration) all passing with one documented command, explicitly covering create-without-`CSRF` rejection, another user's resource hidden as `404`, cache invalidation after write, and transaction rollback when its second step fails. (2) Security: every item of the previous section's checklist satisfied and pointable in code. (3) Operations: a Docker image building from scratch and running non-root, `/health/live` and `/health/ready` with their correct meanings, and `SIGTERM` during a slow request completing it and exiting zero within the deadline. (4) Documented local performance: the cached list responding at `p95` under 200ms under a declared local load (for example 50 requests/second for 30 seconds) with the measurement tool and environment stated, not a bare number. (5) Documentation: a `README` explaining run steps, environment variables, architecture, and its decisions in one page a new engineer can execute without asking you.",
            "The rubric distributes marks over what matters in production, not feature count: architecture and layer boundaries, security, data correctness with transactions and cache, tests and their evidence, and operations/deployment—with explicit deductions for leaked secrets, missing ownership checks, or tests that do not run. After the foundation is complete, extensions rank by impact: full-text search in `PostgreSQL`, file uploads via `Streams` with size and type limits, a `worker_threads` pool for media or reports, stateless replicas behind a load balancer with `Redis` sessions, metrics and alerting, then a documented `OpenAPI` contract. Every extension ships with its tests and measurement evidence, or it is burden rather than achievement.",
          ],
        },
        code: {
          language: "javascript",
          snippet: `// capstone.integration.test.mjs — node:test against the REAL HTTP API.
// The server under test is composed with in-memory adapters here;
// the same suite runs against PostgreSQL/Redis adapters in CI.
import { test, before, after } from "node:test";
import assert from "node:assert/strict";
import { createCapstoneServer } from "../src/composition-root.mjs";

let server;
let base;
let cookie;
let csrfToken;

before(async () => {
  server = await createCapstoneServer({ adapters: "memory" });
  await new Promise((resolve) => server.listen(0, "127.0.0.1", resolve));
  base = \`http://127.0.0.1:\${server.address().port}\`;

  const login = await fetch(\`\${base}/api/login\`, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify({ userId: "student-1" }),
  });
  assert.equal(login.status, 200);
  cookie = login.headers.get("set-cookie").split(";")[0];
  ({ csrfToken } = await login.json());
});

after(async () => {
  const drained = new Promise((resolve) => server.close(resolve));
  server.closeIdleConnections();
  await drained;
});

test("create without CSRF token is rejected with a structured error", async () => {
  const res = await fetch(\`\${base}/api/notes\`, {
    method: "POST",
    headers: { "content-type": "application/json", cookie },
    body: JSON.stringify({ title: "Forged note", body: "..." }),
  });
  assert.equal(res.status, 403);
  assert.equal((await res.json()).error.code, "CSRF_REJECTED");
});

test("create with CSRF succeeds, then list is cached and invalidated", async () => {
  const created = await fetch(\`\${base}/api/notes\`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      "x-csrf-token": csrfToken,
    },
    body: JSON.stringify({ title: "Worker threads", body: "CPU-bound work." }),
  });
  assert.equal(created.status, 201);

  const first = await fetch(\`\${base}/api/notes\`, { headers: { cookie } });
  assert.equal(first.headers.get("x-cache"), "miss");
  assert.equal((await first.json()).data.length, 1);

  const second = await fetch(\`\${base}/api/notes\`, { headers: { cookie } });
  assert.equal(second.headers.get("x-cache"), "hit");
});

test("validation errors use the fixed envelope and stable codes", async () => {
  const res = await fetch(\`\${base}/api/notes\`, {
    method: "POST",
    headers: {
      "content-type": "application/json",
      cookie,
      "x-csrf-token": csrfToken,
    },
    body: JSON.stringify({ title: "x", body: "too short title" }),
  });
  assert.equal(res.status, 422);
  const payload = await res.json();
  assert.equal(payload.error.code, "VALIDATION_ERROR");
  assert.ok(payload.error.requestId, "error carries a requestId for log lookup");
});

test("health endpoints keep liveness and readiness distinct", async () => {
  assert.equal((await fetch(\`\${base}/health/live\`)).status, 200);
  assert.equal((await fetch(\`\${base}/health/ready\`)).status, 200);
});`,
          explanation: {
            ar: "ترفع اختبارات التكامل الخادم الحقيقي على منفذ مؤقت وتتحقق من رفض `CSRF` ونجاح الإنشاء وسلوك الكاش (`miss` ثم `hit`) وغلاف الخطأ الثابت مع `requestId` وتمييز فحصَي الصحة؛ وهي عينة من حد القبول الأدنى البالغ 10 اختبارات ناجحة بأمر واحد.",
            en: "Integration tests raise the real server on an ephemeral port and verify `CSRF` rejection, successful creation, cache behavior (`miss` then `hit`), the fixed error envelope with `requestId`, and distinct health probes—a sample of the minimum acceptance bar of 10 tests passing with one command.",
          },
          expectedOutput: `node --test
✔ create without CSRF token is rejected with a structured error
✔ create with CSRF succeeds, then list is cached and invalidated
✔ validation errors use the fixed envelope and stable codes
✔ health endpoints keep liveness and readiness distinct
ℹ tests 10+  pass 10+  fail 0   (full suite, one documented command)`,
        },
        table: {
          title: {
            ar: "سلّم تقييم المشروع الختامي: أوزان وأدلة مطلوبة",
            en: "Capstone rubric: weights and required evidence",
          },
          headers: {
            ar: ["المحور", "الوزن", "دليل الاستيفاء", "خصم صريح عند"],
            en: [
              "Axis",
              "Weight",
              "Evidence of completion",
              "Explicit deduction for",
            ],
          },
          rows: [
            {
              cellsAr: [
                "المعمارية والحدود الطبقية",
                "20%",
                "توجيه رقيق وخدمات بلا `HTTP` ومستودعات وحدها تحمل `SQL` وجذر تركيب واحد",
                "منطق أعمال في الموجّه أو `SQL` متناثر أو اعتماديات عبر متغيرات عامة",
              ],
              cellsEn: [
                "Architecture and layer boundaries",
                "20%",
                "Thin routes, HTTP-free services, repositories alone holding `SQL`, one composition root",
                "Business logic in routes, scattered `SQL`, or dependencies via globals",
              ],
            },
            {
              cellsAr: [
                "الأمن",
                "25%",
                "قائمة الفحص الأمنية كاملة مع إشارة لموضع كل بند في الشيفرة واختبار `CSRF` وملكية",
                "سر في الشيفرة أو الصورة، كلمة مرور ضعيفة التجزئة، غياب فحص ملكية",
              ],
              cellsEn: [
                "Security",
                "25%",
                "Full security checklist with each item located in code, plus `CSRF` and ownership tests",
                "Secret in code or image, weakly hashed passwords, missing ownership check",
              ],
            },
            {
              cellsAr: [
                "البيانات: معاملات وكاش وطابور",
                "20%",
                "معاملة ذرية مختبرة التراجع، كاش معزول بالمستخدم مع إبطال، مهمة خلفية تعمل خارج الطلب",
                "كتابة جزئية عند الفشل، كاش بلا `TTL` أو بلا عزل، عمل بطيء داخل الطلب",
              ],
              cellsEn: [
                "Data: transactions, cache, queue",
                "20%",
                "Atomic transaction with tested rollback, user-scoped cache with invalidation, background job outside the request",
                "Partial writes on failure, cache without `TTL` or scoping, slow work inside requests",
              ],
            },
            {
              cellsAr: [
                "الاختبارات والأدلة",
                "20%",
                "10 اختبارات فأكثر تنجح بأمر واحد موثق وتشمل مسارات أمنية وتراجعًا وإبطالًا",
                "اختبارات لا تعمل، أو تغطية مسار سعيد فقط، أو أرقام أداء بلا أداة وبيئة قياس",
              ],
              cellsEn: [
                "Tests and evidence",
                "20%",
                "10+ tests passing with one documented command, covering security paths, rollback, invalidation",
                "Tests that do not run, happy-path-only coverage, performance numbers without tool/environment",
              ],
            },
            {
              cellsAr: [
                "التشغيل والنشر",
                "15%",
                "صورة `Docker` غير جذرية تُبنى من الصفر، فحصا صحة صحيحان، إيقاف رشيق مختبر، `README` قابل للتنفيذ",
                "تشغيل بجذر، خلط جاهزية بحيوية، قطع طلبات عند `SIGTERM`، توثيق ناقص المتغيرات",
              ],
              cellsEn: [
                "Operations and deployment",
                "15%",
                "Non-root Docker image building from scratch, correct probes, tested graceful shutdown, executable `README`",
                "Running as root, conflated probes, severed requests on `SIGTERM`, undocumented variables",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "بناء الميزات أولًا وتأجيل الأمن والاختبارات إلى النهاية",
          en: "Building features first and postponing security and tests to the end",
        },
        body: {
          ar: "المشروع الذي يبدأ بعشر ميزات ثم يحاول لصق المصادقة و`CSRF` والاختبارات في الأسبوع الأخير ينتهي عادةً بثغرات هيكلية واختبارات شكلية. ابنِ شريحة عمودية واحدة كاملة أولًا — دخول وإنشاء مورد وقائمة مخزنة مؤقتًا باختباراتها — ثم وسّع؛ فالشريحة المكتملة تثبت المعمارية كلها مبكرًا.",
          en: "A project starting with ten features and bolting on auth, `CSRF`, and tests in the final week usually ends with structural holes and ceremonial tests. Build one complete vertical slice first—login, create a resource, cached list, with its tests—then expand; a finished slice proves the whole architecture early.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسليم هيكل الدرس بمحولات الذاكرة كما هو دون `PostgreSQL` و`Redis` حقيقيين",
          en: "Submitting this lesson's in-memory skeleton as-is without real `PostgreSQL` and `Redis`",
        },
        body: {
          ar: "محولات الذاكرة في شيفرة الدرس موسومة صراحةً لتوضيح التوصيل والاختبار، لكنها تفقد البيانات عند إعادة التشغيل ولا تثبت معاملات ولا كاشًا مشتركًا بين النسخ. التسليم المقبول يستبدلها بمستودعات `PostgreSQL` ومحولات `Redis` خلف الواجهات نفسها، ويبقي محولات الذاكرة للاختبارات فقط.",
          en: "The lesson skeleton's in-memory adapters are explicitly labelled to demonstrate wiring and testing, but they lose data on restart and prove neither transactions nor cross-replica shared cache. An acceptable submission replaces them with `PostgreSQL` repositories and `Redis` adapters behind the same interfaces, keeping in-memory adapters for tests only.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إعادة مورد مستخدم آخر بـ`403` تكشف وجوده لمن يخمّن المعرّفات",
          en: "Returning another user's resource as `403` reveals its existence to identifier guessers",
        },
        body: {
          ar: "التمييز بين غير موجود (`404`) وموجود لكنه ليس لك (`403`) يمنح المهاجم مرشد وجود (`Existence Oracle`) يعدّد به معرّفات صالحة. اجعل فشل الملكية مطابقًا لغياب المورد تمامًا: `404` وغلاف الخطأ نفسه، وسجّل المحاولة داخليًا بمعرّف الطلب دون إفشاء شيء للعميل.",
          en: "Distinguishing not-found (`404`) from exists-but-not-yours (`403`) hands attackers an existence oracle for enumerating valid identifiers. Make ownership failure indistinguishable from absence: the same `404` and error envelope, logging the attempt internally by request ID while revealing nothing to the client.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "معاملة ذرية مع اختبار تراجع عند فشل الخطوة الثانية",
          en: "An atomic transaction with a rollback test on second-step failure",
        },
        prompt: {
          ar: "نفّذ في طبقة المستودع عملية `transferOwnership(noteId, fromUserId, toUserId)` تحدّث مالك المورد وتكتب سجل تدقيق داخل معاملة `PostgreSQL` واحدة باستخدام عميل واحد من التجمّع (`pool.connect()`) مع `BEGIN`/`COMMIT`/`ROLLBACK` وتحرير العميل في `finally`، واكتب اختبارًا يثبت أن فشل كتابة سجل التدقيق يتراجع بتحديث الملكية فلا يتغير المالك.",
          en: "Implement repository operation `transferOwnership(noteId, fromUserId, toUserId)` updating the resource owner and writing an audit row inside one `PostgreSQL` transaction using a single pooled client (`pool.connect()`) with `BEGIN`/`COMMIT`/`ROLLBACK` and client release in `finally`, plus a test proving that audit-write failure rolls back the ownership update so the owner is unchanged.",
        },
        requirements: {
          ar: [
            "استخدام عميل واحد من التجمّع طوال المعاملة؛ استعلامات `pool.query` المتفرقة قد تقع على اتصالات مختلفة فتكسر الذرية.",
            "تحرير العميل في `finally` دائمًا، وتمرير الخطأ بعد `ROLLBACK` دون ابتلاعه.",
            "اختبار يجبر فشل خطوة التدقيق ويتحقق من بقاء المالك الأصلي وعدم وجود سجل تدقيق يتيم.",
          ],
          en: [
            "Use one pooled client for the whole transaction; scattered `pool.query` calls may land on different connections and break atomicity.",
            "Always release the client in `finally`, and rethrow after `ROLLBACK` without swallowing.",
            "A test forcing audit-step failure and asserting the original owner remains with no orphan audit row.",
          ],
        },
        hint: {
          ar: "المعاملة تعيش على اتصال واحد: `const client = await pool.connect()` ثم كل الاستعلامات عبر `client.query`، وأي خطأ يقفز إلى `catch` ينفّذ `ROLLBACK` ثم يعيد رمي الخطأ.",
          en: "A transaction lives on one connection: `const client = await pool.connect()`, every statement via `client.query`, and any error jumping to a `catch` that runs `ROLLBACK` and rethrows.",
        },
        solution: {
          language: "typescript",
          code: `// notes-repository.ts (transaction excerpt)
import type { Pool } from "pg";

export class PgNotesRepository {
  constructor(private readonly pool: Pool) {}

  async transferOwnership(
    noteId: string,
    fromUserId: string,
    toUserId: string,
  ): Promise<void> {
    // ONE client for the whole transaction: pool.query() calls could
    // land on different connections and silently break atomicity.
    const client = await this.pool.connect();
    try {
      await client.query("BEGIN");

      const updated = await client.query(
        \`UPDATE notes SET owner_id = $1
          WHERE id = $2 AND owner_id = $3
          RETURNING id\`,
        [toUserId, noteId, fromUserId],
      );
      if (updated.rowCount !== 1) {
        throw new Error("note not found or not owned by sender");
      }

      await client.query(
        \`INSERT INTO audit_log (action, note_id, from_user, to_user)
         VALUES ('ownership_transfer', $1, $2, $3)\`,
        [noteId, fromUserId, toUserId],
      );

      await client.query("COMMIT"); // both writes land together
    } catch (err) {
      await client.query("ROLLBACK"); // neither write survives a failure
      throw err;
    } finally {
      client.release(); // always return the client to the pool
    }
  }
}

// Rollback test sketch (node:test + test PostgreSQL):
// 1) create note owned by user A
// 2) force audit insert to fail (e.g. toUserId violates a FK/constraint)
// 3) assert transferOwnership rejects
// 4) assert note.owner_id is still A and audit_log has no new row`,
          explanation: {
            ar: "أبقينا المعاملة على عميل واحد من التجمّع مع استعلامات معلمية وفحص `rowCount` للملكية، فإما يثبت تحديث المالك وسجل التدقيق معًا عند `COMMIT` أو يتراجعان معًا عند أي فشل، ويُحرَّر العميل دائمًا في `finally`.",
            en: "The transaction stays on one pooled client with parameterized queries and a `rowCount` ownership check, so the owner update and audit row commit together or roll back together on any failure, with the client always released in `finally`.",
          },
        },
      },
      {
        title: {
          ar: "قائمة تحقق تسليم قابلة للتنفيذ: من الشيفرة إلى دليل القبول",
          en: "An executable delivery checklist: from code to acceptance evidence",
        },
        prompt: {
          ar: "اكتب سكربت تحقق `verify-delivery.mjs` يشغّل آليًا ما يمكن أتمتته من معايير القبول: تنفيذ أمر الاختبارات والتحقق من نجاحه، فحص أن `Dockerfile` يحتوي مستخدمًا غير جذري وصيغة تنفيذ `CMD`، التأكد من عدم وجود أسرار ظاهرة في الشيفرة بأنماط بحث حذرة، وطباعة تقرير نجاح/فشل لكل بند برمز خروج يعكس النتيجة الكلية.",
          en: "Write a `verify-delivery.mjs` script automating what can be automated from the acceptance criteria: run the test command and check success, verify the `Dockerfile` has a non-root user and exec-form `CMD`, scan the code for obvious secret patterns cautiously, and print a pass/fail report per item with an exit code reflecting the overall result.",
        },
        requirements: {
          ar: [
            "تشغيل الاختبارات كعملية فرعية والتقاط رمز خروجها دون ابتلاع مخرجاتها عند الفشل.",
            'فحص `Dockerfile` عن سطر `USER` غير جذري وصيغة تنفيذ `CMD ["node", ...]`.',
            "مسح حذر لأنماط أسرار واضحة مع استثناء ملفات الاختبار والأمثلة الموثقة، وتقرير نهائي برمز خروج صفر فقط عند نجاح الكل.",
          ],
          en: [
            "Run tests as a child process, capturing its exit code without swallowing output on failure.",
            'Check the `Dockerfile` for a non-root `USER` line and exec-form `CMD ["node", ...]`.',
            "Cautiously scan for obvious secret patterns, excluding test files and documented examples, with a final report exiting zero only if everything passes.",
          ],
        },
        hint: {
          ar: "استخدم `execFile` من `node:child_process` مع وعود (`promisify`) لتشغيل الاختبارات، واقرأ `Dockerfile` كنص وافحصه بتعبيرات نمطية ضيقة بدل تحليل كامل.",
          en: "Use `execFile` from `node:child_process` with `promisify` to run tests, and read the `Dockerfile` as text checked with narrow regexes instead of a full parser.",
        },
        solution: {
          language: "javascript",
          code: `// verify-delivery.mjs — automates the checkable acceptance criteria.
import { execFile } from "node:child_process";
import { readFile, readdir } from "node:fs/promises";
import { promisify } from "node:util";

const run = promisify(execFile);
const results = [];
const check = (name, ok, detail = "") =>
  results.push({ name, ok, detail });

// 1) Tests: one documented command, all green.
try {
  const { stdout } = await run("node", ["--test"], { timeout: 120_000 });
  const passMatch = stdout.match(/pass (\\d+)/);
  check("tests pass (>=10)", Number(passMatch?.[1] ?? 0) >= 10,
    \`passed: \${passMatch?.[1] ?? "unknown"}\`);
} catch (err) {
  check("tests pass (>=10)", false, String(err.stdout ?? err.message));
}

// 2) Dockerfile: non-root user + exec-form CMD (SIGTERM reaches Node).
const dockerfile = await readFile("Dockerfile", "utf8");
check("docker non-root USER", /^USER\\s+(?!root\\b)\\S+/m.test(dockerfile));
check("docker exec-form CMD", /^CMD\\s+\\["node"/m.test(dockerfile));
check("docker NODE_ENV=production",
  /NODE_ENV=production/.test(dockerfile));

// 3) No obvious secrets committed in source (tests/examples excluded).
const secretPattern =
  /(SESSION_SECRET|DATABASE_URL)\\s*=\\s*["'][^"']{8,}["']/;
let secretHits = 0;
for (const entry of await readdir("src", { recursive: true })) {
  if (!/\\.(ts|js|mjs)$/.test(entry) || entry.includes(".test.")) continue;
  const text = await readFile(\`src/\${entry}\`, "utf8");
  if (secretPattern.test(text)) secretHits += 1;
}
check("no hard-coded secrets in src", secretHits === 0,
  secretHits ? \`\${secretHits} suspicious file(s)\` : "");

for (const { name, ok, detail } of results) {
  console.log(\`\${ok ? "PASS" : "FAIL"}  \${name}\${detail ? \` — \${detail}\` : ""}\`);
}
const allOk = results.every((r) => r.ok);
console.log(allOk ? "\\nDelivery checks: ALL PASS" : "\\nDelivery checks: FAILURES");
process.exit(allOk ? 0 : 1);`,
          explanation: {
            ar: "حوّلنا بنود قبول قابلة للأتمتة إلى سكربت واحد: اختبارات ناجحة بعدد أدنى، مستخدم غير جذري وصيغة تنفيذ في `Dockerfile`، ومسح حذر للأسرار الصريحة، مع تقرير واضح ورمز خروج يعكس النتيجة؛ وتبقى البنود الحكمية لمراجعة بشرية موثقة.",
            en: "Automatable acceptance items become one script: passing tests above a minimum count, non-root user and exec-form `CMD` in the `Dockerfile`, and a cautious scan for explicit secrets, with a clear report and exit code; judgement-based items remain for documented human review.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المشروع الختامي شريحة عمودية كاملة أولًا ثم توسع: معمارية طبقية بحدود قابلة للفحص وجذر تركيب واحد يحقن المحولات الحقيقية أو محولات الاختبار دون تغيير الأعمال.",
      "كل طلب يمر بطبقات متناسقة: تحديد معدل، جلسة، `CSRF`، تحقق مدخلات، ملكية، معاملة عند الحاجة، إبطال كاش معزول بالمستخدم، ومهمة خلفية للعمل البطيء.",
      "الأخطاء بغلاف مهيكل ثابت ورموز مستقرة و`requestId` يربط الرد بالسجلّات، وفشل الملكية يطابق غياب المورد حتى لا يتسرب وجوده.",
      "القبول بأدلة قابلة للقياس: 10 اختبارات فأكثر بأمر واحد تشمل مسارات أمنية وتراجعًا وإبطالًا، صورة غير جذرية، فحصا صحة صحيحان، إيقاف رشيق مختبر، وأداء موثق الأداة والبيئة.",
      "التوسعات بعد الأساس مرتبة بالأثر ومشروطة باختباراتها وأدلة قياسها؛ ميزة بلا تحقق عبء تشغيلي لا إنجاز هندسي.",
    ],
    takeawaysEn: [
      "The capstone is one complete vertical slice first, then expansion: layered architecture with reviewable boundaries and a single composition root injecting real or test adapters without changing business code.",
      "Every request passes coherent layers: rate limiting, session, `CSRF`, input validation, ownership, transaction when needed, user-scoped cache invalidation, and a background job for slow work.",
      "Errors use a fixed structured envelope with stable codes and a `requestId` tying responses to logs, and ownership failure matches absence so existence never leaks.",
      "Acceptance rests on measurable evidence: 10+ tests with one command covering security paths, rollback, and invalidation; a non-root image; correct probes; tested graceful shutdown; performance with tool and environment documented.",
      "Extensions come after the foundation, ranked by impact and conditioned on their tests and measurement evidence; an unverified feature is operational burden, not engineering achievement.",
    ],
    glossary: [
      {
        term: "Layered Architecture (Routes/Services/Repositories)",
        definition: {
          ar: "فصل صارم للمسؤوليات: توجيه رقيق يتعامل مع `HTTP`، خدمات تحمل قواعد الأعمال دون كائنات طلب، ومستودعات وحدها تتكلم مع قاعدة البيانات.",
          en: "Strict separation of responsibilities: thin routing handling HTTP, services carrying business rules without request objects, and repositories alone speaking to the database.",
        },
      },
      {
        term: "Composition Root (Dependency Injection)",
        definition: {
          ar: "مكان واحد عند إقلاع التطبيق تُنشأ فيه الاعتماديات الحقيقية وتُحقن في المكوّنات، فيمكن استبدالها بمحولات اختبار دون تغيير شيفرة الأعمال.",
          en: "The single place at startup where real dependencies are created and injected into components, so test adapters can replace them without changing business code.",
        },
      },
      {
        term: "Acceptance Criteria (Measurable)",
        definition: {
          ar: "شروط نجاح معلنة قبل التقييم بأرقام وعتبات وأدلة قابلة لإعادة التحقق، مثل عدد اختبارات ناجحة وحد زمن استجابة موثق القياس.",
          en: "Success conditions declared before grading as numbers, thresholds, and re-checkable evidence, such as a passing-test count and a documented latency bound.",
        },
      },
      {
        term: "Structured Error Envelope",
        definition: {
          ar: "شكل ثابت لكل ردود الخطأ يحمل رمزًا مستقرًا ورسالة آمنة ومعرّف طلب يربط الرد بالسجلّات الداخلية دون تسريب تفاصيل تنفيذية.",
          en: "A fixed shape for every error response carrying a stable code, a safe message, and a request ID tying the response to internal logs without leaking implementation details.",
        },
      },
      {
        term: "Vertical Slice",
        definition: {
          ar: "شريحة وظيفية ضيقة لكن مكتملة عبر كل الطبقات من الواجهة إلى قاعدة البيانات مع اختباراتها، تثبت المعمارية مبكرًا قبل التوسع الأفقي في الميزات.",
          en: "A narrow but complete functional slice through every layer from interface to database with its tests, proving the architecture early before expanding features horizontally.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// capstone-backend-skeleton.mjs (Node.js 22 LTS ESM)
// Compact wiring skeleton for the capstone. Storage, cache, sessions, and
// the job queue use in-memory adapters, clearly labelled below; in the real
// submission each adapter is swapped for PostgreSQL / Redis behind the same
// interface, and no route or service code changes.
import { createServer } from "node:http";
import { randomBytes, randomUUID, timingSafeEqual } from "node:crypto";

// ---------- config: twelve-factor, from the environment only ----------
const config = {
  port: Number(process.env.PORT ?? 0), // 0 = ephemeral port for the demo
  nodeEnv: process.env.NODE_ENV ?? "development",
  sessionSecret: process.env.SESSION_SECRET ?? "dev-only-secret-change-me",
};

// ---------- structured logging + structured errors ----------
const log = (level, event, fields = {}) =>
  console.log(JSON.stringify({ ts: new Date().toISOString(), level, event, ...fields }));

class AppError extends Error {
  constructor(status, code, message) {
    super(message);
    this.status = status;
    this.code = code;
  }
}

// ---------- repository layer (in-memory adapter; PostgreSQL in prod) ----------
class NotesRepository {
  #rows = new Map();
  async insert(note) { this.#rows.set(note.id, note); return note; }
  async listByOwner(ownerId) {
    return [...this.#rows.values()].filter((n) => n.ownerId === ownerId);
  }
}

// ---------- cache adapter (in-memory Map with TTL; Redis in prod) ----------
class TtlCache {
  #entries = new Map();
  get(key) {
    const hit = this.#entries.get(key);
    return !hit || Date.now() > hit.expiresAt ? null : hit.value;
  }
  set(key, value, ttlMs) { this.#entries.set(key, { value, expiresAt: Date.now() + ttlMs }); }
  delete(key) { this.#entries.delete(key); }
}

// ---------- background job queue (in-process; Redis-backed in prod) ----------
class JobQueue {
  #jobs = [];
  #running = false;
  enqueue(type, payload) { this.#jobs.push({ id: randomUUID(), type, payload }); void this.#drain(); }
  async #drain() {
    if (this.#running) return;
    this.#running = true;
    while (this.#jobs.length > 0) {
      const job = this.#jobs.shift();
      log("info", "job_processed", { jobId: job.id, type: job.type });
    }
    this.#running = false;
  }
}

// ---------- service layer: business rules, no HTTP objects ----------
class NotesService {
  constructor(repo, cache, queue) { this.repo = repo; this.cache = cache; this.queue = queue; }
  async createNote(ownerId, { title, body }) {
    if (typeof title !== "string" || title.trim().length < 3 || title.length > 120) {
      throw new AppError(422, "VALIDATION_ERROR", "title must be 3-120 characters");
    }
    if (typeof body !== "string" || body.length > 5000) {
      throw new AppError(422, "VALIDATION_ERROR", "body must be a string up to 5000 chars");
    }
    const note = { id: randomUUID(), ownerId, title: title.trim(), body };
    await this.repo.insert(note); // transactional insert+audit in prod
    this.cache.delete(\`notes:\${ownerId}\`); // invalidate on write
    this.queue.enqueue("note.created", { noteId: note.id, ownerId });
    return note;
  }
  async listNotes(ownerId) {
    const cached = this.cache.get(\`notes:\${ownerId}\`); // user-scoped key
    if (cached) return { notes: cached, cache: "hit" };
    const notes = await this.repo.listByOwner(ownerId);
    this.cache.set(\`notes:\${ownerId}\`, notes, 30_000); // explicit TTL
    return { notes, cache: "miss" };
  }
}

// ---------- sessions + CSRF (in-memory store; Redis/DB in prod) ----------
const sessions = new Map(); // sessionId -> { userId, csrfToken }
function createSession(userId) {
  const sessionId = randomBytes(32).toString("hex");
  const csrfToken = randomBytes(32).toString("hex");
  sessions.set(sessionId, { userId, csrfToken });
  return { sessionId, csrfToken };
}
function requireSession(req) {
  const cookies = Object.fromEntries(
    (req.headers.cookie ?? "").split(";").map((p) => p.trim().split("=")).filter((p) => p[0]),
  );
  const session = sessions.get(cookies.sid ?? "");
  if (!session) throw new AppError(401, "UNAUTHENTICATED", "login required");
  return session;
}
function requireCsrf(req, session) {
  const sent = Buffer.from(req.headers["x-csrf-token"] ?? "");
  const expected = Buffer.from(session.csrfToken);
  if (sent.length !== expected.length || !timingSafeEqual(sent, expected)) {
    throw new AppError(403, "CSRF_REJECTED", "missing or invalid CSRF token");
  }
}

// ---------- rate limiting (fixed window per IP; Redis Lua in prod) ----------
const rateBuckets = new Map();
function rateLimit(req, limit = 100, windowMs = 60_000) {
  const key = req.socket.remoteAddress ?? "unknown";
  const now = Date.now();
  const bucket = rateBuckets.get(key);
  if (!bucket || now > bucket.resetAt) {
    rateBuckets.set(key, { count: 1, resetAt: now + windowMs });
    return;
  }
  bucket.count += 1;
  if (bucket.count > limit) throw new AppError(429, "RATE_LIMITED", "too many requests");
}

// ---------- HTTP layer: routing, JSON envelope, error mapping ----------
const service = new NotesService(new NotesRepository(), new TtlCache(), new JobQueue());
let ready = true;
function sendJson(res, status, payload, headers = {}) {
  res.writeHead(status, { "content-type": "application/json", ...headers });
  res.end(JSON.stringify(payload));
}
async function readJsonBody(req) {
  const chunks = [];
  let size = 0;
  for await (const chunk of req) {
    size += chunk.length;
    if (size > 16_384) throw new AppError(413, "PAYLOAD_TOO_LARGE", "body over 16 KiB");
    chunks.push(chunk);
  }
  try { return JSON.parse(Buffer.concat(chunks).toString("utf8") || "{}"); }
  catch { throw new AppError(400, "INVALID_JSON", "request body is not valid JSON"); }
}

const server = createServer(async (req, res) => {
  const requestId = randomUUID();
  try {
    rateLimit(req);
    const url = new URL(req.url, "http://localhost");
    if (req.method === "GET" && url.pathname === "/health/live") {
      return sendJson(res, 200, { status: "alive" });
    }
    if (req.method === "GET" && url.pathname === "/health/ready") {
      return sendJson(res, ready ? 200 : 503, { status: ready ? "ready" : "draining" });
    }
    if (req.method === "POST" && url.pathname === "/api/login") {
      const { userId } = await readJsonBody(req); // demo login; verify password hash in prod
      if (typeof userId !== "string" || !userId) {
        throw new AppError(422, "VALIDATION_ERROR", "userId is required");
      }
      const { sessionId, csrfToken } = createSession(userId);
      return sendJson(res, 200, { csrfToken }, {
        "set-cookie": \`sid=\${sessionId}; HttpOnly; SameSite=Lax; Path=/\`,
      });
    }
    if (req.method === "POST" && url.pathname === "/api/notes") {
      const session = requireSession(req);
      requireCsrf(req, session); // state-changing request: CSRF token mandatory
      const note = await service.createNote(session.userId, await readJsonBody(req));
      return sendJson(res, 201, { data: note });
    }
    if (req.method === "GET" && url.pathname === "/api/notes") {
      const session = requireSession(req);
      const { notes, cache } = await service.listNotes(session.userId);
      return sendJson(res, 200, { data: notes }, { "x-cache": cache });
    }
    throw new AppError(404, "NOT_FOUND", "route not found");
  } catch (err) {
    const status = err instanceof AppError ? err.status : 500;
    const code = err instanceof AppError ? err.code : "INTERNAL_ERROR";
    log(status >= 500 ? "error" : "warn", "request_failed", { requestId, status, code });
    sendJson(res, status, { error: { code, message: err.message, requestId } });
  }
});

// ---------- graceful shutdown (wired to SIGTERM/SIGINT in prod) ----------
async function shutdown(signal) {
  ready = false;
  log("info", "shutdown_started", { signal });
  const drained = new Promise((resolve) => server.close(resolve));
  server.closeIdleConnections();
  const sweeper = setInterval(() => server.closeIdleConnections(), 100);
  sweeper.unref();
  await drained;
  clearInterval(sweeper);
  log("info", "shutdown_complete");
}
process.on("SIGTERM", () => void shutdown("SIGTERM"));
process.on("SIGINT", () => void shutdown("SIGINT"));

// ---------- self-check: exercise the wiring end to end ----------
await new Promise((resolve) => server.listen(config.port, "127.0.0.1", resolve));
const base = \`http://127.0.0.1:\${server.address().port}\`;
log("info", "listening", { port: server.address().port, nodeEnv: config.nodeEnv });

const login = await fetch(\`\${base}/api/login\`, {
  method: "POST",
  headers: { "content-type": "application/json" },
  body: JSON.stringify({ userId: "student-1" }),
});
const cookie = login.headers.get("set-cookie").split(";")[0];
const { csrfToken } = await login.json();
console.log("login status:", login.status);

const rejected = await fetch(\`\${base}/api/notes\`, {
  method: "POST",
  headers: { "content-type": "application/json", cookie },
  body: JSON.stringify({ title: "No CSRF token", body: "..." }),
});
console.log("create without CSRF token ->", rejected.status, (await rejected.json()).error.code);

const created = await fetch(\`\${base}/api/notes\`, {
  method: "POST",
  headers: { "content-type": "application/json", cookie, "x-csrf-token": csrfToken },
  body: JSON.stringify({ title: "Worker threads", body: "CPU-bound work off the main thread." }),
});
console.log("create with CSRF token ->", created.status);

for (let i = 1; i <= 2; i += 1) {
  const list = await fetch(\`\${base}/api/notes\`, { headers: { cookie } });
  console.log(\`list #\${i} ->\`, list.status, "x-cache:", list.headers.get("x-cache"),
    "notes:", (await list.json()).data.length);
}
console.log("readiness:", (await fetch(\`\${base}/health/ready\`)).status);
await shutdown("SIGTERM (simulated)");`,
    quiz: [
      {
        questionAr:
          "مراجع وجد استعلام `SQL` داخل معالج مسار، وقاعدة ملكية داخل مستودع، وخدمة تستدعي `res.status()`. ما الحكم المعماري والإصلاح؟",
        questionEn:
          "A reviewer finds `SQL` inside a route handler, an ownership rule inside a repository, and a service calling `res.status()`. What is the architectural verdict and fix?",
        optionsAr: [
          "لا مشكلة ما دامت الاختبارات تنجح؛ الطبقات مجرد تسمية ملفات.",
          "المشكلة في التسميات فقط؛ أعد تسمية الملفات لتبدو طبقية.",
          "انقل `SQL` إلى الخدمة وقاعدة الملكية إلى الموجّه ليقترب كل منهما من الطلب.",
          "الحدود الطبقية منكسرة في المواضع الثلاثة: `SQL` للمستودع وحده، الملكية للخدمة، ورسم أكواد الحالة للموجّه وحده؛ أعد كل مسؤولية لطبقتها حتى تُختبر الأعمال بلا `HTTP` وتُستبدل المحولات بحرية.",
        ],
        optionsEn: [
          "No problem as long as tests pass; layers are just file naming.",
          "Only the names are wrong; rename files to look layered.",
          "Move `SQL` into the service and the ownership rule into the route so both sit closer to the request.",
          "Layer boundaries are broken in all three places: `SQL` belongs to repositories alone, ownership to services, and status-code mapping to routes alone; return each responsibility to its layer so business logic tests without HTTP and adapters stay replaceable.",
        ],
        answer: 3,
        explanationAr:
          "قيمة المعمارية الطبقية في حدودها القابلة للفحص: كل تسرب مسؤولية يكسر قابلية الاختبار والاستبدال التي بُني المشروع عليها، والإصلاح إعادة كل قرار لطبقته لا إعادة تسمية.",
        explanationEn:
          "Layered architecture earns its value through reviewable boundaries: each leaked responsibility breaks the testability and replaceability the project is built on, and the fix is returning each decision to its layer, not renaming.",
      },
      {
        questionAr:
          "تسليم يعمل يدويًا بإتقان لكن اختباراته ثلاثة للمسار السعيد فقط، وصورته تعمل بجذر، ولا دليل على إيقاف رشيق. وفق معايير قبول هذا الدرس ما القرار؟",
        questionEn:
          "A submission works flawlessly by hand but has only three happy-path tests, runs its image as root, and offers no graceful-shutdown evidence. Under this lesson's acceptance criteria, what is the decision?",
        optionsAr: [
          "قبول كامل؛ العمل اليدوي الناجح أقوى دليل.",
          "قبول مشروط بزيادة الميزات قبل أي إصلاح تشغيلي.",
          "عدم استيفاء القبول بعد: الحد الأدنى 10 اختبارات تشمل مسارات أمنية وتراجعًا وإبطالًا، وصورة غير جذرية، وإيقاف رشيق مختبر؛ تُستكمل الأدلة أولًا ثم يُعاد التقييم.",
          "رفض نهائي دون فرصة استكمال مهما كانت جودة الشيفرة.",
        ],
        optionsEn: [
          "Full acceptance; successful manual use is the strongest evidence.",
          "Conditional acceptance pending more features before any operational fixes.",
          "Acceptance not yet met: the minimum is 10 tests covering security paths, rollback, and invalidation, a non-root image, and tested graceful shutdown; complete the evidence first, then re-grade.",
          "Final rejection with no chance to complete, regardless of code quality.",
        ],
        answer: 2,
        explanationAr:
          "معايير القبول قابلة للقياس ومعلنة سلفًا تحديدًا لمنع الانطباع اليدوي من تجاوز الأدلة؛ النقص هنا في بنود ملزمة محددة يمكن استكمالها وإعادة التحقق منها آليًا.",
        explanationEn:
          "Measurable, pre-declared acceptance criteria exist precisely so manual impressions cannot override evidence; the gaps here are specific binding items that can be completed and re-verified automatically.",
      },
      {
        questionAr:
          "بعد إنشاء مورد بنجاح ظهرت قائمة المستخدم القديمة من الكاش، وظهرت مرة قائمة مستخدم آخر. أي خطأين وقعا وكيف يمنعهما التصميم؟",
        questionEn:
          "After successfully creating a resource, the user's stale list came from cache, and once another user's list appeared. Which two errors occurred and how does the design prevent them?",
        optionsAr: [
          "غياب إبطال مفتاح القائمة عند الكتابة، ومفتاح كاش غير معزول بالمستخدم؛ الإصلاح إبطال `notes:{userId}:list` بعد كل كتابة وعزل كل مفتاح خاص بمعرّف صاحبه مع `TTL` صريح.",
          "`TTL` قصير أكثر من اللازم؛ إطالته تحل المشكلتين.",
          "الكاش نفسه فكرة خاطئة؛ احذفه واقرأ من قاعدة البيانات دائمًا.",
          "المتصفح خزّن الرد؛ أضف ترويسة منع تخزين وينتهي الأمر.",
        ],
        optionsEn: [
          "Missing list-key invalidation on write, and a cache key not scoped by user; fix by invalidating `notes:{userId}:list` after every write and scoping every private key by its owner with an explicit `TTL`.",
          "The `TTL` is too short; lengthening it fixes both problems.",
          "Caching itself is a mistake; delete it and always read the database.",
          "The browser cached the response; add a no-store header and it is solved.",
        ],
        answer: 0,
        explanationAr:
          "القائمة القديمة تعني كتابة بلا إبطال، وقائمة الغير تعني مفتاحًا مشتركًا بلا عزل؛ وهما خطآ الكاش الكلاسيكيان اللذان يختبرهما القبول صراحةً، وعلاجهما هيكلي في تصميم المفتاح ومسار الكتابة.",
        explanationEn:
          "A stale list means a write without invalidation, and another user's list means an unscoped shared key—the two classic cache errors acceptance explicitly tests, fixed structurally in key design and the write path.",
      },
      {
        questionAr:
          "أثناء نشر جديد قطعت النسخ القديمة طلبات جارية، وتبين أن الجاهزية بقيت `200` حتى لحظة القتل. ما الحلقة المفقودة في سلسلة النشر بلا توقف؟",
        questionEn:
          "During a deploy, old replicas severed in-flight requests, and readiness stayed `200` until the kill moment. Which link in the zero-downtime chain is missing?",
        optionsAr: [
          "زيادة عدد النسخ الجديدة قبل النشر.",
          "عند `SIGTERM` يجب قلب الجاهزية إلى `503` أولًا ليخرج موازِن الأحمال النسخة من التوزيع، ثم `server.close()` وتصريف الجاري وإغلاق التجمّعات ضمن مهلة قسرية؛ بقاء الجاهزية `200` جلب طلبات جديدة إلى نسخة تموت.",
          "إطالة مهلة فحص الحيوية حتى لا تُقتل النسخ.",
          "تعطيل فحوص الجاهزية أثناء النشر حتى لا تتقلب.",
        ],
        optionsEn: [
          "Increasing the number of new replicas before deploying.",
          "On `SIGTERM`, readiness must flip to `503` first so the load balancer removes the replica from rotation, then `server.close()`, drain in-flight work, and close pools within a forced deadline; readiness staying `200` attracted new requests to a dying replica.",
          "Lengthening the liveness probe timeout so replicas are not killed.",
          "Disabling readiness probes during deploys so they cannot flap.",
        ],
        answer: 1,
        explanationAr:
          "النشر بلا توقف سلسلة مرتبة تبدأ بإخراج النسخة من الحركة عبر الجاهزية قبل أي إغلاق؛ تخطي هذه الحلقة يجعل موازِن الأحمال يرسل طلبات جديدة إلى عملية على وشك الموت فتُقطع حتمًا.",
        explanationEn:
          "Zero-downtime deployment is an ordered chain beginning with removing the replica from traffic via readiness before any closing; skipping that link makes the load balancer send new requests to a process about to die, severing them inevitably.",
      },
    ],
  },
];
