import type { CourseLesson } from "@/data/course-types";

export const tsUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "typescript-setup-tsconfig",
    titleAr: "البداية الجامعية في TypeScript: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn: "University start in TypeScript: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "فهم التصنيف البنيوي للأنواع ومحوها وقت الترجمة، وتكوين مترجم tsc وخيارات الوضع الصارم وخريطة الترحيل التدريجي من JavaScript.",
    summaryEn:
      "Understand structural typing and compile-time type erasure, configure the tsc compiler and strict-mode flags, and plan gradual JavaScript migration.",
    duration: "95 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/tsconfig-json.html",
    prerequisitesAr: [
      "إلمام أساسـي بلغة JavaScript الحديثة (ES2020+) وبنية الوحدات (ES Modules).",
      "معرفة أولية بإدارة الحزم عبر Node.js وnpm أو pnpm وتشغيل أوامر الطرفية.",
    ],
    prerequisitesEn: [
      "Basic proficiency in modern JavaScript (ES2020+) and ES Modules.",
      "Familiarity with Node.js package management (npm or pnpm) and running CLI commands.",
    ],
    objectivesAr: [
      "تفسير مبدأ التصنيف البنيوي (Structural Typing) ومحو الأنواع وقت الترجمة (Type Erasure).",
      "بناء ملف tsconfig.json متوازن مع اختيار target وmodule وmoduleResolution بدقة.",
      "تفعيل خيارات الوضع الصارم strict وnoImplicitAny وstrictNullChecks وnoUncheckedIndexedAccess.",
      "تطبيق استراتيجية ترحيل تدريجية وآمنة من مشروع JavaScript قائم إلى TypeScript.",
    ],
    objectivesEn: [
      "Explain structural typing and compile-time type erasure in TypeScript 5.x.",
      "Author a well-structured tsconfig.json choosing appropriate target, module, and moduleResolution values.",
      "Enable strict-mode flags including noImplicitAny, strictNullChecks, and noUncheckedIndexedAccess.",
      "Apply an incremental, low-risk migration strategy from an existing JavaScript codebase to TypeScript.",
    ],
    explanationAr: [
      "TypeScript هي JavaScript نفسها مضافًا إليها أنواع تُفحص قبل التشغيل (Statically Typed Superset)؛ فهي تضيف طبقة تحليل تُنفَّذ بالكامل أثناء التطوير والترجمة ولا تُبقي أي أثر للأنواع في الشيفرة الناتجة وقت التشغيل. تُعرف هذه الظاهرة بمحو الأنواع (Type Erasure)، وتعني أن أداء البرنامج النهائي يطابق أداء JavaScript النقية تمامًا، وأن التحقق من البيانات القادمة من الشبكة أو المستخدم يظل مسؤولية شيفرة وقت التشغيل.",
      "على خلاف لغات التصنيف الاسمي (Nominal Typing) مثل Java أو C#، تعتمد TypeScript على التصنيف البنيوي (Structural Typing). فإذا امتلك كائنان الخصائص والأنواع المطلوبة نفسها، عُدّا متوافقين بغضّ النظر عن اسم الصنف أو الواجهة التي أُنشئ كل منهما منها. يمنح ذلك مرونة عالية مع طبيعة JavaScript الديناميكية، لكنه يتطلب الانتباه عند نمذجة القيم الحساسة مثل معرّفات الحسابات أو العملات.",
      "يؤدي ملف tsconfig.json دور المرجع الهندسي الوحيد للمترجم tsc، إذ يحدد جذر المشروع والملفات الداخلة في الترجمة ومستوى JavaScript المستهدف وأسلوب حلّ الوحدات ودرجة صرامة فحص الأنواع. وفي TypeScript 5.x، أصبح من الممكن استخدام خيارات دقيقة مثل moduleResolution: \"bundler\" للمشاريع التي تعتمد على أدوات التحزيم الحديثة، و\"NodeNext\" لبيئة Node.js القياسية.",
      "عند نقل مشروع JavaScript قائم إلى TypeScript، يُفضَّل اتباع ترحيل تدريجي يبدأ بتفعيل allowJs وcheckJs وnoEmit، ثم تحويل الملفات الحرجة أولًا نحو الامتداد .ts مع رفع الصرامة على مراحل. تقلل هذه المنهجية من تعطل فريق التطوير وتمنحك مكاسب فورية في اكتشاف الأخطاء المنطقية قبل وصولها إلى الإنتاج.",
    ],
    explanationEn: [
      "TypeScript is a statically typed superset of JavaScript that adds a compile-time semantic analysis layer while emitting plain JavaScript with zero runtime type metadata. This process—known as type erasure—guarantees that runtime performance matches vanilla JavaScript, and it also means TypeScript cannot validate untrusted network payloads or user input after compilation.",
      "Unlike nominally typed languages such as Java or C#, TypeScript uses structural typing. Two values are considered compatible whenever their shapes match—meaning they expose the required properties with compatible types—regardless of their declared class or interface names. While this fits idiomatic JavaScript seamlessly, it demands extra care when distinguishing semantically different primitives such as user IDs and order IDs.",
      "The tsconfig.json file serves as the single source of truth for the tsc compiler. It specifies the project root, included source files, emitted ECMAScript target, module format, module resolution strategy, and type-checking strictness. In TypeScript 5.x, options such as moduleResolution: \"bundler\" align with modern bundlers, whereas \"NodeNext\" aligns with native Node.js ESM and CommonJS rules.",
      "When migrating an existing JavaScript codebase, an incremental approach works best: enable allowJs, checkJs, and noEmit first, convert high-risk modules to .ts one directory at a time, and tighten strictness flags progressively. This prevents disruptive big-bang rewrites while delivering immediate bug detection during everyday development.",
    ],
    sections: [
            {
                  "title": {
                        "ar": "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل TypeScript",
                        "en": "University start 1: what programming is, before TypeScript"
                  },
                  "paragraphs": {
                        "ar": [
                              "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
                              "لغة البرمجة (TypeScript هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها."
                        ],
                        "en": [
                              "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
                              "A programming language (TypeScript here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 2: تثبيت TypeScript والمحرر خطوة بخطوة",
                        "en": "University start 2: install TypeScript and the editor"
                  },
                  "paragraphs": {
                        "ar": [
                              "ثبّت Node.js من nodejs.org وتحقق بـ node --version وnpm --version، ثم ثبّت TypeScript في مشروعك بـ npm install -D typescript وتحقق بـ npx tsc --version. ثبّت VS Code؛ دعمه المدمج لـ TypeScript ممتاز ويعرض الأخطاء أثناء الكتابة.",
                              "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم."
                        ],
                        "en": [
                              "Install Node.js, check node --version and npm --version, then npm install -D typescript and npx tsc --version. Install VS Code for built-in TypeScript support.",
                              "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 3: أول كود Hello World في TypeScript",
                        "en": "University start 3: your first Hello World in TypeScript"
                  },
                  "paragraphs": {
                        "ar": [
                              "أنشئ ملفًا اسمه hello.ts واكتب الكود التالي كما هو، ثم شغّله بالأمر: npx tsc hello.ts && node hello.js. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود."
                        ],
                        "en": [
                              "Create a file named hello.ts, write this code exactly, then run: npx tsc hello.ts && node hello.js. Seeing Hello, World! means your first program works — the traditional university starting point."
                        ]
                  },
                  "code": {
                        "language": "typescript",
                        "snippet": "const message: string = \"Hello, World!\";\nconsole.log(message);",
                        "explanation": {
                              "ar": "شرح سطرًا سطرًا: (1) const تنشئ ثابتًا اسمه message، و: string تعني أن نوعه نص، و= تخزّن النص. (2) console.log يطبع قيمة message. المترجم tsc يحوّل الملف إلى JavaScript ثم يشغّله Node.",
                              "en": "Line by line: const creates message, : string declares its type, = stores the text, and console.log prints it. tsc compiles to JavaScript, then Node runs it."
                        },
                        "expectedOutput": "Hello, World!"
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 4: المتغيرات ثم أنواعها بالتفصيل",
                        "en": "University start 4: variables, then their types in detail"
                  },
                  "paragraphs": {
                        "ar": [
                              "المتغير (Variable) اسم نعطيه لقيمة مخزّنة في الذاكرة حتى نستخدمها لاحقًا، مثل بطاقة على صندوق. نختار اسمًا واضحًا يصف المحتوى (age أوضح من x)، وبلا مسافات، وغالبًا بحروف إنجليزية. علامة = في أغلب اللغات تعني «خزّن القيمة في المتغير» لا «يساوي» كما في الرياضيات.",
                              "أنواع TypeScript الأساسية: string للنص، number للأرقام، boolean للمنطقي، وnull/undefined للفراغ. كتابة النوع صراحة (: string) اختيارية غالبًا لأن TypeScript تستنتجه من القيمة، لكنها مفيدة للتعلم والوضوح.",
                              "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك."
                        ],
                        "en": [
                              "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
                              "Core types: string, number, boolean, null/undefined. Explicit annotations are often optional because TypeScript infers types, but they help learning and clarity.",
                              "Try it: change the name and age below and run again, then put a number in quotes and notice the difference."
                        ]
                  },
                  "code": {
                        "language": "typescript",
                        "snippet": "let name: string = \"سارة\";\nconst age: number = 20;\nlet isStudent: boolean = true;\nconsole.log(name, age, isStudent);",
                        "explanation": {
                              "ar": "شرح سطرًا سطرًا: كل متغير يُكتب اسمه ثم : ثم نوعه ثم = ثم القيمة. name نص، age رقم، isStudent منطقي. لو كتبت age: number = \"عشرون\" سيعترض المترجم قبل التشغيل، وهذا هو هدف TypeScript: اكتشاف الخطأ مبكرًا.",
                              "en": "Each variable is name, colon, type, equals, value. Assigning text to a number variable makes the compiler complain before running — catching errors early is TypeScript's point."
                        },
                        "expectedOutput": "سارة 20 true"
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 5: خريطة الترتيب بعد ذلك",
                        "en": "University start 5: the order from here"
                  },
                  "paragraphs": {
                        "ar": [
                              "بعد المتغيرات والأنواع يأتي الترتيب الجامعي الكامل: الشروط (Conditions) لاتخاذ القرارات، ثم الحلقات (Loops) للتكرار، ثم الدوال (Functions) لتغليف الخطوات المتكررة، ثم هياكل البيانات (Data Structures) لتنظيم مجموعات القيم كالقوائم والقواميس، ثم معالجة الأخطاء (Error Handling) للتعامل الآمن مع ما يفشل بدل انهيار البرنامج، ثم الملفات والوحدات والمكتبات، ثم البرمجة كائنية التوجه (OOP)، ثم الموضوعات المتقدمة والتفاصيل الداخلية أخيرًا. ستجدها في دروس هذا الكورس بهذا الترتيب المنطقي.",
                              "الموضوعات المتقدمة مثل البرمجة كائنية التوجه (OOP) والتفاصيل الداخلية للغة تأتي لاحقًا بعد إتقان الأساسيات، لأنها تُبنى عليها. إذا واجهت مصطلحًا صعبًا في بقية هذا الدرس فارجع إليه بعد الدروس الأساسية؛ لن يفوتك شيء."
                        ],
                        "en": [
                              "After variables and types comes the usual university order: conditions for decisions, loops for repetition, then functions to package repeated steps under one reusable name. The next lessons in this unit follow that order.",
                              "Advanced topics such as OOP and language internals come later, built on these basics. If a term later in this lesson feels hard, return to it after the basic lessons; nothing will be lost."
                        ]
                  }
            }
      ,
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: أول نوع يمسك أول خطأ",
          "en": "Start hands-on: your first type catches your first error"
        },
        "paragraphs": {
          "ar": [
            "قبل ملف الإعدادات، جرّب جوهر TypeScript في دقيقة: ثبّت Node.js (LTS) ثم الحزمة بأمر npm install -g typescript، واكتب الملف أدناه باسم hello.ts، ثم ترجمه وشغّله بالأمرين في التعليق. سترى أن النوع : number بعد اسم المتغير عقدٌ يفحصه المترجم قبل التشغيل.",
            "ثم احذف التعليق عن السطر الأخير وحاول الترجمة مجددًا: سيرفض المترجم إسناد نص إلى متغير رقمي ويخبرك بالسطر والسبب، قبل أن يصل الخطأ إلى مستخدم. هذا الرفض المبكر هو ما تشتريه من TypeScript، وكل ما بعده في الدرس شرح لكيفية ضبطه."
          ],
          "en": [
            "Before the config file, taste the essence of TypeScript in a minute: install Node.js (LTS), then the package with npm install -g typescript, write the file below as hello.ts, and compile and run it with the two commands in the comment. The : number after the variable name is a contract the compiler checks before anything runs.",
            "Then uncomment the last line and compile again: the compiler refuses to assign text to a numeric variable and tells you the line and the reason, before the error ever reaches a user. That early refusal is what you buy from TypeScript; everything after it in this lesson is how to tune it."
          ]
        },
        "code": {
          "language": "typescript",
          "snippet": "// الترجمة والتشغيل: npx tsc hello.ts && node hello.js\nconst lessonsDone: number = 3;\nconst learner: string = \"سارة\";\nconsole.log(`${learner} أكملت ${lessonsDone} دروس`);\n\n// جرّب إلغاء التعليق عن السطر التالي ولاحظ رفض المترجم:\n// lessonsDone = \"ثلاثة\"; // خطأ: نص لا يُسند إلى number",
          "explanation": {
            "ar": "نوعان صريحان وطباعة واحدة؛ والسطر المعلّق هو التجربة الأهم: فعّله لترى الخطأ وقت الترجمة لا وقت التشغيل.",
            "en": "Two explicit types and one print; the commented line is the real experiment—enable it to see a compile-time error instead of a runtime one."
          },
          "expectedOutput": "سارة أكملت 3 دروس"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "إذا ظهر خطأ عند تفعيل السطر الأخير فأنت نجحت، لا فشلت: المترجم أمسك خطأك قبل التشغيل، وهذا هو الدرس كله في سطر.",
            "en": "If enabling the last line produces an error, you succeeded, not failed: the compiler caught your mistake before runtime, and that is the whole lesson in one line."
          }
        }
      },
      {
        title: {
          ar: "1. التصنيف البنيوي ومحو الأنواع وقت الترجمة",
          en: "1. Structural Typing and Compile-Time Type Erasure",
        },
        paragraphs: {
          ar: [
            "يُقيّم مترجم TypeScript توافق القيم اعتمادًا على بنيتها الفعلية لا على اسم تعريفها. فإذا كانت دالة تتوقع كائنًا يملك الخاصيتين x وy من النوع number، فيمكن تمرير أي كائن يمتلك هاتين الخاصيتين حتى لو لم يُصرَّح صراحةً بتنفيذ واجهة Point.",
            "أثناء الترجمة، تُزال جميع تعليقات الأنواع (type, interface, as, المعلمات النوعية) من ملف JavaScript الناتج. لذلك لا يمكنك فحص interface باستخدام typeof أو instanceof وقت التشغيل.",
          ],
          en: [
            "TypeScript checks assignability by inspecting a value's shape rather than its declared type name. If a function requires an object with numeric x and y properties, any object that exposes at least those properties is assignable even without explicitly referencing a Point interface.",
            "During emission, every type annotation—interfaces, type aliases, generic parameters, and assertions—is stripped completely from the emitted JavaScript. Consequently, interfaces do not exist at runtime and cannot be tested with typeof or instanceof.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface Point {
  x: number;
  y: number;
}

function distanceFromOrigin(p: Point): number {
  return Math.hypot(p.x, p.y);
}

// توافق هيكلي: لا "implements Point" صريح لازم
const gpsCoordinate = { x: 3, y: 4, altitude: 120 };
console.log(distanceFromOrigin(gpsCoordinate));

// بعد محو أنواع، JavaScript مصدر ببساطة:
// function distanceFromOrigin(p) {
//   return Math.hypot(p.x, p.y);
// }`,
          explanation: {
            ar: "قبلت الدالة كائن gpsCoordinate رغم احتوائه على خاصية إضافية altitude لأنه يستوفي بنية Point المطلوبة، وتُمحى الواجهة بالكامل في مخرج JS.",
            en: "The function accepts gpsCoordinate despite its extra altitude property because it satisfies Point's required shape; the interface is erased entirely in the emitted JS.",
          },
          expectedOutput: "5",
        },
      },
      {
        title: {
          ar: "2. بنية tsconfig.json وخيارات المترجم الأساسية",
          en: "2. tsconfig.json Architecture and Core Compiler Options",
        },
        paragraphs: {
          ar: [
            "يتحكم target في مستوى صياغة JavaScript التي سيُصدرها المترجم والمكتبات المعيارية المتاحة افتراضيًا. أما module وmoduleResolution فيضبطان صيغة الاستيراد والتصدير وطريقة بحث المترجم عن المسارات داخل node_modules.",
            "عند استخدام أداة تحزيم خارجية (مثل Vite أو Next.js أو esbuild)، غالبًا ما نضبط noEmit: true ليتولى tsc مهمة فحص الأنواع فقط بينما تتكفل أداة التحزيم بإنتاج الحزمة النهائية.",
          ],
          en: [
            "The target option governs which ECMAScript syntax level tsc emits and which built-in standard library declarations are included by default. Meanwhile, module and moduleResolution control emitted import/export syntax and how specifiers are resolved inside node_modules.",
            "When an external bundler (such as Vite, Next.js, or esbuild) handles compilation, setting noEmit: true lets tsc focus exclusively on rigorous type checking while the bundler produces optimized output.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// tsconfig.json موصى TypeScript 5.x (تطبيق بمجمّع)
const tsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "ESNext",
    moduleResolution: "bundler",
    lib: ["ES2022", "DOM", "DOM.Iterable"],
    strict: true,
    noUncheckedIndexedAccess: true,
    noImplicitOverride: true,
    skipLibCheck: true,
    isolatedModules: true,
    noEmit: true,
  },
  include: ["src"],
  exclude: ["node_modules", "dist"],
} as const;

console.log(tsconfig.compilerOptions.target, tsconfig.compilerOptions.strict);`,
          explanation: {
            ar: "يمثل هذا التكوين نقطة انطلاق حديثة لتطبيقات TypeScript 5.x، إذ يوازن بين الصرامة العالية والتوافق مع أدوات البناء السريعة.",
            en: "This configuration provides a modern TypeScript 5.x baseline balancing strict type safety with compatibility for fast single-file bundlers.",
          },
          expectedOutput: "ES2022 true",
        },
        table: {
          title: {
            ar: "مقارنة خيارات tsconfig.json الجوهرية",
            en: "Comparison of Essential tsconfig.json Options",
          },
          headers: {
            ar: ["الخيار", "القيمة الموصى بها", "الأثر العملي"],
            en: ["Option", "Recommended Value", "Practical Impact"],
          },
          rows: [
            {
              cellsAr: [
                "target",
                "ES2022",
                "يضبط حداثة الشيفرة المصدَّرة والميزات القياسية المتاحة دون تحويل مفرط.",
              ],
              cellsEn: [
                "target",
                "ES2022",
                "Controls emitted syntax level and default stdlib features without unnecessary downleveling.",
              ],
            },
            {
              cellsAr: [
                "moduleResolution",
                "bundler / NodeNext",
                "يحدد خوارزمية حل المسارات بين حزم node_modules والملفات النسبية.",
              ],
              cellsEn: [
                "moduleResolution",
                "bundler / NodeNext",
                "Selects the path-resolution algorithm for node_modules packages and relative imports.",
              ],
            },
            {
              cellsAr: [
                "noImplicitAny",
                "true (ضمن strict)",
                "يمنع افتراض النوع any بصمت عند غياب التحديد الصريح أو تعذر الاستنتاج.",
              ],
              cellsEn: [
                "noImplicitAny",
                "true (via strict)",
                "Prevents silent fallback to any when a parameter or variable lacks an inferred type.",
              ],
            },
            {
              cellsAr: [
                "strictNullChecks",
                "true (ضمن strict)",
                "يفصل null وundefined عن بقية الأنواع ويلزمك بفحصهما قبل الاستخدام.",
              ],
              cellsEn: [
                "strictNullChecks",
                "true (via strict)",
                "Separates null and undefined from every other type, preventing null-dereference bugs.",
              ],
            },
            {
              cellsAr: [
                "noUncheckedIndexedAccess",
                "true",
                "يضيف undefined لنتائج الوصول بالفهرس في المصفوفات والكائنات المفهرسة.",
              ],
              cellsEn: [
                "noUncheckedIndexedAccess",
                "true",
                "Adds undefined to indexed reads on arrays and record maps to catch out-of-bounds bugs.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. خيارات الوضع الصارم: strict وnoUncheckedIndexedAccess",
          en: "3. Strict-Mode Flags: strict and noUncheckedIndexedAccess",
        },
        paragraphs: {
          ar: [
            "تُفعّل الراية strict: true حزمة من الفحوص الصارمة دفعةً واحدة، أبرزها noImplicitAny وstrictNullChecks وstrictFunctionTypes وstrictBindCallApply وnoImplicitThis. البدء بها منذ اليوم الأول أقل كلفةً بكثير من تفعيلها لاحقًا فوق آلاف الأسطر.",
            "ومع ذلك، لا تشمل strict خيار noUncheckedIndexedAccess الذي يجعل الوصول إلى arr[i] يعيد T | undefined بدلًا من T. تفعيل هذا الخيار يحمي البرنامج من أخطاء الفهارس الخارجة عن الحدود والتي تُعد سببًا شائعًا للاستثناءات وقت التشغيل.",
          ],
          en: [
            "Setting strict: true activates a family of high-value checks together—most notably noImplicitAny, strictNullChecks, strictFunctionTypes, strictBindCallApply, and noImplicitThis. Enabling it from day one is vastly cheaper than retrofitting it onto thousands of lines later.",
            "Even strict: true does not turn on noUncheckedIndexedAccess, which types arr[i] as T | undefined instead of T. Turning it on forces explicit presence checks on dynamic lookups and eliminates a major class of runtime TypeError crashes.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// بـstrict: true وnoUncheckedIndexedAccess: true
function firstUpper(names: readonly string[]): string {
  const first = names[0]; // مستنتج string | undefined
  if (first === undefined) {
    return "EMPTY";
  }
  return first.toUpperCase();
}

// أنواع وسائط صريحة تمنع أخطاء noImplicitAny
function formatScore(score: number | null): string {
  if (score === null) {
    return "N/A";
  }
  return score.toFixed(1);
}

console.log(firstUpper(["sara", "omar"]), formatScore(null));`,
          explanation: {
            ar: "تُظهر الدالتان كيف يفرض strictNullChecks وnoUncheckedIndexedAccess معالجة حالات الغياب صراحةً قبل استدعاء توابع مثل toUpperCase أو toFixed.",
            en: "Both functions show how strictNullChecks and noUncheckedIndexedAccess enforce explicit absence checks before calling methods like toUpperCase or toFixed.",
          },
          expectedOutput: "SARA N/A",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: محو الأنواع لا يحمي من البيانات غير الموثوقة",
            en: "Security Note: Type Erasure Does Not Validate Untrusted Data",
          },
          body: {
            ar: "الاعتماد على strict: true وحده لا يمنع تمرير حمولات JSON مشوّهة من API خارجي وقت التشغيل. لا تعطّل الفحوص باستخدام any أو تحويلات as العمياء عند حدود الشبكة؛ تحقّق من البيانات وقت التشغيل باستخدام مخططات تحقق صريحة.",
            en: "Strict compiler flags alone cannot stop malformed JSON payloads from external APIs at runtime. Never silence compiler errors with any or blind as casts at network boundaries; validate untrusted inputs at runtime with explicit schema checks.",
          },
        },
      },
      {
        title: {
          ar: "4. أساسيات الترحيل التدريجي من JavaScript إلى TypeScript",
          en: "4. Incremental JavaScript to TypeScript Migration Basics",
        },
        paragraphs: {
          ar: [
            "لا يتطلب اعتماد TypeScript إعادة كتابة المستودع كاملًا. يمكنك البدء بتفعيل allowJs: true للسماح باستيراد ملفات .js جنبًا إلى جنب مع .ts، ثم إضافة تعليق // @ts-check أعلى الملفات الحرجة للاستفادة من فحص الأنواع عبر JSDoc.",
            "بعد ذلك، استخدم حزم تعريفات الأنواع (@types/*) للمكتبات الخارجية، وحوّل الوحدات الطرفية (الأدوات المساعدة ونماذج البيانات) أولًا قبل طبقة الواجهة والخدمات المعقدة.",
          ],
          en: [
            "Adopting TypeScript does not require rewriting an entire repository overnight. Start with allowJs: true so .js and .ts files coexist cleanly, then add // comments @ts-check for units JavaScript critical for earning a base type check JSDoc immediately.",
            "Install @types/* declaration packages for third-party dependencies, and migrate leaf modules—pure utilities and domain models—before tackling complex orchestration layers or UI trees.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `// خطوة 1: ملف JS نقي بـJSDoc + // @ts-check
// @ts-check
/**
 * @param {number} subtotal
 * @param {number} taxRate
 * @returns {number}
 */
export function calculateTotalJs(subtotal, taxRate) {
  return Number((subtotal * (1 + taxRate)).toFixed(2));
}

// خطوة 2: رُحّل لـ.ts بأنواع صارمة
export function calculateTotalTs(subtotal: number, taxRate: number): number {
  return Number((subtotal * (1 + taxRate)).toFixed(2));
}

console.log(calculateTotalTs(100, 0.15));`,
          explanation: {
            ar: "يوضح المثال الانتقال السلس من توثيق JSDoc المفحوص بـ @ts-check إلى دالة TypeScript أصلية دون تغيير سلوك وقت التشغيل.",
            en: "The example illustrates the smooth transition from @ts-check JSDoc annotations to native TypeScript syntax without altering runtime behavior.",
          },
          expectedOutput: "115",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تجاهل skipLibCheck مقابل إخفاء أخطاء مشروعك",
          en: "Confusing skipLibCheck with Disabling Project Checks",
        },
        body: {
          ar: "خيار skipLibCheck: true يتجاوز فحص ملفات التعريف .d.ts القادمة من node_modules فقط لتسريع البناء وتفادي تعارضات المكتبات الخارجية، لكنه لا يوقف فحص شيفرة تطبيقك. لا تخلط بينه وبين تعطيل strict أو استخدام @ts-nocheck.",
          en: "skipLibCheck: true only skips checking third-party .d.ts files in node_modules to speed up builds and avoid library conflicts; it never disables checking your own code. Never treat it as a substitute for strict mode or abuse @ts-nocheck.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اعتبار الفهرسة الآمنة أمرًا مضمونًا بدون noUncheckedIndexedAccess",
          en: "Assuming Indexed Reads Are Always Defined",
        },
        body: {
          ar: "من دون noUncheckedIndexedAccess، يفترض المترجم أن items[10] يعيد عنصرًا صالحًا حتى لو كانت المصفوفة فارغة. فعّل هذا الخيار في المشاريع الجديدة لتفادي أخطاء Cannot read properties of undefined.",
          en: "Without noUncheckedIndexedAccess, tsc assumes items[10] always yields a defined element even on an empty array. Enable this flag in new projects to catch Cannot read properties of undefined bugs at compile time.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تصميم tsconfig.json لتطبيق Node.js حديث",
          en: "Exercise 1: Author a Modern Node.js tsconfig.json",
        },
        prompt: {
          ar: "أعدّ كائن إعداد tsconfig.json مناسب لمشروع مكتبة تعمل على Node.js 22 باستخدام ESM، مع تفعيل أقصى درجات الأمان للمصفوفات والقيم الفارغة.",
          en: "Create a tsconfig.json configuration object tailored for a Node.js 22 ESM library with strict null safety and safe indexed access.",
        },
        requirements: {
          ar: [
            "ضبط target وmodule وmoduleResolution لتتوافق مع Node.js الحديث.",
            "تفعيل strict وnoUncheckedIndexedAccess وdeclaration.",
            "تحديد مجلد الإخراج outDir ومجلد المصدر rootDir.",
          ],
          en: [
            "Set target, module, and moduleResolution for native modern Node.js ESM.",
            "Enable strict, noUncheckedIndexedAccess, and declaration.",
            "Specify outDir and rootDir directories.",
          ],
        },
        hint: {
          ar: "استخدم \"NodeNext\" لكلٍّ من module وmoduleResolution عند استهداف Node.js مباشرةً دون أداة تحزيم.",
          en: "Use \"NodeNext\" for both module and moduleResolution when targeting Node.js directly without a bundler.",
        },
        solution: {
          language: "typescript",
          code: `export const nodeLibraryTsconfig = {
  compilerOptions: {
    target: "ES2022",
    module: "NodeNext",
    moduleResolution: "NodeNext",
    rootDir: "src",
    outDir: "dist",
    declaration: true,
    sourceMap: true,
    strict: true,
    noUncheckedIndexedAccess: true,
    exactOptionalPropertyTypes: true,
    skipLibCheck: true,
  },
  include: ["src/**/*.ts"],
  exclude: ["node_modules", "dist", "**/*.test.ts"],
} as const;`,
          explanation: {
            ar: "تضمن NodeNext توافق صيغة الاستيراد وحقلي exports في package.json مع Node.js الفعلي، وتولّد declaration ملفات .d.ts للمستهلكين.",
            en: "NodeNext keeps import specifiers and package.json exports aligned with real Node.js resolution rules, while declaration emits .d.ts files for library consumers.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إصلاح دالة تحت strictNullChecks وnoUncheckedIndexedAccess",
          en: "Exercise 2: Fix a Function Under strictNullChecks and noUncheckedIndexedAccess",
        },
        prompt: {
          ar: "أعد كتابة دالة getPrimaryEmail لتستقبل قائمة عناوين بريد وتعيد أول بريد بعد إزالة المسافات وتحويله لأحرف صغيرة، أو null إذا لم تتوفر قيمة صالحة.",
          en: "Rewrite getPrimaryEmail so it accepts an array of emails and returns the trimmed lowercase first email, or null when no valid entry exists.",
        },
        requirements: {
          ar: [
            "عدم استخدام any أو معامل التأكيد غير الفارغ (!).",
            "معالجة احتمال كون العنصر الأول undefined أو نصًا فارغًا.",
          ],
          en: [
            "Avoid any and the non-null assertion operator (!).",
            "Handle the first element being undefined or whitespace-only.",
          ],
        },
        hint: {
          ar: "تذكّر أن نوع emails[0] مع noUncheckedIndexedAccess هو string | undefined.",
          en: "Remember that emails[0] has type string | undefined when noUncheckedIndexedAccess is enabled.",
        },
        solution: {
          language: "typescript",
          code: `export function getPrimaryEmail(emails: readonly string[]): string | null {
  const first = emails[0];
  if (first === undefined) {
    return null;
  }
  const normalized = first.trim().toLowerCase();
  return normalized.length > 0 ? normalized : null;
}

console.log(getPrimaryEmail(["  Student@Sanad.edu "]));
console.log(getPrimaryEmail([]));`,
          explanation: {
            ar: "التحقق الصريح من undefined ثم طول السلسلة النصية يرضي المترجم ويضمن سلوكًا حتميًا وقت التشغيل.",
            en: "Explicitly guarding against undefined and empty strings satisfies strict compiler checks and guarantees deterministic runtime behavior.",
          },
        },
      },
    ],
    takeawaysAr: [
      "TypeScript تفحص الأنواع وقت الترجمة فقط ثم تمحو جميع التعليقات النوعية من JavaScript الناتجة.",
      "التصنيف البنيوي يعني أن توافق الشكل (الخصائص وأنواعها) أهم من اسم الواجهة أو الصنف.",
      "تفعيل strict: true وnoUncheckedIndexedAccess مبكرًا يمنع معظم أخطاء null والفهارس الخارجة عن الحدود.",
      "اضبط moduleResolution على bundler مع أدوات التحزيم، وعلى NodeNext مع Node.js المباشر.",
      "الترحيل التدريجي عبر allowJs و@ts-check أقل مخاطرة من إعادة الكتابة الكاملة دفعةً واحدة.",
    ],
    takeawaysEn: [
      "TypeScript performs static checking exclusively at compile time and erases all type syntax from emitted JavaScript.",
      "Structural typing checks shape compatibility (properties and their types) rather than declared names.",
      "Enabling strict: true and noUncheckedIndexedAccess early eliminates most null-dereference and out-of-bounds bugs.",
      "Choose moduleResolution: \"bundler\" for bundler workflows and \"NodeNext\" for native Node.js.",
      "Incremental migration using allowJs and @ts-check is far safer than a big-bang rewrite.",
    ],
    glossary: [
      {
        term: "Structural Typing",
        definition: {
          ar: "نظام تصنيف يحدد توافق نوعين بناءً على تطابق بنيتهما (الخصائص والأنواع) لا على اسميهما.",
          en: "A type system where assignability is determined by matching shape (properties and types) rather than nominal type names.",
        },
      },
      {
        term: "Type Erasure",
        definition: {
          ar: "عملية إزالة جميع أنواع وتعريفات TypeScript بالكامل عند إصدار ملفات JavaScript النهائية.",
          en: "The removal of all TypeScript type annotations and declarations when emitting runnable JavaScript.",
        },
      },
      {
        term: "noUncheckedIndexedAccess",
        definition: {
          ar: "خيار في tsconfig.json يضيف undefined إلى نوع نتيجة الوصول بالفهرس في المصفوفات والكائنات المفهرسة.",
          en: "A compiler option that adds undefined to the result type of indexed reads on arrays and index-signature objects.",
        },
      },
      {
        term: "noImplicitAny",
        definition: {
          ar: "خيار يمنع المترجم من منح المعاملات والمتغيرات النوع any تلقائيًا عند تعذر استنتاج نوع دقيق.",
          en: "A compiler flag that raises an error whenever an expression or parameter would silently fall back to the any type.",
        },
      },
      {
        term: "moduleResolution",
        definition: {
          ar: "آلية بحث مترجم TypeScript عن ملفات الوحدات عند معالجة عبارات import وexport.",
          en: "The strategy tsc uses to locate target files when resolving import and export specifiers.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `interface CourseConfig {
  readonly code: string;
  readonly target: "ES2022";
  readonly strict: boolean;
}

const config: CourseConfig = {
  code: "TS-101",
  target: "ES2022",
  strict: true,
};

function describeConfig(cfg: { code: string; strict: boolean }): string {
  return \`\${cfg.code} (strict=\${cfg.strict})\`;
}

// كتابة هيكلية تقبل CourseConfig لأنه يعرض code وstrict
console.log(describeConfig(config));`,
    quiz: [
      {
        questionAr: "ماذا يحدث لواجهة interface في TypeScript عند ترجمة الشيفرة إلى JavaScript؟",
        questionEn: "What happens to a TypeScript interface when code is compiled to JavaScript?",
        optionsAr: [
          "تتحول إلى class فارغ وقت التشغيل",
          "تُمحى بالكامل ولا يظهر لها أثر في ملف JavaScript الناتج",
          "تُحفظ داخل كائن Proxy للتحقق التلقائي",
          "تتحول إلى دالة Object.freeze",
        ],
        optionsEn: [
          "It compiles into an empty runtime class",
          "It is completely erased and leaves no output in emitted JavaScript",
          "It is wrapped in a Proxy for automatic runtime validation",
          "It compiles into an Object.freeze helper",
        ],
        answer: 1,
        explanationAr:
          "تعتمد TypeScript على محو الأنواع (Type Erasure)؛ لذا تُستخدم الواجهات أثناء الفحص الساكن فقط وتُحذف من المخرج.",
        explanationEn:
          "TypeScript uses type erasure: interfaces exist strictly for static analysis and are stripped from emitted JavaScript.",
      },
      {
        questionAr: "أي خيار في tsconfig.json يضيف undefined تلقائيًا عند قراءة عنصر مصفوفة عبر arr[index]؟",
        questionEn: "Which tsconfig.json flag automatically adds undefined when reading arr[index]?",
        optionsAr: ["skipLibCheck", "noImplicitThis", "noUncheckedIndexedAccess", "isolatedModules"],
        optionsEn: ["skipLibCheck", "noImplicitThis", "noUncheckedIndexedAccess", "isolatedModules"],
        answer: 2,
        explanationAr:
          "خيار noUncheckedIndexedAccess غير مفعّل تلقائيًا ضمن strict: true، ويُضاف لحماية الوصول الديناميكي بالفهرس.",
        explanationEn:
          "noUncheckedIndexedAccess is not part of strict: true by default and specifically guards dynamic index lookups.",
      },
      {
        questionAr: "ما القيمة الأنسب لـ moduleResolution في تطبيق React حديث يُبنى عبر Vite أو Next.js؟",
        questionEn: "Which moduleResolution value best fits a modern Vite or Next.js application?",
        optionsAr: ["classic", "bundler", "amd", "umd"],
        optionsEn: ["classic", "bundler", "amd", "umd"],
        answer: 1,
        explanationAr:
          "صُمِّم الوضع bundler في TypeScript 5.x لمطابقة سلوك أدوات التحزيم الحديثة التي تدعم exports وملحقات الاستيراد المرنة.",
        explanationEn:
          "bundler mode in TypeScript 5.x matches how modern bundlers resolve package.json exports and extensionless imports.",
      },
      {
        questionAr: "ماذا يعني أن TypeScript تتبع التصنيف البنيوي (Structural Typing)؟",
        questionEn: "What does it mean that TypeScript uses structural typing?",
        optionsAr: [
          "لا يُسمح بتمرير الكائنات إلا إذا ورثت من نفس الفئة الأب",
          "يتحدد التوافق بمطابقة شكل الكائن وخصائصه لا باسم نوعه",
          "يجب كتابة اسم الواجهة في كل ملف يستوردها",
          "لا يدعم المترجم القيم الأولية مثل number أو string",
        ],
        optionsEn: [
          "Objects are compatible only if they inherit from the same base class",
          "Compatibility is determined by matching shape and properties rather than type name",
          "Every importing file must redeclare the interface name",
          "The compiler does not support primitive types like number or string",
        ],
        answer: 1,
        explanationAr:
          "في التصنيف البنيوي يكفي أن يمتلك الكائن الخصائص المطلوبة بأنواع متوافقة ليُقبل مكان النوع المتوقع.",
        explanationEn:
          "Under structural typing, any value exposing the required properties with compatible types satisfies the target type.",
      },
    ],
  },
  {
    slug: "typescript-primitives-inference",
    titleAr: "الأنواع الأساسية والاستنتاج وunknown مقابل any",
    titleEn: "Primitive Types, Inference, and unknown vs any",
    summaryAr:
      "إتقان الأنواع الأولية والمصفوفات والصفوف الثابتة، وفهم استنتاج النوع، والتمييز الصارم بين any وunknown وnever وvoid واستخدام as const وsatisfies.",
    summaryEn:
      "Master primitives, arrays, readonly tuples, type inference, the critical difference between any and unknown, never vs void, as const, and satisfies.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/everyday-types.html",
    prerequisitesAr: [
      "إتمام درس إعداد TypeScript وبنية tsconfig.json.",
      "معرفة الأنواع الأساسية في JavaScript مثل string وnumber وboolean وnull وundefined.",
    ],
    prerequisitesEn: [
      "Completion of the TypeScript setup and tsconfig.json lesson.",
      "Familiarity with JavaScript primitives such as string, number, boolean, null, and undefined.",
    ],
    objectivesAr: [
      "استخدام الأنواع الأولية والمصفوفات والصفوف (Tuples) والمعدّل readonly بدقة.",
      "ترك المترجم يستنتج الأنواع حيث يكون ذلك واضحًا وتضييق القيم الحرفية باستخدام as const.",
      "استبدال any غير الآمن بـ unknown مع التحقق الصريح قبل التعامل مع القيم.",
      "توظيف المعامل satisfies للتحقق من توافق الشكل دون فقدان دقة النوع المستنتج.",
    ],
    objectivesEn: [
      "Accurately type primitives, arrays, tuples, and readonly collections.",
      "Leverage type inference idiomatically and freeze literal types with as const.",
      "Replace unsafe any annotations with unknown guarded by explicit runtime checks.",
      "Use the satisfies operator to validate structure without widening inferred literal types.",
    ],
    explanationAr: [
      "ترث TypeScript الأنواع الأولية الأساسية من JavaScript: string وnumber وboolean وbigint وsymbol وnull وundefined. وتسمح بتمثيل القوائم المتجانسة عبر T[] أو Array<T>، والقوائم ذات الطول والمواضع الثابتة عبر الصفوف (Tuples) مثل [number, number]. كما يمنح المعدّل readonly حمايةً وقت الترجمة تمنع التعديل العرضي على عناصر المصفوفات أو الصفوف.",
      "يستنتج المترجم أنواع المتغيرات تلقائيًا من قيمتها الابتدائية؛ فالتعريف const count = 5 يُستنتج كنوع حرفي 5 بينما let count = 5 يتوسع إلى number. هذه الميزة تحافظ على نقاء الشيفرة وتجنّب الحشو الزائد بالأنواع الواضحة.",
      "تُشكّل any وunknown قطبين متعاكسين: فـ any تعطل فحص الأنواع بالكامل وتسمح باستدعاء أي خاصية دون اعتراض، ما ينشر الأخطاء في بقية المشروع. أما unknown فهي النوع الأعلى الآمن (Safe Top Type): يمكنها استقبال أي قيمة، لكن المترجم يمنع استخدامها قبل إثبات نوعها الفعلي عبر شرط تحقق أو دالة فحص.",
      "يوفر إصدار TypeScript الحديث أدوات متقدمة للتحكم في التوسع النوعي: إذ يحوّل as const القيم الحرفية والكائنات إلى ثوابت عميقة (readonly)، بينما يتحقق المعامل satisfies من توافق قيمة مع نوع مستهدف مع الإبقاء على أدق نوع ممكن مستنتج لتلك القيمة.",
    ],
    explanationEn: [
      "TypeScript mirrors JavaScript's primitive types—string, number, boolean, bigint, symbol, null, and undefined—and adds expressive syntax for homogeneous arrays (T[] or Array<T>) and fixed-length positional tuples such as [number, number]. Prefixing a collection with readonly prevents accidental mutations at compile time.",
      "Type inference automatically deduces variable types from initializers: const count = 5 narrows to the literal type 5, whereas let count = 5 widens to number. Relying on inference keeps code concise while preserving complete static safety where types are already obvious.",
      "any and unknown sit at opposite ends of type safety. any opts out of the type checker completely, allowing arbitrary property access and letting defects leak across module boundaries. unknown is the safe top type: it accepts any value, yet forbids operations on it until you narrow its type with an explicit check.",
      "Modern TypeScript 5.x adds precise inference tools: as const freezes object and array literals into deeply readonly literal types, while the satisfies operator verifies that an expression matches a contract without discarding its more specific inferred type.",
    ],
    sections: [
      {
        title: {
          ar: "1. الأنواع الأولية والمصفوفات والصفوف مع readonly",
          en: "1. Primitives, Arrays, Tuples, and readonly",
        },
        paragraphs: {
          ar: [
            "تمثل الصفوف (Tuples) عقودًا دقيقة لقيم متجاورة بترتيب ثابت، مثل إحداثيات الخريطة [lat, lng] أو نتيجة عملية غير متزامنة. وبإضافة readonly تصبح المجموعة غير قابلة للدفع أو التعديل عبر push أو pop.",
            "انتبه إلى عدم استخدام الأنواع الكائنية بحرف كبير مثل String أو Number أو Boolean، بل استخدم دائمًا الصيغ الأولية بأحرف صغيرة.",
          ],
          en: [
            "Tuples express fixed-length positional contracts such as geographic coordinates [lat, lng] or labeled key-value pairs. Adding readonly forbids mutating methods like push, pop, or splice at compile time.",
            "Always prefer lowercase primitive types (string, number, boolean) over their boxed wrapper object counterparts (String, Number, Boolean).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `const courseCode: string = "TS-101";
const credits: number = 3;
const isPublished: boolean = true;

const tags: readonly string[] = ["typescript", "strict", "web"];
// tags.push("extra"); // خطأ ترجمة: خاصية 'push' غير موجودة على readonly string[]

type Coordinate = readonly [lat: number, lng: number];
const sanaa: Coordinate = [15.3694, 44.1910];

console.log(courseCode, credits, isPublished, tags.length, sanaa[0]);`,
          explanation: {
            ar: "يوضح المثال تسمية عناصر الصفّ (lat, lng) لرفع وضوح الشيفرة، واستخدام readonly لمنع التعديل العرضي.",
            en: "The example uses labeled tuple elements (lat, lng) for readability and readonly to prevent accidental mutation.",
          },
          expectedOutput: "TS-101 3 true 3 15.3694",
        },
      },
      {
        title: {
          ar: "2. مخاطر any وأمان unknown ومفهوما void وnever",
          en: "2. any Hazards, unknown Safety, void, and never",
        },
        paragraphs: {
          ar: [
            "استخدام any بمثابة تعطيل صامت لمترجم TypeScript؛ فحتى القيمة القادمة من JSON.parse تعيد any تقليديًا. الحل الهندسي السليم هو تحويل ناتج المدخلات الخارجية فورًا إلى unknown ثم فحصه.",
            "يُستخدم void لوصف دالة لا تعيد قيمة مفيدة للمستدعي، بينما يصف never نوع القيمة التي يستحيل الوصول إليها (كدالة ترمي استثناءً دائمًا أو حلقة لا تنتهي).",
          ],
          en: [
            "Typing a value as any silently turns off type checking for every expression touching it—even JSON.parse returns any in the standard library. Immediately assigning external data to unknown forces you to prove its structure before use.",
            "void signals that a function's return value is intentionally ignored, whereas never represents an unreachable state such as a function that always throws an error or loops forever.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `function fail(message: string): never {
  throw new Error(message);
}

function logBanner(text: string): void {
  console.log(\`[INFO] \${text}\`);
}

function parseSafeJson(raw: string): unknown {
  return JSON.parse(raw);
}

const payload = parseSafeJson('{"user":"amira"}');
if (typeof payload === "object" && payload !== null && "user" in payload) {
  const user = (payload as { user: unknown }).user;
  if (typeof user === "string") {
    logBanner(\`Loaded user: \${user}\`);
  } else {
    fail("Invalid user field");
  }
}`,
          explanation: {
            ar: "بدأت القيمة payload بنوع unknown، ولم نصل إلى user إلا بعد التحقق من كونها كائنًا غير فارغ ثم التحقق من أن الحقل نص.",
            en: "payload enters as unknown and its user field is only used after proving the value is a non-null object whose user property is a string.",
          },
          expectedOutput: "[INFO] Loaded user: amira",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: تجنّب any وas على مخرجات الشبكة",
            en: "Security Warning: Avoid any and Blind as Casts on Network Input",
          },
          body: {
            ar: "لا تعامل جسم الاستجابة القادمة من fetch أو JSON.parse بنوع any أو عبر (data as User) مباشرةً؛ فقد يرسل خادم خارجي أو مهاجم حقولًا مفقودة أو بأنواع مختلفة تؤدي إلى أخطاء وقت التشغيل أو ثغرات حقن. استقبلها كـ unknown وتحقق منها فعليًا.",
            en: "Never cast fetch or JSON.parse payloads straight to User with as or leave them as any. Untrusted sources can return missing or wrong-typed fields causing runtime crashes or logic flaws. Type them as unknown and validate at runtime.",
          },
        },
      },
      {
        title: {
          ar: "3. مقارنة الأنواع الخاصة: any وunknown وvoid وnever",
          en: "3. Comparing Special Types: any, unknown, void, and never",
        },
        paragraphs: {
          ar: [
            "يسهل الخلط بين هذه الأنواع الأربعة في بداية رحلة تعلم TypeScript، لكن لكل منها دورًا محددًا في نظرية الأنواع والهندسة البرمجية اليومية.",
          ],
          en: [
            "Beginners frequently confuse these four special types, yet each serves a distinct role in type theory and everyday engineering.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين any وunknown وvoid وnever",
            en: "Quick Comparison of any, unknown, void, and never",
          },
          headers: {
            ar: ["النوع", "قابلية الإسناد إليه", "الاستخدام المباشر", "الاستعمال الموصى به"],
            en: ["Type", "Accepts Any Value?", "Direct Member Access?", "Recommended Use"],
          },
          rows: [
            {
              cellsAr: ["any", "نعم", "مسموح (غير آمن)", "يُتجنَّب قدر الإمكان إلا عند الترحيل المؤقت"],
              cellsEn: ["any", "Yes", "Allowed (unsafe)", "Avoid except as a brief migration escape hatch"],
            },
            {
              cellsAr: ["unknown", "نعم", "ممنوع قبل التضييق", "حدود API وJSON.parse وأخطاء catch"],
              cellsEn: ["unknown", "Yes", "Forbidden until narrowed", "API boundaries, JSON.parse, and catch blocks"],
            },
            {
              cellsAr: ["void", "لا (undefined)", "لا", "تواقيع الدوال التي لا تعيد قيمة"],
              cellsEn: ["void", "No (undefined)", "No", "Functions whose return value is unused"],
            },
            {
              cellsAr: ["never", "لا شيء", "غير قابل للوصول", "الدوال التي ترمي خطأً وفحص الشمولية"],
              cellsEn: ["never", "Nothing", "Unreachable", "Always-throwing helpers and exhaustiveness checks"],
            },
          ],
        },
      },
      {
        title: {
          ar: "4. الدقة القصوى مع as const والمعامل satisfies",
          en: "4. Precision Inference with as const and satisfies",
        },
        paragraphs: {
          ar: [
            "تؤدي as const إلى منع توسع الأنواع الحرفية وجعل جميع الخصائص والعناصر readonly بشكل عميق. يفيد ذلك في تعريف جداول المسارات أو الأدوار أو قوائم الخيارات الثابتة.",
            "أما المعامل satisfies (منذ TypeScript 4.9) فيحل معضلة قديمة: يتيح لك التأكد من مطابقة كائن لنوع Record أو واجهة معيّنة دون مسح أسماء المفاتيح الدقيقة أو أنواع القيم الفرعية المستنتجة.",
          ],
          en: [
            "as const prevents literal type widening and marks every nested property or array element deeply readonly—ideal for route tables, role lists, and configuration enums.",
            "The satisfies operator (TypeScript 4.9+) solves a classic trade-off: it checks that an expression conforms to a target type without discarding its narrow inferred keys or value types.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `const ROLES = ["admin", "instructor", "student"] as const;
type Role = (typeof ROLES)[number]; // "admin" | "instructor" | "student"

type Palette = Record<string, string | [number, number, number]>;

const theme = {
  primary: "#0f766e",
  accent: [234, 88, 12],
} satisfies Palette;

// بسبب satisfies، TypeScript ما زال يعرف theme.primary string
// وtheme.accent [number, number, number]
console.log(theme.primary.toUpperCase(), theme.accent[0], ROLES.length);`,
          explanation: {
            ar: "لو كتبنا theme: Palette لفقد المترجم معرفة أن theme.primary هو string بالتحديد، لكن satisfies احتفظت بالدقة وتحققَت من العقد معًا.",
            en: "Annotating theme: Palette would widen theme.primary to string | [number, number, number], whereas satisfies validates the contract while keeping the exact type.",
          },
          expectedOutput: "#0F766E 234 3",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "توسيع النوع غير المقصود باستخدام let",
          en: "Unintended Literal Widening with let",
        },
        body: {
          ar: "عند كتابة let method = \"GET\" يستنتج المترجم النوع string لا \"GET\"، وقد يفشل تمريره لدالة تتوقع \"GET\" | \"POST\". استخدم const أو as const أو نوعًا حرفيًا صريحًا.",
          en: "Declaring let method = \"GET\" widens the type to string, which fails when passed to a function expecting \"GET\" | \"POST\". Use const, as const, or an explicit annotation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التكرار غير المفيد للأنواع المستنتجة",
          en: "Over-Annotating Obvious Inferred Types",
        },
        body: {
          ar: "كتابة const count: number = 0 تضيف ضجيجًا بصريًا دون فائدة أمنية لأن المترجم يستنتجها بدقة. ركّز على كتابة الأنواع الصريحة في معاملات الدوال وقيم الإرجاع العامة وعند حدود البيانات.",
          en: "Writing const count: number = 0 adds noise without extra safety. Reserve explicit annotations for function parameters, exported return types, and external boundaries.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارئ آمن لحالة الخطأ في كتلة catch",
          en: "Exercise 1: Safe Error Message Extractor for catch Blocks",
        },
        prompt: {
          ar: "اكتب دالة getErrorMessage تستقبل err من النوع unknown وتعيد رسالة الخطأ النصية بأمان سواء أكان الخطأ كائن Error أو سلسلة نصية أو أي قيمة أخرى.",
          en: "Write a getErrorMessage function accepting err: unknown and safely returning a string whether err is an Error instance, a string, or another value.",
        },
        requirements: {
          ar: [
            "المدخل يجب أن يكون من النوع unknown.",
            "ممنوع استخدام any أو as Error.",
            "إرجاع \"Unknown error\" عند عدم تطابق الحالات المعروفة.",
          ],
          en: [
            "Parameter must be typed as unknown.",
            "Do not use any or as Error.",
            "Return \"Unknown error\" as the fallback.",
          ],
        },
        hint: {
          ar: "استخدم instanceof Error وtypeof err === \"string\".",
          en: "Check instanceof Error and typeof err === \"string\".",
        },
        solution: {
          language: "typescript",
          code: `export function getErrorMessage(err: unknown): string {
  if (err instanceof Error) {
    return err.message;
  }
  if (typeof err === "string" && err.trim().length > 0) {
    return err;
  }
  return "Unknown error";
}

console.log(getErrorMessage(new Error("Network down")));
console.log(getErrorMessage("Timeout"));
console.log(getErrorMessage(404));`,
          explanation: {
            ar: "تحافظ الدالة على أمان النوع مع unknown وتعالج كافة الحالات المحتملة في كتل catch دون افتراضات خطرة.",
            en: "The function preserves type safety with unknown and cleanly handles every common value thrown into a catch block.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تعريف خريطة مسارات باستخدام satisfies وas const",
          en: "Exercise 2: Route Map with satisfies and as const",
        },
        prompt: {
          ar: "أنشئ كائن ROUTES يحتوي على المسارات home وcourses وlogin بحيث تبدأ كل قيمة بحرف /، وتحقق من ذلك باستخدام satisfies مع إبقاء القيم كأنواع حرفية غير قابلة للتعديل.",
          en: "Create a ROUTES object containing home, courses, and login paths starting with '/', validated with satisfies while keeping readonly literal types.",
        },
        requirements: {
          ar: [
            "استخدام template literal type مثل \`/\${string}\`.",
            "دمج as const مع satisfies.",
            "استخلاص نوع الاتحاد RoutePath لجميع المسارات.",
          ],
          en: [
            "Use a template literal type like \`/\${string}\`.",
            "Combine as const with satisfies.",
            "Derive a RoutePath union type of all path strings.",
          ],
        },
        hint: {
          ar: "الترتيب الصحيح هو: { ... } as const satisfies Record<string, \`/\${string}\`>.",
          en: "Chain them as: { ... } as const satisfies Record<string, \`/\${string}\`>.",
        },
        solution: {
          language: "typescript",
          code: `const ROUTES = {
  home: "/",
  courses: "/courses",
  login: "/login",
} as const satisfies Record<string, \`/\${string}\`>;

type RoutePath = (typeof ROUTES)[keyof typeof ROUTES];

const current: RoutePath = ROUTES.courses;
console.log(current);`,
          explanation: {
            ar: "يتحقق المترجم أن كل مسار يبدأ بشرطة مائلة /، ويستنتج RoutePath كنوع الاتحاد الدقيق \"/\" | \"/courses\" | \"/login\".",
            en: "The compiler verifies every path starts with '/' and infers RoutePath as the exact union \"/\" | \"/courses\" | \"/login\".",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم الأنواع الأولية بأحرف صغيرة دائمًا (string, number, boolean).",
      "اعتمد على استنتاج النوع حيثما يكون واضحًا، واستخدم readonly لحماية المصفوفات والصفوف من التعديل.",
      "استبدل any بـ unknown عند حدود البيانات الخارجية ولا تتعامل معها قبل التضييق.",
      "استخدم void للدوال التي لا تعيد قيمة، وnever للمسارات المستحيلة.",
      "ادمج as const مع satisfies للحصول على تحقق قوي دون فقدان دقة الأنواع الحرفية.",
    ],
    takeawaysEn: [
      "Always use lowercase primitive types (string, number, boolean).",
      "Lean on type inference for obvious values and apply readonly to guard collections against mutation.",
      "Prefer unknown over any at untrusted boundaries and narrow before reading properties.",
      "Use void for functions without a meaningful return value and never for unreachable paths.",
      "Combine as const with satisfies to enforce contracts without losing narrow literal inference.",
    ],
    glossary: [
      {
        term: "Type Inference",
        definition: {
          ar: "قدرة مترجم TypeScript على استنتاج نوع متغير أو تعبير تلقائيًا دون تعليق نوعي صريح.",
          en: "The compiler's ability to automatically determine a value's type without an explicit annotation.",
        },
      },
      {
        term: "unknown",
        definition: {
          ar: "النوع الأعلى الآمن في TypeScript؛ يقبل أي قيمة لكنه يمنع أي عملية عليها قبل التحقق من نوعها.",
          en: "TypeScript's safe top type; accepts any value while forbidding operations until narrowed.",
        },
      },
      {
        term: "never",
        definition: {
          ar: "النوع السفلي الذي لا يقبل أي قيمة ويمثل مسار تنفيذ مستحيل أو حالة غير قابلة للوصول.",
          en: "The bottom type that holds no values, representing unreachable code paths or exhausted cases.",
        },
      },
      {
        term: "satisfies",
        definition: {
          ar: "معامل يتحقق من توافق قيمة مع نوع مستهدف دون توسيع نوعها المستنتج الدقيق.",
          en: "An operator that validates a value conforms to a type without widening its inferred specificity.",
        },
      },
      {
        term: "as const",
        definition: {
          ar: "تأكيد يحوّل القيم والكائنات إلى ثوابت حرفية عميقة غير قابلة للتعديل.",
          en: "A const assertion that narrows literals and marks all nested properties and arrays deeply readonly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `const LEVELS = ["beginner", "intermediate", "advanced"] as const;
type Level = (typeof LEVELS)[number];

const labels = {
  beginner: "مبتدئ",
  intermediate: "متوسط",
  advanced: "متقدم",
} satisfies Record<Level, string>;

function formatLevel(raw: unknown): string {
  if (typeof raw === "string" && (LEVELS as readonly string[]).includes(raw)) {
    return labels[raw as Level];
  }
  return "غير محدد";
}

console.log(formatLevel("advanced"), formatLevel(123));`,
    quiz: [
      {
        questionAr: "ما الفرق الأساسي بين unknown وany في TypeScript؟",
        questionEn: "What is the key difference between unknown and any in TypeScript?",
        optionsAr: [
          "لا يقبل unknown القيم النصية بينما يقبلها any",
          "يفرض unknown التحقق من النوع قبل الاستخدام بينما يعطّل any فحص الأنواع",
          "يُحفظ unknown وقت التشغيل بينما يُمحى any",
          "لا يوجد فرق؛ فهما مترادفان تمامًا",
        ],
        optionsEn: [
          "unknown rejects strings whereas any accepts them",
          "unknown requires narrowing before use whereas any disables type checking",
          "unknown is preserved at runtime whereas any is erased",
          "There is no difference; they are exact aliases",
        ],
        answer: 1,
        explanationAr:
          "كلاهما يقبل أي قيمة، لكن unknown يمنع استدعاء الخصائص أو العمليات حتى تثبت النوع الفعلي للقيمة.",
        explanationEn:
          "Both accept any value, yet unknown forbids member access or operations until the type is explicitly narrowed.",
      },
      {
        questionAr: "ما فائدة استخدام المعامل satisfies بدلًا من التعليق النوعي التقليدي (: Type)؟",
        questionEn: "What advantage does satisfies offer over a standard (: Type) annotation?",
        optionsAr: [
          "يحوّل الكائن تلقائيًا إلى JSON",
          "يتحقق من مطابقة النوع المستهدف مع الحفاظ على دقة النوع المستنتج",
          "يسمح بتجاهل أخطاء strictNullChecks",
          "يُنشئ تحققًا تلقائيًا وقت التشغيل",
        ],
        optionsEn: [
          "It automatically serializes objects to JSON",
          "It checks compatibility with the target type while preserving the narrow inferred type",
          "It disables strictNullChecks errors",
          "It generates automatic runtime validation",
        ],
        answer: 1,
        explanationAr:
          "تمنع satisfies ضياع الأنواع الدقيقة للحقول والمفاتيح، وتكتشف الأخطاء البنيوية وقت الترجمة في آنٍ واحد.",
        explanationEn:
          "satisfies prevents widening away exact literal and field types while still catching structural errors at compile time.",
      },
      {
        questionAr: "أي نوع يجب استخدامه كقيمة إرجاع لدالة ترمي استثناءً دائمًا ولا تعود طبيعيًا؟",
        questionEn: "Which return type accurately describes a function that always throws and never returns normally?",
        optionsAr: ["void", "null", "never", "undefined"],
        optionsEn: ["void", "null", "never", "undefined"],
        answer: 2,
        explanationAr:
          "يمثل never عدم وصول التنفيذ إلى نقطة عودة طبيعية.",
        explanationEn:
          "never accurately represents a function whose control flow never reaches a normal return point.",
      },
      {
        questionAr: "ماذا ينتج عن إضافة as const لمصفوفة const colors = [\"red\", \"blue\"] as const؟",
        questionEn: "What is the inferred type of const colors = [\"red\", \"blue\"] as const?",
        optionsAr: ["string[]", "readonly string[]", "readonly [\"red\", \"blue\"]", "[\"red\" | \"blue\"]"],
        optionsEn: ["string[]", "readonly string[]", "readonly [\"red\", \"blue\"]", "[\"red\" | \"blue\"]"],
        answer: 2,
        explanationAr:
          "تُضيق as const المصفوفة إلى صفٍ ثابت الطول والقيم (readonly tuple) بعناصر حرفية دقيقة.",
        explanationEn:
          "as const narrows the array to a deeply readonly tuple containing exact literal element types.",
      },
    ],
  },
  {
    slug: "typescript-unions-narrowing",
    titleAr: "الأنواع الاتحادية وتضييق النوع",
    titleEn: "Union Types and Control-Flow Narrowing",
    summaryAr:
      "بناء نماذج حالة دقيقة بالأنواع الاتحادية والتقاطعية، والاتحادات المميَّزة، واستخدام typeof وinstanceof وin وحراس النوع المخصصة is، وفحص الشمولية بـ never.",
    summaryEn:
      "Model exact domain states with unions, intersections, and discriminated unions; narrow types using typeof, instanceof, in, custom type predicates, and never exhaustiveness checks.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/narrowing.html",
    prerequisitesAr: [
      "إتقان الأنواع الأساسية والاستنتاج وunknown مقابل any.",
      "معرفة هياكل التحكم الشرطية في JavaScript مثل if/else وswitch.",
    ],
    prerequisitesEn: [
      "Comfort with primitive types, inference, and unknown vs any.",
      "Familiarity with JavaScript control-flow statements such as if/else and switch.",
    ],
    objectivesAr: [
      "تركيب الأنواع باستخدام الاتحاد (|) والتقاطع (&) لتمثيل الحالات المتعددة والمشتركة.",
      "تصميم اتحادات مميَّزة (Discriminated Unions) تمنع الحالات المستحيلة في التصميم.",
      "تطبيق آليات التضييق القياسية (typeof, instanceof, in) وكتابة حراس نوع مخصصة (value is T).",
      "ضمان معالجة جميع الحالات باستخدام فحص الشمولية المبني على never.",
    ],
    objectivesEn: [
      "Compose types using unions (|) and intersections (&) to express alternatives and combined contracts.",
      "Design discriminated unions that make impossible application states unrepresentable.",
      "Apply built-in narrowing guards (typeof, instanceof, in) and author custom type predicates (value is T).",
      "Guarantee complete branch coverage using never-based exhaustiveness checking.",
    ],
    explanationAr: [
      "يمثّل النوع الاتحادي (Union Type) قيمةً يمكن أن تنتمي إلى أحد عدة أنواع (A | B)، بينما يدمج النوع التقاطعي (Intersection Type) خصائص عدة أنواع في كيان واحد (A & B). وتتيح لك هذه التركيبات التعبير عن عقود البرمجيات الواقعية بدقة عالية دون اللجوء إلى الحقول الاختيارية المربكة.",
      "يحلّل مترجم TypeScript تدفق التحكم (Control-Flow Analysis) داخل العبارات الشرطية؛ فكل فحص مثل typeof x === \"string\" أو x !== null يُضيّق نوع المتغير داخل ذلك الفرع تلقائيًا، مما يسمح بالوصول الآمن إلى توابع النوع المحدد.",
      "تُعد الاتحادات المميَّزة (Discriminated Unions) النمط الأهم لنمذجة حالات التطبيقات (مثل حالة طلب الشبكة: loading أو success أو error). بوجود خاصية مشتركة حرفية تسمى المميِّز (مثل kind أو status)، يستطيع المترجم التمييز الحتمي بين جميع الفروع.",
      "عند إضافة حالة جديدة إلى اتحاد مميَّز لاحقًا، يضمن فحص الشمولية عبر إسناد الحالة الافتراضية إلى never ظهور خطأ ترجمة فوري في كل عبارة switch لم تُحدَّث بعد، ما يجعل إعادة الهيكلة آمنة تمامًا.",
    ],
    explanationEn: [
      "A union type (A | B) models a value that can be one of several shapes, whereas an intersection type (A & B) combines multiple contracts into a single value. Together they let you express real-world domain logic cleanly without sprawling optional bags of properties.",
      "TypeScript's control-flow analysis tracks every conditional branch: checks like typeof x === \"string\" or x !== null automatically narrow the variable's type within that branch so type-specific methods become safely accessible.",
      "Discriminated unions are the gold standard for modeling application states such as async requests (loading, success, or error). By sharing a common literal discriminant property (e.g., kind or status), every branch maps unambiguously to its payload.",
      "When a new variant is added later, an exhaustiveness check assigning the default branch to never turns every forgotten switch statement into an immediate compile-time error—making refactors dramatically safer.",
    ],
    sections: [
      {
        title: {
          ar: "1. الاتحادات (|) والتقاطعات (&)",
          en: "1. Union (|) and Intersection (&) Types",
        },
        paragraphs: {
          ar: [
            "يسمح الاتحاد بتمثيل قيم مثل معرّف رقمي أو نصي (string | number). لكن لا يمكنك الوصول مباشرةً إلا إلى الخصائص المشتركة بين جميع أعضاء الاتحاد قبل التضييق.",
            "أما التقاطع فيُستخدم غالبًا لتركيب السمات المتكررة مثل الكيان الأساسي مع بيانات التدقيق الزمنية (BaseEntity & Timestamps).",
          ],
          en: [
            "A union lets a value be one of several types (e.g., string | number). Until narrowed, you may only access members guaranteed to exist on every constituent type.",
            "Intersections excel at composing cross-cutting concerns, such as merging a domain entity with audit metadata (BaseEntity & Timestamps).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type Id = string | number;

function formatId(id: Id): string {
  // دالة مشتركة على string وnumber تعمل، أو ضيّق بـtypeof:
  return typeof id === "number" ? \`#\${id.toString().padStart(4, "0")}\` : id.toUpperCase();
}

type Entity = { readonly id: string };
type Timestamped = { readonly createdAt: Date };
type AuditRecord = Entity & Timestamped;

const record: AuditRecord = {
  id: "lesson-3",
  createdAt: new Date("2026-01-01T00:00:00Z"),
};

console.log(formatId(42), formatId("ab-9"), record.id);`,
          explanation: {
            ar: "ضُيّق نوع id داخل الشرط الثلاثي باستخدام typeof، وجمعنا Entity وTimestamped عبر التقاطع &.",
            en: "id is narrowed inside the ternary using typeof, while Entity and Timestamped merge cleanly through &.",
          },
          expectedOutput: "#0042 AB-9 lesson-3",
        },
      },
      {
        title: {
          ar: "2. التضييق باستخدام typeof وinstanceof وin",
          en: "2. Narrowing with typeof, instanceof, and in",
        },
        paragraphs: {
          ar: [
            "يُستخدم typeof للأنواع الأولية (string, number, boolean, symbol, bigint, undefined, function). أما instanceof فيفحص سلسلة النموذج الأولي للأصناف مثل Date وError والمصفوفات المخصصة.",
            "عند التعامل مع كائنات بسيطة لا تنتمي لصنف معين، يتحقق المعامل in من وجود خاصية محددة داخل الكائن لتفريق الأشكال المختلفة.",
          ],
          en: [
            "Use typeof for primitives (string, number, boolean, symbol, bigint, undefined, function), and instanceof for class instances such as Date, Error, or custom classes.",
            "For plain object unions without classes, the in operator checks whether a property exists and narrows to the member(s) declaring it.",
          ],
        },
        table: {
          title: {
            ar: "متى تستخدم كل حارس نوع قياسي؟",
            en: "When to Use Each Built-In Type Guard",
          },
          headers: {
            ar: ["الآلية", "ما تفحصه", "مثال عملي"],
            en: ["Guard", "What It Checks", "Practical Example"],
          },
          rows: [
            {
              cellsAr: ["typeof x === \"string\"", "الأنواع الأولية والدوال", "التفريق بين number وstring"],
              cellsEn: ["typeof x === \"string\"", "Primitives and functions", "Distinguishing number vs string"],
            },
            {
              cellsAr: ["x instanceof Error", "نسخ الأصناف (Classes)", "التحقق من Date أو Error"],
              cellsEn: ["x instanceof Error", "Class instances", "Checking Date or Error"],
            },
            {
              cellsAr: ["\"email\" in x", "وجود خاصية على الكائن", "التفريق بين Guest وMember"],
              cellsEn: ["\"email\" in x", "Property existence", "Distinguishing Guest vs Member"],
            },
            {
              cellsAr: ["x.kind === \"ok\"", "حقل المميِّز الحرفي", "الاتحادات المميَّزة (State Machines)"],
              cellsEn: ["x.kind === \"ok\"", "Literal discriminant field", "Discriminated unions / state machines"],
            },
          ],
        },
      },
      {
        title: {
          ar: "3. الاتحادات المميَّزة وفحص الشمولية عبر never",
          en: "3. Discriminated Unions and never Exhaustiveness Checks",
        },
        paragraphs: {
          ar: [
            "بدلًا من تعريف كائن مليء بحقول اختيارية مثل { loading?: boolean; data?: User; error?: string }، والذي يسمح بحالات متناقضة، صمّم اتحادًا مميَّزًا يكون فيه لكل حالة خصائصها الدقيقة فقط.",
            "بإضافة دالة مساعدة assertNever(x: never): never في فرع default، يجبرك المترجم على معالجة كل فرع جديد يُضاف للاتحاد مستقبلًا.",
          ],
          en: [
            "Instead of an ambiguous bag of optional fields like { loading?: boolean; data?: User; error?: string } that permits contradictory states, model each state as a dedicated variant sharing a literal discriminant.",
            "Adding an assertNever(x: never): never call inside the default branch turns any unhandled variant added in the future into a compile-time error.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type ApiState<T> =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: T }
  | { readonly status: "error"; readonly message: string };

function assertNever(value: never): never {
  throw new Error(\`Unhandled state: \${JSON.stringify(value)}\`);
}

function renderState(state: ApiState<string>): string {
  switch (state.status) {
    case "idle":
      return "Ready";
    case "loading":
      return "Loading...";
    case "success":
      return \`Data: \${state.data}\`;
    case "error":
      return \`Error: \${state.message}\`;
    default:
      return assertNever(state);
  }
}

console.log(renderState({ status: "success", data: "Lesson loaded" }));`,
          explanation: {
            ar: "لا توجد خاصية data إلا داخل الفرع success، ولا توجد message إلا داخل الفرع error، ويضمن assertNever تغطية كل الحالات.",
            en: "data is only accessible inside the success branch, message only inside error, and assertNever guarantees exhaustive coverage.",
          },
          expectedOutput: "Data: Lesson loaded",
        },
      },
      {
        title: {
          ar: "4. حراس النوع المخصصة (Type Predicates: value is T)",
          en: "4. Custom Type Predicates (value is T)",
        },
        paragraphs: {
          ar: [
            "عندما يتكرر منطق التحقق من كائن معقد عبر عدة ملفات، يمكنك تغليفه في دالة تعيد إشارة نوعية مثل input is ApiUser. تُخبر هذه الصيغة المترجم بأن إعادة true تعني أن المعامل من النوع ApiUser.",
            "تذكّر أن المترجم يثق بحارس النوع المخصص الذي تكتبه ولا يتحقق من منطقك الداخلي تلقائيًا؛ لذلك احرص على فحص كل خاصية مطلوبة فعليًا.",
          ],
          en: [
            "When complex validation logic is reused across modules, encapsulate it in a function returning a type predicate such as input is ApiUser. Returning true instructs the compiler to narrow the argument to ApiUser.",
            "Remember that TypeScript trusts the body of a custom type predicate—it does not prove your runtime checks are complete. Always verify every required property thoroughly.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface ApiUser {
  id: string;
  role: "admin" | "student";
}

function isApiUser(value: unknown): value is ApiUser {
  if (typeof value !== "object" || value === null) {
    return false;
  }
  const record = value as Record<string, unknown>;
  return (
    typeof record.id === "string" &&
    (record.role === "admin" || record.role === "student")
  );
}

const raw: unknown = JSON.parse('{"id":"u-10","role":"student"}');
if (isApiUser(raw)) {
  console.log(\`Verified \${raw.role}: \${raw.id}\`);
}`,
          explanation: {
            ar: "تحقق حارس النوع من أن القيمة كائن غير فارغ، وأن id نص، وأن role يطابق إحدى القيمتين المسموحتين فقط.",
            en: "The predicate verifies non-null object shape, string id, and an exact allowlist check for role.",
          },
          expectedOutput: "Verified student: u-10",
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: دقة حراس النوع المخصصة",
            en: "Security Note: Accuracy of Custom Type Predicates",
          },
          body: {
            ar: "كتابة حارس نوع متساهل مثل return \"id\" in value قد تُمرّر كائنًا يحتوي على id من النوع number أو role غير مصرح به كأنه ApiUser صالح. افحص الأنواع والقيم المسموحة صراحةً في كل حقل حساس.",
            en: "A sloppy type predicate such as return \"id\" in value can falsely approve an object with a numeric id or unauthorized role as ApiUser. Explicitly check field types and allowlisted values.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان أن typeof null يعيد \"object\"",
          en: "Forgetting That typeof null === \"object\"",
        },
        body: {
          ar: "في JavaScript، يعيد typeof null القيمة \"object\". لذلك يجب دائمًا إقران فحص typeof value === \"object\" بشرط value !== null قبل الوصول للخصائص.",
          en: "In JavaScript, typeof null evaluates to \"object\". Always pair typeof value === \"object\" with value !== null before inspecting properties.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام خصائص اختيارية بدلًا من اتحاد مميَّز",
          en: "Using Optional Property Bags Instead of Discriminated Unions",
        },
        body: {
          ar: "تعريف Result ككائن يحتوي على { ok: boolean; data?: T; error?: string } يسمح بحالة غير منطقية مثل { ok: true, error: \"failed\" }. اجعل ok قيمة حرفية متمايزة (true | false).",
          en: "Typing Result as { ok: boolean; data?: T; error?: string } permits nonsensical states like { ok: true, error: \"failed\" }. Split it into a discriminated union on literal ok: true vs ok: false.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: نمذجة نتيجة عملية (Result<T, E>)",
          en: "Exercise 1: Model a Generic Result<T, E> Discriminated Union",
        },
        prompt: {
          ar: "صمّم نوع Result<T, E> كاتحاد مميَّز بالخاصية ok (true أو false)، واكتب دالة unwrapOr تعيد القيمة عند النجاح أو القيمة البديلة عند الفشل.",
          en: "Design a Result<T, E> discriminated union keyed on ok (true or false), and write unwrapOr to return the value on success or a fallback on failure.",
        },
        requirements: {
          ar: [
            "تعريف فرعين: { ok: true; value: T } و{ ok: false; error: E }.",
            "كتابة دالة unwrapOr بدون استخدام any أو as.",
          ],
          en: [
            "Define { ok: true; value: T } and { ok: false; error: E } variants.",
            "Implement unwrapOr without any or type assertions.",
          ],
        },
        hint: {
          ar: "عند فحص if (result.ok) يضيّق المترجم النوع مباشرةً إلى فرع النجاح.",
          en: "Inside if (result.ok), TypeScript automatically narrows to the success branch.",
        },
        solution: {
          language: "typescript",
          code: `export type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };

export function unwrapOr<T, E>(result: Result<T, E>, fallback: T): T {
  return result.ok ? result.value : fallback;
}

const parsed: Result<number, string> = { ok: true, value: 95 };
const failed: Result<number, string> = { ok: false, error: "NaN" };
console.log(unwrapOr(parsed, 0), unwrapOr(failed, 0));`,
          explanation: {
            ar: "يمثل Result نمطًا شائعًا للتعامل الآمن مع الأخطاء كقيم صريحة دون استثناءات مفاجئة.",
            en: "Result is a classic functional pattern for handling expected failures as explicit typed values.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حارس نوع لتصفية مصفوفة مختلطة",
          en: "Exercise 2: Filter a Mixed Array with a Custom Type Predicate",
        },
        prompt: {
          ar: "اكتب حارس النوع isNonEmptyString واستخدمه مع Array.prototype.filter لإنتاج مصفوفة من نوع string[] من مدخل (string | null | undefined)[].",
          en: "Write an isNonEmptyString type predicate and pass it to Array.prototype.filter to narrow (string | null | undefined)[] into string[].",
        },
        requirements: {
          ar: [
            "استخدام الصيغة value is string في توقيع الدالة.",
            "استبعاد null وundefined والنصوص المكونة من مسافات فقط.",
          ],
          en: [
            "Use the value is string predicate return type.",
            "Exclude null, undefined, and whitespace-only strings.",
          ],
        },
        hint: {
          ar: "return typeof value === \"string\" && value.trim().length > 0;",
          en: "return typeof value === \"string\" && value.trim().length > 0;",
        },
        solution: {
          language: "typescript",
          code: `function isNonEmptyString(value: unknown): value is string {
  return typeof value === "string" && value.trim().length > 0;
}

const rawTags: (string | null | undefined)[] = ["ts", " ", null, "strict", undefined];
const cleanTags: string[] = rawTags.filter(isNonEmptyString);
console.log(cleanTags);`,
          explanation: {
            ar: "يمكّن تمرير الحارس إلى filter المترجم من تضييق نوع المصفوفة الناتجة تلقائيًا إلى string[].",
            en: "Passing the type predicate to filter lets TypeScript infer cleanTags directly as string[].",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم | للبدائل الممكنة و& لدمج عدة عقود معًا.",
      "الاتحادات المميَّزة تمنع الحالات المتناقضة في التصميم وتجعل الفروع واضحةً للمترجم والمطوّر.",
      "استعمل typeof للأنواع الأولية وinstanceof للأصناف وin للتحقق من وجود الخصائص.",
      "فحص الشمولية عبر assertNever يحوّل أي حالة منسية مستقبلًا إلى خطأ ترجمة فوري.",
      "حراس النوع المخصصة (value is T) تتطلب تحققًا دقيقًا لأن المترجم يثق بمنطقها.",
    ],
    takeawaysEn: [
      "Use | to model alternatives and & to compose combined object contracts.",
      "Discriminated unions eliminate contradictory states and make branching self-documenting.",
      "Reach for typeof on primitives, instanceof on class instances, and in for property checks.",
      "Exhaustiveness checks with assertNever turn forgotten future variants into compile-time errors.",
      "Custom type predicates (value is T) require thorough runtime checks because tsc trusts their implementation.",
    ],
    glossary: [
      {
        term: "Union Type",
        definition: {
          ar: "نوع يمثّل قيمةً يمكن أن تطابق أحد عدة أنواع متفرقة، ويُكتب بالرمز |.",
          en: "A type representing a value that may match any one of several member types, written with |.",
        },
      },
      {
        term: "Intersection Type",
        definition: {
          ar: "نوع يجمع خصائص عدة أنواع في كيان واحد متكامل، ويُكتب بالرمز &.",
          en: "A type combining all members of multiple constituent types into one, written with &.",
        },
      },
      {
        term: "Discriminated Union",
        definition: {
          ar: "اتحاد من كائنات تشترك في خاصية حرفية واحدة تحدّد الفرع الفعلي بدقة وقت الترجمة.",
          en: "A union of object types sharing a common literal property used to identify each variant unambiguously.",
        },
      },
      {
        term: "Type Predicate",
        definition: {
          ar: "توقيع إرجاع لدالة حارسة مثل x is T يخبر المترجم بتضييق نوع المعامل عند إعادة true.",
          en: "A function return annotation (x is T) instructing TypeScript to narrow the argument when true is returned.",
        },
      },
      {
        term: "Exhaustiveness Checking",
        definition: {
          ar: "تقنية تستعمل النوع never لضمان معالجة جميع حالات الاتحاد في switch أو سلاسل if/else.",
          en: "A pattern using never to verify at compile time that every union member has been handled.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `type Shape =
  | { readonly kind: "circle"; readonly radius: number }
  | { readonly kind: "rect"; readonly width: number; readonly height: number };

function assertNever(x: never): never {
  throw new Error(\`Unexpected shape: \${JSON.stringify(x)}\`);
}

function area(shape: Shape): number {
  switch (shape.kind) {
    case "circle":
      return Number((Math.PI * shape.radius ** 2).toFixed(2));
    case "rect":
      return shape.width * shape.height;
    default:
      return assertNever(shape);
  }
}

console.log(area({ kind: "circle", radius: 3 }), area({ kind: "rect", width: 4, height: 5 }));`,
    quiz: [
      {
        questionAr: "ما الغرض من استدعاء دالة تقبل المعامل never داخل فرع default في عبارة switch؟",
        questionEn: "What is the purpose of calling a function accepting never inside a switch default branch?",
        optionsAr: [
          "تحسين سرعة تنفيذ switch وقت التشغيل",
          "إطلاق خطأ ترجمة فوري إذا أُضيفت حالة جديدة للاتحاد دون معالجتها",
          "تحويل جميع القيم غير المعروفة إلى null",
          "السماح بتجاهل حالات Union المفقودة",
        ],
        optionsEn: [
          "To speed up switch execution at runtime",
          "To trigger a compile-time error if a new union variant is added without a matching case",
          "To coerce unknown values into null",
          "To silently ignore missing union variants",
        ],
        answer: 1,
        explanationAr:
          "لا يقبل never أي نوع سوى never؛ فإن تبقّت أي حالة غير معالجة فسيظهر خطأ ترجمة يمنع وصولها للإنتاج.",
        explanationEn:
          "Nothing except never is assignable to never, so any unhandled variant causes an immediate compile error.",
      },
      {
        questionAr: "أي تعبير يضيّق نوع x بأمان عند التحقق من أنه كائن غير فارغ قبل استخدام in؟",
        questionEn: "Which condition safely verifies x is a non-null object before using the in operator?",
        optionsAr: [
          "typeof x === \"object\"",
          "x !== undefined",
          "typeof x === \"object\" && x !== null",
          "x instanceof Object === false",
        ],
        optionsEn: [
          "typeof x === \"object\"",
          "x !== undefined",
          "typeof x === \"object\" && x !== null",
          "x instanceof Object === false",
        ],
        answer: 2,
        explanationAr:
          "لأن typeof null يعيد \"object\"، فإن فحص x !== null ضروري لمنع أخطاء وقت التشغيل والترجمة.",
        explanationEn:
          "Because typeof null returns \"object\", pairing it with x !== null is mandatory.",
      },
      {
        questionAr: "ماذا يفعل توقيع الدالة function isString(v: unknown): v is string؟",
        questionEn: "What does the signature function isString(v: unknown): v is string indicate?",
        optionsAr: [
          "تعيد الدالة نصًا بدلًا من boolean",
          "تعمل كحارس نوع مخصص يضيّق v إلى string عند إعادة true",
          "تتحقق تلقائيًا من صحة منطق الدالة دون كتابة if",
          "تحوّل الأرقام تلقائيًا إلى نصوص",
        ],
        optionsEn: [
          "The function returns a string instead of a boolean",
          "It is a custom type predicate that narrows v to string when returning true",
          "It auto-generates runtime type checks without an if body",
          "It automatically converts numbers into strings",
        ],
        answer: 1,
        explanationAr:
          "تُعيد الدالة boolean وقت التشغيل وتزود المترجم بدليل لتضييق نوع المعامل في الفرع الإيجابي.",
        explanationEn:
          "At runtime it returns a boolean, while telling TypeScript to narrow the argument to string in truthy branches.",
      },
      {
        questionAr: "ما أفضل طريقة لتمثيل حالة تحميل البيانات في TypeScript؟",
        questionEn: "Which pattern best models async loading states in TypeScript?",
        optionsAr: [
          "كائن واحد بحقول اختيارية: { loading?: boolean; data?: T; error?: string }",
          "اتحاد مميَّز بحقل status حرفي يفصل بين idle وloading وsuccess وerror",
          "استخدام النوع any لتجنب الأخطاء",
          "تخزين البيانات والخطأ في مصفوفة tuple واحدة",
        ],
        optionsEn: [
          "A single object with optional fields: { loading?: boolean; data?: T; error?: string }",
          "A discriminated union keyed by a literal status field separating idle, loading, success, and error",
          "Typing the state as any to avoid compiler friction",
          "Storing data and error in a single tuple",
        ],
        answer: 1,
        explanationAr:
          "الاتحاد المميَّز يمنع الحالات المتناقضة ويجعل البيانات متاحة في فرع النجاح فقط.",
        explanationEn:
          "A discriminated union prevents contradictory states and exposes payloads only in their valid branches.",
      },
    ],
  },
  {
    slug: "typescript-objects-interfaces-types",
    titleAr: "الكائنات وinterface مقابل type",
    titleEn: "Object Shapes, interface, and type Aliases",
    summaryAr:
      "تصميم أشكال الكائنات بدقة باستخدام الخصائص الاختيارية وreadonly، وتوقيعات الفهرس وRecord، والفروق الجوهرية بين interface وtype، وفحوص الخصائص الزائدة وحدود DTO.",
    summaryEn:
      "Design robust object shapes with optional and readonly properties, index signatures and Record, interface vs type trade-offs, excess property checks, immutability, and DTO boundaries.",
    duration: "85 دقيقة",
    source: "https://www.typescriptlang.org/docs/handbook/2/objects.html",
    prerequisitesAr: [
      "إتمام دروس الأنواع الأساسية والاستنتاج والأنواع الاتحادية.",
      "فهم كائنات JavaScript وطريقة الوصول إلى الخصائص والتفكيك (Destructuring).",
    ],
    prerequisitesEn: [
      "Completion of the primitives, inference, and union narrowing lessons.",
      "Familiarity with JavaScript objects, property access, and destructuring.",
    ],
    objectivesAr: [
      "استخدام الخصائص الاختيارية (?:) وreadonly للتمييز بين ما هو قابل للتعديل وما هو ثابت.",
      "اختيار الوقت المناسب لاستخدام توقيعات الفهرس أو النوع المساعد Record<K, V>.",
      "الموازنة العملية بين interface (التوسع وDeclaration Merging) وtype (الاتحادات والتركيب).",
      "تطبيق فحوص الخصائص الزائدة وتصميم حدود DTO واضحة وآمنة مع عدم القابلية للتعديل.",
    ],
    objectivesEn: [
      "Use optional (?:) and readonly modifiers to encode mutability and presence contracts.",
      "Choose cleanly between index signatures and Record<K, V> utility types.",
      "Decide between interface (extends and declaration merging) and type aliases (unions and composition).",
      "Understand excess property checks and design immutable, clean DTO boundaries.",
    ],
    explanationAr: [
      "تُشكّل الكائنات العمود الفقري لمعظم تطبيقات الويب وواجهات البرمجة. وتتيح TypeScript وصفها بعقود دقيقة تتضمن الخصائص الإلزامية والاختيارية (prop?: T) وغير القابلة لإعادة الإسناد (readonly prop: T). غير أن readonly تحمي الإسناد السطحي فقط ولا تجمد الكائنات المتداخلة وقت التشغيل.",
      "عند نمذجة القواميس الديناميكية التي لا نعرف أسماء مفاتيحها مسبقًا، نلجأ إلى توقيعات الفهرس [key: string]: Value أو إلى النوع المساعد Record<K, V>. ومع تفعيل noUncheckedIndexedAccess، تعيد القراءة من كلا النمطين T | undefined لحماية التطبيق من المفاتيح غير الموجودة.",
      "يتشابه interface وtype في وصف أشكال الكائنات في معظم الحالات اليومية، إلا أن بينهما فرقين حاسمين: يقبل interface إعادة التعريف والدمج التلقائي (Declaration Merging) ويستخدم extends للتوريث، بينما يتميز type بقدرته على تمثيل الاتحادات والتقاطعات والصفوف والأنواع الأولية.",
      "تطبق TypeScript فحصًا صارمًا يُسمى فحص الخصائص الزائدة (Excess Property Checks) على الكائنات الحرفية المُسنَدة مباشرةً لاكتشاف الأخطاء الإملائية مبكرًا. كما يُعد فصل نماذج البيانات القادمة من الشبكة (DTO) عن نماذج المجال الداخلية (Domain Models) ممارسة هندسية أساسية تمنع تسرب بيانات غير موثوقة إلى قلب التطبيق.",
    ],
    explanationEn: [
      "Objects form the backbone of nearly every web application and API. TypeScript describes them with explicit presence and mutability modifiers—optional properties (prop?: T) and readonly properties (readonly prop: T). Keep in mind that readonly is shallow and enforced only at compile time.",
      "For dynamic dictionaries whose keys are not known statically, index signatures ([key: string]: Value) and the Record<K, V> utility type keep maps type-safe. With noUncheckedIndexedAccess enabled, reading any dynamic key yields T | undefined so missing entries cannot crash silently.",
      "For plain object shapes, interface and type behave similarly, yet differ in two decisive ways: interface supports declaration merging and extends inheritance, whereas type can represent unions, intersections, tuples, primitives, and mapped types.",
      "TypeScript runs excess property checks on fresh object literals passed directly to a typed target to catch typos early. Equally important, separating external Data Transfer Objects (DTOs) from internal immutable Domain Models keeps API churn and untrusted fields isolated at your application boundary.",
    ],
    sections: [
      {
        title: {
          ar: "1. الخصائص الاختيارية وreadonly وعدم القابلية للتعديل",
          en: "1. Optional Properties, readonly, and Immutability",
        },
        paragraphs: {
          ar: [
            "الخاصية الاختيارية email?: string تسمح بغياب المفتاح تمامًا من الكائن. أما readonly فتمنع إعادة تعيين قيمة الخاصية بعد الإنشاء، ويمكن تطبيقها دفعةً واحدة عبر النوع المساعد Readonly<T>.",
            "لاحظ أن readonly في TypeScript خاصية ترجمة فقط؛ وإذا أردت ضمان عدم التعديل وقت التشغيل في الحالات الحساسة استخدم Object.freeze.",
          ],
          en: [
            "An optional property (email?: string) may be omitted entirely. readonly prevents reassigning a property after initialization, and Readonly<T> applies it across every top-level property of a type.",
            "Remember that readonly is purely a compile-time safeguard; reach for Object.freeze if runtime immutability is also required.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface UserProfile {
  readonly id: string;
  name: string;
  bio?: string;
}

const profile: Readonly<UserProfile> = {
  id: "u-100",
  name: "Tariq",
};

// profile.name = "Ali"; // خطأ ترجمة: لا يمكن إسناد لـ'name' لأنها خاصية للقراءة فقط
console.log(profile.id, profile.name, profile.bio ?? "No bio");`,
          explanation: {
            ar: "منع Readonly<UserProfile> تعديل name رغم عدم وسمها بـ readonly داخل الواجهة الأصلية.",
            en: "Readonly<UserProfile> prevents mutating name even though it was not individually marked readonly on UserProfile.",
          },
          expectedOutput: "u-100 Tariq No bio",
        },
      },
      {
        title: {
          ar: "2. توقيعات الفهرس والنوع المساعد Record",
          en: "2. Index Signatures and Record<K, V>",
        },
        paragraphs: {
          ar: [
            "استخدم توقيعات الفهرس عند التعامل مع كائنات مفاتيحها مفتوحة (مثل ترجمات أو ترويسات HTTP)، واستخدم Record<K, V> عندما تكون المفاتيح مجموعة محددة من الأنواع الحرفية (مثل Record<Role, number>).",
          ],
          en: [
            "Use index signatures for open-ended string or number dictionaries (like HTTP headers), and prefer Record<K, V> when keys come from a finite union of literals (like Record<Role, number>).",
          ],
        },
        code: {
          language: "typescript",
          snippet: `type StatusKey = "draft" | "published" | "archived";

const statusCounts: Record<StatusKey, number> = {
  draft: 4,
  published: 12,
  archived: 2,
};

interface HeaderMap {
  [headerName: string]: string;
}

const headers: HeaderMap = {
  "content-type": "application/json",
};

console.log(statusCounts.published, headers["content-type"]);`,
          explanation: {
            ar: "تفرض Record<StatusKey, number> وجود جميع المفاتيح الثلاثة دون نقص أو زيادة.",
            en: "Record<StatusKey, number> guarantees every single StatusKey member is present.",
          },
          expectedOutput: "12 application/json",
        },
      },
      {
        title: {
          ar: "3. interface مقابل type: الدمج والتركيب",
          en: "3. interface vs type: Declaration Merging vs Composition",
        },
        paragraphs: {
          ar: [
            "يدعم interface الدمج التلقائي للتعريفات المتماثلة الاسم (Declaration Merging)، وهو مفيد لتوسيع أنواع المكتبات الخارجية أو الكائنات العالمية مثل Window، لكنه قد يسبب تعارضًا غير مقصود في الكود العادي.",
            "في المقابل، لا يقبل type إعادة التعريف ويسمح بتركيب الأنواع الاتحادية والتقاطعية والصفوف بسهولة. تعتمد معظم الفرق المعاصرة قاعدة واضحة: استخدم interface لعقود الكائنات القابلة للتوسع (أو مع الأصناف via implements)، وtype للاتحادات والتقاطعات والأسماء المستعارة.",
          ],
          en: [
            "interface supports declaration merging when declared twice with the same name—useful for augmenting third-party libraries or global types like Window, though occasionally surprising in app code.",
            "type aliases disallow duplicate declarations and excel at unions, intersections, tuples, and mapped types. A practical rule: use interface for extensible object/class contracts and type for unions, compositions, and aliases.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة عملية بين interface وtype",
            en: "Practical Comparison: interface vs type",
          },
          headers: {
            ar: ["المعيار", "interface", "type"],
            en: ["Criterion", "interface", "type"],
          },
          rows: [
            {
              cellsAr: ["وصف أشكال الكائنات", "مدعوم وممتاز", "مدعوم وممتاز"],
              cellsEn: ["Describing object shapes", "Supported", "Supported"],
            },
            {
              cellsAr: ["الأنواع الاتحادية والصفوف", "غير مدعوم", "مدعوم بالكامل"],
              cellsEn: ["Unions, tuples, primitives", "Not supported", "Fully supported"],
            },
            {
              cellsAr: ["التوسع والتركيب", "extends", "تقاطع (&)"],
              cellsEn: ["Extension / composition", "extends", "Intersection (&)"],
            },
            {
              cellsAr: ["دمج التعريفات (Declaration Merging)", "نعم (تلقائي)", "لا (خطأ تعريف مكرر)"],
              cellsEn: ["Declaration merging", "Yes (automatic)", "No (duplicate error)"],
            },
            {
              cellsAr: ["التنفيذ عبر الأصناف (implements)", "مدعوم", "مدعوم إذا كان شكل كائن ثابت"],
              cellsEn: ["Class implements", "Supported", "Supported for static object shapes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "4. فحص الخصائص الزائدة وحدود DTO",
          en: "4. Excess Property Checks and DTO Boundaries",
        },
        paragraphs: {
          ar: [
            "عند تمرير كائن حرفي مباشر (Fresh Object Literal) إلى دالة تتوقع نوعًا محددًا، ترفض TypeScript أي خاصية غير معروفة لمنع الأخطاء الإملائية (مثل colour بدلًا من color). لكن إذا خُزّن الكائن في متغير وسيط أولًا، يعود التصنيف البنيوي العادي للعمل.",
            "على حدود API، أنشئ نوعًا مستقلًا يمثّل حمولة الشبكة (UserDto) وحوّله عبر دالة ربط صريحة (mapper) إلى نموذج التطبيق الداخلي (User). يحمي هذا العزل شيفرتك من تغيّرات الخادم ومن حقول غير مرغوبة مثل passwordHash.",
          ],
          en: [
            "When passing a fresh object literal directly to a typed target, TypeScript enforces excess property checks to catch typos (like colour instead of color). Assigning it to an intermediate variable falls back to normal structural typing.",
            "At API boundaries, model incoming payloads as dedicated DTOs (UserDto) and map them explicitly into internal Domain Models (User). This shields core logic from backend schema drift and sensitive fields such as passwordHash.",
          ],
        },
        code: {
          language: "typescript",
          snippet: `interface UserDto {
  id: string;
  full_name: string;
  role: "admin" | "student";
  created_at: string;
}

export interface User {
  readonly id: string;
  readonly fullName: string;
  readonly role: "admin" | "student";
  readonly createdAt: Date;
}

function mapUserDto(dto: UserDto): User {
  return {
    id: dto.id,
    fullName: dto.full_name,
    role: dto.role,
    createdAt: new Date(dto.created_at),
  };
}

const user = mapUserDto({
  id: "u-1",
  full_name: "Lina Hassan",
  role: "student",
  created_at: "2026-02-01T10:00:00Z",
});
console.log(user.fullName, user.createdAt.getUTCFullYear());`,
          explanation: {
            ar: "تُترجم دالة mapUserDto أسماء الحقول من snake_case إلى camelCase وتحول التاريخ إلى Date، مع عزل تام عن شكل API الخارجي.",
            en: "mapUserDto translates snake_case fields to camelCase and parses timestamps into Date, isolating internal code from the external API contract.",
          },
          expectedOutput: "Lina Hassan 2026",
        },
        callout: {
          kind: "security",
          title: {
            ar: "أمان حدود DTO: لا تمرر كائن الطلب مباشرةً",
            en: "DTO Boundary Security: Never Forward Raw Payloads Directly",
          },
          body: {
            ar: "عدم استخدام دالة تحويل صريحة (Mapper) عند استقبال البيانات أو إرسالها يعرّض التطبيق لثغرات التعيين الجماعي (Mass Assignment) مثل تعديل حقل role إلى admin. التقط الحقول المسموح بها فقط صراحةً.",
            en: "Skipping explicit DTO mapping exposes applications to mass-assignment bugs—such as an untrusted payload injecting role: \"admin\". Always pick allowlisted fields explicitly at your boundary.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن readonly تجمّد الكائنات المتداخلة وقت التشغيل",
          en: "Assuming readonly Deeply Freezes Objects at Runtime",
        },
        body: {
          ar: "تمنع readonly تعديل الخاصية مباشرةً أثناء الترجمة فقط؛ أما الحقول الداخلية داخل كائن متداخل فستبقى قابلة للتعديل ما لم تكن هي أيضًا readonly.",
          en: "readonly is both compile-time only and shallow: nested objects remain mutable unless their own properties are also marked readonly.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الدمج غير المقصود بين واجهتين بالاسم نفسه",
          en: "Accidental Declaration Merging",
        },
        body: {
          ar: "تعريف interface Config مرتين في النطاق نفسه لا يعطي خطأً، بل يدمج خصائصهما بصمت. إذا أردت حماية صارمة ضد تكرار الأسماء فاستخدم type.",
          en: "Declaring interface Config twice in the same scope silently merges both definitions instead of raising an error. Use type aliases when duplicate names must be rejected.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تحويل DTO إلى نموذج مجال غير قابل للتعديل",
          en: "Exercise 1: Map a Course DTO to an Immutable Domain Model",
        },
        prompt: {
          ar: "اكتب واجهة CourseDto (id, title_en, duration_minutes) ونوعًا داخليًا Course بخصائص readonly وتحويلًا صريحًا mapCourseDto.",
          en: "Define a CourseDto interface (id, title_en, duration_minutes), a readonly Course domain model, and an explicit mapCourseDto mapper function.",
        },
        requirements: {
          ar: [
            "جميع خصائص Course يجب أن تكون readonly.",
            "تحويل duration_minutes إلى الخاصية durationMinutes.",
            "عدم نسخ أي حقل غير مذكور عبر عامل النشر (...dto).",
          ],
          en: [
            "Mark every Course property as readonly.",
            "Map duration_minutes to durationMinutes.",
            "Do not spread (...dto) unknown extra properties into the domain model.",
          ],
        },
        hint: {
          ar: "أنشئ الكائن المُعاد بذكر كل حقل مسموح به صراحةً.",
          en: "Construct the returned object by listing each allowlisted property explicitly.",
        },
        solution: {
          language: "typescript",
          code: `export interface CourseDto {
  id: string;
  title_en: string;
  duration_minutes: number;
}

export interface Course {
  readonly id: string;
  readonly titleEn: string;
  readonly durationMinutes: number;
}

export function mapCourseDto(dto: CourseDto): Course {
  return {
    id: dto.id,
    titleEn: dto.title_en,
    durationMinutes: dto.duration_minutes,
  };
}

console.log(mapCourseDto({ id: "c1", title_en: "TypeScript 5", duration_minutes: 55 }));`,
          explanation: {
            ar: "اختيار الحقول صراحةً يمنع تسرب أي حقول غير متوقعة أو حساسة من طبقة الشبكة إلى نموذج التطبيق.",
            en: "Explicit field picking prevents unexpected or sensitive fields from leaking out of the network layer.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: قاموس أذونات باستخدام Record",
          en: "Exercise 2: Permission Matrix with Record",
        },
        prompt: {
          ar: "عرّف نوع الأدوار Role = \"admin\" | \"editor\" | \"viewer\" واستخدم Record لبناء جدول permissions يحدد مصفوفة الصلاحيات المسموحة لكل دور كقراءة فقط.",
          en: "Define Role = \"admin\" | \"editor\" | \"viewer\" and use Record to type a readonly permissions lookup table mapping each role to its allowed action list.",
        },
        requirements: {
          ar: [
            "استخدام Record<Role, readonly string[]>.",
            "كتابة دالة canPerform(role, action): boolean.",
          ],
          en: [
            "Type the table as Record<Role, readonly string[]>.",
            "Implement canPerform(role, action): boolean.",
          ],
        },
        hint: {
          ar: "استخدم includes للتحقق من وجود الإجراء داخل مصفوفة الدور.",
          en: "Use includes to check whether the action exists inside the role's array.",
        },
        solution: {
          language: "typescript",
          code: `type Role = "admin" | "editor" | "viewer";

const permissions: Record<Role, readonly string[]> = {
  admin: ["read", "write", "delete"],
  editor: ["read", "write"],
  viewer: ["read"],
};

export function canPerform(role: Role, action: string): boolean {
  return permissions[role].includes(action);
}

console.log(canPerform("editor", "write"), canPerform("viewer", "delete"));`,
          explanation: {
            ar: "تضمن Record عدم نسيان أي دور في جدول الصلاحيات، وتحمي readonly المصفوفات من التعديل.",
            en: "Record guarantees every role is configured, while readonly protects each action list from mutation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم ?: للخصائص الاختيارية وreadonly لمنع إعادة الإسناد وقت الترجمة.",
      "اختر Record<K, V> للقواميس ذات المفاتيح المحددة، وتوقيعات الفهرس للمفاتيح الديناميكية المفتوحة.",
      "اختر interface لعقود الكائنات القابلة للتوسع والدمج، وtype للاتحادات والتقاطعات والصفوف.",
      "انتبه إلى أن فحص الخصائص الزائدة يطبَّق على الكائنات الحرفية المباشرة فقط.",
      "افصل نماذج DTO الخارجية عن نماذج المجال الداخلية باستخدام دوال ربط صريحة.",
    ],
    takeawaysEn: [
      "Use ?: for optional properties and readonly to block reassignment at compile time.",
      "Prefer Record<K, V> for finite union keys and index signatures for open-ended dictionaries.",
      "Prefer interface for extensible object contracts and type for unions, intersections, and tuples.",
      "Excess property checks apply specifically to fresh object literals.",
      "Isolate external DTOs from internal domain models with explicit allowlisted mappers.",
    ],
    glossary: [
      {
        term: "Excess Property Check",
        definition: {
          ar: "فحص تطبقه TypeScript على الكائنات الحرفية الجديدة لاكتشاف الخصائص غير المعروفة أو الأخطاء الإملائية.",
          en: "A compile-time check applied to fresh object literals to catch unknown properties and typos.",
        },
      },
      {
        term: "Declaration Merging",
        definition: {
          ar: "ميزة في interface تسمح بدمج عدة تعريفات تحمل الاسم نفسه في واجهة واحدة.",
          en: "An interface capability that merges multiple declarations with the same name into a single definition.",
        },
      },
      {
        term: "Index Signature",
        definition: {
          ar: "صيغة [key: string]: T لوصف الكائنات التي تحتوي على مفاتيح ديناميكية غير معروفة مسبقًا.",
          en: "Syntax ([key: string]: T) describing objects with dynamically named properties.",
        },
      },
      {
        term: "DTO",
        definition: {
          ar: "كائن نقل البيانات (Data Transfer Object) يمثّل شكل الحمولة القادمة من أو المرسلة إلى واجهة برمجية خارجية.",
          en: "Data Transfer Object representing the wire shape sent to or received from an external API boundary.",
        },
      },
      {
        term: "Readonly<T>",
        definition: {
          ar: "نوع مساعد يجعل جميع خصائص المستوى الأول في الكائن غير قابلة لإعادة الإسناد.",
          en: "A built-in utility type that marks every top-level property of T as readonly.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `interface LessonDto {
  slug: string;
  title_ar: string;
  minutes: number;
}

interface LessonModel {
  readonly slug: string;
  readonly titleAr: string;
  readonly minutes: number;
}

function toLessonModel(dto: LessonDto): LessonModel {
  return {
    slug: dto.slug,
    titleAr: dto.title_ar,
    minutes: dto.minutes,
  };
}

const model = toLessonModel({
  slug: "ts-objects",
  title_ar: "الكائنات والواجهات",
  minutes: 55,
});

console.log(model.slug, model.titleAr);`,
    quiz: [
      {
        questionAr: "أي ميزة يدعمها interface ولا يدعمها type alias؟",
        questionEn: "Which feature is supported by interface but not by a type alias?",
        optionsAr: [
          "الأنواع الاتحادية (Union Types)",
          "دمج التعريفات التلقائي (Declaration Merging)",
          "الخصائص الاختيارية (?:)",
          "المعدّل readonly",
        ],
        optionsEn: [
          "Union types",
          "Declaration merging",
          "Optional properties (?:)",
          "The readonly modifier",
        ],
        answer: 1,
        explanationAr:
          "يقبل interface إعادة التعريف ودمج الحقول تلقائيًا، بينما يرفض type التكرار.",
        explanationEn:
          "Interfaces can be declared multiple times and merged automatically; duplicate type aliases produce an error.",
      },
      {
        questionAr: "متى تُفعّل TypeScript فحص الخصائص الزائدة (Excess Property Check)؟",
        questionEn: "When does TypeScript perform excess property checking?",
        optionsAr: [
          "عند قراءة أي مصفوفة",
          "عند إسناد أو تمرير كائن حرفي مباشر (fresh object literal) لنوع محدد",
          "عند استخدام النوع unknown فقط",
          "وقت التشغيل داخل المتصفح",
        ],
        optionsEn: [
          "When reading from any array",
          "When a fresh object literal is assigned or passed directly to a typed target",
          "Only when using unknown",
          "At runtime inside the browser",
        ],
        answer: 1,
        explanationAr:
          "يستهدف الفحص الكائنات الحرفية المباشرة لاكتشاف الخصائص الخاطئة إملائيًا فورًا.",
        explanationEn:
          "The check specifically inspects fresh object literals to catch misspelled or unexpected properties immediately.",
      },
      {
        questionAr: "ما النتيجة إذا وضعت readonly على خاصية تمثّل كائنًا متداخلًا دون تقييد خصائصه الداخلية؟",
        questionEn: "What happens when readonly is applied to a property holding a nested object?",
        optionsAr: [
          "يُمنع تعديل جميع الحقول الداخلية تلقائيًا",
          "تُجمَّد البيانات وقت التشغيل بـ Object.freeze",
          "يُمنع استبدال المرجع نفسه فقط بينما تبقى خصائص الكائن الداخلي قابلة للتعديل",
          "يُرفض الكود أثناء الترجمة",
        ],
        optionsEn: [
          "All nested properties automatically become immutable",
          "The object is frozen at runtime via Object.freeze",
          "Only reassigning the property reference is blocked; nested properties remain mutable",
          "The compiler rejects the declaration",
        ],
        answer: 2,
        explanationAr:
          "المعدّل readonly في TypeScript سطحي (Shallow) ومقصور على وقت الترجمة.",
        explanationEn:
          "readonly in TypeScript is shallow and compile-time only.",
      },
      {
        questionAr: "لماذا يُوصى بفصل DTO عن Domain Model واستخدام دالة Mapper صريحة؟",
        questionEn: "Why is it recommended to separate DTOs from Domain Models with an explicit mapper?",
        optionsAr: [
          "لتقليل حجم ملف CSS",
          "لعزل تغيرات API الخارجية ومنع تمرير حقول غير مرغوبة أو حساسة مباشرةً",
          "لأن TypeScript لا تدعم الكائنات بدون Mapper",
          "لإلغاء الحاجة إلى strictNullChecks",
        ],
        optionsEn: [
          "To reduce CSS bundle size",
          "To isolate external API churn and prevent unwanted or sensitive fields from leaking directly",
          "Because TypeScript forbids object literals without a mapper",
          "To eliminate the need for strictNullChecks",
        ],
        answer: 1,
        explanationAr:
          "التحويل الصريح يحمي بنية التطبيق ويمنع أخطاء التعيين الجماعي على حدود الشبكة.",
        explanationEn:
          "Explicit mapping protects internal models and prevents mass-assignment risks at network boundaries.",
      },
    ],
  },
];
