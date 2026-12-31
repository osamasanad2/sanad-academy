import type { CourseLesson } from "@/data/course-types";

export const angularUnit3Part1: CourseLesson[] = [
  {
    slug: "angular-performance-defer-ssr",
    titleAr:
      "أداء Angular 19: كتل `@defer`، و`OnPush` مع Zoneless، و`NgOptimizedImage`، وSSR مع التفعيل التدريجي (Incremental Hydration)",
    titleEn:
      "Angular 19 Performance: `@defer` blocks, `OnPush` & zoneless change detection, `NgOptimizedImage`, and SSR with incremental hydration",
    summaryAr:
      "تحسين سرعة التحميل والتفاعل في تطبيقات Angular 19 باستخدام كتل التأجيل `@defer` (`on viewport` و`on interaction` و`@placeholder` و`@loading` و`@error`)، وتقليص دورات كشف التغيّر عبر `ChangeDetectionStrategy.OnPush` ونمط Zoneless المدعوم بـ Signals، وتحسين صور LCP عبر `NgOptimizedImage`، وتفعيل SSR مع التفعيل التدريجي (Incremental Hydration) من `@angular/ssr`.",
    summaryEn:
      "Optimizing load and runtime performance in Angular 19 using `@defer` blocks (`on viewport`, `on interaction`, `@placeholder`, `@loading`, `@error`), minimizing change detection work with `OnPush` and signal-driven zoneless mode, optimizing LCP images with `NgOptimizedImage`, and enabling SSR with incremental hydration via `@angular/ssr`.",
    duration: "75 دقيقة",
    source: "https://angular.dev/guide/defer",
    prerequisitesAr: [
      "فهم مكوّنات Angular 19 المستقلة (Standalone) وتدفق التحكم المدمج (`@if` / `@for`).",
      "إلمام بأساسيات Signals (`signal` و`computed`) وأثرها في كشف التغيّرات.",
    ],
    prerequisitesEn: [
      "Comfort with Angular 19 standalone components and built-in control flow (`@if` / `@for`).",
      "Basic familiarity with Signals (`signal`, `computed`) and how they trigger UI updates.",
    ],
    objectivesAr: [
      "تطبيق كتل `@defer` مع محفزات التحميل (`on viewport` و`on interaction`) وحالات `@placeholder` و`@loading` و`@error` لتصغير الحزمة الأولية.",
      "شرح كيفية عمل `ChangeDetectionStrategy.OnPush` مع النمط التجريبي Zoneless في Angular 19 وكيف تدفع Signals تحديثات الواجهة مباشرة.",
      "إعداد `NgOptimizedImage` (`ngSrc` و`priority` والأبعاد) لمنع انزياح التخطيط (CLS) وتسريع رسم أكبر عنصر مرئي (LCP).",
      "التمييز بين التفعيل الكامل (Full Hydration) والتفعيل التدريجي (Incremental Hydration) عبر `@angular/ssr` ومُحفّزات `hydrate on`.",
    ],
    objectivesEn: [
      "Use `@defer` blocks with `on viewport` / `on interaction` triggers plus `@placeholder`, `@loading`, and `@error` to shrink initial bundles.",
      "Explain how `ChangeDetectionStrategy.OnPush` pairs with Angular 19 experimental zoneless mode driven by Signals.",
      "Configure `NgOptimizedImage` (`ngSrc`, `priority`, and dimensions) to prevent CLS and improve LCP.",
      "Distinguish full client hydration from incremental hydration in `@angular/ssr` using `hydrate on` triggers.",
    ],
    explanationAr: [
      "الأداء قرارات قابلة للقياس: كتل `@defer` تؤجل ما تحت الطية حتى الحاجة بمحفزات عرض أو تفاعل وحالات انتظار وخطأ، و`OnPush` مع Zoneless والإشارات يقلص كشف التغير، و`NgOptimizedImage` يحسّن صورة LCP.",
      "التصيير الخادمي SSR مع التفعيل التدريجي يسرّع أول عرض ويخدم محركات البحث، بشرط شيفرة آمنة للخادم لا تلمس `window` عند الإنشاء. قِس قبل وبعد بأدوات المتصفح؛ فالأداء بلا رقم انطباع.",
    ],
    explanationEn: [
      "Performance is measurable decisions: `@defer` blocks postpone below-the-fold content until needed with viewport or interaction triggers plus placeholder and error states; `OnPush` with zoneless and signals shrinks change detection; and `NgOptimizedImage` improves the LCP image.",
      "Server-side rendering with incremental hydration speeds first paint and serves search engines, provided server-safe code never touches `window` at creation. Measure before and after with browser tools; performance without a number is an impression.",
    ],
    sections: [
      {
        title: {
          ar: "تأجيل التحميل (Deferrable Views) باستخدام `@defer`",
          en: "Deferrable views with `@defer` blocks",
        },
        paragraphs: {
          ar: [
            "تسمح لك كتل **`@defer`** في قوالب Angular بتأجيل تحميل وتنفيذ مكوّنات ثقيلة — مثل الرسوم البيانية أو محررات النصوص أو التعليقات أسفل الصفحة — إلى حزمة JavaScript منفصلة (Lazy Chunk) لا تُنزَّل إلا عندما تتحقّق شرطية معيّنة. ويكتشف مترجم Angular تلقائيًا كل مكوّن أو توجيه أو Pipe مستقر (Standalone) مستخدَم حصريًا داخل `@defer` ليفصله عن الحزمة الرئيسية دون كتابة `import()` يدويًا.",
            "يوفّر Angular 19 أربع كتل مرافقة واضحة لإدارة تجربة المستخدم أثناء الانتظار: **`@placeholder`** (ما يُعرض قبل بدء التحميل، مع خيار `minimum` لمنع الوميض)، و**`@loading`** (ما يُعرض أثناء جلب الحزمة، مع `after` و`minimum`)، و**`@error`** (واجهة احتياطية عند فشل الشبكة). ومن أكثر المحفّزات استخدامًا: **`on viewport`** (عند ظهور العنصر داخل الشاشة عبر `IntersectionObserver`) و**`on interaction`** (عند نقر المستخدم أو تركيزه بلوحة المفاتيح على العنصر البديل).",
          ],
          en: [
            "Angular **`@defer`** blocks defer downloading and rendering heavy UI—such as charts, rich editors, or below-the-fold comments—into a separate lazy JavaScript chunk that loads only when a trigger fires. The compiler automatically extracts standalone components, directives, and pipes referenced exclusively inside `@defer` without manual `import()` boilerplate.",
            "Four companion blocks model every phase cleanly: **`@placeholder`** (rendered before loading starts, with optional `minimum`), **`@loading`** (shown while the chunk fetches, supporting `after` and `minimum` to prevent spinner flicker), and **`@error`** (fallback UI when loading fails). Common triggers include **`on viewport`** (via `IntersectionObserver`) and **`on interaction`** (on click or keyboard focus of the placeholder).",
          ],
        },
        code: {
          language: "html",
          snippet: `@defer (on viewport; prefetch on idle) {
  <app-analytics-chart [series]="metrics()" />
} @placeholder (minimum 200ms) {
  <div class="chart-skeleton" aria-hidden="true"></div>
} @loading (after 150ms; minimum 400ms) {
  <p role="status">Loading chart...</p>
} @error {
  <p role="alert">Could not load analytics. Please retry later.</p>
}`,
          expectedOutput: "قبل الظهور ← هيكل رمادي placeholder\nأثناء التحميل ← Loading chart...\nعند دخوله الشاشة ← الرسم البياني نفسه\nعند فشل التحميل ← Could not load analytics. Please retry later.",
          explanation: {
            ar: "`prefetch on idle` يجلب شيفرة الرسم البياني عندما يكون المتصفح خاملًا، بينما لا يُنشَأ المكوّن فعليًا إلا عند دخول الـ placeholder نطاق الرؤية (`on viewport`).",
            en: "`prefetch on idle` downloads the chart chunk while the browser is idle, yet the component is only instantiated once the placeholder enters the viewport (`on viewport`).",
          },
        },
        table: {
          title: {
            ar: "مقارنة أشهر محفزات `@defer` في Angular 19",
            en: "Common `@defer` triggers in Angular 19",
          },
          headers: {
            ar: ["المحفّز", "متى يعمل؟", "الاستخدام الأنسب"],
            en: ["Trigger", "When it fires", "Best use case"],
          },
          rows: [
            {
              cellsAr: [
                "`on viewport`",
                "عندما يدخل `@placeholder` نطاق الرؤية في الشاشة",
                "الأقسام السفلية، التعليقات، والبطاقات الثقيلة",
              ],
              cellsEn: [
                "`on viewport`",
                "When `@placeholder` enters the browser viewport",
                "Below-the-fold sections, comments, heavy widgets",
              ],
            },
            {
              cellsAr: [
                "`on interaction`",
                "عند النقر أو الضغط على مفتاح فوق `@placeholder`",
                "لوحات الفلاتر، المحررات، والنوافذ المتقدمة",
              ],
              cellsEn: [
                "`on interaction`",
                "On click or keydown inside `@placeholder`",
                "Filter drawers, editors, secondary panels",
              ],
            },
            {
              cellsAr: [
                "`on idle`",
                "عندما ينتهي المتصفح من المهام العاجلة (`requestIdleCallback`)",
                "ميزات متوسطة الأولوية غير مطلوبة لأول رسم",
              ],
              cellsEn: [
                "`on idle`",
                "When the browser is idle (`requestIdleCallback`)",
                "Medium-priority widgets not needed for initial paint",
              ],
            },
            {
              cellsAr: [
                "`when condition`",
                "عندما تصبح عبارة منطقية `true` (تعمل مرة واحدة فقط)",
                "محتوى يظهر بعد حالة منطقية مثل صلاحية أو تبديل",
              ],
              cellsEn: [
                "`when condition`",
                "When a boolean expression becomes `true` (one-way)",
                "UI gated by a flag or user toggle",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "`OnPush` وكشف التغيّر بلا Zone.js (Zoneless Angular 19)",
          en: "`OnPush` and zoneless change detection in Angular 19",
        },
        paragraphs: {
          ar: [
            "افتراضيًا كان Angular يعتمد على **`Zone.js`** لالتقاط كل حدث في المتصفح (نقر، مؤقّت، طلب شبكة) ثم إعادة فحص شجرة المكوّنات بالكامل. تفعيل **`ChangeDetectionStrategy.OnPush`** يقلّص هذا العمل جذريًا؛ إذ لا يُعاد فحص المكوّن إلا عندما يتغيّر مرجع أحد مدخلاته (`input`)، أو يُطلق حدث داخله، أو يُقرأ `Signal` تغيّرت قيمته، أو يُحدَّث `async` pipe.",
            "يوفّر Angular 19 أيضًا وضع **Zoneless** (تجريبي في 19 عبر `provideExperimentalZonelessChangeDetection()`) الذي يزيل `Zone.js` تمامًا من الحزمة. في هذا الوضع تقود Signals و`ChangeDetectorRef.markForCheck()` و`async` pipe وأحداث القوالب جدولة التحديثات مباشرةً، مما يمنحك حزمة أصغر وتتبّعًا أوضح للأخطاء (Stack Traces أنظف) وأداءً متوقعًا دون دورات فحص زائدة.",
          ],
          en: [
            "Historically Angular relied on **`Zone.js`** to monkey-patch browser events (clicks, timers, fetches) and trigger full-tree checks. Setting **`ChangeDetectionStrategy.OnPush`** slashes that work: Angular only checks the component when an input reference changes, a template event fires, a read `Signal` updates, or an `async` pipe emits.",
            "Angular 19 also offers **zoneless** mode (experimental in v19 via `provideExperimentalZonelessChangeDetection()`), removing `Zone.js` completely. Updates are scheduled directly from Signals, template event bindings, `async` pipe, and `markForCheck()`—producing smaller bundles, cleaner stack traces, and predictable rendering.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import {
  ApplicationConfig,
  ChangeDetectionStrategy,
  Component,
  computed,
  provideExperimentalZonelessChangeDetection,
  signal,
} from "@angular/core";

export const appConfig: ApplicationConfig = {
  providers: [provideExperimentalZonelessChangeDetection()],
};

@Component({
  selector: "app-cart-badge",
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`<span>{{ label() }}</span>\`,
})
export class CartBadgeComponent {
  private readonly itemCount = signal(0);
  protected readonly label = computed(() => \`\${this.itemCount()} items\`);

  protected addOne(): void {
    this.itemCount.update((count) => count + 1);
  }
}`,
          expectedOutput: "[يظهر] 0 items ← addOne() يجعلها 1 items (دون Zone.js)",
          explanation: {
            ar: "عند استدعاء `itemCount.update()` يتغيّر الـ Signal المقروء في القالب فيُجدول Angular تحديث هذا المكوّن وحده دون الحاجة إلى `Zone.js`.",
            en: "Calling `itemCount.update()` notifies Angular directly because `label()` is read in the template—no `Zone.js` required.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "لا تعتمد على تعديل الحقول العادية بعد `setTimeout` في Zoneless",
            en: "Avoid mutating plain fields in `setTimeout` under zoneless",
          },
          body: {
            ar: "في وضع Zoneless، تغيير متغيّر عادي مثل `this.count++` داخل `setTimeout` أو `Promise` لن يحدّث الواجهة تلقائيًا. خزّن الحالة المتغيّرة في `signal()` دائمًا لتعمل بسلاسة مع `OnPush` وZoneless معًا.",
            en: "In zoneless mode, mutating a plain property like `this.count++` inside `setTimeout` or a raw `Promise` will not schedule a render. Store mutable UI state in a `signal()` so updates work seamlessly under both `OnPush` and zoneless.",
          },
        },
      },
      {
        title: {
          ar: "تحسين الصور باستخدام `NgOptimizedImage`",
          en: "Image optimization with `NgOptimizedImage`",
        },
        paragraphs: {
          ar: [
            'كثيرًا ما يكون عنصر الصورة الرئيسية هو **LCP (Largest Contentful Paint)** في الصفحة، وأي صورة بلا أبعاد محددة تسبّب **CLS (Cumulative Layout Shift)**. يوفّر `@angular/common` التوجيه **`NgOptimizedImage`** الذي يفرض أفضل ممارسات الأداء تلقائيًا: يطلب تحديد `width` و`height` (أو استخدام `fill`)، ويضيف `loading="lazy"` تلقائيًا للصور غير الحرجة، ويحذّرك في بيئة التطوير إذا كانت صورة LCP بلا سمة **`priority`**.',
            'عند وضع سمة `priority` على صورة البطل (Hero Image)، يضبط Angular تلقائيًا `fetchpriority="high"` و`loading="eager"` ويزيل التأخير، كما يمكنك تفعيل مولِّدات الصور (Image Loaders) لتوليد `srcset` متجاوب مع سمة `sizes`.',
          ],
          en: [
            'Images frequently dominate **LCP (Largest Contentful Paint)**, and unsized images trigger **CLS (Cumulative Layout Shift)**. **`NgOptimizedImage`** from `@angular/common` enforces best practices automatically: it requires explicit `width`/`height` (or `fill`), defaults non-critical images to `loading="lazy"`, and warns in dev mode when a large above-the-fold image lacks **`priority`**.',
            'Adding `priority` to the hero image automatically sets `fetchpriority="high"` and `loading="eager"`, ensuring the browser starts downloading it immediately. Pair it with `sizes` and an image loader to generate responsive `srcset` URLs.',
          ],
        },
        code: {
          language: "ts",
          snippet: `import { NgOptimizedImage } from "@angular/common";
import { Component } from "@angular/core";

@Component({
  selector: "app-course-hero",
  imports: [NgOptimizedImage],
  template: \`
    <img
      ngSrc="/assets/angular-hero.webp"
      width="1200"
      height="630"
      alt="Angular 19 performance architecture diagram"
      priority
    />
  \`,
})
export class CourseHeroComponent {}`,
          expectedOutput: "[يظهر] صورة 1200×630 بمساحة محجوزة مسبقًا (لا قفز في التخطيط)\nوتُحمَّل بأولوية عالية لأنها priority",
          explanation: {
            ar: "استبدال `src` بـ `ngSrc` مع `width` و`height` و`priority` يحجز مساحة الصورة مسبقًا لمنع اهتزاز الصفحة ويُعطيها أولوية تحميل عالية.",
            en: "Replacing `src` with `ngSrc` alongside explicit `width`/`height` and `priority` reserves layout space (preventing CLS) and elevates fetch priority.",
          },
        },
      },
      {
        title: {
          ar: "تصيير الخادم (SSR) والتفعيل التدريجي (Incremental Hydration)",
          en: "SSR and incremental hydration with `@angular/ssr`",
        },
        paragraphs: {
          ar: [
            "عند تفعيل **Server-Side Rendering (SSR)** عبر `@angular/ssr`، يولّد الخادم HTML جاهزًا للمتصفح فورًا، ثم يقوم المتصفح بعملية **Hydration** لإعادة ربط مستمعي الأحداث وحالة التطبيق دون هدم شجرة DOM وإعادة بنائها. ومع `provideClientHydration(withEventReplay())` تُحفظ نقرات المستخدم المبكرة التي حدثت قبل اكتمال تحميل JavaScript وتُعاد تلقائيًا بعد التفعيل.",
            "في Angular 19 قُدِّمت ميزة **Incremental Hydration** (كمعاينة للمطورين عبر `withIncrementalHydration()`) لتتيح لك إبقاء أجزاء `@defer` مُصيَّرة من الخادم كـ HTML ثابت ثم تفعيل شيفرتها التفاعلية عند الحاجة فقط عبر محفزات **`hydrate on viewport`** أو **`hydrate on interaction`** أو **`hydrate never`** للمحتوى الثابت بالكامل. هذا يقلّل JavaScript المنفَّذ عند بدء التشغيل بشكل ملموس ويحسّن مؤشر **INP**.",
          ],
          en: [
            "With **Server-Side Rendering (SSR)** via `@angular/ssr`, the server sends complete HTML immediately and the browser performs **hydration** to attach event listeners and state onto the existing DOM without destroying it. Adding `provideClientHydration(withEventReplay())` captures early user clicks before JS finishes loading and replays them seamlessly once hydrated.",
            "Angular 19 introduces **incremental hydration** (developer preview via `withIncrementalHydration()`), letting SSR-rendered `@defer` blocks remain lightweight static HTML until a **`hydrate on viewport`**, **`hydrate on interaction`**, or **`hydrate never`** trigger fires. This keeps initial JavaScript execution lean and improves **INP**.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { ApplicationConfig } from "@angular/core";
import {
  provideClientHydration,
  withEventReplay,
  withIncrementalHydration,
} from "@angular/platform-browser";

export const appConfig: ApplicationConfig = {
  providers: [
    provideClientHydration(withEventReplay(), withIncrementalHydration()),
  ],
};`,
          expectedOutput: "تصل الصفحة HTML جاهزة من الخادم، ونقرة مبكرة قبل التفعيل\nتُعاد بعد التفعيل فلا تضيع (withEventReplay)",
          explanation: {
            ar: "`withEventReplay()` يضمن عدم ضياع نقرات المستخدم المبكرة، بينما يسمح `withIncrementalHydration()` باستخدام محفزات `hydrate on` داخل كتل `@defer`.",
            en: "`withEventReplay()` replays early user interactions, while `withIncrementalHydration()` enables `hydrate on` triggers inside `@defer` blocks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إدراج مكوّن داخل `imports` مع استخدامه خارج `@defer` أيضًا",
          en: "Importing a deferred component and also referencing it eagerly",
        },
        body: {
          ar: "إذا استُخدم المكوّن في أي مكان خارج `@defer` أو تم الوصول إليه مباشرة في TypeScript، فلن يتمكن Angular من فصله في حزمة مؤجلة وسيُضمَّن في الحزمة الرئيسية. تأكّد من اقتصار استخدامه على كتلة `@defer`.",
          en: "If a component is also referenced eagerly outside `@defer` or touched directly in TypeScript, Angular cannot split it into a lazy chunk and keeps it in the main bundle. Keep its usage strictly inside `@defer`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع `priority` على كل الصور في الصفحة",
          en: "Adding `priority` to every image on the page",
        },
        body: {
          ar: "إعطاء `priority` لعشرات الصور يلغي فائدة الأولوية ويزاحم صورة LCP الفعلية على عرض النطاق الترددي. خصّص `priority` للصورة الرئيسية الظاهرة أعلى الصفحة فقط (LCP).",
          en: "Marking dozens of images with `priority` defeats prioritization and competes with the true LCP asset for bandwidth. Reserve `priority` strictly for above-the-fold hero/LCP images.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تأجيل قسم التعليقات مع تفعيل تدريجي في SSR",
          en: "Exercise 1: Defer comments with incremental hydration",
        },
        prompt: {
          ar: "اكتب كتلة `@defer` تؤجل تحميل `<app-comments-list />` وتفعّله تدريجيًا عند ظهوره في نطاق الرؤية (`viewport`)، مع `@placeholder` مناسب وحالة `@loading` تظهر بعد 200ms وحالة `@error` واضحة.",
          en: "Write a `@defer` block that lazy-loads and incrementally hydrates `<app-comments-list />` on viewport entry, including a `@placeholder`, a `@loading` block delayed by 200ms, and an accessible `@error` fallback.",
        },
        hint: {
          ar: 'استخدم `(on viewport; hydrate on viewport)` وأضف `role="status"` لحالة التحميل و`role="alert"` لحالة الخطأ.',
          en: 'Use `(on viewport; hydrate on viewport)` and add `role="status"` for loading and `role="alert"` for error.',
        },
        solution: {
          language: "html",
          code: `@defer (on viewport; hydrate on viewport) {
  <app-comments-list [postId]="postId()" />
} @placeholder (minimum 150ms) {
  <section class="comments-skeleton" aria-hidden="true"></section>
} @loading (after 200ms; minimum 300ms) {
  <p role="status">Loading comments...</p>
} @error {
  <p role="alert">Unable to load comments right now.</p>
}`,
          explanation: {
            ar: "المحتوى يُصيَّر من الخادم في SSR، ولا تُحمَّل أو تُفعَّل شيفرة التعليقات التفاعلية إلا عند تمرير المستخدم إليها.",
            en: "The markup renders on the server for fast first paint, and the interactive comments chunk only loads/hydrates when scrolled into view.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`@defer` يفصل المكوّنات الثقيلة تلقائيًا في حزم كسولة مع إدارة واضحة لـ `@placeholder` و`@loading` و`@error`.",
      "الجمع بين `ChangeDetectionStrategy.OnPush` وSignals يهيّئ تطبيقك للعمل بكفاءة عالية في وضع Zoneless.",
      "`NgOptimizedImage` مع `ngSrc` وأبعاد صريحة و`priority` لصورة LCP يحسّن مؤشري LCP وCLS.",
      "`@angular/ssr` مع `withEventReplay()` و`withIncrementalHydration()` يقلّل شيفرة JavaScript الابتدائية دون التضحية بسرعة العرض الأولي.",
    ],
    takeawaysEn: [
      "`@defer` automatically splits heavy standalone UI into lazy chunks with explicit `@placeholder`, `@loading`, and `@error` states.",
      "Combining `ChangeDetectionStrategy.OnPush` with Signals prepares components for efficient zoneless rendering.",
      "`NgOptimizedImage` with `ngSrc`, explicit dimensions, and `priority` on the hero asset directly improves LCP and CLS.",
      "`@angular/ssr` with `withEventReplay()` and `withIncrementalHydration()` trims initial JavaScript execution while keeping fast SSR paint.",
    ],
    glossary: [
      {
        term: "LCP (Largest Contentful Paint)",
        definition: {
          ar: "مؤشر يقيس زمن ظهور أكبر عنصر مرئي في الجزء الأعلى من الصفحة (غالبًا صورة رئيسية أو عنوان كبير).",
          en: "A Core Web Vital measuring how quickly the largest visible element in the initial viewport finishes rendering.",
        },
      },
      {
        term: "Incremental Hydration",
        definition: {
          ar: "تقنية في Angular 19 تُبقي أجزاء الصفحة المصيَّرة من الخادم ثابتة حتى يتحقق محفّز (`hydrate on`) لتفعيل JavaScript الخاص بها.",
          en: "An Angular 19 feature that keeps SSR-rendered `@defer` blocks inert until a `hydrate on` trigger activates their client JS.",
        },
      },
      {
        term: "Zoneless",
        definition: {
          ar: "تشغيل Angular دون مكتبة `Zone.js` والاعتماد على Signals والأحداث و`markForCheck()` لجدولة تحديثات الواجهة.",
          en: "Running Angular without `Zone.js`, scheduling change detection directly from Signals, events, and `markForCheck()`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { NgOptimizedImage } from "@angular/common";
import { ChangeDetectionStrategy, Component, signal } from "@angular/core";

@Component({
  selector: "app-perf-showcase",
  imports: [NgOptimizedImage],
  changeDetection: ChangeDetectionStrategy.OnPush,
  template: \`
    <article>
      <img
        ngSrc="/assets/lesson-cover.webp"
        width="800"
        height="450"
        alt="Performance lesson cover"
        priority
      />
      <button type="button" (click)="toggleDetails()">
        {{ showDetails() ? "Hide" : "Show" }} breakdown
      </button>

      @defer (when showDetails()) {
        <p>Heavy breakdown loaded lazily on demand.</p>
      } @placeholder {
        <p>Click the button to load the breakdown.</p>
      } @loading (after 150ms) {
        <p role="status">Loading module...</p>
      } @error {
        <p role="alert">Failed to load breakdown.</p>
      }
    </article>
  \`,
})
export class PerfShowcaseComponent {
  protected readonly showDetails = signal(false);

  protected toggleDetails(): void {
    this.showDetails.update((open) => !open);
  }
}`,
    quiz: [
      {
        questionAr:
          "ما الغرض من إضافة `after 150ms` إلى كتلة `@loading` داخل `@defer`؟",
        questionEn:
          "What is the purpose of adding `after 150ms` to the `@loading` block inside `@defer`?",
        optionsAr: [
          "منع وميض مؤشر التحميل إذا اكتمل جلب الحزمة بسرعة",
          "تأخير بدء طلب الشبكة لمدة 150 مللي ثانية",
          "إلغاء الحاجة إلى كتلة `@placeholder`",
          "إجبار المتصفح على استخدام SSR لهذه الكتلة",
        ],
        optionsEn: [
          "Preventing loading-spinner flicker when the chunk downloads quickly",
          "Delaying the network request start by 150 milliseconds",
          "Removing the need for a `@placeholder` block",
          "Forcing the browser to render the block via SSR",
        ],
        answer: 0,
        explanationAr:
          "`after 150ms` يعني أن واجهة `@loading` لن تظهر إلا إذا استغرق التحميل أكثر من 150 مللي ثانية، مما يمنع الوميض المزعج على الاتصالات السريعة.",
        explanationEn:
          "`after 150ms` displays the `@loading` block only if fetching takes longer than 150ms, avoiding jarring spinner flashes on fast connections.",
      },
      {
        questionAr:
          "أي دالة تُستخدَم في Angular 19 لتفعيل النمط التجريبي لكشف التغيّر دون `Zone.js`؟",
        questionEn:
          "Which provider function enables experimental zoneless change detection in Angular 19?",
        optionsAr: [
          "provideClientHydration()",
          "provideExperimentalZonelessChangeDetection()",
          "provideHttpClient()",
          "provideRouter()",
        ],
        optionsEn: [
          "provideClientHydration()",
          "provideExperimentalZonelessChangeDetection()",
          "provideHttpClient()",
          "provideRouter()",
        ],
        answer: 1,
        explanationAr:
          "الدالة `provideExperimentalZonelessChangeDetection()` من `@angular/core` تُزيل الاعتماد على `Zone.js` وتعتمد على Signals والأحداث.",
        explanationEn:
          "`provideExperimentalZonelessChangeDetection()` from `@angular/core` removes the `Zone.js` dependency in favor of Signals and explicit notifications.",
      },
      {
        questionAr:
          "أي سمة في توجيه `NgOptimizedImage` يجب إضافتها لصورة LCP الرئيسية أعلى الصفحة؟",
        questionEn:
          "Which `NgOptimizedImage` attribute should be applied to the primary above-the-fold LCP image?",
        optionsAr: ['loading="lazy"', "defer", "priority", "hydration"],
        optionsEn: ['loading="lazy"', "defer", "priority", "hydration"],
        answer: 2,
        explanationAr:
          'السمة `priority` تضبط `fetchpriority="high"` و`loading="eager"` تلقائيًا لتحسين زمن LCP. أما loading="lazy" فهو عكس المطلوب تمامًا لأنه يؤجل الصورة الأهم.',
        explanationEn:
          'The `priority` attribute automatically sets `fetchpriority="high"` and `loading="eager"` to accelerate LCP. loading="lazy" is the exact opposite, delaying the most important image.',
      },
      {
        questionAr:
          "ما ميزة `withIncrementalHydration()` عند استخدامها مع SSR في Angular 19؟",
        questionEn:
          "What benefit does `withIncrementalHydration()` provide with SSR in Angular 19?",
        optionsAr: [
          "تحذف جميع قوالب HTML من استجابة الخادم",
          "تُعطّل التحقق من الأنواع في القوالب لتسريع البناء",
          "تمنع تحميل ملفات CSS في المتصفح",
          "تسمح بإبقاء كتل `@defer` ثابتة من الخادم حتى يتحقق محفّز `hydrate on`",
        ],
        optionsEn: [
          "It strips all HTML templates from the server response",
          "It disables template type-checking to speed up builds",
          "It prevents CSS files from downloading in the browser",
          "It lets `@defer` blocks stay inert SSR HTML until a `hydrate on` trigger fires",
        ],
        answer: 3,
        explanationAr:
          "التفعيل التدريجي يؤجّل تنفيذ JavaScript للأجزاء غير الظاهرة أو غير المتفاعَل معها حتى يتحقق شرط `hydrate on`.",
        explanationEn:
          "Incremental hydration defers client JavaScript activation for SSR-rendered `@defer` blocks until their `hydrate on` trigger fires.",
      },
    ],
  },
  {
    slug: "angular-testing-a11y-security",
    titleAr:
      "الاختبار وإمكانية الوصول والأمان في Angular 19: `TestBed` و`HttpTestingController` وCDK A11y وقائمة فحص الأمان",
    titleEn:
      "Angular 19 Testing, Accessibility & Security: `TestBed`, `HttpTestingController`, CDK A11y, and Security Checklist",
    summaryAr:
      "اختبار المكوّنات المستقلة والخدمات باستخدام `TestBed` و`ComponentFixture`، ومحاكاة طلبات الشبكة بأمان عبر `provideHttpClientTesting()` و`HttpTestingController`، وتطبيق إمكانية الوصول عبر Angular CDK (`FocusTrap` و`LiveAnnouncer` وتنقل لوحة المفاتيح)، ومراجعة قائمة أمان Angular: التعقيم التلقائي، وتدقيق `bypassSecurityTrust*`، وCSP، وعدم تخزين الأسرار في `environment.ts`.",
    summaryEn:
      "Testing standalone components and services with `TestBed` and `ComponentFixture`, mocking HTTP requests with `provideHttpClientTesting()` and `HttpTestingController`, implementing accessibility with Angular CDK (`FocusTrap`, `LiveAnnouncer`, keyboard UX), and applying Angular's security checklist: automatic sanitization, auditing `bypassSecurityTrust*`, CSP, and never storing secrets in `environment.ts`.",
    duration: "70 دقيقة",
    source: "https://angular.dev/guide/testing",
    prerequisitesAr: [
      "فهم المكوّنات المستقلة وحقن التبعيات (`inject`) و`HttpClient` في Angular 19.",
      "معرفة أساسيات HTML الدلالي (Semantic HTML) وسمات `aria-*`.",
    ],
    prerequisitesEn: [
      "Familiarity with standalone components, `inject()`, and `HttpClient` in Angular 19.",
      "Basic knowledge of semantic HTML and `aria-*` attributes.",
    ],
    objectivesAr: [
      "كتابة اختبار وحدة لمكوّن مستقل باستخدام `TestBed` و`ComponentFixture` والتحقق من DOM بعد تحديث الحالة.",
      "اختبار خدمات `HttpClient` دون شبكة حقيقية عبر `provideHttpClientTesting()` و`HttpTestingController` مع `verify()`.",
      "تطبيق أدوات إمكانية الوصول في `@angular/cdk/a11y` مثل `LiveAnnouncer` و`FocusTrap` لدعم قارئات الشاشة ولوحة المفاتيح.",
      "تطبيق ضوابط الأمان الأساسية: الاعتماد على التعقيم التلقائي، تدقيق `bypassSecurityTrust*`، تفعيل CSP، وعدم وضع أسرار في `environment.ts`.",
    ],
    objectivesEn: [
      "Write unit tests for standalone components using `TestBed` and `ComponentFixture` and assert updated DOM state.",
      "Test `HttpClient` services without live networks using `provideHttpClientTesting()` and `HttpTestingController` with `verify()`.",
      "Use `@angular/cdk/a11y` primitives like `LiveAnnouncer` and `FocusTrap` for screen readers and keyboard navigation.",
      "Apply core Angular security controls: rely on automatic sanitization, audit `bypassSecurityTrust*`, enforce CSP, and keep secrets out of `environment.ts`.",
    ],
    explanationAr: [
      "اختبار المكونات المستقلة والخدمات بـ`TestBed`، ومحاكاة الشبكة بـ`HttpTestingController` حتى لا يعتمد اختبار على خادم حقيقي، واختبار السلوك المرئي لا تفاصيل التنفيذ.",
      "إمكانية الوصول بأدوات CDK: حبس التركيز في الحوارات، وإعلان التغيرات بـ`LiveAnnouncer`، وتنقل لوحة مفاتيح كامل. وقائمة أمان Angular: تعقيم تلقائي لا يُتجاوز عبثًا، وروابط آمنة، ولا أسرار في حزمة العميل أبدًا.",
    ],
    explanationEn: [
      "Test standalone components and services with `TestBed`, mock the network with `HttpTestingController` so no test depends on a real server, and test visible behavior, not implementation details.",
      "Accessibility with CDK tools: focus trapping in dialogs, change announcements via `LiveAnnouncer`, and complete keyboard navigation. And the Angular security checklist: automatic sanitization never casually bypassed, safe URLs, and never any secrets in the client bundle.",
    ],
    sections: [
      {
        title: {
          ar: "اختبار المكوّنات المستقلة باستخدام `TestBed` و`ComponentFixture`",
          en: "Testing standalone components with `TestBed` and `ComponentFixture`",
        },
        paragraphs: {
          ar: [
            "في Angular 19 تُستورد المكوّنات المستقلة مباشرةً في مصفوفة **`imports`** داخل `TestBed.configureTestingModule({ imports: [MyComponent] })` دون الحاجة إلى `declarations`. وبعد ذلك يُنشئ `TestBed.createComponent()` كائن **`ComponentFixture`** الذي يمنحك وصولًا إلى مثيل المكوّن (`fixture.componentInstance`)، وعنصر DOM الحقيقي (`fixture.nativeElement`)، ومحرّك التحديث (`fixture.detectChanges()`).",
            "احرص دائمًا على اختبار السلوك المرئي للمستخدم (النص المعروض، النقر على الأزرار، حالة التعطيل، سمات `aria-*`) بدلًا من الاعتماد على تفاصيل التنفيذ الداخلية الخاصة بالمكوّن. مع `signal()` inputs الحديثة يمكنك استخدام `fixture.componentRef.setInput('title', 'Hello')` لتمرير القيم بالطريقة نفسها التي يعمل بها Angular في الإنتاج.",
          ],
          en: [
            "In Angular 19, standalone components go directly into **`imports`** inside `TestBed.configureTestingModule({ imports: [MyComponent] })`—no `declarations` array needed. `TestBed.createComponent()` returns a **`ComponentFixture`** exposing the component instance (`fixture.componentInstance`), rendered DOM (`fixture.nativeElement`), and change detection trigger (`fixture.detectChanges()`).",
            "Favor assertions against user-observable behavior (rendered text, button clicks, disabled state, `aria-*` attributes) over private class internals. For signal inputs, pass values via `fixture.componentRef.setInput('title', 'Hello')` so Angular runs full input binding semantics.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { TestBed } from "@angular/core/testing";
import { CounterButtonComponent } from "./counter-button.component";

describe("CounterButtonComponent", () => {
  it("increments the displayed count on click", async () => {
    await TestBed.configureTestingModule({
      imports: [CounterButtonComponent],
    }).compileComponents();

    const fixture = TestBed.createComponent(CounterButtonComponent);
    fixture.componentRef.setInput("label", "Likes");
    fixture.detectChanges();

    const button: HTMLButtonElement = fixture.nativeElement.querySelector("button");
    expect(button.textContent).toContain("Likes: 0");

    button.click();
    fixture.detectChanges();

    expect(button.textContent).toContain("Likes: 1");
  });
});`,
          expectedOutput: "$ ng test\n✓ increments the displayed count on click\n(Likes: 0 ← نقر ← Likes: 1)",
          explanation: {
            ar: "`setInput` يضبط المدخل كما لو كان من قالب أب، و`fixture.detectChanges()` يعكس تغيّر الحالة في عنصر DOM قبل التحقق.",
            en: "`setInput` drives the input just like a parent template binding, and `fixture.detectChanges()` flushes the updated DOM before asserting.",
          },
        },
      },
      {
        title: {
          ar: "اختبار خدمات `HttpClient` باستخدام `provideHttpClientTesting()`",
          en: "Testing `HttpClient` services with `provideHttpClientTesting()`",
        },
        paragraphs: {
          ar: [
            "يجب ألا تعتمد اختبارات الوحدة على خادم حقيقي أو اتصال بالإنترنت. في Angular 19 الحديث يُضاف **`provideHttpClient()`** متبوعًا بـ **`provideHttpClientTesting()`** داخل `providers` في `TestBed`، ثم يُحقَن **`HttpTestingController`** للتحكم الكامل بالطلبات الصادرة.",
            "يسمح لك `httpMock.expectOne('/api/courses')` بالتأكد من استدعاء الرابط والطريقة (`GET`/`POST`) بدقة، ثم إرسال استجابة وهمية عبر `req.flush(...)` أو محاكاة خطأ عبر `req.flush('Error', { status: 500, statusText: 'Server Error' })`. ولا تنسَ استدعاء **`httpMock.verify()`** في `afterEach` للتأكد من عدم بقاء أي طلبات غير متوقعة أو معلّقة.",
          ],
          en: [
            "Unit tests must never hit live servers. In modern Angular 19, register **`provideHttpClient()`** followed by **`provideHttpClientTesting()`** in `TestBed` providers, then inject **`HttpTestingController`** to intercept and assert outgoing requests.",
            "`httpMock.expectOne('/api/courses')` verifies the URL and HTTP method, `req.flush(...)` delivers mock payloads (or HTTP errors), and **`httpMock.verify()`** inside `afterEach` guarantees no stray or unmatched requests slipped through.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { provideHttpClient } from "@angular/common/http";
import {
  HttpTestingController,
  provideHttpClientTesting,
} from "@angular/common/http/testing";
import { TestBed } from "@angular/core/testing";
import { CoursesApiService } from "./courses-api.service";

describe("CoursesApiService", () => {
  let service: CoursesApiService;
  let httpMock: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [provideHttpClient(), provideHttpClientTesting()],
    });
    service = TestBed.inject(CoursesApiService);
    httpMock = TestBed.inject(HttpTestingController);
  });

  afterEach(() => {
    httpMock.verify();
  });

  it("fetches courses from /api/courses", () => {
    service.list().subscribe((courses) => {
      expect(courses.length).toBe(1);
      expect(courses[0].slug).toBe("angular");
    });

    const req = httpMock.expectOne("/api/courses");
    expect(req.request.method).toBe("GET");
    req.flush([{ slug: "angular", title: "Angular 19" }]);
  });
});`,
          expectedOutput: "$ ng test\n✓ fetches courses from /api/courses\n(طلب GET واحد إلى /api/courses، والبيانات الوهمية slug=angular)",
          explanation: {
            ar: "ترتيب `provideHttpClient()` ثم `provideHttpClientTesting()` ضروري كي يستبدل Angular طبقة الاتصال الحقيقية بالطبقة الوهمية، و`verify()` يغلق الاختبار بأمان.",
            en: "Providing `provideHttpClient()` before `provideHttpClientTesting()` replaces the real HTTP backend with the mock controller, while `verify()` catches unexpected calls.",
          },
        },
      },
      {
        title: {
          ar: "إمكانية الوصول (Accessibility) مع Angular CDK",
          en: "Accessibility with Angular CDK (`FocusTrap` and `LiveAnnouncer`)",
        },
        paragraphs: {
          ar: [
            "إمكانية الوصول تبدأ دائمًا من **HTML الدلالي**: استخدم `<button>` للتفاعلات، و`<a href>` للتنقل، و`<label>` لكل حقل إدخال. فوق هذا الأساس يقدّم **`@angular/cdk/a11y`** أدوات قوية جاهزة لتغطية الحالات الديناميكية الصعبة التي لا يحلها HTML وحده.",
            'أبرز أداتَين عمليتَين: **`cdkTrapFocus` (`FocusTrap`)** لحصر تركيز لوحة المفاتيح (`Tab` / `Shift+Tab`) داخل النوافذ المنبثقة (Modals/Dialogs) كي لا يتسرّب التركيز خلفها، و**`LiveAnnouncer`** لإرسال إعلانات فورية إلى قارئات الشاشة عبر منطقة `aria-live` عند إتمام إجراء غير متزامن (مثل "تم حفظ الدرس" أو "فشل الإرسال").',
          ],
          en: [
            "Accessibility starts with **semantic HTML**: `<button>` for actions, `<a href>` for navigation, and explicit `<label>` elements for inputs. On top of that foundation, **`@angular/cdk/a11y`** solves dynamic interaction patterns cleanly.",
            'Two essential primitives are **`cdkTrapFocus` (`FocusTrap`)**—which keeps `Tab` / `Shift+Tab` keyboard focus locked inside open dialogs so users never lose focus behind the overlay—and **`LiveAnnouncer`**, which programmatically announces async updates (such as "Lesson saved" or "Request failed") to screen readers via an `aria-live` region.',
          ],
        },
        code: {
          language: "ts",
          snippet: `import { A11yModule, LiveAnnouncer } from "@angular/cdk/a11y";
import { Component, inject } from "@angular/core";

@Component({
  selector: "app-confirm-dialog",
  imports: [A11yModule],
  template: \`
    <div role="dialog" aria-modal="true" aria-labelledby="dlg-title" cdkTrapFocus>
      <h2 id="dlg-title">Delete draft?</h2>
      <button type="button" (click)="confirm()">Confirm</button>
    </div>
  \`,
})
export class ConfirmDialogComponent {
  private readonly announcer = inject(LiveAnnouncer);

  protected async confirm(): Promise<void> {
    await this.announcer.announce("Draft deleted", "polite");
  }
}`,
          expectedOutput: "[يظهر] حوار Delete draft? [Confirm] والتركيز محصور داخله\nالنقر ← يُعلن قارئ الشاشة: Draft deleted",
          explanation: {
            ar: "`cdkTrapFocus` يحصر التنقل بـ `Tab` داخل الحوار، و`LiveAnnouncer` يبلغ مستخدمي قارئ الشاشة بنجاح العملية دون نقل التركيز.",
            en: "`cdkTrapFocus` constrains `Tab` navigation within the dialog, and `LiveAnnouncer` informs screen-reader users of the completed action.",
          },
        },
      },
      {
        title: {
          ar: "قائمة فحص الأمان في Angular 19",
          en: "Angular 19 security checklist",
        },
        paragraphs: {
          ar: [
            "يتعامل Angular مع جميع القيم الديناميكية في القوالب باعتبارها غير موثوقة تلقائيًا (**Contextual Sanitization**): فعند الربط مع `[innerHTML]` أو `[href]` أو `[style]`، يزيل Angular الوسوم الخطرة مثل `<script>` وسمات `onerror` وروابط `javascript:` تلقائيًا للوقاية من ثغرات **XSS**.",
            "أخطر ثغرة شائعة تحدث عند استخدام دوال **`DomSanitizer.bypassSecurityTrust*`** (مثل `bypassSecurityTrustHtml`) دون تدقيق؛ فهي تعطل الحماية بالكامل ويجب حصرها في حالات نادرة جدًا بعد تنقية المحتوى على الخادم. أضف إلى ذلك تفعيل سياسة **CSP (Content Security Policy)** عبر ترويسات الخادم لمنع تنفيذ أي شيفرة غير مصرح بها، وتذكّر القاعدة الذهبية: **لا تضع أي مفتاح سري أو كلمة مرور داخل `environment.ts`** لأن كل ما في تطبيق المتصفح يُشحن علنًا للمستخدم.",
          ],
          en: [
            "Angular treats template values as untrusted by default using **contextual sanitization**: binding to `[innerHTML]`, `[href]`, or `[style]` automatically strips dangerous tags (`<script>`), inline handlers (`onerror`), and `javascript:` URLs to prevent **XSS**.",
            "The most common footgun is blindly calling **`DomSanitizer.bypassSecurityTrust*`** (such as `bypassSecurityTrustHtml`), which disables Angular's built-in defense and requires strict code-review auditing plus server-side sanitization. Pair Angular with a strict **Content Security Policy (CSP)** header from your server, and remember: **never store secrets, API private keys, or tokens in `environment.ts`**—everything compiled for the browser is public.",
          ],
        },
        table: {
          title: {
            ar: "قائمة مراجعة الأمان قبل النشر",
            en: "Pre-release security checklist",
          },
          headers: {
            ar: ["البند", "الخطر", "الإجراء المطلوب"],
            en: ["Control", "Risk if missed", "Required action"],
          },
          rows: [
            {
              cellsAr: [
                "التعقيم التلقائي في القوالب",
                "هجمات XSS عبر بيانات المستخدم",
                "اعتمد على Interpolation و`[innerHTML]` الافتراضي",
              ],
              cellsEn: [
                "Automatic sanitization",
                "XSS via user-supplied content",
                "Rely on default interpolation and `[innerHTML]` sanitization",
              ],
            },
            {
              cellsAr: [
                "تدقيق `bypassSecurityTrust*`",
                "تعطيل حماية Angular بالكامل",
                "امنعها إلا بموافقة ومحتوى معقَّم مسبقًا على الخادم",
              ],
              cellsEn: [
                "`bypassSecurityTrust*` audit",
                "Completely disables Angular XSS protection",
                "Allow only after security review with sanitized input",
              ],
            },
            {
              cellsAr: [
                "سياسة CSP",
                "تنفيذ سكربتات محقونة من مصادر خارجية",
                "أرسل ترويسة `Content-Security-Policy` صارمة من الخادم",
              ],
              cellsEn: [
                "Content Security Policy (CSP)",
                "Execution of injected third-party scripts",
                "Serve a strict `Content-Security-Policy` header",
              ],
            },
            {
              cellsAr: [
                "ملف `environment.ts`",
                "تسرّب الأسرار في حزمة المتصفح",
                "ضع الإعدادات العامة فقط؛ أبقِ الأسرار على الخادم",
              ],
              cellsEn: [
                "`environment.ts` files",
                "Secrets leaked in public JS bundles",
                "Store public config only; keep secrets server-side",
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
          ar: "نسيان `httpMock.verify()` في اختبارات الخدمات",
          en: "Omitting `httpMock.verify()` in HTTP service tests",
        },
        body: {
          ar: "بدون `httpMock.verify()` داخل `afterEach` قد يطلق الكود طلبات شبكة إضافية أو مكررة دون أن يفشل الاختبار. استدعِ `verify()` دائمًا.",
          en: "Without `httpMock.verify()` in `afterEach`, extra or duplicate HTTP calls can occur silently without failing the test suite.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `environment.ts` لتخزين مفاتيح API السرية",
          en: "Storing secret API keys inside `environment.ts`",
        },
        body: {
          ar: "ملفات `environment.ts` تُدمج مباشرة داخل حزمة JavaScript التي ينزّلها المتصفح، وأي زائر يستطيع قراءتها عبر DevTools. ضع المفاتيح السرية في الخادم فقط.",
          en: "`environment.ts` is bundled directly into client-side JavaScript readable by anyone in DevTools. Keep private keys strictly on the backend.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تدقيق رابط وبيانات قادمة من المستخدم",
          en: "Exercise 1: Audit untrusted HTML/URL rendering",
        },
        prompt: {
          ar: "وجدت في مراجعة الشيفرة السطر `this.safeBio = this.sanitizer.bypassSecurityTrustHtml(userInput)`. اشرح لماذا يشكّل خطرًا واقترح البديل الآمن.",
          en: "During code review you spot `this.safeBio = this.sanitizer.bypassSecurityTrustHtml(userInput)`. Explain the vulnerability and write the safe alternative.",
        },
        hint: {
          ar: "تذكّر أن Angular يعقّم `[innerHTML]` تلقائيًا إذا مرّرت النص مباشرة دون `bypassSecurityTrustHtml`.",
          en: "Remember that Angular automatically sanitizes `[innerHTML]` when you bind the plain string without `bypassSecurityTrustHtml`.",
        },
        solution: {
          language: "ts",
          code: `// آمن: دع منقي Angular سياقي مدمج يجرد ترميزًا خطيرًا
@Component({
  selector: "app-profile-bio",
  template: \`<div [innerHTML]="bio"></div>\`,
})
export class ProfileBioComponent {
  protected bio = "<p>Welcome</p>"; // وسوم <script> غير موثوقة تُجرد تلقائيًا
}`,
          explanation: {
            ar: "إزالة `bypassSecurityTrustHtml` تعيد تفعيل التعقيم التلقائي لـ Angular الذي يزيل `<script>` والسمات الخطرة مثل `onerror`.",
            en: "Removing `bypassSecurityTrustHtml` restores Angular's automatic sanitization, stripping `<script>` and inline event handlers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبر المكوّنات المستقلة باستيرادها في `imports` داخل `TestBed` وتمرير المدخلات عبر `setInput()`.",
      "`provideHttpClientTesting()` مع `HttpTestingController` و`verify()` يضمن اختبار طلبات HTTP بدقة وعزلة.",
      "أدوات `@angular/cdk/a11y` مثل `cdkTrapFocus` و`LiveAnnouncer` تكمل HTML الدلالي لتجربة متاحة للجميع.",
      "لا تعطل التعقيم التلقائي عبر `bypassSecurityTrust*` دون تدقيق، فعّل CSP، ولا تخزّن أسرارًا أبدًا في `environment.ts`.",
    ],
    takeawaysEn: [
      "Test standalone components by adding them to `TestBed`'s `imports` and driving inputs with `setInput()`.",
      "`provideHttpClientTesting()`, `HttpTestingController`, and `verify()` keep HTTP service tests fast and isolated.",
      "`@angular/cdk/a11y` tools like `cdkTrapFocus` and `LiveAnnouncer` complement semantic HTML for accessible apps.",
      "Never bypass sanitization lightly, enforce CSP headers, and keep all secrets out of `environment.ts`.",
    ],
    glossary: [
      {
        term: "HttpTestingController",
        definition: {
          ar: "أداة من `@angular/common/http/testing` لاعتراض طلبات `HttpClient` في الاختبارات وإرسال استجابات وهمية.",
          en: "A testing helper from `@angular/common/http/testing` to intercept `HttpClient` requests and flush mock responses.",
        },
      },
      {
        term: "LiveAnnouncer",
        definition: {
          ar: "خدمة من `@angular/cdk/a11y` تُعلن الرسائل النصية لقارئات الشاشة عبر منطقة `aria-live`.",
          en: "An `@angular/cdk/a11y` service that announces dynamic status messages to screen readers using an `aria-live` region.",
        },
      },
      {
        term: "CSP (Content Security Policy)",
        definition: {
          ar: "ترويسة أمان من الخادم تحدّد المصادر المسموح لها بتحميل وتنفيذ السكربتات والموارد للحد من XSS.",
          en: "An HTTP response header that restricts which origins may load or execute scripts and resources to mitigate XSS.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { A11yModule, LiveAnnouncer } from "@angular/cdk/a11y";
import { Component, inject, signal } from "@angular/core";

@Component({
  selector: "app-accessible-save",
  imports: [A11yModule],
  template: \`
    <section aria-labelledby="sec-title">
      <h2 id="sec-title">Draft Settings</h2>
      <button type="button" (click)="save()" [disabled]="saving()">
        {{ saving() ? "Saving..." : "Save draft" }}
      </button>
    </section>
  \`,
})
export class AccessibleSaveComponent {
  private readonly announcer = inject(LiveAnnouncer);
  protected readonly saving = signal(false);

  protected async save(): Promise<void> {
    this.saving.set(true);
    await this.announcer.announce("Draft saved successfully", "polite");
    this.saving.set(false);
  }
}`,
    quiz: [
      {
        questionAr:
          "أين يُضاف المكوّن المستقل (Standalone) عند إعداده داخل `TestBed.configureTestingModule`؟",
        questionEn:
          "Where should a standalone component be placed in `TestBed.configureTestingModule`?",
        optionsAr: ["declarations", "bootstrap", "imports", "schemas"],
        optionsEn: ["declarations", "bootstrap", "imports", "schemas"],
        answer: 2,
        explanationAr:
          "المكوّنات المستقلة تُوضع دائمًا في مصفوفة `imports` داخل `TestBed` وليس `declarations`.",
        explanationEn:
          "Standalone components are always registered inside `TestBed`'s `imports` array rather than `declarations`.",
      },
      {
        questionAr:
          "ما الدالة التي يجب استدعاؤها في `afterEach` عند استخدام `HttpTestingController`؟",
        questionEn:
          "Which method should be called in `afterEach` when testing with `HttpTestingController`?",
        optionsAr: [
          "httpMock.flush()",
          "httpMock.verify()",
          "httpMock.reset()",
          "httpMock.close()",
        ],
        optionsEn: [
          "httpMock.flush()",
          "httpMock.verify()",
          "httpMock.reset()",
          "httpMock.close()",
        ],
        answer: 1,
        explanationAr:
          "`httpMock.verify()` تتحقق من عدم وجود طلبات HTTP غير متوقعة أو لم يتم التعامل معها في نهاية الاختبار.",
        explanationEn:
          "`httpMock.verify()` ensures no unexpected or outstanding HTTP requests remain when a test finishes.",
      },
      {
        questionAr:
          "أي أداة من `@angular/cdk/a11y` تُستخدم لإبلاغ مستخدمي قارئات الشاشة باكتمال عملية حفظ؟",
        questionEn:
          "Which `@angular/cdk/a11y` utility announces a completed save operation to screen-reader users?",
        optionsAr: ["FocusTrap", "Overlay", "Portal", "LiveAnnouncer"],
        optionsEn: ["FocusTrap", "Overlay", "Portal", "LiveAnnouncer"],
        answer: 3,
        explanationAr:
          "`LiveAnnouncer` يرسل الرسالة عبر منطقة `aria-live` دون إجبار المتصفح على نقل التركيز.",
        explanationEn:
          "`LiveAnnouncer` updates an `aria-live` region so screen readers announce the status without stealing focus.",
      },
      {
        questionAr:
          "لماذا يُمنَع تخزين مفاتيح API السرية داخل `environment.ts` في Angular؟",
        questionEn:
          "Why must secret API keys never be stored in Angular's `environment.ts`?",
        optionsAr: [
          "لأنها تُحزم داخل JavaScript المرسل إلى المتصفح وتكون مرئية للجميع",
          "لأن `environment.ts` لا يقبل القيم النصية",
          "لأن Angular يحذف ملف `environment.ts` تلقائيًا في التطوير",
          "لأن ذلك يبطئ عملية `TestBed` فقط",
        ],
        optionsEn: [
          "Because it is bundled into client-side JavaScript and visible to anyone",
          "Because `environment.ts` does not accept string values",
          "Because Angular deletes `environment.ts` during development",
          "Because it only slows down `TestBed`",
        ],
        answer: 0,
        explanationAr:
          "كل قيمة في `environment.ts` تُضمَّن في حزمة المتصفح النهائية ويمكن قراءتها من DevTools بسهولة.",
        explanationEn:
          "Every value in `environment.ts` ships inside the public browser bundle and can be inspected in DevTools.",
      },
    ],
  },
  {
    slug: "angular-state-architecture",
    titleAr:
      "هندسة إدارة الحالة في Angular 19: من Signals المحلية والخدمات بـ `asReadonly()` إلى NgRx SignalStore وحالة URL",
    titleEn:
      "Angular 19 State Architecture: Local Signals, `asReadonly()` Signal Services, NgRx SignalStore, and URL Query Param State",
    summaryAr:
      "اختيار أداة إدارة الحالة المناسبة لحجم الميزة في Angular 19: بدءًا من Signals المحلية داخل المكوّن، مرورًا بخدمات Signals مع `asReadonly()` لحماية الحالة من التعديل العشوائي، ولمحة عملية عن `@ngrx/signals` (`signalStore`)، وتخزين حالة البحث والفلاتر القابلة للمشاركة داخل معلمات URL (`queryParams`)، وتجنّب `BehaviorSubject` الزائد للحالة المتزامنة.",
    summaryEn:
      "Scaling state cleanly in Angular 19: starting with local component Signals, graduating to Signal-based services exposing `asReadonly()`, an overview of NgRx SignalStore (`@ngrx/signals`), storing shareable filter/search state in URL query params, and avoiding redundant RxJS subjects for synchronous UI state.",
    duration: "70 دقيقة",
    source: "https://angular.dev/guide/signals",
    prerequisitesAr: [
      "إتقان `signal()` و`computed()` وأساسيات التوجيه (`Router` / `ActivatedRoute`).",
      "معرفة أولية بـ RxJS (`Observable` و`BehaviorSubject`) و`toSignal()`.",
    ],
    prerequisitesEn: [
      "Solid grasp of `signal()`, `computed()`, and basic routing (`Router` / `ActivatedRoute`).",
      "Initial familiarity with RxJS (`Observable`, `BehaviorSubject`) and `toSignal()`.",
    ],
    objectivesAr: [
      "تطبيق سلّم اختيار الحالة: محلي (`signal`) ← خدمة مشتركة (`asReadonly`) ← مخزن متكامل (`NgRx SignalStore`).",
      "تصميم خدمة حالة مبنية على Signals تخفي `_state` الخاص وتكشف قراءة فقط عبر `asReadonly()` ودوال تعديل واضحة.",
      "شرح بنية `signalStore` من `@ngrx/signals` (`withState` و`withComputed` و`withMethods`) ومتى يصبح مفيدًا.",
      "تمثيل الفلاتر والبحث والترقيم كحالة قابلة للمشاركة داخل URL query params وتجنّب `BehaviorSubject` غير الضروري.",
    ],
    objectivesEn: [
      "Apply a pragmatic state ladder: local `signal` → shared `asReadonly()` service → `NgRx SignalStore`.",
      "Build a Signal-based store service that encapsulates private writable signals and exposes `asReadonly()` views plus action methods.",
      "Explain the structure of `@ngrx/signals` `signalStore` (`withState`, `withComputed`, `withMethods`) and when to adopt it.",
      "Keep shareable filters, search, and pagination in URL query params while avoiding redundant `BehaviorSubject`s.",
    ],
    explanationAr: [
      "إدارة الحالة سلم تصاعدي: إشارات محلية داخل المكون، ثم خدمة إشارات بـ`asReadonly()` تحمي الحالة من التعديل العشوائي، ثم NgRx SignalStore عندما تكبر الميزة وتتعدد مصادر التغيير، وحالة URL لما يجب أن يُشارك ويُحفظ في الرابط كالبحث والفلاتر.",
      "لا تبدأ بأثقل أداة: كل طبقة تضيف تعقيدًا يجب أن يدفع ثمنه حجم حقيقي. السؤال الحاكم: من يملك هذه الحالة، ومن يغيّرها، ومن يحتاج قراءتها؟",
    ],
    explanationEn: [
      "State management is an ascending ladder: local signals inside the component, then a signals service with `asReadonly()` protecting state from random mutation, then NgRx SignalStore when the feature grows and change sources multiply, and URL state for what must be shareable in the link, like search and filters.",
      "Never start with the heaviest tool: each layer adds complexity that real size must pay for. The governing question: who owns this state, who changes it, and who needs to read it?",
    ],
    sections: [
      {
        title: {
          ar: "سلّم إدارة الحالة: لا تبدأ بالتعقيد",
          en: "The state ladder: start simple, scale intentionally",
        },
        paragraphs: {
          ar: [
            "أكبر خطأ معماري في تطبيقات الواجهة هو إضافة مكتبة حالة ضخمة منذ اليوم الأول لكل صفحة بسيطة. القاعدة الذهبية في Angular 19 هي **إبقاء الحالة أقرب ما يمكن إلى مكان استخدامها**، وترقيتها تدريجيًا فقط عندما يفرض عليك الواقع مشاركتها أو تعقيد منطقها.",
            "ابدأ دائمًا بـ **Signal محلي** داخل المكوّن (مثل فتح قائمة أو تبويب نشط). إذا احتاج مكوّنان أو أكثر إلى الحالة نفسها، ارفعها إلى **خدمة Signal** بسيطة تستخدم `asReadonly()`. وإذا نمت الميزة إلى عشرات الحالات المترابطة وتحتاج إلى توسعة منظمة ومعالجة آثار جانبية، انتقل إلى **`NgRx SignalStore`**. أما الفلاتر والبحث وترقيم الصفحات فمكانها الصحيح هو **معلمات URL (`queryParams`)** كي يعمل التحديث ومشاركة الرابط تلقائيًا.",
          ],
          en: [
            "A common architectural mistake is adopting a heavy global store for trivial UI state on day one. In Angular 19, keep state as **local as possible** and promote it only when real sharing or workflow complexity demands it.",
            "Start with a **local Signal** inside the component (dropdown open, active tab). When multiple components share state, lift it into a **Signal-based service** exposing `asReadonly()`. When a feature grows complex with composed derived state and reusable store features, reach for **`NgRx SignalStore`**. Finally, store shareable filters, search terms, and pagination in **URL query params** so reload and copy-paste links work out of the box.",
          ],
        },
        table: {
          title: {
            ar: "اختيار أداة إدارة الحالة المناسبة في Angular 19",
            en: "Choosing the right state tool in Angular 19",
          },
          headers: {
            ar: ["الأداة", "النطاق", "متى تستخدمها؟"],
            en: ["Tool", "Scope", "When to use"],
          },
          rows: [
            {
              cellsAr: [
                "Local `signal()` / `computed()`",
                "مكوّن واحد",
                "حالة الواجهة البسيطة (تبويب، نافذة، حقل)",
              ],
              cellsEn: [
                "Local `signal()` / `computed()`",
                "Single component",
                "Simple UI state (tabs, toggles, local drafts)",
              ],
            },
            {
              cellsAr: [
                "Signal Service + `asReadonly()`",
                "ميزة أو تطبيق متوسط",
                "مشاركة حالة متزامنة بين عدّة مكوّنات بوضوح",
              ],
              cellsEn: [
                "Signal Service + `asReadonly()`",
                "Feature or mid-size app",
                "Cleanly sharing synchronous state across components",
              ],
            },
            {
              cellsAr: [
                "NgRx SignalStore (`@ngrx/signals`)",
                "ميزة معقدة / مؤسسية",
                "حالات مترابطة، تركيب ميزات، وتحديثات مهيكلة (`patchState`)",
              ],
              cellsEn: [
                "NgRx SignalStore (`@ngrx/signals`)",
                "Complex / enterprise feature",
                "Interconnected domain state, composable plugins, `patchState`",
              ],
            },
            {
              cellsAr: [
                "URL Query Params",
                "المتصفح والمشاركة",
                "البحث، الفلاتر، الفرز، ورقم الصفحة",
              ],
              cellsEn: [
                "URL query params",
                "Router / shareable link",
                "Search queries, filters, sorting, pagination",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خدمات الحالة المبنية على Signals مع `asReadonly()`",
          en: "Signal-based services with `asReadonly()`",
        },
        paragraphs: {
          ar: [
            "عندما ترفع الحالة إلى خدمة `@Injectable({ providedIn: 'root' })` (أو في نطاق route معيّن عبر `providers`), احرص على ألا تكشف الـ `WritableSignal` مباشرةً للمكوّنات؛ لأن ذلك يسمح لأي مكوّن باستدعاء `.set()` من أي مكان ويجعل تتبّع التغييرات مستحيلًا.",
            "النمط المعتمد في Angular 19 هو إبقاء الـ Signal القابل للتعديل **`private readonly`**، وتصدير نسخة قراءة فقط عبر **`.asReadonly()`**، مع توفير دوال واضحة (Actions) هي المصدر الوحيد لتغيير الحالة، و`computed()` لأي قيم مشتقة مثل `totalCount` أو `selectedItem`.",
          ],
          en: [
            "When lifting state into an `@Injectable({ providedIn: 'root' })` (or route-scoped) service, never expose raw `WritableSignal` instances publicly. Direct `.set()` calls scattered across components destroy traceability.",
            "The idiomatic Angular 19 pattern keeps writable signals **`private readonly`**, exposes read-only views via **`.asReadonly()`**, derives values with **`computed()`**, and routes every mutation through explicit action methods on the service.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Injectable, computed, signal } from "@angular/core";

export interface CartItem {
  id: string;
  title: string;
  price: number;
}

@Injectable({ providedIn: "root" })
export class CartStoreService {
  // حالة خاصة قابلة للكتابة: التعديلات داخل هذه الخدمة فقط
  private readonly _items = signal<readonly CartItem[]>([]);

  // عقد عام للقراءة فقط + حالة مشتقة
  readonly items = this._items.asReadonly();
  readonly count = computed(() => this._items().length);
  readonly total = computed(() =>
    this._items().reduce((sum, item) => sum + item.price, 0),
  );

  addItem(item: CartItem): void {
    this._items.update((list) => [...list, item]);
  }

  removeById(id: string): void {
    this._items.update((list) => list.filter((item) => item.id !== id));
  }
}`,
          expectedOutput: "ابتداءً count() → 0 وtotal() → 0\naddItem({price:20,...}) ← count() → 1 وtotal() → 20\nremoveById ← ينقص العدد والمجموع فورًا",
          explanation: {
            ar: "`asReadonly()` يمنح المكوّنات حق القراءة التفاعلية فقط ويمنع `.set()` أو `.update()` خارج `CartStoreService`.",
            en: "`asReadonly()` gives components reactive read access while guaranteeing mutations only flow through `CartStoreService` methods.",
          },
        },
      },
      {
        title: {
          ar: "لمحة عن NgRx SignalStore (`@ngrx/signals`)",
          en: "Overview of NgRx SignalStore (`@ngrx/signals`)",
        },
        paragraphs: {
          ar: [
            "يوفّر **`NgRx SignalStore`** (`@ngrx/signals`) مخزنًا خفيف الوزن مبنيًا أصالةً على Signals دون الحاجة إلى كتابة `actions` و`reducers` و`effects` منفصلة لكل ميزة صغيرة. يُبنى المخزن بشكل تصريحي وقابل للتركيب من دوال مثل: **`withState()`** (تعريف الحالة الابتدائية)، و**`withComputed()`** (المؤشرات المشتقة)، و**`withMethods()`** (دوال التعديل عبر `patchState()`).",
            "الميزة الكبرى لـ SignalStore هي قابليته للتمديد (Composability) عبر ميزات مخصّصة (`signalStoreFeature`) — مثل إضافة حالة `loading`/`error` متكررة إلى عدّة مخازن دون تكرار الشيفرة.",
          ],
          en: [
            "**`NgRx SignalStore`** (`@ngrx/signals`) offers a lightweight, signal-native store without the ceremony of separate actions, reducers, and selectors for every feature. You compose stores declaratively from building blocks: **`withState()`**, **`withComputed()`**, and **`withMethods()`** updating state via **`patchState()`**.",
            "Its standout strength is composability via custom `signalStoreFeature` helpers—letting teams reuse cross-cutting loading, pagination, or entity patterns across many feature stores.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { computed } from "@angular/core";
import {
  patchState,
  signalStore,
  withComputed,
  withMethods,
  withState,
} from "@ngrx/signals";

interface CoursesState {
  query: string;
  items: readonly string[];
  loading: boolean;
}

export const CoursesStore = signalStore(
  { providedIn: "root" },
  withState<CoursesState>({ query: "", items: [], loading: false }),
  withComputed(({ query, items }) => ({
    filteredItems: computed(() => {
      const q = query().trim().toLowerCase();
      return q ? items().filter((i) => i.toLowerCase().includes(q)) : items();
    }),
  })),
  withMethods((store) => ({
    setQuery(query: string): void {
      patchState(store, { query });
    },
    setItems(items: readonly string[]): void {
      patchState(store, { items, loading: false });
    },
  })),
);`,
          expectedOutput: "setItems(['Angular','React']) ثم setQuery('ang')\n← filteredItems() → ['Angular']",
          explanation: {
            ar: "`patchState` يحدّث الحقول المطلوبة بشكل غير قابل للتغيير (Immutable)، وتبقى `filteredItems` متزامنة تلقائيًا عبر `withComputed`.",
            en: "`patchState` applies immutable partial updates, while `withComputed` keeps `filteredItems` automatically in sync.",
          },
        },
      },
      {
        title: {
          ar: "معلمات URL كحالة قابلة للمشاركة، وتجنّب `BehaviorSubject` الزائد",
          en: "URL query params as shareable state and avoiding redundant RxJS subjects",
        },
        paragraphs: {
          ar: [
            "إذا وضع المستخدم فلترًا أو كلمة بحث ثم نسخ الرابط وأرسله لزميله أو حدّث الصفحة، فإن الحالة المخزّنة في الذاكرة فقط ستضيع. بجعل **URL query params** (مثل `/courses?q=signals&page=2`) مصدر الحقيقة، تحصل على روابط قابلة للمشاركة وتاريخ متصفح (`Back` / `Forward`) يعملان مجانًا عبر `ActivatedRoute.queryParamMap` و`toSignal()`.",
            "ومع توفر Signals في Angular 19، لا تنشئ **`BehaviorSubject`** لتخزين قيمة متزامنة بسيطة (مثل `selectedTab$` أو `isOpen$`). احتفظ بـ **RxJS** للتيارات غير المتزامنة الحقيقية التي يحتاج فيها إلى مشغّلات مثل `debounceTime` و`switchMap` و`retry` وWebSockets، ثم حوّل ناتجها إلى Signal عند حدود المكوّن باستخدام `toSignal()`.",
          ],
          en: [
            "When a user filters a list and copies the URL—or hits Refresh—in-memory state vanishes. Treating **URL query params** (like `/courses?q=signals&page=2`) as the source of truth unlocks shareable links and native browser Back/Forward history using `ActivatedRoute.queryParamMap` with `toSignal()`.",
            "In Angular 19, avoid creating redundant **`BehaviorSubject`** instances just to hold synchronous UI values like `selectedTab$` or `isOpen$`. Keep **RxJS** for genuinely asynchronous streams where operators like `debounceTime`, `switchMap`, `retry`, or WebSockets excel, and bridge to templates via `toSignal()`.",
          ],
        },
        code: {
          language: "ts",
          snippet: `import { Component, inject } from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import { ActivatedRoute, Router } from "@angular/router";
import { map } from "rxjs";

@Component({
  selector: "app-course-filters",
  template: \`
    <p>Active filter: {{ searchQuery() || "All" }}</p>
    <button type="button" (click)="applySearch('signals')">Filter Signals</button>
  \`,
})
export class CourseFiltersComponent {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);

  protected readonly searchQuery = toSignal(
    this.route.queryParamMap.pipe(map((params) => params.get("q") ?? "")),
    { initialValue: "" },
  );

  protected applySearch(q: string): void {
    void this.router.navigate([], {
      relativeTo: this.route,
      queryParams: { q },
      queryParamsHandling: "merge",
    });
  }
}`,
          expectedOutput: "ابتداءً ← Active filter: All\nنقر Filter Signals ← يصبح الرابط ?q=signals وActive filter: signals",
          explanation: {
            ar: "`queryParamsHandling: 'merge'` يحافظ على بقية معلمات الرابط (مثل `page` أو `sort`) عند تحديث `q` فقط.",
            en: "`queryParamsHandling: 'merge'` preserves existing query params (like `page` or `sort`) when updating only `q`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "كشف `WritableSignal` عام من الخدمة مباشرة",
          en: "Exposing a public `WritableSignal` from a service",
        },
        body: {
          ar: "إذا عرّفت `readonly items = signal([])` بشكل عام، يمكن لأي مكوّن استدعاء `items.set([])` وتجاوز منطق التحقق. استخدم `private readonly _items` وصدّر `this._items.asReadonly()`.",
          en: "Making `signal([])` public lets any component call `.set()` and bypass service invariants. Keep `_items` private and expose `this._items.asReadonly()`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاحتفاظ بـ `BehaviorSubject` لكل حالة محلية بسيطة",
          en: "Keeping `BehaviorSubject` for simple synchronous UI flags",
        },
        body: {
          ar: "استخدام `BehaviorSubject` و`async` pipe لحالة متزامنة مثل `isModalOpen` يضيف تعقيدًا ومخاطر اشتراك غير ضرورية. استبدله بـ `signal()` واستفد من RxJS فقط للتيارات غير المتزامنة.",
          en: "Using `BehaviorSubject` + `async` pipe for synchronous state like `isModalOpen` adds unnecessary boilerplate and subscription overhead. Prefer `signal()` and reserve RxJS for async streams.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل خدمة `BehaviorSubject` إلى Signal Service",
          en: "Exercise 1: Refactor a `BehaviorSubject` service to Signals",
        },
        prompt: {
          ar: "لديك خدمة تحوي `theme$ = new BehaviorSubject<'light' | 'dark'>('light')` ودالة `toggle()`. أعد كتابتها باستخدام `signal()` و`asReadonly()`.",
          en: "Given a service with `theme$ = new BehaviorSubject<'light' | 'dark'>('light')` and `toggle()`, refactor it to use a private `signal()` exposed via `asReadonly()`.",
        },
        hint: {
          ar: "استخدم `this._theme.update((t) => (t === 'light' ? 'dark' : 'light'))` داخل `toggle()`.",
          en: "Use `this._theme.update((t) => (t === 'light' ? 'dark' : 'light'))` inside `toggle()`.",
        },
        solution: {
          language: "ts",
          code: `import { Injectable, signal } from "@angular/core";

@Injectable({ providedIn: "root" })
export class ThemeStoreService {
  private readonly _theme = signal<"light" | "dark">("light");
  readonly theme = this._theme.asReadonly();

  toggle(): void {
    this._theme.update((current) => (current === "light" ? "dark" : "light"));
  }
}`,
          explanation: {
            ar: "الشيفرة أقصر، متزامنة، ولا تسمح لأي مكوّن بتغيير `_theme` مباشرة خارج `toggle()`.",
            en: "The signal version is shorter, synchronous, and encapsulates mutations inside `toggle()`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أبقِ الحالة قريبة من مكان استخدامها ولا ترقِّها إلى مخزن عام إلا عند الحاجة الفعلية.",
      "في خدمات Signals، اجعل الـ `WritableSignal` خاصًا (`private`) وصدّر نسخة `asReadonly()` مع دوال تعديل صريحة.",
      "يقدّم `NgRx SignalStore` بنية خفيفة وقابلة للتركيب (`withState` و`withComputed` و`withMethods`) للميزات المعقدة.",
      "اجعل الفلاتر والبحث داخل URL query params لتكون قابلة للمشاركة، وخصّص RxJS للتيارات غير المتزامنة الحقيقية.",
    ],
    takeawaysEn: [
      "Keep state local first and only lift it when sharing or workflow complexity warrants it.",
      "In Signal services, keep writable signals `private` and expose `asReadonly()` views plus explicit action methods.",
      "`NgRx SignalStore` provides a lightweight, composable architecture (`withState`, `withComputed`, `withMethods`) for complex features.",
      "Store shareable filters and search terms in URL query params, and reserve RxJS for true async stream orchestration.",
    ],
    glossary: [
      {
        term: "asReadonly()",
        definition: {
          ar: "دالة على `WritableSignal` تُعيد نسخة للقراءة فقط تمنع استدعاء `.set()` أو `.update()` من الخارج.",
          en: "A `WritableSignal` method returning a read-only `Signal` so external consumers cannot call `.set()` or `.update()`.",
        },
      },
      {
        term: "NgRx SignalStore",
        definition: {
          ar: "مكتبة إدارة حالة خفيفة مبنية على Signals من `@ngrx/signals` تعتمد على تركيب `withState` و`withComputed` و`withMethods`.",
          en: "A lightweight, signal-native store from `@ngrx/signals` composed via `withState`, `withComputed`, and `withMethods`.",
        },
      },
      {
        term: "toSignal()",
        definition: {
          ar: "دالة من `@angular/core/rxjs-interop` تحوّل `Observable` إلى `Signal` مع إدارة إلغاء الاشتراك تلقائيًا.",
          en: "A utility from `@angular/core/rxjs-interop` that converts an `Observable` into a `Signal` and handles unsubscription automatically.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `import { Component, computed, signal } from "@angular/core";

@Component({
  selector: "app-state-ladder-demo",
  template: \`
    <section>
      <p>Items: {{ count() }} | Filter: {{ filter() }}</p>
      <button type="button" (click)="addItem()">Add</button>
      <button type="button" (click)="filter.set('active')">Active</button>
      <button type="button" (click)="filter.set('all')">All</button>
    </section>
  \`,
})
export class StateLadderDemoComponent {
  private readonly _items = signal<readonly string[]>(["Signals", "Routing"]);
  readonly items = this._items.asReadonly();

  protected readonly filter = signal<"all" | "active">("all");
  protected readonly count = computed(() => this.items().length);

  protected addItem(): void {
    this._items.update((prev) => [...prev, \`Topic \${prev.length + 1}\`]);
  }
}`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الأساسية من استخدام `.asReadonly()` عند مشاركة Signal من داخل خدمة؟",
        questionEn:
          "What is the primary benefit of calling `.asReadonly()` when exposing a Signal from a service?",
        optionsAr: [
          "تحويل Signal إلى Observable تلقائيًا",
          "تخزين قيمة Signal داخل `localStorage`",
          "منع المكوّنات الخارجية من تعديل الحالة مباشرة وحصر التعديل داخل دوال الخدمة",
          "تعطيل كشف التغيّرات عند تغيّر القيمة",
        ],
        optionsEn: [
          "Automatically converting the Signal into an Observable",
          "Persisting the Signal value into `localStorage`",
          "Preventing external components from mutating state directly outside service methods",
          "Disabling change detection when the value updates",
        ],
        answer: 2,
        explanationAr:
          "`.asReadonly()` يضمن أن القراءة تبقى تفاعلية بينما تُنفَّذ كل التعديلات عبر دوال الخدمة فقط (Single Source of Mutation).",
        explanationEn:
          "`.asReadonly()` preserves reactive reads while forcing every state mutation to go through the service's explicit methods.",
      },
      {
        questionAr:
          "أين يُفضَّل تخزين كلمات البحث وفلاتر القائمة وترقيم الصفحات لتعمل مشاركة الرابط والتحديث بسلاسة؟",
        questionEn:
          "Where should search queries, list filters, and pagination live so reload and link sharing work seamlessly?",
        optionsAr: [
          "معلمات URL (`queryParams`)",
          "متغيّر عام `window.search`",
          "حقل `private` داخل مكوّن الزر",
          "ملف `environment.ts`",
        ],
        optionsEn: [
          "URL query params (`queryParams`)",
          "A global `window.search` variable",
          "A `private` field inside a button component",
          "`environment.ts`",
        ],
        answer: 0,
        explanationAr:
          "تخزين الفلاتر في معلمات URL يجعل الرابط قابلًا للمشاركة ويحفظ الحالة عند تحديث الصفحة أو الضغط على زر الرجوع.",
        explanationEn:
          "Putting filters in URL query params makes links shareable and preserves state across reloads and browser history.",
      },
      {
        questionAr:
          "أي دالة تُستخدَم داخل `withMethods` في `NgRx SignalStore` لتطبيق تحديث جزئي غير قابل للتغيير على الحالة؟",
        questionEn:
          "Which helper updates state immutably inside `withMethods` in `NgRx SignalStore`?",
        optionsAr: ["setState()", "mutate()", "emit()", "patchState()"],
        optionsEn: ["setState()", "mutate()", "emit()", "patchState()"],
        answer: 3,
        explanationAr:
          "`patchState(store, { ... })` هو الأسلوب القياسي في `@ngrx/signals` لتحديث حقول الحالة بشكل آمن وغير قابل للتغيير.",
        explanationEn:
          "`patchState(store, { ... })` is the standard `@ngrx/signals` API for immutable partial state updates.",
      },
      {
        questionAr:
          "متى يظل استخدام RxJS هو الخيار الأنسب مقارنة بـ `signal()` وحده في Angular 19؟",
        questionEn:
          "When is RxJS still the better fit compared to `signal()` alone in Angular 19?",
        optionsAr: [
          "عند تخزين قيمة منطقية بسيطة مثل `isMenuOpen`",
          "عند تنسيق تيارات غير متزامنة تحتاج مشغّلات مثل `debounceTime` و`switchMap`",
          "عند عرض نص ثابت في قالب HTML",
          "عند حساب مجموع مصفوفة متزامنة داخل مكوّن",
        ],
        optionsEn: [
          "Storing a simple boolean flag like `isMenuOpen`",
          "Orchestrating async streams needing operators like `debounceTime` and `switchMap`",
          "Rendering static text in an HTML template",
          "Summing a synchronous array inside a component",
        ],
        answer: 1,
        explanationAr:
          "RxJS يتفوّق في معالجة الزمن والتيارات غير المتزامنة (الإلغاء، التأخير، إعادة المحاولة)، ويمكن تحويل نتيجته إلى Signal عبر `toSignal()`.",
        explanationEn:
          "RxJS excels at time-based async stream coordination (cancellation, debouncing, retries), and bridges cleanly to Signals via `toSignal()`.",
      },
    ],
  },
];
