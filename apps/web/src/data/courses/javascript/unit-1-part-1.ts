import type { CourseLesson } from "@/data/course-types";

export const jsUnit1Part1: CourseLesson[] = [
  {
    slug: "js-basics-deep-dive",
    titleAr: "غوص عميق اختياري: البداية الجامعية في JavaScript: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn: "Optional deep dive: university start in JavaScript: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "رحلة الشيفرة داخل المحرّك (التحليل، مرحلة الإنشاء ثم التنفيذ)، الأنواع الثمانية، غرائب `typeof`، الفرق الدقيق بين `var` و`let` و`const`، الـ Hoisting والمنطقة الميتة الزمنية (TDZ)، الوضع الصارم، التسمية، وقوالب النصوص.",
    summaryEn:
      "Follow code through the engine (parsing, creation phase, execution phase), the eight types, `typeof` quirks, the precise differences between `var`, `let` and `const`, hoisting and the Temporal Dead Zone, strict mode, naming rules and template literals.",
    duration: "105 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Grammar_and_types",
    prerequisitesAr: [
      "معرفة أساسية بالحاسوب وبكتابة ملف نصي وتشغيله، ولا تلزم أي خبرة سابقة بـ JavaScript.",
    ],
    prerequisitesEn: [
      "Basic computer literacy (editing a text file and running it). No prior JavaScript experience is required.",
    ],
    objectivesAr: [
      "وصف مراحل عمل المحرّك: التحليل (Parsing) وتوليد AST ثم مرحلة الإنشاء (Creation) ومرحلة التنفيذ (Execution) لسياق التنفيذ.",
      "تعداد الأنواع الثمانية في JavaScript، والتمييز بين القيم الأولية (Primitives) والكائنات، وتفسير غرائب `typeof null` و`typeof function`.",
      "المقارنة بين `var` و`let` و`const` من حيث النطاق، وإعادة التصريح، وإعادة الإسناد، والـ Hoisting والـ TDZ.",
      "استخدام الوضع الصارم وقواعد التسمية وقوالب النصوص (Template Literals) بصورة صحيحة وآمنة.",
    ],
    objectivesEn: [
      "Describe how an engine processes code: parsing into an AST, then the creation phase and the execution phase of an execution context.",
      "List the eight JavaScript types, distinguish primitives from objects, and explain the `typeof null` and `typeof function` quirks.",
      "Compare `var`, `let` and `const` in scope, redeclaration, reassignment, hoisting and the Temporal Dead Zone.",
      "Apply strict mode, naming rules and template literals correctly and safely.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
            {
                  "title": {
                        "ar": "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل JavaScript",
                        "en": "University start 1: what programming is, before JavaScript"
                  },
                  "paragraphs": {
                        "ar": [
                              "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
                              "لغة البرمجة (JavaScript هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها."
                        ],
                        "en": [
                              "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
                              "A programming language (JavaScript here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 2: تثبيت JavaScript والمحرر خطوة بخطوة",
                        "en": "University start 2: install JavaScript and the editor"
                  },
                  "paragraphs": {
                        "ar": [
                              "لا تحتاج تثبيتًا للبدء في المتصفح: كل متصفح حديث يشغّل JavaScript. وللتشغيل من الطرفية ثبّت Node.js من nodejs.org ثم تحقق بـ node --version. ثبّت محرر VS Code من code.visualstudio.com وافتح مجلد مشروعك فيه.",
                              "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم."
                        ],
                        "en": [
                              "No install is needed in the browser. For terminal runs install Node.js from nodejs.org and check node --version. Install VS Code and open your project folder in it.",
                              "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 3: أول كود Hello World في JavaScript",
                        "en": "University start 3: your first Hello World in JavaScript"
                  },
                  "paragraphs": {
                        "ar": [
                              "أنشئ ملفًا اسمه hello.js واكتب الكود التالي كما هو، ثم شغّله بالأمر: node hello.js. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود."
                        ],
                        "en": [
                              "Create a file named hello.js, write this code exactly, then run: node hello.js. Seeing Hello, World! means your first program works — the traditional university starting point."
                        ]
                  },
                  "code": {
                        "language": "javascript",
                        "snippet": "console.log(\"Hello, World!\");",
                        "explanation": {
                              "ar": "console.log تعني «اطبع في وحدة التحكم»، والنص بين التنصيص، والفاصلة المنقوطة تنهي الجملة. في المتصفح افتح أدوات المطور ثم Console لترى النتيجة.",
                              "en": "console.log prints to the console; the quoted part is text and the semicolon ends the statement. In a browser, open DevTools Console to see it."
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
                              "أنواع JavaScript الأساسية: string للنص، number لكل الأرقام الصحيحة والعشرية، boolean لقيم true/false، undefined لمتغير بلا قيمة بعد، null لقيمة فارغة مقصودة، وobject للمجموعات. النص بين تنصيص والرقم بلا تنصيص.",
                              "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك."
                        ],
                        "en": [
                              "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
                              "Core JavaScript types: string, number for integers and decimals, boolean, undefined, null, and object. Text uses quotes; numbers do not.",
                              "Try it: change the name and age below and run again, then put a number in quotes and notice the difference."
                        ]
                  },
                  "code": {
                        "language": "javascript",
                        "snippet": "let name = \"سارة\";\nconst age = 20;\nlet isStudent = true;\nconsole.log(name, age, isStudent);",
                        "explanation": {
                              "ar": "شرح سطرًا سطرًا: (1) let تنشئ متغيرًا قابلًا للتغيير يخزّن نصًا. (2) const تنشئ ثابتًا لا يُعاد إسناده، وهنا عدد. (3) true قيمة منطقية. (4) console.log يعرض القيم. استخدم const افتراضيًا وlet عند الحاجة للتغيير، وتجنب var في الكود الحديث.",
                              "en": "Line by line: let creates a changeable variable, const a constant that cannot be reassigned, true is boolean, and console.log prints. Prefer const, use let when changing, avoid var."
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
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل قواعد التحويل بين الأنواع، جرّب أبسط برنامج: نخزّن اسمًا ونتيجة، ثم نطبع جملة في وحدة التحكم (Console). كل سطر له وظيفة واحدة واضحة، وبعدها يصبح شرح التفاصيل في بقية الدرس أسهل بكثير."],
          en: ["Before type-conversion rules, try the simplest program: store a name and a score, then print a sentence to the console. Each line does one clear job, and the details later in the lesson will then make much more sense."],
        },
        code: {
          language: "javascript",
          snippet: "const name = \"سارة\";\nlet score = 90;\nconsole.log(`مرحبًا ${name}، نتيجتك ${score}`);",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `const name = \"سارة\";` ينشئ متغيرًا ثابتًا اسمه name قيمته «سارة»، وكلمة const تعني أننا لن نغيّر قيمته لاحقًا. (2) `let score = 90;` ينشئ متغيرًا قابلًا للتغيير اسمه score قيمته 90، وكلمة let تُستخدم عندما قد تتغير القيمة. (3) `console.log(...)` يطبع الجملة في وحدة التحكم، وعلامتا ` حول النص تسمحان بإدخال قيمة متغير داخل ${} فيُستبدل بالاسم والنتيجة عند الطباعة.",
            en: "Line by line: (1) `const name = \"سارة\";` creates a constant variable holding the name; const means we will not change it later. (2) `let score = 90;` creates a changeable variable holding 90; use let when the value may change. (3) `console.log(...)` prints to the console; backticks let ${} insert variable values into the sentence.",
          },
          expectedOutput: "مرحبًا سارة، نتيجتك 90",
        },
      },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: شغّل أول سطر قبل أي نظرية",
          "en": "Start hands-on: run your first line before any theory"
        },
        "paragraphs": {
          "ar": [
            "قبل الغوص في كيفية عمل المحرك من الداخل، حقّق أول نجاح بيدك: افتح أي متصفح واضغط F12 ثم تبويب Console واكتب السطر الأول أدناه، أو ثبّت Node.js من nodejs.org (إصدار LTS) وشغّل الملف من الطرفية. الطريقتان تنفّذان JavaScript نفسها؛ المتصفح لصفحات الويب، وNode للملفات والخوادم.",
            "أنشئ ملفًا اسمه hello.js وضع فيه الشيفرة أدناه ثم شغّله بأمر node hello.js. إذا رأيت المخرجات كما هي مكتوبة حرفيًا فقد نجحت بيئتك، وبقية الدرس خريطة طريق تقرأها وأنت تعرف أن يدك تستطيع التنفيذ."
          ],
          "en": [
            "Before diving into how the engine works inside, score a first hands-on win: open any browser, press F12, choose the Console tab, and type the first line below—or install Node.js (the LTS release) from nodejs.org and run the file from your terminal. Both run the same JavaScript; the browser for web pages, Node for files and servers.",
            "Create a file named hello.js with the code below and run it with node hello.js. If you see the output exactly as written, your environment works, and the rest of this lesson is a road map you read knowing your hands can already execute."
          ]
        },
        "code": {
          "language": "javascript",
          "snippet": "// أول سطر JavaScript في حياتك: اطبع رسالة\nconsole.log(\"أهلًا من JavaScript\");\n\n// المتغيرات تخزن قيمًا، وconst تعني: لن يتغير هذا الربط\nconst name = \"سارة\";\nconst lessonsDone = 3;\nconsole.log(`${name} أكملت ${lessonsDone} دروس`);",
          "explanation": {
            "ar": "سطرا طباعة فقط: الأول رسالة ثابتة، والثاني يدمج متغيرين داخل نص بقالب حرفي (Template Literal) بين علامتين مائلتين.",
            "en": "Just two print lines: a fixed message, then two variables interpolated into a template literal between backticks."
          },
          "expectedOutput": "أهلًا من JavaScript\nسارة أكملت 3 دروس"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "لا تحفظ شيئًا الآن. غيّر الاسم والرقم وشغّل مجددًا؛ التعديل والتشغيل ورؤية النتيجة هي حلقة التعلم كلها.",
            "en": "Memorize nothing yet. Change the name and number and run again; edit, run, see the result—that loop is the whole of learning."
          }
        }
      },
      {
        title: {
          ar: "كيف يشغّل المحرّك شيفرتك: من النص إلى التنفيذ",
          en: "How an engine runs your code: from text to execution",
        },
        paragraphs: {
          ar: [
            "JavaScript لغة وُصفت في المعيار **ECMA-262** (ECMAScript). المعيار لا يفرض طريقة تنفيذ بعينها، لكنه يحدد السلوك المرئي. تنفّذه محرّكات مثل **V8** (Chrome وNode.js) و**SpiderMonkey** (Firefox) و**JavaScriptCore** (Safari). عمليًا، يمرّ النص المصدري بمراحل: يقوم **الماسح اللفظي (Scanner)** بتقطيعه إلى رموز (Tokens)، ثم **المحلّل النحوي (Parser)** يبني منها **شجرة الصياغة المجرّدة (AST)**، وبعدها يولّد **المفسّر (Interpreter)** رمزًا بايتيًا (Bytecode) ينفّذه فورًا، بينما يراقب المحرّك الدوال «الساخنة» المتكررة ويرسلها إلى **مترجم JIT** ليحوّلها إلى شيفرة آلة محسّنة، مع إمكانية العودة (Deoptimization) إن تغيّرت الافتراضات.",
            "قبل تنفيذ أي سطر، يحلّل المحرّك السكربت كله. لهذا تظهر أخطاء الصياغة (`SyntaxError`) فورًا حتى لو كان الخطأ في سطر لن يُنفَّذ أبدًا. أما أخطاء وقت التشغيل (`ReferenceError` و`TypeError`) فلا تظهر إلا عند الوصول إلى السطر المعني.",
            "كل شيفرة تعمل داخل **سياق تنفيذ (Execution Context)**. عند بدء السكربت يُنشأ سياق عام، وعند كل استدعاء دالة يُنشأ سياق جديد يُدفع إلى **مكدّس الاستدعاء (Call Stack)**. لكل سياق مرحلتان: **مرحلة الإنشاء** تُنشأ فيها البيئة المعجمية (Lexical Environment) ويُسجَّل فيها كل تصريح: تُسجَّل `var` والدوال المصرَّح بها ويُحجز لها مكان (الدوال تحصل على قيمتها كاملة، و`var` تبدأ بـ `undefined`)، وتُسجَّل `let` و`const` و`class` لكنها تبقى **غير مهيَّأة (uninitialized)**. ثم **مرحلة التنفيذ** تنفّذ الأسطر بالترتيب وتسند القيم فعليًا.",
            "JavaScript **وحيدة الخيط (single-threaded)** في الاستدعاءات: مكدّس واحد. لكن البيئة المضيفة (المتصفح أو Node.js) توفّر **حلقة الأحداث (Event Loop)** وطوابير المهام (Tasks) والمهام الدقيقة (Microtasks) كي تُنفَّذ العمليات غير المتزامنة دون حجب المكدّس. سنعود إلى هذا في دروس لاحقة.",
          ],
          en: [
            "JavaScript is specified by **ECMA-262** (ECMAScript). The standard prescribes observable behavior, not an implementation strategy. It is implemented by engines such as **V8** (Chrome, Node.js), **SpiderMonkey** (Firefox) and **JavaScriptCore** (Safari). In practice the source goes through stages: a **scanner** splits text into tokens, a **parser** builds an **Abstract Syntax Tree (AST)**, an **interpreter** emits and runs **bytecode** immediately, and while running the engine profiles 'hot' functions and hands them to a **JIT compiler** that produces optimized machine code, falling back (deoptimization) if its assumptions break.",
            "Before any line runs, the engine parses the whole script. That is why a `SyntaxError` is reported immediately, even if the faulty line would never have executed. Runtime errors (`ReferenceError`, `TypeError`) only appear when execution reaches the offending line.",
            "All code runs inside an **execution context**. A global one is created when the script starts, and each function call creates a new context that is pushed on the **call stack**. Each context has two phases. In the **creation phase** the lexical environment is built and every declaration is registered: `var` bindings and function declarations are created (functions receive their full value, `var` starts as `undefined`), while `let`, `const` and `class` bindings are created but stay **uninitialized**. In the **execution phase** statements run in order and values are actually assigned.",
            "JavaScript has a **single call stack**, but the host (browser or Node.js) provides an **event loop** with task and microtask queues so asynchronous work does not block the stack. We will study this in later lessons.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `console.log(typeof greet); // "function" — تصريح مرفوع كاملًا
console.log(a);            // undefined — var أُنشئ، لم يُسنَد بعد
var a = 10;

function greet() {
  return "hi";
}

console.log(a); // 10 — assigned during the execution phase`,
          explanation: {
            ar: "نتائج السطرين الأول والثاني تكشف مرحلة الإنشاء: الدالة جاهزة بكامل جسمها، والمتغير `a` موجود لكنه `undefined` حتى يصل التنفيذ إلى سطر الإسناد.",
            en: "The first two outputs expose the creation phase: the function is fully ready, while `a` exists but is `undefined` until execution reaches the assignment.",
          },
          expectedOutput: `function
undefined
10`,
        },
      },
      {
        title: {
          ar: "القيم والأنواع الثمانية وغرائب `typeof`",
          en: "Values, the eight types, and `typeof` quirks",
        },
        paragraphs: {
          ar: [
            "تعرّف ECMA-262 ثمانية أنواع: سبعة **أولية (Primitive)** هي `undefined` و`null` و`boolean` و`number` و`bigint` و`string` و`symbol`، ونوع واحد هو `object` (ويشمل المصفوفات والدوال والتواريخ وغيرها). القيم الأولية **غير قابلة للتغيير (immutable)**: كتابة `str[0] = 'X'` لا تغيّر النص، وكل عملية على نص تُنتج نصًا جديدًا. تُنسخ القيم الأولية **بالقيمة**، أما الكائنات فتُنسخ **مرجعها** فيشير متغيران إلى الكائن نفسه.",
            "النوع `number` هو رقم عشري مزدوج الدقة بمعيار **IEEE 754** (64 بت)، فلا يوجد نوع `int` مستقل. أكبر عدد صحيح آمن هو `Number.MAX_SAFE_INTEGER` أي 2^53 − 1. وللأعداد الأكبر نستخدم `bigint` بلاحقة `n` مثل `9007199254740993n`.",
            "المعامل `typeof` يعيد نصًا يصف النوع، لكنه يحمل **غرائب تاريخية**: `typeof null` يعيد `'object'` (خطأ في التنفيذ الأول للغة بقي حفاظًا على التوافق)، و`typeof function(){}` يعيد `'function'` رغم أن الدوال كائنات (لأن لها الدالة الداخلية `[[Call]]`)، و`typeof NaN` يعيد `'number'`، و`typeof []` يعيد `'object'` فنستخدم `Array.isArray`. وعلى عكس غيره، لا يرمي `typeof` خطأً عند استعمال معرّف غير مصرَّح به: `typeof undeclared` يعيد `'undefined'`، لكنه يرمي `ReferenceError` إن كان المعرّف في TDZ.",
          ],
          en: [
            "ECMA-262 defines eight types: seven **primitives** — `undefined`, `null`, `boolean`, `number`, `bigint`, `string`, `symbol` — and `object` (which includes arrays, functions, dates, etc.). Primitives are **immutable**: `str[0] = 'X'` does not change a string; every string operation returns a new string. Primitives are copied **by value**, whereas for objects the **reference** is copied, so two variables can point to the same object.",
            "`number` is an **IEEE 754** double-precision (64-bit) float; there is no separate `int`. The largest safe integer is `Number.MAX_SAFE_INTEGER`, i.e. 2^53 − 1. For larger integers use `bigint` with the `n` suffix, e.g. `9007199254740993n`.",
            "The `typeof` operator returns a string naming the type but has **historical quirks**: `typeof null` is `'object'` (a bug in the first implementation, kept for compatibility); `typeof function(){}` is `'function'` although functions are objects (they have an internal `[[Call]]`); `typeof NaN` is `'number'`; `typeof []` is `'object'`, so use `Array.isArray`. Unlike most operations, `typeof` does not throw for an undeclared identifier (`typeof undeclared` is `'undefined'`), but it does throw a `ReferenceError` for a binding in its TDZ.",
          ],
        },
        table: {
          title: {
            ar: "الأنواع وناتج `typeof`",
            en: "Types and the result of `typeof`",
          },
          headers: {
            ar: ["القيمة", "النوع", "ناتج typeof"],
            en: ["Value", "Type", "typeof result"],
          },
          rows: [
            {
              cellsAr: ["undefined", "Undefined", '"undefined"'],
              cellsEn: ["undefined", "Undefined", '"undefined"'],
            },
            {
              cellsAr: ["null", "Null", '"object" (خطأ تاريخي)'],
              cellsEn: ["null", "Null", '"object" (historical bug)'],
            },
            {
              cellsAr: ["true", "Boolean", '"boolean"'],
              cellsEn: ["true", "Boolean", '"boolean"'],
            },
            {
              cellsAr: ["42 / NaN", "Number", '"number"'],
              cellsEn: ["42 / NaN", "Number", '"number"'],
            },
            {
              cellsAr: ["42n", "BigInt", '"bigint"'],
              cellsEn: ["42n", "BigInt", '"bigint"'],
            },
            {
              cellsAr: ['"abc"', "String", '"string"'],
              cellsEn: ['"abc"', "String", '"string"'],
            },
            {
              cellsAr: ["Symbol('id')", "Symbol", '"symbol"'],
              cellsEn: ["Symbol('id')", "Symbol", '"symbol"'],
            },
            {
              cellsAr: ["{} / [] / new Date()", "Object", '"object"'],
              cellsEn: ["{} / [] / new Date()", "Object", '"object"'],
            },
            {
              cellsAr: ["() => {}", "Object (callable)", '"function"'],
              cellsEn: ["() => {}", "Object (callable)", '"function"'],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "هل `typeof null` سيُصلَح؟",
            en: "Will `typeof null` be fixed?",
          },
          body: {
            ar: "لا. اقتُرح إصلاحه سابقًا لكن تبيّن أنه يكسر مواقع كثيرة، فبقي السلوك جزءًا دائمًا من المعيار. اختبر الفراغ بـ `value === null`.",
            en: "No. A fix was proposed but would break existing sites, so the behavior is permanent. Test for null with `value === null`.",
          },
        },
      },
      {
        title: {
          ar: "`var` و`let` و`const`: النطاق وإعادة الإسناد",
          en: "`var`, `let` and `const`: scope and reassignment",
        },
        paragraphs: {
          ar: [
            "**`var`** ذو **نطاق دالة (function scope)**: يتجاهل الأقواس `{}` الخاصة بـ `if` و`for`، ويمكن إعادة التصريح عنه في النطاق نفسه، ويصبح خاصية في الكائن العام عند التصريح به في أعلى السكربت (في المتصفح). أما **`let`** و**`const`** فلهما **نطاق كتلة (block scope)** فيعيشان داخل أقرب `{ }`، ولا يُعاد التصريح بهما في النطاق نفسه، ولا يصبحان خصائص للكائن العام.",
            "**`const`** يعني أن **الربط (binding)** ثابت: لا يمكن إعادة إسناد المعرّف. لكنه لا يجمّد القيمة: `const user = {}` يسمح بـ `user.name = 'Ali'` لأن الكائن نفسه قابل للتعديل. للتجميد الفعلي استخدم `Object.freeze` (تجميد سطحي). والقاعدة العملية الحديثة: استخدم `const` افتراضيًا، و`let` عند الحاجة لإعادة الإسناد، وتجنّب `var`.",
            "في الحلقة `for (let i = 0; ...)` تنشئ المواصفة **ربطًا جديدًا لـ `i` في كل دورة**، لذلك تلتقط الدوال المُنشأة داخل الحلقة قيمة كل دورة. أما مع `var` فهناك ربط واحد مشترك، وهذا مصدر خطأ كلاسيكي مع المؤقّتات.",
          ],
          en: [
            "**`var`** has **function scope**: it ignores the braces of `if` and `for`, can be redeclared in the same scope, and (at the top level of a browser script) becomes a property of the global object. **`let`** and **`const`** have **block scope**: they live in the nearest `{ }`, cannot be redeclared in the same scope, and do not create global object properties.",
            "**`const`** makes the **binding** immutable: you cannot reassign the identifier. It does not freeze the value: `const user = {}` still allows `user.name = 'Ali'` because the object itself is mutable. For real immutability use `Object.freeze` (shallow). The modern rule of thumb: default to `const`, use `let` when you must reassign, and avoid `var`.",
            "In `for (let i = 0; ...)` the specification creates a **fresh binding of `i` for each iteration**, so closures created inside the loop capture that iteration's value. With `var` there is a single shared binding — the classic timer bug.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const fnsVar = [];
for (var i = 0; i < 3; i++) fnsVar.push(() => i);

const fnsLet = [];
for (let j = 0; j < 3; j++) fnsLet.push(() => j);

console.log(fnsVar.map((f) => f())); // [3, 3, 3]
console.log(fnsLet.map((f) => f())); // [0, 1, 2]

const user = { name: "Sara" };
user.name = "Lina";      // سليم: تعديل الكائن
// user = {};            // TypeError: Assignment to constant variable
console.log(user.name);`,
          explanation: {
            ar: "ربط `var` واحد مشترك فتقرأ كل الدوال القيمة النهائية 3، بينما ينشئ `let` ربطًا مستقلًا لكل دورة.",
            en: "A single shared `var` binding makes every closure read the final value 3, while `let` creates a separate binding per iteration.",
          },
          expectedOutput: `[ 3, 3, 3 ]
[ 0, 1, 2 ]
Lina`,
        },
        table: {
          title: {
            ar: "مقارنة التصريحات الثلاثة",
            en: "The three declarations compared",
          },
          headers: {
            ar: ["الخاصية", "var", "let", "const"],
            en: ["Feature", "var", "let", "const"],
          },
          rows: [
            {
              cellsAr: ["النطاق", "دالة", "كتلة", "كتلة"],
              cellsEn: ["Scope", "Function", "Block", "Block"],
            },
            {
              cellsAr: ["إعادة التصريح", "مسموح", "ممنوع", "ممنوع"],
              cellsEn: ["Redeclare", "Allowed", "Error", "Error"],
            },
            {
              cellsAr: ["إعادة الإسناد", "مسموح", "مسموح", "ممنوع"],
              cellsEn: ["Reassign", "Allowed", "Allowed", "Error"],
            },
            {
              cellsAr: ["التهيئة عند الإنشاء", "undefined", "TDZ", "TDZ"],
              cellsEn: ["Initial state", "undefined", "TDZ", "TDZ"],
            },
            {
              cellsAr: ["يجب تهيئته فورًا", "لا", "لا", "نعم"],
              cellsEn: ["Needs initializer", "No", "No", "Yes"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الـ Hoisting والمنطقة الميتة الزمنية (TDZ)",
          en: "Hoisting and the Temporal Dead Zone (TDZ)",
        },
        paragraphs: {
          ar: [
            "كلمة **Hoisting** (الرفع) وصف مجازي: لا تُنقل الشيفرة فعليًا إلى الأعلى، بل ينتج السلوك عن مرحلة الإنشاء التي تسجّل التصريحات قبل التنفيذ. نتيجة ذلك: استدعاء دالة مصرَّح بها قبل سطرها يعمل، وقراءة `var` قبل إسنادها تعطي `undefined`.",
            "أما `let` و`const` و`class` فهي أيضًا «مرفوعة» بمعنى أن الربط موجود في البيئة من بداية الكتلة، لكنه في حالة **غير مهيَّأ**. الفترة بين بداية الكتلة وسطر التصريح تُسمّى **المنطقة الميتة الزمنية (Temporal Dead Zone)**، وأي وصول للمعرّف فيها يرمي `ReferenceError`. التسمية «زمنية» لأن المعيار هو **زمن التنفيذ لا موقع النص**: دالة تُعرَّف فوق التصريح قد تستعمل المتغير بأمان إن استُدعيت بعد تهيئته.",
            "ملاحظة: تعابير الدوال (`const f = function(){}`) و الدوال السهمية تتبع قاعدة المتغير الذي يحملها، فلا تُرفع بقيمتها. والـ TDZ ميزة مفيدة: تحوّل خطأ القراءة المبكرة الصامت (`undefined`) إلى خطأ صريح.",
          ],
          en: [
            "**Hoisting** is a metaphor: code is not physically moved. The behavior results from the creation phase registering declarations before execution. Consequences: calling a function declaration before its line works, and reading a `var` before assignment yields `undefined`.",
            "`let`, `const` and `class` are also 'hoisted' in the sense that the binding exists from the start of the block, but it is **uninitialized**. The span from block start to the declaration line is the **Temporal Dead Zone**; any access throws a `ReferenceError`. It is *temporal* because it depends on **execution time, not text position**: a function written above the declaration may safely use the variable if it is called after initialization.",
            "Note: function expressions (`const f = function(){}`) and arrow functions follow the rule of the variable holding them, so they are not hoisted with their value. The TDZ is a feature: it turns a silent early read (`undefined`) into an explicit error.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function demo() {
  try {
    console.log(x); // ReferenceError (TDZ)
  } catch (e) {
    console.log(e.name);
  }
  let x = 5;

  const read = () => x; // النص يظهر قبل التهيئة، يعمل بعدها
  console.log(read());
}
demo();

try {
  console.log(typeof later); // ما زال يرمي: TDZ
  let later = 1;
} catch (e) {
  console.log(e.name);
}`,
          expectedOutput: `ReferenceError
5
ReferenceError`,
          explanation: {
            ar: "حتى `typeof` لا ينقذك من الـ TDZ. ودالة `read` تنجح لأن استدعاءها يحدث بعد تهيئة `x`.",
            en: "Even `typeof` cannot rescue you from the TDZ. `read` works because it is called after `x` is initialized.",
          },
        },
        callout: {
          kind: "tip",
          title: { ar: "قاعدة وقائية", en: "Defensive habit" },
          body: {
            ar: "صرّح عن المتغيرات في أعلى أضيق نطاق ممكن وبأقرب نقطة استعمال، وفعّل قاعدة ESLint `no-use-before-define`.",
            en: "Declare variables in the narrowest scope, as close to first use as possible, and enable the ESLint rule `no-use-before-define`.",
          },
        },
      },
      {
        title: {
          ar: "الوضع الصارم، التسمية، وقوالب النصوص",
          en: "Strict mode, naming, and template literals",
        },
        paragraphs: {
          ar: [
            "**الوضع الصارم (Strict Mode)** يُفعَّل بالتوجيه `'use strict';` في أول السكربت أو أول جسم الدالة. وتعمل **وحدات ES (modules)** والأصناف (`class`) دائمًا في الوضع الصارم. يحوّل الوضع الصارم أخطاء صامتة إلى استثناءات: الإسناد إلى متغير غير مصرَّح به يرمي `ReferenceError` بدل إنشاء متغير عام، والكتابة على خاصية للقراءة فقط ترمي `TypeError`، ويصبح `this` داخل دالة عادية `undefined` بدل الكائن العام، ويُمنع `with` والأرقام الثمانية القديمة مثل `010`.",
            "**التسمية**: المعرّف يبدأ بحرف أو `_` أو `$` (ويقبل Unicode فيصح `const اسم = 1`)، ويتبعه حروف وأرقام. حساس لحالة الأحرف (`Age` ≠ `age`). لا يجوز استخدام الكلمات المحجوزة (`class`, `let`, `await` …). الاصطلاح: `camelCase` للمتغيرات والدوال، `PascalCase` للأصناف، و`UPPER_SNAKE_CASE` للثوابت الحقيقية. اختر أسماء تصف الغرض.",
            "**قوالب النصوص (Template Literals)** تُكتب بعلامة الاقتباس المائلة `` ` `` وتدعم **الاستيفاء** `${expression}` (يُحوَّل ناتج أي تعبير إلى نص بـ `ToString`) و**الأسطر المتعددة** دون `\\n`. وتوجد **القوالب الموسومة (Tagged Templates)** حيث تستقبل دالة الأجزاء النصية والقيم منفصلة، وهي أساس مكتبات مثل `styled-components` وتنقية HTML. تذكّر أن الاستيفاء لا يعقّم المدخلات: لا تبنِ بها استعلامات SQL أو HTML من مدخلات المستخدم مباشرة.",
          ],
          en: [
            "**Strict mode** is enabled with the directive `'use strict';` at the top of a script or function body. **ES modules** and `class` bodies are always strict. It converts silent mistakes into exceptions: assigning to an undeclared variable throws a `ReferenceError` instead of creating a global, writing to a read-only property throws a `TypeError`, `this` in a plain function call is `undefined` rather than the global object, and `with` and legacy octal literals like `010` are forbidden.",
            "**Naming**: an identifier starts with a letter, `_` or `$` (Unicode is allowed, so `const name = 1` is valid) followed by letters or digits. It is case-sensitive (`Age` ≠ `age`). Reserved words (`class`, `let`, `await` …) cannot be used. Conventions: `camelCase` for variables and functions, `PascalCase` for classes, `UPPER_SNAKE_CASE` for true constants. Choose names that describe purpose.",
            "**template literals** use backticks and support **interpolation** `${expression}` (the result is converted with `ToString`) and **multi-line** text without `\\n`. **Tagged templates** pass the string parts and the values separately to a function — the basis of libraries like `styled-components` and HTML sanitizers. Interpolation does not sanitize: never build SQL or HTML from user input this way.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `"use strict";

const price = 19.5;
const qty = 3;
console.log(\`Total: \${(price * qty).toFixed(2)} USD\`);

function tag(strings, ...values) {
  return strings.raw.join("|") + " <- " + values.join(",");
}
console.log(tag\`a\${1}b\${2}c\`);

try {
  undeclaredVar = 1; // الوضع الصارم: يرمي
} catch (e) {
  console.log(e.name);
}

(function () {
  console.log(this); // undefined في الوضع الصارم
})();`,
          expectedOutput: `Total: 58.50 USD
a|b|c <- 1,2
ReferenceError
undefined`,
          explanation: {
            ar: "المصفوفة `strings` في القالب الموسوم تحتوي الأجزاء النصية بين القيم، و`...values` تجمع القيم المستوفاة.",
            en: "In a tagged template `strings` holds the text pieces between the values and `...values` collects the interpolated values.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `var` داخل الحلقات والكتل",
          en: "Relying on `var` inside loops and blocks",
        },
        body: {
          ar: "تسرّب `var` خارج الكتلة وتشارك ربطًا واحدًا بين دورات الحلقة، فتنتج أخطاء مؤقّتات وإغلاقات يصعب تتبعها. استخدم `let`/`const`.",
          en: "`var` leaks out of blocks and shares one binding across loop iterations, producing hard-to-trace timer and closure bugs. Use `let`/`const`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن `const` يجمّد الكائن",
          en: "Assuming `const` freezes an object",
        },
        body: {
          ar: "`const` يثبّت الربط لا المحتوى. عدّل الحقول بحرية، أو استخدم `Object.freeze` أو التعامل غير القابل للتعديل (immutable) عند الحاجة.",
          en: "`const` locks the binding, not the content. Properties stay mutable; use `Object.freeze` or immutable update patterns when needed.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "إنشاء متغير عام بالخطأ",
          en: "Accidentally creating a global",
        },
        body: {
          ar: "خارج الوضع الصارم، كتابة `total = 5` دون تصريح تنشئ خاصية على الكائن العام بصمت. فعّل الوضع الصارم أو استخدم الوحدات دائمًا.",
          en: "Outside strict mode, `total = 5` without a declaration silently creates a global property. Always use strict mode or modules.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: توقّع ناتج الـ Hoisting",
          en: "Exercise: predict the hoisting output",
        },
        prompt: {
          ar: "اكتب (أو توقّع) ناتج الشيفرة التالية دون تشغيلها ثم تحقق: ثلاث قراءات لمعرّفات `a` و`b` و`c` معرّفة بـ `var` و`let` و`const` قبل سطور تصريحها، مع التقاط الأخطاء بـ `try/catch` وطباعة `e.name`.",
          en: "Predict the output without running it, then verify: read identifiers `a`, `b` and `c` (declared with `var`, `let`, `const`) before their declaration lines, catching errors with `try/catch` and printing `e.name`.",
        },
        requirements: {
          ar: [
            "استخدام `try/catch` لكل قراءة.",
            "طباعة قيمة `a` مباشرة دون خطأ.",
            "تفسير سبب اختلاف النتائج بعبارة واحدة لكل متغير.",
          ],
          en: [
            "Wrap each read in `try/catch`.",
            "Print the value of `a` directly without an error.",
            "Explain each result in one sentence.",
          ],
        },
        hint: {
          ar: "فكّر في حالة كل ربط بعد مرحلة الإنشاء: `var` = `undefined`، و`let`/`const` = غير مهيَّأ.",
          en: "Think about each binding's state after the creation phase: `var` = `undefined`, `let`/`const` = uninitialized.",
        },
        solution: {
          language: "JavaScript",
          code: `try { console.log(a); } catch (e) { console.log(e.name); }
try { console.log(b); } catch (e) { console.log(e.name); }
try { console.log(c); } catch (e) { console.log(e.name); }
var a = 1;
let b = 2;
const c = 3;`,
          explanation: {
            ar: "الناتج: `undefined` ثم `ReferenceError` مرتين. `var` مهيّأ بـ `undefined` عند الإنشاء، بينما `let` و`const` في الـ TDZ.",
            en: "Output: `undefined`, then `ReferenceError` twice. `var` is initialized to `undefined` at creation; `let` and `const` are in the TDZ.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إصلاح مؤقّتات الحلقة",
          en: "Exercise: fix the loop closures",
        },
        prompt: {
          ar: "الشيفرة `for (var i=0;i<3;i++) fns.push(() => i)` تعيد `[3,3,3]`. أصلحها بطريقتين لتعيد `[0,1,2]`.",
          en: "The code `for (var i=0;i<3;i++) fns.push(() => i)` returns `[3,3,3]`. Fix it in two ways so it returns `[0,1,2]`.",
        },
        hint: {
          ar: "الطريقة الأولى تغيير نوع التصريح، والثانية دالة تُستدعى فورًا (IIFE) تلتقط القيمة.",
          en: "First: change the declaration keyword. Second: an immediately invoked function that captures the value.",
        },
        solution: {
          language: "JavaScript",
          code: `const a = [];
for (let i = 0; i < 3; i++) a.push(() => i);

const b = [];
for (var k = 0; k < 3; k++) {
  ((n) => b.push(() => n))(k);
}
console.log(a.map((f) => f()), b.map((f) => f()));`,
          explanation: {
            ar: "كلتا الطريقتين تنشئ ربطًا مستقلًا لكل دورة: الأولى بواسطة `let`، والثانية عبر معامل الدالة.",
            en: "Both create an independent binding per iteration: the first via `let`, the second via the function parameter.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يحلّل المحرّك السكربت كاملًا أولًا، ثم ينشئ سياق التنفيذ (إنشاء ثم تنفيذ).",
      "في JavaScript ثمانية أنواع؛ `typeof null === 'object'` خطأ تاريخي دائم.",
      "استخدم `const` افتراضيًا، و`let` عند الحاجة، وتجنّب `var`.",
      "TDZ يحوّل القراءة المبكرة لـ `let`/`const` إلى `ReferenceError` واضح؛ فعّل الوضع الصارم دائمًا.",
    ],
    takeawaysEn: [
      "The engine parses the whole script first, then builds execution contexts (creation, then execution).",
      "JavaScript has eight types; `typeof null === 'object'` is a permanent historical bug.",
      "Default to `const`, use `let` when needed, avoid `var`.",
      "The TDZ turns early reads of `let`/`const` into a clear `ReferenceError`; always use strict mode.",
    ],
    glossary: [
      {
        term: "Execution Context",
        definition: {
          ar: "البيئة التي تُنفَّذ فيها الشيفرة، وتتضمن البيئة المعجمية وقيمة `this`.",
          en: "The environment in which code runs, holding the lexical environment and the `this` value.",
        },
      },
      {
        term: "Hoisting",
        definition: {
          ar: "سلوك ينتج من تسجيل التصريحات في مرحلة الإنشاء قبل تنفيذ الأسطر.",
          en: "Behavior resulting from declarations being registered in the creation phase before statements execute.",
        },
      },
      {
        term: "Temporal Dead Zone (TDZ)",
        definition: {
          ar: "الفترة بين بداية الكتلة وتهيئة `let`/`const`/`class` التي يرمي فيها الوصول `ReferenceError`.",
          en: "The period from block start until a `let`/`const`/`class` is initialized, during which access throws a `ReferenceError`.",
        },
      },
      {
        term: "Primitive",
        definition: {
          ar: "قيمة غير قابلة للتغيير وليست كائنًا: undefined وnull وboolean وnumber وbigint وstring وsymbol.",
          en: "An immutable non-object value: undefined, null, boolean, number, bigint, string and symbol.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `// مرحلة إنشاء مقابل مرحلة تنفيذ
console.log(typeof greet, a);
var a = 10;
function greet() {}

// غرائب typeof
console.log(typeof null, typeof NaN, typeof [], typeof (() => 1), typeof 10n, typeof Symbol());

// TDZ
try {
  console.log(b);
} catch (e) {
  console.log(e.name);
}
let b = 1;

// قالب حرفي
const name = "Sanad";
console.log(\`Hello, \${name}! 2 + 3 = \${2 + 3}\`);`,
    quiz: [
      {
        questionAr: "ما ناتج `console.log(typeof null)`؟",
        questionEn: "What does `console.log(typeof null)` print?",
        optionsAr: ['"null"', '"object"', '"undefined"', "خطأ ReferenceError"],
        optionsEn: ['"null"', '"object"', '"undefined"', "A ReferenceError"],
        answer: 1,
        explanationAr:
          "خطأ تاريخي في التنفيذ الأول للغة بقي للتوافق؛ اختبر الفراغ بـ `=== null`.",
        explanationEn:
          "A historical bug from the first implementation kept for compatibility; test with `=== null`.",
      },
      {
        questionAr:
          "ماذا يحدث عند قراءة متغير `let` قبل سطر تصريحه في الكتلة نفسها؟",
        questionEn:
          "What happens when a `let` variable is read before its declaration line in the same block?",
        optionsAr: [
          "يعيد `undefined`",
          "يعيد `null`",
          "يرمي `SyntaxError` قبل التنفيذ",
          "يرمي `ReferenceError` لأنه في المنطقة الميتة الزمنية",
        ],
        optionsEn: [
          "Returns `undefined`",
          "Returns `null`",
          "Throws a `SyntaxError` before execution",
          "Throws a `ReferenceError` because it is in the Temporal Dead Zone",
        ],
        answer: 3,
        explanationAr:
          "الربط موجود لكنه غير مهيَّأ، والوصول إليه قبل التهيئة يرمي `ReferenceError`.",
        explanationEn:
          "The binding exists but is uninitialized; accessing it before initialization throws a `ReferenceError`.",
      },
      {
        questionAr: "أي عبارة عن `const user = {}; user.name = 'A';` صحيحة؟",
        questionEn:
          "Which statement about `const user = {}; user.name = 'A';` is correct?",
        optionsAr: [
          "تعمل لأن `const` يثبّت الربط لا محتوى الكائن",
          "ترمي `TypeError` لأن الكائن مجمّد",
          "ترمي `SyntaxError`",
          "تعمل فقط في الوضع الصارم",
        ],
        optionsEn: [
          "It works because `const` fixes the binding, not the object's content",
          "It throws a `TypeError` because the object is frozen",
          "It throws a `SyntaxError`",
          "It only works in strict mode",
        ],
        answer: 0,
        explanationAr:
          "إعادة إسناد `user` فقط هي الممنوعة؛ تعديل الخصائص مسموح.",
        explanationEn:
          "Only reassigning `user` is forbidden; mutating properties is allowed.",
      },
      {
        questionAr:
          "ما ناتج `fns.map(f => f())` لحلقة `for (var i=0;i<3;i++) fns.push(() => i)`؟",
        questionEn:
          "What does `fns.map(f => f())` return for `for (var i=0;i<3;i++) fns.push(() => i)`?",
        optionsAr: [
          "[0, 1, 2]",
          "[1, 2, 3]",
          "[3, 3, 3]",
          "[undefined, undefined, undefined]",
        ],
        optionsEn: [
          "[0, 1, 2]",
          "[1, 2, 3]",
          "[3, 3, 3]",
          "[undefined, undefined, undefined]",
        ],
        answer: 2,
        explanationAr:
          "`var` ينشئ ربطًا واحدًا مشتركًا، وقيمته بعد انتهاء الحلقة 3.",
        explanationEn:
          "`var` creates one shared binding, whose value is 3 once the loop finishes.",
      },
    ],
  },
  {
    slug: "type-coercion-equality",
    titleAr:
      "التحويل بين الأنواع (Coercion) والمساواة: `==` و`===` و`Object.is` والأعداد العشرية",
    titleEn:
      "Type Coercion and Equality: `==`, `===`, `Object.is`, and floating-point numbers",
    summaryAr:
      "العمليات المجرّدة `ToPrimitive` و`ToString` و`ToNumber` و`ToBoolean`، جدول القيم الزائفة، خوارزمية `==`، الفرق مع `===` و`Object.is`، مشكلة `0.1 + 0.2`، `NaN`، `BigInt`، `Number.EPSILON` و`Symbol`.",
    summaryEn:
      "The abstract operations `ToPrimitive`, `ToString`, `ToNumber` and `ToBoolean`, the falsy table, the `==` algorithm versus `===` and `Object.is`, the `0.1 + 0.2` problem, `NaN`, `BigInt`, `Number.EPSILON` and `Symbol`.",
    duration: "85 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Equality_comparisons_and_sameness",
    prerequisitesAr: [
      "الدرس السابق: الأنواع الثمانية و`typeof` و`var` / `let` / `const`.",
    ],
    prerequisitesEn: [
      "Previous lesson: the eight types, `typeof`, and `var` / `let` / `const`.",
    ],
    objectivesAr: [
      "تتبّع خطوات `ToPrimitive` وتحويلات `ToString` و`ToNumber` و`ToBoolean` كما يعرّفها المعيار.",
      "حفظ جدول القيم الزائفة (falsy) والتنبؤ بنتيجة الشروط.",
      "شرح خوارزمية `==` والتفريق بينها وبين `===` و`Object.is` واختيار المناسب.",
      "التعامل بأمان مع الأعداد العشرية و`NaN` و`BigInt` و`Number.EPSILON` و`Symbol`.",
    ],
    objectivesEn: [
      "Trace `ToPrimitive` and the `ToString`, `ToNumber` and `ToBoolean` conversions as defined by the specification.",
      "Memorize the falsy table and predict condition results.",
      "Explain the `==` algorithm, contrast it with `===` and `Object.is`, and choose appropriately.",
      "Handle floating-point numbers, `NaN`, `BigInt`, `Number.EPSILON` and `Symbol` safely.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "التحويل الضمني والصريح والعمليات المجرّدة",
          en: "Implicit and explicit coercion and the abstract operations",
        },
        paragraphs: {
          ar: [
            "JavaScript **ضعيفة الأنواع ديناميكيًا**: المتغيرات لا تحمل نوعًا، بل القيم. وعندما يتوقع عامل نوعًا غير الذي يحصل عليه، يحوّل المحرّك القيمة عبر **عمليات مجرّدة (Abstract Operations)** معرّفة في ECMA-262. التحويل **الصريح** نكتبه نحن (`Number('5')`, `String(5)`, `Boolean(x)`)، و**الضمني** يحدث تلقائيًا (`'5' * 2`, `if (x)`, `'a' + 1`).",
            "**`ToPrimitive(input, hint)`** تحوّل الكائن إلى قيمة أولية. إن كان للكائن الدالة `[Symbol.toPrimitive]` تُستدعى مع التلميح `'string'` أو `'number'` أو `'default'`. وإلا تُستعمل `OrdinaryToPrimitive`: مع التلميح `'string'` تُجرَّب `toString()` ثم `valueOf()`، ومع غيره العكس (`valueOf()` ثم `toString()`)، ويُعتمد أول ناتج أولي، وإلا يُرمى `TypeError`. المعامل `+` وعمليات `==` تستعمل التلميح `'default'` (ويُعامل كـ `number` عدا `Date` فيُعامل كـ `string`).",
            "**`ToString`**: `undefined` → `'undefined'`، `null` → `'null'`، `true` → `'true'`، الأعداد بالتمثيل العشري الأقصر (`-0` → `'0'`)، و`Symbol` يرمي `TypeError` في التحويل الضمني. **`ToNumber`**: `undefined` → `NaN`، `null` → `0`، `true` → `1`، `false` → `0`، النص يُقصّ من الفراغات ثم يُحلَّل (فارغ → `0`، غير صالح → `NaN`)، و`Symbol` و`BigInt` يرميان `TypeError` (لا خلط ضمني). **`ToBoolean`** لا ترمي أخطاء أبدًا وتعتمد على جدول ثابت.",
            "المعامل `+` خاص: بعد `ToPrimitive`، إن كان أحد الطرفين نصًا فالنتيجة **دمج نصوص**، وإلا جمع عددي. أما `-` و`*` و`/` فتحوّل دائمًا إلى أعداد. لذلك `'5' + 2` تعطي `'52'` بينما `'5' - 2` تعطي `3`.",
          ],
          en: [
            "JavaScript is **dynamically and weakly typed**: variables carry no type, values do. When an operator expects a different type from the one it receives, the engine converts the value using **abstract operations** defined in ECMA-262. **Explicit** coercion is written by us (`Number('5')`, `String(5)`, `Boolean(x)`); **implicit** coercion happens automatically (`'5' * 2`, `if (x)`, `'a' + 1`).",
            "**`ToPrimitive(input, hint)`** converts an object to a primitive. If the object has `[Symbol.toPrimitive]`, it is called with hint `'string'`, `'number'` or `'default'`. Otherwise `OrdinaryToPrimitive` runs: for hint `'string'` it tries `toString()` then `valueOf()`; for the others the reverse; the first primitive result wins, else a `TypeError` is thrown. The `+` operator and `==` use hint `'default'` (treated as `number`, except `Date`, which is treated as `string`).",
            "**`ToString`**: `undefined` → `'undefined'`, `null` → `'null'`, `true` → `'true'`, numbers use the shortest decimal representation (`-0` → `'0'`), and a `Symbol` throws a `TypeError` in implicit conversion. **`ToNumber`**: `undefined` → `NaN`, `null` → `0`, `true` → `1`, `false` → `0`, strings are trimmed then parsed (empty → `0`, invalid → `NaN`), and `Symbol` and `BigInt` throw a `TypeError` (no implicit mixing). **`ToBoolean`** never throws and uses a fixed table.",
            "The `+` operator is special: after `ToPrimitive`, if either operand is a string the result is **string concatenation**, otherwise numeric addition. `-`, `*` and `/` always convert to numbers. Hence `'5' + 2` is `'52'` while `'5' - 2` is `3`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const money = {
  amount: 50,
  [Symbol.toPrimitive](hint) {
    return hint === "string" ? \`\${this.amount} USD\` : this.amount;
  },
};

console.log(money + 10);      // 60  (hint: default -> number)
console.log(\`\${money}\`);     // "50 USD" (hint: string)
console.log(money * 2);       // 100 (hint: number)
console.log("5" + 2, "5" - 2); // "52" 3
console.log([] + {}, [] + []); // "[object Object]" ""`,
          expectedOutput: `60
50 USD
100
52 3
[object Object] `,
          explanation: {
            ar: "تحكّمنا بالتحويل بتعريف `Symbol.toPrimitive`. وفي السطر الأخير يتحوّل `[]` إلى `''` و`{}` إلى `'[object Object]'` فيحدث دمج نصوص.",
            en: "We control coercion by defining `Symbol.toPrimitive`. In the last line `[]` becomes `''` and `{}` becomes `'[object Object]'`, so concatenation occurs.",
          },
        },
      },
      {
        title: {
          ar: "جدول القيم الزائفة (Falsy) و`ToBoolean`",
          en: "The falsy table and `ToBoolean`",
        },
        paragraphs: {
          ar: [
            "تعرّف المواصفة قائمة **قصيرة ومغلقة** من القيم التي تحوَّل إلى `false`؛ كل ما عداها **truthy**. هذا يشمل أشياء مفاجئة: النص `'0'` و`'false'` وكذلك المصفوفة الفارغة `[]` والكائن الفارغ `{}` كلها truthy لأنها كائنات أو نصوص غير فارغة. وهناك قيمة شاذة قديمة `document.all` في المتصفحات تُعدّ falsy لأسباب توافقية.",
            "تُستخدم `ToBoolean` في `if` و`while` والمعامل `!` والمعامل الثلاثي و`&&`/`||`. كتابة `!!x` أو `Boolean(x)` تعطي القيمة المنطقية الصريحة. انتبه عند فحص «وجود القيمة»: `if (count)` يعامل `0` كغياب رغم أنه قيمة صحيحة، لذلك فضّل `count !== undefined` أو المعامل `??` عندما يكون الصفر مقبولًا.",
          ],
          en: [
            "The specification defines a **short, closed list** of values that convert to `false`; everything else is **truthy**. That includes surprises: the strings `'0'` and `'false'`, the empty array `[]` and the empty object `{}` are all truthy because they are non-empty strings or objects. A legacy oddity, `document.all` in browsers, is falsy for compatibility.",
            "`ToBoolean` powers `if`, `while`, `!`, the ternary and `&&`/`||`. `!!x` or `Boolean(x)` yields an explicit boolean. Be careful when testing 'has a value': `if (count)` treats `0` as absent although it is a valid value, so prefer `count !== undefined` or the `??` operator when zero is acceptable.",
          ],
        },
        table: {
          title: { ar: "القيم الزائفة الثمانية", en: "The falsy values" },
          headers: {
            ar: ["القيمة", "النوع", "ملاحظة"],
            en: ["Value", "Type", "Note"],
          },
          rows: [
            {
              cellsAr: ["false", "Boolean", "—"],
              cellsEn: ["false", "Boolean", "—"],
            },
            {
              cellsAr: ["0 و -0", "Number", "الصفر الموجب والسالب"],
              cellsEn: ["0 and -0", "Number", "Positive and negative zero"],
            },
            {
              cellsAr: ["0n", "BigInt", "صفر BigInt"],
              cellsEn: ["0n", "BigInt", "BigInt zero"],
            },
            {
              cellsAr: ["NaN", "Number", "ليس عددًا"],
              cellsEn: ["NaN", "Number", "Not a number"],
            },
            {
              cellsAr: ['"" (نص فارغ)', "String", "طوله صفر"],
              cellsEn: ['"" (empty string)', "String", "Length zero"],
            },
            { cellsAr: ["null", "Null", "—"], cellsEn: ["null", "Null", "—"] },
            {
              cellsAr: ["undefined", "Undefined", "—"],
              cellsEn: ["undefined", "Undefined", "—"],
            },
            {
              cellsAr: [
                "document.all",
                "Object",
                "استثناء توافقي في المتصفحات",
              ],
              cellsEn: [
                "document.all",
                "Object",
                "Browser compatibility exception",
              ],
            },
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const samples = [0, -0, 0n, NaN, "", null, undefined, "0", "false", [], {}, -1, Infinity];
for (const v of samples) {
  console.log(typeof v, String(v).padEnd(9), Boolean(v));
}`,
          expectedOutput: `number 0         false
number 0         false
bigint 0         false
number NaN       false
string           false
object null      false
undefined undefined false
string 0         true
string false     true
object           true
object [object Object] true
number -1        true
number Infinity  true`,
          explanation: {
            ar: "طباعة `Boolean(v)` لكل قيمة تؤكد أن `'0'` و`[]` و`{}` truthy.",
            en: "Printing `Boolean(v)` for each value confirms `'0'`, `[]` and `{}` are truthy.",
          },
        },
      },
      {
        title: {
          ar: "`==` و`===` و`Object.is`",
          en: "`==`, `===` and `Object.is`",
        },
        paragraphs: {
          ar: [
            "**المساواة الصارمة `===`** (IsStrictlyEqual): إن اختلف النوعان فالنتيجة `false` دون أي تحويل؛ وإن اتفقا تُقارَن القيمة (الكائنات بالمرجع). وهي تعتبر `NaN !== NaN` و`+0 === -0`.",
            "**المساواة المرنة `==`** (IsLooselyEqual) خوارزمية متعدّدة الخطوات عند اختلاف النوعين: `null == undefined` صحيحة فقط بين هذين (ولا تساوي أي شيء آخر)؛ عدد مع نص يُحوَّل النص إلى عدد؛ أي طرف منطقي يُحوَّل إلى عدد أولًا (لذا `true == '1'`، و`false == ''`)؛ وإن كان أحد الطرفين كائنًا والآخر أوليًا يُطبَّق `ToPrimitive` على الكائن. ينتج عنها نتائج غير متعدية (non-transitive): `'0' == 0` و`0 == ''` لكن `'0' != ''`.",
            "**`Object.is(a, b)`** (SameValue) تقارن مثل `===` لكنها تعدّ `NaN` مساويًا لنفسه وتفرّق بين `+0` و`-0`. تُستخدم في React وفي المقارنات الدقيقة. أما `SameValueZero` (تُستخدم في `includes` و`Map` و`Set`) فتعدّ `NaN` مساويًا لنفسه لكن `+0` و`-0` متساويين.",
            "التوصية العملية: استخدم `===` و`!==` دائمًا. الاستثناء المقبول: `x == null` لاختبار `null` أو `undefined` معًا باختصار.",
          ],
          en: [
            "**Strict equality `===`** (IsStrictlyEqual): if the types differ the result is `false` with no conversion; if they match, values are compared (objects by reference). It treats `NaN !== NaN` and `+0 === -0`.",
            "**Loose equality `==`** (IsLooselyEqual) is a multi-step algorithm when types differ: `null == undefined` is true only between those two (neither equals anything else); number vs string converts the string to a number; a boolean operand is converted to a number first (so `true == '1'` and `false == ''`); an object vs primitive applies `ToPrimitive` to the object. The results are non-transitive: `'0' == 0` and `0 == ''` but `'0' != ''`.",
            "**`Object.is(a, b)`** (SameValue) behaves like `===` except `NaN` equals itself and `+0` differs from `-0`. It is used by React and in precise comparisons. **SameValueZero** (used by `includes`, `Map`, `Set`) also treats `NaN` as equal to itself but considers `+0` and `-0` equal.",
            "Practical rule: always use `===` and `!==`. One accepted exception: `x == null` as a concise test for `null` or `undefined`.",
          ],
        },
        table: {
          title: { ar: "مقارنة ثلاث مساواة", en: "Three sameness algorithms" },
          headers: {
            ar: ["التعبير", "==", "===", "Object.is"],
            en: ["Expression", "==", "===", "Object.is"],
          },
          rows: [
            {
              cellsAr: ["0, '0'", "true", "false", "false"],
              cellsEn: ["0, '0'", "true", "false", "false"],
            },
            {
              cellsAr: ["null, undefined", "true", "false", "false"],
              cellsEn: ["null, undefined", "true", "false", "false"],
            },
            {
              cellsAr: ["NaN, NaN", "false", "false", "true"],
              cellsEn: ["NaN, NaN", "false", "false", "true"],
            },
            {
              cellsAr: ["0, -0", "true", "true", "false"],
              cellsEn: ["0, -0", "true", "true", "false"],
            },
            {
              cellsAr: ["[] , ![]", "true", "false", "false"],
              cellsEn: ["[] , ![]", "true", "false", "false"],
            },
            {
              cellsAr: ["{}, {}", "false", "false", "false"],
              cellsEn: ["{}, {}", "false", "false", "false"],
            },
          ],
        },
        callout: {
          kind: "note",
          title: { ar: "لغز `[] == ![]`", en: "The `[] == ![]` puzzle" },
          body: {
            ar: "`![]` تساوي `false` (المصفوفة truthy)، فيصبح `[] == false`؛ ثم `false` ← `0`، و`[]` ← `''` ← `0`. إذن `0 == 0` صحيحة. لا تستعمل هذا في الشيفرة الحقيقية!",
            en: "`![]` is `false` (arrays are truthy), so it becomes `[] == false`; then `false` → `0` and `[]` → `''` → `0`. So `0 == 0` is true. Never rely on this in real code!",
          },
        },
      },
      {
        title: {
          ar: "الأعداد العشرية و`NaN` و`BigInt` و`Symbol`",
          en: "Floating point, `NaN`, `BigInt` and `Symbol`",
        },
        paragraphs: {
          ar: [
            "الأعداد تُخزَّن بصيغة **IEEE 754 binary64**: 1 بت إشارة، 11 بت للأس، 52 بت للجزء الكسري. الكسور مثل `0.1` لا تُمثَّل تمثيلًا ثنائيًا منتهيًا (كما أن 1/3 لا يُكتب بدقة عشريًا)، فتُقرَّب إلى أقرب قيمة مخزَّنة. لذلك `0.1 + 0.2` تعطي `0.30000000000000004`. هذا ليس عيبًا في JavaScript بل في الصيغة، وتجده في Python وJava وC. الحل للمقارنة: استخدم هامش خطأ **`Number.EPSILON`** (الفرق بين 1 وأصغر عدد أكبر منه، ≈ 2.22e-16): `Math.abs(a - b) < Number.EPSILON` صالحة للأعداد القريبة من 1، أما لغيرها فاستعمل هامشًا نسبيًا. وللأموال استعمل أعدادًا صحيحة بأصغر وحدة (قروش) أو `BigInt` أو مكتبة عشرية.",
            "**`NaN`** (Not-a-Number) هي النتيجة الفاشلة للعمليات العددية (`0/0`, `Number('abc')`). وهي القيمة الوحيدة غير المساوية لنفسها. للتحقق استخدم **`Number.isNaN(x)`** (لا تحوّل) وتجنّب `isNaN` العامة التي تحوّل أولًا فتعطي `isNaN('abc') === true`. قسمة عدد على صفر تعطي `Infinity` لا خطأ.",
            "**`BigInt`** عدد صحيح بدقة غير محدودة، يُكتب `123n` أو `BigInt('123')`. لا يخلط مع `number` ضمنيًا: `1n + 1` يرمي `TypeError`، لكن المقارنة مسموحة (`1n == 1` صحيحة، `1n === 1` خاطئة). والقسمة تقتطع (`5n / 2n === 2n`). لا يعمل مع `Math.*`.",
            "**`Symbol`** نوع أولي ينتج قيمًا **فريدة** غير قابلة للتخمين: `Symbol('id') !== Symbol('id')`. يُستعمل مفتاحًا لخصائص لا تتصادم، وتُخفى من `for...in` و`Object.keys`، ومنه «الرموز المعروفة» مثل `Symbol.iterator` و`Symbol.toPrimitive`. لا يتحوّل ضمنيًا إلى نص: استخدم `.toString()` أو `.description`.",
          ],
          en: [
            "Numbers are stored as **IEEE 754 binary64**: 1 sign bit, 11 exponent bits, 52 fraction bits. Fractions like `0.1` have no finite binary expansion (just as 1/3 has no exact decimal one), so they are rounded to the nearest representable value. Therefore `0.1 + 0.2` is `0.30000000000000004`. This is not a JavaScript flaw but a property of the format, shared with Python, Java and C. For comparisons use a tolerance based on **`Number.EPSILON`** (the gap between 1 and the next larger number, ≈ 2.22e-16): `Math.abs(a - b) < Number.EPSILON` works near 1, otherwise use a relative tolerance. For money, use integers in the smallest unit (cents), `BigInt`, or a decimal library.",
            "**`NaN`** (Not-a-Number) is the failure result of numeric operations (`0/0`, `Number('abc')`) and the only value not equal to itself. Test it with **`Number.isNaN(x)`** (no coercion) and avoid the global `isNaN`, which coerces first so `isNaN('abc') === true`. Dividing a number by zero yields `Infinity`, not an error.",
            "**`BigInt`** is an arbitrary-precision integer written `123n` or `BigInt('123')`. It does not mix implicitly with `number`: `1n + 1` throws a `TypeError`, though comparison is allowed (`1n == 1` is true, `1n === 1` is false). Division truncates (`5n / 2n === 2n`). It does not work with `Math.*`.",
            "**`Symbol`** is a primitive producing **unique**, unguessable values: `Symbol('id') !== Symbol('id')`. It is used for collision-free property keys, hidden from `for...in` and `Object.keys`, and underpins well-known symbols such as `Symbol.iterator` and `Symbol.toPrimitive`. It does not coerce implicitly to a string: use `.toString()` or `.description`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `console.log(0.1 + 0.2);                          // 0.30000000000000004
console.log(0.1 + 0.2 === 0.3);                  // false
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true

console.log(NaN === NaN, Object.is(NaN, NaN), Number.isNaN("abc"), isNaN("abc"));
console.log(Object.is(0, -0), 0 === -0);

console.log(2n ** 64n);                          // 18446744073709551616n
try { console.log(1n + 1); } catch (e) { console.log(e.name); }

const a = Symbol("id"), b = Symbol("id");
console.log(a === b, a.description);`,
          expectedOutput: `0.30000000000000004
false
true
false true false true
false true
18446744073709551616n
TypeError
false id`,
          explanation: {
            ar: "`Number.isNaN` لا تحوّل النص فتعطي `false`، بينما `isNaN` العامة تحوّله إلى `NaN` فتعطي `true`.",
            en: "`Number.isNaN` does not coerce the string so it gives `false`, while the global `isNaN` coerces it to `NaN` and returns `true`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "المقارنة المباشرة للأعداد العشرية",
          en: "Comparing floats directly",
        },
        body: {
          ar: "`0.1 + 0.2 === 0.3` خاطئة. قارن بهامش خطأ أو احسب بالأعداد الصحيحة (قروش).",
          en: "`0.1 + 0.2 === 0.3` is false. Compare within a tolerance or compute with integers (cents).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص الوجود بـ `if (value)`",
          en: "Existence checks with `if (value)`",
        },
        body: {
          ar: "يعامل `0` و`''` و`false` كأنها غير موجودة. استخدم `value != null` أو `??` عندما تكون هذه قيمًا صالحة.",
          en: "It treats `0`, `''` and `false` as missing. Use `value != null` or `??` when these are valid values.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الخلط بين `+` الدمج والجمع",
          en: "Concatenation vs addition with `+`",
        },
        body: {
          ar: "قيم النماذج في الويب نصوص دائمًا: `input.value + 1` تعطي `'51'` لا `6`. حوّل صراحة بـ `Number()` أولًا.",
          en: "Web form values are always strings: `input.value + 1` gives `'51'`, not `6`. Convert explicitly with `Number()` first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: دالة مقارنة عشرية آمنة",
          en: "Exercise: a safe float comparison",
        },
        prompt: {
          ar: "اكتب الدالة `almostEqual(a, b)` التي تعيد `true` للأعداد المتقاربة بهامش نسبي، وتتعامل مع `NaN` بإرجاع `false`.",
          en: "Write `almostEqual(a, b)` that returns `true` for numbers within a relative tolerance and returns `false` if either is `NaN`.",
        },
        requirements: {
          ar: [
            "استخدام `Number.EPSILON`.",
            "اختبار `0.1 + 0.2` مع `0.3`.",
            "اختبار `NaN`.",
          ],
          en: [
            "Use `Number.EPSILON`.",
            "Test `0.1 + 0.2` against `0.3`.",
            "Test `NaN`.",
          ],
        },
        hint: {
          ar: "اجعل الهامش `Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b))`.",
          en: "Make the tolerance `Number.EPSILON * Math.max(1, Math.abs(a), Math.abs(b))`.",
        },
        solution: {
          language: "JavaScript",
          code: `function almostEqual(a, b) {
  if (Number.isNaN(a) || Number.isNaN(b)) return false;
  const scale = Math.max(1, Math.abs(a), Math.abs(b));
  return Math.abs(a - b) <= Number.EPSILON * scale * 4;
}
console.log(almostEqual(0.1 + 0.2, 0.3), almostEqual(NaN, NaN), almostEqual(1, 1.1));`,
          explanation: {
            ar: "الهامش يتناسب مع حجم العددين، وعامل 4 يغطي تراكم خطأ عدة عمليات.",
            en: "The tolerance scales with magnitude and the factor 4 covers error accumulated over a few operations.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: توقّع نتائج التحويل",
          en: "Exercise: predict the coercions",
        },
        prompt: {
          ar: "توقّع ناتج: `[] + []`, `'3' * '4'`, `null + 1`, `undefined + 1`, `true + true`, `'b' + 'a' + +'a' + 'a'`.",
          en: "Predict: `[] + []`, `'3' * '4'`, `null + 1`, `undefined + 1`, `true + true`, `'b' + 'a' + +'a' + 'a'`.",
        },
        hint: {
          ar: "طبّق `ToPrimitive` ثم `ToNumber`؛ ولاحظ أن `+'a'` هو `NaN`.",
          en: "Apply `ToPrimitive` then `ToNumber`; note that `+'a'` is `NaN`.",
        },
        solution: {
          language: "JavaScript",
          code: `console.log([] + [], "3" * "4", null + 1, undefined + 1, true + true, "b" + "a" + +"a" + "a");
// "" 12 1 NaN 2 "baNaNa"`,
          explanation: {
            ar: "الناتج: نص فارغ، 12، 1، NaN، 2، `baNaNa`.",
            en: "Result: empty string, 12, 1, NaN, 2, `baNaNa`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التحويل يمرّ عبر `ToPrimitive` و`ToString` و`ToNumber` و`ToBoolean`، و`+` يدمج النصوص عند وجود نص.",
      "القيم الزائفة قائمة مغلقة؛ `'0'` و`[]` و`{}` truthy.",
      "استخدم `===` دائمًا؛ و`Object.is` عند الحاجة لتمييز `NaN` و`-0`.",
      "لا تقارن الأعداد العشرية مباشرة؛ استعمل هامشًا أو أعدادًا صحيحة أو `BigInt`.",
    ],
    takeawaysEn: [
      "Coercion flows through `ToPrimitive`, `ToString`, `ToNumber` and `ToBoolean`; `+` concatenates when a string is present.",
      "Falsy is a closed list; `'0'`, `[]` and `{}` are truthy.",
      "Always use `===`; use `Object.is` when you must distinguish `NaN` and `-0`.",
      "Never compare floats directly; use a tolerance, integers, or `BigInt`.",
    ],
    glossary: [
      {
        term: "Coercion",
        definition: {
          ar: "تحويل قيمة من نوع إلى آخر، صريحًا كان أو ضمنيًا.",
          en: "Converting a value from one type to another, explicit or implicit.",
        },
      },
      {
        term: "Falsy",
        definition: {
          ar: "قيمة تتحوّل إلى `false` عبر `ToBoolean`.",
          en: "A value that converts to `false` via `ToBoolean`.",
        },
      },
      {
        term: "IEEE 754",
        definition: {
          ar: "معيار تمثيل الأعداد العشرية الثنائية الذي يعتمده نوع `number`.",
          en: "The binary floating-point standard used by the `number` type.",
        },
      },
      {
        term: "Number.EPSILON",
        definition: {
          ar: "أصغر فرق بين 1 وأقرب عدد أكبر منه قابل للتمثيل (≈ 2.22e-16).",
          en: "The difference between 1 and the smallest representable number greater than 1 (≈ 2.22e-16).",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `console.log("5" + 2, "5" - 2, +"", +" 42 ", +"4x");
console.log(null == undefined, null == 0, "0" == false, [] == ![]);
console.log(NaN === NaN, Object.is(NaN, NaN), Object.is(0, -0));
console.log(0.1 + 0.2, Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON);
console.log(9007199254740992 + 1, 9007199254740992n + 1n);
console.log([0, "", null, "0", [], {}].map(Boolean));`,
    quiz: [
      {
        questionAr: "ما ناتج `'5' + 2` و`'5' - 2` على الترتيب؟",
        questionEn: "What are `'5' + 2` and `'5' - 2`, respectively?",
        optionsAr: ["7 و3", "'52' و3", "'52' و'52'", "7 و'3'"],
        optionsEn: ["7 and 3", "'52' and 3", "'52' and '52'", "7 and '3'"],
        answer: 1,
        explanationAr:
          "`+` يدمج النصوص عند وجود نص، أما `-` فيحوّل إلى أعداد دائمًا.",
        explanationEn:
          "`+` concatenates when a string is involved, while `-` always converts to numbers.",
      },
      {
        questionAr: "أي قيمة من التالية truthy؟",
        questionEn: "Which of these values is truthy?",
        optionsAr: ["`0n`", "`NaN`", "`'0'`", "`''`"],
        optionsEn: ["`0n`", "`NaN`", "`'0'`", "`''`"],
        answer: 2,
        explanationAr:
          "النص `'0'` غير فارغ فهو truthy، بينما الباقي ضمن قائمة القيم الزائفة.",
        explanationEn:
          "`'0'` is a non-empty string so it is truthy; the others are in the falsy list.",
      },
      {
        questionAr: "ما الذي تميّز به `Object.is` عن `===`؟",
        questionEn: "How does `Object.is` differ from `===`?",
        optionsAr: [
          "تحوّل الأنواع قبل المقارنة",
          "تقارن الكائنات بمحتواها",
          "تعدّ `NaN` مساويًا لنفسه وتفرّق بين `+0` و`-0`",
          "تعدّ `null` مساويًا لـ `undefined`",
        ],
        optionsEn: [
          "It coerces types before comparing",
          "It compares objects by content",
          "It treats `NaN` as equal to itself and distinguishes `+0` from `-0`",
          "It treats `null` as equal to `undefined`",
        ],
        answer: 2,
        explanationAr:
          "هذا هو الفرق الوحيد تقريبًا بين SameValue وIsStrictlyEqual.",
        explanationEn:
          "That is essentially the only difference between SameValue and IsStrictlyEqual.",
      },
      {
        questionAr: "لماذا تعطي `0.1 + 0.2` القيمة `0.30000000000000004`؟",
        questionEn: "Why is `0.1 + 0.2` equal to `0.30000000000000004`?",
        optionsAr: [
          "خلل في محرّك V8",
          "لأن JavaScript تحوّل الأعداد إلى نصوص",
          "لأن `0.1` و`0.2` لا يُمثَّلان تمثيلًا ثنائيًا دقيقًا في IEEE 754",
          "لأن الجمع في JavaScript تقريبي دائمًا",
        ],
        optionsEn: [
          "A bug in V8",
          "Because JavaScript converts numbers to strings",
          "Because `0.1` and `0.2` have no exact binary representation in IEEE 754",
          "Because addition in JavaScript is always approximate",
        ],
        answer: 2,
        explanationAr:
          "التقريب في الصيغة الثنائية يراكم خطأ صغيرًا يظهر في الناتج؛ تتشاركه اللغات كلها.",
        explanationEn:
          "Rounding in the binary format accumulates a tiny error visible in the result; all languages share it.",
      },
    ],
  },
  {
    slug: "operators-control-flow",
    titleAr:
      "العوامل وتدفّق التحكّم: `&&` و`??` و`?.` والأولوية والحلقات والتسميات",
    titleEn:
      "Operators and Control Flow: `&&`, `??`, `?.`, precedence, loops and labels",
    summaryAr:
      "العوامل الحسابية والمقارنة والمنطقية، التقييم المختصر (Short-circuit)، `??` و`?.` و`??=`، جدول الأولوية، `if` و`switch` والحلقات، الفرق بين `for...of` و`for...in`، التسميات و`break` و`continue`، وقيمة اكتمال الحلقة.",
    summaryEn:
      "Arithmetic, comparison and logical operators, short-circuit evaluation, `??`, `?.` and `??=`, the precedence table, `if`, `switch` and loops, `for...of` versus `for...in`, labels with `break` and `continue`, and loop completion values.",
    duration: "90 دقيقة",
    source:
      "https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Operators/Operator_precedence",
    prerequisitesAr: ["الدرسان السابقان: الأنواع والتحويل والمساواة."],
    prerequisitesEn: [
      "The two previous lessons: types, coercion and equality.",
    ],
    objectivesAr: [
      "استخدام العوامل الحسابية والمقارنة والمنطقية مع فهم الأولوية والتجميع (Associativity).",
      "شرح التقييم المختصر لـ `&&` و`||` و`??` والفرق بينها، واستخدام `?.` و`??=`.",
      "كتابة `if` و`switch` والحلقات المناسبة، والتفريق بين `for...of` و`for...in`.",
      "استخدام التسميات مع `break` و`continue` وفهم قيمة اكتمال الحلقات.",
    ],
    objectivesEn: [
      "Use arithmetic, comparison and logical operators while understanding precedence and associativity.",
      "Explain short-circuit evaluation of `&&`, `||` and `??`, and use `?.` and `??=`.",
      "Write appropriate `if`, `switch` and loop constructs and distinguish `for...of` from `for...in`.",
      "Use labels with `break` and `continue` and understand loop completion values.",
    ],
    explanationAr: [],
    explanationEn: [],
    sections: [
      {
        title: {
          ar: "العوامل الحسابية والمقارنة والمنطقية",
          en: "Arithmetic, comparison and logical operators",
        },
        paragraphs: {
          ar: [
            "العوامل الحسابية: `+ - * / %` و`**` (الأُس، يجمّع من اليمين: `2 ** 3 ** 2 === 512`)، والزيادة `++` والنقصان `--` بصيغتين: **السابقة** `++i` تعيد القيمة الجديدة، و**اللاحقة** `i++` تعيد القيمة القديمة. العامل `%` يحتفظ بإشارة المقسوم (`-5 % 3 === -2`)، لذا لحساب باقٍ موجب استخدم `((a % n) + n) % n`. والقسمة على صفر تعطي `Infinity` أو `NaN`. العامل `+` الأحادي يحوّل إلى عدد (`+'42'`).",
            "عوامل المقارنة `< > <= >=`: إن كان الطرفان نصّين تُقارَن **أحاديًا بحسب وحدات UTF-16** (`'10' < '9'` صحيحة!)، وإلا يُحوَّل الطرفان إلى أعداد. أي مقارنة مع `NaN` تعطي `false`. ومع `==` و`===` كما رأينا.",
            "العوامل المنطقية `&&` و`||` و`!` **لا تعيد قيمًا منطقية بالضرورة** بل تعيد أحد المعاملين. `a && b` تعيد `a` إن كانت زائفة وإلا `b`. `a || b` تعيد `a` إن كانت truthy وإلا `b`. وهذا هو **التقييم المختصر (Short-circuit)**: الطرف الأيمن **لا يُقيَّم** إن كفى الأيسر لتحديد النتيجة، وهو يتيح أنماطًا مثل `user && user.name` و`value || 'default'` واستدعاء دالة بشرط.",
            "**عامل الدمج الصفري `??`** يعيد الطرف الأيمن فقط إذا كان الأيسر `null` أو `undefined`، فلا يعامل `0` و`''` و`false` كغياب (بخلاف `||`). **السلسلة الاختيارية `?.`** توقف التقييم وتعيد `undefined` إن كان ما قبلها `null` أو `undefined`: `user?.address?.city` و`arr?.[0]` و`fn?.()`. و**عوامل الإسناد المنطقي** `||=` و`&&=` و`??=` تُسند فقط عند الحاجة وتحافظ على الاختصار: `opts.retries ??= 3`.",
          ],
          en: [
            "Arithmetic operators: `+ - * / %` and `**` (exponent, right-associative: `2 ** 3 ** 2 === 512`), plus increment `++` and decrement `--` in two forms: **prefix** `++i` returns the new value and **postfix** `i++` returns the old value. `%` keeps the sign of the dividend (`-5 % 3 === -2`), so for a non-negative remainder use `((a % n) + n) % n`. Division by zero gives `Infinity` or `NaN`. Unary `+` converts to a number (`+'42'`).",
            "Relational operators `< > <= >=`: if both operands are strings they are compared **lexicographically by UTF-16 code units** (`'10' < '9'` is true!); otherwise both are converted to numbers. Any comparison involving `NaN` is `false`. Equality we covered earlier.",
            "The logical operators `&&`, `||` and `!` **do not necessarily return booleans**; `&&` and `||` return one of the operands. `a && b` returns `a` if it is falsy, else `b`. `a || b` returns `a` if it is truthy, else `b`. This is **short-circuit evaluation**: the right operand is **not evaluated** when the left decides the result, enabling patterns like `user && user.name`, `value || 'default'` and conditional calls.",
            "The **nullish coalescing operator `??`** returns the right side only when the left is `null` or `undefined`, so `0`, `''` and `false` are not treated as missing (unlike `||`). **Optional chaining `?.`** stops evaluation and returns `undefined` if the preceding value is `null` or `undefined`: `user?.address?.city`, `arr?.[0]`, `fn?.()`. The **logical assignment operators** `||=`, `&&=` and `??=` assign only when needed and short-circuit: `opts.retries ??= 3`.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const settings = { volume: 0, title: "", user: null };

console.log(settings.volume || 50);   // 50 (0 قيمة كاذبة)
console.log(settings.volume ?? 50);   // 0 (0 قيمة حقيقية)
console.log(settings.user?.name);     // undefined، بلا TypeError
console.log(settings.user?.name ?? "guest");

settings.theme ??= "dark";            // يُسند فقط إن null/undefined
settings.volume ||= 10;               // يُسند لأن 0 كاذب
console.log(settings.theme, settings.volume);

let calls = 0;
const touch = () => (calls++, true);
false && touch();                     // touch لا تُنادى أبدًا
console.log(calls, "10" < "9", 10 < 9, -5 % 3, 2 ** 3 ** 2);`,
          expectedOutput: `50
0
undefined
guest
dark 10
0 true false -2 512`,
          explanation: {
            ar: "`||` يتجاوز الصفر لأنه falsy بينما `??` يحافظ عليه. ولم تُستدعَ `touch` أبدًا بسبب الاختصار.",
            en: "`||` replaces zero because it is falsy, while `??` keeps it. `touch` is never called because of short-circuiting.",
          },
        },
        callout: {
          kind: "warning",
          title: {
            ar: "خلط `??` مع `&&` / `||`",
            en: "Mixing `??` with `&&` / `||`",
          },
          body: {
            ar: "كتابة `a ?? b || c` بلا أقواس **خطأ صياغة (SyntaxError)** بحسب المعيار؛ ضع الأقواس صراحة: `(a ?? b) || c`.",
            en: "`a ?? b || c` without parentheses is a **SyntaxError** by specification; add them explicitly: `(a ?? b) || c`.",
          },
        },
      },
      {
        title: {
          ar: "الأولوية والتجميع (Precedence & Associativity)",
          en: "Precedence and associativity",
        },
        paragraphs: {
          ar: [
            "عندما يحتوي تعبير على عدة عوامل، تحدد **الأولوية (Precedence)** أيها يرتبط بمعاملاته أولًا (الأعلى أولًا)، وعند التساوي يحدد **التجميع (Associativity)** الاتجاه: معظم الثنائية يسار→يمين، أما `**` والإسناد والشرطي `?:` والأحاديات فيمين→يسار. تذكّر أن الأولوية تحدد **شكل الشجرة** وليس **ترتيب التقييم**: المعاملات تُقيَّم عادةً من اليسار إلى اليمين، حتى لو كان العامل أعلى أولوية على اليمين.",
            "أمثلة: `1 + 2 * 3` = 7، `a || b && c` تعني `a || (b && c)`، و`typeof x === 'string'` تعني `(typeof x) === 'string'` لأن `typeof` أعلى من `===`، و`a = b = 5` تعني `a = (b = 5)`. القاعدة العملية: عند أدنى شك، استخدم الأقواس لتوضيح القصد للقارئ.",
          ],
          en: [
            "When an expression has several operators, **precedence** decides which binds to its operands first (higher first); for equal precedence **associativity** chooses the direction: most binary operators are left-to-right, while `**`, assignment, the conditional `?:` and unary operators are right-to-left. Remember: precedence decides the **shape of the parse tree**, not the **evaluation order** of operands, which are generally evaluated left to right even if a higher-precedence operator sits on the right.",
            "Examples: `1 + 2 * 3` is 7; `a || b && c` means `a || (b && c)`; `typeof x === 'string'` means `(typeof x) === 'string'` because `typeof` binds tighter than `===`; `a = b = 5` means `a = (b = 5)`. Practical rule: when in doubt, add parentheses to show intent.",
          ],
        },
        table: {
          title: {
            ar: "جدول أولوية مختصر (من الأعلى إلى الأدنى)",
            en: "Condensed precedence table (high to low)",
          },
          headers: {
            ar: ["المستوى", "العوامل", "التجميع"],
            en: ["Level", "Operators", "Associativity"],
          },
          rows: [
            {
              cellsAr: ["18", "( ) التجميع، `a.b`، `a?.b`، `a()`", "—/يسار"],
              cellsEn: ["18", "( ) grouping, `a.b`, `a?.b`, `a()`", "—/left"],
            },
            {
              cellsAr: [
                "15",
                "`!`، `~`، `+` `-` أحاديان، `typeof`، `++` `--` سابقة",
                "يمين",
              ],
              cellsEn: [
                "15",
                "`!`, `~`, unary `+` `-`, `typeof`, prefix `++` `--`",
                "right",
              ],
            },
            {
              cellsAr: ["14", "`**`", "يمين"],
              cellsEn: ["14", "`**`", "right"],
            },
            {
              cellsAr: ["13", "`*` `/` `%`", "يسار"],
              cellsEn: ["13", "`*` `/` `%`", "left"],
            },
            {
              cellsAr: ["12", "`+` `-`", "يسار"],
              cellsEn: ["12", "`+` `-`", "left"],
            },
            {
              cellsAr: ["10", "`<` `<=` `>` `>=` `in` `instanceof`", "يسار"],
              cellsEn: ["10", "`<` `<=` `>` `>=` `in` `instanceof`", "left"],
            },
            {
              cellsAr: ["9", "`==` `!=` `===` `!==`", "يسار"],
              cellsEn: ["9", "`==` `!=` `===` `!==`", "left"],
            },
            {
              cellsAr: ["5–4", "`&&` ثم `||` و`??`", "يسار"],
              cellsEn: ["5–4", "`&&` then `||` and `??`", "left"],
            },
            {
              cellsAr: ["2", "`?:` والإسناد `=` `+=` `??=` …", "يمين"],
              cellsEn: ["2", "`?:` and assignment `=` `+=` `??=` …", "right"],
            },
            {
              cellsAr: ["1", "الفاصلة `,`", "يسار"],
              cellsEn: ["1", "comma `,`", "left"],
            },
          ],
        },
      },
      {
        title: {
          ar: "الشروط: `if` و`switch` والمعامل الثلاثي",
          en: "Conditionals: `if`, `switch` and the ternary",
        },
        paragraphs: {
          ar: [
            "الجملة `if (cond) {...} else if ... else {...}` تطبّق `ToBoolean` على الشرط. استخدم الأقواس `{}` دائمًا حتى للجملة الواحدة لتجنب أخطاء الإضافة اللاحقة. المعامل الثلاثي `cond ? a : b` **تعبير** يُنتج قيمة، فيناسب الإسناد؛ أما `if` فهي **جملة** لا تنتج قيمة.",
            "الجملة `switch` تقارن بـ **`===`** (لا `==`) وتبدأ من أول `case` مطابقة ثم **تستمر في تنفيذ ما بعدها (Fall-through)** حتى تجد `break` أو تنتهي الكتلة. الفرع `default` يُنفَّذ عند عدم التطابق ويمكن وضعه في أي موضع. وكل `case` يشارك **نطاق الكتلة نفسها**، لذا ضع `{ }` حول `case` الذي يصرّح عن `let`/`const` لتفادي تعارض الأسماء.",
            "لإختيار شكل مناسب: `if/else` للشروط المركّبة، و`switch` لمطابقة قيمة واحدة مع عدة ثوابت، وكائن بحث (lookup object) أو `Map` عند ربط مفاتيح بقيم أو دوال.",
          ],
          en: [
            "`if (cond) {...} else if ... else {...}` applies `ToBoolean` to the condition. Always use braces, even for one statement, to avoid errors when adding lines later. The ternary `cond ? a : b` is an **expression** producing a value, suitable for assignment; `if` is a **statement** and produces none.",
            "`switch` compares using **`===`** (not `==`), starts at the first matching `case`, and then **keeps executing the following cases (fall-through)** until a `break` or the end of the block. `default` runs when nothing matches and may appear anywhere. All cases share **one block scope**, so wrap a `case` that declares `let`/`const` in `{ }` to avoid name clashes.",
            "Choosing a form: `if/else` for compound conditions, `switch` for matching one value against many constants, and a lookup object or `Map` when mapping keys to values or functions.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `function label(n) {
  switch (typeof n) {
    case "number": {
      const sign = n < 0 ? "negative" : n === 0 ? "zero" : "positive";
      return \`number (\${sign})\`;
    }
    case "string":
    case "symbol":      // سقوط: فرع مشترك
      return "text-like";
    default:
      return "other";
  }
}
console.log(label(-3), label("x"), label(Symbol()), label(null));

switch (1) { case "1": console.log("loose"); break; default: console.log("strict ==="); }`,
          expectedOutput: `number (negative) text-like text-like other
strict ===`,
          explanation: {
            ar: "تجاور `case` بلا `break` يشارك المنطق نفسه، و`switch` رفضت `'1'` لأنها لا تطابق `1` بـ `===`.",
            en: "Adjacent `case` labels without `break` share one branch, and `switch` rejected `'1'` because it is not `===` to `1`.",
          },
        },
      },
      {
        title: {
          ar: "الحلقات: `for` و`while` و`for...of` و`for...in`",
          en: "Loops: `for`, `while`, `for...of` and `for...in`",
        },
        paragraphs: {
          ar: [
            "الحلقة `for (init; test; update)` تُنفّذ `init` مرة واحدة، ثم تفحص `test` قبل كل دورة، وتنفّذ `update` بعدها. `while` تفحص قبل الدورة، و`do...while` تنفّذ الجسم مرة واحدة على الأقل ثم تفحص. تأكد دائمًا من وجود ما يجعل الشرط يصبح خاطئًا حتى لا تقع في حلقة لا نهائية.",
            "**`for...of`** تمرّ على **القيم** القابلة للتكرار (Iterables): المصفوفات والنصوص و`Map` و`Set` وغيرها ممّن يملك `[Symbol.iterator]`، وتدعم `break` و`await`. **`for...in`** تمرّ على **مفاتيح الخصائص النصية القابلة للعدّ** في الكائن **وسلسلة وراثته**، وتعيد المفاتيح نصوصًا حتى في المصفوفات (`'0'`, `'1'`) وبترتيب غير مضمون للمصفوفات المعدّلة. لذا: استخدم `for...of` للمصفوفات و`Object.keys/entries` للكائنات، وتجنب `for...in` إلا لحالات خاصة مع `Object.hasOwn`.",
            "الدوال العليا مثل `forEach` و`map` و`filter` تعبّر عن النية بوضوح لكن لا يمكن إيقاف `forEach` بـ `break` ولا تعمل مع `await` بصورة متسلسلة، فاستعمل `for...of` عند الحاجة لذلك.",
          ],
          en: [
            "`for (init; test; update)` runs `init` once, tests before every iteration and runs `update` after it. `while` tests before each iteration and `do...while` runs the body at least once then tests. Always ensure something eventually makes the condition false, or you get an infinite loop.",
            "**`for...of`** iterates the **values** of an iterable — arrays, strings, `Map`, `Set` and anything with `[Symbol.iterator]` — and supports `break` and `await`. **`for...in`** iterates **enumerable string property keys** of an object **including its prototype chain**, and yields keys as strings even for arrays (`'0'`, `'1'`). So: use `for...of` for arrays, `Object.keys/entries` for objects, and avoid `for...in` except for special cases combined with `Object.hasOwn`.",
            "Higher-order helpers such as `forEach`, `map` and `filter` express intent clearly, but `forEach` cannot be stopped with `break` and does not await sequentially, so use `for...of` when you need either.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const arr = ["a", "b"];
arr.extra = "x";               // خاصية خاصة قابلة للعد على المصفوفة

for (const v of arr) console.log("of:", v);
for (const k in arr) console.log("in:", k, typeof k);

for (const ch of "ص🙂") console.log(ch);   // يكرر نقاط الترميز

const proto = { inherited: 1 };
const obj = Object.create(proto);
obj.own = 2;
for (const k in obj) console.log(k);      // خاص، موروث
console.log(Object.keys(obj));            // ["own"]`,
          expectedOutput: `of: a
of: b
in: 0 string
in: 1 string
in: extra string
ص
🙂
own
inherited
[ 'own' ]`,
          explanation: {
            ar: "`for...in` أظهرت الخاصية الإضافية والمفاتيح كنصوص والخاصية الموروثة، بينما `for...of` أعطت القيم فقط.",
            en: "`for...in` exposed the extra property, string keys and inherited property, whereas `for...of` gave only the values.",
          },
        },
      },
      {
        title: {
          ar: "التسميات و`break` و`continue` وقيمة الاكتمال",
          en: "Labels, `break`, `continue` and completion values",
        },
        paragraphs: {
          ar: [
            "`break` تنهي أقرب حلقة أو `switch`، و`continue` تقفز إلى الدورة التالية (في `for` تنفّذ `update` أولًا). ولإنهاء حلقة **خارجية** من داخل حلقة متداخلة نستخدم **التسمية (Label)**: `outer: for (...) { for (...) { if (x) break outer; } }`. و`continue outer` تنتقل للدورة التالية في الحلقة الخارجية. التسميات تستعمل بقدر قليل، وغالبًا يكون استخراج الحلقة إلى دالة وإرجاع `return` أوضح.",
            "في المواصفة، كل جملة تنتج **سجل اكتمال (Completion Record)** من نوع `normal` أو `break` أو `continue` أو `return` أو `throw` مع قيمة اختيارية. ولهذا يمكن لـ `eval('for(var i=0;i<3;i++){i}')` أن تعيد آخر قيمة (`2`)، لكن هذه القيم غير متاحة في الشيفرة العادية. المفيد عمليًا: `return` داخل `try` مع `finally` ينفّذ `finally` أولًا، وأن `finally` التي تحتوي `return` أو `break` **تلغي** أي استثناء أو `return` سابق.",
            "أمان الحلقات: لا تعدّل المصفوفة التي تمرّ عليها بإضافة أو حذف عناصر أثناء الدوران، واحذر من الحلقات اللانهائية في كود يعمل على خيط الواجهة لأنه يجمّد الصفحة.",
          ],
          en: [
            "`break` exits the nearest loop or `switch`; `continue` jumps to the next iteration (in `for` it runs `update` first). To exit an **outer** loop from within a nested one use a **label**: `outer: for (...) { for (...) { if (x) break outer; } }`. `continue outer` proceeds to the next iteration of the outer loop. Use labels sparingly; extracting the loop into a function and using `return` is often clearer.",
            "In the specification every statement produces a **Completion Record** of type `normal`, `break`, `continue`, `return` or `throw` with an optional value. That is why `eval('for(var i=0;i<3;i++){i}')` can return the last value (`2`), though such values are not accessible in ordinary code. Practically useful: a `return` inside `try` runs `finally` first, and a `finally` block containing `return` or `break` **overrides** any earlier exception or `return`.",
            "Loop safety: do not add or remove elements of the array you are iterating, and beware of infinite loops in code on the UI thread, which freeze the page.",
          ],
        },
        code: {
          language: "JavaScript",
          snippet: `const grid = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9],
];

let found = null;
search: for (let r = 0; r < grid.length; r++) {
  for (let c = 0; c < grid[r].length; c++) {
    if (grid[r][c] % 2 === 0 && grid[r][c] > 4) {
      found = [r, c];
      break search;          // يغادر الحلقتين معًا
    }
    if (grid[r][c] === 2) continue search; // الصف التالي
  }
}
console.log(found);

function f() {
  try { return "try"; } finally { console.log("finally runs first"); }
}
console.log(f());`,
          expectedOutput: `[ 1, 2 ]
finally runs first
try`,
          explanation: {
            ar: "`continue search` تتخطى بقية الصف الأول بمجرد رؤية 2، و`break search` تنهي الحلقتين معًا عند أول زوجي أكبر من 4 (العدد 6).",
            en: "`continue search` skips the rest of the first row once 2 is seen, and `break search` ends both loops at the first even number greater than 4 (the 6).",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `||` لتعيين القيم الافتراضية",
          en: "Using `||` for default values",
        },
        body: {
          ar: "`count || 10` تستبدل `0` الصحيح. استخدم `count ?? 10` أو معاملات الدالة الافتراضية.",
          en: "`count || 10` overwrites a valid `0`. Use `count ?? 10` or default parameters.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `break` في `switch`",
          en: "Forgetting `break` in `switch`",
        },
        body: {
          ar: "يؤدي السقوط (fall-through) غير المقصود إلى تنفيذ فروع إضافية. اكتب تعليقًا واضحًا عندما يكون السقوط مقصودًا.",
          en: "Unintended fall-through runs extra branches. Add a clear comment when fall-through is deliberate.",
        },
      },
      {
        kind: "note",
        title: { ar: "`for...in` على المصفوفات", en: "`for...in` over arrays" },
        body: {
          ar: "تعطي فهارس نصية وقد تشمل خصائص موروثة أو مضافة. استخدم `for...of` أو `forEach`.",
          en: "It yields string indices and may include inherited or added properties. Use `for...of` or `forEach`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إعدادات افتراضية آمنة",
          en: "Exercise: safe defaults",
        },
        prompt: {
          ar: "اكتب الدالة `readConfig(cfg)` تعيد كائنًا فيه `port` (الافتراضي 3000 ويقبل 0) و`host` (الافتراضي 'localhost' ويقبل النص الفارغ) و`city` من `cfg?.address?.city` بالقيمة 'unknown' افتراضيًا، دون أن ترمي خطأ عند `cfg` مفقود.",
          en: "Write `readConfig(cfg)` returning an object with `port` (default 3000, but 0 is valid), `host` (default 'localhost', but an empty string is valid) and `city` from `cfg?.address?.city` defaulting to 'unknown', without throwing when `cfg` is missing.",
        },
        hint: {
          ar: "استعمل `??` مع `?.` ولا تستعمل `||`.",
          en: "Use `??` together with `?.`, not `||`.",
        },
        solution: {
          language: "JavaScript",
          code: `function readConfig(cfg) {
  return {
    port: cfg?.port ?? 3000,
    host: cfg?.host ?? "localhost",
    city: cfg?.address?.city ?? "unknown",
  };
}
console.log(readConfig(), readConfig({ port: 0, host: "" }));`,
          explanation: {
            ar: "`??` تحفظ `0` و`''`، و`?.` تمنع `TypeError` عند غياب `cfg`.",
            en: "`??` preserves `0` and `''`, and `?.` prevents a `TypeError` when `cfg` is missing.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أول زوج يجمع إلى الهدف",
          en: "Exercise: first pair summing to a target",
        },
        prompt: {
          ar: "اكتب `findPair(nums, target)` بحلقتين متداخلتين وتسمية `break` تعيد أول زوج `[i, j]` مجموعه يساوي الهدف أو `null`.",
          en: "Write `findPair(nums, target)` with two nested loops and a labeled `break` that returns the first pair `[i, j]` summing to the target, or `null`.",
        },
        hint: {
          ar: "اجعل الحلقة الداخلية تبدأ من `i + 1`.",
          en: "Start the inner loop at `i + 1`.",
        },
        solution: {
          language: "JavaScript",
          code: `function findPair(nums, target) {
  let result = null;
  outer: for (let i = 0; i < nums.length; i++) {
    for (let j = i + 1; j < nums.length; j++) {
      if (nums[i] + nums[j] === target) {
        result = [i, j];
        break outer;
      }
    }
  }
  return result;
}
console.log(findPair([2, 7, 11, 15], 9), findPair([1, 2], 10));`,
          explanation: {
            ar: "`break outer` توقف الحلقتين فور العثور على الزوج؛ والبديل الأوضح هنا `return [i, j]` مباشرة.",
            en: "`break outer` stops both loops as soon as the pair is found; the clearer alternative here is a direct `return [i, j]`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`&&` و`||` يعيدان أحد المعاملين ويقيّمان باختصار؛ استعمل `??` عندما يكون `0` و`''` قيمًا صالحة.",
      "`?.` يمنع `TypeError` على القيم المفقودة، و`??=` تضبط الافتراضات بأمان.",
      "الأولوية تحدد شكل الشجرة لا ترتيب التقييم؛ استخدم الأقواس عند الشك.",
      "`for...of` للقيم، و`for...in` لمفاتيح الكائنات (مع وراثتها)؛ والتسمية تنهي الحلقات المتداخلة.",
    ],
    takeawaysEn: [
      "`&&` and `||` return one operand and short-circuit; use `??` when `0` and `''` are valid values.",
      "`?.` prevents a `TypeError` on missing values and `??=` sets defaults safely.",
      "Precedence decides the tree shape, not evaluation order; use parentheses when in doubt.",
      "`for...of` iterates values, `for...in` iterates object keys (including inherited); labels end nested loops.",
    ],
    glossary: [
      {
        term: "Short-circuit evaluation",
        definition: {
          ar: "عدم تقييم المعامل الأيمن عندما يحدد الأيسر نتيجة العامل.",
          en: "Not evaluating the right operand when the left already determines the result.",
        },
      },
      {
        term: "Nullish",
        definition: {
          ar: "القيمة `null` أو `undefined` فقط.",
          en: "Only the values `null` or `undefined`.",
        },
      },
      {
        term: "Iterable",
        definition: {
          ar: "كائن يملك `[Symbol.iterator]` فيمكن المرور عليه بـ `for...of`.",
          en: "An object with `[Symbol.iterator]` that can be traversed with `for...of`.",
        },
      },
      {
        term: "Label",
        definition: {
          ar: "اسم يوضع قبل جملة (غالبًا حلقة) لاستهدافها بـ `break` أو `continue`.",
          en: "A name placed before a statement (usually a loop) so `break` or `continue` can target it.",
        },
      },
    ],
    playgroundMode: "javascript",
    code: `const o = { n: 0, s: "", u: null };
console.log(o.n || 5, o.n ?? 5, o.s ?? "x", o.u?.deep?.x, o.u ?? "none");
console.log(2 + 3 * 4, (2 + 3) * 4, 2 ** 3 ** 2, -5 % 3, 10 < 9, "10" < "9");

for (const i of [1, 2, 3]) {
  if (i === 2) continue;
  console.log("of", i);
}
for (const k in { a: 1, b: 2 }) console.log("in", k);

outer: for (let i = 0; i < 3; i++) {
  for (let j = 0; j < 3; j++) {
    if (i * j === 2) {
      console.log("stop at", i, j);
      break outer;
    }
  }
}`,
    quiz: [
      {
        questionAr: "ما قيمة `0 ?? 5` و`0 || 5` على الترتيب؟",
        questionEn: "What are `0 ?? 5` and `0 || 5`, respectively?",
        optionsAr: ["0 و5", "5 و0", "5 و5", "0 و0"],
        optionsEn: ["0 and 5", "5 and 0", "5 and 5", "0 and 0"],
        answer: 0,
        explanationAr:
          "`??` يستبدل `null`/`undefined` فقط، أما `||` فيستبدل كل قيمة زائفة.",
        explanationEn:
          "`??` replaces only `null`/`undefined`, whereas `||` replaces any falsy value.",
      },
      {
        questionAr: "ماذا تعيد `for (const k in ['a','b'])` في المتغير `k`؟",
        questionEn: "What does `k` hold in `for (const k in ['a','b'])`?",
        optionsAr: [
          "القيمتين `'a'` و`'b'`",
          "الفهرسين `0` و`1` كأعداد",
          "الفهرسين `'0'` و`'1'` كنصوص",
          "لا شيء لأن المصفوفة ليست كائنًا",
        ],
        optionsEn: [
          "The values `'a'` and `'b'`",
          "The indices `0` and `1` as numbers",
          "The indices `'0'` and `'1'` as strings",
          "Nothing because arrays are not objects",
        ],
        answer: 2,
        explanationAr:
          "`for...in` يعيد مفاتيح الخصائص كنصوص؛ للقيم استخدم `for...of`.",
        explanationEn:
          "`for...in` yields property keys as strings; use `for...of` for values.",
      },
      {
        questionAr: "كيف يُقيَّم `a || b && c`؟",
        questionEn: "How is `a || b && c` parsed?",
        optionsAr: [
          "`(a || b) && c`",
          "`a || (b && c)`",
          "من اليسار إلى اليمين دون أولوية",
          "خطأ صياغة",
        ],
        optionsEn: [
          "`(a || b) && c`",
          "`a || (b && c)`",
          "Left to right with no precedence",
          "A syntax error",
        ],
        answer: 1,
        explanationAr: "`&&` أعلى أولوية من `||` فيرتبط بمعامليه أولًا.",
        explanationEn:
          "`&&` has higher precedence than `||`, so it binds to its operands first.",
      },
      {
        questionAr:
          "ما أثر `break outer` داخل حلقتين متداخلتين تحمل الخارجية التسمية `outer`؟",
        questionEn:
          "What does `break outer` do inside two nested loops where the outer one is labeled `outer`?",
        optionsAr: [
          "ينهي الحلقة الداخلية فقط",
          "يتخطى الدورة الحالية للخارجية",
          "ينهي الحلقتين معًا",
          "يرمي خطأ لأن التسميات ممنوعة",
        ],
        optionsEn: [
          "Ends only the inner loop",
          "Skips the current iteration of the outer loop",
          "Ends both loops",
          "Throws because labels are forbidden",
        ],
        answer: 2,
        explanationAr:
          "التسمية تتيح للـ `break` استهداف الحلقة الخارجية مباشرة.",
        explanationEn: "The label lets `break` target the outer loop directly.",
      },
    ],
  },
];
