import type { CourseLesson } from "@/data/course-types";

export const vueUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "vue-components-props-emits-slots",
    titleAr: "المكوّنات و`defineProps` و`defineEmits` و`Slots`",
    titleEn: "Components, typed props, emits, and slots",
    summaryAr:
      "بناء واجهات Vue 3.5 المعيارية عبر تدفق البيانات أحادي الاتجاه (`One-Way Data Flow`): تعريف الخصائص المطبّعة بـ`defineProps<Props>()` مع التفكيك التفاعلي للقيم الافتراضية في Vue 3.5، إطلاق الأحداث المطبّعة بـ`defineEmits<Emits>()`، تصميم القوالب المرنة بالمنافذ الافتراضية والمسمّاة ومحدودة النطاق (`Scoped Slots`) مع `defineSlots()`، وتبسيط الإدخالات المخصّصة عبر `defineModel()`.",
    summaryEn:
      "Building modular Vue 3.5 interfaces with one-way data flow: typing props via `defineProps<Props>()` with Vue 3.5 Reactive Props Destructure defaults, emitting type-checked events via `defineEmits<Emits>()`, composing flexible layouts with default, named, and scoped slots plus `defineSlots()`, and building custom two-way inputs cleanly with `defineModel()`.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/components/props.html",
    prerequisitesAr: [
      "إتقان أساسيات Vue 3 بـ`<script setup lang=\"ts\">` و`ref()` و`computed()` و`watch()`.",
      "فهم قوالب Vue الأساسية (`v-bind` و`v-on` و`v-if` و`v-for`) وأنواع TypeScript (الواجهات `interface` والأنواع العامة `generics`).",
    ],
    prerequisitesEn: [
      "Solid grasp of Vue 3 `<script setup lang=\"ts\">`, `ref()`, `computed()`, and `watch()`.",
      "Familiarity with Vue template directives (`v-bind`, `v-on`, `v-if`, `v-for`) and TypeScript interfaces and generics.",
    ],
    objectivesAr: [
      "تطبيق مبدأ تدفق البيانات أحادي الاتجاه (`Props Down, Events Up`) وتجنّب تعديل الخصائص الواردة مباشرةً.",
      "تعريف خصائص مطبّعة باستخدام `defineProps<Props>()` مع التفكيك التفاعلي للقيم الافتراضية في Vue 3.5 وفهم طريقة تمريرها إلى `watch()`.",
      "تعريف وإطلاق أحداث مطبّعة بدقة عبر `defineEmits<Emits>()` باستخدام صيغة الصفوف المسمّاة (`named tuples`).",
      "تصميم مكوّنات قابلة لإعادة الاستخدام باستخدام المنافذ الافتراضية والمسمّاة ومحدودة النطاق (`Scoped Slots`) مع `defineSlots()`.",
      "بناء عناصر إدخال مخصّصة تدعم `v-model` والنماذج المسمّاة والمعدّلات باستخدام ماكرو `defineModel()`.",
    ],
    objectivesEn: [
      "Enforce one-way data flow (props down, events up) and avoid mutating incoming props directly.",
      "Declare TypeScript-typed props via `defineProps<Props>()` with Vue 3.5 Reactive Props Destructure defaults and pass them safely to watchers.",
      "Declare and emit strictly typed events using `defineEmits<Emits>()` with Vue's named-tuple syntax.",
      "Compose flexible wrapper components using default, named, and scoped slots typed via `defineSlots()`.",
      "Build custom form controls supporting `v-model`, named models, and modifiers using `defineModel()`.",
    ],
    explanationAr: [
      "تقوم هندسة التطبيقات الكبيرة في Vue 3 على تقسيم الواجهة إلى **مكوّنات صغيرة متماسكة (`Single-Responsibility Components`)** تتواصل عبر عقد واضح وصارم. جوهر هذا العقد هو **تدفق البيانات أحادي الاتجاه (`One-Way Data Flow`)**: يمرّر المكوّن الأب البيانات نزولًا إلى الابن عبر **الخصائص (`Props`)**، ويُبلِغ الابن أباه بالتغييرات أو تفاعلات المستخدم صعودًا عبر **الأحداث (`Events`)**. يضمن هذا الاتجاه الموحّد وجود **مصدر حقيقة وحيد (`Single Source of Truth`)** ويمنع حدوث تعديلات خفية تجعل تعقّب الأخطاء مستحيلًا في التطبيقات المتنامية.",
      "داخل `<script setup lang=\"ts\">` توفّر Vue مجموعة من **ماكروهات المصرّف (`Compiler Macros`)** التي لا تحتاج إلى استيراد صريح وتُحوَّل وقت البناء إلى شيفرة JavaScript مثالية: `defineProps<Props>()` لتعريف مدخلات المكوّن، و`defineEmits<Emits>()` لتعريف مخرجاته الحدثية، و`defineSlots<Slots>()` لتطبيع منافذ المحتوى، و`defineModel<T>()` لإنشاء ربط ثنائي الاتجاه نظيف. وبدايةً من **Vue 3.5** أصبح **التفكيك التفاعلي للخصائص (`Reactive Props Destructure`)** مستقرًا ومفعّلًا افتراضيًا، ما يتيح كتابة القيم الافتراضية بصيغة JavaScript القياسية مباشرةً دون الحاجة إلى `withDefaults()` في أغلب الحالات.",
      "عندما لا تكفي الخصائص النصية أو البيانية لتخصيص شكل المكوّن، تأتي **منافذ المحتوى (`Slots`)** لتمكين الأب من حقن أجزاء قالب كاملة داخل هيكل الابن. تدعم Vue ثلاثة أنماط متدرجة من المنافذ: المنفذ الافتراضي (`Default Slot`) للمحتوى الرئيسي، والمنافذ المسمّاة (`Named Slots`) لتوزيع المحتوى على مناطق محددة مثل `#header` و`#footer`، والمنافذ محدودة النطاق (`Scoped Slots`) التي يعيد فيها الابن تمرير بياناته الداخلية إلى قالب الأب ليقرّر الأب كيفية عرضها.",
    ],
    explanationEn: [
      "Scalable Vue 3 applications decompose complex interfaces into small, single-responsibility components communicating through an explicit contract. At the core of that contract is **One-Way Data Flow**: parent components pass data down to children via **props**, and children notify parents of user actions or requested state changes upward via **events**. This strict direction preserves a **Single Source of Truth** and prevents hidden mutations that make debugging unpredictable.",
      "Inside `<script setup lang=\"ts\">`, Vue provides zero-import **compiler macros** transformed at build time into optimized runtime code: `defineProps<Props>()` for typed inputs, `defineEmits<Emits>()` for typed event contracts, `defineSlots<Slots>()` for slot type checking, and `defineModel<T>()` for ergonomic two-way binding. Starting in **Vue 3.5**, **Reactive Props Destructure** is stable and enabled by default, allowing native JavaScript default values directly during destructuring without needing `withDefaults()` in most scenarios.",
      "When data props alone cannot express flexible layout composition, **Slots** let a parent inject arbitrary template markup into designated regions of a child component. Vue supports default slots for primary content, named slots (`#header`, `#footer`) for multi-region layouts, and **scoped slots** where the child passes internal data back to the parent's slot template so the parent controls presentation while the child encapsulates logic.",
    ],
    sections: [
      {
        title: {
          ar: "تدفق البيانات أحادي الاتجاه و`defineProps<Props>()` مع التفكيك التفاعلي في Vue 3.5",
          en: "One-way data flow and `defineProps<Props>()` with Vue 3.5 Reactive Props Destructure",
        },
        paragraphs: {
          ar: [
            "في Vue، تُعدّ الخصائص (`Props`) **للقراءة فقط** داخل المكوّن الابن. كلما تغيّرت قيمة في الأب، يُعيد Vue تمرير القيمة الجديدة تلقائيًا إلى الابن؛ لذلك فإن محاولة تعديل خاصية مباشرةً مثل `title = 'New'` أو تعديل حقل داخل كائن وارد يكسر الملكية الواضحة للحالة ويُصدر تحذيرًا في وضع التطوير. إذا احتجت إلى قيمة مشتقّة من خاصية، استخدم `computed()`؛ وإذا احتجت إلى نسخة محلية قابلة للتعديل (مثل مسودة نموذج)، انسخ القيمة الأولية إلى `ref` محلي أو استخدم `defineModel()`.",
            "في **Vue 3.5+** يمكنك تفكيك ناتج `defineProps<Props>()` مباشرةً وتحديد القيم الافتراضية بصيغة JavaScript القياسية (`const { level = 'beginner', maxSeats = 30 } = defineProps<Props>()`). يحوّل مصرّف Vue كل قراءة لمتغيّر مُفكّك مثل `level` إلى `props.level` تحت الغطاء، فتبقى القيمة **تفاعلية بالكامل** داخل `computed()` والقالب! لكن انتبه: عند تمرير متغيّر مفكّك إلى دالة خارجية مثل `watch()` أو Composable، يجب تغليفه بدالة قراءة (`getter`) مثل `watch(() => level, ...)` لأن تمرير `level` مباشرةً يُمرّر قيمته الحالية غير التفاعلية فقط.",
          ],
          en: [
            "In Vue, props are strictly **read-only** inside the child component. Whenever parent state changes, Vue propagates the updated prop down automatically; mutating a prop directly breaks state ownership and triggers runtime warnings in development. Derive values from props with `computed()`, or copy an initial value into local `ref` state when building an independent draft.",
            "In **Vue 3.5+**, you can destructure `defineProps<Props>()` directly and declare default values using standard JavaScript destructuring syntax (`const { level = 'beginner', maxSeats = 30 } = defineProps<Props>()`). Vue's compiler rewrites every access of a destructured binding like `level` into `props.level`, keeping it **fully reactive** inside `computed()` and templates. One crucial rule remains: when passing a destructured prop into `watch()` or a composable, wrap it in a getter (`watch(() => level, ...)`) so the receiver tracks reactive updates rather than a static snapshot.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, watch } from "vue";

export interface CourseCardProps {
  title: string;
  level?: "beginner" | "intermediate" | "advanced";
  enrolledCount?: number;
  maxSeats?: number;
}

// Vue 3.5+ Reactive Props Destructure with native default values
const {
  title,
  level = "beginner",
  enrolledCount = 0,
  maxSeats = 30,
} = defineProps<CourseCardProps>();

// Compiler rewrites enrolledCount & maxSeats to props.enrolledCount / props.maxSeats
const seatsRemaining = computed(() => Math.max(0, maxSeats - enrolledCount));
const isFull = computed(() => seatsRemaining.value === 0);

// Wrap destructured props in a getter when passing to watch()
watch(
  () => level,
  (nextLevel, prevLevel) => {
    console.log(\`Level changed from \${prevLevel} to \${nextLevel}\`);
  },
);
</script>

<template>
  <article class="course-card">
    <h3>{{ title }}</h3>
    <p>المستوى: {{ level }} — المقاعد المتبقية: {{ seatsRemaining }}</p>
    <span v-if="isFull">مكتمل التسجيل</span>
  </article>
</template>`,
          explanation: {
            ar: "نستخدم التفكيك التفاعلي في Vue 3.5 لتحديد القيم الافتراضية دون `withDefaults()`، ونشتقّ `seatsRemaining` بـ`computed()`، ونمرّر `() => level` إلى `watch()` للحفاظ على التتبّع التفاعلي.",
            en: "Vue 3.5 Reactive Props Destructure supplies clean defaults without `withDefaults()`, `computed()` derives `seatsRemaining` reactively, and `() => level` preserves tracking inside `watch()`.",
          },
          expectedOutput: `Vue 3 Fundamentals
المستوى: beginner — المقاعد المتبقية: 12`,
        },
        table: {
          title: {
            ar: "مقارنة طرق تعريف `defineProps` في Vue 3.5",
            en: "Comparing `defineProps` declaration styles in Vue 3.5",
          },
          headers: {
            ar: ["الأسلوب", "فحص الأنواع وقت الترجمة", "القيم الافتراضية", "التوصية في Vue 3.5"],
            en: ["Style", "Compile-time TS safety", "Default values", "Vue 3.5 recommendation"],
          },
          rows: [
            {
              cellsAr: [
                "`defineProps(['title'])` (مصفوفة)",
                "لا (نوع `any`)",
                "غير مدعومة",
                "للتجارب السريعة فقط — غير مناسب للإنتاج",
              ],
              cellsEn: [
                "`defineProps(['title'])` (array)",
                "No (`any`)",
                "Not supported",
                "Prototyping only — avoid in production",
              ],
            },
            {
              cellsAr: [
                "`withDefaults(defineProps<Props>(), { ... })`",
                "نعم",
                "كائن قيم افتراضية منفصل",
                "صالح لكن مطوّل مقارنة بتفكيك Vue 3.5",
              ],
              cellsEn: [
                "`withDefaults(defineProps<Props>(), { ... })`",
                "Yes",
                "Separate defaults object",
                "Valid, but superseded by destructure defaults",
              ],
            },
            {
              cellsAr: [
                "`const { a = 1 } = defineProps<Props>()`",
                "نعم (كامل)",
                "قيم JavaScript افتراضية مباشرة",
                "المعيار الموصى به في Vue 3.5+",
              ],
              cellsEn: [
                "`const { a = 1 } = defineProps<Props>()`",
                "Yes (full)",
                "Native JS destructuring defaults",
                "Recommended default in Vue 3.5+",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن حدود المكوّن: لا تعدّل الخصائص ولا تحقن HTML خامًا",
            en: "Component boundary security: never mutate props or inject raw HTML",
          },
          body: {
            ar: "تعديل كائن خاصية وارد مباشرةً (`props.user.role = ...`) يخرق ملكية الحالة ويمكن أن يُسقط ضمانات التحقق في الأب. كذلك، لا تعرض نصوص الخصائص أو مدخلات المستخدم الواردة عبر `v-html` أبدًا؛ استخدم الاستيفاء النصي `{{ title }}` دائمًا لتجنّب ثغرات XSS.",
            en: "Mutating an incoming object prop (`props.user.role = ...`) breaks parent ownership invariants and can silently bypass validation. Never render untrusted prop text or slot data via `v-html`; rely on text interpolation `{{ title }}` to prevent XSS.",
          },
        },
      },
      {
        title: {
          ar: "الأحداث المطبّعة عبر `defineEmits<Emits>()`",
          en: "Type-checked component events with `defineEmits<Emits>()`",
        },
        paragraphs: {
          ar: [
            "لإرسال إشعار من المكوّن الابن إلى الأب، نستخدم الماكرو **`defineEmits<Emits>()`**. اعتمدت Vue 3.3+ وVue 3.5 صيغة **الصفوف المسمّاة (`Named Tuple Syntax`)** الأكثر إيجازًا ووضوحًا: كل مفتاح في النوع يمثّل اسم الحدث، وقيمته مصفوفة (`tuple`) تصف معاملات الحمولة (`payload`) بالترتيب، أو مصفوفة فارغة `[]` إذا لم يحمل الحدث بيانات.",
            "يفرض TypeScript وقت البناء أن كل استدعاء لـ`emit('enroll', courseId, seats)` يطابق الاسم والأنواع المصرّح بها تمامًا، كما يحصل المكوّن الأب على استنتاج تلقائي كامل لأنواع معاملات دالة الاستجابة (`@enroll=\"(id, seats) => ...\"`). احرص على التحقق من صحة البيانات قبل إطلاق الحدث، واختيار أسماء أحداث تعبّر عن نية المجال (`enroll`, `filter-change`, `remove`) بدل أسماء أحداث DOM العامة.",
          ],
          en: [
            "To notify a parent component of user actions or requested state mutations, declare events with **`defineEmits<Emits>()`**. Vue 3.3+ and 3.5 support a concise **named-tuple syntax** where each property key is the event name and its value is a tuple listing the exact argument types (or `[]` when the event carries no payload).",
            "TypeScript enforces at compile time that every `emit(...)` call matches the declared signature, and parent templates receive full type inference for handler parameters (`@enroll=\"(id, seats) => ...\"`). Validate edge cases before emitting, and choose domain-specific event names (`enroll`, `filter-change`) rather than generic DOM names.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref } from "vue";

interface EnrollActionProps {
  courseId: string;
  maxSeats?: number;
}

const { courseId, maxSeats = 5 } = defineProps<EnrollActionProps>();

// Vue 3.3+ / 3.5 concise named-tuple emit typing
const emit = defineEmits<{
  enroll: [payload: { courseId: string; seats: number }];
  cancel: [];
}>();

const requestedSeats = ref(1);
const errorMessage = ref("");

function submitEnrollment() {
  if (requestedSeats.value < 1 || requestedSeats.value > maxSeats) {
    errorMessage.value = \`اختر عدد مقاعد بين 1 و \${maxSeats}\`;
    return;
  }
  errorMessage.value = "";
  emit("enroll", { courseId, seats: requestedSeats.value });
}
</script>

<template>
  <form @submit.prevent="submitEnrollment">
    <input v-model.number="requestedSeats" type="number" :min="1" :max="maxSeats" />
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <button type="submit">تأكيد التسجيل</button>
    <button type="button" @click="emit('cancel')">إلغاء</button>
  </form>
</template>`,
          explanation: {
            ar: "التصريح بالحدث `enroll` مع حمولة كائنية مطبّعة يضمن أمان الأنواع في الابن والأب، مع تحقق واضح قبل استدعاء `emit()`.",
            en: "Typing the `enroll` event with a structured payload ensures end-to-end type safety between child and parent, guarded by boundary validation before `emit()`.",
          },
          expectedOutput: `// Parent receives strongly typed payload:
{ courseId: "vue-101", seats: 2 }`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "تسمية الأحداث بين القالب وTypeScript",
            en: "Event naming between templates and TypeScript",
          },
          body: {
            ar: "تُحوّل Vue تلقائيًا الأحداث المكتوبة بنمط `camelCase` في الشيفرة (مثل `updateFilter`) لتعمل بصيغة `kebab-case` في قالب الأب (`@update-filter`). التزم بالثبات في تسمية أحداثك داخل المشروع.",
            en: "Vue automatically maps `camelCase` event names declared in script (e.g., `updateFilter`) to `kebab-case` listeners in templates (`@update-filter`). Pick one consistent convention across your codebase.",
          },
        },
      },
      {
        title: {
          ar: "منافذ المحتوى `Slots`: الافتراضية والمسمّاة ومحدودة النطاق (`Scoped Slots`)",
          en: "Default, named, and scoped slots with `defineSlots()`",
        },
        paragraphs: {
          ar: [
            "تتيح **منافذ المحتوى (`Slots`)** للمكوّن الابن تحديد «مواضع قابلة للتعبئة» داخل قالبه مع توفير محتوى افتراضي احتياطي (`fallback content`) عند عدم تمرير شيء من الأب. عند الحاجة إلى عدة مناطق متميزة مثل الرأس والمحتوى والتذييل، نسمّي المنافذ عبر `<slot name=\"header\" />` ويملؤها الأب باستخدام الاختصار **`#header`** (المكافئ لـ`v-slot:header`).",
            "أما **المنافذ محدودة النطاق (`Scoped Slots`)** فهي أقوى أدوات التركيب في Vue: يسمح الابن بتمرير خصائص داخلية عبر `<slot name=\"item\" :item=\"row\" :index=\"idx\" />` بحيث يمتلك الابن منطق البيانات والترتيب والترشيح، بينما يتحكّم الأب بالكامل في شكل عرض كل صف عبر `#item=\"{ item, index }\"`. وباستخدام ماكرو **`defineSlots<...>()`** مع المكوّنات العامة (`<script setup lang=\"ts\" generic=\"T\">`) يحصل الأب على إكمال تلقائي وفحص أنواع دقيق لكل متغيّر يعيده المنفذ!",
          ],
          en: [
            "**Slots** let a child component define insertion points in its template, optionally with fallback markup rendered when the parent supplies nothing. For multi-region layouts, name slots with `<slot name=\"header\" />` and populate them from the parent with the **`#header`** shorthand (equivalent to `v-slot:header`).",
            "**Scoped slots** unlock inversion of control for presentation: the child passes internal values back out via `<slot name=\"item\" :item=\"row\" :index=\"idx\" />`, keeping data/filtering logic encapsulated while the parent renders custom markup with `#item=\"{ item, index }\"`. Pairing **`defineSlots()`** with generic components (`<script setup lang=\"ts\" generic=\"T\">`) gives parents full IDE autocomplete and type checking on every slot prop.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- DataList.vue -->
<script setup lang="ts" generic="T extends { id: string }">
defineProps<{
  title: string;
  items: T[];
}>();

defineSlots<{
  header?: (props: { count: number }) => unknown;
  item: (props: { item: T; index: number }) => unknown;
  empty?: () => unknown;
}>();
</script>

<template>
  <section class="panel">
    <header>
      <slot name="header" :count="items.length">
        <h3>{{ title }} ({{ items.length }})</h3>
      </slot>
    </header>

    <ul v-if="items.length > 0">
      <li v-for="(row, idx) in items" :key="row.id">
        <slot name="item" :item="row" :index="idx" />
      </li>
    </ul>

    <div v-else>
      <slot name="empty">لا توجد عناصر متاحة حاليًا.</slot>
    </div>
  </section>
</template>`,
          explanation: {
            ar: "المكوّن العام `DataList` يجمع بين المنفذ المسمّى مع محتوى افتراضي (`#header` و`#empty`) والمنفذ محدود النطاق المطبّع بـ`defineSlots` (`#item`) لتمرير `item` من النوع `T` إلى الأب بأمان كامل.",
            en: "Generic `DataList` combines named slots with fallback content (`#header`, `#empty`) and a strongly typed scoped slot (`#item`) via `defineSlots()`, passing `item: T` back to the parent safely.",
          },
          expectedOutput: `<!-- Parent usage -->
<DataList title="الدروس" :items="lessons">
  <template #item="{ item, index }">
    <span>{{ index + 1 }}. {{ item.title }}</span>
  </template>
</DataList>`,
        },
        table: {
          title: {
            ar: "أنواع المنافذ (`Slots`) واستخدام كل منها",
            en: "Vue slot types and when to use each",
          },
          headers: {
            ar: ["نوع المنفذ", "صيغة الابن", "صيغة الأب", "حالة الاستخدام"],
            en: ["Slot kind", "Child syntax", "Parent syntax", "Use case"],
          },
          rows: [
            {
              cellsAr: [
                "افتراضي (`Default`)",
                "`<slot>محتوى احتياطي</slot>`",
                "`<Card>محتوى</Card>`",
                "أزرار، بطاقات، تنبيهات ذات منطقة واحدة",
              ],
              cellsEn: [
                "Default",
                "`<slot>Fallback</slot>`",
                "`<Card>Content</Card>`",
                "Buttons, cards, single-body wrappers",
              ],
            },
            {
              cellsAr: [
                "مسمّى (`Named`)",
                "`<slot name=\"footer\" />`",
                "`<template #footer>...</template>`",
                "نوافذ حوارية (`Modal`) وصفحات متعددة المناطق",
              ],
              cellsEn: [
                "Named",
                "`<slot name=\"footer\" />`",
                "`<template #footer>...</template>`",
                "Modals, page shells, multi-region layouts",
              ],
            },
            {
              cellsAr: [
                "محدود النطاق (`Scoped`)",
                "`<slot name=\"row\" :row=\"item\" />`",
                "`<template #row=\"{ row }\">...</template>`",
                "جداول بيانات، قوائم قابلة للتخصيص، مكوّنات بدون شكل (`Headless`)",
              ],
              cellsEn: [
                "Scoped",
                "`<slot name=\"row\" :row=\"item\" />`",
                "`<template #row=\"{ row }\">...</template>`",
                "Data tables, custom lists, headless UI components",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الربط ثنائي الاتجاه للمكوّنات المخصّصة عبر `defineModel()`",
          en: "Custom two-way inputs with `defineModel()`",
        },
        paragraphs: {
          ar: [
            "قبل Vue 3.4، كان بناء مكوّن إدخال مخصّص يدعم `v-model` يتطلّب كتابة خاصية `modelValue` وحدث `update:modelValue` يدويًا في كل مكوّن. قدّمت Vue الماكرو **`defineModel()`** (المستقر تمامًا في Vue 3.4 و3.5) ليُعيد كائن `Ref` تفاعليًا يتزامن تلقائيًا مع الأب: قراءته تقرأ الخاصية الواردة، والكتابة فيه تُطلق حدث التحديث المقابل فورًا.",
            "يدعم `defineModel()` أيضًا **النماذج المسمّاة (`Named Models`)** عبر تمرير الاسم كمعامل أول مثل `defineModel<string>('category')` لاستخدامها في الأب بـ`v-model:category=\"...\"`، كما يدعم **المعدّلات (`Modifiers`)** عبر التفكيك الثنائي `const [value, modifiers] = defineModel<string>({ set(v) { ... } })` لتنظيف الإدخال مثل `v-model.trim` أو فرض حد أقصى للأحرف قبل إرساله إلى الأب.",
          ],
          en: [
            "Prior to Vue 3.4, supporting `v-model` on a custom input component meant manually declaring both a `modelValue` prop and an `update:modelValue` emit. **`defineModel()`** (stable in Vue 3.4 and 3.5) eliminates this boilerplate by returning a `Ref` synchronized with the parent: reading it accesses the prop, and assigning to `.value` emits the update event automatically.",
            "`defineModel()` supports **named models** via a first string argument (`defineModel<string>('category')` bound as `v-model:category`) and **custom modifiers** via tuple destructuring `const [value, modifiers] = defineModel<string>({ set(v) { ... } })`, letting you trim, normalize, or bound input values cleanly before emitting.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- SearchFilterInput.vue -->
<script setup lang="ts">
const { label, maxLength = 80 } = defineProps<{
  label: string;
  maxLength?: number;
}>();

// Default v-model with built-in modifier handling (e.g. v-model.trim)
const [query, queryModifiers] = defineModel<string>({
  default: "",
  set(rawValue) {
    const normalized = queryModifiers.trim ? rawValue.trim() : rawValue;
    return normalized.slice(0, maxLength);
  },
});

// Named model bound via v-model:category="..."
const category = defineModel<string>("category", { default: "all" });
</script>

<template>
  <div class="search-control">
    <label>
      {{ label }}
      <input v-model="query" type="search" :maxlength="maxLength" />
    </label>
    <select v-model="category" aria-label="التصنيف">
      <option value="all">الكل</option>
      <option value="frontend">الواجهات</option>
      <option value="backend">الخوادم</option>
    </select>
  </div>
</template>`,
          explanation: {
            ar: "`defineModel()` يُغني عن كتابة `modelValue` و`update:modelValue` يدويًا، وتسمح الدالة `set()` بتطبيق معدّل `.trim` وتقييد الطول الأقصى عند حدود الإدخال.",
            en: "`defineModel()` replaces manual `modelValue` / `update:modelValue` plumbing, while `set()` applies the `.trim` modifier and enforces `maxLength` right at the input boundary.",
          },
          expectedOutput: `<!-- Parent usage -->
<SearchFilterInput
  v-model.trim="searchQuery"
  v-model:category="selectedCategory"
  label="ابحث في المقررات"
/>`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "لا يكسر `defineModel()` تدفق البيانات أحادي الاتجاه",
            en: "`defineModel()` still preserves one-way data flow",
          },
          body: {
            ar: "تحت الغطاء يُترجم المصرّف `defineModel()` إلى خاصية (`prop`) للقراءة فقط وحدث (`emit`) لإبلاغ الأب بالتعديل. تظل ملكية الحالة الفعلية بيد المكوّن الأب.",
            en: "Under the hood, the compiler expands `defineModel()` into a read-only prop and an `update:*` emit. The parent component remains the true owner of the state.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل خاصية كائنية أو مصفوفة واردة عبر `props` مباشرةً",
          en: "Mutating an incoming object or array prop in place",
        },
        body: {
          ar: "قد لا يمنع JavaScript تنفيذ `props.course.tags.push('vue')` لأن المرجع نفسه لم يُستبدل، لكن هذا يُعدّ انتهاكًا خطيرًا لتدفق البيانات أحادي الاتجاه ويسبّب تباينًا يصعب تتبّعه. أطلق حدثًا مثل `emit('add-tag', 'vue')` ليُحدّث الأب حالته بنفسه.",
          en: "JavaScript does not throw on `props.course.tags.push('vue')` because the object reference is unchanged, yet mutating nested prop properties violates one-way data flow and creates hard-to-trace bugs. Always emit an event so the parent updates its own state.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تمرير خاصية مفكّكة مباشرةً إلى `watch()` دون دالة قراءة (`getter`)",
          en: "Passing a destructured prop directly to `watch()` without a getter",
        },
        body: {
          ar: "عند تفكيك `const { courseId } = defineProps<{ courseId: string }>()`, كتابة `watch(courseId, ...)` تمرّر السلسلة النصية الثابتة الحالية بدل مصدر تفاعلي، فيتوقف المراقب عن العمل! اكتب دائمًا `watch(() => courseId, ...)`.",
          en: "With `const { courseId } = defineProps<{ courseId: string }>()`, calling `watch(courseId, ...)` passes a static string value instead of a reactive source. Always wrap destructured props in a getter: `watch(() => courseId, ...)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مكوّن تقييم دورة مطبّع باستخدام `defineProps` و`defineModel` و`defineEmits`",
          en: "Exercise 1: Typed CourseRating component with `defineProps`, `defineModel`, and `defineEmits`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا باسم `CourseRating.vue` يستقبل الخاصيتين `maxStars` (افتراضي `5`) و`readonly` (افتراضي `false`) عبر التفكيك التفاعلي في Vue 3.5، ويدعم `v-model` للقيمة الرقمية عبر `defineModel<number>({ default: 0 })`، ويُطلق حدث `rated` يحمل القيمة الجديدة عند النقر على نجمة.",
          en: "Build `CourseRating.vue` accepting `maxStars` (default `5`) and `readonly` (default `false`) via Vue 3.5 Reactive Props Destructure, binding the numeric rating via `defineModel<number>({ default: 0 })`, and emitting a typed `rated` event when a star is clicked.",
        },
        requirements: {
          ar: [
            "استخدم التفكيك التفاعلي مع `defineProps<Props>()` دون `withDefaults()`.",
            "تحقّق من أن النجمة المختارة تقع بين `1` و`maxStars` وتجاهل النقر عندما يكون `readonly` يساوي `true`.",
            "أضف سمات إتاحة مناسبة (`aria-label` و`aria-pressed`) لكل زر نجمة.",
          ],
          en: [
            "Use Vue 3.5 Reactive Props Destructure with `defineProps<Props>()` (no `withDefaults()`).",
            "Guard clicks when `readonly` is `true` and clamp values between `1` and `maxStars`.",
            "Include accessible `aria-label` and `aria-pressed` attributes on each star button.",
          ],
        },
        hint: {
          ar: "ارسم النجوم باستخدام `v-for=\"star in maxStars\"`، وداخل دالة `selectStar(star)` حدّث `rating.value = star` ثم استدعِ `emit('rated', star)`.",
          en: "Render buttons with `v-for=\"star in maxStars\"`, and inside `selectStar(star)` assign `rating.value = star` and call `emit('rated', star)`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
interface CourseRatingProps {
  maxStars?: number;
  readonly?: boolean;
}

const { maxStars = 5, readonly = false } = defineProps<CourseRatingProps>();

const rating = defineModel<number>({ default: 0 });

const emit = defineEmits<{
  rated: [value: number];
}>();

function selectStar(star: number) {
  if (readonly || star < 1 || star > maxStars) {
    return;
  }
  rating.value = star;
  emit("rated", star);
}
</script>

<template>
  <div role="group" aria-label="تقييم المقرر">
    <button
      v-for="star in maxStars"
      :key="star"
      type="button"
      :disabled="readonly"
      :aria-pressed="star <= rating"
      :aria-label="\`\${star} من \${maxStars}\`"
      @click="selectStar(star)"
    >
      {{ star <= rating ? "★" : "☆" }}
    </button>
  </div>
</template>`,
          explanation: {
            ar: "يجمع الحل بين التفكيك التفاعلي لـ`defineProps` و`defineModel<number>()` وتطبيع الحدث عبر `defineEmits` مع حماية النطاق وإتاحة لوحة المفاتيح وقارئ الشاشة.",
            en: "This solution combines Vue 3.5 destructured props, `defineModel<number>()`, typed `defineEmits`, boundary guards, and accessible button semantics.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: لوحة قابلة للطي بمنافذ مسمّاة ومحدودة النطاق (`Scoped Slot`)",
          en: "Exercise 2: CollapsiblePanel with named and scoped slots",
        },
        prompt: {
          ar: "أنشئ مكوّنًا باسم `CollapsiblePanel.vue` يملك حالة محلية `isOpen` تبدأ بقيمة الخاصية `initiallyOpen` (افتراضي `true`)، ويوفر منفذًا مسمّى `#header` يحصل على `{ isOpen, toggle }` ومنفذًا افتراضيًا يعرض المحتوى فقط عندما تكون اللوحة مفتوحة.",
          en: "Create `CollapsiblePanel.vue` holding internal `isOpen` state initialized from an `initiallyOpen` prop (default `true`), exposing a scoped `#header` slot receiving `{ isOpen, toggle }` and a default slot rendered only while open.",
        },
        requirements: {
          ar: [
            "عرّف أنواع المنافذ باستخدام `defineSlots`.",
            "وفّر محتوى احتياطيًا داخل `#header` يعرض العنوان وزر تبديل الحالة إذا لم يمرّر الأب قالبًا مخصّصًا.",
          ],
          en: [
            "Type all slots explicitly using `defineSlots`.",
            "Provide fallback markup inside `#header` showing the title and a toggle button if the parent omits `#header`.",
          ],
        },
        hint: {
          ar: "مرّر `:is-open=\"isOpen\" :toggle=\"toggle\"` على `<slot name=\"header\">` لكي يتمكن الأب من قراءتهما عبر `#header=\"{ isOpen, toggle }\"`.",
          en: "Bind `:is-open=\"isOpen\" :toggle=\"toggle\"` on `<slot name=\"header\">` so parents can destructure `#header=\"{ isOpen, toggle }\"`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { ref } from "vue";

const { title, initiallyOpen = true } = defineProps<{
  title: string;
  initiallyOpen?: boolean;
}>();

defineSlots<{
  header?: (props: { isOpen: boolean; toggle: () => void }) => unknown;
  default?: () => unknown;
}>();

const isOpen = ref(initiallyOpen);
function toggle() {
  isOpen.value = !isOpen.value;
}
</script>

<template>
  <section class="collapsible-panel">
    <div class="panel-header">
      <slot name="header" :is-open="isOpen" :toggle="toggle">
        <h3>{{ title }}</h3>
        <button type="button" :aria-expanded="isOpen" @click="toggle">
          {{ isOpen ? "إخفاء" : "إظهار" }}
        </button>
      </slot>
    </div>

    <div v-if="isOpen" class="panel-body">
      <slot />
    </div>
  </section>
</template>`,
          explanation: {
            ar: "المنفذ المسمّى محدود النطاق `#header` يمنح الأب حرية تصميم رأس اللوحة مع إعادة استخدام منطق الفتح والإغلاق المخزّن داخل الابن.",
            en: "The scoped `#header` slot gives the parent complete control over header presentation while reusing the child's open/close state and `toggle` logic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التزم بتدفق البيانات أحادي الاتجاه: الخصائص تنزل من الأب إلى الابن، والأحداث تصعد من الابن إلى الأب.",
      "في Vue 3.5+ استخدم التفكيك التفاعلي لـ`defineProps<Props>()` لتعيين القيم الافتراضية، وغلّف الخاصية المفكّكة بـ`() => prop` عند تمريرها إلى `watch()` أو Composable.",
      "عرّف الأحداث بصيغة الصفوف المسمّاة في `defineEmits<{ save: [id: string] }>()` لضمان فحص الأنواع في الطرفين.",
      "استخدم المنافذ الافتراضية والمسمّاة ومحدودة النطاق مع `defineSlots()` لفصل منطق المكوّن عن شكل عرضه.",
      "اعتمد على `defineModel()` لبناء حقول الإدخال المخصّصة والنماذج المسمّاة مع المعدّلات بأقل شيفرة ممكنة.",
    ],
    takeawaysEn: [
      "Keep one-way data flow strict: props flow down from parent to child, and events flow up from child to parent.",
      "In Vue 3.5+, destructure `defineProps<Props>()` directly for native defaults, and wrap destructured props in `() => prop` when passing them to `watch()` or composables.",
      "Type events with Vue's named-tuple syntax in `defineEmits<{ save: [id: string] }>()` for compile-time validation.",
      "Use default, named, and scoped slots with `defineSlots()` to decouple reusable logic from layout markup.",
      "Use `defineModel()` for clean, type-safe custom `v-model` inputs, named models, and input modifiers.",
    ],
    glossary: [
      {
        term: "One-Way Data Flow",
        definition: {
          ar: "نمط معماري تتدفق فيه البيانات من الأب إلى الابن عبر `props` وتعود فيه طلبات التغيير من الابن إلى الأب عبر `emits`.",
          en: "An architectural pattern where data flows down via props and change notifications flow up via events.",
        },
      },
      {
        term: "Reactive Props Destructure",
        definition: {
          ar: "ميزة مستقرة في Vue 3.5 تحوّل تفكيك `defineProps()` وقت الترجمة للحفاظ على التفاعلية والسماح بقيم افتراضية قياسية.",
          en: "A stable Vue 3.5 compiler feature that preserves reactivity when destructuring `defineProps()` and enables native default values.",
        },
      },
      {
        term: "defineEmits",
        definition: {
          ar: "ماكرو مصرّف في `<script setup>` يُصرّح بالأحداث المخصّصة التي يطلقها المكوّن وأنواع حمولاتها.",
          en: "A `<script setup>` compiler macro that declares the custom events a component can emit along with their payload types.",
        },
      },
      {
        term: "Scoped Slot",
        definition: {
          ar: "منفذ محتوى يمرّر فيه المكوّن الابن بيانات داخلية إلى قالب الأب ليخصّص الأب طريقة عرضها.",
          en: "A slot through which the child exposes internal data props back to the parent's slot template.",
        },
      },
      {
        term: "defineModel",
        definition: {
          ar: "ماكرو في Vue 3.4+/3.5 يُنشئ `Ref` متزامنًا تلقائيًا مع `v-model` في الأب دون كتابة `modelValue` و`update:modelValue` يدويًا.",
          en: "A Vue 3.4+/3.5 compiler macro returning a reactive ref automatically synchronized with a parent's `v-model`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed } from "vue";

interface FilterBarProps {
  title?: string;
  totalCount: number;
}

// Vue 3.5 Reactive Props Destructure
const { title = "تصفية الدروس", totalCount } = defineProps<FilterBarProps>();

// Two-way bound search input with .trim modifier support
const [search, modifiers] = defineModel<string>({
  default: "",
  set(value) {
    return modifiers.trim ? value.trim() : value;
  },
});

const emit = defineEmits<{
  reset: [];
}>();

defineSlots<{
  actions?: (props: { hasQuery: boolean }) => unknown;
}>();

const hasQuery = computed(() => search.value.length > 0);

function handleReset() {
  search.value = "";
  emit("reset");
}
</script>

<template>
  <section class="filter-bar">
    <header>
      <h2>{{ title }} ({{ totalCount }})</h2>
      <slot name="actions" :has-query="hasQuery">
        <button v-if="hasQuery" type="button" @click="handleReset">
          مسح البحث
        </button>
      </slot>
    </header>
    <input
      v-model="search"
      type="search"
      placeholder="ابحث باسم الدرس..."
      aria-label="ابحث باسم الدرس"
    />
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "في Vue 3.5، عند كتابة `const { courseId = 'vue-1' } = defineProps<{ courseId?: string }>()`، ما الطريقة الصحيحة لمراقبة تغيّر `courseId` عبر `watch()`؟",
        questionEn:
          "In Vue 3.5, given `const { courseId = 'vue-1' } = defineProps<{ courseId?: string }>()`, how must you pass `courseId` to `watch()`?",
        optionsAr: [
          "تمريره مباشرةً: `watch(courseId, cb)` لأن التفكيك يحوّله إلى `Ref`.",
          "تغليفه بدالة قراءة (`getter`): `watch(() => courseId, cb)` لأن المصرّف يحوّل قراءته إلى `props.courseId`.",
          "استخدام `reactive(courseId)` قبل تمريره إلى `watch()`.",
          "لا يمكن مراقبة الخصائص المفكّكة إطلاقًا ويجب العودة إلى `props.courseId` فقط.",
        ],
        optionsEn: [
          "Pass it directly: `watch(courseId, cb)` because destructuring turns it into a `Ref`.",
          "Wrap it in a getter: `watch(() => courseId, cb)` because the compiler rewrites reads to `props.courseId`.",
          "Wrap it in `reactive(courseId)` before calling `watch()`.",
          "Destructured props cannot be watched at all; you must avoid destructuring.",
        ],
        answer: 1,
        explanationAr:
          "يُعيد مصرّف Vue 3.5 كتابة قراءة المتغيّر المفكّك إلى `props.courseId`. تمرير القيمة مباشرةً إلى `watch()` يمرّر لقطة ثابتة، بينما `() => courseId` يسمح لـ`watch()` بتتبّع الخاصية تفاعليًا.",
        explanationEn:
          "Vue 3.5 rewrites reads of destructured props to `props.courseId`. Passing the bare variable sends a static snapshot, whereas `() => courseId` gives `watch()` a reactive getter.",
      },
      {
        questionAr:
          "ما الصيغة الصحيحة لتعريف حدث `select` يحمل معرفًا نصيًا `id` ورقم صفحة `page` باستخدام صيغة الصفوف المسمّاة في `defineEmits`؟",
        questionEn:
          "Which `defineEmits` declaration uses Vue's named-tuple syntax for a `select` event carrying `id: string` and `page: number`?",
        optionsAr: [
          "`defineEmits<{ select: (id: string, page: number) => void }>()`",
          "`defineEmits<{ select: [id: string, page: number] }>()`",
          "`defineEmits<['select', string, number]>()`",
          "`defineEmits({ select: [string, number] })`",
        ],
        optionsEn: [
          "`defineEmits<{ select: (id: string, page: number) => void }>()`",
          "`defineEmits<{ select: [id: string, page: number] }>()`",
          "`defineEmits<['select', string, number]>()`",
          "`defineEmits({ select: [string, number] })`",
        ],
        answer: 1,
        explanationAr:
          "تستخدم صيغة الصفوف المسمّاة في Vue 3.3+ و3.5 مفتاحًا باسم الحدث وقيمةً من نوع tuple: `defineEmits<{ select: [id: string, page: number] }>()`.",
        explanationEn:
          "Vue 3.3+/3.5 named-tuple syntax maps each event key to a tuple of its arguments: `defineEmits<{ select: [id: string, page: number] }>()`.",
      },
      {
        questionAr:
          "ما الفائدة المعمارية الأساسية للمنفذ محدود النطاق (`Scoped Slot`) مقارنةً بالمنفذ المسمّى العادي؟",
        questionEn:
          "What is the primary architectural advantage of a scoped slot over a regular named slot?",
        optionsAr: [
          "أنه يسمح للمكوّن الابن بتعديل حالة الأب مباشرةً دون إطلاق أحداث.",
          "أنه يُلغي الحاجة إلى `v-for` داخل المكوّنات.",
          "أنه يسمح للابن بتمرير بياناته الداخلية إلى قالب الأب بحيث يحتفظ الابن بالمنطق ويتحكّم الأب بطريقة العرض.",
          "أنه يُحمّل قالب المنفذ كسولًا من الخادم فقط عند النقر.",
        ],
        optionsEn: [
          "It lets the child mutate parent state directly without emitting events.",
          "It removes the need for `v-for` inside components.",
          "It lets the child pass internal data back to the parent's slot template so the child owns logic while the parent controls rendering.",
          "It lazily fetches slot markup from the server on click.",
        ],
        answer: 2,
        explanationAr:
          "المنافذ محدودة النطاق تفصل المنطق عن العرض: يحتفظ الابن بالبيانات أو منطق الترتيب ويمرّر القيم عبر خصائص المنفذ ليقرّر الأب شكل العرض.",
        explanationEn:
          "Scoped slots separate logic from presentation: the child owns data/behavior and passes values via slot props so the parent defines how to render them.",
      },
      {
        questionAr:
          "كيف يعمل الماكرو `defineModel<string>()` داخليًا عند ترجمة مكوّن Vue 3.5؟",
        questionEn:
          "How does `defineModel<string>()` work under the hood when compiled in Vue 3.5?",
        optionsAr: [
          "يُنشئ متغيّرًا عامًا مشتركًا في `window` يتجاوز شجرة المكوّنات.",
          "يُوسّع تلقائيًا إلى خاصية `modelValue` وحدث `update:modelValue` مع `Ref` متزامن بينهما.",
          "يسمح للابن بتعديل خاصية الأب مباشرةً في المكان نفسه دون إطلاق أي حدث.",
          "يستبدل نظام `ref()` بالكامل في المكوّن بـ`reactive()`.",
        ],
        optionsEn: [
          "It creates a shared global variable on `window` bypassing the component tree.",
          "It compiles to a `modelValue` prop plus an `update:modelValue` emit bridged by a synced `Ref`.",
          "It mutates the parent's prop directly in place without emitting any event.",
          "It replaces all `ref()` calls in the component with `reactive()`.",
        ],
        answer: 1,
        explanationAr:
          "`defineModel()` مجرد سكر نحوي آمن وقت الترجمة يُولّد خاصية `modelValue` (أو الاسم الممرّر) وحدث `update:*` المقابل، ما يحافظ على تدفق البيانات أحادي الاتجاه.",
        explanationEn:
          "`defineModel()` is compile-time sugar that generates the underlying prop (`modelValue` or the named model) and its matching `update:*` emit, preserving one-way data flow.",
      },
    ],
  },
  {
    slug: "vue-lifecycle-template-refs",
    titleAr: "دورة حياة المكوّن ومراجع DOM بـ`useTemplateRef`",
    titleEn: "Component lifecycle hooks and `useTemplateRef`",
    summaryAr:
      "إتقان دورة حياة مكوّن Vue 3.5 من الإنشاء والتركيب (`onMounted`) والتحديث (`onUpdated`) وحتى التفكيك (`onUnmounted`) والتقاط الأخطاء (`onErrorCaptured`)، والتعامل الآمن مع عناصر DOM عبر `useTemplateRef()` الجديدة في Vue 3.5، وتنسيق قياسات الواجهة بعد تحديثات DOM غير المتزامنة باستخدام `nextTick()`، وتنظيف المستمعين والمؤقّتات وطلبات الشبكة عبر `AbortController` لمنع تسرب الذاكرة.",
    summaryEn:
      "Mastering the Vue 3.5 component lifecycle from mounting (`onMounted`), updates (`onUpdated`), and teardown (`onUnmounted`) to error boundaries (`onErrorCaptured`); accessing DOM nodes cleanly with Vue 3.5's `useTemplateRef()`; coordinating post-patch measurements with `nextTick()`; and cleaning up event listeners, intervals, and `AbortController` requests to prevent leaks.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/essentials/lifecycle.html",
    prerequisitesAr: [
      "إتقان `<script setup lang=\"ts\">` و`ref()` و`watch()` وبناء المكوّنات بـ`defineProps` و`defineEmits`.",
      "معرفة أساسيات DOM في المتصفح (`HTMLElement`, `addEventListener`, `setInterval`) وواجهة `fetch` مع `AbortController`.",
    ],
    prerequisitesEn: [
      "Solid familiarity with `<script setup lang=\"ts\">`, `ref()`, `watch()`, and typed Vue components.",
      "Understanding of browser DOM basics (`HTMLElement`, `addEventListener`, `setInterval`) and `fetch` with `AbortController`.",
    ],
    objectivesAr: [
      "تحديد المراحل الرئيسية لدورة حياة مكوّن Vue 3 وتسجيل خطافات `onMounted` و`onUpdated` و`onUnmounted` و`onErrorCaptured` بصورة متزامنة صحيحة.",
      "استخدام الدالة **`useTemplateRef()`** الجديدة في Vue 3.5 للوصول المطبّع إلى عناصر DOM المفردة ومصفوفات `v-for` دون تعارض مع أسماء متغيرات الحالة.",
      "شرح آلية التحديث الدفعي غير المتزامن لـDOM في Vue واستخدام **`nextTick()`** قبل قياس الأبعاد أو نقل التركيز (`focus`).",
      "تطبيق التنظيف المنهجي داخل `onUnmounted()` و`onWatcherCleanup()` لإزالة مستمعي الأحداث وإيقاف المؤقّتات وإلغاء طلبات `fetch` بـ`AbortController`.",
      "تجنّب ثغرات DOM XSS عند التعامل مع مراجع DOM بعدم الكتابة إلى `innerHTML`.",
    ],
    objectivesEn: [
      "Map the Vue 3 component lifecycle phases and register `onMounted`, `onUpdated`, `onUnmounted`, and `onErrorCaptured` synchronously during setup.",
      "Use Vue 3.5's **`useTemplateRef()`** for strongly typed single-element and `v-for` DOM references without colliding with reactive state variable names.",
      "Explain Vue's asynchronous batched DOM update queue and await **`nextTick()`** before measuring layout or managing focus.",
      "Tear down window listeners, timers, observers, and in-flight `fetch` calls via `onUnmounted()`, `onWatcherCleanup()`, and `AbortController`.",
      "Prevent DOM XSS by avoiding direct `innerHTML` writes through template refs.",
    ],
    explanationAr: [
      "يمرّ كل مكوّن في Vue بدورة حياة منظّمة تبدأ بتهيئة الحالة داخل `<script setup>`، ثم تصيير شجرة DOM الافتراضية وتركيبها في الصفحة (`Mounting`)، تليها دورات إعادة التحديث كلما تغيّرت البيانات التفاعلية (`Updating`)، وأخيرًا إزالة المكوّن من الصفحة وتحرير موارده (`Unmounting`). تتيح **خطافات دورة الحياة (`Lifecycle Hooks`)** مثل `onMounted` و`onUpdated` و`onUnmounted` و`onErrorCaptured` تنفيذ شيفرة دقيقة في اللحظة المناسبة تمامًا من عمر المكوّن.",
      "في أغلب الحالات يُفضَّل التعامل مع الواجهة بأسلوب تصريحي عبر القالب والتوجيهات، لكن ثمة حالات لا غنى فيها عن الوصول المباشر إلى عنصر DOM حقيقي: مثل نقل التركيز إلى حقل بحث، أو قياس ارتفاع حاوية، أو تمرير قائمة محادثة إلى الأسفل، أو تهيئة مكتبة رسم `<canvas>`. في **Vue 3.5** قدّمت Vue الدالة **`useTemplateRef('refName')`** التي تربط مرجع TypeScript مطبّعًا مباشرةً بسمة `ref=\"refName\"` في القالب، مما يزيل الالتباس التاريخي في إعادة استخدام `ref(null)` لكل من الحالة التفاعلية ومراجع DOM.",
      "تجمع Vue تغييرات الحالة المتتالية داخل دورة تنفيذ واحدة وتُحدّث DOM **بشكل غير متزامن ومجمّع (`batched`)** في «النبضة التالية» (`next microtask`) لضمان أفضل أداء. لذلك إذا غيّرت قيمة `messages.value.push(...)` ثم قرأت `scrollHeight` في السطر التالي مباشرةً، سترى الارتفاع القديم ما لم تنتظر **`await nextTick()`**. وبالمثل، فإن أي مورد خارجي يُنشأ أثناء عمر المكوّن — مثل مستمع `window` أو `setInterval` أو طلب `fetch` — يجب تنظيفه بدقة في **`onUnmounted()`** أو عبر **`AbortController`** حتى لا تتراكم التسريبات أو تُحدّث طلبات قديمة مكوّنًا لم يعد موجودًا.",
    ],
    explanationEn: [
      "Every Vue component progresses through a well-defined lifecycle: initializing reactive state during `<script setup>`, creating and inserting DOM nodes (**Mounting**), patching the DOM when reactive dependencies change (**Updating**), and finally removing the component and releasing resources (**Unmounting**). **Lifecycle hooks** such as `onMounted`, `onUpdated`, `onUnmounted`, and `onErrorCaptured` let you hook into each exact transition.",
      "While Vue encourages declarative templates, direct DOM access is occasionally essential—managing keyboard focus, measuring element geometry, scrolling a chat feed, or integrating a `<canvas>` library. **Vue 3.5** introduced **`useTemplateRef('refName')`**, which explicitly binds a typed DOM reference to a matching `ref=\"refName\"` template attribute, replacing the older pattern of overloading `ref(null)` for both reactive state and DOM elements.",
      "For performance, Vue buffers synchronous state mutations and flushes DOM patches **asynchronously in a batch**. Reading layout measurements immediately after mutating state returns stale DOM values unless you **`await nextTick()`**. Equally critical is deterministic cleanup: any browser listener, timer, observer, or `fetch` request started by a component must be torn down in **`onUnmounted()`** (and aborted via **`AbortController`**) to prevent memory leaks and stale-response race conditions.",
    ],
    sections: [
      {
        title: {
          ar: "خطافات دورة الحياة: `onMounted` و`onUpdated` و`onUnmounted` و`onErrorCaptured`",
          en: "Core lifecycle hooks: `onMounted`, `onUpdated`, `onUnmounted`, and `onErrorCaptured`",
        },
        paragraphs: {
          ar: [
            "يُنفَّذ `<script setup>` نفسه في مرحلة التهيئة المبكرة قبل إنشاء أي عقدة DOM، لذا لا تتوفر عناصر الصفحة إلا عند استدعاء **`onMounted()`**. يُعدّ `onMounted()` المكان القياسي لتهيئة مكتبات DOM، وقياس الأبعاد الأولية، وإطلاق الاشتراكات التي تتطلب وجود العنصر في الصفحة. أما **`onUpdated()`** فيُستدعى بعد كل تحديث فعلي لـDOM ناتج عن تغيّر تفاعلي — ويجب استخدامه بحذر شديد دون تعديل الحالة داخله لتجنّب حلقات تحديث لا نهائية.",
            "يُستدعى **`onUnmounted()`** بعد تفكيك المكوّن وجميع أبنائه لتنظيف الموارد اليدوية. كما توفّر Vue خطاف **`onErrorCaptured(err, instance, info)`** لبناء **حدود أخطاء محلية (`Error Boundaries`)**: يلتقط هذا الخطاف أي خطأ يُرمى داخل المكوّنات الأبناء، وبإرجاع القيمة **`false`** يمنع انتشار الخطأ إلى الأعلى ويتيح عرض واجهة بديلة أنيقة للمستخدم بدل تعطل التطبيق بالكامل.",
          ],
          en: [
            "`<script setup>` runs during component setup before any DOM nodes exist; DOM access becomes safe only inside **`onMounted()`**. Use `onMounted()` to initialize DOM widgets, measure initial geometry, or attach browser listeners. **`onUpdated()`** fires after every reactive DOM patch—use it sparingly and never mutate reactive state unconditionally inside it, or you will trigger an infinite update loop.",
            "**`onUnmounted()`** runs after the component and its children are torn down, making it the primary cleanup hook. Vue also provides **`onErrorCaptured(err, instance, info)`** for building localized **error boundaries**: it intercepts errors thrown inside descendant components, and returning **`false`** stops propagation so you can display a graceful fallback UI.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- LessonErrorBoundary.vue -->
<script setup lang="ts">
import { onErrorCaptured, onMounted, onUnmounted, ref } from "vue";

const capturedError = ref<string | null>(null);
const mountedAt = ref<number | null>(null);

// Lifecycle hooks MUST be registered synchronously during <script setup>
onMounted(() => {
  mountedAt.value = Date.now();
  console.log("Boundary mounted");
});

onErrorCaptured((err, _instance, info) => {
  capturedError.value = err instanceof Error ? err.message : "خطأ غير متوقع";
  console.error("Captured descendant error in:", info);
  // Returning false stops the error from propagating further up
  return false;
});

onUnmounted(() => {
  console.log("Boundary unmounted cleanly");
});

function retry() {
  capturedError.value = null;
}
</script>

<template>
  <div v-if="capturedError" role="alert" class="error-box">
    <p>تعذّر عرض هذا القسم: {{ capturedError }}</p>
    <button type="button" @click="retry">إعادة المحاولة</button>
  </div>
  <slot v-else />
</template>`,
          explanation: {
            ar: "تُظهر البطاقة تسجيل `onMounted` و`onErrorCaptured` و`onUnmounted` بشكل متزامن في المستوى الأعلى لـ`<script setup>`، مع إرجاع `false` لاحتواء أخطاء المكوّنات الأبناء.",
            en: "This error boundary registers `onMounted`, `onErrorCaptured`, and `onUnmounted` synchronously at the top level of `<script setup>`, returning `false` to isolate descendant failures.",
          },
          expectedOutput: `Boundary mounted
// If a child throws new Error("Failed to parse widget"):
Captured descendant error in: render function
-> Renders fallback alert with "إعادة المحاولة" button`,
        },
        table: {
          title: {
            ar: "خريطة خطافات دورة الحياة الأساسية في Vue 3",
            en: "Vue 3 core lifecycle hooks reference",
          },
          headers: {
            ar: ["الخطاف", "توقيت التنفيذ", "هل DOM جاهز؟", "الاستخدام الشائع"],
            en: ["Hook", "When it runs", "DOM ready?", "Primary use case"],
          },
          rows: [
            {
              cellsAr: [
                "`<script setup>`",
                "عند إنشاء نسخة المكوّن",
                "لا",
                "تهيئة الحالة (`ref`/`computed`) وتسجيل الخطافات",
              ],
              cellsEn: [
                "`<script setup>`",
                "Component instance creation",
                "No",
                "Initialize reactive state and register hooks",
              ],
            },
            {
              cellsAr: [
                "`onMounted()`",
                "بعد إدراج شجرة DOM أول مرة",
                "نعم",
                "مراجع DOM، قياسات التخطيط، بدء المستمعين/الجلب الأولي",
              ],
              cellsEn: [
                "`onMounted()`",
                "After initial DOM insertion",
                "Yes",
                "DOM refs, layout reads, starting listeners/initial fetches",
              ],
            },
            {
              cellsAr: [
                "`onUpdated()`",
                "بعد كل تحديث DOM تفاعلي",
                "نعم (مُحدَّث)",
                "مزامنة مكتبة DOM خارجية (يفضّل `nextTick` للحالات المحددة)",
              ],
              cellsEn: [
                "`onUpdated()`",
                "After every reactive DOM patch",
                "Yes (patched)",
                "Syncing external DOM libraries (prefer `nextTick` for targeted changes)",
              ],
            },
            {
              cellsAr: [
                "`onUnmounted()`",
                "بعد إزالة المكوّن من DOM",
                "تمت إزالته",
                "إزالة المستمعين، إيقاف المؤقّتات، `AbortController.abort()`",
              ],
              cellsEn: [
                "`onUnmounted()`",
                "After component removal",
                "Removed",
                "Removing listeners, clearing timers, calling `abort()`",
              ],
            },
            {
              cellsAr: [
                "`onErrorCaptured()`",
                "عند وقوع خطأ في مكوّن ابن",
                "يعتمد على اللحظة",
                "بناء حدود أخطاء (`Error Boundaries`) وتسجيل الأعطال",
              ],
              cellsEn: [
                "`onErrorCaptured()`",
                "When a descendant throws",
                "Depends on phase",
                "Error boundaries and contextual error logging",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "التسجيل المتزامن لخطافات دورة الحياة إلزامي",
            en: "Lifecycle hooks must be registered synchronously",
          },
          body: {
            ar: "تعتمد Vue على مؤشر داخلي للنسخة النشطة أثناء التنفيذ المتزامن لـ`<script setup>`. استدعاء `onUnmounted()` بعد `await` غير متزامن أو داخل `setTimeout` يفقد ارتباطه بالمكوّن ولن يُنفَّذ عند التفكيك.",
            en: "Vue binds lifecycle hooks to the active component instance during synchronous `<script setup>` execution. Calling `onUnmounted()` after an `await` or inside `setTimeout` loses that binding and silently fails.",
          },
        },
      },
      {
        title: {
          ar: "مراجع DOM المطبّعة في Vue 3.5 عبر `useTemplateRef()`",
          en: "Type-safe DOM references in Vue 3.5 with `useTemplateRef()`",
        },
        paragraphs: {
          ar: [
            "قبل Vue 3.5 كان الوصول إلى عنصر DOM يتطلّب تعريف متغيّر `const searchInput = ref<HTMLInputElement | null>(null)` بنفس اسم سمة `ref=\"searchInput\"` في القالب بالضبط — وهو ما كان يخلط بين متغيّرات الحالة العادية ومراجع DOM ويصعّب إعادة التسمية. جاءت **Vue 3.5** بالدالة **`useTemplateRef<T>('key')`** لفصل الدورين بوضوح: تمرّر اسم السمة النصي كمعامل، وتسمّي متغيّر TypeScript كما تشاء، وتُعيد الدالة مرجعًا للقراءة فقط (`ShallowRef<T | null>`) يساوي `null` قبل التركيب ثم يشير إلى عقدة DOM الفعلية داخل `onMounted`.",
            "عند استخدام `ref=\"itemEls\"` داخل حلقة **`v-for`**، يملأ Vue المرجع تلقائيًا بمصفوفة من العناصر (`useTemplateRef<HTMLLIElement[]>('itemEls')`). ومع ذلك، لا يفترض Vue ترتيبًا ثابتًا صارمًا للمصفوفة بعد إعادة الترتيب المعقدة، وتحقق دائمًا من وجود العنصر (`inputEl.value?.focus()`) قبل استدعاء دواله لأن العنصر قد يكون مخفيًا بـ`v-if`.",
          ],
          en: [
            "Before Vue 3.5, binding a DOM node required declaring `const searchInput = ref<HTMLInputElement | null>(null)` whose variable name exactly matched `ref=\"searchInput\"` in the template—blurring reactive state with DOM refs. **Vue 3.5** introduced **`useTemplateRef<T>('key')`**, decoupling the template key from your TypeScript variable name and returning a read-only `ShallowRef<T | null>` that starts as `null` and resolves to the DOM node once mounted.",
            "When `ref=\"itemEls\"` is placed on a **`v-for`** element, Vue populates the template ref with an array (`useTemplateRef<HTMLLIElement[]>('itemEls')`). Always guard DOM access with optional chaining (`inputEl.value?.focus()`), because elements inside `v-if` blocks may not be mounted.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onMounted, useTemplateRef } from "vue";

const lessons = [
  { id: "l1", title: "دورة الحياة" },
  { id: "l2", title: "مراجع القالب" },
  { id: "l3", title: "تنظيف الموارد" },
];

// Vue 3.5 useTemplateRef: explicit key + strong DOM element typing
const searchInputEl = useTemplateRef<HTMLInputElement>("search-input");
const rowEls = useTemplateRef<HTMLLIElement[]>("lesson-rows");

onMounted(() => {
  // Safe: DOM nodes are now mounted
  searchInputEl.value?.focus();
  console.log("Rendered rows:", rowEls.value?.length ?? 0);
});

function highlightRow(index: number) {
  rowEls.value?.[index]?.scrollIntoView({ behavior: "smooth", block: "nearest" });
}
</script>

<template>
  <section>
    <input ref="search-input" type="search" placeholder="ابحث هنا..." />
    <ul>
      <li
        v-for="(lesson, index) in lessons"
        :key="lesson.id"
        ref="lesson-rows"
        @click="highlightRow(index)"
      >
        {{ lesson.title }}
      </li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "`useTemplateRef<HTMLInputElement>('search-input')` يفصل اسم السمة في القالب عن اسم المتغيّر في الشيفرة، ويمنح فحص أنواع دقيقًا لعنصر مفرد أو لمصفوفة عناصر `v-for`.",
            en: "`useTemplateRef<HTMLInputElement>('search-input')` decouples the template key from the TypeScript identifier and provides strict typing for both single elements and `v-for` element arrays.",
          },
          expectedOutput: `// On mount:
// Input element receives keyboard focus
Rendered rows: 3`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تجنّب الكتابة المباشرة إلى `innerHTML` عبر مراجع DOM",
            en: "Avoid writing directly to `innerHTML` via template refs",
          },
          body: {
            ar: "امتلاك مرجع مباشر إلى `HTMLElement` عبر `useTemplateRef()` لا يعني تجاوز حماية القالب في Vue. كتابة `boxEl.value.innerHTML = userBio` تفتح ثغرة **DOM XSS** فورية وتُفسد تزامن DOM الافتراضي. استخدم استيفاء القالب `{{ userBio }}` أو الخاصية الآمنة `textContent` فقط للنصوص.",
            en: "Holding a direct `HTMLElement` via `useTemplateRef()` must never be used to bypass Vue's template escaping. Writing `boxEl.value.innerHTML = userBio` introduces a direct **DOM XSS** vulnerability and desynchronizes Vue's virtual DOM. Use `{{ userBio }}` or `textContent` for plain text.",
          },
        },
      },
      {
        title: {
          ar: "تجميع تحديثات DOM غير المتزامنة واستخدام `nextTick()`",
          en: "Batched async DOM updates and `nextTick()`",
        },
        paragraphs: {
          ar: [
            "عندما تُحدّث ثلاث قيم تفاعلية متتالية داخل دالة واحدة، لا يُعيد Vue رسم DOM ثلاث مرات؛ بل يضع المكوّن في طابور تحديث مجمّع ويُنفّذ التعديل مرة واحدة فقط في **الـmicrotask التالي** (ما يُعرف بـ`next tick`). هذه الآلية تحمي التطبيق من إعادة الحساب والتخطيط المتكرر (`layout thrashing`).",
            "لكن حين تحتاج إلى تنفيذ إجراء DOM يعتمد على الحالة الجديدة فورًا — مثل التمرير إلى آخر رسالة أُضيفت لتوها إلى سجل المحادثة، أو نقل التركيز إلى حقل ظهر للتو بفضل `v-if=\"isEditing\"` — يجب انتظار **`await nextTick()`** بعد تغيير الحالة. بذلك تضمن أن Vue قد أنهى تعديل الشجرة الفعلية في المتصفح قبل تنفيذ قياسك أو استدعاء `.focus()`.",
          ],
          en: [
            "When you mutate multiple reactive refs inside a single handler, Vue does not patch the DOM repeatedly; it buffers updates and flushes them once on the **next microtask tick** to prevent redundant work and layout thrashing.",
            "Whenever you must inspect or manipulate the newly updated DOM right after a state change—such as scrolling a log container to a newly appended message or focusing an input revealed by `v-if=\"isEditing\"`—call **`await nextTick()`** first. Once the promise resolves, the DOM reflects your latest reactive state.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { nextTick, ref, useTemplateRef } from "vue";

interface LogEntry {
  id: number;
  text: string;
}

const entries = ref<LogEntry[]>([{ id: 1, text: "بدء الجلسة التدريبية" }]);
const isEditing = ref(false);

const listEl = useTemplateRef<HTMLUListElement>("log-list");
const editInputEl = useTemplateRef<HTMLInputElement>("edit-input");

async function appendEntry(text: string) {
  entries.value.push({ id: Date.now(), text });

  // Wait for Vue to insert the new <li> before measuring scrollHeight
  await nextTick();
  if (listEl.value) {
    listEl.value.scrollTop = listEl.value.scrollHeight;
  }
}

async function openEditor() {
  isEditing.value = true;
  // Wait for v-if="isEditing" to mount the input before focusing
  await nextTick();
  editInputEl.value?.focus();
}
</script>

<template>
  <section>
    <ul ref="log-list" style="max-height: 160px; overflow-y: auto">
      <li v-for="entry in entries" :key="entry.id">{{ entry.text }}</li>
    </ul>
    <button type="button" @click="appendEntry('تم إكمال التمرين')">إضافة سجل</button>
    <button type="button" @click="openEditor">تعديل العنوان</button>
    <input v-if="isEditing" ref="edit-input" type="text" aria-label="عنوان الجلسة" />
  </section>
</template>`,
          explanation: {
            ar: "نستخدم `await nextTick()` بعد تعديل `entries` لضمان قراءة `scrollHeight` المحدّث، وبعد تفعيل `isEditing` لضمان وجود `<input>` في DOM قبل استدعاء `focus()`.",
            en: "`await nextTick()` ensures the newly pushed `<li>` exists before scrolling to `scrollHeight` and that the `v-if` input is mounted before calling `focus()`.",
          },
          expectedOutput: `// After clicking "إضافة سجل":
// DOM inserts <li>تم إكمال التمرين</li>, then list scrolls smoothly to bottom.
// After clicking "تعديل العنوان":
// Input mounts and immediately receives keyboard focus.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "`nextTick()` أدق من `onUpdated()` للاستجابات المحدّدة",
            en: "Prefer `nextTick()` over `onUpdated()` for targeted reactions",
          },
          body: {
            ar: "يُنفَّذ `onUpdated()` بعد *أي* تحديث لأي متغيّر تفاعلي في المكوّن، أما `await nextTick()` فيُربط بالإجراء المحدّد الذي غيّر الحالة فقط، مما يجعل الشيفرة أوضح وأسهل صيانة.",
            en: "`onUpdated()` fires after *any* reactive state update in the component, whereas `await nextTick()` ties post-DOM work directly to the specific action that caused the change.",
          },
        },
      },
      {
        title: {
          ar: "تنظيف الموارد ومنع التسرب عبر `onUnmounted` و`AbortController`",
          en: "Cleaning up listeners, timers, and `AbortController` to prevent leaks",
        },
        paragraphs: {
          ar: [
            "ينظّف Vue تلقائيًا مراقبيه التفاعليين ومستمعي الأحداث المعرّفين داخل القالب (`@click`) عند تفكيك المكوّن، لكنه **لا يستطيع** معرفة الموارد التي سجّلتها يدويًا في واجهات المتصفح: مثل `window.addEventListener`، و`setInterval`، و`ResizeObserver`، وطلبات `fetch` المفتوحة. إهمال تنظيف هذه الموارد يؤدي إلى **تسرب الذاكرة (`Memory Leaks`)**، وتشغيل مستمعين مكرّرين عند إعادة التنقل، و**حالات سباق (`Race Conditions`)** عندما يعود رد شبكة قديم بعد انتقال المستخدم إلى صفحة أخرى.",
            "القاعدة الذهبية: كل مورد يُنشأ في `onMounted` يُفكّك في **`onUnmounted`**، وكل طلب `fetch` تفاعلي يُمرَّر له `signal` من **`AbortController`** ليُلغى عند تفكيك المكوّن أو عند تغيّر معامل البحث قبل اكتمال الطلب السابق (ويمكن استخدام **`onWatcherCleanup()`** الجديدة في Vue 3.5 داخل `watch` و`watchEffect` لإلغاء الطلب السابق تلقائيًا بوضوح تام).",
          ],
          en: [
            "Vue automatically cleans up template event bindings and reactive watchers when a component unmounts, but it **cannot** automatically clean up manual browser resources: `window.addEventListener`, `setInterval`, `ResizeObserver`, or in-flight `fetch` requests. Leaving them active causes **memory leaks**, duplicate handlers across route navigations, and **race conditions** where stale responses overwrite newer state.",
            "Follow one strict rule: pair every resource created in `onMounted` with teardown in **`onUnmounted`**, and pass an **`AbortController`** `signal` to every `fetch` request so it aborts on unmount or when inputs change—leveraging Vue 3.5's **`onWatcherCleanup()`** inside `watch`/`watchEffect` to cancel superseded requests cleanly.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onMounted, onUnmounted, onWatcherCleanup, ref, watch } from "vue";

const { courseId } = defineProps<{ courseId: string }>();

const courseTitle = ref("");
const secondsOnPage = ref(0);
const isLoading = ref(false);

let timerId: ReturnType<typeof setInterval> | undefined;

function handleKeydown(event: KeyboardEvent) {
  if (event.key === "Escape") {
    console.log("Shortcut: close active drawer");
  }
}

onMounted(() => {
  window.addEventListener("keydown", handleKeydown);
  timerId = setInterval(() => {
    secondsOnPage.value += 1;
  }, 1000);
});

onUnmounted(() => {
  window.removeEventListener("keydown", handleKeydown);
  if (timerId !== undefined) {
    clearInterval(timerId);
  }
});

// Vue 3.5 onWatcherCleanup cancels stale requests on prop change AND unmount
watch(
  () => courseId,
  async (id) => {
    const controller = new AbortController();
    onWatcherCleanup(() => controller.abort());

    isLoading.value = true;
    try {
      const response = await fetch(\`/api/courses/\${encodeURIComponent(id)}\`, {
        signal: controller.signal,
      });
      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }
      const data: { title: string } = await response.json();
      courseTitle.value = data.title;
    } catch (error) {
      if (error instanceof DOMException && error.name === "AbortError") {
        return; // Expected cancellation; ignore quietly
      }
      console.error("Failed to load course", error);
    } finally {
      isLoading.value = false;
    }
  },
  { immediate: true },
);
</script>

<template>
  <article>
    <h2>{{ isLoading ? "جارٍ التحميل..." : courseTitle }}</h2>
    <p>الوقت في الصفحة: {{ secondsOnPage }} ثانية</p>
  </article>
</template>`,
          explanation: {
            ar: "ننظّف مستمع `window` والمؤقّت داخل `onUnmounted()`، ونستخدم `onWatcherCleanup()` الجديدة في Vue 3.5 مع `AbortController` لإلغاء أي طلب `fetch` قديم عند تغيّر `courseId` أو تفكيك المكوّن.",
            en: "`onUnmounted()` tears down the `window` listener and interval, while Vue 3.5's `onWatcherCleanup()` paired with `AbortController` aborts stale `fetch` calls on both prop changes and component unmount.",
          },
          expectedOutput: `// Rapidly switching courseId "vue-1" -> "vue-2":
// Request for "vue-1" is aborted via AbortController (no race condition).
// Unmounting removes keydown listener and clears interval (zero leaks).`,
        },
        table: {
          title: {
            ar: "الموارد اليدوية الشائعة وآلية تنظيفها الصحيحة",
            en: "Common manual resources and their required teardown",
          },
          headers: {
            ar: ["المورد", "آلية التنظيف", "أثر إهمال التنظيف"],
            en: ["Resource", "Required cleanup", "Consequence if leaked"],
          },
          rows: [
            {
              cellsAr: [
                "`window.addEventListener(...)`",
                "`window.removeEventListener(...)` بنفس مرجع الدالة",
                "تسرب الذاكرة وتكرار تنفيذ المستمع مع كل زيارة",
              ],
              cellsEn: [
                "`window.addEventListener(...)`",
                "`window.removeEventListener(...)` with same handler ref",
                "Memory retention and duplicate callbacks per mount",
              ],
            },
            {
              cellsAr: [
                "`setInterval` / `setTimeout`",
                "`clearInterval(id)` / `clearTimeout(id)`",
                "استمرار التنفيذ في الخلفية واستهلاك CPU وبطارية",
              ],
              cellsEn: [
                "`setInterval` / `setTimeout`",
                "`clearInterval(id)` / `clearTimeout(id)`",
                "Background callbacks continuing indefinitely",
              ],
            },
            {
              cellsAr: [
                "`fetch(url, { signal })`",
                "`controller.abort()` في `onWatcherCleanup` أو `onUnmounted`",
                "حالات سباق (`race conditions`) وكتابة بيانات قديمة",
              ],
              cellsEn: [
                "`fetch(url, { signal })`",
                "`controller.abort()` via `onWatcherCleanup` or `onUnmounted`",
                "Race conditions overwriting fresh state with stale payloads",
              ],
            },
            {
              cellsAr: [
                "`ResizeObserver` / `IntersectionObserver`",
                "`observer.disconnect()`",
                "احتفاظ المراقب بمراجع عقد DOM المزالة ومنع جمع القمامة",
              ],
              cellsEn: [
                "`ResizeObserver` / `IntersectionObserver`",
                "`observer.disconnect()`",
                "Detached DOM trees retained in memory",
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
          ar: "قراءة `useTemplateRef()` في المستوى الأعلى لـ`<script setup>` قبل التركيب",
          en: "Accessing `useTemplateRef()` at the top level of `<script setup>`",
        },
        body: {
          ar: "أثناء تنفيذ `<script setup>` لم تُنشأ عناصر DOM بعد، فتكون قيمة `inputEl.value` هي `null` دائمًا. لا تقرأها أو تستدعِ `.focus()` عليها إلا داخل `onMounted()` أو معالج حدث أو بعد `await nextTick()`.",
          en: "During `<script setup>` execution the template has not mounted yet, so `inputEl.value` is always `null`. Access DOM refs only inside `onMounted()`, event handlers, or after `await nextTick()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل الحالة داخل `onUpdated()` أو تمرير دالة مجهولة جديدة إلى `removeEventListener`",
          en: "Mutating state inside `onUpdated()` or passing a new arrow function to `removeEventListener`",
        },
        body: {
          ar: "تعديل `ref` داخل `onUpdated()` يعيد إطلاق `onUpdated()` إلى ما لا نهاية. كذلك كتابة `window.removeEventListener('resize', () => onResize())` تفشل في إزالة المستمع لأنها تنشئ مرجع دالة جديدًا؛ احفظ مرجع الدالة في ثابت مشترك بين `add` و`remove`.",
          en: "Mutating reactive state in `onUpdated()` triggers an infinite re-render loop. Likewise, `window.removeEventListener('resize', () => onResize())` never removes the listener because it creates a new function reference; reuse the exact same function reference.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مدير تركيز نافذة حوارية ميسّرة بـ`useTemplateRef` و`nextTick`",
          en: "Exercise 1: Accessible modal focus manager with `useTemplateRef` and `nextTick`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا باسم `QuickNoteModal.vue` يحتوي على زر «ملاحظة جديدة» يفتح نافذة `v-if=\"isOpen\"`. عند فتح النافذة استخدم `await nextTick()` لنقل التركيز إلى حقل `<textarea>` عبر `useTemplateRef`، وأضف مستمع `Escape` على `window` لإغلاق النافذة مع تنظيفه في `onUnmounted`.",
          en: "Build `QuickNoteModal.vue` with a trigger button that toggles a `v-if=\"isOpen\"` dialog. When opened, use `await nextTick()` to focus a `<textarea>` via `useTemplateRef`, and listen for `Escape` on `window` to close the dialog with proper `onUnmounted` cleanup.",
        },
        requirements: {
          ar: [
            "استخدم `useTemplateRef<HTMLTextAreaElement>('note-field')`.",
            "أعد التركيز إلى زر الفتح عند إغلاق النافذة لتحسين إتاحة لوحة المفاتيح.",
            "نظّف مستمع `keydown` باستخدام مرجع الدالة نفسه في `onUnmounted`.",
          ],
          en: [
            "Use `useTemplateRef<HTMLTextAreaElement>('note-field')`.",
            "Restore focus back to the trigger button on close for keyboard accessibility.",
            "Clean up the `keydown` listener with the same handler reference in `onUnmounted`.",
          ],
        },
        hint: {
          ar: "أنشئ مرجعين بـ`useTemplateRef`: واحدًا لـ`note-field` وآخر لـ`open-btn`، واستدعِ `await nextTick()` بعد تغيير `isOpen.value` في دالتَي الفتح والإغلاق.",
          en: "Create two `useTemplateRef` bindings (`note-field` and `open-btn`) and call `await nextTick()` after flipping `isOpen.value`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { nextTick, onMounted, onUnmounted, ref, useTemplateRef } from "vue";

const isOpen = ref(false);
const noteText = ref("");

const openBtnEl = useTemplateRef<HTMLButtonElement>("open-btn");
const noteFieldEl = useTemplateRef<HTMLTextAreaElement>("note-field");

async function openModal() {
  isOpen.value = true;
  await nextTick();
  noteFieldEl.value?.focus();
}

async function closeModal() {
  isOpen.value = false;
  await nextTick();
  openBtnEl.value?.focus();
}

function onWindowKeydown(event: KeyboardEvent) {
  if (event.key === "Escape" && isOpen.value) {
    void closeModal();
  }
}

onMounted(() => {
  window.addEventListener("keydown", onWindowKeydown);
});

onUnmounted(() => {
  window.removeEventListener("keydown", onWindowKeydown);
});
</script>

<template>
  <div>
    <button ref="open-btn" type="button" @click="openModal">ملاحظة جديدة</button>
    <div v-if="isOpen" role="dialog" aria-modal="true" aria-label="إضافة ملاحظة">
      <textarea ref="note-field" v-model="noteText" rows="4" />
      <button type="button" @click="closeModal">إغلاق</button>
    </div>
  </div>
</template>`,
          explanation: {
            ar: "يضمن `await nextTick()` وجود `<textarea>` في DOM قبل نقل التركيز، ويمنع `onUnmounted` تسرب مستمع لوحة المفاتيح على `window`.",
            en: "`await nextTick()` guarantees `<textarea>` is mounted before focusing, and `onUnmounted` removes the `window` keyboard listener cleanly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بحث فوري قابل للإلغاء باستخدام `AbortController` و`onWatcherCleanup`",
          en: "Exercise 2: Cancellable live search with `AbortController` and `onWatcherCleanup`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا يراقب حقل بحث `query` ويرسل طلب `fetch` إلى `/api/search?q=...` بعد مهلة تأخير 250ms (`debounce`). إذا كتب المستخدم حرفًا جديدًا أو فُكّك المكوّن، يجب إلغاء المؤقّت المعلّق وإلغاء أي طلب `fetch` جارٍ عبر `AbortController`.",
          en: "Build a component that watches a `query` ref and fetches `/api/search?q=...` after a 250ms debounce. Whenever the user types again or the component unmounts, cancel both the pending timer and any in-flight `fetch` via `AbortController`.",
        },
        requirements: {
          ar: [
            "استخدم `onWatcherCleanup()` في Vue 3.5 لإلغاء `clearTimeout` و`controller.abort()` معًا.",
            "تجاهل خطأ `AbortError` دون اعتباره فشلًا حقيقيًا للشبكة.",
          ],
          en: [
            "Use Vue 3.5 `onWatcherCleanup()` to clear the timeout and call `controller.abort()`.",
            "Ignore `AbortError` so cancelled requests do not display an error banner.",
          ],
        },
        hint: {
          ar: "سجّل `onWatcherCleanup(() => { clearTimeout(timer); controller.abort(); })` بشكل متزامن داخل دالة `watch` قبل أي `await`.",
          en: "Register `onWatcherCleanup(() => { clearTimeout(timer); controller.abort(); })` synchronously inside the `watch` callback before any `await`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { onWatcherCleanup, ref, watch } from "vue";

const query = ref("");
const results = ref<string[]>([]);
const errorMessage = ref("");

watch(query, (term) => {
  const trimmed = term.trim();
  if (!trimmed) {
    results.value = [];
    errorMessage.value = "";
    return;
  }

  const controller = new AbortController();
  const timer = setTimeout(async () => {
    try {
      errorMessage.value = "";
      const res = await fetch(\`/api/search?q=\${encodeURIComponent(trimmed)}\`, {
        signal: controller.signal,
      });
      if (!res.ok) {
        throw new Error(\`HTTP \${res.status}\`);
      }
      results.value = (await res.json()) as string[];
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      errorMessage.value = "تعذّر جلب نتائج البحث.";
    }
  }, 250);

  onWatcherCleanup(() => {
    clearTimeout(timer);
    controller.abort();
  });
});
</script>

<template>
  <section>
    <input v-model="query" type="search" placeholder="ابحث..." aria-label="بحث" />
    <p v-if="errorMessage" role="alert">{{ errorMessage }}</p>
    <ul>
      <li v-for="item in results" :key="item">{{ item }}</li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "تسجيل `onWatcherCleanup` متزامنًا يضمن إلغاء المؤقّت والطلب الجاري تلقائيًا عند كل كتابة جديدة وعند تفكيك المكوّن.",
            en: "Registering `onWatcherCleanup` synchronously guarantees both the debounce timer and any in-flight HTTP request are cancelled on re-runs and unmount.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سجّل خطافات دورة الحياة (`onMounted`, `onUnmounted`, `onErrorCaptured`) بشكل متزامن في المستوى الأعلى من `<script setup>`.",
      "استخدم `useTemplateRef<HTMLElement>('key')` الجديدة في Vue 3.5 لمراجع DOM المطبّعة بدل الخلط مع `ref(null)`، ولا تقرأها إلا بعد التركيب.",
      "انتظر `await nextTick()` بعد تعديل الحالة التفاعلية وقبل قراءة قياسات DOM أو استدعاء `.focus()`.",
      "نظّف جميع المستمعين والمؤقّتات والمراقبين في `onUnmounted()` وألغِ طلبات `fetch` عبر `AbortController` و`onWatcherCleanup()`.",
      "استخدم `onErrorCaptured()` مع إرجاع `false` لبناء حدود أخطاء محلية، ولا تكتب بيانات غير موثوقة في `innerHTML` عبر مراجع DOM.",
    ],
    takeawaysEn: [
      "Register lifecycle hooks (`onMounted`, `onUnmounted`, `onErrorCaptured`) synchronously at the top level of `<script setup>`.",
      "Adopt Vue 3.5's `useTemplateRef<HTMLElement>('key')` for strongly typed DOM access instead of overloading `ref(null)`.",
      "Use `await nextTick()` after state updates before measuring layout geometry or moving focus.",
      "Always pair manual listeners, timers, observers, and `fetch` calls with `onUnmounted()` / `onWatcherCleanup()` and `AbortController`.",
      "Use `onErrorCaptured()` returning `false` for error boundaries, and never write untrusted data to `innerHTML` through template refs.",
    ],
    glossary: [
      {
        term: "Lifecycle Hook",
        definition: {
          ar: "دالة تسجَّل لتُنفَّذ في مرحلة محددة من عمر المكوّن مثل التركيب (`onMounted`) أو التفكيك (`onUnmounted`).",
          en: "A callback registered to execute at a specific stage of a component's lifetime, such as mounting or unmounting.",
        },
      },
      {
        term: "useTemplateRef()",
        definition: {
          ar: "دالة أُضيفت في Vue 3.5 لربط مرجع DOM مطبّع في `<script setup>` بسمة `ref` نصية في القالب.",
          en: "A Vue 3.5 API binding a strongly typed DOM reference in `<script setup>` to a matching `ref` key in the template.",
        },
      },
      {
        term: "nextTick()",
        definition: {
          ar: "دالة تُعيد `Promise` يُحسم فور إنهاء Vue لدفعة تحديثات DOM غير المتزامنة الحالية.",
          en: "A utility returning a Promise that resolves once Vue finishes flushing the current asynchronous DOM update batch.",
        },
      },
      {
        term: "onErrorCaptured",
        definition: {
          ar: "خطاف دورة حياة يلتقط الأخطاء الصادرة من المكوّنات الأبناء ويتيح احتواءها عند إرجاع `false`.",
          en: "A lifecycle hook that intercepts errors from descendant components and stops propagation when returning `false`.",
        },
      },
      {
        term: "AbortController",
        definition: {
          ar: "واجهة قياسية في المتصفح لإلغاء طلبات `fetch` أو المهام غير المتزامنة ومنع حالات السباق وتسرب الموارد.",
          en: "A standard Web API for cancelling in-flight `fetch` requests or async operations to prevent leaks and race conditions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import {
  nextTick,
  onMounted,
  onUnmounted,
  onWatcherCleanup,
  ref,
  useTemplateRef,
  watch,
} from "vue";

const activeTopic = ref("lifecycle");
const statusText = ref("جاهز");
const viewportWidth = ref(0);

const headingEl = useTemplateRef<HTMLHeadingElement>("topic-heading");

function updateViewport() {
  viewportWidth.value = window.innerWidth;
}

onMounted(() => {
  updateViewport();
  window.addEventListener("resize", updateViewport);
});

onUnmounted(() => {
  window.removeEventListener("resize", updateViewport);
});

watch(
  activeTopic,
  async (topic) => {
    const controller = new AbortController();
    onWatcherCleanup(() => controller.abort());

    statusText.value = \`جارٍ تحميل موضوع: \${topic}\`;
    await nextTick();
    headingEl.value?.focus();
  },
  { immediate: true },
);
</script>

<template>
  <section>
    <h2 ref="topic-heading" tabindex="-1">{{ statusText }}</h2>
    <p>عرض النافذة الحالي: {{ viewportWidth }}px</p>
    <button type="button" @click="activeTopic = 'template-refs'">
      تبديل إلى مراجع القالب
    </button>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "لماذا تكون قيمة المرجع المُعاد من `useTemplateRef<HTMLInputElement>('email')` مساوية لـ`null` عند طباعتها مباشرةً في المستوى الأعلى من `<script setup>`؟",
        questionEn:
          "Why is the value of `useTemplateRef<HTMLInputElement>('email')` equal to `null` when logged directly at the top level of `<script setup>`?",
        optionsAr: [
          "لأن `useTemplateRef` لا يعمل مع عناصر `<input>` بل مع المكوّنات فقط.",
          "لأن `<script setup>` يُنفَّذ قبل إنشاء وتركيب عناصر DOM؛ ولا يتوفر العنصر إلا بدءًا من `onMounted()`.",
          "لأنك نسيت استدعاء `nextTick()` قبل تعريف `useTemplateRef`.",
          "لأن Vue 3.5 يُعطّل مراجع القالب ما لم تُفعَّل في `vite.config.ts`.",
        ],
        optionsEn: [
          "Because `useTemplateRef` only supports child components, not `<input>` elements.",
          "Because `<script setup>` runs before DOM nodes are created and mounted; the node is only available starting in `onMounted()`.",
          "Because `nextTick()` must be called before calling `useTemplateRef`.",
          "Because Vue 3.5 disables template refs unless enabled in `vite.config.ts`.",
        ],
        answer: 1,
        explanationAr:
          "يُنفَّذ `<script setup>` في مرحلة التهيئة قبل تركيب القالب في DOM. يصبح المرجع مشيرًا إلى عقدة DOM الفعلية داخل `onMounted()` وما بعدها.",
        explanationEn:
          "`<script setup>` runs during setup before the template is mounted into the DOM. Template refs resolve to actual DOM elements in `onMounted()` and later.",
      },
      {
        questionAr:
          "متى تحتاج إلى استدعاء `await nextTick()` في مكوّن Vue 3؟",
        questionEn:
          "When do you need to call `await nextTick()` in a Vue 3 component?",
        optionsAr: [
          "قبل كل تعديل على أي `ref()` لكي يبدأ Vue تتبّع التغيير.",
          "بعد تعديل حالة تفاعلية مباشرةً وقبل قراءة قياس DOM جديد أو نقل التركيز إلى عنصر ظهر للتو.",
          "بدلًا من `onUnmounted()` لتنظيف مستمعي `window`.",
          "داخل كل دالة `computed()` لضمان تحديث القيمة المحسوبة.",
        ],
        optionsEn: [
          "Before every `ref()` mutation so Vue starts tracking the change.",
          "Immediately after mutating reactive state and before reading updated DOM geometry or focusing a newly revealed element.",
          "Instead of `onUnmounted()` to remove `window` event listeners.",
          "Inside every `computed()` getter so derived values refresh.",
        ],
        answer: 1,
        explanationAr:
          "تُجمّع Vue تحديثات DOM وتطبّقها غير متزامنًا؛ لذا يضمن `await nextTick()` اكتمال تعديل DOM قبل قياسه أو التركيز على عنصر جديد.",
        explanationEn:
          "Vue batches and flushes DOM patches asynchronously, so `await nextTick()` ensures the DOM reflects the latest state before measuring or focusing.",
      },
      {
        questionAr:
          "ما الدور المزدوج لاستخدام `AbortController` مع `onWatcherCleanup()` أو `onUnmounted()` عند استدعاء `fetch()`؟",
        questionEn:
          "What dual problem does pairing `AbortController` with `onWatcherCleanup()` or `onUnmounted()` solve for `fetch()` calls?",
        optionsAr: [
          "ضغط استجابة JSON تلقائيًا وتخزينها مؤقتًا في `localStorage`.",
          "إلغاء الطلبات القديمة لمنع حالات السباق (`race conditions`) وتجنّب تحديث مكوّن بعد تفكيكه.",
          "إعادة محاولة الطلبات الفاشلة ثلاث مرات تلقائيًا.",
          "تشفير الترويسات الأمنية قبل إرسالها إلى الخادم.",
        ],
        optionsEn: [
          "Compressing JSON responses and caching them in `localStorage`.",
          "Cancelling superseded requests to prevent race conditions and avoiding updates after component unmount.",
          "Automatically retrying failed network calls three times.",
          "Encrypting HTTP headers before transmission.",
        ],
        answer: 1,
        explanationAr:
          "استدعاء `controller.abort()` عند تغيّر المدخلات أو تفكيك المكوّن يمنع استجابة طلب أبطأ سابق من الكتابة فوق بيانات أحدث أو استهلاك موارد مكوّن لم يعد موجودًا.",
        explanationEn:
          "Calling `controller.abort()` on input changes or unmount prevents slower stale responses from overwriting newer state and avoids unnecessary work after teardown.",
      },
      {
        questionAr:
          "ماذا يحدث عندما تُرجع دالة `onErrorCaptured()` القيمة `false` في مكوّن أب؟",
        questionEn:
          "What happens when an `onErrorCaptured()` hook returns `false` in a parent component?",
        optionsAr: [
          "يُعاد رمي الخطأ فورًا ويُغلق التطبيق بالكامل.",
          "يتوقف انتشار الخطأ إلى المكوّنات الأسلاف أو المعالج العام، مما يتيح للمكوّن العمل كحدّ أخطاء محلي (`Error Boundary`).",
          "يتجاهل Vue تحديثات القالب داخل المكوّن نهائيًا.",
          "يُلغي Vue تسجيل جميع خطافات `onUnmounted` في الأبناء.",
        ],
        optionsEn: [
          "The error is immediately re-thrown and crashes the entire application.",
          "Error propagation stops at that component so it acts as a localized error boundary.",
          "Vue permanently disables template reactivity inside that component.",
          "Vue unregisters all `onUnmounted` hooks on descendant components.",
        ],
        answer: 1,
        explanationAr:
          "إرجاع `false` من `onErrorCaptured()` يُبلِغ Vue بأن الخطأ قد احتُوي بنجاح في هذا الحد، فيتوقف تصعيده إلى الأعلى.",
        explanationEn:
          "Returning `false` from `onErrorCaptured()` signals to Vue that the error has been handled, preventing further upward propagation.",
      },
    ],
  },
  {
    slug: "vue-composables-provide-inject",
    titleAr: "الدوال التفاعلية `Composables` وحقن التبعية `provide/inject`",
    titleEn: "Reusable composables and `provide`/`inject`",
    summaryAr:
      "هندسة إعادة استخدام المنطق التفاعلي وتقاسم الحالة في Vue 3.5: تصميم دوال `use*` القابلة لإعادة الاستخدام مع الحفاظ على التفاعلية عند التفكيك، قبول المدخلات المرنة (قيم عادية و`ref` و`getters`) باستخدام `MaybeRefOrGetter<T>` و`toValue()`، حل مشكلة تمرير الخصائص العميق (`Prop Drilling`) بحقن التبعية المطبّع عبر `InjectionKey<T>`، حماية الثوابت الأمنية والمعمارية بتغليف الحالة بـ`readonly()` مع دوال تعديل صريحة، ومقارنة `Composables` بنمط `Mixins` القديم.",
    summaryEn:
      "Architecting reusable stateful logic and scoped dependency sharing in Vue 3.5: designing `use*` composables that remain reactive when destructured, accepting plain values, refs, or getters seamlessly with `MaybeRefOrGetter<T>` and `toValue()`, eliminating prop drilling via typed `provide`/`inject` and `InjectionKey<T>`, protecting invariants with `readonly()` state plus explicit mutators, and comparing composables against legacy mixins.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/reusability/composables.html",
    prerequisitesAr: [
      "فهم التفاعلية (`ref`, `computed`, `watch`, `watchEffect`) وخطافات دورة الحياة (`onMounted`, `onUnmounted`).",
      "إتقان أساسيات TypeScript بما في ذلك الأنواع العامة (`generics`) والرموز الفريدة (`Symbol`).",
    ],
    prerequisitesEn: [
      "Solid understanding of Vue reactivity (`ref`, `computed`, `watch`, `watchEffect`) and lifecycle hooks (`onMounted`, `onUnmounted`).",
      "Comfort with TypeScript generics and unique `Symbol` keys.",
    ],
    objectivesAr: [
      "تصميم دوال `use*` التفاعلية (`Composables`) التي تغلّف الحالة والآثار الجانبية وتنظيفها وتُعيد كائنًا عاديًا من مراجع `ref` قابلًا للتفكيك.",
      "استخدام **`MaybeRefOrGetter<T>`** و**`toValue()`** لبناء Composables مرنة تقبل قيمة ثابتة أو `ref` أو دالة قراءة `() => props.id`.",
      "تطبيق حقن التبعية المطبّع (`provide` / `inject`) باستخدام **`InjectionKey<T>`** المبني على `Symbol` لتجاوز تمرير الخصائص عبر عدة مستويات (`Prop Drilling`).",
      "تأمين الحالة المشتركة (مثل جلسة المستخدم والصلاحيات) بتعريض **`readonly()`** إلى جانب دوال تعديل محكومة تفرض قواعد النطاق.",
      "شرح العيوب البنيوية لـ`Mixins` القديمة في Vue 2 وكيف عالجتها `Composables` بالكامل في Vue 3.",
    ],
    objectivesEn: [
      "Design `use*` composables that encapsulate reactive state and lifecycle cleanup while returning plain objects of refs for safe destructuring.",
      "Accept static values, refs, or getter functions seamlessly using **`MaybeRefOrGetter<T>`** and **`toValue()`**.",
      "Implement strongly typed `provide`/`inject` using `Symbol`-backed **`InjectionKey<T>`** to eliminate prop drilling across deep subtrees.",
      "Protect shared state invariants (such as auth/session context) by exposing **`readonly()`** state paired with explicit mutation functions.",
      "Articulate the structural flaws of legacy Vue 2 mixins and how Vue 3 composables solve each one.",
    ],
    explanationAr: [
      "في التطبيقات الحقيقية تتكرر أنماط منطقية ذات حالة عبر عشرات المكوّنات: تتبّع حجم النافذة، إدارة الترقيم والفرز، جلب البيانات مع الإلغاء، أو إدارة حالة النسخ إلى الحافظة. في Vue 3، الآلية المعيارية لاستخلاص هذا المنطق وإعادة استخدامه هي **الدوال التفاعلية (`Composables`)**: دوال JavaScript/TypeScript عادية تبدأ اصطلاحًا بالسابقة **`use`** وتستفيد من Composition API (`ref` و`computed` و`watchEffect` و`onMounted` و`onUnmounted`) لتغليف الحالة وتنظيفها في وحدة مستقلة قابلة للاختبار.",
      "لكي يكون الـComposable مرنًا حقًا — خاصةً مع التفكيك التفاعلي للخصائص في Vue 3.5 — يجب ألا يفترض أن المستدعي سيمرّر له `Ref` فقط. توفّر Vue النوع **`MaybeRefOrGetter<T>`** والدالة **`toValue()`** (المستقرة منذ Vue 3.3 ومعتمدة كمعيار في 3.5) لتوحيد التعامل مع القيم العادية والمراجع التفاعلية ودوال القراءة (`() => props.id`) داخل سطر واحد نظيف.",
      "وعندما تحتاج إلى مشاركة خدمة أو سياق (مثل حالة المصادقة، أو السمة `Theme`، أو إعدادات التنبيهات) مع مكوّنات حفيدة عميقة دون تمريرها عبر كل مكوّن وسيط (**Prop Drilling**)، توفّر Vue آلية **`provide()` و`inject()`**. ولجعل هذا الحقن آمنًا وقت الترجمة ووقت التشغيل، نعرّف مفاتيح فريدة مطبّعة عبر **`InjectionKey<T>`** ونغلّف الحالة الممرّرة بـ**`readonly()`** مع تعريض دوال تعديل محدّدة فقط في المكوّن المزوّد، حتى تظل جميع التعديلات مركزة وقابلة للتدقيق.",
      "تُظهر هذه البنية القفزة المعمارية الهائلة مقارنةً بـ**`Mixins`** القديمة في Vue 2؛ حيث كانت الـMixins تدمج خصائصها ضمنيًا في الكائن نفسه دون مصدر واضح، وتُحدث تصادمات أسماء صامتة، ولا تدعم تمرير معاملات تفاعلية أو استنتاج أنواع TypeScript بدقة.",
    ],
    explanationEn: [
      "Real applications repeatedly share stateful behaviors across many components: tracking viewport breakpoints, managing pagination, fetching data with cancellation, or synchronizing clipboard status. In Vue 3, the canonical reuse pattern is the **Composable**—a plain TypeScript function prefixed with **`use`** that leverages Composition API primitives (`ref`, `computed`, `watchEffect`, `onMounted`, `onUnmounted`) to encapsulate stateful logic and teardown in an independently testable unit.",
      "To feel effortless—especially alongside Vue 3.5's Reactive Props Destructure—a composable should not force callers to pass only a `Ref`. Vue provides the **`MaybeRefOrGetter<T>`** type and **`toValue()`** helper so one composable handles plain values, refs, and getter functions (`() => props.id`) uniformly.",
      "When a subtree needs shared context (such as authentication state, theme settings, or toast notifications) without threading props through every intermediate layer (**prop drilling**), Vue provides **`provide()` and `inject()`**. Pairing `Symbol`-based **`InjectionKey<T>`** tokens with **`readonly()`** state and explicit provider-owned mutation functions delivers both compile-time type safety and strict runtime invariants.",
      "Together, composables and typed dependency injection decisively replace Vue 2's legacy **mixins**, which suffered from opaque property origins, silent namespace collisions, poor TypeScript inference, and lack of parameterized inputs.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم الدوال التفاعلية القابلة لإعادة الاستخدام (`use*` Composables)",
          en: "Designing clean, reusable `use*` composables",
        },
        paragraphs: {
          ar: [
            "يتبع تصميم الـComposable الجيد أربع قواعد عملية: أولًا، ابدأ اسمه بـ**`use`** (مثل `useMediaQuery` أو `usePagination`) ليُعرف فورًا أنه يحتوي حالة تفاعلية أو خطافات دورة حياة. ثانيًا، أنشئ حالة مستقلة لكل استدعاء داخل جسم الدالة حتى لا تتشارك نسختان من مكوّنين الحالة بالخطأ ما لم تكن تقصد حالة عامة صريحة. ثالثًا، أرجع **كائنًا عاديًا يحتوي على `ref`s** (وليس كائن `reactive()`) حتى يتمكن المستهلك من تفكيكه `const { isCompact, width } = useViewport()` دون فقدان التفاعلية.",
            "رابعًا، استدعِ الـComposables التي تسجّل خطافات مثل `onMounted` أو `onUnmounted` **بشكل متزامن في المستوى الأعلى لـ`<script setup>`**؛ لأن Vue يربط تلك الخطافات تلقائيًا بنسخة المكوّن الذي استدعى الـComposable، فيُنظّف المستمع تلقائيًا عند تفكيك المكوّن المستهلك دون أي جهد إضافي منه.",
          ],
          en: [
            "Well-designed composables follow four conventions: prefix names with **`use`** (`useMediaQuery`, `usePagination`) to signal reactive state or lifecycle usage; allocate fresh state per call unless intentional shared singleton state is desired; and return a **plain object of `ref`s** (rather than a `reactive()` proxy) so consumers can destructure `{ isCompact, width } = useViewport()` without losing reactivity.",
            "Fourth, call composables that register lifecycle hooks (`onMounted`, `onUnmounted`) **synchronously at the top level of `<script setup>`**. Vue automatically attaches those hooks to the calling component's instance, ensuring automatic teardown whenever that consumer unmounts.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// composables/useViewport.ts
import { computed, onMounted, onUnmounted, readonly, ref } from "vue";

export function useViewport(compactBreakpoint = 768) {
  const width = ref(typeof window !== "undefined" ? window.innerWidth : 1024);

  function syncWidth() {
    width.value = window.innerWidth;
  }

  onMounted(() => {
    syncWidth();
    window.addEventListener("resize", syncWidth);
  });

  onUnmounted(() => {
    window.removeEventListener("resize", syncWidth);
  });

  const isCompact = computed(() => width.value < compactBreakpoint);

  // Return a plain object of refs so callers can safely destructure
  return {
    width: readonly(width),
    isCompact,
  };
}`,
          explanation: {
            ar: "تُدير `useViewport` مستمع `resize` وتنظّفه تلقائيًا عند تفكيك المكوّن المستدعي، وتُعيد كائنًا عاديًا من مراجع للقراءة فقط (`readonly(width)` و`isCompact`) يمكن تفكيكه بأمان.",
            en: "`useViewport` manages and cleans up the `resize` listener tied to the caller's lifecycle, returning a plain object of read-only refs safe for destructuring.",
          },
          expectedOutput: `// Inside any component <script setup lang="ts">:
const { width, isCompact } = useViewport(900);
// width.value -> 1280, isCompact.value -> false (updates reactively on resize)`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لماذا نُعيد كائنًا عاديًا من `ref`s بدل `reactive()`؟",
            en: "Why return a plain object of refs instead of `reactive()`?",
          },
          body: {
            ar: "تفكيك كائن `reactive()` (`const { width } = reactive({ width: 0 })`) يكسر التتبع التفاعلي ويعطي رقمًا ثابتًا، بينما تفكيك كائن عادي يحتوي على `ref`s يحتفظ بكل `Ref` كاملًا وتفاعليًا.",
            en: "Destructuring a `reactive()` object extracts plain primitive values and breaks reactivity, whereas destructuring a plain object of `ref`s keeps every reactive `Ref` intact.",
          },
        },
      },
      {
        title: {
          ar: "قبول مدخلات مرنة عبر `MaybeRefOrGetter<T>` و`toValue()`",
          en: "Accepting flexible reactive inputs with `MaybeRefOrGetter<T>` and `toValue()`",
        },
        paragraphs: {
          ar: [
            "تخيّل أنك تكتب Composable باسم `useFetchJson(url)` لجلب بيانات من الخادم. قد يمرّر أحد المكوّنات سلسلة ثابتة `'/api/courses'`، وقد يمرّر آخر مرجعًا تفاعليًا `endpointRef`، وقد يمرّر ثالث دالة قراءة `() => \`/api/courses/\${courseId}\`` (وهي الصيغة القياسية مع تفكيك الخصائص في Vue 3.5). إذا اقتصرت الدالة على `unref()` فلن تتعرّف على دوال القراءة (`getters`)!",
            "لهذا قدّمت Vue الدالة **`toValue()`** مع النوع **`MaybeRefOrGetter<T>`**. تُعيد `toValue(source)` القيمة مباشرةً إن كانت عادية، وتفكّ `.value` إن كانت `Ref` أو `ComputedRef`، وتستدعي الدالة إن كانت `getter`. وعند استدعاء `toValue(url)` داخل **`watchEffect()`** تُسجَّل جميع التبعيات التفاعلية تلقائيًا ويعاد الجلب فور تغيّرها مع إلغاء الطلب السابق بـ`onWatcherCleanup()`.",
          ],
          en: [
            "Suppose you author a `useFetchJson(url)` composable. One caller might pass a static string `'/api/courses'`, another a `ref`, and a third a getter `() => \`/api/courses/\${courseId}\`` (standard with Vue 3.5 destructured props). Unlike `unref()`, which ignores functions, **`toValue()`** paired with **`MaybeRefOrGetter<T>`** normalizes all three input shapes cleanly.",
            "Calling `toValue(url)` inside **`watchEffect()`** automatically tracks every reactive dependency read by the ref or getter, re-running the fetch whenever it changes and cancelling previous in-flight requests via `onWatcherCleanup()`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// composables/useFetchJson.ts
import {
  onWatcherCleanup,
  readonly,
  ref,
  toValue,
  watchEffect,
  type MaybeRefOrGetter,
} from "vue";

export function useFetchJson<T>(url: MaybeRefOrGetter<string>) {
  const data = ref<T | null>(null);
  const error = ref<string | null>(null);
  const isLoading = ref(false);

  watchEffect(async () => {
    // Normalizes plain strings, Ref<string>, ComputedRef<string>, and () => string
    const resolvedUrl = toValue(url);
    const controller = new AbortController();
    onWatcherCleanup(() => controller.abort());

    isLoading.value = true;
    error.value = null;

    try {
      const response = await fetch(resolvedUrl, { signal: controller.signal });
      if (!response.ok) {
        throw new Error(\`Request failed with status \${response.status}\`);
      }
      data.value = (await response.json()) as T;
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") {
        return;
      }
      error.value = err instanceof Error ? err.message : "Unknown network error";
    } finally {
      isLoading.value = false;
    }
  });

  return {
    data: readonly(data),
    error: readonly(error),
    isLoading: readonly(isLoading),
  };
}`,
          explanation: {
            ar: "`toValue(url)` داخل `watchEffect()` يجعل `useFetchJson` تعمل بالسلاسة نفسها مع رابط ثابت أو `ref` أو دالة قراءة `() => ...`، مع إلغاء الطلبات السابقة تلقائيًا.",
            en: "Calling `toValue(url)` inside `watchEffect()` lets `useFetchJson` accept a static URL, a `ref`, or a getter `() => ...` while automatically aborting stale requests.",
          },
          expectedOutput: `// All three call sites work identically:
useFetchJson<Course[]>("/api/courses");
useFetchJson<Course[]>(endpointRef);
useFetchJson<Course>(() => \`/api/courses/\${courseId}\`);`,
        },
        table: {
          title: {
            ar: "مقارنة `unref()` مع `toValue()` في Vue 3.5",
            en: "Comparing `unref()` vs `toValue()` in Vue 3.5",
          },
          headers: {
            ar: ["نوع المدخل", "ناتج `unref(input)`", "ناتج `toValue(input)`"],
            en: ["Input shape", "`unref(input)` result", "`toValue(input)` result"],
          },
          rows: [
            {
              cellsAr: ["قيمة عادية (`'vue'`)", "`'vue'`", "`'vue'`"],
              cellsEn: ["Plain value (`'vue'`)", "`'vue'`", "`'vue'`"],
            },
            {
              cellsAr: ["مرجع `ref('vue')` أو `computed()`", "`'vue'`", "`'vue'`"],
              cellsEn: ["`ref('vue')` or `computed()`", "`'vue'`", "`'vue'`"],
            },
            {
              cellsAr: ["دالة قراءة `() => props.slug`", "يُعيد الدالة نفسها (لا ينفّذها)", "ينفّذ الدالة ويُعيد قيمة `props.slug` ويتتبّعها"],
              cellsEn: ["Getter `() => props.slug`", "Returns the function untouched", "Invokes the getter, returning and tracking `props.slug`"],
            },
          ],
        },
      },
      {
        title: {
          ar: "حقن التبعية المطبّع عبر `provide`/`inject` و`InjectionKey<T>`",
          en: "Typed dependency injection with `provide`, `inject`, and `InjectionKey<T>`",
        },
        paragraphs: {
          ar: [
            "عندما يحتاج مكوّن عميق إلى بيانات يملكها مكوّن سلف بعيد (مثل `AppShell` -> `WorkspaceLayout` -> `LessonSidebar` -> `BookmarkButton`)، يصبح تمرير الخصائص عبر المكوّنات الوسطى (**Prop Drilling**) عبئًا صعب الصيانة. تحلّ Vue ذلك عبر **`provide(key, value)`** في السلف و**`inject(key)`** في أي مكوّن حفيد داخل الشجرة الفرعية نفسها.",
            "في TypeScript، تجنّب المفاتيح النصية العادية (`provide('auth', ...)`) لأنها عرضة لتصادم الأسماء وتفتقر إلى فحص الأنواع التلقائي. بدلًا من ذلك، أنشئ مفتاحًا مطبّعًا عبر **`InjectionKey<T>`** مبنيًا على `Symbol()` في ملف مستقل، وغلّف الحالة بـ**`readonly()`**، وصدّر دالتَين مرافقتَين: `provideAuth()` للمزوّد و`useAuth()` للمستهلك بحيث يرمي `useAuth()` خطأً واضحًا إذا استُدعي خارج شجرة المزوّد.",
          ],
          en: [
            "When a deeply nested component needs data owned by a distant ancestor (`AppShell` -> `WorkspaceLayout` -> `LessonSidebar` -> `BookmarkButton`), threading props through every intermediate layer (**prop drilling**) couples unrelated components. Vue solves this with **`provide(key, value)`** in an ancestor and **`inject(key)`** in any descendant within that subtree.",
            "In TypeScript, avoid plain string keys (`provide('auth', ...)`) which risk collisions and lose type checking. Instead, define a `Symbol`-backed **`InjectionKey<T>`** in a dedicated module, wrap shared state in **`readonly()`**, and export companion `provideAuth()` and `useAuth()` helpers so missing providers fail loudly with a clear developer message.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// context/auth-context.ts
import {
  computed,
  inject,
  provide,
  readonly,
  ref,
  type ComputedRef,
  type DeepReadonly,
  type InjectionKey,
  type Ref,
} from "vue";

export interface AuthUser {
  id: string;
  name: string;
  role: "student" | "instructor";
}

export interface AuthContext {
  user: DeepReadonly<Ref<AuthUser | null>>;
  isAuthenticated: ComputedRef<boolean>;
  signIn: (user: AuthUser) => void;
  signOut: () => void;
}

// Unique typed key prevents name collisions and infers AuthContext automatically
export const AuthKey: InjectionKey<AuthContext> = Symbol("sanad-auth-context");

export function provideAuth(): AuthContext {
  const user = ref<AuthUser | null>(null);
  const isAuthenticated = computed(() => user.value !== null);

  function signIn(nextUser: AuthUser) {
    user.value = { ...nextUser };
  }

  function signOut() {
    user.value = null;
  }

  const context: AuthContext = {
    // Protect invariants: descendants can read user, never mutate it directly
    user: readonly(user),
    isAuthenticated,
    signIn,
    signOut,
  };

  provide(AuthKey, context);
  return context;
}

export function useAuth(): AuthContext {
  const context = inject(AuthKey);
  if (!context) {
    throw new Error("useAuth() must be called inside a component tree with provideAuth().");
  }
  return context;
}`,
          explanation: {
            ar: "نجمع بين `InjectionKey<AuthContext>` و`readonly(user)` ودوال التعديل الصريحة (`signIn`/`signOut`) مع دالة `useAuth()` التي تضمن وجود المزوّد وتلغي الحاجة لفحص `undefined` في كل مكوّن مستهلك.",
            en: "Combining `InjectionKey<AuthContext>`, `readonly(user)`, explicit mutators (`signIn`/`signOut`), and a throwing `useAuth()` helper yields strict type safety and centralized state ownership.",
          },
          expectedOutput: `// In ancestor AppShell.vue:
provideAuth();

// In any deep descendant UserMenu.vue:
const { user, isAuthenticated, signOut } = useAuth();
// user.value.role = "instructor" -> TypeScript compile error & Vue runtime warning!`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "حماية حالة الجلسة والمصادقة بـ`readonly()` وحدود الثقة",
            en: "Protecting provided auth/session state with `readonly()` and trust boundaries",
          },
          body: {
            ar: "تغليف حالة المصادقة والصلاحيات بـ`readonly()` يمنع أي مكوّن فرعي أو إضافة خارجية من تعديل `user.value.role` أو تجاوز مسار تسجيل الخروج وتنظيف الجلسة. وتذكّر دائمًا أن حالة المصادقة في الواجهة مخصّصة لتجربة العرض فقط — يجب فرض التحقق من الهوية والصلاحيات على الخادم لكل طلب API دون استثناء.",
            en: "Wrapping provided auth/session state in `readonly()` stops descendant components from mutating `user.value.role` directly or bypassing sign-out cleanup invariants. Equally important: frontend auth context is strictly for UI presentation—every privileged operation must be authenticated and authorized on the backend.",
          },
        },
      },
      {
        title: {
          ar: "الدوال التفاعلية `Composables` مقارنةً بنمط `Mixins` القديم",
          en: "Composables vs legacy Mixins: why Vue 3 moved on",
        },
        paragraphs: {
          ar: [
            "في Vue 2 كانت **`Mixins`** هي الأداة الأساسية لمشاركة المنطق بين المكوّنات، عبر دمج كائنات خيارات (`data`, `methods`, `mounted`) داخل المكوّن المستضيف. ومع توسّع المشاريع ظهرت ثلاث مشكلات جذرية في الـMixins: أولًا **غموض مصدر الخصائص**؛ فعندما يستعمل مكوّن أربعة Mixins وتظهر عبارة `this.isLoading` في القالب لا يمكنك معرفة أي Mixin عرّفها دون تفتيشها كلها. ثانيًا **تصادم الأسماء الصامت**؛ فإذا عرّف اثنان منهما دالة `reset()` يطغى أحدهما على الآخر دون إنذار. ثالثًا **الاقتران الضمني وضعف TypeScript**؛ إذ كان أحد الـMixins يفترض وجود خاصية في Mixin آخر دون عقد صريح ولا يمكن تمرير معاملات تهيئة إليه.",
            "تحلّ **`Composables`** جميع هذه المشكلات جذريًا: كل قيمة تُستدعى صراحةً (`const { data, isLoading } = useFetchJson(...)`) فيعرف القارئ والمصرّف مصدرها فورًا؛ وإذا استُدعي اثنان من الـComposables يشتركان في اسم `isLoading` يكفي إعادة التسمية عند التفكيك (`isLoading: isCoursesLoading`)؛ كما تدعم تمرير معاملات تفاعلية واستنتاج أنواع TypeScript الكامل.",
          ],
          en: [
            "In Vue 2, **Mixins** shared logic by merging option objects (`data`, `methods`, `mounted`) into host components. At scale, mixins created three major maintenance hazards: **unclear property origins** (reading `this.isLoading` in a component with four mixins gave no clue where it came from), **silent namespace collisions** (overlapping names overwrote each other), and **implicit cross-mixin coupling** with poor TypeScript support and no clean way to pass reactive parameters.",
            "**Composables** eliminate every one of these flaws: every binding has an explicit origin (`const { data, isLoading } = useFetchJson(...)`), naming collisions are trivially resolved via destructuring aliases (`isLoading: isCoursesLoading`), reactive inputs pass cleanly via `MaybeRefOrGetter<T>`, and TypeScript infers exact types end to end.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- CourseDashboard.vue -->
<script setup lang="ts">
import { useAuth } from "@/context/auth-context";
import { useFetchJson } from "@/composables/useFetchJson";
import { useViewport } from "@/composables/useViewport";

interface Enrollment {
  id: string;
  courseTitle: string;
}

// Explicit provenance + effortless aliasing when two composables share names
const { user, isAuthenticated, signOut } = useAuth();
const { isCompact } = useViewport(768);
const {
  data: enrollments,
  isLoading: isEnrollmentsLoading,
  error: enrollmentsError,
} = useFetchJson<Enrollment[]>(() =>
  user.value ? \`/api/users/\${encodeURIComponent(user.value.id)}/enrollments\` : "/api/public/preview",
);
</script>

<template>
  <section :class="{ compact: isCompact }">
    <header v-if="isAuthenticated && user">
      <h2>مرحبًا {{ user.name }}</h2>
      <button type="button" @click="signOut">تسجيل الخروج</button>
    </header>
    <p v-if="isEnrollmentsLoading">جارٍ تحميل مقرراتك...</p>
    <p v-else-if="enrollmentsError" role="alert">{{ enrollmentsError }}</p>
    <ul v-else>
      <li v-for="item in enrollments ?? []" :key="item.id">
        {{ item.courseTitle }}
      </li>
    </ul>
  </section>
</template>`,
          explanation: {
            ar: "كل خاصية في المكوّن لها مصدر صريح واضح (`useAuth` و`useViewport` و`useFetchJson`) مع إعادة تسمية فورية عند التفكيك (`isLoading: isEnrollmentsLoading`) ودعم كامل لـTypeScript.",
            en: "Every reactive value has clear provenance (`useAuth`, `useViewport`, `useFetchJson`), effortless destructuring aliasing (`isLoading: isEnrollmentsLoading`), and complete TypeScript inference.",
          },
          expectedOutput: `// Clear, collision-free composition:
// user -> from useAuth()
// isCompact -> from useViewport(768)
// enrollments / isEnrollmentsLoading -> from useFetchJson(...)`,
        },
        table: {
          title: {
            ar: "مقارنة معمارية: `Composables` في Vue 3 مقابل `Mixins` القديمة",
            en: "Architectural comparison: Vue 3 Composables vs legacy Mixins",
          },
          headers: {
            ar: ["المعيار", "Legacy Mixins (Vue 2)", "Composables (Vue 3.5)"],
            en: ["Criterion", "Legacy Mixins (Vue 2)", "Composables (Vue 3.5)"],
          },
          rows: [
            {
              cellsAr: [
                "وضوح مصدر الخصائص",
                "غامض (دمج ضمني على `this`)",
                "صريح تمامًا عبر التفكيك من استدعاء `use*()`",
              ],
              cellsEn: [
                "Property provenance",
                "Opaque (implicitly merged onto `this`)",
                "Explicit via destructuring from `use*()` calls",
              ],
            },
            {
              cellsAr: [
                "تعارض الأسماء",
                "تصادم صامت يطغى فيه اسم على آخر",
                "تُحلّ فورًا بإعادة التسمية أثناء التفكيك",
              ],
              cellsEn: [
                "Name collisions",
                "Silent overwrites between mixins",
                "Trivially resolved with destructuring aliases",
              ],
            },
            {
              cellsAr: [
                "تمرير معاملات تفاعلية",
                "غير مدعوم طبيعيًا (يتطلب دوال مصنع معقدة)",
                "مباشر ومرن عبر `MaybeRefOrGetter<T>` و`toValue()`",
              ],
              cellsEn: [
                "Reactive parameters",
                "Not natively supported (requires awkward factories)",
                "First-class via `MaybeRefOrGetter<T>` and `toValue()`",
              ],
            },
            {
              cellsAr: [
                "دعم TypeScript",
                "ضعيف ويتطلب كتابة أنواع يدوية معقدة",
                "استنتاج أنواع كامل ودقيق دون جهد إضافي",
              ],
              cellsEn: [
                "TypeScript inference",
                "Weak; requires verbose manual type augmentation",
                "Full automatic type inference out of the box",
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
          ar: "تفكيك كائن `reactive()` مُعاد من Composable أو استدعاء Composable بعد `await`",
          en: "Destructuring a returned `reactive()` object or calling a composable after `await`",
        },
        body: {
          ar: "إذا أعاد الـComposable كائن `reactive({ count: 0 })` وقام المستهلك بكتابة `const { count } = useCounter()` يفقد `count` تفاعليته فورًا (أرجع كائنًا عاديًا من `ref`s أو استخدم `toRefs()`). وكذلك لا تستدعِ Composable يستخدم `onMounted` أو `inject()` بعد `await` أو داخل معالج نقر، لأنه يحتاج سياق `setup()` المتزامن.",
          en: "Returning `reactive({ count: 0 })` and letting callers destructure `{ count }` strips reactivity—return a plain object of refs instead. Also never call a composable that relies on `onMounted` or `inject()` after an `await` or inside a click handler, as it requires synchronous `setup()` context.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "توفير `ref` قابل للتعديل مباشرةً عبر مفتاح نصي في `provide()`",
          en: "Providing a raw mutable `ref` under a plain string key in `provide()`",
        },
        body: {
          ar: "كتابة `provide('session', sessionRef)` تسمح لأي مكوّن حفيد بكتابة `session.value = ...` عشوائيًا فتتبعثر أماكن تعديل الحالة ويصعب تدقيقها، كما تفتقد أمان الأنواع. استخدم دائمًا `InjectionKey<T>` و`readonly()` مع دوال تعديل صريحة في المزوّد.",
          en: "Calling `provide('session', sessionRef)` lets any descendant overwrite `session.value` arbitrarily and offers no compile-time type safety. Always pair `InjectionKey<T>` with `readonly()` state and provider-owned mutators.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء `useDebouncedValue<T>` باستخدام `MaybeRefOrGetter` و`toValue` و`onWatcherCleanup`",
          en: "Exercise 1: Build `useDebouncedValue<T>` with `MaybeRefOrGetter`, `toValue`, and `onWatcherCleanup`",
        },
        prompt: {
          ar: "اكتب Composable باسم `useDebouncedValue<T>(source: MaybeRefOrGetter<T>, delayMs = 300)` يراقب `source` ويُعيد مرجعًا للقراءة فقط (`readonly`) يتحدّث بقيمة `source` فقط بعد توقف التغييرات لمدة `delayMs` مللي ثانية، مع إلغاء المؤقّت السابق عند كل تغيير جديد أو عند تفكيك المكوّن.",
          en: "Write a generic `useDebouncedValue<T>(source: MaybeRefOrGetter<T>, delayMs = 300)` composable that returns a `readonly` ref updating only after `source` stops changing for `delayMs` milliseconds, clearing pending timers on re-runs and unmount.",
        },
        requirements: {
          ar: [
            "اقبل أي `MaybeRefOrGetter<T>` باستخدام `toValue(source)`.",
            "استخدم `onWatcherCleanup()` لإلغاء `setTimeout` دون تسرب.",
            "أرجع `readonly(debounced)` حتى لا يعدّل المستهلك القيمة المشتقّة مباشرةً.",
          ],
          en: [
            "Accept any `MaybeRefOrGetter<T>` via `toValue(source)`.",
            "Use `onWatcherCleanup()` to clear pending timers without leaks.",
            "Return `readonly(debounced)` so consumers cannot mutate the debounced output directly.",
          ],
        },
        hint: {
          ar: "هيّئ `debounced = ref(toValue(source)) as Ref<T>` وراقب `() => toValue(source)` داخل `watch()`.",
          en: "Initialize `debounced = ref(toValue(source)) as Ref<T>` and watch `() => toValue(source)`.",
        },
        solution: {
          language: "typescript",
          code: `import {
  onWatcherCleanup,
  readonly,
  ref,
  toValue,
  watch,
  type MaybeRefOrGetter,
  type Ref,
} from "vue";

export function useDebouncedValue<T>(
  source: MaybeRefOrGetter<T>,
  delayMs = 300,
) {
  const debounced = ref(toValue(source)) as Ref<T>;

  watch(
    () => toValue(source),
    (nextValue) => {
      const timer = setTimeout(() => {
        debounced.value = nextValue;
      }, delayMs);

      onWatcherCleanup(() => clearTimeout(timer));
    },
  );

  return readonly(debounced);
}`,
          explanation: {
            ar: "باستخدام `() => toValue(source)` يعمل الـComposable بسلاسة مع `ref` أو خاصية مفكّكة أو قيمة عادية، ويضمن `onWatcherCleanup` عدم بقاء أي مؤقّت معلّق.",
            en: "Watching `() => toValue(source)` supports refs, destructured prop getters, and plain values alike, while `onWatcherCleanup` guarantees zero dangling timers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مزوّد سمة مطبّع (`ThemeProvider`) بـ`InjectionKey<T>` و`readonly()`",
          en: "Exercise 2: Typed ThemeProvider using `InjectionKey<T>` and `readonly()`",
        },
        prompt: {
          ar: "أنشئ وحدة TypeScript باسم `theme-context.ts` تعرّف `ThemeMode = 'light' | 'dark'` ومفتاح الحقن `ThemeKey: InjectionKey<ThemeContext>`، ودالة `provideTheme(initialMode = 'light')` التي توفّر `readonly(mode)` ودالتَي `setMode` و`toggleMode`، ودالة `useTheme()` التي تحقن السياق وترمي خطأً واضحًا عند غياب المزوّد.",
          en: "Create a `theme-context.ts` module defining `ThemeMode = 'light' | 'dark'`, `ThemeKey: InjectionKey<ThemeContext>`, `provideTheme(initialMode = 'light')` exposing `readonly(mode)`, `setMode`, and `toggleMode`, plus a `useTheme()` consumer helper that throws if called outside a provider.",
        },
        requirements: {
          ar: [
            "عرّف `ThemeKey` باستخدام `Symbol()` و`InjectionKey<ThemeContext>`.",
            "امنع التعديل المباشر على `mode` بتغليفه بـ`readonly()`.",
            "أضف خاصية محسوبة `isDark` ضمن السياق المحقون.",
          ],
          en: [
            "Define `ThemeKey` with `Symbol()` and `InjectionKey<ThemeContext>`.",
            "Prevent direct mutation of `mode` by wrapping it in `readonly()`.",
            "Include a derived `isDark` computed ref in the provided context.",
          ],
        },
        hint: {
          ar: "استخدم `DeepReadonly<Ref<ThemeMode>>` (أو `Readonly<Ref<ThemeMode>>`) في الواجهة ليتطابق النوع تمامًا مع ناتج `readonly(mode)`.",
          en: "Use `Readonly<Ref<ThemeMode>>` in `ThemeContext` so it matches the exact return type of `readonly(mode)`.",
        },
        solution: {
          language: "typescript",
          code: `import {
  computed,
  inject,
  provide,
  readonly,
  ref,
  type ComputedRef,
  type InjectionKey,
  type Ref,
} from "vue";

export type ThemeMode = "light" | "dark";

export interface ThemeContext {
  mode: Readonly<Ref<ThemeMode>>;
  isDark: ComputedRef<boolean>;
  setMode: (next: ThemeMode) => void;
  toggleMode: () => void;
}

export const ThemeKey: InjectionKey<ThemeContext> = Symbol("sanad-theme");

export function provideTheme(initialMode: ThemeMode = "light"): ThemeContext {
  const mode = ref<ThemeMode>(initialMode);
  const isDark = computed(() => mode.value === "dark");

  function setMode(next: ThemeMode) {
    mode.value = next;
  }

  function toggleMode() {
    mode.value = mode.value === "dark" ? "light" : "dark";
  }

  const context: ThemeContext = {
    mode: readonly(mode),
    isDark,
    setMode,
    toggleMode,
  };

  provide(ThemeKey, context);
  return context;
}

export function useTheme(): ThemeContext {
  const context = inject(ThemeKey);
  if (!context) {
    throw new Error("useTheme() requires an ancestor calling provideTheme().");
  }
  return context;
}`,
          explanation: {
            ar: "يحمي هذا التصميم ثوابت السمة بتغليف `mode` في `readonly()`، ويحصر كل تعديل داخل `setMode` و`toggleMode` مع أمان أنواع كامل عبر `InjectionKey<ThemeContext>`.",
            en: "This design protects theme invariants with `readonly(mode)`, centralizes updates in `setMode` and `toggleMode`, and enforces full type safety via `InjectionKey<ThemeContext>`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ابنِ الـComposables بأسماء `use*` وأعد منها كائنًا عاديًا من `ref`s ليتمكن المستهلك من التفكيك مع بقاء التفاعلية.",
      "استخدم `MaybeRefOrGetter<T>` مع `toValue()` لقبول القيم الثابتة و`ref` ودوال القراءة `() => ...` بمرونة كاملة.",
      "استعمل `provide` و`inject` مع `InjectionKey<T>` المبني على `Symbol` لحل `Prop Drilling` بأمان أنواع تام.",
      "غلّف الحالة المشتركة (خصوصًا المصادقة والجلسة) بـ`readonly()` وعرّض دوال تعديل صريحة في المزوّد لحماية الثوابت.",
      "تتفوّق `Composables` على `Mixins` القديمة بوضوح المصدر، وانعدام تصادم الأسماء، ودعم المعاملات التفاعلية وTypeScript.",
    ],
    takeawaysEn: [
      "Name composables `use*` and return plain objects of refs so consumers can destructure without losing reactivity.",
      "Accept `MaybeRefOrGetter<T>` and unwrap with `toValue()` to support plain values, refs, and getters uniformly.",
      "Use `provide`/`inject` with `Symbol`-backed `InjectionKey<T>` to eliminate prop drilling with full type safety.",
      "Wrap provided shared state (especially auth/session state) in `readonly()` and expose explicit mutation functions on the provider.",
      "Composables supersede legacy mixins with explicit provenance, aliasable destructuring, parameterized inputs, and strong TypeScript inference.",
    ],
    glossary: [
      {
        term: "Composable",
        definition: {
          ar: "دالة تبدأ بـ`use` تستفيد من Composition API لتغليف وإعادة استخدام منطق تفاعلي ذي حالة وتنظيف دورة حياته.",
          en: "A `use*`-prefixed function leveraging the Composition API to encapsulate and reuse stateful logic and lifecycle cleanup.",
        },
      },
      {
        term: "toValue()",
        definition: {
          ar: "دالة مساعدة في Vue 3.3+/3.5 توحّد قراءة القيم العادية و`Ref` ودوال القراءة (`getters`) وتعيد القيمة الفعلية.",
          en: "A Vue 3.3+/3.5 helper that normalizes plain values, refs, and getter functions into their underlying value.",
        },
      },
      {
        term: "MaybeRefOrGetter<T>",
        definition: {
          ar: "نوع TypeScript يقبل قيمة من النوع `T` أو `Ref<T>` أو دالة قراءة `() => T`.",
          en: "A TypeScript utility type accepting `T`, `Ref<T>`, or a getter function `() => T`.",
        },
      },
      {
        term: "InjectionKey<T>",
        definition: {
          ar: "نوع `Symbol` مطبّع يربط بين `provide()` و`inject()` لضمان تطابق نوع القيمة المحقونة وقت الترجمة.",
          en: "A typed `Symbol` interface linking `provide()` and `inject()` for compile-time type safety.",
        },
      },
      {
        term: "readonly()",
        definition: {
          ar: "دالة في Vue تُنشئ وكيلًا تفاعليًا للقراءة فقط حول `ref` أو كائن لمنع التعديل المباشر من المستهلكين.",
          en: "A Vue API returning a read-only reactive proxy around a ref or object to prevent unauthorized direct mutations.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  computed,
  inject,
  onWatcherCleanup,
  provide,
  readonly,
  ref,
  toValue,
  watchEffect,
  type ComputedRef,
  type InjectionKey,
  type MaybeRefOrGetter,
  type Ref,
} from "vue";

export interface SessionContext {
  userName: Readonly<Ref<string | null>>;
  isSignedIn: ComputedRef<boolean>;
  signIn: (name: string) => void;
  signOut: () => void;
}

export const SessionKey: InjectionKey<SessionContext> = Symbol("academy-session");

export function provideSession(): SessionContext {
  const userName = ref<string | null>(null);
  const isSignedIn = computed(() => userName.value !== null);

  const context: SessionContext = {
    userName: readonly(userName),
    isSignedIn,
    signIn(name: string) {
      const clean = name.trim();
      if (clean.length > 0) {
        userName.value = clean;
      }
    },
    signOut() {
      userName.value = null;
    },
  };

  provide(SessionKey, context);
  return context;
}

export function useSession(): SessionContext {
  const ctx = inject(SessionKey);
  if (!ctx) {
    throw new Error("useSession() must be used inside a provideSession() tree.");
  }
  return ctx;
}

export function useGreeting(targetName: MaybeRefOrGetter<string | null>) {
  const greeting = ref("مرحبًا بضيفنا");

  watchEffect(() => {
    const name = toValue(targetName);
    const timer = setTimeout(() => {
      greeting.value = name ? \`مرحبًا \${name}\` : "مرحبًا بضيفنا";
    }, 50);
    onWatcherCleanup(() => clearTimeout(timer));
  });

  return {
    greeting: readonly(greeting),
  };
}`,
    quiz: [
      {
        questionAr:
          "لماذا يُوصى بأن يُعيد الـComposable كائنًا عاديًا يحتوي على `ref`s (`return { x, y }`) بدلًا من إرجاع كائن `reactive({ x, y })`؟",
        questionEn:
          "Why should a composable return a plain object of `ref`s (`return { x, y }`) rather than a `reactive({ x, y })` object?",
        optionsAr: [
          "لأن `reactive()` لا يعمل داخل ملفات `.ts` المنفصلة عن `.vue`.",
          "لأن المستهلك يستطيع تفكيك `{ x, y }` من كائن عادي يحوي `ref`s دون أن يفقد التفاعلية.",
          "لأن `ref()` لا يحتاج إلى `.value` في TypeScript.",
          "لأن `reactive()` يمنع استخدام `computed()` معه.",
        ],
        optionsEn: [
          "Because `reactive()` does not work inside standalone `.ts` files.",
          "Because consumers can destructure `{ x, y }` from a plain object of refs while preserving reactivity.",
          "Because `ref()` never requires `.value` in TypeScript.",
          "Because `reactive()` cannot be combined with `computed()`.",
        ],
        answer: 1,
        explanationAr:
          "تفكيك الخصائص البدائية من كائن `reactive()` يفصلها عن الوكيل التفاعلي، بينما تفكيك كائن عادي يحتوي على `ref`s يُبقي كل خاصية كـ`Ref` تفاعلي كامل.",
        explanationEn:
          "Destructuring primitives from a `reactive()` proxy breaks reactivity, whereas destructuring a plain object of `ref`s keeps each binding as a live reactive `Ref`.",
      },
      {
        questionAr:
          "ما الميزة التي توفّرها `toValue()` ولا توفّرها `unref()` عند كتابة Composable؟",
        questionEn:
          "What input shape does `toValue()` normalize that `unref()` does not?",
        optionsAr: [
          "تفكيك `Promise` غير المتزامن تلقائيًا.",
          "تنفيذ دوال القراءة (`getter functions` مثل `() => props.id`) وإرجاع قيمتها مع تتبّع التبعيات.",
          "تحويل سلاسل JSON النصية إلى كائنات JavaScript.",
          "إنشاء مفتاح `Symbol` تلقائيًا لـ`provide()`.",
        ],
        optionsEn: [
          "Automatically awaiting async `Promise` values.",
          "Invoking getter functions (such as `() => props.id`) to return and track their current value.",
          "Parsing JSON strings into JavaScript objects.",
          "Generating a unique `Symbol` key for `provide()`.",
        ],
        answer: 1,
        explanationAr:
          "تفكّ `unref()` مراجع `Ref` فقط وتُعيد الدوال كما هي، بينما تفكّ `toValue()` كلًا من `Ref` و`ComputedRef` وتستدعي دوال القراءة (`() => T`) لتتناسب تمامًا مع `MaybeRefOrGetter<T>`.",
        explanationEn:
          "`unref()` only unwraps refs and returns functions untouched, whereas `toValue()` unwraps refs and invokes getter functions (`() => T`), matching `MaybeRefOrGetter<T>`.",
      },
      {
        questionAr:
          "ما أفضل ممارسة معمارية وأمنية عند مشاركة حالة المصادقة عبر `provide()` و`inject()` في Vue 3؟",
        questionEn:
          "What is the recommended architectural and security practice when sharing authentication state via `provide()` and `inject()` in Vue 3?",
        optionsAr: [
          "استخدام مفتاح نصي `'auth'` وتمرير `ref` قابل للتعديل ليغيّر أي مكوّن الدور مباشرةً.",
          "تعريف `InjectionKey<AuthContext>` مبني على `Symbol` وتغليف الحالة بـ`readonly()` مع تعريض دوال تعديل صريحة في المزوّد فقط.",
          "تخزين كلمة مرور المستخدم في السياق المحقون لتسهيل إعادة المصادقة.",
          "استدعاء `provide()` داخل معالج النقر `@click` لتحديث الشجرة الفرعية.",
        ],
        optionsEn: [
          "Use a plain `'auth'` string key and provide a raw mutable `ref` so any child can edit user roles directly.",
          "Define a `Symbol`-backed `InjectionKey<AuthContext>` and expose `readonly()` state alongside explicit mutation functions owned by the provider.",
          "Store the user's raw password in the provided context for quick re-authentication.",
          "Call `provide()` inside a `@click` handler to broadcast state changes.",
        ],
        answer: 1,
        explanationAr:
          "استخدام `InjectionKey<T>` يمنع تصادم المفاتيح ويفرض فحص الأنواع، بينما يمنع `readonly()` تعديل الحالة عشوائيًا من الأبناء ويحصر التغييرات في دوال المزوّد الموثوقة.",
        explanationEn:
          "`InjectionKey<T>` prevents key collisions and enables strict typing, while `readonly()` prevents arbitrary descendant mutations and centralizes state changes in provider mutators.",
      },
      {
        questionAr:
          "أيّ مما يلي يمثّل عيبًا أساسيًا في `Mixins` القديمة عالجته `Composables` في Vue 3؟",
        questionEn:
          "Which of the following is a fundamental drawback of legacy mixins that Vue 3 composables solve?",
        optionsAr: [
          "أن `Mixins` لم تكن تدعم القوالب في Vue 2.",
          "غموض مصدر الخصائص، وتصادم الأسماء الصامت، وصعوبة تمرير معاملات تفاعلية واستنتاج أنواع TypeScript.",
          "أن `Mixins` كانت تمنع استخدام `computed` داخل المكوّن.",
          "أن `Composables` لا تحتاج إلى استيراد `ref` أو `watch` مطلقًا.",
        ],
        optionsEn: [
          "Mixins did not support templates in Vue 2.",
          "Unclear property origins, silent namespace collisions, inability to pass reactive parameters cleanly, and weak TypeScript inference.",
          "Mixins prohibited using `computed` properties inside components.",
          "Composables never require importing `ref` or `watch`.",
        ],
        answer: 1,
        explanationAr:
          "عانت الـMixins من دمج ضمني يخفي مصدر كل خاصية ويسبب تصادمات أسماء صامتة ويضعف TypeScript، بينما تمنح `Composables` مصدرًا صريحًا وإعادة تسمية سهلة وتطبيعًا كاملًا.",
        explanationEn:
          "Mixins relied on implicit merging that obscured provenance, risked silent name collisions, and weakened TypeScript inference; composables provide explicit provenance, aliasable destructuring, and full type safety.",
      },
    ],
  },
];
