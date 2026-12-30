import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit1Part3Lessons: CourseLesson[] = [
  {
    slug: "conformed-dimensions-bus-matrix",
    titleAr:
      "الأبعاد المتوافقة ومصفوفة الحافلة (Conformed Dimensions & Bus Matrix)",
    titleEn: "Conformed Dimensions and the Bus Matrix",
    summaryAr:
      "كيف تتكامل أسواق فرعية متعددة في مستودع واحد مفهوم؟ بأبعاد متوافقة (Conformed Dimensions) مشتركة التعريف والمفاتيح، ومصفوفة حافلة (Bus Matrix) تخطط العمليات والأبعاد قبل البناء، وحفر عبر الأسواق (Drill-Across) يقارن المبيعات بالمرتجعات بثقة.",
    summaryEn:
      "How do multiple marts integrate into one coherent warehouse? Through conformed dimensions with shared definitions and keys, a bus matrix planning processes and dimensions before building, and drill-across comparing sales with returns confidently.",
    duration: "80 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/",
    prerequisitesAr: [
      "الدروس السابقة: النجمة والندفة والأسواق الفرعية.",
      "فكرة المفتاح المشترك بين جدولين.",
    ],
    prerequisitesEn: [
      "Previous lessons: star, snowflake, data marts.",
      "The idea of a shared key between two tables.",
    ],
    objectivesAr: [
      "تعريف البُعد المتوافق وشروط توافقه الثلاثة.",
      "قراءة مصفوفة حافلة وبناء واحدة لمتجر بثلاث عمليات.",
      "تنفيذ حفر عبر سوقين: مبيعات ومرتجعات بحسب منتج مشترك.",
      "كشف بُعدين بنفس الاسم ومعنيين مختلفين وإصلاح الحوكمة.",
    ],
    objectivesEn: [
      "Define a conformed dimension and its three conformance conditions.",
      "Read a bus matrix and build one for a store with three processes.",
      "Execute drill-across over two marts: sales and returns by shared product.",
      "Detect two same-named dimensions with different meanings and fix governance.",
    ],
    explanationAr: [
      "البُعد المتوافق (Conformed Dimension) بُعد واحد مشترك بين جداول حقائق متعددة بنفس المفاتيح ونفس الوصف ونفس المعنى: بُعد منتج واحد تستخدمه حقائق المبيعات والمرتجعات والمخزون، فحين تقارن مبيعات منتج بمرتجعاته أنت متأكد أن «المنتج نفسه» في الطرفين. شروط التوافق: مفاتيح بديلة واحدة، أعمدة وصفية واحدة المعنى، وقيم متسقة عبر الأسواق. بُعدان بنفس الاسم «عميل» أحدهما يشمل المحذوفين والآخر يستبعدهم ليسا متوافقين مهما تشابهت أعمدتهما.",
      "مصفوفة الحافلة (Bus Matrix) جدول تخطيط من منهج كيمبال: صفوفه عمليات العمل (مبيعات، مرتجعات، مخزون، شحن) وأعمدته الأبعاد (تاريخ، منتج، عميل، فرع)، وعلامة في الخلية تعني أن العملية تستخدم البُعد. اسمها من حافلة بيانات مشتركة تصل الأسواق. قيمتها أنها تكشف قبل البناء أي أبعاد يجب توفيقها أولًا لأنها مشتركة، وترتب أولويات البناء: عملية بسيطة بأبعاد كثيرة التوافق تفتح الطريق لغيرها.",
      "الحفر عبر الأسواق (Drill-Across) هو ثمرة التوافق: تجميع كل سوق على حدة بحسب البُعد المشترك ثم ربط النتيجتين المجمعتين، لا ربط الحقائق الخام ببعضها. مثال: مبيعات كل منتج من سوق المبيعات، ومرتجعات كل منتج من سوق المرتجعات، ثم نسبة المرتجع. بلا أبعاد متوافقة تصبح المقارنة تخمينًا بمطابقة أسماء، ومعها تصبح حسابًا موثوقًا. هذا هو الفرق بين أسواق منعزلة ومستودع مؤسسي ينمو سوقًا بعد سوق.",
    ],
    explanationEn: [
      "A conformed dimension is one dimension shared across multiple fact tables with the same keys, same description, and same meaning: one product dimension used by sales, returns, and inventory facts, so comparing a product's sales with its returns you are certain it is the same product on both sides. Conformance conditions: identical surrogate keys, identical column meanings, consistent values across marts. Two dimensions both named 'customer', one including deleted customers and one excluding them, are not conformed however similar their columns.",
      "The bus matrix is a Kimball planning table: rows are business processes (sales, returns, inventory, shipping), columns are dimensions (date, product, customer, branch), and a mark means the process uses that dimension. Its name comes from a shared data bus connecting marts. Its value: before building, it reveals which dimensions must be conformed first because they are shared, and orders build priorities — a simple process with many conformed dimensions paves the way for others.",
      "Drill-across is conformance's fruit: aggregate each mart separately by the shared dimension, then join the two aggregated results — never join raw facts to each other. Example: sales per product from the sales mart, returns per product from the returns mart, then return rate. Without conformed dimensions comparison is name-matching guesswork; with them it is trustworthy arithmetic. That is the difference between isolated marts and an enterprise warehouse growing mart by mart.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: حفر عبر المبيعات والمرتجعات",
          en: "Easy example: drill across sales and returns",
        },
        paragraphs: {
          ar: [
            "(1) بُعد منتج متوافق واحد. (2) حقائق مبيعات وحقائق مرتجعات تشير إليه بنفس المفاتيح. (3) نجمع كلًا على حدة بحسب المنتج ثم نربط المجمعين ونحسب نسبة المرتجع. لاحظ ترتيب العمليات: تجميع ثم ربط، لا ربط خام ثم تجميع، وإلا تضاعفت الصفوف.",
            "منتج بلا مرتجعات يجب أن يظهر بنسبة صفر لا أن يختفي؛ الربط الأيسر LEFT JOIN مع COALESCE يحقق ذلك.",
          ],
          en: [
            "(1) One conformed product dimension. (2) Sales facts and returns facts pointing to it with the same keys. (3) Aggregate each separately by product, join the aggregates, compute return rate. Note the operation order: aggregate then join, never join raw then aggregate, or rows multiply.",
            "A product with no returns must appear with zero rate, not vanish; LEFT JOIN with COALESCE achieves that.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بُعد منتج متوافق مشترك\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (product_key INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Keyboard'),(2,'Notebook');\nINSERT INTO fact_sales VALUES (1,800),(1,200),(2,500);\nINSERT INTO fact_returns VALUES (1,100);\n-- حفر عبر: تجميع كل سوق ثم ربط المجمعين\nWITH s AS (SELECT product_key, SUM(amount) AS sales FROM fact_sales GROUP BY product_key),\n     r AS (SELECT product_key, SUM(amount) AS returns FROM fact_returns GROUP BY product_key)\nSELECT p.product_name, s.sales, COALESCE(r.returns,0) AS returns,\n       ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM dim_product p JOIN s ON s.product_key=p.product_key\nLEFT JOIN r ON r.product_key=p.product_key ORDER BY p.product_name;",
          explanation: {
            ar: "لوحة المفاتيح مبيعاتها 1000 ومرتجعاتها 100 أي 10%، والدفتر 500 بلا مرتجعات فيظهر صفرًا لا يختفي.",
            en: "Keyboard sales 1000, returns 100, i.e. 10%; Notebook 500 with no returns appears as zero rather than vanishing.",
          },
          expectedOutput: "Keyboard | 1000 | 100 | 10\nNotebook | 500 | 0 | 0",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تربط الحقائق الخام ببعضها",
            en: "Warning: never join raw facts to each other",
          },
          body: {
            ar: "ربط مبيعات خام بمرتجعات خام يضاعف الصفوف بعدد الطرفين؛ اجمع كل سوق أولًا ثم اربط المجمعين.",
            en: "Joining raw sales to raw returns multiplies rows by both sides; aggregate each mart first, then join aggregates.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة الحافلة: خريطة قبل البناء",
          en: "The bus matrix: a map before building",
        },
        paragraphs: {
          ar: [
            "قبل كتابة أي جدول، ارسم المصفوفة: عمليات صفوفًا وأبعاد أعمدة. العمود الممتلئ بالعلامات بُعد يجب توفيقه مبكرًا لأنه يربط كل شيء، كالتاريخ والمنتج. والعملية ذات العلامات الكثيرة مرشحة لبناء لاحق بعد نضج أبعادها. المصفوفة وثيقة حوكمة وتخطيط في آن: تري الإدارة خطة النمو وتري المهندسين عقود التوافق.",
            "في المثال التالي نمثل المصفوفة جدولًا ونستعلم: أي بُعد يستخدم في أكثر العمليات؟ الجواب أولوية التوفيق.",
          ],
          en: [
            "Before writing any table, draw the matrix: processes as rows, dimensions as columns. A column full of marks is a dimension to conform early because it connects everything, like date and product. A process with many marks is a candidate for later building after its dimensions mature. The matrix is governance and planning in one: it shows management the growth plan and engineers the conformance contracts.",
            "In the next example we represent the matrix as a table and query: which dimension is used by most processes? The answer is the conformance priority.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مصفوفة الحافلة جدولًا: عملية × بُعد\nCREATE TABLE bus_matrix (process TEXT, dimension TEXT);\nINSERT INTO bus_matrix VALUES\n ('sales','date'),('sales','product'),('sales','customer'),('sales','branch'),\n ('returns','date'),('returns','product'),('returns','customer'),\n ('inventory','date'),('inventory','product'),('inventory','branch'),\n ('shipping','date'),('shipping','customer'),('shipping','branch');\nSELECT dimension, COUNT(*) AS processes FROM bus_matrix\nGROUP BY dimension ORDER BY processes DESC, dimension;",
          explanation: {
            ar: "التاريخ في العمليات الأربع كلها، فهو أول بُعد يوفق؛ والمنتج والعميل والفرع في ثلاث لكل. هكذا ترتب أولويات التوفيق بالبيانات لا بالانطباع.",
            en: "Date appears in all four processes, so it is conformed first; product, customer, branch in three each. Conformance priorities ordered by data, not impression.",
          },
          expectedOutput: "date | 4\nbranch | 3\ncustomer | 3\nproduct | 3",
        },
        table: {
          title: {
            ar: "قرار: هل البُعدان متوافقان فعلًا؟",
            en: "Decision: are the two dimensions truly conformed?",
          },
          headers: {
            ar: ["الفحص", "متوافق", "غير متوافق"],
            en: ["Check", "Conformed", "Not conformed"],
          },
          rows: [
            {
              cellsAr: [
                "المفاتيح البديلة",
                "نفس المفتاح لنفس المنتج في كل سوق",
                "كل سوق يرقم منتجاته وحده",
              ],
              cellsEn: [
                "Surrogate keys",
                "Same key for same product in every mart",
                "Each mart numbers products alone",
              ],
            },
            {
              cellsAr: [
                "معنى الأعمدة",
                "«مدينة» تعريف واحد موثق",
                "مدينة الشحن هنا ومدينة العميل هناك",
              ],
              cellsEn: [
                "Column meaning",
                "'City' has one documented definition",
                "Shipping city here, customer city there",
              ],
            },
            {
              cellsAr: [
                "شمول الصفوف",
                "المحذوفون مشمولون باتفاق واحد",
                "سوق يشمل المحذوفين وآخر يستبعدهم",
              ],
              cellsEn: [
                "Row inclusion",
                "Deleted included by one agreement",
                "One mart includes deleted, another excludes",
              ],
            },
            {
              cellsAr: [
                "القيم الوصفية",
                "فئات موحدة الأسماء",
                "Electronics هنا وELEC هناك",
              ],
              cellsEn: [
                "Descriptive values",
                "Unified category names",
                "Electronics here, ELEC there",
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
          ar: "خطأ: نفس الاسم ومعنيان مختلفان",
          en: "Mistake: same name, two different meanings",
        },
        body: {
          ar: "بُعدا عميل بتعريفين ينتجان مقارنات كاذبة واثقة؛ التوافق معنى ومفاتيح وقيم لا اسم فقط.",
          en: "Two customer dimensions with two definitions produce confidently false comparisons; conformance is meaning, keys, and values, not just name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط حقائق خام بحقائق خام",
          en: "Mistake: joining raw facts to raw facts",
        },
        body: {
          ar: "الصفوف تتضاعف والأرقام تنتفخ؛ الحفر عبر يجمع أولًا ثم يربط المجمعين.",
          en: "Rows multiply and numbers inflate; drill-across aggregates first, then joins aggregates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء أسواق قبل مصفوفة الحافلة",
          en: "Mistake: building marts before the bus matrix",
        },
        body: {
          ar: "تكتشف تعارض الأبعاد بعد بناء ثلاثة أسواق؛ المصفوفة ساعة تخطيط توفر شهور إعادة عمل.",
          en: "You discover dimension conflicts after building three marts; one planning hour saves months of rework.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مصفوفة متجرك",
          en: "Exercise: your store's matrix",
        },
        prompt: {
          ar: "ارسم مصفوفة حافلة لعمليات: مبيعات، مرتجعات، مخزون، حملات تسويقية، بأبعاد: تاريخ، منتج، عميل، فرع، حملة. حدد أول بُعدين للتوفيق وبرر.",
          en: "Draw a bus matrix for processes sales, returns, inventory, marketing campaigns, with dimensions date, product, customer, branch, campaign. Pick the first two dimensions to conform and justify.",
        },
        requirements: {
          ar: [
            "مصفوفة كاملة بعلامات واضحة.",
            "تبرير أولوية بُعدين بعدد العمليات.",
          ],
          en: [
            "A complete matrix with clear marks.",
            "Priority justification for two dimensions by process count.",
          ],
        },
        hint: {
          ar: "العمود الأكثر علامات يربط أكثر العمليات.",
          en: "The column with most marks connects most processes.",
        },
        solution: {
          language: "sql",
          code: "-- العملية      تاريخ منتج عميل فرع حملة\n-- مبيعات        x     x    x    x\n-- مرتجعات       x     x    x    x\n-- مخزون         x     x         x\n-- حملات         x          x         x\n-- التوفيق أولًا: التاريخ ثم العميل والمنتج\nSELECT 'matrix drawn' AS done;",
          explanation: {
            ar: "المصفوفة تحول نمو المستودع من ارتجال إلى خطة عقود واضحة.",
            en: "The matrix turns warehouse growth from improvisation into a clear contract plan.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حفر عبر بفرع مشترك",
          en: "Exercise: drill across by shared branch",
        },
        prompt: {
          ar: "ببُعد فرع متوافق، احسب مبيعات كل فرع ومرتجعاته ونسبتها، مع إظهار فرع بلا مرتجعات.",
          en: "With a conformed branch dimension, compute each branch's sales, returns, and rate, showing a branch with no returns.",
        },
        requirements: {
          ar: ["تجميع منفصل ثم ربط مجمعين.", "فرع بلا مرتجعات يظهر صفرًا."],
          en: [
            "Separate aggregation then joining aggregates.",
            "A branch with no returns shows zero.",
          ],
        },
        hint: {
          ar: "انسخ نمط المثال وبدل المنتج بالفرع.",
          en: "Copy the example pattern, swapping product for branch.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_branch (branch_key INTEGER PRIMARY KEY, branch_name TEXT);\nCREATE TABLE fact_sales (branch_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (branch_key INTEGER, amount REAL);\nINSERT INTO dim_branch VALUES (1,'Cairo'),(2,'Giza');\nINSERT INTO fact_sales VALUES (1,2000),(2,1000);\nINSERT INTO fact_returns VALUES (1,200);\nWITH s AS (SELECT branch_key, SUM(amount) AS sales FROM fact_sales GROUP BY branch_key),\n     r AS (SELECT branch_key, SUM(amount) AS returns FROM fact_returns GROUP BY branch_key)\nSELECT b.branch_name, s.sales, COALESCE(r.returns,0) AS returns,\n       ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM dim_branch b JOIN s ON s.branch_key=b.branch_key\nLEFT JOIN r ON r.branch_key=b.branch_key ORDER BY b.branch_name;",
          explanation: {
            ar: "القاهرة 10% مرتجعات والجيزة صفر؛ مقارنة موثوقة لأن الفرع متوافق التعريف.",
            en: "Cairo 10% returns, Giza zero; a trustworthy comparison because branch is conformed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البُعد المتوافق مفاتيح ومعنى وقيم واحدة عبر الأسواق.",
      "مصفوفة الحافلة تخطط العمليات والأبعاد قبل البناء.",
      "الحفر عبر: اجمع كل سوق ثم اربط المجمعين.",
      "العمود الأكثر علامات أولوية توفيق مبكرة.",
      "نفس الاسم لا يعني نفس المعنى؛ وثّق التعريف.",
    ],
    takeawaysEn: [
      "A conformed dimension has one keys, meaning, and values across marts.",
      "The bus matrix plans processes and dimensions before building.",
      "Drill-across: aggregate each mart, then join aggregates.",
      "The most-marked column is an early conformance priority.",
      "Same name does not mean same meaning; document definitions.",
    ],
    glossary: [
      {
        term: "البُعد المتوافق (Conformed Dimension)",
        definition: {
          ar: "بُعد مشترك بنفس المفاتيح والمعنى والقيم عبر الأسواق.",
          en: "A dimension shared with identical keys, meaning, and values across marts.",
        },
      },
      {
        term: "مصفوفة الحافلة (Bus Matrix)",
        definition: {
          ar: "جدول عمليات × أبعاد يخطط التوافق وأولويات البناء.",
          en: "A processes-by-dimensions table planning conformance and build order.",
        },
      },
      {
        term: "الحفر عبر الأسواق (Drill-Across)",
        definition: {
          ar: "تجميع كل سوق على حدة ثم ربط المجمعين ببُعد مشترك.",
          en: "Aggregating each mart separately, then joining aggregates on a shared dimension.",
        },
      },
      {
        term: "عملية العمل (Business Process)",
        definition: {
          ar: "نشاط قابل للقياس كالمبيعات والمرتجعات له جدول حقائق.",
          en: "A measurable activity like sales or returns with its own fact table.",
        },
      },
      {
        term: "المفتاح البديل (Surrogate Key)",
        definition: {
          ar: "مفتاح رقمي يولده المستودع بديلًا عن مفتاح المصدر.",
          en: "A numeric key generated by the warehouse replacing the source key.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- بُعد منتج متوافق مشترك\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (product_key INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Keyboard'),(2,'Notebook');\nINSERT INTO fact_sales VALUES (1,800),(1,200),(2,500);\nINSERT INTO fact_returns VALUES (1,100);\n-- حفر عبر: تجميع كل سوق ثم ربط المجمعين\nWITH s AS (SELECT product_key, SUM(amount) AS sales FROM fact_sales GROUP BY product_key),\n     r AS (SELECT product_key, SUM(amount) AS returns FROM fact_returns GROUP BY product_key)\nSELECT p.product_name, s.sales, COALESCE(r.returns,0) AS returns,\n       ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM dim_product p JOIN s ON s.product_key=p.product_key\nLEFT JOIN r ON r.product_key=p.product_key ORDER BY p.product_name;",
    quiz: [
      {
        questionAr:
          "سوقا مبيعات ومرتجعات ببُعد منتج مختلف الترقيم. المقارنة بينهما؟",
        questionEn:
          "Sales and returns marts with differently numbered product dimensions. Comparing them?",
        optionsAr: [
          "موثوقة لأن الاسم واحد",
          "غير موثوقة حتى يتوافق البُعد مفاتيح ومعنى",
          "موثوقة إن تشابهت أسماء المنتجات، وهو ما يختصر خطوات كثيرة الآن",
          "مستحيلة في SQL أصلًا",
        ],
        optionsEn: [
          "Reliable because the name is one",
          "Unreliable until the dimension conforms in keys and meaning",
          "Reliable if product names look similar, which skips many steps for now",
          "Impossible in SQL entirely",
        ],
        answer: 1,
        explanationAr: "التوافق مفاتيح ومعنى وقيم، لا اسم متشابه.",
        explanationEn:
          "Conformance is keys, meaning, and values, not a similar name.",
      },
      {
        questionAr: "في مصفوفة الحافلة، عمود التاريخ ممتلئ العلامات. القرار؟",
        questionEn:
          "In the bus matrix, the date column is full of marks. Decision?",
        optionsAr: [
          "حذف بُعد التاريخ",
          "بناء كل عملية بتاريخها الخاص، ما دامت الأسئلة محدودة اليوم",
          "تجاهل المصفوفة",
          "توفيق بُعد التاريخ مبكرًا لأنه يربط كل العمليات",
        ],
        optionsEn: [
          "Delete the date dimension",
          "Build each process with its own date, while questions stay limited today",
          "Ignore the matrix",
          "Conform the date dimension early; it connects all processes",
        ],
        answer: 3,
        explanationAr: "الأكثر اشتراكًا يوفق أولًا.",
        explanationEn: "The most shared is conformed first.",
      },
      {
        questionAr: "الحفر عبر الصحيح ترتيبه؟",
        questionEn: "Correct drill-across order?",
        optionsAr: [
          "تجميع كل سوق ثم ربط المجمعين",
          "ربط الحقائق الخام ثم التجميع، لأن الفريق اعتاد هذا الأسلوب",
          "حذف سوق المرتجعات",
          "مطابقة أسماء نصية فقط",
        ],
        optionsEn: [
          "Aggregate each mart, then join aggregates",
          "Join raw facts, then aggregate, because the team is used to this style",
          "Delete the returns mart",
          "Text name matching only",
        ],
        answer: 0,
        explanationAr: "الربط الخام يضاعف الصفوف وينفخ الأرقام.",
        explanationEn: "Raw joining multiplies rows and inflates numbers.",
      },
      {
        questionAr: "بُعدا عميل: أحدهما يشمل المحذوفين والآخر لا. الحكم؟",
        questionEn:
          "Two customer dimensions: one includes deleted, one does not. Verdict?",
        optionsAr: [
          "متوافقان لأن الاسم واحد",
          "متوافقان إن تساوى عدد الصفوف صدفة",
          "غير متوافقين رغم تشابه الأعمدة",
          "لا يهم ما دام SQL يعمل",
        ],
        optionsEn: [
          "Conformed because the name is one, without thinking about reruns",
          "Conformed if row counts coincide",
          "Not conformed despite similar columns",
          "Irrelevant as long as SQL runs",
        ],
        answer: 2,
        explanationAr: "اختلاف الشمول اختلاف معنى يكسر المقارنة.",
        explanationEn:
          "Different inclusion is different meaning, breaking comparison.",
      },
    ],
  },
  {
    slug: "unit1-project-retail-star-schema",
    titleAr: "مشروع الوحدة الأولى: نجمة مبيعات متجر النور من الصفر",
    titleEn: "Unit 1 Project: Noor Store Sales Star from Zero",
    summaryAr:
      "مشروع تطبيقي يجمع الوحدة: تصمم وتبني مخططًا نجميًا كاملًا لمتجر وهمي: إعلان حبيبية، أبعاد منتج وعميل وفرع، حقائق مبيعات بقياسات مصنفة الجمع، واستعلامات تقطيع وحفر عبر، مع قائمة تحقق تصميم تراجع بها عملك كمهندس محترف.",
    summaryEn:
      "An applied project gathering the unit: design and build a complete star schema for a fictional store — declared grain, product, customer, and branch dimensions, sales facts with additivity-classified measures, slicing and drill-across queries, and a design checklist to review your work like a professional.",
    duration: "120 دقيقة",
    source: "https://duckdb.org/docs/",
    prerequisitesAr: [
      "دروس الوحدة الأولى كلها: OLAP والطبقات والحقائق والحبيبية والنجمة والتوافق.",
      "SQLite أو DuckDB يعمل محليًا.",
    ],
    prerequisitesEn: [
      "All Unit 1 lessons: OLAP, layers, facts, grain, star, conformance.",
      "SQLite or DuckDB running locally.",
    ],
    objectivesAr: [
      "إعلان حبيبية وحقائق وأبعاد لمتجر بثلاثة فروع قبل كتابة SQL.",
      "بناء النجمة وتحميل بيانات تجريبية متسقة المفاتيح.",
      "الإجابة عن أربعة أسئلة عمل بتقطيع وحفر عبر.",
      "مراجعة التصميم بقائمة تحقق وتوثيق القرارات والمقايضات.",
    ],
    objectivesEn: [
      "Declare grain, facts, and dimensions for a three-branch store before SQL.",
      "Build the star and load key-consistent sample data.",
      "Answer four business questions with slicing and drill-across.",
      "Review the design with a checklist and document decisions and trades.",
    ],
    explanationAr: [
      "متجر النور الوهمي يبيع إلكترونيات وقرطاسية في ثلاثة فروع، وإدارته تسأل: إيراد كل فئة وفرع شهريًا؟ أفضل العملاء قيمة؟ نسبة مرتجعات كل منتج؟ أين ينمو البيع بالجملة؟ مهمتك مستودع صغير يجيب بثقة. ابدأ بالتصميم على ورق: الحبيبية «صف لكل بند طلب»، الأبعاد منتج وعميل وفرع وتاريخ (نبسطه هنا شهرًا وسنة، ونبنيه كاملًا في الوحدة التالية)، القياسات كمية وقيمة وخصم جمعية كليًا، وهامش يخزن ربحًا ومبيعات مكونين لا نسبة جاهزة.",
      "البناء بترتيب مهني: أبعاد أولًا بمفاتيح بديلة بسيطة، ثم حقائق تشير إليها، ثم فحوص سلامة: كل مفتاح حقيقة موجود في بُعده، ومجموع الحقائق يطابق مجموع المصدر التجريبي. بعدها أسئلة العمل استعلامات تقطيع وحفر عبر. لاحظ أنك لم تحتج أدوات ضخمة: SQLite أو DuckDB محليًا يكفيان نموذجًا أوليًا ينتقل تصميمه كما هو إلى Snowflake أو BigQuery حين يكبر الحجم.",
      "التوثيق جزء من التسليم لا زينة: جملة الحبيبية، تعريف كل قياس ونوع جمعه، معنى كل بُعد وشموله، وأسئلة لا يجيبها النموذج بعد. مهندس المستودعات يسلّم عقود معنى مع الجداول؛ بلا توثيق يتحول عملك الجيد إلى لغز لمن بعدك. قائمة التحقق في هذا الدرس هي معيار قبول مشروعك، وسنبني عليها التاريخ والتحميل في الوحدة التالية.",
    ],
    explanationEn: [
      "Fictional Noor Store sells electronics and stationery in three branches. Management asks: revenue per category and branch monthly? Most valuable customers? Return rate per product? Where is wholesale growing? Your task: a mini warehouse answering confidently. Start designing on paper: grain 'one row per order line'; dimensions product, customer, branch, date (simplified here to month and year, built fully next unit); measures quantity, amount, discount fully additive; margin stored as profit and sales components, never a ready ratio.",
      "Build in professional order: dimensions first with simple surrogate keys, then facts pointing to them, then integrity checks: every fact key exists in its dimension, and fact totals match the sample source total. Then business questions as slicing and drill-across queries. Notice you needed no huge tools: local SQLite or DuckDB suffices for a prototype whose design transfers as-is to Snowflake or BigQuery when volume grows.",
      "Documentation is part of delivery, not decoration: the grain sentence, each measure's definition and additivity, each dimension's meaning and inclusion, and questions the model cannot yet answer. A warehouse engineer delivers meaning contracts with tables; without documentation your good work becomes a riddle for successors. This lesson's checklist is your project's acceptance standard, and next unit builds history and loading on it.",
    ],
    sections: [
      {
        title: {
          ar: "البناء: أبعاد ثم حقائق ثم فحص سلامة",
          en: "Build: dimensions, then facts, then integrity check",
        },
        paragraphs: {
          ar: [
            "(1) ثلاثة أبعاد وصفية بمفاتيح بديلة. (2) حقائق بنود طلب بقياسات كمية وقيمة. (3) فحص يتيم: عدّ حقائق لا بُعد منتج لها، ويجب أن يكون صفرًا. الفحص قبل الأسئلة عادة لا تتغير بحجم المشروع؛ رقم من جدول مكسور المفاتيح رقم كاذب مهما بدا معقولًا.",
            "وسّع البيانات بنفسك لاحقًا لعشرين بندًا على الأقل حتى تصبح التجميعات ذات معنى إحصائي أوضح.",
          ],
          en: [
            "(1) Three descriptive dimensions with surrogate keys. (2) Order-line facts with quantity and amount measures. (3) Orphan check: count facts with no product dimension; it must be zero. Checking before questioning is a habit unchanged by project size; a number from a key-broken table is a lying number however plausible.",
            "Later expand the data yourself to at least twenty lines so aggregations become statistically clearer.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- الحبيبية: صف واحد لكل بند طلب\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT);\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, segment TEXT);\nCREATE TABLE dim_branch (branch_key INTEGER PRIMARY KEY, branch_name TEXT, region TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics'),(2,'Notebook','Stationery'),(3,'Mouse','Electronics');\nINSERT INTO dim_customer VALUES (1,'Sara','Cairo','Retail'),(2,'Omar','Giza','Wholesale');\nINSERT INTO dim_branch VALUES (1,'Nasr City','Cairo'),(2,'Dokki','Giza');\nCREATE TABLE fact_sales_line (order_id INTEGER, product_key INTEGER, customer_key INTEGER,\n  branch_key INTEGER, sale_month TEXT, quantity INTEGER, amount REAL, profit REAL);\nINSERT INTO fact_sales_line VALUES\n (100,1,1,1,'2026-01',1,80,24),(100,3,1,1,'2026-01',1,30,9),\n (101,1,2,2,'2026-01',10,700,210),(102,2,1,1,'2026-02',5,50,10);\n-- فحص يتيم: حقائق بلا منتج\nSELECT COUNT(*) AS orphan_facts FROM fact_sales_line f\nLEFT JOIN dim_product p ON p.product_key=f.product_key WHERE p.product_key IS NULL;",
          explanation: {
            ar: "صفر حقائق يتيمة: كل بند يشير لمنتج موجود. الآن الأسئلة آمنة بنيويًا قبل أن تكون ذكية تحليليًا.",
            en: "Zero orphan facts: every line points to an existing product. Questions are now structurally safe before being analytically smart.",
          },
          expectedOutput: "0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص ثم اسأل، بهذا الترتيب دائمًا",
            en: "Tip: check, then ask, always in that order",
          },
          body: {
            ar: "فحص يتيم ومطابقة مجموع قبل أي تقرير؛ دقيقة فحص توفر اجتماع تصحيح أرقام.",
            en: "Orphan check and total reconciliation before any report; one check minute saves a numbers-correction meeting.",
          },
        },
      },
      {
        title: {
          ar: "أسئلة الإدارة: تقطيع وهامش صادق",
          en: "Management questions: slicing and honest margin",
        },
        paragraphs: {
          ar: [
            "سؤالان من قائمة الإدارة: إيراد الفئة والفرع، وهامش كل فئة محسوبًا من مكونات مجمعة. لاحظ أن الاستعلامين يقرآن الحقائق نفسها؛ مرونة النجمة هي أن أسئلة جديدة تقطيعات جديدة. أضف بنفسك سؤال أفضل عميل قيمة وسؤال نمو الجملة بحسب الشهر.",
            "قارن هامش الإلكترونيات بالقرطاسية وفسّر تجاريًا: حجم أكبر بهامش أعلى يعني أولوية تسويقية مختلفة عن حجم صغير بهامش منخفض.",
          ],
          en: [
            "Two management questions: revenue by category and branch, and each category's margin computed from aggregated components. Both queries read the same facts; star flexibility means new questions are new slicings. Add yourself the most-valuable-customer question and wholesale growth by month.",
            "Compare Electronics margin with Stationery and interpret commercially: larger volume at higher margin implies different marketing priority than small volume at low margin.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إيراد وهامش كل فئة من مكونات مجمعة\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, category TEXT);\nCREATE TABLE fact_sales_line (product_key INTEGER, quantity INTEGER, amount REAL, profit REAL);\nINSERT INTO dim_product VALUES (1,'Electronics'),(2,'Stationery'),(3,'Electronics');\nINSERT INTO fact_sales_line VALUES (1,1,80,24),(3,1,30,9),(1,10,700,210),(2,5,50,10);\nSELECT p.category, SUM(f.quantity) AS units, SUM(f.amount) AS revenue,\n       ROUND(100.0*SUM(f.profit)/SUM(f.amount),1) AS margin_pct\nFROM fact_sales_line f JOIN dim_product p ON p.product_key=f.product_key\nGROUP BY p.category ORDER BY revenue DESC;",
          explanation: {
            ar: "الإلكترونيات 12 وحدة بإيراد 810 وهامش 30%، والقرطاسية 5 وحدات بإيراد 50 وهامش 20%. الهامش من مكونات مجمعة فهو صادق.",
            en: "Electronics 12 units, revenue 810, margin 30%; Stationery 5 units, revenue 50, margin 20%. Margin from aggregated components, so honest.",
          },
          expectedOutput:
            "Electronics | 12 | 810 | 30\nStationery | 5 | 50 | 20",
        },
        table: {
          title: {
            ar: "قائمة تحقق قبول المشروع",
            en: "Project acceptance checklist",
          },
          headers: {
            ar: ["البند", "معيار القبول", "الدليل"],
            en: ["Item", "Acceptance criterion", "Evidence"],
          },
          rows: [
            {
              cellsAr: [
                "الحبيبية",
                "جملة واحدة مكتوبة في الكود",
                "تعليق أعلى جدول الحقائق",
              ],
              cellsEn: [
                "Grain",
                "One sentence written in code",
                "Comment above the fact table",
              ],
            },
            {
              cellsAr: [
                "الأبعاد",
                "وصف بلغة العمل ومفاتيح بديلة",
                "جداول أبعاد ثلاثة على الأقل",
              ],
              cellsEn: [
                "Dimensions",
                "Business-language description, surrogate keys",
                "At least three dimension tables",
              ],
            },
            {
              cellsAr: [
                "القياسات",
                "مصنفة الجمع والنسب بمكونات",
                "تعريف مكتوب لكل قياس",
              ],
              cellsEn: [
                "Measures",
                "Additivity classified, ratios as components",
                "Written definition per measure",
              ],
            },
            {
              cellsAr: [
                "السلامة",
                "صفر يتامى ومطابقة مجموع المصدر",
                "استعلاما فحص بمخرجات محفوظة",
              ],
              cellsEn: [
                "Integrity",
                "Zero orphans, source total reconciled",
                "Two check queries with saved output",
              ],
            },
            {
              cellsAr: [
                "الأسئلة",
                "أربعة أسئلة إدارة مجابة",
                "استعلامات بمخرجات مفسرة",
              ],
              cellsEn: [
                "Questions",
                "Four management questions answered",
                "Queries with interpreted output",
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
          ar: "خطأ: بدء المشروع بكتابة SQL قبل التصميم",
          en: "Mistake: starting the project by writing SQL before designing",
        },
        body: {
          ar: "جداول بلا حبيبية معلنة وأسئلة محددة تتحول إعادة عمل؛ صمم على ورق أولًا.",
          en: "Tables with no declared grain or defined questions become rework; design on paper first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات تجريبية بلا فحص سلامة",
          en: "Mistake: sample data with no integrity check",
        },
        body: {
          ar: "مفتاح يتيم واحد في النموذج الأولي يصبح آلافًا في الإنتاج إن لم تتعلم الفحص مبكرًا.",
          en: "One orphan key in the prototype becomes thousands in production if checking is not learned early.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسليم جداول بلا توثيق معنى",
          en: "Mistake: delivering tables with no meaning documentation",
        },
        body: {
          ar: "من بعدك يخمن تعريف الإيراد والهامش فيتناقض معك؛ وثّق العقود مع الجداول.",
          en: "Successors guess revenue and margin definitions and contradict you; document contracts with tables.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين المشروع: أفضل عميل ونمو الجملة",
          en: "Project exercise: best customer and wholesale growth",
        },
        prompt: {
          ar: "اكتب استعلامين: قيمة كل عميل مرتبة تنازليًا، وإيراد شريحة الجملة بحسب الشهر. فسر النتيجتين بجملة تجارية لكل.",
          en: "Write two queries: each customer's value ranked descending, and wholesale segment revenue by month. Interpret each result in one business sentence.",
        },
        requirements: {
          ar: [
            "استعلامان يعملان على نجمة المشروع.",
            "تفسير تجاري لا وصف أرقام فقط.",
          ],
          en: [
            "Two working queries on the project star.",
            "Business interpretation, not just number description.",
          ],
        },
        hint: {
          ar: "عمر جملة بقيمة كبيرة واحدة؛ قارنها بتجزئة سارة المتكررة.",
          en: "Omar is wholesale with one large value; compare with Sara's repeated retail.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, segment TEXT);\nCREATE TABLE fact_sales_line (customer_key INTEGER, sale_month TEXT, amount REAL);\nINSERT INTO dim_customer VALUES (1,'Sara','Retail'),(2,'Omar','Wholesale');\nINSERT INTO fact_sales_line VALUES (1,'2026-01',110),(2,'2026-01',700),(1,'2026-02',50);\nSELECT c.customer_name, c.segment, SUM(f.amount) AS total_value\nFROM fact_sales_line f JOIN dim_customer c ON c.customer_key=f.customer_key\nGROUP BY c.customer_name, c.segment ORDER BY total_value DESC;",
          explanation: {
            ar: "عمر 700 جملة، وسارة 160 تجزئة؛ عميل جملة واحد يفوق تجزئة متكررة، فبرنامج ولاء الجملة أولوية.",
            en: "Omar 700 wholesale, Sara 160 retail; one wholesale customer outweighs repeated retail, so a wholesale loyalty program is priority.",
          },
        },
      },
      {
        title: {
          ar: "تمرين المشروع: وثيقة التصميم",
          en: "Project exercise: the design document",
        },
        prompt: {
          ar: "اكتب وثيقة من صفحة: الحبيبية، الأبعاد ومعانيها، القياسات وأنواع جمعها، أسئلة مجابة، أسئلة لا تجاب بعد وسببها.",
          en: "Write a one-page document: grain, dimensions and meanings, measures and additivity, answered questions, and unanswered questions with reasons.",
        },
        requirements: {
          ar: [
            "كل بند من قائمة التحقق موثق.",
            "سؤالان لا يجابان بعد مع خطة مستقبلية.",
          ],
          en: [
            "Every checklist item documented.",
            "Two unanswered questions with a future plan.",
          ],
        },
        hint: {
          ar: "ما الذي لا يعرفه نموذجك؟ تاريخ العميل المتغير مثلًا.",
          en: "What does your model not know? Changing customer history, for example.",
        },
        solution: {
          language: "sql",
          code: "-- وثيقة تصميم نجمة متجر النور\n-- الحبيبية: صف لكل بند طلب\n-- أبعاد: منتج، عميل، فرع، شهر مبسط\n-- قياسات: كمية وقيمة وربح جمعية كليًا؛ هامش من مكونات\n-- لا يجاب بعد: مبيعات مدينة العميل وقت البيع (يحتاج SCD2)\nSELECT 'design documented' AS done;",
          explanation: {
            ar: "سؤال المدينة وقت البيع يقودنا مباشرة لوحدة التاريخ والمفاتيح التالية.",
            en: "The city-at-sale-time question leads directly into the next unit on history and keys.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصميم على ورق قبل SQL: حبيبية وأبعاد وقياسات وأسئلة.",
      "أبعاد ثم حقائق ثم فحص سلامة ثم أسئلة.",
      "الهامش الصادق من مكونات مجمعة لا نسبة جاهزة.",
      "التوثيق عقود معنى تسلم مع الجداول.",
      "نموذج محلي صغير ينتقل تصميمه لمنصات سحابية كبيرة.",
    ],
    takeawaysEn: [
      "Design on paper before SQL: grain, dimensions, measures, questions.",
      "Dimensions, then facts, then integrity checks, then questions.",
      "Honest margin from aggregated components, never a ready ratio.",
      "Documentation is meaning contracts delivered with tables.",
      "A small local prototype's design transfers to large cloud platforms.",
    ],
    glossary: [
      {
        term: "النموذج الأولي (Prototype)",
        definition: {
          ar: "بناء صغير محلي يثبت التصميم قبل التوسع السحابي.",
          en: "A small local build proving the design before cloud scale-up.",
        },
      },
      {
        term: "فحص اليتيم (Orphan Check)",
        definition: {
          ar: "عدّ حقائق تشير لمفاتيح بُعد غير موجودة.",
          en: "Counting facts pointing to nonexistent dimension keys.",
        },
      },
      {
        term: "قائمة التحقق (Checklist)",
        definition: {
          ar: "معايير قبول مكتوبة يراجع بها العمل قبل التسليم.",
          en: "Written acceptance criteria reviewing work before delivery.",
        },
      },
      {
        term: "عقد المعنى (Meaning Contract)",
        definition: {
          ar: "توثيق تعريف القياس والبُعد وشموله باتفاق الفريق.",
          en: "Documented definition of measure and dimension inclusion agreed by the team.",
        },
      },
      {
        term: "شريحة العميل (Customer Segment)",
        definition: {
          ar: "تصنيف وصفي كتجزئة وجملة يقطع التحليل.",
          en: "A descriptive class like retail or wholesale slicing analysis.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- الحبيبية: صف واحد لكل بند طلب\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT);\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, customer_name TEXT, city TEXT, segment TEXT);\nCREATE TABLE dim_branch (branch_key INTEGER PRIMARY KEY, branch_name TEXT, region TEXT);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics'),(2,'Notebook','Stationery'),(3,'Mouse','Electronics');\nINSERT INTO dim_customer VALUES (1,'Sara','Cairo','Retail'),(2,'Omar','Giza','Wholesale');\nINSERT INTO dim_branch VALUES (1,'Nasr City','Cairo'),(2,'Dokki','Giza');\nCREATE TABLE fact_sales_line (order_id INTEGER, product_key INTEGER, customer_key INTEGER,\n  branch_key INTEGER, sale_month TEXT, quantity INTEGER, amount REAL, profit REAL);\nINSERT INTO fact_sales_line VALUES\n (100,1,1,1,'2026-01',1,80,24),(100,3,1,1,'2026-01',1,30,9),\n (101,1,2,2,'2026-01',10,700,210),(102,2,1,1,'2026-02',5,50,10);\n-- فحص يتيم: حقائق بلا منتج\nSELECT COUNT(*) AS orphan_facts FROM fact_sales_line f\nLEFT JOIN dim_product p ON p.product_key=f.product_key WHERE p.product_key IS NULL;",
    quiz: [
      {
        questionAr: "أول خطوة مهنية في مشروع النجمة؟",
        questionEn: "First professional step in the star project?",
        optionsAr: [
          "كتابة أطول استعلام ممكن، كما يحدث في مشاريع صغيرة مؤقتة",
          "شراء منصة سحابية فورًا",
          "إعلان الحبيبية والأسئلة على ورق",
          "حذف البيانات التجريبية",
        ],
        optionsEn: [
          "Writing the longest possible query",
          "Buying a cloud platform immediately, as in small temporary projects",
          "Declaring grain and questions on paper",
          "Deleting sample data",
        ],
        answer: 2,
        explanationAr: "التصميم يقود البناء لا العكس.",
        explanationEn: "Design leads building, not the reverse.",
      },
      {
        questionAr: "فحص اليتيم أعطى 3. القرار؟",
        questionEn: "Orphan check returned 3. Decision?",
        optionsAr: [
          "إصلاح المفاتيح أو الأبعاد قبل أي تقرير",
          "نشر التقرير وتجاهل الثلاثة، بافتراض غياب أي تدقيق لاحق",
          "حذف جدول الحقائق كله",
          "تغيير اسم الجدول",
        ],
        optionsEn: [
          "Fix keys or dimensions before any report",
          "Publish the report ignoring the three, assuming no later audit",
          "Delete the whole fact table",
          "Rename the table",
        ],
        answer: 0,
        explanationAr: "حقائق بلا بُعد تختفي من التقارير أو تكذبها.",
        explanationEn:
          "Facts without dimensions vanish from reports or falsify them.",
      },
      {
        questionAr: "هامش فئة في المشروع حُسب كيف؟",
        questionEn: "How was category margin computed in the project?",
        optionsAr: [
          "جمع نسب هامش البنود",
          "متوسط نسب البنود بلا أوزان",
          "أكبر نسبة بند",
          "مجموع الربح على مجموع الإيراد بعد التجميع",
        ],
        optionsEn: [
          "Summing line margin ratios",
          "Unweighted average of line ratios",
          "Largest line ratio",
          "Total profit over total revenue after aggregation",
        ],
        answer: 3,
        explanationAr: "النسب من مكونات مجمعة دائمًا.",
        explanationEn: "Ratios always from aggregated components.",
      },
      {
        questionAr: "سؤال لا يجيبه نموذج الوحدة الأولى بعد؟",
        questionEn: "A question the Unit 1 model cannot yet answer?",
        optionsAr: [
          "إيراد كل فئة",
          "مبيعات مدينة العميل كما كانت وقت البيع قبل انتقاله",
          "قيمة كل عميل الحالية",
          "إيراد كل فرع",
        ],
        optionsEn: [
          "Revenue per category",
          "Sales by the customer's city as it was at sale time before moving",
          "Each customer's current value",
          "Revenue per branch",
        ],
        answer: 1,
        explanationAr: "تاريخ البُعد المتغير موضوع الوحدة التالية.",
        explanationEn: "Changing dimension history is next unit's subject.",
      },
    ],
  },
];
