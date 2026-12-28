import type { CourseLesson } from "@/data/course-types";

export const sqlUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "join-types-self-anti",
    titleAr:
      "أنواع الربط المتقدمة (Advanced Joins): ذاتي (Self) وضدّي (Anti) ومتقاطع (Cross) وكامل (Full)",
    titleEn: "Advanced join types: self, anti, cross, and full",
    summaryAr:
      "نكمل خريطة الربط: الربط الذاتي لشجرة الموظفين ومديريهم، والربط ضدّي لمن لا مقابل له — عملاء بلا طلبات ومنتجات لم تُبع — بـLEFT JOIN مع IS NULL أو NOT EXISTS، والمتقاطع لتوليد التركيبات، والكامل لمطابقة مصدرين. مع مقارنة أداء ووضوح بين الصيغ المكافئة.",
    summaryEn:
      "Completing the join map: self-join for the employee-manager tree, anti-join for the unmatched—customers without orders, never-sold products—via LEFT JOIN with IS NULL or NOT EXISTS, cross join for generating combinations, and full join for reconciling two sources. With performance and clarity comparisons between equivalent forms.",
    duration: "60 دقيقة",
    source: "https://www.sqlite.org/lang_select.html",
    prerequisitesAr: [
      "الدرس السابق: INNER وLEFT وشرط ON مقابل WHERE.",
      "جدول employees بمفتاحه الذاتي manager_id.",
    ],
    prerequisitesEn: [
      "Previous lesson: INNER, LEFT, and ON versus WHERE conditions.",
      "The employees table with its self-referencing manager_id.",
    ],
    objectivesAr: [
      "ربط جدول بنفسه بأسماء مستعارة لشجرة الإدارة.",
      "بناء ربط ضدّي بصيغتين واختيار الأسلم مع NULL.",
      "استخدام CROSS JOIN لتوليد تركيبات مضبوطة الحجم.",
      "مطابقة مصدرين بـFULL JOIN أو محاكاته في SQLite.",
      "تقدير حجم النتيجة قبل تشغيل ربط واسع.",
    ],
    objectivesEn: [
      "Self-join a table with aliases for the management tree.",
      "Build an anti-join two ways and pick the NULL-safe one.",
      "Use CROSS JOIN to generate size-controlled combinations.",
      "Reconcile two sources with FULL JOIN or its SQLite emulation.",
      "Estimate result size before running a wide join.",
    ],
    explanationAr: [
      "الربط الذاتي (Self-Join) ربط الجدول بنفسه بدورين: employees e للموظف وemployees m للمدير، بشرط m.id = e.manager_id. LEFT JOIN تبقي من لا مدير له — هدى وطارق في قمتا الشجرتين — بمدير NULL. النمط نفسه يخدم مقارنات داخل الجدول: منتجات أغلى من منتج معين، أو طلبات العميل نفسه المتتالية.",
      "الربط ضدّي (Anti-Join) سؤال «من لا مقابل له؟»: عملاء بلا طلبات، منتجات لم تُبع قط، طلبات بلا بنود. صيغتان: LEFT JOIN مع WHERE o.id IS NULL، أو NOT EXISTS باستعلام فرعي مرتبط. كلتاهما آمنة مع NULL بخلاف NOT IN التي تنهار إن وجد NULL واحد في القائمة. اختر NOT EXISTS غالبًا لأنها تعبّر عن القصد مباشرة وتتوقف عند أول مقابل.",
      "الجداء الديكارتي (CROSS JOIN) مقصود: كل مقاس بكل لون لتوليد متغيرات منتج، أو كل يوم بكل فرع لهيكل تقويم تقارير. خطره الحجم: ألف ب ألف مليون صف. قدّر الحجم قبل التشغيل وقيّد الطرفين بتصفية مبكرة. وهو الصورة الصريحة لما يحدث خطأً عند نسيان ON.",
      "الربط الكامل (FULL JOIN) يبقي غير المتطابق من الطرفين: مطابقة كشف بنك بسجلات محاسبية لاكتشاف فروق الجهتين. PostgreSQL تدعمه مباشرة؛ SQLite أضافته في إصدارات حديثة (3.39+)، وقبلها يُحاكى بـLEFT JOIN مع UNION وRIGHT معكوسة. معرفة المحاكاة تنقذك على محركات قديمة، لكن تحقق من إصدار محركك أولًا.",
    ],
    explanationEn: [
      "A self-join joins a table to itself in two roles: employees e for the employee and employees m for the manager, with m.id = e.manager_id. LEFT JOIN keeps those with no manager—Huda and Tariq atop the two trees—with NULL manager. The same pattern serves intra-table comparisons: products pricier than a given product, or a customer's consecutive orders.",
      "An anti-join asks 'who has no match?': customers without orders, never-sold products, orders without items. Two forms: LEFT JOIN with WHERE o.id IS NULL, or NOT EXISTS with a correlated subquery. Both are NULL-safe, unlike NOT IN which collapses if one NULL is in the list. Prefer NOT EXISTS usually because it states intent directly and stops at the first match.",
      "CROSS JOIN is a deliberate Cartesian product: every size with every color generating product variants, or every day with every branch for a report calendar skeleton. Its danger is size: a thousand by a thousand is a million rows. Estimate size before running and filter both sides early. It is the explicit form of what happens accidentally when ON is forgotten.",
      "FULL JOIN keeps unmatched rows from both sides: reconciling a bank statement against accounting records to find differences on either side. PostgreSQL supports it directly; SQLite added it in recent versions (3.39+), before which it is emulated with LEFT JOIN plus UNION and a reversed RIGHT. Knowing the emulation rescues you on old engines, but check your engine version first.",
    ],
    sections: [
      {
        title: {
          ar: "شجرة الموظفين والمديرين",
          en: "The employee-manager tree",
        },
        paragraphs: {
          ar: [
            "الجدول نفسه بدورين وأسماء مستعارة معبرة: e موظف وm مدير. من لا مدير له يظهر بفراغ هو قمة شجرة، لا خطأ بيانات.",
            "امتداد طبيعي: عدّ مرؤوسي كل مدير بتجميع على manager_id، أو سلسلة إدارة كاملة بـCTE تكرارية في الدرس التاسع.",
          ],
          en: [
            "The same table in two roles with expressive aliases: e employee, m manager. Whoever has no manager shows blank—they are a tree top, not a data error.",
            "Natural extension: count each manager's reports by grouping on manager_id, or a full management chain with recursive CTE in lesson nine.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT e.name AS employee, m.name AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id\nORDER BY e.id;",
          explanation: {
            ar: "ربط ذاتي يحوّل مفتاحًا ذاتيًا إلى شجرة مقروءة.",
            en: "Self-join turning a self-key into a readable tree.",
          },
          expectedOutput:
            "Huda Samir|\nKarim Adel|Huda Samir\nNour Fathi|Huda Samir\nTariq Aziz|\nRana Mostafa|Tariq Aziz",
        },
        table: {
          title: {
            ar: "قرار: أي صيغة ربط ضدّي؟",
            en: "Decision: which anti-join form?",
          },
          headers: {
            ar: ["الصيغة", "متى تختارها", "ملاحظة"],
            en: ["Form", "When to choose", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "NOT EXISTS",
                "الافتراضي الآمن",
                "يتوقف عند أول مقابل وآمن مع NULL",
              ],
              cellsEn: [
                "NOT EXISTS",
                "Safe default",
                "Stops at first match, NULL-safe",
              ],
            },
            {
              cellsAr: [
                "LEFT JOIN + IS NULL",
                "تحتاج أعمدة من اليسار فقط غالبًا",
                "واضحة لمن يعرف الربط",
              ],
              cellsEn: [
                "LEFT JOIN + IS NULL",
                "Mostly need left columns",
                "Clear to join-fluent readers",
              ],
            },
            {
              cellsAr: [
                "NOT IN",
                "تجنبها مع أعمدة قابلة لـNULL",
                "تنهار بصمت عند NULL واحد",
              ],
              cellsEn: [
                "NOT IN",
                "Avoid with nullable columns",
                "Collapses silently with one NULL",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: أسماء مستعارة معبرة في الربط الذاتي",
            en: "Tip: expressive aliases in self-joins",
          },
          body: {
            ar: "e وm أو emp وmgr تجعل الشرط مقروءًا؛ a وb تدعو لقلب الاتجاه خطأً.",
            en: "e and m or emp and mgr keep the condition readable; a and b invite reversing direction by mistake.",
          },
        },
      },
      {
        title: {
          ar: "من لا مقابل له: عملاء ومنتجات",
          en: "The unmatched: customers and products",
        },
        paragraphs: {
          ar: [
            "عملاء بلا أي طلب بـNOT EXISTS: يوسف وحده. ومنتجات لم تظهر في أي بند طلب: كل منتجاتنا بيعت مرة على الأقل فالنتيجة فارغة — إجابة صحيحة يجب ألا تخيفك.",
            "الربط ضدّي أداة جودة بيانات: طلبات بلا بنود، وبنود بلا طلب، وسجلات يتيمة تكشف كسر تكامل قبل أن يصل للتقرير.",
          ],
          en: [
            "Customers with no orders via NOT EXISTS: Yusuf alone. Products never appearing in any order item: all our products sold at least once, so the result is empty—a correct answer that should not scare you.",
            "Anti-join is a data-quality tool: orders without items, items without orders, orphan records exposing broken integrity before it reaches a report.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT c.name\nFROM customers c\nWHERE NOT EXISTS (\n  SELECT 1 FROM orders o WHERE o.customer_id = c.id\n);\nSELECT p.name FROM products p\nLEFT JOIN order_items oi ON oi.product_id = p.id\nWHERE oi.product_id IS NULL;",
          explanation: {
            ar: "صيغتا الربط ضدّي الآمنتان مع NULL.",
            en: "The two NULL-safe anti-join forms.",
          },
          expectedOutput: "Yusuf Nasser",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: نتيجة فارغة قد تكون الإجابة الصحيحة",
            en: "Warning: an empty result can be the correct answer",
          },
          body: {
            ar: "لا «تصلح» استعلامًا يعيد صفر صفوف قبل التحقق أن الصفر هو الحقيقة؛ اختبر بصف تعرف أنه يجب أن يظهر.",
            en: "Do not 'fix' a query returning zero rows before verifying zero is the truth; test with a row you know should appear.",
          },
        },
      },
      {
        title: {
          ar: "تركيبات مضبوطة ومطابقة مصدرين",
          en: "Controlled combinations and source reconciliation",
        },
        paragraphs: {
          ar: [
            "CROSS JOIN بين فئاتنا الثلاث وحالات الطلب الأربع تولّد هيكل تقرير 12 خلية تملؤه التجميعات لاحقًا حتى للخلايا الصفرية. الحجم محسوب قبل التشغيل: 3×4.",
            "ولمطابقة مصدرين FULL JOIN تكشف ما في اليسار فقط وما في اليمين فقط وما تطابق، وهي أداة تسوية مالية أساسية.",
          ],
          en: [
            "CROSS JOIN between our three categories and four order statuses generates a 12-cell report skeleton that aggregation later fills, including zero cells. Size computed before running: 3×4.",
            "For reconciling two sources, FULL JOIN reveals left-only, right-only, and matched—the basic financial reconciliation tool.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT c.name AS category, s.status\nFROM categories c\nCROSS JOIN (SELECT 'paid' AS status UNION ALL SELECT 'pending'\n            UNION ALL SELECT 'shipped' UNION ALL SELECT 'cancelled') s\nORDER BY c.name, s.status;",
          explanation: {
            ar: "هيكل تقرير كامل الخلايا بجداء مقصود صغير.",
            en: "A complete-cell report skeleton via a small deliberate product.",
          },
          expectedOutput: "12 rows: 3 categories x 4 statuses",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: احسب حجم الجداء قبل تشغيله",
            en: "Warning: compute product size before running it",
          },
          body: {
            ar: "طرفان بألف صف مليون نتيجة؛ صفِّ مبكرًا أو أعد التفكير قبل CROSS JOIN واسعة.",
            en: "Two thousand-row sides make a million results; filter early or rethink before a wide CROSS JOIN.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب اتجاه الربط الذاتي",
          en: "Mistake: reversing self-join direction",
        },
        body: {
          ar: "m.id = e.manager_id غير e.id = m.manager_id؛ الأسماء المعبرة والاختبار بقمة شجرة يكشفان القلب.",
          en: "m.id = e.manager_id differs from e.id = m.manager_id; expressive aliases and testing a tree top expose reversal.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NOT IN ضدّيًا مع NULL محتمل",
          en: "Mistake: NOT IN anti-join with possible NULL",
        },
        body: {
          ar: "نتيجة فارغة صامتة مضللة؛ NOT EXISTS أو LEFT JOIN مع IS NULL آمنتان.",
          en: "A silently misleading empty result; NOT EXISTS or LEFT JOIN with IS NULL are safe.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CROSS JOIN بلا تقدير حجم",
          en: "Mistake: CROSS JOIN without size estimate",
        },
        body: {
          ar: "انفجار صفوف يجمّد الجلسة؛ اضرب حجمي الطرفين ذهنيًا أولًا.",
          en: "Row explosion freezes the session; multiply both sides' sizes mentally first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مرؤوسو كل مدير",
          en: "Exercise: each manager's reports",
        },
        prompt: {
          ar: "اعرض كل مدير وعدد مرؤوسيه المباشرين، بمن فيهم من لا مرؤوس له من الموظفين، مرتبًا بالعدد تنازليًا.",
          en: "List each employee as potential manager with their direct-report count, including those with none, ordered by count descending.",
        },
        requirements: {
          ar: ["ربط ذاتي LEFT وعدّ غير المفقود.", "تجميع بمفتاح الموظف واسمه."],
          en: [
            "LEFT self-join with non-NULL counting.",
            "Group by employee key and name.",
          ],
        },
        hint: {
          ar: "employees m LEFT JOIN employees e ON e.manager_id = m.id.",
          en: "employees m LEFT JOIN employees e ON e.manager_id = m.id.",
        },
        solution: {
          language: "sql",
          code: "SELECT m.name AS manager, COUNT(e.id) AS reports\nFROM employees m\nLEFT JOIN employees e ON e.manager_id = m.id\nGROUP BY m.id, m.name\nORDER BY reports DESC, m.name;",
          explanation: {
            ar: "هدى مرؤوسان وطارق واحد والباقون صفر؛ شجرة الإدارة في أرقام.",
            en: "Huda has two reports, Tariq one, the rest zero; the management tree in numbers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طلبات بلا بنود",
          en: "Exercise: orders without items",
        },
        prompt: {
          ar: "اكتب فحص جودة بيانات يعيد الطلبات التي لا بنود لها بصيغة NOT EXISTS، واشرح لماذا نتيجته الفارغة في بياناتنا خبر جيد.",
          en: "Write a data-quality check returning orders with no items using NOT EXISTS, and explain why its empty result on our data is good news.",
        },
        requirements: {
          ar: ["استعلام فرعي مرتبط بـorder_id.", "تعليق يفسر النتيجة الفارغة."],
          en: [
            "Correlated subquery on order_id.",
            "A comment explaining the empty result.",
          ],
        },
        hint: {
          ar: "NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.order_id = o.id).",
          en: "NOT EXISTS (SELECT 1 FROM order_items oi WHERE oi.order_id = o.id).",
        },
        solution: {
          language: "sql",
          code: "-- Empty result = every order has items: integrity holds\nSELECT o.id, o.status\nFROM orders o\nWHERE NOT EXISTS (\n  SELECT 1 FROM order_items oi WHERE oi.order_id = o.id\n);",
          explanation: {
            ar: "صفر صفوف يعني كل طلب له بنود؛ الفحص نفسه يبقى في خط جودة البيانات دوريًا.",
            en: "Zero rows means every order has items; keep the check itself in periodic data-quality runs.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الربط الذاتي أدوار متعددة لجدول واحد بأسماء معبرة.",
      "الضدّي بـNOT EXISTS آمن مع NULL ويعبّر عن القصد.",
      "CROSS JOIN تركيبات مقصودة بحجم محسوب مسبقًا.",
      "FULL JOIN مطابقة مصدرين وكشف فروق الجهتين.",
      "النتيجة الفارغة قد تكون الحقيقة؛ تحقق قبل الإصلاح.",
    ],
    takeawaysEn: [
      "Self-join is multiple roles for one table with expressive aliases.",
      "Anti-join via NOT EXISTS is NULL-safe and states intent.",
      "CROSS JOIN is deliberate combinations with precomputed size.",
      "FULL JOIN reconciles two sources and exposes both-side differences.",
      "An empty result may be the truth; verify before fixing.",
    ],
    glossary: [
      {
        term: "Self-join",
        definition: {
          ar: "ربط جدول بنفسه بدورين مختلفين.",
          en: "Joining a table to itself in two roles.",
        },
      },
      {
        term: "Anti-join",
        definition: {
          ar: "إيجاد صفوف بلا مقابل في جدول آخر.",
          en: "Finding rows with no match in another table.",
        },
      },
      {
        term: "CROSS JOIN",
        definition: {
          ar: "جداء ديكارتي مقصود كل صف بكل صف.",
          en: "Deliberate Cartesian product, every row with every row.",
        },
      },
      {
        term: "FULL JOIN",
        definition: {
          ar: "إبقاء غير المتطابق من الطرفين معًا.",
          en: "Keeping unmatched rows from both sides.",
        },
      },
      {
        term: "Reconciliation",
        definition: {
          ar: "مطابقة مصدرين وكشف فروقهما.",
          en: "Matching two sources and exposing their differences.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: self-join management tree\nSELECT e.name AS employee,\n       e.department,\n       COALESCE(m.name, '(top)') AS manager\nFROM employees e\nLEFT JOIN employees m ON m.id = e.manager_id\nORDER BY e.department, e.name;",
    quiz: [
      {
        questionAr: "موظفون ومديروهم بمن لا مدير له. الصيغة الصحيحة؟",
        questionEn:
          "Employees and their managers including those with none. Correct form?",
        optionsAr: [
          "employees e LEFT JOIN employees m ON m.id = e.manager_id",
          "employees e JOIN employees m ON e.id = m.id",
          "CROSS JOIN بين الموظفين",
          "GROUP BY manager_id فقط",
        ],
        optionsEn: [
          "employees e LEFT JOIN employees m ON m.id = e.manager_id",
          "employees e JOIN employees m ON e.id = m.id",
          "CROSS JOIN of employees",
          "GROUP BY manager_id only",
        ],
        answer: 0,
        explanationAr:
          "ربط ذاتي LEFT بمفتاح المدير يبقي قمم الشجرة بمدير مفقود.",
        explanationEn:
          "A LEFT self-join on the manager key keeps tree tops with missing manager.",
      },
      {
        questionAr: "عملاء بلا طلبات مع احتمال NULL في customer_id. الأسلم؟",
        questionEn:
          "Customers without orders where customer_id may contain NULL. Safest?",
        optionsAr: ["NOT IN", "NOT EXISTS", "IN", "BETWEEN"],
        optionsEn: ["NOT IN", "NOT EXISTS", "IN", "BETWEEN"],
        answer: 1,
        explanationAr: "NOT EXISTS آمنة مع NULL بينما NOT IN تنهار بصمت.",
        explanationEn:
          "NOT EXISTS is NULL-safe while NOT IN collapses silently.",
      },
      {
        questionAr: "CROSS JOIN بين 1000 منتج و1000 عميل يعيد؟",
        questionEn:
          "CROSS JOIN between 1000 products and 1000 customers returns?",
        optionsAr: ["2000 صف", "1000 صف", "مليون صف", "خطأ دائمًا"],
        optionsEn: [
          "2000 rows",
          "1000 rows",
          "One million rows",
          "Always an error",
        ],
        answer: 2,
        explanationAr: "الجداء يضرب الحجمين؛ قدّر قبل التشغيل.",
        explanationEn: "The product multiplies sizes; estimate before running.",
      },
      {
        questionAr: "مطابقة كشف بنك بسجلات محاسبية لكشف فروق الجهتين تحتاج؟",
        questionEn:
          "Reconciling a bank statement with accounting records to find both-side differences needs?",
        optionsAr: ["INNER JOIN", "CROSS JOIN", "ربطًا ذاتيًا", "FULL JOIN"],
        optionsEn: ["INNER JOIN", "CROSS JOIN", "A self-join", "FULL JOIN"],
        answer: 3,
        explanationAr: "FULL يبقي غير المتطابق من الطرفين فيظهر كل فرق.",
        explanationEn:
          "FULL keeps unmatched from both sides so every difference shows.",
      },
    ],
  },
  {
    slug: "subqueries",
    titleAr:
      "الاستعلامات الفرعية (Subqueries): أسئلة داخل أسئلة بمستويات متعددة",
    titleEn: "Subqueries: questions inside questions at multiple levels",
    summaryAr:
      "الاستعلام الفرعي استعلام داخل استعلام: قياسي يعيد قيمة واحدة للمقارنة بمتوسط، وصفّي مع IN وEXISTS، ومشتق في FROM كجدول مؤقت، ومرتبط يُقيَّم لكل صف خارجي. نتقن اختيار الصيغة الأوضح، ومتى يحوّل المحرك الفرعي إلى ربط، وفخاخ تعدد الصفوف وNULL.",
    summaryEn:
      "A subquery is a query inside a query: scalar returning one value to compare against an average, row-wise with IN and EXISTS, derived in FROM as a temporary table, and correlated evaluated per outer row. We master choosing the clearest form, when the engine rewrites subqueries as joins, and multi-row and NULL traps.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_expr.html",
    prerequisitesAr: [
      "الدروس السابقة: ربط ضدّي وتجميع وتصفية.",
      "تعرف NOT EXISTS من الدرس السابق.",
    ],
    prerequisitesEn: [
      "Previous lessons: anti-join, aggregation, and filtering.",
      "You know NOT EXISTS from the previous lesson.",
    ],
    objectivesAr: [
      "مقارنة بقيمة قياسية من استعلام فرعي كالمتوسط العام.",
      "تصفية بـIN وEXISTS وفهم فرق دلالتهما مع NULL.",
      "بناء جدول مشتق في FROM وتجميع فوق تجميع.",
      "كتابة استعلام فرعي مرتبط وقراءة خطته بوعي بالكلفة.",
      "إعادة صياغة فرعي كربط أو CTE عند تحسين الوضوح.",
    ],
    objectivesEn: [
      "Compare against a scalar subquery value like the overall average.",
      "Filter with IN and EXISTS and understand their NULL semantics.",
      "Build a derived table in FROM and aggregate over aggregation.",
      "Write a correlated subquery aware of its cost.",
      "Rewrite a subquery as a join or CTE when clarity improves.",
    ],
    explanationAr: [
      "الاستعلام الفرعي القياسي (Scalar Subquery) يعيد قيمة واحدة: منتجات أغلى من متوسط الأسعار بـWHERE price > (SELECT AVG(price) FROM products). إن أعاد أكثر من صف أو عمود انهار الاستعلام خطأً، وهو صمام أمان جيد. يُقيَّم مرة واحدة غالبًا لأن لا ارتباط له بالصف الخارجي، فكلفته زهيدة.",
      "فرعي القائمة (List Subquery) مع IN: عملاء طلبوا منتجًا معينًا عبر سلسلة مفاتيح. وEXISTS تختبر وجود مقابل دون جلب قيم، وتتوقف عند أول تطابق، وآمنة مع NULL. الفرق الدلالي: IN تقارن قيمًا فتتأثر بـNULL، وEXISTS تختبر وجود صفوف فقط. للربط ضدّي والإثباتي اختر EXISTS افتراضيًا.",
      "الجدول المشتق (Derived Table) فرعي في FROM باسم مستعار: احسب إيراد كل عميل في الداخل ثم صفِّ أو رتّب أو وسّط في الخارج — تجميع فوق تجميع لا تستطيعه جملة واحدة. هو بذرة فكرة CTE في الدرس التالي التي تسمي الخطوات وتجعلها مقروءة من الأعلى للأسفل.",
      "المرتبط (Correlated Subquery) يشير لعمود خارجي فيُقيَّم منطقيًا لكل صف: منتجات أغلى من متوسط فئتها، لا المتوسط العام. المحرك قد يعيد صياغته ربطًا أو ينفذه صفًا صفًا؛ على جداول كبيرة راقب الخطة بـEXPLAIN. قاعدة الاختيار: أوضح صيغة تعبّر عن السؤال، وقيّس قبل التحسين، ولا تكدّس فرعيات متداخلة بلا أسماء — CTE تنقذ القراءة.",
    ],
    explanationEn: [
      "A scalar subquery returns one value: products pricier than the average price via WHERE price > (SELECT AVG(price) FROM products). If it returns more than one row or column the query errors—a good safety valve. It usually evaluates once because it does not depend on the outer row, so its cost is trivial.",
      "A list subquery with IN: customers who ordered a specific product through a key chain. EXISTS tests for a match without fetching values, stops at the first hit, and is NULL-safe. Semantic difference: IN compares values so NULL affects it; EXISTS only tests row existence. For anti- and semi-joins choose EXISTS by default.",
      "A derived table is a subquery in FROM with an alias: compute each customer's revenue inside, then filter, sort, or average outside—aggregation over aggregation that one clause cannot do. It is the seed of the CTE idea next lesson, which names steps and reads top to bottom.",
      "A correlated subquery references an outer column and logically evaluates per row: products pricier than their own category's average, not the global one. The engine may rewrite it as a join or execute row by row; on large tables watch the plan with EXPLAIN. Selection rule: the clearest form expressing the question, measure before optimizing, and never stack unnamed nested subqueries—CTEs rescue readability.",
    ],
    sections: [
      {
        title: {
          ar: "أغلى من المتوسط العام",
          en: "Pricier than the overall average",
        },
        paragraphs: {
          ar: [
            "متوسط أسعار منتجاتنا نحو 73.6، فلا يتجاوزه إلا لوحة المفاتيح والكرسي. الفرعي القياسي يحسب العتبة من البيانات نفسها فلا رقم سحري يقدُم مع تغير الأسعار.",
            "قارن بكتابة العتبة يدويًا: أول تحديث سعر يجعل الاستعلام كاذبًا بصمت.",
          ],
          en: [
            "Our average product price is about 73.6, exceeded only by the keyboard and chair. The scalar subquery computes the threshold from the data itself, so no magic number ages as prices change.",
            "Compare hard-coding the threshold: the first price update silently falsifies the query.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT name, price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price;",
          explanation: {
            ar: "عتبة محسوبة من البيانات لا رقم سحري ثابت.",
            en: "A threshold computed from data, not a fixed magic number.",
          },
          expectedOutput: "Mechanical Keyboard|89.0\nErgonomic Chair|199.0",
        },
        table: {
          title: {
            ar: "قرار: أي شكل فرعي؟",
            en: "Decision: which subquery shape?",
          },
          headers: {
            ar: ["السؤال", "الشكل", "مثال"],
            en: ["Question", "Shape", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "مقارنة بقيمة واحدة محسوبة",
                "قياسي",
                "أغلى من المتوسط",
              ],
              cellsEn: [
                "Compare to one computed value",
                "Scalar",
                "Pricier than average",
              ],
            },
            {
              cellsAr: [
                "وجود مقابل من عدمه",
                "EXISTS / NOT EXISTS",
                "عملاء طلبوا فعلًا",
              ],
              cellsEn: [
                "Whether a match exists",
                "EXISTS / NOT EXISTS",
                "Customers who actually ordered",
              ],
            },
            {
              cellsAr: [
                "تجميع فوق تجميع",
                "مشتق في FROM أو CTE",
                "متوسط إيراد العملاء",
              ],
              cellsEn: [
                "Aggregation over aggregation",
                "Derived table or CTE",
                "Average customer revenue",
              ],
            },
            {
              cellsAr: [
                "عتبة تختلف بكل مجموعة",
                "مرتبط أو ربط بتجميع",
                "أغلى من متوسط فئته",
              ],
              cellsEn: [
                "Threshold varying per group",
                "Correlated or join to aggregate",
                "Pricier than its category average",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: رقم سحري بدل فرعي محسوب",
            en: "Warning: magic number instead of computed subquery",
          },
          body: {
            ar: "عتبة مكتوبة يدويًا تقدُم مع أول تغير بيانات؛ احسبها من البيانات أو سمِّها معاملًا واضحًا.",
            en: "A hand-written threshold ages at the first data change; compute it from data or name it a clear parameter.",
          },
        },
      },
      {
        title: {
          ar: "تجميع فوق تجميع بجدول مشتق",
          en: "Aggregation over aggregation with a derived table",
        },
        paragraphs: {
          ar: [
            "متوسط إيراد العميل الواحد يحتاج خطوتين: إيراد كل عميل أولًا، ثم متوسط الإيرادات. الجدول المشتق يسمي الخطوة الأولى r ويعاملها جدولًا.",
            "هذا النمط — لخّص ثم لخّص الملخص — قلب تحليل العملاء والمنتجات والفترات.",
          ],
          en: [
            "Average revenue per customer needs two steps: each customer's revenue first, then the average of revenues. The derived table names step one r and treats it as a table.",
            "This pattern—summarize, then summarize the summary—is the heart of customer, product, and period analytics.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT ROUND(AVG(revenue), 2) AS avg_customer_revenue\nFROM (\n  SELECT o.customer_id,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o\n  JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.customer_id\n) r;",
          explanation: {
            ar: "إيراد كل عميل داخلًا ومتوسطه خارجًا بخطوتين واضحتين.",
            en: "Per-customer revenue inside, its average outside, in two clear steps.",
          },
          expectedOutput: "255.0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ المشتق وخطواته",
            en: "Tip: name derived tables and their steps",
          },
          body: {
            ar: "اسم مستعار معبر وأعمدة مسماة يجعلان الاستعلام المتداخل قابلًا للتدقيق؛ CTE في الدرس التالي أنظف.",
            en: "An expressive alias and named columns make nested queries auditable; next lesson's CTE is cleaner still.",
          },
        },
      },
      {
        title: {
          ar: "مرتبط: أغلى من متوسط فئته",
          en: "Correlated: pricier than its category average",
        },
        paragraphs: {
          ar: [
            "العتبة هنا تختلف بكل فئة، فيشير الفرعي إلى category_id الخارجي ويُحسب لكل منتج متوسط فئته. النتيجة منتجات تتفوق على أقرانها لا على السوق كله.",
            "بديل مكافئ: ربط بتجميع فئات محسوب مرة واحدة؛ قارن الخطة على بيانات كبيرة واختر الأوضح والأسرع قياسًا.",
          ],
          en: [
            "The threshold here varies per category, so the subquery references the outer category_id and computes each product's category average. The result is products beating their peers, not the whole market.",
            "Equivalent alternative: join to a once-computed category aggregate; compare plans on large data and pick the clearer and measurably faster.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT p.name, p.price, p.category_id\nFROM products p\nWHERE p.price > (\n  SELECT AVG(p2.price) FROM products p2\n  WHERE p2.category_id = p.category_id\n)\nORDER BY p.category_id, p.price;",
          explanation: {
            ar: "عتبة لكل فئة باستعلام فرعي مرتبط بالصف الخارجي.",
            en: "A per-category threshold via a subquery correlated to the outer row.",
          },
          expectedOutput:
            "Data Modeling Guide|48.5|1\nMechanical Keyboard|89.0|2\nErgonomic Chair|199.0|3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المرتبط قد يُنفذ لكل صف",
            en: "Note: correlated may run per row",
          },
          body: {
            ar: "على جداول ضخمة راقب EXPLAIN؛ إعادة الصياغة ربطًا بتجميع قد تكون أسرع بكثير.",
            en: "On huge tables watch EXPLAIN; rewriting as a join to an aggregate can be far faster.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فرعي قياسي يعيد صفوفًا عدة",
          en: "Mistake: scalar subquery returning many rows",
        },
        body: {
          ar: "مقارنة = بفرعي متعدد الصفوف خطأ أو نتيجة خاطئة؛ اجمعه أو استخدم IN/EXISTS.",
          en: "Comparing = to a multi-row subquery errors or misleads; aggregate it or use IN/EXISTS.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تداخل عميق بلا أسماء",
          en: "Mistake: deep nesting without names",
        },
        body: {
          ar: "ثلاث طبقات فرعية مجهولة لا تُقرأ ولا تُدقق؛ سمِّ الخطوات بـCTE.",
          en: "Three anonymous nested layers are unreadable and unauditable; name steps with CTEs.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: NOT IN فرعيًا مع NULL",
          en: "Mistake: NOT IN subquery with NULL",
        },
        body: {
          ar: "الانهيار الصامت نفسه؛ NOT EXISTS هي الصيغة الآمنة للضدّي.",
          en: "The same silent collapse; NOT EXISTS is the safe anti-join form.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عملاء طلبوا لوحة مفاتيح",
          en: "Exercise: customers who ordered a keyboard",
        },
        prompt: {
          ar: "اعرض أسماء العملاء الذين طلبوا المنتج رقم 3 مرة على الأقل، بـEXISTS متداخلة عبر الطلبات والبنود، دون تكرار.",
          en: "List names of customers who ordered product 3 at least once, via nested EXISTS across orders and items, without duplicates.",
        },
        requirements: {
          ar: ["EXISTS داخل EXISTS أو ربط مكافئ مبرر.", "لا تكرار أسماء."],
          en: [
            "EXISTS inside EXISTS or a justified equivalent join.",
            "No duplicate names.",
          ],
        },
        hint: {
          ar: "عميل له طلب له بند منتجه 3.",
          en: "A customer who has an order that has an item of product 3.",
        },
        solution: {
          language: "sql",
          code: "SELECT c.name FROM customers c\nWHERE EXISTS (\n  SELECT 1 FROM orders o\n  WHERE o.customer_id = c.id\n    AND EXISTS (\n      SELECT 1 FROM order_items oi\n      WHERE oi.order_id = o.id AND oi.product_id = 3\n    )\n)\nORDER BY c.name;",
          explanation: {
            ar: "عمر وسارة طلبا لوحة المفاتيح؛ EXISTS تمنع التكرار بطبيعتها.",
            en: "Omar and Sara ordered the keyboard; EXISTS prevents duplicates by nature.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: طلبات فوق متوسط الطلبات",
          en: "Exercise: above-average orders",
        },
        prompt: {
          ar: "اعرض الطلبات التي إجماليها فوق متوسط إجمالي الطلبات المدفوعة والمشحونة، بجدول مشتق للإجماليات وفرعي قياسي للمتوسط أو ما يكافئه بوضوح.",
          en: "List orders whose total exceeds the average paid/shipped order total, using a derived table for totals and a scalar subquery for the average or a clear equivalent.",
        },
        requirements: {
          ar: ["استبعاد المعلقة والملغاة.", "ترتيب بالإجمالي تنازليًا."],
          en: ["Exclude pending and cancelled.", "Order by total descending."],
        },
        hint: {
          ar: "احسب إجماليات الطلبات في مشتق ثم قارن بمتوسطه.",
          en: "Compute order totals in a derived table, then compare to their average.",
        },
        solution: {
          language: "sql",
          code: "WITH totals AS (\n  SELECT o.id, SUM(oi.quantity * oi.unit_price) AS total\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.id\n)\nSELECT id, total FROM totals\nWHERE total > (SELECT AVG(total) FROM totals)\nORDER BY total DESC;",
          explanation: {
            ar: "المتوسط 127.5 فيتجاوزه طلبا 106 و101؛ واستخدمنا CTE تمهيدًا للدرس التالي.",
            en: "The average is 127.5, exceeded by orders 106 and 101; we used a CTE ahead of next lesson.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القياسي قيمة واحدة والخطأ عند التعدد صمام أمان.",
      "EXISTS لوجود مقابل وآمنة مع NULL.",
      "المشتق في FROM تجميع فوق تجميع بخطوات.",
      "المرتبط عتبة لكل صف وكلفته تراقب بالخطة.",
      "الأوضح أولًا والقياس قبل التحسين.",
    ],
    takeawaysEn: [
      "Scalar means one value; error on many is a safety valve.",
      "EXISTS tests match existence and is NULL-safe.",
      "Derived tables aggregate over aggregation in steps.",
      "Correlated means per-row threshold; watch its plan cost.",
      "Clearest first, measure before optimizing.",
    ],
    glossary: [
      {
        term: "Scalar subquery",
        definition: {
          ar: "فرعي يعيد قيمة واحدة للمقارنة.",
          en: "Subquery returning one value for comparison.",
        },
      },
      {
        term: "Correlated subquery",
        definition: {
          ar: "فرعي يشير لعمود خارجي ويُقيَّم لكل صف.",
          en: "Subquery referencing an outer column, evaluated per row.",
        },
      },
      {
        term: "Derived table",
        definition: {
          ar: "فرعي في FROM يعامل كجدول مؤقت مسمى.",
          en: "Subquery in FROM treated as a named temporary table.",
        },
      },
      {
        term: "EXISTS",
        definition: {
          ar: "اختبار وجود صف مقابل دون جلب قيم.",
          en: "Testing match existence without fetching values.",
        },
      },
      {
        term: "Semi-join",
        definition: {
          ar: "إبقاء صفوف لها مقابل دون تكرارها.",
          en: "Keeping rows that have a match without duplicating them.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: above-average products\nSELECT name, price,\n       (SELECT ROUND(AVG(price), 2) FROM products) AS avg_price\nFROM products\nWHERE price > (SELECT AVG(price) FROM products)\nORDER BY price DESC;",
    quiz: [
      {
        questionAr: "منتجات أغلى من متوسط كل الأسعار. الشكل الأنسب؟",
        questionEn:
          "Products pricier than the overall average price. Best shape?",
        optionsAr: [
          "فرعي قياسي بـAVG في WHERE",
          "CROSS JOIN",
          "GROUP BY name",
          "LIMIT 1",
        ],
        optionsEn: [
          "Scalar subquery with AVG in WHERE",
          "CROSS JOIN",
          "GROUP BY name",
          "LIMIT 1",
        ],
        answer: 0,
        explanationAr: "عتبة واحدة محسوبة من البيانات تناسب الفرعي القياسي.",
        explanationEn:
          "One threshold computed from data suits a scalar subquery.",
      },
      {
        questionAr: "فرق EXISTS عن IN جوهريًا؟",
        questionEn: "The essential difference between EXISTS and IN?",
        optionsAr: [
          "EXISTS أبطأ دائمًا",
          "EXISTS تختبر وجود صفوف وآمنة مع NULL، IN تقارن قيمًا",
          "IN لا تعمل مع الفرعيات",
          "لا فرق",
        ],
        optionsEn: [
          "EXISTS is always slower",
          "EXISTS tests row existence and is NULL-safe; IN compares values",
          "IN does not work with subqueries",
          "No difference",
        ],
        answer: 1,
        explanationAr:
          "دلالة الوجود مقابل مقارنة القيم، وNULL يؤثر في الثانية.",
        explanationEn:
          "Existence semantics versus value comparison; NULL affects the latter.",
      },
      {
        questionAr: "متوسط إيراد العميل يحتاج تجميعًا فوق تجميع. الأداة؟",
        questionEn:
          "Average customer revenue needs aggregation over aggregation. The tool?",
        optionsAr: [
          "WHERE مزدوجة",
          "ORDER BY فقط",
          "جدول مشتق في FROM أو CTE",
          "DISTINCT وحدها",
        ],
        optionsEn: [
          "Double WHERE",
          "ORDER BY only",
          "Derived table in FROM or CTE",
          "DISTINCT alone",
        ],
        answer: 2,
        explanationAr: "خطوة إيراد لكل عميل ثم متوسط الإيرادات في طبقة خارجية.",
        explanationEn:
          "Per-customer revenue step, then average of revenues in an outer layer.",
      },
      {
        questionAr: "منتجات أغلى من متوسط فئتها تحديدًا تحتاج؟",
        questionEn: "Products pricier than their own category average need?",
        optionsAr: [
          "حذف الفئات",
          "ترتيبًا فقط",
          "متوسطًا عامًا واحدًا",
          "فرعيًا مرتبطًا بفئة الصف أو ربطًا بتجميع فئات",
        ],
        optionsEn: [
          "Dropping categories",
          "Sorting only",
          "One global average",
          "A subquery correlated to the row's category or a join to category aggregates",
        ],
        answer: 3,
        explanationAr:
          "العتبة تختلف بكل فئة فترتبط بالصف الخارجي أو بتجميع فئوي.",
        explanationEn:
          "The threshold varies per category, so it correlates to the outer row or a category aggregate.",
      },
    ],
  },
  {
    slug: "cte-and-recursive",
    titleAr:
      "CTE والتكرار (Recursion): خطوات مسماة وسلاسل هرمية (Hierarchies) وتقويمات",
    titleEn: "CTEs and recursion: named steps, hierarchies, and calendars",
    summaryAr:
      "WITH تسمي خطوات الاستعلام فتقرأ من الأعلى للأسفل كقصة: إيراد عملاء ثم ترتيبهم ثم أفضلهم. وCTE التكرارية تولّد سلاسل: أرقامًا وتقويم أيام وشجرة مديرين كاملة بمستوياتها. نتقن بنية التكرار بمرساة وخطوة وشرط توقف، وحمايتها من الحلقات اللانهائية.",
    summaryEn:
      "WITH names query steps so they read top to bottom like a story: customer revenue, then ranking, then the best. Recursive CTEs generate series: numbers, day calendars, and a full manager tree with levels. We master recursion structure—anchor, step, stop condition—and guard it against infinite loops.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_with.html",
    prerequisitesAr: [
      "الدرس السابق: جداول مشتقة وتجميع فوق تجميع.",
      "الربط الذاتي لشجرة الموظفين.",
    ],
    prerequisitesEn: [
      "Previous lesson: derived tables and aggregation over aggregation.",
      "Self-join for the employee tree.",
    ],
    objectivesAr: [
      "تفكيك استعلام معقد إلى CTEs مسماة متسلسلة.",
      "إعادة استخدام CTE أو خطوة وسيطة بوضوح.",
      "بناء CTE تكرارية بمرساة وخطوة تكرار وشرط توقف.",
      "توليد تقويم أيام وملء فجوات تقارير زمنية.",
      "اجتياز شجرة مديرين بمستويات ومسار.",
    ],
    objectivesEn: [
      "Decompose a complex query into named sequential CTEs.",
      "Reuse a CTE or intermediate step clearly.",
      "Build a recursive CTE with anchor, recursive step, and stop condition.",
      "Generate a day calendar and fill time-report gaps.",
      "Traverse a manager tree with levels and path.",
    ],
    explanationAr: [
      "CTE ‏(Common Table Expression) تعريف WITH اسم AS (استعلام) يسبق الاستعلام الرئيسي، فيقرأ الحل خطوات مسماة: revenue ثم ranked ثم اختيار. هي في الغالب مسألة وضوح لا أداء؛ المحرك قد يدمجها أو يخزنها مؤقتًا حسب الحاجة والمحرك. قاعدة عملية: إن احتجت تعليقًا ليشرح فرعيًا متداخلًا، فحوّله CTE باسم يشرح نفسه.",
      "تسلسل CTEs يبني تقارير متعددة المراحل: إيراد كل عميل، ثم متوسط الإيراد، ثم من فوق المتوسط — كل خطوة قابلة للاختبار وحدها بتشغيلها منفردة. هذا التفكيك هو مهارة تحليل البيانات اليومية: سؤال عمل كبير إلى أسئلة صغيرة مسماة، وكل خطوة تتحقق قبل البناء عليها.",
      "التكرارية (Recursive CTE) بنيتها ثلاثية: مرساة (Anchor) صفوف البداية، وUNION ALL، وخطوة تكرارية تشير إلى CTE نفسها وتتقدم نحو شرط توقف في WHERE. سلسلة أرقام 1 إلى 5، أو أيام شهر لتقويم، أو شجرة مديرين تبدأ بالقمم وتنزل مرؤوسًا مرؤوسًا مع عدّ المستوى وبناء المسار نصيًا. غياب شرط التوقف أو تقدمه حلقة لانهائية تملأ الذاكرة؛ اختبر بحد صغير أولًا.",
      "تقويم الأيام المولّد يحل مشكلة تقارير صامتة: أيام بلا مبيعات لا تظهر في التجميع فتبدو السلسلة متصلة كذبًا. اربط التقويم LEFT JOIN بالمبيعات اليومية فتظهر الأصفار صراحة. النمط نفسه لشهور وفروع وفئات: هيكل كامل ثم بيانات فوقه، كما فعل CROSS JOIN مصغرًا.",
    ],
    explanationEn: [
      "A CTE (Common Table Expression) is a WITH name AS (query) definition preceding the main query, so the solution reads as named steps: revenue, then ranked, then selection. It is mostly about clarity, not performance; the engine may inline or materialize it as needed per engine. Practical rule: if a nested subquery needs a comment to explain it, turn it into a self-explaining named CTE.",
      "Chained CTEs build multi-stage reports: each customer's revenue, then average revenue, then who is above average—each step testable alone by running it standalone. This decomposition is the daily data-analysis skill: a big business question into small named questions, each verified before building on it.",
      "Recursive structure is threefold: an anchor of starting rows, UNION ALL, and a recursive step referencing the CTE itself advancing toward a WHERE stop condition. A number series 1 to 5, month days for a calendar, or a manager tree starting at tops descending report by report while counting level and building a text path. A missing or non-advancing stop condition is an infinite loop filling memory; test with a small bound first.",
      "A generated day calendar solves a silent reporting problem: days without sales do not appear in aggregation, making the series look falsely continuous. LEFT JOIN the calendar to daily sales so zeros appear explicitly. Same pattern for months, branches, and categories: complete skeleton, then data over it, as the small CROSS JOIN did.",
    ],
    sections: [
      {
        title: {
          ar: "قصة إيراد العملاء بخطوات مسماة",
          en: "Customer revenue story in named steps",
        },
        paragraphs: {
          ar: [
            "خطوة إيراد لكل عميل من طلبات مدفوعة ومشحونة، ثم اختيار مرتب. قارن وضوحها بالفرعي المتداخل في الدرس السابق: الأسماء تشرح القصد.",
            "أضف خطوة متوسط لاحقًا دون لمس الخطوة الأولى؛ هكذا تتطور التقارير بأمان.",
          ],
          en: [
            "A per-customer revenue step from paid and shipped orders, then ordered selection. Compare its clarity with last lesson's nested subquery: names explain intent.",
            "Add an average step later without touching step one; this is how reports evolve safely.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH revenue AS (\n  SELECT o.customer_id,\n         SUM(oi.quantity * oi.unit_price) AS total\n  FROM orders o\n  JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.customer_id\n)\nSELECT c.name, r.total\nFROM revenue r\nJOIN customers c ON c.id = r.customer_id\nORDER BY r.total DESC;",
          explanation: {
            ar: "خطوة مسماة ثم ربط للاسم وترتيب بالإيراد.",
            en: "A named step, then join for the name and sort by revenue.",
          },
          expectedOutput: "Omar Khaled|302.5\nSara Ahmed|207.5",
        },
        table: {
          title: {
            ar: "قرار: CTE أم فرعي أم ربط؟",
            en: "Decision: CTE, subquery, or join?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Case", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "خطوات متعددة تحتاج أسماء",
                "CTE متسلسلة",
                "قراءة واختبار كل خطوة",
              ],
              cellsEn: [
                "Multiple steps needing names",
                "Chained CTEs",
                "Read and test each step",
              ],
            },
            {
              cellsAr: [
                "عتبة قيمة واحدة بسيطة",
                "فرعي قياسي",
                "أقصر تعبيرًا عن القصد",
              ],
              cellsEn: [
                "Simple one-value threshold",
                "Scalar subquery",
                "Shortest expression of intent",
              ],
            },
            {
              cellsAr: [
                "دمج جداول بمفاتيح",
                "JOIN مباشر",
                "لا خطوة وسيطة أصلًا",
              ],
              cellsEn: [
                "Combining tables by keys",
                "Direct JOIN",
                "No intermediate step at all",
              ],
            },
            {
              cellsAr: [
                "سلسلة أو شجرة هرمية",
                "CTE تكرارية",
                "توليد واجتياز لا يقدران بغيرها",
              ],
              cellsEn: [
                "Series or hierarchy",
                "Recursive CTE",
                "Generation and traversal nothing else does",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اختبر كل CTE وحدها",
            en: "Tip: test each CTE alone",
          },
          body: {
            ar: "شغّل الخطوة الأولى منفردة وتحقق من صفوفها قبل البناء عليها؛ أخطاء المراحل المبكرة أرخص.",
            en: "Run step one standalone and verify its rows before building on it; early-stage errors are cheapest.",
          },
        },
      },
      {
        title: {
          ar: "تكرار يولّد سلسلة وتقويمًا",
          en: "Recursion generating a series and calendar",
        },
        paragraphs: {
          ar: [
            "مرساة 1 وخطوة +1 وشرط توقف عند 5: سلسلة كاملة ومجموعها 15. بدّل الرقم بتاريخ و+1 بيوم فتحصل على تقويم شهر يملأ فجوات المبيعات اليومية.",
            "UNION ALL لا UNION في التكرار غالبًا، لأن إزالة التكرار مكلفة وقد تخفي تقدمًا خاطئًا.",
          ],
          en: [
            "Anchor 1, step +1, stop at 5: a full series summing to 15. Swap the number for a date and +1 for a day and you get a month calendar filling daily-sales gaps.",
            "UNION ALL, not UNION, in recursion usually, because deduplication is costly and can hide faulty progress.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH RECURSIVE seq(n) AS (\n  SELECT 1\n  UNION ALL\n  SELECT n + 1 FROM seq WHERE n < 5\n)\nSELECT GROUP_CONCAT(n, ',') AS series, SUM(n) AS total FROM seq;",
          explanation: {
            ar: "مرساة وخطوة وشرط توقف: بنية التكرار الثلاثية.",
            en: "Anchor, step, stop condition: the recursive three-part structure.",
          },
          expectedOutput: "1,2,3,4,5|15",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: بلا شرط توقف حلقة لانهائية",
            en: "Warning: no stop condition means infinite loop",
          },
          body: {
            ar: "خطوة لا تتقدم نحو التوقف تولّد صفوفًا للأبد؛ اختبر بحد صغير وراقب عدد الصفوف.",
            en: "A step not advancing toward stopping generates rows forever; test with a small bound and watch row counts.",
          },
        },
      },
      {
        title: {
          ar: "شجرة مديرين بمستويات ومسار",
          en: "Manager tree with levels and path",
        },
        paragraphs: {
          ar: [
            "مرساة قمم الشجرة بلا مدير بمستوى صفر، وخطوة تنزل للمرؤوسين رافعة المستوى وممددة المسار. النتيجة خريطة تنظيمية كاملة من جدول واحد.",
            "احمِ نفسك من دورة بيانات — موظف مدير نفسه عبر سلسلة — بحد مستوى أقصى في شرط التوقف.",
          ],
          en: [
            "Anchor: tree tops with no manager at level zero; step descends to reports raising level and extending path. The result is a full org chart from one table.",
            "Guard against a data cycle—an employee managing themselves through a chain—with a maximum level in the stop condition.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "WITH RECURSIVE tree(id, name, level, path) AS (\n  SELECT id, name, 0, name FROM employees\n  WHERE manager_id IS NULL\n  UNION ALL\n  SELECT e.id, e.name, t.level + 1, t.path || ' > ' || e.name\n  FROM employees e JOIN tree t ON e.manager_id = t.id\n  WHERE t.level < 10\n)\nSELECT level, path FROM tree ORDER BY path;",
          explanation: {
            ar: "اجتياز هرمي كامل بمستوى ومسار وحد أمان.",
            en: "Full hierarchy traversal with level, path, and a safety bound.",
          },
          expectedOutput:
            "0|Huda Samir\n1|Huda Samir > Karim Adel\n1|Huda Samir > Nour Fathi\n0|Tariq Aziz\n1|Tariq Aziz > Rana Mostafa",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: دورة في البيانات تعلق التكرار",
            en: "Warning: a data cycle hangs recursion",
          },
          body: {
            ar: "مدير يشير لسلسلة تعود إليه حلقة؛ حد مستوى أقصى وفحص دورات دوري يحميان الاستعلام.",
            en: "A manager chain looping back is a cycle; a max-level bound and periodic cycle checks protect the query.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار بلا تقدم نحو التوقف",
          en: "Mistake: recursion not advancing to stop",
        },
        body: {
          ar: "شرط توقف لا تقترب منه الخطوة يعني توليدًا لا نهائيًا؛ اختبر صغيرًا أولًا.",
          en: "A stop condition the step never approaches means infinite generation; test small first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: CTE واحدة عملاقة بلا تفكيك",
          en: "Mistake: one giant CTE without decomposition",
        },
        body: {
          ar: "نقل التعقيد إلى WITH لا يحله؛ فكك لخطوات مسماة صغيرة قابلة للاختبار.",
          en: "Moving complexity into WITH does not solve it; decompose into small named testable steps.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقرير زمني بلا هيكل تقويم",
          en: "Mistake: time report without a calendar skeleton",
        },
        body: {
          ar: "أيام الصفر تختفي فتبدو السلسلة متصلة كذبًا؛ ولّد التقويم واربطه LEFT.",
          en: "Zero days vanish making the series falsely continuous; generate the calendar and LEFT JOIN it.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقويم أسبوع مبيعات",
          en: "Exercise: a week of sales calendar",
        },
        prompt: {
          ar: "ولّد أيام 2026-03-01 إلى 2026-03-07 تكراريًا واربطها LEFT بمبيعات كل يوم المدفوعة والمشحونة، مع صفر للأيام الخالية.",
          en: "Generate days 2026-03-01 to 2026-03-07 recursively and LEFT JOIN each day's paid/shipped sales, with zero for empty days.",
        },
        requirements: {
          ar: ["مرساة تاريخ وخطوة يوم.", "COALESCE لصفر المبيعات."],
          en: ["Date anchor and one-day step.", "COALESCE for zero sales."],
        },
        hint: {
          ar: "date(day, '+1 day') في SQLite.",
          en: "date(day, '+1 day') in SQLite.",
        },
        solution: {
          language: "sql",
          code: "WITH RECURSIVE days(day) AS (\n  SELECT '2026-03-01'\n  UNION ALL\n  SELECT date(day, '+1 day') FROM days WHERE day < '2026-03-07'\n),\ndaily AS (\n  SELECT o.ordered_at AS day,\n         SUM(oi.quantity * oi.unit_price) AS revenue\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.ordered_at\n)\nSELECT d.day, COALESCE(s.revenue, 0) AS revenue\nFROM days d LEFT JOIN daily s ON s.day = d.day\nORDER BY d.day;",
          explanation: {
            ar: "سبعة أيام كاملة: مبيعات في 03 و05 مارس وأصفار صريحة فيما بينهما.",
            en: "Seven complete days: sales on March 3 and 5, explicit zeros between.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عملاء فوق متوسط الإيراد",
          en: "Exercise: customers above average revenue",
        },
        prompt: {
          ar: "بخطوات CTE مسماة: إيراد كل عميل، ثم متوسط الإيرادات، ثم العملاء فوق المتوسط بأسمائهم.",
          en: "With named CTE steps: each customer's revenue, then average revenue, then customers above average with names.",
        },
        requirements: {
          ar: [
            "خطوتان CTE على الأقل بأسماء معبرة.",
            "استبعاد الملغي والمعلق من الإيراد.",
          ],
          en: [
            "At least two CTE steps with expressive names.",
            "Exclude cancelled and pending from revenue.",
          ],
        },
        hint: {
          ar: "متوسط الإيرادات 255 وعمر وحده فوقه.",
          en: "Average revenue is 255 and only Omar is above it.",
        },
        solution: {
          language: "sql",
          code: "WITH revenue AS (\n  SELECT o.customer_id,\n         SUM(oi.quantity * oi.unit_price) AS total\n  FROM orders o JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.customer_id\n),\navg_rev AS (SELECT AVG(total) AS avg_total FROM revenue)\nSELECT c.name, r.total\nFROM revenue r\nJOIN customers c ON c.id = r.customer_id\nCROSS JOIN avg_rev a\nWHERE r.total > a.avg_total;",
          explanation: {
            ar: "عمر 302.5 فوق متوسط 255؛ كل خطوة قابلة للاختبار وحدها.",
            en: "Omar's 302.5 exceeds the 255 average; each step is testable alone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CTE خطوات مسماة تقرأ كقصة وتختبر منفردة.",
      "التكرار مرساة وخطوة وشرط توقف يتقدم إليه.",
      "تقويم مولّد يظهر أصفار التقارير الزمنية.",
      "شجرة هرمية بمستوى ومسار وحد أمان من الدورات.",
      "فرعي يحتاج تعليقًا يعني CTE باسم يشرح نفسه.",
    ],
    takeawaysEn: [
      "CTEs are named steps reading like a story, testable alone.",
      "Recursion is anchor, step, and a stop condition it advances toward.",
      "A generated calendar exposes time-report zeros.",
      "Hierarchies with level, path, and a cycle safety bound.",
      "A subquery needing a comment means a self-explaining CTE.",
    ],
    glossary: [
      {
        term: "CTE",
        definition: {
          ar: "تعريف WITH مسمى لخطوة استعلام.",
          en: "Named WITH definition for a query step.",
        },
      },
      {
        term: "Recursive CTE",
        definition: {
          ar: "CTE تشير لنفسها لتوليد سلسلة أو اجتياز شجرة.",
          en: "CTE referencing itself to generate a series or traverse a tree.",
        },
      },
      {
        term: "Anchor member",
        definition: {
          ar: "صفوف بداية التكرار قبل الخطوة.",
          en: "Starting rows of recursion before the step.",
        },
      },
      {
        term: "Calendar skeleton",
        definition: {
          ar: "هيكل أيام كامل تربط به البيانات لإظهار الأصفار.",
          en: "Complete day structure data joins to, exposing zeros.",
        },
      },
      {
        term: "Materialization",
        definition: {
          ar: "تخزين نتيجة وسيطة مؤقتًا بدل دمجها.",
          en: "Temporarily storing an intermediate result instead of inlining.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: named steps with CTEs\nWITH revenue AS (\n  SELECT o.customer_id,\n         SUM(oi.quantity * oi.unit_price) AS total\n  FROM orders o\n  JOIN order_items oi ON oi.order_id = o.id\n  WHERE o.status IN ('paid', 'shipped')\n  GROUP BY o.customer_id\n)\nSELECT c.name, r.total\nFROM revenue r\nJOIN customers c ON c.id = r.customer_id\nORDER BY r.total DESC;",
    quiz: [
      {
        questionAr: "بنية CTE التكرارية الصحيحة؟",
        questionEn: "Correct recursive CTE structure?",
        optionsAr: [
          "مرساة وUNION ALL وخطوة بشرط توقف تتقدم إليه",
          "مرساة بلا خطوة",
          "تكرار بلا شرط أبدًا",
          "خطوة فقط",
        ],
        optionsEn: [
          "Anchor, UNION ALL, and a step with a stop condition it advances toward",
          "Anchor without step",
          "Recursion with no condition ever",
          "Step only",
        ],
        answer: 0,
        explanationAr: "ثلاثية التكرار: بداية وتقدم وتوقف، وغياب أي منها كسر.",
        explanationEn:
          "The recursion trio: start, advance, stop; missing any breaks it.",
      },
      {
        questionAr: "أيام بلا مبيعات تختفي من تقرير يومي. الحل؟",
        questionEn: "Days without sales vanish from a daily report. The fix?",
        optionsAr: [
          "DISTINCT",
          "تقويم مولّد تكراريًا يربط LEFT بالمبيعات",
          "ORDER BY أطول",
          "حذف الأيام الخالية قصدًا",
        ],
        optionsEn: [
          "DISTINCT",
          "Recursively generated calendar LEFT JOINed to sales",
          "Longer ORDER BY",
          "Deliberately delete empty days",
        ],
        answer: 1,
        explanationAr: "الهيكل الكامل يظهر الأصفار صراحة بدل فجوات صامتة.",
        explanationEn:
          "The complete skeleton shows zeros explicitly instead of silent gaps.",
      },
      {
        questionAr: "فائدة CTE الأساسية غالبًا؟",
        questionEn: "The main benefit of CTEs usually?",
        optionsAr: [
          "إلغاء الفهارس",
          "تغيير البيانات",
          "وضوح خطوات مسماة قابلة للاختبار منفردة",
          "سرعة مضمونة دائمًا",
        ],
        optionsEn: [
          "Eliminating indexes",
          "Changing data",
          "Clarity of named steps testable alone",
          "Guaranteed speed always",
        ],
        answer: 2,
        explanationAr: "CTE وضوح وتفكيك أولًا؛ الأداء يقاس ولا يفترض.",
        explanationEn:
          "CTEs are clarity and decomposition first; performance is measured, not assumed.",
      },
      {
        questionAr: "شجرة مديرين فيها دورة بيانات. حماية التكرار؟",
        questionEn:
          "A manager tree contains a data cycle. Recursion protection?",
        optionsAr: [
          "حذف الجدول",
          "UNION بدل ALL دائمًا يكفي",
          "لا حماية ممكنة",
          "حد مستوى أقصى في شرط التوقف وفحص دورات",
        ],
        optionsEn: [
          "Drop the table",
          "UNION instead of ALL always suffices",
          "No protection possible",
          "Maximum level in the stop condition plus cycle checks",
        ],
        answer: 3,
        explanationAr: "حد المستوى يوقف الانفجار وفحص الدورات يصلح البيانات.",
        explanationEn:
          "A level bound stops explosion and cycle checks fix the data.",
      },
    ],
  },
];
