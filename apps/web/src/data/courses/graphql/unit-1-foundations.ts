import type { CourseLesson } from "@/data/course-types";

export const graphqlUnit1Lessons: CourseLesson[] = [
  {
    slug: "why-graphql-over-under-fetching",
    titleAr:
      "لماذا `GraphQL`؟ مشكلتا الإفراط في الجلب ونقصه (`Over-fetching` و`Under-fetching`)",
    titleEn: "Why GraphQL? Over-fetching and under-fetching",
    summaryAr:
      "مدخل الكورس من الصفر: ما `GraphQL` أصلًا (لغة استعلام للواجهات البرمجية وبيئة تنفيذها، لا قاعدة بيانات ولا إطار عمل)، ولماذا وُلدت في فيسبوك عام 2012 ونُشرت مفتوحة عام 2015، وكيف تحل مشكلتين ملموستين في واجهات `REST`: أن يصلك أكثر مما تحتاج (`Over-fetching`) أو أن تضطر لطلبات متسلسلة كثيرة (`Under-fetching`). سترى أول استعلام يعمل قبل أي نظرية، ثم تفهم أن العميل يصف شكل البيانات التي يريدها والخادم يجيب بالشكل نفسه تمامًا.",
    summaryEn:
      "Course entry from zero: what GraphQL is (a query language for APIs and a runtime for fulfilling those queries, not a database or framework), why it was born at Facebook in 2012 and open-sourced in 2015, and how it solves two concrete REST problems: receiving more than you need (over-fetching) and needing many chained requests (under-fetching). You will see a first working query before any theory, then understand that the client describes the shape of data it wants and the server answers in exactly that shape.",
    duration: "95 دقيقة",
    source: "https://graphql.org/learn/",
    prerequisitesAr: [
      "إتمام `JavaScript` أو `TypeScript`؛ الكورس متوسط ويبني على قراءة الشيفرة وكتابتها.",
      "يفضّل معرفة أولية بواجهات `REST` و`HTTP` و`JSON`، ولو من كورس `REST/OpenAPI` السابق في المسار.",
      "لا خلفية سابقة في `GraphQL` مطلوبة: كل مصطلح يُشرح عند أول ظهوره عربيًا وإنجليزيًا.",
    ],
    prerequisitesEn: [
      "JavaScript or TypeScript completed; this is an intermediate course assuming you read and write code.",
      "A first acquaintance with REST, HTTP, and JSON, ideally from the earlier REST/OpenAPI course.",
      "No prior GraphQL background required: every term is explained at first use in Arabic and English.",
    ],
    objectivesAr: [
      "تعريف `GraphQL` بدقة وتمييزها عن قاعدة البيانات وإطار العمل ولغة البرمجة.",
      "تشخيص الإفراط في الجلب ونقصه في شاشة حقيقية وقياس كلفتهما بالطلبات والبايتات.",
      "قراءة أول استعلام `GraphQL` وكتابة ردّه المتوقع بشكل مطابق حرفيًا.",
      "شرح فكرة نقطة النهاية الواحدة (`Single Endpoint`) والمخطط (`Schema`) بوصفهما قلب التصميم.",
      "الحكم متى تكون `GraphQL` حلًا لمشكلة حقيقية ومتى تكون تعقيدًا بلا مقابل.",
    ],
    objectivesEn: [
      "Define GraphQL precisely and distinguish it from a database, a framework, and a programming language.",
      "Diagnose over-fetching and under-fetching in a real screen and measure their cost in requests and bytes.",
      "Read a first GraphQL query and write its expected response in exactly matching shape.",
      "Explain the single endpoint and the schema as the heart of the design.",
      "Judge when GraphQL solves a real problem and when it is complexity without payoff.",
    ],
    explanationAr: [
      "تخيّل تطبيق جوال يعرض بطاقة دورة: العنوان وعدد الدروس فقط. واجهة `REST` تقليدية تعيد كائن الدورة كاملًا — وصفًا طويلًا وروابط فيديو وإعدادات داخلية — لأن نقطة النهاية صُممت لشاشة ويب غنية. هذا هو **الإفراط في الجلب** (`Over-fetching`): بيانات تسافر عبر الشبكة وتُحلَّل في الذاكرة ولا تُعرض أبدًا، وتدفع ثمنها بطارية ووقتًا وحصة بيانات، خصوصًا على شبكات بطيئة. المشكلة ليست خطأ مطوّر؛ إنها بنيوية: الخادم يقرر شكل الرد مسبقًا لكل العملاء، والعملاء مختلفون.",
      "المشكلة المعاكسة **نقص الجلب** (`Under-fetching`): شاشة تعرض دورة ومدرّسها ودروسها وتقدمك فيها، فتضطر لطلب الدورة، ثم طلب المدرّس بمعرّفه، ثم طلب الدروس، ثم طلب التقدم — أربعة طلبات متسلسلة كل منها ينتظر سابقه، وكل رحلة شبكية تضيف زمن انتظار (`Latency`). الحلول التقليدية — نقاط نهاية مخصصة لكل شاشة — تتكاثر مع كل شاشة جديدة وتصبح عبء صيانة وإصدارات. `GraphQL` التي طوّرتها فيسبوك داخليًا عام 2012 لتطبيق جوالها ونشرتها مفتوحة عام 2015 قلبت المعادلة: العميل يرسل **استعلامًا** (`Query`) يصف الحقول التي يحتاجها بالضبط، بما فيها العلاقات المتداخلة، فيرد الخادم بطلب واحد وبالشكل المطلوب نفسه لا أكثر ولا أقل.",
      "لكن `GraphQL` ليست سحرًا ولا بديلًا شاملًا. هي **لغة استعلام وبيئة تنفيذ** (`Query Language and Runtime`) فوق بياناتك أينما كانت — قاعدة بيانات أو خدمات أخرى أو ملفات — وليست قاعدة بيانات تخزن شيئًا، ولا إطار عمل يفرض بنية تطبيقك. تعمل عادة عبر نقطة نهاية واحدة (`POST /graphql`) بدل مسارات كثيرة، ويحكمها **مخطط** (`Schema`) يعلن الأنواع والحقول المتاحة، فتعرف الأدوات والعملاء ما يمكن طلبه قبل إرسال أي شيء. الثمن ينتقل إلى الخادم: تفويض على مستوى الحقل، وحماية من استعلامات مكلفة، وتخزين مؤقت أصعب من `REST`. لهذا يبني هذا الكورس الحرفة كاملة: مخطط واستعلامات وطفرات ومحللات وأداء وأمان وعميل، ثم مقارنة صادقة مع `REST` و`gRPC` في النهاية لتختار بعلم لا بموضة.",
    ],
    explanationEn: [
      "Imagine a mobile app showing a course card: title and lesson count only. A traditional REST endpoint returns the whole course object—long description, video links, internal settings—because it was designed for a rich web screen. That is **over-fetching**: data travels the network and is parsed in memory yet never displayed, costing battery, time, and data allowance, especially on slow networks. The problem is not a developer's mistake; it is structural: the server decides the response shape in advance for all clients, and clients differ.",
      "The opposite problem is **under-fetching**: a screen shows a course, its instructor, its lessons, and your progress, forcing a request for the course, then the instructor by id, then the lessons, then progress—four chained requests each waiting on the previous, each network round trip adding latency. Traditional fixes—bespoke endpoints per screen—multiply with every new screen and become a maintenance and versioning burden. GraphQL, developed inside Facebook in 2012 for its mobile app and open-sourced in 2015, inverted the equation: the client sends a **query** describing exactly the fields it needs, including nested relations, and the server answers in one request with exactly that shape, no more and no less.",
      "But GraphQL is neither magic nor a universal replacement. It is a **query language and runtime** over your data wherever it lives—database, other services, files—not a database storing anything, nor a framework dictating your app's structure. It usually runs over a single endpoint (`POST /graphql`) instead of many paths, governed by a **schema** declaring available types and fields, so tools and clients know what can be asked before sending anything. The cost moves server-side: field-level authorization, protection from expensive queries, and caching harder than REST. Hence this course builds the full craft: schema, queries, mutations, resolvers, performance, security, and client, then an honest comparison with REST and gRPC so you choose by knowledge, not fashion.",
    ],
    sections: [
      {
        "title": {
          "ar": "أول نجاح في 3 دقائق: اطلب الحقول التي تحتاجها فقط",
          "en": "First win in 3 minutes: ask for exactly the fields you need"
        },
        "paragraphs": {
          "ar": [
            "GraphQL لغة استعلام للواجهات البرمجية تتيح للعميل أن يسمّي الحقول (Fields) التي يحتاجها بالضبط، فيعيد الخادم تلك الحقول وحدها. تخيّل شاشة هاتف تعرض اسم طالب وكورساته فقط؛ بدل أن يرسل الخادم كل بيانات الطالب وعناوينه وتواريخه، يطلب التطبيق الاسم وعناوين الكورسات فقط فيصل الرد خفيفًا.",
            "سطرًا سطرًا: كلمة query تعلن أننا نقرأ لا نعدّل. student(id: 7) تسمّي الطالب المطلوب برقمه. داخل القوسين المعقوفين نكتب الحقول المطلوبة: name ثم courses وبداخلها title. الرد مرآة للطلب: نفس الشكل تمامًا لكن بقيم حقيقية. هذه المرآة هي الفكرة كلها: شكل الطلب هو شكل الرد. بقية الدرس تقارن هذا الأسلوب ببدائله وتشرح ثمنه؛ جلسة أولى قصيرة تكتفي بهذا القسم والجدول التالي."
          ],
          "en": [
            "GraphQL is a query language for APIs letting the client name exactly the fields it needs, so the server returns only those fields. Imagine a phone screen showing a student's name and courses only; instead of the server sending all student data with addresses and dates, the app asks for name and course titles only and the response arrives light.",
            "Line by line: the word query declares we are reading, not modifying. student(id: 7) names the wanted student by number. Inside the braces we list the wanted fields: name, then courses with title inside. The response mirrors the request: exactly the same shape with real values. That mirror is the whole idea: the request's shape is the response's shape. The rest of the lesson compares this style with alternatives and explains its cost; a short first sitting needs only this section and the next table."
          ]
        },
        "code": {
          "language": "graphql",
          "snippet": "# اطلب اسم الطالب 7 وعناوين كورساته فقط\nquery {\n  student(id: 7) {\n    name\n    courses { title }\n  }\n}",
          "explanation": {
            "ar": "الطلب يسمّي الحقول المطلوبة، والرد يعود بنفس الشكل تمامًا وبلا أي حقل زائد.",
            "en": "The request names the wanted fields, and the response returns in exactly the same shape with no extra field."
          },
          "expectedOutput": "{\n  \"data\": {\n    \"student\": {\n      \"name\": \"Mona\",\n      \"courses\": [{ \"title\": \"SQL\" }, { \"title\": \"Node.js\" }]\n    }\n  }\n}"
        }
      },
      {
        "title": {
          "ar": "لماذا تتعلم هذا؟ متى تحتاج العميلَ أن يختار الحقول",
          "en": "Why learn this? When the client needs to choose the fields"
        },
        "paragraphs": {
          "ar": [
            "حين تتعدد الشاشات والأجهزة التي تستهلك البيانات نفسها، يصبح إرسال كل شيء للجميع هدرًا وبطئًا. الجدول يريك أين تظهر هذه الحاجة."
          ],
          "en": [
            "When many screens and devices consume the same data, sending everything to everyone becomes waste and slowness. The table shows where that need appears."
          ]
        },
        "table": {
          "title": {
            "ar": "GraphQL في مواقف مألوفة",
            "en": "GraphQL in familiar situations"
          },
          "headers": {
            "ar": [
              "الموقف",
              "المشكلة بلا اختيار حقول",
              "ما يطلبه العميل"
            ],
            "en": [
              "Situation",
              "The problem without field choice",
              "What the client asks for"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "شاشة هاتف تعرض الاسم والصورة فقط",
                "ردّ ضخم فيه كل بيانات الحساب",
                "name وavatar فقط"
              ],
              "cellsEn": [
                "A phone screen showing name and photo only",
                "A huge response with all account data",
                "name and avatar only"
              ]
            },
            {
              "cellsAr": [
                "صفحة كورس فيها المدرب والدروس والتقييمات",
                "ثلاثة طلبات منفصلة لثلاثة موارد",
                "طلب واحد متداخل يجمعها"
              ],
              "cellsEn": [
                "A course page with instructor, lessons, and reviews",
                "Three separate requests for three resources",
                "One nested request gathering them"
              ]
            },
            {
              "cellsAr": [
                "ساعة ذكية تعرض إشعارًا قصيرًا",
                "بيانات كاملة على اتصال ضعيف",
                "عنوان الإشعار فقط"
              ],
              "cellsEn": [
                "A smartwatch showing a short notification",
                "Full data over a weak connection",
                "The notification title only"
              ]
            },
            {
              "cellsAr": [
                "لوحة تحكم تحتاج مجاميع لا تفاصيل",
                "آلاف الصفوف تُجمع في المتصفح",
                "الحقول المجمّعة جاهزة"
              ],
              "cellsEn": [
                "A dashboard needing totals, not details",
                "Thousands of rows aggregated in the browser",
                "The aggregated fields, ready"
              ]
            }
          ]
        }
      },

      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "هذا أول استعلام `GraphQL` في حياتك، وهو كامل وقابل للتجربة في أي ملعب (`Playground`) لاحقًا. غيّر قيمة `slug` أو احذف حقلًا ولاحظ أن الرد يتغير بالقدر نفسه تمامًا.",
            '(1) القوس `{` يفتح الاستعلام: كل ما بداخله حقول تطلبها من الخادم. (2) `course(slug: "graphql")` حقل جذري يأخذ وسيطًا (`Argument`) اسمه `slug` يحدد أي دورة تريد. (3) `title` حقل بسيط تطلبه؛ إن لم تكتبه لن يصلك، وهذا هو علاج الإفراط في الجلب بعينه. (4) `lessonsCount` حقل ثانٍ في الطلب نفسه، لا طلب شبكي ثانٍ. (5) الأقواس المغلقة تنهي شكل البيانات المطلوب، والرد يعود بالشكل نفسه داخل مفتاح `data`.',
          ],
          en: [
            "This is your first GraphQL query, complete and runnable in any playground later. Change the `slug` value or drop a field and notice the response changes by exactly that much.",
            '(1) The `{` opens the query: everything inside is fields you ask the server for. (2) `course(slug: "graphql")` is a root field taking an argument named `slug` identifying which course you want. (3) `title` is a simple field you request; if you do not write it, it will not arrive—this is the over-fetching cure itself. (4) `lessonsCount` is a second field in the same request, not a second network request. (5) The closing braces end the requested shape, and the response returns in the same shape under the `data` key.',
          ],
        },
        code: {
          language: "graphql",
          snippet:
            '{\n  course(slug: "graphql") {\n    title\n    lessonsCount\n  }\n}',
          explanation: {
            ar: "استعلام واحد يطلب حقلين بالضبط فيعود حقلان بالضبط داخل `data`، بلا وصف طويل ولا روابط لم تطلبها.",
            en: "One query asks for exactly two fields and exactly two fields return under `data`, with no long description or unrequested links.",
          },
          expectedOutput:
            '{\n  "data": {\n    "course": {\n      "title": "Building GraphQL APIs",\n      "lessonsCount": 18\n    }\n  }\n}',
        },
      },
      {
        title: {
          ar: "من الصفر: تجهيز الأدوات وأول نجاح عملي",
          en: "From zero: tooling and your first practical success",
        },
        paragraphs: {
          ar: [
            "تحتاج محررًا مثل `VS Code` و`Node.js` حديثًا للتمارين اللاحقة، ولا تحتاج تثبيت `GraphQL` الآن: الملعبات العامة مثل ملعب الواجهات التجريبية تتيح كتابة استعلام ورؤية الرد فورًا مع إكمال تلقائي من المخطط. خطوتك الأولى العملية: افتح ملعبًا، اكتب الاستعلام السهل أعلاه بصيغته على واجهة تجريبية، ثم احذف حقلًا وأعد التنفيذ ولاحظ اختفاءه من الرد. هذا النجاح الصغير — أنت تتحكم في شكل الرد — هو الفكرة كلها، وبقية الكورس تفصيل لها.",
            "لاحظ ما لم يحدث: لم تختر مسارًا من قائمة مسارات، ولم تتفق مع فريق الخادم على شكل رد جديد لشاشتك. المخطط المنشور هو العقد، وأنت تركّب طلبك منه كما تركّب جملة من كلمات قاموس. لهذا تسمى `GraphQL` لغة استعلام: لها نحو (`Syntax`) وقواعد تحقق (`Validation`) قبل التنفيذ، فالاستعلام الخاطئ — حقل غير موجود مثلًا — يُرفض برسالة دقيقة قبل أن يلمس قاعدة البيانات.",
          ],
          en: [
            "You need an editor such as VS Code and a modern Node.js for later exercises, but no GraphQL install yet: public playgrounds let you write a query and see the response instantly with schema-driven autocomplete. Your first practical step: open a playground, run the easy query above against a demo API, then delete a field, re-run, and watch it vanish from the response. That small success—you control the response shape—is the whole idea; the rest of the course details it.",
            "Notice what did not happen: you did not pick a path from a list, nor negotiate a new response shape with the backend team for your screen. The published schema is the contract, and you compose your request from it as you compose a sentence from dictionary words. That is why GraphQL is a query language: it has syntax and validation rules before execution, so a wrong query—a nonexistent field, say—is rejected with a precise message before touching the database.",
          ],
        },
      },
      {
        title: {
          ar: "قياس المشكلتين بدل وصفهما",
          en: "Measuring the two problems instead of describing them",
        },
        paragraphs: {
          ar: [
            "الهندسة الجيدة تقيس. لشاشة بطاقة الدورة: رد `REST` الكامل قد يكون 4 كيلوبايت تستعمل منه 200 بايت، أي 95% هدرًا يتكرر مع كل بطاقة في قائمة من خمسين. ولشاشة تفاصيل الدورة: أربعة طلبات متسلسلة على شبكة زمن رحلتها 120 مللي ثانية تعني نصف ثانية انتظار قبل رسم الشاشة، حتى لو كان كل خادم سريعًا. استعلام `GraphQL` واحد متداخل يختصر الرحلات إلى واحدة والبايتات إلى المطلوب، لكنه يطلب من الخادم عملًا أذكى: تنفيذ حقول كثيرة وربما استعلامات قاعدة متعددة خلف الكواليس، وهو ما ستعالجه دروس المحللات و`DataLoader` لاحقًا.",
            "إذن القرار ليس «`GraphQL` أسرع دائمًا» بل أين تريد دفع الكلفة: شبكة العميل ورحلاته، أم تعقيد الخادم وحمايته. واجهة عامة بسيطة بعملاء متجانسين وتخزين مؤقت مهم قد تخدمها `REST` أفضل، بينما منتج بشاشات متنوعة وعلاقات متداخلة وعملاء جوال وويب ولوحات مختلفة هو الموطن الطبيعي لـ`GraphQL`. احفظ هذا السؤال من الدرس الأول لأنه سيعود في درس المقارنة الختامي بجدول قرار كامل.",
          ],
          en: [
            "Good engineering measures. For a course-card screen: a full REST response might be 4 KB of which you use 200 bytes—95% waste repeated across fifty cards. For a course-detail screen: four chained requests on a 120 ms round-trip network mean half a second before painting, even if every server is fast. One nested GraphQL query cuts trips to one and bytes to what is needed, but asks smarter work of the server: executing many fields and possibly several database queries behind the scenes, which the resolver and DataLoader lessons will handle.",
            "So the decision is not 'GraphQL is always faster' but where you pay the cost: client network and round trips, or server complexity and protection. A simple public API with homogeneous clients and important caching may be better served by REST, while a product with varied screens, nested relations, and mobile, web, and dashboard clients is GraphQL's natural home. Keep this question from lesson one; it returns in the closing comparison lesson with a full decision table.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            '// قياس مبسط: بايتات ورحلات لشاشة واحدة\nconst restPayloadBytes = 4096;\nconst usedBytes = 200;\nconst restTrips = 4;\nconst roundTripMs = 120;\nconsole.log("wasted %:", Math.round((1 - usedBytes / restPayloadBytes) * 100));\nconsole.log("REST wait ms:", restTrips * roundTripMs);\nconsole.log("GraphQL wait ms:", 1 * roundTripMs);',
          explanation: {
            ar: "أرقام توضيحية لشاشة واحدة: الهدر والرحلات المتسلسلة كلفة بنيوية لا خطأ فردي.",
            en: "Illustrative numbers for one screen: waste and chained trips are structural cost, not individual error.",
          },
          expectedOutput:
            "wasted %: 95\nREST wait ms: 480\nGraphQL wait ms: 120",
        },
      },
      {
        title: {
          ar: "جدول قرار: هل مشكلتك تستحق `GraphQL`؟",
          en: "Decision table: does your problem deserve GraphQL?",
        },
        paragraphs: {
          ar: [
            "استعمل الجدول قبل أي حماس تقني: صف مشكلتك أولًا ثم اختر الأداة.",
          ],
          en: [
            "Use the table before any technical enthusiasm: describe your problem first, then pick the tool.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: هل مشكلتك تستحق `GraphQL`؟",
            en: "Decision table: does your problem deserve GraphQL?",
          },
          headers: {
            ar: ["السياق", "المؤشر", "الاختيار الأقرب", "الثمن"],
            en: ["Context", "Signal", "Closer choice", "Price"],
          },
          rows: [
            {
              cellsAr: [
                "شاشات متنوعة من بيانات مترابطة",
                "حقول مختلفة لكل شاشة وعلاقات متداخلة",
                "`GraphQL`",
                "تعقيد خادم وحماية استعلامات",
              ],
              cellsEn: [
                "Varied screens over related data",
                "Different fields per screen, nested relations",
                "GraphQL",
                "Server complexity, query protection",
              ],
            },
            {
              cellsAr: [
                "واجهة عامة بسيطة وتخزين مؤقت حاسم",
                "موارد مستقرة وعملاء متجانسون",
                "`REST`",
                "إفراط أو نقص جلب محتمل",
              ],
              cellsEn: [
                "Simple public API, caching critical",
                "Stable resources, homogeneous clients",
                "REST",
                "Possible over/under-fetching",
              ],
            },
            {
              cellsAr: [
                "اتصال داخلي كثيف بين خدماتك",
                "أفعال واضحة وكمون منخفض",
                "`RPC`/`gRPC`",
                "عقود مولدة وبلا تخزين وسيط",
              ],
              cellsEn: [
                "Dense internal service calls",
                "Clear verbs, low latency",
                "RPC/gRPC",
                "Generated contracts, no intermediary cache",
              ],
            },
            {
              cellsAr: [
                "نموذج أولي صغير بفريق واحد",
                "شاشتان وبيانات بسيطة",
                "الأبسط لفريقك",
                "لا تضف طبقة بلا مشكلة",
              ],
              cellsEn: [
                "Small prototype, one team",
                "Two screens, simple data",
                "Whatever is simplest",
                "Do not add a layer without a problem",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "الخلاصة السريعة وورقة المراجعة قبل الامتحان",
          "en": "Quick review and cheat sheet before the exam"
        },
        "paragraphs": {
          "ar": [
            "خمس جمل تلخص الدرس: GraphQL لغة استعلام يسمّي فيها العميل الحقول المطلوبة. شكل الطلب هو شكل الرد. المخطط (Schema) عقد يعرّف الأنواع والحقول المتاحة قبل أي طلب. القراءة query والتعديل mutation. والمكسب مرونة للعميل، والثمن تعقيد على الخادم: تخويل لكل حقل وحماية من استعلامات مكلفة."
          ],
          "en": [
            "Five sentences summarize the lesson: GraphQL is a query language where the client names the wanted fields. The request's shape is the response's shape. The schema is a contract defining available types and fields before any request. Reads are queries and writes are mutations. The gain is client flexibility; the cost is server complexity: per-field authorization and protection from expensive queries."
          ]
        },
        "table": {
          "title": {
            "ar": "ورقة مراجعة: مفاهيم الدرس الأول",
            "en": "Cheat sheet: first-lesson concepts"
          },
          "headers": {
            "ar": [
              "المفهوم",
              "معناه بجملة واحدة"
            ],
            "en": [
              "Concept",
              "Meaning in one sentence"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "الحقل (Field)",
                "صفة واحدة تطلبها بالاسم مثل name"
              ],
              "cellsEn": [
                "Field",
                "One attribute you request by name, such as name"
              ]
            },
            {
              "cellsAr": [
                "المخطط (Schema)",
                "عقد الأنواع والحقول التي يسمح بها الخادم"
              ],
              "cellsEn": [
                "Schema",
                "The contract of types and fields the server allows"
              ]
            },
            {
              "cellsAr": [
                "query",
                "عملية قراءة لا تغيّر البيانات"
              ],
              "cellsEn": [
                "query",
                "A read operation that changes nothing"
              ]
            },
            {
              "cellsAr": [
                "mutation",
                "عملية تعديل تنشئ أو تحدّث أو تحذف"
              ],
              "cellsEn": [
                "mutation",
                "A write operation that creates, updates, or deletes"
              ]
            },
            {
              "cellsAr": [
                "إفراط الجلب (Over-fetching)",
                "وصول حقول لم تحتجها الشاشة أصلًا"
              ],
              "cellsEn": [
                "Over-fetching",
                "Receiving fields the screen never needed"
              ]
            }
          ]
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "اعتبار `GraphQL` قاعدة بيانات",
          en: "Treating GraphQL as a database",
        },
        body: {
          ar: "`GraphQL` لا تخزن شيئًا؛ هي طبقة استعلام فوق مصادرك. من يظنها قاعدة سيصمم مخططًا يعكس جداوله حرفيًا ويخسر فرصة تصميم واجهة لعملائه.",
          en: "GraphQL stores nothing; it is a query layer over your sources. Whoever thinks it is a database will mirror tables literally in the schema and lose the chance to design an API for clients.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "وعد «طلب واحد دائمًا»",
          en: "The 'always one request' promise",
        },
        body: {
          ar: "طلب شبكي واحد لا يعني عملًا واحدًا على الخادم؛ قد يخفي عشرات استعلامات قاعدة البيانات إن لم تعالج مشكلة `N+1`. قس عمل الخادم كما تقيس رحلات العميل.",
          en: "One network request does not mean one unit of server work; it may hide dozens of database queries if you ignore the N+1 problem. Measure server work as you measure client trips.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فتح كل الحقول لكل عميل",
          en: "Opening every field to every client",
        },
        body: {
          ar: "قدرة العميل على طلب أي حقل تعني أن التفويض يجب أن يكون على مستوى الحقل، لا على مستوى نقطة النهاية فقط. حقل بريد المدرّس قد يكون متاحًا في المخطط وممنوعًا لطالب عادي.",
          en: "Client ability to request any field means authorization must be field-level, not only endpoint-level. An instructor email field may exist in the schema yet be forbidden to an ordinary learner.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تشخيص شاشة: إفراط أم نقص؟",
          en: "Diagnose a screen: over or under?",
        },
        prompt: {
          ar: "شاشة جوال تعرض اسم الدورة وعدد دروسها، لكنها تستدعي `GET /courses` فيعود وصف وروابط فيديو وإعدادات لكل دورة، ثم تستدعي `GET /instructors/{id}` لكل بطاقة لعرض اسم المدرّس. شخّص المشكلتين واكتب استعلام `GraphQL` واحدًا يطلب المطلوب فقط.",
          en: "A mobile screen shows course name and lesson count, but calls `GET /courses` receiving description, video links, and settings per course, then calls `GET /instructors/{id}` per card for the instructor name. Diagnose both problems and write one GraphQL query requesting only what is needed.",
        },
        requirements: {
          ar: [
            "تسمية الإفراط ونقص الجلب في موضعهما صراحة.",
            "استعلام واحد بحقول البطاقة والمدرّس المتداخل فقط.",
            "ذكر شكل الرد المتوقع.",
          ],
          en: [
            "Name over-fetching and under-fetching in their places explicitly.",
            "One query with card fields and nested instructor only.",
            "State the expected response shape.",
          ],
        },
        hint: {
          ar: "اسأل عن كل بايت: هل يُعرض؟ وعن كل طلب: هل كان يمكن أن يكون حقلًا متداخلًا؟",
          en: "Ask of every byte: is it displayed? Of every request: could it have been a nested field?",
        },
        solution: {
          language: "graphql",
          code: "# الإفراط: وصف وروابط وإعدادات لا تُعرض في البطاقة.\n# نقص الجلب: طلب مدرّس منفصل لكل بطاقة.\n{\n  courses {\n    title\n    lessonsCount\n    instructor {\n      name\n    }\n  }\n}\n# الرد: { data: { courses: [ { title, lessonsCount,\n#   instructor: { name } } ] } } بلا أي حقل زائد.",
          explanation: {
            ar: "الاستعلام يطلب حقول البطاقة الثلاثة فقط ويدمج المدرّس علاقة متداخلة، فيختفي الهدر والطلبات المتسلسلة معًا.",
            en: "The query requests only the three card fields and nests the instructor, removing waste and chained requests together.",
          },
        },
      },
      {
        title: {
          ar: "قياس كلفة شاشة بالأرقام",
          en: "Measure a screen's cost in numbers",
        },
        prompt: {
          ar: "اكتب دالة `JavaScript` تأخذ حجم رد `REST` والبايتات المستعملة وعدد الرحلات وزمن الرحلة، وتعيد نسبة الهدر وزمن انتظار `REST` وزمن انتظار طلب `GraphQL` واحد، ثم جرّبها على أرقام شاشة من اختيارك.",
          en: "Write a JavaScript function taking REST response size, used bytes, trip count, and round-trip time, returning waste percentage, REST wait, and one-GraphQL-request wait; try it on numbers from a screen you choose.",
        },
        requirements: {
          ar: [
            "دالة نقية بلا آثار جانبية تعيد كائن نتائج.",
            "نسبة هدر مئوية مقربة وزمنان بالمللي ثانية.",
            "تجربة مطبوعة بأرقام واقعية.",
          ],
          en: [
            "A pure function returning a results object.",
            "Rounded waste percentage and two waits in milliseconds.",
            "A printed trial with realistic numbers.",
          ],
        },
        hint: {
          ar: "الهدر = 1 - المستعمل/الكلي، والانتظار = الرحلات × زمن الرحلة.",
          en: "Waste = 1 - used/total; wait = trips × round-trip time.",
        },
        solution: {
          language: "javascript",
          code: "function measure(totalBytes, usedBytes, trips, roundTripMs) {\n  return {\n    wastePercent: Math.round((1 - usedBytes / totalBytes) * 100),\n    restWaitMs: trips * roundTripMs,\n    graphqlWaitMs: roundTripMs,\n  };\n}\nconsole.log(measure(8192, 512, 5, 90));",
          explanation: {
            ar: "الدالة تحوّل الانطباع إلى أرقام قابلة للمقارنة قبل قرار الأداة.",
            en: "The function turns impression into comparable numbers before the tooling decision.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`GraphQL` لغة استعلام وبيئة تنفيذ فوق بياناتك، لا قاعدة بيانات ولا إطار عمل.",
      "الإفراط في الجلب هدر بايتات، ونقصه هدر رحلات؛ وكلاهما بنيوي في تصميم الخادم يقرر الشكل.",
      "العميل يصف الحقول والعلاقات، والخادم يرد بالشكل نفسه داخل `data` في طلب واحد.",
      "المخطط هو العقد المنشور الذي تعرف منه الأدوات والعملاء ما يمكن طلبه.",
      "الكلفة تنتقل للخادم: تفويض حقلي وحماية استعلامات وتخزين مؤقت أصعب.",
    ],
    takeawaysEn: [
      "GraphQL is a query language and runtime over your data, not a database or framework.",
      "Over-fetching wastes bytes, under-fetching wastes trips; both are structural when the server decides shape.",
      "The client describes fields and relations; the server replies in the same shape under `data` in one request.",
      "The schema is the published contract from which tools and clients know what can be asked.",
      "Cost moves server-side: field authorization, query protection, harder caching.",
    ],
    glossary: [
      {
        term: "Over-fetching",
        definition: {
          ar: "أن يصلك من الخادم أكثر مما تحتاجه الشاشة فتضيع بايتات ووقت.",
          en: "Receiving more from the server than the screen needs, wasting bytes and time.",
        },
      },
      {
        term: "Under-fetching",
        definition: {
          ar: "أن تحتاج طلبات متسلسلة كثيرة لأن الرد الواحد لا يكفي الشاشة.",
          en: "Needing many chained requests because one response does not suffice for the screen.",
        },
      },
      {
        term: "Schema",
        definition: {
          ar: "إعلان الأنواع والحقول والعمليات المتاحة؛ عقد الواجهة المنشور.",
          en: "Declaration of available types, fields, and operations; the published API contract.",
        },
      },
      {
        term: "Query",
        definition: {
          ar: "طلب قراءة يصف الحقول والعلاقات المطلوبة بشكلها المتداخل.",
          en: "A read request describing wanted fields and relations in nested shape.",
        },
      },
      {
        term: "Single Endpoint",
        definition: {
          ar: "نقطة دخول واحدة عادة `POST /graphql` بدل مسارات متعددة.",
          en: "One entry point, usually `POST /graphql`, instead of many paths.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// why-graphql-demo.js — قياس الإفراط ونقص الجلب\nfunction measure(totalBytes, usedBytes, trips, roundTripMs) {\n  return {\n    wastePercent: Math.round((1 - usedBytes / totalBytes) * 100),\n    restWaitMs: trips * roundTripMs,\n    graphqlWaitMs: roundTripMs,\n  };\n}\nconsole.log('course card:', measure(4096, 200, 4, 120));\nconsole.log('course detail:', measure(12288, 9000, 5, 80));\nconst query = '{ course(slug: \"graphql\") { title lessonsCount } }';\nconsole.log('query:', query);",
    quiz: [
      {
        questionAr:
          "شاشة تعرض عنوان الدورة فقط لكن الرد يحمل الوصف وروابط الفيديو والإعدادات الداخلية. ما التشخيص؟",
        questionEn:
          "A screen shows only the course title but the response carries description, video links, and internal settings. Diagnosis?",
        optionsAr: [
          "إفراط في الجلب: بيانات تسافر ولا تُعرض",
          "نقص في الجلب: طلبات متسلسلة كثيرة",
          "مشكلة تخزين مؤقت في المتصفح فقط",
          "خطأ في صيغة `JSON`",
        ],
        optionsEn: [
          "Over-fetching: data travels and is never displayed",
          "Under-fetching: many chained requests",
          "Only a browser caching issue",
          "A JSON format error",
        ],
        answer: 0,
        explanationAr: "بايتات غير معروضة هي تعريف الإفراط في الجلب.",
        explanationEn: "Undisplayed bytes are the definition of over-fetching.",
      },
      {
        questionAr:
          "شاشة تحتاج الدورة ثم مدرّسها ثم دروسها في ثلاثة طلبات متسلسلة. ما المشكلة وما علاج `GraphQL`؟",
        questionEn:
          "A screen needs course, then instructor, then lessons in three chained requests. Problem and GraphQL cure?",
        optionsAr: [
          "نقص جلب؛ العلاج استعلام واحد بعلاقات متداخلة",
          "إفراط؛ العلاج حذف حقول من الرد",
          "بطء قاعدة بيانات؛ العلاج فهرس جديد",
          "ازدحام شبكة؛ العلاج ضغط الرد",
        ],
        optionsEn: [
          "Under-fetching; cure is one query with nested relations",
          "Over-fetching; cure is deleting response fields",
          "Slow database; cure is a new index",
          "Network congestion; cure is response compression",
        ],
        answer: 0,
        explanationAr:
          "رحلات متسلسلة لبيانات مترابطة هي نقص الجلب، والتداخل في استعلام واحد علاجه.",
        explanationEn:
          "Chained trips for related data are under-fetching; nesting in one query is the cure.",
      },
      {
        questionAr: "أي وصف دقيق لـ`GraphQL`؟",
        questionEn: "Which description of GraphQL is accurate?",
        optionsAr: [
          "قاعدة بيانات رسومية تخزن العقد والحواف",
          "إطار عمل واجهة أمامية بديل عن `React`",
          "لغة استعلام وبيئة تنفيذ فوق مصادر بياناتك يحكمها مخطط",
          "بروتوكول نقل بديل عن `HTTP`",
        ],
        optionsEn: [
          "A graph database storing nodes and edges",
          "A frontend framework replacing React",
          "A query language and runtime over your data sources governed by a schema",
          "A transport protocol replacing HTTP",
        ],
        answer: 2,
        explanationAr:
          "`GraphQL` لا تخزن ولا تنقل؛ تستعلم وتنفذ فوق مصادرك عبر `HTTP` غالبًا.",
        explanationEn:
          "GraphQL neither stores nor transports; it queries and executes over your sources, usually via HTTP.",
      },
      {
        questionAr: "متى قد تكون `REST` اختيارًا أفضل من `GraphQL`؟",
        questionEn: "When might REST be the better choice than GraphQL?",
        optionsAr: [
          "شاشات متنوعة بعلاقات متداخلة عميقة",
          "عملاء جوال وويب ولوحات بأشكال مختلفة",
          "حين تريد العميل يختار كل حقل",
          "واجهة عامة بسيطة بموارد مستقرة وتخزين مؤقت حاسم",
        ],
        optionsEn: [
          "Varied screens with deep nested relations",
          "Mobile, web, and dashboard clients with different shapes",
          "When the client must pick every field",
          "A simple public API with stable resources and critical caching",
        ],
        answer: 3,
        explanationAr:
          "بساطة الموارد والتخزين الوسيط مكسب `REST` الطبيعي حين لا توجد مشكلة أشكال متنوعة.",
        explanationEn:
          "Resource simplicity and intermediary caching are REST's natural win absent a varied-shapes problem.",
      },
    ],
  },
  {
    slug: "schema-types-scalars-enums",
    titleAr: "المخطط والأنواع (`Schema` و`Types`): العقد الذي يراه كل عميل",
    titleEn: "The schema and types: the contract every client sees",
    summaryAr:
      "المخطط (`Schema`) هو قلب `GraphQL`: إعلان بلغة تعريف المخطط (`SDL`) عن الأنواع (`Types`) والحقول (`Fields`) والقياسات المفردة (`Scalars`) والتعدادات (`Enums`) وقابلية الفراغ (`Nullability`) والقوائم (`Lists`). ستكتب مخطط دورة كاملًا من الصفر، وتفهم الفرق بين `String` و`String!` و`[Lesson!]!`، ومتى تستعمل تعدادًا بدل نص حر، ولماذا تصميم المخطط تصميم واجهة لعملائك لا نسخ لجداول قاعدة بياناتك.",
    summaryEn:
      "The schema is GraphQL's heart: a declaration in Schema Definition Language (SDL) of types, fields, scalars, enums, nullability, and lists. You will write a complete course schema from zero, understand the difference between `String`, `String!`, and `[Lesson!]!`, when to use an enum instead of free text, and why schema design is API design for your clients, not copying your database tables.",
    duration: "110 دقيقة",
    source: "https://graphql.org/learn/schema/",
    prerequisitesAr: [
      "إتمام درس لماذا `GraphQL` وكتابة أول استعلام.",
      "معرفة أنواع `TypeScript` الأساسية تساعد لكنها ليست شرطًا.",
    ],
    prerequisitesEn: [
      "The why-GraphQL lesson and a first query written.",
      "Basic TypeScript types help but are not required.",
    ],
    objectivesAr: [
      "كتابة مخطط `SDL` بأنواع كائنات وحقول ووسائط صحيحة النحو.",
      "استعمال القياسات الخمسة المدمجة واختيار `ID` للمعرّفات بوعي.",
      "تصميم تعداد (`Enum`) لقيم مغلقة بدل نصوص حرة قابلة للخطأ.",
      "قراءة قابلية الفراغ والقوائم بدقة: `String!` و`[Lesson!]!` و`[Lesson]`.",
      "الحكم على مخطط بوصفه تصميم واجهة لا مرآة جداول.",
    ],
    objectivesEn: [
      "Write SDL schema with object types, fields, and arguments in correct syntax.",
      "Use the five built-in scalars and choose `ID` for identifiers consciously.",
      "Design an enum for closed value sets instead of error-prone free text.",
      "Read nullability and lists precisely: `String!`, `[Lesson!]!`, and `[Lesson]`.",
      "Judge a schema as API design, not a mirror of tables.",
    ],
    explanationAr: [
      "المخطط عقد منشور: يقول للعميل والأدوات ما الأنواع الموجودة، وما حقول كل نوع، وما وسائط كل حقل، وما الذي قد يكون فارغًا (`null`). يُكتب غالبًا بلغة تعريف المخطط (`SDL`) وهي الصيغة التي تراها في التوثيق والأدوات، أو يُبنى بالشيفرة (`Code-first`) كما في درس الأدوات لاحقًا؛ النتيجة واحدة: مخطط يتحقق منه الخادم قبل تنفيذ أي استعلام، فالحقل غير الموجود أو الوسيط الخاطئ النوع يُرفض مبكرًا برسالة دقيقة بدل أن يفشل في قاعدة البيانات.",
      'الأنواع الأساسية: **أنواع كائنات** (`Object Types`) مثل `Course` لها حقول، و**قياسات مفردة** (`Scalars`) هي أوراق الشجرة: `Int` و`Float` و`String` و`Boolean` و`ID`. اختر `ID` للمعرّفات حتى لو كانت رقمية في قاعدتك، لأنه يعلن للعميل «هذا معرّف لا تجري عليه حسابًا» ويُسلسل نصًا. و**التعداد** (`Enum`) مجموعة قيم مغلقة مثل مستويات الدورة `BEGINNER | INTERMEDIATE | ADVANCED`؛ أفضل من `String` حر لأن الخادم يرفض أي قيمة خارجه والعميل يعرف كل الاحتمالات من المخطط وحده، فلا تتسلل قيم مثل `"beginer"` بخطأ إملائي إلى بياناتك.',
      "أدق قرارات المخطط هي **قابلية الفراغ** (`Nullability`): افتراضيًا كل حقل قابل لأن يكون `null`، وعلامة `!` تعني «غير فارغ أبدًا» (`Non-null`). `title: String!` وعد صارم: إن فشل المحلل في إنتاجه انهار الحقل الأب كله إلى `null`، لذا لا تعد بما لا تستطيع ضمانه. والقوائم تتراكب: `[Lesson!]!` قائمة غير فارغة عناصرها غير فارغة، بينما `[Lesson]` قد تكون `null` أو تحوي `null`. صمّم بصدق: حقل وصف اختياري `String`، وعنوان إلزامي `String!`، ودروس دورة منشورة `[Lesson!]!` ولو فارغة. المخطط الصادق يوثق نفسه ويحمي عملاءك من مفاجآت الفراغ.",
    ],
    explanationEn: [
      "The schema is a published contract: it tells clients and tools which types exist, each type's fields, each field's arguments, and what may be null. It is usually written in Schema Definition Language (SDL), the form seen in docs and tools, or built code-first as in the later tooling lesson; the result is one schema the server validates against before executing any query, so a nonexistent field or wrongly typed argument is rejected early with a precise message instead of failing in the database.",
      "Core types: **object types** such as `Course` with fields, and **scalars**, the tree's leaves: `Int`, `Float`, `String`, `Boolean`, and `ID`. Choose `ID` for identifiers even if numeric in your database, because it declares 'this is an identifier, do no arithmetic' and serializes as a string. An **enum** is a closed value set such as course levels `BEGINNER | INTERMEDIATE | ADVANCED`; better than free `String` because the server rejects any value outside it and clients know all possibilities from the schema alone, so values like `\"beginer\"` never slip into your data.",
      "The subtlest schema decisions are **nullability**: by default every field may be `null`, and `!` means non-null. `title: String!` is a strict promise: if its resolver fails to produce it, the whole parent field collapses to `null`, so never promise what you cannot guarantee. Lists compose: `[Lesson!]!` is a non-null list of non-null items, while `[Lesson]` may be `null` or contain `null`. Design honestly: optional description `String`, mandatory title `String!`, a published course's lessons `[Lesson!]!` even if empty. An honest schema documents itself and protects clients from null surprises.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أصغر مخطط مفيد: نوع واحد وحقل جذري واحد. غيّر `String!` إلى `String` وفكّر ما الوعد الذي سحبته من عملائك.",
            "(1) `type Course` يعلن نوع كائن اسمه `Course` سيظهر في المخطط والتوثيق. (2) `id: ID!` معرّف غير فارغ أبدًا؛ كل دورة لها معرّف بلا استثناء. (3) `title: String!` عنوان نصي مضمون، فلا يحتاج العميل فحص فراغ قبل عرضه. (4) `lessonsCount: Int!` عدد صحيح مضمون، ولو صفرًا لدورة جديدة. (5) `type Query` نقطة دخول القراءة، وحقلها `course` يأخذ وسيط `slug` إلزاميًا وقد يعيد `null` عند غياب الدورة.",
          ],
          en: [
            "The smallest useful schema: one type and one root field. Change `String!` to `String` and consider which promise you withdrew from clients.",
            "(1) `type Course` declares an object type named `Course` appearing in schema and docs. (2) `id: ID!` is a never-null identifier; every course has one without exception. (3) `title: String!` is a guaranteed text title, so clients need no null check before displaying it. (4) `lessonsCount: Int!` is a guaranteed integer, even zero for a new course. (5) `type Query` is the read entry point; its `course` field takes a required `slug` argument and may return `null` when absent.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "type Course {\n  id: ID!\n  title: String!\n  lessonsCount: Int!\n}\n\ntype Query {\n  course(slug: String!): Course\n}",
          explanation: {
            ar: "مخطط صغير صادق الوعود: حقول مضمونة داخل الدورة، وفراغ محتمل واحد معلن عند غيابها.",
            en: "A small schema with honest promises: guaranteed fields inside the course, one declared possible null when it is absent.",
          },
          expectedOutput:
            "# مخطط صالح: نوع Course بثلاثة حقول غير فارغة\n# وحقل جذري course يأخذ slug إلزاميًا\n# وقد يعيد null إن لم توجد الدورة",
        },
      },
      {
        title: {
          ar: "مخطط دورة كامل: تعداد وعلاقات ووسائط",
          en: "A complete course schema: enum, relations, arguments",
        },
        paragraphs: {
          ar: [
            "وسّع المخطط كما يفعل منتج حقيقي: مستوى بتعداد مغلق، ومدرّس علاقة لكائن آخر، ودروس قائمة، وحقل جذري لقائمة دورات بوسيط تصفية اختياري. لاحظ أن أسماء الحقول بلغة العميل (`lessonsCount` لا `lessons_count` ولا `cnt_lessons`)، وأن لا أثر لأسماء جداول أو أعمدة داخلية؛ المخطط واجهة منتج لا خريطة قاعدة بيانات. حين تتغير قاعدتك الداخلية يبقى المخطط ثابتًا لعملائك، وهذه حرية لا تمنحها مرآة الجداول.",
            "الوسائط (`Arguments`) على الحقول تجعل كل حقل دالة صغيرة: `courses(level: Level)` يصفّي، و`lessons(first: Int)` يحدّ. الوسيط بلا `!` اختياري، وبقيمة افتراضية (`= 20`) يصبح سلوك الغياب موثقًا في المخطط نفسه. هذه القدرة — حقول بوسائط في أي مستوى — هي ما يجعل الاستعلام الواحد معبّرًا، وهي أيضًا ما يجب حمايته لاحقًا بحدود كلفة لأن عميلًا قد يطلب قائمة ضخمة متداخلة.",
          ],
          en: [
            "Grow the schema as a real product would: level as a closed enum, instructor as a relation to another object, lessons as a list, and a root field listing courses with an optional filter argument. Notice field names in client language (`lessonsCount`, not `lessons_count` or `cnt_lessons`) and no trace of internal table or column names; the schema is a product interface, not a database map. When your internals change, the schema stays stable for clients—freedom a table mirror never grants.",
            "Arguments on fields make every field a small function: `courses(level: Level)` filters, `lessons(first: Int)` limits. An argument without `!` is optional, and with a default (`= 20`) absence behavior is documented in the schema itself. This ability—fields with arguments at any level—is what makes one query expressive, and also what later needs cost limits because a client may request a huge nested list.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "enum Level { BEGINNER INTERMEDIATE ADVANCED }\n\ntype Instructor {\n  id: ID!\n  name: String!\n}\n\ntype Lesson {\n  id: ID!\n  title: String!\n  durationMinutes: Int!\n}\n\ntype Course {\n  id: ID!\n  slug: String!\n  title: String!\n  level: Level!\n  instructor: Instructor!\n  lessons(first: Int = 20): [Lesson!]!\n}\n\ntype Query {\n  course(slug: String!): Course\n  courses(level: Level): [Course!]!\n}",
          explanation: {
            ar: "مخطط منتج كامل بلغة العميل: تعداد وعلاقات ووسائط وقوائم صادقة الفراغ.",
            en: "A complete product schema in client language: enum, relations, arguments, honest list nullability.",
          },
          expectedOutput:
            "# مخطط صالح كامل: تعداد مغلق وعلاقتان\n# ووسيطا تصفية وتحديد بقيمة افتراضية موثقة",
        },
      },
      {
        title: {
          ar: "واجهات واتحادات وقياسات مخصصة بمدخل",
          en: "Interfaces, unions, and custom scalars as an introduction",
        },
        paragraphs: {
          ar: [
            "حين تشترك أنواع في حقول — دورة وبرنامج مكثف كلاهما له عنوان وسعر — تعلن **واجهة** (`Interface`) الحقول المشتركة وتطلبها مرة واحدة. وحين يعود حقل بأحد أنواع مختلفة بلا حقول مشتركة كافية — نتيجة بحث قد تكون دورة أو مقالًا — تستعمل **اتحادًا** (`Union`) ويختار العميل بحسب النوع بشظايا مضمّنة ستتعلمها في درس الاستعلامات. و**القياس المخصص** (`Custom Scalar`) مثل `DateTime` يعلن نوعًا ذريًا له قواعد تحقق وتسلسل خاصة؛ مفيد للتواريخ والبريد، لكن لا تخترع قياسًا لكل نص، فكل قياس مخصص عبء توثيق وتحقق على كل عميل.",
            "القاعدة: ابدأ بالقياسات المدمجة والتعدادات، وأضف واجهة أو اتحادًا أو قياسًا مخصصًا حين يفرضه شكل بيانات حقيقي لا توقع مستقبلي. المخطط الأصغر الصادق أسهل توثيقًا وحماية وتطورًا من مخطط شامل لكل احتمال.",
          ],
          en: [
            "When types share fields—a course and an intensive program both have title and price—an **interface** declares the shared fields to request once. When a field returns one of different types without enough shared fields—a search result may be a course or an article—use a **union**, and clients select by type with inline fragments you will learn in the queries lesson. A **custom scalar** such as `DateTime` declares an atomic type with its own validation and serialization; useful for dates and email, but do not invent a scalar per string, since each is documentation and validation burden on every client.",
            "The rule: start with built-in scalars and enums, add an interface, union, or custom scalar when a real data shape forces it, not a future guess. The smallest honest schema is easier to document, protect, and evolve than one covering every possibility.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "scalar DateTime\n\ninterface Node {\n  id: ID!\n}\n\ntype Course implements Node {\n  id: ID!\n  title: String!\n  publishedAt: DateTime\n}\n\nunion SearchResult = Course | Instructor",
          explanation: {
            ar: "ثلاث أدوات متقدمة بمدخل: واجهة واتحاد وقياس مخصص، تستعمل عند الحاجة الحقيقية فقط.",
            en: "Three advanced tools introduced: interface, union, custom scalar—used only on real need.",
          },
          expectedOutput:
            "# واجهة Node مشتركة وقياس DateTime مخصص\n# واتحاد نتائج بحث بأنواع مختلفة",
        },
      },
      {
        title: {
          ar: "جدول قرار: أي نوع لأي قيمة؟",
          en: "Decision table: which type for which value?",
        },
        paragraphs: {
          ar: [
            "اختر النوع بحسب شكل القيمة ووعودها لا بحسب نوع عمود قاعدة البيانات.",
          ],
          en: [
            "Choose the type by the value's shape and promises, not by the database column type.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي نوع لأي قيمة؟",
            en: "Decision table: which type for which value?",
          },
          headers: {
            ar: ["القيمة", "النوع الأنسب", "لماذا", "احذر"],
            en: ["Value", "Best type", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "معرّف كيان",
                "`ID!`",
                "يعلن معرّفًا لا حساب عليه",
                "لا تستعمل `Int` فيجري العميل حسابًا",
              ],
              cellsEn: [
                "Entity identifier",
                "`ID!`",
                "Declares an identifier, no arithmetic",
                "Do not use `Int` inviting arithmetic",
              ],
            },
            {
              cellsAr: [
                "مستوى من قيم مغلقة",
                "`Enum`",
                "الخادم يرفض الخارج عنها",
                "إضافة قيمة لاحقًا تغيير يجب إعلانه",
              ],
              cellsEn: [
                "Closed-set level",
                "Enum",
                "Server rejects outsiders",
                "Adding a value later must be announced",
              ],
            },
            {
              cellsAr: [
                "عنوان مضمون دائمًا",
                "`String!`",
                "لا فحص فراغ عند العميل",
                "فشله ينهار بالأب كله",
              ],
              cellsEn: [
                "Always-guaranteed title",
                "`String!`",
                "No client null check",
                "Its failure collapses the parent",
              ],
            },
            {
              cellsAr: [
                "وصف اختياري",
                "`String`",
                "فراغ صادق معلن",
                "لا تعد بـ`!` ما قد يغيب",
              ],
              cellsEn: [
                "Optional description",
                "String",
                "Honest declared null",
                "Never promise `!` for what may be absent",
              ],
            },
            {
              cellsAr: [
                "قائمة قد تكون فارغة",
                "`[Lesson!]!`",
                "قائمة موجودة ولو بلا عناصر",
                "`[Lesson]` تفرض فحوص فراغ مزدوجة",
              ],
              cellsEn: [
                "Possibly empty list",
                "[Lesson!]!",
                "List exists even with no items",
                "[Lesson] forces double null checks",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: { ar: "مخطط مرآة للجداول", en: "Schema as table mirror" },
        body: {
          ar: "تسمية الحقول بأعمدة قاعدتك تربط عملاءك ببنيتك الداخلية وتمنعك من تغييرها. صمّم بلغة منتجك وعملائك، وترجم داخليًا في المحللات.",
          en: "Naming fields after your columns couples clients to internals and blocks changing them. Design in product and client language; translate internally in resolvers.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "`!` في كل مكان تفاؤلًا",
          en: "`!` everywhere out of optimism",
        },
        body: {
          ar: "كل `!` وعد انهيار عند الفشل. حقل قد يغيب من مصدر خارجي اجعله قابلًا للفراغ حتى لا يسقط كائن كامل بسبب حقل تجميلي.",
          en: "Every `!` is a collapse promise on failure. A field that may be missing from an external source should be nullable so a whole object does not fall over a cosmetic field.",
        },
      },
      {
        kind: "warning",
        title: { ar: "نص حر لقيم مغلقة", en: "Free text for closed values" },
        body: {
          ar: '`level: String` يقبل `"Beginner"` و`"beginer"` و`"مبتدئ"` قيمًا مختلفة. التعداد يغلق الباب ويوثق الاحتمالات في المخطط.',
          en: '`level: String` accepts `"Beginner"`, `"beginer"`, and `"beginner"` as different values. An enum closes the door and documents possibilities in the schema.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب مخطط مقال ومؤلف",
          en: "Write an article and author schema",
        },
        prompt: {
          ar: "اكتب مخطط `SDL` لنوعي `Article` و`Author` وحقل جذري `article(slug:)`، مع تعداد حالة نشر، وقائمة وسوم، وفراغ صادق لحقل صورة اختيارية.",
          en: "Write SDL for `Article` and `Author` types and a root `article(slug:)` field, with a publication-status enum, a tag list, and honest nullability for an optional image.",
        },
        requirements: {
          ar: [
            "تعداد حالة بقيم مغلقة ثلاث على الأقل.",
            "وسوم `[String!]!` وصورة `String` اختيارية.",
            "حقل جذري بوسيط إلزامي وقد يعيد `null`.",
          ],
          en: [
            "Status enum with at least three closed values.",
            "Tags `[String!]!` and optional image `String`.",
            "Root field with required argument, may return `null`.",
          ],
        },
        hint: {
          ar: "اسأل عن كل حقل: هل يغيب أبدًا؟ إن نعم فبلا `!`.",
          en: "Ask of each field: can it ever be absent? If yes, no `!`.",
        },
        solution: {
          language: "graphql",
          code: "enum ArticleStatus { DRAFT PUBLISHED ARCHIVED }\n\ntype Author {\n  id: ID!\n  name: String!\n}\n\ntype Article {\n  id: ID!\n  slug: String!\n  title: String!\n  status: ArticleStatus!\n  tags: [String!]!\n  coverImageUrl: String\n  author: Author!\n}\n\ntype Query {\n  article(slug: String!): Article\n}",
          explanation: {
            ar: "مخطط صادق: حالة مغلقة ووسوم مضمونة القائمة وصورة اختيارية معلنة الفراغ.",
            en: "An honest schema: closed status, guaranteed tag list, declared-optional image.",
          },
        },
      },
      {
        title: {
          ar: "أصلح وعود فراغ كاذبة",
          en: "Fix false nullability promises",
        },
        prompt: {
          ar: "مخطط فيه `avatarUrl: String!` لكن نصف المستخدمين بلا صورة، و`lessons: [Lesson]` لدورة منشورة دائمًا لها قائمة. أعد كتابة الحقلين مع تبرير أثر كل تغيير على العميل.",
          en: "A schema has `avatarUrl: String!` though half the users have no avatar, and `lessons: [Lesson]` for a published course that always has a list. Rewrite both fields justifying each change's client effect.",
        },
        requirements: {
          ar: [
            "صورة قابلة للفراغ مع شرح انهيار الأب السابق.",
            "قائمة دروس غير فارغة العناصر والقائمة.",
            "ذكر فحص الفراغ الذي سيضيفه العميل أو يحذفه.",
          ],
          en: [
            "Nullable avatar with the former parent-collapse explained.",
            "Non-null lesson list and items.",
            "Name the null check clients add or remove.",
          ],
        },
        hint: {
          ar: "الوعد الكاذب أخطر من الفراغ المعلن.",
          en: "A false promise is more dangerous than declared null.",
        },
        solution: {
          language: "graphql",
          code: "type User {\n  id: ID!\n  # كانت String! فتنهار بطاقة المستخدم كلها عند غياب الصورة\n  avatarUrl: String\n}\n\ntype Course {\n  id: ID!\n  # كانت [Lesson] فتفرض فحص فراغ القائمة وكل عنصر\n  lessons: [Lesson!]!\n}",
          explanation: {
            ar: "فراغ معلن حيث يغيب الحقل فعلًا، وضمان كامل حيث القائمة موجودة دائمًا.",
            en: "Declared null where the field truly may be absent; full guarantee where the list always exists.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المخطط عقد منشور يتحقق منه الخادم قبل التنفيذ، فالأخطاء تُرفض مبكرًا بدقة.",
      "القياسات أوراق الشجرة، و`ID` للمعرّفات، والتعداد للقيم المغلقة بدل النص الحر.",
      "`!` وعد انهيار عند الفشل؛ لا تعد بما لا تضمنه.",
      "`[Lesson!]!` قائمة موجودة بعناصر موجودة، ولو فارغة.",
      "صمّم المخطط بلغة عملائك لا بأسماء جداولك.",
    ],
    takeawaysEn: [
      "The schema is a published contract validated before execution, so errors reject early and precisely.",
      "Scalars are tree leaves, `ID` for identifiers, enums for closed values over free text.",
      "`!` is a collapse promise on failure; never promise what you cannot guarantee.",
      "`[Lesson!]!` is an existing list of existing items, even if empty.",
      "Design the schema in client language, not table names.",
    ],
    glossary: [
      {
        term: "SDL",
        definition: {
          ar: "لغة تعريف المخطط: صيغة كتابة الأنواع والحقول نصيًا.",
          en: "Schema Definition Language: the textual form for writing types and fields.",
        },
      },
      {
        term: "Scalar",
        definition: {
          ar: "نوع ذري ورقة في الشجرة مثل `String` و`Int` و`ID`.",
          en: "An atomic leaf type such as `String`, `Int`, and `ID`.",
        },
      },
      {
        term: "Enum",
        definition: {
          ar: "مجموعة قيم مغلقة يرفض الخادم ما خارجها.",
          en: "A closed value set; the server rejects anything outside it.",
        },
      },
      {
        term: "Nullability",
        definition: {
          ar: "قواعد متى يجوز أن يكون الحقل `null` ومتى ينهار الأب.",
          en: "Rules for when a field may be `null` and when the parent collapses.",
        },
      },
      {
        term: "Argument",
        definition: {
          ar: "مدخل مسمى على حقل يجعله دالة صغيرة قابلة للتصفية والتحديد.",
          en: "A named input on a field making it a small filterable, limitable function.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// schema-demo.js — قراءة وعود الفراغ\nconst fields = [\n  ['title', 'String!', 'guaranteed, no null check'],\n  ['description', 'String', 'may be null, check first'],\n  ['lessons', '[Lesson!]!', 'list exists, items exist'],\n  ['tags', '[String]', 'list or items may be null'],\n];\nfor (const [name, type, promise] of fields) {\n  console.log(name + ': ' + type + ' -> ' + promise);\n}",
    quiz: [
      {
        questionAr:
          "حقل `avatarUrl: String!` ومستخدم بلا صورة. ماذا يحدث عند طلب بطاقته؟",
        questionEn:
          "Field `avatarUrl: String!` and a user without an avatar. What happens when requesting their card?",
        optionsAr: [
          "ينهار كائن المستخدم الأب كله إلى `null` لأن الوعد كُسر",
          "يعود `null` للصورة فقط ويبقى الباقي",
          "يُستبدل نص فارغ تلقائيًا",
          "يُحذف الحقل من الرد بصمت",
        ],
        optionsEn: [
          "The whole parent user object collapses to `null` because the promise broke",
          "Only the avatar returns `null`, rest stays",
          "An empty string is substituted automatically",
          "The field is silently dropped from the response",
        ],
        answer: 0,
        explanationAr: "فشل حقل غير فارغ يصعّد الفراغ إلى أقرب أب قابل للفراغ.",
        explanationEn:
          "A non-null field failure propagates null to the nearest nullable parent.",
      },
      {
        questionAr: "لماذا `level: Level` تعدادًا أفضل من `level: String`؟",
        questionEn:
          "Why is `level: Level` as an enum better than `level: String`?",
        optionsAr: [
          "أسرع في الشبكة دائمًا",
          "يخزن أرقامًا في قاعدة البيانات",
          "الخادم يرفض القيم خارج المجموعة والعميل يعرف كل الاحتمالات",
          "يلغي الحاجة لمحللات",
        ],
        optionsEn: [
          "Always faster on the network",
          "Stores numbers in the database",
          "Server rejects out-of-set values and clients know all possibilities",
          "Removes the need for resolvers",
        ],
        answer: 2,
        explanationAr: "إغلاق القيم وتوثيقها في المخطط مكسب التعداد الأساسي.",
        explanationEn:
          "Closing values and documenting them in the schema is the enum's core win.",
      },
      {
        questionAr: "ما معنى `[Lesson!]!` بدقة؟",
        questionEn: "What does `[Lesson!]!` mean precisely?",
        optionsAr: [
          "قائمة قد تكون `null` بعناصر مضمونة",
          "قائمة مضمونة بعناصر قد تكون `null`",
          "عدد دروس غير فارغ",
          "قائمة غير فارغة أبدًا بعناصر غير فارغة أبدًا، وقد تكون فارغة العدد",
        ],
        optionsEn: [
          "Possibly null list with guaranteed items",
          "Guaranteed list with possibly null items",
          "A non-null lesson count",
          "Never-null list of never-null items, possibly empty in count",
        ],
        answer: 3,
        explanationAr: "علامتا `!` للقائمة وعناصرها؛ الفراغ العددي مسموح.",
        explanationEn:
          "Both `!` cover list and items; emptiness in count is allowed.",
      },
      {
        questionAr:
          "مخطط حقوله `usr_nm` و`crs_cnt` من أسماء الأعمدة. ما النقد الهندسي؟",
        questionEn:
          "A schema with fields `usr_nm` and `crs_cnt` from column names. Engineering critique?",
        optionsAr: [
          "المخطط مرآة جداول تربط العملاء بالبنية الداخلية وتمنع تغييرها",
          "الأسماء قصيرة فهي أسرع",
          "يجب أن تكون كلها تعدادات",
          "لا نقد؛ المطابقة للجداول فضيلة",
        ],
        optionsEn: [
          "Schema mirrors tables, coupling clients to internals and blocking change",
          "Short names are faster",
          "All should be enums",
          "No critique; matching tables is a virtue",
        ],
        answer: 0,
        explanationAr:
          "المخطط واجهة منتج بلغة العميل، والترجمة الداخلية مهمة المحللات.",
        explanationEn:
          "The schema is a product interface in client language; internal translation is resolvers' job.",
      },
    ],
  },
  {
    slug: "queries-arguments-aliases-fragments-variables",
    titleAr:
      "الاستعلامات بعمق (`Queries`): وسائط وأسماء مستعارة وشظايا ومتغيرات",
    titleEn: "Queries in depth: arguments, aliases, fragments, and variables",
    summaryAr:
      "حرفة كتابة الاستعلام (`Query`): حقول متداخلة ووسائط (`Arguments`) وأسماء مستعارة (`Aliases`) لطلب الحقل نفسه مرتين، وشظايا (`Fragments`) لإعادة استعمال مجموعة حقول، ومتغيرات (`Variables`) لفصل قيم الطلب عن نصه، وتوجيهات (`Directives`) مثل `@include` و`@skip` للطلب الشرطي. ستكتب استعلام شاشة حقيقيًا كاملًا وتفهم لماذا المتغيرات أمانًا وقابلية تخزين أفضل من دمج القيم في النص.",
    summaryEn:
      "The craft of writing queries: nested fields, arguments, aliases to request the same field twice, fragments to reuse field sets, variables to separate request values from its text, and directives such as `@include` and `@skip` for conditional requests. You will write a complete real screen query and understand why variables beat interpolating values into text for safety and caching.",
    duration: "110 دقيقة",
    source: "https://graphql.org/learn/queries/",
    prerequisitesAr: [
      "إتمام درس المخطط والأنواع وقراءة `SDL`.",
      "معرفة `JSON` لأن المتغيرات تسافر كائنًا بجانب الاستعلام.",
    ],
    prerequisitesEn: [
      "The schema and types lesson; reading SDL.",
      "JSON knowledge, since variables travel as an object beside the query.",
    ],
    objectivesAr: [
      "كتابة استعلام متداخل بوسائط على مستويات متعددة.",
      "استعمال الأسماء المستعارة لطلب الحقل نفسه بوسائط مختلفة.",
      "تعريف شظية وإعادة استعمالها عبر أنواع واستعلامات.",
      "فصل القيم في متغيرات معلنة الأنواع بدل دمجها في النص.",
      "استعمال `@include` و`@skip` لطلب شرطي بمتغير منطقي.",
    ],
    objectivesEn: [
      "Write a nested query with arguments at multiple levels.",
      "Use aliases to request the same field with different arguments.",
      "Define a fragment and reuse it across types and queries.",
      "Separate values into typed declared variables instead of interpolating text.",
      "Use `@include` and `@skip` for conditional requests with a boolean variable.",
    ],
    explanationAr: [
      "الاستعلام شجرة حقول: كل حقل كائن يفتح أقواسًا لحقوله، وكل حقل قياسي ورقة تنتهي عندها الشجرة. نسيان أقواس حقل كائن أو وضعها على قياسي خطأ تحقق يُرفض قبل التنفيذ. الوسائط على أي حقل تصفّي وتحدد وترتب: دورات بمستوى، ودروس بأول عشرة، فلا تحتاج نقاط نهاية جديدة لكل تركيبة. والاسم المستعار (`Alias`) يعيد تسمية الحقل في الرد، فيتيح طلب `course` مرتين بمعرّفين مختلفين تحت اسمين مثل `graphqlCourse` و`restCourse` في طلب واحد.",
      "الشظية (`Fragment`) مجموعة حقول مسماة على نوع، تُعرّف مرة وتُستعمل بنشرها (`...CourseCard`) في أي موضع من النوع نفسه. قيمتها ليست اختصار كتابة فقط: مكون واجهة يعلن بياناته شظية بجانبه، فإذا تغير المكون تغيرت شظيته معه، وتركّب الصفحة استعلامها من شظايا مكوناتها. هذا نمط `Relay` و`Apollo` الناضج: كل مكون يملك احتياجه من البيانات إعلانًا لا تخمينًا من فريق آخر.",
      'المتغيرات (`Variables`) تفصل القيم المتغيرة عن نص الاستعلام الثابت: تعلن `query CourseBySlug($slug: String!)` وترسل `{ "slug": "graphql" }` كائنًا منفصلًا. مكاسب ثلاثة: أمان لأن القيمة لا تُدمج نصًا فيُحقن بها، وإعادة استعمال لأن نص الاستعلام ثابت قابل للتخزين والاستعلامات المحفوظة لاحقًا، ووضوح لأن الأنواع معلنة ويتحقق منها الخادم. دمج قيم المستخدم في نص الاستعلام بسلاسل قالبية عادة خطرة يجب أن تموت من أول يوم. والتوجيهات (`Directives`) مثل `@include(if: $withLessons)` تجعل جزءًا من الاستعلام شرطيًا بمتغير منطقي، لشاشة تطلب الدروس أحيانًا فقط.',
    ],
    explanationEn: [
      "A query is a field tree: each object field opens braces for its fields, each scalar field is a leaf ending the branch. Forgetting braces on an object field or adding them to a scalar is a validation error rejected before execution. Arguments on any field filter, limit, and sort: courses by level, lessons first ten—no new endpoints per combination. An alias renames a field in the response, letting you request `course` twice with different identifiers as `graphqlCourse` and `restCourse` in one request.",
      "A fragment is a named field set on a type, defined once and spread (`...CourseCard`) anywhere that type appears. Its value is not mere typing shortcut: a UI component declares its data as a fragment beside it, so when the component changes its fragment changes with it, and the page composes its query from component fragments. This is the mature Relay and Apollo pattern: each component owns its data needs declaratively, not by another team's guessing.",
      'Variables separate changing values from fixed query text: declare `query CourseBySlug($slug: String!)` and send `{ "slug": "graphql" }` as a separate object. Three gains: safety because values are never interpolated into text to inject through, reuse because fixed text is cacheable and later persistable, and clarity because types are declared and server-validated. Interpolating user values into query text with template strings is a dangerous habit to kill from day one. Directives such as `@include(if: $withLessons)` make part of a query conditional on a boolean variable, for a screen that sometimes wants lessons.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "استعلام مسمى بمتغير واحد: النص ثابت والقيمة تسافر منفصلة. غيّر قيمة المتغير ولاحظ أن نص الاستعلام لا يتغير حرفًا.",
            "(1) `query CourseBySlug` عملية قراءة مسماة؛ الاسم يفيد السجلات والأدوات. (2) `($slug: String!)` إعلان متغير إلزامي نوعه نص، يتحقق منه الخادم. (3) `course(slug: $slug)` تمرير المتغير وسيطًا بعلامة `$` لا دمج قيمة في النص. (4) `title` و`level` ورقتان قياسيتان تنتهي عندهما الشجرة بلا أقواس. (5) القوس الأخير يغلق العملية، والمتغيرات ترسل كائن `JSON` بجانبها.",
          ],
          en: [
            "A named query with one variable: text fixed, value traveling separately. Change the variable value and notice the query text does not change a letter.",
            "(1) `query CourseBySlug` is a named read operation; the name aids logs and tools. (2) `($slug: String!)` declares a required text variable the server validates. (3) `course(slug: $slug)` passes the variable as argument with `$`, not interpolating a value. (4) `title` and `level` are scalar leaves ending the tree without braces. (5) The last brace closes the operation; variables send as a JSON object beside it.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "query CourseBySlug($slug: String!) {\n  course(slug: $slug) {\n    title\n    level\n  }\n}",
          explanation: {
            ar: "نص ثابت آمن قابل لإعادة الاستعمال، وقيمة متغيرة منفصلة معلنة النوع.",
            en: "Fixed safe reusable text, with a separate typed changing value.",
          },
          expectedOutput:
            '# المتغيرات: { "slug": "graphql" }\n{\n  "data": {\n    "course": { "title": "Building GraphQL APIs", "level": "INTERMEDIATE" }\n  }\n}',
        },
      },
      {
        title: {
          ar: "أسماء مستعارة وشظايا في استعلام شاشة",
          en: "Aliases and fragments in a screen query",
        },
        paragraphs: {
          ar: [
            "شاشة مقارنة تعرض دورتين وبطاقة كل منهما الحقول نفسها. بلا أسماء مستعارة يتصادم اسما `course` في الرد، وبلا شظية تكرر حقول البطاقة مرتين فتتباعد عند أول تعديل. الحل مركب: شظية `CourseCard` على نوع `Course`، وطلبان مستعاران ينشرنها. لاحظ أن الشظية على نوع محدد، ونشرها في موضع نوع آخر خطأ تحقق، فالمخطط يحرس إعادة الاستعمال كما يحرس الحقول.",
            "الشظايا المضمّنة (`Inline Fragments`) بصيغة `... on Course` تختار حقولًا بحسب النوع الفعلي داخل واجهة أو اتحاد، كما في نتائج بحث مختلطة. ستستعملها كلما عاد حقل بواجهة `Node` أو اتحاد `SearchResult` من درس المخطط، مع حقل `__typename` ليعرف العميل نوع كل نتيجة.",
          ],
          en: [
            "A comparison screen shows two courses, each card with the same fields. Without aliases the two `course` names collide in the response; without a fragment you repeat card fields twice and they diverge at first edit. The combined solution: a `CourseCard` fragment on `Course`, spread by two aliased requests. Note the fragment is on a specific type, and spreading it where another type stands is a validation error—the schema guards reuse as it guards fields.",
            "Inline fragments (`... on Course`) select fields by actual type inside an interface or union, as in mixed search results. You will use them whenever a field returns a `Node` interface or `SearchResult` union from the schema lesson, with `__typename` so clients know each result's type.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            'fragment CourseCard on Course {\n  title\n  level\n  lessonsCount\n  instructor { name }\n}\n\nquery CompareCourses {\n  graphqlCourse: course(slug: "graphql") {\n    ...CourseCard\n  }\n  restCourse: course(slug: "rest-openapi") {\n    ...CourseCard\n  }\n}',
          explanation: {
            ar: "اسمان مستعاران يمنعان التصادم وشظية واحدة تمنع التكرار والتباعد.",
            en: "Two aliases prevent collision; one fragment prevents repetition and divergence.",
          },
          expectedOutput:
            '{\n  "data": {\n    "graphqlCourse": {\n      "title": "Building GraphQL APIs",\n      "level": "INTERMEDIATE",\n      "lessonsCount": 18,\n      "instructor": { "name": "Sanad Team" }\n    },\n    "restCourse": {\n      "title": "REST APIs and OpenAPI",\n      "level": "INTERMEDIATE",\n      "lessonsCount": 21,\n      "instructor": { "name": "Sanad Team" }\n    }\n  }\n}',
        },
      },
      {
        title: {
          ar: "توجيهات شرطية وحدود الاستعلام الواحد",
          en: "Conditional directives and one query's limits",
        },
        paragraphs: {
          ar: [
            "`@include(if:)` و`@skip(if:)` توجيهان مدمجان يجعلان حقلًا أو شظية شرطية بمتغير منطقي، مفيدان لشاشة توسع قسم الدروس عند الطلب فقط. لكن لا تحوّل استعلامًا واحدًا إلى وحش بكل الشاشات والشروط؛ استعلامات مسماة صغيرة لكل شاشة أوضح في السجلات والتخزين والحماية من الكلفة. القاعدة: استعلام لكل حالة استخدام، وشظايا مشتركة للمكونات، ومتغيرات لكل قيمة متغيرة.",
            "تذكّر أن الاستعلام قراءة آمنة بلا آثار جانبية؛ أي تعديل مكانه الطفرات في الدرس التالي، وخلط التعديل في استعلام يكسر التخزين وإعادة المحاولة وتوقعات العملاء. الانضباط هنا عقد اجتماعي بين فرق الواجهة والخادم يحرسه المخطط جزئيًا وتحرسه المراجعة كليًا.",
          ],
          en: [
            "`@include(if:)` and `@skip(if:)` are built-in directives making a field or fragment conditional on a boolean variable, useful for a screen expanding its lessons section on demand. But do not turn one query into a monster of all screens and conditions; small named queries per screen are clearer in logs, caching, and cost protection. The rule: one query per use case, shared fragments for components, variables for every changing value.",
            "Remember a query is a safe read without side effects; any change belongs to mutations next lesson, and mixing writes into queries breaks caching, retries, and client expectations. Discipline here is a social contract between frontend and backend teams, guarded partly by the schema and wholly by review.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "query CourseScreen($slug: String!, $withLessons: Boolean!) {\n  course(slug: $slug) {\n    title\n    lessons @include(if: $withLessons) {\n      title\n      durationMinutes\n    }\n  }\n}",
          explanation: {
            ar: "قسم الدروس شرطي بمتغير منطقي، فلا يدفع العميل كلفته إلا عند الحاجة.",
            en: "The lessons section is conditional on a boolean variable, so clients pay its cost only when needed.",
          },
          expectedOutput:
            "# $withLessons=false -> { data: { course: { title } } }\n# $withLessons=true  -> تضاف lessons بعناوينها ومددها",
        },
      },
      {
        title: {
          ar: "جدول قرار: أي أداة استعلام لأي حاجة؟",
          en: "Decision table: which query tool for which need?",
        },
        paragraphs: {
          ar: ["لكل تكرار أو تصادم أو شرط أداة واحدة واضحة في لغة الاستعلام."],
          en: [
            "For each repetition, collision, or condition there is one clear tool in the query language.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة استعلام لأي حاجة؟",
            en: "Decision table: which query tool for which need?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال", "احذر"],
            en: ["Need", "Tool", "Example", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "الحقل نفسه بوسائط مختلفة",
                "اسم مستعار",
                "`a: course(...)` و`b: course(...)`",
                "أسماء مستعارة واصفة لا `x1`",
              ],
              cellsEn: [
                "Same field, different arguments",
                "Alias",
                "`a: course(...)`, `b: course(...)`",
                "Descriptive aliases, not `x1`",
              ],
            },
            {
              cellsAr: [
                "مجموعة حقول مكررة",
                "شظية",
                "`...CourseCard`",
                "شظية على النوع الصحيح فقط",
              ],
              cellsEn: [
                "Repeated field set",
                "Fragment",
                "`...CourseCard`",
                "Fragment on the correct type only",
              ],
            },
            {
              cellsAr: [
                "قيمة تتغير كل طلب",
                "متغير",
                "`$slug: String!`",
                "لا دمج نصي لقيم المستخدم",
              ],
              cellsEn: [
                "Value changing per request",
                "Variable",
                "`$slug: String!`",
                "No textual interpolation of user values",
              ],
            },
            {
              cellsAr: [
                "قسم يظهر أحيانًا",
                "توجيه شرطي",
                "`@include(if: $flag)`",
                "لا وحش شروط لكل الشاشات",
              ],
              cellsEn: [
                "Section sometimes shown",
                "Conditional directive",
                "`@include(if: $flag)`",
                "No condition monster for all screens",
              ],
            },
            {
              cellsAr: [
                "حقول بحسب النوع الفعلي",
                "شظية مضمّنة",
                "`... on Course`",
                "اطلب `__typename` للتمييز",
              ],
              cellsEn: [
                "Fields by actual type",
                "Inline fragment",
                "`... on Course`",
                "Request `__typename` to distinguish",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "دمج قيم المستخدم في نص الاستعلام",
          en: "Interpolating user values into query text",
        },
        body: {
          ar: "بناء الاستعلام بسلاسل قالبية يفتح باب حقن وكسر نحو وتخزين. المتغيرات المعلنة الأنواع هي الطريق الوحيد لقيم الطلب.",
          en: "Building queries with template strings opens injection, syntax breakage, and cache pollution. Typed declared variables are the only path for request values.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "شظية عملاقة لكل شيء",
          en: "A giant fragment for everything",
        },
        body: {
          ar: "شظية تحمل كل حقول النوع تعيد الإفراط في الجلب من باب إعادة الاستعمال. الشظية بحجم مكونها الذي يعرضها فعلًا.",
          en: "A fragment carrying every field of the type reintroduces over-fetching through reuse. A fragment should be sized to the component actually displaying it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استعلام بلا اسم في الإنتاج",
          en: "Unnamed queries in production",
        },
        body: {
          ar: "الاسم يظهر في السجلات وقياسات الأداء والاستعلامات المحفوظة، فيعرف الفريق أي شاشة بطيئة. سمِّ كل عملية إنتاجية.",
          en: "The name appears in logs, performance metrics, and persisted queries, so the team knows which screen is slow. Name every production operation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "استعلام مقارنة بثلاث دورات",
          en: "A three-course comparison query",
        },
        prompt: {
          ar: "اكتب استعلامًا مسمى يعرض بطاقات ثلاث دورات بأسماء مستعارة واصفة وشظية بطاقة واحدة، مع متغيرات للمعرّفات الثلاثة بدل قيم مدمجة.",
          en: "Write a named query showing three course cards with descriptive aliases and one card fragment, using variables for the three slugs instead of embedded values.",
        },
        requirements: {
          ar: [
            "شظية بطاقة على `Course` منشورة ثلاث مرات.",
            "ثلاثة متغيرات معلنة الأنواع.",
            "أسماء مستعارة واصفة في الرد.",
          ],
          en: [
            "Card fragment on `Course` spread three times.",
            "Three typed declared variables.",
            "Descriptive aliases in the response.",
          ],
        },
        hint: {
          ar: "الشظية تختصر الحقول، والاسم المستعار يميز المواضع، والمتغير يحمل القيمة.",
          en: "Fragment shortens fields, alias distinguishes positions, variable carries the value.",
        },
        solution: {
          language: "graphql",
          code: "fragment CourseCard on Course {\n  title\n  level\n  lessonsCount\n}\n\nquery CompareThree($a: String!, $b: String!, $c: String!) {\n  first: course(slug: $a) { ...CourseCard }\n  second: course(slug: $b) { ...CourseCard }\n  third: course(slug: $c) { ...CourseCard }\n}",
          explanation: {
            ar: "ثلاث بطاقات بلا تكرار حقول وبلا قيم مدمجة في النص.",
            en: "Three cards with no field repetition and no values embedded in text.",
          },
        },
      },
      {
        title: {
          ar: "قسم شرطي في شاشة دورة",
          en: "Conditional section in a course screen",
        },
        prompt: {
          ar: "اكتب استعلام شاشة دورة يطلب العنوان والمستوى دائمًا، وقائمة الدروس بعناوينها فقط حين يكون متغير منطقي صحيحًا، واذكر شكل الرد في الحالتين.",
          en: "Write a course-screen query always requesting title and level, and the lesson list with titles only when a boolean variable is true; state the response shape in both cases.",
        },
        requirements: {
          ar: [
            "متغيرا `slug` وعلَم منطقي معلنا الأنواع.",
            "`@include` على حقل الدروس أو شظيتها.",
            "شكلا رد موصوفان للحالتين.",
          ],
          en: [
            "Typed `slug` and boolean flag variables.",
            "`@include` on the lessons field or its fragment.",
            "Both response shapes described.",
          ],
        },
        hint: {
          ar: "التوجيه يلحق بالحقل قبل أقواس حقوله الفرعية.",
          en: "The directive attaches to the field before its subfield braces.",
        },
        solution: {
          language: "graphql",
          code: "query CourseScreen($slug: String!, $withLessons: Boolean!) {\n  course(slug: $slug) {\n    title\n    level\n    lessons @include(if: $withLessons) { title }\n  }\n}\n# false: { data: { course: { title, level } } }\n# true:  { data: { course: { title, level, lessons: [{ title }] } } }",
          explanation: {
            ar: "حقل شرطي واحد يخدم حالتي الشاشة بنص استعلام ثابت واحد.",
            en: "One conditional field serves both screen states with one fixed query text.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاستعلام شجرة حقول: كائنات بأقواس وقياسات أوراق، والتحقق يرفض الخاطئ مبكرًا.",
      "الاسم المستعار يطلب الحقل نفسه مرتين، والشظية تعيد استعمال مجموعة حقول بأمان نوعي.",
      "المتغيرات تفصل القيم عن النص أمانًا وتخزينًا ووضوح أنواع.",
      "`@include` و`@skip` لطلب شرطي بلا وحش استعلامات.",
      "سمِّ عمليات الإنتاج واجعل كل استعلام لحالة استخدام واحدة.",
    ],
    takeawaysEn: [
      "A query is a field tree: objects with braces, scalars as leaves; validation rejects errors early.",
      "Aliases request the same field twice; fragments reuse field sets with type safety.",
      "Variables separate values from text for safety, caching, and type clarity.",
      "`@include` and `@skip` for conditional requests without query monsters.",
      "Name production operations and keep each query to one use case.",
    ],
    glossary: [
      {
        term: "Alias",
        definition: {
          ar: "اسم مستعار يعيد تسمية الحقل في الرد لطلب الحقل نفسه مرتين.",
          en: "A renamed field in the response, allowing the same field twice.",
        },
      },
      {
        term: "Fragment",
        definition: {
          ar: "مجموعة حقول مسماة على نوع تُنشر حيث يظهر النوع.",
          en: "A named field set on a type, spread wherever that type appears.",
        },
      },
      {
        term: "Variable",
        definition: {
          ar: "قيمة معلنة النوع تسافر منفصلة عن نص الاستعلام الثابت.",
          en: "A typed value traveling separately from fixed query text.",
        },
      },
      {
        term: "Directive",
        definition: {
          ar: "تعليمة مثل `@include` تعدّل تنفيذ حقل أو شظية شرطيًا.",
          en: "An instruction like `@include` conditionally modifying field or fragment execution.",
        },
      },
      {
        term: "Inline Fragment",
        definition: {
          ar: "شظية `... on Type` تختار حقولًا بحسب النوع الفعلي.",
          en: "A `... on Type` fragment selecting fields by actual type.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// queries-demo.js — نص ثابت ومتغيرات منفصلة\nconst queryText = 'query CourseBySlug($slug: String!) { course(slug: $slug) { title level } }';\nfor (const slug of ['graphql', 'rest-openapi']) {\n  const payload = { query: queryText, variables: { slug } };\n  console.log(JSON.stringify(payload));\n}\nconsole.log('query text unchanged for both requests');",
    quiz: [
      {
        questionAr:
          "تريد دورتين بمعرّفين مختلفين في طلب واحد دون تصادم اسم `course` في الرد. الأداة؟",
        questionEn:
          "You want two courses by different slugs in one request without `course` name collision. Tool?",
        optionsAr: [
          "شظية مضمّنة",
          "توجيه `@skip`",
          "أسماء مستعارة مثل `a: course(...)` و`b: course(...)`",
          "متغير منطقي",
        ],
        optionsEn: [
          "Inline fragment",
          "`@skip` directive",
          "Aliases such as `a: course(...)` and `b: course(...)`",
          "Boolean variable",
        ],
        answer: 2,
        explanationAr:
          "الاسم المستعار يعيد تسمية موضع الحقل في الرد فيزول التصادم.",
        explanationEn:
          "Aliases rename field positions in the response, removing collision.",
      },
      {
        questionAr:
          "لماذا المتغيرات أفضل من دمج قيمة المستخدم في نص الاستعلام؟",
        questionEn:
          "Why are variables better than interpolating user values into query text?",
        optionsAr: [
          "لأنها تختصر النص دائمًا",
          "لأنها تلغي التحقق من الأنواع",
          "لأنها تجعل الاستعلام أطول",
          "أمان من الحقن ونص ثابت قابل للتخزين وأنواع معلنة يتحقق منها الخادم",
        ],
        optionsEn: [
          "They always shorten text",
          "They remove type validation",
          "They make the query longer",
          "Injection safety, fixed cacheable text, and declared server-validated types",
        ],
        answer: 3,
        explanationAr: "ثلاثة مكاسب معًا: أمان وإعادة استعمال ووضوح أنواع.",
        explanationEn: "Three gains together: safety, reuse, and type clarity.",
      },
      {
        questionAr: "مكون بطاقة يعرض حقولًا ثابتة في صفحات كثيرة. النمط الأنضج؟",
        questionEn:
          "A card component displays fixed fields on many pages. Mature pattern?",
        optionsAr: [
          "شظية بجانب المكون تنشرها الصفحات في استعلاماتها",
          "نسخ الحقول في كل صفحة يدويًا",
          "طلب كل حقول النوع احتياطًا",
          "استعلام منفصل لكل بطاقة",
        ],
        optionsEn: [
          "A fragment beside the component, spread by pages into their queries",
          "Copy fields manually into every page",
          "Request every field of the type just in case",
          "A separate query per card",
        ],
        answer: 0,
        explanationAr:
          "المكون يعلن بياناته شظية فتتغير معه وتركّب الصفحة استعلامها منها.",
        explanationEn:
          "The component declares its data as a fragment changing with it; pages compose queries from fragments.",
      },
      {
        questionAr: "قسم دروس يظهر عند توسعة المستخدم فقط. الأداة الدقيقة؟",
        questionEn:
          "A lessons section appears only when the user expands it. Precise tool?",
        optionsAr: [
          "`@include(if: $withLessons)` بمتغير منطقي",
          "اسم مستعار ثانٍ للحقل",
          "شظية على نوع آخر",
          "حذف الحقل من المخطط",
        ],
        optionsEn: [
          "`@include(if: $withLessons)` with a boolean variable",
          "A second alias for the field",
          "A fragment on another type",
          "Removing the field from the schema",
        ],
        answer: 0,
        explanationAr: "التوجيه الشرطي يجعل الحقل حاضرًا بحسب علَم الطلب.",
        explanationEn:
          "The conditional directive makes the field present per request flag.",
      },
    ],
  },
  {
    slug: "mutations-input-types",
    titleAr:
      "الطفرات وأنواع الإدخال (`Mutations` و`Input Types`): الكتابة بعقد واضح",
    titleEn: "Mutations and input types: writing with a clear contract",
    summaryAr:
      "الطفرة (`Mutation`) عملية كتابة في `GraphQL`: إنشاء وتعديل وحذف، بحقول جذرية مسماة بأفعال واضحة، وأنواع إدخال (`Input Types`) تجمّع وسائط الإنشاء في كائن واحد قابل للتطور، وحمولات رد (`Payloads`) تعيد الكيان المعدّل وأخطاء أعمال متوقعة. ستكتب طفرة تسجيل في دورة كاملة، وتفهم تنفيذ الطفرات تسلسليًا، ولماذا لا تعديل داخل استعلام قراءة أبدًا.",
    summaryEn:
      "A mutation is GraphQL's write operation: create, update, delete, with root fields named by clear verbs, input types grouping creation arguments into one evolvable object, and payloads returning the changed entity plus expected business errors. You will write a complete course-enrollment mutation, understand serial mutation execution, and why writes never belong inside a read query.",
    duration: "105 دقيقة",
    source: "https://graphql.org/learn/mutations/",
    prerequisitesAr: [
      "إتمام درس الاستعلامات والمتغيرات والشظايا.",
      "فهم الفرق بين قراءة آمنة وكتابة مغيرّة للحالة.",
    ],
    prerequisitesEn: [
      "The queries lesson: variables and fragments.",
      "Understanding safe reads versus state-changing writes.",
    ],
    objectivesAr: [
      "كتابة طفرة بمتغيرات وحقول رد تختارها كما في الاستعلام.",
      "تصميم نوع إدخال (`Input`) لوسائط إنشاء قابلة للتطور.",
      "تسمية طفرات بأفعال وصفية وحمولات رد واضحة.",
      "شرح التنفيذ التسلسلي لحقول الطفرة الجذرية وأثره.",
      "التمييز بين خطأ أعمال متوقع في الحمولة وخطأ تنفيذ في `errors`.",
    ],
    objectivesEn: [
      "Write a mutation with variables and response fields chosen as in a query.",
      "Design an input type for evolvable creation arguments.",
      "Name mutations with descriptive verbs and clear payloads.",
      "Explain serial execution of root mutation fields and its effect.",
      "Distinguish expected business errors in the payload from execution errors in `errors`.",
    ],
    explanationAr: [
      "في `GraphQL` القراءة `Query` والكتابة `Mutation`، والفصل ليس تجميليًا: الاستعلام آمن قابل لإعادة المحاولة والتخزين، والطفرة مغيرّة للحالة لا تُعاد تلقائيًا ولا تُخزن. حقول الطفرة الجذرية أفعال مسماة بلغة المنتج: `enrollInCourse` و`cancelEnrollment` و`publishCourse`، كل منها عملية أعمال كاملة لا عملية جدول خام مثل `insertRow`. العميل بعد الطفرة يطلب حقول الكيان المعدّل في الرد نفسه، فيحدّث واجهته دون طلب قراءة إضافي.",
      "أنواع الإدخال (`Input Types`) كائنات وسائط فقط: `EnrollInput { courseSlug, couponCode }` تجمّع مدخلات العملية في كائن واحد، فإضافة حقل اختياري جديد لاحقًا لا تكسر توقيع الحقل ولا عملاءه. لاحظ أنها منفصلة عن أنواع الإخراج: نوع `Course` للقراءة لا يصلح إدخالًا لأن حقوله محسوبة وعلاقاته كائنات. هذا الفصل يحرر كل اتجاه ليتطور بحسب حاجته، وهو خطأ شائع عند المبتدئين محاولة إعادة استعمال نوع الإخراج إدخالًا.",
      "حمولة الرد (`Payload`) نوع يعيد نتيجة العملية: الكيان المعدّل، وربما أخطاء أعمال متوقعة مثل «الدورة ممتلئة» بوصفها بيانات يعالجها العميل بهدوء، بينما أخطاء التنفيذ غير المتوقعة تذهب إلى مفتاح `errors` القياسي. وحقول الطفرة الجذرية المتعددة في عملية واحدة تنفذ **تسلسليًا** (`Serially`) بترتيب كتابتها، بخلاف حقول الاستعلام التي قد تتوازى، لأن الكتابات قد يعتمد بعضها على بعض. صمّم كل طفرة عملية أعمال ذرية واحدة قدر الإمكان، واجعل تكرارها آمنًا حيث يمكن بمفاتيح عدم تكرار عند الحاجة.",
    ],
    explanationEn: [
      "In GraphQL reads are queries and writes are mutations, and the split is not cosmetic: a query is safe, retryable, cacheable; a mutation changes state and is neither auto-retried nor cached. Root mutation fields are verbs in product language: `enrollInCourse`, `cancelEnrollment`, `publishCourse`—each a complete business operation, not a raw table operation like `insertRow`. After the mutation the client requests fields of the changed entity in the same response, updating its UI without an extra read.",
      "Input types are argument-only objects: `EnrollInput { courseSlug, couponCode }` groups an operation's inputs into one object, so adding a new optional field later breaks neither the field signature nor its clients. Note they are separate from output types: `Course` for reading does not serve as input because its fields are computed and its relations are objects. This separation frees each direction to evolve by its own needs; reusing an output type as input is a common beginner error.",
      "The payload is a type returning the operation's result: the changed entity, and possibly expected business errors such as 'course full' as data clients handle calmly, while unexpected execution errors go to the standard `errors` key. Multiple root mutation fields in one operation execute **serially** in written order, unlike query fields which may parallelize, because writes may depend on each other. Design each mutation as one atomic business operation where possible, and make repetition safe where needed with idempotency keys.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "طفرة تسجيل واحدة بمتغير إدخال وحقول رد مختارة. لاحظ أن الرد يعيد الكيان الجديد فلا تحتاج قراءة ثانية.",
            "(1) `mutation Enroll` عملية كتابة مسماة، والاسم يظهر في السجلات. (2) `($input: EnrollInput!)` متغير إدخال إلزامي نوعه كائن وسائط مجمّع. (3) `enrollInCourse(input: $input)` حقل طفرة جذري بفعل وصفي واضح. (4) `enrollment { id status }` حقول رد تختارها من الحمولة كما في أي استعلام. (5) الرد يحمل التسجيل الجديد داخل `data` فيحدّث العميل واجهته فورًا.",
          ],
          en: [
            "One enrollment mutation with an input variable and chosen response fields. Notice the response returns the new entity, so no second read is needed.",
            "(1) `mutation Enroll` is a named write operation; the name appears in logs. (2) `($input: EnrollInput!)` is a required input variable of a grouped argument object type. (3) `enrollInCourse(input: $input)` is a root mutation field with a clear descriptive verb. (4) `enrollment { id status }` are response fields chosen from the payload as in any query. (5) The response carries the new enrollment under `data`, so the client updates its UI immediately.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "mutation Enroll($input: EnrollInput!) {\n  enrollInCourse(input: $input) {\n    enrollment {\n      id\n      status\n    }\n  }\n}",
          explanation: {
            ar: "كتابة واحدة تعيد نتيجتها بالحقول المطلوبة فقط، بلا قراءة لاحقة.",
            en: "One write returns its result with only requested fields, no follow-up read.",
          },
          expectedOutput:
            '# المتغيرات: { "input": { "courseSlug": "graphql" } }\n{\n  "data": {\n    "enrollInCourse": {\n      "enrollment": { "id": "enr_1", "status": "ACTIVE" }\n    }\n  }\n}',
        },
      },
      {
        title: {
          ar: "مخطط طفرة كامل: إدخال وحمولة وأخطاء أعمال",
          en: "Complete mutation schema: input, payload, business errors",
        },
        paragraphs: {
          ar: [
            "عرّف في المخطط نوع الإدخال ونوع الحمولة وحقل الطفرة معًا بوصفها عقد عملية واحدة. أخطاء الأعمال المتوقعة — دورة ممتلئة، تسجيل مكرر، قسيمة منتهية — تعود قائمة في الحمولة بحقول رمز ورسالة وحقل مرتبط، فيعرضها العميل بجانب الحقل المعني. أما عطل قاعدة البيانات أو خطأ برمجي فيذهب إلى `errors` القياسية مع `data` جزئية أو فارغة بحسب موضع الفشل، وهو تمييز سيعمقه درس الأخطاء والتحقق.",
            "اجعل حقول الإدخال الاختيارية الجديدة إضافات آمنة: حقل اختياري جديد لا يكسر عملاء قدامى، بينما حذف حقل أو جعله إلزاميًا كسر عقد. ووثّق كل طفرة بوصف (`Description`) في المخطط يشرح أثرها وصلاحيتها، فالمخطط الموثق يقلل أسئلة الفرق ويغذي أدوات التوثيق تلقائيًا.",
          ],
          en: [
            "Define input type, payload type, and mutation field together in the schema as one operation contract. Expected business errors—course full, duplicate enrollment, expired coupon—return as a list in the payload with code, message, and related field, so clients display them beside the relevant field. A database outage or programming error goes to standard `errors` with partial or null `data` depending on failure position, a distinction the errors lesson will deepen.",
            "Make new optional input fields safe additions: a new optional field breaks no old clients, while removing a field or making it required breaks the contract. Document each mutation with a schema description explaining its effect and required permission; a documented schema reduces team questions and feeds documentation tools automatically.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            "input EnrollInput {\n  courseSlug: String!\n  couponCode: String\n}\n\ntype Enrollment {\n  id: ID!\n  status: String!\n}\n\ntype UserError {\n  code: String!\n  message: String!\n  field: String\n}\n\ntype EnrollPayload {\n  enrollment: Enrollment\n  userErrors: [UserError!]!\n}\n\ntype Mutation {\n  enrollInCourse(input: EnrollInput!): EnrollPayload!\n}",
          explanation: {
            ar: "إدخال وحمولة وأخطاء أعمال في عقد واحد قابل للتطور والتوثيق.",
            en: "Input, payload, and business errors in one evolvable, documentable contract.",
          },
          expectedOutput:
            "# عقد طفرة كامل: إدخال مجمّع وحمولة\n# بأخطاء أعمال متوقعة بوصفها بيانات",
        },
      },
      {
        title: {
          ar: "تسلسلية الطفرات وعدم التكرار",
          en: "Serial mutations and idempotency",
        },
        paragraphs: {
          ar: [
            "حين تحمل عملية طفرة حقلين جذريين — إنشاء دورة ثم نشرها — ينفذهما الخادم بالترتيب المكتوب واحدًا بعد آخر، فلا يسبق النشر الإنشاء. هذا ضمان لغة لا عادة إطار. لكن الأفضل غالبًا طفرة أعمال واحدة ذرية لكل نية مستخدم، حتى لا يترك فشل الثاني حالة نصف منجزة يعالجها العميل. وإن كانت الطفرة مالية أو تسجيلية قد تتكرر بنقرتين أو إعادة شبكية، أضف مفتاح عدم تكرار (`Idempotency Key`) في الإدخال يعيد النتيجة الأولى عند التكرار بدل تنفيذ ثانٍ.",
            "لا تضع تعديلًا داخل استعلام قراءة بحجة الاختصار؛ ستكسر التخزين وإعادة المحاولة الآمنة وتوقعات كل أداة. الفصل بين القراءة والكتابة في `GraphQL` عقد تشغيلي قبل أن يكون تنظيم شيفرة.",
          ],
          en: [
            "When a mutation operation carries two root fields—create a course then publish it—the server executes them in written order one after another, so publishing never precedes creation. This is a language guarantee, not framework habit. Still, one atomic business mutation per user intent is usually better, so a second failure leaves no half-done state for clients to handle. If the mutation is financial or enrollment-like and may repeat by double-click or network retry, add an idempotency key to the input returning the first result on repetition instead of executing twice.",
            "Never hide a write inside a read query for shortcut's sake; you will break caching, safe retries, and every tool's expectations. The read/write split in GraphQL is an operational contract before it is code organization.",
          ],
        },
        code: {
          language: "graphql",
          snippet:
            'mutation CreateAndPublish($input: CreateCourseInput!) {\n  created: createCourse(input: $input) {\n    course { id slug }\n  }\n  published: publishCourse(slug: "graphql") {\n    course { id status }\n  }\n}',
          explanation: {
            ar: "حقلا طفرة جذريان ينفذان تسلسليًا بترتيب كتابتهما ضمانًا لغويًا.",
            en: "Two root mutation fields execute serially in written order as a language guarantee.",
          },
          expectedOutput:
            "# ينفذ created أولًا ثم published تسلسليًا\n# بترتيب الكتابة، لا بالتوازي",
        },
      },
      {
        title: {
          ar: "جدول قرار: تصميم طفرة سليمة",
          en: "Decision table: designing a sound mutation",
        },
        paragraphs: {
          ar: ["كل قرار في الطفرة يخدم تطور العقد ووضوح النتيجة للعميل."],
          en: [
            "Every mutation decision serves contract evolution and result clarity for clients.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: تصميم طفرة سليمة",
            en: "Decision table: designing a sound mutation",
          },
          headers: {
            ar: ["القرار", "الاختيار السليم", "لماذا", "احذر"],
            en: ["Decision", "Sound choice", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "اسم الحقل",
                "فعل أعمال وصفي",
                "نية واضحة في السجلات والتوثيق",
                "`updateRow` و`doAction` غامضان",
              ],
              cellsEn: [
                "Field name",
                "Descriptive business verb",
                "Clear intent in logs and docs",
                "`updateRow`, `doAction` are vague",
              ],
            },
            {
              cellsAr: [
                "وسائط كثيرة",
                "نوع إدخال مجمّع",
                "إضافة اختيارية لا تكسر العقد",
                "وسائط مبعثرة تتكاثر",
              ],
              cellsEn: [
                "Many arguments",
                "Grouped input type",
                "Optional additions do not break contract",
                "Scattered multiplying arguments",
              ],
            },
            {
              cellsAr: [
                "خطأ متوقع",
                "في حمولة الرد بيانات",
                "العميل يعرضه بجانب الحقل",
                "خلطه بأعطال التنفيذ",
              ],
              cellsEn: [
                "Expected error",
                "As payload data",
                "Client shows it beside the field",
                "Mixing it with execution faults",
              ],
            },
            {
              cellsAr: [
                "نتيجة العملية",
                "الكيان المعدّل بحقول مختارة",
                "لا قراءة لاحقة لتحديث الواجهة",
                "رد فارغ يجبر طلبًا ثانيًا",
              ],
              cellsEn: [
                "Operation result",
                "Changed entity, chosen fields",
                "No follow-up read to update UI",
                "Empty response forces a second request",
              ],
            },
            {
              cellsAr: [
                "تكرار محتمل",
                "مفتاح عدم تكرار",
                "نقرتان لا تصنعان تسجيلين",
                "إعادة شبكية تنفذ مرتين",
              ],
              cellsEn: [
                "Possible repetition",
                "Idempotency key",
                "Double-click makes no double enrollment",
                "Network retry executes twice",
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
          ar: "طفرة بلا حقول رد مفيدة",
          en: "Mutation without useful response fields",
        },
        body: {
          ar: "رد يحمل `success: true` فقط يجبر العميل على قراءة ثانية ليعرف الحالة الجديدة. أعد الكيان المعدّل ودع العميل يختار حقوله.",
          en: "A response carrying only `success: true` forces a second read to learn new state. Return the changed entity and let clients choose fields.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إعادة استعمال نوع الإخراج إدخالًا",
          en: "Reusing output type as input",
        },
        body: {
          ar: "نوع `Course` فيه حقول محسوبة وعلاقات لا يملكها العميل عند الإنشاء. نوع إدخال منفصل بحقول يملكها العميل فعلًا.",
          en: "`Course` has computed fields and relations clients do not own at creation. A separate input type holds fields clients truly own.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "طفرة بلا فحص صلاحية",
          en: "Mutation without permission check",
        },
        body: {
          ar: "إخفاء زر في الواجهة ليس حماية؛ كل طفرة تتحقق من هوية المنفذ وصلاحيته على الخادم قبل أي كتابة.",
          en: "Hiding a UI button is not protection; every mutation verifies actor identity and permission server-side before any write.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "طفرة نشر دورة بحمولة",
          en: "Publish-course mutation with payload",
        },
        prompt: {
          ar: "صمّم مخطط طفرة `publishCourse` بإدخال يحمل `slug` وحمولة تعيد الدورة وأخطاء أعمال، واكتب عملية استدعائها بمتغيرات.",
          en: "Design a `publishCourse` mutation schema with input carrying `slug` and a payload returning the course and business errors; write its invocation with variables.",
        },
        requirements: {
          ar: [
            "نوعا إدخال وحمولة منفصلان.",
            "حقل طفرة بفعل وصفي.",
            "استدعاء بمتغيرات وحقول رد مختارة.",
          ],
          en: [
            "Separate input and payload types.",
            "Mutation field with descriptive verb.",
            "Invocation with variables and chosen response fields.",
          ],
        },
        hint: {
          ar: "انسخ نمط طفرة التسجيل وبدّل النية والحمولة.",
          en: "Copy the enrollment pattern, change intent and payload.",
        },
        solution: {
          language: "graphql",
          code: "input PublishCourseInput { slug: String! }\n\ntype PublishCoursePayload {\n  course: Course\n  userErrors: [UserError!]!\n}\n\n# في type Mutation:\n# publishCourse(input: PublishCourseInput!): PublishCoursePayload!\n\nmutation Publish($input: PublishCourseInput!) {\n  publishCourse(input: $input) {\n    course { slug status }\n    userErrors { code message field }\n  }\n}",
          explanation: {
            ar: "عقد نشر كامل: إدخال وحمولة وأخطاء متوقعة واستدعاء بمتغيرات.",
            en: "Complete publish contract: input, payload, expected errors, variable invocation.",
          },
        },
      },
      {
        title: { ar: "تشخيص طفرة مريضة", en: "Diagnose a sick mutation" },
        prompt: {
          ar: "طفرة اسمها `doUpdate(id, a, b, c, d)` تعيد `Boolean` فقط وتنفذ كتابة داخل استعلام قراءة آخر في المنتج نفسه. عدّد العيوب وأعد تصميمها طفرة أعمال واحدة.",
          en: "A mutation named `doUpdate(id, a, b, c, d)` returns only `Boolean`, and elsewhere a write hides inside a read query. List the flaws and redesign it as one business mutation.",
        },
        requirements: {
          ar: [
            "ثلاثة عيوب على الأقل مسماة.",
            "اسم فعل ونوع إدخال وحمولة كيان.",
            "إخراج الكتابة من الاستعلام إلى طفرة.",
          ],
          en: [
            "At least three named flaws.",
            "Verb name, input type, entity payload.",
            "Moving the write from query to mutation.",
          ],
        },
        hint: {
          ar: "اسأل: ما النية؟ ما المدخلات؟ ما النتيجة التي يحتاجها العميل؟",
          en: "Ask: what intent? What inputs? What result does the client need?",
        },
        solution: {
          language: "graphql",
          code: "# العيوب: اسم غامض، وسائط مبعثرة، رد Boolean يجبر قراءة ثانية،\n# وكتابة مخفية في استعلام تكسر الأمان والتخزين.\ninput UpdateCourseTitleInput {\n  slug: String!\n  title: String!\n}\n\ntype UpdateCourseTitlePayload {\n  course: Course\n  userErrors: [UserError!]!\n}\n\n# updateCourseTitle(input: UpdateCourseTitleInput!): UpdateCourseTitlePayload!",
          explanation: {
            ar: "نية مسماة وإدخال مجمّع وحمولة كيان، وكتابة في طفرة لا في استعلام.",
            en: "Named intent, grouped input, entity payload, write in a mutation not a query.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القراءة استعلام آمن والكتابة طفرة مغيرّة؛ الفصل عقد تشغيلي.",
      "حقول الطفرة أفعال أعمال وصفية لا عمليات جداول خام.",
      "نوع الإدخال يجمّع الوسائط فيتطور العقد بإضافات اختيارية آمنة.",
      "الحمولة تعيد الكيان المعدّل وأخطاء الأعمال المتوقعة بيانات.",
      "حقول الطفرة الجذرية تنفذ تسلسليًا بترتيب كتابتها.",
    ],
    takeawaysEn: [
      "Reads are safe queries, writes are changing mutations; the split is an operational contract.",
      "Mutation fields are descriptive business verbs, not raw table operations.",
      "Input types group arguments so the contract evolves by safe optional additions.",
      "Payloads return the changed entity and expected business errors as data.",
      "Root mutation fields execute serially in written order.",
    ],
    glossary: [
      {
        term: "Mutation",
        definition: {
          ar: "عملية كتابة مغيرّة للحالة بحقول جذرية أفعال وصفية.",
          en: "A state-changing write operation with descriptive verb root fields.",
        },
      },
      {
        term: "Input Type",
        definition: {
          ar: "نوع كائن وسائط فقط يجمّع مدخلات عملية قابلة للتطور.",
          en: "An argument-only object type grouping an evolvable operation's inputs.",
        },
      },
      {
        term: "Payload",
        definition: {
          ar: "نوع رد الطفرة: الكيان المعدّل وأخطاء أعمال متوقعة.",
          en: "Mutation response type: changed entity plus expected business errors.",
        },
      },
      {
        term: "User Error",
        definition: {
          ar: "خطأ أعمال متوقع يعود بيانات في الحمولة لا عطل تنفيذ.",
          en: "Expected business error returned as payload data, not execution fault.",
        },
      },
      {
        term: "Idempotency Key",
        definition: {
          ar: "مفتاح يجعل تكرار الطلب يعيد النتيجة الأولى بلا تنفيذ ثانٍ.",
          en: "A key making request repetition return the first result without re-executing.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// mutations-demo.js — تسلسلية الطفرات وعدم التكرار\nconst seen = new Map();\nfunction enroll(key, slug) {\n  if (seen.has(key)) return seen.get(key) + ' (replayed)';\n  const result = 'enrolled in ' + slug;\n  seen.set(key, result);\n  return result;\n}\nconsole.log(enroll('req-1', 'graphql'));\nconsole.log(enroll('req-1', 'graphql'));\nconsole.log(enroll('req-2', 'rest-openapi'));",
    quiz: [
      {
        questionAr: "لماذا لا تضع كتابة داخل استعلام قراءة؟",
        questionEn: "Why never hide a write inside a read query?",
        optionsAr: [
          "لأن الاستعلام أقصر نصًا",
          "لأنها تكسر أمان إعادة المحاولة والتخزين وتوقعات الأدوات",
          "لأن الطفرات أسرع دائمًا",
          "لأن المخطط يمنع الحقول المتداخلة",
        ],
        optionsEn: [
          "Queries are shorter text",
          "It breaks safe retries, caching, and tool expectations",
          "Mutations are always faster",
          "Schema forbids nested fields",
        ],
        answer: 1,
        explanationAr:
          "القراءة آمنة قابلة للإعادة والتخزين؛ الكتابة المخفية تفسد العقدين.",
        explanationEn:
          "Reads are safe, retryable, cacheable; hidden writes corrupt both contracts.",
      },
      {
        questionAr: "عملية طفرة فيها إنشاء ثم نشر. ترتيب التنفيذ المضمون؟",
        questionEn:
          "A mutation operation creates then publishes. Guaranteed execution order?",
        optionsAr: [
          "بالتوازي دائمًا",
          "الأقصر أولًا",
          "تسلسليًا بترتيب الكتابة",
          "بحسب حجم الرد",
        ],
        optionsEn: [
          "Always parallel",
          "Shortest first",
          "Serially in written order",
          "By response size",
        ],
        answer: 2,
        explanationAr: "حقول الطفرة الجذرية تسلسلية ضمانًا لغويًا.",
        explanationEn:
          "Root mutation fields are serial as a language guarantee.",
      },
      {
        questionAr:
          "«الدورة ممتلئة» عند التسجيل. أين يعود هذا الخطأ تصميمًا سليمًا؟",
        questionEn:
          "'Course full' on enrollment. Where does this error return in sound design?",
        optionsAr: [
          "في سجلات الخادم فقط",
          "رمز حالة `HTTP` وحده بلا جسم",
          "يُبتلع ويعود نجاحًا",
          "بيانات أخطاء أعمال في حمولة الطفرة يعرضها العميل",
        ],
        optionsEn: [
          "Only in server logs",
          "HTTP status alone without body",
          "Swallowed, returning success",
          "Business-error data in the mutation payload for clients to display",
        ],
        answer: 3,
        explanationAr:
          "المتوقع من الأعمال بيانات حمولة؛ غير المتوقع أعطال تنفيذ في `errors`.",
        explanationEn:
          "Expected business outcomes are payload data; unexpected faults are execution errors.",
      },
      {
        questionAr: "لماذا نوع إدخال منفصل عن نوع الإخراج؟",
        questionEn: "Why a separate input type from the output type?",
        optionsAr: [
          "لأن الإخراج فيه حقول محسوبة وعلاقات لا يملكها العميل عند الإنشاء، ولكل اتجاه تطوره",
          "لأن المخطط يمنع إعادة الأسماء",
          "لأنه أسرع في الشبكة",
          "لإخفاء الحقول عن العميل",
        ],
        optionsEn: [
          "Output has computed fields and relations clients do not own at creation, and each direction evolves separately",
          "Schema forbids name reuse",
          "It is faster on the network",
          "To hide fields from clients",
        ],
        answer: 0,
        explanationAr:
          "فصل الاتجاهين يحرر الإنشاء والقراءة ليتطورا بحسب حاجتيهما.",
        explanationEn:
          "Separating directions frees creation and reading to evolve by their own needs.",
      },
    ],
  },
  {
    slug: "resolvers-context-execution",
    titleAr:
      "المحللات والسياق (`Resolvers` و`Context`): كيف ينفذ الخادم الاستعلام",
    titleEn: "Resolvers and context: how the server executes a query",
    summaryAr:
      "المحلل (`Resolver`) دالة تنتج قيمة حقل واحد، والتنفيذ (`Execution`) مشي على شجرة الاستعلام حقلًا حقلًا، والسياق (`Context`) كائن لكل طلب يحمل الهوية ومصادر البيانات. ستكتب محللات خادم كاملة بلغة `JavaScript` لمخطط الدورات، وتفهم توقيع المحلل الرباعي (`parent, args, context, info`)، والمحلل الافتراضي، ولماذا السياق لكل طلب لا حالة عالمية مشتركة.",
    summaryEn:
      "A resolver is a function producing one field's value, execution walks the query tree field by field, and context is a per-request object carrying identity and data sources. You will write complete JavaScript server resolvers for the course schema, understand the four-argument resolver signature (`parent, args, context, info`), the default resolver, and why context is per-request, never shared global state.",
    duration: "115 دقيقة",
    source: "https://graphql.org/learn/execution/",
    prerequisitesAr: [
      "إتمام دروس المخطط والاستعلامات والطفرات.",
      "معرفة دوال `JavaScript` غير المتزامنة و`async/await`.",
    ],
    prerequisitesEn: [
      "Schema, queries, and mutations lessons.",
      "JavaScript async functions and `async/await`.",
    ],
    objectivesAr: [
      "كتابة محللات لحقول جذرية وعلاقات متداخلة.",
      "شرح وسائط المحلل الأربعة ومتى تحتاج كلًا منها.",
      "بناء سياق لكل طلب يحمل المستخدم ومصادر البيانات.",
      "الاعتماد على المحلل الافتراضي للحقول البسيطة بوعي.",
      "تتبع تنفيذ استعلام متداخل حقلًا حقلًا حتى الرد.",
    ],
    objectivesEn: [
      "Write resolvers for root fields and nested relations.",
      "Explain the four resolver arguments and when each is needed.",
      "Build per-request context carrying user and data sources.",
      "Rely on the default resolver for simple fields consciously.",
      "Trace nested query execution field by field to the response.",
    ],
    explanationAr: [
      "التنفيذ مشي منظم: الخادم يتحقق من الاستعلام ضد المخطط، ثم يبدأ من الحقول الجذرية، ولكل حقل يستدعي محلله (`Resolver`) فينتج قيمة؛ إن كانت كائنًا نزل إلى حقوله الفرعية المطلوبة، وإن كانت قياسية وضعها في الرد. الحقول غير المطلوبة لا تُنفذ أصلًا، وهذه هي آلية علاج الإفراط في الجلب من جهة الخادم: عملك يتناسب مع ما طُلب. حقول الاستعلام على المستوى نفسه قد تنفذ بالتوازي، وحقول الطفرة الجذرية تسلسليًا كما عرفت.",
      "توقيع المحلل أربعة وسائط: `parent` قيمة الكائن الأب الذي ينتمي إليه الحقل، و`args` وسائط الحقل من الاستعلام، و`context` كائن الطلب المشترك، و`info` بيانات وصفية عن الحقل والاستعلام نادرًا ما تحتاجها. الحقول البسيطة المطابقة لخاصية في الأب لا تحتاج محللًا مكتوبًا؛ المحلل الافتراضي (`Default Resolver`) يقرأ الخاصية بالاسم نفسه. اكتب محللات صريحة حيث يوجد منطق أو ترجمة أو صلاحية، واترك الافتراضي للبسيط، فالمخطط يبقى مقروءًا والشيفرة بلا ضجيج.",
      "السياق (`Context`) يُبنى مرة لكل طلب قبل التنفيذ: هوية المستخدم من رمز المصادقة، واتصالات أو مستودعات البيانات، و`DataLoader`ات الطلب، ومعرّف تتبع للسجلات. كل محلل يقرأ منه بدل متغيرات عالمية، فيبقى طلبان متزامنان معزولين تمامًا. سياق عالمي مشترك يسرّب هوية مستخدم لآخر وذاكرة تخزين بين الطلبات، وهو خطأ أمني وأدائي معًا. قاعدة ذهبية: ما يخص طلبًا يعيش في سياقه ويموت معه.",
    ],
    explanationEn: [
      "Execution is an organized walk: the server validates the query against the schema, starts at root fields, and for each field calls its resolver producing a value; if an object, it descends into requested subfields; if scalar, it places it in the response. Unrequested fields never execute—this is the server-side over-fetching cure mechanism: your work scales with what was asked. Query fields at one level may run in parallel; root mutation fields serially, as you learned.",
      "The resolver signature has four arguments: `parent`, the object value the field belongs to; `args`, the field's arguments from the query; `context`, the shared request object; and `info`, metadata about field and query rarely needed. Simple fields matching a parent property need no written resolver; the default resolver reads the same-named property. Write explicit resolvers where logic, translation, or permission lives; leave the default for the simple, keeping schema readable and code noise-free.",
      "Context is built once per request before execution: user identity from the auth token, data connections or repositories, the request's DataLoaders, and a trace id for logs. Every resolver reads from it instead of globals, so two concurrent requests stay fully isolated. Shared global context leaks one user's identity to another and cache memory across requests—both a security and performance error. Golden rule: what belongs to a request lives in its context and dies with it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أصغر محلل مفيد: حقل جذري يبحث بوسيطه. لاحظ أن حقول الدورة البسيطة ستُقرأ افتراضيًا من الكائن المعاد.",
            "(1) `const resolvers` خريطة محللات بحسب النوع ثم الحقل. (2) `Query:` محللات الحقول الجذرية للقراءة تحت نوع `Query`. (3) `course: (_parent, args)` محلل حقل `course`؛ الأب غير مستعمل فاسمه بشرطة سفلية. (4) `courses.find(...)` بحث بوسيط `slug` القادم من الاستعلام نفسه. (5) `?? null` غياب الدورة يعيد فراغًا معلنًا في المخطط لا استثناءً.",
          ],
          en: [
            "The smallest useful resolver: a root field searching by its argument. Notice simple course fields will be read by default from the returned object.",
            "(1) `const resolvers` is a resolver map by type, then field. (2) `Query:` holds root read-field resolvers under the `Query` type. (3) `course: (_parent, args)` is the `course` field resolver; parent unused, named with underscore. (4) `courses.find(...)` searches by the `slug` argument coming from the query itself. (5) `?? null` returns schema-declared null for absence, not an exception.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const resolvers = {\n  Query: {\n    course: (_parent, args) =>\n      courses.find((c) => c.slug === args.slug) ?? null,\n  },\n};",
          explanation: {
            ar: "محلل واحد لحقل جذري، والحقول البسيطة بعده افتراضية من الكائن.",
            en: "One resolver for a root field; simple fields after it are default from the object.",
          },
          expectedOutput:
            '# استعلام course(slug: "graphql") يستدعي هذا المحلل\n# فيعيد كائن الدورة أو null عند غيابها',
        },
      },
      {
        title: {
          ar: "محللات علاقات وسياق طلب كامل",
          en: "Relation resolvers and complete request context",
        },
        paragraphs: {
          ar: [
            "حقل `instructor` على `Course` محلله يقرأ `parent.instructorId` ويجلب المدرّس من مصدر بيانات في السياق. هكذا تترجم بنيتك الداخلية — مفتاح خارجي — إلى علاقة كائن يراها العميل. وحقل محسوب مثل `lessonsCount` محلله يعدّ أو يقرأ قيمة مخزنة بحسب كلفته. كل محلل مسؤولية واحدة صغيرة قابلة للاختبار منفردة، والتركيب يحدث بمشي التنفيذ لا باستدعاءات يدوية متشابكة بين المحللات.",
            "بناء السياق يحدث في طبقة `HTTP` قبل التنفيذ: تحقق من الرمز، ابنِ المستخدم، أنشئ مستودعات و`DataLoader`ات جديدة لهذا الطلب. المحللات لا تقرأ ترويسات ولا تعرف `HTTP`؛ تقرأ سياقًا نظيفًا، فيسهل اختبارها باستدعاء مباشر وسياق وهمي. هذا الفصل بين نقل `HTTP` ومنطق الحقول هو ما يجعل خادم `GraphQL` قابلًا للاختبار والصيانة.",
          ],
          en: [
            "The `instructor` field on `Course` has a resolver reading `parent.instructorId` and fetching the instructor from a context data source. Thus your internal structure—a foreign key—translates to an object relation clients see. A computed field like `lessonsCount` counts or reads a stored value by cost. Each resolver is one small responsibility testable alone; composition happens by execution walk, not tangled manual calls between resolvers.",
            "Context building happens in the HTTP layer before execution: verify the token, build the user, create fresh repositories and DataLoaders for this request. Resolvers read no headers and know no HTTP; they read clean context, making them easy to test by direct call with fake context. This separation between HTTP transport and field logic makes a GraphQL server testable and maintainable.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const resolvers = {\n  Query: {\n    course: (_p, args, ctx) => ctx.courses.bySlug(args.slug),\n    courses: (_p, args, ctx) => ctx.courses.list(args.level),\n  },\n  Course: {\n    instructor: (course, _args, ctx) =>\n      ctx.instructors.byId(course.instructorId),\n    lessonsCount: (course, _args, ctx) =>\n      ctx.lessons.countByCourse(course.id),\n  },\n};\n\nfunction buildContext(req) {\n  return {\n    user: verifyToken(req.headers.authorization),\n    courses: courseRepository,\n    instructors: instructorRepository,\n    lessons: lessonRepository,\n  };\n}",
          explanation: {
            ar: "محللات صغيرة لكل حقل وسياق طلب نظيف يفصل النقل عن المنطق.",
            en: "Small resolvers per field and clean request context separating transport from logic.",
          },
          expectedOutput:
            "# محللات علاقات تترجم مفاتيح داخلية لكائنات\n# وسياق لكل طلب بهوية ومصادر بيانات",
        },
      },
      {
        title: {
          ar: "تتبع تنفيذ استعلام متداخل",
          en: "Tracing nested query execution",
        },
        paragraphs: {
          ar: [
            "تتبع استعلام دورة ومدرّسها ودروسها: محلل `Query.course` يعيد كائن دورة، ثم بالتوازي محللا `instructor` و`lessons` على الكائن نفسه، ثم حقول كل درس البسيطة افتراضيًا. إن فشل محلل حقل قابل للفراغ عاد `null` لذلك الحقل مع خطأ في `errors` وبقي بقية الرد، وهي مرونة الرد الجزئي (`Partial Response`) التي تميز `GraphQL`: شاشة تعرض الدورة ولو تعطل قسم توصياتها. وإن فشل حقل غير فارغ صعّد الفراغ لأقرب أب قابل له كما في درس المخطط.",
            "هذا التتبع الذهني مهارة تشخيص يومية: بطء استعلام يعني غالبًا محللًا بطيئًا أو محللات كثيرة متكررة، ودرس `N+1` التالي يعالج التكرار. سجّل زمن كل محلل في التطوير لترى أين يذهب الوقت بدل تخمينه.",
          ],
          en: [
            "Trace a course-instructor-lessons query: `Query.course` resolver returns a course object, then `instructor` and `lessons` resolvers run in parallel on it, then each lesson's simple fields resolve by default. If a nullable field's resolver fails, that field returns `null` with an error in `errors` and the rest of the response survives—the partial response flexibility distinguishing GraphQL: a screen shows the course even if its recommendations section fails. If a non-null field fails, null propagates to the nearest nullable parent as in the schema lesson.",
            "This mental trace is a daily diagnostic skill: a slow query usually means one slow resolver or many repeated resolvers, and the next N+1 lesson treats repetition. Log each resolver's time in development to see where time goes instead of guessing.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// تتبع تنفيذ: { course { title instructor { name } lessons { title } } }\nconst trace = [\n  'Query.course -> course object',\n  'Course.title -> default resolver',\n  'Course.instructor -> instructors.byId',\n  'Course.lessons -> lessons.byCourse',\n  'Lesson.title x N -> default resolver',\n];\nfor (const step of trace) console.log(step);",
          explanation: {
            ar: "مشي التنفيذ حقلًا حقلًا من الجذر حتى الأوراق.",
            en: "Execution walk field by field from root to leaves.",
          },
          expectedOutput:
            "Query.course -> course object\nCourse.title -> default resolver\nCourse.instructor -> instructors.byId\nCourse.lessons -> lessons.byCourse\nLesson.title x N -> default resolver",
        },
      },
      {
        title: {
          ar: "جدول قرار: أين يعيش منطق الحقل؟",
          en: "Decision table: where does field logic live?",
        },
        paragraphs: {
          ar: ["مكان المنطق الصحيح يجعل المحللات صغيرة والاختبار سهلًا."],
          en: [
            "Correct logic placement keeps resolvers small and testing easy.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: أين يعيش منطق الحقل؟",
            en: "Decision table: where does field logic live?",
          },
          headers: {
            ar: ["الحاجة", "المكان", "لماذا", "احذر"],
            en: ["Need", "Place", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "حقل مطابق لخاصية",
                "محلل افتراضي",
                "لا شيفرة بلا منطق",
                "محلل صريح ينسخ الخاصية ضجيج",
              ],
              cellsEn: [
                "Field matching a property",
                "Default resolver",
                "No code without logic",
                "Explicit copying resolver is noise",
              ],
            },
            {
              cellsAr: [
                "علاقة بمفتاح خارجي",
                "محلل حقل العلاقة",
                "ترجمة داخلي لخارجي في موضع واحد",
                "تسريب المفتاح نفسه للعميل",
              ],
              cellsEn: [
                "Relation by foreign key",
                "Relation field resolver",
                "Internal-to-external translation in one place",
                "Leaking the key itself to clients",
              ],
            },
            {
              cellsAr: [
                "هوية ومصادر بيانات",
                "سياق الطلب",
                "عزل طلبات واختبار بسياق وهمي",
                "متغيرات عالمية تسرب الهوية",
              ],
              cellsEn: [
                "Identity and data sources",
                "Request context",
                "Request isolation, fake-context tests",
                "Globals leaking identity",
              ],
            },
            {
              cellsAr: [
                "قاعدة أعمال معقدة",
                "خدمة مجال يستدعيها المحلل",
                "المحلل رقيق والمنطق قابل لإعادة الاستعمال",
                "منطق ضخم داخل المحلل نفسه",
              ],
              cellsEn: [
                "Complex business rule",
                "Domain service called by resolver",
                "Thin resolver, reusable logic",
                "Huge logic inside the resolver",
              ],
            },
            {
              cellsAr: [
                "فحص صلاحية حقل",
                "محلل الحقل أو طبقة تفويض",
                "قرار قرب البيانات المحمية",
                "فحص في الواجهة فقط",
              ],
              cellsEn: [
                "Field permission check",
                "Field resolver or auth layer",
                "Decision near protected data",
                "Check only in the UI",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: { ar: "سياق عالمي مشترك", en: "Shared global context" },
        body: {
          ar: "تخزين المستخدم الحالي في متغير عام يسرّبه لطلب متزامن آخر. السياق يبنى لكل طلب ويموت معه بلا استثناء.",
          en: "Storing the current user in a global leaks it to a concurrent request. Context is built per request and dies with it, no exceptions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "محلل ضخم يفعل كل شيء",
          en: "A giant resolver doing everything",
        },
        body: {
          ar: "محلل يجلب ويحسب ويفوّض ويرسل بريدًا يستحيل اختباره. محلل رقيق يستدعي خدمة مجال، وكل مسؤولية في مكانها.",
          en: "A resolver fetching, computing, authorizing, and sending email is untestable. A thin resolver calls a domain service; each responsibility in its place.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "استدعاء محللات من محللات يدويًا",
          en: "Manually calling resolvers from resolvers",
        },
        body: {
          ar: "التركيب مهمة مشي التنفيذ؛ استدعاؤك اليدوي يكرر العمل ويكسر التتبع. أعد كائنًا ودع الحقول الفرعية تُنفذ بطلب العميل.",
          en: "Composition is the execution walk's job; manual calls duplicate work and break tracing. Return an object and let subfields execute per client request.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "محللات قائمة دورات ومدرّس",
          en: "Course-list and instructor resolvers",
        },
        prompt: {
          ar: "اكتب محللي `Query.courses` بتصفية مستوى اختيارية و`Course.instructor`، مع سياق وهمي للاختبار، واشرح دور كل وسيط استعملته.",
          en: "Write `Query.courses` with optional level filter and `Course.instructor` resolvers, with a fake test context; explain each argument you used.",
        },
        requirements: {
          ar: [
            "محللان بتوقيع صحيح وسياق مصادر.",
            "تصفية اختيارية بلا كسر غياب الوسيط.",
            "شرح `parent` و`args` و`context` في مواضعها.",
          ],
          en: [
            "Two resolvers with correct signature and context sources.",
            "Optional filtering without breaking absent argument.",
            "Explain `parent`, `args`, `context` in place.",
          ],
        },
        hint: {
          ar: "الأب في محلل العلاقة هو كائن الدورة نفسه.",
          en: "The parent in a relation resolver is the course object itself.",
        },
        solution: {
          language: "javascript",
          code: "const resolvers = {\n  Query: {\n    // args.level قد يغيب؛ ctx يحمل مصادر الطلب\n    courses: (_parent, args, ctx) =>\n      ctx.courses.list(args.level ?? null),\n  },\n  Course: {\n    // parent هو كائن الدورة؛ مفتاحه الداخلي لا يخرج للعميل\n    instructor: (parent, _args, ctx) =>\n      ctx.instructors.byId(parent.instructorId),\n  },\n};\nconst fakeCtx = {\n  courses: { list: (level) => [{ slug: 'graphql', level }] },\n  instructors: { byId: (id) => ({ id, name: 'Sanad Team' }) },\n};\nconsole.log(resolvers.Query.courses(null, {}, fakeCtx));",
          explanation: {
            ar: "محللان رقيقان بسياق قابل للاستبدال في الاختبار.",
            en: "Two thin resolvers with replaceable context for testing.",
          },
        },
      },
      {
        title: { ar: "تتبع فشل جزئي", en: "Trace a partial failure" },
        prompt: {
          ar: "استعلام يطلب دورة وتوصياتها؛ محلل التوصيات يفشل وحقلها قابل للفراغ، بينما عنوان الدورة غير فارغ وينجح. اكتب شكل الرد المتوقع وفسّر لماذا لا تسقط الشاشة كلها.",
          en: "A query requests a course and its recommendations; the recommendations resolver fails and its field is nullable, while course title is non-null and succeeds. Write the expected response shape and explain why the whole screen does not fall.",
        },
        requirements: {
          ar: [
            "رد فيه `data` جزئية و`errors` بمسار الحقل.",
            "تفسير الرد الجزئي وأثر قابلية الفراغ.",
            "ذكر ما كان سيحدث لو التوصيات غير فارغة.",
          ],
          en: [
            "Response with partial `data` and `errors` with field path.",
            "Explain partial response and nullability effect.",
            "State what if recommendations were non-null.",
          ],
        },
        hint: {
          ar: "الفراغ يقف عند الحقل القابل له ويُسجل خطؤه بمساره.",
          en: "Null stops at the nullable field; its error records with path.",
        },
        solution: {
          language: "json",
          code: '{\n  "data": {\n    "course": {\n      "title": "Building GraphQL APIs",\n      "recommendations": null\n    }\n  },\n  "errors": [\n    { "message": "recommendations unavailable",\n      "path": ["course", "recommendations"] }\n  ]\n}',
          explanation: {
            ar: "الشاشة تعرض الدورة وتخفي قسم التوصيات؛ لو كانت غير فارغة لانهارت الدورة كلها فراغًا.",
            en: "The screen shows the course and hides recommendations; were it non-null, the whole course would collapse to null.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التنفيذ مشي على شجرة الاستعلام: محلل لكل حقل مطلوب فقط.",
      "توقيع المحلل `parent, args, context, info` ولكل وسيط دوره.",
      "الحقول البسيطة افتراضية؛ الصريح حيث منطق أو ترجمة أو صلاحية.",
      "السياق لكل طلب: هوية ومصادر و`DataLoader`ات تموت مع الطلب.",
      "فشل حقل قابل للفراغ رد جزئي لا سقوط شاشة كاملة.",
    ],
    takeawaysEn: [
      "Execution walks the query tree: a resolver per requested field only.",
      "Resolver signature `parent, args, context, info`, each with its role.",
      "Simple fields are default; explicit where logic, translation, or permission lives.",
      "Context per request: identity, sources, and DataLoaders dying with the request.",
      "Nullable field failure is a partial response, not a fallen screen.",
    ],
    glossary: [
      {
        term: "Resolver",
        definition: {
          ar: "دالة تنتج قيمة حقل واحد من أب ووسائط وسياق.",
          en: "A function producing one field's value from parent, args, and context.",
        },
      },
      {
        term: "Context",
        definition: {
          ar: "كائن لكل طلب يحمل الهوية ومصادر البيانات وأدوات الطلب.",
          en: "Per-request object carrying identity, data sources, and request tools.",
        },
      },
      {
        term: "Default Resolver",
        definition: {
          ar: "قراءة خاصية الأب بالاسم نفسه دون شيفرة مكتوبة.",
          en: "Reading the parent's same-named property without written code.",
        },
      },
      {
        term: "Execution",
        definition: {
          ar: "مشي الخادم على شجرة الاستعلام منفذًا محلل كل حقل مطلوب.",
          en: "Server walk over the query tree executing each requested field's resolver.",
        },
      },
      {
        term: "Partial Response",
        definition: {
          ar: "رد فيه بيانات ناجحة وأخطاء حقول فاشلة معًا.",
          en: "A response with successful data and failed-field errors together.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// resolvers-demo.js — تنفيذ مصغر بلا إطار\nconst courses = [{ slug: 'graphql', title: 'Building GraphQL APIs', instructorId: 1 }];\nconst instructors = { 1: { name: 'Sanad Team' } };\nconst ctx = { courses, instructors };\nconst resolvers = {\n  course: (_p, args, c) => c.courses.find((x) => x.slug === args.slug) ?? null,\n  instructor: (parent, _a, c) => c.instructors[parent.instructorId],\n};\nconst course = resolvers.course(null, { slug: 'graphql' }, ctx);\nconsole.log(course.title, 'by', resolvers.instructor(course, {}, ctx).name);",
    quiz: [
      {
        questionAr: "حقل `title` مطابق لخاصية كائن الدورة. ما المحلل المناسب؟",
        questionEn:
          "Field `title` matches the course object's property. Appropriate resolver?",
        optionsAr: [
          "محلل صريح ينسخ الخاصية",
          "المحلل الافتراضي يقرأ الخاصية بالاسم نفسه",
          "محلل في سياق الطلب",
          "لا محلل؛ الحقل محذوف",
        ],
        optionsEn: [
          "Explicit resolver copying the property",
          "Default resolver reads same-named property",
          "A resolver in request context",
          "No resolver; field deleted",
        ],
        answer: 1,
        explanationAr: "بلا منطق لا شيفرة؛ الافتراضي يكفي.",
        explanationEn: "No logic, no code; the default suffices.",
      },
      {
        questionAr: "أين تعيش هوية مستخدم الطلب الحالي؟",
        questionEn: "Where does the current request's user identity live?",
        optionsAr: [
          "متغير عام في الخادم",
          "في نص الاستعلام",
          "في سياق يبنى لكل طلب ويموت معه",
          "في مخطط الأنواع",
        ],
        optionsEn: [
          "A server global",
          "In query text",
          "In context built per request, dying with it",
          "In the type schema",
        ],
        answer: 2,
        explanationAr: "عزل الطلبات يمنع تسريب الهوية بين مستخدمين متزامنين.",
        explanationEn:
          "Request isolation prevents identity leaking between concurrent users.",
      },
      {
        questionAr:
          "محلل حقل توصيات قابل للفراغ يفشل وبقية الحقول تنجح. النتيجة؟",
        questionEn:
          "A nullable recommendations resolver fails, other fields succeed. Result?",
        optionsAr: [
          "سقوط الرد كله خطأً",
          "إعادة تنفيذ الاستعلام تلقائيًا",
          "حذف `errors` من الرد",
          "رد جزئي: بيانات ناجحة و`null` للتوصيات وخطأ بمساره",
        ],
        optionsEn: [
          "Whole response falls as error",
          "Query auto re-executes",
          "`errors` removed from response",
          "Partial response: successful data, `null` recommendations, error with path",
        ],
        answer: 3,
        explanationAr: "الفراغ يقف عند الحقل القابل له وبقية الشاشة تعيش.",
        explanationEn:
          "Null stops at the nullable field; the rest of the screen lives.",
      },
      {
        questionAr: "في محلل `Course.instructor` ما قيمة `parent`؟",
        questionEn: "In the `Course.instructor` resolver, what is `parent`?",
        optionsAr: [
          "كائن الدورة الذي ينتمي إليه الحقل",
          "وسائط الاستعلام",
          "سياق الطلب",
          "نوع المخطط",
        ],
        optionsEn: [
          "The course object the field belongs to",
          "Query arguments",
          "Request context",
          "Schema type",
        ],
        answer: 0,
        explanationAr:
          "الأب هو الكائن الحامل للحقل، ومنه يقرأ المفتاح الداخلي.",
        explanationEn:
          "Parent is the object carrying the field, from which the internal key is read.",
      },
    ],
  },
  {
    slug: "relations-n-plus-one-dataloader",
    titleAr: "العلاقات ومشكلة `N+1` و`DataLoader`: الأداء خلف الاستعلام الواحد",
    titleEn:
      "Relations, the N+1 problem, and DataLoader: performance behind one query",
    summaryAr:
      "طلب واحد من العميل قد يخفي مئات استعلامات قاعدة بيانات: قائمة خمسين دورة كل منها يجلب مدرّسه منفردًا هي مشكلة `N+1`. ستقيسها بالأرقام، ثم تحلها بـ`DataLoader` الذي يجمّع الطلبات المتزامنة في دفعة واحدة ويخزن مؤقتًا داخل الطلب الواحد، مع قواعد صارمة: محمّل جديد لكل طلب، وترتيب نتائج مطابق للمفاتيح، ولا تخزين عبر المستخدمين.",
    summaryEn:
      "One client request may hide hundreds of database queries: fifty courses each fetching its instructor separately is the N+1 problem. You will measure it in numbers, then solve it with DataLoader, which batches concurrent requests into one and caches within a single request, under strict rules: a fresh loader per request, results ordered to match keys, and no caching across users.",
    duration: "115 دقيقة",
    source: "https://github.com/graphql/dataloader",
    prerequisitesAr: [
      "إتمام درس المحللات والسياق وتنفيذ الحقول.",
      "معرفة وعود `JavaScript` و`Promise` والتجميع غير المتزامن.",
    ],
    prerequisitesEn: [
      "Resolvers, context, and field execution.",
      "JavaScript promises and async batching.",
    ],
    objectivesAr: [
      "تشخيص `N+1` في استعلام قائمة بعلاقة متداخلة وقياس استعلاماته.",
      "شرح تجميع `DataLoader` للطلبات المتزامنة في دفعة واحدة.",
      "كتابة دالة دفعات تعيد نتائج بترتيب المفاتيح وطولها.",
      "إنشاء محمّلات في سياق كل طلب لا عالميًا.",
      "التمييز بين تخزين الطلب الواحد وتخزين عبر الطلبات وخطره.",
    ],
    objectivesEn: [
      "Diagnose N+1 in a list query with nested relation and count its queries.",
      "Explain DataLoader batching concurrent requests into one batch.",
      "Write a batch function returning results in key order and length.",
      "Create loaders in each request's context, never globally.",
      "Distinguish per-request caching from cross-request caching and its danger.",
    ],
    explanationAr: [
      "المشكلة تولد من براءة المحللات: محلل `Course.instructor` صحيح منفردًا، لكن استعلام قائمة خمسين دورة يستدعيه خمسين مرة، كل مرة استعلام قاعدة منفصل، زائد استعلام القائمة الأول: `1 + 50`. على قاعدة زمن استعلامها 2 مللي ثانية صار المجموع مئة مللي ثانية عملًا متسلسلًا أو متوازيًا مرهقًا للقاعدة، ويتضاعف مع كل علاقة متداخلة إضافية. العميل رأى طلبًا واحدًا سريع الشكل، والخادم دفع الثمن كاملًا. لهذا قياس استعلامات قاعدة البيانات لكل عملية `GraphQL` عادة إنتاجية لا رفاهية.",
      "`DataLoader` مكتبة تجميع وتخزين داخل الطلب: حين يطلب محللات كثيرة مفاتيح في اللحظة نفسها تقريبًا، يجمعها المحمّل وينتظر نهاية دورة الحدث الحالية، ثم يستدعي دالة دفعات واحدة بكل المفاتيح فتعود باستعلام واحد `WHERE id IN (...)`. النتائج توزع على الطالبين بترتيب المفاتيح، والمفتاح المكرر داخل الطلب نفسه يعود من ذاكرة المحمّل بلا استعلام جديد. هكذا يتحول `1 + 50` إلى `1 + 1` دون تغيير مخطط أو استعلام عميل.",
      "قواعد السلامة صارمة: محمّل جديد في سياق كل طلب، لأن ذاكرته تحمل بيانات قد تكون خاصة بمستخدم أو قديمة بعد كتابة؛ محمّل عالمي يسرّب بيانات بين المستخدمين ويعرض قديمًا بلا حد. ودالة الدفعات عقدها دقيق: تعيد مصفوفة بطول المفاتيح وترتيبها نفسه، وخطأ عنصر بعينه يعاد خطأ في موضعه لا انهيارًا للكل. و`DataLoader` لا يلغي تصميم استعلامات جيدة: علاقة يمكن ضمها في استعلام القائمة الأصلي أرخص أحيانًا من تجميع لاحق، فقس ثم اختر.",
    ],
    explanationEn: [
      "The problem is born of resolver innocence: `Course.instructor` is correct alone, but a fifty-course list query calls it fifty times, each a separate database query, plus the initial list query: `1 + 50`. At 2 ms per query that is a hundred milliseconds of serial or database-straining parallel work, multiplying with each added nested relation. The client saw one tidy request; the server paid in full. Hence counting database queries per GraphQL operation is a production habit, not a luxury.",
      "DataLoader is a per-request batching and caching library: when many resolvers request keys at nearly the same moment, the loader collects them, waits until the current event-loop tick ends, then calls one batch function with all keys returning via one `WHERE id IN (...)` query. Results distribute to requesters in key order, and a repeated key within the same request returns from loader memory without a new query. Thus `1 + 50` becomes `1 + 1` with no schema or client-query change.",
      "Safety rules are strict: a fresh loader in each request's context, because its memory holds data possibly private to a user or stale after a write; a global loader leaks data between users and serves stale values unboundedly. The batch function contract is precise: return an array of the same length and order as keys, and a single item's error returns as an error in its position, not a collapse of all. DataLoader does not replace good query design: a relation joinable in the original list query is sometimes cheaper than later batching—measure, then choose.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قلب الحل في أربعة أسطر: دالة دفعات تجلب الكل مرة وترتب النتائج. غيّر ترتيب `ids` ذهنيًا وتأكد أن النتائج تتبعه.",
            "(1) `new DataLoader` ينشئ محمّلًا لدفعة وتخزين داخل طلب واحد. (2) `(ids) =>` دالة الدفعات تستقبل كل المفاتيح المطلوبة متزامنة مرة واحدة. (3) `whereIn('id', ids)` استعلام قاعدة واحد لكل المفاتيح بدل استعلام لكل مفتاح. (4) `new Map(rows...)` فهرسة الصفوف بمعرّفها لترتيب النتائج بسرعة. (5) `ids.map(...)` نتائج بطول المفاتيح وترتيبها، وغياب عنصر يعيد `null` في موضعه.",
          ],
          en: [
            "The solution's heart in four lines: a batch function fetching all at once and ordering results. Mentally reorder `ids` and confirm results follow.",
            "(1) `new DataLoader` creates a loader for batching and caching within one request. (2) `(ids) =>` the batch function receives all concurrently requested keys at once. (3) `whereIn('id', ids)` is one database query for all keys instead of one per key. (4) `new Map(rows...)` indexes rows by id for fast result ordering. (5) `ids.map(...)` returns results in key length and order; a missing item yields `null` in place.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "const instructorLoader = new DataLoader(async (ids) => {\n  const rows = await db.instructors.whereIn('id', ids);\n  const byId = new Map(rows.map((r) => [r.id, r]));\n  return ids.map((id) => byId.get(id) ?? null);\n});",
          explanation: {
            ar: "تجميع واحد يحول خمسين استعلامًا إلى واحد، بعقد ترتيب صارم.",
            en: "One batch turns fifty queries into one, under a strict ordering contract.",
          },
          expectedOutput:
            "# خمسون طلب مدرّس متزامنًا تصبح استعلامًا واحدًا\n# WHERE id IN (...) ونتائج بترتيب المفاتيح",
        },
      },
      {
        title: {
          ar: "ربط المحمّل بالسياق والمحلل",
          en: "Wiring the loader into context and resolver",
        },
        paragraphs: {
          ar: [
            "المحمّل يعيش في سياق الطلب: يُنشأ عند بناء السياق، ومحلل العلاقة يطلب منه بالمفتاح بدل قاعدة البيانات مباشرة. هكذا كل طلب له ذاكرته المعزولة، وطلبان متزامنان لا يتشاركان شيئًا. سمِّ المحمّلات بحسب الكيان (`instructorById` و`lessonsByCourseId`)، ولكل علاقة محمّلها لأن مفاتيحها ودفعاتها مختلفة. علاقة واحد لمتعدد مثل دروس دورة دفعتها تعيد قائمة لكل مفتاح، وترتيب القوائم بترتيب المفاتيح نفسه.",
            "بعد طفرة تعدّل كيانًا داخل الطلب نفسه، حدّث ذاكرة المحمّل أو امسح مفتاحه (`clear`) حتى لا تعود قيمة قبل الكتابة لحقول لاحقة في العملية نفسها. تفصيل صغير يمنع ردودًا متناقضة داخل رد واحد.",
          ],
          en: [
            "The loader lives in request context: created when context is built, and the relation resolver asks it by key instead of the database directly. Each request thus has isolated memory; two concurrent requests share nothing. Name loaders by entity (`instructorById`, `lessonsByCourseId`), one per relation since keys and batches differ. A one-to-many relation like a course's lessons returns a list per key, lists ordered as keys are.",
            "After a mutation modifies an entity within the same request, update the loader cache or clear its key so later fields in the same operation do not receive pre-write values. A small detail preventing contradictory responses within one reply.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "function buildContext(req) {\n  return {\n    user: verifyToken(req.headers.authorization),\n    loaders: {\n      instructorById: new DataLoader(batchInstructors),\n      lessonsByCourseId: new DataLoader(batchLessons),\n    },\n  };\n}\n\nconst resolvers = {\n  Course: {\n    instructor: (course, _args, ctx) =>\n      ctx.loaders.instructorById.load(course.instructorId),\n    lessons: (course, _args, ctx) =>\n      ctx.loaders.lessonsByCourseId.load(course.id),\n  },\n};",
          explanation: {
            ar: "عزل كامل لكل طلب وتجميع تلقائي لطلبات العلاقات المتزامنة.",
            en: "Full per-request isolation with automatic batching of concurrent relation requests.",
          },
          expectedOutput:
            "# محمّلات جديدة لكل طلب في السياق\n# ومحللات علاقات تطلب منها بالمفتاح",
        },
      },
      {
        title: {
          ar: "قياس قبل وبعد وحدود التجميع",
          en: "Measuring before/after and batching limits",
        },
        paragraphs: {
          ar: [
            "قس بعدّ استعلامات قاعدة البيانات لكل عملية في السجلات أو أدوات التطوير: قبل المحمّل `51`، بعده `2`. إن لم ينخفض العدد فالمحمّل لا يُستعمل في الموضع الصحيح أو الطلبات ليست متزامنة في دورة الحدث نفسها — مثلًا محلل ينتظر شيئًا قبل الطلب فيكسر الدفعة إلى دفعات صغيرة. التجميع يجمع ما يصل في النافذة نفسها، فترتيب المحللات وانتظاراتها يؤثر في حجم الدفعة.",
            "وليس كل `N+1` يحتاج محمّلًا: ضم علاقة في استعلام القائمة الأصلي (`JOIN`) قد يكون أرخص لعلاقة واحدة ثابتة، بينما المحمّل أنفع حين العلاقات اختيارية بحسب حقول العميل المطلوبة، فلا تدفع ضمًا لعلاقة لم تُطلب. هذا هو جوهر `GraphQL`: عمل بحسب الطلب، والتجميع يجعله رخيصًا عند طلبه.",
          ],
          en: [
            "Measure by counting database queries per operation in logs or dev tools: before the loader `51`, after `2`. If the count does not drop, the loader is not used in the right place or requests are not concurrent within the same event-loop tick—for example a resolver awaiting something before loading, splitting the batch into small ones. Batching collects what arrives in the same window, so resolver ordering and awaits affect batch size.",
            "Not every N+1 needs a loader: joining a relation in the original list query may be cheaper for one fixed relation, while the loader shines when relations are optional per requested client fields, so you pay no join for an unrequested relation. That is GraphQL's essence: work per request, batching making it cheap when requested.",
          ],
        },
        code: {
          language: "javascript",
          snippet:
            "// قياس توضيحي: استعلامات قاعدة لكل عملية\nfunction queriesWithoutLoader(courses) { return 1 + courses; }\nfunction queriesWithLoader() { return 1 + 1; }\nfor (const n of [5, 50, 200]) {\n  console.log(n, 'courses:', queriesWithoutLoader(n), '->', queriesWithLoader());\n}",
          explanation: {
            ar: "نمو الاستعلامات خطيًا بلا محمّل وثباتها معه مهما كبرت القائمة.",
            en: "Queries grow linearly without a loader and stay constant with it as lists grow.",
          },
          expectedOutput:
            "5 courses: 6 -> 2\n50 courses: 51 -> 2\n200 courses: 201 -> 2",
        },
      },
      {
        title: {
          ar: "جدول قرار: علاج علاقة بطيئة",
          en: "Decision table: treating a slow relation",
        },
        paragraphs: {
          ar: ["شخّص نمط الاستعلامات أولًا ثم اختر العلاج الأرخص."],
          en: [
            "Diagnose the query pattern first, then choose the cheapest treatment.",
          ],
        },
        table: {
          title: {
            ar: "جدول قرار: علاج علاقة بطيئة",
            en: "Decision table: treating a slow relation",
          },
          headers: {
            ar: ["النمط", "العلاج", "لماذا", "احذر"],
            en: ["Pattern", "Treatment", "Why", "Watch out"],
          },
          rows: [
            {
              cellsAr: [
                "قائمة وعلاقة لكل عنصر",
                "`DataLoader` في سياق الطلب",
                "دفعة واحدة وتخزين طلب واحد",
                "محمّل عالمي يسرّب ويقدم",
              ],
              cellsEn: [
                "List with per-item relation",
                "DataLoader in request context",
                "One batch, per-request cache",
                "Global loader leaks and stales",
              ],
            },
            {
              cellsAr: [
                "علاقة واحدة ثابتة دائمًا",
                "ضم في الاستعلام الأصلي",
                "رحلة قاعدة واحدة بلا تجميع",
                "ضم لعلاقة غير مطلوبة هدر",
              ],
              cellsEn: [
                "One always-fixed relation",
                "Join in original query",
                "One database trip, no batching",
                "Joining unrequested relation wastes",
              ],
            },
            {
              cellsAr: [
                "مفتاح مكرر داخل الطلب",
                "ذاكرة المحمّل",
                "لا استعلام ثانٍ للمفتاح نفسه",
                "ذاكرة عبر الطلبات خطر خصوصية",
              ],
              cellsEn: [
                "Repeated key within request",
                "Loader memory",
                "No second query for same key",
                "Cross-request memory is privacy risk",
              ],
            },
            {
              cellsAr: [
                "دفعات صغيرة متكسرة",
                "مراجعة انتظارات المحللات",
                "التجميع بنافذة دورة الحدث",
                "`await` قبل الطلب يكسر الدفعة",
              ],
              cellsEn: [
                "Small fragmented batches",
                "Review resolver awaits",
                "Batching by event-loop window",
                "`await` before load breaks batch",
              ],
            },
            {
              cellsAr: [
                "قائمة ضخمة بلا حد",
                "ترقيم وحدود كلفة",
                "لا علاج أداء لقائمة لا نهائية",
                "تجميع ألف عنصر ما زال ألفًا",
              ],
              cellsEn: [
                "Huge unbounded list",
                "Pagination and cost limits",
                "No performance cure for infinite lists",
                "Batching a thousand is still a thousand",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: { ar: "محمّل عالمي مشترك", en: "Shared global loader" },
        body: {
          ar: "ذاكرته تحمل بيانات مستخدم لآخر وقيمًا قديمة بلا حد زمني. محمّل جديد لكل طلب في سياقه دائمًا.",
          en: "Its memory carries one user's data to another and stale values unboundedly. A fresh loader per request in its context, always.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نتائج دفعة بترتيب قاعدة البيانات",
          en: "Batch results in database order",
        },
        body: {
          ar: "القاعدة لا تضمن ترتيب `IN` بترتيب مفاتيحك؛ أعد الترتيب بخريطة معرّفات وإلا وصلت بيانات كيان لآخر.",
          en: "The database does not guarantee `IN` order matches your keys; reorder via an id map or one entity's data reaches another.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ظن المحمّل تخزينًا عامًا",
          en: "Thinking the loader is general caching",
        },
        body: {
          ar: "تخزينه داخل الطلب فقط ويموت معه؛ التخزين عبر الطلبات طبقة أخرى بقواعد إبطال وخصوصية مختلفة ستأتي في درس التخزين المؤقت.",
          en: "Its cache is within-request only and dies with it; cross-request caching is another layer with different invalidation and privacy rules, coming in the caching lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دالة دفعات دروس لكل دورة",
          en: "Batch function: lessons per course",
        },
        prompt: {
          ar: "اكتب دالة دفعات لمحمّل دروس يأخذ معرّفات دورات ويعيد قائمة دروس لكل معرّف بترتيب المفاتيح، مع قائمة فارغة لدورة بلا دروس.",
          en: "Write a batch function for a lessons loader taking course ids and returning a lesson list per id in key order, with an empty list for a course without lessons.",
        },
        requirements: {
          ar: [
            "استعلام واحد بكل المفاتيح.",
            "تجميع الصفوف بحسب معرّف الدورة.",
            "نتائج بطول المفاتيح وترتيبها.",
          ],
          en: [
            "One query with all keys.",
            "Group rows by course id.",
            "Results in key length and order.",
          ],
        },
        hint: {
          ar: "ابدأ بخريطة قوائم فارغة لكل مفتاح ثم وزّع الصفوف عليها.",
          en: "Start with a map of empty lists per key, then distribute rows into it.",
        },
        solution: {
          language: "javascript",
          code: "async function batchLessons(courseIds) {\n  const rows = await db.lessons.whereIn('courseId', courseIds);\n  const byCourse = new Map(courseIds.map((id) => [id, []]));\n  for (const row of rows) byCourse.get(row.courseId)?.push(row);\n  return courseIds.map((id) => byCourse.get(id));\n}",
          explanation: {
            ar: "قائمة لكل مفتاح بترتيبه، وفارغة حيث لا دروس، باستعلام واحد.",
            en: "A list per key in its order, empty where no lessons, in one query.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص بطء قائمة دورات",
          en: "Diagnose a slow course list",
        },
        prompt: {
          ar: "استعلام قائمة 80 دورة بمدرّس ودروس يستغرق ثانية، وسجل قاعدة البيانات يظهر 161 استعلامًا. فسّر الرقم واقترح علاجًا وقياس نجاحه المتوقع.",
          en: "A query listing 80 courses with instructor and lessons takes a second; database log shows 161 queries. Explain the number, propose treatment, and expected success measure.",
        },
        requirements: {
          ar: [
            "تفكيك 161 إلى قائمة وعلاقتين.",
            "محمّلان في سياق الطلب للعلاقتين.",
            "عدد استعلامات متوقع بعد العلاج.",
          ],
          en: [
            "Decompose 161 into list plus two relations.",
            "Two loaders in request context for both relations.",
            "Expected query count after treatment.",
          ],
        },
        hint: {
          ar: "161 = 1 + 80 + 80؛ كل علاقة لكل عنصر استعلام.",
          en: "161 = 1 + 80 + 80; each relation per item is a query.",
        },
        solution: {
          language: "javascript",
          code: "// 161 = 1 قائمة + 80 مدرّس + 80 دروس: N+1 مزدوج\n// العلاج: instructorById وlessonsByCourseId في سياق الطلب\n// المتوقع بعد العلاج: 1 + 1 + 1 = 3 استعلامات\nconsole.log('before', 1 + 80 + 80, 'after', 1 + 1 + 1);",
          explanation: {
            ar: "تشخيص رقمي وعلاج تجميعي وقياس نجاح بعدد الاستعلامات.",
            en: "Numeric diagnosis, batching treatment, success measured by query count.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`N+1` استعلام قائمة زائد استعلام علاقة لكل عنصر، ويقاس بعدّ الاستعلامات.",
      "`DataLoader` يجمع الطلبات المتزامنة دفعة واحدة ويخزن داخل الطلب.",
      "عقد الدفعة: نتائج بطول المفاتيح وترتيبها، وخطأ العنصر في موضعه.",
      "محمّل جديد لكل طلب في سياقه؛ العالمي تسريب وبيانات قديمة.",
      "ضم ثابت قد يرخص أحيانًا؛ قس واختر بحسب اختيارية العلاقة.",
    ],
    takeawaysEn: [
      "N+1 is a list query plus a relation query per item, measured by counting queries.",
      "DataLoader batches concurrent requests into one and caches within the request.",
      "Batch contract: results in key length and order; item errors in place.",
      "Fresh loader per request in its context; global means leakage and staleness.",
      "A fixed join may be cheaper sometimes; measure and choose by relation optionality.",
    ],
    glossary: [
      {
        term: "N+1 Problem",
        definition: {
          ar: "استعلام قائمة ثم استعلام علاقة لكل عنصر فيها.",
          en: "A list query then a relation query for every item in it.",
        },
      },
      {
        term: "DataLoader",
        definition: {
          ar: "مكتبة تجميع طلبات متزامنة وتخزين داخل الطلب الواحد.",
          en: "Library batching concurrent requests and caching within one request.",
        },
      },
      {
        term: "Batch Function",
        definition: {
          ar: "دالة تستقبل كل المفاتيح وتعيد نتائج بترتيبها وطولها.",
          en: "Function receiving all keys and returning results in their order and length.",
        },
      },
      {
        term: "Per-request Cache",
        definition: {
          ar: "ذاكرة تعيش طلبًا واحدًا وتموت معه عزلًا وخصوصية.",
          en: "Memory living one request and dying with it, for isolation and privacy.",
        },
      },
      {
        term: "Event Loop Tick",
        definition: {
          ar: "نافذة التجميع القصيرة التي يجمع فيها المحمّل المفاتيح.",
          en: "The short batching window in which the loader collects keys.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "// dataloader-demo.js — تجميع مصغر بلا مكتبة\nlet dbQueries = 0;\nconst instructors = { 1: 'Sanad Team', 2: 'Guest Expert' };\nasync function batch(ids) {\n  dbQueries += 1;\n  return ids.map((id) => instructors[id] ?? null);\n}\nasync function main() {\n  const courseInstructorIds = [1, 2, 1, 1, 2];\n  const unique = [...new Set(courseInstructorIds)];\n  const rows = await batch(unique);\n  const byId = new Map(unique.map((id, i) => [id, rows[i]]));\n  console.log(courseInstructorIds.map((id) => byId.get(id)));\n  console.log('db queries:', dbQueries, 'for', courseInstructorIds.length, 'courses');\n}\nmain();",
    quiz: [
      {
        questionAr:
          "قائمة 50 دورة بمدرّس كل منها و161؟ بل 51 استعلام قاعدة. التشخيص؟",
        questionEn:
          "A 50-course list with each instructor and 51 database queries. Diagnosis?",
        optionsAr: [
          "تخزين مؤقت معطل في المتصفح",
          "مشكلة `N+1`: قائمة زائد استعلام مدرّس لكل دورة",
          "مخطط بلا تعدادات",
          "استعلام بلا اسم",
        ],
        optionsEn: [
          "Browser cache disabled",
          "N+1 problem: list plus an instructor query per course",
          "Schema without enums",
          "Unnamed query",
        ],
        answer: 1,
        explanationAr: "1 + 50 هو توقيع `N+1` الرقمي.",
        explanationEn: "1 + 50 is N+1's numeric signature.",
      },
      {
        questionAr: "أين يعيش `DataLoader` سليمًا؟",
        questionEn: "Where does a sound DataLoader live?",
        optionsAr: [
          "متغيرًا عالميًا في الخادم",
          "في نص الاستعلام",
          "في سياق كل طلب جديدًا ويموت معه",
          "في قاعدة البيانات",
        ],
        optionsEn: [
          "A server global",
          "In query text",
          "Fresh in each request's context, dying with it",
          "In the database",
        ],
        answer: 2,
        explanationAr: "العزل لكل طلب يمنع التسريب والقدم.",
        explanationEn: "Per-request isolation prevents leakage and staleness.",
      },
      {
        questionAr:
          "دالة دفعات أعادت صفوفًا بترتيب قاعدة البيانات لا المفاتيح. الخطر؟",
        questionEn:
          "A batch function returned rows in database order, not key order. Danger?",
        optionsAr: [
          "بطء فقط",
          "لا خطر؛ الترتيب لا يهم",
          "كبر حجم الرد",
          "بيانات كيان تصل طالب كيان آخر في موضعه",
        ],
        optionsEn: [
          "Only slowness",
          "No danger; order does not matter",
          "Larger response",
          "One entity's data reaches another's requester in its position",
        ],
        answer: 3,
        explanationAr: "عقد الدفعة ترتيب المفاتيح نفسه، وإلا اختلطت النتائج.",
        explanationEn:
          "Batch contract is key order itself, else results mix up.",
      },
      {
        questionAr:
          "علاقة ثابتة تطلبها كل الشاشات دائمًا. بديل قد يرخص عن المحمّل؟",
        questionEn:
          "A fixed relation every screen always requests. Alternative possibly cheaper than a loader?",
        optionsAr: [
          "ضمها في استعلام القائمة الأصلي",
          "حذفها من المخطط",
          "طلبها بطلب شبكي ثانٍ",
          "تخزينها عالميًا بلا إبطال",
        ],
        optionsEn: [
          "Joining it in the original list query",
          "Removing it from schema",
          "Requesting it in a second network request",
          "Caching it globally without invalidation",
        ],
        answer: 0,
        explanationAr:
          "الثابت دائمًا قد يضم مرة واحدة؛ الاختياري بحسب الطلب يناسبه التجميع.",
        explanationEn:
          "Always-fixed may join once; optional-per-request suits batching.",
      },
    ],
  },
];
