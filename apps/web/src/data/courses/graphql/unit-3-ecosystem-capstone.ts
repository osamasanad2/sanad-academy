import type { CourseLesson } from "@/data/course-types";

export const graphqlUnit3Lessons: CourseLesson[] = [
  {
    slug: "tools-apollo-yoga-pothos",
    titleAr: "الأدوات (`Apollo` و`Yoga` و`Pothos`): مقارنة واختيار خادم",
    titleEn: "Tooling (Apollo, Yoga, Pothos): comparing and choosing a server",
    summaryAr:
      "منظومة `GraphQL` في `TypeScript` ثلاث طبقات قرار: خادم تنفيذ مثل `Apollo Server` أو `GraphQL Yoga`، وبناء مخطط بمخطط أولًا (`Schema-first`) أو شيفرة أولًا (`Code-first`) بأدوات مثل `Pothos`، وتوليد أنواع (`Codegen`) يربط المخطط بشيفرتك. ستقارن بمعايير صيانة وأمان وملاءمة بيئة، وتختار تركيبة مبررة لمنتجك لا أحدث اسم.",
    summaryEn:
      "The TypeScript GraphQL ecosystem has three decision layers: an execution server such as Apollo Server or GraphQL Yoga, schema-first versus code-first schema building with tools like Pothos, and code generation linking schema to your code. You will compare by maintenance, security, and environment fit, choosing a justified combination for your product, not the newest name.",
    duration: "110 دقيقة",
    source: "https://www.apollographql.com/docs/apollo-server/",
    prerequisitesAr: [
      "إتمام دروس المخطط والمحللات والأمان.",
      "معرفة `TypeScript` وخوادم `Node.js` بمدخل.",
    ],
    prerequisitesEn: [
      "Schema, resolvers, and security lessons.",
      "Introductory TypeScript and Node.js servers.",
    ],
    objectivesAr: [
      "تمييز طبقات المنظومة: خادم تنفيذ وبناء مخطط وتوليد أنواع.",
      "مقارنة `Apollo Server` و`GraphQL Yoga` بمعايير عملية.",
      "اختيار مخطط أولًا أو شيفرة أولًا بـ`Pothos` بحسب فريقك.",
      "ربط توليد أنواع بسلامة محللات واستعلامات عميل.",
      "كتابة قرار أدوات مبرر بمعايير صيانة وأمان وبيئة.",
    ],
    objectivesEn: [
      "Distinguish ecosystem layers: execution server, schema building, code generation.",
      "Compare Apollo Server and GraphQL Yoga by practical criteria.",
      "Choose schema-first or code-first with Pothos by your team.",
      "Tie code generation to resolver and client-query safety.",
      "Write a tooling decision justified by maintenance, security, and environment.",
    ],
    explanationAr: [
      "لا تخلط الطبقات: **خادم التنفيذ** يستقبل الطلب ويتحقق وينفذ المحللات ويدير اشتراكات وحدودًا، و**بناء المخطط** يقرر كيف تعرّف الأنواع — نص `SDL` أولًا أو شيفرة `TypeScript` تولد المخطط — و**توليد الأنواع** (`Codegen`) يشتق أنواع شيفرة من المخطط لسلامة المحللات واستعلامات العميل. أداة في طبقة لا تغني عن قرار في أخرى، وتركيبات ناضجة تخلط بحرية: خادم `Yoga` بمخطط `Pothos`، أو `Apollo Server` بمخطط `SDL` وأنواع مولدة.",
      "`Apollo Server` منظومة ناضجة واسعة الانتشار بتوثيق وملعب وأدوات مراقبة واتحاد خدمات (`Federation`) عند الحاجة، يناسب فرقًا تريد منظومة متكاملة ودعمًا واسعًا. `GraphQL Yoga` خفيف حديث مبني على معايير ويب (`Fetch API`) يعمل على بيئات متعددة — خادم وحافة وبلا خوادم — بإعدادات أمان معقولة افتراضيًا وملعب مدمج، يناسب فرقًا تريد خفة وقابلية نقل. كلاهما ينفذ مواصفة `GraphQL` نفسها؛ الفرق منظومة وبيئة وذوق تشغيل، لا لغة استعلام مختلفة. تحقق من إصدارات وصيانة كل أداة وقت قرارك، فالمنظومة تتحرك.",
      "مخطط أولًا (`Schema-first`) بنص `SDL` يجعل العقد مقروءًا لغير المبرمجين ومراجعًا في طلبات سحب، ويحتاج توليد أنواع لربط المحللات به بسلامة. شيفرة أولًا (`Code-first`) بـ`Pothos` تعرّف الأنواع بشيفرة `TypeScript` بأنواع آمنة عند البناء، فتقل أخطاء عدم تطابق مخطط ومحلل، ويولد `SDL` منها للتوثيق. فريق يراجع عقدًا مع منتج وشركاء قد يفضل `SDL`، وفريق `TypeScript` واحد يفضل سلامة شيفرة أولًا. القرار فريقي وسياقي، وكلاهما ينتج مخططًا واحدًا يراه العميل.",
    ],
    explanationEn: [
      "Do not mix layers: the **execution server** receives requests, validates, executes resolvers, manages subscriptions and limits; **schema building** decides how types are defined—SDL text first or TypeScript code generating the schema; **code generation** derives code types from the schema for resolver and client-query safety. A tool in one layer does not replace a decision in another, and mature combinations mix freely: Yoga server with Pothos schema, or Apollo Server with SDL schema and generated types.",
      "Apollo Server is a mature, widely adopted ecosystem with documentation, playground, observability tooling, and federation when needed, suiting teams wanting an integrated ecosystem and broad support. GraphQL Yoga is light and modern, built on web standards (Fetch API), running across environments—server, edge, serverless—with sensible security defaults and built-in playground, suiting teams wanting lightness and portability. Both execute the same GraphQL specification; the difference is ecosystem, environment, and operational taste, not a different query language. Verify each tool's versions and maintenance at decision time; the ecosystem moves.",
      "Schema-first with SDL text makes the contract readable to non-programmers and reviewable in pull requests, needing code generation to bind resolvers safely. Code-first with Pothos defines types in TypeScript code with build-time type safety, reducing schema-resolver mismatch errors, generating SDL from it for documentation. A team reviewing contracts with product and partners may prefer SDL; a single TypeScript team may prefer code-first safety. The decision is team and context; both produce one schema clients see.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أصغر خادم `GraphQL` حقيقي بأداة حديثة. لاحظ طبقتين: مخطط ومحللات داخل خادم تنفيذ.",
            "(1) تعليق يسمي التركيبة: خادم تنفيذ ومخطط نصي طبقتان منفصلتان. (2) `import { createYoga, createSchema }` استيراد خادم وباني مخطط من `Yoga`. (3) `import { createServer }` خادم `HTTP` من مكتبة `Node.js` القياسية. (4) `typeDefs` مخطط `SDL` صغير بحقل قراءة واحد غير فارغ. (5) `resolvers` محلل الحقل يعيد نص التحية عند طلبه. (6) `createServer(yoga).listen(4000)` تشغيل الخادم على منفذ محلي للتجربة.",
          ],
          en: [
            "The smallest real GraphQL server with a modern tool. Notice two layers: schema and resolvers inside an execution server.",
            "(1) Comment names the combination: execution server and textual schema are separate layers. (2) `import { createYoga, createSchema }` imports server and schema builder from Yoga. (3) `import { createServer }` is the HTTP server from Node.js standard library. (4) `typeDefs` is a small SDL schema with one non-null read field. (5) `resolvers` field resolver returns the greeting when requested. (6) `createServer(yoga).listen(4000)` runs the server on a local port for trial.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// خادم Yoga بمخطط SDL: تركيبة طبقتين\nimport { createYoga, createSchema } from 'graphql-yoga';\nimport { createServer } from 'node:http';\n\nconst yoga = createYoga({\n  schema: createSchema({\n    typeDefs: `type Query { hello: String! }`,\n    resolvers: { Query: { hello: () => 'مرحبًا من GraphQL' } },\n  }),\n});\ncreateServer(yoga).listen(4000);",
          explanation: {
            ar: "خادم حقيقي كامل في أسطر: مخطط ومحلل وتنفيذ ونقل.",
            en: "A complete real server in lines: schema, resolver, execution, transport.",
          },
          expectedOutput:
            "# خادم يعمل على المنفذ 4000\n# استعلام { hello } يعيد: مرحبًا من GraphQL",
        },
      },
      {
        title: {
          ar: "مخطط بشيفرة أولًا مع `Pothos`",
          en: "Code-first schema with Pothos",
        },
        paragraphs: {
          ar: [
            "في `Pothos` تعرّف نوع دورة وحقوله بشيفرة `TypeScript`، فيتحقق المترجم أن محلل كل حقل يعيد نوعه المعلن، وأن وسائط الطفرات مطابقة. إعادة تسمية حقل في الشيفرة تنعكس مخططًا مولدًا، فلا انحراف صامت بين عقد وتنفيذ. إضافات `Pothos` تغطي تفويضًا وترقيم اتصال وتحقق مدخلات بقواعد معلنة قرب التعريف. الثمن: العقد يقرأ شيفرة لا نصًا، ومراجعة غير مبرمج أصعب، وتوليد `SDL` للتوثيق خطوة بناء.",
            "توليد الأنواع (`Codegen`) في مخطط أولًا يعكس الاتجاه: من `SDL` يولد أنواع محللات واستعلامات عميل، فخطأ عدم تطابق يظهر عند البناء لا الإنتاج. أي اتجاه اخترت، سلامة أنواع آلية بين مخطط وشيفرة شرط احتراف، لا مراجعة عين وحدها.",
          ],
          en: [
            "In Pothos you define a course type and fields in TypeScript code; the compiler verifies each field resolver returns its declared type and mutation arguments match. Renaming a field in code reflects into the generated schema, so no silent drift between contract and implementation. Pothos plugins cover authorization, connection pagination, and input validation with rules declared near definitions. The price: the contract reads as code not text, non-programmer review is harder, and generating SDL for documentation is a build step.",
            "Code generation in schema-first reverses direction: from SDL it generates resolver and client-query types, so mismatch errors appear at build, not production. Whichever direction you choose, automated type safety between schema and code is a professionalism requirement, not eyeball review alone.",
          ],
        },
        code: {
          language: "typescript",
          snippet:
            "import SchemaBuilder from '@pothos/core';\n\nconst builder = new SchemaBuilder<{}>({});\n\nbuilder.queryType({\n  fields: (t) => ({\n    hello: t.string({\n      resolve: () => 'مرحبًا من GraphQL',\n    }),\n  }),\n});\n\nexport const schema = builder.toSchema();",
          explanation: {
            ar: "تعريف شيفرة أولًا يولد المخطط نفسه بسلامة أنواع مترجم.",
            en: "Code-first definition generating the same schema with compiler type safety.",
          },
          expectedOutput:
            "# مخطط مولد من شيفرة بأنواع آمنة عند البناء\n# SDL الناتج: type Query { hello: String! }",
        },
      },
      {
        title: {
          ar: "معايير اختيار وفحص صيانة",
          en: "Selection criteria and maintenance checks",
        },
        paragraphs: {
          ar: [
            "قارن بمعايير مكتوبة: صيانة وإصدارات أمنية حديثة، وتوافق بيئتك — خادم تقليدي أو حافة أو بلا خوادم — واشتراكات وحدود كلفة واستعلامات محفوظة دعمًا أو إضافات، وتوثيق ومجتمع وأمثلة إنتاج، وكلفة خروج إن غيّرت لاحقًا. أداة بلا إصدار أمني منذ سنوات خطر ولو كانت محبوبة تاريخيًا. جرّب تركيبة مرشحة بنموذج صغير فيه استعلام وطفرة واشتراك وحد كلفة قبل اعتمادها منتجًا كاملًا.",
            "اتحاد الخدمات (`Federation`) لتقسيم مخطط كبير على فرق وخدمات قرار معماري لاحق عند نمو حقيقي، لا بداية منتج صغير. ابدأ خادمًا واحدًا ومخططًا واحدًا، وقسّم حين تؤلم الحدود فعلًا.",
          ],
          en: [
            "Compare by written criteria: maintenance and recent security releases, your environment fit—traditional server, edge, or serverless—subscriptions, cost limits, and persisted-query support or plugins, documentation, community, and production examples, and exit cost if you switch later. A tool without a security release in years is a risk however historically loved. Trial a candidate combination with a small prototype containing query, mutation, subscription, and cost limit before adopting it product-wide.",
            "Federation, splitting a large schema across teams and services, is a later architectural decision at real growth, not a small product's start. Begin with one server and one schema; split when boundaries truly hurt.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const criteria = [\n  'maintenance and security releases',\n  'environment: server, edge, serverless',\n  'subscriptions, cost limits, persisted queries',\n  'docs, community, production examples',\n  'exit cost if switching later',\n];\nfor (const c of criteria) console.log('-', c);",
          explanation: {
            ar: "معايير مكتوبة قبل حماس أداة أو حداثتها.",
            en: "Written criteria before tool enthusiasm or novelty.",
          },
          expectedOutput:
            "- maintenance and security releases\n- environment: server, edge, serverless\n- subscriptions, cost limits, persisted queries\n- docs, community, production examples\n- exit cost if switching later",
        },
      },
      {
        title: {
          ar: "جدول قرار: تركيبة أدوات بحسب سياق",
          en: "Decision table: tooling combination by context",
        },
        paragraphs: {
          ar: ["سياق فريق وبيئة يختار التركيبة، لا قائمة أحدث الأدوات."],
          en: [
            "Team and environment context choose the combination, not a newest-tools list.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تركيبة أدوات بحسب سياق",
            en: "Decision table: tooling combination by context",
          },
          headers: {
            ar: ["السياق", "تركيبة مرشحة", "لماذا", "احذر"],
            en: ["Context", "Candidate combination", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "فريق يريد منظومة متكاملة",
                "`Apollo Server` ومخطط `SDL` وتوليد أنواع",
                "توثيق ومراقبة واتحاد عند الحاجة",
                "ثقل منظومة لا تحتاجها",
              ],
              cellsEn: [
                "Team wanting integrated ecosystem",
                "Apollo Server, SDL schema, codegen",
                "Docs, observability, federation if needed",
                "Ecosystem weight you may not need",
              ],
            },
            {
              cellsAr: [
                "بيئات حافة وبلا خوادم",
                "`GraphQL Yoga` بمعايير ويب",
                "خفة وقابلية نقل بين بيئات",
                "تحقق دعم اشتراكات بيئتك",
              ],
              cellsEn: [
                "Edge and serverless environments",
                "GraphQL Yoga on web standards",
                "Lightness and portability",
                "Verify subscription support in your environment",
              ],
            },
            {
              cellsAr: [
                "فريق `TypeScript` واحد",
                "`Pothos` شيفرة أولًا",
                "سلامة أنواع عند البناء بلا انحراف",
                "عقد يقرأ شيفرة لا نصًا",
              ],
              cellsEn: [
                "Single TypeScript team",
                "Pothos code-first",
                "Build-time type safety, no drift",
                "Contract reads as code, not text",
              ],
            },
            {
              cellsAr: [
                "عقد يراجع مع شركاء",
                "مخطط `SDL` أولًا وتوليد أنواع",
                "عقد نصي مقروء ومراجع",
                "انحراف بلا توليد أنواع آلي",
              ],
              cellsEn: [
                "Contract reviewed with partners",
                "SDL schema-first plus codegen",
                "Readable reviewable text contract",
                "Drift without automated codegen",
              ],
            },
            {
              cellsAr: [
                "منتج صغير بداية",
                "خادم واحد ومخطط واحد",
                "بساطة تشغيل وتصحيح",
                "اتحاد خدمات مبكر تعقيد بلا ألم",
              ],
              cellsEn: [
                "Small product start",
                "One server, one schema",
                "Operational and debugging simplicity",
                "Early federation is complexity without pain",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "خلط طبقات القرار", en: "Mixing decision layers" },
        body: {
          ar: "اختيار خادم تنفيذ لا يحسم بناء مخطط ولا توليد أنواع. قرار لكل طبقة بمعاييرها.",
          en: "Choosing an execution server settles neither schema building nor code generation. A decision per layer by its criteria.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أحدث أداة بلا فحص صيانة",
          en: "Newest tool without maintenance check",
        },
        body: {
          ar: "حداثة لا تعني إصدارات أمنية أو مجتمعًا حيًا. افحص صيانة وتوثيقًا وأمثلة إنتاج وقت القرار.",
          en: "Novelty does not mean security releases or a living community. Check maintenance, docs, and production examples at decision time.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اتحاد خدمات من اليوم الأول",
          en: "Federation from day one",
        },
        body: {
          ar: "تقسيم مخطط صغير على خدمات يضيف شبكة وتشغيلًا بلا ألم يعالجه. ابدأ واحدًا وقسّم عند نمو حقيقي.",
          en: "Splitting a small schema across services adds network and operations with no pain treated. Start as one; split at real growth.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قرار أدوات منتج تعليمي",
          en: "Tooling decision for a learning product",
        },
        prompt: {
          ar: "منتج تعليمي بفريق `TypeScript` واحد وخادم تقليدي واشتراكات تعليقات وحدود كلفة. اختر تركيبة طبقات ثلاث وبرر بمعايير صيانة وبيئة وأمان.",
          en: "A learning product with one TypeScript team, traditional server, comment subscriptions, and cost limits. Choose a three-layer combination justified by maintenance, environment, and security criteria.",
        },
        requirements: {
          ar: [
            "خادم تنفيذ وبناء مخطط وتوليد أنواع أو سلامتها.",
            "تبرير اشتراكات وحدود كلفة في الاختيار.",
            "فحص صيانة مذكور قبل الاعتماد.",
          ],
          en: [
            "Execution server, schema building, and codegen or its safety.",
            "Justify subscriptions and cost limits in the choice.",
            "Maintenance check stated before adoption.",
          ],
        },
        hint: {
          ar: "طبقة لكل قرار ومعيار لكل اختيار.",
          en: "A layer per decision and a criterion per choice.",
        },
        solution: {
          language: "javascript",
          code: "// خادم: Yoga أو Apollo بحسب منظومة الفريق وفحص صيانة حديث.\n// مخطط: Pothos شيفرة أولًا لسلامة أنواع فريق TypeScript واحد.\n// سلامة: أنواع مولدة أو مدمجة تربط مخططًا بشيفرة عند البناء.\n// اشتراكات وحد كلفة يختبَران بنموذج صغير قبل اعتماد كامل.\nconsole.log('layers decided by criteria, prototyped first');",
          explanation: {
            ar: "تركيبة طبقات مبررة ومختبَرة بنموذج قبل اعتماد منتج.",
            en: "Layered combination justified and prototyped before product adoption.",
          },
        },
      },
      {
        title: {
          ar: "قارن مخطط أولًا وشيفرة أولًا",
          en: "Compare schema-first and code-first",
        },
        prompt: {
          ar: "قارن الاتجاهين لفريق يراجع عقدًا مع شركاء خارجيين مقابل فريق داخلي واحد، من حيث قراءة عقد وسلامة أنواع وانحراف.",
          en: "Compare both directions for a team reviewing contracts with external partners versus one internal team, on contract readability, type safety, and drift.",
        },
        requirements: {
          ar: [
            "مقارنة بثلاثة معايير على الأقل.",
            "اختيار مختلف أو مبرر متماثل للسياقين.",
            "دور توليد أنواع في منع الانحراف.",
          ],
          en: [
            "Comparison on at least three criteria.",
            "Different choice or justified same for both contexts.",
            "Code generation's role preventing drift.",
          ],
        },
        hint: {
          ar: "من يقرأ العقد؟ ومن يمنع انحرافه عن التنفيذ؟",
          en: "Who reads the contract? Who prevents its drift from implementation?",
        },
        solution: {
          language: "javascript",
          code: "// شركاء خارجيون: SDL أولًا عقد نصي مقروء + توليد أنواع ضد انحراف.\n// فريق داخلي TypeScript: Pothos شيفرة أولًا سلامة مترجم مباشرة.\n// في الحالتين سلامة آلية بين مخطط وشيفرة شرط لا مراجعة عين.\nconsole.log('readability vs compiler safety, automation either way');",
          explanation: {
            ar: "اتجاه بحسب قارئ العقد، وسلامة آلية في الحالتين.",
            en: "Direction by contract reader; automated safety either way.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منظومة ثلاث طبقات: خادم تنفيذ وبناء مخطط وتوليد أنواع.",
      "`Apollo` منظومة متكاملة و`Yoga` خفة معايير ويب وقابلية نقل.",
      "مخطط أولًا عقد مقروء وشيفرة أولًا سلامة مترجم، وكلاهما مخطط واحد.",
      "سلامة أنواع آلية بين مخطط وشيفرة شرط احتراف في أي اتجاه.",
      "افحص صيانة وأمانًا وجرّب نموذجًا قبل اعتماد أداة منتجًا.",
    ],
    takeawaysEn: [
      "Three-layer ecosystem: execution server, schema building, code generation.",
      "Apollo is an integrated ecosystem; Yoga is web-standards lightness and portability.",
      "Schema-first is a readable contract; code-first is compiler safety; both one schema.",
      "Automated type safety between schema and code is required either direction.",
      "Check maintenance and security; prototype before adopting a tool product-wide.",
    ],
    glossary: [
      {
        term: "Schema-first",
        definition: {
          ar: "بناء مخطط بنص `SDL` أولًا ثم تنفيذ محللاته.",
          en: "Building schema as SDL text first, then implementing its resolvers.",
        },
      },
      {
        term: "Code-first",
        definition: {
          ar: "تعريف أنواع بشيفرة تولد المخطط بسلامة أنواع بناء.",
          en: "Defining types in code generating the schema with build type safety.",
        },
      },
      {
        term: "Code Generation",
        definition: {
          ar: "توليد أنواع شيفرة من مخطط لسلامة محللات واستعلامات.",
          en: "Generating code types from schema for resolver and query safety.",
        },
      },
      {
        term: "Federation",
        definition: {
          ar: "تقسيم مخطط كبير على خدمات وفرق ببوابة موحدة.",
          en: "Splitting a large schema across services and teams behind a unified gateway.",
        },
      },
      {
        term: "Execution Server",
        definition: {
          ar: "خادم يستقبل ويتحقق وينفذ محللات ويدير اشتراكات وحدودًا.",
          en: "Server receiving, validating, executing resolvers, managing subscriptions and limits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// tools-demo.js — طبقات قرار المنظومة\nconst layers = {\n  executionServer: ['Apollo Server', 'GraphQL Yoga'],\n  schemaBuilding: ['SDL schema-first', 'Pothos code-first'],\n  typeSafety: ['codegen from SDL', 'compiler types in code'],\n};\nfor (const [layer, options] of Object.entries(layers)) {\n  console.log(layer + ':', options.join(' | '));\n}",
    quiz: [
      {
        questionAr: "اختيار `GraphQL Yoga` خادمًا. ماذا لم يحسم بعد؟",
        questionEn: "Choosing GraphQL Yoga as server. What remains undecided?",
        optionsAr: [
          "لغة الاستعلام نفسها",
          "بناء مخطط أولًا أو شيفرة أولًا وسلامة أنواعه",
          "وجود محللات",
          "نقل `HTTP`",
        ],
        optionsEn: [
          "The query language itself",
          "Schema-first or code-first building and its type safety",
          "Resolver existence",
          "HTTP transport",
        ],
        answer: 1,
        explanationAr: "طبقات قرار منفصلة لكل منها اختيارها.",
        explanationEn: "Separate decision layers each with their choice.",
      },
      {
        questionAr:
          "فريق `TypeScript` واحد يريد منع انحراف مخطط ومحلل. اتجاه مرشح؟",
        questionEn:
          "One TypeScript team wanting to prevent schema-resolver drift. Candidate direction?",
        optionsAr: [
          "نص بلا توليد أنواع",
          "مراجعة عين فقط",
          "شيفرة أولًا بـ`Pothos` سلامة مترجم عند البناء",
          "حذف المخطط",
        ],
        optionsEn: [
          "Text without codegen",
          "Eyeball review only",
          "Code-first with Pothos, compiler safety at build",
          "Deleting the schema",
        ],
        answer: 2,
        explanationAr: "تعريف شيفرة بأنواع آمنة يمنع الانحراف بنيويًا.",
        explanationEn: "Typed code definition prevents drift structurally.",
      },
      {
        questionAr:
          "منتج صغير بفريق واحد يقترح اتحاد خدمات من اليوم الأول. الحكم؟",
        questionEn:
          "A small one-team product proposes federation from day one. Verdict?",
        optionsAr: [
          "ضروري دائمًا",
          "يلغي المحللات",
          "يختصر الأمان",
          "تعقيد شبكة وتشغيل بلا ألم؛ ابدأ خادمًا ومخططًا واحدًا",
        ],
        optionsEn: [
          "Always necessary",
          "Removes resolvers",
          "Shortens security",
          "Network and operations complexity without pain; start one server and schema",
        ],
        answer: 3,
        explanationAr: "تقسيم عند نمو حقيقي لا عند بداية صغيرة.",
        explanationEn: "Split at real growth, not small beginnings.",
      },
      {
        questionAr: "معيار أول قبل اعتماد أداة منظومة؟",
        questionEn: "First criterion before adopting an ecosystem tool?",
        optionsAr: [
          "حداثة الاسم",
          "صيانة وإصدارات أمنية حديثة وتوافق بيئة ونموذج تجريبي",
          "عدد نجوم وحده",
          "طول التوثيق فقط",
        ],
        optionsEn: [
          "Name novelty",
          "Maintenance, recent security releases, environment fit, and a prototype",
          "Star count alone",
          "Documentation length only",
        ],
        answer: 1,
        explanationAr: "صيانة وبيئة وتجربة عملية قبل حماس.",
        explanationEn:
          "Maintenance, environment, and practical trial before enthusiasm.",
      },
    ],
  },
  {
    slug: "react-client-apollo-urql",
    titleAr: "عميل `React` (`Apollo Client` و`urql`): استعلام وطفرة وذاكرة",
    titleEn:
      "React client (Apollo Client and urql): query, mutation, and cache",
    summaryAr:
      "عميل `GraphQL` في `React` يدير طلبًا وذاكرة معيارية وحالات تحميل وخطأ: `Apollo Client` منظومة كاملة غنية، و`urql` خفيف معياري بإضافات. ستكتب مكونًا يستعلم بشظية وطفرة تحدّث الذاكرة، وتتعلم سياسات جلب (`Fetch Policies`) وتحديث متفائل (`Optimistic Update`) بحذر، واختيار عميل بحسب حجم منتج وفريق.",
    summaryEn:
      "A GraphQL client in React manages requests, normalized cache, and loading/error states: Apollo Client is a rich complete ecosystem; urql is light and modular with exchanges. You will write a component querying with a fragment and a mutation updating cache, learn fetch policies and careful optimistic updates, and choose a client by product and team size.",
    duration: "115 دقيقة",
    source: "https://www.apollographql.com/docs/react/",
    prerequisitesAr: [
      "إتمام دروس الاستعلامات والطفرات والتخزين المؤقت.",
      "معرفة مكونات `React` وخطافاتها (`Hooks`).",
    ],
    prerequisitesEn: [
      "Queries, mutations, and caching lessons.",
      "React components and hooks.",
    ],
    objectivesAr: [
      "كتابة مكون `React` يستعلم بمتغيرات ويعرض حالات تحميل وخطأ وبيانات.",
      "تنفيذ طفرة تحدّث ذاكرة عميل معيارية برد كيان معرّف.",
      "اختيار سياسة جلب بحسب حداثة بيانات وكلفة شبكة.",
      "استعمال تحديث متفائل حيث آمن وتراجعه عند فشل.",
      "مقارنة `Apollo Client` و`urql` واختيار بحسب سياق.",
    ],
    objectivesEn: [
      "Write a React component querying with variables, showing loading, error, and data states.",
      "Execute a mutation updating normalized client cache via identified entity response.",
      "Choose a fetch policy by data freshness and network cost.",
      "Use optimistic update where safe and its rollback on failure.",
      "Compare Apollo Client and urql and choose by context.",
    ],
    explanationAr: [
      "عميل `GraphQL` ليس مجرد `fetch`: يدير ذاكرة معيارية بكيانات معرّفة، وحالات تحميل وخطأ، وإعادة جلب، واشتراكات، وتحديث واجهات عند تغير كيان. `Apollo Client` منظومة ناضجة غنية بأدوات تطوير وسياسات ذاكرة وتحديث متفائل، تناسب منتجات كبيرة معقدة البيانات. `urql` خفيف معياري بتبادلات (`Exchanges`) تركّب منها ما تحتاج — ذاكرة مستندات أو معيارية بإضافة — يناسب منتجات تريد حجم حزمة صغيرًا وبساطة. كلاهما يستعلم المخطط نفسه بشظايا مكونات كما تعلمت.",
      "مكون ناضج يعلن بياناته شظية بجانبه، ويستعلم بمتغيرات معلنة الأنواع مولدة من المخطط، ويعرض ثلاث حالات بصدق: تحميل بهيكل عظمي لا قفزة تخطيط، وخطأ برسالة وإعادة محاولة، وبيانات كاملة أو جزئية تخفي قسمها الفاشل. تجاهل حالة خطأ أو تحميل عيب تجربة لا اختصار مقبول. وسياسة الجلب (`Fetch Policy`) تقرر مصدر البيانات: ذاكرة أولًا لسرعة، أو شبكة دائمًا لحداثة، أو ذاكرة ثم شبكة تحديثًا خلفيًا، بحسب حساسية قدم الشاشة.",
      "طفرة برد كيان معرّف تحدّث ذاكرة معيارية فتنعكس على شاشات تعرضه، وقوائم تحتاج سياسة تحديث إضافة وحذفًا. تحديث متفائل (`Optimistic Update`) يعرض نتيجة متوقعة فورًا قبل رد خادم — إعجاب أو تعليق — ثم يثبت أو يتراجع عند فشل، فيشعر المستخدم بسرعة بلا كذب دائم. استعمله حيث الفشل نادر والتراجع واضح، لا في دفع أو حجز مقعد نتيجته غير مؤكدة. واشتراكات عميل تدمج أحداثًا في الذاكرة نفسها فتتحدث الواجهات بلا إعادة جلب.",
    ],
    explanationEn: [
      "A GraphQL client is not mere fetch: it manages normalized cache of identified entities, loading and error states, refetching, subscriptions, and UI updates when entities change. Apollo Client is a mature rich ecosystem with devtools, cache policies, and optimistic updates, suiting large data-complex products. urql is light and modular with exchanges you compose—document cache or normalized via addon—suiting products wanting small bundle and simplicity. Both query the same schema with component fragments as you learned.",
      "A mature component declares its data as a fragment beside it, queries with typed variables generated from the schema, and honestly shows three states: loading with skeleton not layout jump, error with message and retry, and complete or partial data hiding its failed section. Ignoring error or loading states is an experience defect, not an acceptable shortcut. Fetch policy decides data source: cache-first for speed, network-only for freshness, cache-and-network for background refresh, by the screen's staleness sensitivity.",
      "A mutation returning an identified entity updates normalized cache reflecting across screens showing it; lists need add/remove update policies. Optimistic update shows an expected result immediately before server response—like or comment—then confirms or rolls back on failure, feeling fast without permanent falsehood. Use it where failure is rare and rollback clear, not payment or seat booking with uncertain outcome. Client subscriptions merge events into the same cache updating UIs without refetching.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مكون يستعلم بمتغير ويعرض حالاته الثلاث. لاحظ أن الخطأ والتحميل جزء من التصميم لا لاحقة.",
            "(1) `function CourseCard({ slug })` مكون يأخذ معرّف دورة خاصية. (2) `useQuery(COURSE_QUERY, ...)` خطاف استعلام عميل يدير طلبًا وذاكرة وحالات. (3) `variables: { slug }` متغيرات منفصلة عن نص الاستعلام الثابت. (4) `if (loading)` حالة تحميل معروضة قبل وصول بيانات. (5) `if (error)` حالة خطأ صريحة برسالة للمستخدم لا شاشة فارغة صامتة. (6) `return <h3>{data.course.title}</h3>` حالة بيانات تعرض عنوان الدورة.",
          ],
          en: [
            "A component querying with a variable showing its three states. Notice error and loading are part of design, not an afterthought.",
            "(1) `function CourseCard({ slug })` component taking a course slug prop. (2) `useQuery(COURSE_QUERY, ...)` client query hook managing request, cache, and states. (3) `variables: { slug }` variables separate from fixed query text. (4) `if (loading)` loading state shown before data arrives. (5) `if (error)` explicit error state with user message, not silent blank screen. (6) `return <h3>{data.course.title}</h3>` data state showing course title.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function CourseCard({ slug }) {\n  const { data, loading, error } = useQuery(COURSE_QUERY, {\n    variables: { slug },\n  });\n  if (loading) return <p>جارٍ التحميل…</p>;\n  if (error) return <p>حدث خطأ، حاول مجددًا</p>;\n  return <h3>{data.course.title}</h3>;\n}",
          explanation: {
            ar: "ثلاث حالات صادقة ومتغيرات منفصلة في مكون واحد صغير.",
            en: "Three honest states and separate variables in one small component.",
          },
          expectedOutput:
            "# تحميل ثم عنوان دورة، أو رسالة خطأ صريحة\n# ثلاث حالات معروضة بصدق لا حالة نجاح فقط",
        },
      },
      {
        title: {
          ar: "طفرة تحدّث ذاكرة وتحديث متفائل",
          en: "Mutation updating cache and optimistic update",
        },
        paragraphs: {
          ar: [
            "طفرة إعجاب برد كيان معرّف وعدد محدث تنعكس ذاكرة معيارية على كل شاشة تعرض الدورة. تحديث متفائل يزيد العدد فورًا ببيانات متوقعة الشكل نفسه، فإن فشل الخادم تراجع العميل للعدد السابق وأظهر خطأ. شكل البيانات المتفائلة يجب أن يطابق شكل الرد الحقيقي بمعرّفاته، وإلا اهتزت الواجهة عند الاستبدال. قس فشل الطفرة في إنتاجك؛ متفائل لفشل شائع يربك أكثر مما يسرّع.",
            "إضافة عنصر لقائمة أو حذفه تحتاج سياسة تحديث ذاكرة صريحة أو إعادة جلب قائمة، لأن كيانًا جديدًا لا يعرف العميل موضعه في قوائم موجودة. اختر إعادة جلب بسيطة لقوائم صغيرة، وسياسة تحديث دقيقة لقوائم كبيرة حساسة أداء، واختبر الحالتين بواجهة حقيقية لا افتراض.",
          ],
          en: [
            "A like mutation returning an identified entity with updated count reflects through normalized cache on every screen showing the course. Optimistic update increments count immediately with same-shaped expected data; if the server fails, the client rolls back to the prior count and shows an error. Optimistic data shape must match real response shape with its ids, else UI flickers on replacement. Measure mutation failure in production; optimism for common failure confuses more than it speeds.",
            "Adding or deleting a list item needs explicit cache update policy or list refetch, because the client does not know a new entity's place in existing lists. Choose simple refetch for small lists, precise update policy for large performance-sensitive lists, and test both in a real UI, not by assumption.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const [likeCourse] = useMutation(LIKE_COURSE, {\n  optimisticResponse: {\n    likeCourse: {\n      __typename: 'LikePayload',\n      course: {\n        __typename: 'Course',\n        id: course.id,\n        likesCount: course.likesCount + 1,\n      },\n    },\n  },\n});\n// رد خادم حقيقي يثبت العدد أو تراجع عند فشل",
          explanation: {
            ar: "تحديث متفائل مطابق الشكل يثبت أو يتراجع بنتيجة خادم.",
            en: "Same-shaped optimistic update confirming or rolling back by server result.",
          },
          expectedOutput:
            "# عدد متفائل فوري بشكل الرد نفسه\n# تثبيت أو تراجع عند نتيجة الخادم",
        },
      },
      {
        title: {
          ar: "سياسات جلب واختيار عميل",
          en: "Fetch policies and choosing a client",
        },
        paragraphs: {
          ar: [
            "ذاكرة أولًا (`cache-first`) لشاشات تحتمل قدمًا قصيرًا وتكسب سرعة، وشبكة دائمًا (`network-only`) لحالة حجز أو دفع لا تحتمل قدمًا، وذاكرة وشبكة (`cache-and-network`) تعرض مخزنًا فورًا ثم تحدث خلفيًا لشاشات قوائم. سياسة واحدة لكل التطبيق قرار كسول؛ لكل شاشة حساسية قدمها. ووثّق سياسة كل استعلام حساس بتعليق سبب، فيراجعها فريقك بوعي.",
            "اختيار `Apollo` أو `urql` بحجم منتج وتعقيد ذاكرة وحزمة وأدوات فريق، لا بشعبية وحدها. منتج كبير باشتراكات وذاكرة معقدة يستفيد منظومة `Apollo`، ومنتج خفيف يريد حزمة صغيرة وتركيب إضافات يستفيد `urql`. كلاهما عميل مخططك نفسه؛ تغيير عميل لاحقًا ممكن إن شظاياك واستعلاماتك منضبطة.",
          ],
          en: [
            "Cache-first for screens tolerating short staleness gaining speed; network-only for booking or payment state tolerating no staleness; cache-and-network showing cached instantly then refreshing background for list screens. One policy for the whole app is a lazy decision; each screen has its staleness sensitivity. Document each sensitive query's policy with a reason comment so your team reviews it consciously.",
            "Choose Apollo or urql by product size, cache complexity, bundle, and team tooling, not popularity alone. A large product with subscriptions and complex cache benefits from Apollo's ecosystem; a light product wanting small bundle and composed addons benefits from urql. Both are clients of your same schema; switching later is possible if fragments and queries are disciplined.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const policies = {\n  courseList: 'cache-and-network',\n  bookingStatus: 'network-only',\n  staticCatalog: 'cache-first',\n};\nfor (const [screen, policy] of Object.entries(policies)) {\n  console.log(screen, '->', policy);\n}",
          explanation: {
            ar: "سياسة جلب لكل شاشة بحساسية قدمها لا سياسة تطبيق واحدة.",
            en: "Fetch policy per screen by staleness sensitivity, not one app policy.",
          },
          expectedOutput:
            "courseList -> cache-and-network\nbookingStatus -> network-only\nstaticCatalog -> cache-first",
        },
      },
      {
        title: {
          ar: "جدول قرار: عميل وسياسة بحسب شاشة",
          en: "Decision table: client and policy by screen",
        },
        paragraphs: {
          ar: ["تعقيد منتج وحساسية قدم شاشة يختاران عميلًا وسياسة."],
          en: [
            "Product complexity and screen staleness sensitivity choose client and policy.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: عميل وسياسة بحسب شاشة",
            en: "Decision table: client and policy by screen",
          },
          headers: {
            ar: ["السياق", "الاختيار", "لماذا", "احذر"],
            en: ["Context", "Choice", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "منتج كبير ذاكرة معقدة",
                "`Apollo Client`",
                "منظومة وأدوات وسياسات غنية",
                "حزمة وثقل لا يحتاجه صغير",
              ],
              cellsEn: [
                "Large product, complex cache",
                "Apollo Client",
                "Ecosystem, tools, rich policies",
                "Bundle and weight a small product does not need",
              ],
            },
            {
              cellsAr: [
                "منتج خفيف حزمة صغيرة",
                "`urql` بإضافات مركبة",
                "بساطة وتركيب بحسب حاجة",
                "ذاكرة معيارية إضافة تختارها",
              ],
              cellsEn: [
                "Light product, small bundle",
                "urql with composed exchanges",
                "Simplicity, compose by need",
                "Normalized cache is an addon you choose",
              ],
            },
            {
              cellsAr: [
                "قائمة تحتمل تحديثًا خلفيًا",
                "`cache-and-network`",
                "عرض فوري ثم حداثة",
                "وميض تحديث بلا هيكل مناسب",
              ],
              cellsEn: [
                "List tolerating background refresh",
                "cache-and-network",
                "Instant show then freshness",
                "Update flicker without suitable skeleton",
              ],
            },
            {
              cellsAr: [
                "حالة حجز أو دفع",
                "`network-only`",
                "لا قدم مقبول في نتيجة مالية",
                "بطء شبكة يعرض بحالة تحميل صادقة",
              ],
              cellsEn: [
                "Booking or payment status",
                "network-only",
                "No acceptable staleness in financial result",
                "Network slowness shown with honest loading",
              ],
            },
            {
              cellsAr: [
                "إعجاب نادر الفشل",
                "تحديث متفائل",
                "سرعة شعورية وتراجع واضح",
                "دفع غير مؤكد لا يتفاءل",
              ],
              cellsEn: [
                "Rarely failing like",
                "Optimistic update",
                "Felt speed, clear rollback",
                "Uncertain payment never optimizes",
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
          ar: "مكون بلا حالتي تحميل وخطأ",
          en: "Component without loading and error states",
        },
        body: {
          ar: "شاشة فارغة صامتة عند بطء أو فشل عيب تجربة وثقة. ثلاث حالات صادقة في كل استعلام شاشة.",
          en: "Silent blank screen on slowness or failure is an experience and trust defect. Three honest states in every screen query.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "سياسة جلب واحدة لكل التطبيق",
          en: "One fetch policy for the whole app",
        },
        body: {
          ar: "حجز مالي وقائمة عامة لا يحتملان القدم نفسه. سياسة لكل شاشة بحساسية قدمها موثقة السبب.",
          en: "Financial booking and public list do not tolerate the same staleness. Policy per screen by sensitivity, reason documented.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "متفائل في عملية غير مؤكدة",
          en: "Optimism in an uncertain operation",
        },
        body: {
          ar: "عرض دفع ناجح قبل تأكيد خادم كذب واجهة خطير. متفائل لنادر فشل واضح تراجع فقط.",
          en: "Showing successful payment before server confirmation is dangerous UI falsehood. Optimism only for rare failure with clear rollback.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مكون قائمة دورات بثلاث حالات",
          en: "Course-list component with three states",
        },
        prompt: {
          ar: "اكتب مكون `React` يستعلم قائمة دورات بشظية بطاقة وسياسة ذاكرة وشبكة، ويعرض تحميلًا وخطأ بإعادة محاولة وقائمة عناوين.",
          en: "Write a React component querying a course list with card fragment and cache-and-network policy, showing loading, error with retry, and title list.",
        },
        requirements: {
          ar: [
            "شظية بطاقة بمعرّف ثابت.",
            "سياسة جلب مذكورة مبررة.",
            "ثلاث حالات كاملة بإعادة محاولة خطأ.",
          ],
          en: [
            "Card fragment with stable id.",
            "Fetch policy stated and justified.",
            "Complete three states with error retry.",
          ],
        },
        hint: {
          ar: "الخطاف يعيد بيانات وتحميلًا وخطأ وإعادة جلب؛ اعرض كلًا بصدق.",
          en: "The hook returns data, loading, error, and refetch; show each honestly.",
        },
        solution: {
          language: "javascript",
          code: "function CourseList() {\n  const { data, loading, error, refetch } = useQuery(COURSES_QUERY, {\n    fetchPolicy: 'cache-and-network',\n  });\n  if (loading && !data) return <p>جارٍ التحميل…</p>;\n  if (error) return <button onClick={() => refetch()}>حاول مجددًا</button>;\n  return (\n    <ul>\n      {data.courses.edges.map(({ node }) => (\n        <li key={node.id}>{node.title}</li>\n      ))}\n    </ul>\n  );\n}",
          explanation: {
            ar: "قائمة بذاكرة وشبكة وثلاث حالات وإعادة محاولة صريحة.",
            en: "List with cache-and-network, three states, explicit retry.",
          },
        },
      },
      {
        title: {
          ar: "اختر عميلًا وسياسة لمنتجين",
          en: "Choose client and policy for two products",
        },
        prompt: {
          ar: "منتج تعليمي كبير باشتراكات وذاكرة معقدة، وصفحة تسويق خفيفة بقائمة دورات عامة. اختر عميلًا وسياسة جلب لكل وبرر.",
          en: "A large learning product with subscriptions and complex cache, and a light marketing page with public course list. Choose client and fetch policy for each with justification.",
        },
        requirements: {
          ar: [
            "اختيار عميل مبرر بتعقيد وحزمة.",
            "سياسة جلب بحساسية قدم كل منتج.",
            "ذكر اشتراكات أو غيابها في القرار.",
          ],
          en: [
            "Client choice justified by complexity and bundle.",
            "Fetch policy by each product's staleness sensitivity.",
            "Subscriptions or their absence in the decision.",
          ],
        },
        hint: {
          ar: "تعقيد ذاكرة واشتراكات لمنظومة غنية؛ خفة لحزمة صغيرة.",
          en: "Cache complexity and subscriptions for rich ecosystem; lightness for small bundle.",
        },
        solution: {
          language: "javascript",
          code: "// تعليمي كبير: Apollo Client لذاكرة معقدة واشتراكات وأدوات،\n// سياسات بحسب شاشة وحجز network-only.\n// تسويق خفيف: urql حزمة صغيرة وقائمة cache-first أو HTTP عام.\nconsole.log('complexity chooses ecosystem; lightness chooses modular');",
          explanation: {
            ar: "عميل وسياسة بحسب تعقيد منتج وحساسية قدم شاشاته.",
            en: "Client and policy by product complexity and screen staleness sensitivity.",
          },
        },
      },
    ],
    takeawaysAr: [
      "عميل `GraphQL` ذاكرة معيارية وحالات واشتراكات لا مجرد `fetch`.",
      "`Apollo` منظومة غنية لمعقد، و`urql` خفيف معياري لصغير.",
      "مكون يعلن شظيته ويعرض تحميلًا وخطأ وبيانات بصدق.",
      "سياسة جلب لكل شاشة بحساسية قدمها لا سياسة تطبيق واحدة.",
      "متفائل لنادر فشل واضح تراجع، لا لدفع غير مؤكد.",
    ],
    takeawaysEn: [
      "A GraphQL client is normalized cache, states, and subscriptions, not mere fetch.",
      "Apollo is a rich ecosystem for complex; urql light modular for small.",
      "Components declare fragments and honestly show loading, error, and data.",
      "Fetch policy per screen by staleness sensitivity, not one app policy.",
      "Optimism for rare failure with clear rollback, never uncertain payment.",
    ],
    glossary: [
      {
        term: "Fetch Policy",
        definition: {
          ar: "قرار مصدر بيانات استعلام: ذاكرة أو شبكة أو كلاهما بترتيب.",
          en: "Decision on query data source: cache, network, or both in order.",
        },
      },
      {
        term: "Optimistic Update",
        definition: {
          ar: "عرض نتيجة متوقعة فورًا تثبت أو تتراجع بنتيجة خادم.",
          en: "Showing expected result immediately, confirming or rolling back by server result.",
        },
      },
      {
        term: "Normalized Cache",
        definition: {
          ar: "ذاكرة عميل كيانات بهوية موحدة بين شاشات وطفرات.",
          en: "Client cache of identity-unified entities across screens and mutations.",
        },
      },
      {
        term: "Exchange",
        definition: {
          ar: "وحدة تركيب في `urql` تضيف ذاكرة أو اشتراكًا أو إعادة محاولة.",
          en: "Composable unit in urql adding cache, subscription, or retry.",
        },
      },
      {
        term: "Fragment Colocation",
        definition: {
          ar: "شظية بيانات بجانب مكونها تعلن احتياجه وتتغير معه.",
          en: "Data fragment beside its component declaring needs and changing with it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// client-demo.js — حالات استعلام وسياسات\nconst screens = [\n  ['course list', 'cache-and-network', 'loading, error, data'],\n  ['booking status', 'network-only', 'loading, error, data'],\n  ['static catalog', 'cache-first', 'loading, error, data'],\n];\nfor (const [screen, policy, states] of screens) {\n  console.log(screen, '|', policy, '|', states);\n}",
    quiz: [
      {
        questionAr: "مكون يعرض بيانات فقط ويتجاهل تحميلًا وخطأ. العيب؟",
        questionEn:
          "A component shows data only, ignoring loading and error. Defect?",
        optionsAr: [
          "حزمة أكبر",
          "شاشة فارغة صامتة عند بطء أو فشل؛ ثلاث حالات صادقة واجبة",
          "ذاكرة معيارية معطلة",
          "مخطط ناقص",
        ],
        optionsEn: [
          "Larger bundle",
          "Silent blank screen on slowness or failure; three honest states required",
          "Normalized cache broken",
          "Incomplete schema",
        ],
        answer: 1,
        explanationAr: "حالات الاستعلام جزء تصميم شاشة لا لاحقة.",
        explanationEn: "Query states are screen design, not an afterthought.",
      },
      {
        questionAr: "حالة حجز مقعد مالي. سياسة جلب سليمة؟",
        questionEn: "Financial seat-booking status. Sound fetch policy?",
        optionsAr: [
          "ذاكرة أولًا دائمًا",
          "بلا سياسة",
          "شبكة دائمًا لعدم احتمال قدم في نتيجة مالية",
          "متفائل بلا خادم",
        ],
        optionsEn: [
          "Cache-first always",
          "No policy",
          "Network-only, tolerating no staleness in a financial result",
          "Optimistic without server",
        ],
        answer: 2,
        explanationAr: "حساسية قدم مالية تفرض حداثة شبكة.",
        explanationEn:
          "Financial staleness sensitivity forces network freshness.",
      },
      {
        questionAr: "تحديث متفائل مناسب متى؟",
        questionEn: "Optimistic update is suitable when?",
        optionsAr: [
          "دفع غير مؤكد النتيجة",
          "حجز مقعد أخير",
          "حذف حساب نهائي",
          "إعجاب نادر الفشل واضح التراجع بشكل رد مطابق",
        ],
        optionsEn: [
          "Uncertain payment outcome",
          "Last-seat booking",
          "Final account deletion",
          "Rarely failing like with clear rollback and matching response shape",
        ],
        answer: 3,
        explanationAr: "سرعة شعورية آمنة حيث فشل نادر وتراجع واضح.",
        explanationEn:
          "Safe felt speed where failure is rare and rollback clear.",
      },
      {
        questionAr:
          "منتج خفيف يريد حزمة صغيرة وتركيب إضافات بحسب حاجة. عميل مرشح؟",
        questionEn:
          "Light product wanting small bundle and composed addons by need. Candidate client?",
        optionsAr: [
          "`urql` بتبادلات معيارية",
          "منظومة أثقل بلا حاجة",
          "`fetch` بلا ذاكرة دائمًا",
          "لا عميل إطلاقًا",
        ],
        optionsEn: [
          "urql with modular exchanges",
          "Heavier ecosystem without need",
          "Fetch without cache always",
          "No client at all",
        ],
        answer: 0,
        explanationAr: "خفة وتركيب معياري يناسبان منتجًا صغيرًا.",
        explanationEn:
          "Lightness and modular composition suit a small product.",
      },
    ],
  },
  {
    slug: "rest-vs-graphql-choosing",
    titleAr: "مقارنة `REST` و`GraphQL` والاختيار بينهما بلا تعصب",
    titleEn: "REST vs GraphQL: choosing without dogma",
    summaryAr:
      "مقارنة صادقة بعد إتقان الطرفين: موارد ودلالات `HTTP` وتخزين وسيط في `REST`، مقابل رسم بيانات واختيار حقول وتفويض حقلي في `GraphQL`. ستقارن بمعايير عملاء وشكل بيانات وتخزين وأمان وتطور عقد وتشغيل، وتصمم تعايشًا هجينًا حيث يناسب، وتكتب قرار معمارية مبررًا بسياق منتج لا بموضة.",
    summaryEn:
      "An honest comparison after mastering both sides: resources, HTTP semantics, and intermediary caching in REST, versus data graph, field selection, and field authorization in GraphQL. You will compare by clients, data shape, caching, security, contract evolution, and operations, design hybrid coexistence where suitable, and write an architecture decision justified by product context, not fashion.",
    duration: "105 دقيقة",
    source: "https://graphql.org/learn/",
    prerequisitesAr: [
      "إتمام كورس `REST/OpenAPI` ودروس `GraphQL` السابقة.",
      "فهم تخزين `HTTP` وتفويض حقلي وحدود كلفة.",
    ],
    prerequisitesEn: [
      "REST/OpenAPI course and prior GraphQL lessons.",
      "HTTP caching, field authorization, and cost limits.",
    ],
    objectivesAr: [
      "مقارنة الطرفين بستة معايير معمارية مكتوبة.",
      "تشخيص سياق يناسب كل أسلوب بمؤشرات قابلة ملاحظة.",
      "تصميم تعايش هجين بحدود واضحة بين واجهتين.",
      "تقدير كلفة هجرة أو إضافة طبقة مقابل مكسبها.",
      "كتابة قرار معمارية مبرر بسياق منتج وفريق.",
    ],
    objectivesEn: [
      "Compare both sides by six written architectural criteria.",
      "Diagnose contexts suiting each style by observable signals.",
      "Design hybrid coexistence with clear boundaries between two APIs.",
      "Estimate migration or layer-addition cost against its gain.",
      "Write an architecture decision justified by product and team context.",
    ],
    explanationAr: [
      "مركز تصميم `REST` موارد ودلالات `HTTP` موحدة: مسارات ومناهج ورموز وترويسات تفهمها وسطاء ومتصفحات وشبكات توصيل، فتكسب تخزينًا وسيطًا وقابلية تخمين وتطور عملاء مستقلًا بعقد `OpenAPI`. مركز `GraphQL` رسم بيانات يختار العميل حقوله وعلاقاته، فتكسب دقة شكل لعملاء متنوعين وطلبًا واحدًا لشاشات متداخلة، وتدفع تعقيد خادم: تفويض حقلي وحدود كلفة وتخزين أصعب. لا مركز أفضل مطلقًا؛ سؤالك من عملاؤك وشكل بياناتك وكم يهمك تخزين وسيط.",
      "تطور عقد يختلف: `REST` بإصدارات مسار أو وسائط وتوافق خلفي منضبط، و`GraphQL` بتطور مخطط مستمر — إضافة حقول آمنة وإهمال معلن (`Deprecation`) قبل حذف — بلا إصدار شامل غالبًا، بشرط مراقبة استعمال حقول قبل إزالتها. أمان يختلف: `REST` حماية مسار وموارد، و`GraphQL` حماية حقل وكلفة استعلام. تشغيل يختلف: سجلات `REST` بمسار ورمز، وسجلات `GraphQL` باسم عملية وحقول وكلفة. كل اختلاف كلفة فريق وأدوات، لا مجرد ذوق كتابة.",
      "تعايش هجين ناضج شائع: `REST` عام موثق لشركاء وعملاء مجهولين وتخزين وسيط، و`GraphQL` طبقة تجميع لعملائك المملوكين بشاشات متنوعة فوق الخدمات نفسها، بحدود واضحة ومنطق أعمال مشترك في طبقة خدمة لا مكرر في واجهتين. هجرة كاملة من أسلوب لآخر بلا مشكلة مقاسة مخاطرة؛ أضف طبقة حيث ألم مقاس — إفراط ونقص جلب موثقان — وقس مكسبها قبل توسيعها. القرار الهندسي يكتب بسياق وأرقام وبدائل مرفوضة، لا بشعار حداثة.",
    ],
    explanationEn: [
      "REST's design center is resources and uniform HTTP semantics: paths, methods, codes, and headers intermediaries, browsers, and CDNs understand, gaining intermediary caching, guessability, and independent client evolution via an OpenAPI contract. GraphQL's center is a data graph where clients choose fields and relations, gaining shape precision for diverse clients and one request for nested screens, paying server complexity: field authorization, cost limits, harder caching. No center is absolutely better; your question is who your clients are, your data shape, and how much intermediary caching matters.",
      "Contract evolution differs: REST by path or media-type versioning with disciplined backward compatibility; GraphQL by continuous schema evolution—safe field additions and declared deprecation before removal—usually without wholesale versioning, provided field usage is monitored before removal. Security differs: REST guards paths and resources; GraphQL guards fields and query cost. Operations differ: REST logs by path and code; GraphQL logs by operation name, fields, and cost. Each difference is team and tooling cost, not mere writing taste.",
      "Mature hybrid coexistence is common: documented public REST for partners and unknown clients with intermediary caching, and GraphQL as an aggregation layer for your owned clients with varied screens over the same services, with clear boundaries and shared business logic in a service layer, not duplicated across two APIs. Full migration between styles without a measured problem is risk; add a layer where measured pain exists—documented over- and under-fetching—and measure its gain before expanding. Engineering decisions are written with context, numbers, and rejected alternatives, not modernity slogans.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قرار مصغر بمؤشرات سياق لا بموضة. غيّر مؤشر شركاء عامين وتخزين حاسم وفكّر كيف يتغير القرار.",
            "(1) `const signals` مؤشرات سياق منتج قابلة ملاحظة وقياس. (2) `diverseScreens` شاشات متنوعة الأشكال من بيانات واحدة. (3) `nestedRelations` علاقات متداخلة تحتاجها الشاشات معًا. (4) `publicPartners` و`httpCachingCritical` مؤشرا قوة `REST` غائبان هنا. (5) `const choice` قرار مشروط بالمؤشرات لا باسم تقنية محبوبة. (6) `console.log(choice)` نتيجة قرار لسياق معلن قابل مراجعة.",
          ],
          en: [
            "A miniature decision by context signals, not fashion. Flip public-partner and critical-caching signals and consider how the decision changes.",
            "(1) `const signals` are observable, measurable product-context signals. (2) `diverseScreens` varied-shape screens over one dataset. (3) `nestedRelations` nested relations screens need together. (4) `publicPartners` and `httpCachingCritical` are REST-strength signals absent here. (5) `const choice` is a decision conditioned on signals, not a beloved technology name. (6) `console.log(choice)` is a decision result for declared, reviewable context.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const signals = {\n  diverseScreens: true,\n  nestedRelations: true,\n  publicPartners: false,\n  httpCachingCritical: false,\n};\nconst choice = signals.diverseScreens && signals.nestedRelations\n  ? 'GraphQL for owned clients'\n  : 'REST resources';\nconsole.log(choice);",
          explanation: {
            ar: "مؤشرات سياق تقود أسلوبًا، وتغيرها قد يقود أسلوبًا آخر بصدق.",
            en: "Context signals lead a style; changing them may honestly lead another.",
          },
          expectedOutput: "GraphQL for owned clients",
        },
      },
      {
        title: {
          ar: "ستة معايير مقارنة مكتوبة",
          en: "Six written comparison criteria",
        },
        paragraphs: {
          ar: [
            "قارن بعملاء: مملوكون متنوعون يميلون `GraphQL`، ومجهولون شركاء يميلون `REST` موثقًا. بشكل بيانات: علاقات متداخلة متغيرة الشاشات مقابل موارد مستقرة. بتخزين: وسيط `HTTP` قوة `REST`، وذاكرة عميل معيارية قوة `GraphQL`. بأمان: مسار وموارد مقابل حقل وكلفة. بتطور عقد: إصدارات مقابل مخطط مستمر وإهمال معلن. بتشغيل وفريق: أدوات وخبرة وسجلات ومراقبة كلفة. درجة كل معيار بسياقك لا بجدول عام من الإنترنت.",
            "اكتب قرارك وثيقة قصيرة: سياق ومؤشرات مقاسة وخيار وبدائل مرفوضة وأسبابها وكلفة تنفيذ وتشغيل ومراجعة بعد مدة. وثيقة كهذه تحمي فريقك من إعادة جدل ذوقي كل ربع، وتعلّم من يأتي بعدك لماذا اخترتم.",
          ],
          en: [
            "Compare by clients: owned diverse lean GraphQL; unknown partners lean documented REST. By data shape: nested relations with varying screens versus stable resources. By caching: HTTP intermediary is REST strength; normalized client cache is GraphQL strength. By security: path and resources versus field and cost. By contract evolution: versioning versus continuous schema and declared deprecation. By operations and team: tools, expertise, logs, cost monitoring. Score each criterion in your context, not by a generic internet table.",
            "Write your decision as a short document: context, measured signals, choice, rejected alternatives with reasons, implementation and operations cost, and review after a period. Such a document protects your team from re-arguing taste quarterly and teaches successors why you chose.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const criteria = [\n  'clients: owned diverse vs unknown partners',\n  'data shape: nested varying vs stable resources',\n  'caching: HTTP intermediary vs normalized client',\n  'security: path/resource vs field/cost',\n  'evolution: versioning vs continuous schema',\n  'operations: logs, tools, team expertise',\n];\nfor (const c of criteria) console.log('-', c);",
          explanation: {
            ar: "ستة معايير تقارن بسياق منتج لا بجدول عام.",
            en: "Six criteria compared in product context, not a generic table.",
          },
          expectedOutput:
            "- clients: owned diverse vs unknown partners\n- data shape: nested varying vs stable resources\n- caching: HTTP intermediary vs normalized client\n- security: path/resource vs field/cost\n- evolution: versioning vs continuous schema\n- operations: logs, tools, team expertise",
        },
      },
      {
        title: {
          ar: "هجين بحدود واضحة ومنطق مشترك",
          en: "Hybrid with clear boundaries and shared logic",
        },
        paragraphs: {
          ar: [
            "هجين سليم: طبقة خدمة أعمال واحدة خلف واجهتين، فلا قاعدة تسجيل مكررة في محلل ومسار `REST` تتباعدان. `REST` عام لشركاء وتخزين، و`GraphQL` لعملاء مملوكين متنوعي شاشات، وكل واجهة تحترم دلالات أسلوبها وحمايته. حدود معلنة: أي عميل لأي واجهة، وأي بيانات في كل، ومراقبة كلفة وتشغيل لكل. هجين بلا حدود واجهتان تتنافسان على منطق مكرر وديون مضاعفة.",
            "ابدأ هجينًا بألم مقاس في شاشات محددة، وقس رحلات وبايتات وزمنًا قبل وبعد، ثم وسّع أو توقف ببيانات. طبقة تجميع ناجحة لثلاث شاشات لا تبرر هجرة منتج كامل بلا قياس أوسع.",
          ],
          en: [
            "Sound hybrid: one business service layer behind two APIs, so no enrollment rule duplicated in a resolver and a REST path diverging. Public REST for partners and caching; GraphQL for owned varied-screen clients; each API honoring its style's semantics and protection. Declared boundaries: which client uses which API, which data in each, cost and operations monitoring per API. Hybrid without boundaries is two APIs competing over duplicated logic and doubled debt.",
            "Start hybrid at measured pain in specific screens, measure trips, bytes, and time before and after, then expand or stop by data. A successful aggregation layer for three screens does not justify whole-product migration without wider measurement.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// منطق أعمال مشترك خلف واجهتين\nconst enrollmentService = {\n  enroll: (user, courseSlug) => ({ user, courseSlug, status: 'ACTIVE' }),\n};\n// REST عام للشركاء يستدعي الخدمة نفسها\n// GraphQL لعملاء مملوكين يستدعي الخدمة نفسها\nconsole.log(enrollmentService.enroll('learner-7', 'graphql')); ",
          explanation: {
            ar: "خدمة أعمال واحدة وواجهتان بحدود، بلا منطق مكرر متباعد.",
            en: "One business service and two bounded APIs, no duplicated diverging logic.",
          },
          expectedOutput:
            "{ user: 'learner-7', courseSlug: 'graphql', status: 'ACTIVE' }",
        },
      },
      {
        title: {
          ar: "جدول قرار: أسلوب بحسب سياق منتج",
          en: "Decision table: style by product context",
        },
        paragraphs: {
          ar: ["مؤشرات سياق قابلة ملاحظة تقود أسلوبًا أو هجينًا."],
          en: ["Observable context signals lead a style or hybrid."],
        },
        table: {
          title: {
            ar: "جدول قرار: أسلوب بحسب سياق منتج",
            en: "Decision table: style by product context",
          },
          headers: {
            ar: ["السياق", "الأسلوب", "المكسب", "الثمن"],
            en: ["Context", "Style", "Gain", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "عملاء مملوكون شاشات متنوعة متداخلة",
                "`GraphQL`",
                "شكل دقيق وطلب واحد",
                "تفويض حقلي وحدود كلفة",
              ],
              cellsEn: [
                "Owned clients, varied nested screens",
                "GraphQL",
                "Precise shape, one request",
                "Field authorization, cost limits",
              ],
            },
            {
              cellsAr: [
                "شركاء مجهولون موارد مستقرة",
                "`REST` و`OpenAPI`",
                "تخزين وسيط ودلالات موحدة",
                "إفراط أو نقص جلب محتمل",
              ],
              cellsEn: [
                "Unknown partners, stable resources",
                "REST and OpenAPI",
                "Intermediary caching, uniform semantics",
                "Possible over/under-fetching",
              ],
            },
            {
              cellsAr: [
                "السياقان معًا في منتج",
                "هجين بحدود وخدمة مشتركة",
                "مكسب كل أسلوب في موضعه",
                "تشغيل واجهتين ومراقبتهما",
              ],
              cellsEn: [
                "Both contexts in one product",
                "Hybrid, boundaries, shared service",
                "Each style's gain in place",
                "Operating and monitoring two APIs",
              ],
            },
            {
              cellsAr: [
                "منتج صغير بلا ألم مقاس",
                "الأبسط لفريقك الحالي",
                "سرعة وتركيز منتج",
                "لا طبقة جديدة بلا مشكلة",
              ],
              cellsEn: [
                "Small product, no measured pain",
                "Simplest for current team",
                "Speed and product focus",
                "No new layer without a problem",
              ],
            },
            {
              cellsAr: [
                "هجرة كاملة بموضة",
                "رفض حتى قياس ألم",
                "حماية من مخاطرة بلا مكسب",
                "جدل ذوقي يستهلك فريقًا",
              ],
              cellsEn: [
                "Full migration by fashion",
                "Reject until pain measured",
                "Protection from risk without gain",
                "Taste debate consuming team",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "تعصب أسلوب بلا سياق", en: "Style dogma without context" },
        body: {
          ar: "«كل حديث `GraphQL`» و«`REST` مات» شعارات لا هندسة. مؤشرات عملاء وبيانات وتخزين تقرر.",
          en: "'Everything modern is GraphQL' and 'REST is dead' are slogans, not engineering. Client, data, and caching signals decide.",
        },
      },
      {
        kind: "note",
        title: { ar: "هجين بمنطق مكرر", en: "Hybrid with duplicated logic" },
        body: {
          ar: "قاعدة أعمال في محلل ومسار معًا تتباعد عند أول تعديل. خدمة مشتركة خلف واجهتين دائمًا.",
          en: "A business rule in both resolver and path diverges at first edit. Shared service behind two APIs, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "هجرة كاملة بلا قياس ألم",
          en: "Full migration without measured pain",
        },
        body: {
          ar: "إعادة بناء واجهة تعمل بلا إفراط ونقص موثقين مخاطرة تشغيل. أضف طبقة بألم مقاس وقس مكسبها.",
          en: "Rebuilding a working API without documented over/under-fetching is operational risk. Add a layer at measured pain and measure gain.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قرار معمارية لمنتج تعليمي",
          en: "Architecture decision for a learning product",
        },
        prompt: {
          ar: "منتج تعليمي بعملاء جوال وويب مملوكين شاشات متداخلة، وشركاء خارجيين يطلبون كتالوج دورات عامًا. اكتب قرار أسلوب أو هجين بمؤشرات وبدائل مرفوضة وكلفة تشغيل.",
          en: "A learning product with owned mobile/web nested-screen clients and external partners wanting a public course catalog. Write a style or hybrid decision with signals, rejected alternatives, and operations cost.",
        },
        requirements: {
          ar: [
            "مؤشرات سياق مقاسة أو قابلة قياس.",
            "حدود واجهة لكل عميل إن هجين.",
            "بديل مرفوض بسبب وكلفة تشغيل مذكورة.",
          ],
          en: [
            "Measured or measurable context signals.",
            "API boundaries per client if hybrid.",
            "Rejected alternative with reason and operations cost.",
          ],
        },
        hint: {
          ar: "سياقان مختلفان قد يستحقان أسلوبين بحدود وخدمة مشتركة.",
          en: "Two different contexts may deserve two styles with boundaries and shared service.",
        },
        solution: {
          language: "javascript",
          code: "// قرار: GraphQL لعملاء مملوكين متداخلي شاشات،\n// REST/OpenAPI عام لشركاء كتالوج بتخزين وسيط،\n// خدمة أعمال مشتركة خلف الواجهتين ومراقبة كلفة لكل.\n// مرفوض: هجرة كاملة لأسلوب واحد تخسر مكسب السياق الآخر.\nconsole.log('hybrid by context, shared service');",
          explanation: {
            ar: "هجين بحدود ومؤشرات وبديل مرفوض وكلفة تشغيل معلنة.",
            en: "Hybrid with boundaries, signals, rejected alternative, declared operations cost.",
          },
        },
      },
      {
        title: {
          ar: "قيّم مقترح هجرة بموضة",
          en: "Evaluate a fashion-driven migration proposal",
        },
        prompt: {
          ar: "فريق يقترح هجرة واجهة `REST` عامة مستقرة بتخزين وسيط ناجح إلى `GraphQL` لأنها أحدث، بلا قياس إفراط أو نقص. قيّم المقترح بمعايير ستة واقترح تجربة قياس قبل قرار.",
          en: "A team proposes migrating a stable public REST API with successful intermediary caching to GraphQL because it is newer, without measuring over/under-fetching. Evaluate by six criteria and propose a measurement experiment before deciding.",
        },
        requirements: {
          ar: [
            "تقييم بمعايير عملاء وبيانات وتخزين وأمان وتطور وتشغيل.",
            "تجربة قياس ألم قبل هجرة.",
            "شرط قبول هجرة برقم واضح.",
          ],
          en: [
            "Evaluation by clients, data, caching, security, evolution, operations.",
            "Pain-measurement experiment before migration.",
            "Migration acceptance condition with clear number.",
          ],
        },
        hint: {
          ar: "حداثة ليست مؤشر سياق؛ ألم مقاس هو المؤشر.",
          en: "Novelty is not a context signal; measured pain is.",
        },
        solution: {
          language: "javascript",
          code: "// تقييم: شركاء مجهولون وموارد مستقرة وتخزين ناجح قوة REST،\n// لا ألم أشكال موثق، وهجرة تضيف تفويضًا حقليًا وكلفة تشغيل.\n// تجربة: قياس رحلات وبايتات وزمن شاشات حقيقية أسبوعين،\n// قبول طبقة GraphQL فقط إن خفضت رحلات شاشات مملوكة بنسبة معلنة.\nconsole.log('measure pain before migrating');",
          explanation: {
            ar: "رفض موضة وتجربة قياس بشرط قبول رقمي قبل هجرة.",
            en: "Rejecting fashion; measurement experiment with numeric acceptance before migration.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`REST` موارد ودلالات وتخزين وسيط، و`GraphQL` رسم واختيار حقول بكلفة خادم.",
      "عملاء وشكل بيانات وتخزين وأمان وتطور وتشغيل معايير قرار.",
      "هجين بحدود وخدمة مشتركة مكسب سياقين بلا منطق مكرر.",
      "هجرة بلا ألم مقاس مخاطرة؛ طبقة بألم موثق وقس مكسبها.",
      "قرار مكتوب بسياق وأرقام وبدائل مرفوضة يحمي من جدل ذوقي.",
    ],
    takeawaysEn: [
      "REST is resources, semantics, intermediary caching; GraphQL is graph and field choice at server cost.",
      "Clients, data shape, caching, security, evolution, and operations are decision criteria.",
      "Hybrid with boundaries and shared service gains both contexts without duplicated logic.",
      "Migration without measured pain is risk; layer at documented pain and measure gain.",
      "Written decisions with context, numbers, and rejected alternatives prevent taste debates.",
    ],
    glossary: [
      {
        term: "Design Center",
        definition: {
          ar: "محور أسلوب: موارد ودلالات في `REST` ورسم حقول في `GraphQL`.",
          en: "Style axis: resources and semantics in REST, field graph in GraphQL.",
        },
      },
      {
        term: "Hybrid API",
        definition: {
          ar: "واجهتان بأسلوبين وحدود واضحة ومنطق أعمال مشترك.",
          en: "Two APIs in two styles with clear boundaries and shared business logic.",
        },
      },
      {
        term: "Deprecation",
        definition: {
          ar: "إهمال معلن لحقل قبل حذفه مع مراقبة استعماله.",
          en: "Declared field deprecation before removal, monitoring its usage.",
        },
      },
      {
        term: "Aggregation Layer",
        definition: {
          ar: "طبقة تجمع بيانات خدمات لشاشات عملاء متنوعة بطلب واحد.",
          en: "Layer aggregating service data for varied client screens in one request.",
        },
      },
      {
        term: "Architecture Decision",
        definition: {
          ar: "وثيقة قرار بسياق ومؤشرات وبدائل مرفوضة وكلفة ومراجعة.",
          en: "Decision document with context, signals, rejected alternatives, cost, and review.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// rest-vs-graphql-demo.js — مؤشرات تقرر أسلوبًا\nfunction decide(s) {\n  if (s.ownedDiverse && s.publicPartners) return 'hybrid with shared service';\n  if (s.ownedDiverse && s.nested) return 'GraphQL';\n  if (s.publicPartners && s.cachingCritical) return 'REST';\n  return 'simplest for the team';\n}\nconsole.log(decide({ ownedDiverse: true, nested: true }));\nconsole.log(decide({ publicPartners: true, cachingCritical: true }));\nconsole.log(decide({ ownedDiverse: true, publicPartners: true }));",
    quiz: [
      {
        questionAr: "شركاء مجهولون وموارد مستقرة وتخزين وسيط حاسم. أسلوب أقرب؟",
        questionEn:
          "Unknown partners, stable resources, critical intermediary caching. Closer style?",
        optionsAr: [
          "`GraphQL` دائمًا لأنه أحدث",
          "`REST` و`OpenAPI` بدلالات موحدة وتخزين وسيط",
          "هجين بلا حدود",
          "لا واجهة",
        ],
        optionsEn: [
          "GraphQL always, being newer",
          "REST and OpenAPI with uniform semantics and intermediary caching",
          "Hybrid without boundaries",
          "No API",
        ],
        answer: 1,
        explanationAr: "مؤشرات سياق قوة `REST` الطبيعية.",
        explanationEn: "Context signals are REST's natural strength.",
      },
      {
        questionAr:
          "عملاء مملوكون شاشات متنوعة علاقات متداخلة وإفراط موثق. أسلوب أقرب؟",
        questionEn:
          "Owned clients, varied screens, nested relations, documented over-fetching. Closer style?",
        optionsAr: [
          "`REST` بمسارات لكل شاشة تتكاثر",
          "حذف علاقات من شاشات",
          "`GraphQL` بشكل دقيق وطلب واحد مع تفويض حقلي وحدود كلفة",
          "استطلاع بلا واجهة",
        ],
        optionsEn: [
          "REST with multiplying per-screen paths",
          "Remove relations from screens",
          "GraphQL with precise shape and one request, field authorization and cost limits",
          "Polling without API",
        ],
        answer: 2,
        explanationAr: "ألم أشكال موثق هو موطن `GraphQL` الطبيعي.",
        explanationEn: "Documented shape pain is GraphQL's natural home.",
      },
      {
        questionAr: "هجين سليم شرطه البنيوي؟",
        questionEn: "Sound hybrid's structural condition?",
        optionsAr: [
          "منطق مكرر في واجهتين",
          "حدود غامضة بين عملاء",
          "أسلوب واحد يلغي الآخر",
          "خدمة أعمال مشتركة وحدود عميل واضحة ومراقبة لكل واجهة",
        ],
        optionsEn: [
          "Duplicated logic in two APIs",
          "Vague client boundaries",
          "One style eliminating the other",
          "Shared business service, clear client boundaries, monitoring per API",
        ],
        answer: 3,
        explanationAr: "واجهتان فوق منطق واحد بحدود معلنة.",
        explanationEn: "Two APIs over one logic with declared boundaries.",
      },
      {
        questionAr: "مقترح هجرة كاملة بلا قياس ألم. رد هندسي؟",
        questionEn:
          "Full migration proposal without pain measurement. Engineering reply?",
        optionsAr: [
          "قياس رحلات وبايتات وزمن شاشات حقيقية وشرط قبول رقمي قبل هجرة",
          "قبول فورًا للحداثة",
          "رفض أي تغيير أبدًا",
          "هجرة نصف واجهة عشوائيًا",
        ],
        optionsEn: [
          "Measure real-screen trips, bytes, and time with numeric acceptance before migrating",
          "Accept immediately for novelty",
          "Reject any change forever",
          "Migrate half the API randomly",
        ],
        answer: 0,
        explanationAr: "ألم مقاس ومكسب متوقع يبرران مخاطرة هجرة.",
        explanationEn:
          "Measured pain and expected gain justify migration risk.",
      },
    ],
  },
  {
    slug: "grpc-introduction-comparison",
    titleAr: "مدخل إلى `gRPC` ومقارنته بـ`GraphQL` و`REST`",
    titleEn: "Introduction to gRPC and comparison with GraphQL and REST",
    summaryAr:
      "`gRPC` إطار استدعاء إجراءات بعيدة (`RPC`) بعقود `Protocol Buffers` ثنائية فوق `HTTP/2`، مولد الشيفرة للعميل والخادم، بأنماط بث (`Streaming`) أربعة. ستقرأ عقد خدمة دورات وتقارنه بمراكز تصميم `GraphQL` و`REST`، وتعرف موطنه الطبيعي اتصالًا داخليًا كثيفًا بين خدمات تملكها، وحدوده مع متصفحات وعملاء مجهولين.",
    summaryEn:
      "gRPC is a remote procedure call framework with binary Protocol Buffers contracts over HTTP/2, generated client and server code, and four streaming patterns. You will read a course-service contract and compare it with GraphQL and REST design centers, knowing its natural home as dense internal communication between services you own, and its limits with browsers and unknown clients.",
    duration: "100 دقيقة",
    source: "https://grpc.io/docs/what-is-grpc/introduction/",
    prerequisitesAr: [
      "إتمام درس مقارنة `REST` و`GraphQL`.",
      "معرفة خدمات مصغرة بمدخل وفكرة عقد مولد.",
    ],
    prerequisitesEn: [
      "REST vs GraphQL comparison lesson.",
      "Introductory microservices and generated-contract idea.",
    ],
    objectivesAr: [
      "قراءة عقد `Protocol Buffers` لخدمة ورسائلها.",
      "شرح توليد شيفرة عميل وخادم من عقد واحد.",
      "تمييز أنماط `gRPC` الأربعة: أحادي وبث خادم وعميل وثنائي.",
      "مقارنة مراكز تصميم `gRPC` و`GraphQL` و`REST` بسياقاتها.",
      "الحكم على حدود `gRPC` مع متصفح وعملاء مجهولين.",
    ],
    objectivesEn: [
      "Read a Protocol Buffers contract for a service and its messages.",
      "Explain generating client and server code from one contract.",
      "Distinguish gRPC's four patterns: unary, server, client, and bidirectional streaming.",
      "Compare gRPC, GraphQL, and REST design centers by context.",
      "Judge gRPC limits with browsers and unknown clients.",
    ],
    explanationAr: [
      "`gRPC` مركز تصميمه أفعال بعقد صارم: تعرّف خدمة (`Service`) بطرق (`Methods`) ورسائل (`Messages`) في ملف `Protocol Buffers`، فيولد مترجم شيفرة عميل وخادم بلغات متعددة بأنواع آمنة، وتسافر البيانات ثنائية مدمجة فوق `HTTP/2` بتعدد قنوات وضغط ترويسات. اتصال داخلي كثيف بين خدمات تملكها — تسعير ومخزون وتوصيات خلف واجهتك — موطنه الطبيعي: كمون منخفض وعقد لا ينحرف بين فرق لأن الشيفرة مولدة منه.",
      "أنماطه أربعة: أحادي (`Unary`) طلب ورد، وبث خادم (`Server Streaming`) طلب وردود متتابعة، وبث عميل (`Client Streaming`) طلبات متتابعة ورد، وبث ثنائي (`Bidirectional`) تياران متزامنان. قارن باشتراك `GraphQL`: بث `gRPC` تيار رسائل عقد صارم بين خدمات، واشتراك `GraphQL` أحداث بحقول مختارة لعملاء منتج. أداة بث بحسب مستهلكها وعقدها لا بحسب اسم لحظي واحد.",
      "حدوده واضحة: متصفح لا يتكلم `gRPC` أصليًا كاملًا فيحتاج وسيط `gRPC-Web` أو بوابة، وعملاء مجهولون يفضلون `REST` مقروءًا موثقًا أو `GraphQL` مرن الشكل على عقد ثنائي مولد، وتصحيح ثنائي أصعب من `JSON` مقروء بأدوات عادية. منظومة ناضجة قد تجمع ثلاثتها: `REST` عام لشركاء، و`GraphQL` لعملاء منتج متنوعين، و`gRPC` بين خدمات داخلية، بحدود وخدمات أعمال مشتركة لا منطق مكرر. كل أسلوب في موطنه قوة، وخارج موطنه عبء.",
    ],
    explanationEn: [
      "gRPC's design center is verbs with a strict contract: define a service with methods and messages in a Protocol Buffers file; a compiler generates client and server code in many languages with type safety; data travels binary-compact over HTTP/2 with multiplexing and header compression. Dense internal communication between services you own—pricing, inventory, recommendations behind your API—is its natural home: low latency and a contract that cannot drift between teams because code is generated from it.",
      "Its patterns are four: unary request-response, server streaming one request many responses, client streaming many requests one response, and bidirectional two simultaneous streams. Compare GraphQL subscriptions: gRPC streaming is a strict-contract message stream between services; GraphQL subscription is events with chosen fields for product clients. A streaming tool by its consumer and contract, not one realtime name.",
      "Its limits are clear: browsers do not speak full native gRPC, needing gRPC-Web proxy or gateway; unknown clients prefer readable documented REST or shape-flexible GraphQL over a generated binary contract; binary debugging is harder than readable JSON with ordinary tools. A mature ecosystem may combine all three: public REST for partners, GraphQL for varied product clients, gRPC between internal services, with boundaries and shared business services, no duplicated logic. Each style in its home is strength; outside its home, burden.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "عقد خدمة `gRPC` صغير كامل: خدمة وطريقة ورسالتان. لاحظ أرقام الحقول؛ هي هوية سلكية لا ترتيب عرض.",
            '(1) `syntax = "proto3"` إعلان صيغة `Protocol Buffers` المستعملة في العقد. (2) `service CourseService` خدمة بطرق استدعاء بعيدة معلنة. (3) `rpc GetCourse(...) returns (Course)` طريقة أحادية: طلب واحد ورد واحد. (4) `message GetCourseRequest` رسالة طلب بحقل معرّف مرقم سلكيًا. (5) `message Course` رسالة رد بحقول مرقمة لا تتغير أرقامها بعد نشر.',
          ],
          en: [
            "A small complete gRPC service contract: service, method, two messages. Notice field numbers; they are wire identity, not display order.",
            '(1) `syntax = "proto3"` declares the Protocol Buffers syntax used in the contract. (2) `service CourseService` is a service with declared remote-call methods. (3) `rpc GetCourse(...) returns (Course)` is a unary method: one request, one response. (4) `message GetCourseRequest` is a request message with a wire-numbered slug field. (5) `message Course` is a response message with numbered fields whose numbers never change after publishing.',
          ],
        },
        code: {
          language: "protobuf",
          snippet:
            'syntax = "proto3";\n\nservice CourseService {\n  rpc GetCourse(GetCourseRequest) returns (Course);\n}\n\nmessage GetCourseRequest {\n  string slug = 1;\n}\n\nmessage Course {\n  string slug = 1;\n  string title = 2;\n  int32 lessons_count = 3;\n}',
          explanation: {
            ar: "عقد صارم واحد يولد عميلًا وخادمًا بأنواع آمنة وبيانات ثنائية مدمجة.",
            en: "One strict contract generating client and server with type safety and compact binary data.",
          },
          expectedOutput:
            "# عقد يولد شيفرة عميل وخادم بأنواع آمنة\n# طلب بمعرّف ورد دورة بثلاثة حقول مرقمة",
        },
      },
      {
        title: {
          ar: "أنماط بث أربعة ومواضعها",
          en: "Four streaming patterns and their places",
        },
        paragraphs: {
          ar: [
            "أحادي لمعظم استدعاءات داخلية: سعر منتج أو حالة مخزون. بث خادم لتقدم معالجة أو نتائج بحث متدفقة لخدمة أخرى. بث عميل لرفع قياسات أو ملفات مجزأة تجمع برد واحد. ثنائي لمحادثة خدمات متزامنة أو مزامنة حية. اختيار نمط بحسب اتجاه بيانات وحجمها، لا بحسب إبهار بث؛ أحادي بسيط يكفي غالبية اتصال داخلي ويصحح ويراقب أسهل.",
            "مواعيد نهائية (`Deadlines`) وإلغاء (`Cancellation`) في `gRPC` عقد تشغيل: كل استدعاء بمهلة تنتقل عبر خدمات فلا تنتظر سلسلة كاملة أبدًا، وإلغاء عميل يوقف عمل خادم لا يحتاجه أحد. هذه حرفة اتصال داخلي ناضجة تقارن بمهلات `HTTP` وحدود كلفة `GraphQL` في طبقاتها.",
          ],
          en: [
            "Unary for most internal calls: product price or inventory status. Server streaming for processing progress or flowing search results to another service. Client streaming for uploading measurements or chunked files gathered into one response. Bidirectional for simultaneous service conversation or live synchronization. Choose pattern by data direction and volume, not streaming impressiveness; simple unary suffices for most internal communication and debugs and monitors easier.",
            "Deadlines and cancellation in gRPC are an operations contract: each call carries a deadline propagating across services so no chain waits forever, and client cancellation stops server work nobody needs. This mature internal-communication craft compares with HTTP timeouts and GraphQL cost limits in their layers.",
          ],
        },
        code: {
          language: "protobuf",
          snippet:
            "service CourseService {\n  rpc GetCourse(GetCourseRequest) returns (Course);\n  rpc WatchProgress(WatchRequest) returns (stream Progress);\n  rpc UploadMetrics(stream Metric) returns (UploadSummary);\n  rpc Sync(stream SyncMessage) returns (stream SyncMessage);\n}",
          explanation: {
            ar: "أربعة أنماط في عقد واحد، و`stream` تحدد اتجاه كل تيار.",
            en: "Four patterns in one contract; `stream` marks each stream's direction.",
          },
          expectedOutput:
            "# أحادي وبث خادم وبث عميل وبث ثنائي\n# كلمة stream تحدد اتجاه التيار",
        },
      },
      {
        title: {
          ar: "ثلاثة أساليب في منظومة واحدة",
          en: "Three styles in one ecosystem",
        },
        paragraphs: {
          ar: [
            "منتج ناضج: شريك خارجي يقرأ كتالوجًا بـ`REST` موثق مخزن وسيطًا، وتطبيق منتج يستعلم شاشات متداخلة بـ`GraphQL`، وواجهة `GraphQL` نفسها تستدعي خدمات تسعير وتوصيات داخلية بـ`gRPC` سريع العقد. حدود كل طبقة معلنة ومنطق أعمال في خدمات مشتركة، فلا أسلوب يزحف لموطن غيره. رسم حدودك على ورقة قبل شيفرة: من يستهلك كل واجهة، وبأي عقد، وبأي حماية ومراقبة.",
            "تصحيح ومراقبة تختلف: `JSON` مقروء في `REST` و`GraphQL` بأدوات عادية، وثنائي `gRPC` يحتاج أدوات فك عقد وسجلات منظمة بمعرّفات تتبع تنتقل عبر خدمات. كلفة تشغيل داخلة في قرار أسلوب لا ملحقة به.",
          ],
          en: [
            "A mature product: an external partner reads a catalog via documented intermediary-cached REST; the product app queries nested screens via GraphQL; that GraphQL API itself calls internal pricing and recommendation services via fast-contract gRPC. Each layer's boundaries declared, business logic in shared services, no style creeping into another's home. Draw your boundaries on paper before code: who consumes each API, with which contract, protection, and monitoring.",
            "Debugging and monitoring differ: readable JSON in REST and GraphQL with ordinary tools; binary gRPC needs contract-decoding tools and structured logs with trace ids propagating across services. Operations cost belongs inside the style decision, not appended to it.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const layers = [\n  ['external partners', 'REST/OpenAPI, intermediary cache'],\n  ['product app screens', 'GraphQL, field choice, cost limits'],\n  ['internal services', 'gRPC, generated contract, deadlines'],\n];\nfor (const [consumer, style] of layers) console.log(consumer, '->', style);",
          explanation: {
            ar: "ثلاثة أساليب بثلاثة مستهلكين وحدود معلنة في منظومة واحدة.",
            en: "Three styles for three consumers with declared boundaries in one ecosystem.",
          },
          expectedOutput:
            "external partners -> REST/OpenAPI, intermediary cache\nproduct app screens -> GraphQL, field choice, cost limits\ninternal services -> gRPC, generated contract, deadlines",
        },
      },
      {
        title: {
          ar: "جدول قرار: أسلوب بحسب مستهلك واتصال",
          en: "Decision table: style by consumer and communication",
        },
        paragraphs: {
          ar: ["مستهلك الواجهة واتجاه بياناتها وكلفة عقدها تقرر الأسلوب."],
          en: [
            "API consumer, data direction, and contract cost decide the style.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أسلوب بحسب مستهلك واتصال",
            en: "Decision table: style by consumer and communication",
          },
          headers: {
            ar: ["المستهلك", "الأسلوب", "المكسب", "الثمن"],
            en: ["Consumer", "Style", "Gain", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "خدمات داخلية كثيفة تملكها",
                "`gRPC` بعقد مولد",
                "كمون منخفض وأنواع آمنة وبث",
                "ثنائي أصعب تصحيحًا ومتصفح يحتاج وسيطًا",
              ],
              cellsEn: [
                "Dense internal services you own",
                "gRPC generated contract",
                "Low latency, type safety, streaming",
                "Binary harder to debug; browser needs proxy",
              ],
            },
            {
              cellsAr: [
                "عملاء منتج شاشات متنوعة",
                "`GraphQL` بحقول مختارة",
                "شكل دقيق وطلب متداخل واحد",
                "تفويض حقلي وحدود كلفة",
              ],
              cellsEn: [
                "Product clients, varied screens",
                "GraphQL chosen fields",
                "Precise shape, one nested request",
                "Field authorization, cost limits",
              ],
            },
            {
              cellsAr: [
                "شركاء مجهولون موارد مستقرة",
                "`REST` و`OpenAPI`",
                "دلالات موحدة وتخزين وسيط",
                "إفراط أو نقص جلب محتمل",
              ],
              cellsEn: [
                "Unknown partners, stable resources",
                "REST and OpenAPI",
                "Uniform semantics, intermediary cache",
                "Possible over/under-fetching",
              ],
            },
            {
              cellsAr: [
                "بث قياسات من عميل داخلي",
                "بث عميل `gRPC`",
                "تيارات مجزأة برد مجمع",
                "عقد صارم وإدارة تيار",
              ],
              cellsEn: [
                "Metrics stream from internal client",
                "gRPC client streaming",
                "Chunked streams, gathered response",
                "Strict contract, stream management",
              ],
            },
            {
              cellsAr: [
                "متصفح مباشر بلا وسيط",
                "`REST` أو `GraphQL`",
                "نقل ويب أصلي مقروء",
                "لا عقد ثنائي مولد مباشر",
              ],
              cellsEn: [
                "Direct browser, no proxy",
                "REST or GraphQL",
                "Native readable web transport",
                "No direct generated binary contract",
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
          ar: "`gRPC` واجهة متصفح مباشرة بلا وسيط",
          en: "gRPC as direct browser API without proxy",
        },
        body: {
          ar: "متصفح لا يتكلم `gRPC` أصليًا كاملًا؛ وسيط `gRPC-Web` أو بوابة `REST`/`GraphQL` أمامه. اختر نقلًا بحسب مستهلك فعلي.",
          en: "Browsers do not speak full native gRPC; a gRPC-Web proxy or REST/GraphQL gateway stands before it. Choose transport by actual consumer.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تغيير أرقام حقول عقد منشور",
          en: "Changing published contract field numbers",
        },
        body: {
          ar: "رقم الحقل هوية سلكية؛ تغييره أو إعادة استعماله يكسر عملاء قدامى صامتًا. أضف أرقامًا جديدة واحجز المحذوف.",
          en: "Field number is wire identity; changing or reusing it silently breaks old clients. Add new numbers and reserve removed ones.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بث ثنائي لكل اتصال داخلي",
          en: "Bidirectional streaming for every internal call",
        },
        body: {
          ar: "تعقيد تيار وإدارة حالة لاستدعاء أحادي بسيط عبء تشغيل. نمط بحسب اتجاه بيانات وحجمها.",
          en: "Stream complexity and state management for a simple unary call is operations burden. Pattern by data direction and volume.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عقد خدمة توصيات داخلية",
          en: "Internal recommendations service contract",
        },
        prompt: {
          ar: "اكتب عقد `Protocol Buffers` لخدمة توصيات داخلية بطريقة أحادية تأخذ معرّف طالب وتعيد قائمة معرّفات دورات، مع ترقيم حقول سليم.",
          en: "Write a Protocol Buffers contract for an internal recommendations service with a unary method taking learner id and returning course id list, with sound field numbering.",
        },
        requirements: {
          ar: [
            "خدمة وطريقة أحادية مسماة بوضوح.",
            "رسالتا طلب ورد بحقول مرقمة.",
            "قائمة معرّفات بصيغة `repeated`.",
          ],
          en: [
            "Service and clearly named unary method.",
            "Request and response messages with numbered fields.",
            "Id list in `repeated` form.",
          ],
        },
        hint: {
          ar: "أرقام حقول تبدأ من 1 ولا تتكرر داخل رسالة.",
          en: "Field numbers start at 1 and never repeat inside a message.",
        },
        solution: {
          language: "protobuf",
          code: 'syntax = "proto3";\n\nservice RecommendationService {\n  rpc Recommend(RecommendRequest) returns (RecommendResponse);\n}\n\nmessage RecommendRequest {\n  string learner_id = 1;\n  int32 limit = 2;\n}\n\nmessage RecommendResponse {\n  repeated string course_slugs = 1;\n}',
          explanation: {
            ar: "عقد داخلي صارم يولد عميلًا وخادمًا بأنواع آمنة.",
            en: "Strict internal contract generating type-safe client and server.",
          },
        },
      },
      {
        title: {
          ar: "وزّع ثلاثة أساليب على منتج",
          en: "Distribute three styles over a product",
        },
        prompt: {
          ar: "منتج فيه شركاء كتالوج خارجيون وتطبيق شاشات متداخلة وخدمتا تسعير وتوصيات داخليتان. وزّع `REST` و`GraphQL` و`gRPC` بحدود ومستهلك لكل وبرر.",
          en: "A product has external catalog partners, a nested-screen app, and internal pricing and recommendation services. Distribute REST, GraphQL, and gRPC with boundaries and consumer each, justified.",
        },
        requirements: {
          ar: [
            "أسلوب لكل مستهلك بحد معلن.",
            "منطق أعمال مشترك لا مكرر.",
            "حماية ومراقبة مناسبة لكل طبقة.",
          ],
          en: [
            "Style per consumer with declared boundary.",
            "Shared business logic, not duplicated.",
            "Protection and monitoring fitting each layer.",
          ],
        },
        hint: {
          ar: "مستهلك كل واجهة يقرر أسلوبها وحدها.",
          en: "Each API's consumer decides its style and boundary.",
        },
        solution: {
          language: "javascript",
          code: "// شركاء كتالوج: REST/OpenAPI عام بتخزين وسيط.\n// تطبيق شاشات: GraphQL بحقول مختارة وحدود كلفة وتفويض حقلي.\n// تسعير وتوصيات داخليتان: gRPC بعقد مولد ومواعيد نهائية.\n// منطق أعمال في خدمات مشتركة ومراقبة بمعرّف تتبع عبر طبقات.\nconsole.log('three styles, three consumers, shared logic');",
          explanation: {
            ar: "ثلاثة أساليب بحدود مستهلك ومنطق مشترك ومراقبة طبقات.",
            en: "Three styles with consumer boundaries, shared logic, layer monitoring.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`gRPC` أفعال بعقد `Protocol Buffers` مولد ثنائي فوق `HTTP/2`.",
      "موطنه اتصال داخلي كثيف بين خدمات تملكها بكمون منخفض.",
      "أنماطه أحادي وبث خادم وعميل وثنائي بحسب اتجاه بيانات.",
      "متصفح وعملاء مجهولون حدوده؛ وسيط أو أسلوب ويب أمامهم.",
      "ثلاثة أساليب تتعايش بحدود مستهلك ومنطق أعمال مشترك.",
    ],
    takeawaysEn: [
      "gRPC is verbs with a generated binary Protocol Buffers contract over HTTP/2.",
      "Its home is dense internal communication between owned services at low latency.",
      "Its patterns are unary, server, client, and bidirectional streaming by data direction.",
      "Browsers and unknown clients are its limits; proxy or web style before them.",
      "Three styles coexist with consumer boundaries and shared business logic.",
    ],
    glossary: [
      {
        term: "Protocol Buffers",
        definition: {
          ar: "لغة عقد رسائل مرقمة الحقول تولد شيفرة وتسلسل ثنائيًا مدمجًا.",
          en: "Numbered-field message contract language generating code and compact binary serialization.",
        },
      },
      {
        term: "Unary RPC",
        definition: {
          ar: "استدعاء طلب واحد ورد واحد أبسط أنماط `gRPC`.",
          en: "One request and one response, gRPC's simplest pattern.",
        },
      },
      {
        term: "Streaming",
        definition: {
          ar: "تيارات رسائل متتابعة باتجاه خادم أو عميل أو كليهما.",
          en: "Successive message streams toward server, client, or both.",
        },
      },
      {
        term: "Deadline",
        definition: {
          ar: "مهلة استدعاء تنتقل عبر خدمات فلا انتظار أبدي في سلسلة.",
          en: "Call deadline propagating across services so no chain waits forever.",
        },
      },
      {
        term: "Generated Code",
        definition: {
          ar: "شيفرة عميل وخادم مولدة من عقد فلا ينحرفان عنه.",
          en: "Client and server code generated from a contract so they cannot drift from it.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// grpc-demo.js — مراكز تصميم ثلاثة أساليب\nconst styles = [\n  ['REST', 'resources + HTTP semantics', 'public partners'],\n  ['GraphQL', 'data graph + field choice', 'product clients'],\n  ['gRPC', 'verbs + generated contract', 'internal services'],\n];\nfor (const [name, center, home] of styles) {\n  console.log(name, '|', center, '|', home);\n}",
    quiz: [
      {
        questionAr:
          "اتصال كثيف بين خدمتي تسعير وتوصيات تملكهما بكمون منخفض وعقد صارم. أسلوب أقرب؟",
        questionEn:
          "Dense communication between owned pricing and recommendation services, low latency, strict contract. Closer style?",
        optionsAr: [
          "`gRPC` بعقد مولد ثنائي فوق `HTTP/2`",
          "`REST` عام لشركاء",
          "استطلاع متصفح",
          "بلا عقد",
        ],
        optionsEn: [
          "gRPC with generated binary contract over HTTP/2",
          "Public REST for partners",
          "Browser polling",
          "No contract",
        ],
        answer: 0,
        explanationAr: "موطن `gRPC` الطبيعي اتصال داخلي مملوك كثيف.",
        explanationEn:
          "gRPC's natural home is dense owned internal communication.",
      },
      {
        questionAr: "متصفح يحتاج واجهة مباشرة بلا وسيط. موقف `gRPC` أصلي كامل؟",
        questionEn:
          "A browser needs a direct API without proxy. Full native gRPC stance?",
        optionsAr: [
          "يعمل أصليًا كاملًا دائمًا",
          "لا يتكلمه متصفح كاملًا؛ وسيط `gRPC-Web` أو أسلوب ويب أمامه",
          "يلغي الحاجة لمخطط",
          "يحول `JSON` ثنائيًا وحده",
        ],
        optionsEn: [
          "Works fully natively always",
          "Browsers do not speak it fully; gRPC-Web proxy or web style before it",
          "Removes schema need",
          "Turns JSON binary alone",
        ],
        answer: 1,
        explanationAr: "نقل بحسب مستهلك فعلي لا تفضيل خادم.",
        explanationEn: "Transport by actual consumer, not server preference.",
      },
      {
        questionAr: "طريقة `rpc Watch(...) returns (stream Progress)` نمطها؟",
        questionEn:
          "Method `rpc Watch(...) returns (stream Progress)` pattern?",
        optionsAr: ["أحادي", "بث عميل", "بث خادم: طلب وردود متتابعة", "بلا بث"],
        optionsEn: [
          "Unary",
          "Client streaming",
          "Server streaming: one request, successive responses",
          "No streaming",
        ],
        answer: 2,
        explanationAr: "`stream` في الرد تيار خادم متتابع.",
        explanationEn: "`stream` in response is a successive server stream.",
      },
      {
        questionAr: "رقم حقل عقد `Protocol Buffers` منشور. قاعدة تغييره؟",
        questionEn: "Published Protocol Buffers field number. Change rule?",
        optionsAr: [
          "يغير بحرية عند إعادة ترتيب",
          "يعاد استعماله لحقل آخر",
          "يحذف بلا حجز",
          "هوية سلكية لا تتغير ولا يعاد استعمالها؛ أضف جديدًا واحجز محذوفًا",
        ],
        optionsEn: [
          "Change freely on reorder",
          "Reuse for another field",
          "Delete without reserving",
          "Wire identity never changes or reuses; add new and reserve removed",
        ],
        answer: 3,
        explanationAr: "أرقام حقول عقد سلكي مع عملاء قدامى.",
        explanationEn: "Field numbers are a wire contract with old clients.",
      },
    ],
  },
  {
    slug: "testing-schema-evolution-observability",
    titleAr:
      "الاختبار وتطور المخطط والمراقبة (`Testing` و`Schema Evolution` و`Observability`)",
    titleEn: "Testing, schema evolution, and observability",
    summaryAr:
      "خادم `GraphQL` إنتاجي يختبر محللاته وعملياته وصلاحياته، ويطوّر مخططه بإضافات آمنة وإهمال معلن ومراقبة استعمال حقول، ويراقب عملياته باسم وكلفة وزمن وأخطاء حقل. ستكتب اختبارات محلل وصلاحية وعملية كاملة، وخطة إهمال حقل بلا كسر عملاء، ولوحة مراقبة تقود قرارات حدود ومخطط.",
    summaryEn:
      "A production GraphQL server tests its resolvers, operations, and permissions, evolves its schema with safe additions, declared deprecation, and field-usage monitoring, and observes operations by name, cost, time, and field errors. You will write resolver, permission, and full-operation tests, a field-deprecation plan without breaking clients, and a monitoring view driving limit and schema decisions.",
    duration: "110 دقيقة",
    source: "https://graphql.org/learn/best-practices/",
    prerequisitesAr: [
      "إتمام دروس المحللات والتفويض والأمان والتخزين.",
      "معرفة اختبارات وحدوية وتكامل بمدخل.",
    ],
    prerequisitesEn: [
      "Resolvers, authorization, security, and caching lessons.",
      "Introductory unit and integration testing.",
    ],
    objectivesAr: [
      "كتابة اختبار محلل بسياق وهمي وأدوار متعددة.",
      "اختبار عملية كاملة ضد مخطط وبيانات اختبار.",
      "تطوير مخطط بإضافة آمنة وإهمال معلن قبل حذف.",
      "مراقبة استعمال حقول قبل إزالتها من مخطط.",
      "بناء مراقبة عمليات باسم وكلفة وزمن وأخطاء حقل.",
    ],
    objectivesEn: [
      "Write a resolver test with fake context and multiple roles.",
      "Test a full operation against schema and test data.",
      "Evolve schema with safe additions and declared deprecation before removal.",
      "Monitor field usage before removing fields from schema.",
      "Build operation observability by name, cost, time, and field errors.",
    ],
    explanationAr: [
      "اختبار `GraphQL` طبقات: محلل منفرد بسياق وهمي سريع دقيق، وعملية كاملة ضد مخطط وبيانات اختبار تتحقق شكل رد وصلاحيات وردود جزئية، واختبار عقد يمنع كسر مخطط عملاء قائمين. صلاحيات حقول وطفرات تختبر بأدوار زائر وطالب وصاحب ومشرف في كل تغيير، لأن نسيان فحص ثغرة لا يظهر في اختبار نجاح وحده. وحدود كلفة وعمق تختبر باستعلامات هجومية معروفة ترفض قبل تنفيذ.",
      "تطور مخطط مستمر بلا إصدار شامل: إضافة حقل أو نوع أو قيمة تعداد اختيارية آمنة غالبًا، وتغيير نوع حقل أو حذفه أو جعل اختياري إلزاميًا كسر عقد. إهمال معلن (`@deprecated`) يعلّم حقلًا قديمًا بسبب وبديل، ومراقبة استعماله بعمليات عملاء حقيقية حتى يصفر أو يهاجر أصحابه، ثم حذف في نافذة معلنة. حذف حقل مستعمل بلا مراقبة يكسر عملاء لا تراهم في شيفرتك، خصوصًا جوال بإصدارات قديمة تعيش طويلًا.",
      "مراقبة عملية باسمها وكلفتها وزمنها وأخطاء حقولها بمسارات ورموز، ومعدلات رفض حدود وصلاحيات، ونسبة إصابة تخزين. لوحة كهذه تجيب: أي شاشة بطيئة؟ أي حقل يفشل أو يستكشف؟ أي حقل مهمل ما زال مستعملًا؟ بلا مراقبة حدود كلفة مخمنة وإهمال أعمى وصلاحيات تستكشف صامتًا. معرّف تتبع يربط عملية `GraphQL` بخدمات خلفها فيرى فريقك سلسلة كاملة عند حادث.",
    ],
    explanationEn: [
      "GraphQL testing is layered: an isolated resolver with fake context, fast and precise; a full operation against schema and test data verifying response shape, permissions, and partial responses; and a contract test preventing schema breakage for existing clients. Field and mutation permissions test across visitor, learner, owner, and admin roles on every change, because a forgotten check is a vulnerability invisible to success-only tests. Cost and depth limits test with known attack queries rejected before execution.",
      "Continuous schema evolution without wholesale versioning: adding a field, type, or optional enum value is usually safe; changing a field's type, removing it, or making optional required breaks contract. Declared deprecation (`@deprecated`) marks an old field with reason and replacement; monitor its usage by real client operations until zero or owners migrate, then remove in an announced window. Removing a used field without monitoring breaks clients invisible in your code, especially long-lived old mobile versions.",
      "Observe operations by name, cost, time, and field errors with paths and codes, limit and permission rejection rates, and cache hit ratio. Such a view answers: which screen is slow? Which field fails or is probed? Which deprecated field is still used? Without observability, cost limits are guessed, deprecation is blind, and permissions are probed silently. A trace id links a GraphQL operation to services behind it so your team sees the full chain during an incident.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "اختبار صلاحية محلل بسياق وهمي في أسطر. غيّر دور السياق لمشرف وتوقع نتيجة معاكسة.",
            "(1) `test('instructor email hidden...')` اسم اختبار يصف سلوك صلاحية متوقعًا. (2) `const ctx` سياق وهمي بطالب عادي بلا خادم حقيقي. (3) `resolvers.Instructor.email(...)` استدعاء محلل مباشرة بكائن مدرّس وسياق. (4) `expect(result).toBeNull()` تأكيد رفض جزئي بفراغ لا تسريب بريد.",
          ],
          en: [
            "A resolver permission test with fake context in lines. Change context role to admin and expect the opposite result.",
            "(1) `test('instructor email hidden...')` test name describing expected permission behavior. (2) `const ctx` fake context with an ordinary learner, no real server. (3) `resolvers.Instructor.email(...)` direct resolver call with instructor object and context. (4) `expect(result).toBeNull()` asserts partial rejection by null, no email leakage.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "test('instructor email hidden from learners', () => {\n  const ctx = { user: { id: 9, role: 'LEARNER' } };\n  const result = resolvers.Instructor.email(\n    { id: 7, email: 'teacher@example.com' }, {}, ctx);\n  expect(result).toBeNull();\n});",
          explanation: {
            ar: "صلاحية مختبرة بسياق وهمي سريع قبل أي نشر.",
            en: "Permission tested with fast fake context before any release.",
          },
          expectedOutput:
            "# اختبار ناجح: طالب لا يرى بريد مدرّس\n# سياق وهمي بلا خادم ولا قاعدة بيانات",
        },
      },
      {
        title: {
          ar: "اختبار عملية كاملة وعقد مخطط",
          en: "Full-operation and schema-contract tests",
        },
        paragraphs: {
          ar: [
            "عملية كاملة ضد مخطط وبيانات اختبار تتحقق أن استعلام شاشة حقيقي يعيد شكلًا متوقعًا، وأن فشل قسم قابل للفراغ رد جزئي لا انهيار، وأن متغيرات خاطئة ترفض تحققًا. اختبار عقد يقارن مخططًا جديدًا بقديم ويصنف تغييرات كاسرة — حذف حقل وتغيير نوع وتضييق فراغ — فيمنع دمجها بلا خطة هجرة. أتمتة هذين في خط تكامل مستمر تجعل تطور مخطط آمنًا بسرعة فريق لا بحذر فردي متعب.",
            "بيانات اختبار واقعية الشكل بلا بيانات مستخدمين حقيقية، وسياقات أدوار جاهزة يعاد استعمالها عبر اختبارات صلاحية. اختبار بطيء هش بلا حتمية يهمل حتى يلغى؛ اختبارات سريعة حتمية تحرس فعلًا.",
          ],
          en: [
            "A full operation against schema and test data verifies a real screen query returns expected shape, nullable-section failure is a partial response not collapse, and wrong variables reject by validation. A contract test compares new schema to old and classifies breaking changes—field removal, type change, nullability tightening—blocking merge without a migration plan. Automating both in continuous integration makes schema evolution safe at team speed, not by tired individual caution.",
            "Realistic-shaped test data without real user data, and ready role contexts reused across permission tests. Slow flaky non-deterministic tests get neglected until deleted; fast deterministic tests truly guard.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "test('course screen returns partial data when recommendations fail', async () => {\n  const result = await executeOperation({\n    query: COURSE_SCREEN,\n    variables: { slug: 'graphql' },\n    context: learnerContext,\n  });\n  expect(result.data.course.title).toBeTruthy();\n  expect(result.data.course.recommendations).toBeNull();\n  expect(result.errors[0].extensions.code).toBe('SERVICE_UNAVAILABLE');\n});",
          explanation: {
            ar: "اختبار عملية يتحقق عقد شاشة ورد جزئي ورمز خطأ معًا.",
            en: "Operation test verifying screen contract, partial response, and error code together.",
          },
          expectedOutput:
            "# عملية كاملة تتحقق شكلًا وردًا جزئيًا ورمز خطأ\n# لا محللًا منفردًا وحده",
        },
      },
      {
        title: {
          ar: "إهمال حقل ومراقبة استعماله",
          en: "Deprecating a field and monitoring its usage",
        },
        paragraphs: {
          ar: [
            "حقل `lessons_count` قديم يراد استبداله بـ`lessonsCount`: أضف الجديد، وعلّم القديم مهملًا بسبب وبديل في مخطط، وراقب عمليات تستعمله بعميل وإصدار، وهاجر أصحابها، ثم احذف حين يصفر استعماله مدة معلنة. حذف فوري يكسر جوالًا قديمًا لا تحدثه أنت. إهمال بلا مراقبة استعمال إعلان نية لا خطة هجرة، ومراقبة بلا نافذة حذف تبقي دينًا أبديًا؛ الاثنان معًا خطة.",
            "لوحة مراقبة عمليات باسم وكلفة وزمن وأخطاء ورفض حدود واستعمال حقول مهملة تقود قرارات مخطط وحدود ببيانات. راجعها دوريًا مع فريق منتج، فحقل بطيء أو فاشل أو مستكشف قرار منتج وأمان لا مجرد رسم بياني.",
          ],
          en: [
            "An old `lessons_count` field to replace with `lessonsCount`: add the new, mark the old deprecated with reason and replacement in schema, monitor operations using it by client and version, migrate owners, then remove when usage is zero for an announced period. Immediate removal breaks old mobile versions you do not update. Deprecation without usage monitoring is an intention statement, not a migration plan; monitoring without a removal window keeps debt forever; both together are a plan.",
            "An operations view by name, cost, time, errors, limit rejections, and deprecated-field usage drives schema and limit decisions by data. Review it periodically with the product team; a slow, failing, or probed field is a product and security decision, not merely a chart.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            'type Course {\n  id: ID!\n  lessonsCount: Int!\n  lessons_count: Int!\n    @deprecated(reason: "Use lessonsCount instead")\n}',
          explanation: {
            ar: "إهمال معلن ببديل يهاجر عملاء قبل حذف آمن.",
            en: "Declared deprecation with replacement migrates clients before safe removal.",
          },
          expectedOutput:
            "# جديد مضاف وقديم مهمل معلن بسبب وبديل\n# حذف بعد صفر استعمال مراقب ونافذة معلنة",
        },
      },
      {
        title: {
          ar: "جدول قرار: تغيير مخطط آمن أم كاسر؟",
          en: "Decision table: safe or breaking schema change?",
        },
        paragraphs: {
          ar: ["صنّف تغيير مخطط قبل دمجه واحمِ عملاء لا تراهم."],
          en: [
            "Classify schema changes before merging and protect clients you cannot see.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تغيير مخطط آمن أم كاسر؟",
            en: "Decision table: safe or breaking schema change?",
          },
          headers: {
            ar: ["التغيير", "الحكم", "الخطة", "احذر"],
            en: ["Change", "Verdict", "Plan", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "إضافة حقل اختياري جديد",
                "آمن غالبًا",
                "نشر وتوثيق في مخطط",
                "اسم يتصادم مستقبلًا بلا تفكير",
              ],
              cellsEn: [
                "Adding new optional field",
                "Usually safe",
                "Publish and document in schema",
                "Name colliding future without thought",
              ],
            },
            {
              cellsAr: [
                "حذف حقل مستعمل",
                "كاسر",
                "إهمال ومراقبة استعمال وهجرة ثم حذف",
                "جوال قديم ينكسر صامتًا",
              ],
              cellsEn: [
                "Removing used field",
                "Breaking",
                "Deprecate, monitor usage, migrate, then remove",
                "Old mobile breaks silently",
              ],
            },
            {
              cellsAr: [
                "تغيير نوع حقل",
                "كاسر",
                "حقل جديد باسم جديد وإهمال قديم",
                "عميل يفسر نوعًا قديمًا",
              ],
              cellsEn: [
                "Changing field type",
                "Breaking",
                "New field with new name, deprecate old",
                "Clients interpreting old type",
              ],
            },
            {
              cellsAr: [
                "جعل اختياري إلزاميًا",
                "كاسر",
                "مراقبة غياب وهجرة مرسلين أولًا",
                "طلبات قديمة ترفض فجأة",
              ],
              cellsEn: [
                "Making optional required",
                "Breaking",
                "Monitor absence, migrate senders first",
                "Old requests suddenly reject",
              ],
            },
            {
              cellsAr: [
                "إضافة قيمة تعداد",
                "آمن غالبًا بحذر عميل",
                "إعلان واختبار عملاء لا يعرفونها",
                "عميل صارم يرفض قيمة جديدة",
              ],
              cellsEn: [
                "Adding enum value",
                "Usually safe, client care",
                "Announce and test clients unaware of it",
                "Strict clients reject new value",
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
          ar: "حذف حقل بلا مراقبة استعمال",
          en: "Removing a field without usage monitoring",
        },
        body: {
          ar: "عملاء جوال قدامى لا تراهم في شيفرتك ينكسرون صامتًا. إهمال ومراقبة وهجرة ونافذة حذف معلنة.",
          en: "Old mobile clients invisible in your code break silently. Deprecate, monitor, migrate, announced removal window.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "اختبار نجاح صلاحية فقط",
          en: "Success-only permission testing",
        },
        body: {
          ar: "مشرف يرى حقلًا لا يثبت طالبًا لا يراه. أدوار زائر وطالب وصاحب ومشرف في كل اختبار حساس.",
          en: "Admin seeing a field does not prove learners cannot. Visitor, learner, owner, and admin roles in every sensitive test.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "مراقبة بلا اسم عملية وكلفة",
          en: "Monitoring without operation name and cost",
        },
        body: {
          ar: "بطء مجهول المصدر وحدود مخمنة. اسم وكلفة وزمن وأخطاء حقل لكل عملية.",
          en: "Unknown-source slowness and guessed limits. Name, cost, time, and field errors per operation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اختبارات أدوار لحقل حساس وطفرة",
          en: "Role tests for a sensitive field and mutation",
        },
        prompt: {
          ar: "اكتب خطة اختبارات بأربعة أدوار لحقل بريد مدرّس وطفرة نشر دورة، بنتيجة متوقعة لكل دور في كل عملية.",
          en: "Write a four-role test plan for instructor email field and publish-course mutation, with expected result per role per operation.",
        },
        requirements: {
          ar: [
            "أدوار زائر وطالب وصاحب ومشرف كاملة.",
            "نتيجة حقل وطفرة لكل دور.",
            "رفض طفرة بلا أثر جانبي مذكور.",
          ],
          en: [
            "Complete visitor, learner, owner, and admin roles.",
            "Field and mutation result per role.",
            "Mutation rejection with no side effect stated.",
          ],
        },
        hint: {
          ar: "جدول أدوار بعمليتين يكشف فحصًا منسيًا فورًا.",
          en: "A roles-by-operations table exposes a forgotten check instantly.",
        },
        solution: {
          language: "javascript",
          code: "const cases = [\n  ['visitor', null, 'reject'],\n  ['learner', null, 'reject'],\n  ['owner instructor', 'email', 'publish own'],\n  ['admin', 'email', 'publish any'],\n];\nfor (const [role, email, publish] of cases) {\n  console.log(role, '| email:', email, '| publish:', publish);\n}\n// رفض نشر يتحقق بلا تغيير حالة دورة في قاعدة اختبار",
          explanation: {
            ar: "مصفوفة أدوار بعمليتين ونتيجة متوقعة وبلا أثر عند رفض.",
            en: "Role matrix across two operations with expected results and no rejection side effect.",
          },
        },
      },
      {
        title: { ar: "خطة إهمال حقل قديم", en: "Old-field deprecation plan" },
        prompt: {
          ar: "حقل `course_name` يراد استبداله بـ`title` وعملاء جوال قدامى يستعملونه. اكتب خطة إهمال بمراحل ومراقبة استعمال وشرط حذف ونافذة إعلان.",
          en: "Field `course_name` is to be replaced by `title`; old mobile clients use it. Write a deprecation plan with stages, usage monitoring, removal condition, and announcement window.",
        },
        requirements: {
          ar: [
            "إضافة جديد وإهمال معلن ببديل.",
            "مراقبة استعمال بعميل وإصدار.",
            "شرط حذف رقمي ونافذة إعلان.",
          ],
          en: [
            "Add new and declared deprecation with replacement.",
            "Usage monitoring by client and version.",
            "Numeric removal condition and announcement window.",
          ],
        },
        hint: {
          ar: "حذف آخر مرحلة بعد صفر استعمال مراقب، لا أول قرار.",
          en: "Removal is the last stage after monitored zero usage, not the first decision.",
        },
        solution: {
          language: "graphql",
          code: 'type Course {\n  id: ID!\n  title: String!\n  course_name: String!\n    @deprecated(reason: "Use title instead")\n}\n# مراحل: إضافة title، إهمال course_name، مراقبة استعماله\n# بعميل وإصدار، هجرة أصحاب، حذف بعد صفر استعمال 30 يومًا\n# ونافذة إعلان معلنة للفرق والشركاء.',
          explanation: {
            ar: "خطة هجرة مرحلية بشرط حذف مراقب لا حذف فوري كاسر.",
            en: "Staged migration plan with monitored removal condition, not immediate breaking removal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختبار طبقات: محلل بسياق وهمي وعملية كاملة وعقد مخطط.",
      "صلاحيات تختبر بأدوار متعددة لا بنجاح مشرف وحده.",
      "إضافة آمنة وإهمال معلن ومراقبة استعمال قبل حذف حقل.",
      "تغيير نوع وحذف مستعمل وتضييق فراغ تغييرات كاسرة.",
      "مراقبة باسم وكلفة وزمن وأخطاء تقود حدودًا ومخططًا ببيانات.",
    ],
    takeawaysEn: [
      "Layered testing: resolver with fake context, full operation, schema contract.",
      "Permissions test across multiple roles, not admin success alone.",
      "Safe addition, declared deprecation, and usage monitoring before field removal.",
      "Type change, used-field removal, and nullability tightening are breaking changes.",
      "Monitoring by name, cost, time, and errors drives limits and schema by data.",
    ],
    glossary: [
      {
        term: "Contract Test",
        definition: {
          ar: "اختبار يقارن مخططًا جديدًا بقديم ويمنع كسرًا بلا خطة.",
          en: "Test comparing new schema to old, blocking breakage without a plan.",
        },
      },
      {
        term: "Deprecation",
        definition: {
          ar: "إهمال معلن لحقل بسبب وبديل قبل حذفه بمراقبة استعمال.",
          en: "Declared field deprecation with reason and replacement before monitored removal.",
        },
      },
      {
        term: "Breaking Change",
        definition: {
          ar: "تغيير مخطط يكسر عملاء قائمين كحذف مستعمل أو تغيير نوع.",
          en: "Schema change breaking existing clients, like used-field removal or type change.",
        },
      },
      {
        term: "Observability",
        definition: {
          ar: "مراقبة عمليات باسم وكلفة وزمن وأخطاء لتشخيص وقرار.",
          en: "Monitoring operations by name, cost, time, and errors for diagnosis and decisions.",
        },
      },
      {
        term: "Fake Context",
        definition: {
          ar: "سياق وهمي بأدوار ومصادر اختبار لاختبار محلل منفرد سريع.",
          en: "Fake context with test roles and sources for fast isolated resolver tests.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// testing-demo.js — مصفوفة أدوار وصلاحيات\nfunction canSeeEmail(role, isOwner) {\n  return role === 'ADMIN' || isOwner;\n}\nfor (const [role, owner] of [['VISITOR', false], ['LEARNER', false], ['INSTRUCTOR', true], ['ADMIN', false]]) {\n  console.log(role, 'owner=' + owner, '->', canSeeEmail(role, owner));\n}",
    quiz: [
      {
        questionAr: "حذف حقل يستعمله جوال قديم بلا مراقبة استعمال. الحكم؟",
        questionEn:
          "Removing a field old mobile uses without usage monitoring. Verdict?",
        optionsAr: [
          "آمن إن كان الاسم قديمًا",
          "كاسر صامت لعملاء لا تراهم؛ إهمال ومراقبة وهجرة قبل حذف",
          "آمن في إنتاج فقط",
          "يلغي الحاجة لاختبار",
        ],
        optionsEn: [
          "Safe if name is old",
          "Silently breaking for invisible clients; deprecate, monitor, migrate before removal",
          "Safe in production only",
          "Removes testing need",
        ],
        answer: 1,
        explanationAr: "استعمال حقيقي مراقب شرط حذف آمن.",
        explanationEn: "Monitored real usage is safe removal's condition.",
      },
      {
        questionAr: "اختبار صلاحية ناجح بمشرف فقط. ما النقص؟",
        questionEn:
          "Permission test succeeding with admin only. What is missing?",
        optionsAr: [
          "سرعة اختبار",
          "بيانات حقيقية",
          "أدوار زائر وطالب وصاحب تثبت رفض غير مصرح",
          "اسم عملية أطول",
        ],
        optionsEn: [
          "Test speed",
          "Real data",
          "Visitor, learner, and owner roles proving unauthorized rejection",
          "Longer operation name",
        ],
        answer: 2,
        explanationAr: "نجاح مصرح لا يثبت رفض غير مصرح.",
        explanationEn:
          "Authorized success does not prove unauthorized rejection.",
      },
      {
        questionAr: "إضافة حقل اختياري جديد لمخطط. تصنيف غالب؟",
        questionEn:
          "Adding a new optional field to schema. Usual classification?",
        optionsAr: [
          "كاسر دائمًا",
          "يلغي إهمالًا",
          "يحتاج إصدارًا شاملًا",
          "آمن غالبًا بنشر وتوثيق بلا كسر عملاء قائمين",
        ],
        optionsEn: [
          "Always breaking",
          "Removes deprecation",
          "Needs wholesale version",
          "Usually safe with publishing and documentation, breaking no existing clients",
        ],
        answer: 3,
        explanationAr: "إضافات اختيارية قلب تطور مخطط مستمر آمن.",
        explanationEn:
          "Optional additions are the heart of safe continuous schema evolution.",
      },
      {
        questionAr: "مراقبة عملية بلا اسم وكلفة. عيب تشغيلي؟",
        questionEn:
          "Operation monitoring without name and cost. Operational defect?",
        optionsAr: [
          "بطء وكلفة مجهولا مصدر وحدود مخمنة بلا بيانات قرار",
          "حزمة أكبر فقط",
          "مخطط أقصر",
          "عملاء أسرع دائمًا",
        ],
        optionsEn: [
          "Slowness and cost of unknown source; guessed limits without decision data",
          "Only larger bundle",
          "Shorter schema",
          "Clients always faster",
        ],
        answer: 0,
        explanationAr: "اسم وكلفة وزمن وأخطاء أساس قرار حدود ومخطط.",
        explanationEn:
          "Name, cost, time, and errors ground limit and schema decisions.",
      },
    ],
  },
  {
    slug: "capstone-production-graphql-api",
    titleAr: "مشروع ختامي: واجهة `GraphQL` إنتاجية بسلّم تقييم",
    titleEn: "Capstone: a production GraphQL API with an assessment rubric",
    summaryAr:
      "مشروع ختامي يجمع الكورس كله: واجهة `GraphQL` لمنصة تعليمية بمخطط مصمم لعملاء، واستعلامات وطفرات واشتراك، ومحللات و`DataLoader`، وتفويض حقلي، وترقيم اتصال، وحدود كلفة واستعلامات محفوظة، وعميل `React`، واختبارات ومراقبة وتوثيق قرارات. سلّم تقييم بمئة نقطة يوزع على مخطط وأداء وأمان وعميل واختبار وتشغيل، فتعرف مستواك بصدق وخطوتك التالية.",
    summaryEn:
      "A capstone gathering the whole course: a GraphQL API for a learning platform with client-designed schema, queries, mutations, and a subscription, resolvers and DataLoader, field authorization, connection pagination, cost limits and persisted queries, a React client, tests, observability, and decision documentation. A hundred-point rubric across schema, performance, security, client, testing, and operations tells you your level honestly and your next step.",
    duration: "240 دقيقة",
    source: "https://graphql.org/learn/best-practices/",
    prerequisitesAr: [
      "إتمام وحدات الكورس الثلاث كلها ببواباتها.",
      "مشروع سابق بخادم وعميل أو استعداد لبنائهما هنا.",
    ],
    prerequisitesEn: [
      "All three course units with their gates.",
      "A prior server-and-client project or readiness to build both here.",
    ],
    objectivesAr: [
      "تصميم مخطط منصة تعليمية لعملاء حقيقيين لا مرآة جداول.",
      "تنفيذ استعلامات وطفرات واشتراك بمحللات و`DataLoader` وترقيم.",
      "تطبيق تفويض حقلي وحدود كلفة واستعلامات محفوظة لعميل مملوك.",
      "بناء عميل `React` بشظايا وذاكرة معيارية وحالات صادقة.",
      "تقييم مشروعك بسلّم مئة نقطة وتحديد خطوة تحسين تالية.",
    ],
    objectivesEn: [
      "Design a learning-platform schema for real clients, not a table mirror.",
      "Implement queries, mutations, and subscription with resolvers, DataLoader, and pagination.",
      "Apply field authorization, cost limits, and persisted queries for an owned client.",
      "Build a React client with fragments, normalized cache, and honest states.",
      "Assess your project by a hundred-point rubric and identify a next improvement step.",
    ],
    explanationAr: [
      "المشروع منصة تعليمية مصغرة إنتاجية الشكل: دورات ودروس ومدرّسون وتسجيلات وتقدم وتعليقات. مخطط بلغة عملاء جوال وويب، لا أسماء جداول، بأنواع وتعدادات وفراغ صادق واتصالات ترقيم لقوائم كبيرة. استعلامات شاشات بشظايا مكونات ومتغيرات، وطفرات تسجيل ونشر وتعليق بإدخالات وحمولات وأخطاء أعمال، واشتراك تعليقات درس مصفى صلاحية. كل قرار مخطط موثق بسبب في ملف قرارات مشروعك.",
      "خادم بمحللات رقيقة وسياق لكل طلب و`DataLoader` لكل علاقة قائمة، وتفويض دور وملكية على حقول حساسة وطفرات، وحدود عمق وتعقيد ومعدل ومهلة، واستعلامات محفوظة لعميلك المملوك أو قرار مبرر بغيرها، واستبطان معطل إنتاجيًا. عميل `React` بذاكرة معيارية ومعرّفات ثابتة وسياسات جلب بحسب شاشة وحالات تحميل وخطأ وبيانات جزئية. اختبارات محلل وصلاحية وعملية وعقد مخطط، ومراقبة باسم عملية وكلفة وزمن وأخطاء.",
      "سلّم التقييم مئة نقطة: مخطط وتصميم عملاء 20، تنفيذ وأداء و`DataLoader` وترقيم 20، أمان وتفويض وحدود 20، عميل وذاكرة وحالات 15، اختبار وتطور مخطط 15، تشغيل ومراقبة وتوثيق قرارات 10. قيّم بصدق بأدلة — اختبار ناجح وقياس استعلامات وسجل مراقبة — لا بانطباع. مشروع فوق 85 جاهز عرض محفظة، وبين 60 و85 أساس صلب بخطوات تحسين مسماة، ودون 60 راجع وحدة أضعف محور وأعد بناءه. الاحتراف إثبات بقياس واختبار، لا إعلان إتمام.",
    ],
    explanationEn: [
      "The project is a production-shaped miniature learning platform: courses, lessons, instructors, enrollments, progress, and comments. Schema in mobile and web client language, not table names, with types, enums, honest nullability, and connection pagination for large lists. Screen queries with component fragments and variables; enrollment, publish, and comment mutations with inputs, payloads, and business errors; and a permission-filtered lesson-comments subscription. Every schema decision documented with a reason in your project's decision file.",
      "A server with thin resolvers, per-request context, DataLoader per list relation, role and ownership authorization on sensitive fields and mutations, depth, complexity, rate, and timeout limits, persisted queries for your owned client or a justified alternative decision, and introspection disabled in production. A React client with normalized cache, stable ids, per-screen fetch policies, and loading, error, and partial-data states. Resolver, permission, operation, and schema-contract tests, and observability by operation name, cost, time, and errors.",
      "The rubric is a hundred points: schema and client design 20, implementation, performance, DataLoader, and pagination 20, security, authorization, and limits 20, client, cache, and states 15, testing and schema evolution 15, operations, observability, and decision documentation 10. Assess honestly with evidence—passing tests, query counts, monitoring logs—not impression. Above 85 is portfolio-ready; 60–85 is a solid base with named improvement steps; below 60, revisit the weakest axis's unit and rebuild it. Professionalism is proof by measurement and testing, not a completion announcement.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "هيكل عمليات مشروعك الختامي في مخطط واحد. لاحظ كل درس سابق حاضرًا في سطر من هذا الهيكل.",
            "(1) `type Query` قراءات شاشات: دورة وقائمة مرقمة وتقدمي بلا معرّف خطير. (2) `courses(first, after)` ترقيم اتصال بمؤشر لقائمة كبيرة حية. (3) `myProgress` ملكية بهوية سياق لا وسيط طالب من عميل. (4) `type Mutation` كتابات أفعال أعمال بإدخالات وحمولات وأخطاء متوقعة. (5) `type Subscription` حدث تعليقات درس مصفى صلاحية قبل دفع.",
          ],
          en: [
            "Your capstone operations skeleton in one schema. Notice every prior lesson present in a line of this skeleton.",
            "(1) `type Query` screen reads: course, paginated list, and my progress with no dangerous id. (2) `courses(first, after)` cursor-connection pagination for a large live list. (3) `myProgress` ownership by context identity, no learner argument from client. (4) `type Mutation` business-verb writes with inputs, payloads, and expected errors. (5) `type Subscription` lesson-comment event permission-filtered before pushing.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "type Query {\n  course(slug: String!): Course\n  courses(first: Int, after: String): CourseConnection!\n  myProgress: Progress\n}\n\ntype Mutation {\n  enrollInCourse(input: EnrollInput!): EnrollPayload!\n  publishCourse(input: PublishCourseInput!): PublishCoursePayload!\n}\n\ntype Subscription {\n  commentAdded(lessonId: ID!): Comment!\n}",
          explanation: {
            ar: "هيكل يجمع قراءة وكتابة ولحظيًا وترقيمًا وملكية في عقد مشروع واحد.",
            en: "A skeleton gathering read, write, realtime, pagination, and ownership in one project contract.",
          },
          expectedOutput:
            "# هيكل مشروع كامل: قراءة وكتابة واشتراك\n# ترقيم اتصال وتقدم بلا معرّف خطير وطفرات بحمولات",
        },
      },
      {
        title: {
          ar: "خطة بناء مرحلية ببوابات تحقق",
          en: "Staged build plan with verification gates",
        },
        paragraphs: {
          ar: [
            "ابنِ بمراحل تتحقق كل منها قبل التالية: مخطط وعمليات شاشات مراجعة، ثم خادم بمحللات وسياق وبيانات اختبار واستعلامات تعمل، ثم علاقات و`DataLoader` وقياس استعلامات قاعدة قبل وبعد، ثم تفويض وحدود كلفة واختبارات أدوار وهجوم، ثم عميل بشظايا وذاكرة وحالات، ثم اشتراك ومراقبة وتوثيق قرارات وتقييم سلّم. مرحلة بلا تحقق — اختبار أو قياس أو عرض شاشة — ليست منجزة مهما كتبت شيفرتها.",
            "احتفظ بملف قرارات: أسلوب واجهة وأدوات طبقات وحدود كلفة وسياسات تخزين وبدائل مرفوضة وأسبابها. مشروع محفظة يقرأ قراراته فيقتنع مراجع بمهندس خلفه، لا مجرد شيفرة تعمل اليوم.",
          ],
          en: [
            "Build in stages each verified before the next: schema and screen operations reviewed; server with resolvers, context, test data, and working queries; relations and DataLoader with database-query counts before and after; authorization, cost limits, and role and attack tests; client with fragments, cache, and states; then subscription, observability, decision documentation, and rubric assessment. A stage without verification—test, measurement, or screen demo—is not done however much code is written.",
            "Keep a decision file: API style, tooling layers, cost limits, cache policies, rejected alternatives with reasons. A portfolio project whose decisions read well convinces a reviewer of the engineer behind it, not merely code working today.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const stages = [\n  'schema and screen operations reviewed',\n  'server resolvers, context, working queries',\n  'relations, DataLoader, query counts measured',\n  'authorization, cost limits, role and attack tests',\n  'React client, fragments, cache, honest states',\n  'subscription, observability, decisions, rubric',\n];\nfor (const [i, s] of stages.entries()) console.log(i + 1, s);",
          explanation: {
            ar: "مراحل ببوابة تحقق لكل مرحلة قبل الانتقال لتالية.",
            en: "Stages with a verification gate each before moving to the next.",
          },
          expectedOutput:
            "1 schema and screen operations reviewed\n2 server resolvers, context, working queries\n3 relations, DataLoader, query counts measured\n4 authorization, cost limits, role and attack tests\n5 React client, fragments, cache, honest states\n6 subscription, observability, decisions, rubric",
        },
      },
      {
        title: {
          ar: "سلّم تقييم مئة نقطة بأدلة",
          en: "Hundred-point rubric with evidence",
        },
        paragraphs: {
          ar: [
            "مخطط وتصميم عملاء 20: لغة عميل وفراغ صادق وتعدادات واتصالات ووثائق قرار. تنفيذ وأداء 20: محللات رقيقة وسياق طلب و`DataLoader` مقاس وترقيم مستقر. أمان 20: تفويض دور وملكية وحدود عمق وتعقيد ومعدل واستبطان إنتاجي واستعلامات محفوظة أو مبرر بديلها. عميل 15: شظايا وذاكرة معيارية وسياسات جلب وحالات صادقة. اختبار وتطور 15: أدوار وعملية وعقد وإهمال مراقب. تشغيل وتوثيق 10: مراقبة اسم وكلفة وزمن وأخطاء وملف قرارات وREADME تشغيل.",
            "كل نقطة بدليل: اختبار أو قياس أو سجل أو شاشة. قيّم نفسك أو راجع زميلًا بالسلّم نفسه، وسمِّ أضعف محور وخطوة تحسينه التالية بموعد. مشروع بلا تقييم صادق تمرين، وبسلّم وأدلة شهادة مهارة قابلة عرض.",
          ],
          en: [
            "Schema and client design 20: client language, honest nullability, enums, connections, decision docs. Implementation and performance 20: thin resolvers, request context, measured DataLoader, stable pagination. Security 20: role and ownership authorization, depth, complexity, and rate limits, production introspection stance, persisted queries or justified alternative. Client 15: fragments, normalized cache, fetch policies, honest states. Testing and evolution 15: roles, operation, contract, monitored deprecation. Operations and documentation 10: name, cost, time, and error observability, decision file, and run README.",
            "Every point with evidence: test, measurement, log, or screen. Assess yourself or review a peer by the same rubric, naming the weakest axis and its next improvement step with a date. A project without honest assessment is an exercise; with rubric and evidence it is a presentable skill certificate.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const rubric = {\n  schemaDesign: 20,\n  implementationPerformance: 20,\n  securityLimits: 20,\n  clientCache: 15,\n  testingEvolution: 15,\n  operationsDocs: 10,\n};\nconst total = Object.values(rubric).reduce((a, b) => a + b, 0);\nconsole.log('rubric total:', total);",
          explanation: {
            ar: "سلّم مئة نقطة موزعة على ستة محاور بأدلة لكل نقطة.",
            en: "Hundred-point rubric across six axes with evidence per point.",
          },
          expectedOutput: "rubric total: 100",
        },
      },
      {
        title: {
          ar: "جدول قرار: سلّم تقييم مشروع ختامي",
          en: "Decision table: capstone assessment rubric",
        },
        paragraphs: {
          ar: ["ستة محاور بمئة نقطة وأدلة إثبات لكل محور."],
          en: ["Six axes, a hundred points, proof evidence per axis."],
        },
        table: {
          title: {
            ar: "جدول قرار: سلّم تقييم مشروع ختامي",
            en: "Decision table: capstone assessment rubric",
          },
          headers: {
            ar: ["المحور", "النقاط", "دليل إثبات", "علامة ضعف"],
            en: ["Axis", "Points", "Proof evidence", "Weakness sign"],
          },
          rows: [
            {
              cellsAr: [
                "مخطط وتصميم عملاء",
                "20",
                "مخطط موثق وعمليات شاشات مراجعة",
                "مرآة جداول وفراغ كاذب",
              ],
              cellsEn: [
                "Schema and client design",
                "20",
                "Documented schema, reviewed screen operations",
                "Table mirror, false nullability",
              ],
            },
            {
              cellsAr: [
                "تنفيذ وأداء",
                "20",
                "عدّ استعلامات قبل وبعد `DataLoader`",
                "قائمة بعلاقات `N+1` صامت",
              ],
              cellsEn: [
                "Implementation and performance",
                "20",
                "Query counts before/after DataLoader",
                "List with silent N+1 relations",
              ],
            },
            {
              cellsAr: [
                "أمان وحدود",
                "20",
                "اختبارات أدوار وهجوم كلفة مرفوض",
                "حقل حساس بلا فحص",
              ],
              cellsEn: [
                "Security and limits",
                "20",
                "Role tests, rejected cost attack",
                "Sensitive field without check",
              ],
            },
            {
              cellsAr: [
                "عميل وذاكرة",
                "15",
                "شاشات بحالات ثلاث وذاكرة موحدة",
                "شاشة فارغة عند خطأ",
              ],
              cellsEn: [
                "Client and cache",
                "15",
                "Screens with three states, unified cache",
                "Blank screen on error",
              ],
            },
            {
              cellsAr: [
                "اختبار وتطور",
                "15",
                "اختبارات عقد وإهمال مراقب",
                "حذف حقل بلا استعمال مراقب",
              ],
              cellsEn: [
                "Testing and evolution",
                "15",
                "Contract tests, monitored deprecation",
                "Field removal without monitored usage",
              ],
            },
            {
              cellsAr: [
                "تشغيل وتوثيق",
                "10",
                "لوحة اسم وكلفة وزمن وملف قرارات",
                "بطء مجهول مصدر بلا سجل",
              ],
              cellsEn: [
                "Operations and documentation",
                "10",
                "Name, cost, time view and decision file",
                "Unknown-source slowness without logs",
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
          ar: "مشروع شيفرة بلا أدلة تحقق",
          en: "Code project without verification evidence",
        },
        body: {
          ar: "شيفرة تعمل مرة لا تثبت أداء ولا أمانًا ولا صلاحية. اختبار وقياس وسجل لكل محور سلّم.",
          en: "Code working once proves neither performance, security, nor permission. Test, measurement, and log per rubric axis.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "إطلاق مشروع باستبطان وبلا حدود",
          en: "Launching a project with introspection and no limits",
        },
        body: {
          ar: "مشروع محفظة منشور بلا حدود كلفة وتفويض حقلي نموذج خطر لا احتراف. أمان طبقات قبل عرض عام.",
          en: "A published portfolio project without cost limits and field authorization models danger, not professionalism. Layered security before public display.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تقييم انطباعي بلا سلّم",
          en: "Impressionistic assessment without rubric",
        },
        body: {
          ar: "«يعمل جيدًا» لا يحدد خطوة تالية. سلّم نقاط بأدلة وأضعف محور مسمى وموعد تحسين.",
          en: "'Works well' identifies no next step. Point rubric with evidence, weakest axis named, improvement dated.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ابنِ هيكل مخطط مشروعك وعملياته",
          en: "Build your project schema skeleton and operations",
        },
        prompt: {
          ar: "اكتب هيكل مخطط مشروعك: أنواع دورة ودرس ومدرّس وتسجيل، وعمليات قراءة وكتابة واشتراك، مع تعداد مستوى واتصال ترقيم وفراغ صادق مبرر لحقلين.",
          en: "Write your project schema skeleton: course, lesson, instructor, and enrollment types, read, write, and subscription operations, with level enum, pagination connection, and justified honest nullability for two fields.",
        },
        requirements: {
          ar: [
            "أربعة أنواع بعلاقات واضحة.",
            "عمليات ثلاث بإدخالات وحمولات واشتراك.",
            "تبرير فراغ حقلين صادقين.",
          ],
          en: [
            "Four types with clear relations.",
            "Three operation kinds with inputs, payloads, subscription.",
            "Justified honest nullability for two fields.",
          ],
        },
        hint: {
          ar: "ابدأ بشاشات عملائك وحقولها ثم اشتق الأنواع منها.",
          en: "Start from client screens and their fields, then derive types.",
        },
        solution: {
          language: "graphql",
          code: "enum Level { BEGINNER INTERMEDIATE ADVANCED }\n\ntype Instructor { id: ID! name: String! email: String }\ntype Lesson { id: ID! title: String! durationMinutes: Int! }\ntype Course {\n  id: ID!\n  slug: String!\n  title: String!\n  level: Level!\n  coverImageUrl: String\n  instructor: Instructor!\n  lessons(first: Int, after: String): LessonConnection!\n}\ntype Enrollment { id: ID! status: String! course: Course! }\ntype PageInfo { hasNextPage: Boolean! endCursor: String }\ntype LessonEdge { cursor: String! node: Lesson! }\ntype LessonConnection { edges: [LessonEdge!]! pageInfo: PageInfo! }\n# email قابل فراغ تفويضًا، وcoverImageUrl اختياري تجميليًا",
          explanation: {
            ar: "هيكل مخطط عملاء بعلاقات وتعداد وترقيم وفراغ مبرر.",
            en: "Client schema skeleton with relations, enum, pagination, justified nullability.",
          },
        },
      },
      {
        title: {
          ar: "قيّم مشروعك بسلّم وأدلة",
          en: "Assess your project by rubric and evidence",
        },
        prompt: {
          ar: "قيّم مشروعك أو نموذجًا مفترضًا بستة محاور سلّم المئة، بدليل لكل محور وأضعف محور وخطوة تحسين تالية بموعد.",
          en: "Assess your project or a hypothetical model by the hundred-point rubric's six axes, with evidence per axis, weakest axis, and next improvement step with a date.",
        },
        requirements: {
          ar: [
            "نقاط ستة محاور مجموعها من مئة.",
            "دليل اختبار أو قياس أو سجل لكل محور.",
            "أضعف محور وخطوة تحسين مؤرخة.",
          ],
          en: [
            "Six axis scores totaling out of a hundred.",
            "Test, measurement, or log evidence per axis.",
            "Weakest axis and dated improvement step.",
          ],
        },
        hint: {
          ar: "نقطة بلا دليل صفر حتى يثبتها اختبار أو قياس.",
          en: "A point without evidence is zero until a test or measurement proves it.",
        },
        solution: {
          language: "javascript",
          code: "const assessment = {\n  schemaDesign: [17, 'documented schema, reviewed screens'],\n  implementationPerformance: [16, 'queries 51 -> 3 with DataLoader'],\n  securityLimits: [14, 'role tests pass, cost attack rejected'],\n  clientCache: [12, 'three states, normalized cache'],\n  testingEvolution: [10, 'operation tests, no contract test yet'],\n  operationsDocs: [7, 'name and time logs, cost missing'],\n};\nconst total = Object.values(assessment).reduce((a, [n]) => a + n, 0);\nconsole.log('total:', total, '/ 100');\nconsole.log('weakest: operationsDocs -> add cost logging this week');",
          explanation: {
            ar: "تقييم نقاط بأدلة وأضعف محور وخطوة تحسين مؤرخة.",
            en: "Point assessment with evidence, weakest axis, dated improvement step.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع ختامي يجمع مخططًا وتنفيذًا وأمانًا وعميلًا واختبارًا وتشغيلًا.",
      "مراحل ببوابة تحقق: اختبار أو قياس أو شاشة لكل مرحلة.",
      "سلّم مئة نقطة بستة محاور وأدلة إثبات لكل نقطة.",
      "فوق 85 محفظة جاهزة، وبين 60 و85 أساس بخطوات تحسين مسماة.",
      "احتراف إثبات بقياس واختبار ومراقبة لا إعلان إتمام.",
    ],
    takeawaysEn: [
      "Capstone gathers schema, implementation, security, client, testing, and operations.",
      "Stages with verification gates: test, measurement, or screen per stage.",
      "Hundred-point rubric, six axes, proof evidence per point.",
      "Above 85 portfolio-ready; 60–85 a base with named improvement steps.",
      "Professionalism is proof by measurement, testing, and monitoring, not completion announcement.",
    ],
    glossary: [
      {
        term: "Capstone",
        definition: {
          ar: "مشروع ختامي يجمع مهارات كورس في منتج قابل عرض وتقييم.",
          en: "Final project gathering course skills into a presentable, assessable product.",
        },
      },
      {
        term: "Rubric",
        definition: {
          ar: "سلّم تقييم محاور ونقاط وأدلة إثبات لكل محور.",
          en: "Assessment scale of axes, points, and proof evidence per axis.",
        },
      },
      {
        term: "Verification Gate",
        definition: {
          ar: "بوابة تحقق مرحلة باختبار أو قياس قبل انتقال لتالية.",
          en: "Stage verification gate by test or measurement before moving on.",
        },
      },
      {
        term: "Decision File",
        definition: {
          ar: "ملف قرارات معمارية ببدائل مرفوضة وأسباب وكلفة.",
          en: "Architecture decision file with rejected alternatives, reasons, and cost.",
        },
      },
      {
        term: "Portfolio-ready",
        definition: {
          ar: "مشروع بأدلة جودة يعرض مهارة مهندس لمراجع خارجي.",
          en: "Project with quality evidence presenting engineer skill to external reviewers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// capstone-demo.js — سلّم تقييم وأضعف محور\nconst scores = { schema: 17, performance: 16, security: 14, client: 12, testing: 10, operations: 7 };\nconst total = Object.values(scores).reduce((a, b) => a + b, 0);\nconst weakest = Object.entries(scores).sort((a, b) => a[1] - b[1])[0];\nconsole.log('total:', total, '/ 100');\nconsole.log('weakest axis:', weakest[0], weakest[1]);\nconsole.log(total >= 85 ? 'portfolio-ready' : 'solid base, improve weakest axis');",
    quiz: [
      {
        questionAr:
          "مرحلة مشروع كتبت شيفرتها بلا اختبار أو قياس أو شاشة. حكم إنجازها؟",
        questionEn:
          "A project stage whose code is written without test, measurement, or screen. Completion verdict?",
        optionsAr: [
          "منجزة ما دامت الشيفرة موجودة",
          "ليست منجزة؛ بوابة تحقق باختبار أو قياس أو عرض شرط انتقال",
          "منجزة إن كانت طويلة",
          "منجزة بلا أخطاء نحو فقط",
        ],
        optionsEn: [
          "Done while code exists",
          "Not done; verification gate by test, measurement, or demo is transition condition",
          "Done if long",
          "Done with only no syntax errors",
        ],
        answer: 1,
        explanationAr: "تحقق مرحلة دليل إنجازها لا حجم شيفرتها.",
        explanationEn:
          "Stage verification is completion evidence, not code size.",
      },
      {
        questionAr:
          "مشروع تقييمه 76 بسلّم مئة وأضعف محور تشغيل. خطوة تالية سليمة؟",
        questionEn:
          "Project scoring 76 of 100, weakest axis operations. Sound next step?",
        optionsAr: [
          "إعلان احتراف كامل",
          "حذف مشروع وإعادة من صفر",
          "أساس صلب؛ تحسين مراقبة تشغيل مؤرخ ثم إعادة تقييم محور",
          "تجاهل سلّم",
        ],
        optionsEn: [
          "Announce full professionalism",
          "Delete project and restart from zero",
          "Solid base; dated operations-monitoring improvement then axis reassessment",
          "Ignore rubric",
        ],
        answer: 2,
        explanationAr: "بين 60 و85 أساس بخطوات تحسين مسماة لأضعف محور.",
        explanationEn:
          "60–85 is a base with named improvement steps for weakest axis.",
      },
      {
        questionAr:
          "نقطة سلّم بلا اختبار أو قياس أو سجل يثبتها. قيمتها تقييمًا صادقًا؟",
        questionEn:
          "A rubric point without test, measurement, or log proving it. Honest assessment value?",
        optionsAr: [
          "كاملة بانطباع صاحبها",
          "نصفها تقديرًا",
          "تضاعف ثقة",
          "صفر حتى يثبتها دليل",
        ],
        optionsEn: [
          "Full by owner impression",
          "Half by estimate",
          "Doubled for confidence",
          "Zero until evidence proves it",
        ],
        answer: 3,
        explanationAr: "أدلة إثبات شرط نقاط سلّم لا انطباعات.",
        explanationEn:
          "Proof evidence conditions rubric points, not impressions.",
      },
      {
        questionAr: "مشروع محفظة منشور بلا حدود كلفة وتفويض حقلي. تقييم أمانه؟",
        questionEn:
          "Published portfolio project without cost limits and field authorization. Security assessment?",
        optionsAr: [
          "نموذج خطر لا احتراف؛ أمان طبقات قبل عرض عام",
          "آمن لأنه مشروع تعليمي",
          "آمن باستبطان مفتوح",
          "لا يحتاج مراقبة",
        ],
        optionsEn: [
          "Danger model, not professionalism; layered security before public display",
          "Safe because educational project",
          "Safe with open introspection",
          "Needs no monitoring",
        ],
        answer: 0,
        explanationAr: "عرض عام بلا حماية يعلم ممارسة خطرة.",
        explanationEn:
          "Public display without protection teaches dangerous practice.",
      },
    ],
  },
];
