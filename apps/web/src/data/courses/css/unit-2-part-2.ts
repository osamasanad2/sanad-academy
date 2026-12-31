import type { CourseLesson } from "@/data/course-types";

export const cssUnit2Part2: CourseLesson[] = [
  {
    slug: "overflow",
    titleAr:
      "تجاوز المحتوى وسياق التنسيق (`overflow`, `clip`, `flow-root`, `scrollbar-gutter`)",
    titleEn:
      "Overflow, `clip` vs. `hidden`, `flow-root`, and scroll ergonomics",
    summaryAr:
      "فهم فلسفة CSS في منع فقدان البيانات (`visible`)، الفرق الهندسي الحاسم بين `overflow: hidden` و`overflow: clip` وتأثيرهما على `position: sticky`، سياق التنسيق الكتلي (`BFC` و`display: flow-root`)، التفاف الكلمات الطويلة والقص النصي، وتثبيت حافة التمرير (`scrollbar-gutter`) ومنع سلسلة التمرير (`overscroll-behavior`).",
    summaryEn:
      "Understand CSS's data-loss prevention default (`visible`), the crucial difference between `overflow: hidden` and `overflow: clip` for `position: sticky`, Block Formatting Contexts (`display: flow-root`), text wrapping/clamping, `scrollbar-gutter`, and `overscroll-behavior`.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Overflow",
    prerequisitesAr: [
      "فهم نموذج الصندوق والقياس الجوهري (`min-inline-size`, `max-block-size`).",
    ],
    prerequisitesEn: [
      "Understanding of the Box Model and intrinsic sizing (`min-inline-size`, `max-block-size`).",
    ],
    objectivesAr: [
      "المقارنة الدقيقة بين قيم `overflow` الخمس: `visible`, `hidden`, `clip`, `auto`, و`scroll`.",
      "تشخيص سبب تعطّل `position: sticky` عند وجود سلف يحمل `overflow: hidden` وحلّه باستخدام `overflow: clip`.",
      "إنشاء سياق تنسيق كتلي (`BFC`) نظيف عبر `display: flow-root` دون المخاطرة بقصّ الظلال أو القوائم المنسدلة.",
      "ضبط التفاف الروابط الطويلة (`overflow-wrap: anywhere`)، وقص النصوص، وتثبيت الشريط (`scrollbar-gutter: stable`)، وإتاحة الحاويات القابلة للتمرير عبر لوحة المفاتيح.",
    ],
    objectivesEn: [
      "Compare all five `overflow` values: `visible`, `hidden`, `clip`, `auto`, and `scroll`.",
      "Explain why `overflow: hidden` on an ancestor breaks `position: sticky` and solve it cleanly with `overflow: clip`.",
      "Create a clean Block Formatting Context (`BFC`) via `display: flow-root` without risking clipped shadows or popovers.",
      "Handle long strings (`overflow-wrap: anywhere`), text truncation, `scrollbar-gutter: stable`, and keyboard-accessible scroll regions.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "لماذا يختار المتصفح `overflow: visible` افتراضيًا؟ والفرق الحاسم بين `hidden` و`clip`",
          en: "Why CSS defaults to `overflow: visible`, and `overflow: hidden` vs. `overflow: clip`",
        },
        paragraphs: {
          ar: [
            "صُممت CSS بقاعدة ذهبية واضحة: **«تجنّب فقدان البيانات أولًا»**. لهذا فإن القيمة الافتراضية لـ`overflow` هي **`visible`** — فيظهر النص المتجاوز خارج الصندوق (رغم قبحه البصري) بدل أن يختفي بصمت فلا يكتشف المطوّر ولا المستخدم ضياع فقرة مهمة! وتأتي بقية القيم للتحكم الواعي: **`auto`** (لا يُظهر شريط تمرير إلا عند الحاجة الفعلية)، و**`scroll`** (يفرض إظهار مسار التمرير دائمًا)، و**`hidden`**، و**`clip`**.",
            "يغفل الكثير من المطوّرين عن الفرق العميق بين **`overflow: hidden`** و**`overflow: clip`**: الخاصية `overflow: hidden` **تُنشئ حاوية تمرير برمجية (`Scroll Container`)** (يمكن لـJavaScript تحريكها عبر `element.scrollTop`)، والأخطر من ذلك أنها **تعطّل `position: sticky` على أي عنصر ابن بداخلها** كما تحوّل المحور الآخر من `visible` إلى `auto` تلقائيًا! أما القيمة الحديثة **`overflow: clip`** فتقصّ الرسم عند حدود الصندوق **دون إنشاء حاوية تمرير**؛ ولذلك **لا تكسر `position: sticky` إطلاقًا**، ويمكن تطبيقها على محور واحد (`overflow-x: clip`) مع بقاء `overflow-y: visible` حقيقيًا، بل وتدعم **`overflow-clip-margin: 12px`** للسماح بظهور الظلال الخفيفة حول البطاقة قبل القصّ!",
          ],
          en: [
            "CSS prioritizes **avoiding silent data loss**: `overflow: visible` is the default so overflowing text remains visible (and obvious during QA) instead of vanishing unnoticed. When intentional containment is required, **`auto`** adds scrollbars only on overflow, **`scroll`** reserves scrollbar tracks unconditionally, and **`hidden`** vs. **`clip`** crop excess paint.",
            "Understanding **`overflow: hidden` vs. `overflow: clip`** solves one of CSS's biggest headaches: `overflow: hidden` **creates a programmatic scroll container** (`element.scrollTop` still works), forces the opposite `visible` axis to compute to `auto`, and **breaks `position: sticky`** on descendants! By contrast, **`overflow: clip`** crops visuals *without* creating a scroll container—so **`position: sticky` keeps working**, single-axis `overflow-x: clip` leaves `overflow-y: visible` intact, and **`overflow-clip-margin`** even lets box shadows breathe outside the clip edge.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة قيم `overflow` الخمس في محرك المتصفح",
            en: "Engine behavior of the five `overflow` values",
          },
          headers: {
            ar: [
              "القيمة",
              "ينشئ حاوية تمرير؟",
              "يعطّل `position: sticky` للأبناء؟",
              "الاستخدام الأمثل",
            ],
            en: [
              "Value",
              "Creates scroll container?",
              "Breaks descendant `position: sticky`?",
              "Best use case",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`visible`",
                "لا",
                "لا",
                "الافتراضي لمنع ضياع المحتوى.",
              ],
              cellsEn: [
                "`visible`",
                "No",
                "No",
                "Default; avoids silent data loss.",
              ],
            },
            {
              cellsAr: [
                "`auto`",
                "نعم (عند الحاجة)",
                "نعم (يصبح السلف الملتصق به)",
                "كتل الشيفرة والجداول العريضة والقوائم الطويلة.",
              ],
              cellsEn: [
                "`auto`",
                "Yes (when overflowing)",
                "Becomes the sticky scrollport",
                "Code blocks, wide data tables, scrollable panes.",
              ],
            },
            {
              cellsAr: [
                "`scroll`",
                "نعم (دائمًا)",
                "نعم",
                "حالات نادرة تطلب شريط تمرير ثابتًا (فضّل `scrollbar-gutter`).",
              ],
              cellsEn: [
                "`scroll`",
                "Yes (always)",
                "Yes",
                "Rare fixed-scrollbar UIs (prefer `scrollbar-gutter`).",
              ],
            },
            {
              cellsAr: [
                "`hidden`",
                "نعم (برمجيًا فقط)",
                "نعم! (سبب شائع لتعطّل sticky)",
                "عندما تحتاج تمريرًا برمجيًا عبر JS فقط دون أشرطة مرئية.",
              ],
              cellsEn: [
                "`hidden`",
                "Yes (programmatic)",
                "Yes! (classic sticky bug)",
                "Programmatic JS carousels/scrollports without scrollbars.",
              ],
            },
            {
              cellsAr: [
                "`clip`",
                "لا",
                "لا! (يحافظ على `sticky`)",
                "قصّ الزخارف والخلفيات المتجاوزة على الصفحة أو البطاقات.",
              ],
              cellsEn: [
                "`clip`",
                "No",
                "No! (`sticky` stays intact)",
                "Clipping decorative overflows without breaking sticky headers.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "سياق التنسيق الكتلي (`BFC` و`display: flow-root`) والتفاف النصوص والقص",
          en: "Block Formatting Context (`display: flow-root`), word wrapping, and text clamping",
        },
        paragraphs: {
          ar: [
            "قديمًا، كان المطوّرون يضعون `overflow: hidden` على الحاويات فقط لاحتواء العناصر العائمة (`float`) أو منع انهيار الهوامش (`Margin Collapse`) لأن ذلك ينشئ **سياق تنسيق كتلي (`Block Formatting Context - BFC`)** — لكن بثمن باهظ هو قصّ القوائم المنسدلة والظلال! اليوم توفّر CSS الحل الصريح النظيف: **`display: flow-root;`** الذي ينشئ `BFC` معزولًا تمامًا دون أي قصّ بصري أو أثر جانبي.",
            "لمعالجة الكلمات والروابط الطويلة غير المنقطعة (مثل رموز `UUID` أو روابط URL) التي تكسر الهواتف، استخدم **`overflow-wrap: anywhere;`** (يسمح بكسر الكلمة فقط إذا تجاوزت السطر، ويُؤخذ بالحسبان في حساب `min-content` داخل Flex/Grid!). أما للاقتطاع بعلامة الحذف `...` في سطر واحد فتجتمع ثلاث خصائص: `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`، وللاقتطاع متعدد الأسطر يُستخدم `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden;` (مع مراعاة عدم إخفاء معلومات جوهرية بلا طريقة لقراءتها كاملة).",
          ],
          en: [
            "Developers historically slapped `overflow: hidden` onto containers solely to establish a **Block Formatting Context (`BFC`)** for clearing floats or stopping margin collapse—accidentally clipping shadows and dropdowns. Modern CSS provides the purpose-built **`display: flow-root;`**, creating a BFC with zero clipping side effects.",
            "To keep long unbreakable tokens (URLs, hashes) from blowing out mobile cards, declare **`overflow-wrap: anywhere;`** (which also informs `min-content` sizing in Flex/Grid). For single-line ellipsis combine `white-space: nowrap; overflow: hidden; text-overflow: ellipsis;`; for multi-line clamping use `display: -webkit-box; -webkit-box-orient: vertical; -webkit-line-clamp: 3; overflow: hidden;`—while ensuring critical content remains reachable.",
          ],
        },
      },
      {
        title: {
          ar: "تجربة التمرير المتقدمة (`scrollbar-gutter`, `overscroll-behavior`) وإتاحة لوحة المفاتيح",
          en: "Scroll ergonomics (`scrollbar-gutter`, `overscroll-behavior`) and keyboard accessibility",
        },
        paragraphs: {
          ar: [
            "عندما تفتح نافذة منبثقة أو يتبدل طول صفحة بين قصير وطويل في أنظمة تعرض شريط تمرير كلاسيكي (مثل Windows)، تقفز الصفحة أفقيًا بنحو `15px`! تحلّ الخاصية **`scrollbar-gutter: stable;`** هذا القفز بحجز مساحة الشريط مسبقًا بثبات. كما تحلّ الخاصية **`overscroll-behavior: contain;`** إزعاج **سلسلة التمرير (`Scroll Chaining`)** داخل القوائم الجانبية والنوافذ الحوارية (`Modal`)؛ فعندما تصل نهاية القائمة لا ينتقل التمرير فجأة إلى الصفحة الخلفية!",
            'وأخيرًا، تفصيلة إتاحة يجهلها كثيرون: إذا كان لديك حاوية قابلة للتمرير مثل كتلة كود أو جدول (`overflow-x: auto`) **لا تحتوي على روابط أو أزرار بداخلها**، فلن يستطيع مستخدم لوحة المفاتيح الوصول إليها لتمريرها بالأسهم في معظم المتصفحات! لإتاحتها وفق **`WCAG 2.1.1 Keyboard`**، أضف لها `tabindex="0"` مع `role="region"` و`aria-label="..."` وتصميم `:focus-visible` واضح.',
          ],
          en: [
            "On platforms with classic scrollbars, pages jump horizontally by ~`15px` whenever content crosses the viewport height threshold. **`scrollbar-gutter: stable;`** reserves the track space upfront to eliminate layout shift. Inside sidebars and modals, **`overscroll-behavior: contain;`** stops **scroll chaining** so reaching the bottom of a dialog never scrolls the underlying page.",
            'One vital accessibility detail (`WCAG 2.1.1 Keyboard`): a scrollable region (`overflow-x: auto`) with no focusable descendants (like a `<pre>` code block or read-only table) cannot be scrolled with arrow keys by keyboard-only users! Make it focusable with `tabindex="0"`, `role="region"`, a descriptive `aria-label`, and a clear `:focus-visible` outline.',
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* قائمة جانبية لا تسرّب التمرير للصفحة ولا تقفز عند ظهور الشريط */
.sidebar-scroll {
  max-block-size: 18rem;
  overflow-y: auto;
  scrollbar-gutter: stable;
  overscroll-behavior: contain;
}

/* قسم صفحة يقص الزخارف دون كسر position: sticky بداخله */
.page-section {
  overflow-x: clip;
  overflow-clip-margin: 0.5rem;
}

/* سياق تنسيق كتلي نظيف دون قص */
.float-container {
  display: flow-root;
}`,
          expectedOutput: "قائمة جانبية بارتفاع أقصى 18rem تمرّر داخليًا دون تسريب للصفحة،\nومكان شريط التمرير محجوز فلا يقفز المحتوى",
          explanation: {
            ar: "ثلاث خصائص حديثة تحل مشكلات حقيقية في الإنتاج: `overscroll-behavior: contain`، و`overflow-x: clip` للحفاظ على `sticky`، و`display: flow-root` بدل `overflow: hidden`.",
            en: "Three modern production fixes: `overscroll-behavior: contain`, `overflow-x: clip` preserving `sticky`, and `display: flow-root` replacing `overflow: hidden` hacks.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "قاعدة إتاحة للحاويات القابلة للتمرير",
            en: "Keyboard accessibility rule for scrollable containers",
          },
          body: {
            ar: 'كل حاوية لها `overflow: auto` وتعرض نصًا أو جدولًا للقراءة فقط (دون أزرار داخلية) ينبغي أن تحمل `tabindex="0" role="region" aria-label="وصف واضح"` حتى يتمكن مستخدم لوحة المفاتيح من التركيز عليها وتمريرها بالأسهم.',
            en: 'Every read-only scrollable box (`overflow: auto`) without interactive children should include `tabindex="0" role="region" aria-label="..."` so keyboard users can focus and scroll it with arrow keys.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `overflow-x: hidden` على `body` أو `html` لإخفاء مشكلة تخطيط",
          en: "Slapping `overflow-x: hidden` on `body` to hide layout bugs",
        },
        body: {
          ar: "هذا يخفي العرض دون علاج السبب ويعطّل `position: sticky` في الصفحة كلها! أصلح العنصر المسبّب للتجاوز أولًا، وإذا احتجت قصّ زخرفة جانبية فاستخدم `overflow-x: clip`.",
          en: "This masks the root layout bug and breaks `position: sticky` across the page. Fix the overflowing element first, or use `overflow-x: clip` for intentional decorative clipping.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: إصلاح عنوان ملتصق (`sticky`) معطّل وبناء حاوية كود ميسّرة",
          en: "Hands-on exercise: rescue a broken `sticky` header and build an accessible scroll box",
        },
        prompt: {
          ar: 'أنشئ قسمًا يحتوي على شريط عنوان `position: sticky; top: 0;` داخل حاوية تحتاج قصّ دائرة زخرفية متجاوزة. استخدم `overflow: clip` حتى يظل العنوان ملتصقًا أثناء التمرير، وأضف بأسفله صندوق كود قابل للتمرير أفقيًا يحمل `tabindex="0"` و`scrollbar-gutter: stable`.',
          en: 'Build a section with a `position: sticky; top: 0;` header inside a container that clips a decorative circle using `overflow: clip` (keeping sticky alive), plus a keyboard-focusable scrollable code box with `tabindex="0"` and `scrollbar-gutter: stable`.',
        },
        requirements: {
          ar: [
            "استخدام `overflow: clip` بدل `overflow: hidden` على الغلاف الذي يضم العنصر `sticky`.",
            "تطبيق `overscroll-behavior: contain` على الحاوية القابلة للتمرير.",
            'إضافة `tabindex="0"` و`role="region"` و`:focus-visible` على صندوق التمرير.',
          ],
          en: [
            "Use `overflow: clip` instead of `overflow: hidden` on the wrapper containing the `sticky` bar.",
            "Set `overscroll-behavior: contain` on the scrollable pane.",
            'Add `tabindex="0"`, `role="region"`, and `:focus-visible` on the scrollable code region.',
          ],
        },
        hint: {
          ar: "تأكد أن العنصر القابل للتمرير هو الذي يحمل `max-block-size` و`overflow-y: auto`، بينما الغلاف الزخرفي الداخلي يحمل `overflow-x: clip`.",
          en: "Give the outer scroll viewport `max-block-size` and `overflow-y: auto`, and put `overflow-x: clip` on the decorative wrapper inside.",
        },
        solution: {
          language: "CSS",
          code: `.scroll-pane {\n  max-block-size: 12rem;\n  overflow-y: auto;\n  overscroll-behavior: contain;\n  scrollbar-gutter: stable;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n.sticky-bar {\n  position: sticky;\n  inset-block-start: 0;\n  padding: 0.6rem 1rem;\n  background: #1e3a8a;\n  color: #ffffff;\n}\n.code-region {\n  overflow-x: auto;\n  padding: 0.75rem;\n}\n.code-region:focus-visible {\n  outline: 2px solid #2563eb;\n  outline-offset: -2px;\n}`,
          explanation: {
            ar: "يبقى `.sticky-bar` ملتصقًا في أعلى الحاوية، ولا يتسرب التمرير للخارج، ويمكن لمستخدم لوحة المفاتيح تمرير `.code-region`.",
            en: "`.sticky-bar` stays pinned, scroll chaining is contained, and keyboard users can focus and scroll `.code-region`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`overflow: visible` هو الافتراضي لمنع فقدان البيانات الصامت.",
      "استخدم `overflow: clip` بدل `hidden` لقصّ الزوائد دون تعطيل `position: sticky` أو إنشاء حاوية تمرير.",
      "استخدم `display: flow-root` لإنشاء `BFC` نظيف دون قصّ الظلال.",
      'استخدم `scrollbar-gutter: stable` و`overscroll-behavior: contain` وأضف `tabindex="0"` لصناديق التمرير غير التفاعلية.',
    ],
    takeawaysEn: [
      "`overflow: visible` is the default to prevent silent data loss.",
      "Prefer `overflow: clip` over `hidden` to crop decorative paint without breaking `position: sticky`.",
      "Use `display: flow-root` to establish a clean BFC without accidental clipping.",
      'Combine `scrollbar-gutter: stable`, `overscroll-behavior: contain`, and `tabindex="0"` for smooth, accessible scroll regions.',
    ],
    glossary: [
      {
        term: "Block Formatting Context (BFC)",
        definition: {
          ar: "نطاق تخطيط مستقل يحتوي بداخله العناصر العائمة ويمنع انهيار الهوامش مع خارجه؛ أنظف طريقة لإنشائه هي `display: flow-root`.",
          en: "An isolated layout region that contains floats and prevents margin collapse across its boundary; cleanly created via `display: flow-root`.",
        },
      },
      {
        term: "Scroll Chaining",
        definition: {
          ar: "انتقال التمرير تلقائيًا من حاوية داخلية وصلت لنهايتها إلى الصفحة الأم؛ يُمنع باستخدام `overscroll-behavior: contain`.",
          en: "Scroll momentum propagating from an inner scroll container to the outer page once it hits its limit; prevented with `overscroll-behavior: contain`.",
        },
      },
      {
        term: "overflow: clip",
        definition: {
          ar: "قصّ بصري خالص للمحتوى المتجاوز دون إنشاء حاوية تمرير برمجية ودون تعطيل `position: sticky`.",
          en: "Pure visual clipping of overflowing content without creating a scroll container or breaking `position: sticky`.",
        },
      },
    ],
    code: `<style>
  .overflow-lab {
    display: grid;
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  .sticky-scroll {
    max-block-size: 11.5rem;
    overflow-y: auto;
    overscroll-behavior: contain;
    scrollbar-gutter: stable;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
  }
  .sticky-wrapper {
    /* جرّب تغيير clip إلى hidden ولاحظ تعطّل الشريط الملتصق! */
    overflow-x: clip;
  }
  .sticky-header {
    position: sticky;
    inset-block-start: 0;
    padding: 0.6rem 1rem;
    background: #1d4ed8;
    color: #ffffff;
    font-weight: 700;
  }
  .sticky-body {
    padding: 0.85rem 1rem;
    display: grid;
    gap: 0.65rem;
  }
  .token-wrap {
    padding: 0.6rem 0.75rem;
    border-radius: 0.5rem;
    background: #f1f5f9;
    overflow-wrap: anywhere;
    font-family: monospace;
    font-size: 0.85rem;
  }
  .code-scroll {
    overflow-x: auto;
    padding: 0.75rem 1rem;
    border-radius: 0.5rem;
    background: #0f172a;
    color: #e2e8f0;
    font-family: monospace;
    font-size: 0.85rem;
    white-space: nowrap;
  }
  .code-scroll:focus-visible {
    outline: 3px solid #38bdf8;
    outline-offset: 2px;
  }
</style>

<div class="overflow-lab">
  <div class="sticky-scroll" tabindex="0" role="region" aria-label="تجربة التمرير والالتصاق">
    <div class="sticky-wrapper">
      <div class="sticky-header">عنوان ملتصق (يعمل بفضل overflow-x: clip)</div>
      <div class="sticky-body">
        <p style="margin:0;">مرّر للأسفل داخل هذا الصندوق؛ لن يتسرب التمرير للصفحة بفضل <code>overscroll-behavior: contain</code>.</p>
        <div class="token-wrap">overflow-wrap:anywhere → super-long-unbreakable-token-0192837465-abcdef-9876543210-sanad-academy</div>
        <p style="margin:0;">سطر إضافي لاختبار التمرير العمودي واستقرار <code>scrollbar-gutter: stable</code>.</p>
        <p style="margin:0;">نهاية المحتوى داخل الحاوية الملتصقة.</p>
      </div>
    </div>
  </div>

  <div class="code-scroll" tabindex="0" role="region" aria-label="شيفرة قابلة للتمرير بالأسهم">
    GET /api/v1/courses/css/lessons/overflow?include=glossary,exercises,quiz&amp;lang=ar&amp;format=textbook_json HTTP/2
  </div>
</div>`,
    quiz: [
      {
        questionAr:
          "ما السبب الهندسي الذي يجعل `overflow: clip` يتفوّق على `overflow: hidden` عند قصّ زخرفة داخل قسم يحتوي على عنوان `position: sticky`؟",
        questionEn:
          "Why does `overflow: clip` outperform `overflow: hidden` when cropping decorative overflow inside a section that contains a `position: sticky` header?",
        optionsAr: [
          "لأن `overflow: clip` أسرع في تحميل الخطوط.",
          "لأن `clip` يقصّ بصريًا دون إنشاء حاوية تمرير، فلا يعطّل `position: sticky` عكس `hidden`.",
          "لأن `hidden` يعمل فقط على الصور.",
          "لأن `clip` يحذف العنصر من DOM.",
        ],
        optionsEn: [
          "`overflow: clip` loads web fonts faster.",
          "`clip` crops visuals without creating a scroll container, so `position: sticky` keeps working unlike with `hidden`.",
          "`hidden` only works on images.",
          "`clip` removes overflowing nodes from the DOM.",
        ],
        answer: 1,
        explanationAr:
          "ينشئ `overflow: hidden` حاوية تمرير برمجية فيلتصق `sticky` بها بدل منفذ العرض، بينما لا ينشئ `clip` حاوية تمرير فيبقى `sticky` سليمًا.",
        explanationEn:
          "`overflow: hidden` creates a scrollport that traps `position: sticky`, whereas `overflow: clip` only clips paint and leaves `sticky` intact.",
      },
      {
        questionAr:
          "ما البديل الحديث النظيف لـ`overflow: hidden` عندما يكون هدفك الوحيد إنشاء سياق تنسيق كتلي (`BFC`) لمنع انهيار الهوامش أو احتواء العناصر العائمة؟",
        questionEn:
          "What is the clean modern replacement for `overflow: hidden` when your only goal is creating a Block Formatting Context (`BFC`)?",
        optionsAr: [
          "`display: inline-block`",
          "`display: flow-root`",
          "`visibility: hidden`",
          "`overflow: scroll`",
        ],
        optionsEn: [
          "`display: inline-block`",
          "`display: flow-root`",
          "`visibility: hidden`",
          "`overflow: scroll`",
        ],
        answer: 1,
        explanationAr:
          "تُنشئ `display: flow-root` سياق تنسيق كتلي جديدًا (`BFC`) دون أي قصّ للظلال أو القوائم المنسدلة أو التأثير على `sticky`.",
        explanationEn:
          "`display: flow-root` establishes a BFC explicitly with zero clipping or sticky-positioning side effects.",
      },
      {
        questionAr:
          "ما وظيفة الخاصية `overscroll-behavior: contain` على نافذة حوارية (`Modal`) قابلة للتمرير؟",
        questionEn:
          "What does `overscroll-behavior: contain` do on a scrollable modal dialog?",
        optionsAr: [
          "تخفي شريط التمرير كليًا.",
          "تمنع انتقال التمرير (`Scroll Chaining`) إلى الصفحة الخلفية عند بلوغ أعلى أو أسفل النافذة.",
          "تجبر النص على الالتفاف في سطر واحد.",
          "تقفل حجم النافذة على `100vh`.",
        ],
        optionsEn: [
          "Hides the scrollbar completely.",
          "Prevents scroll chaining to the underlying page when the modal hits its top or bottom scroll boundary.",
          "Forces single-line text wrapping.",
          "Locks modal height to `100vh`.",
        ],
        answer: 1,
        explanationAr:
          "تحجز `overscroll-behavior: contain` زخم التمرير داخل الحاوية نفسها فلا تتحرك الصفحة الخلفية بشكل مزعج.",
        explanationEn:
          "`overscroll-behavior: contain` stops scroll boundaries from propagating to ancestor scrollports.",
      },
      {
        questionAr:
          "كيف تجعل حاوية كود للقراءة فقط (`overflow-x: auto`) قابلة للتمرير عبر لوحة المفاتيح وفق `WCAG 2.1.1`؟",
        questionEn:
          "How do you make a read-only scrollable code container (`overflow-x: auto`) keyboard-accessible under `WCAG 2.1.1`?",
        optionsAr: [
          "بإضافة `cursor: pointer` فقط.",
          'بإضافة `tabindex="0"` مع `role="region"` و`aria-label` ومؤشر `:focus-visible` واضح.',
          "باستبدال `auto` بـ`hidden`.",
          "بإضافة `user-select: none`.",
        ],
        optionsEn: [
          "Add `cursor: pointer`.",
          'Add `tabindex="0"`, `role="region"`, an `aria-label`, and a clear `:focus-visible` outline.',
          "Switch `auto` to `hidden`.",
          "Set `user-select: none`.",
        ],
        answer: 1,
        explanationAr:
          'إضافة `tabindex="0"` تضع الحاوية في تسلسل مفتاح `Tab` ليتمكن مستخدم لوحة المفاتيح من التركيز عليها وتمريرها بالأسهم. أما cursor: pointer فيغيّر شكل المؤشر فقط ولا يجعل الحاوية قابلة للتركيز.',
        explanationEn:
          '`tabindex="0"` puts the scrollable region in the tab order so keyboard users can focus and scroll it with arrow keys. cursor: pointer only changes the pointer shape; it never makes the container focusable.',
      },
    ],
  },
  {
    slug: "images-media-forms",
    titleAr:
      "العناصر الاستبدالية والوسائط والنماذج (`object-fit`, `accent-color`, `appearance`)",
    titleEn: "Replaced elements, media, and accessible form styling",
    summaryAr:
      "فهم طبيعة العناصر الاستبدالية (`<img>`, `<video>`, `<iframe>`) وحل فراغ خط الأساس السفلي، إتقان `object-fit` و`object-position`، تنسيق عناصر النماذج عبر `font: inherit` و`accent-color` و`color-scheme` و`:user-invalid`، ومحاذير `appearance: none` والأمان على الخادم.",
    summaryEn:
      "Master replaced elements (`<img>`, `<video>`, `<iframe>`), fixing the inline baseline gap, `object-fit`/`object-position`, safe form styling (`font: inherit`, `accent-color`, `color-scheme`, `:user-invalid`), `appearance: none` accessibility pitfalls, and server-side validation boundaries.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Images_media_forms",
    prerequisitesAr: [
      "إتقان نموذج الصندوق و`aspect-ratio` والإرث في CSS.",
      "معرفة عناصر النماذج الدلالية في HTML5 (`<label>`, `<input>`, `<select>`, `<textarea>`).",
    ],
    prerequisitesEn: [
      "Mastery of the Box Model, `aspect-ratio`, and CSS inheritance.",
      "Knowledge of semantic HTML5 form controls (`<label>`, `<input>`, `<select>`, `<textarea>`).",
    ],
    objectivesAr: [
      "شرح لماذا تُعامل `<img>` و`<video>` و`<iframe>` كعناصر استبدالية (`Replaced Elements`) وكيف نضبط أساسها المتجاوب دون فراغ أسفل الصورة.",
      "التمييز الدقيق بين `object-fit: cover` و`contain` وتوجيه نقطة التركيز عبر `object-position`.",
      "إصلاح عدم وراثة الخطوط في النماذج عبر `font: inherit` وتنسيق عناصر الاختيار الحديثة بـ`accent-color` و`caret-color` و`:user-invalid`.",
      "تطبيق قواعد الإتاحة والأمان عند استخدام `appearance: none` وعدم الاعتماد على CSS أبدًا للتحقق أو الصلاحيات.",
    ],
    objectivesEn: [
      "Explain why `<img>`, `<video>`, and `<iframe>` are replaced elements and eliminate the stray baseline gap under inline images.",
      "Combine `object-fit` (`cover`, `contain`) with `object-position` for distortion-free focal framing.",
      "Fix non-inherited form typography via `font: inherit` and style native controls cleanly with `accent-color`, `caret-color`, and `:user-invalid`.",
      "Apply accessibility and security guardrails around `appearance: none`, never treating CSS hiding as authorization or validation.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "العناصر الاستبدالية (`Replaced Elements`) و`object-fit` و`object-position`",
          en: "Replaced elements, baseline gap removal, and `object-fit` / `object-position`",
        },
        paragraphs: {
          ar: [
            "تختلف عناصر مثل `<img>` و`<video>` و`<canvas>` و`<iframe>` عن `<div>` و`<p>` بأنها **عناصر استبدالية (`Replaced Elements`)**: فمحتواها يأتي من مورد خارجي يحمل **أبعادًا جوهرية ونسبة أبعاد أصلية** خارجة عن نموذج الصندوق النصي لـCSS. ولأن `<img>` يكون افتراضيًا `display: inline`، يترك المتصفح أسفله **فراغًا غامضًا (~4px)** مخصّصًا لأذيال الحروف الهابطة (`g`, `y`, `p` — `Descender Space`)! القاعدة التأسيسية القياسية في كل مشروع حديث هي: **`img, picture, video, svg, canvas { display: block; max-inline-size: 100%; block-size: auto; }`**، فهي تزيل الفراغ السفلي وتمنع تجاوز الوسائط لحاويتها.",
            "عندما تفرض على صورة صندوقًا بنسبة محددة (مثلاً `aspect-ratio: 16 / 9` أو صورة رمزية دائرية `1 / 1`)، فإن القيمة الافتراضية `object-fit: fill` **تمطّ الصورة وتشوّهها**! لحماية النسبة الأصلية للصورة استخدم **`object-fit: cover`** (تملأ الإطار كاملًا وتقصّ الزائد بأناقة) أو **`object-fit: contain`** (تظهر الصورة كاملة دون قصّ، مثالية لشعارات المنتجات). ومع `cover`، تضبط **`object-position: 50% 20%`** نقطة الارتكاز حتى لا تُقطع رؤوس الأشخاص في الصور الشخصية!",
          ],
          en: [
            "`<img>`, `<video>`, `<canvas>`, and `<iframe>` are **replaced elements**: their rendering is supplied by an external resource with intrinsic dimensions and aspect ratio. Because `<img>` defaults to `display: inline`, browsers reserve ~`4px` beneath it for typographic descenders (`g`, `y`, `p`). Every modern stylesheet starts with **`img, picture, video, svg, canvas { display: block; max-inline-size: 100%; block-size: auto; }`** to eliminate that baseline gap and prevent horizontal overflow.",
            "When constraining an image to a fixed frame (e.g. `aspect-ratio: 16 / 9` or circular avatars), the default `object-fit: fill` stretches and distorts it! Use **`object-fit: cover`** to fill cleanly while preserving aspect ratio (pairing with **`object-position: 50% 20%`** so portrait heads are never cropped off), or **`object-fit: contain`** for product photos and logos that must remain uncropped.",
          ],
        },
      },
      {
        title: {
          ar: "تنسيق النماذج بذكاء: `font: inherit`، `accent-color`، `color-scheme`، و`:user-invalid`",
          en: "Smart native form styling: `font: inherit`, `accent-color`, `color-scheme`, and `:user-invalid`",
        },
        paragraphs: {
          ar: [
            "يستغرب المطوّرون دائمًا: لماذا يظهر `<input>` و`<button>` و`<textarea>` و`<select>` بخط النظام الصغير الرمادي رغم ضبط `font-family` و`font-size` على `body`؟ لأن ورقة أنماط المتصفح تعيّن لها خطوطًا صريحة تمنع الإرث! الحل النظيف بسطر واحد هو: **`input, button, textarea, select { font: inherit; color: inherit; }`**.",
            "بدل إعادة اختراع مربعات الاختيار (`checkbox`) وأزرار الراديو (`radio`) وشريط التمرير (`range`) من الصفر وتعريض الإتاحة للخطر، توفّر CSS الحديثة خصائص أصيلة فائقة النظافة: **`accent-color: #1d4ed8;`** تلوّن جميع هذه الضوابط بهوية موقعك بينما **يحسب المتصفح تلقائيًا لون علامة الصح لضمان تباين WCAG**! و**`caret-color`** تلوّن مؤشر الكتابة داخل الحقول، و**`color-scheme: light dark;`** تضمن تحوّل التقويم المدمج وأشرطة التمرير للوضع الداكن تلقائيًا، و**`field-sizing: content;`** تجعل `<textarea>` يتمدد تلقائيًا مع كتابة المستخدم دون JavaScript!",
            "وفي تنسيق التحقق البصري، تجنّب الفئة الزائفة `:invalid` وحدها لأنها تلوّن الحقل الفارغ بالأحمر الغاضب **قبل أن يلمسه المستخدم أصلًا**! استخدم الفئة الحديثة **`:user-invalid`** (و`:user-valid`) التي لا تنشط إلا **بعد تفاعل المستخدم** مع الحقل أو محاولة إرسال النموذج.",
          ],
          en: [
            "Why do `<input>`, `<button>`, `<textarea>`, and `<select>` ignore your `body` font? User-Agent stylesheets set explicit system fonts on form controls. One reset line fixes it across your app: **`input, button, textarea, select { font: inherit; color: inherit; }`**.",
            "Instead of rebuilding checkboxes, radios, range sliders, and progress bars from scratch, leverage native CSS primitives: **`accent-color: #1d4ed8;`** brands them while the browser **automatically chooses a high-contrast checkmark color**; **`caret-color`** styles the text insertion beam; **`color-scheme: light dark;`** themes built-in date pickers and scrollbars; and **`field-sizing: content;`** auto-grows textareas without JavaScript.",
            "For validation styling, skip eager `:invalid`—which flashes red errors on empty fields before the user even types! Use **`:user-invalid`** and **`:user-valid`**, which activate only *after* user interaction or form submission.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* أساس الوسائط والنماذج الحديث */
img, video, svg {
  display: block;
  max-inline-size: 100%;
  block-size: auto;
}

input, button, textarea, select {
  font: inherit;
  color: inherit;
}

form {
  accent-color: #1d4ed8;     /* يلوّن checkbox/radio/range بتباين تلقائي */
  caret-color: #1d4ed8;
}

/* يلوّن الخطأ فقط بعد تفاعل المستخدم (وليس عند فتح الصفحة!) */
input:user-invalid {
  border-color: #dc2626;
  background-color: #fef2f2;
}
input:user-valid {
  border-color: #15803d;
}`,
          expectedOutput: "حقول بخط الصفحة نفسه، checkbox/radio بلون #1d4ed8\nحقل خاطئ بعد التفاعل ← حد #dc2626 وخلفية #fef2f2\nحقل صحيح بعد التفاعل ← حد #15803d",
          explanation: {
            ar: "نجمع إعادة ضبط نظيفة للوسائط والنماذج مع `accent-color` و`:user-invalid` لتجربة إدخال محترفة دون كسر ضوابط المتصفح الأصلية.",
            en: "Combines a clean media/form baseline with `accent-color` and `:user-invalid` for respectful, accessible form UX.",
          },
        },
      },
      {
        title: {
          ar: "محاذير `appearance: none` والحدود الأمنية للتحقق بالواجهة",
          en: "`appearance: none` accessibility guardrails and security validation boundaries",
        },
        paragraphs: {
          ar: [
            "تُزيل الخاصية **`appearance: none;`** الشكل الأصلي الذي يرسمه نظام التشغيل لعنصر النموذج (مثل سهم `<select>` أو إطار `checkbox`). لا تستخدمها إلا إذا كنت مستعدًا لتحمل مسؤولية كاملة عن إعادة رسم: حالة التحديد (`:checked`)، حالة التركيز (`:focus-visible`)، حالة التعطيل (`:disabled`)، ودعم وضع التباين العالي (`forced-colors`)، وحجم هدف اللمس (`≥ 44×44px` أو `24×24px` كحد أدنى في WCAG 2.2).",
          ],
          en: [
            "**`appearance: none;`** strips OS-native chrome from form controls. Only apply it when you are prepared to manually rebuild `:checked`, `:focus-visible`, `:disabled`, `forced-colors` High Contrast indicators, and compliant touch targets (`WCAG 2.2 Target Size`).",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "حد أمني غير قابل للتفاوض: CSS ليست أداة تحقق أو صلاحيات!",
            en: "Non-negotiable security boundary: CSS is never validation or authorization!",
          },
          body: {
            ar: "إخفاء زر إداري بـ`display: none` أو تعطيل النقر بـ`pointer-events: none` أو الاعتماد على `:valid` و`required` في HTML/CSS هو **تحسين بصري لتجربة المستخدم فقط**؛ يمكن لأي مهاجم تجاوزها بثانية واحدة عبر DevTools أو `curl`. يجب التحقق الصارم من كل مدخل (`Server-Side Validation`) ومن كل صلاحية على الخادم دائمًا.",
            en: "Hiding admin buttons with `display: none`, blocking clicks with `pointer-events: none`, or styling `:valid` is **UX polish only**—trivially bypassed via DevTools or `curl`. Enforce strict server-side validation and authorization on every request.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "وضع `font-size` أصغر من `16px` لحقول `<input>` على هواتف iOS",
          en: "Setting `<input>` `font-size` below `16px` on iOS Safari",
        },
        body: {
          ar: "يقوم متصفح Safari على iOS بتكبير الصفحة قسريًا (Auto-Zoom) عند النقر على أي حقل يقل خطه عن `16px` (`1rem`)، مما يربك المستخدم. اجعل خط الحقول `1rem` على الأقل على الهواتف.",
          en: "iOS Safari auto-zooms the viewport whenever an `<input>` has a font size under `16px` (`1rem`), disorienting users. Keep input font size at least `1rem` on mobile.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: نموذج تسجيل ميسّر مع `accent-color` و`:user-invalid`",
          en: "Hands-on exercise: build an accessible form with `accent-color` and `:user-invalid`",
        },
        prompt: {
          ar: 'نسّق نموذج اشتراك يتضمن: حقل بريد إلكتروني (`type="email" required`)، ومربع اختيار (`checkbox`) ملوّن بـ`accent-color`، وزر إرسال يرث الخط عبر `font: inherit`، مع إبراز الخطأ عبر `:user-invalid` فقط بعد التفاعل، وإطار صورة (`aspect-ratio: 16 / 9`) يستخدم `object-fit: cover`.',
          en: "Style a signup form with a required email input, an `accent-color` checkbox, a `font: inherit` button, `:user-invalid` feedback, and a `16 / 9` `object-fit: cover` banner.",
        },
        requirements: {
          ar: [
            "توريث الخط واللون لجميع عناصر النموذج (`font: inherit`).",
            "استخدام `accent-color` بدل إخفاء `checkbox` بـ`appearance: none`.",
            "استخدام `:user-invalid` بدل `:invalid`.",
          ],
          en: [
            "Inherit typography on all form controls (`font: inherit`).",
            "Use native `accent-color` rather than rebuilding checkboxes with `appearance: none`.",
            "Use `:user-invalid` instead of eager `:invalid`.",
          ],
        },
        hint: {
          ar: 'أضف `min-block-size: 2.75rem` للحقول والأزرار لراحة اللمس، وتأكد من وجود `<label for="...">` مرتبط بكل حقل.',
          en: 'Give inputs and buttons `min-block-size: 2.75rem` for comfortable touch targets and pair every input with an explicit `<label for="...">`.',
        },
        solution: {
          language: "CSS",
          code: `.signup-form {\n  display: grid;\n  gap: 0.85rem;\n  max-inline-size: 26rem;\n  accent-color: #1d4ed8;\n}\n.signup-form :is(input, button) {\n  font: inherit;\n}\n.signup-form input[type="email"] {\n  min-block-size: 2.75rem;\n  padding-inline: 0.75rem;\n  border: 1.5px solid #cbd5e1;\n  border-radius: 0.5rem;\n}\n.signup-form input:user-invalid {\n  border-color: #dc2626;\n  background: #fef2f2;\n}\n.signup-form input:focus-visible,\n.signup-form button:focus-visible {\n  outline: 2px solid #1d4ed8;\n  outline-offset: 2px;\n}`,
          explanation: {
            ar: "نموذج نظيف يحترم لوحة المفاتيح وتكبير الخط واللمس ولا يزعج المستخدم برسائل خطأ مبكرة.",
            en: "Clean, touch-friendly, keyboard-accessible form that waits until user interaction before showing invalid borders.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أضف دائمًا `img, video, svg { display: block; max-inline-size: 100%; block-size: auto; }` لإزالة فراغ خط الأساس ومنع التجاوز.",
      "استخدم `object-fit: cover` مع `object-position` للصور ذات الإطار الثابت دون تشويه.",
      "اجعل النماذج ترث خط الصفحة بـ`font: inherit`، ولوّن ضوابطها الأصيلة بـ`accent-color`، وتحقّق بصريًا بـ`:user-invalid`.",
      "لا تعتمد أبدًا على CSS لإخفاء صلاحيات أو التحقق الأمني — التحقق الحقيقي يتم على الخادم دائمًا.",
    ],
    takeawaysEn: [
      "Start with `img, video, svg { display: block; max-inline-size: 100%; block-size: auto; }` to kill the baseline gap and prevent overflow.",
      "Pair `object-fit: cover` with `object-position` for distortion-free framed media.",
      "Normalize controls with `font: inherit`, brand native widgets via `accent-color`, and highlight errors respectfully via `:user-invalid`.",
      "Never mistake CSS visibility or `:valid` for security—always validate and authorize on the server.",
    ],
    glossary: [
      {
        term: "Replaced Element",
        definition: {
          ar: "عنصر HTML يُستبدل محتواه بمورد خارجي ذي أبعاد جوهرية (مثل `<img>`, `<video>`, `<iframe>`, `<canvas>`).",
          en: "An HTML element whose visual content comes from an external resource with intrinsic dimensions (`<img>`, `<video>`, `<iframe>`, `<canvas>`).",
        },
      },
      {
        term: "accent-color",
        definition: {
          ar: "خاصية CSS حديثة تلوّن عناصر النماذج الأصلية (`checkbox`, `radio`, `range`, `progress`) مع ضمان تباين تلقائي.",
          en: "A native CSS property that tints checkboxes, radios, range sliders, and progress bars while auto-maintaining contrast.",
        },
      },
      {
        term: ":user-invalid",
        definition: {
          ar: "فئة زائفة تطابق الحقل غير الصالح فقط بعد أن يتفاعل معه المستخدم أو يحاول إرسال النموذج.",
          en: "A pseudo-class matching invalid form controls only after user interaction or submission attempt.",
        },
      },
    ],
    code: `<style>
  .media-form-lab {
    display: grid;
    gap: 1.25rem;
    max-inline-size: 30rem;
    font-family: system-ui, sans-serif;
    accent-color: #1d4ed8;
    caret-color: #1d4ed8;
  }
  .media-frame {
    aspect-ratio: 16 / 7;
    border-radius: 0.75rem;
    overflow: hidden;
    border: 1px solid #cbd5e1;
  }
  .media-frame svg {
    display: block;
    inline-size: 100%;
    block-size: 100%;
    object-fit: cover;
  }
  .clean-form {
    display: grid;
    gap: 0.85rem;
    padding: 1rem;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
  }
  .clean-form :is(input, button, select) {
    font: inherit;
    color: inherit;
  }
  .field { display: grid; gap: 0.35rem; }
  .field input[type="email"] {
    min-block-size: 2.75rem;
    padding-inline: 0.75rem;
    border: 1.5px solid #cbd5e1;
    border-radius: 0.5rem;
  }
  .field input:user-invalid {
    border-color: #dc2626;
    background: #fef2f2;
  }
  .field input:user-valid {
    border-color: #15803d;
  }
  .check-row {
    display: flex;
    align-items: center;
    gap: 0.5rem;
  }
  .check-row input { inline-size: 1.15rem; block-size: 1.15rem; }
  .submit-btn {
    min-block-size: 2.75rem;
    border: none;
    border-radius: 0.5rem;
    background: #1d4ed8;
    color: #ffffff;
    font-weight: 600;
    cursor: pointer;
  }
  .clean-form :focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }
</style>

<div class="media-form-lab">
  <div class="media-frame">
    <svg viewBox="0 0 640 280" role="img" aria-label="رسم توضيحي لعناصر الوسائط المتجاوبة">
      <defs>
        <linearGradient id="g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stop-color="#1d4ed8"/>
          <stop offset="100%" stop-color="#0ea5e9"/>
        </linearGradient>
      </defs>
      <rect width="640" height="280" fill="url(#g)"/>
      <circle cx="510" cy="80" r="65" fill="rgba(255,255,255,0.18)"/>
      <text x="320" y="150" text-anchor="middle" fill="#ffffff" font-size="28" font-family="system-ui, sans-serif" font-weight="700">aspect-ratio + display: block</text>
    </svg>
  </div>

  <form class="clean-form" onsubmit="event.preventDefault();">
    <div class="field">
      <label for="demo-email">البريد الإلكتروني (جرّب كتابة نص خاطئ ثم الخروج من الحقل):</label>
      <input id="demo-email" type="email" required placeholder="student@sanad.academy" />
    </div>
    <label class="check-row">
      <input type="checkbox" checked />
      <span>مربع اختيار ملوّن أصليًا بـ <code>accent-color</code></span>
    </label>
    <button type="submit" class="submit-btn">إرسال تجريبي (يرث الخط بـ font: inherit)</button>
  </form>
</div>`,
    quiz: [
      {
        questionAr:
          "ما سبب ظهور فراغ صغير (~4px) أسفل عنصر `<img>` داخل بطاقة، وما الحل القياسي له؟",
        questionEn:
          "Why does a mysterious ~`4px` gap appear below an `<img>` inside a container, and what is the standard fix?",
        optionsAr: [
          "بسبب `margin-bottom` افتراضي من المتصفح، والحل `margin: 0`.",
          "لأن `<img>` عنصر `inline` افتراضيًا فيحجز المتصفح مساحة لأذيال الحروف الهابطة، والحل `display: block`.",
          "لأن الصور لا تدعم `border-box`.",
          "بسبب `object-fit: cover`.",
        ],
        optionsEn: [
          "A default browser `margin-bottom`; fix with `margin: 0`.",
          "`<img>` defaults to `display: inline` and aligns to the text baseline (leaving descender space); fix with `display: block`.",
          "Images ignore `border-box`.",
          "Caused by `object-fit: cover`.",
        ],
        answer: 1,
        explanationAr:
          "يحاذي العنصر السطري `<img>` خط الأساس النصي تاركًا فراغًا لأذيال الحروف الهابطة (`g, p, y`)؛ تحويله إلى `display: block` يزيل الفراغ فورًا.",
        explanationEn:
          "Inline images sit on the text baseline, reserving descender space below; switching to `display: block` eliminates the gap cleanly.",
      },
      {
        questionAr:
          "لماذا تُفضّل الفئة الزائفة `:user-invalid` على `:invalid` عند تنسيق أخطاء حقول النماذج؟",
        questionEn:
          "Why is `:user-invalid` preferred over `:invalid` for form error styling?",
        optionsAr: [
          "لأن `:user-invalid` تعمل فقط مع البريد الإلكتروني.",
          "لأن `:invalid` تلوّن الحقل الفارغ كخطأ فور تحميل الصفحة، بينما `:user-invalid` تنتظر حتى يتفاعل المستخدم أو يرسل النموذج.",
          "لأن `:user-invalid` تمنع الهجمات على الخادم.",
          "لأن `:invalid` ملغاة من CSS.",
        ],
        optionsEn: [
          "`:user-invalid` only targets email fields.",
          "`:invalid` flags empty required inputs red on initial page load, whereas `:user-invalid` waits until user interaction or submit.",
          "`:user-invalid` blocks server attacks.",
          "`:invalid` was removed from CSS.",
        ],
        answer: 1,
        explanationAr:
          "تحترم `:user-invalid` تجربة المستخدم فلا تُظهر حدودًا حمراء مربكة قبل أن يبدأ بالكتابة.",
        explanationEn:
          "`:user-invalid` avoids premature red error styling before the user has even interacted with the control.",
      },
      {
        questionAr:
          "ما الميزة الكبرى لاستخدام `accent-color` مقارنة بإعادة بناء `checkbox` بالكامل عبر `appearance: none`؟",
        questionEn:
          "What is the major advantage of `accent-color` over rebuilding a checkbox from scratch with `appearance: none`?",
        optionsAr: [
          "يحذف لوحة المفاتيح عن المربع.",
          "يلوّن الضابط بهوية الموقع مع الحفاظ على سلوك الإتاحة الأصلي وحساب تباين علامة التحديد تلقائيًا.",
          "يحوّل المربع إلى زر إرسال.",
          "يمنع إرسال القيمة إلى الخادم.",
        ],
        optionsEn: [
          "It removes keyboard focus.",
          "It brands native controls while preserving built-in accessibility, High Contrast support, and automatic checkmark contrast.",
          "It converts checkboxes into submit buttons.",
          "It blocks form submission.",
        ],
        answer: 1,
        explanationAr:
          "تحافظ `accent-color` على كل مزايا الإتاحة والاختبار عبر المتصفحات وتضبط لون العلامة الداخلية تلقائيًا لتباين عالٍ.",
        explanationEn:
          "`accent-color` preserves native semantics, keyboard behavior, and automatic WCAG checkmark contrast in one line.",
      },
      {
        questionAr:
          "إذا أخفيت زرًا إداريًا حساسًا باستخدام `display: none` و`pointer-events: none`، فهل يكفي هذا لحماية العملية؟",
        questionEn:
          "If you hide a sensitive admin action button using `display: none` and `pointer-events: none`, is that sufficient protection?",
        optionsAr: [
          "نعم، لأن المستخدم لا يرى الزر ولا يستطيع نقره.",
          "نعم، إذا أضفت `!important`.",
          "لا إطلاقًا؛ يمكن تجاوز CSS بسهولة عبر DevTools أو إرسال طلب HTTP مباشر، ويجب فرض التحقق والصلاحيات على الخادم.",
          "نعم، في وضع `https` فقط.",
        ],
        optionsEn: [
          "Yes, because users cannot see or click it.",
          "Yes, if combined with `!important`.",
          "Never; CSS is trivially bypassed via DevTools or direct HTTP requests—authorization and validation MUST run on the server.",
          "Yes, over HTTPS.",
        ],
        answer: 2,
        explanationAr:
          "التحكم في الواجهة عبر CSS هو للعرض فقط؛ كل قرار أمني أو صلاحية يجب أن يُفحص في الخادم.",
        explanationEn:
          "Client-side CSS is purely presentational; security and access control must always be enforced server-side.",
      },
    ],
  },
  {
    slug: "css-tables",
    titleAr: "تنسيق الجداول البيانية الاحترافية والاستجابة الميسّرة",
    titleEn: "Styling professional data tables and accessible responsiveness",
    summaryAr:
      "بناء جداول بيانية واضحة وسريعة القراءة: `border-collapse` مقابل `separate` مع `border-spacing`، خوارزمية `table-layout: fixed`، الأرقام الجدولية `tabular-nums` والمحاذاة المنطقية، الرؤوس الملتصقة `thead th { position: sticky }`، والتجاوب على الهواتف دون تدمير دلالات قارئات الشاشة.",
    summaryEn:
      "Design crisp, scannable data tables: `border-collapse` vs. `separate` + `border-spacing`, deterministic `table-layout: fixed`, `tabular-nums` alignment, sticky headers, and mobile scrolling without breaking screen-reader table semantics.",
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Tables",
    prerequisitesAr: [
      'إتقان بنية جداول HTML الدلالية (`<caption>`, `<thead>`, `<tbody>`, `<th scope="col|row">`).',
      "فهم `overflow-x: auto` والخصائص المنطقية (`text-align: start/end`).",
    ],
    prerequisitesEn: [
      'Knowledge of semantic HTML tables (`<caption>`, `<thead>`, `<tbody>`, `<th scope="col|row">`).',
      "Familiarity with `overflow-x: auto` and logical alignment (`text-align: start/end`).",
    ],
    objectivesAr: [
      "الاختيار الواعي بين `border-collapse: collapse` و`border-collapse: separate` (لا سيما مع الزوايا الدائرية والرؤوس الملتصقة).",
      "تسريع تصيير الجداول الكبيرة وضبط عرض الأعمدة بدقة عبر `table-layout: fixed`.",
      "تحسين قراءة البيانات العددية بـ`font-variant-numeric: tabular-nums` والمحاذاة المنطقية وتظليل الصفوف الزوجية.",
      "جعل الجداول متجاوبة على الهواتف مع الحفاظ على `display: table` حتى لا تفقد قارئات الشاشة التنقل بين الصفوف والأعمدة.",
    ],
    objectivesEn: [
      "Choose deliberately between `border-collapse: collapse` and `separate` (especially for rounded corners and sticky header borders).",
      "Accelerate rendering and enforce predictable column widths with `table-layout: fixed`.",
      "Elevate numeric legibility with `font-variant-numeric: tabular-nums`, logical alignment, and subtle zebra striping.",
      "Make wide tables responsive without overriding `display: table` and breaking screen-reader table navigation.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "`border-collapse` مقابل `separate`، و`table-layout: fixed` مقابل `auto`",
          en: "`border-collapse` vs. `separate`, and `table-layout: fixed` vs. `auto`",
        },
        paragraphs: {
          ar: [
            "افتراضيًا تستخدم الجداول `border-collapse: separate` مع `border-spacing: 2px`، مما يرسم حدين مزدوجين بين كل خليتين. لتحويلها إلى شبكة نظيفة بحدود مشتركة رفيعة، نكتب **`border-collapse: collapse;`**. لكن هناك حالتان عمليتان يُفضّل فيهما **`border-collapse: separate; border-spacing: 0;`**: (1) عندما تريد **زوايا دائرية (`border-radius`)** للجدول نفسه (التي لا تعمل مباشرة مع `collapse` إلا عبر غلاف `overflow: hidden`)، و(2) عندما تستخدم **`thead th { position: sticky; top: 0; }`** لأن الحدود السفلية للرأس الملتصق قد تختفي أثناء التمرير مع `collapse` بينما تبقى ملتصقة وثابتة مع `separate`!",
            "أما **`table-layout`** فتغيّر خوارزمية المتصفح بالكامل: في القيمة الافتراضية **`auto`** يضطر المتصفح لقراءة **كل خلايا الجدول (ولو 5000 صف!)** قبل حساب عرض الأعمدة، فتتمدد الأعمدة بعشوائية. أما **`table-layout: fixed`** فيحسب عرض الأعمدة من **الصف الأول (`<thead>` أو `<colgroup>`) فقط**، مما يعطي أداءً فوريًا وتوزيعًا ثابتًا متوقعًا (مع ضرورة تحديد عرض الأعمدة بوضوح وإضافة `overflow-wrap: anywhere` للخلايا النصية).",
          ],
          en: [
            "Tables default to `border-collapse: separate` with `2px` cell gaps. Setting **`border-collapse: collapse;`** merges adjacent borders into crisp single hairlines. Yet **`border-collapse: separate; border-spacing: 0;`** still wins in two real-world cases: (1) direct `border-radius` on the table itself, and (2) **`thead th { position: sticky; top: 0; }`**—because collapsed bottom borders often detach and scroll away beneath sticky headers, while separate borders stay crisp!",
            "**`table-layout: auto`** forces the engine to scan *every single row* before finalizing column widths. **`table-layout: fixed`** computes widths strictly from the first row (`<thead>` or `<colgroup>`), rendering large datasets much faster with deterministic column proportions.",
          ],
        },
      },
      {
        title: {
          ar: "طباعة البيانات (`tabular-nums`، المحاذاة المنطقية، التظليل، والرأس الملتصق)",
          en: "Data typography (`tabular-nums`, logical alignment, zebra striping, sticky headers)",
        },
        paragraphs: {
          ar: [
            "في الجداول المالية والعلمية، تأتي التفاصيل الطباعية بالفارق الاحترافي الكبير: ضع **`font-variant-numeric: tabular-nums;`** على خلايا الأرقام لتتساوى عروض الأرقام `0–9` فتصطف الفواصل العشرية والآحاد والعشرات عموديًا كالمسطرة! وحاذِ النصوص إلى البداية المنطقية (`text-align: start`) والأرقام إلى النهاية المنطقية (`text-align: end`) حتى يعمل الجدول بسلاسة في العربية (RTL) والإنجليزية (LTR).",
            "اجعل التمييز اللوني خفيفًا ومريحًا للعين: استخدم `tbody tr:nth-child(even)` لتظليل متناوب هادئ (`#f8fafc`)، مع `tbody tr:hover` خفيف يساعد العين على تتبّع الصف العريض، وحدود أفقية فقط (`border-block-end`) بدل شبكة كثيفة من الخطوط العمودية التي تشتّت القارئ. ولا تنسَ **`caption-side: top`** (أو `bottom`) لتنسيق عنوان الجدول الدلالي `<caption>` بوضوح.",
          ],
          en: [
            "Small typographic choices transform financial and scientific tables: apply **`font-variant-numeric: tabular-nums;`** to numeric cells so digits `0–9` share uniform advance width and decimal points align vertically. Align text to `text-align: start` and numbers to `text-align: end` for native RTL and LTR harmony.",
            "Keep visual chrome restrained: prefer subtle horizontal dividers (`border-block-end`) over noisy vertical gridlines, add soft zebra striping (`tbody tr:nth-child(even)`) plus a gentle row `:hover` highlight, and style the semantic `<caption>` via `caption-side`.",
          ],
        },
        code: {
          language: "CSS",
          snippet: `.table-scroll {
  overflow-x: auto;
  border: 1px solid #cbd5e1;
  border-radius: 0.75rem;
}

.data-table {
  inline-size: 100%;
  border-collapse: separate;
  border-spacing: 0;
}

.data-table thead th {
  position: sticky;
  inset-block-start: 0;
  background: #f1f5f9;
  border-block-end: 2px solid #cbd5e1;
  text-align: start;
}

.data-table :is(th, td) {
  padding: 0.75rem 1rem;
  border-block-end: 1px solid #e2e8f0;
}

.data-table .num {
  text-align: end;
  font-variant-numeric: tabular-nums;
}`,
          expectedOutput: "جدول بعرض 100%، رأسه ملتصق بالأعلى أثناء التمرير،\nالأرقام محاذاة للنهاية بأرقام ثابتة العرض (tabular-nums)",
          explanation: {
            ar: "تُبقي `border-collapse: separate; border-spacing: 0;` حدّ الرأس الملتصق ظاهرًا أثناء التمرير، بينما تضمن `tabular-nums` اصطفاف الأرقام بدقة.",
            en: "`border-collapse: separate; border-spacing: 0;` keeps sticky header borders attached while `tabular-nums` aligns numeric columns.",
          },
        },
      },
      {
        title: {
          ar: "الاستجابة الميسّرة للجداول: لا تدمّر دلالات `display: table`!",
          en: "Accessible responsive tables: never destroy `display: table` semantics!",
        },
        paragraphs: {
          ar: [
            'يلجأ بعض المطوّرين على الهواتف إلى تحويل `table, thead, tbody, tr, td { display: block; }` لرصّ الصفوف كبطاقات. احذر: في Safari وVoiceOver وبعض قارئات الشاشة، **تغيير خاصية `display` لعناصر الجدول إلى `block` أو `flex` يمحو دور الجدول من شجرة الإتاحة (`Accessibility Tree`)** فيفقد المستخدم الكفيف القدرة على التنقل بين الصفوف والأعمدة وقراءة عناوين الأعمدة المقابلة لكل خلية! الطريقة الأكثر أمانًا وإتاحة هي إبقاء `display: table` كما هو وتغليف الجدول بحاوية تمرير قابلة للتركيز: `<div class="table-scroll" tabindex="0" role="region" aria-labelledby="table-caption"><table>...</table></div>`.',
          ],
          en: [
            'A common mobile trick forces `table, tr, td { display: block; }` to stack rows into cards. Beware: in Safari/VoiceOver and several assistive technologies, **overriding `display` on table elements strips their table semantics from the Accessibility Tree**, breaking column-header announcements and cell navigation! The safest responsive pattern preserves native `display: table` inside a keyboard-focusable wrapper: `<div class="table-scroll" tabindex="0" role="region" aria-labelledby="caption-id">`.',
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "لا تستخدم الجداول لتخطيط الصفحة أبدًا",
            en: "Never use `<table>` for page layout",
          },
          body: {
            ar: "الجداول مخصّصة حصريًا للبيانات الجدولية ذات الصفوف والأعمدة المتقاطعة. استخدم CSS Grid وFlexbox لتخطيط الصفحات والبطاقات والنماذج.",
            en: "Reserve `<table>` strictly for two-dimensional tabular data. Use CSS Grid and Flexbox for page layouts, cards, and forms.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اختفاء حدود `thead th` الملتصق عند استخدام `border-collapse: collapse`",
          en: "Sticky `thead th` borders vanishing under `border-collapse: collapse`",
        },
        body: {
          ar: "مع `collapse` يظل الحد الفاصل مرتبطًا بالجدول الأساسي لا بالرأس الملتصق في بعض المتصفحات. بدّل إلى `border-collapse: separate; border-spacing: 0;` أو استخدم `box-shadow: inset 0 -1px 0 #cbd5e1`.",
          en: "Collapsed borders can scroll away from sticky headers. Switch to `border-collapse: separate; border-spacing: 0;` or add an inset bottom `box-shadow`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: جدول مقارنة مسارات دراسية برأس ملتصق وأرقام جدولية",
          en: "Hands-on exercise: build a course metrics table with sticky header and `tabular-nums`",
        },
        prompt: {
          ar: 'نسّق جدول بيانات يضم 4 أعمدة (المسار، الدروس، الساعات، نسبة الإنجاز) داخل حاوية تمرير `tabindex="0"` مع رأس ملتصق، وتظليل متناوب هادئ، ومحاذاة `start` للنص و`end` + `tabular-nums` للأرقام.',
          en: "Style a 4-column course metrics table inside a focusable scroll wrapper with a sticky header, subtle zebra rows, logical `start`/`end` alignment, and `tabular-nums` digits.",
        },
        requirements: {
          ar: [
            'تغليف الجدول بـ`.table-wrap` ذي `overflow-x: auto` و`tabindex="0"`.',
            "تطبيق `font-variant-numeric: tabular-nums` و`text-align: end` على خلايا الأرقام.",
            "استخدام `border-collapse: separate; border-spacing: 0;` مع `thead th { position: sticky; }`.",
          ],
          en: [
            "Wrap the table in a focusable `.table-wrap` with `overflow-x: auto`.",
            "Apply `font-variant-numeric: tabular-nums` and `text-align: end` to numeric cells.",
            "Use `border-collapse: separate; border-spacing: 0;` with sticky `thead th`.",
          ],
        },
        hint: {
          ar: "لا تنسَ إزالة الحد السفلي من الصف الأخير `tbody tr:last-child td { border-block-end: none; }` حتى لا يتضاعف مع حد الغلاف الخارجي.",
          en: "Remove the bottom border on `tbody tr:last-child td` so it doesn't double up against the wrapper border.",
        },
        solution: {
          language: "CSS",
          code: `.table-wrap {\n  max-block-size: 14rem;\n  overflow: auto;\n  border: 1px solid #cbd5e1;\n  border-radius: 0.75rem;\n}\n.metrics-table {\n  inline-size: 100%;\n  border-collapse: separate;\n  border-spacing: 0;\n}\n.metrics-table thead th {\n  position: sticky;\n  inset-block-start: 0;\n  background: #f1f5f9;\n  border-block-end: 2px solid #cbd5e1;\n}\n.metrics-table :is(th, td) {\n  padding: 0.65rem 0.9rem;\n  border-block-end: 1px solid #e2e8f0;\n  text-align: start;\n}\n.metrics-table .num {\n  text-align: end;\n  font-variant-numeric: tabular-nums;\n}\n.metrics-table tbody tr:nth-child(even) { background: #f8fafc; }\n.metrics-table tbody tr:last-child td { border-block-end: none; }`,
          explanation: {
            ar: "جدول نظيف وميسّر يدعم RTL وLTR ويحافظ على حدود الرأس الملتصق واصطفاف الأرقام.",
            en: "Clean, accessible RTL/LTR table preserving sticky header borders and crisp numeric alignment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `border-collapse: collapse` للجداول البسيطة، و`separate; border-spacing: 0` مع الرؤوس الملتصقة والزوايا الدائرية.",
      "`table-layout: fixed` يسرّع تصيير الجداول الضخمة ويمنح أعمدة متوقعة.",
      "طبّق `font-variant-numeric: tabular-nums` و`text-align: end` للأرقام و`text-align: start` للنصوص.",
      'غلّف الجدول بحاوية `overflow-x: auto` مع `tabindex="0"` ولا تكسر `display: table`.',
    ],
    takeawaysEn: [
      "Use `border-collapse: collapse` for standard grids, and `separate; border-spacing: 0` when pairing with sticky headers or rounded borders.",
      "`table-layout: fixed` speeds up large table rendering with deterministic column sizing.",
      "Apply `font-variant-numeric: tabular-nums` and logical `start`/`end` alignment for crisp numeric scanning.",
      "Wrap wide tables in a focusable `overflow-x: auto` container instead of breaking `display: table` semantics.",
    ],
    glossary: [
      {
        term: "tabular-nums",
        definition: {
          ar: "قيمة لـ`font-variant-numeric` توحّد عرض الأرقام `0–9` فتصطف الأعمدة العددية عموديًا بدقة.",
          en: "A `font-variant-numeric` value giving every digit `0–9` equal advance width so numeric columns align vertically.",
        },
      },
      {
        term: "table-layout: fixed",
        definition: {
          ar: "خوارزمية تخطيط تحسب عرض أعمدة الجدول من الصف الأول أو `<colgroup>` فقط دون مسح كل الصفوف.",
          en: "A table layout mode computing column widths strictly from the first row or `<colgroup>` for faster, predictable rendering.",
        },
      },
    ],
    code: `<style>
  .table-shell {
    max-block-size: 13.5rem;
    overflow: auto;
    border: 1px solid #cbd5e1;
    border-radius: 0.75rem;
    background: #ffffff;
    font-family: system-ui, sans-serif;
  }
  .table-shell:focus-visible {
    outline: 2px solid #1d4ed8;
    outline-offset: 2px;
  }
  .academy-table {
    inline-size: 100%;
    min-inline-size: 28rem;
    border-collapse: separate;
    border-spacing: 0;
  }
  .academy-table caption {
    caption-side: top;
    padding: 0.75rem 1rem;
    font-weight: 700;
    text-align: start;
    color: #0f172a;
    border-block-end: 1px solid #e2e8f0;
  }
  .academy-table thead th {
    position: sticky;
    inset-block-start: 0;
    background: #f1f5f9;
    color: #334155;
    font-size: 0.85rem;
    border-block-end: 2px solid #cbd5e1;
  }
  .academy-table :is(th, td) {
    padding: 0.65rem 1rem;
    border-block-end: 1px solid #e2e8f0;
    text-align: start;
  }
  .academy-table .num {
    text-align: end;
    font-variant-numeric: tabular-nums;
  }
  .academy-table tbody tr:nth-child(even) {
    background: #f8fafc;
  }
  .academy-table tbody tr:hover {
    background: #eff6ff;
  }
  .academy-table tbody tr:last-child td {
    border-block-end: none;
  }
</style>

<div class="table-shell" tabindex="0" role="region" aria-labelledby="tbl-title">
  <table class="academy-table">
    <caption id="tbl-title">ملخص مسارات أكاديمية سند (مرّر عموديًا لاختبار الرأس الملتصق)</caption>
    <thead>
      <tr>
        <th scope="col">المسار</th>
        <th scope="col" class="num">الدروس</th>
        <th scope="col" class="num">الأسئلة</th>
        <th scope="col" class="num">الإنجاز</th>
      </tr>
    </thead>
    <tbody>
      <tr><th scope="row">HTML5 الجامعي</th><td class="num">28</td><td class="num">112</td><td class="num">100.0%</td></tr>
      <tr><th scope="row">CSS المتقدمة</th><td class="num">31</td><td class="num">124</td><td class="num">51.6%</td></tr>
      <tr><th scope="row">JavaScript الحديثة</th><td class="num">24</td><td class="num">96</td><td class="num">15.0%</td></tr>
      <tr><th scope="row">React 19</th><td class="num">20</td><td class="num">80</td><td class="num">10.0%</td></tr>
      <tr><th scope="row">الأمن السيبراني للويب</th><td class="num">16</td><td class="num">64</td><td class="num">05.0%</td></tr>
    </tbody>
  </table>
</div>`,
    quiz: [
      {
        questionAr:
          "ما وظيفة التصريح `font-variant-numeric: tabular-nums;` داخل خلايا الأرقام في جدول مالي؟",
        questionEn:
          "What does `font-variant-numeric: tabular-nums;` accomplish on numeric cells in a financial table?",
        optionsAr: [
          "يحوّل الأرقام العربية إلى رومانية.",
          "يمنح جميع الأرقام `0–9` عرضًا موحدًا فتصطف الخانات والفواصل العشرية عموديًا بدقة.",
          "يضيف فاصلة آلاف تلقائيًا.",
          "يجبر الجدول على `table-layout: fixed`.",
        ],
        optionsEn: [
          "Converts digits into Roman numerals.",
          "Gives every digit `0–9` equal width so place values and decimal points align vertically.",
          "Inserts thousands separators automatically.",
          "Enables `table-layout: fixed`.",
        ],
        answer: 1,
        explanationAr:
          "الخطوط المتناسبة تعطي الرقم `1` عرضًا أضيق من `8`؛ فتُصلح `tabular-nums` ذلك بجعل كل الأرقام متساوية العرض لتسهيل المقارنة السريعة.",
        explanationEn:
          "Proportional fonts render `1` narrower than `8`; `tabular-nums` enforces monospaced digits for effortless vertical comparison.",
      },
      {
        questionAr:
          'لماذا يُنصح بتغليف الجدول في `<div class="table-scroll">` بدل تحويل `<table>` و`<tr>` إلى `display: block` على الهواتف؟',
        questionEn:
          "Why is wrapping a table in a scrollable container safer than setting `table, tr, td { display: block; }` on mobile?",
        optionsAr: [
          "لأن المتصفحات تمنع `display: block` على الجداول.",
          "لأن تغيير `display` لعناصر الجدول قد يزيل دلالات الجدول من شجرة الإتاحة في بعض قارئات الشاشة، بينما الغلاف القابل للتمرير يحفظها كاملة.",
          "لأن `display: block` يخفي `<caption>` فقط.",
          "لأن التمرير الأفقي أبطأ من `block`.",
        ],
        optionsEn: [
          "Browsers forbid `display: block` on tables.",
          "Overriding `display` on table elements can strip table semantics from the Accessibility Tree in screen readers, while a scroll wrapper preserves them.",
          "`display: block` only hides `<caption>`.",
          "Horizontal scrolling is slower than block stacking.",
        ],
        answer: 1,
        explanationAr:
          "إبقاء `display: table` يحافظ على ارتباط كل خلية بعنوان عمودها وصفّها لمستخدمي قارئات الشاشة.",
        explanationEn:
          "Preserving native `display: table` keeps row/column header associations intact for assistive technology.",
      },
      {
        questionAr:
          "متى تفضّل `border-collapse: separate; border-spacing: 0;` على `border-collapse: collapse;`؟",
        questionEn:
          "When is `border-collapse: separate; border-spacing: 0;` preferred over `border-collapse: collapse;`?",
        optionsAr: [
          "عند الرغبة في دمج حدود الخلايا فقط.",
          "عند استخدام رؤوس جدول ملتصقة (`position: sticky`) أو زوايا دائرية مباشرة على الجدول دون اختفاء الحدود.",
          "في الجداول التي لا تحتوي على `<thead>`.",
          "عند استخدام خطوط monospace فقط.",
        ],
        optionsEn: [
          "Whenever you want merged cell borders.",
          "When combining sticky table headers (`position: sticky`) or rounded outer borders so header borders remain attached while scrolling.",
          "Only on tables without `<thead>`.",
          "Only with monospace fonts.",
        ],
        answer: 1,
        explanationAr:
          "مع `collapse` قد تنفصل الحدود عن `thead th` الملتصق أثناء التمرير؛ بينما تبقى ملتصقة ونظيفة مع `separate; border-spacing: 0`.",
        explanationEn:
          "Separate borders stay attached to sticky `thead th` cells during scroll and play cleanly with border radii.",
      },
      {
        questionAr:
          "كيف يؤثر `table-layout: fixed;` في أداء وتخطيط جدول يضم آلاف الصفوف؟",
        questionEn:
          "How does `table-layout: fixed;` affect layout and performance on a table with thousands of rows?",
        optionsAr: [
          "يمنع التمرير العمودي للجدول.",
          "يحسب المتصفح عرض الأعمدة من الصف الأول (أو `<colgroup>`) فقط، ما يسرّع التصيير ويمنع تغير عرض الأعمدة أثناء التحميل.",
          "يحذف الصفوف الزائدة عن 100 صف.",
          "يخفي حدود الجدول.",
        ],
        optionsEn: [
          "Disables vertical scrolling.",
          "Calculates column widths solely from the first row (or `<colgroup>`), speeding up layout and preventing column jitter.",
          "Truncates tables beyond 100 rows.",
          "Hides all table borders.",
        ],
        answer: 1,
        explanationAr:
          "لا ينتظر المحرك قراءة محتوى كل الصفوف لحساب عرض الأعمدة، فتظهر الصفحة أسرع وبأعمدة ثابتة.",
        explanationEn:
          "The engine resolves column tracks immediately from the first row without waiting to measure all cells.",
      },
    ],
  },
  {
    slug: "css-debugging",
    titleAr: "منهجية تصحيح CSS الاحترافية وفحص DevTools",
    titleEn: "Systematic CSS debugging and DevTools inspection",
    summaryAr:
      "استبدال التخمين العشوائي وإضافة `!important` بمنهجية تشخيص علمية من 5 خطوات: قراءة لوحات `Styles` و`Computed` و`Layout` (طبقات Grid/Flex)، رصد CSS غير النشط (`Inactive CSS`)، محاكاة الحالات والوضع الداكن والتباين العالي، وكشف التجاوز الأفقي دون `Reflow` باستخدام `outline`.",
    summaryEn:
      "Replace guesswork and `!important` trial-and-error with a scientific 5-step debugging methodology: reading DevTools `Styles`, `Computed`, and `Layout` overlays, spotting Inactive CSS, forcing states and media features, and diagnosing horizontal overflow via `outline`.",
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Debugging_CSS",
    prerequisitesAr: [
      "فهم التتالي (`Cascade`)، الأولوية (`Specificity`)، نموذج الصندوق، و`overflow`.",
    ],
    prerequisitesEn: [
      "Understanding of the Cascade, Specificity, the Box Model, and `overflow`.",
    ],
    objectivesAr: [
      "اتباع منهجية تصحيح من 5 خطوات لفحص أي خلل تنسيقي خلال ثوانٍ دون تخمين.",
      "التمييز في لوحة `Styles` بين التصريح المشطوب (خسر التتالي)، والتصريح الخاطئ نحويًا (مثلث تحذير)، و**التصريح غير النشط (`Inactive CSS`)**.",
      "استخدام تبويبة `Computed` للوصول المباشر إلى القاعدة الفائزة وقيمة متغيرات `var(--*)` المحلولة.",
      "كشف أسباب التمرير الأفقي غير المرغوب فيه (`Horizontal Overflow`) ومشكلات RTL ووضع التباين العالي وتكبير 200%.",
    ],
    objectivesEn: [
      "Apply a disciplined 5-step debugging workflow instead of random CSS tweaks.",
      "Distinguish struck-through declarations (lost cascade), invalid syntax warnings, and **Inactive CSS** hints in DevTools.",
      "Trace winning rules and resolved `var(--*)` custom properties via the `Computed` panel.",
      "Hunt down unwanted horizontal overflow, RTL regressions, High Contrast glitches, and 200% zoom failures systematically.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "المنهجية العلمية ذات الخطوات الخمس لتصحيح أي مشكلة CSS",
          en: "The 5-step scientific workflow for debugging any CSS bug",
        },
        paragraphs: {
          ar: [
            'الفرق بين المبتدئ ومهندس الواجهات المحترف ليس في عدم الوقوع في أخطاء CSS، بل في **سرعة التشخيص الحتمي** بدل التعديل العشوائي وإضافة `!important`. اتبع هذه الخطوات الخمس بانتظام: (1) **تحقّق من العنصر في شجرة DOM**: هل العنصر موجود فعلًا ويحمل الفئة والسمات المتوقعة؟ (2) **افحص لوحة `Styles` / `Rules`**: هل طابق محددك العنصر أصلًا؟ إن لم يظهر المحدد فالخطأ في المحدد أو في تحميل الملف أو خطأ نحوي سابق كسر القاعدة! (3) **تتبّع القيمة النهائية في لوحة `Computed`**: افتح السهم بجوار الخاصية لترى القيمة المحسوبة بالبكسل أو اللون النهائي لـ`var(--token)` ورابط القاعدة التي فازت بالتتالي! (4) **افحص `Box Model` و`Layout` (Flex/Grid Overlays)**: فعّل خطوط الشبكة ومناطق `gap` والحشوات لترى أين تذهب البكسلات بالضبط. (5) **اختبر الحالات الحدية**: `:focus-visible`، `dir="rtl"`، عرض `320px`، تكبير `200%`، الوضع الداكن، و`forced-colors`.',
          ],
          en: [
            "Senior frontend engineers don't avoid CSS bugs—they **diagnose them deterministically** instead of guessing with `!important`. Follow this 5-step loop: (1) **Verify the DOM node** has the expected tag, classes, and attributes. (2) **Check the `Styles`/`Rules` panel**: if your selector isn't listed, the selector didn't match, the stylesheet failed to load, or an earlier syntax error broke parsing. (3) **Inspect the `Computed` panel**: expand the property to see its resolved pixel/color value (including resolved `var(--*)`) and jump directly to the winning rule. (4) **Toggle `Box Model` & `Layout` overlays** for Flexbox and Grid tracks/gaps. (5) **Audit edge states**: `:focus-visible`, `dir=\"rtl\"`, `320px` width, `200%` zoom, dark mode, and `forced-colors`.",
          ],
        },
        table: {
          title: {
            ar: "دليل قراءة إشارات DevTools عند تعطل خاصية CSS",
            en: "Decoding DevTools signals when a CSS declaration appears ignored",
          },
          headers: {
            ar: [
              "العلامة في DevTools",
              "السبب الحقيقي في المحرك",
              "طريقة الإصلاح السريعة",
            ],
            en: ["DevTools cue", "Actual engine reason", "Targeted fix"],
          },
          rows: [
            {
              cellsAr: [
                "خط شطب فوق التصريح (`Strikethrough`)",
                "التصريح صحيح لكن قاعدة أخرى فازت بالتتالي أو الأولوية أو `@layer`.",
                "افحص تبويبة `Computed` لمعرفة القاعدة الفائزة ثم نظّم الطبقات أو المحددات.",
              ],
              cellsEn: [
                "Strikethrough declaration",
                "Valid declaration overridden by another rule in the cascade, specificity, or `@layer`.",
                "Expand the property in `Computed` to locate the winning rule, then adjust layers or selector structure.",
              ],
            },
            {
              cellsAr: [
                "أيقونة تحذير صفراء (`Invalid property value`)",
                "خطأ إملائي في اسم الخاصية أو القيمة أو وحدة مفقودة أو نسيان مسافة داخل `calc()`.",
                "صحّح الإملاء/الوحدة (مثل `gap: 1rem` أو `calc(100% - 2rem)`).",
              ],
              cellsEn: [
                "Yellow warning icon (`Invalid property value`)",
                "Typo in property/value, missing unit, unsupported syntax, or missing space in `calc()`.",
                "Fix spelling/unit (e.g., `calc(100% - 2rem)`).",
              ],
            },
            {
              cellsAr: [
                "تصريح باهت رمادي (`Inactive CSS`)",
                "الخاصية صحيحة نحويًا لكنها لا تعمل مع `display`/`position` الحالي (مثل `z-index` على `position: static` أو `width` على `inline` أو `gap` على `block`).",
                "حوّل السياق أولًا (مثل `position: relative` أو `display: flex/grid`).",
              ],
              cellsEn: [
                "Dimmed / grayed-out (`Inactive CSS`)",
                "Valid syntax that has no effect in the current layout context (e.g., `z-index` on `static`, `width` on `inline`, `align-items` on `block`).",
                "Set the required layout context first (`position: relative`, `display: flex/grid`).",
              ],
            },
            {
              cellsAr: [
                "القاعدة غير موجودة إطلاقًا في `Styles`",
                "المحدد لا يطابق العنصر أو قوس `}` مغلق خطأً قبل القاعدة أو لم يُحمّل ملف CSS.",
                "افحص تبويبة `Network` وصحة الأقواس وطبقات `@media`.",
              ],
              cellsEn: [
                "Rule completely missing from `Styles`",
                "Selector mismatch, unclosed brace `}` above it, media query not matching, or CSS file failed to load.",
                "Check `Network` status, brace balance, and `@media` conditions.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حيل تشخيص احترافية: صيد التجاوز الأفقي (`outline`) ومحاكاة الحالات والوسائط",
          en: "Pro diagnostics: hunting horizontal overflow with `outline` and emulating states/media",
        },
        paragraphs: {
          ar: [
            "عندما يظهر شريط تمرير أفقي غامض على الهاتف ولا تدري أي عنصر من بين مئات العناصر يتجاوز عرض الشاشة، **لا تضع `border: 1px solid red` على `*`** لأن `border` يضيف `2px` لكل عنصر فيسبّب بنفسه تجاوزًا مزيفًا (`Reflow`)! استخدم بدلًا منه **`outline: 1px solid magenta;`** (لا يغيّر التخطيط ذرةً واحدة)، أو نفّذ في وحدة تحكم DevTools سطرًا سريعًا يسرد فقط العناصر التي يتجاوز عرضها `document.documentElement.clientWidth` فيكشف المتسبب فورًا خلال ثانية!",
            'كذلك استغل أدوات المحاكاة المدمجة في DevTools: زر **`:hov` (Toggle Element State)** لتثبيت حالات `:hover` و`:focus-visible` و`:active` أثناء الفحص، ولوحة **Rendering / Emulation** لاختبار `prefers-color-scheme: dark`، و`prefers-reduced-motion: reduce`، و`forced-colors: active`، ومحاكاة عمى الألوان (`Emulate vision deficiencies`)، وتبديل `dir="rtl"` على `<html>` لضمان ثنائية الاتجاه الكاملة.',
          ],
          en: [
            "When a mysterious horizontal scrollbar appears on mobile, **never debug with `* { border: 1px solid red; }`**—adding `2px` borders to every element causes fake reflows! Use **`* { outline: 1px solid magenta; }`** instead (zero layout impact), or run a quick DevTools console filter comparing each element's `getBoundingClientRect().right` against `document.documentElement.clientWidth` to pinpoint the exact culprit in one second.",
            'Master built-in DevTools emulators too: **`:hov`** pins `:hover`, `:focus-visible`, and `:active` states while inspecting; **Rendering** emulates `prefers-color-scheme: dark`, `prefers-reduced-motion: reduce`, `forced-colors: active`, and color-vision deficiencies; and toggling `dir="rtl"` on `<html>` catches directional bugs immediately.',
          ],
        },
        code: {
          language: "CSS",
          snippet: `/* أمثلة كلاسيكية لـ Inactive CSS (صحيحة نحويًا لكنها لا تعمل!) */
.buggy-badge {
  display: inline;
  width: 10rem;        /* غير نشط: العناصر inline تتجاهل width وheight! */
  margin-top: 2rem;    /* غير نشط: العناصر inline تتجاهل الهوامش العمودية! */
  z-index: 20;         /* غير نشط: z-index يحتاج position != static أو عنصر flex/grid! */
}

/* الإصلاح النظيف عبر تفعيل السياق الصحيح */
.fixed-badge {
  display: inline-flex;
  align-items: center;
  min-inline-size: 10rem;
  margin-block-start: 0.5rem;
  position: relative;
  z-index: 20;
}`,
          expectedOutput: ".buggy-badge ← width وmargin-top وz-index بلا أي أثر (inline)\n.fixed-badge ← عرض أدنى 10rem وهامش علوي 0.5rem وz-index:20 فعّالة",
          explanation: {
            ar: "تُظهر DevTools (خاصة Firefox وChrome الحديثة) تلميحًا واضحًا لكل خاصية غير نشطة وتخبرك بالخاصية الناقصة لتفعيلها.",
            en: "Modern DevTools dim inactive declarations and show an info tooltip explaining which `display` or `position` property is missing.",
          },
        },
        callout: {
          kind: "tip",
          title: {
            ar: "اختبار `RTL` و`Zoom 200%` قبل كل دمج (PR Checklist)",
            en: "Pre-merge visual QA checklist (`RTL` + `200% Zoom`)",
          },
          body: {
            ar: 'قبل اعتبار أي مكوّن CSS مكتملًا، افحصه في 4 أوضاع سريعة: (1) عرض هاتف `320px` دون تمرير أفقي، (2) تكبير النص `200%` دون تراكب، (3) تبديل `dir="rtl"` و`dir="ltr"`، (4) التنقل بـ`Tab` مع فحص تباين الألوان (`≥ 4.5:1`) عبر أداة Contrast في DevTools.',
            en: 'Before marking any CSS component done, verify four checks: (1) `320px` viewport with zero horizontal overflow, (2) `200%` text zoom without overlap, (3) both `dir="rtl"` and `dir="ltr"`, and (4) `Tab` keyboard navigation plus `≥ 4.5:1` contrast via DevTools.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تصحيح المشكلات بإضافة `!important` أو `z-index: 999999`",
          en: "Treating symptoms with `!important` or `z-index: 999999`",
        },
        body: {
          ar: "إذا فشل `z-index: 10` فـ`z-index: 999999` لن يحلّه أيضًا إذا كان العنصر محبوسًا داخل **سياق تكديس (`Stacking Context`)** لأب يحمل `opacity < 1` أو `transform` أو `isolation: isolate`! افحص سياق التكديس في DevTools بدل تضخيم الأرقام.",
          en: "If `z-index: 10` fails, `z-index: 999999` will fail too if an ancestor created a **Stacking Context** via `transform`, `opacity < 1`, or `isolation: isolate`. Inspect stacking contexts instead of escalating magic numbers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: مختبر صيد الأخطاء (إصلاح 3 علل CSS غير نشطة وتجاوز أفقي)",
          en: "Hands-on exercise: bug hunt — fix 3 Inactive CSS bugs and a horizontal overflow",
        },
        prompt: {
          ar: "تأمل الشيفرة في المحرر أدناه التي تحتوي على بطاقتين: «قبل الإصلاح» (فيها `span` يحمل `width` و`z-index` غير نشطين و`border` يسبب اهتزازًا عند `:hover`) و«بعد الإصلاح». عدّل البطاقة الأولى لتعمل بكفاءة وتضيف نمط تشخيص `outline` قابل للتبديل.",
          en: "Inspect the side-by-side playground below comparing a broken card (inactive `width`/`z-index` on `inline` span + layout-shifting `:hover` border) with its clean fix. Fix the broken card and verify zero layout shift.",
        },
        requirements: {
          ar: [
            "تحويل الشارة من `inline` إلى `inline-flex` لتفعيل الأبعاد والمحاذاة.",
            "استبدال تغيير `border-width` عند `:hover` بـ`outline` أو حد شفاف محجوز مسبقًا لمنع الاهتزاز.",
            "استخدام `outline` بدل `border` عند تشخيص حدود الصناديق.",
          ],
          en: [
            "Change the badge from `inline` to `inline-flex` so sizing and alignment activate.",
            "Replace `:hover` border-width changes with `outline` or a pre-reserved transparent border.",
            "Use `outline` (not `border`) for diagnostic box outlines.",
          ],
        },
        hint: {
          ar: "قارن بين `.bug-card` و`.clean-card` في المحرر، ولاحظ كيف تختفي القفزة عند تمرير المؤشر فور استبدال `border` بـ`outline`.",
          en: "Hover over both `.bug-card` and `.clean-card` to see how pre-reserving borders or using `outline` eliminates reflow jitter.",
        },
        solution: {
          language: "CSS",
          code: `.fixed-card {\n  padding: 1rem;\n  border: 2px solid #cbd5e1;\n  border-radius: 0.75rem;\n  transition: border-color 150ms ease;\n}\n.fixed-card:hover {\n  border-color: #1d4ed8; /* لا يغير السُمك = صفر Reflow */\n}\n.fixed-pill {\n  display: inline-flex;\n  align-items: center;\n  min-inline-size: 8rem;\n  padding: 0.3rem 0.75rem;\n  position: relative;\n  z-index: 2;\n}`,
          explanation: {
            ar: "إصلاح السياق (`inline-flex` و`position: relative`) وحجز سُمك الحد مسبقًا يقضي على CSS غير النشط وعلى اهتزاز التخطيط معًا.",
            en: "Providing the proper layout context and keeping border thickness constant fixes both Inactive CSS and hover reflow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اتبع منهجية التشخيص من 5 خطوات: DOM ← Styles ← Computed ← Layout Overlays ← الحالات الحدية (RTL/Zoom/Contrast).",
      "ميّز بين التصريح المشطوب (تتالي)، والخطأ النحوي (تحذير أصفر)، وCSS غير النشط (سياق `display`/`position` ناقص).",
      "استخدم `outline` لا `border` في تصحيح حدود التخطيط حتى لا تسبّب `Reflow` مزيفًا.",
      'اختبر دائمًا `320px` و`200% Zoom` و`dir="rtl"` و`:focus-visible` قبل دمج أي تغيير.',
    ],
    takeawaysEn: [
      "Follow the 5-step loop: DOM → Styles → Computed → Layout overlays → Edge states (RTL/Zoom/Contrast).",
      "Distinguish struck-through (cascade), invalid syntax (warning), and Inactive CSS (wrong `display`/`position` context).",
      "Debug bounding boxes with `outline`, never `border`, to avoid artificial reflows.",
      'Audit `320px`, `200%` zoom, `dir="rtl"`, and `:focus-visible` before shipping.',
    ],
    glossary: [
      {
        term: "Inactive CSS",
        definition: {
          ar: "تصريح CSS صحيح نحويًا لكنه بلا أثر فعلي لأن سياق التخطيط الحالي لا يدعمه (مثل `gap` على `display: block` أو `width` على `inline`).",
          en: "Syntactically valid CSS that has no effect in the element's current formatting context (e.g., `gap` on `block` or `width` on `inline`).",
        },
      },
      {
        term: "Computed Value",
        definition: {
          ar: "القيمة المحسوبة النهائية لكل خاصية بعد حسم التتالي والإرث وحل المتغيرات `var(--*)` والوحدات النسبية.",
          en: "The resolved final value of a CSS property after cascade, inheritance, `var(--*)` substitution, and unit resolution.",
        },
      },
      {
        term: "Stacking Context",
        definition: {
          ar: "طبقة تكديس ثلاثية الأبعاد معزولة تحدّ نطاق قيم `z-index` لأبنائها، وتُنشأ بعوامل مثل `position + z-index` أو `transform` أو `opacity < 1` أو `isolation: isolate`.",
          en: "An isolated Z-axis layer scoping descendant `z-index` values, formed by properties like `transform`, `opacity < 1`, or `isolation: isolate`.",
        },
      },
    ],
    code: `<style>
  .debug-lab {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
    gap: 1rem;
    font-family: system-ui, sans-serif;
  }
  .card-box {
    padding: 1rem;
    border-radius: 0.75rem;
    background: #ffffff;
    border: 1px solid #cbd5e1;
  }
  /* بطاقة بها أخطاء شائعة (مرّر المؤشر فوقها ولاحظ القفزة!) */
  .buggy-card:hover {
    border: 4px solid #dc2626; /* خطأ: تغيير السُمك يسبب Reflow واهتزاز! */
  }
  .buggy-pill {
    display: inline;
    width: 11rem;       /* Inactive CSS: يُتجاهل على inline! */
    margin-top: 1rem;   /* Inactive CSS: يُتجاهل على inline! */
    background: #fee2e2;
    color: #991b1b;
    padding: 0.25rem 0.6rem;
    border-radius: 999px;
  }

  /* البطاقة المصحّحة (صفر اهتزاز + سياق نشط) */
  .clean-card {
    border: 2px solid #cbd5e1;
    transition: border-color 150ms ease;
  }
  .clean-card:hover {
    border-color: #15803d; /* يغير اللون فقط بلا Reflow */
    outline: 2px dashed #0ea5e9;
    outline-offset: 3px;
  }
  .clean-pill {
    display: inline-flex;
    justify-content: center;
    min-inline-size: 11rem;
    margin-block-start: 0.6rem;
    background: #dcfce7;
    color: #166534;
    padding: 0.3rem 0.75rem;
    border-radius: 999px;
    font-weight: 600;
  }
</style>

<div class="debug-lab">
  <article class="card-box buggy-card">
    <h3 style="margin:0 0 0.4rem;">قبل التصحيح (مرّر المؤشر!)</h3>
    <p style="margin:0; font-size:0.9rem; color:#475569;">الشارة أدناه <code>inline</code> فتتجاهل <code>width</code>، والبطاقة تهتز عند التمرير:</p>
    <span class="buggy-pill">width: 11rem غير نشط</span>
  </article>

  <article class="card-box clean-card">
    <h3 style="margin:0 0 0.4rem;">بعد التصحيح (مرّر المؤشر!)</h3>
    <p style="margin:0; font-size:0.9rem; color:#475569;">تم تفعيل <code>inline-flex</code> واستخدام <code>outline</code> للتشخيص دون اهتزاز:</p>
    <span class="clean-pill">min-inline-size: 11rem نشط</span>
  </article>
</div>`,
    quiz: [
      {
        questionAr:
          "في لوحة `Styles` داخل DevTools، ما معنى ظهور تصريح `width: 200px` بلون باهت رمادي (مع أيقونة معلومة `Inactive CSS`) وليس مشطوبًا؟",
        questionEn:
          "In DevTools `Styles`, what does a dimmed/grayed-out `width: 200px` declaration (with an `Inactive CSS` info icon, not struck through) mean?",
        optionsAr: [
          "أن هناك قاعدة أخرى ذات أولوية أعلى فازت عليها.",
          "أن التصريح صحيح نحويًا لكنه غير فعّال في سياق `display` الحالي (مثل `display: inline`).",
          "أن المتصفح لا يدعم وحدة `px`.",
          "أن الملف لم يُحمّل من الخادم.",
        ],
        optionsEn: [
          "Another rule with higher specificity overrode it.",
          "The syntax is valid, but the property has no effect in the current layout context (such as `display: inline`).",
          "The browser does not support `px`.",
          "The stylesheet failed to load.",
        ],
        answer: 1,
        explanationAr:
          "التصريح المشطوب يعني خسارة التتالي، أما الباهت (`Inactive CSS`) فيعني أن العنصر في سياق تخطيط لا يقبل تلك الخاصية أصلًا.",
        explanationEn:
          "Strikethrough indicates a cascade override; dimmed `Inactive CSS` means the element's `display`/`position` context ignores that property.",
      },
      {
        questionAr:
          "لماذا يُنصح باستخدام `outline: 1px solid magenta` بدل `border: 1px solid red` عند فحص سبب التجاوز الأفقي (`Horizontal Overflow`)؟",
        questionEn:
          "Why should you use `outline: 1px solid magenta` instead of `border: 1px solid red` when hunting horizontal overflow?",
        optionsAr: [
          "لأن اللون الوردي أسرع تصييرًا من الأحمر.",
          "لأن `outline` لا يشغل أي مساحة في نموذج الصندوق فلا يضيف عرضًا إضافيًا يسبب تجاوزًا مزيفًا.",
          "لأن `border` لا يعمل مع المحدد الشامل `*`.",
          "لأن `outline` يخفي شريط التمرير تلقائيًا.",
        ],
        optionsEn: [
          "Magenta renders faster than red.",
          "`outline` occupies zero box-model space, so it reveals real geometry without adding extra width or causing artificial reflows.",
          "`border` does not work with `*`.",
          "`outline` automatically hides scrollbars.",
        ],
        answer: 1,
        explanationAr:
          "إضافة `border` تضيف بكسلين لكل صندوق وقد تخلق تجاوزًا لم يكن موجودًا؛ بينما يرسم `outline` الحدود بدقة دون المساس بالتخطيط.",
        explanationEn:
          "Adding `border` alters box geometry and can fabricate new overflow, whereas `outline` is strictly paint-only.",
      },
      {
        questionAr:
          "أي تبويبة في DevTools تعرض القيمة النهائية المحسوبة لكل خاصية (بما فيها قيمة `var(--token)` المحلولة) مع رابط مباشر إلى القاعدة الفائزة؟",
        questionEn:
          "Which DevTools tab displays each property's final resolved value (including `var(--token)` substitution) with a link to the winning rule?",
        optionsAr: ["`Network`", "`Computed`", "`Sources`", "`Memory`"],
        optionsEn: ["`Network`", "`Computed`", "`Sources`", "`Memory`"],
        answer: 1,
        explanationAr:
          "تجمع تبويبة `Computed` ناتج التتالي والإرث وحل المتغيرات والوحدات في مكان واحد وتسمح بالقفز مباشرة للسطر الفائز.",
        explanationEn:
          "The `Computed` panel shows the final resolved value after cascade, inheritance, and variable substitution, linking straight to the winning declaration.",
      },
      {
        questionAr:
          "رفع مطوّر `z-index` لعنصر من `10` إلى `999999` لكنه ظل خلف عنصر آخر؛ ما التفسير الأكثر ترجيحًا؟",
        questionEn:
          "A developer raised an element's `z-index` from `10` to `999999`, yet it still renders behind a sibling overlay. What is the most likely cause?",
        optionsAr: [
          "المتصفح يتجاهل الأرقام الأكبر من `1000`.",
          "أحد أسلاف العنصر أنشأ سياق تكديس (`Stacking Context`) مستقلًا (مثل `transform` أو `opacity < 1` أو `position + z-index`) بترتيب أدنى، أو أن العنصر نفسه `position: static`.",
          "يجب إضافة `!important` إلى `z-index`.",
          "الخاصية `z-index` تعمل في الوضع الداكن فقط.",
        ],
        optionsEn: [
          "Browsers cap `z-index` at `1000`.",
          "An ancestor created a lower-ordered `Stacking Context` (via `transform`, `opacity < 1`, or `z-index`), or the element itself is `position: static`.",
          "`z-index` requires `!important`.",
          "`z-index` only applies in dark mode.",
        ],
        answer: 1,
        explanationAr:
          "قيم `z-index` لا تتنافس إلا داخل سياق التكديس نفسه؛ فإذا كان الأب في طبقة أدنى لن يقفز ابنه فوق طبقة أعلى مهما كبُر الرقم.",
        explanationEn:
          "`z-index` only compares siblings within the same Stacking Context; no child value can escape a lower-stacked parent context.",
      },
    ],
  },
];
