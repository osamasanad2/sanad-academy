import type { LessonQuizQuestion } from "@/data/course-types";
import { courseCatalog } from "@/data/course-catalog";
import { htmlLessons } from "@/data/html-course";
import { htmlUnit1Lessons } from "@/data/courses/html/unit-1-foundations";
import { htmlUnit2Lessons } from "@/data/courses/html/unit-2-structure-media";
import { htmlUnit3Lessons } from "@/data/courses/html/unit-3-advanced-projects";
import { htmlUnit4Lessons } from "@/data/courses/html/unit-4-mastery-capstone";
import { cssUnit1Lessons } from "@/data/courses/css/unit-1-foundations";
import { cssUnit2Lessons } from "@/data/courses/css/unit-2-cascade-sizing";
import { cssUnit3Lessons } from "@/data/courses/css/unit-3-architecture-layout";
import { cssUnit4Lessons } from "@/data/courses/css/unit-4-modern-capstone";
import { jsUnit1Lessons } from "@/data/courses/javascript/unit-1-foundations";
import { jsUnit2Lessons } from "@/data/courses/javascript/unit-2-data-structures";
import { jsUnit3Lessons } from "@/data/courses/javascript/unit-3-browser-security";
import { jsUnit4Lessons } from "@/data/courses/javascript/unit-4-async-capstone";
import { reactUnit1Lessons } from "@/data/courses/react/unit-1-foundations";
import { reactUnit2Lessons } from "@/data/courses/react/unit-2-hooks";
import { reactUnit3Lessons } from "@/data/courses/react/unit-3-architecture-capstone";
import { pythonUnit1Lessons } from "@/data/courses/python/unit-1-foundations";
import { pythonUnit2Lessons } from "@/data/courses/python/unit-2-oop-stdlib";
import { pythonUnit3Lessons } from "@/data/courses/python/unit-3-advanced-capstone";
import { angularUnit1Lessons } from "@/data/courses/angular/unit-1-foundations";
import { angularUnit2Lessons } from "@/data/courses/angular/unit-2-di-forms-http";
import { angularUnit3Lessons } from "@/data/courses/angular/unit-3-architecture-capstone";
import { javaUnit1Lessons } from "@/data/courses/java/unit-1-foundations";
import { javaUnit2Lessons } from "@/data/courses/java/unit-2-core-apis";
import { javaUnit3Lessons } from "@/data/courses/java/unit-3-advanced-capstone";
import { tsUnit1Lessons } from "@/data/courses/typescript/unit-1-foundations";
import { tsUnit2Lessons } from "@/data/courses/typescript/unit-2-type-system";
import { tsUnit3Lessons } from "@/data/courses/typescript/unit-3-architecture-capstone";
import { vueUnit1Lessons } from "@/data/courses/vue/unit-1-foundations";
import { vueUnit2Lessons } from "@/data/courses/vue/unit-2-routing-state";
import { vueUnit3Lessons } from "@/data/courses/vue/unit-3-production-capstone";
import { nextjsUnit1Lessons } from "@/data/courses/nextjs/unit-1-app-router";
import { nextjsUnit2Lessons } from "@/data/courses/nextjs/unit-2-fullstack-patterns";
import { nextjsUnit3Lessons } from "@/data/courses/nextjs/unit-3-production-capstone";
import { nodejsUnit1Lessons } from "@/data/courses/nodejs/unit-1-runtime-core";
import { nodejsUnit2Lessons } from "@/data/courses/nodejs/unit-2-apis-data-security";
import { nodejsUnit3Lessons } from "@/data/courses/nodejs/unit-3-production-capstone";
import { djangoUnit1Lessons } from "@/data/courses/django/unit-1-mvt-foundations";
import { djangoUnit2Lessons } from "@/data/courses/django/unit-2-auth-security";
import { djangoUnit3Lessons } from "@/data/courses/django/unit-3-api-production-capstone";
import { restOpenapiUnit1Lessons } from "@/data/courses/rest-openapi/unit-1-rest-foundations";
import { restOpenapiUnit2Lessons } from "@/data/courses/rest-openapi/unit-2-openapi-contract";
import { restOpenapiUnit3Lessons } from "@/data/courses/rest-openapi/unit-3-production-capstone";
import { flutterUnit1Lessons } from "@/data/courses/flutter/unit-1-foundations";
import { flutterUnit2Lessons } from "@/data/courses/flutter/unit-2-state-data";
import { flutterUnit3Lessons } from "@/data/courses/flutter/unit-3-production-capstone";
import { reactNativeUnit1Lessons } from "@/data/courses/react-native/unit-1-foundations";
import { reactNativeUnit2Lessons } from "@/data/courses/react-native/unit-2-state-data";
import { reactNativeUnit3Lessons } from "@/data/courses/react-native/unit-3-production-capstone";
import { gitGithubUnit1Lessons } from "@/data/courses/git-github/unit-1-foundations";
import { gitGithubUnit2Lessons } from "@/data/courses/git-github/unit-2-collaboration";
import { gitGithubUnit3Lessons } from "@/data/courses/git-github/unit-3-professional";
import { cppUnit1Lessons } from "@/data/courses/cpp/unit-1-foundations";
import { cppUnit2Lessons } from "@/data/courses/cpp/unit-2-ownership-stl";
import { cppUnit3Lessons } from "@/data/courses/cpp/unit-3-production-capstone";
import { csharpUnit1Lessons } from "@/data/courses/csharp/unit-1-foundations";
import { csharpUnit2Lessons } from "@/data/courses/csharp/unit-2-oop-linq-async";
import { csharpUnit3Lessons } from "@/data/courses/csharp/unit-3-production-capstone";
import { goUnit1Lessons } from "@/data/courses/go/unit-1-foundations";
import { goUnit2Lessons } from "@/data/courses/go/unit-2-interfaces-concurrency";
import { goUnit3Lessons } from "@/data/courses/go/unit-3-production-capstone";
import { rustUnit1Lessons } from "@/data/courses/rust/unit-1-foundations";
import { rustUnit2Lessons } from "@/data/courses/rust/unit-2-modeling-errors";
import { rustUnit3Lessons } from "@/data/courses/rust/unit-3-production-capstone";
import { tauriUnit1Lessons } from "@/data/courses/tauri/unit-1-foundations";
import { tauriUnit2Lessons } from "@/data/courses/tauri/unit-2-core-power";
import { tauriUnit3Lessons } from "@/data/courses/tauri/unit-3-production-capstone";
import { phpUnit1Lessons } from "@/data/courses/php/unit-1-foundations";
import { phpUnit2Lessons } from "@/data/courses/php/unit-2-web-data-security";
import { phpUnit3Lessons } from "@/data/courses/php/unit-3-production-capstone";
import { laravelUnit1Lessons } from "@/data/courses/laravel/unit-1-foundations";
import { laravelUnit2Lessons } from "@/data/courses/laravel/unit-2-auth-api-async";
import { laravelUnit3Lessons } from "@/data/courses/laravel/unit-3-production-capstone";
import { networkingUnit1Lessons } from "@/data/courses/networking-fundamentals/unit-1-foundations";
import { networkingUnit2Lessons } from "@/data/courses/networking-fundamentals/unit-2-protocols-services";
import { networkingUnit3Lessons } from "@/data/courses/networking-fundamentals/unit-3-operations-capstone";
import { linuxUnit1Lessons } from "@/data/courses/linux/unit-1-foundations";
import { linuxUnit2Lessons } from "@/data/courses/linux/unit-2-administration-scripting";
import { linuxUnit3Lessons } from "@/data/courses/linux/unit-3-operations-capstone";
import { cybersecurityUnit1Lessons } from "@/data/courses/cybersecurity-foundations/unit-1-foundations";
import { cybersecurityUnit2Lessons } from "@/data/courses/cybersecurity-foundations/unit-2-defensive-controls";
import { cybersecurityUnit3Lessons } from "@/data/courses/cybersecurity-foundations/unit-3-operations-career";
import { ccnaUnit1Lessons } from "@/data/courses/ccna/unit-1-network-fundamentals";
import { ccnaUnit2Lessons } from "@/data/courses/ccna/unit-2-network-access";
import { ccnaUnit3Lessons } from "@/data/courses/ccna/unit-3-ip-connectivity";
import { ccnaUnit4Lessons } from "@/data/courses/ccna/unit-4-ip-services";
import { ccnaUnit5Lessons } from "@/data/courses/ccna/unit-5-security-fundamentals";
import { ccnaUnit6Lessons } from "@/data/courses/ccna/unit-6-automation-capstone";
import { sqlUnit1Lessons } from "@/data/courses/sql/unit-1-querying-foundations";
import { sqlUnit2Lessons } from "@/data/courses/sql/unit-2-advanced-querying";
import { sqlUnit3Lessons } from "@/data/courses/sql/unit-3-design-operations";
import { webSecurityUnit1Lessons } from "@/data/courses/web-security/unit-1-foundations-injection";
import { webSecurityUnit2Lessons } from "@/data/courses/web-security/unit-2-identity-browser-server";
import { webSecurityUnit3Lessons } from "@/data/courses/web-security/unit-3-secure-sdlc-capstone";
import { ethicalUnit1Lessons } from "@/data/courses/ethical-security-labs/unit-1-ethics-lab-foundations";
import { ethicalUnit2Lessons } from "@/data/courses/ethical-security-labs/unit-2-hands-on-lab-skills";
import { ethicalUnit3Lessons } from "@/data/courses/ethical-security-labs/unit-3-hardening-reporting-capstone";
import { ethicalUnit4Lessons } from "@/data/courses/ethical-security-labs/unit-4-kali-social-engineering";
import { csFoundationsUnit1Lessons } from "@/data/courses/computer-science-foundations/unit-1-data-logic";
import { csFoundationsUnit2Lessons } from "@/data/courses/computer-science-foundations/unit-2-machine-software";
import { csFoundationsUnit3Lessons } from "@/data/courses/computer-science-foundations/unit-3-theory-society-capstone";
import { socUnit1Lessons } from "@/data/courses/soc-incident-response/unit-1-operations-detection";
import { socUnit2Lessons } from "@/data/courses/soc-incident-response/unit-2-investigation-response";
import { socUnit3Lessons } from "@/data/courses/soc-incident-response/unit-3-recovery-capstone";
import { cloudSecurityUnit1Lessons } from "@/data/courses/cloud-security/unit-1-foundations-identity";
import { cloudSecurityUnit2Lessons } from "@/data/courses/cloud-security/unit-2-platform-devsecops";
import { cloudSecurityUnit3Lessons } from "@/data/courses/cloud-security/unit-3-operations-governance";
import { ccnpUnit1Lessons } from "@/data/courses/ccnp/unit-1-enterprise-switching";
import { ccnpUnit2Lessons } from "@/data/courses/ccnp/unit-2-advanced-routing";
import { ccnpUnit3Lessons } from "@/data/courses/ccnp/unit-3-wan-security-qos";
import { ccnpUnit4Lessons } from "@/data/courses/ccnp/unit-4-automation-operations-capstone";
import { databaseUnit1Lessons } from "@/data/courses/database-fundamentals/unit-1-modeling-relational-theory";
import { databaseUnit2Lessons } from "@/data/courses/database-fundamentals/unit-2-storage-query-transactions";
import { databaseUnit3Lessons } from "@/data/courses/database-fundamentals/unit-3-distributed-nosql-operations-capstone";
import { postgresqlUnit1Lessons } from "@/data/courses/postgresql/unit-1-foundations-modeling";
import { postgresqlUnit2Lessons } from "@/data/courses/postgresql/unit-2-performance-concurrency";
import { postgresqlUnit3Lessons } from "@/data/courses/postgresql/unit-3-operations-production";
import { mongodbUnit1Lessons } from "@/data/courses/mongodb/unit-1-foundations-modeling";
import { mongodbUnit2Lessons } from "@/data/courses/mongodb/unit-2-aggregation-indexes-apps";
import { mongodbUnit3Lessons } from "@/data/courses/mongodb/unit-3-operations-scale-capstone";

/** Minimum percentage required to pass any module exam or final course exam. */
export const PASS_SCORE_THRESHOLD = 60;

export type CourseModule = {
  id: string;
  order: number;
  titleAr: string;
  titleEn: string;
  descriptionAr: string;
  descriptionEn: string;
  lessonSlugs: string[];
};

export type CourseLessonSummary = {
  slug: string;
  titleAr: string;
  titleEn: string;
  duration: string;
  quiz: LessonQuizQuestion[];
};

