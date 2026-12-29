import type { CourseLesson } from "@/data/course-types";

export const tableauUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "tableau-parameters-what-if-analysis",
    titleAr:
      "المعاملات وتحليل ماذا لو (Parameters & What-If): عتبات ديناميكية وسيناريوهات بيد المستخدم",
    titleEn:
      "Parameters and what-if analysis: dynamic thresholds and user-driven scenarios",
    summaryAr:
      "تبني معاملات تفاعلية يتحكم بها المستخدم: عتبة مبيعات ديناميكية، هدف قابل للتعديل، اختيار مقياس معروض، وتحليل ماذا لو لخصم وسعر، مع فهم أن المعامل قيمة واحدة يغذي صيغًا وفلاتر لا حقل بيانات.",
    summaryEn:
      "Build interactive parameters users control: dynamic sales threshold, adjustable target, selectable displayed measure, and discount/price what-if analysis, understanding a parameter is a single value feeding formulas and filters, not a data field.",
    duration: "90 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/parameters_create.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "إنشاء معامل رقمي ونصي وقائمة قيم وإظهاره للمستخدم.",
      "استخدام معامل في حقل محسوب وفلتر وعنوان ديناميكي.",
      "بناء اختيار مقياس معروض بـCASE على معامل نصي.",
      "تحليل ماذا لو: أثر خصم على إيراد وربح بسيناريوهات.",
      "التمييز بين معامل وفلتر وحقل بيانات.",
    ],
    objectivesEn: [
      "Create numeric, text, and list parameters and show them to users.",
      "Use a parameter in a calculated field, filter, and dynamic title.",
      "Build selectable displayed measure with CASE on a text parameter.",
      "What-if analysis: discount effect on revenue and profit scenarios.",
      "Distinguish parameter from filter and data field.",
    ],
    explanationAr: [
      "المعامل (Parameter) قيمة واحدة يختارها المستخدم من منزلق أو قائمة، تغذي صيغًا وفلاتر وعناوين. هو ليس حقلًا في البيانات ولا فلترًا بذاته؛ بلا صيغة تستخدمه لا يفعل شيئًا. قوته أن سؤال «ماذا لو رفعنا العتبة؟» يصبح تجربة فورية بيد المدير بدل طلب تقرير جديد كل مرة.",
      "أنماطه الذهبية: عتبة ديناميكية لتلوين من فوق الهدف، اختيار مقياس (مبيعات/ربح/طلبات) في رسم واحد بـCASE، هدف شهري قابل للتعديل لخط مرجعي، وسيناريو خصم يحسب إيرادًا افتراضيًا. كل نمط صيغة قصيرة تربط المعامل بالحساب.",
      "احذر معاملًا بلا حدود أو شرح: منزلق خصم حتى 90% يدعو لسيناريوهات عبثية، وعنوان لا يذكر القيمة الحالية يخفي افتراض الرسم. حدّد نطاقًا واقعيًا وخطوة مناسبة واعرض القيمة في العنوان ديناميكيًا.",
    ],
    explanationEn: [
      "A parameter is a single user-chosen value from slider or list feeding formulas, filters, and titles. It is not a data field nor a filter by itself; without a formula using it, it does nothing. Its power: 'what if we raise the threshold?' becomes a manager's instant experiment instead of a new report request each time.",
      "Golden patterns: dynamic threshold coloring above-target, measure selection (sales/profit/orders) in one chart via CASE, adjustable monthly target for a reference line, discount scenario computing hypothetical revenue. Each pattern is a short formula linking parameter to calculation.",
      "Beware unbounded, unexplained parameters: a discount slider to 90% invites absurd scenarios, and a title omitting current value hides the chart's assumption. Set realistic range and step, and show the value dynamically in the title.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عتبة مبيعات بمنزلق",
          en: "Start here: easy example first—sales threshold slider",
        },
        paragraphs: {
          ar: [
            "(1) أنشئ معامل Threshold رقميًا قيمته 80 ونطاقه 0 إلى 150 وخطوته 10، وأظهره منزلقًا.",
            "(2) حقل AboveThreshold: [Sales] >= [Threshold] يعطي True أو False لكل منطقة.",
            "(3) اسحبه إلى Color في أعمدة مناطق 120/90/60/30؛ عند عتبة 80 تتلون Cairo وGiza بلون النجاح وباقيهما رمادي.",
            "(4) حرّك المنزلق إلى 100؛ تبقى Cairo وحدها فوق العتبة. وإلى 50 تنضم Alexandria أيضًا.",
            "(5) ضع المعامل في العنوان: «مناطق فوق عتبة <Threshold>» فيتحدث العنوان مع المنزلق ويعرف القارئ الافتراض.",
          ],
          en: [
            "(1) Create numeric Threshold parameter value 80, range 0 to 150, step 10, show as slider.",
            "(2) AboveThreshold field [Sales] >= [Threshold] gives True/False per region.",
            "(3) Drag to Color on region bars 120/90/60/30; at threshold 80, Cairo and Giza take success color, rest gray.",
            "(4) Move slider to 100; only Cairo stays above. At 50, Alexandria joins too.",
            "(5) Put parameter in title 'Regions above threshold <Threshold>' so title updates and readers know the assumption.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Parameter [Threshold] = 80 (range 0-150, step 10)\nAboveThreshold: [Sales] >= [Threshold]\nCairo 120 True | Giza 90 True | Alexandria 60 False | Mansoura 30 False",
          explanation: {
            ar: "معامل واحد يغذي صيغة لون وعنوانًا ديناميكيًا.",
            en: "One parameter feeding a color formula and dynamic title.",
          },
          expectedOutput:
            "عتبة 80: منطقتان فوقها؛ عتبة 100: واحدة؛ عتبة 50: ثلاث",
        },
      },
      {
        title: {
          ar: "اختيار مقياس وسيناريو خصم",
          en: "Measure selection and discount scenario",
        },
        paragraphs: {
          ar: [
            "اختيار المقياس: معامل نصي MeasureChoice قيمه Sales وProfit وOrders، وحقل SelectedMeasure بصيغة CASE [MeasureChoice] WHEN 'Sales' THEN SUM([Sales]) WHEN 'Profit' THEN SUM([Profit]) ELSE COUNT([OrderID]) END. رسم واحد يخدم ثلاثة أسئلة، لكن انتبه لاختلاف الوحدات والمقاييس؛ عنوان ديناميكي باسم المقياس واجب.",
            "سيناريو الخصم: إيراد حالي 1000 وتكلفة 700 وربح 300. خصم إضافي 10% بلا نمو حجم يجعل الإيراد 900 والربح 200 هبوطًا 33.3%. إن رفع الحجم 20% يصبح الإيراد 1080 والربح بافتراض تكلفة متغيرة متناسبة 840 تكلفة و240 ربحًا؛ المعاملان (خصم ونمو) يكشفان أن الخصم يحتاج نموًا كبيرًا ليعوض، وهذا قرار لا مجرد رسم.",
          ],
          en: [
            "Measure selection: text parameter MeasureChoice with Sales, Profit, Orders, and SelectedMeasure via CASE [MeasureChoice] WHEN 'Sales' THEN SUM([Sales]) WHEN 'Profit' THEN SUM([Profit]) ELSE COUNT([OrderID]) END. One chart serves three questions, but mind differing units and scales; a dynamic title naming the measure is mandatory.",
            "Discount scenario: current revenue 1000, cost 700, profit 300. Extra 10% discount with no volume growth makes revenue 900 and profit 200, down 33.3%. If volume rises 20%, revenue becomes 1080 with proportional variable cost 840 and profit 240; two parameters (discount, growth) reveal discount needs large growth to pay back—a decision, not just a chart.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "CASE [MeasureChoice] WHEN 'Sales' THEN SUM([Sales]) WHEN 'Profit' THEN SUM([Profit]) ELSE COUNT([OrderID]) END\nDiscount 10%, no growth: revenue 900, profit 200 (-33.3%)",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "مقياس مختار بـCASE؛ خصم 10% بلا نمو يخفض الربح ثلثًا",
        },
        table: {
          title: {
            ar: "جدول قرار: معامل أم فلتر؟",
            en: "Decision table: parameter or filter?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "عتبة أو هدف يجرّبه المستخدم",
                "معامل يغذي صيغة لون/خط",
                "قيمة واحدة بسيناريوهات فورية",
              ],
              cellsEn: [
                "Threshold/target user experiments with",
                "Parameter feeding color/line formula",
                "Single value, instant scenarios",
              ],
            },
            {
              cellsAr: [
                "اختيار فئات ظاهرة من قائمة",
                "فلتر بُعد",
                "يختار صفوفًا لا قيمة حسابية",
              ],
              cellsEn: [
                "Selecting visible categories from list",
                "Dimension filter",
                "Chooses rows, not a calculation value",
              ],
            },
            {
              cellsAr: [
                "تبديل مقياس معروض",
                "معامل نصي + CASE",
                "رسم واحد بعناوين ديناميكية",
              ],
              cellsEn: [
                "Switching displayed measure",
                "Text parameter + CASE",
                "One chart, dynamic titles",
              ],
            },
            {
              cellsAr: [
                "قيمة ثابتة من البيانات",
                "حقل بيانات أو ثابت موثق",
                "لا داعي لمعامل بلا تجربة",
              ],
              cellsEn: [
                "Fixed value from data",
                "Data field or documented constant",
                "No parameter without experimentation",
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
          ar: "خطأ: معامل بلا صيغة تستخدمه",
          en: "Mistake: parameter with no formula using it",
        },
        body: {
          ar: "المنزلق يتحرك ولا يتغير شيء؛ اربطه بحقل أو فلتر أو خط مرجعي.",
          en: "Slider moves, nothing changes; link it to field, filter, or reference line.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نطاق عبثي بلا حدود واقعية",
          en: "Mistake: absurd unbounded range",
        },
        body: {
          ar: "خصم حتى 90% سيناريو مضلل؛ حدّد نطاق عمل واقعيًا وخطوة مناسبة.",
          en: "Discount to 90% is a misleading scenario; set realistic business range and step.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عنوان يخفي قيمة المعامل",
          en: "Mistake: title hiding parameter value",
        },
        body: {
          ar: "قارئ لا يعرف افتراض الرسم؛ اعرض القيمة ديناميكيًا في العنوان.",
          en: "Reader cannot know chart assumption; show value dynamically in title.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عتبة بيدك",
          en: "Exercise: threshold by hand",
        },
        prompt: {
          ar: "مناطق 120/90/60/30 وعتبة 60. من فوقها أو عندها؟ وعند عتبة 91؟",
          en: "Regions 120/90/60/30, threshold 60. Who is at/above? At threshold 91?",
        },
        requirements: {
          ar: ["عند 60: ثلاث مناطق (120،90،60).", "عند 91: واحدة (120)."],
          en: ["At 60: three regions (120, 90, 60).", "At 91: one (120)."],
        },
        hint: {
          ar: ">= تشمل المساوي للعتبة.",
          en: "'>=' includes equal to threshold.",
        },
        solution: {
          language: "tableau",
          code: "[Sales] >= [Threshold]\nThreshold 60 -> Cairo, Giza, Alexandria True\nThreshold 91 -> Cairo only True",
          explanation: {
            ar: "عتبة تغير مجموعة النجاح فورًا.",
            en: "Threshold instantly changes success set.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريو خصم",
          en: "Exercise: discount scenario",
        },
        prompt: {
          ar: "إيراد 2000 وتكلفة 1200. خصم 5% بلا نمو: إيراد وربح جديدان ونسبة هبوط الربح؟",
          en: "Revenue 2000, cost 1200. 5% discount, no growth: new revenue, profit, profit drop percent?",
        },
        requirements: {
          ar: ["إيراد 1900 وربح 700.", "هبوط ربح 12.5% من 800."],
          en: ["Revenue 1900, profit 700.", "Profit drop 12.5% from 800."],
        },
        hint: {
          ar: "الخصم يأكل الإيراد والتكلفة ثابتة هنا.",
          en: "Discount eats revenue; cost fixed here.",
        },
        solution: {
          language: "tableau",
          code: "Revenue: 2000 x 0.95 = 1900\nProfit: 1900-1200 = 700 (was 800, -12.5%)",
          explanation: {
            ar: "خصم صغير يضرب الربح بنسبة أكبر.",
            en: "Small discount hits profit proportionally harder.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعامل قيمة مستخدم واحدة تغذي صيغًا لا حقل بيانات.",
      "بلا صيغة تستخدمه لا يفعل المعامل شيئًا.",
      "عتبة واختيار مقياس وسيناريو أنماطه الذهبية.",
      "نطاق واقعي وعنوان ديناميكي بقيمته واجبان.",
      "ماذا لو يكشف كلفة قرار قبل اتخاذه.",
    ],
    takeawaysEn: [
      "A parameter is one user value feeding formulas, not a data field.",
      "Without a formula using it, a parameter does nothing.",
      "Threshold, measure choice, scenario are golden patterns.",
      "Realistic range and dynamic title value are mandatory.",
      "What-if reveals decision cost before deciding.",
    ],
    glossary: [
      {
        term: "Parameter",
        termAr: "معامل",
        definition: {
          ar: "معامل: قيمة مستخدم واحدة للصيغ.",
          en: "Single user value for formulas.",
        },
      },
      {
        term: "What-If Analysis",
        termAr: "What-If Analysis",
        definition: {
          ar: "تحليل ماذا لو بسيناريوهات افتراضية.",
          en: "Hypothetical scenario analysis.",
        },
      },
      {
        term: "Dynamic Title",
        termAr: "Dynamic Title",
        definition: {
          ar: "عنوان يتحدث بقيمة المعامل الحالية.",
          en: "Title updating with current parameter.",
        },
      },
      {
        term: "Threshold",
        termAr: "Threshold",
        definition: {
          ar: "عتبة حدية للتصنيف أو التلوين.",
          en: "Boundary value for class or color.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Parameter [Threshold] = 80 (range 0-150, step 10)\nAboveThreshold: [Sales] >= [Threshold]\nCairo 120 True | Giza 90 True | Alexandria 60 False | Mansoura 30 False",
    quiz: [
      {
        questionAr: "حرّكت منزلق معامل ولم يتغير الرسم. السبب الأرجح؟",
        questionEn:
          "You moved a parameter slider and chart did not change. Likeliest cause?",
        optionsAr: [
          "المعامل يحتاج إعادة تشغيل",
          "الألوان ثابتة دائمًا",
          "البيانات فارغة",
          "لا صيغة أو فلتر يستخدم المعامل",
        ],
        optionsEn: [
          "Parameter needs restart",
          "Colors always fixed",
          "Data is empty",
          "No formula or filter uses the parameter",
        ],
        answer: 3,
        explanationAr: "المعامل وحده قيمة خاملة؛ الصيغة تحييه.",
        explanationEn: "Parameter alone is inert value; formula animates it.",
      },
      {
        questionAr: "اختيار مناطق ظاهرة من قائمة. الأداة الصحيحة؟",
        questionEn: "Selecting visible regions from a list. Correct tool?",
        optionsAr: ["فلتر بُعد لا معامل", "معامل رقمي", "حساب جدولي", "LOD"],
        optionsEn: [
          "Dimension filter, not parameter",
          "Numeric parameter",
          "Table calculation",
          "LOD",
        ],
        answer: 0,
        explanationAr: "الفلتر يختار صفوفًا؛ المعامل قيمة حسابية واحدة.",
        explanationEn:
          "Filters choose rows; parameters are one calculation value.",
      },
      {
        questionAr:
          "إيراد 1000 ربح 300، خصم 10% بلا نمو وتكلفة ثابتة 700. الربح؟",
        questionEn:
          "Revenue 1000 profit 300, 10% discount no growth, fixed cost 700. Profit?",
        optionsAr: ["270 بهبوط 10%", "200 بهبوط ثلث الربح", "300 ثابت", "90"],
        optionsEn: [
          "270, down 10%",
          "200, profit down a third",
          "300 fixed",
          "90",
        ],
        answer: 1,
        explanationAr: "إيراد 900 ناقص تكلفة 700 يساوي 200.",
        explanationEn: "Revenue 900 minus cost 700 equals 200.",
      },
      {
        questionAr: "مناطق 120/90/60/30 عتبة 80 بصيغة أكبر أو يساوي. كم فوقها؟",
        questionEn:
          "Regions 120/90/60/30, threshold 80, greater-or-equal. How many above?",
        optionsAr: ["3", "1", "2", "4"],
        optionsEn: ["3", "1", "2", "4"],
        answer: 2,
        explanationAr: "120 و90 فقط عند أو فوق 80.",
        explanationEn: "Only 120 and 90 are at or above 80.",
      },
    ],
  },
  {
    slug: "tableau-sets-topn-dynamic-segmentation",
    titleAr:
      "المجموعات (Sets) وتقسيم ديناميكي: داخل/خارج وTop N ومجموعات مركبة",
    titleEn: "Sets and dynamic segmentation: in/out, Top N, and combined sets",
    summaryAr:
      "تبني مجموعات ثابتة وديناميكية في Tableau لتصنيف عملاء ومنتجات داخل/خارج، Top N يتحدث مع البيانات، ومجموعات مركبة بتقاطع واتحاد وفرق، وتفرق بين Set وGroup وفلتر.",
    summaryEn:
      "Build fixed and dynamic sets in Tableau classifying customers and products in/out, Top N updating with data, and combined sets by intersection, union, and difference, distinguishing set from group and filter.",
    duration: "75 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/sortgroup_sets_create.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "إنشاء مجموعة ثابتة من علامات مختارة وديناميكية بشرط.",
      "بناء Top N ديناميكي بمقياس وعدد قابل للتعديل.",
      "استخدام In/Out لتلوين وتصنيف بلا حذف بيانات.",
      "دمج مجموعات بتقاطع واتحاد وفرق لشرائح مركبة.",
      "التمييز بين Set وGroup وفلتر ومتى يستخدم كل.",
    ],
    objectivesEn: [
      "Create fixed sets from selected marks and dynamic sets by condition.",
      "Build dynamic Top N by measure with adjustable count.",
      "Use In/Out for coloring and classification without deleting data.",
      "Combine sets by intersection, union, difference for compound segments.",
      "Distinguish set, group, and filter and when each applies.",
    ],
    explanationAr: [
      "المجموعة (Set) تصنيف ثنائي لأعضاء بُعد: داخل (In) أو خارج (Out) بناء على شرط أو اختيار أو ترتيب Top N. بخلاف الفلتر الذي يخفي، المجموعة تصنّف وتبقي الكل ظاهرًا ملونًا أو مصنفًا، فتقارن الشريحة ببقية السوق في رسم واحد.",
      "المجموعة الثابتة لقطة أعضاء اخترتهم يدويًا لا تتحدث، والديناميكية شرط يعيد التقييم مع كل تحديث بيانات: عملاء مبيعاتهم فوق 1000، أعلى 10 منتجات ربحًا. Top N ديناميكي يتغير أعضاؤه بنمو البيانات، وهذا مقصود لتقارير حية وخطير لتقارير مقارنة تاريخية يجب تثبيت أعضائها.",
      "المجموعات المركبة تجمع منطقًا: تقاطع (أعلى مبيعات وأعلى ربح)، اتحاد (أي منهما)، فرق (مبيعات عالية ربح منخفض = مشكلة تسعير). شرائح مركبة كهذه قلب تحليل عملاء ومنتجات احترافي.",
    ],
    explanationEn: [
      "A set is a binary classification of dimension members: In or Out by condition, selection, or Top N rank. Unlike a filter that hides, a set classifies and keeps everything visible colored or categorized, comparing the segment with the rest of market in one chart.",
      "A fixed set is a snapshot of hand-picked members that never updates; a dynamic set is a condition re-evaluated each data refresh: customers with sales above 1000, top 10 products by profit. Dynamic Top N membership changes as data grows—intended for live reports, dangerous for historical comparison reports whose members must be fixed.",
      "Combined sets apply logic: intersection (top sales and top profit), union (either), difference (high sales low profit = pricing problem). Such compound segments are the heart of professional customer and product analysis.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أعلى منطقتين داخل المجموعة",
          en: "Start here: easy example first—top two regions in the set",
        },
        paragraphs: {
          ar: [
            "(1) مناطق مبيعاتها 120/90/60/30. انقر Region بالزر الأيمن واختر Create ثم Set.",
            "(2) في تبويب Top اختر By Field ثم Top 2 بالمبيعات SUM تنازليًا وسمّها TopRegions.",
            "(3) اسحب المجموعة إلى Color؛ Cairo وGiza داخل (In) بلون، وAlexandria وMansoura خارج (Out) رمادي، والكل ظاهر.",
            "(4) مجموع الداخل 210 من 300 أي 70%، والخارج 90 أي 30%؛ مقارنة شريحة بسوق في رسم واحد.",
            "(5) غيّر Mansoura إلى 200 وحدّث؛ تدخل المجموعة ديناميكيًا وتخرج Giza، لأن Top 2 شرط حي لا لقطة.",
          ],
          en: [
            "(1) Regions sales 120/90/60/30. Right-click Region, Create, then Set.",
            "(2) On Top tab choose By Field, Top 2 by SUM Sales descending, name it TopRegions.",
            "(3) Drag set to Color; Cairo and Giza In colored, Alexandria and Mansoura Out gray, all visible.",
            "(4) In total 210 of 300 = 70%, Out 90 = 30%; segment vs market in one chart.",
            "(5) Change Mansoura to 200 and refresh; it enters dynamically and Giza leaves, because Top 2 is a live condition, not snapshot.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Set TopRegions = Top 2 by SUM([Sales])\nIn: Cairo 120 + Giza 90 = 210 (70%)\nOut: Alexandria 60 + Mansoura 30 = 90 (30%)",
          explanation: {
            ar: "مجموعة Top 2 ديناميكية تصنّف بلا إخفاء.",
            en: "Dynamic Top 2 set classifying without hiding.",
          },
          expectedOutput: "داخل المجموعة 210 (70%)، خارجها 90 (30%)، الكل ظاهر",
        },
      },
      {
        title: {
          ar: "مجموعات مركبة وشرائح عملاء",
          en: "Combined sets and customer segments",
        },
        paragraphs: {
          ar: [
            "شريحة ذهبية: عملاء أعلى 20% مبيعات وتقاطعهم مع مشترين آخر 90 يومًا = عملاء قيمة نشطون يستحقون حماية. وشريحة خطر: مبيعات عالية فرق ربح منخفض = حجم بلا جدوى يراجع تسعيره أو تكلفته. المجموعات المركبة تحول أسئلة إدارية مركبة إلى تصنيف بصري فوري.",
            "فرّق الأدوات: Group يدمج فئات في فئة واحدة دائمة (مدن صغيرة في أخرى)، Set يصنّف داخل/خارج بشرط حي، فلتر يخفي صفوفًا من الحساب والعرض. اختيار خاطئ يعني إما فقدان مقارنة السوق أو تجميد شريحة يجب أن تتحرك.",
          ],
          en: [
            "Golden segment: top 20% customers by sales intersected with buyers in last 90 days = active value customers worth protecting. Danger segment: high sales difference low profit = volume without worth, review pricing or cost. Combined sets turn compound management questions into instant visual classification.",
            "Distinguish tools: group merges categories into one permanent category (small cities into Other), set classifies In/Out by live condition, filter hides rows from calculation and view. Wrong choice means losing market comparison or freezing a segment that should move.",
          ],
        },
        code: {
          language: "tableau",
          snippet:
            "Golden = TopSalesCustomers INTERSECT RecentBuyers\nDanger = HighSales EXCEPT HighProfit  -- volume without profit",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "تقاطع قيمة نشطة؛ فرق حجم بلا ربح",
        },
        table: {
          title: {
            ar: "جدول قرار: مجموعة أم مجموعة فئات أم فلتر؟",
            en: "Decision table: set, group, or filter?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "شريحة حية تقارن ببقية السوق",
                "Set ديناميكية In/Out",
                "تصنيف بلا إخفاء يتحدث",
              ],
              cellsEn: [
                "Live segment compared with market",
                "Dynamic In/Out set",
                "Classification without hiding, updates",
              ],
            },
            {
              cellsAr: [
                "دمج فئات صغيرة في أخرى",
                "Group",
                "فئة واحدة دائمة للعرض",
              ],
              cellsEn: [
                "Merging small categories into Other",
                "Group",
                "One permanent display category",
              ],
            },
            {
              cellsAr: [
                "إزالة صفوف من حساب وعرض",
                "فلتر بُعد",
                "اختفاء كامل من النتيجة",
              ],
              cellsEn: [
                "Removing rows from calculation and view",
                "Dimension filter",
                "Complete disappearance from result",
              ],
            },
            {
              cellsAr: [
                "لقطة أعضاء لتقرير تاريخي",
                "Set ثابتة مختارة",
                "أعضاء مجمدون للمقارنة العادلة",
              ],
              cellsEn: [
                "Member snapshot for historical report",
                "Fixed selected set",
                "Frozen members for fair comparison",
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
          ar: "خطأ: فلتر بدل مجموعة فيفقد السوق",
          en: "Mistake: filter instead of set loses market",
        },
        body: {
          ar: "إخفاء الباقي يمنع مقارنة الشريحة بالكل؛ المجموعة تبقي الكل مصنفًا.",
          en: "Hiding the rest prevents segment-vs-whole comparison; set keeps all classified.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: Top N ديناميكي في مقارنة تاريخية",
          en: "Mistake: dynamic Top N in historical comparison",
        },
        body: {
          ar: "الأعضاء يتغيرون فيبدو نمو وهمي؛ ثبّت مجموعة اللقطة للمقارنة.",
          en: "Members change creating phantom growth; fix snapshot set for comparison.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط Set بـGroup",
          en: "Mistake: confusing set with group",
        },
        body: {
          ar: "المجموعة شرط حي داخل/خارج، والدمج فئة دائمة؛ الخلط يجمد أو يخفي خطأ.",
          en: "Set is live In/Out condition, group permanent category; confusion freezes or hides wrongly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموعة شرطية",
          en: "Exercise: condition set",
        },
        prompt: {
          ar: "عملاء مبيعاتهم 1500 و800 و2000 و400. مجموعة فوق 1000: من داخل ومجموعهم وحصتهم؟",
          en: "Customers sales 1500, 800, 2000, 400. Set above 1000: who is in, their total and share?",
        },
        requirements: {
          ar: ["داخل: 1500 و2000 مجموع 3500.", "حصة 3500/4700 نحو 74.5%."],
          en: [
            "In: 1500 and 2000, total 3500.",
            "Share 3500/4700 about 74.5%.",
          ],
        },
        hint: {
          ar: "المجموع الكلي 4700.",
          en: "Grand total 4700.",
        },
        solution: {
          language: "text",
          code: "In: 1500+2000=3500\nOut: 800+400=1200\nShare In: 3500/4700=74.5%",
          explanation: {
            ar: "شريحة قيمة تهيمن على المبيعات.",
            en: "Value segment dominating sales.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شريحة مركبة",
          en: "Exercise: compound segment",
        },
        prompt: {
          ar: "صمم مجموعتين ودمجهما لعملاء قيمة مهددين: مبيعات عالية ولم يشتروا منذ 90 يومًا.",
          en: "Design two sets and combine for at-risk value customers: high sales, no purchase in 90 days.",
        },
        requirements: {
          ar: ["مجموعة مبيعات عالية بشرط أو Top.", "فرقها عن المشترين حديثًا."],
          en: [
            "High-sales set by condition or Top.",
            "Difference from recent buyers.",
          ],
        },
        hint: {
          ar: "قيمة عالية ناقص نشاط حديث.",
          en: "High value minus recent activity.",
        },
        solution: {
          language: "text",
          code: "HighValue = Top 20% by SUM(Sales)\nRecent = MAX(OrderDate) within 90 days\nAtRisk = HighValue EXCEPT Recent",
          explanation: {
            ar: "شريحة إنقاذ جاهزة لحملة استرجاع.",
            en: "Rescue segment ready for win-back campaign.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المجموعة تصنيف داخل/خارج يبقي السوق كله ظاهرًا.",
      "الديناميكية شرط حي والثابتة لقطة مجمدة.",
      "Top N يتحدث أعضاؤه مع نمو البيانات.",
      "تقاطع واتحاد وفرق يبنون شرائح مركبة إدارية.",
      "فرّق Set عن Group وعن فلتر قبل الاختيار.",
    ],
    takeawaysEn: [
      "A set is In/Out classification keeping whole market visible.",
      "Dynamic is a live condition; fixed is a frozen snapshot.",
      "Top N membership updates as data grows.",
      "Intersection, union, difference build compound management segments.",
      "Distinguish set, group, and filter before choosing.",
    ],
    glossary: [
      {
        term: "Set",
        termAr: "Set",
        definition: {
          ar: "مجموعة تصنيف داخل/خارج بشرط أو اختيار.",
          en: "In/Out classification by condition or selection.",
        },
      },
      {
        term: "Top N",
        termAr: "Top N",
        definition: {
          ar: "أعلى N أعضاء بمقياس ترتيب.",
          en: "Highest N members by ranking measure.",
        },
      },
      {
        term: "Combined Set",
        termAr: "Combined Set",
        definition: {
          ar: "مجموعة مركبة بتقاطع أو اتحاد أو فرق.",
          en: "Set combined by intersection, union, difference.",
        },
      },
      {
        term: "Group",
        termAr: "Group",
        definition: {
          ar: "دمج فئات في فئة عرض واحدة.",
          en: "Merging categories into one display category.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Set TopRegions = Top 2 by SUM([Sales])\nIn: Cairo 120 + Giza 90 = 210 (70%)\nOut: Alexandria 60 + Mansoura 30 = 90 (30%)",
    quiz: [
      {
        questionAr:
          "تريد شريحة عملاء قيمة مقارنة ببقية السوق في رسم واحد. الأداة؟",
        questionEn:
          "You want value-customer segment compared with rest of market in one chart. Tool?",
        optionsAr: [
          "مجموعة In/Out تبقي الكل ظاهرًا مصنفًا",
          "فلتر يخفي الباقي",
          "حذف العملاء الصغار",
          "رسم منفصل لكل عميل",
        ],
        optionsEn: [
          "In/Out set keeping all visible classified",
          "Filter hiding the rest",
          "Delete small customers",
          "Separate chart per customer",
        ],
        answer: 0,
        explanationAr: "المجموعة تصنّف بلا إخفاء فتظهر الشريحة والسوق معًا.",
        explanationEn:
          "Sets classify without hiding, showing segment and market together.",
      },
      {
        questionAr:
          "تقرير مقارنة سنوية بأعضاء Top 10 تغيروا فظهر نمو وهمي. السبب والإصلاح؟",
        questionEn:
          "Yearly comparison Top 10 members changed, phantom growth appeared. Cause and fix?",
        optionsAr: [
          "ألوان متغيرة",
          "مجموعة ديناميكية؛ ثبّت لقطة أعضاء للمقارنة",
          "فلتر تاريخ",
          "حجم خط",
        ],
        optionsEn: [
          "Changing colors",
          "Dynamic set; fix member snapshot for comparison",
          "Date filter",
          "Font size",
        ],
        answer: 1,
        explanationAr:
          "الديناميكية حية بطبيعتها؛ المقارنة التاريخية تحتاج أعضاء مجمدين.",
        explanationEn:
          "Dynamic is live by nature; historical comparison needs frozen members.",
      },
      {
        questionAr: "مبيعات عالية وربح منخفض شريحة خطر. عملية المجموعات؟",
        questionEn: "High sales low profit danger segment. Set operation?",
        optionsAr: [
          "تقاطع الاثنتين",
          "اتحاد الاثنتين",
          "فرق: عالية المبيعات ناقص عالية الربح",
          "حذف الاثنتين",
        ],
        optionsEn: [
          "Intersection of both",
          "Union of both",
          "Difference: high sales minus high profit",
          "Delete both",
        ],
        answer: 2,
        explanationAr: "الفرق يعزل حجمًا بلا جدوى لمراجعة تسعير أو تكلفة.",
        explanationEn:
          "Difference isolates volume without worth for pricing/cost review.",
      },
      {
        questionAr: "مناطق 120/90/60/30 مجموعة Top 2. مجموع الداخل وحصته؟",
        questionEn: "Regions 120/90/60/30, Top 2 set. In total and share?",
        optionsAr: [
          "180 وحصة 60%",
          "120 وحصة 40%",
          "300 وحصة 100%",
          "210 وحصة 70%",
        ],
        optionsEn: [
          "180, share 60%",
          "120, share 40%",
          "300, share 100%",
          "210, share 70%",
        ],
        answer: 3,
        explanationAr: "120+90=210 على 300 يساوي 70%.",
        explanationEn: "120+90=210 over 300 equals 70%.",
      },
    ],
  },
  {
    slug: "tableau-maps-advanced-charts-reference",
    titleAr:
      "الخرائط والرسوم المتقدمة (Maps & Advanced Charts): حرارية وشجرية ورصاصة وصندوق ومحور مزدوج وخطوط مرجعية",
    titleEn:
      "Maps and advanced charts: heatmap, treemap, bullet, box plot, dual axis, and reference lines",
    summaryAr:
      "تبني خرائط جغرافية بمعدلات عادلة لا مجاميع مضللة، ورسومًا متقدمة حرارية وشجرية ورصاصة وصندوقًا ومحورًا مزدوجًا بحذر، مع خطوط مرجعية واتجاه وتوقع بحدود صدق واضحة.",
    summaryEn:
      "Build geographic maps with fair rates not misleading totals, and advanced heatmap, treemap, bullet, box, and dual-axis charts carefully, with reference lines, trend, and forecast within clear honesty limits.",
    duration: "80 دقيقة",
    source: "https://help.tableau.com/current/pro/desktop/en-us/maps_build.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدة الأساسيات — اتصال ومصادر وأبعاد ومقاييس ورسوم وفلاتر.",
      "ستعمل على بيانات متجر واحدة ترافقك حتى المشروع الختامي.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations unit—connection, sources, dimensions, measures, charts, filters.",
      "You work on one store dataset accompanying you to the capstone.",
    ],
    objectivesAr: [
      "بناء خريطة رموز وخريطة ملونة بأدوار جغرافية صحيحة.",
      "تطبيع الخريطة بمعدل لكل فرد أو حصة بدل مجموع خام.",
      "بناء حرارية وشجرية ورصاصة وصندوق لأسئلة مناسبة.",
      "استخدام محور مزدوج ومدمج بوعي بمخاطر التضليل.",
      "إضافة خطوط مرجعية واتجاه وتوقع بحدود تفسير صادقة.",
    ],
    objectivesEn: [
      "Build symbol and filled maps with correct geographic roles.",
      "Normalize maps by per-capita rate or share instead of raw total.",
      "Build heatmap, treemap, bullet, and box plot for fitting questions.",
      "Use dual and combined axes aware of misleading risks.",
      "Add reference lines, trend, and forecast with honest interpretation limits.",
    ],
    explanationAr: [
      "الخريطة تجيب «أين؟» لكنها تخدع بالحجم: محافظة كبيرة سكانًا تتصدر أي مجموع خام. خريطة ملونة (Filled Map) بمعدل مبيعات لكل ألف نسمة أو حصة سوق أعدل من مجموع مطلق، وخريطة رموز (Symbol Map) بحجم نقطة للمبيعات ولون للهامش تفصل مقياسين. دور جغرافي صحيح وأسماء أماكن موحدة شرط قبل أي خريطة، وTableau يولّد إحداثيات لأماكن معروفة.",
      "الرسوم المتقدمة لكل سؤالها: حرارية (Heatmap) نمط منطقة×شهر، شجرية (Treemap) حصص متداخلة بحجم مستطيل، رصاصة (Bullet) أداء مقابل هدف في مساحة صغيرة، صندوق (Box Plot) توزيع ووسيط وشاذات. اختيارها بلا سؤال يناسبها استعراض يخفي الرسالة.",
      "المحور المزدوج (Dual Axis) يقارن مقياسين بمقياسين مختلفين كالمبيعات والهامش، لكنه يوحي بعلاقة قد يصنعها ضبط المحاور. خط مرجعي لمتوسط أو هدف يثري القراءة، وخط اتجاه وتوقع امتداد إحصائي بافتراضات لا نبوءة؛ اعرض فترات ثقة واذكر أن المستقبل قد يكسر النمط.",
    ],
    explanationEn: [
      "Maps answer 'where?' but deceive by size: a populous governorate tops any raw total. A filled map by sales per thousand residents or market share is fairer than absolute total; a symbol map with point size for sales and color for margin separates two measures. Correct geographic roles and unified place names precede any map; Tableau generates coordinates for known places.",
      "Advanced charts each fit a question: heatmap for region-by-month pattern, treemap for nested shares by rectangle size, bullet for performance vs target in small space, box plot for distribution, median, and outliers. Choosing them without a fitting question is showing off that hides the message.",
      "Dual axis compares two measures on different scales like sales and margin, but implies a relationship axis tuning can manufacture. Reference lines for average or target enrich reading; trend lines and forecasts are statistical extensions with assumptions, not prophecy—show confidence intervals and state the future may break the pattern.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خريطة بمعدل عادل",
          en: "Start here: easy example first—a map with a fair rate",
        },
        paragraphs: {
          ar: [
            "(1) منطقتان: A مبيعات 300 وسكان 100 ألف، B مبيعات 200 وسكان 40 ألفًا.",
            "(2) بالمجموع الخام A أكبر. احسب معدلًا: A تساوي 3 لكل ألف، B تساوي 5 لكل ألف؛ B أقوى سوقيًا.",
            "(3) عيّن حقل المنطقة دورًا جغرافيًا واسحب خط العرض والطول المتولدين للرفوف فيظهر أساس الخريطة.",
            "(4) اسحب المعدل إلى Color لخريطة ملونة، أو المبيعات إلى Size والهامش إلى Color لخريطة رموز.",
            "(5) عنوان النتيجة: «B أعلى معدلًا رغم مجموع أقل» مع وحدة لكل ألف نسمة ومصدر سكان وفترته.",
          ],
          en: [
            "(1) Two regions: A sales 300, population 100k; B sales 200, population 40k.",
            "(2) By raw total A is bigger. Rate: A equals 3 per thousand, B equals 5 per thousand; B is the stronger market.",
            "(3) Assign region field a geographic role and drag generated latitude/longitude to shelves; map base appears.",
            "(4) Drag rate to Color for filled map, or sales to Size and margin to Color for symbol map.",
            "(5) Result title: 'B higher rate despite lower total' with per-thousand unit, population source and period.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Region A: 300 sales / 100k pop = 3 per 1k\nRegion B: 200 sales / 40k pop = 5 per 1k\nRaw total says A wins; fair rate says B is stronger",
          explanation: {
            ar: "التطبيع يقلب استنتاج الخريطة من حجم سكان إلى قوة سوق.",
            en: "Normalization flips map conclusion from population size to market strength.",
          },
          expectedOutput:
            "مجموع خام: A أكبر | معدل عادل: B تساوي 5 مقابل 3 لكل ألف",
        },
      },
      {
        title: {
          ar: "حرارية ورصاصة وصندوق ومحور مزدوج بحذر",
          en: "Heatmap, bullet, box, and dual axis with care",
        },
        paragraphs: {
          ar: [
            "حرارية منطقة×شهر تكشف موسمية كل منطقة بلون شدة، ورصاصة تعرض مبيعات فرع مقابل هدفه ونطاقات أداء في سطر واحد للإدارة، وصندوق يبين وسيط زمن توصيل وانتشاره وشاذاته بدل متوسط يخفي ذيلًا مؤلمًا. كل رسم متقدم يجب أن يجيب سؤالًا تعجز عنه الأعمدة البسيطة وإلا فالأعمدة أولى.",
            "محور مزدوج لمبيعات وهامش عبر شهور قد يوحي أن صعود أحدهما يسبب الآخر بضبط مقياسين. بدائل أأمن: رسمان مصطفان بمحور زمن واحد، أو تطبيع كل سلسلة لمؤشر 100 عند البداية. إن استخدمت المزدوج فسمِّ المحورين بوضوح ولا تدّعِ سببية من تزامن بصري.",
          ],
          en: [
            "A region-by-month heatmap reveals each region's seasonality by color intensity; a bullet shows branch sales vs target and performance bands in one management line; a box shows median delivery time, spread, and outliers instead of a mean hiding a painful tail. Every advanced chart must answer a question simple bars cannot, otherwise bars win.",
            "Dual axis for sales and margin across months may imply one causes the other by scale tuning. Safer alternatives: two aligned charts sharing time axis, or indexing each series to 100 at start. If you use dual axis, label both axes clearly and never claim causation from visual synchrony.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Bullet: Branch sales 270 vs target 300 = 90% of target\nBox: median delivery 2 days, IQR 1-4, outliers at 9-12 days",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "رصاصة: 90% من الهدف | صندوق: وسيط يومين وشاذات 9-12 يومًا",
        },
        table: {
          title: {
            ar: "جدول قرار: أي رسم متقدم؟",
            en: "Decision table: which advanced chart?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أين يتركز الأداء جغرافيًا؟",
                "خريطة معدل ملونة أو رموز",
                "معدل عادل لا مجموع سكاني خام",
              ],
              cellsEn: [
                "Where does performance concentrate geographically?",
                "Rate filled or symbol map",
                "Fair rate, not raw population total",
              ],
            },
            {
              cellsAr: [
                "نمط منطقة عبر شهور؟",
                "حرارية شدة لون",
                "موسمية كل منطقة في نظرة",
              ],
              cellsEn: [
                "Region pattern across months?",
                "Color-intensity heatmap",
                "Each region's seasonality at a glance",
              ],
            },
            {
              cellsAr: [
                "أداء فروع مقابل أهداف؟",
                "رصاصة لكل فرع",
                "قيمة وهدف ونطاقات في سطر",
              ],
              cellsEn: [
                "Branch performance vs targets?",
                "Bullet per branch",
                "Value, target, bands in one line",
              ],
            },
            {
              cellsAr: [
                "توزيع وشاذات زمن توصيل؟",
                "صندوق بوسيط وربيعيات",
                "انتشار وذيل لا يخفيه متوسط",
              ],
              cellsEn: [
                "Delivery time distribution and outliers?",
                "Box with median and quartiles",
                "Spread and tail a mean hides",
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
          ar: "خطأ: خريطة مجموع خام لسكان متفاوتين",
          en: "Mistake: raw-total map for unequal populations",
        },
        body: {
          ar: "الأكبر سكانًا يفوز دائمًا؛ طبّع بمعدل أو حصة معلنة المقام.",
          en: "Biggest population always wins; normalize by rate or share with declared denominator.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور مزدوج يصنع علاقة",
          en: "Mistake: dual axis manufacturing relationship",
        },
        body: {
          ar: "ضبط المقياسين يزامن أي منحنيين؛ فضّل رسمين مصطفين أو مؤشر 100.",
          en: "Scale tuning synchronizes any curves; prefer aligned charts or index 100.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع بلا فترة ثقة أو افتراضات",
          en: "Mistake: forecast without confidence or assumptions",
        },
        body: {
          ar: "امتداد خط ليس وعدًا؛ اعرض عدم يقين وحدود النمط التاريخي.",
          en: "Line extension is not a promise; show uncertainty and historical pattern limits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: معدل خريطة",
          en: "Exercise: map rate",
        },
        prompt: {
          ar: "مدينة X مبيعات 400 سكان 200 ألف، Y مبيعات 150 سكان 50 ألفًا. أيهما أقوى معدلًا؟",
          en: "City X sales 400 pop 200k; Y sales 150 pop 50k. Which is stronger by rate?",
        },
        requirements: {
          ar: ["X تساوي 2 لكل ألف.", "Y تساوي 3 لكل ألف فهي أقوى."],
          en: [
            "X equals 2 per thousand.",
            "Y equals 3 per thousand, stronger.",
          ],
        },
        hint: {
          ar: "اقسم على السكان بالألف.",
          en: "Divide by population in thousands.",
        },
        solution: {
          language: "text",
          code: "X: 400/200 = 2 per 1k\nY: 150/50 = 3 per 1k -> Y stronger market",
          explanation: {
            ar: "مجموع X أكبر ومعدل Y أقوى.",
            en: "X total bigger, Y rate stronger.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار متقدم",
          en: "Exercise: advanced choice",
        },
        prompt: {
          ar: "ثلاثة أسئلة: موسمية فروع، أداء مقابل هدف، شاذات توصيل. اختر رسمًا لكل.",
          en: "Three questions: branch seasonality, performance vs target, delivery outliers. Choose a chart each.",
        },
        requirements: {
          ar: ["حرارية، رصاصة، صندوق.", "تعليل بسؤال كل رسم."],
          en: ["Heatmap, bullet, box.", "Justify by each chart's question."],
        },
        hint: {
          ar: "نمط، هدف، توزيع.",
          en: "Pattern, target, distribution.",
        },
        solution: {
          language: "text",
          code: "موسمية فروع: حرارية فرع×شهر\nأداء وهدف: رصاصة\nشاذات توصيل: صندوق",
          explanation: {
            ar: "رسم متقدم لسؤال يناسبه فقط.",
            en: "Advanced chart only for its fitting question.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخريطة العادلة معدل أو حصة لا مجموع سكاني خام.",
      "حرارية للنمط ورصاصة للهدف وصندوق للتوزيع والشاذات.",
      "محور مزدوج قد يصنع علاقة؛ بدائل مصطفة أأمن.",
      "خط مرجعي يثري واتجاه وتوقع بافتراضات معلنة.",
      "رسم متقدم بلا سؤال يناسبه استعراض مضلل.",
    ],
    takeawaysEn: [
      "A fair map is rate or share, not raw population total.",
      "Heatmap for pattern, bullet for target, box for distribution/outliers.",
      "Dual axis can manufacture relationships; aligned alternatives safer.",
      "Reference lines enrich; trend/forecast need declared assumptions.",
      "Advanced chart without fitting question is misleading showmanship.",
    ],
    glossary: [
      {
        term: "Filled Map",
        termAr: "Filled Map",
        definition: {
          ar: "خريطة ملونة بشدة لون لكل منطقة.",
          en: "Map colored by intensity per region.",
        },
      },
      {
        term: "Heatmap",
        termAr: "حرارية",
        definition: {
          ar: "حرارية: شدة لون لنمط بُعدين.",
          en: "Color intensity for two-dimension pattern.",
        },
      },
      {
        term: "Bullet Chart",
        termAr: "رصاصة",
        definition: {
          ar: "رصاصة: أداء مقابل هدف ونطاقات.",
          en: "Performance vs target and bands.",
        },
      },
      {
        term: "Box Plot",
        termAr: "صندوق",
        definition: {
          ar: "صندوق: وسيط وانتشار وشاذات.",
          en: "Median, spread, and outliers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Region A: 300 sales / 100k pop = 3 per 1k\nRegion B: 200 sales / 40k pop = 5 per 1k\nRaw total says A wins; fair rate says B is stronger",
    quiz: [
      {
        questionAr: "محافظة كبيرة تتصدر خريطة مجموع مبيعات خام. شكك الأول؟",
        questionEn:
          "Large governorate tops raw sales total map. First suspicion?",
        optionsAr: [
          "بياناتها خاطئة حتمًا",
          "حجم سكانها لا قوة سوقها؛ طبّع بمعدل",
          "لونها أغمق",
          "حدودها أكبر فقط بلا معنى",
        ],
        optionsEn: [
          "Its data necessarily wrong",
          "Population size, not market strength; normalize by rate",
          "Its color darker",
          "Bigger borders only, meaningless",
        ],
        answer: 1,
        explanationAr: "المجموع الخام يكافئ الحجم؛ المعدل يقارن القوة بعدالة.",
        explanationEn: "Raw total rewards size; rate compares strength fairly.",
      },
      {
        questionAr: "أداء 10 فروع مقابل أهدافها في مساحة إدارة صغيرة. الرسم؟",
        questionEn:
          "Ten branches' performance vs targets in small management space. Chart?",
        optionsAr: ["دائرة", "خريطة فقط", "رصاصة لكل فرع", "نقاط بلا هدف"],
        optionsEn: [
          "Pie",
          "Map only",
          "Bullet per branch",
          "Points without target",
        ],
        answer: 2,
        explanationAr: "الرصاصة تجمع قيمة وهدفًا ونطاقات في سطر مضغوط.",
        explanationEn:
          "Bullet combines value, target, bands in one compact line.",
      },
      {
        questionAr:
          "منحنيان بمحور مزدوج متزامنان تمامًا بعد ضبط مقياسين. استنتاج سببي؟",
        questionEn:
          "Two dual-axis curves perfectly synchronized after scale tuning. Causal conclusion?",
        optionsAr: [
          "نعم سببية مؤكدة",
          "نعم إن الألوان مختلفة",
          "نعم إن العنوان جذاب",
          "لا؛ التزامن قد يصنعه ضبط المحاور",
        ],
        optionsEn: [
          "Yes, proven causation",
          "Yes if colors differ",
          "Yes if title is catchy",
          "No; synchrony may be manufactured by axis tuning",
        ],
        answer: 3,
        explanationAr: "المحور المزدوج يوحي بعلاقة بصرية لا يثبتها.",
        explanationEn: "Dual axis suggests visual relation, never proves it.",
      },
      {
        questionAr: "مبيعات 200 سكان 40 ألفًا. المعدل لكل ألف؟",
        questionEn: "Sales 200, population 40k. Rate per thousand?",
        optionsAr: ["5", "0.2", "200", "8"],
        optionsEn: ["5", "0.2", "200", "8"],
        answer: 0,
        explanationAr: "200 مقسومة على 40 تساوي 5 لكل ألف.",
        explanationEn: "200 divided by 40 equals 5 per thousand.",
      },
    ],
  },
];
