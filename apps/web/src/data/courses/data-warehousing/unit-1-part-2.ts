import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "grain-declaring-the-row",
    titleAr: "الحبيبية (Grain): ماذا يعني كل صف في جدول الحقائق؟",
    titleEn: "Grain: What Does Each Fact Row Mean?",
    summaryAr:
      "أهم قرار في تصميم أي جدول حقائق: الحبيبية (Grain)، أي تعريف دقيق لما يمثله صف واحد. حبيبية غامضة تعني عدًّا مزدوجًا وأرقامًا متناقضة. تتعلم إعلان الحبيبية بجملة واحدة، واختيار أدق مستوى ممكن، وكشف خلط الحبيبيات قبل أن يفسد التقارير.",
    summaryEn:
      "The most important decision in any fact table design: the grain, a precise definition of what one row means. Vague grain means double counting and conflicting numbers. Learn to declare grain in one sentence, choose the finest possible level, and detect mixed grains before they corrupt reports.",
    duration: "80 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدرس السابق: الحقائق والأبعاد والقياسات.",
      "فكرة الطلب وبند الطلب في متجر.",
    ],
    prerequisitesEn: [
      "Previous lesson: facts, dimensions, measures.",
      "The idea of an order and an order line in a store.",
    ],
    objectivesAr: [
      "إعلان حبيبية جدول حقائق بجملة واحدة لا لبس فيها.",
      "التمييز بين حبيبية الطلب وحبيبية بند الطلب وأثر كل على الأسئلة.",
      "كشف خلط الحبيبيات في جدول واحد وإصلاحه.",
      "اختيار أدق حبيبية متاحة وتبرير كلفة التخزين مقابل المرونة.",
    ],
    objectivesEn: [
      "Declare a fact table's grain in one unambiguous sentence.",
      "Distinguish order grain from order-line grain and each one's effect on questions.",
      "Detect mixed grains in one table and fix them.",
      "Choose the finest available grain and justify storage cost versus flexibility.",
    ],
    explanationAr: [
      "الحبيبية (Grain) هي إجابة سؤال: ماذا يمثل صف واحد في جدول الحقائق بالضبط؟ أمثلة: «صف لكل بند في طلب» أو «صف لكل طلب» أو «صف لكل منتج في كل يوم في كل فرع». قبل اختيار الأبعاد والقياسات، يعلن المصمم الحبيبية بجملة واحدة مكتوبة في وثيقة التصميم، لأن كل قرار لاحق يتبعها: أي أبعاد ترتبط، وأي قياسات تصح، وأي أسئلة تجاب. حبيبية غير معلنة تعني أن كل محلل يفترض معنى مختلفًا للصف، فتتناقض الأرقام ويفقد المستودع ثقته.",
      "اختر أدق حبيبية (Finest Grain) يوفرها المصدر عادة: بند الطلب أدق من الطلب، فيمكن تجميعه لأي مستوى أعلى، بينما لا يمكن تفكيك ملخص الطلب إلى بنوده لاحقًا إن لم تحفظها. الثمن صفوف أكثر وتخزين أكبر، وهو غالبًا رخيص مقابل مرونة الأسئلة المستقبلية التي لا تعرفها اليوم. الاستثناء حين يكون الحجم هائلًا والأسئلة معروفة مجمعة، فتُبنى جداول مجمعة (Aggregate Tables) إضافية فوق الأدق لا بدلًا عنه.",
      "أخطر خطأ هو خلط الحبيبيات (Mixed Grain) في جدول واحد: بعض الصفوف بنود وبعضها ملخصات طلبات، فيُعدّ البيع مرتين عند الجمع. علامته أن مجموع الحقائق أكبر من مجموع المصدر، أو صفوف بلا منتج وسط صفوف بمنتجات. العلاج فصل كل حبيبية في جدولها أو توحيد الجدول على الأدق. وقاعدة مصاحبة: قياسات بمستويات مختلفة، كرسوم شحن على مستوى الطلب مع بنود منتجات، لا تُنسخ على كل بند وإلا تضاعفت؛ توضع في جدول حبيبيته الطلب أو توزع بقاعدة موثقة.",
    ],
    explanationEn: [
      "The grain answers: what exactly does one row in the fact table represent? Examples: 'one row per order line', 'one row per order', 'one row per product per day per branch'. Before choosing dimensions and measures, the designer declares the grain in one written sentence in the design document, because every later decision follows it: which dimensions attach, which measures are valid, which questions are answerable. Undeclared grain means every analyst assumes a different row meaning, numbers conflict, and the warehouse loses trust.",
      "Choose the finest grain the source offers, usually: order line is finer than order, so it aggregates to any higher level, while an order summary can never be split back into its lines later if you did not keep them. The price is more rows and storage, usually cheap against future question flexibility you cannot foresee today. The exception is enormous volume with known aggregated questions; then build aggregate tables in addition to the finest, not instead of it.",
      "The most dangerous error is mixed grain in one table: some rows are lines, others order summaries, so sales count twice when summed. Its sign: fact totals exceed source totals, or product-less rows among product rows. The cure: separate each grain into its own table or unify on the finest. A companion rule: measures at different levels, like order-level shipping fees alongside product lines, are never copied onto every line or they multiply; they belong in an order-grain table or are allocated by a documented rule.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: حبيبية بند الطلب تجيب سؤالين",
          en: "Easy example: order-line grain answers two questions",
        },
        paragraphs: {
          ar: [
            "(1) حقائق حبيبيتها «صف لكل بند طلب»: طلبان، أحدهما ببندين. (2) سؤال على مستوى الطلب: مجموع كل طلب. (3) سؤال على مستوى المنتج: مبيعات كل منتج. الحبيبية الأدق أجابت المستويين معًا بالتجميع، ولو خزنا ملخص الطلب فقط لاستحال سؤال المنتج.",
            "اكتب جملة الحبيبية أعلى الجدول تعليقًا في كود البناء نفسه، لا في وثيقة منسية.",
          ],
          en: [
            "(1) Facts whose grain is 'one row per order line': two orders, one with two lines. (2) An order-level question: each order's total. (3) A product-level question: sales per product. The finest grain answered both levels by aggregation; had we stored only order summaries, the product question would be impossible.",
            "Write the grain sentence as a comment above the table in the build code itself, not in a forgotten document.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- الحبيبية المعلنة: صف واحد لكل بند في طلب\nCREATE TABLE fact_order_line (\n  order_id INTEGER, product TEXT, quantity INTEGER, amount REAL\n);\nINSERT INTO fact_order_line VALUES\n  (100,'Keyboard',1,80),(100,'Mouse',1,30),(101,'Keyboard',2,160);\n-- مستوى الطلب بالتجميع\nSELECT order_id, SUM(amount) AS order_total FROM fact_order_line\nGROUP BY order_id ORDER BY order_id;",
          explanation: {
            ar: "الطلب 100 مجموعه 110 من بندين، والطلب 101 مجموعه 160. التجميع صعد من البند إلى الطلب بلا فقد.",
            en: "Order 100 totals 110 from two lines; order 101 totals 160. Aggregation climbed from line to order with no loss.",
          },
          expectedOutput: "100 | 110\n101 | 160",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جملة الحبيبية أول سطر في التصميم",
            en: "Tip: the grain sentence is the design's first line",
          },
          body: {
            ar: "إن عجزت عن كتابتها بجملة واحدة واضحة، فالتصميم غير ناضج بعد مهما بدت الجداول جميلة.",
            en: "If you cannot write it in one clear sentence, the design is not ready however pretty the tables look.",
          },
        },
      },
      {
        title: {
          ar: "كشف خلط الحبيبيات: حين يتضاعف المجموع",
          en: "Detecting mixed grain: when the total doubles",
        },
        paragraphs: {
          ar: [
            "جدول مخلوط فيه بنود طلب وصف ملخص للطلب نفسه: الجمع يعطي ضعف الحقيقة. كشفناه بمقارنة مجموع الحقائق بمجموع المصدر المعروف، وهي مطابقة (Reconciliation) سنعمقها في وحدة الجودة. الإصلاح حذف صفوف الملخص من جدول البنود ووضعها إن لزمت في جدول حبيبيته الطلب.",
            "رسوم الشحن مثال مصاحب: شحن 20 على طلب ببندين إن نُسخ على البندين صار 40. ضعه في جدول الطلب أو وزعه تناسبيًا بقاعدة معلنة.",
          ],
          en: [
            "A mixed table holding order lines plus a summary row for the same order: summing gives double the truth. We detect it by comparing the fact total with the known source total — reconciliation, deepened in the quality unit. The fix: remove summary rows from the line table and put them, if needed, in an order-grain table.",
            "Shipping fees are the companion example: a 20 fee on a two-line order copied onto both lines becomes 40. Put it in the order table or allocate proportionally by a declared rule.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- جدول مخلوط الحبيبية: بنود + ملخص طلب\nCREATE TABLE fact_mixed (order_id INTEGER, product TEXT, amount REAL);\nINSERT INTO fact_mixed VALUES (100,'Keyboard',80),(100,'Mouse',30),(100,'TOTAL',110);\nSELECT SUM(amount) AS wrong_total FROM fact_mixed;  -- الحقيقة 110 لا 220",
          explanation: {
            ar: "المجموع 220 بينما الحقيقة 110؛ صف TOTAL ملخص تسلل إلى جدول بنود فعدّ البيع مرتين.",
            en: "The total is 220 while truth is 110; a TOTAL summary row infiltrated a line table and counted the sale twice.",
          },
          expectedOutput: "220",
        },
        table: {
          title: {
            ar: "قرار: أي حبيبية تختار؟",
            en: "Decision: which grain do you choose?",
          },
          headers: {
            ar: ["الحالة", "الحبيبية", "لماذا"],
            en: ["Situation", "Grain", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أسئلة منتج وطلب معًا",
                "بند الطلب",
                "الأدق يجمع للأعلى دائمًا",
              ],
              cellsEn: [
                "Product and order questions together",
                "Order line",
                "Finest always aggregates upward",
              ],
            },
            {
              cellsAr: [
                "رسوم شحن على مستوى الطلب",
                "جدول طلب منفصل",
                "منع مضاعفة الرسوم على البنود",
              ],
              cellsEn: [
                "Order-level shipping fees",
                "Separate order table",
                "Prevents fee multiplication across lines",
              ],
            },
            {
              cellsAr: [
                "مخزون يومي لكل فرع ومنتج",
                "منتج × يوم × فرع",
                "لقطة دورية بمستوى معروف",
              ],
              cellsEn: [
                "Daily stock per branch and product",
                "Product x day x branch",
                "Periodic snapshot at a known level",
              ],
            },
            {
              cellsAr: [
                "حجم هائل وأسئلة شهرية فقط",
                "أدق + مجمع شهري إضافي",
                "مرونة محفوظة وسرعة للسؤال المعروف",
              ],
              cellsEn: [
                "Huge volume, monthly questions only",
                "Finest plus monthly aggregate",
                "Flexibility kept, speed for known questions",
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
          ar: "خطأ: حبيبية ضمنية يعرفها المصمم وحده",
          en: "Mistake: implicit grain only the designer knows",
        },
        body: {
          ar: "أول محلل جديد يفترض معنى آخر للصف فتتناقض التقارير؛ اكتب الجملة في الكود والوثيقة.",
          en: "The first new analyst assumes another row meaning and reports conflict; write the sentence in code and docs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ملخصات مبكرة ترمي التفاصيل",
          en: "Mistake: early summaries discarding detail",
        },
        body: {
          ar: "سؤال الغد عن المنتج يستحيل إن حفظت ملخص الطلب فقط؛ احفظ الأدق واجمع عند الحاجة.",
          en: "Tomorrow's product question is impossible if you kept only order summaries; keep finest, aggregate on demand.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ قياس الطلب على كل بند",
          en: "Mistake: copying an order measure onto every line",
        },
        body: {
          ar: "رسوم الشحن تتضاعف بعدد البنود؛ قياس كل مستوى في جدول حبيبيته.",
          en: "Shipping fees multiply by line count; each level's measure belongs in its grain's table.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أعلن الحبيبيات",
          en: "Exercise: declare the grains",
        },
        prompt: {
          ar: "اكتب جملة حبيبية لكل: مبيعات متجر، حضور موظفين، مشاهدات فيديو، رصيد مخزون. واذكر بُعدًا يرتبط وقياسًا يصح لكل.",
          en: "Write a grain sentence for each: store sales, employee attendance, video views, inventory balance. Name one attaching dimension and one valid measure for each.",
        },
        requirements: {
          ar: [
            "جملة واحدة واضحة لكل جدول.",
            "قياس يصح عند تلك الحبيبية تحديدًا.",
          ],
          en: [
            "One clear sentence per table.",
            "A measure valid at exactly that grain.",
          ],
        },
        hint: {
          ar: "ابدأ بـ«صف واحد لكل...» وأكمل بدقة.",
          en: "Start with 'one row per...' and complete precisely.",
        },
        solution: {
          language: "sql",
          code: "-- مبيعات: صف لكل بند طلب | بُعد منتج | قياس قيمة البند\n-- حضور: صف لكل موظف في كل يوم | بُعد موظف | قياس ساعات العمل\n-- مشاهدات: صف لكل مشاهدة فيديو | بُعد فيديو | قياس ثواني المشاهدة\n-- مخزون: صف لكل منتج وفرع ويوم | بُعد فرع | قياس رصيد آخر اليوم\nSELECT 'grains declared' AS done;",
          explanation: {
            ar: "جملة الحبيبية عقد يحدد الأبعاد والقياسات والأسئلة الممكنة.",
            en: "The grain sentence is a contract fixing dimensions, measures, and possible questions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أصلح جدولًا مخلوطًا",
          en: "Exercise: fix a mixed table",
        },
        prompt: {
          ar: "في جدول fact_mixed بالمثال، اكتب استعلامًا يعطي المجموع الصحيح باستبعاد صفوف الملخص، واشرح لماذا الإصلاح البنيوي أفضل من الاستبعاد الدائم في كل استعلام.",
          en: "In the example fact_mixed, write a query giving the correct total by excluding summary rows, and explain why a structural fix beats excluding in every query forever.",
        },
        requirements: {
          ar: ["استعلام صحيح بمجموع 110.", "تعليل بنيوي بسطرين."],
          en: [
            "A correct query totaling 110.",
            "Two-line structural reasoning.",
          ],
        },
        hint: {
          ar: "استبعد product يساوي TOTAL مؤقتًا.",
          en: "Temporarily exclude product equal to TOTAL.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE fact_mixed (order_id INTEGER, product TEXT, amount REAL);\nINSERT INTO fact_mixed VALUES (100,'Keyboard',80),(100,'Mouse',30),(100,'TOTAL',110);\nSELECT SUM(amount) AS correct_total FROM fact_mixed WHERE product <> 'TOTAL';",
          explanation: {
            ar: "الاستبعاد في كل استعلام هش: محلل واحد ينساه فينشر ضعف الحقيقة؛ افصل الحبيبيات بنيويًا.",
            en: "Excluding in every query is fragile: one analyst forgets and publishes double the truth; separate grains structurally.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحبيبية تعريف ما يمثله صف واحد، تُعلن بجملة قبل أي تصميم.",
      "الأدق يجمع للأعلى؛ الملخص لا يتفكك للأسفل.",
      "خلط الحبيبيات يعدّ البيع مرتين ويفضح بالمطابقة.",
      "قياس كل مستوى في جدول حبيبيته لا منسوخًا على الأدق.",
      "المجمعات تضاف فوق الأدق لا بدلًا عنه.",
    ],
    takeawaysEn: [
      "Grain defines what one row means, declared in a sentence before design.",
      "Finest aggregates upward; summaries never split downward.",
      "Mixed grain double-counts and is exposed by reconciliation.",
      "Each level's measure lives in its grain's table, never copied down.",
      "Aggregates are added over the finest, not instead of it.",
    ],
    glossary: [
      {
        term: "الحبيبية (Grain)",
        definition: {
          ar: "تعريف دقيق لما يمثله صف واحد في جدول الحقائق.",
          en: "The precise definition of what one fact row represents.",
        },
      },
      {
        term: "أدق حبيبية (Finest Grain)",
        definition: {
          ar: "أصغر مستوى تفصيل يوفره المصدر كبند الطلب.",
          en: "The smallest detail level the source offers, like order line.",
        },
      },
      {
        term: "خلط الحبيبيات (Mixed Grain)",
        definition: {
          ar: "صفوف بمستويات مختلفة في جدول واحد تسبب عدًا مزدوجًا.",
          en: "Rows of different levels in one table causing double counting.",
        },
      },
      {
        term: "جدول مجمع (Aggregate Table)",
        definition: {
          ar: "جدول ملخص بمستوى أعلى يضاف لسرعة أسئلة معروفة.",
          en: "A higher-level summary table added for known-question speed.",
        },
      },
      {
        term: "المطابقة (Reconciliation)",
        definition: {
          ar: "مقارنة مجموع المستودع بمجموع المصدر لكشف الفقد والتضاعف.",
          en: "Comparing warehouse totals with source totals to expose loss or doubling.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- الحبيبية المعلنة: صف واحد لكل بند في طلب\nCREATE TABLE fact_order_line (\n  order_id INTEGER, product TEXT, quantity INTEGER, amount REAL\n);\nINSERT INTO fact_order_line VALUES\n  (100,'Keyboard',1,80),(100,'Mouse',1,30),(101,'Keyboard',2,160);\n-- مستوى الطلب بالتجميع\nSELECT order_id, SUM(amount) AS order_total FROM fact_order_line\nGROUP BY order_id ORDER BY order_id;",
    quiz: [
      {
        questionAr: "جدول حقائق بلا حبيبية معلنة. الخطر الأول؟",
        questionEn: "A fact table with no declared grain. First danger?",
        optionsAr: [
          "الجدول يصبح أبطأ لونًا، ما لم يتغير حجم العمل مستقبلًا",
          "SQL يرفض الاستعلام",
          "الأبعاد تختفي تلقائيًا",
          "كل محلل يفترض معنى مختلفًا للصف فتتناقض الأرقام",
        ],
        optionsEn: [
          "The table becomes slower in color, unless workload changes later, based on a different past experience",
          "SQL refuses the query",
          "Dimensions vanish automatically",
          "Each analyst assumes a different row meaning and numbers conflict",
        ],
        answer: 3,
        explanationAr: "الحبيبية عقد المعنى؛ غيابها فوضى تفسير.",
        explanationEn:
          "Grain is the meaning contract; its absence is interpretation chaos.",
      },
      {
        questionAr:
          "مصدر يعطي بنود طلبات وأسئلة اليوم على مستوى الطلب فقط. ماذا تحفظ؟",
        questionEn:
          "Source gives order lines; today's questions are order-level only. What do you keep?",
        optionsAr: [
          "ملخص الطلب وترمي البنود، لأن التكلفة تبدو أقل اليوم",
          "أول بند فقط من كل طلب",
          "البنود الأدق وتجمع للطلب عند السؤال",
          "لا شيء حتى تتضح الأسئلة",
        ],
        optionsEn: [
          "Order summaries, discarding lines, because cost looks lower today",
          "Only the first line of each order",
          "The finest lines, aggregating to order on demand",
          "Nothing until questions clarify",
        ],
        answer: 2,
        explanationAr: "أسئلة الغد تحتاج التفاصيل المحفوظة اليوم.",
        explanationEn: "Tomorrow's questions need detail kept today.",
      },
      {
        questionAr: "مجموع الحقائق ضعف مجموع المصدر تمامًا. التشخيص الأرجح؟",
        questionEn:
          "Fact total is exactly double the source total. Likeliest diagnosis?",
        optionsAr: [
          "المصدر فقد نصف بياناته",
          "خلط حبيبيات: بنود وملخصات في جدول واحد",
          "العملة تغيرت",
          "الفهرس يحتاج إعادة بناء، دون اعتبار لتاريخ البيانات",
        ],
        optionsEn: [
          "The source lost half its data, without considering data history",
          "Mixed grain: lines and summaries in one table",
          "The currency changed",
          "The index needs rebuilding",
        ],
        answer: 1,
        explanationAr: "الضعف الدقيق بصمة عد مزدوج بنيوي.",
        explanationEn:
          "Exact doubling is the fingerprint of structural double counting.",
      },
      {
        questionAr: "رسوم شحن 20 على طلب من ثلاثة بنود. أين تعيش؟",
        questionEn:
          "A 20 shipping fee on a three-line order. Where does it live?",
        optionsAr: [
          "جدول حبيبيته الطلب لا منسوخة على البنود",
          "على كل بند فيصبح المجموع 60، كما تقترح بعض الأدوات افتراضيًا",
          "في بُعد المنتج",
          "تُحذف لأنها صغيرة",
        ],
        optionsEn: [
          "An order-grain table, not copied onto lines",
          "On every line, totaling 60",
          "In the product dimension",
          "Deleted because it is small, as some tools suggest by default",
        ],
        answer: 0,
        explanationAr: "قياس المستوى الأعلى لا ينسخ على الأدق.",
        explanationEn:
          "A higher-level measure is never copied onto finer rows.",
      },
    ],
  },
  {
    slug: "star-vs-snowflake-schema",
    titleAr: "المخطط النجمي مقابل الندفة الثلجية (Star vs Snowflake Schema)",
    titleEn: "Star Schema vs Snowflake Schema",
    summaryAr:
      "نجمة واحدة حولها أبعاد واسعة مكررة الوصف، أم ندفة ثلجية (Snowflake) تُطبِّع الأبعاد جداول متسلسلة؟ تقارن البساطة والسرعة والتخزين وسهولة الفهم، وتتعلم متى تبرر الندفة تعقيدها ومتى تكون النجمة هي الجواب المهني.",
    summaryEn:
      "One star with wide descriptive dimensions, or a snowflake normalizing dimensions into chained tables? Compare simplicity, speed, storage, and understandability, and learn when snowflaking justifies its complexity and when the star is the professional answer.",
    duration: "75 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدروس السابقة: الحقائق والأبعاد والحبيبية.",
      "مفهوم التطبيع (Normalization) من قواعد البيانات بفكرة عامة.",
    ],
    prerequisitesEn: [
      "Previous lessons: facts, dimensions, grain.",
      "A general idea of normalization from databases.",
    ],
    objectivesAr: [
      "رسم مخطط نجمي وندفي لنفس مثال المبيعات.",
      "مقارنة عدد عمليات الربط ووضوح الاستعلام في المخططين.",
      "ذكر حالات نادرة تبرر الندفة وحالات تضر فيها.",
      "تحويل بُعد مندوف إلى بُعد نجمي واسع بـSQL.",
    ],
    objectivesEn: [
      "Draw star and snowflake schemas for the same sales example.",
      "Compare join count and query clarity across both schemas.",
      "Name rare cases justifying snowflaking and cases where it harms.",
      "Convert a snowflaked dimension into a wide star dimension with SQL.",
    ],
    explanationAr: [
      "المخطط النجمي (Star Schema) جدول حقائق في الوسط تحيط به أبعاد واسعة غير مطبعة: بُعد منتج واحد فيه اسم المنتج وفئته وقسمه وعلامته، حتى لو تكرر اسم الفئة على آلاف الصفوف. الاسم من الشكل: حقائق مركزية وأبعاد أشعة حولها. استعلامه ربط واحد لكل بُعد، والمحلل يرى الوصف كله في جدول واحد، وأدوات BI تحبه لأنه يطابق طريقة تفكيرها في التقطيع والتصفية.",
      "المخطط الندفي (Snowflake Schema) يُطبِّع الأبعاد: المنتج يشير إلى فئة، والفئة إلى قسم، في جداول متسلسلة تتفرع كندفة ثلج. يوفر تكرار الوصف ويسهل تحديث اسم فئة في مكان واحد، لكنه يضيف ربطًا لكل مستوى، ويعقد الاستعلام، ويبطئ الفهم، ويصعب على أدوات BI. في أنظمة OLTP التطبيع فضيلة لأنه يمنع تناقض التحديث؛ في مستودع تحليلي يُبنى دفعيًا ويقرأ أكثر مما يكتب، التكرار الوصفي رخيص والبساطة أغلى.",
      "متى تندف إذن؟ حالات محدودة: بُعد ضخم جدًا بملايين الصفوف ووصف متكرر ثقيل، أو تسلسل هرمي يتغير بمعزل ويُدار مركزيًا، أو متطلب حوكمة يفرض مصدرًا واحدًا لتعريف مستوى. وحتى عندها غالبًا الحل الهجين: بُعد نجمي واسع للاستخدام اليومي مع جداول مرجعية محكومة خلفه. القاعدة المهنية في منهج كيمبال: ابدأ نجميًا، ولا تندف إلا بدليل قياس أو متطلب مكتوب، لا بحب التطبيع لذاته.",
    ],
    explanationEn: [
      "A star schema is a central fact table surrounded by wide, denormalized dimensions: one product dimension holding product name, category, department, and brand, even if the category name repeats on thousands of rows. The name comes from the shape: central facts, dimension rays around them. Its query joins once per dimension, the analyst sees all description in one table, and BI tools love it because it matches how they slice and filter.",
      "A snowflake schema normalizes dimensions: product points to category, category to department, in chained tables branching like a snowflake. It saves descriptive repetition and makes renaming a category a one-place update, but adds a join per level, complicates queries, slows understanding, and burdens BI tools. In OLTP, normalization is a virtue preventing update inconsistency; in an analytical warehouse built in batches and read far more than written, descriptive repetition is cheap and simplicity is dearer.",
      "When to snowflake, then? Limited cases: a huge dimension with millions of rows and heavy repeated description, a hierarchy changing independently under central management, or a governance requirement forcing one source for a level's definition. Even then the answer is often hybrid: a wide star dimension for daily use with governed reference tables behind it. Kimball's professional rule: start with the star, snowflake only with measured evidence or a written requirement, never from love of normalization itself.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: نفس السؤال في المخططين",
          en: "Easy example: the same question in both schemas",
        },
        paragraphs: {
          ar: [
            "(1) نجميًا: حقائق تنضم لبُعد منتج واسع مرة واحدة لسؤال القسم. (2) ندفيًا: المنتج يشير لفئة والفئة لقسم، فربطان إضافيان لنفس الجواب. (3) قارن طول الاستعلامين ووضوحهما. النتيجة واحدة، وكلفة الفهم مختلفة؛ وعلى بيانات ضخمة كلفة الربط الإضافي زمن وموارد.",
            "جرّب إضافة مستوى هرمي ثالث (مجموعة فوق القسم) ولاحظ كم ربطًا يزيد في الندفي بينما النجمي يضيف عمودًا فقط.",
          ],
          en: [
            "(1) Star: facts join once to a wide product dimension for the department question. (2) Snowflake: product points to category, category to department — two extra joins for the same answer. (3) Compare query length and clarity. Same result, different comprehension cost; at huge scale the extra joins cost time and resources.",
            "Try adding a third hierarchy level (group above department) and count added joins in the snowflake while the star adds only a column.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نجمي: بُعد منتج واسع، ربط واحد\nCREATE TABLE dim_product_star (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT, department TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nINSERT INTO dim_product_star VALUES (1,'Keyboard','Electronics','Tech'),(2,'Notebook','Stationery','Office');\nINSERT INTO fact_sales VALUES (1,240),(2,50),(1,80);\nSELECT p.department, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product_star p ON p.product_key=f.product_key\nGROUP BY p.department ORDER BY revenue DESC;",
          explanation: {
            ar: "قسم Tech إيراده 320 وOffice إيراده 50 بربط واحد وعمود قسم جاهز في البُعد الواسع.",
            en: "Tech revenue 320 and Office 50 with one join and a ready department column in the wide dimension.",
          },
          expectedOutput: "Tech | 320\nOffice | 50",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: البساطة ميزة أداء وفهم معًا",
            en: "Tip: simplicity is both performance and comprehension",
          },
          body: {
            ar: "كل ربط إضافي فرصة خطأ وبطء وسؤال من محلل جديد؛ ادفع ثمن التعقيد فقط حين يثبت عائده.",
            en: "Every extra join is a chance for error, slowness, and a new analyst's confusion; pay complexity's price only when its return is proven.",
          },
        },
      },
      {
        title: {
          ar: "الندفة بعينك: ربطان لنفس الجواب",
          en: "Snowflake before your eyes: two joins, same answer",
        },
        paragraphs: {
          ar: [
            "نفس البيانات مطبعة: منتج بلا وصف فئة، وفئة تشير لقسم. الاستعلام يطول، وأي خطأ في سلسلة المفاتيح يخفي صفوفًا بصمت عند الربط الداخلي. لاحظ أيضًا أن تحديث اسم قسم صار أسهل: صف واحد بدل آلاف؛ هذه مقايضة الندفة الحقيقية، وتزنها بحجم بُعدك وتكرار تغيير الوصف.",
            "في مستودع يُعاد بناؤه دفعيًا كل ليلة من القلب، سهولة التحديث اليدوي أقل قيمة، لأن البناء الآلي يحدث الوصف كله باتساق.",
          ],
          en: [
            "The same data normalized: product without category description, category pointing to department. The query lengthens, and any key-chain error silently hides rows under inner joins. Notice renaming a department became easier: one row instead of thousands; that is snowflaking's real trade, weighed by your dimension size and description-change frequency.",
            "In a warehouse rebuilt in batch nightly from the core, manual-update ease matters less, because automated building updates all description consistently.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- ندفي: منتج -> فئة -> قسم، ربطان إضافيان\nCREATE TABLE dim_department (dept_key INTEGER PRIMARY KEY, department TEXT);\nCREATE TABLE dim_category (cat_key INTEGER PRIMARY KEY, category TEXT, dept_key INTEGER);\nCREATE TABLE dim_product_snow (product_key INTEGER PRIMARY KEY, product_name TEXT, cat_key INTEGER);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nINSERT INTO dim_department VALUES (1,'Tech'),(2,'Office');\nINSERT INTO dim_category VALUES (1,'Electronics',1),(2,'Stationery',2);\nINSERT INTO dim_product_snow VALUES (1,'Keyboard',1),(2,'Notebook',2);\nINSERT INTO fact_sales VALUES (1,240),(2,50),(1,80);\nSELECT d.department, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product_snow p ON p.product_key=f.product_key\nJOIN dim_category c ON c.cat_key=p.cat_key\nJOIN dim_department d ON d.dept_key=c.dept_key\nGROUP BY d.department ORDER BY revenue DESC;",
          explanation: {
            ar: "النتيجة ذاتها 320 و50، لكن بثلاثة ربطات وسلسلة مفاتيح يجب أن تصح كلها.",
            en: "The identical result, 320 and 50, but with three joins and a key chain that must all be correct.",
          },
          expectedOutput: "Tech | 320\nOffice | 50",
        },
        table: {
          title: {
            ar: "قرار: نجمي أم ندفي؟",
            en: "Decision: star or snowflake?",
          },
          headers: {
            ar: ["المعيار", "النجمي", "الندفي"],
            en: ["Criterion", "Star", "Snowflake"],
          },
          rows: [
            {
              cellsAr: [
                "وضوح المحلل وأدوات BI",
                "عالٍ: جدول وصف واحد",
                "أدنى: سلسلة جداول",
              ],
              cellsEn: [
                "Analyst and BI clarity",
                "High: one description table",
                "Lower: chained tables",
              ],
            },
            {
              cellsAr: [
                "عدد الربطات لكل سؤال",
                "واحد لكل بُعد",
                "واحد لكل مستوى هرمي",
              ],
              cellsEn: [
                "Joins per question",
                "One per dimension",
                "One per hierarchy level",
              ],
            },
            {
              cellsAr: [
                "تكرار الوصف والتخزين",
                "أعلى لكنه رخيص غالبًا",
                "أدنى بتطبيع كامل",
              ],
              cellsEn: [
                "Description repetition and storage",
                "Higher but usually cheap",
                "Lower with full normalization",
              ],
            },
            {
              cellsAr: [
                "تحديث اسم مستوى",
                "صفوف كثيرة أو إعادة بناء",
                "صف واحد مركزي",
              ],
              cellsEn: [
                "Renaming a level",
                "Many rows or a rebuild",
                "One central row",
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
          ar: "خطأ: تطبيع المستودع كأنه نظام تشغيل",
          en: "Mistake: normalizing the warehouse like an operational system",
        },
        body: {
          ar: "فضائل OLTP ليست فضائل OLAP؛ التكرار الوصفي هنا مقصود للقراءة والفهم.",
          en: "OLTP virtues are not OLAP virtues; descriptive repetition here is deliberate for reading and understanding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ندفة بلا دليل قياس",
          en: "Mistake: snowflaking without measured evidence",
        },
        body: {
          ar: "تعقيد دائم مقابل توفير تخزين متخيل؛ قِس حجم البُعد وكلفة الربط قبل القرار.",
          en: "Permanent complexity for imagined storage savings; measure dimension size and join cost before deciding.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط داخلي يخفي صفوفًا مكسورة السلسلة",
          en: "Mistake: inner joins hiding broken-chain rows",
        },
        body: {
          ar: "مفتاح فئة مفقود يمحو مبيعات من التقرير بصمت؛ راقب الصفوف اليتيمة بفحوص جودة.",
          en: "A missing category key silently erases sales from reports; monitor orphan rows with quality checks.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل ندفة إلى نجمة",
          en: "Exercise: convert a snowflake to a star",
        },
        prompt: {
          ar: "باستخدام جداول المثال الندفي، اكتب CREATE TABLE AS يبني بُعد منتج نجميًا واسعًا، وتحقق بعدّ الصفوف ومقارنة وصف منتج.",
          en: "Using the snowflake example tables, write CREATE TABLE AS building a wide star product dimension, and verify by row count and one product's description.",
        },
        requirements: {
          ar: ["بُعد واحد فيه المنتج والفئة والقسم.", "تحقق صريح بعد البناء."],
          en: [
            "One dimension holding product, category, department.",
            "Explicit verification after building.",
          ],
        },
        hint: {
          ar: "اربط السلسلة مرة واحدة عند البناء لا عند كل سؤال.",
          en: "Join the chain once at build time, not at every question.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_department (dept_key INTEGER PRIMARY KEY, department TEXT);\nCREATE TABLE dim_category (cat_key INTEGER PRIMARY KEY, category TEXT, dept_key INTEGER);\nCREATE TABLE dim_product_snow (product_key INTEGER PRIMARY KEY, product_name TEXT, cat_key INTEGER);\nINSERT INTO dim_department VALUES (1,'Tech'),(2,'Office');\nINSERT INTO dim_category VALUES (1,'Electronics',1),(2,'Stationery',2);\nINSERT INTO dim_product_snow VALUES (1,'Keyboard',1),(2,'Notebook',2);\nCREATE TABLE dim_product_star AS\nSELECT p.product_key, p.product_name, c.category, d.department\nFROM dim_product_snow p JOIN dim_category c ON c.cat_key=p.cat_key\nJOIN dim_department d ON d.dept_key=c.dept_key;\nSELECT * FROM dim_product_star ORDER BY product_key;",
          explanation: {
            ar: "التسطيح عند البناء ينقل كلفة الربط من كل استعلام إلى مرة واحدة ليلية.",
            en: "Flattening at build time moves join cost from every query to once nightly.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: احكم على ثلاث حالات",
          en: "Exercise: judge three cases",
        },
        prompt: {
          ar: "احكم نجمي أم ندفي مع تعليل: (1) بُعد منتج 5000 صف. (2) بُعد موقع جغرافي 50 مليون صف بوصف متكرر ثقيل. (3) فريق BI صغير وتقارير يومية بسيطة.",
          en: "Judge star or snowflake with reasoning: (1) product dimension of 5,000 rows. (2) geographic dimension of 50 million rows with heavy repeated description. (3) small BI team, simple daily reports.",
        },
        requirements: {
          ar: [
            "حكم وتعليل لكل حالة.",
            "ذكر ما الذي يغير حكمك في الحالة الثانية.",
          ],
          en: [
            "A verdict and reason per case.",
            "What would change your verdict in case two.",
          ],
        },
        hint: {
          ar: "الحجم وتكرار التغيير ومهارة الفريق هي الموازين.",
          en: "Size, change frequency, and team skill are the scales.",
        },
        solution: {
          language: "sql",
          code: "-- 1 نجمي: صغير، التكرار تافه الكلفة\n-- 2 ندفي أو هجين محتمل: حجم هائل ووصف ثقيل، بدليل قياس\n-- 3 نجمي: بساطة الفريق والتقارير أولى\nSELECT 'star, hybrid?, star' AS verdicts;",
          explanation: {
            ar: "القرار هندسي بموازين معلنة لا ذوق شخصي في التطبيع.",
            en: "The decision is engineering with declared scales, not personal taste in normalization.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النجمي أبعاد واسعة وربط واحد لكل بُعد ووضوح عالٍ.",
      "الندفي يطبع الأبعاد فيوفر التكرار ويعقد الاستعلام.",
      "فضائل OLTP لا تنتقل تلقائيًا إلى OLAP.",
      "ابدأ نجميًا ولا تندف إلا بدليل أو متطلب مكتوب.",
      "التسطيح عند البناء ينقل كلفة الربط لمرة واحدة.",
    ],
    takeawaysEn: [
      "Star means wide dimensions, one join per dimension, high clarity.",
      "Snowflake normalizes dimensions, saving repetition, complicating queries.",
      "OLTP virtues do not automatically transfer to OLAP.",
      "Start star; snowflake only with evidence or a written requirement.",
      "Flattening at build moves join cost to once.",
    ],
    glossary: [
      {
        term: "المخطط النجمي (Star Schema)",
        definition: {
          ar: "حقائق مركزية حولها أبعاد واسعة غير مطبعة.",
          en: "Central facts surrounded by wide denormalized dimensions.",
        },
      },
      {
        term: "المخطط الندفي (Snowflake Schema)",
        definition: {
          ar: "أبعاد مطبعة متسلسلة تتفرع من الحقائق.",
          en: "Normalized chained dimensions branching from facts.",
        },
      },
      {
        term: "التطبيع (Normalization)",
        definition: {
          ar: "تفكيك الوصف جداول صغيرة لمنع تكراره وتناقضه.",
          en: "Splitting description into small tables to prevent repetition and inconsistency.",
        },
      },
      {
        term: "إزالة التطبيع (Denormalization)",
        definition: {
          ar: "تكرار وصفي مقصود لسرعة القراءة ووضوحها.",
          en: "Deliberate descriptive repetition for read speed and clarity.",
        },
      },
      {
        term: "التسلسل الهرمي (Hierarchy)",
        definition: {
          ar: "مستويات وصف متداخلة كقسم ثم فئة ثم منتج.",
          en: "Nested description levels like department, category, product.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- نجمي: بُعد منتج واسع، ربط واحد\nCREATE TABLE dim_product_star (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT, department TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nINSERT INTO dim_product_star VALUES (1,'Keyboard','Electronics','Tech'),(2,'Notebook','Stationery','Office');\nINSERT INTO fact_sales VALUES (1,240),(2,50),(1,80);\nSELECT p.department, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product_star p ON p.product_key=f.product_key\nGROUP BY p.department ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr:
          "بُعد منتج 8000 صف وفريق BI يريد تقارير سريعة الفهم. المخطط؟",
        questionEn:
          "Product dimension of 8,000 rows; BI team wants fast-to-understand reports. Schema?",
        optionsAr: [
          "نجمي واسع",
          "ندفي بثلاثة مستويات",
          "بلا أبعاد إطلاقًا",
          "حقائق داخل بُعد المنتج",
        ],
        optionsEn: [
          "Wide star",
          "Three-level snowflake",
          "No dimensions at all",
          "Facts inside the product dimension",
        ],
        answer: 0,
        explanationAr: "الحجم صغير والوضوح أولى؛ التكرار رخيص هنا.",
        explanationEn: "Small size, clarity first; repetition is cheap here.",
      },
      {
        questionAr: "ما كلفة الندفة الأوضح على الاستعلامات؟",
        questionEn: "Snowflaking's clearest cost on queries?",
        optionsAr: [
          "استحالة التجميع",
          "ربط إضافي لكل مستوى هرمي",
          "حذف القياسات تلقائيًا",
          "تغير أسماء الأعمدة",
        ],
        optionsEn: [
          "Aggregation becomes impossible",
          "An extra join per hierarchy level",
          "Measures auto-delete",
          "Column names change",
        ],
        answer: 1,
        explanationAr: "كل مستوى جدول وربط وسلسلة مفاتيح يجب أن تصح.",
        explanationEn:
          "Each level is a table, a join, and a key chain that must hold.",
      },
      {
        questionAr: "متى يصبح الندفي أو الهجين مبررًا؟",
        questionEn: "When does snowflake or hybrid become justified?",
        optionsAr: [
          "حب المصمم للتطبيع",
          "صغر الفريق الشديد",
          "بُعد هائل بوصف ثقيل متكرر وبدليل قياس",
          "رغبة في إطالة الاستعلامات",
        ],
        optionsEn: [
          "The designer's love of normalization",
          "A very small team",
          "Huge dimension, heavy repeated description, measured evidence",
          "Desire for longer queries",
        ],
        answer: 2,
        explanationAr: "التعقيد يُشترى بدليل لا بذوق.",
        explanationEn: "Complexity is bought with evidence, not taste.",
      },
      {
        questionAr: "لماذا التكرار الوصفي مقبول في المستودع؟",
        questionEn: "Why is descriptive repetition acceptable in a warehouse?",
        optionsAr: [
          "لأن التخزين بلا حدود دائمًا",
          "لأن المحللين لا يقرأون الوصف، اعتمادًا على تجربة سابقة مختلفة",
          "لأنه يمنع كل الأخطاء",
          "يُبنى دفعيًا ويقرأ أكثر مما يكتب، والوضوح أغلى",
        ],
        optionsEn: [
          "Storage is always unlimited",
          "Analysts never read description, based on a different past experience",
          "It prevents all errors",
          "Batch-built, read far more than written; clarity is dearer",
        ],
        answer: 3,
        explanationAr: "مقايضة واعية لصالح القراءة والفهم.",
        explanationEn: "A conscious trade favoring reading and understanding.",
      },
    ],
  },
];
