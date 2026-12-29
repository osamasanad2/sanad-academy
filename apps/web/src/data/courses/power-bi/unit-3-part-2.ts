import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "report-formatting-themes-accessibility",
    titleAr:
      "تنسيق التقارير والسمات وإمكانية الوصول (Formatting, Themes, Accessibility): تقرير يقرأه الجميع",
    titleEn:
      "Report formatting, themes, and accessibility: a report everyone can read",
    summaryAr:
      "سمة (Theme) JSON بألوان وخطوط موحدة، وتباين وعمى ألوان، ونص بديل (Alt Text) وترتيب تنقل بلوحة مفاتيح، وعربي RTL وأرقام وتواريخ محلية، وصفحة بحجم وشبكة محاذاة لا فوضى بصرية.",
    summaryEn:
      "A JSON theme with unified colors and fonts, contrast and color blindness, alt text and keyboard navigation order, Arabic RTL with local numbers/dates, and page size with alignment grid instead of visual chaos.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-accessibility-creating-reports",
    objectivesAr: [
      "تطبيق سمة موحدة ألوانًا وخطوطًا على تقرير.",
      "فحص تباين وعدم اعتماد على لون وحده لمعنى.",
      "كتابة نص بديل وترتيب تنقل منطقي بلوحة مفاتيح.",
      "ضبط عربي RTL وأرقام وتواريخ وتنسيق عملة محلي.",
      "محاذاة رسوم بشبكة ومساحات بيضاء مقصودة.",
    ],
    objectivesEn: [
      "Apply a unified theme of colors and fonts to a report.",
      "Check contrast and never rely on color alone for meaning.",
      "Write alt text and logical keyboard navigation order.",
      "Set Arabic RTL, numbers, dates, and local currency formatting.",
      "Align visuals on a grid with intentional white space.",
    ],
    explanationAr: [
      "السمة (Theme) ملف JSON يعرف ألوان بيانات وخلفية ونص وخطوطًا وأحجامًا افتراضية؛ تطبيقها من View ← Themes يجعل كل الصفحات متسقة ويمنع تلوينًا يدويًا متناقضًا. ألوان علامة الشركة بحدود تباين مقروءة، ولون فئة ثابت عبر التقرير.",
      "إمكانية وصول (Accessibility): تباين نص كافٍ، معنى لا يحمله لون وحده (أضف تسمية/نمطًا/أيقونة)، نص بديل (Alt Text) يصف رسمًا لقارئ شاشة، ترتيب Tab منطقي، وعناوين واضحة. نحو 1 من كل 12 رجلًا لديه قصور رؤية ألوان بدرجة ما؛ أحمر/أخضر وحدهما للربح/خسارة إقصاء.",
      "عربي RTL: عناوين وتسميات عربية بخط يدعمها، اتجاه قراءة يمين-يسار في ترتيب بطاقات، أرقام غربية أو مشرقية باتساق مؤسسي، تواريخ بصيغة محلية واضحة (2025-02-10 لا التباس يوم/شهر)، وعملة برمز وموضع متسقين. اختبر التقرير بعين قارئ عربي لا بترجمة حرفية فقط.",
    ],
    explanationEn: [
      "A theme is a JSON file defining data colors, background, text, fonts, and default sizes; applying it via View → Themes makes all pages consistent and prevents contradictory manual coloring. Brand colors within readable contrast limits, and category colors fixed across the report.",
      "Accessibility: sufficient text contrast, meaning not carried by color alone (add label/pattern/icon), alt text describing a visual for screen readers, logical Tab order, and clear titles. About 1 in 12 men has some color-vision deficiency; red/green alone for profit/loss is exclusion.",
      "Arabic RTL: Arabic titles/labels in a supporting font, right-to-left reading order in card arrangement, Western or Eastern numerals consistently per organization, dates in unambiguous local format (2025-02-10, no day/month confusion), and currency symbol/position consistently. Test the report through an Arabic reader's eyes, not literal translation only.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سمة ونص بديل لبطاقة",
          en: "Start here: easy example first—theme and alt text for a card",
        },
        paragraphs: {
          ar: [
            "View ← Themes ← Customize أو استيراد JSON سمة شركة، ثم بطاقة Total Revenue بخط كبير وتباين عالٍ وعنوان «إجمالي الإيراد (كل الفترات في النموذج)». في Format ← General ← Alt text اكتب: «بطاقة إجمالي إيراد قيمتها 300، الشمال 210 والجنوب 90 في رسم المنطقة المجاور». قارئ شاشة ينقل معنى لا رقمًا معزولًا.",
            "تنقل بـTab عبر الصفحة: بطاقة ثم Slicers ثم رسوم بترتيب قراءة منطقي؛ أعد ترتيب Tab order من Selection pane إن قفز عشوائيًا.",
          ],
          en: [
            "View → Themes → Customize or import a company theme JSON, then Total Revenue card in large high-contrast font titled 'Total revenue (all periods in model)'. In Format → General → Alt text write: 'Total revenue card value 300; North 210 and South 90 in adjacent region chart.' A screen reader conveys meaning, not an isolated number.",
            "Tab through the page: card, slicers, charts in logical reading order; reorder Tab order from the Selection pane if it jumps randomly.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "name": "Sanad Theme",\n  "dataColors": ["#0B5FA5", "#E67E22", "#2E7D32", "#6A4C93"],\n  "background": "#FFFFFF",\n  "foreground": "#1A1A1A",\n  "textClasses": { "title": { "fontSize": 14, "fontFace": "Segoe UI" } }\n}\n// Alt text: Total revenue card 300; North 210, South 90',
          explanation: {
            ar: "سمة JSON بألوان وخط ونص بديل وصفي.",
            en: "Theme JSON with colors, font, and descriptive alt text.",
          },
          expectedOutput: "Theme applied; alt text present",
        },
      },
      {
        title: {
          ar: "شبكة ومحاذاة ومساحة بيضاء",
          en: "Grid, alignment, and white space",
        },
        paragraphs: {
          ar: [
            "فعّل Gridlines وSnap to Grid، وحاذِ حواف رسوم وأحجام بطاقات متساوية، واترك مساحة بيضاء تفصل مجموعات معنى. صفحة مزدحمة بـ20 رسمًا لا تُقرأ؛ 5-7 عناصر رئيسية بصفحة تنفيذية وصفحة تفاصيل منفصلة نمط أرحم.",
            "حجم صفحة ثابت (16:9 عرضي غالبًا) واختبار على شاشة مستهلك فعلية وهاتف إن كان جمهورًا؛ تقرير مكتبي مصغر على هاتف غير مقروء يحتاج تخطيط جوال (Mobile Layout).",
          ],
          en: [
            "Enable gridlines and snap to grid, align visual edges and equal card sizes, and leave white space separating meaning groups. A page crowded with 20 visuals is unreadable; 5-7 main elements on an executive page plus a separate detail page is a kinder pattern.",
            "Fixed page size (16:9 landscape usually) and testing on consumers' actual screens and phones if they are audience; a shrunk desktop report on a phone is unreadable and needs a mobile layout.",
          ],
        },
        table: {
          title: {
            ar: "قرار: تنسيق يخدم قراءة",
            en: "Decision: formatting serving reading",
          },
          headers: {
            ar: ["الحاجة", "الممارسة", "تجنب"],
            en: ["Need", "Practice", "Avoid"],
          },
          rows: [
            {
              cellsAr: ["اتساق صفحات", "Theme JSON واحد", "تلوين يدوي لكل رسم"],
              cellsEn: [
                "Page consistency",
                "One theme JSON",
                "Manual coloring per visual",
              ],
            },
            {
              cellsAr: [
                "معنى ربح/خسارة",
                "لون + تسمية/إشارة",
                "أحمر/أخضر وحدهما",
              ],
              cellsEn: [
                "Profit/loss meaning",
                "Color + label/sign",
                "Red/green alone",
              ],
            },
            {
              cellsAr: ["قارئ شاشة", "Alt text وصفي", "عنوان «رسم 1»"],
              cellsEn: [
                "Screen reader",
                "Descriptive alt text",
                "Title 'Chart 1'",
              ],
            },
            {
              cellsAr: ["جمهور هاتف", "Mobile Layout", "تصغير مكتبي"],
              cellsEn: ["Phone audience", "Mobile layout", "Shrunk desktop"],
            },
          ],
        },
      },
      {
        title: {
          ar: "أرقام وتواريخ وعملة بلا التباس",
          en: "Numbers, dates, and currency without ambiguity",
        },
        paragraphs: {
          ar: [
            "تنسيق مقياس من النموذج مرة: إيراد بلا كسور إن كانت وحدات كاملة، هامش نسبة بمنزلتين، تاريخ ISO أو محلي صريح. فواصل آلاف ونقطة عشرية باتساق لغة تقرير؛ خلط 1.234 و1,234 في صفحة واحدة خطأ قراءة محتمل بألف ضعف.",
            "وحدة قياس في عنوان أو تسمية: «إيراد (دولار)» لا رقم عارٍ. قارئ لا يجب أن يخمن عملة أو آلافًا مختصرة.",
          ],
          en: [
            "Format measures once in the model: revenue without decimals if whole units, margin percent with two places, ISO or explicit local date. Thousands separators and decimal point consistent with report language; mixing 1.234 and 1,234 on one page is a potential thousand-fold reading error.",
            "Unit in title or label: 'Revenue (USD)', not a bare number. Readers must not guess currency or thousands abbreviation.",
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر بعمى ألوان وTab وقارئ",
            en: "Tip: test with color blindness, Tab, and a reader",
          },
          body: {
            ar: "محاكاة عمى ألوان وتنقل Tab وقراءة عربي RTL ثلاث فحوصات قبل نشر تقرير تنفيذي.",
            en: "Color-blindness simulation, Tab navigation, and Arabic RTL reading are three checks before publishing an executive report.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: معنى بلون وحده",
          en: "Mistake: meaning by color alone",
        },
        body: {
          ar: "أحمر/أخضر يقصي قصور رؤية ألوان؛ أضف تسمية وإشارة.",
          en: "Red/green excludes color-vision deficiency; add label and sign.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بلا نص بديل أو ترتيب Tab عشوائي",
          en: "Mistake: no alt text or random Tab order",
        },
        body: {
          ar: "قارئ شاشة ولوحة مفاتيح يضيعان؛ وصف وترتيب منطقي.",
          en: "Screen reader and keyboard get lost; description and logical order.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام بلا وحدة أو عملة",
          en: "Mistake: numbers without unit or currency",
        },
        body: {
          ar: "قارئ يخمن آلافًا وعملة؛ عنوان بوحدة صريحة.",
          en: "Reader guesses thousands and currency; title with explicit unit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نص بديل رسم منطقة",
          en: "Exercise: alt text for region chart",
        },
        prompt: {
          ar: "اكتب Alt text لرسم North ‏210 وSouth ‏90 ينقل نتيجة ومقارنة.",
          en: "Write alt text for North 210 / South 90 chart conveying result and comparison.",
        },
        requirements: {
          ar: ["قيمتان ونسبة تقريبية."],
          en: ["Two values and approximate ratio."],
        },
        hint: {
          ar: "شمال أكثر من ضعف جنوب بقليل؟ 210/90=2.33.",
          en: "North is 2.33 times South.",
        },
        solution: {
          language: "text",
          code: "Alt text: Column chart of revenue by region. North 210, South 90; North is about 2.3 times South. Total 300.",
          explanation: {
            ar: "وصف معنى لا شكل فقط.",
            en: "Meaning description, not shape only.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص تباين ومعنى",
          en: "Exercise: contrast and meaning check",
        },
        prompt: {
          ar: "بطاقة هامش خضراء 36% بلا تسمية. ما إصلاحا وصول؟",
          en: "Green margin card 36% with no label. Two accessibility fixes?",
        },
        requirements: {
          ar: ["تسمية نصية وتباين."],
          en: ["Text label and contrast."],
        },
        hint: {
          ar: "«هامش قوي» وخط داكن.",
          en: "'Strong margin' and dark text.",
        },
        solution: {
          language: "text",
          code: "Add text label 'Margin 36% - Strong' (not color alone)\nEnsure dark text on light background with sufficient contrast",
          explanation: {
            ar: "معنى نصي وتباين مقروء.",
            en: "Textual meaning and readable contrast.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سمة JSON واحدة اتساق كل الصفحات.",
      "لون وحده لا يحمل معنى أبدًا.",
      "نص بديل وTab منطقي وصول حقيقي.",
      "عربي RTL وأرقام وتواريخ بلا التباس.",
      "شبكة ومساحة بيضاء وعناصر قليلة مقروءة.",
    ],
    takeawaysEn: [
      "One theme JSON makes all pages consistent.",
      "Color alone never carries meaning.",
      "Alt text and logical Tab are real accessibility.",
      "Arabic RTL and unambiguous numbers/dates.",
      "Grid, white space, and few readable elements.",
    ],
    glossary: [
      {
        term: "Theme",
        definition: {
          ar: "سمة JSON ألوان وخطوط افتراضية.",
          en: "JSON theme of default colors/fonts.",
        },
      },
      {
        term: "Alt text",
        definition: {
          ar: "نص بديل وصفي لقارئ شاشة.",
          en: "Descriptive alternative text for screen readers.",
        },
      },
      {
        term: "Contrast",
        definition: {
          ar: "تباين نص وخلفية لقابلية قراءة.",
          en: "Text/background contrast for readability.",
        },
      },
      {
        term: "Mobile layout",
        definition: {
          ar: "تخطيط تقرير مخصص لشاشة هاتف.",
          en: "Report layout designed for phone screens.",
        },
      },
      {
        term: "RTL",
        definition: {
          ar: "اتجاه قراءة يمين إلى يسار.",
          en: "Right-to-left reading direction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: formatting\n-- Theme JSON + alt text 'Total revenue 300; North 210, South 90'\n-- Grid snap, consistent category colors, Arabic RTL check",
    quiz: [
      {
        questionAr: "هامش أخضر/أحمر وحده بلا تسمية. المشكلة؟",
        questionEn: "Green/red margin alone with no label. Problem?",
        optionsAr: [
          "ألوان جميلة",
          "ترخيص",
          "معنى بلون وحده يقصي قصور رؤية ألوان",
          "حجم ملف",
        ],
        optionsEn: [
          "Pretty colors",
          "Licensing",
          "Meaning by color alone excludes color-vision deficiency",
          "File size",
        ],
        answer: 2,
        explanationAr: "أضف تسمية نصية وإشارة.",
        explanationEn: "Add text label and sign.",
      },
      {
        questionAr: "نص بديل جيد لرسم منطقة؟",
        questionEn: "Good alt text for region chart?",
        optionsAr: [
          "«رسم أعمدة» فقط",
          "اسم ملف",
          "لون أعمدة فقط",
          "قيم ومقارنة ونتيجة",
        ],
        optionsEn: [
          "'Column chart' only",
          "File name",
          "Bar colors only",
          "Values, comparison, and result",
        ],
        answer: 3,
        explanationAr: "معنى ينقل لقارئ شاشة.",
        explanationEn: "Meaning conveyed to screen reader.",
      },
      {
        questionAr: "اتساق ألوان وخطوط عبر صفحات؟",
        questionEn: "Consistent colors/fonts across pages?",
        optionsAr: [
          "Theme JSON واحد",
          "تلوين كل رسم يدويًا",
          "حذف عناوين",
          "Both direction",
        ],
        optionsEn: [
          "One theme JSON",
          "Color each visual manually",
          "Delete titles",
          "Both direction",
        ],
        answer: 0,
        explanationAr: "سمة مركزية تمنع تناقضًا.",
        explanationEn: "Central theme prevents contradiction.",
      },
      {
        questionAr: "210 مقابل 90 نسبة شمال لجنوب تقريبًا؟",
        questionEn: "210 versus 90, North-to-South ratio approximately?",
        optionsAr: ["1.2 مرة", "2.3 مرة", "21 مرة", "0.43 مرة شمالًا"],
        optionsEn: [
          "1.2 times",
          "2.3 times",
          "21 times",
          "0.43 times northward",
        ],
        answer: 1,
        explanationAr: "210÷90=2.33.",
        explanationEn: "210/90=2.33.",
      },
    ],
  },
  {
    slug: "interactive-reports-drillthrough-bookmarks",
    titleAr:
      "تقارير تفاعلية (Interactive Reports): Drill-through وBookmarks وTooltips وSlicers",
    titleEn:
      "Interactive reports: drill-through, bookmarks, tooltips, and slicers",
    summaryAr:
      "تفاعلات رسوم (Edit Interactions) فلترة أو تمييز أو لا شيء، وDrill-through لصفحة تفاصيل عميل، وBookmarks لأزرار عروض، وTooltip page غنية، وSlicers متزامنة، بتجربة مستخدم لا تضيع القارئ.",
    summaryEn:
      "Visual interactions (Edit Interactions) filter, highlight, or none; drill-through to a customer detail page; bookmarks for view buttons; rich tooltip pages; and synced slicers—user experience that does not lose the reader.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/desktop-drillthrough",
    objectivesAr: [
      "ضبط تفاعلات رسوم فلترة/تمييز/لا شيء بقصد.",
      "بناء Drill-through لصفحة تفاصيل عميل بسياقه.",
      "إنشاء Bookmarks وأزرار تبديل عروض.",
      "بناء Tooltip page يعرض تفاصيل عند تمرير.",
      "مزامنة Slicers عبر صفحات وفحص تجربة مستخدم.",
    ],
    objectivesEn: [
      "Set visual interactions to filter/highlight/none intentionally.",
      "Build drill-through to a customer detail page with its context.",
      "Create bookmarks and view-switching buttons.",
      "Build a tooltip page showing detail on hover.",
      "Sync slicers across pages and test user experience.",
    ],
    explanationAr: [
      "افتراضيًا نقر رسم يفلتر/يميز بقية الرسوم. Edit Interactions يضبط لكل زوج: Filter يقلص بيانات، وHighlight يظلل جزءًا داخل كل، وNone يعزل. تمييز أعمدة منطقة عند نقر منتج يري مساهمة داخل كل منطقة؛ فلترة تري منتجًا فقط. اختر بحسب سؤال ووثّق سلوكًا غير افتراضي بتلميح صفحة.",
      "Drill-through: صفحة تفاصيل تستقبل فلتر سياق من نقطة رسم (عميل Sara) عبر حقل Drillthrough، وزر رجوع يعيد. صفحة تفاصيل عميل تعرض طلباته الثلاثة وإيراده 160 وحصته 53.33% دون إعادة اختيار. أخفِ صفحة التفاصيل من تنقل عادي إن كانت للوصول السياقي فقط.",
      "Bookmarks تلتقط حالة صفحة (فلاتر ورسوم ظاهرة وترتيب) وتستدعى بزر: عرض «إيراد» وعرض «هامش» يبدلان رسومًا بلا صفحات مكررة. Tooltip page صفحة صغيرة تظهر عند تمرير نقطة بسياقها: عميل وإيراد وحصة وطلبات. Slicers متزامنة (Sync Slicers) تبقي اختيار منطقة عبر صفحات متسقًا.",
    ],
    explanationEn: [
      "By default clicking a visual filters/highlights others. Edit Interactions sets per pair: Filter reduces data, Highlight shades a part within the whole, None isolates. Highlighting region columns on product click shows contribution within each region; filtering shows only that product. Choose by question and document non-default behavior with a page hint.",
      "Drill-through: a detail page receives context filter from a data point (customer Sara) via a drillthrough field, with a back button returning. Customer detail page shows her three orders, revenue 160, share 53.33% without reselection. Hide the detail page from normal navigation if it is context-only access.",
      "Bookmarks capture page state (filters, visible visuals, sorting) recalled by button: 'Revenue' and 'Margin' views switch visuals without duplicate pages. A tooltip page is a small page appearing on point hover with its context: customer, revenue, share, orders. Synced slicers keep region selection consistent across pages.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — Drill-through إلى Sara",
          en: "Start here: easy example first—drill-through to Sara",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ صفحة Customer Detail وبطاقات إيراد وحصة وجدول طلبات. (2) في Visualizations اسحب Customer[Customer] إلى Drillthrough fields. (3) في صفحة ملخص انقر يمين Sara في رسم عملاء ← Drill through ← Customer Detail. تفتح الصفحة مفلترة Sara: إيراد 160 وطلبات 3 (100 و20 و40) وحصة 53.33%. زر Back يعود بسياق ملخص.",
            "اختبر Omar أيضًا: 90 وطلبان. Drill-through يعمل لكل فئة لا مثال واحد محفوظ.",
          ],
          en: [
            "(1) Create Customer Detail page with revenue/share cards and orders table. (2) In Visualizations drag Customer[Customer] to Drillthrough fields. (3) On summary page right-click Sara in customer chart → Drill through → Customer Detail. Page opens filtered to Sara: revenue 160, orders 3 (100, 20, 40), share 53.33%. Back button returns with summary context.",
            "Test Omar too: 90 and two orders. Drill-through works for every category, not one memorized example.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Drill-through Customer = Sara\nDetail page: Revenue 160 | Orders 3 (100, 20, 40) | Share 53.33%\nDrill-through Customer = Omar -> Revenue 90 | Orders 2",
          explanation: {
            ar: "صفحة تفاصيل بسياق عميل منقر.",
            en: "Detail page with clicked customer context.",
          },
          expectedOutput: "Sara 160, Omar 90",
        },
      },
      {
        title: {
          ar: "Bookmarks وأزرار عروض بلا صفحات مكررة",
          en: "Bookmarks and view buttons without duplicate pages",
        },
        paragraphs: {
          ar: [
            "رسم إيراد ورسم هامش متراكبان: أخفِ واحدًا من Selection pane، التقط Bookmark «Revenue View»، اعكس الإخفاء والتقط «Margin View»، ثم أزرار Action ← Bookmark لكل. حدّث Bookmark عند تغيير تصميم وإلا أعاد حالة قديمة؛ سمِّ Bookmarks بفعل واضح وجمّعها.",
            "Bookmark قد يلتقط فلاتر مستخدم فيعيدها مفاجأة؛ عطّل Data في خيارات Bookmark إن قصدت عرضًا بصريًا فقط لا حالة فلاتر.",
          ],
          en: [
            "Overlapping revenue and margin charts: hide one in Selection pane, capture 'Revenue View' bookmark, reverse hiding and capture 'Margin View', then buttons with Action → Bookmark each. Update bookmarks when design changes or they restore stale state; name bookmarks with clear verbs and group them.",
            "A bookmark may capture user filters and restore them surprisingly; disable Data in bookmark options if you intend visual display only, not filter state.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي تفاعل؟",
            en: "Decision: which interaction?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "تفاصيل فئة بسياقها",
                "Drill-through",
                "عميل Sara ‏160",
              ],
              cellsEn: [
                "Category detail with context",
                "Drill-through",
                "Customer Sara 160",
              ],
            },
            {
              cellsAr: [
                "تبديل عرض إيراد/هامش",
                "Bookmarks + Buttons",
                "صفحة واحدة عروض",
              ],
              cellsEn: [
                "Switch revenue/margin view",
                "Bookmarks + buttons",
                "One page, views",
              ],
            },
            {
              cellsAr: [
                "تفاصيل عند تمرير بلا نقر",
                "Tooltip page",
                "حصة وطلبات عميل",
              ],
              cellsEn: [
                "Hover detail without click",
                "Tooltip page",
                "Customer share/orders",
              ],
            },
            {
              cellsAr: [
                "مساهمة داخل كل",
                "Highlight interaction",
                "منتج داخل منطقة",
              ],
              cellsEn: [
                "Contribution within whole",
                "Highlight interaction",
                "Product within region",
              ],
            },
            {
              cellsAr: ["اختيار ثابت عبر صفحات", "Sync Slicers", "منطقة موحدة"],
              cellsEn: [
                "Consistent selection across pages",
                "Sync slicers",
                "Unified region",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجربة مستخدم واكتشاف تفاعل",
          en: "User experience and interaction discoverability",
        },
        paragraphs: {
          ar: [
            "تفاعل مخفي لا يُكتشف لا يُستعمل: تلميح صفحة «انقر عميلًا يمينًا لتفاصيله» وأزرار موسومة لا أيقونات غامضة. اختبر مع مستخدم حقيقي مهمة: «كم حصة Sara وطلباتها؟» وراقب تعثره بلا شرح.",
            "حالة افتراضية صفحة عند فتح يجب أن تكون ذات معنى (كل المناطق، فترة حديثة) لا بقايا آخر تحريرك؛ اضبط فلاتر افتراضية واحفظ عليها.",
          ],
          en: [
            "Hidden interaction undiscovered is unused: page hint 'Right-click a customer for details' and labeled buttons, not cryptic icons. Test with a real user task: 'What is Sara's share and her orders?' and watch stumbling without explanation.",
            "Default page state on open must be meaningful (all regions, recent period), not remnants of your last edit; set default filters and save on them.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: Bookmarks قديمة تعيد تصميمًا ميتًا",
            en: "Warning: stale bookmarks restore dead design",
          },
          body: {
            ar: "بعد تغيير رسوم حدّث Bookmarks المتأثرة واختبر كل زر قبل نشر؛ زر يعيد حالة قديمة يفقد ثقة مستخدم.",
            en: "After changing visuals update affected bookmarks and test every button before publishing; a button restoring stale state loses user trust.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفاعل مخفي بلا تلميح",
          en: "Mistake: hidden interaction without hint",
        },
        body: {
          ar: "مستخدم لا يكتشف Drill-through؛ تلميح وأزرار موسومة.",
          en: "Users do not discover drill-through; hint and labeled buttons.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Bookmark يلتقط فلاتر بلا قصد",
          en: "Mistake: bookmark capturing filters unintentionally",
        },
        body: {
          ar: "يعيد اختيار محرر مفاجأة؛ عطّل Data لعرض بصري فقط.",
          en: "Restores editor selection surprisingly; disable Data for display-only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Slicers غير متزامنة بصفحات",
          en: "Mistake: unsynced slicers across pages",
        },
        body: {
          ar: "منطقة تختلف بصفحة فيتناقض فهم؛ Sync Slicers.",
          en: "Region differs per page contradicting understanding; sync slicers.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: Drill-through Omar",
          en: "Exercise: Omar drill-through",
        },
        prompt: {
          ar: "قيم صفحة تفاصيل Omar: إيراد وطلبات وحصة ومنتجاه.",
          en: "Omar detail page values: revenue, orders, share, his products.",
        },
        requirements: {
          ar: ["طلباه Mouse فقط."],
          en: ["Both orders Mouse."],
        },
        hint: {
          ar: "60+30 وحصة 30%.",
          en: "60+30 and 30% share.",
        },
        solution: {
          language: "text",
          code: "Omar: Revenue 90 | Orders 2 (60, 30) | Share 30.00% | Product: Mouse only",
          explanation: {
            ar: "سياق عميل كامل بلا إعادة اختيار.",
            en: "Full customer context without reselection.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار تفاعل",
          en: "Exercise: interaction choice",
        },
        prompt: {
          ar: "(أ) مساهمة منتج داخل مناطق. (ب) تبديل رسم إيراد/هامش. (ج) تفاصيل تمرير عميل. اختر أداة.",
          en: "(a) Product contribution within regions. (b) Switch revenue/margin chart. (c) Customer hover detail. Choose tool.",
        },
        requirements: {
          ar: ["Highlight وBookmark وTooltip."],
          en: ["Highlight, bookmark, tooltip."],
        },
        hint: {
          ar: "كل حاجة أداتها.",
          en: "Each need its tool.",
        },
        solution: {
          language: "text",
          code: "(a) Highlight interaction\n(b) Bookmarks + buttons\n(c) Tooltip page",
          explanation: {
            ar: "تفاعل بحسب مهمة مستخدم.",
            en: "Interaction by user task.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Drill-through تفاصيل بسياق فئة منقرة.",
      "Sara تفاصيل 160 و3 طلبات وحصة 53.33%.",
      "Bookmarks عروض بلا صفحات مكررة وتحدّث عند تغيير.",
      "Tooltip تفاصيل تمرير وSync اتساق صفحات.",
      "تفاعل مكتشف بتلميح ومختبر بمهمة مستخدم.",
    ],
    takeawaysEn: [
      "Drill-through is detail with clicked category context.",
      "Sara detail: 160, 3 orders, 53.33% share.",
      "Bookmarks are views without duplicate pages, updated on change.",
      "Tooltip is hover detail; sync is page consistency.",
      "Interaction discovered via hints and tested by user task.",
    ],
    glossary: [
      {
        term: "Drill-through",
        definition: {
          ar: "انتقال لصفحة تفاصيل بسياق نقطة رسم.",
          en: "Moving to detail page with data-point context.",
        },
      },
      {
        term: "Bookmark",
        definition: {
          ar: "لقطة حالة صفحة تستدعى بزر.",
          en: "Captured page state recalled by button.",
        },
      },
      {
        term: "Tooltip page",
        definition: {
          ar: "صفحة صغيرة تظهر عند تمرير نقطة.",
          en: "Small page appearing on point hover.",
        },
      },
      {
        term: "Edit Interactions",
        definition: {
          ar: "ضبط فلترة/تمييز/لا شيء بين رسوم.",
          en: "Setting filter/highlight/none between visuals.",
        },
      },
      {
        term: "Sync Slicers",
        definition: {
          ar: "مزامنة اختيار Slicer عبر صفحات.",
          en: "Synchronizing slicer selection across pages.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: interactions\n-- Drill-through Sara -> Revenue 160, Orders 3, Share 53.33%\n-- Bookmarks: Revenue View / Margin View | Sync region slicer",
    quiz: [
      {
        questionAr: "تفاصيل عميل بسياق نقره من رسم ملخص؟",
        questionEn:
          "Customer detail with context of clicking from summary chart?",
        optionsAr: ["Bookmark فقط", "Tooltip فقط", "حذف صفحة", "Drill-through"],
        optionsEn: [
          "Bookmark only",
          "Tooltip only",
          "Delete page",
          "Drill-through",
        ],
        answer: 3,
        explanationAr: "حقل Drillthrough ينقل سياق فئة.",
        explanationEn: "Drillthrough field carries category context.",
      },
      {
        questionAr: "صفحة Sara التفصيلية إيرادها وطلباتها؟",
        questionEn: "Sara detail page revenue and orders?",
        optionsAr: ["160 و3 طلبات", "90 وطلبان", "300 و6 طلبات", "50 وطلب"],
        optionsEn: [
          "160 and 3 orders",
          "90 and 2 orders",
          "300 and 6 orders",
          "50 and 1 order",
        ],
        answer: 0,
        explanationAr: "100+20+40=160 بثلاثة طلبات.",
        explanationEn: "100+20+40=160 in three orders.",
      },
      {
        questionAr: "Bookmark يعيد فلاتر محرر مفاجأة. إصلاح؟",
        questionEn: "Bookmark restores editor filters surprisingly. Fix?",
        optionsAr: [
          "حذف تقرير",
          "تعطيل Data في خيارات Bookmark لعرض بصري",
          "Both direction",
          "تغيير لون زر",
        ],
        optionsEn: [
          "Delete report",
          "Disable Data in bookmark options for display-only",
          "Both direction",
          "Change button color",
        ],
        answer: 1,
        explanationAr: "افصل حالة عرض عن حالة فلاتر قصدًا.",
        explanationEn: "Separate display state from filter state deliberately.",
      },
      {
        questionAr: "مساهمة منتج داخل كل منطقة بصريًا؟",
        questionEn: "Product contribution within each region visually?",
        optionsAr: [
          "None interaction",
          "Drill-through فقط",
          "Highlight interaction",
          "Sync Slicers",
        ],
        optionsEn: [
          "None interaction",
          "Drill-through only",
          "Highlight interaction",
          "Sync slicers",
        ],
        answer: 2,
        explanationAr: "تمييز جزء داخل كل.",
        explanationEn: "Highlight part within whole.",
      },
    ],
  },
  {
    slug: "executive-dashboard-kpi-design",
    titleAr:
      "تصميم لوحات تنفيذية ومؤشرات (Executive Dashboard and KPI Design): قرار في دقيقة",
    titleEn: "Executive dashboard and KPI design: a decision in one minute",
    summaryAr:
      "مؤشرات KPI بهدف وفرق واتجاه وسياق، وتسلسل بصري من إجمالي إلى تفاصيل، وصفحة تنفيذية لمثالنا تجيب: إيراد 300 وهامش 36% ونمو سنوي 228.57% وتركيز عميلين 83.33%، بلا زخرفة تخفي قرارًا.",
    summaryEn:
      "KPIs with target, variance, trend, and context; visual hierarchy from total to detail; an executive page for our example answering revenue 300, margin 36%, YoY growth 228.57%, top-two concentration 83.33%—without decoration hiding decisions.",
    duration: "85 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/create-reports/service-dashboards",
    objectivesAr: [
      "تعريف KPI بهدف وفرق واتجاه وفترة ومالك.",
      "ترتيب صفحة تنفيذية بتسلسل بصري قراري.",
      "بناء بطاقات مثالنا الأربع بقيم وسياق حرفي.",
      "تجنب مؤشرات غرور بلا قرار مرتبط.",
      "كتابة عنوان نتيجة وتوصية مدعومة برقم.",
    ],
    objectivesEn: [
      "Define a KPI with target, variance, trend, period, and owner.",
      "Arrange an executive page with decision visual hierarchy.",
      "Build our four example cards with literal values and context.",
      "Avoid vanity metrics with no linked decision.",
      "Write a result title and number-backed recommendation.",
    ],
    explanationAr: [
      "KPI ليس رقمًا كبيرًا فقط: قيمة حالية وهدف وفرق مطلق/نسبي واتجاه فترة سابقة وفترة قياس ومالك قرار. إيراد 300 بلا هدف أو فترة لا يقول جيد أم سيئ. هامش 36% مقابل هدف 35% فرق +1 نقطة مئوية؛ نمو سنوي 228.57% على قاعدة صغيرة 70 يحتاج مبلغ +160 بجانبه.",
      "تسلسل بصري: أعلى الصفحة إجماليات قرار (بطاقات)، وسطها مقارنات واتجاهات (رسوم)، أسفلها تفاصيل واستثناءات (مصفوفة/جدول). عين قارئ عربي تبدأ أعلى يمين؛ ضع الأهم هناك. كل عنصر يجيب سؤالًا أو يُحذف؛ مؤشر غرور (Vanity Metric) لا يغير قرارًا يزاحم قرارًا حقيقيًا.",
      "لوحة في Service (Dashboard) تجمع Tiles مثبتة من تقارير متعددة لمراقبة سريعة وتنبيهات، بينما صفحة تقرير تفاعلية للتحليل. صمم تقريرًا تحليليًا أولًا ثم ثبت مؤشراته بلوحة مراقبة عند الحاجة، لا العكس.",
    ],
    explanationEn: [
      "A KPI is not just a big number: current value, target, absolute/percent variance, prior-period trend, measurement period, and decision owner. Revenue 300 without target or period does not say good or bad. Margin 36% versus 35% target is +1 percentage point; YoY 228.57% on a small 70 base needs +160 amount beside it.",
      "Visual hierarchy: top of page decision totals (cards), middle comparisons and trends (charts), bottom detail and exceptions (matrix/table). An Arabic reader's eye starts top-right; put the most important there. Every element answers a question or is deleted; a vanity metric changing no decision crowds out a real one.",
      "A Service dashboard pins tiles from multiple reports for quick monitoring and alerts, while a report page is interactive for analysis. Design an analytical report first, then pin its KPIs to a monitoring dashboard when needed, not the reverse.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أربع بطاقات قرار",
          en: "Start here: easy example first—four decision cards",
        },
        paragraphs: {
          ar: [
            "صف تنفيذي: (1) إيراد 300 (كل فترات نموذج تعليمي). (2) هامش 36.00% مقابل هدف 35% (+1.00 نقطة). (3) نمو 2025 السنوي +160 (+228.57% على قاعدة 70). (4) تركيز أعلى عميلين 83.33% (250 من 300) بوسم مخاطر. تحتها أعمدة منطقة 210/90 وخط شهري وجدول عملاء. مدير يقرأ قرارًا في دقيقة.",
            "عنوان صفحة نتيجة: «نمو قوي وهامش فوق الهدف، لكن اعتماد خطير على عميلين». توصية: تنويع قاعدة عملاء قبل توسع يعتمد على Sara وOmar.",
          ],
          en: [
            "Executive row: (1) Revenue 300 (all educational model periods). (2) Margin 36.00% versus 35% target (+1.00 point). (3) 2025 YoY growth +160 (+228.57% on 70 base). (4) Top-two customer concentration 83.33% (250 of 300) tagged risk. Below: region columns 210/90, monthly line, customer table. A manager reads a decision in a minute.",
            "Page result title: 'Strong growth and margin above target, but dangerous dependence on two customers.' Recommendation: diversify customer base before expansion depending on Sara and Omar.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "KPI row: Revenue 300 | Margin 36.00% vs target 35% (+1.00pt)\nYoY 2025: +160 (+228.57% on base 70) | Top-2 concentration 83.33% (risk)\nBelow: Region 210/90 | Monthly line | Customer table",
          explanation: {
            ar: "أربع بطاقات بهدف وسياق ومخاطر.",
            en: "Four cards with target, context, and risk.",
          },
          expectedOutput: "300; 36%; +228.57%; 83.33%",
        },
      },
      {
        title: {
          ar: "هدف وفرق واتجاه بلا تلاعب",
          en: "Target, variance, and trend without manipulation",
        },
        paragraphs: {
          ar: [
            "هدف يحدد قبل فترة ويثبت؛ تغيير هدف بأثر رجعي ليبدو الأداء جيدًا تلاعب. فرق نسبة مئوية (هامش) بنقاط مئوية لا نسبة نسبية ملتبسة: 36% مقابل 35% فرق +1 نقطة و+2.86% نسبيًا؛ سمِّ أيهما تعرض.",
            "اتجاه بفترة مقارنة عادلة وحدود بيانات صريحة؛ نمو من قاعدة صغيرة يعرض مبلغًا وقاعدة. تنبيه عتبة (Alert) في Service عند هبوط هامش تحت 30% مثلًا يصل مالك قرار لا كل الشركة.",
          ],
          en: [
            "Targets are set before the period and fixed; retroactively changing a target to look good is manipulation. Percent variance (margin) in percentage points, not ambiguous relative percent: 36% versus 35% is +1 point and +2.86% relative; name which you show.",
            "Trend with fair comparison period and explicit data limits; growth from a small base shows amount and base. A threshold alert in the Service when margin falls below 30%, say, reaches the decision owner, not the whole company.",
          ],
        },
        table: {
          title: {
            ar: "قرار: KPI أم مؤشر غرور؟",
            en: "Decision: KPI or vanity metric?",
          },
          headers: {
            ar: ["المؤشر", "قرار مرتبط", "الحكم"],
            en: ["Metric", "Linked decision", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["هامش مقابل هدف", "تسعير وتكلفة", "KPI"],
              cellsEn: ["Margin versus target", "Pricing and cost", "KPI"],
            },
            {
              cellsAr: ["تركيز أعلى عميلين", "تنويع مخاطر", "KPI مخاطر"],
              cellsEn: [
                "Top-two concentration",
                "Risk diversification",
                "Risk KPI",
              ],
            },
            {
              cellsAr: ["عدد رسوم في تقرير", "لا قرار", "غرور؛ احذف"],
              cellsEn: [
                "Number of visuals in report",
                "No decision",
                "Vanity; delete",
              ],
            },
            {
              cellsAr: ["إيراد بلا فترة/هدف", "غير واضح", "ناقص سياق"],
              cellsEn: [
                "Revenue without period/target",
                "Unclear",
                "Missing context",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "اختبار دقيقة واحدة وقراءة عربية",
          en: "One-minute test and Arabic reading",
        },
        paragraphs: {
          ar: [
            "اعرض الصفحة على مدير/زميل دقيقة واسأل: ما النتيجة؟ ما الخطر؟ ما التوصية؟ إن لم يجب من الصفحة وحدها فالتسلسل أو العناوين فاشلة. اختبر عربي RTL: أهم بطاقة أعلى يمين وعناوين نتيجة عربية واضحة وأرقام بوحدات.",
            "صفحة تفاصيل منفصلة للتدقيق وDrill-through؛ تنفيذية لا تحمل كل جدول. ازدحام تفاصيل يقتل قرارًا سريعًا.",
          ],
          en: [
            "Show the page to a manager/colleague for one minute and ask: what is the result, the risk, the recommendation? If they cannot answer from the page alone, hierarchy or titles fail. Test Arabic RTL: most important card top-right, clear Arabic result titles, numbers with units.",
            "Separate detail page for audit and drill-through; the executive page does not carry every table. Detail crowding kills fast decisions.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: نمو ضخم على قاعدة صغيرة",
            en: "Warning: huge growth on a small base",
          },
          body: {
            ar: "228.57% هنا +160 على 70؛ بلا مبلغ وقاعدة يبدو انفجارًا وهو نمو متجر صغير تعليمي.",
            en: "228.57% here is +160 on 70; without amount and base it looks like an explosion, but it is small educational-store growth.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: KPI بلا هدف أو فترة",
          en: "Mistake: KPI without target or period",
        },
        body: {
          ar: "رقم لا يقول جيدًا أم سيئًا؛ سياق قرار إلزامي.",
          en: "Number does not say good or bad; decision context is mandatory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نقاط مئوية تسمى نسبة ملتبسة",
          en: "Mistake: percentage points called ambiguous percent",
        },
        body: {
          ar: "36 مقابل 35 فرق نقطة واحدة لا 1% غامضة؛ سمِّ بدقة.",
          en: "36 versus 35 is one point, not vague 1%; name precisely.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صفحة تنفيذية مزدحمة تفاصيل",
          en: "Mistake: executive page crowded with detail",
        },
        body: {
          ar: "قرار يضيع؛ إجماليات أعلى وتفاصيل صفحة منفصلة.",
          en: "Decision gets lost; totals on top, detail on separate page.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: KPI هامش كامل",
          en: "Exercise: complete margin KPI",
        },
        prompt: {
          ar: "اكتب KPI هامش: قيمة وهدف وفرق نقطي ونسبي ومالك قرار مقترح.",
          en: "Write margin KPI: value, target, point and relative variance, proposed decision owner.",
        },
        requirements: {
          ar: ["36 مقابل 35."],
          en: ["36 versus 35."],
        },
        hint: {
          ar: "+1 نقطة و+2.86% نسبيًا.",
          en: "+1 point, +2.86% relative.",
        },
        solution: {
          language: "text",
          code: "Margin KPI: 36.00% vs target 35.00% = +1.00 percentage point (+2.86% relative)\nOwner: pricing/cost decision maker; period: all model periods (educational)",
          explanation: {
            ar: "KPI بسياق قرار كامل.",
            en: "KPI with full decision context.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عنوان وتوصية",
          en: "Exercise: title and recommendation",
        },
        prompt: {
          ar: "من بطاقات مثالنا اكتب عنوان نتيجة وتوصية واحدة مدعومة برقمين.",
          en: "From our example cards write a result title and one recommendation backed by two numbers.",
        },
        requirements: {
          ar: ["نمو وتركيز."],
          en: ["Growth and concentration."],
        },
        hint: {
          ar: "228.57% و83.33%.",
          en: "228.57% and 83.33%.",
        },
        solution: {
          language: "text",
          code: "Title: Strong YoY growth (+228.57%) with dangerous top-2 concentration (83.33%)\nRecommendation: diversify customer base before scaling dependence on Sara and Omar",
          explanation: {
            ar: "نتيجة وخطر وتوصية بأرقام.",
            en: "Result, risk, and recommendation with numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "KPI قيمة وهدف وفرق واتجاه وفترة ومالك.",
      "إيراد 300 وهامش 36% ونمو 228.57% وتركيز 83.33%.",
      "تسلسل بصري إجماليات ثم مقارنات ثم تفاصيل.",
      "مؤشر بلا قرار غرور يُحذف.",
      "اختبار دقيقة واحدة يحكم صفحة تنفيذية.",
    ],
    takeawaysEn: [
      "KPI is value, target, variance, trend, period, owner.",
      "Revenue 300, margin 36%, growth 228.57%, concentration 83.33%.",
      "Visual hierarchy: totals, comparisons, detail.",
      "A metric without a decision is vanity to delete.",
      "One-minute test judges an executive page.",
    ],
    glossary: [
      {
        term: "KPI",
        definition: {
          ar: "مؤشر أداء رئيسي بهدف وسياق قرار.",
          en: "Key performance indicator with target and decision context.",
        },
      },
      {
        term: "Variance",
        definition: {
          ar: "فرق قيمة عن هدف أو فترة سابقة.",
          en: "Difference from target or prior period.",
        },
      },
      {
        term: "Percentage point",
        definition: {
          ar: "نقطة مئوية فرق نسبتين.",
          en: "Difference between two percentages.",
        },
      },
      {
        term: "Vanity metric",
        definition: {
          ar: "مؤشر لا يغير قرارًا.",
          en: "Metric that changes no decision.",
        },
      },
      {
        term: "Dashboard tile",
        definition: {
          ar: "عنصر مثبت بلوحة خدمة مراقبة.",
          en: "Pinned element on a service monitoring dashboard.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: executive KPIs\n-- Revenue 300 | Margin 36.00% vs 35% | YoY +160 (+228.57%)\n-- Top-2 concentration 83.33% (risk) | Region North 210 South 90",
    quiz: [
      {
        questionAr: "هامش 36% مقابل هدف 35% فرقه الدقيق؟",
        questionEn: "Margin 36% versus 35% target, precise variance?",
        optionsAr: [
          "+1.00 نقطة مئوية",
          "+1% ملتبسة بلا تسمية",
          "+36 نقطة",
          "صفر",
        ],
        optionsEn: [
          "+1.00 percentage point",
          "Ambiguous +1% unnamed",
          "+36 points",
          "Zero",
        ],
        answer: 0,
        explanationAr: "فرق نسبتين بنقاط مئوية.",
        explanationEn: "Difference of percentages in points.",
      },
      {
        questionAr: "أخطر رقم تنفيذي بمثالنا؟",
        questionEn: "Most dangerous executive number in our example?",
        optionsAr: [
          "إيراد 300 وحده",
          "تركيز أعلى عميلين 83.33%",
          "هامش فوق هدف",
          "عدد رسوم",
        ],
        optionsEn: [
          "Revenue 300 alone",
          "Top-two concentration 83.33%",
          "Margin above target",
          "Number of visuals",
        ],
        answer: 1,
        explanationAr: "اعتماد على عميلين مخاطر استمرارية.",
        explanationEn: "Dependence on two customers is continuity risk.",
      },
      {
        questionAr: "KPI ناقص السياق مثال؟",
        questionEn: "Example of context-missing KPI?",
        optionsAr: [
          "هامش بهدف وفرق",
          "نمو بمبلغ وقاعدة",
          "إيراد 300 بلا فترة أو هدف",
          "تركيز بوسم مخاطر",
        ],
        optionsEn: [
          "Margin with target and variance",
          "Growth with amount and base",
          "Revenue 300 without period or target",
          "Concentration tagged risk",
        ],
        answer: 2,
        explanationAr: "رقم عارٍ لا يحكم أداء.",
        explanationEn: "Bare number cannot judge performance.",
      },
      {
        questionAr: "اختبار صفحة تنفيذية عملي؟",
        questionEn: "Practical executive page test?",
        optionsAr: [
          "عدد ألوان",
          "حجم ملف",
          "Both direction",
          "دقيقة واحدة: نتيجة وخطر وتوصية",
        ],
        optionsEn: [
          "Number of colors",
          "File size",
          "Both direction",
          "One minute: result, risk, recommendation",
        ],
        answer: 3,
        explanationAr: "قراءة قرار سريعة معيار نجاح.",
        explanationEn: "Fast decision reading is success criterion.",
      },
    ],
  },
];
