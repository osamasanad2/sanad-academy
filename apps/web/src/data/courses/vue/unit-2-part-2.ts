import type { CourseLesson } from "@/data/course-types";

export const vueUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "vue-transitions-teleport-keepalive",
    titleAr: "الانتقالات و`Teleport` و`KeepAlive`",
    titleEn: "Transitions, `Teleport`, and `KeepAlive`",
    summaryAr:
      "إتقان المكوّنات المدمجة المتقدمة في Vue 3.5 لبناء واجهات سلسة وقابلة للوصول: تحريك ظهور واختفاء العناصر والقوائم عبر `<Transition>` و`<TransitionGroup>` وأصناف CSS مع احترام تفضيل `prefers-reduced-motion`، ونقل النوافذ المنبثقة والأدراج إلى `<body>` عبر `<Teleport>` مع إدارة التركيز ومفتاح `Escape` والتنظيف الآمن، والحفاظ على حالة المكوّنات الديناميكية بذكاء عبر `<KeepAlive>` مع `include`/`max` وخطافات `onActivated` و`onDeactivated`.",
    summaryEn:
      "Mastering Vue 3.5 built-in structural components for smooth, accessible interfaces: animating enter/leave lifecycles and lists with `<Transition>`, `<TransitionGroup>`, and CSS transition classes while honoring `prefers-reduced-motion`; rendering modals and drawers into `<body>` with `<Teleport>`, focus management, `Escape` handling, and safe cleanup; and caching dynamic component instances cleanly with `<KeepAlive>`, `include`/`max`, and `onActivated`/`onDeactivated`.",
    duration: "120 دقيقة",
    source: "https://vuejs.org/guide/built-ins/transition.html",
    prerequisitesAr: [
      "إتقان أساسيات `<script setup lang=\"ts\">`، والخصائص `defineProps`، والأحداث `defineEmits`، و`useTemplateRef()` في Vue 3.5.",
      "فهم العرض الشرطي (`v-if` / `v-show`)، والمكوّنات الديناميكية (`<component :is=\"...\">`)، وخطافات دورة الحياة (`onMounted` / `onUnmounted`).",
      "معرفة أساسية بخصائص CSS `transition` و`transform` واستعلامات الوسائط (`@media`).",
    ],
    prerequisitesEn: [
      "Solid familiarity with `<script setup lang=\"ts\">`, `defineProps`, `defineEmits`, and `useTemplateRef()` in Vue 3.5.",
      "Understanding of conditional rendering (`v-if` / `v-show`), dynamic components (`<component :is=\"...\">`), and lifecycle hooks (`onMounted` / `onUnmounted`).",
      "Working knowledge of CSS `transition`, `transform`, and `@media` queries.",
    ],
    objectivesAr: [
      "تطبيق `<Transition>` وأصناف الانتقال الستة في CSS مع أوضاع الانتقال مثل `mode=\"out-in\"` وخاصية `appear` دون التسبب بوميض بصري.",
      "تحريك إدراج وحذف وإعادة ترتيب القوائم عبر `<TransitionGroup>` مع مفاتيح مستقرة واحترام `prefers-reduced-motion`.",
      "بناء نوافذ منبثقة (`Modals`) وأدراج (`Drawers`) قابلة للوصول باستخدام `<Teleport to=\"body\">` مع إدارة التركيز وإغلاق `Escape` والتنظيف الآمن للموارد.",
      "إدارة تخزين المكوّنات الديناميكية مؤقتًا عبر `<KeepAlive>` باستخدام `include` و`exclude` و`max` وتحديد متى نستخدم `onActivated` و`onDeactivated`.",
      "تشخيص الأخطاء الشائعة مثل تسرّب مستمعي الأحداث في النوافذ المنقولة أو تضخم الذاكرة في المكوّنات المخزّنة مؤقتًا.",
    ],
    objectivesEn: [
      "Apply `<Transition>` and its six CSS transition classes with transition modes (`mode=\"out-in\"`) and `appear` without layout flicker.",
      "Animate list insertions, removals, and reordering using `<TransitionGroup>` with stable keys while respecting `prefers-reduced-motion`.",
      "Build accessible modals and drawers with `<Teleport to=\"body\">`, keyboard focus management, `Escape` dismissal, and leak-free cleanup.",
      "Cache dynamic component state with `<KeepAlive>` using `include`, `exclude`, and `max`, and synchronize work via `onActivated` and `onDeactivated`.",
      "Diagnose common pitfalls such as leaked global listeners in teleported overlays and unbounded memory growth in cached views.",
    ],
    explanationAr: [
      "لا تقتصر تجربة المستخدم الاحترافية على عرض البيانات الصحيحة فحسب، بل تشمل كيفية **انتقال الحالة بصريًا وبنيويًا** داخل شجرة DOM دون إرباك المستخدم أو كسر بنية الصفحة. توفّر Vue 3 مجموعة من **المكوّنات المدمجة (`Built-in Components`)** التي تعمل مباشرةً مع نظام التصيير الافتراضي (`Virtual DOM`) لحل ثلاث مشكلات معمارية متكررة: تحريك دخول العناصر وخروجها (`<Transition>` و`<TransitionGroup>`)، وفصل موقع التصيير الفعلي في DOM عن التسلسل المنطقي للمكوّنات (`<Teleport>`)، والاحتفاظ بنسخ المكوّنات الحية في الذاكرة عند التبديل بينها (`<KeepAlive>`).",
      "عندما يتغيّر شرط `v-if` أو `v-show` أو يتبدّل مكوّن ديناميكي، يحذف المتصفح العنصر أو يضيفه فجأةً في إطار واحد. يعترض `<Transition>` هذه العملية في التوقيت الدقيق، ويطبّق سلسلة منظّمة من **ستة أصناف CSS** (ثلاثة للدخول وثلاثة للخروج) أو يستدعي خطافات JavaScript لإدارة الحركة، ثم ينتظر انتهاء الحركة فعليًا قبل إزالة العنصر من DOM. وللقوائم المعروضة بـ`v-for` يضيف `<TransitionGroup>` دعمًا مدمجًا لحركة إعادة التموضع (`v-move`) بالاعتماد على تقنية FLIP، مع وجوب احترام تفضيل النظام `prefers-reduced-motion` للمستخدمين ذوي الحساسية للحركة.",
      "في المقابل، تواجه النوافذ المنبثقة (`Modals`) والقوائم العائمة مشكلة تقنية شهيرة: مكوّن النافذة ينتمي منطقيًا إلى مكوّن عميق داخل الشجرة (لاستقبال خصائصه وإرسال أحداثه)، لكنه بصريًا يجب أن يظهر فوق كل شيء دون أن يُقصّ بسبب `overflow: hidden` أو يتقيّد بسياق تكديس (`stacking context`) ناتج عن `transform` أو `z-index` في أحد الأسلاف. يحل `<Teleport to=\"body\">` هذا التناقض بنقل عقد DOM إلى وجهة خارجية مع بقاء العلاقة التفاعلية (`props` و`emits` و`provide/inject`) سليمة تمامًا.",
      "أما عند التبديل بين تبويبات غنية بالحالة أو خطوات نموذج متعدد المراحل باستخدام `<component :is=\"currentView\" />`، فإن Vue يدمر المكوّن السابق ويعيد إنشاءه من الصفر في كل مرة، ما يضيع مدخلات المستخدم وموضع التمرير. يتيح `<KeepAlive>` الاحتفاظ بنسخ محددة في ذاكرة تخزين مؤقت قابلة للتحكم عبر `include` و`exclude` و`max` (بسياسة LRU)، مع توفير خطافَي `onActivated` و`onDeactivated` لإدارة المؤقتات والاشتراكات أثناء وجود المكوّن في الخلفية.",
    ],
    explanationEn: [
      "Production-grade user interfaces require more than rendering the right state—they must coordinate **how state transitions visually and structurally** in the DOM without breaking stacking rules, keyboard navigation, or user input. Vue 3 ships dedicated **built-in components** tightly integrated with its renderer to solve three recurring UI architecture problems: animating enter/leave lifecycles (`<Transition>` and `<TransitionGroup>`), decoupling physical DOM placement from logical component hierarchy (`<Teleport>`), and caching live dynamic component instances across view switches (`<KeepAlive>`).",
      "Normally, toggling `v-if`, `v-show`, or `<component :is>` inserts or removes DOM nodes abruptly in a single frame. `<Transition>` intercepts those mount and unmount phases, orchestrates six predictable CSS transition classes (three for enter, three for leave) or JavaScript animation hooks, and defers DOM removal until the leave animation completes. For `v-for` collections, `<TransitionGroup>` extends this model with FLIP-based move transitions (`v-move`), while accessible apps always gate motion behind `prefers-reduced-motion`.",
      "Modals, drawers, and toast stacks introduce a structural tension: logically, the modal belongs deep inside a feature component so it can read props, emit events, and consume `inject()` values; physically, rendering it there risks clipping by `overflow: hidden` or trapping it inside an ancestor's CSS stacking context (`z-index`, `transform`, `opacity`). `<Teleport to=\"body\">` resolves this cleanly by moving only the rendered DOM output while preserving Vue's logical parent-child tree.",
      "Finally, switching tabs or multi-step wizard views via `<component :is=\"activeTab\" />` destroys and recreates each view on every switch, wiping unsaved form fields and scroll offsets. `<KeepAlive>` preserves selected component instances in an LRU cache bounded by `include`, `exclude`, and `max`, exposing `onActivated` and `onDeactivated` hooks so cached components pause background work while inactive and refresh cleanly when reactivated.",
    ],
    sections: [
      {
        title: {
          ar: "مكوّن `<Transition>` ودورة أصناف CSS الستة وأوضاع الانتقال",
          en: "`<Transition>`, the six CSS transition classes, and transition modes",
        },
        paragraphs: {
          ar: [
            "يُغلّف `<Transition>` عنصرًا واحدًا أو مكوّنًا واحدًا في كل لحظة (عبر `v-if` أو `v-else` أو `v-show` أو `<component :is>`). عند إضافة العنصر، يطبّق Vue الأصناف الثلاثة `*-enter-from` (الحالة الابتدائية قبل الإطار الأول) و`*-enter-active` (طوال مدة الحركة لتعريف `transition`) و`*-enter-to` (الحالة النهائية). وعند إزالته، يطبّق الأصناف المقابلة `*-leave-from` و`*-leave-active` و`*-leave-to`. عند تمرير `name=\"fade\"` تتحول البادئة الافتراضية `v-` إلى `fade-` مما يمنع تداخل الحركات المختلفة.",
            "عند التبديل بين عنصرين متقابلين عبر `v-if` و`v-else`، يدخل العنصر الجديد ويخرج القديم في اللحظة نفسها افتراضيًا، ما قد يسبب قفزة مؤقتة في التخطيط إذا شغلا نفس المساحة. لحل ذلك، نستخدم `mode=\"out-in\"` ليغادر العنصر القديم بالكامل أولًا ثم يدخل العنصر الجديد بسلاسة. كما تتيح خاصية `appear` تشغيل حركة الدخول عند التصيير الأولي للصفحة أيضًا، ويُفضّل دائمًا تحريك خصائص صديقة للـGPU مثل `opacity` و`transform` بدل `height` أو `top` لتجنّب إعادة حساب التخطيط (`layout thrashing`).",
          ],
          en: [
            "`<Transition>` wraps a single element or component at a time (driven by `v-if`/`v-else`, `v-show`, or `<component :is>`). On entry, Vue applies three classes in sequence: `*-enter-from` (initial state before the first frame), `*-enter-active` (applied for the entire duration to configure `transition`), and `*-enter-to` (target state). On leave, it applies `*-leave-from`, `*-leave-active`, and `*-leave-to`. Passing `name=\"fade\"` replaces the default `v-` prefix with `fade-` so animations stay scoped and composable.",
            "When swapping between two mutually exclusive branches (`v-if` / `v-else`), both elements animate simultaneously by default, which can cause layout jumps if they occupy the same box. Adding `mode=\"out-in\"` waits for the leaving element to finish before mounting the entering element. Adding `appear` applies the enter transition on initial render as well. Always prefer compositor-friendly properties (`opacity`, `transform`) over layout-triggering properties (`height`, `margin`, `top`) for 60fps smoothness.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

type StatusView = "idle" | "saved";
const status = ref<StatusView>("idle");

function toggleStatus() {
  status.value = status.value === "idle" ? "saved" : "idle";
}
</script>

<template>
  <section class="status-banner">
    <button type="button" @click="toggleStatus">
      تبديل الحالة
    </button>

    <!-- mode="out-in" prevents both paragraphs from occupying space at once -->
    <Transition name="fade-slide" mode="out-in" appear>
      <p v-if="status === 'idle'" key="idle" class="banner-text">
        بانتظار حفظ التغييرات...
      </p>
      <p v-else key="saved" class="banner-text banner-saved">
        تم حفظ الدرس بنجاح.
      </p>
    </Transition>
  </section>
</template>

<style scoped>
.fade-slide-enter-active,
.fade-slide-leave-active {
  transition: opacity 220ms ease, transform 220ms ease;
}

.fade-slide-enter-from {
  opacity: 0;
  transform: translateY(6px);
}

.fade-slide-leave-to {
  opacity: 0;
  transform: translateY(-6px);
}

@media (prefers-reduced-motion: reduce) {
  .fade-slide-enter-active,
  .fade-slide-leave-active {
    transition-duration: 0.01ms;
  }

  .fade-slide-enter-from,
  .fade-slide-leave-to {
    transform: none;
  }
}
</style>`,
          explanation: {
            ar: "نستخدم `mode=\"out-in\"` ومفاتيح صريحة (`key`) لضمان التبديل المتسلسل بين فقرتين من نفس الوسم `<p>`، مع تعطيل الإزاحة وتقليص المدة عند تفعيل `prefers-reduced-motion`.",
            en: "Using `mode=\"out-in\"` and explicit `key` attributes forces Vue to treat both `<p>` branches as distinct elements for sequential animation, while the media query honors `prefers-reduced-motion`.",
          },
          expectedOutput: `Initial render: "بانتظار حفظ التغييرات..." fades in smoothly.
After click: old text fades out upward -> new text "تم حفظ الدرس بنجاح." fades in from below.`,
        },
        table: {
          title: {
            ar: "أصناف الانتقال الستة في `<Transition name=\"fade\">` وتوقيتها",
            en: "The six CSS classes of `<Transition name=\"fade\">` and their lifecycle timing",
          },
          headers: {
            ar: ["الصنف", "المرحلة", "متى يُضاف ويُزال؟", "الاستخدام المعتاد"],
            en: ["Class", "Phase", "When added & removed", "Typical CSS rules"],
          },
          rows: [
            {
              cellsAr: [
                "`fade-enter-from`",
                "الدخول",
                "يُضاف قبل الإدراج، ويُزال في الإطار التالي مباشرةً",
                "`opacity: 0; transform: translateY(8px);`",
              ],
              cellsEn: [
                "`fade-enter-from`",
                "Enter",
                "Added before insert; removed one frame after",
                "`opacity: 0; transform: translateY(8px);`",
              ],
            },
            {
              cellsAr: [
                "`fade-enter-active`",
                "الدخول",
                "يبقى طوال مدة حركة الدخول حتى انتهائها",
                "`transition: opacity 200ms ease, transform 200ms ease;`",
              ],
              cellsEn: [
                "`fade-enter-active`",
                "Enter",
                "Applied throughout the entire enter transition",
                "`transition: opacity 200ms ease, transform 200ms ease;`",
              ],
            },
            {
              cellsAr: [
                "`fade-enter-to`",
                "الدخول",
                "يُضاف في الإطار التالي ويُزال عند انتهاء الحركة",
                "`opacity: 1; transform: translateY(0);` (غالبًا افتراضي)",
              ],
              cellsEn: [
                "`fade-enter-to`",
                "Enter",
                "Added one frame after insert; removed on finish",
                "`opacity: 1; transform: translateY(0);` (often implicit)",
              ],
            },
            {
              cellsAr: [
                "`fade-leave-from`",
                "الخروج",
                "يُضاف فور بدء الخروج ويُزال بعد إطار واحد",
                "الحالة الابتدائية قبل المغادرة",
              ],
              cellsEn: [
                "`fade-leave-from`",
                "Leave",
                "Added when leave triggers; removed one frame after",
                "Starting state before departure",
              ],
            },
            {
              cellsAr: [
                "`fade-leave-active`",
                "الخروج",
                "يبقى طوال حركة الخروج قبل حذف العنصر من DOM",
                "`transition: opacity 180ms ease;` (أو `position: absolute` في القوائم)",
              ],
              cellsEn: [
                "`fade-leave-active`",
                "Leave",
                "Active throughout leave; removed once DOM node leaves",
                "`transition: opacity 180ms ease;` (or `position: absolute` in lists)",
              ],
            },
            {
              cellsAr: [
                "`fade-leave-to`",
                "الخروج",
                "يُضاف بعد إطار واحد ويُزال عند اكتمال الخروج",
                "`opacity: 0; transform: translateY(-8px);`",
              ],
              cellsEn: [
                "`fade-leave-to`",
                "Leave",
                "Added one frame after leave starts; removed on finish",
                "`opacity: 0; transform: translateY(-8px);`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تحريك القوائم بـ`<TransitionGroup>` واحترام `prefers-reduced-motion`",
          en: "Animating lists with `<TransitionGroup>` and respecting `prefers-reduced-motion`",
        },
        paragraphs: {
          ar: [
            "بينما يدير `<Transition>` عنصرًا واحدًا في كل مرة، صُمّم `<TransitionGroup>` خصيصًا لتحريك عناصر متعددة تُصيّر عبر `v-for`. يفرض `<TransitionGroup>` قاعدتين حاسمتين: أولًا، يجب أن يمتلك كل عنصر مباشر خاصية `:key` فريدة ومستقرة (وليس فهرس المصفوفة `index` أبدًا، لأن إعادة الترتيب أو الحذف ستفسد مطابقة العناصر). ثانيًا، لا يدعم `mode` لأن العناصر تدخل وتخرج وتتحرك معًا، ويمكنه تصيير عنصر غلاف حقيقي عند تمرير `tag=\"ul\"`.",
            "الميزة الجوهرية في `<TransitionGroup>` هي الصنف السابع `*-move` الذي يطبّقه Vue تلقائيًا على العناصر التي تتغيّر مواقعها نتيجة إضافة أو حذف أو فرز عناصر أخرى. ولجعل العناصر المجاورة تنزلق بسلاسة فور حذف أحد العناصر دون انتظار انتهاء خروجه، نضبط `position: absolute` على `*-leave-active` حتى يخرج العنصر المغادر من تدفق التخطيط فورًا وتبدأ بقية العناصر بحركة `*-move`.",
            "من منظور إتاحة الوصول (`Accessibility`)، يعاني بعض المستخدمين من اضطرابات دهليزية تجعل الحركات الانتقالية الكبيرة مزعجة أو مسبّبة للدوار. لذا لا يكفي تعطيل الحركة يدويًا؛ بل يجب دائمًا احترام استعلام الوسائط القياسي `@media (prefers-reduced-motion: reduce)` بتقليص مدة الانتقال إلى `0.01ms` وإزالة التحويلات المكانية (`transform: none`)، أو قراءة التفضيل برمجيًا عبر `window.matchMedia('(prefers-reduced-motion: reduce)')` عند استخدام حركات JavaScript.",
          ],
          en: [
            "Whereas `<Transition>` animates a single active node, `<TransitionGroup>` animates collections rendered with `v-for`. It enforces two essential rules: every direct child must carry a unique, stable `:key` (never the array `index`, which breaks identity during removals or sorting), and transition `mode` props do not apply because multiple items animate concurrently. Passing `tag=\"ul\"` renders an actual semantic container element.",
            "`<TransitionGroup>` also adds a seventh class, `*-move`, automatically applied via FLIP transforms whenever remaining items shift positions after an insert, removal, or sort. To let neighboring items slide smoothly into place immediately when an item is removed, give `*-leave-active` `position: absolute` so the leaving item exits document flow while fading out.",
            "From an accessibility standpoint, motion sensitivity and vestibular disorders affect a meaningful share of users. Always guard animations with `@media (prefers-reduced-motion: reduce)`—collapsing transition durations to `0.01ms` (so `transitionend` events still fire reliably for Vue) and disabling spatial `transform` shifts—or check `window.matchMedia('(prefers-reduced-motion: reduce)')` before running JavaScript animations.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

interface StudyTask {
  id: string;
  title: string;
}

const tasks = ref<StudyTask[]>([
  { id: "t-1", title: "مراجعة أصناف Transition" },
  { id: "t-2", title: "بناء نافذة منبثقة بـTeleport" },
  { id: "t-3", title: "تفعيل KeepAlive للتبويبات" },
]);

function shuffleTasks() {
  tasks.value = [...tasks.value].reverse();
}

function removeTask(id: string) {
  tasks.value = tasks.value.filter((task) => task.id !== id);
}
</script>

<template>
  <section class="task-board">
    <button type="button" @click="shuffleTasks">عكس الترتيب</button>

    <TransitionGroup name="list" tag="ul" class="task-list">
      <li v-for="task in tasks" :key="task.id" class="task-item">
        <span>{{ task.title }}</span>
        <button type="button" @click="removeTask(task.id)">حذف</button>
      </li>
    </TransitionGroup>
  </section>
</template>

<style scoped>
.task-list {
  position: relative;
  padding: 0;
  list-style: none;
}

.list-move,
.list-enter-active,
.list-leave-active {
  transition: transform 250ms ease, opacity 250ms ease;
}

.list-enter-from,
.list-leave-to {
  opacity: 0;
  transform: translateX(16px);
}

/* Remove leaving item from layout flow so siblings glide smoothly via .list-move */
.list-leave-active {
  position: absolute;
  inset-inline: 0;
}

@media (prefers-reduced-motion: reduce) {
  .list-move,
  .list-enter-active,
  .list-leave-active {
    transition-duration: 0.01ms;
  }

  .list-enter-from,
  .list-leave-to {
    transform: none;
  }
}
</style>`,
          explanation: {
            ar: "نستخدم `tag=\"ul\"` مع مفتاح مستقر `task.id`، و`position: absolute` مع `inset-inline: 0` على `.list-leave-active` لضمان انزلاق العناصر الباقية بسلاسة، ونحترم `prefers-reduced-motion` بمدة `0.01ms` حتى يلتقط Vue حدث `transitionend`.",
            en: "Passing `tag=\"ul\"` with stable `task.id` keys, `position: absolute; inset-inline: 0` on `.list-leave-active` for smooth sibling glides, and `0.01ms` under `prefers-reduced-motion` ensures Vue's `transitionend` listener still resolves cleanly.",
          },
          expectedOutput: `Clicking "عكس الترتيب" smoothly slides items into reversed positions via .list-move.
Clicking "حذف" fades the removed row out while remaining rows glide upward without snapping.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لماذا نستخدم `0.01ms` بدل `transition: none` داخل `prefers-reduced-motion`؟",
            en: "Why use `0.01ms` instead of `transition: none` under `prefers-reduced-motion`?",
          },
          body: {
            ar: "يعتمد `<Transition>` على التقاط حدث المتصفح `transitionend` لمعرفة متى يزيل العنصر المغادر من DOM. استخدام مدة `0.01ms` يُلغي الحركة بصريًا تمامًا للمستخدم مع الحفاظ على إطلاق الحدث بشكل موثوق عبر جميع المتصفحات، دون ترك عناصر عالقة.",
            en: "Vue's `<Transition>` listens for `transitionend` events to know when to complete leave cleanup. Setting `transition-duration: 0.01ms` removes visible motion while keeping transition lifecycle events deterministic across browsers.",
          },
        },
      },
      {
        title: {
          ar: "نقل النوافذ المنبثقة والأدراج بـ`<Teleport to=\"body\">` مع إدارة التركيز ومفتاح `Escape`",
          en: "Accessible modals and drawers with `<Teleport to=\"body\">`, focus management, and `Escape`",
        },
        paragraphs: {
          ar: [
            "ينقل `<Teleport to=\"body\">` العقد المصيّرة داخل فتحته إلى نهاية العنصر `<body>` (أو أي محدد CSS موجود مسبقًا في DOM مثل `#modal-root`) مع إبقاء المكوّن مرتبطًا منطقيًا بمكوّنه الأب في شجرة Vue. يضمن ذلك عدم قص النافذة المنبثقة (`Modal`) أو الدرج الجانبي (`Drawer`) بسبب حاويات تحتوي على `overflow: hidden` أو `transform` أو `z-index` منخفض. كما توفّر Vue 3.5 خاصية `defer` التي تؤجّل حل وجهة النقل إلى ما بعد اكتمال دورة التصيير الحالية إذا كان العنصر الهدف يُصيّر داخل نفس الشجرة، بالإضافة إلى خاصية `:disabled` لتعطيل النقل شرطيًا (مثل العرض المضمّن على الشاشات الصغيرة).",
            "لكن نقل النافذة إلى `<body>` وحده لا يجعلها قابلة للوصول! تتطلب النافذة المنبثقة السليمة (`role=\"dialog\"` و`aria-modal=\"true\"` و`aria-labelledby`) أربعة سلوكيات أساسية: حفظ العنصر الذي كان يحمل التركيز قبل الفتح (`document.activeElement`)، ونقل التركيز برمجيًا إلى داخل النافذة بعد `nextTick()`، والاستماع لمفتاح `Escape` لإغلاق النافذة وإيقاف تمرير الخلفية، ثم **إعادة التركيز إلى العنصر الأصلي وتنظيف مستمعي الأحداث وقفل التمرير** عند الإغلاق أو عند تدمير المكوّن (`onBeforeUnmount`).",
          ],
          en: [
            "`<Teleport to=\"body\">` moves its rendered DOM nodes to `<body>` (or any existing CSS selector such as `#modal-root`) while keeping the component logically anchored to its parent in Vue's component tree. This prevents modals and drawers from being clipped by ancestor `overflow: hidden` rules or trapped inside local CSS stacking contexts. Vue 3.5 also adds the `defer` attribute, allowing `<Teleport>` to resolve a target container mounted later in the same render cycle, alongside `:disabled` for responsive inline fallbacks.",
            "Teleporting DOM markup alone does not make a modal accessible. A compliant dialog (`role=\"dialog\"`, `aria-modal=\"true\"`, `aria-labelledby`) requires four behaviors: capturing `document.activeElement` before opening, moving focus inside the dialog after `nextTick()`, closing on `Escape` while locking background scroll, and **restoring focus, removing global listeners, and unlocking body scroll** both on close and inside `onBeforeUnmount`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { nextTick, onBeforeUnmount, useId, useTemplateRef, watch } from "vue";

const { open, title } = defineProps<{
  open: boolean;
  title: string;
}>();

const emit = defineEmits<{
  close: [];
}>();

const titleId = useId();
const dialogRef = useTemplateRef<HTMLElement>("dialogRef");
let previouslyFocused: HTMLElement | null = null;
let previousOverflow = "";

function onKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    event.preventDefault();
    emit("close");
  }
}

function cleanupOverlay() {
  window.removeEventListener("keydown", onKeydown);
  document.body.style.overflow = previousOverflow;
  previouslyFocused?.focus();
  previouslyFocused = null;
}

watch(
  () => open,
  async (isOpen) => {
    if (isOpen) {
      previouslyFocused = document.activeElement as HTMLElement | null;
      previousOverflow = document.body.style.overflow;
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", onKeydown);
      await nextTick();
      dialogRef.value?.focus();
    } else {
      cleanupOverlay();
    }
  },
);

// Always clean up if the parent unmounts while the modal is open
onBeforeUnmount(() => {
  if (open) cleanupOverlay();
});
</script>

<template>
  <Teleport to="body">
    <Transition name="modal">
      <div v-if="open" class="modal-backdrop" @click.self="emit('close')">
        <div
          ref="dialogRef"
          role="dialog"
          aria-modal="true"
          :aria-labelledby="titleId"
          tabindex="-1"
          class="modal-panel"
        >
          <header class="modal-header">
            <h2 :id="titleId">{{ title }}</h2>
            <button type="button" aria-label="إغلاق النافذة" @click="emit('close')">
              ×
            </button>
          </header>
          <div class="modal-body">
            <slot />
          </div>
        </div>
      </div>
    </Transition>
  </Teleport>
</template>`,
          explanation: {
            ar: "نجمع بين `<Teleport to=\"body\">` و`<Transition>` و`useId()` و`useTemplateRef()` في Vue 3.5. يحفظ المكوّن العنصر المركّز سابقًا ويستعيده مع إزالة مستمع `keydown` وإلغاء قفل `overflow` سواء أُغلقت النافذة طبيعيًا أم دُمّر الأب فجأةً.",
            en: "Combines `<Teleport to=\"body\">`, `<Transition>`, and Vue 3.5's `useId()` and `useTemplateRef()`. The dialog captures and restores focus, unlocks `body` scroll, and removes its `keydown` listener on both normal close and sudden parent unmount.",
          },
          expectedOutput: `Modal renders directly inside <body>, focuses the dialog panel, closes on Escape or backdrop click, and restores focus to the trigger button.`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان وسلامة تنظيف النوافذ المنقولة (`Safe Modal Cleanup`)",
            en: "Safe modal cleanup and preventing UI lockout",
          },
          body: {
            ar: "إذا انتقل المستخدم إلى مسار آخر (مثل انتهاء جلسة الدخول وإعادة التوجيه) بينما النافذة المنقولة مفتوحة، فلن يُطلق مراقب `open` حالة الإغلاق قبل تدمير المكوّن. إهمال `onBeforeUnmount()` يترك `document.body.style.overflow = 'hidden'` ومستمعي `window` نشطين، مما يسبّب تسرّبًا للذاكرة أو تجميد تمرير التطبيق بالكامل. احرص دائمًا على دالة تنظيف حتمية مُختبرة عند كل من الإغلاق و`onBeforeUnmount`.",
            en: "If a route navigation or session timeout unmounts the parent component while a teleported modal is open, the `open` watcher never transitions to `false`. Omitting `onBeforeUnmount()` leaves `document.body.style.overflow = 'hidden'` and dangling `window` listeners active, leaking memory or locking page scroll. Always centralize cleanup and invoke it on both close and unmount.",
          },
        },
      },
      {
        title: {
          ar: "حفظ حالة المكوّنات الديناميكية بـ`<KeepAlive>` مع `include`/`max` و`onActivated`/`onDeactivated`",
          en: "Caching dynamic components with `<KeepAlive>`, `include`/`max`, and `onActivated`/`onDeactivated`",
        },
        paragraphs: {
          ar: [
            "يحتفظ `<KeepAlive>` بنسخ المكوّنات غير النشطة داخل ذاكرة مؤقتة بدلاً من تدميرها عند تبديل `<component :is=\"currentTab\" />`. لكن التخزين المؤقت غير المقيّد خطير على الذاكرة في التطبيقات الكبيرة؛ لذلك يوفّر `<KeepAlive>` ثلاث خصائص تحكّم أساسية: `include` لتحديد أسماء المكوّنات المسموح بحفظها (نص مفصول بفواصل أو تعبير نمطي `RegExp` أو مصفوفة)، و`exclude` لاستثناء مكوّنات معينة، و`max` لتحديد السقف الأقصى لعدد النسخ المحفوظة بحيث تُطرد النسخة الأقدم استخدامًا تلقائيًا وفق خوارزمية **LRU (`Least Recently Used`)**.",
            "يُطابق `<KeepAlive>` المكوّنات بناءً على خاصية `name` الخاصة بكل مكوّن. في Vue 3.2.34+ يستنتج `<script setup>` اسم المكوّن تلقائيًا من اسم الملف (مثلاً `NotesTab.vue` يُصبح `NotesTab`)، كما يمكنك تعيينه صراحةً بـ`defineOptions({ name: 'NotesTab' })`. وعندما يُحفظ مكوّن داخل `<KeepAlive>`، فإن `onMounted` يعمل مرةً واحدة فقط عند الإنشاء الأول، بينما يعمل `onActivated()` في كل مرة يُعاد فيها عرض المكوّن، ويعمل `onDeactivated()` عند إخفائه مؤقتًا في الذاكرة — وهو المكان المثالي لإيقاف المؤقتات (`setInterval`) أو طلبات التحديث الدوري واستئنافها عند العودة.",
          ],
          en: [
            "`<KeepAlive>` caches inactive component instances instead of destroying them when `<component :is=\"currentTab\" />` switches views. Because unbounded caching can inflate memory in large apps, `<KeepAlive>` provides three controls: `include` (comma-separated string, `RegExp`, or array of component names to cache), `exclude` (names to never cache), and `max` (maximum cached instances evicted with a **Least Recently Used (LRU)** policy).",
            "`<KeepAlive>` matches components by their `name` option. In `<script setup>`, Vue infers the name from the filename automatically, or you can declare it explicitly via `defineOptions({ name: 'NotesTab' })`. For cached components, `onMounted` runs only once upon initial creation; subsequent visits invoke `onActivated()`, and switching away invokes `onDeactivated()`—the ideal hooks for pausing timers, subscriptions, or polling while hidden and refreshing stale data upon re-entry.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onActivated, onDeactivated, ref } from "vue";

defineOptions({ name: "LiveQuizDraftTab" });

const draftAnswer = ref("");
const activeSeconds = ref(0);
let timerId: number | null = null;

function startTimer() {
  if (timerId !== null) return;
  timerId = window.setInterval(() => {
    activeSeconds.value += 1;
  }, 1000);
}

function stopTimer() {
  if (timerId === null) return;
  window.clearInterval(timerId);
  timerId = null;
}

// Runs on initial mount AND every time this cached tab becomes active again
onActivated(() => {
  startTimer();
});

// Pauses background work while the component stays cached in KeepAlive
onDeactivated(() => {
  stopTimer();
});
</script>

<template>
  <section class="draft-tab">
    <p>الوقت النشط في هذا التبويب: {{ activeSeconds }} ثانية</p>
    <textarea
      v-model="draftAnswer"
      rows="4"
      placeholder="اكتب مسودتك هنا؛ ستبقى محفوظة عند التنقل بين التبويبات"
    />
  </section>
</template>`,
          explanation: {
            ar: "نصرّح باسم المكوّن عبر `defineOptions({ name: 'LiveQuizDraftTab' })` ليتطابق مع `include` في `<KeepAlive :include=\"['LiveQuizDraftTab']\" :max=\"4\">`. يتوقف العداد عند الانتقال لتبويب آخر بفضل `onDeactivated` وتبقى قيمة `draftAnswer` محفوظة في الذاكرة.",
            en: "Declaring `defineOptions({ name: 'LiveQuizDraftTab' })` makes the component match `<KeepAlive :include=\"['LiveQuizDraftTab']\" :max=\"4\">`. `onDeactivated` pauses the interval while hidden, and `draftAnswer` stays intact across tab switches.",
          },
          expectedOutput: `Switching away pauses activeSeconds; returning resumes counting and preserves textarea input.`,
        },
        table: {
          title: {
            ar: "دورة الحياة بين المكوّن العادي والمكوّن المحفوظ داخل `<KeepAlive>`",
            en: "Lifecycle comparison: standard vs. `<KeepAlive>`-cached components",
          },
          headers: {
            ar: ["الحدث", "مكوّن عادي (دون KeepAlive)", "مكوّن محفوظ داخل KeepAlive"],
            en: ["Event", "Standard component", "`<KeepAlive>`-cached component"],
          },
          rows: [
            {
              cellsAr: [
                "الدخول الأول",
                "`onMounted`",
                "`onMounted` ثم `onActivated`",
              ],
              cellsEn: [
                "First display",
                "`onMounted`",
                "`onMounted` then `onActivated`",
              ],
            },
            {
              cellsAr: [
                "التبديل لمكوّن آخر",
                "`onBeforeUnmount` -> `onUnmounted` (تضيع الحالة)",
                "`onDeactivated` (تبقى الحالة محفوظة)",
              ],
              cellsEn: [
                "Switch away",
                "`onBeforeUnmount` -> `onUnmounted` (state lost)",
                "`onDeactivated` (state preserved in cache)",
              ],
            },
            {
              cellsAr: [
                "العودة للمكوّن",
                "إنشاء جديد و`onMounted` من الصفر",
                "`onActivated` فقط (استرجاع من الذاكرة)",
              ],
              cellsEn: [
                "Return to view",
                "Fresh instance & `onMounted` from scratch",
                "`onActivated` only (restored from cache)",
              ],
            },
            {
              cellsAr: [
                "تجاوز حد `max` (LRU)",
                "غير منطبق",
                "`onBeforeUnmount` -> `onUnmounted` للنسخة الأقدم",
              ],
              cellsEn: [
                "Exceeding `max` (LRU)",
                "Not applicable",
                "`onBeforeUnmount` -> `onUnmounted` on oldest instance",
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
          ar: "استخدام فهرس المصفوفة (`index`) كمفتاح داخل `<TransitionGroup>`",
          en: "Using array `index` as `:key` inside `<TransitionGroup>`",
        },
        body: {
          ar: "عند حذف عنصر من منتصف قائمة تعتمد على `:key=\"index\"`، يعتقد Vue أن العنصر الأخير هو الذي حُذف بينما تغيّرت نصوص العناصر السابقة، فتتحرك العناصر الخطأ وتفشل حركة `v-move`. استخدم دائمًا معرفًا فريدًا ومستقرًا مثل `item.id`.",
          en: "Deleting an item from the middle of a list keyed by `index` tricks Vue into animating the last row out while mutating text in place, breaking `v-move`. Always bind a stable, unique identifier such as `item.id`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `max` أو إبقاء المؤقتات تعمل داخل `<KeepAlive>`",
          en: "Omitting `max` or leaving intervals running inside `<KeepAlive>`",
        },
        body: {
          ar: "تغليف مكوّنات كثيرة داخل `<KeepAlive>` دون تحديد `include` و`max` قد يراكم عشرات النسخ الحية في الذاكرة. كما أن المؤقتات والاشتراكات المبدوءة في `onMounted` تواصل العمل في الخلفية ما لم تُوقفها في `onDeactivated` وتستأنفها في `onActivated`.",
          en: "Wrapping unbounded views in `<KeepAlive>` without `include` and `max` retains stale instances in memory. Likewise, intervals or WebSocket subscriptions started in `onMounted` keep firing in the background unless paused in `onDeactivated` and resumed in `onActivated`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مكدّس إشعارات متحرّك يحترم `prefers-reduced-motion`",
          en: "Exercise 1: Animated toast stack respecting `prefers-reduced-motion`",
        },
        prompt: {
          ar: "ابنِ مكوّن `ToastStack.vue` ينقل قائمة إشعارات إلى `<body>` عبر `<Teleport to=\"body\">` ويحرّك دخول وخروج وإعادة ترتيب الإشعارات عبر `<TransitionGroup>`.",
          en: "Build a `ToastStack.vue` component that teleports a notification list to `<body>` with `<Teleport to=\"body\">` and animates insertion, dismissal, and repositioning using `<TransitionGroup>`.",
        },
        requirements: {
          ar: [
            "استقبال مصفوفة `toasts` من نوع `{ id: string; message: string }[]` عبر `defineProps` وإطلاق حدث `dismiss` يحمل `id: string`.",
            "استخدام `<Teleport to=\"body\">` و`<TransitionGroup name=\"toast\" tag=\"ul\">` مع `:key=\"toast.id\"`.",
            "إضافة `role=\"status\"` و`aria-live=\"polite\"` على حاوية الإشعارات، واحترام `@media (prefers-reduced-motion: reduce)`.",
          ],
          en: [
            "Accept `toasts: Array<{ id: string; message: string }>` via `defineProps` and emit `dismiss` with `[id: string]`.",
            "Combine `<Teleport to=\"body\">` and `<TransitionGroup name=\"toast\" tag=\"ul\">` keyed by `toast.id`.",
            "Add `role=\"status\"` and `aria-live=\"polite\"` on the stack and honor `@media (prefers-reduced-motion: reduce)`.",
          ],
        },
        hint: {
          ar: "ضع `position: absolute` على `.toast-leave-active` مع عرض مناسب لتنزلق الإشعارات الباقية فور إغلاق أحدها.",
          en: "Apply `position: absolute` to `.toast-leave-active` so remaining toasts slide smoothly as soon as one starts leaving.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
export interface ToastItem {
  id: string;
  message: string;
}

const { toasts } = defineProps<{
  toasts: ToastItem[];
}>();

const emit = defineEmits<{
  dismiss: [id: string];
}>();
</script>

<template>
  <Teleport to="body">
    <div class="toast-region" role="status" aria-live="polite">
      <TransitionGroup name="toast" tag="ul" class="toast-list">
        <li v-for="toast in toasts" :key="toast.id" class="toast-card">
          <span>{{ toast.message }}</span>
          <button
            type="button"
            aria-label="إغلاق الإشعار"
            @click="emit('dismiss', toast.id)"
          >
            ×
          </button>
        </li>
      </TransitionGroup>
    </div>
  </Teleport>
</template>

<style scoped>
.toast-region {
  position: fixed;
  inset-block-end: 1rem;
  inset-inline-end: 1rem;
  z-index: 60;
  width: min(22rem, calc(100vw - 2rem));
}

.toast-list {
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 0;
  margin: 0;
  list-style: none;
}

.toast-move,
.toast-enter-active,
.toast-leave-active {
  transition: transform 220ms ease, opacity 220ms ease;
}

.toast-enter-from,
.toast-leave-to {
  opacity: 0;
  transform: translateY(10px);
}

.toast-leave-active {
  position: absolute;
  inset-inline: 0;
}

@media (prefers-reduced-motion: reduce) {
  .toast-move,
  .toast-enter-active,
  .toast-leave-active {
    transition-duration: 0.01ms;
  }

  .toast-enter-from,
  .toast-leave-to {
    transform: none;
  }
}
</style>`,
          explanation: {
            ar: "تُصيّر الإشعارات في `<body>` لتتجنّب القص، وتُعلن لقارئات الشاشة عبر `aria-live=\"polite\"`، وتستخدم خصائص منطقية (`inset-inline-end`) لتعمل في RTL وLTR.",
            en: "Toasts teleport to `<body>` to escape clipping, announce updates via `aria-live=\"polite\"`, and use logical CSS positioning (`inset-inline-end`) so they adapt cleanly to RTL and LTR.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: محوّل تبويبات مع `<KeepAlive>` و`<Transition mode=\"out-in\">`",
          en: "Exercise 2: Tab switcher combining `<KeepAlive>` and `<Transition mode=\"out-in\">`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا يبدّل بين ثلاثة تبويبات (`NotesEditor` و`CodeScratchpad` و`SummaryView`) بحيث يحفظ فقط أول تبويبين في `<KeepAlive>` بحد أقصى `max=\"2\"` مع انتقال سلس `out-in`.",
          en: "Create a component switching between three tabs (`NotesEditor`, `CodeScratchpad`, and `SummaryView`) that caches only the first two in `<KeepAlive>` with `max=\"2\"` and a smooth `out-in` transition.",
        },
        requirements: {
          ar: [
            "ترتيب التداخل الصحيح: `<Transition name=\"tab\" mode=\"out-in\">` خارج `<KeepAlive>` ثم `<component :is=\"activeComponent\" />` داخلهما.",
            "استخدام `:include=\"['NotesEditor', 'CodeScratchpad']\"` و`:max=\"2\"` على `<KeepAlive>` حتى يُعاد تصيير `SummaryView` ببيانات حديثة في كل مرة.",
            "توفير أزرار تبويب قابلة للوصول مع `role=\"tablist\"` و`role=\"tab\"` و`:aria-selected`.",
          ],
          en: [
            "Nest in the proper order: `<Transition name=\"tab\" mode=\"out-in\">` wrapping `<KeepAlive>` wrapping `<component :is=\"activeComponent\" />`.",
            "Configure `:include=\"['NotesEditor', 'CodeScratchpad']\"` and `:max=\"2\"` on `<KeepAlive>` so `SummaryView` always renders fresh.",
            "Render accessible tab controls with `role=\"tablist\"`, `role=\"tab\"`, and `:aria-selected`.",
          ],
        },
        hint: {
          ar: "تذكّر أن `<Transition>` يتوقّع طفلًا واحدًا؛ تغليفه لـ`<KeepAlive>` الذي يغلّف بدوره `<component :is>` هو النمط الموصى به رسميًا في وثائق Vue.",
          en: "`<Transition>` expects a single child; nesting `<KeepAlive>` inside `<Transition>` around `<component :is>` is Vue's officially recommended composition.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { computed, shallowRef, type Component } from "vue";
import NotesEditor from "./NotesEditor.vue";
import CodeScratchpad from "./CodeScratchpad.vue";
import SummaryView from "./SummaryView.vue";

type TabId = "notes" | "scratchpad" | "summary";

const tabs: { id: TabId; label: string; component: Component }[] = [
  { id: "notes", label: "الملاحظات", component: NotesEditor },
  { id: "scratchpad", label: "مسودة الشيفرة", component: CodeScratchpad },
  { id: "summary", label: "الملخص الحي", component: SummaryView },
];

const activeTabId = shallowRef<TabId>("notes");
const activeComponent = computed(
  () => tabs.find((tab) => tab.id === activeTabId.value)?.component ?? NotesEditor,
);
</script>

<template>
  <section class="workspace-tabs">
    <div role="tablist" aria-label="تبويبات الدرس" class="tab-bar">
      <button
        v-for="tab in tabs"
        :key="tab.id"
        type="button"
        role="tab"
        :aria-selected="activeTabId === tab.id"
        @click="activeTabId = tab.id"
      >
        {{ tab.label }}
      </button>
    </div>

    <Transition name="tab-fade" mode="out-in">
      <KeepAlive :include="['NotesEditor', 'CodeScratchpad']" :max="2">
        <component :is="activeComponent" />
      </KeepAlive>
    </Transition>
  </section>
</template>`,
          explanation: {
            ar: "يُحفظ التبويبان التحريريان فقط في الذاكرة المؤقتة بينما يُعاد إنشاء `SummaryView` عند كل زيارة، ويضمن `mode=\"out-in\"` انتقالًا نظيفًا دون تداخل.",
            en: "Only the two editor tabs stay cached while `SummaryView` refreshes on every visit, and `mode=\"out-in\"` guarantees non-overlapping transitions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يدير `<Transition>` ستة أصناف CSS لدخول وخروج عنصر واحد، ويمنع `mode=\"out-in\"` تداخل العناصر المتبادلة بصريًا.",
      "يتطلب `<TransitionGroup>` مفاتيح فريدة ومستقرة (وليس `index`)، ويتيح حركة `*-move` مع `position: absolute` على `*-leave-active`.",
      "احترم دائمًا `@media (prefers-reduced-motion: reduce)` بتقليص المدة إلى `0.01ms` وإلغاء الإزاحات المكانية.",
      "ينقل `<Teleport to=\"body\">` DOM النافذة المنبثقة خارج سياقات القص، لكنه يتطلب إدارة التركيز و`Escape` وتنظيفًا حتميًا في `onBeforeUnmount`.",
      "قيّد `<KeepAlive>` باستخدام `include` و`max` (LRU)، واستخدم `onActivated` و`onDeactivated` لإيقاف العمل الخلفي للمكوّنات المخزّنة مؤقتًا.",
    ],
    takeawaysEn: [
      "`<Transition>` orchestrates six CSS enter/leave classes for a single element; `mode=\"out-in\"` prevents overlapping branch transitions.",
      "`<TransitionGroup>` requires unique, stable `:key` values (never `index`) and enables smooth `*-move` glides alongside `position: absolute` on `*-leave-active`.",
      "Always respect `@media (prefers-reduced-motion: reduce)` by collapsing durations to `0.01ms` and disabling spatial transforms.",
      "`<Teleport to=\"body\">` solves clipping and stacking contexts, but still requires focus management, `Escape` handling, and guaranteed `onBeforeUnmount` cleanup.",
      "Bound `<KeepAlive>` with `include` and `max` (LRU eviction) and use `onActivated`/`onDeactivated` to pause background work while inactive.",
    ],
    glossary: [
      {
        term: "<Transition>",
        definition: {
          ar: "مكوّن مدمج في Vue يطبّق حركات الدخول والخروج عبر أصناف CSS أو خطافات JavaScript على عنصر أو مكوّن واحد.",
          en: "A Vue built-in component applying CSS classes or JavaScript hooks to animate a single element or component entering or leaving.",
        },
      },
      {
        term: "<TransitionGroup>",
        definition: {
          ar: "مكوّن مدمج لتحريك إدراج وحذف وإعادة ترتيب عناصر قائمة `v-for` مع دعم حركة `*-move`.",
          en: "A built-in component for animating insertions, removals, and FLIP-powered reordering (`*-move`) of `v-for` lists.",
        },
      },
      {
        term: "<Teleport>",
        definition: {
          ar: "مكوّن مدمج ينقل ناتج DOM لقالب فرعي إلى حاوية أخرى في الصفحة (مثل `body`) دون كسر تسلسل مكوّنات Vue المنطقي.",
          en: "A built-in component that renders a template subtree into another DOM target (such as `body`) while preserving logical component ancestry.",
        },
      },
      {
        term: "<KeepAlive>",
        definition: {
          ar: "مكوّن مدمج يحتفظ بنسخ المكوّنات الديناميكية في ذاكرة مؤقتة (LRU) بدلاً من تدميرها عند التبديل.",
          en: "A built-in component that caches dynamic component instances in an LRU cache rather than destroying them on switch.",
        },
      },
      {
        term: "onActivated / onDeactivated",
        definition: {
          ar: "خطافا دورة حياة يُستدعيان عند إظهار أو إخفاء مكوّن محفوظ داخل `<KeepAlive>` لإدارة المؤقتات والاشتراكات.",
          en: "Lifecycle hooks invoked when a `<KeepAlive>`-cached component is inserted into or removed from the active DOM.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref, useId, useTemplateRef, watch } from "vue";

const isModalOpen = ref(false);
const activePanel = ref<"notes" | "preview">("notes");
const titleId = useId();
const modalRef = useTemplateRef<HTMLElement>("modalRef");
let openerEl: HTMLElement | null = null;

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    isModalOpen.value = false;
  }
}

function releaseModal() {
  window.removeEventListener("keydown", handleKeydown);
  document.body.style.overflow = "";
  openerEl?.focus();
  openerEl = null;
}

watch(isModalOpen, async (open) => {
  if (open) {
    openerEl = document.activeElement as HTMLElement | null;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeydown);
    await nextTick();
    modalRef.value?.focus();
  } else {
    releaseModal();
  }
});

onBeforeUnmount(() => {
  if (isModalOpen.value) releaseModal();
});
</script>

<template>
  <main class="demo-shell">
    <div class="toolbar">
      <button type="button" @click="activePanel = 'notes'">الملاحظات</button>
      <button type="button" @click="activePanel = 'preview'">المعاينة</button>
      <button type="button" @click="isModalOpen = true">فتح الدليل المختصر</button>
    </div>

    <Transition name="fade" mode="out-in">
      <section v-if="activePanel === 'notes'" key="notes">
        <h3>ملاحظات الدرس</h3>
        <p>تتبدل اللوحات بتسلسل نظيف عبر mode="out-in".</p>
      </section>
      <section v-else key="preview">
        <h3>معاينة سريعة</h3>
        <p>لا يحدث تداخل بين اللوحة المغادرة واللوحة الداخلة.</p>
      </section>
    </Transition>

    <Teleport to="body">
      <Transition name="fade">
        <div v-if="isModalOpen" class="backdrop" @click.self="isModalOpen = false">
          <div
            ref="modalRef"
            role="dialog"
            aria-modal="true"
            :aria-labelledby="titleId"
            tabindex="-1"
            class="dialog"
          >
            <h2 :id="titleId">إرشادات الحركة وإتاحة الوصول</h2>
            <p>اضغط Escape أو زر الإغلاق لاستعادة التركيز إلى الزر الأصلي.</p>
            <button type="button" @click="isModalOpen = false">إغلاق</button>
          </div>
        </div>
      </Transition>
    </Teleport>
  </main>
</template>`,
    quiz: [
      {
        questionAr:
          "ما الفائدة العملية من إضافة `mode=\"out-in\"` إلى `<Transition>` عند التبديل بين عنصرين بـ`v-if` و`v-else`؟",
        questionEn:
          "What is the practical benefit of adding `mode=\"out-in\"` to `<Transition>` when toggling between `v-if` and `v-else` branches?",
        optionsAr: [
          "يجبر العنصرين على الدخول معًا في الإطار نفسه لتسريع العرض.",
          "ينتظر انتهاء حركة خروج العنصر الحالي أولًا قبل بدء دخول العنصر الجديد، مما يمنع تداخلهما في التخطيط.",
          "يعطّل حركة الدخول تلقائيًا عند تفعيل `prefers-reduced-motion`.",
          "يحفظ حالة العنصر المغادر في الذاكرة المؤقتة بدلًا من `<KeepAlive>`.",
        ],
        optionsEn: [
          "Forces both elements to animate simultaneously in the same frame.",
          "Waits for the leaving element to finish before animating the entering element, preventing layout overlap.",
          "Automatically disables enter transitions when `prefers-reduced-motion` is enabled.",
          "Caches the leaving component instance in memory instead of using `<KeepAlive>`.",
        ],
        answer: 1,
        explanationAr:
          "يقوم `mode=\"out-in\"` بتسلسل الانتقال بحيث يغادر العنصر القديم بالكامل قبل إدراج العنصر الجديد، مما يمنع القفزات البصرية في التخطيط.",
        explanationEn:
          "`mode=\"out-in\"` sequences the transition so the leaving element finishes completely before the entering element mounts, avoiding layout overlap.",
      },
      {
        questionAr:
          "لماذا يجب استخدام مفتاح فريد مستقر (مثل `item.id`) بدل فهرس المصفوفة (`index`) داخل `<TransitionGroup>`؟",
        questionEn:
          "Why must `<TransitionGroup>` children use a unique stable `:key` (such as `item.id`) instead of the array `index`?",
        optionsAr: [
          "لأن Vue يرفض ترجمة القالب برمجيًا عند استخدام `index`.",
          "لأن حذف أو إعادة ترتيب العناصر يغيّر الفهارس، فيُخطئ Vue في مطابقة هوية العناصر وتفشل حركات الخروج و`v-move`.",
          "لأن `index` لا يعمل مع خاصية `tag=\"ul\"`.",
          "لأن `<TransitionGroup>` يقبل مفاتيح نصية فقط ولا يقبل أرقامًا.",
        ],
        optionsEn: [
          "Because Vue's template compiler rejects numeric keys.",
          "Because removals or reordering shift indices, causing Vue to misidentify nodes and break leave/`v-move` animations.",
          "Because `index` is incompatible with `tag=\"ul\"`.",
          "Because `<TransitionGroup>` only accepts string keys.",
        ],
        answer: 1,
        explanationAr:
          "يعتمد `<TransitionGroup>` على `:key` لتتبّع موقع كل عنصر قبل التغيير وبعده (FLIP). إذا كان المفتاح هو `index` تتطابق العقد الخطأ وتضطرب الحركة.",
        explanationEn:
          "`<TransitionGroup>` tracks each item's before/after coordinates by `:key`. Shifting indices breaks node identity and corrupts leave and `v-move` transitions.",
      },
      {
        questionAr:
          "عند استخدام `<Teleport to=\"body\">` لنقل نافذة منبثقة من مكوّن ابن عميق، ماذا يحدث لـ`props` و`emits` و`inject()` الخاصة بالنافذة؟",
        questionEn:
          "When `<Teleport to=\"body\">` renders a modal from a deeply nested child component, what happens to its `props`, `emits`, and `inject()` bindings?",
        optionsAr: [
          "تنقطع جميعها ويجب استبدالها بمتجر Pinia عام.",
          "تبقى `props` فقط، بينما لا تصل الأحداث `emits` إلى المكوّن الأب.",
          "تبقى العلاقة المنطقية في شجرة مكوّنات Vue سليمة تمامًا، ويتغيّر موقع التصيير في DOM فقط.",
          "تنتقل النافذة لتصبح ابنًا منطقيًا لمكوّن الجذر `App.vue` وتفقد `inject()` المحلي.",
        ],
        optionsEn: [
          "They all disconnect and must be replaced with a global Pinia store.",
          "Only `props` continue working; emitted events no longer reach the parent.",
          "Vue's logical parent-child tree stays completely intact; only the physical DOM placement changes.",
          "The modal is reparented under `App.vue` and loses local `inject()` providers.",
        ],
        answer: 2,
        explanationAr:
          "يغيّر `<Teleport>` مكان إدراج عقد DOM فقط، بينما تبقى شجرة المكوّنات المنطقية في Vue كما هي، فتعمل `props` و`emits` و`provide/inject` بشكل طبيعي.",
        explanationEn:
          "`<Teleport>` changes only where DOM nodes are mounted; the logical Vue component hierarchy—including `props`, `emits`, and `provide/inject`—remains unchanged.",
      },
      {
        questionAr:
          "لديك مكوّن تبويب محفوظ داخل `<KeepAlive :max=\"3\">` ويُشغّل عدادًا دوريًا (`setInterval`). أي خطافَين يجب استخدامهما لإيقاف العداد عند مغادرة التبويب واستئنافه عند العودة؟",
        questionEn:
          "A tab component cached inside `<KeepAlive :max=\"3\">` runs a periodic `setInterval`. Which pair of lifecycle hooks should pause it when leaving the tab and resume it when returning?",
        optionsAr: [
          "`onMounted` و`onUnmounted` فقط.",
          "`onBeforeUpdate` و`onUpdated`.",
          "`onActivated` و`onDeactivated`.",
          "`onRenderTracked` و`onRenderTriggered`.",
        ],
        optionsEn: [
          "`onMounted` and `onUnmounted` only.",
          "`onBeforeUpdate` and `onUpdated`.",
          "`onActivated` and `onDeactivated`.",
          "`onRenderTracked` and `onRenderTriggered`.",
        ],
        answer: 2,
        explanationAr:
          "لا يُستدعى `onUnmounted` عند إخفاء مكوّن محفوظ في `<KeepAlive>`، بل يُستدعى `onDeactivated` عند الإخفاء و`onActivated` عند كل إعادة تفعيل.",
        explanationEn:
          "Cached `<KeepAlive>` components do not unmount on switch; instead `onDeactivated` runs when hidden and `onActivated` runs every time the instance becomes active again.",
      },
    ],
  },
  {
    slug: "vue-custom-directives-plugins",
    titleAr: "التوجيهات المخصصة والإضافات `Plugins`",
    titleEn: "Custom directives and plugins",
    summaryAr:
      "فهم متى وكيف نستخدم التوجيهات المخصّصة (`Custom Directives`) للوصول المباشر منخفض المستوى إلى DOM (مثل `v-focus`) عبر خطافات `mounted` و`updated` و`unmounted`، ومعايير تفضيل المكوّنات والـComposables عليها، وبناء إضافات Vue مطبّعة بالكامل (`Typed Plugins`) مع `app.use()` و`InjectionKey`، وتجنّب ثغرات XSS عبر منع استخدام `innerHTML` داخل التوجيهات.",
    summaryEn:
      "Understanding when and how to author custom directives for low-level DOM access (such as `v-focus`) using `mounted`, `updated`, and `unmounted` hooks; knowing when to prefer components and composables instead; authoring strictly typed Vue plugins with `app.use()` and `InjectionKey`; and preventing DOM-based XSS by never using `innerHTML` inside directives.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/reusability/custom-directives.html",
    prerequisitesAr: [
      "إتقان `<script setup lang=\"ts\">`، والـComposables، و`provide`/`inject` مع `InjectionKey<T>`.",
      "فهم واجهات DOM القياسية في المتصفح (مثل `HTMLElement` و`addEventListener` و`textContent`).",
      "معرفة أساسية بتطبيق Vue الجذري `createApp()` في `main.ts`.",
    ],
    prerequisitesEn: [
      "Solid command of `<script setup lang=\"ts\">`, composables, and typed `provide`/`inject` with `InjectionKey<T>`.",
      "Familiarity with standard browser DOM APIs (`HTMLElement`, `addEventListener`, `textContent`).",
      "Basic understanding of Vue's application bootstrap via `createApp()` in `main.ts`.",
    ],
    objectivesAr: [
      "إنشاء توجيهات مخصّصة مطبّعة محليًا داخل `<script setup>` (مثل `const vFocus`) وعالميًا عبر `app.directive()`.",
      "إتقان خطافات دورة حياة التوجيه (`mounted` و`updated` و`unmounted`) ومعاملاتها (`el` و`binding` و`vnode` و`prevVnode`).",
      "التمييز المعماري الدقيق بين الحالات التي تتطلب توجيهًا مخصّصًا والحالات التي يُفضّل فيها استخدام مكوّن أو Composable.",
      "تأليف إضافات Vue مطبّعة (`ObjectPlugin<Options>`) وتثبيتها عبر `app.use()` مع توفير خدمات آمنة الأنواع عبر `InjectionKey`.",
      "تطبيق قواعد الأمان الصارمة داخل التوجيهات المخصّصة بمنع `innerHTML` وتنظيف المستمعين والمراقبين في `unmounted`.",
    ],
    objectivesEn: [
      "Author strictly typed custom directives locally inside `<script setup>` (`const vFocus`) and globally via `app.directive()`.",
      "Master directive lifecycle hooks (`mounted`, `updated`, `unmounted`) and their arguments (`el`, `binding`, `vnode`, `prevVnode`).",
      "Apply clear architectural criteria for choosing components or composables over custom directives.",
      "Build typed Vue plugins (`ObjectPlugin<Options>`) installed via `app.use()` with type-safe `InjectionKey` providers.",
      "Enforce strict security hygiene in custom directives by forbidding `innerHTML` and tearing down listeners/observers in `unmounted`.",
    ],
    explanationAr: [
      "يوفّر Vue 3 ثلاث آليات رئيسية لإعادة استخدام الشيفرة: **المكوّنات (`Components`)** لإعادة استخدام الواجهة والمنطق معًا، و**الدوال التركيبية (`Composables`)** لإعادة استخدام المنطق التفاعلي ذي الحالة، و**التوجيهات المخصّصة (`Custom Directives`)** لإعادة استخدام المنطق الذي يتعامل مباشرةً مع عناصر DOM منخفضة المستوى. ورغم قوة التوجيهات المخصّصة، تؤكد وثائق Vue الرسمية قاعدة ذهبية: يجب ألّا تلجأ إلى توجيه مخصّص إلا عندما لا يمكن تحقيق السلوك بسهولة عبر التصيير التصريحي أو المكوّنات أو الـComposables، مثل ضبط التركيز التلقائي (`v-focus`)، أو ربط مكتبة DOM خارجية، أو مراقبة النقر خارج العنصر (`v-click-outside`).",
      "في `<script setup lang=\"ts\">`، أي متغيّر محلي يبدأ اسمه بحرف `v` متبوعًا بحرف كبير (مثل `const vFocus: Directive<HTMLElement>`) يُسجّل تلقائيًا كتوجيه متاح في القالب بصيغة `v-focus`. كما يمكن تسجيل التوجيهات على مستوى التطبيق عبر `app.directive('focus', focusDirective)`. ويمرّ التوجيه بدورة حياة واضحة تحاكي دورة حياة المكوّن (`created` و`beforeMount` و`mounted` و`beforeUpdate` و`updated` و`beforeUnmount` و`unmounted`)، ويتلقى كل خطاف عنصر DOM الفعلي `el` وكائن `binding` الذي يحتوي على `value` و`oldValue` و`arg` و`modifiers`.",
      "عندما تحتاج إلى تجميع قدرات عابرة للتطبيق بأكمله — مثل تسجيل عدة مكوّنات عامة، وتوجيهات مخصّصة، وحقن خدمة إشعارات أو تدويل أو عميل HTTP مطبّع عبر `app.provide()` — تقدّم Vue آلية **الإضافات (`Plugins`)**. الإضافة ببساطة هي كائن يمتلك دالة `install(app, options)` (أو دالة مباشرة)، وتُفعّل عبر `app.use(myPlugin, options)`. وفي TypeScript الحديث، نستخدم النوع الرسمي `ObjectPlugin<Options>` و`InjectionKey<T>` لتوفير استهلاك آمن الأنواع عبر `inject()` بدلاً من تلويث `globalProperties` إلا عند الضرورة القصوى.",
      "ولأن التوجيهات المخصّصة تتجاوز نظام التصيير التصريحي وتلمس DOM مباشرةً، فإنها تحمل مسؤولية أمنية ومعمارية عالية: أي تعيين غير حذر لـ`el.innerHTML` من قيمة قادمة من المستخدم يفتح ثغرة **Cross-Site Scripting (XSS)** فورية، وأي مستمع أحداث (`addEventListener`) أو `ResizeObserver` يُضاف في `mounted` دون إزالته في `unmounted` يسبّب تسرّبًا صامتًا للذاكرة.",
    ],
    explanationEn: [
      "Vue 3 offers three primary code-reuse primitives: **Components** for reusable UI and behavior, **Composables** for reusable stateful reactive logic, and **Custom Directives** for reusable low-level DOM manipulation. Vue's official guidance is explicit: reach for a custom directive only when the desired behavior requires direct DOM access that cannot be expressed cleanly through declarative templates, components, or composables—classic examples include automatic focus (`v-focus`), click-outside detection, and thin wrappers around third-party DOM utilities.",
      "Inside `<script setup lang=\"ts\">`, any camelCase variable starting with `v` followed by an uppercase letter (such as `const vFocus: Directive<HTMLElement>`) is automatically registered for template use as `v-focus`. Globally shared directives are registered via `app.directive('focus', focusDirective)`. Directives expose lifecycle hooks mirroring components (`created`, `beforeMount`, `mounted`, `beforeUpdate`, `updated`, `beforeUnmount`, `unmounted`), receiving the target DOM element `el` and a `binding` object holding `value`, `oldValue`, `arg`, and `modifiers`.",
      "When packaging cross-cutting application capabilities—such as installing shared directives, registering design-system components, or providing a typed notification/telemetry service via `app.provide()`—Vue provides **Plugins**. A plugin is an object exposing `install(app, options)` (or a plain install function) registered with `app.use(plugin, options)`. In modern TypeScript, combining `ObjectPlugin<Options>` with `InjectionKey<T>` and a companion composable delivers end-to-end type safety without relying heavily on untyped global properties.",
      "Because custom directives bypass Vue's declarative renderer and touch raw DOM nodes, they demand strict security and lifecycle discipline: assigning user-influenced binding values to `el.innerHTML` introduces an immediate **DOM-based XSS** vulnerability, and registering event listeners or `ResizeObserver` instances in `mounted` without cleaning them up in `unmounted` causes silent memory leaks.",
    ],
    sections: [
      {
        title: {
          ar: "توجيه `v-focus` وخطافات دورة حياة التوجيه (`mounted` / `updated` / `unmounted`)",
          en: "`v-focus` and directive lifecycle hooks (`mounted`, `updated`, `unmounted`)",
        },
        paragraphs: {
          ar: [
            "أبسط مثال عملي للتوجيه المخصّص هو `v-focus` الذي يضبط التركيز على حقل إدخال فور إدراجه في DOM، مع إمكانية التحكم فيه شرطيًا عبر قيمة بوليانية مثل `v-focus=\"shouldFocus\"` أو معدّل مثل `v-focus.select` لتحديد النص تلقائيًا. باستخدام نوع TypeScript المدمج `Directive<HTMLElement, boolean | undefined>` نضمن أن المصرّف يتحقق من نوع العنصر وقيمة `binding.value`.",
            "عندما يتعامل التوجيه مع مستمعات أحداث عالمية أو مراقبين (`IntersectionObserver` / `ResizeObserver`)، نربط المورد في `mounted`، ونحدّث الحالة عند تغيّر القيمة في `updated`، وننظّف المورد حتميًا في `unmounted`. ولحفظ دالة التنظيف دون إضافة خصائص عشوائية على عنصر DOM، يُعدّ استخدام `WeakMap<HTMLElement, () => void>` نمطًا نظيفًا وآمنًا لا يمنع جامع القمامة (`Garbage Collector`) من تحرير الذاكرة.",
          ],
          en: [
            "The canonical custom directive is `v-focus`, focusing an input as soon as it enters the DOM—optionally gated by a boolean expression (`v-focus=\"shouldFocus\"`) or a modifier (`v-focus.select`) that selects existing text. Typing it with Vue's built-in `Directive<HTMLElement, boolean | undefined>` gives strict compile-time checks on `el` and `binding.value`.",
            "When a directive attaches global listeners or browser observers (`ResizeObserver`, `IntersectionObserver`), initialize them in `mounted`, reconcile changed options in `updated`, and tear everything down in `unmounted`. Storing per-element cleanup callbacks in a module-scoped `WeakMap<HTMLElement, () => void>` avoids mutating DOM nodes with expando properties while remaining garbage-collection friendly.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref, type Directive } from "vue";

// Typed local custom directive: auto-registered as v-focus in <template>
const vFocus: Directive<HTMLInputElement, boolean | undefined> = {
  mounted(el, binding) {
    if (binding.value === false) return;
    el.focus();
    if (binding.modifiers.select) {
      el.select();
    }
  },
  updated(el, binding) {
    // Re-focus only when the condition transitions from false to true
    if (binding.value === true && binding.oldValue === false) {
      el.focus();
      if (binding.modifiers.select) {
        el.select();
      }
    }
  },
};

const cleanupMap = new WeakMap<HTMLElement, () => void>();

// Click-outside directive with WeakMap-managed cleanup in unmounted()
const vClickOutside: Directive<HTMLElement, () => void> = {
  mounted(el, binding) {
    const handler = (event: MouseEvent) => {
      if (event.target instanceof Node && !el.contains(event.target)) {
        binding.value();
      }
    };
    document.addEventListener("pointerdown", handler);
    cleanupMap.set(el, () => document.removeEventListener("pointerdown", handler));
  },
  unmounted(el) {
    cleanupMap.get(el)?.();
    cleanupMap.delete(el);
  },
};

const isEditing = ref(true);
const courseTitle = ref("Vue 3.5 Custom Directives");
</script>

<template>
  <div v-click-outside="() => (isEditing = false)" class="inline-editor">
    <input
      v-if="isEditing"
      v-model="courseTitle"
      v-focus.select="isEditing"
      type="text"
      aria-label="عنوان الدرس"
    />
    <button v-else type="button" @click="isEditing = true">
      تعديل: {{ courseTitle }}
    </button>
  </div>
</template>`,
          explanation: {
            ar: "نعرّف توجيهين محليين مطبّعين: `vFocus` مع معدّل `.select` وخطافي `mounted` و`updated`، و`vClickOutside` الذي يخزّن دالة التنظيف في `WeakMap` ويزيل المستمع في `unmounted`.",
            en: "Defines two typed local directives: `vFocus` supporting `.select` across `mounted`/`updated`, and `vClickOutside` storing its teardown callback in a `WeakMap` and removing the listener in `unmounted`.",
          },
          expectedOutput: `Input focuses and selects its text on mount; clicking outside closes edit mode and removes the pointerdown listener on unmount.`,
        },
        table: {
          title: {
            ar: "خطافات دورة حياة التوجيه المخصّص في Vue 3",
            en: "Custom directive lifecycle hooks in Vue 3",
          },
          headers: {
            ar: ["الخطاف", "متى يُستدعى؟", "الاستخدام الشائع"],
            en: ["Hook", "When it fires", "Common use case"],
          },
          rows: [
            {
              cellsAr: [
                "`created`",
                "قبل تطبيق سمات العنصر أو مستمعي أحداثه",
                "تهيئة أولية نادرة قبل معالجة السمات",
              ],
              cellsEn: [
                "`created`",
                "Before element attributes or event listeners are applied",
                "Rare pre-attribute initialization",
              ],
            },
            {
              cellsAr: [
                "`mounted`",
                "بعد إدراج العنصر الأب وجميع أبنائه في DOM",
                "ضبط التركيز (`el.focus()`)، إضافة مستمعين، تهيئة Observers",
              ],
              cellsEn: [
                "`mounted`",
                "After the bound element's parent and children are mounted",
                "Focus management, attaching listeners, starting observers",
              ],
            },
            {
              cellsAr: [
                "`updated`",
                "بعد تحديث المكوّن الأب وجميع أبنائه",
                "مزامنة سمات DOM الآمنة عند تغيّر `binding.value !== binding.oldValue`",
              ],
              cellsEn: [
                "`updated`",
                "After the parent component and its children have updated",
                "Reconciling safe DOM state when `binding.value !== binding.oldValue`",
              ],
            },
            {
              cellsAr: [
                "`unmounted`",
                "بعد إزالة العنصر الأب من DOM نهائيًا",
                "إزالة المستمعين (`removeEventListener`) وفصل `disconnect()` للمراقبين",
              ],
              cellsEn: [
                "`unmounted`",
                "After the parent component has unmounted from the DOM",
                "Removing event listeners and calling `observer.disconnect()`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "متى نفضّل المكوّنات والـComposables على التوجيهات المخصّصة؟",
          en: "When to prefer components and composables over custom directives",
        },
        paragraphs: {
          ar: [
            "يقع كثير من المطورين القادمين من أطر قديمة في فخ تحويل كل ميزة واجهة إلى توجيه مخصّص (مثل `v-tooltip` معقد يبني DOM يدويًا، أو `v-modal`، أو `v-permission` يخفي أزرارًا بـ`display: none`). هذا الأسلوب يضاعف صعوبة الصيانة لأنه يختبئ خارج التدفق التصريحي لـVue، ويصعب اختباره وفحص أنواعه بدقة مقارنةً بالمكوّنات، كما لا يتوافق بسهولة مع المكوّنات ذات الجذور المتعددة (`Multi-root Fragments`).",
            "القاعدة المعمارية المنضبطة هي: استخدم **مكوّنًا** كلما احتجت إلى هيكل HTML مخصّص أو منافذ (`Slots`) أو حالة داخلية أو إتاحة وصول متكاملة (مثل `<Tooltip>` أو `<AppModal>`). واستخدم **Composable** مع `useTemplateRef()` كلما أمكن ربط السلوك الموضعي بالعنصر بشكل صريح وقابل لإعادة الاستخدام والاختبار (مثل `useFocusTrap(dialogRef)`). ولا تلجأ إلى **توجيه مخصّص** إلا عندما يكون السلوك عملية DOM خفيفة وموحدة تُطبّق على عناصر HTML متباينة دون الحاجة لغلاف إضافي (مثل `v-focus` أو `v-auto-resize` لـ`<textarea>`).",
          ],
          en: [
            "Developers coming from legacy frameworks often overuse custom directives—building complex `v-tooltip` DOM factories, modal directives, or `v-permission` directives that merely hide elements with `display: none`. Such directives bypass Vue's declarative model, lose slot composability and rich prop type-checking, break on multi-root fragment components, and make accessibility semantics harder to maintain.",
            "Follow a clear decision hierarchy: choose a **Component** whenever you need custom markup, slots, internal reactive UI, or rich ARIA semantics (e.g. `<Tooltip>`, `<AccessGuard>`). Choose a **Composable** paired with `useTemplateRef()` when you want explicit, testable reactive behavior bound to an element (e.g. `useIntersectionObserver(elRef)`). Reach for a **Custom Directive** only for lightweight, element-agnostic DOM tweaks where a wrapper component would add unnecessary markup (e.g. `v-focus` or `v-autosize`).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { onBeforeUnmount, watchEffect, type Ref } from "vue";

// Preferred over a complex directive when reactive state + explicit wiring is clearer:
// A composable bound to a Vue 3.5 useTemplateRef() target
export function useAutoResizeTextarea(
  textareaRef: Readonly<Ref<HTMLTextAreaElement | null>>,
  content: Ref<string>,
) {
  function resize() {
    const el = textareaRef.value;
    if (!el) return;
    el.style.height = "auto";
    el.style.height = \`\${el.scrollHeight}px\`;
  }

  const stop = watchEffect(() => {
    // Track reactive content changes explicitly
    void content.value;
    resize();
  });

  onBeforeUnmount(() => {
    stop();
  });

  return { resize };
}`,
          explanation: {
            ar: "توضّح هذه الدالة التركيبية كيف يمكن تحقيق تعديل ارتفاع `<textarea>` بتتبّع تفاعلي صريح وقابل للاختبار دون الحاجة لتوجيه مخصّص إذا كان السلوك مرتبطًا بحالة تفاعلية مثل `content`.",
            en: "Demonstrates how a composable wired to `useTemplateRef()` achieves reactive `<textarea>` resizing with explicit dependency tracking and clean unit testability when tied to reactive state.",
          },
          expectedOutput: `Textarea automatically expands and shrinks smoothly as content.value changes.`,
        },
        table: {
          title: {
            ar: "مصفوفة القرار: مكوّن أم Composable أم توجيه مخصّص؟",
            en: "Decision matrix: Component vs. Composable vs. Custom Directive",
          },
          headers: {
            ar: ["الأداة", "نطاق الاستخدام الأمثل", "مثال سليم", "متى نتجنّبها؟"],
            en: ["Mechanism", "Best suited for", "Good example", "When to avoid"],
          },
          rows: [
            {
              cellsAr: [
                "مكوّن (`Component`)",
                "هيكل DOM مخصّص، `Slots`، أدوار ARIA، وتفاعل مرئي",
                "`<Tooltip>`، `<ConfirmDialog>`",
                "لتعديلات سمة DOM تافهة لا تحتاج قالبًا",
              ],
              cellsEn: [
                "Component",
                "Custom markup, slots, ARIA widgets, visual UI",
                "`<Tooltip>`, `<ConfirmDialog>`",
                "Trivial single-element DOM tweaks without markup",
              ],
            },
            {
              cellsAr: [
                "دالة تركيبية (`Composable`)",
                "منطق تفاعلي قابل للاختبار يربط الحالة بـDOM أو API",
                "`useMediaQuery()`، `useFocusTrap()`",
                "عند الحاجة لتطبيق سلوك بسيط سريعًا على عشرات العناصر المتفرقة",
              ],
              cellsEn: [
                "Composable",
                "Testable stateful logic bridging reactivity and browser APIs",
                "`useMediaQuery()`, `useFocusTrap()`",
                "Lightweight one-liner DOM hook applied across many arbitrary tags",
              ],
            },
            {
              cellsAr: [
                "توجيه مخصّص (`Directive`)",
                "وصول منخفض المستوى مباشر إلى عنصر DOM واحد",
                "`v-focus`، `v-click-outside`",
                "بناء واجهات معقدة، أو التحكم الأمني بالصلاحيات عبر إخفاء CSS فقط",
              ],
              cellsEn: [
                "Custom Directive",
                "Low-level imperative DOM access on a single element",
                "`v-focus`, `v-click-outside`",
                "Building complex UI widgets or faking authorization via CSS hiding",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تأليف إضافات Vue مطبّعة (`Typed Plugins`) مع `app.use()` و`InjectionKey`",
          en: "Authoring typed Vue plugins with `app.use()` and `InjectionKey`",
        },
        paragraphs: {
          ar: [
            "تمثّل الإضافة (`Plugin`) نقطة التوسّع القياسية في Vue لتثبيت ميزات على مستوى التطبيق كله في خطوة منظّمة واحدة داخل `main.ts`: مثل Vue Router وPinia و`vue-i18n` أو مكتبة داخلية لفريقك. تقبل دالة `install(app, options)` نسخة التطبيق `App` وخيارات التهيئة المخصّصة، وتستطيع داخلها استدعاء `app.directive()` و`app.component()` و`app.provide()`، أو إضافة خاصية عامة على `app.config.globalProperties`.",
            "لتحقيق أقصى درجات أمان الأنواع في TypeScript مع Composition API، نستخدم النوع الرسمي `ObjectPlugin<ToastPluginOptions>`، ونوفر الخدمة عبر `app.provide(TOAST_KEY, service)` باستخدام `InjectionKey<ToastService>`، ونصدّر دالة استهلاك صغيرة `useToast()` تستدعي `inject(TOAST_KEY)` وتطلق خطأً واضحًا إذا نسي المطوّر تثبيت الإضافة عبر `app.use()`. بهذه الطريقة لا نحتاج إلى `globalProperties` الغامضة داخل `<script setup>`، وإذا احتجنا لخاصية عامة في القوالب فإننا نوسّع واجهة `ComponentCustomProperties` داخل `declare module 'vue'`.",
          ],
          en: [
            "Plugins are Vue's standard extension mechanism for installing app-wide capabilities cleanly inside `main.ts`—the exact pattern used by Vue Router, Pinia, and `vue-i18n`. A plugin's `install(app, options)` method receives the `App` instance and typed options, letting it register global directives (`app.directive`), components (`app.component`), dependency providers (`app.provide`), or template globals (`app.config.globalProperties`).",
            "For rock-solid TypeScript ergonomics with the Composition API, type your plugin with `ObjectPlugin<MyOptions>`, expose its service via `app.provide(SERVICE_KEY, service)` using a typed `InjectionKey<T>`, and ship a companion `useToast()` composable that calls `inject(SERVICE_KEY)` and throws a helpful error if `app.use()` was forgotten. If you also expose a template helper on `globalProperties`, augment `ComponentCustomProperties` via `declare module 'vue'`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import {
  inject,
  readonly,
  ref,
  type App,
  type InjectionKey,
  type ObjectPlugin,
  type DeepReadonly,
  type Ref,
} from "vue";

export interface ToastItem {
  id: string;
  message: string;
}

export interface ToastPluginOptions {
  defaultDurationMs?: number;
  maxVisible?: number;
}

export interface ToastService {
  items: DeepReadonly<Ref<ToastItem[]>>;
  notify: (message: string, durationMs?: number) => void;
  dismiss: (id: string) => void;
}

export const TOAST_SERVICE_KEY: InjectionKey<ToastService> = Symbol("ToastService");

export const ToastPlugin: ObjectPlugin<[options?: ToastPluginOptions]> = {
  install(app: App, options: ToastPluginOptions = {}) {
    const defaultDuration = options.defaultDurationMs ?? 4000;
    const maxVisible = options.maxVisible ?? 4;
    const items = ref<ToastItem[]>([]);

    function dismiss(id: string) {
      items.value = items.value.filter((item) => item.id !== id);
    }

    function notify(message: string, durationMs = defaultDuration) {
      const id = crypto.randomUUID();
      items.value = [...items.value.slice(-(maxVisible - 1)), { id, message }];
      if (durationMs > 0) {
        window.setTimeout(() => dismiss(id), durationMs);
      }
    }

    const service: ToastService = {
      items: readonly(items),
      notify,
      dismiss,
    };

    app.provide(TOAST_SERVICE_KEY, service);
  },
};

export function useToast(): ToastService {
  const service = inject(TOAST_SERVICE_KEY);
  if (!service) {
    throw new Error("useToast() requires ToastPlugin to be installed via app.use(ToastPlugin).");
  }
  return service;
}`,
          explanation: {
            ar: "ننشئ إضافة إشعارات مطبّعة بالكامل باستخدام `ObjectPlugin` و`InjectionKey<ToastService>` و`readonly(items)` لمنع التعديل العشوائي خارج الخدمة، ثم نثبّتها في `main.ts` عبر `app.use(ToastPlugin, { maxVisible: 3 })`.",
            en: "Builds a fully typed `ToastPlugin` using `ObjectPlugin`, `InjectionKey<ToastService>`, and `readonly(items)` to encapsulate mutations. Consumers register it with `app.use(ToastPlugin, { maxVisible: 3 })` and call `useToast()`.",
          },
          expectedOutput: `app.use(ToastPlugin, { defaultDurationMs: 3000 })
-> inside any component: const { notify } = useToast(); notify("تم الحفظ");`,
        },
      },
      {
        title: {
          ar: "الأمان في التوجيهات المخصّصة: منع `innerHTML` وحماية DOM من XSS",
          en: "Security in custom directives: avoiding `innerHTML` and preventing DOM-based XSS",
        },
        paragraphs: {
          ar: [
            "أخطر خطأ أمني يرتكبه المطورون في التوجيهات المخصّصة هو كتابة توجيه مثل `v-highlight` أو `v-badge` يبني سلسلة HTML ويدخلها مباشرةً عبر `el.innerHTML = ...` أو `el.insertAdjacentHTML(...)`. إذا احتوت قيمة الربط (`binding.value`) على مدخلات مستخدم (مثل مصطلح بحث أو اسم مستخدم أو وصف دورة)، فإن أي وسم خبيث مثل `<img src=x onerror=alert(1)>` سيُنفَّذ كشيفرة JavaScript داخل جلسة المستخدم، مما يمكّن المهاجم من سرقة بيانات الجلسة أو تنفيذ إجراءات نيابةً عن الضحية.",
            "لتحقيق التأثير نفسه بأمان تام دون `innerHTML`، استخدم واجهات DOM النصية والعقد البرمجية فقط: مثل `el.textContent` للنص العادي، أو `document.createTextNode()` مع `document.createElement('mark')` وتعيين `mark.textContent = match` عند تمييز كلمات البحث، أو `el.replaceChildren(...)` لتبديل الأبناء بأمان. ولا تُسنِد روابط قادمة من المستخدم إلى `href` أو `src` داخل توجيه قبل التحقق من البروتوكول (`http:` أو `https:` فقط، مع رفض `javascript:`).",
          ],
          en: [
            "The most dangerous security bug in custom directives is authoring a directive—such as `v-highlight` or `v-tooltip`—that concatenates HTML strings and writes them into `el.innerHTML` or `el.insertAdjacentHTML()`. If `binding.value` includes any user-controlled text (a search term, username, or comment), malicious markup like `<img src=x onerror=...>` executes arbitrary JavaScript in the victim's browser session (DOM-based XSS).",
            "You can achieve rich DOM effects completely safely without `innerHTML`: use `el.textContent` for plain text, or build explicit DOM nodes via `document.createTextNode()` and `document.createElement('mark')` (setting `mark.textContent`) combined with `el.replaceChildren()`. Likewise, never assign user-provided URLs to `href`/`src` attributes in a directive without validating that the protocol is strictly `http:` or `https:` (rejecting `javascript:` URLs).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import type { Directive } from "vue";

export interface HighlightBinding {
  text: string;
  query: string;
}

// Safe DOM-based highlight directive: NEVER uses innerHTML
export const vSafeHighlight: Directive<HTMLElement, HighlightBinding> = {
  mounted(el, binding) {
    renderHighlighted(el, binding.value);
  },
  updated(el, binding) {
    if (
      binding.value.text !== binding.oldValue?.text ||
      binding.value.query !== binding.oldValue?.query
    ) {
      renderHighlighted(el, binding.value);
    }
  },
};

function renderHighlighted(el: HTMLElement, { text, query }: HighlightBinding) {
  const trimmed = query.trim();
  if (!trimmed) {
    el.textContent = text;
    return;
  }

  // Escape regex metacharacters from user input before matching
  const escaped = trimmed.replace(/[.*+?^$()|[\\]\\\\]/g, "\\\\$&");
  const pattern = new RegExp(\`(\${escaped})\`, "gi");
  const parts = text.split(pattern);

  const nodes: Node[] = parts.map((part, index) => {
    if (index % 2 === 1) {
      const mark = document.createElement("mark");
      mark.textContent = part;
      return mark;
    }
    return document.createTextNode(part);
  });

  el.replaceChildren(...nodes);
}`,
          explanation: {
            ar: "يبني التوجيه `vSafeHighlight` عقد `Text` وعناصر `<mark>` عبر `textContent` و`replaceChildren()` مع هروب المحارف الخاصة في التعبير النمطي، فيُميّز المطابقات بأمان تام حتى لو أدخل المستخدم وسم `<script>` أو `<img onerror=...>`.",
            en: "`vSafeHighlight` escapes regex metacharacters and builds safe `Text` and `<mark>` nodes via `textContent` and `replaceChildren()`, making XSS impossible even if `text` or `query` contains raw HTML tags.",
          },
          expectedOutput: `Input text: "<script>alert(1)</script> Vue 3", query: "Vue"
Rendered DOM: Text("<script>alert(1)</script> ") + <mark>Vue</mark> + Text(" 3") (zero script execution).`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية غير قابلة للتفاوض: امنع `innerHTML` داخل التوجيهات المخصّصة",
            en: "Non-negotiable security rule: never use `innerHTML` inside custom directives",
          },
          body: {
            ar: "يتجاوز `el.innerHTML` حماية الهروب التلقائي التي يوفرها قالب Vue (`{{ }}`) ويحوّل أي نص غير موثوق إلى ثغرة XSS فورية. اعتمد دائمًا على `textContent` و`createElement` و`createTextNode` و`replaceChildren`، أو انقل العرض إلى قالب Vue التصريحي (`v-for` مع `<mark>`).",
            en: "`el.innerHTML` bypasses Vue's automatic template HTML escaping and turns untrusted strings into immediate XSS vulnerabilities. Always use `textContent`, `createElement`, `createTextNode`, and `replaceChildren()`, or render declaratively in a Vue template.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام التوجيهات المخصّصة على مكوّنات متعددة الجذور (`Multi-root Fragments`)",
          en: "Applying custom directives to multi-root fragment components",
        },
        body: {
          ar: "لا يُنصح أبدًا بتطبيق توجيه مخصّص على مكوّن (خصوصًا إذا كان يحتوي على أكثر من عنصر جذري)، لأن Vue لا يستطيع تحديد عنصر DOM المقصود ويُصدر تحذيرًا في وقت التشغيل. طبّق التوجيهات المخصّصة دائمًا على عناصر HTML أصلية مباشرةً.",
          en: "Applying a custom directive to a component—especially a multi-root fragment component—is discouraged because Vue cannot determine which DOM node should receive the directive and emits a runtime warning. Apply custom directives directly to native HTML elements.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الاعتماد على توجيه `v-role` أو `v-permission` كآلية حماية للصلاحيات",
          en: "Treating a `v-role` or `v-permission` directive as real authorization",
        },
        body: {
          ar: "إخفاء زر أو إزالة عنصر من DOM عبر توجيه مخصّص هو تحسين لتجربة المستخدم فقط ولا يمنع أي مستخدم من استدعاء نقطة نهاية الـAPI مباشرةً. يجب التحقق من الصلاحيات دائمًا على الخادم (Backend)، ويفضّل في الواجهة استخدام `v-if` التصريحي بدل التلاعب بـ`el.style.display`.",
          en: "Hiding or removing a button via a custom directive is purely cosmetic—it never stops a client from calling the API directly. Always enforce authorization on the backend, and prefer declarative `v-if` over mutating `el.style.display` in the UI.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء توجيه `v-hotkey` مطبّع مع تنظيف آمن",
          en: "Exercise 1: Build a typed `v-hotkey` directive with safe teardown",
        },
        prompt: {
          ar: "اكتب توجيهًا مخصّصًا `vHotkey` يسمح بربط اختصار لوحة مفاتيح (مثل `v-hotkey:k.ctrl=\"openSearch\"`) لتنفيذ دالة عند الضغط على الاختصار، مع منع التداخل أثناء الكتابة داخل حقول الإدخال وتنظيف المستمع في `unmounted`.",
          en: "Write a custom directive `vHotkey` that binds a keyboard shortcut (e.g., `v-hotkey:k.ctrl=\"openSearch\"`) to invoke a callback, ignoring keystrokes while typing inside form fields and cleaning up in `unmounted`.",
        },
        requirements: {
          ar: [
            "استخدام `Directive<HTMLElement, () => void>` وقراءة الحرف من `binding.arg` والمعدّلات `ctrl`/`alt`/`shift` من `binding.modifiers`.",
            "تجاهل الحدث إذا كان `event.target` هو `HTMLInputElement` أو `HTMLTextAreaElement` أو عنصرًا قابلاً للتحرير `isContentEditable`.",
            "حفظ دالة التنظيف في `WeakMap<HTMLElement, () => void>` واستدعاؤها في `unmounted`.",
          ],
          en: [
            "Type as `Directive<HTMLElement, () => void>`, reading the key from `binding.arg` and modifier flags (`ctrl`, `alt`, `shift`) from `binding.modifiers`.",
            "Ignore keystrokes when `event.target` is an `HTMLInputElement`, `HTMLTextAreaElement`, or `isContentEditable` element.",
            "Store the listener cleanup function in a `WeakMap<HTMLElement, () => void>` and invoke it inside `unmounted`.",
          ],
        },
        hint: {
          ar: "تحقّق من `(event.ctrlKey || event.metaKey)` عند استخدام معدّل `.ctrl` لدعم مستخدمي macOS وWindows/Linux معًا.",
          en: "Check `(event.ctrlKey || event.metaKey)` for `.ctrl` so the shortcut works ergonomics-wise on both macOS and Windows/Linux.",
        },
        solution: {
          language: "typescript",
          code: `import type { Directive } from "vue";

const hotkeyCleanups = new WeakMap<HTMLElement, () => void>();

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) return false;
  return (
    target.tagName === "INPUT" ||
    target.tagName === "TEXTAREA" ||
    target.tagName === "SELECT" ||
    target.isContentEditable
  );
}

export const vHotkey: Directive<HTMLElement, () => void> = {
  mounted(el, binding) {
    const key = binding.arg?.toLowerCase();
    if (!key) return;

    const onKeydown = (event: KeyboardEvent) => {
      if (isEditableTarget(event.target)) return;
      const needsCtrl = Boolean(binding.modifiers.ctrl);
      const needsShift = Boolean(binding.modifiers.shift);
      const needsAlt = Boolean(binding.modifiers.alt);

      const ctrlMatch = needsCtrl ? event.ctrlKey || event.metaKey : !event.ctrlKey && !event.metaKey;
      const shiftMatch = needsShift === event.shiftKey;
      const altMatch = needsAlt === event.altKey;

      if (event.key.toLowerCase() === key && ctrlMatch && shiftMatch && altMatch) {
        event.preventDefault();
        binding.value();
      }
    };

    window.addEventListener("keydown", onKeydown);
    hotkeyCleanups.set(el, () => window.removeEventListener("keydown", onKeydown));
  },
  unmounted(el) {
    hotkeyCleanups.get(el)?.();
    hotkeyCleanups.delete(el);
  },
};`,
          explanation: {
            ar: "يدعم `vHotkey` مفاتيح الاختصار مع حماية حقول الإدخال من التداخل، ويستخدم `WeakMap` لإزالة مستمع `window` حتميًا عند تدمير العنصر.",
            en: "`vHotkey` matches configured modifier combos while ignoring active form inputs and cleans up its global `window` listener via a `WeakMap` on unmount.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إنشاء إضافة Vue مطبّعة لخدمة التحليلات (`AnalyticsPlugin`)",
          en: "Exercise 2: Author a typed `AnalyticsPlugin` with `app.use()`",
        },
        prompt: {
          ar: "أنشئ إضافة `AnalyticsPlugin` تقبل خيار `appName: string` وخيار `enabled?: boolean`، وتوفّر دالة `track(eventName, payload?)` عبر `InjectionKey` ودالة `useAnalytics()`، مع تسجيل توجيه `v-track-click` آمن.",
          en: "Create an `AnalyticsPlugin` accepting `{ appName: string; enabled?: boolean }`, providing a typed `track(eventName, payload?)` service via `InjectionKey` + `useAnalytics()`, and registering a safe `v-track-click` directive.",
        },
        requirements: {
          ar: [
            "تعريف `AnalyticsOptions` و`AnalyticsService` و`ANALYTICS_KEY: InjectionKey<AnalyticsService>`.",
            "استخدام `ObjectPlugin<[options: AnalyticsOptions]>` وتمرير الخدمة عبر `app.provide(ANALYTICS_KEY, service)`.",
            "تسجيل التوجيه `app.directive('track-click', ...)` الذي يلتقط النقر وينظّف المستمع في `unmounted` دون أي لمس لـ`innerHTML`.",
          ],
          en: [
            "Define `AnalyticsOptions`, `AnalyticsService`, and `ANALYTICS_KEY: InjectionKey<AnalyticsService>`.",
            "Type the plugin with `ObjectPlugin<[options: AnalyticsOptions]>` and provide the service via `app.provide(ANALYTICS_KEY, service)`.",
            "Register `app.directive('track-click', ...)` that tracks clicks and cleans up in `unmounted` without touching `innerHTML`.",
          ],
        },
        hint: {
          ar: "استخدم `WeakMap` لتخزين مستمع النقر في `v-track-click`، وتحقق من `enabled` داخل `track()` قبل إرسال أي حدث.",
          en: "Use a `WeakMap` for the `v-track-click` listener cleanup and gate execution inside `track()` on the `enabled` flag.",
        },
        solution: {
          language: "typescript",
          code: `import { inject, type App, type InjectionKey, type ObjectPlugin } from "vue";

export interface AnalyticsOptions {
  appName: string;
  enabled?: boolean;
}

export interface AnalyticsService {
  track: (eventName: string, payload?: Record<string, string | number | boolean>) => void;
}

export const ANALYTICS_KEY: InjectionKey<AnalyticsService> = Symbol("AnalyticsService");
const clickTrackCleanups = new WeakMap<HTMLElement, () => void>();

export const AnalyticsPlugin: ObjectPlugin<[options: AnalyticsOptions]> = {
  install(app: App, options: AnalyticsOptions) {
    const enabled = options.enabled ?? true;

    const service: AnalyticsService = {
      track(eventName, payload = {}) {
        if (!enabled) return;
        console.info(\`[\${options.appName}] \${eventName}\`, payload);
      },
    };

    app.provide(ANALYTICS_KEY, service);

    app.directive<HTMLElement, string>("track-click", {
      mounted(el, binding) {
        const handler = () => service.track(binding.value);
        el.addEventListener("click", handler);
        clickTrackCleanups.set(el, () => el.removeEventListener("click", handler));
      },
      unmounted(el) {
        clickTrackCleanups.get(el)?.();
        clickTrackCleanups.delete(el);
      },
    });
  },
};

export function useAnalytics(): AnalyticsService {
  const service = inject(ANALYTICS_KEY);
  if (!service) {
    throw new Error("useAnalytics() requires app.use(AnalyticsPlugin, options).");
  }
  return service;
}`,
          explanation: {
            ar: "تجمع الإضافة بين توفير الخدمة عبر `InjectionKey` وتسجيل توجيه عام نظيف، مع التحقق الصارم من عدم نسيان التثبيت عند استدعاء `useAnalytics()`.",
            en: "Combines typed `InjectionKey` provision with a leak-free global directive, throwing a descriptive error if `useAnalytics()` is called without installing the plugin.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم التوجيهات المخصّصة فقط للوصول المباشر منخفض المستوى إلى DOM (مثل `v-focus`)، وفضّل المكوّنات والـComposables لبناء الواجهات والمنطق التفاعلي.",
      "أي متغيّر بصيغة `vCamelCase` داخل `<script setup>` يُسجّل تلقائيًا كتوجيه محلي، ويمكن تسجيل التوجيهات عالميًا عبر `app.directive()`.",
      "نظّف دائمًا مستمعي الأحداث والمراقبين في خطاف `unmounted` باستخدام `WeakMap<HTMLElement, () => void>` لمنع تسرّب الذاكرة.",
      "ابنِ إضافات Vue المطبّعة عبر `ObjectPlugin<Options>` و`app.provide(KEY, service)` مع `InjectionKey<T>` ودالة `useX()` مرافقة.",
      "لا تستخدم `innerHTML` أو `insertAdjacentHTML` داخل التوجيهات المخصّصة أبدًا؛ استخدم `textContent` وعقد DOM الصريحة لمنع XSS.",
    ],
    takeawaysEn: [
      "Reserve custom directives for low-level DOM access (such as `v-focus`); prefer components and composables for UI composition and reactive logic.",
      "Any `vCamelCase` variable in `<script setup>` auto-registers as a local directive, while `app.directive()` registers global directives.",
      "Always remove listeners and disconnect observers inside `unmounted` using a `WeakMap<HTMLElement, () => void>` to prevent memory leaks.",
      "Author typed Vue plugins with `ObjectPlugin<Options>`, `app.provide(KEY, service)`, `InjectionKey<T>`, and a companion `useX()` composable.",
      "Never write to `innerHTML` or `insertAdjacentHTML` in custom directives; use `textContent` and explicit DOM nodes to prevent DOM-based XSS.",
    ],
    glossary: [
      {
        term: "Custom Directive",
        definition: {
          ar: "كائن أو دالة تحتوي خطافات دورة حياة (`mounted`، `updated`، `unmounted`) لإجراء عمليات DOM منخفضة المستوى على عنصر مرتبط.",
          en: "An object or function with lifecycle hooks (`mounted`, `updated`, `unmounted`) that performs low-level DOM manipulation on a bound element.",
        },
      },
      {
        term: "DirectiveBinding",
        definition: {
          ar: "الكائن الثاني المُمرّر لخطافات التوجيه ويحوي `value` و`oldValue` و`arg` و`modifiers`.",
          en: "The second argument passed to directive hooks, containing `value`, `oldValue`, `arg`, and `modifiers`.",
        },
      },
      {
        term: "ObjectPlugin",
        definition: {
          ar: "نوع TypeScript رسمي في Vue 3 لتعريف إضافة تحتوي دالة `install(app, ...options)` وتُثبّت عبر `app.use()`.",
          en: "An official Vue 3 TypeScript type for plugins exposing an `install(app, ...options)` method installed via `app.use()`.",
        },
      },
      {
        term: "InjectionKey",
        definition: {
          ar: "رمز فريد (`Symbol`) مطبّع يربط بين `app.provide()` و`inject()` لضمان تطابق نوع الخدمة وقت الترجمة.",
          en: "A typed `Symbol` linking `app.provide()` and `inject()` so TypeScript enforces service types across the app.",
        },
      },
      {
        term: "DOM-based XSS",
        definition: {
          ar: "ثغرة أمنية تنشأ عند إدراج مدخلات غير موثوقة في DOM عبر واجهات خطرة مثل `innerHTML`، فتُنفّذ شيفرة JavaScript خبيثة في المتصفح.",
          en: "A security vulnerability caused by writing untrusted input into unsafe DOM sinks like `innerHTML`, executing malicious JavaScript in the browser.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { ref, type Directive } from "vue";

// Local custom directive for automatic focus
const vFocus: Directive<HTMLInputElement> = {
  mounted(el) {
    el.focus();
  },
};

// Safe highlight directive built strictly with Text nodes and <mark> (no innerHTML)
const vSafeHighlight: Directive<HTMLElement, { text: string; query: string }> = {
  mounted(el, binding) {
    applyHighlight(el, binding.value.text, binding.value.query);
  },
  updated(el, binding) {
    applyHighlight(el, binding.value.text, binding.value.query);
  },
};

function applyHighlight(el: HTMLElement, text: string, query: string) {
  const term = query.trim();
  if (!term) {
    el.textContent = text;
    return;
  }
  const safePattern = term.replace(/[.*+?^$()|[\\]\\\\]/g, "\\\\$&");
  const parts = text.split(new RegExp(\`(\${safePattern})\`, "gi"));
  const nodes = parts.map((part, i) => {
    if (i % 2 === 1) {
      const mark = document.createElement("mark");
      mark.textContent = part;
      return mark;
    }
    return document.createTextNode(part);
  });
  el.replaceChildren(...nodes);
}

const searchQuery = ref("Vue");
const sampleTitle = "بناء إضافات وتوجيهات آمنة في Vue 3.5";
</script>

<template>
  <section class="directive-demo">
    <label for="search-input">ابحث لتمييز النص بأمان:</label>
    <input id="search-input" v-model="searchQuery" v-focus type="search" />
    <p v-safe-highlight="{ text: sampleTitle, query: searchQuery }" />
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "في أي من الحالات التالية يكون استخدام توجيه مخصّص (`Custom Directive`) هو الخيار الأنسب وفق إرشادات Vue 3 الرسمية؟",
        questionEn:
          "In which scenario is a custom directive the most appropriate choice according to official Vue 3 guidelines?",
        optionsAr: [
          "بناء نافذة منبثقة متعددة الأقسام تحتوي على رأس ومحتوى وتذييل قابل للتخصيص.",
          "ضبط التركيز التلقائي (`el.focus()`) على حقل إدخال فور إدراجه في DOM.",
          "مشاركة منطق جلب البيانات وإدارة حالة التحميل بين عدة صفحات.",
          "التحقق من صلاحيات المستخدم أمنيًا لمنع الوصول إلى بيانات سرية في الخادم.",
        ],
        optionsEn: [
          "Building a multi-slot dialog modal with customizable header, body, and footer.",
          "Automatically calling `el.focus()` on an input element as soon as it mounts in the DOM.",
          "Sharing async data-fetching and loading state across multiple views.",
          "Enforcing backend authorization to protect sensitive endpoints.",
        ],
        answer: 1,
        explanationAr:
          "التوجيهات المخصّصة مخصّصة للوصول المباشر منخفض المستوى إلى DOM مثل `v-focus`؛ بينما تُبنى النوافذ بالمكوّنات، ومنطق جلب البيانات بالـComposables، والصلاحيات على الخادم.",
        explanationEn:
          "Custom directives are intended for low-level DOM manipulation such as `v-focus`; dialogs belong in components, async state in composables, and authorization on the server.",
      },
      {
        questionAr:
          "داخل `<script setup lang=\"ts\">`، كيف يتعرف Vue تلقائيًا على توجيه محلي ليُستخدم في القالب باسم `v-auto-focus`؟",
        questionEn:
          "Inside `<script setup lang=\"ts\">`, how does Vue automatically recognize a local directive usable in the template as `v-auto-focus`?",
        optionsAr: [
          "بإعلانه باسم `const autoFocusDirective = ...` دون بادئة.",
          "بإعلانه باسم يبدأ بـ`v` متبوعًا بحرف كبير: `const vAutoFocus = ...`.",
          "بتصديره عبر `export default` داخل `<script setup>`.",
          "باستدعاء ماكرو `defineDirective('auto-focus', ...)`.",
        ],
        optionsEn: [
          "Declaring `const autoFocusDirective = ...` without a prefix.",
          "Declaring a camelCase binding prefixed with `v`: `const vAutoFocus = ...`.",
          "Exporting it via `export default` inside `<script setup>`.",
          "Calling a `defineDirective('auto-focus', ...)` macro.",
        ],
        answer: 1,
        explanationAr:
          "أي متغيّر camelCase يبدأ بحرف `v` متبوعًا بحرف كبير داخل `<script setup>` (مثل `vAutoFocus`) يُسجّل تلقائيًا ليُستخدم كـ`v-auto-focus` في القالب.",
        explanationEn:
          "Any camelCase variable starting with `v` followed by an uppercase letter in `<script setup>` (such as `vAutoFocus`) is automatically available as `v-auto-focus` in the template.",
      },
      {
        questionAr:
          "ما النمط الأكثر أمانًا للأنواع عند توفير خدمة من داخل إضافة Vue (`Plugin`) ليستهلكها المطوّرون في `<script setup lang=\"ts\">`؟",
        questionEn:
          "What is the most type-safe pattern for exposing a service from a Vue plugin to `<script setup lang=\"ts\">` consumers?",
        optionsAr: [
          "تخزين الخدمة على `window.myService` مباشرةً.",
          "تمرير الخدمة عبر `app.provide(MY_KEY, service)` مع `InjectionKey<T>` وتصدير Composable مثل `useMyService()` يستدعي `inject(MY_KEY)`.",
          "استخدام `app.config.globalProperties` دون أي تعريف أنواع.",
          "نسخ الخدمة في خاصية `data()` لكل مكوّن يدويًا.",
        ],
        optionsEn: [
          "Attaching the service directly onto `window.myService`.",
          "Providing the service via `app.provide(MY_KEY, service)` with a typed `InjectionKey<T>` and exporting a `useMyService()` composable calling `inject(MY_KEY)`.",
          "Assigning it to `app.config.globalProperties` without type definitions.",
          "Copying the service into every component's `data()` manually.",
        ],
        answer: 1,
        explanationAr:
          "الجمع بين `app.provide(KEY, service)` و`InjectionKey<T>` وComposable مرافق يحقق أمان أنواع كاملًا في TypeScript ويكشف نسيان `app.use()` فورًا.",
        explanationEn:
          "Combining `app.provide(KEY, service)` with a typed `InjectionKey<T>` and a companion composable gives full TypeScript safety and clear errors if `app.use()` was omitted.",
      },
      {
        questionAr:
          "لماذا يُمنع استخدام `el.innerHTML = binding.value` داخل التوجيهات المخصّصة؟",
        questionEn:
          "Why must you avoid writing `el.innerHTML = binding.value` inside custom directives?",
        optionsAr: [
          "لأن `innerHTML` لا يعمل داخل المتصفحات الحديثة.",
          "لأنه يتجاوز حماية الهروب التلقائي في Vue ويفتح ثغرة DOM-based XSS عند مرور أي نص غير موثوق.",
          "لأنه يمنع تنفيذ خطاف `unmounted`.",
          "لأن `binding.value` يكون دائمًا رقمًا وليس نصًا.",
        ],
        optionsEn: [
          "Because `innerHTML` is deprecated and non-functional in modern browsers.",
          "Because it bypasses Vue's automatic HTML escaping and opens a DOM-based XSS vulnerability on untrusted input.",
          "Because it prevents the `unmounted` hook from running.",
          "Because `binding.value` is always a number rather than a string.",
        ],
        answer: 1,
        explanationAr:
          "يُفسّر `innerHTML` النص كشيفرة HTML خام، مما يتيح تنفيذ JavaScript خبيث إذا احتوت القيمة على مدخلات مستخدم. استخدم `textContent` أو إنشاء عقد DOM صريحة بدلًا منه.",
        explanationEn:
          "`innerHTML` parses raw HTML, enabling arbitrary JavaScript execution when user input reaches it. Always use `textContent` or explicit DOM node creation instead.",
      },
    ],
  },
  {
    slug: "vue-accessibility-i18n-rtl",
    titleAr: "إتاحة الوصول `Accessibility` والتدويل `i18n` و`RTL/LTR`",
    titleEn: "Accessibility, internationalization, and RTL/LTR in Vue 3",
    summaryAr:
      "بناء تطبيقات Vue 3 شاملة وعالمية منذ اليوم الأول: المعالم الدلالية (`Semantic Landmarks`) وروابط التخطّي (`Skip Links`)، وحبس التركيز (`Focus Trap`) واستعادته في النوافذ المنبثقة، وإعلانات `aria-live` لتحديثات الحالة والمسارات، والتدويل المطبّع بـ`vue-i18n` مع صيغ الجمع والتنسيق المحلي، وخصائص CSS المنطقية (`ms-*` و`ps-*` و`text-start`) والتبديل الديناميكي للاتجاه `dir=\"rtl\"|\"ltr\"`.",
    summaryEn:
      "Building inclusive, multilingual Vue 3 applications from day one: semantic landmarks and skip links, keyboard focus traps and focus restoration for overlays, `aria-live` announcements for async status and route changes, strictly typed `vue-i18n` message schemas and pluralization, logical CSS properties (`ms-*`, `ps-*`, `text-start`), and dynamic `dir=\"rtl\"|\"ltr\"` synchronization.",
    duration: "115 دقيقة",
    source: "https://vuejs.org/guide/best-practices/accessibility.html",
    prerequisitesAr: [
      "إتقان مكوّنات Vue 3 و`useTemplateRef()` و`watchEffect()` و`<Teleport>`.",
      "معرفة أساسية بـHTML الدلالي (`<header>` و`<nav>` و`<main>`) وخصائص CSS / Tailwind CSS.",
      "فهم التوجيه في Vue Router وإدارة الحالة في Pinia أو Composables.",
    ],
    prerequisitesEn: [
      "Solid familiarity with Vue 3 components, `useTemplateRef()`, `watchEffect()`, and `<Teleport>`.",
      "Basic knowledge of semantic HTML (`<header>`, `<nav>`, `<main>`) and CSS / Tailwind CSS utilities.",
      "Understanding of Vue Router navigation and state management via Pinia or composables.",
    ],
    objectivesAr: [
      "هيكلة صفحات Vue باستخدام المعالم الدلالية (`header`، `nav`، `main`، `footer`) ورابط التخطّي (`Skip Link`) وتحديث عنوان الصفحة وإدارة التركيز عند تبدّل المسار.",
      "بناء دالة تركيبية لحبس التركيز بلوحة المفاتيح (`Tab` / `Shift+Tab`) واستعادة التركيز إلى العنصر المُطلِق عند إغلاق النوافذ المنبثقة.",
      "توظيف مناطق `aria-live` (`polite` و`assertive`) لإبلاغ مستخدمي قارئات الشاشة بتحديثات الحالة ونتائج النماذج وتغييرات المسار في SPA.",
      "تهيئة `vue-i18n` بوضع Composition API (`legacy: false`) مع مفاتيح رسائل مطبّعة في TypeScript، وصيغ الجمع (`Pluralization`)، ومكوّن `<i18n-t>` الآمن بدل `v-html`.",
      "تصميم واجهات تعمل بسلاسة في الاتجاهين `RTL` و`LTR` باستخدام الخصائص المنطقية (`ms-*`، `ps-*`، `text-start`) ومزامنة `document.documentElement.dir` و`lang`.",
    ],
    objectivesEn: [
      "Structure Vue layouts with semantic landmarks (`header`, `nav`, `main`, `footer`), skip links, document title updates, and route-change focus management.",
      "Build a reusable keyboard focus-trap composable (`Tab` / `Shift+Tab`) that restores focus to the trigger element when an overlay closes.",
      "Use `aria-live` regions (`polite` and `assertive`) to announce async status updates, form feedback, and SPA route transitions to screen readers.",
      "Configure `vue-i18n` in Composition API mode (`legacy: false`) with TypeScript-typed message keys, pluralization, and safe `<i18n-t>` interpolation instead of `v-html`.",
      "Author bidirectional RTL/LTR layouts using logical CSS properties (`ms-*`, `ps-*`, `text-start`) and dynamic `document.documentElement.dir` and `lang` synchronization.",
    ],
    explanationAr: [
      "إتاحة الوصول (`Accessibility / a11y`) والتدويل (`Internationalization / i18n`) ليسا طبقة تجميلية تُضاف في نهاية المشروع، بل هما قراران معماريان يجب بناؤهما منذ المكوّن الأول. في تطبيقات الصفحة الواحدة (`SPA`) المبنية بـVue 3، لا يعيد المتصفح تحميل الصفحة عند التنقل بين المسارات؛ ولهذا لا يعرف مستخدم قارئ الشاشة أن المحتوى قد تغيّر، وقد يضيع تركيز لوحة المفاتيح ما لم نُصمّم معالم دلالية واضحة، ورابط تخطٍّ للمحتوى الرئيسي، وإعلانات `aria-live` منضبطة.",
      "يمثّل التفاعل الكامل عبر لوحة المفاتيح حجر الأساس في إتاحة الوصول: يجب أن يكون كل عنصر تفاعلي قابلًا للوصول بـ`Tab` باستخدام عناصر HTML الأصلية (`<button>` و`<a href>` بدل `<div @click>`). وعند فتح نافذة منبثقة (`Modal`) أو درج (`Drawer`)، يجب **حبس التركيز (`Focus Trap`)** داخل النافذة بحيث يدور `Tab` و`Shift+Tab` بين عناصرها فقط دون الهروب إلى الخلفية، ثم **استعادة التركيز** بدقة إلى الزر الذي فتحها عند إغلاقها.",
      "على صعيد التدويل، يُعدّ **`vue-i18n`** المكتبة الرسمية لتطبيقات Vue 3. عند تفعيله بوضع `legacy: false` نستخدم `useI18n()` داخل `<script setup lang=\"ts\">` مع تعريف مخطط رسائل مطبّع (`MessageSchema`) يكتشف أخطاء مفاتيح الترجمة وقت الترجمة، ويدعم الاستبدال المعلّم (`Interpolation`) وصيغ الجمع (`Pluralization`) بما في ذلك قواعد الجمع الغنية في اللغة العربية، وتنسيق الأرقام والتواريخ عبر واجهة المتصفح القياسية `Intl`.",
      "ولأن تطبيقات مثل **Sanad Academy** تخدم اللغتين العربية (`RTL`) والإنجليزية (`LTR`) بالتساوي، فإن كتابة خصائص فيزيائية ثابتة مثل `margin-left` أو `text-left` تكسر التصميم فور تبديل اللغة. الحل الهندسي الحديث هو الاعتماد التام على **خصائص CSS المنطقية (`Logical Properties`)** مثل `margin-inline-start` (`ms-*` في Tailwind) و`padding-inline-start` (`ps-*`) و`text-start` و`inset-inline-end`، مع مزامنة سمات `<html lang=\"ar\" dir=\"rtl\">` ديناميكيًا كلما تغيّرت اللغة المختارة.",
    ],
    explanationEn: [
      "Accessibility (`a11y`) and internationalization (`i18n`) are architectural foundations, not post-launch polish. Because a Vue 3 Single-Page Application (SPA) swaps views in place without full browser page reloads, screen-reader users receive no automatic navigation cue and keyboard focus can fall into limbo unless we intentionally provide semantic landmarks, skip links, focus management, and `aria-live` status announcements.",
      "Complete keyboard operability starts with native HTML semantics—using `<button>` and `<a href>` instead of clickable `<div>` tags so focus, `Enter`, and `Space` work out of the box. For modal dialogs and drawers, accessible engineering adds a **focus trap** so `Tab` and `Shift+Tab` cycle strictly within the active dialog, paired with deterministic **focus restoration** back to the invoking trigger on close.",
      "For multilingual interfaces, **`vue-i18n`** is the official Vue 3 solution. Enabling Composition API mode (`legacy: false`) lets `<script setup lang=\"ts\">` components call `useI18n()` against a strictly typed `MessageSchema`, catching typoed translation keys at compile time while supporting parameterized interpolation, pluralization rules (including Arabic's multi-form plurals), and locale-aware number/date formatting via the browser's `Intl` APIs.",
      "Finally, serving both Arabic (`RTL`) and English (`LTR`) users cleanly requires abandoning physical directional properties (`margin-left`, `padding-right`, `text-left`). Modern **CSS Logical Properties**—and their Tailwind equivalents (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `text-end`)—mirror layouts automatically as soon as Vue synchronizes `<html lang=\"...\" dir=\"rtl\" | \"ltr\">`.",
    ],
    sections: [
      {
        title: {
          ar: "المعالم الدلالية (`Landmarks`) وروابط التخطّي (`Skip Links`) وإعلانات `aria-live`",
          en: "Semantic landmarks, skip links, and `aria-live` status announcements",
        },
        paragraphs: {
          ar: [
            "يعتمد مستخدمو قارئات الشاشة على **المعالم الدلالية (`ARIA Landmarks`)** للقفز مباشرةً بين مناطق الصفحة: `<header>` للرأس، و`<nav aria-label=\"...\">` للتنقل، و`<main id=\"main-content\" tabindex=\"-1\">` للمحتوى الرئيسي الوحيد في الصفحة، و`<footer>` للتذييل. كما يوفّر **رابط التخطّي (`Skip Link`)** في بداية الصفحة وسيلة سريعة لمستخدمي لوحة المفاتيح لتجاوز شريط التنقل المتكرر والانتقال بضغطة واحدة إلى `<main>`.",
            "لإبلاغ قارئات الشاشة بالتحديثات غير المتزامنة (مثل \"تم حفظ الإجابة\" أو \"حدث خطأ في الاتصال\" أو \"انتقلت إلى صفحة الدورات\") دون سرقة التركيز من المستخدم، نستخدم مناطق **`aria-live`**. قيمة `aria-live=\"polite\"` (مع `role=\"status\"`) تنتظر حتى ينهي قارئ الشاشة الجملة الحالية ثم يقرأ التحديث بهدوء، بينما تُخصّص `aria-live=\"assertive\"` (مع `role=\"alert\"`) للأخطاء الحرجة العاجلة فقط. ومن المهم إبقاء عنصر `aria-live` موجودًا في DOM منذ البداية وتحديث نصه الداخلي فقط، لأن إدراج العنصر والنص معًا قد تتجاهله بعض قارئات الشاشة.",
          ],
          en: [
            "Screen-reader users navigate pages rapidly by jumping across **semantic landmarks**: `<header>`, `<nav aria-label=\"...\">`, a single `<main id=\"main-content\" tabindex=\"-1\">`, and `<footer>`. Placing a visually hidden **skip link** as the very first focusable control lets keyboard users bypass repetitive navigation bars and land directly on `<main>`.",
            "To announce asynchronous UI updates—such as saved drafts, filter result counts, or SPA route transitions—without yanking keyboard focus away, use **`aria-live` regions**. `aria-live=\"polite\"` (`role=\"status\"`) waits for the screen reader to finish speaking before announcing the change, while `aria-live=\"assertive\"` (`role=\"alert\"`) interrupts immediately and should be reserved for urgent errors. Always keep the live-region container mounted in the DOM and update its text content rather than conditionally mounting it with `v-if`.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from "vue";

const mainRef = useTemplateRef<HTMLElement>("mainRef");
const statusMessage = ref("");
const errorMessage = ref("");

async function skipToMain() {
  await nextTick();
  mainRef.value?.focus();
}

function announceStatus(message: string) {
  // Clearing before setting ensures repeated identical messages are re-announced
  statusMessage.value = "";
  window.requestAnimationFrame(() => {
    statusMessage.value = message;
  });
}
</script>

<template>
  <div class="app-shell">
    <a href="#main-content" class="skip-link" @click.prevent="skipToMain">
      تخطَّ إلى المحتوى الرئيسي
    </a>

    <header class="site-header">
      <nav aria-label="التنقل الرئيسي">
        <a href="/courses">الدورات</a>
        <a href="/tracks">المسارات</a>
      </nav>
    </header>

    <main id="main-content" ref="mainRef" tabindex="-1">
      <h1>لوحة التعلم</h1>
      <button type="button" @click="announceStatus('تم حفظ التقدم بنجاح.')">
        حفظ التقدم
      </button>
    </main>

    <!-- Persistent live regions: always in the DOM -->
    <p role="status" aria-live="polite" aria-atomic="true" class="sr-only">
      {{ statusMessage }}
    </p>
    <p role="alert" aria-live="assertive" aria-atomic="true" class="sr-only">
      {{ errorMessage }}
    </p>

    <footer>© Sanad Academy</footer>
  </div>
</template>

<style scoped>
.skip-link {
  position: absolute;
  inset-block-start: -100%;
  inset-inline-start: 1rem;
  z-index: 100;
  padding: 0.5rem 1rem;
  background: #111827;
  color: #ffffff;
}

.skip-link:focus {
  inset-block-start: 1rem;
}

.sr-only {
  position: absolute;
  width: 1px;
  height: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}
</style>`,
          explanation: {
            ar: "توضح الشيفرة هيكل المعالم الكامل مع رابط التخطّي الذي يظهر عند التركيز باستخدام خصائص منطقية (`inset-inline-start`)، ومنطقتي `aria-live` دائمتي الوجود في DOM للإعلانات الهادئة والتنبيهات الحرجة.",
            en: "Demonstrates semantic landmarks, a focus-visible skip link positioned with logical CSS (`inset-inline-start`), and persistent `polite`/`assertive` `aria-live` regions that reliably announce repeated status messages.",
          },
          expectedOutput: `Pressing Tab reveals "تخطَّ إلى المحتوى الرئيسي"; activating it focuses <main>. Clicking "حفظ التقدم" announces the status via screen reader without moving focus.`,
        },
        table: {
          title: {
            ar: "متى تستخدم `aria-live=\"polite\"` مقابل `aria-live=\"assertive\"`؟",
            en: "Choosing between `aria-live=\"polite\"` and `aria-live=\"assertive\"`",
          },
          headers: {
            ar: ["الإعداد", "الدور المرافق", "سلوك قارئ الشاشة", "أمثلة مناسبة"],
            en: ["Setting", "Companion role", "Screen reader behavior", "Appropriate examples"],
          },
          rows: [
            {
              cellsAr: [
                "`aria-live=\"polite\"`",
                "`role=\"status\"`",
                "ينتظر انتهاء الجملة الحالية ثم يعلن النص",
                "حفظ مسودة، عدد نتائج البحث، الانتقال إلى صفحة جديدة في SPA",
              ],
              cellsEn: [
                "`aria-live=\"polite\"`",
                "`role=\"status\"`",
                "Waits for current speech to finish before announcing",
                "Draft saved, filter result count, SPA route navigation",
              ],
            },
            {
              cellsAr: [
                "`aria-live=\"assertive\"`",
                "`role=\"alert\"`",
                "يقاطع القراءة الحالية فورًا للإعلان العاجل",
                "فشل حرج في إرسال نموذج، انتهاء وشيك للجلسة، انقطاع الاتصال",
              ],
              cellsEn: [
                "`aria-live=\"assertive\"`",
                "`role=\"alert\"`",
                "Interrupts current speech immediately",
                "Critical form submission error, session expiry warning, offline alert",
              ],
            },
            {
              cellsAr: [
                "`aria-live=\"off\"`",
                "افتراضي",
                "لا يعلن التغييرات تلقائيًا",
                "مؤقتات ثوانٍ متغيرة باستمرار لتجنّب إزعاج المستخدم",
              ],
              cellsEn: [
                "`aria-live=\"off\"`",
                "Default",
                "Does not announce mutations automatically",
                "Rapidly ticking countdown timers to avoid speech spam",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حبس التركيز بلوحة المفاتيح (`Focus Trap`) واستعادته في النوافذ المنبثقة",
          en: "Keyboard focus traps and focus restoration in dialogs",
        },
        paragraphs: {
          ar: [
            "عند فتح نافذة منبثقة (`Modal`)، إذا ضغط المستخدم على `Tab` عدة مرات وخرج التركيز إلى الأزرار والروابط الموجودة خلف الخلفية المعتمة، تصبح النافذة معطوبة من ناحية إتاحة الوصول. يحل **حبس التركيز (`Focus Trap`)** هذه المشكلة باعتراض مفتاح `Tab`: عند الوقوف على آخر عنصر قابل للتركيز والضغط على `Tab`، يعود التركيز إلى أول عنصر داخل النافذة؛ وعند الوقوف على أول عنصر والضغط على `Shift+Tab`، يقفز التركيز إلى آخر عنصر.",
            "بناء `useFocusTrap(containerRef, isActive)` كدالة تركيبية مستقلة يجعل هذا السلوك قابلًا لإعادة الاستخدام في كل النوافذ المنبثقة والأدراج. تلتقط الدالة العنصر المركّز قبل التفعيل (`document.activeElement`)، وتنقل التركيز إلى أول عنصر تفاعلي داخل الحاوية بعد `nextTick()`، وتستعيده عند الإلغاء أو التدمير. ولتقوية الحماية في المتصفحات الحديثة، يمكن أيضًا تطبيق سمة HTML القياسية `inert` على حاوية التطبيق الخلفية أثناء فتح النافذة المنبثقة.",
          ],
          en: [
            "If pressing `Tab` inside an open modal lets keyboard focus escape behind the backdrop onto background links, the dialog fails WCAG keyboard standards. A **focus trap** intercepts `Tab` and `Shift+Tab`: tabbing past the last focusable element wraps back to the first, and `Shift+Tab` from the first wraps to the last.",
            "Encapsulating this behavior in a reusable `useFocusTrap(containerRef, isActive)` composable makes every modal and drawer compliant by default. It captures `document.activeElement` before activation, focuses the first interactive child after `nextTick()`, cycles `Tab`/`Shift+Tab`, and restores focus on deactivation or unmount. In modern browsers, pairing it with the native `inert` attribute on background shells further shields background nodes from both keyboard and screen-reader traversal.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { nextTick, onBeforeUnmount, watch, type Ref } from "vue";

const FOCUSABLE_SELECTOR = [
  "a[href]",
  "button:not([disabled])",
  "input:not([disabled]):not([type='hidden'])",
  "select:not([disabled])",
  "textarea:not([disabled])",
  "[tabindex]:not([tabindex='-1'])",
].join(", ");

export function useFocusTrap(
  containerRef: Readonly<Ref<HTMLElement | null>>,
  isActive: Ref<boolean>,
) {
  let previousFocus: HTMLElement | null = null;

  function getFocusable(container: HTMLElement): HTMLElement[] {
    return Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => el.offsetParent !== null,
    );
  }

  function handleKeydown(event: KeyboardEvent) {
    if (event.key !== "Tab") return;
    const container = containerRef.value;
    if (!container) return;

    const focusables = getFocusable(container);
    if (focusables.length === 0) {
      event.preventDefault();
      container.focus();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement;

    if (event.shiftKey && (active === first || active === container)) {
      event.preventDefault();
      last.focus();
    } else if (!event.shiftKey && active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  function deactivate() {
    document.removeEventListener("keydown", handleKeydown);
    previousFocus?.focus();
    previousFocus = null;
  }

  watch(isActive, async (active) => {
    if (active) {
      previousFocus = document.activeElement as HTMLElement | null;
      document.addEventListener("keydown", handleKeydown);
      await nextTick();
      const container = containerRef.value;
      if (!container) return;
      const focusables = getFocusable(container);
      (focusables[0] ?? container).focus();
    } else {
      deactivate();
    }
  });

  onBeforeUnmount(() => {
    if (isActive.value) deactivate();
  });
}`,
          explanation: {
            ar: "تحصر `useFocusTrap` تنقل `Tab` و`Shift+Tab` داخل العناصر المرئية القابلة للتركيز في الحاوية، وتعود إلى الحاوية نفسها إذا لم تحوِ عناصر تفاعلية، وتعيد التركيز للزر الأصلي عند الإغلاق أو التدمير.",
            en: "`useFocusTrap` cycles `Tab` and `Shift+Tab` across visible focusable descendants, falls back to the container if none exist, and guarantees focus restoration on close or unmount.",
          },
          expectedOutput: `Opening dialog focuses its first button; Tab wraps from last to first; closing returns focus to the trigger button.`,
        },
      },
      {
        title: {
          ar: "التدويل المطبّع بـ`vue-i18n` وصيغ الجمع والتمرير الآمن للمكوّنات",
          en: "Typed `vue-i18n` message keys, pluralization, and XSS-safe interpolation",
        },
        paragraphs: {
          ar: [
            "في Vue 3 نُهيّئ `vue-i18n` عبر `createI18n<[MessageSchema], 'ar' | 'en'>({ legacy: false, locale: 'ar', fallbackLocale: 'en', messages })`. تمرير نوع `MessageSchema` المشتق من ملف الرسائل الإنجليزية أو العربية (`type MessageSchema = typeof ar`) يمكّن TypeScript وIDE من الإكمال التلقائي لكل مفتاح ترجمة ورفض أي مفتاح غير موجود في وقت الترجمة، كما يُلزم جميع اللغات بالالتزام بالبنية نفسها.",
            "تدعم `vue-i18n` صيغ الجمع (`Pluralization`) بفصل الصيغ بعلامة `|` (مثل `'لا دروس | درس واحد | درسان | {count} دروس'`), ويمكن تخصيص دالة `pluralRules` للغة العربية التي تميّز 6 أشكال للجمع (صفر، مفرد، مثنى، جمع قلة 3–10، 11–99، ومضاعفات المئة). ولإدراج رابط أو تنسيق غامق داخل جملة مترجمة دون أي خطر XSS، نستخدم مكوّن `<i18n-t keypath=\"...\">` مع منافذ مسمّاة بدل وضع وسوم HTML داخل سلاسل الترجمة وتصييرها بـ`v-html`.",
          ],
          en: [
            "In Vue 3, initialize `vue-i18n` in Composition API mode via `createI18n<[MessageSchema], 'ar' | 'en'>({ legacy: false, locale: 'ar', fallbackLocale: 'en', messages })`. Deriving `MessageSchema` from your primary locale dictionary (`type MessageSchema = typeof en`) gives full TypeScript autocomplete and compile-time verification for every `t('...')` call while ensuring all locale bundles stay structurally aligned.",
            "`vue-i18n` supports pipe-delimited plural forms (`'no lessons | 1 lesson | {count} lessons'`) and custom `pluralRules` functions—essential for Arabic's six grammatical plural categories (zero, one, two, few 3–10, many 11–99, other). Whenever a translated sentence needs embedded links or bold styling, use `<i18n-t keypath=\"...\">` with named slots instead of embedding raw HTML inside translation strings and rendering via `v-html`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `import { createI18n } from "vue-i18n";

const en = {
  nav: {
    courses: "Courses",
    skipToContent: "Skip to main content",
  },
  course: {
    lessonCount: "No lessons | 1 lesson | {count} lessons",
    agreement: "By enrolling, you accept our {terms}.",
    termsLabel: "Terms of Study",
  },
} as const;

// TypeScript enforces that Arabic provides every key declared in English
export type MessageSchema = {
  nav: { courses: string; skipToContent: string };
  course: { lessonCount: string; agreement: string; termsLabel: string };
};

const ar: MessageSchema = {
  nav: {
    courses: "الدورات",
    skipToContent: "تخطَّ إلى المحتوى الرئيسي",
  },
  course: {
    lessonCount: "لا توجد دروس | درس واحد | درسان | {count} دروس | {count} درسًا | {count} درس",
    agreement: "بتسجيلك، فإنك توافق على {terms}.",
    termsLabel: "شروط الدراسة",
  },
};

function arabicPluralRule(choice: number): number {
  if (choice === 0) return 0;
  if (choice === 1) return 1;
  if (choice === 2) return 2;
  const mod100 = choice % 100;
  if (mod100 >= 3 && mod100 <= 10) return 3;
  if (mod100 >= 11 && mod100 <= 99) return 4;
  return 5;
}

export const i18n = createI18n<[MessageSchema], "ar" | "en">({
  legacy: false,
  locale: "ar",
  fallbackLocale: "en",
  messages: { ar, en },
  pluralRules: {
    ar: arabicPluralRule,
  },
});`,
          explanation: {
            ar: "يعرّف الملف مخطط `MessageSchema` مشتركًا بين العربية والإنجليزية وقاعدة جمع عربية دقيقة بست حالات، ثم يثبّت `i18n` عبر `app.use(i18n)`. في القالب نكتب `t('course.lessonCount', count)` و`<i18n-t keypath=\"course.agreement\"><template #terms><a href=\"/terms\">{{ t('course.termsLabel') }}</a></template></i18n-t>`.",
            en: "Enforces a shared `MessageSchema` across Arabic and English and implements Arabic's 6-form CLDR plural rule. In templates, use `t('course.lessonCount', count)` and `<i18n-t keypath=\"course.agreement\">` with a `#terms` slot for safe interactive markup.",
          },
          expectedOutput: `t("course.lessonCount", 0)  -> "لا توجد دروس"
t("course.lessonCount", 2)  -> "درسان"
t("course.lessonCount", 5)  -> "5 دروس"
t("course.lessonCount", 15) -> "15 درسًا"`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تجنّب HTML غير الموثوق في سلاسل `vue-i18n` و`v-html`",
            en: "Never render untrusted HTML inside `vue-i18n` translations with `v-html`",
          },
          body: {
            ar: "وضع وسوم HTML داخل ملفات الترجمة ثم عرضها عبر `v-html=\"t('welcome', { name: userInput })\"` يفتح ثغرة XSS خطيرة لأن `userInput` يُحقن داخل HTML غير مهروب. استخدم دائمًا `{{ t(...) }}` للنصوص العادية، ومكوّن `<i18n-t>` مع منافذ Vue التصريحية لأي روابط أو تنسيقات مضمّنة داخل الترجمة.",
            en: "Embedding HTML in locale strings and rendering with `v-html=\"t('welcome', { name: userInput })\"` creates a severe XSS vector because interpolated user values become raw HTML. Always use `{{ t(...) }}` for text and `<i18n-t>` component slots for embedded links or rich formatting.",
          },
        },
      },
      {
        title: {
          ar: "خصائص CSS المنطقية (`ms-*` / `ps-*` / `text-start`) وتبديل `dir=\"rtl\"|\"ltr\"` ديناميكيًا",
          en: "Logical CSS properties (`ms-*`, `ps-*`, `text-start`) and dynamic `dir=\"rtl\"|\"ltr\"`",
        },
        paragraphs: {
          ar: [
            "عند بناء واجهة ثنائية الاتجاه (`RTL` للعربية و`LTR` للإنجليزية)، يجب التوقف تمامًا عن استخدام الخصائص الفيزيائية (`left`/`right`) واستبدالها بـ**الخصائص المنطقية (`CSS Logical Properties`)** المعتمدة على محور السطر (`inline`) ومحور الكتلة (`block`). في Tailwind CSS نستخدم `ms-4` بدل `ml-4`، و`pe-6` بدل `pr-6`، و`text-start` بدل `text-left`، و`border-s-4` بدل `border-l-4`، و`start-4`/`end-4` بدل `left-4`/`right-4`. بهذه الطريقة ينعكس التخطيط تلقائيًا دون كتابة قواعد `.rtl` منفصلة ومكررة.",
            "لإتمام التجربة ثنائية الاتجاه، نربط تغيّر اللغة في `vue-i18n` بمراقب `watchEffect()` يُحدّث سمتَي `document.documentElement.lang` و`document.documentElement.dir` معًا، ويحفظ التفضيل في `localStorage` بأمان. انتبه أيضًا للأيقونات الاتجاهية (مثل أسهم «التالي» و«السابق»): تعكس الأيقونات الدالة على الاتجاه عبر `rtl:-scale-x-100` (أو `transform: scaleX(-1)` في RTL)، بينما تبقى الأيقونات المحايدة مثل الساعة أو علامة الصح كما هي، وتُحاط مقتطفات الشيفرة والأرقام الهاتفية وعناوين URL بـ`dir=\"ltr\"` حتى لا تنقلب علامات الترقيم داخل فقرة عربية.",
          ],
          en: [
            "Supporting both Arabic (`RTL`) and English (`LTR`) cleanly means replacing physical `left`/`right` utilities with **CSS Logical Properties** anchored to the `inline` (reading direction) and `block` (flow direction) axes. In Tailwind CSS, write `ms-4` instead of `ml-4`, `pe-6` instead of `pr-6`, `text-start` instead of `text-left`, `border-s-4` instead of `border-l-4`, and `start-4`/`end-4` instead of `left-4`/`right-4`. The entire layout flips automatically with zero duplicated `.rtl` overrides.",
            "Pair logical styling with a reactive `watchEffect()` that synchronizes `document.documentElement.lang` and `document.documentElement.dir` whenever the active `vue-i18n` locale changes. Mirror directional icons (back/forward chevrons) using `rtl:-scale-x-100`, keep non-directional icons (checkmarks, clocks) unmirrored, and mark inline code snippets, URLs, or phone numbers with `dir=\"ltr\"` so bidirectional punctuation renders accurately inside Arabic prose.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, watchEffect } from "vue";
import { useI18n } from "vue-i18n";

type AppLocale = "ar" | "en";

const { locale, t } = useI18n();

const direction = computed<"rtl" | "ltr">(() => (locale.value === "ar" ? "rtl" : "ltr"));

watchEffect(() => {
  const current = locale.value as AppLocale;
  document.documentElement.lang = current;
  document.documentElement.dir = direction.value;
});

function toggleLocale() {
  locale.value = locale.value === "ar" ? "en" : "ar";
}
</script>

<template>
  <article class="rounded-xl border border-s-4 border-sky-600 p-4 ps-6 text-start">
    <div class="flex items-center justify-between gap-4">
      <h2 class="text-lg font-semibold">{{ t("nav.courses") }}</h2>
      <button
        type="button"
        class="ms-auto rounded-lg border px-3 py-1.5 text-sm"
        @click="toggleLocale"
      >
        {{ locale === "ar" ? "English (LTR)" : "العربية (RTL)" }}
      </button>
    </div>

    <p class="mt-3 text-start">
      <i18n-t keypath="course.agreement">
        <template #terms>
          <a href="/terms" class="underline">{{ t("course.termsLabel") }}</a>
        </template>
      </i18n-t>
    </p>

    <!-- Force LTR on code identifiers inside RTL prose -->
    <p class="mt-2 text-start">
      <code dir="ltr" class="inline-block rounded bg-slate-100 px-2 py-0.5">
        useI18n()
      </code>
    </p>
  </article>
</template>`,
          explanation: {
            ar: "يُزامن `watchEffect` سمتَي `lang` و`dir` على `<html>` فور تبديل اللغة، وتستخدم البطاقة خصائص Tailwind المنطقية (`border-s-4` و`ps-6` و`ms-auto` و`text-start`) ومكوّن `<i18n-t>` الآمن مع `dir=\"ltr\"` للشيفرة البرمجية.",
            en: "`watchEffect` keeps `<html lang>` and `<html dir>` synchronized on locale toggle; the card uses Tailwind logical classes (`border-s-4`, `ps-6`, `ms-auto`, `text-start`), XSS-safe `<i18n-t>`, and `dir=\"ltr\"` for embedded code.",
          },
          expectedOutput: `In Arabic: <html lang="ar" dir="rtl"> -> border accent on the right, text aligned right, button pushed to the left.
In English: <html lang="en" dir="ltr"> -> border accent on the left, text aligned left, button pushed to the right.`,
        },
        table: {
          title: {
            ar: "الانتقال من الخصائص الفيزيائية إلى الخصائص المنطقية في CSS وTailwind",
            en: "Migrating from physical to logical properties in CSS and Tailwind",
          },
          headers: {
            ar: ["الخاصية الفيزيائية (تجنّبها)", "الخاصية المنطقية في CSS", "صنف Tailwind المنطقي"],
            en: ["Physical (avoid)", "CSS Logical Property", "Tailwind logical utility"],
          },
          rows: [
            {
              cellsAr: ["`margin-left` / `ml-4`", "`margin-inline-start`", "`ms-4`"],
              cellsEn: ["`margin-left` / `ml-4`", "`margin-inline-start`", "`ms-4`"],
            },
            {
              cellsAr: ["`padding-right` / `pr-6`", "`padding-inline-end`", "`pe-6`"],
              cellsEn: ["`padding-right` / `pr-6`", "`padding-inline-end`", "`pe-6`"],
            },
            {
              cellsAr: ["`text-align: left` / `text-left`", "`text-align: start`", "`text-start`"],
              cellsEn: ["`text-align: left` / `text-left`", "`text-align: start`", "`text-start`"],
            },
            {
              cellsAr: ["`border-left` / `border-l-4`", "`border-inline-start`", "`border-s-4`"],
              cellsEn: ["`border-left` / `border-l-4`", "`border-inline-start`", "`border-s-4`"],
            },
            {
              cellsAr: ["`right: 1rem` / `right-4`", "`inset-inline-end: 1rem`", "`end-4`"],
              cellsEn: ["`right: 1rem` / `right-4`", "`inset-inline-end: 1rem`", "`end-4`"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصيير منطقة `aria-live` شرطيًا عبر `v-if` أو استخدام `<div @click>` بدل `<button>`",
          en: "Conditionally mounting `aria-live` regions with `v-if` or using `<div @click>`",
        },
        body: {
          ar: "عند استخدام `<p v-if=\"msg\" aria-live=\"polite\">{{ msg }}</p>`، تفشل عدة قارئات شاشة في قراءة الرسالة لأنها تراقب تغيّر محتوى منطقة موجودة مسبقًا في DOM. أبقِ العنصر موجودًا دائمًا وحدّث نصه فقط. وبالمثل، لا تستبدل `<button>` بـ`<div @click>` فتخسر دعم `Tab` و`Enter` و`Space` ودور الزر تلقائيًا.",
          en: "Conditionally rendering `<p v-if=\"msg\" aria-live=\"polite\">` often fails to announce in screen readers because assistive tech watches mutations inside an already-mounted live region. Keep the region in the DOM permanently and update its text. Likewise, use `<button type=\"button\">` instead of `<div @click>` to preserve keyboard and ARIA semantics.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان تحديث `document.documentElement.lang` مع `dir` أو خلط `ml-*` مع `ms-*`",
          en: "Updating `dir` without `lang` or mixing physical `ml-*` with logical `ms-*`",
        },
        body: {
          ar: "تحديث `dir=\"rtl\"` وحده دون تحديث `lang=\"ar\"` يجعل قارئات الشاشة تنطق النص العربي بنبرة إنجليزية غير مفهومة، كما يؤثر على خطوط المتصفح ووصل الكلمات. وخلط `ml-4` مع `ms-4` في نفس المكوّن يخلق فراغات غير متماثلة عند تبديل اللغة.",
          en: "Changing `dir=\"rtl\"` without updating `lang=\"ar\"` causes screen readers to pronounce Arabic using an English voice synthesizer. Mixing physical (`ml-4`) and logical (`ms-4`) utilities in the same component produces asymmetrical spacing when switching locales.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إعلان تغيّر المسار وتحديث `<title>` في تطبيق Vue Router",
          en: "Exercise 1: Announcing route transitions and updating `<title>` in Vue Router",
        },
        prompt: {
          ar: "اكتب Composable باسم `useRouteAnnouncer()` يراقب تغيّر `route.fullPath` في Vue Router، ويُحدّث `document.title` بنص مترجم من `route.meta.titleKey`، ويُرجع `announcement` متفاعلاً ليُعرض داخل منطقة `aria-live=\"polite\"`.",
          en: "Write a `useRouteAnnouncer()` composable watching `route.fullPath` in Vue Router that updates `document.title` using a translated `route.meta.titleKey` and exposes a reactive `announcement` string for an `aria-live=\"polite\"` region.",
        },
        requirements: {
          ar: [
            "قراءة `route.meta.titleKey` واستخدام `useI18n()` لترجمة عنوان الصفحة الحالية مع عنوان افتراضي عند غياب المفتاح.",
            "تحديث `document.title` بصيغة `\"<عنوان الصفحة> | Sanad Academy\"`.",
            "تفريغ `announcement` ثم تعيينه في الإطار التالي (`requestAnimationFrame`) ليقرأه قارئ الشاشة حتى عند العودة إلى نفس العنوان.",
          ],
          en: [
            "Read `route.meta.titleKey` and translate it with `useI18n()`, falling back to a default title when omitted.",
            "Set `document.title` to `\"<Page Title> | Sanad Academy\"`.",
            "Reset `announcement` and set it on the next animation frame so screen readers announce even repeated page titles.",
          ],
        },
        hint: {
          ar: "راقب كلًا من `() => route.fullPath` و`locale` حتى يتحدّث `document.title` فور تبديل اللغة دون الحاجة للانتقال لمسار جديد.",
          en: "Watch both `() => route.fullPath` and `locale` so `document.title` updates immediately when the user toggles language on the same route.",
        },
        solution: {
          language: "typescript",
          code: `import { ref, watch } from "vue";
import { useRoute } from "vue-router";
import { useI18n } from "vue-i18n";

export function useRouteAnnouncer() {
  const route = useRoute();
  const { t, locale } = useI18n();
  const announcement = ref("");

  watch(
    [() => route.fullPath, locale],
    () => {
      const titleKey =
        typeof route.meta.titleKey === "string" ? route.meta.titleKey : "nav.courses";
      const pageTitle = t(titleKey);
      document.title = \`\${pageTitle} | Sanad Academy\`;

      announcement.value = "";
      window.requestAnimationFrame(() => {
        announcement.value = pageTitle;
      });
    },
    { immediate: true },
  );

  return { announcement };
}`,
          explanation: {
            ar: "يضمن مراقبة `route.fullPath` و`locale` معًا تحديث عنوان التبويب وإعلان قارئ الشاشة فور التنقل أو تغيير اللغة.",
            en: "Watching both `route.fullPath` and `locale` keeps the browser tab title and screen-reader announcement synchronized on both navigation and language switches.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بطاقة درس ثنائية الاتجاه (`RTL/LTR`) مع `<i18n-t>` و`Intl.NumberFormat`",
          en: "Exercise 2: Bidirectional (`RTL/LTR`) lesson card with `<i18n-t>` and `Intl.NumberFormat`",
        },
        prompt: {
          ar: "ابنِ مكوّن `LocaleLessonCard.vue` يعرض عدد الدروس بصيغة الجمع الصحيحة عبر `vue-i18n`، وينسّق نسبة الإنجاز باستخدام `Intl.NumberFormat` وفق اللغة النشطة، ويدعم RTL وLTR بالكامل دون أي خاصية فيزيائية (`left`/`right`).",
          en: "Build `LocaleLessonCard.vue` displaying a pluralized lesson count via `vue-i18n`, formatting completion percentage with `Intl.NumberFormat` for the active locale, and supporting RTL/LTR purely via logical CSS utilities.",
        },
        requirements: {
          ar: [
            "استقبال `lessonCount: number` و`completionRatio: number` (بين 0 و1) عبر `defineProps`.",
            "استخدام `computed` مع `new Intl.NumberFormat(locale.value, { style: 'percent' })` لتنسيق النسبة المئوية محليًا.",
            "استخدام `ms-*` و`pe-*` و`text-start` و`rtl:-scale-x-100` لأيقونة سهم المتابعة، مع `aria-hidden=\"true\"` على الأيقونة الزخرفية.",
          ],
          en: [
            "Accept `lessonCount: number` and `completionRatio: number` (0 to 1) via `defineProps`.",
            "Format the completion percentage reactively via `computed` and `new Intl.NumberFormat(locale.value, { style: 'percent' })`.",
            "Use `ms-*`, `pe-*`, `text-start`, and `rtl:-scale-x-100` on the directional arrow icon with `aria-hidden=\"true\"`.",
          ],
        },
        hint: {
          ar: "مرّر `aria-hidden=\"true\"` على السهم حتى لا يقرأ قارئ الشاشة رمزًا غير مفيد بجانب نص الزر.",
          en: "Add `aria-hidden=\"true\"` to the arrow symbol so screen readers announce only the meaningful link label.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { computed } from "vue";
import { useI18n } from "vue-i18n";

const { lessonCount, completionRatio } = defineProps<{
  lessonCount: number;
  completionRatio: number;
}>();

const { t, locale } = useI18n();

const formattedPercent = computed(() =>
  new Intl.NumberFormat(locale.value, { style: "percent" }).format(completionRatio),
);
</script>

<template>
  <article class="rounded-xl border border-s-4 border-emerald-600 p-4 ps-5 text-start">
    <p class="text-sm font-medium">
      {{ t("course.lessonCount", lessonCount) }}
    </p>
    <p class="mt-1 text-xs text-slate-600">
      {{ formattedPercent }}
    </p>
    <a
      href="/lessons/next"
      class="mt-3 inline-flex items-center gap-2 pe-1 text-sm font-semibold"
    >
      <span>{{ t("nav.courses") }}</span>
      <span aria-hidden="true" class="ms-1 inline-block rtl:-scale-x-100">→</span>
    </a>
  </article>
</template>`,
          explanation: {
            ar: "تُنسّق النسبة المئوية تلقائيًا وفق اللغة النشطة، ويعكس الصنف `rtl:-scale-x-100` السهم في العربية مع إخفائه عن قارئ الشاشة عبر `aria-hidden=\"true\"`.",
            en: "Formats percentages automatically for the active locale and flips the arrow in RTL with `rtl:-scale-x-100` while hiding the decorative glyph via `aria-hidden=\"true\"`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم المعالم الدلالية (`header`، `nav`، `main`، `footer`) ورابط التخطّي (`Skip Link`) وعناصر HTML التفاعلية الأصلية (`<button>` و`<a href>`).",
      "احبس التركيز بلوحة المفاتيح (`Tab` / `Shift+Tab`) داخل النوافذ المنبثقة وأعد التركيز إلى الزر المُطلِق عند الإغلاق أو التدمير.",
      "أبقِ مناطق `aria-live` (`polite` و`assertive`) موجودة دائمًا في DOM وحدّث نصها فقط لضمان إعلانها الموثوق.",
      "هيّئ `vue-i18n` بوضع `legacy: false` ومخطط رسائل مطبّع في TypeScript، واستخدم `<i18n-t>` بدل `v-html` لمنع ثغرات XSS في الترجمات.",
      "اعتمد خصائص CSS المنطقية (`ms-*`، `ps-*`، `text-start`، `border-s-*`) وزامن `document.documentElement.dir` و`lang` مع اللغة النشطة.",
    ],
    takeawaysEn: [
      "Build layouts with semantic landmarks (`header`, `nav`, `main`, `footer`), skip links, and native interactive elements (`<button>`, `<a href>`).",
      "Trap `Tab` and `Shift+Tab` inside open modals/drawers and deterministically restore focus to the trigger element on close or unmount.",
      "Keep `aria-live` (`polite` / `assertive`) containers mounted permanently in the DOM and mutate their text content for reliable screen-reader announcements.",
      "Configure `vue-i18n` with `legacy: false` and a typed `MessageSchema`, and always use `<i18n-t>` instead of `v-html` to prevent XSS in translations.",
      "Use CSS logical properties (`ms-*`, `ps-*`, `text-start`, `border-s-*`) and synchronize both `document.documentElement.dir` and `lang` with the active locale.",
    ],
    glossary: [
      {
        term: "Semantic Landmarks",
        definition: {
          ar: "عناصر HTML الدلالية (`header`، `nav`، `main`، `aside`، `footer`) التي ترسم خريطة هيكلية للصفحة لقارئات الشاشة.",
          en: "Semantic HTML regions (`header`, `nav`, `main`, `aside`, `footer`) that let assistive technologies jump directly across page sections.",
        },
      },
      {
        term: "Focus Trap",
        definition: {
          ar: "نمط إتاحة وصول يحصر تنقل `Tab` و`Shift+Tab` داخل نافذة منبثقة نشطة حتى تُغلق ثم يعيد التركيز لمكانه السابق.",
          en: "An accessibility pattern constraining `Tab` and `Shift+Tab` cycling within an active modal dialog until closed, then restoring prior focus.",
        },
      },
      {
        term: "aria-live",
        definition: {
          ar: "سمة ARIA تخبر قارئ الشاشة بقراءة التحديثات النصية الديناميكية داخل العنصر إما بهدوء (`polite`) أو فورًا (`assertive`).",
          en: "An ARIA attribute instructing screen readers to announce dynamic text updates either politely (`polite`) or immediately (`assertive`).",
        },
      },
      {
        term: "vue-i18n",
        definition: {
          ar: "مكتبة التدويل الرسمية في Vue 3 لدعم الترجمات المطبّعة والجمع وتنسيق الأرقام والتواريخ عبر `useI18n()` و`<i18n-t>`.",
          en: "The official Vue 3 internationalization plugin providing typed message translation, pluralization, and safe `<i18n-t>` interpolation.",
        },
      },
      {
        term: "CSS Logical Properties",
        definition: {
          ar: "خصائص CSS تعتمد على اتجاه القراءة (`inline-start`/`inline-end`) بدل اليسار واليمين الثابتين، مما يدعم RTL وLTR تلقائيًا.",
          en: "Flow-relative CSS properties (`inline-start`, `inline-end`) replacing physical left/right rules so layouts mirror automatically between RTL and LTR.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, nextTick, ref, useId, useTemplateRef, watchEffect } from "vue";

type Locale = "ar" | "en";

const messages = {
  ar: {
    skip: "تخطَّ إلى المحتوى الرئيسي",
    heading: "إعدادات الوصول واللغة",
    toggleLang: "Switch to English (LTR)",
    openDialog: "فتح نافذة التأكيد",
    dialogTitle: "تأكيد تحديث التفضيلات",
    confirm: "حفظ التفضيلات",
    close: "إغلاق",
    savedStatus: "تم حفظ تفضيلات اللغة وإتاحة الوصول.",
  },
  en: {
    skip: "Skip to main content",
    heading: "Accessibility & Locale Settings",
    toggleLang: "التبديل إلى العربية (RTL)",
    openDialog: "Open confirmation dialog",
    dialogTitle: "Confirm preference update",
    confirm: "Save preferences",
    close: "Close",
    savedStatus: "Locale and accessibility preferences saved.",
  },
} as const;

const locale = ref<Locale>("ar");
const dir = computed<"rtl" | "ltr">(() => (locale.value === "ar" ? "rtl" : "ltr"));
const t = computed(() => messages[locale.value]);

const dialogOpen = ref(false);
const liveStatus = ref("");
const titleId = useId();
const mainRef = useTemplateRef<HTMLElement>("mainRef");
const confirmBtnRef = useTemplateRef<HTMLButtonElement>("confirmBtnRef");
let triggerEl: HTMLElement | null = null;

watchEffect(() => {
  document.documentElement.lang = locale.value;
  document.documentElement.dir = dir.value;
});

async function openDialog() {
  triggerEl = document.activeElement as HTMLElement | null;
  dialogOpen.value = true;
  await nextTick();
  confirmBtnRef.value?.focus();
}

function closeDialog() {
  dialogOpen.value = false;
  triggerEl?.focus();
  triggerEl = null;
}

function saveAndClose() {
  closeDialog();
  liveStatus.value = "";
  window.requestAnimationFrame(() => {
    liveStatus.value = t.value.savedStatus;
  });
}
</script>

<template>
  <div :dir="dir" class="p-4 text-start">
    <a href="#main-content" class="sr-only focus:not-sr-only" @click.prevent="mainRef?.focus()">
      {{ t.skip }}
    </a>

    <main id="main-content" ref="mainRef" tabindex="-1" class="space-y-4">
      <h1 class="text-xl font-bold">{{ t.heading }}</h1>
      <div class="flex gap-3">
        <button type="button" class="border px-3 py-1.5" @click="locale = locale === 'ar' ? 'en' : 'ar'">
          {{ t.toggleLang }}
        </button>
        <button type="button" class="border px-3 py-1.5" @click="openDialog">
          {{ t.openDialog }}
        </button>
      </div>
    </main>

    <Teleport to="body">
      <div v-if="dialogOpen" class="fixed inset-0 bg-black/40 p-6" @keydown.esc="closeDialog">
        <div role="dialog" aria-modal="true" :aria-labelledby="titleId" class="mx-auto max-w-md bg-white p-5 text-start">
          <h2 :id="titleId" class="font-semibold">{{ t.dialogTitle }}</h2>
          <div class="mt-4 flex justify-end gap-2">
            <button ref="confirmBtnRef" type="button" class="border px-3 py-1" @click="saveAndClose">
              {{ t.confirm }}
            </button>
            <button type="button" class="border px-3 py-1" @click="closeDialog">
              {{ t.close }}
            </button>
          </div>
        </div>
      </div>
    </Teleport>

    <p role="status" aria-live="polite" aria-atomic="true" class="sr-only">
      {{ liveStatus }}
    </p>
  </div>
</template>`,
    quiz: [
      {
        questionAr:
          "ما السبب الرئيسي لضرورة إبقاء عنصر `aria-live=\"polite\"` موجودًا باستمرار في DOM وتحديث نصه الداخلي بدلًا من إظهاره بـ`v-if`؟",
        questionEn:
          "Why should an `aria-live=\"polite\"` container stay mounted in the DOM permanently rather than being toggled with `v-if`?",
        optionsAr: [
          "لأن `v-if` يمنع استخدام سمات `aria-*` في قوالب Vue.",
          "لأن قارئات الشاشة تراقب التغييرات داخل منطقة حية موجودة مسبقًا، وقد تتجاهل عنصرًا يُدرج في DOM مع نصه دفعة واحدة.",
          "لأن `aria-live` يعمل فقط على وسم `<main>`.",
          "لأن استخدام `v-if` يسبّب تعارضًا مع اتجاه `dir=\"rtl\"`.",
        ],
        optionsEn: [
          "Because Vue disallows `aria-*` attributes on elements using `v-if`.",
          "Because screen readers observe mutations inside an already-mounted live region and often ignore nodes inserted with text in one step.",
          "Because `aria-live` is only valid on `<main>`.",
          "Because `v-if` breaks `dir=\"rtl\"` layout mirroring.",
        ],
        answer: 1,
        explanationAr:
          "تراقب تقنيات المساعدة التعديلات النصية التي تطرأ على عقدة `aria-live` مُثبّتة مسبقًا في شجرة الإتاحة؛ لذا فإن إبقاء العقدة ثابتة وتحديث محتواها يضمن إعلانها الموثوق.",
        explanationEn:
          "Assistive technologies listen for text mutations inside an existing `aria-live` node; keeping the container mounted and updating its text ensures consistent announcements.",
      },
      {
        questionAr:
          "عند بناء نافذة منبثقة (`Modal`) قابلة للوصول في Vue 3، ماذا يجب أن يحدث لتركيز لوحة المفاتيح عند إغلاق النافذة؟",
        questionEn:
          "In an accessible Vue 3 modal dialog, what should happen to keyboard focus when the modal closes?",
        optionsAr: [
          "إزالته تمامًا عبر `document.activeElement.blur()` ليبقى على `<body>`.",
          "نقله دائمًا إلى أول رابط في `<header>`.",
          "استعادته برمجيًا إلى العنصر الذي فتح النافذة المنبثقة (`trigger element`).",
          "لا حاجة لأي إجراء لأن `<Teleport>` يعيد التركيز تلقائيًا.",
        ],
        optionsEn: [
          "Call `blur()` so focus resets to `<body>`.",
          "Always move focus to the first link in `<header>`.",
          "Restore focus programmatically to the trigger element that opened the modal.",
          "Do nothing because `<Teleport>` restores focus automatically.",
        ],
        answer: 2,
        explanationAr:
          "استعادة التركيز إلى العنصر الذي أطلق النافذة يحفظ سياق المستخدم بلوحة المفاتيح وقارئ الشاشة ويمنعه من العودة لبداية الصفحة بعد كل حوار.",
        explanationEn:
          "Restoring focus to the invoking trigger preserves keyboard and screen-reader context so users do not lose their place on the page after closing a dialog.",
      },
      {
        questionAr:
          "كيف نُضمّن رابطًا تفاعليًا داخل جملة مترجمة في `vue-i18n` بأمان تام دون فتح ثغرة XSS؟",
        questionEn:
          "How should you embed an interactive link inside a translated `vue-i18n` sentence without risking XSS?",
        optionsAr: [
          "كتابة `<a href=\"/terms\">...</a>` داخل نص الترجمة وتصييره عبر `v-html=\"t('agreement')\"`.",
          "استخدام مكوّن `<i18n-t keypath=\"agreement\">` وتمرير عنصر `<a href=\"/terms\">` داخل منفذ مسمّى (`#terms`).",
          "تمرير وسم `<a>` كمعامل نصي داخل `t('agreement', { terms: '<a>...</a>' })` مع `v-html`.",
          "استخدام `el.innerHTML` داخل توجيه مخصّص للترجمة.",
        ],
        optionsEn: [
          "Put `<a href=\"/terms\">...</a>` in the locale file and render it with `v-html=\"t('agreement')\"`.",
          "Use `<i18n-t keypath=\"agreement\">` and pass `<a href=\"/terms\">` through a named slot (`#terms`).",
          "Pass an HTML anchor string as a parameter to `t()` and render via `v-html`.",
          "Write the translation via `el.innerHTML` in a custom directive.",
        ],
        answer: 1,
        explanationAr:
          "يُصيّر `<i18n-t>` النص المترجم كنص آمن ويُدرج مكوّنات وعناصر Vue الحقيقية عبر المنافذ المسمّاة دون أي `v-html`، ما يمنع XSS بالكامل.",
        explanationEn:
          "`<i18n-t>` renders translated text safely while interpolating genuine Vue template slots for links or formatting, completely avoiding `v-html` and XSS risks.",
      },
      {
        questionAr:
          "أي مجموعة من أصناف Tailwind CSS تعمل تلقائيًا في كلا الاتجاهين `RTL` و`LTR` دون قواعد استثنائية إضافية؟",
        questionEn:
          "Which set of Tailwind CSS utilities automatically adapts to both `RTL` and `LTR` without extra directional overrides?",
        optionsAr: [
          "`ml-4` و`pr-6` و`text-left` و`border-l-4`",
          "`ms-4` و`pe-6` و`text-start` و`border-s-4`",
          "`left-4` و`right-2` و`text-right` و`pl-4`",
          "`float-left` و`mr-4` و`border-r-2` و`text-left`",
        ],
        optionsEn: [
          "`ml-4`, `pr-6`, `text-left`, `border-l-4`",
          "`ms-4`, `pe-6`, `text-start`, `border-s-4`",
          "`left-4`, `right-2`, `text-right`, `pl-4`",
          "`float-left`, `mr-4`, `border-r-2`, `text-left`",
        ],
        answer: 1,
        explanationAr:
          "تُترجم الأصناف المنطقية `ms-*` و`pe-*` و`text-start` و`border-s-*` إلى خصائص CSS منطقية (`inline-start` / `inline-end`) تنعكس تلقائيًا عند تبديل `dir=\"rtl\"` و`dir=\"ltr\"`.",
        explanationEn:
          "Logical utilities (`ms-*`, `pe-*`, `text-start`, `border-s-*`) map to flow-relative CSS logical properties that mirror automatically when `dir` switches between `rtl` and `ltr`.",
      },
    ],
  },
];
