import type { CourseLesson } from "@/data/course-types";

export const angularUnit1Part2: CourseLesson[] = [
  {
    slug: "angular-signals-reactivity",
    titleAr:
      "الإشارات والتفاعلية الدقيقة في Angular: `signal()` و`computed()` و`effect()` و`linkedSignal()`",
    titleEn:
      "Signals and fine-grained reactivity in Angular: `signal()`, `computed()`, `effect()`, and `linkedSignal()`",
    summaryAr:
      "فهم نموذج التفاعلية الدقيقة في Angular 19 باستخدام الإشارات (`Signals`): إنشاء الحالة القابلة للكتابة عبر `signal()` وتحديثها بـ`set()` و`update()`، بناء القيم المشتقّة الكسولة والمحفوظة مؤقتًا بـ`computed()`، استخدام `effect()` للآثار الجانبية بأمان وتجنّب مزامنة الحالة كنمط مضاد، التعرف على `linkedSignal()` الجديدة في Angular 19، وكيف تمهّد الإشارات الطريق إلى اكتشاف التغييرات دون `zone.js` (`zoneless`).",
    summaryEn:
      "Understanding fine-grained reactivity in Angular 19 with Signals: creating writable state via `signal()` and updating it with `set()` and `update()`, deriving lazy memoized values with `computed()`, using `effect()` safely for side effects while avoiding state-sync antipatterns, adopting Angular 19's `linkedSignal()`, and how Signals pave the way toward zoneless change detection.",
    duration: "100 دقيقة",
    source: "https://angular.dev/guide/signals",
    prerequisitesAr: [
      "أساسيات Angular 19: المكوّنات المستقلة (`standalone components`) وبنية القوالب الحديثة (`@if` و`@for`).",
      "إتقان أساسيات TypeScript والأنواع العامة (`generics`) والعمليات غير المتبدّلة على المصفوفات والكائنات.",
    ],
    prerequisitesEn: [
      "Angular 19 basics: standalone components and built-in control flow (`@if`, `@for`).",
      "Comfort with TypeScript generics and immutable array/object updates.",
    ],
    objectivesAr: [
      "إنشاء وقراءة وتحديث الإشارات القابلة للكتابة باستخدام `signal()` و`set()` و`update()` مع الحفاظ على ثبات المراجع (`immutability`).",
      "بناء قيم مشتقّة كسولة ومحفوظة مؤقتًا باستخدام `computed()` وفهم تتبّع التبعيات الديناميكي.",
      "تمييز الاستخدامات الصحيحة لـ`effect()` (مثل التخزين المحلي والتسجيل) وتجنّب مزامنة الحالة عبره، وتنظيف الآثار بـ`onCleanup`.",
      "استخدام `linkedSignal()` في Angular 19 للحالة المشتقّة القابلة للتعديل، وفهم دور الإشارات في الانتقال نحو `zoneless change detection`.",
    ],
    objectivesEn: [
      "Create, read, and update writable signals with `signal()`, `set()`, and `update()` while keeping object/array references immutable.",
      "Build lazy, memoized derived state using `computed()` and understand dynamic dependency tracking.",
      "Apply `effect()` strictly for side effects (logging, storage, DOM sync) with `onCleanup`, avoiding state-sync antipatterns.",
      "Use Angular 19's `linkedSignal()` for writable derived state and explain how Signals enable zoneless change detection.",
    ],
    explanationAr: [
      "الإشارات نموذج تفاعلية دقيقة: حالة قابلة للكتابة بـ`signal()`، وقيم مشتقة كسولة محفوظة بـ`computed()`، وآثار جانبية بـ`effect()` للخارج فقط لا لمزامنة حالة بحالة، و`linkedSignal()` لحالة قابلة للكتابة تتبع مصدرًا.",
      "القاعدة الذهبية: اشتقّ بـ`computed` كل ما يمكن اشتقاقه، ولا تخزّن نسخة ثانية من الحقيقة. بهذا تقل دورات كشف التغير ويصبح تدفق البيانات قابلًا للتتبع من المصدر إلى القالب.",
    ],
    explanationEn: [
      "Signals are a fine-grained reactivity model: writable state with `signal()`, lazy cached derived values with `computed()`, side effects with `effect()` for the outside world only — never state-to-state synchronization — and `linkedSignal()` for writable state tracking a source.",
      "The golden rule: derive with `computed` everything derivable, and never store a second copy of the truth. Change-detection cycles shrink and data flow becomes traceable from source to template.",
    ],
    sections: [
      {
        title: {
          ar: "الإشارات القابلة للكتابة: `signal()` و`set()` و`update()`",
          en: "Writable signals: `signal()`, `set()`, and `update()`",
        },
        paragraphs: {
          ar: [
            "الإشارة (**Signal**) في Angular هي غلاف تفاعلي حول قيمة يُبلِغ المستهلكين المهتمين (القوالب، أو `computed()`، أو `effect()`) كلما تغيّرت تلك القيمة. بدلًا من أن يخمّن الإطار أي جزء من التطبيق ربما تغيّر بعد كل حدث غير متزامن، تمنحه الإشارة **رسمًا بيانيًا دقيقًا للتبعيات (`fine-grained dependency graph`)** يربط القيمة مباشرةً بمكان عرضها.",
            "لإنشاء حالة قابلة للكتابة نستخدم الدالة **`signal(initialValue)`**، ونقرأ قيمتها دائمًا عبر استدعائها كدالة: **`count()`**. أما التعديل فيتم بطريقتين: **`set(newValue)`** لاستبدال القيمة مباشرةً، أو **`update(current => next)`** لحساب القيمة الجديدة اعتمادًا على القيمة السابقة. وعندما تريد مشاركة الإشارة مع مستهلكين آخرين دون السماح لهم بتعديلها، استدعِ **`asReadonly()`**.",
            "تستخدم الإشارات افتراضيًا المقارنة المرجعية (`Object.is`) لتحديد ما إذا كانت القيمة قد تغيّرت فعلًا. لذلك، عند تخزين كائن أو مصفوفة داخل إشارة، يجب دائمًا إنشاء مرجع جديد (مثل `...` أو `map` أو `filter`) داخل `update()`؛ لأن التعديل المباشر في المكان نفسه لن يُطلق إشعارًا بالتغيير. ويمكنك أيضًا تمرير دالة مساواة مخصّصة عبر الخيار `{ equal }` إذا لزم الأمر.",
          ],
          en: [
            "A **Signal** in Angular is a reactive wrapper around a value that notifies interested consumers (templates, `computed()`, or `effect()`) whenever that value changes. Instead of guessing which parts of the application might have changed after an async event, Angular gets a **fine-grained dependency graph** connecting each piece of state directly to where it is read.",
            "Create writable state with **`signal(initialValue)`** and always read its current value by calling it as a function: **`count()`**. Update it using **`set(newValue)`** to replace the value directly, or **`update(current => next)`** to compute the next value from the previous one. When exposing state to other components or consumers without granting write access, return **`asReadonly()`**.",
            "By default, signals compare values using **`Object.is`** (reference equality for objects and arrays). Always return a new reference (using spread syntax, `map`, or `filter`) inside `update()`—mutating an object or array in place will not notify consumers. You can optionally pass a custom `{ equal }` comparator function to `signal()` when deep or domain-specific equality is needed.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { signal } from "@angular/core";

export interface LessonFilter {
  query: string;
  onlyBookmarked: boolean;
}

const _count = signal(0);
// عرض للقراءة فقط خارج الصنف أو الخدمة المالكة
export const count = _count.asReadonly();

_count.set(1);
_count.update((current) => current + 1); // 2

const filter = signal<LessonFilter>({
  query: "",
  onlyBookmarked: false,
});

// أعد دائمًا مرجع كائن جديد ليلتقط Object.is التغيير
filter.update((current) => ({
  ...current,
  query: "signals",
}));`,
          expectedOutput: "count() → 2\nfilter() → { query: \"signals\", onlyBookmarked: false }",
          explanation: {
            ar: "نستدعي الإشارة كدالة `count()` لقراءتها، ونمرّر مرجع كائن جديد داخل `update()` لتنبيه المستهلكين، ونستخدم `asReadonly()` لحماية الحالة من التعديل الخارجي.",
            en: "Call the signal as a function (`count()`) to read it, return a fresh object reference in `update()` so consumers are notified, and expose `asReadonly()` to prevent external mutation.",
          },
        },
        table: {
          title: {
            ar: "مقارنة بين أنواع الإشارات الأساسية في Angular 19",
            en: "Comparison of core signal primitives in Angular 19",
          },
          headers: {
            ar: [
              "الدالة",
              "قابلة للكتابة؟",
              "طريقة التقييم",
              "الاستخدام الأنسب",
            ],
            en: ["API", "Writable?", "Evaluation", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "`signal()`",
                "نعم (`set`/`update`)",
                "قيمة مخزّنة مباشرةً",
                "الحالة الأساسية المحلية أو المشتركة",
              ],
              cellsEn: [
                "`signal()`",
                "Yes (`set`/`update`)",
                "Stored source value",
                "Primary local or shared state",
              ],
            },
            {
              cellsAr: [
                "`computed()`",
                "لا (للقراءة فقط)",
                "كسول ومحفوظ مؤقتًا (`lazy & memoized`)",
                "القيم المشتقّة النقية من إشارات أخرى",
              ],
              cellsEn: [
                "`computed()`",
                "No (read-only)",
                "Lazy and memoized",
                "Pure derived values from other signals",
              ],
            },
            {
              cellsAr: [
                "`linkedSignal()`",
                "نعم (`set`/`update`)",
                "يُعاد حسابه عند تغيّر المصدر",
                "اختيار افتراضي أو حالة مسودة مرتبطة بمصدر",
              ],
              cellsEn: [
                "`linkedSignal()`",
                "Yes (`set`/`update`)",
                "Recomputes when source changes",
                "Default selection or draft state tied to a source",
              ],
            },
            {
              cellsAr: [
                "`effect()`",
                "لا يُرجع قيمة",
                "أثر جانبي غير متزامن/مُجدوَل",
                "التسجيل، `localStorage`، مزامنة DOM أو Canvas",
              ],
              cellsEn: [
                "`effect()`",
                "Returns `EffectRef`",
                "Scheduled side effect",
                "Logging, `localStorage`, DOM/Canvas sync",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الإشارات المحسوبة: `computed()` (كسولة ومحفوظة مؤقتًا)",
          en: "Computed signals: `computed()` (lazy and memoized)",
        },
        paragraphs: {
          ar: [
            "تُنشئ **`computed(() => ...)`** إشارة مشتقّة للقراءة فقط تعتمد على إشارة واحدة أو أكثر. تتميّز بخاصيتين جوهريتين للأداء: التقييم **الكسول (`lazy`)** أي أن دالة الحساب لا تُنفَّذ إلا عند قراءة الإشارة المحسوبة فعليًا لأول مرة، و**الحفظ المؤقت (`memoized`)** أي أن النتيجة تُخزَّن وتُعاد مباشرةً طالما لم تتغيّر أي من التبعيات التي قُرئت داخلها.",
            "علاوة على ذلك، يتتبّع `computed()` التبعيات **ديناميكيًا** أثناء التنفيذ. فإذا احتوت الدالة على شرط `if (showDetails()) { return details(); }`، وكانت `showDetails()` تساوي `false`، فلن تُسجَّل `details()` كتبعية في هذه الجولة، وبالتالي لن يُعاد حساب القيمة إذا تغيّرت `details()` بينما التفاصيل مخفية. احرص دائمًا على إبقاء دالة `computed()` **نقية (`pure`)** دون آثار جانبية.",
          ],
          en: [
            "**`computed(() => ...)`** creates a read-only signal derived from one or more other signals. It has two key performance guarantees: **lazy evaluation** (the derivation callback does not run until the computed signal is actually read) and **memoization** (the cached value is reused on subsequent reads until one of its tracked dependencies changes).",
            "Dependency tracking is also **dynamic**. If your derivation runs `if (showDetails()) { return details(); }` and `showDetails()` is `false`, `details()` is never read and therefore not tracked for that evaluation—updates to `details()` will not recompute the signal while details are hidden. Keep `computed()` functions strictly **pure** with zero side effects.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { signal, computed } from "@angular/core";

const price = signal(120);
const quantity = signal(2);
const applyDiscount = signal(false);
const discountRate = signal(0.15);

// تتبع ديناميكي: لا يُتتبع discountRate إلا عند تفعيل الخصم
const total = computed(() => {
  const subtotal = price() * quantity();
  return applyDiscount() ? subtotal * (1 - discountRate()) : subtotal;
});

console.log(total()); // 240 (تغيير discountRate لن يعيد الحساب بعد)
discountRate.set(0.2); // يبقى المجموع مخزّنًا عند 240
applyDiscount.set(true);
console.log(total()); // 192 (الآن يُتتبع discountRate فعليًا)`,
          expectedOutput: "240\n192",
          explanation: {
            ar: "بفضل التتبّع الديناميكي، لا يؤدي تغيير `discountRate` إلى إعادة حساب `total` طالما أن `applyDiscount()` تساوي `false`.",
            en: "Thanks to dynamic dependency tracking, changing `discountRate` does not recompute `total` while `applyDiscount()` is `false`.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة ذهبية: `computed()` قبل `effect()`",
            en: "Rule of thumb: reach for `computed()` before `effect()`",
          },
          body: {
            ar: "إذا كانت القيمة يمكن حسابها مباشرةً من إشارات أخرى، فاستخدم `computed()` دائمًا. لا حاجة لتخزينها في إشارة منفصلة وتحديثها يدويًا.",
            en: "Whenever a value can be derived directly from existing signals, use `computed()`. Never duplicate it in a separate writable signal.",
          },
        },
      },
      {
        title: {
          ar: "الآثار الجانبية (`effect()`) وتجنّب مزامنة الحالة",
          en: "Side effects (`effect()`) and avoiding state-sync antipatterns",
        },
        paragraphs: {
          ar: [
            "الدالة **`effect(() => ...)`** مخصّصة لتشغيل **آثار جانبية** كلما تغيّرت إحدى الإشارات التي تقرؤها داخلها، مثل حفظ التفضيلات في `localStorage`، أو إرسال سجل تحليلات، أو رسم عنصر `<canvas>`، أو مزامنة مكتبة DOM خارجية. يعمل الـ`effect` داخل **سياق الحقن (`injection context`)** مثل `constructor` في المكوّن، ويُدمَّر تلقائيًا عند تدمير المكوّن لمنع تسرّب الذاكرة.",
            "إذا أطلق الـ`effect` عملية مؤجّلة مثل `setTimeout` أو مستمع أحداث، يمكنك تمرير دالة التنظيف عبر المعامل **`onCleanup`**، حيث يستدعيها Angular تلقائيًا قبل إعادة تشغيل الـ`effect` التالي وعند تدمير المكوّن. في **Angular 19**، لم يعد مطلوبًا تمرير `{ allowSignalWrites: true }` للسماح بكتابة إشارات داخل `effect()`، لكن **توثيق `angular.dev` يشدّد على أن استخدام `effect()` لمزامنة إشارة مع أخرى يظل نمطًا مضادًا (`antipattern`)** لأنه يخلق جولات تحديث متتالية ويصعّب تتبّع مصدر الحقيقة الحقيقي.",
          ],
          en: [
            "**`effect(() => ...)`** runs a **side effect** whenever any signal read inside it changes—ideal for persisting preferences to `localStorage`, logging analytics, rendering to a `<canvas>`, or syncing with a third-party DOM library. By default, `effect()` must run inside an **injection context** (such as a component `constructor`), and Angular automatically destroys it when the component is destroyed.",
            "When an effect schedules async work like `setTimeout` or attaches a listener, register a teardown callback via **`onCleanup`**, which runs before the next execution and on destroy. In **Angular 19**, the old `{ allowSignalWrites: true }` flag is no longer required, yet **`angular.dev` still cautions that using `effect()` to copy or synchronize state between signals is an antipattern** that causes extra change-detection cycles and obscures the single source of truth.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { Component, effect, signal } from "@angular/core";

@Component({
  selector: "app-search-box",
  template: \`
    <input
      type="search"
      [value]="query()"
      (input)="onInput($event)"
      placeholder="ابحث في الدروس..."
    />
  \`,
})
export class SearchBoxComponent {
  readonly query = signal("");

  constructor() {
    effect((onCleanup) => {
      const value = this.query();
      const timer = setTimeout(() => {
        localStorage.setItem("last-search", value);
      }, 300);

      // إلغاء المؤقّت المعلّق عند تغيّر البحث مجددًا أو إزالة المكوّن
      onCleanup(() => clearTimeout(timer));
    });
  }

  onInput(event: Event): void {
    const input = event.target as HTMLInputElement;
    this.query.set(input.value);
  }
}`,
          expectedOutput: "[يظهر] حقل بحث «ابحث في الدروس...»\nبعد 300ms من التوقف عن الكتابة يُحفظ النص في localStorage بمفتاح last-search",
          explanation: {
            ar: "نستخدم `effect()` هنا لأثر جانبي حقيقي (الحفظ في `localStorage`)، مع `onCleanup` لإلغاء المؤقّت السابق قبل كل تنفيذ جديد أو عند إزالة المكوّن.",
            en: "Here `effect()` handles a legitimate side effect (persisting to `localStorage`), and `onCleanup` cancels the previous timer before each re-run or component teardown.",
          },
        },
      },
      {
        title: {
          ar: "الجديد في Angular 19: `linkedSignal()` للحالة المشتقّة القابلة للتعديل",
          en: "New in Angular 19: `linkedSignal()` for writable derived state",
        },
        paragraphs: {
          ar: [
            "في سيناريوهات كثيرة تريد قيمة تبدأ **مشتقّة من مصدر** (مثل أول عنصر في قائمة خيارات)، ولكن **يمكن للمستخدم تعديلها يدويًا** لاحقًا؛ وعندما تتغيّر القائمة المصدرية نفسها يجب أن تعود القيمة للانضباط معها. قبل Angular 19 كان المطورون يلجأون إلى `effect()` لتحقيق ذلك.",
            "قدّمت Angular 19 الدالة **`linkedSignal()`** (في مرحلة developer preview في v19.0، واستُقرّت في الإصدارات اللاحقة) لحل هذه المشكلة بأسلوب تصريحي نقي. تدعم الصيغة المختصرة `linkedSignal(() => options()[0])`، والصيغة المتقدّمة باستخدام `{ source, computation }` التي تمنحك **`previous`** للاحتفاظ بالاختيار السابق إذا كان لا يزال موجودًا ضمن القائمة الجديدة!",
          ],
          en: [
            "A common UI problem is state that is **initialized from a source signal** (like the first item in a list), **editable by the user** afterward, and **reset when the source changes**. Before Angular 19, developers often fell back to `effect()` to keep that state in sync.",
            "Angular 19 introduced **`linkedSignal()`** (developer preview in v19.0) to express this cleanly and declaratively. You can use the shorthand `linkedSignal(() => options()[0])` or the object form `{ source, computation }`, which exposes **`previous`** so you can preserve the user's selection if it is still valid in the new source list.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { linkedSignal, signal } from "@angular/core";

const courses = signal(["Angular", "React", "Django"]);

// إشارة قابلة للكتابة تحتفظ بالاختيار السابق إن بقي موجودًا
const selectedCourse = linkedSignal<string[], string>({
  source: courses,
  computation: (newList, previous) => {
    const prevValue = previous?.value;
    if (prevValue && newList.includes(prevValue)) {
      return prevValue;
    }
    return newList[0] ?? "";
  },
});

console.log(selectedCourse()); // "Angular"
selectedCourse.set("React");   // المستخدم يغيّر يدويًا ← React
courses.set(["React", "TypeScript"]); // React ما زالت في القائمة ← تبقى React
courses.set(["PostgreSQL", "Docker"]); // اختفت React ← تعود إلى PostgreSQL`,
          expectedOutput: "\"Angular\"\n(بعد الاختيار اليدوي وتغيّر القائمة مع بقاء React) \"React\"\n(بعد اختفاء React من القائمة) \"PostgreSQL\"",
          explanation: {
            ar: "`linkedSignal()` تلغي الحاجة إلى `effect()` لمزامنة الاختيار الافتراضي مع القائمة المصدرية، وتدعم التعديل المباشر عبر `.set()` و`.update()`.",
            en: "`linkedSignal()` eliminates `effect()` for syncing a default selection with a source list while remaining fully writable with `.set()` and `.update()`.",
          },
        },
      },
      {
        title: {
          ar: "الطريق نحو اكتشاف التغييرات دون `zone.js` (`Zoneless`)",
          en: "The path toward zoneless change detection",
        },
        paragraphs: {
          ar: [
            "تاريخيًا اعتمد Angular على مكتبة **`zone.js`** لاعتراض جميع الأحداث غير المتزامنة (`click`, `setTimeout`, `fetch`) ثم فحص شجرة المكوّنات بالكامل تقريبًا بحثًا عن تغييرات. هذا الأسلوب كان مريحًا لكنه يزيد حجم الحزمة (`bundle`) ويصعّب تتبّع الأداء وتنفيذ التحديثات بدقة.",
            "مع الإشارات (`Signals`) واستراتيجية **`ChangeDetectionStrategy.OnPush`**، يعرف Angular **بالضبط** أي مكوّن يقرأ الإشارة المتغيّرة، فيعيد عرض ما يلزم فقط. وفي Angular 19 يمكنك تفعيل الوضع التجريبي دون `zone.js` عبر **`provideExperimentalZonelessChangeDetection()`** في `bootstrapApplication`. وحتى إن بقيت على `zone.js` حاليًا، فإن الاعتماد على الإشارات و`OnPush` هو أفضل إعداد للمستقبل دون أي تكلفة إضافية.",
          ],
          en: [
            "Historically, Angular relied on **`zone.js`** to monkey-patch browser async APIs (`click`, `setTimeout`, `fetch`) and trigger broad component-tree checks afterward. While convenient, `zone.js` adds bundle overhead, complicates debugging, and runs unnecessary checks.",
            "With Signals and **`ChangeDetectionStrategy.OnPush`**, Angular knows **exactly** which view reads a changed signal and updates only what needs updating. Angular 19 ships **`provideExperimentalZonelessChangeDetection()`** for apps ready to drop `zone.js`. Even if your app still uses `zone.js`, authoring components with Signals and `OnPush` makes them zoneless-ready with zero extra boilerplate.",
          ],
        },
        table: {
          title: {
            ar: "تطوّر استراتيجية اكتشاف التغييرات في Angular",
            en: "Evolution of change detection in Angular",
          },
          headers: {
            ar: ["الوضع", "يعتمد على `zone.js`؟", "نطاق الفحص", "التوصية"],
            en: ["Mode", "Needs `zone.js`?", "Check scope", "Recommendation"],
          },
          rows: [
            {
              cellsAr: [
                "`Default` (التقليدي)",
                "نعم",
                "فحص معظم الشجرة بعد كل حدث غير متزامن",
                "مناسب فقط للتطبيقات القديمة",
              ],
              cellsEn: [
                "`Default` (legacy)",
                "Yes",
                "Checks most of the tree after every async event",
                "Legacy apps only",
              ],
            },
            {
              cellsAr: [
                "`OnPush` + `Signals`",
                "اختياريًا (يعمل معهما)",
                "المكوّنات التي تغيّرت إشاراتها أو مدخلاتها فقط",
                "أفضل ممارسة حالية في Angular 19",
              ],
              cellsEn: [
                "`OnPush` + `Signals`",
                "Optional (works with both)",
                "Only views with changed signals/inputs",
                "Recommended Angular 19 default",
              ],
            },
            {
              cellsAr: [
                "`Zoneless` (تجريبي في v19)",
                "لا",
                "تحديثات دقيقة مدفوعة بالإشارات والأحداث و`async` pipe",
                "مناسب للمشاريع الجديدة والجاهزة للإشارات",
              ],
              cellsEn: [
                "`Zoneless` (experimental in v19)",
                "No",
                "Fine-grained updates driven by signals, events, and `async` pipe",
                "Great for signal-first greenfield apps",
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
          ar: "تعديل الكائن أو المصفوفة في المكان داخل إشارة",
          en: "Mutating an object or array in place inside a signal",
        },
        body: {
          ar: "كتابة `items().push(newItem)` أو `user().name = 'Ali'` لا تنشئ مرجعًا جديدًا؛ لذا ترى المقارنة المرجعية `Object.is` أن القيمة لم تتغيّر ولا تعيد عرض القالب. استخدم `update(list => [...list, newItem])` دائمًا.",
          en: "Calling `items().push(newItem)` or `user().name = 'Ali'` keeps the same object reference, so `Object.is` reports no change and skips updates. Always return a new reference inside `update()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان الأقواس `()` عند قراءة الإشارة",
          en: "Forgetting parentheses `()` when reading a signal",
        },
        body: {
          ar: "الإشارة دالة قراءة. كتابة `{{ count }}` بدلًا من `{{ count() }}` في القالب ستعرض دالة JavaScript أو تسبّب خطأ منطقيًا في الشروط مثل `@if (isOpen)` التي تكون دائمًا `true` لأن مرجع الدالة قيمة حقيقية (`truthy`).",
          en: "Signals are getter functions. Writing `{{ count }}` instead of `{{ count() }}` renders the function itself, and `@if (isOpen)` is always truthy because a function reference is always truthy.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `effect()` لمزامنة حالتين",
          en: "Using `effect()` to synchronize two signals",
        },
        body: {
          ar: "تجنّب كتابة `effect(() => this.fullName.set(this.first() + ' ' + this.last()))`. هذا يضيف دورات تحديث غير ضرورية؛ استبدله بـ`computed()` للقيم للقراءة فقط أو `linkedSignal()` للقيم القابلة للتعديل.",
          en: "Avoid `effect(() => this.fullName.set(this.first() + ' ' + this.last()))`. It triggers extra update cycles and hides data flow—use `computed()` for read-only derivations or `linkedSignal()` when the derived value must be writable.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: سلة دورات مع حسابات مشتقّة بـ`computed()`",
          en: "Exercise 1: Course cart with `computed()` totals",
        },
        prompt: {
          ar: "أنشئ مكوّنًا يخزّن قائمة دورات في `signal<CartItem[]>` مع الكمية والسعر، ويحسب `itemCount` و`subtotal` و`hasDiscount` (إذا زاد الإجمالي عن 200) باستخدام `computed()`، ويدعم زيادة الكمية بتحديث غير متبدّل عبر `update()`.",
          en: "Create a component storing `CartItem[]` in a `signal`, deriving `itemCount`, `subtotal`, and `hasDiscount` (when subtotal > 200) with `computed()`, and incrementing quantities immutably with `update()`.",
        },
        requirements: {
          ar: [
            "استخدم `ChangeDetectionStrategy.OnPush`.",
            "لا تخزّن الإجمالي أو عدد العناصر في إشارات منفصلة.",
            "حدّث المصفوفة بـ`map` ونسخ الكائن بـ`spread` داخل `update()`.",
          ],
          en: [
            "Enable `ChangeDetectionStrategy.OnPush`.",
            "Do not duplicate `itemCount` or `subtotal` in writable signals.",
            "Update items immutably using `map` and object spread inside `update()`.",
          ],
        },
        hint: {
          ar: "استخدم `reduce()` داخل `computed()` لحساب `itemCount` و`subtotal`، ثم ابنِ `finalTotal` كـ`computed()` يعتمد على `subtotal()` و`hasDiscount()`.",
          en: "Use `reduce()` inside `computed()` for `itemCount` and `subtotal`, then derive `finalTotal` from `subtotal()` and `hasDiscount()`.",
        },
        solution: {
          language: "TS",
          code: `import { ChangeDetectionStrategy, Component, computed, signal } from "@angular/core";

interface CartItem {
  id: string;
  title: string;
  price: number;
  qty: number;
}

@Component({
  selector: "app-course-cart",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <p>العناصر: {{ itemCount() }} | الإجمالي: {{ finalTotal() }}</p>
    @for (item of items(); track item.id) {
      <div>
        <span>{{ item.title }} ({{ item.qty }})</span>
        <button type="button" (click)="increment(item.id)">+</button>
      </div>
    }
  \`,
})
export class CourseCartComponent {
  readonly items = signal<CartItem[]>([
    { id: "ng-1", title: "Angular Basics", price: 120, qty: 1 },
  ]);

  readonly itemCount = computed(() =>
    this.items().reduce((sum, item) => sum + item.qty, 0),
  );

  readonly subtotal = computed(() =>
    this.items().reduce((sum, item) => sum + item.price * item.qty, 0),
  );

  readonly hasDiscount = computed(() => this.subtotal() > 200);
  readonly finalTotal = computed(() =>
    this.hasDiscount() ? this.subtotal() * 0.9 : this.subtotal(),
  );

  increment(id: string): void {
    this.items.update((list) =>
      list.map((item) =>
        item.id === id ? { ...item, qty: item.qty + 1 } : item,
      ),
    );
  }
}`,
          explanation: {
            ar: "كل القيم المشتقّة تُحسب بكسل وتحفظ مؤقتًا عبر `computed()`، وزيادة الكمية تُعيد مصفوفة وكائنًا جديدين لتفعيل التحديث فورًا تحت `OnPush`.",
            en: "All totals are lazy and memoized via `computed()`, and `increment()` produces a new array and object reference so `OnPush` updates cleanly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختيار رقم الصفحة باستخدام `linkedSignal()`",
          en: "Exercise 2: Pagination reset with `linkedSignal()`",
        },
        prompt: {
          ar: "لنفترض أن لدينا إشارة `category` يتصفّح المستخدم خلالها نتائج مقسّمة إلى صفحات. أنشئ إشارة `page` باستخدام `linkedSignal()` تبدأ عند `1` وتعود تلقائيًا إلى `1` كلما تغيّر `category`، بينما يمكن للمستخدم الانتقال إلى الصفحة 2 أو 3 يدويًا.",
          en: "Given a `category` signal for filtered results, create a writable `page` signal using `linkedSignal()` that defaults to `1` and automatically resets to `1` whenever `category` changes, while still allowing manual navigation to page 2 or 3.",
        },
        requirements: {
          ar: [
            "لا تستخدم `effect()` لإعادة تعيين رقم الصفحة.",
            "وفّر دالتَي `nextPage()` و`setCategory(value)`.",
          ],
          en: [
            "Do not use `effect()` to reset the page number.",
            "Provide `nextPage()` and `setCategory(value)` methods.",
          ],
        },
        hint: {
          ar: "استخدم صيغة `linkedSignal({ source: this.category, computation: () => 1 })`.",
          en: "Use `linkedSignal({ source: this.category, computation: () => 1 })`.",
        },
        solution: {
          language: "TS",
          code: `import { linkedSignal, signal } from "@angular/core";

export class CatalogState {
  readonly category = signal("frontend");
  readonly page = linkedSignal({
    source: this.category,
    computation: () => 1,
  });

  nextPage(): void {
    this.page.update((current) => current + 1);
  }

  setCategory(value: string): void {
    this.category.set(value); // Automatically resets page() to 1
  }
}`,
          explanation: {
            ar: "بمجرد تحديث `category` يعيد `linkedSignal()` حساب `page` إلى `1` تلقائيًا دون أي أثر جانبي أو `effect()`.",
            en: "Whenever `category` updates, `linkedSignal()` automatically resets `page` to `1` without any side effects or `effect()`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `signal()` للحالة الأساسية، واقرأها بـ`()`, وحدّثها بـ`set()` أو `update()` مع الحفاظ على ثبات المراجع (`immutability`).",
      "الإشارات المحسوبة `computed()` كسولة ومحفوظة مؤقتًا وتتتبّع التبعيات ديناميكيًا؛ اجعلها نقية دائمًا.",
      "احصر استخدام `effect()` في الآثار الجانبية الحقيقية (التسجيل، التخزين المحلي، DOM)، واستخدم `onCleanup` للتنظيف.",
      "توفّر Angular 19 الدالة `linkedSignal()` للحالة القابلة للتعديل التي يجب إعادة تعيينها أو حسابها عند تغيّر مصدرها.",
      "الجمع بين الإشارات و`ChangeDetectionStrategy.OnPush` يجعل تطبيقاتك جاهزة تمامًا لاكتشاف التغييرات دون `zone.js`.",
    ],
    takeawaysEn: [
      "Use `signal()` for source state, read with `()`, and update immutably via `set()` or `update()`.",
      "`computed()` signals are lazy, memoized, and track dependencies dynamically—keep them pure.",
      "Reserve `effect()` for real side effects (logging, storage, DOM sync) and tear down async work with `onCleanup`.",
      "Angular 19's `linkedSignal()` models writable state that resets or derives when its source signal changes.",
      "Pairing Signals with `ChangeDetectionStrategy.OnPush` makes components ready for zoneless change detection.",
    ],
    glossary: [
      {
        term: "Signal",
        definition: {
          ar: "غلاف تفاعلي حول قيمة يُبلِغ Angular والمستهلكين بدقة عند تغيّر تلك القيمة.",
          en: "A reactive wrapper around a value that notifies Angular and consumers precisely when it changes.",
        },
      },
      {
        term: "WritableSignal",
        definition: {
          ar: "إشارة يمكن تعديل قيمتها عبر `set()` و`update()`، ويمكن تحويلها إلى عرض للقراءة فقط بـ`asReadonly()`.",
          en: "A signal you can modify with `set()` and `update()`, or expose read-only via `asReadonly()`.",
        },
      },
      {
        term: "Computed Signal",
        definition: {
          ar: "إشارة مشتقّة للقراءة فقط تُقيَّم بكسل وتُحفظ مؤقتًا وتتتبّع تبعياتها تلقائيًا.",
          en: "A read-only derived signal that is lazily evaluated, memoized, and dynamically tracks dependencies.",
        },
      },
      {
        term: "linkedSignal()",
        definition: {
          ar: "إشارة قابلة للكتابة في Angular 19 تُربط بمصدر تفاعلي وتُعاد تهيئتها عند تغيّره.",
          en: "A writable signal in Angular 19 linked to a source signal that recomputes when the source changes.",
        },
      },
      {
        term: "Zoneless Change Detection",
        definition: {
          ar: "وضع في Angular يعطّل الحاجة إلى `zone.js` ويعتمد على الإشارات والأحداث لتحديث الواجهة بدقة.",
          en: "An Angular mode removing `zone.js` and relying on signals and explicit notifications to update views.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  ChangeDetectionStrategy,
  Component,
  computed,
  effect,
  linkedSignal,
  signal,
} from "@angular/core";

@Component({
  selector: "app-study-tracker",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section>
      <h2>{{ selectedTopic() }}</h2>
      <p>عدد الدقائق المكتملة: {{ totalMinutes() }}</p>
      <div>
        @for (topic of topics(); track topic) {
          <button type="button" (click)="selectedTopic.set(topic)">
            {{ topic }}
          </button>
        }
      </div>
      <button type="button" (click)="logSession(15)">+15 دقيقة</button>
    </section>
  \`,
})
export class StudyTrackerComponent {
  readonly topics = signal(["Signals", "Components", "Routing"]);
  readonly selectedTopic = linkedSignal({
    source: this.topics,
    computation: (list) => list[0] ?? "",
  });

  readonly sessions = signal<number[]>([20, 25]);
  readonly totalMinutes = computed(() =>
    this.sessions().reduce((sum, min) => sum + min, 0),
  );

  constructor() {
    effect(() => {
      localStorage.setItem("study-total", String(this.totalMinutes()));
    });
  }

  logSession(minutes: number): void {
    this.sessions.update((list) => [...list, minutes]);
  }
}`,
    quiz: [
      {
        questionAr:
          "لماذا لا يُحدَّث القالب عند تنفيذ `this.items().push('new')` على إشارة تحتوي مصفوفة؟",
        questionEn:
          "Why does the template fail to update when you run `this.items().push('new')` on an array signal?",
        optionsAr: [
          "لأن Angular لا يدعم المصفوفات داخل `signal()`.",
          "لأن الدالة `push` تغيّر القيمة فقط داخل `effect()`.",
          "لأن الإشارة تقارن المراجع عبر `Object.is`، والتعديل في المكان يُبقي المرجع نفسه فلا يُطلق إشعارًا بالتغيير.",
          "لأن المصفوفة يجب تحويلها إلى `computed()` أولًا.",
        ],
        optionsEn: [
          "Because Angular does not support arrays inside `signal()`.",
          "Because `push` only triggers updates inside an `effect()`.",
          "Because signals use `Object.is` reference equality, and mutating in place preserves the same reference.",
          "Because arrays must be converted to `computed()` first.",
        ],
        answer: 2,
        explanationAr:
          "تُقارن الإشارات افتراضيًا بالمرجع (`Object.is`). الصحيح إنشاء مصفوفة جديدة عبر `this.items.update(list => [...list, 'new'])`.",
        explanationEn:
          "Signals compare by reference (`Object.is`) by default. Return a new array via `this.items.update(list => [...list, 'new'])`.",
      },
      {
        questionAr:
          "ما السلوك الدقيق لـ`computed()` عندما لا تتغيّر أي من تبعياتها بين قراءتين متتاليتين؟",
        questionEn:
          "What does `computed()` do when none of its dependencies change between two consecutive reads?",
        optionsAr: [
          "تُعيد القيمة المحفوظة مؤقتًا (`memoized`) دون إعادة تشغيل دالة الحساب.",
          "تُعيد تشغيل دالة الحساب في كل دورة اكتشاف تغييرات.",
          "ترمي خطأً إذا لم يُستدعَ `set()` يدويًا.",
          "تُرجع `undefined` حتى تتغيّر إحدى التبعيات.",
        ],
        optionsEn: [
          "It returns the memoized cached value without re-running the computation callback.",
          "It re-runs the callback on every change detection cycle.",
          "It throws an error unless `set()` is called manually.",
          "It returns `undefined` until a dependency changes.",
        ],
        answer: 0,
        explanationAr:
          "`computed()` كسولة ومحفوظة مؤقتًا؛ تحتفظ بآخر نتيجة ولا تعيد الحساب إلا عندما تتغيّر إحدى الإشارات التي قرأتها فعليًا.",
        explanationEn:
          "`computed()` is lazy and memoized—it caches its last result and only recomputes when a tracked dependency changes.",
      },
      {
        questionAr:
          "ما الخيار الأنسب في Angular 19 لتمثيل قيمة افتراضية مشتقّة من إشارة مصدرية لكن يجب أن يتمكن المستخدم من تعديلها يدويًا؟",
        questionEn:
          "What is the best Angular 19 primitive for state derived from a source signal that the user must also be able to edit manually?",
        optionsAr: [
          "`computed()` مع `set()`",
          "`effect()` يكتب داخل `signal()` ثانية",
          "`asReadonly()`",
          "`linkedSignal()`",
        ],
        optionsEn: [
          "`computed()` with `set()`",
          "`effect()` writing into a second `signal()`",
          "`asReadonly()`",
          "`linkedSignal()`",
        ],
        answer: 3,
        explanationAr:
          "`linkedSignal()` صُمّمت خصيصًا للحالة القابلة للكتابة التي ترتبط بمصدر وتُعاد حسابها عند تغيّره، دون الحاجة إلى `effect()`.",
        explanationEn:
          "`linkedSignal()` is built specifically for writable state linked to a source signal, avoiding `effect()` state synchronization.",
      },
      {
        questionAr:
          "متى تُستدعى دالة التنظيف المُسجَّلة عبر `onCleanup` داخل `effect()`؟",
        questionEn:
          "When does a teardown function registered with `onCleanup` inside `effect()` run?",
        optionsAr: [
          "مرة واحدة فقط عند تحميل الصفحة.",
          "قبل إعادة تشغيل الـ`effect` التالي وعند تدمير المكوّن أو السياق المالك له.",
          "فقط عند حدوث خطأ داخل القالب.",
          "عند كل استدعاء لقراءة إشارة داخل `computed()`.",
        ],
        optionsEn: [
          "Only once when the page loads.",
          "Before the effect executes again and when its owning component/context is destroyed.",
          "Only when an error is thrown in the template.",
          "Every time a signal is read inside `computed()`.",
        ],
        answer: 1,
        explanationAr:
          "يستدعي Angular دالة `onCleanup` قبل كل تنفيذ لاحق للـ`effect` وعند تدميره لمنع تسرّب المؤقّتات أو المستمعين.",
        explanationEn:
          "Angular runs `onCleanup` before the next effect run and on destroy to prevent leaked timers or listeners.",
      },
    ],
  },
  {
    slug: "angular-inputs-outputs-queries",
    titleAr:
      "واجهات المكوّنات المبنية على الإشارات: `input()` و`output()` و`model()` وإسقاط المحتوى والاستعلامات",
    titleEn:
      "Signal-based component APIs: `input()`, `output()`, `model()`, content projection, and queries",
    summaryAr:
      "إتقان واجهات المكوّنات الحديثة في Angular 19: تمرير البيانات عبر `input()` و`input.required()` والتحويلات (`transforms`)، إطلاق الأحداث الآمنة نوعيًا بـ`output()`، الربط ثنائي الاتجاه `[(value)]` عبر `model()`، إسقاط المحتوى أحادي ومتعدد الفتحات باستخدام `<ng-content>` والمحتوى البديل (`fallback`)، والاستعلام عن القالب بـ`viewChild()` و`viewChildren()`.",
    summaryEn:
      "Mastering modern Angular 19 component APIs: signal inputs with `input()`, `input.required()`, and transforms, type-safe events with `output()`, two-way binding `[(value)]` via `model()`, single- and multi-slot content projection with `<ng-content>` and fallback content, and signal-based template queries with `viewChild()` and `viewChildren()`.",
    duration: "90 دقيقة",
    source: "https://angular.dev/guide/components/inputs",
    prerequisitesAr: [
      "أساسيات الإشارات (`signal()` و`computed()`) من الدرس السابق.",
      "بنية المكوّنات المستقلة وربط الخصائص `[prop]` والأحداث `(event)` في قوالب Angular.",
    ],
    prerequisitesEn: [
      "Signal basics (`signal()` and `computed()`) from the previous lesson.",
      "Standalone components, property binding `[prop]`, and event binding `(event)` in Angular templates.",
    ],
    objectivesAr: [
      "استخدام `input()` و`input.required()` مع دوال التحويل (`transform`) واشتقاق قيمها عبر `computed()`.",
      "تعريف أحداث مخصّصة نظيفة وآمنة نوعيًا باستخدام `output()` وتسميتها دون البادئة `on`.",
      "تطبيق الربط ثنائي الاتجاه `[(value)]` بين الأب والابن باستخدام `model()` دون كتابة `input` و`output` يدويًا.",
      "بناء مكوّنات مرنة باستخدام `<ng-content>` متعدد الفتحات والمحتوى البديل، والاستعلام عن عناصر القالب عبر `viewChild()` و`viewChildren()`.",
    ],
    objectivesEn: [
      "Define component inputs with `input()`, `input.required()`, and `transform` helpers, deriving values via `computed()`.",
      "Declare type-safe custom events using `output()` with idiomatic non-`on` event names.",
      "Implement two-way `[(value)]` binding between parent and child using `model()` with zero boilerplate.",
      "Compose flexible layouts with named `<ng-content>` slots and fallback content, and query views with `viewChild()` and `viewChildren()`.",
    ],
    explanationAr: [
      "واجهات المكونات الحديثة مبنية على الإشارات: مدخلات `input()` و`input.required()` مع تحويلات، ومخرجات `output()` آمنة نوعيًا، وربط ثنائي الاتجاه عبر `model()`، بدل مزخرفات `@Input` و`@Output` القديمة.",
      "إسقاط المحتوى بـ`ng-content` أحادي ومتعدد الفتحات مع محتوى بديل، والاستعلامات لعناصر القالب والمكونات الأبناء. صمّم واجهة مكوّنك كعقد صغير واضح: مدخلات قليلة، وأحداث مسماة بمعناها لا بآليتها.",
    ],
    explanationEn: [
      "Modern component interfaces are signal-based: `input()` and `input.required()` with transforms, type-safe `output()`, and two-way binding via `model()`, instead of legacy `@Input`/`@Output` decorators.",
      "Content projection with single- and multi-slot `ng-content` plus fallback content, and queries for template elements and child components. Design your component interface as a small clear contract: few inputs, and events named by meaning, not mechanism.",
    ],
    sections: [
      {
        title: {
          ar: "مدخلات الإشارات: `input()` و`input.required()`",
          en: "Signal inputs: `input()` and `input.required()`",
        },
        paragraphs: {
          ar: [
            "في Angular 19 تُعد الدالة **`input()`** البديل الحديث والأكثر أمانًا للمزخرف التقليدي `@Input()`. كل مدخل يصبح **إشارة للقراءة فقط (`InputSignal<T>`)**، ما يعني أنه يمكنك قراءته في القالب بـ`title()` واشتقاق قيم منه مباشرةً عبر `computed()` دون الحاجة لتطبيق `ngOnChanges` أو كتابة `setters` معقّدة.",
            "استخدم **`input.required<T>()`** عندما لا يكون للمكوّن معنى دون تمرير هذا المدخل — يتحقّق مترجم Angular أثناء البناء من تمريره في القالب. وللمدخلات الاختيارية يمكنك تمرير قيمة افتراضية مثل `input(false)` مع خيار التحويل **`transform`** (مثل `booleanAttribute` أو `numberAttribute` الجاهزين في `@angular/core`) لدعم السمات المختصرة مثل `<app-badge featured />`.",
          ],
          en: [
            "In Angular 19, **`input()`** is the modern, signal-first replacement for the `@Input()` decorator. Each input is exposed as a **read-only `InputSignal<T>`**, so you can read it in templates as `title()` and derive state directly with `computed()`—eliminating most `ngOnChanges` hooks and verbose setters.",
            "Use **`input.required<T>()`** whenever a component cannot function without a value; Angular's template compiler enforces it at build time. For optional inputs, provide a default such as `input(false)` and optionally attach a **`transform`** helper (like Angular's built-in `booleanAttribute` or `numberAttribute`) to accept concise HTML attributes such as `<app-badge featured />`.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import {
  booleanAttribute,
  ChangeDetectionStrategy,
  Component,
  computed,
  input,
} from "@angular/core";

@Component({
  selector: "app-lesson-badge",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <span [class.featured]="featured()">{{ heading() }}</span>
  \`,
})
export class LessonBadgeComponent {
  readonly title = input.required<string>();
  readonly unitNumber = input<number>(1);
  readonly featured = input(false, { transform: booleanAttribute });

  readonly heading = computed(() => \`الوحدة \${this.unitNumber()}: \${this.title()}\`);
}`,
          expectedOutput: "مثال title='الإشارات' وunitNumber=2 ← [يظهر] الوحدة 2: الإشارات\nغياب title الإلزامي ← خطأ ترجمة",
          explanation: {
            ar: '`input.required<string>()` يفرض تمرير العنوان وقت الترجمة، و`booleanAttribute` يحوّل السمة `<app-lesson-badge title="Signals" featured />` إلى `true` تلقائيًا.',
            en: '`input.required<string>()` enforces the title at compile time, and `booleanAttribute` coerces `<app-lesson-badge title="Signals" featured />` into `true`.',
          },
        },
        table: {
          title: {
            ar: "مقارنة بين `@Input()` التقليدي و`input()` المبني على الإشارات",
            en: "Legacy `@Input()` decorator vs. signal `input()` API",
          },
          headers: {
            ar: ["الميزة", "`@Input()`", "`input()` / `input.required()`"],
            en: ["Feature", "`@Input()`", "`input()` / `input.required()`"],
          },
          rows: [
            {
              cellsAr: [
                "القراءة والتفاعل",
                "قيمة عادية؛ تحتاج `ngOnChanges`",
                "إشارة تفاعلية؛ تعمل مباشرةً مع `computed()`",
              ],
              cellsEn: [
                "Reactivity",
                "Plain property; needs `ngOnChanges`",
                "Reactive signal; works directly with `computed()`",
              ],
            },
            {
              cellsAr: [
                "أمان الأنواع للمطلوب",
                "قد تبقى `undefined` إن لم تستخدم `!`",
                "`input.required<T>()` يزيل `undefined` ويفرضه بالترجمة",
              ],
              cellsEn: [
                "Required type safety",
                "Requires `!` assertion",
                "`input.required<T>()` narrows type and checks templates",
              ],
            },
            {
              cellsAr: [
                "التعديل داخل الابن",
                "ممكن بالخطأ",
                "ممنوع (للقراءة فقط)",
              ],
              cellsEn: [
                "Accidental child mutation",
                "Possible at runtime",
                "Prevented at compile time (read-only)",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "إطلاق الأحداث بأمان نوعي: `output()`",
          en: "Type-safe custom events: `output()`",
        },
        paragraphs: {
          ar: [
            "الدالة **`output<T>()`** تستبدل `@Output() event = new EventEmitter<T>()` بصيغة أخفّ وأوضح لا تعتمد على RxJS. تُطلق القيمة باستدعاء **`this.saved.emit(payload)`**، أو بدون معامل عند تعريف `output<void>()`.",
            'يتبع Angular اصطلاح تسمية مشابهًا لأحداث DOM الأصلية: **لا تضف البادئة `on`** إلى اسم المخرج. اكتب `saved = output<string>()` ليكون الربط في قالب الأب `(saved)="handleSave($event)"`، ما يمنع الغموض مثل `(onSaved)`.',
          ],
          en: [
            "**`output<T>()`** replaces `@Output() event = new EventEmitter<T>()` with a lightweight, type-safe API that does not depend on RxJS. Emit values by calling **`this.saved.emit(payload)`** (or `.emit()` with no arguments for `output<void>()`).",
            'Follow Angular\'s event naming convention modeled after native DOM events: **omit the `on` prefix**. Name the output `saved = output<string>()` so parent templates read cleanly as `(saved)="handleSave($event)"` rather than `(onSaved)`.',
          ],
        },
        code: {
          language: "TS",
          snippet: `import { Component, output } from "@angular/core";

@Component({
  selector: "app-confirm-bar",
  template: \`
    <button type="button" (click)="confirmed.emit()">تأكيد</button>
    <button type="button" (click)="cancelled.emit('user-click')">إلغاء</button>
  \`,
})
export class ConfirmBarComponent {
  readonly confirmed = output<void>();
  readonly cancelled = output<string>();
}`,
          expectedOutput: "[يظهر] [تأكيد] [إلغاء]\nتأكيد ← حدث confirmed | إلغاء ← حدث cancelled بقيمة 'user-click'",
          explanation: {
            ar: "`output<void>()` و`output<string>()` يُغنيان عن استيراد `EventEmitter`، وتُقرأ الأسماء في الأب بشكل طبيعي: `(confirmed)` و`(cancelled)`.",
            en: "`output<void>()` and `output<string>()` remove the `EventEmitter` boilerplate and bind naturally in parent templates as `(confirmed)` and `(cancelled)`.",
          },
        },
      },
      {
        title: {
          ar: "الربط ثنائي الاتجاه عبر `model()` (`[(value)]`)",
          en: "Two-way binding with `model()` (`[(value)]`)",
        },
        paragraphs: {
          ar: [
            "سابقًا كان تنفيذ الربط ثنائي الاتجاه `[(checked)]` يتطلب تعريف مدخل `checked` ومخرج مطابق باسم `checkedChange` معًا. الدالة **`model()`** (و**`model.required()`**) في Angular تختصر هذا النمط بالكامل في إشارة واحدة **قابلة للكتابة** تنشئ تلقائيًا رابط الإدخال والإخراج المقابل.",
            'داخل المكوّن الابن يمكنك تعديل القيمة مباشرةً باستخدام `this.checked.set(...)` أو `this.checked.update(...)`، فتصل القيمة الجديدة تلقائيًا إلى الأب. أما في قالب الأب فيمكن تمرير إشارة قابلة للكتابة `[(checked)]="isEnabled"` (فيُحدَّث كلاهما معًا) أو قيمة عادية.',
          ],
          en: [
            "Previously, supporting two-way binding (`[(checked)]`) required declaring both an input named `checked` and a matching output named `checkedChange`. **`model()`** (and **`model.required()`**) collapses that boilerplate into a single **writable signal** that automatically exposes the matching change output.",
            'Inside the child component, call `this.checked.set(...)` or `this.checked.update(...)` to propagate updates back to the parent. In the parent template, bind a writable signal directly with `[(checked)]="isEnabled"` so both components stay seamlessly in sync.',
          ],
        },
        code: {
          language: "TS",
          snippet: `import { ChangeDetectionStrategy, Component, model } from "@angular/core";

@Component({
  selector: "app-toggle-chip",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <button
      type="button"
      [attr.aria-pressed]="active()"
      (click)="toggle()"
    >
      {{ active() ? "مفعّل" : "معطّل" }}
    </button>
  \`,
})
export class ToggleChipComponent {
  // يدعم تلقائيًا الربط ثنائي الاتجاه [(active)] في قوالب الأب
  readonly active = model<boolean>(false);

  toggle(): void {
    this.active.update((current) => !current);
  }
}`,
          expectedOutput: "[يظهر] معطّل وaria-pressed=false\nالنقر ← مفعّل وaria-pressed=true (ويتحدث [(active)] عند الأب)",
          explanation: {
            ar: 'المكوّن الأب يكتب `<app-toggle-chip [(active)]="showHints" />` حيث `showHints` إشارة `signal(false)`، فيُحدِّث النقر قيمة الإشارة في الأب مباشرةً.',
            en: 'A parent writes `<app-toggle-chip [(active)]="showHints" />` with a `signal(false)`, and clicking the button updates the parent\'s signal directly.',
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "الفرق بين `input()` و`model()`",
            en: "Choosing between `input()` and `model()`",
          },
          body: {
            ar: "استخدم `input()` افتراضيًا لتدفق البيانات أحادي الاتجاه (الأكثر قابلية للتتبّع). انتقل إلى `model()` فقط للمكوّنات التفاعلية التي يغيّر المستخدم قيمتها مباشرةً مثل حقول الإدخال ومفاتيح التبديل والمرشّحات.",
            en: "Prefer `input()` by default for predictable one-way data flow. Reach for `model()` for controls whose primary purpose is letting the user edit a value, like toggles, pickers, or inputs.",
          },
        },
      },
      {
        title: {
          ar: "إسقاط المحتوى: `<ng-content>` والفتحات المسمّاة والمحتوى البديل",
          en: "Content projection: `<ng-content>`, named slots, and fallback content",
        },
        paragraphs: {
          ar: [
            'يسمح **`<ng-content>`** للمكوّن الأب بحقن قوالب وعناصر داخل هيكل المكوّن الابن (مماثل لفكرة `children` في أُطر أخرى). الفتحة الافتراضية `<ng-content />` تستقبل كل المحتوى غير المطابق، بينما تتيح **الفتحات المسمّاة** استخدام محدّدات CSS عبر سمة **`select`** مثل `<ng-content select="[card-header]" />` لتوزيع المحتوى في أماكن دقيقة.',
            'منذ Angular 18+ وفي Angular 19، أصبح `<ng-content>` يدعم **المحتوى البديل (`fallback content`)** مباشرةً بين وسمَي الفتح والإغلاق: `<ng-content select="[card-footer]">لا توجد إجراءات</ng-content>`. إذا لم يمرّر الأب أي عنصر يطابق المحدّد، يعرض Angular النص البديل تلقائيًا.',
          ],
          en: [
            '**`<ng-content>`** lets a parent project arbitrary markup into a child component\'s layout. A bare `<ng-content />` slot catches default content, while **named slots** use a CSS selector via **`select`** (for example `<ng-content select="[card-header]" />`) to place specific fragments into designated areas.',
            'In Angular 18+ and Angular 19, `<ng-content>` supports **fallback content** placed right between its opening and closing tags: `<ng-content select="[card-footer]">No actions</ng-content>`. If the parent provides nothing matching the selector, Angular renders the fallback automatically.',
          ],
        },
        code: {
          language: "HTML",
          snippet: `<!-- قالب app-info-card -->
<article class="card">
  <header>
    <ng-content select="[card-title]">عنوان افتراضي</ng-content>
  </header>
  <div class="card-body">
    <ng-content />
  </div>
  <footer>
    <ng-content select="[card-actions]" />
  </footer>
</article>

<!-- الاستخدام في قالب الأب -->
<app-info-card>
  <h3 card-title>ملخّص الوحدة</h3>
  <p>هذا المحتوى يُسقط داخل الفتحة الافتراضية.</p>
  <button card-actions type="button">ابدأ</button>
</app-info-card>`,
          expectedOutput: "[يظهر]\nملخّص الوحدة\nهذا المحتوى يُسقط داخل الفتحة الافتراضية.\n[ابدأ]\n(وبلا عنوان مسقط يظهر: عنوان افتراضي)",
          explanation: {
            ar: "المحتوى الذي يحمل `card-title` يذهب إلى الترويسة، و`card-actions` إلى التذييل، وبقية العناصر إلى الفتحة الافتراضية `<ng-content />`. وإن غاب العنوان يظهر النص البديل.",
            en: "Elements marked `card-title` route to the header, `card-actions` to the footer, and everything else falls into the default `<ng-content />` slot. Missing titles display the fallback.",
          },
        },
      },
      {
        title: {
          ar: "الاستعلامات المبنية على الإشارات: `viewChild()` و`viewChildren()`",
          en: "Signal queries: `viewChild()` and `viewChildren()`",
        },
        paragraphs: {
          ar: [
            "بدلًا من المزخرفات القديمة `@ViewChild` و`@ViewChildren`، توفّر Angular 19 الدالتين **`viewChild()`** و**`viewChildren()`** كإشارات تفاعلية. يمكنك الاستعلام عن عنصر DOM باستخدام متغيّر مرجعي في القالب (`#searchInput`) وقراءة `ElementRef` للتركيز عليه، أو الاستعلام عن مثيل مكوّن ابن.",
            "ترجع `viewChild()` إشارة من النوع `T | undefined` لأن العنصر قد يكون مخفيًا داخل `@if`. أما **`viewChild.required()`** فتضمن وجود العنصر وتزيل `undefined` من النوع، لكن **احرص على عدم قراءتها داخل `constructor`** قبل اكتمال عرض القالب؛ اقرأها داخل معالج حدث، أو `effect()`، أو `afterNextRender()`.",
          ],
          en: [
            "Instead of the legacy `@ViewChild` and `@ViewChildren` decorators, Angular 19 exposes **`viewChild()`** and **`viewChildren()`** as reactive signals. You can query a DOM element via a template reference variable (`#searchInput`) to grab its `ElementRef` (for example, to call `.focus()`), or query a child component instance.",
            "Optional `viewChild()` returns `Signal<T | undefined>` because the target might be hidden behind `@if`. **`viewChild.required()`** narrows the type by removing `undefined`, but **never read it inside the `constructor`** before the view renders—read it inside event handlers, `effect()`, or `afterNextRender()`.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  viewChild,
  viewChildren,
} from "@angular/core";

@Component({
  selector: "app-focus-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <input #searchBox type="search" placeholder="بحث..." />
    <ul>
      <li #item>Angular 19</li>
      <li #item>Signals</li>
    </ul>
  \`,
})
export class FocusListComponent {
  readonly searchBox = viewChild.required<ElementRef<HTMLInputElement>>("searchBox");
  readonly items = viewChildren<ElementRef<HTMLLIElement>>("item");

  constructor() {
    afterNextRender(() => {
      this.searchBox().nativeElement.focus();
      console.log("Rendered items:", this.items().length);
    });
  }
}`,
          expectedOutput: "[يظهر] حقل بحث «بحث...» وقائمة: Angular 19 / Signals\nالتركيز تلقائيًا في حقل البحث\nوحدة التحكم: Rendered items: 2",
          explanation: {
            ar: "`afterNextRender()` تضمن قراءة `viewChild.required()` بعد أن يُنشئ Angular عقدة `<input>` في DOM فعليًا، ما يتيح التركيز عليها بأمان.",
            en: "`afterNextRender()` guarantees that `viewChild.required()` is read after Angular creates the `<input>` DOM node, making `.focus()` completely safe.",
          },
        },
        table: {
          title: {
            ar: "ملخّص دوال الاستعلام عن القالب",
            en: "Summary of signal template query APIs",
          },
          headers: {
            ar: ["الدالة", "نوع الإرجاع", "متى تستخدمها؟"],
            en: ["Query API", "Return type", "When to use"],
          },
          rows: [
            {
              cellsAr: [
                "`viewChild()`",
                "`Signal<T | undefined>`",
                "عندما يكون العنصر اختياريًا أو داخل `@if`",
              ],
              cellsEn: [
                "`viewChild()`",
                "`Signal<T | undefined>`",
                "Target may be absent or inside `@if`",
              ],
            },
            {
              cellsAr: [
                "`viewChild.required()`",
                "`Signal<T>`",
                "عندما يكون العنصر موجودًا حتمًا في القالب",
              ],
              cellsEn: [
                "`viewChild.required()`",
                "`Signal<T>`",
                "Target is guaranteed to exist after render",
              ],
            },
            {
              cellsAr: [
                "`viewChildren()`",
                "`Signal<readonly T[]>`",
                "قائمة تفاعلية بكل العناصر أو المكوّنات المطابقة",
              ],
              cellsEn: [
                "`viewChildren()`",
                "`Signal<readonly T[]>`",
                "Reactive list of all matching nodes/components",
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
          ar: "محاولة تعديل `input()` داخل المكوّن الابن",
          en: "Trying to call `.set()` on an `input()` signal",
        },
        body: {
          ar: "مدخلات `input()` للقراءة فقط ولا تحتوي على `set()` أو `update()`. إذا احتاج الابن لتعديل القيمة مع مزامنتها للأب استخدم `model()`، أو استخدم `linkedSignal()` للتعديل المحلي فقط.",
          en: "Signal inputs are read-only and have no `.set()` or `.update()`. Use `model()` when the child should write back to the parent, or `linkedSignal()` for local editable overrides.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسمية مخرجات `output()` بالبادئة `on`",
          en: "Prefixing `output()` names with `on`",
        },
        body: {
          ar: 'كتابة `onClose = output<void>()` تجعل قالب الأب يبدو غريبًا كـ`(onClose)="..."`. اعتمد أسماء الأفعال أو الأحداث مباشرةً مثل `closed` أو `saved`.',
          en: 'Naming an output `onClose` produces awkward `(onClose)="..."` template bindings. Omit `on` and name outputs like `closed` or `saved`.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة `viewChild.required()` داخل `constructor`",
          en: "Reading `viewChild.required()` inside the `constructor`",
        },
        body: {
          ar: "عند تنفيذ `constructor` لا يكون Angular قد بنى DOM القالب بعد، لذلك سترمي قراءة `this.searchBox()` خطأً وقت التشغيل. انتظر حتى `afterNextRender()` أو `effect()` أو معالج حدث.",
          en: "The component view is not yet initialized inside the `constructor`, so calling `this.searchBox()` throws a runtime error. Read it inside `afterNextRender()`, an `effect()`, or an event handler.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مكوّن تقييم (`RatingPicker`) بـ`input.required` و`model` و`output`",
          en: "Exercise 1: `RatingPicker` with `input.required`, `model`, and `output`",
        },
        prompt: {
          ar: "ابنِ مكوّنًا يعرض عنوانًا إلزاميًا بـ`input.required<string>()`، وتقييمًا من 1 إلى 5 يدعم الربط ثنائي الاتجاه عبر `model<number>(0)`، وزر «إرسال» يُطلق `output<number>()` باسم `submitted`.",
          en: "Build a component with a required `label` via `input.required<string>()`, a 1–5 rating supporting two-way binding via `model<number>(0)`, and a Submit button emitting `submitted = output<number>()`.",
        },
        requirements: {
          ar: [
            "استخدم `ChangeDetectionStrategy.OnPush`.",
            'استخدم عناصر `<button type="button">` قابلة للوصول مع `aria-pressed`.',
          ],
          en: [
            "Enable `ChangeDetectionStrategy.OnPush`.",
            'Use accessible `<button type="button">` controls with `aria-pressed`.',
          ],
        },
        hint: {
          ar: "استخدم `@for (star of stars; track star)` لعرض أزرار النجوم وتحديث `rating.set(star)`.",
          en: "Use `@for (star of stars; track star)` to render rating buttons calling `rating.set(star)`.",
        },
        solution: {
          language: "TS",
          code: `import {
  ChangeDetectionStrategy,
  Component,
  input,
  model,
  output,
} from "@angular/core";

@Component({
  selector: "app-rating-picker",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <fieldset>
      <legend>{{ label() }}</legend>
      @for (star of stars; track star) {
        <button
          type="button"
          [attr.aria-pressed]="rating() === star"
          (click)="rating.set(star)"
        >
          {{ star }}
        </button>
      }
      <button type="button" (click)="submitted.emit(rating())">
        إرسال
      </button>
    </fieldset>
  \`,
})
export class RatingPickerComponent {
  readonly label = input.required<string>();
  readonly rating = model<number>(0);
  readonly submitted = output<number>();
  readonly stars = [1, 2, 3, 4, 5];
}`,
          explanation: {
            ar: "يجمع المكوّن واجهات الإشارات الثلاث بانسجام: مدخل إلزامي، وحالة قابلة للربط الثنائي `[(rating)]`، وحدث واضح `(submitted)`.",
            en: "This component combines all three signal APIs cleanly: a required input, two-way bindable `[(rating)]`, and a clear `(submitted)` output.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: بطاقة `<app-panel-card>` بإسقاط مسمّى واستعلام `viewChild`",
          en: "Exercise 2: `<app-panel-card>` with named projection and `viewChild`",
        },
        prompt: {
          ar: "أنشئ مكوّن بطاقة يدعم فتحة عنوان مسمّاة `select=\"[card-title]\"` مع محتوى بديل، وفتحة محتوى افتراضية داخل حاوية `<div #bodyEl>`، ودالة `scrollToTop()` تستخدم `viewChild<ElementRef<HTMLDivElement>>('bodyEl')`.",
          en: "Create a panel card supporting a named `select=\"[card-title]\"` slot with fallback text, a default slot inside `<div #bodyEl>`, and a `scrollToTop()` method powered by `viewChild<ElementRef<HTMLDivElement>>('bodyEl')`.",
        },
        hint: {
          ar: "استخدم الاختيار الآمن `this.bodyEl()?.nativeElement.scrollTo({ top: 0 })`.",
          en: "Use optional chaining: `this.bodyEl()?.nativeElement.scrollTo({ top: 0 })`.",
        },
        solution: {
          language: "TS",
          code: `import {
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  viewChild,
} from "@angular/core";

@Component({
  selector: "app-panel-card",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section>
      <header>
        <ng-content select="[card-title]">عنوان البطاقة</ng-content>
        <button type="button" (click)="scrollToTop()">للأعلى</button>
      </header>
      <div #bodyEl>
        <ng-content />
      </div>
    </section>
  \`,
})
export class PanelCardComponent {
  readonly bodyEl = viewChild<ElementRef<HTMLDivElement>>("bodyEl");

  scrollToTop(): void {
    this.bodyEl()?.nativeElement.scrollTo({ top: 0, behavior: "smooth" });
  }
}`,
          explanation: {
            ar: "`viewChild()` توفر مرجعًا تفاعليًا وآمنًا للحاوية، و`<ng-content>` يتيح للمكوّن الأب حقن العنوان والمحتوى بمرونة.",
            en: "`viewChild()` gives a safe reactive handle to the container while `<ng-content>` lets parents project custom headers and bodies flexibly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`input()` و`input.required()` تقدّمان مدخلات تفاعلية للقراءة فقط تتكامل مباشرةً مع `computed()` وتدعم التحويلات الجاهزة.",
      "`output()` بديل خفيف وآمن نوعيًا لـ`EventEmitter`؛ سمِّ المخرجات دون البادئة `on`.",
      "`model()` تختصر الربط ثنائي الاتجاه `[(value)]` في إشارة واحدة قابلة للكتابة.",
      "يدعم `<ng-content>` الفتحات المسمّاة عبر `select` والمحتوى البديل مباشرةً داخل الوسم منذ Angular 18+.",
      "استخدم `viewChild()` و`viewChildren()` للاستعلام عن القالب، ولا تقرأ `viewChild.required()` قبل اكتمال العرض.",
    ],
    takeawaysEn: [
      "`input()` and `input.required()` expose read-only reactive inputs that pair naturally with `computed()` and built-in transforms.",
      "`output()` is a lightweight, type-safe replacement for `EventEmitter`; omit the `on` prefix when naming events.",
      "`model()` eliminates two-way binding boilerplate by combining input and matching change output in one writable signal.",
      "`<ng-content>` supports named `select` slots and inline fallback content since Angular 18+.",
      "Use `viewChild()` and `viewChildren()` for signal-based queries, and never read `viewChild.required()` before the view renders.",
    ],
    glossary: [
      {
        term: "input() / input.required()",
        definition: {
          ar: "دوال Angular الحديثة لتعريف مدخلات المكوّن كإشارات تفاعلية للقراءة فقط.",
          en: "Modern Angular functions that declare component inputs as read-only reactive signals.",
        },
      },
      {
        term: "output()",
        definition: {
          ar: "واجهة خفيفة لإطلاق الأحداث المخصّصة من المكوّن الابن إلى الأب دون الحاجة إلى `EventEmitter`.",
          en: "A lightweight API to emit custom events from child to parent without `EventEmitter`.",
        },
      },
      {
        term: "model()",
        definition: {
          ar: "إشارة مدخل قابلة للكتابة تُفعّل الربط ثنائي الاتجاه `[(value)]` تلقائيًا.",
          en: "A writable model input signal that automatically enables `[(value)]` two-way binding.",
        },
      },
      {
        term: "Content Projection",
        definition: {
          ar: "آلية `<ng-content>` التي تسمح بحقن قوالب الأب داخل فتحات محدّدة في قالب المكوّن الابن.",
          en: "The `<ng-content>` mechanism allowing a parent to project markup into slots inside a child component.",
        },
      },
      {
        term: "viewChild()",
        definition: {
          ar: "استعلام قالب مبني على الإشارات للوصول إلى عنصر DOM أو مكوّن ابن داخل عرض المكوّن.",
          en: "A signal-based template query returning a DOM element or child component instance from the component's view.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  afterNextRender,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  input,
  model,
  output,
  viewChild,
} from "@angular/core";

@Component({
  selector: "app-note-editor",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <article>
      <header>
        <h3>{{ title() }}</h3>
        <ng-content select="[toolbar]" />
      </header>
      <textarea
        #editorEl
        [value]="content()"
        (input)="onType($event)"
      ></textarea>
      <button type="button" (click)="saved.emit(content())">
        حفظ الملاحظة
      </button>
    </article>
  \`,
})
export class NoteEditorComponent {
  readonly title = input.required<string>();
  readonly content = model<string>("");
  readonly saved = output<string>();
  readonly editorEl = viewChild.required<ElementRef<HTMLTextAreaElement>>("editorEl");

  constructor() {
    afterNextRender(() => {
      this.editorEl().nativeElement.focus();
    });
  }

  onType(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    this.content.set(textarea.value);
  }
}`,
    quiz: [
      {
        questionAr:
          "ما الفرق الجوهري بين `input<string>()` و`model<string>()` في Angular 19؟",
        questionEn:
          "What is the key difference between `input<string>()` and `model<string>()` in Angular 19?",
        optionsAr: [
          "`input()` تدعم فقط النصوص بينما `model()` تدعم الأرقام.",
          "`input()` للقراءة فقط داخل الابن، بينما `model()` إشارة قابلة للكتابة تدعم الربط ثنائي الاتجاه `[(value)]`.",
          "`model()` لا تعمل مع `ChangeDetectionStrategy.OnPush`.",
          "`input()` تُطلق حدث تغيير تلقائيًا بينما `model()` لا تفعل ذلك.",
        ],
        optionsEn: [
          "`input()` only supports strings while `model()` supports numbers.",
          "`input()` is read-only inside the child, whereas `model()` is writable and enables two-way `[(value)]` binding.",
          "`model()` does not work with `ChangeDetectionStrategy.OnPush`.",
          "`input()` automatically emits a change output while `model()` does not.",
        ],
        answer: 1,
        explanationAr:
          "`input()` تفرض تدفق بيانات أحادي الاتجاه (للقراءة فقط)، بينما `model()` توفّر `.set()` و`.update()` ومخرج تغيير تلقائي لـ`[(...)]`.",
        explanationEn:
          "`input()` enforces read-only one-way data flow, whereas `model()` exposes `.set()`/`.update()` and a matching change output for `[(...)]`.",
      },
      {
        questionAr:
          'كيف تعرّض محتوى بديلًا داخل فتحة `<ng-content select="[header]">` في Angular 19 عند عدم تمرير عنصر مطابق؟',
        questionEn:
          'How do you render fallback content for a `<ng-content select="[header]">` slot in Angular 19 when nothing matches?',
        optionsAr: [
          'باستخدام السمة `placeholder="..."` على `<ng-content>`.',
          "لا يمكن ذلك إلا باستخدام `viewChildren()`.",
          "بلفّ `<ng-content>` داخل `@else`.",
          'بوضع المحتوى البديل مباشرةً بين وسمَي الفتح والإغلاق `<ng-content select="[header]">بديل</ng-content>`.',
        ],
        optionsEn: [
          'Using a `placeholder="..."` attribute on `<ng-content>`.',
          "Only by checking `viewChildren()` in TypeScript.",
          "Wrapping `<ng-content>` in an `@else` block.",
          'Placing the fallback directly between `<ng-content select="[header]">Fallback</ng-content>`.',
        ],
        answer: 3,
        explanationAr:
          "منذ Angular 18+ يدعم `<ng-content>` المحتوى البديل مباشرةً داخل وسمَي الفتح والإغلاق عند غياب أي عنصر مطابق.",
        explanationEn:
          "Since Angular 18+, `<ng-content>` supports inline fallback content between its opening and closing tags when nothing matches the selector.",
      },
      {
        questionAr:
          "ما المكان الآمن لقراءة إشارة `viewChild.required()` للتركيز على حقل `<input>` عند فتح المكوّن؟",
        questionEn:
          "Where is it safe to read a `viewChild.required()` signal to focus an `<input>` when the component opens?",
        optionsAr: [
          "داخل `afterNextRender()` (أو معالج حدث بعد اكتمال العرض).",
          "مباشرةً في السطر الأول داخل `constructor` قبل العرض.",
          "داخل مُهيّئ `signal()` على مستوى الصنف.",
          "داخل دالة `computed()` تقرأ `nativeElement`.",
        ],
        optionsEn: [
          "Inside `afterNextRender()` (or an event handler after rendering completes).",
          "Directly on the first line of the `constructor` before render.",
          "Inside a class field `signal()` initializer.",
          "Inside a `computed()` reading `nativeElement`.",
        ],
        answer: 0,
        explanationAr:
          "في `constructor` لا يكون DOM قد أُنشئ بعد، لذا تضمن `afterNextRender()` وجود العنصر وتنفيذ `.focus()` بأمان.",
        explanationEn:
          "The DOM does not exist yet in the `constructor`; `afterNextRender()` guarantees the node is mounted before calling `.focus()`.",
      },
      {
        questionAr:
          "ما الفائدة العملية لاستخدام `input.required<string>()` بدلًا من `input<string>()`؟",
        questionEn:
          "What is the practical benefit of `input.required<string>()` over `input<string>()`?",
        optionsAr: [
          "تحويل المدخل تلقائيًا إلى `model()` قابل للكتابة.",
          "إتاحة استخدامه داخل ملفات CSS.",
          "إزالة `undefined` من نوع الإشارة وإجبار مترجم القالب على التأكد من تمرير القيمة من الأب.",
          "السماح بقراءة الإشارة دون أقواس `()`.",
        ],
        optionsEn: [
          "It turns the input into a writable `model()`.",
          "It makes the input available directly inside CSS files.",
          "It removes `undefined` from the signal type and enforces the binding at compile time.",
          "It lets you read the signal without parentheses `()`.",
        ],
        answer: 2,
        explanationAr:
          "`input.required<string>()` تضمن في وقت الترجمة أن المكوّن الأب مرّر القيمة، فتختفي الحاجة لفحوصات `undefined` المتكررة.",
        explanationEn:
          "`input.required<string>()` enforces at compile time that parents pass the binding and narrows the type so `undefined` checks disappear.",
      },
    ],
  },
];
