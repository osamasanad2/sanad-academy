import type { CourseLesson } from "@/data/course-types";

export const systemDesignUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "databases-sql-nosql-indexing",
    titleAr: "قواعد البيانات: SQL وNoSQL والفهارس واختيار التخزين",
    titleEn: "Databases: SQL, NoSQL, indexes, and choosing storage",
    summaryAr:
      "قلب كل نظام بياناته: قواعد علائقية بجداول وعلاقات ومعاملات آمنة، وقواعد NoSQL مرنة لأشكال بيانات مختلفة، وفهرس يجعل البحث لحظيًا. تتعلم الاختيار بسؤال: ما شكل بياناتي وكيف سأسأل عنها؟",
    summaryEn:
      "Data is every system's heart: relational databases with tables, relationships, and safe transactions; flexible NoSQL for varied data shapes; and indexes making search instant. You learn to choose by asking: what shape is my data and how will I query it?",
    duration: "90 دقيقة",
    source: "https://www.postgresql.org/docs/current/indexes.html",
    prerequisitesAr: [
      "الدرس السابق: التوسع وموازنة الحمل: خادم أكبر أم خوادم أكثر؟.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Scaling and load balancing: a bigger server or more servers?.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح الجدول والصف والمفتاح الأساسي بلغة بسيطة",
      "التمييز بين SQL وNoSQL ومتى يناسب كلٌّ",
      "فهم المعاملة: الكل أو لا شيء",
      "شرح الفهرس بتشبيه فهرس الكتاب وثمنه",
      "اختيار تخزين بحسب شكل البيانات والأسئلة",
    ],
    objectivesEn: [
      "Explain table, row, and primary key simply",
      "Distinguish SQL from NoSQL and when each fits",
      "Understand transactions: all or nothing",
      "Explain indexes via a book index and their cost",
      "Choose storage by data shape and questions",
    ],
    explanationAr: [
      "القاعدة العلائقية (Relational Database) جداول مثل جداول حسابات: كل جدول لشيء واحد (زبائن، طلبات)، وكل صف سجل، وكل عمود صفة. المفتاح الأساسي (Primary Key) رقم فريد يميز كل صف، والمفتاح الخارجي (Foreign Key) إشارة لصف في جدول آخر تربط الطلب بزبونه. لغة SQL هي لغة السؤال والتعديل.",
      "المعاملة (Transaction) مجموعة خطوات تنجح كلها أو تُلغى كلها: خصم من حساب وإضافة لآخر لا يجوز أن يتم أحدهما وحده. خصائص ACID تلخص الأمان: ذرية واتساق وعزل وديمومة، وهي سبب اعتماد البنوك على القواعد العلائقية.",
      "قواعد NoSQL عائلة أشكال: مستندات (Document) مثل ملف JSON لكل منتج بصفات مختلفة، ومفتاح-قيمة (Key-Value) للبحث الخاطف برقم، وأعمدة واسعة للكتابة الضخمة، ورسوم بيانية للعلاقات المتشابكة. مرونة الشكل والتوسع الأفقي قوتها، والعلاقات والمعاملات المعقدة ضعفها النسبي.",
      "الفهرس (Index) فهرس آخر الكتاب: بدل قراءة كل الصفحات، يقفز بك لموضع الصف. بحث بلا فهرس يمسح الجدول كله، وبفهرس يصل في خطوات لوغاريتمية قليلة. ثمنه مساحة وبطء كتابة قليل لأنه يُحدّث مع كل تعديل، فلا فهرس لكل عمود بلا سؤال يخدمه.",
    ],
    explanationEn: [
      "A relational database is tables like spreadsheets: one table per thing (customers, orders), each row a record, each column an attribute. The primary key is a unique number identifying each row; a foreign key points to a row in another table, linking an order to its customer. SQL is the language of asking and modifying.",
      "A transaction is a set of steps that all succeed or all cancel: debiting one account and crediting another must never half-happen. ACID summarizes the safety—atomicity, consistency, isolation, durability—and is why banks rely on relational databases.",
      "NoSQL is a family of shapes: documents like a JSON file per product with varying attributes, key-value for lightning lookup by id, wide-column for massive writes, and graph for tangled relationships. Shape flexibility and horizontal scaling are its strengths; complex relations and transactions its relative weakness.",
      "An index is a book's back index: instead of reading every page, it jumps you to the row. Unindexed search scans the whole table; indexed search arrives in a few logarithmic steps. Its price is space and slightly slower writes since it updates with every change—so no index without a question it serves.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — بحث بفهرس وبلا فهرس",
          en: "Start here: an easy example first—search with and without an index",
        },
        paragraphs: {
          ar: [
            "قاموس Python هنا يمثل فهرسًا: مفتاح يوصلك للقيمة فورًا، بينما البحث في قائمة يفحص عنصرًا عنصرًا. جرّب تغيير الرقم المطلوب.",
          ],
          en: [
            "A Python dictionary here stands for an index: a key takes you straight to the value, while searching a list checks item by item. Try changing the wanted id.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'orders = {101: "قهوة", 102: "شاي", 103: "عصير"}\nprint(orders[102])        # بحث بالفهرس: فوري\nprint(102 in orders)      # هل يوجد؟',
          explanation: {
            ar: "(1) قاموس يربط رقم الطلب باسمه كما يربط الفهرس المفتاح بموضع الصف؛ الأقواس {} للقاموس. (2) orders[102] قفزة مباشرة للقيمة. (3) in تسأل عن الوجود وترد True أي نعم. تخيل مليون طلب: القفزة تبقى فورية بينما فحص قائمة قد يمر على مليون عنصر.",
            en: "(1) A dictionary maps order id to name as an index maps key to row position; {} makes a dictionary. (2) orders[102] jumps straight to the value. (3) in asks existence, answering True. Imagine a million orders: the jump stays instant while scanning a list may pass a million items.",
          },
          expectedOutput: "شاي\nTrue",
        },
      },
      {
        title: {
          ar: "الاختيار العملي ونمو القاعدة",
          en: "Practical choice and database growth",
        },
        paragraphs: {
          ar: [
            "ابدأ غالبًا بقاعدة علائقية واحدة قوية مثل PostgreSQL: علاقات ومعاملات وفهارس وJSON عند الحاجة، وتكفي معظم المنتجات سنوات. انتقل أو أضف NoSQL عندما يفرض الشكل أو الحجم: كتالوج منتجات بصفات متباينة، جلسات بمفتاح-قيمة، قياسات أجهزة بكتابة هائلة.",
            "عندما تكبر القاعدة: فهارس صحيحة أولًا، ثم نسخ قراءة توزع الأسئلة، ثم تقسيم (Partitioning) الجدول الضخم بحسب تاريخ أو منطقة، وأخيرًا تجزئة (Sharding) على قواعد متعددة وهي أعقد خطوة لأن الربط بين الجداول يصعب. لا تقفز للأعقد قبل استنفاد الأبسط.",
          ],
          en: [
            "Usually start with one strong relational database like PostgreSQL: relations, transactions, indexes, and JSON when needed—enough for most products for years. Move or add NoSQL when shape or scale forces it: a product catalog with varying attributes, sessions in key-value, device telemetry with huge writes.",
            "As the database grows: correct indexes first, then read replicas spreading questions, then partitioning a huge table by date or region, and finally sharding across databases—the hardest step because joins get difficult. Never jump to the hardest before exhausting the simpler.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: { ar: "قرار: أي تخزين؟", en: "Decision: which storage?" },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مال وطلبات وعلاقات دقيقة",
                "علائقية SQL",
                "معاملات واتساق صارم",
              ],
              cellsEn: [
                "Money, orders, precise relations",
                "Relational SQL",
                "Transactions and strict consistency",
              ],
            },
            {
              cellsAr: [
                "منتجات بصفات مختلفة كل مرة",
                "مستندات NoSQL",
                "شكل مرن بلا أعمدة فارغة",
              ],
              cellsEn: [
                "Products with varying attributes",
                "Document NoSQL",
                "Flexible shape, no empty columns",
              ],
            },
            {
              cellsAr: ["جلسات وبحث برقم فقط", "مفتاح-قيمة", "أسرع قفزة ممكنة"],
              cellsEn: [
                "Sessions and lookup by id only",
                "Key-value",
                "Fastest possible jump",
              ],
            },
            {
              cellsAr: [
                "علاقات متشابكة كأصدقاء الأصدقاء",
                "رسوم بيانية",
                "العلاقة هي السؤال نفسه",
              ],
              cellsEn: [
                "Tangled relations like friends-of-friends",
                "Graph",
                "The relationship is the question",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمم حول الأسئلة لا حول الأشياء فقط",
            en: "Tip: design around questions, not only things",
          },
          body: {
            ar: "اكتب أهم خمسة أسئلة سيسألها نظامك، ثم اختر الشكل والفهارس التي تجيبها بسرعة.",
            en: "Write the five most important questions your system will ask, then choose the shape and indexes answering them fast.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "فهرس لكل عمود", en: "An index on every column" },
        body: {
          ar: "كتابة أبطأ ومساحة أكبر بلا أسئلة تخدمها.",
          en: "Slower writes and more space with no questions served.",
        },
      },
      {
        kind: "warning",
        title: { ar: "NoSQL لأنه رائج", en: "NoSQL because it is trendy" },
        body: {
          ar: "العلاقات والمعاملات تصبح عبئًا يدويًا عليك.",
          en: "Relations and transactions become your manual burden.",
        },
      },
      {
        kind: "warning",
        title: { ar: "تجزئة مبكرة", en: "Premature sharding" },
        body: {
          ar: "أعقد خطوة قبل استنفاد الفهارس والنسخ.",
          en: "The hardest step before exhausting indexes and replicas.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختر تخزينًا لثلاث حالات",
          en: "Choose storage for three cases",
        },
        prompt: {
          ar: "اختر وبرر: حسابات بنكية، كتالوج متجر بصفات متباينة، جلسات تسجيل دخول.",
          en: "Choose and justify: bank accounts, a store catalog with varying attributes, login sessions.",
        },
        requirements: {
          ar: ["اختيار لكل", "تبرير بسطر"],
          en: ["A choice each", "One-line justification"],
        },
        hint: {
          ar: "اسأل عن الشكل والسؤال.",
          en: "Ask about shape and question.",
        },
        solution: {
          language: "text",
          code: "بنك: SQL للمعاملات. كتالوج: مستندات للمرونة. جلسات: مفتاح-قيمة للسرعة.",
          explanation: {
            ar: "كل اختيار يتبع الحاجة.",
            en: "Each choice follows the need.",
          },
        },
      },
      {
        title: { ar: "ابنِ فهرسًا صغيرًا", en: "Build a tiny index" },
        prompt: {
          ar: "من قائمة طلبات (رقم، مشروب) ابنِ قاموسًا وابحث عن طلب برقمه.",
          en: "From a list of orders (id, drink) build a dictionary and look one up by id.",
        },
        requirements: {
          ar: ["بناء قاموس", "بحث ناجح"],
          en: ["Build a dictionary", "Successful lookup"],
        },
        hint: { ar: "حلقة تملأ القاموس.", en: "A loop fills the dictionary." },
        solution: {
          language: "python",
          code: 'rows = [(1, "قهوة"), (2, "شاي")]\nindex = {i: d for i, d in rows}\nprint(index[2])',
          explanation: {
            ar: "بناء الفهرس مرة يجعل كل بحث فوريًا.",
            en: "Building the index once makes every lookup instant.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العلائقية جداول وعلاقات ومعاملات آمنة",
      "NoSQL أشكال مرنة لأسئلة مختلفة",
      "الفهرس قفزة فورية بثمن مساحة وكتابة",
      "ابدأ بسيطًا واصعد التعقيد عند الحاجة",
    ],
    takeawaysEn: [
      "Relational means tables, relations, safe transactions",
      "NoSQL is flexible shapes for different questions",
      "An index is an instant jump paid in space and writes",
      "Start simple; climb complexity when needed",
    ],
    glossary: [
      {
        term: "Primary Key",
        termAr: "المفتاح الأساسي",
        definition: {
          ar: "رقم فريد يميز كل صف في الجدول.",
          en: "Unique number identifying each table row.",
        },
      },
      {
        term: "Transaction",
        termAr: "المعاملة",
        definition: {
          ar: "خطوات تنجح كلها أو تُلغى كلها.",
          en: "Steps that all succeed or all cancel.",
        },
      },
      {
        term: "Index",
        termAr: "الفهرس",
        definition: {
          ar: "بنية تقفز بك لموضع الصف دون مسح الجدول.",
          en: "Structure jumping to a row without scanning the table.",
        },
      },
      {
        term: "NoSQL",
        termAr: "قواعد غير علائقية",
        definition: {
          ar: "عائلة تخزين مرنة: مستندات ومفتاح-قيمة وغيرها.",
          en: "Flexible storage family: documents, key-value, and more.",
        },
      },
      {
        term: "Sharding",
        termAr: "التجزئة",
        definition: {
          ar: "تقسيم البيانات على قواعد متعددة بحسب مفتاح.",
          en: "Splitting data across databases by a key.",
        },
      },
    ],
    code: 'orders = {101: "قهوة", 102: "شاي", 103: "عصير"}\nprint(orders[102])        # بحث بالفهرس: فوري\nprint(102 in orders)      # هل يوجد؟',
    quiz: [
      {
        questionAr: "تحويل مال بين حسابين يحتاج أساسًا؟",
        questionEn: "Transferring money between accounts mainly needs?",
        optionsAr: [
          "معاملة: الكل أو لا شيء",
          "فهرسًا ملونًا",
          "قائمة طويلة",
          "ذاكرة مؤقتة",
        ],
        optionsEn: [
          "A transaction: all or nothing",
          "A colored index",
          "A long list",
          "A cache",
        ],
        answer: 0,
        explanationAr: "نصف تحويل كارثة.",
        explanationEn: "Half a transfer is a disaster.",
      },
      {
        questionAr: "بحث برقم طلب في مليون صف بطيء. أول علاج؟",
        questionEn: "Lookup by order id in a million rows is slow. First cure?",
        optionsAr: [
          "خادم أكبر فورًا",
          "فهرس على رقم الطلب",
          "حذف نصف الصفوف",
          "تغيير الاسم",
        ],
        optionsEn: [
          "A bigger server at once",
          "An index on order id",
          "Delete half the rows",
          "Rename it",
        ],
        answer: 1,
        explanationAr: "الفهرس قفزة بدل مسح.",
        explanationEn: "Index jumps instead of scanning.",
      },
      {
        questionAr: "منتجات كل منها بصفات مختلفة تمامًا. الأنسب؟",
        questionEn:
          "Products each with completely different attributes. Best fit?",
        optionsAr: [
          "جدول بألف عمود فارغ",
          "ملف نصي",
          "مستندات NoSQL",
          "لا تخزين",
        ],
        optionsEn: [
          "A table with a thousand empty columns",
          "A text file",
          "Document NoSQL",
          "No storage",
        ],
        answer: 2,
        explanationAr: "الشكل المرن للمستندات.",
        explanationEn: "Flexible shape suits documents.",
      },
      {
        questionAr: "ثمن الفهرس؟",
        questionEn: "The price of an index?",
        optionsAr: [
          "لا ثمن",
          "حذف البيانات",
          "بطء قراءة",
          "مساحة وبطء كتابة قليل",
        ],
        optionsEn: [
          "No price",
          "Data deletion",
          "Slower reads",
          "Space and slightly slower writes",
        ],
        answer: 3,
        explanationAr: "يُحدّث مع كل تعديل.",
        explanationEn: "It updates with every change.",
      },
    ],
  },
  {
    slug: "caching-and-cdn",
    titleAr: "التخزين المؤقت وCDN: إجابات جاهزة قرب المستخدم",
    titleEn: "Caching and CDN: ready answers near the user",
    summaryAr:
      "أسرع طلب هو الذي لا يسافر: ذاكرة مؤقتة تحفظ الإجابات المتكررة، وشبكة توصيل محتوى تضع نسخًا قرب المستخدمين حول العالم. تتعلم متى تخزن، وكم تبقى النسخة، وكيف لا تقدم معلومة منتهية.",
    summaryEn:
      "The fastest request is the one that never travels: a cache keeps repeated answers, and a content delivery network places copies near users worldwide. You learn what to cache, how long copies live, and how not to serve expired information.",
    duration: "85 دقيقة",
    source: "https://developer.mozilla.org/en-US/docs/Web/HTTP/Caching",
    prerequisitesAr: [
      "الدرس السابق: قواعد البيانات: SQL وNoSQL والفهارس واختيار التخزين.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Databases: SQL, NoSQL, indexes, and choosing storage.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "شرح الذاكرة المؤقتة بتشبيه مكتب قريب",
      "التمييز بين تخزين العميل والخادم وCDN",
      "فهم مدة الصلاحية وإبطال النسخة عند التعديل",
      "حساب أثر نسبة إصابة الذاكرة على الحمل",
      "معرفة ما لا يجب تخزينه مؤقتًا أبدًا",
    ],
    objectivesEn: [
      "Explain caching with a nearby-desk analogy",
      "Distinguish client, server, and CDN caching",
      "Understand TTL and invalidation on change",
      "Compute cache hit ratio effect on load",
      "Know what must never be cached",
    ],
    explanationAr: [
      "الذاكرة المؤقتة (Cache) نسخة قريبة سريعة من بيانات تُطلب كثيرًا: قائمة المقهى على مكتب الموظف بدل الذهاب للمخزن كل مرة. إصابة (Hit) تعني وجدنا النسخة فأجبنا فورًا، وإخفاق (Miss) يعني ذهبنا للمصدر ثم حفظنا نسخة للمرة القادمة.",
      "طبقات التخزين: متصفح العميل يحفظ الصور والملفات، وCDN شبكة خوادم حول العالم تحفظ نسخًا قرب كل منطقة فتقطع المسافة، وذاكرة خادم مثل Redis تحفظ نتائج استعلامات وجلسات. كل طبقة أقرب للمستخدم أسرع وأقل تحديثًا.",
      "مدة الصلاحية (TTL) عمر النسخة قبل اعتبارها منتهية: قائمة قهوة ساعة مقبولة، وسعر سهم ثانية واحدة كثيرة. الإبطال (Invalidation) حذف النسخة فور تعديل الأصل، وهو أصعب مشكلة: نسخة منسية تعني سعرًا قديمًا يراه الزبائن ويطالبون به.",
      "نسبة الإصابة تقرر الفائدة: 95% إصابة تعني أن القاعدة ترى 5% فقط من الطلبات، أي حملًا أقل عشرين مرة. لذلك التخزين المؤقت أول علاج لأنظمة القراءة الثقيلة، بشرط قبول حداثة تقريبية حيث لا يضر التأخير.",
    ],
    explanationEn: [
      "A cache is a nearby fast copy of frequently requested data: the café menu on the clerk's desk instead of a trip to storage each time. A hit means we found the copy and answered instantly; a miss means we went to the source and saved a copy for next time.",
      "Cache layers: the browser keeps images and files; a CDN is a worldwide server network keeping copies near each region, cutting distance; a server cache like Redis keeps query results and sessions. Each layer closer to the user is faster and less fresh.",
      "TTL is a copy's lifetime before it counts as expired: an hour is fine for a coffee menu, a second too long for a stock price. Invalidation deletes the copy the moment the original changes—the hardest problem: a forgotten copy means an old price customers see and demand.",
      "Hit ratio decides the benefit: 95% hits means the database sees only 5% of requests—twenty times less load. Caching is therefore the first cure for read-heavy systems, provided approximate freshness is acceptable where delay does no harm.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ذاكرة مؤقتة في أسطر",
          en: "Start here: an easy example first—a cache in a few lines",
        },
        paragraphs: {
          ar: [
            "نحاكي قائمة قهوة تُجلب من «قاعدة» بطيئة مرة واحدة ثم تُحفظ. لاحظ رسالة المصدر تظهر مرة واحدة فقط رغم طلبين.",
          ],
          en: [
            "We simulate a coffee menu fetched from a slow 'database' once, then kept. Notice the source message appears once despite two requests.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'cache = {}\ndef get_menu():\n    if "menu" not in cache:\n        print("جلب من القاعدة...")\n        cache["menu"] = ["قهوة", "شاي"]\n    return cache["menu"]\nprint(get_menu())\nprint(get_menu())',
          explanation: {
            ar: "(1) قاموس فارغ هو الذاكرة المؤقتة. (2) دالة طلب القائمة. (3) إن غابت النسخة فهذا إخفاق. (4) نعلن الجلب البطيء من القاعدة. (5) نحفظ النسخة للمرة القادمة. (6) نرجع النسخة دائمًا. (7) أول طلب يجلب ويحفظ. (8) ثاني طلب إصابة فورية بلا جلب. جرّب حذف سطر الحفظ وسترى الجلب كل مرة.",
            en: "(1) An empty dictionary is the cache. (2) The menu request function. (3) If the copy is absent, that is a miss. (4) Announce the slow database fetch. (5) Save the copy for next time. (6) Always return the copy. (7) First request fetches and saves. (8) Second is an instant hit with no fetch. Delete the saving line and fetching happens every time.",
          },
          expectedOutput: "جلب من القاعدة...\n['قهوة', 'شاي']\n['قهوة', 'شاي']",
        },
      },
      {
        title: {
          ar: "استراتيجيات وحدود التخزين المؤقت",
          en: "Caching strategies and limits",
        },
        paragraphs: {
          ar: [
            "عند امتلاء الذاكرة نطرد الأقل استخدامًا مؤخرًا (LRU) لأنه الأقرب لعدم الحاجة. وعند تعديل الأصل: إما نحذف النسخة فيُجلب الجديد عند أول طلب، أو نحدّث النسخة مع الأصل. وكتابة عبر الذاكرة مع تأجيل القاعدة أسرع لكنها تخاطر بفقد عند العطل، فلا تناسب المال.",
            "لا تخزن بيانات شخصية حساسة في CDN مشترك: صفحة حساب زبون لو خُزنت وقُدمت لغيره كارثة خصوصية. القاعدة: العام المشترك يُخزن بقوة، والخاص إما لا يُخزن أو في ذاكرة خاصة قصيرة العمر ومشفرة.",
          ],
          en: [
            "When memory fills we evict the least recently used (LRU), likeliest to be unneeded. On changing the original: either delete the copy so the next request fetches fresh, or update copy with original. Writing through cache while delaying the database is faster but risks loss on failure—unsuited to money.",
            "Never cache sensitive personal data in a shared CDN: a customer's account page cached and served to another is a privacy disaster. Rule: shared public data caches strongly; private data either is not cached or lives in a private short-lived encrypted cache.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: ماذا أخزن وكم؟",
            en: "Decision: what do I cache, and for how long?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة منتجات تتغير يوميًا",
                "CDN وذاكرة بساعة",
                "قراءة كثيفة وحداثة تقريبية مقبولة",
              ],
              cellsEn: [
                "Product list changing daily",
                "CDN and cache, one hour",
                "Heavy reads, approximate freshness fine",
              ],
            },
            {
              cellsAr: [
                "سعر أو مخزون لحظي",
                "ثوانٍ أو بلا تخزين",
                "الخطأ يكلف مالًا وثقة",
              ],
              cellsEn: [
                "Live price or stock",
                "Seconds or no cache",
                "Error costs money and trust",
              ],
            },
            {
              cellsAr: [
                "صور وملفات ثابتة",
                "CDN طويلًا مع بصمة إصدار",
                "لا تتغير إلا بإصدار جديد",
              ],
              cellsEn: [
                "Images and static files",
                "CDN long, with version fingerprint",
                "Change only with a new version",
              ],
            },
            {
              cellsAr: [
                "بيانات حساب شخصية",
                "لا CDN مشترك أبدًا",
                "خصوصية قبل السرعة",
              ],
              cellsEn: [
                "Personal account data",
                "Never shared CDN",
                "Privacy before speed",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: الخاص لا يدخل ذاكرة مشتركة",
            en: "Security: private data never enters shared cache",
          },
          body: {
            ar: "ترويسة Cache-Control: private أو no-store للصفحات الشخصية، واختبر بحسابين أن أحدهما لا يرى بيانات الآخر.",
            en: "Use Cache-Control: private or no-store for personal pages, and test with two accounts that neither sees the other's data.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسخة منسية بعد تعديل السعر",
          en: "Forgotten copy after a price change",
        },
        body: {
          ar: "زبائن يرون سعرًا قديمًا ويطالبون به؛ أبطل عند التعديل.",
          en: "Customers see and demand the old price; invalidate on change.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تخزين كل شيء بلا مدة",
          en: "Caching everything with no TTL",
        },
        body: {
          ar: "بيانات أبدية القدم وذاكرة ممتلئة بلا فائدة.",
          en: "Eternally stale data and useless full memory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ذاكرة تخفي قاعدة مريضة",
          en: "Cache hiding a sick database",
        },
        body: {
          ar: "عند انتهاء النسخ تنهار القاعدة تحت الطلبات دفعة واحدة.",
          en: "When copies expire the database collapses under the sudden flood.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "احسب أثر نسبة الإصابة", en: "Compute hit-ratio effect" },
        prompt: {
          ar: "نظام 10,000 طلب/ثانية ونسبة إصابة 90%. كم طلبًا يصل القاعدة؟ وماذا عند 99%؟",
          en: "A system at 10,000 req/s with 90% hits: how many reach the database? And at 99%?",
        },
        requirements: {
          ar: ["رقمان", "استنتاج"],
          en: ["Two numbers", "A conclusion"],
        },
        hint: {
          ar: "المتبقي هو نسبة الإخفاق.",
          en: "The remainder is the miss ratio.",
        },
        solution: {
          language: "python",
          code: "print(10_000 * 0.10)  # 1000\nprint(10_000 * 0.01)  # 100",
          explanation: {
            ar: "كل تسعة إصابة تخفف عشرة أضعاف.",
            en: "Each hit nine lightens tenfold.",
          },
        },
      },
      {
        title: {
          ar: "أضف إبطالًا للمثال",
          en: "Add invalidation to the example",
        },
        prompt: {
          ar: "بعد تغيير القائمة احذف النسخة ثم اطلبها ولاحظ إعادة الجلب.",
          en: "After changing the menu, delete the copy, request again, and watch the refetch.",
        },
        requirements: {
          ar: ["حذف النسخة", "جلب جديد ظاهر"],
          en: ["Delete the copy", "Visible refetch"],
        },
        hint: { ar: "del cache['menu']", en: "del cache['menu']" },
        solution: {
          language: "python",
          code: 'cache = {"menu": ["قهوة"]}\ndel cache["menu"]\nprint("menu" in cache)  # False',
          explanation: {
            ar: "الإبطال يجبر جلبًا طازجًا.",
            en: "Invalidation forces a fresh fetch.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الذاكرة المؤقتة نسخة قريبة من بيانات متكررة",
      "CDN يقصّر المسافة جغرافيًا",
      "TTL وإبطال يمنعان تقديم المنتهي",
      "نسبة الإصابة تقرر تخفيف الحمل",
    ],
    takeawaysEn: [
      "A cache is a nearby copy of repeated data",
      "CDN shortens geographic distance",
      "TTL and invalidation prevent serving stale data",
      "Hit ratio decides load relief",
    ],
    glossary: [
      {
        term: "Cache",
        termAr: "الذاكرة المؤقتة",
        definition: {
          ar: "نسخة سريعة قريبة من بيانات تُطلب كثيرًا.",
          en: "Fast nearby copy of frequently requested data.",
        },
      },
      {
        term: "CDN",
        termAr: "شبكة توصيل المحتوى",
        definition: {
          ar: "خوادم حول العالم تحفظ نسخًا قرب المستخدمين.",
          en: "Worldwide servers keeping copies near users.",
        },
      },
      {
        term: "TTL",
        termAr: "مدة الصلاحية",
        definition: {
          ar: "عمر النسخة قبل اعتبارها منتهية.",
          en: "A copy's lifetime before it counts as expired.",
        },
      },
      {
        term: "Invalidation",
        termAr: "الإبطال",
        definition: {
          ar: "حذف النسخة عند تعديل الأصل.",
          en: "Deleting the copy when the original changes.",
        },
      },
      {
        term: "Hit Ratio",
        termAr: "نسبة الإصابة",
        definition: {
          ar: "نسبة الطلبات المجابة من الذاكرة.",
          en: "Share of requests answered from cache.",
        },
      },
    ],
    code: 'cache = {}\ndef get_menu():\n    if "menu" not in cache:\n        print("جلب من القاعدة...")\n        cache["menu"] = ["قهوة", "شاي"]\n    return cache["menu"]\nprint(get_menu())\nprint(get_menu())',
    quiz: [
      {
        questionAr: "نسبة إصابة 95% تعني القاعدة ترى؟",
        questionEn: "95% hit ratio means the database sees?",
        optionsAr: [
          "5% من الطلبات",
          "95% من الطلبات",
          "كل الطلبات",
          "لا شيء أبدًا",
        ],
        optionsEn: [
          "5% of requests",
          "95% of requests",
          "All requests",
          "Nothing ever",
        ],
        answer: 0,
        explanationAr: "المتبقي إخفاقات.",
        explanationEn: "The rest are misses.",
      },
      {
        questionAr: "غيّرت سعر منتج وبقي القديم ظاهرًا. المشكلة؟",
        questionEn: "You changed a price but the old one shows. The problem?",
        optionsAr: [
          "القاعدة حذفت",
          "نسخة مؤقتة لم تُبطل",
          "العميل أعمى",
          "الخادم نائم",
        ],
        optionsEn: [
          "Database deleted",
          "A cache copy not invalidated",
          "Client is blind",
          "Server asleep",
        ],
        answer: 1,
        explanationAr: "الإبطال عند التعديل واجب.",
        explanationEn: "Invalidate on change.",
      },
      {
        questionAr: "أي بيانات لا تدخل CDN مشتركًا؟",
        questionEn: "Which data never enters a shared CDN?",
        optionsAr: [
          "شعار الموقع",
          "صورة منتج عامة",
          "صفحة حساب شخصية",
          "ملف تنسيق",
        ],
        optionsEn: [
          "Site logo",
          "Public product image",
          "A personal account page",
          "Style file",
        ],
        answer: 2,
        explanationAr: "الخصوصية قبل السرعة.",
        explanationEn: "Privacy before speed.",
      },
      {
        questionAr: "فائدة CDN الأساسية؟",
        questionEn: "CDN's core benefit?",
        optionsAr: [
          "تشفير أقوى",
          "قاعدة أكبر",
          "كود أقصر",
          "نسخ قرب المستخدم تقصّر المسافة",
        ],
        optionsEn: [
          "Stronger encryption",
          "Bigger database",
          "Shorter code",
          "Copies near users shorten distance",
        ],
        answer: 3,
        explanationAr: "القرب سرعة.",
        explanationEn: "Proximity is speed.",
      },
    ],
  },
  {
    slug: "queues-and-async-processing",
    titleAr: "الطوابير والمعالجة غير المتزامنة: لا تجعل الزبون ينتظر",
    titleEn:
      "Queues and asynchronous processing: do not make the customer wait",
    summaryAr:
      "إرسال بريد وتوليد تقرير ومعالجة صورة أعمال بطيئة لا يجب أن تجمّد طلب الزبون: طابور رسائل يستقبل المهمة ويرد فورًا، وعمال يعالجون بالخلفية بوتيرتهم، مع إعادة محاولة آمنة عند الفشل.",
    summaryEn:
      "Sending email, generating reports, and processing images are slow jobs that must not freeze the customer's request: a message queue accepts the task and replies instantly, workers process in the background at their pace, with safe retries on failure.",
    duration: "85 دقيقة",
    source: "https://github.com/donnemartin/system-design-primer#asynchronism",
    prerequisitesAr: [
      "الدرس السابق: التخزين المؤقت وCDN: إجابات جاهزة قرب المستخدم.",
      "لا خلفية خارج الكورس مطلوبة؛ المصطلحات الجديدة مشروحة عند أول ظهورها.",
    ],
    prerequisitesEn: [
      "Previous lesson: Caching and CDN: ready answers near the user.",
      "No background outside the course is required; new terms are explained at first use.",
    ],
    objectivesAr: [
      "التمييز بين المتزامن وغير المتزامن بمثال يومي",
      "شرح الطابور والمنتج والمستهلك",
      "فهم إعادة المحاولة وخطاب الموتى",
      "جعل المعالجة آمنة عند التكرار",
      "معرفة متى لا يناسب الطابور",
    ],
    objectivesEn: [
      "Distinguish synchronous from asynchronous with a daily example",
      "Explain queue, producer, and consumer",
      "Understand retries and the dead-letter queue",
      "Make processing safe under repetition",
      "Know when a queue does not fit",
    ],
    explanationAr: [
      "المتزامن (Synchronous) انتظار عند الشباك حتى ينتهي كل شيء: تدفع وتنتظر طباعة الفاتورة وإرسال البريد وتحديث المخزون. غير المتزامن (Asynchronous) تستلم رقم طلب وتمضي، ويصلك إشعار عند الجاهزية. تجربة أسرع وحمل أهدأ على الخادم.",
      "طابور الرسائل (Message Queue) صندوق مهام منظم: المنتج (Producer) يضع مهمة «أرسل بريد تأكيد للطلب 7»، والمستهلك أو العامل (Consumer/Worker) يسحب ويعالج. إذا ازدحم العمال طال الطابور بدل انهيار النظام، ويمكن إضافة عمال عند الذروة، وهذا امتصاص للصدمات.",
      "الفشل وارد: عامل يموت وسط مهمة فتعود للطابور وتُعاد محاولتها (Retry) بانتظار متزايد. مهمة تفشل دائمًا تذهب لطابور خطاب الموتى (Dead-Letter Queue) لفحصها بدل تدويرها للأبد وحجب غيرها. وتنبيه عند طول الطابور يعني العمال لا يلحقون.",
      "إعادة المحاولة تعني أن المهمة قد تُنفذ مرتين: بريدان أو خصم مزدوج. العلاج الثبات عند التكرار (Idempotency): مفتاح فريد لكل مهمة يتحقق العامل أنه لم ينفذها قبل، فيصبح التكرار آمنًا. قاعدة الطوابير الذهبية: افترض التكرار وصمم له.",
    ],
    explanationEn: [
      "Synchronous is waiting at the counter until everything finishes: you pay and wait for invoice printing, email sending, and stock updates. Asynchronous is taking an order number and leaving, notified when ready. Faster experience, calmer server load.",
      "A message queue is an organized task box: the producer puts a task 'send confirmation email for order 7'; the consumer or worker pulls and processes. If workers are busy the queue lengthens instead of the system collapsing, and workers can be added at peak—shock absorption.",
      "Failure happens: a worker dies mid-task, so it returns to the queue and is retried with growing waits. A task failing forever goes to a dead-letter queue for inspection instead of looping eternally and blocking others. An alert on queue length means workers are falling behind.",
      "Retries mean a task may run twice: two emails or a double charge. The cure is idempotency: a unique key per task that the worker checks before executing, making repetition safe. The golden queue rule: assume repetition and design for it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — طابور مهام صغير",
          en: "Start here: an easy example first—a tiny task queue",
        },
        paragraphs: {
          ar: [
            "نضع مهمتين في قائمة تمثل الطابور، ثم عامل يسحبهما واحدة واحدة. لاحظ أن الإضافة فورية والمعالجة لاحقة.",
          ],
          en: [
            "We put two tasks in a list standing for the queue, then a worker pulls them one by one. Notice adding is instant, processing later.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'queue = []\nqueue.append("بريد تأكيد طلب 7")\nqueue.append("تقرير مبيعات اليوم")\nprint("استلمنا طلبك، سنعالجه قريبًا")\nwhile queue:\n    print("العامل يعالج:", queue.pop(0))',
          explanation: {
            ar: "(1) قائمة فارغة هي الطابور. (2-3) append تضع مهمتين؛ هذا دور المنتج ولا انتظار فيه. (4) الرد الفوري للزبون قبل أي معالجة. (5) while تكرر ما دام الطابور غير فارغ. (6) pop(0) تسحب أقدم مهمة من المقدمة فيعالجها العامل. الترتيب: الأول دخولًا الأول خروجًا.",
            en: "(1) An empty list is the queue. (2–3) append enqueues two tasks; this is the producer, with no waiting. (4) The instant reply to the customer before any processing. (5) while loops while the queue is non-empty. (6) pop(0) pulls the oldest task from the front for the worker. Order: first in, first out.",
          },
          expectedOutput:
            "استلمنا طلبك، سنعالجه قريبًا\nالعامل يعالج: بريد تأكيد طلب 7\nالعامل يعالج: تقرير مبيعات اليوم",
        },
      },
      {
        title: {
          ar: "نشر واشتراك وحدود الطابور",
          en: "Publish-subscribe and queue limits",
        },
        paragraphs: {
          ar: [
            "النشر والاشتراك (Pub/Sub) تعميم: حدث «اكتمل طلب» يُبث، وكل مشترك مهتم يتصرف: بريد ومخزون وتحليلات، دون أن يعرف الناشر من يستمع. فصل جميل بين أجزاء النظام يجعل إضافة ميزة اشتراكًا جديدًا لا تعديلًا في القلب.",
            "الطابور ليس لكل شيء: نتيجة يحتاجها الزبون الآن (رصيد بعد دفع) متزامنة، وترتيب صارم عبر مهام كثيرة صعب، وطابور بلا مراقبة مقبرة مهام صامتة. اسأل: هل يستطيع الزبون المضي دون النتيجة؟ إن نعم فطابور، وإن لا فمباشرة.",
          ],
          en: [
            "Publish-subscribe generalizes: an 'order completed' event is broadcast and every interested subscriber acts—email, stock, analytics—without the publisher knowing who listens. Beautiful decoupling: adding a feature becomes a new subscription, not surgery on the core.",
            "Queues are not for everything: a result the customer needs now (balance after payment) is synchronous; strict ordering across many tasks is hard; an unmonitored queue is a silent task graveyard. Ask: can the customer proceed without the result? If yes, queue; if no, direct.",
          ],
        },
      },
      {
        title: {
          ar: "جدول إرشاد لاتخاذ القرار",
          en: "Decision guidance table",
        },
        paragraphs: {
          ar: [
            "استخدم هذا الجدول عندما تواجه الحالة في تصميمك أو مقابلة: حدد حالتك أولًا، ثم اختر، ثم برر بجملة لماذا. القرار بلا تبرير تخمين، والتبرير بسياق منتجك هو المهارة.",
          ],
          en: [
            "Use this table when you meet the situation in a design or interview: identify your case first, then choose, then justify in one sentence. A decision without justification is a guess; justification in your product's context is the skill.",
          ],
        },
        table: {
          title: {
            ar: "قرار: متزامن أم طابور؟",
            en: "Decision: synchronous or queue?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["إرسال بريد تأكيد", "طابور", "الزبون لا ينتظر البريد"],
              cellsEn: [
                "Send confirmation email",
                "Queue",
                "Customer does not wait for email",
              ],
            },
            {
              cellsAr: ["عرض رصيد بعد دفع", "متزامن", "النتيجة مطلوبة الآن"],
              cellsEn: [
                "Show balance after payment",
                "Synchronous",
                "Result needed now",
              ],
            },
            {
              cellsAr: [
                "معالجة فيديو مرفوع",
                "طابور بعمال متخصصين",
                "دقائق معالجة بالخلفية",
              ],
              cellsEn: [
                "Process an uploaded video",
                "Queue with specialist workers",
                "Minutes of background work",
              ],
            },
            {
              cellsAr: ["تحقق من كلمة مرور", "متزامن", "قرار فوري للدخول"],
              cellsEn: [
                "Verify a password",
                "Synchronous",
                "Instant login decision",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: افترض أن المهمة ستتكرر",
            en: "Warning: assume the task will repeat",
          },
          body: {
            ar: "عامل مات بعد التنفيذ قبل التأكيد فيعيد غيره المهمة. مفتاح ثبات فريد لكل مهمة يمنع الخصم المزدوج والبريد المكرر.",
            en: "A worker dies after executing but before confirming, so another repeats the task. A unique idempotency key per task prevents double charges and duplicate email.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "طابور بلا مراقبة", en: "Unmonitored queue" },
        body: {
          ar: "مهام تتراكم بصمت حتى يشكو الزبائن؛ نبه على الطول والعمر.",
          en: "Tasks pile silently until customers complain; alert on length and age.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إعادة محاولة فورية بلا انتظار",
          en: "Instant retries with no backoff",
        },
        body: {
          ar: "خدمة مريضة تُقصف بطلبات إعادة فتزداد مرضًا.",
          en: "A sick service is hammered by retries and gets sicker.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع نتيجة فورية في طابور",
          en: "Queueing an instant-result need",
        },
        body: {
          ar: "الزبون ينتظر بلا جواب رغم أن القرار لحظي.",
          en: "The customer waits answerless though the decision is instant.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "صنّف خمس مهام", en: "Classify five tasks" },
        prompt: {
          ar: "صنّف متزامن/طابور: دفع، بريد، تقرير شهري، بحث منتج، ضغط صورة.",
          en: "Classify sync/queue: payment, email, monthly report, product search, image compression.",
        },
        requirements: {
          ar: ["تصنيف لكل", "تبرير قصير"],
          en: ["Classification each", "Short justification"],
        },
        hint: {
          ar: "هل يمضي الزبون دون النتيجة؟",
          en: "Can the customer proceed without the result?",
        },
        solution: {
          language: "text",
          code: "متزامن: دفع وبحث. طابور: بريد وتقرير وضغط صورة.",
          explanation: {
            ar: "الحاجة الفورية تقرر.",
            en: "Instant need decides.",
          },
        },
      },
      {
        title: { ar: "عامل آمن عند التكرار", en: "Idempotent worker" },
        prompt: {
          ar: "اكتب عاملًا يتجاهل مهمة نفذها قبل بمفتاحها الفريد.",
          en: "Write a worker ignoring a task it already executed by its unique key.",
        },
        requirements: {
          ar: ["مجموعة منفذة", "تجاهل المكرر"],
          en: ["Executed set", "Ignore duplicates"],
        },
        hint: { ar: "احفظ المفاتيح المنفذة.", en: "Keep executed keys." },
        solution: {
          language: "python",
          code: 'done = set()\ndef run(key, task):\n    if key in done:\n        return "مكررة، تجاهل"\n    done.add(key)\n    return f"نُفذت: {task}"\nprint(run("order-7", "بريد"))\nprint(run("order-7", "بريد"))',
          explanation: {
            ar: "المفتاح الفريد يجعل التكرار آمنًا.",
            en: "The unique key makes repetition safe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "غير المتزامن يحرر الزبون من الانتظار",
      "الطابور يمتص الذروات ويوزع على عمال",
      "إعادة المحاولة بانتظار وخطاب موتى للفاشل دائمًا",
      "افترض التكرار وصمم بالثبات عند التكرار",
    ],
    takeawaysEn: [
      "Asynchronous frees the customer from waiting",
      "Queues absorb peaks and spread work over workers",
      "Retry with backoff; dead-letter the eternally failing",
      "Assume repetition; design with idempotency",
    ],
    glossary: [
      {
        term: "Message Queue",
        termAr: "طابور الرسائل",
        definition: {
          ar: "صندوق مهام منظم بين منتج وعمال.",
          en: "Organized task box between producer and workers.",
        },
      },
      {
        term: "Worker",
        termAr: "العامل",
        definition: {
          ar: "برنامج يسحب المهام ويعالجها بالخلفية.",
          en: "Program pulling tasks and processing in background.",
        },
      },
      {
        term: "Retry",
        termAr: "إعادة المحاولة",
        definition: {
          ar: "تنفيذ المهمة مجددًا بعد فشل بانتظار متزايد.",
          en: "Running a task again after failure with growing waits.",
        },
      },
      {
        term: "Dead-Letter Queue",
        termAr: "طابور خطاب الموتى",
        definition: {
          ar: "مكان المهام الفاشلة دائمًا لفحصها.",
          en: "Place for eternally failing tasks to be inspected.",
        },
      },
      {
        term: "Idempotency",
        termAr: "الثبات عند التكرار",
        definition: {
          ar: "تكرار التنفيذ يعطي النتيجة نفسها بلا ضرر.",
          en: "Repeating execution gives the same result harmlessly.",
        },
      },
    ],
    code: 'queue = []\nqueue.append("بريد تأكيد طلب 7")\nqueue.append("تقرير مبيعات اليوم")\nprint("استلمنا طلبك، سنعالجه قريبًا")\nwhile queue:\n    print("العامل يعالج:", queue.pop(0))',
    quiz: [
      {
        questionAr: "إرسال بريد تأكيد بعد طلب. الأفضل؟",
        questionEn: "Sending a confirmation email after an order. Best?",
        optionsAr: [
          "طابور يعالج بالخلفية",
          "انتظار الزبون حتى يصل البريد",
          "إلغاء البريد",
          "إرساله من هاتف الزبون",
        ],
        optionsEn: [
          "Queue processed in background",
          "Make customer wait until email arrives",
          "Cancel the email",
          "Send from customer's phone",
        ],
        answer: 0,
        explanationAr: "الزبون يمضي فورًا.",
        explanationEn: "Customer proceeds instantly.",
      },
      {
        questionAr: "عامل مات بعد خصم وقبل تأكيد، فأُعيدت المهمة. الحماية؟",
        questionEn:
          "Worker died after charging before confirming; task repeated. Protection?",
        optionsAr: [
          "خصم أسرع",
          "مفتاح ثبات فريد لكل مهمة",
          "طابور أطول",
          "عامل واحد فقط",
        ],
        optionsEn: [
          "Faster charging",
          "Unique idempotency key per task",
          "Longer queue",
          "Only one worker",
        ],
        answer: 1,
        explanationAr: "التكرار آمن بالمفتاح.",
        explanationEn: "Repetition is safe with the key.",
      },
      {
        questionAr: "مهمة تفشل دائمًا وتسد الطابور. الحل؟",
        questionEn: "A task fails forever blocking the queue. Solution?",
        optionsAr: [
          "إعادة للأبد",
          "حذف الطابور",
          "طابور خطاب الموتى وفحصها",
          "تجاهل الزبائن",
        ],
        optionsEn: [
          "Retry forever",
          "Delete the queue",
          "Dead-letter queue and inspect it",
          "Ignore customers",
        ],
        answer: 2,
        explanationAr: "اعزل الفاشل دائمًا.",
        explanationEn: "Isolate the eternally failing.",
      },
      {
        questionAr: "طابور يطول باستمرار يعني؟",
        questionEn: "A steadily growing queue means?",
        optionsAr: [
          "النظام ممتاز",
          "الزبائن قلائل",
          "الذاكرة فارغة",
          "العمال لا يلحقون بالمهام",
        ],
        optionsEn: [
          "System is excellent",
          "Few customers",
          "Memory empty",
          "Workers cannot keep up",
        ],
        answer: 3,
        explanationAr: "أضف عمالًا أو عالج البطء.",
        explanationEn: "Add workers or fix slowness.",
      },
    ],
  },
];
