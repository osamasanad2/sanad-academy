import type { Course, CourseLesson } from "@/data/course-types";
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
import { ccnpUnit1Lessons } from "@/data/courses/ccnp/unit-1-enterprise-switching";
import { ccnpUnit2Lessons } from "@/data/courses/ccnp/unit-2-advanced-routing";
import { ccnpUnit3Lessons } from "@/data/courses/ccnp/unit-3-wan-security-qos";
import { ccnpUnit4Lessons } from "@/data/courses/ccnp/unit-4-automation-operations-capstone";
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
import { databaseUnit1Lessons } from "@/data/courses/database-fundamentals/unit-1-modeling-relational-theory";
import { databaseUnit2Lessons } from "@/data/courses/database-fundamentals/unit-2-storage-query-transactions";
import { databaseUnit3Lessons } from "@/data/courses/database-fundamentals/unit-3-distributed-nosql-operations-capstone";
import { postgresqlUnit1Lessons } from "@/data/courses/postgresql/unit-1-foundations-modeling";
import { postgresqlUnit2Lessons } from "@/data/courses/postgresql/unit-2-performance-concurrency";
import { postgresqlUnit3Lessons } from "@/data/courses/postgresql/unit-3-operations-production";
import { mongodbUnit1Lessons } from "@/data/courses/mongodb/unit-1-foundations-modeling";
import { mongodbUnit2Lessons } from "@/data/courses/mongodb/unit-2-aggregation-indexes-apps";
import { mongodbUnit3Lessons } from "@/data/courses/mongodb/unit-3-operations-scale-capstone";

export type { Course, CourseLesson };

