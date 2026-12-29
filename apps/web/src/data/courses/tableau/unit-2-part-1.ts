import type { CourseLesson } from "@/data/course-types";

export const tableauUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "tableau-calculated-fields-logic",
    titleAr:
      "الحقول المحسوبة ودوال المنطق (Calculated Fields & Logic): IF وCASE وربح وهامش بلا أخطاء قسمة",
    titleEn:
      "Calculated fields and logic functions: IF, CASE, profit and margin without division errors",
    summaryAr:
      "تنشئ حقولًا محسوبة حقيقية في Tableau: ربح وهامش وتصنيف أداء بـIF وCASE وIIF، تتعامل مع القسمة على صفر والقيم الفارغة، وتتحقق من كل صيغة بأرقام حرفية قبل وضعها في لوحة.",
    summaryEn:
      "Create real calculated fields in Tableau: profit, margin, and performance classes with IF, CASE, and IIF, handle division by zero and nulls, and verify every formula with literal numbers before it reaches a dashboard.",
    duration: "90 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_create.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "إنشاء حقل محسوب وتسميته وتنسيقه من محرر الصيغ.",
      "كتابة IF وELSEIF وCASE وIIF بمنطق متداخل مقروء.",
      "حساب ربح وهامش ربح وحماية القسمة على صفر بـZN وIF.",
      "التعامل مع NULL بـIFNULL وZN وفهم انتشار الفراغ.",
      "التحقق من صيغة بصفوف معلومة النتيجة قبل النشر.",
    ],
    objectivesEn: [
      "Create, name, and format a calculated field in the formula editor.",
      "Write IF, ELSEIF, CASE, and IIF with readable nested logic.",
      "Compute profit and margin, guarding division by zero with ZN and IF.",
      "Handle NULL with IFNULL and ZN, understanding null propagation.",
      "Verify a formula on known-result rows before publishing.",
    ],
    explanationAr: [
      "الحقل المحسوب (Calculated Field) عمود جديد تصنعه بصيغة من حقول موجودة: الربح يساوي المبيعات ناقص التكلفة، والهامش الربح على المبيعات. يظهر في جزء البيانات كحقل عادي تسحبه وتلونه وتفلتره، لكن تعريفه صيغة واحدة تُصلح في مكان واحد وتنعكس في كل رسم، بدل نسخ حساب في عشر لوحات.",
      "دوال المنطق تصنّف وتقرر: IF بفروع ELSEIF لتصنيف أداء متدرج، CASE لمطابقة فئات نصية نظيفة، IIF لاختيار ثنائي قصير. رتّب الشروط من الأخص إلى الأعم، فشرط «أكبر من صفر» قبل «أكبر من ألف» يبتلع الثاني ولا يصله أبدًا.",
      "الفراغ NULL والقسمة على صفر قاتلا الصيغ الصامتان: أي عملية مع NULL تعطي NULL غالبًا، وقسمة على صفر تعطي فراغًا أو خطأ بحسب السياق. احمِ المقام بـIF([Sales]=0,0,...) وعالج الفراغ بـZN للرقم وIFNULL للنص، ووثّق قرارك: صفر أم فراغ؟ كلاهما رسالة مختلفة للقارئ.",
    ],
    explanationEn: [
      "A calculated field is a new column you build by formula from existing fields: profit equals sales minus cost, margin is profit over sales. It appears in the Data pane like a normal field to drag, color, and filter, but its definition is one formula fixed in one place reflected in every chart, instead of copying math into ten dashboards.",
      "Logic functions classify and decide: IF with ELSEIF branches for graded performance classes, CASE for clean text-category matching, IIF for short binary choice. Order conditions most-specific first; 'greater than zero' before 'greater than thousand' swallows the second forever.",
      "NULL and division by zero are silent formula killers: operations with NULL usually yield NULL, and dividing by zero yields null or error by context. Guard denominators with IF([Sales]=0,0,...) and handle nulls with ZN for numbers and IFNULL for text, documenting your choice: zero or blank? Each sends readers a different message.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ربح وهامش وتصنيف",
          en: "Start here: easy example first—profit, margin, and class",
        },
        paragraphs: {
          ar: [
            "(1) صف منتج: Sales=1000 وCost=700. أنشئ Analysis ثم Create Calculated Field وسمّه Profit.",
            "(2) اكتب [Sales]-[Cost] وانقر OK؛ النتيجة 300. اسحبه للرسم وتحقق بنفسك.",
            "(3) حقل Margin: IF [Sales]=0 THEN 0 ELSE ([Sales]-[Cost])/[Sales] END؛ النتيجة 300/1000=0.3 نسّقها نسبة 30%.",
            "(4) حقل Class: IF [Margin]>=0.25 THEN 'Strong' ELSEIF [Margin]>=0.1 THEN 'Watch' ELSE 'Weak' END؛ منتجنا Strong.",
            "(5) جرّب Sales=0: الهامش 0 محمي لا خطأ، وغيّر Cost إلى 950: الربح 50 والهامش 5% والتصنيف Weak.",
          ],
          en: [
            "(1) Product row: Sales=1000, Cost=700. Choose Analysis then Create Calculated Field, name it Profit.",
            "(2) Write [Sales]-[Cost] and click OK; result 300. Drag it to a chart and verify yourself.",
            "(3) Margin field: IF [Sales]=0 THEN 0 ELSE ([Sales]-[Cost])/[Sales] END; result 300/1000=0.3, format as 30%.",
            "(4) Class field: IF [Margin]>=0.25 THEN 'Strong' ELSEIF [Margin]>=0.1 THEN 'Watch' ELSE 'Weak' END; our product is Strong.",
            "(5) Try Sales=0: margin protected at 0, no error; change Cost to 950: profit 50, margin 5%, class Weak.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Profit: [Sales] - [Cost]            -> 1000-700 = 300\nMargin: IF [Sales]=0 THEN 0 ELSE ([Sales]-[Cost])/[Sales] END -> 0.30 = 30%\nClass: IF [Margin]>=0.25 THEN 'Strong' ... -> Strong",
          explanation: {
            ar: "ثلاث صيغ متسلسلة: ربح ثم هامش محمي ثم تصنيف بعتبات.",
            en: "Three chained formulas: profit, guarded margin, threshold class.",
          },
          expectedOutput: "Profit=300، Margin=30%، Class=Strong",
        },
      },
      {
        title: {
          ar: "CASE وNULL وترتيب الشروط",
          en: "CASE, NULL, and condition order",
        },
        paragraphs: {
          ar: [
            "CASE أنظف لمطابقة فئات: CASE [Region] WHEN 'Cairo' THEN 'Capital' WHEN 'Giza' THEN 'Capital' ELSE 'Other' END. وIIF([Sales]>[Target],'Hit','Miss') اختيار ثنائي في سطر. اختر الصيغة الأقروأ لزميل سيصونها بعدك، لا الأقصر دائمًا.",
            "إذا كانت Cost فارغة فالربح NULL ويختفي المنتج من مجموع الربح بصمت. ZN([Cost]) يعامل الفراغ صفرًا فيظهر ربح كامل مضلل إن كان الفراغ يعني مجهولًا لا صفرًا. اسأل مالك البيانات: فراغك صفر أم مجهول؟ ثم اختر ZN أو إبقاء NULL مع تنبيه جودة.",
          ],
          en: [
            "CASE is cleaner for category matching: CASE [Region] WHEN 'Cairo' THEN 'Capital' WHEN 'Giza' THEN 'Capital' ELSE 'Other' END. IIF([Sales]>[Target],'Hit','Miss') is a one-line binary choice. Pick the formula most readable to the colleague maintaining it after you, not always the shortest.",
            "If Cost is null, profit is NULL and the product silently vanishes from profit totals. ZN([Cost]) treats null as zero, showing full misleading profit if null means unknown, not zero. Ask the data owner: is your blank zero or unknown? Then choose ZN or keep NULL with a quality flag.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "CASE [Region] WHEN 'Cairo' THEN 'Capital' WHEN 'Giza' THEN 'Capital' ELSE 'Other' END\nZN([Cost])  -- null cost becomes 0: use only if blank truly means zero",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "Cairo وGiza تصبحان Capital؛ ZN يحوّل الفراغ صفرًا بقرار موثق",
        },
        table: {
          title: {
            ar: "جدول قرار: أي دالة منطق؟",
            en: "Decision table: which logic function?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصنيف متدرج بعتبات رقمية",
                "IF / ELSEIF من الأخص للأعم",
                "فروع مرتبة بعتبات واضحة",
              ],
              cellsEn: [
                "Graded class by numeric thresholds",
                "IF / ELSEIF, specific to general",
                "Ordered branches, clear thresholds",
              ],
            },
            {
              cellsAr: [
                "مطابقة فئات نصية كثيرة",
                "CASE WHEN",
                "أنظف من IF متداخلة طويلة",
              ],
              cellsEn: [
                "Matching many text categories",
                "CASE WHEN",
                "Cleaner than long nested IF",
              ],
            },
            {
              cellsAr: [
                "اختيار ثنائي قصير",
                "IIF(شرط، نعم، لا)",
                "سطر واحد مقروء",
              ],
              cellsEn: [
                "Short binary choice",
                "IIF(condition, yes, no)",
                "One readable line",
              ],
            },
            {
              cellsAr: [
                "مقام قد يصفر أو يفرغ",
                "IF حماية + ZN/IFNULL بقرار",
                "لا خطأ صامت ولا صفر مضلل",
              ],
              cellsEn: [
                "Denominator may zero or null",
                "Guard IF + ZN/IFNULL by decision",
                "No silent error or misleading zero",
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
          ar: "خطأ: شرط عام قبل خاص",
          en: "Mistake: general condition before specific",
        },
        body: {
          ar: "IF أكبر من صفر قبل أكبر من ألف يبتلع الفرع الثاني؛ رتب من الأخص.",
          en: "IF >0 before >1000 swallows the second branch; order specific first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قسمة بلا حماية صفر",
          en: "Mistake: unguarded division",
        },
        body: {
          ar: "مبيعات صفر تنتج فراغًا يختفي من المتوسطات؛ احمِ المقام ووثق القرار.",
          en: "Zero sales yield null vanishing from averages; guard denominator, document choice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ZN لفراغ يعني مجهولًا",
          en: "Mistake: ZN on unknown-meaning null",
        },
        body: {
          ar: "يحوّل المجهول صفرًا وربحًا وهميًا؛ اسأل مالك البيانات أولًا.",
          en: "Turns unknown into zero and phantom profit; ask the data owner first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هامش وتصنيف",
          en: "Exercise: margin and class",
        },
        prompt: {
          ar: "Sales=800 وCost=600. احسب Profit وMargin وصنّف بعتبتي 25% و10%.",
          en: "Sales=800, Cost=600. Compute Profit, Margin, classify at 25% and 10% thresholds.",
        },
        requirements: {
          ar: ["ربح 200 وهامش 25%.", "تصنيف Strong عند الحد تمامًا."],
          en: ["Profit 200, margin 25%.", "Strong exactly at threshold."],
        },
        hint: {
          ar: ">= تشمل الحد نفسه.",
          en: "' >=' includes the threshold itself.",
        },
        solution: {
          language: "tableau",
          code: "Profit = 800-600 = 200\nMargin = 200/800 = 25%\nClass = Strong (>= 0.25)",
          explanation: {
            ar: "ربح 200، هامش 25%، Strong.",
            en: "Profit 200, margin 25%, Strong.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حماية قسمة",
          en: "Exercise: division guard",
        },
        prompt: {
          ar: "اكتب صيغة هامش آمنة عند Sales صفر أو فارغة، واشرح قرار الصفر مقابل الفراغ.",
          en: "Write a safe margin formula for zero or null Sales, explain zero-vs-blank decision.",
        },
        requirements: {
          ar: ["فحص صفر وNULL معًا.", "تعليل رسالة كل اختيار للقارئ."],
          en: [
            "Check both zero and NULL.",
            "Explain each choice's reader message.",
          ],
        },
        hint: {
          ar: "ZN يحول الفراغ صفرًا قبل الفحص.",
          en: "ZN turns null to zero before checking.",
        },
        solution: {
          language: "tableau",
          code: "IF ZN([Sales])=0 THEN NULL\nELSE ([Sales]-ZN([Cost]))/[Sales] END\n-- NULL هنا صادق: لا مبيعات فلا هامش، بدل 0% مضللة",
          explanation: {
            ar: "هامش فارغ صادق عند غياب المبيعات.",
            en: "Honest blank margin when no sales.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحقل المحسوب تعريف واحد ينعكس في كل رسم.",
      "IF للعتبات وCASE للفئات وIIF للثنائي القصير.",
      "رتب الشروط من الأخص إلى الأعم دائمًا.",
      "احمِ المقام من الصفر وعالج NULL بقرار موثق.",
      "تحقق بصفوف معلومة النتيجة قبل النشر.",
    ],
    takeawaysEn: [
      "A calculated field is one definition reflected in every chart.",
      "IF for thresholds, CASE for categories, IIF for short binary.",
      "Always order conditions specific to general.",
      "Guard denominators from zero; handle NULL by documented decision.",
      "Verify on known-result rows before publishing.",
    ],
    glossary: [
      {
        term: "Calculated Field",
        termAr: "Calculated Field",
        definition: {
          ar: "حقل محسوب بصيغة من حقول موجودة.",
          en: "Formula-built field from existing fields.",
        },
      },
      {
        term: "Margin",
        termAr: "هامش الربح",
        definition: {
          ar: "هامش الربح: الربح على المبيعات.",
          en: "Profit over sales.",
        },
      },
      {
        term: "NULL",
        termAr: "NULL",
        definition: {
          ar: "قيمة فارغة مجهولة لا صفر بالضرورة.",
          en: "Unknown blank, not necessarily zero.",
        },
      },
      {
        term: "ZN",
        termAr: "ZN",
        definition: {
          ar: "دالة تحوّل NULL الرقمي إلى صفر.",
          en: "Converts numeric NULL to zero.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Profit: [Sales] - [Cost]            -> 1000-700 = 300\nMargin: IF [Sales]=0 THEN 0 ELSE ([Sales]-[Cost])/[Sales] END -> 0.30 = 30%\nClass: IF [Margin]>=0.25 THEN 'Strong' ... -> Strong",
    quiz: [
      {
        questionAr:
          "تصنيف: IF [Sales]>0 THEN 'Any' ELSEIF [Sales]>1000 THEN 'Big' END. مبيعات 5000 تصنف؟",
        questionEn:
          "Class: IF [Sales]>0 THEN 'Any' ELSEIF [Sales]>1000 THEN 'Big' END. Sales 5000 classifies?",
        optionsAr: [
          "Big كما قصدت",
          "خطأ صيغة",
          "فراغ",
          "Any لأن الشرط العام أولًا ابتلع الخاص",
        ],
        optionsEn: [
          "Big as intended",
          "Formula error",
          "Blank",
          "Any, general condition first swallowed specific",
        ],
        answer: 3,
        explanationAr: "ترتيب الشروط من الأخص للأعم قاعدة لا ذوق.",
        explanationEn: "Specific-to-general ordering is a rule, not taste.",
      },
      {
        questionAr: "Cost فارغة تعني غير مسجلة بعد. استخدام ZN([Cost]) أثره؟",
        questionEn: "Null Cost means not yet recorded. Effect of ZN([Cost])?",
        optionsAr: [
          "ربح وهمي كامل كأن التكلفة صفر",
          "لا أثر",
          "حذف الصف",
          "تنبيه تلقائي",
        ],
        optionsEn: [
          "Phantom full profit as if cost zero",
          "No effect",
          "Row deletion",
          "Automatic alert",
        ],
        answer: 0,
        explanationAr: "ZN قرار دلالي: الفراغ صفر فقط إن كان يعني صفرًا فعلًا.",
        explanationEn:
          "ZN is a semantic decision: blank is zero only if it truly means zero.",
      },
      {
        questionAr: "Sales=1000 وCost=700. الهامش؟",
        questionEn: "Sales=1000, Cost=700. Margin?",
        optionsAr: ["70%", "30%", "300%", "43%"],
        optionsEn: ["70%", "30%", "300%", "43%"],
        answer: 1,
        explanationAr: "الربح 300 على المبيعات 1000 يساوي 30%.",
        explanationEn: "Profit 300 over sales 1000 equals 30%.",
      },
      {
        questionAr: "مطابقة 8 مناطق نصية لفئات إدارية. الأنظف؟",
        questionEn: "Matching 8 text regions to management groups. Cleanest?",
        optionsAr: [
          "IF متداخلة 8 مستويات",
          "IIF واحد",
          "CASE WHEN",
          "حقل يدوي في Excel",
        ],
        optionsEn: [
          "8-level nested IF",
          "Single IIF",
          "CASE WHEN",
          "Manual Excel column",
        ],
        answer: 2,
        explanationAr: "CASE مصممة لمطابقة فئات كثيرة مقروءة.",
        explanationEn: "CASE is built for readable many-category matching.",
      },
    ],
  },
  {
    slug: "tableau-string-date-functions-aggregation",
    titleAr:
      "دوال النص والتاريخ والتجميع (String, Date & Aggregation): تنظيف أسماء وحساب أعمار وفترات",
    titleEn:
      "String, date, and aggregation functions: cleaning names and computing ages and periods",
    summaryAr:
      "تنظّف نصوصًا فوضوية بدوال LEFT وSPLIT وTRIM وUPPER، تحسب فترات وأعمارًا بـDATEDIFF وDATEADD وDATETRUNC، وتميز حساب مستوى الصف عن التجميعي حتى لا تجمع متوسطات أو تقسم مجاميع خطأ.",
    summaryEn:
      "Clean messy text with LEFT, SPLIT, TRIM, and UPPER, compute periods and ages with DATEDIFF, DATEADD, and DATETRUNC, and distinguish row-level from aggregate calculations so you never sum averages or divide totals wrongly.",
    duration: "75 دقيقة",
    source: "https://help.tableau.com/current/pro/desktop/en-us/functions.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "تنظيف نص بـTRIM وUPPER وLOWER وREPLACE وتوحيد فئات.",
      "استخراج أجزاء نص بـLEFT وRIGHT وSPLIT وFIND.",
      "حساب فرق تواريخ بـDATEDIFF وإضافة فترات بـDATEADD.",
      "تجميع زمني بـDATETRUNC لشهر وربع وسنة.",
      "التمييز بين حساب صفي وتجميعي ومتى يقسم مجموع على مجموع.",
    ],
    objectivesEn: [
      "Clean text with TRIM, UPPER, LOWER, REPLACE; unify categories.",
      "Extract text parts with LEFT, RIGHT, SPLIT, FIND.",
      "Compute date differences with DATEDIFF and add periods with DATEADD.",
      "Truncate time with DATETRUNC to month, quarter, year.",
      "Distinguish row-level from aggregate math; when to divide sum by sum.",
    ],
    explanationAr: [
      "النص الفوضوي عدو التجميع: «Cairo» و«cairo » و«CAIRO» ثلاث فئات في الرسم وهي مدينة واحدة. TRIM يزيل مسافات الأطراف، UPPER/LOWER يوحد الحالة، REPLACE يصلح رموزًا، وSPLIT يفصل «Cairo-Egypt» عند الشرطة. نظّف في حقل محسوب واحد موثق بدل تعديل المصدر بلا أثر، أو الأفضل إصلاح المصدر نفسه إن ملكته.",
      "دوال التاريخ تجيب أسئلة زمنية: DATEDIFF('day', [OrderDate], TODAY()) عمر الطلب بالأيام، DATEADD('month', 1, [Date]) تاريخ بعد شهر، DATETRUNC('month', [Date]) أول الشهر للتجميع الشهري النظيف. انتبه لحدود الفترات: فرق شهر بين 31 يناير و1 فبراير قد يحسب شهرًا لأنه عبر حد شهر، فاختبر حالات حدية دائمًا.",
      "الفرق الحاسم: حساب صفي يحسب لكل صف ثم يُجمّع، وتجميعي يجمع أولًا ثم يحسب. متوسط هامش الصفوف يختلف عن هامش المجموع الكلي؛ الثاني هو هامش الشركة الحقيقي: SUM(Profit)/SUM(Sales). جمع متوسطات أو متوسط نسب بلا أوزان أشهر أخطاء تقارير الإدارة.",
    ],
    explanationEn: [
      "Messy text fights aggregation: 'Cairo', 'cairo ', and 'CAIRO' are three chart categories but one city. TRIM removes edge spaces, UPPER/LOWER unify case, REPLACE fixes symbols, SPLIT separates 'Cairo-Egypt' at the dash. Clean in one documented calculated field instead of silently editing source—or better, fix the source itself if you own it.",
      "Date functions answer time questions: DATEDIFF('day', [OrderDate], TODAY()) is order age in days, DATEADD('month', 1, [Date]) is a month later, DATETRUNC('month', [Date]) is month start for clean monthly grouping. Mind period boundaries: a month diff between Jan 31 and Feb 1 may count one month for crossing a boundary; always test edge cases.",
      "The critical distinction: row-level math computes per row then aggregates; aggregate math sums first then computes. Average of row margins differs from total margin; the latter is the company's true margin: SUM(Profit)/SUM(Sales). Summing averages or averaging ratios unweighted is management reporting's most famous error.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مدينة نظيفة وعمر طلب",
          en: "Start here: easy example first—clean city and order age",
        },
        paragraphs: {
          ar: [
            "(1) قيم مدينة: ' cairo ' و'Cairo' و'CAIRO'. حقل CityClean: UPPER(TRIM([City])) يجعلها كلها CAIRO فئة واحدة.",
            "(2) كود 'EG-CAI-1024': SPLIT([Code], '-', 2) يعطي CAI رمز المدينة.",
            "(3) طلب بتاريخ 2026-01-01 واليوم افتراضيًا 2026-01-31: DATEDIFF('day', [OrderDate], [Today]) = 30 يومًا.",
            "(4) DATETRUNC('month', DATE('2026-01-15')) = 2026-01-01 بداية الشهر للتجميع.",
            "(5) تحقق بجمع مبيعات CAIRO بعد التنظيف مقابل مجموع الصفوف الثلاثة قبلها؛ يجب أن يتطابقا.",
          ],
          en: [
            "(1) City values ' cairo ', 'Cairo', 'CAIRO'. CityClean field UPPER(TRIM([City])) makes all CAIRO, one category.",
            "(2) Code 'EG-CAI-1024': SPLIT([Code], '-', 2) gives CAI, the city code.",
            "(3) Order dated 2026-01-01, today assumed 2026-01-31: DATEDIFF('day', [OrderDate], [Today]) = 30 days.",
            "(4) DATETRUNC('month', DATE('2026-01-15')) = 2026-01-01, month start for grouping.",
            "(5) Verify CAIRO sales after cleaning against the three rows' sum before; they must match.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "CityClean: UPPER(TRIM([City]))  -> ' cairo ' becomes 'CAIRO'\nSPLIT('EG-CAI-1024','-',2) -> 'CAI'\nDATEDIFF('day', #2026-01-01#, #2026-01-31#) -> 30",
          explanation: {
            ar: "تنظيف نص واستخراج رمز وفرق تاريخ في ثلاث صيغ قصيرة.",
            en: "Text cleaning, code extraction, and date difference in three short formulas.",
          },
          expectedOutput: "CAIRO فئة واحدة، رمز CAI، عمر طلب 30 يومًا",
        },
      },
      {
        title: {
          ar: "صفي أم تجميعي: هامش الشركة الحقيقي",
          en: "Row-level vs aggregate: the company's true margin",
        },
        paragraphs: {
          ar: [
            "منتجان: الأول مبيعات 100 ربح 50 هامشه 50%، الثاني مبيعات 900 ربح 90 هامشه 10%. متوسط الهامشين 30%، لكن هامش الشركة SUM(Profit)/SUM(Sales) = 140/1000 = 14% فقط، لأن المنتج الكبير منخفض الهامش يهيمن. من يعرض 30% لمجلس إدارة يضلله بلا كذب في أي رقم مفرد؛ الخطأ في مستوى الحساب.",
            "القاعدة: النسب والمعدلات تُحسب تجميعيًا مجموعًا على مجموع، لا متوسطًا لنسب صفية، إلا إن كان سؤالك صراحة عن متوسط تجربة الصف الواحد ووثقت ذلك. وسمِّ الحقل بوضوح: CompanyMargin مقابل AvgRowMargin حتى لا يخلط قارئ بينهما.",
          ],
          en: [
            "Two products: first sales 100 profit 50 margin 50%, second sales 900 profit 90 margin 10%. Average of margins is 30%, but company margin SUM(Profit)/SUM(Sales) = 140/1000 = 14% only, because the big low-margin product dominates. Showing 30% to a board misleads without any single number lying; the error is calculation level.",
            "The rule: ratios and rates compute aggregately, sum over sum, not as average of row ratios—unless your question explicitly concerns average single-row experience, documented. Name fields clearly: CompanyMargin vs AvgRowMargin so readers never confuse them.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Product A: 50/100=50%   Product B: 90/900=10%\nAVG of margins = 30% (misleading for company)\nSUM(Profit)/SUM(Sales) = 140/1000 = 14% (true company margin)",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "متوسط هوامش 30% مضلل؛ هامش الشركة الحقيقي 14%",
        },
        table: {
          title: {
            ar: "جدول قرار: صفي أم تجميعي؟",
            en: "Decision table: row-level or aggregate?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "هامش شركة أو منطقة كلي",
                "SUM(Profit)/SUM(Sales) تجميعي",
                "أوزان حقيقية بحجم المبيعات",
              ],
              cellsEn: [
                "Company or region total margin",
                "Aggregate SUM(Profit)/SUM(Sales)",
                "True weights by sales size",
              ],
            },
            {
              cellsAr: [
                "متوسط تجربة طلب واحد",
                "AVG لهامش الصفوف موثقًا",
                "سؤال عن الصف لا الكل",
              ],
              cellsEn: [
                "Average single-order experience",
                "AVG of row margins, documented",
                "Question about rows, not whole",
              ],
            },
            {
              cellsAr: [
                "تنظيف فئة نصية",
                "حقل صفي TRIM/UPPER",
                "يحوّل كل صف قبل التجميع",
              ],
              cellsEn: [
                "Cleaning a text category",
                "Row field TRIM/UPPER",
                "Transforms each row before aggregation",
              ],
            },
            {
              cellsAr: [
                "تجميع شهري نظيف",
                "DATETRUNC شهر ثم تجميع",
                "بداية فترة موحدة لكل صف",
              ],
              cellsEn: [
                "Clean monthly grouping",
                "DATETRUNC month then aggregate",
                "Unified period start per row",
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
          ar: "خطأ: متوسط نسب بلا أوزان",
          en: "Mistake: unweighted average of ratios",
        },
        body: {
          ar: "هامش الشركة مجموع على مجموع؛ متوسط الهوامش يضخم الصغير.",
          en: "Company margin is sum over sum; averaging margins inflates the small.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنظيف نص في الرسم فقط",
          en: "Mistake: cleaning text only in chart",
        },
        body: {
          ar: "الفئات المكررة تعود في كل رسم؛ نظّف بحقل واحد أو في المصدر.",
          en: "Duplicate categories return in every chart; clean in one field or at source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: DATEDIFF شهر بلا اختبار حدود",
          en: "Mistake: month DATEDIFF without boundary tests",
        },
        body: {
          ar: "عبور حد شهر بيوم قد يحسب شهرًا؛ اختبر 31 يناير و1 فبراير.",
          en: "Crossing a month boundary by a day may count a month; test Jan 31 to Feb 1.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هامش حقيقي",
          en: "Exercise: true margin",
        },
        prompt: {
          ar: "منتجان: مبيعات 200 ربح 100، ومبيعات 800 ربح 80. احسب متوسط الهامشين وهامش الشركة.",
          en: "Two products: sales 200 profit 100; sales 800 profit 80. Compute average margin and company margin.",
        },
        requirements: {
          ar: ["متوسط 30% (50% و10%).", "شركة 18% (180/1000)."],
          en: ["Average 30% (50% and 10%).", "Company 18% (180/1000)."],
        },
        hint: {
          ar: "اجمع الربح والمبيعات أولًا.",
          en: "Sum profit and sales first.",
        },
        solution: {
          language: "tableau",
          code: "Avg margins: (50%+10%)/2 = 30%\nCompany: (100+80)/(200+800) = 180/1000 = 18%",
          explanation: {
            ar: "18% هي هامش الشركة الصادق.",
            en: "18% is the honest company margin.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تنظيف واستخراج",
          en: "Exercise: clean and extract",
        },
        prompt: {
          ar: "قيم: ' giza' و'GIZA' وكود 'EG-GIZ-77'. اكتب صيغ توحيد المدينة واستخراج الرمز.",
          en: "Values ' giza', 'GIZA', code 'EG-GIZ-77'. Write city-unify and code-extract formulas.",
        },
        requirements: {
          ar: ["UPPER(TRIM(...)) يعطي GIZA.", "SPLIT يعطي GIZ."],
          en: ["UPPER(TRIM(...)) gives GIZA.", "SPLIT gives GIZ."],
        },
        hint: {
          ar: "نظّف قبل التجميع دائمًا.",
          en: "Clean before aggregating, always.",
        },
        solution: {
          language: "tableau",
          code: "UPPER(TRIM([City])) -> 'GIZA'\nSPLIT([Code], '-', 2) -> 'GIZ'",
          explanation: {
            ar: "مدينة موحدة ورمز مستخرج.",
            en: "Unified city and extracted code.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نص فوضوي يصنع فئات وهمية؛ TRIM وUPPER يوحدانها.",
      "SPLIT وLEFT وFIND يستخرجون أجزاء أكواد منظمة.",
      "DATEDIFF وDATEADD وDATETRUNC أدوات زمن بحدود تُختبر.",
      "النسب تجميعيًا مجموعًا على مجموع لا متوسط نسب.",
      "سمِّ مستوى الحساب في اسم الحقل نفسه.",
    ],
    takeawaysEn: [
      "Messy text creates phantom categories; TRIM and UPPER unify.",
      "SPLIT, LEFT, FIND extract structured code parts.",
      "DATEDIFF, DATEADD, DATETRUNC are time tools with boundaries to test.",
      "Ratios aggregately sum-over-sum, not average of ratios.",
      "Name the calculation level in the field name itself.",
    ],
    glossary: [
      {
        term: "Row-Level Calculation",
        termAr: "Row-Level Calculation",
        definition: {
          ar: "حساب صفي لكل صف قبل التجميع.",
          en: "Per-row math before aggregation.",
        },
      },
      {
        term: "Aggregate Calculation",
        termAr: "Aggregate Calculation",
        definition: {
          ar: "حساب تجميعي بعد الجمع أولًا.",
          en: "Math after summing first.",
        },
      },
      {
        term: "DATETRUNC",
        termAr: "DATETRUNC",
        definition: {
          ar: "قطع التاريخ لبداية فترة كالشهر.",
          en: "Truncating date to period start.",
        },
      },
      {
        term: "SPLIT",
        termAr: "SPLIT",
        definition: {
          ar: "فصل نص عند فاصل واستخراج جزء.",
          en: "Splitting text at a delimiter.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "CityClean: UPPER(TRIM([City]))  -> ' cairo ' becomes 'CAIRO'\nSPLIT('EG-CAI-1024','-',2) -> 'CAI'\nDATEDIFF('day', #2026-01-01#, #2026-01-31#) -> 30",
    quiz: [
      {
        questionAr: "هامشا منتجين 50% و10% ومبيعاتهما 100 و900. هامش الشركة؟",
        questionEn: "Margins 50% and 10%, sales 100 and 900. Company margin?",
        optionsAr: [
          "14% بمجموع الربح على مجموع المبيعات",
          "30% بمتوسط الهامشين",
          "60% بجمعهما",
          "10% للأكبر فقط",
        ],
        optionsEn: [
          "14% by total profit over total sales",
          "30% by averaging margins",
          "60% by summing them",
          "10% largest only",
        ],
        answer: 0,
        explanationAr: "140 ربحًا على 1000 مبيعات يساوي 14% موزونًا بالحجم.",
        explanationEn: "140 profit over 1000 sales equals 14%, size-weighted.",
      },
      {
        questionAr:
          "مدينة تظهر ثلاث فئات: Cairo وcairo وCAIRO بمسافات. الإصلاح الجذري؟",
        questionEn:
          "City appears as three categories with case/spaces. Root fix?",
        optionsAr: [
          "تلوين الفئات بلون واحد",
          "حقل UPPER(TRIM()) أو إصلاح المصدر",
          "حذف فئتين",
          "تجاهل فهي صغيرة",
        ],
        optionsEn: [
          "Color categories alike",
          "UPPER(TRIM()) field or fix source",
          "Delete two categories",
          "Ignore, they are small",
        ],
        answer: 1,
        explanationAr: "التوحيد قبل التجميع يجمع المدينة الواحدة فئة واحدة.",
        explanationEn:
          "Unifying before aggregation makes one city one category.",
      },
      {
        questionAr: "تجميع مبيعات شهري نظيف من تواريخ يومية. الدالة؟",
        questionEn: "Clean monthly sales grouping from daily dates. Function?",
        optionsAr: [
          "DATEDIFF شهر",
          "DATEADD سنة",
          "DATETRUNC('month', [Date])",
          "TODAY()",
        ],
        optionsEn: [
          "DATEDIFF month",
          "DATEADD year",
          "DATETRUNC('month', [Date])",
          "TODAY()",
        ],
        answer: 2,
        explanationAr: "قطع لبداية الشهر يوحد كل أيام الشهر في فترة واحدة.",
        explanationEn:
          "Truncating to month start unifies all days into one period.",
      },
      {
        questionAr: "طلب 1 يناير واليوم 31 يناير. عمره بـDATEDIFF يوم؟",
        questionEn: "Order Jan 1, today Jan 31. Age by DATEDIFF day?",
        optionsAr: ["31 يومًا", "شهر كامل دائمًا", "0", "30 يومًا"],
        optionsEn: ["31 days", "Always a full month", "0", "30 days"],
        answer: 3,
        explanationAr: "فرق التواريخ 31 ناقص 1 يساوي 30 يومًا.",
        explanationEn: "Date difference 31 minus 1 equals 30 days.",
      },
    ],
  },
  {
    slug: "tableau-table-calculations-running-rank-percent",
    titleAr:
      "الحسابات الجدولية (Table Calculations): مجموع تراكمي وترتيب ونسبة من الكلي وعنوانة وتقسيم",
    titleEn:
      "Table calculations: running total, rank, percent of total, addressing and partitioning",
    summaryAr:
      "تتقن الحسابات الجدولية التي تحسب عبر علامات الرسم نفسه: RUNNING_SUM وRANK ونسبة من الكلي وWINDOW، وتفهم العنوانة (Addressing) والتقسيم (Partitioning) اللذين يقرران اتجاه الحساب وحدوده.",
    summaryEn:
      "Master table calculations computing across the chart's own marks: RUNNING_SUM, RANK, percent of total, and WINDOW, understanding addressing and partitioning that decide calculation direction and boundaries.",
    duration: "80 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/calculations_tablecalculations.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "إنشاء حساب جدولي سريع: تراكمي، نسبة من كلي، فرق عن سابق.",
      "كتابة RUNNING_SUM وRANK وINDEX وWINDOW_AVG بصيغ.",
      "ضبط Compute Using: عنوانة عبر بُعد وتقسيم عند بُعد آخر.",
      "شرح لماذا يغيّر ترتيب الصفوف نتيجة الحساب الجدولي.",
      "التحقق من حساب جدولي بجدول أرقام صغير يدويًا.",
    ],
    objectivesEn: [
      "Create quick table calculations: running total, percent of total, difference from previous.",
      "Write RUNNING_SUM, RANK, INDEX, WINDOW_AVG formulas.",
      "Set Compute Using: addressing across one dimension, partitioning at another.",
      "Explain why row order changes table calculation results.",
      "Verify a table calculation on a small hand-computed table.",
    ],
    explanationAr: [
      "الحساب الجدولي (Table Calculation) يحسب عبر النتائج المعروضة في الرسم لا على صفوف المصدر الخام: مجموع تراكمي عبر الشهور، نسبة كل منطقة من الكلي، ترتيب منتجات، متوسط متحرك. لأنه يعمل على العلامات (Marks) الظاهرة، فالفلاتر والفرز وترتيب الأبعاد في الرفوف تغيّر نتيجته؛ هذه قوته وخطره معًا.",
      "مفهومان يحكمانه: العنوانة (Addressing) هي البُعد الذي يتحرك الحساب عبره (عبر الشهور)، والتقسيم (Partitioning) هو البُعد الذي يعيد الحساب من الصفر عنده (داخل كل منطقة). إعداد Compute Using الخاطئ يعطي أرقامًا معقولة الشكل خاطئة المعنى، كتراكمي يخلط منطقتين في سلسلة واحدة.",
      "الحسابات السريعة (Quick Table Calculations) من قائمة الحقل بداية ممتازة، ثم افتح تحريرها لترى الصيغة والإعدادات وتتعلم. RANK يرتب مع تعامل مع التعادل، INDEX رقم الصف داخل القسم، WINDOW_AVG متوسط نافذة متحركة لتنعيم تذبذب.",
    ],
    explanationEn: [
      "A table calculation computes across results shown in the chart, not raw source rows: running total across months, each region's percent of total, product ranking, moving average. Because it works on visible marks, filters, sorting, and dimension order on shelves change its result—its power and danger together.",
      "Two concepts govern it: addressing is the dimension the calculation moves across (across months), partitioning is the dimension where it restarts from zero (within each region). Wrong Compute Using settings give plausible-looking, wrong-meaning numbers, like a running total mixing two regions into one series.",
      "Quick table calculations from the field menu are an excellent start; then open their editor to see formula and settings and learn. RANK orders with tie handling, INDEX is row number within partition, WINDOW_AVG is a moving-window average smoothing noise.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تراكمي شهري ونسبة منطقة",
          en: "Start here: easy example first—monthly running total and region share",
        },
        paragraphs: {
          ar: [
            "(1) شهور مبيعات: Jan=100 وFeb=120 وMar=90 وApr=150 في أعمدة أو خط.",
            "(2) انقر Sales بالزر الأيمن واختر Quick Table Calculation ثم Running Total؛ النتائج 100 ثم 220 ثم 310 ثم 460.",
            "(3) تحقق يدويًا: 100، 100+120=220، 220+90=310، 310+150=460 وهو مجموع السنة حتى أبريل.",
            "(4) في رسم مناطق 120/90/60/30 اختر Percent of Total؛ النتائج 40% و30% و20% و10% مجموعها 100%.",
            "(5) اعكس ترتيب الشهور تنازليًا ولاحظ تغير التراكمي؛ الحساب الجدولي يتبع ترتيب العرض لا التقويم وحده.",
          ],
          en: [
            "(1) Monthly sales Jan=100, Feb=120, Mar=90, Apr=150 in bars or line.",
            "(2) Right-click Sales, Quick Table Calculation, Running Total; results 100, 220, 310, 460.",
            "(3) Verify by hand: 100, 100+120=220, 220+90=310, 310+150=460, the year-to-April total.",
            "(4) In regions chart 120/90/60/30 choose Percent of Total; results 40%, 30%, 20%, 10% summing to 100%.",
            "(5) Reverse month order and watch running total change; table calculations follow display order, not calendar alone.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "RUNNING_SUM(SUM([Sales])) across Month:\nJan 100 | Feb 220 | Mar 310 | Apr 460\nPercent of total by Region: 40% 30% 20% 10%",
          explanation: {
            ar: "تراكمي عبر الشهور ونسبة من كلي عبر المناطق.",
            en: "Running total across months and percent of total across regions.",
          },
          expectedOutput: "تراكمي: 100، 220، 310، 460 | نسب مناطق مجموعها 100%",
        },
      },
      {
        title: {
          ar: "عنوانة وتقسيم وترتيب ونافذة",
          en: "Addressing, partitioning, rank, and window",
        },
        paragraphs: {
          ar: [
            "تراكمي داخل كل منطقة عبر الشهور: Compute Using محدد بأبعاد: Partitioning عند Region وAddressing عبر Month مرتبًا زمنيًا. بلا تقسيم يتدفق تراكمي القاهرة إلى الجيزة فيصبح رقم الجيزة الأول مضخمًا بمجموع القاهرة، خطأ صامت شائع في تقارير الفروع.",
            "RANK(SUM([Sales])) يرتب المنتجات تنازليًا افتراضيًا مع قفز بعد التعادل، وWINDOW_AVG(SUM([Sales]), -2, 0) متوسط الشهر الحالي وسابقين لتنعيم موسمية صاخبة. وثّق في عنوان الرسم اتجاه الحساب وقسمه: «تراكمي داخل كل منطقة عبر الشهور» حتى لا يفسر قارئ الرقم على غير قصده.",
          ],
          en: [
            "Running total within each region across months: Compute Using specific dimensions—partitioning at Region, addressing across Month in time order. Without partitioning, Cairo's running total flows into Giza, inflating Giza's first number with Cairo's sum—a common silent branch-report error.",
            "RANK(SUM([Sales])) ranks products descending by default, skipping after ties; WINDOW_AVG(SUM([Sales]), -2, 0) averages current and prior two months smoothing noisy seasonality. Document direction and partition in the chart title: 'running total within each region across months' so readers interpret numbers as intended.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Compute Using: Partition = Region, Addressing = Month (sorted ascending)\nRANK(SUM([Sales]))  |  WINDOW_AVG(SUM([Sales]), -2, 0)  -- 3-month moving average",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "تقسيم بالمنطقة وعنوانة بالشهر؛ ترتيب ومتوسط متحرك 3 شهور",
        },
        table: {
          title: {
            ar: "جدول قرار: أي حساب جدولي؟",
            en: "Decision table: which table calculation?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تقدم نحو هدف سنوي",
                "RUNNING_SUM عبر الشهور",
                "تراكمي يكشف الإيقاع والفجوة",
              ],
              cellsEn: [
                "Progress toward yearly target",
                "RUNNING_SUM across months",
                "Cumulative reveals pace and gap",
              ],
            },
            {
              cellsAr: [
                "حصة كل فئة من الكل",
                "Percent of Total",
                "نسب مجموعها 100% للتحقق",
              ],
              cellsEn: [
                "Each category's share of whole",
                "Percent of Total",
                "Shares summing to 100% for verification",
              ],
            },
            {
              cellsAr: [
                "أفضل منتجات بترتيب",
                "RANK تنازليًا",
                "ترتيب مع تعادل معلن القاعدة",
              ],
              cellsEn: [
                "Best products ranked",
                "RANK descending",
                "Ranking with declared tie rule",
              ],
            },
            {
              cellsAr: [
                "تنعيم تذبذب شهري",
                "WINDOW_AVG نافذة 3",
                "اتجاه أوضح بلا حذف بيانات",
              ],
              cellsEn: [
                "Smoothing monthly noise",
                "WINDOW_AVG window of 3",
                "Clearer trend without deleting data",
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
          ar: "خطأ: تراكمي بلا تقسيم منطقة",
          en: "Mistake: running total without region partition",
        },
        body: {
          ar: "يتدفق مجموع منطقة إلى التالية مضخمًا؛ قسّم عند Region دائمًا.",
          en: "One region's total flows into next inflated; always partition at Region.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرز يكسر اتجاه الحساب",
          en: "Mistake: sorting breaking calculation direction",
        },
        body: {
          ar: "التراكمي يتبع ترتيب العرض؛ رتّب الشهر زمنيًا قبل الحساب.",
          en: "Running total follows display order; sort month temporally first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسبة من كلي بعد فلتر منسي",
          en: "Mistake: percent of total after forgotten filter",
        },
        body: {
          ar: "الكلي هو كلي المعروض بعد الفلاتر لا الشركة كلها؛ أعلن نطاق النسبة.",
          en: "Total is displayed-after-filters total, not whole company; declare share scope.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تراكمي يدوي",
          en: "Exercise: hand running total",
        },
        prompt: {
          ar: "شهور: 50، 70، 40، 90. احسب التراكمي ونسبة كل شهر من المجموع.",
          en: "Months 50, 70, 40, 90. Compute running total and each month's share of total.",
        },
        requirements: {
          ar: ["تراكمي 50،120،160،250.", "نسب 20%،28%،16%،36%."],
          en: ["Running 50, 120, 160, 250.", "Shares 20%, 28%, 16%, 36%."],
        },
        hint: {
          ar: "المجموع 250 مرجع النسب.",
          en: "Total 250 is share reference.",
        },
        solution: {
          language: "tableau",
          code: "Running: 50 | 120 | 160 | 250\nShares: 50/250=20% 70/250=28% 40/250=16% 90/250=36%",
          explanation: {
            ar: "تراكمي ونسب مجموعها 100%.",
            en: "Running total and shares summing to 100%.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إعداد تقسيم",
          en: "Exercise: partition setup",
        },
        prompt: {
          ar: "تراكمي شهري لكل فرع من 3 فروع. اذكر Partitioning وAddressing وترتيب الشهر.",
          en: "Monthly running total per branch, 3 branches. State partitioning, addressing, month order.",
        },
        requirements: {
          ar: ["تقسيم عند Branch.", "عنوانة عبر Month تصاعديًا زمنيًا."],
          en: [
            "Partition at Branch.",
            "Addressing across Month ascending in time.",
          ],
        },
        hint: {
          ar: "يعيد الصفر عند كل فرع.",
          en: "Restarts at each branch.",
        },
        solution: {
          language: "text",
          code: "Compute Using: Specific Dimensions\nPartitioning: Branch\nAddressing: Month (ascending)\nالنتيجة: 3 سلاسل تراكمية مستقلة",
          explanation: {
            ar: "ثلاث سلاسل مستقلة بلا تدفق بين الفروع.",
            en: "Three independent series, no cross-branch flow.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحساب الجدولي يعمل على علامات الرسم المعروضة.",
      "العنوانة اتجاه الحركة والتقسيم نقطة إعادة الصفر.",
      "الفرز والفلاتر يغيران نتيجة الحساب الجدولي.",
      "تحقق بجدول صغير يدوي قبل الوثوق بالرسم.",
      "وثّق اتجاه الحساب وقسمه في عنوان الرسم.",
    ],
    takeawaysEn: [
      "Table calculations work on displayed chart marks.",
      "Addressing is movement direction; partitioning is restart point.",
      "Sorting and filters change table calculation results.",
      "Verify on a small hand table before trusting the chart.",
      "Document calculation direction and partition in the title.",
    ],
    glossary: [
      {
        term: "Table Calculation",
        termAr: "Table Calculation",
        definition: {
          ar: "حساب عبر علامات الرسم المعروضة.",
          en: "Calculation across displayed marks.",
        },
      },
      {
        term: "Addressing",
        termAr: "عنوانة",
        definition: {
          ar: "عنوانة: بُعد حركة الحساب عبره.",
          en: "Dimension the calculation moves across.",
        },
      },
      {
        term: "Partitioning",
        termAr: "تقسيم",
        definition: {
          ar: "تقسيم: بُعد إعادة الحساب عنده.",
          en: "Dimension where calculation restarts.",
        },
      },
      {
        term: "Running Total",
        termAr: "Running Total",
        definition: {
          ar: "مجموع تراكمي عبر ترتيب معروض.",
          en: "Cumulative sum across displayed order.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "RUNNING_SUM(SUM([Sales])) across Month:\nJan 100 | Feb 220 | Mar 310 | Apr 460\nPercent of total by Region: 40% 30% 20% 10%",
    quiz: [
      {
        questionAr: "تراكمي فروع يبدأ فرع الجيزة برقم ضخم يشمل القاهرة. السبب؟",
        questionEn:
          "Branch running total: Giza starts huge including Cairo. Cause?",
        optionsAr: [
          "بيانات الجيزة ضخمة فعلًا",
          "غياب التقسيم عند Branch فتدفق التراكمي",
          "لون الرسم",
          "فلتر تاريخ",
        ],
        optionsEn: [
          "Giza data truly huge",
          "No partition at Branch, total flowed across",
          "Chart color",
          "Date filter",
        ],
        answer: 1,
        explanationAr: "التقسيم يعيد الحساب من الصفر عند كل فرع.",
        explanationEn: "Partitioning restarts calculation at each branch.",
      },
      {
        questionAr: "عكست ترتيب الشهور فتغير التراكمي. تفسير؟",
        questionEn:
          "You reversed month order and running total changed. Explanation?",
        optionsAr: [
          "Tableau عشوائي",
          "البيانات تغيرت",
          "الحساب الجدولي يتبع ترتيب العرض",
          "المجموع الكلي تغير",
        ],
        optionsEn: [
          "Tableau is random",
          "Data changed",
          "Table calculation follows display order",
          "Grand total changed",
        ],
        answer: 2,
        explanationAr: "العلامات المعروضة وترتيبها مدخل الحساب الجدولي.",
        explanationEn:
          "Displayed marks and their order are table calculation input.",
      },
      {
        questionAr: "شهور 100/120/90/150. التراكمي عند مارس؟",
        questionEn: "Months 100/120/90/150. Running total at March?",
        optionsAr: ["90", "460", "220", "310"],
        optionsEn: ["90", "460", "220", "310"],
        answer: 3,
        explanationAr: "100+120+90 يساوي 310.",
        explanationEn: "100+120+90 equals 310.",
      },
      {
        questionAr: "نسبة منطقة من كلي بعد فلتر استبعد منطقتين. النسبة تعني؟",
        questionEn:
          "Region share of total after filter excluded two regions. Share means?",
        optionsAr: [
          "حصة من المعروض المفلتر لا الشركة كلها",
          "حصة الشركة دائمًا",
          "خطأ يجب حذفها",
          "حصة العام الماضي",
        ],
        optionsEn: [
          "Share of filtered display, not whole company",
          "Always company share",
          "Error to delete",
          "Last year's share",
        ],
        answer: 0,
        explanationAr:
          "كلي الحساب الجدولي هو كلي العلامات الظاهرة بعد الفلاتر.",
        explanationEn:
          "Table calculation total is visible marks total after filters.",
      },
    ],
  },
  {
    slug: "tableau-lod-fixed-include-exclude",
    titleAr:
      "تعبيرات مستوى التفصيل LOD: FIXED وINCLUDE وEXCLUDE بمدخل عملي محسوب",
    titleEn:
      "Level of detail expressions: FIXED, INCLUDE, and EXCLUDE with worked practical entry",
    summaryAr:
      "تتجاوز حدود تفصيل الرسم بتعبيرات LOD: FIXED لمجموع عميل ثابت عبر الرسوم، INCLUDE لتفصيل أدق، EXCLUDE لتجميع أوسع، مع فهم تفاعلها مع الفلاتر والسياق بأمثلة أرقامها محسوبة حرفيًا.",
    summaryEn:
      "Go beyond chart detail limits with LOD expressions: FIXED for customer totals constant across charts, INCLUDE for finer detail, EXCLUDE for broader aggregation, understanding filter and context interaction with literally computed examples.",
    duration: "85 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/calculations_calculatedfields_lod.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "كتابة FIXED لحساب مجموع لكل عميل مستقل عن تفصيل الرسم.",
      "استخدام INCLUDE وEXCLUDE لتغيير مستوى التجميع بوعي.",
      "حساب متوسط مبيعات العميل وعدد طلباته وتكرار شرائه.",
      "شرح تفاعل LOD مع فلاتر الأبعاد والسياق.",
      "اختيار بين LOD وحساب جدولي وحقل تجميعي عادي.",
    ],
    objectivesEn: [
      "Write FIXED for per-customer totals independent of chart detail.",
      "Use INCLUDE and EXCLUDE to change aggregation level knowingly.",
      "Compute average customer sales, order count, and purchase frequency.",
      "Explain LOD interaction with dimension and context filters.",
      "Choose between LOD, table calculation, and plain aggregate field.",
    ],
    explanationAr: [
      "مستوى التفصيل (Level of Detail) هو حبة التجميع في رسمك: رسم بمنطقة يجمع كل طلباتها في علامة واحدة. تعبير LOD يطلب حسابًا بحبة مختلفة عن حبة الرسم: مجموع مبيعات كل عميل FIXED رغم أن الرسم يعرض مناطق، أو متوسط عدد طلبات العميل داخل كل منطقة. هذه أقوى أدوات Tableau التحليلية وأكثرها إساءة فهم.",
      "FIXED يحسب عند الأبعاد المسماة فقط متجاهلًا أبعاد الرسم وفلاتر الأبعاد العادية (لكن فلاتر السياق والمصدر تسبقه). INCLUDE يضيف بُعدًا أدق لحبة الرسم، EXCLUDE يحذف بُعدًا لتجميع أوسع. اختر بوعي: FIXED لثابت مرجعي كإجمالي عميل، INCLUDE/EXCLUDE لتعديل نسبي على حبة العرض.",
      "مثال ذهبي: متوسط مبيعات العميل في منطقة لا يساوي مجموع المنطقة على عدد الصفوف، بل مجموعها على عدد العملاء المتميزين، وFIXED لكل عميل ثم AVG يعطي توزيع عملاء حقيقيًا لتصنيفهم شرائح قيمة.",
    ],
    explanationEn: [
      "Level of detail is your chart's aggregation grain: a region chart aggregates all its orders into one mark. An LOD expression requests calculation at a different grain than the chart: total sales per customer FIXED while the chart shows regions, or average orders per customer within each region. It is Tableau's most powerful analytic tool and most misunderstood.",
      "FIXED computes at named dimensions only, ignoring chart dimensions and ordinary dimension filters (but context and source filters precede it). INCLUDE adds a finer dimension to chart grain; EXCLUDE removes one for broader aggregation. Choose knowingly: FIXED for a reference constant like customer total, INCLUDE/EXCLUDE for relative adjustment to display grain.",
      "Golden example: average customer sales in a region is not region total over row count, but over distinct customers; FIXED per customer then AVG gives a true customer distribution for value segmentation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مجموع كل عميل ثابت",
          en: "Start here: easy example first—fixed total per customer",
        },
        paragraphs: {
          ar: [
            "(1) طلبات: Sara ‏100 و50، Omar ‏70، Laila ‏30. مجاميع العملاء: Sara=150 وOmar=70 وLaila=30.",
            "(2) حقل CustomerTotal: {FIXED [Customer] : SUM([Sales])} يعطي لكل صف طلب مجموع عميله كاملًا.",
            "(3) اسحب Customer وCustomerTotal بلا تجميع إضافي (أو MAX)؛ ترى 150 و70 و30 ثابتة.",
            "(4) متوسط مبيعات العميل AVG على مستوى العميل: (150+70+30)/3 = 83.3، بينما متوسط الصفوف (100+50+70+30)/4=62.5؛ سؤالان مختلفان.",
            "(5) أضف بُعد منطقة للرسم؛ FIXED يبقى مجموع العميل الكلي ما لم تجعل المنطقة سياقًا أو داخل FIXED.",
          ],
          en: [
            "(1) Orders: Sara 100 and 50, Omar 70, Laila 30. Customer totals: Sara=150, Omar=70, Laila=30.",
            "(2) CustomerTotal field {FIXED [Customer] : SUM([Sales])} gives each order row its customer's full total.",
            "(3) Drag Customer and CustomerTotal without extra aggregation (or MAX); see fixed 150, 70, 30.",
            "(4) Average customer sales at customer level: (150+70+30)/3 = 83.3, while row average (100+50+70+30)/4=62.5; two different questions.",
            "(5) Add region dimension to chart; FIXED stays customer's grand total unless region becomes context or enters FIXED.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "{FIXED [Customer] : SUM([Sales])}\nSara -> 150 | Omar -> 70 | Laila -> 30\nAVG customer = 250/3 = 83.3 | AVG row = 250/4 = 62.5",
          explanation: {
            ar: "FIXED يحسب بحبة العميل رغم حبة عرض مختلفة.",
            en: "FIXED computes at customer grain despite different display grain.",
          },
          expectedOutput:
            "مجاميع عملاء 150/70/30، متوسط عميل 83.3 مقابل متوسط صف 62.5",
        },
      },
      {
        title: {
          ar: "INCLUDE وEXCLUDE والفلاتر والسياق",
          en: "INCLUDE, EXCLUDE, filters, and context",
        },
        paragraphs: {
          ar: [
            "رسم مناطق يعرض SUM مبيعات، و{INCLUDE [Customer] : SUM([Sales])} ثم AVG يعطي متوسط مجموع العميل داخل كل منطقة بحبة أدق من العرض. و{EXCLUDE [City] : SUM([Sales])} في رسم مدن يعطي مجموع المنطقة الأوسع بجانب كل مدينة لحساب حصتها منه.",
            "تفاعل الفلاتر حاسم: FIXED يتجاهل فلتر بُعد عاديًا فيبقى إجمالي العميل شاملًا ما فلترته من العرض، وهذا مقصود أحيانًا ومفاجئ غالبًا. إن أردت FIXED داخل نطاق مفلتر فارقِ الفلتر إلى Context فيسبق FIXED في الترتيب. وثّق هذا القرار في اسم الحقل: CustomerTotalAll مقابل CustomerTotalInContext.",
          ],
          en: [
            "A region chart shows SUM sales; {INCLUDE [Customer] : SUM([Sales])} then AVG gives average customer total within each region at finer grain than display. {EXCLUDE [City] : SUM([Sales])} in a city chart gives broader region total beside each city to compute its share.",
            "Filter interaction is critical: FIXED ignores ordinary dimension filters, so customer total includes what you filtered from display—sometimes intended, often surprising. If you want FIXED within a filtered scope, promote the filter to context so it precedes FIXED. Document this in the field name: CustomerTotalAll vs CustomerTotalInContext.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "{INCLUDE [Customer] : SUM([Sales])}  -- finer than chart grain\n{EXCLUDE [City] : SUM([Sales])}      -- broader than chart grain\nFIXED ignores dimension filters; context filters apply before FIXED",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "INCLUDE أدق، EXCLUDE أوسع، سياق يسبق FIXED",
        },
        table: {
          title: {
            ar: "جدول قرار: أي LOD أم بديل؟",
            en: "Decision table: which LOD or alternative?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إجمالي عميل ثابت عبر رسوم",
                "FIXED [Customer]",
                "حبة مسماة مستقلة عن العرض",
              ],
              cellsEn: [
                "Customer total constant across charts",
                "FIXED [Customer]",
                "Named grain independent of display",
              ],
            },
            {
              cellsAr: [
                "متوسط عميل داخل منطقة معروضة",
                "INCLUDE [Customer] ثم AVG",
                "أدق من حبة الرسم بخطوة",
              ],
              cellsEn: [
                "Average customer inside displayed region",
                "INCLUDE [Customer] then AVG",
                "One step finer than chart grain",
              ],
            },
            {
              cellsAr: [
                "حصة مدينة من منطقتها",
                "EXCLUDE [City] للمقام",
                "أوسع من حبة العرض",
              ],
              cellsEn: [
                "City share of its region",
                "EXCLUDE [City] as denominator",
                "Broader than display grain",
              ],
            },
            {
              cellsAr: [
                "تراكمي أو نسبة معروض",
                "حساب جدولي لا LOD",
                "يعمل على علامات ظاهرة مرتبة",
              ],
              cellsEn: [
                "Running total or displayed share",
                "Table calculation, not LOD",
                "Works on ordered visible marks",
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
          ar: "خطأ: جمع FIXED فيضاعف",
          en: "Mistake: summing FIXED and multiplying",
        },
        body: {
          ar: "قيمة العميل مكررة على صفوفه؛ اعرض MAX أو بلا تجميع لا SUM.",
          en: "Customer value repeats on their rows; show MAX or no aggregation, not SUM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفاجأة فلتر لا يؤثر في FIXED",
          en: "Mistake: surprise filter not affecting FIXED",
        },
        body: {
          ar: "فلتر البُعد العادي بعد FIXED؛ رقّه Context إن قصدت النطاق.",
          en: "Ordinary dimension filter runs after FIXED; promote to context for scope.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: LOD لحساب جدولي بسيط",
          en: "Mistake: LOD for simple table calculation",
        },
        body: {
          ar: "تراكمي ونسبة معروض حساب جدولي أبسط وأوضح اتجاهًا.",
          en: "Running/share of display is simpler, clearer as table calculation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: متوسط عميل",
          en: "Exercise: average customer",
        },
        prompt: {
          ar: "عملاء مجاميعهم 200 و100 و50. احسب متوسط العميل واكتب صيغة FIXED لمجموع العميل.",
          en: "Customer totals 200, 100, 50. Compute average customer and write FIXED customer-total formula.",
        },
        requirements: {
          ar: ["متوسط 116.7 تقريبًا.", "صيغة FIXED صحيحة الأقواس."],
          en: ["Average about 116.7.", "Correctly braced FIXED formula."],
        },
        hint: {
          ar: "350 على 3 عملاء.",
          en: "350 over 3 customers.",
        },
        solution: {
          language: "tableau",
          code: "{FIXED [Customer] : SUM([Sales])}\nAVG customer = (200+100+50)/3 = 116.7",
          explanation: {
            ar: "مجموع ثابت ومتوسط عميل 116.7.",
            en: "Fixed total and average customer 116.7.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حصة مدينة",
          en: "Exercise: city share",
        },
        prompt: {
          ar: "مدينة مبيعاتها 60 ومنطقتها 300 في رسم مدن. اكتب مقام EXCLUDE واحسب الحصة.",
          en: "City sales 60, its region 300, in a city chart. Write EXCLUDE denominator and compute share.",
        },
        requirements: {
          ar: ["EXCLUDE [City] يعطي 300.", "حصة 20%."],
          en: ["EXCLUDE [City] gives 300.", "Share 20%."],
        },
        hint: {
          ar: "المقام أوسع من حبة العرض.",
          en: "Denominator broader than display grain.",
        },
        solution: {
          language: "tableau",
          code: "SUM([Sales]) / {EXCLUDE [City] : SUM([Sales])}\n= 60/300 = 20%",
          explanation: {
            ar: "حصة مدينة 20% من منطقتها.",
            en: "City share 20% of its region.",
          },
        },
      },
    ],
    takeawaysAr: [
      "LOD حساب بحبة مختلفة عن حبة رسمك.",
      "FIXED ثابت مسمى يتجاهل فلتر بُعد عاديًا.",
      "INCLUDE أدق وEXCLUDE أوسع من العرض.",
      "لا تجمع قيمة FIXED المكررة على الصفوف.",
      "السياق يسبق FIXED فيعرّف نطاقه عند الحاجة.",
    ],
    takeawaysEn: [
      "LOD computes at a grain different from your chart.",
      "FIXED is a named constant ignoring ordinary dimension filters.",
      "INCLUDE is finer, EXCLUDE broader than display.",
      "Never sum FIXED values repeated across rows.",
      "Context precedes FIXED, defining its scope when needed.",
    ],
    glossary: [
      {
        term: "LOD",
        termAr: "مستوى التفصيل",
        definition: {
          ar: "مستوى التفصيل: حبة التجميع.",
          en: "Level of detail: aggregation grain.",
        },
      },
      {
        term: "FIXED",
        termAr: "FIXED",
        definition: {
          ar: "حساب عند أبعاد مسماة فقط.",
          en: "Calculation at named dimensions only.",
        },
      },
      {
        term: "INCLUDE",
        termAr: "INCLUDE",
        definition: {
          ar: "حبة أدق بإضافة بُعد للعرض.",
          en: "Finer grain adding a dimension.",
        },
      },
      {
        term: "EXCLUDE",
        termAr: "EXCLUDE",
        definition: {
          ar: "حبة أوسع بحذف بُعد من العرض.",
          en: "Broader grain removing a dimension.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "{FIXED [Customer] : SUM([Sales])}\nSara -> 150 | Omar -> 70 | Laila -> 30\nAVG customer = 250/3 = 83.3 | AVG row = 250/4 = 62.5",
    quiz: [
      {
        questionAr: "رسم مناطق وتريد متوسط مجموع العميل داخل كل منطقة. الأداة؟",
        questionEn:
          "Region chart, want average customer total within each region. Tool?",
        optionsAr: [
          "SUM عادي على الصفوف",
          "فلتر تاريخ",
          "INCLUDE [Customer] ثم AVG",
          "لون متدرج",
        ],
        optionsEn: [
          "Plain SUM over rows",
          "Date filter",
          "INCLUDE [Customer] then AVG",
          "Color gradient",
        ],
        answer: 2,
        explanationAr: "حبة عميل أدق من حبة منطقة العرض هي INCLUDE.",
        explanationEn: "Customer grain finer than region display is INCLUDE.",
      },
      {
        questionAr: "قيمة FIXED عميل 150 على صفين وجمعتها فظهرت 300. الخلل؟",
        questionEn:
          "FIXED customer value 150 on two rows, summed shows 300. Flaw?",
        optionsAr: [
          "FIXED خاطئ دائمًا",
          "العميل مكرر في المصدر حتمًا",
          "الفلتر حذف صفًا",
          "تجميع SUM لقيمة مكررة؛ استخدم MAX أو بلا تجميع",
        ],
        optionsEn: [
          "FIXED always wrong",
          "Customer necessarily duplicated in source",
          "Filter deleted a row",
          "SUM aggregation of repeated value; use MAX or none",
        ],
        answer: 3,
        explanationAr: "FIXED يكرر القيمة على صفوف العميل؛ الجمع يضاعفها.",
        explanationEn:
          "FIXED repeats value on customer rows; summing multiplies it.",
      },
      {
        questionAr: "فلتر منطقة عادي لم يغير FIXED إجمالي عميل. لماذا؟",
        questionEn:
          "Ordinary region filter did not change FIXED customer total. Why?",
        optionsAr: [
          "FIXED يسبق فلتر البُعد؛ السياق وحده يسبقه",
          "Tableau تجاهل الفلتر عطلًا",
          "العميل بلا منطقة",
          "الصيغة ناقصة قوس",
        ],
        optionsEn: [
          "FIXED precedes dimension filter; only context precedes it",
          "Tableau ignored filter by bug",
          "Customer has no region",
          "Formula missing brace",
        ],
        answer: 0,
        explanationAr: "ترتيب العمليات: سياق ثم FIXED ثم فلتر بُعد.",
        explanationEn: "Order: context, then FIXED, then dimension filter.",
      },
      {
        questionAr: "مجاميع عملاء 150 و70 و30. متوسط العميل؟",
        questionEn: "Customer totals 150, 70, 30. Average customer?",
        optionsAr: ["62.5", "83.3", "250", "50"],
        optionsEn: ["62.5", "83.3", "250", "50"],
        answer: 1,
        explanationAr: "250 على 3 عملاء يساوي 83.3.",
        explanationEn: "250 over 3 customers equals 83.3.",
      },
    ],
  },
];
