import type { CourseLesson } from "@/data/course-types";

export const angularUnit1Part3: CourseLesson[] = [
  {
    slug: "angular-pipes-and-directives",
    titleAr: "الأنابيب والتوجيهات في Angular (`Pipes` و`Attribute Directives`)",
    titleEn: "Angular pipes and attribute directives",
    summaryAr:
      "تنسيق البيانات داخل القوالب دون تلويث المكوّنات باستخدام `Pipes` (المدمجة مثل `date` و`currency` و`async` والمخصّصة النقية)، وتوسيع سلوك العناصر القابل لإعادة الاستخدام عبر `Attribute Directives` و`host` bindings الآمنة.",
    summaryEn:
      "Transform template values cleanly with built-in (`date`, `currency`, `async`) and custom pure pipes, and attach reusable element behaviors via standalone attribute directives and declarative `host` bindings.",
    duration: "45 دقيقة",
    source: "https://angular.dev/guide/templates/pipes",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان المكوّنات المستقلة (Standalone Components) وقوالب Angular الحديثة.",
      "فهم Signals وأساسيات TypeScript.",
    ],
    prerequisitesEn: [
      "Comfort with standalone components and modern Angular templates.",
      "Familiarity with Signals and TypeScript basics.",
    ],
    objectivesAr: [
      "اختيار الـPipes المدمجة (`date`, `currency`, `number`, `async`) لتحويل العرض داخل القالب مباشرةً.",
      "التمييز بين Pure Pipe (الافتراضي والأسرع) وImpure Pipe ولماذا نفضّل Pure دائمًا.",
      "بناء Custom Pipe مستقلة تنفّذ `PipeTransform` وتدعم اللغة العربية/الإنجليزية.",
      "إنشاء Attribute Directive مستقلة باستخدام `host` bindings دون الحاجة للتلاعب اليدوي بـ`nativeElement`.",
    ],
    objectivesEn: [
      "Apply built-in pipes (`date`, `currency`, `number`, `async`) directly in templates.",
      "Distinguish pure vs. impure pipes and keep custom pipes pure by default.",
      "Implement standalone custom pipes with `PipeTransform` and locale awareness.",
      "Author standalone attribute directives using declarative `host` bindings safely.",
    ],
    explanationAr: [
      "الأنابيب تنسّق العرض دون تلويث المكون: مدمجة كـ`date` و`currency` و`async`، ومخصصة نقية يعاد حسابها عند تغير مدخلاتها فقط. التنسيق في القالب، والمنطق في المكون أو الخدمة؛ لا تخلطهما.",
      "التوجيهات السمتية توسّع سلوك العناصر القابل لإعادة الاستخدام مع ربطات مضيف آمنة عبر `host`. اكتب توجيهًا واحدًا صغيرًا كتمييز عند التركيز وجرّبه على عناصر متعددة لترى قيمة إعادة الاستخدام.",
    ],
    explanationEn: [
      "Pipes format display without polluting the component: built-ins like `date`, `currency`, and `async`, plus pure custom pipes recomputed only when inputs change. Formatting belongs in the template, logic in the component or service; do not mix them.",
      "Attribute directives extend reusable element behavior with safe `host` bindings. Write one small directive, such as highlight-on-focus, and try it on several elements to see the value of reuse.",
    ],
    sections: [
      {
        title: {
          ar: "الأنابيب (`Pipes`): Pure مقابل Impure",
          en: "Pipes: pure by default for fast change detection",
        },
        paragraphs: {
          ar: [
            "تُحوّل **`Pipe`** القيمة للعرض داخل القالب فقط دون تعديل البيانات الأصلية: `{{ price | currency:'SAR' }}`. وتكون كل Pipe في Angular **نقية (`pure: true`) افتراضيًا**، أي لا يعيد Angular استدعاء `transform()` إلا إذا تغيّر **مرجع** المدخل أو قيمته الأولية — مما يجعلها سريعة جدًا!",
            "أما الـ`impure pipe` (`pure: false`) فتُنفَّذ في **كل دورة كشف تغيير**؛ لذلك تجنّبها تمامًا مع المصفوفات الكبيرة واعتمد بدلها على **`computed()` Signal** أو إنشاء مرجع مصفوفة جديد.",
          ],
          en: [
            "A **pipe** transforms values strictly for display (`{{ price | currency:'USD' }}`) without mutating source data. Pipes default to **`pure: true`**, meaning Angular only re-runs `transform()` when the input reference or primitive value changes.",
            "Impure pipes (`pure: false`) execute on **every change-detection cycle** and hurt performance on large lists—prefer a **`computed()` signal** or immutable array updates instead.",
          ],
        },
        code: {
          language: "TypeScript",
          snippet: `import { Pipe, type PipeTransform } from "@angular/core";

@Pipe({
  name: "arabicMinutes",
  // standalone و pure: true هما الافتراضيان في Angular 19
})
export class ArabicMinutesPipe implements PipeTransform {
  transform(value: number, locale: "ar" | "en" = "ar"): string {
    if (locale === "en") {
      return \`\${value} min\`;
    }
    return value === 1 ? "دقيقة واحدة" : \`\${value} دقيقة\`;
  }
}`,
          expectedOutput: "{{ 1 | arabicMinutes }} → دقيقة واحدة\n{{ 45 | arabicMinutes }} → 45 دقيقة\n{{ 45 | arabicMinutes:'en' }} → 45 min",
          explanation: {
            ar: "تنفّذ `ArabicMinutesPipe` الواجهة `PipeTransform` لتُستخدم بسهولة داخل أي قالب: `{{ lesson.duration | arabicMinutes:'ar' }}`.",
            en: "`ArabicMinutesPipe` implements `PipeTransform` so templates can format durations concisely: `{{ lesson.duration | arabicMinutes:'en' }}`.",
          },
        },
      },
      {
        title: {
          ar: "التوجيهات (`Attribute Directives`) وربط `host` التصريحي",
          en: "Attribute directives with declarative `host` bindings",
        },
        paragraphs: {
          ar: [
            "تسمح **`@Directive`** بإضافة سلوك مشترك إلى أي عنصر HTML/Angular دون إنشاء مكوّن جديد — مثل تمييز عنصر التركيز، أو نسخ النص، أو ضبط سمات `ARIA` تلقائيًا. وتوصي Angular 19 باستخدام خاصية **`host: {}`** داخل `@Directive` مباشرةً بدل `@HostBinding` و`@HostListener` القديمتين.",
          ],
          en: [
            "An **`@Directive`** attaches reusable behavior to any existing element—focus cues, keyboard shortcuts, or ARIA state—without extra wrapper DOM. Angular 19 recommends declarative **`host: {}`** metadata instead of legacy `@HostBinding`/`@HostListener` decorators.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة: Pipe مقابل Directive مقابل Component",
            en: "Pipe vs. Directive vs. Component",
          },
          headers: {
            ar: ["الأداة", "الغرض", "هل تملك قالب HTML؟"],
            en: ["Building block", "Purpose", "Owns a template?"],
          },
          rows: [
            {
              cellsAr: ["`Pipe`", "تحويل قيمة للعرض داخل القالب", "لا"],
              cellsEn: ["`Pipe`", "Format/transform values for display", "No"],
            },
            {
              cellsAr: ["`Directive`", "تعديل سلوك أو سمات عنصر موجود", "لا"],
              cellsEn: [
                "`Directive`",
                "Attach behavior/attributes to an element",
                "No",
              ],
            },
            {
              cellsAr: [
                "`Component`",
                "بناء جزء واجهة مستقل بقالب وتنسيق",
                "نعم",
              ],
              cellsEn: [
                "`Component`",
                "Self-contained UI piece with view/styles",
                "Yes",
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
          ar: "تعديل `nativeElement.innerHTML` داخل Directive",
          en: "Assigning raw user input to `nativeElement.innerHTML` in a directive",
        },
        body: {
          ar: "الكتابة المباشرة إلى `innerHTML` تتجاوز حماية التعقيم المدمجة في Angular وتفتح ثغرة XSS. استخدم ربط `host` أو `textContent` أو `Renderer2` الآمنة.",
          en: "Writing untrusted strings to `innerHTML` bypasses Angular's template sanitizer and introduces XSS. Stick to `host` bindings or `textContent`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: Pipe لتقصير النص (`truncate`)",
          en: "Hands-on exercise: build a `truncate` custom pipe",
        },
        prompt: {
          ar: "أنشئ `TruncatePipe` تقبل نصًا وطولًا أقصى (افتراضيًا `40`) وتضيف `…` إذا تجاوز النص الطول المحدّد.",
          en: "Create `TruncatePipe` accepting a string and optional `maxLength` (default `40`), appending `…` when truncated.",
        },
        hint: {
          ar: "تحقّق بـ`if (value.length <= maxLength) return value;` ثم أرجع `value.slice(0, maxLength).trimEnd() + '…'`.",
          en: "Return early when `value.length <= maxLength`; otherwise slice and trim before adding `…`.",
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Pure Pipes` (الافتراضية) لتحويل العرض بسرعة ودون تعديل البيانات الأصلية.",
      "فضّل `computed()` Signals على `impure pipes` عند تصفية أو فرز القوائم الكبيرة.",
      "استخدم `host: {}` داخل `@Directive` لتطبيق سلوكيات وسمات ARIA قابلة لإعادة الاستخدام.",
    ],
    takeawaysEn: [
      "Keep custom pipes pure (default) for fast, side-effect-free template formatting.",
      "Prefer `computed()` signals over impure pipes for filtering/sorting collections.",
      "Use declarative `host: {}` metadata in Angular 19 directives instead of legacy decorators.",
    ],
    glossary: [
      {
        term: "Pure Pipe",
        definition: {
          ar: "أنبوب لا يعيد حساب مخرجاته إلا عند تغيّر قيمة بدائية أو مرجع الكائن/المصفوفة المدخل.",
          en: "A pipe that only re-evaluates `transform()` when its primitive value or object reference changes.",
        },
      },
    ],
    code: `import { Component, Directive, Pipe, type PipeTransform } from "@angular/core";

@Pipe({ name: "truncate" })
export class TruncatePipe implements PipeTransform {
  transform(value: string, maxLength = 32): string {
    if (value.length <= maxLength) return value;
    return value.slice(0, maxLength).trimEnd() + "…";
  }
}

@Directive({
  selector: "[appHighlightCard]",
  host: {
    "[class.is-highlighted]": "true",
    "[attr.data-interactive]": "'true'",
  },
})
export class HighlightCardDirective {}

@Component({
  selector: "app-pipe-demo",
  imports: [TruncatePipe, HighlightCardDirective],
  template: \`
    <article appHighlightCard>
      <h2>{{ title | truncate:24 }}</h2>
    </article>
  \`,
})
export class PipeDemoComponent {
  title = "مقدمة شاملة في Angular 19 وSignals";
}`,
    quiz: [
      {
        questionAr: "ما السلوك الافتراضي لأي `Pipe` جديدة في Angular 19؟",
        questionEn:
          "What is the default purity behavior of a new Angular 19 `@Pipe`?",
        optionsAr: [
          "`pure: true` (تُنفَّذ فقط عند تغيّر مرجع أو قيمة المدخل)",
          "`pure: false`",
          "تعمل في Web Worker",
          "تعدّل المصفوفة الأصلية تلقائيًا",
        ],
        optionsEn: [
          "`pure: true` (re-runs only when the input value or reference changes)",
          "`pure: false`",
          "Executes inside a Web Worker",
          "Mutates the input array in place",
        ],
        answer: 0,
        explanationAr:
          "تكون الـPipes نقية افتراضيًا لضمان أفضل أداء أثناء كشف التغيير.",
        explanationEn:
          "Angular pipes default to `pure: true` to avoid redundant recomputation during change detection.",
      },
      {
        questionAr: "ما الواجهة التي يجب أن تنفّذها كل Custom Pipe في Angular؟",
        questionEn: "Which interface should custom Angular pipes implement?",
        optionsAr: [
          "`OnInit`",
          "`PipeTransform`",
          "`CanActivate`",
          "`ErrorHandler`",
        ],
        optionsEn: [
          "`OnInit`",
          "`PipeTransform`",
          "`CanActivate`",
          "`ErrorHandler`",
        ],
        answer: 1,
        explanationAr:
          "تفرض واجهة `PipeTransform` وجود دالة `transform()` بتوقيع واضح يتحقّق منه TypeScript.",
        explanationEn:
          "`PipeTransform` enforces the `transform()` method signature for strict compile-time checking.",
      },
      {
        questionAr:
          "أي خيار توصي به Angular 19 لربط سمات العنصر المضيف داخل `@Directive`؟",
        questionEn:
          "Which API does Angular 19 recommend for binding host attributes in `@Directive`?",
        optionsAr: [
          "`document.write`",
          "`innerHTML`",
          "كائن `host: {}` التصريحي داخل `@Directive`",
          "تعديل `window`",
        ],
        optionsEn: [
          "`document.write`",
          "`innerHTML`",
          "The declarative `host: {}` object in `@Directive` metadata",
          "Mutating `window`",
        ],
        answer: 2,
        explanationAr:
          "توصي Angular 19 بـ`host: {}` لأنها أبسط وتقلل الحاجة لمزخرفات `@HostBinding`/`@HostListener`.",
        explanationEn:
          "Declarative `host: {}` metadata is concise, type-safe, and preferred over legacy host decorators.",
      },
      {
        questionAr: "ماذا نختار لتصفية مصفوفة كبيرة دون التضحية بالأداء؟",
        questionEn:
          "What should you prefer over an impure pipe to filter a large array?",
        optionsAr: [
          "`setInterval`",
          "استدعاء `filter` داخل `innerHTML`",
          "`eval()`",
          "`computed()` Signal يعيد المصفوفة المصفّاة عند تغيّر المصدر أو البحث فقط",
        ],
        optionsEn: [
          "`setInterval`",
          "Filtering inside `innerHTML`",
          "`eval()`",
          "A memoized `computed()` signal deriving the filtered list only when dependencies change",
        ],
        answer: 3,
        explanationAr:
          "تقوم `computed()` بالتخزين المؤقت التلقائي ولا تعيد الحساب إلا عند تغيّر Signals التي تعتمد عليها.",
        explanationEn:
          "`computed()` memoizes results and recomputes strictly when its tracked signals update.",
      },
    ],
  },
  {
    slug: "angular-unit-1-project",
    titleAr: "مشروع الوحدة 1 في Angular 19: مدير مهام بـStandalone وSignals",
    titleEn: "Angular 19 Unit 1 Project: Standalone & Signals Task Manager",
    summaryAr:
      "مشروع ختامي يدمج كل مفاهيم الوحدة الأولى في Angular 19: مكوّنان مستقلان (`TaskBoardComponent` و`TaskItemComponent`)، `signal()` و`computed()`، `input.required()` و`output()`، وControl Flow الحديث `@for ... track task.id` مع `@empty` و`aria-pressed`.",
    summaryEn:
      "A cohesive Unit 1 capstone uniting modern Angular 19: standalone `TaskBoardComponent` and `TaskItemComponent`, `signal()` + `computed()`, `input.required()` / `output()`, `@for ... track task.id` with `@empty`, and accessible RTL/LTR templates.",
    duration: "90 دقيقة",
    source: "https://angular.dev/guide/signals",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الوحدة الأولى في Angular: TypeScript، Standalone Components، Control Flow، Signals، وInputs/Outputs.",
    ],
    prerequisitesEn: [
      "Completion of Angular Unit 1: TypeScript essentials, standalone components, control flow, Signals, and signal inputs/outputs.",
    ],
    objectivesAr: [
      "بناء تطبيق تفاعلي كامل باستخدام Signals دون الحاجة لـ`NgModule` أو `BehaviorSubject`.",
      "فصل البطاقة في مكوّن ابن يتواصل عبر `input.required()` و`output()` بوضوح.",
      "استخدام `@for` مع `track task.id` وكتلة `@empty` للعرض الفارغ النظيف.",
      "حساب القائمة المصفّاة وعدد المهام المكتملة عبر `computed()`.",
    ],
    objectivesEn: [
      "Compose an interactive app with Signals—zero `NgModule` or unnecessary boilerplate.",
      "Extract a clean child component communicating via `input.required()` and `output()`.",
      "Render lists efficiently using `@for` with `track task.id` and an `@empty` branch.",
      "Derive filtered views and completion counters lazily via `computed()`.",
    ],
    explanationAr: [
      "مشروع الوحدة الأولى مدير مهام يجمع المكونات المستقلة والإشارات والمدخلات والمخرجات والتحكم الحديث `@for ... track` مع `@empty` وسمات إمكانية وصول كـ`aria-pressed`. لا مفاهيم جديدة هنا؛ الحكم على دمج ما تعلمته في تطبيق يعمل.",
      "معايير القبول: إضافة مهمة وإتمامها وحذفها، وعدّاد مشتق بـ`computed`، وحالة فارغة واضحة، وتنقل بلوحة المفاتيح. لا تنتقل للوحدة الثانية قبل اجتيازها؛ فالخدمات والنماذج تبنى على هذه الأساسات.",
    ],
    explanationEn: [
      "Unit one's project is a task manager combining standalone components, signals, inputs and outputs, modern `@for ... track` control flow with `@empty`, and accessibility attributes like `aria-pressed`. No new concepts here; the judge is integrating what you learned into a working app.",
      "Acceptance criteria: add, complete, and delete tasks; a `computed` counter; a clear empty state; and keyboard navigation. Do not move to unit two before passing; services and forms build on these foundations.",
    ],
    sections: [
      {
        title: {
          ar: "تدفّق Signals بين الأب والابن",
          en: "Unidirectional Signal data flow",
        },
        paragraphs: {
          ar: [
            "يمتلك **`TaskBoardComponent`** الحالة الدنيا فقط (`tasks` و`filter` كـ`signal()`), ويشتق **`visibleTasks`** و**`doneCount`** عبر **`computed()`**. ثم يمرّر كل مهمة إلى **`TaskItemComponent`** عبر `input.required<Task>()` ويستمع للأحداث عبر `output<string>()` لتحديث المصفوفة بطريقة غير قابلة للتغيير (`map`/`filter`).",
          ],
          en: [
            "**`TaskBoardComponent`** owns minimal state (`tasks` and `filter` signals) and derives **`visibleTasks`** and **`doneCount`** through **`computed()`**. Each row renders as a standalone **`TaskItemComponent`** accepting `input.required<Task>()` and emitting IDs via `output<string>()`.",
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم مشروع الوحدة الأولى (Rubric)",
            en: "Angular Unit 1 project rubric",
          },
          headers: {
            ar: ["المعيار", "الأداة المستخدمة"],
            en: ["Criterion", "Applied Angular 19 feature"],
          },
          rows: [
            {
              cellsAr: [
                "مكوّنات حديثة",
                "Standalone Components + `ChangeDetectionStrategy.OnPush`",
              ],
              cellsEn: ["Modern components", "Standalone + `OnPush`"],
            },
            {
              cellsAr: [
                "التفاعلية",
                "`signal()` + `computed()` (بلا حالة مكرّرة)",
              ],
              cellsEn: ["Reactivity", "`signal()` + `computed()`"],
            },
            {
              cellsAr: ["تواصل المكوّنات", "`input.required()` + `output()`"],
              cellsEn: ["Component API", "`input.required()` + `output()`"],
            },
            {
              cellsAr: [
                "القالب والإتاحة",
                "`@for` مع `track task.id` + `@empty` + `aria-pressed`",
              ],
              cellsEn: [
                "Template & a11y",
                "`@for` + `track` + `@empty` + `aria-pressed`",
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
          ar: "تعديل المصفوفة داخل `signal` عبر `push()` بدل `update()`",
          en: "Mutating a signal array in place with `push()`",
        },
        body: {
          ar: "تعديل المصفوفة نفسها يُبقي المرجع ثابتًا فلا تُشعَر `computed()` أو القالب بالتغيير. استخدم دائمًا `this.tasks.update((list) => [...list, newTask])`.",
          en: "Mutating the existing array keeps the reference identical, skipping updates. Always return a new array in `update()`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: إضافة نموذج `TaskForm` باستخدام `[(ngModel)]` أو `model()`",
          en: "Extension: add a task creation input using two-way `model()`",
        },
        prompt: {
          ar: "أنشئ مكوّنًا صغيرًا يقبل إدخال عنوان المهمة ويرسله إلى `TaskBoardComponent` عبر `output<string>()`.",
          en: "Add a small child input component emitting validated new task titles via `output<string>()`.",
        },
        hint: {
          ar: "امنع الإرسال إذا كان `title.trim().length < 2` ثم صفّر قيمة الإدخال بعد الإضافة.",
          en: "Guard against blank/short titles before emitting and clear the input after submit.",
        },
      },
    ],
    takeawaysAr: [
      "الجمع بين `signal()` و`computed()` و`input.required()` يمنحك تطبيقات Angular 19 نظيفة وسريعة.",
      "`@for` مع `track` مستقر (`task.id`) يحافظ على كفاءة DOM وهوية العناصر.",
      "`ChangeDetectionStrategy.OnPush` تعمل بتناغم ممتاز مع Signals منذ اليوم الأول.",
    ],
    takeawaysEn: [
      "`signal()`, `computed()`, and `input.required()` produce crisp, high-performance Angular 19 code.",
      "Using `@for` with stable `track task.id` preserves DOM identity and speed.",
      "`OnPush` pairs naturally with Signals for fine-grained updates.",
    ],
    glossary: [
      {
        term: "`OnPush`",
        definition: {
          ar: "استراتيجية كشف تغيير تُعيد فحص المكوّن فقط عند تغيّر Inputs أو إطلاق حدث أو تحديث Signal مقروء في قالبه.",
          en: "A change-detection strategy checking a component only when inputs change, events fire, or tracked signals update.",
        },
      },
    ],
    code: `import {
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
  output,
  signal,
} from "@angular/core";

export type Task = { id: string; title: string; done: boolean };
type Filter = "all" | "active" | "done";

@Component({
  selector: "app-task-item",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <li>
      <span>{{ task().done ? "✓ " : "" }}{{ task().title }}</span>
      <button type="button" (click)="toggled.emit(task().id)">
        {{ task().done ? "تراجع" : "إنجاز" }}
      </button>
      <button type="button" (click)="removed.emit(task().id)">حذف</button>
    </li>
  \`,
})
export class TaskItemComponent {
  readonly task = input.required<Task>();
  readonly toggled = output<string>();
  readonly removed = output<string>();
}

@Component({
  selector: "app-task-board",
  imports: [TaskItemComponent],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section dir="rtl">
      <h1>مدير المهام (Angular 19)</h1>
      <p aria-live="polite">
        {{ tasks().length }} مهام • {{ doneCount() }} مكتملة
      </p>

      <div role="group" aria-label="تصفية المهام">
        @for (option of filters; track option) {
          <button
            type="button"
            [attr.aria-pressed]="filter() === option"
            (click)="filter.set(option)"
          >
            {{ option === "all" ? "الكل" : option === "active" ? "النشطة" : "المكتملة" }}
          </button>
        }
      </div>

      <ul>
        @for (task of visibleTasks(); track task.id) {
          <app-task-item
            [task]="task"
            (toggled)="toggleTask($event)"
            (removed)="removeTask($event)"
          />
        } @empty {
          <li>لا توجد مهام مطابقة حاليًا.</li>
        }
      </ul>
    </section>
  \`,
})
export class TaskBoardComponent {
  readonly filters: readonly Filter[] = ["all", "active", "done"];
  readonly filter = signal<Filter>("all");
  readonly tasks = signal<Task[]>([
    { id: "t-1", title: "إتقان Standalone Components", done: true },
    { id: "t-2", title: "استخدام Signals وcomputed()", done: false },
  ]);

  readonly doneCount = computed(
    () => this.tasks().filter((t) => t.done).length,
  );
  readonly visibleTasks = computed(() => {
    const mode = this.filter();
    return this.tasks().filter((t) =>
      mode === "active" ? !t.done : mode === "done" ? t.done : true,
    );
  });

  toggleTask(id: string): void {
    this.tasks.update((list) =>
      list.map((t) => (t.id === id ? { ...t, done: !t.done } : t)),
    );
  }

  removeTask(id: string): void {
    this.tasks.update((list) => list.filter((t) => t.id !== id));
  }
}`,
    quiz: [
      {
        questionAr:
          "لماذا استخدمنا `track task.id` في `@for (task of visibleTasks(); track task.id)`؟",
        questionEn: "Why pass `track task.id` to `@for`?",
        optionsAr: [
          "لترتيب المهام أبجديًا تلقائيًا",
          "لتحديد هوية كل عنصر بكفاءة وتجنّب إعادة بناء DOM غير الضرورية",
          "لإخفاء المهام المكتملة",
          "لتحويل Signal إلى Observable",
        ],
        optionsEn: [
          "To sort tasks alphabetically",
          "To identify each item stably and avoid unnecessary DOM re-creation",
          "To hide completed tasks",
          "To convert a Signal into an Observable",
        ],
        answer: 1,
        explanationAr:
          "`track` إلزامية في `@for` الحديثة ليعرف Angular أي عنصر DOM يقابل كل سجل بدقة.",
        explanationEn:
          "`track` is required in modern `@for` blocks so Angular maps DOM nodes accurately to items.",
      },
      {
        questionAr: "متى يعرض Angular محتوى كتلة `@empty`؟",
        questionEn:
          "When does Angular render the `@empty` block following `@for`?",
        optionsAr: [
          "عند حدوث خطأ في الخادم",
          "عند إغلاق الصفحة",
          "عندما تكون القائمة الممرَّرة إلى `@for` فارغة (صفر عناصر)",
          "عند النقر المزدوج على القائمة",
        ],
        optionsEn: [
          "When an HTTP error occurs",
          "When leaving the route",
          "When the collection iterated by `@for` has zero items",
          "On double-click",
        ],
        answer: 2,
        explanationAr:
          "تُغني `@empty` عن كتابة `@if (items.length === 0)` إضافية حول كل حلقة.",
        explanationEn:
          "`@empty` replaces extra `@if (list.length === 0)` boilerplate cleanly.",
      },
      {
        questionAr:
          "كيف نحدّث مصفوفة داخل `signal()` بطريقة صحيحة في Angular 19؟",
        questionEn:
          "How should you update an array stored inside a `signal()`?",
        optionsAr: [
          "`this.tasks.update((list) => [...list, newTask])`",
          "`this.tasks().push(newTask)`",
          "`delete this.tasks()[0]`",
          "`this.tasks = [newTask]`",
        ],
        optionsEn: [
          "`this.tasks.update((list) => [...list, newTask])`",
          "`this.tasks().push(newTask)`",
          "`delete this.tasks()[0]`",
          "`this.tasks = [newTask]`",
        ],
        answer: 0,
        explanationAr:
          "إنشاء مرجع مصفوفة جديد عبر `update()` يضمن إشعار جميع `computed()` والقالب فورًا.",
        explanationEn:
          "Returning a new array reference via `update()` reliably notifies dependent signals and templates.",
      },
      {
        questionAr:
          "ما ميزة `input.required<Task>()` مقارنة بـ`@Input()` التقليدية؟",
        questionEn:
          "What advantage does `input.required<Task>()` offer over legacy `@Input()`?",
        optionsAr: [
          "تلغي حاجة TypeScript",
          "تخزّن القيمة في `localStorage`",
          "تمنع استخدام `output()`",
          "تفرض تمرير الخاصية وقت الترجمة وتوفّر Signal تفاعلية مدمجة",
        ],
        optionsEn: [
          "Disables TypeScript checks",
          "Persists values in `localStorage`",
          "Replaces `output()`",
          "Enforces required binding at compile time and exposes a reactive Signal",
        ],
        answer: 3,
        explanationAr:
          "`input.required()` تعطي أمان أنواع صارمًا وتتفاعل مباشرةً مع `computed()` و`OnPush`.",
        explanationEn:
          "`input.required()` guarantees the prop is bound and integrates seamlessly with `computed()` and `OnPush`.",
      },
    ],
  },
];
