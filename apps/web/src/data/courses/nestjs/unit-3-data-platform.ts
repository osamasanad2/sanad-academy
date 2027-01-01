import type { CourseLesson } from "@/data/course-types";

export const nestjsUnit3Lessons: CourseLesson[] = [
  {
    slug: "database-typeorm-vs-prisma",
    titleAr:
      "قاعدة البيانات: TypeORM أم Prisma؟ (Database Choice) إعداد PostgreSQL واتصال آمن",
    titleEn:
      "Database: TypeORM or Prisma? PostgreSQL setup and safe connection",
    summaryAr:
      "مقارنة عملية بين TypeORM وPrisma داخل NestJS، اختيار مبرر، وإعداد PostgreSQL باتصال من البيئة وتجميع اتصالات.",
    summaryEn:
      "Practical TypeORM vs Prisma comparison inside NestJS, a justified choice, and PostgreSQL setup with env-based connection and pooling.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/techniques/database",
    prerequisitesAr: ["الوحدة السابقة: API آمن بلا قاعدة بعد."],
    prerequisitesEn: ["Previous unit: secure API, no database yet."],
    objectivesAr: [
      "مقارنة TypeORM وPrisma بمعايير: أنواع وهجرات واستعلامات وفريق.",
      "إعداد وحدة قاعدة بيانات NestJS باتصال PostgreSQL.",
      "قراءة سلسلة الاتصال من البيئة لا من الشيفرة.",
      "فهم تجميع الاتصالات وحدوده عند التوسع.",
      "التحقق من الاتصال بفحص صحة قاعدة.",
    ],
    objectivesEn: [
      "Compare TypeORM and Prisma by types, migrations, queries, team.",
      "Set up NestJS database module with PostgreSQL connection.",
      "Read connection string from environment, not code.",
      "Understand connection pooling and its limits at scale.",
      "Verify connection with a database health check.",
    ],
    explanationAr: [
      "TypeORM مكتبة ORM كلاسيكية بمزخرفات كيانات ومستودعات، تكاملها مع NestJS رسمي وعميق. Prisma جيل أحدث: مخطط schema.prisma يولّد عميلًا بأنواع صارمة ممتازة وهجرات مريحة. كلاهما فوق PostgreSQL في كورسنا؛ الفرق تجربة مطور لا قدرة قاعدة.",
      "اختيارنا التعليمي: Prisma للمشروع الختامي لصرامة أنواعه ووضوح مخططه، مع إتقان مفاهيم TypeORM لأن فرقًا كثيرة تستخدمه. المفاهيم واحدة: نموذج وهجرة واستعلام ومعاملة؛ الأداة تتغير والمفاهيم تبقى.",
      "الاتصال بسلسلة من البيئة DATABASE_URL، وتجميع اتصالات (Pool) يعيد استخدام اتصالات مفتوحة بدل فتح واحد لكل طلب. حد التجميع × عدد النسخ يجب ألا يتجاوز حد القاعدة؛ معادلة توسع أساسية.",
    ],
    explanationEn: [
      "TypeORM is a classic ORM with entity decorators and repositories, officially and deeply integrated with NestJS. Prisma is a newer generation: a schema.prisma generating a client with excellent strict types and comfortable migrations. Both sit on PostgreSQL here; the difference is developer experience, not database capability.",
      "Our teaching choice: Prisma for the capstone for its type strictness and clear schema, while mastering TypeORM concepts because many teams use it. Concepts are one: model, migration, query, transaction; tools change, concepts stay.",
      "Connection via DATABASE_URL from environment, and a pool reusing open connections instead of one per request. Pool limit × instance count must not exceed the database limit; a core scaling equation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أبسط إعداد Prisma داخل NestJS: خدمة عميل تُحقن.",
            "شرح سطرًا سطرًا: (1) PrismaService يرث عميل Prisma المولّد من المخطط. (2) ‎@Injectable‎ يجعله مزودًا قابلًا للحقن. (3) OnModuleInit يتصل عند إقلاع الوحدة. (4) سلسلة الاتصال من DATABASE_URL في البيئة.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Simplest Prisma setup in NestJS: an injectable client service.",
            "Line by line: (1) PrismaService extends the client generated from schema. (2) @Injectable makes it an injectable provider. (3) OnModuleInit connects at module startup. (4) Connection string from DATABASE_URL in environment.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import { Injectable, OnModuleInit } from '@nestjs/common';\nimport { PrismaClient } from '@prisma/client';\n\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() {\n    await this.$connect();\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "[Nest] PrismaService connected to PostgreSQL",
        },
      },
      {
        title: {
          ar: "مخطط Prisma الأول (First Prisma Schema)",
          en: "First Prisma schema",
        },
        paragraphs: {
          ar: [
            "المخطط يعلن النماذج وعلاقاتها بلغة واضحة، وprisma generate يولّد عميلًا بأنواع مطابقة. كل تغيير مخطط يمر بهجرة في الدرس بعد التالي، لا تعديل يدوي على قاعدة الإنتاج.",
          ],
          en: [
            "The schema declares models and relations in clear language; prisma generate produces a matching typed client. Every schema change goes through a migration next lessons, never manual edits on production.",
          ],
        },
        code: {
          language: "prisma",
          snippet:
            "model Task {\n  id        Int      @id @default(autoincrement())\n  title     String\n  done      Boolean  @default(false)\n  ownerId   Int\n  owner     User     @relation(fields: [ownerId], references: [id])\n  createdAt DateTime @default(now())\n}",
          explanation: {
            ar: "نموذج وعلاقة مالك وقيم افتراضية في مكان واحد.",
            en: "Model, owner relation, defaults in one place.",
          },
          expectedOutput: "prisma generate -> Generated Prisma Client",
        },
      },
      {
        title: {
          ar: "بديل TypeORM بالمفاهيم نفسها (TypeORM Equivalent)",
          en: "TypeORM equivalent, same concepts",
        },
        paragraphs: {
          ar: [
            "كيان TypeORM بمزخرفات أعمدة وعلاقة، ووحدة TypeOrmModule.forRootAsync تقرأ الإعداد. إن عملت بفريق TypeORM نقلت المفاهيم حرفيًا: كيان يقابل نموذجًا ومستودع يقابل عميلًا.",
          ],
          en: [
            "A TypeORM entity with column and relation decorators, and TypeOrmModule.forRootAsync reading config. In a TypeORM team you transfer concepts literally: entity ↔ model, repository ↔ client.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Entity()\nexport class Task {\n  @PrimaryGeneratedColumn() id: number;\n  @Column() title: string;\n  @Column({ default: false }) done: boolean;\n  @ManyToOne(() => User, (user) => user.tasks)\n  owner: User;\n}",
          explanation: {
            ar: "نفس النموذج بمزخرفات بدل مخطط.",
            en: "Same model with decorators instead of schema.",
          },
          expectedOutput: "TypeOrmModule connected; Task repository ready",
        },
        table: {
          title: {
            ar: "جدول قرار: TypeORM أم Prisma؟",
            en: "Decision table: TypeORM or Prisma?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أنواع صارمة ومخطط واضح",
                "Prisma",
                "عميل مولّد يمنع أخطاء استعلام",
              ],
              cellsEn: [
                "Strict types, clear schema",
                "Prisma",
                "Generated client prevents query errors",
              ],
            },
            {
              cellsAr: [
                "فريق خبير TypeORM أصلًا",
                "TypeORM",
                "لا تبدّل أداة بلا سبب منتج",
              ],
              cellsEn: [
                "Team already TypeORM-expert",
                "TypeORM",
                "No tool switch without product reason",
              ],
            },
            {
              cellsAr: [
                "استعلامات SQL معقدة كثيرة",
                "أي منهما مع SQL خام محسوب",
                "القاعدة هي القدرة لا ORM",
              ],
              cellsEn: [
                "Many complex SQL queries",
                "Either with measured raw SQL",
                "Database is capability, not ORM",
              ],
            },
            {
              cellsAr: [
                "نماذج نشطة Active Record",
                "TypeORM BaseEntity",
                "نمط مألوف لفرق Rails وLaravel",
              ],
              cellsEn: [
                "Active Record style",
                "TypeORM BaseEntity",
                "Familiar to Rails/Laravel teams",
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
          ar: "سلسلة اتصال بكلمة مرور في Git",
          en: "Connection string with password in Git",
        },
        body: {
          ar: "تسرب قاعدة كامل؛ بيئة فقط وتدوير عند التسرب.",
          en: "Full database leak; environment only, rotate on leak.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "synchronize=true في الإنتاج",
          en: "synchronize=true in production",
        },
        body: {
          ar: "TypeORM قد يحذف أعمدة تلقائيًا؛ هجرات صريحة فقط في الإنتاج.",
          en: "TypeORM may auto-drop columns; explicit migrations only in production.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجميع اتصالات بلا حساب نسخ",
          en: "Pool without instance math",
        },
        body: {
          ar: "عشر نسخ × 20 اتصالًا تتجاوز حد القاعدة فترفض اتصالات.",
          en: "Ten instances × 20 connections exceed DB limit and get refused.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فحص صحة قاعدة",
          en: "Exercise: database health check",
        },
        prompt: {
          ar: "أضف /health/db ينفذ SELECT 1 عبر Prisma ويرد حالة وزمنًا.",
          en: "Add /health/db running SELECT 1 via Prisma returning status and latency.",
        },
        requirements: {
          ar: ["استعلام خام آمن ثابت", "زمن مقاس"],
          en: ["Safe constant raw query", "Measured latency"],
        },
        hint: {
          ar: "$queryRaw مع قالب ثابت لا مدخل مستخدم.",
          en: "$queryRaw with constant template, no user input.",
        },
        solution: {
          language: "typescript",
          code: "const start = Date.now();\nawait this.prisma.$queryRaw`SELECT 1`;\nreturn { db: 'ok', ms: Date.now() - start };",
          explanation: {
            ar: "اتصال مثبت باستعلام حقيقي.",
            en: "Connection proven by real query.",
          },
        },
      },
      {
        title: { ar: "تمرين: قرار موثق", en: "Exercise: documented choice" },
        prompt: {
          ar: "اكتب قرار TypeORM أو Prisma لفريقك بثلاثة معايير وثمن الاختيار.",
          en: "Write a TypeORM-or-Prisma decision for your team with three criteria and cost.",
        },
        requirements: {
          ar: ["معايير فريق وأنواع وهجرات", "ثمن صريح"],
          en: ["Team, types, migrations criteria", "Explicit cost"],
        },
        hint: {
          ar: "جدول قرار الدرس نقطة بدء.",
          en: "Lesson decision table is the start.",
        },
        solution: {
          language: "typescript",
          code: "// Decision: Prisma. Strict generated types; clear schema;\n// migrations fit CI. Cost: team learns schema language.",
          explanation: {
            ar: "قرار بمعايير لا بانطباع.",
            en: "Decision by criteria, not vibe.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Prisma أنواع ومخطط، TypeORM مزخرفات وتكامل عميق.",
      "المفاهيم واحدة والأداة تتغير.",
      "اتصال من البيئة وتجميع محسوب النسخ.",
      "لا synchronize في الإنتاج أبدًا.",
      "فحص صحة باستعلام حقيقي.",
    ],
    takeawaysEn: [
      "Prisma types/schema; TypeORM decorators/deep integration.",
      "Concepts are one; tool changes.",
      "Env connection, pool sized by instances.",
      "Never synchronize in production.",
      "Health check with a real query.",
    ],
    glossary: [
      {
        term: "ORM",
        definition: {
          ar: "ربط كائنات بجداول قاعدة بيانات.",
          en: "Mapping objects to database tables.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "مخطط يعلن النماذج والعلاقات.",
          en: "Declares models and relations.",
        },
      },
      {
        term: "Connection pool",
        definition: {
          ar: "تجميع اتصالات يعاد استخدامها.",
          en: "Reusable connection pool.",
        },
      },
      {
        term: "Entity",
        definition: {
          ar: "كيان يقابل جدولًا في TypeORM.",
          en: "TypeORM class mapping a table.",
        },
      },
      {
        term: "Migration",
        definition: {
          ar: "هجرة تغيير مخطط موثقة وقابلة للمراجعة.",
          en: "Documented reviewable schema change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "import { Injectable, OnModuleInit } from '@nestjs/common';\nimport { PrismaClient } from '@prisma/client';\n\n@Injectable()\nexport class PrismaService extends PrismaClient implements OnModuleInit {\n  async onModuleInit() {\n    await this.$connect();\n  }\n}",
    quiz: [
      {
        questionAr: "synchronize=true على قاعدة إنتاج. الخطر؟",
        questionEn: "synchronize=true on production database. Danger?",
        optionsAr: [
          "حذف أعمدة وبيانات تلقائيًا عند اختلاف النموذج",
          "بطء فقط",
          "لا خطر",
          "منفذ إضافي",
        ],
        optionsEn: [
          "Auto-dropping columns/data when model differs",
          "Only slowness",
          "No danger",
          "Extra port",
        ],
        answer: 0,
        explanationAr: "هجرات صريحة مراجعة في الإنتاج.",
        explanationEn: "Explicit reviewed migrations in production.",
      },
      {
        questionAr: "10 نسخ تطبيق بتجميع 20 وحد قاعدة 100. النتيجة؟",
        questionEn: "10 app instances, pool 20, DB limit 100. Result?",
        optionsAr: [
          "يعمل دائمًا",
          "رفض اتصالات عند تجاوز 100",
          "يتوسع تلقائيًا",
          "يبطأ فقط",
        ],
        optionsEn: [
          "Always works",
          "Connection refusals beyond 100",
          "Auto-scales",
          "Only slows",
        ],
        answer: 1,
        explanationAr: "200 طلب اتصال مقابل حد 100.",
        explanationEn: "200 connection demand vs 100 limit.",
      },
      {
        questionAr: "فريق خبير TypeORM ومشروع مستقر. تبديل Prisma؟",
        questionEn: "TypeORM-expert team, stable project. Switch to Prisma?",
        optionsAr: [
          "نعم فورًا للحداثة",
          "نعم كل سنة",
          "لا بلا سبب منتج يقاس",
          "حسب الموضة",
        ],
        optionsEn: [
          "Yes immediately for modernity",
          "Yes yearly",
          "Not without a measured product reason",
          "By fashion",
        ],
        answer: 2,
        explanationAr: "تبديل الأداة كلفة بلا عائد مثبت.",
        explanationEn: "Tool switching costs without proven return.",
      },
      {
        questionAr: "DATABASE_URL في مستودع عام. أول إجراء؟",
        questionEn: "DATABASE_URL in public repo. First action?",
        optionsAr: [
          "حذف السطر فقط",
          "إخفاء المستودع",
          "تجاهل",
          "تدوير كلمة المرور فورًا ثم تنظيف",
        ],
        optionsEn: [
          "Delete line only",
          "Hide repo",
          "Ignore",
          "Rotate password immediately, then clean",
        ],
        answer: 3,
        explanationAr: "ما دخل Git مسرب حتى لو حُذف.",
        explanationEn: "Whatever entered Git is leaked even if deleted.",
      },
    ],
  },
  {
    slug: "repositories-relations-transactions",
    titleAr:
      "المستودعات والعلاقات والمعاملات (Repositories, Relations & Transactions): استعلام صحيح وذري",
    titleEn:
      "Repositories, relations, and transactions: correct atomic queries",
    summaryAr:
      "CRUD عبر Prisma بعلاقات وتضمين محسوب، وترقيم بمؤشر، ومعاملات ذرية لتحويل رصيد أو إنشاء طلب ببنوده دون نصف حالة.",
    summaryEn:
      "CRUD via Prisma with relations and measured includes, cursor pagination, and atomic transactions for balance transfer or order-with-items without half states.",
    duration: "75 دقيقة",
    source: "https://www.prisma.io/docs/orm/prisma-client/queries/crud",
    prerequisitesAr: ["الدرس السابق: اختيار قاعدة وإعدادها."],
    prerequisitesEn: ["Previous lesson: database choice and setup."],
    objectivesAr: [
      "تنفيذ CRUD كامل عبر عميل Prisma بأنواع صارمة.",
      "استعلام علاقات بتضمين محسوب وتجنب N+1.",
      "ترقيم بمؤشر ثابت تحت الإدخال المتزامن.",
      "تنفيذ معاملة ذرية متعددة الخطوات.",
      "استخدام فهارس وقيود فريدة من المخطط.",
    ],
    objectivesEn: [
      "Implement full CRUD via Prisma client with strict types.",
      "Query relations with measured includes, avoiding N+1.",
      "Cursor-paginate stably under concurrent inserts.",
      "Run an atomic multi-step transaction.",
      "Use indexes and unique constraints from schema.",
    ],
    explanationAr: [
      "عميل Prisma يولّد دوال لكل نموذج: create وfindMany وfindUnique وupdate وdelete بأنواع مدخل ومخرج صارمة. خطأ اسم حقل يظهر عند الترجمة لا عند طلب إنتاجي، وهذه قيمة التوليد.",
      "العلاقات تُجلب بـinclude أو select محسوب؛ جلب كل شيء دائمًا هدر وتسرب. مشكلة N+1: قائمة طلبات ثم استعلام لكل طلب لبنوده؛ الحل تضمين واحد أو تجميع، وقياس بعدد الاستعلامات في السجل.",
      "المعاملة (Transaction) تجعل خطوات متعددة ذرية: إنشاء طلب وبنوده وخصم مخزون ينجح كله أو يتراجع كله. ‎$transaction‎ التفاعلي ينفذ دالة بعميل معاملة، وأي رمي يلغي الكل.",
    ],
    explanationEn: [
      "Prisma client generates per-model methods: create, findMany, findUnique, update, delete with strict input/output types. A wrong field name appears at compile time, not on a production request; that is generation's value.",
      "Relations load via measured include or select; loading everything always is waste and leak. N+1 problem: list orders then a query per order for items; fix is one include or aggregation, measured by query count in logs.",
      "A transaction makes multiple steps atomic: creating order, items, and stock deduction all succeed or all roll back. Interactive $transaction runs a function with a transaction client; any throw cancels everything.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "إنشاء مهمة وقراءتها بعميل Prisma سطرين.",
            "شرح سطرًا سطرًا: (1) create يدرج صفًا ويرجع الكيان بأنواعه. (2) ownerId يربط المهمة بمالكها من الرمز. (3) findMany بشرط مالك وغير منجز. (4) ترتيب أحدث أولًا من القاعدة لا الذاكرة.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Creating and reading a task with Prisma client in two lines.",
            "Line by line: (1) create inserts a row and returns the typed entity. (2) ownerId links the task to its token owner. (3) findMany filtered by owner and not-done. (4) Newest-first ordering in database, not memory.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const task = await prisma.task.create({\n  data: { title: 'Ship API', ownerId: user.id },\n});\nconst mine = await prisma.task.findMany({\n  where: { ownerId: user.id, done: false },\n  orderBy: { createdAt: 'desc' },\n});",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'created {"id":1,"title":"Ship API","done":false} ; mine: 1 task',
        },
      },
      {
        title: {
          ar: "معاملة طلب وبنود ومخزون (Order Transaction)",
          en: "Order, items, and stock transaction",
        },
        paragraphs: {
          ar: [
            "إنشاء طلب دون خصم مخزون أو خصم دون طلب نصف حالة تفسد العمل. معاملة تفاعلية تجمع الخطوات وتتحقق من المخزون داخلها، وأي نقص يرمي فيتراجع الكل.",
          ],
          en: [
            "Creating an order without stock deduction, or deducting without order, is a corrupting half state. An interactive transaction joins steps and checks stock inside; any shortage throws and all rolls back.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "await prisma.$transaction(async (tx) => {\n  const product = await tx.product.findUnique({ where: { id: productId } });\n  if (!product || product.stock < qty) throw new BadRequestException('Out of stock');\n  await tx.product.update({ where: { id: productId }, data: { stock: { decrement: qty } } });\n  return tx.order.create({ data: { userId, productId, qty } });\n});",
          explanation: {
            ar: "ذرية كاملة: الكل أو لا شيء.",
            en: "Full atomicity: all or nothing.",
          },
          expectedOutput: "order created and stock decremented, or neither",
        },
      },
      {
        title: {
          ar: "ترقيم بمؤشر وتضمين محسوب (Cursor Pagination & Includes)",
          en: "Cursor pagination and measured includes",
        },
        paragraphs: {
          ar: [
            "ترقيم offset ينزاح تحت إدخال متزامن فيكرر أو يفقد عناصر؛ المؤشر cursor على معرف مرتب ثابت. وselect يختار حقولًا بعينها فلا تخرج تجزئة كلمة مرور مع مالك المهمة.",
          ],
          en: [
            "Offset pagination shifts under concurrent inserts, duplicating or losing items; cursor on ordered id is stable. select picks exact fields so no password hash leaves with a task owner.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const page = await prisma.task.findMany({\n  take: 20,\n  ...(cursor ? { cursor: { id: cursor }, skip: 1 } : {}),\n  orderBy: { id: 'asc' },\n  select: { id: true, title: true, owner: { select: { id: true, name: true } } },\n});",
          explanation: {
            ar: "مؤشر ثابت وحقول مختارة بلا تسرب.",
            en: "Stable cursor, selected fields, no leak.",
          },
          expectedOutput: "20 tasks with owner id+name only",
        },
        table: {
          title: {
            ar: "جدول قرار: استعلام صحيح؟",
            en: "Decision table: correct query?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة بعلاقاتها",
                "include أو select واحد",
                "يمنع N+1",
              ],
              cellsEn: [
                "List with relations",
                "One include or select",
                "Prevents N+1",
              ],
            },
            {
              cellsAr: ["خطوات يجب أن تذرّى", "$transaction", "الكل أو لا شيء"],
              cellsEn: [
                "Steps that must be atomic",
                "$transaction",
                "All or nothing",
              ],
            },
            {
              cellsAr: [
                "قائمة تنمو أثناء التصفح",
                "ترقيم مؤشر",
                "ثابت تحت الإدخال",
              ],
              cellsEn: [
                "List growing while browsing",
                "Cursor pagination",
                "Stable under inserts",
              ],
            },
            {
              cellsAr: [
                "بحث ببريد فريد",
                "findUnique وقيد فريد",
                "فهرس وسرعة وسلامة",
              ],
              cellsEn: [
                "Lookup by unique email",
                "findUnique and unique constraint",
                "Index, speed, integrity",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "N+1 صامت في قائمة", en: "Silent N+1 in a list" },
        body: {
          ar: "مئة طلب بمئة استعلام بنود؛ تضمين واحد وقياس سجل.",
          en: "A hundred orders, a hundred item queries; one include and log measurement.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطوات مالية بلا معاملة",
          en: "Financial steps without transaction",
        },
        body: {
          ar: "فشل منتصف الطريق يترك نصف حالة؛ ذرية دائمًا للمال والمخزون.",
          en: "Midway failure leaves half state; always atomic for money and stock.",
        },
      },
      {
        kind: "warning",
        title: { ar: "include لكل شيء دائمًا", en: "Include everything always" },
        body: {
          ar: "هدر وتسرب حقول؛ select محسوب بحسب الشاشة.",
          en: "Waste and field leak; measured select per screen.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تحويل رصيد ذري",
          en: "Exercise: atomic balance transfer",
        },
        prompt: {
          ar: "حوّل مبلغًا بين حسابين بمعاملة تتحقق من رصيد كافٍ داخلها.",
          en: "Transfer an amount between accounts in a transaction checking sufficient balance inside.",
        },
        requirements: {
          ar: ["خصم وإضافة ذريان", "رفض عند نقص"],
          en: ["Atomic debit and credit", "Reject on insufficiency"],
        },
        hint: {
          ar: "decrement وincrement داخل tx.",
          en: "decrement and increment inside tx.",
        },
        solution: {
          language: "typescript",
          code: "await prisma.$transaction(async (tx) => {\n  const from = await tx.account.findUnique({ where: { id: fromId } });\n  if (!from || from.balance < amount) throw new BadRequestException('Insufficient');\n  await tx.account.update({ where: { id: fromId }, data: { balance: { decrement: amount } } });\n  await tx.account.update({ where: { id: toId }, data: { balance: { increment: amount } } });\n});",
          explanation: {
            ar: "مال لا يضيع ولا يتضاعف.",
            en: "Money neither vanishes nor doubles.",
          },
        },
      },
      {
        title: { ar: "تمرين: كشف N+1", en: "Exercise: detect N+1" },
        prompt: {
          ar: "فعّل سجل استعلامات Prisma وعدّ استعلامات قائمة طلبات ببنودها قبل include وبعده.",
          en: "Enable Prisma query logging and count queries for orders-with-items before and after include.",
        },
        requirements: {
          ar: ["عدد قبل وبعد", "تضمين واحد"],
          en: ["Count before and after", "One include"],
        },
        hint: {
          ar: "log: ['query'] في عميل Prisma.",
          en: "log: ['query'] in Prisma client.",
        },
        solution: {
          language: "typescript",
          code: "// before: 1 + 50 queries ; after include: 2 queries",
          explanation: {
            ar: "قياس يثبت الإصلاح لا انطباع.",
            en: "Measurement proves the fix, not vibes.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عميل مولّد بأنواع تمنع أخطاء مبكرة.",
      "تضمين محسوب ضد N+1 والتسرب.",
      "معاملة ذرية للمال والمخزون والطلبات.",
      "مؤشر ثابت تحت نمو القائمة.",
      "قيود وفهارس من المخطط سلامة أخيرة.",
    ],
    takeawaysEn: [
      "Generated client types prevent early errors.",
      "Measured includes against N+1 and leaks.",
      "Atomic transactions for money, stock, orders.",
      "Stable cursor under list growth.",
      "Schema constraints and indexes as last integrity.",
    ],
    glossary: [
      {
        term: "Transaction",
        definition: {
          ar: "معاملة ذرية: الكل أو لا شيء.",
          en: "Atomic unit: all or nothing.",
        },
      },
      {
        term: "N+1",
        definition: {
          ar: "استعلام قائمة ثم استعلام لكل عنصر.",
          en: "List query plus one per item.",
        },
      },
      {
        term: "Cursor pagination",
        definition: {
          ar: "ترقيم بمؤشر آخر عنصر.",
          en: "Pagination by last-item cursor.",
        },
      },
      {
        term: "Include",
        definition: {
          ar: "تضمين علاقة في الاستعلام.",
          en: "Including a relation in query.",
        },
      },
      {
        term: "Unique constraint",
        definition: {
          ar: "قيد يمنع تكرار قيمة.",
          en: "Constraint preventing duplicate values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "const task = await prisma.task.create({\n  data: { title: 'Ship API', ownerId: user.id },\n});\nconst mine = await prisma.task.findMany({\n  where: { ownerId: user.id, done: false },\n  orderBy: { createdAt: 'desc' },\n});",
    quiz: [
      {
        questionAr: "طلب أُنشئ وفشل خصم المخزون فبقي طلب بلا مخزون. الإصلاح؟",
        questionEn:
          "Order created, stock deduction failed, order remains. Fix?",
        optionsAr: [
          "حذف يدوي لاحقًا",
          "معاملة ذرية تجمع الخطوتين",
          "إعادة محاولة عمياء",
          "تجاهل",
        ],
        optionsEn: [
          "Manual delete later",
          "Atomic transaction joining both steps",
          "Blind retry",
          "Ignore",
        ],
        answer: 1,
        explanationAr: "الكل أو لا شيء يمنع نصف الحالة.",
        explanationEn: "All-or-nothing prevents half state.",
      },
      {
        questionAr: "قائمة 50 طلبًا نفذت 51 استعلامًا. التشخيص؟",
        questionEn: "List of 50 orders ran 51 queries. Diagnosis?",
        optionsAr: [
          "قاعدة بطيئة فقط",
          "منفذ مزدحم",
          "N+1 يعالج بتضمين واحد",
          "JWT منتهٍ",
        ],
        optionsEn: [
          "Just slow database",
          "Busy port",
          "N+1 fixed by one include",
          "Expired JWT",
        ],
        answer: 2,
        explanationAr: "استعلام لكل عنصر علامة كلاسيكية.",
        explanationEn: "Query per item is the classic sign.",
      },
      {
        questionAr: "تصفح قائمة تنمو يكرر عناصر مع offset. البديل؟",
        questionEn:
          "Browsing a growing list duplicates with offset. Alternative?",
        optionsAr: [
          "offset أكبر",
          "بلا ترتيب",
          "جلب الكل",
          "ترقيم مؤشر على معرف مرتب",
        ],
        optionsEn: [
          "Bigger offset",
          "No ordering",
          "Fetch all",
          "Cursor pagination on ordered id",
        ],
        answer: 3,
        explanationAr: "المؤشر ثابت تحت الإدخال.",
        explanationEn: "Cursor is stable under inserts.",
      },
      {
        questionAr: "include مالك كامل أخرج passwordHash. الإصلاح؟",
        questionEn: "Full owner include leaked passwordHash. Fix?",
        optionsAr: [
          "select حقول بعينها أو DTO رد",
          "إخفاء في العميل",
          "HTTPS",
          "تسمية مختلفة",
        ],
        optionsEn: [
          "select exact fields or response DTO",
          "Hide in client",
          "HTTPS",
          "Different naming",
        ],
        answer: 0,
        explanationAr: "قائمة بيضاء للمخرج.",
        explanationEn: "Output allowlist.",
      },
    ],
  },
  {
    slug: "migrations-seeding-environments-data",
    titleAr:
      "الهجرات والبذر (Migrations & Seeding): تغيير مخطط آمن من التطوير إلى الإنتاج",
    titleEn:
      "Migrations and seeding: safe schema change from development to production",
    summaryAr:
      "هجرة موثقة لكل تغيير مخطط، نشر هجرات في CI/CD، بذر بيانات أساسية واختبارية، وتراجع آمن بتوسع وانكماش.",
    summaryEn:
      "A documented migration per schema change, migration deployment in CI/CD, seed data for basics and tests, and safe rollback via expand-and-contract.",
    duration: "75 دقيقة",
    source: "https://www.prisma.io/docs/orm/prisma-migrate",
    prerequisitesAr: ["الدرس السابق: مستودعات وعلاقات ومعاملات."],
    prerequisitesEn: [
      "Previous lesson: repositories, relations, transactions.",
    ],
    objectivesAr: [
      "إنشاء هجرة من تغيير مخطط ومراجعة SQL المولّد.",
      "نشر هجرات إنتاج بأمر deploy لا dev.",
      "بذر بيانات أساسية بلا تكرار عند إعادة التشغيل.",
      "تغيير عمود بتوسع وانكماش دون توقف.",
      "فصل بيانات بذر اختبار عن إنتاج.",
    ],
    objectivesEn: [
      "Create a migration from schema change and review generated SQL.",
      "Deploy production migrations with deploy, not dev.",
      "Seed baseline data idempotently on rerun.",
      "Change a column via expand-and-contract without downtime.",
      "Separate test seed data from production.",
    ],
    explanationAr: [
      "الهجرة (Migration) ملف SQL موثق يغير المخطط خطوة، يحفظ في Git ويراجع كشيفرة. prisma migrate dev ينشئ ويطبق محليًا، وmigrate deploy يطبق المعلّق في الإنتاج دون إنشاء جديد. تعديل قاعدة إنتاج يدويًا دين لا يُسدد.",
      "البذر (Seed) بيانات بداية: أدوار وصلاحيات ومدير أول وبيانات اختبار. بذر آمن يعاد تشغيله بلا تكرار عبر upsert بمفتاح فريد. بيانات اختبار وهمية لا تدخل إنتاجًا أبدًا.",
      "تغيير كاسر كإعادة تسمية عمود بتوسع وانكماش: أضف جديدًا، اكتب في الاثنين، انقل البيانات، اقرأ الجديد، ثم احذف القديم بهجرة لاحقة. نسخ تطبيق قديمة وجديدة تتعايش أثناء النشر.",
    ],
    explanationEn: [
      "A migration is a documented SQL file changing schema one step, kept in Git and reviewed like code. prisma migrate dev creates and applies locally; migrate deploy applies pending in production without creating new. Manual production edits are unpayable debt.",
      "Seeding is starting data: roles, permissions, first admin, test data. Safe seed reruns without duplication via upsert on a unique key. Fake test data never enters production.",
      "A breaking change like column rename uses expand-and-contract: add new, dual-write, backfill, read new, drop old in a later migration. Old and new app versions coexist during deployment.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "هجرة أولى من مخطط مهام إلى SQL مطبق.",
            "شرح سطرًا سطرًا: (1) migrate dev ينشئ هجرة ويطبقها محليًا. (2) الاسم init_tasks يوثق قصد التغيير. (3) ملف SQL المولّد يُراجع قبل الالتزام. (4) العميل يعاد توليده بأنواع المخطط الجديد.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "First migration from tasks schema to applied SQL.",
            "Line by line: (1) migrate dev creates and applies a migration locally. (2) Name init_tasks documents change intent. (3) Generated SQL is reviewed before commit. (4) Client regenerates with new schema types.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "npx prisma migrate dev --name init_tasks\n# creates prisma/migrations/<timestamp>_init_tasks/migration.sql\n# applies it to the dev database and regenerates the client",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput: "Your database is now in sync with your schema.",
        },
      },
      {
        title: {
          ar: "نشر هجرات في خط النشر (Deploying Migrations)",
          en: "Deploying migrations in the pipeline",
        },
        paragraphs: {
          ar: [
            "في CI/CD: migrate deploy قبل تشغيل نسخة التطبيق الجديدة، مع نسخة احتياطية قبل هجرة كاسرة. فشل هجرة يوقف النشر لا يمرره نصف مطبق.",
          ],
          en: [
            "In CI/CD: migrate deploy before starting the new app version, with a backup before breaking migrations. A failed migration stops deployment, never half-applies through.",
          ],
        },
        code: {
          language: "bash",
          snippet: "npx prisma migrate deploy\nnpm run start:prod",
          explanation: {
            ar: "تطبيق المعلّق فقط بلا إنشاء جديد.",
            en: "Applies pending only, creates nothing new.",
          },
          expectedOutput: "All migrations have been successfully applied.",
        },
      },
      {
        title: {
          ar: "بذر آمن قابل لإعادة التشغيل (Idempotent Seed)",
          en: "Idempotent seed",
        },
        paragraphs: {
          ar: [
            "upsert على بريد المدير أو اسم الدور يجعل إعادة البذر آمنة. كلمة مرور مدير أول من بيئة وتُغيّر فورًا، لا ثابتة في شيفرة.",
          ],
          en: [
            "Upsert on admin email or role name makes reseeding safe. First admin password from environment, changed immediately, never constant in code.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "await prisma.role.upsert({\n  where: { name: 'admin' },\n  update: {},\n  create: { name: 'admin' },\n});",
          explanation: {
            ar: "مفتاح فريد يمنع التكرار.",
            en: "Unique key prevents duplication.",
          },
          expectedOutput: "seed run twice -> still one admin role",
        },
        table: {
          title: {
            ar: "جدول قرار: تغيير مخطط آمن؟",
            en: "Decision table: safe schema change?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة عمود اختياري",
                "هجرة واحدة مباشرة",
                "غير كاسر للنسخ القديمة",
              ],
              cellsEn: [
                "Add optional column",
                "One direct migration",
                "Non-breaking for old versions",
              ],
            },
            {
              cellsAr: [
                "إعادة تسمية عمود",
                "توسع وانكماش متعدد الخطوات",
                "تعايش نسخ أثناء نشر",
              ],
              cellsEn: [
                "Rename a column",
                "Multi-step expand-contract",
                "Versions coexist during deploy",
              ],
            },
            {
              cellsAr: [
                "حذف عمود مستخدم",
                "إيقاف قراءة ثم هجرة حذف لاحقة",
                "لا كسر فوري",
              ],
              cellsEn: [
                "Drop a used column",
                "Stop reading, later drop migration",
                "No instant break",
              ],
            },
            {
              cellsAr: [
                "بيانات أدوار أساسية",
                "بذر upsert",
                "إعادة آمنة بلا تكرار",
              ],
              cellsEn: [
                "Baseline role data",
                "Upsert seed",
                "Safe rerun, no duplicates",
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
          ar: "تعديل هجرة مطبقة في إنتاج",
          en: "Editing an applied production migration",
        },
        body: {
          ar: "تاريخ الهجرات يتناقض بين بيئات؛ هجرة جديدة تصحح دائمًا.",
          en: "Migration history diverges between environments; always a new corrective migration.",
        },
      },
      {
        kind: "warning",
        title: { ar: "migrate dev على إنتاج", en: "migrate dev on production" },
        body: {
          ar: "قد يعيد ضبط قاعدة؛ deploy فقط في الإنتاج.",
          en: "May reset the database; deploy only in production.",
        },
      },
      {
        kind: "warning",
        title: { ar: "بذر وهمي في إنتاج", en: "Fake seed in production" },
        body: {
          ar: "مستخدمون وهميون ببيانات معروفة ثغرة؛ افصل البذور بالبيئة.",
          en: "Fake users with known data are a hole; separate seeds by environment.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: هجرة إضافة حالة",
          en: "Exercise: add-status migration",
        },
        prompt: {
          ar: "أضف status لمهام بقيمة افتراضية، أنشئ هجرة وراجع SQL وطبقها.",
          en: "Add status to tasks with a default, create migration, review SQL, apply.",
        },
        requirements: {
          ar: ["قيمة افتراضية آمنة", "SQL مراجع"],
          en: ["Safe default", "Reviewed SQL"],
        },
        hint: {
          ar: "عمود جديد بقيمة افتراضية غير كاسر.",
          en: "New column with default is non-breaking.",
        },
        solution: {
          language: "bash",
          code: "npx prisma migrate dev --name add_task_status",
          explanation: {
            ar: "تغيير موثق قابل للمراجعة.",
            en: "Documented reviewable change.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توسع وانكماش",
          en: "Exercise: expand and contract",
        },
        prompt: {
          ar: "خطط إعادة تسمية fullName إلى name بأربع خطوات نشر متعايشة.",
          en: "Plan renaming fullName to name in four coexisting deployment steps.",
        },
        requirements: {
          ar: ["إضافة وكتابة مزدوجة", "نقل ثم حذف لاحق"],
          en: ["Add and dual-write", "Backfill then later drop"],
        },
        hint: {
          ar: "لا خطوة تكسر نسخة عاملة.",
          en: "No step breaks a running version.",
        },
        solution: {
          language: "typescript",
          code: "// 1 add name nullable; 2 dual-write + backfill;\n// 3 read name; 4 drop fullName in later migration",
          explanation: {
            ar: "نشر بلا توقف ولا كسر.",
            en: "Deployment without downtime or breakage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كل تغيير مخطط هجرة مراجعة في Git.",
      "dev محليًا وdeploy إنتاجيًا فقط.",
      "بذر upsert آمن الإعادة وبيئة مفصولة.",
      "الكاسر بتوسع وانكماش متعايش.",
      "هجرة مطبقة لا تُعدّل أبدًا.",
    ],
    takeawaysEn: [
      "Every schema change is a reviewed Git migration.",
      "dev locally, deploy in production only.",
      "Idempotent upsert seed, environment-separated.",
      "Breaking changes via coexisting expand-contract.",
      "Applied migrations are never edited.",
    ],
    glossary: [
      {
        term: "Migration",
        definition: {
          ar: "هجرة تغيير مخطط موثقة.",
          en: "Documented schema-change step.",
        },
      },
      {
        term: "Seed",
        definition: {
          ar: "بذر بيانات بداية أساسية.",
          en: "Baseline starting data.",
        },
      },
      {
        term: "Expand-contract",
        definition: {
          ar: "توسع وانكماش لتغيير بلا توقف.",
          en: "Zero-downtime change pattern.",
        },
      },
      {
        term: "Idempotent",
        definition: {
          ar: "آمن إعادة التشغيل بلا أثر مضاعف.",
          en: "Safe to rerun without double effect.",
        },
      },
      {
        term: "Backfill",
        definition: {
          ar: "نقل بيانات قديمة لعمود جديد.",
          en: "Moving old data to new column.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "npx prisma migrate dev --name init_tasks\n# creates prisma/migrations/<timestamp>_init_tasks/migration.sql\n# applies it to the dev database and regenerates the client",
    quiz: [
      {
        questionAr: "هجرة مطبقة في إنتاج فيها خطأ. الإصلاح؟",
        questionEn: "Applied production migration has a mistake. Fix?",
        optionsAr: [
          "تعديل الملف ودفع قسري",
          "حذف تاريخ الهجرات",
          "هجرة جديدة تصحح، لا تعديل المطبقة",
          "تعديل قاعدة يدويًا",
        ],
        optionsEn: [
          "Edit file and force push",
          "Delete migration history",
          "New corrective migration, never edit applied",
          "Manual database edit",
        ],
        answer: 2,
        explanationAr: "التاريخ المتسق بين البيئات سلامة.",
        explanationEn: "Consistent history across environments is safety.",
      },
      {
        questionAr: "أمر هجرات الإنتاج الصحيح؟",
        questionEn: "Correct production migration command?",
        optionsAr: [
          "prisma migrate dev",
          "prisma db push --force-reset",
          "تعديل يدوي",
          "prisma migrate deploy",
        ],
        optionsEn: [
          "prisma migrate dev",
          "prisma db push --force-reset",
          "Manual edit",
          "prisma migrate deploy",
        ],
        answer: 3,
        explanationAr: "deploy يطبق المعلّق فقط.",
        explanationEn: "deploy applies pending only.",
      },
      {
        questionAr: "إعادة تسمية عمود أثناء نشر متدحرج. النمط؟",
        questionEn: "Renaming a column during rolling deploy. Pattern?",
        optionsAr: [
          "توسع وانكماش بأربع خطوات",
          "إعادة تسمية مباشرة",
          "إيقاف الموقع يومًا",
          "حذف وإعادة إنشاء",
        ],
        optionsEn: [
          "Four-step expand-contract",
          "Direct rename",
          "Stop site for a day",
          "Drop and recreate",
        ],
        answer: 0,
        explanationAr: "تعايش نسخ قديمة وجديدة.",
        explanationEn: "Old and new versions coexist.",
      },
      {
        questionAr: "بذر يعاد تشغيله فيكرر الأدوار. الإصلاح؟",
        questionEn: "Seed rerun duplicates roles. Fix?",
        optionsAr: [
          "حذف القاعدة كل مرة",
          "upsert بمفتاح فريد",
          "تشغيل مرة واحدة بحذر",
          "أسماء عشوائية",
        ],
        optionsEn: [
          "Drop database each time",
          "Upsert on unique key",
          "Run once carefully",
          "Random names",
        ],
        answer: 1,
        explanationAr: "إعادة آمنة بلا تكرار.",
        explanationEn: "Safe rerun without duplication.",
      },
    ],
  },
  {
    slug: "configuration-environments-secrets",
    titleAr:
      "الإعدادات والبيئات والأسرار (Configuration, Environments & Secrets): ConfigModule وتحقق عند الإقلاع",
    titleEn:
      "Configuration, environments, and secrets: ConfigModule and startup validation",
    summaryAr:
      "إعدادات من بيئة متحقق منها عند الإقلاع: فشل مبكر واضح بدل عطل غامض، وأسرار لا تدخل Git، وبيئات منفصلة بثقة.",
    summaryEn:
      "Environment configuration validated at startup: early clear failure instead of vague outage, secrets never in Git, and confidently separated environments.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/techniques/configuration",
    prerequisitesAr: ["الدرس السابق: هجرات وبذر."],
    prerequisitesEn: ["Previous lesson: migrations and seeding."],
    objectivesAr: [
      "إعداد ConfigModule عالمي يقرأ البيئة.",
      "التحقق من متغيرات إلزامية عند الإقلاع وفشل مبكر.",
      "فصل إعدادات تطوير واختبار وإنتاج.",
      "إدارة أسرار بلا Git وتدوير عند التسرب.",
      "حقن إعداد مكتوب الأنواع بدل قراءة process.env متناثرة.",
    ],
    objectivesEn: [
      "Set up a global ConfigModule reading the environment.",
      "Validate required variables at startup with early failure.",
      "Separate development, test, and production config.",
      "Manage secrets without Git and rotate on leak.",
      "Inject typed config instead of scattered process.env reads.",
    ],
    explanationAr: [
      "ConfigModule يقرأ ملف .env في التطوير ومتغيرات المنصة في الإنتاج، ويتيح ConfigService محقونة. قراءة process.env متناثرة في الشيفرة تجعل الإعداد غير قابل للجرد والاختبار؛ نقطة واحدة مكتوبة الأنواع أفضل.",
      "التحقق عند الإقلاع (Startup Validation) بمخطط Joi أو class-validator: متغير ناقص أو منفذ غير رقمي يفشل الإقلاع برسالة تسمي المتغير، بدل خدمة تعمل ثم تنهار عند أول طلب دفع. فشل مبكر صريح رحمة تشغيلية.",
      "الأسرار (Secrets) في مدير أسرار المنصة لا في Git ولا في صورة حاوية. ‎.env.example‎ يوثق الأسماء بقيم وهمية. تسرب سر يعني تدويره فورًا لا حذف سطر.",
    ],
    explanationEn: [
      "ConfigModule reads .env in development and platform variables in production, exposing injectable ConfigService. Scattered process.env reads make config unauditable and untestable; one typed point is better.",
      "Startup validation with a Joi or class-validator schema: a missing variable or non-numeric port fails startup naming the variable, instead of a service running then crashing on first payment request. Early explicit failure is operational mercy.",
      "Secrets live in the platform secret manager, not Git or container image. .env.example documents names with dummy values. A leaked secret means immediate rotation, not line deletion.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "قراءة منفذ وسر JWT من خدمة إعداد محقونة.",
            "شرح سطرًا سطرًا: (1) ConfigService محقونة لا قراءة عالمية متناثرة. (2) المنفذ افتراضي آمن عند الغياب. (3) سر JWT إلزامي بـgetOrThrow يفشل مبكرًا. (4) أنواع واضحة لمستهلكي الإعداد.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Reading port and JWT secret from injected config service.",
            "Line by line: (1) ConfigService injected, not scattered global reads. (2) Port has a safe default when absent. (3) JWT secret required via getOrThrow, failing early. (4) Clear types for config consumers.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Injectable()\nexport class AppConfig {\n  constructor(private readonly config: ConfigService) {}\n\n  get port(): number {\n    return Number(this.config.get('PORT') ?? 3000);\n  }\n\n  get jwtSecret(): string {\n    return this.config.getOrThrow<string>('JWT_SECRET');\n  }\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            "PORT unset -> 3000 ; JWT_SECRET unset -> startup throws",
        },
      },
      {
        title: {
          ar: "تحقق مخطط عند الإقلاع (Schema Validation at Startup)",
          en: "Schema validation at startup",
        },
        paragraphs: {
          ar: [
            "مخطط تحقق يعلن كل متغير ونوعه وافتراضيه؛ ConfigModule.forRoot يرفض إقلاعًا ناقصًا. وثّق كل متغير جديد في ‎.env.example‎ بنفس الالتزام.",
          ],
          en: [
            "A validation schema declares every variable, type, and default; ConfigModule.forRoot refuses incomplete startup. Document each new variable in .env.example in the same commit.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "ConfigModule.forRoot({\n  isGlobal: true,\n  validationSchema: Joi.object({\n    NODE_ENV: Joi.string().valid('development', 'test', 'production').default('development'),\n    PORT: Joi.number().default(3000),\n    DATABASE_URL: Joi.string().required(),\n    JWT_SECRET: Joi.string().min(32).required(),\n  }),\n})",
          explanation: {
            ar: "فشل إقلاع يسمي الناقص بدقة.",
            en: "Startup failure naming the missing piece precisely.",
          },
          expectedOutput:
            'JWT_SECRET missing -> Error: "JWT_SECRET" is required',
        },
      },
      {
        title: {
          ar: "بيئات منفصلة بثقة (Separated Environments)",
          en: "Confidently separated environments",
        },
        paragraphs: {
          ar: [
            "قاعدة اختبار غير قاعدة إنتاج وسر اختبار غير سر إنتاج، وNODE_ENV يبدل سلوكًا محسوبًا كتسجيل مفصل. أخطر حادث: اختبار يمس قاعدة إنتاج لأن متغيرًا تسرب بين بيئات.",
          ],
          en: [
            "Test database is not production database, test secret is not production secret, and NODE_ENV switches measured behavior like verbose logging. Worst incident: a test touching production because a variable leaked between environments.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "# .env.example (committed, dummy values only)\nNODE_ENV=development\nPORT=3000\nDATABASE_URL=postgresql://user:password@localhost:5432/sanad_dev\nJWT_SECRET=replace-with-at-least-32-random-characters",
          explanation: {
            ar: "أسماء موثقة وقيم حقيقية خارج المستودع.",
            en: "Documented names, real values outside the repo.",
          },
          expectedOutput: ".env real values stay out of Git (.gitignore)",
        },
        table: {
          title: {
            ar: "جدول قرار: أين تعيش القيمة؟",
            en: "Decision table: where does the value live?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "سر إنتاج",
                "مدير أسرار المنصة",
                "تدوير ووصول مقيد وتدقيق",
              ],
              cellsEn: [
                "Production secret",
                "Platform secret manager",
                "Rotation, restricted access, audit",
              ],
            },
            {
              cellsAr: [
                "اسم متغير وشرحه",
                ".env.example في Git",
                "توثيق بلا قيم حقيقية",
              ],
              cellsEn: [
                "Variable name and explanation",
                ".env.example in Git",
                "Documentation without real values",
              ],
            },
            {
              cellsAr: [
                "قيمة تطوير محلية",
                ".env محلي متجاهل Git",
                "لا يغادر جهاز المطور",
              ],
              cellsEn: [
                "Local development value",
                "Local .env, Git-ignored",
                "Never leaves developer machine",
              ],
            },
            {
              cellsAr: [
                "ثابت عمل لا يتغير ببيئة",
                "شيفرة مكتوبة الأنواع",
                "مراجعة واختبار كشيفرة",
              ],
              cellsEn: [
                "Business constant, environment-invariant",
                "Typed code constant",
                "Reviewed and tested as code",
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
          ar: "سر في Git أو صورة حاوية",
          en: "Secret in Git or container image",
        },
        body: {
          ar: "كل من نسخ المستودع أو الصورة يملك السر؛ مدير أسرار وتدوير.",
          en: "Anyone copying repo or image owns the secret; secret manager and rotation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إقلاع ناجح بإعداد ناقص",
          en: "Successful startup with missing config",
        },
        body: {
          ar: "ينهار عند أول طلب حساس؛ تحقق مخطط يفشل مبكرًا واضحًا.",
          en: "Crashes on first sensitive request; schema validation fails early and clearly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قاعدة اختبار هي إنتاج",
          en: "Test database is production",
        },
        body: {
          ar: "اختبار حذف يمس بيانات حقيقية؛ فصل بيئات صارم وفحص اسم قاعدة.",
          en: "A delete test touches real data; strict environment separation and DB-name check.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مخطط تحقق كامل",
          en: "Exercise: full validation schema",
        },
        prompt: {
          ar: "أضف تحققًا لكل متغيرات مشروعك واختبر غياب كل إلزامي.",
          en: "Add validation for all project variables; test each required one's absence.",
        },
        requirements: {
          ar: ["رسالة تسمي المتغير", ".env.example محدث"],
          en: ["Message names variable", ".env.example updated"],
        },
        hint: {
          ar: "Joi أو class-validator في forRoot.",
          en: "Joi or class-validator in forRoot.",
        },
        solution: {
          language: "typescript",
          code: "validationSchema: Joi.object({ DATABASE_URL: Joi.string().required() })",
          explanation: {
            ar: "فشل مبكر واضح لا عطل غامض.",
            en: "Early clear failure, not vague outage.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حارس بيئة اختبار",
          en: "Exercise: test environment guard",
        },
        prompt: {
          ar: "امنع إقلاع اختبار إن احتوى DATABASE_URL كلمة prod.",
          en: "Block test startup if DATABASE_URL contains the word prod.",
        },
        requirements: {
          ar: ["فحص عند الإقلاع", "رسالة رفض واضحة"],
          en: ["Startup check", "Clear refusal message"],
        },
        hint: {
          ar: "تحقق مخصص بعد قراءة الإعداد.",
          en: "Custom validation after config read.",
        },
        solution: {
          language: "typescript",
          code: "if (process.env.NODE_ENV === 'test' && process.env.DATABASE_URL?.includes('prod')) {\n  throw new Error('Refusing to run tests against production database');\n}",
          explanation: {
            ar: "حادث كارثي يُمنع بسطرين.",
            en: "Catastrophic incident prevented in two lines.",
          },
        },
      },
    ],
    takeawaysAr: [
      "إعداد نقطة واحدة محقونة مكتوبة الأنواع.",
      "تحقق إقلاع يفشل مبكرًا مسميًا الناقص.",
      "أسرار في مدير أسرار لا Git.",
      ".env.example توثيق بقيم وهمية.",
      "بيئات مفصولة قاعدة وسرًا وسلوكًا.",
    ],
    takeawaysEn: [
      "One injected typed config point.",
      "Startup validation fails early naming the missing.",
      "Secrets in secret manager, not Git.",
      ".env.example documents with dummy values.",
      "Environments separated in DB, secret, behavior.",
    ],
    glossary: [
      {
        term: "ConfigModule",
        definition: {
          ar: "وحدة إعداد تقرأ البيئة وتحقنها.",
          en: "Reads environment and injects config.",
        },
      },
      {
        term: "Secret",
        definition: {
          ar: "قيمة حساسة ككلمة مرور أو مفتاح.",
          en: "Sensitive value like password or key.",
        },
      },
      {
        term: "Environment",
        definition: {
          ar: "بيئة تشغيل: تطوير أو اختبار أو إنتاج.",
          en: "Runtime environment: dev, test, production.",
        },
      },
      {
        term: "Startup validation",
        definition: {
          ar: "تحقق إعداد عند الإقلاع قبل الخدمة.",
          en: "Config validation at startup before serving.",
        },
      },
      {
        term: "Rotation",
        definition: {
          ar: "تدوير سر باستبداله وإبطال القديم.",
          en: "Replacing a secret and revoking old.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Injectable()\nexport class AppConfig {\n  constructor(private readonly config: ConfigService) {}\n\n  get port(): number {\n    return Number(this.config.get('PORT') ?? 3000);\n  }\n\n  get jwtSecret(): string {\n    return this.config.getOrThrow<string>('JWT_SECRET');\n  }\n}",
    quiz: [
      {
        questionAr: "خدمة أقلعت ثم انهارت عند أول دفع لنقص مفتاح. الإصلاح؟",
        questionEn:
          "Service started then crashed on first payment for missing key. Fix?",
        optionsAr: [
          "إعادة تشغيل أسرع",
          "تسجيل أكثر فقط",
          "مفتاح افتراضي في شيفرة",
          "تحقق مخطط عند الإقلاع يفشل مبكرًا",
        ],
        optionsEn: [
          "Faster restart",
          "Just more logging",
          "Default key in code",
          "Schema validation at startup failing early",
        ],
        answer: 3,
        explanationAr: "فشل واضح عند الإقلاع لا عند العميل.",
        explanationEn: "Clear failure at startup, not at the customer.",
      },
      {
        questionAr: "سر إنتاج في صورة حاوية منشورة. الحكم؟",
        questionEn:
          "Production secret in a published container image. Verdict?",
        optionsAr: [
          "مسرب؛ تدوير فوري ومدير أسرار",
          "آمن لأن الصورة مجمعة",
          "آمن داخليًا",
          "يحذف من طبقة لاحقة",
        ],
        optionsEn: [
          "Leaked; immediate rotation and secret manager",
          "Safe since image is compiled",
          "Safe internally",
          "Delete in later layer",
        ],
        answer: 0,
        explanationAr: "طبقات الصورة تُقرأ وتُنسخ.",
        explanationEn: "Image layers get read and copied.",
      },
      {
        questionAr: "اختبار حذف مس قاعدة إنتاج. الوقاية البنيوية؟",
        questionEn: "Delete test touched production DB. Structural prevention?",
        optionsAr: [
          "حذر المطورين",
          "فصل بيئات وحارس اسم قاعدة عند إقلاع اختبار",
          "نسخة احتياطية فقط",
          "اختبارات أقل",
        ],
        optionsEn: [
          "Developer care",
          "Environment separation and DB-name guard at test startup",
          "Backup only",
          "Fewer tests",
        ],
        answer: 1,
        explanationAr: "حاجز آلي لا نية حسنة.",
        explanationEn: "Automated barrier, not good intentions.",
      },
      {
        questionAr: "ثابت ضريبة لا يتغير ببيئة مكانه؟",
        questionEn: "Tax constant invariant across environments, its place?",
        optionsAr: [
          "متغير بيئة لكل بيئة",
          "مدير أسرار",
          "شيفرة مكتوبة الأنواع مراجعة",
          "قاعدة بيانات بلا توثيق",
        ],
        optionsEn: [
          "Env var per environment",
          "Secret manager",
          "Reviewed typed code",
          "Undocumented database",
        ],
        answer: 2,
        explanationAr: "ما لا يتغير ببيئة ليس إعداد بيئة.",
        explanationEn: "What does not vary by environment is not env config.",
      },
    ],
  },
  {
    slug: "file-uploads-storage-security",
    titleAr:
      "رفع الملفات والتخزين (File Uploads & Storage): تحقق نوع وحجم وتخزين كائنات آمن",
    titleEn:
      "File uploads and storage: type and size validation, safe object storage",
    summaryAr:
      "رفع صورة أو مستند بتحقق حجم ونوع حقيقي، تخزين خارج الخادم بروابط موقعة، ومنع تنفيذ ملف مرفوع أو تجاوز مسار.",
    summaryEn:
      "Upload images or documents with real size/type validation, storage outside the server with signed URLs, and preventing uploaded-file execution or path traversal.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/techniques/file-upload",
    prerequisitesAr: ["الدرس السابق: إعدادات وبيئات وأسرار."],
    prerequisitesEn: ["Previous lesson: configuration and secrets."],
    objectivesAr: [
      "استقبال ملف بـFileInterceptor وحدود حجم.",
      "التحقق من نوع ملف حقيقي لا امتداد معلن فقط.",
      "تخزين في كائنات S3 أو محلي بتسمية آمنة مولّدة.",
      "تقديم ملفات خاصة بروابط موقعة منتهية.",
      "منع تجاوز مسار وتنفيذ مرفوع ورفع عملاق.",
    ],
    objectivesEn: [
      "Receive a file with FileInterceptor and size limits.",
      "Validate real file type, not just declared extension.",
      "Store in S3 objects or locally with generated safe names.",
      "Serve private files via expiring signed URLs.",
      "Prevent path traversal, uploaded execution, and giant uploads.",
    ],
    explanationAr: [
      "رفع الملفات في NestJS عبر Multer وFileInterceptor: الملف يصل ذاكرة أو قرصًا مؤقتًا بحدود حجم تفرضها قبل قراءته كاملًا. حد الحجم دفاع ذاكرة وقرص؛ بلا حد يغرق طلب واحد الخادم.",
      "نوع الملف المعلن من العميل كاذب محتمل؛ تحقق من بصمة المحتوى (Magic Bytes) وقائمة أنواع مسموحة، وأعد تسمية الملف باسم مولّد UUID بامتداد من النوع المتحقق، لا اسم العميل الذي قد يحمل ‎../‎ تجاوز مسار.",
      "التخزين الإنتاجي كائنات S3 أو متوافق، والخادم بلا حالة ملفات فيتوسع بحرية. ملفات خاصة بروابط موقعة قصيرة العمر تولّد بعد فحص صلاحية، لا روابط عامة دائمة لفاتورة أو هوية.",
    ],
    explanationEn: [
      "File upload in NestJS via Multer and FileInterceptor: file arrives in memory or temp disk with size limits enforced before fully reading it. Size limit is memory and disk defense; without it one request floods the server.",
      "Client-declared file type may lie; verify content magic bytes and an allowlist, and rename with a generated UUID name and extension from the verified type, not the client name that may carry ../ path traversal.",
      "Production storage is S3 or compatible objects; the server holds no file state and scales freely. Private files via short-lived signed URLs generated after permission check, never permanent public links for an invoice or ID.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "رفع صورة واحدة بحد حجم ونوع معلن كبداية.",
            "شرح سطرًا سطرًا: (1) FileInterceptor يلتقط حقل file من نموذج متعدد الأجزاء. (2) حد 2MB يرفض الأكبر قبل المعالجة. (3) ‎@UploadedFile‎ يعطي الملف المستلم. (4) الحجم والنوع المعلن بداية تحقق لا نهايته.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Uploading one image with size limit and declared type as a start.",
            "Line by line: (1) FileInterceptor captures the file field from multipart form. (2) 2MB limit rejects larger before processing. (3) @UploadedFile gives the received file. (4) Size and declared type are validation's start, not end.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Post('avatar')\n@UseInterceptors(FileInterceptor('file', {\n  limits: { fileSize: 2 * 1024 * 1024 },\n}))\nuploadAvatar(@UploadedFile() file: Express.Multer.File) {\n  return { size: file.size, type: file.mimetype };\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            'POST /users/avatar (1.2MB png) -> 201 {"size":1258291,"type":"image/png"}',
        },
      },
      {
        title: {
          ar: "تحقق نوع حقيقي وتسمية آمنة (Real Type Check & Safe Naming)",
          en: "Real type check and safe naming",
        },
        paragraphs: {
          ar: [
            "افحص بصمة المحتوى بمكتبة file-type وقارن بقائمة مسموحة، ثم خزّن باسم UUID وامتداد من النوع الحقيقي. اسم العميل الأصلي يحفظ بيانات وصفية للعرض فقط لا مسارًا.",
          ],
          en: [
            "Check content signature with file-type library against an allowlist, then store as UUID name with extension from real type. Original client name is kept as display metadata only, never a path.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "const detected = await fileTypeFromBuffer(file.buffer);\nconst allowed = ['image/png', 'image/jpeg', 'application/pdf'];\nif (!detected || !allowed.includes(detected.mime)) {\n  throw new BadRequestException('Unsupported file type');\n}\nconst key = `avatars/${randomUUID()}.${detected.ext}`;",
          explanation: {
            ar: "المحتوى يحكم لا الامتداد المعلن.",
            en: "Content decides, not declared extension.",
          },
          expectedOutput:
            "evil.png (actually script) -> 400 Unsupported file type",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمن: ملف مرفوع لا يُنفذ أبدًا",
            en: "Security: uploaded file never executes",
          },
          body: {
            ar: "خزّن خارج جذر الويب أو في كائنات، وقدم بنوع محتوى آمن وترويسة تنزيل عند الحاجة؛ صورة مزعومة قد تكون سكربت.",
            en: "Store outside web root or in objects, serve with safe content type and download header when needed; a claimed image may be a script.",
          },
        },
      },
      {
        title: {
          ar: "روابط موقعة لملفات خاصة (Signed URLs for Private Files)",
          en: "Signed URLs for private files",
        },
        paragraphs: {
          ar: [
            "فاتورة مستخدم لا رابط عام لها؛ بعد فحص ملكية تولّد رابطًا موقعًا ينتهي بدقائق. انتهاء الرابط يحد تسربه، وفحص الملكية قبل التوليد هو الأمان الحقيقي.",
          ],
          en: [
            "A user's invoice has no public link; after ownership check you generate a signed URL expiring in minutes. Expiry limits leak impact; ownership check before generation is the real security.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "async invoiceUrl(user: AuthUser, invoiceId: number) {\n  const invoice = await this.invoices.findOwned(user.id, invoiceId);\n  if (!invoice) throw new NotFoundException();\n  return this.storage.signedUrl(invoice.key, 300); // 5 minutes\n}",
          explanation: {
            ar: "ملكية أولًا ثم رابط قصير العمر.",
            en: "Ownership first, then short-lived URL.",
          },
          expectedOutput: "GET /invoices/9/url -> signed URL expiring in 300s",
        },
        table: {
          title: {
            ar: "جدول قرار: تخزين ملفات؟",
            en: "Decision table: file storage?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "صورة عامة صغيرة",
                "كائنات مع CDN",
                "سرعة وتوسع بلا خادم ملفات",
              ],
              cellsEn: [
                "Small public image",
                "Objects with CDN",
                "Speed and scale, no file server",
              ],
            },
            {
              cellsAr: [
                "مستند خاص حساس",
                "كائنات خاصة ورابط موقع",
                "صلاحية وانتهاء قصير",
              ],
              cellsEn: [
                "Sensitive private document",
                "Private objects, signed URL",
                "Permission and short expiry",
              ],
            },
            {
              cellsAr: [
                "تطوير محلي بسيط",
                "قرص محلي باسم مولّد",
                "بساطة بلا سحابة",
              ],
              cellsEn: [
                "Simple local development",
                "Local disk, generated name",
                "Simplicity without cloud",
              ],
            },
            {
              cellsAr: [
                "ملف عملاق فيديو",
                "رفع مباشر موقع لأجزاء",
                "لا يمر بذاكرة الخادم",
              ],
              cellsEn: [
                "Giant video file",
                "Direct signed multipart upload",
                "Does not pass through server memory",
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
          ar: "ثقة بامتداد أو نوع معلن",
          en: "Trusting extension or declared type",
        },
        body: {
          ar: "سكربت باسم صورة يمر؛ بصمة محتوى وقائمة مسموحة.",
          en: "Script named as image passes; content signature and allowlist.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اسم عميل كمسار تخزين",
          en: "Client name as storage path",
        },
        body: {
          ar: "‎../../‎ تجاوز مسار يكتب خارج المجلد؛ اسم مولّد UUID.",
          en: "../../ path traversal writes outside folder; generated UUID name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رابط عام دائم لملف خاص",
          en: "Permanent public link for private file",
        },
        body: {
          ar: "من حصل الرابط حصل الملف للأبد؛ موقع منتهٍ بعد ملكية.",
          en: "Whoever gets the link gets the file forever; expiring signed after ownership.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رفع مستند متحقق",
          en: "Exercise: validated document upload",
        },
        prompt: {
          ar: "ارفَع PDF بحد 5MB وتحقق بصمة محتوى واسم مولّد واختبر ملفًا متنكرًا.",
          en: "Upload a PDF with 5MB limit, content-signature check, generated name; test a disguised file.",
        },
        requirements: {
          ar: ["رفض متنكر 400", "اسم UUID مخزن"],
          en: ["Disguised rejected 400", "Stored UUID name"],
        },
        hint: {
          ar: "file-type من المخزن المؤقت.",
          en: "file-type from buffer.",
        },
        solution: {
          language: "typescript",
          code: "const detected = await fileTypeFromBuffer(file.buffer);\nif (detected?.mime !== 'application/pdf') throw new BadRequestException();",
          explanation: {
            ar: "محتوى يحكم لا اسم.",
            en: "Content decides, not name.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: رابط فاتورة خاص",
          en: "Exercise: private invoice URL",
        },
        prompt: {
          ar: "ولّد رابطًا موقعًا 5 دقائق بعد ملكية واختبر مستخدمًا آخر يرد 404.",
          en: "Generate a 5-minute signed URL after ownership; test another user gets 404.",
        },
        requirements: {
          ar: ["ملكية قبل توليد", "انتهاء قصير"],
          en: ["Ownership before generation", "Short expiry"],
        },
        hint: {
          ar: "findOwned يجمع وجودًا وملكية.",
          en: "findOwned combines existence and ownership.",
        },
        solution: {
          language: "typescript",
          code: "const invoice = await this.invoices.findOwned(user.id, id);\nif (!invoice) throw new NotFoundException();",
          explanation: {
            ar: "صلاحية ثم رابط منتهٍ.",
            en: "Permission then expiring link.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حد حجم قبل قراءة ملف كامل.",
      "بصمة محتوى لا امتداد معلن.",
      "اسم مولّد ضد تجاوز مسار.",
      "كائنات تخزين وخادم بلا حالة ملفات.",
      "خاص برابط موقع بعد ملكية.",
    ],
    takeawaysEn: [
      "Size limit before reading whole file.",
      "Content signature, not declared extension.",
      "Generated name against path traversal.",
      "Object storage, server without file state.",
      "Private via signed URL after ownership.",
    ],
    glossary: [
      {
        term: "Multipart",
        definition: {
          ar: "نموذج متعدد الأجزاء يحمل ملفات.",
          en: "Form encoding carrying files.",
        },
      },
      {
        term: "Magic bytes",
        definition: {
          ar: "بصمة بداية محتوى تدل على نوعه.",
          en: "Content-start signature indicating type.",
        },
      },
      {
        term: "Object storage",
        definition: {
          ar: "تخزين كائنات كـS3 بمفاتيح.",
          en: "Key-based storage like S3.",
        },
      },
      {
        term: "Signed URL",
        definition: {
          ar: "رابط موقع منتهٍ لملف خاص.",
          en: "Expiring signed link for private file.",
        },
      },
      {
        term: "Path traversal",
        definition: {
          ar: "تجاوز مسار بكتابة خارج مجلد مقصود.",
          en: "Writing outside intended folder via ../.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "@Post('avatar')\n@UseInterceptors(FileInterceptor('file', {\n  limits: { fileSize: 2 * 1024 * 1024 },\n}))\nuploadAvatar(@UploadedFile() file: Express.Multer.File) {\n  return { size: file.size, type: file.mimetype };\n}",
    quiz: [
      {
        questionAr: "ملف evil.png محتواه سكربت قُبل كصورة. غياب أي تحقق؟",
        questionEn:
          "evil.png with script content accepted as image. Missing check?",
        optionsAr: [
          "بصمة محتوى وقائمة أنواع مسموحة",
          "حجم فقط",
          "اسم أطول",
          "HTTPS",
        ],
        optionsEn: [
          "Content signature and type allowlist",
          "Size only",
          "Longer name",
          "HTTPS",
        ],
        answer: 0,
        explanationAr: "الامتداد ادعاء والمحتوى دليل.",
        explanationEn: "Extension is claim, content is evidence.",
      },
      {
        questionAr: "اسم ملف ../../config كُتب مسارًا. الثغرة؟",
        questionEn: "Filename ../../config written as path. Flaw?",
        optionsAr: ["N+1", "تجاوز مسار؛ اسم مولّد UUID", "IDOR", "تعيين جماعي"],
        optionsEn: [
          "N+1",
          "Path traversal; generated UUID name",
          "IDOR",
          "Mass assignment",
        ],
        answer: 1,
        explanationAr: "اسم العميل بيانات عرض لا مسار.",
        explanationEn: "Client name is display data, not a path.",
      },
      {
        questionAr: "رابط فاتورة عام دائم تسرب في محادثة. الإصلاح البنيوي؟",
        questionEn:
          "Permanent public invoice link leaked in chat. Structural fix?",
        optionsAr: [
          "رابط أطول",
          "إخفاء في واجهة",
          "رابط موقع قصير بعد فحص ملكية",
          "تسمية غامضة",
        ],
        optionsEn: [
          "Longer link",
          "Hide in UI",
          "Short signed URL after ownership check",
          "Obscure naming",
        ],
        answer: 2,
        explanationAr: "انتهاء وصلاحية يحدان التسرب.",
        explanationEn: "Expiry and permission bound the leak.",
      },
      {
        questionAr: "رفع فيديو 2GB عبر ذاكرة الخادم. البديل؟",
        questionEn: "2GB video upload through server memory. Alternative?",
        optionsAr: [
          "ذاكرة أكبر فقط",
          "ضغط في متصفح فقط",
          "رفض كل فيديو",
          "رفع مباشر موقع متعدد الأجزاء للتخزين",
        ],
        optionsEn: [
          "Just more memory",
          "Browser compression only",
          "Reject all video",
          "Direct signed multipart upload to storage",
        ],
        answer: 3,
        explanationAr: "العملاق لا يمر بعملية التطبيق.",
        explanationEn: "Giant files bypass the app process.",
      },
    ],
  },
  {
    slug: "caching-queues-redis-bullmq",
    titleAr:
      "التخزين المؤقت والطوابير (Caching & Queues): Redis وBullMQ لعمل لا يعطل الطلب",
    titleEn:
      "Caching and queues: Redis and BullMQ for work that must not block requests",
    summaryAr:
      "تخزين مؤقت محسوب الإبطال، وطابور مهام خلفية لبريد وتقارير وإعادة محاولة، حتى لا ينتظر العميل عملًا بطيئًا.",
    summaryEn:
      "Measured-invalidation caching and a background job queue for mail, reports, and retries, so clients never wait on slow work.",
    duration: "75 دقيقة",
    source: "https://docs.nestjs.com/techniques/caching",
    prerequisitesAr: ["الدرس السابق: رفع ملفات وتخزين."],
    prerequisitesEn: ["Previous lesson: uploads and storage."],
    objectivesAr: [
      "تخزين رد قائمة مؤقتًا بمفتاح ومدة انتهاء.",
      "إبطال تخزين عند كتابة تغيّر البيانات.",
      "إرسال مهمة بريد لطابور BullMQ ومعالجتها خلفيًا.",
      "إعادة محاولة فاشلة بتراجع أسي وحد محاولات.",
      "تمييز ما يُخزن مؤقتًا مما يجب أن يكون طازجًا دائمًا.",
    ],
    objectivesEn: [
      "Cache a list response with key and TTL.",
      "Invalidate cache when writes change data.",
      "Enqueue a mail job to BullMQ and process it in background.",
      "Retry failures with exponential backoff and attempt cap.",
      "Distinguish cacheable from always-fresh data.",
    ],
    explanationAr: [
      "التخزين المؤقت (Caching) حفظ نتيجة مكلفة قريبًا: Redis ذاكرة سريعة بمفاتيح ومدة انتهاء TTL. قائمة منتجات تُقرأ ألف مرة وتتغير مرة تخزن دقائق؛ رصيد حساب لا يُخزن قديمًا أبدًا. أصعب جزء إبطال (Invalidation) عند الكتابة.",
      "الطابور (Queue) يفصل طلبًا عن عمل بطيء: إنشاء حساب يرد فورًا ومهمة بريد ترحيب تنتظر في BullMQ على Redis يعالجها عامل (Worker) ويعيد محاولة فشل شبكة بتراجع أسي. العميل لا ينتظر خادم بريد متعثرًا.",
      "مهام خلفية تحتاج تصميم فشل: إعادة محاولة بحد، وطابور ميت للفاشل نهائيًا ينبه الفريق، وعدم تكرار أثر عند إعادة تنفيذ (Idempotency) حتى لا يصل بريدان أو خصم مرتين.",
    ],
    explanationEn: [
      "Caching keeps an expensive result close: Redis is fast memory with keys and TTL expiry. A product list read a thousand times, changed once, caches for minutes; an account balance never serves stale. Hardest part is invalidation on write.",
      "A queue separates request from slow work: signup responds immediately and a welcome-mail job waits in BullMQ on Redis, processed by a worker retrying network failure with exponential backoff. The client never waits on a stumbling mail server.",
      "Background jobs need failure design: capped retries, a dead-letter queue alerting the team on final failure, and idempotency so re-execution sends no double mail or double charge.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Start Here: Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "إرسال مهمة بريد لطابور والرد فورًا.",
            "شرح سطرًا سطرًا: (1) ‎@InjectQueue('mail')‎ يحقن طابور بريد مسمى. (2) إنشاء المستخدم أولًا في قاعدة البيانات. (3) المهمة تُضاف بمعرف مستخدم لا كائن كامل. (4) الرد فوري والبريد عمل عامل خلفي.",
            "غيّر قيمة واحدة بنفسك وأعد التشغيل ولاحظ الفرق؛ هذا التحقق بيدك جزء من الدرس لا زينة.",
          ],
          en: [
            "Enqueueing a mail job and responding immediately.",
            "Line by line: (1) @InjectQueue('mail') injects the named mail queue. (2) Create the user first in the database. (3) Job added with user id, not whole object. (4) Response immediate; mail is background worker work.",
            "Change one value yourself, rerun, and watch the difference; verifying by hand is part of the lesson, not decoration.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "constructor(@InjectQueue('mail') private readonly mailQueue: Queue) {}\n\nasync signup(dto: RegisterDto) {\n  const user = await this.users.create(dto);\n  await this.mailQueue.add('welcome', { userId: user.id });\n  return { id: user.id };\n}",
          explanation: {
            ar: "المثال السهل كامل وقابل للنسخ؛ النتيجة الحرفية أسفله هي ما يجب أن تراه.",
            en: "The easy example is complete and copyable; the literal result below is what you should see.",
          },
          expectedOutput:
            "POST /auth/register -> 201 in 40ms ; welcome mail sent by worker later",
        },
      },
      {
        title: {
          ar: "معالج مهام وإعادة محاولة (Job Processor & Retries)",
          en: "Job processor and retries",
        },
        paragraphs: {
          ar: [
            "معالج WorkerHost يستلم مهمة وينفذها؛ رمي خطأ يعيد المحاولة بتراجع أسي حتى حد، ثم فشل نهائي ينبه. اجعل التنفيذ عديم تكرار أثر بفحص حالة قبل إرسال.",
          ],
          en: [
            "A WorkerHost processor receives and runs the job; throwing retries with exponential backoff to a cap, then final failure alerts. Make execution idempotent by checking state before sending.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "@Processor('mail')\nexport class MailProcessor extends WorkerHost {\n  async process(job: Job<{ userId: number }>) {\n    const user = await this.users.findById(job.data.userId);\n    if (user.welcomeSentAt) return; // idempotent\n    await this.mailer.sendWelcome(user.email);\n    await this.users.markWelcomeSent(user.id);\n  }\n}",
          explanation: {
            ar: "فحص حالة يمنع بريدًا مكررًا عند إعادة.",
            en: "State check prevents duplicate mail on retry.",
          },
          expectedOutput:
            "job welcome#42 completed ; retry after SMTP timeout with backoff",
        },
      },
      {
        title: {
          ar: "تخزين قائمة وإبطاله (Caching a List & Invalidating)",
          en: "Caching a list and invalidating it",
        },
        paragraphs: {
          ar: [
            "خزّن قائمة منتجات بمفتاح products:all وTTL ستين ثانية، واحذف المفتاح عند إنشاء أو تعديل منتج. TTL شبكة أمان إن نسيت إبطالًا، لا بديل عنه.",
          ],
          en: [
            "Cache product list under products:all with sixty-second TTL, delete the key on product create or update. TTL is a safety net if you forget invalidation, not its replacement.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "async findAll() {\n  const cached = await this.cache.get<Product[]>('products:all');\n  if (cached) return cached;\n  const products = await this.prisma.product.findMany();\n  await this.cache.set('products:all', products, 60_000);\n  return products;\n}",
          explanation: {
            ar: "قراءة مخزن أولًا وقاعدة عند الغياب.",
            en: "Cache first, database on miss.",
          },
          expectedOutput: "first call DB 80ms ; next calls cache 2ms for 60s",
        },
        table: {
          title: {
            ar: "جدول قرار: مؤقت أم طابور أم مباشر؟",
            en: "Decision table: cache, queue, or direct?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة تُقرأ كثيرًا وتتغير قليلًا",
                "تخزين مؤقت Redis",
                "سرعة بثمن قدم محسوب",
              ],
              cellsEn: [
                "List read often, changed rarely",
                "Redis cache",
                "Speed at measured staleness cost",
              ],
            },
            {
              cellsAr: [
                "بريد وتقرير وتصدير بطيء",
                "طابور BullMQ",
                "رد فوري وعمل خلفي",
              ],
              cellsEn: [
                "Slow mail, report, export",
                "BullMQ queue",
                "Immediate response, background work",
              ],
            },
            {
              cellsAr: [
                "رصيد وخصم مالي",
                "مباشر بمعاملة طازجة",
                "القدم هنا خطأ مالي",
              ],
              cellsEn: [
                "Balance and financial debit",
                "Direct fresh transaction",
                "Staleness here is financial error",
              ],
            },
            {
              cellsAr: [
                "إشعار لحظي للمتصل الآن",
                "WebSocket أو SSE",
                "دفع فوري لا انتظار مهمة",
              ],
              cellsEn: [
                "Realtime notice to connected user",
                "WebSocket or SSE",
                "Instant push, not job wait",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: قائمة كورسات سريعة بذاكرة مؤقتة وطابور بريد",
          "en": "Hands-on: a fast course list with cache and a mail queue"
        },
        "paragraphs": {
          "ar": [
            "التخزين المؤقت (Caching) حفظ نتيجة حساب أو قراءة متكررة في ذاكرة سريعة لإعادة استخدامها بدل تكرار العمل. الطابور (Queue) قائمة مهام تنتظر تنفيذها في الخلفية بعيدًا عن طلب المستخدم. تخيّل صفحة كورسات يزورها ألف طالب في الدقيقة وبياناتها تتغير مرة في اليوم، ورسالة ترحيب تُرسل بعد التسجيل وتأخذ ثانيتين؛ الأولى مكانها ذاكرة مؤقتة، والثانية مكانها طابور.",
            "سطرًا سطرًا: get يبحث في الذاكرة المؤقتة أولًا؛ إن وجد القائمة أعادها فورًا دون لمس قاعدة البيانات. إن لم يجدها قرأها من القاعدة ثم حفظها بمفتاح courses ومهلة ستين ثانية، فبعدها تُقرأ طازجة. أما البريد فيُضاف مهمة إلى الطابور بسطر add ويعود الرد للمستخدم فورًا، بينما عامل خلفي يرسل الرسالة على مهله ويعيد المحاولة إن فشل. القاعدة: ما يتكرر قراءته خزّنه مؤقتًا، وما لا يحتاج المستخدم انتظار نتيجته ضعه في طابور."
          ],
          "en": [
            "Caching stores the result of repeated computation or reads in fast memory for reuse instead of repeating the work. A queue is a list of jobs executed in the background away from the user's request. Imagine a course page visited by a thousand students a minute whose data changes once a day, and a welcome email sent after signup taking two seconds; the first belongs in a cache, the second in a queue.",
            "Line by line: get searches the cache first; if it finds the list it returns it instantly without touching the database. If not, it reads from the database then stores it under the courses key with a sixty-second lifetime, after which it is read fresh. The email is added as a job with one add line and the response returns to the user immediately, while a background worker sends it at leisure and retries on failure. The rule: cache what is read repeatedly, and queue what the user need not wait for."
          ]
        },
        "code": {
          "language": "typescript",
          "snippet": "// قائمة الكورسات: من الذاكرة المؤقتة إن وُجدت\nasync listCourses() {\n  const cached = await this.cache.get('courses');\n  if (cached) return cached;          // ردّ فوري بلا قاعدة بيانات\n  const fresh = await this.repo.find();\n  await this.cache.set('courses', fresh, 60_000); // صالحة 60 ثانية\n  return fresh;\n}\n\n// بريد الترحيب: مهمة خلفية لا تنتظرها الواجهة\nawait this.mailQueue.add('welcome', { studentId });",
          "explanation": {
            "ar": "القراءة المتكررة من الذاكرة المؤقتة، والعمل البطيء في طابور خلفي، فيبقى الرد سريعًا.",
            "en": "Repeated reads come from cache and slow work goes to a background queue, keeping responses fast."
          },
          "expectedOutput": "GET /courses  (أول مرة)   -> 200 في 180ms من قاعدة البيانات\nGET /courses  (خلال دقيقة) -> 200 في 4ms من الذاكرة المؤقتة"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تخزين بلا إبطال عند كتابة",
          en: "Cache without write invalidation",
        },
        body: {
          ar: "بيانات قديمة تربك عملاء؛ احذف مفتاحًا عند كل تغيير وTTL أمان.",
          en: "Stale data confuses clients; delete key on every change, TTL as safety.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مهمة خلفية بلا حد إعادة",
          en: "Background job without retry cap",
        },
        body: {
          ar: "فشل دائم يعيد للأبد ويغرق عاملًا؛ حد وتراجع وطابور ميت.",
          en: "Permanent failure retries forever flooding worker; cap, backoff, dead-letter.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أثر مكرر عند إعادة تنفيذ",
          en: "Duplicate effect on re-execution",
        },
        body: {
          ar: "بريد أو خصم مرتين؛ فحص حالة ومفتاح عدم تكرار.",
          en: "Double mail or charge; state check and idempotency key.",
        },
      },
    ],
    exercises: [
      {
        title: { ar: "تمرين: طابور تقارير", en: "Exercise: reports queue" },
        prompt: {
          ar: "انقل توليد تقرير CSV لطابور ورد بمعرف مهمة وحالة استعلام.",
          en: "Move CSV report generation to a queue; respond with job id and status query.",
        },
        requirements: {
          ar: ["رد فوري بمعرف", "حالة مهمة قابلة للسؤال"],
          en: ["Immediate job-id response", "Queryable job status"],
        },
        hint: {
          ar: "queue.add يرجع مهمة بمعرف.",
          en: "queue.add returns a job with id.",
        },
        solution: {
          language: "typescript",
          code: "const job = await this.reportsQueue.add('csv', { userId });\nreturn { jobId: job.id, status: 'queued' };",
          explanation: {
            ar: "عمل بطيء خارج زمن الطلب.",
            en: "Slow work outside request time.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إبطال منتجات",
          en: "Exercise: product invalidation",
        },
        prompt: {
          ar: "احذف مفتاح products:all عند إنشاء وتعديل وحذف واختبر قدمًا لا يحدث.",
          en: "Delete products:all on create, update, delete; test no staleness occurs.",
        },
        requirements: {
          ar: ["حذف عند كل كتابة", "قراءة طازجة بعدها"],
          en: ["Delete on every write", "Fresh read after"],
        },
        hint: {
          ar: "cache.del في دوال الكتابة.",
          en: "cache.del in write methods.",
        },
        solution: {
          language: "typescript",
          code: "await this.cache.del('products:all');",
          explanation: {
            ar: "كتابة تبطل قراءة مخزنة فورًا.",
            en: "Write invalidates cached read immediately.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مؤقت لقراءة كثيرة وتغير قليل مع إبطال.",
      "طابور لعمل بطيء لا يعطل عميلًا.",
      "إعادة محاولة بحد وتراجع وطابور ميت.",
      "عدم تكرار أثر عند إعادة تنفيذ.",
      "مال ورصيد طازج دائمًا بلا مؤقت.",
    ],
    takeawaysEn: [
      "Cache for read-heavy, change-light, with invalidation.",
      "Queue for slow work not blocking clients.",
      "Capped retries, backoff, dead-letter.",
      "Idempotency on re-execution.",
      "Money and balance always fresh, never cached.",
    ],
    glossary: [
      {
        term: "Cache",
        definition: {
          ar: "تخزين مؤقت سريع بنتيجة مكلفة.",
          en: "Fast temporary store of expensive result.",
        },
      },
      {
        term: "TTL",
        definition: {
          ar: "مدة انتهاء قيمة مخزنة.",
          en: "Cached value lifetime.",
        },
      },
      {
        term: "Queue",
        definition: {
          ar: "طابور مهام تنتظر عاملًا.",
          en: "Jobs waiting for a worker.",
        },
      },
      {
        term: "Worker",
        definition: {
          ar: "عامل ينفذ مهام خلفية.",
          en: "Executes background jobs.",
        },
      },
      {
        term: "Idempotency",
        definition: {
          ar: "عدم تكرار أثر عند إعادة تنفيذ.",
          en: "No duplicate effect on re-execution.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "constructor(@InjectQueue('mail') private readonly mailQueue: Queue) {}\n\nasync signup(dto: RegisterDto) {\n  const user = await this.users.create(dto);\n  await this.mailQueue.add('welcome', { userId: user.id });\n  return { id: user.id };\n}",
    quiz: [
      {
        questionAr: "منتج عُدّل والقائمة تعرض سعرًا قديمًا دقيقة. السبب؟",
        questionEn: "Product edited, list shows old price for a minute. Cause?",
        optionsAr: [
          "قاعدة بطيئة",
          "تخزين مؤقت بلا إبطال عند كتابة",
          "JWT منتهٍ",
          "منفذ خطأ",
        ],
        optionsEn: [
          "Slow database",
          "Cache without invalidation on write",
          "Expired JWT",
          "Wrong port",
        ],
        answer: 1,
        explanationAr: "TTL وحده قدم مقصود؛ الإبطال ينهيه.",
        explanationEn: "TTL alone is intended staleness; invalidation ends it.",
      },
      {
        questionAr: "تسجيل ينتظر خادم بريد متعثرًا 20 ثانية. الإصلاح؟",
        questionEn: "Signup waits 20s on stumbling mail server. Fix?",
        optionsAr: [
          "مهلة أطول",
          "بريد متزامن أسرع",
          "مهمة بريد في طابور ورد فوري",
          "حذف بريد ترحيب",
        ],
        optionsEn: [
          "Longer timeout",
          "Faster synchronous mail",
          "Mail job in queue, immediate response",
          "Remove welcome mail",
        ],
        answer: 2,
        explanationAr: "عمل بطيء خلفي لا في الطلب.",
        explanationEn: "Slow work in background, not request.",
      },
      {
        questionAr: "مهمة أعيدت فأرسلت بريدين. غياب أي تصميم؟",
        questionEn: "Retried job sent two mails. Missing design?",
        optionsAr: [
          "طابور أكبر",
          "عامل أسرع",
          "TTL أطول",
          "عدم تكرار أثر بفحص حالة",
        ],
        optionsEn: [
          "Bigger queue",
          "Faster worker",
          "Longer TTL",
          "Idempotency via state check",
        ],
        answer: 3,
        explanationAr: "إعادة التنفيذ متوقعة في الطوابير.",
        explanationEn: "Re-execution is expected in queues.",
      },
      {
        questionAr: "رصيد حساب من تخزين مؤقت عمره دقيقة. الحكم؟",
        questionEn: "Account balance from one-minute cache. Verdict?",
        optionsAr: [
          "خطر مالي؛ طازج بمعاملة دائمًا",
          "مقبول للسرعة",
          "مقبول ليلًا",
          "مطلوب توسع",
        ],
        optionsEn: [
          "Financial danger; always fresh transaction",
          "Acceptable for speed",
          "Acceptable at night",
          "Required for scale",
        ],
        answer: 0,
        explanationAr: "قدم المال خطأ لا مقايضة.",
        explanationEn: "Stale money is error, not tradeoff.",
      },
    ],
  },
];
