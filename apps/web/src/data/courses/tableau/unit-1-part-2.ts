import type { CourseLesson } from "@/data/course-types";

export const tableauUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "tableau-dimensions-measures-field-types",
    titleAr:
      "الأبعاد والمقاييس وأنواع الحقول (Dimensions, Measures, Field Types): أزرق وأخضر ومنفصل ومتصل",
    titleEn:
      "Dimensions, measures, and field types: blue, green, discrete, and continuous",
    summaryAr:
      "تفهم قلب Tableau: البُعد يقطّع والمقياس يُقاس، الفرق بين منفصل (Discrete) أزرق ومتصل (Continuous) أخضر، أدوار الحقول الجغرافية والتواريخ والتسلسلات الهرمية، وكيف يغيّر تحويل حقل واحد شكل الرسم ومعناه بالكامل.",
    summaryEn:
      "Understand Tableau's core: dimensions slice and measures are measured, discrete blue vs continuous green, geographic/date/hierarchy field roles, and how converting one field completely changes a chart's shape and meaning.",
    duration: "75 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/datafields_typesandroles.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "التمييز بين بُعد (Dimension) ومقياس (Measure) في جزء البيانات.",
      "التمييز بين منفصل أزرق ومتصل أخضر وأثر كل على المحاور واللون.",
      "تحويل حقل بين بُعد ومقياس ومنفصل ومتصل بوعي بالنتيجة.",
      "تعيين أدوار جغرافية وتسلسل هرمي تاريخ/منطقة.",
      "تشخيص رسم خاطئ سببه نوع حقل لا البيانات.",
    ],
    objectivesEn: [
      "Distinguish dimension from measure in the Data pane.",
      "Distinguish discrete blue from continuous green and their axis/color effects.",
      "Convert a field between dimension/measure and discrete/continuous knowingly.",
      "Assign geographic roles and date/region hierarchies.",
      "Diagnose a wrong chart caused by field type, not data.",
    ],
    explanationAr: [
      "البُعد (Dimension) حقل وصفي يقطّع البيانات فئات: منطقة، منتج، شهر. المقياس (Measure) حقل رقمي يُجمّع: مبيعات، ربح، عدد طلبات. في جزء البيانات الأبعاد أعلى والمقاييس أسفل، وعند السحب يجمّع Tableau المقياس افتراضيًا بـSUM ما لم تغيّره إلى متوسط أو عدّ أو غيره؛ نصف أخطاء المبتدئين تجميع افتراضي لم ينتبهوا له.",
      "اللون في الرفوف يخبرك بالنوع: الأزرق منفصل (Discrete) يعطي عناوين فئات منفصلة، والأخضر متصل (Continuous) يعطي محورًا عدديًا متدرجًا. السنة منفصلة تعطي عمودًا لكل سنة، ومتصلة تعطي خطًا زمنيًا متدفقًا. نفس الحقل، معنيان بصريان مختلفان، والاختيار بحسب السؤال: مقارنة فئات أم اتجاه متصل؟",
      "أدوار الحقول تفتح قدرات: تعيين حقل مدينة دورًا جغرافيًا يولّد خطوط طول وعرض للخرائط، والتسلسل الهرمي (Hierarchy) سنة ثم ربع ثم شهر يتيح التنقيب (Drill Down) بنقرة. تصحيح الدور في المصدر مرة يوفر إصلاحًا في كل رسم.",
    ],
    explanationEn: [
      "A dimension is a descriptive field slicing data into categories: region, product, month. A measure is a numeric field that aggregates: sales, profit, order count. Dimensions sit above measures in the Data pane, and on drag Tableau aggregates a measure with SUM by default unless you change it to average, count, or other; half of beginner errors are an unnoticed default aggregation.",
      "Shelf color tells the type: blue discrete gives separate category headers, green continuous gives a graduated numeric axis. Year discrete gives a bar per year; continuous gives a flowing time line. Same field, two visual meanings, chosen by question: category comparison or continuous trend?",
      "Field roles unlock abilities: assigning a city field a geographic role generates latitude/longitude for maps, and a hierarchy (year, quarter, month) enables one-click drill down. Fixing the role once at the source saves fixing every chart.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — نفس السنة بشكلين",
          en: "Start here: easy example first—the same year, two ways",
        },
        paragraphs: {
          ar: [
            "(1) بيانات مبيعات سنوية: 2023=200، 2024=260، 2025=300 (ألف جنيه).",
            "(2) اسحب Year (منفصل أزرق) إلى Columns وSales إلى Rows: ثلاثة أعمدة منفصلة للمقارنة.",
            "(3) انقر Year في الرف واختر Continuous؛ يتحول أخضر ويصبح المحور متصلًا والرسم خط اتجاه.",
            "(4) احسب النمو: من 200 إلى 260 زيادة 30%، ومن 260 إلى 300 زيادة نحو 15.4%؛ النمو يتباطأ رغم ارتفاع القيمة.",
            "(5) قرر: سؤال «أي سنة أكبر؟» أعمدة منفصلة، وسؤال «كيف يتجه النمو؟» خط متصل.",
          ],
          en: [
            "(1) Yearly sales: 2023=200, 2024=260, 2025=300 (thousand EGP).",
            "(2) Drag Year (discrete blue) to Columns and Sales to Rows: three separate comparison bars.",
            "(3) Click Year on the shelf and choose Continuous; it turns green, the axis connects, and the chart becomes a trend line.",
            "(4) Compute growth: 200 to 260 is +30%, 260 to 300 is about +15.4%; growth slows despite rising value.",
            "(5) Decide: 'which year is biggest?' discrete bars; 'how is growth trending?' continuous line.",
          ],
        },
        code: {
          language: "csv",
          snippet: "Year,Sales\n2023,200\n2024,260\n2025,300",
          explanation: {
            ar: "ثلاث سنوات؛ الشكل يتبع نوع الحقل لا البيانات وحدها.",
            en: "Three years; shape follows field type, not data alone.",
          },
          expectedOutput:
            "أعمدة منفصلة: 200، 260، 300 | نمو: +30% ثم +15.4% تقريبًا",
        },
      },
      {
        title: {
          ar: "تجميع افتراضي وأدوار وتسلسلات",
          en: "Default aggregation, roles, and hierarchies",
        },
        paragraphs: {
          ar: [
            "عند سحب Sales يظهر SUM(Sales). إن كان سؤالك عن متوسط قيمة الطلب فالمجموع يضلل لصالح من يبيع كثيرًا رخيصًا؛ غيّر التجميع إلى AVERAGE أو ابنِ مقياسًا محسوبًا مجموعًا على عدّ. اقرأ دائمًا اسم الحقل في الرف بصيغته الكاملة SUM/AVG/COUNT قبل تصديق الرقم.",
            "التسلسل الهرمي منطقة ثم مدينة ثم فرع يتيح تنقيبًا من الإجمالي إلى التفصيل بنقرة +، والدور الجغرافي لمدينة أو محافظة يجهز الخريطة في درس لاحق. رتّب الحقول في مجلدات وأخفِ غير المستخدم؛ جزء بيانات نظيف يسرّع كل تحليل لاحق ويقلل اختيار حقل خاطئ متشابه الاسم.",
          ],
          en: [
            "Dragging Sales shows SUM(Sales). If your question is average order value, the sum misleads toward whoever sells much cheaply; change aggregation to AVERAGE or build a calculated sum-over-count. Always read the full field name on the shelf—SUM/AVG/COUNT—before trusting the number.",
            "A region-city-branch hierarchy enables drill from total to detail with one + click, and a geographic role for city or governorate prepares maps in a later lesson. Organize fields into folders and hide unused ones; a clean Data pane speeds every later analysis and reduces picking a similarly named wrong field.",
          ],
        },
        code: {
          language: "csv",
          snippet:
            "SUM(Sales) = 760  |  AVG yearly = 760/3 = 253.3\nGrowth 2024: 60/200=30%  |  Growth 2025: 40/260=15.4%",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "المجموع 760، المتوسط السنوي 253.3، النمو 30% ثم 15.4%",
        },
        table: {
          title: {
            ar: "جدول قرار: منفصل أم متصل؟",
            en: "Decision table: discrete or continuous?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مقارنة فئات أو سنوات كعناوين",
                "منفصل أزرق",
                "أعمدة وعناوين منفصلة واضحة",
              ],
              cellsEn: [
                "Comparing categories or years as headers",
                "Discrete blue",
                "Separate bars and clear headers",
              ],
            },
            {
              cellsAr: [
                "اتجاه عبر زمن أو قيمة متدرجة",
                "متصل أخضر",
                "محور متدفق وخط اتجاه",
              ],
              cellsEn: [
                "Trend over time or graduated value",
                "Continuous green",
                "Flowing axis and trend line",
              ],
            },
            {
              cellsAr: [
                "لون لفئات متميزة",
                "بُعد منفصل على Color",
                "لون لكل فئة بلا تدرج مضلل",
              ],
              cellsEn: [
                "Color for distinct categories",
                "Discrete dimension on Color",
                "One color per category, no false gradient",
              ],
            },
            {
              cellsAr: [
                "لون لشدة قيمة",
                "مقياس متصل على Color",
                "تدرج لوني يعكس الحجم",
              ],
              cellsEn: [
                "Color for value intensity",
                "Continuous measure on Color",
                "Color gradient reflecting magnitude",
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
          ar: "خطأ: SUM افتراضي لسؤال متوسط",
          en: "Mistake: default SUM for an average question",
        },
        body: {
          ar: "اقرأ SUM/AVG في الرف؛ التجميع الخاطئ رقم صحيح لسؤال آخر.",
          en: "Read SUM/AVG on the shelf; wrong aggregation is a correct number for another question.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سنة متصلة لمقارنة فئات",
          en: "Mistake: continuous year for category comparison",
        },
        body: {
          ar: "الاتصال يوحي بتدفق بين السنوات؛ للمقارنة المنفصلة استخدم الأزرق.",
          en: "Continuity implies flow between years; use blue for separate comparison.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كود منتج رقمي كمقياس",
          en: "Mistake: numeric product code as measure",
        },
        body: {
          ar: "الأكواد والهواتف أبعاد وصفية رغم أرقامها؛ حوّلها لبُعد وإلا جُمعت عبثًا.",
          en: "Codes and phones are descriptive dimensions despite digits; convert or they aggregate absurdly.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: صنّف الحقول",
          en: "Exercise: classify fields",
        },
        prompt: {
          ar: "صنّف: Region، Sales، OrderDate، ProductCode، Profit. بُعد أم مقياس ولماذا؟",
          en: "Classify Region, Sales, OrderDate, ProductCode, Profit: dimension or measure, why?",
        },
        requirements: {
          ar: [
            "ProductCode بُعد رغم رقميته.",
            "OrderDate بُعد زمني قابل للاتصال.",
          ],
          en: [
            "ProductCode is a dimension despite being numeric.",
            "OrderDate is a time dimension, can be continuous.",
          ],
        },
        hint: {
          ar: "اسأل: هل جمع هذا الحقل له معنى؟",
          en: "Ask: does summing this field mean anything?",
        },
        solution: {
          language: "text",
          code: "Region: dimension\nSales: measure (SUM)\nOrderDate: dimension (date, discrete/continuous)\nProductCode: dimension (code, never sum)\nProfit: measure (SUM)",
          explanation: {
            ar: "تصنيف بسؤال معنى الجمع.",
            en: "Classification by the meaning-of-sum question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو متباطئ",
          en: "Exercise: slowing growth",
        },
        prompt: {
          ar: "مبيعات 400 ثم 480 ثم 528. احسب نمو كل سنة واكتب جملة تفسير.",
          en: "Sales 400, then 480, then 528. Compute each year's growth and write an interpretation sentence.",
        },
        requirements: {
          ar: ["+20% ثم +10%.", "قيمة ترتفع ونمو يتباطأ."],
          en: ["+20% then +10%.", "Value rises, growth slows."],
        },
        hint: {
          ar: "النمو فرق مقسوم على السابق.",
          en: "Growth is difference over previous.",
        },
        solution: {
          language: "text",
          code: "480: 80/400 = +20%\n528: 48/480 = +10%\nالمبيعات تنمو لكن بوتيرة أبطأ؛ راقب تشبع السوق",
          explanation: {
            ar: "حساب وتفسير معًا.",
            en: "Calculation with interpretation together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البُعد يقطّع فئات والمقياس يُجمّع رقميًا.",
      "أزرق منفصل لعناوين فئات، أخضر متصل لمحور متدرج.",
      "اقرأ تجميع الرف SUM/AVG قبل تصديق أي رقم.",
      "الأكواد الرقمية أبعاد؛ جمعها عبث.",
      "الأدوار والتسلسلات في المصدر توفر إصلاح كل رسم.",
    ],
    takeawaysEn: [
      "Dimensions slice categories; measures aggregate numerically.",
      "Blue discrete for category headers, green continuous for graduated axes.",
      "Read shelf aggregation SUM/AVG before trusting any number.",
      "Numeric codes are dimensions; summing them is absurd.",
      "Roles and hierarchies at the source save fixing every chart.",
    ],
    glossary: [
      {
        term: "Dimension",
        termAr: "بُعد",
        definition: {
          ar: "بُعد: حقل وصفي يقطّع فئات.",
          en: "Descriptive field slicing categories.",
        },
      },
      {
        term: "Measure",
        termAr: "مقياس",
        definition: {
          ar: "مقياس: حقل رقمي يُجمّع.",
          en: "Numeric field that aggregates.",
        },
      },
      {
        term: "Discrete",
        termAr: "منفصل أزرق",
        definition: {
          ar: "منفصل أزرق: عناوين فئات منفصلة.",
          en: "Blue: separate category headers.",
        },
      },
      {
        term: "Continuous",
        termAr: "متصل أخضر",
        definition: {
          ar: "متصل أخضر: محور متدرج متدفق.",
          en: "Green: graduated flowing axis.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Year,Sales\n2023,200\n2024,260\n2025,300",
    quiz: [
      {
        questionAr: "حقل ProductCode أرقام لكنه ظهر مقياسًا يُجمع. الإصلاح؟",
        questionEn:
          "ProductCode is numeric but appears as a summable measure. Fix?",
        optionsAr: [
          "تحويله إلى بُعد لأنه وصف لا قيمة",
          "تركه فالمجموع مفيد",
          "حذفه من المصدر",
          "جعله تاريخًا",
        ],
        optionsEn: [
          "Convert to dimension; it is a label, not a value",
          "Leave it; the sum is useful",
          "Delete it from source",
          "Make it a date",
        ],
        answer: 0,
        explanationAr: "معنى الجمع هو الاختبار؛ الأكواد لا تُجمع.",
        explanationEn: "Meaning of summing is the test; codes never sum.",
      },
      {
        questionAr: "تريد خط اتجاه مبيعات عبر الشهور. الشهر يكون؟",
        questionEn:
          "You want a sales trend line across months. Month should be?",
        optionsAr: [
          "منفصلًا دائمًا",
          "متصلًا أخضر لمحور زمني متدفق",
          "مقياسًا مجموعًا",
          "مخفيًا",
        ],
        optionsEn: [
          "Always discrete",
          "Continuous green for a flowing time axis",
          "A summed measure",
          "Hidden",
        ],
        answer: 1,
        explanationAr: "الاتجاه يحتاج محورًا متصلًا يرتب الزمن ويصله.",
        explanationEn:
          "Trend needs a continuous axis ordering and connecting time.",
      },
      {
        questionAr: "سؤالك متوسط قيمة الطلب لكن الرف يعرض SUM(Sales). الخطر؟",
        questionEn:
          "Your question is average order value but shelf shows SUM(Sales). Danger?",
        optionsAr: [
          "لا خطر فالمجموع أدق دائمًا",
          "الرسم سيختفي",
          "رقم صحيح لسؤال مختلف يضلل القرار",
          "Tableau سيصححه تلقائيًا",
        ],
        optionsEn: [
          "No danger; sum is always more accurate",
          "Chart will vanish",
          "A correct number for a different question misleads the decision",
          "Tableau auto-corrects it",
        ],
        answer: 2,
        explanationAr: "التجميع الافتراضي أشهر مصدر أرقام مضللة صامتة.",
        explanationEn:
          "Default aggregation is the most common silent misleading-number source.",
      },
      {
        questionAr: "مبيعات 200 ثم 260. النمو؟",
        questionEn: "Sales 200 then 260. Growth?",
        optionsAr: ["60%", "+23%", "260%", "+30%"],
        optionsEn: ["60%", "+23%", "260%", "+30%"],
        answer: 3,
        explanationAr: "الفرق 60 على الأساس 200 يساوي 30%.",
        explanationEn: "Difference 60 over base 200 equals 30%.",
      },
    ],
  },
  {
    slug: "tableau-basic-charts-show-me-choice",
    titleAr:
      "الرسوم الأساسية واختيارها (Basic Charts & Show Me): أعمدة وخطوط ونقاط ودائرة بلا تضليل",
    titleEn:
      "Basic charts and choosing them (Show Me): bars, lines, scatter, and pie without misleading",
    summaryAr:
      "تبني الرسوم الأساسية في Tableau وتختارها بسؤال العمل لا بالزخرفة: أعمدة للمقارنة، خط للاتجاه، نقاط للعلاقة، ودائرة بحدودها الصارمة، مع فرز وتسميات ومحاور صادقة تبدأ من الصفر حيث يجب.",
    summaryEn:
      "Build Tableau's basic charts and choose by business question, not decoration: bars for comparison, line for trend, scatter for relationship, pie within strict limits, with sorting, labels, and honest zero-based axes where required.",
    duration: "80 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/buildexamples_bar.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "بناء أعمدة وخط ونقاط مبعثرة ودائرة في Tableau.",
      "اختيار الرسم بعائلة السؤال: مقارنة، اتجاه، علاقة، حصة.",
      "استخدام Show Me واعيا بحدوده لا منقذًا تلقائيًا.",
      "فرز وتسمية وتلوين بمعنى لا زخرفة.",
      "كشف محور مقصوص ودائرة مزدحمة كتضليل بصري.",
    ],
    objectivesEn: [
      "Build bar, line, scatter, and pie charts in Tableau.",
      "Choose chart by question family: comparison, trend, relationship, share.",
      "Use Show Me aware of its limits, not as an auto-savior.",
      "Sort, label, and color with meaning, not decoration.",
      "Spot truncated axes and crowded pies as visual misleading.",
    ],
    explanationAr: [
      "كل رسم يجيب عائلة سؤال: الأعمدة تقارن فئات، الخط يتبع اتجاهًا زمنيًا، النقاط المبعثرة تكشف علاقة بين مقياسين، الدائرة تعرض حصة من كل لفئات قليلة. اختيار الرسم قبل صياغة السؤال زخرفة؛ صياغة السؤال أولًا تجعل الاختيار شبه تلقائي.",
      "Show Me لوحة تقترح رسومًا بحسب الحقول المحددة، مفيدة للمبتدئ لكنها لا تعرف سؤال عملك ولا حدود التضليل. استخدمها نقطة بداية ثم احكم بنفسك: هل يقارن القارئ الأطوال بسهولة؟ هل المحور يبدأ من صفر للأعمدة؟ هل الألوان تحمل معنى أم ضجيجًا؟",
      "الأعمدة تبدأ من الصفر دائمًا لأن الطول هو الرسالة؛ قص المحور يضخم فروقًا صغيرة كذبًا بصريًا. الدائرة تنهار مع أكثر من خمس فئات أو حصص متقاربة؛ الأعمدة المرتبة أدق وأسرع قراءة في أغلب تقارير العمل.",
    ],
    explanationEn: [
      "Every chart answers a question family: bars compare categories, lines follow time trends, scatter reveals relationships between two measures, pie shows share of whole for few categories. Choosing a chart before phrasing the question is decoration; phrasing first makes choice near-automatic.",
      "Show Me suggests charts from selected fields, helpful for beginners but ignorant of your business question and misleading limits. Use it as a starting point, then judge yourself: can readers compare lengths easily? Do bar axes start at zero? Do colors carry meaning or noise?",
      "Bars always start at zero because length is the message; truncating the axis visually exaggerates small differences. Pie collapses beyond five categories or similar shares; sorted bars are more precise and faster in most business reports.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أربعة أسئلة أربعة رسوم",
          en: "Start here: easy example first—four questions, four charts",
        },
        paragraphs: {
          ar: [
            "(1) مقارنة مناطق 120/90/60/30: أعمدة مرتبة تنازليًا بتسميات قيم.",
            "(2) اتجاه شهور 100/120/90/150: خط زمني بنقاط عند كل شهر، ولاحظ هبوط مارس ثم قفزة أبريل.",
            "(3) علاقة إنفاق إعلان بمبيعات لستة فروع: نقاط مبعثرة، كل نقطة فرع، واتجاه صاعد يعني ارتباطًا لا سببية مؤكدة.",
            "(4) حصة قنوات بيع ثلاث: أونلاين 50% ومتاجر 35% وموزعون 15%: دائرة مقبولة لثلاث فئات، أو أعمدة 100% أدق.",
            "(5) بدّل سؤالًا واحدًا عمدًا (اتجاه بخط دائري) ولاحظ صعوبة القراءة؛ الرسم الخاطئ يخفي إجابة موجودة.",
          ],
          en: [
            "(1) Compare regions 120/90/60/30: descending sorted bars with value labels.",
            "(2) Trend months 100/120/90/150: time line with a point per month; note March dip then April jump.",
            "(3) Ad spend vs sales for six branches: scatter, each point a branch; upward pattern means correlation, not proven causation.",
            "(4) Three channel shares: online 50%, stores 35%, distributors 15%: pie acceptable for three, or 100% bars more precise.",
            "(5) Deliberately mismatch one (trend as pie) and feel reading difficulty; the wrong chart hides an existing answer.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Compare: Cairo 120, Giza 90, Alexandria 60, Mansoura 30 -> sorted bars\nTrend: Jan 100, Feb 120, Mar 90, Apr 150 -> line\nShare: Online 50%, Stores 35%, Distributors 15% -> pie (3 slices) or 100% bar",
          explanation: {
            ar: "نفس نوع الأرقام، رسوم مختلفة بحسب السؤال.",
            en: "Same kind of numbers, different charts by question.",
          },
          expectedOutput:
            "أعمدة للمقارنة، خط للاتجاه، نقاط للعلاقة، حصة ثلاثية بدائرة أو شريط 100%",
        },
      },
      {
        title: {
          ar: "تلوين وتسمية ومحاور صادقة",
          en: "Color, labels, and honest axes",
        },
        paragraphs: {
          ar: [
            "اللون قناة معلومة لا طلاء: لوّن لإبراز فئة واحدة أو شدة قيمة، وأبقِ الباقي رماديًا. قوس قزح لكل عمود يجبر العين على فك شيفرة بلا معنى ويعاقب عمى الألوان. التسمية المباشرة على الأعمدة تغني عن أسطورة بعيدة وتسرّع القراءة.",
            "عنوان الرسم يجب أن يقول النتيجة لا الموضوع: «القاهرة والجيزة 70% من المبيعات» أقوى من «المبيعات حسب المنطقة». أضف وحدة القياس ومصدر البيانات وفترة الزمن في عنوان فرعي؛ رسم بلا وحدة رقم بلا معنى عند إعادة استخدامه في عرض تقديمي.",
          ],
          en: [
            "Color is an information channel, not paint: color to highlight one category or value intensity, keep the rest gray. A rainbow per bar forces decoding without meaning and punishes color blindness. Direct labels on bars replace a distant legend and speed reading.",
            "A chart title should state the result, not the topic: 'Cairo and Giza are 70% of sales' beats 'Sales by region'. Add unit, data source, and time period as subtitle; a chart without units is a meaningless number when reused in a presentation.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Title (topic): Sales by region\nTitle (result): Cairo + Giza = 210 of 300 = 70% of sales",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "عنوان نتيجة: القاهرة والجيزة 70% من المبيعات",
        },
        table: {
          title: {
            ar: "جدول قرار: أي رسم لأي سؤال؟",
            en: "Decision table: which chart for which question?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أي فئة أكبر؟",
                "أعمدة مرتبة من صفر",
                "طول يقارن بدقة وسرعة",
              ],
              cellsEn: [
                "Which category is biggest?",
                "Sorted bars from zero",
                "Length compares precisely and fast",
              ],
            },
            {
              cellsAr: [
                "كيف يتغير عبر الزمن؟",
                "خط زمني بنقاط",
                "اتجاه وموسمية وفجوات ظاهرة",
              ],
              cellsEn: [
                "How does it change over time?",
                "Time line with points",
                "Trend, seasonality, gaps visible",
              ],
            },
            {
              cellsAr: [
                "هل يرتبط مقياسان؟",
                "نقاط مبعثرة",
                "علاقة وشاذات، لا سببية وحده",
              ],
              cellsEn: [
                "Do two measures relate?",
                "Scatter plot",
                "Relationship and outliers, not causation alone",
              ],
            },
            {
              cellsAr: [
                "ما حصة كل جزء؟",
                "أعمدة 100% أو دائرة ≤5 فئات",
                "حصص دقيقة بلا زوايا صعبة",
              ],
              cellsEn: [
                "What is each part's share?",
                "100% bars or pie with ≤5 slices",
                "Precise shares without hard angles",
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
          ar: "خطأ: محور أعمدة مقصوص",
          en: "Mistake: truncated bar axis",
        },
        body: {
          ar: "يضخم فروقًا صغيرة؛ الأعمدة من الصفر دائمًا والخط قد يقص بوعي وإعلان.",
          en: "It exaggerates small differences; bars from zero always, lines may truncate knowingly and declared.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دائرة بعشر فئات",
          en: "Mistake: ten-slice pie",
        },
        body: {
          ar: "الزوايا المتقاربة لا تُقارن؛ أعمدة مرتبة أدق وأسرع.",
          en: "Similar angles cannot be compared; sorted bars are precise and fast.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ألوان قوس قزح بلا معنى",
          en: "Mistake: meaningless rainbow colors",
        },
        body: {
          ar: "اللون معلومة؛ أبرز واحدًا واجعل الباقي رماديًا.",
          en: "Color is information; highlight one, gray the rest.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر الرسم",
          en: "Exercise: choose the chart",
        },
        prompt: {
          ar: "ثلاثة أسئلة: أكبر منتج، مبيعات 24 شهرًا، علاقة سعر بكمية. اختر رسمًا لكل وعلل بجملة.",
          en: "Three questions: biggest product, 24-month sales, price vs quantity relation. Choose a chart each, justify in a sentence.",
        },
        requirements: {
          ar: ["أعمدة، خط، نقاط على الترتيب.", "تعليل بعائلة السؤال."],
          en: [
            "Bars, line, scatter respectively.",
            "Justification by question family.",
          ],
        },
        hint: {
          ar: "قارن، اتبع، اربط.",
          en: "Compare, follow, relate.",
        },
        solution: {
          language: "text",
          code: "أكبر منتج: أعمدة مرتبة\n24 شهرًا: خط زمني\nسعر وكمية: نقاط مبعثرة",
          explanation: {
            ar: "اختيار بعائلة السؤال لا بالذوق.",
            en: "Choice by question family, not taste.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عنوان نتيجة",
          en: "Exercise: result title",
        },
        prompt: {
          ar: "رسم مناطق 120/90/60/30 عنوانه «المبيعات». اكتب عنوان نتيجة ووحدة وفترة.",
          en: "Region chart 120/90/60/30 titled 'Sales'. Write a result title with unit and period.",
        },
        requirements: {
          ar: ["عنوان يذكر 70% أو الأكبر.", "وحدة ألف جنيه وفترة مذكورة."],
          en: [
            "Title citing 70% or the largest.",
            "Unit thousand EGP and period stated.",
          ],
        },
        hint: {
          ar: "اجمع أكبر منطقتين على المجموع.",
          en: "Sum top two over total.",
        },
        solution: {
          language: "text",
          code: "القاهرة والجيزة 70% من مبيعات 2026 (ألف جنيه، مصدر: نظام المبيعات)",
          explanation: {
            ar: "عنوان نتيجة بوحدة ومصدر وفترة.",
            en: "Result title with unit, source, period.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الرسم يتبع عائلة السؤال: مقارنة، اتجاه، علاقة، حصة.",
      "Show Me بداية مقترحة لا حكم نهائي.",
      "الأعمدة من الصفر والدائرة لخمس فئات كحد أقصى.",
      "اللون معلومة: أبرز واحدًا ورمّد الباقي.",
      "العنوان يقول النتيجة مع وحدة وفترة ومصدر.",
    ],
    takeawaysEn: [
      "Chart follows question family: compare, trend, relate, share.",
      "Show Me is a suggested start, not final judgment.",
      "Bars from zero; pie for at most five categories.",
      "Color is information: highlight one, gray the rest.",
      "Title states the result with unit, period, source.",
    ],
    glossary: [
      {
        term: "Show Me",
        termAr: "Show Me",
        definition: {
          ar: "لوحة اقتراح رسوم بحسب الحقول.",
          en: "Chart suggestion panel by fields.",
        },
      },
      {
        term: "Scatter Plot",
        termAr: "Scatter Plot",
        definition: {
          ar: "نقاط مبعثرة لعلاقة مقياسين.",
          en: "Points for two-measure relationship.",
        },
      },
      {
        term: "Truncated Axis",
        termAr: "Truncated Axis",
        definition: {
          ar: "محور مقصوص يضخم الفروق.",
          en: "Cut axis exaggerating differences.",
        },
      },
      {
        term: "Part-to-Whole",
        termAr: "جزء من كل",
        definition: {
          ar: "جزء من كل: حصص من مجموع.",
          en: "Shares of a total.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Compare: Cairo 120, Giza 90, Alexandria 60, Mansoura 30 -> sorted bars\nTrend: Jan 100, Feb 120, Mar 90, Apr 150 -> line\nShare: Online 50%, Stores 35%, Distributors 15% -> pie (3 slices) or 100% bar",
    quiz: [
      {
        questionAr: "سؤال: هل يرتبط إنفاق الإعلان بالمبيعات عبر الفروع؟ الرسم؟",
        questionEn:
          "Question: does ad spend relate to sales across branches? Chart?",
        optionsAr: ["دائرة", "نقاط مبعثرة لكل فرع", "أعمدة مكدسة", "خريطة فقط"],
        optionsEn: [
          "Pie",
          "Scatter, one point per branch",
          "Stacked bars",
          "Map only",
        ],
        answer: 1,
        explanationAr: "علاقة مقياسين تُقرأ من نمط النقاط وشاذاتها.",
        explanationEn:
          "Two-measure relationship reads from point pattern and outliers.",
      },
      {
        questionAr:
          "أعمدة تبدأ من 90 وقيمها 95 و100 فتبدو الثانية ضعف الأولى. الخلل؟",
        questionEn:
          "Bars start at 90 with values 95 and 100, second looks double. Flaw?",
        optionsAr: [
          "الألوان متشابهة",
          "الفرز خاطئ",
          "محور مقصوص يضخم فرق 5% بصريًا",
          "التسميات ناقصة",
        ],
        optionsEn: [
          "Colors too similar",
          "Wrong sort",
          "Truncated axis visually exaggerates a 5% gap",
          "Missing labels",
        ],
        answer: 2,
        explanationAr: "طول العمود رسالته؛ القص يكذب بالطول.",
        explanationEn:
          "Bar length is the message; truncation lies with length.",
      },
      {
        questionAr: "حصص 12 منتجًا متقاربة. الأفضل؟",
        questionEn: "Shares of 12 similar products. Best?",
        optionsAr: [
          "دائرة 12 شريحة",
          "خط زمني",
          "نقاط بلا محاور",
          "أعمدة مرتبة",
        ],
        optionsEn: [
          "12-slice pie",
          "Time line",
          "Axis-less points",
          "Sorted bars",
        ],
        answer: 3,
        explanationAr: "زوايا متقاربة لا تُقارن؛ الأطوال المرتبة تُقارن فورًا.",
        explanationEn:
          "Similar angles cannot compare; sorted lengths compare instantly.",
      },
      {
        questionAr: "منطقتان 120 و90 من مجموع 300. حصتهما معًا؟",
        questionEn: "Two regions 120 and 90 of total 300. Combined share?",
        optionsAr: ["70%", "60%", "40%", "210%"],
        optionsEn: ["70%", "60%", "40%", "210%"],
        answer: 0,
        explanationAr: "210 على 300 تساوي 70%.",
        explanationEn: "210 over 300 equals 70%.",
      },
    ],
  },
  {
    slug: "tableau-filters-order-of-operations-sorting",
    titleAr:
      "الفلاتر وترتيب تنفيذها (Filters & Order of Operations) والفرز والتجميع والتسلسلات",
    titleEn:
      "Filters and their order of operations, sorting, grouping, and hierarchies",
    summaryAr:
      "تتقن أنواع فلاتر Tableau وترتيب تنفيذها الشهير من Extract إلى Table Calculation، فتفهم لماذا يختفي صف أو يتغير مجموع، مع فرز يدوي ومتداخل وتجميع فئات وتنقيب هرمي بلا مفاجآت.",
    summaryEn:
      "Master Tableau filter types and their famous execution order from extract to table calculation, so you understand why a row vanishes or a total changes, with manual and nested sorting, category grouping, and hierarchy drill-down without surprises.",
    duration: "85 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/order_of_operations.htm",
    prerequisitesAr: [
      "من الصفر بلا خلفية: لا يفترض الكورس معرفة سابقة بـTableau؛ كل مصطلح يشرح عند أول ظهوره.",
      "يفيدك جدول بيانات بسيط وحساب نسب مئوية أساسي، وسيبنى الباقي خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "From zero: the course assumes no prior Tableau knowledge; every term is explained at first use.",
      "A simple spreadsheet and basic percentages help; everything else builds step by step.",
    ],
    objectivesAr: [
      "إنشاء فلاتر أبعاد ومقاييس وتواريخ وإظهارها للمستخدم.",
      "شرح ترتيب تنفيذ الفلاتر من Extract حتى Table Calculation.",
      "استخدام Context Filter واعيا بأثره على Top N وLOD.",
      "فرز يدوي وبحقل ومتداخل وتجميع فئات صغيرة في أخرى.",
      "تشخيص اختفاء بيانات أو تغير مجموع بسبب ترتيب الفلاتر.",
    ],
    objectivesEn: [
      "Create dimension, measure, and date filters and show them to users.",
      "Explain filter execution order from extract to table calculation.",
      "Use context filters aware of Top N and LOD effects.",
      "Sort manually, by field, and nested; group small categories into Other.",
      "Diagnose vanishing data or changing totals from filter order.",
    ],
    explanationAr: [
      "الفلتر سؤال مقنّع: أي صفوف تدخل الحساب؟ Tableau ينفذ الفلاتر بترتيب ثابت: فلاتر Extract ثم Data Source ثم Context ثم Dimension ثم Measure ثم Table Calculation أخيرًا. هذا الترتيب يفسر ألغازًا كثيرة: فلتر Table Calculation يخفي صفوفًا من العرض لكن المجموع الكلي محسوب قبلها فيبقى كما هو، بينما فلتر Dimension يزيل الصفوف من الحساب أصلًا.",
      "فلتر السياق (Context Filter) يرقّي فلتر بُعد ليُنفذ مبكرًا فيعرّف مجموعة العمل التي تعمل عليها فلاتر Top N وحسابات LOD اللاحقة. مثال: «أعلى 5 منتجات داخل منطقة القاهرة» يحتاج فلتر القاهرة سياقًا، وإلا حسب Top 5 على كل المناطق ثم فلتر العرض فظهر أقل من خمسة.",
      "الفرز والتجميع رفيقا الفلتر: فرز بحقل مبيعات تنازليًا يكشف الأكبر فورًا، وفرز متداخل داخل كل منطقة يرتب مدنها، وتجميع فئات صغيرة في «أخرى» يمنع ذيلًا طويلًا يشتت القرار مع إعلان حجمها حتى لا تختفي معلومة.",
    ],
    explanationEn: [
      "A filter is a disguised question: which rows enter the calculation? Tableau executes filters in fixed order: extract, data source, context, dimension, measure, then table calculation last. This order explains many puzzles: a table-calculation filter hides rows from view but the grand total was computed before it and stays, while a dimension filter removes rows from calculation entirely.",
      "A context filter promotes a dimension filter to run early, defining the working set for later Top N filters and LOD calculations. Example: 'top 5 products within Cairo' needs Cairo as context, otherwise Top 5 computes across all regions then display filtering shows fewer than five.",
      "Sorting and grouping are filter companions: sorting by sales descending reveals the biggest instantly, nested sorting orders cities within each region, and grouping small categories into 'Other' prevents a long distracting tail while declaring its size so information does not vanish.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — فلتر يغير المجموع وآخر يخفي فقط",
          en: "Start here: easy example first—a filter that changes totals vs one that only hides",
        },
        paragraphs: {
          ar: [
            "(1) مناطق 120/90/60/30 مجموعها 300 في أعمدة مع مجموع كلي ظاهر.",
            "(2) اسحب Region إلى Filters واستبعد Mansoura؛ يصبح المجموع 270 لأن فلتر البُعد أزال صفها من الحساب.",
            "(3) أعدها، ثم أخفِ عمودها بحساب جدولي لاحقًا في درس الحسابات؛ سيبقى المجموع 300 لأن الإخفاء بعد الحساب.",
            "(4) أظهر فلتر Region للمستخدم (Show Filter) وجرّب اختيار منطقتين؛ تحقق أن المجموع يساوي جمعهما يدويًا.",
            "(5) رتّب تنازليًا واجمع أصغر منطقتين في «أخرى» = 90، فتظهر ثلاث فئات: 120 و90 و90.",
          ],
          en: [
            "(1) Regions 120/90/60/30 total 300 in bars with grand total shown.",
            "(2) Drag Region to Filters and exclude Mansoura; total becomes 270 because the dimension filter removed its row from calculation.",
            "(3) Restore it, then later hide its bar with a table calculation (calculations lesson); total stays 300 because hiding happens after calculation.",
            "(4) Show the Region filter to users and pick two regions; verify total equals their hand sum.",
            "(5) Sort descending and group the two smallest into 'Other' = 90, showing three categories: 120, 90, 90.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "All regions total = 300\nExclude Mansoura (dimension filter) -> 270\nHide Mansoura bar (table calc filter) -> total stays 300",
          explanation: {
            ar: "نفس الاختفاء البصري، أثر حسابي مختلف بحسب ترتيب التنفيذ.",
            en: "Same visual disappearance, different calculation effect by execution order.",
          },
          expectedOutput: "فلتر بُعد: 270 | إخفاء جدولي: المجموع 300 ثابت",
        },
      },
      {
        title: {
          ar: "Context وTop N والفرز المتداخل",
          en: "Context, Top N, and nested sorting",
        },
        paragraphs: {
          ar: [
            "سيناريو Top N: منتجات مبيعاتها عبر كل المناطق أعلى خمسة، لكن سؤالك داخل القاهرة فقط. بلا Context يحسب Tableau أعلى خمسة عالميًا ثم يعرض منهم ما في القاهرة فقد ترى منتجين فقط وتظن السوق صغيرًا. بترقية فلتر القاهرة إلى Context يصبح عالم الحساب القاهرة أولًا ثم أعلى خمسة داخلها كما سألت تمامًا.",
            "الفرز المتداخل يرتب داخل كل مجموعة: مدن كل منطقة بمبيعاتها، لا ترتيبًا عالميًا يكسر تجميع المناطق. انتبه أن فرزًا بحقل مخفي أو حساب قد يبدو عشوائيًا للقارئ؛ أظهر مؤشر الفرز أو اذكره في العنوان الفرعي حتى يعرف لماذا هذا الترتيب.",
          ],
          en: [
            "Top N scenario: top five products across all regions, but your question is within Cairo only. Without context, Tableau computes global top five then displays those in Cairo—you may see two products and think the market small. Promoting the Cairo filter to context makes Cairo the calculation universe first, then top five inside it, exactly as asked.",
            "Nested sorting orders within each group: cities of each region by their sales, not a global order breaking region grouping. Beware sorting by a hidden field or calculation looks random to readers; show the sort indicator or state it in the subtitle so they know why this order.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Top 5 in Cairo WITHOUT context -> global top 5 filtered to Cairo (maybe 2 shown)\nTop 5 in Cairo WITH Cairo as context -> true Cairo top 5",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput:
            "بلا سياق قد يظهر منتجان؛ بالسياق خمسة القاهرة الحقيقية",
        },
        table: {
          title: {
            ar: "جدول قرار: أي فلتر وأين في الترتيب؟",
            en: "Decision table: which filter, where in order?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استبعاد دائم من المصدر كله",
                "Data Source / Extract Filter",
                "مبكر جدًا ويقلص الحجم والأداء",
              ],
              cellsEn: [
                "Permanent exclusion from whole source",
                "Data source / extract filter",
                "Very early, shrinks size and boosts performance",
              ],
            },
            {
              cellsAr: [
                "تعريف عالم حساب Top N وLOD",
                "Context Filter",
                "ينفذ قبل فلاتر الأبعاد اللاحقة",
              ],
              cellsEn: [
                "Define Top N and LOD universe",
                "Context filter",
                "Runs before later dimension filters",
              ],
            },
            {
              cellsAr: [
                "اختيار فئات للعرض والحساب",
                "Dimension Filter",
                "يزيل الصفوف من الحساب",
              ],
              cellsEn: [
                "Select categories for view and calculation",
                "Dimension filter",
                "Removes rows from calculation",
              ],
            },
            {
              cellsAr: [
                "إخفاء عرضي مع بقاء المجموع",
                "Table Calculation Filter",
                "أخيرًا بعد الحساب فيبقى الكلي",
              ],
              cellsEn: [
                "Display hiding with total preserved",
                "Table calculation filter",
                "Last, after calculation, total stays",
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
          ar: "خطأ: Top N بلا Context",
          en: "Mistake: Top N without context",
        },
        body: {
          ar: "أعلى خمسة داخل منطقة يحتاج المنطقة سياقًا وإلا نقص العدد بصمت.",
          en: "Top five within a region needs that region as context or count silently shrinks.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظن الإخفاء الجدولي حذفًا",
          en: "Mistake: thinking table-calc hiding is deletion",
        },
        body: {
          ar: "المجموع محسوب قبل الإخفاء فيبقى؛ اشرح ذلك أو استخدم فلتر بُعد.",
          en: "Total computed before hiding stays; explain it or use a dimension filter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجميع أخرى بلا إعلان حجمها",
          en: "Mistake: grouping Other without declaring size",
        },
        body: {
          ar: "أخرى قد تخفي ربع السوق؛ أظهر قيمتها دائمًا.",
          en: "Other may hide a quarter of the market; always show its value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموع بعد فلتر",
          en: "Exercise: total after filter",
        },
        prompt: {
          ar: "مناطق 120/90/60/30. استبعد 60 و30 بفلتر بُعد: المجموع؟ ولو أخفيتهما جدوليًا؟",
          en: "Regions 120/90/60/30. Exclude 60 and 30 by dimension filter: total? If hidden by table calc?",
        },
        requirements: {
          ar: ["210 بفلتر البُعد.", "300 ثابت مع الإخفاء الجدولي."],
          en: [
            "210 with dimension filter.",
            "300 fixed with table-calc hiding.",
          ],
        },
        hint: {
          ar: "ترتيب التنفيذ يقرر.",
          en: "Execution order decides.",
        },
        solution: {
          language: "text",
          code: "Dimension filter: 120+90 = 210\nTable calc hide: total stays 300",
          explanation: {
            ar: "نفس الاختفاء، مجموعان مختلفان.",
            en: "Same disappearance, two different totals.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: Top N بسياق",
          en: "Exercise: Top N with context",
        },
        prompt: {
          ar: "اشرح خطوات أعلى 3 منتجات داخل Alexandria فقط ولماذا Context ضروري.",
          en: "Explain steps for top 3 products within Alexandria only and why context is essential.",
        },
        requirements: {
          ar: [
            "فلتر Alexandria يرقى Context.",
            "ثم Top 3 على Product بالمبيعات.",
          ],
          en: [
            "Alexandria filter promoted to context.",
            "Then Top 3 on Product by sales.",
          ],
        },
        hint: {
          ar: "عرّف العالم قبل الترتيب.",
          en: "Define the universe before ranking.",
        },
        solution: {
          language: "text",
          code: "1) Region filter = Alexandria -> Add to Context\n2) Product filter -> Top 3 by SUM(Sales)\nبلا سياق: أعلى 3 عالميًا ثم عرض ما في Alexandria فقط",
          explanation: {
            ar: "سياق أولًا ثم ترتيب داخل العالم الصحيح.",
            en: "Context first, then rank inside the right universe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترتيب الفلاتر ثابت: Extract ثم مصدر ثم سياق ثم بُعد ثم مقياس ثم جدولي.",
      "فلتر البُعد يزيل من الحساب؛ الجدولي يخفي من العرض فقط.",
      "Context يعرّف عالم Top N وLOD قبل حسابهما.",
      "فرز متداخل داخل المجموعات وتجميع أخرى معلن الحجم.",
      "كل اختفاء أو تغير مجموع يُشخّص من الترتيب أولًا.",
    ],
    takeawaysEn: [
      "Filter order is fixed: extract, source, context, dimension, measure, table calc.",
      "Dimension filters remove from calculation; table calc only hides display.",
      "Context defines the Top N and LOD universe before they compute.",
      "Nested sort within groups; group Other with declared size.",
      "Diagnose every disappearance or total change from order first.",
    ],
    glossary: [
      {
        term: "Context Filter",
        termAr: "Context Filter",
        definition: {
          ar: "فلتر سياق ينفذ مبكرًا ويعرّف عالم الحساب.",
          en: "Early filter defining calculation universe.",
        },
      },
      {
        term: "Order of Operations",
        termAr: "Order of Operations",
        definition: {
          ar: "ترتيب تنفيذ الفلاتر والحسابات الثابت.",
          en: "Fixed filter/calculation execution order.",
        },
      },
      {
        term: "Top N Filter",
        termAr: "Top N Filter",
        definition: {
          ar: "فلتر أعلى N بحقل مقياس.",
          en: "Highest N by a measure field.",
        },
      },
      {
        term: "Group",
        termAr: "Group",
        definition: {
          ar: "تجميع فئات صغيرة في أخرى.",
          en: "Grouping small categories into Other.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "All regions total = 300\nExclude Mansoura (dimension filter) -> 270\nHide Mansoura bar (table calc filter) -> total stays 300",
    quiz: [
      {
        questionAr: "أخفيت عمودًا بفلتر حساب جدولي وبقي المجموع الكلي. لماذا؟",
        questionEn:
          "You hid a bar with a table-calc filter and grand total stayed. Why?",
        optionsAr: [
          "Tableau أخطأ",
          "المجموع لا يتغير أبدًا",
          "الجدولي ينفذ أخيرًا بعد حساب المجموع",
          "الفلتر لم يعمل",
        ],
        optionsEn: [
          "Tableau erred",
          "Totals never change",
          "Table calc runs last, after total calculation",
          "Filter did not work",
        ],
        answer: 2,
        explanationAr: "ترتيب التنفيذ يجعل الإخفاء الجدولي عرضيًا لا حسابيًا.",
        explanationEn:
          "Execution order makes table-calc hiding display-only, not calculational.",
      },
      {
        questionAr:
          "أعلى 5 منتجات داخل القاهرة ظهر منها 2 فقط. الإصلاح الأرجح؟",
        questionEn: "Top 5 products in Cairo showed only 2. Likeliest fix?",
        optionsAr: [
          "زيادة حجم الرسم",
          "تغيير الألوان",
          "حذف Top N",
          "ترقية فلتر القاهرة إلى Context",
        ],
        optionsEn: [
          "Enlarge the chart",
          "Change colors",
          "Delete Top N",
          "Promote Cairo filter to context",
        ],
        answer: 3,
        explanationAr: "بلا سياق حُسبت الخمسة عالميًا ثم فُلتر العرض.",
        explanationEn:
          "Without context, five computed globally then display filtered.",
      },
      {
        questionAr: "استبعاد دائم لبيانات اختبار من كل المصنف. مكانه؟",
        questionEn:
          "Permanent exclusion of test data from whole workbook. Where?",
        optionsAr: [
          "فلتر مصدر بيانات أو Extract مبكر",
          "فلتر حساب جدولي",
          "إخفاء يدوي كل مرة",
          "لون رمادي",
        ],
        optionsEn: [
          "Early data source or extract filter",
          "Table calculation filter",
          "Manual hiding each time",
          "Gray color",
        ],
        answer: 0,
        explanationAr: "الاستبعاد الدائم مبكر يقلص الحجم ويمنع تسربه لأي رسم.",
        explanationEn:
          "Permanent early exclusion shrinks size and prevents leaking into any chart.",
      },
      {
        questionAr: "مناطق 120/90/60/30 استُبعدت 30 بفلتر بُعد. المجموع؟",
        questionEn:
          "Regions 120/90/60/30, exclude 30 by dimension filter. Total?",
        optionsAr: ["300", "270", "240", "90"],
        optionsEn: ["300", "270", "240", "90"],
        answer: 1,
        explanationAr: "300 ناقص 30 يساوي 270 لأن الصف خرج من الحساب.",
        explanationEn: "300 minus 30 equals 270 as the row left calculation.",
      },
    ],
  },
];
