import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "surrogate-keys-and-date-dimension",
    titleAr: "المفاتيح البديلة وبُعد التاريخ (Surrogate Keys & Date Dimension)",
    titleEn: "Surrogate Keys and the Date Dimension",
    summaryAr:
      "لماذا لا نربط الحقائق بمفاتيح المصدر مباشرة؟ المفتاح البديل (Surrogate Key) رقم يولده المستودع يحررك من تغير المصادر ويتيح تاريخ الأبعاد. وتبني بُعد تاريخ (Date Dimension) غنيًا بصف لكل يوم: سنة وربع وشهر وأسبوع وعطلة، فتصبح أسئلة الزمن تقطيعًا لا حسابات متكررة.",
    summaryEn:
      "Why not join facts directly on source keys? The surrogate key, a warehouse-generated number, frees you from source changes and enables dimension history. Build a rich date dimension, one row per day — year, quarter, month, week, holiday — turning time questions into slicing, not repeated calculations.",
    duration: "85 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الوحدة الأولى: النجمة والحبيبية والأبعاد المتوافقة.",
      "فكرة المفتاح الأساسي والأجنبي.",
    ],
    prerequisitesEn: [
      "Unit 1: star, grain, conformed dimensions.",
      "The idea of primary and foreign keys.",
    ],
    objectivesAr: [
      "التمييز بين المفتاح الطبيعي والبديل وسبب تفضيل البديل في المستودع.",
      "توليد مفاتيح بديلة وربط حقائق بها عبر جدول بحث.",
      "بناء بُعد تاريخ بصف لكل يوم وأعمدة تقويمية غنية.",
      "استخدام مفتاح تاريخ ذكي YYYYMMDD بحذر مع بُعد كامل.",
    ],
    objectivesEn: [
      "Distinguish natural from surrogate keys and why warehouses prefer surrogates.",
      "Generate surrogate keys and join facts through a lookup.",
      "Build a date dimension with one row per day and rich calendar columns.",
      "Use a smart YYYYMMDD date key carefully alongside a full dimension.",
    ],
    explanationAr: [
      "المفتاح الطبيعي (Natural Key) معرّف المصدر: رقم العميل في المتجر، رمز المنتج عند المورد. يبدو مغريًا للربط المباشر، لكنه فخ: مصدران يرقمان العملاء بتعارض، ومصدر يعيد استخدام رقم عميل محذوف لعميل جديد، وشركة تندمج فتتصادم الأرقام، والأهم: حين يتغير وصف العميل ونريد الاحتفاظ بنسختين تاريخيتين، المفتاح الطبيعي الواحد لا يميز النسختين. المفتاح البديل (Surrogate Key) رقم صحيح يولده المستودع لكل صف بُعد، بلا معنى تجاري، ثابت لا يتغير، وكل نسخة تاريخية تأخذ مفتاحها الخاص. المفتاح الطبيعي يبقى عمودًا في البُعد للبحث والمطابقة، لكن الربط بالحقائق بالبديل.",
      "بُعد التاريخ (Date Dimension) بُعد خاص: صف واحد لكل يوم لسنوات ممتدة، وأعمدة جاهزة: السنة والربع والشهر واسم الشهر ويوم الأسبوع ونهاية الأسبوع والعطلة والسنة المالية. بدونه يحسب كل استعلام الشهر من الطابع الزمني بدوال مختلفة فتتناقض النتائج عند الحدود، ومعه تصبح أسئلة «أيام العمل فقط» و«الربع المالي» تصفية بعمود. يبنى مرة واحدة مسبقًا لعشر سنوات قادمة، وهو أكثر الأبعاد توافقًا: تستخدمه كل العمليات بنفس التعريف.",
      "مفتاح التاريخ الذكي (Smart Date Key) بصيغة YYYYMMDD مثل 20260115 استثناء محبوب: رقم يقرأ تاريخًا ويرتب زمنيًا بترتيبه الرقمي، ويربط ببُعد التاريخ. لكنه لا يغني عن البُعد: العطلات والأرباع المالية وأسماء الشهور تحتاج جدولًا. وقاعدة مصاحبة: صف خاص للمجهول (Unknown Member) بمفتاح ‎-1‎ في كل بُعد، حتى ترتبط الحقائق ناقصة الوصف بصف صريح بدل الاختفاء من التقارير أو كسر الربط.",
    ],
    explanationEn: [
      "The natural key is the source identifier: customer number in the store, product code at the supplier. Direct joining tempts, but it is a trap: two sources number customers conflictually, a source reuses a deleted customer's number for a new customer, companies merge and numbers collide, and most importantly, when a customer's description changes and we keep two historical versions, one natural key cannot distinguish them. The surrogate key is an integer the warehouse generates for each dimension row, with no business meaning, stable forever, each historical version getting its own key. The natural key stays as a dimension column for lookup and matching, but facts join on the surrogate.",
      "The date dimension is special: one row per day for many years, with ready columns — year, quarter, month, month name, weekday, weekend flag, holiday, fiscal year. Without it every query computes month from timestamps with different functions and results conflict at boundaries; with it, 'business days only' and 'fiscal quarter' become column filters. It is built once in advance for ten coming years and is the most conformed dimension: every process uses it with one definition.",
      "The smart date key in YYYYMMDD form, like 20260115, is a beloved exception: a number reading as a date and sorting chronologically by numeric order, joining to the date dimension. But it never replaces the dimension: holidays, fiscal quarters, and month names need a table. A companion rule: a special unknown member row with key -1 in every dimension, so facts with missing description join to an explicit row instead of vanishing from reports or breaking joins.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: مفتاح بديل يحل تصادم مصدرين",
          en: "Easy example: surrogate key resolves a two-source collision",
        },
        paragraphs: {
          ar: [
            "(1) مصدران يرقمان عميلين مختلفين بالرقم 7 نفسه. (2) البُعد يعطي كلًا مفتاحًا بديلًا فريدًا ويحتفظ برقم المصدر واسم المصدر عمودين. (3) الحقائق ترتبط بالبديل فلا تختلط مبيعات العميلين. لاحظ أن المفتاح الطبيعي لم يختف؛ تراجع من دور الربط إلى دور البحث.",
            "أضف صف المجهول ‎-1‎ وفكر: حقيقة وصلت بلا عميل معروف، أين ترتبط؟",
          ],
          en: [
            "(1) Two sources number two different customers with the same number 7. (2) The dimension gives each a unique surrogate key, keeping source number and source name as columns. (3) Facts join on the surrogate so the two customers' sales never mix. Notice the natural key did not vanish; it stepped back from joining to lookup duty.",
            "Add the unknown row -1 and think: a fact arriving with no known customer joins where?",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بُعد عميل بمفاتيح بديلة تحل تصادم المصادر\nCREATE TABLE dim_customer (\n  customer_key INTEGER PRIMARY KEY,  -- بديل يولده المستودع\n  source_system TEXT, natural_key INTEGER, customer_name TEXT\n);\nINSERT INTO dim_customer VALUES\n  (-1,'unknown',-1,'Unknown'),\n  (1,'store',7,'Sara'), (2,'wholesale',7,'Omar');\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,700),(-1,40);\nSELECT c.customer_name, c.source_system, SUM(f.amount) AS revenue\nFROM fact_sales f JOIN dim_customer c ON c.customer_key=f.customer_key\nGROUP BY c.customer_name, c.source_system ORDER BY revenue DESC;",
          explanation: {
            ar: "عمر 700 وسارة 160 رغم تشاركهما الرقم الطبيعي 7، والمجهول 40 ظاهر لا مختفٍ. البديل فصل الهويات والمجهول حفظ المجموع.",
            en: "Omar 700 and Sara 160 despite sharing natural number 7, and Unknown 40 visible, not vanished. Surrogates separated identities; the unknown row preserved the total.",
          },
          expectedOutput:
            "Omar | wholesale | 700\nSara | store | 160\nUnknown | unknown | 40",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صف المجهول في كل بُعد بلا استثناء",
            en: "Tip: an unknown row in every dimension, no exceptions",
          },
          body: {
            ar: "حقيقة ناقصة الوصف ترتبط بالمجهول وتظهر في التقارير للتحقيق، بدل اختفائها أو إفشال التحميل.",
            en: "A fact missing description joins to Unknown and appears in reports for investigation, instead of vanishing or failing the load.",
          },
        },
      },
      {
        title: {
          ar: "بُعد التاريخ: صف لكل يوم وأسئلة بلا حسابات",
          en: "Date dimension: one row per day, questions without calculations",
        },
        paragraphs: {
          ar: [
            "نولد أيام يناير 2026 بعبارة تكرارية (Recursive CTE) ونشتق السنة والشهر ويوم الأسبوع، ثم نسأل مبيعات أيام العمل مقابل نهاية الأسبوع بتصفية عمود. في الإنتاج يولد البُعد لسنوات كاملة مرة واحدة مع عطلات بلدك وسنتك المالية، ويصبح عقد الزمن الموحد للشركة كلها.",
            "لاحظ مفتاح التاريخ الذكي 20260101: يرتب ويقرأ، لكن علم نهاية الأسبوع من البُعد لا من الرقم.",
          ],
          en: [
            "We generate January 2026 days with a recursive CTE and derive year, month, and weekday, then ask business-day versus weekend sales by column filter. In production the dimension is generated for full years once, with your country's holidays and fiscal year, becoming the company's unified time contract.",
            "Notice the smart date key 20260101: it sorts and reads, but the weekend flag comes from the dimension, not the number.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- توليد بُعد تاريخ لشهر واحد (في الإنتاج: سنوات كاملة)\nCREATE TABLE dim_date AS\nWITH RECURSIVE days(d) AS (\n  SELECT date('2026-01-01')\n  UNION ALL SELECT date(d,'+1 day') FROM days WHERE d < date('2026-01-31')\n)\nSELECT CAST(strftime('%Y%m%d',d) AS INTEGER) AS date_key, d AS full_date,\n       CAST(strftime('%Y',d) AS INTEGER) AS year,\n       CAST(strftime('%m',d) AS INTEGER) AS month,\n       CASE WHEN strftime('%w',d) IN ('0','6') THEN 1 ELSE 0 END AS is_weekend\nFROM days;\nCREATE TABLE fact_sales (date_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (20260101,100),(20260102,200),(20260103,50);\nSELECT dd.is_weekend, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_date dd ON dd.date_key=f.date_key GROUP BY dd.is_weekend;",
          explanation: {
            ar: "1 يناير 2026 خميس و2 جمعة و3 سبت: أيام عمل 300 ونهاية أسبوع 50. سؤال تقويمي صار تجميعًا بعمود جاهز.",
            en: "1 Jan 2026 is Thursday, 2nd Friday, 3rd Saturday: business days 300, weekend 50. A calendar question became grouping by a ready column.",
          },
          expectedOutput: "0 | 300\n1 | 50",
        },
        table: {
          title: {
            ar: "قرار: طبيعي أم بديل أم ذكي؟",
            en: "Decision: natural, surrogate, or smart key?",
          },
          headers: {
            ar: ["المفتاح", "يصلح ل", "لا يصلح ل"],
            en: ["Key", "Good for", "Not good for"],
          },
          rows: [
            {
              cellsAr: [
                "الطبيعي (رقم المصدر)",
                "بحث ومطابقة مع المصدر",
                "ربط حقائق عبر مصادر وتاريخ",
              ],
              cellsEn: [
                "Natural (source number)",
                "Lookup and source matching",
                "Joining facts across sources and history",
              ],
            },
            {
              cellsAr: [
                "البديل (رقم المستودع)",
                "ربط الحقائق وتمييز النسخ التاريخية",
                "قراءة معنى تجاري منه",
              ],
              cellsEn: [
                "Surrogate (warehouse number)",
                "Joining facts, distinguishing history versions",
                "Reading business meaning from it",
              ],
            },
            {
              cellsAr: [
                "الذكي YYYYMMDD",
                "مفتاح تاريخ يرتب ويقرأ",
                "الاستغناء عن بُعد التاريخ",
              ],
              cellsEn: [
                "Smart YYYYMMDD",
                "A date key that sorts and reads",
                "Replacing the date dimension",
              ],
            },
            {
              cellsAr: [
                "المجهول ‎-1‎",
                "حقائق ناقصة الوصف بلا اختفاء",
                "إخفاء مشاكل جودة للأبد",
              ],
              cellsEn: [
                "Unknown -1",
                "Description-less facts without vanishing",
                "Hiding quality problems forever",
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
          ar: "خطأ: ربط الحقائق بمفاتيح المصدر مباشرة",
          en: "Mistake: joining facts directly on source keys",
        },
        body: {
          ar: "تصادم مصادر وإعادة استخدام أرقام ونسخ تاريخية بلا تمييز؛ البديل يحل الثلاثة.",
          en: "Source collisions, reused numbers, and indistinguishable history versions; surrogates solve all three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حسابات تقويم متناثرة في كل استعلام",
          en: "Mistake: calendar calculations scattered in every query",
        },
        body: {
          ar: "كل محلل بدالة وحدود مختلفة فتتناقض أرقام الشهر؛ بُعد تاريخ واحد عقد موحد.",
          en: "Each analyst with different functions and boundaries conflicts monthly numbers; one date dimension is the unified contract.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حقائق يتيمة بلا صف مجهول",
          en: "Mistake: orphan facts with no unknown row",
        },
        body: {
          ar: "تختفي مبيعات من التقارير أو يفشل التحميل؛ المجهول يظهرها للتحقيق ويحفظ المجموع.",
          en: "Sales vanish from reports or loads fail; Unknown surfaces them for investigation and preserves totals.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: بُعد تاريخ بسنة مالية",
          en: "Exercise: date dimension with fiscal year",
        },
        prompt: {
          ar: "وسّع توليد بُعد التاريخ لربع كامل، وأضف عمود ربع واسم شهر، واسأل عدد أيام كل شهر ونهايات أسبوعه.",
          en: "Extend date generation to a full quarter, add quarter and month-name columns, and ask days and weekend days per month.",
        },
        requirements: {
          ar: ["توليد تكراري لا إدخال يدوي.", "سؤال تجميعي بعمودين تقويميين."],
          en: [
            "Recursive generation, no manual inserts.",
            "An aggregating question using two calendar columns.",
          ],
        },
        hint: {
          ar: "strftime بصيغ %m و%w وCASE للربع.",
          en: "strftime with %m and %w, CASE for quarter.",
        },
        solution: {
          language: "sql",
          code: "WITH RECURSIVE days(d) AS (\n  SELECT date('2026-01-01')\n  UNION ALL SELECT date(d,'+1 day') FROM days WHERE d < date('2026-03-31')\n)\nSELECT CAST(strftime('%m',d) AS INTEGER) AS month, COUNT(*) AS days,\n  SUM(CASE WHEN strftime('%w',d) IN ('0','6') THEN 1 ELSE 0 END) AS weekend_days\nFROM days GROUP BY month ORDER BY month;",
          explanation: {
            ar: "يناير 31 يومًا منها 9 نهاية أسبوع، وفبراير 28 منها 8، ومارس 31 منها 9 في 2026.",
            en: "January 31 days with 9 weekend, February 28 with 8, March 31 with 9 in 2026.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بحث بالمفتاح الطبيعي",
          en: "Exercise: lookup by natural key",
        },
        prompt: {
          ar: "اكتب استعلامًا يجد المفتاح البديل لعميل مصدره wholesale ورقمه الطبيعي 7، واشرح أين يستخدم هذا البحث في التحميل.",
          en: "Write a query finding the surrogate key for the wholesale customer with natural key 7, and explain where this lookup is used in loading.",
        },
        requirements: {
          ar: [
            "بحث بالمصدر والرقم معًا لا الرقم وحده.",
            "تعليل دور البحث في تحميل الحقائق.",
          ],
          en: [
            "Lookup by source and number together, not number alone.",
            "Reasoning on lookup's role in fact loading.",
          ],
        },
        hint: {
          ar: "الرقم 7 وحده غامض بين مصدرين.",
          en: "Number 7 alone is ambiguous across two sources.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, source_system TEXT, natural_key INTEGER, customer_name TEXT);\nINSERT INTO dim_customer VALUES (1,'store',7,'Sara'),(2,'wholesale',7,'Omar');\nSELECT customer_key, customer_name FROM dim_customer\nWHERE source_system='wholesale' AND natural_key=7;",
          explanation: {
            ar: "عند تحميل الحقائق تترجم مفاتيح المصدر إلى بدائل بهذا البحث، فترتبط الحقائق بهويات مستقرة.",
            en: "During fact loading, source keys translate to surrogates via this lookup, so facts join stable identities.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المفتاح البديل هوية المستودع الثابتة، والطبيعي للبحث فقط.",
      "البديل يميز النسخ التاريخية ويحل تصادم المصادر.",
      "بُعد التاريخ صف لكل يوم وأعمدة تقويم جاهزة موحدة.",
      "المفتاح الذكي YYYYMMDD يرتب ويقرأ ولا يغني عن البُعد.",
      "صف المجهول ‎-1‎ يحفظ المجموع ويظهر مشاكل الوصف.",
    ],
    takeawaysEn: [
      "Surrogate keys are the warehouse's stable identity; natural keys are lookup only.",
      "Surrogates distinguish history versions and resolve source collisions.",
      "Date dimension: one row per day, ready unified calendar columns.",
      "Smart YYYYMMDD sorts and reads but never replaces the dimension.",
      "Unknown -1 preserves totals and surfaces description problems.",
    ],
    glossary: [
      {
        term: "المفتاح البديل (Surrogate Key)",
        definition: {
          ar: "رقم يولده المستودع لكل صف بُعد بلا معنى تجاري.",
          en: "A warehouse-generated number per dimension row with no business meaning.",
        },
      },
      {
        term: "المفتاح الطبيعي (Natural Key)",
        definition: {
          ar: "معرّف المصدر الأصلي كرقم العميل في المتجر.",
          en: "The source's original identifier like the store customer number.",
        },
      },
      {
        term: "بُعد التاريخ (Date Dimension)",
        definition: {
          ar: "صف لكل يوم بأعمدة تقويم جاهزة: ربع وشهر وعطلة.",
          en: "One row per day with ready calendar columns: quarter, month, holiday.",
        },
      },
      {
        term: "المفتاح الذكي (Smart Key)",
        definition: {
          ar: "مفتاح بصيغة ذات معنى كـYYYYMMDD يرتب ويقرأ.",
          en: "A meaningful-format key like YYYYMMDD that sorts and reads.",
        },
      },
      {
        term: "عضو المجهول (Unknown Member)",
        definition: {
          ar: "صف بُعد خاص ‎-1‎ ترتبط به الحقائق ناقصة الوصف.",
          en: "A special -1 dimension row for description-less facts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- بُعد عميل بمفاتيح بديلة تحل تصادم المصادر\nCREATE TABLE dim_customer (\n  customer_key INTEGER PRIMARY KEY,  -- بديل يولده المستودع\n  source_system TEXT, natural_key INTEGER, customer_name TEXT\n);\nINSERT INTO dim_customer VALUES\n  (-1,'unknown',-1,'Unknown'),\n  (1,'store',7,'Sara'), (2,'wholesale',7,'Omar');\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,700),(-1,40);\nSELECT c.customer_name, c.source_system, SUM(f.amount) AS revenue\nFROM fact_sales f JOIN dim_customer c ON c.customer_key=f.customer_key\nGROUP BY c.customer_name, c.source_system ORDER BY revenue DESC;",
    quiz: [
      {
        questionAr: "مصدران يرقمان عميلين مختلفين بالرقم 7. ربط الحقائق يكون؟",
        questionEn:
          "Two sources number different customers as 7. Facts join on?",
        optionsAr: [
          "الرقم 7 مباشرة",
          "اسم العميل نصيًا",
          "لا ربط إطلاقًا",
          "المفتاح البديل الفريد لكل عميل",
        ],
        optionsEn: [
          "Number 7 directly",
          "Customer name as text",
          "No joining at all",
          "Each customer's unique surrogate key",
        ],
        answer: 3,
        explanationAr: "البديل يفصل الهويات المتصادمة في المصادر.",
        explanationEn: "Surrogates separate identities colliding in sources.",
      },
      {
        questionAr: "لماذا بُعد تاريخ بدل حساب الشهر في كل استعلام؟",
        questionEn:
          "Why a date dimension instead of computing month per query?",
        optionsAr: [
          "لأن SQL لا يعرف التواريخ",
          "لتكبير الجداول عمدًا",
          "عقد تقويم موحد: عطلات وأرباع مالية وحدود متسقة",
          "لإخفاء التواريخ عن المحللين، كما يبدو أبسط في البداية",
        ],
        optionsEn: [
          "SQL does not know dates",
          "Deliberately enlarging tables, as seems simplest at first, as in small operational systems",
          "A unified calendar contract: holidays, fiscal quarters, consistent boundaries",
          "Hiding dates from analysts",
        ],
        answer: 2,
        explanationAr: "حسابات متناثرة تتناقض؛ البُعد يوحد المعنى.",
        explanationEn:
          "Scattered calculations conflict; the dimension unifies meaning.",
      },
      {
        questionAr: "حقيقة وصلت بلا عميل معروف. ترتبط ب؟",
        questionEn: "A fact arrives with no known customer. It joins to?",
        optionsAr: [
          "تُحذف بصمت",
          "صف المجهول ‎-1‎ وتظهر للتحقيق",
          "أول عميل في الجدول، اعتمادًا على الحجم الحالي فقط",
          "توقف التحميل كله",
        ],
        optionsEn: [
          "Silent deletion",
          "Unknown row -1, surfacing for investigation",
          "The first customer in the table, relying only on current volume",
          "Halting the whole load",
        ],
        answer: 1,
        explanationAr: "المجهول يحفظ المجموع ويظهر المشكلة.",
        explanationEn: "Unknown preserves totals and surfaces the problem.",
      },
      {
        questionAr: "المفتاح الذكي 20260115 لا يغني عن بُعد التاريخ لأن؟",
        questionEn:
          "Smart key 20260115 does not replace the date dimension because?",
        optionsAr: [
          "العطلات والأرباع المالية تحتاج جدول وصف",
          "الأرقام لا ترتب زمنيًا",
          "الصيغة غير مقروءة",
          "SQL يرفض الأرقام الطويلة، وهو ما يفعله كثيرون أول مرة",
        ],
        optionsEn: [
          "Holidays and fiscal quarters need a description table",
          "Numbers do not sort chronologically, as many do the first time",
          "The format is unreadable",
          "SQL rejects long numbers",
        ],
        answer: 0,
        explanationAr: "الرقم يرتب، والبُعد يصف التقويم التجاري.",
        explanationEn:
          "The number sorts; the dimension describes the business calendar.",
      },
    ],
  },
  {
    slug: "scd-types-0-to-6-overview",
    titleAr:
      "الأبعاد بطيئة التغير (Slowly Changing Dimensions): الأنواع 0 إلى 6",
    titleEn: "Slowly Changing Dimensions: Types 0 to 6",
    summaryAr:
      "عميلة انتقلت من القاهرة إلى الجيزة: هل تتغير مبيعاتها القديمة مدينتها في التقارير؟ هذا قرار تاريخ يحدده نوع البُعد بطيء التغير (SCD). خريطة كاملة للأنواع 0 إلى 6، ومتى تختار كلًا، بتركيز على 1 و2 و3 التي ستنفذها في الدرس التالي.",
    summaryEn:
      "A customer moved from Cairo to Giza: do her old sales change city in reports? That history decision is set by the slowly changing dimension (SCD) type. A full map of types 0 to 6 and when to choose each, focusing on 1, 2, and 3, which you implement next lesson.",
    duration: "85 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/",
    prerequisitesAr: [
      "الدرس السابق: المفاتيح البديلة وتمييز النسخ.",
      "فكرة تحديث وصف عميل في نظام البيع.",
    ],
    prerequisitesEn: [
      "Previous lesson: surrogate keys and version distinction.",
      "The idea of updating a customer description in the sales system.",
    ],
    objectivesAr: [
      "شرح سؤال التاريخ الذي يجيبه كل نوع SCD من 0 إلى 6.",
      "اختيار نوع لعمود وصفي بحسب حاجة العمل لا العادة.",
      "التمييز العميق بين النوع 1 الكاتب فوق القديم و2 الحافظ للنسخ و3 للسابق والحالي.",
      "ذكر كلفة كل نوع: بساطة مقابل تاريخ مقابل تعقيد استعلام.",
    ],
    objectivesEn: [
      "Explain the history question each SCD type 0 to 6 answers.",
      "Choose a type per descriptive column by business need, not habit.",
      "Deeply distinguish Type 1 overwrite, Type 2 versioning, Type 3 previous/current.",
      "State each type's cost: simplicity versus history versus query complexity.",
    ],
    explanationAr: [
      "الأبعاد بطيئة التغير (Slowly Changing Dimensions, SCD) وصف يتغير ببطء لا مع كل عملية: مدينة عميل، فئة منتج، مدير فرع، شريحة عميل. نظام البيع يحدث الوصف فوق نفسه وينسى القديم، لكن المستودع يواجه قرارًا: تقارير العام الماضي بوصف وقتها أم بوصف اليوم؟ لا جواب واحدًا صحيحًا؛ الجواب قرار عمل لكل عمود. تصحيح خطأ إملائي يجب أن يسري على كل التاريخ، أما انتقال عميلة لمدينة جديدة فمبيعاتها القديمة حدثت فعلًا في مدينتها القديمة ويجب أن تبقى هناك تحليليًا.",
      "الأنواع الأساسية: النوع 0 (Type 0) لا يتغير أبدًا: تاريخ ميلاد العميل أو أول فرع اشترى منه، يكتب مرة ويجمد. النوع 1 (Type 1) كتابة فوق القديم (Overwrite): الوصف الحالي يسري على كل التاريخ، بسيط وصالح للتصحيحات والوصف الذي لا يهم تاريخه. النوع 2 (Type 2) صف جديد لكل نسخة (New Row) بمفتاح بديل جديد وفترة سريان وعلم حالي: التاريخ الكامل محفوظ، وحقائق كل فترة ترتبط بنسختها، وهو العمود الفقري لتحليل «كما كان وقتها». النوع 3 (Type 3) عمود للسابق وعمود للحالي في نفس الصف: تاريخ محدود بخطوة واحدة، يصلح لإعادة تنظيم معروفة كمنطقة بيع قديمة وجديدة للمقارنة الانتقالية.",
      "الأنواع المتقدمة تراكيب: النوع 4 (Type 4) جدول تاريخ منفصل عن البُعد الحالي السريع. النوع 5 (Type 5) نوع 4 مع مفتاح صغير (Mini-Dimension) للوصف الحالي داخل البُعد الأساسي. النوع 6 (Type 6) هجين 1+2+3: صفوف نسخ كالنوع 2 مع أعمدة وصف حالي تحدث في كل النسخ كالنوع 1، فيجيب «كما كان» و«كما هو الآن» معًا بثمن تعقيد بناء واستعلام. القاعدة العملية: ابدأ بسؤال العمل لكل عمود، وغالبًا يكفي 1 للتصحيح و2 للتاريخ الحقيقي، ولا تصعد للهجين إلا بسؤالين متزامنين مثبتين.",
    ],
    explanationEn: [
      "Slowly changing dimensions are description changing slowly, not per transaction: customer city, product category, branch manager, customer segment. The sales system overwrites description and forgets the old, but the warehouse faces a decision: last year's reports with then-description or today's? No single right answer; it is a business decision per column. Fixing a spelling error must apply across all history, while a customer moving city means her old sales truly happened in her old city and must stay there analytically.",
      "Core types: Type 0 never changes: customer birth date or first branch purchased from, written once and frozen. Type 1 overwrites: current description applies to all history, simple and right for corrections and description whose history does not matter. Type 2 adds a new row per version with a new surrogate key, effective period, and current flag: full history preserved, each period's facts joining its version — the backbone of 'as it was then' analysis. Type 3 keeps previous and current columns in the same row: history limited to one step, fitting known reorganizations like old and new sales region for transition comparison.",
      "Advanced types are combinations: Type 4, a separate history table beside the fast current dimension. Type 5, Type 4 plus a mini-dimension key for current description inside the base dimension. Type 6, hybrid 1+2+3: version rows like Type 2 with current-description columns updated across all versions like Type 1, answering 'as it was' and 'as it is now' together at build and query complexity cost. Working rule: start from the business question per column; usually Type 1 for corrections and Type 2 for real history suffice, climbing to hybrid only with two proven simultaneous questions.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: مدينة سارة بثلاثة أنواع",
          en: "Easy example: Sara's city under three types",
        },
        paragraphs: {
          ar: [
            "سارة اشترت في القاهرة عام 2025 ثم انتقلت للجيزة واشترت 2026. (1) نوع 1: كل مبيعاتها تصبح جيزة في التقارير. (2) نوع 2: مبيعات 2025 تبقى قاهرة و2026 جيزة بنسختين. (3) نوع 3: صف واحد فيه مدينة سابقة قاهرة وحالية جيزة. شغل الاستعلام ولاحظ كيف يغير القرار الرقم لا البيانات الخام.",
            "اسأل نفسك قبل الاختيار: هل سؤال الإدارة «أين كان عملاؤنا؟» أم «أين عملاؤنا الآن؟»",
          ],
          en: [
            "Sara bought in Cairo in 2025, moved to Giza, bought in 2026. (1) Type 1: all her sales become Giza in reports. (2) Type 2: 2025 sales stay Cairo, 2026 Giza, in two versions. (3) Type 3: one row with previous city Cairo and current Giza. Run the query and notice how the decision changes the number, not the raw data.",
            "Ask before choosing: is management's question 'where were our customers?' or 'where are they now?'",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نوع 2: نسختان لسارة بفترتي سريان\nCREATE TABLE dim_customer_scd2 (\n  customer_key INTEGER PRIMARY KEY, natural_key INTEGER, customer_name TEXT,\n  city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER\n);\nINSERT INTO dim_customer_scd2 VALUES\n (1,7,'Sara','Cairo','2025-01-01','2025-12-31',0),\n (2,7,'Sara','Giza','2026-01-01','9999-12-31',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,90);\nSELECT c.city, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_customer_scd2 c ON c.customer_key=f.customer_key GROUP BY c.city;",
          explanation: {
            ar: "القاهرة 160 والجيزة 90: التاريخ كما حدث. بنوع 1 لظهرت 250 كلها جيزة واختفى أثر القاهرة.",
            en: "Cairo 160 and Giza 90: history as it happened. Under Type 1 all 250 would show as Giza and Cairo's trace would vanish.",
          },
          expectedOutput: "Cairo | 160\nGiza | 90",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: نوع SCD قرار لكل عمود لا للجدول كله",
            en: "Tip: SCD type is a per-column decision, not per table",
          },
          body: {
            ar: "اسم العميل تصحيحه نوع 1 ومدينته تاريخها نوع 2 في نفس البُعد؛ وثّق نوع كل عمود.",
            en: "Customer name correction is Type 1 and city history Type 2 in the same dimension; document each column's type.",
          },
        },
      },
      {
        title: {
          ar: "خريطة الأنواع وكلفتها",
          en: "The type map and its costs",
        },
        paragraphs: {
          ar: [
            "كل صعود في رقم النوع يشتري تاريخًا أغنى بتعقيد بناء واستعلام. النوع 6 يجيب سؤالين معًا لكنه يحدث أعمدة حالية في كل النسخ عند كل تغيير ويعقد فهم المحلل. لا تشترِ تعقيدًا لسؤال متخيل؛ اشتره لسؤال إدارة متكرر موثق.",
            "في المثال: نسخ نوع 2 مع عمود مدينة حالية محدث في النسختين، بذرة النوع 6، وسؤالا «كما كان» و«كما هو الآن» برقمين مختلفين من نفس الجدول.",
          ],
          en: [
            "Each climb in type number buys richer history with build and query complexity. Type 6 answers two questions together but updates current columns across all versions at each change and complicates analyst understanding. Never buy complexity for an imagined question; buy it for a documented recurring management question.",
            "In the example: Type 2 versions with a current-city column updated in both versions, the seed of Type 6, and 'as it was' versus 'as it is now' as two different numbers from one table.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- بذرة نوع 6: نسخ تاريخية + مدينة حالية في كل النسخ\nCREATE TABLE dim_customer_scd6 (\n  customer_key INTEGER PRIMARY KEY, city_at_time TEXT, city_current TEXT, is_current INTEGER\n);\nINSERT INTO dim_customer_scd6 VALUES (1,'Cairo','Giza',0),(2,'Giza','Giza',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,90);\nSELECT 'as-was' AS view, c.city_at_time AS city, SUM(f.amount) AS revenue\nFROM fact_sales f JOIN dim_customer_scd6 c ON c.customer_key=f.customer_key\nGROUP BY c.city_at_time\nUNION ALL\nSELECT 'as-is', c.city_current, SUM(f.amount)\nFROM fact_sales f JOIN dim_customer_scd6 c ON c.customer_key=f.customer_key\nGROUP BY c.city_current;",
          explanation: {
            ar: "كما كان: قاهرة 160 وجيزة 90. كما هو الآن: جيزة 250 كلها. سؤالان مشروعان برقمين مختلفين، والنوع 6 يخدمهما معًا.",
            en: "As-was: Cairo 160, Giza 90. As-is: Giza 250 entirely. Two legitimate questions, two different numbers, and Type 6 serves both.",
          },
          expectedOutput:
            "as-was | Cairo | 160\nas-was | Giza | 90\nas-is | Giza | 250",
        },
        table: {
          title: {
            ar: "قرار: أي نوع SCD لهذا العمود؟",
            en: "Decision: which SCD type for this column?",
          },
          headers: {
            ar: ["العمود والسؤال", "النوع", "لماذا"],
            en: ["Column and question", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تاريخ ميلاد العميل",
                "0: مجمد",
                "لا يتغير أبدًا بطبيعته",
              ],
              cellsEn: [
                "Customer birth date",
                "0: frozen",
                "Never changes by nature",
              ],
            },
            {
              cellsAr: [
                "تصحيح إملاء اسم منتج",
                "1: كتابة فوق القديم",
                "التصحيح يسري على كل التاريخ",
              ],
              cellsEn: [
                "Fixing product name spelling",
                "1: overwrite",
                "Correction applies across history",
              ],
            },
            {
              cellsAr: [
                "مدينة عميل وتحليل كما كان",
                "2: صف لكل نسخة",
                "تاريخ كامل بفترات سريان",
              ],
              cellsEn: [
                "Customer city, as-was analysis",
                "2: row per version",
                "Full history with effective periods",
              ],
            },
            {
              cellsAr: [
                "منطقة بيع قبل/بعد إعادة تنظيم",
                "3: سابق وحالي",
                "مقارنة انتقالية بخطوة واحدة",
              ],
              cellsEn: [
                "Sales region before/after reorg",
                "3: previous/current",
                "One-step transition comparison",
              ],
            },
            {
              cellsAr: [
                "كما كان وكما هو الآن معًا دائمًا",
                "6: هجين",
                "سؤالان متزامنان مثبتان",
              ],
              cellsEn: [
                "As-was and as-is together always",
                "6: hybrid",
                "Two proven simultaneous questions",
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
          ar: "خطأ: نوع 1 لكل شيء لأنه أبسط",
          en: "Mistake: Type 1 for everything because it is simplest",
        },
        body: {
          ar: "تمحو تاريخ المدن والشرائح فتصبح أسئلة «كما كان» مستحيلة للأبد.",
          en: "You erase city and segment history, making as-was questions impossible forever.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نوع 2 لكل عمود بلا تمييز",
          en: "Mistake: Type 2 for every column indiscriminately",
        },
        body: {
          ar: "تصحيح إملائي يخلق نسخًا وهمية ويشتت التحليل؛ التصحيح نوع 1.",
          en: "A spelling fix creates phantom versions and fragments analysis; corrections are Type 1.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: هجين نوع 6 لسؤال متخيل",
          en: "Mistake: Type 6 hybrid for an imagined question",
        },
        body: {
          ar: "تعقيد بناء واستعلام دائم مقابل سؤال لم يطرح؛ ابدأ بالأبسط الكافي.",
          en: "Permanent build and query complexity for a question never asked; start with the simplest sufficient.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختر النوع لكل عمود",
          en: "Exercise: choose the type per column",
        },
        prompt: {
          ar: "اختر نوع SCD وبرر: بريد عميل للتواصل الحالي، شريحة عميل لتحليل تطورها، اسم فئة بعد تصحيح ترجمة، مدير فرع عبر السنوات، منطقة مبيعات قبل وبعد دمج.",
          en: "Choose an SCD type and justify: customer email for current contact, customer segment for evolution analysis, category name after translation fix, branch manager over years, sales region before and after a merger.",
        },
        requirements: {
          ar: [
            "نوع وتعليل بسؤال العمل لكل عمود.",
            "تمييز التصحيح عن التغير الحقيقي.",
          ],
          en: [
            "A type and business-question justification per column.",
            "Distinguishing correction from real change.",
          ],
        },
        hint: {
          ar: "اسأل: كما كان؟ كما هو الآن؟ تصحيح؟",
          en: "Ask: as-was? as-is now? a correction?",
        },
        solution: {
          language: "sql",
          code: "-- بريد حالي: نوع 1 | شريحة متطورة: نوع 2\n-- تصحيح ترجمة فئة: نوع 1 | مدير فرع تاريخي: نوع 2\n-- منطقة قبل/بعد دمج: نوع 3 للمقارنة الانتقالية\nSELECT 'types chosen' AS done;",
          explanation: {
            ar: "القرار لكل عمود بسؤال عمله، لا قالب واحد للجدول كله.",
            en: "The decision is per column by its business question, not one template for the whole table.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رقم نوع 1 مقابل نوع 2",
          en: "Exercise: Type 1 number versus Type 2 number",
        },
        prompt: {
          ar: "ببيانات سارة في المثال، احسب إيراد القاهرة بنوع 1 وبنوع 2 واشرح أي رقم تجيب به سؤال «مبيعات القاهرة 2025؟» وأي رقم سؤال «مبيعات عملائنا المقيمين حاليًا في القاهرة؟»",
          en: "With Sara's example data, compute Cairo revenue under Type 1 and Type 2, and explain which number answers 'Cairo sales in 2025?' and which answers 'sales of customers currently living in Cairo?'",
        },
        requirements: {
          ar: ["رقمان محسوبان صراحة.", "ربط كل رقم بسؤاله الصحيح."],
          en: [
            "Two explicitly computed numbers.",
            "Each number tied to its correct question.",
          ],
        },
        hint: {
          ar: "نوع 1 ينقل الماضي للحاضر، ونوع 2 يبقيه مكانه.",
          en: "Type 1 moves the past to the present; Type 2 keeps it in place.",
        },
        solution: {
          language: "sql",
          code: "-- نوع 2: قاهرة 160 (كما كان وقت البيع)\n-- نوع 1: قاهرة 0، كل 250 جيزة (كما هو الآن)\n-- سؤال 2025 يجاب بنوع 2، وسؤال المقيمين حاليًا بنوع 1 أو 6\nSELECT 160 AS cairo_type2, 0 AS cairo_type1;",
          explanation: {
            ar: "لا رقم صحيح مطلقًا؛ الصحيح رقم يطابق سؤال الإدارة المعلن.",
            en: "No absolutely correct number; the correct one matches the declared management question.",
          },
        },
      },
    ],
    takeawaysAr: [
      "SCD قرار تاريخ لكل عمود وصفي بسؤال العمل.",
      "نوع 0 مجمد، و1 كتابة فوق، و2 نسخ كاملة، و3 سابق وحالي.",
      "4 و5 و6 تراكيب متقدمة تشترى بسؤال مثبت.",
      "التصحيح نوع 1 والتغير الحقيقي غالبًا نوع 2.",
      "وثّق نوع كل عمود في تصميم البُعد.",
    ],
    takeawaysEn: [
      "SCD is a history decision per descriptive column by business question.",
      "Type 0 frozen, 1 overwrite, 2 full versions, 3 previous/current.",
      "Types 4, 5, 6 are advanced combinations bought with a proven question.",
      "Corrections are Type 1; real change is usually Type 2.",
      "Document each column's type in the dimension design.",
    ],
    glossary: [
      {
        term: "البُعد بطيء التغير (Slowly Changing Dimension, SCD)",
        definition: {
          ar: "وصف يتغير ببطء كمدينة عميل ويحتاج قرار تاريخ.",
          en: "Slowly changing description like customer city needing a history decision.",
        },
      },
      {
        term: "النوع 1 (Type 1)",
        definition: {
          ar: "كتابة الوصف الجديد فوق القديم فيسري على كل التاريخ.",
          en: "Overwriting old description so the new applies across history.",
        },
      },
      {
        term: "النوع 2 (Type 2)",
        definition: {
          ar: "صف جديد لكل نسخة بفترة سريان وعلم حالي.",
          en: "A new row per version with effective period and current flag.",
        },
      },
      {
        term: "النوع 3 (Type 3)",
        definition: {
          ar: "عمودا سابق وحالي في نفس الصف لتاريخ بخطوة واحدة.",
          en: "Previous and current columns in one row for one-step history.",
        },
      },
      {
        term: "فترة السريان (Effective Period)",
        definition: {
          ar: "من تاريخ إلى تاريخ كانت النسخة هي الحقيقة.",
          en: "The from-to dates during which a version was the truth.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- نوع 2: نسختان لسارة بفترتي سريان\nCREATE TABLE dim_customer_scd2 (\n  customer_key INTEGER PRIMARY KEY, natural_key INTEGER, customer_name TEXT,\n  city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER\n);\nINSERT INTO dim_customer_scd2 VALUES\n (1,7,'Sara','Cairo','2025-01-01','2025-12-31',0),\n (2,7,'Sara','Giza','2026-01-01','9999-12-31',1);\nCREATE TABLE fact_sales (customer_key INTEGER, amount REAL);\nINSERT INTO fact_sales VALUES (1,160),(2,90);\nSELECT c.city, SUM(f.amount) AS revenue FROM fact_sales f\nJOIN dim_customer_scd2 c ON c.customer_key=f.customer_key GROUP BY c.city;",
    quiz: [
      {
        questionAr: "تصحيح إملاء اسم منتج ظهر في تقارير ثلاث سنوات. النوع؟",
        questionEn:
          "Fixing a product name spelling appearing in three years of reports. Type?",
        optionsAr: [
          "النوع 1: يسري التصحيح على كل التاريخ",
          "النوع 2: نسخة لكل إملاء، دون النظر إلى أثر ذلك لاحقًا",
          "النوع 0: تجميد الخطأ",
          "حذف المنتج",
        ],
        optionsEn: [
          "Type 1: correction applies across history",
          "Type 2: a version per spelling, without considering later effects",
          "Type 0: freeze the error",
          "Delete the product",
        ],
        answer: 0,
        explanationAr: "التصحيح ليس تغيرًا تاريخيًا حقيقيًا.",
        explanationEn: "A correction is not a real historical change.",
      },
      {
        questionAr: "تحليل مبيعات مدينة العميل كما كانت وقت كل بيع. النوع؟",
        questionEn:
          "Analyzing customer-city sales as they were at each sale. Type?",
        optionsAr: [
          "النوع 1 بالمدينة الحالية فقط",
          "النوع 2 بنسخ وفترات سريان",
          "النوع 0 بمدينة أول شراء",
          "بلا بُعد عميل",
        ],
        optionsEn: [
          "Type 1 with current city only",
          "Type 2 with versions and effective periods",
          "Type 0 with first-purchase city, because the tool allows it easily",
          "No customer dimension",
        ],
        answer: 1,
        explanationAr: "كما كان يحتاج نسخًا تاريخية مرتبطة بالحقائق.",
        explanationEn: "As-was needs historical versions joined to facts.",
      },
      {
        questionAr:
          "منطقة بيع أعيد تنظيمها وتريد مقارنة قبل/بعد فقط. النوع الأبسط؟",
        questionEn:
          "Sales region reorganized; you want before/after comparison only. Simplest type?",
        optionsAr: [
          "النوع 6 الهجين الكامل، ما دامت البيانات صغيرة اليوم",
          "النوع 0 المجمد",
          "النوع 3: سابق وحالي",
          "حذف المنطقة",
        ],
        optionsEn: [
          "Full Type 6 hybrid",
          "Frozen Type 0",
          "Type 3: previous and current",
          "Deleting the region, while data is small today",
        ],
        answer: 2,
        explanationAr: "خطوة تاريخ واحدة تكفيها أعمدة سابق وحالي.",
        explanationEn:
          "One history step is served by previous/current columns.",
      },
      {
        questionAr: "متى يبرر النوع 6 تعقيده؟",
        questionEn: "When does Type 6 justify its complexity?",
        optionsAr: [
          "فضول المصمم",
          "صغر البيانات",
          "غياب أي أسئلة تاريخ، تجنبًا لأي تعقيد إضافي الآن",
          "سؤالا كما كان وكما هو الآن متزامنان ومتكرران",
        ],
        optionsEn: [
          "Designer curiosity",
          "Small data",
          "No history questions at all, avoiding any extra complexity now",
          "As-was and as-is questions simultaneous and recurring",
        ],
        answer: 3,
        explanationAr: "التعقيد يشترى بسؤالين مثبتين لا بتخيل.",
        explanationEn:
          "Complexity is bought with two proven questions, not imagination.",
      },
    ],
  },
  {
    slug: "scd-type1-type2-type3-in-sql",
    titleAr: "تنفيذ SCD عمليًا (SCD in SQL): الأنواع 1 و2 و3 خطوة بخطوة",
    titleEn: "Implementing SCD in SQL: Types 1, 2, and 3 Step by Step",
    summaryAr:
      "من الخريطة إلى الكود: تنفذ تحديث نوع 1، وإغلاق نسخة وفتح نسخة نوع 2 بفترات سريان وعلم حالي، وعمودي سابق وحالي نوع 3، مع فحوص سلامة تمنع فترتين حاليتين أو فجوات زمنية، وبحث المفتاح الصحيح لحقيقة بتاريخها.",
    summaryEn:
      "From map to code: implement a Type 1 update, Type 2 version close-and-open with effective periods and current flag, and Type 3 previous/current columns, with integrity checks preventing two current versions or time gaps, and looking up the correct key for a fact by its date.",
    duration: "95 دقيقة",
    source: "https://docs.getdbt.com/docs/build/snapshots",
    prerequisitesAr: [
      "الدرس السابق: خريطة أنواع SCD واختيارها.",
      "UPDATE وINSERT وWHERE بثقة.",
    ],
    prerequisitesEn: [
      "Previous lesson: SCD type map and selection.",
      "Confident UPDATE, INSERT, and WHERE.",
    ],
    objectivesAr: [
      "تنفيذ نوع 1 ونوع 3 بتحديثات آمنة موثقة.",
      "تنفيذ نوع 2: إغلاق النسخة الحالية وفتح نسخة جديدة بلا فجوة.",
      "فحص سلامة: نسخة حالية واحدة وفترات متصلة لكل مفتاح طبيعي.",
      "بحث مفتاح البُعد الصحيح لحقيقة بحسب تاريخها.",
    ],
    objectivesEn: [
      "Implement Type 1 and Type 3 with safe documented updates.",
      "Implement Type 2: close current version, open a new one with no gap.",
      "Integrity-check: one current version and contiguous periods per natural key.",
      "Look up the correct dimension key for a fact by its date.",
    ],
    explanationAr: [
      "تنفيذ النوع 1 أبسط ما يكون: UPDATE يبدل الوصف في الصف الوحيد، فيسري على كل الحقائق المرتبطة فورًا لأنها تشير لنفس المفتاح. بساطته خطورته: لا أثر للقديم، فاستخدمه للتصحيحات والوصف الحالي فقط، وسجل في وثيقة البُعد أن العمود نوع 1 حتى لا يفاجأ محلل باختفاء تاريخ توقعه. النوع 3 تحديث بعمودين: انقل الحالي إلى السابق ثم اكتب الجديد حاليًا، بترتيب يمنع فقد القيمة، ويفضل بعبارة واحدة ذرية.",
      "النوع 2 رقصة خطوتين يجب أن تنجحا معًا أو تفشلا معًا داخل معاملة (Transaction): أولًا أغلق النسخة الحالية بضبط تاريخ انتهائها قبل يوم التغيير وإنزال علم الحالي، ثم افتح نسخة جديدة بمفتاح بديل جديد تبدأ يوم التغيير بعلم حالي مرفوع ونهاية مفتوحة 9999-12-31. الفجوة بين الإغلاق والفتح تعني حقائق بتاريخ بلا نسخة، والتداخل يعني نسختين تدعيان الحقيقة. حقائق الماضي تبقى مشيرة لمفاتيح نسخها القديمة فلا تتغير تقاريرها، وحقائق اليوم ترتبط بالنسخة الجديدة عبر بحث بتاريخ الحقيقة داخل فترة السريان.",
      "فحوص السلامة بعد كل تحميل ليست اختيارية: لكل مفتاح طبيعي نسخة حالية واحدة بالضبط، فترات متصلة بلا فجوة ولا تداخل، ولا نسخة تبدأ قبل سابقتها. أدوات مثل dbt Snapshots تؤتمت رقصة النوع 2 بإعلان المفتاح الطبيعي وأعمدة التتبع، لكن فهم اليدوي هنا يجعلك تدقق مخرجات الأداة بدل الوثوق الأعمى. في Snowflake وBigQuery تتوفر عبارات MERGE لدمج التغييرات، والمفهوم واحد: إغلاق وفتح وفحص.",
    ],
    explanationEn: [
      "Type 1 implementation is simplest: an UPDATE swaps description in the single row, applying to all joined facts instantly because they point to the same key. Its simplicity is its danger: no trace of the old, so use it for corrections and current-only description, and record in the dimension document that the column is Type 1 so no analyst is surprised by vanished expected history. Type 3 updates two columns: move current to previous, then write the new current, in an order preventing value loss, preferably in one atomic statement.",
      "Type 2 is a two-step dance that must succeed or fail together inside a transaction: first close the current version by setting its end date to the day before change and lowering the current flag, then open a new version with a new surrogate key starting on change day, current flag raised, open end 9999-12-31. A gap between close and open means facts dated with no version; overlap means two versions claiming truth. Past facts keep pointing to old version keys so their reports never change, and today's facts join the new version via lookup by fact date inside the effective period.",
      "Integrity checks after every load are not optional: exactly one current version per natural key, contiguous periods with no gap or overlap, no version starting before its predecessor. Tools like dbt Snapshots automate the Type 2 dance by declaring the natural key and tracked columns, but manual understanding here lets you audit tool output instead of blind trust. Snowflake and BigQuery offer MERGE statements for combining changes; the concept is one: close, open, check.",
    ],
    sections: [
      {
        title: {
          ar: "مثال سهل: نوع 1 ونوع 3 بتحديث واحد لكل",
          en: "Easy example: Type 1 and Type 3 in one update each",
        },
        paragraphs: {
          ar: [
            "(1) نوع 1: تصحيح إملاء اسم منتج في صف واحد فيسري تاريخيًا. (2) نوع 3: نقل منطقة البيع الحالية إلى السابقة وكتابة الجديدة، بعبارة واحدة حتى لا تضيع القيمة بين خطوتين. لاحظ ترتيب الإسناد: السابق يأخذ الحالي القديم قبل أن يتبدل الحالي.",
            "جرّب عكس الترتيب ذهنيًا: لو كتبت الحالي الجديد أولًا ثم نقلته للسابق، صار السابق نسخة من الجديد وضاع التاريخ.",
          ],
          en: [
            "(1) Type 1: fix a product name spelling in one row, applying historically. (2) Type 3: move current sales region to previous and write the new one, in a single statement so no value is lost between steps. Notice assignment order: previous takes the old current before current changes.",
            "Try reversing the order mentally: write new current first, then copy it to previous, and previous becomes a copy of new — history lost.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نوع 3: سابق وحالي بعبارة واحدة آمنة الترتيب\nCREATE TABLE dim_branch (branch_key INTEGER PRIMARY KEY, branch_name TEXT,\n  region_previous TEXT, region_current TEXT);\nINSERT INTO dim_branch VALUES (1,'Nasr City',NULL,'Greater Cairo');\nUPDATE dim_branch\nSET region_previous = region_current, region_current = 'Cairo Metro'\nWHERE branch_key = 1;\nSELECT branch_name, region_previous, region_current FROM dim_branch;",
          explanation: {
            ar: "السابقة Greater Cairo والحالية Cairo Metro؛ خطوة تاريخ واحدة محفوظة بلا نسخ إضافية.",
            en: "Previous Greater Cairo, current Cairo Metro; one history step preserved with no extra versions.",
          },
          expectedOutput: "Nasr City | Greater Cairo | Cairo Metro",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ترتيب الإسناد في النوع 3 حياة أو موت",
            en: "Warning: assignment order in Type 3 is life or death",
          },
          body: {
            ar: "انقل الحالي للسابق قبل كتابة الجديد، وإلا نسخت الجديد فوق السابق وضاع القديم للأبد.",
            en: "Move current to previous before writing the new, or you copy new over previous and the old is lost forever.",
          },
        },
      },
      {
        title: {
          ar: "رقصة النوع 2: إغلاق وفتح وفحص",
          en: "The Type 2 dance: close, open, check",
        },
        paragraphs: {
          ar: [
            "سارة تنتقل للجيزة في 2026-01-01. (1) نغلق نسخة القاهرة بنهاية 2025-12-31 وعلم حالي منزّل. (2) نفتح نسخة جيزة بمفتاح بديل جديد من 2026-01-01 بنهاية مفتوحة. (3) فحص: عدد النسخ الحالية لسارة يجب أن يكون واحدًا. في الإنتاج الخطوتان داخل معاملة واحدة، وبأداة dbt Snapshot تؤتمتان بإعلان أعمدة التتبع.",
            "بحث حقيقة بتاريخ 2025-06-15 يجب أن يجد نسخة القاهرة لا الحالية؛ هذا البحث بتاريخ الحقيقة قلب تحميل النوع 2 الصحيح.",
          ],
          en: [
            "Sara moves to Giza on 2026-01-01. (1) Close the Cairo version ending 2025-12-31 with current flag lowered. (2) Open a Giza version with a new surrogate key from 2026-01-01 with open end. (3) Check: Sara's current-version count must be one. In production both steps sit in one transaction; dbt Snapshots automate them by declaring tracked columns.",
            "Looking up a fact dated 2025-06-15 must find the Cairo version, not the current one; this by-fact-date lookup is the heart of correct Type 2 loading.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- نوع 2: إغلاق النسخة الحالية وفتح نسخة جديدة\nCREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER,\n  customer_name TEXT, city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES (1,7,'Sara','Cairo','2025-01-01','9999-12-31',1);\nUPDATE dim_customer SET effective_to='2025-12-31', is_current=0\nWHERE natural_key=7 AND is_current=1;\nINSERT INTO dim_customer VALUES (2,7,'Sara','Giza','2026-01-01','9999-12-31',1);\n-- فحص سلامة: نسخة حالية واحدة بالضبط\nSELECT natural_key, COUNT(*) AS current_versions FROM dim_customer\nWHERE is_current=1 GROUP BY natural_key;\n-- بحث نسخة حقيقة بتاريخها\nSELECT customer_key, city FROM dim_customer\nWHERE natural_key=7 AND '2025-06-15' BETWEEN effective_from AND effective_to;",
          explanation: {
            ar: "نسخة حالية واحدة، وحقيقة يونيو 2025 تجد مفتاح القاهرة 1 لا مفتاح الجيزة الحالي. التاريخ محفوظ والبحث بالتاريخ صحيح.",
            en: "One current version, and a June 2025 fact finds Cairo key 1, not the current Giza key. History preserved, by-date lookup correct.",
          },
          expectedOutput: "7 | 1\n1 | Cairo",
        },
        table: {
          title: {
            ar: "قرار: فحوص سلامة النوع 2 بعد كل تحميل",
            en: "Decision: Type 2 integrity checks after every load",
          },
          headers: {
            ar: ["الفحص", "المتوقع", "إن فشل"],
            en: ["Check", "Expected", "If it fails"],
          },
          rows: [
            {
              cellsAr: [
                "نسخ حالية لكل مفتاح طبيعي",
                "واحدة بالضبط",
                "إغلاق ناقص أو فتح مكرر",
              ],
              cellsEn: [
                "Current versions per natural key",
                "Exactly one",
                "Missing close or duplicate open",
              ],
            },
            {
              cellsAr: [
                "اتصال الفترات",
                "نهاية نسخة قبل بداية التالية بيوم",
                "فجوة أو تداخل يضيع حقائق",
              ],
              cellsEn: [
                "Period contiguity",
                "Version ends day before next starts",
                "Gap or overlap losing facts",
              ],
            },
            {
              cellsAr: [
                "نهاية النسخة الحالية",
                "9999-12-31 مفتوحة",
                "نسخة حالية منتهية زمنيًا",
              ],
              cellsEn: [
                "Current version end",
                "Open 9999-12-31",
                "Current version expired in time",
              ],
            },
            {
              cellsAr: [
                "بحث حقيقة قديمة",
                "يجد نسخة فترة تاريخها",
                "حقائق ترتبط بالحالي خطأ",
              ],
              cellsEn: [
                "Old fact lookup",
                "Finds its period's version",
                "Facts wrongly join current",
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
          ar: "خطأ: فتح نسخة جديدة دون إغلاق الحالية",
          en: "Mistake: opening a new version without closing current",
        },
        body: {
          ar: "نسختان حاليتان تدعيان الحقيقة وبحث اليوم غامض؛ الإغلاق والفتح معاملة واحدة.",
          en: "Two current versions claim truth and today's lookup is ambiguous; close and open are one transaction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ربط حقائق قديمة بالنسخة الحالية",
          en: "Mistake: joining old facts to the current version",
        },
        body: {
          ar: "يمحو التاريخ الذي بنيت النوع 2 لحفظه؛ ابحث دائمًا بتاريخ الحقيقة.",
          en: "It erases the history Type 2 was built to preserve; always look up by fact date.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فجوة يوم بين الإغلاق والفتح",
          en: "Mistake: a one-day gap between close and open",
        },
        body: {
          ar: "حقائق يوم الفجوة بلا نسخة تختفي أو ترتبط بالمجهول؛ الفترات متصلة بلا فجوات.",
          en: "Gap-day facts have no version, vanishing or joining Unknown; periods are contiguous, gapless.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: انتقال ثانٍ لسارة",
          en: "Exercise: Sara's second move",
        },
        prompt: {
          ar: "سارة تنتقل من الجيزة إلى الإسكندرية في 2027-03-01. نفذ رقصة النوع 2 كاملة مع فحص النسخة الحالية وبحث حقيقة بتاريخ 2026-06-01.",
          en: "Sara moves from Giza to Alexandria on 2027-03-01. Execute the full Type 2 dance with current-version check and a fact lookup dated 2026-06-01.",
        },
        requirements: {
          ar: ["إغلاق وفتح بفترات متصلة.", "فحص وبحث بتاريخ بمخرجات مفسرة."],
          en: [
            "Close and open with contiguous periods.",
            "Check and by-date lookup with interpreted output.",
          ],
        },
        hint: {
          ar: "نهاية الجيزة 2027-02-28 وبداية الإسكندرية 2027-03-01.",
          en: "Giza ends 2027-02-28, Alexandria starts 2027-03-01.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER, city TEXT, effective_from TEXT, effective_to TEXT, is_current INTEGER);\nINSERT INTO dim_customer VALUES (1,7,'Cairo','2025-01-01','2025-12-31',0),(2,7,'Giza','2026-01-01','9999-12-31',1);\nUPDATE dim_customer SET effective_to='2027-02-28', is_current=0 WHERE natural_key=7 AND is_current=1;\nINSERT INTO dim_customer VALUES (3,7,'Alexandria','2027-03-01','9999-12-31',1);\nSELECT customer_key, city FROM dim_customer WHERE natural_key=7 AND '2026-06-01' BETWEEN effective_from AND effective_to;",
          explanation: {
            ar: "حقيقة 2026 تجد نسخة الجيزة بمفتاح 2 رغم أن الحالية الإسكندرية؛ التاريخ يعمل.",
            en: "A 2026 fact finds the Giza version key 2 although current is Alexandria; history works.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كشف فجوة زمنية",
          en: "Exercise: detect a time gap",
        },
        prompt: {
          ar: "اكتب استعلامًا يكشف أي مفتاح طبيعي فتراته غير متصلة، بجدول تجريبي فيه فجوة مقصودة، واشرح أثر الفجوة على الحقائق.",
          en: "Write a query detecting any natural key with non-contiguous periods, on sample data with a deliberate gap, and explain the gap's effect on facts.",
        },
        requirements: {
          ar: ["كشف آلي لا فحص عيني.", "تعليل أثر الفجوة على بحث الحقائق."],
          en: [
            "Automated detection, not eyeballing.",
            "Reasoning on the gap's effect on fact lookup.",
          ],
        },
        hint: {
          ar: "قارن نهاية كل نسخة ببداية التي تليها لنفس المفتاح.",
          en: "Compare each version's end with the next version's start for the same key.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE dim_customer (customer_key INTEGER PRIMARY KEY, natural_key INTEGER, effective_from TEXT, effective_to TEXT);\nINSERT INTO dim_customer VALUES (1,7,'2025-01-01','2025-12-31'),(2,7,'2026-02-01','9999-12-31');\nSELECT a.natural_key, a.effective_to AS prev_end, b.effective_from AS next_start\nFROM dim_customer a JOIN dim_customer b ON b.natural_key=a.natural_key\n  AND b.effective_from > a.effective_to\nWHERE date(a.effective_to,'+1 day') <> b.effective_from;",
          explanation: {
            ar: "فجوة يناير 2026 مكشوفة؛ حقائق ذلك الشهر بلا نسخة فتختفي أو ترتبط بالمجهول.",
            en: "The January 2026 gap is exposed; that month's facts have no version, vanishing or joining Unknown.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نوع 1 تحديث واحد يسري تاريخيًا، للتصحيح فقط.",
      "نوع 3 انقل الحالي للسابق قبل كتابة الجديد.",
      "نوع 2 إغلاق وفتح بمعاملة واحدة وفترات متصلة.",
      "بحث الحقائق بتاريخها داخل فترة السريان دائمًا.",
      "فحص نسخة حالية واحدة بعد كل تحميل بلا استثناء.",
    ],
    takeawaysEn: [
      "Type 1 is one update applying historically, for corrections only.",
      "Type 3: move current to previous before writing new.",
      "Type 2: close and open in one transaction, contiguous periods.",
      "Always look up facts by their date inside the effective period.",
      "Check exactly one current version after every load, no exceptions.",
    ],
    glossary: [
      {
        term: "علم الحالي (Current Flag)",
        definition: {
          ar: "عمود يميز أحدث نسخة في النوع 2 بقيمة 1.",
          en: "A column marking the latest Type 2 version with value 1.",
        },
      },
      {
        term: "المعاملة (Transaction)",
        definition: {
          ar: "مجموعة خطوات تنجح معًا أو تفشل معًا بلا حالة وسطى.",
          en: "Steps succeeding or failing together with no middle state.",
        },
      },
      {
        term: "لقطة dbt (dbt Snapshot)",
        definition: {
          ar: "أتمتة dbt لرقصة النوع 2 بإعلان مفاتيح وأعمدة تتبع.",
          en: "dbt automation of the Type 2 dance by declaring keys and tracked columns.",
        },
      },
      {
        term: "عبارة MERGE (MERGE Statement)",
        definition: {
          ar: "دمج تغييرات مصدر في هدف بإغلاق وفتح وتحديث.",
          en: "Merging source changes into a target with close, open, update.",
        },
      },
      {
        term: "البحث بتاريخ الحقيقة (By-Date Lookup)",
        definition: {
          ar: "إيجاد نسخة البُعد السارية في تاريخ الحقيقة لا الحالية.",
          en: "Finding the dimension version effective on the fact's date, not current.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- نوع 3: سابق وحالي بعبارة واحدة آمنة الترتيب\nCREATE TABLE dim_branch (branch_key INTEGER PRIMARY KEY, branch_name TEXT,\n  region_previous TEXT, region_current TEXT);\nINSERT INTO dim_branch VALUES (1,'Nasr City',NULL,'Greater Cairo');\nUPDATE dim_branch\nSET region_previous = region_current, region_current = 'Cairo Metro'\nWHERE branch_key = 1;\nSELECT branch_name, region_previous, region_current FROM dim_branch;",
    quiz: [
      {
        questionAr:
          "فتحت نسخة نوع 2 جديدة ونسيت إغلاق الحالية. الفحص الذي يكشف؟",
        questionEn:
          "You opened a new Type 2 version and forgot closing current. Which check exposes it?",
        optionsAr: [
          "مجموع المبيعات",
          "عدد النسخ الحالية لكل مفتاح طبيعي أكبر من واحد",
          "عدد أعمدة الجدول",
          "اسم البُعد",
        ],
        optionsEn: [
          "Sales total",
          "Current-version count per natural key exceeds one",
          "Table column count",
          "Dimension name",
        ],
        answer: 1,
        explanationAr: "نسختان حاليتان خطأ بنيوي يكشفه عد العلم الحالي.",
        explanationEn:
          "Two current versions is a structural error exposed by counting the current flag.",
      },
      {
        questionAr: "حقيقة بيع في 2025 وعميل انتقل 2026. مفتاحها يرتبط؟",
        questionEn: "A 2025 sale fact; customer moved in 2026. Its key joins?",
        optionsAr: [
          "النسخة الحالية 2026 دائمًا",
          "صف المجهول",
          "لا شيء",
          "نسخة 2025 بفترة سريانها",
        ],
        optionsEn: [
          "Always the current 2026 version",
          "The unknown row",
          "Nothing",
          "The 2025 version by its effective period",
        ],
        answer: 3,
        explanationAr: "البحث بتاريخ الحقيقة يحفظ التاريخ كما حدث.",
        explanationEn: "By-fact-date lookup preserves history as it happened.",
      },
      {
        questionAr: "نهاية نسخة 2025-12-31 وبداية التالية 2026-02-01. المشكلة؟",
        questionEn: "Version ends 2025-12-31, next starts 2026-02-01. Problem?",
        optionsAr: [
          "فجوة يناير: حقائقه بلا نسخة",
          "لا مشكلة إطلاقًا",
          "تداخل فترات",
          "علم حالي مكرر حتمًا",
        ],
        optionsEn: [
          "January gap: its facts have no version",
          "No problem at all",
          "Period overlap",
          "Necessarily duplicated current flag",
        ],
        answer: 0,
        explanationAr: "الفترات المتصلة بلا فجوات شرط سلامة النوع 2.",
        explanationEn:
          "Contiguous gapless periods are a Type 2 integrity condition.",
      },
      {
        questionAr: "أداة dbt Snapshot تؤتمت ماذا؟",
        questionEn: "What does a dbt Snapshot automate?",
        optionsAr: [
          "كتابة تقارير الإدارة",
          "حذف التاريخ القديم",
          "رقصة النوع 2: إغلاق وفتح بفترات سريان",
          "تصميم الأسئلة التجارية، دون حاجة لتوثيق أو فحص",
        ],
        optionsEn: [
          "Writing management reports",
          "Deleting old history",
          "The Type 2 dance: close and open with effective periods",
          "Designing business questions, with no documentation or checks",
        ],
        answer: 2,
        explanationAr: "الأداة تنفذ النمط؛ فهمك يدقق مخرجاتها.",
        explanationEn:
          "The tool executes the pattern; your understanding audits its output.",
      },
    ],
  },
];