const MODULES_BY_COURSE: Record<string, CourseModule[]> = {
  html: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات HTML وبنية المستند",
      titleEn: "HTML Fundamentals & Document Structure",
      descriptionAr:
        "بنية الصفحة، البيانات الوصفية، العناوين، الروابط، والقوائم.",
      descriptionEn: "Syntax, metadata, headings, links, and lists.",
      lessonSlugs: htmlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الوسائط والجداول والدلالة",
      titleEn: "Media, Tables & Semantic HTML",
      descriptionAr:
        "الصور المتجاوبة، الصوت والفيديو، الجداول المتاحة، والوسوم الدلالية.",
      descriptionEn:
        "Responsive images, audio/video, accessible tables, and semantics.",
      lessonSlugs: htmlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "النماذج المتقدمة والتفاعل والمشاريع",
      titleEn: "Advanced Forms, Interaction & Projects",
      descriptionAr: "التحقق من النماذج، الحوارات، وإتاحة عناصر التحكم.",
      descriptionEn:
        "Form validation, dialogs, and accessible interactive controls.",
      lessonSlugs: htmlUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "الإتقان والمشروع الختامي",
      titleEn: "Mastery, Security & Capstone",
      descriptionAr: "تحسين الأداء وSEO والأمن والمشروع الختامي الكامل.",
      descriptionEn:
        "Performance, SEO, security hygiene, and the final capstone.",
      lessonSlugs: htmlUnit4Lessons.map((l) => l.slug),
    },
  ],
  css: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات CSS والمحددات والصندوق",
      titleEn: "CSS Fundamentals, Selectors & Box Model",
      descriptionAr: "تركيب CSS، المحددات، الألوان، والخطوط، ونموذج الصندوق.",
      descriptionEn: "Syntax, selectors, colors, typography, and box model.",
      lessonSlugs: cssUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التتالي والأحجام والخلفيات والجداول",
      titleEn: "Cascade, Sizing, Backgrounds & Tables",
      descriptionAr: "الأسبقية، الوحدات الحديثة، Flexbox، وCSS Grid.",
      descriptionEn: "Specificity, modern units, Flexbox, and CSS Grid.",
      lessonSlugs: cssUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الطبقات والاتجاهات والطباعة والسمات",
      titleEn: "Layers, Writing Modes, Typography & Themes",
      descriptionAr:
        "`@layer`، الخصائص المنطقية (RTL/LTR)، الدوال، والمتغيرات.",
      descriptionEn:
        "`@layer`, logical properties (RTL/LTR), functions, and custom properties.",
      lessonSlugs: cssUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "الحاويات والحركة والأداء والمشروع الختامي",
      titleEn: "Containers, Motion, Performance & Capstone",
      descriptionAr:
        "`@container`، الحركة، التحويلات، إتاحة WCAG، والمشروع الختامي.",
      descriptionEn:
        "`@container`, animations, transforms, WCAG a11y, and capstone.",
      lessonSlugs: cssUnit4Lessons.map((l) => l.slug),
    },
  ],
  javascript: [
    {
      id: "module-1",
      order: 1,
      titleAr: "نموذج التنفيذ والأنواع والدوال والإغلاقات",
      titleEn: "Execution Model, Types, Functions & Closures",
      descriptionAr:
        "الأنواع، التحويل الضمني، العوامل، النطاق، `this`، والأصناف.",
      descriptionEn:
        "Types, coercion, operators, scope, closures, `this`, and classes.",
      lessonSlugs: jsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "هياكل البيانات والمولّدات ومعالجة الأخطاء",
      titleEn: "Data Structures, Generators & Error Handling",
      descriptionAr:
        "المصفوفات، الدوال الوظيفية، الكائنات، `Map`/`Set`، والأخطاء.",
      descriptionEn:
        "Arrays, functional pipelines, objects, `Map`/`Set`, and errors.",
      lessonSlugs: jsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "المتصفح وDOM و`fetch` وأمن الواجهة",
      titleEn: "Browser, DOM, `fetch` & Frontend Security",
      descriptionAr: "شجرة DOM، تفويض الأحداث، النماذج، التخزين، وحماية XSS.",
      descriptionEn:
        "DOM traversal, event delegation, forms, storage, and XSS defense.",
      lessonSlugs: jsUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "التزامن ووحدات ES والأداء والمشروع الختامي",
      titleEn: "Async, ES Modules, Performance & Capstone",
      descriptionAr:
        "حلقة الأحداث، الوعود، `async/await`، الاختبار، والمشروع الختامي.",
      descriptionEn:
        "Event loop, Promises, `async/await`, testing, and capstone.",
      lessonSlugs: jsUnit4Lessons.map((l) => l.slug),
    },
  ],
  react: [
    {
      id: "module-1",
      order: 1,
      titleAr: "النموذج الذهني وJSX والحالة والنماذج",
      titleEn: "Mental Model, JSX, State & Forms",
      descriptionAr: "Fiber، المكوّنات وProps، المفاتيح، الأحداث، و`useState`.",
      descriptionEn: "Fiber, components & props, keys, events, and `useState`.",
      lessonSlugs: reactUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الغوص العميق في Hooks وReact 19 Actions",
      titleEn: "Hooks Deep Dive & React 19 Actions",
      descriptionAr:
        "`useEffect`، `useRef`، `useReducer`/`Context`، وخطافات Actions.",
      descriptionEn:
        "`useEffect`, `useRef`, `useReducer`/`Context`, and Action hooks.",
      lessonSlugs: reactUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "المعمارية ومكوّنات الخادم والأداء والمشروع الختامي",
      titleEn: "Architecture, Server Components, Performance & Capstone",
      descriptionAr:
        "RSC، `Suspense`، التوجيه، الاختبار، الأمان، والمشروع الختامي.",
      descriptionEn:
        "RSC, `Suspense`, routing, testing, security, and capstone.",
      lessonSlugs: reactUnit3Lessons.map((l) => l.slug),
    },
  ],
  python: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات والتحكم بالتدفّق والدوال وهياكل البيانات",
      titleEn: "Foundations, Control Flow, Functions & Data Structures",
      descriptionAr:
        "الأنواع، العوامل، `match/case`، الدوال، والقوائم والقواميس والمجموعات.",
      descriptionEn:
        "Types, operators, `match/case`, functions, lists, tuples, dicts, and sets.",
      lessonSlugs: pythonUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "البرمجة الكائنية والوحدات والملفات والمولّدات",
      titleEn: "OOP, Modules, Files, Exceptions & Generators",
      descriptionAr:
        "الأصناف و`dataclass` والوراثة والملفات (`pathlib`) والاستثناءات والمولّدات والمزخرفات.",
      descriptionEn:
        "Classes, `dataclass`, inheritance, `pathlib`, exceptions, generators, and decorators.",
      lessonSlugs: pythonUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأنواع والاختبار والتزامن والأمن والمشروع الختامي",
      titleEn: "Typing, Testing, Asyncio, Security & Capstone",
      descriptionAr:
        "`typing`، `pytest`، `asyncio`، `sqlite3` والأمن، الأداء، ومعمارية APIs والمشروع الختامي.",
      descriptionEn:
        "Modern typing, `pytest`, `asyncio`, `sqlite3`/security, profiling, APIs, and capstone.",
      lessonSlugs: pythonUnit3Lessons.map((l) => l.slug),
    },
  ],
  angular: [
    {
      id: "module-1",
      order: 1,
      titleAr: "TypeScript والمكوّنات المستقلة وSignals",
      titleEn: "TypeScript, Standalone Components & Signals",
      descriptionAr:
        "المكوّنات المستقلة، `@if`/`@for`، Signals، `input()`/`output()`، والأنابيب والتوجيهات.",
      descriptionEn:
        "Standalone components, `@if`/`@for`, Signals, `input()`/`output()`, pipes, and directives.",
      lessonSlugs: angularUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الخدمات والنماذج التفاعلية والتوجيه و`HttpClient`",
      titleEn: "Services, DI, Forms, Routing, RxJS & HTTP",
      descriptionAr:
        "`inject()`، Reactive Forms، التوجيه وGuards، RxJS + Signals، و`HttpClient`.",
      descriptionEn:
        "`inject()`, Reactive Forms, routing & guards, RxJS interop, and `HttpClient`.",
      lessonSlugs: angularUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء وSSR والاختبار والأمان والمشروع الختامي",
      titleEn: "Performance, SSR, Testing, Security & Capstone",
      descriptionAr:
        "`@defer`، SSR، الاختبار، الإتاحة، الأمن، معمارية الحالة، والمشروع الختامي.",
      descriptionEn:
        "`@defer`, SSR, testing, a11y, security, state architecture, and capstone.",
      lessonSlugs: angularUnit3Lessons.map((l) => l.slug),
    },
  ],
  java: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات وJVM والبرمجة الكائنية الحديثة",
      titleEn: "JVM Foundations, Control Flow & Modern OOP",
      descriptionAr:
        "بنية JVM، الأنواع، `switch` ومطابقة الأنماط، النصوص، التغليف، الأنواع المختومة، السجلات، والاستثناءات.",
      descriptionEn:
        "JVM internals, types, pattern `switch`, strings, encapsulation, sealed types, records, and exceptions.",
      lessonSlugs: javaUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "المجموعات وGenerics وStreams والواجهات الأساسية",
      titleEn: "Collections, Generics, Streams & Core APIs",
      descriptionAr:
        "إطار عمل المجموعات، `Generics` وPECS، `Lambdas`، `Streams`، `Optional`، `NIO.2` وأمن الملفات، و`java.time`.",
      descriptionEn:
        "Collections, Generics & PECS, lambdas, Streams, `Optional`, NIO.2 file security, and `java.time`.",
      lessonSlugs: javaUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التزامن والخيوط الافتراضية وJVM والأمن والمشروع الختامي",
      titleEn: "Concurrency, Virtual Threads, JVM, Security & Capstone",
      descriptionAr:
        "الأقفال و`CompletableFuture`، الخيوط الافتراضية، GC، `HttpClient`، `JDBC` الآمن، `JUnit 5`، والمشروع الختامي.",
      descriptionEn:
        "Locks, `CompletableFuture`, virtual threads, GC, `HttpClient`, secure JDBC, JUnit 5, and capstone.",
      lessonSlugs: javaUnit3Lessons.map((l) => l.slug),
    },
  ],
  typescript: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات ونظام الأنواع وGenerics",
      titleEn: "Foundations, Narrowing & Generics",
      descriptionAr:
        "`tsconfig.json`، الأنواع الأساسية، `unknown`، تضييق النوع، الواجهات، الأصناف و`#private`، و`Generics`.",
      descriptionEn:
        "`tsconfig.json`, primitives, `unknown`, narrowing, interfaces, `#private` classes, and generics.",
      lessonSlugs: tsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الأنواع المتقدمة والتحقق وقت التشغيل",
      titleEn: "Advanced Types & Runtime Validation",
      descriptionAr:
        "`Utility Types`، `Mapped Types`، الأنواع الشرطية و`infer`، القوالب النصية، `.d.ts`، `as const`، وأمن الأنواع.",
      descriptionEn:
        "Utility, mapped, conditional (`infer`), template literal types, `.d.ts`, `as const`, and runtime validation.",
      lessonSlugs: tsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التطبيقات وعقود OpenAPI والاختبار والمشروع الختامي",
      titleEn: "Apps, OpenAPI Contracts, Testing & Capstone",
      descriptionAr:
        "React وNext.js، Node.js، توليد أنواع OpenAPI، معالجة الأخطاء غير المتزامنة، Vitest، Project References، والمشروع الختامي.",
      descriptionEn:
        "React/Next.js, Node.js, OpenAPI type generation, async errors, Vitest, Project References, and capstone.",
      lessonSlugs: tsUnit3Lessons.map((l) => l.slug),
    },
  ],
  vue: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات والتفاعلية والمكوّنات وComposables",
      titleEn: "Foundations, Reactivity, Components & Composables",
      descriptionAr:
        "`SFC` و`<script setup>`، `ref`/`reactive`، التوجيهات و`v-model`، `computed`/`watch`، `Slots`، دورة الحياة، و`Composables`.",
      descriptionEn:
        "`SFC` & `<script setup>`, `ref`/`reactive`, directives & `v-model`, `computed`/`watch`, slots, lifecycle, and composables.",
      lessonSlugs: vueUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التوجيه وPinia والنماذج وHTTP والإتاحة",
      titleEn: "Vue Router, Pinia, Forms, HTTP & Accessibility",
      descriptionAr:
        "`Vue Router 4` وحراس التنقل، `Pinia`، النماذج الميسّرة، `fetch` و`<Suspense>`، `Teleport`، والتدويل `i18n` و`RTL`.",
      descriptionEn:
        "`Vue Router 4` guards, `Pinia`, accessible forms, `fetch` & `<Suspense>`, `Teleport`, and `i18n` + `RTL`.",
      lessonSlugs: vueUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء وSSR وVitest والأمان والمشروع الختامي",
      titleEn: "Performance, SSR, Vitest, Security & Capstone",
      descriptionAr:
        "`v-memo` و`shallowRef`، التصيير الخادمي `SSR`، الاختبار بـ`Vitest`، أمن `XSS`/`CSP`/`CSRF`، معمارية المزايا، والمشروع الختامي.",
      descriptionEn:
        "`v-memo` & `shallowRef`, `SSR`/hydration, `Vitest`, `XSS`/`CSP`/`CSRF` security, architecture, and capstone.",
      lessonSlugs: vueUnit3Lessons.map((l) => l.slug),
    },
  ],
  nextjs: [
    {
      id: "module-1",
      order: 1,
      titleAr: "معمارية App Router ومكوّنات الخادم وRoute Handlers",
      titleEn: "App Router, Server Components & Route Handlers",
      descriptionAr:
        "بنية `app/`، مكوّنات الخادم والعميل، التوجيه الديناميكي، `loading`/`error`، التخزين المؤقت، `Metadata`، و`route.ts`.",
      descriptionEn:
        "`app/` conventions, RSC vs Client Components, dynamic routes, streaming/error boundaries, caching, Metadata, and Route Handlers.",
      lessonSlugs: nextjsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "Server Actions والمصادقة وDAL والتدويل واستراتيجيات التصيير",
      titleEn: "Server Actions, Auth DAL, i18n & Rendering Strategies",
      descriptionAr:
        "`Server Actions`، `Middleware`/`Proxy`، الجلسات و`DAL`، التدويل و`RTL`، المسارات المتوازية، `SSG`/`ISR`، وقواعد البيانات.",
      descriptionEn:
        "Server Actions, Proxy/Middleware, HttpOnly sessions & DAL, i18n/RTL, parallel routes, SSG/ISR, and DB transactions.",
      lessonSlugs: nextjsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأداء والأمن والاختبار والمراقبة والنشر والمشروع الختامي",
      titleEn: "Performance, Security, Testing, Deployment & Capstone",
      descriptionAr:
        "`Core Web Vitals`، أمن `CSP`/`CSRF`/`SSRF`، `Vitest` و`Playwright`، `Instrumentation`، `Monorepo`، Docker/Pages، والمشروع الختامي.",
      descriptionEn:
        "Core Web Vitals, CSP/CSRF/SSRF hardening, Vitest/Playwright, instrumentation, pnpm monorepo, Docker/Pages, and capstone.",
      lessonSlugs: nextjsUnit3Lessons.map((l) => l.slug),
    },
  ],
  nodejs: [
    {
      id: "module-1",
      order: 1,
      titleAr: "المعمارية وحلقة الأحداث والملفات والتدفقات وخوادم HTTP",
      titleEn: "Architecture, Event Loop, Files, Streams & HTTP Servers",
      descriptionAr:
        "معمارية `Node.js` و`libuv`، وحدات `ESM`/`CommonJS`، `fs/promises` و`Buffer`، `Streams` و`pipeline`، `EventEmitter`، خادم `node:http`، والإعدادات والعمليات الفرعية الآمنة.",
      descriptionEn:
        "Node.js/libuv architecture, ESM vs CommonJS, fs/promises and Buffer, Streams and pipeline, EventEmitter, node:http servers, and safe configuration/child processes.",
      lessonSlugs: nodejsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "واجهات REST وقواعد البيانات والمصادقة والتشفير وRedis والتحصين",
      titleEn: "REST APIs, Databases, Auth, Crypto, Redis & Hardening",
      descriptionAr:
        "تصميم `REST` والتحقق من المدخلات، `PostgreSQL` والمعاملات، الجلسات و`CSRF`، `node:crypto`، التخزين المؤقت وتحديد المعدل بـ`Redis`، المهام الخلفية، وتحصين الخوادم.",
      descriptionEn:
        "REST design and validation, PostgreSQL pools/transactions, sessions and CSRF, node:crypto, Redis caching/rate limiting, background jobs, and backend hardening.",
      lessonSlugs: nodejsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الاختبار والمراقبة والأداء والتوسّع والنشر والمشروع الختامي",
      titleEn:
        "Testing, Observability, Performance, Scaling, Deployment & Capstone",
      descriptionAr:
        "`node:test` واختبار التكامل و`CI`، السجلات المنظّمة والمقاييس والتتبع، التنميط وتسربات الذاكرة، `Worker Threads` و`Cluster`، النشر الإنتاجي والإيقاف الرشيق، والمشروع الختامي.",
      descriptionEn:
        "node:test, integration testing and CI, structured logging/metrics/tracing, profiling and memory leaks, Worker Threads and cluster scaling, production deployment with graceful shutdown, and the capstone.",
      lessonSlugs: nodejsUnit3Lessons.map((l) => l.slug),
    },
  ],
  django: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "معمارية MVT والإعدادات والروابط والقوالب والنماذج والنماذج التفاعلية",
      titleEn: "MVT Architecture, Settings, URLs, Templates, Models & Forms",
      descriptionAr:
        "معمارية `MVT` وإنشاء المشروع، الإعدادات والبيئات وبنية التطبيقات، توجيه الروابط والعروض، القوالب والملفات الثابتة، النماذج والهجرات، استعلامات `ORM` والإدارة، والنماذج والتحقق.",
      descriptionEn:
        "MVT architecture and project setup, settings/environments/apps, URL routing and views, templates and static files, models and migrations, ORM queries and admin, and forms with validation.",
      lessonSlugs: djangoUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "المصادقة والجلسات والصلاحيات وORM المتقدم وتحصين الأمان",
      titleEn: "Authentication, Sessions, Permissions, Advanced ORM & Security",
      descriptionAr:
        "المستخدمون وتجزئة كلمات المرور، الجلسات وتدفقات الدخول والتسجيل، الصلاحيات والمجموعات، العروض الأصنافية والخلائط، `ORM` المتقدم وأداء الاستعلامات، الوسائط والإشارات والتخزين المؤقت، والتحصين الأمني.",
      descriptionEn:
        "Users and password hashing, sessions and login/registration flows, permissions and groups, class-based views and mixins, advanced ORM and query performance, middleware/signals/caching, and security hardening.",
      lessonSlugs: djangoUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "واجهات Django Ninja والاختبار والنشر الإنتاجي والمشروع الختامي",
      titleEn: "Django Ninja APIs, Testing, Production Deployment & Capstone",
      descriptionAr:
        "أساسيات Django Ninja والمصادقة و`CSRF` و`OpenAPI`، اختبار Django والتغطية، المهام الخلفية والبريد، النشر الإنتاجي بـ`Gunicorn` و`HTTPS`، المراقبة وتصليب الواجهة، والمشروع الختامي.",
      descriptionEn:
        "Django Ninja foundations, API auth/CSRF/OpenAPI, Django testing and coverage, background tasks and email, production deployment with Gunicorn and HTTPS, observability and API hardening, and the capstone.",
      lessonSlugs: djangoUnit3Lessons.map((l) => l.slug),
    },
  ],
  "rest-openapi": [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات REST ودلالات HTTP وتصميم الموارد والأخطاء",
      titleEn: "REST Foundations, HTTP Semantics, Resources & Errors",
      descriptionAr:
        "دلالات HTTP وأسلوب REST، نمذجة الموارد وتصميم الروابط، المناهج ورموز الحالة، الترويسات والتفاوض على المحتوى، تصميم الطلب والاستجابة، نموذج الأخطاء RFC 9457، والإصدارات والترقيم والترشيح.",
      descriptionEn:
        "HTTP semantics and the REST style, resource modeling and URI design, methods and status codes, headers and content negotiation, request/response design, the RFC 9457 error model, and versioning, pagination, and filtering.",
      lessonSlugs: restOpenapiUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "حرفة عقد OpenAPI 3.1 والمخططات والأمان والتحقق",
      titleEn: "OpenAPI 3.1 Contract Craft, Schemas, Security & Validation",
      descriptionAr:
        "تشريح مستند OpenAPI 3.1، المخططات والمكونات وإعادة الاستخدام، المعاملات وأجسام الطلب، الاستجابات وأنواع الوسائط، مخططات الأمان، الأمثلة والتحقق والفحص، وتوليد الشيفرة واختبار العقد والمحاكاة.",
      descriptionEn:
        "OpenAPI 3.1 document anatomy, schemas, components and reuse, parameters and request bodies, responses and media types, security schemes, examples, validation and linting, and code generation, contract testing, and mocking.",
      lessonSlugs: restOpenapiUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "واجهات إنتاجية: مصادقة وحدود وتخزين وأمان ومشروع ختامي",
      titleEn: "Production APIs: Auth, Limits, Caching, Security & Capstone",
      descriptionAr:
        "أنماط المصادقة OAuth2 وJWT ومفاتيح API، تحديد المعدل والحصص، التخزين المؤقت وETag، عدم التكرار وWebhooks، المراقبة ودورة الحياة والإهمال، تحصين OWASP، والمشروع الختامي.",
      descriptionEn:
        "OAuth2, JWT, and API-key authentication patterns, rate limiting and quotas, caching and ETag, idempotency and webhooks, observability, lifecycle and deprecation, OWASP hardening, and the capstone.",
      lessonSlugs: restOpenapiUnit3Lessons.map((l) => l.slug),
    },
  ],
  flutter: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات Dart وشجرة الودجت والتخطيط وMaterial والتنقل",
      titleEn: "Dart Essentials, Widget Tree, Layout, Material & Navigation",
      descriptionAr:
        "لغة Dart للمطورين، شجرة الودجت ودورة حياة الحالة، التخطيط والقيود، سمات Material 3، القوائم والنماذج والإدخال، التنقل والتوجيه، ومشروع الوحدة.",
      descriptionEn:
        "Dart for Flutter developers, the widget tree and state lifecycle, layout and constraints, Material 3 theming, lists, forms and input, navigation and routing, and the unit project.",
      lessonSlugs: flutterUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "إدارة الحالة والبيانات وFirebase والاختبارات",
      titleEn: "State Management, Data, Firebase & Testing",
      descriptionAr:
        "قرار إدارة الحالة بين Provider وRiverpod وBloc، البرمجة غير المتزامنة، HTTP وJSON والنماذج، التخزين المحلي، تكامل Firebase، الاختبارات، ومشروع الوحدة.",
      descriptionEn:
        "The state-management decision across Provider, Riverpod, and Bloc, async programming, HTTP, JSON and models, local persistence, Firebase integration, testing, and the unit project.",
      lessonSlugs: flutterUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حركة وأداء ونشر وإتاحة ومشروع ختامي",
      titleEn:
        "Production: Animation, Performance, Release, Accessibility & Capstone",
      descriptionAr:
        "الرسوم المتحركة والرسم المخصص، القنوات الأصلية والأذونات، الأداء والتنميط، النكهات والبيئات، CI/CD والنشر على المتاجر، الإتاحة وi18n وRTL، والمشروع الختامي الإنتاجي.",
      descriptionEn:
        "Animations and custom painters, platform channels and permissions, performance and profiling, flavors and environments, CI/CD and store release, accessibility, i18n and RTL, and the production capstone.",
      lessonSlugs: flutterUnit3Lessons.map((l) => l.slug),
    },
  ],
  "react-native": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وExpo والمكونات والتخطيط والتنقل",
      titleEn:
        "Foundations: Mental Model, Expo, Components, Layout & Navigation",
      descriptionAr:
        "النموذج الذهني والمعمارية الجديدة، قرار Expo مقابل bare، المكونات الأساسية، StyleSheet وFlexbox، القوائم، النماذج ولوحة المفاتيح، التنقل، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and New Architecture, the Expo-versus-bare decision, core components, StyleSheet and Flexbox, lists, forms and keyboard, navigation, and the unit project.",
      lessonSlugs: reactNativeUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الحالة والبيانات والمصادقة والاختبارات والمزامنة",
      titleEn: "State, Data, Authentication, Testing & Sync",
      descriptionAr:
        "قرار إدارة الحالة، الشبكات وجلب البيانات، التخزين MMKV وSQLite، تدفقات المصادقة الآمنة، الوحدات الأصلية، الاختبارات، والمزامنة دون اتصال ومشروع الوحدة.",
      descriptionEn:
        "The state-management decision, networking and data fetching, MMKV and SQLite storage, secure authentication flows, native modules, testing, and offline sync with the unit project.",
      lessonSlugs: reactNativeUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حركة وأداء وEAS ونشر وإتاحة ومشروع ختامي",
      titleEn:
        "Production: Animation, Performance, EAS, Release, Accessibility & Capstone",
      descriptionAr:
        "الرسوم المتحركة والإيماءات، الأذونات والكاميرا والموقع، الأداء وHermes، بناء EAS والتحديثات الهوائية، النشر على المتاجر، الإتاحة وi18n وRTL، والمشروع الختامي الإنتاجي.",
      descriptionEn:
        "Animations and gestures, permissions, camera and location, performance and Hermes, EAS builds and over-the-air updates, store release, accessibility, i18n and RTL, and the production capstone.",
      lessonSlugs: reactNativeUnit3Lessons.map((l) => l.slug),
    },
  ],
  "git-github": [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والتجهيز والتفرع والتراجع الآمن",
      titleEn: "Foundations: Mental Model, Staging, Branching & Safe Undoing",
      descriptionAr:
        "النموذج الذهني والكائنات، الإعداد وأول مستودع، منطقة التجهيز والكوميتات، فحص التاريخ، التفرع والدمج، التراجع الآمن، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and objects, setup and first repository, staging and commits, history inspection, branching and merging, safe undoing, and the unit project.",
      lessonSlugs: gitGithubUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "التعاون: الريموتات وطلبات السحب والتعارضات وCI والإصدارات",
      titleEn:
        "Collaboration: Remotes, Pull Requests, Conflicts, CI & Releases",
      descriptionAr:
        "الريموتات وGitHub، طلبات السحب والمراجعات، حل التعارضات، إعادة الأساس، GitHub Actions، القضايا والمشاريع والإصدارات، ومشروع الوحدة.",
      descriptionEn:
        "Remotes and GitHub, pull requests and reviews, conflict resolution, rebasing, GitHub Actions, issues, projects and releases, and the unit project.",
      lessonSlugs: gitGithubUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الاحتراف: الاسترداد والأمن وسير العمل والمشروع الختامي",
      titleEn: "Professional: Recovery, Security, Workflows & Capstone",
      descriptionAr:
        "استرداد reflog، المستودعات الكبيرة، الأمن والأسرار والتوقيع، سير العمل، المساهمة مفتوحة المصدر، الأتمتة والخطافات، والمشروع الختامي.",
      descriptionEn:
        "Reflog recovery, large repositories, security, secrets and signing, workflows, open-source contribution, automation and hooks, and the capstone.",
      lessonSlugs: gitGithubUnit3Lessons.map((l) => l.slug),
    },
  ],
  cpp: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع وRAII",
      titleEn: "Foundations: Mental Model, Toolchain, Types & RAII",
      descriptionAr:
        "النموذج الذهني وخط التجميع، سلسلة الأدوات وCMake، الأنواع وconst، التحكم والدوال، النصوص والحاويات، الأصناف وRAII، ومشروع الوحدة.",
      descriptionEn:
        "The mental model and compilation pipeline, toolchain and CMake, types and const, control flow and functions, strings and containers, classes and RAII, and the unit project.",
      lessonSlugs: cppUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الملكية وSTL: المؤشرات الذكية والنقل والقوالب والأخطاء",
      titleEn: "Ownership & STL: Smart Pointers, Move, Templates & Errors",
      descriptionAr:
        "الملكية والمؤشرات الذكية، دلالات النقل، حاويات STL، الخوارزميات ولامبدا، القوالب والمفاهيم، معالجة الأخطاء، ومشروع الوحدة.",
      descriptionEn:
        "Ownership and smart pointers, move semantics, STL containers, algorithms and lambdas, templates and concepts, error handling, and the unit project.",
      lessonSlugs: cppUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الأنظمة والإنتاج: أداء وتزامن واختبار وبناء ومشروع ختامي",
      titleEn:
        "Systems & Production: Performance, Concurrency, Testing, Builds & Capstone",
      descriptionAr:
        "الأداء والذاكرة المؤقتة، التزامن والخيوط، الملفات والتسلسل، الاختبار والمعقّمات، CMake والحزم، C++ الحديثة والأمان، والمشروع الختامي.",
      descriptionEn:
        "Performance and cache locality, concurrency and threads, files and serialization, testing and sanitizers, CMake and packages, modern C++ and safety, and the capstone.",
      lessonSlugs: cppUnit3Lessons.map((l) => l.slug),
    },
  ],
  csharp: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع والمجموعات",
      titleEn: "Foundations: Mental Model, Toolchain, Types & Collections",
      descriptionAr:
        "النموذج الذهني لـ.NET وCLR وJIT وجمع القمامة، سلسلة أدوات dotnet وNuGet، الأنواع القابلة للخلوّ والنصوص، التحكم ومطابقة الأنماط، الدوال والصفوف، المجموعات، ومشروع الوحدة.",
      descriptionEn:
        "The .NET mental model with CLR, JIT and garbage collection, the dotnet toolchain and NuGet, nullable types and strings, control flow and pattern matching, methods and tuples, collections, and the unit project.",
      lessonSlugs: csharpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الكائنات وLINQ وasync: سجلات وواجهات وعموميات وتزامن",
      titleEn: "OOP, LINQ & Async: Records, Interfaces, Generics & Concurrency",
      descriptionAr:
        "الأصناف والسجلات والهياكل، الوراثة والواجهات وتعدد الأشكال، العموميات والمفوضات والأحداث، LINQ العميق، الاستثناءات والتخلص، async/await، ومشروع الوحدة.",
      descriptionEn:
        "Classes, records and structs, inheritance, interfaces and polymorphism, generics, delegates and events, deep LINQ, exceptions and disposal, async/await, and the unit project.",
      lessonSlugs: csharpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "خدمات الإنتاج: ASP.NET Core وEF Core وأمان واختبار ونشر",
      titleEn:
        "Production Services: ASP.NET Core, EF Core, Security, Testing & Deployment",
      descriptionAr:
        "ASP.NET Core وحقن التبعيات، EF Core والبيانات، المصادقة والأمان، اختبار xUnit، الأداء والذاكرة، النشر بـDocker وCI، والمشروع الختامي بسلّم 100 نقطة.",
      descriptionEn:
        "ASP.NET Core and dependency injection, EF Core data access, authentication and security, xUnit testing, performance and memory, Docker and CI deployment, and the 100-point capstone.",
      lessonSlugs: csharpUnit3Lessons.map((l) => l.slug),
    },
  ],
  go: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والأدوات والأنواع والشرائح والخرائط",
      titleEn: "Foundations: Mental Model, Toolchain, Types, Slices & Maps",
      descriptionAr:
        "النموذج الذهني وبساطة متعمدة وثنائي واحد، سلسلة أدوات ووحدات، أنواع وقيم صفرية، تحكم ودوال وdefer وإغلاقات، شرائح وخرائط، ومشروع محلل سجلات.",
      descriptionEn:
        "The mental model with deliberate simplicity and a single binary, toolchain and modules, types and zero values, control flow, functions, defer and closures, slices and maps, and the log analyzer project.",
      lessonSlugs: goUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الواجهات والتزامن: تراكيب وأخطاء وعموميات وgoroutines وسياق",
      titleEn:
        "Interfaces & Concurrency: Structs, Errors, Generics, Goroutines & Context",
      descriptionAr:
        "تراكيب ومؤشرات وتضمين، واجهات ضمنية، أخطاء مغلفة، عموميات وقيود، goroutines وقنوات وselect، سياق إلغاء وتجميعات عمال، ومشروع فاحص متزامن.",
      descriptionEn:
        "Structs, pointers and embedding, implicit interfaces, wrapped errors, generics and constraints, goroutines, channels and select, cancellation context and worker pools, and the concurrent checker project.",
      lessonSlugs: goUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "خدمات الإنتاج: HTTP وبيانات واختبار وأداء وأمان ونشر",
      titleEn:
        "Production Services: HTTP, Data, Testing, Performance, Security & Deployment",
      descriptionAr:
        "خوادم HTTP حديثة ووسطاء ومهلات، JSON وقواعد ومعاملات، اختبار وضبابي، أداء وتنميط، مراقبة وأمان، نشر بحاويات وCI، والمشروع الختامي بسلّم 100 نقطة.",
      descriptionEn:
        "Modern HTTP servers with middleware and timeouts, JSON, databases and transactions, testing and fuzzing, performance and profiling, observability and security, container and CI deployment, and the 100-point capstone.",
      lessonSlugs: goUnit3Lessons.map((l) => l.slug),
    },
  ],
  rust: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وCargo والملكية والاستعارة",
      titleEn: "Foundations: Mental Model, Cargo, Ownership & Borrowing",
      descriptionAr:
        "النموذج الذهني وسلامة ذاكرة بلا جامع، سلسلة أدوات Cargo وإصدارات، أنواع وثبات، تحكم ودوال، ملكية ونقل ونسخ، استعارة وشرائح، ومشروع محلل نصوص.",
      descriptionEn:
        "The mental model and GC-free memory safety, Cargo toolchain and editions, types and immutability, control flow and functions, ownership, move and copy, borrowing and slices, and the text analyzer project.",
      lessonSlugs: rustUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "النمذجة والأخطاء: تعدادات ومجموعات وسمات وأعمار",
      titleEn: "Modeling & Errors: Enums, Collections, Traits & Lifetimes",
      descriptionAr:
        "بنى وتعدادات غنية ومطابقة شاملة، Option وResult وأخطاء مكتوبة، مجموعات ومكرِّرات وإغلاقات، سمات وعموميات وإرسال، أعمار، ومشروع محرك مهام.",
      descriptionEn:
        "Structs, rich enums and exhaustive matching, Option, Result and typed errors, collections, iterators and closures, traits, generics and dispatch, lifetimes, and the task engine project.",
      lessonSlugs: rustUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "أنظمة الإنتاج: مؤشرات ذكية وتزامن وasync وWASM",
      titleEn: "Production Systems: Smart Pointers, Concurrency, Async & WASM",
      descriptionAr:
        "مؤشرات ذكية وخلايا داخلية، خيوط وقنوات وSend وSync، async وTokio ومهلات، وحدات واختبار وتوثيق، unsafe بوعي وأداء مقاس، WebAssembly وأدوات سطر أوامر، والمشروع الختامي بسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Smart pointers and interior mutability, threads, channels, Send and Sync, async, Tokio and timeouts, modules, testing and documentation, conscious unsafe and measured performance, WebAssembly and CLI tools, and the 100-point capstone.",
      lessonSlugs: rustUnit3Lessons.map((l) => l.slug),
    },
  ],
  tauri: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني والإعداد والأوامر والحالة والنوافذ",
      titleEn: "Foundations: Mental Model, Setup, Commands, State & Windows",
      descriptionAr:
        "معمارية نواة Rust وWebView نظام مقابل Electron، إعداد المشروع وCLI، تكامل الواجهة وCSP، أوامر وinvoke مكتوبة، حالة مدارة آمنة، نوافذ وقوائم وصينية، ومشروع تطبيق ملاحظات محلي.",
      descriptionEn:
        "Rust-core and system-WebView architecture versus Electron, project setup and CLI, frontend integration and CSP, typed commands and invoke, safe managed state, windows, menus and tray, and the local notes app project.",
      lessonSlugs: tauriUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "قوة النواة: أحداث وإضافات وصلاحيات وتخزين",
      titleEn: "Core Power: Events, Plugins, Permissions & Storage",
      descriptionAr:
        "أحداث وقنوات، إضافات رسمية ملفات وحوارات وإشعارات، صلاحيات Capabilities وأمان أقل امتياز، عمق IPC، إضافات مخصصة وSidecar، تخزين دائم وSQLite، ومشروع مدير ملفات مدقق الصلاحيات.",
      descriptionEn:
        "Events and channels, official file/dialog/notification plugins, capabilities permissions and least-privilege security, IPC in depth, custom plugins and sidecars, durable storage and SQLite, and the permission-audited file manager project.",
      lessonSlugs: tauriUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: تغليف وتوقيع وتحديثات وجوال وختامي مشحون",
      titleEn:
        "Production: Bundling, Signing, Updates, Mobile & Shipped Capstone",
      descriptionAr:
        "مثبّتات Windows وmacOS وLinux، توقيع كود وتوثيق، تحديثات موقعة وCI بمصفوفة منصات، جوال iOS وAndroid، أداء وحجم مقاسان، اختبار هرمي، والمشروع الختامي منتج مشحون بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Windows, macOS and Linux installers, code signing and notarization, signed updates and platform-matrix CI, iOS and Android mobile, measured performance and size, pyramid testing, and the shipped-product capstone with a 100-point rubric and certificate.",
      lessonSlugs: tauriUnit3Lessons.map((l) => l.slug),
    },
  ],
  php: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: النموذج الذهني وComposer والأنواع والكائنات",
      titleEn: "Foundations: Mental Model, Composer, Types & OOP",
      descriptionAr:
        "نموذج لا شيء مشترك ودورة طلب، سلسلة أدوات Composer وبنية PSR-4، أنواع صارمة ومصفوفات ونصوص عربية، تحكم match ودوال ومولدات، كائنات وواجهات وحقن وتعدادات، استثناءات وتواريخ وملفات، ومشروع مكتبة مصروفات CLI.",
      descriptionEn:
        "The shared-nothing model and request lifecycle, Composer toolchain and PSR-4 layout, strict types, arrays and Arabic strings, match control flow, functions and generators, OOP with interfaces, injection and enums, exceptions, dates and files, and the CLI expense-tracker project.",
      lessonSlugs: phpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الويب والبيانات والأمان: HTTP وMVC وPDO وجلسات وAPIs",
      titleEn: "Web, Data & Security: HTTP, MVC, PDO, Sessions & APIs",
      descriptionAr:
        "HTTP ونماذج وتحقق خادمي، توجيه MVC ووسطاء، قواعد PDO بعبارات مهيأة ومعاملات ومستودعات، جلسات ومصادقة وCSRF، أمن ويب شامل XSS وحقن ورفع ملفات، واجهات JSON وREST، ومشروع مدونة MVC محمية.",
      descriptionEn:
        "HTTP, forms and server validation, MVC routing and middleware, PDO databases with prepared statements, transactions and repositories, sessions, authentication and CSRF, comprehensive web security against XSS, injection and uploads, JSON/REST APIs, and the protected MVC blog project.",
      lessonSlugs: phpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: حزم وأطر واختبار وأداء وطوابير ونشر وختامي",
      titleEn:
        "Production: Packages, Frameworks, Testing, Performance, Queues, Deployment & Capstone",
      descriptionAr:
        "حزم Composer ومعايير PSR وأطر Laravel وSymfony، اختبار PHPUnit وتحليل ثابت وحاويات حقن، أداء OPcache وكاش وبلا N+1، طوابير عمال وجدولة وألياف، نشر Nginx وPHP-FPM وDocker وCI/CD ومراقبة، والمشروع الختامي بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Composer packages, PSR standards and Laravel/Symfony frameworks, PHPUnit testing, static analysis and DI containers, OPcache performance and caching without N+1, job queues, scheduling and fibers, Nginx/PHP-FPM/Docker deployment with CI/CD and monitoring, and the 100-point capstone with certificate.",
      lessonSlugs: phpUnit3Lessons.map((l) => l.slug),
    },
  ],
  laravel: [
    {
      id: "module-1",
      order: 1,
      titleAr: "الأساسيات: نموذج ذهني وتوجيه وBlade وEloquent وتحقق ومدونة",
      titleEn:
        "Foundations: Mental Model, Routing, Blade, Eloquent, Validation & Blog",
      descriptionAr:
        "نموذج Laravel 11/12 وبنية نحيفة وArtisan انطلاقًا من PHP، توجيه ومتحكمات موارد وربط نماذج، قوالب Blade ومكونات وVite، هجرات وEloquent وعلاقات وتحميل مسبق بلا N+1، تحقق وطلبات نموذج عربية، ومشروع مدونة CRUD كاملة.",
      descriptionEn:
        "The Laravel 11/12 model, slim structure, and Artisan building on PHP, routing, resource controllers and model binding, Blade templates, components and Vite, migrations, Eloquent, relations and eager loading without N+1, Arabic validation and form requests, and a complete CRUD blog project.",
      lessonSlugs: laravelUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المصادقة وAPI والعمل الخلفي: سياسات وSanctum وطوابير وكاش وتخزين",
      titleEn:
        "Auth, API & Background Work: Policies, Sanctum, Queues, Cache & Storage",
      descriptionAr:
        "مصادقة Breeze/Fortify وتأكيد بريد، وسطاء وسياسات ملكية وبوابات، واجهات API بـSanctum وموارد وعقود JSON، طوابير مهام وأحداث وإشعارات، كاش وجدولة وتحديد معدل، تخزين ورفع وسائط وروابط مؤقتة، ومشروع منصة محتوى.",
      descriptionEn:
        "Breeze/Fortify authentication and email verification, middleware, ownership policies and gates, Sanctum APIs with resources and JSON contracts, job queues, events and notifications, caching, scheduling and rate limiting, storage, media uploads and temporary URLs, and a content-platform project.",
      lessonSlugs: laravelUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "الإنتاج: اختبار وتفاعلية وحاوية وأداء وأمان ونشر وختامي",
      titleEn:
        "Production: Testing, Interactivity, Container, Performance, Security, Deployment & Capstone",
      descriptionAr:
        "اختبار Pest/PHPUnit بوهميات وقاعدة معزولة، لمحة Livewire/Inertia وقرار واجهة، حاوية خدمات ومعمارية بلا إفراط، أداء مقاس وOctane بانضباط حالة، أمان عميق CSRF/XSS وحقن وتشفير، نشر CI/CD ومراقبة ونسخ وتراجع، والمشروع الختامي بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Pest/PHPUnit testing with fakes and an isolated database, a Livewire/Inertia overview and frontend decision, service container and architecture without excess, measured performance and Octane with state discipline, deep CSRF/XSS/injection/encryption security, CI/CD deployment with monitoring, backups and rollback, and the 100-point capstone with certificate.",
      lessonSlugs: laravelUnit3Lessons.map((l) => l.slug),
    },
  ],
  "networking-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والعنونة: طبقات وEthernet وIPv4 وتقسيم وVLSM وتصميم مكتب",
      titleEn:
        "Foundations & Addressing: Layers, Ethernet, IPv4, Subnetting, VLSM & Office Design",
      descriptionAr:
        "رحلة حزمة ونموذج ذهني، طبقات OSI وTCP/IP والتغليف، Ethernet وعناوين MAC وبروتوكول ARP، عنونة IPv4 والثنائي والخاص والعام، تقسيم فرعي Subnetting وCIDR بحسابات متحقق منها، VLSM وتخطيط عنونة موثق، ومشروع تصميم شبكة مكتب بفصل وظيفي وسياسات وسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Packet journey and mental model, OSI and TCP/IP layers with encapsulation, Ethernet, MAC addresses and ARP, IPv4 addressing with binary and private/public ranges, subnetting and CIDR with verified calculations, VLSM and documented address planning, and an office network design project with functional separation, policies, and a 100-point rubric.",
      lessonSlugs: networkingUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "البروتوكولات والخدمات: TCP وDNS وDHCP وHTTP وتوجيه وNAT ومختبر",
      titleEn: "Protocols & Services: TCP, DNS, DHCP, HTTP, Routing, NAT & Lab",
      descriptionAr:
        "TCP وUDP والمنافذ والمقابس ومصافحة ثلاثية، DNS بعمق بسجلات وTTL وأمن، DHCP برقصة DORA وإيجارات وخيارات، HTTP وHTTPS وTLS وشهادات ورموز حالة، توجيه وتبديل وVLAN وحلقات STP، NAT وPAT وإعادة توجيه منافذ بوعي أمني، ومشروع مختبر خدمات وتشخيص أعطال مزروعة.",
      descriptionEn:
        "TCP, UDP, ports, sockets and the three-way handshake; DNS in depth with records, TTL and security; DHCP with DORA dance, leases and options; HTTP, HTTPS, TLS, certificates and status codes; routing, switching, VLANs and STP loops; NAT, PAT and security-aware port forwarding; and a services lab project with planted-fault diagnosis.",
      lessonSlugs: networkingUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التشغيل والختامي: Wi-Fi وVPN وIPv6 وتشخيص وWireshark وسحابة",
      titleEn:
        "Operations & Capstone: Wi-Fi, VPN, IPv6, Diagnosis, Wireshark & Cloud",
      descriptionAr:
        "Wi-Fi بنطاقات وقنوات وأمن WPA3 وتغطية، VPN بأنفاق وبروتوكولات وحدود ثقة ووصول موظفين آمن، IPv6 بأنواع عناوين وSLAAC وNDP وأمن بلا NAT، أدوات تشخيص ping وtraceroute وdig وss بمنهج طبقات، Wireshark وتحليل حزم بأخلاقياته، شبكات سحابية VPC ومجموعات أمن وموازنات وCDN، والمشروع الختامي المتكامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Wi-Fi bands, channels, WPA3 security and coverage; VPN tunnels, protocols, trust limits and secure employee access; IPv6 address types, SLAAC, NDP and NAT-free security; diagnostic tools ping, traceroute, dig and ss by layer method; Wireshark packet analysis with its ethics; cloud networking with VPC, security groups, load balancers and CDN; and the integrated capstone with a 100-point rubric and certificate.",
      lessonSlugs: networkingUnit3Lessons.map((l) => l.slug),
    },
  ],
  linux: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات: توزيعات وشجرة ملفات وأوامر ونصوص وصلاحيات وعمليات ومحطة عمل",
      titleEn:
        "Foundations: Distributions, Filesystem, Commands, Text, Permissions, Processes & Workstation",
      descriptionAr:
        "نموذج ذهني ونواة وتوزيعات، شجرة FHS و/proc و/dev، أوامر أساسية ومساعدة ذاتية، معالجة نصوص وأنابيب grep وsed وawk، صلاحيات ومستخدمون وsudo بأقل امتياز، عمليات وإشارات ووظائف، ومشروع محطة عمل مهيأة موثقة بسلّم التقييم 100 نقطة.",
      descriptionEn:
        "Mental model, kernel and distributions; FHS tree with /proc and /dev; essential commands and self-help; text processing and pipes with grep, sed, awk; permissions, users, least-privilege sudo; processes, signals, jobs; and a configured documented workstation project with a 100-point rubric.",
      lessonSlugs: linuxUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الإدارة والبرمجة: Bash وcron وحزم وsystemd وشبكات وSSH وسجلات",
      titleEn:
        "Administration & Scripting: Bash, cron, Packages, systemd, Networking, SSH & Logs",
      descriptionAr:
        "Bash بمتغيرات وشروط وحلقات ووسائط، دوال ومعالجة أخطاء وtrap وcron بقفل، حزم apt وdnf ومستودعات موقعة وتحديث آمن، خدمات systemd ووحدات مقيدة وjournal، شبكات لينكس ip وss وdig وجدار رفض افتراضي، SSH بمفاتيح Ed25519 وتحصين بلا قفل ذاتي، وسجلات ومراقبة عتبات وتنبيه.",
      descriptionEn:
        "Bash variables, conditions, loops, arguments; functions, error handling, trap, and locked cron; apt and dnf packages, signed repositories, safe updates; systemd services, restricted units, journal; Linux networking with ip, ss, dig, default-deny firewall; SSH Ed25519 keys and lockout-proof hardening; logs and threshold monitoring with alerting.",
      lessonSlugs: linuxUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "التشغيل والختامي: أقراص ونسخ وأمان وتشخيص وأداء وخادم ويب",
      titleEn:
        "Operations & Capstone: Disks, Backup, Security, Troubleshooting, Performance & Web Server",
      descriptionAr:
        "أقراص وأنظمة ملفات وتركيب وfstab بـUUID، نسخ احتياطي rsync وtar وقاعدة 3-2-1 واستعادة مختبرة، أمان أساسي وتحصين طبقات وتدقيق سطح هجوم، منهج استكشاف أخطاء من عرض لسبب جذري، أداء وسعة بقياس عنق زجاجة، نشر nginx ووكيل عكسي وTLS بتجديد تلقائي، والمشروع الختامي خادم إنتاجي متكامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Disks, filesystems, mounts, UUID fstab; rsync and tar backup, 3-2-1 rule, tested restore; basic security, layered hardening, attack-surface audit; troubleshooting from symptom to root cause; performance and capacity by bottleneck measurement; nginx deployment with reverse proxy and auto-renewing TLS; and the integrated production-server capstone with a 100-point rubric and certificate.",
      lessonSlugs: linuxUnit3Lessons.map((l) => l.slug),
    },
  ],
  "cybersecurity-foundations": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والتهديدات: CIA ومهاجمون وبرمجيات خبيثة وهوية وتشفير وتصيد",
      titleEn:
        "Foundations & Threats: CIA, Attackers, Malware, Identity, Cryptography & Phishing",
      descriptionAr:
        "ثلاثية CIA ومخاطر ودفاع بطبقات وانعدام ثقة، فاعلو تهديد وسطح هجوم وسلسلة هجوم وMITRE ATT&CK دفاعيًا، برمجيات خبيثة وفدية وعلامات إصابة واستجابة أولى، هوية وكلمات مرور وMFA ومفاتيح مرور واستعادة حساب، تشفير تطبيقي وتجزئة كلمات مرور وTLS وشهادات، وتصيد وهندسة اجتماعية وتحقق بقناة ثانية وثقافة إبلاغ بلا لوم.",
      descriptionEn:
        "CIA triad, risk, defense in depth, and Zero Trust; threat actors, attack surface, attack chain, and defensive MITRE ATT&CK; malware, ransomware, infection signs, and first response; identity, passwords, MFA, passkeys, and account recovery; applied cryptography, password hashing, TLS, and certificates; and phishing, social engineering, second-channel verification, and blame-free reporting.",
      lessonSlugs: cybersecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr: "الضوابط الدفاعية: شبكات ونقاط نهاية وويب وثغرات وبيانات وكشف",
      titleEn:
        "Defensive Controls: Networks, Endpoints, Web, Vulnerabilities, Data & Detection",
      descriptionAr:
        "أمن شبكات وتجزئة وجدار رفض افتراضي وVPN وDNS مفلتر وWi-Fi محصن، تحصين نقاط نهاية وتحديث وEDR وأقل امتياز وتشفير قرص، أمن ويب وOWASP وتحكم وصول وحقن وXSS وقائيًا، إدارة ثغرات CVE وCVSS وKEV وأولويات تصحيح، حماية بيانات وتصنيف ونسخ 3-2-1 وخصوصية، وسجلات ومراقبة وتنبيهات حاسمة وSIEM.",
      descriptionEn:
        "Network security, segmentation, default-deny firewall, VPN, filtered DNS, and hardened Wi-Fi; endpoint hardening, patching, EDR, least privilege, and disk encryption; web security, OWASP, access control, and preventive injection/XSS; vulnerability management with CVE, CVSS, KEV, and patch priorities; data protection, classification, 3-2-1 backup, and privacy; and logging, monitoring, decisive alerts, and SIEM.",
      lessonSlugs: cybersecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "العمليات والختامي: حوادث وحوكمة ومختبر وتقييم ومنظمة آمنة ومهنة",
      titleEn:
        "Operations & Capstone: Incidents, Governance, Lab, Assessment, Secure Org & Career",
      descriptionAr:
        "استجابة حوادث وبلاي بوك وتمارين طاولة واتصالات أزمة، حوكمة NIST CSF وISO 27001 وسياسات وسجل مخاطر وموردون، مختبر آمن معزول وقواعد اشتباك وإفصاح مسؤول، تقييم وتدقيق عملي بأدلة وأولويات، مشروع ختامي تأمين منظمة صغيرة بخطة 90 يومًا وسلّم التقييم 100 نقطة، ومسار مهني بأدوار وشهادات ومعرض أعمال وخطة تعلم.",
      descriptionEn:
        "Incident response, playbooks, tabletop exercises, and crisis communications; NIST CSF and ISO 27001 governance, policies, risk register, and suppliers; a safe isolated lab, rules of engagement, and responsible disclosure; practical assessment and audit with evidence and priorities; a small-organization capstone with a 90-day plan and 100-point rubric; and a career path with roles, certifications, portfolio, and learning plan.",
      lessonSlugs: cybersecurityUnit3Lessons.map((l) => l.slug),
    },
  ],
  ccna: [
    {
      id: "module-1",
      order: 1,
      titleAr: "أساسيات الشبكات: مكونات وتغليف وكابلات وIOS وتقسيم وعنونة IPv6",
      titleEn:
        "Network Fundamentals: Components, Encapsulation, Cabling, IOS, Subnetting & IPv6",
      descriptionAr:
        "خارطة CCNA 200-301 ومكونات وطوبولوجيا ومعماريات، OSI وTCP/IP وتغليف ونقل TCP وUDP، كابلات وواجهات وازدواج وPoE، CLI نظام IOS وتهيئة أولية وحفظ، عنونة IPv4 وتقسيم فرعي بحسابات متحقق منها، VLSM وتخطيط عناوين وتلخيص، وعنونة IPv6 وأنواعها وSLAAC وNDP وEUI-64.",
      descriptionEn:
        "CCNA 200-301 roadmap, components, topologies, and architectures; OSI/TCP-IP, encapsulation, TCP/UDP transport; cabling, interfaces, duplex, and PoE; IOS CLI, initial configuration, and saving; IPv4 addressing and subnetting with verified calculations; VLSM, address planning, and summarization; and IPv6 addressing, SLAAC, NDP, and EUI-64.",
      lessonSlugs: ccnaUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "وصول الشبكة: VLANs وجذوع وتوجيه بين VLANs وEtherChannel وSTP ولاسلكي",
      titleEn:
        "Network Access: VLANs, Trunks, Inter-VLAN Routing, EtherChannel, STP & Wireless",
      descriptionAr:
        "VLANs وتجزئة وصوت، جذوع 802.1Q وVLAN أصلية وقوائم مسموحة وDTP، توجيه بين VLANs بSVI وRouter-on-a-Stick، EtherChannel بLACP وPAgP، STP وRSTP وانتخاب جذر وPortFast وBPDU Guard، ومعماريات لاسلكية ونقاط وصول ووحدات تحكم وCAPWAP وافتراضية وسحابة.",
      descriptionEn:
        "VLANs, segmentation, and voice; 802.1Q trunks, native VLAN, allowed lists, and DTP; inter-VLAN routing with SVIs and router-on-a-stick; EtherChannel with LACP/PAgP; STP/RSTP, root election, PortFast, and BPDU Guard; and wireless architectures, access points, controllers, CAPWAP, virtualization, and cloud.",
      lessonSlugs: ccnaUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr: "اتصال IP: جدول توجيه وثابت وOSPF وبوابات HSRP وIPv6",
      titleEn:
        "IP Connectivity: Routing Table, Static Routes, OSPF, HSRP Gateways & IPv6",
      descriptionAr:
        "جدول توجيه وأطول بادئة ومسافة إدارية ومقاييس، توجيه ثابت وافتراضي ومضيف وعائم وملخص، OSPF منطقة واحدة وتكلفة مرجعية، جوار OSPF وحالاته وDR/BDR وتشخيص أعطال، بوابات احتياطية HSRP وVRRP وGLBP، وتوجيه IPv6 ثابت وOSPFv3 ومزدوج مكدس.",
      descriptionEn:
        "Routing table, longest prefix, administrative distance, and metrics; static, default, host, floating, and summary routes; single-area OSPF and reference cost; OSPF adjacency states, DR/BDR, and troubleshooting; HSRP/VRRP/GLBP gateway redundancy; and IPv6 static routing, OSPFv3, and dual stack.",
      lessonSlugs: ccnaUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr: "خدمات IP: NAT وDHCP وDNS وNTP ومراقبة وQoS وSSH",
      titleEn: "IP Services: NAT, DHCP, DNS, NTP, Monitoring, QoS & SSH",
      descriptionAr:
        "ترجمة NAT وPAT وجداول جلسات، DHCP وDORA ومرحّل وDNS وNTP، SNMP وSyslog ونقل ملفات FTP وTFTP وSCP، مفاهيم QoS وعلامات DSCP وطوابير وشرطة وتشكيل، وإدارة بعيدة آمنة SSH وقوائم مصدر VTY.",
      descriptionEn:
        "NAT/PAT translation and session tables; DHCP/DORA/relay, DNS, and NTP; SNMP, Syslog, and FTP/TFTP/SCP file transfer; QoS concepts, DSCP marking, queuing, policing, and shaping; and secure SSH remote management with VTY source ACLs.",
      lessonSlugs: ccnaUnit4Lessons.map((l) => l.slug),
    },
    {
      id: "module-5",
      order: 5,
      titleAr:
        "أساسيات الأمن: تهديدات وتحصين وAAA وACLs وطبقة ثانية ولاسلكي وعمليات",
      titleEn:
        "Security Fundamentals: Threats, Hardening, AAA, ACLs, Layer 2, Wireless & Operations",
      descriptionAr:
        "تهديدات وتخفيف ودفاع بطبقات وانعدام ثقة، تحصين أجهزة وAAA وRADIUS وTACACS+، قوائم ACL قياسية وموسعة وأول تطابق، أمن طبقة ثانية بPort Security وDHCP Snooping وDAI وحراس STP، أمن لاسلكي WPA2 وWPA3 و802.1X وVPN، ومختبر عمليات أمنية واستجابة حوادث متكامل.",
      descriptionEn:
        "Threats, mitigation, defense in depth, and Zero Trust; device hardening, AAA, RADIUS, and TACACS+; standard/extended ACLs and first-match; Layer-2 security with port security, DHCP snooping, DAI, and STP guards; WPA2/WPA3/802.1X wireless security and VPN; and an integrated security-operations and incident-response lab.",
      lessonSlugs: ccnaUnit5Lessons.map((l) => l.slug),
    },
    {
      id: "module-6",
      order: 6,
      titleAr:
        "الأتمتة والختامي: SDN وREST وبيانات وAnsible وPython ومشروع شركة",
      titleEn:
        "Automation & Capstone: SDN, REST, Data Formats, Ansible, Python & Company Project",
      descriptionAr:
        "أتمتة وSDN ووحدات تحكم ومستويات تحكم وبيانات، واجهات REST وCRUD ورموز حالة ومصادقة، صيغ JSON وYAML وXML وتحقق مخططات، إدارة تهيئة Ansible وحالة مرغوبة وقوالب Jinja2، أتمتة Python بNetmiko وrequests، ومشروع ختامي شركة كاملة بسلّم التقييم 100 نقطة وخطة استعداد امتحان 200-301.",
      descriptionEn:
        "Automation, SDN controllers, and control/data planes; REST APIs, CRUD, status codes, and authentication; JSON/YAML/XML formats and schema validation; Ansible configuration management, desired state, and Jinja2 templates; Python automation with Netmiko/requests; and a full-company capstone with 100-point rubric and 200-301 readiness plan.",
      lessonSlugs: ccnaUnit6Lessons.map((l) => l.slug),
    },
  ],
  sql: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أساسيات الاستعلام (Querying Foundations): نموذج علائقي (Relational Model) وتصفية (Filtering) وفرز (Sorting) وتجميع (Aggregation) وربط (Joins)",
      titleEn:
        "Querying Foundations: Relational Model, Filtering, Sorting, Aggregation & Joins",
      descriptionAr:
        "النموذج العلائقي والمفاتيح وبناء قاعدة متجر SQLite، SELECT وWHERE ومنطق AND وOR وIN وBETWEEN وLIKE، فرز حتمي وترقيم صفحات وDISTINCT ومنطق NULL الثلاثي، تعابير ودوال نصية وتاريخية وCASE، تجميع GROUP BY وHAVING ومتوسط مرجح، وربط INNER وLEFT وحساب إجمالي الطلبات وإيراد العملاء.",
      descriptionEn:
        "The relational model, keys, and building an SQLite store database; SELECT and WHERE with AND, OR, IN, BETWEEN, and LIKE logic; deterministic sorting, pagination, DISTINCT, and NULL three-valued logic; expressions, text and date functions, and CASE; GROUP BY aggregation, HAVING, and weighted averages; and INNER and LEFT joins computing order totals and customer revenue.",
      lessonSlugs: sqlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "استعلامات متقدمة (Advanced Querying): ربط متقدم وفرعيات (Subqueries) وCTE ونوافذ (Window Functions) وتقارير",
      titleEn:
        "Advanced Querying: Advanced Joins, Subqueries, CTEs, Windows & Reports",
      descriptionAr:
        "ربط ذاتي لشجرة مديرين وضدّي بـNOT EXISTS ومتقاطع وكامل، استعلامات فرعية قياسية ومشتقة ومرتبطة، CTE بخطوات مسماة وتكرارية لسلاسل وتقويمات وشجرات، دوال نافذة ترتيب ومجموع جارٍ وLAG، عمليات مجموعات وتجميع شرطي محوري، ومشروع تقارير تحليلية متسقة الإجماليات بسلّم التقييم.",
      descriptionEn:
        "Self-join manager trees, anti-join with NOT EXISTS, cross and full joins; scalar, derived, and correlated subqueries; named-step and recursive CTEs for series, calendars, and trees; window ranking, running totals, and LAG; set operations and pivot conditional aggregation; and an analytics report project with consistent totals and a rubric.",
      lessonSlugs: sqlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التصميم والتشغيل (Design & Operations): DDL وDML وتطبيع (Normalization) وفهارس (Indexes) ومعاملات (Transactions) وختامي (Capstone)",
      titleEn:
        "Design & Operations: DDL, DML, Normalization, Indexes, Transactions & Capstone",
      descriptionAr:
        "DDL بأنواع وقيود سلامة ومفاتيح مركبة وسلوك حذف وترحيلات آمنة، DML إدخال وتعديل وحذف محروس وUPSERT وRETURNING، تطبيع 1NF إلى 3NF وتصميم مخطط من متطلبات، فهارس وخطط EXPLAIN وأنماط تقتل الفهرس، معاملات ACID ومستويات عزل وجمود وإعادة محاولة، ومشروع ختامي قاعدة متجر إنتاجية بأمن معاملات مربوطة ضد الحقن وأقل امتياز ونسخ مجرب وسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "DDL types, integrity constraints, composite keys, delete behavior, and safe migrations; guarded DML insert, update, delete, UPSERT, and RETURNING; normalization 1NF to 3NF and schema design from requirements; indexes, EXPLAIN plans, and index-killing patterns; ACID transactions, isolation levels, deadlocks, and retry; and a production store capstone with bound-parameter injection security, least privilege, tested backup, 100-point rubric, and certificate.",
      lessonSlugs: sqlUnit3Lessons.map((l) => l.slug),
    },
  ],
  "web-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والحقن (Foundations & Injection): تهديدات وOWASP وكوكيز وتحقق وSQLi وXSS وCSRF",
      titleEn:
        "Foundations & Injection: Threats, OWASP, Cookies, Validation, SQLi, XSS & CSRF",
      descriptionAr:
        "عقلية أمن ويب ونمذجة تهديدات وحدود ثقة وSTRIDE، خريطة OWASP Top 10 وASVS وCheat Sheets، HTTP وكوكيز وسياسة نفس الأصل وCORS آمن، تحقق مدخلات بقوائم سماح وترميز مخرجات بحسب السياق، وقاية حقن SQL باستعلامات مُعامَلة وأقل امتياز، وقاية XSS بترميز وتعقيم وCSP، ووقاية CSRF وخطف نقر برموز وSameSite وفحص أصل وframe-ancestors.",
      descriptionEn:
        "Web security mindset, threat modeling, trust boundaries, and STRIDE; the OWASP Top 10 map with ASVS and Cheat Sheets; HTTP, cookies, same-origin policy, and safe CORS; input validation with allowlists and contextual output encoding; SQL injection prevention with parameterized queries and least privilege; XSS prevention with encoding, sanitization, and CSP; and CSRF and clickjacking prevention with tokens, SameSite, Origin checks, and frame-ancestors.",
      lessonSlugs: webSecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الهوية والمتصفح والخادم (Identity, Browser & Server): مصادقة وجلسات وتفويض وترويسات وSSRF ورفع وأسرار",
      titleEn:
        "Identity, Browser & Server: Authentication, Sessions, Authorization, Headers, SSRF, Upload & Secrets",
      descriptionAr:
        "مصادقة وكلمات مرور وArgon2id وحد معدل وMFA ومفاتيح مرور واستعادة آمنة، جلسات ورموز وJWT وOAuth وOIDC بدورة حياة وإلغاء، تفويض وكسر تحكم وصول وIDOR وRBAC وABAC واختبارات حسابين، ترويسات أمان وCSP وHSTS وTLS، SSRF وقوائم سماح وعزل شبكي وبيانات وصفية، رفع ملفات واجتياز مسارات وتخزين معزول، وأسرار وتشفير وحماية بيانات وسجلات نظيفة.",
      descriptionEn:
        "Authentication, passwords, Argon2id, rate limiting, MFA, passkeys, and secure recovery; sessions, tokens, JWT, OAuth, and OIDC with lifecycle and revocation; authorization, broken access control, IDOR, RBAC, ABAC, and two-account tests; security headers, CSP, HSTS, and TLS; SSRF with allowlists, network isolation, and metadata protection; file upload, path traversal, and isolated storage; and secrets, cryptography, data protection, and clean logs.",
      lessonSlugs: webSecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "دورة تطوير آمنة وختامي (Secure SDLC & Capstone): تصميم وAPI وسلسلة إمداد وكشف واختبار ومختبر وتدقيق",
      titleEn:
        "Secure SDLC & Capstone: Design, API, Supply Chain, Detection, Testing, Lab & Audit",
      descriptionAr:
        "تصميم آمن ومنطق أعمال وحالات إساءة وسباقات معاملات وIdempotency وحدود معدل، أمن API وGraphQL بتفويض كائن وحدود وعقود، تبعيات وسلسلة إمداد وSBOM وSCA وبناء موثوق وإعدادات مقواة، تسجيل ومراقبة وكشف واستجابة حوادث ببلاي بوك، اختبار أمني SAST وDAST وSCA وفازينغ واختبار اختراق مصرح، مختبر آمن معزول وإفصاح مسؤول، ومشروع ختامي تدقيق وتحصين تطبيق كامل بسلّم التقييم 100 نقطة وشهادة.",
      descriptionEn:
        "Secure design, business logic, abuse cases, transaction races, idempotency, and rate limits; API and GraphQL security with object authorization, limits, and contracts; dependencies, supply chain, SBOM, SCA, trusted builds, and hardened configuration; logging, monitoring, detection, and incident response with playbooks; SAST, DAST, SCA, fuzzing, and authorized penetration testing; a safe isolated lab and responsible disclosure; and a capstone auditing and hardening a complete app with a 100-point rubric and certificate.",
      lessonSlugs: webSecurityUnit3Lessons.map((l) => l.slug),
    },
  ],
  "computer-science-foundations": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "البيانات والمنطق والخوارزميات: حوسبة وتمثيل وعائم وبوابات وبحث وهياكل (Data, Logic & Algorithms)",
      titleEn:
        "Data, Logic & Algorithms: Computation, Representation, Floats, Gates, Search & Structures",
      descriptionAr:
        "ما علوم الحاسوب والحوسبة والتجريد وطبقات النظام، تمثيل بيانات بالبت والبايت والثنائي والسداسي عشر والمكمل الثنائي والفيض، أعداد عائمة ونصوص Unicode ووسائط وضغط، منطق بوليني وبوابات وجداول حقيقة ودائرة جمع، خوارزميات بحث وفرز وBig-O وتكرار وصحة، وهياكل بيانات ومكدسات وطوابير وأشجار وتجزئة وأنواع مجردة.",
      descriptionEn:
        "What computer science, computation, abstraction, and system layers are; data representation with bits, bytes, binary, hex, two's complement, and overflow; floating point, Unicode text, media, and compression; Boolean logic, gates, truth tables, and an adder circuit; search and sort algorithms, Big-O, recursion, and correctness; and data structures, stacks, queues, trees, hashing, and abstract types.",
      lessonSlugs: csFoundationsUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الآلة والبرمجيات: معمارية وأنظمة تشغيل ولغات ومترجمات وشبكات وأمن (Machine & Software)",
      titleEn:
        "Machine & Software: Architecture, Operating Systems, Languages, Compilers, Networks & Security",
      descriptionAr:
        "معمارية حاسوب ومعالج ودورة تعليمة وهرم ذاكرة وكاش ونوى وتواز، أنظمة تشغيل ونواة وعمليات وخيوط وجدولة وذاكرة افتراضية وملفات وصلاحيات، لغات برمجة وأنماط وأنواع وإدارة ذاكرة واختيار لغة، مترجمات ومفسرات وAST وآلات افتراضية وJIT، شبكات وإنترنت وحزم وDNS وTCP وUDP وHTTPS، وأمن وخصوصية وتشفير وتجزئة ومصادقة وأقل امتياز.",
      descriptionEn:
        "Computer architecture, CPU, instruction cycle, memory hierarchy, cache, cores, and parallelism; operating systems, kernel, processes, threads, scheduling, virtual memory, files, and permissions; programming languages, paradigms, types, memory management, and language choice; compilers, interpreters, AST, virtual machines, and JIT; networks and internet, packets, DNS, TCP, UDP, and HTTPS; and security and privacy, encryption, hashing, authentication, and least privilege.",
      lessonSlugs: csFoundationsUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "النظرية والمجتمع والختامي: تورينغ وقواعد بيانات وتاريخ وأخلاق وحاسوب مصغر ومهنة (Theory, Society & Capstone)",
      titleEn:
        "Theory, Society & Capstone: Turing, Databases, History, Ethics, Mini Computer & Career",
      descriptionAr:
        "نظرية حوسبة وآلة تورينغ ومشكلة توقف وP مقابل NP وحوسبة كمومية، قواعد بيانات وجداول وSQL وفهارس ومعاملات ACID وNoSQL، تاريخ حوسبة من الخوارزمي وآدا لوفلايس إلى ويب وذكاء اصطناعي، أخلاقيات خصوصية وتحيز وإتاحة واستدامة ومسؤولية، مشروع ختامي محاكاة حاسوب مصغر بسلّم التقييم 100 نقطة، وخارطة طريق مهنية وخطة 90 يومًا ومعرض أعمال.",
      descriptionEn:
        "Theory of computation, Turing machine, halting problem, P versus NP, and quantum computing; databases, tables, SQL, indexes, ACID transactions, and NoSQL; history of computing from al-Khwarizmi and Ada Lovelace to web and AI; ethics of privacy, bias, accessibility, sustainability, and responsibility; a mini-computer capstone with a 100-point rubric; and a career roadmap with a 90-day plan and portfolio.",
      lessonSlugs: csFoundationsUnit3Lessons.map((l) => l.slug),
    },
  ],
  "ethical-security-labs": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "أخلاقيات وبناء المختبر (Ethics & Lab Building): تفويض وعزل وأهداف محلية ومنهجية وأدوات وحركة",
      titleEn:
        "Ethics & Lab Building: Authorization, Isolation, Local Targets, Methodology, Tools & Traffic",
      descriptionAr:
        "أخلاقيات وتفويض وقواعد اشتباك ونطاق مكتوب وخطة إيقاف وإفصاح مسؤول، معمارية مختبر معزول بشبكة مضيف فقط ولقطات واختبار عزل سلبي وإيجابي، أهداف تدريبية ضعيفة عمدًا بربط محلي وإعادة بناء نظيف، منهجية اختبار واستطلاع وتوثيق أدلة قابلة لإعادة الإنتاج، محطة أدوات من مصادر رسمية بتحقق بصمة وسجل أدوات، ومراقبة حركة ووكيل اعتراض مضبوط النطاق على هدفك المحلي.",
      descriptionEn:
        "Ethics, authorization, rules of engagement, written scope, stop plan, and responsible disclosure; isolated lab architecture with host-only networking, snapshots, and negative-positive isolation testing; deliberately weak training targets with local binding and clean rebuild; testing methodology, reconnaissance, and reproducible evidence; a tooling workstation from official sources with checksum verification and a tool log; and traffic observation with a scope-configured intercepting proxy against your local target.",
      lessonSlugs: ethicalUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "مهارات مختبر عملية (Hands-On Lab Skills): جرد وويب ومدخلات وكلمات مرور وسجلات وفحص ثغرات",
      titleEn:
        "Hands-On Lab Skills: Inventory, Web, Inputs, Passwords, Logs & Vulnerability Scanning",
      descriptionAr:
        "اكتشاف شبكة وجرد خدمات وتقليص سطح هجوم، مختبر ويب مصادقة وجلسات وتفويض كائنات ووظائف بحسابَي اختبار وكشف IDOR، تحقق مدخلات بعلامات آمنة وإصلاح حقن وXSS بفصل بنيوي، كلمات مرور وتجزئة بملح وبطء وسياسات حديثة وعامل ثانٍ ومفاتيح مرور، سجلات وكشف أزرق وخط زمني وضبط تنبيهات، وفحص ثغرات وتحقق يدوي وفرز CVSS بسياق محلي وخطة إصلاح.",
      descriptionEn:
        "Network discovery, service inventory, and attack-surface shrinking; a web lab for authentication, sessions, and object and function authorization with two test accounts detecting IDOR; input validation with safe markers and structural injection and XSS fixes; passwords with salted slow hashing, modern policies, second factors, and passkeys; logs, blue-team detection, timelines, and alert tuning; and vulnerability scanning with manual verification, local-context CVSS triage, and a fix plan.",
      lessonSlugs: ethicalUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "Kali والهندسة الاجتماعية عمليًا (Kali & Social Engineering in Practice): تثبيت واستطلاع وNmap وWireshark وMetasploit وأدوات ومحاكاة أخلاقية",
      titleEn:
        "Kali & Social Engineering in Practice: Installation, Recon, Nmap, Wireshark, Metasploit, Tools & Ethical Simulation",
      descriptionAr:
        "تثبيت Kali Linux في آلة افتراضية معزولة بتحقق بصمة SHA-256 ولقطة نظيفة، استطلاع Recon وOSINT سلبي ونشط بحدود مصرحة وبلا بيانات أفراد، Nmap لاكتشاف مضيفين ومنافذ وخدمات وقراءة حالات وإغلاق سطح، Wireshark لالتقاط مختبرك وفلاتر عرض وتتبع محادثات واكتشاف نص صريح وفحص، Metasploit بتحقق آمن check وإثبات أثر محدود وإصلاح وإعادة تحقق على هدف ضعيف عمدًا، أدوات ويب وكلمات مرور Burp وGobuster وNikto وJohn وHashcat وHydra ضد أهدافك المحلية وتجزئاتك المولدة، وهندسة اجتماعية بأنواعها ومبادئها النفسية ودفاع تحقق بقناة ثانية ومحاكاة أخلاقية وتمارين طاولة بلا خداع حقيقي ولا جمع أسرار ولا إحراج.",
      descriptionEn:
        "Installing Kali Linux in an isolated VM with SHA-256 verification and a clean snapshot; passive and active Recon and OSINT within authorized limits and without individuals' data; Nmap for host, port, and service discovery, state reading, and surface closing; Wireshark for lab capture, display filters, conversation following, and cleartext and scan spotting; Metasploit with safe check verification, limited impact proof, remediation, and re-verification on a deliberately weak target; web and password tools Burp, Gobuster, Nikto, John, Hashcat, and Hydra against your local targets and self-generated hashes; and social engineering types and psychological principles with second-channel verification defense, ethical simulation, and tabletop exercises without real deception, secret collection, or embarrassment.",
      lessonSlugs: ethicalUnit4Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "تحصين وتقارير وختامي (Hardening, Reporting & Capstone): معايير وتوعية وسحابة وإفصاح وتقييم مصرح",
      titleEn:
        "Hardening, Reporting & Capstone: Benchmarks, Awareness, Cloud, Disclosure & Authorized Assessment",
      descriptionAr:
        "تحصين بمعايير مرجعية وأقل امتياز وترقيع مجدول وقياس قبل وبعد، محاكاة توعية وتصيد أخلاقية بإذن وبلا جمع أسرار وقياس إبلاغ جماعي مجهول، سلامة مختبر سحابي بحساب منفصل وحواجز وميزانية وسجلات تدقيق، تقارير بملخص تنفيذي وملاحظات كاملة وأدلة نظيفة وإعادة اختبار، مكافآت ثغرات وملاذ آمن وإفصاح مسؤول، ومشروع ختامي تقييم مختبر مصرح وتحصينه بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Benchmark hardening with least privilege, scheduled patching, and before-after measurement; ethical awareness and phishing simulation with permission, no secret collection, and anonymous aggregate reporting measurement; cloud lab safety with a separate account, guardrails, budget, and audit logs; reporting with executive summary, complete findings, clean evidence, and retesting; bug bounty, safe harbor, and responsible disclosure; and a capstone authorized lab assessment and hardening with a 100-point rubric and certificate.",
      lessonSlugs: ethicalUnit3Lessons.map((l) => l.slug),
    },
  ],
  "soc-incident-response": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "العمليات والكشف (Operations & Detection): مهمة SOC وATT&CK وسجلات وSIEM وهندسة كشف وفرز وصيد",
      titleEn:
        "Operations & Detection: SOC Mission, ATT&CK, Logs, SIEM, Detection Engineering, Triage & Hunting",
      descriptionAr:
        "مهمة مركز عمليات الأمن وأدوار مستوياته ورحلة تنبيه من حدث إلى حادثة، مشهد تهديدات وإطار MITRE ATT&CK وسلسلة قتل وخريطة تغطية، مصادر سجلات وقياس عن بُعد وجودة حقول ومزامنة وقت UTC وNTP واحتفاظ، منصة SIEM بجمع وتطبيع مخطط موحد وربط وبحث وأعطال أنابيب، هندسة كشف بدورة حياة قاعدة ونشر صامت ودقة وإيجابيات كاذبة وضبط، فرز تنبيهات بمعادلة أولوية واتفاقيات خدمة وتوثيق وذروة، واستخبارات تهديدات وصيد بفرضية وأدوات EDR وXDR وNDR وSOAR بحدود موافقة.",
      descriptionEn:
        "SOC mission, tier roles, and the alert journey from event to incident; threat landscape, MITRE ATT&CK, kill chain, and coverage map; log sources, telemetry, field quality, UTC/NTP time synchronization, and retention; SIEM collection, common-schema normalization, correlation, search, and pipeline faults; detection engineering with rule lifecycle, silent deployment, precision, false positives, and tuning; alert triage with priority equation, SLAs, documentation, and surges; and threat intelligence, hypothesis hunting, and EDR/XDR/NDR/SOAR with approval limits.",
      lessonSlugs: socUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التحقيق والاستجابة (Investigation & Response): دورة NIST وخط زمني وحوادث هوية وجهاز وتصيد وشبكة وسحابة",
      titleEn:
        "Investigation & Response: NIST Lifecycle, Timeline, Identity, Endpoint, Phishing, Network & Cloud Incidents",
      descriptionAr:
        "دورة حياة استجابة NIST من استعداد مختبر إلى تعلم بلا لوم، سير تحقيق بفرضيات وبحث محاور وخط زمني UTC ونطاق مستقر وحقائق ومجهولات، حوادث اختراق هوية بإرهاق MFA وقتل جلسات وأبواب ثبات، برمجيات خبيثة بعزل حافظ للأدلة وترتيب تطاير وإعادة بناء نظيفة، تصيد بترويسات ومصادقة بريد وبحث حملة وتطهير وتصنيف أفعال، شبكة بقيادة وتحكم وإيقاع وتسريب وخط أساس واحتواء متدرج، وسحابة وSaaS بمفاتيح مسربة وسجل تدقيق ولقطات أدلة وانفجار صلاحيات.",
      descriptionEn:
        "NIST response lifecycle from tested preparation to blameless learning; investigation workflow with hypotheses, pivot search, UTC timeline, stable scope, facts and unknowns; identity compromise with MFA fatigue, session killing, and persistence doors; endpoint malware with evidence-preserving isolation, volatility order, and clean reimage; phishing with headers, mail authentication, campaign search/purge, and action classification; network C2 beaconing, exfiltration baselines, and graduated containment; and cloud/SaaS leaked keys, audit logs, evidence snapshots, and permission explosion.",
      lessonSlugs: socUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التعافي والختامي (Recovery & Capstone): قرارات وأدلة جنائية وتواصل وأدلة استجابة ومقاييس ومحاكاة كاملة",
      titleEn:
        "Recovery & Capstone: Decisions, Forensics, Communications, Playbooks, Metrics & Full Simulation",
      descriptionAr:
        "قرارات احتواء قصير وطويل واستئصال وتعافٍ بمقايضات وصلاحيات ومعايير انتقال وسجل قرارات، أدلة جنائية رقمية بنسخ وبصمات تحقق وسلسلة حيازة وحدود مهنية، تواصل حوادث بجمهور وإيقاع والتزامات إخطار قانونية وحوكمة فدية بلا ذعر، أدلة استجابة تنفيذية وتمارين محاكاة بحقنات وقياس، مقاييس زمن وجودة وتغطية وصحة ونضج عملية وإرهاق محللين، مختبر SOC منزلي معزول آمن بسجلات اصطناعية ومعرض أعمال ومسار مهني، ومشروع ختامي محاكاة حادثة متصاعدة كاملة بروبرك 100 نقطة وقبول ستين بلا صفر محور وشهادة.",
      descriptionEn:
        "Short/long containment, eradication, and recovery decisions with trade-offs, authorities, transition criteria, and decision log; digital forensics with imaging, hash verification, chain of custody, and professional boundaries; incident communications by audience and cadence, legal notification obligations, and panic-free ransomware governance; executable playbooks and measured tabletop exercises with injects; time, quality, coverage, and health metrics, process maturity, and analyst burnout; a safe isolated home SOC lab with synthetic logs, portfolio, and career path; and a capstone escalating full-incident simulation with a 100-point rubric, sixty to pass with no zero axis, and a certificate.",
      lessonSlugs: socUnit3Lessons.map((l) => l.slug),
    },
  ],
  "cloud-security": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والهوية والبيانات (Foundations, Identity & Data): مسؤولية مشتركة وIAM ومنظمات وشبكة وتشفير وأسرار وسجلات",
      titleEn:
        "Foundations, Identity & Data: Shared Responsibility, IAM, Organizations, Network, Encryption, Secrets & Logging",
      descriptionAr:
        "مسؤولية مشتركة ونماذج IaaS وPaaS وSaaS ومنطقة هبوط آمنة، هوية IAM وأقل امتياز وأدوار واتحاد SSO وMFA، منظمات وحسابات متعددة وحواجز وقائية وكاشفة، شبكة سحابية خاصة وتقسيم ونقاط نهاية خاصة وخروج مضبوط وحافة WAF، حماية بيانات وتصنيف وتشفير مغلف KMS وحظر تخزين عام، أسرار خزنة وهوية عبء عمل واتحاد OIDC ومسح أسرار، وسجلات تدقيق مركزية وجرد موارد وتنبيهات أفعال حساسة.",
      descriptionEn:
        "Shared responsibility across IaaS, PaaS, and SaaS with secure landing zones; IAM identity, least privilege, roles, SSO federation, and MFA; organizations, multi-account strategy, and preventive/detective guardrails; private cloud networking, segmentation, private endpoints, controlled egress, and WAF edge; data protection, classification, KMS envelope encryption, and public-storage blocking; vault secrets, workload identity, OIDC federation, and secret scanning; and central audit logging, asset inventory, and sensitive-action alerting.",
      lessonSlugs: cloudSecurityUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "المنصات وDevSecOps (Platforms & DevSecOps): حوسبة وحاويات وخادميات وبنية ككود وسلسلة إمداد ونسخ ومرونة",
      titleEn:
        "Platforms & DevSecOps: Compute, Containers, Serverless, IaC, Supply Chain, Backups & Resilience",
      descriptionAr:
        "تحصين حوسبة بصور ذهبية وتحديثات مقاسة وإدارة بالهوية وحماية IMDSv2 وبنية غير قابلة للتعديل، حاويات وKubernetes بصور موقعة ومعايير مقيدة وسياسات شبكة وRBAC ضيق ومراقبة وقت تشغيل، خادميات وخدمات مُدارة بأدوار ضيقة وتحقق أحداث وحدود كلفة وتتبع، بنية ككود وفحص IaC وسياسات ككود وحالة محمية وكشف انحراف، DevSecOps وبوابات فحص وSBOM وتوقيع ومصدر بناء SLSA، قواعد وتخزين ولقطات ونسخ مقفلة واستعادة زمنية ضد فدية، ومرونة مناطق توافر وحصص وميزانيات وتدهور رشيق واستعادة كوارث مجربة.",
      descriptionEn:
        "Compute hardening with golden images, measured patching, identity administration, IMDSv2 protection, and immutable infrastructure; containers and Kubernetes with signed images, Restricted standards, network policies, narrow RBAC, and runtime monitoring; serverless and managed services with narrow roles, event validation, cost limits, and tracing; infrastructure as code with IaC scanning, policy as code, protected state, and drift detection; DevSecOps scan gates, SBOM, signing, and SLSA provenance; databases, storage, snapshots, locked backups, and point-in-time recovery against ransomware; and availability-zone resilience, quotas, budgets, graceful degradation, and drilled disaster recovery.",
      lessonSlugs: cloudSecurityUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والحوكمة والختامي (Operations, Governance & Capstone): وضعية وكشف واستجابة وامتثال وثقة معدومة ومعمارية",
      titleEn:
        "Operations, Governance & Capstone: Posture, Detection, Response, Compliance, Zero Trust & Architecture",
      descriptionAr:
        "إدارة وضعية CSPM وCNAPP ومسارات هجوم وإصلاح مصدر وحواجز، هندسة كشف مُدار وقواعد مخصصة وربط إشارات SIEM ومحاكاة آمنة، استجابة حوادث سحابية ببلاي بوك واحتواء هوية وحفظ أدلة واستعادة نظيفة، امتثال وحوكمة بأطر CIS وNIST وISO 27001 وSOC 2 وإقامة بيانات وأدلة مستمرة وسجل مخاطر، ثقة معدومة وZTNA وتعدد سحابات وSaaS ظل، مراجعة معمارية آمنة بحدود ثقة ونمذجة تهديدات وقرارات مقايضة واختبار مصرح، ومشروع ختامي منطقة هبوط آمنة مدققة بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "CSPM/CNAPP posture management, attack paths, source remediation, and guardrails; managed detection engineering, custom rules, SIEM signal correlation, and safe simulation; cloud incident response with playbooks, identity containment, evidence preservation, and clean recovery; compliance and governance across CIS, NIST, ISO 27001, and SOC 2 with data residency, continuous evidence, and a risk register; zero trust, ZTNA, multi-cloud, and shadow SaaS; secure architecture review with trust boundaries, threat modeling, trade-off decisions, and authorized testing; and a capstone audited secure landing zone with a 100-point rubric and certificate.",
      lessonSlugs: cloudSecurityUnit3Lessons.map((l) => l.slug),
    },
  ],
  ccnp: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "تبديل مؤسسي وحرم (Enterprise Switching & Campus): معمارية وVLAN وSTP وحزم وبوابات وحمايات وNAC وبث متعدد",
      titleEn:
        "Enterprise Switching & Campus: Architecture, VLANs, STP, Bundles, Gateways, Protections, NAC & Multicast",
      descriptionAr:
        "معمارية حرم هرمية ثلاثية ومنهارة وتصميم على الورق، VLAN وجذوع مقيدة وVTP ومخاطره، STP وRSTP وMST وحمايات جذور، تجميع روابط EtherChannel وLACP وتجزئة تدفقات، بوابات FHRP متقاطعة بمحاذاة جذور وتتبع صعود، أمن منافذ وتجسس DHCP وفحص ARP، تحكم وصول 802.1X وNAC بهوية وVLAN ديناميكية، بث متعدد IGMP وPIM، ومشروع تصميم حرم مؤسسي باختبارات قبول وروبرك. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Hierarchical three-tier and collapsed-core campus architecture designed on paper; VLANs, restricted trunks, and VTP risks; STP, RSTP, and MST with root protections; EtherChannel and LACP link aggregation with flow hashing; crossed FHRP gateways with root alignment and uplink tracking; port security, DHCP snooping, and ARP inspection; 802.1X NAC with identity and dynamic VLANs; IGMP and PIM multicast; and an enterprise campus design project with acceptance tests and rubric. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "توجيه متقدم (Advanced Routing): جدول وCEF وEIGRP وOSPF وBGP وإعادة توزيع وVRF",
      titleEn:
        "Advanced Routing: Table & CEF, EIGRP, OSPF, BGP, Redistribution & VRF",
      descriptionAr:
        "جدول توجيه وترتيب اختيار مسار وCEF وECMP ومسارات عائمة، EIGRP بمقياس مركب وDUAL وخلف ممكن وتلخيص، OSPF متعدد المناطق وأنواع LSA ومناطق عنيدة وNSSA، توجيه IPv6 وOSPFv3 وNDP وحماياته، BGP أنظمة مستقلة وجيرة وسياسات سمات وهندسة مزودين، إعادة توزيع بوسوم وترشيح ضد تغذية راجعة، VRF وتوجيه سياساتي وIP SLA، ومشروع تصميم توجيه مؤسسي بتقارب مقاس. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "Routing table, path-selection order, CEF, ECMP, and floating routes; EIGRP composite metric, DUAL, feasible successors, and summarization; multi-area OSPF, LSA types, stub and NSSA areas; IPv6 routing, OSPFv3, NDP, and its protections; BGP autonomous systems, peering, attribute policy, and provider engineering; tagged redistribution and filtering against feedback; VRF, policy-based routing, and IP SLA; and an enterprise routing design project with measured convergence. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "شبكات واسعة وأمن وجودة خدمة (WAN, Security & QoS): MPLS وSD-WAN وأنفاق وحافة وAAA ولاسلكي ومراقبة",
      titleEn:
        "WAN, Security & QoS: MPLS, SD-WAN, Tunnels, Edge, AAA, Wireless & Monitoring",
      descriptionAr:
        "شبكات واسعة MPLS وSD-WAN وسياسة تطبيق بروابط مستقلة، أنفاق GRE وIPsec وDMVPN بمركز وفروع، حافة NAT وACL وجدار مناطق وترشيح انتحال، AAA وRADIUS وTACACS+ وأدوار إدارة آمنة، جودة خدمة تصنيفًا ووسمًا وطوابير وشرطة وتشكيلًا وإسقاطًا مبكرًا، لاسلكي مؤسسي WLC وتجوال وWPA3 وفصل ضيوف، ضمان شبكة SNMP وNetFlow وسجلات وخطوط أساس، ومشروع فرع متكامل باختبارات سقوط وذروة ودخيل. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "WAN with MPLS, SD-WAN, and application policy over independent links; GRE, IPsec, and DMVPN hub-and-spoke tunnels; NAT, ACL, and zone-firewall edge with anti-spoofing; AAA, RADIUS, TACACS+, and secure management roles; QoS classification, marking, queuing, policing, shaping, and early drop; enterprise wireless with WLC, roaming, WPA3, and guest separation; network assurance with SNMP, NetFlow, logs, and baselines; and an integrated branch project with failure, peak, and intruder tests. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit3Lessons.map((l) => l.slug),
    },
    {
      id: "module-4",
      order: 4,
      titleAr:
        "أتمتة وتشغيل وختامي (Automation, Operations & Capstone): VXLAN وAPI وPython وGit وتشخيص وتوفر",
      titleEn:
        "Automation, Operations & Capstone: VXLAN, APIs, Python, Git, Troubleshooting & Availability",
      descriptionAr:
        "افتراضية VXLAN وEVPN وورقة وعمود مراكز بيانات، واجهات REST وNETCONF وRESTCONF ونماذج YANG وقياس تدفقي، أتمتة Python وNetmiko وNAPALM وAnsible قابلة تكرار، إدارة تهيئة Git ومصدر حقيقة وكشف انحراف واستعادة مختبرة، منهجية استكشاف أخطاء ومختبرات أعطال متعددة الطبقات، أداء وسعة وعنق زجاجة وتخطيط نمو، توفر عالٍ بلا نقطة فشل واحدة وأهداف RTO وRPO، ومشروع ختامي شبكة مؤسسة كاملة بروبرك 100 نقطة وشهادة. محاكاة Packet Tracer في كل درس وبوابة وحدة 60%.",
      descriptionEn:
        "VXLAN and EVPN virtualization with leaf-spine data centers; REST, NETCONF, and RESTCONF APIs with YANG models and streaming telemetry; Python, Netmiko, NAPALM, and Ansible idempotent automation; Git configuration management, source of truth, drift detection, and tested restore; troubleshooting methodology and multi-layer fault labs; performance, capacity, bottlenecks, and growth planning; high availability with no single point of failure and RTO/RPO objectives; and a complete enterprise-network capstone with a 100-point rubric and certificate. Packet Tracer simulation in every lesson and a 60% unit gate.",
      lessonSlugs: ccnpUnit4Lessons.map((l) => l.slug),
    },
  ],
  "database-fundamentals": [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "النمذجة والنظرية العلائقية (Modeling & Relational Theory): نظام إدارة ونماذج وER وجبر وتبعيات وتطبيع",
      titleEn:
        "Modeling & Relational Theory: DBMS, Models, ER, Algebra, Dependencies & Normalization",
      descriptionAr:
        "لماذا قواعد البيانات ومعمارية المستويات الثلاثة، خريطة نماذج البيانات، نمذجة كيانات وعلاقات بكاردينالية ومشاركة، تحويل ER لجداول بمفاتيح وجداول ربط، جبر علائقي وقسمة، تبعيات وظيفية وإغلاق ومفاتيح مرشحة، وتطبيع من 1NF إلى BCNF بتفكيك بلا فقدان.",
      descriptionEn:
        "Why databases and three-level architecture, the data-model map, entity-relationship modeling with cardinality and participation, ER-to-table mapping with keys and junction tables, relational algebra and division, functional dependencies, closure and candidate keys, and normalization from 1NF to BCNF with lossless decomposition.",
      lessonSlugs: databaseUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التخزين والاستعلام والمعاملات (Storage, Query & Transactions): صفحات وفهارس وتحسين وACID وتزامن واسترجاع وسلامة",
      titleEn:
        "Storage, Query & Transactions: Pages, Indexes, Optimization, ACID, Concurrency, Recovery & Integrity",
      descriptionAr:
        "صفحات وسجلات وذاكرة مؤقتة، فهارس B+ وتجزئة ومركبة وجزئية ومغطية، معالجة استعلام وخطط وإحصائيات وخوارزميات ربط، معاملات ACID وقابلية تسلسل، أقفال وجمود ومستويات عزل وMVCC، استرجاع بسجل كتابة مسبقة ونقاط حفظ ونسخ مجرب، وسلامة بقيود وعروض ومحفزات.",
      descriptionEn:
        "Pages, records, and buffer pool; B+, hash, composite, partial, and covering indexes; query processing, plans, statistics, and join algorithms; ACID transactions and serializability; locking, deadlock, isolation levels, and MVCC; write-ahead-log recovery, checkpoints, and tested backup; and integrity with constraints, views, and triggers.",
      lessonSlugs: databaseUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التوزيع وNoSQL والتشغيل والختامي (Distributed, NoSQL, Operations & Capstone): أمن وCAP ومستودعات وتوافر واختيار وعيادة",
      titleEn:
        "Distributed, NoSQL, Operations & Capstone: Security, CAP, Warehousing, Availability, Choice & Clinic",
      descriptionAr:
        "أمن أدوار وأقل امتياز وأمن صفوف ومعاملات مربوطة وتشفير وتدقيق، توزيع ونسخ وتجزئة وCAP ونصاب، نمذجة NoSQL بحسب الاستعلام وتضمين وإشارة، OLTP وOLAP ومخطط نجمي وETL، تشغيل بتوافر عالٍ وترحيلات ومراقبة، اختيار قاعدة بمعايير ومراجعة تصميم، ومشروع ختامي قاعدة عيادة متكاملة بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Role security, least privilege, row-level security, bound parameters, encryption, and audit; distribution, replication, sharding, CAP, and quorum; query-driven NoSQL modeling with embedding and referencing; OLTP, OLAP, star schema, and ETL; high-availability operations, migrations, and monitoring; criteria-based database choice and design review; and a complete clinic database capstone with a 100-point rubric and certificate.",
      lessonSlugs: databaseUnit3Lessons.map((l) => l.slug),
    },
  ],
  postgresql: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساس والنمذجة (Foundations & Modeling): معمارية وأنواع وقيود واستعلام وJSONB وبحث وتحليلات",
      titleEn:
        "Foundations & Modeling: Architecture, Types, Constraints, Querying, JSONB, Search & Analytics",
      descriptionAr:
        "معمارية عنقود وقاعدة ومخطط ودور وpsql وبناء قاعدة متجر، أنواع مال ووقت وهوية وUUID وأعمدة مولّدة ونطاقات، DDL وقيود إقصاء وسلوك حذف وترحيلات توسع وانكماش وفهارس متزامنة، استعلامات ILIKE وDISTINCT ON وRETURNING وUPSERT وLATERAL وتقاويم، JSONB ومصفوفات ونطاقات بقرارات معمارية، بحث نصي كامل موزون وtrigram عربي وإنجليزي، وطرق مادية وCTE ونوافذ وتجميع متعدد في مشروع تحليلات متسق الإجماليات.",
      descriptionEn:
        "Cluster, database, schema, and role architecture with psql and building a store database; money, time, identity, and UUID types with generated columns and domains; DDL, exclusion constraints, delete behavior, expand-contract migrations, and concurrent indexes; ILIKE, DISTINCT ON, RETURNING, UPSERT, LATERAL, and calendar querying; JSONB, arrays, and ranges with architectural decisions; weighted full-text and trigram Arabic and English search; and materialized views, CTEs, windows, and multi-level grouping in a consistent-totals analytics project.",
      lessonSlugs: postgresqlUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "الأداء والتزامن والمنطق (Performance, Concurrency & Logic): فهارس وEXPLAIN وMVCC وقفل وPL/pgSQL ومشغلات",
      titleEn:
        "Performance, Concurrency & Logic: Indexes, EXPLAIN, MVCC, Locking, PL/pgSQL & Triggers",
      descriptionAr:
        "فهارس B-tree مركبة وجزئية وتعبيرية ومغطية وتدقيق ميتة، أنواع GIN وGiST وBRIN وHash بعملية استعلام، EXPLAIN ومخطط وإحصاءات وخطأ تقدير وربط، MVCC ونسخ ميتة وVACUUM وAutovacuum وانتفاخ وتجميد معرفات، معاملات وعزل ولقطات وSSI وقفل صف وطابور SKIP LOCKED وجمود وإعادة محاولة، دوال وإجراءات PL/pgSQL وتقلب وأمان DEFINER، ومشغلات تدقيق وقيد مؤجل وLISTEN/NOTIFY.",
      descriptionEn:
        "Composite, partial, expression, and covering B-tree indexes with dead-index auditing; GIN, GiST, BRIN, and Hash types by query operation; EXPLAIN, planner, statistics, estimation error, and joins; MVCC, dead versions, VACUUM, autovacuum, bloat, and ID freezing; transactions, isolation, snapshots, SSI, row locking, SKIP LOCKED queues, deadlocks, and retry; PL/pgSQL functions and procedures with volatility and DEFINER safety; and audit triggers, deferred constraints, and LISTEN/NOTIFY.",
      lessonSlugs: postgresqlUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والأمن والإنتاج (Operations, Security & Production): RLS وTLS وPITR وتجاوز وتقسيم ومراقبة وختامي",
      titleEn:
        "Operations, Security & Production: RLS, TLS, PITR, Failover, Partitioning, Monitoring & Capstone",
      descriptionAr:
        "أدوار مالك وتطبيق وتقارير وصلاحيات وافتراضيات وRLS مستأجرين باختبار حسابين، pg_hba وTLS verify-full وSCRAM وأسرار ومعاملات مربوطة ضد حقن وتدقيق، نسخ منطقي وأساسية وWAL وPITR وتشفير خارج موقع وتمارين استعادة، نسخ متماثل فيزيائي ومنطقي وتأخر وفتحات وتجاوز فشل إجماع وعزل، تقسيم تصريحي وتقليم وPgBouncer وتوسع وتجزئة أخيرة، مراقبة pg_stat_statements وقفل وضبط ذاكرة وcheckpoint وترقيات وامتدادات، ومشروع ختامي متجر SaaS إنتاجي بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Owner, app, and reporting roles with privileges, defaults, and tenant RLS with two-account testing; pg_hba, TLS verify-full, SCRAM, secrets, bound parameters against injection, and auditing; logical and base backup with WAL PITR, encrypted offsite, and restore drills; physical and logical replication with lag, slots, and consensus fenced failover; declarative partitioning and pruning, PgBouncer, scaling, and last-resort sharding; pg_stat_statements monitoring, locks, memory and checkpoint tuning, upgrades, and extensions; and a production SaaS store capstone with a 100-point rubric and certificate.",
      lessonSlugs: postgresqlUnit3Lessons.map((l) => l.slug),
    },
  ],
  mongodb: [
    {
      id: "module-1",
      order: 1,
      titleAr:
        "الأساسيات والنمذجة (Foundations & Modeling): مستندات (Documents) وCRUD ونمذجة (Modeling) وتحقق (Validation)",
      titleEn: "Foundations & Modeling: Documents, CRUD, Modeling & Validation",
      descriptionAr:
        "عائلات NoSQL ونموذج المستند وBSON ومتى لا تستخدم MongoDB، إدخال وقراءة بمرشحات وإسقاط وفرز وترقيم صفحات بالمفتاح، تعديل ذري بعوامل وupsert وحذف محروس وbulkWrite، عوامل استعلام عميقة ومصفوفات و$elemMatch وغياب وNULL و$expr، نمذجة تضمين وإشارة ومرجع ممتد ومجموعة فرعية وحد 16MB، وأنماط مخطط متعدد الأشكال ودلو ومحسوب وتحقق $jsonSchema وإصدار مخطط.",
      descriptionEn:
        "NoSQL families, the document model, BSON, and when not to use MongoDB; insert and read with filters, projection, sorting, and keyset pagination; atomic operator updates, upsert, guarded deletes, and bulkWrite; deep query operators, arrays, $elemMatch, missing fields, NULL, and $expr; embed-versus-reference modeling, extended reference, subset pattern, and the 16MB limit; and polymorphic, bucket, and computed schema patterns with $jsonSchema validation and schema versioning.",
      lessonSlugs: mongodbUnit1Lessons.map((l) => l.slug),
    },
    {
      id: "module-2",
      order: 2,
      titleAr:
        "التجميع والفهارس والتطبيقات (Aggregation, Indexes & Apps): خط تجميع (Pipeline) وفهارس (Indexes) ومعاملات (Transactions) وNode.js",
      titleEn:
        "Aggregation, Indexes & Apps: Pipeline, Indexes, Transactions & Node.js",
      descriptionAr:
        "خط تجميع بمراحل $match و$group و$project و$unwind وعدّادات شرطية، ربط $lookup وواجهات $facet ودلاء وتعابير تاريخ ونوافذ وحفظ تقارير $merge، فهارس مركّبة بقاعدة ESR وقراءة explain واستعلام مغطى، فهارس متخصصة فريدة ومتعددة مفاتيح ونصية وجغرافية وTTL وجزئية، معاملات متعددة المستندات ومخاوف قراءة وكتابة واتساق سببي، وتكامل Node.js وMongoose ومنع حقن NoSQL.",
      descriptionEn:
        "The aggregation pipeline with $match, $group, $project, $unwind, and conditional counters; $lookup joins, $facet views, buckets, date expressions, window functions, and $merge saved reports; compound indexes with the ESR rule, explain reading, and covered queries; specialized unique, multikey, text, geospatial, TTL, and partial indexes; multi-document transactions with read/write concerns and causal consistency; and Node.js and Mongoose integration with NoSQL injection prevention.",
      lessonSlugs: mongodbUnit2Lessons.map((l) => l.slug),
    },
    {
      id: "module-3",
      order: 3,
      titleAr:
        "التشغيل والتوسّع والختامي (Operations, Scale & Capstone): نسخ (Replication) وتجزئة (Sharding) وأمن (Security) ومشروع إنتاجي",
      titleEn:
        "Operations, Scale & Capstone: Replication, Sharding, Security & Production Project",
      descriptionAr:
        "مجموعات نسخ وانتخاب وسجل عمليات وتفضيلات قراءة وحماية من تراجع، تجزئة ومفتاح تجزئة وقطع وموازن واستعلام موجه ومبعثر ونقاط ساخنة، أمن مصادقة وRBAC أقل امتياز وTLS وتشفير حقول وحقن بعمق، نسخ احتياطي واستعادة نقطة زمنية مجربة ومراقبة وبروفايلر وخطة حادث، منظومة Atlas بحث ومتجهات وتدفقات تغيير وترحيل من SQL، ومشروع ختامي طبقة بيانات متجر إنتاجية بروبرك 100 نقطة وشهادة.",
      descriptionEn:
        "Replica sets, elections, oplog, read preferences, and rollback protection; sharding, shard keys, chunks, balancing, targeted versus scatter queries, and hot spots; authentication, least-privilege RBAC, TLS, field encryption, and injection in depth; backup, tested point-in-time restore, monitoring, profiler, and incident planning; the Atlas ecosystem of Search, vectors, change streams, and SQL migration; and a production store data-layer capstone with a 100-point rubric and certificate.",
      lessonSlugs: mongodbUnit3Lessons.map((l) => l.slug),
    },
  ],
};

