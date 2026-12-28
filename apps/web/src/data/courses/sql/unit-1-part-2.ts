import type { CourseLesson } from "@/data/course-types";

export const sqlUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "expressions-functions-case",
    titleAr:
      "التعابير (Expressions) والدوال (Functions) وCASE: حسابات ونصوص وتواريخ داخل الاستعلام",
    titleEn:
      "Expressions, functions, and CASE: calculations, text, and dates inside the query",
    summaryAr:
      "الاستعلام لا يعيد الأعمدة خامًا فقط: تعابير حسابية ودوال نصية وعددية وتاريخية وCASE شرطية تحوّل البيانات إلى إجابات عمل — سعر شامل الضريبة، حالة مخزون، شهر الطلب. نتقن الفرق بين القسمة الصحيحة والعشرية، ودوال SQLite وPostgreSQL، ومتى يُحسب في SQL ومتى في التطبيق.",
    summaryEn:
      "A query need not return raw columns: arithmetic expressions, text, numeric, and date functions, and conditional CASE turn data into business answers—tax-inclusive price, stock state, order month. We master integer versus decimal division, SQLite and PostgreSQL functions, and when to compute in SQL versus the application.",
    duration: "55 دقيقة",
    source: "https://www.sqlite.org/lang_expr.html",
    prerequisitesAr: [
      "الدروس السابقة: تصفية وفرز وNULL وCOALESCE.",
      "قاعدة المتجر بأسعارها ومخزونها وتواريخ طلباتها.",
    ],
    prerequisitesEn: [
      "Previous lessons: filtering, sorting, NULL, and COALESCE.",
      "The store database with its prices, stock, and order dates.",
    ],
    objectivesAr: [
      "بناء تعابير حسابية مع أولوية العمليات والقسمة الصحيحة.",
      "استخدام دوال نصية: UPPER وLENGTH وSUBSTR والدمج بـ||.",
      "استخراج أجزاء التاريخ بـstrftime في SQLite وما يقابلها في PostgreSQL.",
      "كتابة CASE متفرعة وCASE بسيطة لتصنيف الصفوف.",
      "قرار الحساب في SQL مقابل التطبيق بمعايير الأداء والفهرسة.",
    ],
    objectivesEn: [
      "Build arithmetic expressions with operator precedence and integer division.",
      "Use text functions: UPPER, LENGTH, SUBSTR, and || concatenation.",
      "Extract date parts with SQLite strftime and its PostgreSQL counterpart.",
      "Write searched and simple CASE to classify rows.",
      "Decide SQL versus application computation by performance and indexing.",
    ],
    explanationAr: [
      "التعبير (Expression) أي تركيب يعيد قيمة: price * 1.14 سعر بضريبة 14%، وquantity * unit_price قيمة بند. أولوية العمليات رياضية معتادة والأقواس تحسم. فخ القسمة: في SQLite ‏5/2 تساوي 2 لأن الطرفين صحيحان، و5.0/2 تساوي 2.5؛ في PostgreSQL القسمة الصحيحة تقتطع أيضًا. للمال تحديدًا تجنب REAL في الإنتاج واستخدم NUMERIC أو قروشًا صحيحة، لأن الفاصلة العائمة تقرّب بصمت — درس DDL يعمّق.",
      "الدوال النصية (String Functions): UPPER وLOWER للحالة، LENGTH للطول، SUBSTR لجزء، TRIM للمسافات، والدمج بعامل || في SQLite وPostgreSQL (وفي MySQL دالة CONCAT). دمج NULL يعيد NULL في أغلب المحركات، فغلّف بـCOALESCE عند احتمال المفقود. والدوال العددية (Numeric Functions): ROUND للتقريب، ABS للقيمة المطلقة، وCAST لتحويل النوع صراحة عند الحاجة.",
      "التواريخ في SQLite نصوص ISO ‏(YYYY-MM-DD) تُفرز وتُقارن نصيًا بسلامة، وstrftime('%Y-%m', ordered_at) تستخرج الشهر للتجميع الشهري. في PostgreSQL توجد أنواع DATE وTIMESTAMP حقيقية ودالة date_trunc('month', ...) وEXTRACT. القاعدة القابلة للنقل: خزّن ISO دائمًا، ولا تخزن التاريخ بصيغة عرض محلية مثل 03/04/2026 الملتبسة.",
      "CASE تعبير شرطي (Conditional Expression) داخل الاستعلام: CASE WHEN stock = 0 THEN 'out' WHEN stock < 10 THEN 'low' ELSE 'ok' END تصنّف كل صف. تُستخدم في SELECT للعرض، وفي ORDER BY لفرز مخصص، وداخل SUM للتجميع الشرطي الذي سنبني به تقارير محورية في الوحدة الثانية. احسب في SQL حين يقلل البيانات المنقولة أو يحتاجه الفرز والتصفية، واحسب في التطبيق حين يكون عرضًا بحتًا معقدًا؛ وتذكّر أن دالة على عمود في WHERE كـUPPER(email) قد تمنع الفهرس العادي.",
    ],
    explanationEn: [
      "An expression is any construct returning a value: price * 1.14 is price with 14% tax, quantity * unit_price a line value. Operator precedence is standard math and parentheses decide. Division trap: in SQLite 5/2 equals 2 because both sides are integers, while 5.0/2 equals 2.5; PostgreSQL integer division also truncates. For money specifically, avoid REAL in production and use NUMERIC or integer cents, because floating point rounds silently—the DDL lesson deepens this.",
      "Text functions: UPPER and LOWER for case, LENGTH, SUBSTR for a slice, TRIM for spaces, and concatenation with || in SQLite and PostgreSQL (CONCAT function in MySQL). Concatenating NULL yields NULL in most engines, so wrap with COALESCE when missing values are possible. Numeric functions: ROUND, ABS, and CAST for explicit type conversion when needed.",
      "Dates in SQLite are ISO text (YYYY-MM-DD) that sort and compare safely as text, and strftime('%Y-%m', ordered_at) extracts the month for monthly grouping. PostgreSQL has real DATE and TIMESTAMP types with date_trunc('month', ...) and EXTRACT. The portable rule: always store ISO, never a local display format like ambiguous 03/04/2026.",
      "CASE is a conditional expression inside the query: CASE WHEN stock = 0 THEN 'out' WHEN stock < 10 THEN 'low' ELSE 'ok' END classifies each row. It serves in SELECT for display, in ORDER BY for custom sorting, and inside SUM for conditional aggregation, which builds pivot reports in unit two. Compute in SQL when it reduces transferred data or sorting/filtering needs it; compute in the application for purely complex display; and remember a function on a column in WHERE like UPPER(email) can block a normal index.",
    ],
    sections: [
      {
        title: {
          ar: "سعر بالضريبة وحالة مخزون",
          en: "Tax-inclusive price and stock state",
        },
        paragraphs: {
          ar: [
            "تقرير منتجات واحد يجمع حسابًا وتصنيفًا: ROUND(price * 1.14, 2) سعرًا شاملًا، وCASE ثلاثية لحالة المخزون. النتيجة جاهزة للعرض دون أي معالجة في التطبيق.",
            "لاحظ ترتيب شروط CASE: النافد أولًا ثم القليل ثم السليم؛ أول شرط صحيح يفوز ويتوقف التقييم.",
          ],
          en: [
            "One product report combines calculation and classification: ROUND(price * 1.14, 2) for inclusive price and a three-way CASE for stock state. The result is display-ready with no application processing.",
            "Note CASE condition order: out first, then low, then ok; the first true condition wins and evaluation stops.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name,\n       ROUND(price * 1.14, 2) AS price_with_tax,\n       CASE WHEN stock = 0 THEN 'out'\n            WHEN stock < 10 THEN 'low'\n            ELSE 'ok' END AS stock_state\nFROM products ORDER BY id;",
          explanation: {
            ar: "حساب وتصنيف في استعلام واحد جاهز للعرض.",
            en: "Calculation and classification in one display-ready query.",
          },
          expectedOutput:
            "SQL in Practice|39.9|ok\nUSB-C Hub|47.88|out\nErgonomic Chair|226.86|low",
        },
        table: {
          title: { ar: "قرار: أين تحسب؟", en: "Decision: where to compute?" },
          headers: {
            ar: ["الحالة", "المكان", "لماذا"],
            en: ["Case", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تصفية أو فرز بالقيمة المحسوبة",
                "SQL",
                "المحرك يحتاجها قبل إرجاع الصفوف",
              ],
              cellsEn: [
                "Filtering or sorting by the computed value",
                "SQL",
                "The engine needs it before returning rows",
              ],
            },
            {
              cellsAr: [
                "تجميع ملايين الصفوف لرقم واحد",
                "SQL",
                "تنقل رقمًا لا ملايين الصفوف",
              ],
              cellsEn: [
                "Aggregating millions of rows to one number",
                "SQL",
                "Transfer one number, not millions of rows",
              ],
            },
            {
              cellsAr: [
                "تنسيق عرض معقد بلغة المستخدم",
                "التطبيق",
                "عرض بحت لا يحتاجه المحرك",
              ],
              cellsEn: [
                "Complex localized display formatting",
                "Application",
                "Pure display the engine does not need",
              ],
            },
            {
              cellsAr: [
                "قاعدة عمل تتغير أسبوعيًا",
                "التطبيق غالبًا",
                "نشر التطبيق أسرع من ترحيل قاعدة",
              ],
              cellsEn: [
                "Business rule changing weekly",
                "Usually application",
                "App deploys faster than DB migrations",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: المال وREAL لا يجتمعان في الإنتاج",
            en: "Warning: money and REAL do not mix in production",
          },
          body: {
            ar: "الفاصلة العائمة تقرّب 0.1 بصمت فتتراكم فروق القروش؛ استخدم NUMERIC أو قروشًا صحيحة.",
            en: "Floating point silently approximates 0.1 and cent differences accumulate; use NUMERIC or integer cents.",
          },
        },
      },
      {
        title: { ar: "نصوص وتواريخ عملية", en: "Practical text and dates" },
        paragraphs: {
          ar: [
            "دمج الاسم والمدينة ببطاقة واحدة، واستخراج شهر كل طلب تمهيدًا لتقرير شهري. COALESCE تحمي الدمج من مدينة مفقودة تنسف النص كله.",
            "في PostgreSQL يقابل strftime هنا date_trunc وEXTRACT، ويبقى منطق الاستعلام نفسه.",
          ],
          en: [
            "Concatenate name and city into one label, and extract each order's month ahead of a monthly report. COALESCE protects concatenation from a missing city nuking the whole text.",
            "In PostgreSQL, date_trunc and EXTRACT correspond to strftime here; the query logic stays the same.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name || ' (' || COALESCE(city, 'unknown') || ')' AS label\nFROM customers ORDER BY name;\nSELECT strftime('%Y-%m', ordered_at) AS month, COUNT(*) AS orders\nFROM orders GROUP BY month ORDER BY month;",
          explanation: {
            ar: "دمج نصي آمن واستخراج شهر للتجميع.",
            en: "Safe text concatenation and month extraction for grouping.",
          },
          expectedOutput: "2026-03|5\n2026-04|1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: خزّن التاريخ ISO دائمًا",
            en: "Tip: always store dates as ISO",
          },
          body: {
            ar: "YYYY-MM-DD تُفرز وتُقارن نصيًا بسلامة في كل محرك؛ صيغ العرض المحلية للواجهة فقط.",
            en: "YYYY-MM-DD sorts and compares safely as text in every engine; local display formats belong to the UI only.",
          },
        },
      },
      {
        title: {
          ar: "القسمة الصحيحة والتحويل الصريح",
          en: "Integer division and explicit casting",
        },
        paragraphs: {
          ar: [
            "نسبة مخزون مباع أو متوسط كمية قد يخرج صفرًا مفاجئًا إن قسمت صحيحًا على صحيح. اجعل طرفًا عشريًا: stock * 1.0 / 100 أو CAST(stock AS REAL).",
            "اختبر تعابيرك بقيم تعرف نتيجتها: 5/2 يجب أن تنتبه أنها 2 لا 2.5 في هذا السياق.",
          ],
          en: [
            "A sold-stock ratio or average quantity can surprise with zero if you divide integer by integer. Make one side decimal: stock * 1.0 / 100 or CAST(stock AS REAL).",
            "Test expressions with values whose result you know: notice 5/2 is 2, not 2.5, in this context.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT 5 / 2 AS int_div, 5.0 / 2 AS real_div,\n       CAST(5 AS REAL) / 2 AS cast_div;",
          explanation: {
            ar: "ثلاث طرق قسمة بنتيجتين مختلفتين يجب تمييزهما.",
            en: "Three divisions with two different results to distinguish.",
          },
          expectedOutput: "2|2.5|2.5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: دالة على عمود في WHERE والفهرس",
            en: "Note: functions on columns in WHERE and indexes",
          },
          body: {
            ar: "WHERE UPPER(email) = '...' قد يمنع الفهرس العادي؛ خزّن صورة موحدة أو أنشئ فهرس تعبير.",
            en: "WHERE UPPER(email) = '...' can block a normal index; store a normalized form or create an expression index.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قسمة صحيحة تتوقع كسرًا",
          en: "Mistake: integer division expecting a fraction",
        },
        body: {
          ar: "5/2 تساوي 2؛ اجعل طرفًا عشريًا أو حوّل بـCAST صراحة.",
          en: "5/2 equals 2; make one side decimal or CAST explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دمج نص مع NULL",
          en: "Mistake: concatenating text with NULL",
        },
        body: {
          ar: "النتيجة NULL كاملة؛ غلّف الأجزاء المفقودة المحتملة بـCOALESCE.",
          en: "The whole result becomes NULL; wrap possibly-missing parts in COALESCE.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تاريخ بصيغة عرض محلية",
          en: "Mistake: dates in local display format",
        },
        body: {
          ar: "03/04 ملتبسة ولا تُفرز؛ خزّن ISO واعرض محليًا في الواجهة.",
          en: "03/04 is ambiguous and unsortable; store ISO and display locally in the UI.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: بطاقة منتج", en: "Exercise: product label" },
        prompt: {
          ar: "اعرض لكل منتج بطاقة «الاسم — السعر» وسعرًا بعد خصم 10% مقربًا لمنزلتين، مرتبة بالاسم.",
          en: "For each product show a 'name — price' label and a 10%-discounted price rounded to two decimals, ordered by name.",
        },
        requirements: {
          ar: ["دمج بـ|| وROUND.", "اسم مستعار واضح لكل عمود محسوب."],
          en: [
            "Concatenation with || and ROUND.",
            "Clear alias for each computed column.",
          ],
        },
        hint: { ar: "ROUND(price * 0.9, 2).", en: "ROUND(price * 0.9, 2)." },
        solution: {
          language: "sql",
          code: "SELECT name || ' — ' || price AS label,\n       ROUND(price * 0.9, 2) AS discounted\nFROM products ORDER BY name;",
          explanation: {
            ar: "بطاقة عرض وسعر محسوب في استعلام واحد دون معالجة خارجية.",
            en: "Display label and computed price in one query with no external processing.",
          },
        },
      },
      {
        title: { ar: "تمرين: تصنيف أسعار", en: "Exercise: price bands" },
        prompt: {
          ar: "صنّف المنتجات بـCASE: أقل من 40 «اقتصادي»، حتى 100 «متوسط»، فوق ذلك «مميز»، واعرض الاسم والسعر والتصنيف مرتبة بالسعر.",
          en: "Classify products with CASE: under 40 'budget', up to 100 'mid', above 'premium'; show name, price, band ordered by price.",
        },
        requirements: {
          ar: ["شروط CASE مرتبة من الأصغر.", "ELSE للفئة الأخيرة."],
          en: [
            "CASE conditions ordered from smallest.",
            "ELSE for the final band.",
          ],
        },
        hint: {
          ar: "أول شرط صحيح يفوز، فلا حاجة لتكرار الحد الأدنى.",
          en: "First true condition wins, so no need to repeat lower bounds.",
        },
        solution: {
          language: "sql",
          code: "SELECT name, price,\n  CASE WHEN price < 40 THEN 'budget'\n       WHEN price <= 100 THEN 'mid'\n       ELSE 'premium' END AS band\nFROM products ORDER BY price;",
          explanation: {
            ar: "ثلاث فئات بلا تداخل لأن التقييم يتوقف عند أول شرط صحيح.",
            en: "Three non-overlapping bands because evaluation stops at the first true condition.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التعبير يحسب داخل الاستعلام: سعر بضريبة وقيمة بند.",
      "القسمة الصحيحة تقتطع؛ اجعل طرفًا عشريًا للكسور.",
      "الدمج بـ|| وNULL ينسفه بلا COALESCE.",
      "CASE تصنّف الصفوف وتخدم التجميع الشرطي لاحقًا.",
      "احسب في SQL للتصفية والتجميع وفي التطبيق للعرض البحت.",
    ],
    takeawaysEn: [
      "Expressions compute inside the query: taxed price, line value.",
      "Integer division truncates; make one side decimal for fractions.",
      "Concatenation uses || and NULL nukes it without COALESCE.",
      "CASE classifies rows and later powers conditional aggregation.",
      "Compute in SQL for filtering/aggregation, in the app for pure display.",
    ],
    glossary: [
      {
        term: "Expression",
        definition: {
          ar: "تركيب يعيد قيمة واحدة لكل صف.",
          en: "Construct returning one value per row.",
        },
      },
      {
        term: "CASE expression",
        definition: {
          ar: "تعبير شرطي متفرع داخل الاستعلام.",
          en: "Branching conditional expression in a query.",
        },
      },
      {
        term: "CAST",
        definition: {
          ar: "تحويل نوع صريح لقيمة.",
          en: "Explicit type conversion of a value.",
        },
      },
      {
        term: "Concatenation",
        definition: {
          ar: "دمج نصوص بعامل ||.",
          en: "Joining text with the || operator.",
        },
      },
      {
        term: "strftime",
        definition: {
          ar: "دالة SQLite لتنسيق واستخراج أجزاء التاريخ.",
          en: "SQLite function formatting and extracting date parts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: computed columns and CASE\nSELECT name,\n       ROUND(price * 1.14, 2) AS price_with_tax,\n       CASE WHEN stock = 0 THEN 'out of stock'\n            WHEN stock < 10 THEN 'low stock'\n            ELSE 'in stock' END AS stock_state\nFROM products\nORDER BY price DESC;",
    quiz: [
      {
        questionAr: "نتيجة SELECT 5 / 2 في SQLite وPostgreSQL؟",
        questionEn: "Result of SELECT 5 / 2 in SQLite and PostgreSQL?",
        optionsAr: ["2", "خطأ", "NULL", "2.5"],
        optionsEn: ["2", "Error", "NULL", "2.5"],
        answer: 0,
        explanationAr: "قسمة صحيح على صحيح تقتطع الكسر؛ 5.0/2 تعطي 2.5.",
        explanationEn: "Integer divided by integer truncates; 5.0/2 gives 2.5.",
      },
      {
        questionAr: "دمج 'Sara' || NULL يعيد؟",
        questionEn: "'Sara' || NULL returns?",
        optionsAr: ["''", "NULL", "خطأ نحوي", "'Sara'"],
        optionsEn: ["''", "NULL", "Syntax error", "'Sara'"],
        answer: 1,
        explanationAr: "أي عملية مع مجهول نتيجتها مجهولة؛ COALESCE تحمي الدمج.",
        explanationEn:
          "Any operation with unknown yields unknown; COALESCE protects concatenation.",
      },
      {
        questionAr:
          "CASE WHEN stock=0 THEN 'out' WHEN stock<10 THEN 'low' ELSE 'ok' END لمنتج مخزونه 0 يعيد؟",
        questionEn:
          "CASE WHEN stock=0 THEN 'out' WHEN stock<10 THEN 'low' ELSE 'ok' END for stock 0 returns?",
        optionsAr: ["'ok'", "NULL", "'out'", "'low'"],
        optionsEn: ["'ok'", "NULL", "'out'", "'low'"],
        answer: 2,
        explanationAr: "أول شرط صحيح يفوز رغم أن 0 أصغر من 10 أيضًا.",
        explanationEn:
          "The first true condition wins even though 0 is also under 10.",
      },
      {
        questionAr: "أفضل مكان لحساب إجمالي مبيعات من ملايين البنود؟",
        questionEn:
          "Best place to compute total sales from millions of line items?",
        optionsAr: [
          "جلب كل البنود وحسابها في التطبيق",
          "جدول بيانات يدوي",
          "لا يمكن حسابه",
          "SQL بدالة تجميع",
        ],
        optionsEn: [
          "Fetch all items and compute in the app",
          "A manual spreadsheet",
          "It cannot be computed",
          "SQL with an aggregate function",
        ],
        answer: 3,
        explanationAr:
          "التجميع عند البيانات ينقل رقمًا واحدًا بدل ملايين الصفوف.",
        explanationEn:
          "Aggregating at the data transfers one number instead of millions of rows.",
      },
    ],
  },
  {
    slug: "group-by-aggregates-having",
    titleAr:
      "التجميع (Aggregation) GROUP BY وHAVING: من صفوف كثيرة إلى إجابات ملخصة",
    titleEn:
      "Grouping with GROUP BY and HAVING: from many rows to summary answers",
    summaryAr:
      "دوال التجميع COUNT وSUM وAVG وMIN وMAX تلخص الصفوف، وGROUP BY تقسمها مجموعات قبل التلخيص، وHAVING تصفي المجموعات بعد التجميع بينما WHERE تصفي الصفوف قبله. هذا الدرس بوابة كل تقارير الأعمال: مبيعات شهرية، طلبات لكل عميل، متوسط سعر لكل فئة، مع فخاخ NULL والمتوسط المرجح.",
    summaryEn:
      "Aggregate functions COUNT, SUM, AVG, MIN, and MAX summarize rows, GROUP BY splits them into groups before summarizing, and HAVING filters groups after aggregation while WHERE filters rows before. This lesson gates all business reporting: monthly sales, orders per customer, average price per category—with NULL and weighted-average traps.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_aggfunc.html",
    prerequisitesAr: [
      "الدروس السابقة: تصفية وتعابير وCASE وعدّ بأنواعه.",
      "تعرف الفرق بين COUNT(*) وCOUNT(عمود).",
    ],
    prerequisitesEn: [
      "Previous lessons: filtering, expressions, CASE, and COUNT variants.",
      "You know the difference between COUNT(*) and COUNT(column).",
    ],
    objectivesAr: [
      "تلخيص جدول كامل بدوال التجميع الخمس.",
      "تجميع بمفتاح أو أكثر واختيار أعمدة مشروعة بعد التجميع.",
      "التمييز العملي بين WHERE قبل التجميع وHAVING بعده.",
      "حساب متوسط مرجح صحيح بدل متوسط المتوسطات.",
      "تجميع زمني بالشهر وبناء تقرير مبيعات.",
    ],
    objectivesEn: [
      "Summarize a whole table with the five aggregate functions.",
      "Group by one or more keys and select only legitimate columns.",
      "Distinguish WHERE before grouping from HAVING after, in practice.",
      "Compute a correct weighted average instead of averaging averages.",
      "Group by month and build a sales report.",
    ],
    explanationAr: [
      "بلا GROUP BY يعامل الاستعلام الجدول كله مجموعة واحدة: SELECT COUNT(*), AVG(price) FROM products يعيد صفًا واحدًا. دوال التجميع (Aggregate Functions) تتجاهل NULL عدا COUNT(*)، فـAVG(price) متوسط الأسعار المعروفة. وSUM على مجموعة فارغة تعيد NULL لا صفرًا، بينما COUNT تعيد صفرًا — فرق يفاجئ في التقارير ويعالج بـCOALESCE(SUM(...), 0).",
      "GROUP BY status تقسم الطلبات مجموعات حسب الحالة ثم تلخص كل مجموعة صفًا. القاعدة: كل عمود في SELECT خارج دالة تجميع يجب أن يكون في GROUP BY، وإلا فأي قيمة من المجموعة يعيد؟ SQLite متساهلة وتعيد قيمة عشوائية من الصفوف، وPostgreSQL صارمة ترفض — التزم الصارم دائمًا لأنه الصحيح منطقيًا وقابل للنقل.",
      "WHERE وHAVING مرحلتان: WHERE تصفي الصفوف قبل التجميع (طلبات مدفوعة فقط تدخل الحساب)، وHAVING تصفي المجموعات بعد حساب ملخصها (عملاء بطلبين فأكثر). كتابة شرط تجميعي في WHERE خطأ، وكتابة شرط صفّي في HAVING إهدار وربما خطأ. ترتيب التنفيذ المنطقي الكامل: FROM ثم WHERE ثم GROUP BY ثم HAVING ثم SELECT ثم ORDER BY ثم LIMIT.",
      "فخ المتوسط المرجح (Weighted Average): متوسط سعر المنتجات لا يساوي متوسط إيراد البند إن اختلفت الكميات؛ الصواب SUM(quantity*unit_price)/SUM(quantity). ومتوسط المتوسطات الشهرية لا يساوي المتوسط السنوي إن اختلفت أحجام الشهور. القاعدة: اجمع البسط والمقام منفصلين واقسم في النهاية. وتجميع الشهر بـstrftime('%Y-%m', ordered_at) يحوّل الطلبات إلى سلسلة مبيعات زمنية، أساس كل تقرير نمو.",
    ],
    explanationEn: [
      "Without GROUP BY the query treats the whole table as one group: SELECT COUNT(*), AVG(price) FROM products returns one row. Aggregates ignore NULL except COUNT(*), so AVG(price) averages known prices. SUM over an empty set returns NULL, not zero, while COUNT returns zero—a reporting surprise handled by COALESCE(SUM(...), 0).",
      "GROUP BY status splits orders into groups by status then summarizes each group into a row. The rule: every SELECT column outside an aggregate must appear in GROUP BY, otherwise which value from the group should return? SQLite is lenient and returns an arbitrary row's value; PostgreSQL is strict and rejects—always follow the strict rule because it is logically correct and portable.",
      "WHERE and HAVING are two stages: WHERE filters rows before grouping (only paid orders enter the calculation), HAVING filters groups after their summary (customers with two or more orders). An aggregate condition in WHERE is an error; a row condition in HAVING is wasteful and possibly wrong. Full logical order: FROM, WHERE, GROUP BY, HAVING, SELECT, ORDER BY, LIMIT.",
      "Weighted-average trap: average product price does not equal average line revenue when quantities differ; correct is SUM(quantity*unit_price)/SUM(quantity). Averaging monthly averages is not the yearly average when month sizes differ. Rule: sum numerator and denominator separately and divide at the end. Grouping by month with strftime('%Y-%m', ordered_at) turns orders into a sales time series, the basis of every growth report.",
    ],
    sections: [
      {
        title: {
          ar: "طلبات حسب الحالة وعملاء متكررون",
          en: "Orders by status and repeat customers",
        },
        paragraphs: {
          ar: [
            "عدّ الطلبات لكل حالة تقرير تشغيلي يومي، وHAVING تستخرج العملاء المتكررين بطلبين فأكثر — سؤال لا تستطيع WHERE الإجابة عنه لأن العدّ لا يوجد قبل التجميع.",
            "لاحظ أن ORDER BY تستطيع الفرز بالاسم المستعار n لأنها تنفذ بعد SELECT.",
          ],
          en: [
            "Counting orders per status is a daily operational report, and HAVING extracts repeat customers with two or more orders—a question WHERE cannot answer because the count does not exist before grouping.",
            "Note ORDER BY can sort by the alias n because it executes after SELECT.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT status, COUNT(*) AS n\nFROM orders GROUP BY status\nORDER BY n DESC, status;\nSELECT customer_id, COUNT(*) AS n\nFROM orders GROUP BY customer_id\nHAVING COUNT(*) >= 2;",
          explanation: {
            ar: "تجميع للحالة وتصفية مجموعات للعملاء المتكررين.",
            en: "Grouping by status and group-filtering repeat customers.",
          },
          expectedOutput: "paid|3\ncancelled|1\npending|1\nshipped|1",
        },
        table: {
          title: {
            ar: "قرار: WHERE أم HAVING؟",
            en: "Decision: WHERE or HAVING?",
          },
          headers: {
            ar: ["الشرط", "المكان", "مثال"],
            en: ["Condition", "Place", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "على صف خام قبل التجميع",
                "WHERE",
                "status IN ('paid','shipped')",
              ],
              cellsEn: [
                "On a raw row before grouping",
                "WHERE",
                "status IN ('paid','shipped')",
              ],
            },
            {
              cellsAr: ["على ملخص مجموعة", "HAVING", "COUNT(*) >= 2"],
              cellsEn: ["On a group summary", "HAVING", "COUNT(*) >= 2"],
            },
            {
              cellsAr: [
                "على مفتاح التجميع نفسه",
                "WHERE أرخص",
                "city = 'Cairo' قبل التجميع بالمدينة",
              ],
              cellsEn: [
                "On the grouping key itself",
                "WHERE is cheaper",
                "city = 'Cairo' before grouping by city",
              ],
            },
            {
              cellsAr: [
                "مزيج من الاثنين",
                "كل في مرحلته",
                "WHERE للحالة وHAVING للعدد",
              ],
              cellsEn: [
                "A mix of both",
                "Each in its stage",
                "WHERE for status, HAVING for count",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صفِّ مبكرًا بـWHERE ما أمكن",
            en: "Tip: filter early with WHERE when possible",
          },
          body: {
            ar: "تقليل الصفوف قبل التجميع أسرع؛ HAVING لما لا يوجد إلا بعد التجميع فقط.",
            en: "Reducing rows before grouping is faster; HAVING is only for what exists after grouping.",
          },
        },
      },
      {
        title: {
          ar: "مبيعات شهرية من بنود الطلب",
          en: "Monthly sales from order items",
        },
        paragraphs: {
          ar: [
            "الإيراد الحقيقي في order_items: كمية × سعر البند، للطلبات المدفوعة والمشحونة فقط، مجمعًا بالشهر. هذا يحتاج ربطًا بين orders وorder_items سنشرحه كاملًا في الدرس التالي، لكن لاحظ الآن بنية التجميع.",
            "مارس 304.5 وأبريل 205.5: رقمان يلخصان تسعة بنود وستة طلبات. هكذا تولد لوحات المتابعة.",
          ],
          en: [
            "Real revenue lives in order_items: quantity × line price, for paid and shipped orders only, grouped by month. This needs a join between orders and order_items explained fully next lesson; notice the grouping structure now.",
            "March 304.5 and April 205.5: two numbers summarizing nine items and six orders. This is how dashboards are born.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT substr(o.ordered_at, 1, 7) AS month,\n       SUM(oi.quantity * oi.unit_price) AS revenue\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nWHERE o.status IN ('paid', 'shipped')\nGROUP BY month ORDER BY month;",
          explanation: {
            ar: "إيراد شهري: تصفية صفوف ثم تجميع زمني.",
            en: "Monthly revenue: row filtering then time grouping.",
          },
          expectedOutput: "2026-03|304.5\n2026-04|205.5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: SUM الفارغة NULL لا صفر",
            en: "Note: empty SUM is NULL, not zero",
          },
          body: {
            ar: "شهر بلا مبيعات لن يظهر أصلًا، ومجموعة بلا قيم تعيد SUM فيها NULL؛ COALESCE للعرض صفرًا.",
            en: "A month with no sales will not appear at all, and SUM over no values returns NULL; COALESCE to display zero.",
          },
        },
      },
      {
        title: {
          ar: "متوسط مرجح لا متوسط متوسطات",
          en: "Weighted average, not average of averages",
        },
        paragraphs: {
          ar: [
            "متوسط سعر البيع الفعلي للوحدة يرجّح بالكمية: مجموع الإيراد على مجموع الوحدات. متوسط أسعار البنود البسيط يعامل بند وحدة واحدة كبند مئة وحدة.",
            "القاعدة العامة في كل التحليل: لا توسط متوسطات؛ اجمع البسط والمقام واقسم أخيرًا.",
          ],
          en: [
            "The true average selling price per unit weights by quantity: total revenue over total units. A plain average of line prices treats a one-unit line like a hundred-unit line.",
            "The general analytics rule: never average averages; sum numerator and denominator and divide last.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT SUM(quantity * unit_price) AS revenue,\n       SUM(quantity) AS units,\n       ROUND(SUM(quantity * unit_price) * 1.0\n             / SUM(quantity), 2) AS avg_unit_price\nFROM order_items;",
          explanation: {
            ar: "بسط ومقام منفصلان وقسمة أخيرة مرجحة بالكمية.",
            en: "Separate numerator and denominator with a final quantity-weighted division.",
          },
          expectedOutput: "revenue=744.0, units=12, avg_unit_price=62.0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: عمود خارج التجميع عشوائي في SQLite",
            en: "Warning: non-grouped columns are arbitrary in SQLite",
          },
          body: {
            ar: "SELECT name, COUNT(*) GROUP BY city يعيد اسمًا عشوائيًا من المجموعة في SQLite ويرفضه PostgreSQL؛ التزم القاعدة الصارمة.",
            en: "SELECT name, COUNT(*) GROUP BY city returns an arbitrary name in SQLite and PostgreSQL rejects it; follow the strict rule.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرط تجميعي في WHERE",
          en: "Mistake: aggregate condition in WHERE",
        },
        body: {
          ar: "WHERE COUNT(*) >= 2 خطأ لأن العدّ لا يوجد قبل التجميع؛ مكانه HAVING.",
          en: "WHERE COUNT(*) >= 2 errors because the count does not exist before grouping; it belongs in HAVING.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط المتوسطات",
          en: "Mistake: averaging averages",
        },
        body: {
          ar: "أحجام مجموعات مختلفة تجعل النتيجة منحازة؛ اجمع البسط والمقام واقسم أخيرًا.",
          en: "Different group sizes bias the result; sum numerator and denominator and divide last.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان استبعاد الملغي من الإيراد",
          en: "Mistake: forgetting to exclude cancelled from revenue",
        },
        body: {
          ar: "إيراد يشمل طلبات ملغاة رقم كاذب؛ صفِّ الحالة بـWHERE قبل التجميع دائمًا.",
          en: "Revenue including cancelled orders is a false number; always filter status in WHERE before grouping.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات لكل فئة",
          en: "Exercise: products per category",
        },
        prompt: {
          ar: "اعرض لكل category_id عدد المنتجات ومتوسط السعر وأرخص وأغلى سعر، مرتبة برقم الفئة.",
          en: "For each category_id show product count, average price, cheapest and priciest, ordered by category id.",
        },
        requirements: {
          ar: ["أربع دوال تجميع في استعلام واحد.", "تقريب المتوسط لمنزلتين."],
          en: [
            "Four aggregate functions in one query.",
            "Round the average to two decimals.",
          ],
        },
        hint: {
          ar: "GROUP BY category_id مع COUNT وAVG وMIN وMAX.",
          en: "GROUP BY category_id with COUNT, AVG, MIN, MAX.",
        },
        solution: {
          language: "sql",
          code: "SELECT category_id, COUNT(*) AS products,\n       ROUND(AVG(price), 2) AS avg_price,\n       MIN(price) AS cheapest, MAX(price) AS priciest\nFROM products GROUP BY category_id ORDER BY category_id;",
          explanation: {
            ar: "فئة الكتب منتجان بمتوسط 41.75، والإلكترونيات 65.5، والمنزل 113.25.",
            en: "Books: two products averaging 41.75; Electronics 65.5; Home 113.25.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فئات كبيرة فقط",
          en: "Exercise: large categories only",
        },
        prompt: {
          ar: "من التمرين السابق أبقِ الفئات التي متوسط سعرها فوق 50 فقط، مستخدمًا HAVING، واشرح لماذا لا تصلح WHERE.",
          en: "From the previous exercise keep only categories whose average price exceeds 50, using HAVING, and explain why WHERE cannot do it.",
        },
        requirements: {
          ar: ["شرط على AVG في HAVING.", "تعليق يشرح مرحلة التنفيذ."],
          en: [
            "Condition on AVG in HAVING.",
            "A comment explaining execution stage.",
          ],
        },
        hint: {
          ar: "المتوسط لا يوجد قبل التجميع.",
          en: "The average does not exist before grouping.",
        },
        solution: {
          language: "sql",
          code: "-- AVG exists only after grouping, so HAVING filters groups\nSELECT category_id, ROUND(AVG(price), 2) AS avg_price\nFROM products\nGROUP BY category_id\nHAVING AVG(price) > 50\nORDER BY category_id;",
          explanation: {
            ar: "تبقى الإلكترونيات والمنزل؛ WHERE تعمل على صفوف خام لا تعرف المتوسط بعد.",
            en: "Electronics and Home remain; WHERE works on raw rows that do not know the average yet.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التجميع يلخص مجموعات صفوفًا في صفوف ملخصة.",
      "WHERE قبل التجميع وHAVING بعده، ولكل شرط مرحلته.",
      "كل عمود مختار خارج التجميع يجب أن يكون مفتاح تجميع.",
      "لا توسط متوسطات؛ بسط ومقام ثم قسمة أخيرة.",
      "SUM الفارغة NULL وCOUNT الفارغة صفر.",
    ],
    takeawaysEn: [
      "Aggregation summarizes groups of rows into summary rows.",
      "WHERE is before grouping, HAVING after; each condition has its stage.",
      "Every selected non-aggregate column must be a grouping key.",
      "Never average averages; numerator, denominator, then divide.",
      "Empty SUM is NULL, empty COUNT is zero.",
    ],
    glossary: [
      {
        term: "Aggregate function",
        definition: {
          ar: "دالة تلخص مجموعة صفوف في قيمة.",
          en: "Function summarizing a set of rows into one value.",
        },
      },
      {
        term: "GROUP BY",
        definition: {
          ar: "تقسيم الصفوف مجموعات قبل التلخيص.",
          en: "Splitting rows into groups before summarizing.",
        },
      },
      {
        term: "HAVING",
        definition: {
          ar: "تصفية المجموعات بعد التجميع.",
          en: "Filtering groups after aggregation.",
        },
      },
      {
        term: "Weighted average",
        definition: {
          ar: "متوسط مرجح بأحجام المجموعات.",
          en: "Average weighted by group sizes.",
        },
      },
      {
        term: "Time series",
        definition: {
          ar: "سلسلة قيم مرتبة بالزمن كالمبيعات الشهرية.",
          en: "Values ordered by time, like monthly sales.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: monthly revenue report\nSELECT substr(o.ordered_at, 1, 7) AS month,\n       COUNT(DISTINCT o.id) AS orders,\n       SUM(oi.quantity * oi.unit_price) AS revenue\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nWHERE o.status IN ('paid', 'shipped')\nGROUP BY month\nORDER BY month;",
    quiz: [
      {
        questionAr: "عملاء بطلبين فأكثر: أين يوضع شرط العدد؟",
        questionEn:
          "Customers with two or more orders: where does the count condition go?",
        optionsAr: [
          "HAVING COUNT(*) >= 2",
          "ORDER BY",
          "LIMIT",
          "WHERE COUNT(*) >= 2",
        ],
        optionsEn: [
          "HAVING COUNT(*) >= 2",
          "ORDER BY",
          "LIMIT",
          "WHERE COUNT(*) >= 2",
        ],
        answer: 0,
        explanationAr: "العدّ يوجد بعد التجميع فقط، فتصفيته بـHAVING.",
        explanationEn:
          "The count exists only after grouping, so HAVING filters it.",
      },
      {
        questionAr:
          "SELECT name, COUNT(*) FROM customers GROUP BY city في PostgreSQL؟",
        questionEn:
          "SELECT name, COUNT(*) FROM customers GROUP BY city in PostgreSQL?",
        optionsAr: [
          "يعيد كل الأسماء",
          "خطأ: name ليست في GROUP BY ولا مجمعة",
          "يعيد NULL",
          "يعيد أول اسم",
        ],
        optionsEn: [
          "Returns all names",
          "Error: name is neither grouped nor aggregated",
          "Returns NULL",
          "Returns the first name",
        ],
        answer: 1,
        explanationAr:
          "القاعدة الصارمة: كل عمود مختار مفتاح تجميع أو داخل دالة تجميع.",
        explanationEn:
          "The strict rule: every selected column is a grouping key or inside an aggregate.",
      },
      {
        questionAr: "متوسط سعر وحدة مباعة ببنود كمياتها مختلفة يحسب بـ؟",
        questionEn:
          "Average sold unit price across lines with different quantities is computed by?",
        optionsAr: [
          "SUM(unit_price)/COUNT(*)",
          "MAX(unit_price)",
          "SUM(quantity*unit_price)/SUM(quantity)",
          "AVG(unit_price)",
        ],
        optionsEn: [
          "SUM(unit_price)/COUNT(*)",
          "MAX(unit_price)",
          "SUM(quantity*unit_price)/SUM(quantity)",
          "AVG(unit_price)",
        ],
        answer: 2,
        explanationAr: "الترجيح بالكمية: إيراد كلي على وحدات كلية.",
        explanationEn: "Weight by quantity: total revenue over total units.",
      },
      {
        questionAr: "SUM على مجموعة لا صفوف فيها تعيد؟",
        questionEn: "SUM over a set with no rows returns?",
        optionsAr: ["0", "خطأ", "صفًا فارغًا دائمًا", "NULL"],
        optionsEn: ["0", "Error", "Always an empty row", "NULL"],
        answer: 3,
        explanationAr: "لا قيم فلا مجموع معروف؛ COALESCE تحوله صفرًا للعرض.",
        explanationEn:
          "No values means no known sum; COALESCE turns it to zero for display.",
      },
    ],
  },
  {
    slug: "joins-inner-left",
    titleAr: "الربط (JOIN): دمج الجداول بمفاتيحها دون مضاعفة الصفوف",
    titleEn: "JOIN: combining tables by their keys without multiplying rows",
    summaryAr:
      "قوة النموذج العلائقي تظهر عند الربط: INNER JOIN يعيد المتطابق فقط، وLEFT JOIN يبقي كل صفوف اليسار مع NULL عند غياب المقابل. نربط الطلبات بالعملاء والبنود بالمنتجات، ونحسب إجمالي كل طلب، ونتعلم تشخيص مضاعفة الصفوف حين يغيب شرط الربط أو يتكرر المفتاح.",
    summaryEn:
      "The relational model's power shows in joins: INNER JOIN returns only matches, LEFT JOIN keeps every left row with NULL when no match exists. We join orders to customers and items to products, compute each order's total, and learn to diagnose row multiplication when the join condition is missing or keys repeat.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "الدروس السابقة: تجميع وتصفية ومفاتيح خارجية.",
      "تعرف أن order_items جدول ربط بين الطلبات والمنتجات.",
    ],
    prerequisitesEn: [
      "Previous lessons: aggregation, filtering, and foreign keys.",
      "You know order_items is the junction between orders and products.",
    ],
    objectivesAr: [
      "ربط جدولين بـINNER JOIN على مفتاح خارجي وأساسي.",
      "استخدام LEFT JOIN لإبقاء الصفوف بلا مقابل وعدّها صفرًا.",
      "ربط ثلاثة جداول وحساب إجمالي الطلب بالتجميع.",
      "تسمية الجداول بأسماء مستعارة قصيرة وتأهيل الأعمدة.",
      "تشخيص مضاعفة الصفوف وغياب شرط الربط.",
    ],
    objectivesEn: [
      "Join two tables with INNER JOIN on foreign and primary keys.",
      "Use LEFT JOIN to keep unmatched rows and count them as zero.",
      "Join three tables and compute order totals with aggregation.",
      "Alias tables briefly and qualify columns.",
      "Diagnose row multiplication and missing join conditions.",
    ],
    explanationAr: [
      "JOIN يدمج صفوف جدولين بشرط تطابق ON: ‏orders.customer_id = customers.id يعني ألصق بكل طلب صف عميله. الربط الداخلي (INNER JOIN، وهي JOIN وحدها) تبقي المتطابق فقط: طلب بلا عميل — مستحيل مع مفتاح خارجي مفروض — يختفي، وعميل بلا طلبات يختفي. أسماء مستعارة قصيرة o وc مع تأهيل الأعمدة o.id تمنع الالتباس حين يتشارك الجدولان اسم عمود كـid وname.",
      "الربط الأيسر (LEFT JOIN) يبقي كل صفوف الجدول الأيسر وتملأ أعمدة الأيمن بـNULL عند غياب المقابل: كل العملاء وعدد طلباتهم، بمن فيهم يوسف بلا طلبات فيظهر صفرًا. الحيلة في العدّ: COUNT(o.id) تعد غير المفقود فتعطي صفرًا، بينما COUNT(*) تعد الصف المملوء بـNULL فتعطي واحدًا كاذبًا. وشرط على الجدول الأيمن في WHERE قد يحوّل LEFT JOIN إلى INNER ضمنيًا إن استبعد NULL، فانتبه لموضع الشروط.",
      "ربط ثلاثة جداول سلسلة: orders إلى customers للاسم، وorders إلى order_items للبنود، ثم GROUP BY الطلب وSUM(quantity*unit_price) إجماليه. هذا استعلام فاتورة وتقرير معًا. ترتيب الربط لا يغير النتيجة منطقيًا؛ المحرك يعيد ترتيبه للأداء. وكل ربط إضافي يجب أن يبرره سؤال: ما المعلومة التي يجلبها هذا الجدول؟",
      "مضاعفة الصفوف (Row Multiplication) أخطر أخطاء الربط: نسيان ON يعطي جداءً ديكارتيًا (Cartesian Product) كل صف بكل صف، وربط على عمود غير فريد في الطرفين يضاعف المشروع أحيانًا لكنه يفسد SUM إن لم تنتبه — إجمالي طلب يتضخم لأن العميل له عناوين متعددة في جدول آخر ربطته عبثًا. عادة التشخيص: عدّ الصفوف قبل الربط وبعده، وتحقق من إجمالي معروف يدويًا قبل الوثوق بالتقرير.",
    ],
    explanationEn: [
      "JOIN merges rows of two tables by an ON match condition: orders.customer_id = customers.id means attach to each order its customer's row. INNER JOIN (plain JOIN) keeps only matches: an order without a customer—impossible with enforced foreign keys—vanishes, and a customer without orders vanishes. Short aliases o and c with qualified columns o.id prevent ambiguity when both tables share column names like id and name.",
      "LEFT JOIN keeps every left-table row and fills right columns with NULL when no match exists: all customers and their order counts, including Yusuf with no orders showing zero. The counting trick: COUNT(o.id) counts non-NULL giving zero, while COUNT(*) counts the NULL-filled row giving a false one. A condition on the right table in WHERE can implicitly turn LEFT JOIN into INNER if it excludes NULL, so mind condition placement.",
      "Joining three tables is a chain: orders to customers for the name, orders to order_items for lines, then GROUP BY order with SUM(quantity*unit_price) as its total. This is invoice and report in one. Join order does not change the logical result; the engine reorders for performance. Every extra join must be justified by a question: what information does this table bring?",
      "Row multiplication is the most dangerous join error: forgetting ON gives a Cartesian product of every row with every row, and joining on a non-unique column on both sides sometimes legitimately multiplies but corrupts SUM if unnoticed—an order total inflates because the customer has multiple addresses in another table you joined needlessly. Diagnostic habit: count rows before and after the join, and verify one hand-known total before trusting the report.",
    ],
    sections: [
      {
        title: {
          ar: "كل العملاء وعدد طلباتهم",
          en: "All customers and their order counts",
        },
        paragraphs: {
          ar: [
            "LEFT JOIN من customers إلى orders تبقي يوسف بلا طلبات، وCOUNT(o.id) تعطيه صفرًا صحيحًا. التجميع بمفتاح العميل واسمه معًا التزامًا بالقاعدة الصارمة.",
            "جرّب COUNT(*) بدلًا ولاحظ يوسف يصبح واحدًا: درس عملي في عدّ المفقود.",
          ],
          en: [
            "LEFT JOIN from customers to orders keeps Yusuf with no orders, and COUNT(o.id) gives him a correct zero. Grouping by customer key and name together follows the strict rule.",
            "Try COUNT(*) instead and watch Yusuf become one: a practical lesson in counting the missing.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT c.name, COUNT(o.id) AS orders_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name\nORDER BY orders_count DESC, c.name;",
          explanation: {
            ar: "LEFT JOIN مع عدّ غير المفقود يعطي صفرًا صادقًا.",
            en: "LEFT JOIN with non-NULL counting gives an honest zero.",
          },
          expectedOutput:
            "Omar Khaled|2\nSara Ahmed|2\nLina Haddad|1\nMona Ali|1\nYusuf Nasser|0",
        },
        table: {
          title: { ar: "قرار: INNER أم LEFT؟", en: "Decision: INNER or LEFT?" },
          headers: {
            ar: ["السؤال", "الربط", "مثال"],
            en: ["Question", "Join", "Example"],
          },
          rows: [
            {
              cellsAr: ["المتطابق فقط", "INNER", "طلبات مع أسماء عملائها"],
              cellsEn: [
                "Matches only",
                "INNER",
                "Orders with their customer names",
              ],
            },
            {
              cellsAr: [
                "الكل بمن لا مقابل له",
                "LEFT",
                "كل العملاء وعدد طلباتهم",
              ],
              cellsEn: [
                "Everyone including unmatched",
                "LEFT",
                "All customers and order counts",
              ],
            },
            {
              cellsAr: [
                "من لا مقابل له فقط",
                "LEFT + IS NULL",
                "عملاء بلا أي طلب",
              ],
              cellsEn: [
                "Only the unmatched",
                "LEFT + IS NULL",
                "Customers with no orders at all",
              ],
            },
            {
              cellsAr: [
                "كل تركيبة ممكنة",
                "CROSS بحذر",
                "مقاسات × ألوان لتوليد متغيرات",
              ],
              cellsEn: [
                "Every combination",
                "CROSS, carefully",
                "Sizes × colors generating variants",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: COUNT(*) بعد LEFT JOIN تكذب",
            en: "Warning: COUNT(*) after LEFT JOIN lies",
          },
          body: {
            ar: "الصف المملوء بـNULL يُعدّ واحدًا؛ استخدم COUNT(عمود_الأيمن) لصفر صادق.",
            en: "The NULL-filled row counts as one; use COUNT(right_column) for an honest zero.",
          },
        },
      },
      {
        title: {
          ar: "إجمالي كل طلب بثلاثة جداول",
          en: "Each order's total across three tables",
        },
        paragraphs: {
          ar: [
            "اسم العميل من customers وبنود الطلب من order_items وإجمالي محسوب بالتجميع: استعلام الفاتورة الأساسي في أي متجر. رتّب بالإجمالي تنازليًا لترى أكبر طلب أولًا.",
            "تحقق يدويًا: طلب 106 لوحتا مفاتيح ومصباح: 178 + 27.5 = 205.5 كما يعيد الاستعلام.",
          ],
          en: [
            "Customer name from customers, lines from order_items, and a computed total via aggregation: the basic invoice query in any store. Sort by total descending to see the largest order first.",
            "Verify by hand: order 106 is two keyboards and a lamp: 178 + 27.5 = 205.5, as the query returns.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT o.id, c.name,\n       SUM(oi.quantity * oi.unit_price) AS total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nJOIN order_items oi ON oi.order_id = o.id\nGROUP BY o.id, c.name\nORDER BY total DESC;",
          explanation: {
            ar: "سلسلة ربط ثلاثية مع تجميع إجمالي الطلب.",
            en: "Three-table join chain with order-total aggregation.",
          },
          expectedOutput:
            "106|Omar Khaled|205.5\n104|Lina Haddad|199.0\n101|Sara Ahmed|159.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تحقق من إجمالي معروف يدويًا",
            en: "Tip: verify one hand-known total",
          },
          body: {
            ar: "قبل الوثوق بأي تقرير ربط وتجميع، احسب صفًا واحدًا بيدك وقارنه؛ يكشف المضاعفة فورًا.",
            en: "Before trusting any join-and-aggregate report, hand-compute one row and compare; it exposes multiplication instantly.",
          },
        },
      },
      {
        title: {
          ar: "شرط WHERE قد يلغي LEFT JOIN",
          en: "A WHERE condition can cancel LEFT JOIN",
        },
        paragraphs: {
          ar: [
            "إن كتبت LEFT JOIN ثم WHERE o.status = 'paid' اختفى من بلا طلبات لأن NULL لا تساوي paid، فتحول الربط إلى INNER ضمنيًا. الحل: ضع شرط الأيمن داخل ON إن أردت إبقاء اليسار كله.",
            "القاعدة: شروط تصفية اليسار في WHERE، وشروط تقييد المقابل مع إبقاء اليسار في ON.",
          ],
          en: [
            "Write LEFT JOIN then WHERE o.status = 'paid' and customers without orders vanish because NULL does not equal paid, implicitly turning the join INNER. Fix: put the right-table condition inside ON to keep all of the left.",
            "Rule: left-filtering conditions in WHERE; match-restricting conditions that preserve the left in ON.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Paid orders per customer, keeping customers with none\nSELECT c.name, COUNT(o.id) AS paid_orders\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id AND o.status = 'paid'\nGROUP BY c.id, c.name ORDER BY c.name;",
          explanation: {
            ar: "شرط الحالة داخل ON يبقي كل العملاء في النتيجة.",
            en: "Status condition inside ON keeps every customer in the result.",
          },
          expectedOutput:
            "Lina Haddad|0\nMona Ali|0\nOmar Khaled|1\nSara Ahmed|2\nYusuf Nasser|0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: موضع الشرط يغير المعنى",
            en: "Note: condition placement changes meaning",
          },
          body: {
            ar: "الشرط نفسه في ON أو WHERE يعطي نتيجتين مختلفتين مع LEFT JOIN؛ اختر بوعي واختبر بصف بلا مقابل.",
            en: "The same condition in ON versus WHERE gives different results with LEFT JOIN; choose deliberately and test with an unmatched row.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان شرط ON",
          en: "Mistake: forgetting the ON condition",
        },
        body: {
          ar: "جداء ديكارتي يضاعف الصفوف انفجاريًا ويفسد كل مجموع؛ عدّ قبل الربط وبعده.",
          en: "A Cartesian product explodes rows and corrupts every sum; count before and after joining.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط جدول لا تحتاجه",
          en: "Mistake: joining a table you do not need",
        },
        body: {
          ar: "كل ربط زائد على عمود غير فريد قد يضاعف الصفوف ويضخم SUM بصمت.",
          en: "Every needless join on a non-unique column can multiply rows and silently inflate SUM.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعمدة غير مؤهلة ملتبسة",
          en: "Mistake: unqualified ambiguous columns",
        },
        body: {
          ar: "id وname في جداول عدة؛ أهّلها باسم مستعار دائمًا في الربط.",
          en: "id and name exist in several tables; always qualify with aliases in joins.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منتجات وفئاتها",
          en: "Exercise: products and their categories",
        },
        prompt: {
          ar: "اعرض اسم المنتج واسم فئته وسعره مرتبًا بالفئة ثم السعر تنازليًا.",
          en: "List product name, category name, and price ordered by category then price descending.",
        },
        requirements: {
          ar: ["INNER JOIN على category_id.", "أسماء مستعارة للجدولين."],
          en: ["INNER JOIN on category_id.", "Aliases for both tables."],
        },
        hint: {
          ar: "products p JOIN categories c ON c.id = p.category_id.",
          en: "products p JOIN categories c ON c.id = p.category_id.",
        },
        solution: {
          language: "sql",
          code: "SELECT p.name AS product, c.name AS category, p.price\nFROM products p\nJOIN categories c ON c.id = p.category_id\nORDER BY c.name, p.price DESC;",
          explanation: {
            ar: "ستة منتجات بأسماء فئاتها بدل أرقامها، جاهزة للعرض.",
            en: "Six products with category names instead of numbers, display-ready.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إيراد كل عميل",
          en: "Exercise: revenue per customer",
        },
        prompt: {
          ar: "اعرض كل عميل وإيراده من الطلبات المدفوعة والمشحونة فقط، بمن فيهم من إيراده صفر، مرتبًا بالإيراد تنازليًا.",
          en: "List every customer and their revenue from paid and shipped orders only, including zero-revenue customers, ordered by revenue descending.",
        },
        requirements: {
          ar: [
            "LEFT JOIN مزدوج وشرط حالة في ON.",
            "COALESCE لعرض صفر بدل NULL.",
          ],
          en: [
            "Double LEFT JOIN with status condition in ON.",
            "COALESCE to show zero instead of NULL.",
          ],
        },
        hint: {
          ar: "اربط customers بـorders بشرط الحالة ثم بـorder_items.",
          en: "Join customers to orders with the status condition, then to order_items.",
        },
        solution: {
          language: "sql",
          code: "SELECT c.name,\n       COALESCE(SUM(oi.quantity * oi.unit_price), 0) AS revenue\nFROM customers c\nLEFT JOIN orders o\n  ON o.customer_id = c.id AND o.status IN ('paid', 'shipped')\nLEFT JOIN order_items oi ON oi.order_id = o.id\nGROUP BY c.id, c.name\nORDER BY revenue DESC, c.name;",
          explanation: {
            ar: "عمر 302.5 وسارة 207.5 والباقون صفر لأن طلباتهم معلقة أو ملغاة أو معدومة.",
            en: "Omar 302.5, Sara 207.5, the rest zero because their orders are pending, cancelled, or none.",
          },
        },
      },
    ],
    takeawaysAr: [
      "INNER للمتطابق وLEFT لإبقاء كل اليسار.",
      "COUNT(عمود الأيمن) صفر صادق بعد LEFT JOIN.",
      "شرط الأيمن في ON يبقي اليسار، وفي WHERE قد يلغيه.",
      "سلسلة ربط وتجميع تحسب إجمالي الطلب وإيراد العميل.",
      "عدّ قبل الربط وبعده وتحقق يدويًا من إجمالي.",
    ],
    takeawaysEn: [
      "INNER for matches, LEFT to keep all of the left.",
      "COUNT(right column) is an honest zero after LEFT JOIN.",
      "Right-table conditions in ON preserve the left; in WHERE they may cancel it.",
      "Join chains plus aggregation compute order totals and customer revenue.",
      "Count before and after joining and hand-verify one total.",
    ],
    glossary: [
      {
        term: "INNER JOIN",
        definition: {
          ar: "ربط يبقي الصفوف المتطابقة فقط.",
          en: "Join keeping only matching rows.",
        },
      },
      {
        term: "LEFT JOIN",
        definition: {
          ar: "ربط يبقي كل اليسار ويملأ غياب المقابل بـNULL.",
          en: "Join keeping all left rows, NULL-filling no match.",
        },
      },
      {
        term: "Cartesian product",
        definition: {
          ar: "كل صف بكل صف عند غياب شرط الربط.",
          en: "Every row with every row when the condition is missing.",
        },
      },
      {
        term: "Table alias",
        definition: {
          ar: "اسم مستعار قصير لجدول في الاستعلام.",
          en: "Short temporary name for a table in a query.",
        },
      },
      {
        term: "Row multiplication",
        definition: {
          ar: "تضاعف الصفوف بسبب ربط على غير فريد.",
          en: "Rows multiplying due to joining on non-unique keys.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: order totals via joins\nSELECT o.id AS order_id, c.name AS customer,\n       o.status,\n       SUM(oi.quantity * oi.unit_price) AS total\nFROM orders o\nJOIN customers c ON c.id = o.customer_id\nJOIN order_items oi ON oi.order_id = o.id\nGROUP BY o.id, c.name, o.status\nORDER BY total DESC;",
    quiz: [
      {
        questionAr:
          "كل العملاء وعدد طلباتهم بمن لا طلبات لهم. الربط والعدّ الصحيحان؟",
        questionEn:
          "All customers with order counts including those with none. Correct join and count?",
        optionsAr: [
          "LEFT JOIN مع COUNT(o.id)",
          "LEFT JOIN مع COUNT(*)",
          "CROSS JOIN مع COUNT(o.id)",
          "INNER JOIN مع COUNT(*)",
        ],
        optionsEn: [
          "LEFT JOIN with COUNT(o.id)",
          "LEFT JOIN with COUNT(*)",
          "CROSS JOIN with COUNT(o.id)",
          "INNER JOIN with COUNT(*)",
        ],
        answer: 0,
        explanationAr:
          "LEFT تبقي الجميع وCOUNT(o.id) تعطي صفرًا لمن لا طلبات له.",
        explanationEn:
          "LEFT keeps everyone and COUNT(o.id) gives zero to those without orders.",
      },
      {
        questionAr:
          "LEFT JOIN ثم WHERE o.status='paid' ماذا يحدث لمن بلا طلبات؟",
        questionEn:
          "LEFT JOIN then WHERE o.status='paid': what happens to customers without orders?",
        optionsAr: [
          "يبقون بـNULL",
          "يختفون لأن NULL لا تساوي paid",
          "خطأ نحوي",
          "يبقون بصفر",
        ],
        optionsEn: [
          "They stay with NULL",
          "They vanish because NULL does not equal paid",
          "Syntax error",
          "They stay with zero",
        ],
        answer: 1,
        explanationAr:
          "الشرط في WHERE يحوّل الربط إلى INNER ضمنيًا؛ ضعه في ON لإبقائهم.",
        explanationEn:
          "The WHERE condition implicitly makes it INNER; put it in ON to keep them.",
      },
      {
        questionAr:
          "إجمالي طلب تضخم فجأة بعد إضافة ربط لجدول عناوين العميل. التشخيص؟",
        questionEn:
          "An order total suddenly inflated after joining the customer addresses table. Diagnosis?",
        optionsAr: [
          "السعر تغير",
          "NULL في العنوان",
          "مضاعفة صفوف: عناوين متعددة كررت البنود قبل SUM",
          "الفهرس تالف",
        ],
        optionsEn: [
          "Price changed",
          "NULL in address",
          "Row multiplication: multiple addresses repeated lines before SUM",
          "Corrupt index",
        ],
        answer: 2,
        explanationAr:
          "ربط على غير فريد يكرر الصفوف فيتضخم المجموع؛ عدّ قبل وبعد.",
        explanationEn:
          "Joining on non-unique keys repeats rows and inflates the sum; count before and after.",
      },
      {
        questionAr: "شرط ON o.customer_id = c.id يعني؟",
        questionEn: "The condition ON o.customer_id = c.id means?",
        optionsAr: [
          "احذف الطلبات بلا عميل من الجدول",
          "رتّب الطلبات بالعميل",
          "انسخ العميل داخل الطلب",
          "ألصق بكل طلب صف عميله صاحب المفتاح",
        ],
        optionsEn: [
          "Delete orders without customers from the table",
          "Sort orders by customer",
          "Copy the customer into the order",
          "Attach to each order its customer's row by key",
        ],
        answer: 3,
        explanationAr: "الربط مطابقة مفاتيح وقت الاستعلام لا نسخ بيانات.",
        explanationEn: "A join matches keys at query time, not data copying.",
      },
    ],
  },
];
