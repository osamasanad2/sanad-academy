import type { CourseLesson } from "@/data/course-types";

export const databaseUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "why-databases-dbms-architecture",
    titleAr:
      "لماذا قواعد البيانات (Databases)؟ من الملفات (Files) إلى نظام إدارة قواعد البيانات (DBMS) ومعماريته",
    titleEn: "Why databases? From files to a DBMS and its architecture",
    summaryAr:
      "تبدأ الرحلة من مشكلة عملية: عيادة تحفظ الحجوزات في ملفات وجداول متفرقة فتتكرر البيانات وتتضارب. نفهم ما تضيفه قاعدة البيانات ونظام إدارتها (DBMS): سلامة وتزامن وأمن واسترجاع واستقلال بيانات، ونقرأ معمارية المستويات الثلاثة، ونبني أول جدول عيادة يرافقنا طوال الكورس.",
    summaryEn:
      "The journey starts from a practical problem: a clinic keeps appointments in scattered files and spreadsheets, so data duplicates and conflicts. We learn what a database and its management system (DBMS) add—integrity, concurrency, security, recovery, and data independence—read the three-level architecture, and build the first clinic table that accompanies us throughout.",
    duration: "60 دقيقة",
    source: "https://www.postgresql.org/docs/current/tutorial.html",
    prerequisitesAr: [
      "معرفة أساسية بجداول البيانات (Spreadsheets) والصفوف والأعمدة.",
      "لا خبرة سابقة بأنظمة قواعد البيانات مطلوبة؛ أمثلة SQL بسيطة وتُشرح عند ظهورها.",
    ],
    prerequisitesEn: [
      "Basic familiarity with spreadsheets, rows, and columns.",
      "No prior database-system experience required; SQL examples are simple and explained as they appear.",
    ],
    objectivesAr: [
      "تفسير مشكلات الملفات: التكرار والتضارب وضعف التزامن والأمن.",
      "تعريف قاعدة البيانات ونظام إدارتها (DBMS) والفرق بينهما.",
      "شرح معمارية المستويات الثلاثة: خارجي ومفاهيمي وداخلي.",
      "التمييز بين استقلال البيانات المنطقي والفيزيائي.",
      "إنشاء أول جدول مرضى بقيود سلامة أساسية.",
    ],
    objectivesEn: [
      "Explain file problems: duplication, inconsistency, weak concurrency and security.",
      "Define a database and a DBMS and distinguish them.",
      "Explain the three-level architecture: external, conceptual, internal.",
      "Distinguish logical from physical data independence.",
      "Create a first patients table with basic integrity constraints.",
    ],
    explanationAr: [
      "حين تحفظ عيادة الحجوزات في ملف لكل طبيب وجدول للفواتير وآخر للمرضى، يظهر رقم هاتف المريض في أماكن كثيرة. غيّره في مكان وانسَ آخر فيصبح لديك حقيقتان متضاربتان. هذه هي مشكلة التكرار (Redundancy) والتضارب (Inconsistency) التي وُلدت قواعد البيانات لحلها: حقيقة واحدة في مكان واحد يشار إليها ولا تُنسخ.",
      "قاعدة البيانات (Database) مجموعة بيانات مترابطة منظمة، أما نظام إدارة قواعد البيانات (Database Management System — DBMS) فهو البرنامج الذي يديرها: يفرض القيود، ينظم وصول مستخدمين متزامنين (Concurrency)، يتحكم بالصلاحيات، ويسترجع البيانات بعد عطل. PostgreSQL وSQLite وMySQL أنظمة إدارة؛ ملف بياناتك نفسه هو القاعدة.",
      "معمارية المستويات الثلاثة (Three-Schema Architecture) تفصل ما يراه كل مستخدم (المستوى الخارجي External) عن المعنى الكامل للبيانات (المفاهيمي Conceptual) عن طريقة التخزين على القرص (الداخلي Internal). بهذا الفصل تستطيع تغيير التخزين أو إضافة فهرس دون كسر التطبيقات، وهو استقلال البيانات الفيزيائي (Physical Data Independence)، وتعديل المخطط دون كسر كل العروض وهو الاستقلال المنطقي (Logical).",
      "مثالنا المرافق نظام عيادة وحجوزات: مرضى وأطباء وتخصصات ومواعيد ووصفات وفواتير. كل درس يضيف طبقة فهم فوقه: نمذجة ثم تطبيع ثم فهارس ثم معاملات ثم أمن وتوزيع، حتى مشروع ختامي يبنيه كاملًا. ابدأ دائمًا من سؤال العمل: ما الحقائق التي يجب ألا تتضارب أبدًا؟",
    ],
    explanationEn: [
      "When a clinic keeps appointments in a file per doctor, a spreadsheet for invoices, and another for patients, a phone number appears in many places. Change it in one and forget another and you have two conflicting truths. This duplication (redundancy) and inconsistency is what databases were born to solve: one fact in one place, referenced rather than copied.",
      "A database is an organized collection of related data, while a database management system (DBMS) is the software managing it: enforcing constraints, coordinating concurrent users, controlling permissions, and recovering after failures. PostgreSQL, SQLite, and MySQL are management systems; your data file itself is the database.",
      "The three-schema architecture separates what each user sees (external level) from the full meaning of the data (conceptual) and from how it is stored on disk (internal). With this separation you can change storage or add an index without breaking applications—physical data independence—and evolve the schema without breaking every view—logical independence.",
      "Our running example is a clinic appointment system: patients, doctors, specialties, appointments, prescriptions, and invoices. Each lesson adds a layer over it—modeling, normalization, indexes, transactions, security, distribution—until a capstone builds it fully. Always start from the business question: which facts must never contradict each other?",
    ],
    sections: [
        {
          "title": {
            "ar": "من الصفر بلا خلفية 1: ما قواعد البيانات؟",
            "en": "From zero, no background 1: what is قواعد البيانات?"
          },
          "paragraphs": {
            "ar": [
              "كيف تُنظّم البيانات وتُحفظ بأمان بدل ملفات متناثرة، من الصفر.",
              "هذا الكورس مصمم لمن يبدأ من الصفر بلا أي خلفية سابقة: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي، وكل خطوة تُنفّذ أمامك قبل الانتقال لما بعدها. إذا شعرت أن مصطلحًا مرّ دون شرح فهذا خلل نصلحه، لا نقص فيك."
            ],
            "en": [
              "This course starts from zero with no prior background: every new term is explained simply at first use, and each step is done in front of you before moving on."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 2: تجهيز أدوات قواعد البيانات خطوة بخطوة",
            "en": "From zero 2: set up قواعد البيانات tools step by step"
          },
          "paragraphs": {
            "ar": [
              "لا تثبيت للبدء؛ أمثلة جداول بسيطة تكفي أولًا.",
              "المحرر (Editor) برنامج كتابة الكود وأشهره VS Code من code.visualstudio.com: يلوّن وينبّه ويكمل. الطرفية (Terminal) نافذة كتابة الأوامر النصية. أنشئ مجلدًا خاصًا بتمارين هذا الكورس وافتحه في المحرر من أول يوم."
            ],
            "en": [
              "VS Code is the usual editor; the terminal is where you type commands. Create a folder for this course's exercises and open it in the editor from day one."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 3: أول نجاح عملي في قواعد البيانات",
            "en": "From zero 3: your first practical success in قواعد البيانات"
          },
          "paragraphs": {
            "ar": [
              "صمّم جدول طلاب على ورقة: أعمدة للاسم والعمر والصف؛ هذا أول تصميم قاعدة بيانات.",
              "لا تنتقل للدرس التالي قبل تنفيذ هذه الخطوة بنفسك ورؤية النتيجة بعينك؛ النجاح الصغير الأول هو وقود الاستمرار، والجامعات تبدأ به دائمًا قبل النظريات."
            ],
            "en": [
              "Do this step yourself and see the result before moving on; the first small success fuels everything after."
            ]
          }
        },
        {
          "title": {
            "ar": "من الصفر بلا خلفية 4: خريطة الترتيب حتى المتقدم",
            "en": "From zero 4: the order through to advanced"
          },
          "paragraphs": {
            "ar": [
              "الترتيب المنطقي الذي يتبعه هذا الكورس: المفاهيم والجداول ثم SQL ثم العلاقات والتطبيع ومعالجة الأخطاء ثم الأداء المتقدم. وستجد هياكل البيانات (Data Structures: طرق تنظيم البيانات) ومعالجة الأخطاء (Error Handling: التعامل الآمن مع ما يفشل) في موضعهما الطبيعي قبل الموضوعات المتقدمة، لأن المتقدم يُبنى على الأساسي لا قبله."
            ],
            "en": [
              "The course follows a logical order from basics through data structures and error handling to advanced topics, because advanced builds on basics."
            ]
          }
        },
      {
        title: {
          ar: "مشكلة الملفات في عيادة حقيقية",
          en: "The file problem in a real clinic",
        },
        paragraphs: {
          ar: [
            "ثلاثة ملفات تحمل هاتف المريض نفسه بثلاث قيم مختلفة بعد تحديث جزئي. لا يوجد مكان يقول أيها الصحيح، ولا قيد يمنع حجز موعدين للطبيب في الوقت نفسه، وموظفان يعدلان الملف ذاته فيضيع تعديل أحدهما.",
            "نظام الإدارة يحلها بأربع خدمات: قيود سلامة (Integrity Constraints) ترفض البيانات الفاسدة، تحكم بالتزامن (Concurrency Control) ينظم الكتابة المتزامنة، صلاحيات (Access Control) تحدد من يرى ماذا، واسترجاع (Recovery) يعيد الحالة الصحيحة بعد عطل.",
          ],
          en: [
            "Three files carry the same patient phone with three different values after a partial update. Nothing says which is correct, no constraint stops double-booking a doctor, and two staff editing the same file lose one edit.",
            "A DBMS solves this with four services: integrity constraints rejecting corrupt data, concurrency control coordinating simultaneous writes, access control deciding who sees what, and recovery restoring a correct state after failure.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE patients (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  phone TEXT NOT NULL UNIQUE,\n  birth_date TEXT\n);\nINSERT INTO patients VALUES (1, 'Lina Haddad', '+201001112233', '1994-05-12');\nSELECT id, full_name, phone FROM patients;",
          explanation: {
            ar: "جدول واحد مرجعي للمرضى: الهاتف فريد والاسم إلزامي بقيدين.",
            en: "One authoritative patients table: unique phone and required name via constraints.",
          },
          expectedOutput: "1|Lina Haddad|+201001112233",
        },
        table: {
          title: {
            ar: "قرار: ملفات أم نظام إدارة؟",
            en: "Decision: files or a DBMS?",
          },
          headers: {
            ar: ["الوضع", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة شخصية صغيرة لمستخدم واحد",
                "ملف أو جدول بسيط",
                "لا تزامن ولا قيود معقدة",
              ],
              cellsEn: [
                "Small personal list, one user",
                "File or simple spreadsheet",
                "No concurrency or complex constraints",
              ],
            },
            {
              cellsAr: [
                "حجوزات عيادة بعدة موظفين",
                "نظام إدارة قواعد بيانات",
                "تزامن وقيود وصلاحيات واسترجاع",
              ],
              cellsEn: [
                "Clinic bookings, several staff",
                "DBMS",
                "Concurrency, constraints, permissions, recovery",
              ],
            },
            {
              cellsAr: [
                "إعدادات تطبيق ثابتة",
                "ملف إعدادات",
                "تتغير نادرًا وتُقرأ كاملة",
              ],
              cellsEn: [
                "Static app settings",
                "Config file",
                "Rarely changes, read whole",
              ],
            },
            {
              cellsAr: [
                "بيانات مالية لا تقبل الضياع",
                "نظام إدارة بمعاملات",
                "ذرية واسترجاع مضمونان",
              ],
              cellsEn: [
                "Financial data that must not be lost",
                "DBMS with transactions",
                "Guaranteed atomicity and recovery",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: القاعدة ليست الجدول",
            en: "Note: the database is not the table",
          },
          body: {
            ar: "الجدول جزء من القاعدة؛ القاعدة تشمل الجداول والعلاقات والقيود والفهارس والصلاحيات معًا.",
            en: "A table is part of the database; the database includes tables, relations, constraints, indexes, and permissions together.",
          },
        },
      },
      {
        title: {
          ar: "المستويات الثلاثة بمثال العيادة",
          en: "The three levels in the clinic",
        },
        paragraphs: {
          ar: [
            "المستوى الخارجي: الاستقبال يرى اسم المريض ومواعيده فقط، والمحاسب يرى الفواتير، والطبيب يرى ملاحظاته الطبية. عروض (Views) مختلفة فوق بيانات واحدة، كلٌّ بأقل قدر لازم.",
            "المستوى المفاهيمي يصف الكيانات وعلاقاتها وقيودها مرة واحدة، والداخلي يقرر الصفحات والفهارس والضغط. تغيير الداخلي لتحسين الأداء لا يغير ما يراه التطبيق.",
          ],
          en: [
            "External level: reception sees patient names and appointments, accounting sees invoices, doctors see clinical notes. Different views over one dataset, each with the minimum necessary.",
            "The conceptual level describes entities, relations, and constraints once; the internal level decides pages, indexes, and compression. Changing the internal level for performance does not change what applications see.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE VIEW reception_patients AS\nSELECT id, full_name, phone FROM patients;\nSELECT * FROM reception_patients;",
          explanation: {
            ar: "عرض خارجي للاستقبال يخفي تاريخ الميلاد عن أعين لا تحتاجه.",
            en: "An external reception view hiding birth date from eyes that do not need it.",
          },
          expectedOutput: "1|Lina Haddad|+201001112233",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: صمّم المفاهيمي أولًا",
            en: "Tip: design the conceptual level first",
          },
          body: {
            ar: "اسأل ما الكيانات والحقائق والقيود قبل التفكير في الفهارس والتخزين؛ الأداء يُضبط لاحقًا دون تغيير المعنى.",
            en: "Ask about entities, facts, and constraints before indexes and storage; performance is tuned later without changing meaning.",
          },
        },
      },
      {
        title: {
          ar: "ماذا يفعل نظام الإدارة عند كل طلب؟",
          en: "What the DBMS does on every request",
        },
        paragraphs: {
          ar: [
            "طلب حجز موعد يمر بمراحل: تحقق من الصلاحية، تحليل الاستعلام وتحسينه، تنفيذ بخطة مختارة، كتابة في سجل الاسترجاع قبل تأكيد النجاح، وفرض القيود طوال الطريق. كل مرحلة ستأخذ درسًا لاحقًا.",
            "لهذا لا تكتب التطبيقات ملفاتها بنفسها عادة: إعادة اختراع التزامن والاسترجاع والأمن أصعب بكثير من استخدام نظام ناضج أثبت نفسه عقودًا.",
          ],
          en: [
            "A booking request passes stages: permission check, query parsing and optimization, execution with a chosen plan, writing to the recovery log before confirming success, and constraint enforcement throughout. Each stage gets its own later lesson.",
            "That is why applications rarely write their own files: reinventing concurrency, recovery, and security is far harder than using a mature system proven over decades.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "Request -> permission check -> parse & optimize -> execute plan\n        -> write recovery log -> enforce constraints -> confirm",
          explanation: {
            ar: "رحلة طلب واحد داخل نظام الإدارة من الباب إلى التأكيد.",
            en: "One request's journey inside the DBMS from door to confirmation.",
          },
          expectedOutput: "Each stage protects correctness before speed.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تتجاوز نظام الإدارة",
            en: "Warning: do not bypass the DBMS",
          },
          body: {
            ar: "تعديل ملفات القاعدة يدويًا أو ببرامج جانبية يكسر القيود والاسترجاع؛ كل وصول عبر النظام وصلاحياته.",
            en: "Editing database files manually or with side tools breaks constraints and recovery; all access goes through the system and its permissions.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسخ الحقيقة في كل جدول",
          en: "Mistake: copying a fact into every table",
        },
        body: {
          ar: "وضع هاتف المريض في جدول المواعيد أيضًا يخلق تضاربًا عند أول تحديث؛ خزّنه مرة وأشر إليه بمفتاح.",
          en: "Putting the patient phone in appointments too creates conflict at the first update; store it once and reference by key.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الاعتماد على التطبيق وحده للقيود",
          en: "Mistake: relying on the app alone for constraints",
        },
        body: {
          ar: "تطبيق ثانٍ أو سكربت صيانة سيكتب بيانات فاسدة؛ القيود الحاسمة تعيش في القاعدة نفسها.",
          en: "A second app or maintenance script will write corrupt data; decisive constraints live in the database itself.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "خطأ: حساب واحد بصلاحيات كاملة للجميع",
          en: "Mistake: one all-powerful account for everyone",
        },
        body: {
          ar: "اختراق أي جزء يسلّم كل البيانات؛ أقل امتياز لكل دور منذ البداية.",
          en: "Breaching any part surrenders all data; least privilege per role from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: شخّص مشكلات ملفات مكتبة",
          en: "Exercise: diagnose library file problems",
        },
        prompt: {
          ar: "مكتبة تحفظ الكتب والأعضاء والإعارات في ثلاثة جداول منفصلة. اذكر ثلاث مشكلات ستظهر، وخدمة نظام الإدارة التي تعالج كل واحدة.",
          en: "A library keeps books, members, and loans in three separate spreadsheets. Name three problems that will appear and the DBMS service addressing each.",
        },
        requirements: {
          ar: [
            "مشكلة تكرار أو تضارب واحدة على الأقل.",
            "مشكلة تزامن أو أمن واحدة على الأقل.",
          ],
          en: [
            "At least one duplication or inconsistency problem.",
            "At least one concurrency or security problem.",
          ],
        },
        hint: {
          ar: "فكّر في تغيير عنوان عضو لديه إعارات نشطة.",
          en: "Think about changing a member address with active loans.",
        },
        solution: {
          language: "text",
          code: "1) Member address copied into loans -> inconsistency. Fix: single table + key.\n2) Two staff lend the last copy -> double loan. Fix: constraints + concurrency.\n3) Everyone sees member emails -> privacy leak. Fix: views + permissions.",
          explanation: {
            ar: "كل مشكلة تقابل خدمة: سلامة وتزامن وصلاحيات.",
            en: "Each problem maps to a service: integrity, concurrency, permissions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أنشئ جدول أطباء",
          en: "Exercise: create a doctors table",
        },
        prompt: {
          ar: "أنشئ جدول doctors بمفتاح أساسي واسم إلزامي وبريد فريد، وأدخل طبيبين ثم اعرضهما مرتبين بالاسم.",
          en: "Create a doctors table with a primary key, required name, and unique email; insert two doctors and list them ordered by name.",
        },
        requirements: {
          ar: [
            "قيد UNIQUE على البريد.",
            "محاولة إدخال بريد مكرر وملاحظة الرفض.",
          ],
          en: [
            "UNIQUE constraint on email.",
            "Try a duplicate email and observe rejection.",
          ],
        },
        hint: {
          ar: "نفس نمط جدول patients في الدرس.",
          en: "Same pattern as the patients table in the lesson.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE doctors (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  email TEXT NOT NULL UNIQUE\n);\nINSERT INTO doctors VALUES (1,'Dr. Sara Nabil','sara@clinic.example'),\n                           (2,'Dr. Omar Adel','omar@clinic.example');\nSELECT full_name, email FROM doctors ORDER BY full_name;",
          explanation: {
            ar: "قيود منذ أول جدول: هوية واسم إلزامي وبريد لا يتكرر.",
            en: "Constraints from the first table: identity, required name, unique email.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التكرار يولّد التضارب؛ الحقيقة الواحدة في مكان واحد.",
      "نظام الإدارة يضيف سلامة وتزامنًا وأمنًا واسترجاعًا.",
      "المستويات الثلاثة تفصل الرؤية عن المعنى عن التخزين.",
      "استقلال البيانات يحمي التطبيقات من تغيّر التخزين والمخطط.",
      "مثال العيادة يرافقنا من أول جدول حتى المشروع الختامي.",
    ],
    takeawaysEn: [
      "Duplication breeds inconsistency; one fact, one place.",
      "A DBMS adds integrity, concurrency, security, and recovery.",
      "Three levels separate view, meaning, and storage.",
      "Data independence shields apps from storage and schema change.",
      "The clinic example accompanies us from first table to capstone.",
    ],
    glossary: [
      {
        term: "DBMS",
        definition: {
          ar: "نظام إدارة قواعد البيانات: البرنامج المدير للبيانات وقيودها وصلاحياتها.",
          en: "Software managing data, constraints, and permissions.",
        },
      },
      {
        term: "Redundancy",
        definition: {
          ar: "تكرار الحقيقة نفسها في أماكن متعددة.",
          en: "Storing the same fact in multiple places.",
        },
      },
      {
        term: "Data independence",
        definition: {
          ar: "استقلال البيانات: تغيير التخزين أو المخطط دون كسر التطبيقات.",
          en: "Changing storage or schema without breaking applications.",
        },
      },
      {
        term: "View",
        definition: {
          ar: "عرض: نافذة خارجية على جزء من البيانات.",
          en: "A window onto part of the data.",
        },
      },
      {
        term: "Integrity constraint",
        definition: {
          ar: "قيد سلامة يرفض البيانات المخالفة لقاعدة معلنة.",
          en: "A rule rejecting data that violates a declared condition.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: first clinic table\nCREATE TABLE patients (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  phone TEXT NOT NULL UNIQUE\n);\nINSERT INTO patients VALUES (1, 'Lina Haddad', '+201001112233');\nSELECT id, full_name FROM patients;",
    quiz: [
      {
        questionAr:
          "هاتف مريض مختلف في ملف الحجوزات عنه في ملف الفواتير. المشكلة الجوهرية؟",
        questionEn:
          "A patient phone differs between booking and invoice files. The core problem?",
        optionsAr: [
          "تكرار الحقيقة في أماكن متعددة فتضاربت",
          "الملفات كبيرة الحجم",
          "لا يوجد فهرس",
          "الهاتف نص لا رقم",
        ],
        optionsEn: [
          "The fact was duplicated in several places and diverged",
          "Files are too large",
          "There is no index",
          "Phone is text, not a number",
        ],
        answer: 0,
        explanationAr: "نسخ الحقيقة يخلق نسخًا تتضارب عند أول تحديث جزئي.",
        explanationEn:
          "Copying a fact creates copies that conflict at the first partial update.",
      },
      {
        questionAr: "أضفت فهرسًا فتسارع البحث دون تغيير أي تطبيق. هذا مثال على؟",
        questionEn:
          "You added an index and search sped up with no app change. This is?",
        optionsAr: [
          "التطبيع",
          "استقلال البيانات الفيزيائي",
          "النسخ الاحتياطي",
          "التشفير",
        ],
        optionsEn: [
          "Normalization",
          "Physical data independence",
          "Backup",
          "Encryption",
        ],
        answer: 1,
        explanationAr:
          "تغيير المستوى الداخلي دون أثر على التطبيقات هو الاستقلال الفيزيائي.",
        explanationEn:
          "Changing the internal level without affecting apps is physical independence.",
      },
      {
        questionAr:
          "الاستقبال يرى الأسماء والمواعيد فقط والمحاسب يرى الفواتير. أي مستوى؟",
        questionEn:
          "Reception sees names and appointments, accounting sees invoices. Which level?",
        optionsAr: [
          "المستوى الداخلي",
          "طبقة الشبكة",
          "المستوى الخارجي والعروض",
          "نظام الملفات",
        ],
        optionsEn: [
          "Internal level",
          "Network layer",
          "External level and views",
          "File system",
        ],
        answer: 2,
        explanationAr: "كل دور له رؤية خارجية خاصة فوق البيانات نفسها.",
        explanationEn:
          "Each role has its own external view over the same data.",
      },
      {
        questionAr:
          "موظفان يحجزان آخر موعد للطبيب في اللحظة نفسها. الخدمة الحاسمة؟",
        questionEn:
          "Two staff book the doctor's last slot at the same moment. The decisive service?",
        optionsAr: [
          "ضغط البيانات",
          "ترتيب العرض",
          "تغيير أسماء الأعمدة",
          "التحكم بالتزامن وقيود السلامة",
        ],
        optionsEn: [
          "Data compression",
          "Display sorting",
          "Renaming columns",
          "Concurrency control and integrity constraints",
        ],
        answer: 3,
        explanationAr: "التزامن المنظم وقيد عدم التداخل يمنعان الحجز المزدوج.",
        explanationEn:
          "Coordinated concurrency and a no-overlap constraint prevent double booking.",
      },
    ],
  },
  {
    slug: "data-models-relational-nosql-map",
    titleAr:
      "نماذج البيانات (Data Models): من الهرمي (Hierarchical) والعلائقي (Relational) إلى المستندي (Document) والرسمي (Graph)",
    titleEn: "Data models: hierarchical, relational, document, and graph",
    summaryAr:
      "خريطة النماذج الكبرى وكيف تفكر كل منها في البيانات: هرمي وشبكي تاريخيان، علائقي مهيمن، كائني، ومستندي ومفتاح-قيمة وعمودي ورسمي من عائلة NoSQL. الهدف اختيار واعٍ بحسب شكل البيانات وأسئلة العمل لا بحسب الموضة.",
    summaryEn:
      "A map of the major models and how each thinks about data: historical hierarchical and network, dominant relational, object, and the NoSQL family—document, key-value, column-family, graph. The goal is a deliberate choice by data shape and business questions, not fashion.",
    duration: "55 دقيقة",
    source: "https://www.mongodb.com/docs/manual/data-modeling/",
    prerequisitesAr: [
      "الدرس السابق: لماذا نظام إدارة ومستوياته الثلاثة.",
      "مثال العيادة: مرضى وأطباء ومواعيد.",
    ],
    prerequisitesEn: [
      "Previous lesson: why a DBMS and its three levels.",
      "The clinic example: patients, doctors, appointments.",
    ],
    objectivesAr: [
      "وصف النماذج الهرمي والشبكي وسبب تراجعهما.",
      "شرح قوة النموذج العلائقي وحدوده.",
      "التمييز بين عائلات NoSQL الأربع وأسئلتها المناسبة.",
      "مطابقة شكل بيانات وسؤال عمل مع النموذج الأنسب.",
      "تجنب اختيار قاعدة لمجرد شهرتها.",
    ],
    objectivesEn: [
      "Describe hierarchical and network models and why they faded.",
      "Explain relational strengths and limits.",
      "Distinguish the four NoSQL families and their fitting questions.",
      "Match data shape and business question to the best model.",
      "Avoid choosing a database merely for its popularity.",
    ],
    explanationAr: [
      "النموذج الهرمي (Hierarchical) نظّم البيانات شجرة أب وأبناء: مريض تحته مواعيده. سريع لأسئلة الشجرة، لكن موعدًا يخص مريضًا وطبيبًا معًا يكسر الشجرة فيُنسخ أو يُعقّد. النموذج الشبكي (Network) سمح بآباء متعددين لكنه ربط التطبيقات بمسارات تنقل صريحة، فصار تغيير البنية مؤلمًا.",
      "النموذج العلائقي (Relational) الذي اقترحه كود عام 1970 حرّر البيانات في جداول وعلاقات بمفاتيح، ولغة تصريحية تسأل «ماذا» لا «كيف أتنقل». قيود قوية ومعاملات ناضجة واستعلامات مرنة جعلته الافتراضي لأغلب أنظمة الأعمال حتى اليوم.",
      "عائلة NoSQL ليست نموذجًا واحدًا: المستندي (Document) يحفظ كيانًا متداخلًا كوثيقة، والمفتاح-القيمة (Key-Value) يبحث بمفتاح واحد بسرعة هائلة، والعمودي العريض (Column-Family) يكتب أحجامًا ضخمة موزعة، والرسمي (Graph) يجعل العلاقات مواطنًا أول لأسئلة المسارات والشبكات. كلٌّ يضحي بشيء مقابل قوة محددة.",
      "سؤال الاختيار دائمًا: ما شكل البيانات؟ ما الأسئلة الأكثر تكرارًا وأهمية؟ ما ضمانات الاتساق المطلوبة؟ عيادة بمواعيد وفواتير وقيود صارمة تناسبها العلائقية؛ سجل نشاط ضخم للكتابة فقط يناسبه العمودي؛ شبكة إحالات بين أطباء يناسبها الرسمي.",
    ],
    explanationEn: [
      "The hierarchical model organized data as a parent-child tree: a patient with appointments beneath. Fast for tree questions, but an appointment belonging to both patient and doctor breaks the tree, forcing copies or complexity. The network model allowed multiple parents but tied applications to explicit navigation paths, making structural change painful.",
      "The relational model proposed by Codd in 1970 freed data into tables linked by keys, with a declarative language asking 'what' not 'how do I navigate'. Strong constraints, mature transactions, and flexible queries made it the default for most business systems to this day.",
      "NoSQL is not one model: document stores a nested entity as one document, key-value looks up by a single key at huge speed, column-family writes massive distributed volumes, and graph makes relationships first-class for path and network questions. Each trades something for a specific strength.",
      "The choice question is always: what shape is the data? Which questions are most frequent and important? What consistency guarantees are required? A clinic with appointments, invoices, and strict constraints fits relational; a huge write-only activity log fits column-family; a doctor referral network fits graph.",
    ],
    sections: [
      {
        title: {
          ar: "البيانات نفسها بأربعة أشكال",
          en: "The same data in four shapes",
        },
        paragraphs: {
          ar: [
            "موعد عيادة واحد: علائقيًا صف يشير لمريض وطبيب بمفتاحين، مستنديًا وثيقة تحمل الاسمين مضمّنين، مفتاح-قيمة بمفتاح مركب للبحث المباشر، ورسميًا عقدتان وعلاقة «حجز مع». الشكل يتبع السؤال.",
            "التضمين المستندي يسرّع قراءة الكيان كاملًا لكنه يكرر الاسم في كل وثيقة؛ الإشارة العلائقية تمنع التكرار لكنها تحتاج ربطًا عند القراءة. لا شكل مجاني.",
          ],
          en: [
            "One clinic appointment: relationally a row referencing patient and doctor by keys, as a document embedding both names, key-value under a composite key for direct lookup, and as a graph two nodes with a 'booked with' edge. Shape follows the question.",
            "Document embedding speeds reading the whole entity but repeats the name in every document; relational referencing prevents duplication but needs a join at read time. No shape is free.",
          ],
        },
        code: {
          language: "json",
          snippet:
            '{\n  "appointment_id": 501,\n  "patient": { "id": 1, "name": "Lina Haddad" },\n  "doctor": { "id": 7, "name": "Dr. Sara Nabil" },\n  "starts_at": "2027-01-10T09:00",\n  "status": "confirmed"\n}',
          explanation: {
            ar: "وثيقة موعد مضمّنة الأسماء: قراءة واحدة سريعة وتكرار محسوب.",
            en: "An appointment document with embedded names: one fast read, calculated duplication.",
          },
          expectedOutput: "One document returns the whole appointment.",
        },
        table: {
          title: {
            ar: "قرار: أي نموذج لأي سؤال؟",
            en: "Decision: which model for which question?",
          },
          headers: {
            ar: ["السؤال الغالب", "النموذج", "لماذا"],
            en: ["Dominant question", "Model", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قيود صارمة وتقارير مرنة",
                "علائقي",
                "قيود ومعاملات وربط حر",
              ],
              cellsEn: [
                "Strict constraints, flexible reports",
                "Relational",
                "Constraints, transactions, free joins",
              ],
            },
            {
              cellsAr: [
                "كيان متداخل يُقرأ كاملًا",
                "مستندي",
                "وثيقة واحدة بلا ربط",
              ],
              cellsEn: [
                "Nested entity read whole",
                "Document",
                "One document, no join",
              ],
            },
            {
              cellsAr: [
                "بحث بمفتاح واحد بسرعة قصوى",
                "مفتاح-قيمة",
                "وصول مباشر بسيط",
              ],
              cellsEn: [
                "Single-key lookup at max speed",
                "Key-value",
                "Simple direct access",
              ],
            },
            {
              cellsAr: ["مسارات وعلاقات متشابكة", "رسمي", "العلاقة مواطن أول"],
              cellsEn: [
                "Paths and tangled relations",
                "Graph",
                "Relationships are first-class",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: NoSQL لا تعني بلا SQL دائمًا",
            en: "Note: NoSQL does not always mean no SQL",
          },
          body: {
            ar: "كثير من أنظمة NoSQL تدعم لغات استعلام شبيهة بـSQL؛ الفرق الجوهري نموذج البيانات وضمانات الاتساق.",
            en: "Many NoSQL systems support SQL-like query languages; the core difference is data model and consistency guarantees.",
          },
        },
      },
      {
        title: {
          ar: "لماذا انتصر العلائقي ومتى يتعب؟",
          en: "Why relational won and when it strains",
        },
        paragraphs: {
          ar: [
            "انتصر لأنه فصل السؤال عن التنقل، وفرض السلامة مركزيًا، ونضجت معاملاته وأدواته عقودًا. أغلب بيانات الأعمال مترابطة بطبيعتها وتحتاج أسئلة لم تُعرف وقت التصميم.",
            "يتعب العلائقي مع بيانات شديدة التداخل أو متغيرة الشكل كل صف، أو كتابة موزعة هائلة عبر قارات باتساق مرن. هنا تتألق بدائل NoSQL في نطاقها.",
          ],
          en: [
            "It won by separating question from navigation, enforcing integrity centrally, and maturing transactions and tooling over decades. Most business data is inherently interrelated and needs questions unknown at design time.",
            "Relational strains with deeply nested or shape-varying data, or massive cross-continent writes with relaxed consistency. There NoSQL alternatives shine in their niche.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT a.starts_at, p.full_name, d.full_name\nFROM appointments a\nJOIN patients p ON p.id = a.patient_id\nJOIN doctors d ON d.id = a.doctor_id\nWHERE a.status = 'confirmed';",
          explanation: {
            ar: "ربط علائقي يجمع الحقيقة من جداولها دون نسخ الأسماء.",
            en: "A relational join assembling truth from its tables without copying names.",
          },
          expectedOutput: "2027-01-10 09:00|Lina Haddad|Dr. Sara Nabil",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابدأ علائقيًا ما لم يوجد سبب قوي",
            en: "Tip: start relational unless a strong reason exists",
          },
          body: {
            ar: "الافتراضي الآمن لأغلب التطبيقات علائقي؛ غيّر النموذج بدليل من شكل البيانات والأسئلة لا من مقال حماسي.",
            en: "The safe default for most apps is relational; change models on evidence from data shape and questions, not an enthusiastic article.",
          },
        },
      },
      {
        title: {
          ar: "تعدد النماذج داخل النظام الواحد",
          en: "Multiple models in one system",
        },
        paragraphs: {
          ar: [
            "الأنظمة الحديثة تجمع: PostgreSQL يحفظ JSONB مستنديًا داخل جداول علائقية، وقواعد مستندية تضيف معاملات وربطًا محدودًا. الحدود تذوب، والسؤال يصبح أي ضمانات تحتاج فعلًا.",
            "قد يستخدم منتج واحد قاعدتين: علائقية للحجوزات والفواتير، ومفتاح-قيمة لجلسات الدخول، ورسمية للإحالات. تعدد قواعد (Polyglot Persistence) قوة بكلفة تشغيل إضافية.",
          ],
          en: [
            "Modern systems blend: PostgreSQL stores document JSONB inside relational tables, and document databases add transactions and limited joins. Boundaries blur; the question becomes which guarantees you truly need.",
            "One product may use several databases: relational for bookings and invoices, key-value for login sessions, graph for referrals. Polyglot persistence is power at extra operational cost.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- PostgreSQL: document inside a relational table\nCREATE TABLE patient_notes (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL,\n  note JSONB NOT NULL\n);",
          explanation: {
            ar: "JSONB يجمع مرونة الوثيقة وقيود العلائقية في مكان واحد.",
            en: "JSONB blends document flexibility with relational constraints in one place.",
          },
          expectedOutput: "Flexible notes, strict patient reference.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل قاعدة إضافية عبء تشغيلي",
            en: "Warning: each extra database is operational burden",
          },
          body: {
            ar: "نسخ احتياطي ومراقبة وخبرة واتساق بين الأنظمة؛ لا تضف قاعدة ثانية إلا بقيمة واضحة.",
            en: "Backup, monitoring, expertise, and cross-system consistency; add a second database only for clear value.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختيار النموذج بالموضة",
          en: "Mistake: choosing by fashion",
        },
        body: {
          ar: "«الجميع يستخدم X» ليس دليلًا؛ شكل بياناتك وأسئلتك وضماناتك هي الدليل.",
          en: "'Everyone uses X' is not evidence; your data shape, questions, and guarantees are.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تضمين كل شيء في وثيقة واحدة",
          en: "Mistake: embedding everything in one document",
        },
        body: {
          ar: "وثيقة مريض تحمل كل مواعيده وفواتيره تكبر بلا حد وتتضارب عند التحديث المتزامن.",
          en: "A patient document holding all appointments and invoices grows unboundedly and conflicts under concurrent updates.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراض أن NoSQL أسرع دائمًا",
          en: "Mistake: assuming NoSQL is always faster",
        },
        body: {
          ar: "السرعة تتبع مطابقة النموذج للسؤال والفهارس والعتاد؛ علائقي مفهرس جيدًا يهزم مستنديًا سيئ التصميم.",
          en: "Speed follows model-question fit, indexes, and hardware; a well-indexed relational beats a poorly designed document store.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: طابق السيناريو مع النموذج",
          en: "Exercise: match scenario to model",
        },
        prompt: {
          ar: "اختر نموذجًا لكل: (أ) جلسات دخول تنتهي بعد ساعة، (ب) شبكة صداقات واقتراح أصدقاء الأصدقاء، (ج) فواتير بقيود محاسبية صارمة، (د) كتالوج منتجات بخصائص مختلفة لكل فئة.",
          en: "Choose a model for each: (a) login sessions expiring in an hour, (b) friendship network and friends-of-friends suggestions, (c) invoices with strict accounting constraints, (d) product catalog with different attributes per category.",
        },
        requirements: {
          ar: ["تعليل من سطر لكل اختيار."],
          en: ["One-line justification per choice."],
        },
        hint: {
          ar: "اسأل عن السؤال الغالب وضمان الاتساق.",
          en: "Ask about the dominant question and consistency guarantee.",
        },
        solution: {
          language: "text",
          code: "a) Key-value with TTL: single-key lookup, auto-expiry.\nb) Graph: path traversal is the core question.\nc) Relational: strict constraints and transactions.\nd) Document (or relational + JSONB): varying shape per category.",
          explanation: {
            ar: "كل اختيار يتبع شكل البيانات والسؤال الغالب.",
            en: "Each choice follows data shape and dominant question.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حوّل موعدًا بين شكلين",
          en: "Exercise: convert an appointment between shapes",
        },
        prompt: {
          ar: "اكتب موعد عيادة كصف علائقي بمفاتيح خارجية وكوثيقة مستندية مضمّنة، واذكر ما يتكرر في كل شكل وما يكلف تحديث اسم الطبيب.",
          en: "Write a clinic appointment as a relational row with foreign keys and as an embedded document; state what duplicates in each and what updating the doctor's name costs.",
        },
        requirements: {
          ar: ["ذكر كلفة تحديث الاسم في الشكلين."],
          en: ["State name-update cost in both shapes."],
        },
        hint: {
          ar: "الإشارة مقابل التضمين.",
          en: "Referencing versus embedding.",
        },
        solution: {
          language: "text",
          code: "Relational: appointments(id, patient_id, doctor_id, starts_at) - name stored once in doctors; update = 1 row, read needs join.\nDocument: names embedded - read = 1 fetch; rename doctor = update every appointment document.",
          explanation: {
            ar: "مقايضة قراءة سريعة مقابل تحديث مكلف عند التضمين.",
            en: "Fast read versus costly update when embedding.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النموذج طريقة تفكير في البيانات وأسئلتها لا مجرد منتج.",
      "العلائقي افتراضي الأعمال لقيوده ومعاملاته ومرونة أسئلته.",
      "NoSQL أربع عائلات لكل منها سؤال تتألق فيه.",
      "التضمين يسرّع القراءة ويكلّف التحديث؛ الإشارة عكسه.",
      "اختر بالدليل: شكل البيانات والأسئلة والاتساق.",
    ],
    takeawaysEn: [
      "A model is a way of thinking about data and its questions, not just a product.",
      "Relational is the business default for constraints, transactions, and flexible questions.",
      "NoSQL is four families, each shining at a question.",
      "Embedding speeds reads and costs updates; referencing is the reverse.",
      "Choose on evidence: data shape, questions, consistency.",
    ],
    glossary: [
      {
        term: "Relational model",
        definition: {
          ar: "النموذج العلائقي: جداول وعلاقات بمفاتيح ولغة تصريحية.",
          en: "Tables linked by keys with a declarative language.",
        },
      },
      {
        term: "Document model",
        definition: {
          ar: "النموذج المستندي: كيان متداخل في وثيقة واحدة.",
          en: "A nested entity in one document.",
        },
      },
      {
        term: "Graph model",
        definition: {
          ar: "النموذج الرسمي: عقد وعلاقات مواطن أول.",
          en: "Nodes and relationships as first-class citizens.",
        },
      },
      {
        term: "Key-value",
        definition: {
          ar: "مفتاح-قيمة: بحث مباشر بمفتاح واحد.",
          en: "Direct lookup by a single key.",
        },
      },
      {
        term: "Polyglot persistence",
        definition: {
          ar: "تعدد قواعد: نماذج متعددة داخل منتج واحد.",
          en: "Multiple models inside one product.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: relational appointment\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL,\n  doctor_id INTEGER NOT NULL,\n  starts_at TEXT NOT NULL,\n  status TEXT NOT NULL DEFAULT 'confirmed'\n);\nINSERT INTO appointments VALUES (501, 1, 7, '2027-01-10 09:00', 'confirmed');\nSELECT id, starts_at, status FROM appointments;",
    quiz: [
      {
        questionAr:
          "شبكة إحالات أطباء وسؤالك «من يصلنا باختصاصي عبر وسيطين؟». النموذج؟",
        questionEn:
          "A doctor referral network; your question is 'who connects us to a specialist via two intermediaries?' Model?",
        optionsAr: ["مفتاح-قيمة", "رسمي", "هرمي", "ملفات نصية"],
        optionsEn: ["Key-value", "Graph", "Hierarchical", "Text files"],
        answer: 1,
        explanationAr:
          "أسئلة المسارات والعلاقات المتشابكة هي ملعب النموذج الرسمي.",
        explanationEn:
          "Path questions over tangled relations are the graph model's home ground.",
      },
      {
        questionAr:
          "فواتير بقيود محاسبية وتقارير لم تُعرف بعد. الاختيار الافتراضي؟",
        questionEn:
          "Invoices with accounting constraints and yet-unknown reports. Default choice?",
        optionsAr: [
          "مفتاح-قيمة فقط",
          "وثائق مضمّنة كل شيء",
          "علائقي",
          "جداول منفصلة",
        ],
        optionsEn: [
          "Key-value only",
          "Embed-everything documents",
          "Relational",
          "Separate spreadsheets",
        ],
        answer: 2,
        explanationAr: "القيود والمعاملات والأسئلة المرنة قوة العلائقي.",
        explanationEn:
          "Constraints, transactions, and flexible questions are relational strengths.",
      },
      {
        questionAr: "غيّرت اسم طبيب مضمّنًا في آلاف وثائق المواعيد. المشكلة؟",
        questionEn:
          "You renamed a doctor embedded in thousands of appointment documents. The issue?",
        optionsAr: [
          "الوثائق لا تقبل النص",
          "الاسم طويل",
          "لا فهرس على الاسم",
          "التضمين يكرر الحقيقة فيكلف التحديث ويخاطر بالتضارب",
        ],
        optionsEn: [
          "Documents reject text",
          "The name is long",
          "No index on name",
          "Embedding duplicates the fact, making updates costly and risky",
        ],
        answer: 3,
        explanationAr: "التضمين مقايضة: قراءة سريعة مقابل تحديث منتشر.",
        explanationEn: "Embedding trades fast reads for scattered updates.",
      },
      {
        questionAr: "جلسات دخول تُبحث برقمها وتنتهي بعد ساعة. الأنسب؟",
        questionEn:
          "Login sessions looked up by ID, expiring in an hour. Best fit?",
        optionsAr: [
          "مفتاح-قيمة بانتهاء تلقائي",
          "رسمي",
          "مستودع تحليلي",
          "هرمي",
        ],
        optionsEn: [
          "Key-value with automatic expiry",
          "Graph",
          "Analytical warehouse",
          "Hierarchical",
        ],
        answer: 0,
        explanationAr:
          "بحث بمفتاح واحد وعمر قصير هو تعريف حالة المفتاح-القيمة.",
        explanationEn:
          "Single-key lookup with short life defines the key-value case.",
      },
    ],
  },
  {
    slug: "entity-relationship-modeling",
    titleAr:
      "النمذجة بالكيانات والعلاقات (Entity-Relationship Modeling): كيانات وخصائص وكاردينالية (Cardinality)",
    titleEn:
      "Entity-relationship modeling: entities, attributes, and cardinality",
    summaryAr:
      "قبل أي جدول، نرسم عالم العيادة: كيانات وخصائص وعلاقات بأنواعها وكارديناليتها ومشاركتها، وكيانات ضعيفة وخصائص مركبة ومتعددة القيم ومشتقة. مخطط ER الجيد وثيقة اتفاق مع أصحاب العمل قبل سطر شيفرة واحد.",
    summaryEn:
      "Before any table, we draw the clinic's world: entities, attributes, relationships with cardinality and participation, weak entities, and composite, multivalued, and derived attributes. A good ER diagram is an agreement with the business before a single line of code.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl.html",
    prerequisitesAr: [
      "مثال العيادة ونموذج البيانات العلائقي.",
      "فكرة المفتاح الأساسي والخارجي.",
    ],
    prerequisitesEn: [
      "The clinic example and the relational model.",
      "Primary and foreign key ideas.",
    ],
    objectivesAr: [
      "تمييز الكيان والخاصية والعلاقة في متطلبات مكتوبة.",
      "تحديد الكاردينالية: واحد-لواحد وواحد-لكثير وكثير-لكثير.",
      "قراءة المشاركة الكلية والجزئية ومعناها عمليًا.",
      "نمذجة كيان ضعيف وخصائص مركبة ومتعددة ومشتقة.",
      "تحويل متطلبات عيادة إلى مخطط ER كامل.",
    ],
    objectivesEn: [
      "Distinguish entity, attribute, and relationship in written requirements.",
      "Determine cardinality: one-to-one, one-to-many, many-to-many.",
      "Read total and partial participation and their practical meaning.",
      "Model weak entities and composite, multivalued, derived attributes.",
      "Turn clinic requirements into a complete ER diagram.",
    ],
    explanationAr: [
      "الكيان (Entity) شيء يهم العمل وله هوية مستقلة: مريض وطبيب وموعد. الخاصية (Attribute) حقيقة تصفه: اسم المريض وتاريخ ميلاده. العلاقة (Relationship) ارتباط بين كيانات: مريض يحجز موعدًا مع طبيب. أول مهارة: استخراج الأسماء كيانات مرشحة والأفعال علاقات مرشحة من نص المتطلبات، ثم اختبار كل مرشح: هل له هوية وحقائق خاصة؟",
      "الكاردينالية (Cardinality) تجيب: كم من الطرف الآخر لكل واحد؟ طبيب له مواعيد كثيرة وكل موعد لطبيب واحد: واحد-لكثير. مريض وطبيب عبر المواعيد: كثير-لكثير. والمشاركة (Participation) تجيب: هل يجب أن يرتبط كل فرد؟ موعد بلا مريض مستحيل (كلية)، ومريض بلا موعد بعد ممكن (جزئية).",
      "الكيان الضعيف (Weak Entity) لا هوية كاملة له وحده: بند فاتورة لا معنى له دون فاتورته، ويُعرّف برقم البند داخل الفاتورة. والخاصية المركبة (Composite) تتفكك كالعنوان، ومتعددة القيم (Multivalued) كأرقام هاتف عدة، والمشتقة (Derived) كالعمر من تاريخ الميلاد لا تُخزن بل تُحسب.",
      "مخطط ER وثيقة تفاوض: اعرضه على الاستقبال والأطباء والمحاسبة قبل البناء، فاكتشاف أن «الموعد قد يضم عدة أطباء» على الورق أرخص بكثير من اكتشافه بعد الإطلاق. كل قاعدة عمل غامضة تتحول سؤالًا صريحًا في المخطط.",
    ],
    explanationEn: [
      "An entity is something the business cares about with independent identity: patient, doctor, appointment. An attribute is a fact describing it: patient name, birth date. A relationship links entities: a patient books an appointment with a doctor. First skill: extract nouns as candidate entities and verbs as candidate relationships from requirements, then test each: does it have identity and its own facts?",
      "Cardinality answers: how many of the other side per one? A doctor has many appointments and each appointment has one doctor: one-to-many. Patient and doctor via appointments: many-to-many. Participation answers: must every instance relate? An appointment without a patient is impossible (total); a patient with no appointment yet is possible (partial).",
      "A weak entity has no complete identity alone: an invoice line means nothing without its invoice, identified by line number within it. A composite attribute decomposes like an address, a multivalued one holds several values like phone numbers, and a derived one like age from birth date is computed, not stored.",
      "An ER diagram is a negotiation document: show it to reception, doctors, and accounting before building, because discovering 'an appointment may include several doctors' on paper is far cheaper than after launch. Every vague business rule becomes an explicit question in the diagram.",
    ],
    sections: [
      {
        title: {
          ar: "من نص متطلبات إلى كيانات",
          en: "From requirements text to entities",
        },
        paragraphs: {
          ar: [
            "«يحجز المريض موعدًا مع طبيب في تخصص، وقد ينتج عن الموعد وصفة وفواتير» الأسماء: مريض وموعد وطبيب وتخصص ووصفة وفاتورة. الأفعال: يحجز وينتج. الموعد نفسه كيان لا مجرد علاقة لأن له وقتًا وحالة ونتائج.",
            "اختبر كل مرشح: التخصص له اسم وحقائق خاصة فهو كيان، أما «حالة الموعد» فقيمة وصفية خاصية لا كيان. الخلط هنا يولّد جداول عبثية لاحقًا.",
          ],
          en: [
            "'A patient books an appointment with a doctor in a specialty; an appointment may produce a prescription and invoices.' Nouns: patient, appointment, doctor, specialty, prescription, invoice. Verbs: books, produces. Appointment itself is an entity, not just a relationship, because it has time, status, and outcomes.",
            "Test each candidate: specialty has a name and its own facts, so it is an entity; 'appointment status' is a descriptive value, an attribute. Confusing these breeds absurd tables later.",
          ],
        },
        code: {
          language: "text",
          snippet:
            "PATIENT 1---N APPOINTMENT N---1 DOCTOR N---1 SPECIALTY\nAPPOINTMENT 1---0..1 PRESCRIPTION\nAPPOINTMENT 1---N INVOICE 1---N INVOICE_LINE (weak)",
          explanation: {
            ar: "مخطط ER نصي للعيادة بالكاردينالية والمشاركة.",
            en: "A textual clinic ER diagram with cardinality and participation.",
          },
          expectedOutput: "Every line is a business rule to confirm.",
        },
        table: {
          title: {
            ar: "قرار: كيان أم خاصية أم علاقة؟",
            en: "Decision: entity, attribute, or relationship?",
          },
          headers: {
            ar: ["المرشح", "التصنيف", "الاختبار"],
            en: ["Candidate", "Class", "Test"],
          },
          rows: [
            {
              cellsAr: [
                "تخصص الطبيب",
                "كيان",
                "له اسم وحقائق ويشار إليه كثيرون",
              ],
              cellsEn: [
                "Doctor specialty",
                "Entity",
                "Has name and facts, referenced by many",
              ],
            },
            {
              cellsAr: ["حالة الموعد", "خاصية", "قيمة وصفية بلا هوية"],
              cellsEn: [
                "Appointment status",
                "Attribute",
                "Descriptive value, no identity",
              ],
            },
            {
              cellsAr: [
                "حجز المريض مع الطبيب",
                "كيان موعد",
                "له وقت وحالة ونتائج خاصة",
              ],
              cellsEn: [
                "Patient booking with doctor",
                "Appointment entity",
                "Has its own time, status, outcomes",
              ],
            },
            {
              cellsAr: ["بند الفاتورة", "كيان ضعيف", "هويته داخل فاتورته فقط"],
              cellsEn: [
                "Invoice line",
                "Weak entity",
                "Identity only within its invoice",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اسأل عن الاستثناءات",
            en: "Tip: ask about exceptions",
          },
          body: {
            ar: "«هل يمكن موعد بلا طبيب؟ مريض برقمين؟ طبيب بتخصصين؟» أسئلة الاستثناء ترسم الكاردينالية الحقيقية.",
            en: "'Can an appointment lack a doctor? A patient have two phones? A doctor two specialties?' Exception questions draw true cardinality.",
          },
        },
      },
      {
        title: {
          ar: "الكاردينالية والمشاركة بلا غموض",
          en: "Cardinality and participation without ambiguity",
        },
        paragraphs: {
          ar: [
            "اكتب كل علاقة جملتين: «كل طبيب له صفر أو أكثر من المواعيد» و«كل موعد له طبيب واحد بالضبط». الحد الأدنى مشاركة والحد الأقصى كاردينالية، والجملتان معًا مواصفة كاملة.",
            "كثير-لكثير ليست نهاية الطريق: غالبًا تخفي كيانًا وسيطًا بحقائق خاصة كالموعد بين مريض وطبيب، أو تسجيل طالب في مقرر بدرجة وتاريخ.",
          ],
          en: [
            "Write each relationship as two sentences: 'each doctor has zero or more appointments' and 'each appointment has exactly one doctor'. The minimum is participation, the maximum cardinality; together they are a complete specification.",
            "Many-to-many is rarely the end: it often hides an intermediate entity with its own facts, like the appointment between patient and doctor, or enrollment with grade and date.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "-- Participation becomes NOT NULL; cardinality becomes keys\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL,  -- every appointment has a patient\n  doctor_id INTEGER NOT NULL,   -- and exactly one doctor\n  starts_at TEXT NOT NULL\n);",
          explanation: {
            ar: "المشاركة الكلية تترجم NOT NULL والكاردينالية مفاتيح.",
            en: "Total participation becomes NOT NULL, cardinality becomes keys.",
          },
          expectedOutput: "Schema enforces the diagram's rules.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كاردينالية خاطئة تفسد كل شيء",
            en: "Warning: wrong cardinality corrupts everything",
          },
          body: {
            ar: "افتراض طبيب واحد لكل موعد ثم اكتشاف مواعيد جماعية بعد الإطلاق يعني إعادة تصميم مؤلمة؛ تحقق قبل البناء.",
            en: "Assuming one doctor per appointment then discovering group appointments after launch means painful redesign; verify before building.",
          },
        },
      },
      {
        title: {
          ar: "خصائص خاصة: مركبة ومتعددة ومشتقة",
          en: "Special attributes: composite, multivalued, derived",
        },
        paragraphs: {
          ar: [
            "العنوان مركب: مدينة وحي وشارع، فكّكه إن كنت تبحث بالمدينة. الهواتف متعددة: جدول أو قائمة بحسب الاستعلام. العمر مشتق من تاريخ الميلاد: احسبه ولا تخزنه فيتضارب غدًا.",
            "المفتاح في ER خاصية تعرّف الكيان: رقم ملف المريض. اختر ثابتًا لا يتغير، واجعل المتغير كالهاتف فريدًا فقط لا مفتاحًا.",
          ],
          en: [
            "Address is composite: city, district, street—decompose it if you search by city. Phones are multivalued: a table or list depending on queries. Age is derived from birth date: compute it, never store it to conflict tomorrow.",
            "The ER key is an attribute identifying the entity: patient file number. Choose a stable one; make changeable things like phone merely unique, not the key.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE patient_phones (\n  patient_id INTEGER NOT NULL,\n  phone TEXT NOT NULL,\n  is_primary INTEGER NOT NULL DEFAULT 0,\n  PRIMARY KEY (patient_id, phone)\n);",
          explanation: {
            ar: "خاصية متعددة القيم تصبح جدولًا بمفتاح مركب.",
            en: "A multivalued attribute becomes a table with a composite key.",
          },
          expectedOutput: "Many phones per patient, one marked primary.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المشتق لا يُخزن",
            en: "Note: derived values are not stored",
          },
          body: {
            ar: "تخزين العمر مع تاريخ الميلاد حقيقتان ستتضاربان؛ خزّن الأصل واحسب المشتق عند العرض.",
            en: "Storing age beside birth date creates two facts that will conflict; store the source, compute the derived.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كل اسم في النص كيان",
          en: "Mistake: every noun is an entity",
        },
        body: {
          ar: "«الحالة» و«النوع» قيم وصفية غالبًا؛ اختبر الهوية والحقائق الخاصة قبل إنشاء جدول.",
          en: "'Status' and 'type' are usually descriptive values; test identity and own facts before creating a table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء كيان وسيط في كثير-لكثير",
          en: "Mistake: hiding an intermediate entity in many-to-many",
        },
        body: {
          ar: "علاقة لها وقت وحالة ونتائج هي كيان متنكر؛ سمّها وامنحها هويتها.",
          en: "A relationship with time, status, and outcomes is a disguised entity; name it and give it identity.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم المخطط دون أصحاب العمل",
          en: "Mistake: drawing without the business",
        },
        body: {
          ar: "مخطط لم يراجعه الاستقبال والأطباء تخمين مهندس؛ الاستثناءات عندهم لا عندك.",
          en: "A diagram unreviewed by reception and doctors is an engineer's guess; exceptions live with them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: نمذج مكتبة",
          en: "Exercise: model a library",
        },
        prompt: {
          ar: "ارسم ER لمكتبة: أعضاء وكتب ونسخ فيزيائية وإعارات. حدد الكاردينالية والمشاركة لكل علاقة، وبيّن الكيان الضعيف إن وجد.",
          en: "Draw an ER for a library: members, books, physical copies, loans. State cardinality and participation per relationship and identify any weak entity.",
        },
        requirements: {
          ar: [
            "التمييز بين الكتاب والنسخة الفيزيائية.",
            "جملتا كاردينالية لكل علاقة.",
          ],
          en: [
            "Distinguish book from physical copy.",
            "Two cardinality sentences per relationship.",
          ],
        },
        hint: {
          ar: "الإعارة تخص نسخة لا عنوان كتاب.",
          en: "A loan concerns a copy, not a book title.",
        },
        solution: {
          language: "text",
          code: "BOOK 1---N COPY 1---N LOAN N---1 MEMBER\nEach loan: exactly one copy, exactly one member (total).\nEach copy: zero or more loans over time. Each member: zero or more loans.\nCopy is weak-ish: identified by barcode, meaningless without its book.",
          explanation: {
            ar: "النسخة والإعارة كيانان منفصلان بحقائق مختلفة.",
            en: "Copy and loan are separate entities with different facts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أسئلة استثناء لعيادة أسنان",
          en: "Exercise: exception questions for a dental clinic",
        },
        prompt: {
          ar: "اكتب خمسة أسئلة استثناء تكشف كاردينالية حقيقية قبل تصميم عيادة أسنان: حول الأطباء والكراسي والجلسات والخطط العلاجية.",
          en: "Write five exception questions revealing true cardinality before designing a dental clinic: about doctors, chairs, sessions, treatment plans.",
        },
        requirements: {
          ar: ["سؤال عن مورد مشترك واحد على الأقل."],
          en: ["At least one question about a shared resource."],
        },
        hint: {
          ar: "الكرسي مورد قد يتصارع عليه طبيبان.",
          en: "The chair is a resource two doctors may contend for.",
        },
        solution: {
          language: "text",
          code: "1) Can a session span two chairs? 2) Can two doctors share one session?\n3) Can a plan include sessions with different doctors?\n4) Must every session belong to a plan? 5) Can a patient book without a plan?",
          explanation: {
            ar: "كل إجابة ترسم حدًا أدنى أو أقصى في المخطط.",
            en: "Each answer draws a minimum or maximum in the diagram.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكيان له هوية وحقائق؛ الخاصية تصفه؛ العلاقة تربطه.",
      "الكاردينالية حد أقصى والمشاركة حد أدنى، واكتبهما جملتين.",
      "كثير-لكثير غالبًا كيان وسيط متنكر.",
      "المشتق يُحسب ولا يُخزن؛ المتعدد يصبح جدولًا.",
      "المخطط اتفاق مع العمل قبل أن يكون رسمًا تقنيًا.",
    ],
    takeawaysEn: [
      "An entity has identity and facts; attributes describe it; relationships link it.",
      "Cardinality is a maximum, participation a minimum—write both as sentences.",
      "Many-to-many is often a disguised intermediate entity.",
      "Derived is computed, not stored; multivalued becomes a table.",
      "The diagram is a business agreement before a technical drawing.",
    ],
    glossary: [
      {
        term: "Entity",
        definition: {
          ar: "كيان: شيء له هوية وحقائق تهم العمل.",
          en: "A thing with identity and business-relevant facts.",
        },
      },
      {
        term: "Cardinality",
        definition: {
          ar: "كاردينالية: أقصى عدد من الطرف الآخر لكل فرد.",
          en: "Maximum number of the other side per instance.",
        },
      },
      {
        term: "Participation",
        definition: {
          ar: "مشاركة: هل يجب الارتباط أم يجوز غيابه.",
          en: "Whether relating is mandatory or optional.",
        },
      },
      {
        term: "Weak entity",
        definition: {
          ar: "كيان ضعيف: هويته مكتملة بكيان مالك.",
          en: "Entity whose identity completes via an owner.",
        },
      },
      {
        term: "Derived attribute",
        definition: {
          ar: "خاصية مشتقة تُحسب من أخرى ولا تُخزن.",
          en: "Computed from another attribute, not stored.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: ER rules as schema\nCREATE TABLE specialties (\n  id INTEGER PRIMARY KEY,\n  name TEXT NOT NULL UNIQUE\n);\nCREATE TABLE doctors (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id)\n);\nINSERT INTO specialties VALUES (1, 'Cardiology');\nINSERT INTO doctors VALUES (7, 'Dr. Sara Nabil', 1);\nSELECT full_name FROM doctors;",
    quiz: [
      {
        questionAr: "موعد له وقت وحالة ووصفة ناتجة. تصنيفه الصحيح؟",
        questionEn:
          "An appointment has time, status, and a resulting prescription. Correct class?",
        optionsAr: [
          "خاصية للمريض",
          "قيمة نصية",
          "كيان مستقل بهوية وحقائق",
          "فهرس",
        ],
        optionsEn: [
          "A patient attribute",
          "A text value",
          "An independent entity with identity and facts",
          "An index",
        ],
        answer: 2,
        explanationAr: "من له حقائق ونتائج خاصة فهو كيان لا مجرد علاقة.",
        explanationEn:
          "Whatever has its own facts and outcomes is an entity, not just a relationship.",
      },
      {
        questionAr:
          "«كل موعد له طبيب واحد بالضبط، وكل طبيب له صفر أو أكثر من المواعيد» تعني؟",
        questionEn:
          "'Each appointment has exactly one doctor; each doctor zero or more appointments' means?",
        optionsAr: [
          "كثير-لكثير",
          "واحد-لواحد اختياري",
          "لا علاقة",
          "واحد-لكثير بمشاركة كلية من جهة الموعد",
        ],
        optionsEn: [
          "Many-to-many",
          "Optional one-to-one",
          "No relationship",
          "One-to-many with total participation on the appointment side",
        ],
        answer: 3,
        explanationAr: "الحدان الأدنى والأقصى معًا يصفان العلاقة كاملة.",
        explanationEn:
          "Minimum and maximum together fully describe the relationship.",
      },
      {
        questionAr: "بند فاتورة لا معنى له دون فاتورته ويُرقم داخلها. هذا؟",
        questionEn:
          "An invoice line is meaningless without its invoice and numbered within it. This is?",
        optionsAr: ["كيان ضعيف", "خاصية مشتقة", "كيان مستقل تمامًا", "عرض"],
        optionsEn: [
          "A weak entity",
          "A derived attribute",
          "A fully independent entity",
          "A view",
        ],
        answer: 0,
        explanationAr: "هوية البند تكتمل بمالكه الفاتورة.",
        explanationEn:
          "The line's identity completes through its owner invoice.",
      },
      {
        questionAr: "تخزين عمر المريض بجانب تاريخ ميلاده خطأ لأنه؟",
        questionEn: "Storing patient age beside birth date is wrong because?",
        optionsAr: [
          "العمر رقم كبير",
          "العمر مشتق سيتضارب مع تاريخ الميلاد مع مرور الوقت",
          "تاريخ الميلاد نص",
          "لا فهرس على العمر",
        ],
        optionsEn: [
          "Age is a big number",
          "Age is derived and will conflict with birth date over time",
          "Birth date is text",
          "No index on age",
        ],
        answer: 1,
        explanationAr: "خزّن الأصل واحسب المشتق عند الحاجة.",
        explanationEn: "Store the source; compute the derived when needed.",
      },
    ],
  },
  {
    slug: "er-to-relational-mapping",
    titleAr:
      "تحويل مخطط الكيانات والعلاقات إلى جداول (ER-to-Relational Mapping): مفاتيح وجداول ربط (Junction Tables)",
    titleEn: "ER-to-relational mapping: keys and junction tables",
    summaryAr:
      "قواعد تحويل منهجية من مخطط ER إلى مخطط علائقي: الكيان القوي والضعيف، واحد-لكثير بمفتاح خارجي، كثير-لكثير بجدول ربط، واحد-لواحد، الخصائص المتعددة، والتخصص والتعميم. نحوّل مخطط العيادة كاملًا إلى جداول قابلة للتنفيذ.",
    summaryEn:
      "Systematic rules converting an ER diagram to a relational schema: strong and weak entities, one-to-many via foreign key, many-to-many via junction table, one-to-one, multivalued attributes, and specialization. We convert the full clinic diagram into executable tables.",
    duration: "65 دقيقة",
    source: "https://www.postgresql.org/docs/current/ddl-constraints.html",
    prerequisitesAr: [
      "مخطط ER للعيادة من الدرس السابق.",
      "المفتاح الأساسي والخارجي وNOT NULL.",
    ],
    prerequisitesEn: [
      "The clinic ER diagram from the previous lesson.",
      "Primary key, foreign key, and NOT NULL.",
    ],
    objectivesAr: [
      "تحويل الكيان القوي والضعيف إلى جدولين بمفاتيح صحيحة.",
      "تمثيل واحد-لكثير بمفتاح خارجي في جهة الكثير.",
      "تمثيل كثير-لكثير بجدول ربط يحمل حقائق العلاقة.",
      "اختيار تمثيل واحد-لواحد والتخصص والتعميم.",
      "تنفيذ مخطط العيادة كاملًا بقيود وسلوك حذف معلن.",
    ],
    objectivesEn: [
      "Map strong and weak entities to tables with correct keys.",
      "Represent one-to-many with a foreign key on the many side.",
      "Represent many-to-many with a junction table carrying relationship facts.",
      "Choose representations for one-to-one and specialization.",
      "Implement the full clinic schema with constraints and declared delete behavior.",
    ],
    explanationAr: [
      "الكيان القوي (Strong Entity) يصبح جدولًا ومفتاحه مفتاحًا أساسيًا وخصائصه البسيطة أعمدة. الكيان الضعيف (Weak Entity) يصبح جدولًا مفتاحه مركب من مفتاح المالك ومميزه الجزئي: بند فاتورة مفتاحه (invoice_id, line_no) ومفتاح خارجي للفاتورة بحذف متسلسل عادة.",
      "واحد-لكثير (One-to-Many): المفتاح الخارجي يعيش في جهة الكثير، فكل موعد يحمل doctor_id وpatient_id. مشاركة كلية تعني NOT NULL، وجزئية تعني قابلية فراغ مدروسة. لا تضع قائمة مواعيد داخل صف الطبيب أبدًا.",
      "كثير-لكثير (Many-to-Many) تصبح جدول ربط (Junction Table) بمفتاحين خارجيين ومفتاح أساسي مركب منهما غالبًا، ويحمل حقائق العلاقة: تسجيل طالب في مقرر يحمل الدرجة، ووصفة تحمل جرعة كل دواء. واحد-لواحد يدمج في جدول واحد أو مفتاح خارجي فريد بحسب المشاركة.",
      "التخصص والتعميم (Specialization/Generalization): طبيب وممرض وفني تحت «موظف». خيارات: جدول واحد بأعمدة قابلة للفراغ، أو جدول أساس وجداول فرعية بمفتاح مشترك، أو جداول منفصلة كاملة. اختر بحسب اشتراك الخصائص والاستعلامات الغالبة وصرامة القيود.",
    ],
    explanationEn: [
      "A strong entity becomes a table, its key the primary key, simple attributes columns. A weak entity becomes a table whose key combines the owner's key and its partial discriminator: an invoice line keyed by (invoice_id, line_no) with a foreign key to the invoice, usually cascading delete.",
      "One-to-many: the foreign key lives on the many side, so each appointment carries doctor_id and patient_id. Total participation means NOT NULL; partial means deliberate nullability. Never put a list of appointments inside the doctor row.",
      "Many-to-many becomes a junction table with two foreign keys, usually a composite primary key of both, carrying relationship facts: enrollment carries the grade, a prescription line carries each drug's dosage. One-to-one merges into one table or uses a unique foreign key depending on participation.",
      "Specialization/generalization: doctor, nurse, and technician under 'employee'. Options: one table with nullable columns, a base table plus subtype tables sharing the key, or fully separate tables. Choose by shared attributes, dominant queries, and constraint strictness.",
    ],
    sections: [
      {
        title: {
          ar: "قواعد التحويل في جدول واحد",
          en: "Mapping rules in one table",
        },
        paragraphs: {
          ar: [
            "التحويل ميكانيكي إلى حد كبير إذا كان المخطط صحيحًا: كل شكل في ER له مقابل علائقي معروف. الجهد الحقيقي في صحة المخطط وقرارات سلوك الحذف والفراغ.",
            "سلوك الحذف (Delete Behavior) قرار عمل: حذف فاتورة يحذف بنودها متسلسلًا، لكن حذف طبيب له مواعيد تاريخية يجب أن يُرفض أو يُعطّل لا أن يمحو التاريخ.",
          ],
          en: [
            "Mapping is largely mechanical if the diagram is right: every ER shape has a known relational counterpart. The real effort is diagram correctness and delete/nullability decisions.",
            "Delete behavior is a business decision: deleting an invoice cascades to its lines, but deleting a doctor with historical appointments must be refused or deactivated, not erase history.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE invoices (\n  id INTEGER PRIMARY KEY,\n  appointment_id INTEGER NOT NULL REFERENCES appointments(id),\n  issued_at TEXT NOT NULL\n);\nCREATE TABLE invoice_lines (\n  invoice_id INTEGER NOT NULL REFERENCES invoices(id) ON DELETE CASCADE,\n  line_no INTEGER NOT NULL,\n  description TEXT NOT NULL,\n  amount REAL NOT NULL CHECK (amount >= 0),\n  PRIMARY KEY (invoice_id, line_no)\n);",
          explanation: {
            ar: "كيان ضعيف بمفتاح مركب وحذف متسلسل من مالكه.",
            en: "A weak entity with composite key cascading from its owner.",
          },
          expectedOutput: "Lines cannot outlive their invoice.",
        },
        table: {
          title: {
            ar: "قرار: مقابل كل شكل ER",
            en: "Decision: counterpart of each ER shape",
          },
          headers: {
            ar: ["شكل ER", "المقابل العلائقي", "ملاحظة"],
            en: ["ER shape", "Relational counterpart", "Note"],
          },
          rows: [
            {
              cellsAr: [
                "كيان قوي",
                "جدول بمفتاح أساسي",
                "الخصائص البسيطة أعمدة",
              ],
              cellsEn: [
                "Strong entity",
                "Table with primary key",
                "Simple attributes become columns",
              ],
            },
            {
              cellsAr: [
                "واحد-لكثير",
                "مفتاح خارجي جهة الكثير",
                "كلية تعني NOT NULL",
              ],
              cellsEn: [
                "One-to-many",
                "Foreign key on many side",
                "Total means NOT NULL",
              ],
            },
            {
              cellsAr: ["كثير-لكثير", "جدول ربط", "يحمل حقائق العلاقة"],
              cellsEn: [
                "Many-to-many",
                "Junction table",
                "Carries relationship facts",
              ],
            },
            {
              cellsAr: [
                "خاصية متعددة",
                "جدول منفصل",
                "مفتاح مركب من المالك والقيمة",
              ],
              cellsEn: [
                "Multivalued attribute",
                "Separate table",
                "Composite key of owner and value",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: سمِّ جدول الربط باسم معناه",
            en: "Tip: name the junction by its meaning",
          },
          body: {
            ar: "appointments وenrollments وprescription_items أسماء تخبر القارئ أن العلاقة كيان له حقائق، لا مجرد وصلات.",
            en: "appointments, enrollments, and prescription_items tell the reader the relationship is an entity with facts, not mere links.",
          },
        },
      },
      {
        title: {
          ar: "واحد-لواحد والتخصص: قرارات تصميم",
          en: "One-to-one and specialization: design decisions",
        },
        paragraphs: {
          ar: [
            "مريض وملف تأمين واحد-لواحد: إن كان لكل مريض ملف دائمًا ادمجهما، وإن كان لبعضهم فقط افصل بمفتاح خارجي فريد قابل للفراغ أو جدول مستقل. الفصل أيضًا لأمن أو حجم أعمدة نادرة الاستخدام.",
            "موظفو العيادة تخصصات: جدول أساس employees وجداول doctors وnurses بمفتاح مشترك يحفظ القيود المشتركة وخصوصية كل نوع دون أعمدة فارغة كثيرة.",
          ],
          en: [
            "Patient and insurance file one-to-one: if every patient always has a file, merge; if only some, separate with a unique nullable foreign key or its own table. Separation also serves security or rarely used bulky columns.",
            "Clinic staff specializations: a base employees table plus doctors and nurses sharing the key preserves common constraints and each type's specifics without many empty columns.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE employees (\n  id INTEGER PRIMARY KEY,\n  full_name TEXT NOT NULL,\n  hired_at TEXT NOT NULL\n);\nCREATE TABLE doctors (\n  employee_id INTEGER PRIMARY KEY REFERENCES employees(id),\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id),\n  license_no TEXT NOT NULL UNIQUE\n);",
          explanation: {
            ar: "تخصص بجدول أساس وفرعي بمفتاح مشترك.",
            en: "Specialization with base and subtype sharing the key.",
          },
          expectedOutput: "Doctor is an employee with extra facts.",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جدول واحد عملاق لكل الأنواع",
            en: "Warning: one giant table for all types",
          },
          body: {
            ar: "عشرات الأعمدة الفارغة وقيود مستحيلة التعبير؛ افصل الأنواع حين تختلف حقائقها وقيودها فعلًا.",
            en: "Dozens of empty columns and inexpressible constraints; separate types when their facts and constraints truly differ.",
          },
        },
      },
      {
        title: {
          ar: "مخطط العيادة كاملًا قابلًا للتنفيذ",
          en: "The full clinic schema, executable",
        },
        paragraphs: {
          ar: [
            "نجمع: specialties وemployees وdoctors وpatients وpatient_phones وappointments وprescriptions وprescription_items وinvoices وinvoice_lines. كل علاقة في المخطط صارت مفتاحًا أو جدولًا، وكل مشاركة كلية NOT NULL.",
            "راجع التحويل عكسيًا: من الجداول أعد رسم ER وقارنه بالأصل؛ أي علاقة ضاعت أو قيد اختفى يظهر فورًا في المقارنة.",
          ],
          en: [
            "We assemble: specialties, employees, doctors, patients, patient_phones, appointments, prescriptions, prescription_items, invoices, invoice_lines. Every diagram relationship became a key or table, every total participation NOT NULL.",
            "Reverse-check the mapping: redraw ER from the tables and compare with the original; any lost relationship or vanished constraint shows immediately.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "CREATE TABLE prescription_items (\n  prescription_id INTEGER NOT NULL REFERENCES prescriptions(id) ON DELETE CASCADE,\n  drug_name TEXT NOT NULL,\n  dosage TEXT NOT NULL,\n  PRIMARY KEY (prescription_id, drug_name)\n);",
          explanation: {
            ar: "جدول ربط وصفة ودواء يحمل حقيقة العلاقة: الجرعة.",
            en: "A prescription-drug junction carrying the relationship fact: dosage.",
          },
          expectedOutput: "Dosage belongs to the pairing, not the drug alone.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المفتاح المركب يمنع التكرار",
            en: "Note: composite key prevents duplicates",
          },
          body: {
            ar: "مفتاح (prescription_id, drug_name) يمنع تكرار الدواء نفسه في الوصفة الواحدة بنيويًا.",
            en: "The (prescription_id, drug_name) key structurally prevents repeating a drug in one prescription.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة قيم داخل عمود واحد",
          en: "Mistake: a list of values in one column",
        },
        body: {
          ar: "أرقام هواتف مفصولة بفواصل لا تُبحث ولا تُقيّد ولا تُربط؛ خاصية متعددة تعني جدولًا.",
          en: "Comma-separated phones cannot be searched, constrained, or joined; multivalued means a table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف متسلسل افتراضي في كل مكان",
          en: "Mistake: cascading delete everywhere by default",
        },
        body: {
          ar: "حذف مريض يمحو مواعيده وفواتيره التاريخية كارثة محاسبية وقانونية؛ قرر لكل علاقة.",
          en: "Deleting a patient erasing historical appointments and invoices is an accounting and legal disaster; decide per relationship.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مفتاح خارجي بلا فهرس ولا قيد",
          en: "Mistake: foreign key without constraint discipline",
        },
        body: {
          ar: "عمود doctor_id بلا REFERENCES مجرد رقم قد يشير لفراغ؛ القيد هو الحارس لا الاسم.",
          en: "A doctor_id column without REFERENCES is just a number that may point nowhere; the constraint is the guard, not the name.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: حوّل مخطط مكتبة",
          en: "Exercise: map a library diagram",
        },
        prompt: {
          ar: "حوّل ER المكتبة (كتب ونسخ وأعضاء وإعارات) إلى جداول بمفاتيح أساسية وخارجية وسلوك حذف معلن لكل علاقة.",
          en: "Map the library ER (books, copies, members, loans) to tables with primary and foreign keys and declared delete behavior per relationship.",
        },
        requirements: {
          ar: ["تبرير سلوك حذف الإعارات التاريخية."],
          en: ["Justify historical loan delete behavior."],
        },
        hint: {
          ar: "الإعارة تاريخ لا يُمحى بحذف عضو.",
          en: "A loan is history not erased by deleting a member.",
        },
        solution: {
          language: "sql",
          code: "CREATE TABLE loans (\n  id INTEGER PRIMARY KEY,\n  copy_id INTEGER NOT NULL REFERENCES copies(id) ON DELETE RESTRICT,\n  member_id INTEGER NOT NULL REFERENCES members(id) ON DELETE RESTRICT,\n  loaned_at TEXT NOT NULL, returned_at TEXT\n);",
          explanation: {
            ar: "RESTRICT يحمي التاريخ من الحذف العرضي.",
            en: "RESTRICT protects history from accidental deletion.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: تخصص مركبات",
          en: "Exercise: vehicle specialization",
        },
        prompt: {
          ar: "مركبات: سيارات وشاحنات ودراجات بخصائص مشتركة وخاصة. اختر تمثيل تخصص وبرره بقيود واستعلامات.",
          en: "Vehicles: cars, trucks, motorcycles with shared and specific attributes. Choose a specialization representation and justify by constraints and queries.",
        },
        requirements: {
          ar: ["ذكر استعلام غالب واحد على الأقل."],
          en: ["Name at least one dominant query."],
        },
        hint: {
          ar: "لوحة ورقم هيكل مشتركان؛ حمولة الشاحنة خاصة.",
          en: "Plate and VIN are shared; truck payload is specific.",
        },
        solution: {
          language: "text",
          code: "Base vehicles(id, plate UNIQUE, vin UNIQUE, year) + cars/trucks/motorcycles\nsharing id as PK/FK. Common constraints once; type facts strict;\nfleet-wide query hits base, type query joins subtype.",
          explanation: {
            ar: "أساس وفرعيات بمفتاح مشترك يوازن القيود والمرونة.",
            en: "Base plus subtypes balances constraints and flexibility.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الكيان القوي جدول، والضعيف جدول بمفتاح مالكه مركبًا.",
      "المفتاح الخارجي يعيش في جهة الكثير دائمًا.",
      "كثير-لكثير جدول ربط يحمل حقائق العلاقة.",
      "سلوك الحذف قرار عمل يُعلن لكل علاقة.",
      "راجع التحويل عكسيًا من الجداول إلى المخطط.",
    ],
    takeawaysEn: [
      "Strong entity is a table; weak entity keys through its owner.",
      "The foreign key always lives on the many side.",
      "Many-to-many is a junction table carrying relationship facts.",
      "Delete behavior is a business decision declared per relationship.",
      "Reverse-check from tables back to diagram.",
    ],
    glossary: [
      {
        term: "Junction table",
        definition: {
          ar: "جدول ربط يمثل كثير-لكثير ويحمل حقائقها.",
          en: "Table representing many-to-many with its facts.",
        },
      },
      {
        term: "Composite key",
        definition: {
          ar: "مفتاح مركب من عمودين أو أكثر.",
          en: "Key made of two or more columns.",
        },
      },
      {
        term: "Cascade delete",
        definition: {
          ar: "حذف متسلسل يزيل الأبناء مع الأب.",
          en: "Deleting children along with the parent.",
        },
      },
      {
        term: "Specialization",
        definition: {
          ar: "تخصص: أنواع فرعية تحت كيان عام.",
          en: "Subtypes under a general entity.",
        },
      },
      {
        term: "Discriminator",
        definition: {
          ar: "مميز جزئي يكمل هوية الكيان الضعيف.",
          en: "Partial identifier completing a weak entity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "-- Sanad Academy — Database Fundamentals demo: clinic core schema\nCREATE TABLE specialties (id INTEGER PRIMARY KEY, name TEXT NOT NULL UNIQUE);\nCREATE TABLE patients (id INTEGER PRIMARY KEY, full_name TEXT NOT NULL, phone TEXT NOT NULL UNIQUE);\nCREATE TABLE doctors (\n  id INTEGER PRIMARY KEY, full_name TEXT NOT NULL,\n  specialty_id INTEGER NOT NULL REFERENCES specialties(id)\n);\nCREATE TABLE appointments (\n  id INTEGER PRIMARY KEY,\n  patient_id INTEGER NOT NULL REFERENCES patients(id),\n  doctor_id INTEGER NOT NULL REFERENCES doctors(id),\n  starts_at TEXT NOT NULL, status TEXT NOT NULL DEFAULT 'confirmed'\n);\nSELECT 'clinic schema ready';",
    quiz: [
      {
        questionAr:
          "طبيب له مواعيد كثيرة وكل موعد لطبيب واحد. أين يعيش المفتاح الخارجي؟",
        questionEn:
          "A doctor has many appointments; each appointment one doctor. Where does the foreign key live?",
        optionsAr: [
          "في جدول الأطباء كقائمة",
          "في جدول منفصل دائمًا",
          "لا مفتاح خارجي",
          "في جدول المواعيد جهة الكثير",
        ],
        optionsEn: [
          "In doctors as a list",
          "Always in a separate table",
          "No foreign key",
          "In appointments, the many side",
        ],
        answer: 3,
        explanationAr: "جهة الكثير تحمل الإشارة إلى الواحد.",
        explanationEn: "The many side carries the reference to the one.",
      },
      {
        questionAr:
          "وصفة وأدوية كثيرة وكل دواء في وصفات كثيرة مع جرعة. التمثيل؟",
        questionEn:
          "A prescription has many drugs; each drug in many prescriptions with a dosage. Representation?",
        optionsAr: [
          "جدول ربط بمفتاحين وعمود جرعة",
          "عمود أدوية نصي",
          "تكرار الوصفة لكل دواء بلا مفتاح",
          "حذف الجرعة",
        ],
        optionsEn: [
          "Junction table with two keys and a dosage column",
          "Text drugs column",
          "Repeat prescription per drug, no key",
          "Drop the dosage",
        ],
        answer: 0,
        explanationAr: "الجرعة حقيقة العلاقة فتعيش في جدول الربط.",
        explanationEn:
          "Dosage is a relationship fact, so it lives in the junction.",
      },
      {
        questionAr:
          "حذف فاتورة يجب أن يزيل بنودها، وحذف طبيب له تاريخ يجب أن يُرفض. هذا قرار؟",
        questionEn:
          "Deleting an invoice must remove its lines; deleting a doctor with history must be refused. This is?",
        optionsAr: ["فهرسة", "سلوك حذف معلن لكل علاقة", "تطبيع", "تشفير"],
        optionsEn: [
          "Indexing",
          "Declared delete behavior per relationship",
          "Normalization",
          "Encryption",
        ],
        answer: 1,
        explanationAr: "CASCADE للبنود وRESTRICT للتاريخ قرارا عمل مختلفان.",
        explanationEn:
          "CASCADE for lines and RESTRICT for history are different business decisions.",
      },
      {
        questionAr:
          "أرقام هواتف متعددة لمريض محفوظة بفواصل في عمود. المشكلة والعلاج؟",
        questionEn:
          "Multiple patient phones stored comma-separated in one column. Problem and cure?",
        optionsAr: [
          "النص طويل؛ اختصره",
          "لا مشكلة",
          "لا بحث ولا قيد؛ جدول هواتف منفصل بمفتاح مركب",
          "حوّلها رقمًا واحدًا",
        ],
        optionsEn: [
          "Text is long; shorten it",
          "No problem",
          "No search or constraint; separate phones table with composite key",
          "Convert to one number",
        ],
        answer: 2,
        explanationAr: "الخاصية متعددة القيم تصبح جدولًا في التحويل العلائقي.",
        explanationEn:
          "A multivalued attribute becomes a table in relational mapping.",
      },
    ],
  },
];