export function getCourseLessonsSummary(
  courseSlug: string,
): CourseLessonSummary[] {
  if (courseSlug === "html") {
    return htmlLessons.map((lesson) => ({
      slug: lesson.slug,
      titleAr: lesson.title.ar,
      titleEn: lesson.title.en,
      duration: lesson.duration,
      quiz: lesson.quiz ?? [],
    }));
  }

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return [];

  return course.lessons.map((lesson) => ({
    slug: lesson.slug,
    titleAr: lesson.titleAr,
    titleEn: lesson.titleEn,
    duration: lesson.duration,
    quiz: lesson.quiz,
  }));
}

export function getCourseModules(courseSlug: string): CourseModule[] {
  const predefined = MODULES_BY_COURSE[courseSlug];
  if (predefined) return predefined;

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return [];

  return [
    {
      id: "module-1",
      order: 1,
      titleAr: course.titleAr,
      titleEn: course.titleEn,
      descriptionAr: course.descriptionAr,
      descriptionEn: course.descriptionEn,
      lessonSlugs: course.lessons.map((lesson) => lesson.slug),
    },
  ];
}

export function getModuleForLesson(
  courseSlug: string,
  lessonSlug: string,
): {
  module: CourseModule;
  moduleIndex: number;
  lessonOrderInModule: number;
} | null {
  const modules = getCourseModules(courseSlug);
  for (let i = 0; i < modules.length; i += 1) {
    const mod = modules[i];
    const idx = mod.lessonSlugs.indexOf(lessonSlug);
    if (idx !== -1) {
      return { module: mod, moduleIndex: i, lessonOrderInModule: idx + 1 };
    }
  }
  return null;
}

