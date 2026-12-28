import type { CourseLesson } from "@/data/course-types";

export const sqlUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "ddl-types-constraints-keys",
    titleAr:
      "لغة تعريف البيانات (DDL): إنشاء الجداول والأنواع (Types) والقيود (Constraints) والمفاتيح (Keys)",
    titleEn: "DDL: creating tables, types, constraints, and keys",
    summaryAr:
      "وحدة التصميم والتشغيل تبدأ بتعريف البيانات: CREATE TABLE بأنواع مناسبة وقيود NOT NULL وUNIQUE وCHECK وDEFAULT ومفاتيح أساسية وخارجية بسلوك حذف وتحديث مدروس، وALTER TABLE لتطور المخطط، وترحيلات آمنة. القاعدة الذهبية: اجعل الحالات الخاطئة مستحيلة التمثيل في المخطط نفسه.",
    summaryEn:
      "The design and operations unit starts with defining data: CREATE TABLE with suitable types and NOT NULL, UNIQUE, CHECK, and DEFAULT constraints, primary and foreign keys with deliberate delete and update behavior, ALTER TABLE for schema evolution, and safe migrations. Golden rule: make invalid states impossible to represent in the schema itself.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_createtable.html",
    prerequisitesAr: [
      "وحدتا الاستعلام كاملتان؛ الآن نبني ما نستعلم عنه.",
      "مخطط المتجر ومفاتيحه من الدرس الأول.",
    ],
    prerequisitesEn: [
      "Both querying units complete; now we build what we query.",
      "The store schema and its keys from lesson one.",
    ],
    objectivesAr: [
      "اختيار أنواع أعمدة مناسبة للمال والتواريخ والنصوص.",
      "فرض قيود سلامة: NOT NULL وUNIQUE وCHECK وDEFAULT.",
      "تعريف مفاتيح أساسية مركبة وخارجية بسلوك حذف مدروس.",
      "تطوير مخطط حي بـALTER TABLE وترحيلات قابلة للتراجع.",
      "التمييز بين صرامة أنواع PostgreSQL ومرونة SQLite.",
    ],
    objectivesEn: [
      "Choose suitable column types for money, dates, and text.",
      "Enforce integrity constraints: NOT NULL, UNIQUE, CHECK, DEFAULT.",
      "Define composite primary keys and foreign keys with deliberate delete behavior.",
      "Evolve a live schema with ALTER TABLE and reversible migrations.",
      "Distinguish PostgreSQL type strictness from SQLite flexibility.",
    ],
    explanationAr: [
      "النوع (Data Type) عقد مع البيانات: INTEGER للأعداد الصحيحة والمفاتيح، وTEXT للنصوص، وREAL للقياسات التقريبية لا للمال، وNUMERIC في PostgreSQL للمال الدقيق أو قروش صحيحة. التواريخ DATE وTIMESTAMP حقيقية في PostgreSQL ونص ISO في SQLite. SQLite مرنة الأنواع — تقبل نصًا في عمود رقمي غالبًا — بينما PostgreSQL صارمة ترفض؛ صمم بصرامة PostgreSQL ولو بدأت بـSQLite، وفعّل STRICT في جداول SQLite الحديثة إن أردت فرضًا.",
      "القيود (Constraints) حراس السلامة عند الباب: NOT NULL تمنع مفقودًا لا معنى له، وUNIQUE تمنع بريدين مكررين، وCHECK تمنع سعرًا سالبًا أو حالة خارج قائمة، وDEFAULT تملأ قيمة معقولة كحالة pending. كل قيد في المخطط يغني عن فحوص متناثرة في التطبيق قد ينساها مسار كتابة جديد؛ قاعدة البيانات آخر خط دفاع وأقواه لأنه لا يُتجاوز.",
      "المفتاح الأساسي قد يكون مركبًا (Composite Primary Key): order_items بمفتاح (order_id, product_id) يمنع تكرار المنتج في الطلب ويمثل هوية البند. والمفتاح الخارجي يحتاج سلوك حذف (Delete Behavior) معلنًا: RESTRICT يمنع حذف عميل له طلبات، وCASCADE يحذف البنود مع طلبها، وSET NULL يفصل المرجع. اختر لكل علاقة بوعي: بنود الطلب تموت مع طلبها، لكن طلبات العميل لا تموت بحذف حسابه لأسباب محاسبية.",
      "المخطط يتطور: ALTER TABLE تضيف عمودًا أو تعيد تسمية، لكن تغيير نوع أو قيد على بيانات حية يحتاج ترحيلًا (Migration) مخططًا: إضافة جديدة، تعبئة، تحقق، ثم إزالة قديمة، بخطوات قابلة للتراجع ونسخة احتياطية قبلها. لا تعدّل قاعدة إنتاج يدويًا بلا ترحيل موثق يراجعه فريقك ويعيد تشغيله على بيئات أخرى بثقة.",
    ],
    explanationEn: [
      "A type is a contract with data: INTEGER for whole numbers and keys, TEXT for strings, REAL for approximate measurements not money, NUMERIC in PostgreSQL for exact money or integer cents. Dates are real DATE and TIMESTAMP in PostgreSQL and ISO text in SQLite. SQLite has flexible typing—it often accepts text in a numeric column—while PostgreSQL is strict and rejects; design with PostgreSQL strictness even if you start on SQLite, and enable STRICT on modern SQLite tables if you want enforcement.",
      "Constraints are integrity guards at the door: NOT NULL forbids meaningless missing values, UNIQUE forbids duplicate emails, CHECK forbids negative prices or statuses outside a list, DEFAULT fills a sane value like pending status. Every schema constraint replaces scattered application checks a new write path might forget; the database is the last and strongest line of defense because it cannot be bypassed.",
      "A primary key can be composite: order_items with key (order_id, product_id) prevents repeating a product in an order and forms the line's identity. A foreign key needs declared delete behavior: RESTRICT forbids deleting a customer with orders, CASCADE deletes items with their order, SET NULL detaches the reference. Choose per relation deliberately: order items die with their order, but a customer's orders do not die with account deletion for accounting reasons.",
      "Schemas evolve: ALTER TABLE adds a column or renames, but changing a type or constraint on live data needs a planned migration: add new, backfill, verify, then remove old, in reversible steps with a backup beforehand. Never hand-edit a production database without a documented migration your team reviews and replays confidently on other environments.",
    ],
    sections: [
      {
        title: {
          ar: "جدول طلبات بقيود كاملة",
          en: "An orders table with complete constraints",
        },
        paragraphs: {
          ar: [
            "كل عمود له نوع وقيد يبرره سؤال: هل يصح مفقودًا؟ هل يتكرر؟ ما مداه المشروع؟ حالة الطلب قائمة مغلقة بـCHECK فلا حالة إملائية خاطئة تتسلل للتقارير.",
            "قارن بجدول بلا قيود: كل خطأ إدخال يصبح لغز تقرير بعد أشهر.",
          ],
          en: [
            "Every column has a type and constraint justified by a question: may it be missing? may it repeat? what is its valid range? Order status is a closed CHECK list so no misspelled status sneaks into reports.",
            "Compare a constraint-free table: every input error becomes a report mystery months later.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE orders (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL\n    REFERENCES customers(id) ON DELETE RESTRICT,\n  status TEXT NOT NULL DEFAULT 'pending'\n    CHECK (status IN ('pending','paid','shipped','cancelled')),\n  ordered_at TEXT NOT NULL\n);",
          explanation: {
            ar: "أنواع وقيود وسلوك حذف معلن في تعريف واحد.",
            en: "Types, constraints, and declared delete behavior in one definition.",
          },
          expectedOutput:
            "Table created; invalid status or missing customer is rejected on insert.",
        },
        table: {
          title: {
            ar: "قرار: أي قيد لأي خطر؟",
            en: "Decision: which constraint for which risk?",
          },
          headers: {
            ar: ["الخطر", "القيد", "مثال"],
            en: ["Risk", "Constraint", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة مفقودة لا معنى لها",
                "NOT NULL",
                "بريد العميل واسم المنتج",
              ],
              cellsEn: [
                "Meaningless missing value",
                "NOT NULL",
                "Customer email, product name",
              ],
            },
            {
              cellsAr: ["تكرار هوية واقعية", "UNIQUE", "بريد واحد لكل حساب"],
              cellsEn: [
                "Duplicated real-world identity",
                "UNIQUE",
                "One email per account",
              ],
            },
            {
              cellsAr: [
                "قيمة خارج مدى مشروع",
                "CHECK",
                "سعر ومخزون غير سالبين",
              ],
              cellsEn: [
                "Value outside valid range",
                "CHECK",
                "Non-negative price and stock",
              ],
            },
            {
              cellsAr: [
                "حذف أب ييتم أبناء",
                "ON DELETE RESTRICT/CASCADE",
                "طلبات عميل وبنود طلب",
              ],
              cellsEn: [
                "Parent deletion orphaning children",
                "ON DELETE RESTRICT/CASCADE",
                "Customer orders, order items",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: حالات خاطئة مستحيلة التمثيل",
            en: "Tip: make invalid states unrepresentable",
          },
          body: {
            ar: "كل قاعدة عمل تستطيع التعبير عنها قيدًا في المخطط افعل؛ التطبيق ينسى والقاعدة لا تنسى.",
            en: "Every business rule expressible as a schema constraint, express it; applications forget, the database does not.",
          },
        },
      },
      {
        title: {
          ar: "مفتاح مركب وسلوك حذف",
          en: "Composite key and delete behavior",
        },
        paragraphs: {
          ar: [
            "بند الطلب هويته زوج الطلب والمنتج، وحذف الطلب يحذف بنوده CASCADE لأن لا معنى لبند يتيم، بينما حذف منتج مباع يُمنع RESTRICT حفظًا للتاريخ.",
            "جرّب إدخال البند نفسه مرتين: المفتاح المركب يرفض الثانية فورًا.",
          ],
          en: [
            "An order line's identity is the order-product pair, and deleting an order deletes its lines CASCADE because an orphan line is meaningless, while deleting a sold product is RESTRICTed to preserve history.",
            "Try inserting the same line twice: the composite key rejects the second instantly.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE order_items (\n  order_id INTEGER NOT NULL\n    REFERENCES orders(id) ON DELETE CASCADE,\n  product_id INTEGER NOT NULL\n    REFERENCES products(id) ON DELETE RESTRICT,\n  quantity INTEGER NOT NULL CHECK (quantity > 0),\n  unit_price REAL NOT NULL CHECK (unit_price >= 0),\n  PRIMARY KEY (order_id, product_id)\n);",
          explanation: {
            ar: "هوية مركبة وحذف متسلسل للبنود وممنوع للمنتج المباع.",
            en: "Composite identity, cascading line deletion, restricted sold-product deletion.",
          },
          expectedOutput:
            "Duplicate (order_id, product_id) insert is rejected by the primary key.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: CASCADE سلاح ذو حدين",
            en: "Warning: CASCADE is double-edged",
          },
          body: {
            ar: "حذف أب واحد قد يمسح آلاف الأبناء بصمت؛ استخدمه حيث الموت مع الأب معنى صحيح فقط.",
            en: "Deleting one parent can silently erase thousands of children; use it only where dying with the parent is truly correct.",
          },
        },
      },
      {
        title: {
          ar: "تطور مخطط بترحيل آمن",
          en: "Schema evolution via safe migration",
        },
        paragraphs: {
          ar: [
            "إضافة عمود خصم بقيمة افتراضية آمنة فورية، أما تشديد قيد على بيانات قائمة فيحتاج فحص مخالفات أولًا وتنظيفها ثم فرض القيد. الترتيب: تحقق، نظف، افرض.",
            "وثّق كل ترحيل بملف مرقم قابل لإعادة التشغيل والتراجع، واختبره على نسخة بيانات لا على الإنتاج أول مرة.",
          ],
          en: [
            "Adding a discount column with a safe default is instant; tightening a constraint on existing data needs checking violations first, cleaning them, then enforcing. Order: verify, clean, enforce.",
            "Document each migration as a numbered replayable, reversible file, and test it on a data copy, not production first.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Migration: add discount with safe default\nALTER TABLE products\n  ADD COLUMN discount_pct REAL NOT NULL DEFAULT 0\n  CHECK (discount_pct BETWEEN 0 AND 90);\nSELECT name, discount_pct FROM products ORDER BY id LIMIT 2;",
          explanation: {
            ar: "عمود جديد بقيمة افتراضية وقيد مدى منذ الولادة.",
            en: "A new column with default and range constraint from birth.",
          },
          expectedOutput: "SQL in Practice|0.0\nData Modeling Guide|0.0",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا ترحيل إنتاج بلا نسخة احتياطية",
            en: "Warning: no production migration without backup",
          },
          body: {
            ar: "نسخة مجربة الاستعادة قبل أي تغيير مخطط؛ ترحيل فاشل بلا نسخة كارثة لا حادث.",
            en: "A restore-tested backup before any schema change; a failed migration without one is a disaster, not an incident.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خطأ: مال في REAL", en: "Mistake: money in REAL" },
        body: {
          ar: "تقريب فاصلة عائمة يراكم فروق قروش؛ NUMERIC أو قروش صحيحة في الإنتاج.",
          en: "Floating-point rounding accumulates cent differences; NUMERIC or integer cents in production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قيود في التطبيق فقط",
          en: "Mistake: constraints only in the application",
        },
        body: {
          ar: "مسار كتابة جديد أو سكربت يدوي يتجاوزها؛ المخطط خط الدفاع الذي لا يُتجاوز.",
          en: "A new write path or manual script bypasses them; the schema is the unbypassable defense.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل إنتاج يدوي بلا ترحيل",
          en: "Mistake: hand-editing production without a migration",
        },
        body: {
          ar: "بيئات تتباعد ولا أحد يعيد بناء المخطط؛ ترحيلات مرقمة موثقة دائمًا.",
          en: "Environments diverge and nobody can rebuild the schema; numbered documented migrations always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جدول مراجعات منتجات",
          en: "Exercise: product reviews table",
        },
        prompt: {
          ar: "صمم جدول reviews: منتج وعميل وتقييم 1 إلى 5 ونص اختياري وتاريخ، بمفاتيح وقيود وسلوك حذف مبرر، ومنع مراجعتين من العميل نفسه للمنتج نفسه.",
          en: "Design a reviews table: product, customer, rating 1 to 5, optional text, date, with keys, constraints, justified delete behavior, and one review per customer per product.",
        },
        requirements: {
          ar: ["UNIQUE مركبة على العميل والمنتج.", "CHECK على مدى التقييم."],
          en: [
            "Composite UNIQUE on customer and product.",
            "CHECK on rating range.",
          ],
        },
        hint: {
          ar: "UNIQUE (customer_id, product_id).",
          en: "UNIQUE (customer_id, product_id).",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE reviews (\n  id INTEGER PRIMARY KEY,\n  product_id INTEGER NOT NULL\n    REFERENCES products(id) ON DELETE CASCADE,\n  customer_id INTEGER NOT NULL\n    REFERENCES customers(id) ON DELETE CASCADE,\n  rating INTEGER NOT NULL CHECK (rating BETWEEN 1 AND 5),\n  body TEXT,\n  created_at TEXT NOT NULL,\n  UNIQUE (customer_id, product_id)\n);",
          explanation: {
            ar: "مراجعة واحدة لكل عميل ومنتج، وتقييم محصور، وحذف متسلسل مع الطرفين.",
            en: "One review per customer-product, bounded rating, cascading with either parent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فحص مخالفات قبل قيد",
          en: "Exercise: check violations before a constraint",
        },
        prompt: {
          ar: "قبل فرض أن كل عميل له مدينة، اكتب استعلام فحص يعيد العملاء المخالفين وعددهم، واشرح خطوات الترحيل الآمن.",
          en: "Before enforcing that every customer has a city, write a check query returning violating customers and their count, and explain safe migration steps.",
        },
        requirements: {
          ar: ["فحص IS NULL أولًا.", "ترتيب: تحقق ثم نظف ثم افرض."],
          en: ["IS NULL check first.", "Order: verify, clean, enforce."],
        },
        hint: {
          ar: "يوسف وحده بلا مدينة في بياناتنا.",
          en: "Only Yusuf lacks a city in our data.",
        },
        solution: {
          language: "sql",
          code: "-- Step 1 verify, step 2 clean, step 3 enforce NOT NULL\nSELECT id, name FROM customers WHERE city IS NULL;\nSELECT COUNT(*) AS violations\nFROM customers WHERE city IS NULL;",
          explanation: {
            ar: "مخالف واحد يجب تنظيفه أو قبول بقاء العمود اختياريًا قبل أي فرض.",
            en: "One violator to clean, or accept the column staying optional, before any enforcement.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوع عقد والمال NUMERIC أو قروش لا REAL.",
      "القيود في المخطط دفاع لا يُتجاوز.",
      "مفتاح مركب هوية علاقة وسلوك حذف قرار لكل علاقة.",
      "CASCADE حيث الموت مع الأب صحيح فقط.",
      "ترحيلات موثقة قابلة للتراجع ونسخة قبل الإنتاج.",
    ],
    takeawaysEn: [
      "Type is a contract; money is NUMERIC or cents, not REAL.",
      "Schema constraints are unbypassable defense.",
      "Composite keys are relationship identity; delete behavior is per-relation.",
      "CASCADE only where dying with the parent is correct.",
      "Documented reversible migrations and a backup before production.",
    ],
    glossary: [
      {
        term: "DDL",
        definition: {
          ar: "لغة تعريف البيانات: إنشاء وتعديل المخطط.",
          en: "Data Definition Language: creating and altering schema.",
        },
      },
      {
        term: "Constraint",
        definition: {
          ar: "قيد سلامة يفرضه المحرك على كل كتابة.",
          en: "Integrity rule the engine enforces on every write.",
        },
      },
      {
        term: "Composite key",
        definition: {
          ar: "مفتاح من أعمدة عدة معًا كهوية صف.",
          en: "Key of several columns together as row identity.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "تغيير مخطط موثق مرقم قابل لإعادة التشغيل والتراجع.",
          en: "Documented numbered schema change, replayable and reversible.",
        },
      },
      {
        term: "ON DELETE CASCADE",
        definition: {
          ar: "حذف الأبناء تلقائيًا مع حذف الأب.",
          en: "Automatically deleting children with the parent.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: constrained table definition\nCREATE TABLE IF NOT EXISTS coupons (\n  code TEXT PRIMARY KEY,\n  discount_pct REAL NOT NULL\n    CHECK (discount_pct BETWEEN 1 AND 90),\n  expires_at TEXT NOT NULL,\n  max_uses INTEGER NOT NULL DEFAULT 1 CHECK (max_uses > 0)\n);",
    quiz: [
      {
        questionAr: "أفضل نوع لمال دقيق في PostgreSQL؟",
        questionEn: "Best type for exact money in PostgreSQL?",
        optionsAr: ["NUMERIC أو قروش صحيحة", "TEXT", "BOOLEAN", "REAL"],
        optionsEn: ["NUMERIC or integer cents", "TEXT", "BOOLEAN", "REAL"],
        answer: 0,
        explanationAr:
          "الفاصلة العائمة تقرّب؛ المال يحتاج دقة عشرية أو وحدات صحيحة.",
        explanationEn:
          "Floating point approximates; money needs decimal exactness or integer units.",
      },
      {
        questionAr:
          "حذف طلب يجب أن يحذف بنوده، وحذف عميل له طلبات يجب أن يُمنع. السلوكان؟",
        questionEn:
          "Deleting an order must delete its items; deleting a customer with orders must be blocked. The behaviors?",
        optionsAr: [
          "كلاهما SET NULL",
          "بنود CASCADE وطلبات RESTRICT",
          "لا سلوك معلن",
          "كلاهما CASCADE",
        ],
        optionsEn: [
          "Both SET NULL",
          "Items CASCADE, orders RESTRICT",
          "No declared behavior",
          "Both CASCADE",
        ],
        answer: 1,
        explanationAr:
          "البند يموت مع طلبه، وتاريخ العميل المحاسبي يحمى بالمنع.",
        explanationEn:
          "Lines die with their order; customer accounting history is protected by restriction.",
      },
      {
        questionAr: "لماذا قيود في المخطط لا التطبيق فقط؟",
        questionEn: "Why constraints in the schema, not only the application?",
        optionsAr: [
          "لأن التطبيق لا يستطيع الفحص",
          "لأنها تسرّع القراءة دائمًا",
          "لأنها لا تُتجاوز بأي مسار كتابة",
          "لأنها أجمل",
        ],
        optionsEn: [
          "Because applications cannot check",
          "Because they always speed reads",
          "Because no write path can bypass them",
          "Because they look nicer",
        ],
        answer: 2,
        explanationAr: "القاعدة آخر خط دفاع يفرض على كل كاتب بلا استثناء.",
        explanationEn:
          "The database is the last defense line enforcing on every writer without exception.",
      },
      {
        questionAr: "تشديد قيد على بيانات حية بترتيب آمن؟",
        questionEn: "Tightening a constraint on live data in safe order?",
        optionsAr: [
          "احذف البيانات أولًا",
          "عدّل يدويًا بصمت",
          "افرض ثم افحص",
          "تحقق من المخالفات ثم نظف ثم افرض مع نسخة احتياطية",
        ],
        optionsEn: [
          "Delete data first",
          "Hand-edit silently",
          "Enforce then check",
          "Verify violations, clean, then enforce with a backup",
        ],
        answer: 3,
        explanationAr:
          "فحص وتنظيف قبل الفرض يمنع فشل الترحيل على بيانات مخالفة.",
        explanationEn:
          "Checking and cleaning before enforcing prevents migration failure on violating data.",
      },
    ],
  },
  {
    slug: "dml-insert-update-delete",
    titleAr:
      "لغة معالجة البيانات (DML): إدخال (INSERT) وتعديل (UPDATE) وحذف (DELETE) وUPSERT بأمان",
    titleEn: "DML: inserting, updating, deleting, and UPSERT safely",
    summaryAr:
      "كتابة البيانات بمسؤولية: INSERT مفرد ومتعدد ومن استعلام، وUPDATE وDELETE بشروط محروسة ومعاينة قبل التنفيذ، وUPSERT عند التعارض، وRETURNING لمعرفة ما تغير فعلًا. قواعد أمان صارمة: لا تعديل بلا WHERE مدروس، ولا حذف بلا معاينة ونسخة، ومعاملة تحمي العمليات المركبة.",
    summaryEn:
      "Writing data responsibly: single, multi-row, and from-query INSERT, guarded UPDATE and DELETE with preview before execution, UPSERT on conflict, and RETURNING to know what actually changed. Strict safety rules: no update without a considered WHERE, no delete without preview and backup, and transactions protecting compound operations.",
    duration: "65 دقيقة",
    source: "https://www.sqlite.org/lang_insert.html",
    prerequisitesAr: [
      "الدرس السابق: قيود ومفاتيح تحمي الكتابة.",
      "تعرف تصفية WHERE وربط الجداول.",
    ],
    prerequisitesEn: [
      "Previous lesson: constraints and keys protecting writes.",
      "You know WHERE filtering and joins.",
    ],
    objectivesAr: [
      "إدخال صفوف مفردة ومتعددة ومن نتيجة استعلام.",
      "تعديل وحذف محروس بمعاينة SELECT قبل التنفيذ.",
      "استخدام UPSERT لدمج إدخال أو تحديث عند التعارض.",
      "قراءة ما تغير بـRETURNING وعدد الصفوف المتأثرة.",
      "حماية عملية مركبة بمعاملة وتراجع عند الخطأ.",
    ],
    objectivesEn: [
      "Insert single, multi-row, and from-query rows.",
      "Guarded update and delete with SELECT preview before execution.",
      "Use UPSERT to merge insert-or-update on conflict.",
      "Read what changed via RETURNING and affected-row counts.",
      "Protect a compound operation with a transaction and rollback.",
    ],
    explanationAr: [
      "INSERT تسمي الأعمدة دائمًا: INSERT INTO customers (name, email, city) VALUES (...) فلا تنكسر عند إضافة عمود ولا يلتبس الترتيب. الإدخال المتعدد قيمًا بفواصل أسرع وأوضح لبذور البيانات، وINSERT INTO ... SELECT تنسخ أو تلخص من جداول أخرى — أرشفة طلبات قديمة مثلًا — بلا جلب للذاكرة. القيود ترفض المخالف فورًا؛ عالج الرفض لا تتجاوزه بإضعاف القيد.",
      "UPDATE وDELETE بلا WHERE يصيبان الجدول كله، وهو أشهر حادث قواعد بيانات. عادة المحترف: اكتب SELECT بالشرط نفسه أولًا وعاين الصفوف، ثم حوّله UPDATE أو DELETE، ثم تحقق من عدد المتأثر ومن عينة بعد. حذف ناعم (Soft Delete) بعلم deleted_at يحفظ التاريخ وقابلية التراجع حيث يلزم محاسبيًا، مقابل حذف صلب (Hard Delete) يحرر مساحة ويمحو نهائيًا حيث يلزم قانونيًا كبيانات شخصية.",
      "UPSERT يدمج «أدخل أو حدّث عند التعارض»: INSERT ... ON CONFLICT(id) DO UPDATE SET city = excluded.city، حيث excluded الصف المقترح. مثالي لمزامنة بيانات خارجية وإعادة تشغيل بذور بلا تكرار. وRETURNING يعيد الصفوف المعدلة فعلًا — مخزون بعد خصم — فلا استعلام إضافي ولا سباق بين كتابة وقراءة.",
      "العمليات المركبة — إنشاء طلب وبنوده وخصم مخزون — يجب أن تنجح كلها أو تفشل كلها داخل معاملة (Transaction) BEGIN وCOMMIT وROLLBACK عند خطأ، وهو درس المعاملات التالي بعمق. وحارس المخزون في الشرط نفسه: UPDATE products SET stock = stock - 2 WHERE id = 1 AND stock >= 2 يمنع مخزونًا سالبًا حتى مع تزامن، وعدد صفوف متأثرة صفر يعني رفض العملية في التطبيق.",
    ],
    explanationEn: [
      "INSERT always names columns: INSERT INTO customers (name, email, city) VALUES (...) so adding a column breaks nothing and order never confuses. Multi-row values are faster and clearer for seed data, and INSERT INTO ... SELECT copies or summarizes from other tables—archiving old orders, say—without fetching into memory. Constraints reject violations instantly; handle the rejection, never bypass it by weakening the constraint.",
      "UPDATE and DELETE without WHERE hit the whole table, the most famous database accident. Professional habit: write SELECT with the same condition first and preview rows, then convert to UPDATE or DELETE, then verify affected count and a sample after. Soft delete with a deleted_at flag preserves history and reversibility where accounting needs it, versus hard delete freeing space and erasing permanently where law requires, like personal data.",
      "UPSERT merges 'insert or update on conflict': INSERT ... ON CONFLICT(id) DO UPDATE SET city = excluded.city, where excluded is the proposed row. Ideal for syncing external data and re-running seeds without duplication. RETURNING gives back actually-modified rows—stock after deduction—so no extra query and no write-read race.",
      "Compound operations—creating an order, its items, and deducting stock—must all succeed or all fail inside a BEGIN, COMMIT, and ROLLBACK-on-error transaction, next lesson's depth. The stock guard lives in the condition itself: UPDATE products SET stock = stock - 2 WHERE id = 1 AND stock >= 2 prevents negative stock even under concurrency, and zero affected rows means the application rejects the operation.",
    ],
    sections: [
      {
        title: {
          ar: "إدخال آمن وUPSERT مزامنة",
          en: "Safe insert and sync UPSERT",
        },
        paragraphs: {
          ar: [
            "تحديث مدينة سارة عبر UPSERT: إن وجد id حدّث المدينة وإلا أدخل. إعادة تشغيل المزامنة نفسها لا تكرر ولا تنهار — خاصية idempotence ذهبية في خطوط البيانات.",
            "لاحظ excluded.city تشير لقيمة الصف المقترح لا القائم.",
          ],
          en: [
            "Updating Sara's city via UPSERT: if the id exists update the city, else insert. Re-running the same sync neither duplicates nor crashes—golden idempotence in data pipelines.",
            "Note excluded.city refers to the proposed row's value, not the existing one.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "INSERT INTO customers (id, name, email, city)\nVALUES (1, 'Sara Ahmed', 'sara@example.com', 'Giza')\nON CONFLICT(id) DO UPDATE SET city = excluded.city;\nSELECT id, name, city FROM customers WHERE id = 1;",
          explanation: {
            ar: "إدخال أو تحديث عند التعارض بمزامنة قابلة لإعادة التشغيل.",
            en: "Insert-or-update on conflict with re-runnable sync.",
          },
          expectedOutput: "1|Sara Ahmed|Giza",
        },
        table: {
          title: {
            ar: "قرار: أي كتابة لأي حالة؟",
            en: "Decision: which write for which case?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "حارس الأمان"],
            en: ["Case", "Tool", "Safety guard"],
          },
          rows: [
            {
              cellsAr: [
                "صفوف جديدة معلومة",
                "INSERT متعدد مسمى الأعمدة",
                "قيود المخطط ترفض المخالف",
              ],
              cellsEn: [
                "Known new rows",
                "Multi-row INSERT, named columns",
                "Schema constraints reject violations",
              ],
            },
            {
              cellsAr: [
                "مزامنة قد تتكرر",
                "UPSERT ON CONFLICT",
                "قابلية إعادة تشغيل بلا تكرار",
              ],
              cellsEn: [
                "Repeatable sync",
                "UPSERT ON CONFLICT",
                "Re-runnable without duplication",
              ],
            },
            {
              cellsAr: [
                "خصم مخزون متزامن",
                "UPDATE بشرط حارس وRETURNING",
                "عدد متأثر صفر يعني رفضًا",
              ],
              cellsEn: [
                "Concurrent stock deduction",
                "Guarded UPDATE with RETURNING",
                "Zero affected means rejection",
              ],
            },
            {
              cellsAr: [
                "إزالة تاريخ محاسبي",
                "حذف ناعم بعلم",
                "قابلية تراجع وتدقيق",
              ],
              cellsEn: [
                "Removing accounting history",
                "Soft delete flag",
                "Reversibility and audit",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: عاين بـSELECT قبل أي تعديل أو حذف",
            en: "Tip: preview with SELECT before any update or delete",
          },
          body: {
            ar: "الشرط نفسه في SELECT يعرض ضحايا العملية قبل وقوعها؛ ثوانٍ تمنع حادثًا.",
            en: "The same condition in SELECT shows the operation's victims before it happens; seconds prevent an accident.",
          },
        },
      },
      {
        title: {
          ar: "خصم مخزون محروس بـRETURNING",
          en: "Guarded stock deduction with RETURNING",
        },
        paragraphs: {
          ar: [
            "خصم وحدتين من كتاب SQL إن توفرتا، وإعادة المخزون الجديد في الجملة نفسها: 38. إن لم يتوفر كافٍ فلا صف يتأثر والتطبيق يرفض البيع.",
            "الحارس في WHERE يجعل الفحص والخصم عملية ذرية واحدة بلا سباق بين قراءة وكتابة.",
          ],
          en: [
            "Deduct two units of the SQL book if available, returning new stock in the same statement: 38. If insufficient, no row is affected and the application rejects the sale.",
            "The guard in WHERE makes check-and-deduct one atomic operation with no read-write race.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "UPDATE products\nSET stock = stock - 2\nWHERE id = 1 AND stock >= 2\nRETURNING id, name, stock;",
          explanation: {
            ar: "فحص وخصم وإعادة نتيجة في جملة ذرية واحدة.",
            en: "Check, deduct, and return the result in one atomic statement.",
          },
          expectedOutput: "1|SQL in Practice|38",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير: لا UPDATE أو DELETE بلا WHERE مدروس",
            en: "Warning: no UPDATE or DELETE without a considered WHERE",
          },
          body: {
            ar: "غياب الشرط يصيب الجدول كله؛ عاين وعدّ المتأثر وتحقق بعينة بعد التنفيذ دائمًا.",
            en: "A missing condition hits the whole table; preview, count affected, and verify a sample after, always.",
          },
        },
      },
      {
        title: {
          ar: "حذف مرتب بالمفاتيح الخارجية",
          en: "Deletion ordered by foreign keys",
        },
        paragraphs: {
          ar: [
            "حذف الطلبات الملغاة يبدأ ببنودها ثم الطلبات نفسها، وإلا رفض المفتاح الخارجي. أو صمم CASCADE للبنود فيحذفها مع الطلب تلقائيًا — قرار مخطط من الدرس السابق.",
            "داخل معاملة واحدة: إما ينجح الحذفان أو يتراجع الكل.",
          ],
          en: [
            "Deleting cancelled orders starts with their items, then the orders themselves, or the foreign key rejects. Or design CASCADE for items to delete them with the order automatically—a schema decision from last lesson.",
            "Inside one transaction: either both deletions succeed or everything rolls back.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "BEGIN;\nDELETE FROM order_items\nWHERE order_id IN (SELECT id FROM orders WHERE status = 'cancelled');\nDELETE FROM orders WHERE status = 'cancelled';\nCOMMIT;\nSELECT COUNT(*) AS remaining_orders FROM orders;",
          explanation: {
            ar: "حذف أبناء ثم آباء داخل معاملة واحدة آمنة.",
            en: "Deleting children then parents inside one safe transaction.",
          },
          expectedOutput: "5",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: حذف ناعم مقابل صلب قرار عمل",
            en: "Note: soft versus hard delete is a business decision",
          },
          body: {
            ar: "تاريخ محاسبي يحفظ بعلم حذف، وبيانات شخصية قد يجب محوها قانونيًا؛ لا افتراضي واحد يناسب الكل.",
            en: "Accounting history is kept with a delete flag; personal data may legally require erasure; no single default fits all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: UPDATE بلا WHERE",
          en: "Mistake: UPDATE without WHERE",
        },
        body: {
          ar: "الجدول كله يتغير دفعة واحدة؛ عاين بالشرط وعدّ المتأثر قبل وبعد.",
          en: "The whole table changes at once; preview with the condition and count affected before and after.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فحص مخزون ثم خصم منفصل",
          en: "Mistake: separate stock check then deduction",
        },
        body: {
          ar: "سباق تزامن يبيع ما لا يوجد؛ حارس في WHERE الجملة نفسها ذريًا.",
          en: "A concurrency race sells what does not exist; guard inside the same statement's WHERE atomically.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إضعاف قيد لتمرير إدخال خاطئ",
          en: "Mistake: weakening a constraint to pass bad input",
        },
        body: {
          ar: "القيد صرخ لسبب؛ أصلح البيانات أو القاعدة بوعي موثق لا بإسكات الحارس.",
          en: "The constraint shouted for a reason; fix data or rule deliberately and documented, not by silencing the guard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أرشفة طلبات قديمة",
          en: "Exercise: archive old orders",
        },
        prompt: {
          ar: "أنشئ جدول archived_orders بنفس بنية orders الأساسية وانسخ إليه الطلبات المشحونة بـINSERT INTO ... SELECT، ثم عدّ المنسوخ.",
          en: "Create archived_orders with orders' basic structure and copy shipped orders into it with INSERT INTO ... SELECT, then count copied rows.",
        },
        requirements: {
          ar: [
            "أعمدة مسماة في الإدخال والاختيار.",
            "تحقق بعدد الصفوف بعد النسخ.",
          ],
          en: [
            "Named columns in insert and select.",
            "Verify row count after copying.",
          ],
        },
        hint: {
          ar: "INSERT INTO archived_orders (id, customer_id, status, ordered_at) SELECT ...",
          en: "INSERT INTO archived_orders (id, customer_id, status, ordered_at) SELECT ...",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE IF NOT EXISTS archived_orders (\n  id INTEGER PRIMARY KEY,\n  customer_id INTEGER NOT NULL,\n  status TEXT NOT NULL,\n  ordered_at TEXT NOT NULL\n);\nINSERT INTO archived_orders (id, customer_id, status, ordered_at)\nSELECT id, customer_id, status, ordered_at\nFROM orders WHERE status = 'shipped';\nSELECT COUNT(*) FROM archived_orders;",
          explanation: {
            ar: "طلب مشحون واحد ينسخ؛ النمط نفسه لأرشفة ملايين الصفوف بلا ذاكرة وسيطة.",
            en: "One shipped order copies; the same pattern archives millions of rows with no intermediate memory.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رفع أسعار فئة بأمان",
          en: "Exercise: safely raise a category's prices",
        },
        prompt: {
          ar: "عاين منتجات الكتب ثم ارفع أسعارها 5% مقربة لمنزلتين مع RETURNING، واذكر عدد المتأثر المتوقع قبل التنفيذ.",
          en: "Preview Books products, then raise their prices 5% rounded to two decimals with RETURNING, stating the expected affected count before running.",
        },
        requirements: {
          ar: [
            "معاينة SELECT بالشرط نفسه أولًا.",
            "RETURNING يعرض الأسعار الجديدة.",
          ],
          en: [
            "SELECT preview with the same condition first.",
            "RETURNING shows new prices.",
          ],
        },
        hint: {
          ar: "منتجا كتب فقط سيتأثران.",
          en: "Only two book products will be affected.",
        },
        solution: {
          language: "sql",
          code: "SELECT id, name, price FROM products WHERE category_id = 1;\nUPDATE products\nSET price = ROUND(price * 1.05, 2)\nWHERE category_id = 1\nRETURNING id, name, price;",
          explanation: {
            ar: "كتاب SQL يصبح 36.75 ودليل النمذجة 50.93؛ صفان فقط كما توقعت المعاينة.",
            en: "SQL book becomes 36.75 and the modeling guide 50.93; two rows only, as previewed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "INSERT بأعمدة مسماة ومتعدد ومن استعلام عند الحاجة.",
      "عاين بـSELECT وعدّ المتأثر حول كل تعديل وحذف.",
      "UPSERT مزامنة قابلة لإعادة التشغيل بلا تكرار.",
      "حارس في WHERE وRETURNING كتابة ذرية تعرف نتيجتها.",
      "عمليات مركبة داخل معاملة تنجح كلها أو تتراجع.",
    ],
    takeawaysEn: [
      "INSERT with named columns, multi-row, and from-query when needed.",
      "Preview with SELECT and count affected around every update and delete.",
      "UPSERT is re-runnable sync without duplication.",
      "Guard in WHERE plus RETURNING is atomic writing that knows its result.",
      "Compound operations inside a transaction succeed wholly or roll back.",
    ],
    glossary: [
      {
        term: "DML",
        definition: {
          ar: "لغة معالجة البيانات: إدخال وتعديل وحذف.",
          en: "Data Manipulation Language: insert, update, delete.",
        },
      },
      {
        term: "UPSERT",
        definition: {
          ar: "إدخال أو تحديث عند تعارض مفتاح.",
          en: "Insert or update on key conflict.",
        },
      },
      {
        term: "RETURNING",
        definition: {
          ar: "إعادة الصفوف المعدلة فعلًا من جملة كتابة.",
          en: "Returning actually-modified rows from a write statement.",
        },
      },
      {
        term: "Soft delete",
        definition: {
          ar: "علم حذف يحفظ الصف والتاريخ بدل محوه.",
          en: "Delete flag preserving the row and history instead of erasing.",
        },
      },
      {
        term: "Idempotence",
        definition: {
          ar: "إعادة تشغيل العملية تعطي النتيجة نفسها بلا تكرار.",
          en: "Re-running an operation yields the same result without duplication.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: guarded stock deduction\nUPDATE products\nSET stock = stock - 1\nWHERE id = 3 AND stock >= 1\nRETURNING id, name, stock;",
    quiz: [
      {
        questionAr: "خصم مخزون آمن مع تزامن يبنى بـ؟",
        questionEn: "Safe stock deduction under concurrency is built by?",
        optionsAr: [
          "UPDATE بحارس stock >= الكمية في WHERE وفحص المتأثر",
          "حذف المنتج",
          "SELECT * أولًا فقط",
          "قراءة ثم كتابة منفصلتان",
        ],
        optionsEn: [
          "UPDATE with stock >= quantity guard in WHERE and affected check",
          "Deleting the product",
          "SELECT * first only",
          "Separate read then write",
        ],
        answer: 0,
        explanationAr: "الحارس داخل الجملة يجعل الفحص والخصم ذريين بلا سباق.",
        explanationEn:
          "The in-statement guard makes check-and-deduct atomic with no race.",
      },
      {
        questionAr: "مزامنة خارجية يعاد تشغيلها بلا تكرار أداتها؟",
        questionEn: "External sync re-run without duplication: its tool?",
        optionsAr: [
          "DELETE ثم INSERT دائمًا",
          "UPSERT بـON CONFLICT",
          "CROSS JOIN",
          "ORDER BY",
        ],
        optionsEn: [
          "Always DELETE then INSERT",
          "UPSERT with ON CONFLICT",
          "CROSS JOIN",
          "ORDER BY",
        ],
        answer: 1,
        explanationAr: "UPSERT يدخل الجديد ويحدث القائم بقابلية إعادة تشغيل.",
        explanationEn:
          "UPSERT inserts new and updates existing with re-runnability.",
      },
      {
        questionAr: "قبل DELETE واسعة عادة المحترف؟",
        questionEn: "Before a wide DELETE, the professional habit?",
        optionsAr: [
          "تنفيذ فورًا",
          "إطفاء القيود",
          "معاينة SELECT بالشرط نفسه وعدّ المتوقع ونسخة عند اللزوم",
          "حذف الجدول كله أسرع",
        ],
        optionsEn: [
          "Execute immediately",
          "Disable constraints",
          "SELECT preview with same condition, expected count, backup if needed",
          "Dropping the table is faster",
        ],
        answer: 2,
        explanationAr: "معاينة وعدد متوقع يحولان الحادث المحتمل لعملية مضبوطة.",
        explanationEn:
          "Preview and expected count turn a potential accident into a controlled operation.",
      },
      {
        questionAr: "RETURNING تفيد في؟",
        questionEn: "RETURNING is useful for?",
        optionsAr: [
          "إنشاء فهرس",
          "حذف القيود",
          "ترتيب النتائج",
          "معرفة الصفوف المعدلة فعلًا وقيمها الجديدة بلا استعلام إضافي",
        ],
        optionsEn: [
          "Creating an index",
          "Dropping constraints",
          "Ordering results",
          "Knowing actually-modified rows and new values without an extra query",
        ],
        answer: 3,
        explanationAr:
          "نتيجة الكتابة نفسها تعود فلا سباق بين كتابة وقراءة لاحقة.",
        explanationEn:
          "The write's own result returns, so no race between writing and later reading.",
      },
    ],
  },
  {
    slug: "normalization-schema-design",
    titleAr:
      "التطبيع (Normalization) وتصميم المخطط (Schema Design): من جدول فوضوي إلى نموذج سليم",
    titleEn: "Normalization and schema design: from messy table to sound model",
    summaryAr:
      "لمحة تطبيع عملية: 1NF قيم ذرية بلا قوائم في خلية، و2NF لا اعتماد جزئي على مفتاح مركب، و3NF لا اعتماد متعدٍ عبر عمود غير مفتاح. نحوّل جدول طلبات فوضويًا مكررًا إلى مخطط متجرنا السليم، ونعرف متى نكسر التطبيع قصدًا للأداء بوعي بكلفته.",
    summaryEn:
      "A practical normalization tour: 1NF atomic values with no lists in a cell, 2NF no partial dependency on a composite key, 3NF no transitive dependency through a non-key column. We transform a messy duplicated orders table into our sound store schema, and know when to deliberately denormalize for performance aware of its cost.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl.html",
    prerequisitesAr: [
      "الدروس السابقة: مفاتيح وقيود وعلاقات.",
      "مخطط المتجر السليم الذي استعلمنا عنه طوال الكورس.",
    ],
    prerequisitesEn: [
      "Previous lessons: keys, constraints, and relations.",
      "The sound store schema we have queried all course.",
    ],
    objectivesAr: [
      "تشخيص انتهاكات 1NF و2NF و3NF في جدول فوضوي.",
      "تفكيك جدول مكرر إلى كيانات مرتبطة بمفاتيح.",
      "شرح شذوذ الإدخال والتحديث والحذف بأمثلة.",
      "تصميم مخطط من متطلبات عمل: كيانات وعلاقات وقيود.",
      "قرار كسر تطبيع مقصود للأداء مع توثيق كلفته.",
    ],
    objectivesEn: [
      "Diagnose 1NF, 2NF, and 3NF violations in a messy table.",
      "Decompose a duplicated table into key-linked entities.",
      "Explain insert, update, and delete anomalies with examples.",
      "Design a schema from business requirements: entities, relations, constraints.",
      "Decide deliberate denormalization for performance, documenting its cost.",
    ],
    explanationAr: [
      "جدول فوضوي واحد: طلب فيه اسم العميل وبريده ومدينته وأسماء منتجات مفصولة بفواصل وأسعارها وفئاتها. كل حقيقة مكررة في كل طلب: غيّر بريد عميل فتطارد عشرات الصفوف وتنسى واحدًا فيتناقض التقرير — شذوذ تحديث (Update Anomaly). ولا تستطيع تسجيل منتج جديد قبل أول طلب له — شذوذ إدخال (Insert Anomaly) — وحذف آخر طلب لعميل يمحو العميل نفسه — شذوذ حذف (Delete Anomaly). التطبيع (Normalization) علاج منهجي لهذه الشذوذات الثلاثة.",
      "1NF: كل خلية قيمة ذرية واحدة لا قائمة؛ منتجات الطلب صفوف في order_items لا نص مفصول بفواصل لا يُستعلم ولا يُربط. 2NF: مع مفتاح مركب، كل عمود يعتمد على المفتاح كله لا جزءه؛ اسم المنتج يعتمد على product_id وحده فمكانه products لا بند الطلب، بينما الكمية تعتمد على الزوج كله فتبقى في البند. 3NF: لا اعتماد عبر وسيط؛ مدينة العميل تعتمد على العميل لا على الطلب، واسم الفئة على الفئة لا على المنتج، فتخرج لجداولها ويربطها مفتاح.",
      "النتيجة مخطط متجرنا: categories وcustomers وproducts وorders وorder_items وemployees، كل حقيقة في مكان واحد وكل علاقة بمفتاح. منهجية التصميم من متطلبات: استخرج الأسماء كيانات مرشحة، والأفعال علاقات، وحدد مفتاح كل كيان، واسأل عن كل عمود: حقيقة عن من؟ فإن لم تكن عن مفتاح الجدول كله فمكانها جدول آخر.",
      "كسر التطبيع (Denormalization) مقصود أحيانًا: سعر البند unit_price نسخة تاريخية مقصودة لا انتهاك، ومجموع طلب مخزن قد يسرّع تقارير ضخمة بكلفة مزامنة عند كل تعديل. القاعدة: طبّع أولًا حتى 3NF، وقس الأداء، واكسر بوعي موثق حيث القياس يبرر، مع مصدر حقيقة واحد وآلية مزامنة واضحة — لا تكرار عشوائي باسم السرعة.",
    ],
    explanationEn: [
      "One messy table: an order with customer name, email, city, comma-separated product names, their prices and categories. Every fact repeats per order: change a customer email and you chase dozens of rows, miss one, and reports contradict—update anomaly. You cannot register a new product before its first order—insert anomaly—and deleting a customer's last order erases the customer—delete anomaly. Normalization is the systematic cure for these three anomalies.",
      "1NF: each cell holds one atomic value, no lists; order products are rows in order_items, not comma text that cannot be queried or joined. 2NF: with a composite key, every column depends on the whole key, not part; product name depends on product_id alone so it lives in products, not the order line, while quantity depends on the whole pair and stays in the line. 3NF: no dependency through an intermediary; customer city depends on the customer, not the order, and category name on the category, not the product, so they move to their tables linked by key.",
      "The result is our store schema: categories, customers, products, orders, order_items, and employees, each fact in one place and each relation by key. Design method from requirements: extract nouns as candidate entities, verbs as relations, identify each entity's key, and ask of every column: a fact about whom? If not about the table's whole key, it belongs in another table.",
      "Denormalization is sometimes deliberate: line unit_price is an intentional historical copy, not a violation, and a stored order total may speed huge reports at synchronization cost on every change. Rule: normalize to 3NF first, measure performance, then break deliberately and documented where measurement justifies, with one source of truth and a clear sync mechanism—never random duplication in speed's name.",
    ],
    sections: [
      {
        title: { ar: "تشخيص جدول فوضوي", en: "Diagnosing a messy table" },
        paragraphs: {
          ar: [
            "جدول واحد يحمل عميلًا ومنتجات قائمة وفئات مكررة: ثلاث شذوذات في مثال واحد. اسأل عن كل عمود: حقيقة عن من؟ فتنكشف الجداول المختبئة داخله.",
            "الحل ليس أعمدة أكثر بل جداول أكثر بمفاتيح تربطها.",
          ],
          en: [
            "One table carrying a customer, a product list, and repeated categories: three anomalies in one example. Ask of each column: a fact about whom? and the hidden tables reveal themselves.",
            "The solution is not more columns but more tables linked by keys.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Messy: lists in cells, facts repeated per order\nCREATE TABLE messy_orders (\n  order_id INTEGER,\n  customer_name TEXT, customer_email TEXT, customer_city TEXT,\n  products_csv TEXT,      -- 'Keyboard, Lamp' violates 1NF\n  category_names TEXT     -- repeated fact, transitive dependency\n);",
          explanation: {
            ar: "جدول فوضوي يلخص انتهاكات التطبيع الثلاثة.",
            en: "A messy table summarizing the three normalization violations.",
          },
          expectedOutput:
            "Diagnosis: 1NF list cell, repeated customer facts, transitive category names.",
        },
        table: {
          title: {
            ar: "قرار: أين تعيش كل حقيقة؟",
            en: "Decision: where does each fact live?",
          },
          headers: {
            ar: ["الحقيقة", "الجدول", "شكل التطبيع"],
            en: ["Fact", "Table", "Normal form"],
          },
          rows: [
            {
              cellsAr: [
                "منتجات الطلب وكمياتها",
                "order_items صفوفًا",
                "1NF قيم ذرية",
              ],
              cellsEn: [
                "Order products and quantities",
                "order_items as rows",
                "1NF atomic values",
              ],
            },
            {
              cellsAr: [
                "اسم المنتج وسعره الحالي",
                "products",
                "2NF اعتماد على المفتاح كله",
              ],
              cellsEn: [
                "Product name and current price",
                "products",
                "2NF whole-key dependency",
              ],
            },
            {
              cellsAr: [
                "مدينة العميل وبريده",
                "customers",
                "3NF لا اعتماد متعديًا",
              ],
              cellsEn: [
                "Customer city and email",
                "customers",
                "3NF no transitive dependency",
              ],
            },
            {
              cellsAr: [
                "سعر البند وقت الشراء",
                "order_items قصدًا",
                "نسخة تاريخية مقصودة",
              ],
              cellsEn: [
                "Line price at purchase time",
                "order_items deliberately",
                "Intentional historical copy",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سؤال التصميم الذهبي",
            en: "Tip: the golden design question",
          },
          body: {
            ar: "عن كل عمود اسأل: حقيقة عن من؟ إن لم تكن عن مفتاح هذا الجدول كله فمكانها جدول آخر.",
            en: "For every column ask: a fact about whom? If not about this table's whole key, it belongs elsewhere.",
          },
        },
      },
      {
        title: { ar: "من متطلبات إلى مخطط", en: "From requirements to schema" },
        paragraphs: {
          ar: [
            "متطلب: «عملاء يطلبون منتجات من فئات، ولكل طلب حالة وتاريخ وبنود بكمية وسعر شراء». الأسماء كيانات: عميل ومنتج وفئة وطلب وبند. الأفعال علاقات: يطلب ويحتوي وينتمي.",
            "مفتاح كل كيان وقيوده من قواعد العمل: بريد فريد وحالة مغلقة وكمية موجبة. هكذا وُلد مخطط المتجر.",
          ],
          en: [
            "Requirement: 'customers order products from categories; each order has status, date, and lines with quantity and purchase price.' Nouns are entities: customer, product, category, order, line. Verbs are relations: orders, contains, belongs to.",
            "Each entity's key and constraints come from business rules: unique email, closed status, positive quantity. This is how the store schema was born.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Sound core: each fact once, relations by key\nSELECT c.name, COUNT(o.id) AS orders_count\nFROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nGROUP BY c.id, c.name ORDER BY c.name;",
          explanation: {
            ar: "مخطط سليم يجعل سؤالًا بسيطًا استعلامًا بسيطًا.",
            en: "A sound schema makes a simple question a simple query.",
          },
          expectedOutput:
            "Lina Haddad|1\nMona Ali|1\nOmar Khaled|2\nSara Ahmed|2\nYusuf Nasser|0",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: سعر البند نسخة تاريخية لا انتهاك",
            en: "Note: line price is a historical copy, not a violation",
          },
          body: {
            ar: "unit_price حقيقة عن لحظة الشراء لا عن المنتج الحالي؛ تغيير سعر الكتالوج لا يعيد كتابة التاريخ.",
            en: "unit_price is a fact about purchase moment, not the current product; catalog price changes never rewrite history.",
          },
        },
      },
      {
        title: {
          ar: "كسر تطبيع مقصود بقياس",
          en: "Deliberate denormalization by measurement",
        },
        paragraphs: {
          ar: [
            "مجموع طلب مخزن يسرّع قائمة طلبات ضخمة لكنه يحتاج مزامنة عند كل تعديل بند، وخطأ مزامنة واحد يكذب التقرير. لا تكسر إلا بعد قياس بطء حقيقي وتصميم مزامنة موثوقة كمحفز أو عملية دورية مدققة.",
            "في أغلب الأنظمة 3NF مع فهارس جيدة أسرع مما تظن؛ التكرار المبكر دين بفوائد.",
          ],
          en: [
            "A stored order total speeds huge order lists but needs synchronization on every line change, and one sync error falsifies reports. Break only after measuring real slowness and designing trustworthy sync like a trigger or audited periodic job.",
            "In most systems 3NF with good indexes is faster than you think; premature duplication is debt with interest.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Computed total: always true, no sync needed\nSELECT o.id,\n       SUM(oi.quantity * oi.unit_price) AS total\nFROM orders o\nJOIN order_items oi ON oi.order_id = o.id\nGROUP BY o.id ORDER BY o.id;",
          explanation: {
            ar: "مجموع محسوب عند الطلب صادق دائمًا بلا مزامنة.",
            en: "A total computed on demand, always true with no synchronization.",
          },
          expectedOutput: "101|159.0\n102|97.0\n103|48.5",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تكرار بلا مصدر حقيقة واحد",
            en: "Warning: duplication without one source of truth",
          },
          body: {
            ar: "نسختان من حقيقة بلا مزامنة موثقة ستتناقضان حتمًا؛ عيّن الأصل وآلية النسخ أو لا تنسخ.",
            en: "Two copies of a fact without documented sync will inevitably contradict; designate the original and copy mechanism, or do not copy.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة مفصولة بفواصل في خلية",
          en: "Mistake: comma-separated list in a cell",
        },
        body: {
          ar: "لا استعلام ولا ربط ولا قيد ممكن؛ صفوف في جدول ربط هي الحل 1NF.",
          en: "No querying, joining, or constraining possible; rows in a junction table are the 1NF fix.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرار حقيقة عميل في كل طلب",
          en: "Mistake: repeating customer facts in every order",
        },
        body: {
          ar: "شذوذ تحديث يتناقض مع أول تغيير منسي؛ الحقيقة في جدول صاحبها وربط بمفتاح.",
          en: "Update anomaly contradicts at the first forgotten change; facts live with their owner, linked by key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: كسر تطبيع قبل القياس",
          en: "Mistake: denormalizing before measuring",
        },
        body: {
          ar: "دين مزامنة وتناقض مقابل سرعة متخيلة؛ طبّع وقس واكسر بتوثيق حيث يبرر القياس.",
          en: "Sync and contradiction debt for imagined speed; normalize, measure, and break documented where justified.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فكك جدول مكتبة فوضويًا",
          en: "Exercise: decompose a messy library table",
        },
        prompt: {
          ar: "جدول إعارات فيه اسم العضو وبريده وعنوان الكتاب ومؤلفوه قائمة وفئة الكتاب مكررة. فككه لجداول سليمة بمفاتيح وعلاقات واذكر شكل كل خطوة.",
          en: "A loans table holds member name and email, book title, authors as a list, and repeated book category. Decompose it into sound tables with keys and relations, naming each step's normal form.",
        },
        requirements: {
          ar: ["جدول ربط لكثير-لكثير المؤلفين.", "كل حقيقة في جدول صاحبها."],
          en: [
            "Junction table for many-to-many authors.",
            "Each fact in its owner's table.",
          ],
        },
        hint: {
          ar: "أعضاء وكتب وفئات ومؤلفون وإعارات وربط كتاب-مؤلف.",
          en: "Members, books, categories, authors, loans, and book-author junction.",
        },
        solution: {
          language: "sql",
          code: "-- 1NF: authors list -> book_authors rows\n-- 2NF/3NF: member facts -> members, category -> categories\nCREATE TABLE book_authors (\n  book_id INTEGER NOT NULL REFERENCES books(id),\n  author_id INTEGER NOT NULL REFERENCES authors(id),\n  PRIMARY KEY (book_id, author_id)\n);\nCREATE TABLE loans (\n  id INTEGER PRIMARY KEY,\n  book_id INTEGER NOT NULL REFERENCES books(id),\n  member_id INTEGER NOT NULL REFERENCES members(id),\n  loaned_at TEXT NOT NULL,\n  returned_at TEXT\n);",
          explanation: {
            ar: "ستة جداول كل حقيقة فيها مرة واحدة وعلاقاتها بمفاتيح صريحة.",
            en: "Six tables, each fact once, relations by explicit keys.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: صمم مخطط حجوزات",
          en: "Exercise: design a bookings schema",
        },
        prompt: {
          ar: "من متطلب «نزلاء يحجزون غرفًا في فنادق لفترات بسعر ليلة وقت الحجز» استخرج الكيانات والعلاقات والمفاتيح وثلاثة قيود عمل، واكتب CREATE TABLE للحجوزات.",
          en: "From 'guests book rooms in hotels for periods at a nightly price at booking time' extract entities, relations, keys, and three business constraints, and write CREATE TABLE for bookings.",
        },
        requirements: {
          ar: ["سعر ليلة تاريخي في الحجز.", "قيد فترة صالحة بتاريخين."],
          en: [
            "Historical nightly price on the booking.",
            "Valid-period constraint on two dates.",
          ],
        },
        hint: {
          ar: "نزلاء وفنادق وغرف وحجوزات؛ الغرفة تنتمي لفندق.",
          en: "Guests, hotels, rooms, bookings; a room belongs to a hotel.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE bookings (\n  id INTEGER PRIMARY KEY,\n  guest_id INTEGER NOT NULL REFERENCES guests(id),\n  room_id INTEGER NOT NULL REFERENCES rooms(id),\n  check_in TEXT NOT NULL,\n  check_out TEXT NOT NULL,\n  nightly_price REAL NOT NULL CHECK (nightly_price >= 0),\n  CHECK (check_out > check_in)\n);",
          explanation: {
            ar: "حجز يربط نزيلًا بغرفة بفترة صالحة وسعر تاريخي لا يتغير بتغير أسعار الفندق.",
            en: "A booking links guest to room with a valid period and historical price immune to hotel price changes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "1NF ذرية و2NF مفتاح كامل و3NF لا متعدٍ.",
      "شذوذ إدخال وتحديث وحذف أعراض تكرار الحقائق.",
      "كل حقيقة في جدول صاحبها وعلاقة بمفتاح.",
      "سعر تاريخي نسخة مقصودة لا انتهاك تطبيع.",
      "طبّع وقس ثم اكسر بتوثيق ومزامنة موثوقة.",
    ],
    takeawaysEn: [
      "1NF atomic, 2NF whole key, 3NF no transitive dependency.",
      "Insert, update, and delete anomalies are symptoms of repeated facts.",
      "Each fact with its owner, relations by key.",
      "Historical price is a deliberate copy, not a normalization violation.",
      "Normalize, measure, then break documented with trustworthy sync.",
    ],
    glossary: [
      {
        term: "Normalization",
        definition: {
          ar: "تنظيم الجداول لإزالة تكرار الحقائق وشذوذها.",
          en: "Organizing tables to remove fact duplication and anomalies.",
        },
      },
      {
        term: "1NF / 2NF / 3NF",
        definition: {
          ar: "أشكال تطبيع: ذرية ومفتاح كامل ولا اعتماد متعديًا.",
          en: "Normal forms: atomic, whole-key, no transitive dependency.",
        },
      },
      {
        term: "Anomaly",
        definition: {
          ar: "شذوذ إدخال أو تحديث أو حذف من تكرار الحقائق.",
          en: "Insert, update, or delete anomaly from repeated facts.",
        },
      },
      {
        term: "Denormalization",
        definition: {
          ar: "كسر تطبيع مقصود موثق لهدف أداء مقاس.",
          en: "Deliberate documented denormalization for measured performance.",
        },
      },
      {
        term: "Source of truth",
        definition: {
          ar: "المكان الوحيد المعتمد لحقيقة عند وجود نسخ.",
          en: "The single authoritative place for a fact when copies exist.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — SQL demo: sound schema, simple question\nSELECT p.name AS product, c.name AS category, p.price\nFROM products p\nJOIN categories c ON c.id = p.category_id\nORDER BY c.name, p.price DESC;",
    quiz: [
      {
        questionAr: "منتجات طلب كنص مفصول بفواصل في خلية ينتهك؟",
        questionEn:
          "Order products as comma-separated text in a cell violates?",
        optionsAr: ["1NF القيم الذرية", "3NF فقط", "لا شيء", "قيد UNIQUE"],
        optionsEn: [
          "1NF atomic values",
          "Only 3NF",
          "Nothing",
          "UNIQUE constraint",
        ],
        answer: 0,
        explanationAr: "القائمة في خلية لا تستعلم ولا تربط؛ صفوف ربط هي الحل.",
        explanationEn:
          "A list in a cell cannot be queried or joined; junction rows are the fix.",
      },
      {
        questionAr: "اسم منتج مخزن في كل بند طلب بمفتاح مركب ينتهك؟",
        questionEn:
          "Product name stored in every order line with a composite key violates?",
        optionsAr: [
          "1NF",
          "2NF اعتماد جزئي على جزء المفتاح",
          "لا شيء",
          "CHECK",
        ],
        optionsEn: [
          "1NF",
          "2NF partial dependency on part of the key",
          "Nothing",
          "CHECK",
        ],
        answer: 1,
        explanationAr: "الاسم يعتمد على product_id وحده فمكانه products.",
        explanationEn:
          "The name depends on product_id alone, so it belongs in products.",
      },
      {
        questionAr: "مدينة عميل مكررة في كل طلباته تسبب؟",
        questionEn: "Customer city repeated in all their orders causes?",
        optionsAr: [
          "لا أثر",
          "سرعة دائمة",
          "شذوذ تحديث عند تغيير منسي وتناقض تقارير",
          "مفتاحًا مركبًا",
        ],
        optionsEn: [
          "No effect",
          "Permanent speed",
          "Update anomaly on a forgotten change and report contradiction",
          "A composite key",
        ],
        answer: 2,
        explanationAr: "حقيقة العميل في جدول العميل وتربط بمفتاح لا تنسخ.",
        explanationEn:
          "Customer facts live in the customer table, linked by key, not copied.",
      },
      {
        questionAr: "سعر بند وقت الشراء مختلف عن سعر الكتالوج الحالي؟",
        questionEn:
          "Line price at purchase differing from current catalog price?",
        optionsAr: [
          "شذوذ حذف",
          "انتهاك يجب إصلاحه دائمًا",
          "خطأ إدخال",
          "نسخة تاريخية مقصودة تحفظ حقيقة لحظة الشراء",
        ],
        optionsEn: [
          "Delete anomaly",
          "A violation to always fix",
          "An input error",
          "A deliberate historical copy preserving purchase-moment truth",
        ],
        answer: 3,
        explanationAr:
          "التاريخ لا يعاد كتابته بتغير الأسعار؛ unit_price حقيقة البند.",
        explanationEn:
          "History is not rewritten by price changes; unit_price is the line's fact.",
      },
    ],
  },
];
