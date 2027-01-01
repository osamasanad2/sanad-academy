import type { CourseLesson } from "@/data/course-types";

export const angularUnit1Part1: CourseLesson[] = [
  {
    slug: "angular-typescript-essentials",
    titleAr:
      "أساسيات TypeScript الصارمة لـ Angular: الأنواع، الاتحادات المميَّزة، Generics، المزخرفات، وفحص القوالب الصارم",
    titleEn:
      "Strict TypeScript for Angular: interfaces vs types, discriminated unions, generics, decorators, access modifiers, and strict templates",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): محتوى هذا الكورس مكتوب على Angular 19، وقد انتهى دعمه؛ الإصدارات المدعومة رسميًا هي Angular 22 (دعم نشط) و21 (دعم طويل الأمد LTS)، وv2 إلى v20 غير مدعومة. ثبّت Angular 22 الحالي عند إنشاء مشروعك (يتطلب Node.js ‏^22.22.3 أو ^24.15.0 أو ^26.0.0 وTypeScript ‏>=6.0.0 <6.1.0)، والمفاهيم الأساسية هنا (المكوّنات المستقلة وSignals وDI) ما تزال هي الأساس، مع مراجعة دليل التحديث الرسمي لأي فروق. إعدادات TypeScript الصارمة في مشاريع Angular 19، والفرق العملي بين `interface` و`type`، والاتحادات المميَّزة (Discriminated Unions) لتمثيل حالات الواجهة مع التحقّق الشامل (`never`)، والأنواع العامة (Generics)، ودور المزخرفات (Decorators)، ومعدِّلات الوصول (`private` / `protected` / `readonly` مقابل `#private`) وتأثيرها على القوالب، وتفعيل `strictTemplates` لكشف أخطاء القوالب وقت الترجمة.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course was written on Angular 19, which is no longer supported; the officially supported releases are Angular 22 (active) and 21 (LTS), and v2 to v20 are unsupported. Install current Angular 22 for your project (requires Node.js ^22.22.3, ^24.15.0, or ^26.0.0 and TypeScript >=6.0.0 <6.1.0); the core concepts here (standalone components, Signals, DI) remain the foundation, and the official update guide covers any differences. Strict TypeScript compiler flags in Angular 19, `interface` vs `type` in practice, discriminated unions for UI state modeling with `never` exhaustiveness checks, generics for reusable services, decorators metadata, access modifiers (`private` / `protected` / `readonly` vs `#private`) and template visibility, and `strictTemplates` for compile-time template type checking.",
    duration: "90 دقيقة",
    source: "https://angular.dev/tools/cli/template-typecheck",
    prerequisitesAr: [
      "معرفة أساسيات JavaScript الحديثة (ES2022+): الأصناف (`class`)، الدوال السهمية، التفكيك، والوحدات (`import`/`export`).",
      "فهم مبدئي للأنواع الأساسية في TypeScript (`string`, `number`, `boolean`, المصفوفات، والدوال).",
    ],
    prerequisitesEn: [
      "Working knowledge of modern JavaScript (ES2022+): classes, arrow functions, destructuring, and ES modules.",
      "Basic familiarity with TypeScript primitives (`string`, `number`, `boolean`, arrays, and functions).",
    ],
    objectivesAr: [
      "التمييز بين `interface` و`type` واختيار الأنسب لتعريف عقود البيانات وحالات الواجهة في Angular.",
      "بناء اتحادات مميَّزة (Discriminated Unions) ودوال عامة (Generics) تمنع الحالات المستحيلة وقت الترجمة.",
      "شرح كيف تعتمد Angular على المزخرفات (Decorators) وتحديد معدِّلات الوصول الصحيحة (`private` / `protected` / `readonly`) لأعضاء المكوّن.",
      "تفسير دور `strictTemplates` و`strictInjectionParameters` في كشف أخطاء القوالب والحقن مبكرًا قبل التشغيل.",
    ],
    objectivesEn: [
      "Distinguish `interface` from `type` and pick the right construct for data contracts and UI states in Angular.",
      "Model impossible-state-free UI flows using discriminated unions and reusable generics.",
      "Explain how Angular relies on decorators and choose appropriate access modifiers (`private` / `protected` / `readonly`) for component members.",
      "Interpret how `strictTemplates` and `strictInjectionParameters` catch template and DI errors at compile time.",
    ],
    explanationAr: [
      "Angular يفترض TypeScript صارمة: إعدادات `strict` وفحص قوالب صارم يمسكان الأخطاء قبل التشغيل، والفرق العملي بين `interface` و`type`، والاتحادات المميزة لتمثيل حالات الواجهة بحيث يستحيل تمثيل حالة متناقضة كتحميل وخطأ معًا، مع فحص الشمول بـ`never`.",
      "قبل هذا الدرس أنشئ مشروعك فعليًا: ثبّت Node.js بإصدار يناسب Angular 22 الحالي (‏^22.22.3 أو ^24.15.0 أو ^26.0.0) ثم شغّل `npm install -g @angular/cli` وبعده `ng new sanad-angular` واختر التوجيه وCSS، ثم `cd sanad-angular && ng serve` وافتح `http://localhost:4200`. كل أمثلة الكورس تُجرَّب داخل هذا المشروع، لا تُقرأ فقط.",
    ],
    explanationEn: [
      "Angular assumes strict TypeScript: `strict` settings and strict template checking catch errors before runtime, the practical `interface` versus `type` distinction, and discriminated unions representing UI states so contradictory states like loading-plus-error become unrepresentable, with `never` exhaustiveness checking.",
      "Before this lesson, actually create your project: install a Node.js version supported by current Angular 22 (^22.22.3, ^24.15.0, or ^26.0.0), run `npm install -g @angular/cli`, then `ng new sanad-angular` choosing routing and CSS, then `cd sanad-angular && ng serve` and open `http://localhost:4200`. Every course example is tried inside this project, not merely read.",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما Angular؟",
            "en": "From zero, no background 1: what is Angular?"
          },
          "paragraphs": {
            "ar": [
              "إطار كامل لبناء تطبيقات ويب كبيرة بلغة TypeScript، ينظّم الصفحات والبيانات والتنقل في بنية واحدة.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات Angular خطوة بخطوة",
            "en": "From zero 2: set up Angular tools step by step"
          },
          "paragraphs": {
            "ar": [
              "ثبّت Node.js ثم Angular CLI بـ npm install -g @angular/cli، وأنشئ مشروعًا بـ ng new my-app ثم ng serve وافتح الرابط المحلي. ثبّت VS Code.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في Angular",
            "en": "From zero 3: your first practical success in Angular"
          },
          "paragraphs": {
            "ar": [
              "غيّر نص الترحيب في src/app/app.html إلى Hello, World! واحفظ وشاهد التحديث الفوري.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: HTML/CSS/JavaScript ثم TypeScript (متغيرات وأنواع) ثم مكوّنات Angular وقوالبها ثم الخدمات والبيانات ومعالجة الأخطاء ثم المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل إعدادات TypeScript الصارمة، انظر إلى قلب أي تطبيق Angular ببساطة: صنف (Class) يحمل عنوانًا، والقالب يعرض هذا العنوان على الشاشة. سطران من الفكرة، ثم تأتي الإعدادات لتجعلها آمنة ومنظمة."],
          en: ["Before strict TypeScript settings, look at the heart of any Angular app simply: a class holding a title, and a template showing that title on screen. Two lines of idea, then the settings make it safe and organized."],
        },
        code: {
          language: "typescript",
          snippet: "export class AppComponent {\n  title = \"مرحبًا بك في سند\";\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `export class AppComponent {` يعرّف صنفًا اسمه AppComponent، وكلمة export تعني أن ملفات أخرى تستطيع استخدامه، وهذا الصنف هو مكوّن (Component) يمثل جزءًا من الشاشة. (2) `title = \"مرحبًا بك في سند\";` يخزّن العنوان في خاصية اسمها title، ويعرضها القالب بكتابة {{ title }} فيظهر النص على الشاشة. (3) `}` يغلق الصنف. غيّر النص هنا وسيتغير ما يراه المستخدم.",
            en: "Line by line: (1) `export class AppComponent {` defines a class; export lets other files use it, and this class is a component representing part of the screen. (2) `title = \"...\";` stores the title in a property, and the template displays it with {{ title }}. (3) `}` closes the class. Change the text here and what the user sees changes.",
          },
          expectedOutput: "يعرض القالب على الشاشة: مرحبًا بك في سند",
        },
      },
      {
        title: {
          ar: "إعدادات TypeScript الصارمة في Angular 19",
          en: "Strict TypeScript configuration in Angular 19",
        },
        paragraphs: {
          ar: [
            "يعتمد **Angular 19** على TypeScript كعمود فقري للتطوير؛ فمشاريع Angular CLI الجديدة تأتي افتراضيًا بتفعيل **`strict: true`** ومجموعة من خيارات المترجم الإضافية التي تحوّل الأخطاء الصامتة وقت التشغيل إلى أخطاء واضحة أثناء البناء. بدلاً من انتظار انهيار الصفحة في المتصفح بسبب خاصية `undefined`، يوقفك المترجم فورًا مع رقم السطر والسبب الدقيق.",
            "أهم الإعدادات الخاصة بـ Angular داخل `tsconfig.json` تحت قسم `angularCompilerOptions` هي: **`strictTemplates: true`** (يتحقق من أنواع التعبيرات وروابط المدخلات والأحداث داخل قوالب HTML بنفس صرامة ملفات `.ts`)، و**`strictInjectionParameters: true`** (يمنع حقن تبعيات مجهولة النوع)، و**`strictInputAccessModifiers: true`** (يحترم معدِّلات الوصول على المدخلات).",
          ],
          en: [
            "**Angular 19** treats TypeScript as a first-class foundation: new Angular CLI workspaces ship with **`strict: true`** and strict Angular compiler flags enabled by default. Instead of discovering `undefined` property crashes in a user's browser, the compiler rejects invalid code immediately during build time with exact line diagnostics.",
            "Under `angularCompilerOptions` in `tsconfig.json`, three flags matter most: **`strictTemplates: true`** (type-checks expressions, bindings, and events inside HTML templates as strictly as `.ts` files), **`strictInjectionParameters: true`** (prevents untyped dependency injection parameters), and **`strictInputAccessModifiers: true`** (enforces access modifiers when binding to component inputs).",
          ],
        },
        code: {
          language: "json",
          snippet: `{
  "compilerOptions": {
    "strict": true,
    "noImplicitOverride": true,
    "noPropertyAccessFromIndexSignature": true,
    "noImplicitReturns": true,
    "noFallthroughCasesInSwitch": true
  },
  "angularCompilerOptions": {
    "strictInjectionParameters": true,
    "strictInputAccessModifiers": true,
    "strictTemplates": true
  }
}`,
          expectedOutput: "$ ng build\n(ينجح البناء؛ وأي خطأ نوع في القالب يوقف البناء قبل التشغيل بفضل strictTemplates)",
          explanation: {
            ar: "تفعيل `noImplicitOverride` يجبرك على كتابة `override` عند إعادة تعريف دوال من صنف أب، بينما يفحص `strictTemplates` كل تعبير داخل القالب HTML.",
            en: "`noImplicitOverride` requires the `override` keyword when overriding superclass methods, while `strictTemplates` type-checks every expression inside your HTML templates.",
          },
        },
      },
      {
        title: {
          ar: "الفرق بين `interface` و`type` والاتحادات المميَّزة (Discriminated Unions)",
          en: "`interface` vs `type` and discriminated unions",
        },
        paragraphs: {
          ar: [
            "في Angular يُستعمل **`interface`** عادةً لوصف شكل الكائنات واستجابات API (مثل `User` أو `CourseSummary`) لأنه واضح وقابل للتمديد عبر `extends` ويدعم دمج التصريحات (**Declaration Merging**). أما **`type`** فيتفوّق عندما تحتاج إلى الاتحادات (**Unions**)، والتقاطعات (**Intersections**)، أو الأنواع المشتقّة مثل `Pick` و`Omit` و`Record`.",
            "من أقوى الأنماط في Angular عند التعامل مع البيانات غير المتزامنة نمط **الاتحاد المميَّز (Discriminated Union)**: بدلاً من وضع عدّة حقول منطقية متعارضة مثل `isLoading` و`hasError` و`data` قد تجتمع بشكل غير منطقي، تعرّف حقلًا مميِّزًا ثابتًا مثل `status`. عند فحص `state.status` في TypeScript أو داخل قالب `@switch` في Angular، يضيّق المترجم النوع تلقائيًا (**Type Narrowing**) ولا يسمح بالوصول إلى `data` إلا في حالة `success`.",
          ],
          en: [
            "In Angular codebases, **`interface`** is the idiomatic choice for object shapes and API DTOs (such as `User` or `CourseSummary`) because it extends cleanly via `extends` and supports declaration merging. **`type`** shines for unions, intersections, tuple types, and mapped/utility types such as `Pick`, `Omit`, and `Record`.",
            "For async UI state, prefer **discriminated unions** over loosely coupled booleans (`isLoading`, `hasError`, `data`) that allow impossible combinations. A literal discriminant field like `status` enables automatic **type narrowing** both in TypeScript and inside Angular template `@if`/`@switch` blocks, guaranteeing `data` is only accessible when `status === 'success'`.",
          ],
        },
        code: {
          language: "ts",
          snippet: `export interface Course {
  id: string;
  title: string;
  lessonsCount: number;
}

// الاتحاد المميَّز يلغي الحالات المستحيلة مثل تحميل وخطأ معًا
export type LoadState<T> =
  | { status: "idle" }
  | { status: "loading" }
  | { status: "success"; data: T }
  | { status: "error"; message: string };

export function describeState(state: LoadState<Course[]>): string {
  switch (state.status) {
    case "idle":
      return "Ready to load";
    case "loading":
      return "Loading courses...";
    case "success":
      return \`Loaded \${state.data.length} courses\`;
    case "error":
      return state.message;
    default: {
      // فحص الشمول: خطأ ترجمة إن أُضيفت حالة جديدة لاحقًا
      const exhaustive: never = state;
      return exhaustive;
    }
  }
}`,
          expectedOutput: "describeState({status:'idle'}) → \"Ready to load\"\ndescribeState({status:'loading'}) → \"Loading courses...\"\ndescribeState({status:'success',data:[...3 دورات]}) → \"Loaded 3 courses\"",
          explanation: {
            ar: "إسناد `state` إلى النوع `never` في فرع `default` يضمن أن المترجم سينبّهك فورًا إذا أضفت حالة جديدة إلى `LoadState` ونسيت معالجتها.",
            en: "Assigning `state` to `never` in the `default` branch makes the compiler fail immediately if a new variant is added to `LoadState` without handling it.",
          },
        },
        table: {
          title: {
            ar: "مقارنة `interface` و`type` في تطبيقات Angular",
            en: "Comparison of `interface` vs `type` in Angular apps",
          },
          headers: {
            ar: ["المعيار", "`interface`", "`type`"],
            en: ["Criterion", "`interface`", "`type`"],
          },
          rows: [
            {
              cellsAr: [
                "الاستخدام الشائع",
                "نماذج البيانات واستجابات API وعقود الأصناف (`implements`)",
                "الاتحادات، التقاطعات، القيم الحرفية، والأنواع المحوَّلة",
              ],
              cellsEn: [
                "Common use",
                "Data models, API DTOs, class contracts (`implements`)",
                "Unions, intersections, literals, mapped utility types",
              ],
            },
            {
              cellsAr: [
                "دمج التصريحات (Merging)",
                "مدعوم عند تعريف الاسم نفسه مرتين",
                "غير مدعوم (خطأ تكرار المعرّف)",
              ],
              cellsEn: [
                "Declaration merging",
                "Supported when declared twice with the same name",
                "Not supported (duplicate identifier error)",
              ],
            },
            {
              cellsAr: [
                "الاتحادات المميَّزة",
                "لا يمكن تمثيل اتحاد مباشر",
                "الخيار الوحيد والمثالي (`A | B`)",
              ],
              cellsEn: [
                "Discriminated unions",
                "Cannot express a direct union",
                "Ideal and only direct syntax (`A | B`)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الأنواع العامة (Generics) والمزخرفات (Decorators)",
          en: "Generics and decorators",
        },
        paragraphs: {
          ar: [
            "تسمح لك **الأنواع العامة (Generics)** بكتابة دوال أو خدمات أو أنواع مساعدة تعمل مع أي نوع بيانات دون التضحية بفحص الأنواع عبر `any`. في المثال السابق كان `LoadState<T>` نوعًا عامًا يصلح لتمثيل حالة تحميل `Course[]` أو `User` أو أي استجابة أخرى من الخادم مع الحفاظ على الإكمال التلقائي الدقيق.",
            "أما **المزخرفات (Decorators)** مثل `@Component` و`@Directive` و`@Injectable` فهي دوال تُرفق بيانات وصفية (**Metadata**) بالأصناف لإخبار مترجم Angular كيف يبني المكوّن أو كيف يسجّل الخدمة في نظام حقن التبعيات (Dependency Injection). تُزال معظم هذه المزخرفات أو تُحوَّل أثناء ترجمة AOT (Ahead-of-Time) في Angular إلى تعليمات JavaScript سريعة ومباشرة، لذا يجب أن تكون قيمها ثابتة وقابلة للتحليل وقت الترجمة.",
          ],
          en: [
            "**Generics** let you write reusable functions, services, and wrapper types that preserve exact type information instead of degrading to `any`. In Angular apps, `HttpClient.get<Course[]>('/api/courses')` and `LoadState<T>` both use generics so autocomplete and type narrowing stay intact across your entire data layer.",
            "**Decorators** like `@Component`, `@Directive`, and `@Injectable` attach declarative **metadata** to classes so the Angular compiler knows how to render a component or register a service with Dependency Injection. During Ahead-of-Time (AOT) compilation, Angular translates decorator metadata into optimized static instructions—so decorator arguments must be statically analyzable.",
          ],
        },
        code: {
          language: "ts",
          snippet: `// مساعد عام مقيد بكائنات ذات معرّف نصي
export function findById<T extends { id: string }>(
  items: readonly T[],
  targetId: string,
): T | undefined {
  return items.find((item) => item.id === targetId);
}

// مغلّف API عام يطابق عقد الخادم
export interface ApiResponse<TData> {
  data: TData;
  requestId: string;
}

const courses: Course[] = [{ id: "ng-1", title: "Angular Basics", lessonsCount: 3 }];
const found = findById(courses, "ng-1"); // النوع المستنتج: Course | undefined`,
          expectedOutput: "found → { id: \"ng-1\", title: \"Angular Basics\", lessonsCount: 3 }\nfindById(courses, \"missing\") → undefined",
          explanation: {
            ar: "القيد `T extends { id: string }` يضمن أن الدالة تقبل أي نوع يمتلك `id` نصيًا، مع الاحتفاظ بالنوع الكامل `Course` في القيمة المعادة.",
            en: "The constraint `T extends { id: string }` ensures the helper accepts any entity with a string `id` while preserving the full `Course` return type.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة حول `readonly` مع المصفوفات والكائنات",
            en: "Note on `readonly` arrays and parameters",
          },
          body: {
            ar: "استخدام `readonly T[]` في معاملات الدوال أو خصائص المكوّنات يمنع التعديل المباشر غير المقصود (مثل `.push()` أو `.sort()`) ويساعد Angular على العمل بأمان مع استراتيجية `ChangeDetectionStrategy.OnPush`.",
            en: "Typing parameters and component fields as `readonly T[]` prevents accidental in-place mutation (like `.push()` or `.sort()`), which pairs cleanly with `ChangeDetectionStrategy.OnPush`.",
          },
        },
      },
      {
        title: {
          ar: "معدِّلات الوصول (`private` / `protected` / `readonly`) ورؤيتها داخل القوالب",
          en: "Access modifiers (`private` / `protected` / `readonly`) and template visibility",
        },
        paragraphs: {
          ar: [
            "في Angular يُعامَل قالب HTML الخاص بالمكوّن كأنه **صنف فرعي (Subclass)** أو سياق مرتبط بالصنف البرمجي للمكوّن. لذلك: أي خاصية أو دالة موسومة بـ **`private`** أو بالحقل الأصلي في JavaScript **`#private`** لن تكون متاحة داخل قالب HTML وسيُظهر مترجم Angular خطأ عند تفعيل `strictTemplates`.",
            "أفضل ممارسة حديثة في Angular 19 هي استخدام **`protected`** للخصائص والدوال التي يحتاجها **القالب فقط** (لا يصحّ لمكوّن خارجي لمسها)، و**`private`** للتفاصيل الداخلية الصرفة التي لا تظهر في القالب، و**`public`** (الافتراضي) لواجهة المكوّن العامة، و**`readonly`** للخصائص المهيّأة مرة واحدة مثل التبعيات المحقونة عبر `inject()`.",
          ],
          en: [
            "Angular enforces TypeScript access modifiers inside component templates under `strictTemplates`. Any member marked **`private`**—or using a native JavaScript **`#private`** field—cannot be read or called from the component's HTML template.",
            "The recommended Angular 19 convention is: **`protected`** for state and handlers used **only by the template** (keeps the external class API clean), **`private`** for internal helpers never referenced in HTML, **`public`** (default) for members meant to be accessed externally, and **`readonly`** for references initialized once (such as `inject()` dependencies).",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, inject } from "@angular/core";
import { Title } from "@angular/platform-browser";

@Component({
  selector: "app-course-banner",
  template: \`
    <section>
      <h1>{{ heading }}</h1>
      <button type="button" (click)="markSeen()">Dismiss</button>
    </section>
  \`,
})
export class CourseBannerComponent {
  // خاص للقراءة فقط: تبعية تُستخدم داخل منطق TypeScript فقط
  private readonly titleService = inject(Title);
  private dismissed = false;

  // محمي للقراءة فقط: متاح في القالب ومخفي عن مستدعين خارجيين
  protected readonly heading = "Angular 19 Track";

  protected markSeen(): void {
    this.dismissed = true;
    this.titleService.setTitle(this.dismissed ? "Seen" : this.heading);
  }
}`,
          expectedOutput: "[يظهر] Angular 19 Track [Dismiss]\nالنقر ← يصبح عنوان تبويب المتصفح: Seen",
          explanation: {
            ar: "تظهر `heading` و`markSeen()` في القالب لأنهما `protected`، بينما تبقى `titleService` و`dismissed` محميتَين كـ `private` لأن القالب لا يحتاج إليهما.",
            en: "`heading` and `markSeen()` are `protected` so the template can bind to them without exposing them publicly, while `titleService` and `dismissed` remain `private`.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "ملاحظة حول `private` مقابل `#private` في وقت التشغيل",
            en: "`private` vs `#private` at runtime",
          },
          body: {
            ar: "كلمة `private` في TypeScript تختفي بعد الترجمة إلى JavaScript (حماية وقت الترجمة فقط)، أما `#field` فهي خاصية حقيقية على مستوى محرّك JavaScript تمنع الوصول إليها حتى في وقت التشغيل. كلاهما غير متاح داخل قالب Angular.",
            en: "TypeScript's `private` is erased after compilation (compile-time only), whereas JavaScript's `#field` enforces hard runtime privacy. Neither is accessible from an Angular HTML template.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إسكات أخطاء القالب باستخدام `any` أو `$any()`",
          en: "Silencing template type errors with `any` or `$any()`",
        },
        body: {
          ar: "استخدام `$any(item)` داخل القالب أو تعريف البيانات كـ `any` يعطّل كل فائدة `strictTemplates` ويعيد أخطاء `Cannot read properties of undefined` إلى المتصفح. استخدم الاتحادات المميَّزة والتضييق عبر `@if` بدلًا من تجاوز المترجم.",
          en: "Wrapping expressions in `$any()` or typing API responses as `any` bypasses `strictTemplates` and lets `Cannot read properties of undefined` reach users. Fix the model type and narrow cleanly with `@if` instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وسم خاصية مستخدَمة في القالب بـ `private`",
          en: "Marking template-bound members as `private`",
        },
        body: {
          ar: "مع الإعدادات الصارمة في Angular، يؤدي الوصول إلى حقل `private` داخل ملف `.html` إلى فشل البناء (`Property 'x' is private`). غيّرها إلى `protected` إذا كانت مخصّصة للقالب فقط.",
          en: "Under Angular's strict compiler checks, referencing a `private` field in `.html` fails compilation (`Property 'x' is private`). Change it to `protected` if only the template uses it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل حالة تحميل غير آمنة إلى Discriminated Union",
          en: "Exercise 1: Refactor unsafe boolean flags into a discriminated union",
        },
        prompt: {
          ar: "لديك الواجهة التالية `{ loading: boolean; error?: string; user?: { name: string } }`. أعد كتابتها باستخدام اتحاد مميَّز (`LoadState<T>`) مع دالة `renderLabel(state)` تستفيد من التضييق وفحص `never`.",
          en: "Refactor `{ loading: boolean; error?: string; user?: { name: string } }` into a discriminated union `LoadState<T>` and write a `renderLabel(state)` function using narrowing and a `never` exhaustiveness check.",
        },
        hint: {
          ar: "عرّف خاصية `status` بقيم حرفية ثابتة مثل `'loading' | 'error' | 'ready'` واجعل الحقول الإضافية موجودة فقط في الفرع الذي يحتاجها.",
          en: "Use a literal `status` tag (`'loading' | 'error' | 'ready'`) and attach extra fields only on the branch where they exist.",
        },
        solution: {
          language: "ts",
          code: `type User = { name: string };

type UserLoadState =
  | { status: "loading" }
  | { status: "error"; message: string }
  | { status: "ready"; user: User };

export function renderLabel(state: UserLoadState): string {
  switch (state.status) {
    case "loading":
      return "Loading profile...";
    case "error":
      return \`Error: \${state.message}\`;
    case "ready":
      return state.user.name;
    default: {
      const unreachable: never = state;
      return unreachable;
    }
  }
}`,
          explanation: {
            ar: "الآن يستحيل تمثيل حالة تحتوي على `error` و`user` معًا أو `loading: true` مع رسالة خطأ قديمة.",
            en: "It is now unrepresentable to hold both `error` and `user` or `loading` with a stale error message.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح رؤية أعضاء المكوّن تحت `strictTemplates`",
          en: "Exercise 2: Fix component member visibility under `strictTemplates`",
        },
        prompt: {
          ar: 'في مكوّن يعرض `{{ count }}` وزرًا يستدعي `(click)="increment()"`، تم تعريفهما بـ `private` ومعهما اعتمادية `logger` لا تُستخدم في القالب. عدّل معدِّلات الوصول وفق أفضل ممارسات Angular 19.',
          en: 'A component template reads `{{ count }}` and calls `(click)="increment()"`, both currently marked `private`, alongside a `logger` helper never used in HTML. Fix the modifiers following Angular 19 best practices.',
        },
        hint: {
          ar: "استخدم `protected` لما يُربط بالقالب فقط، وأبقِ `logger` كـ `private readonly`.",
          en: "Use `protected` for template-only bindings and keep `logger` as `private readonly`.",
        },
        solution: {
          language: "ts",
          code: `export class CounterPanel {
  private readonly logger = { log: (msg: string) => void msg };

  protected count = 0;

  protected increment(): void {
    this.count += 1;
    this.logger.log(\`Count is \${this.count}\`);
  }
}`,
          explanation: {
            ar: "`protected` يمنح القالب حق الوصول مع إخفاء التفاصيل عن المستهلكين الخارجيين، و`private readonly` يحمي `logger`.",
            en: "`protected` grants template access while keeping the public API clean, and `private readonly` protects `logger`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فعّل `strict: true` و`strictTemplates: true` دائمًا لكشف أخطاء الأنواع داخل `.ts` و`.html` معًا قبل التشغيل.",
      "الاتحادات المميَّزة (Discriminated Unions) مع فحص `never` تلغي الحالات المستحيلة في الواجهة.",
      "استخدم `protected` للأعضاء المرتبطين بالقالب فقط، و`private readonly` للتبعيات الداخلية المحقونة.",
      "المزخرفات مثل `@Component` تحمل بيانات وصفية ثابتة يحلّلها مترجم Angular أثناء بناء AOT.",
    ],
    takeawaysEn: [
      "Keep `strict: true` and `strictTemplates: true` enabled to catch type bugs in both `.ts` and `.html` before runtime.",
      "Discriminated unions paired with `never` exhaustiveness checks make impossible UI states unrepresentable.",
      "Use `protected` for template-only members and `private readonly` for internal injected dependencies.",
      "Decorators like `@Component` provide statically analyzable metadata for Angular's AOT compiler.",
    ],
    glossary: [
      {
        term: "strictTemplates",
        definition: {
          ar: "خيار في مترجم Angular يفعّل فحص الأنواع الصارم على جميع التعبيرات والروابط داخل قوالب HTML.",
          en: "An Angular compiler flag that enables full TypeScript type checking across expressions and bindings inside HTML templates.",
        },
      },
      {
        term: "Discriminated Union",
        definition: {
          ar: "نوع اتحاد يشترك كل فرع فيه بخاصية حرفية مميِّزة (مثل `status`) تتيح لـ TypeScript تضييق النوع بدقة.",
          en: "A union type where every member shares a literal tag property (like `status`) enabling exact type narrowing.",
        },
      },
      {
        term: "AOT (Ahead-of-Time)",
        definition: {
          ar: "ترجمة قوالب Angular ومزخرفاتها إلى شيفرة JavaScript محسَّنة أثناء البناء قبل وصول التطبيق إلى المتصفح.",
          en: "Compiling Angular templates and decorator metadata into optimized JavaScript at build time before reaching the browser.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component } from "@angular/core";

type StatusState =
  | { kind: "idle" }
  | { kind: "loading" }
  | { kind: "ready"; courses: readonly string[] }
  | { kind: "error"; message: string };

@Component({
  selector: "app-ts-essentials-demo",
  template: \`
    <section>
      @switch (state.kind) {
        @case ("idle") { <p>Click load to begin.</p> }
        @case ("loading") { <p>Loading...</p> }
        @case ("ready") {
          <ul>
            @for (course of state.courses; track course) {
              <li>{{ course }}</li>
            }
          </ul>
        }
        @case ("error") { <p role="alert">{{ state.message }}</p> }
      }
      <button type="button" (click)="loadCourses()">Load Courses</button>
    </section>
  \`,
})
export class TsEssentialsDemoComponent {
  protected state: StatusState = { kind: "idle" };

  protected loadCourses(): void {
    this.state = {
      kind: "ready",
      courses: ["TypeScript Essentials", "Standalone Components", "Control Flow"],
    };
  }
}`,
    quiz: [
      {
        questionAr:
          "أي خيار في `angularCompilerOptions` يفرض فحص الأنواع الصارم داخل قوالب HTML الخاصة بالمكوّنات؟",
        questionEn:
          "Which option under `angularCompilerOptions` enables strict type checking inside component HTML templates?",
        optionsAr: [
          "noImplicitOverride",
          "noFallthroughCasesInSwitch",
          "strictTemplates",
          "experimentalDecorators",
        ],
        optionsEn: [
          "noImplicitOverride",
          "noFallthroughCasesInSwitch",
          "strictTemplates",
          "experimentalDecorators",
        ],
        answer: 2,
        explanationAr:
          "الخيار `strictTemplates: true` يجعل مترجم Angular يفحص جميع التعبيرات والروابط داخل `.html` بصرامة.",
        explanationEn:
          "`strictTemplates: true` instructs the Angular compiler to strictly type-check expressions and bindings in `.html` templates.",
      },
      {
        questionAr:
          "ما أفضل معدِّل وصول لخاصية `title` تُستخدم داخل قالب المكوّن ولا ينبغي لمكوّنات خارجية الوصول إليها؟",
        questionEn:
          "Which access modifier is best for a `title` field used inside the component's template but not meant for external callers?",
        optionsAr: ["protected", "private", "#title", "declare"],
        optionsEn: ["protected", "private", "#title", "declare"],
        answer: 0,
        explanationAr:
          "`protected` يسمح لقالب المكوّن بقراءة الخاصية تحت `strictTemplates` ويمنع استهلاكها من خارج الصنف.",
        explanationEn:
          "`protected` keeps the member accessible to the template under `strictTemplates` while hiding it from external TypeScript consumers.",
      },
      {
        questionAr:
          "ما الفائدة الأساسية من إسناد فرع `default` في `switch` على اتحاد مميَّز إلى متغيّر من النوع `never`؟",
        questionEn:
          "What is the primary benefit of assigning the `default` branch of a `switch` over a discriminated union to `never`?",
        optionsAr: [
          "تسريع تنفيذ جملة `switch` داخل المتصفح",
          "تحويل الكائن إلى JSON تلقائيًا",
          "السماح بقيمة `any` في جميع الفروع",
          "ضمان خطأ وقت الترجمة إذا أُضيف عضو جديد إلى الاتحاد دون معالجته",
        ],
        optionsEn: [
          "Making the `switch` statement execute faster in the browser",
          "Automatically serializing the object to JSON",
          "Allowing `any` values across all cases",
          "Triggering a compile-time error if a new union variant is added without handling it",
        ],
        answer: 3,
        explanationAr:
          "بما أن النوع `never` لا يقبل أي قيمة، فإن بقاء أي حالة غير معالَجة سيؤدي إلى خطأ ترجمة فوري (Exhaustiveness Check).",
        explanationEn:
          "Because nothing is assignable to `never`, any unhandled union member causes an immediate compile-time exhaustiveness error.",
      },
      {
        questionAr:
          "أي عبارة صحيحة بشأن الفرق بين `interface` و`type` في TypeScript؟",
        questionEn:
          "Which statement accurately describes a difference between `interface` and `type` in TypeScript?",
        optionsAr: [
          "`interface` يدعم الاتحادات المباشرة مثل `A | B` فقط",
          "`interface` يدعم دمج التصريحات (Declaration Merging) بينما `type` مثالي للاتحادات المميَّزة",
          "`type` لا يمكن استخدامه داخل Angular CLI",
          "`interface` يعمل فقط في وقت التشغيل بعد الترجمة",
        ],
        optionsEn: [
          "`interface` exclusively supports direct union syntax like `A | B`",
          "`interface` supports declaration merging while `type` excels at discriminated unions",
          "`type` cannot be used inside Angular CLI projects",
          "`interface` survives at runtime after compilation",
        ],
        answer: 1,
        explanationAr:
          "كلاهما يُزال وقت التشغيل؛ `interface` يدعم دمج التصريحات، بينما يُستخدم `type` للاتحادات والتقاطعات والأنواع المشتقة.",
        explanationEn:
          "Both are erased at runtime; `interface` supports declaration merging, whereas `type` handles unions, intersections, and mapped types.",
      },
    ],
  },
  {
    slug: "angular-component",
    titleAr:
      "مكوّنات Angular 19 المستقلة (Standalone): البيانات الوصفية، دورة الحياة، وتغليف الأنماط",
    titleEn:
      "Angular 19 Standalone Components: `@Component` metadata, lifecycle, and view encapsulation",
    summaryAr:
      "كيف أصبحت المكوّنات المستقلة (Standalone Components) هي الافتراضي في Angular 19 دون الحاجة لكتابة `standalone: true`، وتشريح مزخرف `@Component` (`selector`, `template`, `styles`, `imports`, `changeDetection`)، ودورة حياة المكوّن الحديثة (`ngOnInit`, `ngOnDestroy`, `afterNextRender`, `DestroyRef`)، واستراتيجيات تغليف الأنماط (`Emulated`, `ShadowDom`, `None`).",
    summaryEn:
      "How standalone components became the default in Angular 19 without needing explicit `standalone: true`, anatomy of `@Component` metadata (`selector`, `template`, `styles`, `imports`, `changeDetection`), modern lifecycle hooks and utilities (`ngOnInit`, `ngOnDestroy`, `afterNextRender`, `DestroyRef`), and view encapsulation strategies (`Emulated`, `ShadowDom`, `None`).",
    duration: "70 دقيقة",
    source: "https://angular.dev/guide/components",
    prerequisitesAr: [
      "الدرس السابق: أساسيات TypeScript الصارمة والمزخرفات في Angular.",
      "فهم أساسي لعناصر HTML وأنماط CSS المحدَّدة النطاق.",
    ],
    prerequisitesEn: [
      "Previous lesson: strict TypeScript essentials and decorators in Angular.",
      "Basic familiarity with HTML elements and scoped CSS styling.",
    ],
    objectivesAr: [
      "إنشاء مكوّن مستقل في Angular 19 وتحديد بيانات `@Component` الوصفية الأساسية بوضوح.",
      "تفسير كيف تعمل خاصية `imports` المباشرة واستراتيجية `ChangeDetectionStrategy.OnPush`.",
      "اختيار أداة دورة الحياة المناسبة بين `ngOnInit` و`ngOnDestroy` و`afterNextRender` و`DestroyRef`.",
      "مقارنة أوضاع تغليف الأنماط الثلاثة (`Emulated` و`ShadowDom` و`None`) وتأثير كل منها على DOM وCSS.",
    ],
    objectivesEn: [
      "Author an Angular 19 standalone component with clear `@Component` metadata.",
      "Explain direct `imports` arrays and `ChangeDetectionStrategy.OnPush`.",
      "Choose the right lifecycle mechanism among `ngOnInit`, `ngOnDestroy`, `afterNextRender`, and `DestroyRef`.",
      "Compare the three view encapsulation modes (`Emulated`, `ShadowDom`, `None`) and their CSS/DOM trade-offs.",
    ],
    explanationAr: [
      "المكون المستقل هو الافتراضي في Angular 19: لا `standalone: true` صريحة ولا وحدات NgModule للبدء. تشريح `@Component` من المحدد والقالب والأنماط والاستيرادات واستراتيجية كشف التغير، ودورة حياة حديثة بـ`afterNextRender` و`DestroyRef` بدل خطافات قديمة متفرقة.",
      "تغليف الأنماط يعزل CSS المكون عن بقية التطبيق، ومعدّلات الوصول تحدد ما يراه القالب وما يبقى داخليًا. ابنِ مكوّنًا صغيرًا واحدًا واعرضه في مشروعك قبل الانتقال؛ فالمكون وحدة البناء التي سيتكرر كل شيء بعدها.",
    ],
    explanationEn: [
      "The standalone component is Angular 19's default: no explicit `standalone: true` and no NgModules to start. Anatomy of `@Component` — selector, template, styles, imports, change-detection strategy — and a modern lifecycle with `afterNextRender` and `DestroyRef` instead of scattered legacy hooks.",
      "Style encapsulation isolates component CSS from the rest of the app, and access modifiers decide what the template sees versus what stays internal. Build one small component and display it in your project before moving on; the component is the building block everything after repeats.",
    ],
    sections: [
      {
        title: {
          ar: "المكوّنات المستقلة (Standalone Components) افتراضيًا في Angular 19",
          en: "Standalone Components as the default in Angular 19",
        },
        paragraphs: {
          ar: [
            "ابتداءً من **Angular 19**، أصبحت جميع المكوّنات والتوجيهات (Directives) والمرشّحات (Pipes) **مستقلة (Standalone) افتراضيًا**. لم تعد بحاجة إلى كتابة `standalone: true` داخل `@Component` ولا إلى تسجيل المكوّنات في `NgModule`؛ بل يصرّح كل مكوّن مباشرةً عن تبعيات قالبه في مصفوفة **`imports`**. (إذا اضطررت يومًا لاستخدام مكوّن قديم داخل `NgModule`، فعندها فقط تكتب `standalone: false`).",
            "هذا النموذج الذهني أبسط وأقرب إلى الوحدات الحديثة في JavaScript: عندما تنظر إلى أعلى ملف المكوّن، ترى فورًا كل مكوّن أو توجيه أو Pipe يستخدمه القالب داخل `imports`، كما يصبح تقسيم الشيفرة (Lazy Loading) على مستوى المكوّن أو المسار أسهل بكثير.",
          ],
          en: [
            "Starting in **Angular 19**, every component, directive, and pipe is **standalone by default**. You no longer need to write `standalone: true` inside `@Component` or declare components inside an `NgModule`. Instead, each component lists the directives, pipes, and child components its template uses directly in its **`imports`** array. (Only legacy `NgModule`-declared components opt out with `standalone: false`.)",
            "This model mirrors standard ES modules: reading a single component file tells you every template dependency at a glance, makes tree-shaking sharper, and simplifies route-level lazy loading without boilerplate module files.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { ChangeDetectionStrategy, Component } from "@angular/core";
import { UpperCasePipe } from "@angular/common";

@Component({
  // البادئة تمنع التصادم مع عناصر HTML الأصلية أو الخارجية
  selector: "app-welcome-card",
  // مستقل افتراضيًا في Angular 19 — لا حاجة إلى standalone: true
  imports: [UpperCasePipe],
  template: \`
    <article class="card">
      <h2>{{ badge | uppercase }}</h2>
      <p>Welcome to Angular 19 standalone architecture.</p>
    </article>
  \`,
  styles: \`
    .card {
      border: 1px solid #d1d5db;
      border-radius: 12px;
      padding: 1rem;
    }
  \`,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class WelcomeCardComponent {
  protected readonly badge = "sanad academy";
}`,
          expectedOutput: "[يظهر] SANAD ACADEMY\nWelcome to Angular 19 standalone architecture.\n(داخل بطاقة بحد رمادي وزوايا 12px)",
          explanation: {
            ar: "تُدرَج `UpperCasePipe` مباشرة في `imports` لاستخدامها في القالب، وتُضبط `changeDetection` على `OnPush` لتقليل عمليات الفحص غير الضرورية.",
            en: "`UpperCasePipe` is listed directly in `imports` for use in the template, and `OnPush` change detection reduces unnecessary re-checks.",
          },
        },
      },
      {
        title: {
          ar: "خصائص مزخرف `@Component` الأساسية",
          en: "Core `@Component` metadata fields",
        },
        paragraphs: {
          ar: [
            "يحدّد مزخرف `@Component` أربعة أعمدة رئيسية لكل مكوّن: **`selector`** (اسم الوسم المخصّص مثل `app-welcome-card` ويجب أن يحتوي عادةً على بادئة لتفادي التعارض مع وسوم HTML القياسية)، و**`template`** أو `templateUrl` (بنية العرض)، و**`styles`** أو `styleUrl` (الأنماط المرتبطة بالمكوّن؛ في Angular 19 يمكنك تمرير سلسلة نصية مفردة مباشرة أو مصفوفة سلاسل)، و**`imports`** (التبعيات المستخدمة داخل القالب).",
            "خاصية **`changeDetection`** تتحكم في توقيت إعادة فحص Angular لتحديثات القالب. الوضع **`ChangeDetectionStrategy.OnPush`** هو الخيار الموصى به للتطبيقات الحديثة: يفحص المكوّن عندما تتغيّر مدخلاته (`Input` / `input()`), أو يقع حدث داخل قالبه، أو يتغيّر Signal مقروء في القالب، أو تصدر `async` pipe قيمة جديدة.",
          ],
          en: [
            "`@Component` configures four core aspects: **`selector`** (a custom tag name like `app-welcome-card`, prefixed to avoid colliding with standard HTML elements), **`template`** / `templateUrl` (the view markup), **`styles`** / `styleUrl` (component-scoped CSS, accepting either a single string or an array), and **`imports`** (dependencies referenced in the template).",
            "**`changeDetection`** controls when Angular checks a component for view updates. **`ChangeDetectionStrategy.OnPush`** is recommended for modern apps: Angular checks the view when an input changes, a DOM event fires inside the component, a Signal read by the template updates, or an `async` pipe emits.",
          ],
        },
      },
      {
        title: {
          ar: "دورة حياة المكوّن الحديثة: `ngOnInit`، `ngOnDestroy`، `afterNextRender`، و`DestroyRef`",
          en: "Modern lifecycle: `ngOnInit`, `ngOnDestroy`, `afterNextRender`, and `DestroyRef`",
        },
        paragraphs: {
          ar: [
            "يمرّ كل مكوّن Angular بمراحل محدّدة من الإنشاء إلى الإزالة. يعمل **`constructor`** أولًا لتهيئة الكائن وحقن التبعيات (خفيف وسريع دون آثار جانبية على DOM). يعمل **`ngOnInit`** بعد أن يهيّئ Angular مدخلات المكوّن لأول مرة، مما يجعله المكان المناسب لإعداد الحالة الأولية.",
            "في Angular 19 مع دعم العرض من جانب الخادم (SSR)، يُعدّ **`afterNextRender`** الأداة الرسمية الآمنة للوصول إلى واجهات المتصفح فقط (مثل `window` أو قياس `getBoundingClientRect()` أو تهيئة مكتبة رسم على `<canvas>`)؛ لأنه لا يعمل إلا في المتصفح بعد انتهاء أول عملية رسم. أما التنظيف (مثل إلغاء المؤقّتات أو `ResizeObserver`) فيمكن تنفيذه في **`ngOnDestroy`** أو بأسلوب وظيفي أحدث عبر **`inject(DestroyRef).onDestroy(...)`** الذي يمكن تجميعه بجانب المنطق الذي أنشأ المورد نفسه.",
          ],
          en: [
            "Every Angular component moves through a predictable lifecycle from creation to teardown. The **`constructor`** runs first to instantiate the class and perform DI (keep it free of DOM work). **`ngOnInit`** runs once after Angular initializes component inputs, making it suitable for initial setup logic.",
            "With Server-Side Rendering (SSR) in Angular 19, **`afterNextRender`** is the safe, official hook for browser-only DOM APIs (such as `window`, `getBoundingClientRect()`, or initializing a `<canvas>` library) because it executes solely in the browser after rendering completes. For cleanup (timers, listeners, observers), use either **`ngOnDestroy`** or the functional **`inject(DestroyRef).onDestroy(...)`** co-located right next to setup code.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import {
  Component,
  DestroyRef,
  ElementRef,
  OnInit,
  afterNextRender,
  inject,
  viewChild,
} from "@angular/core";

@Component({
  selector: "app-live-clock",
  template: \`<time #clockEl>{{ elapsedSeconds }}s</time>\`,
})
export class LiveClockComponent implements OnInit {
  private readonly destroyRef = inject(DestroyRef);
  private readonly clockEl = viewChild<ElementRef<HTMLElement>>("clockEl");

  protected elapsedSeconds = 0;

  constructor() {
    // آمن للتصيير الخادمي: يعمل في المتصفح فقط بعد عرض الواجهة
    afterNextRender(() => {
      const width = this.clockEl()?.nativeElement.getBoundingClientRect().width;
      void width;
    });
  }

  ngOnInit(): void {
    const timerId = setInterval(() => {
      this.elapsedSeconds += 1;
    }, 1000);

    // التنظيف المجاور يستبدل دوال ngOnDestroy النمطية
    this.destroyRef.onDestroy(() => clearInterval(timerId));
  }
}`,
          expectedOutput: "[يظهر] 0s ← 1s ← 2s ... كل ثانية\nإزالة المكوّن ← يتوقف العدّاد فورًا",
          explanation: {
            ar: "`afterNextRender` يحمي التطبيق من أخطاء SSR عند لمس DOM، بينما يُنظّف `DestroyRef.onDestroy()` المؤقّت تلقائيًا فور إزالة المكوّن.",
            en: "`afterNextRender` prevents SSR crashes when reading DOM measurements, and `DestroyRef.onDestroy()` clears the interval cleanly when the component is destroyed.",
          },
        },
        table: {
          title: {
            ar: "متى تستخدم كل أداة من أدوات دورة الحياة في Angular 19؟",
            en: "When to use each Angular 19 lifecycle mechanism",
          },
          headers: {
            ar: ["الأداة", "تعمل على الخادم (SSR)؟", "الاستخدام المثالي"],
            en: ["Mechanism", "Runs on SSR?", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "`constructor`",
                "نعم",
                "حقن التبعيات (`inject`) وتسجيل `afterNextRender` أو تهيئة بسيطة",
              ],
              cellsEn: [
                "`constructor`",
                "Yes",
                "DI setup (`inject`), registering `afterNextRender`, lightweight init",
              ],
            },
            {
              cellsAr: [
                "`ngOnInit`",
                "نعم",
                "التهيئة التي تعتمد على قيم المدخلات الأولى",
              ],
              cellsEn: [
                "`ngOnInit`",
                "Yes",
                "Setup logic that depends on initial input values",
              ],
            },
            {
              cellsAr: [
                "`afterNextRender`",
                "لا (المتصفح فقط)",
                "قياس عناصر DOM أو تشغيل مكتبات متصفح خارجية مرة واحدة",
              ],
              cellsEn: [
                "`afterNextRender`",
                "No (browser only)",
                "One-time DOM measurement or initializing browser-only libraries",
              ],
            },
            {
              cellsAr: [
                "`DestroyRef.onDestroy` / `ngOnDestroy`",
                "نعم",
                "إلغاء المؤقّتات والاشتراكات والمراقبين لمنع تسريب الذاكرة",
              ],
              cellsEn: [
                "`DestroyRef.onDestroy` / `ngOnDestroy`",
                "Yes",
                "Clearing timers, subscriptions, and observers to prevent leaks",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تغليف الأنماط (View Encapsulation): `Emulated` و`ShadowDom` و`None`",
          en: "View encapsulation: `Emulated`, `ShadowDom`, and `None`",
        },
        paragraphs: {
          ar: [
            "يمنع Angular تسرّب أنماط CSS من مكوّن إلى آخر عبر خاصية `encapsulation` في `@Component`. الوضع الافتراضي هو **`ViewEncapsulation.Emulated`**: يعيد Angular كتابة محدِّدات CSS الخاصة بالمكوّن أثناء البناء مضيفًا سمة فريدة مثل `_ngcontent-ng-c1234` بحيث لا تنطبق قواعد `.card` إلا على عناصر ذلك المكوّن وحده.",
            "أما **`ViewEncapsulation.ShadowDom`** فيستخدم تقنية **Shadow DOM** الأصلية في المتصفح لعزل الأنماط والبنية عزلاً حقيقيًا. بينما **`ViewEncapsulation.None`** يُلغي العزل تمامًا ويحقن أنماط المكوّن بشكل عام (Global) في المستند، فلا يُستخدم إلا بحذر شديد لأن أي قاعدة فيه قد تكسر مكوّنات أخرى.",
          ],
          en: [
            "Angular prevents component CSS from accidentally leaking across the app through `encapsulation` in `@Component`. The default is **`ViewEncapsulation.Emulated`**: Angular scopes selectors at build time by attaching generated attributes like `_ngcontent-ng-c1234`, restricting `.card` rules strictly to that component's template.",
            "**`ViewEncapsulation.ShadowDom`** attaches a native browser Shadow Root for true style and DOM encapsulation. **`ViewEncapsulation.None`** disables scoping altogether and injects the component's styles globally into the document head—use it sparingly because selectors can collide with unrelated components.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة أوضاع `ViewEncapsulation` في Angular",
            en: "Comparison of Angular `ViewEncapsulation` modes",
          },
          headers: {
            ar: ["الوضع", "آلية العزل", "تسرّب الأنماط للخارج؟"],
            en: ["Mode", "Scoping mechanism", "Leaks styles globally?"],
          },
          rows: [
            {
              cellsAr: [
                "`Emulated` (افتراضي)",
                "سمات مُولَّدة تلقائيًا مثل `_ngcontent-*`",
                "لا — معزول عن باقي المكوّنات",
              ],
              cellsEn: [
                "`Emulated` (default)",
                "Generated host/content attributes (`_ngcontent-*`)",
                "No — scoped to this component",
              ],
            },
            {
              cellsAr: [
                "`ShadowDom`",
                "جذر Shadow DOM أصلي في المتصفح",
                "لا — عزل كامل للأسلوب والبنية",
              ],
              cellsEn: [
                "`ShadowDom`",
                "Native browser Shadow Root",
                "No — hard native style and DOM boundary",
              ],
            },
            {
              cellsAr: [
                "`None`",
                "بدون عزل (CSS عام)",
                "نعم — يؤثّر على التطبيق بأكمله",
              ],
              cellsEn: [
                "`None`",
                "No scoping (global stylesheet)",
                "Yes — affects the entire document",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "تنبيه: أين يُستدعى `afterNextRender`؟",
            en: "Where to call `afterNextRender`",
          },
          body: {
            ar: "مثل `inject()`، يجب استدعاء `afterNextRender()` داخل **سياق حقن (Injection Context)** مثل `constructor`، أو تمرير `{ injector }` صراحةً إذا استُدعي داخل دالة أخرى مثل `ngOnInit`.",
            en: "Like `inject()`, `afterNextRender()` must be called inside an **injection context** (such as the `constructor`), or passed an explicit `{ injector }` option if called later.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الوصول إلى `window` أو `document` داخل `constructor` أو `ngOnInit`",
          en: "Touching `window` or `document` inside `constructor` or `ngOnInit`",
        },
        body: {
          ar: "ينهار التطبيق فورًا عند تشغيل SSR أو Pre-rendering إذا حاولت قراءة `window.innerWidth` داخل `ngOnInit`. انقل أي وصول إلى واجهات المتصفح إلى `afterNextRender()`.",
          en: "Reading `window.innerWidth` in `ngOnInit` crashes during SSR or prerendering. Move browser-only DOM logic into `afterNextRender()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `ViewEncapsulation.None` لحل مشكلة تنسيق صغيرة",
          en: "Switching to `ViewEncapsulation.None` for a quick style fix",
        },
        body: {
          ar: "كتابة قاعدة مثل `button { color: red; }` داخل مكوّن بوضع `None` ستلوّن أزرار التطبيق بأكمله. احتفظ بالوضع `Emulated` الافتراضي واستفد من متغيرات CSS المخصّصة لتنسيق المكونات الفرعية.",
          en: "A broad selector like `button { color: red; }` under `ViewEncapsulation.None` overrides buttons globally. Keep `Emulated` and share design tokens via CSS custom properties.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل مكوّن قديم إلى Angular 19 آمن للـ SSR والتنظيف",
          en: "Exercise 1: Make a component SSR-safe with clean teardown",
        },
        prompt: {
          ar: "يقرأ مكوّن `window.innerWidth` داخل `ngOnInit` ويبدأ `setInterval` دون تنظيفه. أعد كتابته باستخدام `afterNextRender` و`DestroyRef` مع `ChangeDetectionStrategy.OnPush`.",
          en: "A component reads `window.innerWidth` inside `ngOnInit` and starts a `setInterval` without clearing it. Refactor it with `afterNextRender`, `DestroyRef`, and `ChangeDetectionStrategy.OnPush`.",
        },
        hint: {
          ar: "سجّل `afterNextRender` داخل `constructor`، واستخدم `inject(DestroyRef).onDestroy(() => clearInterval(id))`.",
          en: "Register `afterNextRender` inside `constructor`, and call `inject(DestroyRef).onDestroy(() => clearInterval(id))`.",
        },
        solution: {
          language: "ts",
          code: `import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  afterNextRender,
  inject,
  signal,
} from "@angular/core";

@Component({
  selector: "app-viewport-tracker",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<p>Width: {{ width() }}px | Ticks: {{ ticks() }}</p>\`,
})
export class ViewportTrackerComponent {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly width = signal(0);
  protected readonly ticks = signal(0);

  constructor() {
    afterNextRender(() => {
      this.width.set(window.innerWidth);
    });

    const id = setInterval(() => {
      this.ticks.update((n) => n + 1);
    }, 1000);

    this.destroyRef.onDestroy(() => clearInterval(id));
  }
}`,
          explanation: {
            ar: "بات المكوّن آمنًا على الخادم ولا يسرّب مؤقّتًا بعد إزالته من الشاشة، ويستخدم `OnPush` مع Signals لتحديث دقيق.",
            en: "The component is now SSR-safe, leak-free on unmount, and uses `OnPush` with signals for targeted view updates.",
          },
        },
      },
    ],
    takeawaysAr: [
      "في Angular 19 تكون جميع المكوّنات مستقلة (Standalone) افتراضيًا دون كتابة `standalone: true`.",
      "أدرج التوجيهات والمرشّحات والمكوّنات الفرعية المستخدمة في القالب مباشرةً داخل مصفوفة `imports`.",
      "استخدم `afterNextRender` للعمليات الخاصة بالمتصفح (SSR-safe) و`DestroyRef.onDestroy` للتنظيف.",
      "الوضع الافتراضي لتغليف الأنماط هو `Emulated` لحماية بقية التطبيق من تسرّب قواعد CSS.",
    ],
    takeawaysEn: [
      "All components in Angular 19 are standalone by default—omit `standalone: true`.",
      "Declare template directives, pipes, and child components directly in the component's `imports` array.",
      "Use `afterNextRender` for SSR-safe browser DOM logic and `DestroyRef.onDestroy` for cleanup.",
      "`ViewEncapsulation.Emulated` is the safe default that keeps component CSS scoped.",
    ],
    glossary: [
      {
        term: "Standalone Component",
        definition: {
          ar: "مكوّن Angular يدير تبعياته مباشرة عبر خاصية `imports` دون الحاجة إلى تسجيله في `NgModule`.",
          en: "An Angular component that declares its own template dependencies in `imports` without requiring an `NgModule`.",
        },
      },
      {
        term: "afterNextRender",
        definition: {
          ar: "دالة دورة حياة في Angular تعمل في المتصفح فقط بعد اكتمال التصيير، مناسبة لعمليات DOM الآمنة مع SSR.",
          en: "A browser-only lifecycle API executed after rendering finishes, ideal for SSR-safe DOM access.",
        },
      },
      {
        term: "DestroyRef",
        definition: {
          ar: "مرجع قابل للحقن يسمح بتسجيل دوال تنظيف (`onDestroy`) بجانب الشيفرة التي أنشأت المورد.",
          en: "An injectable token that lets you register teardown callbacks via `onDestroy` right next to setup logic.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  ViewEncapsulation,
  afterNextRender,
  inject,
  signal,
} from "@angular/core";

@Component({
  selector: "app-component-anatomy",
  changeDetection: ChangeDetectionStrategy.OnPush,
  encapsulation: ViewEncapsulation.Emulated,
  template: \`
    <section class="panel">
      <h3>Angular 19 Component</h3>
      <p>Uptime: {{ seconds() }}s</p>
      <p>Browser ready: {{ browserReady() ? "Yes" : "No" }}</p>
    </section>
  \`,
  styles: \`
    .panel {
      border: 1px solid #cbd5e1;
      border-radius: 10px;
      padding: 1rem;
    }
  \`,
})
export class ComponentAnatomyDemo {
  private readonly destroyRef = inject(DestroyRef);
  protected readonly seconds = signal(0);
  protected readonly browserReady = signal(false);

  constructor() {
    afterNextRender(() => {
      this.browserReady.set(true);
    });

    const timer = setInterval(() => {
      this.seconds.update((value) => value + 1);
    }, 1000);

    this.destroyRef.onDestroy(() => clearInterval(timer));
  }
}`,
    quiz: [
      {
        questionAr:
          "في Angular 19، ماذا تحتاج لتعريف مكوّن مستقل (Standalone Component)؟",
        questionEn:
          "In Angular 19, what do you need to configure for a component to be standalone?",
        optionsAr: [
          "تسجيله داخل `AppModule` أولًا",
          "لا شيء إضافي — المكوّنات مستقلة افتراضيًا وتصرّح عن تبعياتها عبر `imports`",
          "استخدام `ViewEncapsulation.ShadowDom` إلزاميًا",
          "كتابة `standalone: false` في مزخرف `@Component`",
        ],
        optionsEn: [
          "Declare it inside `AppModule` first",
          "Nothing extra — components are standalone by default and declare dependencies in `imports`",
          "Enable `ViewEncapsulation.ShadowDom`",
          "Write `standalone: false` inside `@Component`",
        ],
        answer: 1,
        explanationAr:
          "بدءًا من Angular 19 أصبحت المكوّنات مستقلة افتراضيًا؛ كل ما تفعله هو وضع تبعيات القالب داخل `imports`.",
        explanationEn:
          "Starting in Angular 19, standalone is the default; you simply list template dependencies in `imports`.",
      },
      {
        questionAr:
          "ما أنسب مكان لقراءة `window.innerWidth` أو قياس عرض عنصر DOM في تطبيق يدعم SSR؟",
        questionEn:
          "Where should you read `window.innerWidth` or measure a DOM element in an SSR-enabled Angular 19 app?",
        optionsAr: [
          "مباشرةً في أعلى ملف TypeScript",
          "داخل `ngOnInit`",
          "داخل `ngOnDestroy`",
          "داخل `afterNextRender()` لأنه يعمل في المتصفح فقط",
        ],
        optionsEn: [
          "At module top level",
          "Inside `ngOnInit`",
          "Inside `ngOnDestroy`",
          "Inside `afterNextRender()` because it runs only in the browser",
        ],
        answer: 3,
        explanationAr:
          "`afterNextRender()` يتجاهل التنفيذ على الخادم (SSR) ولا يعمل إلا بعد تصيير الصفحة في المتصفح.",
        explanationEn:
          "`afterNextRender()` is skipped during SSR and executes only in the browser after rendering.",
      },
      {
        questionAr:
          "كيف يعزل الوضع الافتراضي `ViewEncapsulation.Emulated` أنماط CSS الخاصة بالمكوّن؟",
        questionEn:
          "How does the default `ViewEncapsulation.Emulated` scope a component's CSS?",
        optionsAr: [
          "بإضافة سمات مُولَّدة تلقائيًا مثل `_ngcontent-*` إلى العناصر ومحدِّدات CSS",
          "بحقن الأنماط داخل `index.html` كأنماط عامة",
          "بإنشاء `iframe` منفصل لكل مكوّن",
          "بإلغاء جميع قواعد CSS القادمة من المتصفح",
        ],
        optionsEn: [
          "By adding generated attributes like `_ngcontent-*` to elements and CSS selectors",
          "By injecting styles globally into `index.html`",
          "By wrapping every component in an `iframe`",
          "By disabling all browser default stylesheets",
        ],
        answer: 0,
        explanationAr:
          "يعيد مترجم Angular صياغة محدِّدات CSS بسمات فريدة حتى لا تتسرّب الأنماط خارج المكوّن.",
        explanationEn:
          "Angular rewrites selectors with unique generated attributes so rules match only that component's elements.",
      },
      {
        questionAr:
          "ما الميزة الرئيسية لاستخدام `inject(DestroyRef).onDestroy(...)` مقارنةً بالاعتماد فقط على `ngOnDestroy`؟",
        questionEn:
          "What is the main advantage of `inject(DestroyRef).onDestroy(...)` over writing only `ngOnDestroy`?",
        optionsAr: [
          "يمنع إعادة تصيير المكوّن عند تغيّر Signals",
          "يعمل فقط مع `ViewEncapsulation.None`",
          "يتيح وضع شيفرة التنظيف بجانب شيفرة الإنشاء داخل أي دالة مساعدة أو `constructor`",
          "يجعل `private` مرئيًا داخل القالب",
        ],
        optionsEn: [
          "Prevents re-renders when signals change",
          "Only works with `ViewEncapsulation.None`",
          "Lets you co-locate cleanup logic right next to setup code inside constructors or reusable helpers",
          "Makes `private` properties visible in templates",
        ],
        answer: 2,
        explanationAr:
          "`DestroyRef` يتيح تسجيل التنظيف وظيفيًا بجانب المورد نفسه دون تجميع كل منطق التنظيف داخل دالة `ngOnDestroy` واحدة.",
        explanationEn:
          "`DestroyRef` enables co-located, composable cleanup alongside resource creation instead of funneling everything into one `ngOnDestroy` method.",
      },
    ],
  },
  {
    slug: "angular-templates-control-flow",
    titleAr:
      "قوالب Angular والتحكم بالتدفق المدمج: الربط، `@if`/`@for`/`@switch`، والحماية من XSS",
    titleEn:
      "Angular Templates & Control Flow: bindings, `@if`/`@for`/`@switch`, and XSS sanitization",
    summaryAr:
      "إتقان لغة قوالب Angular 19: الاستيفاء `{{ }}`، والربط بالخصائص `[prop]` والأحداث `(event)` والأصناف `[class.x]` والأنماط `[style.y]` والسمات `[attr.x]`، وبنية التحكم بالتدفق المدمجة (`@if`/`@else`، `@for` مع `track` الإلزامية و`@empty`، و`@switch`)، بالإضافة إلى التعقيم التلقائي ضد XSS والتحذير الأمني الصارم حول `bypassSecurityTrustHtml`.",
    summaryEn:
      "Mastering Angular 19 template syntax: interpolation `{{ }}`, property `[prop]`, event `(event)`, class `[class.x]`, style `[style.y]`, and attribute `[attr.x]` bindings, built-in control flow (`@if`/`@else`, `@for` with mandatory `track` and `@empty`, `@switch`), plus automatic XSS sanitization and security warnings around `bypassSecurityTrustHtml`.",
    duration: "85 دقيقة",
    source: "https://angular.dev/guide/templates/control-flow",
    prerequisitesAr: [
      "الدرس السابق: مكوّنات Angular 19 المستقلة ومزخرف `@Component`.",
      "معرفة أساسية بـ HTML وخصائص DOM والأحداث، وفهم مبدئي لهجمات XSS.",
    ],
    prerequisitesEn: [
      "Previous lesson: Angular 19 standalone components and `@Component` metadata.",
      "Basic understanding of HTML, DOM properties/events, and what XSS is.",
    ],
    objectivesAr: [
      "التمييز بين الاستيفاء `{{ }}` وربط الخصائص `[prop]` والسمات `[attr.*]` والأحداث `(event)` والأصناف والأنماط.",
      "استخدام بنية التحكم بالتدفق المدمجة (`@if`/`@else`، `@for` مع `track`، `@empty`، `@switch`) دون الحاجة لاستيراد `CommonModule`.",
      "تفسير سبب إلزامية `track` في `@for` واختيار المفتاح الأنسب للحفاظ على أداء DOM وحالة العناصر الفرعية.",
      "شرح كيف يعقّم Angular المحتوى تلقائيًا ضد XSS ولماذا يُشكّل `bypassSecurityTrustHtml` خطرًا أمنيًا مباشرًا مع بيانات غير موثوقة.",
    ],
    objectivesEn: [
      "Distinguish interpolation `{{ }}` from property `[prop]`, attribute `[attr.*]`, event `(event)`, class, and style bindings.",
      "Write built-in control flow blocks (`@if`/`@else`, `@for` with `track`, `@empty`, `@switch`) without importing `CommonModule`.",
      "Explain why `track` is mandatory in `@for` and pick stable keys to preserve DOM nodes and child state.",
      "Explain Angular's automatic XSS sanitization and why `bypassSecurityTrustHtml` is dangerous with untrusted input.",
    ],
    explanationAr: [
      "لغة القوالب هي واجهتك اليومية: الاستيفاء، وربط الخصائص والأحداث والأصناف والأنماط والسمات، وبنية التحكم المدمجة `@if` و`@for` مع `track` الإلزامية و`@empty` و`@switch` بدل توجيهات هيكلية قديمة.",
      "التعقيم التلقائي يحميك من XSS عند عرض بيانات المستخدم، وتجاوزه بـ`bypassSecurityTrustHtml` قرار أمني لا اختصار. جرّب كل ربط على بيانات حقيقية صغيرة ولاحظ ما يتحدث في الواجهة وما لا يتحدث.",
    ],
    explanationEn: [
      "The template language is your daily interface: interpolation, property, event, class, style, and attribute binding, and built-in control flow `@if`, `@for` with mandatory `track`, `@empty`, and `@switch` instead of legacy structural directives.",
      "Automatic sanitization protects you from XSS when displaying user data, and bypassing it with `bypassSecurityTrustHtml` is a security decision, not a shortcut. Try each binding on small real data and observe what updates in the UI and what does not.",
    ],
    sections: [
      {
        title: {
          ar: "الاستيفاء `{{ }}` وأنواع الربط في قوالب Angular",
          en: "Interpolation `{{ }}` and binding syntax in Angular templates",
        },
        paragraphs: {
          ar: [
            'يستخدم Angular صيغة تصريحية واضحة لربط بيانات المكوّن بعناصر HTML: **الاستيفاء `{{ expr }}`** يُدرج النص بعد تحويله وتهريبه تلقائيًا، و**ربط الخاصية `[prop]="expr"`** يحدّث خاصية كائن DOM مباشرةً (مثل `[disabled]` أو `[src]`)، بينما **ربط الحدث `(event)="handler($event)"`** يستجيب لتفاعلات المستخدم مثل النقر أو الكتابة.',
            'للتحكم الدقيق في التنسيق والوصولية (Accessibility)، يوفّر Angular روابط مختصرة ومباشرة: **`[class.is-active]="active"`** لإضافة أو إزالة صنف CSS، و**`[style.width.px]="width"`** لتحديث نمط مع وحدة قياس، و**`[attr.aria-label]="label"`** لسمات HTML التي لا تقابلها خاصية DOM مباشرة (مثل سمات `aria-*` أو `colspan`).',
          ],
          en: [
            'Angular templates connect component state to HTML with distinct, readable binding syntax: **interpolation `{{ expr }}`** renders escaped text, **property binding `[prop]="expr"`** sets a DOM object property (like `[disabled]` or `[src]`), and **event binding `(event)="handler($event)"`** listens to DOM events such as clicks or keystrokes.',
            'For styling and accessibility, Angular provides concise specialized bindings: **`[class.is-active]="active"`** toggles a single CSS class, **`[style.width.px]="width"`** sets a style property with units, and **`[attr.aria-label]="label"`** binds HTML attributes that do not have a matching DOM property (such as `aria-*` or `colspan`).',
          ],
        },
        table: {
          title: {
            ar: "دليل سريع لصيغ الربط في قوالب Angular",
            en: "Quick reference for Angular template bindings",
          },
          headers: {
            ar: ["الصيغة", "الاتجاه", "مثال عملي"],
            en: ["Syntax", "Direction", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "`{{ expr }}`",
                "من المكوّن إلى القالب (نص)",
                "`<h1>{{ title }}</h1>`",
              ],
              cellsEn: [
                "`{{ expr }}`",
                "Component to view (text)",
                "`<h1>{{ title }}</h1>`",
              ],
            },
            {
              cellsAr: [
                '`[prop]="expr"`',
                "من المكوّن إلى خاصية DOM",
                '`<button [disabled]="isSaving">Save</button>`',
              ],
              cellsEn: [
                '`[prop]="expr"`',
                "Component to DOM property",
                '`<button [disabled]="isSaving">Save</button>`',
              ],
            },
            {
              cellsAr: [
                '`(event)="fn($event)"`',
                "من القالب إلى المكوّن",
                '`<button (click)="save()">Save</button>`',
              ],
              cellsEn: [
                '`(event)="fn($event)"`',
                "View to component",
                '`<button (click)="save()">Save</button>`',
              ],
            },
            {
              cellsAr: [
                '`[class.name]="bool"`',
                "إضافة/حذف صنف CSS",
                '`<li [class.active]="isCurrent">`',
              ],
              cellsEn: [
                '`[class.name]="bool"`',
                "Toggle CSS class",
                '`<li [class.active]="isCurrent">`',
              ],
            },
            {
              cellsAr: [
                '`[style.prop]="val"`',
                "تعيين خاصية CSS مضمّنة",
                '`<div [style.width.%]="progress">`',
              ],
              cellsEn: [
                '`[style.prop]="val"`',
                "Set inline CSS style",
                '`<div [style.width.%]="progress">`',
              ],
            },
            {
              cellsAr: [
                '`[attr.name]="val"`',
                "تعيين سمة HTML",
                '`<button [attr.aria-expanded]="open">`',
              ],
              cellsEn: [
                '`[attr.name]="val"`',
                "Set HTML attribute",
                '`<button [attr.aria-expanded]="open">`',
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "بنية التحكم بالتدفق المدمجة: `@if`، `@for` مع `track`، `@empty`، و`@switch`",
          en: "Built-in control flow: `@if`, `@for` with `track`, `@empty`, and `@switch`",
        },
        paragraphs: {
          ar: [
            "يعتمد Angular 19 على **بنية التحكم بالتدفق المدمجة (Built-in Control Flow)** بديلًا عصريًا وأسرع لتوجيهات `*ngIf` و`*ngFor` و`*ngSwitch` القديمة. لا تحتاج لاستيراد `CommonModule` لاستخدامها، وهي أسهل في القراءة وأدقّ في تضييق أنواع TypeScript.",
            "يسمح **`@if`** بكتابة فروع `@else if` و`@else` مباشرةً مع إمكانية حفظ نتيجة التعبير في اسم محلّي عبر **`as`** (مثل `@if (user(); as u)`). أما **`@for`** فيفرض كتابة تعبير **`track`** إلزاميًا لتعريف هوية كل عنصر (مثل `track course.id`) حتى يعيد Angular استخدام عقد DOM الموجودة عند إعادة الترتيب أو التحديث بدل هدم القائمة كاملةً. كما يقدّم **`@empty`** فرعًا نظيفًا يُعرض تلقائيًا عندما تكون القائمة فارغة، ويوفّر متغيرات سياقية مفيدة مثل `$index` و`$count` و`$first` و`$last` و`$even` و`$odd`. وأخيرًا يستخدم **`@switch`** مقارنة صارمة (`===`) بدون fallthrough تلقائي.",
          ],
          en: [
            "Angular 19 features **built-in control flow** syntax—faster, cleaner, and built straight into the template compiler without importing `CommonModule`. It replaces legacy structural directives (`*ngIf`, `*ngFor`, `*ngSwitch`) with stronger TypeScript narrowing.",
            "**`@if`** supports `@else if`, `@else`, and expression aliasing via **`as`** (e.g., `@if (user(); as u)`). **`@for`** makes **`track`** mandatory (such as `track course.id`) so Angular can match existing DOM nodes across updates instead of destroying and recreating the whole list. Pair it with **`@empty`** for clean empty states, and use contextual variables (`$index`, `$count`, `$first`, `$last`, `$even`, `$odd`). **`@switch`** matches with strict equality (`===`) and never falls through between cases.",
          ],
        },
        code: {
          language: "html",
          snippet: `<section aria-label="Courses list">
  @if (errorMessage(); as error) {
    <p role="alert">{{ error }}</p>
  } @else if (loading()) {
    <p>Loading courses...</p>
  } @else {
    <ul>
      @for (course of courses(); track course.id; let idx = $index) {
        <li [class.featured]="course.featured">
          <span>{{ idx + 1 }}. {{ course.title }}</span>
          @switch (course.level) {
            @case ("beginner") { <span class="badge">Beginner</span> }
            @case ("intermediate") { <span class="badge">Intermediate</span> }
            @default { <span class="badge">Advanced</span> }
          }
        </li>
      } @empty {
        <li>No courses match your filter.</li>
      }
    </ul>
  }
</section>`,
          expectedOutput: "أثناء التحميل ← Loading courses...\nعند خطأ ← رسالة الخطأ بتنبيه role=alert\nعند النجاح ← قائمة مرقّمة بالدورات وشارة المستوى\nقائمة فارغة ← No courses match your filter.",
          explanation: {
            ar: "يضيّق `@if (errorMessage(); as error)` نوع `error` تلقائيًا، ويضمن `track course.id` ثبات عناصر القائمة، ويعالج `@empty` حالة المصفوفة الفارغة دون شرط إضافي.",
            en: "`@if (errorMessage(); as error)` narrows `error` automatically, `track course.id` preserves DOM identity on list updates, and `@empty` handles empty arrays cleanly.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "متى يُسمح باستخدام `track $index`؟",
            en: "When is `track $index` acceptable?",
          },
          body: {
            ar: "تجنّب `track $index` للقوائم الديناميكية التي يمكن حذف عناصرها أو إعادة ترتيبها لأن ذلك يفسد حالة المكوّنات الفرعية ويعيد بناء DOM بكثرة. يُقبل `track $index` فقط مع قوائم نصية ثابتة لا تتغيّر أبدًا.",
            en: "Avoid `track $index` for dynamic lists that reorder, insert, or delete items, as it hurts performance and scrambles child component state. Only use `$index` for truly static lists.",
          },
        },
      },
      {
        title: {
          ar: "التعقيم التلقائي ضد XSS وخطر `bypassSecurityTrustHtml`",
          en: "Automatic XSS sanitization and the danger of `bypassSecurityTrustHtml`",
        },
        paragraphs: {
          ar: [
            "يتعامل Angular مع جميع القيم الواردة من المستخدم أو الشبكة على أنها **غير موثوقة افتراضيًا**. عند عرض نص عبر `{{ userInput }}`، يقوم بتهريبه نصيًا بحيث تُعرض `<script>` كنص عادي ولا تُنفَّذ أبدًا. وعند الربط مع `[innerHTML]` أو `[href]` أو `[style]`، يشغّل Angular **معقِّمًا تلقائيًا (Sanitizer)** يحذف الوسوم والخصائص الخطرة مثل `<script>` أو `onerror=` أو روابط `javascript:`.",
            "يوفّر Angular خدمة **`DomSanitizer`** مع دوال مثل **`bypassSecurityTrustHtml()`** لتعطيل هذه الحماية لحالات نادرة جدًا (مثل HTML مولَّد داخليًا من مصدر موثوق بالكامل). **إياك أن تمرّر مدخلات مستخدم أو استجابة API غير معقّمة إلى `bypassSecurityTrustHtml()`**؛ فهذا يفتح ثغرة **XSS (Cross-Site Scripting)** مباشرة تتيح للمهاجم تنفيذ JavaScript وسرقة الجلسات.",
          ],
          en: [
            "Angular treats all external values as **untrusted by default**. Interpolation (`{{ userInput }}`) escapes HTML characters so `<script>` renders harmlessly as plain text. When binding to `[innerHTML]`, `[href]`, or `[style]`, Angular runs a context-aware **sanitizer** that strips dangerous tags and attributes like `<script>`, `onerror=`, and `javascript:` URLs.",
            "**`DomSanitizer.bypassSecurityTrustHtml()`** explicitly disables that protection for rare, fully controlled HTML sources. **Never pass user input or unverified API HTML into `bypassSecurityTrustHtml()`**—doing so creates an immediate **Cross-Site Scripting (XSS)** vulnerability allowing attackers to execute arbitrary scripts inside your app.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, inject } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";

@Component({
  selector: "app-comment-preview",
  template: \`
    <!-- آمن: Angular يهرّب الوسوم كنص عادي تمامًا -->
    <p>{{ rawUserBio }}</p>

    <!-- آمن: Angular يحذف script ومعالجات onerror تلقائيًا -->
    <div [innerHTML]="rawUserBio"></div>
  \`,
})
export class CommentPreviewComponent {
  private readonly sanitizer = inject(DomSanitizer);

  protected readonly rawUserBio =
    '<img src="x" onerror="alert(1)" /> <strong>Hello</strong>';

  // خطر: لا تفعل هذا أبدًا ببيانات يتحكم فيها المستخدم أو غير موثوقة!
  // protected unsafeHtml = this.sanitizer.bypassSecurityTrustHtml(this.rawUserBio);
}`,
          expectedOutput: "فقرة الاستيفاء تظهر حرفيًا: <img src=\"x\" onerror=\"alert(1)\" /> <strong>Hello</strong>\ninnerHTML يعرض: Hello عريضًا فقط (تُحذف الصورة وonerror، ولا تنبيه)",
          explanation: {
            ar: 'الربط الطبيعي بـ `{{ }}` أو `[innerHTML]` يعطّل `onerror="alert(1)"` تلقائيًا، بينما تعطيل الحماية عبر `bypassSecurityTrustHtml` يسمح بتنفيذ الهجمة.',
            en: 'Standard `{{ }}` and `[innerHTML]` bindings neutralize `onerror="alert(1)"` automatically; bypassing sanitization allows the attack to execute.',
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني حرج: تجنّب `bypassSecurityTrustHtml` مع بيانات المستخدم",
            en: "Critical security warning: never trust untrusted HTML",
          },
          body: {
            ar: "لا تعادل دوال `DomSanitizer.bypassSecurityTrust*` أداة تعقيم؛ بل هي **تعطيل صريح للحماية**. إذا احتجت فعلًا لعرض HTML غني من مستخدم، فاعتمِد على عرض آمن مثل Markdown مع مكتبة معقِّمة مدقَّقة (مثل DOMPurify) على العميل أو الخادم قبل التفكير في تجاوز حماية Angular.",
            en: "`DomSanitizer.bypassSecurityTrust*` methods do **not** sanitize HTML—they **disable sanitization**. If you genuinely must render user-supplied rich content, parse a safer format like Markdown or run a well-audited sanitizer (such as DOMPurify) before ever considering trusted HTML.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `track $index` في قوائم قابلة للإضافة أو الحذف أو الفرز",
          en: "Using `track $index` on dynamic lists",
        },
        body: {
          ar: "عند حذف أول عنصر في المصفوفة، تتغيّر فهارس بقية العناصر فيعيد Angular تحديث كل عقدة DOM وتضيع حالة التركيز أو حقول الإدخال داخل الأبناء. استخدم معرّفًا ثابتًا مثل `track item.id`.",
          en: "Deleting the first item shifts every subsequent index, causing unnecessary DOM updates and scrambled child input/focus state. Use a stable identifier like `track item.id`.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "الخلط بين `bypassSecurityTrustHtml` والتعقيم",
          en: "Confusing `bypassSecurityTrustHtml` with sanitization",
        },
        body: {
          ar: "يظن بعض المطورين أن استدعاء `bypassSecurityTrustHtml` ينظّف الشيفرة من الوسوم الخبيثة، بينما الحقيقة أنه يوقف معقّم Angular تمامًا ويحقن HTML الخام كما هو.",
          en: "A common misconception is that `bypassSecurityTrustHtml` cleans malicious markup. In reality, it turns Angular's sanitizer off completely and injects raw HTML verbatim.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `[aria-label]` و`[attr.aria-label]`",
          en: "Using `[aria-label]` instead of `[attr.aria-label]`",
        },
        body: {
          ar: 'ليست كل سمات HTML لها خصائص DOM بالاسم نفسه. سمات مثل `aria-expanded` و`colspan` تتطلّب البادئة `attr.` مثل `[attr.aria-expanded]="isOpen"`.',
          en: 'Not every HTML attribute maps directly to a DOM property. Attributes like `aria-expanded` and `colspan` require the `attr.` prefix (`[attr.aria-expanded]="isOpen"`).',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عرض قائمة دروس باستخدام `@if` و`@for` و`@empty`",
          en: "Exercise 1: Render a lesson list using `@if`, `@for`, and `@empty`",
        },
        prompt: {
          ar: 'اكتب قالب Angular يعرض رسالة تحميل إذا كانت `loading()` صحيحة، وإلا يعرض قائمة `lessons()` مرتّبة مع تمييز الدرس الأول بـ `[class.first]="$first"` واستخدام مفتاح تتبّع صحيح، ويعرض رسالة مناسبة إذا كانت القائمة فارغة.',
          en: 'Write an Angular template that shows a loading message when `loading()` is true, otherwise renders `lessons()` with `[class.first]="$first"` and a proper `track` key, plus an empty-state message when the list has no items.',
        },
        hint: {
          ar: "استخدم `track lesson.id` داخل `@for` وألحق بها كتلة `@empty { ... }` مباشرةً.",
          en: "Use `track lesson.id` in `@for` and attach an `@empty { ... }` block immediately after it.",
        },
        solution: {
          language: "html",
          code: `@if (loading()) {
  <p>Loading lessons...</p>
} @else {
  <ol>
    @for (lesson of lessons(); track lesson.id) {
      <li [class.first]="$first">{{ lesson.title }}</li>
    } @empty {
      <li>No lessons available yet.</li>
    }
  </ol>
}`,
          explanation: {
            ar: "تحقق القالب من حالة التحميل أولًا، ثم تتبّع العناصر بالمعرّف الثابت `lesson.id` وعالج المصفوفة الفارغة عبر `@empty`.",
            en: "The template guards loading first, tracks items by stable `lesson.id`, and handles empty arrays declaratively with `@empty`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إزالة ثغرة XSS ناتجة عن `bypassSecurityTrustHtml`",
          en: "Exercise 2: Fix an XSS bug caused by `bypassSecurityTrustHtml`",
        },
        prompt: {
          ar: "يقوم مكوّن بعرض تعليق المستخدم `commentText` عبر `this.sanitizer.bypassSecurityTrustHtml(this.commentText)` و`[innerHTML]`. كيف تصلح الثغرة إذا كان المطلوب عرض تعليق المستخدم كنص آمن فقط؟",
          en: "A component renders user input `commentText` through `this.sanitizer.bypassSecurityTrustHtml(this.commentText)` and `[innerHTML]`. Fix it if the comment should simply render safely as text.",
        },
        hint: {
          ar: "احذف `DomSanitizer` تمامًا واستخدم الاستيفاء العادي `{{ commentText }}`.",
          en: "Remove `DomSanitizer` entirely and render with plain interpolation `{{ commentText }}`.",
        },
        solution: {
          language: "ts",
          code: `import { Component, input } from "@angular/core";

@Component({
  selector: "app-safe-comment",
  template: \`<p class="comment">{{ commentText() }}</p>\`,
})
export class SafeCommentComponent {
  public readonly commentText = input.required<string>();
}`,
          explanation: {
            ar: "استخدام `{{ commentText() }}` يضمن تهريب كل وسوم HTML تلقائيًا ويلغي سطح الهجوم كليًا.",
            en: "Plain interpolation `{{ commentText() }}` escapes all HTML tags automatically and removes the XSS surface completely.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `[prop]` لخصائص DOM و`[attr.x]` لسمات HTML مثل `aria-*` و`(event)` للتفاعل و`[class.x]`/`[style.y]` للتنسيق.",
      "بنية التحكم المدمجة (`@if`/`@for`/`@empty`/`@switch`) أسرع وأوضح من `*ngIf`/`*ngFor` ولا تتطلّب `CommonModule`.",
      "تعبير `track` إلزامي في `@for`؛ اختر دائمًا معرّفًا ثابتًا مثل `item.id` للقوائم الديناميكية.",
      "يعقّم Angular القيم تلقائيًا ضد XSS؛ لا تستخدم `bypassSecurityTrustHtml` مع أي مدخلات غير موثوقة.",
    ],
    takeawaysEn: [
      "Use `[prop]` for DOM properties, `[attr.x]` for HTML attributes like `aria-*`, `(event)` for events, and `[class.x]`/`[style.y]` for styling.",
      "Built-in control flow (`@if`/`@for`/`@empty`/`@switch`) replaces `*ngIf`/`*ngFor` with no `CommonModule` import.",
      "`track` is mandatory in `@for`; always choose a stable identifier like `item.id` for dynamic lists.",
      "Angular sanitizes untrusted values automatically—never pass untrusted input into `bypassSecurityTrustHtml`.",
    ],
    glossary: [
      {
        term: "track expression",
        definition: {
          ar: "تعبير إلزامي داخل `@for` يحدد الهوية الفريدة لكل عنصر حتى يعيد Angular استخدام عقد DOM بكفاءة.",
          en: "A mandatory expression in `@for` that tells Angular how to uniquely identify each item for efficient DOM reuse.",
        },
      },
      {
        term: "XSS (Cross-Site Scripting)",
        definition: {
          ar: "ثغرة أمنية تسمح بحقن وتنفيذ شيفرة JavaScript خبيثة داخل متصفح المستخدم عبر بيانات غير معقّمة.",
          en: "A vulnerability where untrusted input causes malicious JavaScript to execute in a victim's browser.",
        },
      },
      {
        term: "DomSanitizer",
        definition: {
          ar: "خدمة في Angular تحمي من XSS عبر تعقيم القيم، لكن دوال `bypassSecurityTrust*` فيها تعطّل الحماية صراحةً.",
          en: "An Angular service protecting against XSS; its `bypassSecurityTrust*` methods explicitly opt out of sanitization.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component, signal } from "@angular/core";

interface LessonItem {
  id: string;
  title: string;
  completed: boolean;
}

@Component({
  selector: "app-template-control-flow-demo",
  template: \`
    <section>
      <button type="button" (click)="toggleFilter()">
        {{ showOnlyOpen() ? "Show All" : "Show Incomplete" }}
      </button>

      <ul>
        @for (lesson of visibleLessons(); track lesson.id; let first = $first) {
          <li [class.done]="lesson.completed" [class.highlight]="first">
            <button
              type="button"
              [attr.aria-pressed]="lesson.completed"
              (click)="toggleLesson(lesson.id)"
            >
              {{ lesson.title }}
            </button>
          </li>
        } @empty {
          <li>All lessons completed!</li>
        }
      </ul>
    </section>
  \`,
})
export class TemplateControlFlowDemo {
  protected readonly showOnlyOpen = signal(false);
  protected readonly lessons = signal<readonly LessonItem[]>([
    { id: "ts", title: "Strict TypeScript", completed: true },
    { id: "cmp", title: "Standalone Components", completed: false },
    { id: "tpl", title: "Built-in Control Flow", completed: false },
  ]);

  protected visibleLessons(): readonly LessonItem[] {
    return this.showOnlyOpen()
      ? this.lessons().filter((l) => !l.completed)
      : this.lessons();
  }

  protected toggleFilter(): void {
    this.showOnlyOpen.update((v) => !v);
  }

  protected toggleLesson(id: string): void {
    this.lessons.update((list) =>
      list.map((item) =>
        item.id === id ? { ...item, completed: !item.completed } : item,
      ),
    );
  }
}`,
    quiz: [
      {
        questionAr:
          "ما الغرض الأساسي من تعبير `track` الإلزامي داخل حلقة `@for` في Angular 19؟",
        questionEn:
          "What is the primary purpose of the mandatory `track` expression in Angular 19's `@for` loop?",
        optionsAr: [
          "تحويل المصفوفة إلى نوع `Set` تلقائيًا",
          "منع ظهور العناصر الفارغة",
          "ترتيب القائمة أبجديًا قبل العرض",
          "ربط كل عنصر بيانات بعقدة DOM لإعادة استخدامها بكفاءة عند تغيّر القائمة",
        ],
        optionsEn: [
          "Automatically converting the array into a `Set`",
          "Filtering out null items automatically",
          "Sorting the list alphabetically before rendering",
          "Associating each data item with its DOM node for efficient reuse on updates",
        ],
        answer: 3,
        explanationAr:
          "يستخدم Angular قيمة `track` لتتبّع هوية العناصر بين التحديثات وتجنّب هدم وإعادة إنشاء عقد DOM دون داعٍ.",
        explanationEn:
          "Angular uses `track` to match items across updates so DOM nodes and child component state are reused efficiently.",
      },
      {
        questionAr:
          "أي صيغة صحيحة لربط سمة وصولية `aria-expanded` بحقل `isOpen` في قالب Angular؟",
        questionEn:
          "Which syntax properly binds the `aria-expanded` accessibility attribute to `isOpen` in an Angular template?",
        optionsAr: [
          '`(aria-expanded)="isOpen"`',
          '`[attr.aria-expanded]="isOpen"`',
          '`[class.aria-expanded]="isOpen"`',
          '`[style.aria-expanded]="isOpen"`',
        ],
        optionsEn: [
          '`(aria-expanded)="isOpen"`',
          '`[attr.aria-expanded]="isOpen"`',
          '`[class.aria-expanded]="isOpen"`',
          '`[style.aria-expanded]="isOpen"`',
        ],
        answer: 1,
        explanationAr:
          "تتطلّب سمات HTML التي لا تملك خاصية DOM مباشرة (مثل `aria-*`) استخدام البادئة `attr.`.",
        explanationEn:
          "HTML attributes without a direct DOM property counterpart (like `aria-*`) must be bound using the `attr.` prefix.",
      },
      {
        questionAr:
          "ماذا تفعل دالة `DomSanitizer.bypassSecurityTrustHtml(value)` فعلًا؟",
        questionEn:
          "What does `DomSanitizer.bypassSecurityTrustHtml(value)` actually do?",
        optionsAr: [
          "تعقّم HTML وتحذف وسوم `<script>` بأمان",
          "تهرب علامات `<` و`>` إلى كيانات نصية",
          "تعطّل تعقيم Angular وتعتبر القيمة HTML موثوقًا بالكامل",
          "تمنع عرض العنصر إذا كان قادمًا من مستخدم",
        ],
        optionsEn: [
          "Sanitizes HTML and safely strips `<script>` tags",
          "Escapes `<` and `>` into harmless text entities",
          "Disables Angular's sanitization and marks the string as fully trusted HTML",
          "Blocks rendering when the string comes from a user",
        ],
        answer: 2,
        explanationAr:
          "`bypassSecurityTrustHtml` لا تنظّف النص بل تتجاوز الحماية، لذلك يؤدي تمرير مدخلات غير موثوقة إليها إلى ثغرة XSS.",
        explanationEn:
          "`bypassSecurityTrustHtml` disables Angular's sanitizer rather than cleaning markup, creating an XSS risk on untrusted input.",
      },
      {
        questionAr:
          "أي كتلة مدمجة في `@for` تُعرض تلقائيًا عندما لا تحتوي المصفوفة على أي عناصر؟",
        questionEn:
          "Which built-in block inside `@for` renders automatically when the collection has no items?",
        optionsAr: ["`@empty`", "`@none`", "`@fallback`", "`@else`"],
        optionsEn: ["`@empty`", "`@none`", "`@fallback`", "`@else`"],
        answer: 0,
        explanationAr:
          "يُرفَق فرع `@empty` مباشرةً بعد `@for` لعرض واجهة الحالة الفارغة دون الحاجة إلى `@if (items.length === 0)`.",
        explanationEn:
          "`@empty` pairs directly with `@for` to render an empty-state view without wrapping everything in `@if (items.length === 0)`.",
      },
    ],
  },
];
