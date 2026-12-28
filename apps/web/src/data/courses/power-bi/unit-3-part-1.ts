import type { CourseLesson } from "@/data/course-types";

export const powerBiUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "dax-variables-iterators-advanced",
    titleAr:
      "DAX متقدم: متغيرات ومكرّرات (Variables and Iterators): قراءة وأداء ووضوح",
    titleEn:
      "Advanced DAX: variables and iterators—readability, performance, clarity",
    summaryAr:
      "VAR وRETURN لالتقاط قيم مرة واحدة وتسميتها، ومكرّرات متداخلة بحذر، وMAXX وMINX وPRODUCTX بمدخل، وإعادة كتابة مقاييسنا بمتغيرات دون تغيير أرقامها: هامش 36% ونمو 228.57%.",
    summaryEn:
      "VAR and RETURN to capture values once and name them, nested iterators with care, MAXX/MINX/PRODUCTX intro, and rewriting our measures with variables without changing numbers: margin 36% and growth 228.57%.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/var-function-dax",
    objectivesAr: [
      "استخدام VAR/RETURN لتسمية قيم وسيطة وتجنب تكرار حساب.",
      "فهم أن المتغير يُقيّم مرة في سياق تعريفه.",
      "كتابة مكرّر متداخل صحيح وقياس كلفته ذهنيًا.",
      "استخدام MAXX/MINX لأسئلة أكبر/أصغر قيمة مشتقة.",
      "إعادة كتابة مقياس معقد مقروءًا بلا تغيير نتيجة.",
    ],
    objectivesEn: [
      "Use VAR/RETURN to name intermediate values and avoid repeated calculation.",
      "Understand a variable evaluates once in its definition context.",
      "Write a correct nested iterator and reason about its cost.",
      "Use MAXX/MINX for largest/smallest derived value questions.",
      "Rewrite a complex measure readably with unchanged result.",
    ],
    explanationAr: [
      "VAR اسم = تعبير ثم RETURN نتيجة: المتغير يُقيّم مرة واحدة عند التعريف في سياقه الحالي ويُستعمل كقيمة ثابتة بعدها. فوائد: قراءة كقصة، أداء بتجنب إعادة حساب مقياس مكلف، وتصحيح بعرض قيمة وسيطة. متغير لا يتغير بتغير فلاتر لاحقة داخل الصيغة — هذه قوته وخطر سوء فهمه.",
      "مكرّرات متداخلة تضرب الكلفة: SUMX(Customer, SUMX(Product, ...)) يزور 3×2=6 تركيبات عندنا، لكن مليون عميل × ألف منتج كارثة. اسأل دائمًا: كم صفًا يزور كل مستوى؟ وفضّل تجميعًا بسيطًا أو CALCULATE على تداخل عميق.",
      "MAXX(Sales, Sales[Qty]*Sales[UnitPrice]) أكبر إيراد صف = 100 (الطلب 1)، وMINX أصغره = 20 (الطلب 3). أسئلة «أكبر عميل» تحتاج مكرّر بعد مع مقياس وانتقال سياق: MAXX(Customer,[Total Revenue])=160 ‏(Sara).",
    ],
    explanationEn: [
      "VAR name = expression then RETURN result: the variable evaluates once at definition in its current context and is used as a fixed value after. Benefits: reads like a story, performance by avoiding recomputing an expensive measure, debugging by surfacing intermediate values. A variable does not change with later filters inside the formula—that is its power and misunderstanding risk.",
      "Nested iterators multiply cost: SUMX(Customer, SUMX(Product, ...)) visits 3×2=6 combinations here, but a million customers × a thousand products is a disaster. Always ask how many rows each level visits; prefer simple aggregation or CALCULATE over deep nesting.",
      "MAXX(Sales, Sales[Qty]*Sales[UnitPrice]) largest row revenue = 100 (order 1); MINX smallest = 20 (order 3). 'Largest customer' questions need a dimension iterator with a measure and context transition: MAXX(Customer,[Total Revenue])=160 (Sara).",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هامش بمتغيرات",
          en: "Start here: easy example first—margin with variables",
        },
        paragraphs: {
          ar: [
            "أعد كتابة Margin %: ‏VAR Revenue = [Total Revenue] ثم VAR Profit = [Total Profit] ثم RETURN DIVIDE(Profit, Revenue). النتيجة 36.00% كليًا و37.14% في North كما قبل حرفيًا؛ تغيرت القراءة لا الرقم. سمِّ المتغيرات بلغة عمل وعلّق بسطر قصد عند تعقيد.",
            "جرّب تصحيحًا: RETURN Revenue وحده مؤقتًا لترى القيمة الوسيطة في بطاقة، ثم أعد النتيجة. عادة تصحيح DAX الأولى.",
          ],
          en: [
            "Rewrite Margin %: VAR Revenue = [Total Revenue], VAR Profit = [Total Profit], RETURN DIVIDE(Profit, Revenue). Result 36.00% overall and 37.14% in North exactly as before; readability changed, not the number. Name variables in business language and comment intent when complex.",
            "Debug trick: RETURN Revenue alone temporarily to see the intermediate value in a card, then restore the result. The first DAX debugging habit.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Margin % =\nVAR Revenue = [Total Revenue]\nVAR Profit = [Total Profit]\nRETURN\n    DIVIDE ( Profit, Revenue )\n// All: 36.00% | North: 37.14% | South: 33.33%",
          explanation: {
            ar: "متغيران مسميان ونتيجة نسبة واضحة.",
            en: "Two named variables and a clear ratio result.",
          },
          expectedOutput: "36.00%",
        },
      },
      {
        title: {
          ar: "نمو سنوي مقروء ومتغير سياق",
          en: "Readable YoY and context variables",
        },
        paragraphs: {
          ar: [
            "YoY % بمتغيرات: VAR Current = [Total Revenue] وVAR Prior = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])) وRETURN DIVIDE(Current-Prior, Prior). سنة 2025: Current=230 وPrior=70 والنتيجة 228.57%. المتغيران التقطا سياقيهما عند التعريف؛ Prior بفلتره الزمني الخاص.",
            "خطأ شائع: تعريف متغير ثم توقع تغيره داخل CALCULATE لاحق؛ المتغير قيمة مجمدة. إن أردت إعادة تقييم بسياق جديد فاستدعِ المقياس داخل CALCULATE لا المتغير.",
          ],
          en: [
            "YoY % with variables: VAR Current = [Total Revenue], VAR Prior = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])), RETURN DIVIDE(Current-Prior, Prior). Year 2025: Current=230, Prior=70, result 228.57%. Each variable captured its context at definition; Prior with its own time filter.",
            "Common error: defining a variable then expecting it to change inside a later CALCULATE; a variable is a frozen value. To re-evaluate in a new context, call the measure inside CALCULATE, not the variable.",
          ],
        },
        table: {
          title: {
            ar: "قرار: متغير أم تكرار تعبير؟",
            en: "Decision: variable or repeated expression?",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة وسيطة تستعمل مرتين",
                "VAR",
                "حساب مرة وقراءة أوضح",
              ],
              cellsEn: [
                "Intermediate value used twice",
                "VAR",
                "Compute once, clearer reading",
              ],
            },
            {
              cellsAr: [
                "قيمة يجب أن تتغير بفلتر لاحق",
                "استدعاء مقياس داخل CALCULATE",
                "المتغير مجمد",
              ],
              cellsEn: [
                "Value must change with later filter",
                "Call measure inside CALCULATE",
                "Variable is frozen",
              ],
            },
            {
              cellsAr: [
                "تصحيح صيغة معقدة",
                "RETURN وسيط مؤقتًا",
                "رؤية قيمة مرحلية",
              ],
              cellsEn: [
                "Debugging complex formula",
                "Temporarily RETURN intermediate",
                "See staged value",
              ],
            },
            {
              cellsAr: ["تعبير بسيط مرة واحدة", "بلا متغير", "لا تعقيد زائد"],
              cellsEn: [
                "Simple expression once",
                "No variable",
                "No extra complexity",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "مكرّرات متداخلة وكلفة",
          en: "Nested iterators and cost",
        },
        paragraphs: {
          ar: [
            "متوسط إيراد عميل-منتج: SUMX(Customer, SUMX(Product, [Total Revenue])) يزور 6 تركيبات ويجمع إيراداتها: Sara-Keyboard ‏140 وSara-Mouse ‏20 وOmar-Mouse ‏90 وLina-Keyboard ‏50 وباقي تركيبتين فارغتين؛ المجموع 300. فهم الزيارات يمنع مفاجآت أداء عند نمو الأبعاد.",
            "بديل أخف غالبًا: تجميع مباشر على حقائق بسياق الرسم. التداخل لأَسئلة لا يجيبها تجميع بسيط، وبحدود صفوف معروفة.",
          ],
          en: [
            "Customer-product revenue: SUMX(Customer, SUMX(Product, [Total Revenue])) visits 6 combinations summing their revenues: Sara-Keyboard 140, Sara-Mouse 20, Omar-Mouse 90, Lina-Keyboard 50, two empty combinations; total 300. Understanding visits prevents performance surprises as dimensions grow.",
            "A lighter alternative often: direct aggregation on facts in visual context. Nesting is for questions simple aggregation cannot answer, with known row bounds.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: متغير مجمد لا يتبع فلترًا لاحقًا",
            en: "Warning: a frozen variable does not follow later filters",
          },
          body: {
            ar: "VAR X = [Total Revenue] ثم CALCULATE(X, ...) لا يعيد حساب X بفلتر جديد؛ ضع المقياس نفسه داخل CALCULATE.",
            en: "VAR X = [Total Revenue] then CALCULATE(X, ...) does not recompute X under a new filter; put the measure itself inside CALCULATE.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: توقع متغير يتغير بسياق لاحق",
          en: "Mistake: expecting a variable to change with later context",
        },
        body: {
          ar: "المتغير قيمة عند التعريف؛ إعادة التقييم باستدعاء مقياس.",
          en: "Variable is value at definition; re-evaluate by calling the measure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تداخل مكرّرات على أبعاد ضخمة",
          en: "Mistake: nesting iterators over huge dimensions",
        },
        body: {
          ar: "كلفة ضرب صفوف؛ حدّد الزيارات أو بسّط.",
          en: "Cost multiplies rows; bound visits or simplify.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متغيرات بأسماء شيفرة غامضة",
          en: "Mistake: variables with cryptic code names",
        },
        body: {
          ar: "VAR x1 لا يشرح؛ أسماء عمل تقرأ كقصة.",
          en: "VAR x1 explains nothing; business names read as a story.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أكبر عميل وأصغر صف",
          en: "Exercise: largest customer and smallest row",
        },
        prompt: {
          ar: "اكتب مقياسي أكبر إيراد عميل وأصغر إيراد صف وقيمتيهما.",
          en: "Write largest customer revenue and smallest row revenue measures and values.",
        },
        requirements: {
          ar: ["MAXX بعد ومقياس، MINX حقائق وتعبير."],
          en: ["MAXX dimension+measure; MINX facts+expression."],
        },
        hint: {
          ar: "Sara ‏160 وطلب 3 ‏20.",
          en: "Sara 160; order 3 is 20.",
        },
        solution: {
          language: "dax",
          code: "Largest Customer Revenue = MAXX ( Customer, [Total Revenue] ) -- 160 (Sara)\nSmallest Row Revenue = MINX ( Sales, Sales[Qty] * Sales[UnitPrice] ) -- 20 (order 3)",
          explanation: {
            ar: "مكرّرا أقصى وأدنى بسياقين مختلفين.",
            en: "Max/min iterators in two different contexts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو بمتغيرات فبراير",
          en: "Exercise: February growth with variables",
        },
        prompt: {
          ar: "اكتب YoY فبراير بمتغيري Current وPrior وقيمهما ونتيجته.",
          en: "Write February YoY with Current/Prior variables, their values, and result.",
        },
        requirements: {
          ar: ["70 و30."],
          en: ["70 and 30."],
        },
        hint: {
          ar: "40÷30.",
          en: "40/30.",
        },
        solution: {
          language: "dax",
          code: "VAR Current = [Total Revenue] -- Feb 2025: 70\nVAR Prior = CALCULATE([Total Revenue], SAMEPERIODLASTYEAR(DimDate[Date])) -- 30\nRETURN DIVIDE(Current - Prior, Prior) -- 133.33%",
          explanation: {
            ar: "متغيران سياقيان ونتيجة نمو مقروءة.",
            en: "Two context variables and a readable growth result.",
          },
        },
      },
    ],
    takeawaysAr: [
      "VAR يقيّم مرة ويسمّي قيمة وسيطة بوضوح.",
      "متغير مجمد لا يتبع فلاتر لاحقة.",
      "تداخل مكرّرات يضرب كلفة الزيارات.",
      "MAXX عميل 160 وMINX صف 20 أرقام تحقق.",
      "إعادة كتابة مقروءة لا تغير أرقامًا مثبتة.",
    ],
    takeawaysEn: [
      "VAR evaluates once and names an intermediate value clearly.",
      "A frozen variable does not follow later filters.",
      "Nested iterators multiply visit cost.",
      "MAXX customer 160 and MINX row 20 are check numbers.",
      "Readable rewrites do not change proven numbers.",
    ],
    glossary: [
      {
        term: "VAR / RETURN",
        definition: {
          ar: "تعريف متغيرات ثم نتيجة صيغة.",
          en: "Defining variables then formula result.",
        },
      },
      {
        term: "MAXX / MINX",
        definition: {
          ar: "أكبر/أصغر تعبير عبر صفوف جدول.",
          en: "Largest/smallest expression across table rows.",
        },
      },
      {
        term: "Nested iterator",
        definition: {
          ar: "مكرّر داخل مكرّر بكلفة مضروبة.",
          en: "Iterator inside iterator with multiplied cost.",
        },
      },
      {
        term: "Frozen value",
        definition: {
          ar: "قيمة متغير ثابتة عند تعريفها.",
          en: "Variable value fixed at definition.",
        },
      },
      {
        term: "Intermediate value",
        definition: {
          ar: "قيمة مرحلية داخل حساب معقد.",
          en: "Staged value inside a complex calculation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: variables\nMargin % =\nVAR Revenue = [Total Revenue]\nVAR Profit = [Total Profit]\nRETURN DIVIDE(Profit, Revenue) -- 36.00%",
    quiz: [
      {
        questionAr:
          'VAR X=[Total Revenue] ثم CALCULATE(X, Region="North") بلا فلتر أصلي. النتيجة؟',
        questionEn:
          "VAR X=[Total Revenue] then CALCULATE(X, Region='North') with no original filter. Result?",
        optionsAr: ["210", "90", "300 لأن X مجمد عند التعريف", "فراغ"],
        optionsEn: [
          "210",
          "90",
          "300 because X is frozen at definition",
          "Blank",
        ],
        answer: 2,
        explanationAr: "المتغير لا يعاد تقييمه بفلتر لاحق.",
        explanationEn: "Variable is not re-evaluated under later filter.",
      },
      {
        questionAr: "أكبر إيراد عميل بمثالنا ودالته؟",
        questionEn: "Largest customer revenue in our example and its function?",
        optionsAr: [
          "100 بـSUM",
          "300 بـCOUNTROWS",
          "50 بـAVERAGEX",
          "160 بـMAXX على Customer",
        ],
        optionsEn: [
          "100 via SUM",
          "300 via COUNTROWS",
          "50 via AVERAGEX",
          "160 via MAXX over Customer",
        ],
        answer: 3,
        explanationAr: "Sara ‏160 أكبر عميل بانتقال سياق.",
        explanationEn: "Sara 160, largest customer via context transition.",
      },
      {
        questionAr:
          "كلفة SUMX عميل داخلها SUMX منتج عند 100 ألف عميل و10 آلاف منتج؟",
        questionEn:
          "Cost of SUMX customer containing SUMX product at 100k customers and 10k products?",
        optionsAr: [
          "مليار زيارة تركيبة؛ تجنب/بسّط",
          "110 آلاف فقط",
          "بلا كلفة",
          "أسرع دائمًا",
        ],
        optionsEn: [
          "A billion combination visits; avoid/simplify",
          "Only 110k",
          "No cost",
          "Always faster",
        ],
        answer: 0,
        explanationAr: "التداخل يضرب الصفوف.",
        explanationEn: "Nesting multiplies rows.",
      },
      {
        questionAr: "فائدة RETURN وسيط مؤقتًا؟",
        questionEn: "Benefit of temporarily RETURNing an intermediate?",
        optionsAr: [
          "إلغاء ترخيص",
          "رؤية قيمة مرحلية للتصحيح",
          "حذف بيانات",
          "تغيير علاقات",
        ],
        optionsEn: [
          "Removing licensing",
          "Seeing a staged value for debugging",
          "Deleting data",
          "Changing relationships",
        ],
        answer: 1,
        explanationAr: "تصحيح مرحلي قبل النتيجة النهائية.",
        explanationEn: "Staged debugging before final result.",
      },
    ],
  },
  {
    slug: "dax-ranking-topn-conditional",
    titleAr:
      "الترتيب وأعلى N والشروط (Ranking, TopN, and Conditionals): RANKX وTOPN وSWITCH",
    titleEn: "Ranking, TopN, and conditionals: RANKX, TOPN, and SWITCH",
    summaryAr:
      "RANKX لترتيب عملاء ومنتجات، وTOPN لأعلى عملاء بمقياس، وشروط IF وSWITCH لفئات أداء، ومعالجة تعادل وفراغ، بأرقام: Sara أول 160 وKeyboard أول 190.",
    summaryEn:
      "RANKX to rank customers and products, TOPN for top customers by measure, IF and SWITCH conditionals for performance bands, and tie/blank handling—with numbers: Sara first at 160, Keyboard first at 190.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/rankx-function-dax",
    objectivesAr: [
      "بناء مقياس ترتيب عميل بـRANKX صحيح السياق.",
      "استخراج أعلى N عملاء بـTOPN داخل CALCULATE.",
      "تصنيف أداء بـSWITCH وIF بحدود موثقة.",
      "معالجة تعادل قيم وترتيب كثيف مقابل قياسي.",
      "تجنب ترتيب بلا إزالة فلتر الفئة الحالية.",
    ],
    objectivesEn: [
      "Build a customer rank measure with RANKX in correct context.",
      "Extract top N customers with TOPN inside CALCULATE.",
      "Classify performance with SWITCH and IF with documented bounds.",
      "Handle tied values and dense versus standard ranking.",
      "Avoid ranking without removing the current category filter.",
    ],
    explanationAr: [
      "RANKX(جدول، تعبير، قيمة، ترتيب، تعادل) يرتب قيمة داخل جدول: Customer Rank = RANKX(ALL(Customer), [Total Revenue]) يعطي Sara ‏1 وOmar ‏2 وLina ‏3 في رسم عملاء. ALL(Customer) ضرورية لأن سياق نقطة الرسم يفلتر عميلًا واحدًا فيرتب نفسه أولًا دائمًا بلا إزالة.",
      "TOPN(2, Customer, [Total Revenue]) جدول أعلى عميلين Sara وOmar؛ داخل CALCULATE يجمع إيرادهما: CALCULATE([Total Revenue], TOPN(2, ALL(Customer), [Total Revenue])) = 250 وحصتهما 83.33% من 300. تركيز إيراد عالٍ في عميلين معلومة مخاطر لا مجرد رقم.",
      'SWITCH(TRUE(), [Margin %]>=0.35,"Strong", [Margin %]>=0.30,"Watch","Weak") يصنف هامشًا: كلي 36% Strong وشمال 37.14% Strong وجنوب 33.33% Watch. حدود فئات قرار عمل موثق بتاريخه، لا أرقام سحرية في صيغة.',
    ],
    explanationEn: [
      "RANKX(table, expression, value, order, ties) ranks a value within a table: Customer Rank = RANKX(ALL(Customer), [Total Revenue]) gives Sara 1, Omar 2, Lina 3 in a customer chart. ALL(Customer) is essential because the data-point context filters one customer, who would always rank first without removal.",
      "TOPN(2, Customer, [Total Revenue]) is a table of top two customers Sara and Omar; inside CALCULATE it sums their revenue: CALCULATE([Total Revenue], TOPN(2, ALL(Customer), [Total Revenue])) = 250, their share 83.33% of 300. High revenue concentration in two customers is risk information, not just a number.",
      'SWITCH(TRUE(), [Margin %]>=0.35,"Strong", [Margin %]>=0.30,"Watch","Weak") classifies margin: overall 36% Strong, North 37.14% Strong, South 33.33% Watch. Band bounds are a documented business decision with a date, not magic numbers in a formula.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ترتيب العملاء",
          en: "Start here: easy example first—ranking customers",
        },
        paragraphs: {
          ar: [
            "مصفوفة عملاء بإيراد ومقياس Customer Rank = RANKX(ALL(Customer), [Total Revenue]): Sara ‏160 رتبة 1، Omar ‏90 رتبة 2، Lina ‏50 رتبة 3. احذف ALL ذهنيًا: كل عميل وحده في سياقه فيرتب 1 للجميع — خطأ كلاسيكي يكشفه فحص بسيط.",
            "رتّب المصفوفة بالرتبة تصاعديًا واعرض الإيراد بجانبها؛ رتبة بلا قيمة تخفي فجوات (160 مقابل 90 فجوة كبيرة).",
          ],
          en: [
            "Customer matrix with revenue and Customer Rank = RANKX(ALL(Customer), [Total Revenue]): Sara 160 rank 1, Omar 90 rank 2, Lina 50 rank 3. Remove ALL mentally: each customer alone in context ranks 1 for everyone—a classic error a simple check exposes.",
            "Sort the matrix by rank ascending and show revenue beside it; rank without value hides gaps (160 versus 90 is a large gap).",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Customer Rank = RANKX ( ALL ( Customer ), [Total Revenue] )\n// Sara 160 -> 1 | Omar 90 -> 2 | Lina 50 -> 3\nProduct Rank = RANKX ( ALL ( Product ), [Total Revenue] )\n// Keyboard 190 -> 1 | Mouse 110 -> 2",
          explanation: {
            ar: "ترتيب بإزالة فلتر الفئة الحالية.",
            en: "Ranking by removing the current category filter.",
          },
          expectedOutput: "Sara 1, Omar 2, Lina 3",
        },
      },
      {
        title: {
          ar: "أعلى N وتركيز إيراد",
          en: "Top N and revenue concentration",
        },
        paragraphs: {
          ar: [
            "Top 2 Customer Revenue = CALCULATE([Total Revenue], TOPN(2, ALL(Customer), [Total Revenue])) يعطي 250. حصته DIVIDE(250,300)=83.33%. في تقرير تنفيذي هذا تحذير اعتماد على عميلين، ويقترن بخطة تنويع لا احتفال فقط.",
            "تعادل عند حد N قد يعيد أكثر من N صفوف بحسب الدالة والسياق؛ وثّق معالجة تعادل واختبر قيمة حدّية متعادلة قبل نشر «أعلى 10».",
          ],
          en: [
            "Top 2 Customer Revenue = CALCULATE([Total Revenue], TOPN(2, ALL(Customer), [Total Revenue])) gives 250. Its share DIVIDE(250,300)=83.33%. In an executive report this warns of dependence on two customers and pairs with a diversification plan, not just celebration.",
            "Ties at the N boundary may return more than N rows depending on function and context; document tie handling and test a tied boundary value before publishing a 'Top 10'.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ترتيب أم أعلى N أم فلتر رسم؟",
            en: "Decision: rank, TopN, or visual filter?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "ملاحظة"],
            en: ["Need", "Tool", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "رتبة كل عميل في مصفوفة",
                "RANKX مع ALL",
                "قيمة بجانب رتبة",
              ],
              cellsEn: [
                "Each customer's rank in matrix",
                "RANKX with ALL",
                "Value beside rank",
              ],
            },
            {
              cellsAr: [
                "مجموع أعلى عميلين وحصتهما",
                "TOPN داخل CALCULATE",
                "تركيز ومخاطر",
              ],
              cellsEn: [
                "Top-two sum and share",
                "TOPN inside CALCULATE",
                "Concentration and risk",
              ],
            },
            {
              cellsAr: [
                "عرض أعلى 10 في رسم فقط",
                "Top N visual filter",
                "بلا مقياس جديد",
              ],
              cellsEn: [
                "Show top 10 in one visual only",
                "Top N visual filter",
                "No new measure",
              ],
            },
            {
              cellsAr: ["فئة أداء نصية", "SWITCH بحدود موثقة", "قرار عمل مؤرخ"],
              cellsEn: [
                "Text performance band",
                "SWITCH with documented bounds",
                "Dated business decision",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تعادل وفراغ وترتيب كثيف",
          en: "Ties, blanks, and dense ranking",
        },
        paragraphs: {
          ar: [
            "قيم متعادلة 90 و90: ترتيب قياسي (Skip) يعطي 2,2,4 وترتيب كثيف (Dense) يعطي 2,2,3؛ اختر بحسب معنى التقرير ووثّقه. عميل بلا مبيعات إيراده فارغ قد يرتب أخيرًا أو يختفي؛ قرر إظهاره بصفر صريح إن كان «لا مبيعات» معلومة.",
            "IF وSWITCH متداخلة عميقة تصعب قراءتها؛ متغيرات وحدود مسماة أو جدول فئات وربط نطاقي أنظف عند كثرة الفئات.",
          ],
          en: [
            "Tied values 90 and 90: standard (Skip) ranking gives 2,2,4; dense gives 2,2,3; choose by report meaning and document it. A customer with no sales has blank revenue and may rank last or vanish; decide to show explicit zero if 'no sales' is information.",
            "Deep nested IF/SWITCH gets unreadable; variables with named bounds or a bands table with range join is cleaner with many bands.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: رتبة بلا ALL كاذبة",
            en: "Warning: rank without ALL is false",
          },
          body: {
            ar: "كل فئة ترتب نفسها أولًا في سياقها؛ إزالة فلتر الفئة شرط ترتيب صحيح.",
            en: "Each category ranks itself first in its own context; removing the category filter is required for correct ranking.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: RANKX بلا ALL",
          en: "Mistake: RANKX without ALL",
        },
        body: {
          ar: "الجميع رتبة 1؛ أزل فلتر الفئة الحالية.",
          en: "Everyone rank 1; remove current category filter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعلى N بلا معالجة تعادل حدّي",
          en: "Mistake: TopN without boundary tie handling",
        },
        body: {
          ar: "قد تعود صفوف أكثر من N؛ وثّق واختبر تعادلًا.",
          en: "May return more than N rows; document and test ties.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود فئات سحرية بلا توثيق",
          en: "Mistake: magic band bounds undocumented",
        },
        body: {
          ar: "لا أحد يعرف لماذا 35%؛ وثّق قرارًا وتاريخًا ومالكًا.",
          en: "Nobody knows why 35%; document decision, date, owner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترتيب منتج وحصة أعلى منتج",
          en: "Exercise: product rank and top share",
        },
        prompt: {
          ar: "رتبة Keyboard وMouse وحصة الأعلى من الإجمالي.",
          en: "Keyboard and Mouse ranks and top share of total.",
        },
        requirements: {
          ar: ["RANKX وDIVIDE."],
          en: ["RANKX and DIVIDE."],
        },
        hint: {
          ar: "190 من 300.",
          en: "190 of 300.",
        },
        solution: {
          language: "text",
          code: "Keyboard rank 1 (190), Mouse rank 2 (110)\nTop product share = 190/300 = 63.33%",
          explanation: {
            ar: "ترتيب وحصة تركيز منتج.",
            en: "Rank and product concentration share.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فئة هامش منطقة",
          en: "Exercise: region margin band",
        },
        prompt: {
          ar: "بحدود Strong>=35% وWatch>=30%: فئة North وSouth والكلي.",
          en: "With Strong>=35%, Watch>=30%: band for North, South, overall.",
        },
        requirements: {
          ar: ["هوامش 37.14 و33.33 و36."],
          en: ["Margins 37.14, 33.33, 36."],
        },
        hint: {
          ar: "قارن كلًا بالحدين.",
          en: "Compare each with both bounds.",
        },
        solution: {
          language: "text",
          code: "North 37.14% -> Strong\nSouth 33.33% -> Watch\nOverall 36.00% -> Strong",
          explanation: {
            ar: "تصنيف SWITCH بحدود موثقة.",
            en: "SWITCH classification with documented bounds.",
          },
        },
      },
    ],
    takeawaysAr: [
      "RANKX يحتاج ALL فئة لترتيب حقيقي.",
      "Sara أول 160 وKeyboard أول 190.",
      "أعلى عميلين 250 بحصة 83.33% تركيز مخاطر.",
      "تعادل وفراغ قرارات موثقة لا افتراضات.",
      "فئات SWITCH بحدود عمل مؤرخة.",
    ],
    takeawaysEn: [
      "RANKX needs category ALL for true ranking.",
      "Sara first at 160; Keyboard first at 190.",
      "Top two customers 250 at 83.33% is concentration risk.",
      "Ties and blanks are documented decisions, not assumptions.",
      "SWITCH bands with dated business bounds.",
    ],
    glossary: [
      {
        term: "RANKX",
        definition: {
          ar: "ترتيب قيمة داخل جدول بتعبير.",
          en: "Ranking a value within a table by expression.",
        },
      },
      {
        term: "TOPN",
        definition: {
          ar: "جدول أعلى N صفوف بتعبير ترتيب.",
          en: "Table of top N rows by ordering expression.",
        },
      },
      {
        term: "SWITCH",
        definition: {
          ar: "شروط متعددة بقيم مقابلة.",
          en: "Multiple conditions with matching values.",
        },
      },
      {
        term: "Dense rank",
        definition: {
          ar: "ترتيب كثيف بلا قفز بعد تعادل.",
          en: "Dense ranking without skipping after ties.",
        },
      },
      {
        term: "Concentration",
        definition: {
          ar: "تركيز إيراد في قلة عملاء/منتجات.",
          en: "Revenue concentration in few customers/products.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: ranking\nCustomer Rank = RANKX(ALL(Customer), [Total Revenue]) -- Sara 1\nTop 2 Revenue = CALCULATE([Total Revenue], TOPN(2, ALL(Customer), [Total Revenue])) -- 250",
    quiz: [
      {
        questionAr: "كل العملاء رتبة 1 في مصفوفة. السبب؟",
        questionEn: "All customers rank 1 in matrix. Cause?",
        optionsAr: ["تعادل حقيقي", "ألوان", "ترخيص", "RANKX بلا ALL(Customer)"],
        optionsEn: [
          "True tie",
          "Colors",
          "Licensing",
          "RANKX without ALL(Customer)",
        ],
        answer: 3,
        explanationAr: "سياق كل عميل وحده يرتبه أولًا.",
        explanationEn: "Each customer's own context ranks them first.",
      },
      {
        questionAr: "إيراد أعلى عميلين وحصتهما؟",
        questionEn: "Top two customers' revenue and share?",
        optionsAr: ["250 و83.33%", "160 و53.33%", "300 و100%", "90 و30%"],
        optionsEn: [
          "250 and 83.33%",
          "160 and 53.33%",
          "300 and 100%",
          "90 and 30%",
        ],
        answer: 0,
        explanationAr: "Sara ‏160 + Omar ‏90 = 250 من 300.",
        explanationEn: "Sara 160 + Omar 90 = 250 of 300.",
      },
      {
        questionAr: "هامش South ‏33.33% بحدود Strong>=35 وWatch>=30؟",
        questionEn: "South margin 33.33% with Strong>=35, Watch>=30?",
        optionsAr: ["Strong", "Watch", "Weak", "فراغ"],
        optionsEn: ["Strong", "Watch", "Weak", "Blank"],
        answer: 1,
        explanationAr: "بين الحدين فئة Watch.",
        explanationEn: "Between bounds is Watch.",
      },
      {
        questionAr: "عرض أعلى 10 في رسم واحد فقط بلا حسابات لاحقة؟",
        questionEn: "Showing top 10 in one visual only, no later calculations?",
        optionsAr: [
          "مقياس RANKX معقد",
          "حذف بقية البيانات",
          "Top N visual filter",
          "Both direction",
        ],
        optionsEn: [
          "Complex RANKX measure",
          "Delete remaining data",
          "Top N visual filter",
          "Both direction",
        ],
        answer: 2,
        explanationAr: "فلتر رسم أبسط لعرض محلي.",
        explanationEn: "Visual filter is simplest for local display.",
      },
    ],
  },
  {
    slug: "dax-cumulative-moving-average-patterns",
    titleAr:
      "أنماط DAX: تراكمي ومتوسط متحرك وشبه إضافي (Cumulative, Moving Average, Semi-Additive)",
    titleEn: "DAX patterns: cumulative, moving average, and semi-additive",
    summaryAr:
      "مجموع تراكمي عبر الشهور، ومتوسط متحرك 3 شهور، ومقاييس شبه إضافية كرصيد مخزون لا تُجمع عبر الوقت، وWhat-if parameter بمدخل، بأرقام تراكمي 2025: يناير 160 وفبراير 230.",
    summaryEn:
      "Cumulative sum across months, 3-month moving average, semi-additive measures like inventory balance not summed over time, and a what-if parameter intro—with 2025 cumulative numbers: January 160, February 230.",
    duration: "85 دقيقة",
    source: "https://learn.microsoft.com/en-us/dax/datesinperiod-function-dax",
    objectivesAr: [
      "بناء مجموع تراكمي زمني صحيح بفلتر تاريخ.",
      "حساب متوسط متحرك نافذة شهور بوعي بحدود بداية.",
      "تمييز مقياس شبه إضافي لا يُجمع عبر الوقت.",
      "إنشاء What-if parameter لسيناريو سعر/خصم.",
      "توثيق نافذة وحدود كل نمط في اسم ووصف مقياس.",
    ],
    objectivesEn: [
      "Build a correct time cumulative with a date filter.",
      "Compute a moving-average month window aware of start edges.",
      "Recognize a semi-additive measure not summed over time.",
      "Create a what-if parameter for price/discount scenarios.",
      "Document window and limits of each pattern in measure name/description.",
    ],
    explanationAr: [
      "تراكمي (Running Total) يجمع حتى التاريخ الحالي في السياق: CALCULATE([Total Revenue], FILTER(ALL(DimDate), DimDate[Date] <= MAX(DimDate[Date]))) أو بدالة وقت مناسبة. شهور 2025: يناير تراكمي 160 وفبراير 230. تراكمي بلا إعادة بدء سنة يمتد عبر السنوات؛ حدد قصدك في الاسم.",
      "متوسط متحرك (Moving Average) ينعّم تقلبًا بنافذة: متوسط إيراد آخر 3 شهور حتى الشهر الحالي. بياناتنا شهرين فقط في 2025 فمتوسط فبراير المتحرك على شهرين متاحين (160+70)/2=115 إن قبلت نافذة جزئية، أو فراغ حتى تكتمل 3 شهور إن اشترطت اكتمالًا — قرار موثق.",
      "شبه إضافي (Semi-Additive): رصيد مخزون أو عدد موظفين يُجمع عبر منتجات/مناطق في لحظة، لكن لا يُجمع عبر أيام (رصيد الاثنين + الثلاثاء ليس رصيدًا). آخر قيمة زمنيًا (LASTNONBLANK) أو متوسط زمني بحسب السؤال. جمع أرصدة عبر وقت خطأ تقارير كلاسيكي.",
    ],
    explanationEn: [
      "A running total sums up to the current date in context: CALCULATE([Total Revenue], FILTER(ALL(DimDate), DimDate[Date] <= MAX(DimDate[Date]))) or a suitable time function. 2025 months: January cumulative 160, February 230. Cumulative without year restart extends across years; state intent in the name.",
      "A moving average smooths volatility with a window: average revenue of last 3 months through current month. Our data has only two 2025 months, so February moving average over two available months is (160+70)/2=115 if partial windows are accepted, or blank until 3 months complete if completeness is required—a documented decision.",
      "Semi-additive: inventory balance or headcount sums across products/regions at a moment, but not across days (Monday balance + Tuesday balance is not a balance). Last value over time (LASTNONBLANK) or time average depending on question. Summing balances over time is a classic reporting error.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تراكمي 2025",
          en: "Start here: easy example first—2025 cumulative",
        },
        paragraphs: {
          ar: [
            "مصفوفة شهور 2025 بإيراد وتراكمي: يناير إيراد 160 وتراكمي 160؛ فبراير إيراد 70 وتراكمي 230. الصيغة بفلتر ALL(DimDate) وتاريخ <= MAX سياق الشهر. تحقق أن تراكمي آخر شهر يساوي YTD ‏230؛ تطابق نمطين مستقلين فحص جودة.",
            "إن بدأ التراكمي من 2024 فهو تراكمي شامل لا سنوي؛ سمِّه Cumulative All-Time أو أعد بدءه بسنة بحسب السؤال.",
          ],
          en: [
            "2025 month matrix with revenue and cumulative: January revenue 160, cumulative 160; February revenue 70, cumulative 230. Formula filters ALL(DimDate) with date <= MAX of month context. Verify last month cumulative equals YTD 230; two independent patterns agreeing is a quality check.",
            "If cumulative starts from 2024 it is all-time, not yearly; name it Cumulative All-Time or restart by year per the question.",
          ],
        },
        code: {
          language: "dax",
          snippet:
            "Revenue Cumulative =\nCALCULATE (\n    [Total Revenue],\n    FILTER ( ALL ( DimDate ), DimDate[Date] <= MAX ( DimDate[Date] ) )\n)\n// Jan 2025: 160 | Feb 2025: 230 (equals YTD)",
          explanation: {
            ar: "تراكمي حتى آخر تاريخ في السياق.",
            en: "Cumulative through the last date in context.",
          },
          expectedOutput: "Jan 160, Feb 230",
        },
      },
      {
        title: {
          ar: "متوسط متحرك وحدود نافذة",
          en: "Moving average and window edges",
        },
        paragraphs: {
          ar: [
            "DATESINPERIOD(DimDate[Date], MAX(DimDate[Date]), -3, MONTH) نافذة آخر 3 شهور؛ اقسم إيرادها على عدد شهور فيها أو 3 ثابتة بحسب قرار اكتمال. تنعيم يخفي قفزات حقيقية أيضًا؛ اعرض الخام والمتحرك معًا في رسم خطي مزدوج.",
            "نافذة أطول تنعيم أكثر وتأخر إشارة أكثر؛ 3 شهور للتشغيل و12 للموسمية السنوية غالبًا، ووثّق الاختيار.",
          ],
          en: [
            "DATESINPERIOD(DimDate[Date], MAX(DimDate[Date]), -3, MONTH) is a last-3-months window; divide its revenue by months present or fixed 3 per completeness decision. Smoothing also hides real jumps; show raw and moving together in a dual line chart.",
            "Longer window means more smoothing and more signal lag; 3 months for operations and 12 for annual seasonality often, documented.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي نمط زمني؟",
            en: "Decision: which time pattern?",
          },
          headers: {
            ar: ["السؤال", "النمط", "تحذير"],
            en: ["Question", "Pattern", "Warning"],
          },
          rows: [
            {
              cellsAr: ["تقدم نحو هدف سنوي", "تراكمي/YTD", "بدء سنة واضح"],
              cellsEn: [
                "Progress to annual target",
                "Cumulative/YTD",
                "Clear year start",
              ],
            },
            {
              cellsAr: [
                "اتجاه منعم بلا ضجيج شهري",
                "متوسط متحرك",
                "يخفي قفزات ويتأخر",
              ],
              cellsEn: [
                "Smoothed trend without monthly noise",
                "Moving average",
                "Hides jumps, lags",
              ],
            },
            {
              cellsAr: [
                "رصيد مخزون نهاية فترة",
                "شبه إضافي آخر قيمة",
                "لا جمع عبر أيام",
              ],
              cellsEn: [
                "Period-end inventory balance",
                "Semi-additive last value",
                "Never sum across days",
              ],
            },
            {
              cellsAr: [
                "سيناريو خصم افتراضي",
                "What-if parameter",
                "افتراض لا واقع",
              ],
              cellsEn: [
                "Hypothetical discount scenario",
                "What-if parameter",
                "Assumption, not reality",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "What-if parameter بمدخل مسؤول",
          en: "What-if parameter, responsibly introduced",
        },
        paragraphs: {
          ar: [
            "Modeling ← New Parameter (What-if) ينشئ جدول قيم وسlicer: خصم 0% إلى 20%. مقياس سيناريو: [Total Revenue] * (1 - SELECTEDVALUE(Discount[Discount],0)) عند خصم 10% يعطي 270 من 300. سمِّ الرسوم «سيناريو افتراضي» بوضوح حتى لا يُقرأ توقعًا أو واقعًا.",
            "معامل بلا علاقة بالنموذج قصدًا؛ قيمته تقرأ بـSELECTEDVALUE. حدود وخطوة المعامل قرار سيناريو موثق.",
          ],
          en: [
            "Modeling → New Parameter (What-if) creates a values table and slicer: discount 0% to 20%. Scenario measure: [Total Revenue] * (1 - SELECTEDVALUE(Discount[Discount],0)) at 10% discount gives 270 from 300. Label visuals 'hypothetical scenario' clearly so it is not read as forecast or reality.",
            "A parameter is intentionally unrelated to the model; its value is read with SELECTEDVALUE. Parameter bounds and step are documented scenario decisions.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: لا تجمع رصيدًا عبر أيام",
            en: "Warning: never sum a balance across days",
          },
          body: {
            ar: "رصيد مخزون 100 الاثنين و100 الثلاثاء ليس 200؛ آخر قيمة أو متوسط زمني بحسب السؤال.",
            en: "Inventory 100 Monday and 100 Tuesday is not 200; last value or time average per the question.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تراكمي بلا تحديد بدء",
          en: "Mistake: cumulative with undefined start",
        },
        body: {
          ar: "شامل أم سنوي؟ الاسم والفلتر يحددان.",
          en: "All-time or yearly? Name and filter decide.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط متحرك نافذة جزئية بصمت",
          en: "Mistake: silent partial moving-average window",
        },
        body: {
          ar: "بداية سلسلة أقل شهورًا؛ وثّق قبولًا أو اشتراط اكتمال.",
          en: "Series start has fewer months; document acceptance or completeness requirement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جمع شبه إضافي عبر وقت",
          en: "Mistake: summing semi-additive over time",
        },
        body: {
          ar: "أرصدة تتضاعف وهميًا؛ آخر قيمة زمنيًا.",
          en: "Balances fictitiously multiply; last value over time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تراكمي ومتوسط شهرين",
          en: "Exercise: cumulative and two-month average",
        },
        prompt: {
          ar: "تراكمي فبراير 2025 ومتوسط متحرك شهرين متاحين عنده.",
          en: "February 2025 cumulative and moving average over two available months.",
        },
        requirements: {
          ar: ["160+70 ومتوسطهما."],
          en: ["160+70 and their average."],
        },
        hint: {
          ar: "230 و115.",
          en: "230 and 115.",
        },
        solution: {
          language: "text",
          code: "Cumulative Feb 2025 = 160 + 70 = 230\n2-month moving average = (160 + 70) / 2 = 115",
          explanation: {
            ar: "تراكمي يساوي YTD ومتوسط جزئي موثق.",
            en: "Cumulative equals YTD; partial average documented.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سيناريو خصم",
          en: "Exercise: discount scenario",
        },
        prompt: {
          ar: "خصم افتراضي 20% على إيراد 300 وربح تقريبي إن بقيت تكلفة 192؟ احسب إيراد سيناريو فقط واذكر افتراض تكلفة.",
          en: "Hypothetical 20% discount on revenue 300; compute scenario revenue only and state cost assumption.",
        },
        requirements: {
          ar: ["300×0.8."],
          en: ["300×0.8."],
        },
        hint: {
          ar: "240.",
          en: "240.",
        },
        solution: {
          language: "text",
          code: "Scenario revenue = 300 * (1 - 0.20) = 240\nCost assumption must be stated before any scenario profit",
          explanation: {
            ar: "سيناريو إيراد واضح الافتراض لا واقع.",
            en: "Scenario revenue with explicit assumption, not reality.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تراكمي فبراير 2025 ‏230 يساوي YTD فحصًا.",
      "متوسط متحرك ينعّم ويتأخر ويخفي قفزات.",
      "شبه إضافي لا يُجمع عبر وقت أبدًا.",
      "What-if سيناريو موسوم افتراضيًا بوضوح.",
      "نافذة وحدود كل نمط موثقة بالاسم والوصف.",
    ],
    takeawaysEn: [
      "Feb 2025 cumulative 230 equals YTD as a check.",
      "Moving average smooths, lags, and hides jumps.",
      "Semi-additive is never summed over time.",
      "What-if is a clearly labeled hypothetical scenario.",
      "Each pattern's window and limits documented in name/description.",
    ],
    glossary: [
      {
        term: "Running total",
        definition: {
          ar: "مجموع تراكمي حتى تاريخ سياق.",
          en: "Cumulative sum through context date.",
        },
      },
      {
        term: "Moving average",
        definition: {
          ar: "متوسط نافذة زمنية متحركة.",
          en: "Average over a moving time window.",
        },
      },
      {
        term: "Semi-additive",
        definition: {
          ar: "مقياس يجمع عبر أبعاد لا عبر وقت.",
          en: "Measure summing across dimensions, not time.",
        },
      },
      {
        term: "What-if parameter",
        definition: {
          ar: "معامل سيناريو افتراضي بـSlicer.",
          en: "Hypothetical scenario parameter with slicer.",
        },
      },
      {
        term: "DATESINPERIOD",
        definition: {
          ar: "نافذة تواريخ ببداية وعدد ووحدة.",
          en: "Date window by start, count, interval.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: patterns\nRevenue Cumulative = CALCULATE([Total Revenue],\n  FILTER(ALL(DimDate), DimDate[Date] <= MAX(DimDate[Date]))) -- Feb 2025: 230",
    quiz: [
      {
        questionAr: "تراكمي فبراير 2025 وعلاقته بـYTD؟",
        questionEn: "February 2025 cumulative and its relation to YTD?",
        optionsAr: [
          "230 ويساوي YTD",
          "70 ويساوي MTD",
          "300 ويساوي الكلي",
          "160",
        ],
        optionsEn: [
          "230 and equals YTD",
          "70 and equals MTD",
          "300 and equals total",
          "160",
        ],
        answer: 0,
        explanationAr: "160+70=230 تراكمي سنوي.",
        explanationEn: "160+70=230 yearly cumulative.",
      },
      {
        questionAr: "رصيد مخزون 100 يومين متتاليين، إجمالي الفترة؟",
        questionEn:
          "Inventory balance 100 on two consecutive days; period total?",
        optionsAr: ["200 جمعًا", "آخر قيمة 100 لا 200", "0", "10000 ضربًا"],
        optionsEn: [
          "200 summed",
          "Last value 100, not 200",
          "0",
          "10000 multiplied",
        ],
        answer: 1,
        explanationAr: "شبه إضافي لا يجمع عبر وقت.",
        explanationEn: "Semi-additive does not sum over time.",
      },
      {
        questionAr: "متوسط متحرك بداية سلسلة بشهرين من نافذة 3؟",
        questionEn: "Moving average at series start with 2 of 3 window months?",
        optionsAr: [
          "دائمًا صفر",
          "دائمًا 300",
          "قرار موثق: جزئي 115 أو فراغ حتى اكتمال",
          "بلا قرار",
        ],
        optionsEn: [
          "Always zero",
          "Always 300",
          "Documented decision: partial 115 or blank until complete",
          "No decision needed",
        ],
        answer: 2,
        explanationAr: "حدود نافذة قرار صريح.",
        explanationEn: "Window edges are an explicit decision.",
      },
      {
        questionAr: "خصم What-if ‏10% على 300 يعطي؟",
        questionEn: "What-if 10% discount on 300 gives?",
        optionsAr: [
          "300 واقع جديد",
          "330",
          "30 ربحًا مؤكدًا",
          "270 سيناريو افتراضي",
        ],
        optionsEn: [
          "300 new reality",
          "330",
          "30 certain profit",
          "270 hypothetical scenario",
        ],
        answer: 3,
        explanationAr: "300×0.9=270 افتراض موسوم.",
        explanationEn: "300×0.9=270, labeled assumption.",
      },
    ],
  },
  {
    slug: "choosing-visuals-chart-selection",
    titleAr: "اختيار التصورات (Choosing Visuals): الرسم المناسب لسؤال العمل",
    titleEn: "Choosing visuals: the right chart for the business question",
    summaryAr:
      "بطاقة وعمود وخط وشريط ومصفوفة ومبعثر وخريطة ودائري بحدودها، واختيار بالسؤال لا بالزخرفة، ورسوم مثالنا: منطقة 210/90 ومنتج 190/110 واتجاه شهري 160 ثم 70، وأخطاء محاور مضللة.",
    summaryEn:
      "Card, column, line, bar, matrix, scatter, map, and pie with their limits; choosing by question not decoration; our example visuals—region 210/90, product 190/110, monthly trend 160 then 70—and misleading-axis errors.",
    duration: "80 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/power-bi/visuals/power-bi-visualization-types-for-reports-and-q-and-a",
    objectivesAr: [
      "اختيار رسم بحسب سؤال: قيمة ومقارنة واتجاه وتوزيع وعلاقة.",
      "بناء أعمدة منطقة ومنتج وخط شهري بقيم حرفية.",
      "معرفة حدود الدائري والخريطة والمقياس (Gauge).",
      "ترتيب فئات وعناوين نتيجة وتسميات بيانات واضحة.",
      "كشف محور مضلل وبدء غير صفري وازدواج محور.",
    ],
    objectivesEn: [
      "Choose a visual by question: value, comparison, trend, distribution, relationship.",
      "Build region/product columns and monthly line with literal values.",
      "Know limits of pie, map, and gauge.",
      "Sort categories, result titles, and clear data labels.",
      "Spot misleading axes, non-zero starts, and dual axes.",
    ],
    explanationAr: [
      "السؤال يختار الرسم: قيمة واحدة مهمة ← بطاقة (Card) 300. مقارنة فئات ← أعمدة/أشرطة مرتبة (North ‏210 مقابل South ‏90). اتجاه زمني ← خط (يناير 160 إلى فبراير 70). جزء من كل بفئات قليلة ← شريط مكدس أو دائري بحذر. تفاصيل دقيقة ← مصفوفة/جدول. علاقة متغيرين ← مبعثر. جغرافيا ← خريطة إن كانت المساحة ذات معنى.",
      "دائري بفئات كثيرة وقيم متقاربة لا يُقرأ؛ أشرطة مرتبة تتفوق. خريطة ملونة بمساحات كبيرة تخدع إن لم تكن القيمة كثافة/معدلًا. Gauge يستهلك مساحة لرقم واحد غالبًا؛ بطاقة بهدف وفرق أوضح. رسم ثلاثي الأبعاد زخرفة تشوه المقارنة دائمًا تقريبًا.",
      "محور قيمة يبدأ من غير صفر في أعمدة يضخم فروقًا بصريًا؛ ابدأ صفرًا في أعمدة، وإن قطعته في خط لسبب وثّقه بصريًا. محوران بقيمتين مختلفتين يوحيان علاقة قابلة للتلاعب بالمقياس؛ فضّل رسمين أو تطبيعًا موثقًا.",
    ],
    explanationEn: [
      "The question chooses the chart: one important value → card (300). Category comparison → sorted columns/bars (North 210 vs South 90). Time trend → line (January 160 to February 70). Part-to-whole with few categories → stacked bar or cautious pie. Precise detail → matrix/table. Two-variable relationship → scatter. Geography → map if area is meaningful.",
      "Pie with many similar categories is unreadable; sorted bars win. Choropleth maps with large areas deceive unless the value is density/rate. A gauge wastes space for one number usually; a card with target and variance is clearer. 3D charts are decoration distorting comparison almost always.",
      "A value axis not starting at zero in columns exaggerates differences visually; start at zero in columns, and if you truncate a line for a reason, mark it visually. Dual axes with two measures imply a relationship manipulable by scale; prefer two charts or documented normalization.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ثلاثة أسئلة ثلاثة رسوم",
          en: "Start here: easy example first—three questions, three visuals",
        },
        paragraphs: {
          ar: [
            "(1) كم الإجمالي؟ بطاقة Total Revenue = 300. (2) أي منطقة أكبر؟ أعمدة مرتبة North ‏210 ثم South ‏90 بتسميات بيانات وعنوان نتيجة. (3) كيف الاتجاه الشهري 2025؟ خط يناير 160 إلى فبراير 70 مع تنبيه شهرين فقط لا موسمية. كل رسم يجيب سؤالًا واحدًا واضحًا.",
            "غيّر عنوان رسم المنطقة إلى «الشمال ضعف الجنوب تقريبًا: 210 مقابل 90»؛ عنوان نتيجة يختصر قراءة المدير.",
          ],
          en: [
            "(1) What is the total? Total Revenue card = 300. (2) Which region is bigger? Sorted columns North 210 then South 90 with data labels and result title. (3) How is 2025 monthly trend? Line January 160 to February 70 with a note: only two months, no seasonality. Each visual answers one clear question.",
            "Change the region chart title to 'North roughly double South: 210 vs 90'; a result title shortens a manager's reading.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Card: Total Revenue = 300\nColumns: North 210 | South 90 (sorted desc, data labels)\nLine 2025: Jan 160 -> Feb 70 (2 months only, no seasonality claim)",
          explanation: {
            ar: "ثلاثة رسوم لثلاثة أسئلة بقيم حرفية.",
            en: "Three visuals for three questions with literal values.",
          },
          expectedOutput: "300; 210/90; 160->70",
        },
      },
      {
        title: {
          ar: "مصفوفة ومبعثر وتوزيع بمدخل",
          en: "Matrix, scatter, and distribution intro",
        },
        paragraphs: {
          ar: [
            "مصفوفة عملاء×منتجات بإيراد وتظليل شرطي تري تفاصيل: Sara-Keyboard ‏140 أكبر خلية. مبعثر سعر مقابل كمية لكل طلب يكشف علاقة/شذوذًا بلا ادعاء سببية. مدرج تكراري لتوزيع قيم طلبات يحتاج بيانات أكثر من 6 صفوف؛ لا تستنتج توزيعًا من عينة تعليمية صغيرة.",
            "جدول تفاصيل للتدقيق بجانب رسم ملخص نمط مهني: رسم للقرار وجدول للتحقق، لا أحدهما وحده دائمًا.",
          ],
          en: [
            "A customers×products matrix with revenue and conditional formatting shows detail: Sara-Keyboard 140 is the largest cell. A scatter of price versus quantity per order reveals relationship/outliers without claiming causality. A histogram of order-value distribution needs more than 6 rows; do not infer distribution from a tiny teaching sample.",
            "A detail table for audit beside a summary chart is a professional pattern: chart for decision, table for verification, not always one alone.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي رسم لسؤالي؟",
            en: "Decision: which visual for my question?",
          },
          headers: {
            ar: ["السؤال", "الرسم", "تجنب"],
            en: ["Question", "Visual", "Avoid"],
          },
          rows: [
            {
              cellsAr: ["قيمة واحدة وهدفها", "Card + فرق هدف", "Gauge ضخم"],
              cellsEn: [
                "One value and its target",
                "Card + target variance",
                "Huge gauge",
              ],
            },
            {
              cellsAr: ["مقارنة فئات كثيرة", "أشرطة مرتبة", "دائري مزدحم"],
              cellsEn: [
                "Compare many categories",
                "Sorted bars",
                "Crowded pie",
              ],
            },
            {
              cellsAr: ["اتجاه زمني", "خط", "أعمدة شهور كثيرة بلا ترتيب"],
              cellsEn: ["Time trend", "Line", "Many unordered month columns"],
            },
            {
              cellsAr: [
                "جزء من كل فئتين",
                "شريط مكدس 100%",
                "دائري بزوايا متقاربة",
              ],
              cellsEn: [
                "Part-to-whole, two categories",
                "100% stacked bar",
                "Pie with similar angles",
              ],
            },
            {
              cellsAr: ["تفاصيل تدقيق دقيقة", "مصفوفة/جدول", "رسم بلا أرقام"],
              cellsEn: [
                "Precise audit detail",
                "Matrix/table",
                "Chart without numbers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "عناوين وترتيب وتسميات صادقة",
          en: "Honest titles, sorting, and labels",
        },
        paragraphs: {
          ar: [
            "عنوان يقول نتيجة ووحدة وفترة: «إيراد 2025 الشهري (يناير-فبراير)». ترتيب فئات بقيمة أو ترتيب عمل طبيعي (شهور زمنيًا) لا أبجديًا عشوائيًا. تسميات بيانات عند قلة نقاط، ومحور واضح عند كثرتها؛ لا تزدحم كل رقم على رسم مزدحم.",
            "ألوان فئات ثابتة عبر الصفحات: North لون واحد دائمًا حتى يتعلم القارئ. تغيير لون فئة بين صفحات خطأ اتساق يربك قرارًا.",
          ],
          en: [
            "Title states result, unit, and period: '2025 monthly revenue (Jan-Feb)'. Sort categories by value or natural business order (months chronologically), not random alphabetical. Data labels when points are few, clear axis when many; do not crowd every number on a busy chart.",
            "Category colors consistent across pages: North always one color so readers learn it. Changing a category's color between pages is a consistency error confusing decisions.",
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: أعمدة من غير صفر تضلل",
            en: "Warning: columns from non-zero mislead",
          },
          body: {
            ar: "عمود South يبدو نصف North بصريًا إن بدأ المحور 80 رغم 90 مقابل 210؛ ابدأ صفرًا في أعمدة.",
            en: "South bar looks half of North if axis starts at 80 despite 90 vs 210; start columns at zero.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دائري بفئات كثيرة متقاربة",
          en: "Mistake: pie with many similar categories",
        },
        body: {
          ar: "زوايا لا تُقارن؛ أشرطة مرتبة أوضح.",
          en: "Angles do not compare; sorted bars are clearer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: موسمية من شهرين",
          en: "Mistake: seasonality from two months",
        },
        body: {
          ar: "160 ثم 70 نقطتان لا نمط موسمي؛ صرّح بحد البيانات.",
          en: "160 then 70 is two points, not a seasonal pattern; state data limits.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور مزدوج يوحي سببية",
          en: "Mistake: dual axis implying causality",
        },
        body: {
          ar: "مقياس قابل للتلاعب؛ رسمان أو تطبيع موثق.",
          en: "Manipulable scale; two charts or documented normalization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختيار رسم لأسئلة",
          en: "Exercise: visual choice for questions",
        },
        prompt: {
          ar: "(أ) حصة منتجين من كل. (ب) إيراد 30 فرعًا مقارنة. (ج) ربح مقابل إيراد لكل عميل. اختر رسمًا لكل.",
          en: "(a) Two products' share of whole. (b) Comparing 30 branches' revenue. (c) Profit versus revenue per customer. Choose a visual each.",
        },
        requirements: {
          ar: ["علل بسؤال."],
          en: ["Justify by question."],
        },
        hint: {
          ar: "شريط مكدس، أشرطة مرتبة، مبعثر.",
          en: "Stacked bar, sorted bars, scatter.",
        },
        solution: {
          language: "text",
          code: "(a) 100% stacked bar (Keyboard 63.33%, Mouse 36.67%)\n(b) Sorted horizontal bars\n(c) Scatter, one point per customer",
          explanation: {
            ar: "سؤال يختار رسمًا لا زخرفة.",
            en: "Question chooses visual, not decoration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عنوان نتيجة",
          en: "Exercise: result title",
        },
        prompt: {
          ar: "اكتب عنوانًا صادقًا لرسم منتج 190 مقابل 110 وعنوانًا مضللًا وفسّر الفرق.",
          en: "Write an honest title for product chart 190 vs 110 and a misleading one; explain difference.",
        },
        requirements: {
          ar: ["رقم وفترة/نطاق."],
          en: ["Number and period/scope."],
        },
        hint: {
          ar: "Keyboard أعلى بنسبة 72.7% من Mouse.",
          en: "Keyboard 72.7% higher than Mouse.",
        },
        solution: {
          language: "text",
          code: "Honest: Keyboard leads Mouse 190 vs 110 (all periods in model)\nMisleading: Mouse collapsing! (no period, no values, emotional)",
          explanation: {
            ar: "عنوان نتيجة بأرقام ونطاق لا انفعال.",
            en: "Result title with numbers and scope, not emotion.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سؤال العمل يختار الرسم لا الزخرفة.",
      "بطاقة 300 وأعمدة 210/90 وخط 160←70 أمثلة قرار.",
      "دائري وخريطة وGauge بحدود صريحة.",
      "أعمدة من صفر وعناوين نتيجة مرتبة.",
      "شهرين لا يصنعان موسمية.",
    ],
    takeawaysEn: [
      "Business question chooses the visual, not decoration.",
      "Card 300, columns 210/90, line 160→70 are decision examples.",
      "Pie, map, and gauge have explicit limits.",
      "Columns from zero; sorted result titles.",
      "Two months do not make seasonality.",
    ],
    glossary: [
      {
        term: "Card visual",
        definition: {
          ar: "بطاقة قيمة واحدة كبيرة.",
          en: "Single big-value visual.",
        },
      },
      {
        term: "Matrix",
        definition: {
          ar: "مصفوفة صفوف وأعمدة بقيم وتظليل.",
          en: "Rows-by-columns values with formatting.",
        },
      },
      {
        term: "Scatter chart",
        definition: {
          ar: "مبعثر علاقة متغيرين بنقاط.",
          en: "Points showing two-variable relationship.",
        },
      },
      {
        term: "Data labels",
        definition: {
          ar: "تسميات قيم على نقاط رسم.",
          en: "Value labels on chart points.",
        },
      },
      {
        term: "Dual axis",
        definition: {
          ar: "محورا قيمة لرسم واحد بمقياسين.",
          en: "Two value axes for one chart, two scales.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Power BI demo: visual choice\n-- Card 300 | Region columns North 210 South 90 | Line Jan 160 Feb 70",
    quiz: [
      {
        questionAr: "مقارنة إيراد 30 فرعًا. الأنسب؟",
        questionEn: "Comparing 30 branches' revenue. Best?",
        optionsAr: [
          "دائري 30 شريحة",
          "أشرطة أفقية مرتبة",
          "Gauge واحد",
          "خريطة بلا جغرافيا",
        ],
        optionsEn: [
          "30-slice pie",
          "Sorted horizontal bars",
          "One gauge",
          "Map without geography",
        ],
        answer: 1,
        explanationAr: "أشرطة مرتبة تقارن فئات كثيرة بوضوح.",
        explanationEn: "Sorted bars compare many categories clearly.",
      },
      {
        questionAr: "خط يناير 160 وفبراير 70 يثبت موسمية؟",
        questionEn: "Line Jan 160 Feb 70 proves seasonality?",
        optionsAr: [
          "نعم قاطعًا",
          "نعم إن لونته",
          "لا؛ نقطتان فقط",
          "نعم بـGauge",
        ],
        optionsEn: [
          "Yes conclusively",
          "Yes if colored",
          "No; only two points",
          "Yes with gauge",
        ],
        answer: 2,
        explanationAr: "موسمية تحتاج دورات متكررة.",
        explanationEn: "Seasonality needs repeated cycles.",
      },
      {
        questionAr: "أعمدة محورها يبدأ 80 لقيم 210 و90. الحكم؟",
        questionEn: "Columns axis starting at 80 for 210 and 90. Verdict?",
        optionsAr: [
          "أدق دائمًا",
          "شرط ترخيص",
          "يغير القيم فعليًا",
          "مضلل بصريًا؛ ابدأ صفرًا",
        ],
        optionsEn: [
          "Always more precise",
          "Licensing requirement",
          "Actually changes values",
          "Visually misleading; start at zero",
        ],
        answer: 3,
        explanationAr: "طول عمود يجب أن يتناسب مع قيمة.",
        explanationEn: "Bar length must proportion to value.",
      },
      {
        questionAr: "حصة Keyboard من إجمالي منتجات؟",
        questionEn: "Keyboard share of product total?",
        optionsAr: ["63.33%", "36.67%", "190%", "50%"],
        optionsEn: ["63.33%", "36.67%", "190%", "50%"],
        answer: 0,
        explanationAr: "190÷300=63.33%.",
        explanationEn: "190/300=63.33%.",
      },
    ],
  },
];
