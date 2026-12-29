import type { CourseLesson } from "@/data/course-types";

export const tableauUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "tableau-performance-optimization",
    titleAr:
      "تحسين الأداء (Performance Optimization): قياس قبل علاج ومستخلصات وعلامات وحسابات أخف",
    titleEn:
      "Performance optimization: measure before treating, extracts, marks, and lighter calculations",
    summaryAr:
      "تشخص لوحة بطيئة بمسجل أداء Tableau قبل أي تخمين، وتعالج أسبابًا حقيقية: مصدر ضخم، علامات ملايين، حسابات صفية ثقيلة، فلاتر كثيرة، وتخطيط مزدحم، بقياس قبل وبعد يثبت التحسن.",
    summaryEn:
      "Diagnose a slow dashboard with Tableau Performance Recorder before guessing, treating real causes: huge source, millions of marks, heavy row calculations, many filters, crowded layout, with before/after measurement proving improvement.",
    duration: "85 دقيقة",
    source:
      "https://help.tableau.com/current/pro/desktop/en-us/performance_tips.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "قياس أداء لوحة بمسجل الأداء وتحديد أبطأ حدث.",
      "تقليل بيانات: فلتر مصدر ومستخلص وتجميع مسبق.",
      "تقليل علامات وفلاتر سريعة كثيرة تخنق التفاعل.",
      "تبسيط حسابات: تجميعي بدل صفي وLOD وجدولي بحذر.",
      "إثبات تحسن بقياس قبل وبعد على نفس التفاعل.",
    ],
    objectivesEn: [
      "Measure dashboard performance with Performance Recorder, find slowest event.",
      "Reduce data: source filter, extract, pre-aggregation.",
      "Reduce marks and many quick filters choking interaction.",
      "Simplify calculations: aggregate over row-level; LOD/table calc carefully.",
      "Prove improvement with before/after measurement on same interaction.",
    ],
    explanationAr: [
      "اللوحة البطيئة تُقاس لا تُخمّن. مسجل الأداء (Performance Recorder) في Desktop يلتقط أحداث استعلام ورسم وحساب بزمن كل منها، فيخبرك إن كان البطء استعلام قاعدة أم رسم علامات أم حسابًا. علاج بلا قياس قد يسرّع جزءًا سريعًا أصلًا ويترك عنق الزجاجة الحقيقي.",
      "أشهر الأسباب: مصدر ملايين صفوف بلا فلتر تاريخ، رسم نقاط بمليون علامة لا يستطيع إنسان قراءتها، فلاتر سريعة كثيرة يعيد كل منها استعلامًا، حسابات نصية صفية على كل صف، وحقول غير مستخدمة في مستخلص ضخم. العلاجات المقابلة: فلتر مصدر ومستخلص مجمع، تجميع علامات أو عينة، تقليل فلاتر واستخدام أفعال، تبسيط حسابات ونقلها للمصدر عند الإمكان.",
      "قاعدة ذهبية: أقل بيانات تجيب السؤال، أقل علامات يقرأها إنسان، أبسط حساب ينتج الرقم الصحيح. ثم قس قبل وبعد بنفس النقرة والفلتر؛ تحسن بلا رقم ادعاء لا هندسة.",
    ],
    explanationEn: [
      "Slow dashboards are measured, not guessed. Performance Recorder in Desktop captures query, render, and calculation events with each duration, telling whether slowness is database query, mark rendering, or calculation. Treatment without measurement may speed an already-fast part, leaving the real bottleneck.",
      "Famous causes: million-row source with no date filter, scatter with a million marks no human can read, many quick filters each re-querying, row-level text calculations on every row, unused fields in a huge extract. Matching treatments: source filter and aggregated extract, mark aggregation or sampling, fewer filters with actions, simpler calculations moved to source when possible.",
      "Golden rule: least data answering the question, fewest marks a human reads, simplest calculation producing the correct number. Then measure before and after with same click and filter; improvement without a number is a claim, not engineering.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — من 8 ثوانٍ إلى ثانية بقياس",
          en: "Start here: easy example first—from 8 seconds to one, measured",
        },
        paragraphs: {
          ar: [
            "(1) لوحة مبيعات 5 سنوات 2 مليون صف تتفاعل في 8 ثوانٍ. شغّل Help ثم Settings ثم Start Performance Recording وتفاعل مرة واحدة.",
            "(2) أوقف التسجيل وافتح مصنف الأداء؛ أبطأ حدث استعلام مصدر 6.5 ثانية ورسم 1 ثانية وحساب 0.5.",
            "(3) عالج السبب الأكبر: فلتر مصدر آخر سنتين ومستخلص مجمع يوميًا يقلص الصفوف من 2 مليون إلى 730 صفًا يوميًا لكل منطقة تقريبًا بحسب التجميع.",
            "(4) قس نفس التفاعل مجددًا: زمن كلي نحو ثانية واحدة بدل 8، تحسن 87.5% موثق برقم.",
            "(5) وثّق قبل وبعد وسبب العلاج في ملاحظة المصنف حتى لا يعيد زميل إضافة سنوات وحقول بلا حاجة.",
          ],
          en: [
            "(1) Five-year sales dashboard, 2M rows, interacts in 8 seconds. Start Performance Recording from Help/Settings, interact once.",
            "(2) Stop recording, open performance workbook; slowest event source query 6.5s, render 1s, calculation 0.5s.",
            "(3) Treat biggest cause: source filter last two years and daily aggregated extract shrink rows from 2M to about 730 daily rows per region depending on aggregation.",
            "(4) Measure same interaction again: total about 1 second instead of 8, documented 87.5% improvement.",
            "(5) Document before/after and treatment reason in workbook notes so a colleague does not re-add unneeded years and fields.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Before: query 6.5s + render 1.0s + calc 0.5s = 8.0s\nAfter extract/filter: about 1.0s total\nImprovement: (8-1)/8 = 87.5%",
          explanation: {
            ar: "قياس يحدد عنق زجاجة الاستعلام وعلاج يثبت برقم.",
            en: "Measurement finds query bottleneck; treatment proves by number.",
          },
          expectedOutput: "من 8 ثوانٍ إلى ثانية، تحسن 87.5% بقياس قبل وبعد",
        },
      },
      {
        title: {
          ar: "علامات وفلاتر وحسابات ثقيلة",
          en: "Marks, filters, and heavy calculations",
        },
        paragraphs: {
          ar: [
            "مليون نقطة مبعثرة لا يقرأها بشر وتخنق المتصفح؛ جمّع لخلايا حرارية أو عيّن عينة معلنة أو فلتر لشريحة سؤال. فلاتر سريعة عشرة كل تغيير يعيد استعلامات؛ قللها لما يغير قرارًا واستبدل بعضها بأفعال نقر على رسوم. إظهار فلتر بقيم كثيرة جدًا وحده قد يكون أبطأ عنصر في اللوحة.",
            "حساب نصي صفي معقد على ملايين الصفوف يكلف كل تفاعل؛ انقله لمصدر أو مستخلص مادي، وفضّل حسابًا تجميعيًا بسيطًا على LOD متداخل وجدولي فوق جدولي. أخفِ حقولًا غير مستخدمة من مستخلص وفعّل تجميعًا مسبقًا عند حبة سؤالك لا أدق منها.",
          ],
          en: [
            "A million scatter points no human reads choke the browser; aggregate to heatmap cells, sample with declaration, or filter to question segment. Ten quick filters each re-query on change; cut to decision-changing ones, replace some with chart click actions. Merely showing a filter with huge value count can be the dashboard's slowest element.",
            "Complex row-level text calculation on millions of rows costs every interaction; move it to source or materialized extract, prefer simple aggregate over nested LOD and table-calc-on-table-calc. Hide unused fields from extract and pre-aggregate at your question's grain, no finer.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Marks: 1,000,000 points -> heatmap cells or declared sample\nFilters: 10 quick filters -> 3 decision filters + click actions",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "علامات مجمعة وفلاتر قرار فقط بأفعال نقر",
        },
        table: {
          title: {
            ar: "جدول قرار: بطء من أين وعلاجه؟",
            en: "Decision table: slowness from where, treated how?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "استعلام مصدر أبطأ حدث",
                "فلتر مصدر ومستخلص مجمع مفهرس",
                "بيانات أقل بحبة السؤال",
              ],
              cellsEn: [
                "Source query slowest event",
                "Source filter, aggregated indexed extract",
                "Less data at question grain",
              ],
            },
            {
              cellsAr: [
                "رسم علامات أبطأ حدث",
                "تجميع أو عينة أو حرارية",
                "علامات يقرأها إنسان فعلًا",
              ],
              cellsEn: [
                "Mark rendering slowest event",
                "Aggregate, sample, or heatmap",
                "Marks a human actually reads",
              ],
            },
            {
              cellsAr: [
                "حساب أبطأ حدث",
                "تبسيط أو نقل لمصدر/مستخلص",
                "حساب مرة لا كل نقرة",
              ],
              cellsEn: [
                "Calculation slowest event",
                "Simplify or move to source/extract",
                "Compute once, not every click",
              ],
            },
            {
              cellsAr: [
                "فلاتر كثيرة تخنق تفاعل",
                "تقليل وأفعال نقر بديلة",
                "استعلامات أقل لكل تغيير",
              ],
              cellsEn: [
                "Many filters choke interaction",
                "Reduce, replace with click actions",
                "Fewer queries per change",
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
          ar: "خطأ: علاج بلا قياس مسجل أداء",
          en: "Mistake: treating without Performance Recorder measurement",
        },
        body: {
          ar: "قد تسرّع سريعًا وتترك عنق زجاجة؛ قس أبطأ حدث أولًا.",
          en: "You may speed the fast, leaving bottleneck; measure slowest event first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مليون علامة بدعوى الدقة",
          en: "Mistake: million marks claiming precision",
        },
        body: {
          ar: "لا عين تقرأها والمتصفح يختنق؛ جمّع أو عيّن بإعلان.",
          en: "No eye reads them, browser chokes; aggregate or declared sample.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحسن مدعى بلا قبل وبعد",
          en: "Mistake: claimed improvement without before/after",
        },
        body: {
          ar: "نفس التفاعل والقياس قبلًا وبعدًا يثبتان أو ينفيان.",
          en: "Same interaction measured before/after proves or refutes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تشخيص أداء",
          en: "Exercise: performance diagnosis",
        },
        prompt: {
          ar: "مسجل أداء: استعلام 5 ثوانٍ، رسم 0.4، حساب 0.6. أين تعالج أولًا وما علاجك وقياس إثباتك؟",
          en: "Recorder: query 5s, render 0.4, calc 0.6. Treat where first, how, and proof measurement?",
        },
        requirements: {
          ar: [
            "استعلام المصدر أولًا بفلتر ومستخلص مجمع.",
            "إعادة قياس نفس التفاعل قبل وبعد.",
          ],
          en: [
            "Source query first with filter and aggregated extract.",
            "Remeasure same interaction before/after.",
          ],
        },
        hint: {
          ar: "الأبطأ حدث يقود العلاج.",
          en: "Slowest event leads treatment.",
        },
        solution: {
          language: "text",
          code: "العلاج: فلتر تاريخ مصدر + مستخلص مجمع بحبة السؤال\nالإثبات: نفس نقرة وفلتر، زمن كلي قبل وبعد موثق",
          explanation: {
            ar: "علاج عنق زجاجة مثبت برقم.",
            en: "Bottleneck treatment proven by number.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسبة تحسن",
          en: "Exercise: improvement percent",
        },
        prompt: {
          ar: "لوحة من 10 ثوانٍ إلى 2.5 ثانية بعد مستخلص. نسبة التحسن وسرعة مضاعفة؟",
          en: "Dashboard from 10s to 2.5s after extract. Improvement percent and speed multiple?",
        },
        requirements: {
          ar: ["تحسن 75%.", "أسرع 4 مرات."],
          en: ["75% improvement.", "4 times faster."],
        },
        hint: {
          ar: "فرق 7.5 على 10، و10 على 2.5.",
          en: "Difference 7.5 over 10; 10 over 2.5.",
        },
        solution: {
          language: "text",
          code: "Improvement: (10-2.5)/10 = 75%\nSpeed: 10/2.5 = 4x faster",
          explanation: {
            ar: "تحسن موثق بنسبة ومضاعفة.",
            en: "Documented improvement by percent and multiple.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قس بمسجل الأداء قبل علاج أي بطء.",
      "أقل بيانات وعلامات وحساب تجيب السؤال بصدق.",
      "مستخلص مجمع مفلتر علاج استعلام ضخم أول.",
      "فلاتر قرار فقط وأفعال نقر بدل ازدحام فلاتر.",
      "أثبت تحسنًا بقياس قبل وبعد لنفس التفاعل.",
    ],
    takeawaysEn: [
      "Measure with Performance Recorder before treating slowness.",
      "Least data, marks, calculation answering question honestly.",
      "Filtered aggregated extract is first huge-query treatment.",
      "Decision filters only; click actions instead of filter clutter.",
      "Prove improvement by before/after same-interaction measurement.",
    ],
    glossary: [
      {
        term: "Performance Recorder",
        termAr: "Performance Recorder",
        definition: {
          ar: "مسجل أداء يقيس أحداث استعلام ورسم وحساب.",
          en: "Measuring query, render, calculation events.",
        },
      },
      {
        term: "Bottleneck",
        termAr: "عنق زجاجة",
        definition: {
          ar: "عنق زجاجة: أبطأ حدث يحدد الزمن الكلي.",
          en: "Slowest event bounding total time.",
        },
      },
      {
        term: "Mark",
        termAr: "علامة رسم",
        definition: {
          ar: "علامة رسم: نقطة أو عمود أو خلية معروضة.",
          en: "Displayed point, bar, or cell.",
        },
      },
      {
        term: "Pre-Aggregation",
        termAr: "Pre-Aggregation",
        definition: {
          ar: "تجميع مسبق بحبة السؤال قبل التفاعل.",
          en: "Aggregating at question grain pre-interaction.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Before: query 6.5s + render 1.0s + calc 0.5s = 8.0s\nAfter extract/filter: about 1.0s total\nImprovement: (8-1)/8 = 87.5%",
    quiz: [
      {
        questionAr: "لوحة بطيئة وزميل يقترح تغيير ألوان فورًا. خطوتك المهنية؟",
        questionEn:
          "Slow dashboard, colleague suggests changing colors immediately. Professional step?",
        optionsAr: [
          "تغيير ألوان وادعاء تحسن",
          "حذف رسوم عشوائيًا",
          "قياس مسجل أداء وتحديد أبطأ حدث قبل علاج",
          "شراء خادم أكبر فورًا",
        ],
        optionsEn: [
          "Change colors and claim improvement",
          "Delete charts randomly",
          "Measure with Performance Recorder, find slowest event before treating",
          "Buy bigger server immediately",
        ],
        answer: 2,
        explanationAr: "القياس يفرق استعلامًا ورسمًا وحسابًا فلا تعالج تخمينًا.",
        explanationEn:
          "Measurement separates query, render, calculation; no guess treatment.",
      },
      {
        questionAr: "مليون نقطة مبعثرة تخنق لوحة ولا تقرأ. علاج صادق؟",
        questionEn:
          "Million scatter points choke dashboard, unreadable. Honest treatment?",
        optionsAr: [
          "تصغير نقاط حتى تختفي",
          "إخفاء محاور",
          "ادعاء دقة بلا قراءة",
          "تجميع حراري أو عينة معلنة أو فلتر شريحة",
        ],
        optionsEn: [
          "Shrink points until invisible",
          "Hide axes",
          "Claim precision without readability",
          "Heatmap aggregation, declared sample, or segment filter",
        ],
        answer: 3,
        explanationAr: "علامات أقل مقروءة بصدق أفضل من دقة وهمية خانقة.",
        explanationEn:
          "Fewer readable marks honestly beat choking phantom precision.",
      },
      {
        questionAr: "من 8 ثوانٍ إلى ثانية بعد علاج. نسبة التحسن؟",
        questionEn: "From 8 seconds to 1 after treatment. Improvement percent?",
        optionsAr: ["87.5%", "800%", "7%", "50%"],
        optionsEn: ["87.5%", "800%", "7%", "50%"],
        answer: 0,
        explanationAr: "فرق 7 على أساس 8 يساوي 87.5%.",
        explanationEn: "Difference 7 over base 8 equals 87.5%.",
      },
      {
        questionAr: "عشرة فلاتر سريعة كل تغيير يعيد استعلامات. اتجاه علاج؟",
        questionEn:
          "Ten quick filters re-querying each change. Treatment direction?",
        optionsAr: [
          "إضافة فلاتر أكثر",
          "تقليل لفلاتر قرار واستبدال بعضها بأفعال نقر",
          "إخفاء عناوين فلاتر فقط",
          "تحديث أسرع للمتصفح",
        ],
        optionsEn: [
          "Add more filters",
          "Cut to decision filters, replace some with click actions",
          "Hide filter titles only",
          "Faster browser refresh",
        ],
        answer: 1,
        explanationAr: "استعلامات أقل لكل تفاعل تسرّع بلا فقدان قرار.",
        explanationEn:
          "Fewer queries per interaction speed without losing decisions.",
      },
    ],
  },
  {
    slug: "tableau-vs-power-bi-tool-choice",
    titleAr:
      "مقارنة Power BI وTableau واختيار الأداة (Tool Choice): متطلبات عمل وكلفة ونظام بيئي وبدائل",
    titleEn:
      "Power BI vs Tableau and tool choice: business requirements, cost, ecosystem, and alternatives",
    summaryAr:
      "تقارن Tableau وPower BI بصدق مهني لا تعصب أداة: قوة تصور وحسابات مقابل تكامل Microsoft وكلفة، نمذجة وDAX مقابل LOD وجدولي، نشر وحوكمة، وبدائل مجانية، ثم تختار بمعايير عمل موزونة وتجربة إثبات.",
    summaryEn:
      "Compare Tableau and Power BI with professional honesty, not tool tribalism: visualization and calculation strength vs Microsoft integration and cost, modeling and DAX vs LOD and table calculations, publishing and governance, and free alternatives, then choose by weighted business criteria and proof trial.",
    duration: "90 دقيقة",
    source: "https://www.tableau.com/products",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "مقارنة Tableau وPower BI في تصور وحسابات ونمذجة ونشر.",
      "حساب كلفة كلية: تراخيص أدوار وتدريب وإدارة وبنية.",
      "تقييم نظام بيئي: Microsoft 365 وAzure مقابل Salesforce وبيانات متنوعة.",
      "وضع معايير اختيار موزونة بمتطلبات عمل حقيقية.",
      "تصميم تجربة إثبات بأسبوعين وبيانات وسؤال حقيقيين.",
    ],
    objectivesEn: [
      "Compare Tableau and Power BI in visualization, calculations, modeling, publishing.",
      "Compute total cost: role licenses, training, administration, infrastructure.",
      "Evaluate ecosystem: Microsoft 365 and Azure vs Salesforce and diverse data.",
      "Set weighted selection criteria by real business requirements.",
      "Design a two-week proof trial with real data and question.",
    ],
    explanationAr: [
      "لا أداة تنتصر مطلقًا؛ سياق ينتصر. Tableau قوي تاريخيًا في تصور استكشافي مرن وحسابات LOD وجدولية وخرائط وتفاعل لوحات، ويناسب محللين يستكشفون أسئلة متغيرة ومصادر متنوعة. Power BI قوي في تكامل Microsoft: Excel وTeams وAzure وSharePoint، ونمذجة علاقات وDAX بسياقات قوية، وسعر دخول غالبًا أيسر لمن عنده تراخيص Microsoft أصلًا. تحقق من الأسعار الرسمية الحالية دائمًا فالخطط تتغير.",
      "كلفة كلية لا سعر ملصق: تراخيص لكل مستخدم ودور، سعة أو خادم، تدريب فريق، إدارة وحوكمة، هجرة تقارير قائمة، وكلفة فرصة تأخر. أداة مجانية الترخيص باستضافة ذاتية قد تكلف إدارة أكثر من اشتراك، واشتراك رخيص بلا تبني مستخدمين هدر كامل.",
      "بدائل صادقة: Looker Studio مجاني بحدود ونظام Google، Metabase وApache Superset مفتوحا المصدر باستضافة ذاتية وحوكمة تبنيها، Excel نفسه للوحات صغيرة. اختيار مهني يوثق معايير موزونة وتجربة إثبات بسؤال وبيانات حقيقيين ومستخدمين حقيقيين، لا عرض بائع مصقول.",
    ],
    explanationEn: [
      "No tool wins absolutely; context wins. Tableau is historically strong in flexible exploratory visualization, LOD and table calculations, maps, and dashboard interaction, suiting analysts exploring changing questions and diverse sources. Power BI is strong in Microsoft integration—Excel, Teams, Azure, SharePoint—relationship modeling and DAX with powerful contexts, and often easier entry pricing for those already holding Microsoft licenses. Always verify current official pricing; plans change.",
      "Total cost, not sticker price: per-user role licenses, capacity or server, team training, administration and governance, migrating existing reports, and delay opportunity cost. A free-license self-hosted tool may cost more administration than a subscription, and a cheap subscription with no user adoption is total waste.",
      "Honest alternatives: Looker Studio free with limits in Google ecosystem; Metabase and Apache Superset open-source self-hosted with governance you build; Excel itself for small dashboards. Professional choice documents weighted criteria and a proof trial with real question, data, and users—not a polished vendor demo.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — مصفوفة اختيار موزونة",
          en: "Start here: easy example first—a weighted choice matrix",
        },
        paragraphs: {
          ar: [
            "(1) شركة عندها Microsoft 365 وAzure وفريق مالي Excelي و100 مشاهد و5 محللين. معايير بأوزان: كلفة 30%، تكامل Microsoft ‏25%، تصور استكشافي 20%، حوكمة 15%، تدريب 10%.",
            "(2) قيّم كل أداة 1-5 لكل معيار بفريق مختلط لا بائع، واضرب في الوزن واجمع.",
            "(3) مثال حسابي مبسط: Power BI كلفة 5×0.30=1.5 وتكامل 5×0.25=1.25 وتصور 3×0.20=0.6 وحوكمة 4×0.15=0.6 وتدريب 4×0.10=0.4 مجموع 4.35.",
            "(4) Tableau كلفة 2×0.30=0.6 وتكامل 3×0.25=0.75 وتصور 5×0.20=1.0 وحوكمة 4×0.15=0.6 وتدريب 3×0.10=0.3 مجموع 3.25 في هذا السياق تحديدًا.",
            "(5) لا تحسم بالمصفوفة وحدها: تجربة أسبوعين بسؤال مالي حقيقي و5 مستخدمين تقيس زمن بناء ورضا وأداء قبل عقد.",
          ],
          en: [
            "(1) Company has Microsoft 365, Azure, Excel-fluent finance team, 100 viewers, 5 analysts. Weighted criteria: cost 30%, Microsoft integration 25%, exploratory visualization 20%, governance 15%, training 10%.",
            "(2) Score each tool 1-5 per criterion with mixed team, not vendor; multiply by weight and sum.",
            "(3) Simplified math: Power BI cost 5x0.30=1.5, integration 5x0.25=1.25, visualization 3x0.20=0.6, governance 4x0.15=0.6, training 4x0.10=0.4, total 4.35.",
            "(4) Tableau cost 2x0.30=0.6, integration 3x0.25=0.75, visualization 5x0.20=1.0, governance 4x0.15=0.6, training 3x0.10=0.3, total 3.25 in this specific context.",
            "(5) Do not decide by matrix alone: two-week trial with real finance question and 5 users measuring build time, satisfaction, performance before contract.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Power BI weighted: 1.5+1.25+0.6+0.6+0.4 = 4.35\nTableau weighted: 0.6+0.75+1.0+0.6+0.3 = 3.25\nContext: Microsoft-heavy company - result flips in exploration-heavy context",
          explanation: {
            ar: "مصفوفة موزونة بسياق معلن لا حكم أداة مطلق.",
            en: "Weighted matrix with declared context, not absolute tool verdict.",
          },
          expectedOutput:
            "في سياق Microsoft: Power BI ‏4.35 مقابل Tableau ‏3.25؛ سياق آخر قد يقلب النتيجة",
        },
      },
      {
        title: {
          ar: "حسابات ونمذجة وحوكمة بلا تعصب",
          en: "Calculations, modeling, and governance without tribalism",
        },
        paragraphs: {
          ar: [
            "حسابيًا: Tableau LOD وجدولي يعالجان حبة عرض وترتيب علامات بأناقة، وPower BI DAX بسياق صف وفلتر ونمذجة نجمة يعالج مقاييس مؤسسية معقدة وذكاء زمني بقوة. فريق يعرف DAX أصلًا يبني أسرع في Power BI، ومحلل استكشافي بصري قد يبدع أسرع في Tableau؛ مهارة فريقك الحالية معيار اقتصادي حقيقي لا تفصيل.",
            "حوكمة ونشر: كلاهما صلاحيات وأمن صفوف وتحديث مجدول بدرجات وخطط مختلفة؛ اختبر متطلباتك الدقيقة (تدقيق، نسب بيانات، بيئات تطوير واختبار وإنتاج) في تجربة إثبات لا في كتيب. ووثق قرارًا قابلًا لإعادة نظر سنويًا؛ سوق BI يتحرك وأداة اليوم ليست عقيدة أبدية.",
          ],
          en: [
            "Computationally: Tableau LOD and table calculations elegantly handle display grain and mark ordering; Power BI DAX with row/filter contexts and star modeling powerfully handles complex enterprise measures and time intelligence. A team already knowing DAX builds faster in Power BI; a visual exploratory analyst may create faster in Tableau; your team's current skill is a real economic criterion, not a detail.",
            "Governance and publishing: both offer permissions, row security, scheduled refresh in varying degrees and plans; test your exact requirements (audit, data lineage, dev/test/prod environments) in proof trial, not brochure. Document a decision revisitable yearly; BI market moves and today's tool is not eternal doctrine.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Tableau strength: exploratory viz, LOD, table calcs, maps\nPower BI strength: Microsoft ecosystem, DAX contexts, star modeling\nDecide by weighted context + 2-week real proof trial",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "قوتان مختلفتان؛ سياق موزون وتجربة حقيقية يحسمان",
        },
        table: {
          title: {
            ar: "جدول قرار: متى يميل الاختيار؟",
            en: "Decision table: when does choice lean?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "بيئة Microsoft وExcel وAzure مهيمنة",
                "يميل Power BI غالبًا",
                "تكامل وكلفة دخول ومهارة قائمة",
              ],
              cellsEn: [
                "Microsoft, Excel, Azure dominant environment",
                "Often leans Power BI",
                "Integration, entry cost, existing skill",
              ],
            },
            {
              cellsAr: [
                "استكشاف بصري وحسابات حبة معقدة",
                "يميل Tableau غالبًا",
                "LOD وجدولي وخرائط وتفاعل",
              ],
              cellsEn: [
                "Exploratory visual and complex grain calculations",
                "Often leans Tableau",
                "LOD, table calcs, maps, interaction",
              ],
            },
            {
              cellsAr: [
                "لا ميزانية وبيانات حساسة داخلية",
                "Metabase أو Superset ذاتي",
                "مجاني ترخيص بكلفة إدارة تبنيها",
              ],
              cellsEn: [
                "No budget, sensitive internal data",
                "Self-hosted Metabase or Superset",
                "Free license, administration cost you build",
              ],
            },
            {
              cellsAr: [
                "لوحات صغيرة بسيطة لفريق Excel",
                "Excel أو Looker Studio بحدود",
                "لا تشترِ منصة لسؤال جدول صغير",
              ],
              cellsEn: [
                "Small simple dashboards for Excel team",
                "Excel or Looker Studio with limits",
                "Do not buy a platform for a small table question",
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
          ar: "خطأ: تعصب أداة بلا سياق عمل",
          en: "Mistake: tool tribalism without business context",
        },
        body: {
          ar: "أداة تناسب شركة قد تخنق أخرى؛ أوزان معايير بسياقك تحسم.",
          en: "A tool fitting one company may choke another; your weighted criteria decide.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة سعر ملصق فقط",
          en: "Mistake: comparing sticker price only",
        },
        body: {
          ar: "تراخيص وتدريب وإدارة وهجرة وتبني كلفة كلية حقيقية.",
          en: "Licenses, training, administration, migration, adoption are true total cost.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حسم بعرض بائع مصقول",
          en: "Mistake: deciding by polished vendor demo",
        },
        body: {
          ar: "بياناتك وسؤالك ومستخدموك في تجربة إثبات أصدق من عرض.",
          en: "Your data, question, users in proof trial beat any demo.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة موزونة",
          en: "Exercise: weighted matrix",
        },
        prompt: {
          ar: "معياران: كلفة وزن 60% وتصور 40%. أداة A كلفة 5 تصور 3، أداة B كلفة 2 تصور 5. احسب واختر لهذا السياق.",
          en: "Two criteria: cost weight 60%, visualization 40%. Tool A cost 5 viz 3; B cost 2 viz 5. Compute and choose for this context.",
        },
        requirements: {
          ar: ["A تساوي 4.2 وB تساوي 3.2.", "اختيار A بوزن كلفة مهيمن."],
          en: [
            "A equals 4.2, B equals 3.2.",
            "Choose A under cost-dominant weights.",
          ],
        },
        hint: {
          ar: "اضرب درجة في وزن واجمع.",
          en: "Multiply score by weight, sum.",
        },
        solution: {
          language: "text",
          code: "A: 5x0.6 + 3x0.4 = 3.0+1.2 = 4.2\nB: 2x0.6 + 5x0.4 = 1.2+2.0 = 3.2\nالاختيار A في سياق كلفة مهيمنة",
          explanation: {
            ar: "سياق يقلب حكم أداة مطلق.",
            en: "Context overturns absolute tool verdict.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تجربة إثبات",
          en: "Exercise: proof trial",
        },
        prompt: {
          ar: "صمم تجربة أسبوعين لاختيار أداة BI: سؤال وبيانات ومستخدمون ومقاييس نجاح وقرار.",
          en: "Design a two-week BI tool proof trial: question, data, users, success metrics, decision.",
        },
        requirements: {
          ar: [
            "سؤال عمل حقيقي وبيانات حقيقية آمنة.",
            "مقاييس زمن بناء وأداء ورضا وكلفة كلية.",
          ],
          en: [
            "Real business question and safe real data.",
            "Build time, performance, satisfaction, total cost metrics.",
          ],
        },
        hint: {
          ar: "لا عرض بائع ببيانات نظيفة مثالية.",
          en: "No vendor demo on perfect clean data.",
        },
        solution: {
          language: "text",
          code: "السؤال: لوحة مبيعات مناطق بصلاحيات وأمن صفوف\nالمستخدمون: محللان و3 مديرين\nالمقاييس: زمن بناء، زمن تفاعل، رضا، كلفة كلية سنوية\nالقرار: مصفوفة موزونة + نتائج تجربة موثقة",
          explanation: {
            ar: "إثبات بسياقك لا بكتيب بائع.",
            en: "Proof in your context, not vendor brochure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لا منتصر مطلق؛ سياق عمل موزون يحسم اختيار أداة.",
      "Tableau استكشاف وLOD وPower BI نظام Microsoft وDAX.",
      "كلفة كلية تراخيص وتدريب وإدارة وهجرة وتبني.",
      "بدائل مجانية ومفتوحة بحدود وكلفة إدارة صادقة.",
      "تجربة إثبات ببيانات وسؤال ومستخدمين حقيقيين قبل عقد.",
    ],
    takeawaysEn: [
      "No absolute winner; weighted business context decides tool choice.",
      "Tableau exploration/LOD; Power BI Microsoft ecosystem/DAX.",
      "Total cost: licenses, training, administration, migration, adoption.",
      "Free/open alternatives with honest limits and admin cost.",
      "Proof trial with real data, question, users before contract.",
    ],
    glossary: [
      {
        term: "DAX",
        termAr: "DAX",
        definition: {
          ar: "لغة مقاييس Power BI بسياقات صف وفلتر.",
          en: "Power BI measure language with row/filter contexts.",
        },
      },
      {
        term: "Total Cost of Ownership",
        termAr: "كلفة ملكية كلية",
        definition: {
          ar: "كلفة ملكية كلية: تراخيص وتشغيل وتدريب وإدارة.",
          en: "Licenses, operations, training, administration total.",
        },
      },
      {
        term: "Weighted Matrix",
        termAr: "Weighted Matrix",
        definition: {
          ar: "مصفوفة معايير بأوزان سياق عمل.",
          en: "Criteria matrix weighted by business context.",
        },
      },
      {
        term: "Proof Trial",
        termAr: "Proof Trial",
        definition: {
          ar: "تجربة إثبات بسؤال وبيانات ومستخدمين حقيقيين.",
          en: "Trial with real question, data, users.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Power BI weighted: 1.5+1.25+0.6+0.6+0.4 = 4.35\nTableau weighted: 0.6+0.75+1.0+0.6+0.3 = 3.25\nContext: Microsoft-heavy company - result flips in exploration-heavy context",
    quiz: [
      {
        questionAr:
          "شركة Microsoft وAzure وفريق Excel و100 مشاهد. ميل أولي معقول؟",
        questionEn:
          "Microsoft/Azure company, Excel team, 100 viewers. Reasonable initial lean?",
        optionsAr: [
          "Tableau حتمًا بلا تجربة",
          "لا أداة BI أبدًا",
          "أداة بلا صلاحيات",
          "Power BI لتكامل ومهارة وكلفة دخول، يثبت بتجربة",
        ],
        optionsEn: [
          "Tableau inevitably, no trial",
          "No BI tool ever",
          "Tool without permissions",
          "Power BI for integration, skill, entry cost, proven by trial",
        ],
        answer: 3,
        explanationAr:
          "سياق Microsoft يميل Power BI لكن تجربة إثبات تحسم لا ميل وحده.",
        explanationEn:
          "Microsoft context leans Power BI, but proof trial decides, not lean alone.",
      },
      {
        questionAr: "مقارنة كلفة أداتين بسعر ترخيص فقط. نقصها؟",
        questionEn: "Comparing two tools by license price only. Its flaw?",
        optionsAr: [
          "تتجاهل تدريبًا وإدارة وهجرة وتبنيًا وبنية",
          "السعر أهم من كل شيء دائمًا",
          "التدريب مجاني دائمًا",
          "الهجرة لحظية بلا كلفة",
        ],
        optionsEn: [
          "Ignores training, administration, migration, adoption, infrastructure",
          "Price always matters most",
          "Training always free",
          "Migration instant, costless",
        ],
        answer: 0,
        explanationAr: "كلفة ملكية كلية تقرر اقتصاد أداة لا ملصقها.",
        explanationEn:
          "Total ownership cost decides tool economics, not sticker.",
      },
      {
        questionAr: "عرض بائع ببيانات نظيفة مثالية أبهر الإدارة. خطوتك؟",
        questionEn:
          "Vendor demo on perfect clean data dazzled management. Your step?",
        optionsAr: [
          "توقيع فوري قبل تغير سعر",
          "تجربة إثبات بسؤال وبيانات ومستخدمين حقيقيين قبل عقد",
          "رفض كل الأدوات",
          "شراء أداتين معًا",
        ],
        optionsEn: [
          "Sign immediately before price changes",
          "Proof trial with real question, data, users before contract",
          "Reject all tools",
          "Buy both tools together",
        ],
        answer: 1,
        explanationAr: "سياقك الحقيقي يكشف أداء وحوكمة وتبنيًا لا عرضه.",
        explanationEn:
          "Your real context reveals performance, governance, adoption—not their demo.",
      },
      {
        questionAr:
          "معيار كلفة 60% وتصور 40%، أداة درجاتها 5 و3. مجموعها الموزون؟",
        questionEn:
          "Cost criterion 60%, visualization 40%, tool scores 5 and 3. Weighted total?",
        optionsAr: ["8", "4", "4.2", "3.2"],
        optionsEn: ["8", "4", "4.2", "3.2"],
        answer: 2,
        explanationAr: "5 في 0.6 تساوي 3 و3 في 0.4 تساوي 1.2 مجموعهما 4.2.",
        explanationEn: "5x0.6=3 and 3x0.4=1.2, total 4.2.",
      },
    ],
  },
  {
    slug: "tableau-capstone-interactive-dashboard-rubric",
    titleAr:
      "المشروع الختامي (Capstone): لوحة تفاعلية كاملة بسلم تقييم 100 نقطة ومعرض أعمال",
    titleEn:
      "Capstone: complete interactive dashboard with a 100-point rubric and portfolio",
    summaryAr:
      "مشروع تخرج الكورس: لوحة مبيعات تفاعلية كاملة من اتصال وتنظيف وحسابات وLOD ومعاملات ومجموعات إلى قصة ونشر آمن، بسلم تقييم 100 نقطة صريح وملف معرض أعمال يثبت مهارة محلل Tableau جاهز للعمل.",
    summaryEn:
      "Course graduation project: complete interactive sales dashboard from connection, cleaning, calculations, LOD, parameters, and sets to story and safe publishing, with an explicit 100-point rubric and portfolio file proving job-ready Tableau analyst skill.",
    duration: "75 دقيقة",
    source: "https://help.tableau.com/current/pro/desktop/en-us/dashboards.htm",
    prerequisitesAr: [
      "متطلب سابق: وحدتا الأساسيات والحسابات — رسوم وفلاتر وحسابات وLOD ومعاملات ومجموعات.",
      "هدف الوحدة تحويل تحليل صحيح إلى لوحة قرار منشورة بأمان.",
    ],
    prerequisitesEn: [
      "Prerequisite: foundations and calculations units—charts, filters, calculations, LOD, parameters, sets.",
      "Unit goal: turn correct analysis into a safely published decision dashboard.",
    ],
    objectivesAr: [
      "بناء لوحة تفاعلية كاملة بسؤال قرار وجمهور محددين.",
      "دمج اتصال وحسابات وLOD ومعامل ومجموعة وأفعال بلا ازدحام.",
      "توثيق مصادر وتعريفات مقاييس وحدود بيانات وحداثة تحديث.",
      "نشر آمن بوجهة تناسب حساسية البيانات وصلاحيات مختبرة.",
      "تقييم ذاتي بسلم 100 نقطة وتحسين أضعف بند قبل عرض.",
    ],
    objectivesEn: [
      "Build a complete interactive dashboard with defined decision question and audience.",
      "Integrate connection, calculations, LOD, parameter, set, and actions without clutter.",
      "Document sources, metric definitions, data limits, and refresh freshness.",
      "Publish safely to a destination fitting data sensitivity with tested permissions.",
      "Self-assess with a 100-point rubric and improve weakest item before presenting.",
    ],
    explanationAr: [
      "المشروع الختامي يجمع الكورس في منتج واحد قابل للعرض على صاحب عمل: لوحة مبيعات متجر تفاعلية تجيب هل نحن على الهدف، أين الخطر، أي عملاء قيمة مهددون، وما الإجراء. بياناتك وهمية أو عامة إن نشرت Public، أو حقيقية خاصة إن نشرت Cloud/Server بصلاحيات؛ حساسية البيانات تقرر الوجهة كما تعلمت.",
      "متطلبات بناء: مصدر موثق بتنظيف وعلاقات سليمة، مقاييس معرفة (مبيعات صافية، هامش، متوسط عميل)، حساب LOD واحد مبرر، معامل عتبة أو سيناريو، مجموعة شريحة ديناميكية، أفعال فلتر وتمييز، تخطيط جوال، وقصة أربع نقاط لقرار. كل عنصر يخدم سؤال اللوحة؛ عنصر استعراضي بلا خدمة يحذف ولو أتقنته.",
      "سلم التقييم 100 نقطة: سؤال وقرار 15، بيانات وتعريفات وتحقق 20، رسوم واختيار صادق 20، حسابات وLOD ومعامل ومجموعة 20، تفاعل وتخطيط أجهزة 10، قصة وعناوين نتائج 10، نشر آمن وتوثيق 5. قيّم ذاتيًا بصدق وحسّن أضعف بند أولًا؛ معرض أعمال يشرح قراراتك وحدود بياناتك أقوى من لقطة جميلة صامتة.",
    ],
    explanationEn: [
      "The capstone gathers the course into one employer-presentable product: an interactive store sales dashboard answering are we on target, where is risk, which value customers are threatened, and what action. Your data is invented or public if publishing to Public, or real and private on Cloud/Server with permissions; sensitivity decides destination as you learned.",
      "Build requirements: documented source with cleaning and sound relationships, defined metrics (net sales, margin, average customer), one justified LOD calculation, threshold or scenario parameter, dynamic segment set, filter and highlight actions, phone layout, and four-point decision story. Every element serves the dashboard question; a showpiece element serving nothing gets deleted however mastered.",
      "100-point rubric: question and decision 15, data/definitions/verification 20, charts and honest choice 20, calculations/LOD/parameter/set 20, interaction and device layout 10, story and result titles 10, safe publishing and documentation 5. Self-assess honestly and improve weakest item first; a portfolio explaining decisions and data limits beats a silent pretty screenshot.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هيكل مشروع بأرقام مرجعية",
          en: "Start here: easy example first—project skeleton with reference numbers",
        },
        paragraphs: {
          ar: [
            "(1) سؤال: هل مبيعات 2026 على الهدف وأي منطقة وشريحة عملاء تحتاج تدخلًا؟ جمهور مدير مبيعات.",
            "(2) أرقام مرجعية تتحقق منها لوحتك: مبيعات حتى أبريل 460 من هدف 500 أي 92%، مناطق 120/90/60/30، هامش شركة 14% بمثال منتجين أو هامشك الموثق.",
            "(3) ابنِ طبقات: KPI علوية، اتجاه شهري، مناطق، شريحة عملاء قيمة مهددة بمجموعة مركبة.",
            "(4) أضف معامل عتبة وفعل فلتر منطقة وتمييز منتج وتخطيط جوال وقصة أربع نقاط.",
            "(5) قيّم بسلم 100 وحسّن أضعف بند، ثم انشر بوجهة آمنة واكتب صفحة معرض: سؤال وبيانات وقرارات وحدود ورابط.",
          ],
          en: [
            "(1) Question: are 2026 sales on target and which region and customer segment need intervention? Audience: sales manager.",
            "(2) Reference numbers your dashboard must verify: sales to April 460 of target 500 = 92%, regions 120/90/60/30, company margin 14% in the two-product example or your documented margin.",
            "(3) Build layers: top KPIs, monthly trend, regions, at-risk value customer segment via combined set.",
            "(4) Add threshold parameter, region filter action, product highlight, phone layout, four-point story.",
            "(5) Assess with 100-point rubric, improve weakest item, publish to safe destination, write portfolio page: question, data, decisions, limits, link.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Capstone reference: Sales 460/500=92% | Regions 120/90/60/30 | Trend 100/120/90/150\nRubric: Question 15 + Data 20 + Charts 20 + Calculations 20 + Interaction 10 + Story 10 + Publishing 5 = 100",
          explanation: {
            ar: "هيكل مشروع وسلّم تقييم مجموع بنوده 100 تمامًا.",
            en: "Project skeleton and rubric items summing exactly to 100.",
          },
          expectedOutput: "مشروع بسلم 100 نقطة وأرقام مرجعية تتحقق منها اللوحة",
        },
      },
      {
        title: {
          ar: "توثيق ومعرض أعمال وحدود صادقة",
          en: "Documentation, portfolio, and honest limits",
        },
        paragraphs: {
          ar: [
            "صفحة معرض أعمالك تشرح: سؤال قرار، مصدر بيانات وحساسيتها ووجهة نشر، تعريفات مقاييس بصيغها، قرارات تصميم وحساب وسببها، حدود بيانات (فترة، استبعادات، حداثة تحديث)، وما ستفعله ببيانات ووقت أكثر. صاحب عمل يقرأ هذا يرى محللًا يفكر، لا مشغّل أداة يرسم.",
            "قبل العرض اختبر كغريب: افتح اللوحة على جوال، انقر كل فعل، حرّك كل معامل، اقرأ العناوين وحدها، وتحقق رقمًا واحدًا من المصدر يدويًا. أي كسر تكتشفه أنت أرخص من كسر يكتشفه مدير في اجتماع.",
          ],
          en: [
            "Your portfolio page explains: decision question, data source, sensitivity and publishing destination, metric definitions with formulas, design and calculation decisions and reasons, data limits (period, exclusions, refresh freshness), and what you would do with more data and time. An employer reading this sees a thinking analyst, not a tool operator drawing.",
            "Before presenting, test as a stranger: open dashboard on phone, click every action, move every parameter, read titles alone, and hand-verify one number from source. Any break you find is cheaper than one a manager finds in a meeting.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Portfolio page: Question | Data & sensitivity | Metric definitions | Decisions | Limits | Link\nStranger test: phone, every action, every parameter, titles only, one hand-verified number",
          explanation: {
            ar: "مثال تطبيقي ثانٍ بنتيجة حرفية تتحقق منها بنفسك قبل الانتقال.",
            en: "A second applied example with a literal result to verify yourself before moving on.",
          },
          expectedOutput: "صفحة معرض موثقة واختبار غريب قبل العرض",
        },
        table: {
          title: {
            ar: "جدول قرار: سلم تقييم المشروع 100 نقطة",
            en: "Decision table: capstone 100-point rubric",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سؤال قرار وجمهور وعناوين نتائج",
                "15 نقطة",
                "لوحة تجيب قرارًا لا تعرض كل شيء",
              ],
              cellsEn: [
                "Decision question, audience, result titles",
                "15 points",
                "Dashboard answers a decision, not everything",
              ],
            },
            {
              cellsAr: [
                "بيانات وتعريفات وتحقق أرقام",
                "20 نقطة",
                "مصدر موثق ومجاميع مرجعية متطابقة",
              ],
              cellsEn: [
                "Data, definitions, number verification",
                "20 points",
                "Documented source, matching reference totals",
              ],
            },
            {
              cellsAr: [
                "رسوم صادقة وتسلسل بصري",
                "20 نقطة",
                "اختيار بسؤال ومحاور وألوان بمعنى",
              ],
              cellsEn: [
                "Honest charts and visual hierarchy",
                "20 points",
                "Choice by question, meaningful axes/color",
              ],
            },
            {
              cellsAr: [
                "حسابات وLOD ومعامل ومجموعة",
                "20 نقطة",
                "كل عنصر مبرر بسؤال لا استعراض",
              ],
              cellsEn: [
                "Calculations, LOD, parameter, set",
                "20 points",
                "Every element justified by question, not showpiece",
              ],
            },
            {
              cellsAr: [
                "تفاعل وأجهزة وقصة ونشر آمن",
                "25 نقطة",
                "أفعال وجوال وقرار ووجهة آمنة موثقة",
              ],
              cellsEn: [
                "Interaction, devices, story, safe publishing",
                "25 points",
                "Actions, phone, decision, documented safe destination",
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
          ar: "خطأ: مشروع استعراضي بلا سؤال قرار",
          en: "Mistake: showpiece project without decision question",
        },
        body: {
          ar: "كل تقنيات الكورس مكدسة لا تعني لوحة؛ سؤال واحد يحكم العناصر.",
          en: "All course techniques stacked is not a dashboard; one question governs elements.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نشر مشروع ببيانات حقيقية على Public",
          en: "Mistake: publishing project with real data to Public",
        },
        body: {
          ar: "معرض أعمال لا يبرر تسريبًا؛ بيانات وهمية لPublic أو وجهة خاصة.",
          en: "Portfolio never justifies a leak; invented data for Public or private destination.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم ذاتي مجامل بلا تحسين",
          en: "Mistake: flattering self-assessment without improvement",
        },
        body: {
          ar: "سلم 100 يكشف أضعف بند؛ حسّنه قبل عرض لا بعده.",
          en: "100-point rubric reveals weakest item; improve it before presenting, not after.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقييم ذاتي",
          en: "Exercise: self-assessment",
        },
        prompt: {
          ar: "قيّم مشروعك ببنود سلم 100 واذكر أضعف بند وخطة تحسينه بخطوة وموعد.",
          en: "Assess your project by 100-point rubric items; name weakest item and improvement step with date.",
        },
        requirements: {
          ar: ["مجموع بنود يساوي درجتك من 100.", "تحسين محدد لا وعد عام."],
          en: [
            "Item scores sum to your grade of 100.",
            "Specific improvement, not general promise.",
          ],
        },
        hint: {
          ar: "صدق التقييم جزء من المهارة.",
          en: "Honest assessment is part of the skill.",
        },
        solution: {
          language: "text",
          code: "Question 12/15, Data 16/20, Charts 17/20, Calculations 14/20, Interaction/Story/Publishing 20/25\nTotal 79/100 - weakest: calculations; improve LOD justification and parameter title by Friday",
          explanation: {
            ar: "درجة موثقة وأضعف بند بخطة.",
            en: "Documented grade and weakest item with plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صفحة معرض",
          en: "Exercise: portfolio page",
        },
        prompt: {
          ar: "اكتب فقرة معرض مشروعك: سؤال وبيانات ووجهة نشر وقرار وحدود في 5 جمل.",
          en: "Write your project portfolio paragraph: question, data, publishing destination, decision, limits in 5 sentences.",
        },
        requirements: {
          ar: ["حساسية بيانات ووجهة متطابقتان.", "حدود بيانات صريحة لا إخفاء."],
          en: [
            "Data sensitivity and destination match.",
            "Explicit data limits, no hiding.",
          ],
        },
        hint: {
          ar: "صاحب عمل يثق بحدود معلنة.",
          en: "Employers trust declared limits.",
        },
        solution: {
          language: "text",
          code: "لوحة مبيعات تجيب هل نحن على الهدف وأين الخطر، ببيانات وهمية منشورة Public لمعرض أعمال. مقاييسها معرفة بصيغ موثقة وتفاعلها فلتر منطقة ومعامل عتبة وشريحة مهددة. حدودها فترة أربعة شهور وبيانات وهمية لا تمثل سوقًا حقيقيًا. قرارها المقترح استثمار توزيع في أضعف منطقة بهدف حصة مقاس.",
          explanation: {
            ar: "معرض صادق يبيع تفكيرًا لا لقطة.",
            en: "Honest portfolio selling thinking, not a screenshot.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي لوحة قرار كاملة لا تكديس تقنيات.",
      "سلم 100: سؤال وبيانات ورسوم وحسابات وتفاعل وقصة ونشر.",
      "أرقام مرجعية تتحقق منها اللوحة من المصدر يدويًا.",
      "وجهة نشر تتبع حساسية بيانات بلا استثناء معرض.",
      "معرض موثق بحدود صادقة يثبت محللًا يفكر.",
    ],
    takeawaysEn: [
      "Capstone is a complete decision dashboard, not technique stacking.",
      "100 rubric: question, data, charts, calculations, interaction, story, publishing.",
      "Reference numbers hand-verified from source by the dashboard.",
      "Publishing destination follows data sensitivity, no portfolio exception.",
      "Documented portfolio with honest limits proves a thinking analyst.",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "Capstone",
        definition: {
          ar: "مشروع ختامي جامع لمهارات الكورس.",
          en: "Graduation project gathering course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "Rubric",
        definition: {
          ar: "سلم تقييم ببنود ونقاط صريحة.",
          en: "Assessment scale with explicit items and points.",
        },
      },
      {
        term: "Portfolio",
        termAr: "Portfolio",
        definition: {
          ar: "معرض أعمال موثق بقرارات وحدود ورابط.",
          en: "Documented work showcase with decisions, limits, link.",
        },
      },
      {
        term: "Metric Definition",
        termAr: "Metric Definition",
        definition: {
          ar: "تعريف مقياس بصيغته ونطاقه وحداثته.",
          en: "Measure definition with formula, scope, freshness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "Capstone reference: Sales 460/500=92% | Regions 120/90/60/30 | Trend 100/120/90/150\nRubric: Question 15 + Data 20 + Charts 20 + Calculations 20 + Interaction 10 + Story 10 + Publishing 5 = 100",
    quiz: [
      {
        questionAr:
          "مشروع فيه كل تقنيات الكورس لكن بلا سؤال قرار. تقييمه المهني؟",
        questionEn:
          "Project with every course technique but no decision question. Professional assessment?",
        optionsAr: [
          "تكديس استعراضي؛ سؤال واحد يجب أن يحكم العناصر",
          "كامل لأنه يستخدم كل شيء",
          "أفضل من لوحة بسيطة دائمًا",
          "يحتاج تقنيات أكثر",
        ],
        optionsEn: [
          "Showpiece stacking; one question must govern elements",
          "Complete because it uses everything",
          "Always better than simple dashboard",
          "Needs more techniques",
        ],
        answer: 0,
        explanationAr: "المهارة اختيار ما يخدم قرارًا وحذف ما لا يخدمه.",
        explanationEn:
          "Skill is choosing what serves a decision and deleting what does not.",
      },
      {
        questionAr:
          "مشروع معرض ببيانات شركة حقيقية تريد رابطه في سيرتك. الوجهة؟",
        questionEn:
          "Portfolio project with real company data, want link in CV. Destination?",
        optionsAr: [
          "Public فالسيرة تحتاج رابطًا",
          "بيانات وهمية لPublic أو وجهة خاصة بإذن؛ لا حقيقي علني",
          "رابط سري على Public",
          "حذف أسماء فقط ونشر أرقام حقيقية",
        ],
        optionsEn: [
          "Public, CV needs a link",
          "Invented data for Public or private destination with permission; never real public",
          "Secret link on Public",
          "Delete names only, publish real numbers",
        ],
        answer: 1,
        explanationAr: "علنية Public تشمل البيانات؛ معرض لا يبرر تسريبًا أبدًا.",
        explanationEn:
          "Public openness includes data; portfolio never justifies a leak.",
      },
      {
        questionAr: "بنود سلم: 15 و20 و20 و20 و25. مجموعها ودلالته؟",
        questionEn: "Rubric items 15, 20, 20, 20, 25. Sum and meaning?",
        optionsAr: [
          "85 نقطة ناقصة",
          "125 نقطة زائدة",
          "100 نقطة تقييم كامل متوازن",
          "لا معنى للأرقام",
        ],
        optionsEn: [
          "85, incomplete",
          "125, excess",
          "100 points, complete balanced assessment",
          "Numbers meaningless",
        ],
        answer: 2,
        explanationAr: "15+20+20+20+25 يساوي 100 تمامًا.",
        explanationEn: "15+20+20+20+25 equals exactly 100.",
      },
      {
        questionAr: "قبل عرض مشروعك على مدير، أرخص اختبار كاسر؟",
        questionEn:
          "Before presenting your project to a manager, cheapest breaking test?",
        optionsAr: [
          "تغيير ألوان أخير",
          "إضافة رسم جديد",
          "حذف توثيق حدود",
          "اختبار غريب: جوال وكل فعل ومعامل وعناوين ورقم يدوي",
        ],
        optionsEn: [
          "Final color change",
          "Add a new chart",
          "Delete limits documentation",
          "Stranger test: phone, every action/parameter, titles, hand number",
        ],
        answer: 3,
        explanationAr: "كسر تكتشفه أنت أرخص من كسر في اجتماع قرار.",
        explanationEn:
          "A break you find is cheaper than one in a decision meeting.",
      },
    ],
  },
];
