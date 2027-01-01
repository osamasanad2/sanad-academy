import type { CourseLesson } from "@/data/course-types";

export const jsUnit3Part3: CourseLesson[] = [
  {
    slug: "observers-and-browser-apis",
    titleAr:
      "واجهات المراقبة الحديثة والأداء (`IntersectionObserver` و`ResizeObserver` و`requestAnimationFrame`)",
    titleEn:
      "Modern observer & browser APIs (`IntersectionObserver`, `ResizeObserver`, and `requestAnimationFrame`)",
    summaryAr:
      "استبدال مستمعي `scroll` و`resize` المكلفين بواجهات مراقبة غير متزامنة وموفّرة للطاقة: `IntersectionObserver` للتحميل الكسول وتتبع الظهور، `ResizeObserver` لاستجابة المكوّنات برمجيًا، نظرة على `MutationObserver`، مزامنة تفضيلات المستخدم عبر `matchMedia`، وتحريك السلاسة عبر `requestAnimationFrame` مع التنظيف بـ`disconnect()`.",
    summaryEn:
      "Replace expensive `scroll` and `resize` listeners with asynchronous browser observers: `IntersectionObserver` for lazy loading and visibility tracking, `ResizeObserver` for component-aware JS sizing, `MutationObserver` overview, `matchMedia` for user preferences, `requestAnimationFrame` for 60fps updates, and cleanup via `disconnect()`.",
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API",
    playgroundMode: "html",
    prerequisitesAr: [
      "إتقان شجرة DOM وتفويض الأحداث (`addEventListener`).",
      "فهم أساسي للـCSS وخصائص الاستجابة مثل `prefers-reduced-motion`.",
    ],
    prerequisitesEn: [
      "Comfort with DOM traversal and event handling (`addEventListener`).",
      "Basic familiarity with CSS media features such as `prefers-reduced-motion`.",
    ],
    objectivesAr: [
      "شرح سبب تدهور الأداء عند استخدام `scroll` و`getBoundingClientRect()` مقارنة بـ`IntersectionObserver` غير المتزامن.",
      "إعداد `IntersectionObserver` مع `root` و`rootMargin` و`threshold` وإيقاف المراقبة بـ`unobserve()` أو `disconnect()`.",
      "استخدام `ResizeObserver` و`matchMedia` لتكييف المكوّنات التفاعلية دون ربطها بعرض النافذة فقط.",
      "جدولة التحديثات البصرية عبر `requestAnimationFrame` مع احترام `prefers-reduced-motion`.",
    ],
    objectivesEn: [
      "Explain why `scroll` + `getBoundingClientRect()` causes jank compared to asynchronous `IntersectionObserver`.",
      "Configure `IntersectionObserver` with `root`, `rootMargin`, and `threshold` and clean up via `unobserve()` / `disconnect()`.",
      "Use `ResizeObserver` and `matchMedia` for component-level reactivity and preference syncing.",
      "Schedule smooth visual updates with `requestAnimationFrame` while honoring `prefers-reduced-motion`.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا تتفوّق واجهات المراقبة (`Observers`) على مستمعي `scroll`؟",
          en: "Why observer APIs outperform raw `scroll` and `resize` listeners",
        },
        paragraphs: {
          ar: [
            "الطريقة القديمة لاكتشاف ظهور عنصر أثناء التمرير كانت ربط دالة بحدث `scroll` واستدعاء `element.getBoundingClientRect()` عشرات المرّات في الثانية على الخيط الرئيسي (main thread). هذه الطريقة تُجبر المتصفح على حساب التخطيط المتزامن (**forced synchronous layout**) وتسبّب تقطّع الإطارات (jank) واستنزاف البطارية على الهواتف.",
            'تحلّ **`IntersectionObserver`** المشكلة جذريًا: يحسب المتصفح تقاطع العناصر مع منطقة العرض (`viewport` أو أي حاوية `root`) **خارج مسار التفاعل الساخن**، ثم يسلّمك فقط دفعة العناصر التي تغيّرت حالتها عبر callback تستلم `entries`. كما تتيح `rootMargin` (مثل `"120px 0px"`) تحميل الصور أو المحتوى قبل أن يصل إليه المستخدم فعلًا.',
          ],
          en: [
            "Historically, detecting element visibility meant attaching a `scroll` handler that called `getBoundingClientRect()` dozens of times per second on the main thread—forcing synchronous layout recalculations, dropping frames, and draining mobile batteries.",
            '**`IntersectionObserver`** eliminates that bottleneck: the browser computes intersections asynchronously off the hot scroll path and invokes your callback only when an observed element crosses a declared `threshold`. Using `rootMargin` (e.g., `"120px 0px"`) lets you pre-fetch images or data just before they scroll into view.',
          ],
        },
        table: {
          title: {
            ar: "مقارنة واجهات المراقبة الثلاث في المتصفح",
            en: "Comparing the three core DOM observer APIs",
          },
          headers: {
            ar: ["الواجهة", "ماذا تراقب؟", "أبرز حالات الاستخدام"],
            en: ["Observer API", "What it observes", "Primary use cases"],
          },
          rows: [
            {
              cellsAr: [
                "`IntersectionObserver`",
                "تقاطع العنصر مع `viewport` أو عنصر أب (`root`)",
                "التحميل الكسول للصور، التمرير اللانهائي، إظهار العناصر، تتبع الظهور",
              ],
              cellsEn: [
                "`IntersectionObserver`",
                "Intersection with viewport or ancestor `root`",
                "Lazy-loading images, infinite scroll, reveal effects, view analytics",
              ],
            },
            {
              cellsAr: [
                "`ResizeObserver`",
                "تغيّر أبعاد صندوق عنصر محدّد (content/border box)",
                "إعادة رسم الرسوم البيانية، تكييف المكوّنات المعقّدة، تخطيط المخططات",
              ],
              cellsEn: [
                "`ResizeObserver`",
                "Size changes of any specific element's box",
                "Responsive charts, canvas sizing, JS-assisted container adaptations",
              ],
            },
            {
              cellsAr: [
                "`MutationObserver`",
                "إضافة/حذف العقد أو تغيّر السمات في شجرة DOM",
                "مزامنة مكتبات خارجية، أدوات الإتاحة، مراقبة تغييرات DOM الديناميكية",
              ],
              cellsEn: [
                "`MutationObserver`",
                "Added/removed nodes or attribute mutations in DOM",
                "Integrating third-party widgets, a11y tooling, DOM inspection",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "`matchMedia` و`requestAnimationFrame` والتنظيف الإلزامي",
          en: "`matchMedia`, `requestAnimationFrame`, and mandatory cleanup",
        },
        paragraphs: {
          ar: [
            'عندما تحتاج JavaScript لمعرفة تفضيلات المستخدم مثل الوضع الداكن أو تقليل الحركة، استخدم **`window.matchMedia("(prefers-reduced-motion: reduce)")`** واستمع لحدث **`change`** لتحديث السلوك فور تغيّر إعدادات النظام، دون الحاجة لإعادة تحميل الصفحة.',
            "أمّا عند تحديث موضع أو رسم `canvas` في كل إطار، فاستخدم **`requestAnimationFrame(cb)`** بدل `setInterval(cb, 16)`. يُزامن `requestAnimationFrame` تنفيذ دالتك مع معدّل تحديث الشاشة الفعلي (60Hz أو 120Hz) ويتوقف تلقائيًا في التبويبات الخلفية. ولا تنسَ دائمًا تنظيف المراقبين بـ**`observer.disconnect()`** و**`cancelAnimationFrame(id)`** عند إزالة المكوّن لمنع تسرّب الذاكرة.",
          ],
          en: [
            'When JavaScript needs to react to user or viewport preferences, query **`window.matchMedia("(prefers-reduced-motion: reduce)")`** and subscribe to its **`change`** event so behavior adapts live when OS settings change.',
            "For frame-synchronized visual work (animations, `<canvas>`, smooth gauges), schedule callbacks with **`requestAnimationFrame(cb)`** instead of `setInterval(cb, 16)`. It aligns with the display refresh rate (60/120Hz) and pauses in background tabs. Always call **`observer.disconnect()`** and **`cancelAnimationFrame(id)`** on teardown to avoid memory leaks.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");

const io = new IntersectionObserver(
  (entries, observer) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      entry.target.dataset.visible = "true";
      // نوقف مراقبة العنصر بعد ظهوره الأول لتوفير الموارد
      observer.unobserve(entry.target);
    }
  },
  { rootMargin: "0px 0px -40px 0px", threshold: 0.2 },
);

document.querySelectorAll(".reveal-card").forEach((el) => io.observe(el));

// تنظيف عند إزالة الصفحة أو المكوّن:
// io.disconnect();`,
          expectedOutput: "عند ظهور بطاقة .reveal-card في الشاشة:\ndata-visible=\"true\" ثم تتوقف مراقبتها (مرة واحدة فقط)",
          explanation: {
            ar: "استدعاء `observer.unobserve(entry.target)` بعد تفعيل الظهور يضمن عدم استمرار المتصفح في تتبع عناصر انتهى دورها.",
            en: "Calling `observer.unobserve(entry.target)` after the first reveal stops the browser from wasting work tracking already-visible elements.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان استدعاء `disconnect()` في التطبيقات أحادية الصفحة (SPA)",
          en: "Forgetting to call `disconnect()` in single-page apps",
        },
        body: {
          ar: "بقاء `IntersectionObserver` أو `ResizeObserver` مرتبطًا بعناصر أُزيلت أو مكوّنات أُغلقت يمنع جامع المهملات من تحرير الذاكرة ويراكم استدعاءات مكررة.",
          en: "Leaving observers connected across route transitions or component unmounts leaks references and triggers redundant callbacks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: شارة حالة تتكيّف مع عرض بطاقة قابلة لتغيير الحجم",
          en: "Hands-on exercise: a live badge powered by `ResizeObserver`",
        },
        prompt: {
          ar: "راقب صندوقًا قابلًا لتغيير العرض باستخدام `ResizeObserver`، وحدّث نص شارة بداخله إلى `ضيق` إذا كان العرض `< 260px` و`متوسط` إذا كان `< 420px` و`واسع` فيما عدا ذلك.",
          en: "Observe a resizable container with `ResizeObserver` and update a badge inside it to `Compact` (< 260px), `Medium` (< 420px), or `Wide` (>= 420px).",
        },
        hint: {
          ar: "اقرأ `entry.contentRect.width` داخل callback الخاص بـ`ResizeObserver`، واستخدم `Math.round()` لتقريب العرض المعروض.",
          en: "Read `entry.contentRect.width` inside the `ResizeObserver` callback and round it with `Math.round()`.",
        },
        solution: {
          language: "JavaScript",
          code: `const box = document.querySelector("#box");
const badge = document.querySelector("#badge");

const ro = new ResizeObserver((entries) => {
  for (const entry of entries) {
    const w = Math.round(entry.contentRect.width);
    const label = w < 260 ? "Compact" : w < 420 ? "Medium" : "Wide";
    badge.textContent = \`\${label} (\${w}px)\`;
  }
});

ro.observe(box);`,
          explanation: {
            ar: "يتفاعل `ResizeObserver` مباشرةً مع أبعاد الصندوق نفسه دون الحاجة لمراقبة `window.resize`.",
            en: "`ResizeObserver` responds directly to the element's own box dimensions rather than global viewport resizes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استبدل `scroll` + `getBoundingClientRect()` بـ`IntersectionObserver` لمنع Forced Synchronous Layout.",
      "استخدم `ResizeObserver` عندما يحتاج منطق JS إلى أبعاد مكوّن معيّن لا عرض الشاشة ككل.",
      "استخدم `requestAnimationFrame` للتحديثات البصرية السلسة واحترم `prefers-reduced-motion`.",
      "نظّف المراقبين دائمًا عبر `unobserve()` و`disconnect()` لمنع تسرّب الذاكرة.",
    ],
    takeawaysEn: [
      "Replace `scroll` + `getBoundingClientRect()` with `IntersectionObserver` to eliminate forced synchronous layout.",
      "Use `ResizeObserver` when JS logic depends on a specific component's dimensions.",
      "Schedule visual updates via `requestAnimationFrame` and respect `prefers-reduced-motion`.",
      "Always release observers with `unobserve()` / `disconnect()` to prevent leaks.",
    ],
    glossary: [
      {
        term: "Forced Synchronous Layout",
        definition: {
          ar: "حالة يُجبر فيها المتصفح على إعادة حساب تخطيط الصفحة فورًا في وسط تنفيذ JavaScript نتيجة قراءة هندسية بعد تعديل نمط.",
          en: "A performance bottleneck where reading layout geometry right after mutating styles forces an immediate browser reflow.",
        },
      },
      {
        term: "IntersectionObserver",
        definition: {
          ar: "واجهة متصفح غير متزامنة تبلغك عندما يدخل عنصر أو يخرج من منطقة عرض محدّدة أو يغيّر نسبة تقاطعه.",
          en: "An asynchronous browser API that notifies you when an element enters, exits, or changes intersection ratio with a root container.",
        },
      },
    ],
    code: `<style>
  body { font-family: system-ui, sans-serif; padding: 1rem; margin: 0; }
  .panel {
    display: grid;
    gap: 0.75rem;
    max-inline-size: 38rem;
  }
  .resizable {
    resize: horizontal;
    overflow: auto;
    inline-size: 320px;
    min-inline-size: 190px;
    max-inline-size: 100%;
    padding: 1rem;
    border: 2px dashed #0f766e;
    border-radius: 0.75rem;
    background: #f0fdfa;
  }
  .badge {
    display: inline-block;
    padding: 0.25rem 0.65rem;
    border-radius: 999px;
    background: #0f766e;
    color: #fff;
    font-size: 0.85rem;
    font-weight: 600;
  }
  .scroll-box {
    block-size: 130px;
    overflow: auto;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    padding: 0.75rem;
  }
  .item {
    padding: 0.75rem;
    margin-block-end: 0.75rem;
    border-radius: 0.5rem;
    background: #e2e8f0;
    transition: background-color 220ms ease;
  }
  .item[data-seen="true"] {
    background: #bbf7d0;
  }
  @media (prefers-reduced-motion: reduce) {
    .item { transition: none; }
  }
</style>

<div class="panel">
  <div class="resizable" id="resizeBox">
    <span class="badge" id="sizeBadge">Measuring...</span>
    <p>اسحب الحافة لتغيير العرض وشاهد ResizeObserver يعمل لحظيًا.</p>
  </div>

  <div class="scroll-box" id="scroller">
    <div class="item">بطاقة 1 — مرّر للأسفل</div>
    <div class="item">بطاقة 2</div>
    <div class="item">بطاقة 3</div>
    <div class="item">بطاقة 4</div>
  </div>
  <p id="status">Observed visible items: 0</p>
</div>

<script>
  const resizeBox = document.getElementById("resizeBox");
  const sizeBadge = document.getElementById("sizeBadge");
  const scroller = document.getElementById("scroller");
  const statusEl = document.getElementById("status");

  const ro = new ResizeObserver((entries) => {
    for (const entry of entries) {
      const width = Math.round(entry.contentRect.width);
      const tier = width < 260 ? "Compact" : width < 400 ? "Medium" : "Wide";
      sizeBadge.textContent = tier + " • " + width + "px";
    }
  });
  ro.observe(resizeBox);

  let seenCount = 0;
  const io = new IntersectionObserver(
    (entries, observer) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.dataset.seen = "true";
        seenCount += 1;
        statusEl.textContent = "Observed visible items: " + seenCount;
        observer.unobserve(entry.target);
      }
    },
    { root: scroller, threshold: 0.5 },
  );

  scroller.querySelectorAll(".item").forEach((el) => io.observe(el));
</script>`,
    quiz: [
      {
        questionAr:
          "لماذا يُفضَّل `IntersectionObserver` على ربط `getBoundingClientRect()` بحدث `scroll`؟",
        questionEn:
          "Why is `IntersectionObserver` preferred over calling `getBoundingClientRect()` inside a `scroll` handler?",
        optionsAr: [
          "لأنه يمنع تنفيذ JavaScript تمامًا في المتصفح",
          "لأنه يعمل غير متزامن خارج المسار الساخن ويمنع Forced Synchronous Layout",
          "لأنه يغيّر ترتيب عناصر DOM تلقائيًا",
          "لأنه يدعم طلبات الشبكة تلقائيًا",
        ],
        optionsEn: [
          "It disables JavaScript execution during scrolling",
          "It runs asynchronously off the hot path and avoids forced synchronous layout",
          "It automatically reorders DOM nodes",
          "It performs HTTP caching automatically",
        ],
        answer: 1,
        explanationAr:
          "يتولّى المتصفح حساب التقاطع بكفاءة ولا يوقظ شيفرتك إلا عند تغيّر حالة التقاطع وفق `threshold`.",
        explanationEn:
          "The browser tracks intersections efficiently and only invokes your callback when declared thresholds are crossed.",
      },
      {
        questionAr:
          "ما الفائدة من استدعاء `observer.unobserve(entry.target)` بعد أول ظهور للعنصر؟",
        questionEn:
          "Why call `observer.unobserve(entry.target)` after an element becomes visible for the first time?",
        optionsAr: [
          "لإخفاء العنصر من الشاشة",
          "لتفعيل `prefers-reduced-motion`",
          "لإيقاف تتبع عنصر انتهى دوره وتوفير موارد المتصفح",
          "لإلغاء جميع مراقبي الصفحة دفعة واحدة",
        ],
        optionsEn: [
          "To hide the element from view",
          "To enable `prefers-reduced-motion`",
          "To stop wasting resources tracking an element whose reveal already fired",
          "To disconnect every observer on the page",
        ],
        answer: 2,
        explanationAr:
          "عند التحميل الكسول أو إظهار البطاقات مرة واحدة، لم تعد هناك حاجة لمراقبة العنصر بعد تفعيله.",
        explanationEn:
          "For one-shot reveals or lazy loading, keeping finished elements registered adds unnecessary work.",
      },
      {
        questionAr:
          "أي واجهة هي الأنسب لمراقبة تغيّر عرض بطاقة داخل شريط جانبي قابل للسحب؟",
        questionEn:
          "Which API best detects width changes of a resizable sidebar card?",
        optionsAr: [
          "`ResizeObserver`",
          "`MutationObserver`",
          "`FormData`",
          "`localStorage`",
        ],
        optionsEn: [
          "`ResizeObserver`",
          "`MutationObserver`",
          "`FormData`",
          "`localStorage`",
        ],
        answer: 0,
        explanationAr:
          "تراقب `ResizeObserver` أبعاد الصندوق الخاص بأي عنصر بعينه دون الاعتماد على حدث `window.resize`.",
        explanationEn:
          "`ResizeObserver` observes box dimension changes on any individual element independent of viewport resizes.",
      },
      {
        questionAr:
          "بماذا يتميّز `requestAnimationFrame` عن `setInterval(fn, 16)` في التحديثات البصرية؟",
        questionEn:
          "What advantage does `requestAnimationFrame` have over `setInterval(fn, 16)` for visual updates?",
        optionsAr: [
          "يعمل حتى عند إغلاق المتصفح",
          "يتجاوز حماية XSS",
          "يحفظ الحالة في `localStorage`",
          "يتزامن مع معدّل تحديث الشاشة ويتوقف في التبويبات الخلفية",
        ],
        optionsEn: [
          "It keeps running after the browser closes",
          "It bypasses XSS protection",
          "It persists state in `localStorage`",
          "It syncs with display refresh rate and pauses in background tabs",
        ],
        answer: 3,
        explanationAr:
          "يمنح `requestAnimationFrame` حركة أكثر سلاسة ويوفّر البطارية عند عدم مشاهدة التبويب.",
        explanationEn:
          "`requestAnimationFrame` produces smoother frames and saves CPU/battery when the tab is hidden.",
      },
    ],
  },
  {
    slug: "js-unit-3-project",
    titleAr:
      "مشروع الوحدة 3: لوحة مهام وملاحظات آمنة (تفاعلية بدون `innerHTML`)",
    titleEn:
      "Unit 3 Project: Safe interactive task & notes board (zero `innerHTML`)",
    summaryAr:
      "مشروع ختامي يجمع مفاهيم المتصفح والأمان في تطبيق حقيقي يعمل داخل المحرر: بناء DOM آمن بـ`createElement` و`textContent` (مقاوم لـXSS)، تفويض الأحداث بـ`data-action` و`closest()`، نماذج بـ`FormData` و`aria-live`، وحفظ آمن عبر `localStorage` مع بديل في الذاكرة داخل `iframe` المعزول.",
    summaryEn:
      "A runnable capstone combining browser DOM and frontend security: zero-`innerHTML` safe from XSS rendering with `createElement` + `textContent`, event delegation via `data-action` + `closest()`, `FormData` validation with `aria-live` announcements, and safe `localStorage` persistence with an in-memory fallback for sandboxed iframes.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/API/Document_Object_Model",
    playgroundMode: "html",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثالثة: شجرة DOM، تفويض الأحداث، النماذج، التخزين، وأمن الواجهة (XSS).",
    ],
    prerequisitesEn: [
      "Completion of Unit 3 lessons: DOM, event delegation, forms, storage, and frontend XSS security.",
    ],
    objectivesAr: [
      "بناء واجهة تفاعلية كاملة دون استخدام `innerHTML` أو أي sink خطر ضد مدخلات المستخدم.",
      "إدارة كل أزرار القائمة الديناميكية عبر مستمع حدث واحد (`Event Delegation`).",
      "تطبيق تحقق نماذج متاح (`aria-live` ورسائل خطأ واضحة) باستخدام `FormData`.",
      "تخزين البيانات بشكل دفاعي (`try/catch` حول `localStorage`) مع استرجاع سليم عند المنع أو الامتلاء.",
    ],
    objectivesEn: [
      "Build a complete dynamic UI with zero `innerHTML` or dangerous HTML sinks for user input.",
      "Handle all dynamic row actions through one delegated event listener.",
      "Implement accessible form validation (`aria-live` + clear errors) with `FormData`.",
      "Persist state defensively via `try/catch` around `localStorage` with an in-memory fallback.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا صُمّمت لوحة المهام بـ`createElement` + `textContent` بدل `innerHTML`؟",
          en: "Why this board uses `createElement` + `textContent` instead of `innerHTML`",
        },
        paragraphs: {
          ar: [
            "جرّب في التطبيق أدناه كتابة نص يحمل وسمًا خبيثًا مثل `<img src=x onerror=alert(1)>` داخل حقل المهمة! بفضل استخدام **`textContent`** فقط عند حقن النص في DOM، سيعرض المتصفح النص حرفيًا بأمان تام دون تفسيره كـHTML أو تشغيل أي شيفرة JavaScript.",
            'كذلك نستخدم **مستمع نقر واحدًا على عنصر `<ul>`** يلتقط أزرار الإنجاز والحذف عبر `event.target.closest("[data-action]")`. بهذه الطريقة تعمل الأزرار المضافة لاحقًا فورًا بلا إعادة ربط للمستمعين.',
          ],
          en: [
            "Try pasting a classic XSS probe like `<img src=x onerror=alert(1)>` into the task input below! Because rendering uses **`textContent`** exclusively, the browser renders it safely as inert text—never executing injected markup or scripts.",
            'A single delegated click listener on `<ul>` resolves every dynamic toggle and delete button via `event.target.closest("[data-action]")`, keeping memory usage flat and newly added items immediately interactive.',
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم المشروع (Rubric)",
            en: "Unit 3 project rubric",
          },
          headers: {
            ar: ["المعيار", "الممارسة المطبّقة", "أهميتها"],
            en: ["Criterion", "Applied practice", "Why it matters"],
          },
          rows: [
            {
              cellsAr: [
                "مقاومة XSS",
                "`createElement` + `textContent` + `replaceChildren`",
                "تحويل مدخلات المستخدم لنص خالص غير قابل للتنفيذ",
              ],
              cellsEn: [
                "XSS resistance",
                "`createElement` + `textContent` + `replaceChildren`",
                "Ensures user text is never parsed as executable HTML",
              ],
            },
            {
              cellsAr: [
                "تفويض الأحداث",
                "`closest('[data-action]')` على `<ul>`",
                "مستمع واحد لكل القائمة الديناميكية",
              ],
              cellsEn: [
                "Event delegation",
                "`closest('[data-action]')` on `<ul>`",
                "One listener handles unlimited dynamic items",
              ],
            },
            {
              cellsAr: [
                "إمكانية الوصول",
                '`label` مرتبط، `role="status"`، و`aria-live="polite"`',
                "إعلان التغييرات والأخطاء لقارئات الشاشة",
              ],
              cellsEn: [
                "Accessibility",
                'Associated `label`, `role="status"`, `aria-live="polite"`',
                "Screen readers announce errors and list updates",
              ],
            },
            {
              cellsAr: [
                "تخزين دفاعي",
                "`try/catch` حول `localStorage` مع بديل في الذاكرة",
                "لا ينهار التطبيق في التصفح الخاص أو `iframe` المعزول",
              ],
              cellsEn: [
                "Defensive storage",
                "`try/catch` around `localStorage` with memory fallback",
                "App keeps working in private mode or null-origin iframes",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تخزين بيانات حساسة أو رموز جلسة في `localStorage`",
          en: "Storing secrets or session tokens inside `localStorage`",
        },
        body: {
          ar: "هذا المشروع يخزّن مهام غير حساسة فقط. في التطبيقات الحقيقية لا تخزّن كلمات المرور أو رموز الجلسة (`access token`) في `localStorage` لأن أي ثغرة XSS تستطيع قراءتها فورًا.",
          en: "This board persists non-sensitive tasks only. Never store passwords or session tokens in `localStorage`—any XSS bug can exfiltrate them instantly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: إضافة زر تصفية (الكل / النشطة / المكتملة)",
          en: "Extension: add filter buttons (All / Active / Done)",
        },
        prompt: {
          ar: 'أضف ثلاثة أزرار تصفية تستخدم `data-filter` داخل شريط `role="group"`، واحفظ قيمة الفلتر الحالي في حالة التطبيق لتحديث القائمة المعروضة دون حذف المهام.',
          en: 'Add three filter buttons using `data-filter` inside a `role="group"` bar, storing the active filter in state so toggling filters never mutates or deletes tasks.',
        },
        hint: {
          ar: "مرّر قائمة مصفّاة إلى `renderTasks()` فقط، واترك `tasks` الأصلية كاملة عند الحفظ.",
          en: "Filter only inside `renderTasks()` while keeping the full `tasks` array intact for persistence.",
        },
      },
    ],
    takeawaysAr: [
      "الأمان يبدأ من اختيار واجهة DOM الآمنة (`textContent` بدل `innerHTML`) منذ السطر الأول.",
      "تفويض الأحداث يجعل القوائم الديناميكية أبسط وأخف على الذاكرة.",
      "تغليف `localStorage` داخل `try/catch` يحمي تطبيقك في البيئات المقيّدة.",
    ],
    takeawaysEn: [
      "Security starts by choosing safe DOM sinks (`textContent` over `innerHTML`) from day one.",
      "Event delegation keeps dynamic list logic simpler and lighter in memory.",
      "Wrapping `localStorage` in `try/catch` keeps apps resilient in restricted contexts.",
    ],
    glossary: [
      {
        term: "Event Delegation",
        definition: {
          ar: "ربط مستمع حدث واحد بعنصر أبّ مشترك لمعالجة أحداث العناصر الفرعية مستفيدًا من صعود الحدث (bubbling).",
          en: "Attaching one event listener to a shared ancestor to handle events from dynamic descendants via event bubbling.",
        },
      },
    ],
    code: `<style>
  :root { color-scheme: light; }
  body {
    font-family: system-ui, sans-serif;
    margin: 0;
    padding: 1rem;
    background: #f8fafc;
    color: #0f172a;
  }
  .board {
    max-inline-size: 34rem;
    margin-inline: auto;
    background: #fff;
    border: 1px solid #cbd5e1;
    border-radius: 1rem;
    padding: 1.25rem;
    display: grid;
    gap: 1rem;
  }
  .row {
    display: flex;
    gap: 0.5rem;
    flex-wrap: wrap;
  }
  input[type="text"] {
    flex: 1 1 12rem;
    padding: 0.6rem 0.75rem;
    border: 1px solid #94a3b8;
    border-radius: 0.5rem;
    font: inherit;
  }
  button {
    padding: 0.55rem 0.9rem;
    border: 1px solid #0f766e;
    border-radius: 0.5rem;
    background: #0f766e;
    color: #fff;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  button.secondary {
    background: #fff;
    color: #0f766e;
  }
  button.danger {
    background: #fff;
    color: #b91c1c;
    border-color: #fca5a5;
  }
  .error {
    color: #b91c1c;
    font-size: 0.9rem;
    margin: 0;
  }
  ul {
    list-style: none;
    padding: 0;
    margin: 0;
    display: grid;
    gap: 0.5rem;
  }
  li {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 0.75rem;
    padding: 0.65rem 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.65rem;
  }
  li[data-done="true"] .title {
    text-decoration: line-through;
    color: #64748b;
  }
  .meta {
    font-size: 0.85rem;
    color: #475569;
  }
</style>

<section class="board" dir="rtl" aria-labelledby="boardTitle">
  <div>
    <h1 id="boardTitle" style="margin:0 0 0.25rem;font-size:1.25rem;">لوحة المهام الآمنة</h1>
    <p class="meta" id="counter" aria-live="polite" style="margin:0;">0 مهام</p>
  </div>

  <form id="taskForm" novalidate>
    <label for="taskInput" style="display:block;margin-block-end:0.35rem;font-weight:600;">مهمة جديدة</label>
    <div class="row">
      <input id="taskInput" name="title" type="text" maxlength="80" placeholder="مثال: تجربة <img src=x onerror=alert(1)>" />
      <button type="submit">إضافة</button>
    </div>
    <p id="formError" class="error" role="alert" aria-live="polite"></p>
  </form>

  <ul id="taskList" aria-label="قائمة المهام"></ul>
</section>

<script>
  const STORAGE_KEY = "sanad_safe_tasks_v1";
  let memoryFallback = [];

  function loadTasks() {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [
        { id: "1", title: "استخدام textContent لمنع XSS", done: true },
        { id: "2", title: "تجربة تفويض الأحداث على القائمة", done: false },
      ];
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return memoryFallback.length
        ? memoryFallback
        : [{ id: "1", title: "وضع الذاكرة الآمن (iframe معزول)", done: false }];
    }
  }

  function saveTasks(items) {
    memoryFallback = items;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // في بيئات التصفح المقيدة نواصل العمل بـmemoryFallback بأمان
    }
  }

  let tasks = loadTasks();
  const form = document.getElementById("taskForm");
  const input = document.getElementById("taskInput");
  const errorEl = document.getElementById("formError");
  const listEl = document.getElementById("taskList");
  const counterEl = document.getElementById("counter");

  function render() {
    const frag = document.createDocumentFragment();
    for (const task of tasks) {
      const li = document.createElement("li");
      li.dataset.id = task.id;
      li.dataset.done = String(task.done);

      const title = document.createElement("span");
      title.className = "title";
      // آمن ضد XSS: يعامل أي وسم HTML كنص حرفي
      title.textContent = task.title;

      const actions = document.createElement("div");
      actions.className = "row";

      const toggleBtn = document.createElement("button");
      toggleBtn.type = "button";
      toggleBtn.className = "secondary";
      toggleBtn.dataset.action = "toggle";
      toggleBtn.textContent = task.done ? "تراجع" : "إنجاز";

      const deleteBtn = document.createElement("button");
      deleteBtn.type = "button";
      deleteBtn.className = "danger";
      deleteBtn.dataset.action = "delete";
      deleteBtn.textContent = "حذف";

      actions.append(toggleBtn, deleteBtn);
      li.append(title, actions);
      frag.append(li);
    }

    listEl.replaceChildren(frag);
    const doneCount = tasks.filter((t) => t.done).length;
    counterEl.textContent = \`\${tasks.length} مهام • \${doneCount} مكتملة\`;
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const data = new FormData(form);
    const title = String(data.get("title") ?? "").trim();

    if (title.length < 2) {
      errorEl.textContent = "اكتب مهمة من حرفين على الأقل.";
      input.setAttribute("aria-invalid", "true");
      input.focus();
      return;
    }

    errorEl.textContent = "";
    input.removeAttribute("aria-invalid");
    tasks = [
      { id: String(Date.now()), title, done: false },
      ...tasks,
    ];
    saveTasks(tasks);
    form.reset();
    render();
  });

  // تفويض الأحداث: مستمع واحد يعالج كل الأزرار الديناميكية
  listEl.addEventListener("click", (event) => {
    const button = event.target.closest("button[data-action]");
    if (!button) return;
    const itemEl = button.closest("li[data-id]");
    if (!itemEl) return;

    const id = itemEl.dataset.id;
    const action = button.dataset.action;

    if (action === "toggle") {
      tasks = tasks.map((t) => (t.id === id ? { ...t, done: !t.done } : t));
    } else if (action === "delete") {
      tasks = tasks.filter((t) => t.id !== id);
    }

    saveTasks(tasks);
    render();
  });

  render();
</script>`,
    quiz: [
      {
        questionAr:
          "ماذا سيحدث إذا أدخل مستخدم `<img src=x onerror=alert(1)>` في لوحة المهام المبنية بـ`textContent`؟",
        questionEn:
          "What happens when a user submits `<img src=x onerror=alert(1)>` into this `textContent`-based task board?",
        optionsAr: [
          "يُنفَّذ كود JavaScript فورًا",
          "يُعرض النص حرفيًا بأمان دون تنفيذ أي HTML أو سكربت",
          "يُرفض النموذج تلقائيًا من المتصفح",
          "تُحذف جميع المهام المحفوظة",
        ],
        optionsEn: [
          "The JavaScript payload executes immediately",
          "The string renders literally as harmless plain text",
          "The browser blocks form submission automatically",
          "All saved tasks are cleared",
        ],
        answer: 1,
        explanationAr:
          "يعامل `textContent` القيمة كنص خالص لا يُحلَّل كـHTML، مما يمنع DOM-based XSS.",
        explanationEn:
          "`textContent` treats input as inert plain text rather than HTML markup, neutralizing DOM-based XSS.",
      },
      {
        questionAr:
          'لماذا نستخدم `listEl.addEventListener("click", ...)` مع `closest("button[data-action]")`؟',
        questionEn:
          'Why attach one click listener on `listEl` using `closest("button[data-action]")`?',
        optionsAr: [
          "لمنع ظهور شريط التمرير",
          "لتحسين دقة `localStorage`",
          "لتطبيق تفويض الأحداث حتى تعمل العناصر المضافة لاحقًا بمستمع واحد",
          "لتشغيل الكود في الخلفية عبر Service Worker",
        ],
        optionsEn: [
          "To prevent scrollbars from appearing",
          "To increase `localStorage` quota",
          "To delegate events so dynamically inserted buttons work with one listener",
          "To execute click handlers in a Service Worker",
        ],
        answer: 2,
        explanationAr:
          "تفويض الأحداث يقلّل استهلاك الذاكرة ويغنيك عن إعادة ربط المستمعين بعد كل إعادة رسم.",
        explanationEn:
          "Event delegation minimizes memory overhead and avoids re-binding listeners on every render.",
      },
      {
        questionAr: "لماذا غلّفنا `window.localStorage` بكتلة `try/catch`؟",
        questionEn:
          "Why did we wrap `window.localStorage` access in a `try/catch` block?",
        optionsAr: [
          "لأن الوصول إليها قد يرمي خطأً في التصفح المقيد أو `iframe` المعزول أو عند امتلاء السعة",
          "لأن `localStorage` غير مدعومة في Chrome",
          "لجعلها أسرع من الذاكرة العشوائية",
          "لتشفير البيانات تلقائيًا",
        ],
        optionsEn: [
          "Because access can throw in restricted/sandboxed contexts or when quota is exceeded",
          "Because `localStorage` is unsupported in Chrome",
          "To make reads faster than in-memory arrays",
          "To encrypt stored entries automatically",
        ],
        answer: 0,
        explanationAr:
          "عند رمي `SecurityError` أو `QuotaExceededError` يضمن `catch` استمرار عمل التطبيق بالبديل في الذاكرة.",
        explanationEn:
          "Catching `SecurityError` or `QuotaExceededError` lets the app degrade gracefully to its in-memory fallback.",
      },
      {
        questionAr:
          "أي سمة ARIA تضمن أن يعلن قارئ الشاشة عن تغيّر عدّاد المهام تلقائيًا؟",
        questionEn:
          "Which ARIA attribute ensures screen readers announce updates to the task counter automatically?",
        optionsAr: [
          '`tabindex="-1"`',
          '`aria-hidden="true"`',
          '`autocomplete="off"`',
          '`aria-live="polite"`',
        ],
        optionsEn: [
          '`tabindex="-1"`',
          '`aria-hidden="true"`',
          '`autocomplete="off"`',
          '`aria-live="polite"`',
        ],
        answer: 3,
        explanationAr:
          '`aria-live="polite"` يُنبّه التقنيات المساعدة عند تحديث محتوى العنصر دون مقاطعة المستخدم بعنف. أما aria-hidden="true" فيخفي العداد عن قارئ الشاشة عكس المطلوب.',
        explanationEn:
          '`aria-live="polite"` instructs assistive technologies to announce text updates when idle. aria-hidden="true" hides the counter from screen readers, the opposite of the goal.',
      },
    ],
  },
];
