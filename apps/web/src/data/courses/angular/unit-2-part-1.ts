import type { CourseLesson } from "@/data/course-types";

export const angularUnit2Part1: CourseLesson[] = [
  {
    slug: "angular-services-di",
    titleAr:
      "الخدمات وحقن التبعيات (DI) في Angular 19: `inject()`، المحاقن الهرمية، `InjectionToken`، وتبديل المزوّدات في الاختبارات",
    titleEn:
      "Angular 19 Services & Dependency Injection: `inject()`, hierarchical injectors, `InjectionToken`, and test overrides",
    summaryAr:
      "كيف يعمل نظام حقن التبعيات (Dependency Injection) في Angular 19، ومتى تستخدم `@Injectable({ providedIn: 'root' })` لإنشاء خدمات Singleton قابلة للتقليم (Tree-shakable)، وكيف تتفاعل المحاقن الهرمية (`root` و`route` و`component`) مع دورة حياة الكائنات، والفرق بين الدالة الحديثة `inject()` والحقن عبر المنشئ (Constructor)، وكيفية تعريف `InjectionToken` للإعدادات والتجريدات، واستبدال المزوّدات في الاختبارات.",
    summaryEn:
      "How Angular 19 Dependency Injection works, when to use `@Injectable({ providedIn: 'root' })` for tree-shakable singletons, how hierarchical injectors (`root`, route, and component) scope instance lifetimes, functional `inject()` vs constructor injection, defining `InjectionToken` for configuration and abstractions, and overriding providers in unit tests.",
    duration: "90 دقيقة",
    source: "https://angular.dev/guide/di",
    prerequisitesAr: [
      "إتقان المكوّنات المستقلة (Standalone Components) والبيانات الوصفية لـ `@Component` في Angular 19.",
      "معرفة أساسيات TypeScript الصارمة (`interface`, `readonly`, والأنواع العامة Generics).",
    ],
    prerequisitesEn: [
      "Comfort with Angular 19 standalone components and `@Component` metadata.",
      "Working knowledge of strict TypeScript (`interface`, `readonly`, and generics).",
    ],
    objectivesAr: [
      "إنشاء خدمة Angular قابلة للتقليم باستخدام `@Injectable({ providedIn: 'root' })` وشرح كيف يدير المحقن نسختها.",
      "التمييز بين المحاقن الهرمية (`root` و`route` و`component`) واختيار النطاق الصحيح لحالة كل خدمة.",
      "استخدام الدالة الوظيفية `inject()` بشكل سليم داخل سياق الحقن ومقارنتها بالحقن عبر المنشئ.",
      "تعريف `InjectionToken` لحقن الإعدادات والواجهات المجردة واستبدال المزوّدات بأمان داخل الاختبارات.",
    ],
    objectivesEn: [
      "Author a tree-shakable Angular service with `@Injectable({ providedIn: 'root' })` and explain how Angular manages its instance.",
      "Distinguish hierarchical injector scopes (`root`, route, and component) and pick the right lifetime for stateful services.",
      "Use functional `inject()` properly inside an injection context and compare it against constructor injection.",
      "Define `InjectionToken` values for config/abstractions and override providers cleanly in unit tests.",
    ],
    explanationAr: [
      "حقن التبعيات يفصل إنشاء الكائن عن استخدامه: خدمة بـ`providedIn: 'root'` أحادية قابلة للتقليم، ومحاقن هرمية بجذور ومسارات ومكونات تحدد عمر الكائن ونطاقه، ودالة `inject()` الحديثة بدل الحقن عبر الباني.",
      "رموز الحقن `InjectionToken` للإعدادات والقيم غير الأصناف، وتبديل المزودين في الاختبارات لعزل الخدمة عن الشبكة والزمن. القاعدة: المكون يعرض ويفوّض، والخدمة تملك البيانات والمنطق المشترك.",
    ],
    explanationEn: [
      "Dependency injection separates creating an object from using it: a `providedIn: 'root'` service is a tree-shakable singleton, hierarchical injectors at root, route, and component levels decide object lifetime and scope, and modern `inject()` replaces constructor injection.",
      "`InjectionToken` covers configuration and non-class values, and provider swapping in tests isolates services from network and time. The rule: the component displays and delegates; the service owns data and shared logic.",
    ],
    sections: [
      {
        title: {
          ar: "الخدمات و`@Injectable({ providedIn: 'root' })` والتقليم الشجري (Tree-shaking)",
          en: "Services, `@Injectable({ providedIn: 'root' })`, and tree-shaking",
        },
        paragraphs: {
          ar: [
            "في **Angular 19**، تفصل **الخدمات (Services)** منطق الأعمال والوصول إلى البيانات والحالة المشتركة عن مكوّنات الواجهة؛ ليبقى المكوّن مركزًا على العرض والتفاعل فقط. عند تزيين الصنف بـ **`@Injectable({ providedIn: 'root' })`**، فإنك تخبر Angular أن يوفّر نسخة واحدة مشتركة (**Singleton**) من الخدمة على مستوى التطبيق بأكمله دون الحاجة إلى تسجيلها يدويًا في أي مصفوفة `providers`.",
            "الميزة الجوهرية لصياغة `providedIn: 'root'` هي **قابلية التقليم الشجري (Tree-shaking)**: إذا لم يحقن أي مكوّن أو مسار هذه الخدمة فعليًا، فإن أداة البناء (مثل esbuild داخل Angular CLI) تحذف شيفرتها تلقائيًا من حزمة المتصفح النهائية. هذا السلوك أفضل من تسجيل جميع الخدمات مركزيًا داخل `bootstrapApplication`؛ لأن التسجيل اليدوي يجبر الحزمة على تضمين الخدمة حتى لو لم تُستخدم.",
          ],
          en: [
            "In **Angular 19**, **services** isolate business logic, data fetching, and shared state from UI components so components stay focused on presentation and interaction. Decorating a class with **`@Injectable({ providedIn: 'root' })`** registers a single application-wide **singleton** without manually adding the service to any `providers` array.",
            "The key advantage of `providedIn: 'root'` is **tree-shaking**: if no component, route, or service injects it, Angular CLI's bundler automatically drops it from the production bundle. Registering services eagerly in `bootstrapApplication` prevents that optimization because the root configuration references them directly.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Injectable, computed, signal } from "@angular/core";

export interface CartItem {
  readonly id: string;
  readonly title: string;
  readonly priceCents: number;
}

@Injectable({
  providedIn: "root",
})
export class CartService {
  private readonly itemsState = signal<readonly CartItem[]>([]);

  readonly items = this.itemsState.asReadonly();
  readonly totalCents = computed(() =>
    this.itemsState().reduce((sum, item) => sum + item.priceCents, 0),
  );

  add(item: CartItem): void {
    this.itemsState.update((current) => [...current, item]);
  }

  clear(): void {
    this.itemsState.set([]);
  }
}`,
          expectedOutput: "ابتداءً items() → [] وtotalCents() → 0\nadd({priceCents:1500,...}) ← totalCents() → 1500\nclear() ← items() → [] وtotalCents() → 0",
          explanation: {
            ar: "تحفظ `CartService` حالة السلة عبر `signal` خاص وتُصدِر قراءة فقط (`asReadonly()`) مع مجموع محسوب (`computed`)، وتبقى Singleton قابلة للتقليم بفضل `providedIn: 'root'`.",
            en: "`CartService` encapsulates state inside a private `signal`, exposes read-only access plus a `computed` total, and remains a tree-shakable singleton via `providedIn: 'root'`.",
          },
        },
      },
      {
        title: {
          ar: "المحاقن الهرمية (Hierarchical Injectors): `root` و`route` و`component`",
          en: "Hierarchical injectors: `root`, route, and component scopes",
        },
        paragraphs: {
          ar: [
            "لا يمتلك Angular محقنًا واحدًا مسطّحًا، بل شجرةً من **المحاقن الهرمية (Hierarchical Injectors)**. عندما يطلب مكوّن تبعيةً ما، يبدأ Angular بالبحث في **`ElementInjector`** الخاص بالمكوّن نفسه، ثم يصعد إلى آبائه في شجرة المكوّنات، فإذا لم يجدها انتقل إلى **`EnvironmentInjector`** الخاص بالمسار (Route) أو التطبيق (`root`).",
            "يمنحك هذا التصميم تحكمًا دقيقًا في دورة حياة الحالة: ضع الخدمات المشتركة عالميًا (مثل المصادقة أو السلة) في **`root`**، والخدمات المرتبطة بميزة محمّلة كسولًا في مصفوفة **`providers`** على مستوى المسار، والخدمات التي تحتاج نسخةً مستقلةً لكل مثيل مكوّن (مثل حالة نموذج تحرير متعدد التبويبات) داخل `providers` في `@Component`. وتُدمَّر نسخة المحقن الفرعي تلقائيًا عندما يُدمَّر المكوّن أو يُغادَر المسار.",
          ],
          en: [
            "Angular maintains a hierarchy of injectors rather than one flat container. When a component requests a dependency, Angular checks the component's own **`ElementInjector`**, walks up ancestor component injectors, and if still unresolved falls back to the **`EnvironmentInjector`** hierarchy (route injector, then `root`, then platform).",
            "This resolution chain gives you exact lifetime control: keep app-wide state (auth, theme, cart) in **`root`**, scope feature-specific stores to a lazy route's **`providers`** array, and place per-instance state (such as an isolated wizard or editor store) in a component's `@Component({ providers: [...] })`. Child instances are automatically destroyed when their host component leaves the DOM.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة نطاقات الحقن في Angular 19",
            en: "Comparison of Angular 19 injector scopes",
          },
          headers: {
            ar: ["النطاق", "مكان التسجيل", "عدد النسخ", "متى يُدمَّر؟"],
            en: [
              "Scope",
              "Where registered",
              "Instance count",
              "Destroyed when",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`root`",
                "`@Injectable({ providedIn: 'root' })` أو `app.config.ts`",
                "نسخة واحدة للتطبيق",
                "عند إغلاق التطبيق/التبويب",
              ],
              cellsEn: [
                "`root`",
                "`@Injectable({ providedIn: 'root' })` or `app.config.ts`",
                "One app-wide singleton",
                "When the app/tab unloads",
              ],
            },
            {
              cellsAr: [
                "`route`",
                "خاصية `providers` في تعريف المسار (`Route`)",
                "نسخة واحدة لفرع المسار",
                "لا يُدمَّر تلقائيًا أثناء التنقل داخل المسار نفسه؛ يُشارَك بين المسارات الفرعية",
              ],
              cellsEn: [
                "`route`",
                "`providers` array on a `Route` definition",
                "One per route environment",
                "Shared across child routes under that route tree",
              ],
            },
            {
              cellsAr: [
                "`component`",
                "خاصية `providers` في `@Component`",
                "نسخة مستقلة لكل مثيل مكوّن",
                "فور إزالة المكوّن من شجرة DOM",
              ],
              cellsEn: [
                "`component`",
                "`providers` array in `@Component`",
                "One per component instance",
                "Immediately when the component is destroyed",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "خيار `viewProviders` مقابل `providers`",
            en: "`providers` vs `viewProviders`",
          },
          body: {
            ar: "إذا قدّمت خدمة داخل `providers`، فإنها تصبح متاحة للمكوّن نفسه وللمحتوى المُسقَط عبر `<ng-content>`. أما `viewProviders` فتقصر الخدمة على قالب المكوّن المباشر فقط ولا تكشفها للمحتوى المُسقَط من الخارج.",
            en: "Services declared in `providers` are visible to both the component template and projected `<ng-content>` children, while `viewProviders` restricts access strictly to the component's own view.",
          },
        },
      },
      {
        title: {
          ar: "الدالة الوظيفية `inject()` مقابل الحقن عبر المنشئ (Constructor Injection)",
          en: "Functional `inject()` vs constructor injection",
        },
        paragraphs: {
          ar: [
            "في Angular 19 تُعد الدالة الوظيفية **`inject()`** الأسلوب الموصى به رسميًا لحقن التبعيات. فهي تعمل داخل **سياق الحقن (Injection Context)** مثل تهيئة الحقول في الأصناف، المنشئ (`constructor`)، الدوال الحارسة (Guards)، والمحوِّلات (Resolvers)، وتلغي الحاجة لتمرير التبعيات عبر `super(...)` في الأصناف الموروثة.",
            "كما تتيح `inject()` استنتاج الأنواع تلقائيًا بدون كتابة توقيع `constructor` طويل، وتدعم خيارات الضبط عبر كائن ثانٍ مثل `{ optional: true, self: true, skipSelf: true, host: true }` بدلًا من المزخرفات المتعددة (`@Optional()`, `@Self()`). أما المنشئ التقليدي فلا يزال مدعومًا بالكامل، لكن `inject()` أنظف وأكثر قابلية لإعادة الاستخدام داخل الدوال المساعدة.",
          ],
          en: [
            "In Angular 19, functional **`inject()`** is the recommended way to obtain dependencies. It works in any **injection context**—class field initializers, constructors, functional route guards, and resolvers—and eliminates verbose `super(...)` plumbing in inherited classes.",
            "`inject()` also infers types cleanly and replaces multiple parameter decorators (`@Optional()`, `@Self()`, `@SkipSelf()`, `@Host()`) with a single options object: `inject(MyService, { optional: true, skipSelf: true })`. Constructor injection remains supported, yet `inject()` unlocks reusable composable helper functions.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, inject } from "@angular/core";
import { CartService } from "./cart.service";

// دالة مساعدة قابلة لإعادة الاستخدام — تعمل داخل سياق الحقن فقط
export function useCartCount(): () => number {
  const cart = inject(CartService);
  return () => cart.items().length;
}

@Component({
  selector: "app-cart-badge",
  template: \`
    <span aria-label="Items in cart">
      Cart: {{ itemCount() }}
    </span>
  \`,
})
export class CartBadgeComponent {
  // تبعية اختيارية بكائن خيارات بدل @Optional()
  private readonly parentCart = inject(CartService, { optional: true, skipSelf: true });
  protected readonly itemCount = useCartCount();

  protected hasParentCart(): boolean {
    return this.parentCart !== null;
  }
}`,
          expectedOutput: "[يظهر] Cart: 0 ← يزيد مع كل إضافة للسلة\n(العدد يأتي من useCartCount دون تمرير خصائص)",
          explanation: {
            ar: "لاحظ أن `inject()` يجب استدعاؤها أثناء تهيئة الحقول أو داخل `constructor`، ولا يصح استدعاؤها داخل `ngOnInit` أو معالجات الأحداث مثل `(click)` لأن سياق الحقن يكون قد انتهى.",
            en: "Notice that `inject()` must execute during field initialization or construction—calling it inside `ngOnInit` or a `(click)` handler throws `NG0203` because no injection context is active.",
          },
        },
      },
      {
        title: {
          ar: "استخدام `InjectionToken` للإعدادات والتجريدات",
          en: "Using `InjectionToken` for configuration and abstractions",
        },
        paragraphs: {
          ar: [
            "يعتمد حقن الأصناف في Angular على وجود الصنف في وقت التشغيل؛ لكن **`interface`** و**`type`** وأنواع القيم البدائية (مثل رابط `apiBaseUrl: string` أو كائن إعدادات) تُحذف تمامًا بعد ترجمة TypeScript إلى JavaScript. لذلك لا يمكنك كتابة `inject(AppConfig)` إذا كان `AppConfig` مجرد واجهة.",
            "الحل الرسمي هو إنشاء **`InjectionToken<T>`**. فهو كائن فريد في وقت التشغيل يحمل نوعًا عامًا `T`، ما يمنحك إكمالًا تلقائيًا كاملًا وفحص أنواع صارمًا عند حقنه. ويمكنك حتى تمرير دالة `factory` ليصبح التوكن متاحًا افتراضيًا على مستوى `root` وقابلًا للتقليم الشجري تمامًا كالخدمات.",
          ],
          en: [
            "Class-based DI tokens work because classes exist at runtime. TypeScript **`interface`** definitions, **`type`** aliases, and primitives like `apiBaseUrl: string` are completely erased during compilation, so Angular cannot use them directly as DI keys.",
            "The idiomatic solution is **`InjectionToken<T>`**: a unique runtime token carrying a generic TypeScript type so `inject(API_CONFIG)` returns a strongly typed object. Passing a `factory` function makes the token tree-shakable with a sensible default in `root`.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Injectable, InjectionToken, inject } from "@angular/core";

export interface ApiConfig {
  readonly baseUrl: string;
  readonly timeoutMs: number;
}

export const API_CONFIG = new InjectionToken<ApiConfig>("API_CONFIG", {
  providedIn: "root",
  factory: () => ({
    baseUrl: "/api/v1",
    timeoutMs: 8000,
  }),
});

@Injectable({ providedIn: "root" })
export class CoursesApiService {
  private readonly config = inject(API_CONFIG);

  buildCoursesUrl(): string {
    return \`\${this.config.baseUrl}/courses\`;
  }
}`,
          expectedOutput: "buildCoursesUrl() → \"/api/v1/courses\"",
          explanation: {
            ar: "يمكن استبدال قيمة `API_CONFIG` في `app.config.ts` باستخدام `{ provide: API_CONFIG, useValue: { baseUrl: 'https://api.example.com', timeoutMs: 5000 } }` أو في الاختبارات.",
            en: "You can override `API_CONFIG` in `app.config.ts` or in tests using `{ provide: API_CONFIG, useValue: { baseUrl: 'https://api.example.com', timeoutMs: 5000 } }`.",
          },
        },
      },
      {
        title: {
          ar: "تبديل المزوّدات في الاختبارات (Overriding Providers in Tests)",
          en: "Overriding providers in tests",
        },
        paragraphs: {
          ar: [
            "أكبر مكافأة معمارية لحقن التبعيات هي سهولة **عزل الاختبارات**. في اختبارات الوحدة داخل Angular، يتيح `TestBed.configureTestingModule({ providers: [...] })` استبدال أي خدمة حقيقية أو `InjectionToken` بكائن مزيف (Fake/Stub) باستخدام `useValue` أو `useClass` أو `useFactory` دون تعديل الشيفرة الإنتاجية.",
            "أما إذا كان المكوّن يصرّح عن خدمته محليًا داخل `@Component({ providers: [LocalStore] })`، فلن يكفي وضع البديل في `TestBed.providers`؛ بل يجب استخدام **`TestBed.overrideComponent(...)`** لتبديل المزوّد المحلي للمكوّن بدقة قبل إنشاء الـ Fixture.",
          ],
          en: [
            "Testability is the biggest architectural payoff of DI. In unit tests, `TestBed.configureTestingModule({ providers: [...] })` lets you swap real services or `InjectionToken`s for deterministic fakes using `useValue`, `useClass`, or `useFactory` without touching production code.",
            "If a component registers a dependency locally in `@Component({ providers: [LocalStore] })`, root `TestBed` providers will not shadow it—use **`TestBed.overrideComponent(...)`** to replace that component-level provider before calling `createComponent()`.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { TestBed } from "@angular/core/testing";
import { API_CONFIG, CoursesApiService } from "./courses-api.service";

describe("CoursesApiService", () => {
  it("uses overridden API_CONFIG value", () => {
    TestBed.configureTestingModule({
      providers: [
        {
          provide: API_CONFIG,
          useValue: { baseUrl: "https://mock.local/api", timeoutMs: 1000 },
        },
      ],
    });

    const service = TestBed.inject(CoursesApiService);
    expect(service.buildCoursesUrl()).toBe("https://mock.local/api/courses");
  });
});`,
          expectedOutput: "$ ng test\n✓ uses overridden API_CONFIG value\n(buildCoursesUrl أعادت https://mock.local/api/courses)",
          explanation: {
            ar: "`TestBed.inject(...)` يحصل على الخدمة من محقن الاختبار مع حقن القيمة الوهمية لـ `API_CONFIG` تلقائيًا.",
            en: "`TestBed.inject(...)` resolves the service from the test injector, automatically wiring the fake `API_CONFIG` value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `inject()` خارج سياق الحقن (خطأ `NG0203`)",
          en: "Calling `inject()` outside an injection context (`NG0203`)",
        },
        body: {
          ar: "إذا استدعيت `inject(CartService)` داخل `ngOnInit()` أو داخل رد نداء `setTimeout` أو معالج `(click)`، فسيطلق Angular الخطأ `NG0203`. خزّن التبعية كخاصية `private readonly` عند تعريف الصنف أو داخل `constructor`، أو مرّر `Injector` صريحًا إلى `runInInjectionContext()` عند الحاجة.",
          en: "Calling `inject(CartService)` inside `ngOnInit()`, `setTimeout`, or a `(click)` handler throws `NG0203`. Assign dependencies to `private readonly` class fields, call `inject()` in the constructor, or explicitly wrap dynamic calls with `runInInjectionContext(injector, ...)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إنشاء أكثر من نسخة بالخطأ عند تكرار `providers` في مكوّن",
          en: "Accidentally creating duplicate singletons via component `providers`",
        },
        body: {
          ar: "إضافة خدمة تحمل `providedIn: 'root'` إلى مصفوفة `providers` داخل `@Component` لا تكتفي باستخدام النسخة العالمية، بل تنشئ نسخةً **جديدةً ومنفصلةً** لكل مثيل من المكوّن؛ مما يسبب فقدان مزامنة الحالة بين أجزاء التطبيق.",
          en: "Listing a `providedIn: 'root'` service inside `@Component({ providers: [...] })` shadows the root singleton and creates a **brand-new isolated instance** per component host, causing silent state desynchronization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنشاء `InjectionToken` لإعدادات الإشعارات",
          en: "Exercise 1: Create an `InjectionToken` for toast settings",
        },
        prompt: {
          ar: "عرّف `TOAST_CONFIG` باستخدام `InjectionToken` لقيم `{ durationMs: number; maxVisible: number }` بقيم افتراضية قابلة للتقليم الشجري (`3000` و`3`)، ثم احقنه داخل خدمة `ToastConfigReader`.",
          en: "Define a tree-shakable `TOAST_CONFIG` `InjectionToken` for `{ durationMs: number; maxVisible: number }` with defaults (`3000` and `3`), then inject it inside a `ToastConfigReader` service.",
        },
        hint: {
          ar: "مرّر كائن الإعدادات الثاني إلى `new InjectionToken(...)` مع `providedIn: 'root'` ودالة `factory`.",
          en: "Pass the options object with `providedIn: 'root'` and a `factory` function to `new InjectionToken(...)`.",
        },
        solution: {
          language: "ts",
          code: `import { Injectable, InjectionToken, inject } from "@angular/core";

export interface ToastConfig {
  readonly durationMs: number;
  readonly maxVisible: number;
}

export const TOAST_CONFIG = new InjectionToken<ToastConfig>("TOAST_CONFIG", {
  providedIn: "root",
  factory: () => ({
    durationMs: 3000,
    maxVisible: 3,
  }),
});

@Injectable({ providedIn: "root" })
export class ToastConfigReader {
  private readonly config = inject(TOAST_CONFIG);

  getDurationLabel(): string {
    return \`\${this.config.durationMs}ms (max \${this.config.maxVisible})\`;
  }
}`,
          explanation: {
            ar: "بفضل `factory`، يعمل التوكن مباشرةً بدون تسجيله يدويًا في `app.config.ts` ويقبل الاستبدال عبر `useValue` في أي وقت.",
            en: "With `factory`, the token works out of the box without manual registration and remains overridable via `useValue`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تبديل خدمة مصادقة في اختبار وحدة",
          en: "Exercise 2: Override an auth service in a unit test",
        },
        prompt: {
          ar: "لديك خدمة `AuthState` فيها دالة `isLoggedIn(): boolean`. اكتب إعداد `TestBed` يستبدل `AuthState` بكائن وهمي يرجع `true` ثم اختبر القيمة باستخدام `TestBed.inject(AuthState)`.",
          en: "Given an `AuthState` service with `isLoggedIn(): boolean`, write a `TestBed` setup that swaps it with a fake returning `true`, then assert the result with `TestBed.inject(AuthState)`.",
        },
        hint: {
          ar: "استخدم `{ provide: AuthState, useValue: { isLoggedIn: () => true } }` داخل مصفوفة `providers`.",
          en: "Use `{ provide: AuthState, useValue: { isLoggedIn: () => true } }` inside `providers`.",
        },
        solution: {
          language: "ts",
          code: `import { TestBed } from "@angular/core/testing";
import { AuthState } from "./auth-state.service";

TestBed.configureTestingModule({
  providers: [
    {
      provide: AuthState,
      useValue: {
        isLoggedIn: () => true,
      },
    },
  ],
});

const auth = TestBed.inject(AuthState);
expect(auth.isLoggedIn()).toBe(true);`,
          explanation: {
            ar: "`useValue` يوفر بديلًا سريعًا وحتميًا دون الحاجة لتشغيل الشبكة أو الاعتماد على الحالة الحقيقية.",
            en: "`useValue` supplies a fast, deterministic stub without hitting real APIs or state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `@Injectable({ providedIn: 'root' })` للخدمات المشتركة لتبقى Singleton وقابلة للتقليم الشجري.",
      "اختَر نطاق المحقن بعناية: `root` للحالة العالمية، `route` لحالة ميزة، و`component` لحالة معزولة لكل مثيل.",
      "فضّل `inject()` داخل سياق الحقن لأنها أنظف وتدعم خيارات الضبط في كائن واحد والدوال المساعدة القابلة لإعادة الاستخدام.",
      "استخدم `InjectionToken<T>` كلما أردت حقن `interface` أو كائن إعدادات أو قيمة أولية لا وجود لها وقت التشغيل.",
    ],
    takeawaysEn: [
      "Use `@Injectable({ providedIn: 'root' })` for shared services to keep them tree-shakable singletons.",
      "Match injector scope to lifetime: `root` for global state, `route` for feature scope, and `component` for per-instance state.",
      "Prefer `inject()` inside an injection context for cleaner types, single-object options, and composable helpers.",
      "Use `InjectionToken<T>` whenever injecting interfaces, config objects, or primitives erased at runtime.",
    ],
    glossary: [
      {
        term: "Dependency Injection (DI)",
        definition: {
          ar: "نمط تصميم يزوّد الصنف بتبعياته من محقن خارجي بدلًا من إنشائها داخله مباشرةً عبر `new`.",
          en: "A design pattern where an external injector supplies a class's dependencies instead of instantiating them directly with `new`.",
        },
      },
      {
        term: "Hierarchical Injector",
        definition: {
          ar: "شجرة من المحاقن (`root` ثم المسار ثم المكوّن) تسمح بتحديد عمر كل خدمة وعزل حالتها بدقة.",
          en: "A tree of injectors (`root`, route, and component) that lets you scope instance lifetimes and override providers locally.",
        },
      },
      {
        term: "InjectionToken",
        definition: {
          ar: "رمز فريد وقت التشغيل يحمل نوعًا عامًا في TypeScript لحقن الإعدادات والواجهات المجردة.",
          en: "A unique runtime token carrying a TypeScript generic type used to inject configuration values and interfaces.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component, Injectable, InjectionToken, computed, inject, signal } from "@angular/core";

export interface CourseConfig {
  readonly localeLabel: string;
}

export const COURSE_CONFIG = new InjectionToken<CourseConfig>("COURSE_CONFIG", {
  providedIn: "root",
  factory: () => ({ localeLabel: "Angular 19" }),
});

@Injectable({ providedIn: "root" })
export class BookmarkService {
  private readonly idsState = signal<readonly string[]>([]);
  readonly count = computed(() => this.idsState().length);

  toggle(id: string): void {
    this.idsState.update((ids) =>
      ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id],
    );
  }
}

@Component({
  selector: "app-di-demo",
  template: \`
    <section>
      <h2>{{ config.localeLabel }} — Bookmarks: {{ bookmarks.count() }}</h2>
      <button type="button" (click)="bookmarks.toggle('di-101')">Toggle Lesson</button>
    </section>
  \`,
})
export class DiDemoComponent {
  protected readonly config = inject(COURSE_CONFIG);
  protected readonly bookmarks = inject(BookmarkService);
}`,
    quiz: [
      {
        questionAr:
          "ما الميزة الأهم لتسجيل خدمة باستخدام `@Injectable({ providedIn: 'root' })` مقارنةً بإضافتها يدويًا إلى مصفوفة `providers` في الجذر؟",
        questionEn:
          "What is the main advantage of `@Injectable({ providedIn: 'root' })` over manually listing a service in root `providers`?",
        optionsAr: [
          "السماح بإنشاء نسخة جديدة لكل نقرة زر",
          "تخطي فحص الأنواع في TypeScript",
          "جعل الخدمة قابلة للتقليم الشجري (Tree-shakable) إذا لم تُحقن في أي مكان",
          "تشغيل الخدمة داخل Web Worker تلقائيًا",
        ],
        optionsEn: [
          "Creating a new instance on every button click",
          "Bypassing TypeScript type checking",
          "Keeping the service tree-shakable if nothing injects it",
          "Automatically running the service inside a Web Worker",
        ],
        answer: 2,
        explanationAr:
          "`providedIn: 'root'` تتيح لأداة البناء حذف الخدمة تلقائيًا من الحزمة النهائية إذا لم يطلبها أي مكوّن أو مسار.",
        explanationEn:
          "`providedIn: 'root'` lets the bundler drop unused services from the final production bundle.",
      },
      {
        questionAr:
          "متى يجب استخدام `InjectionToken<T>` بدلًا من تمرير الاسم مباشرةً إلى `inject()`؟",
        questionEn:
          "When should you use `InjectionToken<T>` instead of passing a type directly to `inject()`?",
        optionsAr: [
          "عند حقن واجهة (`interface`) أو كائن إعدادات أو قيمة أولية تُحذف بعد الترجمة",
          "عند حقن أي خدمة عادية مزخرفة بـ `@Injectable`",
          "فقط داخل اختبارات Jasmine",
          "لتعطيل المحقن الهرمي في التطبيق",
        ],
        optionsEn: [
          "When injecting an `interface`, config object, or primitive erased at runtime",
          "Whenever injecting a normal `@Injectable` service class",
          "Only inside Jasmine unit tests",
          "To disable hierarchical injectors across the app",
        ],
        answer: 0,
        explanationAr:
          "واجهات TypeScript والقيم البدائية لا تحتفظ برمز صنف في وقت التشغيل، لذا نستخدم `InjectionToken<T>` كمفتاح حقن آمن.",
        explanationEn:
          "TypeScript interfaces and primitives have no runtime class token, so `InjectionToken<T>` provides a typed runtime key.",
      },
      {
        questionAr:
          "ماذا يحدث عندما تستدعي `inject(MyService)` داخل الدالة `ngOnInit()` مباشرةً؟",
        questionEn:
          "What happens if you call `inject(MyService)` directly inside `ngOnInit()`?",
        optionsAr: [
          "ينشئ Angular نسخة Singleton صامتة",
          "يُرجع القيمة `undefined` بدون أي تحذير",
          "يُعاد تهيئة المكوّن من جديد",
          "يطلق Angular خطأ سياق الحقن (`NG0203`)",
        ],
        optionsEn: [
          "Angular silently creates a singleton instance",
          "It returns `undefined` with no warning",
          "Angular re-initializes the component",
          "Angular throws an injection context error (`NG0203`)",
        ],
        answer: 3,
        explanationAr:
          "تعمل `inject()` فقط داخل سياق الحقن (تهيئة الحقول أو المنشئ أو الحراس/المحوِّلات الوظيفية) وليس في خطافات دورة الحياة مثل `ngOnInit`.",
        explanationEn:
          "`inject()` only runs inside an injection context (field initialization, constructor, or functional guards/resolvers), not inside `ngOnInit`.",
      },
      {
        questionAr:
          "إذا أضفت خدمةً إلى `providers` داخل `@Component` لمكوّن متكرر ثلاث مرات في الصفحة، فكم نسخةً ينشئ Angular؟",
        questionEn:
          "If a component rendered three times lists a service in its `@Component({ providers: [...] })`, how many instances are created?",
        optionsAr: [
          "نسخة واحدة مشتركة للتطبيق كله",
          "ثلاث نسخ مستقلة (نسخة لكل مثيل مكوّن)",
          "نسختان فقط: واحدة للجذر وواحدة للأطفال",
          "صفر؛ لأن `providers` لا تعمل في المكوّنات المستقلة",
        ],
        optionsEn: [
          "One shared singleton for the whole app",
          "Three independent instances (one per component instance)",
          "Two instances: one for root and one for children",
          "Zero; `providers` is ignored in standalone components",
        ],
        answer: 1,
        explanationAr:
          "كل مثيل مكوّن يمتلك `ElementInjector` خاصًا به، لذلك ينشئ Angular نسخة مستقلة من الخدمة لكل مثيل ويُدمّرها عند إزالته.",
        explanationEn:
          "Each component host gets its own `ElementInjector`, creating and destroying a dedicated service instance per component instance.",
      },
    ],
  },
  {
    slug: "angular-reactive-forms",
    titleAr:
      "النماذج التفاعلية (Reactive Forms) في Angular 19: الأنواع الصارمة، التحقق المتزامن وغير المتزامن، وإمكانية الوصول",
    titleEn:
      "Angular 19 Reactive Forms: strict typing, sync/async validators, accessible errors, and value streams",
    summaryAr:
      'بناء نماذج قابلة للصيانة ومضبوطة الأنواع باستخدام `FormGroup` و`FormControl` و`FormArray` و`NonNullableFormBuilder`، وكتابة محقِّقات (Validators) مخصّصة متزامنة وغير متزامنة، وعرض الأخطاء بطريقة متاحة لقارئات الشاشة (`aria-invalid`, `aria-describedby`, `role="alert"`)، ومراقبة `valueChanges` و`statusChanges`، وفهم لماذا يظل التحقق على العميل لتحسين التجربة فقط.',
    summaryEn:
      'Building strongly typed, maintainable forms with `FormGroup`, `FormControl`, `FormArray`, and `NonNullableFormBuilder`, writing built-in and custom sync/async validators, rendering accessible error messages (`aria-invalid`, `aria-describedby`, `role="alert"`), observing `valueChanges`/`statusChanges`, and remembering client validation is UX only.',
    duration: "90 دقيقة",
    source: "https://angular.dev/guide/forms/reactive-forms",
    prerequisitesAr: [
      "إتقان المكوّنات المستقلة والتحكم في القالب (`@if`, `@for`).",
      "معرفة أساسية بـ `inject()` والخدمات وRxJS Observables (`pipe`, `debounceTime`, `takeUntilDestroyed`).",
    ],
    prerequisitesEn: [
      "Comfort with standalone components and built-in template control flow (`@if`, `@for`).",
      "Basic familiarity with `inject()`, services, and RxJS observables (`pipe`, `debounceTime`, `takeUntilDestroyed`).",
    ],
    objectivesAr: [
      "بناء نموذج تفاعلي مضبوط النوع بالكامل باستخدام `NonNullableFormBuilder` مع `FormGroup` و`FormArray`.",
      "دمج محقِّقات Angular الجاهزة مع محقِّقات مخصّصة متزامنة وغير متزامنة.",
      'عرض رسائل الخطأ بطريقة متوافقة مع إمكانية الوصول (`aria-invalid`, `aria-describedby`, `role="alert"`).',
      "الاشتراك الآمن في `valueChanges` و`statusChanges` وشرح ضرورة إعادة التحقق على الخادم أمنيًا.",
    ],
    objectivesEn: [
      "Build a strictly typed reactive form using `NonNullableFormBuilder` with `FormGroup` and `FormArray`.",
      "Combine built-in validators with custom synchronous and asynchronous validators.",
      'Render accessible validation errors using `aria-invalid`, `aria-describedby`, and `role="alert"`.',
      "Subscribe safely to `valueChanges`/`statusChanges` and explain why server-side validation is mandatory.",
    ],
    explanationAr: [
      "النماذج التفاعلية نموذج بيانات صريح في الشيفرة: مجموعات وعناصر تحكم بأنواع صارمة، وتحقق متزامن وغير متزامن، ورسائل خطأ مرتبطة بحالة اللمس والتعديل لا تظهر قبل أوانها.",
      "إمكانية الوصول جزء من النموذج لا زينة: تسميات مرتبطة، ووصف أخطاء بـ`aria-describedby`، وتركيز ينقل لأول خطأ عند الإرسال الفاشل. ابنِ نموذج تسجيل كاملًا واختبره بلوحة المفاتيح وقارئ شاشة ذهنيًا على الأقل.",
    ],
    explanationEn: [
      "Reactive forms are an explicit data model in code: groups and controls with strict types, synchronous and asynchronous validation, and error messages tied to touched/dirty state so they never appear prematurely.",
      "Accessibility is part of the form, not decoration: associated labels, error description via `aria-describedby`, and focus moved to the first error on failed submit. Build a complete registration form and test it by keyboard and, at minimum, mentally with a screen reader.",
    ],
    sections: [
      {
        title: {
          ar: "النماذج المضبوطة النوع و`NonNullableFormBuilder`",
          en: "Strongly typed forms and `NonNullableFormBuilder`",
        },
        paragraphs: {
          ar: [
            "في **Angular 19**، تأتي النماذج التفاعلية (**Reactive Forms**) **مضبوطة النوع افتراضيًا**: فعند استدعاء `form.controls.email.value` يعرف TypeScript النوع الدقيق دون أي تحويل يدوي. غير أن الحقل العادي `new FormControl('')` يُستنتج نوعه افتراضيًا كـ `string | null` لأن استدعاء `reset()` يعيده إلى `null`.",
            "للحصول على تجربة أنواع أنظف عند وجود قيم ابتدائية نصية أو رقمية أو منطقية، استخدم **`NonNullableFormBuilder`** عبر `inject(NonNullableFormBuilder)`. عند استدعاء `form.reset()`، تعود الحقول تلقائيًا إلى قيمها الابتدائية (مثل `''`) بدلًا من `null`، ويبقى `form.getRawValue()` متطابقًا تمامًا مع نموذج البيانات في TypeScript. كما يتيح **`FormArray`** إدارة القوائم الديناميكية مثل الوسوم (Tags) أو عناصر الطلب.",
          ],
          en: [
            "In **Angular 19**, **Reactive Forms** are **strictly typed by default**: accessing `form.controls.email.value` gives full compile-time type safety. However, a standard `new FormControl('')` widens to `string | null` because calling `reset()` reverts controls to `null`.",
            "For cleaner types when every control has a non-null initial value, inject **`NonNullableFormBuilder`** via `inject(NonNullableFormBuilder)`. Calling `form.reset()` restores each control's initial value (like `''`) instead of `null`, keeping `form.getRawValue()` strictly typed. For dynamic repeating fields (tags, line items), use **`FormArray`**.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, inject } from "@angular/core";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "app-course-editor",
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
      <label for="course-title">Title</label>
      <input id="course-title" type="text" formControlName="title" />

      <div formArrayName="tags">
        @for (tag of form.controls.tags.controls; track $index) {
          <div>
            <input [formControlName]="$index" type="text" aria-label="Tag" />
            <button type="button" (click)="removeTag($index)">Remove</button>
          </div>
        }
      </div>

      <button type="button" (click)="addTag()">Add tag</button>
      <button type="submit">Save</button>
    </form>
  \`,
})
export class CourseEditorComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    title: ["", [Validators.required, Validators.minLength(3)]],
    tags: this.fb.array([this.fb.control("angular")]),
  });

  protected addTag(): void {
    this.form.controls.tags.push(this.fb.control(""));
  }

  protected removeTag(index: number): void {
    this.form.controls.tags.removeAt(index);
  }

  protected submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const payload = this.form.getRawValue(); // { title: string; tags: string[] }
    void payload;
  }
}`,
          expectedOutput: "[يظهر] Title [حقل] ووسم angular [Remove] [Add tag] [Save]\nAdd tag ← حقل وسم فارغ جديد | Remove ← يحذف الوسم\nإرسال صالح ← payload = { title, tags: [...] }",
          explanation: {
            ar: "`getRawValue()` يُرجع `{ title: string; tags: string[] }` بدون `null` ويشمل أيضًا أي حقول معطّلة (disabled) بخلاف `form.value` التي تتجاهلها.",
            en: "`getRawValue()` returns `{ title: string; tags: string[] }` with no `null` widening, and also includes disabled controls unlike `form.value`.",
          },
        },
      },
      {
        title: {
          ar: "المحقِّقات الجاهزة والمخصّصة: المتزامنة وغير المتزامنة",
          en: "Built-in and custom validators: sync and async",
        },
        paragraphs: {
          ar: [
            "يوفر Angular مجموعةً من المحقِّقات الجاهزة داخل `Validators` مثل `required` و`email` و`minLength` و`maxLength` و`pattern`. وعندما تحتاج إلى قاعدة خاصة بمجال تطبيقك (مثل منع اسم مستخدم محجوز أو التحقق من تطابق كلمتَي المرور على مستوى `FormGroup`)، يمكنك كتابة **محقِّق متزامن (`ValidatorFn`)** يرجع `null` إذا كانت القيمة سليمة أو كائن أخطاء `ValidationErrors` إذا فشلت.",
            "أما **المحقِّق غير المتزامن (`AsyncValidatorFn`)** فيُستخدم للفحوصات التي تتطلب طلبًا للشبكة (مثل التحقق من توفّر البريد الإلكتروني أو اسم المسار `slug`). يُمرَّر كوسيط ثالث للتحكم في الحقل، ولا يشغّله Angular إلا بعد نجاح كل المحقِّقات المتزامنة. وأثناء انتظاره ينتقل الحقل إلى الحالة `PENDING`.",
          ],
          en: [
            "Angular ships built-in validators under `Validators` (`required`, `email`, `minLength`, `maxLength`, `pattern`). For domain rules—like disallowing reserved slugs or comparing two password fields on a `FormGroup`—write a **synchronous `ValidatorFn`** returning `null` when valid or a `ValidationErrors` object when invalid.",
            "An **asynchronous `AsyncValidatorFn`** handles server-backed checks such as verifying whether an email or URL slug is already taken. Passed as the third argument to a control, async validators only execute once all sync validators pass, placing the control into the `PENDING` state until the observable or promise emits.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { AbstractControl, AsyncValidatorFn, ValidationErrors, ValidatorFn } from "@angular/forms";
import { Observable, map, of, timer } from "rxjs";

// محقّق متزامن: منع القيم المكوّنة من مسافات فقط
export const noBlankOnly: ValidatorFn = (
  control: AbstractControl<string>,
): ValidationErrors | null => {
  return control.value.trim().length === 0 ? { blankOnly: true } : null;
};

// محقّق غير متزامن: محاكاة فحص توفر المعرف على الخادم
export function uniqueSlugValidator(takenSlugs: readonly string[]): AsyncValidatorFn {
  return (control: AbstractControl<string>): Observable<ValidationErrors | null> => {
    const candidate = control.value.trim().toLowerCase();
    if (!candidate) {
      return of(null);
    }
    return timer(250).pipe(
      map(() => (takenSlugs.includes(candidate) ? { slugTaken: true } : null)),
    );
  };
}`,
          expectedOutput: "noBlankOnly('   ') → { blankOnly: true } | noBlankOnly('angular') → null\nslug محجوز ← بعد 250ms: { slugTaken: true } | متاح ← null",
          explanation: {
            ar: "المحقِّق الجاهز للتصريف يرجع `null` عندما ينجح الفحص؛ وتخصيص مفتاح خطأ واضح مثل `slugTaken` يسهّل عرض الرسالة المناسبة عبر طبقة الترجمة.",
            en: "Validators return `null` on success; returning descriptive error keys like `slugTaken` makes rendering localized UI messages straightforward.",
          },
        },
        table: {
          title: {
            ar: "حالات التحقق الأساسية في Angular Reactive Forms",
            en: "Core validation states in Angular Reactive Forms",
          },
          headers: {
            ar: ["الحالة / الخاصية", "المعنى", "الاستخدام الشائع"],
            en: ["State / Flag", "Meaning", "Typical use"],
          },
          rows: [
            {
              cellsAr: [
                "`touched` / `untouched`",
                "هل دخل المستخدم الحقل ثم غادره (`blur`)؟",
                "إظهار الأخطاء فقط بعد تفاعل المستخدم أو الضغط على إرسال",
              ],
              cellsEn: [
                "`touched` / `untouched`",
                "Whether the user focused and blurred the control",
                "Show errors only after interaction or form submit",
              ],
            },
            {
              cellsAr: [
                "`dirty` / `pristine`",
                "هل تغيّرت قيمة الحقل مقارنةً بقيمته الابتدائية؟",
                "تفعيل زر حفظ التغييرات أو التحذير قبل مغادرة الصفحة",
              ],
              cellsEn: [
                "`dirty` / `pristine`",
                "Whether the value changed from its initial state",
                "Enable Save buttons or warn on unsaved navigation",
              ],
            },
            {
              cellsAr: [
                "`PENDING`",
                "محقِّق غير متزامن قيد التنفيذ حاليًا",
                "عرض مؤشر تحميل وتعطيل الإرسال مؤقتًا",
              ],
              cellsEn: [
                "`PENDING`",
                "An async validator is currently running",
                "Display a checking indicator and guard submission",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عرض الأخطاء بإمكانية وصول عالية (Accessibility)",
          en: 'Accessible error display (`aria-invalid`, `aria-describedby`, `role="alert"`)',
        },
        paragraphs: {
          ar: [
            'لا يكفي تلوين إطار الحقل باللون الأحمر عند وجود خطأ؛ لأن المستخدمين الذين يعتمدون على قارئات الشاشة أو لا يميّزون الألوان لن يعرفوا ما الخطأ. لضمان **إمكانية الوصول (Accessibility)**، اربط كل حقل بتسمية `<label for="...">` واضحة، وأضف **`aria-invalid`** فقط عندما يكون الخطأ ظاهرًا (مثل `invalid && touched`).',
            'ثم اربط رسالة الخطأ بالحقل باستخدام **`aria-describedby`** الذي يشير إلى `id` عنصر الرسالة، وضع **`role="alert"`** على رسالة الخطأ لتُعلَن فور ظهورها. كما يُستحسن وضع `novalidate` على `<form>` عند استخدام تحقق Angular المخصّص حتى لا تتعارض نوافذ المتصفح الافتراضية مع رسائلك المتاحة والمنظّمة.',
          ],
          en: [
            'A red border alone fails screen-reader and color-blind users. For **accessible validation**, pair every input with a programmatic `<label for="...">`, toggle **`[attr.aria-invalid]`** only when an error is actually shown (`invalid && touched`), and link the field to its error container via **`[attr.aria-describedby]`**.',
            'Give the error message element **`role="alert"`** so assistive technologies announce it immediately when it appears. Add `novalidate` to `<form>` so native browser tooltips do not clash with your custom, localized error summary.',
          ],
        },
        code: {
          language: "html",
          snippet: `<div class="field">
  <label for="user-email">Email address</label>
  <input
    id="user-email"
    type="email"
    formControlName="email"
    [attr.aria-invalid]="showEmailError() ? true : null"
    [attr.aria-describedby]="showEmailError() ? 'user-email-error' : null"
  />
  @if (showEmailError()) {
    <p id="user-email-error" role="alert" class="error-text">
      Please enter a valid email address.
    </p>
  }
</div>`,
          expectedOutput: "بريد خاطئ بعد اللمس ← Please enter a valid email address.\nوaria-invalid=true وaria-describedby=user-email-error\nبريد صحيح ← تختفي الرسالة والسِّمتان معًا",
          explanation: {
            ar: "إرجاع `null` لسمتَي `aria-invalid` و`aria-describedby` عند عدم وجود خطأ يزيل السمة بالكامل من DOM بدلًا من ربط الحقل بمعرّف غير موجود.",
            en: "Binding `null` removes `aria-invalid` and `aria-describedby` from the DOM when no error is rendered, avoiding dangling ID references.",
          },
        },
      },
      {
        title: {
          ar: "مراقبة `valueChanges` و`statusChanges` وتحذير أمني أساسي",
          en: "Observing `valueChanges`/`statusChanges` and client-side security boundary",
        },
        paragraphs: {
          ar: [
            "يكشف كل `AbstractControl` عن تدفّقَين تفاعليَّين من RxJS: **`valueChanges`** (ينبعث مع كل تغيّر في القيمة) و**`statusChanges`** (ينبعث عند تبدّل الحالة بين `VALID` و`INVALID` و`PENDING` و`DISABLED`). استخدمهما لتصفية النتائج أو مزامنة حقول مشتقة مع `debounceTime` و`distinctUntilChanged`، واحرص دائمًا على إنهاء الاشتراك تلقائيًا باستخدام **`takeUntilDestroyed()`** لمنع تسرّب الذاكرة.",
            "في Angular 19 يمكنك أيضًا تحويل التدفّق إلى Signal عبر `toSignal()` عند الرغبة في استخدامه مباشرةً داخل تعبيرات `computed()` والقالب، مع تمرير `initialValue` ليظل النوع خاليًا من `undefined`.",
          ],
          en: [
            "Every `AbstractControl` exposes two RxJS streams: **`valueChanges`** (emits on every value change) and **`statusChanges`** (emits when status transitions among `VALID`, `INVALID`, `PENDING`, and `DISABLED`). Combine them with `debounceTime`, `distinctUntilChanged`, and **`takeUntilDestroyed()`** to react safely without memory leaks.",
            "In Angular 19, `toSignal()` also lets you bridge `valueChanges` or `statusChanges` directly into Signals for ergonomic use inside `computed()` and templates.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: التحقق على العميل لتحسين التجربة فقط",
            en: "Security callout: client-side validation is UX only",
          },
          body: {
            ar: "لا يوفّر التحقق في Angular (`Validators` أو تعطيل زر الإرسال) أي حماية أمنية حقيقية؛ إذ يمكن لأي مستخدم تجاوز المتصفح وإرسال طلب HTTP مباشر إلى API بقيم ضارة أو مفقودة. اعتبر تحقق الواجهة وسيلةً لتجربة مستخدم سريعة فقط، وأعد التحقق من كل حقل وصلاحية بصرامة على **الخادم (Backend)**.",
            en: "Angular validation (`Validators` or disabling Submit) provides **zero security boundary**. Anyone can bypass the browser and send crafted HTTP payloads straight to your API. Treat client validation strictly as UX feedback and always re-validate inputs, types, and permissions on the **server**.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `form.value` عند وجود حقول معطّلة (`disabled`)",
          en: "Reading `form.value` when controls are disabled",
        },
        body: {
          ar: "يتجاهل `form.value` أي حقل في حالة `disabled`، مما يؤدي إلى اختفاء مفاتيح متوقَّعة من الطلب المرسَل إلى الخادم. استخدم **`form.getRawValue()`** إذا أردت قراءة جميع الحقول بما فيها المعطّلة.",
          en: "`form.value` omits disabled controls, which can silently drop expected keys from your API payload. Use **`form.getRawValue()`** whenever you need the full typed object including disabled controls.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاشتراك في `valueChanges` دون تنظيف",
          en: "Subscribing to `valueChanges` without cleanup",
        },
        body: {
          ar: "الاشتراك المباشر داخل `ngOnInit` دون `takeUntilDestroyed(this.destroyRef)` أو `toSignal()` يترك اشتراكات مفتوحة إذا أُنشئت النماذج أو الخدمات ديناميكيًا. احرص دائمًا على ربط عمر الاشتراك بدورة حياة المكوّن.",
          en: "Calling `.subscribe()` on `valueChanges` without `takeUntilDestroyed(this.destroyRef)` or `toSignal()` risks memory leaks in long-lived views and dynamic components.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محقِّق تطابق كلمتَي المرور على مستوى `FormGroup`",
          en: "Exercise 1: Cross-field password match validator on a `FormGroup`",
        },
        prompt: {
          ar: "اكتب دالة `passwordsMatchValidator: ValidatorFn` تُطبَّق على `FormGroup` يحتوي على `password` و`confirmPassword`، وتُرجع `{ passwordMismatch: true }` عند عدم التطابق و`null` عند التطابق.",
          en: "Write a `passwordsMatchValidator: ValidatorFn` for a `FormGroup` with `password` and `confirmPassword`, returning `{ passwordMismatch: true }` when they differ and `null` when they match.",
        },
        hint: {
          ar: "اقرأ الحقلَين عبر `group.get('password')?.value` و`group.get('confirmPassword')?.value`.",
          en: "Read both child controls via `group.get('password')?.value` and `group.get('confirmPassword')?.value`.",
        },
        solution: {
          language: "ts",
          code: `import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

export const passwordsMatchValidator: ValidatorFn = (
  group: AbstractControl,
): ValidationErrors | null => {
  const password = group.get("password")?.value;
  const confirmPassword = group.get("confirmPassword")?.value;
  if (!password || !confirmPassword) {
    return null;
  }
  return password === confirmPassword ? null : { passwordMismatch: true };
};`,
          explanation: {
            ar: "يوضع هذا المحقِّق في كائن الخيارات الثاني لـ `fb.group({...}, { validators: passwordsMatchValidator })` ليُعاد فحصه كلما تغيّر أي من الحقلَين.",
            en: "Attach it via `fb.group({...}, { validators: passwordsMatchValidator })` so Angular re-evaluates it whenever either field updates.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: الاستماع إلى `valueChanges` مع `debounceTime` و`takeUntilDestroyed`",
          en: "Exercise 2: Observe `valueChanges` with `debounceTime` and `takeUntilDestroyed`",
        },
        prompt: {
          ar: "في مكوّن يحتوي على `searchControl = this.fb.control('')`، راقب تغيّر القيمة بفاصل `300ms` وتجاهل القيم المكررة دون تسريب للاشتراك.",
          en: "Inside a component with `searchControl = this.fb.control('')`, debounce value changes by `300ms`, ignore duplicate values, and ensure automatic unsubscription.",
        },
        hint: {
          ar: "استخدم `pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())` داخل المنشئ أو أثناء تهيئة الحقول.",
          en: "Chain `debounceTime(300)`, `distinctUntilChanged()`, and `takeUntilDestroyed()` inside an injection context.",
        },
        solution: {
          language: "ts",
          code: `import { Component, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { NonNullableFormBuilder, ReactiveFormsModule } from "@angular/forms";
import { debounceTime, distinctUntilChanged } from "rxjs";

@Component({
  selector: "app-search-box",
  imports: [ReactiveFormsModule],
  template: \`<input type="search" [formControl]="searchControl" aria-label="Search" />\`,
})
export class SearchBoxComponent {
  private readonly fb = inject(NonNullableFormBuilder);
  protected readonly searchControl = this.fb.control("");

  constructor() {
    this.searchControl.valueChanges
      .pipe(debounceTime(300), distinctUntilChanged(), takeUntilDestroyed())
      .subscribe((term) => {
        void term;
      });
  }
}`,
          explanation: {
            ar: "`takeUntilDestroyed()` داخل المنشئ ينهي الاشتراك تلقائيًا عند تدمير المكوّن بدون الحاجة إلى `ngOnDestroy`.",
            en: "`takeUntilDestroyed()` inside the constructor automatically unsubscribes on destroy with zero `ngOnDestroy` boilerplate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `NonNullableFormBuilder` للحفاظ على أنواع الحقول خالية من `null` واستعادة القيم الابتدائية عند `reset()`.",
      "المحقِّقات غير المتزامنة (`AsyncValidatorFn`) تعمل فقط بعد نجاح المحقِّقات المتزامنة وتضع الحقل في حالة `PENDING`.",
      'اربط كل رسالة خطأ بالحقل باستخدام `aria-invalid` و`aria-describedby` و`role="alert"` لضمان إمكانية الوصول.',
      "التحقق في Angular لتحسين تجربة المستخدم فقط؛ يجب دائمًا إعادة التحقق من كل مدخل على الخادم.",
    ],
    takeawaysEn: [
      "Prefer `NonNullableFormBuilder` to avoid `null` widening and restore initial values on `reset()`.",
      "Async validators only run after sync validators pass, placing the control in `PENDING` until resolved.",
      'Wire error messages with `aria-invalid`, `aria-describedby`, and `role="alert"` for screen-reader accessibility.',
      "Client-side validation is UX only; always re-validate every field and authorization rule on the server.",
    ],
    glossary: [
      {
        term: "NonNullableFormBuilder",
        definition: {
          ar: "خدمة مساعدة في Angular تنشئ `FormGroup` و`FormControl` و`FormArray` بحيث لا تُقبل `null` عند `reset()`.",
          en: "An Angular helper service that builds `FormGroup`, `FormControl`, and `FormArray` instances that reset to initial non-null values.",
        },
      },
      {
        term: "FormArray",
        definition: {
          ar: "حاوية نماذج تفاعلية تمثّل قائمةً ديناميكية من الحقول أو المجموعات يمكن إضافة عناصرها أو حذفها وقت التشغيل.",
          en: "A reactive form container managing a dynamic, ordered list of controls or nested groups at runtime.",
        },
      },
      {
        term: "AsyncValidatorFn",
        definition: {
          ar: "دالة تحقق تُرجع `Promise` أو `Observable` وتستخدم غالبًا للفحص عبر API مثل توفّر البريد الإلكتروني.",
          en: "A validator function returning a `Promise` or `Observable`, typically used for server-backed checks like uniqueness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component, inject } from "@angular/core";
import { NonNullableFormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";

@Component({
  selector: "app-signup-form-demo",
  imports: [ReactiveFormsModule],
  template: \`
    <form [formGroup]="form" (ngSubmit)="onSubmit()" novalidate>
      <div>
        <label for="email">Email</label>
        <input
          id="email"
          type="email"
          formControlName="email"
          [attr.aria-invalid]="emailInvalid() ? true : null"
          [attr.aria-describedby]="emailInvalid() ? 'email-err' : null"
        />
        @if (emailInvalid()) {
          <p id="email-err" role="alert">Enter a valid email address.</p>
        }
      </div>

      <button type="submit">Create account</button>
    </form>
  \`,
})
export class SignupFormDemoComponent {
  private readonly fb = inject(NonNullableFormBuilder);

  protected readonly form = this.fb.group({
    email: ["", [Validators.required, Validators.email]],
  });

  protected emailInvalid(): boolean {
    const ctrl = this.form.controls.email;
    return ctrl.invalid && ctrl.touched;
  }

  protected onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const data = this.form.getRawValue();
    void data;
  }
}`,
    quiz: [
      {
        questionAr:
          "ما الفرق العملي بين `FormBuilder` و`NonNullableFormBuilder` عند استدعاء `form.reset()`؟",
        questionEn:
          "What is the practical difference between `FormBuilder` and `NonNullableFormBuilder` when calling `form.reset()`?",
        optionsAr: [
          "`NonNullableFormBuilder` يعطّل جميع المحقِّقات تلقائيًا",
          "`NonNullableFormBuilder` يعيد الحقول إلى قيمها الابتدائية غير الفارغة من `null` بدلًا من `null`",
          "`FormBuilder` لا يدعم `FormArray`",
          "كلاهما يمنع إرسال النموذج تلقائيًا",
        ],
        optionsEn: [
          "`NonNullableFormBuilder` disables all validators automatically",
          "`NonNullableFormBuilder` resets controls to their initial non-null values instead of `null`",
          "`FormBuilder` does not support `FormArray`",
          "Both automatically block form submission",
        ],
        answer: 1,
        explanationAr:
          "مع `NonNullableFormBuilder`، يحافظ كل حقل على نوعه غير القابل لـ `null` ويعود لقيمته الابتدائية عند `reset()`.",
        explanationEn:
          "`NonNullableFormBuilder` keeps control types non-nullable and restores each control's initial value on `reset()`.",
      },
      {
        questionAr:
          "متى ينفّذ Angular المحقِّقات غير المتزامنة (`AsyncValidatorFn`) المرتبطة بحقل؟",
        questionEn:
          "When does Angular execute a control's asynchronous validators (`AsyncValidatorFn`)?",
        optionsAr: [
          "قبل المحقِّقات المتزامنة دائمًا",
          "فقط عند إغلاق المتصفح",
          "حتى لو كان الحقل `disabled`",
          "فقط بعد أن تنجح جميع المحقِّقات المتزامنة على الحقل",
        ],
        optionsEn: [
          "Always before synchronous validators",
          "Only when the browser tab closes",
          "Even when the control is disabled",
          "Only after all synchronous validators pass on that control",
        ],
        answer: 3,
        explanationAr:
          "يتجنب Angular إرسال طلبات شبكة غير ضرورية؛ لذا لا يشغّل `AsyncValidatorFn` إلا إذا نجحت كل المحقِّقات المتزامنة أولًا.",
        explanationEn:
          "To avoid wasted network requests, Angular runs async validators only after every sync validator on the control succeeds.",
      },
      {
        questionAr:
          "أي مجموعة سمات هي الأنسب لربط حقل إدخال برسالة خطأ متاحة لقارئات الشاشة؟",
        questionEn:
          "Which attributes best connect an input field to an accessible validation error message?",
        optionsAr: [
          '`aria-invalid` و`aria-describedby` على الحقل مع `role="alert"` على رسالة الخطأ',
          '`tabindex="-1"` فقط على الحقل',
          "`placeholder` يعرض نص الخطأ داخل الحقل",
          "`title` على زر الإرسال",
        ],
        optionsEn: [
          '`aria-invalid` and `aria-describedby` on the input plus `role="alert"` on the error element',
          '`tabindex="-1"` only on the input',
          "`placeholder` text holding the error",
          "`title` attribute on the submit button",
        ],
        answer: 0,
        explanationAr:
          '`aria-invalid` يبيّن حالة الخطأ، و`aria-describedby` يربط الحقل بنص الخطأ، و`role="alert"` يعلنه فور ظهوره. أما placeholder وحده فيختفي عند الكتابة ولا يربط الخطأ بالحقل برمجيًا.',
        explanationEn:
          '`aria-invalid` marks the field invalid, `aria-describedby` links the explanation, and `role="alert"` announces it immediately. A placeholder alone vanishes while typing and never programmatically links the error to the field.',
      },
      {
        questionAr:
          "لماذا لا يُعد التحقق داخل Angular Reactive Forms بديلًا عن التحقق على الخادم؟",
        questionEn:
          "Why can Angular Reactive Forms validation never replace server-side validation?",
        optionsAr: [
          "لأن Angular لا يدعم `Validators.email`",
          "لأن `FormGroup` يعمل فقط في وضع التطوير",
          "لأن المستخدم يمكنه تجاوز المتصفح وإرسال طلب HTTP مباشر إلى الخادم",
          "لأن `valueChanges` لا يعمل مع HTTPS",
        ],
        optionsEn: [
          "Because Angular lacks `Validators.email`",
          "Because `FormGroup` only runs in development mode",
          "Because anyone can bypass the browser and send direct HTTP requests to the API",
          "Because `valueChanges` does not work over HTTPS",
        ],
        answer: 2,
        explanationAr:
          "كل شيفرة تعمل في المتصفح قابلة للتجاوز؛ لذا فإن التحقق في الواجهة هو لتحسين تجربة المستخدم فقط ويجب تكراره أمنيًا على الخادم.",
        explanationEn:
          "Anything executed in the browser can be bypassed; client validation is UX only and must always be enforced on the backend.",
      },
    ],
  },
  {
    slug: "angular-routing-guards",
    titleAr:
      "التوجيه والحراس (Routing & Guards) في Angular 19: `provideRouter`، التحميل الكسول، `withComponentInputBinding()`، و`TitleStrategy`",
    titleEn:
      "Angular 19 Routing & Guards: `provideRouter`, lazy loading, `withComponentInputBinding()`, functional guards, and `TitleStrategy`",
    summaryAr:
      "إعداد الموجّه الحديث عبر `provideRouter` في `app.config.ts`، وتصميم المسارات المتداخلة باستخدام `<router-outlet>`، وقراءة معلمات المسار والاستعلام مباشرةً كمدخلات مكوّن عبر `withComponentInputBinding()`، وتقسيم الحزم عبر `loadComponent` و`loadChildren`، وكتابة الحراس الوظيفية (`CanActivateFn`) والمحوِّلات (`ResolveFn`)، وتنسيق الروابط النشطة بـ `routerLinkActive` وإدارة عناوين الصفحات بـ `TitleStrategy`.",
    summaryEn:
      "Configuring the standalone router with `provideRouter` in `app.config.ts`, structuring nested routes with `<router-outlet>`, binding route/query params directly to component inputs via `withComponentInputBinding()`, lazy loading with `loadComponent`/`loadChildren`, writing functional guards (`CanActivateFn`) and resolvers (`ResolveFn`), styling active links with `routerLinkActive`, and customizing page titles with `TitleStrategy`.",
    duration: "85 دقيقة",
    source: "https://angular.dev/guide/routing",
    prerequisitesAr: [
      "إتقان المكوّنات المستقلة واستخدام `input()` (Signal Inputs) في Angular 19.",
      "فهم الخدمات وحقن التبعيات باستخدام `inject()`.",
    ],
    prerequisitesEn: [
      "Comfort with standalone components and Signal-based `input()` in Angular 19.",
      "Understanding of Angular services and functional `inject()`.",
    ],
    objectivesAr: [
      "إعداد مسارات تطبيق مستقل عبر `provideRouter` مع مسارات متداخلة ومنافذ `<router-outlet>`.",
      "تفعيل `withComponentInputBinding()` لقراءة معلمات المسار ومعلمات الاستعلام مباشرةً كمدخلات.",
      "تطبيق التحميل الكسول (`loadComponent` و`loadChildren`) لتقليل حجم الحزمة الابتدائية.",
      "بناء حارس مسار وظيفي (`CanActivateFn`) ومحوِّل (`ResolveFn`) وتخصيص عناوين الصفحات عبر `TitleStrategy`.",
    ],
    objectivesEn: [
      "Configure standalone routing with `provideRouter`, nested routes, and `<router-outlet>`.",
      "Enable `withComponentInputBinding()` to bind route and query parameters directly to component inputs.",
      "Apply lazy loading (`loadComponent` and `loadChildren`) to shrink the initial bundle.",
      "Write functional guards (`CanActivateFn`) and resolvers (`ResolveFn`), and manage document titles with `TitleStrategy`.",
    ],
    explanationAr: [
      "التوجيه الحديث يبدأ من `provideRouter` في إعدادات التطبيق: مسارات متداخلة بمنفذ عرض، ومعلمات تُقرأ كمدخلات مكون عبر `withComponentInputBinding()`، وتقسيم حزم بالتحميل الكسول `loadComponent` و`loadChildren` حتى لا يدفع المستخدم ثمن صفحات لم يزرها.",
      "الحراس الوظيفية تحمي المسارات بقرارات قابلة للاختبار، واستراتيجية العنوان تضبط عنوان الصفحة لكل مسار. كل مسار محمي يحتاج وجهة بديلة واضحة عند الرفض، لا صفحة بيضاء.",
    ],
    explanationEn: [
      "Modern routing starts with `provideRouter` in app config: nested routes with an outlet, parameters read as component inputs via `withComponentInputBinding()`, and bundle splitting through lazy `loadComponent`/`loadChildren` so users never pay for pages they did not visit.",
      "Functional guards protect routes with testable decisions, and a title strategy sets each route's page title. Every protected route needs a clear fallback destination on denial, never a blank page.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد `provideRouter` والمسارات المتداخلة مع `<router-outlet>`",
          en: "Setting up `provideRouter` and nested routes with `<router-outlet>`",
        },
        paragraphs: {
          ar: [
            "في تطبيقات **Angular 19** المستقلة، يُهيَّأ الموجّه داخل `app.config.ts` عبر الدالة **`provideRouter(routes, ...features)`**. تُتيح لك ميزة `features` تفعيل إمكانيات اختيارية قابلة للتقليم الشجري مثل **`withComponentInputBinding()`** و`withInMemoryScrolling()` دون استيراد وحدات ضخمة غير لازمة.",
            "يدعم الموجّه **المسارات المتداخلة (Nested Routes)** عبر خاصية `children`: يعرض `<router-outlet>` الرئيسي المكوّن الأب (مثل تخطيط لوحة التحكم مع شريط جانبي)، بينما يعرض `<router-outlet>` داخلي داخل المكوّن الأب الصفحات الفرعية (مثل `/dashboard/overview` و`/dashboard/settings`). ولا تنسَ وضع مسار بديل `path: '**'` في نهاية المصفوفة لالتقاط العناوين غير المعروفة.",
          ],
          en: [
            "In standalone **Angular 19** apps, routing is configured inside `app.config.ts` with **`provideRouter(routes, ...features)`**. Optional tree-shakable features like **`withComponentInputBinding()`** enable extra capabilities without bundling unused router code.",
            "**Nested routes** use a `children` array: the root `<router-outlet>` renders a layout shell (like a dashboard frame with navigation), while a nested `<router-outlet>` inside that shell swaps child pages such as `/dashboard/overview` and `/dashboard/settings`. Always keep the wildcard `path: '**'` route last.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { ApplicationConfig } from "@angular/core";
import { Routes, provideRouter, withComponentInputBinding } from "@angular/router";

export const routes: Routes = [
  { path: "", pathMatch: "full", redirectTo: "courses" },
  {
    path: "courses",
    title: "Courses",
    loadComponent: () =>
      import("./courses/course-list.component").then((m) => m.CourseListComponent),
  },
  {
    path: "dashboard",
    loadComponent: () =>
      import("./dashboard/dashboard-shell.component").then((m) => m.DashboardShellComponent),
    children: [
      { path: "", pathMatch: "full", redirectTo: "overview" },
      {
        path: "overview",
        title: "Dashboard Overview",
        loadComponent: () =>
          import("./dashboard/overview.component").then((m) => m.OverviewComponent),
      },
    ],
  },
  {
    path: "**",
    title: "Not Found",
    loadComponent: () =>
      import("./not-found/not-found.component").then((m) => m.NotFoundComponent),
  },
];

export const appConfig: ApplicationConfig = {
  providers: [provideRouter(routes, withComponentInputBinding())],
};`,
          expectedOutput: "/ ← تحويل إلى /courses (قائمة الدورات، عنوان التبويب Courses)\n/dashboard ← تحويل إلى /dashboard/overview\nأي مسار مجهول ← صفحة Not Found",
          explanation: {
            ar: "`provideRouter` يضبط شجرة المسارات مع تفعيل ربط المعلمات بمدخلات المكوّن تلقائيًا، كما يستخدم كل مسار `loadComponent` لتحميله عند الطلب فقط.",
            en: "`provideRouter` wires the route tree with automatic input binding, and every route uses `loadComponent` so it downloads only when navigated to.",
          },
        },
      },
      {
        title: {
          ar: "ربط معلمات المسار والاستعلام عبر `withComponentInputBinding()`",
          en: "Route params with `withComponentInputBinding()`",
        },
        paragraphs: {
          ar: [
            "سابقًا كان على كل مكوّن أن يحقن `ActivatedRoute` ويشترك في `paramMap` أو `queryParamMap` لقراءة معلمات مثل `:slug` أو `?tab=quiz`. مع تفعيل **`withComponentInputBinding()`** في Angular 19، يربط الموجّه تلقائيًا **معلمات المسار (`:slug`)**، و**معلمات الاستعلام (`?tab=...`)**، و**البيانات الثابتة (`data`)**، و**نتائج الـ `resolve`** مباشرةً بمدخلات المكوّن (`input()`).",
            "يجعل ذلك المكوّن أبسط وأسهل في الاختبار؛ فلا يعود مرتبطًا بـ `ActivatedRoute` ويمكنك تمرير القيمة `slug` له مباشرةً في الاختبار أو داخل قالب آخر.",
          ],
          en: [
            "Previously, reading `:slug` or `?tab=quiz` meant injecting `ActivatedRoute` and subscribing to `paramMap`. With **`withComponentInputBinding()`** enabled in Angular 19, the router automatically binds **route params**, **query params**, static **`data`**, and **`resolve` results** straight to component `input()` signals.",
            "Components stay decoupled from router internals and become far easier to unit-test or reuse inside other templates.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, input } from "@angular/core";

@Component({
  selector: "app-course-detail",
  template: \`
    <article>
      <h1>Course: {{ slug() }}</h1>
      <p>Active tab: {{ tab() }}</p>
    </article>
  \`,
})
export class CourseDetailComponent {
  // يُربط تلقائيًا من معامل المسار :slug
  readonly slug = input.required<string>();
  // يُربط تلقائيًا من معامل الاستعلام ?tab=...
  readonly tab = input<string>("overview");
}`,
          expectedOutput: "/courses/angular-basics?tab=quiz ←\nCourse: angular-basics\nActive tab: quiz",
          explanation: {
            ar: "عند الانتقال إلى `/courses/angular-basics?tab=quiz`، تصبح قيمة `slug()` هي `'angular-basics'` وقيمة `tab()` هي `'quiz'` وتتحدثان تلقائيًا إذا تغيّر الرابط دون إعادة إنشاء المكوّن.",
            en: "Navigating to `/courses/angular-basics?tab=quiz` sets `slug()` to `'angular-basics'` and `tab()` to `'quiz'`, updating reactively on same-component navigations.",
          },
        },
      },
      {
        title: {
          ar: "التحميل الكسول (`loadComponent` و`loadChildren`) والحراس الوظيفية (`CanActivateFn`)",
          en: "Lazy loading (`loadComponent`/`loadChildren`) and functional guards (`CanActivateFn`)",
        },
        paragraphs: {
          ar: [
            "لتسريع التحميل الأولي، استخدم **`loadComponent`** لتحميل مكوّن مستقل واحد كسولًا، واستخدم **`loadChildren`** لتحميل مجموعة مسارات ميزة كاملة (`Routes[]`) مع مزوّداتها عند الدخول إلى فرع مثل `/admin`. كلا الأسلوبين يعتمد على `import()` القياسي في JavaScript لتقسيم الحزمة تلقائيًا.",
            "أما الحماية والتنسيق قبل دخول المسار فتُكتَب في Angular 19 كـ **دوال حارسة وظيفية** مثل **`CanActivateFn`**. وتتمتع هذه الدوال بسياق حقن كامل؛ لذا يمكنك استدعاء `inject()` بداخلها مباشرةً للتحقق من حالة الجلسة. وأفضل ممارسة عند رفض الدخول هي إرجاع **`UrlTree`** عبر `router.createUrlTree(['/login'])` بدلًا من استدعاء `navigate()` كأثر جانبي.",
          ],
          en: [
            "Keep the initial bundle small by loading individual standalone views with **`loadComponent`** and whole feature route trees (plus their scoped providers) with **`loadChildren`**. Both rely on standard dynamic `import()` for automatic code splitting.",
            "Route protection in Angular 19 uses **functional guards** like **`CanActivateFn`**, which run inside an injection context so `inject()` works natively. When denying access, prefer returning a **`UrlTree`** via `router.createUrlTree(['/login'])` instead of triggering an imperative `navigate()` side effect.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { inject } from "@angular/core";
import { CanActivateFn, ResolveFn, Router } from "@angular/router";
import { AuthSessionService } from "./auth-session.service";
import { CourseSummary, CoursesService } from "./courses.service";

export const authGuard: CanActivateFn = () => {
  const auth = inject(AuthSessionService);
  const router = inject(Router);
  return auth.isAuthenticated() ? true : router.createUrlTree(["/login"]);
};

export const courseResolver: ResolveFn<CourseSummary> = (route) => {
  const courses = inject(CoursesService);
  const slug = route.paramMap.get("slug") ?? "";
  return courses.getBySlug(slug);
};`,
          expectedOutput: "غير مسجّل ← تحويل إلى /login دون تفعيل المسار\nمسجّل ← يُفعَّل المسار بعد جلب ملخص الدورة بالـresolver",
          explanation: {
            ar: "`authGuard` يسمح بالدخول أو يحوّل المسار بسلاسة إلى `/login`، بينما يجلب `courseResolver` البيانات المطلوبة قبل تفعيل المكوّن.",
            en: "`authGuard` either allows activation or cleanly redirects via `UrlTree`, while `courseResolver` prefetches required data before activating the route.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تذكير أمني: الحراس في الواجهة لا تحمي بيانات الخادم",
            en: "Security reminder: client guards do not protect backend APIs",
          },
          body: {
            ar: "حارس `CanActivateFn` يمنع عرض الصفحة داخل الواجهة فقط، ويمكن للمستخدم قراءة شيفرة الواجهة أو استدعاء API مباشرةً. يجب أن تتحقق كل نقطة نهاية (Endpoint) على الخادم من رمز المصادقة والصلاحيات قبل إعادة أي بيانات.",
            en: "`CanActivateFn` only controls UI navigation—it cannot stop direct API calls or inspection of client bundles. Enforce authentication and authorization on every backend endpoint.",
          },
        },
      },
      {
        title: {
          ar: "تفعيل الروابط النشطة (`routerLinkActive`) وإدارة العناوين (`TitleStrategy`)",
          en: "Active links (`routerLinkActive`) and custom `TitleStrategy`",
        },
        paragraphs: {
          ar: [
            'لتمييز الرابط الحالي داخل شريط التنقل، استخدم التوجيه **`routerLinkActive`** مع `ariaCurrentWhenActive="page"` ليعرف مستخدمو قارئات الشاشة أي صفحة يشاهدون الآن. وإذا كان لديك رابط للجذر `/` أو قسم أب لا تريد بقاءه نشطًا مع المسارات الفرعية، مرّر `[routerLinkActiveOptions]="{ exact: true }"`.',
            "ويدعم Angular 19 كذلك تحديد عنوان الصفحة عبر خاصية `title` داخل كل مسار. ولتطبيق نمط موحّد على مستوى التطبيق كله (مثل إضافة اسم الأكاديمية إلى نهاية كل عنوان)، أنشئ صنفًا يرث **`TitleStrategy`** وسجّله في `app.config.ts` باستخدام `{ provide: TitleStrategy, useClass: AcademyTitleStrategy }`.",
          ],
          en: [
            'Highlight the current navigation item with **`routerLinkActive`** paired with `ariaCurrentWhenActive="page"` so screen readers announce the active page. Add `[routerLinkActiveOptions]="{ exact: true }"` on parent or root links when you only want exact-path matches highlighted.',
            "For consistent document titles, set `title` on each route and optionally extend **`TitleStrategy`** to append your brand suffix globally. Register it in `app.config.ts` with `{ provide: TitleStrategy, useClass: AcademyTitleStrategy }`.",
          ],
        },
        table: {
          title: {
            ar: "ملخص أدوات التوجيه الحديثة في Angular 19",
            en: "Quick reference for modern Angular 19 routing APIs",
          },
          headers: {
            ar: ["الأداة", "الدور", "ملاحظة عملية"],
            en: ["API", "Role", "Practical note"],
          },
          rows: [
            {
              cellsAr: [
                "`loadComponent`",
                "تحميل مكوّن مستقل عند الطلب",
                "يقلّل حجم حزمة التحميل الأولي",
              ],
              cellsEn: [
                "`loadComponent`",
                "Lazy-load a single standalone component",
                "Shrinks initial JavaScript bundle",
              ],
            },
            {
              cellsAr: [
                "`loadChildren`",
                "تحميل ملف مسارات فرعية لميزة كاملة",
                "مثالي لوضع `providers` خاصة بالميزة",
              ],
              cellsEn: [
                "`loadChildren`",
                "Lazy-load a child `Routes[]` array",
                "Great spot for feature-scoped `providers`",
              ],
            },
            {
              cellsAr: [
                "`withComponentInputBinding()`",
                "ربط معلمات المسار بـ `input()`",
                "يُلغي الحاجة لحقن `ActivatedRoute` في أغلب المكوّنات",
              ],
              cellsEn: [
                "`withComponentInputBinding()`",
                "Bind route/query/data params to `input()`",
                "Removes boilerplate `ActivatedRoute` subscriptions",
              ],
            },
            {
              cellsAr: [
                "`TitleStrategy`",
                "توحيد صياغة `<title>` للصفحات",
                "يُحسّن SEO وإمكانية الوصول في التبويبات",
              ],
              cellsEn: [
                "`TitleStrategy`",
                "Centralize `<title>` formatting",
                "Improves accessibility and tab clarity",
              ],
            },
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Injectable, inject } from "@angular/core";
import { Title } from "@angular/platform-browser";
import { RouterStateSnapshot, TitleStrategy } from "@angular/router";

@Injectable({ providedIn: "root" })
export class AppTitleStrategy extends TitleStrategy {
  private readonly title = inject(Title);

  override updateTitle(snapshot: RouterStateSnapshot): void {
    const pageTitle = this.buildTitle(snapshot);
    this.title.setTitle(pageTitle ? \`\${pageTitle} | Angular App\` : "Angular App");
  }
}`,
          expectedOutput: "مسار عنوانه Courses ← عنوان التبويب: Courses | Angular App\nمسار بلا عنوان ← Angular App",
          explanation: {
            ar: "`this.buildTitle(snapshot)` يجمع قيمة `title` من أعمق مسار نشط، ثم تضيف الاستراتيجية اللاحقة الموحّدة لكل صفحات التطبيق.",
            en: "`this.buildTitle(snapshot)` extracts the active route's `title`, and the strategy appends a consistent suffix across every page.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع مسار `path: '**'` قبل المسارات الأخرى",
          en: "Placing the wildcard `path: '**'` route before specific routes",
        },
        body: {
          ar: "يطابق موجّه Angular المسارات من الأعلى إلى الأسفل (First Match Wins). إذا وضعت `**` في منتصف المصفوفة فلن يُصل إلى أي مسار يأتي بعدها أبدًا.",
          en: "Angular evaluates routes top-to-bottom using first-match-wins. Placing `**` before other routes makes every subsequent route unreachable.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `pathMatch: 'full'` مع إعادة التوجيه للمسار الفارغ `''`",
          en: "Forgetting `pathMatch: 'full'` on an empty-path redirect",
        },
        body: {
          ar: "المسار الفارغ `''` هو بادئة لكل رابط في التطبيق؛ لذا فإن استخدام `redirectTo` بدون `pathMatch: 'full'` يؤدي إلى مطابقة جميع الروابط وإحداث حلقة إعادة توجيه لا نهائية.",
          en: "An empty path `''` is a prefix of every URL, so redirecting without `pathMatch: 'full'` catches everything and triggers an infinite redirect loop.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حارس مسار `CanActivateFn` للتحقق من الدور (Role)",
          en: "Exercise 1: Role-checking `CanActivateFn` guard",
        },
        prompt: {
          ar: "اكتب حارس `adminGuard: CanActivateFn` يحقن `AuthService` (فيه `hasRole(role: string): boolean`) و`Router`، فيسمح بالدخول إذا كان المستخدم `'admin'` أو يعيد `UrlTree` إلى `'/courses'`.",
          en: "Write an `adminGuard: CanActivateFn` that injects `AuthService` (with `hasRole(role: string): boolean`) and `Router`, allowing access for `'admin'` or redirecting via `UrlTree` to `'/courses'`.",
        },
        hint: {
          ar: "استخدم `router.createUrlTree(['/courses'])` عند رفض الدخول.",
          en: "Return `router.createUrlTree(['/courses'])` when the role check fails.",
        },
        solution: {
          language: "ts",
          code: `import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthService } from "./auth.service";

export const adminGuard: CanActivateFn = () => {
  const auth = inject(AuthService);
  const router = inject(Router);
  return auth.hasRole("admin") ? true : router.createUrlTree(["/courses"]);
};`,
          explanation: {
            ar: "إرجاع `UrlTree` يمنع تنافس عمليات التنقل داخل الموجّه ويبقي المسار نظيفًا.",
            en: "Returning a `UrlTree` avoids competing imperative navigations inside the router pipeline.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شريط تنقل متاح مع `routerLinkActive`",
          en: "Exercise 2: Accessible nav bar using `routerLinkActive`",
        },
        prompt: {
          ar: 'اكتب قالب `<nav>` يحتوي على رابطين: `/` (مطابقة تامة فقط) و`/courses`، مع إضافة صنف `active` وسمة `aria-current="page"` للرابط النشط.',
          en: 'Write a `<nav>` template with two links: `/` (exact match only) and `/courses`, applying class `active` and `aria-current="page"` to the active link.',
        },
        hint: {
          ar: 'أضف `[routerLinkActiveOptions]="{ exact: true }"` على رابط الجذر `/` و`ariaCurrentWhenActive="page"` على الرابطَين.',
          en: 'Add `[routerLinkActiveOptions]="{ exact: true }"` on `/` and `ariaCurrentWhenActive="page"` on both links.',
        },
        solution: {
          language: "html",
          code: `<nav aria-label="Primary">
  <a
    routerLink="/"
    routerLinkActive="active"
    [routerLinkActiveOptions]="{ exact: true }"
    ariaCurrentWhenActive="page"
  >
    Home
  </a>
  <a
    routerLink="/courses"
    routerLinkActive="active"
    ariaCurrentWhenActive="page"
  >
    Courses
  </a>
</nav>`,
          explanation: {
            ar: "`exact: true` يمنع بقاء رابط Home نشطًا عندما ينتقل المستخدم إلى `/courses`.",
            en: "`exact: true` prevents Home from staying highlighted when visiting `/courses`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "هيّئ التوجيه المستقل في `app.config.ts` باستخدام `provideRouter(routes, withComponentInputBinding())`.",
      "اعتمد `loadComponent` و`loadChildren` لتحميل المسارات عند الطلب وتقليل حجم الحزمة الأولية.",
      "فضّل الحراس الوظيفية (`CanActivateFn`) التي تعيد `true` أو `UrlTree` بدلًا من الآثار الجانبية.",
      'استخدم `routerLinkActive` مع `ariaCurrentWhenActive="page"` وخصّص `TitleStrategy` لتوحيد عناوين الصفحات.',
    ],
    takeawaysEn: [
      "Configure standalone routing in `app.config.ts` via `provideRouter(routes, withComponentInputBinding())`.",
      "Use `loadComponent` and `loadChildren` to code-split routes and keep the initial bundle fast.",
      "Write functional guards (`CanActivateFn`) returning `true` or a `UrlTree` rather than calling `navigate()` directly.",
      'Pair `routerLinkActive` with `ariaCurrentWhenActive="page"` and extend `TitleStrategy` for consistent page titles.',
    ],
    glossary: [
      {
        term: "withComponentInputBinding()",
        definition: {
          ar: "ميزة في `provideRouter` تربط معلمات المسار والاستعلام وبيانات `data` و`resolve` مباشرةً بمدخلات المكوّن `input()`.",
          en: "A `provideRouter` feature that binds route params, query params, static `data`, and resolved values directly to component `input()`s.",
        },
      },
      {
        term: "CanActivateFn",
        definition: {
          ar: "توقيع دالة حارسة وظيفية تقرر السماح بدخول المسار أو تحويل المستخدم عبر `UrlTree`.",
          en: "A functional route guard type that allows activation or redirects cleanly using a `UrlTree`.",
        },
      },
      {
        term: "ResolveFn",
        definition: {
          ar: "دالة محوِّل مسار تجلب البيانات المطلوبة قبل تفعيل المكوّن وتُمرَّر نتيجتها للمسار.",
          en: "A functional route resolver that prefetches data before a route activates.",
        },
      },
      {
        term: "TitleStrategy",
        definition: {
          ar: "خدمة أساسية في Angular Router يمكن توريثها لتخصيص كيفية بناء عنوان `<title>` لكل صفحة.",
          en: "An injectable Angular Router service you can extend to customize how document `<title>` tags are formatted.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component, input } from "@angular/core";
import { RouterLink, RouterLinkActive, RouterOutlet, Routes } from "@angular/router";

@Component({
  selector: "app-lesson-view",
  template: \`
    <article>
      <h2>Lesson: {{ slug() }}</h2>
      <p>Section: {{ section() }}</p>
    </article>
  \`,
})
export class LessonViewComponent {
  readonly slug = input.required<string>();
  readonly section = input<string>("intro");
}

@Component({
  selector: "app-router-shell-demo",
  imports: [RouterLink, RouterLinkActive, RouterOutlet],
  template: \`
    <nav aria-label="Course navigation">
      <a
        routerLink="/lessons/di"
        routerLinkActive="active"
        ariaCurrentWhenActive="page"
      >
        Services & DI
      </a>
    </nav>
    <router-outlet />
  \`,
})
export class RouterShellDemoComponent {}

export const demoRoutes: Routes = [
  { path: "lessons/:slug", component: LessonViewComponent },
];`,
    quiz: [
      {
        questionAr:
          "ما وظيفة إضافة `withComponentInputBinding()` داخل `provideRouter(routes, ...)`؟",
        questionEn:
          "What does enabling `withComponentInputBinding()` inside `provideRouter(routes, ...)` do?",
        optionsAr: [
          "تحويل كل `<router-outlet>` إلى نافذة منبثقة",
          "منع التحميل الكسول للمسارات الفرعية",
          "تشغيل الحراس داخل Web Worker",
          "ربط معلمات المسار والاستعلام و`data` و`resolve` تلقائيًا بمدخلات المكوّن `input()`",
        ],
        optionsEn: [
          "Turning every `<router-outlet>` into a modal dialog",
          "Disabling lazy loading on child routes",
          "Executing route guards inside a Web Worker",
          "Automatically binding route/query params, `data`, and `resolve` results to component `input()`s",
        ],
        answer: 3,
        explanationAr:
          "`withComponentInputBinding()` يغنيك في معظم الحالات عن حقن `ActivatedRoute` والاشتراك في `paramMap`.",
        explanationEn:
          "`withComponentInputBinding()` eliminates most `ActivatedRoute` and `paramMap` subscription boilerplate.",
      },
      {
        questionAr:
          "ما القيمة الأفضل التي يُعيدها الحارس الوظيفي `CanActivateFn` عند رفض دخول المستخدم وتوجيهه إلى `/login`؟",
        questionEn:
          "What should a functional `CanActivateFn` guard return when denying access and redirecting to `/login`?",
        optionsAr: [
          "`window.location.href = '/login'`",
          "`router.createUrlTree(['/login'])`",
          "`null`",
          "`undefined`",
        ],
        optionsEn: [
          "`window.location.href = '/login'`",
          "`router.createUrlTree(['/login'])`",
          "`null`",
          "`undefined`",
        ],
        answer: 1,
        explanationAr:
          "إرجاع `UrlTree` عبر `createUrlTree` يسمح للموجّه بإلغاء التنقل الحالي وتنفيذ إعادة التوجيه داخل نفس الدورة بأمان.",
        explanationEn:
          "Returning a `UrlTree` lets the router cancel the blocked navigation and redirect cleanly in the same navigation cycle.",
      },
      {
        questionAr:
          "متى نستخدم `loadChildren` بدلًا من `loadComponent` في تعريف مسارات Angular 19؟",
        questionEn:
          "When should you prefer `loadChildren` over `loadComponent` in an Angular 19 route config?",
        optionsAr: [
          "عند الحاجة لإعادة التوجيه إلى صفحة 404 فقط",
          "عند تعطيل التحميل الكسول كليًا",
          "عند تحميل مجموعة مسارات فرعية لميزة كاملة (وغالبًا مع `providers` خاصة بها)",
          "عند استخدام `routerLinkActive` على رابط مفرد",
        ],
        optionsEn: [
          "Only when redirecting to a 404 page",
          "When disabling lazy loading altogether",
          "When lazy-loading a nested feature route array (often with feature-scoped `providers`)",
          "When applying `routerLinkActive` to a single link",
        ],
        answer: 2,
        explanationAr:
          "`loadComponent` مناسبة لصفحة مفردة، بينما `loadChildren` تقسّم حزمة ميزة كاملة تحتوي على عدّة مسارات فرعية.",
        explanationEn:
          "`loadComponent` targets a single view, whereas `loadChildren` splits an entire feature's route tree.",
      },
      {
        questionAr:
          'لماذا نضيف `[routerLinkActiveOptions]="{ exact: true }"` على رابط الصفحة الرئيسية `/`؟',
        questionEn:
          'Why do we add `[routerLinkActiveOptions]="{ exact: true }"` to the root `/` navigation link?',
        optionsAr: [
          "حتى لا يبقى رابط `/` نشطًا عند زيارة أي مسار فرعي مثل `/courses`",
          "لتسريع تحميل الصور داخل الصفحة الرئيسية",
          "لإجبار المتصفح على إعادة تحميل الصفحة بالكامل",
          "لتعطيل سمة `aria-current`",
        ],
        optionsEn: [
          "So `/` does not stay marked active when visiting child URLs like `/courses`",
          "To preload images on the home page faster",
          "To force a full browser page reload",
          "To disable the `aria-current` attribute",
        ],
        answer: 0,
        explanationAr:
          "المطابقة الافتراضية في `routerLinkActive` هي مطابقة بادئة (prefix)؛ لذا فإن `exact: true` تقصر النشاط على `/` فقط.",
        explanationEn:
          "By default `routerLinkActive` uses prefix matching; `exact: true` restricts the active class strictly to `/`.",
      },
    ],
  },
];
