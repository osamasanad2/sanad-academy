import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "late-arriving-data-and-backfills",
    titleAr:
      "البيانات المتأخرة وإعادة الملء (Late-Arriving Data & Backfills): تصحيح الماضي بأمان",
    titleEn: "Late-Arriving Data and Backfills: Correcting the Past Safely",
    summaryAr:
      "حقيقة تصل بعد إغلاق شهرها، وبُعد يصل بعد حقائقه، وخطأ اكتشف بعد ربع كامل: البيانات المتأخرة (Late-Arriving Data) واقع لا استثناء. أعضاء مستنتجة (Inferred Members)، وإعادة ملء (Backfill) نوافذ تاريخية بأمان إعادة تشغيل، وإعادة بيان (Restatement) أرقام منشورة بحوكمة معلنة.",
    summaryEn:
      "A fact arriving after its month closed, a dimension arriving after its facts, an error found a quarter later: late-arriving data is reality, not exception. Inferred members, safe historical backfills, and governed restatement of published numbers.",
    duration: "90 دقيقة",
    source: "https://docs.getdbt.com/docs/build/incremental-models",
    prerequisitesAr: [
      "الدروس السابقة: تحميل تزايدي وSCD2 وCDC وجودة.",
      "فكرة إغلاق شهر محاسبي وتقارير منشورة.",
    ],
    prerequisitesEn: [
      "Previous lessons: incremental loading, SCD2, CDC, quality.",
      "The idea of month-end close and published reports.",
    ],
    objectivesAr: [
      "التمييز بين حقيقة متأخرة وبُعد متأخر وتصحيح تاريخي.",
      "إنشاء عضو مستنتج لحقيقة بلا بُعد ثم إكماله عند وصول الوصف.",
      "تنفيذ إعادة ملء نافذة تاريخية آمنة الإعادة بلا مضاعفة.",
      "حوكمة إعادة بيان أرقام منشورة: إعلان وسبب وأثر.",
    ],
    objectivesEn: [
      "Distinguish late fact, late dimension, and historical correction.",
      "Create an inferred member for a dimension-less fact, completing it when description arrives.",
      "Execute a rerun-safe historical backfill window with no doubling.",
      "Govern restatement of published numbers: announcement, cause, impact.",
    ],
    explanationAr: [
      "البيانات المتأخرة (Late-Arriving Data) ثلاث صور: حقيقة متأخرة تصل بعد إغلاق فترتها كمرتجع سجل بعد شهر، وبُعد متأخر تصل حقائق منتج جديد قبل وصفه الكامل، وتصحيح تاريخي يعدل قيمة قديمة كسعر اتفق عليه بأثر رجعي. تجاهلها يجعل المستودع كاذبًا بهدوء، وقبولها بلا حوكمة يجعل أرقامًا منشورة تتغير بصمت فيفقد المديرون الثقة. الحل قبول منضبط: نوافذ إعادة نظر في التحميل التزايدي، وسياسة إغلاق فترة تعلن متى يجمد الرقم ومتى يعاد بيانه.",
      "العضو المستنتج (Inferred Member) صف بُعد مؤقت ينشأ عند وصول حقيقة بمفتاح طبيعي لا وصف له بعد: منتج جديد بيع قبل تسجيل فئته. ينشأ بمفتاح بديل ووصف مجهول مؤقت فترتبط الحقيقة ولا تضيع، وحين يصل الوصف الحقيقي يحدث العضو نفسه في مكانه فتصح التقارير التاريخية تلقائيًا. بديله ربط الحقيقة بصف مجهول عام يفقد هوية المنتج ويصعب إصلاحه لاحقًا. العضو المستنتج يحفظ الهوية وينتظر الوصف.",
      "إعادة الملء (Backfill) إعادة تحميل نافذة تاريخية محددة بعد إصلاح قاعدة أو وصول متأخرات: احذف نافذة الفترة من الهدف وأعد بناءها من الخام المحفوظ، بترتيب أبعاد ثم حقائق وفحوص مطابقة، فتكون آمنة الإعادة. إعادة البيان (Restatement) إعلان رسمي أن رقمًا منشورًا تغير: سببه وأثره وفترته، بموافقة مالك مالي إن كان رقم إغلاق. مهندس يصحح الماضي بصمت يربح دقة ويخسر ثقة؛ ومهندس يعلن التصحيح بحوكمة يربح الاثنتين.",
    ],
    explanationEn: [
      "Late-arriving data takes three forms: a late fact arriving after its period closed, like a return recorded a month later; a late dimension, where a new product's facts arrive before its full description; and a historical correction amending an old value, like a retroactively agreed price. Ignoring them makes the warehouse quietly lying; accepting them without governance makes published numbers change silently and managers lose trust. The solution is disciplined acceptance: lookback windows in incremental loading, and a period-close policy declaring when numbers freeze and when they restate.",
      "An inferred member is a temporary dimension row created when a fact arrives with a natural key lacking description yet: a new product sold before its category was registered. It is created with a surrogate key and temporary unknown description so the fact joins and is not lost; when real description arrives, the same member updates in place and historical reports correct automatically. The alternative, joining the fact to a generic unknown row, loses product identity and is hard to repair later. The inferred member preserves identity and awaits description.",
      "A backfill reloads a bounded historical window after a rule fix or late arrivals: delete the period window from the target and rebuild it from preserved raw, dimensions then facts with reconciliation checks, making it rerun-safe. Restatement is the formal announcement that a published number changed: its cause, impact, and period, with finance-owner approval if it is a closing number. An engineer silently correcting the past gains accuracy and loses trust; one announcing correction with governance gains both.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: عضو مستنتج ينقذ حقيقة منتج جديد",
          en: "Easy example: inferred member rescues a new-product fact",
        },
        paragraphs: {
          ar: [
            "(1) بيع منتج طبيعي 99 لا بُعد له بعد. (2) ننشئ عضوًا مستنتجًا بمفتاح بديل ووصف مؤقت فترتبط الحقيقة. (3) يصل الوصف الحقيقي فيحدث العضو نفسه فتظهر مبيعاته بفئتها الصحيحة تاريخيًا. الهوية محفوظة من أول لحظة، والوصف اكتمل لاحقًا.",
            "راقب أعضاء مستنتجة عالقة بفحص جودة: عضو بلا وصف بعد أسبوع مشكلة مصدر لا حالة طبيعية دائمة.",
          ],
          en: [
            "(1) A sale of natural product 99 with no dimension yet. (2) Create an inferred member with surrogate key and temporary description so the fact joins. (3) Real description arrives and updates the same member, so its sales appear under the correct category historically. Identity preserved from the first moment; description completed later.",
            "Monitor stuck inferred members with a quality check: a member description-less after a week is a source problem, not a permanent natural state.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- عضو مستنتج: هوية محفوظة ووصف يكتمل لاحقًا\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  product_name TEXT, category TEXT, is_inferred INTEGER);\nINSERT INTO dim_product VALUES (1,10,'Keyboard','Electronics',0);\nCREATE TABLE fact_sales (product_natural_key INTEGER, product_key INTEGER, amount REAL);\n-- حقيقة منتج 99 بلا بُعد: إنشاء عضو مستنتج وربطها به\nINSERT INTO dim_product VALUES (2,99,'Unknown (inferred)','Unknown',1);\nINSERT INTO fact_sales VALUES (99,2,300),(10,1,800);\n-- وصول الوصف الحقيقي: تحديث العضو نفسه في مكانه\nUPDATE dim_product SET product_name='Webcam', category='Electronics', is_inferred=0\nWHERE natural_key=99;\nSELECT p.category, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category;",
          explanation: {
            ar: "إلكترونيات 1100 تشمل بيع المنتج الجديد 300 بفئته الصحيحة بعد اكتمال وصفه، بلا فقد ولا إعادة تحميل حقائق.",
            en: "Electronics 1100 includes the new product's 300 sale under its correct category after description completion, with no loss or fact reload.",
          },
          expectedOutput: "Electronics | 1100",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عضو مستنتج عالق إنذار مصدر",
            en: "Tip: a stuck inferred member is a source alarm",
          },
          body: {
            ar: "فحص أسبوعي للأعضاء المستنتجة بلا وصف يحول تأخر مصدر صامت إلى مهمة مالك واضحة.",
            en: "A weekly check for description-less inferred members turns silent source delay into a clear owner task.",
          },
        },
      },
      {
        title: {
          ar: "إعادة ملء نافذة: حذف وإعادة بناء من الخام",
          en: "Backfilling a window: delete and rebuild from raw",
        },
        paragraphs: {
          ar: [
            "اكتشفنا قاعدة خصم خاطئة في يناير. إعادة الملء: احذف حقائق يناير من الهدف، أعد بناءها من خام التجهيز المحفوظ بالقاعدة المصححة، طابق المجموع، وأعلن إعادة بيان إن كان يناير منشورًا. نافذة محدودة لا إعادة بناء مستودع كامل، وخام محفوظ يجعلها ممكنة أصلًا.",
            "بلا خام محفوظ في التجهيز، إعادة الملء مستحيلة أو تخمينية؛ حفظ الخام قرار مستقبلي لا ترف تخزين.",
          ],
          en: [
            "We discovered a wrong discount rule in January. Backfill: delete January facts from the target, rebuild them from preserved staging raw with the corrected rule, reconcile totals, and announce restatement if January was published. A bounded window, not a whole-warehouse rebuild, and preserved raw makes it possible at all.",
            "Without preserved staging raw, backfill is impossible or guesswork; keeping raw is a future decision, not storage luxury.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- إعادة ملء يناير من الخام بقاعدة مصححة، آمنة الإعادة\nCREATE TABLE stg_sales_raw (sale_id INTEGER, sale_month TEXT, amount REAL, discount REAL);\nINSERT INTO stg_sales_raw VALUES (1,'2026-01',100,10),(2,'2026-01',200,20),(3,'2026-02',500,50);\nCREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, sale_month TEXT, net_amount REAL);\nINSERT INTO fact_sales SELECT sale_id, sale_month, amount FROM stg_sales_raw;  -- بناء أول خاطئ بلا خصم\nDELETE FROM fact_sales WHERE sale_month='2026-01';\nINSERT INTO fact_sales SELECT sale_id, sale_month, amount-discount\nFROM stg_sales_raw WHERE sale_month='2026-01';\nSELECT sale_month, SUM(net_amount) AS revenue FROM fact_sales GROUP BY sale_month ORDER BY sale_month;",
          explanation: {
            ar: "يناير المصحح 270 بعد الخصم بدل 300، وفبراير 500 كما كان. نافذة واحدة أصلحت بلا مساس بباقي التاريخ.",
            en: "Corrected January 270 after discount instead of 300; February 500 unchanged. One window fixed without touching the rest of history.",
          },
          expectedOutput: "2026-01 | 270\n2026-02 | 500",
        },
        table: {
          title: {
            ar: "قرار: صورة التأخر وعلاجها",
            en: "Decision: lateness form and its treatment",
          },
          headers: {
            ar: ["الصورة", "العلاج", "حوكمة"],
            en: ["Form", "Treatment", "Governance"],
          },
          rows: [
            {
              cellsAr: [
                "حقيقة بعد إغلاق شهرها",
                "نافذة إعادة نظر وقبول منضبط",
                "إعادة بيان إن كان منشورًا",
              ],
              cellsEn: [
                "Fact after its month closed",
                "Lookback window, disciplined acceptance",
                "Restatement if published",
              ],
            },
            {
              cellsAr: [
                "بُعد بعد حقائقه",
                "عضو مستنتج يكتمل لاحقًا",
                "فحص أعضاء عالقة أسبوعيًا",
              ],
              cellsEn: [
                "Dimension after its facts",
                "Inferred member completed later",
                "Weekly stuck-member check",
              ],
            },
            {
              cellsAr: [
                "تصحيح قيمة تاريخية",
                "إعادة ملء نافذة من الخام",
                "موافقة مالك وإعلان أثر",
              ],
              cellsEn: [
                "Historical value correction",
                "Window backfill from raw",
                "Owner approval and impact announcement",
              ],
            },
            {
              cellsAr: [
                "تأخر دائم من مصدر",
                "إصلاح مصدر واتفاق حداثة",
                "تصعيد لمالك مصدر لا ترقيع مستودع",
              ],
              cellsEn: [
                "Permanent source lateness",
                "Fix source, freshness agreement",
                "Escalate to source owner, not warehouse patching",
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
          ar: "خطأ: رفض كل متأخر حماية لرقم منشور",
          en: "Mistake: rejecting all late data to protect a published number",
        },
        body: {
          ar: "مستودع مجمد كاذب بهدوء؛ قبول منضبط وإعادة بيان معلنة أصدق.",
          en: "A frozen quietly lying warehouse; disciplined acceptance with announced restatement is honester.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تصحيح ماضٍ منشور بصمت",
          en: "Mistake: silently correcting published past",
        },
        body: {
          ar: "دقة تربح وثقة تخسر؛ أعلن سببًا وأثرًا وفترة بموافقة مالك.",
          en: "Accuracy gained, trust lost; announce cause, impact, period with owner approval.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رمي الخام بعد التحميل",
          en: "Mistake: discarding raw after loading",
        },
        body: {
          ar: "إعادة ملء مستحيلة عند أول قاعدة خاطئة؛ الخام المحفوظ تأمين مستقبلي.",
          en: "Backfill impossible at the first wrong rule; preserved raw is future insurance.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سياسة إغلاق فترة",
          en: "Exercise: period-close policy",
        },
        prompt: {
          ar: "اكتب سياسة إغلاق شهر: متى يقبل متأخر، متى يجمد الرقم، عتبة إعادة بيان، ومالك قرار كل. طبقها على مرتجع وصل بعد الإغلاق بيوم وبعد ربع.",
          en: "Write a month-close policy: when late data is accepted, when numbers freeze, restatement threshold, and decision owner each. Apply it to a return arriving a day after close and a quarter after.",
        },
        requirements: {
          ar: [
            "سياسة بعتبات ومالكين صريحين.",
            "تطبيقان مختلفان مبرران بالسياسة.",
          ],
          en: [
            "Policy with explicit thresholds and owners.",
            "Two different applications justified by the policy.",
          ],
        },
        hint: {
          ar: "يوم بعد إغلاق غير ربع بعده في أثر وثقة.",
          en: "A day after close differs from a quarter after in impact and trust.",
        },
        solution: {
          language: "sql",
          code: "-- قبول متأخر حتى 5 أيام بعد إغلاق بلا إعادة بيان إن أثره دون عتبة\n-- بعد تجميد ربعي: إعادة بيان معلنة بموافقة مالك مالي فقط\n-- مرتجع بعد يوم: قبول وتحديث | بعد ربع: إعادة بيان أو فترة حالية بتوثيق\nSELECT 'close policy written' AS done;",
          explanation: {
            ar: "سياسة مكتوبة قبل الأزمة تمنع قرارات مرتجلة تحت ضغط اجتماع.",
            en: "A policy written before crisis prevents improvised decisions under meeting pressure.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إعادة ملء آمنة مكررة",
          en: "Exercise: repeated safe backfill",
        },
        prompt: {
          ar: "نفذ إعادة ملء يناير من مثال الدرس مرتين متتاليتين وأثبت تطابق المجموع، واشرح خاصية idempotency المحققة.",
          en: "Execute January's backfill from the lesson example twice in a row, prove identical totals, and explain the idempotency achieved.",
        },
        requirements: {
          ar: [
            "تشغيلان ومجموعان متطابقان موثقان.",
            "تعليل حذف النافذة كآلية أمان.",
          ],
          en: [
            "Two runs with documented identical totals.",
            "Reasoning on window delete as the safety mechanism.",
          ],
        },
        hint: {
          ar: "حذف النافذة قبل إدراجها يجعل التكرار بلا أثر.",
          en: "Deleting the window before inserting makes repetition effectless.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE stg (sale_id INTEGER, sale_month TEXT, net REAL);\nINSERT INTO stg VALUES (1,'2026-01',90),(2,'2026-01',180);\nCREATE TABLE fact_sales (sale_id INTEGER PRIMARY KEY, sale_month TEXT, net REAL);\nDELETE FROM fact_sales WHERE sale_month='2026-01';\nINSERT INTO fact_sales SELECT * FROM stg WHERE sale_month='2026-01';\nDELETE FROM fact_sales WHERE sale_month='2026-01';\nINSERT INTO fact_sales SELECT * FROM stg WHERE sale_month='2026-01';\nSELECT COUNT(*) AS rows_count, SUM(net) AS total FROM fact_sales;",
          explanation: {
            ar: "صفان بمجموع 270 بعد تشغيلين؛ حذف النافذة يجعل إعادة الملء آمنة التكرار.",
            en: "Two rows totaling 270 after two runs; window delete makes backfill safely repeatable.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متأخر حقيقة وبُعد وتصحيح صور ثلاث بعلاجات مختلفة.",
      "عضو مستنتج يحفظ هوية حقيقة بلا وصف حتى يكتمل.",
      "إعادة ملء نافذة من خام محفوظ آمنة الإعادة.",
      "إعادة بيان معلنة تحفظ الثقة مع الدقة.",
      "سياسة إغلاق مكتوبة قبل أزمة أرقام منشورة.",
    ],
    takeawaysEn: [
      "Late fact, dimension, and correction are three forms with different treatments.",
      "Inferred members preserve identity of description-less facts until completion.",
      "Window backfill from preserved raw is rerun-safe.",
      "Announced restatement preserves trust with accuracy.",
      "A written close policy before a published-numbers crisis.",
    ],
    glossary: [
      {
        term: "بيانات متأخرة (Late-Arriving Data)",
        definition: {
          ar: "حقائق أو أبعاد أو تصحيحات تصل بعد فترتها المتوقعة.",
          en: "Facts, dimensions, or corrections arriving after their expected period.",
        },
      },
      {
        term: "عضو مستنتج (Inferred Member)",
        definition: {
          ar: "صف بُعد مؤقت بهوية محفوظة ووصف يكتمل لاحقًا.",
          en: "A temporary dimension row with preserved identity and later-completed description.",
        },
      },
      {
        term: "إعادة الملء (Backfill)",
        definition: {
          ar: "إعادة تحميل نافذة تاريخية من الخام بعد إصلاح أو تأخر.",
          en: "Reloading a historical window from raw after a fix or lateness.",
        },
      },
      {
        term: "إعادة البيان (Restatement)",
        definition: {
          ar: "إعلان رسمي بتغير رقم منشور وسببه وأثره وفترته.",
          en: "Formal announcement of a published number's change, cause, impact, period.",
        },
      },
      {
        term: "نافذة إعادة النظر (Lookback Window)",
        definition: {
          ar: "مدى ماضٍ يعاد فحصه في كل تحميل لالتقاط المتأخر.",
          en: "A past range rescanned each load to catch late arrivals.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- عضو مستنتج: هوية محفوظة ووصف يكتمل لاحقًا\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  product_name TEXT, category TEXT, is_inferred INTEGER);\nINSERT INTO dim_product VALUES (1,10,'Keyboard','Electronics',0);\nCREATE TABLE fact_sales (product_natural_key INTEGER, product_key INTEGER, amount REAL);\n-- حقيقة منتج 99 بلا بُعد: إنشاء عضو مستنتج وربطها به\nINSERT INTO dim_product VALUES (2,99,'Unknown (inferred)','Unknown',1);\nINSERT INTO fact_sales VALUES (99,2,300),(10,1,800);\n-- وصول الوصف الحقيقي: تحديث العضو نفسه في مكانه\nUPDATE dim_product SET product_name='Webcam', category='Electronics', is_inferred=0\nWHERE natural_key=99;\nSELECT p.category, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category;",
    quiz: [
      {
        questionAr: "حقيقة منتج جديد بلا وصف بُعد بعد. الحل؟",
        questionEn:
          "New-product fact with no dimension description yet. Solution?",
        optionsAr: [
          "حذف الحقيقة",
          "عضو مستنتج بهوية محفوظة يكتمل وصفه لاحقًا",
          "ربطها بمنتج آخر",
          "إيقاف التحميل شهرًا",
        ],
        optionsEn: [
          "Deleting the fact",
          "Inferred member with preserved identity, description completed later",
          "Joining it to another product",
          "Halting loads for a month",
        ],
        answer: 1,
        explanationAr: "الهوية تحفظ الآن والوصف يكتمل عند وصوله.",
        explanationEn:
          "Identity preserved now; description completes on arrival.",
      },
      {
        questionAr: "رقم ربع منشور تغير بتصحيح تاريخي. الإجراء؟",
        questionEn:
          "A published quarter number changed by historical correction. Procedure?",
        optionsAr: [
          "تصحيح صامت في الجدول، دون حاجة لتوثيق أو فحص",
          "إنكار التغيير",
          "حذف الربع",
          "إعادة بيان معلنة بسبب وأثر وموافقة مالك",
        ],
        optionsEn: [
          "Silent table correction, with no documentation or checks, assuming the source never changes",
          "Denying the change",
          "Deleting the quarter",
          "Announced restatement with cause, impact, owner approval",
        ],
        answer: 3,
        explanationAr: "الدقة مع إعلان تحفظ الثقة؛ الصمت يهدمها.",
        explanationEn:
          "Accuracy with announcement preserves trust; silence destroys it.",
      },
      {
        questionAr: "إعادة ملء نافذة آمنة التكرار تعتمد؟",
        questionEn: "Rerun-safe window backfill relies on?",
        optionsAr: [
          "حذف النافذة وإعادة بنائها من خام محفوظ",
          "إدراج فوق الموجود، اعتمادًا على ذاكرة الفريق الحالي",
          "ذاكرة المهندس",
          "حظ التشغيل",
        ],
        optionsEn: [
          "Deleting the window and rebuilding from preserved raw",
          "Inserting over existing, relying on the current team's memory",
          "Engineer memory",
          "Run luck",
        ],
        answer: 0,
        explanationAr: "حذف وإعادة بناء يجعلان التكرار بلا مضاعفة.",
        explanationEn: "Delete and rebuild make repetition non-doubling.",
      },
      {
        questionAr: "بلا خام تجهيز محفوظ، إعادة ملء بعد قاعدة خاطئة؟",
        questionEn:
          "With no preserved staging raw, backfill after a wrong rule?",
        optionsAr: [
          "سهلة دائمًا",
          "تتم من اللوحات",
          "مستحيلة أو تخمينية بلا مصدر حقيقة",
          "لا تحتاج بيانات، وهو خيار شائع عند ضغط الوقت",
        ],
        optionsEn: [
          "Always easy",
          "Done from dashboards, a common choice under time pressure",
          "Impossible or guesswork with no source of truth",
          "Needs no data",
        ],
        answer: 2,
        explanationAr: "الخام المحفوظ تأمين إعادة البناء المستقبلي.",
        explanationEn: "Preserved raw is future rebuild insurance.",
      },
    ],
  },
  {
    slug: "dbt-and-modern-warehouse-tools",
    titleAr:
      "dbt والمنصات الحديثة (dbt & Modern Warehouses): نماذج واختبارات وسلالة بيانات",
    titleEn: "dbt and Modern Warehouses: Models, Tests, and Data Lineage",
    summaryAr:
      "تجميع خيوط الكورس في منظومة حديثة: dbt يحول SQL إلى نماذج (Models) مختبرة موثقة بسلالة بيانات (Lineage)، ولقطات SCD2، وطبقة دلالية، فوق DuckDB محليًا أو Snowflake وBigQuery سحابيًا. مقارنة منصات عملية بلا تعصب، واختيار بحسب حجم وكلفة وفريق.",
    summaryEn:
      "Gathering the course threads into a modern stack: dbt turns SQL into tested, documented models with data lineage, SCD2 snapshots, and a semantic layer, over local DuckDB or cloud Snowflake and BigQuery. A practical platform comparison without tribalism, choosing by volume, cost, and team.",
    duration: "90 دقيقة",
    source: "https://docs.getdbt.com/docs/introduction",
    prerequisitesAr: [
      "الكورس كله حتى الآن: نجمة وSCD وتحميل وجودة ومقاييس.",
      "فكرة Git وملفات نصية مراجعة ككود.",
    ],
    prerequisitesEn: [
      "The whole course so far: star, SCD, loading, quality, metrics.",
      "The idea of Git and reviewed text files as code.",
    ],
    objectivesAr: [
      "شرح نموذج dbt ومرجعيته ref وسلالة البيانات الناتجة.",
      "ربط مفاهيم الكورس بأدوات dbt: لقطات واختبارات وطبقة دلالية وتزايدي.",
      "مقارنة DuckDB وSnowflake وBigQuery حجمًا وكلفة وتشغيلًا.",
      "اختيار منظومة لسيناريو حجم وفريق وميزانية مع تبرير.",
    ],
    objectivesEn: [
      "Explain a dbt model, its ref, and resulting data lineage.",
      "Map course concepts to dbt tools: snapshots, tests, semantic layer, incremental.",
      "Compare DuckDB, Snowflake, and BigQuery by volume, cost, and operations.",
      "Choose a stack for a volume, team, and budget scenario with justification.",
    ],
    explanationAr: [
      "dbt أداة تحويل (Transformation) داخل المستودع على نمط ELT: كل نموذج (Model) ملف SQL بعبارة SELECT واحدة تعرف جدولًا أو عرضًا، ومرجعية ref تشير لنماذج أخرى فيبني dbt رسم اعتماديات (DAG) وسلالة بيانات (Data Lineage) تري من أين جاء كل رقم، ويبني بالترتيب الصحيح. مع النماذج تعلن اختبارات جودة ووصف أعمدة في YAML، ولقطات (Snapshots) تؤتمت SCD2، ونماذج تزايدية بعلامة وحذف نافذة أو دمج، وطبقة دلالية بمقاييس. كل ذلك كود نصي في Git يراجع ويختبر وينشر كبرمجيات، وهو جوهر هندسة التحليلات (Analytics Engineering).",
      "المنصات تحت dbt: DuckDB محرك عمودي محلي مجاني في ملف واحد، ممتاز تعلمًا ونماذج أولية وبيانات متوسطة على حاسوب واحد. Snowflake مستودع سحابي بفصل تخزين عن حوسبة ومستودعات افتراضية (Virtual Warehouses) بأحجام، قوي مشاركة وحوكمة مؤسسية، يدفع بحسب حوسبة وتخزين. BigQuery مستودع Google بلا خوادم (Serverless) يدفع غالبًا بحسب بايتات ممسوحة أو سعة، قوي تكاملًا مع منظومة Google وتقسيم وتجميع صريحين. مفاهيم نجمتك وSCD وجودتك تنتقل بينها؛ تختلف اللهجات والكلفة والتشغيل لا المعنى.",
      "اختيار المنظومة قرار حجم وكلفة وفريق لا موضة: فريق صغير وبيانات متوسطة يبدأ DuckDB وdbt محليًا أو سحابة خفيفة بلا فاتورة مفاجئة، وشركة ببيانات ضخمة ومستخدمين متزامنين وحوكمة صارمة تبرر Snowflake أو BigQuery. اسأل: كم بايتًا يمسح سؤال نموذجي؟ كم مستخدمًا متزامنًا؟ ما متطلبات أمن وإقامة بيانات؟ ما مهارات الفريق؟ وثّق القرار ومقايضاته وخطط خروج، لأن نقل نماذج dbt بين منصات أسهل بكثير من نقل منطق مبعثر في لوحات.",
    ],
    explanationEn: [
      "dbt is a transformation tool inside the warehouse in ELT style: each model is a SQL file with one SELECT defining a table or view, and ref references other models so dbt builds a dependency graph (DAG) and data lineage showing where every number came from, building in correct order. With models you declare quality tests and column descriptions in YAML, snapshots automating SCD2, incremental models with watermark and window delete or merge, and a semantic layer of metrics. All of it is text code in Git, reviewed, tested, and deployed like software — the essence of analytics engineering.",
      "Platforms under dbt: DuckDB is a free local columnar engine in one file, excellent for learning, prototypes, and medium data on one computer. Snowflake is a cloud warehouse separating storage from compute with sized virtual warehouses, strong in sharing and enterprise governance, paid by compute and storage. BigQuery is Google's serverless warehouse, usually paid by scanned bytes or capacity, strong in Google ecosystem integration and explicit partitioning and clustering. Your star, SCD, and quality concepts transfer among them; dialects, cost, and operations differ, not meaning.",
      "Stack choice is a volume, cost, and team decision, not fashion: a small team with medium data starts DuckDB and dbt locally or light cloud with no surprise bill; a company with huge data, concurrent users, and strict governance justifies Snowflake or BigQuery. Ask: how many bytes does a typical question scan? How many concurrent users? What security and data-residency requirements? What team skills? Document the decision, its trades, and an exit plan, because moving dbt models between platforms is far easier than moving logic scattered in dashboards.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: نموذج dbt بمرجعية واختبار معلن",
          en: "Easy example: a dbt model with ref and declared test",
        },
        paragraphs: {
          ar: [
            "(1) نموذج تجهيز يقرأ مصدرًا. (2) نموذج سوق يراجع التجهيز بـref فيعرف dbt ترتيب البناء والسلالة. (3) اختبار unique وnot_null معلن في YAML بجانب النموذج. الكود هنا SQL وYAML توضيحيان؛ تشغيل dbt الفعلي يولد جداول وفحوصًا وسلالة مرئية.",
            "لاحظ أن منطق التحويل كله SQL مقروء مراجع في Git، لا نقرات مخفية في أداة رسومية.",
          ],
          en: [
            "(1) A staging model reads a source. (2) A mart model references staging via ref so dbt knows build order and lineage. (3) unique and not_null tests declared in YAML beside the model. Code here is illustrative SQL and YAML; real dbt runs generate tables, checks, and visible lineage.",
            "Notice all transformation logic is readable SQL reviewed in Git, not hidden clicks in a graphical tool.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نموذج dbt توضيحي: mart_sales_by_category.sql\n-- {{ ref('stg_sales') }} مرجعية يبني dbt منها السلالة والترتيب\nCREATE TABLE stg_sales (category TEXT, status TEXT, amount REAL);\nINSERT INTO stg_sales VALUES ('Electronics','paid',800),('Electronics','paid',200),('Stationery','paid',500);\nCREATE TABLE mart_sales_by_category AS\nSELECT category, SUM(amount) AS revenue FROM stg_sales\nWHERE status='paid' GROUP BY category;\nSELECT * FROM mart_sales_by_category ORDER BY revenue DESC;",
          explanation: {
            ar: "سوق فئة بإيراد إلكترونيات 1000 وقرطاسية 500؛ في dbt يبنى بعد تجهيزه تلقائيًا بترتيب السلالة وتعمل اختباراته المعلنة.",
            en: "Category mart with Electronics revenue 1000 and Stationery 500; in dbt it builds after its staging automatically in lineage order and its declared tests run.",
          },
          expectedOutput: "Electronics | 1000\nStationery | 500",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: منطق في كود مراجع لا في لوحات",
            en: "Tip: logic in reviewed code, not in dashboards",
          },
          body: {
            ar: "صيغة داخل لوحة واحدة تموت معها وتتنازع مع غيرها؛ نموذج dbt مراجع مختبر مصدر كل اللوحات.",
            en: "A formula inside one dashboard dies with it and disputes others; a reviewed tested dbt model sources all dashboards.",
          },
        },
      },
      {
        title: {
          ar: "سلالة البيانات: من أين جاء هذا الرقم؟",
          en: "Data lineage: where did this number come from?",
        },
        paragraphs: {
          ar: [
            "سلالة البيانات رسم اعتماديات من مصدر خام إلى تجهيز إلى قلب إلى سوق إلى مقياس إلى لوحة. عند رقم مشبوه تتبع السلالة للخلف حتى المصدر أو القاعدة الخاطئة، وعند تغيير عمود مصدر ترى كل ما يتأثر قبل كسره. نمثلها جدول اعتماديات ونستعلم أثر تغيير تجهيز المبيعات.",
            "سلالة بلا اختبارات خريطة بلا حراس، واختبارات بلا سلالة حراس بلا خريطة؛ المنظومة الناضجة تجمعهما.",
          ],
          en: [
            "Data lineage is a dependency graph from raw source to staging to core to mart to metric to dashboard. At a suspicious number you trace lineage backward to the source or wrong rule; when a source column changes you see everything affected before breaking it. We represent it as a dependency table and query the impact of changing sales staging.",
            "Lineage without tests is a map without guards; tests without lineage are guards without a map; a mature stack combines both.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- سلالة بيانات جدول اعتماديات: أثر تغيير تجهيز المبيعات\nCREATE TABLE lineage (upstream TEXT, downstream TEXT);\nINSERT INTO lineage VALUES\n ('raw_orders','stg_sales'),('stg_sales','core_sales'),\n ('core_sales','mart_sales'),('mart_sales','metric_revenue'),\n ('metric_revenue','dashboard_exec'),('raw_customers','dim_customer'),\n ('dim_customer','mart_sales');\nSELECT downstream FROM lineage WHERE upstream='stg_sales'\nUNION SELECT downstream FROM lineage WHERE upstream='core_sales'\nUNION SELECT downstream FROM lineage WHERE upstream='mart_sales';",
          explanation: {
            ar: "تغيير تجهيز المبيعات يؤثر قلبًا وسوقًا ومقياس إيراد؛ أثر مرئي قبل التنفيذ لا مفاجأة بعده.",
            en: "Changing sales staging affects core, mart, and revenue metric; impact visible before execution, not a surprise after.",
          },
          expectedOutput: "core_sales\nmart_sales\nmetric_revenue",
        },
        table: {
          title: {
            ar: "قرار: منصة بحسب حجم وفريق وكلفة",
            en: "Decision: platform by volume, team, and cost",
          },
          headers: {
            ar: ["السيناريو", "المنصة", "لماذا"],
            en: ["Scenario", "Platform", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تعلم ونموذج أولي وبيانات متوسطة",
                "DuckDB محلي مع dbt",
                "مجاني سريع بلا فاتورة سحابة",
              ],
              cellsEn: [
                "Learning, prototype, medium data",
                "Local DuckDB with dbt",
                "Free and fast, no cloud bill",
              ],
            },
            {
              cellsAr: [
                "مؤسسة ضخمة وحوكمة ومشاركة بيانات",
                "Snowflake مع dbt",
                "فصل حوسبة وتخزين وحوكمة ناضجة",
              ],
              cellsEn: [
                "Huge enterprise, governance, data sharing",
                "Snowflake with dbt",
                "Compute-storage separation, mature governance",
              ],
            },
            {
              cellsAr: [
                "منظومة Google ومسح متغير الحجم",
                "BigQuery مع dbt",
                "بلا خوادم ودفع بحسب مسح أو سعة",
              ],
              cellsEn: [
                "Google ecosystem, variable scan volume",
                "BigQuery with dbt",
                "Serverless, pay by scan or capacity",
              ],
            },
            {
              cellsAr: [
                "فريق صغير بلا مهارات سحابة بعد",
                "DuckDB ثم ترحيل نماذج dbt لاحقًا",
                "منطق كود ينتقل أسهل من لوحات مبعثرة",
              ],
              cellsEn: [
                "Small team, no cloud skills yet",
                "DuckDB, migrate dbt models later",
                "Code logic transfers easier than scattered dashboards",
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
          ar: "خطأ: منطق تحويل مبعثر في لوحات",
          en: "Mistake: transformation logic scattered in dashboards",
        },
        body: {
          ar: "تعريفات متنازعة بلا سلالة ولا اختبار؛ نماذج كود مراجعة مصدر واحد.",
          en: "Disputed definitions with no lineage or tests; reviewed code models are one source.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: منصة سحابية ضخمة لبيانات صغيرة",
          en: "Mistake: huge cloud platform for small data",
        },
        body: {
          ar: "فاتورة وتعقيد بلا عائد؛ DuckDB محلي يكفي حتى يثبت الحجم عكس ذلك.",
          en: "Bill and complexity without return; local DuckDB suffices until volume proves otherwise.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلالة بلا اختبارات أو العكس",
          en: "Mistake: lineage without tests or vice versa",
        },
        body: {
          ar: "خريطة بلا حراس أو حراس بلا خريطة؛ اجمعهما في منظومة واحدة.",
          en: "Map without guards or guards without map; combine both in one stack.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خريطة مفاهيم الكورس إلى dbt",
          en: "Exercise: map course concepts to dbt",
        },
        prompt: {
          ar: "اربط كل مفهوم بأداة dbt: SCD2، فحوص جودة، تحميل تزايدي، مقاييس دلالية، سلالة، توثيق أعمدة. واذكر ما لا يفعله dbt وحده.",
          en: "Map each concept to a dbt tool: SCD2, quality tests, incremental loading, semantic metrics, lineage, column documentation. State what dbt alone does not do.",
        },
        requirements: {
          ar: [
            "ربط كامل بستة مفاهيم.",
            "حدود dbt صريحة: استخراج وتحميل خام مثلًا.",
          ],
          en: [
            "Complete mapping of six concepts.",
            "Explicit dbt limits: extraction and raw loading, for example.",
          ],
        },
        hint: {
          ar: "dbt يحول داخل المستودع؛ الاستخراج أدوات أخرى.",
          en: "dbt transforms inside the warehouse; extraction is other tools.",
        },
        solution: {
          language: "sql",
          code: "-- SCD2: snapshots | جودة: data tests | تزايدي: incremental models\n-- مقاييس: semantic layer | سلالة: ref وDAG | توثيق: YAML descriptions\n-- لا يفعله وحده: استخراج من مصادر وتحميل خام وجدولة شاملة\nSELECT 'concepts mapped' AS done;",
          explanation: {
            ar: "dbt قلب التحويل والاختبار والتوثيق، حوله استخراج وجدولة وعرض.",
            en: "dbt is the transformation, testing, and documentation core, surrounded by extraction, scheduling, and presentation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اختيار منصة مبرر",
          en: "Exercise: justified platform choice",
        },
        prompt: {
          ar: "اختر منظومة لثلاثة سيناريوهات وبرر بحجم وكلفة وفريق: متجر ناشئ، بنك مؤسسي، جامعة بحثية بمنظومة Google. وثّق مقايضة وخط خروج لكل.",
          en: "Choose a stack for three scenarios justified by volume, cost, and team: startup store, enterprise bank, research university in Google ecosystem. Document a trade and exit plan each.",
        },
        requirements: {
          ar: [
            "اختيار وتبرير ومقايضة لكل سيناريو.",
            "خط خروج بنقل نماذج dbt مذكور.",
          ],
          en: [
            "Choice, justification, and trade per scenario.",
            "Exit plan via dbt model migration mentioned.",
          ],
        },
        hint: {
          ar: "ابدأ بأصغر كافٍ واصعد بدليل حجم وحوكمة.",
          en: "Start smallest sufficient; climb with volume and governance evidence.",
        },
        solution: {
          language: "sql",
          code: "-- ناشئ: DuckDB وdbt محلي، خروج بنقل نماذج لسحابة عند نمو حجم\n-- بنك: Snowflake وdbt بحوكمة مؤسسية، مقايضة كلفة حوسبة\n-- جامعة Google: BigQuery وdbt، مقايضة دفع مسح يحتاج تقسيمًا منضبطًا\nSELECT 'stacks chosen' AS done;",
          explanation: {
            ar: "اختيار موثق بمقايضات وخروج قرار هندسي لا تعصب منصة.",
            en: "A documented choice with trades and exit is engineering, not platform tribalism.",
          },
        },
      },
    ],
    takeawaysAr: [
      "dbt نماذج SQL بمرجعية وسلالة واختبارات وتوثيق في Git.",
      "لقطات SCD2 وتزايدي وطبقة دلالية مفاهيم كورس بأدوات.",
      "DuckDB محلي مجاني، وSnowflake وBigQuery سحابة بحوكمة وحجم.",
      "اختر بحجم وكلفة وفريق ووثق مقايضة وخروجًا.",
      "منطق كود مراجع ينتقل؛ منطق لوحات مبعثر يموت.",
    ],
    takeawaysEn: [
      "dbt is SQL models with ref, lineage, tests, and documentation in Git.",
      "SCD2 snapshots, incremental, and semantic layer are course concepts as tools.",
      "DuckDB is free local; Snowflake and BigQuery are cloud governance and scale.",
      "Choose by volume, cost, and team; document trade and exit.",
      "Reviewed code logic transfers; scattered dashboard logic dies.",
    ],
    glossary: [
      {
        term: "نموذج dbt (dbt Model)",
        definition: {
          ar: "ملف SQL بعبارة SELECT تعرف جدولًا أو عرضًا مختبرًا موثقًا.",
          en: "A SQL file with one SELECT defining a tested documented table or view.",
        },
      },
      {
        term: "سلالة البيانات (Data Lineage)",
        definition: {
          ar: "رسم اعتماديات من مصدر إلى لوحة يري أصل كل رقم وأثر تغييره.",
          en: "A dependency graph from source to dashboard showing each number's origin and change impact.",
        },
      },
      {
        term: "هندسة التحليلات (Analytics Engineering)",
        definition: {
          ar: "بناء نماذج تحليل كبرمجيات: كود واختبار وتوثيق ومراجعة.",
          en: "Building analytical models like software: code, tests, documentation, review.",
        },
      },
      {
        term: "مستودع افتراضي (Virtual Warehouse)",
        definition: {
          ar: "حوسبة Snowflake منفصلة عن التخزين بأحجام قابلة للضبط.",
          en: "Snowflake compute separated from storage in adjustable sizes.",
        },
      },
      {
        term: "بلا خوادم (Serverless)",
        definition: {
          ar: "منصة تدير الحوسبة تلقائيًا كـBigQuery بلا خوادم تديرها.",
          en: "A platform managing compute automatically like BigQuery, no servers you manage.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- نموذج dbt توضيحي: mart_sales_by_category.sql\n-- {{ ref('stg_sales') }} مرجعية يبني dbt منها السلالة والترتيب\nCREATE TABLE stg_sales (category TEXT, status TEXT, amount REAL);\nINSERT INTO stg_sales VALUES ('Electronics','paid',800),('Electronics','paid',200),('Stationery','paid',500);\nCREATE TABLE mart_sales_by_category AS\nSELECT category, SUM(amount) AS revenue FROM stg_sales\nWHERE status='paid' GROUP BY category;\nSELECT * FROM mart_sales_by_category ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr: "مرجعية ref في dbt تمنحك ماذا؟",
        questionEn: "What does dbt ref give you?",
        optionsAr: [
          "ألوان لوحات أجمل",
          "حذف اختبارات الجودة",
          "رسم اعتماديات وسلالة وترتيب بناء صحيح",
          "استخراجًا من كل المصادر، ما لم يتغير حجم العمل مستقبلًا",
        ],
        optionsEn: [
          "Prettier dashboard colors",
          "Deleting quality tests",
          "Dependency graph, lineage, and correct build order",
          "Extraction from all sources, unless workload changes later",
        ],
        answer: 2,
        explanationAr: "السلالة والترتيب ثمرة إعلان الاعتماديات.",
        explanationEn:
          "Lineage and order are the fruit of declared dependencies.",
      },
      {
        questionAr: "فريق صغير وبيانات متوسطة وتعلم. منظومة البداية؟",
        questionEn: "Small team, medium data, learning. Starting stack?",
        optionsAr: [
          "DuckDB محلي مع dbt",
          "أكبر مستودع سحابي مؤسسي فورًا",
          "بلا أدوات تحويل",
          "لوحات بمنطق مبعثر",
        ],
        optionsEn: [
          "Local DuckDB with dbt",
          "Largest enterprise cloud warehouse immediately",
          "No transformation tools",
          "Dashboards with scattered logic",
        ],
        answer: 0,
        explanationAr: "أصغر كافٍ بلا فاتورة مفاجئة، ونماذج تنتقل لاحقًا.",
        explanationEn:
          "Smallest sufficient with no surprise bill; models migrate later.",
      },
      {
        questionAr: "ما لا يفعله dbt وحده أساسًا؟",
        questionEn: "What does dbt alone fundamentally not do?",
        optionsAr: [
          "تحويل SQL داخل المستودع، دون اعتبار لتاريخ البيانات",
          "اختبارات جودة معلنة",
          "توثيق نماذج وأعمدة",
          "استخراج البيانات من مصادرها وتحميل خامها",
        ],
        optionsEn: [
          "SQL transformation inside the warehouse, without considering data history",
          "Declared quality tests",
          "Documenting models and columns",
          "Extracting data from sources and loading raw",
        ],
        answer: 3,
        explanationAr: "dbt قلب تحويل؛ الاستخراج والجدولة حوله.",
        explanationEn:
          "dbt is the transformation core; extraction and scheduling surround it.",
      },
      {
        questionAr: "رقم مشبوه في لوحة تنفيذية. أول أداة تحقيق؟",
        questionEn:
          "Suspicious number on an executive dashboard. First investigation tool?",
        optionsAr: [
          "تغيير لون الرقم، كما تقترح بعض الأدوات افتراضيًا",
          "سلالة البيانات للخلف حتى مصدر وقاعدة",
          "حذف اللوحة",
          "اجتماع تخمين",
        ],
        optionsEn: [
          "Changing the number's color, as some tools suggest by default",
          "Data lineage backward to source and rule",
          "Deleting the dashboard",
          "A guessing meeting",
        ],
        answer: 1,
        explanationAr: "السلالة خريطة أصل الرقم وأثر تغييره.",
        explanationEn:
          "Lineage is the map of a number's origin and change impact.",
      },
    ],
  },
];
