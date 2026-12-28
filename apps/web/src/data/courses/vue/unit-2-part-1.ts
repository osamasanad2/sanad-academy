import type { CourseLesson } from "@/data/course-types";

export const vueUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "vue-router-navigation-guards",
    titleAr: "التوجيه بـ`Vue Router 4` وحراس التنقل",
    titleEn: "Vue Router 4, dynamic routes, and navigation guards",
    summaryAr:
      "بناء نظام توجيه متكامل لتطبيقات الصفحة الواحدة (SPA) باستخدام Vue Router 4: تهيئة `createRouter` و`createWebHistory`، المسارات الديناميكية مع `props: true`، المسارات المتداخلة والتحميل الكسول (Lazy Route Imports)، وحراس التنقل مثل `beforeEach` مع `RouteMeta` المُنمّطة، مع تطبيق قاعدتَين أمنيتين أساسيتين: التحقق من الصلاحيات على الخادم دائمًا ومنع ثغرات التحويل المفتوح (Open Redirect) في معامل `?redirect=`.",
    summaryEn:
      "Designing production SPA routing with Vue Router 4: configuring `createRouter` and `createWebHistory`, decoupling dynamic route params via `props: true`, composing nested layouts and lazy-loaded route chunks, authoring typed `beforeEach` navigation guards with `RouteMeta`, and enforcing two non-negotiable security rules—never relying on client-only guards for authorization and preventing open-redirect vulnerabilities on `?redirect=`.",
    duration: "105 دقيقة",
    source: "https://router.vuejs.org/guide/advanced/navigation-guards.html",
    prerequisitesAr: [
      "إتقان أساسيات Vue 3 و`<script setup lang=\"ts\">` وتمرير الخصائص (`defineProps`) والمراقبين (`watch`).",
      "فهم بنية عناوين URL (المسارات ومعاملات الاستعلام) ومفهوم تطبيقات الصفحة الواحدة (SPA).",
    ],
    prerequisitesEn: [
      "Solid command of Vue 3 `<script setup lang=\"ts\">`, `defineProps`, and watchers (`watch`).",
      "Understanding of URL anatomy (paths, query strings) and Single-Page Application (SPA) navigation.",
    ],
    objectivesAr: [
      "تهيئة `Vue Router 4` عبر `createRouter` و`createWebHistory` وربطه بالتطبيق وعرض الصفحات بـ`<RouterView>` و`<RouterLink>`.",
      "تصميم مسارات ديناميكية بقيود تعبيرات نمطية وتمرير المعاملات كخصائص عبر `props: true` لفصل المكوّن عن `useRoute()`.",
      "تنظيم الواجهات المعقدة باستخدام المسارات المتداخلة (`children`) وتقليل الحزمة الأولية عبر الاستيراد الكسول (`() => import(...)`).",
      "كتابة حراس تنقل عامّين مثل `beforeEach` مع توسيع نوع `RouteMeta` في TypeScript للتحكم في تدفق الجلسات وتجربة المستخدم.",
      "منع ثغرات Open Redirect عند التعامل مع `?redirect=` والتأكيد على أن التفويض الحقيقي يُفرض على الخادم وليس في المتصفح.",
    ],
    objectivesEn: [
      "Configure Vue Router 4 with `createRouter` and `createWebHistory`, register it on the app instance, and navigate with `<RouterView>` and `<RouterLink>`.",
      "Model dynamic route segments with regex constraints and pass parameters via `props: true` to decouple views from `useRoute()`.",
      "Structure shared layouts with nested `children` routes and reduce initial bundle size via lazy dynamic imports (`() => import(...)`).",
      "Author strongly typed `beforeEach` navigation guards using TypeScript `RouteMeta` module augmentation.",
      "Prevent open-redirect attacks when handling `?redirect=` query params and enforce real authorization strictly on the server.",
    ],
    explanationAr: [
      "يُعدّ **Vue Router 4** مكتبة التوجيه الرسمية لـ Vue 3، ومهمتها ربط عناوين URL في شريط المتصفح بشجرة المكوّنات المعروضة دون إعادة تحميل الصفحة بالكامل. عند استخدام `createWebHistory()`، يستفيد الموجّه من واجهة **HTML5 History API** لتوليد عناوين نظيفة مثل `/courses/vue-3/lessons/1` بدل الروابط المعتمدة على `#`. ويتطلب هذا النمط ضبط خادم الإنتاج (مثل Nginx أو خادم تطبيق) لإعادة توجيه المسارات غير المعروفة إلى `index.html` كي لا يرجع الخادم خطأ `404` عند تحديث الصفحة مباشرةً.",
      "في التطبيقات الواقعية نادرًا ما تكون المسارات ثابتة؛ بل تحمل معرّفات ديناميكية مثل `/courses/:slug`، كما تتكرر تخطيطات مشتركة كالشريط الجانبي أو لوحة التحكم حول صفحات فرعية متغيّرة. يوفّر Vue Router 4 دعمًا أصليًا للمسارات الديناميكية والمتداخلة (`children`)، كما يتيح خيار `props: true` تمرير معاملات المسار تلقائيًا كـ `props` إلى المكوّن، ما يجعل مكوّن الصفحة قابلًا لإعادة الاستخدام والاختبار بمعزل عن الموجّه.",
      "ومع نمو التطبيق إلى عشرات الصفحات، يصبح تضمين كل شيفرات الصفحات في حزمة JavaScript واحدة عبئًا على سرعة التحميل الأولي. لذلك يعتمد Vue Router 4 على **الاستيراد الديناميكي الكسول (`() => import(...)`)** الذي يتكامل مع Vite لتقسيم كل مسار إلى ملف مستقل (Chunk) لا يُحمَّل إلا عند زيارة المستخدم لذلك المسار فعليًا.",
      "للتحكم في الانتقال بين الصفحات — مثل تحويل الزائر غير المسجّل إلى صفحة تسجيل الدخول أو حفظ عنوان الصفحة المطلوبة في `?redirect=` — يوفّر الموجّه **حراس التنقل (Navigation Guards)** مثل `router.beforeEach`. في Vue Router 4 يُفضّل إرجاع قيمة مباشرة (`true` للسماح، أو كائن مسار لإعادة التوجيه، أو `false` للإلغاء) بدل دالة `next()` القديمة، مع تذكّر مبدأ أمني جوهري: حراس الواجهة لتحسين تجربة المستخدم فقط ولا يغنون أبدًا عن فرض المصادقة والتفويض على الخادم.",
    ],
    explanationEn: [
      "**Vue Router 4** is the official routing library for Vue 3, mapping browser URLs to component hierarchies without full-page reloads. Using `createWebHistory()` leverages the browser's **HTML5 History API** to produce clean paths such as `/courses/vue-3/lessons/1` instead of hash fragments. Because direct reloads hit the server at that path, production web servers must configure a fallback rule serving `index.html` for non-asset routes.",
      "Real-world applications rarely rely on flat static routes alone. They need parameterized segments (`/courses/:slug`) and persistent layout shells (sidebars, dashboard headers) wrapping nested child views (`children`). Setting `props: true` on a route passes dynamic parameters directly as standard component props, decoupling view components from `useRoute()` and making them straightforward to reuse and unit-test.",
      "As an application grows to dozens of views, eagerly bundling every page degrades First Contentful Paint. Vue Router 4 embraces **lazy route imports** (`() => import(...)`), allowing Vite and Rollup to emit separate JavaScript chunks per route and fetch them on demand only when a user navigates there.",
      "To coordinate access flows—such as redirecting unauthenticated visitors to `/login?redirect=...` or gating instructor dashboards—Vue Router provides **Navigation Guards** (`beforeEach`, `beforeEnter`, `onBeforeRouteLeave`). Modern Vue Router 4 guards return a boolean or target route location rather than invoking the legacy `next()` callback. Crucially, client-side guards are strictly UX flow control; real authorization must always be enforced on the backend API.",
    ],
    sections: [
      {
        title: {
          ar: "تهيئة `createRouter` و`createWebHistory` وبنية المسارات الأساسية",
          en: "Configuring `createRouter`, `createWebHistory`, and core route definitions",
        },
        paragraphs: {
          ar: [
            "يبدأ إعداد التوجيه بإنشاء مثيل الموجّه عبر `createRouter` وتمرير سجل التاريخ (`history: createWebHistory(import.meta.env.BASE_URL)`) ومصفوفة المسارات `routes`. يُنصح دائمًا بإعطاء كل مسار اسمًا فريدًا (`name`) واستخدام الروابط المسماة (`{ name: 'course-detail', params: { slug } }`) بدل لصق السلاسل النصية يدويًا، حتى لو تغيّر نمط الرابط لاحقًا.",
            "أضف دائمًا مسار التقاط شامل (`/:pathMatch(.*)*`) في نهاية الجدول لعرض صفحة `NotFoundView` مخصّصة عند إدخال رابط غير موجود، ثم سجّل الموجّه في `main.ts` عبر `app.use(router)` قبل `app.mount('#app')`.",
          ],
          en: [
            "Routing setup starts by instantiating `createRouter` with `history: createWebHistory(import.meta.env.BASE_URL)` and a typed `RouteRecordRaw[]` array. Always assign a unique `name` to each route and navigate via named route locations (`{ name: 'course-detail', params: { slug } }`) so path refactors never silently break links.",
            "Include a catch-all `/:pathMatch(.*)*` route at the bottom of your route table to render a dedicated 404 view, then register the router plugin via `app.use(router)` in `src/main.ts` before mounting the app.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/router/index.ts
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";
import HomeView from "@/views/HomeView.vue";

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: HomeView,
  },
  {
    // Dynamic segment with regex constraint: lowercase letters, digits, hyphens
    path: "/courses/:slug([a-z0-9-]+)",
    name: "course-detail",
    component: () => import("@/views/CourseDetailView.vue"),
    props: true,
  },
  {
    path: "/:pathMatch(.*)*",
    name: "not-found",
    component: () => import("@/views/NotFoundView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
  scrollBehavior(_to, _from, savedPosition) {
    return savedPosition ?? { top: 0 };
  },
});`,
          explanation: {
            ar: "يُنشئ الملف موجّهًا يعتمد على History API مع قيد تعبير نمطي على `:slug` وتفعيل `props: true` وإعادة موضع التمرير تلقائيًا عند التنقل.",
            en: "Creates a History-mode router with a regex-constrained `:slug` param, `props: true` decoupling, lazy route chunks, and automatic scroll restoration.",
          },
          expectedOutput:
            "Navigates cleanly between `/`, `/courses/vue-3`, and unknown URLs (rendering NotFoundView) while restoring scroll position on back/forward navigation.",
        },
      },
      {
        title: {
          ar: "المسارات الديناميكية مع `props: true` وإعادة استخدام المكوّن",
          en: "Dynamic route params with `props: true` and component reuse",
        },
        paragraphs: {
          ar: [
            "عندما تفعّل `props: true` في تعريف المسار، يحقن Vue Router معاملات `route.params` مباشرةً كخصائص (`defineProps`) في المكوّن. هذا يزيل الاقتران الصارم بـ `useRoute()` ويسمح باختبار المكوّن بتمرير `slug` عادي في الاختبارات أو إعادة استخدامه داخل نافذة منبثقة.",
            "انتبه إلى سلوك جوهري في الأداء: عند انتقال المستخدم من `/courses/vue-3` إلى `/courses/typescript`، **يعيد Vue Router استخدام نفس مثيل المكوّن** بدل هدمه وإعادة بنائه. لذلك لا تُنفّذ خطافات `onMounted` مجددًا! في Vue 3.5+، بفضل Reactive Props Destructure، يمكنك مراقبة الخاصية `() => slug` عبر `watch` مع `{ immediate: true }` لتحديث البيانات فور تغيّر المعامل.",
          ],
          en: [
            "Enabling `props: true` maps `route.params` directly into the view component's `defineProps`. This removes tight coupling to `useRoute()`, making the component easier to test in isolation or embed outside a router context.",
            "Keep an important lifecycle subtlety in mind: navigating from `/courses/vue-3` to `/courses/typescript` **reuses the same component instance** rather than unmounting and remounting it, so `onMounted` will not fire again. With Vue 3.5+ Reactive Props Destructure, watch `() => slug` with `{ immediate: true }` (or use `onBeforeRouteUpdate`) to react cleanly to parameter changes.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { ref, watch } from "vue";
import { useRouter } from "vue-router";

interface Props {
  slug: string;
}

// Vue 3.5+ Reactive Props Destructure populated by route \`props: true\`
const { slug } = defineProps<Props>();
const router = useRouter();

const courseTitle = ref("");

watch(
  () => slug,
  (nextSlug) => {
    // Trigger data reload whenever the route param changes on the same instance
    courseTitle.value = \`Course: \${nextSlug.replace(/-/g, " ")}\`;
  },
  { immediate: true },
);

function goToNextCourse(): void {
  void router.push({ name: "course-detail", params: { slug: "pinia-architecture" } });
}
</script>

<template>
  <section class="course-view">
    <h1>{{ courseTitle }}</h1>
    <p>Active slug: {{ slug }}</p>
    <button type="button" @click="goToNextCourse">Next Course</button>
  </section>
</template>`,
          explanation: {
            ar: "يستقبل المكوّن `slug` كخاصية عادية بفضل `props: true`، ويراقب تغيّره عبر `watch` مع `immediate: true` لمعالجة الانتقال بين دورتين على نفس المكوّن.",
            en: "The view accepts `slug` as a standard typed prop via `props: true` and watches `() => slug` with `immediate: true` so same-route param transitions stay synchronized.",
          },
          expectedOutput:
            "Initially displays 'Course: vue 3' and updates seamlessly to 'Course: pinia architecture' when the button triggers `router.push` without unmounting the view.",
        },
      },
      {
        title: {
          ar: "المسارات المتداخلة (`children`) والتحميل الكسول (Lazy Imports)",
          en: "Nested routes (`children`) and lazy-loaded route chunks",
        },
        paragraphs: {
          ar: [
            "تسمح **المسارات المتداخلة** بتعريف مكوّن تخطيط أب (مثل `DashboardLayout.vue`) يحتوي على الشريط العلوي والقائمة الجانبية وبداخله `<RouterView />` فرعي يعرض الصفحات الابنة. لاحظ أن مسارات الأبناء داخل `children` لا تبدأ بـ `/` (مثل `path: 'settings'`) لتُلحق تلقائيًا بمسار الأب `/dashboard/settings`، بينما يمثّل `path: ''` المسار الافتراضي للأب.",
            "وبدمج المسارات المتداخلة مع **الاستيراد الكسول** `() => import('@/views/dashboard/SettingsView.vue')`، يحمّل المتصفح حزمة لوحة التحكم وإعداداتها فقط عند دخول المستخدم إليها، مما يحافظ على صغر الحزمة الابتدائية للصفحة الرئيسية وصفحة الدخول.",
          ],
          en: [
            "**Nested routes** pair a persistent layout shell component (such as `DashboardLayout.vue`) with an inner `<RouterView />` that renders child views. Child `path` entries omit a leading `/` (e.g., `path: 'settings'` resolves to `/dashboard/settings`), while `path: ''` serves as the default index child.",
            "Combining nested layouts with **lazy route imports** (`() => import('@/views/dashboard/SettingsView.vue')`) ensures Vite splits heavy dashboard views into separate chunks fetched only when needed, keeping landing and login bundles lean.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/router/dashboard-routes.ts
import type { RouteRecordRaw } from "vue-router";

export const dashboardRoutes: RouteRecordRaw = {
  path: "/dashboard",
  // Lazy-loaded layout shell containing a nested <RouterView />
  component: () => import("@/layouts/DashboardLayout.vue"),
  meta: { requiresAuth: true },
  children: [
    {
      path: "",
      name: "dashboard-overview",
      component: () => import("@/views/dashboard/OverviewView.vue"),
    },
    {
      path: "courses",
      name: "dashboard-courses",
      component: () => import("@/views/dashboard/MyCoursesView.vue"),
    },
    {
      path: "admin",
      name: "dashboard-admin",
      component: () => import("@/views/dashboard/AdminPanelView.vue"),
      meta: { requiresAuth: true, requiredRole: "admin" },
    },
  ],
};`,
          explanation: {
            ar: "ترث المسارات الابنة `meta.requiresAuth` عند فحص `to.matched`، بينما يضيف المسار الفرعي `admin` قيد دور إضافي مع تحميل كل صفحة في حزمة مستقلة.",
            en: "Child routes inherit parent layout and `meta.requiresAuth` via `to.matched`, while the `admin` child adds a stricter role hint and every view is code-split.",
          },
          expectedOutput:
            "Visits to `/dashboard`, `/dashboard/courses`, and `/dashboard/admin` share `DashboardLayout.vue` and lazily download only the active child chunk.",
        },
        table: {
          title: {
            ar: "مقارنة أنماط التوجيه وخيارات التحميل في Vue Router 4",
            en: "Comparison of routing patterns and loading options in Vue Router 4",
          },
          headers: {
            ar: ["الميزة / الخيار", "السلوك التقني", "متى نستخدمها؟"],
            en: ["Feature / Option", "Technical behavior", "When to use"],
          },
          rows: [
            {
              cellsAr: [
                "`createWebHistory()`",
                "يستخدم History API بعناوين نظيفة بدون `#`",
                "التطبيقات الإنتاجية مع إعداد fallback على الخادم لـ `index.html`",
              ],
              cellsEn: [
                "`createWebHistory()`",
                "Uses HTML5 History API for clean URLs without `#`",
                "Production SPAs with server fallback configured to `index.html`",
              ],
            },
            {
              cellsAr: [
                "`props: true`",
                "يمرّر `route.params` كخصائص إلى `defineProps`",
                "لفصل مكوّنات الصفحات عن الموجّه وتسهيل اختبارها وإعادة استخدامها",
              ],
              cellsEn: [
                "`props: true`",
                "Maps `route.params` directly into component `defineProps`",
                "Decoupling views from the router for cleaner testing and reuse",
              ],
            },
            {
              cellsAr: [
                "`() => import(...)`",
                "تقسيم الشيفرة (Code Splitting) وتحميلها عند الطلب",
                "معظم المسارات الثانوية ولوحات التحكم لتقليل زمن التحميل الأولي",
              ],
              cellsEn: [
                "`() => import(...)`",
                "Route-level code splitting fetched on first visit",
                "Most non-critical views and dashboards to minimize initial JS payload",
              ],
            },
            {
              cellsAr: [
                "`children`",
                "تصيير مكوّن فرعي داخل `<RouterView />` لمكوّن تخطيط أب",
                "التخطيطات المشتركة كلوحات التحكم وصفحات الإعدادات متعددة التبويبات",
              ],
              cellsEn: [
                "`children`",
                "Renders nested views inside a parent layout's `<RouterView />`",
                "Shared shells like dashboards, account settings, or tabbed workspaces",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حراس التنقل `beforeEach` مع `RouteMeta` وأمن التحويلات",
          en: "Typed `beforeEach` navigation guards and redirect security",
        },
        paragraphs: {
          ar: [
            "يتيح لك TypeScript توسيع الواجهة `RouteMeta` داخل وحدة `'vue-router'` لتعريف حقول مخصّصة مثل `requiresAuth?: boolean` و`requiredRole?: 'student' | 'instructor' | 'admin'` بفحص أنواع صارم. في الحارس العام `router.beforeEach(async (to) => { ... })`، نفحص `to.matched.some((record) => record.meta.requiresAuth)` حتى تشمل الحماية المسار الأب وكل أبنائه تلقائيًا.",
            "عند تحويل المستخدم غير المصادق عليه إلى `/login` مع حفظ وجهته الأصلية في `?redirect=`، تظهر ثغرة خطيرة تُعرف بـ **التحويل المفتوح (Open Redirect)** إذا أعاد التطبيق توجيه المستخدم مباشرةً إلى قيمة `?redirect=` دون تحقق؛ إذ يمكن لمهاجم إرسال رابط مثل `/login?redirect=https://evil.example` أو `/login?redirect=//evil.example` لخداع الضحية بعد تسجيل الدخول. لذلك يجب تمرير قيمة `redirect` دائمًا عبر دالة تحقق صارمة تقبل فقط المسارات النسبية الداخلية التي تبدأ بـ `/` واحدة ولا تبدأ بـ `//` ولا تحتوي على `\\` أو بروتوكول خارجي.",
          ],
          en: [
            "TypeScript module augmentation on `'vue-router'` lets you strongly type `RouteMeta` fields such as `requiresAuth?: boolean` and `requiredRole?: 'student' | 'instructor' | 'admin'`. Inside `router.beforeEach(async (to) => { ... })`, check `to.matched.some((record) => record.meta.requiresAuth)` so parent metadata automatically covers all nested children.",
            "When redirecting unauthenticated users to `/login?redirect=...`, blindly navigating to the raw query value after login opens an **Open Redirect** vulnerability: an attacker can craft `/login?redirect=https://evil.example` or `/login?redirect=//evil.example` to phish users right after sign-in. Always pass the `redirect` parameter through a strict same-origin relative-path allowlist that requires a single leading `/`, rejects `//` or backslashes `\\`, and falls back to a safe internal route.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/router/guards.ts
import type { Router } from "vue-router";
import { useAuthStore } from "@/stores/auth";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    requiredRole?: "student" | "instructor" | "admin";
  }
}

/**
 * Validates post-login redirect targets to prevent Open Redirect attacks.
 * Accepts only same-origin relative paths starting with a single "/".
 */
export function sanitizeRedirectPath(rawTarget: unknown, fallback = "/dashboard"): string {
  if (typeof rawTarget !== "string") return fallback;
  const trimmed = rawTarget.trim();
  if (!trimmed.startsWith("/") || trimmed.startsWith("//") || trimmed.includes("\\\\")) {
    return fallback;
  }
  try {
    // Verify the resolved URL stays strictly on the current origin
    const parsed = new URL(trimmed, "https://app.internal");
    if (parsed.origin !== "https://app.internal") return fallback;
    return \`\${parsed.pathname}\${parsed.search}\${parsed.hash}\`;
  } catch {
    return fallback;
  }
}

export function registerAuthGuards(router: Router): void {
  router.beforeEach(async (to) => {
    const auth = useAuthStore();

    // Ensure session state is hydrated once from the backend (/api/auth/me)
    if (!auth.initialized) {
      await auth.fetchCurrentUser();
    }

    const needsAuth = to.matched.some((record) => record.meta.requiresAuth);
    if (needsAuth && !auth.isAuthenticated) {
      return {
        name: "login",
        query: { redirect: sanitizeRedirectPath(to.fullPath) },
      };
    }

    const requiredRole = to.matched
      .map((record) => record.meta.requiredRole)
      .find((role) => role !== undefined);

    if (requiredRole && auth.user?.role !== requiredRole) {
      return { name: "forbidden" };
    }

    return true;
  });
}`,
          explanation: {
            ar: "يوسّع المثال نوع `RouteMeta`، ويتحقق من مصادقة الجلسة ودور المستخدم عبر `beforeEach` بإرجاع كائن المسار مباشرة، مع دالة `sanitizeRedirectPath` لمنع Open Redirect.",
            en: "Augments `RouteMeta`, hydrates auth state once, checks `to.matched` for auth and role requirements using modern return-value guards, and enforces `sanitizeRedirectPath` against open redirects.",
          },
          expectedOutput:
            "Redirects unauthenticated visitors to `/login?redirect=/dashboard/courses`, blocks unauthorized roles with `/forbidden`, and rejects external targets like `//evil.test` back to `/dashboard`.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية غير قابلة للتفاوض: حراس التنقل في الواجهة ليسوا تفويضًا حقيقيًا",
            en: "Non-negotiable security rule: client-side route guards are NOT real authorization",
          },
          body: {
            ar: "كل شيفرة JavaScript في المتصفح تقع تحت سيطرة المستخدم؛ يستطيع أي شخص تعديل حالة المتجر في DevTools أو استدعاء نقاط نهاية الـ API مباشرةً بـ `curl` متجاوزًا `router.beforeEach` بالكامل. لذلك فإن حراس Vue Router مسؤولون فقط عن تجربة المستخدم (إخفاء الشاشات غير المخصّصة وتوجيه المستخدم لصفحة الدخول). **التحقق الفعلي من الهوية والصلاحيات يجب أن يُنفَّذ على الخادم في كل طلب API** مع إرجاع `401 Unauthorized` أو `403 Forbidden`، كما يجب تعقيم معامل `?redirect=` دائمًا لمنع هجمات Open Redirect.",
            en: "All browser JavaScript runs in an untrusted environment: anyone can mutate Pinia state in DevTools or call your backend API directly with `curl`, bypassing `router.beforeEach` completely. Client-side navigation guards exist strictly for UX routing—never as a security boundary. **Every protected API endpoint must enforce authentication and role/ownership authorization on the server** (returning `401`/`403`), and every `?redirect=` target must be validated against a strict relative-path allowlist to block open redirects.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حدوث حلقة إعادة توجيه لا نهائية (Infinite Redirect Loop) داخل `beforeEach`",
          en: "Triggering an infinite redirect loop inside `beforeEach`",
        },
        body: {
          ar: "إذا طبّقت شرط `if (!auth.isAuthenticated) return { name: 'login' }` على جميع المسارات دون استثناء مسار `login` نفسه (أو دون اشتراط `to.meta.requiresAuth`)، سيعيد الحارس توجيه `/login` إلى `/login` إلى ما لا نهاية. تحقّق دائمًا من `requiresAuth` أو استثنِ المسارات العامة صراحةً.",
          en: "Returning `{ name: 'login' }` whenever `!auth.isAuthenticated` without checking `to.meta.requiresAuth` (or `to.name !== 'login'`) causes Vue Router to redirect `/login` to itself infinitely. Always gate redirects on route metadata or explicit public-route checks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `onMounted` لتحديث البيانات عند تغيّر معامل المسار الديناميكي",
          en: "Relying on `onMounted` to refetch data when a dynamic route param changes",
        },
        body: {
          ar: "عند التنقل بين `/courses/a` و`/courses/b` يُعاد استخدام نفس مثيل المكوّن فلا يُستدعى `onMounted` ثانيةً، فتبقى بيانات الدورة القديمة ظاهرة. راقب الخاصية `() => slug` عبر `watch(..., { immediate: true })` أو استخدم `onBeforeRouteUpdate`.",
          en: "Navigating from `/courses/a` to `/courses/b` reuses the existing view instance, so `onMounted` never re-runs and stale data stays on screen. Watch `() => slug` with `{ immediate: true }` or handle updates via `onBeforeRouteUpdate`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم مسارات متداخلة مع تحميل كسول وتمرير `props: true`",
          en: "Exercise 1: Author nested lazy routes with `props: true`",
        },
        prompt: {
          ar: "اكتب مصفوفة مسارات `RouteRecordRaw[]` لمنصة تعليمية تضم مسارًا أبًا `/academy` يستخدم التخطيط الكسول `AcademyLayout.vue` مع مسارين ابنين: الصفحة الافتراضية `courses` ومسار ديناميكي `courses/:courseSlug/lessons/:lessonId` مقيّد برقم صحيح لـ `lessonId` ويمرّر المعاملات كـ `props` محوّلة لنوع رقمي.",
          en: "Define a typed `RouteRecordRaw[]` configuration for a learning platform with a lazy parent layout `/academy` (`AcademyLayout.vue`) and two lazy children: an index `courses` list and a dynamic `courses/:courseSlug/lessons/:lessonId` route whose `lessonId` is regex-constrained to digits and converted to a `number` via a route `props` function.",
        },
        requirements: {
          ar: [
            "استخدم الاستيراد الكسول `() => import(...)` للتخطيط الأب ولكلا المسارين الابنين.",
            "قيّد `:lessonId` بالتعبير النمطي `(\\d+)`.",
            "استخدم دالة `props: (route) => ({ ... })` لتحويل `lessonId` إلى `Number` وتمرير `courseSlug` كنص.",
            "أضف `meta: { requiresAuth: true }` على المسار الأب.",
          ],
          en: [
            "Use lazy dynamic imports `() => import(...)` for the parent layout and both children.",
            "Constrain `:lessonId` with the regex `(\\d+)`.",
            "Use a `props: (route) => ({ ... })` function to coerce `lessonId` to a `number` alongside `courseSlug`.",
            "Attach `meta: { requiresAuth: true }` on the parent route.",
          ],
        },
        hint: {
          ar: "يمكن أن يأخذ الخيار `props` في Vue Router 4 دالة تستقبل `route` وتعيد كائن الخصائص المطابق لواجهة المكوّن.",
          en: "Vue Router 4 allows `props` to be a function `(route) => ({ ... })` that transforms string params into typed props.",
        },
        solution: {
          language: "typescript",
          code: `import type { RouteRecordRaw } from "vue-router";

export const academyRoutes: RouteRecordRaw[] = [
  {
    path: "/academy",
    component: () => import("@/layouts/AcademyLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "academy-courses",
        component: () => import("@/views/academy/CoursesIndexView.vue"),
      },
      {
        path: "courses/:courseSlug([a-z0-9-]+)/lessons/:lessonId(\\\\d+)",
        name: "academy-lesson",
        component: () => import("@/views/academy/LessonPlayerView.vue"),
        props: (route) => ({
          courseSlug: String(route.params.courseSlug),
          lessonId: Number(route.params.lessonId),
        }),
      },
    ],
  },
];`,
          explanation: {
            ar: "تحقّق الدالة في `props` تحويلًا آمنًا لـ `lessonId` إلى رقم مع ضمان القيد `\\d+` في المسار، ويُحمّل كل مكوّن كسولًا عند الزيارة فقط.",
            en: "The `props` function coerces the regex-validated `lessonId` into a `number`, while lazy imports keep every layout and view in its own chunk.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحصين إعادة التوجيه بعد تسجيل الدخول ضد Open Redirect",
          en: "Exercise 2: Harden post-login redirects against Open Redirect",
        },
        prompt: {
          ar: "أكمل مكوّن `LoginView.vue` بحيث يقرأ معامل الاستعلام `route.query.redirect` بعد نجاح تسجيل الدخول، ويتحقق من أنه مسار داخلي آمن ضمن قائمة مسموح بها (تبدأ بـ `/dashboard` أو `/courses`) قبل استدعاء `router.replace()`، ويرجع إلى `/dashboard` لأي قيمة خبيثة أو غير صالحة.",
          en: "Implement a `LoginView.vue` handler that reads `route.query.redirect` after successful login, validates that it is a safe internal path matching an explicit prefix allowlist (`/dashboard` or `/courses`) before calling `router.replace()`, and falls back to `/dashboard` for any unsafe or external value.",
        },
        requirements: {
          ar: [
            "ارفض القيم التي لا تبدأ بـ `/` مفردة أو تبدأ بـ `//` أو تحتوي على `\\` أو مصفوفة query.",
            "اسمح فقط بالمسارات الداخلية التي تبدأ بـ `/dashboard` أو `/courses`.",
            "استخدم `router.replace()` بدل `push()` كي لا يرجع زر الرجوع لصفحة الدخول.",
          ],
          en: [
            "Reject non-strings, arrays, protocol-relative `//` URLs, backslashes `\\`, and external origins.",
            "Allow only internal paths starting with `/dashboard` or `/courses`.",
            "Use `router.replace()` so the browser Back button does not return to the login form.",
          ],
        },
        hint: {
          ar: "تحقّق أولًا بـ `typeof raw === 'string'` ثم حلّل المسار عبر `new URL(raw, 'https://app.internal')` وتحقق من `parsed.origin` وبداية `parsed.pathname`.",
          en: "Check `typeof raw === 'string'`, parse against a dummy base `new URL(raw, 'https://app.internal')`, and verify both `parsed.origin` and allowed `parsed.pathname` prefixes.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { useRoute, useRouter } from "vue-router";

const ALLOWED_PREFIXES = ["/dashboard", "/courses"] as const;
const route = useRoute();
const router = useRouter();

function resolveSafeRedirect(raw: unknown): string {
  if (typeof raw !== "string") return "/dashboard";
  if (!raw.startsWith("/") || raw.startsWith("//") || raw.includes("\\\\")) {
    return "/dashboard";
  }
  try {
    const url = new URL(raw, "https://app.internal");
    if (url.origin !== "https://app.internal") return "/dashboard";
    const allowed = ALLOWED_PREFIXES.some(
      (prefix) => url.pathname === prefix || url.pathname.startsWith(\`\${prefix}/\`),
    );
    return allowed ? \`\${url.pathname}\${url.search}\${url.hash}\` : "/dashboard";
  } catch {
    return "/dashboard";
  }
}

async function onLoginSuccess(): Promise<void> {
  const target = resolveSafeRedirect(route.query.redirect);
  await router.replace(target);
}
</script>

<template>
  <section>
    <h1>Sign In</h1>
    <button type="button" @click="onLoginSuccess">Complete Sign In</button>
  </section>
</template>`,
          explanation: {
            ar: "يمنع الحل هجمات Open Redirect مثل `//evil.com` أو `/dashboard-evil` عبر التحقق الدقيق من الأصل ومن مطابقة المسار التامة أو اللاحقة `/`.",
            en: "Blocks protocol-relative (`//evil.com`), backslash, and lookalike prefix (`/dashboard-evil`) attacks by checking exact prefix or trailing slash on the parsed pathname.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `createWebHistory()` للمسارات النظيفة مع ضبط إعادة توجيه الخادم إلى `index.html`.",
      "فعّل `props: true` أو دالة `props` لفصل مكوّنات الصفحات عن `useRoute()` وتسهيل اختبارها.",
      "راقب تغيّر معاملات المسار بـ `watch` لأن Vue Router يعيد استخدام نفس مثيل المكوّن عند تبدّل المعامل فقط.",
      "قسّم المسارات عبر الاستيراد الكسول `() => import(...)` ونظّم التخطيطات المشتركة بـ `children`.",
      "لا تعتمد على حراس الواجهة كحماية أمنية بديلة عن الخادم، وعقّم دائمًا `?redirect=` ضد ثغرة Open Redirect.",
    ],
    takeawaysEn: [
      "Use `createWebHistory()` for clean URLs paired with server-side fallback to `index.html`.",
      "Enable `props: true` (or a `props` mapper function) to decouple view components from `useRoute()`.",
      "Watch dynamic route props because Vue Router reuses the same component instance across param changes.",
      "Use lazy route imports `() => import(...)` and nested `children` layouts to scale cleanly.",
      "Never treat client-side navigation guards as backend authorization, and always validate `?redirect=` against open redirects.",
    ],
    glossary: [
      {
        term: "HTML5 History Mode (`createWebHistory`)",
        definition: {
          ar: "نمط توجيه يستخدم واجهة `history.pushState` في المتصفح لتحديث عنوان URL بشكل نظيف دون علامة `#`.",
          en: "A router history mode backed by `history.pushState` that produces clean paths without hash fragments.",
        },
      },
      {
        term: "Navigation Guard (`beforeEach`)",
        definition: {
          ar: "دالة اعتراضية تعمل قبل أو بعد التنقل بين المسارات للسماح بالانتقال أو إلغائه أو إعادة توجيهه.",
          en: "A hook executed during the navigation lifecycle that can allow, cancel, or redirect a route transition.",
        },
      },
      {
        term: "Route Meta (`RouteMeta`)",
        definition: {
          ar: "كائن بيانات وصفية مرفق بتعريف المسار (مثل `requiresAuth` أو عنوان الصفحة) وتقرؤه الحراس والمكوّنات.",
          en: "A custom metadata object attached to route records (e.g., `requiresAuth`, roles) inspected by guards and layouts.",
        },
      },
      {
        term: "Lazy Route Import",
        definition: {
          ar: "استيراد ديناميكي `() => import(...)` يؤجّل تنزيل شيفرة الصفحة حتى يطلبها المستخدم فعليًا.",
          en: "A dynamic `() => import(...)` component factory that splits a route into an on-demand bundle chunk.",
        },
      },
      {
        term: "Open Redirect",
        definition: {
          ar: "ثغرة أمنية تحدث عندما يوجّه التطبيق المستخدم إلى رابط خارجي يحدده المهاجم عبر معامل استعلام مثل `?redirect=`.",
          en: "A vulnerability where an application blindly redirects users to an attacker-controlled external URL supplied via a query parameter.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// src/router/index.ts — Complete Vue Router 4 setup with guards & open-redirect defense
import { createRouter, createWebHistory, type RouteRecordRaw } from "vue-router";

declare module "vue-router" {
  interface RouteMeta {
    requiresAuth?: boolean;
    title?: string;
  }
}

export function sanitizeRedirect(target: unknown, fallback = "/dashboard"): string {
  if (typeof target !== "string") return fallback;
  if (!target.startsWith("/") || target.startsWith("//") || target.includes("\\\\")) {
    return fallback;
  }
  return target;
}

const routes: RouteRecordRaw[] = [
  {
    path: "/",
    name: "home",
    component: () => import("@/views/HomeView.vue"),
    meta: { title: "Home" },
  },
  {
    path: "/courses/:slug([a-z0-9-]+)",
    name: "course-detail",
    component: () => import("@/views/CourseDetailView.vue"),
    props: true,
  },
  {
    path: "/dashboard",
    component: () => import("@/layouts/DashboardLayout.vue"),
    meta: { requiresAuth: true },
    children: [
      {
        path: "",
        name: "dashboard-home",
        component: () => import("@/views/dashboard/OverviewView.vue"),
      },
    ],
  },
  {
    path: "/login",
    name: "login",
    component: () => import("@/views/LoginView.vue"),
  },
];

export const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes,
});

// Client guard improves UX only — backend APIs still enforce real authz
router.beforeEach((to) => {
  const isAuthenticated = false; // Read from Pinia auth store in real app
  if (to.matched.some((record) => record.meta.requiresAuth) && !isAuthenticated) {
    return {
      name: "login",
      query: { redirect: sanitizeRedirect(to.fullPath) },
    };
  }
  return true;
});`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الأساسية من تفعيل الخيار `props: true` على مسار ديناميكي في Vue Router 4؟",
        questionEn:
          "What is the primary architectural benefit of enabling `props: true` on a dynamic route in Vue Router 4?",
        optionsAr: [
          "يمنع المتصفح من عرض معاملات المسار في شريط العنوان",
          "يمرّر معاملات `route.params` مباشرةً كخصائص `defineProps` مما يفصل المكوّن عن الموجّه ويسهّل اختباره وإعادة استخدامه",
          "يجعل المكوّن يُعاد بناؤه من الصفر عند كل تغيير في المسار",
          "يشفّر معاملات الرابط تلقائيًا قبل إرسالها للخادم",
        ],
        optionsEn: [
          "It hides route parameters from the browser address bar",
          "It maps `route.params` directly into component `defineProps`, decoupling the view from `useRoute()` for easier testing and reuse",
          "It forces Vue Router to unmount and remount the view on every param change",
          "It encrypts URL parameters automatically before network requests",
        ],
        answer: 1,
        explanationAr:
          "عند تفعيل `props: true` يتلقى المكوّن معاملات المسار كخصائص عادية دون الحاجة للاعتماد المباشر على `useRoute()`.",
        explanationEn:
          "With `props: true`, the view consumes route params as ordinary props rather than coupling directly to `useRoute()`.",
      },
      {
        questionAr:
          "لماذا لا تُنفَّذ الدالة داخل `onMounted` عند تنقّل المستخدم من `/courses/vue-3` إلى `/courses/pinia`؟",
        questionEn:
          "Why does `onMounted` NOT re-run when a user navigates from `/courses/vue-3` to `/courses/pinia`?",
        optionsAr: [
          "لأن Vue Router 4 يعطّل خطافات دورة الحياة في المسارات الديناميكية",
          "لأن الاستيراد الكسول يمنع تشغيل `onMounted` أكثر من مرة في الجلسة",
          "لأن Vue Router يعيد استخدام نفس مثيل المكوّن للمسار نفسه مما يتطلب مراقبة تغيّر المعامل عبر `watch` أو `onBeforeRouteUpdate`",
          "لأن `createWebHistory` لا يغيّر عنوان URL في المتصفح",
        ],
        optionsEn: [
          "Because Vue Router 4 disables lifecycle hooks on dynamic routes",
          "Because lazy imports only allow `onMounted` once per browser session",
          "Because Vue Router reuses the same component instance for the matched route, requiring a `watch` on the param or `onBeforeRouteUpdate`",
          "Because `createWebHistory` does not update the browser URL",
        ],
        answer: 2,
        explanationAr:
          "إعادة استخدام المكوّن توفر كلفة الهدم وإعادة الإنشاء، لذا يجب مراقبة تغيّر الخاصية `() => slug` بـ `watch` لتحديث البيانات.",
        explanationEn:
          "Reusing the component instance avoids expensive teardown/mount cycles, so you watch `() => slug` (or use `onBeforeRouteUpdate`) to react to param changes.",
      },
      {
        questionAr:
          "كيف تمنع ثغرة التحويل المفتوح (Open Redirect) عند استخدام معامل الاستعلام `?redirect=` بعد تسجيل الدخول؟",
        questionEn:
          "How should you prevent an Open Redirect vulnerability when reading `?redirect=` after login?",
        optionsAr: [
          "تمرير القيمة مباشرةً إلى `window.location.href` لأنها جاءت من نفس المتصفح",
          "التحقق من أن القيمة نص مسار نسبي داخلي يبدأ بـ `/` مفردة (ورفض `//` و`\\` وأي أصل خارجي) مع الرجوع لمسار افتراضي آمن",
          "الاعتماد على `encodeURIComponent` فقط لتأمين الرابط",
          "تخزين الرابط في `localStorage` قبل إعادة التوجيه",
        ],
        optionsEn: [
          "Assign it directly to `window.location.href` because it originated in the same browser",
          "Validate that it is a same-origin relative path starting with a single `/` (rejecting `//`, `\\`, and external origins) with a safe fallback route",
          "Wrap the string in `encodeURIComponent` only",
          "Store the raw string in `localStorage` before redirecting",
        ],
        answer: 1,
        explanationAr:
          "التحقق من كون المسار نسبيًا داخليًا يبدأ بشرطة مائلة واحدة ويرفض `//evil.com` والروابط الخارجية هو الدفاع المعتمد ضد Open Redirect.",
        explanationEn:
          "Enforcing a single-leading-slash same-origin relative path (rejecting protocol-relative `//` and external origins) reliably stops Open Redirect attacks.",
      },
      {
        questionAr:
          "ما العلاقة الصحيحة بين حارس التنقل `router.beforeEach` وأمان التفويض (Authorization) في التطبيق؟",
        questionEn:
          "What is the correct relationship between `router.beforeEach` and real authorization security?",
        optionsAr: [
          "وجود `beforeEach` يكفي لحماية البيانات السرية ولا حاجة لفحص الصلاحيات في الخادم",
          "حراس التنقل في الواجهة مخصّصون لتجربة المستخدم فقط، بينما يجب فرض المصادقة والصلاحيات فعليًا على الخادم لكل نقطة API",
          "يجب تعطيل `beforeEach` بالكامل لأنها تسبب ثغرات أمنية",
          "تشفير `RouteMeta` يجعل حارس المتصفح مكافئًا لحماية الخادم",
        ],
        optionsEn: [
          "A `beforeEach` guard is sufficient to protect sensitive data without backend checks",
          "Client-side route guards only guide UX; authentication and authorization must always be enforced on the server for every API endpoint",
          "Navigation guards should be avoided completely because they are insecure",
          "Obfuscating `RouteMeta` makes browser guards equivalent to server authorization",
        ],
        answer: 1,
        explanationAr:
          "يمكن لأي مستخدم تجاوز شيفرة المتصفح ومخاطبة الـ API مباشرةً، لذا يبقى الخادم مصدر الحقيقة الأمني الوحيد للتفويض.",
        explanationEn:
          "Any client can bypass browser code and call APIs directly, so the server must remain the sole authoritative enforcement layer for authorization.",
      },
    ],
  },

  {
    slug: "vue-pinia-state-management",
    titleAr: "إدارة الحالة الحديثة بـ`Pinia`",
    titleEn: "Modern state management with Pinia",
    summaryAr:
      "إدارة الحالة المشتركة على مستوى التطبيق باستخدام مكتبة Pinia الرسمية في Vue 3: بناء متاجر Setup Stores عبر `defineStore` بدمج `ref` و`computed` والدوال، الحفاظ على التفاعلية عند التفكيك باستخدام `storeToRefs()`، تركيب المتاجر المتعاونة بأمان، وتصميم إضافات Pinia وحدود حفظ الحالة مع قاعدة أمنية صارمة بعدم تخزين الرموز الحساسة في `localStorage`.",
    summaryEn:
      "Scalable application-wide state management with Pinia, Vue 3's official store library: authoring Setup Stores with `defineStore` (`ref` state, `computed` getters, action functions), preserving reactivity on destructuring via `storeToRefs()`, composing collaborating stores without circular traps, configuring Pinia plugins and persistence boundaries, and never storing sensitive authentication tokens in `localStorage`.",
    duration: "100 دقيقة",
    source: "https://pinia.vuejs.org/core-concepts/",
    prerequisitesAr: [
      "إتقان أساسيات التفاعلية في Vue 3 (`ref` و`computed` و`watch`) والـ Composables.",
      "فهم تدفق البيانات بين المكوّنات (`props` و`emits` و`provide/inject`) ومعرفة متى نحتاج حالة مشتركة.",
    ],
    prerequisitesEn: [
      "Fluency with Vue 3 reactivity (`ref`, `computed`, `watch`) and composables.",
      "Understanding of component data flow (`props`, `emits`, `provide/inject`) and when shared global state is warranted.",
    ],
    objectivesAr: [
      "تسجيل Pinia عبر `createPinia()` وبناء Setup Stores مُنمّطة بالكامل بـ TypeScript عبر `defineStore`.",
      "التمييز بين `storeToRefs()` لتفكيك الحالة والقيم المحسوبة وبين تفكيك الأفعال (Actions) مباشرةً من المتجر.",
      "تركيب متاجر Pinia المترابطة (Store Composition) بطريقة نظيفة تتجنب الاعتماد الدائري (Circular Dependencies).",
      "كتابة إضافات Pinia (`pinia.use`) وضبط حدود التخزين المحلي للتفضيلات غير الحساسة فقط.",
      "تطبيق المبدأ الأمني القاضي بعدم حفظ رموز الجلسة أو JWT في `localStorage` والاعتماد على ملفات تعريف الارتباط `HttpOnly`.",
    ],
    objectivesEn: [
      "Register Pinia via `createPinia()` and author strongly typed Setup Stores using `defineStore`.",
      "Use `storeToRefs()` to preserve reactivity when destructuring state and getters while destructuring actions directly.",
      "Compose multiple Pinia stores cleanly without introducing circular-initialization deadlocks.",
      "Build Pinia plugins (`pinia.use`) and define strict persistence boundaries for non-sensitive UI preferences.",
      "Enforce the security rule against storing auth tokens or secrets in `localStorage`, favoring server-managed `HttpOnly` cookies.",
    ],
    explanationAr: [
      "عندما تتشارك مكوّنات متباعدة في شجرة التطبيق نفس الحالة — مثل بيانات المستخدم المسجّل أو سلة التسوّق أو إشعارات النظام — يصبح تمرير الخصائص عبر عدة طبقات (Prop Drilling) مرهقًا وهشًا. هنا تأتي **Pinia**، مكتبة إدارة الحالة الرسمية لـ Vue 3 وخليفة Vuex، بتصميم خفيف ومتوافق تمامًا مع TypeScript دون الحاجة إلى `mutations` المكررة أو مساحات أسماء معقدة.",
      "توفّر Pinia صيغتين لتعريف المتجر: Option Stores و**Setup Stores**. في مشاريع Vue 3.5+ الحديثة نفضّل **Setup Stores** (`defineStore('id', () => { ... })`) لأنها تتطابق تمامًا مع لغة Composition API؛ حيث تصبح متغيرات `ref()` هي الحالة (State)، وتصبح `computed()` هي القيم المشتقة (Getters)، وتصبح الدوال العادية وغير المتزامنة هي الأفعال (Actions)، مع إمكانية استخدام `watch` أو أي Composable داخل المتجر مباشرةً.",
      "أحد أكثر الأخطاء شيوعًا بين المطورين الجدد هو تفكيك كائن المتجر مباشرةً مثل `const { items, total } = useCartStore()`، مما يكسر التفاعلية لأن المتجر كائن مغلّف بـ `reactive()`. لحل ذلك توفّر Pinia الدالة **`storeToRefs(store)`** التي تحوّل خصائص الحالة والـ Getters فقط إلى مراجع `Ref` قابلة للتفكيك بأمان، بينما تُفكّك الأفعال (الدوال) مباشرةً من كائن المتجر.",
      "وعلى مستوى البنية الإنتاجية، تدعم Pinia تركيب المتاجر معًا وتوسيعها عبر الإضافات (`pinia.use`) لإضافة ميزات عرضية مثل التسجيل أو حفظ تفضيلات الواجهة. غير أن سهولة الحفظ التلقائي في `localStorage` قد توقع المطورين في خطأ أمني جسيم؛ إذ لا يجوز أبدًا تخزين رموز المصادقة (`access_token` أو `refresh_token`) أو البيانات الحساسة في `localStorage` لأنها مكشوفة لأي شيفرة JavaScript في حال حدوث ثغرة XSS.",
    ],
    explanationEn: [
      "When distant components in your tree share mutable state—such as the authenticated user profile, shopping cart, or toast notifications—prop drilling becomes brittle and noisy. **Pinia** is Vue 3's official state management library and the successor to Vuex, offering first-class TypeScript inference, Vue DevTools integration, modular stores, and zero `mutations` boilerplate.",
      "Pinia supports Option Stores and **Setup Stores**. Modern Vue 3.5+ codebases favor **Setup Stores** (`defineStore('id', () => { ... })`) because they mirror Composition API mental models directly: `ref()` values become state, `computed()` properties become getters, and functions (sync or async) become actions—and you can freely invoke watchers or composables inside the store factory.",
      "A classic pitfall is destructuring reactive properties directly from a store (`const { items, total } = useCartStore()`), which breaks reactivity because a Pinia store is wrapped in `reactive()`. Pinia solves this with **`storeToRefs(store)`**, which extracts `Ref` wrappers for state and getters while ignoring methods; actions are simply destructured straight from the store object.",
      "At production scale, Pinia supports composing stores together and extending store behavior via plugins (`pinia.use`). While persistence plugins make syncing to `localStorage` trivial, teams must enforce strict **security boundaries**: persist only benign UI preferences (theme, locale, collapsed sidebar), and never store authentication tokens, session secrets, or sensitive PII in Web Storage where any XSS vector can exfiltrate them.",
    ],
    sections: [
      {
        title: {
          ar: "تسجيل Pinia وبناء Setup Stores المُنمّطة بـ TypeScript",
          en: "Registering Pinia and authoring typed Setup Stores",
        },
        paragraphs: {
          ar: [
            "قبل استخدام أي متجر، نُنشئ مثيل Pinia في `src/main.ts` عبر `const pinia = createPinia()` ونمرّره إلى `app.use(pinia)`. يجب أن يحمل كل متجر معرّفًا نصيًا فريدًا (مثل `'cart'` أو `'auth'`) يربطه بـ Vue DevTools ويمكّن التصيير على الخادم (SSR) من عزل الحالة بين الطلبات.",
            "في Setup Store، **يجب إرجاع كل خصائص الحالة (`ref`)** في كائن الإرجاع حتى تتعرف عليها Pinia لتمكين التتبع في DevTools والترطيب (SSR Hydration). كما تذكر أن Setup Stores لا تنشئ دالة `$reset()` افتراضيًا، لذا نكتب دالة `reset()` صريحة تعيد القيم لحالتها الابتدائية بوضوح.",
          ],
          en: [
            "Register Pinia once in `src/main.ts` with `app.use(createPinia())`. Every `defineStore` call takes a unique string ID (e.g., `'cart'`, `'auth'`) used by Vue DevTools and SSR state serialization.",
            "In a Setup Store, **every state `ref` must be returned** from the setup function so Pinia can track it in DevTools and hydrate it during SSR. Unlike Option Stores, Setup Stores do not auto-generate `$reset()`, so exposing an explicit `reset()` action keeps state cleanup predictable and type-safe.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/stores/cart.ts
import { computed, ref } from "vue";
import { defineStore } from "pinia";

export interface CartItem {
  courseId: string;
  title: string;
  priceCents: number;
  quantity: number;
}

export const useCartStore = defineStore("cart", () => {
  // State
  const items = ref<CartItem[]>([]);
  const currency = ref<"USD" | "SAR">("USD");

  // Getters
  const itemCount = computed(() =>
    items.value.reduce((sum, item) => sum + item.quantity, 0),
  );

  const totalCents = computed(() =>
    items.value.reduce((sum, item) => sum + item.priceCents * item.quantity, 0),
  );

  // Actions
  function addItem(course: Omit<CartItem, "quantity">): void {
    const existing = items.value.find((item) => item.courseId === course.courseId);
    if (existing) {
      existing.quantity += 1;
      return;
    }
    items.value.push({ ...course, quantity: 1 });
  }

  function removeItem(courseId: string): void {
    items.value = items.value.filter((item) => item.courseId !== courseId);
  }

  function reset(): void {
    items.value = [];
  }

  return {
    items,
    currency,
    itemCount,
    totalCents,
    addItem,
    removeItem,
    reset,
  };
});`,
          explanation: {
            ar: "يعرّف المتجر الحالة عبر `ref` والقيم المشتقة عبر `computed` والأفعال كدوال TypeScript قياسية مع دالة `reset()` صريحة.",
            en: "Models cart state with `ref`, derived totals with `computed`, and typed mutation actions plus an explicit `reset()` method.",
          },
          expectedOutput:
            "Adding a course twice increments `quantity` to 2, updates `itemCount` to 2, and recalculates `totalCents` reactively across all subscribed components.",
        },
      },
      {
        title: {
          ar: "استخدام `storeToRefs()` للحفاظ على التفاعلية عند التفكيك",
          en: "Preserving reactivity on destructuring with `storeToRefs()`",
        },
        paragraphs: {
          ar: [
            "يُغلَّف مثيل المتجر العائد من `useCartStore()` بكائن `reactive()`، ما يعني أن تفكيك خصائص الحالة مباشرةً مثل `const { itemCount } = useCartStore()` يلتقط قيمة رقمية ثابتة لحظية ويفقد التتبع التفاعلي تمامًا. في المقابل، يمكن تفكيك الأفعال (الدوال) مباشرةً من المتجر لأنها دوال مرتبطة بالمتجر وليست قيَمًا متغيّرة.",
            "الحل القياسي والآمن هو استدعاء `const { items, itemCount, totalCents } = storeToRefs(cart)` لاستخراج الحالة والـ Getters كمراجع `Ref` تفاعلية، مع تفكيك الدوال `const { addItem, removeItem } = cart` مباشرةً.",
          ],
          en: [
            "The object returned by `useCartStore()` is wrapped in `reactive()`. Destructuring state or getters straight from it (`const { itemCount } = useCartStore()`) copies the primitive snapshot and severs reactivity. Actions, however, are plain functions already bound to the store and can be destructured directly.",
            "Always extract reactive state and getters with `storeToRefs(store)` so they remain reactive `Ref` bindings in both `<script setup>` and `<template>`, while destructuring actions directly from the store instance.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useCartStore } from "@/stores/cart";

const cart = useCartStore();

// ✅ Preserves reactivity for state and getters
const { items, itemCount, totalCents } = storeToRefs(cart);

// ✅ Actions can be destructured directly from the store
const { addItem, removeItem, reset } = cart;

// ❌ NEVER DO THIS — breaks reactivity:
// const { items, itemCount } = useCartStore();

function addSampleCourse(): void {
  addItem({
    courseId: "vue-3-mastery",
    title: "Vue 3 Architecture",
    priceCents: 4900,
  });
}
</script>

<template>
  <section class="cart-summary">
    <h2>Cart ({{ itemCount }} items)</h2>
    <p>Total: \${{ (totalCents / 100).toFixed(2) }}</p>
    <ul>
      <li v-for="item in items" :key="item.courseId">
        {{ item.title }} × {{ item.quantity }}
        <button type="button" @click="removeItem(item.courseId)">Remove</button>
      </li>
    </ul>
    <button type="button" @click="addSampleCourse">Add Course</button>
    <button type="button" @click="reset">Clear</button>
  </section>
</template>`,
          explanation: {
            ar: "تحتفظ `items` و`itemCount` و`totalCents` بتفاعليتها الكاملة في القالب لأنها مستخرجة عبر `storeToRefs(cart)`، بينما تُستدعى الأفعال مباشرةً.",
            en: "`items`, `itemCount`, and `totalCents` stay reactive via `storeToRefs(cart)`, while actions are cleanly destructured from `cart`.",
          },
          expectedOutput:
            "Clicking 'Add Course' increments the heading count, appends or updates the list item, and updates the formatted dollar total live.",
        },
        table: {
          title: {
            ar: "دليل التعامل مع عناصر متجر Pinia عند التفكيك",
            en: "Quick reference for destructuring Pinia store members",
          },
          headers: {
            ar: ["نوع العضو في المتجر", "التفكيك المباشر من `store`", "التفكيك عبر `storeToRefs(store)`"],
            en: ["Store member kind", "Direct destructuring from `store`", "Destructuring via `storeToRefs(store)`"],
          },
          rows: [
            {
              cellsAr: [
                "الحالة (`ref` / State)",
                "خاطئ — يفقد التفاعلية ويجمّد القيمة",
                "صحيح — يعيد `Ref<T>` تفاعليًا بالكامل",
              ],
              cellsEn: [
                "State (`ref`)",
                "Incorrect — loses reactivity and freezes value",
                "Correct — returns a live reactive `Ref<T>`",
              ],
            },
            {
              cellsAr: [
                "القيم المحسوبة (`computed` / Getters)",
                "خاطئ — لا تتحدث عند تغيّر التبعيات",
                "صحيح — يعيد `ComputedRef<T>` متزامنًا تلقائيًا",
              ],
              cellsEn: [
                "Getters (`computed`)",
                "Incorrect — stops recomputing on dependency changes",
                "Correct — returns a reactive `ComputedRef<T>`",
              ],
            },
            {
              cellsAr: [
                "الأفعال (Actions / دوال)",
                "صحيح — الدوال مرتبطة بالمتجر ولا تحتاج `Ref`",
                "يتم تجاهلها تلقائيًا من قِبل `storeToRefs()`",
              ],
              cellsEn: [
                "Actions (functions)",
                "Correct — methods are bound and need no ref wrapper",
                "Skipped automatically by `storeToRefs()`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تركيب المتاجر المتعاونة (Store Composition) دون اعتماد دائري",
          en: "Composing stores cleanly without circular dependencies",
        },
        paragraphs: {
          ar: [
            "في التطبيقات المتوسطة والكبيرة لا نضع كل الحالة في متجر واحد ضخم؛ بل نقسّمها إلى متاجر متماسكة حسب المجال (مثل `useAuthStore` و`useCartStore` و`useNotificationStore`). يتيح Pinia استدعاء متجر داخل متجر آخر بسهولة، سواء داخل `computed` أو داخل دالة فعل (Action).",
            "لضمان عدم الوقوع في **اعتماد دائري (Circular Dependency)** يسبب حلقة تهيئة لا نهائية، التزم بقاعدتين: اجعل العلاقة في اتجاه واحد قدر الإمكان (متجر Checkout يقرأ من Auth وCart)، وإذا احتاج متجران للوصول المتبادل فاستدعِ المتجر الآخر **داخل دالة الفعل أو الـ Getter** وليس على المستوى الأعلى لكتلة setup في كلا المتجرين.",
          ],
          en: [
            "Rather than building one monolithic store, split state by domain (`useAuthStore`, `useCartStore`, `useNotificationStore`). Pinia makes store composition straightforward: one store can call another store inside its setup body, getters, or actions.",
            "To avoid **circular initialization deadlocks**, keep dependencies directed (e.g., `useCheckoutStore` depends on `useAuthStore` and `useCartStore`). If two stores genuinely need to interact, invoke the peer store **inside an action or computed getter** rather than calling both at the top level of each other's setup function.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/stores/checkout.ts
import { computed, ref } from "vue";
import { defineStore } from "pinia";
import { useAuthStore } from "@/stores/auth";
import { useCartStore } from "@/stores/cart";

export const useCheckoutStore = defineStore("checkout", () => {
  const auth = useAuthStore();
  const cart = useCartStore();

  const isSubmitting = ref(false);
  const lastError = ref<string | null>(null);

  const canCheckout = computed(
    () => auth.isAuthenticated && cart.itemCount > 0 && !isSubmitting.value,
  );

  async function submitOrder(): Promise<boolean> {
    if (!canCheckout.value) return false;
    isSubmitting.value = true;
    lastError.value = null;

    try {
      const response = await fetch("/api/orders", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          items: cart.items.map(({ courseId, quantity }) => ({ courseId, quantity })),
        }),
      });

      if (!response.ok) {
        lastError.value = "Unable to complete checkout. Please try again.";
        return false;
      }

      cart.reset();
      return true;
    } finally {
      isSubmitting.value = false;
    }
  }

  return { isSubmitting, lastError, canCheckout, submitOrder };
});`,
          explanation: {
            ar: "يركّب `useCheckoutStore` حالتي `auth` و`cart` في اتجاه واحد نظيف لحساب `canCheckout` وتفريغ السلة بعد نجاح الطلب.",
            en: "`useCheckoutStore` composes `auth` and `cart` unidirectionally to derive `canCheckout` and reset the cart only after a confirmed server order.",
          },
          expectedOutput:
            "`canCheckout` becomes `true` only when the user is signed in, the cart is non-empty, and no request is currently in flight.",
        },
      },
      {
        title: {
          ar: "إضافات Pinia (`pinia.use`) وحدود حفظ الحالة وأمن التخزين",
          en: "Pinia plugins (`pinia.use`), persistence boundaries, and storage security",
        },
        paragraphs: {
          ar: [
            "يمكن توسيع جميع متاجر Pinia مركزيًا عبر **الإضافات (Plugins)** بتمرير دالة إلى `pinia.use(({ store, options }) => { ... })`. تُستخدم الإضافات لإضافة خصائص مشتركة (مثل حقن عميل API)، أو تسجيل التغييرات عبر `store.$subscribe()`، أو مزامنة متاجر محدّدة بدقة مع `localStorage` لتفضيلات الواجهة مثل المظهر (`light`/`dark`) واللغة (`ar`/`en`).",
            "يجب تطبيق **حدود حفظ صريحة (Explicit Persistence Boundaries)** عبر قائمة سماح (Allowlist) للمفاتيح المسموح بحفظها فقط، بدل حفظ كل متجر عشوائيًا. تذكّر أن `localStorage` متزامن ومقروء من أي شيفرة JavaScript تعمل في نفس الأصل، لذلك يقتصر استخدامه حصرًا على التفضيلات غير الحساسة.",
          ],
          en: [
            "Pinia **plugins** (`pinia.use(({ store, options }) => { ... })`) hook into every store instantiation to attach shared properties, log analytics via `store.$subscribe()`, or persist explicitly opted-in UI preferences such as color theme and language.",
            "Always enforce **explicit persistence boundaries** using an opt-in key allowlist rather than serializing entire stores blindly. Because `localStorage` is readable by any script running in the same origin, reserve it strictly for benign UI preferences and guard every read/write with `try/catch` for Safari private-mode or quota errors.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/stores/plugins/ui-preferences-persistence.ts
import type { PiniaPluginContext } from "pinia";

// Strict allowlist: ONLY non-sensitive UI preference stores may persist to localStorage
const PERSISTABLE_STORE_KEYS: Record<string, readonly string[]> = {
  preferences: ["theme", "locale", "sidebarCollapsed"],
};

export function uiPreferencesPersistencePlugin({ store }: PiniaPluginContext): void {
  const allowedKeys = PERSISTABLE_STORE_KEYS[store.$id];
  if (!allowedKeys) return;

  const storageKey = \`sanad_ui_\${store.$id}\`;

  // Hydrate allowlisted keys safely on startup
  try {
    const raw = window.localStorage.getItem(storageKey);
    if (raw) {
      const parsed: unknown = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        const safePatch: Record<string, unknown> = {};
        for (const key of allowedKeys) {
          if (key in parsed) {
            safePatch[key] = (parsed as Record<string, unknown>)[key];
          }
        }
        store.$patch(safePatch);
      }
    }
  } catch {
    // Ignore malformed JSON or storage access errors
  }

  // Persist ONLY allowlisted keys when state changes
  store.$subscribe((_mutation, state) => {
    try {
      const snapshot: Record<string, unknown> = {};
      for (const key of allowedKeys) {
        snapshot[key] = state[key];
      }
      window.localStorage.setItem(storageKey, JSON.stringify(snapshot));
    } catch {
      // Ignore quota exceeded errors gracefully
    }
  });
}`,
          explanation: {
            ar: "تحفظ الإضافة فقط المفاتيح المدرجة صراحةً في `PERSISTABLE_STORE_KEYS` لمتجر `preferences` وتتجاهل تمامًا متاجر المصادقة والبيانات الحساسة.",
            en: "The plugin persists exclusively the allowlisted keys of the `preferences` store and never touches authentication or sensitive domain stores.",
          },
          expectedOutput:
            "Persists `theme`, `locale`, and `sidebarCollapsed` across reloads while keeping auth and user session state strictly in memory.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني صارم: لا تخزّن رموز المصادقة أو الأسرار في `localStorage` أبدًا",
            en: "Security rule: never store auth tokens or secrets in `localStorage`",
          },
          body: {
            ar: "تخزين رموز JWT أو `access_token` أو `refresh_token` أو بيانات شخصية حساسة في `localStorage` (أو عبر إضافة حفظ تلقائي لمتجر `auth`) يعني أن أي ثغرة XSS واحدة — حتى في مكتبة خارجية — تُمكّن المهاجم من سرقة الرمز بسطر واحد `localStorage.getItem(...)` وانتحال هوية المستخدم. احتفظ بالجلسة في ملف تعريف ارتباط **`HttpOnly; Secure; SameSite=Lax`** يُديره الخادم (لا تستطيع JavaScript قراءته)، واجعل متجر `useAuthStore` يحتفظ ببيانات العرض غير السرية في الذاكرة المؤقتة (RAM) فقط بعد جلبها من `/api/auth/me`.",
            en: "Storing JWTs, `access_token`, `refresh_token`, or sensitive PII in `localStorage` (including via blanket Pinia persistence plugins) exposes them to trivial exfiltration by any XSS bug or compromised third-party script. Manage sessions using server-set **`HttpOnly; Secure; SameSite=Lax`** cookies (unreadable from JavaScript), and keep only non-secret user display info in memory inside `useAuthStore` hydrated from `/api/auth/me`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `useXStore()` على المستوى الأعلى لملف خارج `setup()` قبل `app.use(pinia)`",
          en: "Calling `useXStore()` at module top level before `app.use(pinia)` runs",
        },
        body: {
          ar: "تعتمد Pinia على مثيل Pinia النشط المُسجّل في التطبيق. استدعاء `const auth = useAuthStore()` على المستوى الأعلى في `router/index.ts` قبل تنفيذ `app.use(pinia)` يرمي خطأ `getActivePinia() was called but there was no active Pinia`. استدعِ المتجر دائمًا داخل `setup()` أو داخل دالة الحارس `router.beforeEach(() => { const auth = useAuthStore(); })`.",
          en: "Pinia requires an active Pinia instance registered via `app.use(pinia)`. Calling `useAuthStore()` at module top level in `router/index.ts` before `app.use(pinia)` throws `getActivePinia() was called but there was no active Pinia`. Always call stores inside component `setup()` or inside guard callbacks (`router.beforeEach`).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان إرجاع خصائص الحالة (`ref`) من Setup Store",
          en: "Forgetting to return state `ref`s from a Setup Store",
        },
        body: {
          ar: "إخفاء متغيّر `ref()` داخل Setup Store دون إرجاعه في كائن `return` يمنع Pinia من تسجيله كحالة رسمية، ما يكسر أدوات Vue DevTools والـ SSR Hydration والإضافات. أعد جميع خصائص الحالة الأساسية دائمًا.",
          en: "Keeping a private `ref()` unreturned inside a Setup Store prevents Pinia from recognizing it as state, breaking DevTools inspection, plugins, and SSR hydration. Always return all state refs from the store factory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء متجر مصادقة `useAuthStore` بذاكرة آمنة دون `localStorage`",
          en: "Exercise 1: Build an in-memory `useAuthStore` Setup Store without `localStorage`",
        },
        prompt: {
          ar: "أنشئ متجر Pinia بصيغة Setup Store يُسمّى `useAuthStore` يحفظ بيانات المستخدم العرضية (`id`, `name`, `role`) في الذاكرة فقط، ويوفر `isAuthenticated` و`isAdmin` كقيم محسوبة، وفعلَين غير متزامنين: `fetchCurrentUser()` و`logout()` يعتمدان على `credentials: 'include'`.",
          en: "Create a typed Setup Store named `useAuthStore` that keeps non-secret user profile fields (`id`, `name`, `role`) strictly in memory, exposes `isAuthenticated` and `isAdmin` getters, and provides async `fetchCurrentUser()` and `logout()` actions using `credentials: 'include'`.",
        },
        requirements: {
          ar: [
            "عرّف واجهة `AuthUser` مع `id: string` و`name: string` و`role: 'student' | 'instructor' | 'admin'`.",
            "لا تقرأ أو تكتب أي رمز مصادقة في `localStorage` أو `sessionStorage`.",
            "وفّر علم `initialized = ref(false)` لمنع تكرار جلب الجلسة بلا داعٍ.",
            "امسح `user.value = null` في `logout()` بعد استدعاء `/api/auth/logout`.",
          ],
          en: [
            "Define an `AuthUser` interface with `id: string`, `name: string`, and `role: 'student' | 'instructor' | 'admin'`.",
            "Never read or write tokens in `localStorage` or `sessionStorage`.",
            "Expose an `initialized = ref(false)` flag so route guards hydrate the session cleanly.",
            "Clear `user.value = null` inside `logout()` after calling `/api/auth/logout`.",
          ],
        },
        hint: {
          ar: "استخدم `computed(() => user.value !== null)` لحساب `isAuthenticated`، واضبط `initialized.value = true` داخل كتلة `finally` في `fetchCurrentUser()`.",
          en: "Derive `isAuthenticated` via `computed(() => user.value !== null)` and set `initialized.value = true` in a `finally` block inside `fetchCurrentUser()`.",
        },
        solution: {
          language: "typescript",
          code: `import { computed, ref } from "vue";
import { defineStore } from "pinia";

export interface AuthUser {
  id: string;
  name: string;
  role: "student" | "instructor" | "admin";
}

export const useAuthStore = defineStore("auth", () => {
  const user = ref<AuthUser | null>(null);
  const initialized = ref(false);

  const isAuthenticated = computed(() => user.value !== null);
  const isAdmin = computed(() => user.value?.role === "admin");

  async function fetchCurrentUser(): Promise<void> {
    try {
      const response = await fetch("/api/auth/me", {
        credentials: "include",
      });
      if (!response.ok) {
        user.value = null;
        return;
      }
      user.value = (await response.json()) as AuthUser;
    } catch {
      user.value = null;
    } finally {
      initialized.value = true;
    }
  }

  async function logout(csrfToken: string): Promise<void> {
    try {
      await fetch("/api/auth/logout", {
        method: "POST",
        credentials: "include",
        headers: { "X-CSRFToken": csrfToken },
      });
    } finally {
      user.value = null;
    }
  }

  return {
    user,
    initialized,
    isAuthenticated,
    isAdmin,
    fetchCurrentUser,
    logout,
  };
});`,
          explanation: {
            ar: "يبقي المتجر حالة المستخدم في الذاكرة فقط معتمدًا على جلسة الخادم (`HttpOnly` cookie) مع إرسال `X-CSRFToken` عند تسجيل الخروج.",
            en: "Keeps profile display state strictly in memory backed by `HttpOnly` server cookies, including CSRF protection on logout.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح تفكيك متجر غير تفاعلي في مكوّن شريط التنقل",
          en: "Exercise 2: Fix broken reactivity when destructuring a store in a navbar component",
        },
        prompt: {
          ar: "لديك مكوّن `NavbarStatus.vue` يفكّك `const { user, isAuthenticated, logout } = useAuthStore()` مباشرةً، ما جعل الاسم لا يتحدث بعد تسجيل الدخول. أصلح المكوّن باستخدام `storeToRefs()` لعرض اسم المستخدم وحالة المصادقة مع إبقاء زر تسجيل الخروج يعمل بشكل سليم.",
          en: "A `NavbarStatus.vue` component destructures `const { user, isAuthenticated, logout } = useAuthStore()` directly, causing the UI to stay stuck after sign-in. Refactor it with `storeToRefs()` so `user` and `isAuthenticated` update reactively while `logout` triggers cleanly.",
        },
        requirements: {
          ar: [
            "استخدم `storeToRefs(authStore)` لاستخراج `user` و`isAuthenticated`.",
            "فكّك الفعل `logout` مباشرةً من `authStore`.",
            "اعرض زر «تسجيل الخروج» عند المصادقة ورابط الدخول عند عدم المصادقة.",
          ],
          en: [
            "Use `storeToRefs(authStore)` for `user` and `isAuthenticated`.",
            "Destructure the `logout` action directly from `authStore`.",
            "Render a Sign Out button when authenticated and a Sign In link otherwise.",
          ],
        },
        hint: {
          ar: "استدعِ `const authStore = useAuthStore()` أولًا، ثم `const { user, isAuthenticated } = storeToRefs(authStore)` و`const { logout } = authStore`.",
          en: "Store the instance in `const authStore = useAuthStore()`, then call `storeToRefs(authStore)` for state/getters and pull `logout` straight off `authStore`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { storeToRefs } from "pinia";
import { useAuthStore } from "@/stores/auth";

const authStore = useAuthStore();
const { user, isAuthenticated } = storeToRefs(authStore);
const { logout } = authStore;

async function handleSignOut(): Promise<void> {
  await logout(document.querySelector('meta[name="csrf-token"]')?.getAttribute("content") ?? "");
}
</script>

<template>
  <nav aria-label="Account status" class="account-bar">
    <template v-if="isAuthenticated && user">
      <span>Welcome, {{ user.name }}</span>
      <button type="button" @click="handleSignOut">Sign Out</button>
    </template>
    <RouterLink v-else :to="{ name: 'login' }">Sign In</RouterLink>
  </nav>
</template>`,
          explanation: {
            ar: "باستخدام `storeToRefs(authStore)` يظل كل من `user` و`isAuthenticated` مرتبطين بتفاعلية المتجر، بينما تُستدعى `logout` مباشرةً.",
            en: "Using `storeToRefs(authStore)` keeps `user` and `isAuthenticated` reactive across login/logout transitions while destructuring `logout` directly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم Setup Stores (`defineStore('id', () => { ... })`) لمواءمة Pinia مع Composition API وTypeScript.",
      "استخدم `storeToRefs(store)` دائمًا عند تفكيك الحالة والـ Getters، وفكّك الأفعال مباشرةً من المتجر.",
      "قسّم المتاجر حسب المجال وركّبها باتجاه واضح (أو داخل الأفعال) لتجنب الاعتماد الدائري.",
      "استدعِ المتاجر داخل `setup()` أو داخل دوال الحراس وليس على المستوى الأعلى للملف قبل `app.use(pinia)`.",
      "احفظ التفضيلات غير الحساسة فقط في `localStorage`، ولا تخزّن رموز المصادقة أو الأسرار فيه أبدًا.",
    ],
    takeawaysEn: [
      "Prefer Setup Stores (`defineStore('id', () => { ... })`) to align Pinia with Composition API and TypeScript.",
      "Always wrap state and getters with `storeToRefs(store)` before destructuring; destructure actions directly.",
      "Split stores by domain and compose them unidirectionally (or inside actions) to prevent circular deadlocks.",
      "Invoke `useXStore()` inside `setup()` or guard callbacks—never at module top level before `app.use(pinia)`.",
      "Restrict `localStorage` persistence to benign UI preferences; never store auth tokens or secrets in Web Storage.",
    ],
    glossary: [
      {
        term: "Setup Store",
        definition: {
          ar: "نمط تعريف متجر Pinia بدالة مشابهة لـ `<script setup>` حيث تمثّل `ref` الحالة و`computed` القيم المشتقة والدوال الأفعال.",
          en: "A Pinia store defined with a Composition API function where `ref` is state, `computed` is getters, and functions are actions.",
        },
      },
      {
        term: "`storeToRefs()`",
        definition: {
          ar: "دالة مساعدة في Pinia تحوّل خصائص الحالة والقيم المحسوبة في المتجر إلى `Ref` للحفاظ على التفاعلية عند التفكيك.",
          en: "A Pinia utility that converts a store's reactive state and getters into individual `Ref` objects so destructuring preserves reactivity.",
        },
      },
      {
        term: "Store Composition",
        definition: {
          ar: "استدعاء متجر Pinia داخل متجر آخر لمشاركة الحالة أو تنسيق الأفعال عبر عدة مجالات دون تضخيم متجر واحد.",
          en: "Using one Pinia store inside another to share derived state or coordinate multi-domain actions cleanly.",
        },
      },
      {
        term: "Pinia Plugin",
        definition: {
          ar: "دالة تُسجَّل عبر `pinia.use()` لتوسيع جميع المتاجر بسلوك عرضي مشترك مثل التسجيل أو حفظ تفضيلات الواجهة.",
          en: "A function registered via `pinia.use()` that augments every created store with cross-cutting behavior like logging or allowlisted persistence.",
        },
      },
      {
        term: "`HttpOnly` Session Cookie",
        definition: {
          ar: "ملف تعريف ارتباط يضبطه الخادم بحيث يرسله المتصفح تلقائيًا مع الطلبات ولا يمكن لـ JavaScript قراءته، مما يحمي الجلسة من سرقة XSS.",
          en: "A server-set cookie automatically attached by the browser yet inaccessible to `document.cookie`, shielding session credentials from XSS theft.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// src/stores/preferences.ts + usage example
import { computed, ref } from "vue";
import { defineStore } from "pinia";

export type ThemeMode = "light" | "dark";
export type LocaleCode = "ar" | "en";

export const usePreferencesStore = defineStore("preferences", () => {
  const theme = ref<ThemeMode>("light");
  const locale = ref<LocaleCode>("ar");

  const direction = computed(() => (locale.value === "ar" ? "rtl" : "ltr"));

  function toggleTheme(): void {
    theme.value = theme.value === "light" ? "dark" : "light";
  }

  function setLocale(next: LocaleCode): void {
    locale.value = next;
  }

  return {
    theme,
    locale,
    direction,
    toggleTheme,
    setLocale,
  };
});`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث عند كتابة `const { count, doubleCount } = useCounterStore()` مباشرةً دون `storeToRefs()`؟",
        questionEn:
          "What happens if you write `const { count, doubleCount } = useCounterStore()` directly without `storeToRefs()`?",
        optionsAr: [
          "يرمي TypeScript خطأ تصريف فوريًا في جميع الحالات",
          "تُفقد التفاعلية ويحتفظ المتغيّران بلقطة ثابتة لقيمتيهما عند لحظة التفكيك",
          "يتضاعف استهلاك الذاكرة لأن المتجر يُنسخ بالكامل",
          "تتوقف الأفعال (Actions) عن العمل في بقية التطبيق",
        ],
        optionsEn: [
          "TypeScript always throws a compile error",
          "Reactivity is lost and both variables stay frozen at their initial snapshot values",
          "Memory usage doubles because the entire store is deep-cloned",
          "Store actions stop working across the rest of the app",
        ],
        answer: 1,
        explanationAr:
          "لأن المتجر مغلّف بـ `reactive()` فإن تفكيك خصائص الحالة أو الـ Getters مباشرةً يقطع الارتباط التفاعلي، ولذلك نستخدم `storeToRefs(store)`.",
        explanationEn:
          "Because a Pinia store is wrapped in `reactive()`, destructuring state or getters directly breaks reactivity unless wrapped with `storeToRefs(store)`.",
      },
      {
        questionAr:
          "في Setup Store داخل Pinia، ما المقابل الصحيح لكل من الحالة (State) والـ Getters والأفعال (Actions)؟",
        questionEn:
          "In a Pinia Setup Store, how do Vue Composition API primitives map to state, getters, and actions?",
        optionsAr: [
          "`computed` للحالة، و`watch` للـ Getters، و`ref` للأفعال",
          "`ref` للحالة، و`computed` للـ Getters، والدوال العادية/غير المتزامنة للأفعال",
          "`provide` للحالة، و`inject` للـ Getters، و`emit` للأفعال",
          "`readonly` للحالة، و`shallowRef` للـ Getters، و`mutations` للأفعال",
        ],
        optionsEn: [
          "`computed` for state, `watch` for getters, and `ref` for actions",
          "`ref` for state, `computed` for getters, and plain/async functions for actions",
          "`provide` for state, `inject` for getters, and `emit` for actions",
          "`readonly` for state, `shallowRef` for getters, and `mutations` for actions",
        ],
        answer: 1,
        explanationAr:
          "في Setup Store تمثّل `ref()` الحالة، و`computed()` القيم المشتقة (Getters)، والدوال الأفعال (Actions).",
        explanationEn:
          "Setup Stores map `ref()` to state, `computed()` to getters, and functions to actions.",
      },
      {
        questionAr:
          "ما الطريقة الآمنة لتفادي خطأ `no active Pinia` عند استخدام متجر Pinia داخل حارس تنقل في `Vue Router`؟",
        questionEn:
          "How do you avoid the `no active Pinia` error when using a Pinia store inside a Vue Router guard?",
        optionsAr: [
          "استدعاء `useAuthStore()` في السطر الأول من ملف `router/index.ts` خارج الدوال",
          "استدعاء `useAuthStore()` داخل دالة الحارس `router.beforeEach(() => { ... })` بعد تسجيل `app.use(pinia)`",
          "إنشاء مثيل `createPinia()` جديد داخل كل مكوّن على حدة",
          "استخدام `window.__PINIA__` بدل `useAuthStore()`",
        ],
        optionsEn: [
          "Call `useAuthStore()` at the top level of `router/index.ts` outside any function",
          "Call `useAuthStore()` inside the `router.beforeEach(() => { ... })` callback after `app.use(pinia)` has run",
          "Create a fresh `createPinia()` instance inside every component",
          "Read `window.__PINIA__` directly instead of calling `useAuthStore()`",
        ],
        answer: 1,
        explanationAr:
          "يُنفّذ الحارس بعد تهيئة التطبيق وتسجيل `app.use(pinia)`، لذا يكون مثيل Pinia النشط متاحًا عند استدعاء المتجر داخل الحارس.",
        explanationEn:
          "Navigation guards run after `app.use(pinia)` has installed the active Pinia instance, making `useAuthStore()` safe inside `beforeEach`.",
      },
      {
        questionAr:
          "لماذا يُمنع حفظ رموز المصادقة (`access_token` أو JWT) في `localStorage` باستخدام إضافة حفظ لـ Pinia؟",
        questionEn:
          "Why must you never persist authentication tokens (`access_token` or JWTs) to `localStorage` via a Pinia persistence plugin?",
        optionsAr: [
          "لأن `localStorage` لا يدعم تخزين السلاسل النصية",
          "لأن `localStorage` يُمسح تلقائيًا كل 60 ثانية في المتصفح",
          "لأن أي شيفرة JavaScript تعمل في الأصل نفسه (مثل ثغرة XSS) تستطيع قراءة `localStorage` وسرقة الرمز، بخلاف ملفات تعريف الارتباط `HttpOnly`",
          "لأن Pinia تمنع تقنيًا استخدام `localStorage` مع أي متجر",
        ],
        optionsEn: [
          "Because `localStorage` cannot store string values",
          "Because browsers automatically wipe `localStorage` every 60 seconds",
          "Because any JavaScript running in the origin (e.g., via an XSS flaw) can read `localStorage` and steal the token, unlike `HttpOnly` cookies",
          "Because Pinia technically blocks `localStorage` access in all stores",
        ],
        answer: 2,
        explanationAr:
          "تبقى `localStorage` مكشوفة لأي شيفرة XSS، بينما تعزل ملفات تعريف الارتباط `HttpOnly` بيانات الجلسة عن JavaScript في المتصفح.",
        explanationEn:
          "`localStorage` is readable by any XSS payload, whereas `HttpOnly` cookies are inaccessible to client-side JavaScript.",
      },
    ],
  },

  {
    slug: "vue-forms-validation-ux",
    titleAr: "النماذج المتقدمة والتحقق من المدخلات وتجربة المستخدم",
    titleEn: "Advanced forms, validation, and UX",
    summaryAr:
      "تصميم نماذج ويب احترافية وسهلة الوصول في Vue 3.5+: ربط التسميات بـ `useId()` وسمات `aria-invalid` و`aria-describedby` و`role=\"alert\"`، وبناء Composable مُنمّط لإدارة حقول النموذج والتحقق التدريجي، ومنع الإرسال المزدوج، ومعالجة أخطاء الحقول الواردة من الـ API (`field_errors`)، مع التمييز الحاسم بين تحقق الواجهة لتجربة المستخدم والتحقق الإلزامي على الخادم للأمان.",
    summaryEn:
      "Engineering accessible, resilient forms in Vue 3.5+: binding deterministic IDs with `useId()`, wiring `aria-invalid`, `aria-describedby`, and `role=\"alert\"` announcements, authoring a typed `useForm` composable for blur/submit validation, preventing double submissions, mapping backend `field_errors` responses back onto inputs, and upholding the boundary between client-side UX validation and mandatory server-side security validation.",
    duration: "110 دقيقة",
    source: "https://vuejs.org/guide/essentials/forms.html",
    prerequisitesAr: [
      "إتقان الربط ثنائي الاتجاه `v-model` و`defineModel()` ومعالجة الأحداث في Vue 3.",
      "إلمام بأساسيات HTML الدلالي للنماذج (`<form>`, `<label>`, `<input>`) ومفاهيم TypeScript Generic Types.",
    ],
    prerequisitesEn: [
      "Comfort with `v-model`, `defineModel()`, and event handling in Vue 3.",
      "Basic familiarity with semantic HTML forms (`<form>`, `<label>`, `<input>`) and TypeScript generics.",
    ],
    objectivesAr: [
      "بناء حقول نماذج متوافقة مع معايير إتاحة الوصول (WCAG) باستخدام `useId()` في Vue 3.5 و`aria-invalid` و`aria-describedby` و`role=\"alert\"`.",
      "تصميم Composable عام ومُنمّط (`useForm<T>`) يدير القيم والأخطاء وحالة اللمس (`touched`) والإرسال (`isSubmitting`).",
      "منع الإرسال المزدوج (Double Submission) وتوجيه التركيز تلقائيًا لأول حقل غير صالح لتحسين تجربة المستخدم.",
      "ربط أخطاء الحقول القادمة من الخادم (`422` / `field_errors`) مباشرةً بالحقول المقابلة وعرض الأخطاء العامة بأمان.",
      "تطبيق مبدأ أن تحقق الواجهة لتحسين التجربة فقط وأن التحقق على الخادم إلزامي لا يمكن الاستغناء عنه.",
    ],
    objectivesEn: [
      "Build WCAG-compliant form controls using Vue 3.5 `useId()`, explicit `<label>`, `aria-invalid`, `aria-describedby`, and `role=\"alert\"`.",
      "Author a generic, strongly typed `useForm<T>` composable managing values, errors, touched flags, and submission state.",
      "Prevent accidental double submissions and focus the first invalid field cleanly on submit failure.",
      "Map structured backend validation responses (`field_errors` from HTTP 400/422) onto individual form inputs alongside form-level alerts.",
      "Enforce the rule that client validation improves UX while server-side validation is mandatory for security and data integrity.",
    ],
    explanationAr: [
      "النماذج هي الجسر الأهم بين المستخدم وقاعدة بيانات التطبيق، لكن بناء نموذج إنتاجي يتجاوز بكثير ربط `<input v-model=\"email\">`. النموذج الاحترافي يجمع بين **إتاحة الوصول (Accessibility)** لقرّاء الشاشة ومستخدمي لوحة المفاتيح، و**التوقيت الذكي للتحقق** حتى لا يُزعج المستخدم بأخطاء حمراء قبل أن يُنهي كتابته، و**صلابة الشبكة** عند بطء الاتصال أو عودة أخطاء من الخادم.",
      "بدءًا من **Vue 3.5**، أصبحت الدالة **`useId()`** مدمجة لتوليد معرّفات فريدة وثابتة بين الخادم والمتصفح (SSR-safe)، ما يجعل ربط `<label :for=\"inputId\">` بـ `<input :id=\"inputId\">` ورسالة الخطأ بـ `:aria-describedby=\"errorId\"` أمرًا نظيفًا وخاليًا من تصادم المعرّفات حتى عند تكرار نفس المكوّن عدة مرات في الصفحة.",
      "وعلى مستوى هندسة الشيفرة، بدل تشتيت عشرات متغيرات `emailError` و`passwordError` و`isSubmitting` داخل كل مكوّن، نستخلص **Composable مُنمّطًا بـ TypeScript (`useForm<T>`)** يوحّد دورة حياة النموذج: تتبّع الحقول الملموسة (`touched`) لتشغيل التحقق عند فقدان التركيز (`@blur`) وإعادة التحقق الحي بعد أول خطأ، وقفل الإرسال أثناء وجود طلب جارٍ لمنع إنشاء سجلات مكررة أو خصومات مالية مزدوجة.",
      "أخيرًا، يجب أن يفرّق كل مهندس واجهات بين **التحقق في المتصفح** و**التحقق على الخادم**: التحقق في الواجهة يوفّر استجابة فورية ويوفر طلبات شبكة غير ضرورية، لكنه قابل للتجاوز بالكامل. لذلك تُعيد واجهات الـ API المنظمة مثل استجابات `422 Unprocessable Entity` خريطة أخطاء حقول (`field_errors`) يتوجب على الواجهة عرضها بلطف بجانب الحقول الصحيحة دون فقدان ما كتبه المستخدم.",
    ],
    explanationEn: [
      "Forms are the primary conduit between users and your backend database, yet production-grade forms go far beyond `<input v-model=\"email\">`. A reliable form unites **accessibility** for keyboard and screen-reader users, **well-timed validation feedback** that never scolds users mid-keystroke, and **network resilience** against slow connections, duplicate clicks, and server-side validation failures.",
      "Introduced in **Vue 3.5**, **`useId()`** generates deterministic, SSR-safe unique IDs per component instance. Pairing `useId()` with `<label :for>`, `aria-invalid`, `aria-describedby`, and `role=\"alert\"` guarantees that assistive technologies announce field labels, hints, and error messages accurately—even when multiple instances of the same form exist on one page.",
      "Architecturally, scattering ad-hoc `emailError`, `passwordError`, and `submitting` refs across every component quickly degrades maintainability. Extracting a strongly typed generic **`useForm<T>` composable** centralizes touched-state tracking, blur-then-live validation, focus management, and double-submit locking via `isSubmitting`.",
      "Above all, never conflate **UX validation** with **security enforcement**. Browser checks improve responsiveness, but attackers can bypass JavaScript effortlessly. The backend must re-validate every field and return structured `400`/`422` `field_errors`, which your Vue form maps cleanly back to the corresponding inputs without wiping user input.",
    ],
    sections: [
      {
        title: {
          ar: "حقول النماذج القابلة للوصول مع `useId()` وسمات ARIA",
          en: "Accessible form controls with Vue 3.5 `useId()` and ARIA attributes",
        },
        paragraphs: {
          ar: [
            "كل حقل إدخال يحتاج تسمية صريحة `<label :for=\"fieldId\">`؛ فاستخدام `placeholder` وحده يختفي بمجرد الكتابة ويُربك المستخدمين وقرّاء الشاشة. عند وجود خطأ تحقق، نضبط `:aria-invalid=\"Boolean(error)\"` ونربط الحقل برسالة الخطأ عبر `:aria-describedby=\"describedBy\"` حتى يقرأ قارئ الشاشة نص الخطأ فور انتقال التركيز للحقل.",
            "لعرض رسالة الخطأ بصريًا وصوتيًا، نضع `role=\"alert\"` على عنصر الخطأ (أو `aria-live=\"polite\"` للتلميحات غير الحرجة)، ونستخدم `novalidate` على وسم `<form>` فقط عندما نوفّر تحققًا مخصّصًا كامل الوصول يعادل أو يفوق رسائل المتصفح الافتراضية.",
          ],
          en: [
            "Every input requires an explicit `<label :for=\"fieldId\">`—placeholders vanish as soon as typing starts and fail accessibility checks. When validation fails, set `:aria-invalid=\"Boolean(error)\"` and wire `:aria-describedby` to the hint and error element IDs so screen readers announce the exact problem on focus.",
            "Annotate active error text with `role=\"alert\"` (or a polite live region for dynamic summaries), and add `novalidate` on `<form>` only when your component supplies complete, accessible validation messaging and focus guidance.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, useId } from "vue";

interface Props {
  label: string;
  type?: "text" | "email" | "password";
  hint?: string;
  error?: string;
  autocomplete?: string;
  required?: boolean;
}

const {
  label,
  type = "text",
  hint,
  error,
  autocomplete,
  required = false,
} = defineProps<Props>();

const model = defineModel<string>({ required: true });

// Vue 3.5+ SSR-safe deterministic unique IDs
const baseId = useId();
const inputId = \`\${baseId}-input\`;
const hintId = \`\${baseId}-hint\`;
const errorId = \`\${baseId}-error\`;

const describedBy = computed(() => {
  const ids: string[] = [];
  if (hint) ids.push(hintId);
  if (error) ids.push(errorId);
  return ids.length > 0 ? ids.join(" ") : undefined;
});
</script>

<template>
  <div class="field-group">
    <label :for="inputId" class="field-label">
      {{ label }}
      <span v-if="required" aria-hidden="true">*</span>
    </label>

    <input
      :id="inputId"
      v-model="model"
      :type="type"
      :autocomplete="autocomplete"
      :required="required"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="describedBy"
      class="field-input"
    />

    <p v-if="hint" :id="hintId" class="field-hint">{{ hint }}</p>
    <p v-if="error" :id="errorId" role="alert" class="field-error">
      {{ error }}
    </p>
  </div>
</template>`,
          explanation: {
            ar: "يولّد `useId()` معرّفات فريدة وآمنة للـ SSR، ويربط `aria-describedby` ديناميكيًا بالتلميح ورسالة الخطأ مع `role=\"alert\"` عند ظهور خطأ.",
            en: "`useId()` creates collision-free SSR-safe IDs, while `aria-describedby` and `aria-invalid` dynamically connect the input to its hint and `role=\"alert\"` error message.",
          },
          expectedOutput:
            "Screen readers announce the label, optional hint, invalid state, and live error text without ID collisions even when five FormField instances share one page.",
        },
        table: {
          title: {
            ar: "السمات الأساسية لإتاحة الوصول (Accessibility) في نماذج Vue",
            en: "Essential accessibility attributes for Vue form controls",
          },
          headers: {
            ar: ["السمة / الآلية", "دورها في إتاحة الوصول", "أفضل ممارسة"],
            en: ["Attribute / Mechanism", "Accessibility role", "Best practice"],
          },
          rows: [
            {
              cellsAr: [
                "`<label :for>` + `useId()`",
                "يربط التسمية بالحقل برمجيًا ويوسّع مساحة النقر",
                "لا تعتمد على `placeholder` كبديل عن `<label>` أبدًا",
              ],
              cellsEn: [
                "`<label :for>` + `useId()`",
                "Programmatically names the input and expands click target",
                "Never replace `<label>` with `placeholder` text",
              ],
            },
            {
              cellsAr: [
                "`aria-invalid=\"true\"`",
                "يُخبر قارئ الشاشة أن قيمة الحقل غير صالحة حاليًا",
                "لا تفعّله قبل أن يتفاعل المستخدم مع الحقل أو يرسل النموذج",
              ],
              cellsEn: [
                "`aria-invalid=\"true\"`",
                "Signals to assistive tech that the input currently fails validation",
                "Set only after blur or submit—not on an untouched empty form",
              ],
            },
            {
              cellsAr: [
                "`aria-describedby`",
                "يربط الحقل بنص التلميح و/أو رسالة الخطأ الخاصة به",
                "أدرج معرّف الخطأ فقط عندما يكون عنصر الخطأ موجودًا في DOM",
              ],
              cellsEn: [
                "`aria-describedby`",
                "Associates helper hints and error messages with the input",
                "Include the error element ID only while the error node is rendered",
              ],
            },
            {
              cellsAr: [
                "`role=\"alert\"`",
                "يعلن رسالة الخطأ فورًا لقرّاء الشاشة دون نقل التركيز قسرًا",
                "استخدمه لرسائل الأخطاء الفعلية وتجنّب إطلاقه عند كل حرف يُكتب",
              ],
              cellsEn: [
                "`role=\"alert\"`",
                "Announces validation errors immediately to screen readers",
                "Reserve for real validation/submit errors rather than every keystroke",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بناء Composable مُنمّط لإدارة النماذج (`useForm<T>`)",
          en: "Designing a strongly typed `useForm<T>` composable",
        },
        paragraphs: {
          ar: [
            "يفصل `useForm<T>` منطق التحقق وحالة الحقول عن القالب، ويدعم نمط تجربة المستخدم الذهبي المسمى **«المكافأة مبكرًا، والتنبيه متأخرًا» (Reward Early, Punish Late)**: ننتظر حتى يغادر المستخدم الحقل (`markTouched` عند `@blur`) قبل إظهار أول خطأ، وبمجرد ظهور خطأ نعيد التحقق فورًا أثناء التعديل لكي يختفي الخطأ لحظة تصحيحه.",
            "باستخدام TypeScript Generics (`T extends Record<string, unknown>`)، نحصل على إكمال تلقائي وفحص أنواع صارم لأسماء الحقول في `values` و`errors` و`validators`، فلا يمكن تمرير اسم حقل غير موجود عن طريق الخطأ.",
          ],
          en: [
            "A reusable `useForm<T>` composable separates state mechanics from templates and implements the **Reward Early, Punish Late** UX pattern: defer error display until a field blurs (`markTouched`), then re-validate immediately as the user edits so the error disappears the instant they fix it.",
            "Using TypeScript generics (`T extends Record<string, unknown>`), `values`, `errors`, `touched`, and `validators` share exact keys at compile time, eliminating typo-prone string lookups.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/composables/useForm.ts
import { reactive, ref } from "vue";

export type FieldValidator<TValues, K extends keyof TValues> = (
  value: TValues[K],
  values: TValues,
) => string | null;

export type FormValidators<TValues extends Record<string, unknown>> = {
  [K in keyof TValues]?: FieldValidator<TValues, K>;
};

export function useForm<TValues extends Record<string, unknown>>(
  initialValues: TValues,
  validators: FormValidators<TValues>,
) {
  const values = reactive({ ...initialValues }) as TValues;
  const errors = reactive<Partial<Record<keyof TValues, string>>>({});
  const touched = reactive<Partial<Record<keyof TValues, boolean>>>({});
  const formError = ref<string | null>(null);
  const isSubmitting = ref(false);

  function validateField<K extends keyof TValues>(field: K): boolean {
    const rule = validators[field];
    if (!rule) {
      delete errors[field];
      return true;
    }
    const message = rule(values[field], values);
    if (message) {
      errors[field] = message;
      return false;
    }
    delete errors[field];
    return true;
  }

  function handleBlur<K extends keyof TValues>(field: K): void {
    touched[field] = true;
    validateField(field);
  }

  function validateAll(): boolean {
    let valid = true;
    for (const key of Object.keys(validators) as (keyof TValues)[]) {
      touched[key] = true;
      if (!validateField(key)) valid = false;
    }
    return valid;
  }

  function applyServerFieldErrors(fieldErrors: Record<string, string[]>): void {
    for (const [key, messages] of Object.entries(fieldErrors)) {
      if (key in values && messages.length > 0) {
        errors[key as keyof TValues] = messages[0];
      }
    }
  }

  return {
    values,
    errors,
    touched,
    formError,
    isSubmitting,
    validateField,
    handleBlur,
    validateAll,
    applyServerFieldErrors,
  };
}`,
          explanation: {
            ar: "يوفر `useForm` تحققًا على مستوى الحقل وكامل النموذج مع دالة `applyServerFieldErrors` لدمج أخطاء الـ API في نفس خريطة الأخطاء.",
            en: "`useForm` centralizes per-field and full-form validation alongside `applyServerFieldErrors` to merge backend validation messages seamlessly.",
          },
          expectedOutput:
            "Validates fields lazily on blur, blocks submission when any validator returns an error string, and maps API `field_errors` straight to typed `errors[key]`.",
        },
      },
      {
        title: {
          ar: "منع الإرسال المزدوج ومعالجة أخطاء الحقول من الـ API (`field_errors`)",
          en: "Preventing double submission and handling API `field_errors`",
        },
        paragraphs: {
          ar: [
            "النقر المزدوج السريع أو الضغط المتكرر على مفتاح `Enter` أثناء بطء الشبكة قد يُطلق طلبَي `POST` متزامنين، ما يؤدي إلى تسجيل مكرر أو أخطاء تضارب. لمنع ذلك نطبّق دفاعًا مزدوجًا في الواجهة: حارس برمجي فوري `if (isSubmitting.value) return;` في أول دالة الإرسال، وتعطيل زر الإرسال `:disabled=\"isSubmitting\"` مع `:aria-busy=\"isSubmitting\"` وتغيير نصه إلى حالة تحميل واضحة، مع تحرير `isSubmitting.value = false` داخل كتلة `finally` دائمًا.",
            "عندما يعيد الخادم استجابة `400` أو `422` تحتوي على بنية مثل `{ detail: 'Validation failed', field_errors: { email: ['Already registered'] } }`، نطبّق `applyServerFieldErrors(payload.field_errors)` لربط كل رسالة بحقلها المقابل ونعرض `detail` في شريط تنبيه عام أعلى النموذج، دون مسح القيم التي أدخلها المستخدم.",
          ],
          en: [
            "Rapid double-clicks or repeated `Enter` presses over a slow connection can fire duplicate `POST` requests. Guard against double submission in two layers: return immediately at the top of `onSubmit` if `isSubmitting.value` is already `true`, and bind `:disabled=\"isSubmitting\"` and `:aria-busy=\"isSubmitting\"` on the submit button—always resetting `isSubmitting.value = false` inside `finally`.",
            "When the API responds with HTTP `400`/`422` containing `{ detail, field_errors }`, invoke `applyServerFieldErrors(data.field_errors)` to surface field-level issues directly beneath each control and display `detail` in a `role=\"alert\"` banner without wiping the user's input.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { useForm } from "@/composables/useForm";

interface ApiValidationError {
  detail?: string;
  field_errors?: Record<string, string[]>;
}

const {
  values,
  errors,
  formError,
  isSubmitting,
  handleBlur,
  validateAll,
  applyServerFieldErrors,
} = useForm(
  { fullName: "", email: "" },
  {
    fullName: (val) => (val.trim().length < 2 ? "Enter at least 2 characters." : null),
    email: (val) => (/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(val) ? null : "Enter a valid email address."),
  },
);

async function onSubmit(): Promise<void> {
  // Guard #1: block concurrent submissions
  if (isSubmitting.value) return;
  formError.value = null;

  if (!validateAll()) return;

  isSubmitting.value = true;
  try {
    const response = await fetch("/api/enrollments", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(values),
    });

    if (response.status === 400 || response.status === 422) {
      const data = (await response.json()) as ApiValidationError;
      if (data.field_errors) applyServerFieldErrors(data.field_errors);
      formError.value = data.detail ?? "Please review the highlighted fields.";
      return;
    }

    if (!response.ok) {
      formError.value = "Server error while saving. Please try again.";
    }
  } catch {
    formError.value = "Network connection failed. Check your internet and retry.";
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <p v-if="formError" role="alert" class="form-banner">{{ formError }}</p>

    <div>
      <label for="enroll-name">Full Name</label>
      <input
        id="enroll-name"
        v-model="values.fullName"
        :aria-invalid="errors.fullName ? 'true' : undefined"
        @blur="handleBlur('fullName')"
      />
      <p v-if="errors.fullName" role="alert">{{ errors.fullName }}</p>
    </div>

    <div>
      <label for="enroll-email">Email</label>
      <input
        id="enroll-email"
        v-model="values.email"
        type="email"
        :aria-invalid="errors.email ? 'true' : undefined"
        @blur="handleBlur('email')"
      />
      <p v-if="errors.email" role="alert">{{ errors.email }}</p>
    </div>

    <button type="submit" :disabled="isSubmitting" :aria-busy="isSubmitting">
      {{ isSubmitting ? "Submitting..." : "Enroll" }}
    </button>
  </form>
</template>`,
          explanation: {
            ar: "يمنع المثال الإرسال المزدوج عبر `isSubmitting` و`:disabled`، ويربط `field_errors` القادمة من `422` بالحقول الصحيحة مع الحفاظ على مدخلات المستخدم.",
            en: "Prevents double submission via `isSubmitting` and `:disabled`, maps `422` `field_errors` directly to inputs, and preserves user-entered values on failure.",
          },
          expectedOutput:
            "Disables the button while submitting, displays per-field API errors like 'Already registered' under the email input, and re-enables submission cleanly in `finally`.",
        },
      },
      {
        title: {
          ar: "تحقق الواجهة مقابل التحقق الإلزامي على الخادم وإدارة التركيز",
          en: "Client UX validation vs. mandatory server validation and focus management",
        },
        paragraphs: {
          ar: [
            "إلى جانب التحقق الفردي لكل حقل، تُحسّن النماذج الطويلة تجربة المستخدم بنقل التركيز تلقائيًا (`nextTick` ثم `el.focus()`) إلى أول حقل يحتوي على خطأ بعد محاولة الإرسال، أو إلى ملخص أخطاء أعلى النموذج يحمل `tabindex=\"-1\"` حتى يدرك مستخدم لوحة المفاتيح أو قارئ الشاشة مكان المشكلة فورًا دون التمرير اليدوي.",
            "ومع ذلك، تظل كل قواعد التحقق في Vue وسمات HTML مثل `required` و`maxlength` و`pattern` مجرد **مساعدة لتجربة المستخدم**؛ فبإمكان أي شخص تعديل DOM من DevTools أو إرسال JSON خام بـ `curl` متجاوزًا النموذج تمامًا. لذلك يجب إعادة التحقق من كل حقل (النوع، الطول، التنسيق، التفرد، الصلاحية، ومنطق الأعمال) على الخادم بلا استثناء.",
          ],
          en: [
            "In longer forms, moving keyboard focus programmatically (after `await nextTick()`) to the first invalid input—or to a top-level error summary with `tabindex=\"-1\"`—lets keyboard and screen-reader users recover effortlessly without hunting through the page.",
            "Crucially, HTML constraints (`required`, `maxlength`, `pattern`) and Vue validators exist strictly for **user experience**. Any client can strip attributes in DevTools or send raw JSON via `curl`. The server must independently validate types, lengths, formats, uniqueness, permissions, and business invariants on every request.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// Focus helper to move keyboard focus to the first invalid control after validation
import { nextTick } from "vue";

export async function focusFirstInvalidField(formElement: HTMLFormElement | null): Promise<void> {
  if (!formElement) return;
  await nextTick();
  const firstInvalid = formElement.querySelector<HTMLElement>('[aria-invalid="true"]');
  firstInvalid?.focus();
}`,
          explanation: {
            ar: "ينتظر `nextTick()` حتى يُحدّث Vue سمات `aria-invalid=\"true\"` في الـ DOM، ثم ينقل التركيز مباشرةً إلى أول حقل غير صالح.",
            en: "Waits for `nextTick()` so Vue flushes `aria-invalid=\"true\"` into the DOM, then focuses the first invalid control automatically.",
          },
          expectedOutput:
            "Submitting an invalid form immediately moves focus to the first offending input so the user can start typing a fix right away.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية غير قابلة للتفاوض: تحقق الواجهة لتجربة المستخدم فقط — التحقق على الخادم إلزامي",
            en: "Non-negotiable security rule: client validation is UX only — server validation is mandatory",
          },
          body: {
            ar: "لا تثق أبدًا بالبيانات القادمة من نموذج Vue حتى لو مرّت بكل قواعد `useForm` وسمات HTML. يستطيع أي مهاجم تجاوز المتصفح وإرسال قيم فارغة أو سالبة (مثل `price: -100`) أو حقول إضافية غير مصرح بها (Mass Assignment مثل `role: 'admin'`). تحقّق دائمًا من المدخلات على الخادم باستخدام Serializer أو Schema صارم يقبل الحقول المسموح بها فقط، ولا تعرض رسائل أخطاء قاعدة البيانات الخام للمستخدم، كما يفضّل دعم مفاتيح التكرار (`Idempotency-Key`) على الخادم للعمليات المالية أو الحساسة إلى جانب تعطيل الزر في الواجهة.",
            en: "Never trust form payloads simply because they passed Vue validation or HTML constraints. Attackers can send negative numbers (`price: -100`), oversized strings, or unauthorized fields (mass assignment such as `role: 'admin'`) directly to your API. Always validate and allowlist fields strictly on the server, never leak raw database stack traces in error responses, and pair client double-submit guards with server-side idempotency checks for critical mutations.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إظهار رسائل الخطأ فور فتح النموذج أو بعد أول حرف يكتبه المستخدم",
          en: "Showing validation errors before the user finishes typing a field",
        },
        body: {
          ar: "إظهار «البريد الإلكتروني غير صالح» بينما لم يكتب المستخدم سوى حرف `'a'` يسبّب تجربة محبطة ويُغرق قرّاء الشاشة بتنبيهات `role=\"alert\"` مزعجة. تحقّق عند `@blur` أولًا (أو عند الإرسال)، ثم فعّل التحقق الفوري أثناء الكتابة للحقول التي سبق لمسها فقط.",
          en: "Flashing 'Invalid email' after the user types a single character `'a'` creates frustrating UX and spams screen readers with `role=\"alert\"` announcements. Validate on `@blur` (or submit) first, then re-validate live only for fields already touched.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان إعادة `isSubmitting` إلى `false` داخل كتلة `finally`",
          en: "Forgetting to reset `isSubmitting` inside a `finally` block",
        },
        body: {
          ar: "إذا ضبطت `isSubmitting.value = false` في نهاية كتلة `try` فقط ثم وقع خطأ شبكة أو استثناء غير متوقع، سيبقى زر الإرسال معطّلًا للأبد ويضطر المستخدم لتحديث الصفحة وخسارة بياناته. ضع إعادة الضبط داخل `finally` دائمًا.",
          en: "Resetting `isSubmitting.value = false` only at the bottom of `try` leaves the submit button permanently frozen whenever a network exception or early return occurs. Always clear `isSubmitting` inside `finally`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بناء نموذج تغيير كلمة مرور متكامل الإتاحة مع تحقق متقاطع بين الحقول",
          en: "Exercise 1: Build an accessible password-change form with cross-field validation",
        },
        prompt: {
          ar: "استخدم `useForm` و`useId()` لبناء مكوّن `PasswordChangeForm.vue` يحتوي على حقلَي `newPassword` و`confirmPassword`، يتحقق من أن طول كلمة المرور 12 محرفًا على الأقل وتطابق الحقلين، مع `aria-invalid` و`aria-describedby` و`role=\"alert\"` ومنع الإرسال المزدوج.",
          en: "Use `useForm` and Vue 3.5 `useId()` to author `PasswordChangeForm.vue` with `newPassword` and `confirmPassword` inputs, enforcing a minimum length of 12 characters and cross-field match, wired with `aria-invalid`, `aria-describedby`, `role=\"alert\"`, and double-submit protection.",
        },
        requirements: {
          ar: [
            "استخدم `useId()` لربط كل `<label>` و`<input>` وعنصر خطأ بمعرّف فريد.",
            "تحقّق من `confirmPassword` بمقارنته مع `values.newPassword` في دالة التحقق.",
            "عطّل زر الإرسال أثناء `isSubmitting` وأعد الضبط داخل `finally`.",
            "لا تسجّل كلمة المرور في `console.log` إطلاقًا.",
          ],
          en: [
            "Use `useId()` to link every `<label>`, `<input>`, and error node deterministically.",
            "Validate `confirmPassword` against `values.newPassword` inside the validator.",
            "Disable the submit button while `isSubmitting` and reset in `finally`.",
            "Never log passwords to `console.log`.",
          ],
        },
        hint: {
          ar: "تستقبل دالة التحقق في `useForm` القيمة الحالية وكائن `values` الكامل كمعامل ثانٍ، مما يسمح بكتابة `(val, all) => val !== all.newPassword ? '...' : null`.",
          en: "Each validator in `useForm` receives `(value, allValues)`, letting `confirmPassword` compare directly against `allValues.newPassword`.",
        },
        solution: {
          language: "vue",
          code: `<script setup lang="ts">
import { useId } from "vue";
import { useForm } from "@/composables/useForm";

const baseId = useId();
const pwId = \`\${baseId}-pw\`;
const pwErrId = \`\${baseId}-pw-err\`;
const confirmId = \`\${baseId}-confirm\`;
const confirmErrId = \`\${baseId}-confirm-err\`;

const { values, errors, formError, isSubmitting, handleBlur, validateAll } = useForm(
  { newPassword: "", confirmPassword: "" },
  {
    newPassword: (val) => (val.length < 12 ? "Password must be at least 12 characters." : null),
    confirmPassword: (val, all) => (val !== all.newPassword ? "Passwords do not match." : null),
  },
);

async function onSubmit(): Promise<void> {
  if (isSubmitting.value) return;
  formError.value = null;
  if (!validateAll()) return;

  isSubmitting.value = true;
  try {
    const res = await fetch("/api/account/password", {
      method: "POST",
      credentials: "include",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ new_password: values.newPassword }),
    });
    if (!res.ok) {
      formError.value = "Could not update password. Please verify your requirements.";
    }
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <form novalidate @submit.prevent="onSubmit">
    <p v-if="formError" role="alert">{{ formError }}</p>

    <div>
      <label :for="pwId">New Password</label>
      <input
        :id="pwId"
        v-model="values.newPassword"
        type="password"
        autocomplete="new-password"
        :aria-invalid="errors.newPassword ? 'true' : undefined"
        :aria-describedby="errors.newPassword ? pwErrId : undefined"
        @blur="handleBlur('newPassword')"
      />
      <p v-if="errors.newPassword" :id="pwErrId" role="alert">{{ errors.newPassword }}</p>
    </div>

    <div>
      <label :for="confirmId">Confirm Password</label>
      <input
        :id="confirmId"
        v-model="values.confirmPassword"
        type="password"
        autocomplete="new-password"
        :aria-invalid="errors.confirmPassword ? 'true' : undefined"
        :aria-describedby="errors.confirmPassword ? confirmErrId : undefined"
        @blur="handleBlur('confirmPassword')"
      />
      <p v-if="errors.confirmPassword" :id="confirmErrId" role="alert">{{ errors.confirmPassword }}</p>
    </div>

    <button type="submit" :disabled="isSubmitting" :aria-busy="isSubmitting">
      {{ isSubmitting ? "Updating..." : "Update Password" }}
    </button>
  </form>
</template>`,
          explanation: {
            ar: "يطبّق الحل تحققًا متقاطعًا مع معرّفات `useId()` وسمات ARIA كاملة ومنع الإرسال المزدوج دون تسريب كلمات المرور في السجلات.",
            en: "Combines cross-field validation, `useId()`-wired ARIA relationships, double-submit locking, and zero password logging.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كتابة دالة تحليل آمنة لاستجابة `field_errors` من الخادم",
          en: "Exercise 2: Write a runtime-safe parser for backend `field_errors` responses",
        },
        prompt: {
          ar: "اكتب دالة TypeScript نقية تُدعى `extractApiFormErrors(payload: unknown)` تتحقق في وقت التشغيل من أن استجابة الخطأ القادمة من الـ API تحتوي على `detail` نصي و`field_errors` (خريطة من اسم الحقل إلى مصفوفة نصوص) وتعيد `{ formError: string; fieldErrors: Record<string, string> }` دون أي افتراض أعمى بالأنواع.",
          en: "Write a pure TypeScript utility `extractApiFormErrors(payload: unknown)` that runtime-validates an API error payload for a string `detail` and `field_errors` (`Record<string, string[]>`) and returns `{ formError: string; fieldErrors: Record<string, string> }` without unsafe type casts.",
        },
        requirements: {
          ar: [
            "استقبل `payload: unknown` وتجنّب `as any`.",
            "خذ أول رسالة نصية غير فارغة لكل حقل داخل `field_errors`.",
            "أعد رسالة افتراضية عامة مهذّبة إذا غاب `detail` أو كان غير نصي.",
          ],
          en: [
            "Accept `payload: unknown` and avoid `as any`.",
            "Extract the first non-empty string message for each key in `field_errors`.",
            "Return a safe fallback message if `detail` is missing or not a string.",
          ],
        },
        hint: {
          ar: "تحقّق أولًا من `typeof payload === 'object' && payload !== null` ثم افحص `Array.isArray(messages)` لكل مفتاح.",
          en: "Narrow with `typeof payload === 'object' && payload !== null`, then verify `Array.isArray(messages)` for each entry.",
        },
        solution: {
          language: "typescript",
          code: `export interface ParsedApiFormErrors {
  formError: string;
  fieldErrors: Record<string, string>;
}

export function extractApiFormErrors(
  payload: unknown,
  fallbackMessage = "Please check the highlighted fields and try again.",
): ParsedApiFormErrors {
  const fieldErrors: Record<string, string> = {};
  let formError = fallbackMessage;

  if (typeof payload !== "object" || payload === null) {
    return { formError, fieldErrors };
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.detail === "string" && record.detail.trim().length > 0) {
    formError = record.detail.trim();
  }

  if (typeof record.field_errors === "object" && record.field_errors !== null) {
    for (const [field, rawMessages] of Object.entries(record.field_errors)) {
      if (Array.isArray(rawMessages)) {
        const firstValid = rawMessages.find(
          (item): item is string => typeof item === "string" && item.trim().length > 0,
        );
        if (firstValid) {
          fieldErrors[field] = firstValid.trim();
        }
      }
    }
  }

  return { formError, fieldErrors };
}`,
          explanation: {
            ar: "تحمي الدالة الواجهة من الانهيار إذا أعاد الخادم بنية خطأ غير متوقعة أو غير مكتملة وتُخرج رسائل نظيفة جاهزة للعرض.",
            en: "Protects the UI from crashing on unexpected error shapes while cleanly extracting display-ready form and field error messages.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `useId()` في Vue 3.5 لربط `<label>` و`<input>` و`aria-describedby` بمعرّفات فريدة آمنة للـ SSR.",
      "اضبط `aria-invalid` و`role=\"alert\"` فقط بعد تفاعل المستخدم (`@blur`) أو عند الإرسال لتحسين تجربة قرّاء الشاشة.",
      "وحّد منطق النماذج في Composable مُنمّط (`useForm<T>`) مع نقل التركيز لأول حقل غير صالح.",
      "امنع الإرسال المزدوج بدمج حارس `if (isSubmitting.value) return` مع `:disabled` وإعادة الضبط في `finally`.",
      "اعتبر تحقق الواجهة تحسينًا لتجربة المستخدم فقط؛ التحقق الحقيقي والأمني يجب أن يُفرض على الخادم دائمًا.",
    ],
    takeawaysEn: [
      "Use Vue 3.5 `useId()` to wire `<label>`, `<input>`, and `aria-describedby` with deterministic SSR-safe IDs.",
      "Apply `aria-invalid` and `role=\"alert\"` after blur or submit so validation feels helpful rather than noisy.",
      "Centralize form state in a typed `useForm<T>` composable and move focus to the first invalid control on error.",
      "Prevent double submissions by pairing an `isSubmitting` guard with `:disabled` and resetting in `finally`.",
      "Treat client-side validation as UX assistance only; mandatory validation always lives on the server.",
    ],
    glossary: [
      {
        term: "`useId()` (Vue 3.5+)",
        definition: {
          ar: "دالة مدمجة في Vue 3.5 تولّد معرّفات فريدة ومتطابقة بين الخادم والعميل لربط سمات `for` و`id` و`aria-describedby`.",
          en: "A Vue 3.5+ built-in helper generating unique, SSR-stable IDs for linking `for`, `id`, and `aria-describedby` attributes.",
        },
      },
      {
        term: "`aria-describedby`",
        definition: {
          ar: "سمة ARIA تشير إلى معرّف (أو عدة معرّفات) لعناصر تصف الحقل مثل التلميحات ورسائل الخطأ لقراء الشاشة.",
          en: "An ARIA attribute referencing one or more element IDs that provide supplemental descriptions or error messages for a control.",
        },
      },
      {
        term: "Double Submission",
        definition: {
          ar: "إرسال النموذج أكثر من مرة متتالية نتيجة النقر المزدوج أو بطء الشبكة مما قد ينشئ سجلات مكررة.",
          en: "Accidental duplicate submission of a form due to double-clicks or high latency, risking duplicate records or charges.",
        },
      },
      {
        term: "`field_errors`",
        definition: {
          ar: "بنية استجابة API منظّمة تربط كل اسم حقل بقائمة رسائل خطأ التحقق القادمة من الخادم (عادة مع HTTP 400/422).",
          en: "A structured API validation error map linking individual field names to server-generated error messages (typically on HTTP 400/422).",
        },
      },
      {
        term: "Reward Early, Punish Late",
        definition: {
          ar: "مبدأ تجربة مستخدم في النماذج يؤخّر إظهار الخطأ حتى مغادرة الحقل (`blur`) ويزيله فورًا بمجرد تصحيح الإدخال.",
          en: "A form UX principle that defers showing errors until blur or submit, yet clears errors immediately as soon as the input becomes valid.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { nextTick, reactive, ref, useId, useTemplateRef } from "vue";

const formRef = useTemplateRef<HTMLFormElement>("contactForm");
const idBase = useId();

const values = reactive({
  name: "",
  email: "",
});

const errors = reactive<{ name?: string; email?: string }>({});
const isSubmitting = ref(false);
const statusBanner = ref<string | null>(null);

function validate(): boolean {
  errors.name = values.name.trim().length >= 2 ? undefined : "Name must be at least 2 characters.";
  errors.email = /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(values.email)
    ? undefined
    : "Please enter a valid email address.";
  return !errors.name && !errors.email;
}

async function handleSubmit(): Promise<void> {
  if (isSubmitting.value) return;
  statusBanner.value = null;

  if (!validate()) {
    await nextTick();
    formRef.value?.querySelector<HTMLElement>('[aria-invalid="true"]')?.focus();
    return;
  }

  isSubmitting.value = true;
  try {
    // Replace with authenticated API call; backend must re-validate all fields
    await new Promise((resolve) => setTimeout(resolve, 400));
    statusBanner.value = "Submitted successfully.";
  } finally {
    isSubmitting.value = false;
  }
}
</script>

<template>
  <form ref="contactForm" novalidate @submit.prevent="handleSubmit">
    <p v-if="statusBanner" role="status">{{ statusBanner }}</p>

    <div>
      <label :for="\`\${idBase}-name\`">Name</label>
      <input
        :id="\`\${idBase}-name\`"
        v-model="values.name"
        :aria-invalid="errors.name ? 'true' : undefined"
        :aria-describedby="errors.name ? \`\${idBase}-name-err\` : undefined"
      />
      <p v-if="errors.name" :id="\`\${idBase}-name-err\`" role="alert">{{ errors.name }}</p>
    </div>

    <div>
      <label :for="\`\${idBase}-email\`">Email</label>
      <input
        :id="\`\${idBase}-email\`"
        v-model="values.email"
        type="email"
        :aria-invalid="errors.email ? 'true' : undefined"
        :aria-describedby="errors.email ? \`\${idBase}-email-err\` : undefined"
      />
      <p v-if="errors.email" :id="\`\${idBase}-email-err\`" role="alert">{{ errors.email }}</p>
    </div>

    <button type="submit" :disabled="isSubmitting" :aria-busy="isSubmitting">
      {{ isSubmitting ? "Sending..." : "Submit" }}
    </button>
  </form>
</template>`,
    quiz: [
      {
        questionAr:
          "ما وظيفة السمة `aria-describedby` عند ربطها بعنصر رسالة الخطأ في نموذج Vue؟",
        questionEn:
          "What is the purpose of binding `aria-describedby` to a field's error element in a Vue form?",
        optionsAr: [
          "تمنع إرسال النموذج تلقائيًا إذا كان الحقل فارغًا",
          "تربط الحقل برمجيًا برسالة الخطأ أو التلميح ليقرأها قارئ الشاشة عند التركيز على الحقل",
          "تحوّل قيمة الإدخال إلى أحرف صغيرة قبل الإرسال",
          "تضيف إطارًا أحمر تلقائيًا حول الحقل في CSS",
        ],
        optionsEn: [
          "It blocks form submission automatically when the input is empty",
          "It programmatically associates the input with its error or hint text so screen readers announce it on focus",
          "It lowercases the input value before submission",
          "It applies a default red CSS border to the input",
        ],
        answer: 1,
        explanationAr:
          "تُعلن `aria-describedby` النص التوضيحي أو رسالة الخطأ المرتبطة بالحقل لمستخدمي التقنيات المساعِدة فور وصول التركيز إليه.",
        explanationEn:
          "`aria-describedby` instructs assistive technologies to read the linked hint or error text when the user focuses the control.",
      },
      {
        questionAr:
          "لماذا نستخدم الدالة المدمجة `useId()` في Vue 3.5 داخل مكوّنات حقول النماذج القابلة لإعادة الاستخدام؟",
        questionEn:
          "Why is Vue 3.5's `useId()` preferred inside reusable form field components?",
        optionsAr: [
          "لأنها تشفّر بيانات النموذج قبل إرسالها عبر الشبكة",
          "لأنها تولّد معرّفات فريدة ومتطابقة بين الخادم والمتصفح (SSR-safe) مما يمنع تصادم `id` و`for` عند تكرار المكوّن",
          "لأنها تُنشئ مفاتيح أساسية (Primary Keys) لقاعدة البيانات تلقائيًا",
          "لأنها تلغي الحاجة إلى `v-model` في النماذج",
        ],
        optionsEn: [
          "Because it encrypts form data before transmission",
          "Because it produces unique, SSR-safe deterministic IDs preventing `id`/`for` collisions across repeated field instances",
          "Because it generates database primary keys automatically",
          "Because it replaces `v-model` in form inputs",
        ],
        answer: 1,
        explanationAr:
          "تضمن `useId()` عدم تكرار نفس `id` في الصفحة وعدم حدوث Hydration Mismatch عند التصيير على الخادم.",
        explanationEn:
          "`useId()` guarantees unique DOM IDs across component instances without SSR hydration mismatches.",
      },
      {
        questionAr:
          "ما أفضل ممارسة لمنع الإرسال المزدوج (Double Submission) في نموذج Vue؟",
        questionEn:
          "What is the best practice to prevent accidental double submission in a Vue form?",
        optionsAr: [
          "الاعتماد على `setTimeout` لمدة ثانيتين قبل إرسال الطلب",
          "حارس فوري `if (isSubmitting.value) return` مع تعطيل زر الإرسال `:disabled=\"isSubmitting\"` وإعادة الضبط داخل `finally`",
          "إخفاء النموذج بـ `v-show=\"false\"` دون التحقق من حالة الإرسال",
          "منع استخدام مفتاح `Enter` في الصفحة بالكامل",
        ],
        optionsEn: [
          "Delaying the request with a 2-second `setTimeout`",
          "Checking `if (isSubmitting.value) return`, disabling the submit button with `:disabled=\"isSubmitting\"`, and resetting inside `finally`",
          "Hiding the form with `v-show=\"false\"` without tracking submission state",
          "Disabling the `Enter` key across the entire document",
        ],
        answer: 1,
        explanationAr:
          "الجمع بين الحارس البرمجي وتعطيل الزر وإعادة الضبط في `finally` يمنع الطلبات المتزامنة ويضمن عدم تعليق النموذج عند حدوث خطأ.",
        explanationEn:
          "Pairing an early guard with `:disabled` and a `finally` reset blocks duplicate requests while keeping the form recoverable after errors.",
      },
      {
        questionAr:
          "ما الوصف الأدق للعلاقة بين التحقق في الواجهة (Client Validation) والتحقق على الخادم (Server Validation)؟",
        questionEn:
          "Which statement accurately describes the relationship between client-side and server-side validation?",
        optionsAr: [
          "إذا كان تحقق TypeScript و`useForm` صارمًا في الواجهة فيمكن الاستغناء عن التحقق على الخادم",
          "التحقق في الواجهة لتحسين تجربة المستخدم وسرعة التغذية الراجعة فقط، بينما التحقق على الخادم إلزامي لضمان الأمان وسلامة البيانات",
          "يجب تعطيل التحقق في الواجهة تمامًا لأن الخادم يتحقق من المدخلات",
          "سمة `required` في HTML تمنع أي مهاجم من إرسال حقول فارغة إلى الـ API",
        ],
        optionsEn: [
          "Strict TypeScript and `useForm` client checks make server-side validation unnecessary",
          "Client validation enhances UX and immediacy, while server-side validation is mandatory for security and data integrity",
          "Client validation should never be implemented because the backend already validates",
          "HTML `required` attributes prevent attackers from sending empty payloads to the API",
        ],
        answer: 1,
        explanationAr:
          "يمكن تجاوز تحقق المتصفح بسهولة عبر أدوات الطلبات المباشرة، لذلك يظل التحقق على الخادم شرطًا أمنيًا غير قابل للتفاوض.",
        explanationEn:
          "Browser checks are trivially bypassed with direct HTTP requests, making server-side validation a non-negotiable security requirement.",
      },
    ],
  },

  {
    slug: "vue-http-async-data-fetching",
    titleAr: "الاتصال بالـAPIs والبيانات غير المتزامنة",
    titleEn: "HTTP requests, async state, and `<Suspense>`",
    summaryAr:
      "بناء طبقة جلب بيانات غير متزامنة موثوقة وآمنة في Vue 3.5+: تصميم Composable مُنمّط فوق `fetch` بحالات التحميل والخطأ وإعادة المحاولة (`retry`)، وإلغاء الطلبات المتداخلة بـ `AbortController` و`onWatcherCleanup` لمنع حالات السباق (Race Conditions)، وفهم `<Suspense>` و`onErrorCaptured`، مع تأمين الطلبات بـ `credentials: \"include\"` وترويسة CSRF والتحقق من بنية الاستجابة وقت التشغيل.",
    summaryEn:
      "Building a resilient, type-safe async data layer in Vue 3.5+: crafting a typed `fetch` composable with explicit loading/error/retry states, cancelling stale in-flight requests via `AbortController` and `onWatcherCleanup` to eliminate race conditions, coordinating async components with `<Suspense>` and `onErrorCaptured`, sending authenticated `HttpOnly`-cookie requests with `credentials: \"include\"` and CSRF headers, and validating API responses at runtime.",
    duration: "100 دقيقة",
    source: "https://vuejs.org/guide/built-ins/suspense.html",
    prerequisitesAr: [
      "إتقان `async`/`await` والوعود (Promises) وواجهة `fetch` القياسية في JavaScript.",
      "فهم مراقبي Vue 3 (`watch` و`watchEffect`) وإدارة دورة الحياة (`onUnmounted`) وVue Router.",
    ],
    prerequisitesEn: [
      "Solid familiarity with `async`/`await`, Promises, and the standard browser `fetch` API.",
      "Understanding of Vue 3 watchers (`watch`, `watchEffect`), lifecycle cleanup (`onUnmounted`), and Vue Router.",
    ],
    objectivesAr: [
      "بناء Composable مُنمّط (`useApiQuery<T>`) يدير حالات `idle`/`loading`/`success`/`error` ويدعم إعادة المحاولة (`retry`) وفحص `response.ok`.",
      "منع حالات السباق (Race Conditions) وتسرب الذاكرة باستخدام `AbortController` مع `onWatcherCleanup` في Vue 3.5 و`onUnmounted`.",
      "تنسيق المكوّنات غير المتزامنة باستخدام `<Suspense>` وفتحتَي `#default` و`#fallback` مع التقاط الأخطاء عبر `onErrorCaptured`.",
      "إرسال طلبات مصادق عليها بأمان باستخدام `credentials: \"include\"` وترويسة `X-CSRFToken` للعمليات المُعدِّلة للبيانات.",
      "تطبيق التحقق وقت التشغيل (Runtime Response Validation) على استجابات الـ API بدل الاعتماد الأعمى على `as MyType`.",
    ],
    objectivesEn: [
      "Build a typed `useApiQuery<T>` composable modeling explicit loading, error, success, and `retry()` states while checking `response.ok`.",
      "Eliminate race conditions and leaked requests using `AbortController` with Vue 3.5 `onWatcherCleanup` and `onUnmounted`.",
      "Coordinate async `<script setup>` trees with `<Suspense>` (`#default`/`#fallback`) and local `onErrorCaptured` error boundaries.",
      "Send authenticated requests securely with `credentials: \"include\"` and CSRF headers (`X-CSRFToken`) on mutating methods.",
      "Validate external API responses at runtime with type guards instead of trusting blind `as T` assertions.",
    ],
    explanationAr: [
      "تُعدّ إدارة البيانات غير المتزامنة من أكثر مواطن الأخطاء الخفية في تطبيقات الواجهة الأمامية. فشيفرة `fetch` الساذجة غالبًا ما تغفل حقيقتين حاسمتين: الأولى أن `fetch()` **لا يرفض الوعد (Reject) عند أخطاء HTTP مثل `404` أو `500`** بل عند انقطاع الشبكة فقط، لذا يجب فحص `response.ok` دائمًا؛ والثانية أن استجابات الشبكة لا تصل بالضرورة بنفس ترتيب إرسالها، فإذا بحث المستخدم عن `'vue'` ثم سريعًا عن `'pinia'` فقد يصل رد `'vue'` متأخرًا ويكتب فوق نتائج `'pinia'` (**Race Condition**).",
      "لحل هذه التحديات بصورة هندسية نظيفة في Vue 3.5+، نجمع بين **Composable مُنمّط لجلب البيانات** وآلية الإلغاء الأصلية في المتصفح **`AbortController`** مع دالة **`onWatcherCleanup()`** الجديدة في Vue 3.5. في كل مرة يتغيّر فيها معامل البحث أو المسار — أو عند إلغاء تركيب المكوّن — يُلغى الطلب السابق فورًا فلا تُهدر الشبكة ولا تُلوّث الحالة ببيانات قديمة.",
      "كما يوفّر Vue 3 المكوّن المدمج **`<Suspense>`** لتنسيق شجرة من المكوّنات التي تستخدم `await` مباشرةً على المستوى الأعلى داخل `<script setup>`، فيعرض محتوى بديلًا (`#fallback`) حتى تجهز جميع التبعيات معًا، مع إمكانية التقاط الأخطاء محليًا عبر خطاف `onErrorCaptured`. وتُشير وثائق Vue الرسمية إلى أن `<Suspense>` لا يزال ميزة تجريبية قد تتطور واجهتها، لذا يُنصح بفهم آليته جيدًا وبمعرفة متى يكون Composable الصريح هو الخيار الأكثر استقرارًا في الإنتاج.",
      "أما على الصعيد الأمني والنوعي، فالتعامل مع واجهات API محمية بجلسات `HttpOnly` يتطلب تمرير `credentials: 'include'` وإرفاق رمز **CSRF** في الطلبات المُعدِّلة (`POST`/`PUT`/`PATCH`/`DELETE`)، إلى جانب **التحقق من شكل البيانات وقت التشغيل (Runtime Validation)** لأن أنواع TypeScript تُمحى تمامًا بعد التصريف ولا تحمي التطبيق من تغيير غير متوقع في عقد الـ API.",
    ],
    explanationEn: [
      "Asynchronous data fetching is one of the most frequent sources of subtle frontend bugs. Naive `fetch` calls commonly miss two fundamentals: first, `fetch()` **does not reject on HTTP 4xx/5xx statuses**—it only rejects on network failures or aborts, making an explicit `if (!response.ok)` check mandatory; second, responses can arrive out of order, causing an older slow request (e.g., searching `'vue'`) to overwrite a newer fast one (`'pinia'`) in a classic **race condition**.",
      "In Vue 3.5+, we eliminate these bugs cleanly by pairing a **typed query composable** with the browser's native **`AbortController`** and Vue 3.5's **`onWatcherCleanup()`**. Whenever a reactive query parameter or route slug changes—or when the component unmounts—the previous in-flight request is aborted immediately, saving bandwidth and guaranteeing stale responses never commit to state.",
      "Vue 3 also ships the built-in **`<Suspense>`** component to orchestrate trees of async `<script setup>` components (those using top-level `await`), displaying a unified `#fallback` skeleton until all nested async work settles, paired with `onErrorCaptured` as an error boundary. Because Vue's docs still mark `<Suspense>` as experimental, production teams should understand both `<Suspense>` and explicit composable state machines.",
      "From a security and reliability standpoint, communicating with cookie-authenticated APIs requires `credentials: 'include'` and a **CSRF token header** on mutating requests (`POST`, `PUT`, `PATCH`, `DELETE`), combined with **runtime response validation** because TypeScript interfaces vanish at compile time and cannot protect your UI from malformed or drifted API payloads.",
    ],
    sections: [
      {
        title: {
          ar: "بناء Composable مُنمّط لـ `fetch` مع حالات التحميل والخطأ وإعادة المحاولة",
          en: "Authoring a typed `fetch` composable with loading, error, and retry states",
        },
        paragraphs: {
          ar: [
            "يُفضّل نمذجة حالة الطلب غير المتزامن كآلة حالات واضحة (`idle` | `loading` | `success` | `error`) مع `shallowRef<T | null>(null)` للبيانات الكبيرة لتقليل كلفة التفاعلية العميقة غير الضرورية، ومع دالة `retry()` تعيد تشغيل آخر طلب بسهولة عند انقطاع الشبكة.",
            "لاحظ أننا نمرّر دالة تحقق وقت التشغيل `parse: (raw: unknown) => T` بدل كتابة `await response.json() as T`؛ بهذه الطريقة نكتشف فورًا أي خلل في بنية الاستجابة ونحوّله إلى حالة خطأ واضحة بدل أن ينهار القالب بخطأ `Cannot read properties of undefined`.",
          ],
          en: [
            "Model async requests as an explicit state machine (`idle` | `loading` | `success` | `error`), store payload objects in `shallowRef<T | null>(null)` to avoid deep-proxy overhead on large lists, and expose a `retry()` method so users can recover from transient network blips.",
            "Pass a runtime validator `parse: (raw: unknown) => T` rather than blindly casting `await response.json() as T`. Any schema mismatch turns into a clean, inspectable error state instead of crashing template rendering with `TypeError`.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/composables/useApiQuery.ts
import { onWatcherCleanup, ref, shallowRef, toValue, watchEffect, type MaybeRefOrGetter } from "vue";

export type AsyncStatus = "idle" | "loading" | "success" | "error";

export interface UseApiQueryOptions<T> {
  parse: (raw: unknown) => T;
}

export function useApiQuery<T>(
  urlSource: MaybeRefOrGetter<string>,
  options: UseApiQueryOptions<T>,
) {
  const data = shallowRef<T | null>(null);
  const status = ref<AsyncStatus>("idle");
  const errorMessage = ref<string | null>(null);
  const retryTick = ref(0);

  watchEffect(async () => {
    // Track reactive URL and manual retry trigger synchronously before first await
    const url = toValue(urlSource);
    void retryTick.value;

    const controller = new AbortController();
    // Vue 3.5+ automatic cleanup when URL changes, retry triggers, or component unmounts
    onWatcherCleanup(() => {
      controller.abort();
    });

    status.value = "loading";
    errorMessage.value = null;

    try {
      const response = await fetch(url, {
        method: "GET",
        credentials: "include",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(\`Request failed with status \${response.status}\`);
      }

      const raw: unknown = await response.json();
      data.value = options.parse(raw);
      status.value = "success";
    } catch (err) {
      // Ignore intentional aborts caused by newer requests or unmount
      if (err instanceof DOMException && err.name === "AbortError") return;
      errorMessage.value =
        err instanceof Error ? err.message : "Unexpected error while loading data.";
      status.value = "error";
    }
  });

  function retry(): void {
    retryTick.value += 1;
  }

  return { data, status, errorMessage, retry };
}`,
          explanation: {
            ar: "يقرأ `watchEffect` رابط الطلب و`retryTick` تزامنيًا قبل أول `await` لضمان التتبع التفاعلي، ويلغي الطلب السابق تلقائيًا عبر `onWatcherCleanup` و`AbortController`.",
            en: "`watchEffect` reads the URL and `retryTick` synchronously before the first `await` to register reactive dependencies, while `onWatcherCleanup` aborts superseded requests via `AbortController`.",
          },
          expectedOutput:
            "Automatically refetches when the reactive URL changes, cancels superseded requests cleanly without flashing error banners on `AbortError`, and supports one-click `retry()`.",
        },
      },
      {
        title: {
          ar: "إلغاء الطلبات بـ `AbortController` ومنع حالات السباق (Race Conditions)",
          en: "Cancelling stale requests with `AbortController` to prevent race conditions",
        },
        paragraphs: {
          ar: [
            "تخيل صفحة بحث عن الدورات ترسل طلبًا كلما كتب المستخدم في مربع البحث أو غيّر تصنيف الدورة. بدون `AbortController`، إذا استغرق الطلب الأول (`?q=v`) 800ms بينما استغرق الطلب الثاني (`?q=vue`) 120ms فقط، فستظهر نتائج `'vue'` الصحيحة للحظة ثم تمحوها نتائج `'v'` المتأخرة! هذا الخطأ الصامت هو **حالة سباق (Race Condition)**.",
            "بربط `controller.signal` مع `fetch` واستدعاء `controller.abort()` داخل `onWatcherCleanup` (أو داخل `onCleanup` في `watch`)، يُلغى الطلب القديم على مستوى شبكة المتصفح ويرمي `AbortError` نتجاهله عمدًا، فلا تحدّث الحالة إلا أحدث استجابة صالحة. كما يُفضّل إضافة تأخير ارتداد خفيف (Debounce) لمربعات البحث لتقليل الضغط على الخادم.",
          ],
          en: [
            "Consider a course search page that fetches whenever the user types a query or switches route filters. Without `AbortController`, if request #1 (`?q=v`) takes 800ms while request #2 (`?q=vue`) returns in 120ms, the stale response for `'v'` arrives last and silently overwrites the correct `'vue'` results—a classic **race condition**.",
            "Passing `controller.signal` to `fetch` and invoking `controller.abort()` inside `onWatcherCleanup` aborts superseded requests at the browser network layer. By ignoring `AbortError` in `catch`, only the latest request can commit to state. Combine cancellation with a short debounce on search inputs to avoid hammering the backend.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { computed, ref } from "vue";
import { useApiQuery } from "@/composables/useApiQuery";

interface CourseSummary {
  id: string;
  title: string;
}

function parseCourseList(raw: unknown): CourseSummary[] {
  if (!Array.isArray(raw)) {
    throw new Error("Expected an array of courses from API.");
  }
  return raw.map((item) => {
    if (
      typeof item !== "object" ||
      item === null ||
      typeof (item as Record<string, unknown>).id !== "string" ||
      typeof (item as Record<string, unknown>).title !== "string"
    ) {
      throw new Error("Malformed course item in API response.");
    }
    const record = item as Record<string, string>;
    return { id: record.id, title: record.title };
  });
}

const search = ref("");
const queryUrl = computed(() => \`/api/courses?q=\${encodeURIComponent(search.value.trim())}\`);

const { data: courses, status, errorMessage, retry } = useApiQuery(queryUrl, {
  parse: parseCourseList,
});
</script>

<template>
  <section class="course-search">
    <label for="course-q">Search Courses</label>
    <input id="course-q" v-model="search" type="search" placeholder="Type Vue or Pinia..." />

    <p v-if="status === 'loading'" role="status">Loading courses...</p>

    <div v-else-if="status === 'error'" role="alert">
      <p>{{ errorMessage }}</p>
      <button type="button" @click="retry">Retry</button>
    </div>

    <ul v-else-if="courses && courses.length > 0">
      <li v-for="course in courses" :key="course.id">{{ course.title }}</li>
    </ul>
    <p v-else>No matching courses found.</p>
  </section>
</template>`,
          explanation: {
            ar: "تُرمّز `encodeURIComponent` مدخل البحث في الرابط، ويلغي `useApiQuery` كل طلب قديم عند تغيّر `queryUrl` مع تحقق وقت التشغيل عبر `parseCourseList`.",
            en: "`encodeURIComponent` safely encodes the search term, `useApiQuery` aborts superseded requests on every `queryUrl` change, and `parseCourseList` validates the runtime shape.",
          },
          expectedOutput:
            "Typing rapidly cancels older network requests, prevents stale results from flashing back, and shows an accessible Retry button if the API fails.",
        },
        table: {
          title: {
            ar: "مقارنة استراتيجيات جلب البيانات غير المتزامنة في Vue 3",
            en: "Comparison of async data-fetching strategies in Vue 3",
          },
          headers: {
            ar: ["الأسلوب", "نقطة القوة", "قيود وملاحظات مهمة"],
            en: ["Approach", "Key strength", "Caveats and trade-offs"],
          },
          rows: [
            {
              cellsAr: [
                "Composable صريح (`useApiQuery`)",
                "مستقر تمامًا، تحكم دقيق بحالات التحميل والخطأ والإلغاء و`retry`",
                "يتطلب عرض حالات `loading`/`error` في كل مكوّن أو عبر مكوّن غلاف مشترك",
              ],
              cellsEn: [
                "Explicit composable (`useApiQuery`)",
                "Fully stable with fine-grained loading, error, abort, and `retry` control",
                "Each view (or shared wrapper) renders its own loading and error branches",
              ],
            },
            {
              cellsAr: [
                "`<Suspense>` + `await` في `<script setup>`",
                "ينسّق تحميل عدة مكوّنات ابنة غير متزامنة خلف `#fallback` موحّد",
                "ما يزال مُعلّمًا كتجريبي في وثائق Vue 3 ويتطلب `onErrorCaptured` للأخطاء",
              ],
              cellsEn: [
                "`<Suspense>` + top-level `await` in `<script setup>`",
                "Coordinates multiple nested async children behind one unified `#fallback`",
                "Still marked experimental in Vue 3 docs; requires `onErrorCaptured` for error boundaries",
              ],
            },
            {
              cellsAr: [
                "مكتبة إدارة حالة الخادم (مثل TanStack Query)",
                "تخزين مؤقت ذكي، إعادة التحقق في الخلفية، وتوحيد الطلبات المكررة",
                "تضيف تبعية خارجية ومفاهيم مفاتيح الكاش؛ مثالية للتطبيقات كثيفة البيانات",
              ],
              cellsEn: [
                "Server-state cache library (e.g., TanStack Query)",
                "Built-in caching, deduplication, stale-while-revalidate, and pagination",
                "Adds a dependency and cache-key architecture; ideal for data-heavy apps",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تنسيق المكوّنات غير المتزامنة بـ `<Suspense>` وحدود الأخطاء `onErrorCaptured`",
          en: "Orchestrating async components with `<Suspense>` and `onErrorCaptured`",
        },
        paragraphs: {
          ar: [
            "عندما تكتب `await` على المستوى الأعلى داخل `<script setup>`، يحوّل مُصرّف Vue المكوّن تلقائيًا إلى **مكوّن تبعية غير متزامن (Async Dependency)**. لا يمكن عرض هذا المكوّن وحده دون غلاف `<Suspense>` أبٍ يوفّر فتحتين: `#default` للمحتوى الفعلي و`#fallback` لحالة التحميل المؤقتة (مثل الهيكل العظمي Skeleton).",
            "الميزة الكبرى في `<Suspense>` هي التنسيق الشجري: إذا احتوى `#default` على ثلاثة مكوّنات ابنة غير متزامنة، ينتظر `<Suspense>` اكتمالها معًا قبل إظهار الشاشة النهائية دفعة واحدة بدل ظهور ثلاثة دوّارات تحميل متفرقة. ولأن `<Suspense>` لا يعالج الأخطاء بنفسه، نُرفقه دائمًا بخطاف **`onErrorCaptured`** في المكوّن الأب لعرض رسالة خطأ أنيقة ومنع تعطل التطبيق.",
          ],
          en: [
            "Using top-level `await` inside `<script setup>` turns a component into an **async dependency**. It must be rendered inside an ancestor `<Suspense>` boundary providing two slots: `#default` for the resolved tree and `#fallback` for the loading placeholder.",
            "`<Suspense>` shines at tree-level coordination: if `#default` contains three nested async child components, `<Suspense>` holds the `#fallback` skeleton until all three settle, preventing fragmented spinner waterfalls. Because `<Suspense>` does not catch rejections itself, always pair it with **`onErrorCaptured`** in the parent to render a resilient error boundary.",
          ],
        },
        code: {
          language: "vue",
          snippet: `<script setup lang="ts">
import { onErrorCaptured, ref } from "vue";
import CourseDashboardAsync from "@/components/CourseDashboardAsync.vue";

const boundaryError = ref<string | null>(null);
const retryKey = ref(0);

onErrorCaptured((err) => {
  boundaryError.value =
    err instanceof Error ? err.message : "Failed to load dashboard data.";
  // Returning false stops the error from propagating further up the tree
  return false;
});

function retryLoad(): void {
  boundaryError.value = null;
  retryKey.value += 1;
}
</script>

<template>
  <div v-if="boundaryError" role="alert" class="error-boundary">
    <p>{{ boundaryError }}</p>
    <button type="button" @click="retryLoad">Try Again</button>
  </div>

  <Suspense v-else :key="retryKey">
    <template #default>
      <CourseDashboardAsync />
    </template>
    <template #fallback>
      <div role="status" aria-live="polite">Loading dashboard modules...</div>
    </template>
  </Suspense>
</template>`,
          explanation: {
            ar: "يلتقط `onErrorCaptured` أي رفض لوعد داخل `CourseDashboardAsync` ويوقِف انتشاره بإرجاع `false`، بينما يعيد تغيير `:key` محاولة تحميل `<Suspense>` عند النقر على إعادة المحاولة.",
            en: "`onErrorCaptured` catches async rejections from `CourseDashboardAsync` and stops propagation by returning `false`, while incrementing `:key` remounts `<Suspense>` for a clean retry.",
          },
          expectedOutput:
            "Shows 'Loading dashboard modules...' while top-level awaits resolve, swaps cleanly to the dashboard, or displays a recoverable error boundary on rejection.",
        },
      },
      {
        title: {
          ar: "الطلبات المصادق عليها (`credentials: \"include\"`) وحماية CSRF والتحقق وقت التشغيل",
          en: "Authenticated requests (`credentials: \"include\"`), CSRF headers, and runtime validation",
        },
        paragraphs: {
          ar: [
            "في الأنظمة التي تعتمد على جلسات الخادم بملفات تعريف ارتباط `HttpOnly` (مثل Django أو Express أو Rails)، لا يُرسل المتصفح الكوكيز مع طلبات `fetch` العابرة للأصول إلا عند ضبط **`credentials: 'include'`** (أو `'same-origin'` لنفس الأصل). لكن إرسال الكوكيز تلقائيًا يعني ضرورة الحماية من هجمات **تزوير الطلبات عبر المواقع (CSRF)**.",
            "لتطبيق دفاع CSRF السليم في عميل API موحّد، نُرفق ترويسة `X-CSRFToken` في كل طلب مُعدِّل (`POST` و`PUT` و`PATCH` و`DELETE`) مقروءة من كوكي CSRF غير السري الذي يضبطه الخادم (مثل `csrftoken`)، ولا نضع أي أسرار أو كلمات مرور في السجلات أو الروابط، ثم نتحقق من بنية استجابة JSON وقت التشغيل قبل تمريرها لبقية التطبيق.",
          ],
          en: [
            "When authenticating with server-managed `HttpOnly` session cookies (such as Django sessions), `fetch` requires **`credentials: 'include'`** to send cookies across origins (or `'same-origin'` on the same origin). Because browsers attach cookies automatically, mutating endpoints must be defended against **Cross-Site Request Forgery (CSRF)**.",
            "Build a centralized HTTP helper that automatically sets `credentials: 'include'`, attaches the `X-CSRFToken` header on state-changing methods (`POST`, `PUT`, `PATCH`, `DELETE`) by reading the non-HttpOnly `csrftoken` cookie, checks `response.ok`, and passes the JSON body through a runtime validator before returning typed data.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// src/lib/http-client.ts
const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

function readCookie(name: string): string | null {
  const prefix = \`\${encodeURIComponent(name)}=\`;
  for (const part of document.cookie.split(";")) {
    const trimmed = part.trim();
    if (trimmed.startsWith(prefix)) {
      return decodeURIComponent(trimmed.slice(prefix.length));
    }
  }
  return null;
}

export async function apiRequest<T>(
  url: string,
  options: {
    method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
    body?: unknown;
    signal?: AbortSignal;
    parse: (raw: unknown) => T;
  },
): Promise<T> {
  const method = options.method ?? "GET";
  const headers: Record<string, string> = {
    Accept: "application/json",
  };

  if (options.body !== undefined) {
    headers["Content-Type"] = "application/json";
  }

  // Attach CSRF header for every mutating request when using HttpOnly cookie sessions
  if (MUTATING_METHODS.has(method)) {
    const csrfToken = readCookie("csrftoken");
    if (csrfToken) {
      headers["X-CSRFToken"] = csrfToken;
    }
  }

  const response = await fetch(url, {
    method,
    credentials: "include",
    headers,
    body: options.body !== undefined ? JSON.stringify(options.body) : undefined,
    signal: options.signal,
  });

  if (!response.ok) {
    throw new Error(\`HTTP \${response.status}: request failed\`);
  }

  const raw: unknown = await response.json();
  return options.parse(raw);
}`,
          explanation: {
            ar: "يوحّد `apiRequest` إرسال `credentials: 'include'` وحقن `X-CSRFToken` للعمليات المُعدِّلة، ويفحص `response.ok` ويتحقق من نوع الاستجابة وقت التشغيل عبر `parse`.",
            en: "`apiRequest` centralizes `credentials: 'include'`, attaches `X-CSRFToken` on mutating verbs, enforces `response.ok`, and validates responses at runtime through `parse`.",
          },
          expectedOutput:
            "Sends authenticated GET/POST requests with session cookies and CSRF headers, rejecting HTTP error statuses and invalid JSON shapes predictably.",
        },
        callout: {
          kind: "security",
          title: {
            ar: "قاعدة أمنية: الجلسات المحمية تتطلب `HttpOnly` + CSRF + تحققًا وقت التشغيل",
            en: "Security rule: combine `HttpOnly` cookies, CSRF protection, and runtime validation",
          },
          body: {
            ar: "عند استخدام جلسات `HttpOnly` مع `credentials: 'include'`، تحقّق دائمًا من ثلاثة أمور: (1) إرسال ترويسة `X-CSRFToken` مع كل طلب مُعدِّل للبيانات وتفعيل فحص CSRF على الخادم (مع ضبط `CORS_ALLOWED_ORIGINS` صراحةً دون `*` مع `credentials`)، (2) عدم تمرير الأسرار أو رموز الجلسة في معاملات URL لأنها تُحفظ في سجلات الخوادم والمتصفح، و(3) التحقق من استجابة الـ API وقت التشغيل وعدم الوثوق بـ `as MyType` التي تختفي بعد تصريف TypeScript.",
            en: "When using `HttpOnly` cookie sessions with `credentials: 'include'`, enforce three defenses together: (1) attach `X-CSRFToken` on every mutating request and enforce CSRF verification on the server (with explicit `CORS_ALLOWED_ORIGINS`, never wildcard `*` alongside credentials), (2) never place tokens or secrets in URL query strings where proxies and browser history log them, and (3) validate API payloads at runtime instead of relying on erased TypeScript `as T` assertions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "افتراض أن `fetch()` يرمي استثناءً عند استجابات `404` أو `500`",
          en: "Assuming `fetch()` rejects on HTTP `404` or `500` responses",
        },
        body: {
          ar: "وفق معيار Fetch API، يُعدّ أي رد HTTP وصل من الخادم (حتى `401` أو `404` أو `500`) نجاحًا على مستوى الشبكة ولا يدخل كتلة `catch`. تحقّق دائمًا من `if (!response.ok)` قبل استدعاء `response.json()`.",
          en: "Per the Fetch specification, any received HTTP response—including `401`, `404`, and `500`—resolves the Promise rather than jumping to `catch`. Always inspect `if (!response.ok)` before parsing JSON.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة المتغيّرات التفاعلية داخل `watchEffect` بعد أول `await`",
          en: "Reading reactive values inside `watchEffect` after the first `await`",
        },
        body: {
          ar: "يتتبّع `watchEffect` في Vue التبعيات التفاعلية التي تُقرأ **تزامنيًا قبل أول `await`** فقط. أي `ref.value` يُقرأ بعد `await fetch(...)` لن يُسجَّل كتبعية ولن يُعيد تشغيل المراقب عند تغيّره. اقرأ جميع المصادر التفاعلية في بداية الدالة ثم ابدأ `await`.",
          en: "Vue's `watchEffect` tracks reactive dependencies only during its **synchronous execution before the first `await`**. Any `ref.value` read after `await fetch(...)` is not tracked and will never re-trigger the watcher. Always read reactive inputs at the top of the callback.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إلغاء طلبات تفاصيل الدرس عند تغيّر `lessonSlug` باستخدام `watch` و`onWatcherCleanup`",
          en: "Exercise 1: Abort lesson-detail fetches on `lessonSlug` change with `watch` and `onWatcherCleanup`",
        },
        prompt: {
          ar: "اكتب Composable يُسمّى `useLessonDetail(slug: MaybeRefOrGetter<string>)` يجلب `/api/lessons/:slug` عند تغيّر `slug` مع إلغاء الطلب السابق عبر `AbortController` و`onWatcherCleanup`، ويتحقق وقت التشغيل من أن الاستجابة تحتوي على `title: string` و`minutes: number`.",
          en: "Author a composable `useLessonDetail(slug: MaybeRefOrGetter<string>)` that fetches `/api/lessons/:slug` whenever `slug` changes, cancels any in-flight request via `AbortController` and `onWatcherCleanup`, and runtime-validates that the payload contains `title: string` and `minutes: number`.",
        },
        requirements: {
          ar: [
            "استخدم `watch(() => toValue(slug), ..., { immediate: true })` مع `onWatcherCleanup`.",
            "فحص `response.ok` وتجاهل `AbortError` عند الإلغاء المتعمّد.",
            "استخدام Type Guard للتحقق من `title` و`minutes` قبل تعيين `lesson.value`.",
          ],
          en: [
            "Use `watch(() => toValue(slug), ..., { immediate: true })` paired with `onWatcherCleanup`.",
            "Verify `response.ok` and silently ignore intentional `AbortError` exceptions.",
            "Validate `title` and `minutes` with a runtime type guard before assigning `lesson.value`.",
          ],
        },
        hint: {
          ar: "أنشئ `const controller = new AbortController()` في بداية دالة `watch` ثم استدعِ `onWatcherCleanup(() => controller.abort())` قبل `await fetch(...)`.",
          en: "Instantiate `const controller = new AbortController()` at the start of the watcher and register `onWatcherCleanup(() => controller.abort())` before the `await fetch(...)` call.",
        },
        solution: {
          language: "typescript",
          code: `import { onWatcherCleanup, ref, shallowRef, toValue, watch, type MaybeRefOrGetter } from "vue";

export interface LessonDetail {
  title: string;
  minutes: number;
}

function isLessonDetail(raw: unknown): raw is LessonDetail {
  if (typeof raw !== "object" || raw === null) return false;
  const candidate = raw as Record<string, unknown>;
  return typeof candidate.title === "string" && typeof candidate.minutes === "number";
}

export function useLessonDetail(slugSource: MaybeRefOrGetter<string>) {
  const lesson = shallowRef<LessonDetail | null>(null);
  const loading = ref(false);
  const error = ref<string | null>(null);

  watch(
    () => toValue(slugSource),
    async (slug) => {
      const controller = new AbortController();
      onWatcherCleanup(() => controller.abort());

      loading.value = true;
      error.value = null;

      try {
        const res = await fetch(\`/api/lessons/\${encodeURIComponent(slug)}\`, {
          credentials: "include",
          signal: controller.signal,
        });
        if (!res.ok) {
          throw new Error(\`Could not load lesson (HTTP \${res.status})\`);
        }
        const raw: unknown = await res.json();
        if (!isLessonDetail(raw)) {
          throw new Error("Invalid lesson response format.");
        }
        lesson.value = raw;
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") return;
        error.value = err instanceof Error ? err.message : "Failed to load lesson.";
      } finally {
        if (!controller.signal.aborted) {
          loading.value = false;
        }
      }
    },
    { immediate: true },
  );

  return { lesson, loading, error };
}`,
          explanation: {
            ar: "لاحظ التحقق `if (!controller.signal.aborted)` داخل `finally` كي لا يُغلق مؤشّر التحميل للطلب الجديد إذا أُلغي الطلب القديم.",
            en: "Notice `if (!controller.signal.aborted)` in `finally` so an aborted older request does not prematurely turn off `loading` while the newer request is still running.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إرسال طلب `POST` محمي بـ CSRF لتسجيل إكمال درس مع معالجة الأخطاء",
          en: "Exercise 2: Send a CSRF-protected `POST` request to mark a lesson complete",
        },
        prompt: {
          ar: "استخدم دالة `apiRequest` لبناء دالة `markLessonCompleted(lessonSlug: string)` تُرسل طلب `POST` إلى `/api/progress/complete` مع `credentials: 'include'` و`X-CSRFToken`، وتتحقق وقت التشغيل من أن الاستجابة تعيد `{ completed: boolean; progress_percent: number }`.",
          en: "Use `apiRequest` to implement `markLessonCompleted(lessonSlug: string)` sending a `POST` request to `/api/progress/complete` with `credentials: 'include'` and `X-CSRFToken`, validating at runtime that the response returns `{ completed: boolean; progress_percent: number }`.",
        },
        requirements: {
          ar: [
            "تحقّق وقت التشغيل من حقلي `completed` و`progress_percent` (بين 0 و100).",
            "أمرر `lesson_slug` داخل جسم الطلب JSON مع ترويسة `Content-Type: application/json`.",
            "أرجع كائنًا مُنمّطًا `CompletionReceipt` يسهل استخدامه في المكوّنات.",
          ],
          en: [
            "Runtime-validate both `completed` (`boolean`) and `progress_percent` (`number` in `0..100`).",
            "Send `lesson_slug` in the JSON request body with `Content-Type: application/json`.",
            "Return a typed `CompletionReceipt` object ready for UI consumption.",
          ],
        },
        hint: {
          ar: "مرّر دالة `parse` إلى `apiRequest` تتحقق من الأنواع وترمي `Error` واضحًا عند عدم تطابقها.",
          en: "Pass a `parse` callback to `apiRequest` that checks field types and bounds and throws a descriptive `Error` on mismatch.",
        },
        solution: {
          language: "typescript",
          code: `import { apiRequest } from "@/lib/http-client";

export interface CompletionReceipt {
  completed: boolean;
  progressPercent: number;
}

function parseCompletionReceipt(raw: unknown): CompletionReceipt {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("Expected JSON object for completion receipt.");
  }
  const data = raw as Record<string, unknown>;
  if (
    typeof data.completed !== "boolean" ||
    typeof data.progress_percent !== "number" ||
    data.progress_percent < 0 ||
    data.progress_percent > 100
  ) {
    throw new Error("Invalid completion receipt payload.");
  }
  return {
    completed: data.completed,
    progressPercent: data.progress_percent,
  };
}

export function markLessonCompleted(lessonSlug: string): Promise<CompletionReceipt> {
  return apiRequest("/api/progress/complete", {
    method: "POST",
    body: { lesson_slug: lessonSlug },
    parse: parseCompletionReceipt,
  });
}`,
          explanation: {
            ar: "تحوّل الدالة استجابة الـ API ذات الصيغة `snake_case` إلى كائن TypeScript نظيف `camelCase` بعد التحقق الصارم من القيم والحدود وقت التشغيل.",
            en: "Normalizes the `snake_case` API response into a typed `camelCase` object only after verifying field types and numeric bounds at runtime.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افحص `response.ok` دائمًا مع `fetch()` لأن حالات HTTP `4xx`/`5xx` لا ترمي استثناءً تلقائيًا.",
      "استخدم `AbortController` مع `onWatcherCleanup()` في Vue 3.5 لإلغاء الطلبات القديمة ومنع حالات السباق.",
      "اقرأ جميع التبعيات التفاعلية داخل `watchEffect` قبل أول `await` لضمان إعادة التشغيل عند تغيّرها.",
      "اربط `<Suspense>` دائمًا مع `onErrorCaptured` لالتقاط الأخطاء، وتذكر أن `<Suspense>` ما يزال تجريبيًا في Vue 3.",
      "أمّن طلبات الجلسة بـ `credentials: 'include'` و`X-CSRFToken` وتحقق من بنية استجابة الـ API وقت التشغيل.",
    ],
    takeawaysEn: [
      "Always inspect `response.ok` with `fetch()` because HTTP `4xx`/`5xx` responses do not reject the Promise.",
      "Pair `AbortController` with Vue 3.5 `onWatcherCleanup()` to cancel superseded requests and prevent race conditions.",
      "Read reactive dependencies synchronously before the first `await` inside `watchEffect`.",
      "Pair `<Suspense>` with `onErrorCaptured` for error boundaries and note its experimental status in Vue 3.",
      "Use `credentials: 'include'`, `X-CSRFToken` on mutations, and runtime response validation for secure, resilient APIs.",
    ],
    glossary: [
      {
        term: "`AbortController`",
        definition: {
          ar: "واجهة متصفح قياسية تُنشئ `AbortSignal` لإلغاء طلبات `fetch` الجارية عند تغيّر المعاملات أو إلغاء تركيب المكوّن.",
          en: "A standard Web API producing an `AbortSignal` to cancel in-flight `fetch` requests on param change or unmount.",
        },
      },
      {
        term: "`onWatcherCleanup()` (Vue 3.5+)",
        definition: {
          ar: "دالة في Vue 3.5 تسجّل دالة تنظيف داخل `watch` أو `watchEffect` تُنفّذ قبل إعادة تشغيل المراقب أو عند إيقافه.",
          en: "A Vue 3.5+ API registering a cleanup callback inside `watch` or `watchEffect` that runs before re-execution or disposal.",
        },
      },
      {
        term: "Race Condition",
        definition: {
          ar: "حالة تنافس تصل فيها استجابة طلب شبكة أقدم بعد طلب أحدث فتكتب بيانات قديمة فوق الحالة الحالية.",
          en: "A concurrency bug where an older, slower network response resolves after a newer request and overwrites fresher UI state.",
        },
      },
      {
        term: "`<Suspense>`",
        definition: {
          ar: "مكوّن مدمج في Vue 3 ينسّق عرض حالة `#fallback` حتى تنتهي المكوّنات الابنة غير المتزامنة (التي تحتوي `await`) من التحميل.",
          en: "A built-in Vue 3 component that renders a `#fallback` slot until nested async component dependencies settle.",
        },
      },
      {
        term: "Runtime Response Validation",
        definition: {
          ar: "فحص بنية وأنواع استجابة JSON فعليًا أثناء تشغيل التطبيق (عبر Type Guards أو مكتبات Schema) لأن أنواع TypeScript تُحذف وقت البناء.",
          en: "Checking JSON response structure and types at execution time (via type guards or schema libraries) because TypeScript types are erased at build time.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `<script setup lang="ts">
import { onWatcherCleanup, ref, shallowRef, watch } from "vue";

interface LessonOverview {
  slug: string;
  title: string;
}

function parseOverview(raw: unknown): LessonOverview {
  if (typeof raw !== "object" || raw === null) {
    throw new Error("Invalid API payload");
  }
  const obj = raw as Record<string, unknown>;
  if (typeof obj.slug !== "string" || typeof obj.title !== "string") {
    throw new Error("Missing slug or title");
  }
  return { slug: obj.slug, title: obj.title };
}

const activeSlug = ref("vue-router-navigation-guards");
const data = shallowRef<LessonOverview | null>(null);
const loading = ref(false);
const error = ref<string | null>(null);
const retryCount = ref(0);

watch(
  [activeSlug, retryCount],
  async ([slug]) => {
    const controller = new AbortController();
    onWatcherCleanup(() => controller.abort());

    loading.value = true;
    error.value = null;

    try {
      const response = await fetch(\`/api/lessons/\${encodeURIComponent(slug)}\`, {
        credentials: "include",
        headers: { Accept: "application/json" },
        signal: controller.signal,
      });

      if (!response.ok) {
        throw new Error(\`HTTP \${response.status}\`);
      }

      data.value = parseOverview(await response.json());
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      error.value = err instanceof Error ? err.message : "Failed to load";
    } finally {
      if (!controller.signal.aborted) loading.value = false;
    }
  },
  { immediate: true },
);
</script>

<template>
  <section class="async-viewer">
    <p v-if="loading" role="status">Loading lesson...</p>
    <div v-else-if="error" role="alert">
      <p>{{ error }}</p>
      <button type="button" @click="retryCount += 1">Retry</button>
    </div>
    <article v-else-if="data">
      <h2>{{ data.title }}</h2>
      <p>Slug: {{ data.slug }}</p>
    </article>
  </section>
</template>`,
    quiz: [
      {
        questionAr:
          "ما السلوك الصحيح لواجهة `fetch()` في المتصفح عندما يرجع الخادم استجابة `HTTP 404 Not Found`؟",
        questionEn:
          "How does the browser `fetch()` API behave when the server responds with `HTTP 404 Not Found`?",
        optionsAr: [
          "ترفض الوعد (Reject) تلقائيًا وتنتقل مباشرةً إلى كتلة `catch`",
          "تُتم الوعد بنجاح (Resolve) مع `response.ok === false` و`response.status === 404`، ما يتطلب فحص `response.ok` يدويًا",
          "تعيد إرسال الطلب 3 مرات تلقائيًا قبل إرجاع خطأ",
          "تُرجع `null` بدل كائن `Response`",
        ],
        optionsEn: [
          "It automatically rejects the Promise and jumps straight to `catch`",
          "It resolves the Promise with `response.ok === false` and `response.status === 404`, requiring an explicit `response.ok` check",
          "It automatically retries the request 3 times before throwing",
          "It resolves to `null` instead of a `Response` object",
        ],
        answer: 1,
        explanationAr:
          "لا ترفض `fetch()` الوعد إلا عند فشل الشبكة أو الإلغاء، لذا يجب التحقق من `response.ok` لكل استجابة.",
        explanationEn:
          "`fetch()` only rejects on network failures or aborts, so checking `response.ok` is mandatory for HTTP error handling.",
      },
      {
        questionAr:
          "كيف يمنع `AbortController` المقترن بـ `onWatcherCleanup()` في Vue 3.5 حالات السباق (Race Conditions)؟",
        questionEn:
          "How does combining `AbortController` with Vue 3.5's `onWatcherCleanup()` prevent race conditions?",
        optionsAr: [
          "بإيقاف التفاعلية مؤقتًا حتى تنتهي جميع طلبات الصفحة",
          "بإلغاء الطلب السابق الجاري تلقائيًا فور تغيّر المعامل التفاعلي أو إلغاء تركيب المكوّن فلا تكتب استجابة قديمة فوق الأحدث",
          "بتحويل جميع طلبات `fetch` إلى طلبات متزامنة تجمّد المتصفح",
          "بتخزين كل استجابة في `localStorage` لمنع الطلبات المتكررة",
        ],
        optionsEn: [
          "By pausing Vue reactivity globally until every request finishes",
          "By automatically aborting the previous in-flight request whenever reactive inputs change or the component unmounts, so stale responses never overwrite newer state",
          "By converting `fetch` into blocking synchronous XMLHttpRequests",
          "By caching every response in `localStorage` to block repeat requests",
        ],
        answer: 1,
        explanationAr:
          "يُشغّل `onWatcherCleanup` دالة `controller.abort()` قبل بدء الطلب الجديد، فيتوقف الطلب القديم ويتجاهل الكود `AbortError`.",
        explanationEn:
          "`onWatcherCleanup` fires `controller.abort()` before the next watcher run, cancelling stale requests cleanly.",
      },
      {
        questionAr:
          "ما الخطاف المناسب في Vue 3 لالتقاط الأخطاء التي ترميها مكوّنات غير متزامنة داخل `<Suspense>`؟",
        questionEn:
          "Which Vue 3 hook should a parent component use to catch errors rejected by async children inside `<Suspense>`?",
        optionsAr: [
          "`onBeforeMount`",
          "`onErrorCaptured`",
          "`onActivated`",
          "`onRenderTracked`",
        ],
        optionsEn: [
          "`onBeforeMount`",
          "`onErrorCaptured`",
          "`onActivated`",
          "`onRenderTracked`",
        ],
        answer: 1,
        explanationAr:
          "يلتقط `onErrorCaptured` الأخطاء الصادرة من المكوّنات الابنة داخل `<Suspense>` ويسمح بعرض واجهة خطأ وإيقاف الانتشار بإرجاع `false`.",
        explanationEn:
          "`onErrorCaptured` intercepts errors thrown or rejected by descendant async components inside `<Suspense>`.",
      },
      {
        questionAr:
          "لماذا لا يكفي استخدام `await response.json() as Course[]` لضمان سلامة البيانات القادمة من الـ API؟",
        questionEn:
          "Why is `await response.json() as Course[]` insufficient to guarantee API response safety?",
        optionsAr: [
          "لأن TypeScript لا يدعم المصفوفات مع `async`/`await`",
          "لأن أنواع TypeScript تُحذف تمامًا وقت التشغيل، ولا تمنع تمرير JSON تالف أو متغيّر البنية إلى الواجهة إلا عبر التحقق وقت التشغيل (Runtime Validation)",
          "لأن `response.json()` يعيد دائمًا نصًا خامًا وليس كائنًا",
          "لأن `as` يعطّل إرسال ملفات تعريف الارتباط `HttpOnly`",
        ],
        optionsEn: [
          "Because TypeScript does not support array types with `async`/`await`",
          "Because TypeScript types are erased at runtime; only runtime validation catches malformed or drifted JSON payloads before they break the UI",
          "Because `response.json()` always returns a raw string",
          "Because `as` disables `HttpOnly` cookies on `fetch`",
        ],
        answer: 1,
        explanationAr:
          "تأكيدات `as` تفيد المُصرّف فقط ولا تولّد أي فحص وقت التشغيل، لذا نستخدم Type Guards أو محقق Schema للتحقق من البيانات الخارجية.",
        explanationEn:
          "Type assertions (`as`) emit zero runtime checks; external API payloads should be validated at runtime with type guards or a schema validator.",
      },
    ],
  },
];
