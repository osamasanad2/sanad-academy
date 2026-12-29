import type { CourseLesson } from "@/data/course-types";

export const angularUnit2Part2: CourseLesson[] = [
  {
    slug: "angular-rxjs-signals-interop",
    titleAr:
      "التكامل بين RxJS وSignals في Angular 19: التدفقات والمشغّلات والتوافق البيني",
    titleEn:
      "RxJS and Signals Interop in Angular 19: Streams, Operators, and Bridges",
    summaryAr:
      "إتقان اختيار الأداة التفاعلية المناسبة بين `Observable` و`Signal`، استخدام مشغّلات RxJS الأساسية (`map` و`filter` و`switchMap` و`debounceTime` و`catchError` و`combineLatest`)، منع تسرّب الذاكرة عبر `takeUntilDestroyed()`، والربط السلس بين العالمين عبر `toSignal()` و`toObservable()` مع نظرة عملية على `resource()` و`rxResource()` في Angular 19.",
    summaryEn:
      "Mastering when to choose `Observable` vs `Signal`, applying essential RxJS operators (`map`, `filter`, `switchMap`, `debounceTime`, `catchError`, `combineLatest`), preventing memory leaks with `takeUntilDestroyed()`, and bridging both worlds with `toSignal()`, `toObservable()`, plus a preview of Angular 19's `resource()` and `rxResource()`.",
    duration: "80 دقيقة",
    source: "https://angular.dev/ecosystem/rxjs-interop",
    prerequisitesAr: [
      "فهم الإشارات الأساسية (`signal()` و`computed()` و`effect()`) ومفهوم سياق الحقن (`injection context`).",
      "إلمام بأساسيات البرمجة غير المتزامنة في TypeScript (الوعود `Promises` والدوال السهمية).",
    ],
    prerequisitesEn: [
      "Comfort with basic Signals (`signal()`, `computed()`, `effect()`) and Angular's injection context.",
      "Familiarity with asynchronous TypeScript (`Promise`, arrow functions, and generics).",
    ],
    objectivesAr: [
      "التمييز بوضوح بين حالة `Signal` المتزامنة وتدفقات `Observable` غير المتزامنة، واختيار الأنسب لكل سيناريو.",
      "تطبيق مشغّلات RxJS الستة الأساسية: `map` و`filter` و`switchMap` و`debounceTime` و`catchError` و`combineLatest`.",
      "منع تسرّب الذاكرة في الاشتراكات اليدوية باستخدام `takeUntilDestroyed()` و`DestroyRef`.",
      "الجسر بين RxJS وSignals عبر `toSignal()` و`toObservable()` واستكشاف `resource()` و`rxResource()` في Angular 19.",
    ],
    objectivesEn: [
      "Distinguish clearly between synchronous `Signal` state and asynchronous `Observable` streams to pick the right tool.",
      "Apply the six core RxJS operators: `map`, `filter`, `switchMap`, `debounceTime`, `catchError`, and `combineLatest`.",
      "Prevent memory leaks in manual subscriptions using `takeUntilDestroyed()` and `DestroyRef`.",
      "Bridge RxJS and Signals using `toSignal()`, `toObservable()`, and preview Angular 19's `resource()` and `rxResource()`.",
    ],
    explanationAr: [
      "الإشارات للحالة المتزامنة، وRxJS للتدفقات الزمنية: بحث بمهلة `debounceTime` وإلغاء طلب سابق بـ`switchMap` ومعالجة خطأ بـ`catchError` ودمج مصادر بـ`combineLatest`. اختيار الأداة بحسب طبيعة المشكلة لا بحسب العادة.",
      "منع تسرب الذاكرة بـ`takeUntilDestroyed()`، والجسر بين العالمين بـ`toSignal()` و`toObservable()` عند الحدود فقط. لا تحوّل كل شيء إلى تدفق ولا كل شيء إلى إشارة؛ الحدود الواضحة هي التصميم.",
    ],
    explanationEn: [
      "Signals are for synchronous state; RxJS is for time-based streams: debounced search with `debounceTime`, cancelling the previous request with `switchMap`, error handling with `catchError`, and combining sources with `combineLatest`. Choose the tool by the problem's nature, not habit.",
      "Prevent memory leaks with `takeUntilDestroyed()`, and bridge the two worlds with `toSignal()`/`toObservable()` only at boundaries. Convert neither everything to streams nor everything to signals; clear boundaries are the design.",
    ],
    sections: [
      {
        title: {
          ar: "متى تستخدم `Signal` ومتى تستخدم `Observable`؟",
          en: "When to use `Signal` vs `Observable`",
        },
        paragraphs: {
          ar: [
            "في **Angular 19** لا يستبدل أحد النموذجين الآخر؛ بل يتكاملان. تُعدّ **الإشارة (`Signal`)** الخيار الأمثل لتمثيل **حالة الواجهة المتزامنة** التي لها قيمة حالية دائمًا (مثل اسم المستخدم، أو عنصر الفلتر المحدّد، أو عدد العناصر في السلة، أو نتيجة محسوبة بـ`computed()`). يمكنك قراءة الإشارة في أي لحظة دون اشتراك أو إلغاء اشتراك.",
            "أما الـ**`Observable`** في RxJS فهو الأنسب لتمثيل **الأحداث والتدفقات غير المتزامنة عبر الزمن** التي تحتاج إلى تنسيق معقّد: مثل البحث الفوري بعد توقّف الكتابة (`debounceTime`)، إلغاء الطلبات السابقة عند صدور طلب جديد (`switchMap`)، إعادة المحاولة (`retry`)، دمج عدّة تدفقات غير متزامنة (`combineLatest`)، أو التعامل مع طلبات الشبكة عبر `HttpClient`.",
            "القاعدة المعمارية الأبسط والأكثر إنتاجية هي: **استخدم RxJS لإدارة الأحداث والتدفقات غير المتزامنة، وحوّل النتيجة النهائية إلى `Signal` لعرضها واشتقاق حالة الواجهة منها.**",
          ],
          en: [
            "In **Angular 19**, Signals and Observables are complementary rather than competing tools. A **Signal** excels at representing **synchronous UI state** that always has a current value (such as the active user, selected filter, cart count, or a derived value via `computed()`). You can read it at any time without subscribing or unsubscribing.",
            "An RxJS **`Observable`** excels at modeling **asynchronous events and streams over time** that require rich orchestration: debouncing typing (`debounceTime`), canceling stale HTTP requests (`switchMap`), retrying failures (`retry`), combining multiple async sources (`combineLatest`), or streaming responses from `HttpClient`.",
            "The cleanest architectural rule of thumb is: **use RxJS to orchestrate async events and streams, then convert the final state into a `Signal` for templates and synchronous derivations.**",
          ],
        },
        table: {
          title: {
            ar: "مقارنة عملية بين `Signal` و`Observable` في Angular 19",
            en: "Practical comparison: `Signal` vs `Observable` in Angular 19",
          },
          headers: {
            ar: ["المعيار", "`Signal`", "`Observable` (RxJS)"],
            en: ["Criterion", "`Signal`", "`Observable` (RxJS)"],
          },
          rows: [
            {
              cellsAr: [
                "وجود قيمة حالية دائمًا",
                "نعم (تُقرأ مباشرة عبر `()`)",
                "لا (قد يكون كسولًا أو لم يُصدر بعد)",
              ],
              cellsEn: [
                "Always has a current value",
                "Yes (read synchronously with `()`)",
                "No (lazy; may emit later or never)",
              ],
            },
            {
              cellsAr: [
                "إدارة الذاكرة والإلغاء",
                "تلقائية تمامًا دون اشتراكات",
                "تتطلّب `async` pipe أو `takeUntilDestroyed()` أو `toSignal()`",
              ],
              cellsEn: [
                "Cleanup & memory",
                "Automatic—no subscriptions",
                "Requires `async` pipe, `takeUntilDestroyed()`, or `toSignal()`",
              ],
            },
            {
              cellsAr: [
                "نقطة القوة الأساسية",
                "حالة الواجهة المشتقّة بـ`computed()`",
                "توقيت الأحداث وإلغاء الطلبات وتنسيق الشبكة",
              ],
              cellsEn: [
                "Primary strength",
                "Synchronous UI state and `computed()` derivations",
                "Timing, cancellation, retries, and stream coordination",
              ],
            },
            {
              cellsAr: [
                "أمثلة شائعة",
                "الوضع الليلي، القائمة المفتوحة، نموذج التصفية",
                "`HttpClient`, WebSockets, البحث المؤجّل",
              ],
              cellsEn: [
                "Common examples",
                "Theme toggle, modal open state, filter summary",
                "`HttpClient`, WebSockets, debounced search",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مشغّلات RxJS الأساسية: `map` و`filter` و`switchMap` و`debounceTime` و`catchError` و`combineLatest`",
          en: "Essential RxJS operators: `map`, `filter`, `switchMap`, `debounceTime`, `catchError`, and `combineLatest`",
        },
        paragraphs: {
          ar: [
            "تمرّر المشغّلات داخل الدالة **`pipe(...)`** لتحويل التدفق دون تعديل المصدر الأصلي. يطبّق **`map`** تحويلاً بسيطًا على كل قيمة (مثل استخراج `res.items` أو تنظيف المسافات بـ`trim()`)، بينما يمنع **`filter`** مرور القيم التي لا تحقق الشرط (مثل تجاهل استعلامات البحث الأقصر من حرفين).",
            "في واجهات البحث الفوري، ندمج **`debounceTime(300)`** للانتظار 300 ملي ثانية بعد آخر ضغطة مفتاح قبل إرسال الطلب، ثم **`switchMap`** التي تشترك في الـ`Observable` الداخلي (مثل طلب HTTP) وتُلغي تلقائيًا أي طلب سابق لم يكتمل بعد إذا وصلت قيمة جديدة—وهذا يقضي على **سباقات الاستجابة (`race conditions`)**.",
            "أما **`catchError`** فيجب وضعه **داخل الـ`Observable` الداخلي** الذي يرجعه `switchMap` إذا أردت أن يستمر التدفق الخارجي للبحث في العمل بعد حدوث خطأ في طلب واحد! وأخيرًا، تدمج **`combineLatest([streamA$, streamB$])`** أحدث قيمة من كل تدفق وتصدر مصفوفة كلما تغيّر أي منها (بعد أن يصدر كل تدفق قيمة واحدة على الأقل).",
          ],
          en: [
            "RxJS operators chain inside **`.pipe(...)`** to transform streams declaratively. **`map`** transforms each emitted value (e.g., trimming whitespace or projecting `res.items`), while **`filter`** drops values that fail a predicate (e.g., ignoring queries shorter than two characters).",
            "For typeahead search, pair **`debounceTime(300)`**—to wait 300ms after the user pauses typing—with **`switchMap`**. Whenever a new query emits, `switchMap` cancels the previous in-flight HTTP request and switches to the latest one, completely eliminating **stale response race conditions**.",
            "Place **`catchError`** **inside the inner observable** returned by `switchMap` when you want the outer search stream to stay alive after a failed request! Finally, **`combineLatest([streamA$, streamB$])`** combines the latest emission from multiple streams whenever any of them updates (once every source has emitted at least once).",
          ],
        },
        code: {
          language: "TS",
          snippet: `import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  of,
  switchMap,
} from "rxjs";

// دمج تدفق البحث مع الفئة المختارة
const results$ = combineLatest([
  searchControl.valueChanges.pipe(
    map((raw) => raw.trim()),
    debounceTime(300),
    distinctUntilChanged(),
    filter((q) => q.length === 0 || q.length >= 2),
  ),
  category$,
]).pipe(
  switchMap(([query, category]) =>
    this.api.searchCourses(query, category).pipe(
      // إبقاء catchError داخل switchMap لتبقى الكتابة اللاحقة مطلقة للطلبات
      catchError(() => of([] as Course[])),
    ),
  ),
);`,
          expectedOutput: "كتابة حرف واحد ← لا طلب بحث\nكتابة 'an' والتوقف 300ms ← طلب بحث واحد بـ an والفئة المختارة\nخطأ في الطلب ← قائمة فارغة، والكتابة التالية تطلق طلبًا جديدًا",
          explanation: {
            ar: "ننظّف النص بـ`map`، نؤجّل التنفيذ بـ`debounceTime`، نصفّي القيم غير الصالحة بـ`filter`، ندمج الفئة بـ`combineLatest`، ونلغي الطلبات القديمة بـ`switchMap` مع إبقاء `catchError` داخليًا حتى لا يموت التدفق عند أول خطأ.",
            en: "We normalize input with `map`, throttle bursts with `debounceTime`, guard invalid lengths with `filter`, combine the category via `combineLatest`, and cancel stale requests with `switchMap`—keeping `catchError` inner so errors never kill the outer stream.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "موضع `catchError` يغيّر سلوك التدفق بالكامل",
            en: "`catchError` placement changes stream survival",
          },
          body: {
            ar: "إذا وضعت `catchError` على التدفق الخارجي بعد `switchMap`، فإن أول خطأ HTTP سيكمل التدفق الخارجي (`complete`) ويتوقف البحث عن الاستجابة لأي حرف يكتبه المستخدم لاحقًا.",
            en: "Placing `catchError` on the outer pipeline after `switchMap` completes the outer stream on the first HTTP failure—subsequent keystrokes will silently stop triggering searches.",
          },
        },
      },
      {
        title: {
          ar: "منع تسرّب الذاكرة باستخدام `takeUntilDestroyed()`",
          en: "Preventing memory leaks with `takeUntilDestroyed()`",
        },
        paragraphs: {
          ar: [
            "عند الاشتراك اليدوي عبر `.subscribe()` داخل مكوّن أو خدمة، يبقى الاشتراك حيًا حتى يكمل التدفق أو تُلغيه صراحةً. بالنسبة للتدفقات طويلة العمر (مثل `interval` أو `fromEvent` أو `Router.events` أو `Subject` مشترك)، فإن نسيان إلغاء الاشتراك يسبّب **تسرّبًا للذاكرة (`memory leak`)** وتنفيذ شيفرة على مكوّنات مدمّرة.",
            "يوفّر Angular في الحزمة **`@angular/core/rxjs-interop`** المشغّل **`takeUntilDestroyed()`**. عند استدعائه داخل **سياق الحقن (`injection context`)** مثل `constructor` أو مُهيِّئ حقل، فإنه يلتقط `DestroyRef` الحالي تلقائيًا ويُلغي الاشتراك فور تدمير المكوّن أو الخدمة.",
            "أما إذا كنت تشترك **خارج سياق الحقن** (مثل داخل دالة `ngOnInit()` أو معالج حدث نقر)، فاحقن **`private readonly destroyRef = inject(DestroyRef)`** كحقل في الصنف، ثم مرّره صراحةً: **`takeUntilDestroyed(this.destroyRef)`**.",
          ],
          en: [
            "Manual `.subscribe()` calls keep subscriptions alive until the stream completes or you unsubscribe. For long-lived streams—such as `interval`, `fromEvent`, `Router.events`, or shared `Subject`s—forgetting to unsubscribe causes **memory leaks** and callbacks running against destroyed components.",
            "Angular ships **`takeUntilDestroyed()`** in **`@angular/core/rxjs-interop`**. Inside an **injection context** (a `constructor` or field initializer), it automatically grabs the current `DestroyRef` and completes the subscription when the host component or service is destroyed.",
            "When subscribing **outside an injection context** (for example inside `ngOnInit()` or a click handler), inject **`private readonly destroyRef = inject(DestroyRef)`** as a class field and pass it explicitly: **`takeUntilDestroyed(this.destroyRef)`**.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { Component, DestroyRef, inject } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { interval } from "rxjs";

@Component({
  selector: "app-session-timer",
  template: \`<p>الثواني المنقضية: {{ seconds }}</p>\`,
})
export class SessionTimerComponent {
  private readonly destroyRef = inject(DestroyRef);
  seconds = 0;

  constructor() {
    // داخل سياق الحقن: لا حاجة إلى وسيط
    interval(1000)
      .pipe(takeUntilDestroyed())
      .subscribe((tick) => {
        this.seconds = tick + 1;
      });
  }

  startExtraPoll(poll$: ReturnType<typeof interval>): void {
    // خارج سياق الحقن: مرّر this.destroyRef صراحة
    poll$.pipe(takeUntilDestroyed(this.destroyRef)).subscribe();
  }
}`,
          expectedOutput: "[يظهر] الثواني المنقضية: 1 ← 2 ← 3 ...\nإزالة المكوّن ← يتوقف الاشتراك فورًا",
          explanation: {
            ar: "نستدعي `takeUntilDestroyed()` بلا معاملات داخل `constructor`، ونمرّر `this.destroyRef` صراحةً عند الاشتراك داخل دالة عادية.",
            en: "Call `takeUntilDestroyed()` with no arguments inside the constructor, and pass `this.destroyRef` explicitly when subscribing inside a regular method.",
          },
        },
      },
      {
        title: {
          ar: "الجسر بين العالمين: `toSignal()` و`toObservable()` ونظرة على `resource()` و`rxResource()`",
          en: "Bridging both worlds: `toSignal()`, `toObservable()`, and previewing `resource()` / `rxResource()`",
        },
        paragraphs: {
          ar: [
            "الدالة **`toSignal(observable$, options)`** (من `@angular/core/rxjs-interop`) تشترك في الـ`Observable` وتُعيد إشارة للقراءة فقط وتُلغي الاشتراك تلقائيًا عند تدمير المكوّن. مرّر **`{ initialValue: [] }`** لتجنّب النوع `T | undefined`، أو **`{ requireSync: true }`** فقط مع المصادر المتزامنة مثل `BehaviorSubject`. يجب استدعاء `toSignal()` داخل سياق الحقن (أو تمرير `{ injector }`).",
            "بالاتجاه المعاكس، تحوّل **`toObservable(mySignal)`** إشارةً إلى `Observable` حتى تتمكّن من تمريرها إلى مشغّلات مثل `debounceTime` و`switchMap`. انتبه إلى أن `toObservable()` يستخدم `effect()` داخليًا لإصدار القيم، لذا فإن التحديثات المتزامنة المتتالية في اللحظة نفسها قد تُصدر **القيمة النهائية فقط**.",
            "وفي **Angular 19**، ظهرت واجهتا **`resource()`** (تجريبية في `@angular/core`) و**`rxResource()`** (تجريبية في `@angular/core/rxjs-interop`) لتمثيل **البيانات غير المتزامنة المعتمدة على إشارة طلب (`request`)** مباشرةً كإشارات جاهزة: `value()` و`isLoading()` و`error()` و`status()`، مع إلغاء تلقائي للطلبات القديمة عبر `AbortSignal` في `resource()` أو إلغاء الاشتراك في `rxResource()`.",
          ],
          en: [
            "**`toSignal(observable$, options)`** (from `@angular/core/rxjs-interop`) subscribes to an observable, exposes its latest value as a read-only `Signal`, and automatically unsubscribes on destroy. Provide **`{ initialValue: [] }`** to avoid `T | undefined`, or **`{ requireSync: true }`** only for synchronous sources like `BehaviorSubject`. Call it inside an injection context (or pass `{ injector }`).",
            "In the reverse direction, **`toObservable(mySignal)`** turns a signal into an `Observable` so you can apply `debounceTime`, `switchMap`, and friends. Because it uses an `effect()` internally, multiple synchronous writes in the same turn typically emit only the **final stabilized value**.",
            "In **Angular 19**, the experimental **`resource()`** (`@angular/core`) and **`rxResource()`** (`@angular/core/rxjs-interop`) APIs unify async data fetching with signals. You declare a reactive `request` function and a `loader` (Promise-based for `resource()`, Observable-based for `rxResource()`), and Angular exposes `value()`, `isLoading()`, `error()`, and `reload()`—automatically aborting stale requests.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { Component, inject, signal } from "@angular/core";
import { rxResource, toObservable, toSignal } from "@angular/core/rxjs-interop";
import { debounceTime, distinctUntilChanged, switchMap, of, catchError } from "rxjs";

@Component({
  selector: "app-catalog-preview",
  template: \`
    <input [value]="query()" (input)="query.set($any($event.target).value)" />
    @if (coursesResource.isLoading()) {
      <p>جارٍ التحميل...</p>
    } @else if (coursesResource.error()) {
      <p>تعذّر جلب الدورات.</p>
    } @else {
      @for (c of coursesResource.value() ?? []; track c.id) {
        <div>{{ c.title }}</div>
      }
    }
  \`,
})
export class CatalogPreviewComponent {
  private readonly api = inject(CourseApiService);
  readonly query = signal("");

  // جسر التوافق الكلاسيكي: Signal ← Observable ← Signal
  readonly debouncedResults = toSignal(
    toObservable(this.query).pipe(
      debounceTime(300),
      distinctUntilChanged(),
      switchMap((q) => this.api.search(q).pipe(catchError(() => of([])))),
    ),
    { initialValue: [] },
  );

  // معاينة rxResource() التجريبية في Angular 19
  readonly coursesResource = rxResource({
    request: () => ({ q: this.query().trim() }),
    loader: ({ request }) => this.api.search(request.q),
  });
}`,
          expectedOutput: "أثناء الجلب ← جارٍ التحميل...\nعند خطأ ← تعذّر جلب الدورات.\nعند النجاح ← عناوين الدورات المطابقة لبحثك",
          explanation: {
            ar: "يوضح المثال النمطين معًا: الجسر الكلاسيكي المستقر `toObservable -> switchMap -> toSignal`، ومعاينة `rxResource()` التجريبية في Angular 19 التي توفّر `isLoading()` و`error()` و`value()` تلقائيًا.",
            en: "This example contrasts the stable `toObservable -> switchMap -> toSignal` bridge with Angular 19's experimental `rxResource()`, which gives you `isLoading()`, `error()`, and `value()` out of the box.",
          },
        },
        callout: {
          kind: "note",
          title: {
            ar: "حالة استقرار `resource()` و`rxResource()` في Angular 19",
            en: "Stability status of `resource()` and `rxResource()` in Angular 19",
          },
          body: {
            ar: "تُعدّ `resource()` و`rxResource()` في **Angular 19** واجهات **تجريبية (`experimental`)** قد تتغيّر بعض تفاصيلها في الإصدارات اللاحقة. للتطبيقات الإنتاجية اليوم، استخدم `toSignal()` و`toObservable()` مع `HttpClient` كخيار مستقر وموثوق.",
            en: "In **Angular 19**, `resource()` and `rxResource()` are marked **experimental** and their API shape may evolve. For production apps today, prefer the stable `toSignal()` / `toObservable()` + `HttpClient` pattern.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تداخل الاشتراكات (`nested subscribe`) بدل `switchMap`",
          en: "Nested `.subscribe()` calls instead of `switchMap`",
        },
        body: {
          ar: "كتابة `a$.subscribe(a => b$(a).subscribe(...))` تُخفي الأخطاء وتسبّب تسرّب الاشتراكات وتنتج سباقات استجابة. استبدلها دائمًا بـ`switchMap` أو `concatMap` أو `exhaustMap`.",
          en: "Nesting `.subscribe()` inside another `.subscribe()` hides errors, leaks inner subscriptions, and causes race conditions. Always flatten streams with `switchMap`, `concatMap`, or `exhaustMap`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استدعاء `toSignal()` داخل دالة نقر أو `ngOnInit` دون `injector`",
          en: "Calling `toSignal()` outside an injection context without `{ injector }`",
        },
        body: {
          ar: "يرمي Angular خطأ وقت التشغيل `NG0203` إذا استُدعيت `toSignal()` أو `takeUntilDestroyed()` خارج `constructor` أو مُهيِّئ الحقول دون تمرير `Injector` أو `DestroyRef`.",
          en: "Angular throws `NG0203` at runtime if `toSignal()` or `takeUntilDestroyed()` is called outside a constructor or field initializer without explicitly passing `injector` or `destroyRef`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `requireSync: true` مع `Observable` غير متزامن",
          en: "Using `requireSync: true` with an async `Observable`",
        },
        body: {
          ar: "طلبات `HttpClient` لا تُصدر قيمة لحظة الاشتراك؛ استخدام `{ requireSync: true }` معها يرمي خطأ فورًا. مرّر `{ initialValue: ... }` بدلًا من ذلك.",
          en: "`HttpClient` observables never emit synchronously upon subscription. Passing `{ requireSync: true }` throws immediately—use `{ initialValue: ... }` instead.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بحث فوري آمن باستخدام `toObservable()` و`switchMap` و`toSignal()`",
          en: "Exercise 1: Race-free live search with `toObservable()`, `switchMap`, and `toSignal()`",
        },
        prompt: {
          ar: "ابنِ خدمة أو مكوّنًا يستقبل إشارة `searchTerm = signal('')`، يؤجّل الإرسال 250ms، يتجاهل القيم المكرّرة، يبحث عبر دالة وهمية تُرجع `Observable<string[]>`، يعالج الخطأ داخليًا بإرجاع `[]`، ويحوّل النتيجة إلى إشارة `results` بقيمة ابتدائية `[]`.",
          en: "Build a component or service taking `searchTerm = signal('')`, debouncing by 250ms, ignoring duplicates, querying a mock `Observable<string[]>` method, catching errors inside `switchMap` with `[]`, and exposing `results` via `toSignal()`.",
        },
        requirements: {
          ar: [
            "لا تستخدم `.subscribe()` يدويًا.",
            "ضع `catchError` داخل `switchMap` ليظل البحث حيًا بعد الخطأ.",
            "وفّر `initialValue: []` لدالة `toSignal()`.",
          ],
          en: [
            "Do not use a manual `.subscribe()` call.",
            "Place `catchError` inside `switchMap` so the outer stream survives errors.",
            "Provide `initialValue: []` to `toSignal()`.",
          ],
        },
        hint: {
          ar: "ابدأ بـ`toObservable(this.searchTerm).pipe(map(v => v.trim()), debounceTime(250), distinctUntilChanged(), switchMap(...))` ثم لفّ السلسلة بـ`toSignal(..., { initialValue: [] })`.",
          en: "Start with `toObservable(this.searchTerm).pipe(map(v => v.trim()), debounceTime(250), distinctUntilChanged(), switchMap(...))` and wrap it in `toSignal(..., { initialValue: [] })`.",
        },
        solution: {
          language: "TS",
          code: `import { ChangeDetectionStrategy, Component, signal } from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import {
  catchError,
  debounceTime,
  delay,
  distinctUntilChanged,
  map,
  of,
  switchMap,
} from "rxjs";

@Component({
  selector: "app-live-search",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <input
      type="search"
      [value]="searchTerm()"
      (input)="searchTerm.set($any($event.target).value)"
      placeholder="ابحث عن درس..."
    />
    <ul>
      @for (item of results(); track item) {
        <li>{{ item }}</li>
      }
    </ul>
  \`,
})
export class LiveSearchComponent {
  private readonly catalog = ["Signals", "RxJS Interop", "HttpClient", "Routing"];
  readonly searchTerm = signal("");

  readonly results = toSignal(
    toObservable(this.searchTerm).pipe(
      map((raw) => raw.trim().toLowerCase()),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((term) =>
        this.mockSearch(term).pipe(catchError(() => of([] as string[]))),
      ),
    ),
    { initialValue: [] as string[] },
  );

  private mockSearch(term: string) {
    const matches = term
      ? this.catalog.filter((item) => item.toLowerCase().includes(term))
      : this.catalog;
    return of(matches).pipe(delay(200));
  }
}`,
          explanation: {
            ar: "لا يوجد أي اشتراك يدوي: `toSignal()` يدير الاشتراك والإلغاء تلقائيًا، و`switchMap` يلغي الطلبات المتأخرة.",
            en: "Zero manual subscriptions: `toSignal()` manages subscribe/unsubscribe automatically, and `switchMap` cancels stale mock requests.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `Signal` لحالة الواجهة المتزامنة و`Observable` لتنسيق الأحداث والتدفقات غير المتزامنة عبر الزمن.",
      "مشغّلات البحث الذهبية هي: `debounceTime` ثم `distinctUntilChanged` ثم `switchMap` مع `catchError` داخلي.",
      "احمِ الاشتراكات اليدوية دائمًا بـ`takeUntilDestroyed()` (ومرّر `DestroyRef` خارج سياق الحقن).",
      "يوفّر `@angular/core/rxjs-interop` أداتي `toSignal()` و`toObservable()` المستقرتين للربط السلس بين العالمين.",
      "توفّر Angular 19 معاينة تجريبية لـ`resource()` و`rxResource()` لتبسيط الجلب غير المتزامن المبني على الإشارات.",
    ],
    takeawaysEn: [
      "Use `Signal` for synchronous UI state and `Observable` for coordinating async streams over time.",
      "The golden search pipeline is `debounceTime` -> `distinctUntilChanged` -> `switchMap` with an inner `catchError`.",
      "Always guard manual subscriptions with `takeUntilDestroyed()` (passing `DestroyRef` outside injection contexts).",
      "`@angular/core/rxjs-interop` gives you stable `toSignal()` and `toObservable()` bridges between both models.",
      "Angular 19 previews experimental `resource()` and `rxResource()` APIs for signal-driven async loading.",
    ],
    glossary: [
      {
        term: "switchMap",
        definition: {
          ar: "مشغّل RxJS يلغي الاشتراك في الـ`Observable` الداخلي السابق فور صدور قيمة جديدة من المصدر.",
          en: "An RxJS flattening operator that cancels the previous inner observable whenever a new source value arrives.",
        },
      },
      {
        term: "takeUntilDestroyed()",
        definition: {
          ar: "مشغّل من `@angular/core/rxjs-interop` يُكمل الاشتراك تلقائيًا عند تدمير المكوّن أو الخدمة.",
          en: "An `@angular/core/rxjs-interop` operator that automatically completes a subscription when the host context is destroyed.",
        },
      },
      {
        term: "toSignal()",
        definition: {
          ar: "دالة تحوّل `Observable` إلى `Signal` للقراءة فقط مع إدارة تلقائية لإلغاء الاشتراك.",
          en: "A bridge function that subscribes to an `Observable` and exposes its latest value as a read-only `Signal`.",
        },
      },
      {
        term: "toObservable()",
        definition: {
          ar: "دالة تحوّل `Signal` إلى `Observable` لتمكين استخدام مشغّلات RxJS معها.",
          en: "A bridge function that converts a `Signal` into an `Observable` so it can be piped through RxJS operators.",
        },
      },
      {
        term: "rxResource()",
        definition: {
          ar: "واجهة تجريبية في Angular 19 تجلب البيانات غير المتزامنة عبر `Observable` وتُرجع إشارات `value` و`isLoading` و`error`.",
          en: "An experimental Angular 19 API that loads Observable-backed data reactively and exposes `value`, `isLoading`, and `error` signals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { ChangeDetectionStrategy, Component, DestroyRef, inject, signal } from "@angular/core";
import { takeUntilDestroyed, toObservable, toSignal } from "@angular/core/rxjs-interop";
import {
  catchError,
  combineLatest,
  debounceTime,
  distinctUntilChanged,
  filter,
  map,
  of,
  switchMap,
} from "rxjs";

interface TopicItem {
  id: string;
  title: string;
  track: "all" | "signals" | "rxjs";
}

@Component({
  selector: "app-interop-demo",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section>
      <input
        type="search"
        [value]="query()"
        (input)="query.set($any($event.target).value)"
        placeholder="ابحث..."
      />
      <button type="button" (click)="track.set('all')">الكل</button>
      <button type="button" (click)="track.set('signals')">Signals</button>
      <button type="button" (click)="track.set('rxjs')">RxJS</button>

      <ul>
        @for (item of visibleTopics(); track item.id) {
          <li>{{ item.title }} ({{ item.track }})</li>
        }
      </ul>
    </section>
  \`,
})
export class InteropDemoComponent {
  private readonly destroyRef = inject(DestroyRef);
  readonly query = signal("");
  readonly track = signal<"all" | "signals" | "rxjs">("all");

  private readonly items: TopicItem[] = [
    { id: "1", title: "computed() & linkedSignal()", track: "signals" },
    { id: "2", title: "switchMap & debounceTime", track: "rxjs" },
    { id: "3", title: "toSignal() bridge", track: "signals" },
  ];

  readonly visibleTopics = toSignal(
    combineLatest([
      toObservable(this.query).pipe(
        map((v) => v.trim().toLowerCase()),
        debounceTime(200),
        distinctUntilChanged(),
        filter((q) => q.length === 0 || q.length >= 2),
      ),
      toObservable(this.track),
    ]).pipe(
      switchMap(([q, t]) =>
        of(
          this.items.filter(
            (item) =>
              (t === "all" || item.track === t) &&
              item.title.toLowerCase().includes(q),
          ),
        ).pipe(catchError(() => of([] as TopicItem[]))),
      ),
    ),
    { initialValue: this.items },
  );

  logTrackChanges(stream$: ReturnType<typeof toObservable<string>>): void {
    stream$
      .pipe(takeUntilDestroyed(this.destroyRef))
      .subscribe((value) => console.log("Track:", value));
  }
}`,
    quiz: [
      {
        questionAr:
          "ما المشغّل الأنسب لإلغاء طلب HTTP السابق تلقائيًا عند كتابة حرف جديد في مربع البحث؟",
        questionEn:
          "Which RxJS operator automatically cancels the previous HTTP request when a new search character is typed?",
        optionsAr: ["`map`", "`switchMap`", "`combineLatest`", "`filter`"],
        optionsEn: ["`map`", "`switchMap`", "`combineLatest`", "`filter`"],
        answer: 1,
        explanationAr:
          "`switchMap` يلغي الاشتراك في الطلب الداخلي السابق فور صدور قيمة جديدة، مما يمنع سباقات الاستجابة.",
        explanationEn:
          "`switchMap` unsubscribes from the previous inner request whenever a new value emits, preventing stale response race conditions.",
      },
      {
        questionAr:
          "أين يجب وضع `catchError` في تدفق بحث يستخدم `switchMap` حتى يستمر البحث في العمل بعد فشل طلب واحد؟",
        questionEn:
          "Where should `catchError` be placed in a `switchMap`-based search stream so subsequent keystrokes keep working after one failure?",
        optionsAr: [
          "قبل `debounceTime`.",
          "بعد `toSignal()`.",
          "على التدفق الخارجي بعد `switchMap`.",
          "داخل الـ`Observable` الداخلي الذي يُرجعه `switchMap`.",
        ],
        optionsEn: [
          "Before `debounceTime`.",
          "After `toSignal()`.",
          "On the outer stream after `switchMap`.",
          "Inside the inner `Observable` returned by `switchMap`.",
        ],
        answer: 3,
        explanationAr:
          "وضع `catchError` داخل الـ`Observable` الداخلي يعالج خطأ ذلك الطلب فقط ويُبقي التدفق الخارجي حيًا للمدخلات التالية.",
        explanationEn:
          "Placing `catchError` inside the inner observable catches only that failed request while keeping the outer search stream alive.",
      },
      {
        questionAr:
          "ماذا تفعل إذا أردت استدعاء `takeUntilDestroyed()` داخل دالة عادية خارج `constructor`؟",
        questionEn:
          "What must you do when calling `takeUntilDestroyed()` inside a regular method outside the constructor?",
        optionsAr: [
          "حقن `DestroyRef` كحقل في الصنف وتمريره كمعامل: `takeUntilDestroyed(this.destroyRef)`.",
          "استبدالها بـ`distinctUntilChanged()`.",
          "استدعاء `toObservable()` قبلها.",
          "لا حاجة لأي معامل إضافي في أي مكان.",
        ],
        optionsEn: [
          "Inject `DestroyRef` as a class field and pass it explicitly: `takeUntilDestroyed(this.destroyRef)`.",
          "Replace it with `distinctUntilChanged()`.",
          "Wrap it with `toObservable()` first.",
          "No extra argument is ever required.",
        ],
        answer: 0,
        explanationAr:
          "خارج سياق الحقن يجب تمرير `DestroyRef` صراحةً لتجنّب خطأ `NG0203`.",
        explanationEn:
          "Outside an injection context, `DestroyRef` must be passed explicitly to avoid the `NG0203` runtime error.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لتحويل طلب `HttpClient` غير متزامن إلى `Signal` باستخدام `toSignal()`؟",
        questionEn:
          "What is the safe way to convert an async `HttpClient` observable into a `Signal` using `toSignal()`?",
        optionsAr: [
          "تمرير `{ requireSync: true }`.",
          "استدعاء `subscribe()` داخل `computed()`.",
          "تمرير `{ initialValue: ... }` حتى لا تبدأ الإشارة بقيمة `undefined`.",
          "تمرير `effect()` كخيار ثانٍ.",
        ],
        optionsEn: [
          "Pass `{ requireSync: true }`.",
          "Call `subscribe()` inside `computed()`.",
          "Provide `{ initialValue: ... }` so the signal has a defined initial value.",
          "Pass an `effect()` as the second option.",
        ],
        answer: 2,
        explanationAr:
          "طلبات HTTP لا تُصدر قيمة لحظة الاشتراك، لذا فإن `{ initialValue }` يوفر قيمة أولية آمنة بينما `{ requireSync: true }` يرمي خطأ.",
        explanationEn:
          "HTTP observables do not emit synchronously on subscription; `{ initialValue }` provides a safe starting value while `{ requireSync: true }` throws.",
      },
    ],
  },
  {
    slug: "angular-http-interceptors",
    titleAr:
      "التواصل عبر HTTP وInterceptors الوظيفية وأمان الطلبات في Angular 19",
    titleEn:
      "HTTP Communication, Functional Interceptors, and Request Security in Angular 19",
    summaryAr:
      "إعداد `HttpClient` الحديث عبر `provideHttpClient(withInterceptors([...]))`، تنفيذ عمليات GET وPOST وPUT وDELETE بأنواع TypeScript دقيقة، بناء معترضات وظيفية (`HttpInterceptorFn`) لترويسات المصادقة والتسجيل ومعالجة الأخطاء، إدارة حالات التحميل والخطأ بـ`catchError`، وحماية التطبيق عبر `withXsrfConfiguration` دون تضمين أي أسرار في الواجهة.",
    summaryEn:
      "Configuring modern `HttpClient` with `provideHttpClient(withInterceptors([...]))`, performing typed GET/POST/PUT/DELETE requests, authoring functional `HttpInterceptorFn` interceptors for auth headers, logging, and error mapping, managing loading/error state with `catchError`, and securing requests with `withXsrfConfiguration` while never embedding secrets in frontend code.",
    duration: "75 دقيقة",
    source: "https://angular.dev/guide/http",
    prerequisitesAr: [
      "فهم الحقن بالاعتماديات (`inject()`) وإعداد التطبيق في `app.config.ts`.",
      "إتقان مشغّلات RxJS الأساسية مثل `catchError` و`finalize` و`map`.",
    ],
    prerequisitesEn: [
      "Understanding `inject()` dependency injection and `app.config.ts` providers.",
      "Familiarity with RxJS operators like `catchError`, `finalize`, and `map`.",
    ],
    objectivesAr: [
      "إعداد `provideHttpClient` مع `withInterceptors` و`withFetch` و`withXsrfConfiguration` في `app.config.ts`.",
      "كتابة خدمة API بأنواع TypeScript دقيقة لعمليات GET وPOST وPUT وDELETE.",
      "بناء معترضات وظيفية (`HttpInterceptorFn`) لإضافة الترويسات والتسجيل وتحويل الأخطاء مع احترام عدم التبدّل (`clone()`).",
      "تطبيق أفضل ممارسات الأمان: عدم تضمين مفاتيح API السرية في شيفرة المتصفح وفهم حماية CSRF/XSRF.",
    ],
    objectivesEn: [
      "Configure `provideHttpClient` with `withInterceptors`, `withFetch`, and `withXsrfConfiguration` in `app.config.ts`.",
      "Write a strongly typed API service supporting GET, POST, PUT, and DELETE operations.",
      "Author functional `HttpInterceptorFn` interceptors for auth headers, logging, and error mapping using immutable `req.clone()`.",
      "Apply frontend security fundamentals: never embed API secrets in client bundles and configure CSRF/XSRF protection.",
    ],
    explanationAr: [
      "عميل HTTP الحديث يُعدّ بـ`provideHttpClient` مع معترضات وظيفية: ترويسات مصادقة، وتسجيل، ومعالجة أخطاء موحدة، وحماية XSRF بإعداد صريح. العمليات بأنواع دقيقة، وحالات تحميل وخطأ وفراغ ثلاثتها مصممة لا التحميل وحده.",
      "لا تضع رمز المصادقة في تخزين متصفح مكشوف دون فهم التهديد، ولا تعرض رسائل خادم خام للمستخدم. كل طلب شبكي في تطبيق حقيقي يحتاج مهلة وإلغاءً عند مغادرة الصفحة.",
    ],
    explanationEn: [
      "The modern HTTP client is configured with `provideHttpClient` and functional interceptors: auth headers, logging, unified error handling, and explicit XSRF protection. Operations are precisely typed, and loading, error, and empty states are all designed — not loading alone.",
      "Do not put auth tokens in exposed browser storage without understanding the threat, and never show raw server messages to users. Every network request in a real app needs a timeout and cancellation on leaving the page.",
    ],
    sections: [
      {
        title: {
          ar: "إعداد `provideHttpClient` والمعترضات الوظيفية في `app.config.ts`",
          en: "Configuring `provideHttpClient` and functional interceptors in `app.config.ts`",
        },
        paragraphs: {
          ar: [
            "في التطبيقات المستقلة (`standalone`) في Angular 19، نفعّل عميل HTTP بإضافة **`provideHttpClient(...)`** داخل مصفوفة `providers` في `app.config.ts`. يوصي توثيق `angular.dev` بتفعيل الميزات عبر دوال مساعدة واضحة وقابلة للتهذيب (`tree-shakable`): **`withInterceptors([...])`** لتسجيل المعترضات الوظيفية، و**`withFetch()`** لاستخدام واجهة `fetch` الحديثة (خاصة مع SSR).",
            "تُنفَّذ المعترضات بالترتيب الذي تُسجَّل به داخل `withInterceptors([a, b])`: يمرّ الطلب الصادر عبر `a` ثم `b` ثم الخادم، بينما تعود الاستجابة عبر `b` ثم `a`. هذا الترتيب الحتمي يجعل تتبّع سلوك الطلبات والأخطاء أوضح بكثير مقارنةً بالمعترضات الصفّية القديمة.",
          ],
          en: [
            "In standalone Angular 19 apps, enable HTTP by adding **`provideHttpClient(...)`** to `providers` in `app.config.ts`. Official `angular.dev` docs recommend composable, tree-shakable feature functions: **`withInterceptors([...])`** to register functional interceptors, and **`withFetch()`** to back requests with the standard Fetch API (recommended for SSR).",
            "Interceptors execute in registration order inside `withInterceptors([a, b])`: outgoing requests flow `a -> b -> server`, while responses unwind `b -> a`. This explicit order makes request pipelines, timing logs, and error mapping predictable and easy to reason about.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { ApplicationConfig } from "@angular/core";
import {
  provideHttpClient,
  withFetch,
  withInterceptors,
  withXsrfConfiguration,
} from "@angular/common/http";
import { authInterceptor } from "./core/interceptors/auth.interceptor";
import { loggingInterceptor } from "./core/interceptors/logging.interceptor";
import { errorInterceptor } from "./core/interceptors/error.interceptor";

export const appConfig: ApplicationConfig = {
  providers: [
    provideHttpClient(
      withFetch(),
      withXsrfConfiguration({
        cookieName: "XSRF-TOKEN",
        headerName: "X-XSRF-TOKEN",
      }),
      withInterceptors([authInterceptor, loggingInterceptor, errorInterceptor]),
    ),
  ],
};`,
          expectedOutput: "طلبات HTTP تمر بالمعترضات بالترتيب: auth ← logging ← error\nوطلبات التعديل تحمل ترويسة X-XSRF-TOKEN من كوكي XSRF-TOKEN",
          explanation: {
            ar: "تفعيل `fetch`، إعداد حماية XSRF لاسم الكوكي والترويسة المتوقعَين من الخادم، ثم تسجيل المعترضات بترتيب تنفيذ صريح.",
            en: "Enables Fetch API, configures XSRF cookie/header names expected by the backend, and registers functional interceptors in explicit execution order.",
          },
        },
      },
      {
        title: {
          ar: "طلبات GET وPOST وPUT وDELETE بأنواع TypeScript دقيقة",
          en: "Strongly typed GET, POST, PUT, and DELETE requests",
        },
        paragraphs: {
          ar: [
            "يوفّر `HttpClient` دوال عامة (`generic`) مثل `get<Course[]>()` و`post<Course>()` و`put<Course>()` و`delete<void>()`. لاحظ أن معامل النوع يُرشد مترجم TypeScript فقط وقت البناء ولا يُجري تحققًا وقت التشغيل؛ لذلك إذا كانت البيانات القادمة من خادم خارجي غير موثوقة، ففكّر في طبقة تحقق إضافية أو تحويل (`map`).",
            "تُعدّ طلبات `HttpClient` **باردة (`cold observables`)**: لا يُرسَل الطلب إلى الشبكة أبدًا إلا عند الاشتراك به (عبر `toSignal` أو `async` pipe أو `subscribe`). كما أنك تستطيع تمرير معاملات الاستعلام بأمان عبر `HttpParams` لتفادي مشاكل ترميز الروابط (`URL encoding`).",
          ],
          en: [
            "`HttpClient` exposes generic methods—`get<Course[]>()`, `post<Course>()`, `put<Course>()`, and `delete<void>()`. Remember that TypeScript type arguments are compile-time assertions only; they do not validate JSON payloads at runtime.",
            "`HttpClient` observables are **cold**: no network request leaves the browser until something subscribes (via `toSignal()`, `async` pipe, or `.subscribe()`). Use `HttpParams` to append query parameters safely with proper URL encoding.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { HttpClient, HttpParams } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";

export interface CourseDto {
  id: string;
  title: string;
  level: "beginner" | "intermediate";
}

@Injectable({ providedIn: "root" })
export class CoursesHttpService {
  private readonly http = inject(HttpClient);
  private readonly baseUrl = "/api/v1/courses";

  list(query = ""): Observable<CourseDto[]> {
    const params = query.trim()
      ? new HttpParams().set("q", query.trim())
      : undefined;
    return this.http.get<CourseDto[]>(this.baseUrl, { params });
  }

  create(payload: Omit<CourseDto, "id">): Observable<CourseDto> {
    return this.http.post<CourseDto>(this.baseUrl, payload);
  }

  update(id: string, payload: Partial<CourseDto>): Observable<CourseDto> {
    return this.http.put<CourseDto>(\`\${this.baseUrl}/\${encodeURIComponent(id)}\`, payload);
  }

  remove(id: string): Observable<void> {
    return this.http.delete<void>(\`\${this.baseUrl}/\${encodeURIComponent(id)}\`);
  }
}`,
          expectedOutput: "list('angular') ← GET /api/v1/courses?q=angular\ncreate(payload) ← POST /api/v1/courses\nupdate('a b',...) ← PUT /api/v1/courses/a%20b\nremove(id) ← DELETE /api/v1/courses/<id>",
          explanation: {
            ar: "نستخدم `HttpParams` لتمرير معاملات البحث بأمان، و`encodeURIComponent` عند إدراج `id` داخل المسار، مع أنواع دقيقة لكل دالة CRUD.",
            en: "Uses `HttpParams` for safe query-string encoding, `encodeURIComponent` for path IDs, and strict TypeScript generics on every CRUD method.",
          },
        },
      },
      {
        title: {
          ar: "بناء المعترضات الوظيفية (`HttpInterceptorFn`): الترويسات والتسجيل وتحويل الأخطاء",
          en: "Authoring functional interceptors (`HttpInterceptorFn`): auth headers, logging, and error mapping",
        },
        paragraphs: {
          ar: [
            "المعترض الوظيفي هو دالة بسيطة من النوع **`HttpInterceptorFn`** تستقبل `(req, next)` وتُعيد `Observable<HttpEvent<unknown>>`. ولأن كائن `HttpRequest` **غير قابل للتبدّل (`immutable`)**، لا يمكنك تعديل `req.headers` مباشرةً؛ بل يجب استدعاء **`req.clone({ setHeaders: ... })`** وتمرير النسخة الجديدة إلى `next(clonedReq)`.",
            "بما أن المعترضات تُستدعى ضمن سياق الحقن، يمكنك استخدام `inject()` داخلها مباشرةً للوصول إلى خدمات مثل `AuthService` أو `Router`. تأكّد أيضًا من إرفاق ترويسة المصادقة **فقط لطلبات الـAPI الخاصة بتطبيقك** حتى لا تتسرّب جلسات المستخدم إلى نطاقات خارجية.",
            "لمعالجة الأخطاء مركزيًا، يلتقط `errorInterceptor` أخطاء **`HttpErrorResponse`** باستخدام `catchError` ويحوّلها إلى رسالة مفهومة للمستخدم أو يعيد توجيهه عند الحالة `401`، مع إعادة رمي الخطأ عبر `throwError(() => ...)` ليتمكّن المكوّن الطالب من تحديث حالته.",
          ],
          en: [
            "A functional interceptor has type **`HttpInterceptorFn`**: it receives `(req, next)` and returns `Observable<HttpEvent<unknown>>`. Because `HttpRequest` instances are **immutable**, never mutate `req.headers`—always call **`req.clone({ setHeaders: ... })`** and pass the clone to `next(clonedReq)`.",
            "Functional interceptors run in an injection context, so you can call `inject()` directly inside them to access services like `AuthService` or `Router`. Always scope authorization headers **strictly to your own API origin/prefix** so credentials never leak to third-party hosts.",
            "For centralized error mapping, an `errorInterceptor` catches **`HttpErrorResponse`**, translates HTTP statuses into user-friendly domain errors (or triggers logout on `401`), and rethrows via `throwError(() => ...)` so callers can still stop loaders and display feedback.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import {
  HttpErrorResponse,
  HttpInterceptorFn,
} from "@angular/common/http";
import { inject } from "@angular/core";
import { catchError, finalize, throwError } from "rxjs";

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthTokenStore).readToken();
  // حصر ترويسات المصادقة ببادئة API الخاصة بنا فقط
  if (!token || !req.url.startsWith("/api/")) {
    return next(req);
  }
  const cloned = req.clone({
    setHeaders: { Authorization: \`Bearer \${token}\` },
  });
  return next(cloned);
};

export const loggingInterceptor: HttpInterceptorFn = (req, next) => {
  const startedAt = performance.now();
  return next(req).pipe(
    finalize(() => {
      const elapsedMs = Math.round(performance.now() - startedAt);
      // لا تسجّل أبدًا ترويسات المصادقة أو الكوكيز أو أجسام الطلبات
      console.info(\`[HTTP] \${req.method} \${req.url} (\${elapsedMs}ms)\`);
    }),
  );
};

export const errorInterceptor: HttpInterceptorFn = (req, next) => {
  return next(req).pipe(
    catchError((err: HttpErrorResponse) => {
      const message =
        err.status === 0
          ? "تعذّر الاتصال بالخادم."
          : err.status === 401
            ? "انتهت الجلسة، يرجى تسجيل الدخول مجددًا."
            : err.status >= 500
              ? "حدث خطأ غير متوقع في الخادم."
              : "تعذّر تنفيذ الطلب.";
      return throwError(() => ({ status: err.status, message }));
    }),
  );
};`,
          expectedOutput: "طلب /api/... مع رمز ← ترويسة Authorization: Bearer <token>\nوحدة التحكم: [HTTP] GET /api/v1/courses (42ms) (مثال)\n401 ← { status: 401, message: \"انتهت الجلسة، يرجى تسجيل الدخول مجددًا.\" }",
          explanation: {
            ar: "ثلاثة معترضات صغيرة ومسؤولة: الأوّل يرفق الترويسة بأمان لنطاق `/api/` فقط، الثاني يسجّل المدة الزمنية دون أي بيانات حساسة، والثالث يحوّل أخطاء HTTP إلى كائن خطأ مفهوم للواجهة.",
            en: "Three focused interceptors: auth attaches headers only to `/api/`, logging records timing without leaking sensitive data, and error maps `HttpErrorResponse` codes to friendly UI errors.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "الأمان غير قابل للتفاوض: لا أسرار في المتصفح وحماية CSRF/XSRF",
            en: "Non-negotiable security: no frontend secrets & CSRF/XSRF protection",
          },
          body: {
            ar: "لا تضع أبدًا مفاتيح API سرية أو رموز وصول خاصة بالخادم داخل ملفات TypeScript أو `environment.ts`؛ فكل ما يُرسَل إلى المتصفح مكشوف للمستخدم. مرّر الطلبات التي تحتاج أسرارًا عبر Backend وسيط. وعند استخدام الكوكيز للمصادقة، فعّل **`withXsrfConfiguration()`** في Angular ليرسل تلقائيًا ترويسة `X-XSRF-TOKEN` مع الطلبات المُغيِّرة للحالة (POST/PUT/DELETE) على النطاق نفسه، مع تحقّق الخادم منها.",
            en: "Never embed private API keys or server secrets in Angular TypeScript or `environment.ts` files—everything shipped to the browser is public. Proxy secret-authenticated calls through your backend. When authenticating with cookies, enable **`withXsrfConfiguration()`** so Angular attaches the `X-XSRF-TOKEN` header on same-origin mutating requests (POST/PUT/DELETE) for server-side verification.",
          },
        },
      },
      {
        title: {
          ar: "إدارة حالات التحميل والخطأ بـ`catchError` و`finalize`",
          en: "Managing loading and error states with `catchError` and `finalize`",
        },
        paragraphs: {
          ar: [
            "واجهة المستخدم الموثوقة تعالج ثلاث حالات دائمًا: **التحميل (`loading`)**، **النجاح (`data`)**، و**الخطأ (`error`)**. يمكن تمثيل هذه الحالات بإشارات واضحة داخل المكوّن: نضبط `loading.set(true)` و`error.set(null)` قبل بدء الطلب، ثم نستخدم **`finalize(() => this.loading.set(false))`** لضمان إيقاف مؤشر التحميل سواء نجح الطلب أم فشل.",
            "ومع **`catchError`** نلتقط الخطأ الموحّد القادم من `errorInterceptor`، نعرضه للمستخدم عبر `error.set(err.message)`، ونُرجع `EMPTY` أو قيمة بديلة مناسبة حتى يظل المكوّن مستقرًا دون استثناءات غير معالجة في المتصفح.",
          ],
          en: [
            "Reliable data-driven UIs explicitly track **loading**, **success**, and **error** states. Using signals inside a component, set `loading.set(true)` and `error.set(null)` before launching a request, then rely on **`finalize(() => this.loading.set(false))`** so the spinner always stops whether the request succeeds or fails.",
            "With **`catchError`**, capture the normalized error mapped by `errorInterceptor`, surface it via `error.set(err.message)`, and return `EMPTY` (or a safe fallback value) so the browser never receives an unhandled error.",
          ],
        },
        table: {
          title: {
            ar: "ملخص استراتيجية التعامل مع حالات HTTP الشائعة",
            en: "Summary of handling common HTTP status codes",
          },
          headers: {
            ar: ["الحالة", "المعنى", "الإجراء الموصى به في الواجهة"],
            en: ["Status", "Meaning", "Recommended frontend action"],
          },
          rows: [
            {
              cellsAr: [
                "`0`",
                "انقطاع شبكة أو مشكلة CORS",
                "إظهار رسالة تحقق من الاتصال مع زر إعادة المحاولة",
              ],
              cellsEn: [
                "`0`",
                "Network offline or CORS block",
                "Show connectivity message with retry button",
              ],
            },
            {
              cellsAr: [
                "`400 / 422`",
                "خطأ تحقق من المدخلات",
                "عرض رسائل الحقول القادمة من الخادم بجانب النموذج",
              ],
              cellsEn: [
                "`400 / 422`",
                "Validation error",
                "Display server field errors next to the form",
              ],
            },
            {
              cellsAr: [
                "`401`",
                "غير مصادق / جلسة منتهية",
                "مسح حالة الجلسة والتوجيه إلى صفحة تسجيل الدخول",
              ],
              cellsEn: [
                "`401`",
                "Unauthenticated / expired",
                "Clear session state and redirect to sign-in",
              ],
            },
            {
              cellsAr: [
                "`5xx`",
                "خطأ في الخادم",
                "عرض رسالة عامة آمنة دون كشف تفاصيل تقنية داخلية",
              ],
              cellsEn: [
                "`5xx`",
                "Server error",
                "Show a safe generic message without internal stack traces",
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
          ar: "تعديل `req.headers` مباشرةً بدل `req.clone()`",
          en: "Mutating `req.headers` directly instead of `req.clone()`",
        },
        body: {
          ar: "كائن `HttpRequest` غير قابل للتغيير. نسيان استدعاء `req.clone()` يترك الطلب الأصلي دون أي ترويسات جديدة ويسبّب أخطاء مصادقة يصعب اكتشافها.",
          en: "`HttpRequest` is immutable. Forgetting `req.clone()` sends the unmodified request without your headers, causing confusing 401 errors.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرسال ترويسة `Authorization` إلى جميع النطاقات",
          en: "Attaching `Authorization` headers to every outgoing URL",
        },
        body: {
          ar: "إذا طلب تطبيقك ملفًا من CDN أو API خارجي، فإن إرفاق رمز الجلسة بلا فحص `req.url.startsWith('/api/')` يسرّب بيانات المستخدم لطرف ثالث.",
          en: "Without scoping checks like `req.url.startsWith('/api/')`, your interceptor could leak user tokens to third-party CDNs or external APIs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان الاشتراك في طلب `POST`/`DELETE`",
          en: "Forgetting to subscribe to a `POST` or `DELETE` call",
        },
        body: {
          ar: "لأن `HttpClient` يعيد `cold observable`، فإن استدعاء `this.http.delete(url);` وحده لا يُرسل أي طلب على الإطلاق!",
          en: "Because `HttpClient` returns cold observables, calling `this.http.delete(url);` without subscribing never fires the network request.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: معترض `retryInterceptor` ذكي لطلبات `GET` فقط",
          en: "Exercise 1: Selective retry interceptor for `GET` requests only",
        },
        prompt: {
          ar: "اكتب `HttpInterceptorFn` يعيد محاولة الطلب مرّة واحدة فقط عند فشل طلبات `GET` (وليس `POST` أو `PUT` أو `DELETE` لتفادي تكرار الإنشاء/التعديل) عند أخطاء الشبكة أو `503`.",
          en: "Write an `HttpInterceptorFn` that retries `GET` requests once (never `POST`/`PUT`/`DELETE` to stay idempotent) on network error (`0`) or `503`.",
        },
        requirements: {
          ar: [
            "تحقّق أن `req.method === 'GET'` قبل تطبيق إعادة المحاولة.",
            "استخدم مشغّل `retry` من RxJS مع `count: 1` ودالة `delay`.",
          ],
          en: [
            "Check `req.method === 'GET'` before applying retries.",
            "Use RxJS `retry` with `count: 1` and a `delay` callback.",
          ],
        },
        hint: {
          ar: "يمكنك تمرير كائن `{ count: 1, delay: (err) => ... }` إلى `retry()`، وإرجاع `throwError(() => err)` للأخطاء غير القابلة للإعادة.",
          en: "Pass `{ count: 1, delay: (err) => ... }` to `retry()`, returning `throwError(() => err)` for non-retryable statuses.",
        },
        solution: {
          language: "TS",
          code: `import { HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { retry, throwError, timer } from "rxjs";

export const retryGetInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.method !== "GET") {
    return next(req);
  }

  return next(req).pipe(
    retry({
      count: 1,
      delay: (err: HttpErrorResponse) => {
        if (err.status === 0 || err.status === 503) {
          return timer(500);
        }
        return throwError(() => err);
      },
    }),
  );
};`,
          explanation: {
            ar: "نتجنّب إعادة المحاولة للطلبات غير المتماثلة (`POST`/`PUT`/`DELETE`) ونقتصر على أخطاء الشبكة المؤقتة أو `503`.",
            en: "Skips non-idempotent methods and retries only transient network (`0`) or `503` failures once after 500ms.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فعّل HTTP في Angular 19 عبر `provideHttpClient(withFetch(), withXsrfConfiguration(...), withInterceptors([...]))`.",
      "اكتب خدمات API بأنواع TypeScript واضحة، واستخدم `HttpParams` لمعاملات الاستعلام.",
      "المعترضات الوظيفية (`HttpInterceptorFn`) تستقبل `(req, next)`، وتستخدم `req.clone()` دائمًا، ويجب حصر ترويسات المصادقة بنطاق الـAPI الخاص بك.",
      "لا تضع أي أسرار أو مفاتيح API خاصة في شيفرة المتصفح؛ وفعّل حماية CSRF/XSRF عند الاعتماد على الكوكيز.",
      "ادمج `catchError` و`finalize` لإدارة حالتَي الخطأ والتحميل بثبات وموثوقية.",
    ],
    takeawaysEn: [
      "Configure HTTP in Angular 19 via `provideHttpClient(withFetch(), withXsrfConfiguration(...), withInterceptors([...]))`.",
      "Build strongly typed API services using `HttpParams` for safe query-string encoding.",
      "Functional interceptors (`HttpInterceptorFn`) always clone immutable requests and scope auth headers strictly to your API origin.",
      "Never embed API secrets in client-side JS; enable CSRF/XSRF configuration when authenticating with cookies.",
      "Combine `catchError` and `finalize` for predictable loading and error states.",
    ],
    glossary: [
      {
        term: "HttpInterceptorFn",
        definition: {
          ar: "دالة معترض HTTP وظيفية تستقبل `(req, next)` وتُعيد `Observable<HttpEvent<unknown>>`.",
          en: "A functional HTTP interceptor signature receiving `(req, next)` and returning `Observable<HttpEvent<unknown>>`.",
        },
      },
      {
        term: "withXsrfConfiguration()",
        definition: {
          ar: "دالة إعداد في Angular تضبط أسماء كوكي وترويسة XSRF للحماية من هجمات تزوير الطلبات عبر المواقع.",
          en: "An Angular HTTP feature configuring the cookie and header names used for CSRF/XSRF token protection.",
        },
      },
      {
        term: "Cold Observable",
        definition: {
          ar: "تدفق لا يبدأ التنفيذ (مثل إرسال طلب HTTP) إلا عند وجود مشترك فعلي.",
          en: "An observable that does not execute (e.g., send an HTTP request) until subscribed to.",
        },
      },
      {
        term: "HttpErrorResponse",
        definition: {
          ar: "كائن الخطأ الذي يُصدره `HttpClient` ويحتوي رمز الحالة (`status`) وتفاصيل الفشل.",
          en: "The error class emitted by `HttpClient` containing the HTTP `status` code and failure details.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { HttpClient, HttpErrorResponse, HttpInterceptorFn } from "@angular/common/http";
import { ChangeDetectionStrategy, Component, Injectable, inject, signal } from "@angular/core";
import { EMPTY, catchError, finalize, throwError } from "rxjs";

export interface NoteItem {
  id: string;
  text: string;
}

export const apiErrorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((err: HttpErrorResponse) =>
      throwError(() => new Error(\`HTTP \${err.status}: تعذّر إكمال الطلب\`)),
    ),
  );

@Injectable({ providedIn: "root" })
export class NotesApiService {
  private readonly http = inject(HttpClient);
  getAll() {
    return this.http.get<NoteItem[]>("/api/v1/notes");
  }
  add(text: string) {
    return this.http.post<NoteItem>("/api/v1/notes", { text });
  }
}

@Component({
  selector: "app-notes-list",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <button type="button" (click)="load()">تحديث</button>
    @if (loading()) {
      <p>جارٍ التحميل...</p>
    }
    @if (error(); as err) {
      <p role="alert">{{ err }}</p>
    }
    <ul>
      @for (note of notes(); track note.id) {
        <li>{{ note.text }}</li>
      }
    </ul>
  \`,
})
export class NotesListComponent {
  private readonly api = inject(NotesApiService);
  readonly notes = signal<NoteItem[]>([]);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.api
      .getAll()
      .pipe(
        catchError((err: Error) => {
          this.error.set(err.message);
          return EMPTY;
        }),
        finalize(() => this.loading.set(false)),
      )
      .subscribe((list) => this.notes.set(list));
  }
}`,
    quiz: [
      {
        questionAr:
          "في `withInterceptors([authInterceptor, loggingInterceptor])`، ما ترتيب مرور الطلب الصادر نحو الخادم؟",
        questionEn:
          "With `withInterceptors([authInterceptor, loggingInterceptor])`, in what order does an outgoing request execute?",
        optionsAr: [
          "ترتيب عشوائي حسب سرعة كل معترض.",
          "`loggingInterceptor` أولًا ثم `authInterceptor`.",
          "`authInterceptor` أولًا ثم `loggingInterceptor`، وتعود الاستجابة بالعكس.",
          "يعمل المعترض الأول فقط.",
        ],
        optionsEn: [
          "Random order depending on execution speed.",
          "`loggingInterceptor` first, then `authInterceptor`.",
          "`authInterceptor` first, then `loggingInterceptor`; responses unwind in reverse.",
          "Only the first interceptor executes.",
        ],
        answer: 2,
        explanationAr:
          "تُنفّذ المعترضات الوظيفية بالترتيب المحدّد في المصفوفة للطلب الصادر، وبالترتيب العكسي للاستجابة.",
        explanationEn:
          "Functional interceptors run in array order for outgoing requests and unwind in reverse order for responses.",
      },
      {
        questionAr:
          "كيف تضيف ترويسة `Authorization` بأمان داخل `HttpInterceptorFn`؟",
        questionEn:
          "How do you safely attach an `Authorization` header inside an `HttpInterceptorFn`?",
        optionsAr: [
          "إنشاء نسخة جديدة باستخدام `req.clone({ setHeaders: ... })` وتمريرها إلى `next()`، بعد التحقق من أن الرابط يخص API تطبيقك.",
          "التعديل المباشر عبر `req.headers.set(...)` ثم تمرير `req`.",
          "تخزين مفتاح API السري داخل `environment.ts` وإرساله مع كل رابط خارجي.",
          "تمرير الترويسة داخل معامل `status`.",
        ],
        optionsEn: [
          "Call `req.clone({ setHeaders: ... })` and pass the clone to `next()`, scoped strictly to your own API URLs.",
          "Mutate `req.headers.set(...)` directly and pass `req`.",
          "Embed a secret API key in `environment.ts` and attach it to every URL.",
          "Pass the header via the `status` field.",
        ],
        answer: 0,
        explanationAr:
          "`HttpRequest` غير قابل للتبدّل، لذا يجب استخدام `clone()` مع حصر الترويسة بنطاق الـAPI الخاص بك لمنع تسرّبها.",
        explanationEn:
          "`HttpRequest` is immutable, so you must use `clone()` and scope the auth header strictly to your own API origin.",
      },
      {
        questionAr:
          "ما الغرض من تفعيل `withXsrfConfiguration()` ضمن `provideHttpClient()`؟",
        questionEn:
          "What is the purpose of enabling `withXsrfConfiguration()` inside `provideHttpClient()`?",
        optionsAr: [
          "تشفير كلمات المرور داخل المتصفح.",
          "ضغط استجابات JSON لتقليل الحجم.",
          "إيقاف إعادة المحاولة التلقائية.",
          "إرسال رمز XSRF تلقائيًا في ترويسة الطلبات المُغيِّرة للحالة للحماية من هجمات CSRF.",
        ],
        optionsEn: [
          "Hashing passwords in the browser.",
          "Compressing JSON responses to save bandwidth.",
          "Disabling automatic retries.",
          "Automatically attaching the XSRF token header on mutating requests to mitigate CSRF attacks.",
        ],
        answer: 3,
        explanationAr:
          "تقوم ميزة XSRF بقراءة الكوكي المحدّد وإرساله كترويسة على طلبات نفس النطاق ليتمكّن الخادم من التحقق من أصالة الطلب.",
        explanationEn:
          "XSRF protection reads the token cookie and forwards it in a request header on same-origin mutating calls so the backend can verify request origin.",
      },
      {
        questionAr:
          "لماذا لا يُنصح بوضع مفتاح API سري للخدمات الخارجية داخل شيفرة Angular الأمامية؟",
        questionEn:
          "Why should you never embed a secret third-party API key inside Angular frontend code?",
        optionsAr: [
          "لأن TypeScript يرفض النصوص الطويلة.",
          "لأن أي شيفرة أو ملف إعدادات يصل إلى المتصفح مكشوف للمستخدم ويمكن استخراج المفتاح منه.",
          "لأن `HttpClient` يحذف المفاتيح تلقائيًا.",
          "لأن المعترضات لا تعمل مع المفاتيح السرية.",
        ],
        optionsEn: [
          "Because TypeScript rejects long string literals.",
          "Because all code and config bundled to the browser are public and can be inspected by anyone.",
          "Because `HttpClient` strips API keys automatically.",
          "Because interceptors cannot run with secret keys.",
        ],
        answer: 1,
        explanationAr:
          "حزمة الواجهة الأمامية عامة بالكامل؛ لذلك يجب حفظ الأسرار على الخادم وتوجيه الطلبات عبر Backend وسيط.",
        explanationEn:
          "Client bundles are completely public; secrets must live on the backend behind an authenticated proxy endpoint.",
      },
    ],
  },
  {
    slug: "angular-unit-2-project",
    titleAr:
      "مشروع الوحدة الثانية: عميل البحث والتسجيل في الدورات (Course Enrollment & Search Client)",
    titleEn: "Unit 2 Capstone Project: Course Enrollment & Search Client",
    summaryAr:
      "مشروع تطبيقي متكامل يجمع كل مفاهيم الوحدة الثانية في تطبيق Angular 19 واحد: الحقن بـ`inject()`، خدمة `CourseApiService` بأنواع دقيقة، معترض وظيفي (`HttpInterceptorFn`)، بحث فوري باستخدام `debounceTime` و`switchMap` و`toSignal()`، نموذج تسجيل تفاعلي (`Reactive Forms`) بمُحقّق مخصّص، معاينة مسار محمي بحارس (`CanActivateFn`)، مع معيار تقييم واضح وتمارين توسعة.",
    summaryEn:
      "An end-to-end Angular 19 capstone combining every Unit 2 skill: `inject()`, a typed `CourseApiService`, a functional `HttpInterceptorFn`, debounced `switchMap` + `toSignal()` search, a Reactive Form enrollment flow with a custom validator, a guarded route preview (`CanActivateFn`), a clear rubric table, and extension exercises.",
    duration: "90 دقيقة",
    source: "https://angular.dev/tutorials",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثانية: التوجيه والحراس، النماذج التفاعلية، `RxJS`/`Signals` interop، و`HttpClient`.",
      "قدرة على تقسيم التطبيق إلى خدمات ومكوّنات مستقلة (`standalone`) تحت `ChangeDetectionStrategy.OnPush`.",
    ],
    prerequisitesEn: [
      "Completion of Unit 2 lessons covering routing & guards, reactive forms, RxJS/Signals interop, and `HttpClient`.",
      "Comfort structuring standalone components and services with `ChangeDetectionStrategy.OnPush`.",
    ],
    objectivesAr: [
      "دمج `CourseApiService` ومعترض وظيفي `HttpInterceptorFn` ضمن إعداد `provideHttpClient(withInterceptors([...]))`.",
      "بناء بحث فوري مستقر يربط `toObservable()` و`debounceTime` و`switchMap` و`catchError` و`toSignal()`.",
      "تنفيذ نموذج تسجيل تفاعلي بمُحقّق مخصّص وإدارة حالات الإرسال والتحميل والخطأ والنجاح.",
      "تأمين مسار التسجيل بمعاينة حارس وظيفي `CanActivateFn` وتقييم الحل وفق جدول المعايير (`rubric`).",
    ],
    objectivesEn: [
      "Wire a typed `CourseApiService` with a functional `HttpInterceptorFn` via `provideHttpClient(withInterceptors([...]))`.",
      "Implement a race-free live search pipeline combining `toObservable()`, `debounceTime`, `switchMap`, `catchError`, and `toSignal()`.",
      "Build a Reactive Form enrollment flow with a custom validator and explicit loading/error/success feedback.",
      "Protect the enrollment route with a functional `CanActivateFn` guard preview and evaluate work against the rubric.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية عميل بحث وتسجيل في الدورات: خدمة API بأنواع دقيقة، ومعترض وظيفي، وبحث فوري بـ`debounceTime` و`switchMap` و`toSignal()`، ونموذج تسجيل تفاعلي بمحقق مخصص، ومسار محمي بحارس.",
      "معايير القبول: بحث لا يرسل طلبًا لكل حرف، وإلغاء الطلبات القديمة، ورسائل تحقق واضحة، ورفض المسار المحمي دون مصادقة. هذه بوابة الوحدة قبل الأداء والمعمارية في الوحدة الثالثة.",
    ],
    explanationEn: [
      "Unit two's project is a course search and enrollment client: a precisely typed API service, a functional interceptor, instant search with `debounceTime`, `switchMap`, and `toSignal()`, a reactive enrollment form with a custom validator, and a guard-protected route.",
      "Acceptance criteria: search does not send a request per keystroke, stale requests are cancelled, validation messages are clear, and the protected route denies unauthenticated access. This is the unit gate before performance and architecture in unit three.",
    ],
    sections: [
      {
        title: {
          ar: "معمارية المشروع: نظرة عامة وتدفق البيانات",
          en: "Project architecture: overview and data flow",
        },
        paragraphs: {
          ar: [
            "الهدف من هذا المشروع هو بناء **عميل بحث وتسجيل في الدورات (`Course Enrollment & Search Client`)** يعكس أنماط تطبيقات Angular 19 الإنتاجية. تتوزّع المسؤوليات بوضوح: خدمة `CourseApiService` تدير طلبات HTTP بأنواع دقيقة، معترض وظيفي يضيف الترويسات ويحوّل الأخطاء، مكوّن البحث يحوّل إشارة الاستعلام عبر `switchMap` إلى `Signal` جاهزة للعرض، ونموذج التسجيل التفاعلي يتحقّق من المدخلات قبل إرسال طلب `POST`.",
            "يُحمى مسار `/enroll/:courseId` بحارس وظيفي **`CanActivateFn`** يتحقّق من حالة تسجيل الدخول ويعيد `UrlTree` نحو `/login` عند الحاجة. تذكّر أن حماية المسارات في الواجهة الأمامية تحسّن تجربة المستخدم فقط؛ ويجب على الخادم دائمًا التحقّق من الصلاحيات وبيانات التسجيل.",
          ],
          en: [
            "This capstone builds a **Course Enrollment & Search Client** mirroring production Angular 19 patterns. Responsibilities stay cleanly separated: `CourseApiService` owns typed HTTP calls, a functional interceptor handles headers and error mapping, the search view bridges a query signal through `switchMap` back into a display signal, and the enrollment Reactive Form validates input before posting.",
            "The `/enroll/:courseId` route is guarded by a functional **`CanActivateFn`** redirecting unauthenticated visitors to `/login` via a `UrlTree`. Remember that client-side route guards improve UX only—the backend must always enforce authentication and validate enrollment payloads.",
          ],
        },
        table: {
          title: {
            ar: "خريطة ملفات المشروع المقترحة",
            en: "Suggested project file map",
          },
          headers: {
            ar: ["الملف", "المسؤولية", "المفهوم الأساسي"],
            en: ["File", "Responsibility", "Core concept"],
          },
          rows: [
            {
              cellsAr: [
                "`core/interceptors/api.interceptor.ts`",
                "إضافة الترويسات وتحويل `HttpErrorResponse`",
                "`HttpInterceptorFn` + `req.clone()`",
              ],
              cellsEn: [
                "`core/interceptors/api.interceptor.ts`",
                "Attach scoped headers & map `HttpErrorResponse`",
                "`HttpInterceptorFn` + `req.clone()`",
              ],
            },
            {
              cellsAr: [
                "`core/guards/auth.guard.ts`",
                "منع فتح صفحة التسجيل لغير المسجّلين",
                "`CanActivateFn` + `Router.createUrlTree`",
              ],
              cellsEn: [
                "`core/guards/auth.guard.ts`",
                "Block unauthenticated access to `/enroll/:courseId`",
                "`CanActivateFn` + `Router.createUrlTree`",
              ],
            },
            {
              cellsAr: [
                "`features/courses/course-api.service.ts`",
                "طلبات البحث والتسجيل بأنواع TypeScript",
                "`inject(HttpClient)` + `HttpParams`",
              ],
              cellsEn: [
                "`features/courses/course-api.service.ts`",
                "Typed search and enrollment HTTP calls",
                "`inject(HttpClient)` + `HttpParams`",
              ],
            },
            {
              cellsAr: [
                "`features/courses/course-hub.component.ts`",
                "البحث الفوري ونموذج التسجيل التفاعلي",
                "`switchMap` + `toSignal()` + `ReactiveFormsModule`",
              ],
              cellsEn: [
                "`features/courses/course-hub.component.ts`",
                "Live search + enrollment form",
                "`switchMap` + `toSignal()` + `ReactiveFormsModule`",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الخطوة 1: الخدمة والمعترض الوظيفي وحارس المسار",
          en: "Step 1: Typed API service, functional interceptor, and route guard",
        },
        paragraphs: {
          ar: [
            "نبدأ ببناء العقود الأساسية للتطبيق: واجهتا `CourseSummary` و`EnrollmentPayload`، وخدمة `CourseApiService` المحقونة في الجذر، ومعترض `courseApiInterceptor` الذي يلتقط أخطاء HTTP ويعيد رسالة واضحة، وحارس `enrollmentAuthGuard` الذي يحمي مسار التسجيل.",
          ],
          en: [
            "Start with the application's core contracts: `CourseSummary` and `EnrollmentPayload` interfaces, a root-provided `CourseApiService`, the `courseApiInterceptor` for scoped headers and error normalization, and `enrollmentAuthGuard` to protect the enrollment route.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { HttpClient, HttpErrorResponse, HttpInterceptorFn, HttpParams } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { Observable, catchError, throwError } from "rxjs";

export interface CourseSummary {
  id: string;
  title: string;
  track: string;
  seatsLeft: number;
}

export interface EnrollmentPayload {
  courseId: string;
  studentName: string;
  email: string;
  couponCode?: string;
}

@Injectable({ providedIn: "root" })
export class AuthSessionService {
  readonly isLoggedIn = () => true; // استبدلها بإشارة جلسة حقيقية
  readonly token = () => "demo-session-token";
}

export const courseApiInterceptor: HttpInterceptorFn = (req, next) => {
  const token = inject(AuthSessionService).token();
  const nextReq =
    token && req.url.startsWith("/api/")
      ? req.clone({ setHeaders: { Authorization: \`Bearer \${token}\` } })
      : req;

  return next(nextReq).pipe(
    catchError((err: HttpErrorResponse) =>
      throwError(() => new Error(\`HTTP \${err.status}: تعذّر إكمال العملية\`)),
    ),
  );
};

export const enrollmentAuthGuard: CanActivateFn = (_route, state) => {
  const session = inject(AuthSessionService);
  const router = inject(Router);
  return session.isLoggedIn()
    ? true
    : router.createUrlTree(["/login"], { queryParams: { returnUrl: state.url } });
};

@Injectable({ providedIn: "root" })
export class CourseApiService {
  private readonly http = inject(HttpClient);

  search(query: string): Observable<CourseSummary[]> {
    const trimmed = query.trim();
    const params = trimmed ? new HttpParams().set("q", trimmed) : undefined;
    return this.http.get<CourseSummary[]>("/api/v1/courses", { params });
  }

  enroll(payload: EnrollmentPayload): Observable<{ enrollmentId: string }> {
    return this.http.post<{ enrollmentId: string }>("/api/v1/enrollments", payload);
  }
}`,
          expectedOutput: "search('angular') ← GET /api/v1/courses?q=angular مع ترويسة Bearer\nغير مسجّل يفتح التسجيل ← تحويل /login?returnUrl=<المسار>\nخطأ خادم ← Error: HTTP 500: تعذّر إكمال العملية (مثال)",
          explanation: {
            ar: "هذا الملف يضع أساس المشروع بالكامل: خدمات محقونة بـ`inject()`، معترض يقيّد الترويسة بنطاق `/api/`، وحارس يعيد `UrlTree` مع `returnUrl`.",
            en: "This foundation wires `inject()`-based services, an `/api/`-scoped interceptor, and a functional guard returning a `UrlTree` with `returnUrl`.",
          },
        },
      },
      {
        title: {
          ar: "الخطوة 2: البحث الفوري مع `switchMap` + `toSignal()` ونموذج التسجيل بمُحقّق مخصّص",
          en: "Step 2: Debounced `switchMap` + `toSignal()` search and Reactive Form with custom validator",
        },
        paragraphs: {
          ar: [
            "في النموذج التفاعلي نضيف مُحقّقًا مخصّصًا (`couponFormatValidator`) يسمح بترك حقل الكوبون فارغًا أو يفرض صيغة واضحة مثل `SANAD-2026`. وعند الضغط على زر الإرسال، نستدعي `markAllAsTouched()` إذا كان النموذج غير صالح، وإلا نرسل الطلب مع `finalize()` لإعادة زر الإرسال إلى حالته الطبيعية بعد انتهاء العملية.",
          ],
          en: [
            "In the Reactive Form, we add a custom validator (`couponFormatValidator`) that accepts an empty coupon field or enforces a strict format like `SANAD-2026`. On submit, we call `markAllAsTouched()` if invalid; otherwise we post the payload with `finalize()` to reset submission state cleanly.",
          ],
        },
        code: {
          language: "TS",
          snippet: `import { AbstractControl, ValidationErrors, ValidatorFn } from "@angular/forms";

// محقّق مخصص: حقل اختياري، وإن وُجد يجب أن يطابق SANAD-XXXX
export function couponFormatValidator(): ValidatorFn {
  const pattern = /^SANAD-[A-Z0-9]{4}$/;
  return (control: AbstractControl): ValidationErrors | null => {
    const raw = String(control.value ?? "").trim().toUpperCase();
    if (!raw) return null;
    return pattern.test(raw) ? null : { couponFormat: true };
  };
}`,
          expectedOutput: "coupon فارغ ← null (صالح)\n'SANAD-AB12' ← null | 'HELLO' ← { couponFormat: true }",
          explanation: {
            ar: "المُحقّق المخصّص دالة نقية تعيد `null` عند صلاحية القيمة (أو كونها اختيارية فارغة) وكائن خطأ وصفي عند المخالفة.",
            en: "Custom validators are pure functions returning `null` when valid (or empty optional) and a descriptive error object otherwise.",
          },
        },
      },
      {
        title: {
          ar: "معيار التقييم (`Rubric`) للمشروع",
          en: "Project evaluation rubric",
        },
        paragraphs: {
          ar: [
            "استخدم الجدول التالي لمراجعة جودة تنفيذك قبل تسليم المشروع أو مشاركته في مراجعة الشيفرة (`code review`).",
          ],
          en: [
            "Use the rubric below to self-review your implementation before submitting or sharing for code review.",
          ],
        },
        table: {
          title: {
            ar: "جدول معايير تقييم مشروع الوحدة الثانية (من 100 نقطة)",
            en: "Unit 2 capstone rubric (100 points)",
          },
          headers: {
            ar: ["المعيار", "الوزن", "ما الذي يثبت الإتقان؟"],
            en: ["Criterion", "Weight", "Evidence of mastery"],
          },
          rows: [
            {
              cellsAr: [
                "الخدمات والمعترض الوظيفي",
                "25%",
                "استخدام `inject()`، أنواع TypeScript دقيقة، `req.clone()`، وحصر الترويسة بنطاق `/api/` دون أي أسرار.",
              ],
              cellsEn: [
                "API service & interceptor",
                "25%",
                "`inject()`, typed CRUD, `req.clone()`, `/api/`-scoped headers, zero hardcoded secrets.",
              ],
            },
            {
              cellsAr: [
                "البحث التفاعلي (`RxJS`/`Signals`)",
                "25%",
                "`debounceTime` + `distinctUntilChanged` + `switchMap` + `catchError` داخلي + `toSignal({ initialValue })`.",
              ],
              cellsEn: [
                "Reactive search pipeline",
                "25%",
                "`debounceTime` + `distinctUntilChanged` + `switchMap` + inner `catchError` + `toSignal({ initialValue })`.",
              ],
            },
            {
              cellsAr: [
                "نموذج التسجيل والمُحقّق المخصّص",
                "25%",
                "`ReactiveFormsModule` صارم، مُحقّق مخصّص فعّال، رسائل خطأ واضحة ومتوافقة مع Accessibility.",
              ],
              cellsEn: [
                "Enrollment form & validator",
                "25%",
                "Typed `ReactiveFormsModule`, working custom validator, accessible error messages.",
              ],
            },
            {
              cellsAr: [
                "حماية المسار وجودة الكود",
                "25%",
                "`CanActivateFn` يعيد `UrlTree`، `OnPush`، `@if`/`@for` مع `track`، وحالات تحميل/خطأ/نجاح كاملة.",
              ],
              cellsEn: [
                "Route guard & code quality",
                "25%",
                "`CanActivateFn` returning `UrlTree`, `OnPush`, `@if`/`@for` with `track`, full loading/error/success states.",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة للتحقق النهائي",
            en: "Final verification tip",
          },
          body: {
            ar: "جرّب محاكاة خطأ HTTP `500` من المتصفح أو معترض وهمي للتأكد من: (1) بقاء البحث يعمل عند كتابة حرف جديد، و(2) توقف مؤشر التحميل وظهور رسالة خطأ مفهومة بدلاً من تجمد الواجهة.",
            en: "Simulate an HTTP `500` failure to verify that: (1) live search recovers on the next keystroke, and (2) the loading indicator stops with a clear error message instead of hanging.",
          },
        },
      },
      {
        title: {
          ar: "تتبّع طلب بحث واحد من ضغطة المفتاح حتى ظهور النتائج",
          en: "Tracing one search request from keystroke to rendered results",
        },
        paragraphs: {
          ar: [
            "لفهم هذا المشروع تتبّع حرفًا واحدًا يكتبه المستخدم في صندوق البحث. كل ضغطة مفتاح تُصدر قيمة جديدة في مجرى (Stream) من القيم المتتابعة زمنيًا، وهذا هو جوهر RxJS: التعامل مع أحداث تتغيّر عبر الزمن لا مع قيمة واحدة ثابتة. لو أرسلنا طلبًا للخادم عند كل حرف لكتب المستخدم «angular» في سبعة طلبات، أغلبها عديم الفائدة ومكلف. لذلك يمرّ المجرى أولًا على debounceTime(300): انتظر حتى يتوقف المستخدم عن الكتابة 300 ميلي ثانية، ثم خذ آخر قيمة فقط. بهذا تتحول سبع ضغطات إلى طلب واحد غالبًا.",
            "ثم يأتي switchMap، وهو أهم مشغّل في هذا المشروع: عندما تصل قيمة بحث جديدة يُلغي الاشتراك في الطلب السابق فورًا ويبدأ طلبًا جديدًا. تخيّل أن طلب «ang» كان بطيئًا ووصل بعد طلب «angular»؛ دون إلغاء ستظهر نتائج قديمة فوق نتائج أحدث، وهو خطأ كلاسيكي يربك المستخدمين. مع switchMap يستحيل ذلك لأن الاستجابة القديمة تُهمل. بعدها يحوّل toSignal المجرى إلى إشارة يقرأها القالب مباشرة، فلا حاجة لإدارة اشتراك يدوي ولا لنسيان إلغائه عند تدمير المكوّن، وهو مصدر تسريبات ذاكرة شهير.",
            "اختبر المشروع بسيناريوهات واقعية لا بالمسار السعيد فقط: اكتب بسرعة وراقب تبويب الشبكة في أدوات المطوّر وتأكد أن الطلبات أقل من الحروف، أوقف الخادم أو اكتب عنوانًا خاطئًا وتأكد أن رسالة خطأ واضحة تظهر بدل صفحة صامتة، افتح رابط التسجيل وأنت غير مسجّل وتأكد أن الحارس يحوّلك لصفحة الدخول مع حفظ وجهتك في returnUrl، وأدخل كوبونًا بصيغة خاطئة وتأكد أن رسالة التحقق تظهر تحت الحقل لا في تنبيه عام. كل سيناريو من هذه يقابل معيار قبول في الدرس، واجتيازها جميعًا يعني أن المشروع جاهز فعلًا لا ظاهريًا.",
          ],
          en: [
            "To understand this project, trace one character the user types in the search box. Each keystroke emits a new value in a stream of values over time, and that is the essence of RxJS: handling events that change over time rather than one fixed value. If we sent a server request per character, typing 'angular' would mean seven requests, most of them useless and costly. So the stream first passes through debounceTime(300): wait until the user stops typing for 300 milliseconds, then take only the latest value. Seven keystrokes become, usually, a single request.",
            "Then comes switchMap, the most important operator in this project: when a new search value arrives it immediately cancels the previous request subscription and starts a new one. Imagine the 'ang' request was slow and arrived after the 'angular' request; without cancellation, stale results would render over newer ones, a classic bug that confuses users. With switchMap that is impossible because the old response is discarded. After that, toSignal converts the stream into a signal the template reads directly, so there is no manual subscription to manage or forget to cancel on component destruction, a famous source of memory leaks.",
            "Test the project with realistic scenarios, not only the happy path: type quickly and watch the Network tab in DevTools to confirm requests are fewer than characters, stop the server or use a wrong URL and confirm a clear error message appears instead of a silent page, open the enrollment link while logged out and confirm the guard redirects you to login while preserving your destination in returnUrl, and enter a malformed coupon and confirm the validation message appears under the field, not as a generic alert. Each scenario maps to an acceptance criterion in the lesson, and passing all of them means the project is genuinely ready, not just apparently.",
          ],
        },
        code: {
          language: "TypeScript",
          snippet: "import { Component, inject } from \"@angular/core\";\nimport { toSignal } from \"@angular/core/rxjs-interop\";\nimport { FormControl, ReactiveFormsModule } from \"@angular/forms\";\nimport { debounceTime, distinctUntilChanged, switchMap } from \"rxjs\";\nimport { CourseApiService } from \"./course-api.service\";\n\n@Component({\n  selector: \"app-course-search\",\n  imports: [ReactiveFormsModule],\n  template: `\n    <input [formControl]=\"query\" placeholder=\"ابحث عن دورة\">\n    @for (course of results(); track course.id) {\n      <p>{{ course.title }} — مقاعد متبقية: {{ course.seatsLeft }}</p>\n    } @empty { <p>لا نتائج مطابقة</p> }`,\n})\nexport class CourseSearchComponent {\n  private api = inject(CourseApiService);\n  query = new FormControl(\"\", { nonNullable: true });\n  results = toSignal(\n    this.query.valueChanges.pipe(\n      debounceTime(300),\n      distinctUntilChanged(),\n      switchMap(q => this.api.search(q)),\n    ),\n    { initialValue: [] },\n  );\n}",
          explanation: {
            ar: "كل ضغطة مفتاح تدخل المجرى، فينتظر debounceTime توقف الكتابة، ويمنع distinctUntilChanged تكرار نفس البحث، ويلغي switchMap أي طلب سابق، ثم يعرض toSignal النتيجة كإشارة يقرأها القالب.",
            en: "Each keystroke enters the stream, debounceTime waits for typing to pause, distinctUntilChanged prevents repeating the same search, switchMap cancels any previous request, and toSignal exposes the result as a signal the template reads.",
          },
          expectedOutput: "type \"angular\" fast → one GET /api/v1/courses?q=angular\ntype \"angular\" again → no new request (unchanged)\nclear the box → GET /api/v1/courses?q= then full list",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على حارس المسار `CanActivateFn` كحماية أمنية وحيدة",
          en: "Treating `CanActivateFn` as real backend security",
        },
        body: {
          ar: "حارس Angular يمنع فتح الشاشة فقط داخل المتصفح. يجب على الخادم دائمًا التحقق من رمز الجلسة والمقاعد المتاحة قبل قبول طلب التسجيل.",
          en: "Angular guards only control client navigation. The backend must always verify the session token and available seats before accepting enrollments.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عدم تعطيل زر الإرسال أثناء `POST`",
          en: "Leaving the submit button enabled during an in-flight `POST`",
        },
        body: {
          ar: 'النقر المزدوج على زر «تأكيد التسجيل» قد يرسل طلبَين متطابقَين. اربط `[disabled]="submitting()"` واستخدم `finalize()` لإعادة تفعيله بعد اكتمال الطلب.',
          en: "Double-clicking 'Enroll' can send duplicate submissions. Bind `[disabled]=\"submitting()\"` and reset it inside `finalize()`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين توسعة 1: فلتر التخصص مع `combineLatest`",
          en: "Extension 1: Track filter powered by `combineLatest`",
        },
        prompt: {
          ar: "أضف إشارة `selectedTrack = signal<'all' | 'frontend' | 'backend'>('all')` وادمجها مع `searchQuery` باستخدام `combineLatest` لإرسال المعاملين معًا إلى `CourseApiService.search()`.",
          en: "Add a `selectedTrack = signal<'all' | 'frontend' | 'backend'>('all')` signal and combine it with `searchQuery` using `combineLatest` so both filter the API query.",
        },
        hint: {
          ar: "حوّل كلًا من `searchQuery` و`selectedTrack` بـ`toObservable()` ومرّرهما كمصفوفة إلى `combineLatest([q$, track$])` قبل `switchMap`.",
          en: "Convert both `searchQuery` and `selectedTrack` via `toObservable()` and pass them to `combineLatest([q$, track$])` right before `switchMap`.",
        },
      },
      {
        title: {
          ar: "تمرين توسعة 2: إشعار نجاح مؤقت بـ`effect()` و`onCleanup`",
          en: "Extension 2: Auto-dismiss success banner with `effect()` and `onCleanup`",
        },
        prompt: {
          ar: "أخفِ رسالة نجاح التسجيل تلقائيًا بعد 4 ثوانٍ باستخدام `effect((onCleanup) => ...)` مع إلغاء المؤقّت إذا تغيّرت الرسالة أو دُمّر المكوّن.",
          en: "Automatically clear the enrollment success banner after 4 seconds using `effect((onCleanup) => ...)`, clearing the timeout on re-run or destroy.",
        },
        hint: {
          ar: "تحقّق من وجود `this.successMessage()` ثم أنشئ `const id = setTimeout(...)` وأرجع `onCleanup(() => clearTimeout(id))`.",
          en: "When `this.successMessage()` is non-null, schedule `const id = setTimeout(...)` and register `onCleanup(() => clearTimeout(id))`.",
        },
        solution: {
          language: "TS",
          code: `constructor() {
  effect((onCleanup) => {
    if (!this.successMessage()) return;
    const timerId = setTimeout(() => this.successMessage.set(null), 4000);
    onCleanup(() => clearTimeout(timerId));
  });
}`,
          explanation: {
            ar: "تضمن `onCleanup` عدم بقاء أي مؤقت يتيم إذا غادر المستخدم الصفحة قبل مرور 4 ثوانٍ.",
            en: "`onCleanup` guarantees no dangling timer fires if the user leaves the page before 4 seconds elapse.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فصل الطبقات (خدمة API، معترض، حارس مسار، مكوّن عرض) يجعل التطبيق سهل الاختبار والصيانة.",
      "الجمع بين `toObservable()` و`debounceTime` و`switchMap` و`catchError` الداخلي و`toSignal()` هو النمط الإنتاجي للبحث الفوري في Angular 19.",
      "المُحقّقات المخصّصة في `Reactive Forms` تحافظ على منطق التحقق نقيًا وقابلًا لإعادة الاستخدام.",
      "معترضات HTTP وحراس المسارات تحسّن التجربة والتنظيم، بينما يظل الخادم هو مصدر الحقيقة الأمنية.",
    ],
    takeawaysEn: [
      "Separating API service, interceptor, guard, and view component keeps apps testable and maintainable.",
      "The `toObservable()` + `debounceTime` + `switchMap` + inner `catchError` + `toSignal()` pipeline is Angular 19's production search pattern.",
      "Custom validators keep `Reactive Forms` logic pure, typed, and reusable.",
      "Interceptors and route guards elevate UX and structure, while the backend remains the security authority.",
    ],
    glossary: [
      {
        term: "CanActivateFn",
        definition: {
          ar: "دالة حارس مسار وظيفية تعيد `boolean` أو `UrlTree` للتحكم في السماح بالدخول إلى المسار أو إعادة التوجيه.",
          en: "A functional route guard returning a `boolean` or `UrlTree` to allow navigation or redirect.",
        },
      },
      {
        term: "ValidatorFn",
        definition: {
          ar: "دالة تحقق تستقبل `AbstractControl` وتعيد `null` عند النجاح أو كائن `ValidationErrors` عند الخطأ.",
          en: "A validation function taking an `AbstractControl` and returning `null` when valid or a `ValidationErrors` map.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "جدول معايير تقييم واضح يربط كل متطلب تقني بوزنه ودليل إتقانه.",
          en: "A structured evaluation matrix linking each technical requirement to its weight and mastery criteria.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import {
  ChangeDetectionStrategy,
  Component,
  inject,
  signal,
} from "@angular/core";
import { toObservable, toSignal } from "@angular/core/rxjs-interop";
import {
  AbstractControl,
  FormBuilder,
  ReactiveFormsModule,
  ValidationErrors,
  Validators,
} from "@angular/forms";
import {
  EMPTY,
  catchError,
  debounceTime,
  distinctUntilChanged,
  finalize,
  map,
  of,
  switchMap,
} from "rxjs";

function couponFormatValidator(control: AbstractControl): ValidationErrors | null {
  const raw = String(control.value ?? "").trim().toUpperCase();
  if (!raw) return null;
  return /^SANAD-[A-Z0-9]{4}$/.test(raw) ? null : { couponFormat: true };
}

@Component({
  selector: "app-course-enrollment-hub",
  imports: [ReactiveFormsModule],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <section>
      <input
        type="search"
        [value]="searchQuery()"
        (input)="searchQuery.set($any($event.target).value)"
        placeholder="ابحث عن دورة..."
      />

      <ul>
        @for (course of courses(); track course.id) {
          <li>
            <span>{{ course.title }}</span>
            <button type="button" (click)="selectCourse(course.id)">اختر</button>
          </li>
        }
      </ul>

      <form [formGroup]="form" (ngSubmit)="submit()" novalidate>
        <input formControlName="studentName" placeholder="الاسم الكامل" />
        <input formControlName="email" type="email" placeholder="البريد الإلكتروني" />
        <input formControlName="couponCode" placeholder="SANAD-2026 (اختياري)" />
        @if (form.controls.couponCode.touched && form.controls.couponCode.hasError("couponFormat")) {
          <p role="alert">صيغة الكوبون غير صحيحة (مثال: SANAD-2026).</p>
        }
        <button type="submit" [disabled]="submitting()">
          {{ submitting() ? "جارٍ الإرسال..." : "تأكيد التسجيل" }}
        </button>
      </form>

      @if (error(); as err) {
        <p role="alert">{{ err }}</p>
      }
      @if (success(); as msg) {
        <p role="status">{{ msg }}</p>
      }
    </section>
  \`,
})
export class CourseEnrollmentHubComponent {
  private readonly fb = inject(FormBuilder);
  private readonly api = inject(CourseApiService);

  readonly searchQuery = signal("");
  readonly submitting = signal(false);
  readonly error = signal<string | null>(null);
  readonly success = signal<string | null>(null);

  readonly courses = toSignal(
    toObservable(this.searchQuery).pipe(
      map((q) => q.trim()),
      debounceTime(250),
      distinctUntilChanged(),
      switchMap((q) => this.api.search(q).pipe(catchError(() => of([])))),
    ),
    { initialValue: [] },
  );

  readonly form = this.fb.nonNullable.group({
    courseId: ["", Validators.required],
    studentName: ["", [Validators.required, Validators.minLength(3)]],
    email: ["", [Validators.required, Validators.email]],
    couponCode: ["", couponFormatValidator],
  });

  selectCourse(id: string): void {
    this.form.controls.courseId.setValue(id);
  }

  submit(): void {
    this.error.set(null);
    this.success.set(null);

    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.submitting.set(true);
    this.api
      .enroll(this.form.getRawValue())
      .pipe(
        catchError((err: Error) => {
          this.error.set(err.message);
          return EMPTY;
        }),
        finalize(() => this.submitting.set(false)),
      )
      .subscribe(() => {
        this.success.set("تم تسجيلك في الدورة بنجاح!");
        this.form.reset();
      });
  }
}`,
    quiz: [
      {
        questionAr:
          "في نموذج التسجيل التفاعلي، ماذا يجب فعله إذا كان `this.form.invalid` لحظة ضغط المستخدم على الإرسال؟",
        questionEn:
          "In the enrollment Reactive Form, what should happen if `this.form.invalid` is true on submit?",
        optionsAr: [
          "استدعاء `this.form.markAllAsTouched()` وإيقاف الإرسال لعرض رسائل التحقق للمستخدم.",
          "إرسال الطلب إلى الخادم مع تجاهل الأخطاء.",
          "استدعاء `this.form.reset()` لمسح كل ما كتبه المستخدم.",
          "تعطيل `ChangeDetectionStrategy.OnPush`.",
        ],
        optionsEn: [
          "Call `this.form.markAllAsTouched()` and abort submission so validation messages appear.",
          "Post the invalid payload to the server anyway.",
          "Call `this.form.reset()` wiping the user's input.",
          "Disable `ChangeDetectionStrategy.OnPush`.",
        ],
        answer: 0,
        explanationAr:
          "`markAllAsTouched()` يُظهر رسائل الخطأ بوضوح لجميع الحقول المخالفة دون فقدان مدخلات المستخدم.",
        explanationEn:
          "`markAllAsTouched()` surfaces validation errors across all invalid fields without discarding what the user typed.",
      },
      {
        questionAr:
          "ماذا يجب أن يُعيد حارس `CanActivateFn` عندما يحاول زائر غير مسجّل الدخول فتح `/enroll/ng-1`؟",
        questionEn:
          "What should a `CanActivateFn` guard return when an unauthenticated visitor opens `/enroll/ng-1`?",
        optionsAr: [
          "`null`.",
          "استدعاء `HttpClient.post()`.",
          "`router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } })`.",
          "كائن `ValidationErrors`.",
        ],
        optionsEn: [
          "`null`.",
          "An `HttpClient.post()` call.",
          "`router.createUrlTree(['/login'], { queryParams: { returnUrl: state.url } })`.",
          "A `ValidationErrors` object.",
        ],
        answer: 2,
        explanationAr:
          "إرجاع `UrlTree` هو الأسلوب الرسمي في Angular لإعادة التوجيه النظيف مع حفظ المسار الأصلي في `returnUrl`.",
        explanationEn:
          "Returning a `UrlTree` is Angular's idiomatic redirect mechanism and preserves the destination via `returnUrl`.",
      },
      {
        questionAr:
          "ما فائدة استخدام `finalize(() => this.submitting.set(false))` عند إرسال طلب التسجيل؟",
        questionEn:
          "Why is `finalize(() => this.submitting.set(false))` used when submitting the enrollment request?",
        optionsAr: [
          "لزيادة سرعة استجابة الخادم.",
          "لضمان إعادة تفعيل زر الإرسال سواء نجح الطلب أم فشل.",
          "لتجاوز المُحقّق المخصّص.",
          "لتحويل الطلب من `POST` إلى `GET`.",
        ],
        optionsEn: [
          "To make the server respond faster.",
          "To guarantee the submit button re-enables whether the request succeeds or errors.",
          "To bypass the custom validator.",
          "To convert `POST` into `GET`.",
        ],
        answer: 1,
        explanationAr:
          "يُنفّذ `finalize` عند اكتمال التدفق أو خطئه أو إلغائه، فلا يعلق زر الإرسال معطّلًا أبدًا.",
        explanationEn:
          "`finalize` runs on complete, error, or unsubscribe, preventing the submit button from ever getting stuck disabled.",
      },
      {
        questionAr:
          "ما القيمة التي يجب أن يُرجعها المُحقّق المخصّص `couponFormatValidator` عندما يكون الحقل الاختياري فارغًا؟",
        questionEn:
          "What should the optional custom `couponFormatValidator` return when the input is empty?",
        optionsAr: [
          "`{ couponFormat: true }`.",
          "`false`.",
          "`undefined`.",
          "`null`.",
        ],
        optionsEn: [
          "`{ couponFormat: true }`.",
          "`false`.",
          "`undefined`.",
          "`null`.",
        ],
        answer: 3,
        explanationAr:
          "في Angular Forms، إرجاع `null` يعني أن القيمة صالحة، وبذلك يظل حقل الكوبون اختياريًا عند تركه فارغًا.",
        explanationEn:
          "In Angular Forms, returning `null` signals validity, keeping the coupon field optional when left blank.",
      },
    ],
  },
];
