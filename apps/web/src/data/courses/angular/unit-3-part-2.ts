import type { CourseLesson } from "@/data/course-types";

export const angularUnit3Part2: CourseLesson[] = [
  {
    slug: "angular-architecture-patterns",
    titleAr:
      "أنماط معمارية Angular 19: المكوّنات الذكية مقابل العرضية، هيكلة الميزات، `InjectionToken`، وميزانيات الحِزم",
    titleEn:
      "Angular 19 architecture patterns: smart vs presentational components, feature folders, `InjectionToken`, and build budgets",
    summaryAr:
      "تنظيم تطبيقات Angular 19 القابلة للتوسّع والصيانة عبر فصل المكوّنات الذكية (`smart`) عن المكوّنات العرضية (`presentational`)، تصميم بنية مجلدات قائمة على الميزات (`feature-based`)، تفادي فخاخ ملفات التصدير المجمّعة (`barrel exports`) والتبعيات الدائرية (`circular dependencies`)، إدارة إعدادات البيئات باستخدام `InjectionToken` مُنمَّط، وضبط ميزانيات البناء (`build budgets`) وتحليل حجم الحِزم (`bundle analysis`).",
    summaryEn:
      "Structuring scalable, maintainable Angular 19 applications by separating smart and presentational components, organizing code in feature-based folders, avoiding barrel-export and circular-dependency traps, managing environment configuration with typed `InjectionToken`s, and enforcing build budgets with bundle analysis.",
    duration: "100 دقيقة",
    source: "https://angular.dev/style-guide",
    prerequisitesAr: [
      "إتقان المكوّنات المستقلة والإشارات (`signal()` و`computed()` و`input()` و`output()`) من الوحدة الأولى.",
      "فهم حقن التبعيات (`DI`) و`HttpClient` والتوجيه الكسول (`lazy loading`) من الوحدتين الثانية والثالثة.",
    ],
    prerequisitesEn: [
      "Comfort with standalone components and Signals (`signal()`, `computed()`, `input()`, `output()`) from Unit 1.",
      "Familiarity with Dependency Injection, `HttpClient`, and lazy-loaded routing from Units 2 and 3.",
    ],
    objectivesAr: [
      "الفصل بوضوح بين المكوّنات الذكية المسؤولة عن الحالة والاتصال بالخدمات والمكوّنات العرضية النقية المعتمدة على `input()` و`output()` و`OnPush`.",
      "تصميم هيكل مجلدات قائم على الميزات (`features/`, `core/`, `shared/`) يسهّل التوسّع والتحميل الكسول.",
      "تجنّب أخطاء التصدير المجمّع (`barrel exports`) والتبعيات الدائرية التي تُعطّل `tree-shaking` وتبطئ البناء.",
      "تهيئة إعدادات البيئات عبر `InjectionToken` مُنمَّط وضبط ميزانيات الحِزم في `angular.json` مع قراءة نتائج تحليل الحزمة.",
    ],
    objectivesEn: [
      "Clearly separate smart container components managing state and services from pure presentational components driven by `input()`, `output()`, and `OnPush`.",
      "Design a feature-based folder layout (`features/`, `core/`, `shared/`) that scales cleanly with lazy-loaded routes.",
      "Avoid barrel-export and circular-dependency pitfalls that undermine tree-shaking, chunk splitting, and build speed.",
      "Configure typed environment settings via `InjectionToken` and enforce bundle size budgets in `angular.json` alongside bundle analysis.",
    ],
    explanationAr: [
      "المعمارية القابلة للتوسع تفصل المكونات الذكية التي تجلب البيانات وتقرر عن العرضية التي تعرض وتصدر أحداثًا، وتنظم المجلدات بحسب الميزة لا بحسب نوع الملف، وتحذر ملفات التصدير المجمعة والتبعيات الدائرية التي تكسر تقسيم الحزم.",
      "إعدادات البيئة برموز حقن، وميزانيات حزم في إعدادات البناء تنذر قبل أن يتضخم التطبيق صامتًا. المعمارية الجيدة تجعل إضافة ميزة جديدة مملة ومتوقعة، وهذا مديح لا ذم.",
    ],
    explanationEn: [
      "Scalable architecture separates smart components that fetch data and decide from presentational ones that display and emit events, organizes folders by feature rather than file type, and warns against barrel exports and circular dependencies that break bundle splitting.",
      "Environment configuration via injection tokens, and bundle budgets in build config warning before the app silently bloats. Good architecture makes adding a new feature boring and predictable — that is praise, not criticism.",
    ],
    sections: [
      {
        title: {
          ar: "المكوّنات الذكية (`Smart`) مقابل المكوّنات العرضية (`Presentational`)",
          en: "Smart (container) vs presentational components",
        },
        paragraphs: {
          ar: [
            "مع نمو التطبيق، يؤدي وضع منطق جلب البيانات، وإدارة الحالة، والتنقل، وعرض الواجهة داخل مكوّن واحد إلى صعوبة الاختبار وإعادة الاستخدام. يفصل نمط **المكوّنات الذكية مقابل العرضية (`Smart vs Presentational`)** هذه المسؤوليات بوضوح تام.",
            "المكوّن **الذكي (`Smart / Container`)** يرتبط عادةً بمسار (`route`)، ويحقن الخدمات أو المخازن (`stores`) مثل `CoursesStore` أو `Router`، ويدير حالة التحميل والأخطاء، ثم يمرّر البيانات النهائية إلى المكوّنات الأبناء. في المقابل، يكون المكوّن **العرضي (`Presentational / Dumb`)** نقيًا تمامًا: لا يحقن خدمات بيانات، ويستقبل كل ما يحتاجه عبر `input()` أو `input.required()`، ويُبلِغ عن تفاعلات المستخدم عبر `output()`، ويعمل دومًا باستراتيجية `ChangeDetectionStrategy.OnPush`.",
            "هذا الفصل يجعل المكوّن العرضي قابلاً لإعادة الاستخدام في صفحات مختلفة، ويسهّل اختباره بمدخلات ثابتة دون الحاجة لمحاكاة `HttpClient` أو `Router`، كما يضمن توافقه الكامل مع التحديث الدقيق بالإشارات ووضع `zoneless`.",
          ],
          en: [
            "As an app grows, packing data fetching, state management, navigation, and UI markup into a single component makes testing and reuse painful. The **Smart vs Presentational** pattern draws a crisp boundary between orchestration and rendering.",
            "A **smart (container)** component typically maps to a route, injects stores or services (such as `CoursesStore` or `Router`), handles loading/error states, and passes plain data down to children. A **presentational** component is pure: it injects no data services, receives everything through `input()` / `input.required()`, communicates user intent via `output()`, and always runs with `ChangeDetectionStrategy.OnPush`.",
            "This separation lets you reuse presentational components across unrelated features, unit-test them with plain inputs (no `HttpClient` or `Router` mocks), and keep change detection fast and predictable.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import {
  ChangeDetectionStrategy,
  Component,
  inject,
  input,
  output,
} from "@angular/core";

export interface CourseSummary {
  id: string;
  title: string;
  progress: number;
}

// عرضي: واجهة نقية بلا حقن خدمات بيانات
@Component({
  selector: "app-course-card",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <article class="rounded-lg border p-4">
      <h3 class="font-semibold">{{ course().title }}</h3>
      <progress [value]="course().progress" max="100"></progress>
      <button type="button" (click)="opened.emit(course().id)">
        Open course
      </button>
    </article>
  \`,
})
export class CourseCardComponent {
  readonly course = input.required<CourseSummary>();
  readonly opened = output<string>();
}

// حاوية ذكية: تملك تنسيق البيانات والتنقل
@Component({
  selector: "app-courses-page",
  imports: [CourseCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    @for (course of store.courses(); track course.id) {
      <app-course-card
        [course]="course"
        (opened)="onOpenCourse($event)"
      />
    }
  \`,
})
export class CoursesPageComponent {
  protected readonly store = inject(CoursesStore);

  onOpenCourse(id: string): void {
    this.store.selectCourse(id);
  }
}`,
          expectedOutput: "[يظهر] لكل دورة بطاقة: العنوان + شريط تقدم + [Open course]\nالنقر ← يُفتح مسار الدورة عبر المخزن",
          explanation: {
            ar: "`CourseCardComponent` نقي وقابل لإعادة الاستخدام ويعتمد فقط على `input.required()` و`output()`، بينما يتحكّم `CoursesPageComponent` في جلب البيانات وإطلاق الإجراءات عبر الخدمة المحقونة.",
            en: "`CourseCardComponent` is pure and reusable—driven solely by `input.required()` and `output()`—while `CoursesPageComponent` orchestrates state and side effects through its injected store.",
          },
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين المكوّنات الذكية والعرضية",
            en: "Quick comparison: smart vs presentational components",
          },
          headers: {
            ar: [
              "المعيار",
              "المكوّن الذكي (`Smart`)",
              "المكوّن العرضي (`Presentational`)",
            ],
            en: ["Criterion", "Smart (container)", "Presentational"],
          },
          rows: [
            {
              cellsAr: [
                "حقن خدمات البيانات",
                "نعم (Stores / HTTP / Router)",
                "لا",
              ],
              cellsEn: [
                "Injects data services",
                "Yes (stores / HTTP / Router)",
                "No",
              ],
            },
            {
              cellsAr: [
                "مصدر البيانات",
                "حالة التطبيق أو مسار التوجيه",
                "`input()` / `input.required()`",
              ],
              cellsEn: [
                "Data source",
                "App state or route",
                "`input()` / `input.required()`",
              ],
            },
            {
              cellsAr: [
                "إرسال الأحداث",
                "ينفّذ الأوامر مباشرةً",
                "`output()` للأب",
              ],
              cellsEn: [
                "Handling actions",
                "Executes commands directly",
                "Emits `output()` to parent",
              ],
            },
            {
              cellsAr: [
                "سهولة الاختبار وإعادة الاستخدام",
                "متوسطة (تحتاج محاكاة خدمات)",
                "مرتفعة جدًا (مدخلات ومخرجات نقية)",
              ],
              cellsEn: [
                "Reusability & testability",
                "Medium (mocks needed)",
                "Very high (pure I/O)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بنية المجلدات القائمة على الميزات (`Feature-based Structure`)",
          en: "Feature-based folder structure",
        },
        paragraphs: {
          ar: [
            "ينصح دليل الأسلوب الرسمي في `angular.dev` بتنظيم الملفات **حسب الميزة أو النطاق الوظيفي (`feature`)** بدلًا من تجميعها حسب نوع الملف (`all components/`, `all services/`). فحين يعمل المطور على ميزة الدورات (`courses`) أو لوحة التقدّم (`progress`)، يجد كل ما يخصها في مكان واحد متماسك.",
            "يُقسَّم مجلد `src/app/` عادةً إلى ثلاث مناطق واضحة: **`core/`** للخدمات المفردة (`singletons`) والحراس والـ`interceptors` وإعدادات البيئة؛ **`shared/`** للمكوّنات العرضية والأنابيب (`pipes`) والتوجيهات القابلة لإعادة الاستخدام في أكثر من ميزة؛ و**`features/`** حيث يملك كل مجلد ميزة ملف مساراته `routes.ts` لسهولة التحميل الكسول (`loadChildren`).",
            "قاعدة الاعتماد الذهبية: يمكن لـ`features/` استيراد ما تحتاج إليه من `core/` و`shared/`، لكن **لا يجوز لـ`shared/` أو `core/` الاستيراد من `features/`**، كما يُفضَّل تجنّب استيراد ميزة من داخل ميزة أخرى مباشرةً؛ وإذا تشاركت ميزتان منطقًا ما فينبغي نقله إلى `shared/` أو طبقة نطاق مشتركة.",
          ],
          en: [
            "The official Angular style guide on `angular.dev` recommends organizing code **by feature/domain** rather than by file type (`components/`, `services/`, `models/`). When working on `courses` or `progress`, everything belonging to that feature lives together.",
            "A clean `src/app/` layout has three distinct areas: **`core/`** for app-wide singletons, guards, interceptors, and config tokens; **`shared/`** for reusable presentational UI, pipes, and directives with no domain coupling; and **`features/`**, where each feature exposes its own lazy-loaded `routes.ts`.",
            "Follow a strict dependency direction: `features/` may import from `core/` and `shared/`, whereas **`shared/` and `core/` must never import from `features/`**. Avoid direct cross-feature imports; promote genuinely shared code to `shared/` or a focused domain library.",
          ],
        },
        code: {
          language: "TEXT",
          snippet: `src/app/
├── core/
│   ├── config/
│   │   └── app-config.token.ts
│   ├── http/
│   │   └── auth.interceptor.ts
│   └── guards/
│       └── auth.guard.ts
├── shared/
│   ├── ui/
│   │   ├── progress-bar.component.ts
│   │   └── status-badge.component.ts
│   └── pipes/
│       └── duration.pipe.ts
├── features/
│   ├── courses/
│   │   ├── courses.routes.ts
│   │   ├── data-access/
│   │   │   └── courses.store.ts
│   │   ├── models/
│   │   │   └── course.model.ts
│   │   ├── components/
│   │   │   └── course-card.component.ts
│   │   └── pages/
│   │       └── courses-page.component.ts
│   └── progress/
│       └── progress.routes.ts
├── app.config.ts
└── app.routes.ts`,
          expectedOutput: "بنية مجلدات: core/ وshared/ وfeatures/ (courses وprogress)\nوapp.config.ts وapp.routes.ts في الجذر",
          explanation: {
            ar: "كل ميزة داخل `features/` تحتوي على مساراتها (`routes.ts`) وطبقة بياناتها ومكوّناتها العرضية وصفحاتها، مما يجعل التحميل الكسول وإضافة أو حذف ميزة أمرًا نظيفًا وسريعًا.",
            en: "Each feature under `features/` encapsulates its own routes, data-access store, models, presentational components, and smart pages—making lazy loading and deletion effortless.",
          },
        },
      },
      {
        title: {
          ar: "ملفات التصدير المجمّعة (`Barrel Exports`) وفخ التبعيات الدائرية",
          en: "Barrel exports and circular dependency traps",
        },
        paragraphs: {
          ar: [
            "ملف التصدير المجمّع (**Barrel file**) هو ملف `index.ts` يعيد تصدير كل الملفات داخل مجلد ما باستخدام `export * from '...'`. ورغم أنه يختصر أسطر الاستيراد، فإن الإفراط في استخدامه داخل تطبيق Angular يخلق ثلاثة مشاكل خطيرة: **التبعيات الدائرية (`circular dependencies`)**، و**إضعاف تقسيم الحِزم (`chunk splitting`) و`tree-shaking`**، و**بطء إعادة البناء** عند تعديل ملف واحد فقط.",
            "يحدث الفخ الدائري عندما يستورد `a.ts` رمزًا من `index.ts` الذي يعيد تصدير `b.ts` و`a.ts` معًا. عند التشغيل قد يظهر الخطأ الغامض `Cannot access 'X' before initialization` أو تصبح قيمة الصنف `undefined` في `providers` أو `imports`.",
            "في Angular 19، يوصى بالاعتماد على **الاستيراد المباشر للملف المطلوب** مع أسماء مستعارة واضحة في `tsconfig.json` (مثل `@core/*` و`@shared/*`) بدلًا من إنشاء `index.ts` في كل مجلد. واحتفظ بالـbarrel فقط عندما تريد تعريف واجهة عامة صغيرة ومحددة بوضوح لحزمة أو مكتبة مستقلة.",
          ],
          en: [
            "A **barrel file** is an `index.ts` that re-exports everything in a folder via `export * from '...'`. While it shortens import paths, overusing barrels inside an Angular app causes three common problems: **circular dependencies**, **weaker chunk splitting and tree-shaking**, and **slower rebuilds** because touching one file invalidates consumers of the whole barrel.",
            "The circular trap strikes when `a.ts` imports a symbol from `../index.ts`, which re-exports both `b.ts` and `a.ts`. At runtime, this can surface as `Cannot access 'X' before initialization` or an unexpectedly `undefined` token or class inside `providers` or `imports`.",
            "In Angular 19, prefer **direct imports** paired with TypeScript path aliases (`@core/*`, `@shared/*`) in `tsconfig.json` rather than dropping `index.ts` into every folder. Reserve barrels strictly for small, deliberate public entry points (for example, an Angular workspace library).",
          ],
        },
        code: {
          language: "TS",
          snippet: `// ❌ تجنّب: الاستيراد من ملف تجميع واسع داخل الميزة نفسها
// import { CourseCardComponent, CoursesStore, COURSE_LIMIT } from "./index";

// ✅ فضّل: استيرادات صريحة مباشرة (أو أسماء مسارات من tsconfig.json)
import { CourseCardComponent } from "./components/course-card.component";
import { CoursesStore } from "./data-access/courses.store";
import type { CourseSummary } from "./models/course.model";

// ملاحظة: import type يُمحى وقت الترجمة ولا ينشئ دورات وقت التشغيل أبدًا!`,
          expectedOutput: "لا خرج؛ البناء ينجح بلا تبعيات دائرية وقت التشغيل\nوimport type يُمحى كليًا من الحزمة النهائية",
          explanation: {
            ar: "الاستيراد المباشر واستخدام `import type` للأنواع فقط يمنعان التبعيات الدائرية وقت التشغيل ويضمنان أقصى استفادة من تقسيم الحِزم.",
            en: "Direct imports and `import type` for TypeScript-only interfaces prevent runtime circular dependencies and keep lazy-loaded chunks lean.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم `import type` دائمًا للواجهات والأنواع",
            en: "Always use `import type` for interfaces and type aliases",
          },
          body: {
            ar: "تُحذف استيرادات `import type` بالكامل أثناء الترجمة إلى JavaScript، فلا تترك أي أثر في الحزمة ولا تسبّب دورة اعتماد وقت التشغيل.",
            en: "`import type` declarations are completely erased when compiled to JavaScript, leaving zero bundle footprint and zero runtime cycle risk.",
          },
        },
      },
      {
        title: {
          ar: "إعدادات البيئات و`InjectionToken` المُنَمَّط",
          en: "Environment configuration and typed `InjectionToken`",
        },
        paragraphs: {
          ar: [
            "يعتمد Angular CLI على ملفات `src/environments/environment.ts` و`environment.development.ts` التي تُبدَّل تلقائيًا وقت البناء عبر `fileReplacements` في `angular.json`. لكن استيراد كائن `environment` مباشرةً داخل كل خدمة يجعل الكود متلاصقًا يصعب اختباره أو استبدال قيمه ديناميكيًا.",
            "الحل المعماري الأنظف هو تعريف **`InjectionToken<AppConfig>` مُنمَّط** وتوفير قيمته مرة واحدة في `app.config.ts` عبر دالة مزوّد مثل `provideAppConfig(...)`. بهذه الطريقة تحقن الخدمات والمكوّنات الرمز `inject(APP_CONFIG)` فتحصل على أمان نوعي كامل وسهولة فائقة في تمرير قيم بديلة أثناء الاختبارات (`providers: [{ provide: APP_CONFIG, useValue: mockConfig }]`).",
            "تذكّر قاعدة أمنية حاسمة: **لا تضع أي أسرار أو مفاتيح خاصة (`private API keys`, `client secrets`, كلمات مرور) داخل ملفات `environment.ts`**؛ فكل ما يُبنى في تطبيق المتصفح يكون ظاهرًا للمستخدم النهائي بالكامل.",
          ],
          en: [
            "Angular CLI uses `src/environments/environment.ts` and `environment.development.ts`, swapped at build time via `fileReplacements` in `angular.json`. However, importing the `environment` object directly inside services tightly couples them to a static module and makes testing harder.",
            "A cleaner pattern is defining a **typed `InjectionToken<AppConfig>`** and supplying its value once in `app.config.ts` via a helper like `provideAppConfig(...)`. Services then read `inject(APP_CONFIG)` with full TypeScript safety and trivial test overrides (`{ provide: APP_CONFIG, useValue: mockConfig }`).",
            "Crucial security rule: **never place secrets or private keys in `environment.ts`**. Everything compiled into a browser bundle is publicly readable by anyone opening DevTools.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { EnvironmentProviders, InjectionToken, makeEnvironmentProviders } from "@angular/core";

export interface AppConfig {
  readonly apiBaseUrl: string;
  readonly enableAnalytics: boolean;
  readonly requestTimeoutMs: number;
}

export const APP_CONFIG = new InjectionToken<AppConfig>("APP_CONFIG");

export function provideAppConfig(config: AppConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: APP_CONFIG, useValue: config }]);
}

// الاستخدام في app.config.ts:
// providers: [provideAppConfig(environment)]

// الاستخدام داخل أي خدمة:
// private readonly config = inject(APP_CONFIG);`,
          expectedOutput: "inject(APP_CONFIG) يعيد كائن الإعدادات الممرر في app.config.ts\n({ apiBaseUrl, enableAnalytics, requestTimeoutMs })",
          explanation: {
            ar: "`makeEnvironmentProviders` مع `InjectionToken<AppConfig>` يحصر تزويد الإعدادات على مستوى التطبيق، ويفصل الخدمات عن الاستيراد المباشر لملفات البيئة.",
            en: "`makeEnvironmentProviders` paired with `InjectionToken<AppConfig>` keeps configuration scoped to environment injectors and decouples services from static environment imports.",
          },
        },
      },
      {
        title: {
          ar: "ميزانيات البناء (`Build Budgets`) وتحليل الحِزم (`Bundle Analysis`)",
          en: "Build budgets and bundle analysis",
        },
        paragraphs: {
          ar: [
            "مع تراكم التبعيات قد يتضخّم حجم الحزمة الابتدائية (`initial bundle`) دون أن يلاحظ الفريق. تتيح Angular عبر `angular.json` ضبط **ميزانيات البناء (`budgets`)** التي تُصدر تحذيرًا (`maximumWarning`) أو تفشل البناء (`maximumError`) فور تجاوز الحجم المسموح.",
            "يراقب النوع `initial` حجم الشيفرة المطلوبة عند أول تحميل للصفحة، بينما يراقب `anyComponentStyle` حجم ملفات CSS داخل كل مكوّن على حدة لمنع تسرّب أنماط ضخمة. عند تجاوز الميزانية، استخدم أمر البناء **`ng build --stats-json`** لتوليد ملف `stats.json` (يعتمد Angular 19 افتراضيًا على `application` builder المدعوم بـ`esbuild`) ثم افحص الحِزم بأداة تحليل ميتا-ملفات `esbuild` لمعرفة المكتبة أو الاستيراد العرضي المسؤول عن الزيادة.",
          ],
          en: [
            "As dependencies pile up, an app's initial bundle can silently bloat. Angular CLI enforces **build budgets** in `angular.json`, warning (`maximumWarning`) or failing CI (`maximumError`) whenever size thresholds are crossed.",
            "The `initial` budget caps code downloaded on first load, while `anyComponentStyle` limits per-component stylesheet size. When a budget fires, run **`ng build --stats-json`** (Angular 19 uses the `esbuild`-backed `application` builder by default) and inspect the generated `stats.json` in a bundle analyzer to spot accidentally eager imports or heavy libraries.",
          ],
        },
        code: {
          language: "JSON",
          snippet: `{
  "configurations": {
    "production": {
      "budgets": [
        {
          "type": "initial",
          "maximumWarning": "500kB",
          "maximumError": "1MB"
        },
        {
          "type": "anyComponentStyle",
          "maximumWarning": "4kB",
          "maximumError": "8kB"
        }
      ],
      "outputHashing": "all"
    }
  }
}`,
          expectedOutput: "$ ng build --configuration production\nحزمة أولية فوق 500kB ← تحذير | فوق 1MB ← فشل البناء\nنمط مكوّن فوق 4kB ← تحذير | فوق 8kB ← فشل",
          explanation: {
            ar: "إعداد `budgets` داخل `production` في `angular.json` يحمي أداء التطبيق تلقائيًا في CI قبل وصول التراجع إلى المستخدمين.",
            en: "Configuring `budgets` under `production` in `angular.json` catches performance regressions automatically in CI before they reach users.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حقن `HttpClient` داخل مكوّن عرضي صغير",
          en: "Injecting `HttpClient` inside a reusable presentational component",
        },
        body: {
          ar: "حقن خدمات البيانات داخل بطاقة أو زر يمنع إعادة استخدامه ببيانات مختلفة ويضطرّك لمحاكاة الشبكة في كل اختبار. أبقِ المكوّن العرضي نقيًا باستخدام `input()` و`output()`.",
          en: "Injecting data services into a card or widget locks it to one endpoint and forces network mocks in unit tests. Keep it pure with `input()` and `output()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع `index.ts` في كل مجلد بشكل آلي",
          en: "Blindly adding `index.ts` barrels to every folder",
        },
        body: {
          ar: "التصدير المجمّع العشوائي يسبّب تبعيات دائرية خفية ويدمج مكوّنات غير مستخدمة في الحزمة الابتدائية. استخدم استيرادات مباشرة مع `path aliases`.",
          en: "Indiscriminate barrels invite subtle circular dependencies and pull unused modules into the initial bundle. Prefer direct imports with path aliases.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين أسرار الخادم في `environment.ts`",
          en: "Storing server secrets in `environment.ts`",
        },
        body: {
          ar: "ملفات البيئة تُدمج مباشرةً داخل حزمة المتصفح النهائية. احتفظ بالأسرار والمفاتيح الخاصة على الخادم فقط ومرّر روابط عامة وآمنة للواجهة.",
          en: "Environment files are compiled straight into client bundles. Keep all secrets strictly on the backend and expose only public URLs and flags.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل مكوّن متضخّم إلى ذكي + عرضي",
          en: "Exercise 1: Split a monolithic component into smart + presentational",
        },
        prompt: {
          ar: "افصل مكوّنًا يعرض قائمة مهام ويتحكّم في حذفها وتعديلها إلى مكوّنين: `TaskItemComponent` عرضي نقي (`input.required` و`output` و`OnPush`) و`TasksPageComponent` ذكي يحقن `TasksStore`.",
          en: "Split a task list component into a pure `TaskItemComponent` (`input.required`, `output`, `OnPush`) and a smart `TasksPageComponent` that injects `TasksStore`.",
        },
        requirements: {
          ar: [
            "لا يحقن `TaskItemComponent` أي خدمة.",
            "يمرّر `TaskItemComponent` معرّف المهمة فقط عبر `output<string>()`.",
            "يعمل المكوّنان مع `ChangeDetectionStrategy.OnPush`.",
          ],
          en: [
            "`TaskItemComponent` injects zero services.",
            "`TaskItemComponent` emits only the task ID via `output<string>()`.",
            "Both components use `ChangeDetectionStrategy.OnPush`.",
          ],
        },
        hint: {
          ar: "عرّف واجهة `Task` في ملف `task.model.ts` واستوردها في المكوّنين باستخدام `import type`.",
          en: "Define a `Task` interface in `task.model.ts` and import it in both components with `import type`.",
        },
        solution: {
          language: "TS",
          code: `import { ChangeDetectionStrategy, Component, inject, input, output } from "@angular/core";

export interface Task {
  id: string;
  title: string;
  done: boolean;
}

@Component({
  selector: "app-task-item",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <li class="flex items-center justify-between gap-3">
      <button type="button" (click)="toggled.emit(task().id)">
        {{ task().done ? "✓" : "○" }} {{ task().title }}
      </button>
      <button type="button" (click)="removed.emit(task().id)">Delete</button>
    </li>
  \`,
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly toggled = output<string>();
  readonly removed = output<string>();
}

@Component({
  selector: "app-tasks-page",
  imports: [TaskItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <ul>
      @for (task of store.tasks(); track task.id) {
        <app-task-item
          [task]="task"
          (toggled)="store.toggle($event)"
          (removed)="store.remove($event)"
        />
      }
    </ul>
  \`,
})
export class TasksPageComponent {
  protected readonly store = inject(TasksStore);
}`,
          explanation: {
            ar: "المكوّن العرضي قابل لإعادة الاستخدام وسهل الاختبار ببيانات ثابتة، بينما تبقى مسؤولية الحالة في `TasksPageComponent` و`TasksStore`.",
            en: "The presentational row is reusable and trivial to test with plain inputs, while state orchestration remains inside `TasksPageComponent` and `TasksStore`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إنشاء `InjectionToken` لإعدادات API",
          en: "Exercise 2: Create a typed `InjectionToken` for API config",
        },
        prompt: {
          ar: "أنشئ رمز `API_CONFIG` مُنمَّطًا يحتوي `baseUrl` و`version` مع دالة `provideApiConfig` باستخدام `makeEnvironmentProviders`، ثم احقنه داخل خدمة لقراءة الرابط الكامل.",
          en: "Create a typed `API_CONFIG` token with `baseUrl` and `version`, expose a `provideApiConfig` helper using `makeEnvironmentProviders`, and inject it in a service to build full URLs.",
        },
        requirements: {
          ar: [
            "استخدم `InjectionToken<ApiConfig>` دون `any`.",
            "أرجع `EnvironmentProviders` من الدالة `provideApiConfig`.",
          ],
          en: [
            "Use `InjectionToken<ApiConfig>` with no `any`.",
            "Return `EnvironmentProviders` from `provideApiConfig`.",
          ],
        },
        hint: {
          ar: "مرّر مصفوفة مزوّدين تحتوي `{ provide: API_CONFIG, useValue: config }` إلى `makeEnvironmentProviders`.",
          en: "Pass `[{ provide: API_CONFIG, useValue: config }]` into `makeEnvironmentProviders`.",
        },
        solution: {
          language: "TS",
          code: `import { EnvironmentProviders, Injectable, InjectionToken, inject, makeEnvironmentProviders } from "@angular/core";

export interface ApiConfig {
  readonly baseUrl: string;
  readonly version: "v1" | "v2";
}

export const API_CONFIG = new InjectionToken<ApiConfig>("API_CONFIG");

export function provideApiConfig(config: ApiConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: API_CONFIG, useValue: config }]);
}

@Injectable({ providedIn: "root" })
export class EndpointService {
  private readonly config = inject(API_CONFIG);

  url(path: string): string {
    return \`\${this.config.baseUrl}/\${this.config.version}/\${path}\`;
  }
}`,
          explanation: {
            ar: "الرمز المُنَمَّط يسمح بتغيير رابط API بسهولة بين التطوير والإنتاج والاختبار دون أي استيراد ثابت لملفات البيئة.",
            en: "The typed token makes swapping API URLs across dev, prod, and unit tests effortless without hard-coding static environment imports.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افصل المكوّنات الذكية (الحالة والخدمات) عن العرضية (`input()` و`output()` و`OnPush`) لتحسين قابلية الاختبار وإعادة الاستخدام.",
      "نظّم التطبيق حسب الميزات (`features/`, `core/`, `shared/`) والتزم باتجاه اعتماد واحد يمنع استيراد `shared` من `features`.",
      "تجنّب الإفراط في `index.ts` واستخدم استيرادات مباشرة و`import type` لتفادي التبعيات الدائرية.",
      "حقن إعدادات البيئة عبر `InjectionToken` مُنمَّط أفضل وأكثر أمانًا للاختبار من الاستيراد الثابت لـ`environment.ts`.",
      "فعّل ميزانيات البناء (`budgets`) في `angular.json` وحلّل `stats.json` عند تضخّم الحِزم.",
    ],
    takeawaysEn: [
      "Separate smart containers (state and services) from pure presentational components (`input()`, `output()`, `OnPush`).",
      "Organize by feature (`features/`, `core/`, `shared/`) and enforce one-way dependency flow.",
      "Avoid overusing `index.ts` barrels; prefer direct imports and `import type` to stop circular dependencies.",
      "Inject environment configuration through a typed `InjectionToken` rather than importing `environment.ts` directly.",
      "Enforce build `budgets` in `angular.json` and inspect `stats.json` whenever bundles grow unexpectedly.",
    ],
    glossary: [
      {
        term: "Presentational Component",
        definition: {
          ar: "مكوّن نقي يقتصر دوره على العرض وإطلاق الأحداث عبر `input()` و`output()` دون حقن خدمات بيانات.",
          en: "A pure UI component driven strictly by `input()` and `output()` with zero data-service injection.",
        },
      },
      {
        term: "Barrel Export",
        definition: {
          ar: "ملف `index.ts` يعيد تصدير عدة وحدات من مجلد واحد؛ قد يسبّب تبعيات دائرية ويضعف `tree-shaking` إن أُسيء استخدامه.",
          en: "An `index.ts` file re-exporting multiple modules from a folder; overusing it can trigger circular dependencies and hurt tree-shaking.",
        },
      },
      {
        term: "InjectionToken",
        definition: {
          ar: "مفتاح مُنمَّط يُستخدم لحقن قيم غير صنفية مثل كائنات الإعدادات أو الواجهات عبر نظام DI في Angular.",
          en: "A typed DI key used to inject non-class values such as configuration objects or interfaces.",
        },
      },
      {
        term: "Build Budget",
        definition: {
          ar: "حدّ أقصى لحجم الحِزم أو الأنماط في `angular.json` يصدر تحذيرًا أو خطأ عند تجاوزه لحماية الأداء.",
          en: "A bundle or stylesheet size threshold in `angular.json` that warns or fails the build to protect performance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  ChangeDetectionStrategy,
  Component,
  EnvironmentProviders,
  InjectionToken,
  inject,
  input,
  makeEnvironmentProviders,
  output,
  signal,
} from "@angular/core";

export interface AppConfig {
  readonly appTitle: string;
  readonly apiBaseUrl: string;
}

export const APP_CONFIG = new InjectionToken<AppConfig>("APP_CONFIG");

export function provideAppConfig(config: AppConfig): EnvironmentProviders {
  return makeEnvironmentProviders([{ provide: APP_CONFIG, useValue: config }]);
}

export interface ModuleItem {
  id: string;
  name: string;
  completed: boolean;
}

@Component({
  selector: "app-module-badge",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <button
      type="button"
      class="rounded border px-3 py-1"
      (click)="selected.emit(item().id)"
    >
      {{ item().completed ? "✓" : "○" }} {{ item().name }}
    </button>
  \`,
})
export class ModuleBadgeComponent {
  readonly item = input.required<ModuleItem>();
  readonly selected = output<string>();
}

@Component({
  selector: "app-architecture-demo",
  imports: [ModuleBadgeComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section class="space-y-3">
      <h2>{{ config.appTitle }}</h2>
      <div class="flex flex-wrap gap-2">
        @for (mod of modules(); track mod.id) {
          <app-module-badge
            [item]="mod"
            (selected)="toggleModule($event)"
          />
        }
      </div>
    </section>
  \`,
})
export class ArchitectureDemoComponent {
  protected readonly config = inject(APP_CONFIG);
  readonly modules = signal<ModuleItem[]>([
    { id: "1", name: "Core Config", completed: true },
    { id: "2", name: "Feature Routes", completed: false },
    { id: "3", name: "Build Budgets", completed: false },
  ]);

  toggleModule(id: string): void {
    this.modules.update((list) =>
      list.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m)),
    );
  }
}`,
    quiz: [
      {
        questionAr: "أي صفة تميّز المكوّن العرضي (`Presentational Component`)؟",
        questionEn: "Which trait defines a presentational component?",
        optionsAr: [
          "يحقن `HttpClient` مباشرةً لجلب بياناته الخاصة.",
          "يستقبل بياناته عبر `input()` ويرسل الأحداث عبر `output()` دون حقن خدمات بيانات.",
          "يجب أن يكون مرتبطًا بمسار توجيه (`route`) رئيسي.",
          "لا يعمل مع `ChangeDetectionStrategy.OnPush`.",
        ],
        optionsEn: [
          "It injects `HttpClient` directly to fetch its own data.",
          "It receives data via `input()` and emits events via `output()` with no data-service injection.",
          "It must always map to a top-level route.",
          "It cannot run with `ChangeDetectionStrategy.OnPush`.",
        ],
        answer: 1,
        explanationAr:
          "المكوّن العرضي نقي ويعمل بالمدخلات والمخرجات فقط مع `OnPush` ليسهل اختباره وإعادة استخدامه.",
        explanationEn:
          "Presentational components stay pure—driven by `input()`/`output()` with `OnPush`—so they are reusable and easy to test.",
      },
      {
        questionAr:
          "لماذا قد يضرّ الإفراط في ملفات التصدير المجمّعة (`index.ts`) بتطبيق Angular؟",
        questionEn:
          "Why can overusing `index.ts` barrel files hurt an Angular application?",
        optionsAr: [
          "لأن TypeScript لا يدعم صيغة `export *`.",
          "لأن Angular CLI يتجاهل كل ملف اسمه `index.ts`.",
          "لأنها تمنع استخدام `standalone components`.",
          "لأنها تسبّب تبعيات دائرية خفية وتُضعف تقسيم الحِزم (`chunk splitting`) و`tree-shaking`.",
        ],
        optionsEn: [
          "Because TypeScript does not support `export *` syntax.",
          "Because Angular CLI ignores every file named `index.ts`.",
          "Because barrels disable standalone components.",
          "Because they introduce circular dependencies and weaken chunk splitting and tree-shaking.",
        ],
        answer: 3,
        explanationAr:
          "ربط الاستيرادات عبر `index.ts` يجمع وحدات غير مطلوبة معًا ويزيد خطر الدورات وقت التشغيل ويبطئ إعادة البناء.",
        explanationEn:
          "Routing imports through broad barrels couples unrelated modules, risking runtime cycles and larger bundles.",
      },
      {
        questionAr:
          "ما الفائدة الأساسية من لفّ إعدادات البيئة داخل `InjectionToken<AppConfig>`؟",
        questionEn:
          "What is the main advantage of wrapping environment config in a typed `InjectionToken<AppConfig>`?",
        optionsAr: [
          "فصل الخدمات عن الاستيراد الثابت لـ`environment.ts` وتسهيل استبدال الإعدادات في الاختبارات بأمان نوعي.",
          "إخفاء مفاتيح API السرية عن المتصفح.",
          "إلغاء الحاجة إلى ملف `angular.json`.",
          "تشغيل المكوّنات تلقائيًا بدون `HttpClient`.",
        ],
        optionsEn: [
          "Decoupling services from static `environment.ts` imports and enabling type-safe overrides in tests.",
          "Hiding private API secrets from the browser.",
          "Eliminating the need for `angular.json`.",
          "Allowing components to fetch data without `HttpClient`.",
        ],
        answer: 0,
        explanationAr:
          "تسمح `InjectionToken` باستبدال القيم بسهولة عبر DI، لكنها لا تُخفي أي أسرار عن المستخدم النهائي في المتصفح.",
        explanationEn:
          "`InjectionToken` enables clean DI overrides and testability, though client bundles still cannot hold true secrets.",
      },
      {
        questionAr:
          "أي نوع ميزانية في `angular.json` يتحكّم في حجم الأنماط داخل كل مكوّن على حدة؟",
        questionEn:
          "Which budget type in `angular.json` caps stylesheet size per component?",
        optionsAr: [
          "`initial`",
          "`allBundles`",
          "`anyComponentStyle`",
          "`moduleStyles`",
        ],
        optionsEn: [
          "`initial`",
          "`allBundles`",
          "`anyComponentStyle`",
          "`moduleStyles`",
        ],
        answer: 2,
        explanationAr:
          "`anyComponentStyle` يضبط الحد الأقصى لحجم CSS لكل مكوّن على حدة، بينما يراقب `initial` حجم التحميل الأولي للتطبيق.",
        explanationEn:
          "`anyComponentStyle` enforces per-component CSS limits, whereas `initial` tracks the app's initial download size.",
      },
    ],
  },
  {
    slug: "angular-capstone-project",
    titleAr:
      "المشروع الختامي: لوحة تقدّم التعلّم (Standalone + Signals + `@defer` + `HttpClient` + Reactive Forms)",
    titleEn:
      "Capstone project: Learning Progress Dashboard (Standalone + Signals + `@defer` + `HttpClient` + Reactive Forms)",
    summaryAr:
      "بناء مشروع متكامل يجمع الوحدات الثلاث في Angular 19: لوحة متابعة تقدّم التعلّم باستخدام المكوّنات المستقلة والإشارات (`signal`, `computed`, `linkedSignal`)، التحميل المؤجّل `@defer` للرسوم والتحليلات، `HttpClient` مع `InjectionToken` و`store`، ونموذج تفاعلي (`Reactive Forms`) لتسجيل جلسات الدراسة، مع معيار تقييم (`rubric`) وقائمة فحص أمن وإتاحة (`a11y`) وتمارين توسعة.",
    summaryEn:
      "Building an end-to-end capstone uniting all three Angular 19 units: a Learning Progress Dashboard powered by standalone components, Signals (`signal`, `computed`, `linkedSignal`), `@defer` for analytics, `HttpClient` with a typed `InjectionToken` store, and Reactive Forms for logging study sessions—complete with an evaluation rubric, security/a11y checklist, and extension exercises.",
    duration: "120 دقيقة",
    source: "https://angular.dev/overview",
    prerequisitesAr: [
      "إكمال دروس الوحدة الأولى (المكوّنات المستقلة، الإشارات، `@if`/`@for`، و`@defer`).",
      "إكمال دروس الوحدة الثانية (`DI`، `Reactive Forms`، و`HttpClient`).",
      "إكمال دروس الوحدة الثالثة (التوجيه الكسول والأنماط المعمارية وميزانيات البناء).",
    ],
    prerequisitesEn: [
      "Completion of Unit 1 (standalone components, Signals, `@if`/`@for`, and `@defer`).",
      "Completion of Unit 2 (DI, Reactive Forms, and `HttpClient`).",
      "Completion of Unit 3 (lazy routing, architecture patterns, and build budgets).",
    ],
    objectivesAr: [
      "دمج المكوّنات المستقلة والإشارات و`@defer` و`HttpClient` و`Reactive Forms` داخل ميزة واحدة متماسكة.",
      "بناء مخزن حالة (`store`) يعتمد على الإشارات ويحسب مؤشرات الأداء (`KPIs`) عبر `computed()`.",
      "تطبيق نموذج تفاعلي مُنمَّط مع تحقق متاح (`aria-invalid` و`aria-describedby`) وتصميم متوافق مع RTL وLTR.",
      "مراجعة المشروع وفق معيار تقييم واضح وقائمة فحص الأمن والإتاحة (`a11y`) وتنفيذ توسعات عملية.",
    ],
    objectivesEn: [
      "Combine standalone components, Signals, `@defer`, `HttpClient`, and Reactive Forms into one cohesive feature.",
      "Build a signal-based store that derives dashboard KPIs cleanly with `computed()`.",
      "Implement a strictly typed reactive form with accessible validation (`aria-invalid`, `aria-describedby`) and RTL/LTR-safe layout.",
      "Review the deliverable against a clear rubric and security/a11y checklist, then tackle extension exercises.",
    ],
    explanationAr: [
      "المشروع الختامي لوحة تقدم تعلم تجمع المسار كله: مكونات مستقلة وإشارات، وتحميل مؤجل للرسوم، وعميل HTTP برمز إعدادات ومتجر حالة، ونموذج تفاعلي لتسجيل جلسات الدراسة، واختبارات على السلوك الأساسي.",
      "معايير القبول: بناء نظيف بلا تحذيرات ميزانية، وحالات تحميل وخطأ وفراغ مصممة، وتنقل كامل بلوحة المفاتيح، ولا سرّ في حزمة العميل. اجتيازها يعني جاهزية لبناء تطبيق Angular حقيقي ونشره.",
    ],
    explanationEn: [
      "The capstone is a learning-progress dashboard combining the whole track: standalone components and signals, deferred charts, an HTTP client with a config token and state store, a reactive form for logging study sessions, and tests on core behavior.",
      "Acceptance criteria: a clean build with no budget warnings, designed loading/error/empty states, complete keyboard navigation, and no secrets in the client bundle. Passing means readiness to build and ship a real Angular app.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم المشروع وربط الوحدات الثلاث",
          en: "Project design and uniting all three units",
        },
        paragraphs: {
          ar: [
            "يهدف المشروع الختامي **لوحة تقدّم التعلّم (`Learning Progress Dashboard`)** إلى إثبات قدرتك على دمج مفاهيم Angular 19 في تطبيق حقيقي منظّم، وليس مجرّد أمثلة متفرّقة. يتكوّن التطبيق من ميزة محمّلة كسولًا تحت `/dashboard` تعرض ملخّص الدقائق المكتملة ونسبة الإنجاز، ونموذجًا لتسجيل جلسة دراسة جديدة، وقائمة جلسات قابلة للتصفية، ولوحة تحليلات مؤجّلة عبر `@defer`.",
            "معماريًا، نطبّق فصل المسؤوليات بالكامل: يدير **`ProgressStore`** الاتصال بـ`HttpClient` ويحتفظ بالحالة داخل إشارات خاصة (`#sessions` و`#loading` و`#error`) مع عرضها للقراءة فقط عبر `asReadonly()`. بينما تقتصر بطاقة المؤشرات (`KpiCardComponent`) وصف الجلسة (`SessionRowComponent`) على العرض باستخدام `input.required()` و`output()` و`OnPush`.",
          ],
          en: [
            "The **Learning Progress Dashboard** capstone brings all three Angular 19 units together in one cohesive, lazy-loaded feature at `/dashboard`. It displays total study minutes and completion percentage, a reactive form to log new study sessions, a filterable session log, and a deferred analytics panel loaded via `@defer`.",
            "Architecturally, **`ProgressStore`** owns `HttpClient` calls and keeps writable state private (`#sessions`, `#loading`, `#error`), exposing read-only signals via `asReadonly()`. Presentational pieces (`KpiCardComponent`, `SessionRowComponent`) remain pure with `input.required()`, `output()`, and `OnPush`.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { Injectable, InjectionToken, computed, inject, signal } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { catchError, finalize, of } from "rxjs";

export interface StudySession {
  id: string;
  topic: string;
  minutes: number;
  completedAt: string;
}

export const PROGRESS_API_URL = new InjectionToken<string>("PROGRESS_API_URL", {
  providedIn: "root",
  factory: () => "/api/progress/sessions",
});

@Injectable({ providedIn: "root" })
export class ProgressStore {
  private readonly http = inject(HttpClient);
  private readonly apiUrl = inject(PROGRESS_API_URL);

  private readonly _sessions = signal<StudySession[]>([]);
  private readonly _loading = signal(false);
  private readonly _error = signal<string | null>(null);

  readonly sessions = this._sessions.asReadonly();
  readonly loading = this._loading.asReadonly();
  readonly error = this._error.asReadonly();

  readonly totalMinutes = computed(() =>
    this._sessions().reduce((sum, s) => sum + s.minutes, 0),
  );
  readonly sessionCount = computed(() => this._sessions().length);
  readonly goalPercent = computed(() =>
    Math.min(100, Math.round((this.totalMinutes() / 300) * 100)),
  );

  load(): void {
    this._loading.set(true);
    this._error.set(null);
    this.http
      .get<StudySession[]>(this.apiUrl)
      .pipe(
        catchError(() => {
          this._error.set("Unable to load sessions.");
          return of<StudySession[]>([]);
        }),
        finalize(() => this._loading.set(false)),
      )
      .subscribe((data) => this._sessions.set(data));
  }

  addSession(payload: Omit<StudySession, "id" | "completedAt">): void {
    const newSession: StudySession = {
      id: crypto.randomUUID(),
      ...payload,
      completedAt: new Date().toISOString(),
    };
    // تحديث متفائل غير قابل للتغيير
    this._sessions.update((list) => [newSession, ...list]);
  }
}`,
          expectedOutput: "load() ← loading=true ثم جلسات الدراسة من /api/progress/sessions\ntotalMinutes = مجموع الدقائق | goalPercent = النسبة من هدف 300\nعند خطأ ← error = \"Unable to load sessions.\" وقائمة فارغة",
          explanation: {
            ar: "المخزن `ProgressStore` يعرض إشارات للقراءة فقط وقيمًا مشتقّة عبر `computed()` ويستخدم `InjectionToken` لعنوان الـAPI حتى يسهل اختباره وتغييره بين البيئات.",
            en: "`ProgressStore` exposes read-only signals, memoized `computed()` KPIs, and an `InjectionToken` API URL for clean testability across environments.",
          },
        },
      },
      {
        title: {
          ar: "النموذج التفاعلي المُنمَّط والتحميل المؤجّل بـ`@defer`",
          en: "Strictly typed Reactive Form and `@defer` analytics panel",
        },
        paragraphs: {
          ar: [
            'لتسجيل جلسة دراسة جديدة، نستخدم **`NonNullableFormBuilder`** مع محقّقات (`validators`) صريحة للموضوع (`required` و`minLength(3)`) وعدد الدقائق (`min(5)` و`max(240)`). كما نربط رسائل الخطأ بسمتي `aria-invalid` و`aria-describedby` كي يقرأها قارئ الشاشة فورًا، ونعلن عن نجاح الحفظ داخل منطقة `aria-live="polite"`.',
            "أما قسم التحليلات الثقيل (الرسوم أو الإحصائيات التفصيلية) فيُحمَّل كسولًا باستخدام كتلة **`@defer (on viewport)`** مع حالات **`@placeholder`** و**`@loading (minimum 250ms)`** و**`@error`**. بهذا يبقى التحميل الأولي للوحة خفيفًا وتبقى ميزانية الحزمة ضمن الحدود المسموحة.",
          ],
          en: [
            'For logging a new study session, we use **`NonNullableFormBuilder`** with explicit validators (`required`, `minLength(3)` for topic; `min(5)`, `max(240)` for minutes). Validation errors link via `aria-invalid` and `aria-describedby` for screen readers, and successful submissions announce through an `aria-live="polite"` status region.',
            "The heavier analytics panel loads lazily via **`@defer (on viewport)`** with **`@placeholder`**, **`@loading (minimum 250ms)`**, and **`@error`** blocks—keeping the initial dashboard bundle lean and well within build budgets.",
          ],
        },
        code: {
          language: "HTML",
          snippet: `<form [formGroup]="form" (ngSubmit)="submit()" novalidate class="space-y-4">
  <div>
    <label for="topic">Study topic</label>
    <input
      id="topic"
      type="text"
      formControlName="topic"
      [attr.aria-invalid]="form.controls.topic.invalid && form.controls.topic.touched"
      aria-describedby="topic-error"
    />
    @if (form.controls.topic.invalid && form.controls.topic.touched) {
      <p id="topic-error" role="alert">Enter at least 3 characters.</p>
    }
  </div>

  <div>
    <label for="minutes">Minutes (5–240)</label>
    <input id="minutes" type="number" formControlName="minutes" />
  </div>

  <button type="submit" [disabled]="form.invalid">Log session</button>
</form>

@defer (on viewport) {
  <app-progress-analytics [sessions]="store.sessions()" />
} @placeholder {
  <p>Scroll down to load detailed analytics.</p>
} @loading (minimum 250ms) {
  <p aria-live="polite">Loading analytics...</p>
} @error {
  <p role="alert">Could not load analytics module.</p>
}`,
          expectedOutput: "موضوع أقصر من 3 أحرف بعد اللمس ← Enter at least 3 characters.\nنموذج غير صالح ← زر Log session معطّل\nالتمرير لأسفل ← Loading analytics... ثم تحليلات التقدم",
          explanation: {
            ar: 'تتكامل سمات الإتاحة (`for`, `aria-invalid`, `aria-describedby`, `role="alert"`) مع كتلة `@defer` التي تفصل حزمة التحليلات وتعرض حالات بديلة واضحة للمستخدم.',
            en: 'Accessibility attributes (`for`, `aria-invalid`, `aria-describedby`, `role="alert"`) pair with `@defer` to lazy-load analytics while showing clear placeholder, loading, and error states.',
          },
        },
      },
      {
        title: {
          ar: "معيار التقييم (`Rubric`) للمشروع الختامي",
          en: "Capstone evaluation rubric",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول التالي لتقييم مشروعك ذاتيًا أو أثناء مراجعة الفريق قبل التسليم. تم اختيار الأوزان بحيث تعكس توازنًا واقعيًا بين جودة المعمارية والتفاعلية والأداء والإتاحة.",
          ],
          en: [
            "Use the rubric below for self-review or peer code review before wrapping up the capstone. Weights reflect a realistic balance across architecture, reactivity, forms/HTTP, performance, and accessibility.",
          ],
        },
        table: {
          title: {
            ar: "جدول معايير تقييم لوحة تقدّم التعلّم (100%)",
            en: "Learning Progress Dashboard grading rubric (100%)",
          },
          headers: {
            ar: [
              "المحور",
              "الوزن",
              "المستوى الممتاز (`Excellent`)",
              "يحتاج تحسين (`Needs Work`)",
            ],
            en: ["Dimension", "Weight", "Excellent", "Needs work"],
          },
          rows: [
            {
              cellsAr: [
                "المعمارية وهيكل المجلدات",
                "25%",
                "فصل نظيف بين ذكي وعرضي، مسارات كسولة، `InjectionToken`، بدون دورات استيراد",
                "منطق الأعمال مكدّس في مكوّن واحد أو استخدام عشوائي للـbarrels",
              ],
              cellsEn: [
                "Architecture & folders",
                "25%",
                "Clean smart/presentational split, lazy routes, `InjectionToken`, no circular imports",
                "Business logic packed in one component or broad barrel cycles",
              ],
            },
            {
              cellsAr: [
                "الإشارات والتفاعلية",
                "20%",
                "تحديثات غير متبدّلة، `computed()` للمؤشرات، `OnPush` في كل مكوّن، بدون `effect()` لمزامنة الحالة",
                "تعديل المصفوفات في المكان أو تخزين قيم مشتقّة في إشارات منفصلة",
              ],
              cellsEn: [
                "Signals & reactivity",
                "20%",
                "Immutable updates, `computed()` KPIs, `OnPush` everywhere, no state-sync `effect()`",
                "In-place mutation or duplicating derived values in writable signals",
              ],
            },
            {
              cellsAr: [
                "النماذج و`HttpClient`",
                "20%",
                "`NonNullableFormBuilder` مُنمَّط، تحقق واضح، معالجة أخطاء HTTP وحالة تحميل",
                "نماذج غير مُنمَّطة أو تجاهل أخطاء الشبكة",
              ],
              cellsEn: [
                "Forms & `HttpClient`",
                "20%",
                "Typed `NonNullableFormBuilder`, clear validation, loading & HTTP error states",
                "Untyped forms or unhandled network errors",
              ],
            },
            {
              cellsAr: [
                "الأداء و`@defer`",
                "15%",
                "استخدام `@defer` مع حالات البديل والتحميل والخطأ والالتزام بميزانيات `angular.json`",
                "تحميل كل الرسوم والأجزاء مسبقًا وتجاوز ميزانية الحزمة",
              ],
              cellsEn: [
                "Performance & `@defer`",
                "15%",
                "`@defer` with placeholder/loading/error blocks and green `angular.json` budgets",
                "Eagerly loading heavy panels or failing size budgets",
              ],
            },
            {
              cellsAr: [
                "الأمن والإتاحة (`a11y`)",
                "20%",
                "تسميات وARIA صحيحة، لا `innerHTML` غير موثوق، لا أسرار في العميل، دعم RTL وLTR",
                "أزرار بلا أسماء، تجاهل لوحة المفاتيح، أو استخدام `bypassSecurityTrust*` بلا مبرّر",
              ],
              cellsEn: [
                "Security & a11y",
                "20%",
                "Proper labels/ARIA, no unsafe `innerHTML`, zero client secrets, RTL/LTR safe",
                "Unlabeled controls, poor keyboard flow, or unjustified `bypassSecurityTrust*`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "قائمة فحص الأمن والإتاحة (`Security & Accessibility Checklist`)",
          en: "Security and accessibility (a11y) checklist",
        },
        paragraphs: {
          ar: [
            "قبل إطلاق التطبيق للإنتاج، راجع كل بند في القائمة أدناه. توفّر Angular حماية افتراضية قوية ضد `XSS` عند استخدام الربط القياسي `{{ value }}`، لكن المسؤولية تظل على المطور عند التعامل مع DOM مباشرةً أو بناء نماذج تفاعلية.",
          ],
          en: [
            "Verify every item below before shipping to production. Angular sanitizes interpolated templates `{{ value }}` against XSS automatically, but developers still own DOM escapes, secret hygiene, and accessible semantics.",
          ],
        },
        table: {
          title: {
            ar: "بنود التحقّق الأساسية قبل التسليم",
            en: "Pre-release security & a11y checks",
          },
          headers: {
            ar: ["المجال", "البند المطلوب", "سبب الأهمية"],
            en: ["Area", "Requirement", "Why it matters"],
          },
          rows: [
            {
              cellsAr: [
                "الأمن (`XSS`)",
                "استخدم `{{ }}` وتجنّب `[innerHTML]` أو `bypassSecurityTrustHtml` للمدخلات غير الموثوقة",
                "يمنع حقن شيفرة JavaScript ضارة داخل المتصفح",
              ],
              cellsEn: [
                "Security (`XSS`)",
                "Prefer `{{ }}`; avoid `[innerHTML]` / `bypassSecurityTrustHtml` for untrusted input",
                "Prevents cross-site scripting attacks",
              ],
            },
            {
              cellsAr: [
                "الأسرار",
                "لا تضع كلمات مرور أو مفاتيح خاصة في `environment.ts` أو Git",
                "حزمة المتصفح مرئية بالكامل لأي مستخدم",
              ],
              cellsEn: [
                "Secrets",
                "Keep passwords and private API keys out of `environment.ts` and Git",
                "Browser bundles are publicly inspectable",
              ],
            },
            {
              cellsAr: [
                "الدلالات والإتاحة",
                "اربط كل حقل إدخال بوسم `<label for>` واستخدم `<button>` للأفعال و`<a>` للتنقل",
                "يضمن عمل قارئات الشاشة والتنقل بلوحة المفاتيح",
              ],
              cellsEn: [
                "Semantics & a11y",
                "Pair every input with `<label for>`, use `<button>` for actions and `<a>` for links",
                "Ensures screen-reader and keyboard usability",
              ],
            },
            {
              cellsAr: [
                "الاتجاهين RTL/LTR",
                "استخدم خصائص منطقية (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`)",
                "يجعل التخطيط سليمًا في العربية والإنجليزية دون تكرار CSS",
              ],
              cellsEn: [
                "RTL/LTR layout",
                "Use logical CSS properties (`ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`)",
                "Keeps layouts accurate in Arabic and English without duplicate styles",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبر لوحتك بلوحة المفاتيح فقط",
            en: "Do a keyboard-only pass",
          },
          body: {
            ar: "تصفّح اللوحة باستخدام `Tab` و`Shift+Tab` و`Enter` فقط. إذا علِق التركيز أو اختفى مؤشّر `focus-visible` أو لم يُقرأ خطأ النموذج، فثمة خلل إتاحة سهل الإصلاح فورًا.",
            en: "Navigate the dashboard using only `Tab`, `Shift+Tab`, and `Enter`. Any trapped focus, missing focus ring, or silent form error is quick to fix once caught.",
          },
        },
      },
      {
        title: {
          ar: "من مشروع يعمل إلى منتج يُسلَّم: قائمة الإطلاق الأخيرة",
          en: "From a working project to a shippable product: the final launch checklist",
        },
        paragraphs: {
          ar: [
            "الفرق بين مشروع تدريبي ومنتج حقيقي ليس عدد الميزات، بل ما يحدث عند الحواف: بطء الشبكة، بيانات فارغة، مستخدم بلوحة مفاتيح فقط، وخادم يرد بخطأ. لوحة تقدّم التعلّم هنا تجمع كل ما سبق، وقيمتها الحقيقية أن تختبر نفسك في هذه الحواف. ابدأ بحالات الواجهة الأربع التي يجب أن تراها بعينك قبل التسليم: حالة التحميل أثناء جلب الجلسات، وحالة الفراغ لمستخدم جديد لم يسجّل شيئًا، وحالة الخطأ عند فشل الطلب مع زر إعادة محاولة يعمل فعلًا، وحالة البيانات الطبيعية. إن غابت واحدة فالمستخدم سيواجه صفحة بيضاء صامتة في أول زيارة بطيئة.",
            "ثم الأداء: قسم التحليلات الثقيل مؤجّل بـ@defer حتى يدخل مجال الرؤية، ومعناه أن زائرًا لا يمرّر للأسفل لا يدفع كلفة تحميل الرسوم أصلًا. تحقق بنفسك في تبويب الشبكة: أعد تحميل الصفحة وراقب أن حزمة التحليلات لا تُطلب إلا عند التمرير. وقارن حجم الحزمة الأولية قبل التأجيل وبعده بأمر البناء؛ هذا الرقم هو دليلك أن التأجيل عمل، لا مجرد كود مكتوب. وبالمثل تأكد أن ميزانية البناء (Bundle Budget) لم تُتجاوز، فالتحذير الصامت اليوم يصبح بطئًا محسوسًا على هاتف متوسط غدًا.",
            "أخيرًا الأمان والإتاحة، وهما بندا رسوب فوري في التقييم: لا مفتاح سرّي ولا رمز وصول داخل كود الواجهة لأن أي زائر يستطيع قراءة الحزمة، والتحقق في النموذج تجربة استخدام فقط بينما الخادم هو الحكم النهائي على البيانات، وكل حقل له وسم مرتبط ورسالة خطأ يقرأها قارئ الشاشة، والتنقل الكامل بلوحة المفاتيح ممكن دون فأرة. اختم بكتابة ملف README قصير: كيف يُشغَّل المشروع، وما قراراته المعمارية الثلاثة الأهم ولماذا، وما الذي ستضيفه لو توفر أسبوع آخر. هذه الوثيقة هي ما يقرأه أول مراجع، وهي الفرق بين كود يعمل ومهندس يُوثق به.",
          ],
          en: [
            "The difference between a training project and a real product is not feature count, but what happens at the edges: slow network, empty data, a keyboard-only user, and a server returning an error. This learning-progress dashboard combines everything before it, and its real value is testing yourself at those edges. Start with the four interface states you must see with your own eyes before submitting: loading while sessions are fetched, empty for a new user who has logged nothing, error when the request fails with a retry button that actually works, and the normal data state. If one is missing, a user will face a silent blank page on their first slow visit.",
            "Then performance: the heavy analytics section is deferred with @defer until it enters the viewport, meaning a visitor who never scrolls down never pays the cost of loading charts at all. Verify it yourself in the Network tab: reload the page and watch that the analytics bundle is requested only when you scroll. Compare the initial bundle size before and after deferring using the build output; that number is your proof the deferral worked, not just code that exists. Likewise confirm the bundle budget was not exceeded, because a silent warning today becomes felt slowness on a mid-range phone tomorrow.",
            "Finally security and accessibility, both instant-fail items in the rubric: no secret key or access token inside frontend code because any visitor can read the bundle, form validation is only user experience while the server is the final judge of data, every field has an associated label and an error message a screen reader announces, and full keyboard navigation is possible without a mouse. Finish by writing a short README: how to run the project, its three most important architectural decisions and why, and what you would add given another week. That document is what the first reviewer reads, and it is the difference between code that works and an engineer who is trusted.",
          ],
        },
        code: {
          language: "TypeScript",
          snippet: "// progress-store.ts — states the UI must render, not just data\nimport { Injectable, computed, inject, signal } from \"@angular/core\";\nimport { HttpClient } from \"@angular/common/http\";\nimport { catchError, finalize, of } from \"rxjs\";\n\ninterface StudySession { id: string; topic: string; minutes: number; }\n\n@Injectable({ providedIn: \"root\" })\nexport class ProgressStore {\n  private http = inject(HttpClient);\n  #sessions = signal<StudySession[]>([]);\n  #loading = signal(false);\n  #error = signal(\"\");\n  sessions = this.#sessions.asReadonly();\n  loading = this.#loading.asReadonly();\n  error = this.#error.asReadonly();\n  totalMinutes = computed(() => this.#sessions().reduce((s, x) => s + x.minutes, 0));\n\n  load() {\n    this.#loading.set(true);\n    this.#error.set(\"\");\n    this.http.get<StudySession[]>(\"/api/progress/sessions\").pipe(\n      catchError(() => { this.#error.set(\"تعذّر تحميل الجلسات\"); return of([]); }),\n      finalize(() => this.#loading.set(false)),\n    ).subscribe(list => this.#sessions.set(list));\n  }\n}",
          explanation: {
            ar: "المتجر يحتفظ بثلاث حالات منفصلة: البيانات والتحميل والخطأ، ويعرضها للقراءة فقط، فيستطيع القالب رسم الحالات الأربع كلها، وfinalize يضمن إطفاء مؤشر التحميل نجح الطلب أم فشل.",
            en: "The store keeps three separate states — data, loading, and error — exposed read-only, so the template can render all four states, and finalize guarantees the loading indicator turns off whether the request succeeds or fails.",
          },
          expectedOutput: "load() → loading=true, error=\"\"\nserver OK → sessions filled, totalMinutes computed, loading=false\nserver fails → error=\"تعذّر تحميل الجلسات\", sessions=[], loading=false",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إهمال حالات التحميل والخطأ عند استخدام `HttpClient` و`@defer`",
          en: "Omitting loading and error states in `HttpClient` and `@defer`",
        },
        body: {
          ar: "غياب `@loading` و`@error` أو إشارة `error()` يجعل الواجهة تبدو معطّلة عند بطء الشبكة. عالج دائمًا الحالات الثلاث: التحميل، الفراغ، والخطأ.",
          en: "Skipping `@loading`, `@error`, or an `error()` signal leaves users staring at a blank screen on slow networks. Always handle loading, empty, and error states.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مزامنة إجماليات لوحة المعلومات عبر `effect()`",
          en: "Syncing dashboard KPI totals inside an `effect()`",
        },
        body: {
          ar: "حساب `totalMinutes` أو `goalPercent` داخل `effect()` يضاعف دورات التحديث؛ استخدم `computed()` مباشرةً.",
          en: "Updating `totalMinutes` or `goalPercent` via `effect()` triggers extra cycles; derive them purely with `computed()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام هوامش اتجاهية ثابتة مثل `ml-*` و`pr-*`",
          en: "Hard-coding physical directions like `ml-*` and `pr-*`",
        },
        body: {
          ar: "في واجهة ثنائية اللغة (عربي/إنجليزي) تنكسر المحاذاة عند التبديل بين RTL وLTR. اعتمد خصائص منطقية مثل `ms-*` و`pe-*`.",
          en: "In bilingual Arabic/English apps, physical margins and paddings flip awkwardly between RTL and LTR. Use logical utilities (`ms-*`, `pe-*`).",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة 1: تصفية الجلسات بإشارة بحث و`computed()`",
          en: "Extension 1: Filter sessions with a search signal and `computed()`",
        },
        prompt: {
          ar: "أضف حقل بحث مرتبطًا بإشارة `query = signal('')` وأنشئ `filteredSessions = computed(...)` داخل `ProgressStore` أو الصفحة لتصفية الجلسات حسب اسم الموضوع دون المساس بالمصفوفة الأصلية.",
          en: "Add a search input backed by `query = signal('')` and derive `filteredSessions = computed(...)` to filter sessions by topic case-insensitively without mutating the source array.",
        },
        requirements: {
          ar: [
            "لا تخزّن النتائج المصفّاة في `signal()` منفصل.",
            "اعرض رسالة حالة فارغة عند عدم وجود نتائج مطابقة.",
          ],
          en: [
            "Do not duplicate filtered results in a writable `signal()`.",
            "Render a helpful empty state when no sessions match.",
          ],
        },
        hint: {
          ar: "طبّع `query().trim().toLowerCase()` داخل `computed()` ثم استخدم `filter()` مع `includes()`.",
          en: "Normalize `query().trim().toLowerCase()` inside `computed()`, then call `filter()` with `includes()`.",
        },
        solution: {
          language: "TS",
          code: `readonly query = signal("");

readonly filteredSessions = computed(() => {
  const term = this.query().trim().toLowerCase();
  if (!term) return this.store.sessions();
  return this.store
    .sessions()
    .filter((s) => s.topic.toLowerCase().includes(term));
});`,
          explanation: {
            ar: "بفضل `computed()` تتحدّث القائمة المصفّاة تلقائيًا عند إضافة جلسة جديدة أو تعديل نص البحث.",
            en: "Because `filteredSessions` is `computed()`, it updates automatically whenever a session is logged or the search query changes.",
          },
        },
      },
      {
        title: {
          ar: "توسعة 2: تحديث متفائل (`Optimistic Update`) مع تراجع عند فشل `HttpClient`",
          en: "Extension 2: Optimistic update with rollback on `HttpClient` error",
        },
        prompt: {
          ar: "عدّل `addSession()` في `ProgressStore` ليضيف الجلسة مؤقتًا فورًا إلى الإشارة، ويرسل طلب `POST`، وإذا فشل الطلب يعيد القائمة إلى حالتها السابقة ويضبط إشارة `error`.",
          en: "Update `addSession()` in `ProgressStore` to optimistically prepend the session, send a `POST` request, and roll back the list while setting `error` if the request fails.",
        },
        requirements: {
          ar: [
            "احتفظ بلقطة (`snapshot`) قبل التحديث المتفائل.",
            "أعد اللقطة داخل `catchError` دون استخدام `mutate`.",
          ],
          en: [
            "Capture a `snapshot` reference before applying the optimistic update.",
            "Restore the snapshot inside `catchError` immutably.",
          ],
        },
        hint: {
          ar: "احفظ `const previous = this._sessions();` قبل `this._sessions.update(...)`، ثم استدعِ `this._sessions.set(previous)` عند الخطأ.",
          en: "Save `const previous = this._sessions();` before updating, then call `this._sessions.set(previous)` on failure.",
        },
        solution: {
          language: "TS",
          code: `addSessionOptimistic(payload: Omit<StudySession, "id" | "completedAt">): void {
  const previous = this._sessions();
  const temp: StudySession = {
    id: crypto.randomUUID(),
    ...payload,
    completedAt: new Date().toISOString(),
  };

  this._error.set(null);
  this._sessions.update((list) => [temp, ...list]);

  this.http
    .post<StudySession>(this.apiUrl, payload)
    .pipe(
      catchError(() => {
        this._sessions.set(previous);
        this._error.set("Failed to save session. Changes reverted.");
        return of(null);
      }),
    )
    .subscribe((saved) => {
      if (!saved) return;
      this._sessions.update((list) =>
        list.map((s) => (s.id === temp.id ? saved : s)),
      );
    });
}`,
          explanation: {
            ar: "اللقطة `previous` تتيح تراجعًا آمنًا ومضمونًا عند فشل الشبكة، بينما يستبدل رد الخادم الناجح العنصر المؤقّت بالعنصر النهائي.",
            en: "The immutable `previous` snapshot enables safe rollback on network error, while a successful response swaps the temporary item with the server record.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يدمج المشروع الختامي الوحدات الثلاث عبر مكوّنات مستقلة وإشارات و`@defer` و`HttpClient` و`Reactive Forms`.",
      "المخزن المعتمد على الإشارات (`asReadonly` + `computed`) يبسّط إدارة الحالة ويلغي الحاجة إلى `effect()` للمزامنة.",
      "احرص دائمًا على معالجة حالات التحميل والفراغ والخطأ مع التزام كامل بإتاحة النماذج ودعم RTL/LTR.",
      "راجع معيار التقييم وقائمة فحص الأمن قبل اعتماد المشروع أو دفعه إلى الإنتاج.",
    ],
    takeawaysEn: [
      "The capstone unites all three units with standalone components, Signals, `@defer`, `HttpClient`, and Reactive Forms.",
      "A signal-based store (`asReadonly()` + `computed()`) keeps state simple and avoids `effect()` syncing.",
      "Always handle loading, empty, and error states alongside accessible forms and RTL/LTR logical CSS.",
      "Audit the project against the rubric and security/a11y checklist before treating it as production-ready.",
    ],
    glossary: [
      {
        term: "Optimistic Update",
        definition: {
          ar: "نمط يحدّث الواجهة فورًا قبل رد الخادم لتحسين الإحساس بالسرعة، مع تراجع آمن إذا فشل الطلب.",
          en: "Updating the UI immediately before the server responds for snappier UX, rolling back safely on failure.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "جدول معايير وأوزان واضحة لتقييم جودة المشروع بموضوعية عبر محاور محددة.",
          en: "A structured scoring guide with clear criteria and weights for objective project evaluation.",
        },
      },
      {
        term: "aria-live",
        definition: {
          ar: "سمة إتاحة تُنبّه قارئات الشاشة تلقائيًا بالتحديثات الديناميكية في الصفحة مثل رسائل النجاح أو التحميل.",
          en: "An accessibility attribute that tells screen readers to announce dynamic content changes like status or loading messages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  ChangeDetectionStrategy,
  Component,
  computed,
  inject,
  input,
  signal,
} from "@angular/core";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";

interface StudySession {
  id: string;
  topic: string;
  minutes: number;
}

@Component({
  selector: "app-kpi-card",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <article class="rounded-lg border p-4">
      <p class="text-sm opacity-75">{{ label() }}</p>
      <p class="text-2xl font-bold">{{ value() }}</p>
    </article>
  \`,
})
export class KpiCardComponent {
  readonly label = input.required<string>();
  readonly value = input.required<string | number>();
}

@Component({
  selector: "app-learning-dashboard",
  imports: [ReactiveFormsModule, KpiCardComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section class="space-y-6">
      <div class="grid gap-4 sm:grid-cols-2">
        <app-kpi-card label="Total Minutes" [value]="totalMinutes()" />
        <app-kpi-card label="Goal Progress" [value]="goalPercent() + '%'" />
      </div>

      <form [formGroup]="form" (ngSubmit)="logSession()" novalidate class="space-y-3">
        <div>
          <label for="capstone-topic">Topic</label>
          <input id="capstone-topic" type="text" formControlName="topic" />
        </div>
        <div>
          <label for="capstone-minutes">Minutes</label>
          <input id="capstone-minutes" type="number" formControlName="minutes" />
        </div>
        <button type="submit" [disabled]="form.invalid">Add session</button>
      </form>

      <ul class="space-y-2">
        @for (s of sessions(); track s.id) {
          <li>{{ s.topic }} — {{ s.minutes }} min</li>
        } @empty {
          <li>No sessions logged yet.</li>
        }
      </ul>
    </section>
  \`,
})
export class LearningDashboardComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  readonly sessions = signal<StudySession[]>([
    { id: "1", topic: "Signals & computed()", minutes: 45 },
    { id: "2", topic: "Reactive Forms", minutes: 35 },
  ]);

  readonly totalMinutes = computed(() =>
    this.sessions().reduce((sum, s) => sum + s.minutes, 0),
  );
  readonly goalPercent = computed(() =>
    Math.min(100, Math.round((this.totalMinutes() / 300) * 100)),
  );

  readonly form = this.fb.group({
    topic: ["", [Validators.required, Validators.minLength(3)]],
    minutes: [25, [Validators.required, Validators.min(5), Validators.max(240)]],
  });

  logSession(): void {
    if (this.form.invalid) return;
    const { topic, minutes } = this.form.getRawValue();
    this.sessions.update((list) => [
      { id: crypto.randomUUID(), topic, minutes },
      ...list,
    ]);
    this.form.reset({ topic: "", minutes: 25 });
  }
}`,
    quiz: [
      {
        questionAr:
          "في `ProgressStore`، لماذا نعرض الإشارات الخارجية باستخدام `asReadonly()`؟",
        questionEn:
          "In `ProgressStore`, why do we expose state signals via `asReadonly()`?",
        optionsAr: [
          "لأن Angular يمنع قراءة الإشارة القابلة للكتابة في القالب.",
          "لأن `asReadonly()` يحوّل الإشارة تلقائيًا إلى `Observable`.",
          "لمنع المكوّنات من تعديل الحالة مباشرةً وحصر كل تغييراتها داخل دوال المخزن.",
          "لتسريع تحميل ملفات CSS في البناء.",
        ],
        optionsEn: [
          "Because Angular forbids reading writable signals inside templates.",
          "Because `asReadonly()` converts a signal into an `Observable`.",
          "To prevent components from mutating state directly and funnel all updates through store methods.",
          "To speed up CSS compilation during builds.",
        ],
        answer: 2,
        explanationAr:
          "`asReadonly()` يحفظ مصدر الحقيقة الواحد داخل المخزن ويجعل تتبّع تغييرات الحالة واضحًا وسهل الاختبار.",
        explanationEn:
          "`asReadonly()` protects the single source of truth so all state mutations flow through explicit store methods.",
      },
      {
        questionAr:
          "ما الميزة الأهم لوضع لوحة التحليلات داخل `@defer (on viewport)`؟",
        questionEn:
          "What is the primary benefit of wrapping the analytics panel in `@defer (on viewport)`?",
        optionsAr: [
          "تقليل حجم الحزمة الابتدائية وتأجيل تحميل كود التحليلات حتى يقترب المستخدم منها.",
          "إلغاء الحاجة إلى استخدام `HttpClient` تمامًا.",
          "تحويل كل المكوّنات الفرعية إلى `Default` change detection.",
          "منع ظهور أي أخطاء TypeScript وقت البناء.",
        ],
        optionsEn: [
          "Shrinking the initial bundle and deferring analytics code until the user scrolls near it.",
          "Eliminating the need for `HttpClient` altogether.",
          "Switching child components back to `Default` change detection.",
          "Suppressing TypeScript errors during the build.",
        ],
        answer: 0,
        explanationAr:
          "`@defer (on viewport)` يقسّم المكوّن إلى حزمة مستقلة تُحمَّل فقط عند الحاجة، مما يحسّن سرعة التحميل الأولي وميزانية الحزمة.",
        explanationEn:
          "`@defer (on viewport)` code-splits the heavy panel and fetches it only when visible, protecting initial load speed and build budgets.",
      },
      {
        questionAr:
          "أي خيار يُعدّ أفضل ممارسة لإتاحة رسائل أخطاء النماذج لقارئات الشاشة؟",
        questionEn:
          "Which practice best exposes form validation errors to screen readers?",
        optionsAr: [
          "تلوين حدود الحقل باللون الأحمر فقط دون نص.",
          "إخفاء الرسالة داخل `console.warn`.",
          "وضع الخطأ في `title` فقط.",
          'ربط الحقل بـ`aria-invalid` و`aria-describedby` يشير إلى عنصر الخطأ المزوّد بـ`role="alert"`.',
        ],
        optionsEn: [
          "Turning the input border red with no error text.",
          "Logging the validation message to `console.warn`.",
          "Putting the error only inside the `title` attribute.",
          'Binding `aria-invalid` and `aria-describedby` to an error element with `role="alert"`.',
        ],
        answer: 3,
        explanationAr:
          'الاعتماد على اللون وحده لا يساعد مستخدمي قارئات الشاشة أو المصابين بعمى الألوان؛ `aria-invalid` و`aria-describedby` و`role="alert"` توصل الخطأ بدقة.',
        explanationEn:
          'Color alone fails screen-reader and color-blind users; `aria-invalid`, `aria-describedby`, and `role="alert"` announce errors accurately.',
      },
      {
        questionAr:
          "عند تنفيذ تحديث متفائل (`Optimistic Update`) في `ProgressStore`، ماذا يجب أن يحدث داخل `catchError` عند فشل الطلب؟",
        questionEn:
          "When performing an optimistic update in `ProgressStore`, what should `catchError` do if the HTTP request fails?",
        optionsAr: [
          "ترك العنصر المؤقّت في القائمة وتجاهل الخطأ.",
          "استعادة اللقطة السابقة غير المتبدّلة (`previous`) وضبط إشارة `error` لإبلاغ المستخدم.",
          "استدعاء `window.location.reload()` فورًا.",
          "حذف كل الجلسات من `localStorage`.",
        ],
        optionsEn: [
          "Leave the temporary item in the list and ignore the error.",
          "Restore the immutable `previous` snapshot and set an `error` signal to inform the user.",
          "Immediately call `window.location.reload()`.",
          "Clear all sessions from `localStorage`.",
        ],
        answer: 1,
        explanationAr:
          "استعادة اللقطة السابقة تُبقي واجهة المستخدم متسقة مع الخادم وتُبلِغ المستخدم بفشل الحفظ بوضوح.",
        explanationEn:
          "Restoring the snapshot keeps UI state consistent with the server and clearly notifies the user that the save failed.",
      },
    ],
  },
];