export const courseCatalog: Course[] = [
  {
    slug: "css",
    code: "CSS",
    playgroundMode: "html",
    languageLabel: "HTML / CSS",
    titleAr: "تعلم CSS",
    titleEn: "Learn CSS",
    descriptionAr:
      "أتقن تنسيق الصفحات والتخطيط والاستجابة من الأساسيات إلى الأنماط المتقدمة.",
    descriptionEn:
      "Master styling, layout, and responsive design from fundamentals to advanced patterns.",
    levelAr: "مبتدئ إلى متقدم · بعد HTML",
    levelEn: "Beginner to advanced · after HTML",
    roadmapAr: [
      "أساسيات CSS والمحددات والصندوق",
      "التتالي والأحجام والخلفيات والجداول",
      "الطبقات والاتجاهات والطباعة والسمات",
      "الحاويات والحركة والأداء والإتاحة والمشروع الختامي",
    ],
    roadmapEn: [
      "CSS fundamentals, selectors, and box model",
      "Cascade, sizing, backgrounds, and tables",
      "Layers, writing modes, typography, and themes",
      "Containers, motion, performance, a11y, and capstone",
    ],
    lessons: [
      ...cssUnit1Lessons,
      ...cssUnit2Lessons,
      ...cssUnit3Lessons,
      ...cssUnit4Lessons,
    ],
  },
  {
    slug: "javascript",
    code: "JS",
    playgroundMode: "javascript",
    languageLabel: "JavaScript",
    titleAr: "تعلم JavaScript",
    titleEn: "Learn JavaScript",
    descriptionAr:
      "مسار جامعي شامل في JavaScript من محرك التنفيذ والأنواع والإغلاقات إلى هياكل البيانات وDOM والأمان والتزامن والأداء والمشروع الختامي.",
    descriptionEn:
      "Complete JavaScript textbook track: execution model, closures, data structures, DOM & security, async concurrency, ES modules, performance, and capstone.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "الأساسيات ومحرك التنفيذ والدوال والإغلاقات والنماذج الأولية",
      "المصفوفات والكائنات و`Map`/`Set` والمولّدات ومعالجة الأخطاء",
      "DOM وتفويض الأحداث والنماذج والتخزين و`fetch` وأمن الواجهة",
      "حلقة الأحداث والوعود و`async/await` ووحدات ES والأداء والمشروع الختامي",
    ],
    roadmapEn: [
      "Execution model, types, closures, `this`, and prototypes",
      "Arrays, objects, `Map`/`Set`, generators, and error handling",
      "DOM, events, forms, storage, `fetch`, and frontend security",
      "Event loop, Promises, `async/await`, ES modules, performance, and capstone",
    ],
    lessons: [
      ...jsUnit1Lessons,
      ...jsUnit2Lessons,
      ...jsUnit3Lessons,
      ...jsUnit4Lessons,
    ],
  },
  {
    slug: "react",
    code: "React",
    playgroundMode: "readonly",
    languageLabel: "React (JSX)",
    titleAr: "React للتطبيقات",
    titleEn: "React applications",
    descriptionAr:
      "مسار جامعي شامل في React 19 من Fiber وJSX والحالة والـHooks وActions إلى Server Components وSuspense والأداء والأمان والمشروع الختامي.",
    descriptionEn:
      "Complete React 19 textbook track: Fiber & JSX, immutable state, Hooks & Actions, Server Components, Suspense, performance, security, and capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "النموذج الذهني وFiber وJSX وProps و`useState` والنماذج",
      "قواعد الـHooks و`useEffect` و`useRef` و`useReducer`/`useContext` وReact 19 Actions",
      "Server vs Client Components و`Suspense` والتوجيه والأداء والاختبار والأمان والمشروع الختامي",
    ],
    roadmapEn: [
      "Mental model, Fiber, JSX, props, `useState`, and forms",
      "Rules of Hooks, `useEffect`, `useRef`, `useReducer`/`useContext`, and React 19 Actions",
      "Server vs. Client Components, `Suspense`, routing, performance, testing, security, and capstone",
    ],
    lessons: [...reactUnit1Lessons, ...reactUnit2Lessons, ...reactUnit3Lessons],
  },
  {
    slug: "angular",
    code: "Ng",
    playgroundMode: "readonly",
    languageLabel: "Angular (TypeScript)",
    titleAr: "Angular للمؤسسات",
    titleEn: "Angular for applications",
    descriptionAr:
      "مسار جامعي شامل في Angular 19 من TypeScript والمكوّنات المستقلة وSignals إلى DI والنماذج التفاعلية والتوجيه وRxJS و`@defer` وSSR والاختبار والأمان والمشروع الختامي.",
    descriptionEn:
      "Complete Angular 19 textbook track: TypeScript, standalone components, Signals, DI, Reactive Forms, routing, RxJS, `@defer`, SSR, testing, security, and capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب TypeScript",
    levelEn: "Intermediate to advanced · requires TypeScript",
    roadmapAr: [
      "TypeScript والمكوّنات المستقلة وControl Flow وSignals",
      "الخدمات وDI وReactive Forms والتوجيه وRxJS و`HttpClient`",
      "الأداء و`@defer` وSSR والاختبار والأمان ومعمارية التطبيق والمشروع الختامي",
    ],
    roadmapEn: [
      "TypeScript, standalone components, control flow, and Signals",
      "Services & DI, Reactive Forms, routing, RxJS interop, and `HttpClient`",
      "Performance, `@defer`, SSR, testing, security, architecture, and capstone",
    ],
    lessons: [
      ...angularUnit1Lessons,
      ...angularUnit2Lessons,
      ...angularUnit3Lessons,
    ],
  },
  {
    slug: "python",
    code: "PY",
    playgroundMode: "readonly",
    languageLabel: "Python 3",
    titleAr: "Python للمبتدئين",
    titleEn: "Python fundamentals",
    descriptionAr:
      "مسار جامعي شامل في Python 3.12+ من الأساسيات وهياكل البيانات وOOP والمولّدات إلى `typing` و`pytest` و`asyncio` و`sqlite3` والأمن والمشروع الختامي.",
    descriptionEn:
      "Complete Python 3.12+ textbook track: foundations, data structures, OOP, generators, modern typing, `pytest`, `asyncio`, `sqlite3`, security, and capstone.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "نموذج التنفيذ والأنواع والتحكم بالتدفّق والدوال وهياكل البيانات",
      "البرمجة الكائنية والوحدات والملفات والاستثناءات والمولّدات والمزخرفات",
      "`typing` الحديث و`pytest` و`asyncio` و`sqlite3` والأمن والأداء والمشروع الختامي",
    ],
    roadmapEn: [
      "Execution model, types, control flow, functions, and data structures",
      "OOP, modules, files, exceptions, generators, and decorators",
      "Modern typing, `pytest`, `asyncio`, `sqlite3`, security, performance, and capstone",
    ],
    lessons: [
      ...pythonUnit1Lessons,
      ...pythonUnit2Lessons,
      ...pythonUnit3Lessons,
    ],
  },
  {
    slug: "java",
    code: "JAVA",
    playgroundMode: "readonly",
    languageLabel: "Java",
    titleAr: "Java 21 للأنظمة والتطبيقات",
    titleEn: "Java 21 for systems & apps",
    descriptionAr:
      "مسار جامعي شامل في Java 21 LTS من بنية JVM والأنواع ومطابقة الأنماط والبرمجة الكائنية والسجلات إلى المجموعات وStreams والتزامن والاختبارات.",
    descriptionEn:
      "A comprehensive university-level Java 21 LTS track from JVM internals, types, pattern matching, OOP, and records to collections, streams, concurrency, and testing.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "JVM والأنواع والتحكم في التدفق",
      "الدوال والمصفوفات ونظام النصوص",
      "البرمجة الكائنية والوراثة والأنواع المختومة",
      "السجلات والتعدادات والاستثناءات",
      "Collections وGenerics وStreams",
      "Optional وNIO.2 والتاريخ والوقت",
      "التزامن والخيوط الافتراضية وJVM والأداء",
      "HTTP Client وJDBC والأمن وJUnit 5 والمشروع الختامي",
    ],
    roadmapEn: [
      "JVM, types, and control flow",
      "Methods, arrays, and String internals",
      "OOP, inheritance, and sealed types",
      "Records, enums, and exceptions",
      "Collections, Generics, and Streams",
      "Optional, NIO.2, and java.time",
      "Concurrency, virtual threads, JVM, and profiling",
      "HttpClient, JDBC security, JUnit 5, and capstone",
    ],
    lessons: [...javaUnit1Lessons, ...javaUnit2Lessons, ...javaUnit3Lessons],
  },
  {
    slug: "typescript",
    code: "TS",
    playgroundMode: "readonly",
    languageLabel: "TypeScript",
    titleAr: "TypeScript 5 للتطبيقات الحديثة",
    titleEn: "TypeScript 5 for modern apps",
    descriptionAr:
      "مسار جامعي شامل في TypeScript 5 من `tsconfig.json` والأنواع الأساسية وتضييق النوع والواجهات والأصناف وGenerics إلى الأنواع الشرطية وUtility Types والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level TypeScript 5 track from `tsconfig.json`, core types, narrowing, interfaces, classes, and generics to conditional types, utility types, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "`tsconfig.json` والأنواع الأساسية و`unknown`",
      "الاتحادات وتضييق النوع والواجهات",
      "الدوال والأصناف وحقول `#private` وGenerics",
      "الأنواع المساعدة وMapped والشرطية و`infer`",
      "القوالب النصية والوحدات و`.d.ts` و`as const`",
      "التحقق وقت التشغيل وأمن الأنواع",
      "React وNext.js وNode.js وعقود OpenAPI",
      "Vitest وProject References والمشروع الختامي",
    ],
    roadmapEn: [
      "`tsconfig.json`, primitives, and `unknown`",
      "Unions, narrowing, and interfaces",
      "Functions, classes, `#private` fields, and generics",
      "Utility, mapped, conditional types, and `infer`",
      "Template literals, modules, `.d.ts`, and `as const`",
      "Runtime validation and type security",
      "React, Next.js, Node.js, and OpenAPI contracts",
      "Vitest, Project References, and capstone",
    ],
    lessons: [...tsUnit1Lessons, ...tsUnit2Lessons, ...tsUnit3Lessons],
  },
  {
    slug: "vue",
    code: "VUE",
    playgroundMode: "readonly",
    languageLabel: "Vue 3",
    titleAr: "Vue 3 لبناء التطبيقات الحديثة",
    titleEn: "Vue 3 for modern web apps",
    descriptionAr:
      "مسار جامعي شامل في Vue 3.5+ بـComposition API وTypeScript من ملفات SFC ونظام التفاعلية والتوجيهات والمكوّنات وComposables إلى Vue Router وPinia والاختبار والأمان والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Vue 3.5+ track with Composition API and TypeScript, from SFCs, reactivity, directives, components, and composables to Vue Router, Pinia, testing, security, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب HTML وCSS وJavaScript",
    levelEn: "Intermediate to advanced · requires HTML, CSS & JavaScript",
    roadmapAr: [
      "إعداد Vue 3 وSFC ونظام التفاعلية `ref`/`reactive`",
      "القوالب والتوجيهات و`v-model` و`computed`/`watch`",
      "المكوّنات و`Slots` ودورة الحياة و`Composables`",
      "Vue Router وPinia وإدارة الحالة",
      "النماذج وHTTP و`Teleport` و`i18n` و`RTL`",
      "الأداء وSSR وVitest والأمان",
      "معمارية المشاريع وVite والمشروع الختامي",
    ],
    roadmapEn: [
      "Vue 3 setup, SFCs, and `ref`/`reactive` reactivity",
      "Templates, directives, `v-model`, and `computed`/`watch`",
      "Components, slots, lifecycle, and composables",
      "Vue Router and Pinia state management",
      "Forms, HTTP, `Teleport`, `i18n`, and `RTL`",
      "Performance, SSR, Vitest, and security",
      "Feature architecture, Vite builds, and capstone",
    ],
    lessons: [...vueUnit1Lessons, ...vueUnit2Lessons, ...vueUnit3Lessons],
  },
  {
    slug: "nextjs",
    code: "NEXT",
    playgroundMode: "readonly",
    languageLabel: "Next.js",
    titleAr: "Next.js App Router للإنتاج",
    titleEn: "Next.js App Router for production",
    descriptionAr:
      "مسار جامعي شامل في Next.js 15/16 App Router من Server/Client Components والتوجيه والتخزين المؤقت وRoute Handlers إلى Server Actions والمصادقة والتدويل والأداء والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Next.js 15/16 App Router track from Server/Client Components, routing, caching, and Route Handlers to Server Actions, auth, i18n, performance, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب React",
    levelEn: "Intermediate to advanced · requires React",
    roadmapAr: [
      "معمارية App Router وServer/Client Components",
      "التوجيه الديناميكي وLayouts وStreaming",
      "جلب البيانات والتخزين المؤقت وMetadata وRoute Handlers",
      "Server Actions وMiddleware وDAL والمصادقة",
      "التدويل i18n وParallel Routes وSSG/ISR وقواعد البيانات",
      "الأداء وCSP والأمن والاختبار والمراقبة",
      "Monorepo وDocker وGitHub Pages والمشروع الختامي",
    ],
    roadmapEn: [
      "App Router architecture and Server/Client Components",
      "Dynamic routes, layouts, and streaming boundaries",
      "Data fetching, caching, Metadata, and Route Handlers",
      "Server Actions, Middleware, DAL, and authentication",
      "i18n/RTL, parallel routes, SSG/ISR, and databases",
      "Performance, CSP security, testing, and observability",
      "Monorepo, Docker/GitHub Pages deployment, and capstone",
    ],
    lessons: [
      ...nextjsUnit1Lessons,
      ...nextjsUnit2Lessons,
      ...nextjsUnit3Lessons,
    ],
  },
  {
    slug: "nodejs",
    code: "NODE",
    playgroundMode: "readonly",
    languageLabel: "Node.js",
    titleAr: "Node.js 22 LTS للأنظمة الخلفية",
    titleEn: "Node.js 22 LTS backend engineering",
    descriptionAr:
      "مسار جامعي شامل في Node.js 22 LTS من حلقة الأحداث وlibuv وESM ونظام الملفات وStreams وخوادم HTTP إلى REST APIs وقواعد البيانات والمصادقة والأمان والأداء والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Node.js 22 LTS track from the Event Loop, libuv, ESM, fs/promises, Streams, and HTTP servers to REST APIs, databases, auth, security, performance, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب JavaScript",
    levelEn: "Intermediate to advanced · requires JavaScript",
    roadmapAr: [
      "معمارية Node.js وحلقة الأحداث وESM",
      "نظام الملفات و`Buffer` والتدفقات `Streams` و`pipeline`",
      "`EventEmitter` وخادم `node:http` والعمليات الفرعية الآمنة",
      "واجهات REST وPostgreSQL والمصادقة والتشفير `node:crypto`",
      "التخزين المؤقت بـRedis والمهام الخلفية وتحصين الخوادم",
      "الاختبار بـ`node:test` واختبار التكامل وقابلية المراقبة وقياس الأداء",
      "`Worker Threads` والتوسّع والنشر الإنتاجي والمشروع الختامي",
    ],
    roadmapEn: [
      "Node.js architecture, Event Loop, and ESM modules",
      "File system, `Buffer`, Streams, and `pipeline`",
      "`EventEmitter`, `node:http` servers, and safe child processes",
      "REST APIs, PostgreSQL, sessions/CSRF, and `node:crypto`",
      "Redis caching/rate limiting, background jobs, and hardening",
      "Testing with `node:test`, integration tests, observability, and profiling",
      "Worker Threads, scaling, production deployment, and capstone",
    ],
    lessons: [
      ...nodejsUnit1Lessons,
      ...nodejsUnit2Lessons,
      ...nodejsUnit3Lessons,
    ],
  },
  {
    slug: "django",
    code: "DJANGO",
    playgroundMode: "readonly",
    languageLabel: "Django 5 / Python",
    titleAr: "Django 5.x لتطوير الويب الخلفي",
    titleEn: "Django 5.x backend web development",
    descriptionAr:
      "مسار جامعي شامل في Django 5.x من معمارية `MVT` والإعدادات والبيئات والروابط والعروض والقوالب إلى النماذج والهجرات و`ORM` والإدارة والنماذج والتحقق، ثم المصادقة والجلسات وواجهات Django Ninja البرمجية و`OpenAPI` والاختبار والأمان والنشر والمشروع الختامي.",
    descriptionEn:
      "A comprehensive university-level Django 5.x track from MVT architecture, settings, environments, URLs, views, and templates to models, migrations, the ORM, admin, forms, and validation, then authentication, sessions, Django Ninja APIs, OpenAPI, testing, security, deployment, and a capstone.",
    levelAr: "متوسط إلى متقدم · يتطلب Python",
    levelEn: "Intermediate to advanced · requires Python",
    roadmapAr: [
      "معمارية `MVT` والإعدادات والبيئات وبنية التطبيقات",
      "الروابط والعروض والقوالب والملفات الثابتة",
      "النماذج والهجرات واستعلامات `ORM` والإدارة والنماذج والتحقق",
      "المصادقة والجلسات والصلاحيات والعروض الأصنافية وORM المتقدم وتحصين الأمان",
      "واجهات Django Ninja و`OpenAPI` والاختبار والمهام الخلفية والنشر الإنتاجي والمراقبة",
      "المشروع الختامي: باك إند إنتاجي متكامل بـDjango وDjango Ninja",
    ],
    roadmapEn: [
      "MVT architecture, settings, environments, and app structure",
      "URL routing, views, templates, and static files",
      "Models, migrations, ORM queries, admin, forms, and validation",
      "Authentication, sessions, permissions, class-based views, advanced ORM, and security hardening",
      "Django Ninja APIs, OpenAPI, testing, background tasks, production deployment, and observability",
      "Capstone: a production-grade Django and Django Ninja backend",
    ],
    lessons: [
      ...djangoUnit1Lessons,
      ...djangoUnit2Lessons,
      ...djangoUnit3Lessons,
    ],
  },
  {
    slug: "rest-openapi",
    code: "API",
    playgroundMode: "readonly",
    languageLabel: "REST / OpenAPI 3.1",
    titleAr: "واجهات REST وعقود OpenAPI 3.1",
    titleEn: "REST APIs and OpenAPI 3.1 contracts",
    descriptionAr:
      "مسار جامعي في حرفة تصميم واجهات REST وعقود OpenAPI 3.1 بمعزل عن أي إطار: دلالات HTTP والموارد والروابط والمناهج ورموز الحالة والترويسات ونموذج الأخطاء RFC 9457، ثم كتابة العقد والمخططات والمكونات والمصادقة والتحقق وتوليد الشيفرة واختبار العقد، وصولًا إلى واجهات إنتاجية آمنة بمصادقة OAuth2 وتحديد معدل وتخزين مؤقت وعدم تكرار وWebhooks ومراقبة ومشروع ختامي. موقعه في المسار الموجّه: تخصص واجهات برمجية بعد JavaScript أو TypeScript وكورس خلفي مثل Node.js أو Django.",
    descriptionEn:
      "A university-level track in the craft of REST API design and OpenAPI 3.1 contracts, framework-agnostically: HTTP semantics, resources and URIs, methods and status codes, headers, and the RFC 9457 error model, then contract writing, schemas and components, security schemes, validation, code generation, and contract testing, through to secure production APIs with OAuth2, rate limiting, caching, idempotency, webhooks, observability, and a capstone. Guided-path placement: an API specialization after JavaScript or TypeScript and a backend course such as Node.js or Django.",
    levelAr: "متوسط إلى متقدم · يتطلب لغة خلفية",
    levelEn: "Intermediate to advanced · requires a backend language",
    roadmapAr: [
      "دلالات HTTP وأسلوب REST المعماري وتصميم الموارد والروابط",
      "المناهج ورموز الحالة والترويسات والتفاوض على المحتوى وتصميم الطلب والاستجابة",
      "نموذج الأخطاء RFC 9457 والإصدارات والترقيم والترشيح والفرز",
      "تشريح مستند OpenAPI 3.1 والمخططات والمكونات وإعادة الاستخدام",
      "المعاملات وأجسام الطلب والاستجابات وأنواع الوسائط ومخططات الأمان",
      "الأمثلة والتحقق والفحص وتوليد الشيفرة واختبار العقد والمحاكاة",
      "المصادقة OAuth2 وJWT وتحديد المعدل والتخزين المؤقت وعدم التكرار وWebhooks",
      "المراقبة ودورة حياة الواجهة وإهمال الإصدارات وتحصين OWASP والمشروع الختامي",
    ],
    roadmapEn: [
      "HTTP semantics, the REST architectural style, and resource/URI design",
      "Methods, status codes, headers, content negotiation, and request/response design",
      "The RFC 9457 error model, versioning, pagination, filtering, and sorting",
      "OpenAPI 3.1 document anatomy, schemas, components, and reuse",
      "Parameters, request bodies, responses, media types, and security schemes",
      "Examples, validation, linting, code generation, contract testing, and mocking",
      "OAuth2/JWT authentication, rate limiting, caching, idempotency, and webhooks",
      "Observability, API lifecycle and deprecation, OWASP hardening, and the capstone",
    ],
    lessons: [
      ...restOpenapiUnit1Lessons,
      ...restOpenapiUnit2Lessons,
      ...restOpenapiUnit3Lessons,
    ],
  },
  {
    slug: "flutter",
    code: "Flutter",
    playgroundMode: "readonly",
    languageLabel: "Flutter / Dart",
    titleAr: "تطوير تطبيقات الهاتف بـFlutter وDart",
    titleEn: "Mobile development with Flutter and Dart",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات الهاتف بـFlutter وDart من الأساس إلى الإنتاج: لغة Dart وشجرة الودجت والتخطيط والقيود وMaterial 3 والقوائم والنماذج والتنقل، ثم إدارة الحالة والبرمجة غير المتزامنة وHTTP وJSON والتخزين المحلي وFirebase والاختبارات، وصولًا إلى الرسوم المتحركة والقنوات الأصلية والأداء والنكهات وCI/CD والنشر على المتاجر والإتاحة وRTL ومشروع ختامي إنتاجي. موقعه في المسار الموجّه: تخصص تطبيقات هاتف بعد كورس برمجة أول مثل JavaScript أو Python، ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات.",
    descriptionEn:
      "A university-level track in mobile development with Flutter and Dart, from foundations to production: the Dart language, the widget tree, layout and constraints, Material 3, lists and forms, and navigation, then state management, async programming, HTTP and JSON, local persistence, Firebase, and testing, through to animations, platform channels, performance, flavors, CI/CD and store release, accessibility and RTL, and a production capstone. Guided-path placement: a mobile specialization after a first programming course such as JavaScript or Python, with the REST/OpenAPI course recommended before the data unit.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "أساسيات Dart: الأمان من null والثوابت والمجموعات والأصناف والأنماط",
      "شجرة الودجت ودورة حياة الحالة والتخطيط والقيود والفيض",
      "Material 3 والسمات والقوائم والنماذج والتنقل والتوجيه",
      "إدارة الحالة: Provider وRiverpod وBloc وقرار الاختيار",
      "البرمجة غير المتزامنة وHTTP وJSON والنماذج والتخزين المحلي",
      "Firebase والاختبارات الوحدوية والودجت ومشروع الوحدة",
      "الرسوم المتحركة والرسم المخصص والقنوات الأصلية والأذونات",
      "الأداء والنكهات وCI/CD والنشر على المتاجر والإتاحة وRTL والمشروع الختامي",
    ],
    roadmapEn: [
      "Dart essentials: null safety, constants, collections, classes, and patterns",
      "The widget tree, state lifecycle, layout, constraints, and overflow",
      "Material 3 theming, lists, forms, navigation, and routing",
      "State management: Provider, Riverpod, Bloc, and the decision",
      "Async programming, HTTP and JSON models, and local persistence",
      "Firebase, unit and widget testing, and the unit project",
      "Animations, custom painters, platform channels, and permissions",
      "Performance, flavors, CI/CD, store release, accessibility, RTL, and the capstone",
    ],
    lessons: [
      ...flutterUnit1Lessons,
      ...flutterUnit2Lessons,
      ...flutterUnit3Lessons,
    ],
  },
  {
    slug: "react-native",
    code: "React Native",
    playgroundMode: "readonly",
    languageLabel: "React Native / Expo / TypeScript",
    titleAr: "تطوير تطبيقات الهاتف بـReact Native وExpo",
    titleEn: "Mobile development with React Native and Expo",
    descriptionAr:
      "مسار جامعي في تطوير تطبيقات الهاتف بـReact Native وExpo وTypeScript من الأساس إلى الإنتاج: النموذج الذهني والمعمارية الجديدة (Fabric وTurboModules وHermes)، قرار Expo مقابل bare، المكونات الأساسية وStyleSheet وFlexbox والقوائم والنماذج والتنقل، ثم إدارة الحالة والشبكات والتخزين والمصادقة والوحدات الأصلية والاختبارات والمزامنة دون اتصال، وصولًا إلى الرسوم المتحركة والأذونات والأداء وEAS والتحديثات الهوائية والنشر على المتاجر والإتاحة وRTL ومشروع ختامي إنتاجي. موقعه في المسار الموجّه: تخصص تطبيقات هاتف بعد كورسَي React وTypeScript، مع مقارنة صادقة بمسار Flutter دون تكراره، ويُفضّل كورس REST/OpenAPI قبل وحدة البيانات.",
    descriptionEn:
      "A university-level track in mobile development with React Native, Expo, and TypeScript, from foundations to production: the mental model and New Architecture (Fabric, TurboModules, Hermes), the Expo-versus-bare decision, core components, StyleSheet and Flexbox, lists, forms, and navigation, then state management, networking, storage, authentication, native modules, testing, and offline sync, through to animations, permissions, performance, EAS and over-the-air updates, store release, accessibility and RTL, and a production capstone. Guided-path placement: a mobile specialization after the React and TypeScript courses, with an honest comparison to the Flutter track without duplicating it, and the REST/OpenAPI course recommended before the data unit.",
    levelAr: "متوسط إلى متقدم · يتطلب React وTypeScript",
    levelEn: "Intermediate to advanced · requires React & TypeScript",
    roadmapAr: [
      "النموذج الذهني: لا DOM، عروض أصلية، والمعمارية الجديدة وHermes",
      "قرار Expo مقابل bare والمكونات الأساسية وStyleSheet وFlexbox",
      "القوائم الافتراضية والنماذج ولوحة المفاتيح والتنقل ومشروع الوحدة",
      "إدارة الحالة: Context وZustand وRedux Toolkit وTanStack Query",
      "الشبكات والتخزين MMKV وSQLite والمصادقة الآمنة والوحدات الأصلية",
      "الاختبارات Jest وRNTL والمزامنة دون اتصال ومشروع الوحدة",
      "الرسوم المتحركة Reanimated والأذونات والأداء والتنميط",
      "EAS والتحديثات الهوائية والنشر على المتاجر والإتاحة وRTL والمشروع الختامي",
    ],
    roadmapEn: [
      "The mental model: no DOM, native views, the New Architecture, and Hermes",
      "The Expo-versus-bare decision, core components, StyleSheet, and Flexbox",
      "Virtualized lists, forms and keyboard, navigation, and the unit project",
      "State management: Context, Zustand, Redux Toolkit, and TanStack Query",
      "Networking, MMKV and SQLite storage, secure authentication, and native modules",
      "Jest and RNTL testing, offline sync, and the unit project",
      "Reanimated animations, permissions, performance, and profiling",
      "EAS, over-the-air updates, store release, accessibility, RTL, and the capstone",
    ],
    lessons: [
      ...reactNativeUnit1Lessons,
      ...reactNativeUnit2Lessons,
      ...reactNativeUnit3Lessons,
    ],
  },
  {
    slug: "git-github",
    code: "Git",
    playgroundMode: "readonly",
    languageLabel: "Git / GitHub",
    titleAr: "Git وGitHub: التحكم بالإصدارات والعمل الجماعي الاحترافي",
    titleEn: "Git and GitHub: Version Control and Professional Teamwork",
    descriptionAr:
      "مسار جامعي في Git وGitHub من النموذج الذهني إلى الإنتاج: الكائنات واللقطات والمناطق الثلاث، الإعداد و.gitignore، منطقة التجهيز والكوميتات الذرية، فحص التاريخ، التفرع والدمج، التراجع الآمن، ثم الريموتات وطلبات السحب والمراجعات وحل التعارضات وإعادة الأساس وGitHub Actions والقضايا والإصدارات، وصولًا إلى استرداد reflog والمستودعات الكبيرة والأمن والأسرار والتوقيع وسير العمل والمساهمة مفتوحة المصدر والأتمتة ومشروع ختامي لمستودع فريق بمعايير إنتاجية. موقعه في المسار الموجّه: مهارة أساسية مبكرة بعد أساسيات HTML وCSS وJavaScript وقبل أي مشروع جماعي، وترافق كل كورس لاحق في المنصة.",
    descriptionEn:
      "A university-level track in Git and GitHub from the mental model to production: objects, snapshots and the three areas, setup and .gitignore, the staging area and atomic commits, history inspection, branching and merging, safe undoing, then remotes, pull requests and reviews, conflict resolution, rebasing, GitHub Actions, issues and releases, through to reflog recovery, large repositories, security, secrets and signing, workflows, open-source contribution, automation, and a production-grade team-repository capstone. Guided-path placement: an early core skill after HTML, CSS and JavaScript basics and before any team project, accompanying every later course on the platform.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "النموذج الذهني: لقطات وكائنات والمناطق الثلاث",
      "الإعداد وأول مستودع و.gitignore ومنطقة التجهيز والكوميتات الذرية",
      "فحص التاريخ والتفرع والدمج والتراجع الآمن ومشروع الوحدة",
      "الريموتات وGitHub وطلبات السحب والمراجعات وحماية الفروع",
      "حل التعارضات وإعادة الأساس وإعادة كتابة التاريخ بأمان",
      "GitHub Actions والقضايا والمشاريع والإصدارات ومشروع الوحدة",
      "استرداد reflog والمستودعات الكبيرة والأمن والأسرار والتوقيع",
      "سير العمل والمساهمة مفتوحة المصدر والأتمتة والمشروع الختامي",
    ],
    roadmapEn: [
      "The mental model: snapshots, objects, and the three areas",
      "Setup, first repository, .gitignore, staging, and atomic commits",
      "History inspection, branching and merging, safe undoing, and the unit project",
      "Remotes and GitHub, pull requests, reviews, and branch protection",
      "Conflict resolution, rebasing, and safe history rewriting",
      "GitHub Actions, issues, projects, releases, and the unit project",
      "Reflog recovery, large repositories, security, secrets, and signing",
      "Workflows, open-source contribution, automation, and the capstone",
    ],
    lessons: [
      ...gitGithubUnit1Lessons,
      ...gitGithubUnit2Lessons,
      ...gitGithubUnit3Lessons,
    ],
  },
  {
    slug: "cpp",
    code: "C++",
    playgroundMode: "readonly",
    languageLabel: "C++20/23",
    titleAr: "C++ الحديثة: من النموذج الذهني إلى أنظمة الإنتاج",
    titleEn: "Modern C++: From the Mental Model to Production Systems",
    descriptionAr:
      "مسار جامعي في C++ الحديثة (C++20/23) من النموذج الذهني إلى الإنتاج: التجريد بلا كلفة ودلالات القيمة وخط التجميع، سلسلة الأدوات وCMake، الأنواع وconst، التحكم والدوال، النصوص والحاويات، الأصناف وRAII، ثم الملكية والمؤشرات الذكية ودلالات النقل وSTL والخوارزميات والقوالب والمفاهيم ومعالجة الأخطاء، وصولًا إلى الأداء والذاكرة المؤقتة والتزامن والملفات والاختبار والمعقّمات والبناء والحزم والأمان الحديث ومشروع ختامي لأنظمة إنتاجية بمعايير قابلة للقياس. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسار الأنظمة والأداء والألعاب والأنظمة المدمجة، مع مقارنة صادقة بـRust للعمل الجديد.",
    descriptionEn:
      "A university-level track in modern C++ (C++20/23) from the mental model to production: zero-overhead abstraction, value semantics and the compilation pipeline, toolchain and CMake, types and const, control flow and functions, strings and containers, classes and RAII, then ownership and smart pointers, move semantics, the STL, algorithms, templates and concepts, and error handling, through to performance and cache locality, concurrency, files and serialization, testing and sanitizers, builds and packages, modern safety, and a production systems capstone with measurable acceptance criteria. Guided-path placement: the programming-languages domain, the systems, performance, games and embedded path, with an honest comparison to Rust for new work.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: تجريد بلا كلفة ودلالات قيمة وخط تجميع وسلوك غير معرّف",
      "سلسلة الأدوات وCMake وأول برنامج والأنواع وconst والتحكم والدوال",
      "النصوص وvector وarray والأصناف وRAII ومشروع الوحدة",
      "الملكية والمؤشرات الذكية ودلالات النقل وقاعدة الصفر/الخمسة",
      "حاويات STL والخوارزميات ولامبدا والقوالب والمفاهيم ومعالجة الأخطاء",
      "الأداء والذاكرة المؤقتة والتزامن والخيوط والملفات والتسلسل",
      "الاختبار والمعقّمات وCMake والحزم وC++ الحديثة والأمان",
      "المشروع الختامي: تطبيق أنظمة إنتاجي بسلّم تقييم موزون",
    ],
    roadmapEn: [
      "The mental model: zero-overhead abstraction, value semantics, compilation, undefined behavior",
      "Toolchain, CMake, first program, types and const, control flow and functions",
      "Strings, vector and array, classes and RAII, and the unit project",
      "Ownership, smart pointers, move semantics, and the Rule of Zero/Five",
      "STL containers, algorithms and lambdas, templates and concepts, error handling",
      "Performance and cache locality, concurrency and threads, files and serialization",
      "Testing and sanitizers, CMake and packages, modern C++ and safety",
      "Capstone: a production systems application with a weighted rubric",
    ],
    lessons: [...cppUnit1Lessons, ...cppUnit2Lessons, ...cppUnit3Lessons],
  },
  {
    slug: "csharp",
    code: "C#",
    playgroundMode: "readonly",
    languageLabel: "C# 12/13 · .NET 8/9",
    titleAr: "C# و.NET: من النموذج الذهني إلى خدمات الإنتاج",
    titleEn: "C# and .NET: From the Mental Model to Production Services",
    descriptionAr:
      "مسار جامعي في C# الحديثة و.NET (C# 12/13، .NET 8/9 LTS) من النموذج الذهني إلى الإنتاج: CLR وIL وJIT وجمع القمامة وأنواع القيمة والمرجع، سلسلة أدوات dotnet وNuGet، الأنواع القابلة للخلوّ والنصوص، التحكم ومطابقة الأنماط، الدوال والصفوف، المجموعات، ثم الأصناف والسجلات والوراثة والواجهات والعموميات والمفوضات والأحداث وLINQ العميق والاستثناءات والتخلص وasync/await، وصولًا إلى ASP.NET Core وحقن التبعيات وEF Core والمصادقة والأمان واختبار xUnit والأداء والذاكرة والنشر بـDocker وCI ومشروع ختامي لخدمة إنتاجية بمعايير قابلة للقياس وسلّم 100 نقطة. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسارات .NET والمؤسسات والألعاب Unity، مع مقارنة صادقة بـJava.",
    descriptionEn:
      "A university-level track in modern C# and .NET (C# 12/13, .NET 8/9 LTS) from the mental model to production: the CLR, IL, JIT, garbage collection, and value vs reference types, the dotnet toolchain and NuGet, nullable types and strings, control flow and pattern matching, methods and tuples, collections, then classes and records, inheritance and interfaces, generics, delegates and events, deep LINQ, exceptions and disposal, and async/await, through to ASP.NET Core and dependency injection, EF Core, authentication and security, xUnit testing, performance and memory, Docker and CI deployment, and a production service capstone with measurable acceptance criteria and a 100-point rubric. Guided-path placement: the programming-languages domain, serving the .NET, enterprise, and Unity game paths, with an honest comparison to Java.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: CLR وJIT وجمع القمامة وأنواع القيمة والمرجع",
      "سلسلة أدوات dotnet وNuGet والأنواع القابلة للخلوّ والنصوص والتحكم ومطابقة الأنماط",
      "الدوال والصفوف والمجموعات ومشروع وحدة وحدة التحكم",
      "الأصناف والسجلات والوراثة والواجهات والعموميات والمفوضات والأحداث",
      "LINQ العميق والاستثناءات والتخلص وasync/await ومشروع مكتبة البيانات",
      "ASP.NET Core وحقن التبعيات وEF Core والمصادقة والأمان",
      "اختبار xUnit والأداء والذاكرة والنشر بـDocker وCI",
      "المشروع الختامي: خدمة API إنتاجية بسلّم تقييم 100 نقطة",
    ],
    roadmapEn: [
      "The mental model: CLR, JIT, garbage collection, value vs reference types",
      "The dotnet toolchain, NuGet, nullable types, strings, control flow, pattern matching",
      "Methods, tuples, collections, and the console unit project",
      "Classes, records, inheritance, interfaces, generics, delegates, and events",
      "Deep LINQ, exceptions and disposal, async/await, and the data library project",
      "ASP.NET Core, dependency injection, EF Core, authentication, and security",
      "xUnit testing, performance and memory, Docker and CI deployment",
      "Capstone: a production API service with a 100-point rubric",
    ],
    lessons: [
      ...csharpUnit1Lessons,
      ...csharpUnit2Lessons,
      ...csharpUnit3Lessons,
    ],
  },
  {
    slug: "go",
    code: "Go",
    playgroundMode: "readonly",
    languageLabel: "Go 1.23+",
    titleAr: "Go: من النموذج الذهني إلى خدمات سحابية إنتاجية",
    titleEn: "Go: From the Mental Model to Production Cloud Services",
    descriptionAr:
      "مسار جامعي في Go الحديثة (1.23+) من النموذج الذهني إلى الإنتاج: بساطة متعمدة وثنائي تنفيذي واحد وجمع قمامة، سلسلة أدوات ووحدات، أنواع وقيم صفرية، تحكم ودوال وشرائح وخرائط، ثم تراكيب ومؤشرات وواجهات ضمنية وأخطاء مغلفة وعموميات وتزامن بـgoroutines وقنوات وسياق إلغاء وتجميعات عمال، وصولًا إلى خوادم HTTP حديثة وبيانات JSON وقواعد واختبار وضبابي وأداء وتنميط ومراقبة وأمان ونشر بحاويات وCI ومشروع ختامي لخدمة API إنتاجية بمعايير قابلة للقياس وسلّم 100 نقطة. موقعه في المسار الموجّه: مجال لغات البرمجة، ومسارات الخلفيات والأنظمة السحابية وأدوات DevOps، مع مقارنة صادقة بـJava وC# وRust.",
    descriptionEn:
      "A university-level track in modern Go (1.23+) from the mental model to production: deliberate simplicity, a single binary, and garbage collection, toolchain and modules, types and zero values, control flow, functions, slices and maps, then structs and pointers, implicit interfaces, wrapped errors, generics, and concurrency with goroutines, channels, cancellation context, and worker pools, through to modern HTTP servers, JSON data and databases, testing and fuzzing, performance and profiling, observability and security, container and CI deployment, and a production API capstone with measurable acceptance criteria and a 100-point rubric. Guided-path placement: the programming-languages domain, serving backend, cloud systems, and DevOps tool paths, with an honest comparison to Java, C#, and Rust.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: بساطة متعمدة وثنائي واحد وجمع قمامة وواجهات ضمنية",
      "سلسلة الأدوات والوحدات والأنواع والقيم الصفرية والتحكم والدوال",
      "الشرائح والخرائط ومشروع محلل سجلات سطر أوامر",
      "التراكيب والمؤشرات والواجهات والأخطاء المغلفة والعموميات",
      "التزامن: goroutines وقنوات وسياق إلغاء وتجميعات عمال ومشروع فاحص متزامن",
      "خوادم HTTP وبيانات JSON وقواعد واختبار وأداء وتنميط",
      "مراقبة وأمان ونشر بحاويات وCI وإصدارات دلالية",
      "المشروع الختامي: خدمة API إنتاجية بسلّم تقييم 100 نقطة",
    ],
    roadmapEn: [
      "The mental model: deliberate simplicity, single binary, garbage collection, implicit interfaces",
      "Toolchain, modules, types, zero values, control flow, and functions",
      "Slices, maps, and the command-line log analyzer project",
      "Structs, pointers, interfaces, wrapped errors, and generics",
      "Concurrency: goroutines, channels, cancellation context, worker pools, and the concurrent checker project",
      "HTTP servers, JSON data and databases, testing, performance, and profiling",
      "Observability, security, container and CI deployment, and semantic releases",
      "Capstone: a production API service with a 100-point rubric",
    ],
    lessons: [...goUnit1Lessons, ...goUnit2Lessons, ...goUnit3Lessons],
  },
  {
    slug: "rust",
    code: "Rust",
    playgroundMode: "readonly",
    languageLabel: "Rust 2021",
    titleAr: "Rust: من الملكية والاستعارة إلى أنظمة إنتاجية آمنة",
    titleEn: "Rust: From Ownership and Borrowing to Safe Production Systems",
    descriptionAr:
      "مسار جامعي في Rust الحديثة (Edition 2021) من النموذج الذهني إلى الإنتاج: سلامة ذاكرة بلا جامع قمامة، سلسلة أدوات Cargo، أنواع وثبات افتراضي، ملكية ونقل ونسخ، استعارة وشرائح، ثم بنى وتعدادات غنية ومطابقة شاملة، Option وResult وأخطاء مكتوبة، مجموعات ومكرِّرات وإغلاقات، سمات وعموميات وإرسال ثابت وديناميكي، أعمار، وصولًا إلى مؤشرات ذكية وتزامن Send وSync وقنوات، async وTokio، وحدات واختبار وتوثيق، unsafe بوعي وأداء مقاس، WebAssembly وأدوات سطر أوامر، ومشروع ختامي إنتاجي بمعايير قبول وسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال لغات البرمجة، لمسارات الأنظمة والأدوات عالية الأداء وWASM والبنية الحساسة للأمان، بمقارنة صادقة مع Go وC++.",
    descriptionEn:
      "A university-level track in modern Rust (Edition 2021) from the mental model to production: memory safety without a garbage collector, the Cargo toolchain, types and default immutability, ownership, move and copy, borrowing and slices, then structs, rich enums and exhaustive matching, Option, Result and typed errors, collections, iterators and closures, traits, generics and static/dynamic dispatch, lifetimes, through to smart pointers, Send/Sync concurrency and channels, async and Tokio, modules, testing and documentation, conscious unsafe and measured performance, WebAssembly and command-line tools, and a production capstone with acceptance criteria, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the programming-languages domain, serving systems, high-performance tools, WASM, and security-sensitive infrastructure paths, with an honest comparison to Go and C++.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات برمجة",
    levelEn: "Intermediate to advanced · requires programming basics",
    roadmapAr: [
      "النموذج الذهني: سلامة ذاكرة بلا جامع قمامة وملكية تحكم كل شيء",
      "Cargo والأنواع والتحكم والدوال والملكية والاستعارة والشرائح",
      "مشروع محلل نصوص سطر أوامر بالملكية والاستعارة",
      "بنى وتعدادات ومطابقة شاملة وOption وResult وأخطاء مكتوبة",
      "مجموعات ومكرِّرات وإغلاقات وسمات وعموميات وأعمار",
      "مشروع محرك مهام بتعدادات وسمات وأخطاء مكتوبة",
      "مؤشرات ذكية وتزامن وقنوات وasync وTokio واختبار وتوثيق",
      "unsafe بوعي وأداء مقاس وWebAssembly وأدوات سطر أوامر",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: memory safety without a GC, ownership governing everything",
      "Cargo, types, control flow, functions, ownership, borrowing, and slices",
      "Command-line text analyzer project with ownership and borrowing",
      "Structs, enums, exhaustive matching, Option, Result, and typed errors",
      "Collections, iterators, closures, traits, generics, and lifetimes",
      "Task engine project with enums, traits, and typed errors",
      "Smart pointers, concurrency, channels, async, Tokio, testing, and documentation",
      "Conscious unsafe, measured performance, WebAssembly, and CLI tools",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [...rustUnit1Lessons, ...rustUnit2Lessons, ...rustUnit3Lessons],
  },
  {
    slug: "tauri",
    code: "Tauri",
    playgroundMode: "readonly",
    languageLabel: "Tauri 2 · Rust + TypeScript",
    titleAr: "Tauri 2: تطبيقات سطح مكتب وجوال بنواة Rust وواجهة ويب",
    titleEn: "Tauri 2: Desktop and Mobile Apps with a Rust Core and Web UI",
    descriptionAr:
      "مسار جامعي في Tauri 2 من النموذج الذهني إلى الشحن: معمارية نواة Rust وWebView نظام مقابل Electron، إعداد المشروع وCLI وتكامل أي إطار واجهة وCSP، أوامر وinvoke مكتوبة الأنواع وحالة مدارة آمنة ونوافذ وقوائم وصينية، ثم أحداث وقنوات وإضافات رسمية (ملفات وحوارات وإشعارات) وصلاحيات Capabilities وأمان أقل امتياز وعمق IPC وإضافات مخصصة وSidecar وتخزين دائم بملفات ذرية وSQLite، وصولًا إلى تغليف مثبّتات Windows وmacOS وLinux وتوقيع وتوثيق وتحديثات موقعة وCI بمصفوفة منصات وجوال iOS وAndroid وأداء وحجم مقاسين واختبار هرمي، ومشروع ختامي منتج مشحون بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال تطوير الويب والتطبيقات، بمتطلبات Rust وHTML/CSS/JavaScript، لمسارات تطبيقات سطح المكتب والجوال خفيفة الحجم آمنة التصميم.",
    descriptionEn:
      "A university-level track in Tauri 2 from the mental model to shipping: Rust-core and system-WebView architecture versus Electron, project setup, CLI, any-frontend integration and CSP, typed commands and invoke, safe managed state, windows, menus and tray, then events and channels, official plugins (files, dialogs, notifications), capabilities permissions and least-privilege security, IPC in depth, custom plugins and sidecars, and durable storage with atomic files and SQLite, through to Windows, macOS and Linux installer bundling, signing and notarization, signed updates, platform-matrix CI, iOS and Android mobile, measured performance and size, and pyramid testing, with a shipped-product capstone, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the web and application development domain, requiring Rust plus HTML/CSS/JavaScript, serving lightweight, securely designed desktop and mobile application paths.",
    levelAr: "متقدم · يتطلب Rust وواجهة ويب",
    levelEn: "Advanced · requires Rust & a web frontend",
    roadmapAr: [
      "النموذج الذهني: نواة Rust وWebView نظام وحدّ ثقة مقابل Electron",
      "إعداد وCLI وواجهة أي إطار وCSP وأوامر invoke وحالة ونوافذ",
      "مشروع تطبيق ملاحظات محلي بأوامر ضيقة وصلاحيات ضيقة",
      "أحداث وقنوات وإضافات رسمية وصلاحيات Capabilities وأمان",
      "عمق IPC وإضافات مخصصة وSidecar وتخزين دائم وSQLite",
      "مشروع مدير ملفات بصلاحيات مدققة ووثيقة سطح هجوم",
      "تغليف مثبّتات وتوقيع وتوثيق وتحديثات موقعة وCI مصفوفة",
      "جوال iOS وAndroid وأداء وحجم مقاسان واختبار هرمي",
      "المشروع الختامي منتج مشحون بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: Rust core, system WebView, trust boundary vs Electron",
      "Setup, CLI, any-framework UI, CSP, invoke commands, state, windows",
      "Local notes app project with narrow commands and permissions",
      "Events, channels, official plugins, capabilities permissions, security",
      "IPC in depth, custom plugins, sidecars, durable storage, SQLite",
      "File manager project with audited permissions and attack-surface doc",
      "Installer bundling, signing, notarization, signed updates, matrix CI",
      "iOS and Android mobile, measured performance and size, pyramid testing",
      "Shipped-product capstone with a 100-point rubric and certificate",
    ],
    lessons: [...tauriUnit1Lessons, ...tauriUnit2Lessons, ...tauriUnit3Lessons],
  },
  {
    slug: "php",
    code: "PHP",
    playgroundMode: "readonly",
    languageLabel: "PHP 8.3+",
    titleAr: "PHP الحديثة: من الأساسيات الصارمة إلى تطبيقات ويب إنتاجية آمنة",
    titleEn:
      "Modern PHP: From Strict Foundations to Secure Production Web Apps",
    descriptionAr:
      "مسار جامعي في PHP 8.3+ الحديثة من النموذج الذهني إلى الإنتاج: نموذج لا شيء مشترك ودورة طلب، سلسلة أدوات Composer وبنية PSR-4، أنواع صارمة ومصفوفات ونصوص عربية آمنة، تحكم match ودوال وإغلاقات ومولدات، برمجة كائنية وواجهات وحقن وتعدادات، استثناءات وتواريخ وملفات، ثم HTTP ونماذج وتحقق وتوجيه MVC ووسطاء وقواعد PDO بعبارات مهيأة ومعاملات وجلسات ومصادقة وCSRF وأمن ويب شامل وواجهات JSON وREST، وصولًا إلى حزم ومعايير PSR وأطر Laravel وSymfony واختبار PHPUnit وتحليل ثابت وحاويات حقن وأداء OPcache وكاش وطوابير عمال ونشر Nginx وPHP-FPM وDocker وCI/CD ومراقبة، ومشروع ختامي إنتاجي بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة. موقعه في المسار الموجّه: مجال لغات البرمجة، ويكمل صورة الويب الخلفي لمسارات منتجات ويب وتجارة إلكترونية وأنظمة محتوى.",
    descriptionEn:
      "A university-level track in modern PHP 8.3+ from the mental model to production: the shared-nothing model and request lifecycle, Composer toolchain and PSR-4 layout, strict types, arrays and Arabic-safe strings, match control flow, functions, closures and generators, OOP with interfaces, injection and enums, exceptions, dates and files, then HTTP, forms and validation, MVC routing and middleware, PDO databases with prepared statements and transactions, sessions, authentication and CSRF, comprehensive web security, and JSON/REST APIs, through to packages and PSR standards, Laravel and Symfony frameworks, PHPUnit testing, static analysis and DI containers, OPcache performance and caching, job queues and workers, and Nginx/PHP-FPM/Docker deployment with CI/CD and monitoring, with a production capstone, a 100-point rubric, 60% unit gates, and a certificate. Guided-path placement: the programming-languages domain, completing the backend-web picture for web product, e-commerce, and content-system paths.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "النموذج الذهني: طلب قصير ولا شيء مشترك وPHP حديثة صارمة",
      "Composer وPSR-4 وأنواع ومصفوفات وتحكم وكائنات واستثناءات",
      "مشروع مكتبة مصروفات CLI بأنواع صارمة وحفظ ذري",
      "HTTP ونماذج وتوجيه MVC وPDO مهيأ وجلسات وأمان وAPIs",
      "مشروع مدونة MVC بمصادقة وملكية وحماية كاملة",
      "حزم وPSR وأطر وPHPUnit وتحليل ثابت وحاويات حقن",
      "أداء OPcache وكاش وطوابير عمال ونشر FPM وDocker ومراقبة",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "The mental model: short requests, shared-nothing, strict modern PHP",
      "Composer, PSR-4, types, arrays, control flow, OOP, exceptions",
      "CLI expense-tracker library project with strict types and atomic saving",
      "HTTP, forms, MVC routing, prepared PDO, sessions, security, APIs",
      "MVC blog project with authentication, ownership, complete protection",
      "Packages, PSR, frameworks, PHPUnit, static analysis, DI containers",
      "OPcache performance, caching, job queues, FPM/Docker deployment, monitoring",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [...phpUnit1Lessons, ...phpUnit2Lessons, ...phpUnit3Lessons],
  },
  {
    slug: "laravel",
    code: "Laravel",
    playgroundMode: "readonly",
    languageLabel: "Laravel 11/12",
    titleAr: "Laravel: من أساسيات الإطار إلى منصة ويب وAPI إنتاجية آمنة",
    titleEn:
      "Laravel: From Framework Foundations to a Secure Production Web and API Platform",
    descriptionAr:
      "مسار جامعي في Laravel 11/12 الحديث في مجال تطوير الويب والتطبيقات، بمتطلب سابق صريح هو كورس PHP: نموذج ذهني وبنية نحيفة وArtisan، توجيه ومتحكمات موارد وربط نماذج، قوالب Blade ومكونات وVite، هجرات وEloquent وعلاقات وتحميل مسبق بلا N+1، تحقق وطلبات نموذج عربية، ومشروع مدونة، ثم مصادقة Breeze/Fortify وتأكيد بريد، وسطاء وسياسات ملكية وبوابات، واجهات API بـSanctum وموارد وعقود JSON، طوابير مهام وأحداث وإشعارات، كاش وجدولة وتحديد معدل، تخزين ورفع وسائط وروابط مؤقتة، ومشروع منصة محتوى، وصولًا إلى اختبار Pest/PHPUnit، لمحة Livewire/Inertia، حاوية خدمات ومعمارية، أداء وOctane، أمان عميق CSRF/XSS وحقن وتشفير، نشر CI/CD ومراقبة ونسخ وتراجع، ومشروع ختامي إنتاجي بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level track in modern Laravel 11/12 in the web and application development domain, with the PHP course as an explicit prerequisite: mental model, slim structure and Artisan, routing, resource controllers and model binding, Blade templates, components and Vite, migrations, Eloquent, relations and eager loading without N+1, Arabic validation and form requests, and a blog project, then Breeze/Fortify authentication and email verification, middleware, ownership policies and gates, Sanctum APIs with resources and JSON contracts, job queues, events and notifications, caching, scheduling and rate limiting, storage, media uploads and temporary URLs, and a content-platform project, through to Pest/PHPUnit testing, a Livewire/Inertia overview, service container and architecture, performance and Octane, deep CSRF/XSS/injection/encryption security, CI/CD deployment with monitoring, backups and rollback, and a production capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم · يتطلب PHP",
    levelEn: "Intermediate to advanced · requires PHP",
    roadmapAr: [
      "النموذج الذهني وبنية نحيفة وArtisan انطلاقًا من PHP",
      "توجيه وBlade وهجرات وEloquent وعلاقات وتحقق",
      "مشروع مدونة CRUD بلا N+1 وتحقق عربي",
      "مصادقة وسياسات وSanctum وطوابير وكاش وتخزين",
      "مشروع منصة محتوى ويب وAPI بقانون صلاحيات واحد",
      "اختبار Pest وLivewire/Inertia وحاوية وأداء Octane",
      "أمان عميق ونشر CI/CD ومراقبة ونسخ وتراجع",
      "المشروع الختامي الإنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Mental model, slim structure, and Artisan building on PHP",
      "Routing, Blade, migrations, Eloquent, relations, validation",
      "CRUD blog project without N+1, Arabic validation",
      "Auth, policies, Sanctum, queues, cache, storage",
      "Web and API content platform, one permission law",
      "Pest testing, Livewire/Inertia, container, Octane performance",
      "Deep security, CI/CD deployment, monitoring, backups, rollback",
      "Production capstone with a 100-point rubric and certificate",
    ],
    lessons: [
      ...laravelUnit1Lessons,
      ...laravelUnit2Lessons,
      ...laravelUnit3Lessons,
    ],
  },
  {
    slug: "networking-fundamentals",
    code: "NET",
    playgroundMode: "readonly",
    languageLabel: "Networking",
    titleAr: "أساسيات الشبكات: من رحلة حزمة واحدة إلى مختبر شبكة متكامل",
    titleEn:
      "Networking Fundamentals: From One Packet's Journey to an Integrated Network Lab",
    descriptionAr:
      "مسار جامعي في أساسيات الشبكات يفتتح مجال الأمن السيبراني والشبكات: نموذج ذهني ورحلة حزمة، طبقات OSI وTCP/IP والتغليف، Ethernet وعناوين MAC وبروتوكول ARP، عنونة IPv4 والثنائي والخاص والعام، تقسيم فرعي Subnetting وCIDR بحسابات يدوية متحقق منها، VLSM وتخطيط عنونة موثق، ومشروع تصميم شبكة مكتب، ثم TCP وUDP والمنافذ والمقابس، DNS بعمق بسجلاته وTTL، DHCP برقصة DORA وإيجاراته، HTTP وHTTPS وTLS وشهاداته، توجيه وتبديل وVLAN، NAT وPAT وإعادة توجيه منافذ بوعي أمني، ومشروع مختبر خدمات وتشخيص أعطال، وصولًا إلى Wi-Fi بنطاقاته وقنواته وأمنه، VPN وأنفاقه وحدود ثقته، IPv6 وSLAAC وNDP، أدوات تشخيص ping وtraceroute وdig وss بمنهج طبقات، Wireshark وتحليل حزم بأخلاقياته، شبكات سحابية VPC ومجموعات أمن وموازنات وCDN، ومشروع ختامي متكامل بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level track in networking fundamentals, opening the cybersecurity and networking domain: mental model and packet journey, OSI and TCP/IP layers with encapsulation, Ethernet, MAC addresses and ARP, IPv4 addressing with binary and private/public ranges, subnetting and CIDR with verified hand calculations, VLSM and documented address planning, and an office network design project, then TCP, UDP, ports and sockets, DNS in depth with records and TTL, DHCP with its DORA dance and leases, HTTP, HTTPS, TLS and certificates, routing, switching and VLANs, NAT, PAT and security-aware port forwarding, and a services lab with fault diagnosis, through to Wi-Fi bands, channels and security, VPN tunnels and trust limits, IPv6 with SLAAC and NDP, diagnostic tools ping, traceroute, dig and ss by layer method, Wireshark packet analysis with its ethics, cloud networking with VPC, security groups, load balancers and CDN, and an integrated capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "رحلة حزمة وطبقات OSI وEthernet وARP",
      "عنونة IPv4 وتقسيم فرعي وVLSM موثق",
      "مشروع تصميم شبكة مكتب بفصل وظيفي وسياسات",
      "TCP وUDP وDNS وDHCP وHTTP وTLS",
      "توجيه وVLAN وNAT ومختبر خدمات وتشخيص",
      "Wi-Fi وVPN وIPv6 بلا NAT",
      "تشخيص بمنهج طبقات وWireshark وشبكات سحابية",
      "المشروع الختامي المتكامل بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Packet journey, OSI layers, Ethernet and ARP",
      "IPv4 addressing, subnetting, and documented VLSM",
      "Office network design project with functional separation and policy",
      "TCP, UDP, DNS, DHCP, HTTP and TLS",
      "Routing, VLANs, NAT, services lab and diagnosis",
      "Wi-Fi, VPN, and IPv6 without NAT",
      "Layer-method diagnosis, Wireshark, and cloud networking",
      "Integrated capstone with a 100-point rubric and certificate",
    ],
    lessons: [
      ...networkingUnit1Lessons,
      ...networkingUnit2Lessons,
      ...networkingUnit3Lessons,
    ],
  },
  {
    slug: "ccnp",
    code: "CCNP",
    playgroundMode: "readonly",
    languageLabel: "CCNP / Enterprise Networking",
    titleAr: "CCNP: شبكات مؤسسية احترافية من تبديل الحرم إلى الأتمتة والتشغيل",
    titleEn:
      "CCNP: Professional Enterprise Networking from Campus Switching to Automation and Operations",
    descriptionAr:
      "مسار احترافي متقدم في شبكات المؤسسات بعد أساسيات الشبكات ومعرفة بمستوى CCNA: معمارية حرم هرمية وVLAN وجذوع مقيدة وSTP وRSTP وMST وتجميع روابط LACP وبوابات FHRP وحمايات حافة وNAC وبث متعدد ومشروع حرم، ثم جدول توجيه وCEF وEIGRP وOSPF متعدد المناطق وOSPFv3 وBGP وسياساته وإعادة توزيع بوسوم وVRF وPBR وIP SLA ومشروع توجيه، وصولًا إلى WAN وMPLS وSD-WAN وأنفاق GRE وIPsec وDMVPN وحافة NAT وACL وجدار مناطق وAAA وجودة خدمة تصنيفًا وطوابير ولاسلكي مؤسسي ومراقبة ضمان ومشروع فرع، ثم افتراضية VXLAN وEVPN وواجهات API وYANG وأتمتة Python وAnsible وإدارة تهيئة Git ومنهجية تشخيص ومختبرات أعطال وأداء وسعة وتوفر عالٍ ومشروع ختامي متكامل بروبرك 100 نقطة. محاكاة Packet Tracer في كل درس من الدروس الستة والثلاثين، و144 سؤالًا متوازنًا، وبوابات وحدات 60%، وشهادة إتمام.",
    descriptionEn:
      "An advanced professional enterprise-networking track after Networking Fundamentals and CCNA-level knowledge: hierarchical campus architecture, VLANs and restricted trunks, STP/RSTP/MST, LACP EtherChannel, FHRP gateways, edge protections, NAC, multicast, and a campus project; then routing table and CEF, EIGRP, multi-area OSPF, OSPFv3, BGP and its policy, tagged redistribution, VRF, PBR, IP SLA, and a routing project; through WAN, MPLS, SD-WAN, GRE/IPsec/DMVPN tunnels, NAT/ACL/zone-firewall edge, AAA, QoS classification and queuing, enterprise wireless, assurance monitoring, and a branch project; then VXLAN/EVPN virtualization, APIs and YANG, Python and Ansible automation, Git configuration management, troubleshooting methodology and fault labs, performance and capacity, high availability, and an integrated capstone with a 100-point rubric. Packet Tracer simulation in every one of the thirty-six lessons, 144 balanced questions, 60% unit gates, and a completion certificate.",
    levelAr: "متقدم احترافي",
    levelEn: "Advanced professional",
    roadmapAr: [
      "معمارية حرم وVLAN وSTP وحزم وبوابات FHRP وحمايات حافة وNAC",
      "بث متعدد ومشروع تصميم حرم مؤسسي متكامل",
      "جدول توجيه وCEF وEIGRP وOSPF متعدد المناطق وIPv6",
      "BGP وسياساته وإعادة توزيع موسومة وVRF وPBR وIP SLA",
      "WAN وMPLS وSD-WAN وأنفاق مشفرة وحافة مناطق وAAA",
      "جودة خدمة ولاسلكي مؤسسي ومراقبة ضمان ومشروع فرع",
      "VXLAN وEVPN وواجهات API وYANG وأتمتة Python وAnsible وGit",
      "تشخيص منهجي وأداء وسعة وتوفر عالٍ ومشروع ختامي بروبرك 100",
    ],
    roadmapEn: [
      "Campus architecture, VLANs, STP, bundles, FHRP gateways, edge protection, NAC",
      "Multicast and an integrated enterprise campus design project",
      "Routing table and CEF, EIGRP, multi-area OSPF, and IPv6",
      "BGP and policy, tagged redistribution, VRF, PBR, and IP SLA",
      "WAN, MPLS, SD-WAN, encrypted tunnels, zoned edge, and AAA",
      "QoS, enterprise wireless, assurance monitoring, and a branch project",
      "VXLAN/EVPN, APIs and YANG, Python and Ansible automation, and Git",
      "Methodical troubleshooting, performance, capacity, high availability, and a 100-point capstone",
    ],
    lessons: [
      ...ccnpUnit1Lessons,
      ...ccnpUnit2Lessons,
      ...ccnpUnit3Lessons,
      ...ccnpUnit4Lessons,
    ],
  },
  {
    slug: "linux",
    code: "Linux",
    playgroundMode: "readonly",
    languageLabel: "Linux / Bash",
    titleAr: "Linux وسطر الأوامر: من توزيعة أولى إلى خادم إنتاجي محصن",
    titleEn:
      "Linux and the Command Line: From First Distribution to a Hardened Production Server",
    descriptionAr:
      "مسار جامعي في Linux وسطر الأوامر ثاني كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وبوابة الأمن والسحابة: نموذج ذهني ونواة وتوزيعات، شجرة FHS وكل شيء ملف، أوامر أساسية ونصوص وأنابيب grep وsed وawk، صلاحيات ومستخدمون وsudo بأقل امتياز، عمليات وإشارات ووظائف، مشروع محطة عمل موثقة، ثم Bash scripting بمتغيرات وشروط وحلقات ودوال ومعالجة أخطاء وcron، حزم apt وdnf بمستودعات موقعة، خدمات systemd وسجلات journal، شبكات لينكس ip وss وdig وجدار ناري، SSH بمفاتيح Ed25519 وتحصين بلا قفل ذاتي، سجلات ومراقبة عتبات، وصولًا إلى أقراص وتركيب وfstab، نسخ احتياطي rsync وtar وقاعدة 3-2-1 واستعادة مختبرة، أمان أساسي وتحصين طبقات، منهج استكشاف أخطاء، أداء وسعة بقياس عنق زجاجة، نشر خادم ويب nginx ووكيل عكسي وTLS، ومشروع ختامي خادم إنتاجي متكامل بسلّم التقييم 100 نقطة وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level track in Linux and the command line, second in the cybersecurity and networking domain after Networking Fundamentals and the gateway to security and cloud: mental model, kernel and distributions; FHS tree and everything-is-a-file; essential commands and text pipelines with grep, sed, awk; permissions, users, and least-privilege sudo; processes, signals, and jobs; a documented workstation project; then Bash scripting with variables, conditions, loops, functions, error handling, and cron; apt and dnf packages with signed repositories; systemd services and journal logs; Linux networking with ip, ss, dig, and firewall; SSH with Ed25519 keys and lockout-proof hardening; logs and threshold monitoring; through disks, mounts, and fstab; rsync and tar backup with the 3-2-1 rule and tested restore; basic security and layered hardening; troubleshooting methodology; performance and capacity by bottleneck measurement; nginx web-server deployment with reverse proxy and TLS; and an integrated production-server capstone with a 100-point rubric, 60% unit gates, and a certificate.",
    levelAr: "مبتدئ إلى متقدم",
    levelEn: "Beginner to advanced",
    roadmapAr: [
      "نواة وتوزيعات وشجرة FHS وكل شيء ملف",
      "أوامر ونصوص وأنابيب وصلاحيات وعمليات",
      "مشروع محطة عمل موثقة وسكربت صحة",
      "Bash ودوال وcron وحزم apt وdnf",
      "systemd وشبكات لينكس وSSH وسجلات",
      "أقراص ونسخ احتياطي وأمان وتشخيص",
      "أداء وسعة وخادم ويب nginx وTLS",
      "المشروع الختامي خادم إنتاجي بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Kernel, distributions, FHS tree, everything is a file",
      "Commands, text pipelines, permissions, processes",
      "Documented workstation project and health script",
      "Bash, functions, cron, apt and dnf packages",
      "systemd, Linux networking, SSH, logs",
      "Disks, backup, security, troubleshooting",
      "Performance, capacity, nginx web server and TLS",
      "Production-server capstone with 100-point rubric and certificate",
    ],
    lessons: [...linuxUnit1Lessons, ...linuxUnit2Lessons, ...linuxUnit3Lessons],
  },
  {
    slug: "cybersecurity-foundations",
    code: "SEC",
    playgroundMode: "readonly",
    languageLabel: "Cybersecurity / Python & Bash",
    titleAr: "مدخل إلى الأمن السيبراني: من ثلاثية CIA إلى تأمين منظمة صغيرة",
    titleEn:
      "Introduction to Cybersecurity: From the CIA Triad to Securing a Small Organization",
    descriptionAr:
      "مسار جامعي تأسيسي في الأمن السيبراني ثالث كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux، دفاعي أخلاقي بالكامل: ثلاثية CIA وعقلية مخاطر ودفاع بطبقات، فاعلو تهديد وسطح هجوم وسلسلة هجوم وMITRE ATT&CK، برمجيات خبيثة وفدية واستجابة أولى، هوية وكلمات مرور وMFA ومفاتيح مرور، تشفير تطبيقي وتجزئة وTLS، تصيد وهندسة اجتماعية وتحقق بقناة ثانية، ثم أمن شبكات وتجزئة وVPN وDNS، تحصين نقاط نهاية وEDR وتشفير قرص، أمن ويب وOWASP، إدارة ثغرات CVE وCVSS وKEV، حماية بيانات ونسخ 3-2-1 وخصوصية، سجلات ومراقبة وكشف، وصولًا إلى استجابة حوادث وبلاي بوك، حوكمة NIST وISO وسجل مخاطر، مختبر آمن معزول وقواعد اشتباك، تقييم وتدقيق عملي، مشروع ختامي تأمين منظمة صغيرة بسلّم التقييم 100 نقطة، ومسار مهني وشهادات ومعرض أعمال، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level defensive, ethical cybersecurity foundations track, third in the cybersecurity and networking domain after Networking Fundamentals and Linux: CIA triad, risk mindset, and defense in depth; threat actors, attack surface, attack chain, and MITRE ATT&CK; malware, ransomware, and first response; identity, passwords, MFA, and passkeys; applied cryptography, hashing, and TLS; phishing, social engineering, and second-channel verification; then network security, segmentation, VPN, and DNS; endpoint hardening, EDR, and disk encryption; web security and OWASP; vulnerability management with CVE, CVSS, and KEV; data protection, 3-2-1 backup, and privacy; logging, monitoring, and detection; through incident response and playbooks, NIST and ISO governance with a risk register, a safe isolated lab with rules of engagement, practical assessment and audit, a small-organization capstone with a 100-point rubric, and a career path with certifications and portfolio, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "CIA ومخاطر وفاعلو تهديد وسطح هجوم",
      "برمجيات خبيثة وفدية وهوية وMFA وPasskeys",
      "تشفير تطبيقي وTLS وتصيد وهندسة اجتماعية",
      "أمن شبكات وتحصين نقاط نهاية وأمن ويب OWASP",
      "ثغرات CVE/CVSS/KEV وبيانات ونسخ 3-2-1 وكشف",
      "استجابة حوادث وحوكمة NIST/ISO ومختبر آمن",
      "تقييم عملي ومشروع منظمة صغيرة بسلّم التقييم 100 نقطة",
      "مسار مهني وشهادات ومعرض أعمال وشهادة إتمام",
    ],
    roadmapEn: [
      "CIA, risk, threat actors, and attack surface",
      "Malware, ransomware, identity, MFA, and passkeys",
      "Applied cryptography, TLS, phishing, and social engineering",
      "Network security, endpoint hardening, and OWASP web security",
      "CVE/CVSS/KEV vulnerabilities, data, 3-2-1 backup, and detection",
      "Incident response, NIST/ISO governance, and a safe lab",
      "Practical assessment and small-organization capstone with 100-point rubric",
      "Career path, certifications, portfolio, and completion certificate",
    ],
    lessons: [
      ...cybersecurityUnit1Lessons,
      ...cybersecurityUnit2Lessons,
      ...cybersecurityUnit3Lessons,
    ],
  },
  {
    slug: "ccna",
    code: "CCNA",
    playgroundMode: "readonly",
    languageLabel: "Cisco IOS CLI / Networking",
    titleAr:
      "تأهيل CCNA 200-301 (CCNA Preparation): من أساسيات الشبكات إلى الأتمتة ومشروع شركة كامل",
    titleEn:
      "CCNA 200-301 Preparation: From Network Fundamentals to Automation and a Full Company Capstone",
    descriptionAr:
      "مسار جامعي تأهيلي لامتحان Cisco CCNA 200-301 رابع كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux ومدخل الأمن السيبراني، 36 درسًا في ست وحدات تحاكي مجالات الامتحان الرسمية بوزنها: أساسيات شبكات بمكونات وطوبولوجيا وتغليف وكابلات وواجهات وCLI نظام IOS وتقسيم IPv4 وVLSM وعنونة IPv6 وSLAAC، وصول شبكة بVLANs وجذوع 802.1Q وتوجيه بين VLANs وEtherChannel وSTP وRSTP ولاسلكي ووحدات تحكم، اتصال IP بجدول توجيه وتوجيه ثابت وعائم وOSPF منطقة واحدة وتشخيص جوار وبوابات HSRP وOSPFv3، خدمات IP بNAT وPAT وDHCP وDNS وNTP وSNMP وSyslog وQoS وSSH، أساسيات أمن بتهديدات وتحصين وAAA وقوائم ACL وأمن طبقة ثانية ولاسلكي وVPN ومختبر عمليات، وأتمتة وبرمجة بSDN وواجهات REST وصيغ JSON وYAML وAnsible وPython ومشروع ختامي شركة كاملة بسلّم التقييم 100 نقطة وخطة استعداد امتحان، بمحاكاة تفاعلية لكل درس وأمثلة CLI وحسابات متحقق منها وبوابات وحدات 60% وشهادة إتمام سند. تنبيه: شهادة سند إتمام مسار تحضيري ولا تحل محل شهادة Cisco الرسمية التي تتطلب اجتياز امتحان 200-301 لدى Cisco.",
    descriptionEn:
      "A university-level preparation track for the Cisco CCNA 200-301 exam, fourth in the cybersecurity and networking domain after Networking Fundamentals, Linux, and Introduction to Cybersecurity: 36 lessons in six units mirroring the official exam domains — network fundamentals with components, topologies, encapsulation, cabling, interfaces, IOS CLI, IPv4 subnetting, VLSM, and IPv6/SLAAC; network access with VLANs, 802.1Q trunks, inter-VLAN routing, EtherChannel, STP/RSTP, and wireless controllers; IP connectivity with the routing table, static/floating routes, single-area OSPF, adjacency troubleshooting, HSRP gateways, and OSPFv3; IP services with NAT/PAT, DHCP, DNS, NTP, SNMP, Syslog, QoS, and SSH; security fundamentals with threats, hardening, AAA, ACLs, Layer-2 security, wireless security, VPN, and an operations lab; and automation with SDN, REST APIs, JSON/YAML, Ansible, Python, and a full-company capstone with a 100-point rubric and exam-readiness plan — with an interactive simulation in every lesson, verified CLI examples and calculations, 60% unit gates, and a Sanad completion certificate. Note: the Sanad certificate attests preparatory-track completion and does not replace Cisco's official certification, which requires passing exam 200-301 with Cisco.",
    levelAr: "متوسط إلى متقدم · بعد أساسيات الشبكات",
    levelEn: "Intermediate to advanced · after Networking Fundamentals",
    roadmapAr: [
      "أساسيات: مكونات وتغليف وكابلات وIOS وتقسيم IPv4 وVLSM وIPv6",
      "وصول: VLANs وجذوع وتوجيه بين VLANs وEtherChannel وSTP ولاسلكي",
      "اتصال IP: جدول توجيه وثابت وOSPF وبوابات HSRP وOSPFv3",
      "خدمات: NAT/PAT وDHCP وDNS وNTP وSNMP وQoS وSSH",
      "أمن: تهديدات وتحصين وAAA وACLs وطبقة ثانية ولاسلكي وVPN",
      "أتمتة: SDN وREST وJSON/YAML وAnsible وPython",
      "مشروع شركة كاملة بسلّم التقييم 100 نقطة واختبار أعطال",
      "خطة استعداد 200-301 وشهادة إتمام سند",
    ],
    roadmapEn: [
      "Fundamentals: components, encapsulation, cabling, IOS, IPv4 subnetting, VLSM, IPv6",
      "Access: VLANs, trunks, inter-VLAN routing, EtherChannel, STP, wireless",
      "IP connectivity: routing table, static routes, OSPF, HSRP gateways, OSPFv3",
      "Services: NAT/PAT, DHCP, DNS, NTP, SNMP, QoS, SSH",
      "Security: threats, hardening, AAA, ACLs, Layer 2, wireless, VPN",
      "Automation: SDN, REST, JSON/YAML, Ansible, Python",
      "Full-company capstone with 100-point rubric and fault testing",
      "200-301 readiness plan and Sanad completion certificate",
    ],
    lessons: [
      ...ccnaUnit1Lessons,
      ...ccnaUnit2Lessons,
      ...ccnaUnit3Lessons,
      ...ccnaUnit4Lessons,
      ...ccnaUnit5Lessons,
      ...ccnaUnit6Lessons,
    ],
  },
  {
    slug: "sql",
    code: "SQL",
    playgroundMode: "readonly",
    languageLabel: "SQL / SQLite",
    titleAr:
      "أساسيات SQL (SQL Fundamentals): من أول استعلام (Query) إلى قاعدة متجر إنتاجية آمنة",
    titleEn:
      "SQL Fundamentals: From First Query to a Secure Production Store Database",
    descriptionAr:
      "مسار جامعي تأسيسي في SQL أول كورسات مجال البيانات والذكاء الاصطناعي، يمهّد لأساسيات قواعد البيانات وPostgreSQL وتحليل البيانات، على قاعدة متجر حقيقية بـSQLite ترافقك طوال الكورس: النموذج العلائقي والمفاتيح، SELECT وWHERE ومنطق التصفية، فرز وحد وNULL، تعابير ودوال وCASE، تجميع GROUP BY وHAVING، ربط JOIN بأنواعه ذاتي وضدّي، ثم استعلامات فرعية وCTE تكرارية ودوال نافذة وعمليات مجموعات وتقارير محورية ومشروع تقارير تحليلية، وصولًا إلى DDL بأنواع وقيود ومفاتيح، DML وUPSERT بأمان، تطبيع وتصميم مخطط، فهارس وأداء بـEXPLAIN، معاملات ACID وعزل، ومشروع ختامي قاعدة متجر إنتاجية بأمن معاملات مربوطة ضد الحقن وأقل امتياز ونسخ مجرب وسلّم التقييم 100 نقطة، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level SQL foundations track, first in the data and AI domain, paving the way for Database Fundamentals, PostgreSQL, and data analysis, on a real SQLite store database that accompanies you throughout: the relational model and keys, SELECT and WHERE filtering logic, sorting, limits, and NULL, expressions, functions, and CASE, GROUP BY aggregation and HAVING, JOIN types including self and anti joins, then subqueries, recursive CTEs, window functions, set operations, pivot reports, and an analytics project, through DDL types, constraints, and keys, safe DML and UPSERT, normalization and schema design, indexes and EXPLAIN performance, ACID transactions and isolation, and a production store capstone with bound-parameter security against injection, least privilege, tested backup, and a 100-point rubric, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نموذج علائقي ومفاتيح وقاعدة متجر SQLite",
      "SELECT وWHERE وفرز وNULL وتعابير وCASE",
      "تجميع GROUP BY وHAVING وربط JOIN",
      "ربط ذاتي وضدّي واستعلامات فرعية وCTE تكرارية",
      "دوال نافذة ومجموعات ومحاور وتقارير تحليلية",
      "DDL قيود ومفاتيح وDML وUPSERT بأمان",
      "تطبيع وفهارس EXPLAIN ومعاملات ACID",
      "مشروع متجر إنتاجي وأمن حقن وشهادة إتمام",
    ],
    roadmapEn: [
      "Relational model, keys, and an SQLite store database",
      "SELECT, WHERE, sorting, NULL, expressions, and CASE",
      "GROUP BY aggregation, HAVING, and JOIN",
      "Self and anti joins, subqueries, recursive CTEs",
      "Window functions, set operations, pivots, analytics reports",
      "DDL constraints and keys, safe DML and UPSERT",
      "Normalization, EXPLAIN indexes, ACID transactions",
      "Production store capstone, injection security, certificate",
    ],
    lessons: [...sqlUnit1Lessons, ...sqlUnit2Lessons, ...sqlUnit3Lessons],
  },
  {
    slug: "web-security",
    code: "AppSec",
    playgroundMode: "readonly",
    languageLabel: "Web Security / JavaScript & Python",
    titleAr:
      "أمن تطبيقات الويب (Web Application Security): من OWASP Top 10 إلى تدقيق تطبيق آمن",
    titleEn:
      "Web Application Security: From the OWASP Top 10 to Auditing a Secure App",
    descriptionAr:
      "مسار جامعي متخصص في أمن تطبيقات الويب رابع كورسات مجال الأمن السيبراني والشبكات بعد أساسيات الشبكات وLinux ومدخل إلى الأمن السيبراني، دفاعي أخلاقي بالكامل: عقلية أمن ونمذجة تهديدات وحدود ثقة، خريطة OWASP Top 10، HTTP وكوكيز ونفس أصل وCORS، تحقق مدخلات وترميز مخرجات، وقاية حقن SQL وXSS وCSRF وخطف نقر، ثم مصادقة وكلمات مرور وMFA ومفاتيح مرور، جلسات ورموز وJWT وOAuth، تفويض وكسر تحكم وصول وIDOR، ترويسات أمان وCSP وTLS، SSRF وطلبات صادرة، رفع ملفات واجتياز مسارات، أسرار وتشفير وحماية بيانات، وصولًا إلى تصميم آمن ومنطق أعمال وسباقات معاملات، أمن API وGraphQL، تبعيات وسلسلة إمداد وإعدادات، تسجيل ومراقبة واستجابة حوادث، اختبار أمني SAST وDAST وSCA وفازينغ، مختبر آمن معزول وإفصاح مسؤول، ومشروع ختامي تدقيق وتحصين تطبيق كامل بسلّم التقييم 100 نقطة، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized web application security track, fourth in the cybersecurity and networking domain after Networking Fundamentals, Linux, and Introduction to Cybersecurity, fully defensive and ethical: security mindset, threat modeling, and trust boundaries; the OWASP Top 10 map; HTTP, cookies, same-origin policy, and CORS; input validation and output encoding; SQL injection, XSS, CSRF, and clickjacking prevention; then authentication, passwords, MFA, and passkeys; sessions, tokens, JWT, and OAuth; authorization, broken access control, and IDOR; security headers, CSP, and TLS; SSRF and outbound requests; file upload and path traversal; secrets, cryptography, and data protection; through secure design, business logic, and transaction races; API and GraphQL security; dependencies, supply chain, and configuration; logging, monitoring, and incident response; SAST, DAST, SCA, and fuzzing security testing; a safe isolated lab and responsible disclosure; and a capstone auditing and hardening a complete app with a 100-point rubric, with 60% unit gates and a certificate.",
    levelAr: "متوسط إلى متقدم · يتطلب أساسيات ويب وشبكات",
    levelEn: "Intermediate to advanced · requires web & networking basics",
    roadmapAr: [
      "عقلية أمن ونمذجة تهديدات وخريطة OWASP Top 10",
      "HTTP وكوكيز وCORS وتحقق مدخلات وترميز مخرجات",
      "وقاية حقن SQL وXSS وCSRF وخطف نقر",
      "مصادقة وMFA وجلسات وJWT وOAuth وتفويض IDOR",
      "ترويسات وCSP وTLS وSSRF ورفع ملفات وأسرار وتشفير",
      "تصميم آمن ومنطق أعمال وأمن API وسلسلة إمداد",
      "تسجيل ومراقبة واستجابة واختبار أمني ومختبر آمن",
      "مشروع ختامي تدقيق تطبيق بسلّم التقييم 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Security mindset, threat modeling, and the OWASP Top 10 map",
      "HTTP, cookies, CORS, input validation, and output encoding",
      "SQL injection, XSS, CSRF, and clickjacking prevention",
      "Authentication, MFA, sessions, JWT, OAuth, and IDOR authorization",
      "Headers, CSP, TLS, SSRF, file upload, secrets, and cryptography",
      "Secure design, business logic, API security, and supply chain",
      "Logging, monitoring, response, security testing, and a safe lab",
      "Capstone app audit with a 100-point rubric and certificate",
    ],
    lessons: [
      ...webSecurityUnit1Lessons,
      ...webSecurityUnit2Lessons,
      ...webSecurityUnit3Lessons,
    ],
  },
  {
    slug: "computer-science-foundations",
    code: "CS",
    playgroundMode: "readonly",
    languageLabel: "Computer Science / Python",
    titleAr:
      "مدخل إلى علوم الحاسوب: من البت والمنطق إلى نظرية الحوسبة ومهنة (Introduction to Computer Science)",
    titleEn:
      "Introduction to Computer Science: From Bits and Logic to Theory and Career",
    descriptionAr:
      "مسار جامعي تأسيسي يفتتح مجال علوم الحاسوب والرياضيات وخريطة المجال كله بعمق مدخل قبل كورساته المتخصصة: ما علوم الحاسوب والحوسبة والتجريد وطبقات النظام، تمثيل بيانات بالبت والبايت والثنائي والسداسي عشر والمكمل الثنائي والفيض، أعداد عائمة IEEE 754 ونصوص Unicode وUTF-8 ووسائط وضغط، منطق بوليني وبوابات وجداول حقيقة ودي مورغان ودائرة جمع، خوارزميات بحث وفرز وBig-O وتكرار وصحة، هياكل بيانات ومكدسات وطوابير وأشجار وتجزئة وأنواع مجردة، ثم معمارية حاسوب ومعالج وهرم ذاكرة وكاش ونوى، أنظمة تشغيل ونواة وعمليات وجدولة وذاكرة افتراضية وملفات، لغات برمجة وأنماط وأنواع وإدارة ذاكرة واختيار لغة، مترجمات ومفسرات وAST وآلات افتراضية وJIT ورسائل أخطاء، شبكات وإنترنت وحزم وDNS وTCP وUDP وHTTP وHTTPS، أمن وخصوصية وتشفير وتجزئة ومصادقة وأقل امتياز، وصولًا إلى نظرية حوسبة وتورينغ ومشكلة توقف وP مقابل NP وحوسبة كمومية، قواعد بيانات وSQL وفهارس ومعاملات ACID، تاريخ حوسبة من الخوارزمي وآدا لوفلايس إلى ويب وذكاء اصطناعي، أخلاقيات خصوصية وتحيز وإتاحة واستدامة، مشروع ختامي محاكاة حاسوب مصغر بسلّم التقييم 100 نقطة، وخارطة طريق مهنية وخطة 90 يومًا، ببوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level foundations track opening the computer science and mathematics domain and mapping the whole field at entry depth before its specialized courses: what computer science, computation, abstraction, and system layers are; data representation with bits, bytes, binary, hex, two's complement, and overflow; IEEE 754 floating point, Unicode and UTF-8 text, media, and compression; Boolean logic, gates, truth tables, De Morgan, and an adder circuit; search and sort algorithms, Big-O, recursion, and correctness; data structures, stacks, queues, trees, hashing, and abstract types; then computer architecture, CPU, memory hierarchy, cache, and cores; operating systems, kernel, processes, scheduling, virtual memory, and files; programming languages, paradigms, types, memory management, and language choice; compilers, interpreters, AST, virtual machines, JIT, and error messages; networks and internet, packets, DNS, TCP, UDP, HTTP, and HTTPS; security and privacy, encryption, hashing, authentication, and least privilege; through theory of computation, Turing, halting problem, P versus NP, and quantum computing; databases, SQL, indexes, and ACID transactions; history of computing from al-Khwarizmi and Ada Lovelace to web and AI; ethics of privacy, bias, accessibility, and sustainability; a mini-computer capstone with a 100-point rubric; and a career roadmap with a 90-day plan, with 60% unit gates and a certificate.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "حوسبة وتجريد وطبقات نظام وتمثيل بيانات ثنائي (Computation and Binary Data)",
      "عائم وUnicode ووسائط وضغط ومنطق وبوابات (Floating Point, Unicode, Logic Gates)",
      "خوارزميات وBig-O وهياكل بيانات وتجريد (Algorithms and Data Structures)",
      "معمارية ومعالج وذاكرة وأنظمة تشغيل وجدولة (Architecture and Operating Systems)",
      "لغات وأنماط ومترجمات وآلات افتراضية (Languages and Compilers)",
      "شبكات وإنترنت وأمن وخصوصية وتشفير (Networks and Security)",
      "نظرية حوسبة وقواعد بيانات وتاريخ وأخلاقيات (Theory, Databases, History, Ethics)",
      "مشروع حاسوب مصغر وخارطة طريق وشهادة إتمام (Capstone and Career Roadmap)",
    ],
    roadmapEn: [
      "Computation, abstraction, layers, and binary data representation",
      "Floating point, Unicode, media, compression, logic, and gates",
      "Algorithms, Big-O, data structures, and abstraction",
      "Architecture, CPU, memory, operating systems, and scheduling",
      "Languages, paradigms, compilers, and virtual machines",
      "Networks, internet, security, privacy, and encryption",
      "Theory of computation, databases, history, and ethics",
      "Mini-computer capstone, career roadmap, and completion certificate",
    ],
    lessons: [
      ...csFoundationsUnit1Lessons,
      ...csFoundationsUnit2Lessons,
      ...csFoundationsUnit3Lessons,
    ],
  },
  {
    slug: "ethical-security-labs",
    code: "Labs",
    playgroundMode: "readonly",
    languageLabel: "Ethical Security Labs / Linux & Python",
    titleAr:
      "مختبرات الأمن الأخلاقي (Ethical Security Labs): من التفويض والعزل إلى تقييم مصرح وتحصين موثق",
    titleEn:
      "Ethical Security Labs: From Authorization and Isolation to an Authorized Assessment and Documented Hardening",
    descriptionAr:
      "مسار عملي متخصص في مختبرات الأمن الأخلاقي، دفاعي مصرح بالكامل: أخلاقيات وتفويض وقواعد اشتباك ونطاق مكتوب، معمارية مختبر معزول بشبكة مضيف فقط ولقطات واختبار عزل، أهداف تدريبية ضعيفة عمدًا تعمل محليًا، منهجية اختبار وتوثيق أدلة، محطة أدوات موثوقة المصدر، مراقبة حركة ووكيل اعتراض على هدفك المحلي، ثم جرد شبكة وخدمات، مختبر ويب للمصادقة والتحكم بالوصول بحسابَي اختبار، تحقق مدخلات بعلامات آمنة ضد الحقن وXSS، كلمات مرور وتجزئة ومصادقة متعددة، سجلات وكشف بعين زرقاء، فحص ثغرات وفرز بسياق محلي، وصولًا إلى تحصين بمعايير مرجعية وأقل امتياز، محاكاة توعية أخلاقية بلا إحراج ولا جمع أسرار، سلامة مختبر سحابي في حسابك الخاص، تقارير وإصلاح وإعادة اختبار، مكافآت ثغرات وإفصاح مسؤول، ومشروع ختامي تقييم مختبر مصرح وتحصينه بروبرك 100 نقطة، ببوابات وحدات 60% وشهادة. ووحدة عملية موسعة في Kali Linux: تثبيت معزول موثق البصمة، استطلاع Recon وOSINT بحدود مصرحة، Nmap وWireshark وMetasploit وأدوات ويب وكلمات مرور ضد أهداف مختبرك فقط، وهندسة اجتماعية بأنواعها ومحاكاة أخلاقية وتمارين طاولة بلا خداع حقيقي ولا جمع أسرار. كل نشاط عملي على أنظمة تملكها أو أُذن لك صراحة باختبارها فقط.",
    descriptionEn:
      "A specialized hands-on ethical security labs track, fully defensive and authorized: ethics, authorization, rules of engagement, and written scope; isolated lab architecture with host-only networking, snapshots, and isolation testing; deliberately weak training targets running locally; testing methodology and evidence documentation; a trustworthy-source tooling workstation; traffic observation and an intercepting proxy against your local target; then network and service inventory, a web lab for authentication and access control with two test accounts, input validation with safe markers against injection and XSS, passwords, hashing, and multi-factor authentication, logs and blue-team detection, vulnerability scanning and local-context triage, through benchmark hardening and least privilege, ethical awareness simulation without embarrassment or secret collection, cloud lab safety in your own account, reporting, remediation, and retesting, bug bounty and responsible disclosure, and a capstone authorized lab assessment and hardening with a 100-point rubric, with 60% unit gates and a certificate. Plus an expanded practical Kali Linux unit: isolated checksum-verified installation, authorized Recon and OSINT, Nmap, Wireshark, Metasploit, and web and password tools against your lab targets only, and social engineering types with ethical simulation and tabletop exercises without real deception or secret collection. Every hands-on activity targets only systems you own or are explicitly permitted to test.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "أخلاقيات وتفويض ونطاق ومعمارية مختبر معزول وأهداف محلية",
      "منهجية وأدلة وأدوات موثوقة ومراقبة حركة ووكيل اعتراض",
      "جرد شبكة وخدمات ومختبر ويب مصادقة وتفويض بحسابين",
      "مدخلات بعلامات آمنة وكلمات مرور وسجلات وكشف أزرق",
      "فحص ثغرات وفرز وتحصين بمعايير وأقل امتياز وقياس",
      "Kali عمليًا: تثبيت واستطلاع وNmap وWireshark وMetasploit وأدوات ويب وكلمات مرور وهندسة اجتماعية أخلاقية",
      "توعية أخلاقية وسلامة سحابة وتقارير وإفصاح مسؤول",
      "مشروع ختامي تقييم مصرح وتحصين بروبرك 100 نقطة وشهادة",
    ],
    roadmapEn: [
      "Ethics, authorization, scope, isolated lab architecture, local targets",
      "Methodology, evidence, trustworthy tools, traffic and proxy observation",
      "Network and service inventory, web auth and authorization lab with two accounts",
      "Safe-marker inputs, passwords, logs, and blue-team detection",
      "Vulnerability scanning, triage, benchmark hardening, least privilege, measurement",
      "Kali in practice: installation, reconnaissance, Nmap, Wireshark, Metasploit, web and password tools, ethical social engineering",
      "Ethical awareness, cloud safety, reporting, responsible disclosure",
      "Capstone authorized assessment and hardening, 100-point rubric, certificate",
    ],
    lessons: [
      ...ethicalUnit1Lessons,
      ...ethicalUnit2Lessons,
      ...ethicalUnit4Lessons,
      ...ethicalUnit3Lessons,
    ],
  },
  {
    slug: "soc-incident-response",
    code: "SOC",
    playgroundMode: "readonly",
    languageLabel: "SOC / Python & Log Analysis",
    titleAr:
      "عمليات الأمن والاستجابة للحوادث (SOC & Incident Response): من تنبيه خام إلى تعافٍ موثق",
    titleEn:
      "Security Operations and Incident Response (SOC): From Raw Alert to Documented Recovery",
    descriptionAr:
      "مسار جامعي متخصص دفاعي بالكامل في عمليات الأمن والاستجابة للحوادث: مهمة مركز عمليات الأمن وأدواره ورحلة التنبيه، مشهد التهديدات وإطار MITRE ATT&CK وسلسلة القتل، مصادر السجلات والقياس عن بُعد ومزامنة الوقت، منصة SIEM والتطبيع والربط، هندسة الكشف وضبط الإيجابيات الكاذبة، فرز التنبيهات والأولويات واتفاقيات الخدمة، استخبارات التهديدات والصيد وأدوات EDR وSOAR، ثم دورة حياة الاستجابة NIST وسير التحقيق والخط الزمني والنطاق، وحوادث اختراق الهوية والبرمجيات الخبيثة والتصيد والشبكة والسحابة، وصولًا إلى قرارات الاحتواء والاستئصال والتعافي، الأدلة الجنائية الرقمية وسلسلة الحيازة، تواصل الحوادث والالتزامات القانونية وحوكمة الفدية، أدلة الاستجابة وتمارين المحاكاة، مقاييس النضج وإرهاق المحللين، مختبر منزلي آمن ومسار مهني، ومشروع ختامي محاكاة حادثة كاملة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level, fully defensive specialized track in security operations and incident response: SOC mission, roles, and the alert journey; threat landscape, MITRE ATT&CK, and the kill chain; log sources, telemetry, and time synchronization; SIEM, normalization, and correlation; detection engineering and false-positive tuning; alert triage, prioritization, and SLAs; threat intelligence, hunting, EDR, and SOAR; then the NIST response lifecycle, investigation workflow, timeline, and scope; identity, malware, phishing, network, and cloud incidents; through containment, eradication, and recovery decisions; digital forensics and chain of custody; incident communications, legal obligations, and ransomware governance; playbooks and tabletop exercises; maturity metrics and analyst burnout; a safe home lab and career path; and a capstone full-incident simulation with a 100-point rubric, with an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "مهمة SOC وأدواره ورحلة تنبيه من حدث إلى حادثة",
      "MITRE ATT&CK وسلسلة قتل وخريطة تغطية كشف",
      "مصادر سجلات وقياس عن بُعد ووقت موحد وSIEM وتطبيع وربط",
      "هندسة كشف وفرز وأولويات وSLA واستخبارات وصيد وEDR وSOAR",
      "دورة NIST وتحقيق وخط زمني ونطاق وحوادث هوية وجهاز وتصيد",
      "حوادث شبكة وسحابة وقرارات احتواء واستئصال وتعافٍ",
      "أدلة جنائية وتواصل وقانون وفدية وأدلة استجابة وتمارين",
      "مقاييس ونضج ومختبر آمن ومشروع ختامي بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "SOC mission, roles, and the alert journey from event to incident",
      "MITRE ATT&CK, kill chain, and detection coverage map",
      "Log sources, telemetry, unified time, SIEM, normalization, correlation",
      "Detection engineering, triage, priorities, SLA, intel, hunting, EDR, SOAR",
      "NIST lifecycle, investigation, timeline, scope, identity/endpoint/phishing incidents",
      "Network and cloud incidents; containment, eradication, recovery decisions",
      "Forensics, communications, legal, ransomware, playbooks, tabletops",
      "Metrics, maturity, safe lab, capstone with 100-point rubric and certificate",
    ],
    lessons: [...socUnit1Lessons, ...socUnit2Lessons, ...socUnit3Lessons],
  },
  {
    slug: "cloud-security",
    code: "CloudSec",
    playgroundMode: "readonly",
    languageLabel: "Cloud Security / AWS · Azure · Google Cloud",
    titleAr:
      "أمن الحوسبة السحابية (Cloud Security): من المسؤولية المشتركة إلى منطقة هبوط آمنة مدققة",
    titleEn:
      "Cloud Security: From the Shared Responsibility Model to an Audited Secure Landing Zone",
    descriptionAr:
      "مسار جامعي متخصص في أمن الحوسبة السحابية ضمن مجال الأمن السيبراني بعد مدخل الأمن السيبراني وأمن تطبيقات الويب وأساسيات الشبكات وLinux، دفاعي أخلاقي متعدد السحابات: مسؤولية مشتركة ومنطقة هبوط آمنة، هوية IAM وأقل امتياز واتحاد وMFA، منظمات وحسابات متعددة وحواجز حماية، شبكة سحابية خاصة وحافة WAF، حماية بيانات وتشفير مغلف KMS، أسرار وهوية عبء عمل وOIDC، سجلات تدقيق وجرد وتنبيهات، ثم تحصين حوسبة وصور ذهبية وIMDSv2، حاويات وKubernetes، خادميات وخدمات مُدارة، بنية ككود وسياسات ككود، DevSecOps وسلسلة إمداد وSBOM وتوقيع، قواعد وتخزين ونسخ مقفلة ضد فدية، مرونة وأمن كلفة، وصولًا إلى وضعية CSPM وCNAPP ومسارات هجوم، هندسة كشف وربط إشارات، استجابة حوادث سحابية، امتثال وحوكمة وأدلة مستمرة، ثقة معدومة وتعدد سحابات وSaaS، مراجعة معمارية آمنة، ومشروع ختامي منطقة هبوط آمنة مدققة بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized cloud security track in the cybersecurity domain after Cybersecurity Foundations, Web Application Security, Networking Fundamentals, and Linux; defensive, ethical, and multi-cloud: shared responsibility and secure landing zones; IAM identity, least privilege, federation, and MFA; organizations, multi-account strategy, and guardrails; private cloud networking and WAF edge; data protection and KMS envelope encryption; secrets, workload identity, and OIDC; audit logging, inventory, and alerting; then compute hardening, golden images, and IMDSv2; containers and Kubernetes; serverless and managed services; infrastructure and policy as code; DevSecOps, supply chain, SBOM, and signing; databases, storage, and locked backups against ransomware; resilience and cost security; through CSPM/CNAPP posture and attack paths, detection engineering and signal correlation, cloud incident response, compliance and governance with continuous evidence, zero trust, multi-cloud and SaaS, secure architecture review, and a capstone audited secure landing zone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "مسؤولية مشتركة ومنطقة هبوط وهوية IAM وأقل امتياز",
      "منظمات وحواجز وشبكة خاصة وحافة WAF",
      "بيانات وتشفير KMS وأسرار OIDC وسجلات وجرد",
      "حوسبة وحاويات Kubernetes وخادميات آمنة",
      "بنية ككود وDevSecOps وسلسلة إمداد وSBOM",
      "قواعد ونسخ مقفلة ومرونة وأمن كلفة",
      "وضعية CSPM وكشف واستجابة وامتثال وثقة معدومة",
      "مراجعة معمارية ومشروع منطقة هبوط بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Shared responsibility, landing zones, IAM, least privilege",
      "Organizations, guardrails, private networking, WAF edge",
      "Data, KMS encryption, OIDC secrets, logging, inventory",
      "Secure compute, Kubernetes containers, serverless",
      "IaC, DevSecOps, supply chain, and SBOM",
      "Databases, locked backups, resilience, cost security",
      "CSPM posture, detection, response, compliance, zero trust",
      "Architecture review and landing-zone capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...cloudSecurityUnit1Lessons,
      ...cloudSecurityUnit2Lessons,
      ...cloudSecurityUnit3Lessons,
    ],
  },
  {
    slug: "database-fundamentals",
    code: "DB",
    playgroundMode: "readonly",
    languageLabel: "Database / SQL & Systems",
    titleAr:
      "أساسيات قواعد البيانات (Database Fundamentals): من النمذجة والتطبيع إلى التوزيع والتشغيل الآمن",
    titleEn:
      "Database Fundamentals: From Modeling and Normalization to Distribution and Safe Operations",
    descriptionAr:
      "مسار جامعي في أساسيات قواعد البيانات على نظام عيادة وحجوزات يرافقك طوال الكورس: لماذا نظام إدارة قواعد البيانات ومعماريته، نماذج البيانات العلائقية والمستندية والرسمية، نمذجة الكيانات والعلاقات وتحويلها لجداول، جبر علائقي وتبعيات وظيفية وإغلاق ومفاتيح، تطبيع حتى بويس-كود، ثم تخزين وصفحات وذاكرة مؤقتة وفهارس شجرية ومركبة وتحسين استعلام ومعاملات ACID وقابلية تسلسل وتزامن وأقفال وMVCC واسترجاع بسجل كتابة مسبقة وسلامة بقيود وعروض ومحفزات، وصولًا إلى أمن أدوار وصفوف وحقن وتوزيع ونسخ وتجزئة وCAP ونمذجة NoSQL ومستودعات OLAP وتشغيل بتوافر عالٍ وترحيلات ومراقبة واختيار قاعدة بمعايير، ومشروع ختامي قاعدة عيادة متكاملة بروبرك 100 نقطة وبوابات وحدات 60% وشهادة، مع محاكاة تفاعلية في كل درس.",
    descriptionEn:
      "A university-level database fundamentals track on a clinic appointment system accompanying you throughout: why a DBMS and its architecture, relational, document, and graph data models, entity-relationship modeling and mapping to tables, relational algebra, functional dependencies, closure and keys, normalization to Boyce-Codd, then storage, pages, buffer pool, tree and composite indexes, query optimization, ACID transactions and serializability, concurrency, locking and MVCC, write-ahead-log recovery, integrity with constraints, views, and triggers, through role and row security and injection prevention, distribution, replication, sharding and CAP, NoSQL modeling, OLAP warehousing, high-availability operations, migrations and monitoring, and criteria-based database choice, ending in a complete clinic database capstone with a 100-point rubric, 60% unit gates, a certificate, and an interactive simulation in every lesson.",
    levelAr: "مبتدئ إلى متوسط",
    levelEn: "Beginner to intermediate",
    roadmapAr: [
      "نظام إدارة ونماذج بيانات ونمذجة كيانات وعلاقات",
      "تحويل لجداول وجبر علائقي وتبعيات وتطبيع",
      "تخزين وصفحات وفهارس وتحسين استعلام",
      "معاملات وتزامن واسترجاع وسلامة قيود",
      "أمن أدوار وصفوف وتوزيع وCAP وNoSQL",
      "مستودعات OLAP وتشغيل واختيار قاعدة",
      "مشروع عيادة متكامل بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "DBMS, data models, entity-relationship modeling",
      "Mapping to tables, relational algebra, dependencies, normalization",
      "Storage, pages, indexes, query optimization",
      "Transactions, concurrency, recovery, constraint integrity",
      "Role and row security, distribution, CAP, NoSQL",
      "OLAP warehousing, operations, database choice",
      "Complete clinic capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...databaseUnit1Lessons,
      ...databaseUnit2Lessons,
      ...databaseUnit3Lessons,
    ],
  },
  {
    slug: "postgresql",
    code: "Postgres",
    playgroundMode: "readonly",
    languageLabel: "PostgreSQL / SQL",
    titleAr:
      "PostgreSQL: من أول قاعدة متجر (Store Database) إلى تشغيل إنتاجي متعدد المستأجرين (Multi-Tenant Production)",
    titleEn:
      "PostgreSQL: From Your First Store Database to Multi-Tenant Production Operations",
    descriptionAr:
      "مسار جامعي متخصص في PostgreSQL ضمن مجال قواعد البيانات بعد أساسيات SQL، على قاعدة متجر SaaS ترافقك طوال الكورس: معمارية عنقود وقاعدة ومخطط وpsql، أنواع وهوية وUUID ومال ووقت، DDL وقيود إقصاء وترحيلات توسع وانكماش، استعلامات DISTINCT ON وUPSERT وLATERAL، JSONB ومصفوفات ونطاقات، بحث نصي كامل وtrigram عربي وإنجليزي، طرق مادية وCTE ونوافذ تحليلات، ثم فهارس B-tree مركبة وجزئية ومغطية وأنواع GIN وGiST وBRIN، EXPLAIN ومخطط وإحصاءات، MVCC وVACUUM وانتفاخ وتجميد، معاملات وعزل وقفل وطابور SKIP LOCKED، PL/pgSQL ومشغلات تدقيق وLISTEN/NOTIFY، وصولًا إلى أدوار وRLS مستأجرين وpg_hba وTLS وSCRAM وحقن، نسخ PITR ونسخة جاهزة وتجاوز فشل، تقسيم وPgBouncer وتوسع، مراقبة وضبط وترقيات وامتدادات، ومشروع ختامي متجر SaaS إنتاجي بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized PostgreSQL track in the databases domain after SQL Fundamentals, on a SaaS store database accompanying you throughout: cluster/database/schema architecture and psql; types, identity, UUID, money, and time; DDL, exclusion constraints, and expand-contract migrations; DISTINCT ON, UPSERT, and LATERAL querying; JSONB, arrays, and ranges; Arabic and English full-text and trigram search; materialized views, CTEs, and window analytics; then composite, partial, and covering B-tree indexes and GIN, GiST, and BRIN types; EXPLAIN, planner, and statistics; MVCC, VACUUM, bloat, and freezing; transactions, isolation, locking, and SKIP LOCKED queues; PL/pgSQL, audit triggers, and LISTEN/NOTIFY; through roles, tenant RLS, pg_hba, TLS, SCRAM, and injection defense; PITR backup, standby, and failover; partitioning, PgBouncer, and scaling; monitoring, tuning, upgrades, and extensions; and a production SaaS store capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "معمارية وpsql وأنواع وهوية وDDL وترحيلات آمنة",
      "استعلامات مميزة وJSONB وبحث نصي وتحليلات نوافذ",
      "فهارس B-tree وGIN وGiST وBRIN وEXPLAIN وإحصاءات",
      "MVCC وVACUUM ومعاملات عزل وقفل وطابور مهام",
      "PL/pgSQL ومشغلات تدقيق وإشعارات معاملات",
      "أدوار وRLS مستأجرين وpg_hba وTLS وحقن SQL",
      "نسخ PITR ونسخة جاهزة وتجاوز وتقسيم وتجميع اتصالات",
      "مراقبة وضبط وترقيات ومشروع SaaS بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "Architecture, psql, types, identity, DDL, safe migrations",
      "Distinctive querying, JSONB, full-text search, window analytics",
      "B-tree, GIN, GiST, BRIN indexes, EXPLAIN, and statistics",
      "MVCC, VACUUM, transaction isolation, locking, job queues",
      "PL/pgSQL, audit triggers, and transactional notifications",
      "Roles, tenant RLS, pg_hba, TLS, and SQL injection defense",
      "PITR backup, standby, failover, partitioning, connection pooling",
      "Monitoring, tuning, upgrades, SaaS capstone rubric 100, certificate",
    ],
    lessons: [
      ...postgresqlUnit1Lessons,
      ...postgresqlUnit2Lessons,
      ...postgresqlUnit3Lessons,
    ],
  },
  {
    slug: "mongodb",
    code: "MongoDB",
    playgroundMode: "readonly",
    languageLabel: "MongoDB / mongosh & Node.js",
    titleAr:
      "MongoDB وقواعد NoSQL (MongoDB and NoSQL Databases): من أول مستند (Document) إلى طبقة بيانات إنتاجية",
    titleEn:
      "MongoDB and NoSQL Databases: From First Document to a Production Data Layer",
    descriptionAr:
      "مسار جامعي متخصص في MongoDB وقواعد NoSQL ضمن عائلة قواعد البيانات بعد أساسيات SQL، على متجر إلكتروني حقيقي يرافقك طوال الكورس: عائلات NoSQL ونموذج المستند وBSON ومتى لا تستخدم MongoDB، عمليات CRUD ومرشحات وإسقاط وترقيم صفحات، تعديل ذري وupsert وعمليات جماعية، عوامل استعلام عميقة ومصفوفات و$elemMatch وغياب وNULL، نمذجة تضمين وإشارة ومرجع ممتد ومجموعة فرعية، أنماط مخطط وتحقق $jsonSchema وإصدار مخطط، ثم خط تجميع $match و$group و$unwind وربط $lookup وواجهات $facet ونوافذ، فهارس مركّبة بقاعدة ESR وexplain واستعلام مغطى وفهارس متخصصة فريدة ونصية وجغرافية وTTL، معاملات متعددة المستندات ومخاوف اتساق، تكامل Node.js وMongoose ومنع حقن NoSQL، وصولًا إلى نسخ متماثل وانتخاب وتجزئة ومفتاح تجزئة وأمن RBAC وتشفير ونسخ احتياطي واستعادة مجربة ومراقبة وبحث Atlas ومتجهات وتدفقات تغيير وترحيل من SQL، ومشروع ختامي طبقة بيانات متجر إنتاجية بروبرك 100 نقطة، بمحاكاة تفاعلية لكل درس وبوابات وحدات 60% وشهادة.",
    descriptionEn:
      "A university-level specialized MongoDB and NoSQL track in the Databases family after SQL Fundamentals, on a real online store accompanying you throughout: NoSQL families, the document model, BSON, and when not to use MongoDB; CRUD, filters, projection, and pagination; atomic updates, upsert, and bulk operations; deep query operators, arrays, $elemMatch, missing fields, and NULL; embed-versus-reference modeling, extended reference, and subset patterns; schema patterns, $jsonSchema validation, and schema versioning; then the aggregation pipeline with $match, $group, $unwind, $lookup joins, $facet, and window functions; compound indexes with the ESR rule, explain, covered queries, and specialized unique, text, geospatial, and TTL indexes; multi-document transactions and consistency concerns; Node.js and Mongoose integration with NoSQL injection prevention; through replication and elections, sharding and shard keys, RBAC security and encryption, backup with tested restore and monitoring, Atlas Search, vector search, change streams, and SQL migration; and a production store data-layer capstone with a 100-point rubric, an interactive simulation in every lesson, 60% unit gates, and a certificate.",
    levelAr: "متوسط إلى متقدم",
    levelEn: "Intermediate to advanced",
    roadmapAr: [
      "NoSQL ونموذج مستند وBSON وCRUD ومرشحات وإسقاط",
      "تعديل ذري وupsert وعوامل مصفوفات و$elemMatch وNULL",
      "نمذجة تضمين وإشارة وأنماط مخطط وتحقق $jsonSchema",
      "خط تجميع و$lookup و$facet ونوافذ وتقارير",
      "فهارس ESR وexplain وفهارس متخصصة ومعاملات اتساق",
      "تكامل Node.js وMongoose ومنع حقن NoSQL",
      "نسخ متماثل وتجزئة وأمن وتشغيل وبحث Atlas وترحيل",
      "مشروع ختامي طبقة بيانات إنتاجية بروبرك 100 وشهادة",
    ],
    roadmapEn: [
      "NoSQL, document model, BSON, CRUD, filters, projection",
      "Atomic updates, upsert, array operators, $elemMatch, NULL",
      "Embed/reference modeling, schema patterns, $jsonSchema validation",
      "Aggregation pipeline, $lookup, $facet, windows, reports",
      "ESR indexes, explain, specialized indexes, consistency transactions",
      "Node.js and Mongoose integration, NoSQL injection prevention",
      "Replication, sharding, security, operations, Atlas Search, migration",
      "Production data-layer capstone, 100-point rubric, certificate",
    ],
    lessons: [
      ...mongodbUnit1Lessons,
      ...mongodbUnit2Lessons,
      ...mongodbUnit3Lessons,
    ],
  },
];
