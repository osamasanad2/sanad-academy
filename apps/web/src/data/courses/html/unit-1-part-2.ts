import type { HtmlLesson } from "@/data/courses/html/types";

export const htmlUnit1Part2: HtmlLesson[] = [
  {
    slug: "emphasis-importance",
    title: {
      ar: "التأكيد الدلالي والأهمية والوسوم النصية المتقدمة",
      en: "Semantic emphasis, importance, and inline text elements",
    },
    description: {
      ar: "الفصل المعماري بين المعنى والمظهر في النصوص السطرية: الفروق الدقيقة بين `em`/`i` و`strong`/`b`، التظليل والتعديلات، وعناصر التوثيق التقني (`code`، `kbd`، `samp`، `abbr`، `time`).",
      en: "Separating semantics from visual styling in inline text: precise distinctions between `em`/`i` and `strong`/`b`, highlights and edits, and technical documentation elements (`code`, `kbd`, `samp`, `abbr`, `time`).",
    },
    duration: "75 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Emphasis_and_importance",
    prerequisites: {
      ar: [
        "فهم بنية الفقرات (`<p>`) ومفهوم العناصر السطرية (`Phrasing Content`).",
      ],
      en: [
        "Understanding of paragraphs (`<p>`) and inline `Phrasing Content`.",
      ],
    },
    objectives: {
      ar: [
        "التمييز الدقيق بين `<em>` (تغيير نبرة المعنى) و`<i>` (مصطلح/نبرة بديلة دون توكيد).",
        "التمييز بين `<strong>` (أهمية أو تحذير جوهري) و`<b>` (جذب بصري دون أهمية إضافية).",
        "استخدام `<mark>` و`<del>` و`<ins>` و`<sub>` و`<sup>` و`<small>` في مواضعها القياسية.",
        "توثيق الشيفرة ومفاتيح الإدخال والاختصارات والتواريخ بـ`<code>` و`<kbd>` و`<samp>` و`<abbr>` و`<time>`.",
      ],
      en: [
        "Accurately distinguish `<em>` (stress emphasis altering meaning) from `<i>` (idiomatic or technical offset).",
        "Distinguish `<strong>` (strong importance/urgency) from `<b>` (stylistic attention without extra importance).",
        "Apply `<mark>`, `<del>`, `<ins>`, `<sub>`, `<sup>`, and `<small>` per specification.",
        "Mark up code, keyboard input, program output, abbreviations, and machine-readable dates using `<code>`, `<kbd>`, `<samp>`, `<abbr>`, and `<time>`.",
      ],
    },
    sections: [
      {
        title: {
          ar: "الفرق الجوهري بين `<em>` و`<i>`، وبين `<strong>` و`<b>`",
          en: "The exact distinction between `<em>`/`<i>` and `<strong>`/`<b>`",
        },
        body: {
          ar: "لماذا لا تتكافأ الوسوم التي تتشابه في الشكل الافتراضي (المائل أو العريض).",
          en: "Why elements with identical default browser styles carry very different semantics.",
        },
        paragraphs: {
          ar: [
            "من أكثر المفاهيم التي يخطئ فيها المبتدئون افتراض أن `<em>` مجرد بديل لـ`<i>` (خط مائل)، وأن `<strong>` مجرد بديل لـ`<b>` (خط عريض). في مواصفة HTML5 الحديثة، لكل وسم من الأربعة **دور دلالي مختلف**:",
            "يُستخدم **`<em>`** (`Stress Emphasis`) عندما يغيّر التشديد على كلمة معنى الجملة بالكامل؛ قارن بين: «أنا *سعيد* لأنك حضرت» مقابل «أنا سعيد لأنك *أنت* حضرت». ويمكن تداخل `<em>` لرفع درجة التوكيد. أما **`<i>`** فيُستخدم لنص يختلف في نبرته عن السياق دون توكيد، مثل مصطلح علمي أو عبارة بلغة أجنبية أو فكرة داخلية.",
            "يُستخدم **`<strong>`** للمحتوى ذي **الأهمية البالغة أو الإلحاح أو الخطورة** مثل التحذيرات الأمنية أو الشروط الإلزامية. أما **`<b>`** فيُستخدم لجذب الانتباه البصري إلى كلمات مفتاحية في ملخص أو أسماء منتجات داخل مراجعة دون إضفاء أهمية دلالية إضافية. وإذا كان هدفك المظهر العريض أو المائل فقط لتصميم عام، فالمكان الصحيح هو `font-weight` و`font-style` في CSS.",
          ],
          en: [
            "A classic beginner misconception is treating `<em>` as a synonym for `<i>` (italic) and `<strong>` as a synonym for `<b>` (bold). Under HTML5, all four carry **distinct semantic roles**:",
            "**`<em>`** marks stress emphasis that changes a sentence's meaning—compare 'I am *glad* you came' vs. 'I am glad *you* came'—and can be nested to intensify stress. **`<i>`** offsets text in an alternate voice or mood without stress, such as technical terms, foreign phrases, or taxonomic names.",
            "**`<strong>`** signals **strong importance, seriousness, or urgency** (warnings, critical instructions). **`<b>`** draws visual attention to keywords in a summary or product names in a review without implying extra importance. For purely decorative styling, use CSS `font-weight` and `font-style` instead.",
          ],
        },
        code: '<p><strong>تحذير أمني:</strong> لا تحفظ ملف <code>.env</code> في Git <em>أبدًا</em>.</p>\n<p>يُعرف هذا المبدأ في هندسة البرمجيات باسم <i lang="en">Separation of Concerns</i>.</p>',
        expectedOutput: "تحذير أمني: (عريض) لا تحفظ ملف .env في Git أبدًا (مائل مؤكَّد).\nيُعرف هذا المبدأ... باسم Separation of Concerns (مائل).",
      },
      {
        title: {
          ar: "وسوم التمييز والتعديل والتعليق القانوني والرياضيات",
          en: "Highlighting, document edits, fine print, and scientific notation",
        },
        body: {
          ar: "متى تستخدم mark وdel وins وsmall وsub وsup في المستندات الاحترافية.",
          en: "Applying mark, del, ins, small, sub, and sup accurately in professional documents.",
        },
        paragraphs: {
          ar: [
            "يمثّل **`<mark>`** نصًا مُظلَّلًا لأهميته في **السياق الحالي للقارئ** (مثل إبراز كلمة البحث المطابقة داخل النتائج أو تظليل سطر مهم داخل اقتباس)، وهو مختلف عن `<strong>` الذي يعبّر عن أهمية متأصلة في النص الأصلي.",
            "لتوثيق تعديلات النصوص والأسعار نستخدم **`<del>`** للمحذوف و**`<ins>`** للمُضاف (مع سمات اختيارية `datetime` و`cite`)، في حين يُستخدم **`<s>`** للنص الذي لم يعد دقيقًا أو ذا صلة (مثل سعر قديم قبل الخصم). أما **`<small>`** فيعبّر عن «التعليقات الجانبية والحواشي القانونية وحقوق النشر»، وليس مجرد تصغير خط!",
            "وفي المحتوى العلمي والرياضي، يُستخدم **`<sub>`** للدليل السفلي (`H₂O`) و**`<sup>`** للأُس العلوي (`O(n²)`)، مما يحفظ الدلالة الرياضية ويسمح للقارئات الصوتية بالتعامل معها بشكل سليم.",
          ],
          en: [
            "**`<mark>`** highlights text relevant to the **reader's current context** (such as matching search terms or highlighted passages inside a quotation), unlike `<strong>` which conveys inherent importance in the original author's text.",
            "For tracked document edits, **`<del>`** marks deleted text and **`<ins>`** marks inserted text (optionally carrying `datetime` and `cite`), whereas **`<s>`** denotes text that is no longer accurate (such as a former price). **`<small>`** semantically represents side comments, disclaimers, and copyright notices—not merely smaller text.",
            "For scientific and mathematical writing, **`<sub>`** renders subscripts (`H₂O`) and **`<sup>`** renders superscripts (`O(n²)`), preserving mathematical semantics.",
          ],
        },
        code: "<p>نتيجة البحث: يدعم <mark>HTML5</mark> التوثيق الدلالي للوسائط.</p>\n<p>التعقيد الزمني لفرز الفقاعات هو O(n<sup>2</sup>)، وصيغة الماء هي H<sub>2</sub>O.</p>\n<p>رسوم الورشة: <s>100$</s> <ins>مجانية بالكامل</ins>.</p>\n<p><small>© 2026 أكاديمية سند — المحتوى مرخّص للاستخدام التعليمي.</small></p>",
        expectedOutput: "نتيجة البحث: يدعم HTML5 (مظلَّلة) التوثيق الدلالي للوسائط.\nالتعقيد... O(n²)، وصيغة الماء هي H₂O.\nرسوم الورشة: 100$ (مشطوبة) مجانية بالكامل (مُدخلة)\n© 2026 أكاديمية سند — المحتوى مرخّص للاستخدام التعليمي. (صغير)",
      },
      {
        title: {
          ar: "العناصر الدلالية للتوثيق التقني والبيانات المقروءة آليًا",
          en: "Technical documentation and machine-readable inline elements",
        },
        body: {
          ar: "كيف تميّز الشيفرة واختصارات المفاتيح ومخرجات البرامج والتواريخ القياسية.",
          en: "Marking up code, keystrokes, program output, abbreviations, and ISO timestamps.",
        },
        paragraphs: {
          ar: [
            "في الكتب الجامعية ومستندات البرمجة، توفر HTML مجموعة متخصصة لتمييز أجزاء التوثيق بدقة: **`<code>`** لمقاطع الشيفرة السطرية، و**`<kbd>`** لمدخلات المستخدم من لوحة المفاتيح (`Ctrl + S`)، و**`<samp>`** لمخرجات البرنامج أو الطرفية، و**`<var>`** لأسماء المتغيرات الرياضية أو البرمجية.",
            'كما يوضّح **`<abbr title="...">`** الاختصارات التقنية مثل `HTTP` أو `HTML`، ويتيح **`<time datetime="...">`** كتابة تاريخ أو وقت مقروء للبشر مع قيمة قياسية بصيغة `ISO 8601` مقروءة لمحركات البحث والتقاويم.',
          ],
          en: [
            "For textbooks and technical manuals, HTML supplies dedicated inline semantics: **`<code>`** for code fragments, **`<kbd>`** for keyboard/user input (`Ctrl + S`), **`<samp>`** for sample program or terminal output, and **`<var>`** for mathematical or programmatic variables.",
            '**`<abbr title="...">`** defines acronyms and abbreviations such as `HTTP`, while **`<time datetime="...">`** pairs human-friendly dates with machine-readable `ISO 8601` timestamps for search engines and calendars.',
          ],
        },
        code: '<p>لحفظ الملف اضغط <kbd>Ctrl</kbd> + <kbd>S</kbd>، ثم نفّذ <code>pnpm build</code>.</p>\n<p>عند نجاح البناء ستظهر الرسالة <samp>Compiled successfully</samp>.</p>\n<p>يعمل الويب عبر بروتوكول <abbr title="HyperText Transfer Protocol">HTTP</abbr> منذ عام <time datetime="1991">1991</time>.</p>',
        expectedOutput: "لحفظ الملف اضغط Ctrl + S، ثم نفّذ pnpm build.\nعند نجاح البناء ستظهر الرسالة Compiled successfully\nيعمل الويب عبر بروتوكول HTTP منذ عام 1991.",
        table: {
          title: {
            ar: "مرجع سريع لأهم العناصر النصية السطرية في HTML5",
            en: "Quick reference of key HTML5 inline text elements",
          },
          headers: {
            ar: ["العنصر", "المعنى الدلالي", "مثال عملي"],
            en: ["Element", "Semantic role", "Practical example"],
          },
          rows: [
            {
              cellsAr: [
                "`<em>`",
                "توكيد نبرة يغيّر معنى الجملة",
                "`<em>الآن</em> وليس غدًا`",
              ],
              cellsEn: [
                "`<em>`",
                "Stress emphasis altering meaning",
                "`<em>now</em>, not tomorrow`",
              ],
            },
            {
              cellsAr: [
                "`<strong>`",
                "أهمية عالية أو تحذير عاجل",
                "`<strong>خطر:</strong> تيار عالٍ`",
              ],
              cellsEn: [
                "`<strong>`",
                "Strong importance or warning",
                "`<strong>Warning:</strong> High voltage`",
              ],
            },
            {
              cellsAr: [
                "`<mark>`",
                "إبراز مرتبط بسياق البحث أو المراجعة",
                "`نتيجة <mark>CSS</mark>`",
              ],
              cellsEn: [
                "`<mark>`",
                "Contextual highlight (search/quote)",
                "`Result: <mark>CSS</mark>`",
              ],
            },
            {
              cellsAr: [
                "`<code>` / `<kbd>` / `<samp>`",
                "شيفرة / إدخال مفاتيح / مخرج برنامج",
                "`<kbd>Enter</kbd>` و`<code>return</code>`",
              ],
              cellsEn: [
                "`<code>` / `<kbd>` / `<samp>`",
                "Code / keyboard input / program output",
                "`<kbd>Enter</kbd>`, `<code>return</code>`",
              ],
            },
            {
              cellsAr: [
                "`<time datetime>`",
                "تاريخ أو مدة مقروءة للبشر والآلة",
                '`<time datetime="2026-12-22">22 ديسمبر</time>`',
              ],
              cellsEn: [
                "`<time datetime>`",
                "Human & machine-readable date/duration",
                '`<time datetime="2026-12-22">Dec 22</time>`',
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
          ar: "الإفراط في استخدام <strong> و<em> يفقدها قيمتها",
          en: "Overusing <strong> and <em> strips away their meaning",
        },
        body: {
          ar: "تغليف فقرات كاملة داخل `<strong>` لمجرد جعل النص عريضًا يرهق قارئ الشاشة ويُلغي التمييز بين المعلومات العادية والتحذيرات الفعلية. استخدم CSS للوزن البصري.",
          en: "Wrapping entire paragraphs in `<strong>` just to make text bold fatigues screen-reader users and erases the distinction between normal prose and urgent warnings. Use CSS for visual font weight.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "تجنّب الاعتماد على title وحده في <abbr> للشاشات اللمسية",
          en: "Do not rely solely on <abbr title> for touch devices",
        },
        body: {
          ar: 'تلميح `title` يظهر عند تحويم الفأرة لكنه لا يظهر بسهولة على الهواتف أو لمستخدمي لوحة المفاتيح؛ لذلك اذكر الاسم الكامل للمصطلح عند أول ظهور له في المقال مثل: «بروتوكول نقل النص التشعبي (`<abbr title="HyperText Transfer Protocol">HTTP</abbr>`)».',
          en: "The `title` tooltip works on mouse hover but is inaccessible on touchscreens and keyboards. Spell out the full term on first mention alongside `<abbr>`.",
        },
      },
    ],
    exercise: {
      ar: "وثّق تعليمات سطر أوامر قصيرة باستخدام `<strong>` و`<em>` و`<code>` و`<kbd>` و`<samp>` و`<time>` بدقة دلالية.",
      en: "Document a short CLI instruction block using `<strong>`, `<em>`, `<code>`, `<kbd>`, `<samp>`, and `<time>` accurately.",
    },
    exercises: [
      {
        title: {
          ar: "توثيق دليل تشغيل تقني بعناصر نصية دلالية دقيقة",
          en: "Write a semantically rich technical runbook note",
        },
        prompt: {
          ar: "اكتب فقرتين لدليل مطورين تشرحان خطوة تشغيل الاختبارات مع تحذير أمني، ومفتاح اختصار، ومخرج متوقع، وتاريخ آخر تحديث بصيغة `ISO 8601`.",
          en: "Write two developer-guide paragraphs explaining how to run tests, including a security warning, keyboard shortcut, expected terminal output, and an `ISO 8601` last-updated timestamp.",
        },
        requirements: {
          ar: [
            "استخدام `<strong>` للتحذير الأمني و`<em>` لتشديد نبرة كلمة واحدة.",
            "استخدام `<code>` للأمر البرمجي و`<kbd>` لاختصار المفاتيح و`<samp>` لمخرج الطرفية.",
            'استخدام `<time datetime="...">` لتاريخ التحديث و`<small>` لملاحظة الترخيص.',
          ],
          en: [
            "Use `<strong>` for the security warning and `<em>` for a single stressed word.",
            "Use `<code>` for the CLI command, `<kbd>` for the keyboard shortcut, and `<samp>` for terminal output.",
            'Use `<time datetime="...">` for the update date and `<small>` for a license note.',
          ],
        },
        hint: {
          ar: "اكتب التاريخ داخل `datetime` بصيغة `YYYY-MM-DD` حتى يقرأه المتصفح ومحرك البحث بدقة.",
          en: "Format the `datetime` attribute as `YYYY-MM-DD` for unambiguous machine parsing.",
        },
        solution: {
          language: "HTML",
          code: '<article>\n  <p>\n    <strong>تنبيه أمني:</strong> شغّل الاختبارات على قاعدة بيانات تجريبية\n    <em>فقط</em>، ولا تربطها ببيانات الإنتاج.\n  </p>\n  <p>\n    افتح الطرفية بالضغط على <kbd>Ctrl</kbd> + <kbd>`</kbd> ثم نفّذ الأمر\n    <code>pnpm test</code>. عند النجاح ستطبع الطرفية\n    <samp>All 24 tests passed</samp>.\n  </p>\n  <p>\n    <small>\n      آخر مراجعة: <time datetime="2026-12-22">22 ديسمبر 2026</time>.\n    </small>\n  </p>\n</article>',
          explanation: {
            ar: "كل عنصر يؤدي دورًا دلاليًا مميزًا: التحذير بـ`strong`، والتوكيد بـ`em`، والمدخلات والأوامر والمخرجات بـ`kbd`/`code`/`samp`، والتاريخ بـ`time`.",
            en: "Each tag maps cleanly to its semantic role: warning (`strong`), stress (`em`), keystrokes/command/output (`kbd`/`code`/`samp`), and machine-readable date (`time`).",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "`<em>` يغيّر نبرة المعنى، و`<strong>` يعبّر عن أهمية أو خطورة حقيقية؛ ولا يُستخدمان لمجرد التنسيق البصري.",
        "`<mark>` لإبراز الصلة السياقية، و`<del>`/`<ins>` لتتبع التعديلات، و`<small>` للحواشي القانونية.",
        "عناصر `<code>` و`<kbd>` و`<samp>` و`<var>` و`<time>` تمنح التوثيق التقني دقة أكاديمية عالية.",
      ],
      en: [
        "`<em>` conveys stress emphasis and `<strong>` conveys true importance or urgency—never pure styling.",
        "`<mark>` highlights contextual relevance, `<del>`/`<ins>` track edits, and `<small>` marks fine print.",
        "`<code>`, `<kbd>`, `<samp>`, `<var>`, and `<time>` bring precision to technical documentation.",
      ],
    },
    glossary: [
      {
        term: "Semantic Markup",
        definition: {
          ar: "اختيار عناصر HTML وفق معناها ودورها البنيوي بدل مظهرها الافتراضي في المتصفح.",
          en: "Choosing HTML elements for their structural meaning rather than their default visual presentation.",
        },
      },
      {
        term: "ISO 8601",
        definition: {
          ar: "معيار دولي موحّد لكتابة التواريخ والأوقات مثل `2026-12-22` يُستخدم داخل سمة `datetime` في `<time>`.",
          en: "International standard date/time format (e.g., `2026-12-22`) used in the `<time>` element's `datetime` attribute.",
        },
      },
    ],
    quiz: [
      {
        questionAr: "ما الفرق الدلالي الأدق بين `<strong>` و`<b>` في HTML5؟",
        questionEn:
          "What is the most accurate semantic distinction between `<strong>` and `<b>` in HTML5?",
        optionsAr: [
          "لا يوجد فرق؛ `<b>` محذوف تمامًا من HTML5",
          "`<strong>` يعبّر عن أهمية عالية أو تحذير، بينما `<b>` يجذب الانتباه البصري دون أهمية إضافية",
          "`<b>` يعمل في العناوين فقط بينما `<strong>` في الفقرات فقط",
          "`<strong>` يغيّر حجم الخط بينما `<b>` يغيّر اللون",
        ],
        optionsEn: [
          "No difference; `<b>` was removed from HTML5",
          "`<strong>` denotes strong importance or urgency, whereas `<b>` draws attention without added importance",
          "`<b>` is only valid in headings while `<strong>` is only for paragraphs",
          "`<strong>` changes font size while `<b>` changes text color",
        ],
        answer: 1,
        explanationAr:
          "كلا الوسمين موجود وصالح في HTML5، لكن `<strong>` يحمل دلالة أهمية أو خطورة، في حين يقتصر `<b>` على إبراز كلمات مفتاحية دون إضافة أهمية دلالية.",
        explanationEn:
          "Both remain valid in HTML5: `<strong>` communicates strong importance or urgency, while `<b>` highlights keywords without conferring extra importance.",
      },
      {
        questionAr:
          "أي وسم هو الأنسب لتمثيل اختصار لوحة المفاتيح `Ctrl + C` داخل شرح تقني؟",
        questionEn:
          "Which element best represents the keyboard shortcut `Ctrl + C` in technical documentation?",
        optionsAr: ["`<samp>`", "`<var>`", "`<kbd>`", "`<mark>`"],
        optionsEn: ["`<samp>`", "`<var>`", "`<kbd>`", "`<mark>`"],
        answer: 2,
        explanationAr:
          "عنصر `<kbd>` مخصص لمدخلات المستخدم (مفاتيح لوحة المفاتيح أو الأوامر الصوتية)، بينما `<samp>` لمخرجات البرنامج.",
        explanationEn:
          "`<kbd>` represents user input such as keystrokes, while `<samp>` represents sample program output.",
      },
      {
        questionAr: "متى يكون `<mark>` الخيار الأدق من `<strong>`؟",
        questionEn:
          "When is `<mark>` a better semantic choice than `<strong>`?",
        optionsAr: [
          "عند كتابة تحذير أمني خطير",
          "عند تظليل الكلمات المطابقة لاستعلام بحث المستخدم داخل صفحة النتائج",
          "عند كتابة عنوان المقال الرئيسي",
          "عند كتابة معادلة رياضية بأُس علوي",
        ],
        optionsEn: [
          "When writing a critical security warning",
          "When highlighting words matching a user's search query in search results",
          "When authoring the main article heading",
          "When writing a mathematical exponent",
        ],
        answer: 1,
        explanationAr:
          "`<mark>` يدل على صلة سياقية مؤقتة للقارئ (مثل نتائج البحث)، أما التحذيرات الجوهرية فتناسبها `<strong>`.",
        explanationEn:
          "`<mark>` indicates contextual relevance for the reader (such as search hits), whereas inherent urgency calls for `<strong>`.",
      },
      {
        questionAr:
          'لماذا نضيف السمة `datetime="2026-12-22"` إلى عنصر `<time>`؟',
        questionEn: 'Why add `datetime="2026-12-22"` to a `<time>` element?',
        optionsAr: [
          "لتغيير تقويم نظام التشغيل لدى المستخدم",
          "لتوفير صيغة قياسية مقروءة آليًا لمحركات البحث والتقاويم إلى جانب النص البشري",
          "لإخفاء التاريخ عن قارئات الشاشة",
          "لأن `<time>` لا يظهر بصريًا بدونها",
        ],
        optionsEn: [
          "To alter the user's operating system clock",
          "To expose an unambiguous machine-readable ISO 8601 timestamp alongside human-readable text",
          "To hide the date from screen readers",
          "Because `<time>` renders nothing without it",
        ],
        answer: 1,
        explanationAr:
          "تسمح السمة `datetime` للمتصفحات ومحركات البحث وأدوات التقاويم بفهم التاريخ بدقة مهما اختلفت لغة العرض البشري.",
        explanationEn:
          "`datetime` provides an unambiguous machine-readable value regardless of how the human-facing date is localized.",
      },
    ],
  },
  {
    slug: "lists",
    title: {
      ar: "القوائم: غير المرتبة والمرتبة والوصفية وقواعد التعشيش",
      en: "Lists: unordered, ordered, description lists, and nesting rules",
    },
    description: {
      ar: "إتقان الأنواع الثلاثة للقوائم في HTML (`ul`، `ol`، `dl`)، وسمات الترقيم (`start`، `reversed`، `type`)، وقواعد التعشيش الصالحة، وتأثيرها في القوائم الملاحية وإتاحة الوصول.",
      en: "Master HTML's three list structures (`ul`, `ol`, `dl`), numbering attributes (`start`, `reversed`, `type`), valid nesting rules, navigation patterns, and accessibility nuances.",
    },
    duration: "70 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Lists",
    prerequisites: {
      ar: ["معرفة قواعد التعشيش (`LIFO`) والعناصر الدلالية الأساسية."],
      en: ["Understanding of `LIFO` nesting rules and core semantic elements."],
    },
    objectives: {
      ar: [
        "اختيار نوع القائمة الصحيح (`<ul>` أو `<ol>` أو `<dl>`) وفق طبيعة البيانات.",
        "التحكم الدلالي بترقيم القوائم المرتبة عبر `start` و`reversed` و`value`.",
        "تطبيق قاعدة التعشيش القياسية للقوائم الفرعية داخل `<li>` دون أخطاء في DOM.",
        "بناء قوائم وصفية (`<dl>`/`<dt>`/`<dd>`) وتجميع أزواجها بـ`<div>` عند الحاجة.",
      ],
      en: [
        "Select the right list element (`<ul>`, `<ol>`, or `<dl>`) based on content semantics.",
        "Control ordered list numbering semantically using `start`, `reversed`, and `value`.",
        "Nest sub-lists validly inside `<li>` elements without producing broken DOM trees.",
        "Author description lists (`<dl>`/`<dt>`/`<dd>`) including multi-definition groups and optional `<div>` wrappers.",
      ],
    },
    sections: [
      {
        title: {
          ar: "القوائم غير المرتبة (`<ul>`) والمرتبة (`<ol>`) وسمات الترقيم",
          en: "Unordered (`<ul>`) vs. ordered (`<ol>`) lists and numbering attributes",
        },
        body: {
          ar: "الفرق الدقيق بين القوائم التي يتغير معناها بتغيير الترتيب والتي لا يتأثر معناها.",
          en: "Choosing between sequence-independent and sequence-dependent lists.",
        },
        paragraphs: {
          ar: [
            "السؤال الحاسم عند الاختيار بين `<ul>` و`<ol>` بسيط: **هل يتغيّر معنى المحتوى إذا بدّلت ترتيب العناصر؟** إذا كانت الإجابة «لا» — مثل قائمة مهارات أو مكونات منتج أو روابط شريط تنقل — فاستخدم **`<ul>`** (`Unordered List`). أما إذا كان الترتيب جوهريًا — مثل خطوات خوارزمية أو ترتيب فائزين أو وصفة — فاستخدم **`<ol>`** (`Ordered List`).",
            'تدعم `<ol>` سمات دلالية قوية نادرًا ما يستفيد منها المبتدئون: `start="5"` لبدء الترقيم من 5، والسمة المنطقية `reversed` للعدّ التنازلي (مثل أفضل 3 لغات من الثالث إلى الأول)، و`type` (`1`، `a`، `A`، `i`، `I`) عندما يكون نوع الترقيم جزءًا من المعنى (مثل بنود قانونية)، وسمة `value` على `<li>` معين لتغيير رقمه.',
            "قارئات الشاشة تعلن تلقائيًا للمستخدم: «قائمة من 4 عناصر» عند دخول `<ul>` أو `<ol>`، مما يمنح المستخدم إدراكًا فوريًا لحجم القائمة وعدد خياراتها.",
          ],
          en: [
            "The litmus test between `<ul>` and `<ol>` is simple: **does reordering the items change the meaning?** If not—feature lists, ingredients, navigation menus—use **`<ul>`** (`Unordered List`). If sequence matters—algorithm steps, rankings, recipes—use **`<ol>`** (`Ordered List`).",
            '`<ol>` supports powerful semantic attributes: `start="5"` begins numbering at 5, the Boolean `reversed` counts down, `type` (`1`, `a`, `A`, `i`, `I`) sets marker style when it carries meaning (e.g., legal clauses), and `value` on an `<li>` overrides that item\'s counter.',
            "Screen readers announce 'list, 4 items' upon entering `<ul>` or `<ol>`, giving users immediate spatial awareness of how many options exist.",
          ],
        },
        code: '<h3>متطلبات تثبيت المشروع</h3>\n<ul>\n  <li>Node.js 20.9 أو أحدث</li>\n  <li>pnpm 12.26</li>\n  <li>Docker Compose</li>\n</ul>\n\n<h3>العد التنازلي لأكثر أسباب البطء شيوعًا</h3>\n<ol reversed start="3">\n  <li>صور ضخمة غير مضغوطة</li>\n  <li>سكربتات حاجبة للتصيير داخل head</li>\n  <li>استعلامات غير مفهرسة في قاعدة البيانات</li>\n</ol>',
        expectedOutput: "متطلبات تثبيت المشروع\n• Node.js 20.9 أو أحدث • pnpm 12.26 • Docker Compose\nالعد التنازلي...\n3. صور ضخمة غير مضغوطة\n2. سكربتات حاجبة للتصيير داخل head\n1. استعلامات غير مفهرسة في قاعدة البيانات",
      },
      {
        title: {
          ar: "قاعدة التعشيش القياسية للقوائم الفرعية",
          en: "The strict nesting rule for sub-lists",
        },
        body: {
          ar: "أين تُوضع القائمة المتداخلة بالضبط ولماذا يُعد وضعها كابن مباشر لـ<ul> خطأً شائعًا.",
          en: "Where nested lists belong and why placing a list directly inside <ul> is invalid.",
        },
        paragraphs: {
          ar: [
            "تنص مواصفة HTML على أن الأبناء المباشرين الوحيدين المسموح بهم داخل `<ul>` أو `<ol>` هم عناصر **`<li>`** (وعناصر دعم القوالب `<script>` و`<template>`). بالتالي، وضع `<ul>` فرعية **مباشرةً** بين عنصري `<li>` غير صالح نحويًا ويكسر التسلسل الهرمي في شجرة الإتاحة.",
            "الطريقة الصحيحة هي وضع القائمة الفرعية **داخل** عنصر `<li>` الأب قبل إغلاق `</li>`. بهذه الطريقة تفهم قارئات الشاشة أن القائمة الفرعية تابعة للبند الرئيسي وتعلن مستوى التداخل بدقة.",
          ],
          en: [
            "Per the HTML specification, the only direct content children allowed inside `<ul>` or `<ol>` are **`<li>`** elements (plus `<script>`/`<template>`). Placing a nested `<ul>` directly as a sibling of `<li>` is invalid HTML and breaks the accessibility hierarchy.",
            "Always nest a sub-list **inside** its parent `<li>`, before the closing `</li>`. Screen readers then announce nested levels accurately.",
          ],
        },
        code: "<ol>\n  <li>\n    إعداد البيئة المحلية\n    <ul>\n      <li>نسخ ملف <code>.env.example</code> إلى <code>.env</code></li>\n      <li>تشغيل <code>docker compose up -d</code></li>\n    </ul>\n  </li>\n  <li>تشغيل خادم التطوير عبر <code>pnpm dev</code></li>\n</ol>",
        expectedOutput: "1. إعداد البيئة المحلية\n   • نسخ ملف .env.example إلى .env\n   • تشغيل docker compose up -d\n2. تشغيل خادم التطوير عبر pnpm dev",
        callout: {
          kind: "tip",
          title: {
            ar: "ملاحظة إتاحة مهمة عند استخدام list-style: none مع Safari",
            en: "Accessibility note when setting list-style: none in Safari",
          },
          body: {
            ar: 'يزيل متصفح Safari/VoiceOver أحيانًا دلالة «القائمة» عند تطبيق `list-style: none` على `<ul>` في شريط التنقل. إذا أردت الحفاظ على إعلان عدد العناصر في VoiceOver مع إخفاء النقاط، أضف `role="list"` أو استخدم `list-style: url("data:image/svg+xml,...")` في CSS.',
            en: 'Safari/VoiceOver removes implicit list semantics from `<ul>` elements styled with `list-style: none`. When keeping list announcements matters, add `role="list"` explicitly in markup.',
          },
        },
      },
      {
        title: {
          ar: "القوائم الوصفية (`<dl>` و`<dt>` و`<dd>`) واستخدامها في المعاجم والبطاقات",
          en: "Description lists (`<dl>`, `<dt>`, `<dd>`) for glossaries and key-value data",
        },
        body: {
          ar: "تمثيل أزواج المفتاح والقيمة والمصطلح والتعريف بدلالة صافية.",
          en: "Representing key-value pairs and term-definition groups cleanly.",
        },
        paragraphs: {
          ar: [
            "تُمثّل **`<dl>`** (`Description List`) قائمة من المجموعات التي تربط مصطلحًا أو مفتاحًا **`<dt>`** (`Description Term`) بوصف أو قيمة **`<dd>`** (`Description Details`). وهي مثالية لقواميس المصطلحات، وبيانات المقرر (المستوى، المدة، المصدر)، والأسئلة الشائعة.",
            "المرونة العالية في `<dl>` تسمح بعلاقات متعددة: مصطلح واحد له عدة تعريفات (`<dt>` يتبعه أكثر من `<dd>`)، أو عدة مصطلحات تشترك في تعريف واحد (أكثر من `<dt>` يتبعها `<dd>`). كما تسمح مواصفة HTML5 بتغليف كل مجموعة (`<dt>` + `<dd>`) داخل **`<div>`** مباشر لتسهيل تنسيقها بـCSS Grid أو Flexbox دون الإضرار بدلالتها.",
          ],
          en: [
            "**`<dl>`** (`Description List`) pairs terms or keys (**`<dt>`**) with descriptions or values (**`<dd>`**). It is ideal for glossaries, course metadata (level, duration, source), and FAQs.",
            "`<dl>` supports one-to-many (one `<dt>` with multiple `<dd>` items) and many-to-one (multiple `<dt>` items sharing one `<dd>`) mappings. HTML5 also permits wrapping each `<dt>`+`<dd>` group inside a direct child **`<div>`** for CSS Grid/Flexbox styling without harming semantics.",
          ],
        },
        code: "<dl>\n  <div>\n    <dt>HTML</dt>\n    <dd>لغة توصيف لبناء هيكل صفحات الويب.</dd>\n  </div>\n  <div>\n    <dt>HTTP</dt>\n    <dt>HTTPS</dt>\n    <dd>بروتوكول نقل الوثائق عبر الويب (وإصداره المشفّر بـTLS).</dd>\n  </div>\n</dl>",
        expectedOutput: "HTML — لغة توصيف لبناء هيكل صفحات الويب.\nHTTP / HTTPS — بروتوكول نقل الوثائق عبر الويب (وإصداره المشفّر بـTLS).",
        table: {
          title: {
            ar: "متى تختار كل نوع من القوائم في HTML؟",
            en: "Choosing the right HTML list type",
          },
          headers: {
            ar: ["العنصر", "الأبناء المباشرون", "الاستخدام الأمثل"],
            en: ["Element", "Direct children", "Ideal use case"],
          },
          rows: [
            {
              cellsAr: [
                "`<ul>`",
                "`<li>` فقط",
                "عناصر بلا ترتيب إجباري، قوائم التنقل، الميزات.",
              ],
              cellsEn: [
                "`<ul>`",
                "`<li>` only",
                "Unordered items, navigation menus, feature lists.",
              ],
            },
            {
              cellsAr: [
                "`<ol>`",
                "`<li>` فقط",
                "خطوات متسلسلة، خوارزميات، ترتيب تنافسي.",
              ],
              cellsEn: [
                "`<ol>`",
                "`<li>` only",
                "Sequential steps, algorithms, rankings.",
              ],
            },
            {
              cellsAr: [
                "`<dl>`",
                "`<dt>` و`<dd>` (أو `<div>` يجمعهما)",
                "المعاجم، بيانات المفتاح والقيمة، الأسئلة الشائعة.",
              ],
              cellsEn: [
                "`<dl>`",
                "`<dt>` & `<dd>` (or grouping `<div>`)",
                "Glossaries, key-value metadata, FAQs.",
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
          ar: "وضع عناوين أو فقرات أو قوائم فرعية مباشرة داخل <ul> خارج <li>",
          en: "Placing headings, paragraphs, or sub-lists directly inside <ul> outside <li>",
        },
        body: {
          ar: "الكتابة الخاطئة `<ul><h3>العنوان</h3><li>بند</li></ul>` غير صالحة في HTML. ضع العنوان قبل `<ul>`، وضع القوائم الفرعية دائمًا داخل `<li>`.",
          en: "Writing `<ul><h3>Title</h3><li>Item</li></ul>` is invalid HTML. Place headings before `<ul>`, and nest sub-lists strictly inside `<li>`.",
        },
      },
    ],
    exercise: {
      ar: "صمّم فهرسًا لمقرر برمجي يجمع بين قائمة مرتبة متداخلة مع قوائم غير مرتبة وقائمة وصفية لبيانات المقرر.",
      en: "Build a course syllabus combining a nested ordered/unordered outline with a `<dl>` metadata block.",
    },
    exercises: [
      {
        title: {
          ar: "بناء خطة دراسية متداخلة مع بطاقة بيانات وصفية",
          en: "Build a nested syllabus outline and `<dl>` course metadata card",
        },
        prompt: {
          ar: "أنشئ بنية HTML صالحة تعرض خطة مقرر مكونة من وحدتين مرتبتين، وتحت كل وحدة قائمة غير مرتبة بالدروس، متبوعة بقائمة وصفية `<dl>` تعرض المستوى واللغة والمدة.",
          en: "Create valid HTML displaying a two-unit ordered syllabus where each unit nests an unordered list of lessons, followed by a `<dl>` listing level, language, and duration.",
        },
        requirements: {
          ar: [
            "قائمة `<ol>` رئيسية للوحدات، وداخل كل `<li>` قائمة `<ul>` فرعية بشكل صالح.",
            "قائمة `<dl>` تحتوي على 3 مجموعات `<div>` لكل منها `<dt>` و`<dd>`.",
          ],
          en: [
            "An outer `<ol>` for units with a validly nested `<ul>` inside each `<li>`.",
            "A `<dl>` containing 3 `<div>` groups, each pairing `<dt>` and `<dd>`.",
          ],
        },
        hint: {
          ar: "تأكد أن وسم الإغلاق `</li>` للوحدة يأتي **بعد** وسم الإغلاق `</ul>` الخاص بدروسها.",
          en: "Ensure each unit's closing `</li>` appears **after** its nested closing `</ul>`.",
        },
        solution: {
          language: "HTML",
          code: "<section>\n  <h2>خطة مقرر HTML</h2>\n  <ol>\n    <li>\n      الوحدة الأولى: الأساسيات والبنية\n      <ul>\n        <li>أساسيات صياغة HTML وبناء DOM</li>\n        <li>البيانات الوصفية وعناصر head</li>\n      </ul>\n    </li>\n    <li>\n      الوحدة الثانية: النصوص والروابط\n      <ul>\n        <li>العناوين والفقرات</li>\n        <li>القوائم والروابط التشعبية</li>\n      </ul>\n    </li>\n  </ol>\n\n  <h3>بيانات المقرر</h3>\n  <dl>\n    <div>\n      <dt>المستوى</dt>\n      <dd>مبتدئ إلى متوسط</dd>\n    </div>\n    <div>\n      <dt>اللغة</dt>\n      <dd>العربية مع المصطلحات الإنجليزية</dd>\n    </div>\n    <div>\n      <dt>المدة التقديرية</dt>\n      <dd>14 ساعة تعلم تطبيقي</dd>\n    </div>\n  </dl>\n</section>",
          explanation: {
            ar: "التعشيش سليم 100% وفق مواصفة WHATWG؛ كل قائمة فرعية تعيش داخل عنصر `<li>` الخاص بها، وتستخدم `<dl>` لتنظيم البيانات الوصفية كأزواج مفتاح وقيمة.",
            en: "The nesting strictly follows the WHATWG spec: each sub-list lives inside its parent `<li>`, and `<dl>` represents key-value course metadata cleanly.",
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم `<ol>` عندما يكون للترتيب معنى، و`<ul>` عندما لا يؤثر الترتيب على المعنى، و`<dl>` لأزواج المصطلح والوصف.",
        "القائمة المتداخلة يجب أن توضع دائمًا داخل `<li>` وليس كابن مباشر لـ`<ul>` أو `<ol>`.",
        "توفر `<ol>` سمات `start` و`reversed` و`type`، وتسمح `<dl>` بتجميع أزواج `<dt>`/`<dd>` داخل `<div>`.",
      ],
      en: [
        "Use `<ol>` when order matters, `<ul>` when order is incidental, and `<dl>` for term-description pairs.",
        "Always nest sub-lists inside `<li>`, never directly as siblings under `<ul>` or `<ol>`.",
        "`<ol>` supports `start`, `reversed`, and `type`; `<dl>` allows grouping `<dt>`/`<dd>` inside `<div>`.",
      ],
    },
    glossary: [
      {
        term: "Description List (`<dl>`)",
        definition: {
          ar: "قائمة دلالية تربط مصطلحات `<dt>` بأوصاف أو قيم `<dd>` مثل المعاجم وبيانات الخصائص.",
          en: "A semantic list associating `<dt>` terms with `<dd>` descriptions or values.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "أين يجب وضع القائمة الفرعية `<ul>` عند تعشيشها داخل قائمة رئيسية `<ol>`؟",
        questionEn:
          "Where must a nested `<ul>` be placed inside an outer `<ol>`?",
        optionsAr: [
          "مباشرة بين عنصري `<li>` في القائمة الرئيسية",
          "داخل عنصر `<li>` الأب قبل إغلاق `</li>`",
          "داخل عنصر `<head>` ثم ربطها بمعرف",
          "بعد إغلاق `</ol>` مباشرة",
        ],
        optionsEn: [
          "Directly between two `<li>` siblings inside `<ol>`",
          "Inside the parent `<li>` before its closing `</li>`",
          "Inside `<head>` linked by an id",
          "Immediately after the closing `</ol>`",
        ],
        answer: 1,
        explanationAr:
          "العنصر المسموح به كابن مباشر لـ`<ol>` أو `<ul>` هو `<li>` فقط؛ لذلك يجب أن تتداخل القائمة الفرعية داخل `<li>` الأب.",
        explanationEn:
          "Only `<li>` elements are valid direct content children of `<ol>`/`<ul>`, so sub-lists must live inside a parent `<li>`.",
      },
      {
        questionAr: "أيّ بنية هي الأنسب لعرض قاموس مصطلحات برمجية وتعريفاتها؟",
        questionEn:
          "Which HTML structure best represents a glossary of programming terms and definitions?",
        optionsAr: [
          "`<ul>` مع فقرات متكررة",
          "`<dl>` مع `<dt>` للمصطلح و`<dd>` للتعريف",
          "`<ol reversed>`",
          "`<pre>` بمسافات يدوية",
        ],
        optionsEn: [
          "`<ul>` with repeated paragraphs",
          "`<dl>` with `<dt>` for each term and `<dd>` for each definition",
          "`<ol reversed>`",
          "`<pre>` with manual indentation",
        ],
        answer: 1,
        explanationAr:
          "القائمة الوصفية `<dl>` صُممت خصيصًا لربط المصطلحات `<dt>` بتعريفاتها `<dd>`.",
        explanationEn:
          "`<dl>` is explicitly designed to pair `<dt>` terms with `<dd>` definitions.",
      },
      {
        questionAr:
          'ماذا تفعل السمة `reversed` عند إضافتها إلى `<ol start="5" reversed>`؟',
        questionEn: 'What does `reversed` do on `<ol start="5" reversed>`?',
        optionsAr: [
          "تعكس ترتيب العناصر نصيًا من الأسفل للأعلى",
          "تعدّ الأرقام تنازليًا بدءًا من 5 (5، 4، 3، ...)",
          "تُخفي الأرقام وتعرض نقاطًا دائرية",
          "تُرتب النص أبجديًا",
        ],
        optionsEn: [
          "Reverses the visual order of the text elements",
          "Counts numbering downward starting from 5 (5, 4, 3, ...)",
          "Hides numbers and displays bullet points",
          "Sorts the list alphabetically",
        ],
        answer: 1,
        explanationAr:
          "تعكس السمة المنطقية `reversed` اتجاه العدّ الرقمي ليصبح تنازليًا بدءًا من قيمة `start` (أو عدد العناصر افتراضيًا).",
        explanationEn:
          "The Boolean `reversed` attribute counts item numbers downward from `start` (or from the item count by default).",
      },
      {
        questionAr:
          "هل يجوز تغليف كل زوج `<dt>` و`<dd>` داخل `<div>` مباشر في `<dl>` وفق HTML5؟",
        questionEn:
          "Is wrapping each `<dt>` and `<dd>` pair in a direct child `<div>` inside `<dl>` valid in HTML5?",
        optionsAr: [
          "نعم، المواصفة تسمح بذلك لتسهيل التنسيق دون كسر الدلالة",
          "لا، يجب استخدام `<li>` داخل `<dl>`",
          "لا، `<div>` ممنوع داخل أي قائمة",
          'فقط عند استخدام `type="a"`',
        ],
        optionsEn: [
          "Yes—the HTML5 spec explicitly allows `<div>` grouping inside `<dl>` for styling without breaking semantics",
          "No, `<li>` must be used inside `<dl>`",
          "No, `<div>` is forbidden inside all list elements",
          'Only when `type="a"` is set',
        ],
        answer: 0,
        explanationAr:
          "تسمح مواصفة WHATWG HTML بتجميع `<dt>` و`<dd>` داخل `<div>` كابن مباشر لـ`<dl>`، مما يسهّل تخطيط البطاقات والشبكات.",
        explanationEn:
          "The WHATWG HTML spec allows direct `<div>` wrappers around `<dt>`/`<dd>` groups inside `<dl>` to aid styling.",
      },
    ],
  },
  {
    slug: "links",
    title: {
      ar: "الروابط التشعبية، بنية URL، التنقل، وأمن الروابط",
      en: "Hyperlinks, URL anatomy, navigation, and link security",
    },
    description: {
      ar: "العمود الفقري للويب: تشريح عناوين URL، المسارات المطلقة والنسبية، الروابط الداخلية وروابط تخطي التنقل، الفرق بين `<a>` و`<button>`، وحماية الروابط الخارجية من `Reverse Tabnabbing` وهجمات `javascript:`.",
      en: "The backbone of the web: URL anatomy, absolute vs. relative paths, document fragments and skip links, `<a>` vs. `<button>`, and securing external links against reverse tabnabbing and `javascript:` URI attacks.",
    },
    duration: "80 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Creating_links",
    prerequisites: {
      ar: ["معرفة السمات الفريدة `id` وبنية المجلدات في المشروع."],
      en: [
        "Understanding of unique `id` attributes and directory hierarchies.",
      ],
    },
    objectives: {
      ar: [
        "تفكيك أجزاء عنوان URL (`Scheme`, `Host`, `Path`, `Query`, `Fragment`) والتمييز بين المسار المطلق والنسبي.",
        "إنشاء روابط داخلية (`#id`)، وروابط تخطي التنقل (`Skip Links`)، وروابط `mailto:` و`tel:` و`download`.",
        "صياغة نصوص روابط وصفية متاحة والتمييز الهندسي الصارم بين `<a>` للتنقل و`<button>` للإجراءات.",
        'تأمين الروابط الخارجية (`target="_blank"` + `rel="noopener noreferrer"`) وتجنب ثغرات حقن الروابط.',
      ],
      en: [
        "Deconstruct URL anatomy (`Scheme`, `Host`, `Path`, `Query`, `Fragment`) and distinguish absolute, root-relative, and relative paths.",
        "Build fragment links (`#id`), accessibility skip links, `mailto:`/`tel:` links, and `download` links.",
        "Author descriptive, accessible link text and apply the strict `<a>` (navigation) vs. `<button>` (action) boundary.",
        'Harden external links (`target="_blank"` + `rel="noopener noreferrer"`) and prevent dangerous URI injection.',
      ],
    },
    sections: [
      {
        title: {
          ar: "تشريح عنصر `<a>` وبنية عناوين URL والمسارات",
          en: "Anatomy of `<a>`, URL structure, and path resolution",
        },
        body: {
          ar: "كيف يحلّل المتصفح عنوان الرابط المطلق والنسبي والجذري.",
          en: "How browsers resolve absolute, root-relative, and document-relative URLs.",
        },
        paragraphs: {
          ar: [
            "عنصر الرابط **`<a>`** (`Anchor`) هو السبب في تسمية الويب «شبكة» (`Web`). تتحكم سمة **`href`** (`Hypertext Reference`) في وجهة الرابط. بدون `href` لا يُعد عنصر `<a>` رابطًا تفاعليًا ولا يمكن التركيز عليه بلوحة المفاتيح (`Tab`).",
            "يتكوّن عنوان URL الكامل من أجزاء قياسية مثل: `https://sanad.academy/ar/courses/html?level=1#links` حيث `https` هو البروتوكول (`Scheme`)، و`sanad.academy` هو المضيف (`Host`)، و`/ar/courses/html` هو المسار (`Path`)، و`?level=1` معاملات الاستعلام (`Query`)، و`#links` المرساة الداخلية (`Fragment`).",
            "تتعدد طرق كتابة المسار حسب السياق: **المسار المطلق** (`https://...`) للروابط الخارجية، و**المسار النسبي للجذر** (`/courses/html` يبدأ بـ`/`) وهو المفضّل للتنقل الداخلي داخل الموقع لأنه لا يتأثر بعمق الصفحة الحالية، و**المسار النسبي للمستند** (`./lesson-2.html` أو `../index.html`) للانتقال النسبي بين الملفات.",
          ],
          en: [
            "The **`<a>`** (`Anchor`) element makes the web a web. Its **`href`** (`Hypertext Reference`) defines the target destination; without `href`, an `<a>` is not interactive and cannot receive keyboard focus via `Tab`.",
            "A full URL breaks into standard components—for instance `https://sanad.academy/ar/courses/html?level=1#links`: `https` (`Scheme`), `sanad.academy` (`Host`), `/ar/courses/html` (`Path`), `?level=1` (`Query`), and `#links` (`Fragment`).",
            "Choose path forms intentionally: **absolute URLs** (`https://...`) for external origins, **root-relative paths** (`/courses/html`, starting with `/`) as the reliable default for internal site navigation regardless of nesting depth, and **relative paths** (`./next.html`, `../index.html`) for sibling/parent files.",
          ],
        },
        code: '<!-- رابط خارجي مطلق -->\n<a href="https://developer.mozilla.org/">توثيق MDN الرسمي</a>\n\n<!-- رابط داخلي نسبي للجذر -->\n<a href="/ar/courses/css">الانتقال إلى مقرر CSS</a>\n\n<!-- رابط نسبي لمجلد أعلى -->\n<a href="../index.html">العودة إلى الدليل الأب</a>',
        expectedOutput: "[رابط] توثيق MDN الرسمي ← https://developer.mozilla.org/\n[رابط] الانتقال إلى مقرر CSS ← /ar/courses/css\n[رابط] العودة إلى الدليل الأب ← ../index.html",
        table: {
          title: {
            ar: "مقارنة صيغ الروابط والبروتوكولات الشائعة في `href`",
            en: "Comparison of common `href` path forms and URI schemes",
          },
          headers: {
            ar: ["الصيغة", "مثال", "متى تُستخدم؟"],
            en: ["Form", "Example", "When to use"],
          },
          rows: [
            {
              cellsAr: [
                "رابط مطلق (`Absolute URL`)",
                "`https://developer.mozilla.org/`",
                "الانتقال إلى موقع أو نطاق خارجي.",
              ],
              cellsEn: [
                "Absolute URL",
                "`https://developer.mozilla.org/`",
                "Navigating to an external origin.",
              ],
            },
            {
              cellsAr: [
                "نسبي للجذر (`Root-relative`)",
                "`/ar/courses/html`",
                "التنقل الداخلي الثابت داخل نفس الموقع.",
              ],
              cellsEn: [
                "Root-relative path",
                "`/ar/courses/html`",
                "Stable internal navigation across the same site.",
              ],
            },
            {
              cellsAr: [
                "نسبي (`Relative`)",
                "`../images/diagram.svg`",
                "الانتقال نسبةً لموقع الملف الحالي.",
              ],
              cellsEn: [
                "Relative path",
                "`../images/diagram.svg`",
                "Referencing files relative to the current directory.",
              ],
            },
            {
              cellsAr: [
                "مرساة داخلية (`Fragment`)",
                "`#main-content`",
                "القفز إلى عنصر له `id` مطابق في الصفحة.",
              ],
              cellsEn: [
                "Fragment identifier",
                "`#main-content`",
                "Jumping to an element with a matching `id`.",
              ],
            },
            {
              cellsAr: [
                "بريد وهاتف (`mailto:` / `tel:`)",
                "`mailto:support@example.com`",
                "فتح تطبيق البريد أو الاتصال مباشرة.",
              ],
              cellsEn: [
                "Email & phone (`mailto:` / `tel:`)",
                "`mailto:support@example.com`",
                "Launching the user's mail client or dialer.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الروابط الداخلية (`Fragments`) وروابط تخطي التنقل و`download`",
          en: "Document fragments, accessibility skip links, and `download`",
        },
        body: {
          ar: "تحسين التنقل داخل الصفحات الطويلة وتسهيل الوصول لمستخدمي لوحة المفاتيح.",
          en: "Improving long-page navigation and keyboard ergonomics.",
        },
        paragraphs: {
          ar: [
            "يمكن للرابط أن يقفز مباشرة إلى أي قسم يملك سمة `id` فريدة عبر `#section-id`، سواء داخل الصفحة نفسها أو في صفحة أخرى (`/ar/courses/html#exercises`).",
            'من أفضل ممارسات الإتاحة (`WCAG 2.4.1 Bypass Blocks`) وضع **رابط تخطّي إلى المحتوى الرئيسي (`Skip Link`)** كأول رابط قابل للتركيز في الصفحة (`<a href="#main-content">تخطّي إلى المحتوى</a>`)، حتى لا يضطر مستخدم لوحة المفاتيح للضغط على `Tab` عشرات المرات لتجاوز القائمة العلوية في كل صفحة.',
            "وعند الإشارة إلى ملف PDF أو مرفق للتحميل من نفس النطاق (`Same-Origin`)، تُخبر السمة `download` المتصفح بتنزيل الملف بدل فتحه داخل التبويب مع إمكانية اقتراح اسم ملف مناسب.",
          ],
          en: [
            "Links can jump directly to any element with a unique `id` via `#section-id`, either within the same page or on another route (`/en/courses/html#exercises`).",
            'A foundational accessibility pattern (`WCAG 2.4.1 Bypass Blocks`) is placing a **Skip Link** (`<a href="#main-content">Skip to main content</a>`) as the first focusable element so keyboard users do not have to press `Tab` through the entire header on every page.',
            "For same-origin downloadable assets, the `download` attribute prompts the browser to save the resource rather than navigate to it, optionally suggesting a filename.",
          ],
        },
        code: '<!-- رابط تخطي التنقل لمستخدمي لوحة المفاتيح -->\n<a href="#main-content">تخطّي إلى المحتوى الرئيسي</a>\n\n<main id="main-content">\n  <h1 id="syllabus">منهج الدورة</h1>\n  <a href="/files/html-cheatsheet.pdf" download="sanad-html-guide.pdf">\n    تحميل ملخص HTML (ملف PDF، 420 كيلوبايت)\n  </a>\n</main>',
        expectedOutput: "[رابط] تخطّي إلى المحتوى الرئيسي ← يقفز إلى #main-content\nمنهج الدورة\n[رابط] تحميل ملخص HTML (ملف PDF، 420 كيلوبايت) ← يُنزَّل باسم sanad-html-guide.pdf",
      },
      {
        title: {
          ar: "أمن الروابط الخارجية (`noopener noreferrer`) وحقن الروابط",
          en: "External link security (`noopener noreferrer`) and URI injection",
        },
        body: {
          ar: "حماية المستخدمين من استغلال `window.opener` وتسريب `Referer` وروابط `javascript:`.",
          en: "Defending users against `window.opener` abuse, `Referer` leakage, and `javascript:` URIs.",
        },
        paragraphs: {
          ar: [
            'عندما تفتح رابطًا خارجيًا في تبويب جديد عبر `target="_blank"`، كانت المتصفحات الأقدم تمنح الصفحة الجديدة مرجعًا إلى الصفحة الأصلية عبر `window.opener`، ما يسمح لموقع خبيث بتوجيه تبويبك الأصلي سرًا إلى صفحة تصيّد مزيفة (**Reverse Tabnabbing**). ورغم أن المتصفحات الحديثة تطبق `noopener` ضمنيًا مع `target="_blank"`، تبقى كتابة `rel="noopener noreferrer"` صراحةً ممارسة أمنية دفاعية ممتازة تضمن التوافق وتمنع إرسال ترويسة `Referer` للخادم الخارجي عند الحاجة.',
            'أما عند عرض روابط أدخلها مستخدمون (مثل رابط موقع شخصي في ملف متعلم)، فلا تقبل أي قيمة `href` دون تحقق صارم على الخادم: اسمح فقط بالبروتوكولات الآمنة (`https:` و`http:` و`mailto:`) وارفض `javascript:` و`data:` لأن رابطًا مثل `<a href="javascript:...">` ينفّذ شيفرة ضارة (`XSS`) فور نقر الضحية عليه!',
          ],
          en: [
            'Opening an external link with `target="_blank"` historically exposed `window.opener` to the new tab, allowing a malicious destination to silently redirect your original tab to a phishing page (**Reverse Tabnabbing**). While modern browsers imply `noopener` for `_blank`, explicitly declaring `rel="noopener noreferrer"` remains defense-in-depth and prevents leaking sensitive `Referer` URLs.',
            "Whenever rendering user-supplied URLs in `href`, strictly validate the URL scheme on the server: allowlist safe schemes (`https:`, `http:`, `mailto:`) and reject `javascript:` or `data:` URIs, which execute `XSS` payloads when clicked.",
          ],
        },
        code: '<a\n  href="https://html.spec.whatwg.org/"\n  target="_blank"\n  rel="noopener noreferrer"\n>\n  مواصفة HTML القياسية (يُفتح في نافذة جديدة)\n</a>',
        expectedOutput: "[رابط] مواصفة HTML القياسية (يُفتح في نافذة جديدة)\n← https://html.spec.whatwg.org/ في تبويب جديد آمن",
        callout: {
          kind: "security",
          title: {
            ar: "تحقق دائمًا من البروتوكول قبل وضع رابط من مدخلات المستخدم",
            en: "Always allowlist URL protocols for user-supplied links",
          },
          body: {
            ar: "لا يكفي ترميز HTML لحماية سمة `href`؛ لأن `javascript:alert(1)` لا يحتوي على `<` أو `>`. الحل الأمني الصحيح هو تحليل الرابط عبر `URL` parser والتحقق أن `protocol` هو `https:` أو `http:` قبل عرضه.",
            en: 'HTML escaping alone does not neutralize `href="javascript:..."` because it contains no `<` or `>`. Always parse user URLs and enforce an explicit protocol allowlist (`https:` / `http:`).',
          },
        },
      },
      {
        title: {
          ar: "الفرق الهندسي بين `<a>` و`<button>` وصياغة نص رابط متاح",
          en: "Engineering boundary: `<a>` vs. `<button>` and accessible link text",
        },
        body: {
          ar: "متى تستخدم رابطًا ومتى تستخدم زرًا، ولماذا تفشل عبارة «اضغط هنا».",
          en: "Choosing links vs. buttons cleanly and avoiding generic link labels.",
        },
        paragraphs: {
          ar: [
            "قاعدة معمارية حاسمة في واجهات الويب: **الرابط `<a>` للتنقل إلى عنوان URL أو قسم في الصفحة** (يمكن فتحه في تبويب جديد ونسخ رابطه وحفظه بالمفضلة)، بينما **الزر `<button>` لتنفيذ إجراء داخل الصفحة** (إرسال نموذج، فتح قائمة، حفظ إعدادات، تشغيل الكود). ولا يجوز أبدًا تداخل `<button>` داخل `<a>` أو العكس لأن ذلك يخلق عنصرين تفاعليين متضاربين.",
            "يستعرض مستخدمو قارئات الشاشة أحيانًا «قائمة الروابط» بمعزل عن النص المحيط؛ فإذا كانت الصفحة مليئة بروابط باسم «اضغط هنا» أو «اقرأ المزيد»، فلن يفهم المستخدم إلى أين يؤدي كل رابط! اجعل نص الرابط وصفيًا بذاته مثل: «تصفّح دروس مقرر CSS».",
          ],
          en: [
            "A critical UI architecture rule: **links (`<a>`) navigate to a URL or document fragment** (openable in a new tab, bookmarkable, shareable), while **buttons (`<button>`) trigger an in-page action** (submit a form, toggle a menu, run code). Never nest `<button>` inside `<a>` or vice versa—nested interactive elements are invalid HTML.",
            "Screen-reader users often pull up a list of all links out of context. Generic labels like 'Click here' or 'Read more' become meaningless. Write self-describing link text such as 'Browse CSS course lessons'.",
          ],
        },
        code: '<!-- صحيح: رابط للتنقل بنص وصفي -->\n<a href="/ar/courses/css">تصفّح مقرر CSS</a>\n\n<!-- صحيح: زر لتنفيذ إجراء -->\n<button type="button">حفظ التقدم الحالي</button>',
        expectedOutput: "[رابط] تصفّح مقرر CSS ← /ar/courses/css\n[زر] حفظ التقدم الحالي (إجراء لا تنقّل)",
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: 'استخدام <a href="#"> كبديل عن <button>',
          en: 'Using <a href="#"> as a fake <button>',
        },
        body: {
          ar: 'الرابط `#` يقفز بالصفحة إلى الأعلى، ولا يستجيب لمفتاح المسافة `Space` كما يتوقع مستخدمو الأزرار، ويُعلن لقارئ الشاشة خطأً كرابط. استخدم `<button type="button">` للإجراءات.',
          en: 'An `<a href="#">` jumps to the top of the page, does not activate on `Space` like a real button, and misinforms assistive tech. Always use `<button type="button">` for actions.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: 'فتح كل الروابط الداخلية بـtarget="_blank"',
          en: 'Opening every internal link with target="_blank"',
        },
        body: {
          ar: 'إجبار الروابط الداخلية على الفتح في تبويبات جديدة يكسر زر الرجوع (`Back`) ويزدحم المتصفح ويفاجئ مستخدمي قارئات الشاشة. احتفظ بـ`target="_blank"` للحالات الضرورية فقط وأعلم المستخدم بذلك.',
          en: 'Forcing internal links into new tabs breaks the browser Back button and disorients screen-reader users. Reserve `target="_blank"` for cases where leaving the page would lose user work, and announce it.',
        },
      },
    ],
    exercise: {
      ar: 'ابنِ شريط تنقل متاحًا يحتوي على رابط تخطي، وروابط داخلية نسبية للجذر، ومرساة لقسم في الصفحة، ورابط خارجي مؤمّن بـ`rel="noopener noreferrer"`.',
      en: "Build an accessible header with a skip link, root-relative internal navigation, an in-page fragment anchor, and a secured external link.",
    },
    exercises: [
      {
        title: {
          ar: "بناء شريط تنقل وقسم مراجع آمن ومتاح بالكامل",
          en: "Build a fully accessible navigation bar and secure external references section",
        },
        prompt: {
          ar: "أنشئ هيكل صفحة يحتوي على رابط تخطّي، وقائمة تنقل بمسارات نسبية للجذر، وقسم مراجع يفتح توثيق MDN في نافذة جديدة بأمان، وزر إجراء منفصل غير متداخل مع أي رابط.",
          en: "Author a page structure featuring a skip link, root-relative navigation inside a list, a references section opening MDN securely in a new tab, and a standalone action button.",
        },
        requirements: {
          ar: [
            "رابط تخطّي يشير إلى `#main-content`.",
            "روابط تنقل داخل `<nav>` و`<ul>` بمسارات تبدأ بـ`/` ونصوص وصفية.",
            'رابط خارجي يحمل `target="_blank"` و`rel="noopener noreferrer"` وإشارة واضحة لفتحه في نافذة جديدة.',
            'زر `<button type="button">` لإجراء «نسخ رابط الدرس» دون تغليفه داخل `<a>`.',
          ],
          en: [
            "A skip link targeting `#main-content`.",
            "Navigation links inside `<nav>` + `<ul>` using root-relative `/` paths and descriptive text.",
            'An external link with `target="_blank"` and `rel="noopener noreferrer"` informing users it opens in a new tab.',
            "A `<button type=\"button\">` for 'Copy lesson link' without nesting inside `<a>`.",
          ],
        },
        hint: {
          ar: 'تأكد أن العنصر `<main>` يحمل `id="main-content"` المطابق لـ`href="#main-content"` في رابط التخطي.',
          en: 'Make sure `<main>` carries `id="main-content"` matching the skip link\'s `href="#main-content"`.',
        },
        solution: {
          language: "HTML",
          code: '<header>\n  <a href="#main-content">تخطّي إلى المحتوى الرئيسي</a>\n  <nav aria-label="التنقل الرئيسي">\n    <ul>\n      <li><a href="/ar">الرئيسية</a></li>\n      <li><a href="/ar/courses">جميع الكورسات</a></li>\n      <li><a href="#references">المراجع الرسمية</a></li>\n    </ul>\n  </nav>\n</header>\n\n<main id="main-content">\n  <h1>الروابط والتنقل في HTML</h1>\n  <button type="button">نسخ رابط الدرس</button>\n\n  <section id="references">\n    <h2>المراجع الرسمية</h2>\n    <a\n      href="https://developer.mozilla.org/en-US/docs/Web/HTML/Element/a"\n      target="_blank"\n      rel="noopener noreferrer"\n    >\n      مرجع عنصر الرابط في MDN (يُفتح في نافذة جديدة)\n    </a>\n  </section>\n</main>',
          explanation: {
            ar: 'يجمع الحل بين الإتاحة (Skip Link + نصوص وصفية + `<nav>` + فصل الزر عن الرابط) والأمان (`rel="noopener noreferrer"` للرابط الخارجي).',
            en: 'This solution combines accessibility (skip link, descriptive text, semantic `<nav>`, proper button/link separation) with external link hardening (`rel="noopener noreferrer"`).',
          },
        },
      },
    ],
    takeaways: {
      ar: [
        "استخدم المسارات النسبية للجذر (`/courses/...`) للتنقل الداخلي الثابت، والمطلقة (`https://...`) للمواقع الخارجية.",
        "الرابط `<a>` للتنقل فقط، والزر `<button>` للإجراءات فقط — ولا تتداخل بينهما أبدًا.",
        'أضف `rel="noopener noreferrer"` مع `target="_blank"` وتحقق دائمًا من بروتوكول الروابط القادمة من المستخدمين لمنع `javascript:` XSS.',
        "اجعل نص كل رابط وصفيًا بذاته، وقدّم رابط تخطّي (`Skip Link`) في أعلى الصفحات الطويلة.",
      ],
      en: [
        "Use root-relative paths (`/courses/...`) for reliable internal links and absolute URLs for external sites.",
        "Use `<a>` strictly for navigation and `<button>` strictly for actions—never nest one inside the other.",
        'Pair `target="_blank"` with `rel="noopener noreferrer"` and allowlist URL schemes for user-supplied links to prevent `javascript:` XSS.',
        "Write self-describing link text and provide a skip link at the top of navigation-heavy pages.",
      ],
    },
    glossary: [
      {
        term: "Fragment Identifier",
        definition: {
          ar: "الجزء الذي يبدأ بـ`#` في نهاية الرابط للانتقال مباشرةً إلى عنصر يحمل `id` مطابقًا داخل الصفحة.",
          en: "The `#`-prefixed portion of a URL that scrolls/focuses an element with a matching `id`.",
        },
      },
      {
        term: "Reverse Tabnabbing",
        definition: {
          ar: 'هجوم تستغل فيه صفحة مفتوحة بـ`target="_blank"` المرجع `window.opener` لتغيير عنوان الصفحة الأصلية إلى موقع تصيّد.',
          en: "An attack where a `_blank` page abuses `window.opener` to redirect the originating tab to a phishing page.",
        },
      },
      {
        term: "Skip Link",
        definition: {
          ar: "رابط إتاحة يوضع في بداية المستند ليمكّن مستخدمي لوحة المفاتيح من القفز مباشرة إلى المحتوى الرئيسي.",
          en: "An accessibility link placed first in the document allowing keyboard users to bypass repetitive navigation.",
        },
      },
    ],
    quiz: [
      {
        questionAr:
          "ما الفرق الهندسي الصحيح بين استخدام `<a>` واستخدام `<button>`؟",
        questionEn:
          "What is the proper engineering distinction between `<a>` and `<button>`?",
        optionsAr: [
          "`<a>` للتنقل إلى عنوان URL أو قسم في الصفحة، و`<button>` لتنفيذ إجراء داخل الصفحة",
          "`<button>` للموبايل فقط و`<a>` للحاسوب فقط",
          "يمكن وضع `<button>` داخل `<a>` لتحسين إتاحة الوصول",
          "لا يوجد فرق؛ الاختيار حسب التصميم اللوني فقط",
        ],
        optionsEn: [
          "`<a>` navigates to a URL or page fragment, while `<button>` triggers an in-page action",
          "`<button>` is for mobile only and `<a>` is for desktop only",
          "Nesting `<button>` inside `<a>` improves accessibility",
          "There is no difference; pick whichever matches the color style",
        ],
        answer: 0,
        explanationAr:
          "الروابط مخصصة للتنقل (ولها سلوكيات المتصفح مثل الفتح بتبويب جديد)، بينما الأزرار لتنفيذ الإجراءات (وتستجيب لـ`Space` و`Enter`)، وتداخلهما غير صالح.",
        explanationEn:
          "Links navigate (supporting new-tab/bookmark behaviors) while buttons execute actions (activating on `Space`/`Enter`), and nesting them is invalid.",
      },
      {
        questionAr:
          'لماذا يُنصح بكتابة `rel="noopener noreferrer"` مع الروابط الخارجية التي تستخدم `target="_blank"`؟',
        questionEn:
          'Why pair `rel="noopener noreferrer"` with external links using `target="_blank"`?',
        optionsAr: [
          "لإجبار الموقع الخارجي على العمل بدون JavaScript",
          "لعزل `window.opener` ضد هجمات Reverse Tabnabbing ومنع تسريب ترويسة `Referer`",
          "لتسريع فك تشفير صور الموقع الخارجي",
          "لإخفاء الرابط عن محركات البحث",
        ],
        optionsEn: [
          "To force the external site to run without JavaScript",
          "To sever `window.opener` against reverse tabnabbing and prevent leaking the `Referer` header",
          "To speed up image decoding on the external page",
          "To hide the link from search engines",
        ],
        answer: 1,
        explanationAr:
          "`noopener` يمنع الصفحة الجديدة من الوصول إلى `window.opener`، و`noreferrer` يمنع إرسال عنوان صفحتك الحالية ضمن ترويسة `Referer`.",
        explanationEn:
          "`noopener` blocks access to `window.opener`, and `noreferrer` omits the `Referer` header when navigating away.",
      },
      {
        questionAr:
          "أيّ قيمة لسمة `href` تشكّل خطرًا أمنيًا مباشرًا (`XSS`) إذا سُمح بها من مدخلات المستخدم؟",
        questionEn:
          "Which `href` value poses a direct `XSS` security risk if accepted from untrusted user input?",
        optionsAr: [
          "`https://sanad.academy/ar`",
          "`/ar/courses/html`",
          "`javascript:alert(document.cookie)`",
          "`#section-2`",
        ],
        optionsEn: [
          "`https://sanad.academy/ar`",
          "`/ar/courses/html`",
          "`javascript:alert(document.cookie)`",
          "`#section-2`",
        ],
        answer: 2,
        explanationAr:
          "بروتوكول `javascript:` ينفّذ شيفرة برمجية في سياق صفحتك عند النقر؛ لذا يجب تقييد روابط المستخدمين ببروتوكولات آمنة مثل `https:` و`http:` و`mailto:`.",
        explanationEn:
          "A `javascript:` URI executes arbitrary JavaScript in your origin on click; always allowlist safe protocols like `https:`, `http:`, and `mailto:`.",
      },
      {
        questionAr:
          'ما الهدف من إضافة `<a href="#main-content">تخطّي إلى المحتوى</a>` في أعلى الصفحة؟',
        questionEn:
          'What is the purpose of `<a href="#main-content">Skip to content</a>` at the top of a page?',
        optionsAr: [
          "حذف الشريط العلوي من شجرة DOM",
          "تمكين مستخدمي لوحة المفاتيح وقارئات الشاشة من تجاوز الروابط المتكررة والوصول مباشرة للمحتوى",
          "إعادة تحميل الصفحة دون ذاكرة مؤقتة",
          "ترجمة الصفحة تلقائيًا",
        ],
        optionsEn: [
          "Remove the navbar from the DOM",
          "Allow keyboard and screen-reader users to bypass repetitive navigation and jump directly to main content",
          "Hard-reload the page without cache",
          "Translate the page automatically",
        ],
        answer: 1,
        explanationAr:
          "روابط التخطي (`Skip Links`) تطبق معيار الإتاحة `WCAG 2.4.1` وتوفّر على مستخدمي لوحة المفاتيح عشرات الضغطات المتكررة في كل صفحة.",
        explanationEn:
          "Skip links satisfy `WCAG 2.4.1 (Bypass Blocks)` by letting keyboard users jump past repeated header links.",
      },
    ],
  },
];
