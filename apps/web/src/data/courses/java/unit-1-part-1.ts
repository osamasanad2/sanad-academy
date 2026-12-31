import type { CourseLesson } from "@/data/course-types";

export const javaUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "java-basics",
    titleAr: "البداية الجامعية في Java: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn: "University start in Java: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "تنبيه إصدار (تحقق 29 ديسمبر 2026): هذا الكورس على Java 21 LTS، وأحدث إصدار LTS رسميًا هو JDK 25، وأحدث إصدار عمومًا JDK 27. للمشاريع الجديدة ثبّت JDK 25 LTS؛ أساسيات هذا الكورس تنطبق عليه، وما يذكره عن ميزات 21 يبقى صحيحًا تاريخيًا. فهم مسار تنفيذ برنامج Java من الشيفرة المصدرية إلى bytecode ثم إلى الآلة الافتراضية JVM، مع التمييز بين JDK وJRE ومترجم JIT، وبنية الصنف والدالة main، وقواعد تنظيم الملفات، ومبادئ الحماية داخل بيئة التنفيذ.",
    summaryEn:
      "Version notice (checked 29 December 2026): this course uses Java 21 LTS; the latest official LTS release is JDK 25 and the latest release overall is JDK 27. Install JDK 25 LTS for new projects; this course's fundamentals apply to it, and its notes on Java 21 features remain historically accurate. Understand the Java execution pipeline from source code to bytecode to the JVM, distinguish JDK, JRE, and the JIT compiler, write a clean class and main entry point, organize source files, and grasp JVM bytecode verification and runtime security boundaries.",
    duration: "100 دقيقة",
    source: "https://docs.oracle.com/en/java/javase/21/docs/specs/man/javac.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: يبدأ الدرس من معنى البرمجة نفسه، ويشرح الطرفية (Terminal) والمتغيرات عند أول استخدام.",
      "جهاز تستطيع تثبيت JDK 21 ومحرر عليه؛ خطوات التثبيت والتحقق داخل الدرس خطوة بخطوة.",
    ],
    prerequisitesEn: [
      "No prior background at all: the lesson starts from what programming is, and explains the terminal and variables at first use.",
      "A computer where you can install JDK 21 and an editor; installation and verification steps are inside the lesson.",
    ],
    objectivesAr: [
      "تفسير دورة حياة برنامج Java: الترجمة عبر javac إلى bytecode ثم التنفيذ عبر java على JVM.",
      "التمييز الدقيق بين JDK وJRE وJVM وشرح دور مترجم JIT في تحسين الأداء.",
      "كتابة وتشغيل أول برنامج Java 21 باستخدام public class والدالة main وSystem.out.println.",
      "توضيح قواعد مطابقة اسم الملف لاسم الصنف العام ودور التحقّق من bytecode في أمن التشغيل.",
    ],
    objectivesEn: [
      "Explain the Java program lifecycle: compiling with javac into bytecode and executing with java on the JVM.",
      "Distinguish JDK, JRE, and JVM accurately and describe how the JIT compiler boosts runtime performance.",
      "Write and run a first Java 21 program using a public class, main method, and System.out.println.",
      "Apply source-file naming rules and explain how bytecode verification supports runtime security.",
    ],
    explanationAr: [
      "صُمّمت لغة Java منذ نشأتها على مبدأ «اكتب مرة واحدة، وشغّل في أي مكان» (Write Once, Run Anywhere). لتحقيق ذلك دون التضحية بالأداء أو الأمان، لا يُترجم مترجم Java (`javac`) الشيفرة المصدرية إلى تعليمات معالج محددة (مثل x86 أو ARM)، بل يُنتج صيغة وسيطة محايدة تُسمى bytecode وتُحفظ في ملفات بامتداد `.class`.",
      "تتولى الآلة الافتراضية لـ Java (`JVM`) قراءة ملفات `.class` والتحقّق من سلامتها ثم تنفيذها على نظام التشغيل الفعلي. وفي الإصدارات الحديثة مثل **Java 21 LTS**، لا تكتفي JVM بالتفسير البطيء تعليمةً بعد أخرى، بل تعتمد على مترجم في الوقت الفعلي (`JIT`) يرصد الأجزاء الأكثر تكرارًا في التنفيذ (Hotspots) ويحوّلها مباشرةً إلى شيفرة آلة محسّنة وسريعة.",
      "توفّر حزمة التطوير **JDK 21** كل ما يحتاجه المطور: المترجم `javac`، وأداة التشغيل `java`، وأدوات التوثيق والتشخيص مثل `javadoc` و`jdb`، بالإضافة إلى المكتبات القياسية الضخمة التي تشكّل بيئة التشغيل (`JRE`). فهم هذه الطبقات يمنع كثيرًا من أخطاء الإعداد في المشاريع الجامعية والصناعية.",
      "علاوة على قابلية النقل، تُعدّ بنية JVM طبقة أمان مهمة: إذ يمرّ كل ملف bytecode بمرحلة فحص صارمة (`Bytecode Verification`) قبل تنفيذه للتأكد من عدم تجاوز حدود المكدس أو تزوير المراجع أو الوصول غير المشروع إلى الذاكرة، وهو ما يحمي التطبيقات من فئة واسعة من أخطاء الذاكرة الشائعة في اللغات غير المُدارة.",
    ],
    explanationEn: [
      "Java was designed around the principle of Write Once, Run Anywhere. To achieve portability without sacrificing speed or safety, the Java compiler (`javac`) does not emit CPU-specific machine instructions such as x86 or ARM directly; instead, it produces a platform-neutral intermediate representation called bytecode stored in `.class` files.",
      "The Java Virtual Machine (`JVM`) loads those `.class` files, verifies their structural and type integrity, and executes them on the host operating system. In **Java 21 LTS**, the JVM does not rely purely on slow line-by-line interpretation: its Just-In-Time (`JIT`) compiler profiles frequently executed code paths (hotspots) and compiles them into highly optimized native machine code at runtime.",
      "The **JDK 21** (Java Development Kit) bundles everything a developer needs: the `javac` compiler, the `java` launcher, documentation and debugging utilities such as `javadoc` and `jdb`, and the runtime libraries historically referred to as the JRE. Understanding these layers prevents configuration confusion in both coursework and production services.",
      "Beyond portability, the JVM serves as a critical runtime safety layer. Every loaded class passes through bytecode verification before execution to ensure stack discipline, type soundness, and memory bounds integrity—eliminating entire classes of raw memory corruption vulnerabilities common in unmanaged languages.",
    ],
    sections: [
            {
                  "title": {
                        "ar": "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل Java",
                        "en": "University start 1: what programming is, before Java"
                  },
                  "paragraphs": {
                        "ar": [
                              "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
                              "لغة البرمجة (Java هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها."
                        ],
                        "en": [
                              "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
                              "A programming language (Java here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 2: تثبيت Java والمحرر خطوة بخطوة",
                        "en": "University start 2: install Java and the editor"
                  },
                  "paragraphs": {
                        "ar": [
                              "ثبّت JDK 25 LTS (أحدث LTS) من adoptium.net — الكورس مكتوب على Java 21 LTS وأساسياته تنطبق على 25 (حزمة التطوير الكاملة، لا JRE وحدها)، ثم تحقق في الطرفية بـ java -version وjavac -version. ثبّت VS Code مع إضافة Extension Pack for Java، أو IntelliJ IDEA Community.",
                              "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم."
                        ],
                        "en": [
                              "Install JDK 25 LTS (the latest LTS) from adoptium.net — the course was written on Java 21 LTS and its fundamentals apply to 25, then check java -version and javac -version. Install VS Code with the Extension Pack for Java, or IntelliJ IDEA Community.",
                              "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file."
                        ]
                  }
            },
            {
                  "title": {
                        "ar": "البداية الجامعية 3: أول كود Hello World في Java",
                        "en": "University start 3: your first Hello World in Java"
                  },
                  "paragraphs": {
                        "ar": [
                              "أنشئ ملفًا اسمه Hello.java واكتب الكود التالي كما هو، ثم شغّله بالأمر: javac Hello.java && java Hello. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود."
                        ],
                        "en": [
                              "Create a file named Hello.java, write this code exactly, then run: javac Hello.java && java Hello. Seeing Hello, World! means your first program works — the traditional university starting point."
                        ]
                  },
                  "code": {
                        "language": "java",
                        "snippet": "public class Hello {\n    public static void main(String[] args) {\n        System.out.println(\"Hello, World!\");\n    }\n}",
                        "explanation": {
                              "ar": "شرح سطرًا سطرًا: (1) public class Hello تعرّف صنفًا اسمه Hello ويجب أن يطابق اسم الملف. (2) main هي نقطة بدء البرنامج. (3) System.out.println تطبع النص وتنتقل لسطر جديد. القوسان المعقوفان {} يحددان بداية كل كتلة ونهايتها.",
                              "en": "Line by line: public class Hello must match the file name, main is the entry point, System.out.println prints the text, and braces delimit blocks."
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
                              "أنواع Java الأساسية: int للعدد الصحيح، double للعشري، boolean للمنطقي، char لحرف واحد بين تنصيص مفرد، وString للنص بين تنصيص مزدوج. النوع يُكتب قبل اسم المتغير ولا يتغير بعدها.",
                              "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك."
                        ],
                        "en": [
                              "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
                              "Core Java types: int, double, boolean, char (single quotes), and String (double quotes). The type comes before the variable name and never changes.",
                              "Try it: change the name and age below and run again, then put a number in quotes and notice the difference."
                        ]
                  },
                  "code": {
                        "language": "java",
                        "snippet": "String name = \"سارة\";\nint age = 20;\nboolean isStudent = true;\nSystem.out.println(name + \" \" + age + \" \" + isStudent);",
                        "explanation": {
                              "ar": "شرح سطرًا سطرًا: في Java نكتب النوع أولًا ثم الاسم ثم = ثم القيمة ثم فاصلة منقوطة. String نص بحرف كبير، int عدد صحيح، boolean منطقي. علامة + بين النصوص تلصقها ببعضها.",
                              "en": "In Java write type, name, equals, value, semicolon. String is text, int a whole number, boolean true/false, and + joins text pieces."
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
          ar: "لماذا Java ومتى تستخدمها؟ التاريخ ونقاط القوة والضعف والمنافسون",
          en: "Why Java and when to use it: history, strengths, weaknesses, and competitors",
        },
        paragraphs: {
          ar: [
            "وُلدت Java عام 1995 في شركة Sun Microsystems بقيادة James Gosling، لحل مشكلة عملية: برنامج يُكتب مرة ويعمل على أجهزة وأنظمة مختلفة دون إعادة كتابته لكل جهاز، وهو شعار «اكتب مرة، شغّل في أي مكان». انتقلت Java لاحقًا إلى Oracle، لكنها اليوم لغة مفتوحة المواصفات بعدة توزيعات مجانية مثل Eclipse Temurin، وإصدارات دعم طويل (LTS) كل بضع سنوات، منها Java 21 في هذا الكورس.",
            "اختر Java عندما تبني نظامًا كبيرًا طويل العمر يحتاج فريقًا ومكتبات ناضجة: خوادم وخدمات مؤسسات (غالبًا مع إطار Spring)، وأنظمة بنوك واتصالات، ومعالجة بيانات ضخمة بأدوات مثل Kafka وSpark المكتوبة أصلًا في نظام JVM البيئي، وتطبيقات Android تاريخيًا (اليوم Kotlin هي اللغة الأولى هناك وJava ما تزال مدعومة). نقاط قوتها: أنواع صارمة تكشف أخطاء قبل التشغيل، وأداء قوي بعد إحماء JIT، وجمع قمامة ناضج، وسوق عمل ومكتبات ضخمة، وأدوات بناء مثل Maven وGradle.",
            "لا تخترها لكل شيء بصدق: كتابتها أطول وأثقل من Python لسكربت صغير أو تحليل بيانات سريع، ولا تعمل أصلًا في متصفح الويب (هناك JavaScript وTypeScript)، وليست لغة iOS الأصلية (Swift)، وبرامجها تبدأ أبطأ وتستهلك ذاكرة أكثر من Go أو Rust لخدمات صغيرة جدًا أو أنظمة قريبة من العتاد. منافسوها الأقرب: C# في عالم المؤسسات، وKotlin على JVM وAndroid، وGo للخدمات السحابية البسيطة. قاعدة القرار: فريق كبير ونظام يعيش سنوات ومكتبات جاهزة؟ Java مرشح قوي. تجربة سريعة أو واجهة متصفح؟ ابدأ بغيرها.",
          ],
          en: [
            "Java was born in 1995 at Sun Microsystems, led by James Gosling, to solve a practical problem: write a program once and run it on different machines and systems without rewriting it for each one — the slogan 'write once, run anywhere'. Java later moved to Oracle, but today it is an open-specification language with several free distributions such as Eclipse Temurin and long-term-support (LTS) releases every few years, including Java 21 in this course.",
            "Choose Java when building a large, long-lived system that needs a team and mature libraries: enterprise servers and services (often with the Spring framework), banking and telecom systems, big-data processing with tools such as Kafka and Spark born in the JVM ecosystem, and historically Android apps (today Kotlin is the first language there and Java is still supported). Its strengths: strict types catching errors before run time, strong performance after JIT warm-up, mature garbage collection, a huge job market and library ecosystem, and build tools such as Maven and Gradle.",
            "Honestly, do not choose it for everything: it is more verbose than Python for a small script or quick data analysis, it does not run natively in the web browser (that is JavaScript and TypeScript), it is not the native iOS language (Swift), and its programs start slower and use more memory than Go or Rust for tiny services or hardware-close systems. Its closest competitors: C# in the enterprise world, Kotlin on the JVM and Android, and Go for simple cloud services. Decision rule: a large team, a system living for years, ready libraries? Java is a strong candidate. A quick experiment or a browser interface? Start elsewhere.",
          ],
        },
        table: {
          title: {
            ar: "قرار سريع: Java أم بديلها؟",
            en: "Quick decision: Java or an alternative?",
          },
          headers: {
            ar: ["هدفك", "الاختيار الأقرب", "لماذا باختصار"],
            en: ["Your goal", "Closest choice", "Why, briefly"],
          },
          rows: [
            { cellsAr: ["خادم مؤسسي كبير طويل العمر", "Java مع Spring", "مكتبات وفريق وسوق عمل ناضج"], cellsEn: ["Large long-lived enterprise server", "Java with Spring", "Mature libraries, team, and job market"] },
            { cellsAr: ["سكربت سريع أو تحليل بيانات", "Python", "كتابة أقصر ومكتبات بيانات جاهزة"], cellsEn: ["Quick script or data analysis", "Python", "Shorter code and ready data libraries"] },
            { cellsAr: ["واجهة تعمل في المتصفح", "JavaScript / TypeScript", "لغة المتصفح الأصلية"], cellsEn: ["Interface running in the browser", "JavaScript / TypeScript", "The browser's native language"] },
            { cellsAr: ["خدمة سحابية صغيرة سريعة الإقلاع", "Go", "ثنائي واحد وإقلاع وذاكرة أخف"], cellsEn: ["Small fast-starting cloud service", "Go", "Single binary, lighter start and memory"] },
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: ["قبل حفظ أنواع البيانات، شغّل أصغر برنامج Java: يطبع جملة واحدة. الأسطر تبدو كثيرة لمبتدئ، لكن لكل سطر وظيفة واحدة بسيطة نشرحها الآن، وبعدها لن يخيفك شكل البرنامج."],
          en: ["Before memorizing data types, run the smallest Java program: it prints one sentence. The lines look like a lot for a beginner, but each has one simple job, explained now, so the shape stops being scary."],
        },
        code: {
          language: "java",
          snippet: "public class Main {\n  public static void main(String[] args) {\n    System.out.println(\"مرحبًا بك في سند\");\n  }\n}",
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) `public class Main {` يبدأ تعريف صنف (Class) اسمه Main، واسم الملف يجب أن يكون Main.java. (2) `public static void main(String[] args) {` هي نقطة البداية: من هنا يبدأ تشغيل البرنامج دائمًا، احفظ شكلها الآن وافهم تفاصيلها لاحقًا. (3) `System.out.println(\"مرحبًا بك في سند\");` يطبع الجملة ثم ينزل سطرًا جديدًا، والفاصلة المنقوطة تنهي الأمر. (4) `}` يغلق دالة main. (5) `}` يغلق الصنف Main.",
            en: "Line by line: (1) `public class Main {` starts a class named Main; the file must be Main.java. (2) `public static void main(String[] args) {` is the starting point where the program always begins; memorize its shape now, understand it later. (3) `System.out.println(\"...\");` prints the sentence and moves to a new line; the semicolon ends the statement. (4) `}` closes main. (5) `}` closes the class.",
          },
          expectedOutput: "مرحبًا بك في سند",
        },
      },
      {
        "title": {
          "ar": "ابدأ عمليًا أولًا: ثبّت JDK وشغّل أول برنامج",
          "en": "Start hands-on: install the JDK and run your first program"
        },
        "paragraphs": {
          "ar": [
            "تحتاج عدّة تطوير Java المسماة JDK (JDK 25 LTS الأحدث، أو 21 LTS الذي كُتب عليه الكورس، أو أحدث) من adoptium.net، وبعد التثبيت تحقق في الطرفية بأمر java -version. ثم اكتب الملف أدناه باسم Main.java وشغّله مباشرة بأمر java Main.java؛ منذ Java 11 تستطيع تشغيل ملف مصدري واحد دون خطوة ترجمة منفصلة.",
            "لاحظ البنية الإلزامية: كل شيء داخل صنف (class) اسمه يطابق اسم الملف، ونقطة البداية دالة main. غيّر الرسالة والرقم وأعد التشغيل؛ هذه الحلقة الصغيرة هي بيئة عملك طوال الكورس."
          ],
          "en": [
            "You need the Java Development Kit, the JDK (the latest JDK 25 LTS, or the Java 21 LTS this course was written on, or newer) from adoptium.net; after installing, verify in your terminal with java -version. Then write the file below as Main.java and run it directly with java Main.java; since Java 11 a single source file runs without a separate compile step.",
            "Notice the mandatory structure: everything lives inside a class whose name matches the file, and the entry point is the main method. Change the message and number and run again; this small loop is your workspace for the whole course."
          ]
        },
        "code": {
          "language": "java",
          "snippet": "// التشغيل: java Main.java\npublic class Main {\n    public static void main(String[] args) {\n        // أول طباعة: رسالة ثم حساب بسيط\n        System.out.println(\"أهلًا من Java\");\n        int lessonsDone = 3;\n        System.out.println(\"دروس مكتملة: \" + lessonsDone);\n    }\n}",
          "explanation": {
            "ar": "صنف واحد ودالة main واحدة وسطرا طباعة؛ كل برنامج Java مهما كبر يبدأ من هذه النقطة نفسها.",
            "en": "One class, one main method, two print lines; every Java program, however large, starts from this same point."
          },
          "expectedOutput": "أهلًا من Java\nدروس مكتملة: 3"
        },
        "callout": {
          "kind": "tip",
          "title": {
            "ar": "نصيحة: أول نجاح قبل الخريطة",
            "en": "Tip: first success before the map"
          },
          "body": {
            "ar": "إذا ظهر خطأ أن اسم الصنف لا يطابق الملف، فهذا أول درس عملي: في Java اسم الملف والصنف العام توأمان لا ينفصلان.",
            "en": "If you get an error that the class name does not match the file, that is your first practical lesson: in Java the file name and the public class are inseparable twins."
          }
        }
      },
      {
        title: {
          ar: "مسار التنفيذ: من ملف .java إلى JVM",
          en: "The execution pipeline: from .java source to the JVM",
        },
        paragraphs: {
          ar: [
            "يمرّ كل برنامج Java بمرحلتين رئيسيتين: **مرحلة الترجمة (Compile Time)** وتتم بأداة `javac` التي تتحقق من صحة القواعد والأنواع وتُخرج ملف `.class` يحتوي على bytecode، ثم **مرحلة التشغيل (Run Time)** وتتم بأداة `java` التي تُطلق JVM لتحميل الصنف والبحث عن نقطة البداية `main`.",
            "منذ Java 11 وما بعدها (بما في ذلك Java 21 LTS)، يمكنك أيضًا تشغيل ملف مصدر واحد مباشرةً باستخدام `java HelloWorld.java` للتجارب السريعة. تقوم JVM في الخلفية بالترجمة في الذاكرة دون كتابة ملف `.class` على القرص، إلا أن المشاريع الحقيقية تعتمد دائمًا على `javac` أو أدوات البناء مثل Maven وGradle.",
          ],
          en: [
            "Every Java program passes through two primary phases: **compile time**, where `javac` validates syntax and static types and emits a `.class` file containing bytecode, and **run time**, where the `java` launcher starts a JVM instance that loads the class and invokes its `main` entry point.",
            "Since Java 11 (and in Java 21 LTS), you can also run a single source file directly with `java HelloWorld.java` for quick experiments. The launcher compiles the file in memory without writing a `.class` file to disk, though multi-file applications always rely on `javac` or build tools like Maven and Gradle.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة مكونات منصة Java 21",
            en: "Comparison of Java 21 platform components",
          },
          headers: {
            ar: ["المكوّن", "الاسم الكامل", "الدور الأساسي"],
            en: ["Component", "Full Name", "Primary Responsibility"],
          },
          rows: [
            {
              cellsAr: [
                "JDK",
                "Java Development Kit",
                "حزمة التطوير الكاملة: تشمل javac وjava وأدوات التصحيح والمكتبات القياسية وJVM.",
              ],
              cellsEn: [
                "JDK",
                "Java Development Kit",
                "Complete development suite containing javac, java, debugging tools, standard libraries, and the JVM.",
              ],
            },
            {
              cellsAr: [
                "JRE",
                "Java Runtime Environment",
                "بيئة التشغيل التي تضم المكتبات القياسية وJVM فقط لتشغيل برامج Java المترجَمة.",
              ],
              cellsEn: [
                "JRE",
                "Java Runtime Environment",
                "Runtime layer combining the standard libraries and the JVM needed solely to run compiled Java programs.",
              ],
            },
            {
              cellsAr: [
                "JVM",
                "Java Virtual Machine",
                "المحرك الذي يحمّل bytecode ويتحقق منه ويدير الذاكرة (GC) وينفّذ الشيفرة عبر المفسّر وJIT.",
              ],
              cellsEn: [
                "JVM",
                "Java Virtual Machine",
                "Execution engine that loads and verifies bytecode, manages memory (GC), and runs code via interpreter and JIT.",
              ],
            },
            {
              cellsAr: [
                "JIT",
                "Just-In-Time Compiler",
                "مترجم داخلي داخل JVM يحوّل المقاطع المتكررة من bytecode إلى شيفرة آلة أصلية سريعة.",
              ],
              cellsEn: [
                "JIT",
                "Just-In-Time Compiler",
                "Internal JVM compiler that translates hot bytecode paths into optimized native machine code.",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تشريح أول برنامج Java 21",
          en: "Anatomy of a first Java 21 program",
        },
        paragraphs: {
          ar: [
            "كل برنامج تقليدي في Java يبدأ بتعريف **صنف (class)**. وإذا كان الصنف معرَّفًا بالمعدِّل `public`، يجب أن يطابق اسم الملف اسم الصنف حرفيًا مع مراعاة حالة الأحرف؛ فالصنف `WelcomeApp` يُحفظ داخل `WelcomeApp.java`.",
            "تمثّل الدالة `public static void main(String[] args)` نقطة الدخول القياسية التي تبحث عنها JVM: `public` لأن JVM تستدعيها من خارج الصنف، و`static` لأن الاستدعاء يتم قبل إنشاء أي كائن من الصنف، و`void` لأنها لا تُرجع قيمة، و`String[] args` لاستقبال معاملات سطر الأوامر.",
          ],
          en: [
            "Every traditional Java program begins with a **class** declaration. If the class is declared `public`, the source filename must match the class name identically, including capitalization; thus `WelcomeApp` must live in `WelcomeApp.java`.",
            "The signature `public static void main(String[] args)` is the standard JVM entry point: `public` so the runtime can invoke it from outside the class, `static` so it runs without instantiating an object first, `void` because it returns no value, and `String[] args` to receive command-line arguments.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class WelcomeApp {
    public static void main(String[] args) {
        System.out.println("مرحباً بك في Java 21 LTS!");
        System.out.println("Java version: " + System.getProperty("java.version"));
        System.out.println("Arguments count: " + args.length);
    }
}`,
          explanation: {
            ar: "تطبع الدالة `System.out.println` السطر النصي ثم تنتقل إلى سطر جديد. وتقرأ `System.getProperty(\"java.version\")` إصدار بيئة التشغيل الحالية.",
            en: "`System.out.println` writes a line of text followed by a newline. `System.getProperty(\"java.version\")` queries the active runtime version string.",
          },
          expectedOutput: `مرحباً بك في Java 21 LTS!
Java version: 21.x.x (رقم إصدارك الدقيق يختلف حسب التثبيت)
Arguments count: 0`,
        },
      },
      {
        title: {
          ar: "تنظيم الملفات والحزم (Packages) ومعاملات سطر الأوامر",
          en: "Source layout, packages, and command-line arguments",
        },
        paragraphs: {
          ar: [
            "في المشاريع الحقيقية لا نضع عشرات الأصناف في المجلد الافتراضي؛ بل نجمعها داخل **حزم (packages)** تعكس الهيكل المنطقي للمشروع، مثل `package edu.sanad.basics;`. ويجب أن يتطابق مسار المجلدات مع اسم الحزمة (`src/edu/sanad/basics/WelcomeApp.java`).",
            "عند تمرير معاملات من سطر الأوامر، مثل `java WelcomeApp Ali CS101`، تُخزَّن القيم في المصفوفة `args` بدءًا من الفهرس `0` (وليس اسم البرنامج كما في بعض اللغات مثل C). من المهم دائمًا التحقّق من `args.length` قبل الوصول إلى أي عنصر لتجنب الخطأ `ArrayIndexOutOfBoundsException`.",
          ],
          en: [
            "Production projects avoid dumping dozens of classes into the default package. Instead, classes belong to **packages** that mirror directory structure, such as `package edu.sanad.basics;`, saved under `src/edu/sanad/basics/WelcomeApp.java`.",
            "When passing command-line arguments like `java WelcomeApp Ali CS101`, values appear in `args` starting at index `0` (unlike C, the program name is not placed at `args[0]`). Always verify `args.length` before indexing into `args` to avoid `ArrayIndexOutOfBoundsException`.",
          ],
        },
        code: {
          language: "java",
          snippet: `package edu.sanad.basics;

public class GreeterCli {
    public static void main(String[] args) {
        String name = (args.length > 0 && !args[0].isBlank())
                ? args[0].trim()
                : "Learner";
        System.out.println("Hello, " + name + "!");
    }
}`,
          explanation: {
            ar: "يتحقّق البرنامج من وجود معامل أول ومن أنه ليس فارغًا قبل استخدامه، مما يمنع استثناءات الفهرسة ويحسّن موثوقية الإدخال.",
            en: "The program checks both array length and non-blank content before using `args[0]`, preventing indexing exceptions and hardening CLI input.",
          },
          expectedOutput: "Hello, Learner!",
        },
      },
      {
        title: {
          ar: "مفاهيم الأمن في بيئة JVM وتطوّر Sandbox",
          en: "JVM security concepts and the evolution of the sandbox",
        },
        paragraphs: {
          ar: [
            "اشتُهرت Java تاريخيًا بفكرة **صندوق الرمل (Security Sandbox)** التي كانت تقيّد البريمجات (Applets) غير الموثوقة عبر `SecurityManager`. وفي **Java 21 LTS**، ورغم أن `SecurityManager` أصبح مُهمَلًا تمهيدًا لإزالته لصالح عزل الحاويات ونظام التشغيل، ما تزال الركائز الأمنية الأساسية لـ JVM فاعلة بقوة في كل تطبيق.",
            "تشمل هذه الركائز ثلاث طبقات متكاملة: **أمان اللغة** (فحص الأنواع الصارم، فحص حدود المصفوفات، وعدم وجود مؤشرات خام)، و**مدقق bytecode** الذي يرفض الملفات المتلاعَب بها قبل تحميلها، و**محمّلات الأصناف (ClassLoaders)** التي تعزل مساحات الأسماء وتمنع استبدال أصناف النظام الأساسية `java.*` بأصناف غير موثوقة.",
          ],
          en: [
            "Java historically popularized the **Security Sandbox** for untrusted applets via `SecurityManager`. In **Java 21 LTS**, although `SecurityManager` is deprecated for removal in favor of OS-level and container isolation, the core JVM security guarantees remain deeply active in every application.",
            "Those guarantees span three layers: **language safety** (strong static typing, array bounds checks, and no raw pointer arithmetic), the **bytecode verifier** that rejects malformed or tampered class files before execution, and **ClassLoader isolation** that separates namespaces and prevents untrusted code from shadowing core `java.*` classes.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: لا تثق بالمدخلات الخارجية ولا ببيئة التشغيل غير المعزولة",
            en: "Security note: Never trust external input or assume the JVM alone replaces OS isolation",
          },
          body: {
            ar: "على الرغم من أن JVM تمنع أخطاء الذاكرة الشائعة، فإنها لا تحميك تلقائيًا من أخطاء منطق التطبيق مثل حقن الأوامر أو تمرير معاملات سطر أوامر خبيثة. تحقّق دائمًا من طول ومحتوى `args` وأي مدخلات خارجية، وشغّل الخدمات الإنتاجية داخل حاويات بصلاحيات محدودة ومستخدم غير جذري (non-root).",
            en: "While the JVM eliminates raw memory corruption bugs, it does not automatically protect against application-level flaws such as command injection or malicious CLI arguments. Always validate `args` length and content, and run production services inside least-privilege containers under a non-root user.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: عدم تطابق اسم الملف مع اسم الصنف العام",
          en: "Common pitfall: Filename does not match the public class name",
        },
        body: {
          ar: "Java حسّاسة لحالة الأحرف (case-sensitive). حفظ `public class HelloWorld` داخل `helloworld.java` يؤدي إلى فشل الترجمة برسالة `class HelloWorld is public, should be declared in a file named HelloWorld.java`.",
          en: "Java is strictly case-sensitive. Saving `public class HelloWorld` inside `helloworld.java` fails compilation with `class HelloWorld is public, should be declared in a file named HelloWorld.java`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تمرير امتداد .class عند التشغيل",
          en: "Common pitfall: Passing the .class extension to the java launcher",
        },
        body: {
          ar: "عند الترجمة نكتب `javac WelcomeApp.java`، أما عند التشغيل فنكتب اسم الصنف فقط دون امتداد: `java WelcomeApp`. كتابة `java WelcomeApp.class` تجعل JVM تبحث عن صنف اسمه `class` داخل حزمة اسمها `WelcomeApp`.",
          en: "Compile with the filename (`javac WelcomeApp.java`), but run with the class name only (`java WelcomeApp`). Running `java WelcomeApp.class` instructs the JVM to look for a class named `class` inside a package named `WelcomeApp`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة تعريف طالب من سطر الأوامر",
          en: "Exercise 1: CLI student profile card",
        },
        prompt: {
          ar: "اكتب برنامجًا باسم `StudentCard` يطبع بطاقة تعريفية منسّقة تتضمن الاسم والتخصص والسنة الدراسية، ويستخدم معاملات سطر الأوامر إذا تم تمريرها مع قيم افتراضية آمنة عند غيابها.",
          en: "Write a `StudentCard` program that prints a formatted profile card with name, major, and year, using command-line arguments when supplied and safe defaults otherwise.",
        },
        requirements: {
          ar: [
            "تعريف `public class StudentCard` مع الدالة `main(String[] args)`.",
            "قراءة `args[0]` للاسم و`args[1]` للتخصص مع التحقّق من `args.length`.",
            "طباعة الناتج في ثلاثة أسطر واضحة على الأقل باستخدام `System.out.println`.",
          ],
          en: [
            "Declare `public class StudentCard` with `main(String[] args)`.",
            "Read `args[0]` for name and `args[1]` for major after checking `args.length`.",
            "Print at least three clear output lines using `System.out.println`.",
          ],
        },
        hint: {
          ar: "استخدم المعامل الثلاثي `args.length > 0 ? args[0] : \"Unknown\"` لتفادي الوصول خارج حدود المصفوفة.",
          en: "Use a ternary guard such as `args.length > 0 ? args[0] : \"Unknown\"` to avoid out-of-bounds indexing.",
        },
        solution: {
          language: "java",
          code: `public class StudentCard {
    public static void main(String[] args) {
        String name = args.length > 0 && !args[0].isBlank() ? args[0].trim() : "Sara";
        String major = args.length > 1 && !args[1].isBlank() ? args[1].trim() : "Computer Science";
        int year = 2;

        System.out.println("=== Student Card ===");
        System.out.println("Name : " + name);
        System.out.println("Major: " + major);
        System.out.println("Year : " + year);
    }
}`,
          explanation: {
            ar: "تضمن شروط `args.length` و`!isBlank()` عدم انهيار البرنامج سواء أُمرّر معامل واحد أو اثنان أو لم يُمرّر أي معامل.",
            en: "Checking both `args.length` and `!isBlank()` ensures the program runs safely whether zero, one, or two arguments are passed.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فحص معلومات بيئة التشغيل",
          en: "Exercise 2: Inspect JVM runtime metadata",
        },
        prompt: {
          ar: "اكتب برنامجًا باسم `RuntimeInfo` يعرض إصدار Java واسم نظام التشغيل ومعمارية المعالج وعدد أنوية المعالج المتاحة لـ JVM.",
          en: "Write a `RuntimeInfo` program that displays the Java version, operating system name, CPU architecture, and the number of processors available to the JVM.",
        },
        requirements: {
          ar: [
            "استخدام `System.getProperty(...)` لكل من `java.version` و`os.name` و`os.arch`.",
            "استخدام `Runtime.getRuntime().availableProcessors()` لعدد الأنوية.",
            "طباعة كل معلومة في سطر مستقل بصيغة `Key: Value`.",
          ],
          en: [
            "Use `System.getProperty(...)` for `java.version`, `os.name`, and `os.arch`.",
            "Use `Runtime.getRuntime().availableProcessors()` for processor count.",
            "Print each item on its own line in `Key: Value` format.",
          ],
        },
        hint: {
          ar: "توفّر الفئة `Runtime` الدالة الثابتة `getRuntime()` للوصول إلى معلومات الموارد المخصّصة لـ JVM.",
          en: "The `Runtime` class exposes the static `getRuntime()` method to query JVM resource metadata.",
        },
        solution: {
          language: "java",
          code: `public class RuntimeInfo {
    public static void main(String[] args) {
        System.out.println("Java Version: " + System.getProperty("java.version"));
        System.out.println("OS Name     : " + System.getProperty("os.name"));
        System.out.println("OS Arch     : " + System.getProperty("os.arch"));
        System.out.println("CPU Cores   : " + Runtime.getRuntime().availableProcessors());
    }
}`,
          explanation: {
            ar: "هذه القيم مفيدة عند تشخيص مشكلات التوافق أو ضبط عدد الخيوط (threads) في التطبيقات الخلفية.",
            en: "These values are routinely used when diagnosing compatibility issues or sizing thread pools in backend services.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تترجم أداة `javac` ملفات `.java` إلى bytecode محايد في ملفات `.class` لتنفيذه على أي نظام يضم JVM.",
      "يشمل JDK 21 المترجم والمكتبات وأدوات التطوير وJVM، بينما يتولى مترجم JIT تحسين الأداء أثناء التشغيل.",
      "يجب أن يطابق اسم الملف اسم الصنف الـ `public` حرفيًا، وأن تكون `main` بالصيغة `public static void main(String[] args)`.",
      "تحقّق دائمًا من `args.length` ومحتوى المدخلات قبل استخدامها، واعلم أن أمان JVM لا يُغني عن التحقّق المنطقي وعزل نظام التشغيل.",
    ],
    takeawaysEn: [
      "`javac` compiles `.java` source files into platform-neutral bytecode (`.class`) executed by any compatible JVM.",
      "JDK 21 includes the compiler, standard libraries, tooling, and JVM, while the JIT compiler optimizes hot paths at runtime.",
      "A `public` class must match its filename exactly, and standard execution starts at `public static void main(String[] args)`.",
      "Always validate `args.length` and content before use; JVM memory safety complements—but never replaces—input validation and OS isolation.",
    ],
    glossary: [
      {
        term: "Bytecode",
        definition: {
          ar: "شيفرة وسيطة محايدة للمنصة ينتجها `javac` داخل ملفات `.class` وتنفذها JVM.",
          en: "Platform-neutral intermediate instructions emitted by `javac` into `.class` files and executed by the JVM.",
        },
      },
      {
        term: "JVM",
        definition: {
          ar: "الآلة الافتراضية لـ Java التي تحمّل bytecode وتتحقق منه وتدير الذاكرة وتنفّذ البرنامج.",
          en: "The Java Virtual Machine responsible for loading, verifying, memory-managing, and executing bytecode.",
        },
      },
      {
        term: "JDK",
        definition: {
          ar: "حزمة تطوير Java التي تضم المترجم `javac` وأداة التشغيل `java` والمكتبات القياسية وأدوات التشخيص.",
          en: "The Java Development Kit bundling `javac`, `java`, standard libraries, and diagnostic tools.",
        },
      },
      {
        term: "JIT Compiler",
        definition: {
          ar: "مترجم في الوقت الفعلي داخل JVM يحوّل المقاطع المتكررة إلى شيفرة آلة أصلية سريعة.",
          en: "The Just-In-Time compiler inside the JVM that turns hot bytecode paths into optimized native machine code.",
        },
      },
    ],
    code: `public class WelcomeApp {
    public static void main(String[] args) {
        String learner = args.length > 0 && !args[0].isBlank()
                ? args[0].trim()
                : "Sanad Student";

        System.out.println("=== Java 21 LTS Quick Start ===");
        System.out.println("Hello, " + learner + "!");
        System.out.println("JVM Version : " + System.getProperty("java.version"));
        System.out.println("CPU Cores   : " + Runtime.getRuntime().availableProcessors());
    }
}`,
    quiz: [
      {
        questionAr: "ما الناتج المباشر الذي ينتجه المترجم `javac` عند ترجمة ملف `WelcomeApp.java`؟",
        questionEn: "What direct artifact does `javac` produce when compiling `WelcomeApp.java`?",
        optionsAr: [
          "ملف تنفيذي أصلي بامتداد `.exe` خاص بنظام التشغيل.",
          "ملف bytecode محايد للمنصة باسم `WelcomeApp.class`.",
          "ملف JavaScript قابل للتشغيل داخل المتصفح.",
          "ملف إعدادات `module-info.json`.",
        ],
        optionsEn: [
          "A native OS-specific `.exe` executable.",
          "A platform-neutral bytecode file named `WelcomeApp.class`.",
          "A JavaScript bundle for the browser.",
          "A `module-info.json` configuration file.",
        ],
        answer: 1,
        explanationAr: "ينتج `javac` ملف bytecode باسم `WelcomeApp.class` حتى تتمكن أي JVM متوافقة من تشغيله.",
        explanationEn: "`javac` emits bytecode in `WelcomeApp.class` so any compatible JVM can execute it.",
      },
      {
        questionAr: "لماذا تُعرَّف الدالة `main` بالمعدِّل `static`؟",
        questionEn: "Why is the `main` method declared `static`?",
        optionsAr: [
          "للسماح بتغيير اسم الصنف أثناء التشغيل.",
          "لمنع طباعة أي نص على الشاشة.",
          "لتتمكن JVM من استدعائها دون الحاجة إلى إنشاء كائن من الصنف أولًا.",
          "لأنها تعمل فقط مع الأرقام الصحيحة.",
        ],
        optionsEn: [
          "To allow renaming the class at runtime.",
          "To prevent printing text to the console.",
          "So the JVM can invoke it without instantiating an object of the class first.",
          "Because it only operates on integer values.",
        ],
        answer: 2,
        explanationAr: "عند بدء البرنامج لا يوجد أي كائن مُنشأ بعد، لذا تحتاج JVM إلى نقطة دخول `static` تابعة للصنف نفسه.",
        explanationEn: "At startup no object exists yet, so the JVM needs a `static` entry point bound to the class itself.",
      },
      {
        questionAr: "ما الدور الرئيسي لمترجم JIT داخل JVM؟",
        questionEn: "What is the primary role of the JIT compiler inside the JVM?",
        optionsAr: [
          "تحويل المقاطع المتكررة من bytecode إلى شيفرة آلة أصلية سريعة أثناء التشغيل.",
          "حذف الملفات المصدرية بعد الترجمة.",
          "إرسال تقارير الأخطاء تلقائيًا إلى خادم خارجي.",
          "منع استخدام أي حزم `package` داخل المشروع.",
        ],
        optionsEn: [
          "Compiling frequently executed bytecode paths into optimized native machine code at runtime.",
          "Deleting source files after compilation.",
          "Sending crash reports automatically to an external server.",
          "Blocking the use of packages in a project.",
        ],
        answer: 0,
        explanationAr: "يرصد JIT الشيفرة الساخنة (Hotspots) أثناء التنفيذ ويترجمها إلى شيفرة آلة أصلية لمضاعفة الأداء.",
        explanationEn: "The JIT compiler identifies hot code paths during execution and compiles them to native machine code for speed.",
      },
      {
        questionAr: "ماذا يحدث إذا نفّذت الأمر `java WelcomeApp.class` بدلًا من `java WelcomeApp`؟",
        questionEn: "What happens if you run `java WelcomeApp.class` instead of `java WelcomeApp`?",
        optionsAr: [
          "يعمل البرنامج بشكل أسرع مرتين.",
          "تقوم JVM بترجمة الملف تلقائيًا ثم تشغيله.",
          "يفشل التشغيل لأن JVM تفسّر الاسم على أنه صنف اسمه `class` داخل حزمة `WelcomeApp`.",
          "يُحذف ملف `WelcomeApp.class` من القرص.",
        ],
        optionsEn: [
          "The program runs twice as fast.",
          "The JVM recompiles and runs the file automatically.",
          "Execution fails because the JVM interprets it as a class named `class` inside package `WelcomeApp`.",
          "The `WelcomeApp.class` file is deleted from disk.",
        ],
        answer: 2,
        explanationAr: "يستقبل الأمر `java` اسم الصنف المؤهّل بالكامل دون امتداد `.class`.",
        explanationEn: "The `java` launcher expects a fully qualified class name without the `.class` extension.",
      },
    ],
  },
  {
    slug: "java-types-variables-operators",
    titleAr: "الأنواع البدائية والمرجعية والاستدلال بـ var والمعاملات",
    titleEn: "Primitive vs Reference Types, var Inference, and Operators",
    summaryAr:
      "دراسة الأنواع البدائية الثمانية في Java مقابل الأنواع المرجعية، وتنظيم الذاكرة بين Stack وHeap، والتحويل الضمني والصريح مع خطر overflow، وحدود الكلمة `var`، والمعاملات المنطقية ذات الدائرة القصيرة، والفرق الجوهري بين `==` و`.equals()`.",
    summaryEn: [
      "Master Java's eight primitive types versus reference types, Stack vs Heap memory allocation, widening and narrowing casts with integer overflow risks, `var` local type inference rules, short-circuit logic, and the crucial difference between `==` and `.equals()`.",
    ].join(""),
    duration: "90 دقيقة",
    source: "https://docs.oracle.com/en/java/javase/21/language/local-variable-type-inference.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إكمال درس «أول برنامج Java وبنية JVM» والقدرة على قراءة صنف Java بسيط.",
      "معرفة أساسية بالعمليات الحسابية والتمثيل الثنائي للأعداد.",
    ],
    prerequisitesEn: [
      "Completion of 'First Java Program and JVM Architecture' and ability to read a simple Java class.",
      "Basic familiarity with arithmetic operations and binary number representation.",
    ],
    objectivesAr: [
      "التمييز بين الأنواع البدائية الثمانية والأنواع المرجعية من حيث التخزين في Stack وHeap والقيم الافتراضية.",
      "تطبيق التحويل الضمني (Widening) والصريح (Narrowing) مع اكتشاف ومنع فيضان الأعداد الصحيحة (Overflow).",
      "استخدام `var` بشكل صحيح داخل النطاق المحلي مع فهم المواضع التي يُحظر فيها استخدامها.",
      "تجنّب أخطاء المقارنة المرجعية عبر التمييز بين `==` و`.equals()` والاستفادة من الدائرة القصيرة `&&` و`||`.",
    ],
    objectivesEn: [
      "Distinguish all eight primitive types from reference types in terms of Stack vs Heap storage and defaults.",
      "Perform widening and narrowing casts safely while detecting and preventing integer overflow.",
      "Use `var` properly for local variable type inference and recognize where it is disallowed.",
      "Avoid reference comparison bugs by distinguishing `==` from `.equals()` and leveraging short-circuit `&&` and `||`.",
    ],
    explanationAr: [
      "تُعدّ Java لغة ذات **تحقّق ساكن وقوي من الأنواع (Statically and Strongly Typed)**، ما يعني أن كل متغير يمتلك نوعًا ثابتًا معروفًا وقت الترجمة ولا يمكن أن تتغير هويته أثناء التنفيذ. تنقسم هذه الأنواع إلى فئتين جوهريتين: **الأنواع البدائية (Primitives)** التي تخزّن القيمة مباشرةً، و**الأنواع المرجعية (Reference Types)** التي تخزّن مرجعًا (عنوانًا) يشير إلى كائن في الذاكرة.",
      "تُحجز المتغيرات المحلية البدائية وقيم المراجع داخل **Stack** (المكدس)، وهو سريع جدًا ويُنظّف تلقائيًا عند انتهاء الدالة. أما الكائنات الفعلية والمصفوفات والنصوص فتُحجز في **Heap** (الكومة)، ويُديرها جامع القمامة (Garbage Collector). هذا الفصل يفسّر لماذا يؤدي نسخ متغير بدائي إلى نسخة مستقلة، بينما يؤدي نسخ مرجع إلى مشاركة الكائن نفسه.",
      "أضافت Java الكلمة المفتاحية `var` للاستدلال على نوع المتغير المحلي (Local Variable Type Inference) لتقليل التكرار في التعريفات الطويلة. ورغم مرونتها الشكلية، فإن `var` **ليست نوعًا ديناميكيًا**؛ فالمترجم يثبّت النوع الدقيق وقت الترجمة بناءً على قيمة التهيئة، ولا يمكن تغيير النوع لاحقًا.",
      "على صعيد المعاملات، توفر Java معاملات حسابية ومقارنة ومنطقية بدائرة قصيرة (`&&`, `||`) تمنع تنفيذ الجانب الأيمن إذا حُسِمت النتيجة مسبقًا. كما يُعدّ فهم فيضان الأعداد الصحيحة (`Overflow`) والتمييز بين `==` و`.equals()` ضرورة أساسية لكتابة شيفرة مالية وأمنية سليمة.",
    ],
    explanationEn: [
      "Java is a **statically and strongly typed** language: every variable has a fixed type known at compile time and cannot morph into another type at runtime. Types fall into two fundamental families: **primitives**, which hold raw values directly, and **reference types**, which hold references pointing to heap-allocated objects.",
      "Local primitive variables and reference variables reside on the **Stack**, which is fast and automatically reclaimed when a method returns. Actual object instances, arrays, and strings live on the **Heap** and are managed by the Garbage Collector. This layout explains why copying a primitive creates an independent value, whereas copying a reference shares the same underlying object.",
      "Java introduced `var` for local variable type inference to reduce visual noise in verbose declarations. Crucially, `var` is **not dynamic typing**: the compiler locks down the exact static type at compile time from the initializer expression, and that type cannot change later.",
      "Among operators, Java offers arithmetic, relational, and short-circuit logical operators (`&&`, `||`) that skip evaluating the right-hand operand once the outcome is known. Mastering integer overflow behavior and the distinction between `==` and `.equals()` is essential for reliable financial and security-sensitive code.",
    ],
    sections: [
      {
        title: {
          ar: "الأنواع البدائية الثمانية في Java",
          en: "Java's eight primitive types",
        },
        paragraphs: {
          ar: [
            "تمتلك Java ثمانية أنواع بدائية ثابتة الحجم بغض النظر عن نظام التشغيل أو معمارية المعالج (32-bit أو 64-bit)، وهو ما يعزّز قابلية النقل. للأعداد الصحيحة نستخدم غالبًا `int`، وللأرقام الكبيرة مثل المعرّفات أو الطوابع الزمنية نستخدم `long` مع اللاحقة `L`، وللقيم العشرية نستخدم `double` افتراضيًا.",
            "انتبه إلى أن القيم المالية الدقيقة (مثل الأسعار والرصيد البنكي) **لا يُنصح أبدًا** بتمثيلها بـ `float` أو `double` بسبب أخطاء التمثيل الثنائي؛ في المشاريع الحقيقية نستخدم `BigDecimal` أو الوحدات الصحيحة الصغرى (مثل القرش/السنت).",
          ],
          en: [
            "Java guarantees exact sizes for all eight primitive types regardless of host OS or CPU architecture (32-bit vs 64-bit), strengthening portability. Use `int` for general integers, `long` (with suffix `L`) for large IDs or timestamps, and `double` as the default floating-point type.",
            "Never represent exact monetary amounts (prices or bank balances) with `float` or `double` due to binary rounding artifacts; use `BigDecimal` or integer minor units (such as cents) in production systems.",
          ],
        },
        table: {
          title: {
            ar: "ملخّص الأنواع البدائية الثمانية",
            en: "Summary of the eight primitive types",
          },
          headers: {
            ar: ["النوع", "الحجم", "الفئة / الاستخدام"],
            en: ["Type", "Size", "Category / Typical Use"],
          },
          rows: [
            {
              cellsAr: ["`byte`", "8 بت", "أعداد صحيحة صغيرة (-128 إلى 127)؛ بيانات ثنائية وملفات."],
              cellsEn: ["`byte`", "8-bit", "Small signed integer (-128 to 127); raw binary streams."],
            },
            {
              cellsAr: ["`short`", "16 بت", "أعداد صحيحة (-32,768 إلى 32,767)."],
              cellsEn: ["`short`", "16-bit", "Signed integer (-32,768 to 32,767)."],
            },
            {
              cellsAr: ["`int`", "32 بت", "النوع الافتراضي للأعداد الصحيحة (حتى ~2.14 مليار)."],
              cellsEn: ["`int`", "32-bit", "Default integer type (up to ~2.14 billion)."],
            },
            {
              cellsAr: ["`long`", "64 بت", "أعداد صحيحة كبيرة جدًا (لاحقة `L`)."],
              cellsEn: ["`long`", "64-bit", "Large signed integers (suffix `L`)."],
            },
            {
              cellsAr: ["`float`", "32 بت", "أعداد عشرية بدقة أحادية (لاحقة `f`)."],
              cellsEn: ["`float`", "32-bit", "Single-precision IEEE 754 floating-point (suffix `f`)."],
            },
            {
              cellsAr: ["`double`", "64 بت", "النوع الافتراضي للأعداد العشرية بدقة مضاعفة."],
              cellsEn: ["`double`", "64-bit", "Default double-precision floating-point type."],
            },
            {
              cellsAr: ["`char`", "16 بت", "محرف Unicode واحد بين علامتي تنصيص مفردتين `'A'`."],
              cellsEn: ["`char`", "16-bit", "Single UTF-16 code unit in single quotes `'A'`."],
            },
            {
              cellsAr: ["`boolean`", "منطقي", "قيمتان فقط: `true` أو `false` (لا يقبل 0 أو 1)."],
              cellsEn: ["`boolean`", "Logical", "Only `true` or `false` (cannot use 0 or 1)."],
            },
          ],
        },
      },
      {
        title: {
          ar: "Stack مقابل Heap والتحويل بين الأنواع (Casting)",
          en: "Stack vs Heap and type casting (widening vs narrowing)",
        },
        paragraphs: {
          ar: [
            "يسمح **التحويل الضمني (Widening)** بالانتقال تلقائيًا من نوع أصغر إلى نوع أكبر دون فقدان مجال القيم (مثل `int` إلى `long` أو `double`). أما **التحويل الصريح (Narrowing)** من نوع أكبر إلى أصغر (مثل `double` إلى `int`) فيتطلب كتابة `(int)` ويؤدي إلى قصّ الجزء العشري أو فقدان البتات العليا.",
            "أخطر ما يحدث مع الأعداد الصحيحة هو **الفيضان الصامت (Silent Overflow)**: فعند تجاوز `Integer.MAX_VALUE` لا تطلق Java استثناءً بالجمع العادي `+`، بل تلتفّ القيمة إلى رقم سالب! لتفادي ذلك في العمليات الحساسة استخدم دوال `Math.addExact` و`Math.multiplyExact` التي تطلق `ArithmeticException` عند الفيضان.",
          ],
          en: [
            "**Widening conversion** happens automatically when moving from a smaller type to a larger one (e.g., `int` to `long` or `double`). **Narrowing conversion** (e.g., `double` to `int`) requires an explicit cast like `(int)` and truncates fractional digits or high-order bits.",
            "A notorious hazard is **silent integer overflow**: adding past `Integer.MAX_VALUE` with `+` wraps around into a negative number without throwing an error. For security- or finance-critical arithmetic, use `Math.addExact` and `Math.multiplyExact`, which throw `ArithmeticException` on overflow.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class CastingAndOverflow {
    public static void main(String[] args) {
        int count = 42;
        double widened = count;        // تحويل ضمني
        int narrowed = (int) 9.87;     // قصّ الجزء العشري -> 9

        int max = Integer.MAX_VALUE;
        int wrapped = max + 1;         // فيضان صامت!

        System.out.println("Widened : " + widened);
        System.out.println("Narrowed: " + narrowed);
        System.out.println("Wrapped : " + wrapped);

        try {
            Math.addExact(max, 1);
        } catch (ArithmeticException ex) {
            System.out.println("Safe catch: " + ex.getMessage());
        }
    }
}`,
          explanation: {
            ar: "يوضح المثال التفاف `Integer.MAX_VALUE + 1` إلى `-2147483648` بصمت، بينما تحمي `Math.addExact` العملية بإطلاق استثناء واضح.",
            en: "This snippet demonstrates silent wraparound to `-2147483648`, contrasted with `Math.addExact`, which fails loudly on overflow.",
          },
          expectedOutput: `Widened : 42.0
Narrowed: 9
Wrapped : -2147483648
Safe catch: integer overflow`,
        },
      },
      {
        title: {
          ar: "الاستدلال على النوع المحلي باستخدام var",
          en: "Local variable type inference with var",
        },
        paragraphs: {
          ar: [
            "يمكن استخدام `var` **فقط** للمتغيرات المحلية داخل الدوال أو الكتل أو حلقات `for`، وبشرط تهيئتها فورًا بقيمة واضحة النوع. يرفض المترجم استخدام `var` لحقول الصنف (fields)، أو معاملات الدوال، أو نوع الإرجاع، أو عند التهيئة بـ `null` لأن النوع يصبح مجهولًا.",
            "احرص على الوضوح: استخدام `var name = \"Omar\";` مقروء ومختصر، بينما استخدام `var result = compute();` قد يخفي النوع عن القارئ إذا لم يكن اسم الدالة دالًا.",
          ],
          en: [
            "`var` is allowed **only** for local variables inside methods, blocks, or `for` loops, and must be initialized immediately with a typed expression. It cannot be used for class fields, method parameters, return types, or bare `null` initializers because no static type can be inferred.",
            "Favor readability over brevity: `var name = \"Omar\";` is crystal clear, whereas `var result = compute();` may obscure the type from future readers.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.List;

public class VarRulesDemo {
    public static void main(String[] args) {
        var course = "CS-101 Java";        // يُستدل على النوع String
        var credits = 3;                   // يُستدل على النوع int
        var topics = List.of("JVM", "Types", "Switch"); // List<String>

        System.out.println(course + " (" + credits + " credits)");
        System.out.println("Topic count: " + topics.size());
    }
}`,
          explanation: {
            ar: "تُثبّت أنواع المتغيرات الثلاثة وقت الترجمة (`String`, `int`, `List<String>`) ولا يمكن لاحقًا إسناد رقم إلى `course`.",
            en: "All three types are locked at compile time (`String`, `int`, `List<String>`); reassigning a number to `course` would fail compilation.",
          },
          expectedOutput: `CS-101 Java (3 credits)
Topic count: 3`,
        },
      },
      {
        title: {
          ar: "الدائرة القصيرة المنطقية والمقارنة: == مقابل .equals()",
          en: "Short-circuit logic and equality: == vs .equals()",
        },
        paragraphs: {
          ar: [
            "يقيّم المعامل `&&` الطرف الأيمن **فقط** إذا كان الطرف الأيسر `true`، ويقيّم `||` الطرف الأيمن فقط إذا كان الأيسر `false`. هذه الخاصية (Short-Circuiting) حيوية لتفادي `NullPointerException` كما في `text != null && !text.isBlank()`.",
            "أما عند مقارنة القيم: يُقارن `==` **القيم المباشرة** للأنواع البدائية، ولكنه يقارن **عناوين المراجع** للأنواع المرجعية! لذلك فإن مقارنة نصّين بـ `==` قد تُرجع `false` حتى لو تطابقت حروفهما. لمقارنة المحتوى المنطقي للكائنات والنصوص، استخدم دائمًا `.equals()`.",
          ],
          en: [
            "The logical operator `&&` evaluates its right side **only** if the left side is `true`, and `||` evaluates its right side only if the left side is `false`. This short-circuit behavior protects against `NullPointerException`, as in `text != null && !text.isBlank()`.",
            "For equality, `==` compares **raw values** on primitives, but compares **memory references** on objects. Comparing two `String` objects with `==` can return `false` even when their characters match. Always use `.equals()` to compare logical content.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class EqualityAndLogic {
    public static void main(String[] args) {
        String a = new String("java");
        String b = new String("java");

        System.out.println("a == b        : " + (a == b));
        System.out.println("a.equals(b)   : " + a.equals(b));

        String maybeNull = null;
        boolean hasText = maybeNull != null && !maybeNull.isBlank();
        System.out.println("Safe hasText  : " + hasText);
    }
}`,
          explanation: {
            ar: "أنشأ `new String(\"java\")` كائنين منفصلين في Heap لذا أعاد `==` القيمة `false` بينما أعاد `.equals()` القيمة `true`. كما منعت الدائرة القصيرة انهيار `maybeNull.isBlank()`.",
            en: "`new String(\"java\")` forces two distinct Heap objects so `==` is `false` while `.equals()` is `true`. Short-circuit `&&` prevents calling `isBlank()` on `null`.",
          },
          expectedOutput: `a == b        : false
a.equals(b)   : true
Safe hasText  : false`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: فيضان الأعداد الصحيحة قد يكسر شروط التحقّق",
            en: "Security note: Integer overflow can bypass authorization and bounds checks",
          },
          body: {
            ar: "تخيل شرطًا مثل `if (amount > 0 && balance + amount <= limit)`. إذا أدخل المهاجم قيمة قريبة من `Integer.MAX_VALUE` فقد يلتفّ المجموع إلى رقم سالب ويصبح أصغر من `limit` فيتجاوز الفحص! استخدم `Math.addExact` أو `long` أو `BigDecimal` عند حساب الكميات والمبالغ والحدود.",
            en: "Consider `if (amount > 0 && balance + amount <= limit)`. A crafted `amount` near `Integer.MAX_VALUE` can wrap the sum negative, making it less than `limit` and bypassing the check. Use `Math.addExact`, `long`, or `BigDecimal` for balances, quantities, and limits.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: مقارنة النصوص باستخدام ==",
          en: "Common pitfall: Comparing Strings with ==",
        },
        body: {
          ar: "قد ينجح `\"admin\" == \"admin\"` صدفةً بسبب تجميع النصوص الثابتة (String Pool)، مما يخدع المبتدئ. لكن مع نصوص قادمة من المستخدم أو قاعدة البيانات سيفشل `==` بصمت. اعتمد دائمًا على `.equals()` أو `Objects.equals(a, b)`.",
          en: "`\"admin\" == \"admin\"` may accidentally evaluate to `true` due to the String Pool, masking the bug. With user input or database values, `==` fails silently. Always use `.equals()` or `Objects.equals(a, b)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: القسمة الصحيحة تُهمل الكسور",
          en: "Common pitfall: Integer division truncates decimals",
        },
        body: {
          ar: "التعبير `5 / 2` في Java يساوي `2` وليس `2.5` لأن الطرفين من النوع `int`. للحصول على ناتج عشري يجب تحويل أحد الطرفين مثل `5.0 / 2` أو `(double) a / b`.",
          en: "In Java, `5 / 2` evaluates to `2`, not `2.5`, because both operands are `int`. Make at least one operand floating-point, e.g., `5.0 / 2` or `(double) a / b`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاسبة متوسّط درجات آمنة",
          en: "Exercise 1: Safe grade average calculator",
        },
        prompt: {
          ar: "اكتب برنامجًا يحسب مجموع ومتوسط ثلاث درجات صحيحة، مع التأكد من أن المتوسط يظهر كقيمة عشرية دقيقة وأن الجمع يستخدم `Math.addExact`.",
          en: "Write a program that computes the sum and average of three integer grades, ensuring the average preserves decimals and the sum uses `Math.addExact`.",
        },
        requirements: {
          ar: [
            "استخدام `var` أو أنواع واضحة لثلاث درجات صحيحة.",
            "استخدام `Math.addExact` لحساب المجموع.",
            "تحويل المجموع إلى `double` قبل القسمة على `3`.",
          ],
          en: [
            "Declare three integer grades using clear types or `var`.",
            "Use `Math.addExact` to compute the sum.",
            "Cast the sum to `double` before dividing by `3`.",
          ],
        },
        hint: {
          ar: "استخدم `Math.addExact(Math.addExact(g1, g2), g3)` ثم اقسم `(double) sum / 3`.",
          en: "Compute `Math.addExact(Math.addExact(g1, g2), g3)` and then divide `(double) sum / 3`.",
        },
        solution: {
          language: "java",
          code: `public class GradeAverage {
    public static void main(String[] args) {
        int g1 = 88;
        int g2 = 91;
        int g3 = 85;

        int sum = Math.addExact(Math.addExact(g1, g2), g3);
        double average = (double) sum / 3;

        System.out.printf("Sum: %d, Average: %.2f%n", sum, average);
    }
}`,
          explanation: {
            ar: "تُظهر `%.2f` منزلتين عشريتين فقط، ويمنع التحويل `(double)` اقتطاع الكسور.",
            en: "`%.2f` formats to two decimal places and the `(double)` cast avoids integer truncation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فحص أمان اسم المستخدم باستخدام الدائرة القصيرة",
          en: "Exercise 2: Null-safe username validation with short-circuit logic",
        },
        prompt: {
          ar: "اكتب تعبيرًا منطقيًا واحدًا باستخدام `&&` يتحقق أن المتغير `username` ليس `null`، وليس فارغًا بعد إزالة المسافات، وطوله بين 4 و20 محرفًا، ثم طبّقه على قيمة `null` وقيمة صالحة.",
          en: "Write a single boolean check using `&&` that confirms `username` is non-null, non-blank after trimming, and between 4 and 20 characters long, testing both a `null` value and a valid value.",
        },
        requirements: {
          ar: [
            "عدم إطلاق `NullPointerException` عند تمرير `null`.",
            "استخدام `.equals()` إن احتجت لمقارنة محتوى نصّي.",
            "طباعة النتيجة بوضوح لكل حالة.",
          ],
          en: [
            "Do not throw `NullPointerException` when `username` is `null`.",
            "Use `.equals()` for any string content comparison.",
            "Print the validation result clearly for each case.",
          ],
        },
        hint: {
          ar: "ضع فحص `username != null` في بداية سلسلة `&&` دائمًا.",
          en: "Always place `username != null` first in the `&&` chain.",
        },
        solution: {
          language: "java",
          code: `public class UsernameCheck {
    public static void main(String[] args) {
        String u1 = null;
        String u2 = "sanaa_dev";

        boolean valid1 = u1 != null && u1.trim().length() >= 4 && u1.trim().length() <= 20;
        boolean valid2 = u2 != null && u2.trim().length() >= 4 && u2.trim().length() <= 20;

        System.out.println("u1 valid: " + valid1);
        System.out.println("u2 valid: " + valid2);
    }
}`,
          explanation: {
            ar: "بفضل الدائرة القصيرة، تتوقف Java عند `u1 != null` وتُرجع `false` دون استدعاء `trim()` على `null`.",
            en: "Thanks to short-circuit evaluation, Java stops at `u1 != null` and returns `false` without invoking `trim()` on `null`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تضم Java ثمانية أنواع بدائية ثابتة الحجم تُخزَّن قيمها مباشرةً، وأنواعًا مرجعية تُخزَّن كائناتها في Heap.",
      "التحويل الصريح يقصّ القيم، وقد يسبب `int` فيضانًا صامتًا؛ استخدم `Math.addExact` في العمليات الحساسة.",
      "الكلمة `var` للاستدلال الساكن على نوع المتغيرات المحلية فقط، ولا تقبل `null` وحده أو الحقول.",
      "استخدم `.equals()` لمقارنة محتوى النصوص والكائنات، واستفد من الدائرة القصيرة `&&` لتفادي `NullPointerException`.",
    ],
    takeawaysEn: [
      "Java has eight fixed-size primitives holding values directly and reference types whose objects live on the Heap.",
      "Narrowing casts truncate data and integer arithmetic can silently overflow; prefer `Math.addExact` for sensitive math.",
      "`var` performs compile-time inference strictly for initialized local variables—never fields, parameters, or bare `null`.",
      "Use `.equals()` for content equality and short-circuit `&&` to guard against `NullPointerException`.",
    ],
    glossary: [
      {
        term: "Stack",
        definition: {
          ar: "منطقة ذاكرة سريعة تُحجز فيها إطارات الدوال والمتغيرات المحلية البدائية والمراجع.",
          en: "Fast LIFO memory region storing method call frames, local primitives, and object references.",
        },
      },
      {
        term: "Heap",
        definition: {
          ar: "منطقة الذاكرة المشتركة التي تُخصَّص فيها الكائنات والمصفوفات ويديرها جامع القمامة (GC).",
          en: "Shared memory area where objects and arrays are allocated and reclaimed by the Garbage Collector.",
        },
      },
      {
        term: "Integer Overflow",
        definition: {
          ar: "التفاف قيمة عدد صحيح بصمت إلى الطرف المقابل من مجاله عند تجاوز الحد الأقصى أو الأدنى.",
          en: "Silent wraparound of an integer value when an arithmetic operation exceeds its type bounds.",
        },
      },
      {
        term: "Short-Circuiting",
        definition: {
          ar: "توقّف المعامل المنطقي `&&` أو `||` عن تقييم الطرف الأيمن بمجرد معرفة النتيجة النهائية.",
          en: "Skipping evaluation of the right-hand operand in `&&` or `||` once the final boolean outcome is determined.",
        },
      },
    ],
    code: `public class TypesAndOperatorsDemo {
    public static void main(String[] args) {
        var student = "Layla";
        int score = 95;
        double bonus = 2.5;
        double total = score + bonus; // widening

        String input = new String("java");
        boolean matches = "java".equals(input);

        System.out.println("Student : " + student);
        System.out.println("Total   : " + total);
        System.out.println("Matches : " + matches);
        System.out.println("SafeSum : " + Math.addExact(score, 5));
    }
}`,
    quiz: [
      {
        questionAr: "أي من التصريحات التالية يُسمح فيها باستخدام الكلمة `var` في Java 21؟",
        questionEn: "Which declaration is a valid use of `var` in Java 21?",
        optionsAr: [
          "حقل داخل الصنف: `var count = 0;`.",
          "متغير محلي غير مهيّأ: `var name;`.",
          "متغير محلي مهيّأ: `var items = List.of(\"A\", \"B\");`.",
          "معامل لدالة: `void greet(var user)`.",
        ],
        optionsEn: [
          "A class field: `var count = 0;`.",
          "An uninitialized local variable: `var name;`.",
          "An initialized local variable: `var items = List.of(\"A\", \"B\");`.",
          "A method parameter: `void greet(var user)`.",
        ],
        answer: 2,
        explanationAr: "تعمل `var` فقط مع المتغيرات المحلية المهيّأة فورًا بقيمة يمكن استدلال نوعها وقت الترجمة.",
        explanationEn: "`var` is restricted to local variables initialized immediately with a statically typed expression.",
      },
      {
        questionAr: "ماذا يطبع التعبير `System.out.println(7 / 2);`؟",
        questionEn: "What does `System.out.println(7 / 2);` print?",
        optionsAr: ["`3.5`", "`3`", "`4`", "`3.0`"],
        optionsEn: ["`3.5`", "`3`", "`4`", "`3.0`"],
        answer: 1,
        explanationAr: "لأن كلا الطرفين من النوع `int`، تُجري Java قسمة صحيحة وتُهمل الكسر العشري.",
        explanationEn: "Because both operands are `int`, Java performs integer division and truncates the remainder.",
      },
      {
        questionAr: "لماذا قد يُرجع التعبير `new String(\"hi\") == new String(\"hi\")` القيمة `false`؟",
        questionEn: "Why does `new String(\"hi\") == new String(\"hi\")` return `false`?",
        optionsAr: [
          "لأن النصوص لا تدعم المساواة أبدًا في Java.",
          "لأن `==` يقارن عنواني المرجعين في Heap وليس محتوى الحروف.",
          "لأن كلمة `hi` محجوزة في اللغة.",
          "لأن `new` يحوّل النص إلى حروف كبيرة.",
        ],
        optionsEn: [
          "Because Strings cannot be compared in Java.",
          "Because `==` compares Heap reference addresses rather than character content.",
          "Because `hi` is a reserved keyword.",
          "Because `new` uppercases the text.",
        ],
        answer: 1,
        explanationAr: "كل استدعاء لـ `new String(...)` ينشئ كائنًا مستقلًا في Heap؛ لمقارنة المحتوى يجب استخدام `.equals()`.",
        explanationEn: "Each `new String(...)` creates a separate Heap object; use `.equals()` to compare character content.",
      },
      {
        questionAr: "كيف تمنع فيضان الأعداد الصحيحة الصامت عند جمع متغيرين من نوع `int`؟",
        questionEn: "How do you prevent silent integer overflow when adding two `int` values?",
        optionsAr: [
          "باستخدام `Math.addExact(a, b)` التي تطلق `ArithmeticException` عند الفيضان.",
          "باستخدام `==` قبل الجمع.",
          "بكتابة الناتج داخل تعليق.",
          "بتحويل الناتج إلى `boolean`.",
        ],
        optionsEn: [
          "Use `Math.addExact(a, b)`, which throws `ArithmeticException` on overflow.",
          "Use `==` before adding.",
          "Write the result inside a comment.",
          "Cast the result to `boolean`.",
        ],
        answer: 0,
        explanationAr: "ترصد `Math.addExact` تجاوز حدود `int` وتطلق استثناءً بدلًا من الالتفاف الصامت إلى رقم سالب.",
        explanationEn: "`Math.addExact` detects `int` boundary overflow and throws an exception instead of wrapping silently.",
      },
    ],
  },
  {
    slug: "java-control-flow-pattern-switch",
    titleAr: "التحكم في التدفق وتعبيرات switch ومطابقة الأنماط في Java 21",
    titleEn: "Control Flow, Switch Expressions, and Pattern Matching in Java 21",
    summaryAr:
      "إتقان التفرّع الشرطي والحلقات التكرارية وكسر الحلقات المُعنونة (labeled break/continue)، والانتقال من switch التقليدي إلى تعبيرات switch السهمية مع yield، ومطابقة الأنماط (Pattern Matching for switch) مع معالجة null والحُرّاس `when` في Java 21 LTS.",
    summaryEn:
      "Master conditional branching, loops, labeled `break`/`continue`, arrow `switch` expressions with `yield`, and Java 21 LTS pattern matching for `switch` including `null` labels and `when` guards.",
    duration: "85 دقيقة",
    source:
      "https://docs.oracle.com/en/java/javase/21/language/pattern-matching-switch-expressions-and-statements.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إكمال درس الأنواع البدائية والمرجعية والمعاملات المنطقية.",
      "القدرة على كتابة شروط `boolean` واستخدام `System.out.println`.",
    ],
    prerequisitesEn: [
      "Completion of the lesson on primitive vs reference types and logical operators.",
      "Ability to write boolean expressions and use `System.out.println`.",
    ],
    objectivesAr: [
      "اختيار أداة التحكم المناسبة (`if/else`, `for`, enhanced `for-each`, `while`, `do-while`) حسب طبيعة المشكلة.",
      "استخدام التسميات (`label:`) مع `break` و`continue` للتحكم النظيف في الحلقات المتداخلة عند الضرورة.",
      "كتابة تعبيرات `switch` سهمية (`->`) تُرجع قيمة مباشرةً مع `yield` دون خطر السقوط الخاطئ (fall-through).",
      "تطبيق مطابقة الأنماط في Java 21 داخل `switch` لفحص الأنواع و`null` والحُرّاس الشرطيين `when` بأمان.",
    ],
    objectivesEn: [
      "Select the right control structure (`if/else`, `for`, enhanced `for-each`, `while`, `do-while`) for each task.",
      "Use labeled `break`/`continue` judiciously to exit nested loops cleanly.",
      "Write arrow `switch` expressions returning values (including multi-statement blocks with `yield`) without fall-through bugs.",
      "Apply Java 21 pattern matching for `switch` with type patterns, explicit `case null`, and `when` guards.",
    ],
    explanationAr: [
      "يمثل التحكم في التدفق العمود الفقري لأي خوارزمية؛ إذ يسمح للبرنامج باتخاذ القرارات وتكرار العمليات حتى يتحقق شرط التوقف. تقدّم Java الجمل الكلاسيكية `if / else if / else`، وحلقات `for` و`for-each` و`while` و`do-while` بصياغة واضحة ومباشرة.",
      "في الحلقات المتداخلة، يُنهي `break` أو `continue` الحلقة الداخلية فقط؛ وعندما تحتاج للخروج الفوري من الحلقة الخارجية أيضًا (مثل البحث في مصفوفة ثنائية الأبعاد)، تتيح Java تسمية الحلقة الخارجية (`search:`) واستخدام `break search;` بوضوح دون الحاجة لمتغيرات منطقية مشتّتة.",
      "أحدثت **Java 14+** نقلة نوعية بتقديم **تعبيرات `switch` (Switch Expressions)**: فبدلًا من كتابة `break;` في كل حالة والقلق من السقوط التلقائي (fall-through)، تستخدم الأسهم `->` وتُرجع قيمة مباشرةً، كما يُجبرك المترجم على تغطية جميع الحالات الممكنة (Exhaustiveness).",
      "وفي **Java 21 LTS** اكتملت ميزة **مطابقة الأنماط داخل `switch` (Pattern Matching for `switch`)**، حيث يمكن الفحص بناءً على **النوع** واستخراج متغير مصنّف مباشرةً (مثل `case String s`)، والتعامل الصريح مع `case null`، وتقييد المطابقة بحارس شرطي (`when s.length() > 5`).",
    ],
    explanationEn: [
      "Control flow forms the backbone of every algorithm, allowing a program to branch and repeat until a termination condition is met. Java provides clean, familiar `if / else if / else` statements alongside `for`, enhanced `for-each`, `while`, and `do-while` loops.",
      "In nested loops, bare `break` and `continue` affect only the innermost loop. When searching a 2D structure and wanting to exit both loops immediately, Java supports labeled statements (e.g., `search:`) combined with `break search;` to keep logic concise.",
      "Modern Java elevated `switch` into **switch expressions**: using arrow syntax (`->`) eliminates accidental fall-through bugs, returns a value directly, and lets the compiler enforce exhaustiveness across all possible cases.",
      "**Java 21 LTS** finalized **pattern matching for `switch`**, enabling type patterns that test and bind in one step (e.g., `case String s`), explicit `case null` handling, and guarded patterns using the `when` keyword.",
    ],
    sections: [
      {
        title: {
          ar: "الجمل الشرطية والحلقات وكسر الحلقات المُعنونة",
          en: "Conditionals, loops, and labeled break/continue",
        },
        paragraphs: {
          ar: [
            "يفضَّل استخدام حلقة **`for-each`** (`for (var item : items)`) عند قراءة جميع العناصر دون الحاجة إلى رقم الفهرس لأنها أقصر وتمنع أخطاء تجاوز الحدود. استخدم `while` عندما لا يكون عدد التكرارات معروفًا مسبقًا، و`do-while` عندما يجب تنفيذ الجسم مرة واحدة على الأقل.",
            "في المثال التالي نستخدم التسمية `matrixSearch:` للخروج فورًا من حلقتين متداخلتين بمجرد العثور على القيمة المطلوبة.",
          ],
          en: [
            "Prefer the enhanced **`for-each`** loop when iterating every element without needing its index—it is cleaner and immune to off-by-one bugs. Use `while` when iteration count is unknown upfront, and `do-while` when the body must execute at least once.",
            "Below, the `matrixSearch:` label lets `break matrixSearch;` exit both nested loops immediately once the target value is found.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class LabeledLoopDemo {
    public static void main(String[] args) {
        int[][] grid = {
            {10, 20, 30},
            {40, 55, 60},
            {70, 80, 90}
        };
        int target = 55;
        boolean found = false;

        matrixSearch:
        for (int r = 0; r < grid.length; r++) {
            for (int c = 0; c < grid[r].length; c++) {
                if (grid[r][c] == target) {
                    System.out.println("Found " + target + " at (" + r + ", " + c + ")");
                    found = true;
                    break matrixSearch;
                }
            }
        }
        System.out.println("Search complete. Found? " + found);
    }
}`,
          explanation: {
            ar: "بمجرد مطابقة `55` في الصف `1` والعمود `1`، يخرج البرنامج مباشرةً من الحلقتين دون إهدار بقية الدورات.",
            en: "As soon as `55` is matched at `(1, 1)`, execution jumps out of both loops without scanning the remaining cells.",
          },
          expectedOutput: `Found 55 at (1, 1)
Search complete. Found? true`,
        },
      },
      {
        title: {
          ar: "تعبيرات switch السهمية والكلمة yield",
          en: "Arrow switch expressions and yield",
        },
        paragraphs: {
          ar: [
            "على عكس `switch` التقليدي الذي يتطلب `break` في كل حالة، يستخدم تعبير `switch` الحديث السهم `->` بحيث ينفّذ فرع واحد فقط ويُرجع قيمة مباشرةً إلى متغير أو جملة `return`.",
            "إذا احتاج أحد الفروع إلى كتلة شيفرة من عدة أسطر `{ ... }` قبل إرجاع القيمة، نستخدم الكلمة **`yield`** لإخراج النتيجة من تلك الكتلة. تذكّر وضع فاصلة منقوطة `;` بعد القوس المغلق للتعبير بأكمله.",
          ],
          en: [
            "Unlike classic `switch` statements that fall through unless terminated with `break`, modern switch expressions use `->` so exactly one branch executes and produces a value.",
            "When a branch needs a multi-statement block `{ ... }`, use **`yield`** to return the branch's value. Remember to terminate the enclosing expression statement with a semicolon `;`.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class SwitchExpressionDemo {
    public static void main(String[] args) {
        String day = "FRI";
        String status = switch (day) {
            case "SAT", "SUN" -> "Weekend";
            case "FRI" -> {
                System.out.println("Short workday schedule applied.");
                yield "Half Day";
            }
            case "MON", "TUE", "WED", "THU" -> "Regular Workday";
            default -> throw new IllegalArgumentException("Unknown day: " + day);
        };
        System.out.println("Status: " + status);
    }
}`,
          explanation: {
            ar: "يمكن دمج عدة قيم في `case` واحد مفصولة بفاصلة، ويُستخدم `yield` داخل الكتلة متعددة الأسطر لإرجاع القيمة النهائية.",
            en: "Multiple constants can share a single `case` separated by commas, and `yield` produces the result from a multi-statement block.",
          },
          expectedOutput: `Short workday schedule applied.
Status: Half Day`,
        },
        table: {
          title: {
            ar: "مقارنة switch التقليدي بتعبير switch الحديث",
            en: "Classic switch statement vs modern switch expression",
          },
          headers: {
            ar: ["الجانب", "switch التقليدي", "تعبير switch (Java 21)"],
            en: ["Aspect", "Classic switch statement", "Modern switch expression"],
          },
          rows: [
            {
              cellsAr: ["السقوط (Fall-through)", "يحدث تلقائيًا إذا نُسيت `break`.", "غير موجود مع السهم `->`."],
              cellsEn: ["Fall-through", "Occurs implicitly if `break` is omitted.", "Eliminated with arrow `->` syntax."],
            },
            {
              cellsAr: ["إرجاع قيمة", "غير مباشر عبر إسناد متغير خارجي.", "مباشر كقيمة أو عبر `yield`."],
              cellsEn: ["Value return", "Indirect via mutating an outer variable.", "Direct expression result or `yield`."],
            },
            {
              cellsAr: ["الشمولية (Exhaustiveness)", "لا يفرضها المترجم.", "يفرض المترجم تغطية جميع الحالات."],
              cellsEn: ["Exhaustiveness", "Not enforced by compiler.", "Compiler enforces complete coverage."],
            },
            {
              cellsAr: ["مطابقة الأنماط وnull", "ثوابت محددة ويرفض `null` بـ NPE.", "يدعم الأنماط و`case null` وحارس `when`."],
              cellsEn: ["Patterns & null", "Constants only; throws NPE on `null`.", "Supports type patterns, `case null`, and `when` guards."],
            },
          ],
        },
      },
      {
        title: {
          ar: "مطابقة الأنماط لـ switch في Java 21 والحُرّاس when",
          en: "Pattern matching for switch in Java 21 and when guards",
        },
        paragraphs: {
          ar: [
            "في **Java 21 LTS** يمكنك تمرير كائن من نوع عام مثل `Object` إلى `switch` ومطابقة نوعه مباشرةً: `case Integer i when i > 0 -> ...`. يختبر هذا النمط النوع ويُسنِد القيمة إلى `i` ويطبّق الشرط الإضافي `when` في سطر واحد شديد الوضوح.",
            "احرص على **ترتيب الحالات من الأكثر تحديدًا إلى الأكثر عمومية**؛ فوضع `case String s` قبل `case String s when s.isBlank()` يسبب خطأ ترجمة يُسمّى Dominance Error لأن الحالة الأولى تلتهم جميع النصوص.",
          ],
          en: [
            "In **Java 21 LTS**, you can pass a supertype such as `Object` into `switch` and match on its runtime type directly: `case Integer i when i > 0 -> ...`. This tests the type, binds the narrowed variable `i`, and evaluates the `when` guard in one expressive line.",
            "Always order patterns **from most specific to most general**. Placing `case String s` before `case String s when s.isBlank()` causes a compile-time dominance error because the unguarded pattern swallows every `String`.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class PatternSwitchDemo {
    static String describe(Object input) {
        return switch (input) {
            case null -> "No value provided";
            case Integer i when i > 0 -> "Positive integer: " + i;
            case Integer i -> "Non-positive integer: " + i;
            case String s when s.isBlank() -> "Blank string";
            case String s -> "Text (" + s.length() + " chars): " + s;
            default -> "Other type: " + input.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        System.out.println(describe(null));
        System.out.println(describe(42));
        System.out.println(describe(-3));
        System.out.println(describe("   "));
        System.out.println(describe("Java 21"));
    }
}`,
          explanation: {
            ar: "لاحظ معالجة `null` بأمان داخل `case null`، وتفوّق الحالة المحروسة `Integer i when i > 0` على الحالة العامة `Integer i`.",
            en: "Note the safe `case null` branch and the more specific guarded `Integer i when i > 0` preceding the general `Integer i` pattern.",
          },
          expectedOutput: `No value provided
Positive integer: 42
Non-positive integer: -3
Blank string
Text (7 chars): Java 21`,
        },
      },
      {
        title: {
          ar: "معالجة القيم غير المتوقعة بأمان داخل switch",
          en: "Handling unexpected values safely in switch",
        },
        paragraphs: {
          ar: [
            "عند التعامل مع مدخلات خارجية (مثل حالة طلب HTTP أو أمر مستخدم)، لا تكتفِ بافتراض القيم الصحيحة. أضف دائمًا `case null` و`default` واضحة تطلق استثناءً مفسّرًا أو تُعيد استجابة خطأ محكومة (Fail-Closed).",
          ],
          en: [
            "When switching over external input (such as HTTP actions or user commands), never assume only valid values arrive. Always handle `case null` and include an explicit `default` branch that fails closed with a clear error response or exception.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: مبدأ الإغلاق الآمن (Fail-Closed) في التفرّعات",
            en: "Security note: Fail-closed branching on untrusted inputs",
          },
          body: {
            ar: "إذا غفلت عن `case null` في `switch` يستقبل مدخلات خارجية، سيُطلق `NullPointerException` قد يوقف الخدمة أو يكشف تفاصيل المسار الداخلي للمستخدم. واجعل فرع `default` يرفض الأوامر غير المعروفة صراحةً بدلًا من تمريرها إلى مسار افتراضي متساهل.",
            en: "Omitting `case null` on a `switch` fed by external input can trigger unhandled `NullPointerException` crashes or leak stack traces. Ensure `default` explicitly rejects unknown actions instead of silently falling into a permissive path.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: نسيان break في switch التقليدي",
          en: "Common pitfall: Forgetting break in classic switch statements",
        },
        body: {
          ar: "في الصيغة القديمة `case 1: ...`، يؤدي نسيان `break` إلى استمرار تنفيذ الحالات التالية (fall-through) بصمت. استخدم دائمًا صيغة السهم `->` في Java الحديثة لتلافي هذا الخطأ نهائيًا.",
          en: "In classic `case 1:` syntax, omitting `break` silently falls through into subsequent cases. Prefer arrow `->` syntax in modern Java to eliminate this defect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: ترتيب أنماط switch من العام إلى الخاص",
          en: "Common pitfall: Ordering switch patterns from general to specific",
        },
        body: {
          ar: "وضع `case Object o` أو `case String s` قبل حالة محروسة بـ `when` لنفس النوع يُفشل الترجمة لأن الحالة العامة تسيطر (dominate) على ما بعدها.",
          en: "Placing `case Object o` or `case String s` ahead of a guarded `when` pattern for the same type fails compilation because the broader pattern dominates the narrower one.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محوّل التقدير الجامعي بتعبير switch",
          en: "Exercise 1: University grade converter with switch expression",
        },
        prompt: {
          ar: "اكتب دالة `letterToMessage(String letter)` تستقبل التقدير (`A`, `B`, `C`, `D`, `F`) وتُرجع رسالة عربية/إنجليزية مناسبة باستخدام تعبير `switch` سهمي يعالج `null` والمدخلات غير الصالحة.",
          en: "Write a method `letterToMessage(String letter)` accepting grades (`A`, `B`, `C`, `D`, `F`) and returning a clear message using an arrow `switch` expression that handles `null` and invalid input.",
        },
        requirements: {
          ar: [
            "استخدام `switch` كتعبير يُرجع `String` مباشرةً.",
            "تضمين `case null` وفرع `default`.",
            "توحيد حالة الأحرف باستخدام `toUpperCase()` بعد فحص `null`.",
          ],
          en: [
            "Use `switch` as an expression returning `String` directly.",
            "Include both `case null` and `default`.",
            "Normalize casing with `toUpperCase()` safely after checking `null`.",
          ],
        },
        hint: {
          ar: "يمكنك استخدام `case String s when s.equalsIgnoreCase(\"A\") -> ...` داخل مطابقة الأنماط.",
          en: "You can either normalize non-null input first or use `case String s when s.equalsIgnoreCase(\"A\") -> ...`.",
        },
        solution: {
          language: "java",
          code: `public class GradeSwitch {
    static String letterToMessage(String letter) {
        return switch (letter) {
            case null -> "Grade is missing";
            case String s when s.equalsIgnoreCase("A") -> "Excellent";
            case String s when s.equalsIgnoreCase("B") -> "Very Good";
            case String s when s.equalsIgnoreCase("C") -> "Good";
            case String s when s.equalsIgnoreCase("D") -> "Pass";
            case String s when s.equalsIgnoreCase("F") -> "Needs Retake";
            default -> "Invalid grade: " + letter;
        };
    }

    public static void main(String[] args) {
        System.out.println(letterToMessage("a"));
        System.out.println(letterToMessage(null));
        System.out.println(letterToMessage("Z"));
    }
}`,
          explanation: {
            ar: "تعالج الدالة `null` والأحرف الصغيرة وغير الصالحة دون إطلاق استثناء مفاجئ.",
            en: "The method cleanly handles `null`, lowercase letters, and invalid strings without throwing unexpected exceptions.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مُنسّق القيم باستخدام Pattern Matching وwhen",
          en: "Exercise 2: Value formatter using pattern matching and when",
        },
        prompt: {
          ar: "اكتب دالة `classify(Object value)` تميّز بين: `null`، وعدد صحيح زوجي، وعدد صحيح فردي، ونص فارغ، ونص غير فارغ، وأي نوع آخر.",
          en: "Write a method `classify(Object value)` distinguishing `null`, even integers, odd integers, blank strings, non-blank strings, and any other type.",
        },
        requirements: {
          ar: [
            "استخدام مطابقة الأنماط في Java 21 داخل `switch`.",
            "استخدام الحارس `when` لفصل الأعداد الزوجية عن الفردية والنصوص الفارغة عن غيرها.",
            "اختبار جميع الحالات من `main`.",
          ],
          en: [
            "Use Java 21 pattern matching inside `switch`.",
            "Use `when` guards for even vs odd integers and blank vs non-blank strings.",
            "Test every branch from `main`.",
          ],
        },
        hint: {
          ar: "للتحقق من الزوجية استخدم `when i % 2 == 0` قبل الحالة العامة `case Integer i`.",
          en: "Check evenness with `when i % 2 == 0` before the unguarded `case Integer i` branch.",
        },
        solution: {
          language: "java",
          code: `public class ValueClassifier {
    static String classify(Object value) {
        return switch (value) {
            case null -> "NULL";
            case Integer i when i % 2 == 0 -> "EVEN:" + i;
            case Integer i -> "ODD:" + i;
            case String s when s.isBlank() -> "BLANK_TEXT";
            case String s -> "TEXT:" + s.trim();
            default -> "OTHER:" + value.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        Object[] samples = {null, 8, 7, "   ", "  Sanad  ", 3.14};
        for (Object sample : samples) {
            System.out.println(classify(sample));
        }
    }
}`,
          explanation: {
            ar: "رتّبنا الحالات المحروسة أولًا لتجنب خطأ السيطرة (dominance)، واختبرنا الكل عبر حلقة `for-each`.",
            en: "Guarded patterns precede unguarded ones to avoid dominance errors, and every case is verified via `for-each`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `for-each` للقراءة المباشرة و`break label;` للخروج النظيف من الحلقات المتداخلة عند الضرورة.",
      "تعبيرات `switch` السهمية (`->`) تمنع السقوط الخاطئ وتُرجع قيمة مباشرةً مع `yield` للكتل متعددة الأسطر.",
      "تدعم Java 21 مطابقة الأنماط حسب النوع و`case null` والحُرّاس الشرطيين `when` داخل `switch`.",
      "رتّب أنماط `switch` دائمًا من الأكثر تحديدًا إلى الأكثر عمومية، وطبّق مبدأ الإغلاق الآمن في `default`.",
    ],
    takeawaysEn: [
      "Prefer `for-each` for sequential reads and labeled `break` only when cleanly exiting nested loops.",
      "Arrow `switch` expressions prevent fall-through bugs and return values directly (using `yield` for multi-statement blocks).",
      "Java 21 supports type pattern matching, explicit `case null`, and `when` guards inside `switch`.",
      "Order `switch` patterns from most specific to most general and fail closed in `default`.",
    ],
    glossary: [
      {
        term: "Fall-through",
        definition: {
          ar: "انتقال التنفيذ تلقائيًا إلى الحالة التالية في `switch` التقليدي عند غياب `break`.",
          en: "Implicit execution continuing into the next `case` in a classic `switch` when `break` is omitted.",
        },
      },
      {
        term: "yield",
        definition: {
          ar: "كلمة مفتاحية تُرجع القيمة النهائية من كتلة متعددة الأسطر داخل تعبير `switch`.",
          en: "Contextual keyword returning a branch's value from a multi-statement block in a `switch` expression.",
        },
      },
      {
        term: "Pattern Matching",
        definition: {
          ar: "فحص نوع الكائن واستخراج متغير مصنّف ومقيد بشروط في تعبير واحد.",
          en: "Testing an object's type and binding a narrowed variable (optionally with guards) in a single construct.",
        },
      },
      {
        term: "Guard (when)",
        definition: {
          ar: "شرط منطقي إضافي بعد نمط `case` يقيّد متى تتطابق تلك الحالة.",
          en: "An extra boolean condition after a `case` pattern that restricts when that branch matches.",
        },
      },
    ],
    code: `public class ControlFlowJava21 {
    static String inspect(Object item) {
        return switch (item) {
            case null -> "Empty reference";
            case Integer n when n > 0 -> "Positive number: " + n;
            case Integer n -> "Zero or negative: " + n;
            case String s when s.isBlank() -> "Blank text";
            case String s -> {
                String clean = s.trim();
                yield "Message: " + clean;
            }
            default -> "Unsupported: " + item.getClass().getSimpleName();
        };
    }

    public static void main(String[] args) {
        Object[] values = {null, 12, 0, "  ", "  Welcome  ", 2.5};
        for (var v : values) {
            System.out.println(inspect(v));
        }
    }
}`,
    quiz: [
      {
        questionAr: "ما الغرض من الكلمة `yield` داخل تعبير `switch`؟",
        questionEn: "What is the purpose of `yield` inside a `switch` expression?",
        optionsAr: [
          "إيقاف البرنامج بالكامل.",
          "إرجاع القيمة النهائية من فرع يحتوي على كتلة متعددة الأسطر `{ ... }`.",
          "تخطي الدورة الحالية من حلقة `for`.",
          "إنشاء كائن جديد من نوع `String`.",
        ],
        optionsEn: [
          "Terminating the entire program.",
          "Returning the branch value from a multi-statement `{ ... }` block.",
          "Skipping the current iteration of a `for` loop.",
          "Allocating a new `String` instance.",
        ],
        answer: 1,
        explanationAr: "عند كتابة أكثر من سطر داخل فرع سهمي، تُستخدم `yield` لإنتاج قيمة التعبير.",
        explanationEn: "When an arrow branch uses a multi-statement block, `yield` supplies the resulting value.",
      },
      {
        questionAr: "ماذا يفعل الأمر `break outer;` داخل حلقتين متداخلتين حيث سُمّيت الحلقة الخارجية بـ `outer:`؟",
        questionEn: "What does `break outer;` do inside nested loops when the outer loop is labeled `outer:`?",
        optionsAr: [
          "ينهي الحلقة الداخلية فقط.",
          "ينهي الحلقة الخارجية فورًا مع الداخلية.",
          "يعيد تشغيل الحلقة من البداية.",
          "يُطلق استثناءً أثناء التشغيل.",
        ],
        optionsEn: [
          "Exits only the inner loop.",
          "Immediately exits both the inner and outer labeled loop.",
          "Restarts the loop from iteration zero.",
          "Throws a runtime exception.",
        ],
        answer: 1,
        explanationAr: "تسمح التسميات (`label:`) بكسر الحلقة المستهدفة مباشرةً بدلًا من الاكتفاء بأقرب حلقة داخلية.",
        explanationEn: "Labels allow breaking out of the specifically named enclosing loop instead of only the innermost one.",
      },
      {
        questionAr: "أيّ من الحالات التالية تُسبب خطأ ترجمة في مطابقة الأنماط بـ Java 21؟",
        questionEn: "Which ordering causes a compile-time error in Java 21 pattern matching?",
        optionsAr: [
          "`case null -> ...` قبل `default -> ...`.",
          "`case String s when s.isBlank() -> ...` قبل `case String s -> ...`.",
          "`case String s -> ...` قبل `case String s when s.isBlank() -> ...`.",
          "`case Integer i when i > 0 -> ...` قبل `case Integer i -> ...`.",
        ],
        optionsEn: [
          "`case null -> ...` before `default -> ...`.",
          "`case String s when s.isBlank() -> ...` before `case String s -> ...`.",
          "`case String s -> ...` before `case String s when s.isBlank() -> ...`.",
          "`case Integer i when i > 0 -> ...` before `case Integer i -> ...`.",
        ],
        answer: 2,
        explanationAr: "الحالة العامة `case String s` تسيطر على الحالة المحروسة `when` التي تليها فيرفض المترجم الترتيب.",
        explanationEn: "The unguarded `case String s` dominates the following guarded `when` case, triggering a compiler error.",
      },
      {
        questionAr: "كيف تتجنّب `NullPointerException` عند تمرير متغير قد يكون `null` إلى `switch` في Java 21؟",
        questionEn: "How do you avoid `NullPointerException` when switching on a potentially `null` reference in Java 21?",
        optionsAr: [
          "بإضافة فرع `case null -> ...` صريح داخل `switch`.",
          "بتغيير نوع المتغير إلى `var`.",
          "باستخدام `yield null;`.",
          "بإزالة `default`.",
        ],
        optionsEn: [
          "By adding an explicit `case null -> ...` branch inside `switch`.",
          "By changing the variable type to `var`.",
          "By using `yield null;`.",
          "By removing `default`.",
        ],
        answer: 0,
        explanationAr: "يعالج `case null` القيمة الفارغة صراحةً داخل `switch` دون إطلاق `NullPointerException`.",
        explanationEn: "`case null` handles null references explicitly inside `switch` without throwing `NullPointerException`.",
      },
    ],
  },
  {
    slug: "java-methods-arrays-strings",
    titleAr: "الدوال والمصفوفات ونظام النصوص في Java 21",
    titleEn: "Methods, Arrays, and the String System in Java 21",
    summaryAr:
      "فهم تواقيع الدوال والتحميل الزائد (Overloading)، ودلالات التمرير بالقيمة (Pass-by-Value) للبدائيات والمراجع، والمعاملات المتغيرة (varargs)، والمصفوفات وأداة `Arrays`، وطبيعة `String` غير القابلة للتغيير (Immutability) ومجمّع النصوص (String Pool)، و`StringBuilder`، والكتل النصية (`\"\"\"`) و`formatted`.",
    summaryEn:
      "Understand method signatures and overloading, strict pass-by-value semantics for both primitives and references, varargs, arrays and the `Arrays` utility class, `String` immutability and the String Pool, `StringBuilder`, text blocks (`\"\"\"`), and `formatted`.",
    duration: "85 دقيقة",
    source: "https://docs.oracle.com/en/java/javase/21/docs/api/java.base/java/lang/String.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إكمال دروس أساسيات JVM والأنواع والتحكم في التدفق.",
      "القدرة على كتابة حلقات `for` وشروط `if` وتفسير الفرق بين Stack وHeap.",
    ],
    prerequisitesEn: [
      "Completion of the JVM basics, types, and control flow lessons.",
      "Ability to write `for` loops, `if` statements, and distinguish Stack from Heap.",
    ],
    objectivesAr: [
      "تصميم دوال نظيفة قابلة لإعادة الاستخدام مع فهم توقيع الدالة والتحميل الزائد و`varargs`.",
      "تفسير لماذا تمرّر Java **كل شيء بالقيمة**، وكيف يؤثر تعديل حالة كائن/مصفوفة عبر مرجع منسوخ.",
      "التعامل مع المصفوفات أحادية ومتعددة الأبعاد واستخدام دوال `java.util.Arrays` (`sort`, `copyOf`, `equals`, `toString`).",
      "اختيار الأداة النصية المناسبة بين `String` و`StringBuilder` والكتل النصية `\"\"\"` مع مراعاة الأداء والأمن.",
    ],
    objectivesEn: [
      "Design clean reusable methods using signatures, overloading, and varargs properly.",
      "Explain why Java is strictly **pass-by-value** and how mutating an object/array via a copied reference behaves.",
      "Work with 1D/2D arrays and `java.util.Arrays` helpers (`sort`, `copyOf`, `equals`, `toString`).",
      "Choose between `String`, `StringBuilder`, and text blocks (`\"\"\"`) with `formatted` for clarity, speed, and security.",
    ],
    explanationAr: [
      "تُقسّم البرامج القابلة للصيانة إلى **دوال (Methods)** متماسكة تؤدي كل واحدة مهمة واضحة. يتكوّن **توقيع الدالة (Method Signature)** من اسمها وقائمة أنواع معاملاتها فقط (ولا يشمل نوع الإرجاع)، ولذلك يتيح **التحميل الزائد (Overloading)** تعريف عدة دوال بالاسم نفسه طالما اختلفت معاملاتها.",
      "من أكثر المفاهيم التي يُساء فهمها: **Java تمرّر كل شيء بالقيمة (Pass-by-Value)**. مع الأنواع البدائية تُنسخ القيمة نفسها، فلا يتأثر المتغير الأصلي خارج الدالة. ومع المراجع تُنسخ *قيمة المرجع* (العنوان)، ما يعني أنه لا يمكنك استبدال الكائن الأصلي بإعادة إسناد المعامل داخل الدالة، لكنك *تستطيع* تعديل محتوى الكائن أو عناصر المصفوفة المشتركة.",
      "**المصفوفات (Arrays)** هي هياكل بيانات ثابتة الحجم بعد إنشائها وتُخزَّن في Heap. وتقدّم الفئة `java.util.Arrays` أدوات قياسية جاهزة للطباعة (`toString`)، والترتيب (`sort`)، والنسخ (`copyOf`)، والمقارنة (`equals`).",
      "أما النصوص (`String`) فهي **غير قابلة للتغيير (Immutable)**: كل عملية دمج مثل `s = s + \"!\"` تنشئ كائنًا جديدًا في الذاكرة. هذه الخاصية تجعل النصوص آمنة للمشاركة بين الخيوط وتسمح بتخزين الثوابت في **String Pool**. وللدمج المتكرر داخل الحلقات، نستخدم **`StringBuilder`** القابل للتغيير لتجنّب استهلاك الذاكرة غير الضروري.",
    ],
    explanationEn: [
      "Maintainable programs decompose logic into cohesive **methods**. A method's **signature** consists solely of its name and parameter type list (excluding return type), enabling **overloading**—defining multiple methods with the same name as long as their parameter lists differ.",
      "One of Java's most misunderstood rules is that **Java is strictly pass-by-value**. For primitives, the raw value is copied, so reassigning the parameter never changes the caller's variable. For objects and arrays, *the reference value* is copied: reassigning the parameter does not swap the caller's reference, yet mutating the object's fields or array elements does affect the shared Heap instance.",
      "**Arrays** are fixed-length contiguous containers allocated on the Heap. The standard `java.util.Arrays` utility provides battle-tested helpers for formatting (`toString`), sorting (`sort`), copying (`copyOf`), and content comparison (`equals`).",
      "Java **`String`** instances are **immutable**: every concatenation like `s = s + \"!\"` allocates a new object. Immutability enables thread safety and the memory-saving **String Pool**. When assembling text repeatedly inside loops, use mutable **`StringBuilder`** to avoid quadratic allocations.",
    ],
    sections: [
      {
        title: {
          ar: "تواقيع الدوال والتحميل الزائد وvarargs والتمرير بالقيمة",
          en: "Method signatures, overloading, varargs, and pass-by-value",
        },
        paragraphs: {
          ar: [
            "يسمح المعامل المتغير **`varargs`** (`int... numbers`) بتمرير عدد مرن من القيم إلى الدالة، ويُعامَل داخليًا كمصفوفة `int[]`. ويشترط أن يكون `varargs` هو المعامل **الأخير** في قائمة معاملات الدالة.",
            "لاحظ في المثال أدناه الفرق بين `tryChangePrimitive` التي لا تؤثر على المتغير الأصلي، و`mutateFirstElement` التي تعدّل العنصر الأول داخل المصفوفة المشتركة.",
          ],
          en: [
            "**Varargs** (`int... numbers`) allow callers to pass a flexible number of arguments, treated inside the method as an `int[]` array. A varargs parameter must always be the **last** parameter in the method signature.",
            "Observe below how `tryChangePrimitive` cannot alter the caller's integer, whereas `mutateFirstElement` updates element `0` inside the shared Heap array.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class MethodsDemo {
    static int sum(int a, int b) {
        return a + b;
    }

    static int sum(int... numbers) {
        int total = 0;
        for (int n : numbers) total += n;
        return total;
    }

    static void tryChangePrimitive(int x) {
        x = 999; // يعدّل النسخة المحلية فقط
    }

    static void mutateFirstElement(int[] arr) {
        if (arr != null && arr.length > 0) {
            arr[0] = 999; // يعدّل الكائن المشترك في Heap
        }
    }

    public static void main(String[] args) {
        int value = 10;
        tryChangePrimitive(value);
        int[] scores = {10, 20, 30};
        mutateFirstElement(scores);

        System.out.println("sum(2, 3)       : " + sum(2, 3));
        System.out.println("sum(1, 2, 3, 4) : " + sum(1, 2, 3, 4));
        System.out.println("value after     : " + value);
        System.out.println("scores[0] after : " + scores[0]);
    }
}`,
          explanation: {
            ar: "بقي `value` يساوي `10` لأن القيمة نُسخت، بينما تغيّر `scores[0]` إلى `999` لأن نسخة المرجع تشير إلى المصفوفة نفسها في Heap.",
            en: "`value` stays `10` because the primitive was copied, while `scores[0]` becomes `999` because the copied reference still points to the same Heap array.",
          },
          expectedOutput: `sum(2, 3)       : 5
sum(1, 2, 3, 4) : 10
value after     : 10
scores[0] after : 999`,
        },
      },
      {
        title: {
          ar: "المصفوفات وأداة java.util.Arrays",
          en: "Arrays and the java.util.Arrays utility",
        },
        paragraphs: {
          ar: [
            "لا تُعيد طباعة المصفوفة مباشرةً (`System.out.println(arr)`) عناصرها بل رمزًا داخليًا غير مقروء مثل `[I@372f7a8d`. استخدم دائمًا **`Arrays.toString(arr)`** للطباعة، و**`Arrays.equals(a, b)`** لمقارنة المحتوى بدلًا من `==`.",
            "لنسخ مصفوفة بأمان (خاصةً عند توسيعها أو عزلها عن التعديل الخارجي)، استخدم **`Arrays.copyOf`** بدلًا من إسناد المرجع `int[] b = a;` الذي يجعل المتغيرين يشيران إلى المصفوفة نفسها.",
          ],
          en: [
            "Printing an array directly (`System.out.println(arr)`) outputs an unreadable type/hash string like `[I@372f7a8d`. Always use **`Arrays.toString(arr)`** for display and **`Arrays.equals(a, b)`** for element-wise equality.",
            "To duplicate or resize an array safely without aliasing, use **`Arrays.copyOf`** rather than `int[] b = a;`, which shares the exact same backing array.",
          ],
        },
        code: {
          language: "java",
          snippet: `import java.util.Arrays;

public class ArraysUtilityDemo {
    public static void main(String[] args) {
        int[] original = {42, 7, 19, 3};
        int[] sortedCopy = Arrays.copyOf(original, original.length);
        Arrays.sort(sortedCopy);

        System.out.println("Original   : " + Arrays.toString(original));
        System.out.println("SortedCopy : " + Arrays.toString(sortedCopy));
        System.out.println("Same?      : " + Arrays.equals(original, sortedCopy));
    }
}`,
          explanation: {
            ar: "حفظنا المصفوفة الأصلية دون تغيير عبر إنشاء نسخة مستقلة قبل استدعاء `Arrays.sort`.",
            en: "Making an independent copy before calling `Arrays.sort` leaves `original` untouched.",
          },
          expectedOutput: `Original   : [42, 7, 19, 3]
SortedCopy : [3, 7, 19, 42]
Same?      : false`,
        },
      },
      {
        title: {
          ar: "عدم قابلية تغيير String ومجمّع النصوص وStringBuilder",
          en: "String immutability, the String Pool, and StringBuilder",
        },
        paragraphs: {
          ar: [
            "لأن **`String` غير قابل للتغيير**، فإن استدعاء `word.toUpperCase()` لا يعدّل `word` نفسه بل يُرجع نصًا جديدًا. وإذا بنيت نصًا طويلًا داخل حلقة باستخدام `+=`، تُنشأ مئات الكائنات المؤقتة التي ترهق جامع القمامة (GC).",
            "استخدم **`StringBuilder`** عندما تحتاج لتجميع نصوص داخل حلقة أو خطوة متعددة المراحل، ثم استدعِ `.toString()` مرة واحدة في النهاية.",
          ],
          en: [
            "Because **`String` is immutable**, calling `word.toUpperCase()` leaves `word` unchanged and returns a new instance. Concatenating inside a loop with `+=` allocates numerous throwaway intermediate strings, increasing GC pressure.",
            "Use **`StringBuilder`** whenever assembling text dynamically in loops or multi-step builders, calling `.toString()` once at the end.",
          ],
        },
        table: {
          title: {
            ar: "متى تستخدم String مقابل StringBuilder؟",
            en: "When to use String vs StringBuilder",
          },
          headers: {
            ar: ["الأداة", "القابلية للتغيير", "أفضل استخدام"],
            en: ["Type", "Mutability", "Best Use Case"],
          },
          rows: [
            {
              cellsAr: ["`String`", "غير قابل للتغيير (Immutable)", "النصوص الثابتة، المفاتيح، وعمليات الدمج البسيطة القليلة."],
              cellsEn: ["`String`", "Immutable", "Constants, map keys, and simple one-off expressions."],
            },
            {
              cellsAr: ["`StringBuilder`", "قابل للتغيير (Mutable)", "بناء النصوص داخل الحلقات والتقارير متعددة الأسطر."],
              cellsEn: ["`StringBuilder`", "Mutable", "Iterative text assembly inside loops and report builders."],
            },
          ],
        },
        code: {
          language: "java",
          snippet: `public class StringBuilderDemo {
    public static void main(String[] args) {
        String base = "java";
        base.toUpperCase(); // تُهمل القيمة المُرجعة!
        System.out.println("Unchanged : " + base);

        StringBuilder sb = new StringBuilder();
        for (int i = 1; i <= 4; i++) {
            sb.append("Item-").append(i);
            if (i < 4) sb.append(", ");
        }
        System.out.println("Built     : " + sb.toString());
    }
}`,
          explanation: {
            ar: "يثبت السطر الأول أن `String` لا يتغير إلا إذا أُسندت القيمة المُرجعة، بينما يجمع `StringBuilder` العناصر في مخزن واحد.",
            en: "The first line proves `String` ignores uncaptured transformations, while `StringBuilder` appends into a single mutable buffer.",
          },
          expectedOutput: `Unchanged : java
Built     : Item-1, Item-2, Item-3, Item-4`,
        },
      },
      {
        title: {
          ar: "الكتل النصية (Text Blocks) والدالة formatted",
          en: "Text blocks (\"\"\") and formatted()",
        },
        paragraphs: {
          ar: [
            "توفر Java الحديثة **الكتل النصية (`\"\"\"`)** لكتابة نصوص متعددة الأسطر (مثل قوالب JSON أو رسائل البريد) دون فوضى `\\n` والهروب المتكرر لعلامات التنصيص. تُزيل Java المسافات البادئة المشتركة تلقائيًا.",
            "ومع الدالة **`.formatted(...)`** يمكنك حقن القيم في مواضعها (`%s`, `%d`, `%.2f`) بصياغة نظيفة وقابلة للقراءة داخل الكتلة النصية مباشرةً.",
          ],
          en: [
            "Modern Java provides **text blocks (`\"\"\"`)** for readable multi-line strings (such as JSON templates or notifications) without `\\n` clutter or escaped quotes. Incidental leading indentation is stripped automatically.",
            "Pair text blocks with **`.formatted(...)`** to substitute placeholders (`%s`, `%d`, `%.2f`) cleanly right on the string literal.",
          ],
        },
        code: {
          language: "java",
          snippet: `public class TextBlockDemo {
    public static void main(String[] args) {
        String course = "Java 21";
        int lessons = 4;

        String json = """
                {
                  "course": "%s",
                  "lessons": %d
                }
                """.formatted(course, lessons);

        System.out.print(json);
    }
}`,
          explanation: {
            ar: "تُنتج الكتلة النصية كائن JSON مقروءًا ومحافظًا على التنسيق دون الحاجة لإضافة `\\n` أو `\\\"` يدويًا.",
            en: "The text block produces clean, indented JSON without manual `\\n` or `\\\"` escapes.",
          },
          expectedOutput: `{
  "course": "Java 21",
  "lessons": 4
}`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: تجنّب دمج مدخلات المستخدم داخل استعلامات SQL أو JSON الخام",
            en: "Security note: Never concatenate untrusted input into raw SQL or JSON",
          },
          body: {
            ar: "على الرغم من أن الكتل النصية و`formatted` رائعة لقوالب العرض، فإن دمج مدخلات المستخدم مباشرةً داخل استعلام SQL (مثل `\"SELECT * FROM users WHERE name = '%s'\".formatted(user)`) يفتح ثغرة **SQL Injection** الخطيرة. استخدم دائمًا الاستعلامات المُعدّة (`PreparedStatement`) مع معاملات `?`، ومكتبات تسلسل رسمية (مثل Jackson) لإنشاء JSON من مدخلات المستخدم.",
            en: "Although text blocks and `formatted` shine for display templates, interpolating user input directly into SQL (e.g., `\"SELECT * FROM users WHERE name = '%s'\".formatted(user)`) creates a severe **SQL Injection** vulnerability. Always use `PreparedStatement` with `?` placeholders for SQL and proper serializers (such as Jackson) for JSON.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: تجاهل القيمة المُرجعة من دوال String",
          en: "Common pitfall: Ignoring return values from String methods",
        },
        body: {
          ar: "كتابة `name.trim();` وحدها لا تغيّر `name` لأن النصوص غير قابلة للتغيير. يجب إعادة إسناد الناتج: `name = name.trim();`.",
          en: "Calling `name.trim();` alone does not modify `name` because Strings are immutable. Reassign the result: `name = name.trim();`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ شائع: استخدام == لمقارنة المصفوفات أو طباعتها مباشرةً",
          en: "Common pitfall: Using == to compare arrays or printing them directly",
        },
        body: {
          ar: "استخدم `Arrays.equals(a, b)` لمقارنة عناصر المصفوفتين و`Arrays.toString(a)` لعرضها بوضوح.",
          en: "Use `Arrays.equals(a, b)` for content equality and `Arrays.toString(a)` for human-readable output.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: دالة إحصاءات درجات بـ varargs",
          en: "Exercise 1: Grade statistics method with varargs",
        },
        prompt: {
          ar: "اكتب دالة `summarize(String label, int... scores)` تستخدم `StringBuilder` والكتل النصية أو `formatted` لإرجاع ملخص يضم العدد وأقل درجة وأعلى درجة والمتوسط. وعند تمرير مصفوفة فارغة تُرجع رسالة واضحة دون انهيار.",
          en: "Write `summarize(String label, int... scores)` returning a formatted summary containing count, min, max, and average, handling empty input safely without crashing.",
        },
        requirements: {
          ar: [
            "أن يكون `int... scores` هو المعامل الأخير.",
            "فحص `scores.length == 0` قبل الوصول إلى `scores[0]`.",
            "استخدام `Arrays.copyOf` و`Arrays.sort` دون تعديل ترتيب المصفوفة الأصلية.",
          ],
          en: [
            "Place `int... scores` as the final parameter.",
            "Guard against `scores.length == 0` before reading `scores[0]`.",
            "Use `Arrays.copyOf` and `Arrays.sort` so caller array order is preserved.",
          ],
        },
        hint: {
          ar: "بعد ترتيب النسخة `copy` تصبح القيمة الصغرى `copy[0]` والكبرى `copy[copy.length - 1]`.",
          en: "Once the copy is sorted, `copy[0]` is the minimum and `copy[copy.length - 1]` is the maximum.",
        },
        solution: {
          language: "java",
          code: `import java.util.Arrays;

public class ScoreSummary {
    static String summarize(String label, int... scores) {
        if (scores == null || scores.length == 0) {
            return label + ": no scores provided";
        }
        int[] sorted = Arrays.copyOf(scores, scores.length);
        Arrays.sort(sorted);

        int sum = 0;
        for (int s : sorted) sum += s;
        double avg = (double) sum / sorted.length;

        return "%s -> count=%d, min=%d, max=%d, avg=%.2f"
                .formatted(label, sorted.length, sorted[0], sorted[sorted.length - 1], avg);
    }

    public static void main(String[] args) {
        System.out.println(summarize("CS101", 85, 92, 78, 95));
        System.out.println(summarize("CS102"));
    }
}`,
          explanation: {
            ar: "تحمي الدالة نفسها من القيم الفارغة ولا تعدّل المصفوفة الأصلية للمستدعي.",
            en: "The method guards empty input and avoids mutating the caller's array order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مولّد جدول نصي باستخدام StringBuilder",
          en: "Exercise 2: CSV line builder using StringBuilder",
        },
        prompt: {
          ar: "اكتب دالة `joinClean(String[] items)` تُرجع نصًا يفصل العناصر بفاصلة `, ` بعد إزالة المسافات الزائدة وتجاهل العناصر الـ `null` أو الفارغة باستخدام `StringBuilder`.",
          en: "Write `joinClean(String[] items)` returning a comma-space separated string after trimming items and skipping `null` or blank entries using `StringBuilder`.",
        },
        requirements: {
          ar: [
            "استخدام `StringBuilder` وعدم الدمج بـ `+=` داخل الحلقة.",
            "تخطّي أي عنصر `null` أو فارغ (`isBlank()`).",
            "عدم ترك فاصلة زائدة في نهاية النص.",
          ],
          en: [
            "Use `StringBuilder` instead of `+=` inside the loop.",
            "Skip `null` or blank entries (`isBlank()`).",
            "Avoid leaving a trailing comma.",
          ],
        },
        hint: {
          ar: "أضف الفاصلة فقط إذا كان `sb.length() > 0` قبل إضافة العنصر التالي.",
          en: "Append `\", \"` only when `sb.length() > 0` before appending the next item.",
        },
        solution: {
          language: "java",
          code: `public class CleanJoiner {
    static String joinClean(String[] items) {
        StringBuilder sb = new StringBuilder();
        if (items == null) return "";

        for (String item : items) {
            if (item == null || item.isBlank()) continue;
            if (sb.length() > 0) sb.append(", ");
            sb.append(item.trim());
        }
        return sb.toString();
    }

    public static void main(String[] args) {
        String[] raw = {"  Ali ", null, "   ", "Mona", "  Omar"};
        System.out.println(joinClean(raw));
    }
}`,
          explanation: {
            ar: "شرط `sb.length() > 0` يمنع أي فاصلة زائدة في البداية أو النهاية بأداء خطي ممتاز.",
            en: "Checking `sb.length() > 0` prevents leading or trailing separators cleanly in linear time.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تمرّر Java جميع المعاملات بالقيمة؛ للبدائيات تُنسخ القيمة وللكائنات/المصفوفات تُنسخ قيمة المرجع.",
      "يتيح `varargs` عددًا مرنًا من المعاملات ويجب أن يكون الأخير في توقيع الدالة.",
      "استخدم `Arrays.toString` و`Arrays.copyOf` و`Arrays.equals` عند العمل مع المصفوفات.",
      "كائن `String` غير قابل للتغيير؛ استخدم `StringBuilder` في الحلقات، ولا تدمج مدخلات المستخدم داخل استعلامات SQL.",
    ],
    takeawaysEn: [
      "Java passes everything by value: primitives copy the value, references copy the reference address.",
      "Varargs accept flexible argument counts and must be the final parameter in a signature.",
      "Use `Arrays.toString`, `Arrays.copyOf`, and `Arrays.equals` when inspecting, cloning, or comparing arrays.",
      "`String` is immutable; use `StringBuilder` inside loops and never concatenate untrusted input into SQL queries.",
    ],
    glossary: [
      {
        term: "Pass-by-Value",
        definition: {
          ar: "تمرير نسخة من قيمة المتغير (سواء كانت قيمة بدائية أو قيمة مرجع) إلى الدالة المستدعاة.",
          en: "Passing a copy of the argument's value (either a primitive value or a reference address) into a method.",
        },
      },
      {
        term: "Immutability",
        definition: {
          ar: "خاصية تعني عدم إمكانية تغيير حالة الكائن بعد إنشائه، كما في `String`.",
          en: "Property of an object whose state cannot be modified after construction, as with `String`.",
        },
      },
      {
        term: "String Pool",
        definition: {
          ar: "مخزن داخلي داخل الذاكرة يعيد استخدام النصوص الثابتة المتطابقة لتوفير الذاكرة.",
          en: "Internal JVM memory area that reuses identical string literals to save heap space.",
        },
      },
      {
        term: "Varargs",
        definition: {
          ar: "معامل مرن بصيغة `Type... name` يسمح بتمرير صفر أو أكثر من القيم كآخر معامل للدالة.",
          en: "Flexible `Type... name` trailing parameter allowing callers to pass zero or more arguments.",
        },
      },
    ],
    code: `import java.util.Arrays;

public class MethodsArraysStringsDemo {
    static int sumAll(int... nums) {
        int total = 0;
        for (int n : nums) total += n;
        return total;
    }

    public static void main(String[] args) {
        int[] marks = {90, 75, 88};
        int[] sorted = Arrays.copyOf(marks, marks.length);
        Arrays.sort(sorted);

        StringBuilder report = new StringBuilder();
        report.append("Sorted marks: ").append(Arrays.toString(sorted));

        String card = """
                --- Summary ---
                %s
                Total: %d
                """.formatted(report, sumAll(sorted));

        System.out.print(card);
    }
}`,
    quiz: [
      {
        questionAr: "ما آلية تمرير المعاملات إلى الدوال في Java؟",
        questionEn: "How does Java pass arguments to methods?",
        optionsAr: [
          "بالقيمة للبدائيات وبالمرجع الخالص للكائنات.",
          "بالقيمة دائمًا (تُنسخ القيمة البدائية أو قيمة المرجع).",
          "بالمرجع دائمًا لجميع الأنواع.",
          "حسب وجود الكلمة `var`.",
        ],
        optionsEn: [
          "By value for primitives and pure pass-by-reference for objects.",
          "Always pass-by-value (copying either the primitive value or the reference address).",
          "Always pass-by-reference for every type.",
          "Depending on whether `var` is used.",
        ],
        answer: 1,
        explanationAr: "تمرّر Java دائمًا نسخة من القيمة؛ وإعادة إسناد معامل كائن داخل الدالة لا تغيّر مرجع المستدعي.",
        explanationEn: "Java is strictly pass-by-value; reassigning an object parameter inside a method never updates the caller's variable.",
      },
      {
        questionAr: "أين يجب وضع معامل `varargs` في قائمة معاملات الدالة؟",
        questionEn: "Where must a `varargs` parameter appear in a method's parameter list?",
        optionsAr: [
          "في البداية دائمًا.",
          "في أي موضع داخل القائمة.",
          "في نهاية القائمة كآخر معامل.",
          "لا يُسمح به مع معاملات أخرى.",
        ],
        optionsEn: [
          "Always first.",
          "Anywhere in the list.",
          "Last, as the final parameter.",
          "It cannot coexist with other parameters.",
        ],
        answer: 2,
        explanationAr: "يشترط مترجم Java أن يكون `varargs` هو المعامل الأخير حتى لا يحدث غموض أثناء تمرير القيم.",
        explanationEn: "The compiler requires `varargs` to be the final parameter to keep call-site binding unambiguous.",
      },
      {
        questionAr: "لماذا يُفضَّل `StringBuilder` على `+=` عند تجميع نص داخل حلقة طويلة؟",
        questionEn: "Why is `StringBuilder` preferred over `+=` when assembling text inside a long loop?",
        optionsAr: [
          "لأن `String` غير قابل للتغيير فيُنشئ كائنًا جديدًا في كل دورة.",
          "لأن `StringBuilder` يتصل بقاعدة البيانات مباشرةً.",
          "لأن `+=` لا يعمل مع النصوص العربية.",
          "لأن `StringBuilder` يُترجم إلى bytecode أصغر.",
        ],
        optionsEn: [
          "Because `String` is immutable, allocating a new object on every iteration.",
          "Because `StringBuilder` connects directly to the database.",
          "Because `+=` fails on Arabic text.",
          "Because `StringBuilder` produces smaller bytecode.",
        ],
        answer: 0,
        explanationAr: "يُجري `StringBuilder` التعديلات داخل مخزن داخلي قابل للتغيير، فيتفادى تخصيص ونسخ مئات النصوص المؤقتة.",
        explanationEn: "`StringBuilder` appends in place inside a mutable buffer, avoiding repeated string allocations and copies.",
      },
      {
        questionAr: "أي دالة تُرجع مقارنة صحيحة لمحتوى مصفوفتين `int[] a` و`int[] b`؟",
        questionEn: "Which call correctly compares the contents of two `int[]` arrays `a` and `b`?",
        optionsAr: [
          "`a == b`",
          "`Arrays.equals(a, b)`",
          "`a.toString().equals(b)`",
          "`a.length == b.length`",
        ],
        optionsEn: [
          "`a == b`",
          "`Arrays.equals(a, b)`",
          "`a.toString().equals(b)`",
          "`a.length == b.length`",
        ],
        answer: 1,
        explanationAr: "تقارن `Arrays.equals(a, b)` الطول وكل عنصر على حدة، بينما يقارن `==` عناوين المرجعين فقط.",
        explanationEn: "`Arrays.equals(a, b)` compares lengths and elements pairwise, whereas `==` compares reference addresses.",
      },
    ],
  },
];
