import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit3Part2: HtmlLesson[] = [
  {
    slug: "html-accessibility",
    title: {
      ar: "إتاحة الوصول الشاملة في HTML: معايير WCAG وقواعد ARIA والتركيز",
      en: "Comprehensive HTML accessibility: WCAG, ARIA rules, and focus management",
    },
    description: {
      ar: "منهج هندسي لإتاحة الوصول: مبادئ `WCAG` الأربعة (`POUR`)، القاعدة الأولى لـ`ARIA`، إدارة تركيز لوحة المفاتيح (`tabindex`), مناطق التحديث الحية (`aria-live`)، وكيف يحسب المتصفح الاسم المتاح (`Accessible Name`).",
      en: "An engineering approach to accessibility: the four `WCAG` (`POUR`) principles, the First Rule of `ARIA`, keyboard focus management (`tabindex`), live regions (`aria-live`), and Accessible Name Computation.",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Accessibility/HTML",
    prerequisites: {
      ar: [
        "إتقان المعالم الدلالية (`header`, `nav`, `main`, `footer`) والنماذج والروابط.",
      ],
      en: [
        "Mastery of semantic landmarks (`header`, `nav`, `main`, `footer`), forms, and links.",
      ],
    },
    objectives: {
      ar: [
        "تطبيق مبادئ `WCAG` الأربعة: قابل للإدراك، قابل للتشغيل، مفهوم، ومتين (`POUR`).",
        "الالتزام بالقاعدة الأولى لـ`ARIA`: لا تستخدم `ARIA` متى وُجد عنصر HTML أصلي يؤدي نفس الدور.",
        'إدارة التركيز عبر `tabindex="0"` و`tabindex="-1"` وتفسير لماذا يُحظر `tabindex` الموجب (`> 0`).',
        'استخدام مناطق التحديث الحية (`aria-live="polite"` مقابل `"assertive"`) لإعلان تغيّرات الحالة دون خطف التركيز.',
      ],
      en: [
        "Apply the four `WCAG` (`POUR`) principles: Perceivable, Operable, Understandable, Robust.",
        "Follow the First Rule of `ARIA`: prefer native HTML elements over ARIA roles whenever possible.",
        'Manage focus properly using `tabindex="0"` and `tabindex="-1"` while avoiding positive `tabindex` values.',
        'Announce dynamic status updates cleanly using `aria-live="polite"` vs. `"assertive"`.',
      ],
    },
    sections: [
      {
        title: {
          ar: "مبادئ WCAG الأربعة (`POUR`) والقاعدة الأولى لـ`ARIA`",
          en: "The four WCAG (`POUR`) principles and the First Rule of ARIA",
        },
        body: {
          ar: "لماذا «غياب ARIA خير من ARIA خاطئة»، وكيف يمنحك HTML الأصلي الإتاحة مجانًا.",
          en: "Why 'no ARIA is better than bad ARIA' and how native HTML delivers built-in accessibility.",
        },
        paragraphs: {
          ar: [
            "يرتكز معيار إتاحة محتوى الويب العالمي **`WCAG`** على أربعة مبادئ تُختصر بـ**`POUR`**: (1) **قابل للإدراك (`Perceivable`)**: بدائل نصية للصور وترجمة للفيديو وتباين لوني كافٍ؛ (2) **قابل للتشغيل (`Operable`)**: كل تفاعل يعمل بلوحة المفاتيح وحدها دون فخ تركيز؛ (3) **مفهوم (`Understandable`)**: لغة واضحة وتسميات وتصحيح أخطاء صريح؛ (4) **متين (`Robust`)**: HTML صالح تفسّره التقنيات المساعدة بثبات.",
            'تنص **القاعدة الأولى لـ`WAI-ARIA`** على: *«إذا كان بإمكانك استخدام عنصر HTML أصلي يحمل السلوك والدلالة المطلوبة (مثل `<button>` أو `<a href>` أو `<input>`)، فاستخدمه ولا تبنِ `<div>` مع `role="button"`»*. لأن `<button>` يمنحك تلقائيًا التركيز بـ`Tab`، والتفعيل بـ`Enter` و`Space`، والتعطيل بـ`disabled`، وإرسال النماذج؛ بينما `<div role="button">` لا يضيف أي سلوك لوحة مفاتيح إطلاقًا ويُلزمك ببرمجة كل ذلك يدويًا!',
          ],
          en: [
            "The global **`WCAG`** standard rests on four **`POUR`** pillars: **Perceivable** (alt text, captions, sufficient contrast), **Operable** (full keyboard usability without traps), **Understandable** (clear labels, language metadata, helpful errors), and **Robust** (valid semantic HTML reliably parsed by assistive tech).",
            'The **First Rule of `WAI-ARIA`**: *if a native HTML element already provides the required semantics and behavior (`<button>`, `<a href>`, `<input>`), use it instead of bolting `role="button"` onto a `<div>`*. A native `<button>` gives you `Tab` focus, `Enter` and `Space` activation, and `disabled` state for free; `role="button"` on a `<div>` adds zero keyboard behavior.',
          ],
        },
        code: '<!-- خطأ شائع: div يقلد الزر ويفشل بلوحة المفاتيح -->\n<!-- <div role="button" onclick="save()">حفظ</div> -->\n\n<!-- صحيح: عنصر أصلي كامل السلوك والإتاحة -->\n<button type="button">حفظ التقدم</button>\n\n<!-- استخدام ARIA صحيح لحالة لا يغطيها HTML وحده -->\n<button type="button" aria-expanded="false" aria-controls="syllabus-panel">\n  عرض تفاصيل المنهج\n</button>\n<div id="syllabus-panel" hidden>محتوى المنهج...</div>',
        expectedOutput: "[زر] حفظ التقدم (يعمل بـTab وEnter وSpace)\n[زر] عرض تفاصيل المنهج ← aria-expanded تتقلب وتظهر اللوحة",
      },
      {
        title: {
          ar: "إدارة التركيز (`tabindex`) ومناطق التحديث الحية (`aria-live`)",
          en: "Focus management (`tabindex`) and live regions (`aria-live`)",
        },
        body: {
          ar: "القيم الثلاث لـ`tabindex` وكيفية إبلاغ قارئ الشاشة بالرسائل الديناميكية دون مقاطعة فظة.",
          en: "The three `tabindex` modes and announcing dynamic UI updates gracefully.",
        },
        paragraphs: {
          ar: [
            'يتبع مؤشر التركيز (`Focus`) ترتيب العناصر في شجرة DOM. تتيح سمة **`tabindex`** ثلاث حالات فقط:\n- **`tabindex="0"`:** يُدخل عنصرًا غير تفاعلي طبيعيًا (مثل حاوية جدول قابلة للتمرير) في تسلسل `Tab` الطبيعي.\n- **`tabindex="-1"`:** لا يظهر عند الضغط على `Tab`، لكن يمكن نقل التركيز إليه برمجيًا عبر `element.focus()` (ممتاز لنقل التركيز إلى عنوان `<h1>` أو ملخص الأخطاء أو `<main>`).\n- **`tabindex > 0` (مثل `tabindex="1"`):** **ممنوع في الممارسة الهندسية** لأنه يكسر الترتيب الطبيعي للصفحة ويصنع فوضى تنقل يصعب صيانتها!',
            'لإعلان رسائل ديناميكية (مثل «تم حفظ الإجابة» أو عدّاد نتائج البحث) دون نقل مؤشر المستخدم، نستخدم **مناطق التحديث الحية (`Live Regions`)**: **`aria-live="polite"`** (أو `role="status"`) ينتظر حتى ينهي قارئ الشاشة جملته الحالية ثم يقرأ التحديث بهدوء، بينما **`aria-live="assertive"`** (أو `role="alert"`) يقاطع فورًا للحالات الحرجة كأخطاء الإرسال.',
          ],
          en: [
            'Keyboard focus naturally follows DOM order. **`tabindex`** supports three modes:\n- **`tabindex="0"`:** inserts a non-interactive element (such as a scrollable table container) into natural `Tab` order.\n- **`tabindex="-1"`:** excludes the element from `Tab`, while allowing programmatic `element.focus()` (ideal for focusing an error summary or modal heading).\n- **`tabindex > 0` (e.g., `1`, `2`):** **anti-pattern**—overrides natural DOM order and creates fragile, confusing navigation.',
            'To announce dynamic status updates (e.g., \'Saved\' or search count) without stealing focus, use **Live Regions**: **`aria-live="polite"`** (`role="status"`) waits for a pause in speech, whereas **`aria-live="assertive"`** (`role="alert"`) interrupts immediately for critical errors.',
          ],
        },
        table: {
          title: {
            ar: "مرجع سريع لـ`tabindex` و`aria-live`",
            en: "Quick reference for `tabindex` and `aria-live`",
          },
          headers: {
            ar: ["السمة", "السلوك", "الاستخدام الموصى به"],
            en: ["Attribute", "Behavior", "Recommended usage"],
          },
          rows: [
            {
              cellsAr: [
                '`tabindex="0"`',
                "يُضاف إلى ترتيب `Tab` الطبيعي",
                "مكون تفاعلي مخصص أو حاوية تمرير أفقي.",
              ],
              cellsEn: [
                '`tabindex="0"`',
                "Included in natural `Tab` order",
                "Custom widgets or scrollable containers.",
              ],
            },
            {
              cellsAr: [
                '`tabindex="-1"`',
                "تركيز برمجي فقط عبر `.focus()`",
                "نقل التركيز لملخص أخطاء أو نافذة حوار.",
              ],
              cellsEn: [
                '`tabindex="-1"`',
                "Programmatic `.focus()` only",
                "Focusing an error summary or modal heading.",
              ],
            },
            {
              cellsAr: [
                '`role="status"` / `aria-live="polite"`',
                "إعلان هادئ بعد انتهاء الجملة الجارية",
                "رسائل «تم الحفظ»، «تم النسخ»، عدد نتائج البحث.",
              ],
              cellsEn: [
                '`role="status"` / `aria-live="polite"`',
                "Announces at next speech pause",
                "'Saved', 'Copied', filtered result counts.",
              ],
            },
            {
              cellsAr: [
                '`role="alert"` / `aria-live="assertive"`',
                "إعلان فوري يقاطع النطق الحالي",
                "أخطاء التحقق الحرجة أو انقطاع الاتصال.",
              ],
              cellsEn: [
                '`role="alert"` / `aria-live="assertive"`',
                "Interrupts immediately",
                "Critical validation or session errors.",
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
          ar: "إزالة حلقة التركيز بـ outline: none دون بديل",
          en: "Removing focus rings with outline: none without a replacement",
        },
        body: {
          ar: "إخفاء مؤشر التركيز يعمي مستخدمي لوحة المفاتيح عن مكانهم الحالي في الصفحة! استخدم `:focus-visible` لتقديم إطار تركيز واضح وعالي التباين لمستخدمي لوحة المفاتيح دون إزعاج نقرات الفأرة.",
          en: "Hiding focus outlines leaves keyboard users completely lost. Style `:focus-visible` with a clear, high-contrast ring instead.",
        },
      },
    ],
    exercise: {
      ar: 'أصلح مقتطفًا مليئًا بأخطاء الإتاحة (زر `div`، و`tabindex="2"`، وأيقونة بلا اسم متاح، وحالة حفظ غير معلنة) باستخدام HTML الأصلي وARIA الدقيق.',
      en: 'Repair an inaccessible snippet (`div` button, `tabindex="2"`, unlabeled icon button, silent status update) using native HTML and minimal ARIA.',
    },
    exercises: [
      {
        title: {
          ar: "مراجعة وإصلاح شريط إجراءات وفق معيار WCAG 2.2",
          en: "Audit and fix an action toolbar to meet WCAG 2.2",
        },
        prompt: {
          ar: "أعد كتابة شريط إجراءات يحتوي على زر إغلاق بأيقونة فقط، وزر طيّ قائمة، ورسالة حالة «تم الحفظ» بحيث يكون قابلًا للتشغيل الكامل بلوحة المفاتيح وقارئات الشاشة.",
          en: "Build an action bar with an icon-only close button, a collapsible menu toggle, and a 'Saved' live status region fully operable by keyboard and screen readers.",
        },
        requirements: {
          ar: [
            'استخدام `<button type="button">` الأصلي وليس `<div>`.',
            'سمة `aria-label` على زر الأيقونة و`aria-hidden="true"` على الـ`<svg>` بداخله.',
            "`aria-expanded` و`aria-controls` على زر القائمة القابلة للطي.",
            'عنصر `role="status" aria-live="polite"` لرسالة الحفظ دون `tabindex` موجب.',
          ],
          en: [
            'Native `<button type="button">` elements—no clickable `<div>`s.',
            '`aria-label` on the icon button and `aria-hidden="true"` on its inner `<svg>`.',
            "`aria-expanded` and `aria-controls` on the collapsible menu toggle.",
            '`role="status" aria-live="polite"` status message with zero positive `tabindex`.',
          ],
        },
        hint: {
          ar: 'تذكّر أن تُبقي حاوية `role="status"` موجودة في DOM مسبقًا وتُحدّث نصها لاحقًا حتى يلتقطها قارئ الشاشة بموثوقية.',
          en: 'Keep the `role="status"` container mounted in the DOM ahead of time and update its text dynamically for reliable screen-reader announcements.',
        },
        solution: {
          language: "HTML",
          code: '<div role="toolbar" aria-label="إجراءات الدرس">\n  <button type="button" aria-expanded="false" aria-controls="notes-box">\n    ملاحظات الدرس\n  </button>\n  <button type="button" aria-label="إغلاق اللوحة">\n    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true">\n      <path d="M5 5l10 10M15 5L5 15" stroke="currentColor" stroke-width="2" stroke-linecap="round" />\n    </svg>\n  </button>\n</div>\n<div id="notes-box" hidden>ملاحظات الطالب...</div>\n<p role="status" aria-live="polite">تم حفظ التقدم بنجاح.</p>',
          explanation: {
            ar: 'كل عنصر تفاعلي يعمل بأزرار أصلية بترتيب DOM طبيعي، وزر الأيقونة يملك اسمًا متاحًا صريحًا، ورسالة الحالة تُعلن بهدوء عبر `aria-live="polite"`.',
            en: 'Every control uses native `<button>` in natural DOM order, the icon button has an explicit `aria-label`, and status updates announce politely via `aria-live="polite"`.',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "القاعدة الأولى لـARIA: استخدم عناصر HTML الأصلية أولًا، ثم أضف ARIA فقط للحالات التي لا يعبر عنها HTML وحده.",
        "تجنب قيم `tabindex` الموجبة (`> 0`) دائمًا، واستخدم `0` و`-1` فقط عند الحاجة.",
        'استخدم `aria-live="polite"` لتحديثات الحالة الهادئة و`role="alert"` للأخطاء الفورية.',
      ],
      en: [
        "First Rule of ARIA: prefer native HTML elements; add ARIA only for states native HTML cannot express.",
        "Never use positive `tabindex` values; stick to `0` and `-1` when necessary.",
        'Use `aria-live="polite"` for calm status notices and `role="alert"` for urgent errors.',
      ],
    },
    glossary: [
      {
        term: "POUR (WCAG Principles)",
        definition: {
          ar: "الأركان الأربعة لإتاحة الويب: Perceivable (إدراك)، Operable (تشغيل)، Understandable (فهم)، Robust (متانة).",
          en: "The four WCAG pillars: Perceivable, Operable, Understandable, and Robust.",
        },
      },
      {
        term: "Live Region (`aria-live`)",
        definition: {
          ar: "منطقة في DOM يراقبها قارئ الشاشة ليقرأ تغييراتها النصية تلقائيًا دون نقل مؤشر التركيز.",
          en: "A DOM container monitored by assistive technologies so dynamic text updates are spoken automatically.",
        },
      },
    ],
    quiz: [
      {
        questionAr: "ما نص القاعدة الأولى لـ`WAI-ARIA`؟",
        questionEn: "What is the First Rule of `WAI-ARIA`?",
        optionsAr: [
          "أضف سمة `role` لكل عنصر في الصفحة",
          "استخدم عنصر HTML الأصلي الذي يوفر الدلالة والسلوك بدل محاكاته بـ`<div>` و`ARIA` كلما أمكن",
          'استخدم `tabindex="1"` على كل الأزرار',
          "تجنب استخدام `<button>` في تطبيقات React",
        ],
        optionsEn: [
          "Add a `role` attribute to every element on the page",
          "Use a native HTML element with built-in semantics and behavior instead of repurposing a `<div>` with `ARIA` whenever possible",
          'Put `tabindex="1"` on all buttons',
          "Avoid `<button>` in React apps",
        ],
        answer: 1,
        explanationAr:
          "العناصر الأصلية تمنحك الدلالة وسلوك لوحة المفاتيح مجانًا وبموثوقية أعلى بكثير من محاكاتها بـ`div` + `ARIA`.",
        explanationEn:
          "Native elements provide semantics and keyboard behavior out of the box far more reliably than custom `div` + `ARIA` recreations.",
      },
      {
        questionAr:
          'لماذا يُمنع استخدام قيم `tabindex` الموجبة مثل `tabindex="1"` و`tabindex="2"`؟',
        questionEn:
          'Why are positive `tabindex` values like `tabindex="1"` discouraged?',
        optionsAr: [
          "لأنها لا تعمل في المتصفحات",
          "لأنها تخرّب تسلسل `Tab` الطبيعي وتصنع قفزات تركيز مربكة ويصعب صيانتها",
          "لأنها تمنع النقر بالفأرة",
          "لأنها تعطل CSS Grid",
        ],
        optionsEn: [
          "Browsers ignore them",
          "They hijack natural DOM tab order, causing disorienting focus jumps and brittle maintenance",
          "They disable mouse clicks",
          "They break CSS Grid",
        ],
        answer: 1,
        explanationAr:
          "الترتيب المنطقي للـDOM مع `0` و`-1` فقط يضمن مسار تركيز متوقعًا ومطابقًا للترتيب البصري.",
        explanationEn:
          "Relying on logical DOM order with only `0` and `-1` keeps keyboard navigation predictable and aligned with visual order.",
      },
      {
        questionAr:
          'متى تستخدم `tabindex="-1"` على عنصر غير تفاعلي مثل `<h2 id="error-summary">`؟',
        questionEn:
          'When is `tabindex="-1"` useful on a non-interactive element like `<h2 id="error-summary">`?',
        optionsAr: [
          "لجعله يظهر أولًا عند الضغط على `Tab`",
          "لتمكين نقل التركيز إليه برمجيًا عبر `focus()` دون إدراجه في دورة `Tab` العادية",
          "لإخفائه عن قارئ الشاشة",
          "لتحويله إلى رابط",
        ],
        optionsEn: [
          "To make it first in the `Tab` order",
          "To allow programmatic `.focus()` (e.g., jumping to an error summary) without adding it to the `Tab` cycle",
          "To hide it from screen readers",
          "To turn it into a link",
        ],
        answer: 1,
        explanationAr:
          '`tabindex="-1"` مثالي لإدارة التركيز البرمجية عند فتح نافذة حوار أو عرض ملخص أخطاء النموذج. أما الظهور أولًا في Tab فيحققه tabindex موجب وهو ممارسة سيئة أصلًا.',
        explanationEn:
          '`tabindex="-1"` enables programmatic focus management for modals, skip targets, and validation summaries. Appearing first in Tab order needs a positive tabindex, itself a bad practice.',
      },
      {
        questionAr:
          'ما الفرق بين `aria-live="polite"` و`aria-live="assertive"`؟',
        questionEn:
          'What distinguishes `aria-live="polite"` from `aria-live="assertive"`?',
        optionsAr: [
          "`polite` ينتظر حتى يُنهي قارئ الشاشة جملته الحالية، بينما `assertive` يقاطعه فورًا للتنبيهات الحرجة",
          "`assertive` يعمل بالعربية فقط",
          "`polite` يظهر نافذة `alert()` منبثقة",
          "كلاهما لا يعلن التحديثات",
        ],
        optionsEn: [
          "`polite` waits for the screen reader to finish speaking; `assertive` interrupts immediately for urgent alerts",
          "`assertive` only supports Arabic",
          "`polite` triggers a browser `alert()` dialog",
          "Neither announces dynamic text",
        ],
        answer: 0,
        explanationAr:
          "تستخدم `polite` لأغلب إشعارات الحالة الهادئة وتُحصر `assertive` للحالات الحرجة فقط.",
        explanationEn:
          "Use `polite` for routine status updates and reserve `assertive` for time-sensitive critical errors.",
      },
    ],
  },
  {
    slug: "html-table-basics",
    title: {
      ar: "هندسة الجداول المتقدمة: `<colgroup>` والأداء والتنسيق الجدولي",
      en: "Advanced table engineering: `<colgroup>`, layout performance, and formatting",
    },
    description: {
      ar: "التعمق في بناء الجداول الهندسية الكبيرة: التحكم بالأعمدة عبر `<colgroup>` و`<col span>`، دمج الحدود `border-collapse`، تسريع التصيير عبر `table-layout: fixed`، ومحاذاة الأرقام بـ`tabular-nums`.",
      en: "Deepen tabular engineering for real-world datasets: column styling with `<colgroup>` and `<col span>`, `border-collapse`, fast rendering with `table-layout: fixed`, and crisp numeric alignment via `tabular-nums`.",
    },
    duration: "60 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_table_basics",
    prerequisites: {
      ar: [
        "إتقان درس «الجداول الدلالية وإتاحة البيانات الجدولية» (`caption`, `thead`, `tbody`, `scope`).",
      ],
      en: ["Completion of 'Semantic HTML tables and tabular accessibility'."],
    },
    objectives: {
      ar: [
        "تجميع الأعمدة وتحديد عروضها وخلفياتها مركزيًا باستخدام `<colgroup>` و`<col span>` دون تكرار الفئات في كل خلية.",
        "تفسير الفرق بين `table-layout: auto` و`table-layout: fixed` وتأثيره على سرعة تصيير الجداول الضخمة.",
        "تنسيق الجداول باحترافية باستخدام `border-collapse: collapse` ومحاذاة الأرقام بـ`font-variant-numeric: tabular-nums`.",
      ],
      en: [
        "Style column widths and backgrounds centrally using `<colgroup>` and `<col span>` without repeating classes on every cell.",
        "Compare `table-layout: auto` vs. `table-layout: fixed` and their rendering performance on large tables.",
        "Format tables cleanly with `border-collapse: collapse` and aligned digits via `font-variant-numeric: tabular-nums`.",
      ],
    },
    sections: [
      {
        title: {
          ar: "تجميع الأعمدة عبر `<colgroup>` و`<col>`",
          en: "Column groups with `<colgroup>` and `<col>`",
        },
        body: {
          ar: "كيف تُعرّف عرض ولون عمود كامل مرة واحدة بدل تكرار السمات على مئات الخلايا.",
          en: "Applying column-wide widths and styling in one place instead of duplicating classes across hundreds of cells.",
        },
        paragraphs: {
          ar: [
            'يوضع عنصر **`<colgroup>`** مباشرةً بعد `<caption>` وقبل `<thead>`. ويضم عناصر فارغة **`<col>`** تمثّل أعمدة الجدول بالترتيب (ويمكن للواحد منها تغطية عدة أعمدة عبر `span="2"`).',
            "حسب مواصفة CSS Tables، تدعم عناصر `<col>` مجموعة محددة من الخصائص (أهمها `width` و`background` و`border` و`visibility: collapse`)، ما يجعلها مثالية لتثبيت عرض الأعمدة أو تمييز عمود «الإجمالي» أو «الباقة الموصى بها» بنظافة فائقة.",
          ],
          en: [
            'Place **`<colgroup>`** immediately after `<caption>` and before `<thead>`. Its void **`<col>`** children map 1-to-1 to table columns in order (or span multiple columns via `span="2"`).',
            "By CSS Tables specification, `<col>` supports a focused set of properties (`width`, `background`, `border`, `visibility: collapse`), making it ideal for locking column widths or highlighting a featured/totals column cleanly.",
          ],
        },
        code: '<style>\n  table { width: 100%; border-collapse: collapse; table-layout: fixed; }\n  caption { font-weight: bold; padding-bottom: 0.5rem; text-align: start; }\n  th, td { border: 1px solid #cbd5e1; padding: 0.65rem; text-align: start; }\n  .col-highlight { background: #eef4ff; }\n  .num { font-variant-numeric: tabular-nums; }\n</style>\n<table>\n  <caption>ساعات الخطة الدراسية الأسبوعية</caption>\n  <colgroup>\n    <col style="width: 45%">\n    <col style="width: 25%">\n    <col class="col-highlight" style="width: 30%">\n  </colgroup>\n  <thead>\n    <tr>\n      <th scope="col">المقرر</th>\n      <th scope="col">النظري</th>\n      <th scope="col">التطبيقي (المختبر)</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">HTML الجامعي</th>\n      <td class="num">4 ساعات</td>\n      <td class="num">6 ساعات</td>\n    </tr>\n    <tr>\n      <th scope="row">CSS الجامعي</th>\n      <td class="num">5 ساعات</td>\n      <td class="num">7 ساعات</td>\n    </tr>\n  </tbody>\n</table>',
        expectedOutput: "جدول بعرض 100%: ساعات الخطة الدراسية الأسبوعية\nالمقرر (45%) | النظري (25%) | التطبيقي (30%، عمود مظلَّل)\nHTML الجامعي | 4 ساعات | 6 ساعات\nCSS الجامعي | 5 ساعات | 7 ساعات",
      },
      {
        title: {
          ar: "أداء التخطيط: `table-layout: fixed` ومحاذاة الأرقام `tabular-nums`",
          en: "Layout performance: `table-layout: fixed` and `tabular-nums`",
        },
        body: {
          ar: "كيف يتجنب المتصفح مسح ألف صف قبل رسم الجدول، ولماذا تبدو الأرقام المالية منتظمة رأسيًا.",
          en: "Avoiding full-table measurement passes and aligning columnar figures cleanly.",
        },
        paragraphs: {
          ar: [
            "في الوضع الافتراضي `table-layout: auto`، يضطر المتصفح لقراءة وقياس **جميع صفوف وخلايا الجدول بالكامل** قبل أن يقرر عرض كل عمود! أما عند تفعيل **`table-layout: fixed`** مع عروض واضحة في `<colgroup>` أو `<thead>`، فيحسب المتصفح عرض الأعمدة فور قراءة الصف الأول فقط، مما يسرّع تصيير الجداول الضخمة ويمنع تمدد عمود واحد على حساب البقية.",
            "وفي الجداول الرقمية والمالية، تضبط خاصية CSS **`font-variant-numeric: tabular-nums`** عرض كل رقم (من `0` إلى `9`) ليكون متساويًا تمامًا بحيث تصطف الآحاد والعشرات والفواصل العشرية رأسيًا كجداول المحاسبة الاحترافية.",
          ],
          en: [
            "Under default `table-layout: auto`, browsers must measure **every cell in every row** before determining column widths. Setting **`table-layout: fixed`** alongside `<colgroup>` widths lets the browser compute widths from the first row alone—dramatically speeding up large tables and ensuring predictable column proportions.",
            "For numeric or financial columns, **`font-variant-numeric: tabular-nums`** gives every digit (`0`–`9`) equal advance width so units, tens, and decimal points align vertically.",
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توقع عمل خاصية color أو padding على عنصر <col>",
          en: "Expecting color or padding to work on <col>",
        },
        body: {
          ar: "خلايا `<td>` ليست أبناءً لعنصر `<col>` في شجرة DOM (بل أبناء لـ`<tr>`)؛ لذا لا ترث منه `color` أو `padding`. يقتصر `<col>` على `width` و`background` و`border` و`visibility`.",
          en: "`<td>` cells are children of `<tr>`, not `<col>`, so CSS properties like `color` and `padding` do not inherit from `<col>`. Limit `<col>` styling to `width`, `background`, `border`, and `visibility`.",
        },
      },
    ],
    exercise: {
      ar: "ابنِ جدول مقارنة خطط دراسية من 4 أعمدة باستخدام `<colgroup>` لتمييز العمود الموصى به و`table-layout: fixed` و`border-collapse: collapse`.",
      en: "Build a 4-column study plan comparison table using `<colgroup>` to highlight the recommended column, `table-layout: fixed`, and `border-collapse: collapse`.",
    },
    exercises: [
      {
        title: {
          ar: "تصميم جدول مقارنة خطط تعلم بـ`<colgroup>` و`tabular-nums`",
          en: "Design a learning-track matrix with `<colgroup>` and `tabular-nums`",
        },
        prompt: {
          ar: "اكتب جدول HTML كاملًا (مع `<style>` مدمج للتجربة في المحرر) يقارن بين 3 مسارات ويميز عمود «المسار المكثف» بلون خلفية ناعم عبر `<col>`.",
          en: "Write a complete HTML table (with embedded `<style>` for the live playground) comparing 3 tracks and highlighting the 'Intensive' column via `<col>`.",
        },
        requirements: {
          ar: [
            "`<caption>` متبوعًا بـ`<colgroup>` فيه 4 عناصر `<col>` بعروض مجموعها 100%.",
            "تمييز العمود الثالث عبر فئة على `<col>`.",
            '`<thead>` و`<tbody>` مع `scope="col"` و`scope="row"`.',
          ],
          en: [
            "`<caption>` followed by `<colgroup>` with 4 `<col>` elements summing to 100%.",
            "Highlight column 3 via a class on `<col>`.",
            '`<thead>` and `<tbody>` with `scope="col"` and `scope="row"`.',
          ],
        },
        hint: {
          ar: "ضع `<colgroup>` مباشرةً بعد `<caption>` وقبل `<thead>` ليكون مستند HTML صالحًا.",
          en: "Place `<colgroup>` immediately after `<caption>` and before `<thead>` for valid HTML.",
        },
        solution: {
          language: "HTML",
          code: '<style>\n  table { width: 100%; border-collapse: collapse; table-layout: fixed; }\n  th, td { border: 1px solid #cbd5e1; padding: 10px; text-align: start; }\n  .recommended { background: #eef4ff; }\n  .num { font-variant-numeric: tabular-nums; }\n</style>\n<table>\n  <caption>مقارنة خطط دراسة تطوير الويب</caption>\n  <colgroup>\n    <col style="width: 34%">\n    <col style="width: 22%">\n    <col class="recommended" style="width: 22%">\n    <col style="width: 22%">\n  </colgroup>\n  <thead>\n    <tr>\n      <th scope="col">المعيار</th>\n      <th scope="col">خطة مرنة</th>\n      <th scope="col">خطة مكثفة</th>\n      <th scope="col">خطة جامعية</th>\n    </tr>\n  </thead>\n  <tbody>\n    <tr>\n      <th scope="row">ساعات أسبوعيًا</th>\n      <td class="num">4</td>\n      <td class="num">10</td>\n      <td class="num">15</td>\n    </tr>\n    <tr>\n      <th scope="row">المدة بالأسابيع</th>\n      <td class="num">20</td>\n      <td class="num">8</td>\n      <td class="num">6</td>\n    </tr>\n  </tbody>\n</table>',
          explanation: {
            ar: "تحقق `table-layout: fixed` مع `<colgroup>` توازنًا ثابتًا وسريع التصيير للأعمدة الأربعة وتميّز العمود الثالث بسطر واحد.",
            en: "`table-layout: fixed` + `<colgroup>` deliver fast, deterministic column sizing and highlight column 3 in one declarative line.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`<colgroup>` و`<col>` يتحكمان بعرض الأعمدة وخلفياتها مركزيًا مباشرة بعد `<caption>`.",
        "`table-layout: fixed` يسرّع تصيير الجداول الكبيرة ويمنع تمدد الأعمدة غير المتوازن.",
        "`border-collapse: collapse` و`font-variant-numeric: tabular-nums` أساسا العرض الجدولي النظيف.",
      ],
      en: [
        "`<colgroup>` and `<col>` control column widths and backgrounds centrally right after `<caption>`.",
        "`table-layout: fixed` speeds up large table rendering and guarantees deterministic column widths.",
        "`border-collapse: collapse` and `tabular-nums` elevate tabular readability.",
      ],
    },
    glossary: [
      {
        term: "`<colgroup>`",
        definition: {
          ar: "عنصر يجمع تعريفات أعمدة الجدول (`<col>`) لتطبيق العرض والخلفية على العمود كله.",
          en: "An element grouping `<col>` definitions to apply column-level widths and backgrounds.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "أين يقع عنصر `<colgroup>` في الترتيب القياسي لأبناء `<table>`؟",
        questionEn:
          "Where does `<colgroup>` belong among the children of `<table>`?",
        optionsAr: [
          "بعد `<tfoot>` في نهاية الجدول",
          "مباشرة بعد `<caption>` (إن وُجد) وقبل `<thead>` و`<tbody>`",
          "داخل `<tr>` في الصف الأول",
          "داخل `<head>`",
        ],
        optionsEn: [
          "After `<tfoot>` at the end of the table",
          "Immediately after `<caption>` (if present) and before `<thead>`/`<tbody>`",
          "Inside the first `<tr>`",
          "Inside `<head>`",
        ],
        answer: 1,
        explanationAr:
          "ترتيب أبناء `<table>` القياسي هو: `caption` → `colgroup` → `thead` → `tbody` → `tfoot`.",
        explanationEn:
          "The valid `<table>` child order is `caption` → `colgroup` → `thead` → `tbody` → `tfoot`.",
      },
      {
        questionAr:
          "ما الميزة الأهم لـ`table-layout: fixed` في الجداول ذات الصفوف الكثيرة؟",
        questionEn:
          "What is the primary advantage of `table-layout: fixed` on large tables?",
        optionsAr: [
          "حذف الحدود تلقائيًا",
          "حساب عرض الأعمدة من الصف الأول/`<colgroup>` مباشرة دون انتظار قياس جميع الصفوف",
          "ترتيب الصفوف أبجديًا تلقائيًا",
          "منع التمرير الأفقي على الهاتف",
        ],
        optionsEn: [
          "Automatically removes borders",
          "Computes column widths from `<colgroup>` or the first row without measuring every cell in the table",
          "Sorts rows alphabetically",
          "Prevents horizontal scrolling on mobile",
        ],
        answer: 1,
        explanationAr:
          "يتجنب المتصفح مسح كل الخلايا لحساب الأعمدة، فيرسم الجدول أسرع وبعروض ثابتة متوقعة.",
        explanationEn:
          "Browsers skip full-table content measurement, yielding faster first paint and predictable column widths.",
      },
      {
        questionAr: "أي خاصية CSS **لا** تؤثر عند تطبيقها على عنصر `<col>`؟",
        questionEn:
          "Which CSS property does **not** apply to cells when set on `<col>`?",
        optionsAr: [
          "`width`",
          "`background`",
          "`color` (لون النص)",
          "`visibility: collapse`",
        ],
        optionsEn: [
          "`width`",
          "`background`",
          "`color` (text color)",
          "`visibility: collapse`",
        ],
        answer: 2,
        explanationAr:
          "لأن خلايا `<td>` ليست أبناءً لـ`<col>` في DOM، فلا ترث منه `color` أو `padding`؛ بل يدعم `<col>` فقط `width` و`background` و`border` و`visibility`.",
        explanationEn:
          "Since `<td>` elements are not DOM descendants of `<col>`, `color` does not inherit—only `width`, `background`, `border`, and `visibility` apply.",
      },
      {
        questionAr:
          "ما دور `font-variant-numeric: tabular-nums` في الجداول الرقمية؟",
        questionEn:
          "What does `font-variant-numeric: tabular-nums` achieve in numeric tables?",
        optionsAr: [
          "تحويل الأرقام إلى أرقام رومانية",
          "توحيد عرض جميع الأرقام `0`–`9` لتصطف الخانات والفواصل العشرية رأسيًا بدقة",
          "جمع عمود الأرقام تلقائيًا",
          "تغيير حجم خط الرؤوس",
        ],
        optionsEn: [
          "Converts numbers to Roman numerals",
          "Gives digits `0`–`9` equal width so place values and decimals align vertically",
          "Sums column values automatically",
          "Resizes table headings",
        ],
        answer: 1,
        explanationAr:
          "الأرقام الجدولية (`tabular-nums`) تجعل مقارنة الأعداد عبر الصفوف سريعة ومريحة بصريًا.",
        explanationEn:
          "Equal-width tabular digits make comparing values down a column effortless.",
      },
    ],
  },
  {
    slug: "html-letter-project",
    title: {
      ar: "مشروع تطبيقي 1: تنسيق رسالة قبول جامعية دلالية",
      en: "Capstone Lab 1: Marking up an academic university letter",
    },
    description: {
      ar: "مشروع عملي متكامل يجمع مهارات الوحدتين 1 و2: هيكلة رسالة قبول جامعية رسمية كاملة باستخدام `doctype`، `<address>`، `<time datetime>`، `<abbr>`، `<sub>`/`<sup>`، `<blockquote>`، `<dl>`، و`<ol>` مع معايير تقييم ذاتي.",
      en: "A comprehensive hands-on capstone synthesizing Units 1–2: structuring a complete academic admission letter with `doctype`, `<address>`, `<time datetime>`, `<abbr>`, `<sub>`/`<sup>`, `<blockquote>`, `<dl>`, and `<ol>` plus a self-grading rubric.",
    },
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Marking_up_a_letter",
    prerequisites: {
      ar: [
        "إتقان جميع دروس الوحدة 1 (الأساسيات، `<head>`، العناوين، التأكيد، القوائم، الروابط) ودرس النصوص المتقدمة.",
      ],
      en: [
        "Completion of Unit 1 (syntax, `<head>`, headings, emphasis, lists, links) and Advanced text features.",
      ],
    },
    objectives: {
      ar: [
        "بناء مستند HTML5 كامل خالٍ من الأخطاء يجمع أكثر من 15 عنصرًا دلاليًا مترابطًا.",
        "التفريق العملي بين `<address>` لجهة التواصل وبين `<p>`/`<br>` لعنوان المستلم البريدي.",
        "تمثيل التواريخ (`<time>`) والاختصارات (`<abbr>`) والمعادلات العلمية (`<sub>`/`<sup>`) والاقتباس المعزو (`<figure>`/`<blockquote>`/`<cite>`).",
        "تقييم الشيفرة ذاتيًا عبر قائمة فحص جامعية قبل التحقق النهائي.",
      ],
      en: [
        "Author a complete, valid HTML5 document integrating 15+ semantic elements cohesively.",
        "Distinguish sender contact `<address>` from recipient postal lines (`<p>`/`<br>`).",
        "Encode dates (`<time>`), abbreviations (`<abbr>`), scientific notation (`<sub>`/`<sup>`), and attributed quotations.",
        "Self-audit the deliverable against an academic grading rubric.",
      ],
    },
    sections: [
      {
        title: {
          ar: "مواصفات المشروع ومعايير التقييم الجامعي",
          en: "Project specification and academic grading rubric",
        },
        body: {
          ar: "المتطلبات الوظيفية والدلالية لرسالة القبول الأكاديمية وكيفية مراجعتها.",
          en: "Functional and semantic requirements for the admission letter and how to grade your work.",
        },
        paragraphs: {
          ar: [
            "الهدف من هذا المشروع التطبيقي هو الانتقال من التمارين الصغيرة إلى **مستند أكاديمي واقعي متكامل**. ستبني رسالة قبول رسمية موجهة من «عمادة الدراسات العليا في كلية علوم الحاسوب» إلى طالب باحث متقدم لبرنامج الماجستير.",
            "راجع الجدول أدناه قبل البدء بالكتابة في المختبر؛ كل معيار فيه يمثّل نقطة تقييم حقيقية تُختبر بها جودة شيفرة HTML في المشاريع الجامعية والمهنية.",
          ],
          en: [
            "This capstone moves you from isolated snippets to a **complete, real-world academic document**. You will mark up an official graduate admission letter from a Computer Science Dean's Office to an incoming MSc researcher.",
            "Review the rubric below before coding in the playground—each row reflects a concrete quality check used in university and production code reviews.",
          ],
        },
        table: {
          title: {
            ar: "قائمة التقييم الذاتي لمشروع الرسالة الجامعية",
            en: "Self-grading rubric for the university letter project",
          },
          headers: {
            ar: ["المعيار", "العناصر المطلوبة", "الوزن"],
            en: ["Criterion", "Required markup", "Weight"],
          },
          rows: [
            {
              cellsAr: [
                "بنية المستند والترميز",
                '`<!doctype html>`، `lang="ar" dir="rtl"`، `<meta charset="utf-8">`، `<title>`',
                "20%",
              ],
              cellsEn: [
                "Document & metadata",
                '`<!doctype html>`, `lang`/`dir`, `<meta charset="utf-8">`, `<title>`',
                "20%",
              ],
            },
            {
              cellsAr: [
                "بيانات المرسل والتاريخ والعناوين",
                '`<address>` للمرسل، `<time datetime="...">`، هرم `<h1>` و`<h2>` دون تخطّي',
                "25%",
              ],
              cellsEn: [
                "Sender, date & hierarchy",
                'Sender `<address>`, `<time datetime="...">`, sequential `<h1>`/`<h2>`',
                "25%",
              ],
            },
            {
              cellsAr: [
                "القوائم والنصوص العلمية",
                "`<ol>` للأولويات، `<ul>` للتواريخ، `<dl>` للمصطلحات، `<sub>`/`<sup>`، `<abbr>`",
                "35%",
              ],
              cellsEn: [
                "Lists & scientific inline markup",
                "`<ol>`, `<ul>`, `<dl>`, `<sub>`/`<sup>`, `<abbr>`",
                "35%",
              ],
            },
            {
              cellsAr: [
                "الاقتباس والروابط الآمنة",
                '`<figure>`+`<blockquote>`+`<cite>`، وروابط `mailto:` وخارجية بـ`rel="noopener noreferrer"`',
                "20%",
              ],
              cellsEn: [
                "Citation & secure links",
                '`<figure>`+`<blockquote>`+`<cite>`, `mailto:` and `rel="noopener noreferrer"`',
                "20%",
              ],
            },
          ],
        },
      },
    ],
    playgroundCode: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>خطاب قبول الدراسات العليا — كلية علوم الحاسوب</title>
    <style>
      body { max-width: 46rem; margin: 0 auto; padding: 1.5rem; font-family: system-ui, sans-serif; line-height: 1.85; color: #0f172a; }
      header { border-bottom: 2px solid #2563eb; padding-bottom: 1rem; margin-bottom: 1.5rem; }
      address { font-style: normal; color: #334155; }
      blockquote { border-inline-start: 4px solid #2563eb; margin: 1rem 0; padding: 0.5rem 1rem; background: #eef4ff; }
    </style>
  </head>
  <body>
    <header>
      <address>
        <strong>أ. د. سلمى المنصور</strong><br>
        عمادة الدراسات العليا — كلية علوم الحاسوب<br>
        البريد: <a href="mailto:admissions@example.edu">admissions@example.edu</a>
      </address>
      <p><time datetime="2026-12-22">22 ديسمبر 2026</time></p>
    </header>

    <main>
      <h1>الموضوع: قبولك في برنامج ماجستير هندسة البرمجيات</h1>
      <p>عزيزي الباحث <strong>طارق</strong>، يسعدنا إبلاغك بقبول طلبك للالتحاق بالبرنامج.</p>

      <h2>1. مواعيد بدء الفصول الدراسية</h2>
      <ul>
        <li>الفصل الأول: <time datetime="2027-01-18">18 يناير 2027</time></li>
        <li>الفصل الثاني: <time datetime="2027-05-10">10 مايو 2027</time></li>
      </ul>

      <h2>2. المساقات التأسيسية حسب الأولوية</h2>
      <ol>
        <li>تطوير معايير الويب باستخدام <abbr title="HyperText Markup Language">HTML</abbr> و<abbr title="Cascading Style Sheets">CSS</abbr>.</li>
        <li>تحليل التعقيد الخوارزمي من الرتبة O(n<sup>2</sup>) إلى O(n log n) وحساب استهلاك الطاقة لمركبات مثل H<sub>2</sub>O في المختبر الحاسوبي.</li>
      </ol>

      <h2>3. مصطلحات بحثية ستتناولها</h2>
      <dl>
        <dt>Semantic Web</dt>
        <dd>هيكلة البيانات على الويب بمعانٍ قابلة للفهم الآلي والبشري.</dd>
        <dt>Accessibility (WCAG)</dt>
        <dd>ضمان إتاحة الأنظمة الرقمية لجميع المستخدمين دون عوائق.</dd>
      </dl>

      <figure>
        <blockquote cite="https://www.w3.org/">
          <p>إن تصميم الأنظمة الجيد يبدأ بأساس دلالي واضح قبل أي طبقة بصرية.</p>
        </blockquote>
        <figcaption>— شعار الكلية، <cite>دليل البحث العلمي</cite></figcaption>
      </figure>

      <p>
        للاطلاع على اللائحة الكاملة، تفضل بزيارة
        <a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer">
          بوابة المراجع القياسية (تُفتح في نافذة جديدة)
        </a>.
      </p>
    </main>
  </body>
</html>`,
    exercise: {
      ar: "عدّل خطاب القبول في المختبر أعلاه لإضافة قسم ثالث بمتطلبات التسجيل النهائي وجدول رسوم مصغّر، ثم راجع جميع بنود قائمة التقييم الذاتي.",
      en: "Extend the admission letter in the playground with a third section on enrollment steps and a small fee table, then audit against every rubric item.",
    },
    exercises: [
      {
        title: {
          ar: "توسيع خطاب القبول بقسم إجراءات التسجيل وتوقيع رسمي",
          en: "Extend the admission letter with enrollment steps and formal sign-off",
        },
        prompt: {
          ar: "أضف إلى الرسالة قسمًا بعنوان `<h2>3. إجراءات تثبيت المقعد</h2>` يضم قائمة مرتبة من 3 خطوات، وموعدًا نهائيًا مميزًا بـ`<strong>` و`<time datetime>`، وتذييلًا بـ`<footer>` يحتوي ملاحظة قانونية داخل `<small>`.",
          en: "Add an `<h2>3. Seat confirmation steps</h2>` section with a 3-step ordered list, a deadline highlighted with `<strong>` + `<time datetime>`, and a `<footer>` containing `<small>` fine print.",
        },
        hint: {
          ar: "حافظ على تسلسل العناوين (`h1 -> h2`) واستخدم `ISO 8601` داخل `datetime`.",
          en: "Keep heading hierarchy sequential (`h1 -> h2`) and use `ISO 8601` inside `datetime`.",
        },
        solution: {
          language: "HTML",
          code: '<section>\n  <h2>3. إجراءات تثبيت المقعد</h2>\n  <ol>\n    <li>إرسال نسخة مصدّقة من كشف الدرجات عبر البوابة الإلكترونية.</li>\n    <li>استكمال نموذج اختيار المسار البحثي.</li>\n    <li>تأكيد الحضور للجلسة التعريفية قبل <strong><time datetime="2027-01-05">5 يناير 2027</time></strong>.</li>\n  </ol>\n</section>\n<footer>\n  <p><small>هذا الخطاب صادر إلكترونيًا لأغراض التثبيت الأكاديمي الرسمي.</small></p>\n</footer>',
          explanation: {
            ar: "يطبّق القسم المضاف التسلسل الهرمي السليم والتمييز الدلالي للموعد النهائي والحاشية القانونية في التذييل.",
            en: "The extension preserves heading hierarchy, semantic deadline emphasis, and `<small>` fine print in `<footer>`.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "المشاريع الحقيقية تختبر تناغم عناصر HTML معًا (الرأس، المعالم، التواريخ، القوائم، الاقتباسات، الروابط الآمنة).",
        "التحقق بـ`W3C Nu HTML Checker` وقائمة تقييم دلالية يكشف الأخطاء قبل كتابة سطر CSS واحد.",
      ],
      en: [
        "Real deliverables test how HTML semantics work together—metadata, landmarks, timestamps, lists, citations, and hardened links.",
        "Auditing with a semantic rubric and the `W3C Nu HTML Checker` catches structural flaws before styling begins.",
      ],
    },
    quiz: [
      {
        questionAr:
          "في خطاب رسمي، أي عنصر يُستخدم لتاريخ إصدار الخطاب ليكون مقروءًا للبشر ومحركات البحث معًا؟",
        questionEn:
          "In a formal letter, which element encodes the issue date for both humans and machines?",
        optionsAr: [
          '`<span class="date">`',
          '`<time datetime="2026-12-22">`',
          '`<meta name="date">`',
          "`<data>` بدون قيمة",
        ],
        optionsEn: [
          '`<span class="date">`',
          '`<time datetime="2026-12-22">`',
          '`<meta name="date">`',
          "`<data>` without value",
        ],
        answer: 1,
        explanationAr:
          '`<time datetime="...">` يربط النص المترجم بصيغة تاريخ `ISO 8601` قياسية. أما span بتسمية class فلا يحمل أي معنى تاريخي للآلات.',
        explanationEn:
          '`<time datetime="...">` binds localized date prose to a standard `ISO 8601` timestamp. A span with a class name carries no date meaning for machines.',
      },
      {
        questionAr:
          "كيف نكتب الصيغة الكيميائية `H₂O` والأس الرياضي `10³` دلاليًا في HTML؟",
        questionEn:
          "How are the chemical formula `H₂O` and exponent `10³` marked up semantically in HTML?",
        optionsAr: [
          "`H<sup>2</sup>O` و`10<sub>3</sub>`",
          "`H<sub>2</sub>O` و`10<sup>3</sup>`",
          "`H<small>2</small>O` و`10<b>3</b>`",
          "بنصوص عادية مع CSS فقط",
        ],
        optionsEn: [
          "`H<sup>2</sup>O` and `10<sub>3</sub>`",
          "`H<sub>2</sub>O` and `10<sup>3</sup>`",
          "`H<small>2</small>O` and `10<b>3</b>`",
          "Plain text styled via CSS only",
        ],
        answer: 1,
        explanationAr:
          "`<sub>` للدليل السفلي (`Subscript`) و`<sup>` للأس العلوي (`Superscript`).",
        explanationEn:
          "`<sub>` is for subscripts (`H₂O`) and `<sup>` is for superscripts (`10³`).",
      },
      {
        questionAr:
          "ما العنصر الصحيح لمعلومات تواصل العمادة المُرسِلة في ترويسة الخطاب؟",
        questionEn:
          "Which element properly marks up the sending dean's office contact details in the letter header?",
        optionsAr: ["`<aside>`", "`<address>`", "`<cite>`", "`<kbd>`"],
        optionsEn: ["`<aside>`", "`<address>`", "`<cite>`", "`<kbd>`"],
        answer: 1,
        explanationAr:
          "`<address>` مخصص تحديدًا لمعلومات التواصل مع مؤلف أو مرسل المستند.",
        explanationEn:
          "`<address>` specifically represents contact information for the document's author or sender.",
      },
      {
        questionAr:
          "أي قائمة هي الأنسب لـ«خطوات تثبيت المقعد الجامعي بالترتيب»؟",
        questionEn:
          "Which list element best encodes 'Sequential steps to confirm university enrollment'?",
        optionsAr: ["`<ul>`", "`<ol>`", "`<dl>`", "`<nav>`"],
        optionsEn: ["`<ul>`", "`<ol>`", "`<dl>`", "`<nav>`"],
        answer: 1,
        explanationAr:
          "الخطوات المتسلسلة يعتمد معناها على الترتيب؛ لذا فـ`<ol>` هي الاختيار الدلالي الصحيح.",
        explanationEn:
          "Sequential instructions depend on order, making `<ol>` the proper semantic element.",
      },
    ],
  },
  {
    slug: "html-page-content-project",
    title: {
      ar: "مشروع تطبيقي 2: هندسة صفحة بوابة معرفية دلالية كاملة",
      en: "Capstone Lab 2: Architecting a complete semantic portal page",
    },
    description: {
      ar: "تحويل مخطط تخطيط (`Wireframe`) كامل لصفحة بوابة تعليمية إلى HTML دلالي نظيف يجمع رابط التخطي، معالم الصفحة الكاملة، مقالًا متعدد الأقسام، معرض صور بـ`<figure>`، شريطًا جانبيًا، وجدول مواعيد متاحًا.",
      en: "Translate a full educational portal wireframe into clean semantic HTML combining a skip link, complete ARIA landmarks, a multi-section article, `<figure>` media, an `<aside>` sidebar, and an accessible schedule table.",
    },
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_a_page_of_content",
    prerequisites: {
      ar: [
        "إتقان معالم الصفحة (`header`, `nav`, `main`, `article`, `aside`, `footer`)، والصور، والجداول، وإتاحة الوصول.",
      ],
      en: [
        "Mastery of HTML landmarks, images, tables, and accessibility principles.",
      ],
    },
    objectives: {
      ar: [
        "تحليل مخطط صفحة مرئي (`Wireframe`) وتوزيع كل كتلة على عنصر HTML الدلالي المقابل لها قبل كتابة CSS.",
        "التحقق من شجرة المعالم (`Landmark Tree`) وهرم العناوين (`h1`–`h3`) وتنقّل لوحة المفاتيح عبر الصفحة بأكملها.",
        "الدمج المتناسق بين المعالم، الصور المعلّقة، القوائم، والجداول المتاحة داخل مستند واحد متماسك.",
      ],
      en: [
        "Decompose a visual wireframe into semantic HTML landmarks prior to writing CSS.",
        "Verify landmark uniqueness, sequential heading outlines (`h1`–`h3`), and end-to-end keyboard navigation.",
        "Integrate landmarks, captioned figures, lists, and accessible tables cohesively in one production-style page.",
      ],
    },
    sections: [
      {
        title: {
          ar: "منهجية تحويل المخطط البصري (`Wireframe`) إلى شجرة HTML دلالية",
          en: "Methodology: translating a visual wireframe into a semantic HTML tree",
        },
        body: {
          ar: "أربع خطوات يتبعها مهندسو الواجهات المحترفون قبل كتابة أول قاعدة CSS.",
          en: "The four-step blueprint senior frontend engineers use before writing any CSS.",
        },
        paragraphs: {
          ar: [
            'قبل لمس أي لون أو خط في CSS، يمر بناء أي صفحة احترافية بأربع خطوات هندسية:\n1) **تحديد المعالم الكبرى:** `header` (الشعار + `nav` الرئيسي)، `main` (المحتوى الفريد + `id="main-content"` لرابط التخطي)، `aside` (المحتوى الجانبي الداعم)، `footer` (الحقوق والتواصل).\n2) **رسم هرم العناوين:** `<h1>` واحد لعنوان الصفحة، `<h2>` للأقسام الكبرى والشريط الجانبي، و`<h3>` للبطاقات أو الفروع.\n3) **تعيين العناصر المتخصصة:** `<ul>` لروابط التنقل، `<figure>` للصور التوضيحية، `<table>` لجدول المواعيد، `<time>` للتواريخ.\n4) **اختبار الصفحة بدون CSS:** إذا بدت الصفحة مفهومة ومرتبة وقابلة للقراءة بالترتيب الصحيح دون أي تنسيق، فبنية HTML لديك ممتازة!',
          ],
          en: [
            "Before touching colors or typography, structure any production page in four steps:\n1) **Map top-level landmarks:** `header` (brand + primary `nav`), `main` (`id=\"main-content\"` for the skip link), `aside` (supplementary content), and `footer`.\n2) **Plot the heading outline:** one `<h1>`, `<h2>` for major sections and sidebar, `<h3>` for sub-items.\n3) **Pick specialized semantics:** `<ul>` for nav links, `<figure>` for visuals, `<table>` for schedules, `<time>` for dates.\n4) **Run the 'no-CSS test':** if the page reads logically and cleanly with stylesheets stripped away, your HTML architecture is solid!",
          ],
        },
      },
    ],
    playgroundCode: `<!doctype html>
<html lang="ar" dir="rtl">
  <head>
    <meta charset="utf-8">
    <meta name="viewport" content="width=device-width, initial-scale=1">
    <title>بوابة مختبرات هندسة الويب — أكاديمية سند</title>
    <style>
      body { margin: 0; font-family: system-ui, sans-serif; line-height: 1.75; color: #0f172a; background: #f8fafc; }
      header, footer { background: #ffffff; border-bottom: 1px solid #dbe3ef; padding: 1rem 1.5rem; }
      nav ul { display: flex; gap: 1rem; list-style: none; padding: 0; margin: 0.5rem 0 0; }
      main { display: grid; gap: 1.5rem; padding: 1.5rem; max-width: 60rem; margin: 0 auto; }
      @media (min-width: 720px) { main { grid-template-columns: 2fr 1fr; } }
      article, aside { background: #ffffff; border: 1px solid #dbe3ef; border-radius: 8px; padding: 1.25rem; }
      table { width: 100%; border-collapse: collapse; margin-top: 0.75rem; }
      th, td { border: 1px solid #dbe3ef; padding: 0.5rem; text-align: start; }
    </style>
  </head>
  <body>
    <a href="#main-content">تخطّي إلى المحتوى الرئيسي</a>

    <header>
      <strong>بوابة مختبرات هندسة الويب</strong>
      <nav aria-label="التنقل الرئيسي">
        <ul>
          <li><a href="#overview">نظرة عامة</a></li>
          <li><a href="#schedule">الجدول الأسبوعي</a></li>
          <li><a href="#resources">المراجع</a></li>
        </ul>
      </nav>
    </header>

    <main id="main-content">
      <article id="overview">
        <h1>مختبرات الفصل الدراسي</h1>
        <p>تجمع هذه البوابة تطبيقات عملية على HTML الدلالي وإتاحة الوصول وبناء النماذج الآمنة.</p>

        <section id="schedule" aria-labelledby="schedule-heading">
          <h2 id="schedule-heading">جدول الجلسات العملية</h2>
          <table>
            <caption>مواعيد مختبرات الأسبوع الأول</caption>
            <thead>
              <tr>
                <th scope="col">اليوم</th>
                <th scope="col">الموضوع</th>
                <th scope="col">المدة</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row">الأحد</th>
                <td>بنية المستند وشجرة DOM</td>
                <td>90 دقيقة</td>
              </tr>
              <tr>
                <th scope="row">الثلاثاء</th>
                <td>النماذج والتحقق وأمن الإرسال</td>
                <td>90 دقيقة</td>
              </tr>
            </tbody>
          </table>
        </section>
      </article>

      <aside id="resources" aria-label="مصادر سريعة">
        <h2>مراجع سريعة</h2>
        <ul>
          <li>
            <a href="https://developer.mozilla.org/" target="_blank" rel="noopener noreferrer">
              توثيق MDN (يُفتح في نافذة جديدة)
            </a>
          </li>
          <li>
            <a href="https://validator.w3.org/nu/" target="_blank" rel="noopener noreferrer">
              مدقق W3C Nu HTML (يُفتح في نافذة جديدة)
            </a>
          </li>
        </ul>
      </aside>
    </main>

    <footer>
      <p><small>© 2026 أكاديمية سند — بوابة التعلم التطبيقي.</small></p>
    </footer>
  </body>
</html>`,
    exercise: {
      ar: "أضف إلى البوابة في المختبر قسم «أحدث الإعلانات» يحتوي على عنصري `<article>` فرعيين مع `<time datetime>`، وتأكد من خلو الصفحة من أي تخطٍ لمستويات العناوين.",
      en: "Extend the portal with a 'Latest announcements' section containing two nested `<article>` items with `<time datetime>` while preserving sequential headings.",
    },
    exercises: [
      {
        title: {
          ar: "إضافة قسم إعلانات متاح مع تنقل فرعي داخل البوابة",
          en: "Add an accessible announcements section to the portal",
        },
        prompt: {
          ar: "أضف قسمًا داخل `<main>` يعرض إعلانين أكاديميين مستقلين، لكل إعلان عنوان `<h3>` وتاريخ `<time datetime>` ومقتطف نصي.",
          en: "Add a `<section>` inside `<main>` displaying two standalone academic announcements, each with an `<h3>` heading, `<time datetime>`, and summary paragraph.",
        },
        hint: {
          ar: "استخدم `aria-labelledby` على `<section>` لربطه بعنوانه `<h2>`، واجعل كل إعلان داخل `<article>` مستقل.",
          en: "Label `<section>` with `aria-labelledby` pointing to its `<h2>`, and wrap each announcement in its own `<article>`.",
        },
        solution: {
          language: "HTML",
          code: '<section aria-labelledby="announcements-heading">\n  <h2 id="announcements-heading">أحدث الإعلانات</h2>\n  <article>\n    <h3>فتح باب تسليم المشروع الأول</h3>\n    <p><time datetime="2026-12-25">25 ديسمبر 2026</time> — يرجى التحقق من صحة HTML قبل الرفع.</p>\n  </article>\n  <article>\n    <h3>ورشة مراجعة إتاحة الوصول بلوحة المفاتيح</h3>\n    <p><time datetime="2026-12-28">28 ديسمبر 2026</time> — جلسة تفاعلية مباشرة في المختبر.</p>\n  </article>\n</section>',
          explanation: {
            ar: "يحافظ القسم على التسلسل `h1 -> h2 -> h3` ويستخدم `<article>` لكل إعلان مستقل القابل لإعادة النشر.",
            en: "Maintains clean `h1 -> h2 -> h3` hierarchy and wraps each independently reusable announcement in `<article>`.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "اختبار «الصفحة بدون CSS» هو أسرع مؤشر على سلامة البنية الدلالية لـHTML.",
        "تكامل المعالم وهرم العناوين ورابط التخطي والجداول المتاحة يصنع تجربة احترافية لكل مستخدم.",
      ],
      en: [
        "The 'no-CSS test' is the quickest sanity check for clean semantic HTML structure.",
        "Cohesive landmarks, heading outlines, skip links, and accessible tables create resilient web pages.",
      ],
    },
    quiz: [
      {
        questionAr:
          "ما الفكرة الأساسية وراء «اختبار الصفحة بدون CSS» عند مراجعة هيكل HTML؟",
        questionEn:
          "What is the purpose of the 'no-CSS test' when auditing an HTML page?",
        optionsAr: [
          "التحقق من سرعة الإنترنت",
          "التأكد من أن المحتوى والعناوين والقوائم والجداول مفهومة ومرتبة منطقيًا حتى دون أي تنسيق بصري",
          "اختبار ألوان الوضع الداكن",
          "إزالة ملفات JavaScript",
        ],
        optionsEn: [
          "Testing internet speed",
          "Confirming that content, headings, lists, and tables remain logical and readable without visual styling",
          "Checking dark-mode colors",
          "Disabling JavaScript files",
        ],
        answer: 1,
        explanationAr:
          "إذا كانت الصفحة منظمة ومقروءة بوضوح بلا CSS فهذا دليل على دلالة سليمة وتوافق ممتاز مع قارئات الشاشة ومحركات البحث.",
        explanationEn:
          "A page that reads logically without CSS proves solid document semantics for screen readers and search engines.",
      },
      {
        questionAr:
          "أين يجب وضع شريط الروابط الجانبي «مراجع سريعة» الداعم لمحتوى المقال في الصفحة؟",
        questionEn:
          "Which element best wraps a supporting 'Quick references' sidebar alongside an article?",
        optionsAr: ["`<aside>`", "`<footer>`", "`<thead >`", "`<address>`"],
        optionsEn: ["`<aside>`", "`<footer>`", "`<thead>`", "`<address>`"],
        answer: 0,
        explanationAr:
          "`<aside>` يمثل المحتوى التكميلي (`complementary`) المرتبط بالمحتوى الرئيسي مع إمكانية فصله عنه.",
        explanationEn:
          "`<aside>` carries the `complementary` landmark role for supporting sidebar content.",
      },
      {
        questionAr:
          "داخل صفحة البوابة التي تحتوي على `<h1>` للرأس و`<h2>` لقسم الإعلانات، ما مستوى العنوان الصحيح لكل إعلان فرعي؟",
        questionEn:
          "On a portal page with `<h1>` for the page title and `<h2>` for 'Announcements', what heading level fits each individual announcement?",
        optionsAr: ["`<h1>`", "`<h3>`", "`<h5>`", "`<p><b>`"],
        optionsEn: ["`<h1>`", "`<h3>`", "`<h5>`", "`<p><b>`"],
        answer: 1,
        explanationAr:
          "التسلسل الهرمي المنطقي دون تخطي مستويات هو `h1` → `h2` → `h3`.",
        explanationEn:
          "Sequential outlining without skipped levels follows `h1` → `h2` → `h3`.",
      },
      {
        questionAr:
          'ما الهدف من وضع `id="main-content"` على عنصر `<main>` في البوابة؟',
        questionEn:
          'Why place `id="main-content"` on `<main>` in the portal layout?',
        optionsAr: [
          "لتشغيل CSS Grid تلقائيًا",
          'ليكون الهدف المباشر لرابط التخطّي `<a href="#main-content">` لمستخدمي لوحة المفاتيح',
          "لإخفاء `<main>` على الهواتف",
          "لأنه شرط إلزامي لعمل `<table>`",
        ],
        optionsEn: [
          "To enable CSS Grid automatically",
          'To serve as the fragment destination for the keyboard accessibility skip link `<a href="#main-content">`',
          "To hide `<main>` on phones",
          "Because `<table>` requires it",
        ],
        answer: 1,
        explanationAr:
          "يتيح المعرف `main-content` لرابط التخطي القفز مباشرة فوق الشريط العلوي المتكرر إلى المحتوى الأساسي.",
        explanationEn:
          "The `main-content` id anchors the skip link so keyboard users bypass repetitive header navigation.",
      },
    ],
  },
];
