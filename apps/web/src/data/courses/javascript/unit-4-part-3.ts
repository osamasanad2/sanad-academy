import type { CourseLesson } from "@/data/course-types";

export const jsUnit4Part3: CourseLesson[] = [
  {
    slug: "performance-memory-patterns",
    titleAr:
      "الأداء وإدارة الذاكرة (`GC` و`debounce` و`throttle` والتعقيد الخوارزمي وWeb Workers)",
    titleEn:
      "Performance & memory patterns (GC, `debounce` vs `throttle`, Big-O, and Web Workers)",
    summaryAr:
      "فهم كيف يجمع محرك JavaScript المهملات (Reachability / Mark-and-Sweep)، رصد أشهر تسريبات الذاكرة، تنفيذ `debounce` و`throttle` بدقة، قراءة التعقيد الزمني (`O(1)` مقابل `O(n²)` ) في الشيفرة اليومية، ومتى ننقل العمل الثقيل إلى Web Workers حتى لا يتجمّد الخيط الرئيسي.",
    summaryEn:
      "Understand JavaScript garbage collection (reachability / mark-and-sweep), diagnose common memory leaks, implement `debounce` and `throttle` cleanly, reason about algorithmic complexity (`O(1)` vs `O(n²)`) in everyday JS, and offload CPU-heavy work to Web Workers without freezing the main thread.",
    duration: "65 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Memory_management",
    prerequisitesAr: [
      "إتقان الإغلاقات (closures) والمصفوفات و`Map`/`Set`.",
      "فهم حلقة الأحداث (Event Loop) والأحداث في المتصفح.",
    ],
    prerequisitesEn: [
      "Comfort with closures, arrays, and `Map`/`Set`.",
      "Understanding of the event loop and browser events.",
    ],
    objectivesAr: [
      "شرح مبدأ القابلية للوصول (reachability) في جامع المهملات وتحديد أربعة أسباب شائعة لتسريب الذاكرة.",
      "التمييز بين `debounce` و`throttle` وتنفيذ كل منهما مع اختيار الحالة الأنسب للاستخدام.",
      "تحويل عملية بحث أو تقاطع من `O(n²)` إلى `O(n)` باستخدام `Set` أو `Map`.",
      "تحديد متى يحتاج الحساب الثقيل إلى `Web Worker` لحماية سلاسة الواجهة واستجابتها (INP).",
    ],
    objectivesEn: [
      "Explain reachability in mark-and-sweep GC and identify four common JS memory leak sources.",
      "Distinguish `debounce` from `throttle` and implement both for appropriate event patterns.",
      "Refactor an `O(n²)` lookup or intersection into `O(n)` using `Set` or `Map`.",
      "Know when to move CPU-bound computation off the main thread into a Web Worker.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "جمع المهملات (Garbage Collection) وأشهر تسريبات الذاكرة",
          en: "Garbage collection fundamentals and common memory leaks",
        },
        paragraphs: {
          ar: [
            "يعتمد جامع المهملات في المحركات الحديثة (مثل V8 وSpiderMonkey) على خوارزمية **Mark-and-Sweep** القائمة على **القابلية للوصول (reachability)**: يبدأ المحرك من الجذور (المتغيرات العامة، إطارات المكدّس النشطة، والمستمعين المسجّلين)، ويعلّم كل كائن يمكن الوصول إليه عبر سلسلة مراجع، ثم يحرّر كل كائن لم يعد قابلًا للوصول.",
            "رغم أن GC تلقائي، يقع **تسرّب الذاكرة (memory leak)** عندما تُبقي شيفرتك مرجعًا حيًا لكائن لم تعد تحتاجه. أبرز أربعة أسباب في تطبيقات الويب هي: (1) **مستمعو الأحداث والمؤقّتات (`setInterval`)** غير المُزالة، (2) **عناصر DOM المفصولة (`detached DOM`)** المخزّنة في مصفوفة أو إغلاق، (3) **مخابئ الكاش غير المحدودة (`unbounded Map/cache`)** التي تنمو بلا إخلاء، و(4) **المتغيرات العامة العرضية**.",
          ],
          en: [
            "Modern JS engines rely on **mark-and-sweep** garbage collection driven by **reachability**: starting from roots (globals, active call-stack frames, registered event listeners), the engine traces every reachable reference and reclaims everything else.",
            "Memory leaks still happen whenever your code accidentally keeps a live reference to objects it no longer needs. The four most common web-app culprits are: (1) forgotten **timers / event listeners**, (2) **detached DOM nodes** retained in JS arrays or closures, (3) **unbounded caches** that grow forever without eviction, and (4) accidental globals.",
          ],
        },
      },
      {
        title: {
          ar: "`debounce` مقابل `throttle` والفرق العملي بينهما",
          en: "`debounce` vs. `throttle`: controlling high-frequency events",
        },
        paragraphs: {
          ar: [
            "أحداث مثل `input` أثناء الكتابة، أو `scroll`، أو `resize` قد تنطلق عشرات المرات في الثانية. إذا استدعيت بحثًا شبكيًا أو حسابًا ثقيلًا في كل نبضة، سترهق الخادم وتجمّد المتصفح.",
            "تنتظر **`debounce`** حتى **يتوقف** تدفّق الأحداث لمدة `wait` ملي ثانية ثم تنفّذ الدالة **مرة واحدة** (مثالية لمربع البحث التلقائي والتحقق بعد توقّف الكتابة). أما **`throttle`** فتسمح بالتنفيذ **على الأكثر مرة واحدة كل `interval` ملي ثانية** أثناء استمرار التدفّق (مثالية لمراقبة التمرير المستمر أو تحريك الفأرة).",
          ],
          en: [
            "High-frequency events like `input`, `scroll`, and `resize` can fire dozens of times per second. Firing network requests or heavy calculations on every tick wastes bandwidth and stalls rendering.",
            "**`debounce`** waits until events **stop** arriving for `wait` ms before running once (ideal for search-as-you-type). **`throttle`** executes **at most once every `interval` ms** while events continue (ideal for live scroll indicators or pointer dragging).",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: "function debounce(fn, wait = 250) {\n  let timerId = null;\n  const debounced = (...args) => {\n    clearTimeout(timerId);\n    timerId = setTimeout(() => fn(...args), wait);\n  };\n  debounced.cancel = () => clearTimeout(timerId);\n  return debounced;\n}\n\nfunction throttle(fn, interval = 200) {\n  let lastRun = 0;\n  return (...args) => {\n    const now = Date.now();\n    if (now - lastRun >= interval) {\n      lastRun = now;\n      fn(...args);\n    }\n  };\n}\n\n// تحويل بحث من O(n²) إلى O(n) باستخدام Set\nfunction findCommon(listA, listB) {\n  const lookup = new Set(listB); // O(n) بناء لمرة واحدة\n  return listA.filter((item) => lookup.has(item)); // O(1) لكل عنصر\n}\nconsole.log(findCommon([1, 2, 3], [2, 3, 4]));\nconst log = throttle((x) => console.log(\"throttled\", x), 200);\nlog(1); log(2);\nconst debounced = debounce((x) => console.log(\"debounced\", x), 10);\ndebounced(1); debounced(2);\nawait new Promise((r) => setTimeout(r, 30));",
          expectedOutput: "[ 2, 3 ]\nthrottled 1\ndebounced 2",
          explanation: {
            ar: "لاحظ إضافة `debounced.cancel()` لإلغاء المؤقّت عند إغلاق المكوّن، واستخدام `Set` لتحويل التقاطع من `O(n²)` إلى `O(n)`.",
            en: "Notice `debounced.cancel()` for clean teardown, and using `Set` to reduce array intersection from `O(n²)` to `O(n)`.",
          },
        },
        table: {
          title: {
            ar: "مقارنة سريعة: `debounce` مقابل `throttle` مقابل `Web Worker`",
            en: "Quick comparison: `debounce`, `throttle`, and Web Workers",
          },
          headers: {
            ar: ["التقنية", "متى تعمل؟", "أفضل مثال استخدام"],
            en: ["Technique", "When it fires", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "`debounce`",
                "بعد هدوء الأحداث لمدة `wait`",
                "حقل البحث التلقائي، حفظ المسودة تلقائيًا",
              ],
              cellsEn: [
                "`debounce`",
                "After events pause for `wait` ms",
                "Autocomplete search, autosave drafts",
              ],
            },
            {
              cellsAr: [
                "`throttle`",
                "مرة واحدة على الأكثر كل `interval`",
                "تتبع موضع التمرير، أزرار السحب السريع",
              ],
              cellsEn: [
                "`throttle`",
                "At most once per `interval` ms",
                "Scroll progress bars, resize/pointer sampling",
              ],
            },
            {
              cellsAr: [
                "`Web Worker`",
                "في خيط منفصل خارج الخيط الرئيسي",
                "تحليل ملفات ضخمة، ضغط، بحث/فرز ثقيل، معالجة صور",
              ],
              cellsEn: [
                "`Web Worker`",
                "On a dedicated background thread",
                "Large CSV/JSON parsing, compression, heavy compute",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حماية الخيط الرئيسي (`Web Workers`)",
          en: "Protecting the main thread with Web Workers",
        },
        paragraphs: {
          ar: [
            "إذا استغرقت مهمة حسابية متزامنة أكثر من `50ms` على الخيط الرئيسي، فإنها تُعد **Long Task** تمنع المتصفح من رسم الإطار أو الاستجابة لنقرة المستخدم (ما يضر بمؤشر **INP — Interaction to Next Paint**).",
            "تتيح **`Web Workers`** تشغيل شيفرة JavaScript في خيط منفصل يتواصل مع الواجهة عبر رسائل (`postMessage` / `onmessage`) دون وصول مباشر إلى DOM، فيظل التفاعل سلسًا أثناء الحسابات الثقيلة.",
          ],
          en: [
            "Any synchronous JS task exceeding `50ms` on the main thread becomes a **Long Task**, delaying frame paints and user clicks (hurting **INP — Interaction to Next Paint**).",
            "**Web Workers** run JS on a separate background thread communicating via `postMessage` / `onmessage` without direct DOM access, keeping the UI responsive during heavy computation.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "البحث داخل حلقة باستخدام `array.includes()` على بيانات كبيرة",
          en: "Calling `array.includes()` inside a loop over large datasets",
        },
        body: {
          ar: "التكرار على `n` عنصر واستدعاء `includes()` (وهي `O(n)`) داخل كل تكرار ينتج تعقيدًا `O(n²)`؛ فعشرة آلاف عنصر تعني 100 مليون مقارنة! حوّل القائمة المرجعية إلى `Set` مرّة واحدة.",
          en: "Nesting `includes()` (`O(n)`) inside a loop yields `O(n²)`; 10,000 items become 100 million comparisons! Convert the lookup array into a `Set` once.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: إزالة التكرار وقياس تحسّن الأداء",
          en: "Hands-on exercise: refactor `O(n²)` deduplication to `O(n)`",
        },
        prompt: {
          ar: "حوّل دالة تزيل العناصر المكررة باستخدام `filter` + `indexOf` (`O(n²)`) إلى نسخة `O(n)` تحافظ على ترتيب الظهور الأول.",
          en: "Refactor a `filter` + `indexOf` deduplication helper (`O(n²)`) into an `O(n)` version that preserves first-seen order.",
        },
        hint: {
          ar: "استخدم `new Set()` داخل `filter` أو مباشرة عبر `Array.from(new Set(items))`.",
          en: "Use `Array.from(new Set(items))` since `Set` preserves insertion order in JavaScript.",
        },
        solution: {
          language: "JavaScript",
          code: `const unique = (items) => Array.from(new Set(items));
console.log(unique([3, 1, 3, 2, 1, 4])); // [3, 1, 2, 4]`,
          explanation: {
            ar: "تحافظ `Set` على ترتيب الإدراج في مواصفة ECMA-262 وتُنجز إزالة التكرار في زمن خطي `O(n)`.",
            en: "`Set` guarantees insertion order per ECMA-262 and deduplicates in `O(n)` time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحرّر جامع المهملات الكائنات غير القابلة للوصول فقط — أزل المستمعين والمؤقّتات وقنّن الكاش.",
      "اختر `debounce` عند انتظار توقّف المستخدم، و`throttle` لتنظيم التدفق المستمر.",
      "تحويل البحث الداخلي إلى `Set`/`Map` يحسّن الأداء من `O(n²)` إلى `O(n)` فورًا.",
      "انقل الحسابات الثقيلة (> 50ms) إلى `Web Worker` للحفاظ على سلاسة الواجهة.",
    ],
    takeawaysEn: [
      "GC only reclaims unreachable objects—clean up listeners, timers, and unbounded caches.",
      "Use `debounce` to wait for pauses and `throttle` to rate-limit continuous streams.",
      "Replacing nested `includes()` with `Set`/`Map` upgrades `O(n²)` logic to `O(n)`.",
      "Offload CPU-heavy work (> 50ms) to a Web Worker to keep the UI responsive.",
    ],
    glossary: [
      {
        term: "Reachability",
        definition: {
          ar: "معيار جامع المهملات لتحديد بقاء الكائن في الذاكرة عبر إمكانية الوصول إليه من الجذور النشطة.",
          en: "The GC criterion keeping an object alive if it can still be traced from active roots.",
        },
      },
      {
        term: "INP (Interaction to Next Paint)",
        definition: {
          ar: "مقياس أداء ويب يقيس سرعة استجابة الصفحة لتفاعل المستخدم حتى رسم الإطار التالي.",
          en: "A Core Web Vital measuring responsiveness from user interaction to the next painted frame.",
        },
      },
    ],
    code: `function findCommonSlow(a, b) {
  return a.filter((x) => b.includes(x)); // O(n^2)
}

function findCommonFast(a, b) {
  const setB = new Set(b);
  return a.filter((x) => setB.has(x)); // O(n)
}

const a = Array.from({ length: 4000 }, (_, i) => i * 2);
const b = Array.from({ length: 4000 }, (_, i) => i * 3);

const t0 = performance.now();
const r1 = findCommonSlow(a, b);
const t1 = performance.now();
const r2 = findCommonFast(a, b);
const t2 = performance.now();

console.assert(r1.length === r2.length, "Results must match!");
console.log("Common count:", r2.length);
console.log("Slow O(n^2) ms:", (t1 - t0).toFixed(2));
console.log("Fast O(n)   ms:", (t2 - t1).toFixed(2));

// عرض Throttle
function throttle(fn, interval) {
  let last = 0;
  return (...args) => {
    const now = performance.now();
    if (now - last >= interval) {
      last = now;
      fn(...args);
    }
  };
}

let calls = 0;
const ping = throttle(() => {
  calls += 1;
}, 1000);
for (let i = 0; i < 10; i++) ping();
console.log("Throttled calls out of 10 bursts:", calls);`,
    quiz: [
      {
        questionAr:
          "ما المبدأ الأساسي الذي يعتمد عليه جامع المهملات (Mark-and-Sweep) لتحرير الذاكرة؟",
        questionEn:
          "What core principle drives mark-and-sweep garbage collection?",
        optionsAr: [
          "حذف أقدم كائن أُنشئ أولًا",
          "القابلية للوصول (Reachability) من الجذور النشطة",
          "حذف الكائنات الأكبر من 1MB فقط",
          "تحرير كل متغير `let` فور نهاية الملف",
        ],
        optionsEn: [
          "Deleting the oldest allocated object first",
          "Reachability from active runtime roots",
          "Reclaiming only objects larger than 1MB",
          "Freeing every `let` variable at the end of a file",
        ],
        answer: 1,
        explanationAr:
          "يعلّم المحرك كل كائن يمكن الوصول إليه من الجذور ويحرّر الكائنات غير القابلة للوصول فقط.",
        explanationEn:
          "The engine marks every object reachable from roots and sweeps away unreachable ones.",
      },
      {
        questionAr:
          "أي تقنية هي الأنسب لمربع بحث يُرسل طلبًا عند توقّف المستخدم عن الكتابة؟",
        questionEn:
          "Which technique best fits a search input that should fire only after the user pauses typing?",
        optionsAr: [
          "`throttle`",
          "`requestAnimationFrame`",
          "`debounce`",
          "`Object.freeze`",
        ],
        optionsEn: [
          "`throttle`",
          "`requestAnimationFrame`",
          "`debounce`",
          "`Object.freeze`",
        ],
        answer: 2,
        explanationAr:
          "تعيد `debounce` ضبط المؤقّت مع كل حرف وتنفّذ البحث مرة واحدة فقط بعد هدوء الإدخال.",
        explanationEn:
          "`debounce` resets the timer on every keystroke and invokes the search once typing pauses.",
      },
      {
        questionAr:
          "كيف تخفّض تعقيد البحث عن العناصر المشتركة بين مصفوفتين من `O(n²)` إلى `O(n)`؟",
        questionEn:
          "How do you reduce array intersection complexity from `O(n²)` to `O(n)`?",
        optionsAr: [
          "تحويل إحدى المصفوفتين إلى `Set` واستخدام `has()`",
          "استخدام `for...in` بدل `for...of`",
          "تغليف الحلقة داخل `try/catch`",
          "استخدام `var` بدل `let`",
        ],
        optionsEn: [
          "Convert one array into a `Set` and check membership with `has()`",
          "Replace `for...of` with `for...in`",
          "Wrap the loop in `try/catch`",
          "Use `var` instead of `let`",
        ],
        answer: 0,
        explanationAr:
          "عملية `Set.prototype.has()` تعمل بزمن `O(1)` في المتوسط مقارنة بـ`O(n)` في `includes()`.",
        explanationEn:
          "`Set.prototype.has()` averages `O(1)` lookup time versus `O(n)` for `Array.prototype.includes()`.",
      },
      {
        questionAr: "لماذا لا يمكن لـ`Web Worker` تعديل شجرة DOM مباشرةً؟",
        questionEn: "Why can't a Web Worker mutate the DOM directly?",
        optionsAr: [
          "لأنه يعمل فقط داخل Node.js",
          "لأنه يدعم JSON فقط",
          "لأنه معطل في وضع strict mode",
          "لأنه يعمل في خيط منفصل لمنع سباقات التزامن على DOM ويتواصل عبر `postMessage`",
        ],
        optionsEn: [
          "Because workers only exist in Node.js",
          "Because workers only parse JSON",
          "Because strict mode disables DOM",
          "Because it runs on a separate thread to avoid DOM race conditions and communicates via `postMessage`",
        ],
        answer: 3,
        explanationAr:
          "عزل DOM في الخيط الرئيسي يمنع أخطاء التزامن ويجعل التواصل عبر الرسائل آمنًا ومُتوقَّعًا.",
        explanationEn:
          "Keeping DOM ownership on the main thread eliminates concurrent mutation races; workers communicate via message passing.",
      },
    ],
  },
  {
    slug: "js-capstone-project",
    titleAr:
      "المشروع الختامي لمسار JavaScript: مستكشف المسارات والاختبار التفاعلي",
    titleEn: "JavaScript Capstone: Resilient Course Explorer & Quiz Runner",
    summaryAr:
      "مشروع ختامي شامل يدمج جميع وحدات JavaScript الأربع في تطبيق واحد تفاعلي يعمل داخل المحرر: تحميل غير متزامن مع `Promise.allSettled` و`AbortController`، بحث فوري بـ`debounce`، بناء DOM آمن بدون `innerHTML`، تفويض الأحداث، إعلانات `aria-live`، وتصميم RTL/LTR.",
    summaryEn:
      "A comprehensive capstone uniting all four JavaScript units in one runnable browser app: resilient async loading with `Promise.allSettled` and `AbortController`, debounced live search, safe from XSS DOM rendering without `innerHTML`, event delegation, `aria-live` feedback, and RTL/LTR-friendly logical CSS.",
    duration: "120 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Promise/allSettled",
    playgroundMode: "html",
    prerequisitesAr: [
      "إتمام الوحدات الأربع لمسار JavaScript: الأساسيات، هياكل البيانات، المتصفح والأمان، والتزامن والأداء.",
    ],
    prerequisitesEn: [
      "Completion of all four JavaScript units: foundations, data structures, browser/security, and async/performance.",
    ],
    objectivesAr: [
      "تنسيق عدة طلبات غير متزامنة باستخدام `Promise.allSettled` بحيث لا يُفشل خطأ واحد بقية النتائج.",
      "دعم إلغاء العمليات المتأخرة باستخدام `AbortController` مع بحث فوري مُهدَّأ بـ`debounce`.",
      "عرض المحتوى التفاعلي بأمان تام (`createElement` + `textContent`) وإدارته عبر تفويض الأحداث.",
      "تقييم إجابات المستخدم وحساب النتيجة الفورية مع إعلانات وصول واضحة (`aria-live`).",
    ],
    objectivesEn: [
      "Coordinate parallel async requests with `Promise.allSettled` so partial failures never break the UI.",
      "Cancel stale async work using `AbortController` alongside a `debounce`-throttled search input.",
      "Render dynamic views safely (`createElement` + `textContent`) with delegated event handlers.",
      "Score interactive quiz answers and announce results accessibly via `aria-live`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف يربط المشروع الختامي كل ما تعلّمته في مسار JavaScript؟",
          en: "How the capstone integrates all four JavaScript units",
        },
        paragraphs: {
          ar: [
            "يمثّل **مستكشف المسارات والاختبار التفاعلي** تطبيق واجهة أمامية واقعي مصغّر: عند التحميل، يطلب بيانات ثلاثة مسارات بالتوازي (محاكاة `fetch` غير متزامنة محلية لا تعتمد على الإنترنت) باستخدام **`Promise.allSettled`**. حتى لو فشل أحد المصادر، تظهر المسارات الناجحة فورًا مع شارة واضحة للمصدر الذي فشل وإمكانية إعادة المحاولة.",
            "كذلك يتضمن التطبيق: **بحثًا فوريًا بـ`debounce`**، **بناء DOM آمنًا 100% بـ`createElement` و`textContent`**، **تفويض أحداث** لاختيار المسار أو الإجابة عن سؤال التقييم السريع، و**تحديثًا فوريًا لـ`aria-live`** ليسمع مستخدمو قارئات الشاشة حالة التحميل والنتيجة.",
          ],
          en: [
            "The **Resilient Course Explorer & Quiz Runner** mirrors a real-world frontend architecture: on load, it queries three course sources in parallel (local mocked async fetches—zero external network calls) via **`Promise.allSettled`**. Even if one source fails, successful courses render immediately alongside a retryable notice for the failed source.",
            "It combines **debounced live search**, **100% safe from XSS DOM rendering** (`createElement` + `textContent`), **event delegation**, and **`aria-live`** status announcements—serving as the ideal bridge into **React** next!",
          ],
        },
        table: {
          title: {
            ar: "خريطة تغطية الوحدات الأربع في المشروع الختامي",
            en: "Capstone coverage across all four JS units",
          },
          headers: {
            ar: ["الوحدة", "المفهوم المطبّق في التطبيق"],
            en: ["Unit", "Concept applied in the capstone"],
          },
          rows: [
            {
              cellsAr: [
                "الوحدة 1: الأساسيات",
                "الإغلاقات، الدوال النقية، `??` و`?.`، والتحقق من الأنواع",
              ],
              cellsEn: [
                "Unit 1: Foundations",
                "Closures, pure helpers, `??` / `?.`, and strict type checks",
              ],
            },
            {
              cellsAr: [
                "الوحدة 2: هياكل البيانات",
                "`Map` لتتبّع الإجابات، `filter`/`reduce`، والتفكيك",
              ],
              cellsEn: [
                "Unit 2: Data structures",
                "`Map` for quiz answers, `filter`/`reduce`, destructuring",
              ],
            },
            {
              cellsAr: [
                "الوحدة 3: المتصفح والأمان",
                "`createElement` + `textContent`، تفويض الأحداث، و`aria-live`",
              ],
              cellsEn: [
                "Unit 3: Browser & security",
                "`createElement` + `textContent`, event delegation, `aria-live`",
              ],
            },
            {
              cellsAr: [
                "الوحدة 4: التزامن والأداء",
                "`Promise.allSettled`، `async/await`، `AbortController`، و`debounce`",
              ],
              cellsEn: [
                "Unit 4: Async & performance",
                "`Promise.allSettled`, `async/await`, `AbortController`, `debounce`",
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
          ar: "استخدام `Promise.all` عندما يكون الفشل الجزئي مقبولًا",
          en: "Using `Promise.all` when partial failures should still render",
        },
        body: {
          ar: "يرفض `Promise.all` فور فشل أي وعد واحد ويُخفي نتائج البقية الناجحة. استخدم `Promise.allSettled` في لوحات المعلومات ومستكشفات البيانات لعرض ما نجح مع رسالة واضحة لما فشل.",
          en: "`Promise.all` rejects the entire batch on the first failure, discarding healthy responses. Use `Promise.allSettled` when dashboards can show partial results with retry controls.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحدي ما قبل React: استخراج حالة التطبيق في مخزن صغير (Store)",
          en: "Pre-React challenge: isolate app state in a tiny store",
        },
        prompt: {
          ar: "انقل `courses` و`query` و`answers` إلى كائن حالة واحد مع دالة `setState(patch)` تعيد تشغيل `render()` تلقائيًا. ستكتشف كيف ولدت فكرة React وRedux من هذا النمط تحديدًا!",
          en: "Consolidate `courses`, `query`, and `answers` into a single state object with a `setState(patch)` helper that triggers `render()`. You will see firsthand the exact pattern that inspired React!",
        },
        hint: {
          ar: "احرص على عدم تعديل `state` مباشرة؛ ادمجه بـ`state = { ...state, ...patch }` ثم استدعِ `render()`.",
          en: "Merge updates immutably (`state = { ...state, ...patch }`) before invoking `render()`.",
        },
      },
    ],
    takeawaysAr: [
      "أكملت الآن مسار JavaScript كاملًا (31 درسًا و124 سؤالًا) من المحرك والأنواع حتى التزامن والأمان والأداء.",
      "دمج `Promise.allSettled` و`AbortController` و`debounce` يمنحك تطبيقات مرنة وسريعة.",
      "نمط «الحالة الواحدة ← إعادة الرسم الآمن» يمهّد مباشرةً لفهم React في المسار القادم.",
    ],
    takeawaysEn: [
      "You have completed the entire JavaScript track (31 lessons, 124 explained questions) from engine internals to async, security, and performance.",
      "Combining `Promise.allSettled`, `AbortController`, and `debounce` produces resilient, snappy apps.",
      "The unidirectional `state -> safe render` loop sets you up seamlessly for React next.",
    ],
    glossary: [
      {
        term: "Promise.allSettled",
        definition: {
          ar: "مجمِّع وعود ينتظر انتهاء جميع الوعود (نجاحًا أو فشلًا) ويعيد مصفوفة بحالة وقيمة/سبب كل وعد.",
          en: "A Promise combinator that waits for every promise to settle and returns an array of `{ status, value | reason }` descriptors.",
        },
      },
    ],
    code: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 1rem; background: #f8fafc; color: #0f172a; }
  .app { max-inline-size: 40rem; margin-inline: auto; display: grid; gap: 1rem; }
  .card { background: #fff; border: 1px solid #cbd5e1; border-radius: 0.9rem; padding: 1rem; }
  .row { display: flex; gap: 0.5rem; flex-wrap: wrap; align-items: center; }
  input { flex: 1 1 14rem; padding: 0.55rem 0.75rem; border: 1px solid #94a3b8; border-radius: 0.5rem; font: inherit; }
  button { padding: 0.5rem 0.85rem; border: 1px solid #0f766e; border-radius: 0.5rem; background: #0f766e; color: #fff; font: inherit; font-weight: 600; cursor: pointer; }
  button.ghost { background: #fff; color: #0f766e; }
  .grid { display: grid; gap: 0.75rem; grid-template-columns: repeat(auto-fit, minmax(12rem, 1fr)); }
  .warn { background: #fffbeb; border: 1px solid #fcd34d; color: #92400e; padding: 0.65rem 0.85rem; border-radius: 0.6rem; font-size: 0.9rem; }
  .meta { font-size: 0.85rem; color: #475569; margin: 0; }
  .ok { color: #166534; font-weight: 600; }
  .bad { color: #b91c1c; font-weight: 600; }
</style>

<main class="app" dir="rtl">
  <section class="card">
    <h1 style="margin:0 0 0.25rem;font-size:1.25rem;">مستكشف المسارات والاختبار السريع</h1>
    <p class="meta" id="status" aria-live="polite">جارٍ التحميل...</p>
    <div class="row" style="margin-block-start:0.75rem;">
      <input id="search" type="search" placeholder="ابحث عن مسار (مثال: CSS أو React)" aria-label="بحث في المسارات" />
      <button id="reloadBtn" type="button" class="ghost">إعادة التحميل</button>
    </div>
  </section>

  <div id="warnings"></div>
  <section class="grid" id="coursesGrid" aria-label="المسارات المتاحة"></section>
  <section class="card" id="quizBox"></section>
</main>

<script>
  const MOCK_SOURCES = [
    { id: "html", title: "HTML الدلالي", level: "مبتدئ", lessons: 28, failOnce: false },
    { id: "css", title: "CSS الحديث", level: "متقدم", lessons: 31, failOnce: false },
    { id: "react", title: "React 19", level: "متوسط", lessons: 20, failOnce: true },
  ];

  const QUIZ_Q = {
    prompt: "أي أداة تنتظر انتهاء كل الوعود دون أن تُلغي النتائج الناجحة عند فشل واحد؟",
    options: ["Promise.all", "Promise.allSettled", "Promise.race"],
    answer: 1,
  };

  let failReact = true;
  let activeController = null;
  let courses = [];
  let query = "";
  let selectedOption = null;

  function debounce(fn, wait = 200) {
    let timer = null;
    return (...args) => {
      clearTimeout(timer);
      timer = setTimeout(() => fn(...args), wait);
    };
  }

  function mockFetchCourse(source, signal) {
    return new Promise((resolve, reject) => {
      const timer = setTimeout(() => {
        if (source.failOnce && failReact) {
          failReact = false;
          reject(new Error(\`تعذّر تحميل \${source.title} مؤقتًا\`));
          return;
        }
        resolve({ id: source.id, title: source.title, level: source.level, lessons: source.lessons });
      }, 180 + Math.random() * 140);

      signal.addEventListener("abort", () => {
        clearTimeout(timer);
        reject(new DOMException("Aborted", "AbortError"));
      }, { once: true });
    });
  }

  const statusEl = document.getElementById("status");
  const warningsEl = document.getElementById("warnings");
  const gridEl = document.getElementById("coursesGrid");
  const quizEl = document.getElementById("quizBox");

  function renderCourses() {
    const q = query.trim().toLowerCase();
    const filtered = q
      ? courses.filter((c) => c.title.toLowerCase().includes(q) || c.id.includes(q))
      : courses;

    const frag = document.createDocumentFragment();
    for (const c of filtered) {
      const card = document.createElement("article");
      card.className = "card";
      const h2 = document.createElement("h2");
      h2.style.cssText = "margin:0 0 0.25rem;font-size:1.05rem;";
      h2.textContent = c.title;
      const p = document.createElement("p");
      p.className = "meta";
      p.textContent = \`المستوى: \${c.level} • \${c.lessons} درسًا\`;
      card.append(h2, p);
      frag.append(card);
    }
    gridEl.replaceChildren(frag);
  }

  function renderQuiz() {
    const title = document.createElement("h2");
    title.style.cssText = "margin:0 0 0.5rem;font-size:1.05rem;";
    title.textContent = "اختبار سريع";

    const qText = document.createElement("p");
    qText.style.margin = "0 0 0.65rem";
    qText.textContent = QUIZ_Q.prompt;

    const btnRow = document.createElement("div");
    btnRow.className = "row";
    QUIZ_Q.options.forEach((label, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = selectedOption === idx ? "" : "ghost";
      btn.dataset.option = String(idx);
      btn.textContent = label;
      btnRow.append(btn);
    });

    const feedback = document.createElement("p");
    feedback.style.margin = "0.65rem 0 0";
    feedback.setAttribute("aria-live", "polite");
    if (selectedOption !== null) {
      const correct = selectedOption === QUIZ_Q.answer;
      feedback.className = correct ? "ok" : "bad";
      feedback.textContent = correct
        ? "إجابة صحيحة! Promise.allSettled تمنحك كل النتائج الناجحة والفاشلة."
        : "جرّب مرة أخرى — نريد الأداة التي لا تتوقف عند أول خطأ.";
    }

    quizEl.replaceChildren(title, qText, btnRow, feedback);
  }

  async function loadAll() {
    if (activeController) activeController.abort();
    activeController = new AbortController();
    const { signal } = activeController;

    statusEl.textContent = "جارٍ جلب المسارات بالتوازي...";
    warningsEl.replaceChildren();

    try {
      const results = await Promise.allSettled(
        MOCK_SOURCES.map((src) => mockFetchCourse(src, signal)),
      );
      if (signal.aborted) return;

      courses = [];
      const failures = [];
      for (const r of results) {
        if (r.status === "fulfilled") courses.push(r.value);
        else failures.push(r.reason?.message ?? "خطأ غير معروف");
      }

      if (failures.length) {
        const box = document.createElement("div");
        box.className = "warn";
        box.textContent = \`فشل جزئي: \${failures.join("، ")} — اضغط «إعادة التحميل» للمحاولة مجددًا.\`;
        warningsEl.replaceChildren(box);
      }

      statusEl.textContent = \`تم تحميل \${courses.length} من \${MOCK_SOURCES.length} مسارات.\`;
      renderCourses();
    } catch (err) {
      if (err.name !== "AbortError") statusEl.textContent = "تعذّر التحميل.";
    }
  }

  document.getElementById("search").addEventListener(
    "input",
    debounce((e) => {
      query = e.target.value;
      renderCourses();
    }, 180),
  );
  document.getElementById("reloadBtn").addEventListener("click", loadAll);
  quizEl.addEventListener("click", (e) => {
    const btn = e.target.closest("button[data-option]");
    if (!btn) return;
    selectedOption = Number(btn.dataset.option);
    renderQuiz();
  });

  renderQuiz();
  loadAll();
</script>`,
    quiz: [
      {
        questionAr:
          "لماذا استخدم المشروع الختامي `Promise.allSettled` بدل `Promise.all`؟",
        questionEn:
          "Why does the capstone use `Promise.allSettled` instead of `Promise.all`?",
        optionsAr: [
          "لأنها أسرع بعشر مرات دائمًا",
          "لأنها تلغي `AbortController` تلقائيًا",
          "لأنها تعرض المسارات الناجحة حتى لو فشل أحد المصادر مؤقتًا",
          "لأنها تشغّل الشيفرة داخل `Web Worker`",
        ],
        optionsEn: [
          "It is always 10x faster",
          "It replaces `AbortController` automatically",
          "It lets healthy courses render even if one source fails temporarily",
          "It automatically moves fetches into a Web Worker",
        ],
        answer: 2,
        explanationAr:
          "تُعيد `Promise.allSettled` نتيجة كل وعد على حدة فلا يُخفي فشل واحد بقية البيانات السليمة.",
        explanationEn:
          "`Promise.allSettled` reports each promise's outcome individually so one failure never hides valid data.",
      },
      {
        questionAr:
          "ما دور `AbortController` عند ضغط المستخدم على «إعادة التحميل» مرتين بسرعة؟",
        questionEn:
          "What role does `AbortController` play when the user clicks Reload twice rapidly?",
        optionsAr: [
          "إلغاء الطلب القديم حتى لا يطغى على نتيجة الطلب الأحدث",
          "حفظ البيانات في `localStorage`",
          "ضغط نصوص CSS تلقائيًا",
          "تفعيل الوضع الداكن",
        ],
        optionsEn: [
          "Canceling the stale request so it cannot overwrite the newer response",
          "Saving data into `localStorage`",
          "Minifying CSS rules automatically",
          "Enabling dark mode",
        ],
        answer: 0,
        explanationAr:
          "إلغاء الطلبات القديمة يمنع سباقات التزامن (race conditions) وتبدّل الواجهة بنتائج قديمة.",
        explanationEn:
          "Aborting superseded requests prevents race conditions where older responses overwrite fresher UI state.",
      },
      {
        questionAr:
          "أي نمط يجمع كل تحديثات البحث والإجابات قبل إعادة الرسم الآمن؟",
        questionEn:
          "Which pattern neatly bridges this vanilla JS capstone into React?",
        optionsAr: [
          "تعديل `innerHTML` مباشرةً مع كل ضغطة زر",
          "الاعتماد على `setInterval` لإعادة قراءة كل الحقول",
          "كتابة كل المتغيرات على `window`",
          "تخزين الحالة في مكان واحد ثم إعادة رسم الواجهة تلقائيًا منها",
        ],
        optionsEn: [
          "Mutating `innerHTML` directly on every click",
          "Polling every input via `setInterval`",
          "Attaching all variables to `window`",
          "Keeping state in one place and declaratively re-rendering the UI from it",
        ],
        answer: 3,
        explanationAr:
          "التدفق أحادي الاتجاه (`state -> render`) هو الفكرة الجوهرية التي بُني عليها React.",
        explanationEn:
          "The unidirectional `state -> render` loop is the core conceptual foundation of React.",
      },
      {
        questionAr:
          "لماذا استُخدمت `createElement` + `textContent` مع `replaceChildren` داخل `renderCourses`؟",
        questionEn:
          "Why does `renderCourses` use `createElement` + `textContent` + `replaceChildren`?",
        optionsAr: [
          "لتحويل JSON إلى XML",
          "لضمان عرض أسماء المسارات كنص آمن مقاوم لـXSS",
          "لتعطيل لوحة المفاتيح",
          "لتفعيل التمرير اللانهائي",
        ],
        optionsEn: [
          "To convert JSON into XML",
          "To render dynamic course text safely without XSS risks",
          "To disable keyboard focus",
          "To trigger infinite scrolling",
        ],
        answer: 1,
        explanationAr:
          "تجنّب `innerHTML` يغلق باب حقن HTML/JavaScript عبر البيانات القادمة من الخادم أو المستخدم.",
        explanationEn:
          "Avoiding `innerHTML` prevents HTML/script injection from untrusted or dynamic data.",
      },
    ],
  },
];
