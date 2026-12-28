import type { CourseLesson } from "@/data/course-types";

export const databaseUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "relational-algebra",
    titleAr:
      "الجبر العلائقي (Relational Algebra): اختيار وإسقاط وربط وقسمة (Selection, Projection, Join, Division)",
    titleEn: "Relational algebra: selection, projection, join, and division",
    summaryAr:
      "اللغة الرياضية خلف SQL: عمليات على علاقات تنتج علاقات، قابلة للتركيب والتحسين. اختيار وإسقاط واتحاد وفرق وحاصل ضرب وربط وإعادة تسمية وقسمة، وترجمة كل عملية إلى SQL، ولماذا يمكّن هذا الأساس المحسّن من إعادة كتابة الاستعلام بأمان.",
    summaryEn:
      "The mathematical language behind SQL: operations on relations producing relations, composable and optimizable. Selection, projection, union, difference, product, join, rename, and division, each translated to SQL, and why this foundation lets the optimizer safely rewrite queries.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/queries.html",
    prerequisitesAr: [
      "مخطط العيادة العلائقي ومفاتيحه.",
      "أساسيات SELECT وWHERE وJOIN.",
    ],
    prerequisitesEn: [
      "The relational clinic schema and its keys.",
      "Basics of SELECT, WHERE, and JOIN.",
    ],
    objectivesAr: [
      "تعريف العلاقة ك مجموعة صفوف بلا ترتيب ولا تكرار.",
      "استخدام الاختيار والإسقاط وإعادة التسمية بدقة.",
      "تركيب الاتحاد والفرق وحاصل الضرب والربط بأنواعه.",
      "فهم القسمة لأسئلة «لكل» الشاملة.",
      "ترجمة تعبير جبري إلى SQL والعكس.",
    ],
    objectivesEn: [
      "Define a relation as an unordered set of rows without duplicates.",
      "Use selection, projection, and rename precisely.",
      "Compose union, difference, product, and join types.",
      "Understand division for universal 'for all' questions.",
      "Translate an algebra expression to SQL and back.",
    ],
    explanationAr: [
      "العلاقة (Relation) في النظرية مجموعة (Set) من الصفوف: لا ترتيب ولا صفوف مكررة، وكل عمود من مجال قيم واحد. SQL عمليًا يسمح بالتكرار والترتيب عند الطلب، لكن فهم النموذج المجموعي يفسر DISTINCT وUNION وسلوك NULL المفاجئ أحيانًا.",
      "العمليات الأساسية: الاختيار (Selection σ) يصفي الصفوف بشرط وهو WHERE، والإسقاط (Projection π) يختار الأعمدة وهو قائمة SELECT، وإعادة التسمية (Rename ρ) تغير أسماء العلاقات والأعمدة. كل عملية تأخذ علاقة وتنتج علاقة، فتتركب بحرية كأنابيب.",
      "عمليات المجموعات: الاتحاد (Union) والفرق (Difference) والتقاطع بشرط توافق المخطط، وحاصل الضرب الديكارتي (Cartesian Product) يزاوج كل صف بكل صف، والربط (Join) حاصل ضرب مقيد بشرط، والربط الطبيعي يطابق الأعمدة المشتركة الاسم. الربط الخارجي يحفظ الصفوف بلا مقابل بقيم فارغة.",
      "القسمة (Division) تجيب أسئلة «لكل»: أي طبيب عالج مرضى من كل التخصصات؟ أو أي مريض حضر كل جلسات خطته؟ صعبة في SQL وتُبنى غالبًا بـNOT EXISTS مزدوج. وقيمة الجبر الكبرى أن المحسّن يعيد كتابة التعبير بقوانين مكافئة: دفع الاختيار مبكرًا يقلل الصفوف قبل الربط الغالي.",
    ],
    explanationEn: [
      "A relation in theory is a set of rows: no order, no duplicates, each column from one value domain. SQL in practice allows duplicates and ordering on request, but the set model explains DISTINCT, UNION, and sometimes surprising NULL behavior.",
      "Core operations: selection (σ) filters rows by condition—WHERE; projection (π) picks columns—the SELECT list; rename (ρ) changes relation and column names. Each operation takes a relation and produces a relation, composing freely like pipes.",
      "Set operations: union, difference, and intersection requiring schema compatibility; Cartesian product pairs every row with every row; join is a product restricted by condition; natural join matches same-named columns. Outer join preserves unmatched rows with nulls.",
      "Division answers 'for all' questions: which doctor treated patients from every specialty? Which patient attended all sessions of their plan? Hard in SQL, usually built with double NOT EXISTS. Algebra's great value is that the optimizer rewrites expressions with equivalence laws: pushing selection early shrinks rows before an expensive join.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار وإسقاط: WHERE وSELECT",
          en: "Selection and projection: WHERE and SELECT",
        },
        paragraphs: {
          ar: [
            "σ status='confirmed' (appointments) يبقي الصفوف المؤكدة، ثم π patient_id, starts_at يبقي عمودين. ترتيب العمليات يغير الكلفة لا النتيجة، وهذه حرية المحسّن.",
            "الإسقاط النظري يزيل التكرار لأنه مجموعة؛ SELECT في SQL لا يزيله إلا بـDISTINCT. فرق صغير يسبب تقارير مضاعفة إن نُسي.",
          ],
          en: [
            "σ status='confirmed' (appointments) keeps confirmed rows, then π patient_id, starts_at keeps two columns. Operation order changes cost, not result—this is the optimizer's freedom.",
            "Theoretical projection removes duplicates because it is a set; SQL SELECT does not unless DISTINCT. A small difference causing doubled reports if forgotten.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- pi patient_id, starts_at ( sigma status='confirmed' (appointments) )\nSELECT DISTINCT patient_id, starts_at\nFROM appointments\nWHERE status = 'confirmed';",
          explanation: {
            ar: "ترجمة اختيار ثم إسقاط إلى SQL مع إزالة تكرار صريحة.",
            en: "Selection then projection translated to SQL with explicit deduplication.",
          },
          expectedOutput: "Confirmed appointments, two columns, no duplicates.",
        },
        table: {
          title: {
            ar: "قرار: العملية الجبرية ومقابلها",
            en: "Decision: algebra operation and its counterpart",
          },
          headers: {
            ar: ["العملية", "SQL", "تنبيه"],
            en: ["Operation", "SQL", "Caution"],
          },
          rows: [
            {
              cellsAr: ["اختيار σ", "WHERE", "شرط على الصف لا التجميع"],
              cellsEn: ["Selection σ", "WHERE", "Row condition, not grouping"],
            },
            {
              cellsAr: [
                "إسقاط π",
                "SELECT DISTINCT",
                "بلا DISTINCT يبقى التكرار",
              ],
              cellsEn: [
                "Projection π",
                "SELECT DISTINCT",
                "Without DISTINCT duplicates remain",
              ],
            },
            {
              cellsAr: ["اتحاد ∪", "UNION", "UNION ALL يبقي التكرار"],
              cellsEn: ["Union ∪", "UNION", "UNION ALL keeps duplicates"],
            },
            {
              cellsAr: ["فرق −", "EXCEPT", "توافق أعمدة إلزامي"],
              cellsEn: [
                "Difference −",
                "EXCEPT",
                "Column compatibility required",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: العلاقة مجموعة لا قائمة",
            en: "Note: a relation is a set, not a list",
          },
          body: {
            ar: "لا معنى لعبارة «الصف الأول» بلا ORDER BY؛ الترتيب عرض لا حقيقة مخزنة.",
            en: "'The first row' is meaningless without ORDER BY; order is presentation, not stored truth.",
          },
        },
      },
      {
        title: {
          ar: "ربط وفرق: أسئلة المقارنة",
          en: "Join and difference: comparison questions",
        },
        paragraphs: {
          ar: [
            "ربط المواعيد بالمرضى بشرط تطابق المفتاح هو قلب أغلب الاستعلامات. والفرق يجيب «من لم يحدث له»: مرضى مسجلون ناقص مرضى لهم مواعيد يساوي من لم يحجز قط، ويُبنى أيضًا بـNOT EXISTS.",
            "حاصل الضرب بلا شرط انفجار تركيبي: ألف مريض في ألف موعد مليون صف. شرط ربط منسي في SQL هو حاصل ضرب متنكر.",
          ],
          en: [
            "Joining appointments to patients on key equality is the heart of most queries. Difference answers 'who never': registered patients minus patients with appointments equals those who never booked, also built with NOT EXISTS.",
            "An unconditional product is a combinatorial explosion: a thousand patients times a thousand appointments is a million rows. A forgotten join condition in SQL is a disguised product.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Patients who never booked: difference via NOT EXISTS\nSELECT p.full_name FROM patients p\nWHERE NOT EXISTS (\n  SELECT 1 FROM appointments a WHERE a.patient_id = p.id\n);",
          explanation: {
            ar: "فرق مجموعي بصيغة NOT EXISTS الآمنة مع NULL.",
            en: "Set difference in NOT EXISTS form, safe with NULLs.",
          },
          expectedOutput: "Registered patients with zero appointments.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: NOT IN مع NULL فخ",
            en: "Warning: NOT IN with NULL is a trap",
          },
          body: {
            ar: "وجود NULL واحد في القائمة الفرعية يجعل NOT IN يعيد صفر صفوف بصمت؛ استخدم NOT EXISTS للفرق.",
            en: "One NULL in the subquery makes NOT IN silently return zero rows; use NOT EXISTS for difference.",
          },
        },
      },
      {
        title: {
          ar: "القسمة وأسئلة «لكل»",
          en: "Division and 'for all' questions",
        },
        paragraphs: {
          ar: [
            "«أي طبيب غطى كل تخصصات المناوبة؟» قسمة علاقة التغطية على قائمة التخصصات. في SQL: لا يوجد تخصص لم يغطه الطبيب، نفي مزدوج بـNOT EXISTS داخل NOT EXISTS.",
            "إتقان النفي المزدوج يفتح فئة أسئلة كاملة: من أكمل كل المتطلبات، من حضر كل الجلسات، أي منتج بيع في كل الفروع.",
          ],
          en: [
            "'Which doctor covered every on-call specialty?' is division of coverage by the specialty list. In SQL: there is no specialty the doctor did not cover—double negation with NOT EXISTS inside NOT EXISTS.",
            "Mastering double negation unlocks a whole question class: who completed all requirements, attended all sessions, which product sold in every branch.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT d.full_name FROM doctors d\nWHERE NOT EXISTS (\n  SELECT 1 FROM specialties s\n  WHERE NOT EXISTS (\n    SELECT 1 FROM doctor_coverage c\n    WHERE c.doctor_id = d.id AND c.specialty_id = s.id\n  )\n);",
          explanation: {
            ar: "قسمة جبريًا ونفي مزدوج في SQL: لا تخصص غير مغطى.",
            en: "Algebraic division as double negation: no uncovered specialty.",
          },
          expectedOutput: "Doctors covering every specialty.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اقرأ النفي المزدوج ببطء",
            en: "Tip: read double negation slowly",
          },
          body: {
            ar: "ترجمها جملة عربية أولًا: «لا يوجد تخصص لم يغطه» ثم اكتب الشيفرة؛ نصف أخطاء القسمة لغوية.",
            en: "Translate to a plain sentence first—'no specialty is uncovered'—then write code; half of division errors are linguistic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان DISTINCT بعد إسقاط",
          en: "Mistake: forgetting DISTINCT after projection",
        },
        body: {
          ar: "أسماء مرضى مكررة في تقرير لأن الإسقاط العملي يبقي التكرار؛ قرر صراحة.",
          en: "Duplicated patient names in a report because practical projection keeps duplicates; decide explicitly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شرط ربط منسي",
          en: "Mistake: forgotten join condition",
        },
        body: {
          ar: "نتيجة بملايين الصفوف تعني حاصل ضرب؛ راجع كل جدول في FROM بشرطه.",
          en: "Millions of rows mean a Cartesian product; check every FROM table has its condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: UNION وUNION ALL بلا قصد",
          en: "Mistake: UNION vs UNION ALL without intent",
        },
        body: {
          ar: "الأولى تزيل التكرار بكلفة فرز، والثانية تبقيه؛ اختر بحسب معنى السؤال لا العادة.",
          en: "The first deduplicates at sorting cost, the second keeps duplicates; choose by question meaning, not habit.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ترجم تعبيرًا جبريًا",
          en: "Exercise: translate an algebra expression",
        },
        prompt: {
          ar: "ترجم إلى SQL: π full_name (σ city='Cairo' (patients)) ثم أضف ربطًا بالمواعيد المؤكدة فقط دون تكرار أسماء.",
          en: "Translate to SQL: π full_name (σ city='Cairo' (patients)), then add a join to confirmed appointments without duplicate names.",
        },
        requirements: {
          ar: ["استخدام DISTINCT بوعي."],
          en: ["Use DISTINCT deliberately."],
        },
        hint: {
          ar: "الاختيار على المرضى ثم ربط ثم إسقاط.",
          en: "Selection on patients, then join, then projection.",
        },
        solution: {
          language: "sql",
          code: "SELECT DISTINCT p.full_name\nFROM patients p\nJOIN appointments a ON a.patient_id = p.id\nWHERE p.city = 'Cairo' AND a.status = 'confirmed';",
          explanation: {
            ar: "اختيار وربط وإسقاط بلا أسماء مكررة.",
            en: "Selection, join, projection without duplicate names.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: سؤال «لكل» جديد",
          en: "Exercise: a new 'for all' question",
        },
        prompt: {
          ar: "اكتب استعلام: أي مريض أكمل كل جلسات خطته العلاجية؟ افترض جدولي plan_sessions وattended_sessions.",
          en: "Write a query: which patient completed all sessions of their treatment plan? Assume plan_sessions and attended_sessions tables.",
        },
        requirements: {
          ar: ["نفي مزدوج بـNOT EXISTS."],
          en: ["Double negation with NOT EXISTS."],
        },
        hint: {
          ar: "لا توجد جلسة مخططة غير محضورة.",
          en: "No planned session is unattended.",
        },
        solution: {
          language: "sql",
          code: "SELECT DISTINCT ps.patient_id FROM plan_sessions ps\nWHERE NOT EXISTS (\n  SELECT 1 FROM plan_sessions s\n  WHERE s.patient_id = ps.patient_id\n    AND NOT EXISTS (SELECT 1 FROM attended_sessions a\n                    WHERE a.session_id = s.id)\n);",
          explanation: {
            ar: "قسمة: مرضى بلا جلسة مخططة فائتة.",
            en: "Division: patients with no missed planned session.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العلاقة مجموعة صفوف؛ الترتيب والتكرار قرارات عرض.",
      "اختيار وإسقاط وربط وفرق وقسمة تكفي لبناء أسئلة معقدة.",
      "كل عملية تنتج علاقة فتتركب وتُحسّن بقوانين مكافئة.",
      "NOT EXISTS أداة الفرق والقسمة الآمنة مع NULL.",
      "فهم الجبر يفسر سلوك SQL لا يحفظه فقط.",
    ],
    takeawaysEn: [
      "A relation is a set of rows; order and duplicates are presentation decisions.",
      "Selection, projection, join, difference, and division build complex questions.",
      "Every operation yields a relation, so they compose and optimize by equivalence laws.",
      "NOT EXISTS is the NULL-safe tool for difference and division.",
      "Understanding algebra explains SQL behavior rather than merely memorizing it.",
    ],
    glossary: [
      {
        term: "Relation",
        definition: {
          ar: "علاقة: مجموعة صفوف بمخطط واحد.",
          en: "A set of rows with one schema.",
        },
      },
      {
        term: "Selection",
        definition: {
          ar: "اختيار σ: تصفية الصفوف بشرط.",
          en: "Filtering rows by condition.",
        },
      },
      {
        term: "Projection",
        definition: {
          ar: "إسقاط π: اختيار الأعمدة وإزالة التكرار نظريًا.",
          en: "Picking columns, theoretically deduplicating.",
        },
      },
      {
        term: "Division",
        definition: {
          ar: "قسمة: أسئلة «لكل» الشاملة.",
          en: "Universal 'for all' questions.",
        },
      },
      {
        term: "Cartesian product",
        definition: {
          ar: "حاصل ضرب ديكارتي: مزاوجة كل صف بكل صف.",
          en: "Pairing every row with every row.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: algebra in SQL\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY, patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL, starts_at TEXT NOT NULL, status TEXT NOT NULL\n);\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00','confirmed'),\n                                (502,1,7,'2027-01-17 09:00','confirmed');\nSELECT DISTINCT patient_id, doctor_id FROM appointments WHERE status='confirmed';",
    quiz: [
      {
        questionAr: "SELECT بلا DISTINCT أعاد أسماء مكررة. التفسير الجبري؟",
        questionEn:
          "SELECT without DISTINCT returned duplicate names. Algebraic explanation?",
        optionsAr: [
          "الإسقاط العملي في SQL يبقي التكرار بخلاف النظري المجموعي",
          "الجدول فاسد",
          "الفهرس مفقود",
          "الترتيب خاطئ",
        ],
        optionsEn: [
          "Practical SQL projection keeps duplicates unlike theoretical set projection",
          "The table is corrupt",
          "Index missing",
          "Ordering is wrong",
        ],
        answer: 0,
        explanationAr:
          "SQL أكياس متعددة افتراضيًا؛ DISTINCT يعيد سلوك المجموعة.",
        explanationEn:
          "SQL is a multiset by default; DISTINCT restores set behavior.",
      },
      {
        questionAr: "استعلام ربط أعاد ملايين الصفوف فجأة. السبب الأرجح؟",
        questionEn:
          "A join query suddenly returned millions of rows. Most likely cause?",
        optionsAr: [
          "بيانات كثيرة طبيعيًا",
          "شرط ربط منسي فصار حاصل ضرب ديكارتي",
          "DISTINCT مفقودة فقط",
          "اسم عمود طويل",
        ],
        optionsEn: [
          "Naturally much data",
          "Forgotten join condition creating a Cartesian product",
          "Only DISTINCT missing",
          "Long column name",
        ],
        answer: 1,
        explanationAr: "كل صف بكل صف انفجار تركيبي كلاسيكي.",
        explanationEn:
          "Every row with every row is the classic combinatorial explosion.",
      },
      {
        questionAr: "«مرضى لم يحجزوا قط» عملية جبرية هي؟",
        questionEn: "'Patients who never booked' is which algebra operation?",
        optionsAr: ["اتحاد", "قسمة", "فرق مجموعي", "إعادة تسمية"],
        optionsEn: ["Union", "Division", "Set difference", "Rename"],
        answer: 2,
        explanationAr: "كل المرضى ناقص من لهم مواعيد يساوي من لم يحجز.",
        explanationEn:
          "All patients minus those with appointments equals never-booked.",
      },
      {
        questionAr: "«طبيب غطى كل التخصصات» تُبنى في SQL غالبًا بـ؟",
        questionEn:
          "'Doctor covered every specialty' is usually built in SQL with?",
        optionsAr: [
          "GROUP BY فقط دائمًا",
          "ORDER BY",
          "LIMIT 1",
          "نفي مزدوج NOT EXISTS داخل NOT EXISTS",
        ],
        optionsEn: [
          "Always GROUP BY alone",
          "ORDER BY",
          "LIMIT 1",
          "Double negation: NOT EXISTS inside NOT EXISTS",
        ],
        answer: 3,
        explanationAr: "القسمة تعني لا يوجد عنصر غير مغطى.",
        explanationEn: "Division means no element is uncovered.",
      },
    ],
  },
  {
    slug: "functional-dependencies-keys",
    titleAr:
      "التبعيات الوظيفية (Functional Dependencies) والمفاتيح المرشحة (Candidate Keys) والإغلاق (Closure)",
    titleEn: "Functional dependencies, candidate keys, and closure",
    summaryAr:
      "النظرية التي تحكم التطبيع: متى يحدد عمود عمودًا آخر حتمًا؟ نحسب إغلاق مجموعة خصائص، نستخرج المفاتيح المرشحة، ونميز التبعية الكاملة والجزئية والمتعدية، بأمثلة عيادة وفواتير قابلة للحساب يدويًا.",
    summaryEn:
      "The theory governing normalization: when does one column deterministically decide another? We compute attribute closure, derive candidate keys, and distinguish full, partial, and transitive dependencies, with hand-computable clinic and invoice examples.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-constraints.html",
    prerequisitesAr: [
      "مخطط العيادة والجبر العلائقي.",
      "مفهوم المفتاح الأساسي والفريد.",
    ],
    prerequisitesEn: [
      "Clinic schema and relational algebra.",
      "Primary and unique key concepts.",
    ],
    objectivesAr: [
      "تعريف التبعية الوظيفية وكتابتها رمزيًا.",
      "حساب إغلاق مجموعة خصائص بقواعد أرمسترونغ عمليًا.",
      "استخراج المفاتيح المرشحة والفائقة والأولية.",
      "تمييز التبعية الجزئية والمتعدية وأثرهما.",
      "ربط التبعيات بقرارات التطبيع في الدرس التالي.",
    ],
    objectivesEn: [
      "Define and notate a functional dependency.",
      "Compute attribute closure using Armstrong-style reasoning.",
      "Derive candidate, super, and prime keys/attributes.",
      "Distinguish partial and transitive dependencies and their effects.",
      "Connect dependencies to next lesson's normalization decisions.",
    ],
    explanationAr: [
      "التبعية الوظيفية (Functional Dependency) X → Y تعني: كلما اتفق صفان في X اتفقا حتمًا في Y. رقم ملف المريض يحدد اسمه وهاتفه، لكن الاسم لا يحدد الرقم لأن الأسماء تتكرر. التبعية قاعدة عمل عن العالم لا ملاحظة من بيانات اليوم؛ عينة صغيرة قد توحي بتبعية كاذبة.",
      "إغلاق (Closure) مجموعة خصائص X+ هو كل ما تحدده X عبر التبعيات متسلسلة. نحسبه تكراريًا: ابدأ بـX، وأضف يمين أي تبعية يسارها داخل المجموعة، حتى الثبات. إن كان الإغلاق كل الأعمدة فالمجموعة مفتاح فائق (Superkey)، وإن لم توجد جزئية منها كذلك فهي مفتاح مرشح (Candidate Key).",
      "الخاصية الأولية (Prime Attribute) عضو في مفتاح مرشح ما، وغير الأولية ليست في أي مفتاح. التبعية الجزئية (Partial) تعتمد على جزء من مفتاح مركب، والمتعدية (Transitive) تصل عبر وسيط: موعد يحدد طبيبًا، وطبيب يحدد تخصصه، فالموعد يحدد التخصص تعديًا. هاتان بصمتا مشكلات التطبيع.",
      "مثال محسوب: علاقة فاتورة (invoice_id, line_no, patient_id, patient_name, drug, dosage) بتبعيات: invoice_id → patient_id، وpatient_id → patient_name، و(invoice_id, line_no) → drug, dosage. المفتاح المرشح (invoice_id, line_no)، واسم المريض متعدٍ عبر patient_id، فتخزينه هنا تكرار ينتظر التضارب.",
    ],
    explanationEn: [
      "A functional dependency X → Y means: whenever two rows agree on X they must agree on Y. Patient file number determines name and phone, but name does not determine number because names repeat. A dependency is a business rule about the world, not an observation from today's data; a small sample can suggest a false dependency.",
      "The closure X+ of an attribute set is everything X determines through chained dependencies. Compute iteratively: start with X, add the right side of any dependency whose left side is inside, until stable. If closure is all columns it is a superkey; if no proper subset is, it is a candidate key.",
      "A prime attribute belongs to some candidate key; non-prime belongs to none. A partial dependency depends on part of a composite key; a transitive one arrives via an intermediary: appointment determines doctor, doctor determines specialty, so appointment determines specialty transitively. These two are normalization problems' fingerprints.",
      "Worked example: invoice relation (invoice_id, line_no, patient_id, patient_name, drug, dosage) with invoice_id → patient_id, patient_id → patient_name, (invoice_id, line_no) → drug, dosage. Candidate key is (invoice_id, line_no); patient name is transitive via patient_id, so storing it here is duplication awaiting conflict.",
    ],
    sections: [
      {
        title: {
          ar: "حساب إغلاق خطوة بخطوة",
          en: "Computing closure step by step",
        },
        paragraphs: {
          ar: [
            "تبعيات: A → B، B → C، (A,D) → E. إغلاق {A}: نبدأ A، نضيف B، ثم C من B، ونتوقف لأن D غائبة. الإغلاق {A,B,C} لا كل شيء فليست مفتاحًا. إغلاق {A,D} يضيف B وC وE فيكتمل، وجزئيته لا تكفي، فهو مفتاح مرشح.",
            "خوارزمية الإغلاق هي محرك اكتشاف المفاتيح وفحص التطبيع؛ إتقانها يدويًا على أمثلة صغيرة يبني حدسًا لا تمنحه الأدوات.",
          ],
          en: [
            "Dependencies: A → B, B → C, (A,D) → E. Closure of {A}: start A, add B, then C from B, stop because D is absent. Closure {A,B,C} is not everything, so not a key. Closure of {A,D} adds B, C, E and completes; no subset suffices, so it is a candidate key.",
            "The closure algorithm drives key discovery and normalization checking; mastering it by hand on small examples builds intuition tools cannot give.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "deps = [({'A'},{'B'}), ({'B'},{'C'}), ({'A','D'},{'E'})]\ndef closure(start):\n    result = set(start); changed = True\n    while changed:\n        changed = False\n        for left, right in deps:\n            if left <= result and not right <= result:\n                result |= right; changed = True\n    return result\nprint(sorted(closure({'A'})))      # ['A','B','C']\nprint(sorted(closure({'A','D'})))  # ['A','B','C','D','E']",
          explanation: {
            ar: "إغلاق قابل للتنفيذ يطابق الحساب اليدوي.",
            en: "Executable closure matching the hand computation.",
          },
          expectedOutput: "['A', 'B', 'C']\n['A', 'B', 'C', 'D', 'E']",
        },
        table: {
          title: {
            ar: "قرار: نوع التبعية وأثرها",
            en: "Decision: dependency type and effect",
          },
          headers: {
            ar: ["النوع", "مثال عيادة", "الأثر"],
            en: ["Type", "Clinic example", "Effect"],
          },
          rows: [
            {
              cellsAr: [
                "كاملة على مفتاح",
                "موعد يحدد وقته وحالته",
                "سليمة في جدولها",
              ],
              cellsEn: [
                "Full on a key",
                "Appointment determines time and status",
                "Healthy in its table",
              ],
            },
            {
              cellsAr: [
                "جزئية",
                "بند فاتورة: invoice_id يحدد المريض",
                "تكرار لكل بند",
              ],
              cellsEn: [
                "Partial",
                "Invoice line: invoice_id determines patient",
                "Repeated per line",
              ],
            },
            {
              cellsAr: ["متعدية", "موعد ← طبيب ← تخصص", "اسم تخصص مكرر"],
              cellsEn: [
                "Transitive",
                "Appointment ← doctor ← specialty",
                "Specialty name repeated",
              ],
            },
            {
              cellsAr: [
                "كاذبة من عينة",
                "كل مرضى اليوم من مدينة واحدة",
                "قيد وهمي خطير",
              ],
              cellsEn: [
                "False from sample",
                "All today's patients from one city",
                "Dangerous phantom constraint",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: التبعية قاعدة عمل لا صدفة بيانات",
            en: "Warning: a dependency is a business rule, not data coincidence",
          },
          body: {
            ar: "استنتج التبعيات من معنى العمل واسأل أصحابه؛ عينة اليوم قد تكذب غدًا.",
            en: "Derive dependencies from business meaning and ask its owners; today's sample may lie tomorrow.",
          },
        },
      },
      {
        title: {
          ar: "المفاتيح المرشحة والفائقة والأولية",
          en: "Candidate, super, and prime keys",
        },
        paragraphs: {
          ar: [
            "كل مفتاح مرشح فائق، وليس كل فائق مرشحًا: إضافة أي عمود لمفتاح مرشح تبقيه فائقًا وتفقده الأصغرية. المفتاح الأساسي اختيار مهندس من بين المرشحين، وغالبًا الأقصر والأثبت.",
            "قد توجد مفاتيح مرشحة عدة: رقم ملف المريض وبريده الفريد كلاهما مرشح. الخصائص الأولية أعضاء أي مرشح، وهي مركز فحوص التطبيع المتقدمة كبويس-كود.",
          ],
          en: [
            "Every candidate key is a superkey, not vice versa: adding any column to a candidate keeps it super but loses minimality. The primary key is the engineer's choice among candidates, usually shortest and most stable.",
            "Several candidate keys may exist: patient file number and unique email are both candidates. Prime attributes belong to any candidate and are central to advanced normalization checks like Boyce-Codd.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE patients (\n  id INTEGER PRIMARY KEY,          -- chosen candidate key\n  email TEXT NOT NULL UNIQUE,      -- another candidate key\n  phone TEXT NOT NULL UNIQUE,      -- and another\n  full_name TEXT NOT NULL\n);",
          explanation: {
            ar: "ثلاثة مفاتيح مرشحة، اخترنا الأثبت أساسيًا والباقي فريدًا.",
            en: "Three candidate keys; we chose the most stable as primary, others unique.",
          },
          expectedOutput: "Every candidate enforced, one chosen primary.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: وثّق كل المرشحين قيودًا",
            en: "Tip: enforce every candidate as a constraint",
          },
          body: {
            ar: "مفتاح مرشح غير مقيد بـUNIQUE مجرد أمنية؛ البيانات ستكسره عاجلًا.",
            en: "A candidate key not enforced by UNIQUE is a wish; data will break it soon.",
          },
        },
      },
      {
        title: {
          ar: "من التبعيات إلى رائحة التصميم السيئ",
          en: "From dependencies to bad-design smell",
        },
        paragraphs: {
          ar: [
            "كل تبعية يسارها ليس مفتاحًا في جدولها رائحة تكرار: حقيقة تتكرر مع كل صف يشارك اليسار نفسه. اسم تخصص الطبيب في جدول المواعيد يتكرر آلاف المرات ويتضارب عند إعادة تسمية.",
            "العلاج تفكيك الجدول على حدود التبعيات، وهو التطبيع في الدرس التالي. التبعيات خريطة التفكيك الدقيقة لا حدس الأسماء.",
          ],
          en: [
            "Every dependency whose left side is not a key in its table smells of duplication: a fact repeated for every row sharing that left side. Doctor specialty name in appointments repeats thousands of times and conflicts on rename.",
            "The cure is decomposing the table along dependency boundaries—normalization, next lesson. Dependencies are the precise decomposition map, not name intuition.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "appointments(id, doctor_id, doctor_name, specialty_name, starts_at)\n  id -> doctor_id, starts_at        (key dependency, healthy)\n  doctor_id -> doctor_name          (left not a key here: duplication)\n  doctor_id -> specialty_name       (transitive smell)\nFix: doctors(id, full_name, specialty_id), specialties(id, name)",
          explanation: {
            ar: "تبعيتان يسارهما ليس مفتاحًا تشيران لجدولين مفقودين.",
            en: "Two dependencies with non-key left sides point to missing tables.",
          },
          expectedOutput: "Move each fact to the table its determinant keys.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المحدد يملك الحقيقة",
            en: "Note: the determinant owns the fact",
          },
          body: {
            ar: "اسأل عن كل عمود: ما الذي يحدده؟ إجابتك هي الجدول الذي ينتمي إليه.",
            en: "Ask of every column: what determines it? Your answer is its home table.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: استنتاج تبعية من عينة صغيرة",
          en: "Mistake: inferring a dependency from a small sample",
        },
        body: {
          ar: "كل أطباء اليوم ذكور لا يعني أن التخصص يحدد الجنس؛ التبعية قاعدة عمل مؤكدة.",
          en: "All today's doctors being male does not mean specialty determines gender; a dependency is a confirmed business rule.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح فائق غير أصغري أساسيًا",
          en: "Mistake: non-minimal superkey as primary",
        },
        body: {
          ar: "مفتاح مركب زائد الأعمدة يعقّد كل إشارة إليه؛ اختر مرشحًا أصغريًا ثابتًا.",
          en: "A bloated composite key complicates every reference; choose a minimal stable candidate.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاهل تبعية متعدية لأنها مريحة",
          en: "Mistake: ignoring a transitive dependency for convenience",
        },
        body: {
          ar: "اسم التخصص في المواعيد مريح اليوم وكابوس إعادة تسمية غدًا؛ الراحة تُشترى بعرض أو ربط.",
          en: "Specialty name in appointments is convenient today and a rename nightmare tomorrow; buy convenience with a view or join.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احسب إغلاقًا ومفتاحًا",
          en: "Exercise: compute closure and key",
        },
        prompt: {
          ar: "علاقة R(A,B,C,D,E) بتبعيات A→B، B→C، C→D، (A,E)→C. احسب إغلاق {A} وإغلاق {A,E} وحدد مفتاحًا مرشحًا.",
          en: "Relation R(A,B,C,D,E) with A→B, B→C, C→D, (A,E)→C. Compute closures of {A} and {A,E} and identify a candidate key.",
        },
        requirements: {
          ar: ["إظهار خطوات الإضافة المتسلسلة."],
          en: ["Show chained addition steps."],
        },
        hint: {
          ar: "E لا يحددها شيء فهي في كل مفتاح.",
          en: "Nothing determines E, so it is in every key.",
        },
        solution: {
          language: "text",
          code: "{A}+ : A -> B -> C -> D  => {A,B,C,D} (missing E, not a key)\n{A,E}+ : A,E -> B,C,D     => {A,B,C,D,E} all attributes\nNeither {A} nor {E} alone completes => {A,E} is a candidate key.",
          explanation: {
            ar: "E في كل مفتاح لأن لا تبعية تنتجها.",
            en: "E is in every key since no dependency produces it.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: اكشف التبعيات في جدول طلبات",
          en: "Exercise: spot dependencies in an orders table",
        },
        prompt: {
          ar: "جدول orders(order_id, customer_id, customer_city, product_id, product_name, qty). اذكر التبعيات، المفتاح المرشح، والجزئية والمتعدية إن وجدت.",
          en: "Table orders(order_id, customer_id, customer_city, product_id, product_name, qty). State dependencies, candidate key, and any partial or transitive ones.",
        },
        requirements: {
          ar: ["تعليل كل تبعية بمعنى عمل."],
          en: ["Justify each dependency by business meaning."],
        },
        hint: {
          ar: "كمية منتج في طلب تخص الزوج معًا.",
          en: "Quantity of a product in an order belongs to the pair.",
        },
        solution: {
          language: "text",
          code: "(order_id, product_id) -> qty          candidate key\norder_id -> customer_id               partial (part of key)\ncustomer_id -> customer_city          transitive via customer\nproduct_id -> product_name            partial\nFix: orders, customers, products, order_items tables.",
          explanation: {
            ar: "أربع تبعيات ترسم أربعة جداول.",
            en: "Four dependencies draw four tables.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التبعية قاعدة عمل: اتفاق في اليسار يلزم اتفاقًا في اليمين.",
      "الإغلاق يحسب كل ما تحدده مجموعة ويكشف المفاتيح.",
      "المفتاح المرشح فائق أصغري، والأساسي اختيار منه.",
      "جزئية ومتعدية بصمتا تكرار يعالجه التطبيع.",
      "المحدد يملك الحقيقة ويحدد جدولها.",
    ],
    takeawaysEn: [
      "A dependency is a business rule: agreeing on the left forces agreement on the right.",
      "Closure computes all a set determines and reveals keys.",
      "A candidate key is a minimal superkey; primary is a choice among them.",
      "Partial and transitive dependencies are duplication fingerprints normalization cures.",
      "The determinant owns the fact and decides its table.",
    ],
    glossary: [
      {
        term: "Functional dependency",
        definition: {
          ar: "تبعية وظيفية: يسار يحدد يمينًا حتمًا.",
          en: "Left side deterministically decides right side.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "إغلاق: كل ما تحدده مجموعة عبر التبعيات.",
          en: "Everything a set determines via dependencies.",
        },
      },
      {
        term: "Candidate key",
        definition: {
          ar: "مفتاح مرشح: فائق أصغري يعرّف كل صف.",
          en: "Minimal superkey identifying every row.",
        },
      },
      {
        term: "Partial dependency",
        definition: {
          ar: "تبعية جزئية على جزء من مفتاح مركب.",
          en: "Dependency on part of a composite key.",
        },
      },
      {
        term: "Transitive dependency",
        definition: {
          ar: "تبعية متعدية عبر وسيط غير مفتاح.",
          en: "Dependency arriving via a non-key intermediary.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: candidate keys enforced\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY,\n  email TEXT NOT NULL UNIQUE,\n  phone TEXT NOT NULL UNIQUE,\n  full_name TEXT NOT NULL\n);\nINSERT INTO patients VALUES (1,'lina@example.com','+201001112233','Lina Haddad');\nSELECT id, full_name FROM patients WHERE email='lina@example.com';",
    quiz: [
      {
        questionAr: "تبعيات A→B وB→C. إغلاق {A} هو؟",
        questionEn: "Dependencies A→B and B→C. Closure of {A} is?",
        optionsAr: ["{A} فقط", "{A,B,C}", "{A,C} دون B", "كل العلاقة دائمًا"],
        optionsEn: [
          "{A} only",
          "{A,B,C}",
          "{A,C} without B",
          "Always the whole relation",
        ],
        answer: 1,
        explanationAr: "التسلسل يضيف B ثم C عبر B.",
        explanationEn: "Chaining adds B then C through B.",
      },
      {
        questionAr: "مجموعة إغلاقها كل الأعمدة وجزئية منها تكفي أيضًا. تصنيفها؟",
        questionEn:
          "A set whose closure is all columns, and a subset also suffices. Classification?",
        optionsAr: [
          "مفتاح مرشح",
          "خاصية أولية",
          "مفتاح فائق لا مرشح لعدم الأصغرية",
          "تبعية جزئية",
        ],
        optionsEn: [
          "Candidate key",
          "Prime attribute",
          "Superkey but not candidate, lacking minimality",
          "Partial dependency",
        ],
        answer: 2,
        explanationAr: "المرشح أصغري؛ وجود جزئية كافية ينفيه.",
        explanationEn:
          "Candidate is minimal; a sufficient subset disqualifies it.",
      },
      {
        questionAr:
          "موعد يحدد طبيبًا وطبيب يحدد تخصصه واسم التخصص في جدول المواعيد. المشكلة؟",
        questionEn:
          "Appointment determines doctor, doctor determines specialty, specialty name sits in appointments. Problem?",
        optionsAr: [
          "مفتاح مركب",
          "خاصية مشتقة",
          "لا مشكلة",
          "تبعية متعدية تكرر اسم التخصص",
        ],
        optionsEn: [
          "Composite key",
          "Derived attribute",
          "No problem",
          "Transitive dependency repeating specialty name",
        ],
        answer: 3,
        explanationAr: "الحقيقة تخص الطبيب وتخصصه لا الموعد.",
        explanationEn:
          "The fact belongs to doctor and specialty, not the appointment.",
      },
      {
        questionAr: "كل مرضى عينة اليوم من مدينة واحدة. هل المدينة تبعية لشيء؟",
        questionEn:
          "All patients in today's sample share one city. Is city dependent on something?",
        optionsAr: [
          "لا؛ التبعية قاعدة عمل لا صدفة عينة",
          "نعم دائمًا",
          "نعم إن كبرت العينة قليلًا",
          "المدينة مفتاح",
        ],
        optionsEn: [
          "No; a dependency is a business rule, not sample coincidence",
          "Yes always",
          "Yes if sample grows a bit",
          "City is a key",
        ],
        answer: 0,
        explanationAr: "غدًا يأتي مريض من مدينة أخرى فينهار الاستنتاج.",
        explanationEn:
          "Tomorrow a patient from another city collapses the inference.",
      },
    ],
  },
  {
    slug: "normalization-1nf-bcnf",
    titleAr:
      "التطبيع (Normalization): من الصورة الأولى (1NF) إلى بويس-كود (BCNF) وتفكيك بلا فقدان (Lossless Decomposition)",
    titleEn: "Normalization: from 1NF to BCNF and lossless decomposition",
    summaryAr:
      "علاج شذوذ الإدخال والتحديث والحذف بتفكيك الجداول على حدود التبعيات: 1NF ذرية، 2NF بلا جزئية، 3NF بلا متعدية، BCNF كل محدد مفتاح. مع فحص التفكيك بلا فقدان وحفظ التبعيات، وإزالة تطبيع مدروسة عند الحاجة.",
    summaryEn:
      "Curing insertion, update, and deletion anomalies by decomposing tables along dependency boundaries: 1NF atomicity, 2NF no partial, 3NF no transitive, BCNF every determinant a key. With lossless-join and dependency-preservation checks, and deliberate denormalization when needed.",
    duration: "70 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-constraints.html",
    prerequisitesAr: [
      "التبعيات الوظيفية والإغلاق والمفاتيح المرشحة.",
      "مخطط العيادة وجداوله.",
    ],
    prerequisitesEn: [
      "Functional dependencies, closure, candidate keys.",
      "Clinic schema and tables.",
    ],
    objectivesAr: [
      "تشخيص شذوذ الإدخال والتحديث والحذف في جدول مكرر.",
      "تطبيق 1NF و2NF و3NF وBCNF بفحص تبعيات صريح.",
      "تفكيك جدول عيادة مكرر إلى مخطط سليم.",
      "فحص التفكيك بلا فقدان وحفظ التبعيات.",
      "تقرير إزالة تطبيع مدروسة بكلفة وقياس.",
    ],
    objectivesEn: [
      "Diagnose insertion, update, and deletion anomalies in a duplicated table.",
      "Apply 1NF, 2NF, 3NF, and BCNF with explicit dependency checks.",
      "Decompose a duplicated clinic table into a sound schema.",
      "Check lossless join and dependency preservation.",
      "Decide deliberate denormalization with cost and measurement.",
    ],
    explanationAr: [
      "جدول واحد عملاق للمواعيد يحمل اسم المريض وهاتفه واسم الطبيب وتخصصه يولّد ثلاث شذوذات (Anomalies): إدخال طبيب جديد بلا موعد مستحيل، وتحديث هاتف مريض يطارد صفوفًا كثيرة، وحذف آخر موعد لطبيب يمحو الطبيب نفسه. التطبيع (Normalization) تفكيك منهجي يزيلها بنقل كل حقيقة لجدول محددها.",
      "الصورة الأولى 1NF: قيم ذرية (Atomic) بلا قوائم داخل عمود وبلا مجموعات مكررة. الثانية 2NF: في 1NF ولا تبعية جزئية على جزء من مفتاح مركب. الثالثة 3NF: في 2NF ولا تبعية متعدية لخاصية غير أولية عبر غير مفتاح. بويس-كود BCNF أشد: كل محدد (Determinant) مفتاح مرشح، بلا استثناء.",
      "التفكيك الجيد شرطان: بلا فقدان (Lossless Join) أي إعادة الربط تعيد الأصل تمامًا بلا صفوف وهمية، وحفظ التبعيات (Dependency Preservation) أي فحص كل تبعية داخل جدول واحد دون ربط. BCNF قد يضحي بحفظ تبعية أحيانًا، و3NF يضمن الاثنين معًا غالبًا فهو هدف عملي شائع.",
      "إزالة التطبيع (Denormalization) نسخ محسوب لسرعة قراءة مثبتة بالقياس: اسم المريض على فاتورة مطبوعة تاريخيًا صحيح لأنه لقطة وقت الإصدار لا حقيقة حية. القاعدة: طبّع أولًا، وقس، ثم انسخ بوعي مع خطة اتساق موثقة.",
    ],
    explanationEn: [
      "One giant appointments table carrying patient name and phone, doctor name and specialty breeds three anomalies: inserting a new doctor with no appointment is impossible, updating a patient phone chases many rows, deleting a doctor's last appointment erases the doctor. Normalization is systematic decomposition removing them by moving each fact to its determinant's table.",
      "First normal form 1NF: atomic values, no lists in a column, no repeating groups. Second 2NF: in 1NF with no partial dependency on part of a composite key. Third 3NF: in 2NF with no transitive dependency of a non-prime attribute via a non-key. Boyce-Codd BCNF is stricter: every determinant is a candidate key, no exceptions.",
      "Good decomposition has two conditions: lossless join—rejoining restores the original exactly with no spurious rows—and dependency preservation—each dependency checkable within one table without joining. BCNF may sacrifice preservation sometimes; 3NF usually guarantees both, making it a common practical target.",
      "Denormalization is calculated copying for measured read speed: patient name on a printed invoice is historically correct as an issue-time snapshot, not a living fact. The rule: normalize first, measure, then copy deliberately with a documented consistency plan.",
    ],
    sections: [
      {
        title: {
          ar: "تفكيك جدول المواعيد العملاق",
          en: "Decomposing the giant appointments table",
        },
        paragraphs: {
          ar: [
            "الأصل: appointments(id, patient_name, patient_phone, doctor_name, specialty_name, starts_at) بتبعيات: id يحدد الكل، وpatient_name يحدد الهاتف تقريبًا، وdoctor_name يحدد التخصص. الشذوذات الثلاثة ظاهرة فورًا.",
            "التفكيك: patients وspecialties وdoctors وappointments بالمفاتيح فقط. كل حقيقة في بيتها، وكل تبعية يسارها مفتاح جدولها: BCNF محققة.",
          ],
          en: [
            "Original: appointments(id, patient_name, patient_phone, doctor_name, specialty_name, starts_at) with id determining all, patient identity determining phone, doctor determining specialty. All three anomalies are immediately visible.",
            "Decomposition: patients, specialties, doctors, and appointments with keys only. Each fact at home, each dependency's left side a key of its table: BCNF achieved.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE specialties (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE doctors (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id));\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE);\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  starts_at TEXT NOT NULL);",
          explanation: {
            ar: "أربعة جداول مطبعة بدل عملاق واحد مكرر.",
            en: "Four normalized tables instead of one duplicated giant.",
          },
          expectedOutput: "Each fact stored exactly once.",
        },
        table: {
          title: {
            ar: "قرار: الصورة وشرطها",
            en: "Decision: normal form and its condition",
          },
          headers: {
            ar: ["الصورة", "الشرط", "يزيل"],
            en: ["Form", "Condition", "Removes"],
          },
          rows: [
            {
              cellsAr: ["1NF", "قيم ذرية بلا قوائم", "مجموعات مكررة"],
              cellsEn: ["1NF", "Atomic values, no lists", "Repeating groups"],
            },
            {
              cellsAr: ["2NF", "لا تبعية جزئية", "تكرار جزء المفتاح"],
              cellsEn: [
                "2NF",
                "No partial dependency",
                "Part-of-key duplication",
              ],
            },
            {
              cellsAr: ["3NF", "لا تبعية متعدية", "تكرار عبر وسيط"],
              cellsEn: [
                "3NF",
                "No transitive dependency",
                "Via-intermediary duplication",
              ],
            },
            {
              cellsAr: [
                "BCNF",
                "كل محدد مفتاح مرشح",
                "شذوذ المحددات غير المفاتيح",
              ],
              cellsEn: [
                "BCNF",
                "Every determinant a candidate key",
                "Non-key determinant anomalies",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: افحص التبعيات لا أسماء الأعمدة",
            en: "Tip: check dependencies, not column names",
          },
          body: {
            ar: "جدول يبدو نظيفًا قد يخفي تبعية متعدية؛ قائمة التبعيات هي الحكم.",
            en: "A clean-looking table may hide a transitive dependency; the dependency list is the judge.",
          },
        },
      },
      {
        title: {
          ar: "بلا فقدان وحفظ تبعيات",
          en: "Lossless join and dependency preservation",
        },
        paragraphs: {
          ar: [
            "تفكيك على تبعية X → Y إلى جدولين يشتركان في X يكون بلا فقدان إذا كان X مفتاحًا في أحدهما. تفكيك عشوائي قد يولّد صفوفًا وهمية عند إعادة الربط: مواعيد لمرضى لم يحجزوها.",
            "حفظ التبعيات يعني قيدًا يُفحص محليًا: قاعدة «طبيب واحد لكل غرفة في وقت» إن توزعت أعمدتها على جداول صار فحصها ربطًا مكلفًا أو محفزًا. وازن BCNF الصارمة مع قابلية الفرض العملية.",
          ],
          en: [
            "Decomposing on dependency X → Y into two tables sharing X is lossless if X is a key in one of them. Random decomposition can generate spurious rows on rejoin: appointments for patients who never booked them.",
            "Dependency preservation means a locally checkable constraint: 'one doctor per room per time' spread across tables becomes an expensive join check or trigger. Balance strict BCNF with practical enforceability.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Lossless check: rejoin must restore exactly the original count\nSELECT COUNT(*) FROM appointments a\nJOIN patients p ON p.id = a.patient_id\nJOIN doctors d ON d.id = a.doctor_id;\n-- equals COUNT(*) FROM appointments when decomposition is lossless",
          explanation: {
            ar: "إعادة الربط بعدد الصفوف نفسه دليل بلا فقدان عملي.",
            en: "Rejoining with the same row count is practical lossless evidence.",
          },
          expectedOutput: "Same count: no spurious rows, none lost.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: تفكيك بلا فحص فقدان",
            en: "Warning: decomposition without lossless check",
          },
          body: {
            ar: "جداول أصغر ليست هدفًا بذاتها؛ تفكيك يولّد صفوفًا وهمية أسوأ من التكرار الأصلي.",
            en: "Smaller tables are not a goal in themselves; decomposition generating spurious rows is worse than the original duplication.",
          },
        },
      },
      {
        title: {
          ar: "إزالة تطبيع مدروسة ولقطات تاريخية",
          en: "Deliberate denormalization and historical snapshots",
        },
        paragraphs: {
          ar: [
            "سعر الدواء على بند وصفة أو فاتورة لقطة وقت الإصدار: تغيير سعر اليوم لا يجب أن يعيد كتابة فواتير الأمس. هذا ليس تكرارًا فاسدًا بل حقيقة تاريخية مختلفة المعنى.",
            "نسخ اسم المريض في جدول تقارير سريع قد يبرر بقياس أداء وخطة تحديث، لكنه دين اتساق موثق لا عادة تصميم. طبّع، قس، ثم قرر.",
          ],
          en: [
            "Drug price on a prescription or invoice line is an issue-time snapshot: today's price change must not rewrite yesterday's invoices. This is not corrupt duplication but a historical fact with different meaning.",
            "Copying patient name into a fast report table may be justified by performance measurement and an update plan, but it is documented consistency debt, not a design habit. Normalize, measure, then decide.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE invoice_lines (\n  invoice_id INTEGER NOT NULL, line_no INTEGER NOT NULL,\n  description TEXT NOT NULL,\n  unit_price_at_issue REAL NOT NULL,  -- historical snapshot, not a copy\n  PRIMARY KEY (invoice_id, line_no));",
          explanation: {
            ar: "سعر وقت الإصدار حقيقة تاريخية لا تكرار حي.",
            en: "Issue-time price is a historical fact, not living duplication.",
          },
          expectedOutput: "Past invoices immune to today's price changes.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: اللقطة تختلف عن النسخ",
            en: "Note: snapshot differs from copying",
          },
          body: {
            ar: "اسأل: لو تغير الأصل غدًا، هل يجب أن يتغير هذا؟ نعم يعني نسخًا، لا يعني لقطة.",
            en: "Ask: if the source changes tomorrow, should this change? Yes means copy; no means snapshot.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تطبيع حتى تجزئة كل عمود جدولًا",
          en: "Mistake: normalizing every column into its own table",
        },
        body: {
          ar: "التفكيك على حدود التبعيات لا على عدد الأعمدة؛ تجزئة زائدة تقتل الاستعلامات بلا مكسب سلامة.",
          en: "Decompose on dependency boundaries, not column count; over-splitting kills queries with no integrity gain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إزالة تطبيع قبل القياس",
          en: "Mistake: denormalizing before measuring",
        },
        body: {
          ar: "نسخ «للسرعة» بلا قياس يراكم دين اتساق مقابل مكسب وهمي غالبًا تحله فهارس.",
          en: "Copying 'for speed' unmeasured accumulates consistency debt for illusory gain indexes usually solve.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف لقطات تاريخية باسم التطبيع",
          en: "Mistake: deleting historical snapshots in normalization's name",
        },
        body: {
          ar: "سعر وقت الإصدار واسم وقت الطباعة حقائق تاريخية؛ حذفها يفقد الماضي.",
          en: "Issue-time price and print-time name are historical facts; deleting them loses the past.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طبّع جدول تسجيل مقررات",
          en: "Exercise: normalize a course enrollment table",
        },
        prompt: {
          ar: "جدول enrollments(student_id, student_name, course_id, course_title, instructor, grade) بتبعيات واضحة. فككه حتى BCNF واذكر مفتاح كل جدول.",
          en: "Table enrollments(student_id, student_name, course_id, course_title, instructor, grade) with obvious dependencies. Decompose to BCNF stating each table's key.",
        },
        requirements: {
          ar: ["تحديد الجزئية والمتعدية قبل التفكيك."],
          en: ["Identify partial and transitive before decomposing."],
        },
        hint: {
          ar: "الدرجة تخص الزوج، والعنوان يخص المقرر.",
          en: "Grade belongs to the pair, title to the course.",
        },
        solution: {
          language: "text",
          code: "students(student_id PK, student_name)\ncourses(course_id PK, course_title, instructor)\nenrollments(student_id, course_id, grade) PK(student_id, course_id)\nPartial: student/course facts on part of composite key. No transitive left.",
          explanation: {
            ar: "ثلاثة جداول كل محدد فيها مفتاح.",
            en: "Three tables, every determinant a key.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: شخّص ثلاث شذوذات",
          en: "Exercise: diagnose three anomalies",
        },
        prompt: {
          ar: "في جدول مواعيد عملاق يحمل بيانات مريض وطبيب وتخصص، اكتب مثالًا ملموسًا لشذوذ إدخال وتحديث وحذف.",
          en: "In a giant appointments table carrying patient, doctor, and specialty data, write a concrete example of insertion, update, and deletion anomaly.",
        },
        requirements: {
          ar: ["مثال لكل شذوذ بصفوف محددة."],
          en: ["One example per anomaly with specific rows."],
        },
        hint: {
          ar: "طبيب جديد بلا موعد، هاتف مريض، آخر موعد.",
          en: "New doctor without appointment, patient phone, last appointment.",
        },
        solution: {
          language: "text",
          code: "Insert: new doctor cannot exist before first appointment row.\nUpdate: patient phone repeated in 12 appointments; miss one -> conflict.\nDelete: cancelling a doctor's only appointment erases the doctor.",
          explanation: {
            ar: "ثلاث شذوذات من تكرار واحد الجذر.",
            en: "Three anomalies from one duplication root.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الشذوذات الثلاثة أعراض تكرار الحقيقة خارج بيت محددها.",
      "1NF ذرية، 2NF بلا جزئية، 3NF بلا متعدية، BCNF كل محدد مفتاح.",
      "تفكيك جيد بلا فقدان ويحفظ التبعيات قدر الإمكان.",
      "اللقطة التاريخية ليست تكرارًا فاسدًا.",
      "طبّع أولًا وقس ثم انسخ بوعي موثق.",
    ],
    takeawaysEn: [
      "Three anomalies symptomize facts stored outside their determinant's home.",
      "1NF atomic, 2NF no partial, 3NF no transitive, BCNF every determinant a key.",
      "Good decomposition is lossless and preserves dependencies as far as possible.",
      "A historical snapshot is not corrupt duplication.",
      "Normalize first, measure, then copy deliberately and documented.",
    ],
    glossary: [
      {
        term: "Anomaly",
        definition: {
          ar: "شذوذ إدخال أو تحديث أو حذف من التكرار.",
          en: "Insertion, update, or deletion problem from duplication.",
        },
      },
      {
        term: "BCNF",
        definition: {
          ar: "بويس-كود: كل محدد مفتاح مرشح.",
          en: "Every determinant is a candidate key.",
        },
      },
      {
        term: "Lossless join",
        definition: {
          ar: "تفكيك بلا فقدان يعيد الأصل عند الربط.",
          en: "Decomposition restoring the original on rejoin.",
        },
      },
      {
        term: "Denormalization",
        definition: {
          ar: "إزالة تطبيع: نسخ محسوب لسرعة مقاسة.",
          en: "Calculated copying for measured speed.",
        },
      },
      {
        term: "Atomic value",
        definition: {
          ar: "قيمة ذرية لا قائمة داخل عمود.",
          en: "A single value, no list in a column.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: normalized clinic\nCREATE TABLE specialties (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE doctors (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id));\nCREATE TABLE patients (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  phone TEXT NOT NULL UNIQUE);\nCREATE TABLE appointments (id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id), starts_at TEXT NOT NULL);\nINSERT INTO specialties VALUES (1,'Cardiology');\nINSERT INTO doctors VALUES (7,'Dr. Sara Nabil',1);\nINSERT INTO patients VALUES (1,'Lina Haddad','+201001112233');\nINSERT INTO appointments VALUES (501,1,7,'2027-01-10 09:00');\nSELECT p.full_name, d.full_name, s.name FROM appointments a\nJOIN patients p ON p.id=a.patient_id JOIN doctors d ON d.id=a.doctor_id\nJOIN specialties s ON s.id=d.specialty_id;",
    quiz: [
      {
        questionAr: "لا تستطيع إدخال طبيب جديد قبل أول موعد له. الشذوذ؟",
        questionEn:
          "You cannot insert a new doctor before their first appointment. Anomaly?",
        optionsAr: [
          "شذوذ حذف",
          "مشكلة فهرس",
          "شذوذ إدخال من تخزين الطبيب داخل المواعيد",
          "مشكلة ترتيب",
        ],
        optionsEn: [
          "Deletion anomaly",
          "Index problem",
          "Insertion anomaly from storing doctor inside appointments",
          "Ordering problem",
        ],
        answer: 2,
        explanationAr: "الكيان المحبوس داخل جدول غيره لا يولد مستقلًا.",
        explanationEn:
          "An entity trapped inside another's table cannot be born independently.",
      },
      {
        questionAr: "جدول بمفتاح مركب وعمود يعتمد على جزء منه فقط. يخالف؟",
        questionEn:
          "Composite-key table with a column depending on only part of the key. Violates?",
        optionsAr: [
          "1NF فقط",
          "BCNF فقط دون غيرها",
          "لا شيء",
          "2NF تبعية جزئية",
        ],
        optionsEn: [
          "Only 1NF",
          "Only BCNF, nothing else",
          "Nothing",
          "2NF: partial dependency",
        ],
        answer: 3,
        explanationAr: "الاعتماد على جزء المفتاح هو تعريف مخالفة 2NF.",
        explanationEn: "Depending on part of the key defines a 2NF violation.",
      },
      {
        questionAr: "كل محدد في الجدول مفتاح مرشح. الصورة المحققة؟",
        questionEn:
          "Every determinant in the table is a candidate key. Form achieved?",
        optionsAr: ["BCNF", "1NF فقط", "لا صورة", "إزالة تطبيع"],
        optionsEn: ["BCNF", "Only 1NF", "No normal form", "Denormalization"],
        answer: 0,
        explanationAr: "هذا تعريف بويس-كود حرفيًا.",
        explanationEn: "This is Boyce-Codd's definition verbatim.",
      },
      {
        questionAr: "سعر دواء على فاتورة صادرة العام الماضي. الاحتفاظ به؟",
        questionEn: "Drug price on an invoice issued last year. Keeping it is?",
        optionsAr: [
          "مخالفة 3NF دائمًا",
          "لقطة تاريخية صحيحة لا تكرار فاسد",
          "شذوذ حذف",
          "خطأ يجب حذفه",
        ],
        optionsEn: [
          "Always a 3NF violation",
          "A correct historical snapshot, not corrupt duplication",
          "Deletion anomaly",
          "An error to delete",
        ],
        answer: 1,
        explanationAr: "تغير سعر اليوم لا يعيد كتابة فواتير الأمس.",
        explanationEn:
          "Today's price change must not rewrite yesterday's invoices.",
      },
    ],
  },
];
