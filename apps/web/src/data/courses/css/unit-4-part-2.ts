import type { CourseLesson } from "@/data/course-types";

export const cssUnit4Part2: CourseLesson[] = [
  {
    slug: "css-performance",
    titleAr:
      "هندسة أداء CSS: المسار الحرج، `content-visibility`، و`Core Web Vitals`",
    titleEn:
      "CSS Performance engineering: Critical Path, `content-visibility`, and Core Web Vitals",
    summaryAr:
      "كيف تؤثّر CSS مباشرة في مؤشرات الأداء العالمية (`FCP`, `LCP`, `CLS`, `INP`): تقليل CSS الحاجب للتصيير، تكلفة المراحل الثلاث (`Layout` vs `Paint` vs `Composite`)، تسريع الصفحات الضخمة عبر **`content-visibility: auto` و`contain-intrinsic-size`**، فخ استنزاف ذاكرة GPU مع `will-change`، وحقيقة أداء المحددات الحديثة.",
    summaryEn:
      "Understand how CSS drives `FCP`, `LCP`, `CLS`, and `INP`: trimming render-blocking CSS, `Layout` vs. `Paint` vs. `Composite` cost tiers, skipping off-screen rendering with **`content-visibility: auto` + `contain-intrinsic-size`**, `will-change` VRAM traps, and modern selector matching reality.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Performance/CSS",
    prerequisitesAr: [
      "فهم المسار الحرج للتصيير (`DOM` + `CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`).",
    ],
    prerequisitesEn: [
      "Understanding of the Critical Rendering Path (`DOM` + `CSSOM` → `Render Tree` → `Layout` → `Paint` → `Composite`).",
    ],
    objectivesAr: [
      "تحديد سبب كون CSS موردًا حاجبًا للتصيير (`Render-Blocking`) وتقليل أثره على `FCP` و`LCP`.",
      "تسريع الصفحات الطويلة جدًا بـ`content-visibility: auto` مع `contain-intrinsic-size` دون تسبّب في قفز شريط التمرير.",
      "تصنيف الخصائص حسب تكلفتها (`Layout` ← `Paint` ← `Composite`) وتجنّب فخ استنزاف ذاكرة GPU عبر سوء استخدام `will-change`.",
      "إزالة أسباب **CLS** الناتجة عن CSS (الوسائط بلا `aspect-ratio`، الخطوط بلا `size-adjust`، والحدود المتغيرة عند `:hover`).",
    ],
    objectivesEn: [
      "Explain why stylesheets are render-blocking and minimize their impact on `FCP` and `LCP`.",
      "Accelerate long documents with `content-visibility: auto` + `contain-intrinsic-size` while keeping scrollbar stability.",
      "Classify CSS properties by pipeline cost (`Layout` vs. `Paint` vs. `Composite`) and avoid `will-change` GPU VRAM exhaustion.",
      "Eliminate CSS-driven `CLS` causes (unsized media, unadjusted font swaps, hover border reflows).",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "تكلفة مراحل التصيير الثلاث، و`content-visibility: auto` لتسريع الصفحات الطويلة",
          en: "Rendering pipeline cost tiers and `content-visibility: auto` for massive pages",
        },
        paragraphs: {
          ar: [
            "لا تتساوى خصائص CSS في تكلفتها الحسابية على المعالج الرئيسي (`Main Thread`): تعديل خصائص هندسية مثل `width` و`height` و`top` و`font-size` يطلق **المسار الأثقل (`Layout → Paint → Composite`)**؛ بينما تعديل الألوان والظلال (`color`, `background-color`, `box-shadow`) يتجاوز `Layout` وينفّذ **`Paint → Composite`**؛ أما تعديل `transform` و`opacity` فيذهب مباشرة إلى **`Composite`** على وحدة الرسوميات (`GPU`) دون إشغال المعالج الرئيسي!",
            "وفي الصفحات الطويلة الغنية بالبطاقات أو الدروس (مثل صفحة تضم 100 قسم ومئات الأمثلة)، تمنحك CSS الحديثة سلاحًا مذهلًا: **`content-visibility: auto;`**. تخبر هذه الخاصية المتصفح أن **يتخطّى تمامًا مراحل `Layout` و`Paint` لأي قسم يقع خارج الشاشة المرئية** حتى يقترب المستخدم منه بالتمرير، مع بقائه قابلًا للبحث (`Ctrl+F`) والفهرسة وقراءة الشاشة! ولكي لا يقفز شريط التمرير عند تحميل الأقسام، أقرنها دائمًا بـ**`contain-intrinsic-size: auto 24rem;`** لتعطي المتصفح ارتفاعًا تقديريًا مؤقتًا يتذكّر المتصفح بعده الارتفاع الحقيقي (`auto`).",
          ],
          en: [
            "CSS mutations fall into three performance tiers: geometry changes (`width`, `height`, `top`, `font-size`) force the heaviest **`Layout → Paint → Composite`** pipeline; visual paint changes (`color`, `background-color`, `box-shadow`) skip Layout (**`Paint → Composite`**); and **`transform`/`opacity`** run directly on the GPU **`Composite`** thread with near-zero main-thread cost.",
            "For long content-heavy pages (e.g., 100 lesson cards or catalog sections), **`content-visibility: auto;`** lets the browser **skip `Layout` and `Paint` for off-screen subtrees** until they approach the viewport—while keeping text searchable (`Ctrl+F`) and accessible! Always pair it with **`contain-intrinsic-size: auto 24rem;`** so scrollbars stay stable using an estimated height that updates to the real measured size once rendered.",
          ],
        },
        table: {
          title: {
            ar: "تأثير قرارات CSS على مؤشرات الأداء (`Core Web Vitals`)",
            en: "How CSS decisions impact `Core Web Vitals`",
          },
          headers: {
            ar: ["المؤشر", "سبب التراجع المرتبط بـCSS", "الحل الهندسي"],
            en: ["Metric", "CSS-related bottleneck", "Engineering fix"],
          },
          rows: [
            {
              cellsAr: [
                "`FCP` / `LCP`",
                "ملف CSS ضخم حاجب للتصيير أو سلاسل `@import` متداخلة.",
                "تقسيم CSS حسب المسارات، إزالة غير المستخدم (Tailwind purge)، واستبدال `@import` المتسلسل.",
              ],
              cellsEn: [
                "`FCP` / `LCP`",
                "Bloated render-blocking CSS or chained `@import` waterfalls.",
                "Route-level splitting, tree-shaking unused CSS, and avoiding chained `@import`.",
              ],
            },
            {
              cellsAr: [
                "`CLS`",
                "صور بلا `aspect-ratio`، خطوط بلا `size-adjust`، أو `border` يتغير سُمكه عند التفاعل.",
                "ضبط `aspect-ratio`، استخدام `next/font` / `size-adjust`، وتجنب تغيير أبعاد الصندوق.",
              ],
              cellsEn: [
                "`CLS`",
                "Images lacking `aspect-ratio`, unadjusted font swaps, hover border reflows.",
                "Reserve `aspect-ratio`, use metric-matched font fallbacks, keep box geometry stable.",
              ],
            },
            {
              cellsAr: [
                "`INP` / `FPS`",
                "تحريك `width`/`top`، ضخامة DOM مع محددات ثقيلة، أو تسرّب `will-change`.",
                "تحريك `transform`/`opacity` فقط، استخدام `content-visibility: auto`، وتقنين `will-change`.",
              ],
              cellsEn: [
                "`INP` / `FPS`",
                "Animating `width`/`top`, massive DOM recalculations, or `will-change` misuse.",
                "Animate `transform`/`opacity`, defer off-screen sections with `content-visibility: auto`, limit `will-change`.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فخ `will-change`، وحقيقة سلاسل `@import`، وأداء المحددات",
          en: "The `will-change` VRAM trap, `@import` waterfalls, and selector performance",
        },
        paragraphs: {
          ar: [
            "يعتقد البعض خطأً أن وضع `* { will-change: transform; }` أو إضافته على 100 بطاقة سيجعل الموقع «أسرع بالـGPU». العكس تمامًا هو ما يحدث! خاصية `will-change` ترفع كل عنصر إلى **طبقة نسيج منفصلة في ذاكرة بطاقة الرسوميات (`GPU VRAM`)**؛ تطبيقها عشوائيًا يستهلك مئات الميجابايتات من الذاكرة ويسبب بطئًا شديدًا أو انهيار تبويبة المتصفح على الهواتف المتوسطة! استخدم `will-change` **كملاذ أخير فقط** على عنصر واحد ثبت في DevTools Performance أنه يعاني بطء تصيير، وأزلها فور انتهاء الحركة.",
            'كذلك تجنّب **سلاسل `@import`** داخل ملفات CSS في الإنتاج لأنها تجبر المتصفح على تحميل الملف الأول وفكّه قبل اكتشاف الملف الثاني (`Network Waterfall`)؛ اجمعها عبر الـBundler أو حمّلها بوسوم `<link rel="stylesheet">` متوازية. وأخيرًا، مع أن المتصفحات تطابق المحددات **من اليمين إلى اليسار** بكفاءة عالية اليوم (بفضل مرشّحات Bloom Filters)، يبقى الإبقاء على محددات مسطّحة قصيرة (مثل فئة واحدة `.card__title`) أفضل للأداء وللصيانة معًا، ولا سيما مع `:has()` الذي يُستحسن تضييق نطاقه على حاوية قريبة بدل `:root:has(...)`.',
          ],
          en: [
            "Never sprinkle `will-change: transform` globally or across 100 cards! Every promoted layer allocates dedicated **GPU VRAM texture memory**, which can starve mobile GPUs and crash tabs. Treat `will-change` strictly as a last-resort optimization verified via DevTools Performance.",
            "Avoid chained `@import` statements in production CSS—they create serial network waterfalls that delay `FCP`. Prefer bundled stylesheets or parallel `<link>` tags. Finally, while modern engines match right-to-left selectors rapidly using Bloom filters, flat single-class selectors and scoped `:has()` rules still minimize style-recalculation cost on huge DOMs.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* تسريع الصفحات الطويلة بتخطي Layout وPaint للأقسام خارج الشاشة */
.lesson-section {
  content-visibility: auto;
  /* ارتفاع تقديري يمنع قفز شريط التمرير ثم يتذكر المقاس الحقيقي */
  contain-intrinsic-size: auto 26rem;
}

/* تأكد أن الحركات على Compositor فقط دون استنزاف will-change */
.interactive-tile {
  transition: transform 180ms ease-out, opacity 180ms ease-out;
}
.interactive-tile:hover {
  transform: translateY(-3px);
}`,
          expectedOutput: "أقسام خارج الشاشة لا تُرسم حتى تقترب (ارتفاع تقديري 26rem)\nبلاطة عند hover ترتفع 3px خلال 180ms",
          explanation: {
            ar: "`content-visibility: auto` مع `contain-intrinsic-size: auto 26rem` قد يخفض وقت التصيير الأولي لصفحة طويلة جدًا بأكثر من 60%.",
            en: "`content-visibility: auto` paired with `contain-intrinsic-size: auto 26rem` can cut initial rendering work on long pages by over 60%.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إفراط في `backdrop-filter: blur()` و`box-shadow` الضخم على عشرات البطاقات المتحركة",
          en: "Applying heavy `backdrop-filter: blur()` across dozens of animated cards",
        },
        body: {
          ar: "يتطلب `backdrop-filter` إعادة قراءة الخلفية ودمجها في كل إطار، وهو مكلف جدًا على بطاقات الرسوميات في الهواتف. احصره في عنصر واحد ثابت كالشريط العلوي أو النافذة الحوارية.",
          en: "`backdrop-filter` forces expensive multi-pass GPU readbacks every frame on mobile. Limit it to a single header or modal backdrop.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: تحسين قائمة من 12 بطاقة بـ`content-visibility: auto` و`aspect-ratio`",
          en: "Hands-on exercise: optimize a long card feed with `content-visibility: auto` and zero-CLS media",
        },
        prompt: {
          ar: "طبّق على قائمة بطاقات في المحرر ثلاث تقنيات أداء حقيقية: `content-visibility: auto` مع `contain-intrinsic-size: auto 9rem`، وحجز نسبة أبعاد الصورة بـ`aspect-ratio: 16 / 9` لمنع `CLS`، وتأثير تفاعل `transform` على GPU فقط دون `will-change` دائم.",
          en: "Optimize a scrollable card feed with `content-visibility: auto` + `contain-intrinsic-size: auto 9rem`, zero-CLS `aspect-ratio: 16 / 9` media boxes, and compositor-only `transform` hover states without permanent `will-change`.",
        },
        requirements: {
          ar: [
            "تطبيق `content-visibility: auto` مع `contain-intrinsic-size: auto 9rem`.",
            "تحديد `aspect-ratio: 16 / 9` لوسائط البطاقة لمنع `CLS`.",
            "استخدام `transition: transform` و`opacity` فقط دون `transition: all` أو `will-change` عام.",
          ],
          en: [
            "Add `content-visibility: auto` and `contain-intrinsic-size: auto 9rem`.",
            "Reserve media dimensions with `aspect-ratio: 16 / 9` for zero `CLS`.",
            "Use explicit `transform`/`opacity` transitions without `all` or blanket `will-change`.",
          ],
        },
        hint: {
          ar: "اختبر في DevTools → Rendering خيار `Paint Flashing` لمشاهدة كيف لا يُعاد رسم الخلفية عند تحريك `transform` فقط.",
          en: "Enable DevTools → Rendering → `Paint Flashing` to verify zero repaint during `transform`-only hover effects.",
        },
        solution: {
          language: "CSS",
          code: `.perf-card {\n  content-visibility: auto;\n  contain-intrinsic-size: auto 9rem;\n  transition: transform 180ms ease-out;\n}\n.perf-card:hover {\n  transform: translateY(-3px);\n}\n.perf-media {\n  aspect-ratio: 16 / 9;\n}`,
          explanation: {
            ar: "تحقّق هذه القواعد تخطي تصيير البطاقات البعيدة، وصفر `CLS` للوسائط، وحركة ناعمة بلا إعادة رسم.",
            en: "Combines off-screen render skipping, zero-CLS media reservation, and paint-free hover motion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قلّص CSS الحاجب للتصيير، وتجنب سلاسل `@import` في الإنتاج لتحسين `FCP` و`LCP`.",
      "استخدم `content-visibility: auto` مع `contain-intrinsic-size` لتسريع الصفحات الطويلة.",
      "احصر الحركات في `transform` و`opacity` وتجنب نثر `will-change` كي لا تستنزف ذاكرة GPU.",
      "احجز `aspect-ratio` للوسائط و`size-adjust` للخطوط للقضاء على `CLS`.",
    ],
    takeawaysEn: [
      "Trim render-blocking CSS and avoid chained `@import` waterfalls for faster `FCP`/`LCP`.",
      "Pair `content-visibility: auto` with `contain-intrinsic-size` on long documents.",
      "Animate only `transform`/`opacity` and avoid blanket `will-change` VRAM waste.",
      "Reserve `aspect-ratio` and metric-matched font fallbacks to achieve near-zero `CLS`.",
    ],
    glossary: [
      {
        term: "content-visibility: auto",
        definition: {
          ar: "خاصية تتيح للمتصفح تخطي تخطيط ورسم العناصر الواقعة خارج الشاشة حتى يقترب التمرير منها.",
          en: "Allows the browser to skip layout and paint for off-screen subtrees until scrolled nearby.",
        },
      },
      {
        term: "will-change",
        definition: {
          ar: "تلميح للمتصفح لترقية عنصر إلى طبقة GPU مسبقًا؛ يُستخدم بحذر شديد وبشكل مؤقت لتفادي استنزاف VRAM.",
          en: "A hint promoting an element to its own GPU compositor layer—must be used sparingly to avoid VRAM exhaustion.",
        },
      },
    ],
    code: `<style>
  .perf-feed {
    max-block-size: 15rem;
    overflow-y: auto;
    display: grid;
    gap: 0.75rem;
    padding: 0.5rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #f8fafc;
    font-family: system-ui, sans-serif;
  }
  .perf-item {
    content-visibility: auto;
    contain-intrinsic-size: auto 5.5rem;
    display: grid;
    grid-template-columns: 5.5rem 1fr;
    gap: 0.85rem;
    align-items: center;
    padding: 0.75rem;
    border: 1px solid #e2e8f0;
    border-radius: 0.65rem;
    background: #ffffff;
    transition: transform 180ms ease-out;
  }
  .perf-item:hover {
    transform: translateY(-2px);
  }
  .perf-thumb {
    aspect-ratio: 16 / 10;
    border-radius: 0.45rem;
    background: linear-gradient(135deg, #1d4ed8, #0ea5e9);
  }
  @media (prefers-reduced-motion: reduce) {
    .perf-item { transition: none; }
    .perf-item:hover { transform: none; }
  }
</style>

<div class="perf-feed" tabindex="0" role="region" aria-label="قائمة محسّنة للأداء">
  <article class="perf-item"><div class="perf-thumb"></div><div><strong>وحدة 1 — content-visibility: auto</strong><p style="margin:0.2rem 0 0;font-size:0.84rem;color:#475569;">تُؤجّل رسم العناصر خارج الشاشة وتُبقيها قابلة للبحث بـ Ctrl+F.</p></div></article>
  <article class="perf-item"><div class="perf-thumb"></div><div><strong>وحدة 2 — contain-intrinsic-size</strong><p style="margin:0.2rem 0 0;font-size:0.84rem;color:#475569;">تمنع قفز شريط التمرير بإعطاء ارتفاع تقديري متكيّف.</p></div></article>
  <article class="perf-item"><div class="perf-thumb"></div><div><strong>وحدة 3 — صفر CLS للوسائط</strong><p style="margin:0.2rem 0 0;font-size:0.84rem;color:#475569;">النسبة <code>aspect-ratio: 16 / 10</code> تحجز مساحة الصورة مسبقًا.</p></div></article>
  <article class="perf-item"><div class="perf-thumb"></div><div><strong>وحدة 4 — حركة Compositor</strong><p style="margin:0.2rem 0 0;font-size:0.84rem;color:#475569;">تستخدم <code>transform</code> فقط دون إطلاق Layout أو Paint.</p></div></article>
</div>`,
    quiz: [
      {
        questionAr:
          "ما وظيفة إقران `content-visibility: auto` بالخاصية `contain-intrinsic-size: auto 24rem`؟",
        questionEn:
          "Why should `content-visibility: auto` always be paired with `contain-intrinsic-size: auto 24rem`?",
        optionsAr: [
          "لإخفاء النص عن محركات البحث.",
          "لإعطاء المتصفح ارتفاعًا تقديريًا للأقسام غير المرسومة بعدُ فلا يقفز شريط التمرير، ثم تذكّر ارتفاعها الحقيقي تلقائيًا (`auto`) فور تصييرها.",
          "لتعطيل التمرير داخل الصفحة.",
          "لتحويل الصفحة إلى وضع الطباعة.",
        ],
        optionsEn: [
          "To hide content from search engines.",
          "To supply a placeholder height for skipped off-screen sections so the scrollbar stays stable, then remember real measured heights (`auto`) once rendered.",
          "To disable scrolling.",
          "To enable print layout.",
        ],
        answer: 1,
        explanationAr:
          "بدون `contain-intrinsic-size` يعتبر المتصفح ارتفاع الأقسام المؤجّلة `0px` فيقفز شريط التمرير فجأة مع كل تمريرة.",
        explanationEn:
          "Without `contain-intrinsic-size`, skipped sections default to `0px` tall, causing jarring scrollbar jumps as you scroll.",
      },
      {
        questionAr:
          "لماذا يُعدّ وضع `* { will-change: transform, opacity; }` كارثة أداء على الهواتف الذكية؟",
        questionEn:
          "Why is applying `* { will-change: transform, opacity; }` a performance disaster on mobile devices?",
        optionsAr: [
          "لأنه يلغي CSS Grid.",
          "لأنه يرقي كل عنصر إلى طبقة نسيج منفصلة في ذاكرة GPU (`VRAM`) مما يستنزف الذاكرة ويبطئ الصفحة أو يسقط التبويبة.",
          "لأنه يمنع تحميل الخطوط.",
          "لأنه يوقف أحداث النقر.",
        ],
        optionsEn: [
          "It disables CSS Grid.",
          "It promotes every DOM node into a dedicated GPU texture layer, exhausting VRAM and causing severe lag or tab crashes.",
          "It blocks web fonts.",
          "It breaks click events.",
        ],
        answer: 1,
        explanationAr:
          "كل طبقة GPU تستهلك ذاكرة رسوميات فعلية؛ استخدم `will-change` فقط عند الحاجة المثبتة بالقياس ولعنصر واحد.",
        explanationEn:
          "Each GPU layer consumes real VRAM; reserve `will-change` strictly for measured bottlenecks on individual elements.",
      },
      {
        questionAr:
          "لماذا تضرّ سلاسل `@import` المتعددة داخل ملفات CSS بمؤشر `FCP` (أول رسم للمحتوى)؟",
        questionEn:
          "Why do chained `@import` rules inside CSS files hurt `FCP` (First Contentful Paint)?",
        optionsAr: [
          "لأنها تمنع تحميل الصور.",
          "لأنها تخلق شلال طلبات شبكة متسلسلة (`Network Waterfall`) حيث لا يكتشف المتصفح الملف التالي إلا بعد تنزيل وتحليل الملف السابق.",
          "لأن `@import` لا يدعم `@layer`.",
          "لأنها تزيد من `Specificity`.",
        ],
        optionsEn: [
          "They block image decoding.",
          "They create serial network waterfalls where the browser cannot fetch the next stylesheet until the previous one downloads and parses.",
          "`@import` does not work with `@layer`.",
          "They inflate selector specificity.",
        ],
        answer: 1,
        explanationAr:
          'ادمج أوراق الأنماط أثناء البناء أو حمّلها عبر `<link rel="stylesheet">` متوازية بدل `@import` المتسلسل. أما Specificity فلا علاقة لها بترتيب طلبات الشبكة أو زمن الرسم الأول.',
        explanationEn:
          "Bundle stylesheets at build time or load parallel `<link>` tags instead of serial `@import` chains. Specificity has nothing to do with network request order or first paint time.",
      },
      {
        questionAr:
          "هل يظل النص داخل قسم يحمل `content-visibility: auto` قابلًا للبحث عبر `Ctrl+F` ومقروءًا لقارئات الشاشة؟",
        questionEn:
          "Does text inside an off-screen `content-visibility: auto` section remain findable via `Ctrl+F` and accessible to screen readers?",
        optionsAr: [
          "لا، يُحذف تمامًا مثل `display: none`.",
          "نعم؛ يظل موجودًا في DOM وشجرة الإتاحة و`Ctrl+F` على عكس `content-visibility: hidden` أو `display: none`.",
          "فقط إذا كان باللغة الإنجليزية.",
          'فقط عند إضافة `tabindex="0"`.',
        ],
        optionsEn: [
          "No, it behaves like `display: none`.",
          "Yes; it remains in the DOM, Accessibility Tree, and browser find-in-page—unlike `display: none`.",
          "Only for English text.",
          'Only with `tabindex="0"`.',
        ],
        answer: 1,
        explanationAr:
          "هذه أعظم ميزة في `content-visibility: auto`: أداء يشبه التحميل الكسول مع الحفاظ الكامل على الإتاحة و`Ctrl+F` وSEO.",
        explanationEn:
          "`content-visibility: auto` preserves DOM semantics, screen-reader access, and find-in-page while deferring layout and paint.",
      },
    ],
  },
  {
    slug: "css-accessibility",
    titleAr:
      "CSS وإتاحة الوصول (`WCAG 2.2 AA`: التباين، التركيز، `.sr-only`، وترتيب القراءة)",
    titleEn:
      "CSS Accessibility (`WCAG 2.2 AA`: contrast, focus, `.sr-only`, reading order)",
    summaryAr:
      "الدليل الجامعي الهندسي لإتاحة الوصول في CSS وفق معيار `WCAG 2.2 AA`: نسب التباين (`4.5:1` و`3:1`) وعدم الاعتماد على اللون وحده، التركيز غير المحجوب (`scroll-margin-block-start` لـ`WCAG 2.4.11`)، وصفة `.sr-only` القياسية مقابل `display: none`، مخاطر إعادة الترتيب البصري بـ`order`/`grid`، وتفضيلات المستخدم (`forced-colors`, `prefers-contrast`, `prefers-reduced-motion`).",
    summaryEn:
      "The comprehensive `WCAG 2.2 AA` CSS accessibility manual: contrast thresholds (`4.5:1` / `3:1`), non-color indicators, Focus Not Obscured (`scroll-margin-block-start` for `WCAG 2.4.11`), the gold-standard `.sr-only` utility vs. `display: none`, visual vs. DOM reading-order hazards (`order`/Grid), and user preference media queries.",
    duration: "70 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/Accessibility",
    prerequisitesAr: [
      "فهم `:focus-visible`، `outline`، `forced-colors`، و`prefers-reduced-motion`.",
    ],
    prerequisitesEn: [
      "Understanding of `:focus-visible`, `outline`, `forced-colors`, and `prefers-reduced-motion`.",
    ],
    objectivesAr: [
      "تطبيق متطلبات التباين القياسية في `WCAG 2.2 AA`: **`4.5:1`** للنص العادي و**`3:1`** للنص الكبير (`≥ 18pt` أو `≥ 14pt` عريض) ولعناصر الواجهة والحدود (`1.4.11`).",
      "كتابة فئة `.sr-only` القياسية (بـ`clip-path: inset(50%)`) والتمييز بينها وبين `display: none` و`visibility: hidden` و`opacity: 0` في شجرة الإتاحة.",
      "تحقيق معيار **`WCAG 2.4.11 Focus Not Obscured`** باستخدام `scroll-margin-block-start` حتى لا يخفي الشريط العلوي الملتصق العنصر المركّز عليه!",
      "تجنّب كسر تسلسل التركيز والقراءة عند استخدام `flex-direction: row-reverse` أو `order` أو التموضع الشبكي في CSS Grid.",
    ],
    objectivesEn: [
      "Enforce `WCAG 2.2 AA` contrast ratios: **`4.5:1`** for normal text and **`3:1`** for large text and UI controls/borders (`1.4.11`).",
      "Author the gold-standard `.sr-only` utility (`clip-path: inset(50%)`) and compare `display: none`, `visibility: hidden`, and `opacity: 0` in the Accessibility Tree.",
      "Satisfy **`WCAG 2.4.11 Focus Not Obscured`** using `scroll-margin-block-start` so sticky headers never cover focused elements.",
      "Avoid visual-vs-DOM reading-order disconnects caused by `order`, `row-reverse`, or arbitrary Grid placement.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "كيف تؤثّر خصائص الإخفاء في شجرة الإتاحة؟ ووصفة `.sr-only` القياسية",
          en: "How CSS hiding techniques affect the Accessibility Tree & the gold-standard `.sr-only`",
        },
        paragraphs: {
          ar: [
            "ليست كل طرق «إخفاء» عنصر في CSS متساوية لمستخدمي قارئات الشاشة ولوحة المفاتيح: **`display: none`** و**`visibility: hidden`** تزيلان العنصر من الشاشة **ومن شجرة الإتاحة (`Accessibility Tree`) ومن تسلسل `Tab` معًا** (ممتازة للقوائم المغلقة!). أما **`opacity: 0`** فتخفيه بصريًا فقط لكنه يظل يشغل مساحة ويمكن النقر عليه والتركيز عليه بـ`Tab` (مما يربك المستخدم إن لم تقرنه بـ`inert` أو `visibility: hidden`).",
            "ماذا لو أردت إخفاء تسمية توضيحية بصريًا (مثل رابط «تخطي إلى المحتوى الرئيسي» أو وصف نصي لزر أيقونة) مع إبقائها **مقروءةً بالكامل لقارئ الشاشة**؟ هنا نستخدم الوصفة القياسية المعتمدة عالميًا **`.sr-only`** (مع `.sr-only:focus-visible` لإظهار رابط التخطي عند الضغط على `Tab`!). لاحظ استخدام `clip-path: inset(50%)` و`white-space: nowrap` و`inline-size: 1px; block-size: 1px` — دون `display: none` أو `width: 0` التي قد تجعل بعض قارئات الشاشة تتجاهله!",
          ],
          en: [
            "Different CSS hiding properties have drastically different effects on assistive technologies: **`display: none`** and **`visibility: hidden`** hide elements both visually *and* from the **Accessibility Tree** and keyboard `Tab` order (ideal for closed menus). **`opacity: 0`** only makes an element transparent—it still occupies space and receives focus/clicks unless paired with `inert` or `visibility: hidden`.",
            "When text must be visually hidden yet **announced by screen readers** (such as a «Skip to main content» link or icon-button label), use the gold-standard **`.sr-only`** pattern (`inline-size: 1px; block-size: 1px; clip-path: inset(50%); overflow: hidden; white-space: nowrap;`)—never `display: none` or `0×0` dimensions that some screen readers discard.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة تقنيات الإخفاء في CSS وتأثيرها على شجرة الإتاحة",
            en: "CSS hiding methods and Accessibility Tree impact",
          },
          headers: {
            ar: [
              "التقنية",
              "مرئي على الشاشة؟",
              "مقروء لقارئ الشاشة؟",
              "الاستخدام الصحيح",
            ],
            en: [
              "Technique",
              "Visible?",
              "Read by screen readers?",
              "Correct use case",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`display: none` / `[hidden]`",
                "لا (لا يشغل مساحة)",
                "لا — يُزال من شجرة الإتاحة.",
                "القوائم والنوافذ المغلقة فعليًا.",
              ],
              cellsEn: [
                "`display: none` / `[hidden]`",
                "No (removed from layout)",
                "No — omitted from A11y Tree.",
                "Truly closed modals, menus, tabs.",
              ],
            },
            {
              cellsAr: [
                "`visibility: hidden`",
                "لا (مساحته محجوزة)",
                "لا — يُزال من شجرة الإتاحة.",
                "إخفاء مؤقت دون اهتزاز التخطيط.",
              ],
              cellsEn: [
                "`visibility: hidden`",
                "No (space reserved)",
                "No — omitted from A11y Tree.",
                "Temporary hiding without layout shift.",
              ],
            },
            {
              cellsAr: [
                "`opacity: 0`",
                "لا (مساحته محجوزة)",
                "نعم (ويقبل النقر والـTab!).",
                "التلاشي الانتقالي فقط — أضف `inert` عند الإغلاق!",
              ],
              cellsEn: [
                "`opacity: 0`",
                "No (space reserved)",
                "Yes (still clickable/focusable!).",
                "Fade transitions only — add `inert` when closed.",
              ],
            },
            {
              cellsAr: [
                "`.sr-only` (`clip-path: inset(50%)`)",
                "لا",
                "نعم — مقروء بالكامل.",
                "روابط التخطي وتسميات الأيقونات الإضافية.",
              ],
              cellsEn: [
                "`.sr-only` (`clip-path: inset(50%)`)",
                "No",
                "Yes — fully announced.",
                "Skip links and screen-reader-only descriptions.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "معايير `WCAG 2.2 AA` في CSS: التركيز غير المحجوب، عدم الاعتماد على اللون، وترتيب القراءة",
          en: "`WCAG 2.2 AA` CSS essentials: Focus Not Obscured, non-color cues, and reading order",
        },
        paragraphs: {
          ar: [
            "أضاف معيار **`WCAG 2.2`** شرطًا مهمًا جدًا في **`2.4.11 Focus Not Obscured`**: عندما يتنقل المستخدم بمفتاح `Tab` صعودًا في صفحة فيها شريط تنقل علوي ملتصق (`position: sticky; top: 0; height: 4rem`), قد يختفي الزر المركّز عليه خلف الشريط العلوي! الحل السحري بسطر CSS واحد هو **`html { scroll-padding-block-start: 5rem; }`** (أو `scroll-margin-block-start: 5rem` على العناصر القابلة للتركيز والعناوين ذات المعرّفات `#section`)، فيتوقف المتصفح دائمًا أسفل الشريط العلوي ويبقي التركيز ظاهرًا بالكامل!",
            "تذكّر كذلك أربعة ثوابت غير قابلة للتفاوض: (1) **التباين**: `4.5:1` للنص العادي و`3:1` للنص الكبير ولحدود حقول الإدخال والأيقونات (`WCAG 1.4.11`)؛ (2) **ليس باللون وحده (`WCAG 1.4.1`)**: في حالات الخطأ والنجاح والروابط داخل الفقرات، أضف أيقونة أو نصًا أو تسطيرًا أو حدًا بارزًا إلى جانب اللون؛ (3) **حذرًا من `order` و`flex-direction: row-reverse`**: تغيير الترتيب البصري بـCSS لا يغيّر ترتيب مفتاح `Tab` ولا ترتيب قارئ الشاشة (الذي يتبع ترتيب DOM دائمًا!)، فالتباعد الكبير بين الترتيبين يربك مستخدمي لوحة المفاتيح؛ (4) **الاستعلامات التفضيلية**: ادعم `prefers-reduced-motion` و`prefers-contrast: more` و`forced-colors: active`.",
          ],
          en: [
            "**`WCAG 2.2` criterion `2.4.11 Focus Not Obscured`** requires that sticky headers/footers never cover the currently focused control! One line of CSS solves this globally: **`html { scroll-padding-block-start: 5rem; }`** (or `scroll-margin-block-start: 5rem` on focusable targets and anchored headings), guaranteeing every `Tab` stop scrolls cleanly into view below the sticky bar.",
            "Keep four pillars mandatory: (1) **Contrast**: `4.5:1` normal text, `3:1` large text & UI control borders (`1.4.11`); (2) **Never color alone (`1.4.1`)**: pair status colors with icons, text labels, or underlines; (3) **Reading order**: CSS `order`, `row-reverse`, and arbitrary Grid coordinates never change DOM `Tab` order—keep visual and DOM order aligned; (4) **User preferences**: honor `prefers-reduced-motion`, `prefers-contrast: more`, and `forced-colors: active`.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* 1. منع الشريط الملتصق من تغطية العنصر المركّز عليه (WCAG 2.4.11) */
html {
  scroll-padding-block-start: 5rem;
}

/* 2. وصفة الإخفاء البصري القياسية مع إظهارها عند التركيز (Skip Link) */
.sr-only:not(:focus-visible) {
  position: absolute;
  inline-size: 1px;
  block-size: 1px;
  padding: 0;
  margin: -1px;
  overflow: hidden;
  clip-path: inset(50%);
  white-space: nowrap;
  border: 0;
}

/* 3. مؤشر تركيز واضح يعمل حتى في وضع التباين العالي */
:focus-visible {
  outline: 3px solid #1d4ed8;
  outline-offset: 2px;
}

@media (prefers-contrast: more) {
  .card { border-width: 2px; border-color: CanvasText; }
}`,
          expectedOutput: "ضغط Tab ← يظهر رابط التخطي بإطار تركيز 3px #1d4ed8\nوالعنصر المركّز لا يختفي تحت الشريط الملتصق (5rem)",
          explanation: {
            ar: "تُظهر `.sr-only:not(:focus-visible)` رابط «تخطي إلى المحتوى» فور ضغط `Tab` وتخفيه بصريًا دون حذفه من قارئ الشاشة.",
            en: "`.sr-only:not(:focus-visible)` keeps skip links hidden visually until keyboard `Tab` focus reveals them.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إخفاء حقول الإدخال أو الرسائل بـ`opacity: 0` دون `inert` أو `hidden`",
          en: "Hiding closed drawers or menus with `opacity: 0` alone",
        },
        body: {
          ar: "سيظل مستخدم لوحة المفاتيح ينتقل بـ`Tab` داخل عشرات الروابط الخفية غير المرئية! أضف `visibility: hidden` أو السمة `inert` في HTML عند إغلاق أي لوحة.",
          en: "Keyboard users will still `Tab` through invisible links! Always pair closed panels with `visibility: hidden` or HTML's `inert` attribute.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: شريط تنبيه ميسّر مع رابط تخطي `.sr-only` وحالة خطأ لا تعتمد على اللون وحده",
          en: "Hands-on exercise: build a `WCAG 2.2 AA` skip link and multi-cue status alerts",
        },
        prompt: {
          ar: "ابنِ مقطعًا يضم: رابط «تخطي إلى المحتوى» يستخدم `.sr-only:not(:focus-visible)`، وبطاقتي حالة (نجاح وخطأ) تحققان تباينًا ≥ 4.5:1 وتستخدمان أيقونة + حد منطقي + تسمية نصية (لا اللون وحده!)، مع `scroll-margin-block-start: 4rem` و`:focus-visible`.",
          en: "Build a demo with a `.sr-only:not(:focus-visible)` skip link, success and error banners meeting ≥ 4.5:1 contrast with icons + logical borders + text labels (never color alone), plus `scroll-margin-block-start` and `:focus-visible`.",
        },
        requirements: {
          ar: [
            "إخفاء رابط التخطي عبر `.sr-only:not(:focus-visible)` وإظهاره بوضوح عند `Tab`.",
            "تحقيق تباين `≥ 4.5:1` وإضافة علامة غير لونية لكل حالة.",
            "ضبط `outline` و`outline-offset` لـ`:focus-visible` دون `outline: none`.",
          ],
          en: [
            "Hide the skip link with `.sr-only:not(:focus-visible)` and reveal it on `Tab`.",
            "Meet `≥ 4.5:1` contrast with icon + text cues alongside color.",
            "Style `:focus-visible` with `outline` and `outline-offset`.",
          ],
        },
        hint: {
          ar: "تأكد من تباين اللون الأحمر الداكن `#991b1b` فوق الخلفية `#fef2f2` (تباين ~8.4:1 يتجاوز حتى AAA!).",
          en: "Deep red `#991b1b` on `#fef2f2` yields ~8.4:1 contrast—exceeding both AA and AAA thresholds.",
        },
        solution: {
          language: "CSS",
          code: `.skip-link:not(:focus-visible) {\n  position: absolute; inline-size: 1px; block-size: 1px;\n  overflow: hidden; clip-path: inset(50%); white-space: nowrap;\n}\n.skip-link:focus-visible {\n  display: inline-block; padding: 0.5rem 1rem;\n  background: #1d4ed8; color: #fff; outline: 3px solid #0284c7; outline-offset: 2px;\n}\n.status-error {\n  color: #991b1b; background: #fef2f2;\n  border: 1px solid #fecaca; border-inline-start: 4px solid currentColor;\n}`,
          explanation: {
            ar: "يحقق هذا التنسيق تباينًا فائقًا، وتمييزًا متعدد الإشارات، ورابط تخطي ميسّرًا للوحة المفاتيح.",
            en: "Achieves AAA contrast, multi-cue status clarity, and keyboard-revealed skip navigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حقّق تباين `4.5:1` للنص العادي و`3:1` للنص الكبير والحدود التفاعلية، ولا تعتمد على اللون وحده أبدًا.",
      "استخدم `scroll-padding-block-start` لتحقيق `WCAG 2.4.11 Focus Not Obscured` مع الأشرطة الملتصقة.",
      "استخدم `.sr-only` للنص المخصّص لقارئات الشاشة، و`display: none` أو `inert` للعناصر المغلقة فعليًا.",
      "حافظ على تطابق الترتيب البصري مع ترتيب DOM ولا تُسِئ استخدام `order` أو `row-reverse`.",
    ],
    takeawaysEn: [
      "Meet `4.5:1` normal-text contrast, `3:1` large-text/UI-control contrast, and never communicate via color alone.",
      "Use `scroll-padding-block-start` to satisfy `WCAG 2.4.11 Focus Not Obscured` with sticky bars.",
      "Use `.sr-only` for screen-reader labels and `display: none`/`inert` for truly closed UI.",
      "Keep visual order aligned with DOM tab order—avoid re-ordering interactive controls via `order`.",
    ],
    glossary: [
      {
        term: "WCAG 2.4.11 (Focus Not Obscured)",
        definition: {
          ar: "معيار إتاحة يشترط ألّا يغطّي شريط ملتصق أو نافذة عائمة العنصر الذي يحمل تركيز لوحة المفاتيح.",
          en: "A WCAG 2.2 criterion ensuring sticky headers or overlays never hide the currently focused element.",
        },
      },
      {
        term: ".sr-only / Visually Hidden",
        definition: {
          ar: "نمط CSS يخفي النص بصريًا مع إبقائه متاحًا بالكامل لقارئات الشاشة في شجرة الإتاحة.",
          en: "A CSS utility visually concealing text while keeping it fully exposed to screen readers.",
        },
      },
    ],
    code: `<style>
  .a11y-lab {
    display: grid;
    gap: 0.85rem;
    font-family: system-ui, sans-serif;
  }
  .skip-demo:not(:focus-visible) {
    position: absolute;
    inline-size: 1px;
    block-size: 1px;
    overflow: hidden;
    clip-path: inset(50%);
    white-space: nowrap;
  }
  .skip-demo:focus-visible {
    display: inline-block;
    inline-size: fit-content;
    padding: 0.5rem 1rem;
    border-radius: 0.5rem;
    background: #1d4ed8;
    color: #ffffff;
    font-weight: 700;
    text-decoration: none;
    outline: 3px solid #0284c7;
    outline-offset: 2px;
  }
  .alert-banner {
    display: flex;
    align-items: start;
    gap: 0.65rem;
    padding: 0.9rem 1rem;
    border-radius: 0.65rem;
    border: 1px solid;
    border-inline-start-width: 5px;
    scroll-margin-block-start: 4rem;
  }
  .alert-ok {
    background: #f0fdf4;
    color: #166534; /* تباين > 7:1 */
    border-color: #86efac;
    border-inline-start-color: #166534;
  }
  .alert-err {
    background: #fef2f2;
    color: #991b1b; /* تباين > 8:1 */
    border-color: #fecaca;
    border-inline-start-color: #991b1b;
  }
  .focus-demo-btn {
    inline-size: fit-content;
    padding: 0.55rem 1rem;
    border-radius: 0.5rem;
    border: 1.5px solid #334155;
    background: #ffffff;
    color: #0f172a;
    font: inherit;
    font-weight: 600;
    cursor: pointer;
  }
  .focus-demo-btn:focus-visible {
    outline: 3px solid #1d4ed8;
    outline-offset: 3px;
  }
</style>

<div class="a11y-lab">
  <a href="#main-target" class="skip-demo">تخطي إلى المحتوى الرئيسي (يظهر عند ضغط Tab!)</a>
  <p style="margin:0; font-size:0.88rem; color:#334155;">انقر داخل المعاينة ثم اضغط <strong>Tab</strong> لتجربة ظهور رابط التخطي المخفي بـ <code>.sr-only</code>:</p>
  <div id="main-target" class="alert-banner alert-ok" role="status">
    <span aria-hidden="true">✔</span>
    <div><strong>نجاح (تباين &gt; 7:1):</strong> إشارة نصية + أيقونة + حد بارز وليس باللون وحده.</div>
  </div>
  <div class="alert-banner alert-err" role="alert">
    <span aria-hidden="true">⚠</span>
    <div><strong>خطأ إدخال (تباين &gt; 8:1):</strong> واضح لمستخدمي عمى الألوان ووضع التباين العالي.</div>
  </div>
  <button type="button" class="focus-demo-btn">زر اختبار :focus-visible</button>
</div>`,
    quiz: [
      {
        questionAr:
          "ما الحد الأدنى لنسبة تباين الألوان وفق `WCAG 2.2 AA` للنص العادي مقابل النص الكبير وعناصر الواجهة (`1.4.11`)؟",
        questionEn:
          "What are the `WCAG 2.2 AA` minimum contrast ratios for normal text vs. large text and UI component boundaries (`1.4.11`)?",
        optionsAr: [
          "`2:1` للعادي و`1.5:1` للكبير.",
          "`4.5:1` للنص العادي، و`3:1` للنص الكبير ولعناصر الواجهة والحدود التفاعلية.",
          "`7:1` لجميع العناصر دون استثناء.",
          "`3:1` للعادي و`4.5:1` للكبير.",
        ],
        optionsEn: [
          "`2:1` normal and `1.5:1` large.",
          "`4.5:1` for normal text, and `3:1` for large text and UI controls/borders.",
          "`7:1` for everything.",
          "`3:1` normal and `4.5:1` large.",
        ],
        answer: 1,
        explanationAr:
          "يشترط معيار `WCAG AA` نسبة `4.5:1` للنص العادي و`3:1` للنص الكبير (`≥ 18pt` أو `≥ 14pt bold`) ولحدود الحقول والأيقونات الفاعلة.",
        explanationEn:
          "WCAG AA mandates `4.5:1` for normal text and `3:1` for large text and graphical UI components.",
      },
      {
        questionAr:
          "كيف تمنع شريط تنقل ملتصقًا في الأعلى (`position: sticky; height: 4rem`) من تغطية الأزرار عند التنقل بمفتاح `Tab` تحقيقًا لـ`WCAG 2.4.11`؟",
        questionEn:
          "How do you prevent a `4rem` sticky header from covering focused controls during keyboard `Tab` navigation (`WCAG 2.4.11`)?",
        optionsAr: [
          "بإضافة `z-index: -1` للشريط العلوي.",
          "بإضافة `scroll-padding-block-start: 5rem;` على `html` (أو `scroll-margin-block-start` على العناصر المستهدفة).",
          "بإزالة `outline` عن الأزرار.",
          "بتحويل الصفحة إلى `overflow: hidden`.",
        ],
        optionsEn: [
          "Set `z-index: -1` on the header.",
          "Declare `scroll-padding-block-start: 5rem;` on `html` (or `scroll-margin-block-start` on focusable targets).",
          "Remove focus outlines.",
          "Set `overflow: hidden` on `body`.",
        ],
        answer: 1,
        explanationAr:
          "تضيف `scroll-padding-block-start` هامش أمان أعلى منفذ التمرير فيظهر العنصر المركّز عليه دائمًا تحت الشريط الملتصق.",
        explanationEn:
          "`scroll-padding-block-start` offsets the scroll snap/focus viewport beneath the sticky header so focused items remain unobscured.",
      },
      {
        questionAr:
          "ما الفرق بين إخفاء عنصر بـ`display: none` وإخفائه بنمط `.sr-only` (`clip-path: inset(50%)`)؟",
        questionEn:
          "What is the key accessibility difference between `display: none` and `.sr-only` (`clip-path: inset(50%)`)?",
        optionsAr: [
          "لا يوجد فرق؛ كلاهما يزيل العنصر من قارئ الشاشة.",
          "`display: none` يزيله من الشاشة ومن قارئ الشاشة معًا، بينما `.sr-only` يخفيه بصريًا فقط ويبقيه مقروءًا بالكامل لقارئات الشاشة.",
          "`.sr-only` يخفيه عن محركات البحث فقط.",
          "`display: none` يبقي العنصر قابلًا للتركيز بـ`Tab`.",
        ],
        optionsEn: [
          "None—both hide from screen readers.",
          "`display: none` removes it from both visuals and the Accessibility Tree, whereas `.sr-only` hides it visually while keeping it fully readable by screen readers.",
          "`.sr-only` only hides from crawlers.",
          "`display: none` keeps elements tabbable.",
        ],
        answer: 1,
        explanationAr:
          "نستخدم `.sr-only` لتسميات الأيقونات وروابط التخطي، بينما نستخدم `display: none` للقوائم المغلقة التي لا ينبغي قراءتها.",
        explanationEn:
          "Use `.sr-only` for assistive labels/skip links, and `display: none` for genuinely closed UI.",
      },
      {
        questionAr:
          "ما الخطر الإتاحي من إعادة ترتيب أزرار النموذج بصريًا عبر `order: -1` في Flexbox دون تغيير ترتيبها في HTML؟",
        questionEn:
          "What accessibility hazard arises from visually reordering interactive controls with Flexbox `order: -1` without changing HTML order?",
        optionsAr: [
          "يتعطل CSS Grid.",
          "ينفصل الترتيب البصري عن ترتيب مفتاح `Tab` وقارئ الشاشة (اللذين يتبعان DOM)، مما يربك مستخدمي لوحة المفاتيح.",
          "تختفي ألوان الأزرار.",
          "يزيد حجم ملف CSS.",
        ],
        optionsEn: [
          "CSS Grid stops working.",
          "Visual order diverges from keyboard `Tab` and screen-reader DOM order, disorienting keyboard users.",
          "Button colors disappear.",
          "CSS bundle size doubles.",
        ],
        answer: 1,
        explanationAr:
          "يتبع التنقل بلوحة المفاتيح شجرة DOM دائمًا؛ عدّل ترتيب HTML المصدر نفسه بدل خداعه بـ`order`.",
        explanationEn:
          "Focus order always follows source DOM order; reorder the HTML markup itself instead of visually shuffling controls with `order`.",
      },
    ],
  },
  {
    slug: "css-responsive-project",
    titleAr:
      "المشروع الختامي المتكامل: لوحة وكتالوج أكاديمية متجاوب بمعمارية CSS الحديثة",
    titleEn:
      "Capstone Project: Production-grade Responsive Bilingual Academy UI",
    summaryAr:
      "مشروع تخرج تطبيقي يجمع جميع ركائز مسار CSS الـ30 في تطبيق واحد متكامل قابل للتشغيل والاختبار: طبقات `@layer`، نظام رموز ثلاثي الطبقات مع سمة داكنة/فاتحة، شبكة Mobile-First متجاوبة بـ`auto-fit` و`minmax(min(16rem, 100%), 1fr)`، بطاقات ذكية بـ`@container`، خطوط سائلة آمنة للتكبير، حلقة تقدم بـ`conic-gradient`، خصائص منطقية لـRTL/LTR، وإتاحة `WCAG 2.2 AA`.",
    summaryEn:
      "A full university capstone uniting all 30 CSS lessons into one runnable production interface: `@layer` architecture, 3-tier Design Tokens with dark/light theming, Mobile-First intrinsic CSS Grid (`auto-fit` + `minmax(min(16rem, 100%), 1fr)`), `@container`-adaptive cards, zoom-safe `clamp()` typography, `conic-gradient` progress donut, full RTL/LTR logical properties, and `WCAG 2.2 AA` compliance.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/CSS_layout/Responsive_Design",
    prerequisitesAr: [
      "إتمام الوحدات الأربع من مسار CSS (الدروس 1–30): المحددات، الصندوق، Grid/Flexbox، `@layer`، الخصائص المنطقية، `@container`، الحركة، الأداء، والإتاحة.",
    ],
    prerequisitesEn: [
      "Completion of CSS Units 1–4 (Lessons 1–30): Selectors, Box Model, Grid/Flexbox, `@layer`, Logical Properties, `@container`, Motion, Performance, and Accessibility.",
    ],
    objectivesAr: [
      "تطبيق معمارية `@layer reset, tokens, layout, components, utilities;` خالية تمامًا من `!important` ومن المعرّفات `#id` في التنسيق.",
      "الجمع بين التخطيط الشامل (`CSS Grid auto-fit`) والتخطيط الداخلي المرن (`@container` و`Flexbox`) في واجهة واحدة ثنائية الاتجاه (`RTL` و`LTR`).",
      "دمج السمات الفاتحة والداكنة (`data-theme` + `color-scheme`) ومقياس الطباعة السائل (`clamp(rem, rem + vw, rem)`) ومؤشرات الأداء والإتاحة (`:focus-visible`, `prefers-reduced-motion`, `scroll-padding`, `tabular-nums`).",
      "إجراء فحص جودة هندسي شامل (`QA Audit`) يشمل `320px` وتكبير `200%` و`RTL/LTR` ولوحة المفاتيح قبل التسليم.",
    ],
    objectivesEn: [
      "Architect a zero-`!important`, zero-`#id` stylesheet organized with `@layer reset, tokens, layout, components, utilities;`.",
      "Combine macro intrinsic CSS Grid (`auto-fit`) with micro `@container` component adaptation across RTL and LTR.",
      "Integrate semantic dark/light tokens (`data-theme` + `color-scheme`), zoom-safe `clamp()` type, `conic-gradient` data visuals, and `WCAG 2.2 AA` focus/motion safeguards.",
      "Execute a complete production QA checklist covering `320px`, `200%` zoom, `RTL/LTR`, dark mode, and keyboard focus.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "معمارية المشروع الختامي: كيف تتكامل طبقات CSS الحديثة في منتج حقيقي؟",
          en: "Capstone blueprint: uniting every modern CSS layer in one product",
        },
        paragraphs: {
          ar: [
            'في هذا المشروع الختامي نبني **واجهة «كتالوج ولوحة تقدم أكاديمية سند»** كما تُبنى في فرق هندسة الواجهات العالمية — بدون إطار CSS خارجي وبدون نقطة توقف عشوائية وبدون سطر `!important` واحد! تبدأ الشيفرة بتصريح هرمية الطبقات `@layer reset, tokens, layout, components, utilities;`، تليها طبقة **Tokens** ثلاثية المستويات تدعم الوضعين الفاتح والداكن فورًا عبر تبديل سمة واحدة (`data-theme="dark"`).',
            "في التخطيط، نستخدم صيغة CSS Grid الذهبية **`grid-template-columns: repeat(auto-fit, minmax(min(15.5rem, 100%), 1fr))`** التي تتكفل بالتجاوب من هاتف عرضه `320px` (حيث يمنع `min(15.5rem, 100%)` أي تجاوز أفقي!) حتى الشاشات العريضة بلا استعلام `@media` واحد! ثم نغلف كل بطاقة مسار بـ`container: course-card / inline-size` بحيث تتمدد البطاقة المميزة (`grid-column: 1 / -1`) تلقائيًا إلى تخطيط أفقي فخم مع تكبير خطها بوحدة `cqi`، بينما تبقى بطاقات الشبكة عمودية ومتوازنة!",
          ],
          en: [
            'In this capstone we build the **Sanad Academy Responsive Dashboard & Course Catalog** from scratch with zero external CSS frameworks, zero magic breakpoints, and zero `!important` overrides. The stylesheet declares `@layer reset, tokens, layout, components, utilities;` upfront, followed by 3-tier semantic Design Tokens supporting instant `data-theme="dark"` switching.',
            "Macro layout relies on intrinsic CSS Grid: **`grid-template-columns: repeat(auto-fit, minmax(min(15.5rem, 100%), 1fr))`**—where `min(15.5rem, 100%)` guarantees zero horizontal overflow even at `320px`. Each card slot declares `container: course-card / inline-size`, so the featured full-span hero card (`grid-column: 1 / -1`) automatically shifts into a rich horizontal split with `cqi` typography while grid cards stay vertical!",
          ],
        },
        table: {
          title: {
            ar: "قائمة فحص التسليم الهندسي للمشروع الختامي (`Production QA Checklist`)",
            en: "Capstone Production QA Checklist",
          },
          headers: {
            ar: ["البعد الهندسي", "التقنية المطبّقة في المشروع", "طريقة التحقق"],
            en: [
              "Engineering dimension",
              "Technique applied in capstone",
              "Verification check",
            ],
          },
          rows: [
            {
              cellsAr: [
                "المعمارية والتتالي",
                "`@layer` + 3-Tier Tokens + أولوية مسطّحة.",
                "صفر `!important` وصفر `#id` في CSS.",
              ],
              cellsEn: [
                "Architecture & Cascade",
                "`@layer` + 3-tier tokens + flat specificity.",
                "Zero `!important` and zero `#id` style selectors.",
              ],
            },
            {
              cellsAr: [
                "الاستجابة الجوهرية",
                "`auto-fit` + `minmax(min(15.5rem, 100%), 1fr)` + `@container`.",
                "سحب العرض من `320px` إلى `1440px` بلا تمرير أفقي.",
              ],
              cellsEn: [
                "Intrinsic Responsiveness",
                "`auto-fit` + `minmax(min(15.5rem, 100%), 1fr)` + `@container`.",
                "Resize `320px` → `1440px` with zero horizontal scroll.",
              ],
            },
            {
              cellsAr: [
                "ثنائية اللغة (`i18n`)",
                "خصائص منطقية (`inline-start`, `padding-inline`) + `tabular-nums`.",
                'تبديل `dir="rtl"` و`dir="ltr"` بانعكاس كامل.',
              ],
              cellsEn: [
                "Bilingual (`RTL/LTR`)",
                "Logical properties (`inline-start`, `padding-inline`) + `tabular-nums`.",
                'Toggle `dir="rtl"` ↔ `dir="ltr"` with clean mirroring.',
              ],
            },
            {
              cellsAr: [
                "الإتاحة والأداء",
                "تباين ≥ 4.5:1، `:focus-visible`، `prefers-reduced-motion`، `content-visibility: auto`.",
                "التنقل الكامل بـ`Tab` وتكبير `200%` دون تراكب.",
              ],
              cellsEn: [
                "Accessibility & Speed",
                "≥ 4.5:1 contrast, `:focus-visible`, `prefers-reduced-motion`, `content-visibility`.",
                "Full `Tab` audit + `200%` text zoom with zero overlap.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "توسيع المشروع الختامي: التحديات العملية بعد التشغيل",
          en: "Extending your capstone: practical engineering challenges",
        },
        paragraphs: {
          ar: [
            "شغّل المشروع الكامل في المحرر أدناه وتفاعل مع زر **تبديل السمة الداكنة/الفاتحة** وزر **تبديل الاتجاه RTL/LTR** لمشاهدة قوة التصميم الحديث في العمل! بعد ذلك، طبّق تحديات التطوير الثلاثة التالية لتثبيت مهارتك: (1) أضف بطاقة رابعة مع فئة `.slot-featured` (`grid-column: 1 / -1`) وشاهد `@container` يحولها أفقيًا تلقائيًا؛ (2) أضف `@property --pct` لتحريك حلقة التقدم الدائرية بسلاسة عند التمرير؛ (3) اختبر جميع الأزرار بمفتاح `Tab` وتأكد من وضوح `outline-offset` في الوضعين الفاتح والداكن.",
          ],
          en: [
            "Run the complete capstone in the playground below and click the live **Theme** and **RTL/LTR** controls to watch every modern CSS layer harmonize! Then tackle three extensions: (1) promote another card with `.slot-featured` (`grid-column: 1 / -1`) and watch `@container` flip it horizontal automatically; (2) register `@property --pct` to smoothly transition the progress donut; (3) audit every control with `Tab` in both light and dark modes.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان `min(16rem, 100%)` داخل `minmax()` في الشبكات الاستجابية",
          en: "Writing `minmax(18rem, 1fr)` without `min(18rem, 100%)` in responsive grids",
        },
        body: {
          ar: "على هاتف ضيق عرضه `280px` (`17.5rem`) ستتجاوز شبكة `minmax(18rem, 1fr)` عرض الشاشة وتسبّب تمريرًا أفقيًا! الصيغة المحصّنة دائمًا هي **`minmax(min(18rem, 100%), 1fr)`**.",
          en: "On ultra-narrow `280px` screens, `minmax(18rem, 1fr)` overflows horizontally! Always guard it with **`minmax(min(18rem, 100%), 1fr)`**.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحدي التخرج: ترقية المشروع الختامي بـ`@property` وطباعة عربية محسّنة",
          en: "Graduation challenge: upgrade the capstone with animated `@property` rings and print styles",
        },
        prompt: {
          ar: "أضف إلى المشروع الختامي في المحرر: (1) قاعدة `@property --pct` لتحريك حلقة التقدم من `75%` إلى `100%` عند التمرير/التركيز، و(2) قاعدة `@media print` تخفي أزرار التبديل وتضبط الخلفية بيضاء والنص أسود للطباعة الجامعية النظيفة.",
          en: "Extend the capstone CSS with: (1) `@property --pct` animating the donut ring smoothly from `75%` to `100%` on hover/focus, and (2) a clean `@media print` stylesheet hiding interactive toolbar buttons.",
        },
        requirements: {
          ar: [
            'تسجيل `@property --pct` بنوع `"<percentage>"` و`inherits: false`.',
            "إضافة `@media print` لإخفاء `.toolbar-actions` وضبط ألوان عالية التباين.",
            "الحفاظ على `prefers-reduced-motion: reduce` وصفر أخطاء RTL/LTR.",
          ],
          en: [
            'Register `@property --pct` (`syntax: "<percentage>"`, `inherits: false`).',
            "Add `@media print` hiding `.toolbar-actions` with high-contrast monochrome ink.",
            "Keep `prefers-reduced-motion: reduce` and full RTL/LTR symmetry intact.",
          ],
        },
        hint: {
          ar: "ضع قواعد `@media print` داخل `@layer utilities` أو في طبقة مخصّصة لتحفظ نظافة هرمية التتالي.",
          en: "Keep `@media print` overrides inside `@layer utilities` to preserve clean cascade order.",
        },
        solution: {
          language: "CSS",
          code: `@property --pct {\n  syntax: "<percentage>";\n  inherits: false;\n  initial-value: 75%;\n}\n.donut-ring {\n  transition: --pct 450ms ease;\n}\n.donut-ring:hover { --pct: 100%; }\n@media print {\n  .toolbar-actions { display: none; }\n  .capstone-app { background: #fff; color: #000; border: 0; }\n}`,
          explanation: {
            ar: "تكتمل الآن دورة CSS الهندسية من التخطيط والسمات حتى التحريك المُنمّط والطباعة والإتاحة.",
            en: "Completes the full modern CSS stack from intrinsic layout and themes to typed animation and print readiness.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعمارية المتينة تبدأ بـ`@layer` و3-Tier Tokens وخصائص منطقية (`inline`/`block`) منذ السطر الأول.",
      "ادمج `CSS Grid` (`minmax(min(15.5rem, 100%), 1fr)`) للتخطيط الكلي مع `@container` لاستقلالية المكوّنات.",
      "اختبر كل منتج نهائي على 5 محاور: `320px`، `200% Zoom`، `RTL/LTR`، الوضع الداكن، وتنقل لوحة المفاتيح (`WCAG 2.2 AA`).",
      "مبارك إتمامك مسار **CSS الجامعي كاملًا (31 درسًا و124 سؤالًا مشروحًا)** — أنت الآن جاهز تمامًا للانتقال إلى مسار **JavaScript**!",
    ],
    takeawaysEn: [
      "Durable CSS starts with `@layer`, 3-tier semantic tokens, and logical properties from line one.",
      "Combine intrinsic macro CSS Grid (`minmax(min(15.5rem, 100%), 1fr)`) with `@container` for portable components.",
      "Audit every release across 5 checks: `320px`, `200%` zoom, `RTL/LTR`, dark mode, and keyboard `WCAG 2.2 AA`.",
      "Congratulations on completing the full **CSS University Track (31 lessons & 124 explained quiz questions)**—you are ready for **JavaScript**!",
    ],
    glossary: [
      {
        term: "Mobile-First Intrinsic Design",
        definition: {
          ar: "تصميم يبدأ بتدفق عمودي بسيط للشاشات الصغيرة ثم يعتمد على قدرات Grid و`@container` و`clamp()` للتوسع تلقائيًا دون نقاط توقف هشة.",
          en: "Starting with a lean single-column mobile baseline and letting intrinsic Grid, `@container`, and `clamp()` scale smoothly without rigid device breakpoints.",
        },
      },
    ],
    code: `<style>
  @layer reset, tokens, layout, components, utilities;

  @layer reset {
    .capstone-root, .capstone-root * { box-sizing: border-box; }
    .capstone-root :is(button, a) { font: inherit; }
  }

  @layer tokens {
    .capstone-root {
      color-scheme: light;
      --bg: #f8fafc;
      --surface: #ffffff;
      --ink: #0f172a;
      --muted: #475569;
      --border: #cbd5e1;
      --brand: #1d4ed8;
      --brand-soft: #eff6ff;
      --ok: #15803d;
    }
    .capstone-root[data-theme="dark"] {
      color-scheme: dark;
      --bg: #020617;
      --surface: #0f172a;
      --ink: #f8fafc;
      --muted: #94a3b8;
      --border: #334155;
      --brand: #38bdf8;
      --brand-soft: #0c4a6e;
      --ok: #4ade80;
    }
  }

  @layer layout {
    .capstone-root {
      padding: 1.15rem;
      border-radius: 1rem;
      background: var(--bg);
      color: var(--ink);
      border: 1px solid var(--border);
      font-family: system-ui, sans-serif;
      display: grid;
      gap: 1rem;
    }
    .top-bar {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: space-between;
      gap: 0.75rem;
      padding-block-end: 0.85rem;
      border-block-end: 1px solid var(--border);
    }
    .catalog-grid {
      display: grid;
      grid-template-columns: repeat(auto-fit, minmax(min(13.5rem, 100%), 1fr));
      gap: 0.9rem;
    }
    .slot {
      container: course-card / inline-size;
    }
    .slot-featured {
      grid-column: 1 / -1;
    }
  }

  @layer components {
    .toolbar-actions { display: flex; flex-wrap: wrap; gap: 0.5rem; }
    .ctrl-btn {
      padding: 0.45rem 0.85rem;
      border-radius: 0.5rem;
      border: 1px solid var(--border);
      background: var(--surface);
      color: var(--ink);
      font-size: 0.84rem;
      font-weight: 600;
      cursor: pointer;
    }
    .ctrl-btn:focus-visible, .course-cta:focus-visible {
      outline: 3px solid var(--brand);
      outline-offset: 2px;
    }
    .course-card {
      content-visibility: auto;
      contain-intrinsic-size: auto 10rem;
      display: grid;
      gap: 0.8rem;
      padding: 1rem;
      border-radius: 0.85rem;
      border: 1px solid var(--border);
      border-inline-start: 4px solid var(--card-accent, var(--brand));
      background: var(--surface);
      transition: transform 180ms ease-out;
    }
    .course-card:hover { transform: translateY(-2px); }
    .course-visual {
      display: grid;
      place-items: center;
      padding: 0.75rem;
      border-radius: 0.65rem;
      background: var(--brand-soft);
    }
    .donut-ring {
      inline-size: 4.5rem;
      aspect-ratio: 1;
      border-radius: 50%;
      display: grid;
      place-items: center;
      font-weight: 800;
      font-size: 0.9rem;
      font-variant-numeric: tabular-nums;
      color: var(--ink);
      background:
        radial-gradient(closest-side, var(--surface) 73%, transparent 74%),
        conic-gradient(var(--brand) var(--pct, 100%), var(--border) 0);
    }
    .course-title {
      margin: 0 0 0.3rem;
      font-size: clamp(0.98rem, 0.85rem + 2cqi, 1.35rem);
      text-wrap: balance;
    }
    .course-desc {
      margin: 0 0 0.7rem;
      font-size: 0.85rem;
      line-height: 1.75;
      color: var(--muted);
    }
    .course-cta {
      display: inline-flex;
      align-items: center;
      gap: 0.35rem;
      padding: 0.4rem 0.85rem;
      border-radius: 0.5rem;
      background: var(--brand);
      color: #ffffff;
      text-decoration: none;
      font-size: 0.84rem;
      font-weight: 700;
    }
    .capstone-root[data-theme="dark"] .course-cta { color: #020617; }

    /* تحوّل ذكي عبر @container عندما توضع البطاقة في صف عريض! */
    @container course-card (inline-size >= 24rem) {
      .course-card {
        grid-template-columns: 7.5rem 1fr;
        align-items: center;
      }
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .course-card { transition: none; }
    .course-card:hover { transform: none; }
  }
</style>

<section id="academy-capstone" class="capstone-root" dir="rtl" data-theme="light">
  <header class="top-bar">
    <div>
      <strong style="font-size:1.05rem;">أكاديمية سند — مشروع التخرج الشامل لـ CSS</strong>
      <div style="font-size:0.82rem; color:var(--muted);">@layer + Tokens + Grid + @container + RTL/LTR + WCAG 2.2</div>
    </div>
    <div class="toolbar-actions">
      <button type="button" class="ctrl-btn" onclick="const r=document.getElementById('academy-capstone'); r.dataset.theme=r.dataset.theme==='dark'?'light':'dark';">تبديل الوضع الداكن/الفاتح</button>
      <button type="button" class="ctrl-btn" onclick="const r=document.getElementById('academy-capstone'); r.dir=r.dir==='rtl'?'ltr':'rtl';">تبديل RTL / LTR</button>
    </div>
  </header>

  <div class="catalog-grid">
    <div class="slot slot-featured">
      <article class="course-card" style="--pct: 100%; --card-accent: var(--ok);">
        <div class="course-visual"><div class="donut-ring">100%</div></div>
        <div>
          <h3 class="course-title">مسار CSS الجامعي الكامل (31 درسًا — بطاقة مميزة بـ @container)</h3>
          <p class="course-desc">بفضل <code>grid-column: 1 / -1</code> و<code>@container (inline-size &gt;= 24rem)</code> تتحول هذه البطاقة أفقيًا تلقائيًا، بينما تستخدم البطاقتان أسفلها الكود نفسه عموديًا!</p>
          <a class="course-cta" href="#done">مكتمل بالكامل ✓</a>
        </div>
      </article>
    </div>

    <div class="slot">
      <article class="course-card" style="--pct: 100%;">
        <div class="course-visual"><div class="donut-ring">100%</div></div>
        <div>
          <h3 class="course-title">مسار HTML5</h3>
          <p class="course-desc">28 درسًا جامعيًا + 112 سؤال اختبار مشروح.</p>
          <a class="course-cta" href="#html">استعراض</a>
        </div>
      </article>
    </div>

    <div class="slot">
      <article class="course-card" style="--pct: 25%;">
        <div class="course-visual"><div class="donut-ring">25%</div></div>
        <div>
          <h3 class="course-title">مسار JavaScript</h3>
          <p class="course-desc">المرحلة القادمة مباشرة بعمق جامعي كامل!</p>
          <a class="course-cta" href="#js">قريبًا</a>
        </div>
      </article>
    </div>
  </div>
</section>`,
    quiz: [
      {
        questionAr:
          "لماذا نكتب `minmax(min(15.5rem, 100%), 1fr)` بدل `minmax(15.5rem, 1fr)` في شبكة `repeat(auto-fit, ...)` المتجاوبة؟",
        questionEn:
          "Why write `minmax(min(15.5rem, 100%), 1fr)` instead of `minmax(15.5rem, 1fr)` in an `auto-fit` responsive grid?",
        optionsAr: [
          "لزيادة عدد الأعمدة في سطح المكتب.",
          "لمنع التجاوز الأفقي على الشاشات أو الحاويات الأضيق من `15.5rem`، حيث يتقلص الحد الأدنى تلقائيًا إلى `100%`.",
          "لإلغاء `gap` على الهواتف.",
          "لأن `minmax()` لا يقبل `rem` وحده.",
        ],
        optionsEn: [
          "To add extra desktop columns.",
          "To prevent horizontal overflow whenever the viewport or container is narrower than `15.5rem`, gracefully capping the minimum at `100%`.",
          "To remove `gap` on mobile.",
          "Because `minmax()` rejects bare `rem`.",
        ],
        answer: 1,
        explanationAr:
          "تُحصّن `min(15.5rem, 100%)` الشبكة ضد التمرير الأفقي حتى على أصغر الشاشات أو عند تكبير الخط `200%`.",
        explanationEn:
          "Guarding the lower bound with `min(15.5rem, 100%)` eliminates overflow on narrow screens and high zoom levels.",
      },
      {
        questionAr:
          "في المشروع الختامي، كيف تحوّلت بطاقة CSS المميزة إلى تخطيط أفقي من عمودين بينما بقيت البطاقتان أسفلها عموديتين باستخدام فئة `.course-card` نفسها؟",
        questionEn:
          "In the capstone project, how did the featured card render horizontally while the two cards below stayed vertical using the exact same `.course-card` class?",
        optionsAr: [
          "عبر تكرار ملف CSS كامل باسم مختلف.",
          "لأن البطاقة المميزة تمددت بعرض الشبكة (`grid-column: 1 / -1`) فحققت شرط `@container course-card (inline-size >= 24rem)` بينما بقيت حاويتا البطاقتين أسفلها أضيق.",
          "باستخدام `float: left` و`!important`.",
          "عبر تغيير حجم نافذة المتصفح بـJavaScript.",
        ],
        optionsEn: [
          "By duplicating the entire CSS ruleset under a new class.",
          "Because the featured slot spanned full width (`grid-column: 1 / -1`), crossing `@container course-card (inline-size >= 24rem)`, while the two slots below stayed narrower.",
          "Using `float: left` and `!important`.",
          "By resizing the viewport via JavaScript.",
        ],
        answer: 1,
        explanationAr:
          "هذا هو جوهر قوة الجمع بين CSS Grid و`@container`: مكوّن واحد مرن يتكيّف مع أي خانة يوضع فيها.",
        explanationEn:
          "Combining CSS Grid spans with `@container` lets a single component adapt naturally to whichever slot it occupies.",
      },
      {
        questionAr:
          "كيف غيّر زر تبديل الوضع الداكن في المشروع الختامي ألوان الخلفية والنصوص والحدود وحلقات التقدم والروابط دفعة واحدة؟",
        questionEn:
          "How did the theme toggle button update backgrounds, text, borders, progress rings, and links simultaneously in the capstone?",
        optionsAr: [
          "بتعديل `style` لكل عنصر في الصفحة بـJavaScript.",
          'بتبديل السمة `data-theme="dark"` على الجذر، ما أعاد تعيين Semantic Custom Properties و`color-scheme: dark` التي يعتمد عليها كل مكوّن.',
          "بإعادة تحميل الصفحة من الخادم.",
          "باستبدال جميع فئات HTML.",
        ],
        optionsEn: [
          "By mutating inline styles on every DOM element with JS.",
          'By toggling `data-theme="dark"` on the root, which reassigned the Semantic Custom Properties and `color-scheme: dark` consumed by every component.',
          "By reloading the page from the server.",
          "By rewriting every HTML class name.",
        ],
        answer: 1,
        explanationAr:
          "تُعد إعادة تعيين الـSemantic Tokens عند تبديل `data-theme` أنظف وأسرع معمارية سمات في تطبيقات الويب الحديثة.",
        explanationEn:
          "Reassigning semantic tokens via `data-theme` cleanly re-themes the entire component tree in one DOM attribute flip.",
      },
      {
        questionAr:
          "أي مجموعة فحوص تمثّل قائمة التحقق الهندسية الكاملة قبل شحن أي واجهة CSS للإنتاج؟",
        questionEn:
          "Which checklist represents a complete engineering QA audit before shipping a CSS interface to production?",
        optionsAr: [
          "فحص شاشة سطح المكتب `1440px` بالوضع الفاتح فقط.",
          "فحص `320px` بلا تمرير أفقي، وتكبير `200%`، وثنائية `RTL/LTR`، والوضع الداكن، وتباين WCAG، وتنقل `Tab`، و`prefers-reduced-motion`.",
          "إضافة `!important` لكل خاصية لضمان ثباتها.",
          "إخفاء أشرطة التمرير بـ`overflow: hidden` على `body`.",
        ],
        optionsEn: [
          "Checking a `1440px` light-mode desktop monitor only.",
          "Auditing `320px` overflow, `200%` zoom, `RTL/LTR`, dark mode, WCAG contrast, `Tab` focus visibility, and `prefers-reduced-motion`.",
          "Adding `!important` to every rule.",
          "Setting `overflow: hidden` on `body`.",
        ],
        answer: 1,
        explanationAr:
          "التحقق الشامل عبر العرض الضيق والتكبير والاتجاهات والإتاحة والحركة هو ما يميّز الإنتاج الاحترافي عن النماذج الأولية.",
        explanationEn:
          "Auditing narrow viewports, zoom, RTL/LTR, themes, focus, contrast, and reduced motion separates production engineering from prototypes.",
      },
    ],
  },
];
