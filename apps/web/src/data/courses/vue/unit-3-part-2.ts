import type { CourseLesson } from "@/data/course-types";

export const vueUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "vue-architecture-feature-modules",
    titleAr: "معمارية تطبيقات Vue 3 الكبيرة وهيكلة المزايا",
    titleEn: "Scalable Vue 3 architecture and feature modules",
    summaryAr:
      "تصميم معمارية قابلة للتوسع لتطبيقات Vue 3.5 الكبيرة عبر تقسيم الشيفرة إلى وحدات مزايا مستقلة (`Feature Modules`)، وفصل المكوّنات الحاوية عن المكوّنات العرضية، وبناء طبقة خدمات موثّقة بعقد OpenAPI، وفرض حدود اعتماد أحادية الاتجاه، وعزل الأعطال بمرونة باستخدام `onErrorCaptured`.",
    summaryEn:
      "Designing scalable Vue 3.5 architectures using self-contained feature modules, container vs. presentational component boundaries, a typed OpenAPI service layer, strict unidirectional dependency rules, and fault isolation with `onErrorCaptured`.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/scaling-up/sfc.html",
    prerequisitesAr: [
      'إتقان `<script setup lang="ts">`، والـComposables، وإدارة الحالة في Pinia (Setup Stores)، والتوجيه في Vue Router 4.',
      "فهم أنواع TypeScript الصارمة (`strict: true`)، والأنواع العامة (`Generics`)، والاتحادات المميّزة (`Discriminated Unions`).",
      "إلمام بمفاهيم طلبات HTTP وواجهات REST وعقود OpenAPI.",
    ],
    prerequisitesEn: [
      'Proficiency with `<script setup lang="ts">`, composables, Pinia Setup Stores, and Vue Router 4.',
      "Understanding of TypeScript `strict: true`, generics, and discriminated unions.",
      "Familiarity with HTTP APIs, REST conventions, and OpenAPI schemas.",
    ],
    objectivesAr: [
      "تنظيم تطبيق Vue 3 كبير وفق معمارية المزايا (`Feature-Based Architecture`) بواجهة عامة واضحة (`Public Barrel API`) بدل المجلدات التقنية المسطّحة.",
      "التمييز العملي بين المكوّنات الحاوية (`Container / Smart Components`) والمكوّنات العرضية النقية (`Presentational / Dumb Components`) لتحسين قابلية الاختبار وإعادة الاستخدام.",
      "بناء طبقة خدمات (`Service Layer`) متوافقة مع أنواع OpenAPI المولّدة مع التحقق الصارم من الاستجابات عند حدود الشبكة.",
      "تطبيق قواعد اعتماد أحادية الاتجاه (`Unidirectional Dependency Boundaries`) تمنع الاستيرادات الدائرية والتشابك بين المزايا.",
      "بناء حدود عزل أخطاء قابلة لإعادة الاستخدام عبر خطاف `onErrorCaptured` لمنع انهيار التطبيق بالكامل عند فشل ميزة فرعية.",
    ],
    objectivesEn: [
      "Structure large Vue 3 applications into cohesive feature modules with explicit public barrels instead of flat technical folders.",
      "Separate container (stateful) components from pure presentational components to maximize testability and reuse.",
      "Build a typed service layer backed by generated OpenAPI types with runtime validation at the network boundary.",
      "Enforce unidirectional dependency boundaries to eliminate circular imports and cross-feature coupling.",
      "Implement resilient feature-level error boundaries using `onErrorCaptured` so localized failures never crash the entire shell.",
    ],
    explanationAr: [
      "في التطبيقات الصغيرة يبدو تقسيم المجلدات حسب النوع التقني (`components/`، `stores/`، `composables/`، `services/`) مألوفًا وسريعًا. لكن مع نمو المشروع إلى عشرات الصفحات ومئات المكوّنات، تتحول هذه البنية المسطّحة إلى مصدر دائم للاحتكاك: تعديل ميزة واحدة مثل «إدارة الاختبارات» يفرض التنقل بين ستة مجلدات متباعدة، وتتشابك الاعتماديات حتى يصبح حذف أو إعادة هيكلة ميزة واحدة مهمة محفوفة بالمخاطر. تعالج **معمارية المزايا (`Feature-Based Architecture`)** هذا التشتت بتجميع كل ما يخص مجالًا وظيفيًا واحدًا (مكوّناته، وحالته، وخدماته، وأنواعه، واختباراته) داخل مجلد واحد مثل `src/features/courses/` أو `src/features/exams/`.",
      "داخل كل ميزة، يوفّر التمييز بين **المكوّنات الحاوية (`Container Components`)** و**المكوّنات العرضية (`Presentational Components`)** فصلًا واضحًا للمسؤوليات. يتولى المكوّن الحاوي ربط التطبيق بالمتجر (`Pinia Store`) أو الـComposable أو مسار التوجيه وجلب البيانات وتمريرها لأسفل، بينما يقتصر المكوّن العرضي على استقبال `props` معرّفة بدقة وإطلاق `emits` صريحة دون أي معرفة بـ`fetch` أو `Pinia` أو `Vue Router`. هذا الفصل يجعل المكوّنات العرضية قابلة للاختبار في أجزاء من الثانية ويسمح بإعادة استخدامها عبر صفحات متعددة.",
      "عند طبقة الاتصال بالخادم، يؤدي استدعاء `fetch` مباشرةً داخل ملفات `.vue` إلى تكرار معالجة الرموز والأخطاء وصعوبة تحديث العقود. الحل الهندسي هو إنشاء **طبقة خدمات موثّقة بعقد OpenAPI** تستفيد من الأنواع المولّدة تلقائيًا وتطبّق طبقة تحقق في وقت التشغيل (`Runtime Boundary Validation`) على البيانات القادمة من الشبكة، بحيث تبقى الشيفرة الداخلية محميةً من الاستجابات المشوّهة أو التغييرات غير المتوافقة في الخلفية.",
      "ولكي لا تتحول المزايا نفسها إلى شبكة متشابكة من الاستيرادات المتبادلة، نعتمد **حدود اعتماد أحادية الاتجاه**: تعتمد طبقة `app/` (التخطيط والتوجيه) على `features/`، وتعتمد `features/` على `shared/` (المكوّنات الأساسية وأدوات i18n وعميل HTTP)، بينما يُحظر تمامًا استيراد ميزة من داخل الملفات الخاصة لميزة أخرى أو استيراد `shared/` لأي ملف من `features/`. أخيرًا، يكمّل خطاف **`onErrorCaptured`** هذه البنية بتحويل كل ميزة مستقلة إلى نطاق عزل أخطاء يلتقط الاستثناءات المتصاعدة من شجرتها الفرعية ويعرض واجهة بديلة آمنة مع إتاحة إعادة المحاولة دون إسقاط بقية التطبيق.",
    ],
    explanationEn: [
      "Grouping files by technical role (`components/`, `stores/`, `composables/`, `services/`) feels natural in small prototypes, but collapses under real-world scale. Once a codebase reaches dozens of routes and hundreds of components, a single business change forces engineers to jump across six distant directories, and tangled imports make deleting or refactoring a feature risky. **Feature-based architecture** solves this by co-locating everything belonging to one business domain—components, composables, Pinia store, API service, types, and tests—inside a self-contained directory such as `src/features/courses/` or `src/features/exams/`.",
      "Inside each feature, separating **container components** from **presentational components** keeps complexity predictable. Container components orchestrate stores, route parameters, loading states, and side effects, passing normalized data down; presentational components remain pure functions of `defineProps` and `defineEmits` with zero direct dependency on `Pinia`, `Vue Router`, or `fetch`. This boundary makes UI components trivial to test in isolation and effortless to reuse across screens.",
      "At the network edge, scattering raw `fetch` calls across `.vue` files duplicates header handling, error normalization, and contract parsing. Instead, a dedicated **OpenAPI-typed service layer** centralizes HTTP transport, consumes generated schema types, and validates untrusted payloads at runtime before they enter reactive state—shielding UI components from malformed responses or backend drift.",
      "To prevent feature folders from devolving into a cyclic web, enforce **strict unidirectional dependency boundaries**: `app/` composes `features/`, `features/` consume `shared/` (design-system primitives, i18n helpers, base HTTP client), and no feature may reach into another feature's internals—nor may `shared/` ever import from `features/`. Finally, Vue's **`onErrorCaptured`** lifecycle hook turns feature boundaries into runtime fault-isolation zones that catch descendant render or lifecycle errors, report sanitized telemetry, and render a recoverable fallback UI without crashing the host application.",
    ],
    sections: [
      {
        title: {
          ar: "هيكلة وحدات المزايا وحدود الاعتماد أحادية الاتجاه",
          en: "Feature module layout and unidirectional dependency boundaries",
        },
        paragraphs: {
          ar: [
            "تُقسَّم بنية `src/` في التطبيقات الجامعية والإنتاجية إلى ثلاث طبقات رئيسية ذات اتجاه تدفق صارم: طبقة `src/app/` (نقطة الدخول، التوجيه العام، التخطيطات، التسجيل العام للإضافات)، وطبقة `src/features/<domain>/` (كل ميزة في مجلد مستقل يصدّر واجهته العامة حصريًا عبر `index.ts`)، وطبقة `src/shared/` (عناصر واجهة عامة مثل `BaseButton`، وعميل HTTP الأساسي، وطبقة i18n، والأنواع المشتركة).",
            "القاعدة الذهبية هي **منع الاستيراد العميق (`Deep Imports`)** بين المزايا: لا يجوز لميزة `exams` أن تستورد `../courses/components/InternalCard.vue` مباشرةً. إذا احتاجت أكثر من ميزة إلى نوع أو مكوّن، يُرفع إلى `src/shared/` أو يُمرَّر عبر طبقة `src/app/` (مثل صفحة تجمع بين الميزتين). يمكن فرض هذه الحدود آليًا في CI عبر قواعد `eslint-plugin-boundaries` أو `no-restricted-imports` حتى لا تعتمد جودة المعمارية على التذكّر البشري وحده.",
          ],
          en: [
            "A scalable Vue 3 `src/` tree is organized into three strict layers: `src/app/` (entry point, root router, global layouts, plugin bootstrapping), `src/features/<domain>/` (self-contained business domains exposing a minimal public API via `index.ts`), and `src/shared/` (domain-agnostic UI primitives, HTTP client, i18n utilities, and generated OpenAPI contract types).",
            "The golden rule is **zero deep cross-feature imports**: `features/exams` must never import `../courses/components/InternalCard.vue`. Shared concepts are promoted to `src/shared/` or composed at the route level in `src/app/`. Enforcing these rules automatically in ESLint (`no-restricted-imports` or `eslint-plugin-boundaries`) guarantees the architecture stays intact as the team grows.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Proposed directory layout and public barrel export:
// src/
// ├── app/
// │   ├── main.ts
// │   ├── router/index.ts          # imports public routes from features/*
// │   └── layouts/PortalShell.vue
// ├── features/
// │   ├── courses/
// │   │   ├── api/coursesService.ts
// │   │   ├── components/CourseCard.vue
// │   │   ├── containers/CourseCatalogContainer.vue
// │   │   ├── store/useCoursesStore.ts
// │   │   └── index.ts             # ONLY public entry point for this feature
// │   └── exams/
// │       ├── api/examsService.ts
// │       ├── components/QuestionCard.vue
// │       └── index.ts
// └── shared/
//     ├── api/httpClient.ts        # generic transport; never imports features/*
//     ├── api/openapi.gen.ts       # generated from OpenAPI specification
//     ├── components/ErrorBoundary.vue
//     └── i18n/messages.ts

// src/features/courses/index.ts
export { default as CourseCatalogContainer } from "./containers/CourseCatalogContainer.vue";
export { useCoursesStore } from "./store/useCoursesStore";
export type { CourseSummary } from "./api/coursesService";`,
          explanation: {
            ar: "يُبقي ملف `index.ts` (Public Barrel) التفاصيل الداخلية للميزة مخفيةً ويحدد بالضبط ما يُسمح لطبقة `app/` باستخدامه.",
            en: "The feature's `index.ts` barrel hides internal implementation details and declares the exact public surface `app/` is allowed to consume.",
          },
          expectedOutput: `Dependency graph (strictly acyclic):
app/ -> features/* (public index.ts only) -> shared/
shared/ -> (external libraries only; 0 imports from features/ or app/)`,
        },
        table: {
          title: {
            ar: "مصفوفة قواعد الاعتماد بين طبقات التطبيق",
            en: "Allowed dependency matrix across application layers",
          },
          headers: {
            ar: [
              "الطبقة المستوردِة",
              "المسموح استيراده",
              "الممنوع استيراده",
              "السبب المعماري",
            ],
            en: [
              "Importing layer",
              "Allowed imports",
              "Forbidden imports",
              "Architectural rationale",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`src/app/`",
                "`features/*/index.ts`، `shared/*`",
                "الملفات الداخلية داخل `features/*/*`",
                "طبقة التجميع تعتمد فقط على الواجهة العامة لكل ميزة.",
              ],
              cellsEn: [
                "`src/app/`",
                "`features/*/index.ts`, `shared/*`",
                "Internal files under `features/*/*`",
                "The composition root depends strictly on each feature's public contract.",
              ],
            },
            {
              cellsAr: [
                "`src/features/<A>/`",
                "ملفاتها الداخلية، `shared/*`",
                "`app/*` أو أي ملف من `features/<B>/`",
                "يمنع التبعيات الدائرية ويسمح باختبار أو حذف الميزة باستقلالية.",
              ],
              cellsEn: [
                "`src/features/<A>/`",
                "Own internals, `shared/*`",
                "`app/*` or any file in `features/<B>/`",
                "Prevents circular dependencies and allows independent testing or removal.",
              ],
            },
            {
              cellsAr: [
                "`src/shared/`",
                "`shared/*` والمكتبات الخارجية فقط",
                "`app/*` و`features/*`",
                "يحافظ على العناصر المشتركة حياديةً وقابلة لإعادة الاستخدام في أي مجال.",
              ],
              cellsEn: [
                "`src/shared/`",
                "`shared/*` and third-party packages only",
                "`app/*` and `features/*`",
                "Keeps shared primitives domain-agnostic and universally reusable.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فصل المكوّنات الحاوية عن المكوّنات العرضية",
          en: "Container vs. presentational component design",
        },
        paragraphs: {
          ar: [
            "يؤدي دمج جلب البيانات وإدارة حالة التحميل وتنسيق HTML في مكوّن واحد ضخم إلى صعوبة إعادة الاستخدام وهشاشة الاختبارات. في نمط **الحاوي والعرضي (`Container / Presentational`)**، يقتصر المكوّن العرضي (`CourseCard.vue`) على تلقّي بيانات صافية عبر `defineProps` وإبلاغ الأب بنوايا المستخدم عبر `defineEmits`. لا يلمس المتجر، ولا يقرأ المسار، ولا يُجري طلبات شبكة.",
            "أما المكوّن الحاوي (`CourseCatalogContainer.vue`) فيربط `useCoursesStore()` بالمكوّن العرضي، ويدير حالات التحميل والفراغ والخطأ، ويتعامل مع التنقل أو إرسال الأوامر. بهذه الطريقة يمكن اختبار `CourseCard.vue` عبر تمرير كائنات اختبار ثابتة فقط، بينما يُختبر الحاوي بتزويد متجر وهمي أو محاكاة لطبقة الخدمة.",
          ],
          en: [
            "Mixing data fetching, store orchestration, routing, and markup in monolithic components creates brittle tests and blocks reuse. Under the **container vs. presentational** pattern, a presentational component (`CourseCard.vue`) only reads typed `defineProps` and emits domain intents via `defineEmits`—it never imports Pinia, Vue Router, or HTTP clients.",
            "Its container counterpart (`CourseCatalogContainer.vue`) connects `useCoursesStore()`, handles loading/empty/error states, and wires user intents to actions or navigation. Presentational components become fast, deterministic unit-test targets, while containers stay thin orchestrators.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- src/features/courses/components/CourseCard.vue (Presentational) -->
<script setup lang="ts">
export interface CourseCardModel {
  slug: string;
  code: string;
  title: string;
  lessonCount: number;
  completionPercent: number;
}

const { course, ctaLabel } = defineProps<{
  course: CourseCardModel;
  ctaLabel: string;
}>();

const emit = defineEmits<{
  open: [slug: string];
}>();
</script>

<template>
  <article class="course-card">
    <header class="course-card__header">
      <span class="course-card__code">{{ course.code }}</span>
      <span class="course-card__progress">{{ course.completionPercent }}%</span>
    </header>
    <h3 class="course-card__title">{{ course.title }}</h3>
    <p class="course-card__meta">{{ course.lessonCount }} دروس</p>
    <button
      type="button"
      class="course-card__action"
      @click="emit('open', course.slug)"
    >
      {{ ctaLabel }}
    </button>
  </article>
</template>`,
          explanation: {
            ar: "المكوّن `CourseCard.vue` نقي تمامًا: كل نص متغيّر يأتيه عبر `props` (متوافق مع i18n)، ولا يعتمد على Pinia أو Router، ويبلغ عن النقر بحدث `open` يحمل `slug` فقط.",
            en: "`CourseCard.vue` is strictly presentational: localized labels and data arrive via typed props, there is zero store or router coupling, and clicks emit a typed `open` event.",
          },
          expectedOutput: `Pure component contract:
Props in:  { course: CourseCardModel, ctaLabel: string }
Events out: open(slug: string)
Side effects: none`,
        },
      },
      {
        title: {
          ar: "طبقة الخدمات الموثّقة بعقد OpenAPI والتحقق عند حدود الشبكة",
          en: "OpenAPI-typed service layer and runtime boundary validation",
        },
        paragraphs: {
          ar: [
            "في الأنظمة المعتمدة على **عقد OpenAPI** كمصدر الحقيقة الوحيد بين الواجهة والخلفية، تُولَّد أنواع TypeScript تلقائيًا من ملف المواصفة (مثل `openapi-typescript`)، ثم تغلّفها طبقة خدمات مخصصة لكل ميزة (`coursesService.ts`). لكن يجب تذكّر حقيقة جوهرية في TypeScript: **الأنواع تُمحى بالكامل عند وقت التشغيل (`Type Erasure`)**، ما يعني أن `await res.json() as CourseDto[]` هو مجرد وعد للمترجم وليس فحصًا فعليًا لما أرسله الخادم.",
            "لذلك تجمع طبقة الخدمات الاحترافية بين ثلاثة عناصر: عميل HTTP مركزي يضبط الرؤوس ويدعم إلغاء الطلبات عبر `AbortSignal`، وأنواع OpenAPI المولّدة لضمان مطابقة المسارات والحقول وقت الترجمة، ودوال حراسة نوع (`Type Guards` أو مخططات تحقق) تتحقق من بنية الاستجابة قبل تمريرها إلى حالة Pinia التفاعلية.",
          ],
          en: [
            "When an **OpenAPI contract** is the single source of truth between frontend and backend, TypeScript definitions are generated from the spec (for example via `openapi-typescript`) and wrapped in feature-scoped service modules (`coursesService.ts`). However, TypeScript types are **erased at runtime**: writing `await res.json() as CourseDto[]` only tells the compiler to trust the network—it does not verify the actual payload.",
            "A resilient service layer therefore combines three ingredients: a shared HTTP client with standardized error handling and `AbortSignal` cancellation, generated OpenAPI types for compile-time safety, and runtime type guards (or schema validators) at the network boundary before any data enters reactive Pinia state.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/features/courses/api/coursesService.ts
import type { components } from "@/shared/api/openapi.gen";
import { apiRequest, ApiContractError } from "@/shared/api/httpClient";

export type CourseSummary = components["schemas"]["CourseSummary"];

function isCourseSummary(value: unknown): value is CourseSummary {
  if (typeof value !== "object" || value === null) return false;
  const candidate = value as Record<string, unknown>;
  return (
    typeof candidate.slug === "string" &&
    typeof candidate.code === "string" &&
    typeof candidate.titleAr === "string" &&
    typeof candidate.titleEn === "string" &&
    typeof candidate.lessonCount === "number" &&
    Number.isFinite(candidate.lessonCount)
  );
}

export async function fetchCourses(signal?: AbortSignal): Promise<CourseSummary[]> {
  const payload: unknown = await apiRequest("/api/v1/courses", {
    method: "GET",
    signal,
  });

  if (!Array.isArray(payload) || !payload.every(isCourseSummary)) {
    throw new ApiContractError("Unexpected /api/v1/courses response shape");
  }

  return payload;
}`,
          explanation: {
            ar: "نستورد `CourseSummary` مباشرةً من ملف OpenAPI المولّد لضمان التطابق مع العقد، ثم نتحقق فعليًا عبر `isCourseSummary` قبل إرجاع البيانات، مما يمنع تسرّب بيانات تالفة إلى الواجهة.",
            en: "`CourseSummary` comes from the generated OpenAPI schema while `isCourseSummary` validates the raw JSON at runtime, rejecting malformed payloads cleanly with `ApiContractError`.",
          },
          expectedOutput: `Valid payload -> resolves to CourseSummary[]
Malformed payload -> throws ApiContractError("Unexpected /api/v1/courses response shape")`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان حدود API: لا تثق بالبيانات القادمة من الشبكة ولا تسرّب تفاصيل الأخطاء",
            en: "API boundary security: validate responses and sanitize error output",
          },
          body: {
            ar: "تعامل مع كل استجابة API كمدخل غير موثوق حتى لو كان الخادم داخليًا: تحقّق من البنية والأنواع في طبقة الخدمة، ولا تعرض أبدًا `v-html` لبيانات قادمة من الخادم دون تعقيم صارم، وتجنّب إظهار رسائل الخطأ الخام أو تتبّعات المكدس (`stack traces`) للمستخدم النهائي لأنها قد تكشف بنية الخادم أو مسارات داخلية.",
            en: "Treat every network payload as untrusted input even from first-party APIs: validate shapes at the service boundary, never bind API text to `v-html` without strict sanitization, and never surface raw stack traces or internal backend error strings in the UI.",
          },
        },
      },
      {
        title: {
          ar: "عزل الأعطال بمرونة عبر `onErrorCaptured` وحدود الأخطاء",
          en: "Resilient fault isolation with `onErrorCaptured` error boundaries",
        },
        paragraphs: {
          ar: [
            "إذا رمى مكوّن فرعي داخل ميزة «التحليلات» أو «الاختبارات» استثناءً غير مُلتقط أثناء التصيير أو في أحد خطافات دورة الحياة، فقد ينهار العرض بالكامل إذا لم يوجد حاجز يعزل العطل. يوفّر Vue 3 خطاف **`onErrorCaptured(err, instance, info)`** الذي يلتقط الأخطاء المتصاعدة من أي مكوّن سليل (`descendant`). وعند إرجاع `false` من هذا الخطاف، يتوقف انتشار الخطأ لأعلى ولا يصل إلى معالج الأخطاء العام `app.config.errorHandler`.",
            'بإنشاء مكوّن عام `FeatureErrorBoundary.vue` داخل `src/shared/components/`، يمكن تغليف كل ميزة بحدود عزل تعرض رسالة واضحة ومترجمة عبر طبقة i18n وزر «إعادة المحاولة» يعيد تركيب الشجرة الفرعية عبر زيادة مفتاح `:key="retryKey"`، بينما تظل بقية صفحات البوابة والقائمة الجانبية تعمل بصورة طبيعية تمامًا.',
          ],
          en: [
            "An uncaught render or lifecycle exception inside a single widget can blank out an entire SPA if left uncontained. Vue 3's **`onErrorCaptured(err, instance, info)`** hook intercepts errors thrown by any descendant component; returning `false` stops propagation before the error bubbles to the root `app.config.errorHandler`.",
            'By creating a reusable `FeatureErrorBoundary.vue` in `src/shared/components/`, every feature panel gets localized fallback UI, safe telemetry logging (without sensitive user data), and a retry button that cleanly remounts the failed subtree by incrementing a `:key="retryKey"` counter while the rest of the portal remains interactive.',
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- src/shared/components/FeatureErrorBoundary.vue -->
<script setup lang="ts">
import { onErrorCaptured, ref } from "vue";

const { featureName, fallbackTitle, retryLabel } = defineProps<{
  featureName: string;
  fallbackTitle: string;
  retryLabel: string;
}>();

const hasError = ref(false);
const retryKey = ref(0);

onErrorCaptured((error, _instance, info) => {
  hasError.value = true;
  // Log non-sensitive diagnostics only (never log tokens, passwords, or PII)
  console.error(\`[FeatureErrorBoundary:\${featureName}] \${info}\`, error.name);
  return false; // Isolate failure inside this boundary
});

function retry() {
  hasError.value = false;
  retryKey.value += 1;
}
</script>

<template>
  <section v-if="hasError" role="alert" class="error-fallback">
    <h2>{{ fallbackTitle }}</h2>
    <button type="button" @click="retry">{{ retryLabel }}</button>
  </section>
  <div v-else :key="retryKey">
    <slot />
  </div>
</template>`,
          explanation: {
            ar: 'يلتقط `onErrorCaptured` أخطاء المكوّنات الفرعية ويعيد `false` لعزل العطل، ثم يعيد زر `retry` تركيب المحتوى بمفتاح جديد، مع استخدام `role="alert"` لإبلاغ قارئات الشاشة.',
            en: '`onErrorCaptured` isolates descendant failures by returning `false`, announces the fallback via `role="alert"`, and remounts the slot subtree cleanly when the user clicks retry.',
          },
          expectedOutput: `Normal state -> renders <slot /> inside key=0 wrapper.
Child throws -> renders role="alert" fallback with localized title & retry button.
Click retry -> resets hasError=false and remounts slot with key=1.`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ماذا يلتقط `onErrorCaptured` وماذا لا يلتقطه؟",
            en: "What `onErrorCaptured` catches—and what it does not",
          },
          body: {
            ar: "يلتقط `onErrorCaptured` أخطاء تصيير القالب وخطافات دورة الحياة ومعالجات الأحداث المتصلة بـVue والمراقبات (`watchers`). أما الوعود غير المعالجة (`unhandled Promise rejections`) المنفصلة عن خطافات Vue أو أخطاء `setTimeout`، فيجب معالجتها صراحةً داخل `try/catch` في طبقة الخدمات أو المتجر.",
            en: "`onErrorCaptured` captures template render errors, lifecycle hooks, Vue event handlers, and watchers. Detached async callbacks such as `setTimeout` or fire-and-forget promises still require explicit `try/catch` handling inside services and stores.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاستيرادات الدائرية عبر ملفات Barrel الضخمة",
          en: "Circular dependencies caused by over-eager barrel imports",
        },
        body: {
          ar: "استيراد ملف داخل ميزة `courses` من `src/features/courses/index.ts` نفسه يخلق دورة استيراد قد تؤدي إلى `ReferenceError` وقت التشغيل أو تعطيل `tree-shaking`. داخل الميزة نفسها استخدم مسارات نسبية مباشرة، ولا تستخدم `index.ts` إلا من خارج الميزة.",
          en: "Importing from a feature's own `index.ts` barrel inside the same feature creates circular module graphs that can break runtime initialization or tree-shaking. Use direct relative imports internally and reserve `index.ts` strictly for external consumers.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تضخيم المكوّنات العرضية باعتماديات المتجر والتوجيه",
          en: "Leaking Pinia or Router imports into presentational components",
        },
        body: {
          ar: "استدعاء `useRouter()` أو `useCoursesStore()` داخل بطاقة عرض بسيطة يقضي على إمكانية إعادة استخدامها ويجبر كل اختبار وحدة على تهيئة Pinia وRouter. أبقِ المكوّنات العرضية معتمدةً على `props` و`emits` فقط.",
          en: "Calling `useRouter()` or `useCoursesStore()` inside a leaf card component destroys reusability and forces every unit test to mock both Pinia and Router. Keep presentational components strictly props-in, events-out.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم طبقة خدمة موثّقة مع إلغاء الطلبات",
          en: "Exercise 1: Build a validated OpenAPI service module with cancellation",
        },
        prompt: {
          ar: "اكتب وحدة `src/features/exams/api/examsService.ts` تجلب تفاصيل اختبار من `/api/v1/exams/:slug` باستخدام `AbortSignal` وتتحقق من البنية في وقت التشغيل قبل إرجاع نوع `ExamDetail`.",
          en: "Write `src/features/exams/api/examsService.ts` to fetch exam details from `/api/v1/exams/:slug` with `AbortSignal` support and runtime validation returning a typed `ExamDetail`.",
        },
        requirements: {
          ar: [
            "تعريف حارس نوع `isExamDetail(value: unknown): value is ExamDetail` يفحص `slug` و`passingScore` (رقم بين 0 و100) ومصفوفة `questionCount`.",
            "ترميز معامل `slug` عبر `encodeURIComponent` لمنع حقن المسار (`Path Traversal`).",
            "تمرير `signal` إلى `apiRequest` ورمي خطأ واضح عند فشل التحقق من العقد.",
          ],
          en: [
            "Implement a runtime type guard `isExamDetail(value: unknown): value is ExamDetail` verifying `slug`, numeric `passingScore` in `0..100`, and finite `questionCount`.",
            "Encode `slug` with `encodeURIComponent` to prevent path injection.",
            "Forward `AbortSignal` to `apiRequest` and throw a dedicated contract error on invalid responses.",
          ],
        },
        hint: {
          ar: "تحقّق أولًا من أن `value` كائن غير `null` ثم افحص كل خاصية على حدة، وتأكّد أن `passingScore >= 0 && passingScore <= 100`.",
          en: "Narrow `value` to a non-null `Record<string, unknown>` first, check each field's runtime type, and validate numeric bounds explicitly.",
        },
        solution: {
          language: "typescript",
          code: `import { apiRequest, ApiContractError } from "@/shared/api/httpClient";

export interface ExamDetail {
  slug: string;
  titleAr: string;
  titleEn: string;
  passingScore: number;
  questionCount: number;
}

function isExamDetail(value: unknown): value is ExamDetail {
  if (typeof value !== "object" || value === null) return false;
  const record = value as Record<string, unknown>;
  return (
    typeof record.slug === "string" &&
    record.slug.length > 0 &&
    typeof record.titleAr === "string" &&
    typeof record.titleEn === "string" &&
    typeof record.passingScore === "number" &&
    record.passingScore >= 0 &&
    record.passingScore <= 100 &&
    typeof record.questionCount === "number" &&
    Number.isInteger(record.questionCount) &&
    record.questionCount > 0
  );
}

export async function fetchExamDetail(
  slug: string,
  signal?: AbortSignal,
): Promise<ExamDetail> {
  const safeSlug = encodeURIComponent(slug.trim());
  const payload: unknown = await apiRequest(\`/api/v1/exams/\${safeSlug}\`, {
    method: "GET",
    signal,
  });

  if (!isExamDetail(payload)) {
    throw new ApiContractError(\`Invalid exam contract for slug "\${safeSlug}"\`);
  }

  return payload;
}`,
          explanation: {
            ar: "ترميز `slug` يمنع التلاعب بالمسار، كما يضمن `isExamDetail` عدم دخول قيم خارج النطاق أو أنواع غير صحيحة إلى المتجر.",
            en: "Encoding `slug` prevents path manipulation, and `isExamDetail` enforces both structural and numeric invariants before data enters application state.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تغليف ميزة بحاوي مع حدود عزل أخطاء `FeatureErrorBoundary`",
          en: "Exercise 2: Compose a container component with `FeatureErrorBoundary`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا حاويًا `CourseCatalogContainer.vue` يجلب المقررات عند التركيب مع `AbortController` للتنظيف عند الإزالة، ويغلف قائمة `CourseCard` داخل `FeatureErrorBoundary`.",
          en: "Build `CourseCatalogContainer.vue` that loads courses on mount with `AbortController` cleanup on unmount and wraps its `CourseCard` list inside `FeatureErrorBoundary`.",
        },
        requirements: {
          ar: [
            "إلغاء الطلب المعلّق داخل `onBeforeUnmount` عبر `controller.abort()`.",
            "التعامل الصريح مع حالات `loading` و`error` و`ready` دون كشف تفاصيل استثناءات داخلية.",
            "تمرير بيانات المقررات إلى مكوّن `CourseCard` العرضي والاستماع لحدث `@open`.",
          ],
          en: [
            "Abort in-flight requests inside `onBeforeUnmount` via `controller.abort()`.",
            "Render explicit `loading`, `error`, and `ready` states without exposing raw internal stack traces.",
            "Delegate card rendering to presentational `CourseCard` and handle its `@open` event.",
          ],
        },
        hint: {
          ar: "تجاهل خطأ `AbortError` داخل كتلة `catch` حتى لا يظهر تنبيه خطأ للمستخدم عند مغادرته الصفحة سريعًا.",
          en: "Ignore `AbortError` inside `catch` so navigating away mid-request does not flash an error state.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { onBeforeUnmount, onMounted, ref } from "vue";
import { useRouter } from "vue-router";
import FeatureErrorBoundary from "@/shared/components/FeatureErrorBoundary.vue";
import CourseCard, { type CourseCardModel } from "../components/CourseCard.vue";
import { fetchCourses } from "../api/coursesService";

const router = useRouter();
const courses = ref<CourseCardModel[]>([]);
const isLoading = ref(true);
const loadFailed = ref(false);
let controller: AbortController | null = null;

async function loadCatalog() {
  controller?.abort();
  controller = new AbortController();
  isLoading.value = true;
  loadFailed.value = false;
  try {
    const items = await fetchCourses(controller.signal);
    courses.value = items.map((item) => ({
      slug: item.slug,
      code: item.code,
      title: item.titleAr,
      lessonCount: item.lessonCount,
      completionPercent: 0,
    }));
  } catch (error) {
    if (error instanceof DOMException && error.name === "AbortError") return;
    loadFailed.value = true;
  } finally {
    isLoading.value = false;
  }
}

function openCourse(slug: string) {
  void router.push({ name: "course-detail", params: { slug } });
}

onMounted(() => void loadCatalog());
onBeforeUnmount(() => controller?.abort());
</script>

<template>
  <FeatureErrorBoundary
    feature-name="courses"
    fallback-title="تعذّر عرض قائمة المقررات حاليًا."
    retry-label="إعادة المحاولة"
  >
    <p v-if="isLoading" role="status">جارٍ تحميل المقررات...</p>
    <div v-else-if="loadFailed" role="alert">
      <p>تعذّر الاتصال بالخدمة، يرجى المحاولة مجددًا.</p>
      <button type="button" @click="loadCatalog">إعادة التحميل</button>
    </div>
    <div v-else class="catalog-grid">
      <CourseCard
        v-for="course in courses"
        :key="course.slug"
        :course="course"
        cta-label="فتح المقرر"
        @open="openCourse"
      />
    </div>
  </FeatureErrorBoundary>
</template>`,
          explanation: {
            ar: "يفصل الحاوي كل منطق الشبكة والتوجيه عن `CourseCard`، ويُلغي الطلبات عند مغادرة الصفحة، ويغلف الميزة بحدود عزل أخطاء آمنة.",
            en: "The container isolates transport and routing from `CourseCard`, cancels requests on unmount, and wraps the feature in a recoverable error boundary.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تجميع الشيفرة حسب المزايا (`src/features/<domain>`) مع ملف `index.ts` عام واحد يمنع تشتت التعديلات ويسهّل الصيانة على المدى الطويل.",
      "اتجاه الاعتماديات أحادي وصارم: `app/` -> `features/*` -> `shared/`، مع منع الاستيراد المباشر بين ميزتين.",
      "فصل المكوّنات الحاوية عن العرضية يجعل واجهة المستخدم نقية (`props` دخولًا و`emits` خروجًا) وسريعة الاختبار.",
      "أنواع OpenAPI المولّدة تحمي وقت الترجمة فقط؛ لذا يجب إقرانها بحراس نوع في وقت التشغيل عند حدود الشبكة.",
      "خطاف `onErrorCaptured` مع إرجاع `false` يعزل أعطال المزايا الفرعية ويعرض واجهة بديلة قابلة للاستعادة دون إسقاط التطبيق.",
    ],
    takeawaysEn: [
      "Co-locating code inside `src/features/<domain>` with a single public `index.ts` barrel keeps domain changes localized and maintainable.",
      "Enforce strict acyclic layers (`app/` -> `features/*` -> `shared/`) with zero cross-feature deep imports.",
      "Separating container orchestration from pure presentational components maximizes UI reuse and unit-test speed.",
      "Generated OpenAPI types enforce compile-time contracts, while runtime type guards protect reactive state from malformed network payloads.",
      "Returning `false` from `onErrorCaptured` turns feature boundaries into resilient fault-isolation zones with safe retry recovery.",
    ],
    glossary: [
      {
        term: "Feature Module",
        definition: {
          ar: "وحدة معمارية مستقلة تضم مكوّنات وحالة وخدمات واختبارات مجال وظيفي واحد وتصدّر واجهة عامة محدودة عبر `index.ts`.",
          en: "A self-contained architectural directory co-locating UI, state, services, and tests for one business domain behind a minimal `index.ts` barrel.",
        },
      },
      {
        term: "Presentational Component",
        definition: {
          ar: "مكوّن واجهة نقي يعتمد حصريًا على `props` و`emits` دون اتصال مباشر بـPinia أو التوجيه أو الشبكة.",
          en: "A pure UI component driven solely by `props` and `emits`, decoupled from stores, routers, and network transport.",
        },
      },
      {
        term: "Public Barrel (`index.ts`)",
        definition: {
          ar: "ملف تصدير مركزي يحدد الرموز العامة المسموح باستيرادها من خارج الميزة ويحجب تفاصيل التنفيذ الداخلية.",
          en: "An entry file that explicitly re-exports a module's public API while encapsulating internal implementation files.",
        },
      },
      {
        term: "Boundary Validation",
        definition: {
          ar: "فحص بنية البيانات القادمة من الشبكة في وقت التشغيل قبل إدخالها إلى حالة التطبيق للتعويض عن محو أنواع TypeScript.",
          en: "Validating untrusted external payloads at runtime before they enter reactive state, compensating for TypeScript type erasure.",
        },
      },
      {
        term: "onErrorCaptured",
        definition: {
          ar: "خطاف دورة حياة في Vue 3 يلتقط الأخطاء المتصاعدة من المكوّنات السليلة ويمكنه إيقاف انتشارها بإرجاع `false`.",
          en: "A Vue 3 lifecycle hook that intercepts errors from descendant components and stops further propagation when returning `false`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { onErrorCaptured, ref } from "vue";

interface CourseSummary {
  slug: string;
  code: string;
  title: string;
  lessons: number;
}

const courses = ref<CourseSummary[]>([
  { slug: "vue-3", code: "VUE-301", title: "معمارية Vue 3 الإنتاجية", lessons: 18 },
  { slug: "typescript", code: "TS-201", title: "TypeScript الصارم للتطبيقات", lessons: 14 },
]);

const selectedSlug = ref<string | null>(null);
const capturedFailure = ref<string | null>(null);

onErrorCaptured((error) => {
  capturedFailure.value = error.name;
  return false;
});
</script>

<template>
  <main class="architecture-demo">
    <section v-if="capturedFailure" role="alert">
      <p>تم عزل خطأ غير متوقع داخل الميزة ({{ capturedFailure }}).</p>
      <button type="button" @click="capturedFailure = null">إعادة المحاولة</button>
    </section>

    <section v-else>
      <h2>دليل المقررات (ميزة معزولة)</h2>
      <ul>
        <li v-for="course in courses" :key="course.slug">
          <strong>{{ course.code }}</strong> — {{ course.title }} ({{ course.lessons }} درسًا)
          <button type="button" @click="selectedSlug = course.slug">عرض</button>
        </li>
      </ul>
      <p v-if="selectedSlug" role="status">المقرر المحدد: {{ selectedSlug }}</p>
    </section>
  </main>
</template>`,
    quiz: [
      {
        questionAr:
          "ما القاعدة الصحيحة لحدود الاعتماد أحادية الاتجاه في معمارية المزايا؟",
        questionEn:
          "Which import direction is valid under strict unidirectional feature-module boundaries?",
        optionsAr: [
          "يستورد `src/shared/` المتاجر مباشرةً من `src/features/courses/`.",
          "يستورد `src/features/exams/` المكوّنات الداخلية من `src/features/courses/components/`.",
          "يستورد `src/app/` الواجهة العامة فقط من `src/features/*/index.ts`، وتستورد المزايا من `src/shared/`.",
          "تستورد جميع الطبقات من بعضها بحرية ما دام Vite يبني الحزمة دون أخطاء.",
        ],
        optionsEn: [
          "`src/shared/` imports Pinia stores directly from `src/features/courses/`.",
          "`src/features/exams/` imports internal components from `src/features/courses/components/`.",
          "`src/app/` imports only public APIs from `src/features/*/index.ts`, and features import from `src/shared/`.",
          "Any layer may import any file freely as long as Vite bundles without errors.",
        ],
        answer: 2,
        explanationAr:
          "التدفق أحادي الاتجاه (`app -> features/* public API -> shared`) يمنع الاعتماديات الدائرية والتشابك بين المزايا ويبقي `shared/` حياديًا.",
        explanationEn:
          "Unidirectional flow (`app -> features/* public API -> shared`) prevents circular graphs, eliminates cross-feature coupling, and keeps `shared/` domain-agnostic.",
      },
      {
        questionAr:
          "لماذا لا تكفي أنواع OpenAPI المولّدة وحدها لحماية التطبيق من استجابة API غير متوقعة؟",
        questionEn:
          "Why are generated OpenAPI TypeScript types alone insufficient to protect an app from malformed API payloads?",
        optionsAr: [
          "لأن TypeScript لا يدعم واجهات `interface` مع `async/await`.",
          "لأن أنواع TypeScript تُمحى بالكامل في وقت التشغيل، لذا يلزم تحقق فعلي عند حدود الشبكة.",
          "لأن OpenAPI يصف رؤوس HTTP فقط ولا يصف بنية JSON.",
          "لأن Vite يزيل جميع فحوص `fetch` أثناء بناء الإنتاج.",
        ],
        optionsEn: [
          "Because TypeScript does not support interfaces with `async/await`.",
          "Because TypeScript types are erased at runtime, so runtime boundary validation is still needed for untrusted payloads.",
          "Because OpenAPI describes HTTP headers only and never JSON bodies.",
          "Because Vite strips `fetch` calls during production builds.",
        ],
        answer: 1,
        explanationAr:
          "تُمحى أنواع TypeScript عند التحويل إلى JavaScript؛ لذا نحتاج حراس نوع أو مخطط تحقق في طبقة الخدمات للتأكد من صحة الاستجابة فعليًا.",
        explanationEn:
          "TypeScript types disappear after compilation; runtime guards or schema validators in the service layer actually verify incoming payloads.",
      },
      {
        questionAr:
          "ما تأثير إرجاع `false` من داخل خطاف `onErrorCaptured` في مكوّن حدود الأخطاء؟",
        questionEn:
          "What does returning `false` from Vue's `onErrorCaptured` hook do inside an error boundary component?",
        optionsAr: [
          "يعيد تشغيل المكوّن الفاشل تلقائيًا إلى ما لا نهاية.",
          "يوقف تصاعد الخطأ إلى المكوّنات الأسلاف وإلى `app.config.errorHandler` ليبقى العطل معزولًا.",
          "يُلغي التحقق من الأنواع في المكوّنات الفرعية.",
          "يحذف المتجر المرتبط بالمكوّن من الذاكرة.",
        ],
        optionsEn: [
          "Automatically retries rendering the broken child indefinitely.",
          "Stops the error from propagating further up to ancestors and `app.config.errorHandler`, isolating the fault.",
          "Disables TypeScript checking for descendant components.",
          "Resets every Pinia store used inside the slot.",
        ],
        answer: 1,
        explanationAr:
          "إرجاع `false` يمنع الخطأ من الصعود إلى بقية شجرة التطبيق، ما يتيح للحدود عرض واجهة بديلة آمنة دون إسقاط الصفحة كاملة.",
        explanationEn:
          "Returning `false` halts upward error propagation so the boundary can display a localized fallback without crashing the rest of the application.",
      },
      {
        questionAr:
          "ما السمة المميزة للمكوّن العرضي (`Presentational Component`) الجيد في Vue 3؟",
        questionEn:
          "What characterizes a well-designed presentational component in Vue 3?",
        optionsAr: [
          "يستدعي `fetch` مباشرةً داخل `onMounted` ويحدث Pinia.",
          "يعتمد على `defineProps` للبيانات و`defineEmits` للأحداث دون اعتماد مباشر على Pinia أو Router.",
          "يحتوي على جميع مسارات `vue-router` الخاصة بالميزة.",
          "يستخدم `v-html` دائمًا لعرض النصوص القادمة من الخادم.",
        ],
        optionsEn: [
          "Calls `fetch` directly inside `onMounted` and mutates Pinia stores.",
          "Relies strictly on typed `defineProps` and `defineEmits` with no direct coupling to Pinia or Vue Router.",
          "Declares all `vue-router` route records for the feature.",
          "Always renders server strings via `v-html`.",
        ],
        answer: 1,
        explanationAr:
          "إبقاء المكوّن العرضي نقيًا (`props` دخولًا و`emits` خروجًا) يسهل اختباره وإعادة استخدامه عبر سياقات متعددة.",
        explanationEn:
          "Keeping presentational components pure (typed props in, typed events out) makes them effortless to reuse and fast to unit test.",
      },
    ],
  },
  {
    slug: "vue-tooling-vite-production",
    titleAr: "أدوات البناء بـ`Vite` و`vue-tsc` وتجهيز الإنتاج",
    titleEn: "Production builds with Vite, `vue-tsc`, and CI",
    summaryAr:
      "تجهيز تطبيقات Vue 3.5 للإنتاج عبر إتقان مسار البناء في Vite، وتدقيق قوالب SFC الصارم بـ`vue-tsc --noEmit`، وإدارة متغيرات البيئة بأمان دون تسريب أسرار في `VITE_*`، وتقسيم الشيفرة وتوسيم الأصول ببصمات التجزئة، وتكوين ترويسات التخزين المؤقت غير القابل للتغيير وخط أنابيب CI.",
    summaryEn:
      "Shipping production Vue 3.5 builds by mastering Vite bundling, strict SFC template type-checking with `vue-tsc --noEmit`, safe environment variable handling (never placing secrets in `VITE_*`), code splitting and content-hashed assets, immutable cache headers, and ESLint/Prettier CI pipelines.",
    duration: "105 دقيقة",
    source: "https://vite.dev/guide/build.html",
    prerequisitesAr: [
      "معرفة ببنية مشروع Vue 3 + TypeScript + Vite وملفات `package.json` و`tsconfig.json`.",
      "فهم التوجيه الكسول (`Lazy Routes`) في Vue Router 4 واستيرادات ES Modules الديناميكية (`import()`).",
      "إلمام أساسي بآلية عمل HTTP Caching وخطوط التكامل المستمر (`CI Pipelines`).",
    ],
    prerequisitesEn: [
      "Familiarity with Vue 3 + TypeScript + Vite project structure, `package.json`, and `tsconfig.json`.",
      "Understanding of dynamic `import()` lazy routes in Vue Router 4.",
      "Basic understanding of HTTP caching headers and continuous integration (CI) workflows.",
    ],
    objectivesAr: [
      "التفريق بدقة بين عمل Vite أثناء التطوير والبناء (حذف الأنواع فقط) وبين دور `vue-tsc --noEmit` في تدقيق شيفرة وقوالب `.vue` بالكامل.",
      "تطبيق سياسة أمان صارمة لمتغيرات البيئة `VITE_*` وفهم سبب انكشافها الكامل داخل حزمة المتصفح وعدم جواز وضع أي أسرار فيها.",
      "تصميم استراتيجية تقسيم شيفرة (`Code Splitting`) وتوسيم الأصول ببصمات المحتوى (`Content Hashing`) لتحسين زمن التحميل الأولي.",
      "إعداد ترويسات تخزين مؤقت إنتاجية تجمع بين `Cache-Control: public, max-age=31536000, immutable` للأصول الموسومة و`no-cache` لملف `index.html`.",
      "بناء خط أنابيب CI متكامل يشغّل `lint` و`format:check` و`vue-tsc --noEmit` و`vitest` و`vite build` قبل أي دمج أو نشر.",
    ],
    objectivesEn: [
      "Distinguish Vite's type-stripping build step from full SFC script + template type-checking with `vue-tsc --noEmit`.",
      "Enforce strict `VITE_*` environment variable hygiene, understanding why client env vars are statically inlined into public JavaScript bundles.",
      "Configure code splitting (`import()`, `manualChunks`) and content-hashed assets to keep initial payloads lean.",
      "Pair immutable long-term caching headers on hashed assets with revalidated `index.html` responses for atomic deployments.",
      "Assemble a deterministic CI pipeline running ESLint, Prettier checks, `vue-tsc --noEmit`, Vitest, and `vite build`.",
    ],
    explanationAr: [
      "يرتكز أداء التطوير الخاطف في **Vite** على استخدام وحدات ES الأصلية في المتصفح مع مترجمات سريعة مثل `esbuild` أو `oxc` لإزالة تعريفات TypeScript فقط دون إجراء فحص أنواع كامل (`Type Checking`). عند تشغيل `vite build` وحده، ستنجح الحزمة في البناء حتى لو كانت هناك أخطاء نوع جسيمة داخل `<template>` أو `<script setup>`! لذلك يفرض كل مشروع Vue 3 احترافي تشغيل **`vue-tsc --noEmit`** كخطوة إلزامية قبل البناء وفي CI؛ فهي الأداة الوحيدة التي تتحقق من تطابق الخصائص (`props`) والأحداث (`emits`) والمراجع (`slots`) داخل ملفات `.vue` بدقة مساوية لـTypeScript.",
      "من أكثر الثغرات الأمنية شيوعًا في مشاريع الواجهات الأمامية إساءة فهم ملفات `.env`. يقوم Vite باستبدال كل تعبير `import.meta.env.VITE_*` حرفيًا بقيمته النصية داخل ملفات JavaScript النهائية المرسلة إلى كل متصفح. هذا يعني أن **أي متغير يبدأ بـ`VITE_` هو قيمة عامة مكشوفة للعالم** يمكن لأي شخص قراءتها عبر DevTools أو `curl`. لذا تُحصر متغيرات `VITE_*` في إعدادات عامة غير حساسة مثل عنوان API العام أو مفتاح تتبّع عام، بينما تبقى مفاتيح API السرية وكلمات مرور قواعد البيانات ومفاتيح التوقيع حصريًا على الخادم الخلفي.",
      "في مرحلة البناء للإنتاج، يجمع Vite الحزمة عبر Rollup ويولّد أصولًا بأسماء تحمل بصمة المحتوى (`app-9f4c2a1b.js` و`app-3d8e1c0a.css`). عند دمج هذه البصمات مع التحميل الكسول للمسارات (`() => import(...)`) وتقسيم الحزم المدروس، ينزّل المتصفح الشيفرة اللازمة للصفحة الحالية فقط بدل تنزيل التطبيق بأكمله في الطلب الأول.",
      "وتكتمل منظومة الإنتاج بربط بصمات الأصول بترويسات **HTTP Caching** الصحيحة وخط أنابيب **CI** آلي: تُقدَّم الأصول الموسومة تحت `/assets/*` بترويسة `Cache-Control: public, max-age=31536000, immutable` لتُخزَّن لمدة عام دون إعادة تحقق، بينما يُقدَّم `index.html` بترويسة `Cache-Control: no-cache` ليحصل المستخدم فورًا على أحدث قائمة بصمات بعد كل نشر. وبوضع ESLint وPrettier و`vue-tsc --noEmit` والاختبارات وبناء Vite داخل بوابة CI، تُمنع الأخطاء البصرية والأمنية والنوعية من الوصول إلى الإنتاج.",
    ],
    explanationEn: [
      'Vite delivers near-instant dev startup and fast production bundling by delegating TypeScript transpilation to fast type-stripping engines (`esbuild` / `oxc`) without running the TypeScript type checker. Consequently, running `vite build` alone will happily emit a bundle even when `<template>` bindings or `defineProps` contracts contain type errors! Production Vue 3 repositories therefore require **`vue-tsc --noEmit`** as a mandatory gate before bundling and inside CI, validating both `<script setup lang="ts">` and SFC templates end to end.',
      "One of the most dangerous frontend security mistakes is misunderstanding `.env` files. During build, Vite statically replaces every `import.meta.env.VITE_*` reference with its literal string value directly inside the shipped JavaScript bundle. Every `VITE_*` variable is **100% public client data** readable by anyone via DevTools or `curl`. Only non-sensitive public configuration (such as the public API origin or feature flags) belongs in `VITE_*`; secrets, private API keys, signing keys, and database credentials must live exclusively on the backend.",
      "For production output, Vite runs Rollup to tree-shake unused exports, minify code, split lazy routes via dynamic `import()`, and fingerprint emitted files with content hashes (such as `assets/exam-runner-9f4c2a1b.js`). Combined with deliberate chunk splitting, users download only the code needed for their active route rather than paying for admin or analytics screens up front.",
      "Finally, asset hashing unlocks optimal **HTTP caching** paired with an automated **CI pipeline**: hashed files under `/assets/*` are served with `Cache-Control: public, max-age=31536000, immutable`, while `index.html` is served with `Cache-Control: no-cache` so browsers always discover newly deployed chunk hashes immediately. Gating every pull request on ESLint, Prettier, `vue-tsc --noEmit`, Vitest, and `vite build` makes regressions catchable before release.",
    ],
    sections: [
      {
        title: {
          ar: "تدقيق الأنواع الشامل بـ`vue-tsc --noEmit` وإعداد `tsconfig` الصارم",
          en: "Full SFC type-checking with `vue-tsc --noEmit` and strict `tsconfig`",
        },
        paragraphs: {
          ar: [
            'يعتمد تدقيق ملفات `.vue` على حزمة `vue-tsc` (المبنية على محرك Volar) التي تحلل كتل `<script setup lang="ts">` والقوالب `<template>` معًا. عند تفعيل `"strict": true` و`"noUncheckedIndexedAccess": true` و`"vueCompilerOptions": { "strictTemplates": true }`، يكشف `vue-tsc --noEmit` فورًا عن تمرير `prop` غير معرّف، أو نسيان خاصية مطلوبة، أو استدعاء حدث بغير نوعه الصحيح، أو الوصول العشوائي إلى عنصر مصفوفة قد يكون `undefined`.',
            "لاحظ أن الأمر `build` في `package.json` يجب أن يشغّل `vue-tsc --noEmit && vite build` بالتسلسل (وليس `vite build` وحده)، بحيث يتوقف البناء فورًا إذا وُجد خطأ نوع واحد في أي مكوّن أو قالب.",
          ],
          en: [
            'Checking `.vue` single-file components requires `vue-tsc` (powered by Volar), which analyzes `<script setup lang="ts">` and `<template>` expressions together. Enabling `"strict": true`, `"noUncheckedIndexedAccess": true`, and `"vueCompilerOptions": { "strictTemplates": true }` catches misspelled props, missing required attributes, wrong emit payloads, and unsafe array indexing before a bundle is even generated.',
            "Wire your `package.json` scripts so `type-check` runs `vue-tsc --noEmit` and `build` runs `vue-tsc --noEmit && vite build`—ensuring type failures block production artifacts every time.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// package.json scripts (conceptual TypeScript/JSON reference)
export const recommendedScripts = {
  dev: "vite",
  "type-check": "vue-tsc --noEmit",
  lint: "eslint . --max-warnings=0",
  "format:check": "prettier --check .",
  test: "vitest run",
  build: "vue-tsc --noEmit && vite build",
  preview: "vite preview --strictPort",
} as const;

// tsconfig.app.json key compiler options
export const recommendedTsConfig = {
  compilerOptions: {
    strict: true,
    noUncheckedIndexedAccess: true,
    noUnusedLocals: true,
    noUnusedParameters: true,
    isolatedModules: true,
    verbatimModuleSyntax: true,
    noEmit: true,
  },
  vueCompilerOptions: {
    strictTemplates: true,
  },
} as const;`,
          explanation: {
            ar: "تضمن خيارات `strictTemplates` و`verbatimModuleSyntax` و`--max-warnings=0` أعلى مستوى انضباط لأنواع القوالب واستيرادات TypeScript في كل عملية بناء.",
            en: "`strictTemplates`, `verbatimModuleSyntax`, and `--max-warnings=0` enforce rigorous template typing and clean builds across the entire repository.",
          },
          expectedOutput: `$ pnpm type-check
✓ vue-tsc --noEmit completed with 0 errors across all .ts and .vue files.`,
        },
      },
      {
        title: {
          ar: "إدارة متغيرات البيئة `VITE_*` وتحقق الإقلاع الآمن",
          en: "Typed `VITE_*` environment variables and safe startup validation",
        },
        paragraphs: {
          ar: [
            "يعرض Vite فقط المتغيرات التي تبدأ بالبادئة `VITE_` داخل `import.meta.env` كإجراء وقائي يمنع التضمين العرضي لمتغيرات نظام التشغيل. ومع ذلك، يظل هذا مجرد حاجز ضد التسريب غير المقصود: أي قيمة تكتبها أنت بعد `VITE_` ستُدمج نصيًا داخل حزمة المتصفح العامة. كما يجب حفظ ملف `.env.example` فقط في Git بقيم توضيحية خالية من الأسرار، وإضافة `.env.local` و`.env.*.local` إلى `.gitignore`.",
            "لتجنّب أخطاء الإعداد الصامتة عند النشر (مثل نسيان ضبط `VITE_API_BASE_URL` في بيئة الإنتاج)، أنشئ وحدة `src/shared/config/env.ts` تتحقق من وجود القيم العامة وصحة تنسيقها مرة واحدة عند إقلاع التطبيق، مع تعريف أنواعها في `src/env.d.ts`.",
          ],
          en: [
            "Vite only exposes variables prefixed with `VITE_` on `import.meta.env` to avoid accidentally leaking host OS variables into client bundles. Still, anything you place under `VITE_` is baked verbatim into public JavaScript. Commit only `.env.example` with non-secret placeholder values, and keep `.env.local` and `.env.*.local` ignored in `.gitignore`.",
            "To catch misconfigured deployments immediately instead of failing on the first API call, centralize client config parsing in `src/shared/config/env.ts` and type `ImportMetaEnv` in `src/env.d.ts`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/env.d.ts
/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_APP_LOCALE_DEFAULT: "ar" | "en";
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}

// src/shared/config/env.ts
export interface PublicAppConfig {
  readonly apiBaseUrl: string;
  readonly defaultLocale: "ar" | "en";
}

export function loadPublicConfig(
  rawEnv: Partial<Record<string, string>> = import.meta.env,
): PublicAppConfig {
  const apiBaseUrl = rawEnv.VITE_API_BASE_URL?.trim() ?? "";
  if (!/^https?:\\/\\//.test(apiBaseUrl)) {
    throw new Error("Missing or invalid public VITE_API_BASE_URL configuration.");
  }

  const locale = rawEnv.VITE_APP_LOCALE_DEFAULT === "en" ? "en" : "ar";
  return Object.freeze({
    apiBaseUrl: apiBaseUrl.replace(/\\/+$/, ""),
    defaultLocale: locale,
  });
}`,
          explanation: {
            ar: "نوثّق فقط المتغيرات العامة في `ImportMetaEnv`، ونتحقق من صيغة `VITE_API_BASE_URL` عند الإقلاع، ونجمّد كائن الإعدادات بـ`Object.freeze` لمنع تعديله عرضيًا.",
            en: "Only public variables are typed in `ImportMetaEnv`, `VITE_API_BASE_URL` is validated at startup, and the resulting config object is frozen against accidental mutation.",
          },
          expectedOutput: `VITE_API_BASE_URL="https://api.example.edu/" -> { apiBaseUrl: "https://api.example.edu", defaultLocale: "ar" }
Missing URL -> throws Error("Missing or invalid public VITE_API_BASE_URL configuration.")`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني حرج: لا تضع أي سرّ إطلاقًا في متغيرات `VITE_*`",
            en: "Critical security warning: NEVER put secrets in `VITE_*` env vars",
          },
          body: {
            ar: "يقوم Vite باستبدال `import.meta.env.VITE_*` بنصه الحرفي داخل ملفات `.js` المنشورة في `dist/assets/`. أي مفتاح API سري أو سرّ JWT أو كلمة مرور قاعدة بيانات توضع في `VITE_*` تصبح مكشوفة فورًا لكل زائر وأدوات الفحص الآلي. أبقِ جميع الأسرار على الخادم الخلفي، واجعل الواجهة تتواصل مع Backend يضيف المفاتيح السرية من جانبه أو يستخدم جلسات `HttpOnly` محمية بـCSRF.",
            en: "Vite statically inlines every `import.meta.env.VITE_*` value as plain text inside `dist/assets/*.js`. Any private API key, signing secret, or database credential placed in `VITE_*` is immediately exposed to every browser and automated scraper. Keep all secrets strictly server-side and proxy privileged calls through your backend with `HttpOnly` cookies and CSRF protection.",
          },
        },
      },
      {
        title: {
          ar: "تقسيم الشيفرة، بصمات الأصول، وترويسات التخزين المؤقت غير القابل للتغيير",
          en: "Code splitting, content-hashed assets, and immutable caching headers",
        },
        paragraphs: {
          ar: [
            "يؤثر حجم حزمة JavaScript الابتدائية مباشرةً في زمن التفاعل الأولي (`INP` و`LCP`) خاصةً على الشبكات الخلوية. يوفّر Vite تقسيم الشيفرة تلقائيًا لكل مسار كسول (`() => import('@/features/exams/...')`)، ويمكن تحسين استقرار الذاكرة المؤقتة عبر تجميع مكتبات الإطار الأساسية (`vue` و`vue-router` و`pinia`) في حزمة `vendor` مستقلة لا يتغير hash اسمها عندما تعدّل شيفرة المزايا اليومية.",
            "يعتمد النشر الذري الخالي من تعارض النسخ على زوجين متكاملين من ترويسات HTTP: أولًا، ملفات `/assets/*` الموسومة ببصمة محتوى تحصل على `Cache-Control: public, max-age=31536000, immutable`؛ ثانيًا، ملف `index.html` (الذي يشير إلى أسماء الحزم الحالية) يحصل على `Cache-Control: no-cache` (أو `max-age=0, must-revalidate`) حتى لا يحتفظ المتصفح بنسخة HTML قديمة تشير إلى حزم محذوفة بعد النشر.",
          ],
          en: [
            "Initial JavaScript bundle size directly impacts startup latency (`LCP` and `INP`), especially on mobile networks. Vite automatically splits every dynamic `import()` route chunk, and grouping stable framework dependencies (`vue`, `vue-router`, `pinia`) into a dedicated chunk keeps their content hash unchanged across routine feature deploys.",
            "Zero-downtime frontend caching depends on two complementary HTTP headers: content-hashed files under `/assets/*` receive `Cache-Control: public, max-age=31536000, immutable`, whereas `index.html` receives `Cache-Control: no-cache` so browsers always revalidate the entry document and immediately pick up newly hashed assets.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// vite.config.ts
import { fileURLToPath, URL } from "node:url";
import { defineConfig } from "vite";
import vue from "@vitejs/plugin-vue";

export default defineConfig({
  plugins: [vue()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
  build: {
    target: "es2022",
    sourcemap: "hidden", // Emit maps for server-side error tracking without exposing public source URLs
    rollupOptions: {
      output: {
        // Explicit content hashes guarantee cache busting on every byte change
        entryFileNames: "assets/[name]-[hash].js",
        chunkFileNames: "assets/[name]-[hash].js",
        assetFileNames: "assets/[name]-[hash][extname]",
        manualChunks(id) {
          if (id.includes("node_modules/vue") || id.includes("node_modules/pinia")) {
            return "vue-vendor";
          }
          return undefined;
        },
      },
    },
  },
});`,
          explanation: {
            ar: 'تضبط الإعدادات بصمة `[hash]` صريحة لكل ملف، وتفصل حزمة `vue-vendor` لثبات التخزين المؤقت، وتستخدم `sourcemap: "hidden"` لرفع الخرائط لخدمة المراقبة دون كشف الشيفرة المصدرية في المتصفح العام.',
            en: 'Explicit `[hash]` filenames enable immutable caching, `vue-vendor` keeps framework chunks cache-stable across feature deploys, and `sourcemap: "hidden"` produces maps for private error tracking without exposing public `sourceMappingURL` comments.',
          },
          expectedOutput: `dist/
├── index.html                        (Cache-Control: no-cache)
└── assets/
    ├── index-7a4f9b2c.js             (Cache-Control: public, max-age=31536000, immutable)
    ├── vue-vendor-c18e2d4a.js        (Cache-Control: public, max-age=31536000, immutable)
    └── exam-portal-4b90f1e3.js       (lazy chunk loaded only on /exams/*)`,
        },
        table: {
          title: {
            ar: "سياسة ترويسات التخزين المؤقت الموصى بها لمخرجات Vite",
            en: "Recommended HTTP caching policy for Vite production outputs",
          },
          headers: {
            ar: ["المسار / الملف", "ترويسة `Cache-Control`", "السبب"],
            en: ["Path / Asset", "`Cache-Control` header", "Rationale"],
          },
          rows: [
            {
              cellsAr: [
                "`/assets/*` (JS / CSS / خطوط ببصمة `[hash]`)",
                "`public, max-age=31536000, immutable`",
                "يتغير اسم الملف فور تغيّر أي بايت، فلا حاجة لإعادة التحقق أبدًا.",
              ],
              cellsEn: [
                "`/assets/*` (content-hashed JS / CSS / fonts)",
                "`public, max-age=31536000, immutable`",
                "Any byte change creates a new filename, so browsers can cache safely for 1 year.",
              ],
            },
            {
              cellsAr: [
                "`/index.html`",
                "`no-cache`",
                "يجبر المتصفح على التحقق عبر ETag ليحصل فورًا على أسماء الحزم الجديدة بعد النشر.",
              ],
              cellsEn: [
                "`/index.html`",
                "`no-cache`",
                "Forces ETag revalidation so clients always load the newest hashed asset manifest.",
              ],
            },
            {
              cellsAr: [
                "`/api/*` (بيانات مستخدم مصادَق)",
                "`private, no-store`",
                "يمنع الـCDN والوكلاء المشتركين من تخزين بيانات شخصية أو نتائج اختبارات خاصة.",
              ],
              cellsEn: [
                "`/api/*` (authenticated user payloads)",
                "`private, no-store`",
                "Prevents CDNs and shared proxies from caching private user or exam data.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خط أنابيب CI للتحقق من ESLint وPrettier و`vue-tsc` والبناء",
          en: "Automated CI pipeline for ESLint, Prettier, `vue-tsc`, tests, and build",
        },
        paragraphs: {
          ar: [
            "لا تكفي القواعد المكتوبة في وثائق المشروع ما لم تتحول إلى بوابات آلية تُنفَّذ عند كل Pull Request. يشغّل خط أنابيب CI القياسي لمشروع Vue 3 الخطوات بترتيب تصاعدي في التكلفة الزمنية: تثبيت التبعيات المقفلة عبر `pnpm install --frozen-lockfile`، ثم التحقق من التنسيق (`prettier --check`)، ثم فحص جودة الشيفرة وحدود المعمارية (`eslint --max-warnings=0`)، ثم فحص الأنواع (`vue-tsc --noEmit`)، ثم اختبارات Vitest، وأخيرًا `vite build`.",
            "يضمن الخيار `--frozen-lockfile` تطابق شجرة التبعيات بالضبط بين أجهزة المطورين وخادم البناء ويقلل مخاطر هجمات سلسلة التوريد، كما يمكن إضافة خطوة فحص ميزانية حجم الحزمة (`Bundle Budget`) لتنبيه الفريق إذا قفز حجم الحزمة الابتدائية بسبب إضافة مكتبة ثقيلة غير مبررة.",
          ],
          en: [
            "Engineering standards only hold when enforced automatically on every pull request. A disciplined Vue 3 CI pipeline runs checks from fastest to slowest: deterministic install via `pnpm install --frozen-lockfile`, formatting check (`prettier --check`), linting (`eslint --max-warnings=0`), full SFC type-checking (`vue-tsc --noEmit`), Vitest test suite, and finally `vite build`.",
            "Using `--frozen-lockfile` guarantees identical dependency trees across developer laptops and CI runners while strengthening supply-chain integrity. Teams can also assert bundle size budgets on `dist/assets/*.js` so accidental heavy imports are caught during code review.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Representative CI workflow steps (modeled as typed pipeline manifest)
export interface CiStage {
  name: string;
  command: string;
  catches: string;
}

export const vueProductionCiPipeline: readonly CiStage[] = [
  {
    name: "Install locked dependencies",
    command: "pnpm install --frozen-lockfile",
    catches: "Lockfile drift and unexpected transitive package upgrades",
  },
  {
    name: "Formatting verification",
    command: "pnpm format:check",
    catches: "Inconsistent Prettier formatting across .vue and .ts files",
  },
  {
    name: "Static analysis & boundary rules",
    command: "pnpm lint",
    catches: "Vue anti-patterns, unused vars, and forbidden cross-feature imports",
  },
  {
    name: "Strict SFC type checking",
    command: "pnpm type-check",
    catches: "Template prop/emit mismatches and TypeScript strict errors via vue-tsc",
  },
  {
    name: "Unit & component test suite",
    command: "pnpm test",
    catches: "Behavioral regressions in stores, composables, and UI accessibility",
  },
  {
    name: "Production bundle verification",
    command: "pnpm build",
    catches: "Rollup bundling errors, broken asset imports, and chunk bloat",
  },
];`,
          explanation: {
            ar: "تسلسل المراحل من الأسرع للأبطأ يعطي المطور تغذية راجعة فورية ويضمن عدم نشر أي حزمة تفشل في أحد الفحوص الخمسة.",
            en: "Ordering stages from fastest to heaviest gives rapid developer feedback and blocks deployment if any quality or type gate fails.",
          },
          expectedOutput: `CI summary:
1. pnpm install --frozen-lockfile  -> PASS
2. pnpm format:check               -> PASS
3. pnpm lint                       -> PASS (0 warnings)
4. pnpm type-check (vue-tsc)       -> PASS (0 errors)
5. pnpm test (vitest)              -> PASS
6. pnpm build (vite)               -> PASS (dist/ emitted)`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `vite build` وحده وظنّ أنه يفحص أنواع TypeScript",
          en: "Assuming `vite build` performs TypeScript type checking",
        },
        body: {
          ar: "يزيل Vite تعريفات TypeScript فقط للسرعة ولا يفحص صحة الأنواع في القوالب أو السكربتات. تشغيل `vite build` دون `vue-tsc --noEmit` يسمح بوصول أخطاء خصائص وأحداث محققة إلى الإنتاج.",
          en: "Vite strips TypeScript syntax for speed without running the type checker. Shipping `vite build` without `vue-tsc --noEmit` lets broken template bindings and mismatched prop types slip into production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تطبيق `max-age=31536000, immutable` على `index.html` نفسه",
          en: "Applying `immutable` long-term caching to `index.html`",
        },
        body: {
          ar: "إذا خُزّن `index.html` لعام كامل في المتصفح، سيظل المستخدم يطلب أسماء حزم قديمة (`assets/index-oldhash.js`) حُذفت في النشر الجديد فتظهر شاشة بيضاء. خصص `immutable` لملفات `/assets/*` الموسومة فقط وأبقِ `index.html` على `no-cache`.",
          en: "Caching `index.html` with `immutable` traps returning users on stale HTML referencing deleted chunk hashes, resulting in blank-screen 404 errors. Reserve `immutable` strictly for hashed `/assets/*` files and serve `index.html` with `no-cache`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حارس فحص متغيرات البيئة العامة ورفض الأسرار",
          en: "Exercise 1: Build a public env validator that rejects misconfigured URLs",
        },
        prompt: {
          ar: "اكتب دالة `parseClientEnv(env)` تتحقق من `VITE_API_BASE_URL` (يجب أن يكون `https://` في الإنتاج أو `http://localhost` في التطوير) وتتحقق من عدم وجود أي مفتاح يحتوي على كلمات حساسة مثل `SECRET` أو `PRIVATE_KEY` داخل `VITE_*`.",
          en: "Write `parseClientEnv(env)` that validates `VITE_API_BASE_URL` (`https://` in production or `http://localhost` in dev) and fails fast if any `VITE_*` key name contains `SECRET`, `PASSWORD`, or `PRIVATE_KEY`.",
        },
        requirements: {
          ar: [
            "فحص جميع مفاتيح الكائن التي تبدأ بـ`VITE_` ورمي خطأ صريح إذا احتوى اسم المفتاح على `SECRET` أو `PASSWORD` أو `PRIVATE_KEY`.",
            "قبول `https://` دائمًا، والسماح بـ`http://localhost` فقط عندما يكون `isProd === false`.",
            "إرجاع كائن إعدادات مجمّد (`Object.freeze`) مع إزالة الشرطة المائلة الختامية من `apiBaseUrl`.",
          ],
          en: [
            "Inspect all `VITE_*` keys and throw immediately if any key name includes `SECRET`, `PASSWORD`, or `PRIVATE_KEY`.",
            "Require `https://` in production (`isProd === true`), allowing `http://localhost` only in local development.",
            "Return a frozen config object with trailing slashes trimmed from `apiBaseUrl`.",
          ],
        },
        hint: {
          ar: "استخدم `new URL(rawUrl)` للتحقق من صحة البروتوكول واسم المضيف بدل التعبيرات النمطية الهشة.",
          en: "Parse the URL with `new URL(rawUrl)` to inspect `protocol` and `hostname` cleanly instead of fragile regexes.",
        },
        solution: {
          language: "typescript",
          code: `export interface ValidatedClientEnv {
  readonly apiBaseUrl: string;
}

const FORBIDDEN_KEY_PATTERN = /(SECRET|PASSWORD|PRIVATE_KEY|TOKEN)/i;

export function parseClientEnv(
  env: Record<string, string | undefined>,
  isProd: boolean,
): ValidatedClientEnv {
  for (const key of Object.keys(env)) {
    if (key.startsWith("VITE_") && FORBIDDEN_KEY_PATTERN.test(key)) {
      throw new Error(
        \`Security violation: "\${key}" looks sensitive and must never be exposed in VITE_*.\`,
      );
    }
  }

  const rawUrl = env.VITE_API_BASE_URL?.trim();
  if (!rawUrl) {
    throw new Error("Missing VITE_API_BASE_URL.");
  }

  const parsed = new URL(rawUrl);
  const isLocalDev =
    !isProd &&
    parsed.protocol === "http:" &&
    (parsed.hostname === "localhost" || parsed.hostname === "127.0.0.1");

  if (parsed.protocol !== "https:" && !isLocalDev) {
    throw new Error("VITE_API_BASE_URL must use https:// in production.");
  }

  return Object.freeze({
    apiBaseUrl: parsed.origin + parsed.pathname.replace(/\\/+$/, ""),
  });
}`,
          explanation: {
            ar: "تحمي الدالة التطبيق على مستويين: تمنع تسريب مفاتيح سرية بأسماء `VITE_*`، وتفرض بروتوكول `https://` في الإنتاج.",
            en: "This guard enforces both secret hygiene on `VITE_*` key names and strict HTTPS transport in production builds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعداد تقسيم حزم ذكي لمسارات بوابة تعليمية في `vite.config.ts`",
          en: "Exercise 2: Configure route-based chunk splitting in `vite.config.ts`",
        },
        prompt: {
          ar: "اكتب دالة `resolveManualChunk(id: string)` مناسبة لخيار `build.rollupOptions.output.manualChunks` تفصل حزمة إطار Vue (`vue`, `vue-router`, `pinia`) عن حزمة الرسوم البيانية الثقيلة (`chart.js`) وتترك شيفرة المزايا للتقسيم التلقائي عبر المسارات الكسولة.",
          en: "Implement `resolveManualChunk(id: string)` for `build.rollupOptions.output.manualChunks` that isolates core Vue ecosystem packages (`vue`, `vue-router`, `pinia`) and heavy charting libraries (`chart.js`) while leaving feature routes to Vite's automatic dynamic-import splitting.",
        },
        requirements: {
          ar: [
            "معالجة مسارات `node_modules` على كلٍّ من Linux وWindows عبر توحيد الفواصل (`replace(/\\\\/g, '/')`).",
            "إرجاع `'vue-core'` لمكتبات `vue` و`@vue/` و`vue-router` و`pinia`، وإرجاع `'charts'` لمكتبة `chart.js`.",
            "إرجاع `undefined` لبقية الملفات حتى لا ندمج مسارات كسولة في حزمة واحدة ضخمة.",
          ],
          en: [
            "Normalize path separators (`replace(/\\\\/g, '/')`) so chunk matching works identically on Linux, macOS, and Windows.",
            "Return `'vue-core'` for `vue`, `@vue/`, `vue-router`, and `pinia`, and `'charts'` for `chart.js`.",
            "Return `undefined` for application modules so lazy routes keep their own per-route chunks.",
          ],
        },
        hint: {
          ar: "افحص وجود `'/node_modules/'` أولًا ثم استخدم مسارات محددة مثل `'/node_modules/pinia/'` حتى لا تتطابق حزم أخرى تحمل كلمة `vue` بالصدفة.",
          en: "Check for `'/node_modules/'` first and match full package folder segments like `'/node_modules/pinia/'` to avoid accidental substring collisions.",
        },
        solution: {
          language: "typescript",
          code: `export function resolveManualChunk(rawId: string): string | undefined {
  const id = rawId.replace(/\\\\/g, "/");
  if (!id.includes("/node_modules/")) {
    return undefined;
  }

  const vueCorePackages = [
    "/node_modules/vue/",
    "/node_modules/@vue/",
    "/node_modules/vue-router/",
    "/node_modules/pinia/",
  ];

  if (vueCorePackages.some((pkg) => id.includes(pkg))) {
    return "vue-core";
  }

  if (id.includes("/node_modules/chart.js/")) {
    return "charts";
  }

  return undefined;
}`,
          explanation: {
            ar: "توحيد الفواصل ومطابقة مجلد الحزمة الكامل يضمن تقسيمًا متسقًا عبر أنظمة التشغيل دون سحب شيفرة المسارات الكسولة إلى الحزمة الابتدائية.",
            en: "Normalizing slashes and matching full package directory segments yields deterministic vendor chunks across platforms without collapsing lazy feature chunks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`vite build` يزيل الأنواع فقط ولا يدقّقها؛ لذا يجب تشغيل `vue-tsc --noEmit` قبل كل بناء وفي كل عملية CI.",
      "كل متغير يبدأ بـ`VITE_` يُضمَّن نصيًا في حزمة المتصفح العامة؛ لا تضع فيه أبدًا أسرارًا أو مفاتيح خاصة أو كلمات مرور.",
      "الجمع بين المسارات الكسولة (`import()`) وفصل حزم `vendor` وتوسيم الأصول بـ`[hash]` يقلل زمن التحميل الأولي ويزيد فعالية الذاكرة المؤقتة.",
      "قدّم `/assets/*` الموسومة بترويسة `public, max-age=31536000, immutable` وأبقِ `index.html` على `no-cache` لنشر ذري خالٍ من أخطاء 404.",
      "بوابة CI الجيدة تجمع `pnpm install --frozen-lockfile` و`format:check` و`lint` و`vue-tsc --noEmit` و`vitest` و`vite build`.",
    ],
    takeawaysEn: [
      "`vite build` only strips types; always pair it with `vue-tsc --noEmit` locally and in CI to type-check `<script setup>` and `<template>`.",
      "Every `VITE_*` variable is statically inlined into public client JavaScript—never place secrets, tokens, or credentials there.",
      "Dynamic `import()` routes, intentional vendor chunks, and `[hash]` filenames keep initial bundles lean and cache-stable.",
      "Serve hashed `/assets/*` with `public, max-age=31536000, immutable` and `index.html` with `no-cache` for safe atomic deploys.",
      "Gate pull requests on `--frozen-lockfile`, Prettier, ESLint, `vue-tsc --noEmit`, Vitest, and `vite build`.",
    ],
    glossary: [
      {
        term: "vue-tsc",
        definition: {
          ar: "أداة سطر الأوامر الرسمية لفحص أنواع TypeScript داخل ملفات `.vue` (القالب والسكربت معًا) باستخدام محرك Volar.",
          en: 'The official CLI type-checker for Vue SFCs, validating both `<script setup lang="ts">` and `<template>` bindings via Volar.',
        },
      },
      {
        term: "Static Env Replacement (`VITE_*`)",
        definition: {
          ar: "استبدال تعبيرات `import.meta.env.VITE_*` بقيمها النصية وقت البناء داخل ملفات JavaScript العامة المرسلة للمتصفح.",
          en: "Build-time literal replacement of `import.meta.env.VITE_*` references inside shipped client JavaScript bundles.",
        },
      },
      {
        term: "Content Hashing",
        definition: {
          ar: "إلحاق بصمة تشفيرية مشتقة من محتوى الملف باسمه (مثل `app-9f4c2a1b.js`) لتمكين التخزين المؤقت طويل الأمد وإبطال النسخ القديمة تلقائيًا.",
          en: "Appending a hash derived from file contents to emitted asset names (e.g., `app-9f4c2a1b.js`) to enable safe long-term caching and instant cache busting.",
        },
      },
      {
        term: "Immutable Cache Header",
        definition: {
          ar: "توجيه `Cache-Control: public, max-age=31536000, immutable` الذي يخبر المتصفح أن الملف الموسوم لن يتغير أبدًا فلا داعي لإعادة طلبه.",
          en: "The `Cache-Control: public, max-age=31536000, immutable` directive instructing browsers never to revalidate a content-hashed asset.",
        },
      },
      {
        term: "Hidden Source Map",
        definition: {
          ar: "خريطة شيفرة تُولَّد لرفعها إلى أداة تتبع الأخطاء على الخادم دون إدراج رابطها داخل ملفات الإنتاج العامة.",
          en: "A generated source map intended for private error-tracking upload without emitting a public `sourceMappingURL` comment in shipped JS.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, ref } from "vue";

interface BuildCheck {
  id: string;
  label: string;
  command: string;
  passed: boolean;
}

const checks = ref<BuildCheck[]>([
  { id: "format", label: "فحص التنسيق (Prettier)", command: "pnpm format:check", passed: true },
  { id: "lint", label: "التحليل الساكن (ESLint)", command: "pnpm lint", passed: true },
  { id: "types", label: "تدقيق قوالب Vue (vue-tsc)", command: "pnpm type-check", passed: true },
  { id: "tests", label: "اختبارات Vitest", command: "pnpm test", passed: true },
  { id: "build", label: "حزمة الإنتاج (Vite)", command: "pnpm build", passed: true },
]);

const readyForDeploy = computed(() => checks.value.every((step) => step.passed));

function toggleCheck(id: string) {
  const item = checks.value.find((step) => step.id === id);
  if (item) item.passed = !item.passed;
}
</script>

<template>
  <section class="ci-gate">
    <h2>بوابة تجهيز الإنتاج (CI Gate)</h2>
    <ul>
      <li v-for="step in checks" :key="step.id">
        <label>
          <input
            type="checkbox"
            :checked="step.passed"
            @change="toggleCheck(step.id)"
          />
          <strong>{{ step.label }}</strong> — <code>{{ step.command }}</code>
        </label>
      </li>
    </ul>
    <p role="status">
      {{ readyForDeploy ? "جميع البوابات ناجحة: جاهز للنشر." : "النشر محجوب حتى تنجح جميع الفحوص." }}
    </p>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "لماذا لا يجوز وضع مفتاح API سري داخل متغير بيئة باسم `VITE_PAYMENT_SECRET`؟",
        questionEn:
          "Why must a secret API key NEVER be placed in an environment variable named `VITE_PAYMENT_SECRET`?",
        optionsAr: [
          "لأن Vite يتجاهل جميع المتغيرات التي تحتوي على كلمة `SECRET`.",
          "لأن Vite يضمّن كل متغير `VITE_*` نصيًا داخل حزمة JavaScript العامة المرسلة إلى المتصفح فيصبح مكشوفًا للجميع.",
          "لأن `vue-tsc` يمنع ترجمة أي ملف يقرأ `import.meta.env`.",
          "لأن المتصفح يحذف متغيرات البيئة تلقائيًا عند استخدام HTTPS.",
        ],
        optionsEn: [
          "Because Vite silently ignores variables containing the word `SECRET`.",
          "Because Vite statically inlines every `VITE_*` variable into the public client JavaScript bundle where anyone can read it.",
          "Because `vue-tsc` refuses to compile any file reading `import.meta.env`.",
          "Because browsers automatically delete env variables over HTTPS.",
        ],
        answer: 1,
        explanationAr:
          "كل متغير يبدأ بـ`VITE_` يُستبدل بقيمته الحرفية في ملفات JS المنشورة في `dist/assets/`، لذا يجب إبقاء الأسرار على الخادم الخلفي فقط.",
        explanationEn:
          "Every `VITE_*` variable is replaced literally inside shipped `dist/assets/*.js` files; all secrets must remain strictly server-side.",
      },
      {
        questionAr:
          "ما الدور الذي يؤديه الأمر `vue-tsc --noEmit` ولا يؤديه `vite build` وحده؟",
        questionEn:
          "What does `vue-tsc --noEmit` perform that `vite build` alone does not?",
        optionsAr: [
          "ضغط الصور وتصغير ملفات CSS.",
          "توليد أسماء ملفات ببصمات `[hash]`.",
          'إجراء فحص أنواع TypeScript الكامل لكلٍّ من `<script setup lang="ts">` وتعبيرات `<template>` في ملفات `.vue`.',
          "تشغيل خادم معاينة محلي للملفات المبنية.",
        ],
        optionsEn: [
          "Compressing images and minifying CSS files.",
          "Generating content-hashed `[hash]` asset filenames.",
          'Running full TypeScript type checking across both `<script setup lang="ts">` and `<template>` bindings in `.vue` files.',
          "Starting a local preview server for `dist/`.",
        ],
        answer: 2,
        explanationAr:
          "يقوم Vite بحذف الأنواع دون فحصها لتسريع البناء، بينما يفحص `vue-tsc --noEmit` توافق الأنواع في الشيفرة والقوالب بالكامل.",
        explanationEn:
          "Vite strips TypeScript syntax for speed without type checking, whereas `vue-tsc --noEmit` performs full script and template type validation.",
      },
      {
        questionAr:
          "ما الترويسة الصحيحة لكلٍّ من `/assets/app-9f4c2a1b.js` و`/index.html` في بيئة الإنتاج؟",
        questionEn:
          "Which caching header pair is recommended for `/assets/app-9f4c2a1b.js` and `/index.html` in production?",
        optionsAr: [
          "`immutable` لكليهما لتسريع التحميل قدر الإمكان.",
          "`no-store` لكليهما لمنع التخزين المؤقت نهائيًا.",
          "`public, max-age=31536000, immutable` للأصل الموسوم في `/assets/*`، و`no-cache` لملف `index.html`.",
          "`no-cache` للأصول الموسومة و`max-age=31536000` لملف `index.html`.",
        ],
        optionsEn: [
          "`immutable` on both to maximize browser caching.",
          "`no-store` on both to disable caching completely.",
          "`public, max-age=31536000, immutable` for hashed `/assets/*` files, and `no-cache` for `index.html`.",
          "`no-cache` for hashed assets and `max-age=31536000` for `index.html`.",
        ],
        answer: 2,
        explanationAr:
          "الأصول الموسومة ببصمة المحتوى آمنة للتخزين غير القابل للتغيير لمدة عام، بينما يحتاج `index.html` إلى `no-cache` ليشير فورًا إلى البصمات الجديدة بعد كل نشر.",
        explanationEn:
          "Content-hashed assets can be cached immutably for a year, while `index.html` uses `no-cache` so browsers always resolve the latest deployed asset hashes.",
      },
      {
        questionAr:
          "ما الفائدة الأمنية والهندسية من استخدام `pnpm install --frozen-lockfile` داخل خط أنابيب CI؟",
        questionEn:
          "What is the engineering and security benefit of running `pnpm install --frozen-lockfile` in CI?",
        optionsAr: [
          "يقوم بترقية جميع الحزم تلقائيًا إلى أحدث إصدار قبل النشر.",
          "يضمن تثبيت الإصدارات المطابقة تمامًا لملف القفل ويفشل فورًا إذا كان هناك انحراف غير مراجَع في التبعيات.",
          "يلغي الحاجة إلى تشغيل `eslint` و`vitest`.",
          "يحذف `devDependencies` قبل تشغيل `vue-tsc`.",
        ],
        optionsEn: [
          "Automatically upgrades every dependency to its latest version before release.",
          "Guarantees exact reproducible installs matching the committed lockfile and fails immediately on unreviewed lockfile drift.",
          "Eliminates the need to run `eslint` and `vitest`.",
          "Removes `devDependencies` before `vue-tsc` runs.",
        ],
        answer: 1,
        explanationAr:
          "`--frozen-lockfile` يمنع التحديثات المفاجئة غير المراجَعة أثناء CI ويضمن تطابق بيئة البناء تمامًا مع الشيفرة المختبَرة.",
        explanationEn:
          "`--frozen-lockfile` ensures deterministic, reproducible installs and rejects unreviewed dependency drift during CI.",
      },
    ],
  },
  {
    slug: "vue-capstone-learning-portal",
    titleAr: "المشروع الختامي: بوابة مقررات واختبارات بـVue 3 وTypeScript",
    titleEn: "Capstone: bilingual course & exam portal in Vue 3 + TypeScript",
    summaryAr:
      'بناء مشروع ختامي متكامل متعدد الطبقات يجمع كل مهارات المسار: `<script setup lang="ts">`، ومتجر Pinia بنمط Setup Store، ومسارات Vue Router 4 محمية بحراس التوجيه، وعميل API موثّق بالأنواع وواعٍ بـCSRF، وواجهة اختبارات ثنائية اللغة (RTL/LTR) قابلة للوصول مع عتبة نجاح 60%، ومجموعة اختبارات Vitest، وقائمة مراجعة أمنية شاملة.',
    summaryEn:
      'Building a complete, clean layered bilingual course & exam portal uniting `<script setup lang="ts">`, a Pinia Setup Store, guarded Vue Router 4 routes, a typed CSRF-aware API client, an accessible RTL/LTR exam UI with 60% pass gating, a Vitest test suite, and a production security checklist.',
    duration: "120 دقيقة",
    source: "https://vuejs.org/guide/best-practices/production-deployment.html",
    prerequisitesAr: [
      "إتمام جميع دروس الوحدات السابقة: أساسيات Vue 3.5، التفاعلية، Vue Router 4، Pinia، اختبار المكوّنات بـVitest، ومعمارية المزايا وأدوات Vite.",
      'فهم التخطيطات المنطقية في CSS (`inset-inline`, `margin-inline`, `dir="rtl"/"ltr"`) ومبادئ ARIA لقارئات الشاشة.',
      "فهم تدفق الجلسات المحمية بملفات تعريف `HttpOnly` ورمز `CSRF` والتفريق بين تجربة المستخدم على العميل والتفويض والتقييم على الخادم.",
    ],
    prerequisitesEn: [
      "Completion of prior units: Vue 3.5 foundations, reactivity, Vue Router 4, Pinia, Vitest testing, feature architecture, and Vite production builds.",
      'Understanding of CSS logical properties (`inset-inline`, `margin-inline`, `dir="rtl"/"ltr"`) and ARIA accessibility semantics.',
      "Understanding of `HttpOnly` cookie sessions, CSRF protection, and the boundary between client UX and authoritative server enforcement.",
    ],
    objectivesAr: [
      "تجميع تطبيق بوابة تعليمية ثنائية اللغة بطبقات نظيفة: عميل API واعٍ بـCSRF، ومتجر Pinia Setup Store، وحراس Vue Router 4، ومكوّنات عرضية نقية.",
      "تصميم واجهة اختبارات قابلة للوصول تعمل بسلاسة في RTL وLTR مع إدارة التنقل بلوحة المفاتيح وإعلانات `aria-live`.",
      "تطبيق عتبة النجاح 60% بوضوح: تغذية راجعة فورية لتجربة المستخدم على العميل مع اعتماد التصحيح النهائي ومنح الإتمام حصريًا من استجابة الخادم.",
      "كتابة اختبارات Vitest تغطي منطق المتجر وحراس المسارات وتدفق تسليم الاختبار وإتاحة الوصول.",
      "تدقيق المشروع النهائي وفق قائمة مراجعة أمنية وإنتاجية كاملة قبل النشر.",
    ],
    objectivesEn: [
      "Assemble a clean layered bilingual portal combining a typed CSRF-aware API client, Pinia Setup Store, Vue Router 4 guards, and accessible UI components.",
      "Build an accessible RTL/LTR exam interface with proper fieldset/legend semantics, keyboard support, and `aria-live` status updates.",
      "Implement 60% pass gating properly: clear client progress UX backed by authoritative server-side grading and unlock decisions.",
      "Write Vitest tests covering Pinia store transitions, route guards, exam submission flows, and accessibility attributes.",
      "Audit the finished application against a comprehensive production security and quality checklist.",
    ],
    explanationAr: [
      "يجمع هذا المشروع الختامي كل خيوط المسار في نظام واقعي متكامل: **بوابة مقررات واختبارات ثنائية اللغة (عربي/إنجليزي)** مبنية بـVue 3.5 وTypeScript الصارم. بدل تكديس الشيفرة في ملف واحد، نطبّق معمارية الطبقات النظيفة التي صممناها: طبقة `shared/api/` لعميل HTTP الواعي بـCSRF، وطبقة `features/exam-portal/` التي تضم متجر `usePortalStore` (Setup Store) ومكوّنات الاختبار العرضية، وطبقة `app/router/` التي تحمي مسارات الاختبار عبر حراس توجيه موثّقين بالأنواع.",
      'تفرض المنصات التعليمية الحديثة متطلبَين غير قابلين للتنازل منذ السطر الأول: **التدويل الحقيقي (`i18n` + RTL/LTR)** و**إتاحة الوصول (`Accessibility`)**. كل نص ظاهر للمستخدم—من عنوان السؤال إلى رسائل التحذير ونتيجة النجاح—يمر عبر طبقة `i18n`، وتُضبط سمتا `lang` و`dir` على الجذر، وتُستخدم خصائص CSS المنطقية (`padding-inline`, `text-align: start`) ووسوم HTML الدلالية (`<fieldset>`, `<legend>`, `<progress>`, `role="status"`) حتى يستطيع أي متعلم إتمام الاختبار باللوحة فقط أو بقارئ الشاشة دون أي عائق.',
      'من الناحية الأمنية، يبرز في بوابات الاختبارات خطأ معماري خطير يجب تجنبه: **حساب النتيجة أو إرسال مصفوفة الإجابات الصحيحة إلى المتصفح والوثوق بقرار العميل حول تجاوز عتبة 60%**. في التطبيق الإنتاجي السليم، يُظهر العميل عدد الأسئلة المجاب عنها ويمنع الإرسال الناقص كـUX فقط، ثم يرسل اختيارات المتعلم عبر طلب `POST` محمي بـ`credentials: "include"` وترويسة `X-CSRFToken` إلى الخادم الذي يصحح الاختبار فعليًا ويعيد `{ scorePercent, passed, passingThreshold: 60, unlockedNextUnit }`.',
      "أخيرًا، لا يكتمل المشروع الختامي دون **اختبارات آلية بـVitest** تتحقق من سلوك المتجر، وحراسة المسارات المحمية، ورسائل النجاح والرسوب عند عتبة 60%، مقرونةً بـ**قائمة مراجعة أمنية وإنتاجية** تغطي العقود والأسرار و`vue-tsc` وترويسات التخزين المؤقت قبل الإطلاق.",
    ],
    explanationEn: [
      "This capstone brings every concept from the course together into a realistic, layered application: a **bilingual (Arabic/English) course and exam portal** engineered with Vue 3.5 and strict TypeScript. Rather than piling logic into a monolithic page, we compose clean layers: a CSRF-aware typed HTTP client in `shared/api/`, a feature-scoped `usePortalStore` Pinia Setup Store and accessible exam UI in `features/exam-portal/`, and guarded Vue Router 4 routes in `app/router/`.",
      "Two qualities are built in from line one rather than bolted on later: **bilingual RTL/LTR layout support** and **accessibility**. Every user-visible string flows through the i18n dictionary, root `lang` and `dir` attributes stay synchronized with the active locale, CSS uses logical properties (`padding-inline`, `margin-inline-start`), and exam controls rely on semantic `<fieldset>`, `<legend>`, `<progress>`, and `aria-live` regions so keyboard and screen-reader users experience zero friction.",
      "On the security front, assessment portals highlight a textbook trust-boundary rule: **never ship answer keys to the browser or let client JavaScript decide whether a learner passed the 60% gate**. Client code tracks completion progress and disables incomplete submission purely for UX; authoritative grading, attempt limits, and next-unit unlocking happen on the server via an authenticated `POST` request protected by `HttpOnly` cookies and a CSRF token header.",
      "To graduate from prototype to production, we pair the implementation with a **Vitest test suite** covering store state transitions, navigation guard redirects, and 60% pass/fail rendering, plus a **production security checklist** verifying OpenAPI contracts, env hygiene, `vue-tsc --noEmit`, and caching headers.",
    ],
    sections: [
      {
        title: {
          ar: "طبقة العميل الواعي بـCSRF ومتجر Pinia بنمط Setup Store وحارس التوجيه",
          en: "Typed CSRF-aware API client, Pinia Setup Store, and Vue Router 4 guard",
        },
        paragraphs: {
          ar: [
            'يعتمد الاتصال بالخلفية (مثل Django) على ملفات تعريف جلسة `HttpOnly` غير قابلة للقراءة من JavaScript، ما يحمي الجلسة من هجمات XSS. ولحماية طلبات التعديل (`POST`, `PUT`, `PATCH`, `DELETE`) من هجمات CSRF، يقرأ العميل رمز `csrftoken` من ملف التعريف المخصص غير المحمي بـ`HttpOnly` ويرفقه في ترويسة `X-CSRFToken` مع `credentials: "include"` فقط للطلبات المرسلة لنفس الأصل الموثوق.',
            "فوق هذه الطبقة، يدير متجر `usePortalStore` (Setup Store) حالة المصادقة واللغة النشطة (`ar` / `en`) وقائمة المقررات ونتائج الاختبارات القادمة من الخادم، بينما يتحقق حارس التوجيه `router.beforeEach` من `to.meta.requiresAuth` ومن أهلية الدخول للاختبار قبل السماح بفتح المسار.",
          ],
          en: [
            'Session-backed APIs (such as Django) store authentication in `HttpOnly` cookies that JavaScript cannot steal via XSS. To defend mutating requests (`POST`, `PUT`, `PATCH`, `DELETE`) against CSRF, the typed API client sends `credentials: "include"` and attaches the `X-CSRFToken` header read from the CSRF cookie on unsafe HTTP methods.',
            "Above transport, a Pinia Setup Store (`usePortalStore`) manages the authenticated learner session, active locale (`ar` | `en`), enrolled courses, and server-verified exam results. Vue Router 4's `beforeEach` guard checks `to.meta.requiresAuth` and redirects unauthenticated learners safely with a sanitized return path.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/shared/api/csrfClient.ts
const UNSAFE_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export function readCookie(name: string): string | null {
  const escaped = name.replace(/[.*+?^\${}()|[\\]\\\\]/g, "\\\\$&");
  const match = document.cookie.match(new RegExp(\`(?:^|; )\${escaped}=([^;]*)\`));
  return match?.[1] ? decodeURIComponent(match[1]) : null;
}

export async function csrfFetch<T>(
  path: string,
  options: RequestInit & { parse: (raw: unknown) => T },
): Promise<T> {
  const method = (options.method ?? "GET").toUpperCase();
  const headers = new Headers(options.headers);
  headers.set("Accept", "application/json");

  if (options.body && !headers.has("Content-Type")) {
    headers.set("Content-Type", "application/json");
  }
  if (UNSAFE_METHODS.has(method)) {
    const csrfToken = readCookie("csrftoken");
    if (csrfToken) headers.set("X-CSRFToken", csrfToken);
  }

  const response = await fetch(path, {
    ...options,
    method,
    headers,
    credentials: "include",
  });

  if (!response.ok) {
    throw new Error(\`HTTP \${response.status}\`);
  }
  return options.parse(await response.json());
}

// src/features/exam-portal/store/usePortalStore.ts
import { computed, ref } from "vue";
import { defineStore } from "pinia";

export type Locale = "ar" | "en";

export interface GradedAttempt {
  examSlug: string;
  scorePercent: number;
  passingThreshold: number; // Server-authoritative (e.g. 60)
  passed: boolean;
}

export const usePortalStore = defineStore("portal", () => {
  const locale = ref<Locale>("ar");
  const isAuthenticated = ref(false);
  const lastAttempt = ref<GradedAttempt | null>(null);

  const dir = computed<"rtl" | "ltr">(() => (locale.value === "ar" ? "rtl" : "ltr"));

  function setLocale(next: Locale) {
    locale.value = next;
    document.documentElement.lang = next;
    document.documentElement.dir = next === "ar" ? "rtl" : "ltr";
  }

  function recordServerAttempt(result: GradedAttempt) {
    lastAttempt.value = result;
  }

  return { locale, dir, isAuthenticated, lastAttempt, setLocale, recordServerAttempt };
});`,
          explanation: {
            ar: "يرفق `csrfFetch` ترويسة `X-CSRFToken` تلقائيًا في الطلبات المعدّلة ويطلب دالة `parse` للتحقق من العقد، بينما يزامن `usePortalStore` سمتَي `lang` و`dir` عند تبديل اللغة.",
            en: "`csrfFetch` attaches `X-CSRFToken` on unsafe methods and requires a runtime `parse` boundary function, while `usePortalStore` keeps document `lang` and `dir` synced with locale state.",
          },
          expectedOutput: `POST /api/v1/exams/vue-final/attempts
Headers: Accept: application/json, Content-Type: application/json, X-CSRFToken: <cookie>
Credentials: include -> validated GradedAttempt returned from server.`,
        },
      },
      {
        title: {
          ar: "حراسة المسارات بـVue Router 4 ومنع التحويل المفتوح (`Open Redirect`)",
          en: "Guarded Vue Router 4 routes with safe redirect validation",
        },
        paragraphs: {
          ar: [
            "عند محاولة مستخدم غير مسجّل الدخول فتح `/exams/vue-final` مباشرةً، يعيد حارس التوجيه توجيهه إلى صفحة الدخول مع معامل `redirect` حتى يعود إلى الاختبار تلقائيًا بعد المصادقة. لكن قبول أي رابط خام في `query.redirect` يفتح ثغرة **التحويل المفتوح (`Open Redirect`)** التي قد يستغلها المهاجمون لتوجيه الضحية إلى موقع تصيّد خارجي (`https://evil.example` أو `//evil.example`).",
            "الحل هو تمرير معامل العودة عبر دالة `sanitizeInternalRedirect` لا تقبل إلا المسارات النسبية الداخلية التي تبدأ بشرطة مائلة واحدة `/` وليست `//`، مما يضمن بقاء المستخدم داخل نطاق البوابة دائمًا.",
          ],
          en: [
            "When an unauthenticated learner visits `/exams/vue-final` directly, the navigation guard redirects them to `/login?redirect=/exams/vue-final` so they return seamlessly after sign-in. However, blindly navigating to `route.query.redirect` creates an **Open Redirect** vulnerability if an attacker crafts `?redirect=https://evil.example` or `?redirect=//evil.example`.",
            "Passing the query value through `sanitizeInternalRedirect` restricts redirects strictly to single-slash relative internal paths (`/` and not `//`), eliminating external phishing redirects.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/app/router/guards.ts
import type { NavigationGuardWithThis, RouteLocationNormalized } from "vue-router";
import { usePortalStore } from "@/features/exam-portal/store/usePortalStore";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    titleKey?: string;
  }
}

export function sanitizeInternalRedirect(raw: unknown): string {
  if (typeof raw !== "string") return "/courses";
  const trimmed = raw.trim();
  // Allow only single-leading-slash relative paths; block "//evil.com" and full URLs
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\\\")) {
    return "/courses";
  }
  return trimmed;
}

export const authGuard: NavigationGuardWithThis<undefined> = (
  to: RouteLocationNormalized,
) => {
  const portal = usePortalStore();
  if (to.meta.requiresAuth && !portal.isAuthenticated) {
    return {
      name: "login",
      query: { redirect: sanitizeInternalRedirect(to.fullPath) },
    };
  }
  return true;
};`,
          explanation: {
            ar: "نوسّع `RouteMeta` عبر Module Augmentation لتوثيق `requiresAuth`، ونحمي مسار العودة عبر `sanitizeInternalRedirect` ضد الروابط الخارجية و`//`.",
            en: "Augmenting `RouteMeta` types `requiresAuth` strictly, and `sanitizeInternalRedirect` neutralizes open-redirect payloads before routing.",
          },
          expectedOutput: `sanitizeInternalRedirect("/exams/vue-final") -> "/exams/vue-final"
sanitizeInternalRedirect("//evil.example/phish") -> "/courses"
sanitizeInternalRedirect("https://evil.example") -> "/courses"`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تقييم الاختبار على الخادم مقابل تجربة المستخدم على العميل (عتبة 60%)",
            en: "Server-side grading vs. client UX for 60% pass gating",
          },
          body: {
            ar: "لا ترسل أبدًا مفاتيح الإجابات الصحيحة (`correctAnswerIndex`) إلى المتصفح ولا تعتمد على حساب الدرجة في JavaScript لمنح شهادة أو فتح الوحدة التالية؛ فالمستخدم يستطيع فحص حزمة الشبكة أو تعديل حالة Pinia عبر DevTools في ثوانٍ. دور واجهة Vue هو عرض الأسئلة المترجمة وحساب نسبة الإجابة (`answered / total`) لتحسين UX، بينما يصحّح الخادم الإجابات ويعيد النتيجة الرسمية `scorePercent` و`passed` (عند `>= 60%`) بعد التحقق من الجلسة ورمز CSRF وحدود المحاولات.",
            en: "Never send answer keys (`correctAnswerIndex`) to the browser or trust client-side Pinia state to unlock units or award certificates—any user can inspect network payloads or mutate client memory in seconds. Vue handles localized rendering, progress UX (`answered / total`), and accessible feedback, while the server authoritatively grades submissions, enforces the 60% pass threshold, and validates session + CSRF + attempt limits.",
          },
        },
      },
      {
        title: {
          ar: "واجهة اختبار ثنائية اللغة (RTL/LTR) وقابلة للوصول مع عتبة 60%",
          en: "Accessible bilingual RTL/LTR exam UI with 60% pass gating",
        },
        paragraphs: {
          ar: [
            'لبناء واجهة اختبار مريحة في العربية (`dir="rtl"`) والإنجليزية (`dir="ltr"`) دون كتابة قواعد CSS مكررة لكل اتجاه، نعتمد على الخصائص المنطقية (`padding-inline`، `border-inline-start`، `margin-inline-end`) وعلى قاموس `messages[locale]` الذي يغطي كل عنصر نصي وتسمية `aria-label`.',
            'يستخدم كل سؤال وسم `<fieldset>` و`<legend>` لربط نص السؤال بمجموعة أزرار الاختيار `<input type="radio">` في شجرة إتاحة الوصول، ويعرض شريط التقدم عبر `<progress>`، ويعلن النتيجة الرسمية القادمة من الخادم داخل منطقة `role="status" aria-live="polite"` مع توضيح ما إذا كان المتعلم قد تجاوز عتبة النجاح 60% أم يحتاج لإعادة المحاولة.',
          ],
          en: [
            'To support Arabic (`dir="rtl"`) and English (`dir="ltr"`) cleanly without duplicated directional stylesheets, rely on CSS logical properties (`padding-inline`, `border-inline-start`) and a typed `messages[locale]` dictionary covering both visible copy and `aria-label` strings.',
            'Each question wraps its radio choices in semantic `<fieldset>` and `<legend>` elements, tracks completion via `<progress>`, and announces the server-graded pass/fail result inside a `role="status" aria-live="polite"` region clearly reflecting the 60% threshold.',
          ],
        },
        code: {
          language: "vue",
          snippet: `<!-- src/features/exam-portal/components/ExamRunner.vue -->
<script setup lang="ts">
import { computed, ref } from "vue";
import type { GradedAttempt, Locale } from "../store/usePortalStore";

export interface ExamQuestionView {
  id: string;
  prompt: Record<Locale, string>;
  options: Record<Locale, string[]>;
}

const { locale, questions, isSubmitting, serverResult } = defineProps<{
  locale: Locale;
  questions: ExamQuestionView[];
  isSubmitting: boolean;
  serverResult: GradedAttempt | null;
}>();

const emit = defineEmits<{
  submit: [answers: Record<string, number>];
}>();

const copy = {
  ar: {
    progressLabel: "تقدّم الإجابة",
    submit: "تسليم الاختبار للتصحيح",
    submitting: "جارٍ التصحيح على الخادم...",
    passMessage: (score: number, gate: number) =>
      \`أحسنت! نتيجتك \${score}% — تجاوزت عتبة النجاح (\${gate}%).\`,
    failMessage: (score: number, gate: number) =>
      \`نتيجتك \${score}% — تحتاج \${gate}% على الأقل للنجاح.\`,
  },
  en: {
    progressLabel: "Completion progress",
    submit: "Submit exam for grading",
    submitting: "Grading on server...",
    passMessage: (score: number, gate: number) =>
      \`Passed with \${score}% (required: \${gate}%).\`,
    failMessage: (score: number, gate: number) =>
      \`Scored \${score}% — at least \${gate}% is required to pass.\`,
  },
} as const;

const selectedAnswers = ref<Record<string, number>>({});
const answeredCount = computed(() => Object.keys(selectedAnswers.value).length);
const allAnswered = computed(
  () => questions.length > 0 && answeredCount.value === questions.length,
);

function selectOption(questionId: string, optionIndex: number) {
  selectedAnswers.value = { ...selectedAnswers.value, [questionId]: optionIndex };
}

function handleSubmit() {
  if (!allAnswered.value || isSubmitting) return;
  emit("submit", { ...selectedAnswers.value });
}
</script>

<template>
  <form
    :dir="locale === 'ar' ? 'rtl' : 'ltr'"
    class="exam-form"
    @submit.prevent="handleSubmit"
  >
    <div class="exam-progress">
      <label for="exam-meter">{{ copy[locale].progressLabel }}</label>
      <progress id="exam-meter" :value="answeredCount" :max="questions.length" />
      <span>{{ answeredCount }} / {{ questions.length }}</span>
    </div>

    <fieldset v-for="q in questions" :key="q.id" class="question-card">
      <legend>{{ q.prompt[locale] }}</legend>
      <label
        v-for="(optionText, index) in q.options[locale]"
        :key="index"
        class="option-row"
      >
        <input
          type="radio"
          :name="\`question-\${q.id}\`"
          :value="index"
          :checked="selectedAnswers[q.id] === index"
          @change="selectOption(q.id, index)"
        />
        <span>{{ optionText }}</span>
      </label>
    </fieldset>

    <button type="submit" :disabled="!allAnswered || isSubmitting">
      {{ isSubmitting ? copy[locale].submitting : copy[locale].submit }}
    </button>

    <div
      v-if="serverResult"
      role="status"
      aria-live="polite"
      class="result-banner"
      :data-passed="serverResult.passed"
    >
      {{
        serverResult.passed
          ? copy[locale].passMessage(serverResult.scorePercent, serverResult.passingThreshold)
          : copy[locale].failMessage(serverResult.scorePercent, serverResult.passingThreshold)
      }}
    </div>
  </form>
</template>`,
          explanation: {
            ar: 'لا يحتوي `ExamRunner.vue` على أي مفتاح إجابة صحيح؛ يجمع اختيارات المتعلم ويطلق حدث `submit` فقط، ثم يعرض نتيجة الخادم بوضوح في RTL وLTR مع وسم `role="status"`.',
            en: "`ExamRunner.vue` never receives answer keys; it emits selected answers for server grading and renders accessible RTL/LTR progress and server-verified 60% pass/fail status.",
          },
          expectedOutput: `Unanswered state -> submit button disabled, progress 0/4.
All answered -> submit emits { q1: 1, q2: 0, q3: 2, q4: 1 }.
Server returns { scorePercent: 75, passingThreshold: 60, passed: true } -> live region announces pass.`,
        },
      },
      {
        title: {
          ar: "اختبار البوابة بـVitest وقائمة المراجعة الأمنية للإنتاج",
          en: "Vitest verification suite and production security checklist",
        },
        paragraphs: {
          ar: [
            'تُختبر البوابة الختامية على ثلاث طبقات متكاملة في **Vitest**: (1) اختبارات وحدة سريعة لدالة `sanitizeInternalRedirect` ومتجر `usePortalStore` مع `setActivePinia(createPinia())`، و(2) اختبارات مكوّن `ExamRunner.vue` عبر `@vue/test-utils` للتحقق من تعطيل زر التسليم قبل إجابة كل الأسئلة، وإطلاق حدث `submit` بالقيم الصحيحة، وتحديث اتجاه `dir="rtl"` و`dir="ltr"`، وإعلان نتيجة عتبة 60% في `role="status"`.',
            "وقبل أي إطلاق إنتاجي، يُراجع الفريق جدول التدقيق الأمني والإنتاجي أدناه للتأكد من عدم وجود ثغرات في العقود أو الأسرار أو التوجيه أو التخزين المؤقت.",
          ],
          en: [
            'A capstone portal should be verified across three Vitest layers: (1) fast unit tests for `sanitizeInternalRedirect` and `usePortalStore` initialized with `setActivePinia(createPinia())`, and (2) component tests via `@vue/test-utils` confirming submit gating, emitted payloads, RTL/LTR `dir` switching, and `role="status"` announcements around the 60% pass boundary.',
            "Before shipping, run through the production security checklist table below to verify contract validation, secret hygiene, CSRF protection, and CI gates.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/features/exam-portal/__tests__/ExamRunner.spec.ts
import { describe, expect, it } from "vitest";
import { mount } from "@vue/test-utils";
import ExamRunner, { type ExamQuestionView } from "../components/ExamRunner.vue";
import { sanitizeInternalRedirect } from "@/app/router/guards";

const sampleQuestions: ExamQuestionView[] = [
  {
    id: "q1",
    prompt: { ar: "ما وظيفة vue-tsc؟", en: "What does vue-tsc check?" },
    options: {
      ar: ["تنسيق الصور", "فحص أنواع السكربت والقوالب"],
      en: ["Image compression", "Script and template type checking"],
    },
  },
];

describe("ExamRunner & portal security guards", () => {
  it("disables submit until all questions are answered and emits answers", async () => {
    const wrapper = mount(ExamRunner, {
      props: {
        locale: "ar",
        questions: sampleQuestions,
        isSubmitting: false,
        serverResult: null,
      },
    });

    const submitBtn = wrapper.get('button[type="submit"]');
    expect(submitBtn.attributes("disabled")).toBeDefined();
    expect(wrapper.get("form").attributes("dir")).toBe("rtl");

    await wrapper.findAll('input[type="radio"]')[1]!.setValue(true);
    expect(submitBtn.attributes("disabled")).toBeUndefined();

    await wrapper.get("form").trigger("submit");
    expect(wrapper.emitted("submit")).toEqual([[{ q1: 1 }]]);
  });

  it("renders accessible pass/fail message from serverResult around 60% gate", () => {
    const wrapper = mount(ExamRunner, {
      props: {
        locale: "en",
        questions: sampleQuestions,
        isSubmitting: false,
        serverResult: {
          examSlug: "vue-final",
          scorePercent: 55,
          passingThreshold: 60,
          passed: false,
        },
      },
    });

    const status = wrapper.get('[role="status"]');
    expect(status.attributes("data-passed")).toBe("false");
    expect(status.text()).toContain("55%");
    expect(status.text()).toContain("60%");
  });

  it("blocks external open-redirect targets", () => {
    expect(sanitizeInternalRedirect("/exams/vue-final")).toBe("/exams/vue-final");
    expect(sanitizeInternalRedirect("//attacker.example")).toBe("/courses");
    expect(sanitizeInternalRedirect("https://attacker.example")).toBe("/courses");
  });
});`,
          explanation: {
            ar: 'يختبر الملف سلوك الواجهة من منظور المستخدم الفعلي (تعطيل الإرسال، اختيار الإجابات، `dir="rtl"`، وإعلان `role="status"` عند 55% مقابل 60%) ويختبر دالة الحماية من التحويل المفتوح.',
            en: 'The suite verifies user-facing behavior (disabled gating, radio selection, `dir="rtl"`, and `role="status"` at 55% vs. 60%) alongside open-redirect sanitization.',
          },
          expectedOutput: `✓ ExamRunner & portal security guards (3 tests)
  ✓ disables submit until all questions are answered and emits answers
  ✓ renders accessible pass/fail message from serverResult around 60% gate
  ✓ blocks external open-redirect targets`,
        },
        table: {
          title: {
            ar: "قائمة المراجعة الأمنية والإنتاجية للمشروع الختامي",
            en: "Capstone production & security release checklist",
          },
          headers: {
            ar: ["المجال", "المتطلب الإلزامي", "طريقة التحقق"],
            en: ["Domain", "Mandatory requirement", "Verification method"],
          },
          rows: [
            {
              cellsAr: [
                "الأسرار والبيئة",
                "عدم وجود أي أسرار أو مفاتيح خاصة في `VITE_*` أو Git؛ حفظ `.env.example` فقط.",
                "فحص `dist/assets/*.js` وملفات `.env.example` في CI.",
              ],
              cellsEn: [
                "Secrets & env",
                "Zero secrets or private keys in `VITE_*` or Git; commit `.env.example` only.",
                "Audit `.env.example` and scan built `dist/assets/*.js` in CI.",
              ],
            },
            {
              cellsAr: [
                "التصحيح والتفويض",
                "تصحيح الاختبار وفرض عتبة 60% على الخادم فقط دون إرسال مفاتيح الإجابة للعميل.",
                "مراجعة عقد OpenAPI واستجابات `/api/v1/exams/*` في Network tab.",
              ],
              cellsEn: [
                "Grading & authz",
                "Server-side grading and 60% pass enforcement; never send answer keys to the client.",
                "Inspect OpenAPI spec and `/api/v1/exams/*` payloads in Network tab.",
              ],
            },
            {
              cellsAr: [
                "CSRF وXSS والتحويل",
                "جلسات `HttpOnly` مع `X-CSRFToken` للطلبات المعدّلة، منع `v-html` غير المعقّم، وتعقيم `redirect`.",
                "اختبارات Vitest لدالة `sanitizeInternalRedirect` ومراجعة قواعد ESLint.",
              ],
              cellsEn: [
                "CSRF, XSS & redirects",
                "`HttpOnly` sessions + `X-CSRFToken` on mutations, no raw `v-html`, sanitized `redirect`.",
                "Vitest guard tests plus ESLint `vue/no-v-html` rule.",
              ],
            },
            {
              cellsAr: [
                "i18n وإتاحة الوصول",
                'تمرير كل النصوص عبر i18n، ودعم `rtl`/`ltr`، و`<fieldset>`/`<legend>` و`role="status"`.',
                "اختبار التنقل بلوحة المفاتيح وتبديل اللغة واختبارات `@vue/test-utils`.",
              ],
              cellsEn: [
                "i18n & accessibility",
                'All copy localized, logical CSS for RTL/LTR, semantic `<fieldset>`/`<legend>`, `role="status"`.',
                "Keyboard walkthrough, locale toggle check, and `@vue/test-utils` assertions.",
              ],
            },
            {
              cellsAr: [
                "البناء والتخزين المؤقت",
                "نجاح `vue-tsc --noEmit` و`eslint` و`vitest` و`vite build` وترويسات `immutable` / `no-cache`.",
                "بوابة CI آلية وفحص ترويسات الاستجابة في بيئة التجهيز.",
              ],
              cellsEn: [
                "Build & caching",
                "Passing `vue-tsc --noEmit`, ESLint, Vitest, `vite build`, and `immutable`/`no-cache` headers.",
                "Automated CI pipeline and staging HTTP header inspection.",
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
          ar: "حساب نتيجة الاختبار ومنح الشهادة داخل Pinia على العميل",
          en: "Computing exam grades and unlocking certificates client-side in Pinia",
        },
        body: {
          ar: "إرسال `answer` مع أسئلة الاختبار إلى المتصفح ثم تعيين `passed = true` داخل متجر Pinia يمكّن أي مستخدم من تجاوز الاختبار فورًا عبر DevTools. يجب أن تبقى الإجابات الصحيحة وقرار النجاح (`>= 60%`) حصرًا في الخادم الخلفي.",
          en: "Shipping `correctAnswer` to the browser and toggling `passed = true` inside Pinia allows trivial bypass via DevTools. Keep answer keys and the 60% pass verdict strictly on the backend.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "كتابة نصوص ثابتة بلغة واحدة أو استخدام `margin-left`/`right` في بوابة ثنائية اللغة",
          en: "Hardcoding single-language copy or physical `left`/`right` CSS in a bilingual portal",
        },
        body: {
          ar: "النصوص المكتوبة مباشرةً داخل القالب أو تنسيقات `margin-left` و`text-align: left` تنكسر بصريًا عند التبديل بين العربية (`rtl`) والإنجليزية (`ltr`). مرّر كل نص عبر قاموس i18n واستخدم الخصائص المنطقية مثل `margin-inline-start` و`text-align: start`.",
          en: "Hardcoded UI strings and physical `margin-left`/`text-align: left` rules break visually when switching between Arabic (`rtl`) and English (`ltr`). Route every visible string through i18n and style with CSS logical properties (`margin-inline-start`, `text-align: start`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حارس مسار يفرض إكمال الاختبار التمهيدي بنسبة 60% من بيانات الخادم",
          en: "Exercise 1: Route guard enforcing server-verified 60% prerequisite completion",
        },
        prompt: {
          ar: "أضف إلى `src/app/router/guards.ts` حارسًا باسم `unitUnlockGuard` يتحقق من `to.meta.requiredExamSlug` بالرجوع إلى خريطة نتائج الخادم المخزّنة في `usePortalStore`؛ إذا لم يكن لدى المتعلم نتيجة معتمدة من الخادم (`passed === true && scorePercent >= 60`) يعيده إلى مسار الاختبار المطلوب.",
          en: "Add `unitUnlockGuard` to `src/app/router/guards.ts` that checks `to.meta.requiredExamSlug` against server-verified attempt records in `usePortalStore`, redirecting to the prerequisite exam route unless `passed === true && scorePercent >= 60`.",
        },
        requirements: {
          ar: [
            "التحقق من وجود `to.meta.requiredExamSlug` كسلسلة نصية غير فارغة.",
            "قراءة سجل المحاولة المعتمد من الخادم لذلك الـslug والتحقق من `passed === true && scorePercent >= 60`.",
            "إرجاع كائن توجيه إلى `{ name: 'exam-take', params: { slug: requiredSlug } }` عند عدم استيفاء الشرط، و`true` عند استيفائه.",
          ],
          en: [
            "Check whether `to.meta.requiredExamSlug` is a non-empty string.",
            "Look up the server-verified record for that slug and require `passed === true && scorePercent >= 60`.",
            "Return `{ name: 'exam-take', params: { slug: requiredSlug } }` when locked, or `true` when unlocked.",
          ],
        },
        hint: {
          ar: "تذكّر أن هذا الحارس يحسن تجربة المستخدم فقط؛ يجب أن يفرض الخادم الخلفي نفس قاعدة الأهلية عند طلب محتوى الوحدة عبر API.",
          en: "Remember this guard provides clean navigation UX only; the backend must still enforce the exact same unlock rule on the unit API endpoint.",
        },
        solution: {
          language: "typescript",
          code: `import type { RouteLocationNormalized } from "vue-router";
import type { GradedAttempt } from "@/features/exam-portal/store/usePortalStore";

export interface UnlockStateReader {
  attemptsBySlug: Readonly<Record<string, GradedAttempt | undefined>>;
}

export function createUnitUnlockGuard(getState: () => UnlockStateReader) {
  return (to: RouteLocationNormalized) => {
    const requiredSlug = to.meta.requiredExamSlug;
    if (typeof requiredSlug !== "string" || requiredSlug.length === 0) {
      return true;
    }

    const attempt = getState().attemptsBySlug[requiredSlug];
    const isUnlocked =
      attempt !== undefined &&
      attempt.passed === true &&
      attempt.scorePercent >= 60;

    if (!isUnlocked) {
      return {
        name: "exam-take",
        params: { slug: requiredSlug },
      };
    }

    return true;
  };
}`,
          explanation: {
            ar: "نحقن `getState` كدالة ليسهل اختبار الحارس في Vitest دون أي اعتماديات عالمية، ونفحص صراحةً `passed === true && scorePercent >= 60`.",
            en: "Injecting `getState` makes the guard trivial to unit test in Vitest, and checking both `passed === true` and `scorePercent >= 60` aligns navigation UX with the server verdict.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار Vitest لحارس فتح الوحدة وتبديل اللغة في `usePortalStore`",
          en: "Exercise 2: Vitest unit tests for `createUnitUnlockGuard` and `usePortalStore`",
        },
        prompt: {
          ar: "اكتب ملف اختبار Vitest يتحقق من حالتين لحارس `createUnitUnlockGuard` (الرفض عند 59% والقبول عند 60%)، ويتحقق من تحديث `document.documentElement.dir` عند استدعاء `setLocale('en')` و`setLocale('ar')` في `usePortalStore`.",
          en: "Write a Vitest spec testing both boundary cases of `createUnitUnlockGuard` (redirect at 59%, allow at 60%) and verifying `document.documentElement.dir` updates when calling `setLocale('en')` and `setLocale('ar')` on `usePortalStore`.",
        },
        requirements: {
          ar: [
            "تهيئة Pinia نظيفة قبل كل اختبار عبر `beforeEach(() => setActivePinia(createPinia()))`.",
            "اختبار القيمة الحدية الدقيقة: `59%` تعيد كائن التوجيه إلى `exam-take`، و`60%` تعيد `true`.",
            "التحقق من تغيّر `store.dir` و`document.documentElement.dir` و`document.documentElement.lang`.",
          ],
          en: [
            "Reset Pinia cleanly before each test via `beforeEach(() => setActivePinia(createPinia()))`.",
            "Test the exact 59% vs. 60% pass boundary on `createUnitUnlockGuard`.",
            "Assert `store.dir`, `document.documentElement.dir`, and `document.documentElement.lang` after locale switches.",
          ],
        },
        hint: {
          ar: "اختبار القيم الحدية (`59` مقابل `60`) هو أفضل طريقة لكشف أخطاء `>` بدل `>=` مبكرًا.",
          en: "Testing exact boundary values (`59` vs. `60`) immediately catches off-by-one `>` vs. `>=` bugs.",
        },
        solution: {
          language: "typescript",
          code: `import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import type { RouteLocationNormalized } from "vue-router";
import { usePortalStore } from "@/features/exam-portal/store/usePortalStore";
import { createUnitUnlockGuard } from "@/app/router/guards";

function fakeRoute(requiredExamSlug?: string): RouteLocationNormalized {
  return { meta: { requiredExamSlug } } as unknown as RouteLocationNormalized;
}

describe("Portal store and 60% unlock guard", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("synchronizes locale, lang, and RTL/LTR direction on documentElement", () => {
    const store = usePortalStore();
    store.setLocale("en");
    expect(store.dir).toBe("ltr");
    expect(document.documentElement.lang).toBe("en");
    expect(document.documentElement.dir).toBe("ltr");

    store.setLocale("ar");
    expect(store.dir).toBe("rtl");
    expect(document.documentElement.lang).toBe("ar");
    expect(document.documentElement.dir).toBe("rtl");
  });

  it("redirects at 59% and unlocks at exactly 60%", () => {
    const failingGuard = createUnitUnlockGuard(() => ({
      attemptsBySlug: {
        "vue-unit-2": {
          examSlug: "vue-unit-2",
          scorePercent: 59,
          passingThreshold: 60,
          passed: false,
        },
      },
    }));

    expect(failingGuard(fakeRoute("vue-unit-2"))).toEqual({
      name: "exam-take",
      params: { slug: "vue-unit-2" },
    });

    const passingGuard = createUnitUnlockGuard(() => ({
      attemptsBySlug: {
        "vue-unit-2": {
          examSlug: "vue-unit-2",
          scorePercent: 60,
          passingThreshold: 60,
          passed: true,
        },
      },
    }));

    expect(passingGuard(fakeRoute("vue-unit-2"))).toBe(true);
  });
});`,
          explanation: {
            ar: "يغطي الاختبار الحد الحرج `59%` مقابل `60%` وتزامن خصائص `rtl`/`ltr` لضمان عدم وجود أخطاء حدّية أو انكسار في التدويل.",
            en: "These assertions lock down both the 59%/60% boundary condition and document-level RTL/LTR synchronization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البوابة الإنتاجية تُبنى بطبقات نظيفة: عميل API واعٍ بـCSRF ومتحقق من العقود، ومتجر Pinia Setup Store، وحراس Vue Router 4، ومكوّنات عرضية نقية.",
      "التقييم وعتبة النجاح 60% قراران حصريان للخادم الخلفي؛ دور واجهة Vue هو تجربة المستخدم والتقدم وإعلان النتيجة الرسمية بأمان.",
      "تعقيم معاملات العودة (`sanitizeInternalRedirect`) يحمي المسارات المحمية من ثغرات التحويل المفتوح (`Open Redirect`).",
      'دعم RTL/LTR وإتاحة الوصول (`<fieldset>`, `<legend>`, `<progress>`, `role="status"`) جزء أصيل من البنية منذ البداية.',
      "اختبارات Vitest مع قائمة مراجعة أمنية شاملة وبوابة CI (`vue-tsc`, ESLint, `vite build`) تضمن جودة واستقرار الإطلاق.",
    ],
    takeawaysEn: [
      "Compose production portals in clean layers: CSRF-aware validated API client, Pinia Setup Store, guarded Vue Router 4 routes, and pure accessible UI components.",
      "Authoritative exam grading and 60% pass gating belong strictly on the server; Vue handles progress UX and renders the verified verdict.",
      "Always sanitize return URLs (`sanitizeInternalRedirect`) in auth guards to prevent open-redirect phishing.",
      'Design RTL/LTR logical styling and ARIA semantics (`<fieldset>`, `<legend>`, `<progress>`, `role="status"`) from line one.',
      "Pair Vitest boundary tests with a formal security checklist and CI gates (`vue-tsc`, ESLint, `vite build`) before release.",
    ],
    glossary: [
      {
        term: "CSRF Token (`X-CSRFToken`)",
        definition: {
          ar: "رمز أمان يُرسل في ترويسة الطلبات المعدّلة مع جلسات الكوكيز للتأكد أن الطلب صادر فعليًا من واجهة التطبيق لا من موقع خارجي خبيث.",
          en: "A security token attached to mutating cookie-authenticated requests proving the request originated from the legitimate app rather than a cross-site forgery.",
        },
      },
      {
        term: "Server-Authoritative Grading",
        definition: {
          ar: "تصحيح إجابات الاختبار وحساب النسبة وقرار النجاح (60%) حصريًا على الخادم الخلفي دون كشف مفاتيح الإجابة للمتصفح.",
          en: "Evaluating exam submissions and enforcing the 60% pass threshold exclusively on the backend without exposing answer keys to clients.",
        },
      },
      {
        term: "Open Redirect",
        definition: {
          ar: "ثغرة أمنية تحدث عندما يعيد التطبيق توجيه المستخدم إلى رابط خارجي غير موثوق ممرَّر في معامل استعلام مثل `?redirect=`.",
          en: "A vulnerability where an app redirects users to an attacker-controlled external URL passed via a query parameter such as `?redirect=`.",
        },
      },
      {
        term: "CSS Logical Properties",
        definition: {
          ar: "خصائص تنسيق مثل `padding-inline` و`margin-inline-start` تتكيّف تلقائيًا مع اتجاه الكتابة `rtl` و`ltr` دون قواعد مكررة.",
          en: "Direction-aware CSS properties such as `padding-inline` and `margin-inline-start` that automatically adapt between `rtl` and `ltr` layouts.",
        },
      },
      {
        term: 'ARIA Live Region (`aria-live="polite"`)',
        definition: {
          ar: "سمة إتاحة وصول تُعلن التحديثات الديناميكية في الصفحة (مثل نتيجة الاختبار) لقارئات الشاشة دون خطف تركيز لوحة المفاتيح.",
          en: "An accessibility attribute instructing screen readers to announce dynamic status updates (such as exam results) without disrupting focus.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { computed, ref } from "vue";

type Locale = "ar" | "en";

interface DemoQuestion {
  id: string;
  prompt: Record<Locale, string>;
  options: Record<Locale, string[]>;
}

const locale = ref<Locale>("ar");
const questions: DemoQuestion[] = [
  {
    id: "q1",
    prompt: {
      ar: "أين يجب أن يُحتسب قرار اجتياز الاختبار بنسبة 60%؟",
      en: "Where must the authoritative 60% pass decision be computed?",
    },
    options: {
      ar: ["داخل متجر Pinia على المتصفح", "على الخادم الخلفي بعد التحقق من الجلسة وCSRF"],
      en: ["Inside client Pinia state", "On the backend after session and CSRF checks"],
    },
  },
  {
    id: "q2",
    prompt: {
      ar: "ما الأمر الذي يدقّق أنواع قوالب .vue قبل النشر؟",
      en: "Which command type-checks .vue templates before deployment?",
    },
    options: {
      ar: ["vue-tsc --noEmit", "vite preview"],
      en: ["vue-tsc --noEmit", "vite preview"],
    },
  },
];

const selections = ref<Record<string, number>>({});
const serverOutcome = ref<{ scorePercent: number; passed: boolean } | null>(null);

const allAnswered = computed(
  () => Object.keys(selections.value).length === questions.length,
);

function submitToServerMock() {
  // Demo simulation only: in production, POST selections to backend API for grading
  const expected: Record<string, number> = { q1: 1, q2: 0 };
  const correct = questions.filter((q) => selections.value[q.id] === expected[q.id]).length;
  const scorePercent = Math.round((correct / questions.length) * 100);
  serverOutcome.value = { scorePercent, passed: scorePercent >= 60 };
}
</script>

<template>
  <main :dir="locale === 'ar' ? 'rtl' : 'ltr'" class="portal-demo">
    <header class="portal-bar">
      <h1>{{ locale === "ar" ? "بوابة اختبارات Vue 3" : "Vue 3 Exam Portal" }}</h1>
      <button type="button" @click="locale = locale === 'ar' ? 'en' : 'ar'">
        {{ locale === "ar" ? "English (LTR)" : "العربية (RTL)" }}
      </button>
    </header>

    <form @submit.prevent="submitToServerMock">
      <fieldset v-for="q in questions" :key="q.id">
        <legend>{{ q.prompt[locale] }}</legend>
        <label v-for="(opt, idx) in q.options[locale]" :key="idx">
          <input
            type="radio"
            :name="q.id"
            :checked="selections[q.id] === idx"
            @change="selections = { ...selections, [q.id]: idx }"
          />
          {{ opt }}
        </label>
      </fieldset>

      <button type="submit" :disabled="!allAnswered">
        {{ locale === "ar" ? "تسليم الاختبار" : "Submit exam" }}
      </button>
    </form>

    <p v-if="serverOutcome" role="status" aria-live="polite">
      {{
        locale === "ar"
          ? \`النتيجة: \${serverOutcome.scorePercent}% — \${serverOutcome.passed ? "ناجح (≥ 60%)" : "يحتاج إعادة (< 60%)"}\`
          : \`Score: \${serverOutcome.scorePercent}% — \${serverOutcome.passed ? "Passed (>= 60%)" : "Retry required (< 60%)"}\`
      }}
    </p>
  </main>
</template>`,
    quiz: [
      {
        questionAr:
          "في بوابة اختبارات إنتاجية، لماذا يجب تنفيذ تصحيح الإجابات وفرض عتبة 60% على الخادم الخلفي بدل واجهة Vue؟",
        questionEn:
          "In a production exam portal, why must grading and the 60% pass threshold be enforced on the backend rather than in the Vue client?",
        optionsAr: [
          "لأن متصفحات الويب لا تستطيع إجراء عمليات حساب النسب المئوية بدقة.",
          "لأن أي شيفرة أو مفاتيح إجابة أو حالة Pinia في المتصفح يمكن قراءتها والتلاعب بها عبر DevTools، لذا فالخادم هو مصدر الثقة الوحيد.",
          "لأن Pinia لا يدعم تخزين القيم الرقمية داخل Setup Stores.",
          "لأن Vue Router يمنع قراءة نتائج الاختبار داخل المكوّنات.",
        ],
        optionsEn: [
          "Because web browsers cannot compute percentages accurately.",
          "Because client JavaScript, answer keys, and Pinia state can be inspected and tampered with in DevTools, so only the backend is trustworthy.",
          "Because Pinia Setup Stores cannot store numeric values.",
          "Because Vue Router blocks components from reading exam results.",
        ],
        answer: 1,
        explanationAr:
          "العميل بيئة غير موثوقة أمنيًا؛ لذا يُستخدم العميل لتحسين تجربة المستخدم فقط، بينما تبقى مفاتيح الإجابة والتصحيح وفتح الوحدات حصريًا على الخادم.",
        explanationEn:
          "The browser is an untrusted environment; client code improves UX while answer keys, scoring, and pass-gating enforcement must stay server-side.",
      },
      {
        questionAr:
          'ما الغرض من إرفاق ترويسة `X-CSRFToken` مع `credentials: "include"` عند إرسال محاولة الاختبار عبر `POST` إلى خلفية تستخدم جلسات `HttpOnly`؟',
        questionEn:
          'Why attach an `X-CSRFToken` header alongside `credentials: "include"` when `POST`-ing an exam attempt to an `HttpOnly` session backend?',
        optionsAr: [
          "لتشفير نص السؤال بدل استخدام HTTPS.",
          "لحماية الطلب المعدِّل من هجمات تزوير الطلبات عبر المواقع (`CSRF`) مع بقاء ملف تعريف الجلسة مخفيًا عن JavaScript.",
          "للسماح للمتصفح بتخزين استجابة `POST` في الذاكرة المؤقتة لمدة عام.",
          "لتعطيل فحص CORS على الخادم.",
        ],
        optionsEn: [
          "To encrypt the request body instead of using HTTPS.",
          "To protect mutating cookie-authenticated requests against Cross-Site Request Forgery (`CSRF`) while keeping the session cookie `HttpOnly`.",
          "To cache the `POST` response immutably for one year.",
          "To disable server-side CORS checks.",
        ],
        answer: 1,
        explanationAr:
          "الكوكي `HttpOnly` يحمي الجلسة من XSS، وترويسة `X-CSRFToken` تثبت للخادم أن طلب `POST` أُرسل فعليًا من تطبيق البوابة المصرح به.",
        explanationEn:
          "`HttpOnly` cookies shield session IDs from XSS, and `X-CSRFToken` proves to the server that the mutating request originated from the legitimate app.",
      },
      {
        questionAr:
          "ما الثغرة التي تمنعها دالة `sanitizeInternalRedirect` داخل حارس `vue-router` عند التعامل مع `?redirect=`؟",
        questionEn:
          "Which vulnerability does `sanitizeInternalRedirect` prevent inside a `vue-router` auth guard handling `?redirect=`?",
        optionsAr: [
          "حقن SQL في قاعدة البيانات.",
          "ثغرة التحويل المفتوح (`Open Redirect`) التي قد توجّه المتعلم إلى رابط تصيّد خارجي مثل `//evil.example`.",
          "تسرّب الذاكرة داخل `<KeepAlive>`.",
          "فشل بناء الحزمة في `vite build`.",
        ],
        optionsEn: [
          "SQL injection in the database layer.",
          "Open Redirect attacks that could send learners to external phishing URLs such as `//evil.example`.",
          "Memory leaks inside `<KeepAlive>`.",
          "Rollup bundling failures during `vite build`.",
        ],
        answer: 1,
        explanationAr:
          "قصر `redirect` على مسار نسبي داخلي يبدأ بـ`/` واحدة فقط (وليس `//`) يمنع استغلال صفحة الدخول كوسيط لإعادة التوجيه لمواقع خبيثة.",
        explanationEn:
          "Restricting `redirect` to single-slash relative paths prevents attackers from abusing the login route to redirect users to malicious external sites.",
      },
      {
        questionAr:
          "أي مجموعة عناصر HTML وسمات ARIA تمثّل أفضل ممارسة لإتاحة الوصول في واجهة الاختبارات الثنائية اللغة؟",
        questionEn:
          "Which combination of HTML semantics and ARIA attributes represents best accessibility practice in a bilingual exam UI?",
        optionsAr: [
          "استخدام `<div>` لكل سؤال وخيار مع `@click` فقط ودون أي تسمية لنتيجة الاختبار.",
          'استخدام `<fieldset>` و`<legend>` لربط كل سؤال بخيارات `<input type="radio">`، مع `<progress>` ومنطقة `role="status" aria-live="polite"` للنتيجة ومزامنة `lang` و`dir`.',
          'استخدام `v-html` مع `tabindex="5"` على كل عنصر في الصفحة.',
          "إخفاء أزرار الاختيار عن لوحة المفاتيح والاكتفاء بالتفاعل بالفأرة.",
        ],
        optionsEn: [
          "Clickable `<div>` elements for every question and choice with no status region.",
          'Semantic `<fieldset>` and `<legend>` grouping `<input type="radio">` options, `<progress>`, a `role="status" aria-live="polite"` result banner, and synced `lang`/`dir` attributes.',
          'Rendering every prompt via `v-html` with positive `tabindex="5"` values.',
          "Hiding radio inputs from keyboard navigation in favor of mouse clicks only.",
        ],
        answer: 1,
        explanationAr:
          'الوسوم الدلالية (`fieldset`/`legend`/`radio`/`progress`) مع `aria-live="polite"` ومزامنة `lang` و`dir` تضمن تجربة سلسة للوحة المفاتيح وقارئات الشاشة في RTL وLTR.',
        explanationEn:
          'Semantic `fieldset`/`legend`/`radio`/`progress` elements paired with `aria-live="polite"` and synchronized `lang`/`dir` ensure accessible keyboard and screen-reader support in both RTL and LTR.',
      },
    ],
  },
];
