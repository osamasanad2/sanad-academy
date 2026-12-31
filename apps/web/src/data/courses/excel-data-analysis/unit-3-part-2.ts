import {
  lesson,
  type Pair,
} from "@/data/courses/excel-data-analysis/lesson-builder";
import type { CourseLesson } from "@/data/course-types";

const p = (ar: string, en: string): Pair => [ar, en];

export const excelUnit3Part2Lessons: CourseLesson[] = [
  lesson({
    slug: "excel-dashboards-kpi",
    title: p(
      "لوحات مؤشرات متقدمة (Dashboards): KPI تفاعلية بسرد قرار",
      "Advanced dashboards: interactive KPIs with decision narrative",
    ),
    summary: p(
      "تجميع كل ما سبق في لوحة قرار واحدة: بطاقات KPI ومقارنات فترة ورسوم ومقطّعات، بتخطيط يقرأ في ثوانٍ وتعريفات موثقة وتحديث منضبط.",
      "Assembling everything into one decision dashboard: KPI cards, period comparisons, charts, and slicers, in a layout readable in seconds with documented definitions and disciplined refresh.",
    ),
    duration: "75 دقيقة",
    source: "https://support.microsoft.com/en-gb/excel/create-and-share-a-dashboard-with-excel-and-microsoft-groups",
    prerequisites: [
      p(
        "محاور ورسوم ومقطّعات وقياسات من الدروس السابقة.",
        "Pivots, charts, slicers, and measures from previous lessons.",
      ),
    ],
    objectives: [
      p(
        "تصميم لوحة بسؤال قرار واحد وتسلسل بصري واضح.",
        "Design a dashboard around one decision question with clear visual hierarchy.",
      ),
      p(
        "بناء بطاقات KPI بقيمة ومقارنة واتجاه وتعريف.",
        "Build KPI cards with value, comparison, direction, and definition.",
      ),
      p(
        "ربط مقطّعات ورسوم ومحاور بمصدر واحد متناسق.",
        "Link slicers, charts, and pivots to one consistent source.",
      ),
      p(
        "إخفاء شبكة وأعمدة حساب وسيطة دون إخفاء منطق.",
        "Hide gridlines and helper columns without hiding logic.",
      ),
      p(
        "فحص لوحة قبل تسليم: تحديث وفلاتر وتعريفات وأرقام متقاطعة.",
        "Pre-delivery dashboard check: refresh, filters, definitions, cross-checked numbers.",
      ),
    ],
    explanation: [
      p(
        "اللوحة (Dashboard) صفحة قرار لا معرض رسوم: سؤال واحد أعلى الصفحة، بطاقات مؤشرات (KPI Cards) تجيب كم وهل تحسن، رسوم تشرح أين ولماذا، ومقطّعات تتيح حفرًا. تخطيط شبكي بمحاذاة صارمة ومساحات بيضاء ولون واحد مميز للتنبيه؛ كل عنصر بلا قرار يخدمه يُحذف.",
        "A dashboard is a decision page, not a chart gallery: one question atop, KPI cards answering how much and whether improving, charts explaining where and why, slicers enabling drill-down. Grid layout with strict alignment, white space, and one accent colour for alerts; any element serving no decision is deleted.",
      ),
      p(
        "بطاقة KPI مكتملة: قيمة حالية ومقارنة بفترة سابقة أو هدف وسهم اتجاه وتعريف مختصر أو رابط تعريف. إيراد 13200 وحده رقم؛ 13200 بنمو 20% عن 11000 وهدف 14000 قصة قرار. لون أخضر/أحمر يقترن بنص اتجاه لا وحده لعمى الألوان.",
        "A complete KPI card: current value, comparison to prior period or target, direction arrow, and short definition or definition link. Revenue 13200 alone is a number; 13200 up 20% from 11000 against a 14000 target is a decision story. Green/red pairs with direction text, never alone, for colour blindness.",
      ),
      p(
        "بناء عملي: ورقة لوحة للعرض، ورقة حسابات للمحاور والقياسات الوسيطة، ورقة بيانات خام لا تُلمس، وورقة تعريفات (Definitions) بمعادلات KPI ومصادرها وتاريخ قطع. بطاقات مرتبطة بخلايا قياسات بـ = لا أرقام منسوخة، فتتحدث اللوحة كلها بـ Refresh All واحد.",
        "Practical build: a dashboard sheet for display, a calculations sheet for pivots and helper measures, an untouched raw-data sheet, and a Definitions sheet with KPI formulas, sources, and as-of date. Cards link to measure cells with =, never pasted numbers, so the whole dashboard updates with one Refresh All.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — بطاقة KPI إيراد",
          "Start here: an easy example first — a revenue KPI card",
        ),
        paragraphs: [
          p(
            "قياس إيراد حالي 13200 وسابق 11000 وهدف 14000 في خلايا حساب. (1) بطاقة عنوانها «إيراد 2026». (2) قيمة كبيرة مرتبطة بخلية القياس =Calc!B2 تعرض 13200 منسقة. (3) سطر مقارنة بصيغة نمو =(13200-11000)/11000 يعرض +20% عن الفترة السابقة. (4) سطر هدف: 94.29% من هدف 14000. القارئ يرى مستوى واتجاهًا ومسافة هدف في ثلاث ثوانٍ.",
            "Current revenue measure 13200, prior 11000, target 14000 in calculation cells. (1) Card titled '2026 Revenue'. (2) Large value linked to the measure cell =Calc!B2 showing formatted 13200. (3) Comparison line with growth formula =(13200-11000)/11000 showing +20% vs prior period. (4) Target line: 94.29% of the 14000 target. The reader sees level, direction, and target distance in three seconds.",
          ),
          p(
            "لا تنسخ 13200 رقمًا في البطاقة؛ الربط بخلية قياس يجعل تحديث البيانات يحدث البطاقة والرسوم والمحاور متناسقة بلا مطاردة أرقام.",
            "Never paste 13200 as a number into the card; linking to a measure cell makes data refresh update card, charts, and pivots consistently with no number chasing.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "KPI card: 2026 Revenue 13,200\n+20% vs prior 11,000 | 94.29% of target 14,000\nValue cell linked: =Calc!B2",
          explanation: p(
            "قيمة ومقارنة وهدف في بطاقة مرتبطة حية.",
            "Value, comparison, and target in a live linked card.",
          ),
          expectedOutput: "13,200; +20%; 94.29% of target",
        },
        table: {
          title: p(
            "قرار: ترتيب عناصر اللوحة",
            "Decision: dashboard element order",
          ),
          headers: [
            p("الموضع", "Position"),
            p("العنصر", "Element"),
            p("سؤاله", "Its question"),
          ],
          rows: [
            [
              p("الأعلى", "Top"),
              p("عنوان قرار وفترة وتاريخ قطع", "Decision title, period, as-of"),
              p("ما القرار وأي فترة؟", "What decision, which period?"),
            ],
            [
              p("صف بطاقات", "Card row"),
              p("KPI بقيمة ومقارنة وهدف", "KPIs with value/comparison/target"),
              p("كم وهل تحسنا؟", "How much, improving?"),
            ],
            [
              p("الوسط", "Middle"),
              p("رسوم اتجاه وتقسيم", "Trend and breakdown charts"),
              p("أين ولماذا؟", "Where and why?"),
            ],
            [
              p("جانب أو أعلى", "Side or top"),
              p("مقطّعات منطقة وحالة وفترة", "Region/status/period slicers"),
              p("ماذا لو حفرنا؟", "What if we drill?"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: اختبار خمس ثوانٍ", "Tip: five-second test"),
          body: p(
            "اعرض اللوحة خمس ثوانٍ واسأل قارئًا ما الرسالة؛ إن لم يجب فالتسلسل البصري فشل لا القارئ.",
            "Show the dashboard five seconds and ask a reader the message; if they cannot answer, the visual hierarchy failed, not the reader.",
          ),
        },
      },
      {
        title: p(
          "تناسق مصدر وفحص قبل تسليم",
          "Source consistency and pre-delivery check",
        ),
        paragraphs: [
          p(
            "كل بطاقة ورسم ومحور في لوحة واحدة من مصدر نموذج واحد ومقطّعات مربوطة، وإلا تحرك نصف اللوحة بفلتر وبقي نصفها فيقرأ المدير أرقامًا متناقضة بثقة. سمِّ كل عنصر بمصدره وفترته إن اختلفا اضطرارًا.",
            "Every card, chart, and pivot on one dashboard shares one model source and connected slicers, or half the dashboard moves with a filter while half stays and the manager confidently reads contradictory numbers. Label any element whose source or period necessarily differs.",
          ),
          p(
            "فحص تسليم: Refresh All، مسح فلاتر أو تعليمها، مطابقة إجمالي بطاقة بمحور ومصدر، قراءة تعريفات KPI، فتح بلا أخطاء #REF، وطباعة PDF معاينة بصفحة واحدة. لوحة بلا فحص مسودة مهما جمُلت.",
            "Delivery check: Refresh All, clear or label filters, match card total to pivot and source, read KPI definitions, open with no #REF errors, preview one-page PDF print. An unchecked dashboard is a draft however beautiful.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Checklist: Refresh All | filters labelled | totals cross-matched\nDefinitions sheet | no #REF | one-page print preview",
          explanation: p(
            "فحص منهجي قبل تسليم أي لوحة قرار.",
            "Methodical check before delivering any decision dashboard.",
          ),
          expectedOutput: "Dashboard verified consistent and printable",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير: لوحة جميلة بأرقام متناقضة",
            "Warning: beautiful dashboard, contradictory numbers",
          ),
          body: p(
            "تناسق المصدر والفلترة أهم من جمال التخطيط؛ رقم متناقض واحد يهدم ثقة اللوحة كلها.",
            "Source and filter consistency outrank layout beauty; one contradictory number destroys trust in the whole dashboard.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p("خطأ: بطاقة رقم منسوخ", "Mistake: pasted-number card"),
        body: p(
          "قيمة ثابتة تتخلف عن البيانات بصمت. اربط بخلية قياس دائمًا.",
          "A constant value silently lags data. Always link to a measure cell.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: عناصر بمصادر وفلاتر مختلفة",
          "Mistake: elements with differing sources/filters",
        ),
        body: p(
          "نصف لوحة يتحرك ونصف يثبت فيتناقض القرار. مصدر واحد ومقطّعات مربوطة.",
          "Half moves, half stays, decision contradicts itself. One source, connected slicers.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: KPI بلا تعريف مكتوب",
          "Mistake: KPI without written definition",
        ),
        body: p(
          "كل فريق يفسر الإيراد بطريقته فتتنازع اللوحة. ورقة تعريفات بمعادلات ومصادر.",
          "Each team interprets revenue its way and the dashboard is disputed. Definitions sheet with formulas and sources.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: بطاقة هامش", "Exercise: margin card"),
        prompt: p(
          "صمم بطاقة هامش: حالي 31.82% وسابق 30% وهدف 35%. اذكر عناصرها وقيم مقارنة.",
          "Design a margin card: current 31.82%, prior 30%, target 35%. State elements and comparison values.",
        ),
        requirements: [
          p(
            "قيمة وفرق نقاط ومسافة هدف.",
            "Value, point difference, target distance.",
          ),
        ],
        hint: p(
          "فرق نسب نقاط مئوية لا نسبة نمو.",
          "Percent difference is percentage points, not growth rate.",
        ),
        solution: {
          language: "excel",
          code: "Margin 31.82%\n+1.82 points vs prior 30%\n3.18 points below target 35%",
          explanation: p(
            "نقاط مئوية للفرق بين نسبتين لا قسمة نسبية.",
            "Percentage points for difference between percents, not relative division.",
          ),
        },
      },
      {
        title: p("تمرين: فحص لوحة", "Exercise: dashboard check"),
        prompt: p(
          "لوحة بطاقتها 13200 ومحورها 12500 بعد تحديث. اذكر فحصين وسببين محتملين.",
          "A dashboard card shows 13200, its pivot 12500 after refresh. Name two checks and likely causes.",
        ),
        requirements: [
          p(
            "فلتر مختلف أو مصدر/تعريف مختلف.",
            "Differing filter or source/definition.",
          ),
        ],
        hint: p(
          "حالة مقطّع وتعريف إيراد.",
          "Slicer state and revenue definition.",
        ),
        solution: {
          language: "excel",
          code: "Check slicer/filter state on each element\nCheck KPI definition: gross vs net of returns, source table",
          explanation: p(
            "تناقض أرقام غالبًا فلتر أو تعريف لا حساب.",
            "Number contradiction is usually filter or definition, not arithmetic.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "لوحة صفحة قرار بسؤال واحد وتسلسل بصري.",
        "Dashboard is a decision page with one question and hierarchy.",
      ),
      p(
        "بطاقة KPI قيمة ومقارنة وهدف وتعريف.",
        "KPI card: value, comparison, target, definition.",
      ),
      p(
        "بطاقات مرتبطة بقياسات لا أرقام منسوخة.",
        "Cards linked to measures, not pasted numbers.",
      ),
      p(
        "مصدر واحد ومقطّعات مربوطة لكل اللوحة.",
        "One source and connected slicers for the whole dashboard.",
      ),
      p(
        "فحص تسليم: تحديث وفلاتر ومطابقة وتعريفات وطباعة.",
        "Delivery check: refresh, filters, matching, definitions, print.",
      ),
    ],
    glossary: [
      [
        "KPI",
        "مؤشر أداء رئيسي بتعريف وهدف.",
        "Key performance indicator with definition and target.",
      ],
      [
        "Dashboard",
        "صفحة قرار ببطاقات ورسوم ومقطّعات.",
        "Decision page with cards, charts, slicers.",
      ],
      [
        "As-of date",
        "تاريخ قطع بيانات اللوحة.",
        "Dashboard data cut-off date.",
      ],
      [
        "Definitions sheet",
        "ورقة معادلات KPI ومصادرها.",
        "Sheet of KPI formulas and sources.",
      ],
    ],
    code: "KPI: 13,200 | +20% vs 11,000 | 94.29% of 14,000 target\nCards linked to measure cells",
    quiz: [
      {
        question: p(
          "بطاقة إيراد بقيت 13200 بعد إضافة مبيعات وتحديث المحور. الأرجح؟",
          "Revenue card stayed 13200 after adding sales and refreshing pivot. Likely?",
        ),
        options: [
          p("المحور أسرع", "Pivot is faster"),
          p("التنسيق يجمّد القيمة", "Formatting freezes value"),
          p(
            "البطاقة رقم منسوخ لا مرتبطة بخلية قياس",
            "Card is a pasted number, not linked to a measure cell",
          ),
          p("الهدف تغير", "Target changed"),
        ],
        answer: 2,
        explanation: p(
          "الربط الحي وحده يحدث البطاقة مع البيانات.",
          "Only a live link updates the card with data.",
        ),
      },
      {
        question: p(
          "هامش من 30% إلى 31.82% في بطاقة. صياغة مقارنة صحيحة؟",
          "Margin from 30% to 31.82% on a card. Correct comparison wording?",
        ),
        options: [
          p("+1.82% نموًا", " +1.82% growth"),
          p("+6.07 نقطة", " +6.07 points"),
          p("لا مقارنة ممكنة", "No comparison possible"),
          p("+1.82 نقطة مئوية", " +1.82 percentage points"),
        ],
        answer: 3,
        explanation: p(
          "فرق نسبتين نقاط مئوية.",
          "Difference of percents is percentage points.",
        ),
      },
      {
        question: p(
          "نصف لوحة استجاب لمقطّع منطقة ونصفها لم يستجب. الخطر والإصلاح؟",
          "Half a dashboard responded to a region slicer, half did not. Danger and fix?",
        ),
        options: [
          p(
            "أرقام متناقضة؛ ربط مقطّع بكل المحاور بمصدر واحد",
            "Contradictory numbers; connect slicer to all pivots, one source",
          ),
          p("جمال أقل فقط", "Only less beauty"),
          p("بطء طباعة", "Slow printing"),
          p("لا خطر", "No danger"),
        ],
        answer: 0,
        explanation: p(
          "تناسق فلترة شرط ثقة لوحة.",
          "Filter consistency gates dashboard trust.",
        ),
      },
      {
        question: p(
          "مدير سأل تعريف إيراد اللوحة: إجمالي أم صافي مرتجعات؟ وقاية تصميمية؟",
          "Manager asks dashboard revenue definition: gross or net of returns? Design prevention?",
        ),
        options: [
          p("عنوان أكبر", "Bigger title"),
          p(
            "ورقة تعريفات بمعادلة KPI ومصدر وتاريخ قطع",
            "Definitions sheet with KPI formula, source, as-of",
          ),
          p("لون أخضر", "Green colour"),
          p("حذف البطاقة", "Delete the card"),
        ],
        answer: 1,
        explanation: p(
          "تعريف مكتوب يمنع نزاع تفسير الأرقام.",
          "Written definition prevents number-interpretation disputes.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-automation-macros-vba-intro",
    title: p(
      "أتمتة بمدخل صادق: ماكرو (Macro) وVBA وحدودهما وأمنهما",
      "Automation intro, honestly: macros, VBA, their limits and security",
    ),
    summary: p(
      "تسجيل ماكرو لتنسيق تقرير متكرر وقراءة VBA الناتج وتعديله بحذر، مع حدود صريحة: أمن ماكرو وخطر ملفات غريبة وبدائل Power Query وOffice Scripts.",
      "Recording a macro for repeated report formatting and reading/editing the resulting VBA carefully, with explicit limits: macro security, foreign-file danger, and Power Query/Office Scripts alternatives.",
    ),
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/office/vba/api/overview/excel",
    prerequisites: [
      p(
        "لوحات وتقارير من الدرس السابق؛ لا برمجة سابقة مطلوبة.",
        "Dashboards and reports from the previous lesson; no prior programming required.",
      ),
    ],
    objectives: [
      p(
        "تفعيل تبويب Developer وتسجيل ماكرو تنسيق بسيط.",
        "Enable the Developer tab and record a simple formatting macro.",
      ),
      p(
        "قراءة VBA المسجل وفهم كائنات Range وWorksheet.",
        "Read recorded VBA and understand Range and Worksheet objects.",
      ),
      p(
        "تشغيل ماكرو بزر وحفظ مصنف ماكرو .xlsm بوعي.",
        "Run a macro from a button and save a macro workbook .xlsm awarely.",
      ),
      p(
        "تطبيق أمن ماكرو: لا تفعيل لملفات غريبة المصدر أبدًا.",
        "Apply macro security: never enable macros in files of unknown origin.",
      ),
      p(
        "اختيار بديل أحدث: Power Query أو Office Scripts حسب المهمة.",
        "Choose a modern alternative: Power Query or Office Scripts by task.",
      ),
    ],
    explanation: [
      p(
        "الماكرو (Macro) تسجيل أفعالك في Excel يتحول شيفرة VBA (Visual Basic for Applications) تعيد تنفيذها بضغطة. فعّل تبويب Developer من File > Options > Customize Ribbon. سجّل تنسيق تقرير شهري متكرر: عناوين عريضة وتجميد صفوف وفلتر وطباعة، ثم شغّله على تقرير الشهر القادم.",
        "A macro records your Excel actions into VBA code replayed at a click. Enable the Developer tab via File > Options > Customize Ribbon. Record repeated monthly report formatting—bold headers, freeze panes, filter, print setup—then run it on next month's report.",
      ),
      p(
        "VBA المسجل مطوّل ومحدد بخلايا التسجيل؛ قراءته تعلمك كائنات: Worksheet ورقة وRange نطاق وValue قيمة. تعديل حذر: استبدال نطاق ثابت بآخر صف ديناميكي مثل Cells(Rows.Count,1).End(xlUp).Row. ماكرو بلا معالجة خطأ ينكسر عند أول بنية مختلفة؛ اختبره على نسخة لا أصل.",
        "Recorded VBA is verbose and bound to recording cells; reading it teaches objects: Worksheet, Range, Value. Careful editing: replace a fixed range with dynamic last row like Cells(Rows.Count,1).End(xlUp).Row. A macro without error handling breaks on the first different structure; test on a copy, never the original.",
      ),
      p(
        "حدود وأمن بصراحة: ملف ماكرو يحفظ .xlsm ويحذر Excel عند فتحه لأن VBA شيفرة كاملة الصلاحية قد تحذف وترسل وتثبت؛ لا تفعّل ماكرو ملف غريب المصدر أبدًا مهما ادعى فاتورة عاجلة. VBA لا يعمل في Excel للويب ولا Google Sheets (Apps Script لغتها) ويعمل جزئيًا في LibreOffice Basic. مهام تنظيف ودمج مكانها Power Query أأمن وأوضح، وأتمتة ويب حديثة مكانها Office Scripts بـ TypeScript في Microsoft 365.",
        "Limits and security honestly: a macro file saves as .xlsm and Excel warns on open because VBA is full-power code that can delete, send, and install; never enable macros in a file of unknown origin however urgent its claimed invoice. VBA does not run in Excel for the web or Google Sheets (Apps Script is its language) and partially in LibreOffice Basic. Cleaning/merging belongs in safer, clearer Power Query; modern web automation belongs in Office Scripts with TypeScript in Microsoft 365.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — تسجيل تنسيق تقرير",
          "Start here: an easy example first — record report formatting",
        ),
        paragraphs: [
          p(
            "تقرير خام بعناوين في الصف الأول. (1) Developer > Record Macro وسمّه FormatReport. (2) حدّد الصف الأول واجعله عريضًا، وفعّل Filter، وجمّد الصفوف من View > Freeze Top Row. (3) Developer > Stop Recording. (4) افتح Visual Basic لترى شيفرة VBA المسجلة. (5) على نسخة تقرير جديد شغّل Developer > Macros > FormatReport فيتكرر التنسيق فورًا.",
            "Raw report with headers in row one. (1) Developer > Record Macro, name FormatReport. (2) Select row one, bold it, enable Filter, freeze via View > Freeze Top Row. (3) Developer > Stop Recording. (4) Open Visual Basic to see recorded VBA. (5) On a copy of a new report run Developer > Macros > FormatReport; formatting repeats instantly.",
          ),
          p(
            "احفظ بصيغة Excel Macro-Enabled Workbook ‏(.xlsm) وإلا حذفت الماكرو عند الحفظ بصيغة .xlsx. وثّق في ورقة ReadMe ما يفعله الماكرو ومتى يشغّل ومن كتبه.",
            "Save as Excel Macro-Enabled Workbook (.xlsm) or the macro is deleted saving as .xlsx. Document in a ReadMe sheet what the macro does, when to run it, and who wrote it.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Developer > Record Macro: FormatReport\nBold row 1, Filter on, Freeze Top Row, Stop\nRun on copy: Developer > Macros > FormatReport\nSave as .xlsm",
          explanation: p(
            "تسجيل أفعال تنسيق وإعادة تشغيلها على تقرير جديد.",
            "Recording formatting actions and replaying on a new report.",
          ),
          expectedOutput: "New report formatted in one run",
        },
        table: {
          title: p(
            "قرار: أي أتمتة لأي مهمة؟",
            "Decision: which automation for which task?",
          ),
          headers: [
            p("المهمة", "Task"),
            p("الأداة", "Tool"),
            p("السبب", "Reason"),
          ],
          rows: [
            [
              p("تنظيف ودمج متكرر", "Repeated clean and merge"),
              p("Power Query", "خطوات موثقة بلا شيفرة خطرة"),
            ],
            [
              p("تنسيق وطباعة تقرير سطح مكتب", "Desktop report format/print"),
              p("Macro/VBA", "تحكم كامل بواجهة Excel"),
            ],
            [
              p("أتمتة Excel للويب حديثة", "Modern Excel-web automation"),
              p("Office Scripts", "TypeScript في Microsoft 365"),
            ],
            [
              p("Google Sheets", "Google Sheets"),
              p("Apps Script", "لغة Sheets الأصلية لا VBA"),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p("نصيحة: اختبر على نسخة", "Tip: test on a copy"),
          body: p(
            "ماكرو يعدل آلاف الصفوف بلا تراجع سهل؛ نسخة احتياطية قبل كل تشغيل أول على بيانات جديدة.",
            "A macro editing thousands of rows has no easy undo; back up before every first run on new data.",
          ),
        },
      },
      {
        title: p(
          "قراءة VBA وتعديل نطاق ديناميكي",
          "Reading VBA and dynamic-range editing",
        ),
        paragraphs: [
          p(
            'شيفرة مسجلة مثل Range("A1:D1").Font.Bold = True تعني نطاق العناوين عريضًا. إن صار التقرير خمسة أعمدة كسر النطاق الثابت التنسيق. تعديل: lastCol = Cells(1, Columns.Count).End(xlToLeft).Column ثم Range(Cells(1,1), Cells(1,lastCol)) فيتكيف مع عرض التقرير. كل تعديل يختبر على نسخة ببنية مختلفة عمدًا.',
            'Recorded code like Range("A1:D1").Font.Bold = True bolds the header range. If the report becomes five columns, the fixed range breaks formatting. Edit: lastCol = Cells(1, Columns.Count).End(xlToLeft).Column then Range(Cells(1,1), Cells(1,lastCol)) adapts to report width. Every edit is tested on a deliberately different-structured copy.',
          ),
          p(
            "زر تشغيل من Developer > Insert > Button يربط الماكرو بضغطة لغير التقنيين، مع تسمية فعل واضحة «تنسيق التقرير» لا «زر1». أخفِ أوراق حساب وسيطة بحذر موثق لا سرية وهمية.",
            "A run button via Developer > Insert > Button binds the macro to one click for non-technical users, labelled with a clear verb 'Format Report' not 'Button1'. Hide helper sheets with documented care, not illusory secrecy.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            'Range("A1:D1").Font.Bold = True   (recorded, fixed)\nlastCol = Cells(1, Columns.Count).End(xlToLeft).Column  (dynamic)',
          explanation: p(
            "نطاق ثابت مسجل مقابل آخر عمود ديناميكي.",
            "Fixed recorded range vs dynamic last column.",
          ),
          expectedOutput: "Macro adapts to report width",
        },
        callout: {
          kind: "warning",
          title: p(
            "تحذير أمني: ماكرو غريب المصدر",
            "Security warning: unknown-origin macro",
          ),
          body: p(
            "رسالة «فعّل المحتوى لعرض الفاتورة» من مرسل غريب أشهر بوابات البرمجيات الخبيثة؛ لا تفعّل أبدًا وتحقق بقناة ثانية.",
            "'Enable content to view the invoice' from a stranger is a classic malware gate; never enable, verify via a second channel.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: p(
          "خطأ: تفعيل ماكرو ملف غريب",
          "Mistake: enabling an unknown file's macro",
        ),
        body: p(
          "VBA صلاحية كاملة على جهازك؛ فاتورة عاجلة غريبة فخ كلاسيكي.",
          "VBA has full power on your machine; an urgent stranger invoice is a classic trap.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: حفظ .xlsx يمحو الماكرو",
          "Mistake: saving .xlsx erases the macro",
        ),
        body: p(
          "صيغة بلا ماكرو تحذف الشيفرة عند الحفظ. .xlsm للماكرو موثقًا.",
          "Macro-free format deletes code on save. .xlsm for documented macros.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: ماكرو لنطاق ثابت على بيانات نامية",
          "Mistake: fixed-range macro on growing data",
        ),
        body: p(
          "صفوف جديدة خارج نطاق التسجيل تُهمل صامتًا. نطاقات ديناميكية واختبار بنية مختلفة.",
          "New rows outside the recorded range are silently skipped. Dynamic ranges and varied-structure tests.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: اختيار أتمتة", "Exercise: choose automation"),
        prompt: p(
          "اختر أداة: دمج ملفات مبيعات شهرية وتنظيفها، تنسيق تقرير سطح مكتب وطباعته، أتمتة مصنف Excel للويب لفريق Microsoft 365.",
          "Choose tools: merging/cleaning monthly sales files, formatting/printing a desktop report, automating an Excel-web workbook for a Microsoft 365 team.",
        ),
        requirements: [p("أداة لكل مهمة بسبب.", "Tool per task with reason.")],
        hint: p(
          "Power Query وVBA وOffice Scripts.",
          "Power Query, VBA, Office Scripts.",
        ),
        solution: {
          language: "excel",
          code: "Merge/clean: Power Query (documented steps)\nDesktop format/print: Macro/VBA\nExcel web: Office Scripts (TypeScript)",
          explanation: p(
            "كل مهمة لأداتها الآمنة المناسبة لبيئتها.",
            "Each task to its safe tool for its environment.",
          ),
        },
      },
      {
        title: p(
          "تمرين: رسالة ماكرو مشبوهة",
          "Exercise: suspicious macro message",
        ),
        prompt: p(
          "وصلتك فاتورة .xlsm من مرسل لا تعرفه تطلب تفعيل المحتوى لعرض المبلغ. تصرفك المهني؟",
          "An .xlsm invoice from an unknown sender asks to enable content to view the amount. Professional action?",
        ),
        requirements: [
          p(
            "رفض تفعيل وتحقق بقناة ثانية.",
            "Refuse enabling; verify via second channel.",
          ),
        ],
        hint: p("VBA صلاحية كاملة.", "VBA has full power."),
        solution: {
          language: "excel",
          code: "Do not enable macros; do not open if unexpected\nVerify sender via known channel; report to IT/security",
          explanation: p(
            "عجلة الفاتورة أسلوب ضغط لا دليل شرعية.",
            "Invoice urgency is pressure tactic, not legitimacy evidence.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "ماكرو تسجيل أفعال يتحول VBA يعاد تشغيله.",
        "A macro records actions into replayable VBA.",
      ),
      p(
        "ملف ماكرو .xlsm موثق ومختبر على نسخة.",
        "Macro file .xlsm, documented, tested on a copy.",
      ),
      p(
        "لا تفعيل ماكرو غريب المصدر أبدًا.",
        "Never enable unknown-origin macros.",
      ),
      p(
        "تنظيف ودمج مكانه Power Query أأمن.",
        "Cleaning/merging belongs in safer Power Query.",
      ),
      p(
        "VBA سطح مكتب؛ ويب Office Scripts وSheets Apps Script.",
        "VBA is desktop; web Office Scripts, Sheets Apps Script.",
      ),
    ],
    glossary: [
      [
        "Macro",
        "أفعال مسجلة تعاد بضغطة.",
        "Recorded actions replayed at a click.",
      ],
      [
        "VBA",
        "لغة أتمتة Excel سطح المكتب.",
        "Desktop Excel automation language.",
      ],
      [
        "Office Scripts",
        "أتمتة Excel للويب بـ TypeScript.",
        "Excel-web automation in TypeScript.",
      ],
      [
        ".xlsm",
        "صيغة مصنف بماكرو محذر أمنيًا.",
        "Macro workbook format with security warning.",
      ],
    ],
    code: 'Sub FormatReport()\n  Range("A1:D1").Font.Bold = True\nEnd Sub',
    quiz: [
      {
        question: p(
          "فاتورة .xlsm غريبة تطلب Enable Content لعرض مبلغها. التصرف؟",
          "A stranger .xlsm invoice asks Enable Content to view its amount. Action?",
        ),
        options: [
          p("فعّل لترى المبلغ", "Enable to see the amount"),
          p("فعّل إن بدا الشعار صحيحًا", "Enable if logo looks right"),
          p("أعد إرسالها لزملائك", "Forward to colleagues"),
          p(
            "لا تفعّل؛ تحقق بقناة ثانية وأبلغ الأمن",
            "Do not enable; verify via second channel, report security",
          ),
        ],
        answer: 3,
        explanation: p(
          "ماكرو غريب بوابة برمجيات خبيثة كلاسيكية.",
          "Unknown macros are a classic malware gate.",
        ),
      },
      {
        question: p(
          "دمج وتنظيف ملفات شهرية متكرر بأمان وتوثيق. الأداة؟",
          "Repeated monthly file merge/clean safely and documented. Tool?",
        ),
        options: [
          p("Power Query بخطوات مسجلة", "Power Query recorded steps"),
          p("VBA طويل غير موثق", "Long undocumented VBA"),
          p("تنظيف يدوي", "Manual cleaning"),
          p("تلوين خلايا", "Cell colouring"),
        ],
        answer: 0,
        explanation: p(
          "خطوات موثقة تعاد بلا شيفرة خطرة.",
          "Documented steps replay without dangerous code.",
        ),
      },
      {
        question: p(
          "ماكرو اختفى بعد حفظ المصنف. السبب الأرجح؟",
          "Macro vanished after saving the workbook. Likely cause?",
        ),
        options: [
          p("الماكرو انتهت صلاحيته", "Macro expired"),
          p(
            "حُفظ .xlsx فحذف الماكرو؛ يلزم .xlsm",
            "Saved as .xlsx deleting macro; .xlsm required",
          ),
          p("التنسيق أخفاه", "Formatting hid it"),
          p("الملف كبير", "File too large"),
        ],
        answer: 1,
        explanation: p(
          "صيغة بلا ماكرو تمحو الشيفرة.",
          "Macro-free format erases code.",
        ),
      },
      {
        question: p(
          "فريق Microsoft 365 يريد أتمتة مصنف Excel للويب. الأداة الحديثة؟",
          "Microsoft 365 team wants Excel-web workbook automation. Modern tool?",
        ),
        options: [
          p("VBA سطح مكتب", "Desktop VBA"),
          p("Apps Script", "Apps Script"),
          p("Office Scripts بـ TypeScript", "Office Scripts in TypeScript"),
          p("ماكرو مسجل ورقي", "Paper-recorded macro"),
        ],
        answer: 2,
        explanation: p(
          "VBA لا يعمل على الويب؛ Office Scripts بديله الحديث.",
          "VBA does not run on web; Office Scripts is its modern counterpart.",
        ),
      },
    ],
  }),
  lesson({
    slug: "excel-capstone-business-dashboard",
    title: p(
      "المشروع الختامي (Capstone): لوحة أعمال كاملة من ملفات خام إلى قرار",
      "Capstone: a complete business dashboard from raw files to decision",
    ),
    summary: p(
      "مشروع تخرج الكورس: ملفات مبيعات شهرية فوضوية تتحول بخط Power Query ونموذج علاقات وقياسات DAX ولوحة KPI تفاعلية إلى توصية عمل موثقة بسلّم تقييم 100 نقطة.",
      "Course capstone: messy monthly sales files become, via Power Query pipeline, relationship model, DAX measures, and interactive KPI dashboard, a documented business recommendation with a 100-point rubric.",
    ),
    duration: "75 دقيقة",
    source: "https://learn.microsoft.com/en-us/training/browse/?products=excel",
    prerequisites: [
      p(
        "كل وحدات الكورس: صيغ وجداول ومحاور وPower Query ونموذج وDAX ولوحات.",
        "All course units: formulas, tables, pivots, Power Query, model, DAX, dashboards.",
      ),
    ],
    objectives: [
      p(
        "تخطيط مشروع من سؤال عمل ومصادر وتعريفات KPI قبل البناء.",
        "Plan a project from business question, sources, and KPI definitions before building.",
      ),
      p(
        "بناء خط تنظيف ودمج Power Query قابل للتحديث الشهري.",
        "Build a Power Query clean/merge pipeline refreshable monthly.",
      ),
      p(
        "نمذجة علاقات وقياسات DAX لإيراد وهامش ونمو وحصة.",
        "Model relationships and DAX measures for revenue, margin, growth, share.",
      ),
      p(
        "تسليم لوحة KPI تفاعلية بمقطّعات وسرد توصية.",
        "Deliver an interactive KPI dashboard with slicers and a recommendation narrative.",
      ),
      p(
        "تدقيق ذاتي بسلّم 100 نقطة ومطابقة إجماليات بمصادرها.",
        "Self-audit with a 100-point rubric and totals matched to sources.",
      ),
    ],
    explanation: [
      p(
        "المشروع: شركة تجارة تريد معرفة أين ينمو الإيراد وأين يتسرب الهامش لتقرر توزيع ميزانية تسويق الربع القادم. المصادر: ملفات مبيعات شهرية CSV بمدن فوضوية وحالات مختلطة، وجدول منتجات بفئات وتكلفة، وجدول عملاء بشرائح. التسليم مصنف واحد: لوحة قرار، تعريفات، نموذج، واستعلامات قابلة لتحديث الشهر القادم.",
        "The project: a trading company wants where revenue grows and margin leaks to decide next quarter's marketing budget. Sources: monthly sales CSVs with messy cities and mixed statuses, a products table with categories and cost, a customers table with segments. Deliverable: one workbook—decision dashboard, definitions, model, and queries refreshable next month.",
      ),
      p(
        "خط البناء: Power Query يستورد مجلد الأشهر وينظف مدينة وحالة وأنواعًا ويكشف يتامى منتجات، ثم يحمل لنموذج علاقات وقائع وأبعاد، فقياسات DAX إيراد وهامش ونمو وحصة، فمحاور ورسوم ومقطّعات في لوحة بسؤال وتوصية. كل رقم في اللوحة يتتبع لمصدره وتعريفه.",
        "Build pipeline: Power Query imports the months folder, cleans city/status/types, exposes product orphans, loads to a fact/dimension relationship model; DAX measures revenue, margin, growth, share; pivots, charts, and slicers on a dashboard with question and recommendation. Every dashboard number traces to its source and definition.",
      ),
      p(
        "سلّم التقييم 100: سؤال وتعريفات 15، خط تنظيف ودمج موثق 20، نموذج علاقات سليم مفاتيح 15، قياسات DAX صحيحة سياق 20، لوحة وسرد توصية 20، تدقيق وتوثيق وتحديث مجرب 10. مشروع بلا مطابقة إجماليات بمصادرها لا يتجاوز 60 مهما جمُل.",
        "Rubric 100: question and definitions 15, documented clean/merge pipeline 20, sound-key relationship model 15, context-correct DAX measures 20, dashboard and recommendation narrative 20, audit/documentation/tested refresh 10. A project without totals matched to sources caps at 60 however beautiful.",
      ),
    ],
    sections: [
      {
        title: p(
          "ابدأ من هنا: مثال سهل أولًا — هيكل المشروع وأرقام مرجعية",
          "Start here: an easy example first — project structure and reference numbers",
        ),
        paragraphs: [
          p(
            "قبل البناء اكتب موجزًا: القرار توزيع ميزانية تسويق، KPI إيراد صافي مدفوع وهامش ونمو شهري وحصة منطقة، فترة 2026 وتاريخ قطع. أرقام مرجعية للتحقق من بيانات تدريب الكورس: إيراد كلي 13200 شماله 9000 بحصة 68.18% وجنوبه 4200، هامش كلي 31.82% من تكلفة 9000، نمو من 11000 إلى 13200 بنسبة 20%. أي لوحة لا تطابق مرجعياتها عند نفس الفلاتر فيها خلل يبحث عنه قبل التجميل.",
            "Before building write a brief: decision is marketing budget allocation; KPIs net paid revenue, margin, monthly growth, region share; period 2026 with as-of date. Reference numbers to verify course training data: total revenue 13200, North 9000 share 68.18%, South 4200, total margin 31.82% from cost 9000, growth 11000 to 13200 at 20%. A dashboard not matching its references under the same filters has a defect to find before beautifying.",
          ),
          p(
            "هيكل مصنف: Dashboard للعرض، Definitions للتعريفات، Calc للمحاور الوسيطة، ReadMe لخطوات التحديث الشهري، ونموذج بيانات خلف الكواليس. خام لا يعدل، وكل تحويل في Power Query موثق الخطوات.",
            "Workbook structure: Dashboard for display, Definitions, Calc for helper pivots, ReadMe for monthly refresh steps, and the data model behind the scenes. Raw untouched; every transformation documented in Power Query steps.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Brief: budget decision | KPIs revenue, margin, growth, share\nReference: total 13200, North 9000 (68.18%), margin 31.82%, growth 20%",
          explanation: p(
            "موجز وأرقام مرجعية قبل أي بناء.",
            "Brief and reference numbers before any building.",
          ),
          expectedOutput: "Reference totals fixed for verification",
        },
        table: {
          title: p(
            "سلّم تقييم المشروع الختامي (100 نقطة)",
            "Capstone rubric (100 points)",
          ),
          headers: [
            p("المعيار", "Criterion"),
            p("النقاط", "Points"),
            p("دليل الإتقان", "Mastery evidence"),
          ],
          rows: [
            [
              p(
                "سؤال عمل وتعريفات KPI",
                "Business question and KPI definitions",
              ),
              p("15", "15"),
              p(
                "موجز ومعادلات ومصادر وتاريخ قطع",
                "Brief, formulas, sources, as-of",
              ),
            ],
            [
              p(
                "خط Power Query تنظيف ودمج",
                "Power Query clean/merge pipeline",
              ),
              p("20", "20"),
              p(
                "خطوات موثقة وتحديث مجرب بملف جديد",
                "Documented steps, refresh tested with new file",
              ),
            ],
            [
              p("نموذج علاقات ومفاتيح", "Relationship model and keys"),
              p("15", "15"),
              p(
                "وقائع وأبعاد بلا يتامى مخفية",
                "Facts/dimensions, no hidden orphans",
              ),
            ],
            [
              p("قياسات DAX سياقية", "Contextual DAX measures"),
              p("20", "20"),
              p(
                "هامش وحصة ونمو صحيحة إجماليًا",
                "Margin/share/growth correct in total",
              ),
            ],
            [
              p("لوحة وسرد توصية", "Dashboard and recommendation"),
              p("20", "20"),
              p(
                "قرار مدعوم بأرقام ومخاطر مذكورة",
                "Decision backed by numbers, risks stated",
              ),
            ],
            [
              p("تدقيق وتوثيق", "Audit and documentation"),
              p("10", "10"),
              p(
                "مطابقة إجماليات وReadMe تحديث",
                "Totals matched, refresh ReadMe",
              ),
            ],
          ],
        },
        callout: {
          kind: "tip",
          title: p(
            "نصيحة: حدّث بملف شهر وهمي",
            "Tip: refresh with a dummy month file",
          ),
          body: p(
            "قبل التسليم أضف ملف شهر تجريبي صغير وحدّث؛ لوحة لا تنجو من بيانات جديدة نموذج عرض لا نظام.",
            "Before delivery add a small dummy month file and refresh; a dashboard not surviving new data is a demo, not a system.",
          ),
        },
      },
      {
        title: p(
          "سرد توصية وتدقيق نهائي",
          "Recommendation narrative and final audit",
        ),
        paragraphs: [
          p(
            "توصية نموذجية من أرقامنا: الشمال 68.18% من الإيراد بهامش 33.33% أعلى من الجنوب 28.57%، والنمو الكلي 20%؛ توصية مشروطة: زيادة استثمار شمالي مدروس مع تجربة جنوبية صغيرة لرفع هامشه قبل توسع، ومراقبة يتامى منتجات وحالة مدفوع فقط في تعريف الإيراد. توصية بلا مخاطر وشروط إعلان لا تحليل.",
            "Model recommendation from our numbers: North is 68.18% of revenue at 33.33% margin above South's 28.57%, total growth 20%; conditional recommendation: measured North investment increase with a small South experiment to lift its margin before scaling, monitoring product orphans and paid-only revenue definition. A recommendation without risks and conditions is advertising, not analysis.",
          ),
          p(
            "تدقيق أخير: إجمالي لوحة يساوي SUM مصدر مدفوع، حصة مناطق تجمع 100%، هامش كلي من مجاميع لا متوسط نسب، فلاتر معلنة، Refresh بملف جديد ناجح، تعريفات مقروءة، وطباعة صفحة واحدة. عندها المشروع نظام قرار يعيش بعدك لا لقطة جميلة.",
            "Final audit: dashboard total equals source paid SUM, region shares sum to 100%, total margin from sums not ratio average, filters declared, refresh with new file succeeds, definitions readable, one-page print. Then the project is a decision system living beyond you, not a beautiful snapshot.",
          ),
        ],
        code: {
          language: "excel",
          snippet:
            "Recommendation: invest North (68.18%, margin 33.33%)\nSouth experiment first (margin 28.57%); risks stated\nAudit: totals matched, shares 100%, refresh tested",
          explanation: p(
            "توصية مشروطة بأرقام وتدقيق إغلاق كامل.",
            "Conditional recommendation with numbers and full closing audit.",
          ),
          expectedOutput: "Decision-ready capstone",
        },
        callout: {
          kind: "warning",
          title: p("تحذير: جمال قبل مطابقة", "Warning: beauty before matching"),
          body: p(
            "لوحة لا تطابق إجماليات مصدرها فاشلة مهما أبهرت؛ المطابقة بوابة قبل أي تنسيق أخير.",
            "A dashboard not matching source totals fails however dazzling; matching gates before final formatting.",
          ),
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: p(
          "خطأ: بناء قبل موجز وتعريفات",
          "Mistake: building before brief and definitions",
        ),
        body: p(
          "رسوم بلا قرار وتعريف تتكاثر وتتنازع. موجز أولًا دائمًا.",
          "Charts without decision and definition multiply and dispute. Brief first, always.",
        ),
      },
      {
        kind: "warning",
        title: p(
          "خطأ: تسليم بلا تجربة تحديث",
          "Mistake: delivery without refresh test",
        ),
        body: p(
          "نظام ينهار بملف الشهر القادم عبء لا أصل. ملف وهمي وRefresh قبل التسليم.",
          "A system collapsing on next month's file is a liability, not an asset. Dummy file and Refresh before delivery.",
        ),
      },
      {
        kind: "security",
        title: p(
          "خطأ: توصية بلا مخاطر وشروط",
          "Mistake: recommendation without risks/conditions",
        ),
        body: p(
          "يقين زائف يضلل ميزانية حقيقية. شروط ومخاطر ومراقبة جزء من التوصية.",
          "False certainty misleads a real budget. Conditions, risks, and monitoring are part of the recommendation.",
        ),
      },
    ],
    exercises: [
      {
        title: p("تمرين: تحقق مرجعي", "Exercise: reference verification"),
        prompt: p(
          "لوحتك أظهرت إيرادًا 12500 ومرجع مصدر مدفوع 13200. اذكر ثلاثة فحوص مرتبة بالأرجحية.",
          "Your dashboard shows revenue 12500, paid source reference 13200. State three checks ordered by likelihood.",
        ),
        requirements: [
          p("فلتر حالة ويتامى وتعريف.", "Status filter, orphans, definition."),
        ],
        hint: p(
          "مدفوع فقط؟ يتامى محذوفة؟ إجمالي أم صافي؟",
          "Paid only? Orphans dropped? Gross or net?",
        ),
        solution: {
          language: "excel",
          code: "1) Slicer/status filter state vs reference definition\n2) Inner merge dropped orphan orders (700 gap)\n3) KPI definition gross vs net of returns",
          explanation: p(
            "فجوة 700 تبحث في فلتر ويتامى وتعريف قبل صيغ.",
            "A 700 gap is hunted in filter, orphans, definition before formulas.",
          ),
        },
      },
      {
        title: p("تمرين: تقييم ذاتي", "Exercise: self-assessment"),
        prompt: p(
          "قيّم مشروعك بسلّم 100 واذكر أضعف معيار وخطة رفعه قبل التسليم.",
          "Score your project on the 100 rubric; name the weakest criterion and a plan to raise it before delivery.",
        ),
        requirements: [
          p(
            "درجات معايير ستة ودليل لكل.",
            "Six criterion scores with evidence each.",
          ),
        ],
        hint: p(
          "دليل لا انطباع: ملف تحديث مجرب ومطابقة أرقام.",
          "Evidence not impression: tested refresh file, matched numbers.",
        ),
        solution: {
          language: "excel",
          code: "Score each: question 15, pipeline 20, model 15, DAX 20, dashboard 20, audit 10\nWeakest criterion + concrete fix + retest evidence",
          explanation: p(
            "تقييم بدليل يكشف أين تستثمر ساعة أخيرة.",
            "Evidence-based scoring shows where the last hour invests.",
          ),
        },
      },
    ],
    takeaways: [
      p(
        "مشروع يبدأ بموجز قرار وتعريفات لا رسوم.",
        "A project starts with decision brief and definitions, not charts.",
      ),
      p(
        "خط Power Query ونموذج وDAX ولوحة سلسلة واحدة متتبعة.",
        "Power Query, model, DAX, dashboard: one traceable chain.",
      ),
      p(
        "أرقام مرجعية ومطابقة إجماليات بوابة جودة.",
        "Reference numbers and total matching gate quality.",
      ),
      p(
        "توصية مشروطة بمخاطر وشروط ومراقبة.",
        "Conditional recommendation with risks, conditions, monitoring.",
      ),
      p(
        "تحديث مجرب بملف جديد قبل التسليم دائمًا.",
        "Tested refresh with a new file before delivery, always.",
      ),
    ],
    glossary: [
      [
        "Capstone",
        "مشروع ختامي جامع لمهارات الكورس.",
        "Final project integrating course skills.",
      ],
      [
        "Rubric",
        "سلّم تقييم بمعايير ونقاط معلنة.",
        "Assessment scale with declared criteria and points.",
      ],
      [
        "Reference total",
        "إجمالي مصدر مرجعي للمطابقة.",
        "Source total used for verification matching.",
      ],
      [
        "Recommendation",
        "توصية قرار مشروطة بأدلة ومخاطر.",
        "Decision recommendation conditioned on evidence and risks.",
      ],
    ],
    code: "Pipeline: Folder CSV -> Power Query -> Data Model -> DAX -> Dashboard\nReference: 13200 total, North 68.18%, margin 31.82%",
    quiz: [
      {
        question: p(
          "لوحة جميلة إجماليها لا يطابق مصدرها المدفوع. حكم سلّم التقييم؟",
          "Beautiful dashboard whose total does not match its paid source. Rubric verdict?",
        ),
        options: [
          p(
            "لا تتجاوز 60 حتى تطابق الإجماليات",
            "Caps at 60 until totals match",
          ),
          p("درجة كاملة لجمالها", "Full marks for beauty"),
          p("تقييم بالانطباع", "Judged by impression"),
          p("تخفى الفجوة بتنسيق", "Hide gap with formatting"),
        ],
        answer: 0,
        explanation: p(
          "مطابقة مصدر بوابة جودة قبل جمال.",
          "Source matching gates quality before beauty.",
        ),
      },
      {
        question: p(
          "قبل تسليم نظام شهري أهم اختبار عملي؟",
          "Before delivering a monthly system, the key practical test?",
        ),
        options: [
          p("تغيير ألوان اللوحة", "Change dashboard colours"),
          p(
            "إضافة ملف شهر جديد وRefresh ناجح بمطابقة",
            "Add new month file, successful Refresh with matching",
          ),
          p("تكبير الخط", "Enlarge font"),
          p("حذف ReadMe", "Delete ReadMe"),
        ],
        answer: 1,
        explanation: p(
          "نظام يعيش ببيانات جديدة لا لقطة عرض.",
          "A system living on new data, not a demo snapshot.",
        ),
      },
      {
        question: p(
          "توصية زيادة استثمار شمالي بلا ذكر هامش جنوبي ومخاطر يتامى. نقصها؟",
          "Recommendation to increase North investment without South margin or orphan risks. Its lack?",
        ),
        options: [
          p("عنوان أطول", "Longer title"),
          p("رسوم أكثر", "More charts"),
          p(
            "شروط ومخاطر ومراقبة تجعلها تحليلًا لا إعلانًا",
            "Conditions, risks, monitoring making it analysis not advertising",
          ),
          p("ألوان أزهى", "Brighter colours"),
        ],
        answer: 2,
        explanation: p(
          "توصية مهنية مشروطة ومراقبة.",
          "Professional recommendations are conditional and monitored.",
        ),
      },
      {
        question: p(
          "حصة مناطق في لوحة جمعت 97% لا 100%. دلالة؟",
          "Region shares on a dashboard sum to 97%, not 100%. Meaning?",
        ),
        options: [
          p("تقريب طبيعي دائمًا", "Always natural rounding"),
          p("النسب لا تجمع أبدًا", "Shares never sum"),
          p("المحور يحتاج لونًا", "Pivot needs colour"),
          p(
            "شريحة مخفية أو يتامى خارج تصنيف يبحث عنها",
            "Hidden slice or unclassified orphans to hunt",
          ),
        ],
        answer: 3,
        explanation: p(
          "حصص ناقصة إنذار تصنيف أو فلتر خفي.",
          "Missing share warns of classification or hidden filter.",
        ),
      },
    ],
  }),
];
