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
      {
        title: {
          ar: "تطبيق عملي خطوة بخطوة: أنبوب أسعار وتوجيه تمييز في صفحة واحدة",
          en: "Hands-on step by step: a price pipe and a highlight directive on one page",
        },
        paragraphs: {
          ar: [
            "لنبنِ المثال من الصفر. تخيّل متجرًا صغيرًا يعرض أسعارًا بالريال، ونريد في القالب أن تظهر «١٢٠ ر.س» بدل الرقم الخام 120، دون أن نغيّر الرقم نفسه في البيانات لأننا نحتاجه في الحسابات. هنا يأتي دور الأنبوب (Pipe): دالة صغيرة تأخذ قيمة وتعيد نصًا للعرض فقط. السطر الأول في الكود يستورد Pipe وPipeTransform من Angular، والسطر الثاني يعرّف اسم الأنبوب sarPrice الذي سنستعمله في القالب، ثم دالة transform تستقبل الرقم وتعيد النص المنسّق. لاحظ أننا لم نلمس البيانات الأصلية إطلاقًا؛ التنسيق حدث لحظة العرض فقط، وهذا هو الفصل الصحيح بين البيانات وشكلها.",
            "الآن التوجيه (Directive): نريد أن يتوهّج أي حقل إدخال عندما ينقر فيه المستخدم، في كل نماذج الموقع، دون تكرار كود في كل مكوّن. التوجيه السِّمتي (Attribute Directive) يُلصق بعنصر موجود ويضيف له سلوكًا. في الكود نعرّف محدِّدًا (Selector) اسمه [appHighlight] بين قوسين مربعين، ومعناه: أي عنصر يحمل هذه السمة. وداخل host نربط حدث التركيز focus بتغيير لون الخلفية، وحدث فقدان التركيز blur بإعادته. كلمة host تعني العنصر المضيف نفسه الذي أُلصق به التوجيه، والربط التصريحي هنا يغني عن كتابة مستمعات يدوية متناثرة.",
            "جرّب بنفسك بترتيب صارم: أولًا ضع الأنبوب على سعر واحد وشاهد النتيجة، ثم غيّر الرقم في البيانات وتأكد أن النص يتحدّث وحده، ثم ألصق التوجيه بحقلين مختلفين وانقر بينهما. الخطأ الأشهر عند المبتدئين هو وضع منطق حسابي داخل الأنبوب، كحساب خصم أو ضريبة؛ الأنبوب للعرض فقط، والحساب مكانه المكوّن أو الخدمة حتى يمكن اختباره. والخطأ الثاني كتابة توجيه يغيّر بنية الصفحة بإضافة عناصر وحذفها؛ هذا عمل التوجيهات البنيوية مثل @if، أما السِّمتي فيغيّر مظهر العنصر وسلوكه فقط.",
          ],
          en: [
            "Let us build the example from zero. Imagine a small shop showing prices in riyals: in the template we want '120 SAR' instead of the raw number 120, without changing the number itself because calculations need it. That is the pipe's job: a small function that takes a value and returns display text only. The first line imports Pipe and PipeTransform from Angular, the second declares the pipe name sarPrice used in the template, and transform receives the number and returns the formatted text. Notice the original data is never touched; formatting happens at display time, which is the correct separation between data and its appearance.",
            "Now the directive: we want any input field to glow when the user clicks into it, across every form on the site, without repeating code in each component. An attribute directive attaches to an existing element and adds behavior. In the code we declare a selector [appHighlight] in square brackets, meaning any element carrying that attribute. Inside host we bind the focus event to a background change and blur to restoring it. The word host means the very element the directive is attached to, and this declarative binding replaces scattered manual listeners.",
            "Try it in strict order: first put the pipe on one price and watch the result, then change the number in the data and confirm the text updates by itself, then attach the directive to two different fields and click between them. The most common beginner mistake is putting calculations inside a pipe, such as a discount or tax; a pipe is for display only, and calculations belong in the component or service where they can be tested. The second mistake is writing a directive that changes page structure by adding or removing elements; that is the job of structural directives like @if, while an attribute directive only changes an element's appearance and behavior.",
          ],
        },
        code: {
          language: "TypeScript",
          snippet: "import { Directive, Pipe, type PipeTransform } from \"@angular/core\";\n\n@Pipe({ name: \"sarPrice\" })\nexport class SarPricePipe implements PipeTransform {\n  transform(value: number): string {\n    return `${value.toLocaleString(\"ar-SA\")} ر.س`;\n  }\n}\n\n@Directive({\n  selector: \"[appHighlight]\",\n  host: {\n    \"(focus)\": \"onFocus()\",\n    \"(blur)\": \"onBlur()\",\n    \"[style.background]\": \"bg\",\n  },\n})\nexport class HighlightDirective {\n  bg = \"\";\n  onFocus() { this.bg = \"#fff7d6\"; }\n  onBlur() { this.bg = \"\"; }\n}\n// template: <p>{{ 120 | sarPrice }}</p>  <input appHighlight>",
          explanation: {
            ar: "الأنبوب يحوّل 120 إلى نص منسّق دون تغيير الرقم، والتوجيه يربط التركيز وفقدانه بلون خلفية العنصر المضيف نفسه عبر host، فيعمل على أي حقل يُلصق به.",
            en: "The pipe turns 120 into formatted text without changing the number, and the directive binds focus and blur to the host element's own background via host, so it works on any field it is attached to.",
          },
          expectedOutput: "{{ 120 | sarPrice }} → ١٢٠ ر.س\nclick into the input → background #fff7d6\nclick away → background restored",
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
      {
        title: {
          ar: "خطة بناء المشروع يومًا بيوم: من مكوّن فارغ إلى مدير مهام يعمل",
          en: "Day-by-day build plan: from an empty component to a working task manager",
        },
        paragraphs: {
          ar: [
            "أكبر خطأ في المشاريع الأولى هو كتابة كل شيء دفعة واحدة ثم مطاردة الأخطاء. ابْنِ مدير المهام على أربع خطوات صغيرة، وكل خطوة يجب أن تعمل في المتصفح قبل التي بعدها. الخطوة الأولى: مكوّن اللوحة TaskBoardComponent يعرض قائمة ثابتة من مهمتين مكتوبتين يدويًا بـ@for، فقط لتتأكد أن العرض والتكرار يعملان. الخطوة الثانية: انقل المهام إلى إشارة (Signal) اسمها tasks، وأضف حقل إدخال وزر إضافة؛ عند النقر تُنشأ مهمة جديدة وتُضاف بنسخة جديدة من المصفوفة لا بتعديل القديمة، لأن الإشارات تلاحظ التغيير عندما يتبدّل المرجع.",
            "الخطوة الثالثة: استخرج مكوّن الابن TaskItemComponent الذي يستقبل مهمة واحدة عبر input.required ويُصدر حدثين عبر output: إتمام وحذف. الابن لا يملك البيانات ولا يعدّلها؛ يعرض فقط ويُعلم الأب، والأب وحده يحدّث الإشارة. هذا الاتجاه الواحد للبيانات (من الأب للابن نزولًا، والأحداث صعودًا) هو ما يجعل تتبّع أي خطأ سهلًا: إن ظهرت مهمة خاطئة فابحث في الأب لا في الابن. الخطوة الرابعة: أضف مرشّحًا (الكل، المفتوحة، المنجزة) وعدّادًا مشتقًا بـcomputed، وحالة الفراغ بـ@empty عندما لا توجد مهام مطابقة.",
            "قبل التسليم نفّذ قائمة الفحص هذه حرفيًا: أضف مهمة بعنوان فارغ ويجب أن تُرفض، أتمّ مهمة وتأكد أن العدّاد تغيّر فورًا دون تحديث الصفحة، احذف كل المهام وشاهد رسالة الفراغ، ثم تنقّل بلوحة المفاتيح وحدها بمفتاح Tab وتأكد أن كل زر يمكن الوصول إليه وأن حالة الإتمام تُقرأ عبر aria-pressed. إن فشل بند واحد فلا تنتقل للوحدة الثانية؛ الخدمات والنماذج هناك تُبنى على هذه الأساسات، وأي ثغرة هنا ستتضاعف لاحقًا. صوّر النتيجة واكتب سطرين: ما الذي كان أصعب؟ وما الذي ستعيد كتابته بشكل مختلف؟",
          ],
          en: [
            "The biggest mistake in first projects is writing everything at once and then chasing errors. Build the task manager in four small steps, each working in the browser before the next. Step one: the board component TaskBoardComponent renders a fixed list of two hand-written tasks with @for, just to prove rendering and repetition work. Step two: move tasks into a signal named tasks, add an input and an add button; on click a new task is created and appended as a new array copy rather than mutating the old one, because signals notice change when the reference changes.",
            "Step three: extract the child TaskItemComponent, which receives one task via input.required and emits two events via output: complete and delete. The child owns no data and mutates nothing; it only displays and notifies the parent, and the parent alone updates the signal. This one-way data flow (data down from parent to child, events up) is what makes any bug easy to trace: if a wrong task appears, look in the parent, not the child. Step four: add a filter (all, open, done), a derived counter with computed, and the empty state with @empty when no tasks match.",
            "Before submitting, run this checklist literally: add a task with an empty title and it must be rejected, complete a task and confirm the counter changes instantly without a page refresh, delete all tasks and see the empty message, then navigate with the keyboard alone using Tab and confirm every button is reachable and the completed state is announced via aria-pressed. If one item fails, do not move to unit two; services and forms there build on these foundations, and any gap here multiplies later. Screenshot the result and write two lines: what was hardest, and what would you rewrite differently?",
          ],
        },
        code: {
          language: "TypeScript",
          snippet: "import { Component, computed, signal } from \"@angular/core\";\n\ninterface Task { id: number; title: string; done: boolean; }\n\n@Component({\n  selector: \"app-task-board\",\n  template: `\n    <input #box placeholder=\"مهمة جديدة\">\n    <button (click)=\"add(box.value); box.value=''\">إضافة</button>\n    @for (task of tasks(); track task.id) {\n      <p>{{ task.done ? \"✓\" : \"○\" }} {{ task.title }}</p>\n    } @empty { <p>لا مهام بعد</p> }\n    <p>المنجزة: {{ doneCount() }} من {{ tasks().length }}</p>`,\n})\nexport class TaskBoardComponent {\n  tasks = signal<Task[]>([]);\n  doneCount = computed(() => this.tasks().filter(t => t.done).length);\n  private nextId = 1;\n  add(title: string) {\n    const clean = title.trim();\n    if (!clean) return;\n    this.tasks.update(list => [...list, { id: this.nextId++, title: clean, done: false }]);\n  }\n}",
          explanation: {
            ar: "الإشارة tasks تحمل القائمة، وcomputed يشتق العدّاد تلقائيًا، ودالة add ترفض العنوان الفارغ وتضيف بنسخة جديدة من المصفوفة عبر update وانتشار العناصر، فيتحدّث العرض وحده.",
            en: "The tasks signal holds the list, computed derives the counter automatically, and add rejects an empty title and appends via update with array spread, so the view refreshes by itself.",
          },
          expectedOutput: "initially → لا مهام بعد / المنجزة: 0 من 0\nadd \"مراجعة الدرس\" → ○ مراجعة الدرس / المنجزة: 0 من 1\nadd \"   \" → nothing changes (rejected)",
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
