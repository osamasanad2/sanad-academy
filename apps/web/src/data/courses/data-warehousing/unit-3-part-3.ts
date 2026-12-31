import type { CourseLesson } from "@/data/course-types";

export const dataWarehousingUnit3Part3Lessons: CourseLesson[] = [
  {
    slug: "capstone-design-fictional-store-warehouse",
    titleAr: "المشروع الختامي: تصميم مستودع متجر وهمي (Capstone Design)",
    titleEn: "Capstone: Designing a Fictional Store Warehouse",
    summaryAr:
      "المرحلة الأولى من المشروع الختامي: تصميم كامل قبل بناء. متجر وهمي متعدد الفروع بمصادر مبيعات ومرتجعات ومخزون وحملات، وأسئلة إدارة محددة. مصفوفة حافلة، حبيبيات معلنة، أبعاد متوافقة وSCD لكل عمود، حقائق بأنواعها، مقاييس دلالية بعقود، وخطة جودة وأداء وحوكمة.",
    summaryEn:
      "Capstone phase one: complete design before building. A fictional multi-branch store with sales, returns, inventory, and campaign sources and defined management questions. Bus matrix, declared grains, conformed dimensions with SCD per column, typed facts, semantic metric contracts, and quality, performance, and governance plans.",
    duration: "150 دقيقة",
    source:
      "https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/",
    prerequisitesAr: [
      "الكورس كله: تصميم وبناء وتاريخ وجودة ومقاييس وأداء.",
      "مشروعا الوحدتين الأولى والثانية منجزين.",
    ],
    prerequisitesEn: [
      "The whole course: design, build, history, quality, metrics, performance.",
      "Unit 1 and Unit 2 projects completed.",
    ],
    objectivesAr: [
      "ترجمة أسئلة إدارة إلى مصفوفة حافلة وحبيبيات وحقائق وأبعاد.",
      "تحديد SCD لكل عمود وصفي وسياسات حذف وتصحيح وخصوصية.",
      "كتابة عقود مقاييس دلالية بمالكين وصيغ وقابلية جمع.",
      "خطة جودة ومطابقة وأداء وتقسيم وتجسيد مبررة بأنماط أسئلة.",
    ],
    objectivesEn: [
      "Translate management questions into a bus matrix, grains, facts, and dimensions.",
      "Set SCD per descriptive column and delete, correction, and privacy policies.",
      "Write semantic metric contracts with owners, formulas, and additivity.",
      "Plan quality, reconciliation, performance, partitioning, and materialization justified by question patterns.",
    ],
    explanationAr: [
      "المتجر الوهمي الختامي: ثلاثة فروع ومتجر إلكتروني، مصادر مبيعات ومرتجعات ومخزون يومي وحملات تسويقية، وإدارة تسأل خمسة أسئلة: إيراد وهامش كل فئة وفرع شهريًا كما كان وكما هو الآن، معدل مرتجع كل منتج، رصيد مخزون واتجاهه، أثر حملة على مبيعات منتجاتها، وأفضل عملاء قيمة بشريحة متطورة. مهمة التصميم ترجمة كل سؤال إلى عملية وحبيبية وحقائق وأبعاد قبل أي SQL، لأن تصميمًا يبدأ من جداول المصدر ينتهي مرآة فوضاها، وتصميمًا يبدأ من أسئلة العمل ينتهي مستودعًا يجيب.",
      "مصفوفة الحافلة أول وثيقة: عمليات مبيعات ومرتجعات ومخزون وحملات صفوفًا، وأبعاد تاريخ ومنتج وعميل وفرع وحملة أعمدة، وعلامات استخدام تحدد أبعادًا متوافقة توفق أولًا. لكل حقيقة جملة حبيبية: بند بيع، بند مرتجع، منتج وفرع ويوم للمخزون، منتج وفرع ويوم وحملة لتغطية ترويج بلا قياسات. لكل عمود وصفي نوع SCD: مدينة وشريحة عميل نوع 2، تصحيح اسم نوع 1، تاريخ ميلاد نوع 0، منطقة فرع قبل وبعد نوع 3 عند إعادة تنظيم معروفة.",
      "عقود المقاييس وخطة الجودة والأداء تكمل التصميم: إيراد وهامش ومرتجع وإيراد لكل عميل بصيغ ومالكين وقابلية جمع، فحوص dbt ومطابقة يومية وبوابة نشر، تقسيم بتاريخ وتجميع بفرع وفئة، مجمع شهري مجسد للوحة تنفيذية بحداثة معلنة، وسياسات حذف وخصوصية وإغلاق فترة وإعادة بيان. وثيقة تصميمك صفحة مصفوفة وصفحات عقود؛ من يقرأها يستطيع بناء المشروع دون سؤالك، وهذا معيار اكتمالها قبل درس البناء التالي.",
    ],
    explanationEn: [
      "The capstone fictional store: three branches and an e-commerce channel, sources for sales, returns, daily inventory, and marketing campaigns, and management asking five questions: revenue and margin per category and branch monthly as-was and as-is, return rate per product, inventory balance and trend, campaign effect on its products' sales, and most valuable customers with evolving segment. The design task translates each question into process, grain, facts, and dimensions before any SQL, because design starting from source tables ends mirroring their chaos, while design starting from business questions ends in a warehouse that answers.",
      "The bus matrix is the first document: sales, returns, inventory, and campaign processes as rows; date, product, customer, branch, and campaign dimensions as columns; usage marks deciding conformed dimensions to conform first. Each fact gets a grain sentence: sales line, return line, product-branch-day for inventory, product-branch-day-campaign for factless promotion coverage. Each descriptive column gets an SCD type: customer city and segment Type 2, name correction Type 1, birth date Type 0, branch region before/after Type 3 at a known reorganization.",
      "Metric contracts and quality and performance plans complete the design: revenue, margin, return rate, and revenue per customer with formulas, owners, and additivity; dbt tests, daily reconciliation, and a publishing gate; date partitioning and branch/category clustering; a materialized monthly aggregate for the executive dashboard with declared freshness; and delete, privacy, period-close, and restatement policies. Your design document is one matrix page and contract pages; whoever reads it can build the project without asking you, and that is its completeness standard before the next building lesson.",
    ],
    sections: [
      {
        title: {
          ar: "من أسئلة إدارة إلى مصفوفة وحبيبيات",
          en: "From management questions to matrix and grains",
        },
        paragraphs: {
          ar: [
            "(1) خمسة أسئلة إدارة مكتوبة حرفيًا. (2) مصفوفة حافلة بأربع عمليات وخمسة أبعاد. (3) جملة حبيبية لكل حقيقة. الاستعلام التالي يمثل المصفوفة ويحدد أبعاد التوفيق الأولى بعدد العمليات، كما تعلمت في درس التوافق، لكن الآن داخل تصميم ختامي كامل.",
            "سؤال حملة يحتاج حقيقة تغطية بلا قياسات؛ بدونه أثر حملة تخمين بمبيعات فقط.",
          ],
          en: [
            "(1) Five management questions written literally. (2) Bus matrix with four processes and five dimensions. (3) A grain sentence per fact. The next query represents the matrix and decides first conformance dimensions by process count, as learned in the conformance lesson, now inside a complete capstone design.",
            "The campaign question needs a factless coverage fact; without it campaign effect is sales-only guesswork.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- مصفوفة حافلة المشروع الختامي\nCREATE TABLE bus_matrix (process TEXT, dimension TEXT, grain TEXT);\nINSERT INTO bus_matrix VALUES\n ('sales','date','order line'),('sales','product','order line'),\n ('sales','customer','order line'),('sales','branch','order line'),\n ('returns','date','return line'),('returns','product','return line'),\n ('returns','customer','return line'),('returns','branch','return line'),\n ('inventory','date','product-branch-day'),('inventory','product','product-branch-day'),\n ('inventory','branch','product-branch-day'),\n ('campaign','date','product-branch-day-campaign'),\n ('campaign','product','product-branch-day-campaign'),\n ('campaign','branch','product-branch-day-campaign'),\n ('campaign','campaign','product-branch-day-campaign');\nSELECT dimension, COUNT(DISTINCT process) AS processes FROM bus_matrix\nGROUP BY dimension ORDER BY processes DESC, dimension;",
          explanation: {
            ar: "تاريخ ومنتج وفرع في العمليات الأربع كلها فتوافق أولًا، وعميل في عمليتين، وحملة في واحدة. أولويات تصميم بالبيانات لا بالانطباع.",
            en: "Date, product, and branch in all four processes, conformed first; customer in two, campaign in one. Design priorities by data, not impression.",
          },
          expectedOutput:
            "branch | 4\ndate | 4\nproduct | 4\ncustomer | 2\ncampaign | 1",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: تصميم يبدأ من أسئلة لا من جداول مصدر",
            en: "Tip: design starts from questions, not source tables",
          },
          body: {
            ar: "مرآة فوضى المصدر ليست مستودعًا؛ كل جدول تصميم يبرر بسؤال إدارة مكتوب.",
            en: "Mirroring source chaos is not a warehouse; every design table is justified by a written management question.",
          },
        },
      },
      {
        title: {
          ar: "عقود SCD ومقاييس وسياسات في وثيقة واحدة",
          en: "SCD, metric, and policy contracts in one document",
        },
        paragraphs: {
          ar: [
            "وثيقة التصميم تسجل لكل عمود وصفي نوع SCD وسببه، ولكل مقياس صيغة ومالكًا وقابلية جمع، وسياسات حذف وخصوصية وإغلاق وإعادة بيان. المثال يمثل عقود SCD جدولًا قابلًا للمراجعة، فلا يقرر منفذ البناء وحده معنى التاريخ أثناء الكود.",
            "تصميم بلا عقود مكتوبة اتفاق شفهي يتنازع عند أول رقم مختلف.",
          ],
          en: [
            "The design document records each descriptive column's SCD type and reason, each metric's formula, owner, and additivity, and delete, privacy, close, and restatement policies. The example represents SCD contracts as a reviewable table, so the builder never decides history's meaning alone while coding.",
            "Design without written contracts is a verbal agreement disputed at the first differing number.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- عقود SCD لكل عمود وصفي في تصميم الختامي\nCREATE TABLE scd_contract (dimension TEXT, column_name TEXT, scd_type TEXT, reason TEXT);\nINSERT INTO scd_contract VALUES\n ('customer','city','Type 2','as-was city analysis'),\n ('customer','segment','Type 2','segment evolution'),\n ('customer','name','Type 1','spelling correction'),\n ('customer','birth_date','Type 0','never changes'),\n ('branch','region','Type 3','known reorganization before/after'),\n ('product','category','Type 2','category history for margin trend');\nSELECT dimension, column_name, scd_type FROM scd_contract ORDER BY dimension, column_name;",
          explanation: {
            ar: "ستة عقود SCD مبررة بسؤال عمل لكل عمود؛ منفذ البناء يتبع وثيقة لا يخترع تاريخًا.",
            en: "Six SCD contracts justified by a business question per column; the builder follows a document, never inventing history.",
          },
          expectedOutput:
            "branch | region | Type 3\ncustomer | birth_date | Type 0\ncustomer | city | Type 2\ncustomer | name | Type 1\ncustomer | segment | Type 2\nproduct | category | Type 2",
        },
        table: {
          title: {
            ar: "وثيقة تصميم الختامي: أقسام إلزامية",
            en: "Capstone design document: mandatory sections",
          },
          headers: {
            ar: ["القسم", "محتواه", "معيار اكتماله"],
            en: ["Section", "Content", "Completeness standard"],
          },
          rows: [
            {
              cellsAr: [
                "أسئلة إدارة",
                "خمسة أسئلة حرفية بمالكين",
                "كل سؤال له عملية وحبيبية",
              ],
              cellsEn: [
                "Management questions",
                "Five literal questions with owners",
                "Each question has process and grain",
              ],
            },
            {
              cellsAr: [
                "مصفوفة وحبيبيات",
                "عمليات × أبعاد وجملة لكل حقيقة",
                "أبعاد توافق أولى محددة",
              ],
              cellsEn: [
                "Matrix and grains",
                "Processes x dimensions, sentence per fact",
                "First conformance dimensions decided",
              ],
            },
            {
              cellsAr: [
                "عقود SCD وسياسات",
                "نوع لكل عمود وحذف وخصوصية وإغلاق",
                "لا قرار تاريخ ضمني",
              ],
              cellsEn: [
                "SCD and policy contracts",
                "Type per column, delete, privacy, close",
                "No implicit history decision",
              ],
            },
            {
              cellsAr: [
                "مقاييس دلالية",
                "صيغ ومالكون وقابلية جمع",
                "استبعادات صريحة لكل مقياس",
              ],
              cellsEn: [
                "Semantic metrics",
                "Formulas, owners, additivity",
                "Explicit exclusions per metric",
              ],
            },
            {
              cellsAr: [
                "جودة وأداء",
                "فحوص ومطابقة وبوابة وتقسيم وتجسيد",
                "حداثة مجمع معلنة",
              ],
              cellsEn: [
                "Quality and performance",
                "Tests, reconciliation, gate, partition, materialization",
                "Declared aggregate freshness",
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
          ar: "خطأ: تصميم مرآة لجداول المصدر",
          en: "Mistake: design mirroring source tables",
        },
        body: {
          ar: "فوضى تشغيلية بثوب مستودع؛ ابدأ من أسئلة إدارة وحبيبياتها.",
          en: "Operational chaos in warehouse clothing; start from management questions and their grains.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عقود SCD ومقاييس شفهية",
          en: "Mistake: verbal SCD and metric contracts",
        },
        body: {
          ar: "نزاع أرقام عند أول اختلاف؛ اكتب نوعًا وصيغة ومالكًا لكل.",
          en: "Number disputes at first difference; write type, formula, and owner for each.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان حقيقة تغطية الحملة",
          en: "Mistake: forgetting campaign coverage fact",
        },
        body: {
          ar: "أثر حملة بلا تغطية تخمين؛ مروج بلا بيع يحتاج بلا قياسات.",
          en: "Campaign effect without coverage is guesswork; promoted-unsold needs factless.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين التصميم: وثيقة كاملة",
          en: "Design exercise: complete document",
        },
        prompt: {
          ar: "اكتب وثيقة تصميم ختاميك بأقسام الجدول الخمسة لمتجر وهمي من اختيارك، بأسئلة إدارة وحبيبيات وعقود وسياسات وخطة جودة وأداء.",
          en: "Write your capstone design document with the table's five sections for a fictional store of your choice, with management questions, grains, contracts, policies, and quality and performance plans.",
        },
        requirements: {
          ar: [
            "خمسة أقسام كاملة بلا قسم ناقص.",
            "كل جدول مبرر بسؤال إدارة مكتوب.",
          ],
          en: [
            "Five complete sections, none missing.",
            "Every table justified by a written management question.",
          ],
        },
        hint: {
          ar: "اختبر وثيقتك: هل يبنيها غيرك دون سؤالك؟",
          en: "Test your document: could someone else build it without asking you?",
        },
        solution: {
          language: "sql",
          code: "-- 1 أسئلة إدارة خمسة بمالكين 2 مصفوفة وحبيبيات معلنة\n-- 3 عقود SCD وسياسات حذف وخصوصية وإغلاق\n-- 4 مقاييس بصيغ ومالكين وقابلية جمع\n-- 5 فحوص ومطابقة وبوابة وتقسيم وتجسيد بحداثة معلنة\nSELECT 'capstone design complete' AS done;",
          explanation: {
            ar: "وثيقة يبنيها غيرك دون سؤالك هي معيار اكتمال التصميم.",
            en: "A document someone else builds without asking you is design completeness.",
          },
        },
      },
      {
        title: {
          ar: "تمرين التصميم: مراجعة نقدية",
          en: "Design exercise: critical review",
        },
        prompt: {
          ar: "راجع تصميمك بأسئلة هجومية: سؤال إدارة لا يجيبه؟ عمود بلا SCD؟ مقياس بلا مالك؟ متأخر بلا سياسة؟ اكتب ثلاثة ثغرات وإصلاحها قبل البناء.",
          en: "Review your design with attacking questions: a management question it cannot answer? A column with no SCD? A metric with no owner? Late data with no policy? Write three gaps and fixes before building.",
        },
        requirements: {
          ar: ["ثلاث ثغرات حقيقية لا شكلية.", "إصلاح تصميمي لكل ثغرة قبل كود."],
          en: [
            "Three real gaps, not cosmetic.",
            "A design fix per gap before code.",
          ],
        },
        hint: {
          ar: "ابحث عما سيكسر في شهر الإغلاق الأول.",
          en: "Search for what breaks in the first closing month.",
        },
        solution: {
          language: "sql",
          code: "-- ثغرة 1: حملة بلا تغطية -> حقيقة بلا قياسات\n-- ثغرة 2: شريحة عميل بلا SCD -> نوع 2 لتطورها\n-- ثغرة 3: مرتجع متأخر بلا سياسة -> إغلاق وإعادة بيان معلنة\nSELECT 'design reviewed' AS done;",
          explanation: {
            ar: "مراجعة هجومية قبل بناء أرخص من إعادة بناء بعد نشر.",
            en: "Attacking review before building is cheaper than rebuilding after publishing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تصميم من أسئلة إدارة لا مرآة جداول مصدر.",
      "مصفوفة حافلة وحبيبية معلنة لكل حقيقة أول وثيقة.",
      "SCD لكل عمود ومقياس بعقد ومالك وقابلية جمع.",
      "جودة وأداء وسياسات جزء تصميم لا إضافة لاحقة.",
      "وثيقة يبنيها غيرك دون سؤالك معيار الاكتمال.",
    ],
    takeawaysEn: [
      "Design from management questions, not source-table mirrors.",
      "Bus matrix and declared grain per fact are the first document.",
      "SCD per column; metrics with contract, owner, and additivity.",
      "Quality, performance, and policies are design, not later additions.",
      "A document someone else builds without asking you is completeness.",
    ],
    glossary: [
      {
        term: "وثيقة التصميم (Design Document)",
        definition: {
          ar: "أسئلة ومصفوفة وحبيبيات وعقود وسياسات قبل بناء.",
          en: "Questions, matrix, grains, contracts, and policies before building.",
        },
      },
      {
        term: "عقد SCD (SCD Contract)",
        definition: {
          ar: "نوع تاريخ معلن ومبرر لكل عمود وصفي.",
          en: "A declared justified history type per descriptive column.",
        },
      },
      {
        term: "سؤال إدارة (Management Question)",
        definition: {
          ar: "سؤال عمل حرفي يبرر عملية وحبيبية ومقياسًا.",
          en: "A literal business question justifying process, grain, and metric.",
        },
      },
      {
        term: "مراجعة هجومية (Attacking Review)",
        definition: {
          ar: "بحث مقصود عن ثغرات تصميم قبل بناء ونشر.",
          en: "Deliberate search for design gaps before building and publishing.",
        },
      },
      {
        term: "حقيقة تغطية (Coverage Fact)",
        definition: {
          ar: "صف بلا قياسات يسجل ترويج منتج في فرع ويوم وحملة.",
          en: "A factless row recording product promotion in branch, day, campaign.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- مصفوفة حافلة المشروع الختامي\nCREATE TABLE bus_matrix (process TEXT, dimension TEXT, grain TEXT);\nINSERT INTO bus_matrix VALUES\n ('sales','date','order line'),('sales','product','order line'),\n ('sales','customer','order line'),('sales','branch','order line'),\n ('returns','date','return line'),('returns','product','return line'),\n ('returns','customer','return line'),('returns','branch','return line'),\n ('inventory','date','product-branch-day'),('inventory','product','product-branch-day'),\n ('inventory','branch','product-branch-day'),\n ('campaign','date','product-branch-day-campaign'),\n ('campaign','product','product-branch-day-campaign'),\n ('campaign','branch','product-branch-day-campaign'),\n ('campaign','campaign','product-branch-day-campaign');\nSELECT dimension, COUNT(DISTINCT process) AS processes FROM bus_matrix\nGROUP BY dimension ORDER BY processes DESC, dimension;",
    quiz: [
      {
        questionAr: "أول وثيقة في تصميم الختامي؟",
        questionEn: "First document in capstone design?",
        optionsAr: [
          "كود تحميل نهائي",
          "ألوان لوحة تنفيذية",
          "فاتورة منصة سحابية",
          "أسئلة إدارة ومصفوفة حافلة وحبيبيات",
        ],
        optionsEn: [
          "Final loading code",
          "Executive dashboard colors",
          "Cloud platform invoice",
          "Management questions, bus matrix, and grains",
        ],
        answer: 3,
        explanationAr: "التصميم يبدأ من أسئلة عمل لا جداول مصدر.",
        explanationEn:
          "Design starts from business questions, not source tables.",
      },
      {
        questionAr: "عمود وصفي بلا نوع SCD في التصميم. الخطر؟",
        questionEn: "Descriptive column with no SCD type in design. Danger?",
        optionsAr: [
          "لا خطر إطلاقًا",
          "سرعة بناء أعلى دائمًا",
          "منفذ يخترع معنى تاريخ أثناء كود فيتنازع لاحقًا",
          "أبعاد أقل حتمًا",
        ],
        optionsEn: [
          "No danger at all",
          "Always faster building",
          "Builder invents history meaning while coding, disputed later",
          "Necessarily fewer dimensions",
        ],
        answer: 2,
        explanationAr: "قرار تاريخ ضمني نزاع مؤجل.",
        explanationEn: "An implicit history decision is a postponed dispute.",
      },
      {
        questionAr: "أثر حملة على منتجات مروجة بلا بيع يحتاج؟",
        questionEn: "Campaign effect on promoted-unsold products needs?",
        optionsAr: [
          "حقائق مبيعات فقط",
          "حقيقة تغطية بلا قياسات تربط بالمبيعات",
          "حذف الحملة",
          "تخمين تسويقي",
        ],
        optionsEn: [
          "Sales facts only",
          "Factless coverage fact joined to sales",
          "Deleting the campaign",
          "Marketing guesswork",
        ],
        answer: 1,
        explanationAr: "ما لم يحدث يسجل تغطية صريحة.",
        explanationEn: "What did not happen is recorded as explicit coverage.",
      },
      {
        questionAr: "معيار اكتمال وثيقة التصميم؟",
        questionEn: "Design document completeness standard?",
        optionsAr: [
          "يبنيها غيرك دون سؤالك",
          "طولها عشر صفحات",
          "ألوانها جميلة",
          "وقعتها الإدارة دون قراءة",
        ],
        optionsEn: [
          "Someone else builds it without asking you",
          "Ten pages long",
          "Pretty colors",
          "Management signed unread, based on a different past experience",
        ],
        answer: 0,
        explanationAr: "عقود مكتوبة كاملة تلغي التخمين أثناء بناء.",
        explanationEn:
          "Complete written contracts eliminate guessing during building.",
      },
    ],
  },
  {
    slug: "capstone-build-warehouse-rubric",
    titleAr:
      "المشروع الختامي: بناء المستودع ومعيار تقييم 100 نقطة (Capstone Build & Rubric)",
    titleEn: "Capstone: Building the Warehouse with a 100-Point Rubric",
    summaryAr:
      "المرحلة الأخيرة: بناء مستودع المتجر الوهمي كاملًا بSQL يعمل محليًا على SQLite أو DuckDB: تجهيز خام، أبعاد متوافقة SCD2 وبُعد تاريخ، حقائق بأنواعها، تحميل تزايدي آمن، فحوص جودة ومطابقة، مقاييس دلالية، مجمع مجسد، وإجابة أسئلة الإدارة الخمسة، مقيمًا بمعيار 100 نقطة صريح.",
    summaryEn:
      "Final phase: building the complete fictional-store warehouse in SQL running locally on SQLite or DuckDB — raw staging, conformed SCD2 dimensions and date dimension, typed facts, safe incremental loading, quality and reconciliation checks, semantic metrics, materialized aggregate, and answers to the five management questions, graded by an explicit 100-point rubric.",
    duration: "180 دقيقة",
    source: "https://duckdb.org/docs/",
    prerequisitesAr: [
      "درس تصميم الختامي السابق بوثيقة كاملة.",
      "الكورس كله مهارات بناء وفحص وتوثيق.",
    ],
    prerequisitesEn: [
      "Previous capstone design lesson with complete document.",
      "The whole course's build, check, and documentation skills.",
    ],
    objectivesAr: [
      "بناء مستودع كامل بطبقات مرتبة وحقائق بأنواعها وأبعاد متوافقة.",
      "تحميل تزايدي وحدث CDC وإعادة ملء آمنة الإعادة مثبتة.",
      "فحوص جودة ومطابقة وبوابة نشر بمخرجات محفوظة.",
      "إجابة أسئلة إدارة خمسة وتقييم ذاتي بمعيار 100 نقطة.",
    ],
    objectivesEn: [
      "Build a complete warehouse with ordered layers, typed facts, conformed dimensions.",
      "Proven safe incremental loading, CDC event, and backfill.",
      "Quality and reconciliation checks and publishing gate with saved outputs.",
      "Answer five management questions and self-grade with the 100-point rubric.",
    ],
    explanationAr: [
      "البناء بترتيب التصميم: تجهيز خام شاهد أمين، أبعاد متوافقة بمفاتيح بديلة وبُعد تاريخ وبُعد عميل SCD2، حقائق مبيعات ومرتجعات معاملة ومخزون لقطة وتغطية حملة بلا قياسات، تحميل تزايدي بعلامة وحذف نافذة، حدث CDC انتقال مدينة وحذف طلب بعلم، فحوص جودة ومطابقة وبوابة، مقاييس دلالية بعقود، مجمع شهري مجسد بحداثة معلنة. كل خطوة SQL يعمل محليًا، وينتقل منطقها إلى dbt فوق Snowflake أو BigQuery بتغيير لهجة لا معنى.",
      "أسئلة الإدارة الخمسة اختبار قبولك الحقيقي: إيراد وهامش فئة وفرع شهريًا كما كان وكما هو الآن، مرتجع كل منتج، رصيد مخزون واتجاه، أثر حملة بمروج بلا بيع، أفضل عملاء بشريحة متطورة. كل جواب استعلام بمخرجات مفسرة تجاريًا لا أرقام عارية، وكل رقم قابل للتتبع بسلالة إلى خام مصدره. إن عجز سؤال، عد لتصميمك ووثق الثغرة وإصلاحها؛ مشروع ختامي يعترف بحدوده أقوى من مشروع يدعي كمالًا كاذبًا.",
      "معيار 100 نقطة: تصميم ومصفوفة وحبيبيات 20، أبعاد متوافقة وSCD وتاريخ 20، حقائق بأنواعها وتحميل آمن وCDC وإعادة ملء 20، جودة ومطابقة وبوابة 15، مقاييس دلالية وأسئلة إدارة مفسرة 15، أداء وتجسيد وتوثيق وتسليم 10. قيّم نفسك بصدق بأدلة محفوظة لكل بند، واكتب خطة تحسين لأدنى بندين. تخرجك من الكورس ليس معرفة مصطلحات، بل مستودع صغير موثوق يجيب أسئلة عمل بتاريخ صادق وأرقام يمكن الدفاع عنها.",
    ],
    explanationEn: [
      "Build in design order: raw staging as faithful witness, conformed dimensions with surrogate keys, date dimension, SCD2 customer dimension, transaction sales and returns facts, inventory snapshot, factless campaign coverage, watermark incremental loading with window delete, CDC city-move and flag-delete order events, quality and reconciliation checks with a gate, semantic metrics with contracts, and a materialized monthly aggregate with declared freshness. Every step is SQL running locally, its logic transferring to dbt over Snowflake or BigQuery by dialect change, not meaning.",
      "The five management questions are your real acceptance test: revenue and margin per category and branch monthly as-was and as-is, return rate per product, inventory balance and trend, campaign effect with promoted-unsold, most valuable customers with evolving segment. Each answer is a query with commercially interpreted output, not bare numbers, and each number traceable by lineage to its raw source. If a question fails, return to your design and document the gap and fix; a capstone admitting limits is stronger than one claiming false perfection.",
      "The 100-point rubric: design, matrix, and grains 20; conformed dimensions, SCD, and history 20; typed facts, safe loading, CDC, and backfill 20; quality, reconciliation, and gate 15; semantic metrics and interpreted management questions 15; performance, materialization, documentation, and delivery 10. Grade yourself honestly with saved evidence per item, and write an improvement plan for your two lowest items. Graduating this course is not knowing terms, but a trustworthy mini warehouse answering business questions with honest history and defensible numbers.",
    ],
    sections: [
      {
        title: {
          ar: "بناء صغير كامل: نجمة وتاريخ ومقياس دلالي",
          en: "Complete mini build: star, history, and semantic metric",
        },
        paragraphs: {
          ar: [
            "(1) أبعاد منتج وعميل SCD2 وفرع. (2) حقائق مبيعات ومرتجعات. (3) مقياس مرتجع دلالي بحفر عبر. هذا قلب بناء ختاميك صغيرًا؛ وسعه ببيانات أكثر وحقائق مخزون وتغطية وفحوص كاملة في تسليمك.",
            "لاحظ كل رقم يفسر: مرتجع إلكترونيات مرتفع قرار مراجعة جودة أو وصف منتج، لا رقم يمر صامتًا.",
          ],
          en: [
            "(1) Product, SCD2 customer, and branch dimensions. (2) Sales and returns facts. (3) Semantic return metric via drill-across. This is your capstone build's heart in miniature; expand it with more data, inventory and coverage facts, and full checks in your delivery.",
            "Notice every number interpreted: high Electronics returns mean a quality or product-description review decision, not a number passing silently.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- قلب بناء الختامي: أبعاد متوافقة وحقائق ومقياس مرتجع\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (product_key INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics'),(2,'Notebook','Stationery');\nINSERT INTO fact_sales VALUES (1,1000),(2,500);\nINSERT INTO fact_returns VALUES (1,150);\nWITH s AS (SELECT p.category, SUM(f.amount) AS sales FROM fact_sales f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category),\n     r AS (SELECT p.category, SUM(f.amount) AS returns FROM fact_returns f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category)\nSELECT s.category, s.sales, COALESCE(r.returns,0) AS returns,\n  ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM s LEFT JOIN r ON r.category=s.category ORDER BY s.category;",
          explanation: {
            ar: "إلكترونيات مرتجع 15% يستحق مراجعة جودة ووصف، وقرطاسية صفر. مقياس دلالي واحد يقرأه كل مستهلك بتعريف ثابت.",
            en: "Electronics returns 15% deserve quality and description review; Stationery zero. One semantic metric every consumer reads with a fixed definition.",
          },
          expectedOutput:
            "Electronics | 1000 | 150 | 15\nStationery | 500 | 0 | 0",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: كل رقم ختامي بتفسير قرار",
            en: "Tip: every capstone number with a decision interpretation",
          },
          body: {
            ar: "تسليم أرقام عارية نصف عمل؛ جملة قرار تجاري لكل جواب إدارة هي النصف الذي يوظفك.",
            en: "Delivering bare numbers is half the work; a business decision sentence per management answer is the half that gets you hired.",
          },
        },
      },
      {
        title: {
          ar: "معيار 100 نقطة: قيّم بأدلة لا بانطباع",
          en: "100-point rubric: grade with evidence, not impression",
        },
        paragraphs: {
          ar: [
            "المعيار جدول بنود ونقاط وأدلة مطلوبة. قيّم نفسك أو قيّم زميلك بملفات ومخرجات محفوظة لكل بند، واكتب خطة تحسين لأدنى بندين. مشروع بلا أدلة فحص وإعادة تشغيل يخسر نقاط جودة وتحميل مهما بدت لوحاته جميلة، لأن الثقة تبنى بأدلة لا بعرض.",
            "احتفظ بملف تسليم: تصميم، كود بناء، مخرجات فحوص، أجوبة إدارة مفسرة، تقييم ذاتي وخطة تحسين.",
          ],
          en: [
            "The rubric is a table of items, points, and required evidence. Grade yourself or a peer with saved files and outputs per item, and write an improvement plan for the two lowest. A project without check and rerun evidence loses quality and loading points however pretty its dashboards, because trust is built with evidence, not presentation.",
            "Keep a delivery file: design, build code, check outputs, interpreted management answers, self-grade, and improvement plan.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- معيار تقييم الختامي 100 نقطة بأدلة مطلوبة\nCREATE TABLE rubric (item TEXT, points INTEGER, evidence TEXT);\nINSERT INTO rubric VALUES\n ('design matrix grains',20,'design document'),\n ('conformed dimensions SCD history',20,'SCD contracts and checks'),\n ('typed facts safe loading CDC backfill',20,'rerun proof totals'),\n ('quality reconciliation gate',15,'saved check outputs'),\n ('semantic metrics management answers',15,'interpreted query outputs'),\n ('performance materialization documentation',10,'freshness and delivery file');\nSELECT SUM(points) AS total_points, COUNT(*) AS items FROM rubric;",
          explanation: {
            ar: "ستة بنود مجموعها 100 نقطة، لكل بند دليل محفوظ يطلب قبل منح نقاطه.",
            en: "Six items totaling 100 points, each requiring saved evidence before its points are granted.",
          },
          expectedOutput: "100 | 6",
        },
        table: {
          title: {
            ar: "معيار تقييم الختامي التفصيلي",
            en: "Detailed capstone rubric",
          },
          headers: {
            ar: ["البند", "النقاط", "دليل قبول"],
            en: ["Item", "Points", "Acceptance evidence"],
          },
          rows: [
            {
              cellsAr: [
                "تصميم ومصفوفة وحبيبيات",
                "20",
                "وثيقة أسئلة ومصفوفة وحبيبيات معلنة",
              ],
              cellsEn: [
                "Design, matrix, grains",
                "20",
                "Questions, matrix, declared grains document",
              ],
            },
            {
              cellsAr: [
                "أبعاد متوافقة وSCD وتاريخ",
                "20",
                "عقود SCD وفحص نسخة حالية واحدة",
              ],
              cellsEn: [
                "Conformed dimensions, SCD, history",
                "20",
                "SCD contracts, one-current-version check",
              ],
            },
            {
              cellsAr: [
                "حقائق وتحميل آمن وCDC وإعادة ملء",
                "20",
                "إعادة تشغيل بمجاميع متطابقة محفوظة",
              ],
              cellsEn: [
                "Facts, safe loading, CDC, backfill",
                "20",
                "Rerun with saved identical totals",
              ],
            },
            {
              cellsAr: [
                "جودة ومطابقة وبوابة نشر",
                "15",
                "مخرجات فحوص ومطابقة محفوظة",
              ],
              cellsEn: [
                "Quality, reconciliation, gate",
                "15",
                "Saved check and reconciliation outputs",
              ],
            },
            {
              cellsAr: [
                "مقاييس دلالية وأسئلة إدارة",
                "15",
                "خمسة أجوبة مفسرة تجاريًا",
              ],
              cellsEn: [
                "Semantic metrics, management questions",
                "15",
                "Five commercially interpreted answers",
              ],
            },
            {
              cellsAr: [
                "أداء وتجسيد وتوثيق وتسليم",
                "10",
                "مجمع بحداثة معلنة وملف تسليم كامل",
              ],
              cellsEn: [
                "Performance, materialization, documentation",
                "10",
                "Aggregate with declared freshness, complete delivery file",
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
          ar: "خطأ: بناء بلا تصميم موثق سابق",
          en: "Mistake: building with no prior documented design",
        },
        body: {
          ar: "جداول مرتجلة تتنازع معانيها؛ وثيقة تصميم الختامي عقد بناءك.",
          en: "Improvised tables with disputed meanings; the capstone design document is your build contract.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أجوبة إدارة أرقام عارية",
          en: "Mistake: management answers as bare numbers",
        },
        body: {
          ar: "رقم بلا تفسير قرار نصف تسليم؛ جملة تجارية لكل جواب.",
          en: "A number with no decision interpretation is half delivery; a business sentence per answer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تقييم ذاتي بانطباع بلا أدلة",
          en: "Mistake: self-grading by impression without evidence",
        },
        body: {
          ar: "نقاط بلا مخرجات فحص وإعادة تشغيل وهم؛ دليل محفوظ لكل بند.",
          en: "Points without check and rerun outputs are illusion; saved evidence per item.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين الختامي: التسليم الكامل",
          en: "Capstone exercise: complete delivery",
        },
        prompt: {
          ar: "سلّم مستودعك الصغير: تصميم وكود بناء يعمل محليًا ومخرجات فحوص وأجوبة أسئلة إدارة خمسة مفسرة وتقييم ذاتي بمعيار 100 وخطة تحسين بندين.",
          en: "Deliver your mini warehouse: design, locally running build code, check outputs, five interpreted management answers, 100-point self-grade, and a two-item improvement plan.",
        },
        requirements: {
          ar: ["كود يعمل من الصفر بترتيب موثق.", "أدلة محفوظة لكل بند معيار."],
          en: [
            "Code running from zero in documented order.",
            "Saved evidence for every rubric item.",
          ],
        },
        hint: {
          ar: "شغل تسليمك من قاعدة فارغة قبل إعلانه جاهزًا.",
          en: "Run your delivery from an empty database before declaring it ready.",
        },
        solution: {
          language: "sql",
          code: "-- تسليم: تصميم، بناء مرتب، فحوص محفوظة، خمسة أجوبة مفسرة\n-- تقييم ذاتي بمعيار 100 بأدلة، خطة تحسين أدنى بندين\nSELECT 'capstone delivered with evidence' AS done;",
          explanation: {
            ar: "تسليم يعمل من الصفر بأدلة هو تخرج مهني لا واجب مدرسي.",
            en: "A delivery running from zero with evidence is professional graduation, not school homework.",
          },
        },
      },
      {
        title: {
          ar: "تمرين الختامي: مراجعة زميل بمعيار",
          en: "Capstone exercise: peer review by rubric",
        },
        prompt: {
          ar: "راجع مشروع زميل بمعيار 100: امنح نقاطًا بأدلة فقط، واكتب أقوى بند وثغرة حرجة وخطة إصلاح واحدة قابلة للتنفيذ أسبوعًا.",
          en: "Review a peer's project by the 100-point rubric: grant points only with evidence, write the strongest item, one critical gap, and one fix plan executable in a week.",
        },
        requirements: {
          ar: [
            "نقاط مبررة بأدلة محفوظة لا انطباع.",
            "ثغرة حرجة وخطة إصلاح محددة المدة.",
          ],
          en: [
            "Points justified by saved evidence, not impression.",
            "A critical gap and time-bounded fix plan.",
          ],
        },
        hint: {
          ar: "ابحث عن فحص غائب وإعادة تشغيل غير مثبتة أولًا.",
          en: "Search first for a missing check and unproven rerun.",
        },
        solution: {
          language: "sql",
          code: "-- أقوى بند بدليله، ثغرة حرجة بأثرها على رقم منشور\n-- خطة إصلاح أسبوع: فحص أو إعادة ملء أو عقد مقياس واحد\nSELECT 'peer reviewed by rubric' AS done;",
          explanation: {
            ar: "مراجعة بأدلة تبني مهندسين يثق ببعضهم وبأرقامهم.",
            en: "Evidence-based review builds engineers who trust each other and their numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "بناء مرتب بتصميم موثق وحقائق بأنواعها وأبعاد متوافقة.",
      "أسئلة إدارة خمسة مفسرة اختبار قبول حقيقي.",
      "معيار 100 نقطة بأدلة محفوظة لكل بند.",
      "ثغرة معترف بها بخطة إصلاح أقوى من كمال كاذب.",
      "تخرجك مستودع موثوق بتاريخ صادق وأرقام يدافع عنها.",
    ],
    takeawaysEn: [
      "Ordered building by documented design, typed facts, conformed dimensions.",
      "Five interpreted management questions are the real acceptance test.",
      "100-point rubric with saved evidence per item.",
      "An admitted gap with a fix plan beats false perfection.",
      "Graduation is a trustworthy warehouse with honest history and defensible numbers.",
    ],
    glossary: [
      {
        term: "معيار التقييم (Rubric)",
        definition: {
          ar: "بنود ونقاط وأدلة قبول معلنة قبل تقييم عمل.",
          en: "Items, points, and acceptance evidence declared before grading work.",
        },
      },
      {
        term: "ملف التسليم (Delivery File)",
        definition: {
          ar: "تصميم وكود ومخرجات فحوص وأجوبة وتقييم في حزمة واحدة.",
          en: "Design, code, check outputs, answers, and grading in one package.",
        },
      },
      {
        term: "دليل القبول (Acceptance Evidence)",
        definition: {
          ar: "مخرجات محفوظة تثبت بند معيار قبل منح نقاطه.",
          en: "Saved outputs proving a rubric item before granting its points.",
        },
      },
      {
        term: "خطة تحسين (Improvement Plan)",
        definition: {
          ar: "إصلاح محدد لأدنى بنود التقييم بمدة ومالك.",
          en: "A bounded fix for the lowest-graded items with duration and owner.",
        },
      },
      {
        term: "مستودع موثوق (Trustworthy Warehouse)",
        definition: {
          ar: "تاريخ صادق وأرقام يدافع عنها بفحوص وسلالة وعقود.",
          en: "Honest history and defensible numbers with checks, lineage, and contracts.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- قلب بناء الختامي: أبعاد متوافقة وحقائق ومقياس مرتجع\nCREATE TABLE dim_product (product_key INTEGER PRIMARY KEY, product_name TEXT, category TEXT);\nCREATE TABLE fact_sales (product_key INTEGER, amount REAL);\nCREATE TABLE fact_returns (product_key INTEGER, amount REAL);\nINSERT INTO dim_product VALUES (1,'Keyboard','Electronics'),(2,'Notebook','Stationery');\nINSERT INTO fact_sales VALUES (1,1000),(2,500);\nINSERT INTO fact_returns VALUES (1,150);\nWITH s AS (SELECT p.category, SUM(f.amount) AS sales FROM fact_sales f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category),\n     r AS (SELECT p.category, SUM(f.amount) AS returns FROM fact_returns f JOIN dim_product p ON p.product_key=f.product_key GROUP BY p.category)\nSELECT s.category, s.sales, COALESCE(r.returns,0) AS returns,\n  ROUND(100.0*COALESCE(r.returns,0)/s.sales,1) AS return_pct\nFROM s LEFT JOIN r ON r.category=s.category ORDER BY s.category;",
    quiz: [
      {
        questionAr: "أقوى دليل على تحميل آمن في تسليم الختامي؟",
        questionEn: "Strongest evidence of safe loading in capstone delivery?",
        optionsAr: [
          "إعادة تشغيل بمجاميع متطابقة محفوظة",
          "لوحة جميلة الألوان، وهو ما يختصر خطوات كثيرة الآن",
          "كود طويل",
          "وعد شفهي بالسلامة",
        ],
        optionsEn: [
          "Rerun with saved identical totals",
          "Pretty-colored dashboard, which skips many steps for now",
          "Long code",
          "Verbal safety promise",
        ],
        answer: 0,
        explanationAr: "الثقة بأدلة محفوظة لا بعرض أو وعد.",
        explanationEn: "Trust by saved evidence, not presentation or promise.",
      },
      {
        questionAr: "سؤال إدارة يعجز نموذجك عن جوابه. التصرف المهني؟",
        questionEn:
          "A management question your model cannot answer. Professional action?",
        optionsAr: [
          "اختراع رقم تقريبي صامت، ما دامت الأسئلة محدودة اليوم",
          "توثيق ثغرة وخطة إصلاح في التسليم",
          "حذف السؤال من القائمة",
          "لوم الإدارة",
        ],
        optionsEn: [
          "Inventing a silent approximate number, while questions stay limited today",
          "Documenting the gap and fix plan in delivery",
          "Deleting the question from the list",
          "Blaming management",
        ],
        answer: 1,
        explanationAr: "اعتراف بحدود بخطة أقوى من كمال كاذب.",
        explanationEn: "Admitting limits with a plan beats false perfection.",
      },
      {
        questionAr: "بند جودة ومطابقة وبوابة في المعيار نقاطه؟",
        questionEn: "Quality, reconciliation, and gate rubric points?",
        optionsAr: [
          "نقطة واحدة شكلية، لأن الفريق اعتاد هذا الأسلوب",
          "50 نقطة بلا أدلة",
          "15 نقطة بأدلة فحوص محفوظة",
          "لا نقاط للجودة",
        ],
        optionsEn: [
          "One cosmetic point",
          "50 points with no evidence, because the team is used to this style",
          "15 points with saved check evidence",
          "No points for quality",
        ],
        answer: 2,
        explanationAr: "الجودة ركن تقييم بأدلة لا زينة تسليم.",
        explanationEn:
          "Quality is a graded pillar with evidence, not delivery decoration.",
      },
      {
        questionAr: "تخرجك من الكورس يثبته ماذا؟",
        questionEn: "What proves your course graduation?",
        optionsAr: [
          "حفظ مصطلحات إنجليزية فقط، دون التفكير في إعادة التشغيل",
          "عدد لوحات ملونة",
          "شهادة بلا مشروع",
          "مستودع صغير موثوق يجيب أسئلة عمل بتاريخ صادق",
        ],
        optionsEn: [
          "Memorizing English terms only, without thinking about reruns, relying only on current volume",
          "Colorful dashboard count",
          "A certificate with no project",
          "A trustworthy mini warehouse answering business questions with honest history",
        ],
        answer: 3,
        explanationAr: "بناء موثوق بأدلة هو الإثبات المهني.",
        explanationEn:
          "Trustworthy building with evidence is the professional proof.",
      },
    ],
  },
];