/**
 * Picks quiz questions in round-robin order across a set of lessons
 * so every lesson in the module is fairly represented in the exam.
 */
function sampleRoundRobin(
  lessons: CourseLessonSummary[],
  maxQuestions: number,
): LessonQuizQuestion[] {
  const selected: LessonQuizQuestion[] = [];
  const maxDepth = Math.max(0, ...lessons.map((l) => l.quiz.length));

  for (
    let depth = 0;
    depth < maxDepth && selected.length < maxQuestions;
    depth += 1
  ) {
    for (const lesson of lessons) {
      const q = lesson.quiz[depth];
      if (q) {
        selected.push(q);
        if (selected.length >= maxQuestions) break;
      }
    }
  }

  return selected;
}

export function buildModuleExamQuestions(
  courseSlug: string,
  moduleId: string,
  maxQuestions = 12,
): LessonQuizQuestion[] {
  const modules = getCourseModules(courseSlug);
  const mod = modules.find((item) => item.id === moduleId);
  if (!mod) return [];

  const allLessons = getCourseLessonsSummary(courseSlug);
  const bySlug = new Map(allLessons.map((lesson) => [lesson.slug, lesson]));
  const moduleLessons = mod.lessonSlugs
    .map((slug) => bySlug.get(slug))
    .filter((lesson): lesson is CourseLessonSummary => Boolean(lesson));

  return sampleRoundRobin(moduleLessons, maxQuestions);
}

export function buildFinalExamQuestions(
  courseSlug: string,
  maxQuestions = 20,
): LessonQuizQuestion[] {
  const modules = getCourseModules(courseSlug);
  const allLessons = getCourseLessonsSummary(courseSlug);
  const bySlug = new Map(allLessons.map((lesson) => [lesson.slug, lesson]));

  const perModuleTarget = Math.max(
    1,
    Math.ceil(maxQuestions / Math.max(1, modules.length)),
  );
  const pool: LessonQuizQuestion[] = [];

  for (const mod of modules) {
    const modLessons = mod.lessonSlugs
      .map((slug) => bySlug.get(slug))
      .filter((lesson): lesson is CourseLessonSummary => Boolean(lesson));
    pool.push(...sampleRoundRobin(modLessons, perModuleTarget));
  }

  return pool.slice(0, maxQuestions);
}

export function getCourseMeta(courseSlug: string): {
  slug: string;
  code: string;
  titleAr: string;
  titleEn: string;
} | null {
  if (courseSlug === "html") {
    return {
      slug: "html",
      code: "HTML",
      titleAr: "تعلم HTML",
      titleEn: "Learn HTML",
    };
  }

  const course = courseCatalog.find((item) => item.slug === courseSlug);
  if (!course) return null;

  return {
    slug: course.slug,
    code: course.code,
    titleAr: course.titleAr,
    titleEn: course.titleEn,
  };
}
