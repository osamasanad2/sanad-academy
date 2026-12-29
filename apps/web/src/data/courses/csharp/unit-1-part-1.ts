import type { CourseLesson } from "@/data/course-types";

export const csharpUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "csharp-mental-model-dotnet",
    titleAr:
      "البداية الجامعية في C#: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in C#: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. مدخل دورة `C#` في مجال اللغات (`Languages Domain`)، لغة المسارات التي تبني منتجات كاملة فوق منصة `.NET`: تطبيقات المؤسسات والخلفية (`Enterprise` و`Backend`) بـ`ASP.NET Core`، وتطبيقات سطح المكتب والهاتف، والألعاب بمحرك `Unity` حيث `C#` لغته الأولى. من جاء من `Java` سيجد عقدًا مألوفًا — آلة افتراضية وجمع قمامة وأنواعًا صارمة — لكن بفروق جوهرية سنقارنها بصدق: أنواع قيمة حقيقية (`Value Types`) لا صناديق مخفية، وخصائص وأحداث وتفويضات في قلب اللغة، ومنصة واحدة مفتوحة المصدر تعمل على لينكس وويندوز و`macOS`. نبني هنا النموذج الذهني الذي يفسّر كل ما يأتي: كيف يتحول كودك إلى لغة وسيطة (`IL`) ثم إلى شيفرة آلة عبر `JIT` أو `AOT`، وكيف يدير جامع القمامة (`GC`) الذاكرة بأجياله، ولماذا الفرق بين نوع القيمة ونوع المرجع هو أهم قرار تصميم يومي في `C#`.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. The entry to the C# course in the languages domain, serving the paths that build complete products on the .NET platform: enterprise and backend applications with ASP.NET Core, desktop and mobile apps, and games with the Unity engine where C# is the first language. Coming from Java you will find a familiar contract—a virtual machine, garbage collection, strict types—but with essential differences we compare honestly: real value types rather than hidden boxes, properties, events, and delegates at the language core, and one open-source platform running on Linux, Windows, and macOS. Here we build the mental model that explains everything ahead: how your code becomes intermediate language (IL) then machine code via JIT or AOT, how the garbage collector (GC) manages memory in generations, and why the value-type versus reference-type distinction is the most important daily design decision in C#.",
    duration: "135 دقيقة",
    source: "https://learn.microsoft.com/en-us/dotnet/standard/clr",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: يبدأ الدرس من معنى البرمجة نفسه، ويشرح الطرفية (`Terminal`) والمتغيرات والكائنات عند أول استخدام، في مجال اللغات ومسارات `.NET` والمؤسسات والخلفية وألعاب `Unity`.",
      "جهاز تستطيع تثبيت `.NET SDK` ومحرر عليه؛ خطوات التثبيت والتحقق والبناء بأداة `dotnet` داخل الدرس خطوة بخطوة.",
      "لا حاجة لخبرة ويندوز أو `Visual Studio`؛ `.NET` الحديث مفتوح المصدر ومتعدد المنصات، وسنعمل بأدوات تعمل على أي نظام.",
    ],
    prerequisitesEn: [
      "No prior background at all: the lesson starts from what programming is and explains the terminal, variables, and objects at first use, in the languages domain serving .NET, enterprise, backend, and Unity game paths.",
      "Terminal comfort: moving between folders, running commands, and reading textual error messages; we build and run with the dotnet tool throughout the course.",
      "No Windows or Visual Studio experience needed; modern .NET is open source and cross-platform, and we use tools that run on any operating system.",
    ],
    objectivesAr: [
      "شرح مكونات منصة `.NET`: لغة `C#`، ومكتبة الأساس (`BCL`)، ووقت تشغيل اللغة المشتركة (`CLR`)، والفرق بين `.NET` الحديث وإطار `.NET Framework` القديم.",
      "تتبّع رحلة الكود من المصدر إلى لغة وسيطة (`IL`) داخل تجميعة (`Assembly`)، ثم إلى شيفرة آلة عبر الترجمة الفورية (`JIT`) أو المسبقة (`AOT`)، ومتى تختار كلًا منهما.",
      "شرح جمع القمامة (`GC`) بالأجيال (`Generations`) ولماذا تخصيص كائنات قصيرة العمر رخيص، ومتى يصبح ضغط الذاكرة مشكلة أداء حقيقية.",
      "التمييز الحاسم بين أنواع القيمة (`Value Types`) وأنواع المرجع (`Reference Types`) في النسخ والهوية والعمر، والتنبؤ بسلوك الإسناد والتمرير.",
      "مقارنة صادقة مع `Java`: ما يتشابه في العقد، وما تتفوق فيه `C#` بأنواع القيمة والخصائص والاستعلامات، وما تتفوق فيه `Java` بنظامها البيئي.",
    ],
    objectivesEn: [
      "Explain the .NET platform components: the C# language, the base class library (BCL), and the common language runtime (CLR), and the difference between modern .NET and the legacy .NET Framework.",
      "Trace code from source to intermediate language (IL) inside an assembly, then to machine code via just-in-time (JIT) or ahead-of-time (AOT) compilation, and when to choose each.",
      "Explain generational garbage collection (GC) and why allocating short-lived objects is cheap, and when memory pressure becomes a real performance problem.",
      "Make the decisive distinction between value types and reference types in copying, identity, and lifetime, and predict assignment and passing behavior.",
      "Compare honestly with Java: what is similar in the contract, where C# leads with value types, properties, and queries, and where Java leads with its ecosystem.",
    ],
    explanationAr: [
      "`.NET` ليست لغة بل **منصة**: لغة `C#` في الأعلى، ومكتبة أساس ضخمة (`Base Class Library`) فيها المجموعات والشبكات والملفات والتشفير، ووقت تشغيل (`CLR`) ينفّذ الكود ويدير الذاكرة والأمان والخيوط. حين تترجم مشروعك لا ينتج المترجم شيفرة آلة، بل لغة وسيطة (`Intermediate Language`) محفوظة في تجميعة (`Assembly`) بامتداد `.dll` مع بيانات وصفية (`Metadata`) تصف كل نوع ودالة. عند التشغيل يحوّل مترجم فوري (`JIT`) كل دالة إلى شيفرة آلة أصلية عند أول استدعاء لها، محسّنًا لمعالج جهازك بالضبط، ويخزّن الناتج في الذاكرة. البديل الحديث الترجمة المسبقة (`Native AOT`) التي تنتج ملفًا تنفيذيًا أصليًا واحدًا سريع الإقلاع بلا `JIT`، مقابل قيود على الانعكاس (`Reflection`) وتوليد الكود وقت التشغيل. هذا الفصل بين الترجمة الأولى والثانية هو ما يجعل التجميعة الواحدة تعمل على لينكس وويندوز ومعالجات مختلفة دون إعادة بناء.",
      "الذاكرة في `.NET` مدارة: الكائنات المرجعية تعيش على كومة مدارة (`Managed Heap`)، وجامع القمامة (`Garbage Collector`) يتتبع ما ما زال قابلًا للوصول من جذور (`Roots`) كالمتغيرات المحلية والثابتة، ويحرّر الباقي تلقائيًا. ذكاء الجامع في **الأجيال**: الكائنات الجديدة تولد في الجيل صفر (`Gen 0`)، وأغلبها يموت صغيرًا فيُجمع بسرعة وبتكلفة ضئيلة، ومن ينجو يترقى إلى الجيلين الأول والثاني حيث الجمع أندر وأشمل. لهذا تخصيص كائنات مؤقتة صغيرة في `C#` رخيص جدًا عكس حدس قادم من `C++`، بينما الكائنات طويلة العمر الضخمة على كومة الكائنات الكبيرة (`LOH`) هي ما يضغط الأداء فعلًا. لكن «مدارة» لا تعني «بلا مسؤولية»: الموارد غير المدارة كالملفات والمقابس تحتاج تحريرًا حتميًا بنمط `IDisposable` و`using`، وتسريب المراجع — كاش ينمو بلا حد أو حدث لا يُلغى اشتراكه — يبقي كائنات حية رغم موتها منطقيًا.",
      "أهم فرق عن `Java` و`Python` هو أن `C#` تملك **نظام أنواع مزدوجًا** صريحًا. أنواع القيمة (`struct` و`int` و`double` و`bool` و`DateTime`) تحمل قيمتها في مكانها مباشرة: الإسناد ينسخ، والمقارنة بالقيمة، ولا هوية منفصلة ولا `null` افتراضيًا. أنواع المرجع (`class` و`string` والمصفوفات) تحمل مرجعًا إلى كائن على الكومة: الإسناد يشارك الكائن نفسه، والتعديل يراه كل من يحمل المرجع، و`null` احتمال يجب التعامل معه. في `Java` كل ما عدا البدائيات مرجع، فتُحبس الإحداثيات والتواريخ والمبالغ في كائنات كومة أو تُغلّف في صناديق؛ في `C#` تصمم `struct` صغيرًا يعيش على المكدّس أو داخل كائن آخر بلا تخصيص ولا ضغط على الجامع، وهو أساس أداء مكتبات حديثة كاملة. الثمن أن عليك اختيار النوع الصحيح بوعي: `struct` كبير يُنسخ كثيرًا قد يكون أبطأ من `class`، و`struct` قابل للتعديل فخ دلالي معروف.",
      "المقارنة الصادقة مع `Java` تبدأ بالاعتراف بالتشابه: كلتاهما لغتان مدارتا الذاكرة صارمتا الأنواع، بآلة افتراضية (`CLR` مقابل `JVM`) ولغة وسيطة (`IL` مقابل `Bytecode`) وجمع قمامة ناضج ومكتبات مؤسسات ضخمة. تتفوق `C#` لغويًا في مواضع ملموسة: أنواع قيمة حقيقية مع `Span<T>` لأداء بلا تخصيص، وخصائص (`Properties`) وأحداث (`Events`) وتفويضات (`Delegates`) في صلب اللغة لا أنماطًا خارجية، و`LINQ` للاستعلام الموحد، و`async/await` وُلدت فيها وانتقلت لغيرها، ونوعية `nullable` المرجعية التي تكشف أخطاء `null` وقت الترجمة. وتتفوق `Java` في اتساع نظامها البيئي المفتوح وتنوع مكتبات البيانات الضخمة وانتشارها في أنظمة مؤسسية قديمة لا تُمس. أما `.NET` الحديث نفسه — منذ `.NET 5` توحّدت المنصة، و`.NET 8` و`.NET 9` إصدارات دعم طويل وقياسي — فهو مفتوح المصدر متعدد المنصات، وانتهى زمن ارتباطه بويندوز؛ من يقيّمه بذاكرة `.NET Framework` القديم يقيّم منصة لم تعد موجودة.",
    ],
    explanationEn: [
      ".NET is not a language but a **platform**: C# on top, a huge base class library (BCL) with collections, networking, files, and cryptography, and a runtime (CLR) that executes code and manages memory, safety, and threads. When you compile your project the compiler does not produce machine code, but intermediate language (IL) stored in an assembly (.dll) with metadata describing every type and method. At run time a just-in-time compiler (JIT) turns each method into native machine code on its first call, optimized for exactly your CPU, and caches the result in memory. The modern alternative is ahead-of-time compilation (Native AOT), producing a single fast-starting native executable with no JIT, at the cost of restrictions on reflection and runtime code generation. This split between the first and second compilation is what lets one assembly run on Linux, Windows, and different CPUs without rebuilding.",
      "Memory in .NET is managed: reference objects live on a managed heap, and the garbage collector (GC) tracks what is still reachable from roots such as local and static variables, freeing the rest automatically. The collector's intelligence is **generations**: new objects are born in generation 0, most die young and are collected quickly and cheaply, and survivors are promoted to generations 1 and 2 where collection is rarer and broader. That is why allocating small temporary objects in C# is very cheap, contrary to C++ intuition, while huge long-lived objects on the heap الكائنات الكبيرة (LOH) are what actually pressure performance. But 'managed' does not mean 'no responsibility': unmanaged resources such as files and sockets need deterministic release via IDisposable and using, and reference leaks—a cache growing without bound or an event subscription never removed—keep objects alive despite being logically dead.",
      "The most important difference from Java and Python is that C# has an explicit **dual type system**. Value types (struct, int, double, bool, DateTime) carry their value directly in place: assignment copies, comparison is by value, and there is no separate identity and no null by default. Reference types (class, string, arrays) carry a reference to an object on the heap: assignment shares the same object, mutation is seen by everyone holding the reference, and null is a possibility to handle. In Java everything except primitives is a reference, so coordinates, dates, and amounts are trapped in heap objects or boxed; in C# you design a small struct living on the stack or inside another object with no allocation and no GC pressure, the foundation of entire modern high-performance libraries. The price is choosing the right kind deliberately: a large struct copied often can be slower than a class, and a mutable struct is a well-known semantic trap.",
      "An honest comparison with Java starts by admitting the similarity: both are managed-memory, strictly typed languages with a virtual machine (CLR vs JVM), intermediate language (IL vs bytecode), mature garbage collection, and huge enterprise libraries. C# leads linguistically in concrete places: real value types with Span<T> for allocation-free performance, properties, events, and delegates at the language core rather than external patterns, LINQ for unified querying, async/await born here and adopted elsewhere, and nullable reference types catching null errors at compile time. Java leads in the breadth of its open ecosystem, the variety of big-data libraries, and its presence in untouchable legacy enterprise systems. Modern .NET itself—unified since .NET 5, with .NET 8 and .NET 9 as long-term and standard support releases—is open source and cross-platform, and its Windows-bound era is over; judging it by memories of the old .NET Framework means judging a platform that no longer exists.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل C#",
          en: "University start 1: what programming is, before C#",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (C# هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (C# here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت C# والمحرر خطوة بخطوة",
          en: "University start 2: install C# and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت .NET SDK من dotnet.microsoft.com ثم تحقق بـ dotnet --version. أنشئ مشروعًا بـ dotnet new console -n Hello ثم ادخل المجلد. ثبّت VS Code مع إضافة C# Dev Kit أو Visual Studio.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install the .NET SDK from dotnet.microsoft.com and check dotnet --version. Create a project with dotnet new console -n Hello. Install VS Code with C# Dev Kit or Visual Studio.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في C#",
          en: "University start 3: your first Hello World in C#",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه Program.cs واكتب الكود التالي كما هو، ثم شغّله بالأمر: dotnet run. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named Program.cs, write this code exactly, then run: dotnet run. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "csharp",
          snippet: 'Console.WriteLine("Hello, World!");',
          explanation: {
            ar: "سطر واحد: Console.WriteLine تعني «اكتب سطرًا في وحدة التحكم»، والنص بين التنصيص، والفاصلة المنقوطة تنهي الجملة. C# الحديثة لا تحتاج كتابة صنف ودالة Main حول هذا السطر في البرامج الصغيرة.",
            en: "One line: Console.WriteLine prints a line, the quoted part is text, and the semicolon ends the statement. Modern C# needs no class/Main wrapper for small programs.",
          },
          expectedOutput: "Hello, World!",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 4: المتغيرات ثم أنواعها بالتفصيل",
          en: "University start 4: variables, then their types in detail",
        },
        paragraphs: {
          ar: [
            "المتغير (Variable) اسم نعطيه لقيمة مخزّنة في الذاكرة حتى نستخدمها لاحقًا، مثل بطاقة على صندوق. نختار اسمًا واضحًا يصف المحتوى (age أوضح من x)، وبلا مسافات، وغالبًا بحروف إنجليزية. علامة = في أغلب اللغات تعني «خزّن القيمة في المتغير» لا «يساوي» كما في الرياضيات.",
            "أنواع C# الأساسية: string للنص، int للعدد الصحيح، double للعشري، bool للمنطقي، وchar لحرف واحد. النوع يُكتب قبل الاسم، ويمكن استخدام var ليستنتج المترجم النوع من القيمة.",
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core C# types: string, int, double, bool, and char. The type precedes the name, or var lets the compiler infer it.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "csharp",
          snippet:
            'string name = "سارة";\nint age = 20;\nbool isStudent = true;\nConsole.WriteLine($"{name} {age} {isStudent}");',
          explanation: {
            ar: "شرح سطرًا سطرًا: النوع ثم الاسم ثم = ثم القيمة. string نص بحرف صغير، int عدد صحيح، bool منطقي. علامة $ قبل النص تعني أن ما داخل {} يُستبدل بقيمة المتغير.",
            en: "Type, name, equals, value. string is text, int a whole number, bool true/false, and $ before a string inserts variable values inside {}.",
          },
          expectedOutput: "سارة 20 true",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 5: خريطة الترتيب بعد ذلك",
          en: "University start 5: the order from here",
        },
        paragraphs: {
          ar: [
            "بعد المتغيرات والأنواع يأتي الترتيب الجامعي الكامل: الشروط (Conditions) لاتخاذ القرارات، ثم الحلقات (Loops) للتكرار، ثم الدوال (Functions) لتغليف الخطوات المتكررة، ثم هياكل البيانات (Data Structures) لتنظيم مجموعات القيم كالقوائم والقواميس، ثم معالجة الأخطاء (Error Handling) للتعامل الآمن مع ما يفشل بدل انهيار البرنامج، ثم الملفات والوحدات والمكتبات، ثم البرمجة كائنية التوجه (OOP)، ثم الموضوعات المتقدمة والتفاصيل الداخلية أخيرًا. ستجدها في دروس هذا الكورس بهذا الترتيب المنطقي.",
            "الموضوعات المتقدمة مثل البرمجة كائنية التوجه (OOP) والتفاصيل الداخلية للغة تأتي لاحقًا بعد إتقان الأساسيات، لأنها تُبنى عليها. إذا واجهت مصطلحًا صعبًا في بقية هذا الدرس فارجع إليه بعد الدروس الأساسية؛ لن يفوتك شيء.",
          ],
          en: [
            "After variables and types comes the usual university order: conditions for decisions, loops for repetition, then functions to package repeated steps under one reusable name. The next lessons in this unit follow that order.",
            "Advanced topics such as OOP and language internals come later, built on these basics. If a term later in this lesson feels hard, return to it after the basic lessons; nothing will be lost.",
          ],
        },
      },
      {
        title: {
          ar: "لماذا C# ومتى تستخدمها؟ التاريخ ونقاط القوة والضعف والمنافسون",
          en: "Why C# and when to use it: history, strengths, weaknesses, and competitors",
        },
        paragraphs: {
          ar: [
            "ظهرت C# عام 2000 من Microsoft بقيادة المصمم Anders Hejlsberg، لتكون لغة منصة .NET الحديثة: آمنة الأنواع، كائنية التوجه، وتجمع إنتاجية اللغات المدارة مع أداء قريب من الأنظمة. بدأت مرتبطة بويندوز، لكن .NET الحديث اليوم مفتوح المصدر ويعمل على Linux وmacOS وWindows، وهذا الكورس يبني على ذلك لا على .NET Framework القديم.",
            "اختر C# عندما تريد منتجًا كاملًا بلغة واحدة: خوادم وخدمات مؤسسات بـ ASP.NET Core، وألعاب بمحرك Unity حيث C# لغته الأولى، وتطبيقات سطح مكتب وهاتف عبر .NET MAUI، وأدوات وخدمات سحابية على Azure وغيرها. نقاط قوتها: أنواع قيمة حقيقية وأداء عالٍ، وLINQ لاستعلام البيانات، وasync/await الناضجة، وأنواع قابلة للخلوّ تكشف أخطاء null مبكرًا، ومحرر وأدوات ممتازة وحزم NuGet ضخمة.",
            "لا تخترها لكل شيء بصدق: لا تعمل أصلًا داخل متصفح الويب (هناك JavaScript وTypeScript، وBlazor خيار .NET خاص)، ومكتبات تعلم الآلة وتحليل البيانات أغنى في Python، وتطبيقات iOS وAndroid الأصلية أولًا بـ Swift وKotlin رغم وجود MAUI، والأنظمة القريبة جدًا من العتاد أنسب لها C أو Rust. منافسوها الأقرب: Java في المؤسسات، وGo للخدمات السحابية البسيطة، وKotlin في Android. قاعدة القرار: منتج مؤسسي أو لعبة Unity أو فريق .NET؟ C# مرشح قوي. سكربت بيانات سريع أو واجهة متصفح؟ ابدأ بغيرها.",
          ],
          en: [
            "C# appeared in 2000 from Microsoft, led by designer Anders Hejlsberg, as the modern .NET platform language: type-safe, object-oriented, combining managed-language productivity with near-systems performance. It began tied to Windows, but modern .NET today is open source and runs on Linux, macOS, and Windows, and this course builds on that, not on the legacy .NET Framework.",
            "Choose C# when you want a complete product in one language: enterprise servers and services with ASP.NET Core, games with the Unity engine where C# is the first language, desktop and mobile apps via .NET MAUI, and tools and cloud services on Azure and elsewhere. Its strengths: real value types and high performance, LINQ for data querying, mature async/await, nullable types catching null errors early, excellent tooling, and the huge NuGet package ecosystem.",
            "Honestly, do not choose it for everything: it does not run natively inside the web browser (that is JavaScript and TypeScript, with Blazor as a special .NET option), machine-learning and data-analysis libraries are richer in Python, native iOS and Android apps start with Swift and Kotlin despite MAUI, and hardware-close systems suit C or Rust better. Its closest competitors: Java in the enterprise, Go for simple cloud services, and Kotlin on Android. Decision rule: an enterprise product, a Unity game, or a .NET team? C# is a strong candidate. A quick data script or a browser interface? Start elsewhere.",
          ],
        },
        table: {
          title: {
            ar: "قرار سريع: C# أم بديلها؟",
            en: "Quick decision: C# or an alternative?",
          },
          headers: {
            ar: ["هدفك", "الاختيار الأقرب", "لماذا باختصار"],
            en: ["Your goal", "Closest choice", "Why, briefly"],
          },
          rows: [
            { cellsAr: ["خدمة مؤسسية أو لعبة Unity", "C# مع .NET", "منصة واحدة وأدوات ومكتبات ناضجة"], cellsEn: ["Enterprise service or Unity game", "C# with .NET", "One platform, mature tools and libraries"] },
            { cellsAr: ["تحليل بيانات وتعلم آلة", "Python", "مكتبات بيانات وذكاء اصطناعي أغنى"], cellsEn: ["Data analysis and machine learning", "Python", "Richer data and AI libraries"] },
            { cellsAr: ["واجهة تعمل في المتصفح", "TypeScript", "لغة المتصفح مع أنواع صارمة"], cellsEn: ["Interface running in the browser", "TypeScript", "The browser language with strict types"] },
            { cellsAr: ["تطبيق هاتف أصلي أولًا", "Swift / Kotlin", "أدوات ومكتبات النظام الأصلية"], cellsEn: ["Native-first mobile app", "Swift / Kotlin", "Native platform tools and libraries"] },
          ],
        },
      },
      {
        title: {
          ar: "قيمة مقابل مرجع بيدك: النسخ والمشاركة والهوية",
          en: "Value vs reference in your hands: copying, sharing, and identity",
        },
        paragraphs: {
          ar: [
            "جرّب الفرق بنفسك: عرّف `struct Point` و`class Person`، ثم انسخ كلًا منهما إلى متغير ثانٍ وعدّل النسخة. نقطة القيمة لا يتأثر أصلها لأن الإسناد نسخ البيانات نفسها، بينما شخص المرجع يتغير أصله لأن المتغيرين يحملان مرجعين إلى الكائن الواحد على الكومة. هذه ليست تفصيلة أكاديمية: تمرير `struct` إلى دالة ينسخه، وتمرير `class` يشاركه، ووضعهما في قائمة يختلف تخصيصًا وسلوكًا. قاعدة التصميم العملية: البيانات الصغيرة المعرّفة بقيمتها — إحداثيات، مبلغ، فترة زمنية — مرشحة لـ`struct` غير قابل للتعديل (`readonly struct`)، والكيانات ذات الهوية والعمر والسلوك — مستخدم، طلب، جلسة — مكانها `class`.",
            "والمقارنة تكشف الفرق نفسه: `==` على أنواع القيمة يقارن المحتوى افتراضيًا في `record struct` أو بما تعرّفه، بينما على المراجع يقارن الهوية ما لم يُعاد تعريفه، و`string` استثناء شهير يقارن المحتوى رغم أنه مرجع. أما `null` فلا يسكن نوع قيمة إلا بصيغة `int?` الصريحة (`Nullable<T>`)، بينما مرجع قد يكون `null` رغم إعلان نوعه، ولهذا جاءت أنواع المرجع القابلة للعدم (`Nullable Reference Types`) لتجعل المترجم يطالبك بالتعامل مع الاحتمال. في المثال التالي ترى النسخ والمشاركة والمقارنة في خرج واحد، وهو النموذج الذي ستتنبأ به في كل درس لاحق.",
          ],
          en: [
            "Try the difference yourself: define a struct Point and a class Person, copy each into a second variable, and mutate the copy. The value point's original is unaffected because assignment copied the data itself, while the reference person's original changes because both variables hold references to the one heap object. This is not an academic detail: passing a struct to a method copies it, passing a class shares it, and placing them in a list differs in allocation and behavior. The practical design rule: small data defined by its value—coordinates, an amount, a time span—are candidates for an immutable readonly struct, while entities with identity, lifetime, and behavior—user, order, session—belong in a class.",
            "Comparison reveals the same split: == on value types compares content by default in a record struct or as you define it, while on references it compares identity unless redefined, with string the famous exception comparing content despite being a reference. Null cannot inhabit a value type except via the explicit int? form (Nullable<T>), while a reference may be null despite its declared type, which is why nullable reference types arrived to make the compiler demand you handle the possibility. In the example below you see copying, sharing, and comparison in one output—the model you will predict with in every later lesson.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var a = new Point(3, 4);
var b = a;            // نسخ قيمة: بيانات مستقلة
b = b with { X = 99 };
Console.WriteLine($"a={a} b={b} equal={a == b}");

var p1 = new Person("Sara");
var p2 = p1;          // نسخ مرجع: نفس كائن الـheap
p2.Name = "Sara Ahmed";
Console.WriteLine($"p1={p1.Name} sameObject={ReferenceEquals(p1, p2)}");

int? maybe = null;    // نوع قيمة جُعل قابلًا للـnull صراحة
Console.WriteLine($"maybe has value: {maybe.HasValue}");

readonly record struct Point(int X, int Y);
class Person(string name) { public string Name { get; set; } = name; }`,
          explanation: {
            ar: "نسخ القيمة مستقل فلا يتأثر الأصل، ونسخ المرجع يشارك الكائن فيراه الطرفان، و`int?` يجعل غياب القيمة حالة صريحة في النوع نفسه.",
            en: "A نسخ قيمة is independent so the original is unaffected, a reference copy shares the object so both sides see mutation, and int? makes absence of value an explicit state in the type itself.",
          },
          expectedOutput:
            "a=Point { X = 3, Y = 4 } b=Point { X = 99, Y = 4 } equal=False, then p1=Sara Ahmed sameObject=True, then maybe has value: False.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `struct` ليست «`class` أسرع» بل دلالة مختلفة",
            en: "Note: a struct is not a 'faster class' but different semantics",
          },
          body: {
            ar: "اختر `struct` لدلالة القيمة أولًا — بيانات صغيرة تُعرَّف بمحتواها وتُنسخ بأمان — وسيأتي الأداء تبعًا. `struct` كبير أو قابل للتعديل أو ذو هوية سيعاقبك نسخًا وارتباكًا مهما بدا سريعًا في قياس صغير.",
            en: "Choose a struct for value semantics first—small data defined by content and safely copied—and performance follows. A large, mutable, or identity-bearing struct will punish you with copies and confusion however fast it looks in a micro-benchmark.",
          },
        },
      },
      {
        title: {
          ar: "رحلة الكود والذاكرة: من المصدر إلى `IL` إلى الآلة، ومن التخصيص إلى الجمع",
          en: "The code and memory journey: source to IL to machine, allocation to collection",
        },
        paragraphs: {
          ar: [
            "حين تبني مشروعًا يترجم مترجم `C#` مصدرك إلى `IL` وبيانات وصفية داخل `.dll`، دون أي شيفرة معالج محدد. عند التشغيل يحمّل `CLR` التجميعة، ويتحقق من سلامة الأنواع، ويترجم `JIT` كل دالة عند أول استدعاء إلى شيفرة آلة محسّنة لمعالجك، فتدفع كلفة ترجمة صغيرة مرة واحدة مقابل تحسينات تعرف بيئة التشغيل الفعلية. الترجمة الطبقية (`Tiered Compilation`) تسرّع الإقلاع بترجمة سريعة أولى ثم إعادة ترجمة الدوال الساخنة بتحسين كامل. وحين يكون الإقلاع الفوري أو ملف تنفيذي واحد هو الأولوية — أدوات سطر أوامر، حاويات صغيرة — تختار `Native AOT` فتترجم كل شيء مسبقًا وتستغني عن `JIT`، مقابل التخلي عن توليد كود وقت التشغيل وتقييد الانعكاس. القرار قرار نشر لا قرار لغة، والكود نفسه يصلح للاثنين غالبًا.",
            "وفي الذاكرة، التخصيص على الكومة المدارة سريع بصورة مفاجئة: مؤشر يتحرك في كتلة متصلة، بلا بحث عن فراغات كما في مخصصات `C`. الكائنات الجديدة في الجيل صفر، وجمعه رخيص ومتكرر، ومن ينجو يترقى. مشكلتك الحقيقية ليست التخصيص بل **البقاء**: كائنات تعيش طويلًا تترقى للجيل الثاني حيث الجمع شامل ومكلف، وكائنات ضخمة فوق 85 كيلوبايت تذهب لكومة الكائنات الكبيرة التي تُجمع نادرًا وتتجزأ. لهذا أداء `.NET` الحديث فن تقليل التخصيصات طويلة العمر لا تجنب كل تخصيص: `Span<T>` و`ArrayPool<T>` وتجميع المخازن المؤقتة أدوات ستقابلها في وحدات الأداء. الجدول التالي يلخص قرارات الرحلة والذاكرة اليومية.",
          ],
          en: [
            "When you build a project, the C# compiler translates your source to IL and metadata inside a .dll, with no processor-specific code. At run time the CLR loads the assembly, verifies type safety, and the JIT compiles each method on first call into machine code optimized for your CPU, so you pay a small one-time compilation cost for optimizations that know the actual runtime environment. Tiered compilation speeds startup with a quick first pass, then recompiles hot methods with full optimization. When instant startup or a single executable is the priority—command-line tools, small containers—you choose Native AOT, compiling everything ahead and dropping the JIT, in exchange for giving up runtime code generation and restricting reflection. It is a deployment decision, not a language decision, and the same code usually serves both.",
            "In memory, allocation on the managed heap is surprisingly fast: a pointer bumps through a contiguous block, with no free-list searching as in C allocators. New objects sit in generation 0, whose collection is cheap and frequent, and survivors are promoted. Your real problem is not allocation but **survival**: long-lived objects promote to generation 2 where collection is broad and costly, and huge objects over 85 KB go to the heap الكائنات الكبيرة, collected rarely and prone to fragmentation. So modern .NET performance is the art of reducing long-lived allocations, not avoiding every allocation: Span<T>, ArrayPool<T>, and buffer pooling are tools you will meet in performance units. The table below summarizes daily journey and memory decisions.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// التخصيص رخيص؛ البقاء هو ما يكلّف.
var names = new List<string>();
for (int i = 0; i < 100_000; i++)
{
    var temp = $"item-{i}";          // قصير العمر: يموت في Gen 0
    if (i % 25_000 == 0) names.Add(temp); // الناجون يُرقَّون
}
Console.WriteLine($"kept={names.Count} first={names[0]}");
Console.WriteLine($"Gen0 collections so far: {GC.CollectionCount(0)}");
Console.WriteLine($"Total managed memory: {GC.GetTotalMemory(false) / 1024} KB");`,
          explanation: {
            ar: "مئة ألف سلسلة مؤقتة تولد وتموت في الجيل صفر بتكلفة ضئيلة، والقليل الناجي وحده يترقى؛ هكذا يعمل جمع الأجيال لصالحك إن لم تُبقِ كل شيء حيًا.",
            en: "A hundred thousand temporary strings are born and die in generation 0 at tiny cost, and only the few survivors are promoted; generational collection works for you if you do not keep everything alive.",
          },
          expectedOutput:
            "kept=4 first=item-0, then a small Gen0 collection count, then total managed memory in KB (exact numbers vary by machine).",
        },
        table: {
          title: {
            ar: "جدول قرار: نموذج التنفيذ وموضع البيانات",
            en: "Decision table: execution model and data placement",
          },
          headers: {
            ar: ["الموقف", "الآلية", "ماذا يعني فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Mechanism",
              "What it really means",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "تطبيق خادم طويل العمر",
                "`JIT` مع ترجمة طبقية",
                "تحسين كامل للدوال الساخنة بعد إحماء قصير",
                "الاختيار الافتراضي؛ لا تفعل شيئًا خاصًا",
              ],
              cellsEn: [
                "Long-lived server application",
                "JIT with tiered compilation",
                "Full optimization of hot methods after brief إحماء",
                "The default choice; do nothing special",
              ],
            },
            {
              cellsAr: [
                "أداة سطر أوامر أو حاوية صغيرة",
                "`Native AOT`",
                "ملف أصلي واحد وإقلاع فوري بلا `JIT`",
                "اختره عند أولوية الإقلاع والحجم، واختبر قيود الانعكاس",
              ],
              cellsEn: [
                "Command-line tool or small container",
                "Native AOT",
                "One native file and instant startup without JIT",
                "Choose it when startup and size lead, and test reflection limits",
              ],
            },
            {
              cellsAr: [
                "بيانات صغيرة معرّفة بقيمتها",
                "`readonly struct`",
                "تعيش في مكانها بلا تخصيص كومة ولا ضغط جامع",
                "إحداثيات ومبالغ وفترات؛ اجعلها غير قابلة للتعديل",
              ],
              cellsEn: [
                "Small data defined by its value",
                "readonly struct",
                "Lives in place with no heap allocation or GC pressure",
                "Coordinates, amounts, spans; make them immutable",
              ],
            },
            {
              cellsAr: [
                "كيان بهوية وعمر وسلوك",
                "`class` على الكومة المدارة",
                "مشاركة بالمرجع وعمر يديره الجامع بالأجيال",
                "مستخدم وطلب وجلسة؛ انتبه لتسريب المراجع",
              ],
              cellsEn: [
                "Entity with identity, lifetime, behavior",
                "class on the managed heap",
                "Shared by reference, lifetime managed generationally",
                "User, order, session; watch for reference leaks",
              ],
            },
            {
              cellsAr: [
                "مخزن مؤقت ضخم متكرر الاستخدام",
                "تجميع (`Pooling`) و`Span<T>`",
                "تجنّب كومة الكائنات الكبيرة وتجزئتها",
                "استأجر من `ArrayPool<T>` وأعد، لا تخصص كل مرة",
              ],
              cellsEn: [
                "Huge repeatedly used buffer",
                "Pooling and Span<T>",
                "Avoids the heap الكائنات الكبيرة and its fragmentation",
                "Rent from ArrayPool<T> and return; do not allocate each time",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: جامع القمامة لا يحرّر الموارد غير المدارة",
            en: "Warning: the garbage collector does not release unmanaged resources",
          },
          body: {
            ar: "الملفات والمقابس واتصالات قواعد البيانات موارد نظام تشغيل نادرة؛ انتظار الجامع ليحررها وصفة لنفاد المقابض. كل نوع يطبّق `IDisposable` يجب أن يُستخدم داخل `using` ليُحرَّر حتميًا عند خروج النطاق، لا عند مزاج الجامع.",
            en: "Files, sockets, and database connections are scarce operating-system resources; waiting for the GC to release them is a recipe for handle exhaustion. Every IDisposable type belongs inside a using so it is released deterministically at scope exit, not at the collector's leisure.",
          },
        },
      },
      {
        title: {
          ar: "مقارنة صادقة مع `Java`: أين تتشابه المنصتان وأين تفترقان؟",
          en: "An honest Java comparison: where the platforms converge and diverge",
        },
        paragraphs: {
          ar: [
            "قادم من `Java` ستشعر بألفة فورية: أصناف وواجهات واستثناءات ومجموعات عامة (`Generics`) وآلة افتراضية تدير الذاكرة. لكن الفروق تصميمية عميقة: في `C#` الخصائص (`Properties`) بناء لغوي فتكتب `person.Name` وتتحكم بالوصول دون أساليب `get/set` صريحة، والأحداث والتفويضات تجعل نمط المراقب جزءًا من اللغة، و`LINQ` يوحد الاستعلام على المجموعات وقواعد البيانات بصياغة واحدة، وأنواع القيمة تلغي التغليف (`Boxing`) الذي تدفعه `Java` مع `Integer` وأمثاله. حتى العموميات تختلف: عموميات `.NET` حقيقية وقت التشغيل (`Reified`) تعرف نوعها الفعلي، بينما محو الأنواع (`Type Erasure`) في `Java` يفقدها. هذه ليست زخارف؛ كل واحدة تغيّر شكل واجهاتك البرمجية اليومية.",
            "وفي المقابل، صدق المقارنة يقتضي ذكر ما تتفوق فيه `Java`: نظام بيئي مفتوح أقدم وأوسع في البيانات الضخمة والبث، وتنوع آلات افتراضية ومكتبات، وانتشار مؤسسي يجعل وظائفها وخبراتها متوفرة في كل سوق. أما `.NET` فتكاملها مع أدوات مايكروسوفت — `Azure` و`SQL Server` و`Visual Studio` — قوة إن كنت داخل ذلك النظام، وقيدًا إن لم تكن. ومسار الألعاب يقلب المقارنة تمامًا: `Unity` يجعل `C#` لغة صناعة كاملة لا منافس لـ`Java` فيها عمليًا. الخلاصة المهنية: لا توجد منصة «أفضل» مطلقًا، بل ملاءمة لمسارك؛ وهذا الكورس يبنيك لمسارات `.NET` والمؤسسات و`Unity` بوعي كامل بالبدائل.",
          ],
          en: [
            "Coming from Java you will feel immediate familiarity: classes, interfaces, exceptions, generics, and a virtual machine managing memory. But the differences are deep design choices: in C# properties are a language construct, so you write person.Name and control access without explicit get/set methods; events and delegates make the observer pattern part of the language; LINQ unifies querying collections and databases in one syntax; and value types eliminate the boxing Java pays with Integer and kin. Even generics differ: .NET generics are reified at runtime and know their actual type, while Java type erasure loses it. These are not decorations; each one changes the shape of your daily APIs.",
            "Honesty also requires naming where Java leads: an older, broader open ecosystem in big data and streaming, a variety of virtual machines and libraries, and enterprise penetration making its jobs and expertise available in every market. .NET's integration with Microsoft tools—Azure, SQL Server, Visual Studio—is a strength if you live in that ecosystem and a constraint if you do not. The games path flips the comparison entirely: Unity makes C# the language of a whole industry with no practical Java rival. The professional conclusion: no platform is absolutely 'best', only fit for your path; this course builds you for .NET, enterprise, and Unity paths with full awareness of the alternatives.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `var scores = new List<int> { 72, 95, 61, 88, 95, 40 };

// LINQ: صيغة استعلام واحدة على أي مجموعة.
var top = scores.Where(s => s >= 90).OrderByDescending(s => s).ToList();
Console.WriteLine($"top scores: {string.Join(", ", top)}");

// الخصائص والأحداث بنى لغوية، لا أنماط تصميم.
var account = new Account("Sara", 100m);
account.Deposited += amount => Console.WriteLine($"deposited {amount:C}");
account.Deposit(50m);
Console.WriteLine($"balance: {account.Balance:C}");

class Account(string owner, decimal balance)
{
    public string Owner { get; } = owner;
    public decimal Balance { get; private set; } = balance;
    public event Action<decimal>? Deposited;
    public void Deposit(decimal amount)
    {
        Balance += amount;
        Deposited?.Invoke(amount);
    }
}`,
          explanation: {
            ar: "استعلام `LINQ` وخصائص وأحداث في صلب اللغة: ثلاث سمات تغيّر شكل كودك اليومي مقارنة بأنماط خارجية في `Java` الكلاسيكية.",
            en: "LINQ queries, properties, and events at the language core: three features that change your daily code shape compared with external patterns in classic Java.",
          },
          expectedOutput:
            "top scores: 95, 95, then deposited amount formatted as currency, then balance formatted as currency (symbols depend on locale).",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ترجم المفاهيم لا الصياغة",
            en: "Tip: translate concepts, not syntax",
          },
          body: {
            ar: "إن جئت من `Java` فلا تكتب `Java` بامتداد `.cs`: استبدل أساليب الوصول بخصائص، والمستمعين بأحداث، وحلقات التصفية بـ`LINQ`، والكائنات الصغيرة بـ`struct`. من يترجم الصياغة فقط يدفع كلفة المنصة دون مكاسبها.",
            en: "If you come from Java, do not write Java with a .cs extension: replace accessor methods with properties, listeners with events, filtering loops with LINQ, and small objects with structs. Translating syntax only pays the platform's cost without its gains.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: افتراض أن كل شيء مرجع كما في `Java` و`Python`",
          en: "Pitfall: assuming everything is a reference as in Java and Python",
        },
        body: {
          ar: "إسناد `struct` ينسخه وتمريره ينسخه وتعديل النسخة لا يلمس الأصل. إن أردت مشاركة فاستخدم `class` أو مرر بـ`ref` صراحة؛ الصمت في `C#` مع أنواع القيمة يعني نسخًا كاملًا.",
          en: "Assigning a struct copies it, passing it copies it, and mutating the copy never touches the original. If you want sharing use a class or pass by ref explicitly; silence with value types in C# means a full copy.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: ترك الموارد والأسرار لجامع القمامة",
          en: "Security pitfall: leaving resources and secrets to the garbage collector",
        },
        body: {
          ar: "اتصال قاعدة بيانات أو ملف مفتوح ينتظر الجمع قد يستنفد مقابض النظام ويفتح باب حجب خدمة، وسلسلة سرية في الذاكرة تبقى قابلة للقراءة حتى يجمعها الجامع وينقلها. حرّر بـ`using` حتميًا، ولا تحتفظ بالأسرار في `string` طويل العمر؛ استخدم مخازن أسرار مخصصة وقلّل عمر النسخ الحساسة.",
          en: "A database connection or open file awaiting collection can exhaust system handles and open a denial-of-service door, and a secret string stays readable in memory until the GC collects and moves it. Release deterministically with using, and do not keep secrets in long-lived strings; use dedicated secret stores and minimize sensitive copies' lifetime.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تقييم `.NET` الحديث بذاكرة `.NET Framework` القديم",
          en: "Pitfall: judging modern .NET by memories of the old .NET Framework",
        },
        body: {
          ar: "`.NET Framework` كان ويندوزيًا مغلقًا وتوقف تطويره؛ `.NET` الحالي مفتوح المصدر يعمل على لينكس و`macOS` والحاويات ويصدر سنويًا. أي مقارنة أو قرار مهني يبنى على الصورة القديمة قرار خاطئ منذ البداية.",
          en: ".NET Framework was Windows-only, closed, and is no longer developed; current .NET is open source, runs on Linux, macOS, and containers, and ships yearly. Any comparison or career decision built on the old picture is wrong from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أثبت النسخ والمشاركة والتغليف ببرنامج واحد",
          en: "Exercise 1: prove copying, sharing, and boxing in one program",
        },
        prompt: {
          ar: "اكتب برنامجًا فيه `record struct Money` و`class Wallet`، وانسخ كلًا منهما وعدّل النسخة، ثم غلّف قيمة `Money` في `object` وفكّ تغليفها، وأثبت بالخرج استقلال القيمة ومشاركة المرجع وأن التغليف ينشئ نسخة كومة منفصلة.",
          en: "Write a program with a record struct Money and a class Wallet; copy each and mutate the copy, then box a Money value into object and unbox it, proving by output value independence, reference sharing, and that boxing creates a separate heap copy.",
        },
        requirements: {
          ar: [
            "المبلغ `readonly record struct` بعملة وقيمة `decimal`، والمحفظة `class` برصيد قابل للتعديل.",
            "عدّل نسخة المحفظة واطبع الأصل لإثبات المشاركة، وعدّل نسخة المبلغ عبر `with` لإثبات الاستقلال.",
            "غلّف المبلغ في `object` وعدّل الأصل بعده، وأثبت أن القيمة المغلفة لم تتغير لأنها نسخة كومة.",
          ],
          en: [
            "Money is a readonly record struct with currency and decimal amount; Wallet is a class with a mutable balance.",
            "Mutate the wallet copy and print the original to prove sharing; mutate the money copy via with to prove independence.",
            "Box the money into object, then change the original, proving the boxed value did not change because it is a heap copy.",
          ],
        },
        hint: {
          ar: "التغليف (`Boxing`) ينسخ القيمة إلى كائن كومة جديد؛ فك التغليف `(Money)boxed` ينسخها عودة، وأي تعديل لاحق على الأصل لا يصل إلى النسخة المغلفة.",
          en: "Boxing copies the value into a new heap object; unboxing (Money)boxed copies it back, and later changes to the original never reach the boxed copy.",
        },
        solution: {
          language: "csharp",
          code: `var price = new Money(100m, "EGP");
var discounted = price with { Amount = 80m };
Console.WriteLine($"price={price.Amount} discounted={discounted.Amount}");

var wallet = new Wallet(500m);
var alias = wallet;
alias.Balance -= 100m;
Console.WriteLine($"wallet balance after alias spend: {wallet.Balance}");

object boxed = price;                 // boxing: نسخة على الـheap
price = price with { Amount = 120m }; // الأصل يتغيّر...
Console.WriteLine($"boxed still: {((Money)boxed).Amount}"); // ...والمُغلَّف لا يتغيّر

readonly record struct Money(decimal Amount, string Currency);
class Wallet(decimal balance) { public decimal Balance { get; set; } = balance; }`,
          explanation: {
            ar: "القيمة استقلت عند النسخ وعند التغليف معًا، والمرجع شارك الكائن نفسه؛ هذا هو عقد النوعين الذي تتنبأ به في كل إسناد وتمرير لاحق.",
            en: "The value stayed independent both when copied and when boxed, while the reference shared the same object; this is the two-kind contract you predict in every later assignment and pass.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختر نموذج التنفيذ ونوع البيانات لثلاثة سيناريوهات",
          en: "Exercise 2: choose execution model and data kind for three scenarios",
        },
        prompt: {
          ar: "لديك ثلاثة منتجات: خادم `ASP.NET Core` طويل العمر، وأداة سطر أوامر توزَّع كملف واحد، ولعبة `Unity`. اكتب لكل منتج نموذج التنفيذ الأنسب (`JIT` أو `AOT` أو محرك اللعبة) مع سببين، ثم صمّم نوعي بيانات للعبة: موضع ثلاثي الأبعاد وكيان عدو، مبررًا اختيار `struct` أو `class` لكل منهما.",
          en: "You have three products: a long-lived ASP.NET Core server, a command-line tool shipped as one file, and a Unity game. For each, write the fitting execution model (JIT, AOT, or the game engine) with two reasons; then design two game data types—a 3D position and an enemy entity—justifying struct or class for each.",
        },
        requirements: {
          ar: [
            "تبرير مكتوب لكل منتج يربط النموذج بالإقلاع والأداء المستدام وقيود الانعكاس أو بيئة المحرك.",
            "الموضع `readonly struct` بثلاثة `float` مع تعليل النسخ الرخيص وغياب الهوية.",
            "العدو `class` بهوية وحالة وسلوك مع تعليل المشاركة والعمر، وذكر خطر `struct` قابل للتعديل هنا.",
          ],
          en: [
            "Written justification per product linking the model to startup, sustained performance, and reflection limits or engine environment.",
            "Position as a readonly struct of three floats, explaining cheap copying and absence of identity.",
            "Enemy as a class with identity, state, and behavior, explaining sharing and lifetime, and naming the mutable-struct danger here.",
          ],
        },
        hint: {
          ar: "اسأل عن كل نوع: هل تُعرَّف قيمته بمحتواه أم بهويته؟ وهل يحتاج عمرًا ومشاركة؟ الإجابة تحسم `struct` مقابل `class` قبل أي قياس أداء.",
          en: "Ask of each type: is it defined by content or by identity? Does it need lifetime and sharing? The answer settles struct vs class before any performance measurement.",
        },
        solution: {
          language: "csharp",
          code: `var enemy = new Enemy("goblin-1", new Vec3(1, 0, 2));

var sameEnemy = enemy;

sameEnemy.TakeDamage(30);

Console.WriteLine($"{enemy.Id} health={enemy.Health} pos={enemy.Position}");

// خادم: JIT + تجميع متدرّج (إنتاجية مستدامة، انعكاس كامل).
// أداة CLI: Native AOT (ملف واحد، بدء فوري، بلا إحماء JIT).
// لعبة Unity: بيئة تشغيل المحرك (IL2CPP AOT على أغلب المنصات؛ وC# هي اللغة).

readonly record struct Vec3(float X, float Y, float Z)
{
    public float LengthSquared => X * X + Y * Y + Z * Z;
}

class Enemy(string id, Vec3 spawn)
{
    public string Id { get; } = id;          // الهوية مهمة
    public Vec3 Position { get; set; } = spawn;
    public int Health { get; set; } = 100;   // حالة مشتركة قابلة للتعديل
    public void TakeDamage(int amount) => Health -= amount;
}`,
          explanation: {
            ar: "الموضع قيمة صغيرة تُنسخ بأمان داخل العدو، والعدو كيان بهوية يشاركه كل من يحمل مرجعه؛ وكل منتج اختار نموذج تنفيذ يناسب إقلاعه وعمره.",
            en: "Position is a small value copied safely inside the enemy, the enemy is an identity-bearing entity shared by reference holders, and each product chose an execution model fitting its startup and lifetime.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع `C#` في المسار: مجال اللغات بعد `Java` و`C++`، لمسارات `.NET` والمؤسسات والخلفية وألعاب `Unity`.",
      "`.NET` منصة لا لغة: `C#` فوق مكتبة `BCL` ووقت تشغيل `CLR`، والكود يمر بـ`IL` ثم `JIT` أو `AOT` إلى شيفرة آلة.",
      "جامع القمامة بالأجيال يجعل الكائنات قصيرة العمر رخيصة، والبقاء الطويل والكائنات الضخمة هي ضغط الأداء الحقيقي.",
      "أنواع القيمة تُنسخ وتُعرَّف بمحتواها، وأنواع المرجع تُشارك وتُعرَّف بهويتها؛ اختيار النوع أهم قرار تصميم يومي.",
      "مقارنة `Java` صادقة: عقد متشابه، وتتفوق `C#` بأنواع القيمة والخصائص والأحداث و`LINQ`، وتتفوق `Java` باتساع نظامها البيئي.",
    ],
    takeawaysEn: [
      "C# placement in the path: the languages domain after Java and C++, for .NET, enterprise, backend, and Unity game paths.",
      ".NET is a platform, not a language: C# over the BCL library and CLR runtime, with code passing through IL then JIT or AOT to machine code.",
      "Generational garbage collection makes short-lived objects cheap; long survival and huge objects are the real performance pressure.",
      "Value types copy and are defined by content; reference types share and are defined by identity; choosing the kind is the key daily design decision.",
      "An honest Java comparison: a similar contract, C# leading in value types, properties, events, and LINQ, Java leading in ecosystem breadth.",
    ],
    glossary: [
      {
        term: "CLR (Common Language Runtime)",
        definition: {
          ar: "وقت تشغيل `.NET` الذي يحمّل التجميعات ويتحقق من الأنواع ويترجم `IL` إلى شيفرة آلة ويدير الذاكرة والخيوط والأمان.",
          en: "The .NET runtime that loads assemblies, verifies types, compiles IL to machine code, and manages memory, threads, and safety.",
        },
      },
      {
        term: "IL (Intermediate Language)",
        definition: {
          ar: "لغة وسيطة مستقلة عن المعالج ينتجها مترجم `C#` داخل التجميعة، ويحوّلها `JIT` أو `AOT` إلى شيفرة آلة أصلية.",
          en: "Processor-independent intermediate language produced by the C# compiler inside the assembly, turned into native machine code by JIT or AOT.",
        },
      },
      {
        term: "Garbage Collector (GC)",
        definition: {
          ar: "مدير الذاكرة المدارة الذي يتتبع الكائنات القابلة للوصول ويحرر الباقي، منظمًا الكومة في أجيال تجعل قصير العمر رخيص الجمع.",
          en: "The managed-memory manager tracking reachable objects and freeing the rest, organizing the heap into generations that make short-lived collection cheap.",
        },
      },
      {
        term: "Value Type / Reference Type",
        definition: {
          ar: "نوع القيمة يحمل بياناته في مكانه ويُنسخ عند الإسناد، ونوع المرجع يحمل إحالة إلى كائن كومة يُشارك عند الإسناد.",
          en: "A value type carries its data in place and copies on assignment; a reference type carries a reference to a heap object shared on assignment.",
        },
      },
      {
        term: "Boxing",
        definition: {
          ar: "تحويل قيمة `struct` إلى كائن كومة عند إسنادها إلى `object` أو واجهة، بنسخة منفصلة تكلف تخصيصًا وضغط جامع.",
          en: "Converting a struct value into a heap object when assigned to object or an interface, as a separate copy costing allocation and GC pressure.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-mental-model-dotnet-demo.js
// يحاكي دلالات القيمة مقابل المرجع، وخط JIT، وGC الأجيال.

// نوع قيمة: الإسناد ينسخ البيانات.
const pointA = { x: 3, y: 4 };
const pointB = { x: pointA.x, y: pointA.y };
pointB.x = 99;
console.log("نسخ قيمة: a.x=" + pointA.x + " b.x=" + pointB.x + " (independent)");

// نوع مرجع: الإسناد يشارك كائن الـheap.
const person1 = { name: "Sara" };
const person2 = person1;
person2.name = "Sara Ahmed";
console.log("reference copy: p1.name=" + person1.name + " (shared)");

// خط التجميع: مصدر -> تجميع IL -> JIT/AOT -> كود آلة.
const pipeline = [
  ["C# source", "compiler checks types, emits IL + metadata"],
  ["Assembly .dll", "portable across OS and CPU"],
  ["JIT at runtime", "machine code for this CPU, tiered optimization"],
  ["Native AOT (alt)", "single native file, instant startup, no JIT"],
];
for (const stage of pipeline) {
  console.log(stage[0] + ": " + stage[1]);
}

// GC الأجيال: أغلب الكائنات تموت صغيرة في Gen 0.
let allocated = 0;
let survived = 0;
const kept = [];
for (let i = 0; i < 100000; i++) {
  const temp = { id: i };
  allocated++;
  if (i % 25000 === 0) { kept.push(temp); survived++; }
}
console.log("allocated=" + allocated + " survived to promote=" + survived);
console.log("Gen0 collection is cheap; long-lived survivors cost more.");
console.log("Boxing warning: struct -> object allocates a heap copy.");`,
    quiz: [
      {
        questionAr:
          "زميل قادم من `Java` عرّف إحداثيات كـ`class` ثم خزّن مليون نقطة في قائمة فاشتكى من ضغط جامع القمامة. ما التشخيص والإصلاح الأصح في `C#`؟",
        questionEn:
          "A colleague from Java defines coordinates as a class, stores a million points in a list, then complains about GC pressure. What is the diagnosis and the soundest C# fix?",
        optionsAr: [
          "زيادة ذاكرة العملية؛ مليون كائن أمر طبيعي لا علاج له",
          "تحويل القائمة إلى مصفوفة؛ المصفوفات لا يفحصها الجامع",
          "جعل النقطة `readonly struct`؛ بيانات صغيرة معرّفة بقيمتها تعيش داخل القائمة بلا تخصيص كومة لكل نقطة",
          "استدعاء `GC.Collect()` بعد كل إضافة لإفراغ الكومة فورًا",
        ],
        optionsEn: [
          "Increase process memory; a million objects is normal with no cure",
          "Switch the list to an array; arrays are not scanned by the GC",
          "Make the point a readonly struct; small value-defined data lives inline in the list with no per-point heap allocation",
          "Call GC.Collect() after every add to empty the heap immediately",
        ],
        answer: 2,
        explanationAr:
          "الإحداثيات قيمة صغيرة بلا هوية؛ `struct` يخزنها داخل مصفوفة القائمة نفسها فيختفي مليون تخصيص وضغط الجامع معًا.",
        explanationEn:
          "Coordinates are small identity-less values; a struct stores them inside the list's own array, eliminating a million allocations and the GC pressure together.",
      },
      {
        questionAr:
          "فريق يوزّع أداة سطر أوامر صغيرة ويشتكي المستخدمون من بطء أول تشغيل ومن ملفات كثيرة بجانب التنفيذي. ما خيار النشر الأنسب ولماذا؟",
        questionEn:
          "A team ships a small command-line tool and users complain about slow first run and many files beside the executable. What is the fitting deployment choice and why?",
        optionsAr: [
          "`Native AOT`؛ ملف أصلي واحد وإقلاع فوري بلا إحماء `JIT`",
          "نشر معتمد على إطار مثبّت مسبقًا؛ ملفات أقل على القرص",
          "إيقاف الترجمة الطبقية؛ إقلاع أسرع بتحسين كامل فوري",
          "تجميع `IL` فقط دون وقت تشغيل؛ التنفيذي يترجم نفسه",
        ],
        optionsEn: [
          "Native AOT; one native file and instant startup with no JIT إحماء",
          "Framework-dependent deployment; fewer files on disk",
          "Disable tiered compilation; faster startup with immediate full optimization",
          "Ship IL only with no runtime; the executable compiles itself",
        ],
        answer: 0,
        explanationAr:
          "أدوات قصيرة العمر تدفع كلفة إحماء `JIT` دون أن تجني تحسينه المستدام؛ `AOT` يترجم مسبقًا في ملف واحد سريع الإقلاع.",
        explanationEn:
          "Short-lived tools pay JIT إحماء cost without harvesting sustained optimization; AOT compiles ahead into one fast-starting file.",
      },
      {
        questionAr:
          "تطبيق خادم يتسرب ببطء: الذاكرة تنمو أيامًا رغم عمل جامع القمامة، والتحقيق يكشف كاشًا ثابتًا (`static`) يضيف عناصر ولا يحذف أبدًا. ما التفسير الصحيح؟",
        questionEn:
          "A server application leaks slowly: memory grows for days despite the GC working, and investigation reveals a static cache that adds entries and never removes any. What is the correct explanation?",
        optionsAr: [
          "الجامع معطّل؛ يجب استدعاء `GC.Collect()` دوريًا قسرًا",
          "الكائنات ما زالت قابلة للوصول من جذر ثابت، فالجامع يبقيها بحق؛ التسريب تسريب مراجع منطقي لا عطل جامع",
          "الجيل الثاني لا يُجمع أبدًا في تطبيقات الخوادم",
          "الكاش الثابت يعيش خارج الكومة المدارة فلا يراه الجامع",
        ],
        optionsEn: [
          "The GC is broken; GC.Collect() must be forced periodically",
          "The objects are still reachable from a static root, so the GC rightly keeps them; it is a logical reference leak, not a GC failure",
          "Generation 2 is never collected in server applications",
          "A static cache lives outside the managed heap so the GC cannot see it",
        ],
        answer: 1,
        explanationAr:
          "الجامع يحرر غير القابل للوصول فقط؛ مرجع ثابت حي يجعل العناصر حية رسميًا مهما ماتت منطقيًا، والعلاج حدود وحذف للكاش.",
        explanationEn:
          "The GC frees only unreachable objects; a live static reference makes entries officially alive however logically dead, and the cure is cache bounds and eviction.",
      },
      {
        questionAr:
          "مطوّر `Java` يسأل: أين `Integer` المغلف في `C#` ولماذا لا تحتاجه القوائم العامة؟ ما الإجابة الدقيقة؟",
        questionEn:
          "A Java developer asks: where is boxed Integer in C#, and why do generic lists not need it? What is the precise answer?",
        optionsAr: [
          "يوجد باسم `Int32` المغلف وتستخدمه القوائم داخليًا دائمًا",
          "القوائم العامة في `C#` تخزن `object` وتغلّف كل قيمة كما في `Java`",
          "`C#` منعت الأعداد داخل القوائم العامة أصلًا",
          "لا حاجة له؛ `int` نوع قيمة وعموميات `.NET` حقيقية وقت التشغيل فتخزن `List<int>` الأعداد مباشرة بلا تغليف",
        ],
        optionsEn: [
          "It exists as boxed Int32 and lists always use it internally",
          "Generic lists in C# store object and box every value as in Java",
          "C# forbids numbers inside generic lists altogether",
          "It is unnecessary; int is a value type and .NET generics are reified, so List<int> stores numbers directly with no boxing",
        ],
        answer: 3,
        explanationAr:
          "عموميات `.NET` تُنشأ لكل نوع فعلي وقت التشغيل، فمصفوفة `List<int>` أعداد خام متجاورة بلا كائنات مغلفة ولا ضغط جامع.",
        explanationEn:
          ".NET generics are instantiated per actual type at runtime, so List<int>'s array holds raw adjacent numbers with no boxed objects or GC pressure.",
      },
    ],
  },
  {
    slug: "csharp-toolchain-first-program",
    titleAr:
      "سلسلة الأدوات وأول برنامج: واجهة `dotnet CLI`، وإنشاء مشروع وحل، وبنية `csproj`، وحزم `NuGet`، والعبارات العليا، وفضاءات الأسماء",
    titleEn:
      "The toolchain and your first program: the dotnet CLI, creating projects and solutions, csproj structure, NuGet packages, top-level statements, and namespaces",
    summaryAr:
      "ننتقل من النموذج الذهني إلى يدك على لوحة المفاتيح: تثبيت حزمة تطوير `.NET SDK` والتحقق منها، واستخدام واجهة سطر الأوامر `dotnet CLI` التي هي قلب العمل اليومي حتى داخل المحررات الرسومية. ننشئ أول مشروع وحدة تحكم (`Console`) وحلًا (`Solution`) يجمع مشاريع متعددة، ونفكك ملف المشروع `csproj` سطرًا سطرًا: إطار الهدف (`Target Framework`)، وتفعيل أنواع `nullable`، والاستيرادات الضمنية (`Implicit Usings`)، ومراجع الحزم والمشاريع. نبني أول برنامج حقيقي بعبارات عليا (`Top-Level Statements`) يقرأ اسمًا ويطبع تحية ويتعامل مع `args`، ونفهم فضاءات الأسماء (`Namespaces`) ولماذا تنظّم الكود وتمنع التصادم. ثم دورة العمل المهنية كاملة: `dotnet build` و`dotnet run` و`dotnet test`، وإضافة حزم `NuGet` واستعادتها، وقراءة أخطاء المترجم ورموزها، ولماذا ملف `global.json` يثبّت إصدار `SDK` لفريق كامل.",
    summaryEn:
      "We move from the mental model to your hands on the keyboard: installing the .NET SDK and verifying it, and using the dotnet CLI that is the heart of daily work even inside graphical editors. We create a first console project and a solution grouping multiple projects, and dissect the csproj project file line by line: target framework, nullable enablement, implicit usings, and package and project references. We build a first real program with top-level statements that reads a name, prints a greeting, and handles args, and we understand namespaces and why they organize code and prevent collisions. Then the full professional loop: dotnet build, dotnet run, and dotnet test, adding and restoring NuGet packages, reading compiler errors and their codes, and why global.json pins the SDK version for a whole team.",
    duration: "125 دقيقة",
    source: "https://learn.microsoft.com/en-us/dotnet/core/tools/",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني لـ`.NET` و`CLR` وأنواع القيمة والمرجع؛ سنحوّل المفاهيم إلى مشروع يبنى ويعمل فعليًا.",
      "جهاز تستطيع تثبيت `.NET SDK` عليه وطرفية تعمل؛ سنغطي لينكس وويندوز و`macOS` باختصار عملي دون افتراض نظام بعينه.",
      "لا خبرة بمحرر بعينه مطلوبة؛ كل شيء بسطر الأوامر أولًا، والمحرر الذي تفضله يبني فوق الأوامر نفسها.",
    ],
    prerequisitesEn: [
      "The previous lesson: the .NET and CLR mental model and value vs reference types; we turn concepts into a project that actually builds and runs.",
      "A machine where you can install the .NET SDK and a working terminal; we cover Linux, Windows, and macOS briefly and practically without assuming one system.",
      "No specific editor experience required; everything is command line first, and your preferred editor builds on the same commands.",
    ],
    objectivesAr: [
      "تثبيت `.NET SDK` بإصدار دعم طويل (`LTS`) والتحقق منه بـ`dotnet --info`، وتمييز `SDK` عن وقت التشغيل (`Runtime`) وحده.",
      "إنشاء مشروع وحدة تحكم وحل (`Solution`) بأوامر `dotnet new` وإضافة مشاريع ومراجع بينها من سطر الأوامر.",
      "قراءة ملف `csproj` وفهم إطار الهدف والخصائص الأساسية ومراجع الحزم والمشاريع، وتعديله يدويًا بثقة.",
      "كتابة أول برنامج بعبارات عليا (`Top-Level Statements`) مع `args` وقراءة إدخال، وفهم ما يولّده المترجم خلف الكواليس.",
      "تشغيل دورة `build` و`run` و`test`، وإضافة حزمة `NuGet` واستعادتها، وتثبيت إصدار `SDK` بـ`global.json`.",
    ],
    objectivesEn: [
      "Install the .NET SDK in a long-term support (LTS) release and verify it with dotnet --info, distinguishing the SDK from the runtime alone.",
      "Create a console project and a solution with dotnet new commands, adding projects and references between them from the command line.",
      "Read the csproj file and understand target framework, core properties, and package and project references, editing it by hand with confidence.",
      "Write a first program with top-level statements, args, and input reading, understanding what the compiler generates behind the scenes.",
      "Run the build, run, and test loop, add and restore a NuGet package, and pin the SDK version with global.json.",
    ],
    explanationAr: [
      "كل عمل `.NET` يبدأ من **حزمة التطوير** (`SDK`): مترجم `C#` وأداة `dotnet` وقوالب المشاريع ومكتبات الاستهداف ووقت التشغيل معًا. ثبّت إصدار دعم طويل (`LTS`) مثل `.NET 8` أو الأحدث المستقر، وتجنب الخلط بينه وبين وقت التشغيل وحده الذي يشغّل التطبيقات ولا يبنيها. تحقق بـ`dotnet --info` لترى الإصدارات المثبتة ومساراتها، وبـ`dotnet --list-sdks` حين تتعدد الإصدارات على جهازك — وهو أمر طبيعي لأن مشاريع مختلفة تستهدف إصدارات مختلفة. أداة `dotnet` نفسها بوابة موحدة: `new` للإنشاء من قوالب، و`build` للترجمة، و`run` للبناء والتشغيل، و`test` للاختبارات، و`add package` للحزم، و`publish` للنشر. المحررات الرسومية كـ`Visual Studio` و`VS Code` تستدعي هذه الأوامر ذاتها خلف أزرارها؛ من يتقن سطر الأوامر يفهم ما يفعله المحرر ويشخّص أعطاله، ومن يعتمد الأزرار وحدها يعجز عند أول خطأ غامض.",
      "وحدة البناء هي **المشروع** (`Project`) يصفه ملف `csproj` بصيغة `XML` مقروءة ومختصرة في `SDK` الحديث: خاصية `TargetFramework` تحدد المنصة المستهدفة مثل `net8.0`، و`Nullable` تفعّل فحص العدم وقت الترجمة، و`ImplicitUsings` تستورد فضاءات شائعة تلقائيًا، وعناصر `PackageReference` و`ProjectReference` تعلن اعتماديات الحزم والمشاريع. لاحظ ما غاب: لا قائمة ملفات مصدرية، فالمشروع يضمّن كل ملفات `.cs` تحت مجلده افتراضيًا بنمط التضمين الشامل (`Globbing`)، وهو تبسيط هائل عن ملفات المشاريع القديمة. وفوق المشاريع يقف **الحل** (`Solution`) ملفًا منظمًا يجمع مشاريع مترابطة — تطبيقًا ومكتبة واختبارات — لتبنى وتُفتح معًا، دون أن يكون وحدة نشر بذاته. مرجع المشروع (`Project Reference`) يربط مكتبتك بتطبيقك فيبنى بالترتيب الصحيح وتُحل أنواعه وقت الترجمة، وهو أساس تقسيم أي نظام حقيقي إلى طبقات.",
      "أول برنامج حديث يبدأ **بعبارات عليا** (`Top-Level Statements`): تكتب التعليمات مباشرة في `Program.cs` دون صنف ولا دالة `Main` ظاهرة، والمترجم يولّد نقطة الدخول خلف الكواليس، ومتغير `args` متاح تلقائيًا لوسائط سطر الأوامر. هذا اختصار تعليمي وعملي للأدوات الصغيرة، لكن افهم حدوده: ملف واحد فقط في المشروع يحمل عبارات عليا، والأنواع المعلنة بعده تأتي أسفل الملف، والمشاريع الكبيرة تعود غالبًا إلى `Main` صريحة لتنظيم بدء التشغيل وحقن الاعتماديات. أما **فضاءات الأسماء** (`Namespaces`) فهي تنظيم منطقي للأنواع يمنع تصادم الأسماء: `System.Console` و`MyApp.Console` نوعان مختلفان بفضل فضاءيهما، وتستوردها بـ`using` أو تؤهل الاسم كاملًا. فضاء الأسماء على مستوى الملف (`File-Scoped Namespace`) بصيغة `namespace MyApp;` هو الأسلوب الحديث الذي يوفّر مستوى إزاحة كاملًا، واتفاقية التسمية أن يعكس الفضاء بنية المجلدات واسم المشروع.",
      "دورة العمل اليومية ثلاثية: `dotnet build` يترجم ويبلّغ الأخطاء والتحذيرات برموز مثل `CS0103` تبحث بها في التوثيق، و`dotnet run` يبني ثم يشغّل ممررًا الوسائط بعد `--`، و`dotnet test` يكتشف مشاريع الاختبار ويشغّلها ويبلّغ النتائج. الاعتماديات الخارجية تأتي من **حزم `NuGet`**: `dotnet add package` يضيف مرجعًا بإصدار محدد إلى `csproj`، والاستعادة (`Restore`) تنزّل الحزم واعتمادياتها إلى ذاكرة محلية وتولّد ملف أصول يثبّت ما حُلّ فعلًا. احذر الحزم مجهولة المصدر: الحزمة كود يعمل بصلاحيات تطبيقك، فاختر مشهورة محدثة وراجع ناشرها وعدد تنزيلاتها. وأخيرًا `global.json` في جذر المستودع يثبّت إصدار `SDK` الذي يبني به الفريق كله، فينهي مأساة «يبنى عندي ولا يبنى عندك» بسبب اختلاف الإصدارات، وهو عادة مهنية من أول مشروع جماعي.",
    ],
    explanationEn: [
      "All .NET work starts from the **SDK**: the C# compiler, the dotnet tool, project templates, targeting libraries, and the runtime together. Install a long-term support (LTS) release such as .NET 8 or the newest stable, and avoid confusing it with the runtime alone, which runs applications but does not build them. Verify with dotnet --info to see installed versions and paths, and dotnet --list-sdks when several versions coexist on your machine—which is normal, since different projects target different releases. The dotnet tool itself is a unified gateway: new for template creation, build for compilation, run for build-and-execute, test for tests, add package for packages, and publish for deployment. Graphical editors such as Visual Studio and VS Code invoke these same commands behind their buttons; whoever masters the command line understands what the editor does and diagnoses its failures, while button-only users are helpless at the first cryptic error.",
      "The build unit is the **project**, described by a csproj file in readable, terse XML in the modern SDK style: the TargetFramework property sets the target platform such as net8.0, Nullable enables compile-time null checking, ImplicitUsings imports common namespaces automatically, and PackageReference and ProjectReference elements declare package and project dependencies. Notice what is absent: no source-file list, because the project includes every .cs file under its folder by default through globbing, a huge simplification over legacy project files. Above projects stands the **solution**, an organizing file grouping related projects—application, library, tests—to build and open together, without being a deployment unit itself. A project reference links your library to your application so it builds in the right order and its types resolve at compile time; it is the foundation of splitting any real system into layers.",
      "A first modern program starts with **top-level statements**: you write instructions directly in Program.cs with no visible class or Main method, the compiler generates the entry point behind the scenes, and an args variable is automatically available for command-line arguments. This is a teaching and practical shortcut for small tools, but understand its limits: only one file per project may hold top-level statements, types declared after them go at the file's bottom, and large projects often return to an explicit Main to organize startup and dependency injection. **Namespaces** are logical organization of types preventing name collisions: System.Console and MyApp.Console are different types thanks to their namespaces, imported with using or fully qualified. The file-scoped namespace form namespace MyApp; is the modern style saving a whole indentation level, and the naming convention is for the namespace to mirror folder structure and project name.",
      "The daily loop is a trio: dotnet build compiles and reports errors and warnings with codes such as CS0103 that you look up in documentation, dotnet run builds then executes passing arguments after --, and dotnet test discovers test projects, runs them, and reports results. External dependencies come from **NuGet packages**: dotnet add package adds a versioned reference to the csproj, and restore downloads packages and their dependencies into a local cache, generating an assets file pinning what actually resolved. Beware packages of unknown origin: a package is code running with your application's privileges, so choose popular, maintained ones and check publisher and download counts. Finally, global.json at the repository root pins the SDK version the whole team builds with, ending the 'builds on mine, not on yours' tragedy of version drift—a professional habit from the first team project.",
    ],
    sections: [
      {
        title: {
          ar: "من الصفر إلى مشروع يعمل: أوامر الإنشاء والبناء والتشغيل",
          en: "From zero to a running project: create, build, and run commands",
        },
        paragraphs: {
          ar: [
            "تسلسل الإنشاء المهني يبدأ بحل ومشروعين: تطبيق وحدة تحكم ومكتبة أصناف ومشروع اختبارات لاحقًا، كلها بأوامر قوالب لا بنقرات. `dotnet new sln` ينشئ الحل، و`dotnet new console` ينشئ التطبيق، و`dotnet sln add` يضم المشروع إلى الحل، و`dotnet add reference` يربط مشروعًا بآخر. جرّب القوالب المتاحة بـ`dotnet new list` لترى أن `webapi` و`classlib` و`xunit` كلها نقطة بداية جاهزة ببنية سليمة. القالب ليس سحرًا: يولّد ملفات نصية عادية تقرأها وتعدّلها، وفهم ما ولّده هو الفرق بين مستخدم قوالب ومهندس يملك مشروعه.",
            "ثم دورة البناء والتشغيل: `dotnet build` يترجم إلى مجلد `bin` وينسخ الاعتماديات، و`dotnet run` يبني ويشغّل في خطوة، وتمرير الوسائط يكون بعد فاصل `--` حتى لا تلتبس بوسائط الأداة نفسها. اقرأ خرج البناء بعناية: التحذيرات (`Warnings`) ليست ضجيجًا بل أخطاء مستقبلية، وخاصية `TreatWarningsAsErrors` في المشاريع الجادة تجعل البناء يفشل عند أي تحذير فيبقى الكود نظيفًا قسرًا. والمجلدان `bin` و`obj` نواتج بناء لا تُحفظ في `Git` أبدًا؛ ملف `.gitignore` القياسي من قالب `dotnet new gitignore` يستبعدهما مع ملفات المحرر.",
          ],
          en: [
            "The professional creation sequence starts with a solution and projects: a console application, a class library, and later a test project, all by template commands rather than clicks. dotnet new sln creates the solution, dotnet new console creates the application, dotnet sln add joins a project to the solution, and dotnet add reference links one project to another. Explore available templates with dotnet new list to see webapi, classlib, and xunit all as ready starting points with sound structure. A template is not magic: it generates ordinary text files you read and edit, and understanding what it generated is the difference between a template user and an engineer who owns the project.",
            "Then the build-and-run loop: dotnet build compiles into the bin folder and copies dependencies, dotnet run builds and executes in one step, and arguments pass after a -- separator so they are not confused with the tool's own options. Read build output carefully: warnings are not noise but future bugs, and the TreatWarningsAsErrors property in serious projects fails the build on any warning, keeping code forcibly clean. The bin and obj folders are build outputs never committed to Git; the standard .gitignore from the dotnet new gitignore template excludes them along with editor files.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// Program.cs — عبارات المستوى الأعلى، بلا Main ظاهر.
Console.Write("Your name: ");
string? name = Console.ReadLine();
string who = string.IsNullOrWhiteSpace(name) ? "friend" : name.Trim();

Console.WriteLine($"Hello, {who}! Welcome to Sanad Academy.");
Console.WriteLine($"Arguments received: {args.Length}");
foreach (string arg in args)
{
    Console.WriteLine($"  arg: {arg}");
}
Console.WriteLine($"Running on .NET {Environment.Version}");`,
          explanation: {
            ar: "عبارات عليا تقرأ إدخالًا وتتعامل مع `args` وتطبع إصدار وقت التشغيل؛ المترجم يولّد صنفًا ودالة `Main` خلف الكواليس حول هذا الكود.",
            en: "Top-level statements reading input, handling args, and printing the runtime version; the compiler generates a class and Main method behind the scenes around this code.",
          },
          expectedOutput:
            "Prompts for a name, greets it (or 'friend' if empty), lists each argument passed after --, then prints the .NET runtime version.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: `dotnet run` للتجربة، و`publish` للنشر",
            en: "Note: dotnet run is for trying, publish is for shipping",
          },
          body: {
            ar: "`dotnet run` يبني نسخة تطوير ويشغّلها من مجلد المشروع؛ توزيع تطبيقك يكون بـ`dotnet publish` بنمط إصدار (`Release`) ينتج ملفات جاهزة للنشر أو ملفًا تنفيذيًا واحدًا. لا توزّع مجلد `bin/Debug` أبدًا.",
            en: "dotnet run builds a development copy and executes it from the project folder; distributing your app uses dotnet publish in Release mode, producing deployable files or a single executable. Never ship the bin/Debug folder.",
          },
        },
      },
      {
        title: {
          ar: "تشريح `csproj` و`NuGet`: ماذا يعلن مشروعك وماذا يستعير؟",
          en: "Anatomy of csproj and NuGet: what your project declares and borrows",
        },
        paragraphs: {
          ar: [
            "افتح ملف `csproj` واقرأه كعقد: `TargetFramework` يحدد واجهات البرمجة المتاحة وإصدار اللغة الافتراضي، و`Nullable enable` يجعل المترجم يحذّر من احتمالات `null` غير المعالجة، و`ImplicitUsings enable` يستورد `System` وأخواتها تلقائيًا فلا تكتبها في كل ملف. كل خاصية هنا قرار فريق موثق في ملف واحد يراجَع في طلبات الدمج كأي كود. إضافة حزمة بـ`dotnet add package Newtonsoft.Json` مثلًا تكتب سطر `PackageReference` بإصدار محدد، والاستعادة تنزّلها واعتمادياتها المتعدية إلى ذاكرة `~/.nuget` المشتركة بين مشاريعك. تثبيت الإصدار صريح دائمًا: إصدار عائم قد يغيّر سلوك بنائك غدًا دون تغيير سطر من كودك.",
            "والحزم مسؤولية أمنية وصيانية: كل حزمة كود خارجي بصلاحيات تطبيقك، واعتمادياتها المتعدية قد تبلغ عشرات الحزم لا تعرف أسماءها. قبل الإضافة اسأل: هل توفر المكتبة القياسية الحاجة أصلًا؟ فـ`System.Text.Json` المدمج يغني عن حزم `JSON` خارجية في أغلب الحالات. ثم راجع الناشر وتاريخ الإصدارات وعدد التنزيلات وترخيص الحزمة، وفعّل فحص الثغرات بـ`dotnet list package --vulnerable` في خط البناء. الجدول التالي يلخص قرارات بنية المشروع والاعتماديات التي ستواجهها يوميًا.",
          ],
          en: [
            "Open the csproj file and read it as a contract: TargetFramework determines available APIs and the default language version, Nullable enable makes the compiler warn about unhandled null possibilities, and ImplicitUsings enable imports System and kin automatically so you do not write them in every file. Every property here is a team decision documented in one file, reviewed in pull requests like any code. Adding a package with dotnet add package Newtonsoft.Json, for example, writes a PackageReference line with a pinned version, and restore downloads it and its transitive dependencies into the shared ~/.nuget cache across your projects. Version pinning is always explicit: a floating version could change your build's behavior tomorrow without a line of your code changing.",
            "Packages are a security and maintenance responsibility: each is external code with your application's privileges, and its transitive dependencies may reach dozens of packages whose names you do not know. Before adding, ask whether the standard library already covers the need; built-in System.Text.Json replaces external JSON packages in most cases. Then check the publisher, release history, download counts, and license, and enable vulnerability scanning with dotnet list package --vulnerable in the build pipeline. The table below summarizes daily project-structure and dependency decisions.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `// ما يعلنه ملف csproj المولَّد (اقرأه كعقد):
// <Project Sdk="Microsoft.NET.Sdk">
//   <PropertyGroup>
//     <OutputType>Exe</OutputType>
//     <TargetFramework>net8.0</TargetFramework>
//     <ImplicitUsings>enable</ImplicitUsings>
//     <Nullable>enable</Nullable>
//   </PropertyGroup>
// </Project>

// بالمكتبة القياسية فقط: JSON دون أي حزمة NuGet.
using System.Text.Json;

var lesson = new { Title = "Toolchain", Minutes = 65, Done = false };
string json = JsonSerializer.Serialize(lesson);
Console.WriteLine(json);`,
          explanation: {
            ar: "خصائص المشروع تعلن الهدف وفحص العدم والاستيرادات، ومكتبة `System.Text.Json` المدمجة تنجز التسلسل دون حزمة خارجية واحدة.",
            en: "Project properties declare target, null checking, and usings, and the built-in System.Text.Json library serializes without a single external package.",
          },
          expectedOutput: '{"Title":"Toolchain","Minutes":65,"Done":false}',
        },
        table: {
          title: {
            ar: "جدول قرار: بنية المشروع والاعتماديات",
            en: "Decision table: project structure and dependencies",
          },
          headers: {
            ar: ["الموقف", "الآلية", "ماذا يعني فعلًا", "قرارك العملي"],
            en: [
              "Situation",
              "Mechanism",
              "What it really means",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "كود مشترك بين تطبيق واختبارات",
                "مكتبة + مرجع مشروع",
                "يبنى مرة وتُحل أنواعه وقت الترجمة للجميع",
                "مشروع `classlib` منفصل يرجع إليه التطبيق والاختبارات",
              ],
              cellsEn: [
                "Code shared by app and tests",
                "Library plus project reference",
                "Built once, types resolved at compile time for all",
                "A separate classlib project referenced by app and tests",
              ],
            },
            {
              cellsAr: [
                "حاجة توفرها المكتبة القياسية",
                "`BCL` المدمجة",
                "لا اعتماد خارجي ولا مخاطرة إصدارات",
                "استخدم المدمج أولًا؛ الحزمة آخر خيار مبرر",
              ],
              cellsEn: [
                "Need covered by the standard library",
                "Built-in BCL",
                "No external dependency or version risk",
                "Use built-in first; a package is the last justified resort",
              ],
            },
            {
              cellsAr: [
                "حزمة خارجية ضرورية فعلًا",
                "`PackageReference` مثبّت الإصدار",
                "استعادة تنزّلها واعتمادياتها المتعدية",
                "راجع الناشر والترخيص والثغرات قبل الإضافة",
              ],
              cellsEn: [
                "Genuinely necessary external package",
                "Version-pinned PackageReference",
                "Restore downloads it and its transitive dependencies",
                "Check publisher, license, and vulnerabilities before adding",
              ],
            },
            {
              cellsAr: [
                "فريق يبني بإصدارات `SDK` مختلفة",
                "`global.json` في الجذر",
                "يثبّت إصدار أدوات البناء للمستودع كله",
                "أضفه من أول مشروع جماعي وحدّثه بقرار واعٍ",
              ],
              cellsEn: [
                "Team building with different SDK versions",
                "global.json at the root",
                "Pins the build-tools version for the whole repository",
                "Add it from the first team project; update deliberately",
              ],
            },
            {
              cellsAr: [
                "توزيع الأداة للمستخدمين",
                "`dotnet publish` إصدار",
                "ملفات محسّنة جاهزة أو تنفيذي واحد",
                "لا توزّع `bin/Debug`؛ انشر بنمط `Release` دائمًا",
              ],
              cellsEn: [
                "Distributing the tool to users",
                "dotnet publish Release",
                "Optimized deployable files or a single executable",
                "Never ship bin/Debug; always publish in Release mode",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: كل حزمة `NuGet` كود يعمل بصلاحياتك",
            en: "Warning: every NuGet package is code running with your privileges",
          },
          body: {
            ar: "هجمات سلسلة التوريد تستهدف أسماء حزم مشابهة لأسماء مشهورة (`Typosquatting`). تحقق من اسم الحزمة وناشرها حرفًا حرفًا من مصدر رسمي، ولا تنسخ أوامر تثبيت من تعليقات مجهولة، وافحص الثغرات دوريًا.",
            en: "Supply-chain attacks target package names resembling famous ones (typosquatting). Verify package name and publisher character by character from an official source, never copy install commands from anonymous comments, and scan for vulnerabilities regularly.",
          },
        },
      },
      {
        title: {
          ar: "فضاءات الأسماء وتنظيم الكود: أين يعيش كل نوع؟",
          en: "Namespaces and code organization: where does each type live?",
        },
        paragraphs: {
          ar: [
            "فضاء الأسماء عنوان منطقي للنوع: `System.Collections.Generic.List` اسم كامل لا يلتبس مع أي `List` أخرى في مشروعك. تستورد الفضاء بـ`using` لتختصر، أو تؤهل الاسم عند التصادم، أو تنشئ اسمًا مستعارًا (`Alias`) حين يتشابه اسمان. الأسلوب الحديث فضاء على مستوى الملف: سطر `namespace Sanad.Toolchain;` في الأعلى وكل أنواع الملف داخله دون إزاحة إضافية. اتفاقيات التسمية صارمة في عالم `.NET`: فضاءات وأنواع ودوال وخصائص بصيغة `PascalCase`، ومتغيرات محلية ومعاملات بصيغة `camelCase`، وواجهات تبدأ بحرف `I`، وحقول خاصة بشرطة سفلية. الالتزام بها يجعل كودك مقروءًا لأي مطوّر `.NET` ويفتح لك مكتبات النظام البيئي دون احتكاك.",
            "والتنظيم الجيد يبدأ صغيرًا: مشروع واحد بمجلدات تعكس الفضاءات، ثم مكتبة منفصلة حين يشارك الكود أو يكبر، وحل يجمع الكل. مقاومة إغراءين: مشروع واحد عملاق تختلط فيه الطبقات فلا حدود بين واجهة ومنطق وبيانات، وتفتيت مفرط لعشرات المشاريع الصغيرة تبطئ البناء وتعقّد المراجع. القاعدة: حدّ مشروع عند حدّ مسؤولية أو إعادة استخدام حقيقية، وفضاء أسماء عند حدّ موضوع متماسك. وحين يفشل البناء اقرأ أول خطأ فقط: أخطاء المترجم تتسلسل، وإصلاح الأول يمحو نصف القائمة غالبًا، ورمز الخطأ مثل `CS0246` يخبرك أن نوعًا أو فضاءً غير موجود — إما خطأ إملائي أو مرجع مشروع أو حزمة ناقصة.",
          ],
          en: [
            "A namespace is a type's logical address: System.Collections.Generic.List is a full name unambiguous against any other List in your project. You import a namespace with using to shorten, qualify the name on collision, or create an alias when two names resemble each other. The modern style is the file-scoped namespace: one line namespace Sanad.Toolchain; at the top and every type in the file inside it without extra indentation. Naming conventions are strict in the .NET world: namespaces, types, methods, and properties in PascalCase, locals and parameters in camelCase, interfaces prefixed with I, private fields with an underscore. Following them makes your code readable to any .NET developer and opens the ecosystem's libraries without friction.",
            "Good organization starts small: one project with folders mirroring namespaces, then a separate library when code is shared or grows, and a solution grouping all. Resist two temptations: one giant project where layers mix with no boundary between interface, logic, and data, and excessive fragmentation into dozens of tiny projects slowing builds and complicating references. The rule: a project boundary at a responsibility or genuine reuse boundary, a namespace boundary at a coherent topic. When a build fails, read only the first error: compiler errors cascade, fixing the first erases half the list, and a code like CS0246 tells you a type or namespace is missing—either a typo or a missing project or package reference.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `namespace Sanad.Toolchain;

// نطاق أسماء بنطاق الملف: كل نوع أدناه يعيش داخله.
public static class Greeter
{
    public static string Greet(string name, int hour) =>
        hour switch
        {
            < 12 => $"Good morning, {name}!",
            < 18 => $"Good afternoon, {name}!",
            _ => $"Good evening, {name}!",
        };
}

// في Program.cs (المستوى الأعلى): using Sanad.Toolchain;
// Console.WriteLine(Greeter.Greet("Sara", DateTime.Now.Hour));`,
          explanation: {
            ar: "فضاء ملف واحد يحتضن النوع، وتسميات `PascalCase` قياسية، وتعبير `switch` حديث؛ هكذا يبدو ملف مكتبة نظيف من أول يوم.",
            en: "One file-scoped namespace housing the type, standard PascalCase naming, and a modern switch expression; this is what a clean library file looks like from day one.",
          },
          expectedOutput:
            "When called from Program.cs, prints a time-appropriate greeting such as 'Good morning, Sara!'.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: اجعل التحذيرات أخطاء منذ أول مشروع",
            en: "Tip: make warnings errors from the first project",
          },
          body: {
            ar: "أضف `TreatWarningsAsErrors` وفعّل `Nullable` في كل مشروع جديد. كلفة إصلاح تحذير اليوم دقيقة، وكلفة تجاهله حتى يصبح خطأ إنتاجي أيام؛ والبناء النظيف عادة تُبنى مبكرًا أو لا تُبنى.",
            en: "Add TreatWarningsAsErrors and enable Nullable in every new project. Fixing a warning today costs a minute; ignoring it until it becomes a production bug costs days; a clean build is a habit built early or never.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: الخلط بين `SDK` ووقت التشغيل عند التثبيت",
          en: "Pitfall: confusing the SDK with the runtime when installing",
        },
        body: {
          ar: "وقت التشغيل وحده يشغّل التطبيقات ولا يبنيها، فتجد `dotnet` موجودًا و`dotnet new` يفشل. ثبّت حزمة `SDK` كاملة وتحقق بـ`dotnet --list-sdks` أن إصدارًا واحدًا على الأقل ظاهر.",
          en: "The runtime alone runs applications but does not build them, so dotnet exists yet dotnet new fails. Install the full SDK and verify with dotnet --list-sdks that at least one version appears.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تثبيت حزم بأسماء مقلّدة أو إصدارات عائمة",
          en: "Security pitfall: installing look-alike packages or floating versions",
        },
        body: {
          ar: "حزمة باسم يشبه حزمة مشهورة بحرف مختلف قد تحمل كودًا خبيثًا يعمل وقت البناء والتشغيل بصلاحياتك، وإصدار عائم قد يجلب تحديثًا مخترقًا دون علمك. ثبّت الإصدارات، وتحقق من الناشر، وافحص الثغرات في خط البناء باستمرار.",
          en: "A package whose name differs by one letter from a famous one may carry malicious code running at build and run time with your privileges, and a floating version may pull a compromised update unnoticed. Pin versions, verify the publisher, and scan for vulnerabilities continuously in the pipeline.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: حفظ نواتج البناء وملفات المستخدم في `Git`",
          en: "Pitfall: committing build outputs and user files to Git",
        },
        body: {
          ar: "مجلدا `bin` و`obj` وملفات `.user` نواتج محلية تتغير كل بناء وتسبب تعارضات دمج عبثية وتضخم المستودع. أنشئ `.gitignore` من قالب `dotnet` قبل أول حفظ، ولا تستثنِ منه شيئًا دون سبب موثق.",
          en: "The bin and obj folders and .user files are local outputs changing every build, causing pointless merge conflicts and repository bloat. Create .gitignore from the dotnet template before the first commit, and exempt nothing from it without a documented reason.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أنشئ حلًا بمشروعين واربطهما من سطر الأوامر",
          en: "Exercise 1: create a solution with two projects and link them from the command line",
        },
        prompt: {
          ar: "من طرفية فارغة أنشئ مجلدًا وحلًا ومشروع وحدة تحكم ومشروع مكتبة، وأضف المشروعين إلى الحل واربط التطبيق بالمكتبة، ثم استدعِ دالة تحية من المكتبة في التطبيق وابنِ وشغّل ومرّر اسمك وسيطًا.",
          en: "From an empty terminal create a folder, a solution, a console project, and a library project; add both projects to the solution, reference the library from the app, call a greeting method from the library in the app, then build, run, and pass your name as an argument.",
        },
        requirements: {
          ar: [
            "كل الإنشاء بأوامر `dotnet new` و`dotnet sln add` و`dotnet add reference` دون محرر رسومي.",
            "المكتبة فيها صنف عام بدالة تحية داخل فضاء أسماء على مستوى الملف وبأسماء قياسية.",
            "التشغيل بوسيط بعد `--` يطبع تحية بالاسم الممرر، والبناء بلا أي تحذير.",
          ],
          en: [
            "All creation via dotnet new, dotnet sln add, and dotnet add reference commands with no graphical editor.",
            "The library holds a public class with a greeting method inside a file-scoped namespace with standard naming.",
            "Running with an argument after -- prints a greeting with the passed name, and the build has zero warnings.",
          ],
        },
        hint: {
          ar: "الترتيب: أنشئ الحل أولًا ثم المشاريع في مجلدات فرعية، وأضف المرجع من مجلد التطبيق مشيرًا إلى ملف مشروع المكتبة، واستورد فضاء المكتبة بـ`using` في `Program.cs`.",
          en: "Order matters: create the solution first, then projects in subfolders, add the reference from the app folder pointing at the library project file, and import the library namespace with using in Program.cs.",
        },
        solution: {
          language: "csharp",
          code: `// تسلسل الطرفية:
//   mkdir SanadApp && cd SanadApp
//   dotnet new sln -n SanadApp
//   dotnet new console -n SanadApp.Cli
//   dotnet new classlib -n SanadApp.Core
//   dotnet sln add SanadApp.Cli SanadApp.Core
//   dotnet add SanadApp.Cli reference SanadApp.Core
//   dotnet run --project SanadApp.Cli -- Sara

// SanadApp.Core/Greeter.cs
namespace SanadApp.Core;

public static class Greeter
{
    public static string Greet(string name) => $"Hello, {name}, from the library!";
}

// SanadApp.Cli/Program.cs
// using SanadApp.Core;
// string name = args.Length > 0 ? args[0] : "friend";
// Console.WriteLine(Greeter.Greet(name));`,
          explanation: {
            ar: "الحل يجمع المشروعين ومرجع المشروع يربط التطبيق بالمكتبة وقت الترجمة والبناء، والوسيط بعد `--` يصل إلى `args` فيطبع التحية بالاسم.",
            en: "The solution groups both projects, the project reference links app to library at compile and build time, and the argument after -- reaches args to print the named greeting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: صلّب مشروعك وافحص اعتمادياته",
          en: "Exercise 2: harden your project and audit its dependencies",
        },
        prompt: {
          ar: "في مشروع التمرين السابق فعّل `Nullable` و`TreatWarningsAsErrors` في ملفي المشروعين، وأنشئ `global.json` يثبّت إصدار `SDK` الحالي و`.gitignore` من القالب، ثم أضف حزمة `NuGet` مشهورة واحدة بإصدار مثبّت وافحص الثغرات والاعتماديات المتعدية ووثّق ما وجدته.",
          en: "In the previous exercise's project, enable Nullable and TreatWarningsAsErrors in both project files, create a global.json pinning the current SDK version and a .gitignore from the template, then add one famous NuGet package with a pinned version, scan vulnerabilities and transitive dependencies, and document your findings.",
        },
        requirements: {
          ar: [
            "البناء ينجح بلا تحذيرات بعد التصليب، أو تُصلح التحذيرات الظاهرة بدل إسكاتها.",
            "`global.json` يطابق إصدار `dotnet --version` الحالي مع سياسة تدحرج معقولة موثقة.",
            "تقرير قصير: الحزمة وإصدارها وناشرها وعدد اعتمادياتها المتعدية ونتيجة فحص الثغرات.",
          ],
          en: [
            "The build succeeds with zero warnings after hardening, or surfaced warnings are fixed rather than silenced.",
            "global.json matches the current dotnet --version with a documented sensible roll-forward policy.",
            "A short report: the package, its version and publisher, transitive dependency count, and vulnerability scan result.",
          ],
        },
        hint: {
          ar: "أوامر الفحص: `dotnet list package --include-transitive` للاعتماديات كلها، و`--vulnerable` للثغرات المعروفة؛ و`dotnet new gitignore` و`dotnet new globaljson` يولّدان الملفين جاهزين للتعديل.",
          en: "Audit commands: dotnet list package --include-transitive for all dependencies and --vulnerable for known flaws; dotnet new gitignore and dotnet new globaljson generate both files ready to edit.",
        },
        solution: {
          language: "csharp",
          code: `// في كل PropertyGroup بملفات .csproj أضف:
//   <Nullable>enable</Nullable>
//   <TreatWarningsAsErrors>true</TreatWarningsAsErrors>
//
// global.json (تثبيت SDK الفريق):
// {
//   "sdk": { "version": "8.0.100", "rollForward": "latestFeature" }
// }
//
// تسلسل تدقيق الطرفية:
//   dotnet new gitignore
//   dotnet add SanadApp.Cli package Serilog --version 4.0.0
//   dotnet list package --include-transitive
//   dotnet list package --vulnerable
//   dotnet build   // يجب أن يبقى بلا تحذيرات

Console.WriteLine("Project hardened: nullable on, warnings are errors.");
Console.WriteLine("Dependencies pinned, scanned, and documented.");`,
          explanation: {
            ar: "التصليب يجعل المترجم حارسًا دائمًا، وتثبيت `SDK` والحزم يجعل البناء قابلًا للتكرار، والفحص الدوري يكشف الثغرات قبل أن تصل إلى الإنتاج.",
            en: "Hardening makes the compiler a permanent guard, pinning SDK and packages makes builds reproducible, and regular scanning catches vulnerabilities before production.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حزمة `SDK` هي نقطة البدء: مترجم وأداة `dotnet` وقوالب ووقت تشغيل، وتتحقق منها بـ`dotnet --info`.",
      "المشروع وحدة البناء يصفه `csproj` مقروء، والحل يجمع المشاريع، ومرجع المشروع يربط الطبقات وقت الترجمة.",
      "العبارات العليا تختصر أول برنامج والأدوات الصغيرة، وفضاءات الأسماء على مستوى الملف تنظّم الأنواع وتمنع التصادم.",
      "دورة العمل: `build` للترجمة والتحذيرات، و`run` مع وسائط بعد `--`، و`test` للاختبارات، و`publish` للنشر.",
      "حزم `NuGet` كود بصلاحياتك: ثبّت الإصدار وتحقق من الناشر وافحص الثغرات، وفضّل المكتبة القياسية أولًا.",
    ],
    takeawaysEn: [
      "The SDK is the starting point: compiler, dotnet tool, templates, and runtime, verified with dotnet --info.",
      "The project is the build unit described by a readable csproj, the solution groups projects, and project references link layers at compile time.",
      "Top-level statements shorten first programs and small tools, and file-scoped namespaces organize types and prevent collisions.",
      "The loop: build for compilation and warnings, run with arguments after --, test for tests, and publish for shipping.",
      "NuGet packages are code with your privileges: pin versions, verify publishers, scan vulnerabilities, and prefer the standard library first.",
    ],
    glossary: [
      {
        term: ".NET SDK",
        definition: {
          ar: "حزمة التطوير الكاملة: مترجم `C#` وأداة `dotnet` وقوالب مشاريع ومكتبات استهداف ووقت تشغيل، وهي ما تثبّته للبناء لا للتشغيل فقط.",
          en: "The full development kit: C# compiler, dotnet tool, project templates, targeting libraries, and runtime—what you install to build, not just run.",
        },
      },
      {
        term: "Solution / Project",
        definition: {
          ar: "المشروع وحدة بناء يصفها `csproj` وتنتج تجميعة واحدة، والحل ملف منظم يجمع مشاريع مترابطة لتبنى وتُفتح معًا.",
          en: "A project is a build unit described by csproj producing one assembly; a solution is an organizing file grouping related projects to build and open together.",
        },
      },
      {
        term: "Top-Level Statements",
        definition: {
          ar: "كتابة تعليمات البرنامج مباشرة في `Program.cs` دون صنف أو `Main` ظاهرة، والمترجم يولّد نقطة الدخول خلف الكواليس.",
          en: "Writing program instructions directly in Program.cs with no visible class or Main, while the compiler generates the entry point behind the scenes.",
        },
      },
      {
        term: "NuGet Package",
        definition: {
          ar: "حزمة مكتبة خارجية بإصدار مثبّت تُعلن في `csproj` وتُستعاد مع اعتمادياتها المتعدية إلى ذاكرة محلية مشتركة.",
          en: "An external library package with a pinned version declared in csproj and restored with its transitive dependencies into a shared local cache.",
        },
      },
      {
        term: "Namespace",
        definition: {
          ar: "تنظيم منطقي للأنواع يمنحها عنوانًا كاملًا يمنع تصادم الأسماء، ويُستورد بـ`using` ويُكتب حديثًا على مستوى الملف.",
          en: "Logical organization of types giving them a full address preventing name collisions, imported with using and written file-scoped in modern style.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-toolchain-first-program-demo.js
// يحاكي حلقة dotnet CLI: new وbuild وrun وtest وpublish.

const project = {
  name: "SanadApp.Cli",
  targetFramework: "net8.0",
  nullable: "enable",
  implicitUsings: "enable",
  packages: [],
  references: ["SanadApp.Core"],
};
console.log("csproj contract:", JSON.stringify(project));

// حلقة أوامر بنتائجها.
const steps = [
  ["dotnet new sln", "solution created"],
  ["dotnet new console", "project + Program.cs generated"],
  ["dotnet sln add", "project joined to solution"],
  ["dotnet add reference", "library linked at compile time"],
  ["dotnet build", "0 warnings, 0 errors"],
  ["dotnet run -- Sara", "Hello, Sara!"],
  ["dotnet test", "all tests passed"],
  ["dotnet publish -c Release", "deployable output ready"],
];
for (const step of steps) {
  console.log("$ " + step[0] + "  ->  " + step[1]);
}

// تمرير الوسائط: كل ما بعد -- يخص التطبيق.
const cliArgs = ["run", "--", "Sara", "--verbose"];
const appArgs = cliArgs.slice(cliArgs.indexOf("--") + 1);
console.log("app args:", appArgs.join(", "));

// فحوص انضباط NuGet.
function auditPackage(name, version, publisherKnown) {
  const pinned = /^[0-9]+\\.[0-9]+\\.[0-9]+$/.test(version);
  return name + "@" + version + " pinned=" + pinned + " trusted=" + publisherKnown;
}
console.log(auditPackage("Serilog", "4.0.0", true));
console.log(auditPackage("Serilogg", "*", false));`,
    quiz: [
      {
        questionAr:
          "ثبّت زميل وقت تشغيل `.NET` فقط ثم فشل `dotnet new console` عنده رغم أن `dotnet --info` يعمل. ما التفسير والإصلاح؟",
        questionEn:
          "A colleague installed only the .NET runtime, then dotnet new console fails although dotnet --info works. What is the explanation and fix?",
        optionsAr: [
          "القوالب تحتاج اتصال إنترنت دائمًا؛ أعد المحاولة متصلًا",
          "وقت التشغيل يشغّل ولا يبني؛ ثبّت حزمة `SDK` الكاملة وتحقق بـ`dotnet --list-sdks`",
          "اسم المشروع محجوز؛ غيّر اسم المجلد",
          "الأمر تغيّر في الإصدارات الحديثة إلى `dotnet create`",
        ],
        optionsEn: [
          "Templates always need internet; retry while connected",
          "The runtime runs but does not build; install the full SDK and verify with dotnet --list-sdks",
          "The project name is reserved; rename the folder",
          "The command changed in modern versions to dotnet create",
        ],
        answer: 1,
        explanationAr:
          "`SDK` وحده يحمل المترجم والقوالب وأدوات البناء؛ وقت التشغيل المجرد يشغّل تطبيقات جاهزة فقط.",
        explanationEn:
          "Only the SDK carries the compiler, templates, and build tools; the bare runtime merely executes ready applications.",
      },
      {
        questionAr:
          "مشروع يبنى عند مطوّر ويفشل عند آخر برسائل غريبة، والفرق الوحيد إصدار `SDK` على الجهازين. ما الحل المهني الدائم؟",
        questionEn:
          "A project builds for one developer and fails strangely for another, the only difference being SDK version on their machines. What is the permanent professional fix?",
        optionsAr: [
          "توثيق الإصدار المطلوب في ملف `README` والاعتماد على انضباط الفريق",
          "منع تحديث `SDK` على كل الأجهزة نهائيًا",
          "حذف مجلدي `bin` و`obj` قبل كل بناء عند الجميع",
          "ملف `global.json` في جذر المستودع يثبّت إصدار `SDK` فيبني الجميع بالأدوات نفسها",
        ],
        optionsEn: [
          "Document the required version in README and rely on team discipline",
          "Ban SDK updates on all machines forever",
          "Delete bin and obj before every build for everyone",
          "A global.json at the repository root pinning the SDK version so everyone builds with the same tools",
        ],
        answer: 3,
        explanationAr:
          "`global.json` يجعل اختيار `SDK` جزءًا من المستودع لا من ذاكرة الأفراد، فيتطابق البناء محليًا وفي خط التكامل المستمر.",
        explanationEn:
          "global.json makes SDK selection part of the repository, not individual memory, so builds match locally and in continuous integration.",
      },
      {
        questionAr:
          "تحتاج تحويل كائنات إلى `JSON` فاقترح زميل إضافة حزمة خارجية مشهورة فورًا. ما القرار الأصح مهنيًا؟",
        questionEn:
          "You need to convert objects to JSON and a colleague suggests immediately adding a famous external package. What is the soundest professional decision?",
        optionsAr: [
          "استخدام `System.Text.Json` المدمج في المكتبة القياسية أولًا؛ لا اعتماد خارجي ما دامت الحاجة مغطاة",
          "إضافة الحزمة؛ المشهورة دائمًا أفضل من المدمج",
          "كتابة محوّل `JSON` يدويًا لتجنب أي اعتماد",
          "إضافة حزمتين ومقارنتهما في الإنتاج",
        ],
        optionsEn: [
          "Use built-in System.Text.Json from the standard library first; no external dependency while the need is covered",
          "Add the package; famous is always better than built-in",
          "Hand-write a JSON converter to avoid any dependency",
          "Add two packages and compare them in production",
        ],
        answer: 0,
        explanationAr:
          "كل حزمة اعتماد وصيانة ومخاطرة سلسلة توريد؛ المكتبة القياسية الحديثة تغطي `JSON` بكفاءة عالية فلا مبرر للخارجي.",
        explanationEn:
          "Every package is dependency, maintenance, and supply-chain risk; the modern standard library covers JSON efficiently, so external is unjustified.",
      },
      {
        questionAr:
          "أضفت ملف `.cs` جديدًا إلى مجلد المشروع فظهر في البناء دون تعديل `csproj`، ودهش زميل قادم من أدوات قديمة. ما التفسير؟",
        questionEn:
          "You add a new .cs file to the project folder and it joins the build without editing csproj, surprising a colleague from legacy tools. What is the explanation?",
        optionsAr: [
          "المحرر عدّل `csproj` سرًا عند إنشاء الملف",
          "البناء يترجم كل ملفات القرص الصلب احتياطًا",
          "مشاريع `SDK` الحديثة تضمّن ملفات `.cs` تحت مجلدها بنمط شامل (`Globbing`) افتراضيًا دون قائمة صريحة",
          "الملف الجديد فارغ فلا يحتاج إعلانًا",
        ],
        optionsEn: [
          "The editor secretly edited csproj when creating the file",
          "The build compiles every file on the hard disk just in case",
          "Modern SDK projects include .cs files under their folder by globbing by default, with no explicit list",
          "The new file is empty so needs no declaration",
        ],
        answer: 2,
        explanationAr:
          "التضمين الشامل الافتراضي يلغي قوائم الملفات اليدوية ومشاكلها؛ الاستثناء الصريح يكون عند الحاجة فقط بعناصر إزالة.",
        explanationEn:
          "Default globbing eliminates manual file lists and their problems; explicit exclusion is needed only in special cases via remove elements.",
      },
    ],
  },
  {
    slug: "csharp-types-nullable-strings",
    titleAr:
      "الأنواع الأساسية والعدم والسلاسل: `var`، وأنواع المرجع القابلة للعدم، و`string` و`StringBuilder` والاستيفاء، و`decimal` مقابل `double`، والتحويلات الآمنة",
    titleEn:
      "Core types, nullability, and strings: var, nullable reference types, string and StringBuilder with interpolation, decimal vs double, and safe conversions",
    summaryAr:
      "بعد أن بنيت أول مشروع، حان إتقان مادة اللغة اليومية: الأنواع الأساسية (`Built-in Types`) من `int` و`long` و`double` و`decimal` و`bool` و`char`، ومتى تختار كلًا منها بوعي بالمدى والدقة والكلفة. نفهم `var` استنتاجًا نوعيًا وقت الترجمة لا نوعًا ديناميكيًا، وأنواع المرجع القابلة للعدم (`Nullable Reference Types`) التي حوّلت `null` من فخ وقت تشغيل إلى تحذير وقت ترجمة، والفرق بين `string?` و`int?`. ثم السلاسل بعمق: `string` غير قابل للتعديل (`Immutable`)، والاستيفاء (`Interpolation`) وتنسيق الأرقام والتواريخ والثقافات، و`StringBuilder` لبناء النصوص المتكرر دون تخصيصات مهدرة. ونحسم معركة المال: `decimal` للعملات بدقة عشرية تامة مقابل `double` للقياسات العلمية، ولماذا جمع `0.1 + 0.2` لا يساوي `0.3` في الثنائي. ونختم بالتحويلات الآمنة: `Parse` و`TryParse` و`Convert` والتحويلات الضمنية والصريحة وفحص الفيض بـ`checked`.",
    summaryEn:
      "After building your first project, it is time to master the language's daily material: built-in types from int and long to double, decimal, bool, and char, and when to choose each with awareness of range, precision, and cost. We understand var as compile-time type inference, not a dynamic type, and nullable reference types that turned null from a runtime trap into a compile-time warning, plus the difference between string? and int?. Then strings in depth: immutable string, interpolation and formatting of numbers, dates, and cultures, and StringBuilder for repeated text building without wasteful allocations. We settle the money battle: decimal for currency with exact decimal precision versus double for scientific measurement, and why 0.1 + 0.2 does not equal 0.3 in binary. We close with safe conversions: Parse, TryParse, Convert, implicit and explicit casts, and overflow checking with checked.",
    duration: "130 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/builtin-types/built-in-types",
    prerequisitesAr: [
      "الدرسان السابقان: النموذج الذهني لأنواع القيمة والمرجع، وبناء مشروع وتشغيله بـ`dotnet CLI`؛ سنكتب كودًا داخل مشروع يعمل.",
      "إلمام بمفهوم الأنواع من أي لغة سابقة، وراحة مع فكرة أن لكل نوع مدى قيم محدودًا قد يفيض.",
      "لا حاجة لخبرة سابقة بـ`nullable` أو تنسيق الثقافات؛ يبدآن هنا من الصفر بأمثلة عملية.",
    ],
    prerequisitesEn: [
      "The previous two lessons: the value vs reference mental model, and building and running a project with the dotnet CLI; we write code inside a working project.",
      "Familiarity with the concept of types from any prior language, and comfort with each type having a finite value range that can overflow.",
      "No prior nullable or culture-formatting experience needed; both start here from zero with practical examples.",
    ],
    objectivesAr: [
      "اختيار النوع الأساسي الصحيح لكل بيانات: أعداد صحيحة بمداها، و`decimal` للمال، و`double` للقياس، و`bool` و`char` و`DateTime` و`Guid` في مواضعها.",
      "استخدام `var` بذوق مهني: متى يوضح الكود ومتى يخفي النوع، وفهم أنه استنتاج وقت ترجمة بأنواع صارمة كاملة.",
      "تطبيق أنواع المرجع القابلة للعدم: إعلان `string?` والتعامل الآمن بـ`?.` و`??` وفحص `is not null` دون إسكات التحذيرات بـ`!` إلا بمبرر.",
      "بناء النصوص احترافيًا: استيفاء وتنسيق أرقام وتواريخ بثقافة محددة، و`StringBuilder` للحلقات، وفهم عدم قابلية `string` للتعديل.",
      "تنفيذ تحويلات آمنة بـ`TryParse` وفحص الفيض بـ`checked`، والتمييز بين التحويل الضمني الآمن والصريح الخطير.",
    ],
    objectivesEn: [
      "Choose the right built-in type for each data: integers by range, decimal for money, double for measurement, and bool, char, DateTime, and Guid in their places.",
      "Use var with professional taste: when it clarifies code and when it hides the type, understanding it as compile-time inference with full strict typing.",
      "Apply nullable reference types: declaring string? and handling safely with ?. and ?? and is not null checks, without silencing warnings with ! except when justified.",
      "Build text professionally: interpolation and culture-aware number and date formatting, StringBuilder for loops, and understanding string immutability.",
      "Perform safe conversions with TryParse and overflow checking with checked, distinguishing safe implicit casts from dangerous explicit ones.",
    ],
    explanationAr: [
      "الأنواع الأساسية في `C#` أسماء مستعارة لأنواع مكتبة `BCL`: `int` هو `System.Int32`، و`string` هو `System.String`، وكلها أنواع قيمة عدا `string` و`object`. اختيار العدد الصحيح قرار مدى: `byte` للبيانات الثنائية، و`int` الافتراضي للعدّ والفهارس بمدى ملياري، و`long` للمعرفات والطوابع الزمنية وما يتجاوز المليارين. الأعداد العشرية ثلاثية: `float` و`double` ثنائيا التمثيل سريعان بعتاد المعالج لكنهما تقريبيان، و`decimal` عشري التمثيل أبطأ برمجيًا لكنه دقيق للكسور العشرية. `bool` قيمتاه `true` و`false` فقط بلا تحويل ضمني من أعداد كما في `C`، و`char` وحدة `UTF-16` واحدة لا حرفًا مرئيًا بالضرورة. وفوق الأساسيات أنواع مكتبة يومية: `DateTime` و`DateOnly` و`TimeSpan` للزمن، و`Guid` للمعرفات الفريدة، و`DateTimeOffset` حين تهم المنطقة الزمنية فعلًا. القاعدة الذهبية: اختر أضيق نوع يعبّر عن مجال بياناتك بصدق، فالنوع وثيقة وفحص معًا.",
      "`var` ليست نوعًا ديناميكيًا كما في لغات التفسير؛ المترجم يستنتج النوع من قيمة التهيئة وقت الترجمة ويثبّته، فالمتغير صارم النوع تمامًا وكل فحوص الترجمة تعمل. ذوق الاستخدام مهني: `var` حين النوع واضح من الطرف الأيمن كـ`new List<int>()` أو نتيجة دالة معلومة، ونوع صريح حين يخفي الاستنتاج معلومة مهمة كأعداد قد تلتبس بين `int` و`long` أو واجهات مجردة. أما **أنواع المرجع القابلة للعدم** فثورة سلامة: بتفعيل `Nullable` يصبح `string` وعدًا بألا يكون `null` أبدًا، و`string?` إعلان صريح باحتمال العدم يطالبك المترجم بمعالجته قبل الاستخدام، فتحذيرات `CS8600` وما شابهها أخطاء `NullReferenceException` مستقبلية مكشوفة مبكرًا. عاملها كأخطاء لا ضجيجًا، ولا تسكتها بعلامة `!` (`Null-Forgiving`) إلا حيث تملك برهانًا لا يراه المترجم وتوثّقه بتعليق. وبالمقابل `int?` نوع قيمة مغلف في `Nullable<int>` له `HasValue` و`Value`، آلية مختلفة تمامًا عن `string?` رغم تشابه الصياغة.",
      'السلسلة `string` **غير قابلة للتعديل**: كل عملية لصق أو استبدال تنشئ سلسلة جديدة وتترك القديمة للجامع، وهو أمان دلالي يكلّف تخصيصات عند التكرار. لصق قليل بالاستيفاء `$"..."` مقروء وآمن، وتنسيقاته قوية: `{price:C}` عملة، و`{ratio:P1}` نسبة، و`{date:yyyy-MM-dd}` تاريخ، مع ثقافة (`CultureInfo`) تحدد الفواصل والرموز — وانتبه: تنسيق بثقافة جهاز المستخدم للعرض، وبثقافة ثابتة (`InvariantCulture`) للبيانات والتخزين والتبادل، والخلط بينهما مصدر أخطاء عالمية شهيرة. وحين تبني نصًا في حلقة آلاف المرات فـ`StringBuilder` مخزن قابل للتعديل يضيف دون نسخ متكرر، ثم `ToString()` مرة واحدة في النهاية؛ الفرق أداءً قد يكون مئات الأضعاف. وتذكّر أن مقارنة السلاسل بـ`==` تقارن المحتوى، وأن المقارنة الحساسة للثقافة (`StringComparison`) قرار يجب أن يكون واعيًا خاصة في البحث والأمان.',
      "معركة `decimal` و`double` تحسمها طبيعة البيانات لا السرعة: `double` يمثل الكسور بثنائي تقريبي فـ`0.1` لا يُخزَّن بدقة، وجمعه يراكم خطأ يظهر في فواتير وأرصدة لا تقبل التقريب العشوائي. `decimal` يمثل الكسر العشري بدقة تامة حتى 28 رقمًا معنويًا، وهو نوع المال والمحاسبة والفوترة بلا منازع، وثمنه سرعة أقل وحجم أكبر لا يهمان في منطق الأعمال. أما القياسات العلمية والرسوميات والإحصاء فـ`double` ملكها بسرعة العتاد ومداه الهائل. والتحويلات بين الأنواع عقد أمان: الضمنية (`int` إلى `long`) آمنة بلا فقد، والصريحة (`double` إلى `int`) تقطع الكسر وتحتاج قصدًا، والفيض الصامت يلفّ القيمة حول المدى في سياق غير مفحوص؛ كلمة `checked` تجعل الفيض استثناءً مكشوفًا بدل رقم فاسد صامت. وتحويل النصوص بأمان يكون بـ`TryParse` الذي يبلّغ الفشل بقيمة منطقية لا باستثناء، وهو النمط الصحيح لأي إدخال مستخدم.",
    ],
    explanationEn: [
      "Built-in types in C# are aliases for BCL library types: int is System.Int32, string is System.String, and all are value types except string and object. Choosing an integer is a range decision: byte for binary data, int the default for counting and indexes with a two-billion range, long for identifiers, timestamps, and anything beyond two billion. Floating point is a trio: float and double are binary-represented, hardware-fast, but approximate; decimal is decimal-represented, slower in software, but exact for decimal fractions. bool has only true and false with no implicit conversion from numbers as in C, and char is one UTF-16 code unit, not necessarily a visible character. Above the basics sit daily library types: DateTime, DateOnly, and TimeSpan for time, Guid for unique identifiers, and DateTimeOffset when time zone truly matters. The golden rule: choose the narrowest type honestly expressing your data's domain; a type is documentation and checking together.",
      "var is not a dynamic type as in interpreted languages; the compiler infers the type from the initializer at compile time and fixes it, so the variable is fully strictly typed and every compile check applies. Usage is professional taste: var when the type is obvious from the right-hand side such as new List<int>() or a known method result, and an explicit type when inference would hide important information such as numbers ambiguous between int and long or abstract interfaces. **Nullable reference types** are a safety revolution: with Nullable enabled, string is a promise of never null, and string? is an explicit declaration of possible nullness the compiler demands you handle before use, so warnings like CS8600 are future NullReferenceExceptions caught early. Treat them as errors, not noise, and silence them with the ! null-forgiving operator only where you hold proof the compiler cannot see, documented in a comment. By contrast int? is a value type wrapped in Nullable<int> with HasValue and Value—a completely different mechanism from string? despite similar syntax.",
      'The string type is **immutable**: every concatenation or replacement creates a new string and leaves the old one to the GC, a semantic safety costing allocations under repetition. A little concatenation via interpolation $"..." is readable and safe, and its formats are powerful: {price:C} currency, {ratio:P1} percent, {date:yyyy-MM-dd} date, with a CultureInfo determining separators and symbols—and note: format with the user\'s culture for display, with InvariantCulture for data, storage, and exchange; confusing them is a famous source of global bugs. When building text in a loop thousands of times, StringBuilder is a mutable buffer appending without repeated copying, with one ToString() at the end; the performance difference can be hundreds of times. Remember string comparison with == compares content, and culture-sensitive comparison (StringComparison) is a decision to make consciously, especially in search and security.',
      "The decimal versus double battle is settled by data nature, not speed: double represents fractions in approximate binary, so 0.1 is not stored exactly and summation accumulates error that surfaces in invoices and balances intolerant of random rounding. decimal represents decimal fractions exactly up to 28 significant digits and is the undisputed type of money, accounting, and billing; its price of lower speed and larger size is irrelevant in business logic. Scientific measurement, graphics, and statistics belong to double with hardware speed and vast range. Conversions between types are a safety contract: implicit ones (int to long) are lossless, explicit ones (double to int) truncate the fraction and require intent, and silent overflow wraps values around the range in unchecked contexts; the checked keyword turns overflow into a caught exception instead of a silently corrupt number. Converting text safely uses TryParse, reporting failure as a boolean rather than an exception—the correct pattern for any user input.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار النوع والعدم الصريح: بيانات تصف نفسها",
          en: "Choosing types and explicit nullability: data that describes itself",
        },
        paragraphs: {
          ar: [
            "صمّم بيانات طالب كمثال: معرف `long` لأنه قد يتجاوز المليارين عبر سنوات، واسم `string` غير قابل للعدم لأن الطالب بلا اسم خطأ بيانات لا حالة مشروعة، وبريد اختياري `string?` لأن غيابه حالة حقيقية يجب أن يعالجها كل مستهلك، ورصيد `decimal` لأنه مال، ومعدل `double` لأنه قياس تقريبي مقبول. كل اختيار هنا وثيقة: قارئ الكود يعرف المجال والاحتمالات دون تعليق واحد، والمترجم يفرض العقد عند كل استخدام. هذه هي فلسفة الأنواع في `C#` الحديثة: ادفع كلفة التفكير مرة عند الإعلان، واجنِ فحصًا مجانيًا عند كل استعمال لاحق.",
            "والتعامل مع العدم له أدوات دقيقة: `?.` للوصول الآمن يعيد `null` بدل الانهيار، و`??` لقيمة بديلة عند العدم، و`??=` للإسناد عند العدم فقط، ونمط `is not null` للفحص الذي يفهمه تحليل المترجم فيضيّق النوع بعده. تجنب الفخين: إسكات التحذيرات بـ`!` روتينيًا فيلغي فائدة النظام كله، وتحويل كل شيء إلى قابل للعدم خوفًا فتغرق المستهلكين بفحوص لا معنى لها. الصدق في الإعلان هو الحل: ما قد يكون غائبًا أعلنه `?`، وما لا يجوز غيابه اتركه وعدًا يفرضه المترجم على المنتجين والمستهلكين معًا.",
          ],
          en: [
            "Design student data as an example: a long identifier because it may exceed two billion over years, a non-nullable string name because a nameless student is a data error, not a legitimate state, an optional string? email because its absence is a real state every consumer must handle, a decimal balance because it is money, and a double average because it is an acceptably approximate measurement. Every choice here is documentation: the code reader knows the domain and possibilities without a single comment, and the compiler enforces the contract at every use. This is modern C# type philosophy: pay the thinking cost once at declaration, harvest free checking at every later use.",
            "Handling null has precise tools: ?. for safe access returning null instead of crashing, ?? for a fallback value, ??= for assign-only-if-null, and the is not null pattern the compiler's flow analysis understands to narrow the type afterwards. Avoid two traps: routinely silencing warnings with !, which cancels the whole system's benefit, and making everything nullable out of fear, drowning consumers in meaningless checks. Honesty in declaration is the solution: what may be absent declare with ?, and what must never be absent leave as a promise the compiler enforces on producers and consumers alike.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `long studentId = 9_876_543_210L;      // خارج نطاق int
string name = "Sara Ahmed";           // وعد: أبدًا null
string? email = null;                 // صادق: قد يكون غائبًا
decimal balance = 1_250.75m;          // مال: decimal، لاحظ حرف m
double average = 87.456;              // قياس: double

string contact = email ?? "no email on file";
int? emailLength = email?.Length;     // وصول آمن، بلا انهيار
Console.WriteLine($"#{studentId} {name} | {contact}");
Console.WriteLine($"balance={balance:C} average={average:F1}");
Console.WriteLine($"email length: {emailLength?.ToString() ?? "n/a"}");

if (email is not null)
{
    Console.WriteLine($"sending to {email.ToUpperInvariant()}");
}`,
          explanation: {
            ar: "كل نوع يعلن مجاله وصدقه عن العدم، وأدوات `??` و`?.` و`is not null` تعالج الغياب دون انهيار ودون إسكات تحذيرات.",
            en: "Each type declares its domain and honesty about null, and ??, ?., and is not null handle absence without crashing and without silencing warnings.",
          },
          expectedOutput:
            "Student id and name with 'no email on file', balance formatted as currency, average with one decimal, email length n/a, and no sending line.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: لاحقة `m` في `decimal` ليست زخرفة",
            en: "Note: the m suffix on decimal is not decoration",
          },
          body: {
            ar: "العدد `1.5` دون لاحقة نوعه `double`، وإسناده إلى `decimal` خطأ ترجمة مقصود يحميك من تلوث المال بتقريب ثنائي. اكتب `1.5m` دائمًا للمبالغ، و`L` للأعداد الطويلة حين تتجاوز مدى `int`.",
            en: "The literal 1.5 without a suffix is double, and assigning it to decimal is a deliberate compile error protecting money from binary rounding contamination. Always write 1.5m for amounts, and L for long literals خارج نطاق int.",
          },
        },
      },
      {
        title: {
          ar: "السلاسل باحتراف: استيفاء وتنسيق وثقافة وبناء متكرر",
          en: "Strings professionally: interpolation, formatting, culture, and repeated building",
        },
        paragraphs: {
          ar: [
            'الاستيفاء `$"..."` هو بناء النص الافتراضي: تعبيرات داخل أقواس معقوفة مع تنسيق بعد نقطتين، ومحاذاة بعرض محدد للجداول النصية. لكن التنسيق بلا ثقافة محددة يستخدم ثقافة الجهاز الحالي، فتظهر الفاصلة العشرية نقطة أو فاصلة بحسب بلد المستخدم — مرغوب في العرض، كارثي في ملف بيانات يُقرأ آليًا. القاعدة: عرض للمستخدم بثقافته، وتخزين وتبادل وبروتوكولات بـ`InvariantCulture` صراحة، وتواريخ التبادل بصيغة `ISO 8601` ‏(`yyyy-MM-ddTHH:mm:ssZ`). وحين يأتي النص من مستخدم ويُعرض في `HTML` أو `SQL` فالهروب والتمثيل المعاملي واجب أمني سنفصّله في وحدات الويب، لا لصق سلاسل أبدًا.',
            "والبناء المتكرر قصة أداء: لصق سلسلة في حلقة عشرة آلاف مرة ينشئ عشرة آلاف سلسلة وسيطة تُنسخ وتُجمع، بكلفة تربيعية تقريبًا. `StringBuilder` يحتفظ بمخزن قابل للنمو يضيف في مكانه، فتكون الكلفة خطية. القاعدة العملية: لصق مرتين أو ثلاث بالاستيفاء، وبناء حلقي أو تجميع أجزاء كثيرة بـ`StringBuilder`، وضمّ مجموعة سلاسل بـ`string.Join` الذي يحسب الحجم مرة واحدة. ولا تنسَ أن `string` مرجع رغم سلوكه القيمي في المقارنة، وأن تمريره آمن دائمًا لعدم قابليته للتعديل — مشاركة بلا خوف من تعديل خفي.",
          ],
          en: [
            'Interpolation $"..." is the default text building: expressions in braces with format after a colon, and alignment with fixed width for text tables. But formatting without a specified culture uses the current machine culture, so the decimal separator appears as dot or comma by user country—desirable in display, catastrophic in a machine-read data file. The rule: display to the user in their culture, store, exchange, and protocol-format with InvariantCulture explicitly, and exchange dates in ISO 8601 form (yyyy-MM-ddTHH:mm:ssZ). When text comes from a user and is shown in HTML or SQL, escaping and parameterization are a security duty detailed in web units—never string concatenation.',
            "Repeated building is a performance story: concatenating a string in a loop ten thousand times creates ten thousand intermediate strings copied and collected, at roughly quadratic cost. StringBuilder keeps a growable buffer appending in place, making cost linear. The practical rule: two or three concatenations by interpolation, loop building or many parts by StringBuilder, joining a collection of strings by string.Join which sizes once. And remember string is a reference despite value-like comparison behavior, and passing it is always safe due to immutability—sharing with no fear of hidden mutation.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Globalization;
using System.Text;

decimal price = 1234.5m;
var day = new DateTime(2026, 12, 27);

// العرض: ثقافة المستخدم. التبادل: ثابت invariant، صريح دائمًا.
Console.WriteLine(price.ToString("C", CultureInfo.GetCultureInfo("ar-EG")));
Console.WriteLine(price.ToString("F2", CultureInfo.InvariantCulture));
Console.WriteLine(day.ToString("yyyy-MM-dd", CultureInfo.InvariantCulture));

// بناء متكرر: StringBuilder، كلفة خطية.
var report = new StringBuilder();
for (int i = 1; i <= 3; i++)
{
    report.AppendLine($"Lesson {i}: {i * 20} minutes");
}
Console.Write(report.ToString());
Console.WriteLine(string.Join(" | ", new[] { "C#", ".NET", "Unity" }));`,
          explanation: {
            ar: "تنسيق عرض بثقافة عربية مصرية وتبادل بثقافة ثابتة وتاريخ `ISO`، وبناء حلقي بـ`StringBuilder` وضمّ بـ`Join`؛ كل أداة في موضعها.",
            en: "Display formatting in Egyptian Arabic culture, exchange in invariant culture with ISO date, loop building with StringBuilder, and joining with Join; each tool in its place.",
          },
          expectedOutput:
            "Price formatted as Egyptian currency, then 1234.50, then 2026-12-27, three lesson lines, then C# | .NET | Unity.",
        },
        table: {
          title: {
            ar: "جدول قرار: نوع البيانات وأداة النص",
            en: "Decision table: data type and text tool",
          },
          headers: {
            ar: ["الموقف", "الاختيار", "لماذا", "احذر"],
            en: ["Situation", "Choice", "Why", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "مبلغ أو رصيد أو فاتورة",
                "`decimal` بلاحقة `m`",
                "دقة عشرية تامة بلا تقريب ثنائي",
                "تلوثه بـ`double` واحد يفسد الدقة كلها",
              ],
              cellsEn: [
                "Amount, balance, or invoice",
                "decimal with m suffix",
                "Exact decimal precision, no binary rounding",
                "One double contaminating it ruins all precision",
              ],
            },
            {
              cellsAr: [
                "قياس علمي أو إحداثيات رسومية",
                "`double`",
                "سرعة عتاد ومدى هائل وتقريب مقبول",
                "مقارنة مساواة مباشرة؛ قارن بسماحية `epsilon`",
              ],
              cellsEn: [
                "Scientific measurement or graphics coordinates",
                "double",
                "Hardware speed, vast range, acceptable approximation",
                "Direct equality comparison; compare with an epsilon tolerance",
              ],
            },
            {
              cellsAr: [
                "قيمة قد تكون غائبة فعلًا",
                "`string?` أو `int?`",
                "العدم حالة معلنة يفرض المترجم معالجتها",
                "إسكات التحذير بـ`!` روتينيًا يلغي الحماية",
              ],
              cellsEn: [
                "Value that may genuinely be absent",
                "string? or int?",
                "Absence is a declared state the compiler forces handling of",
                "Routinely silencing warnings with ! cancels the protection",
              ],
            },
            {
              cellsAr: [
                "بناء نص في حلقة كبيرة",
                "`StringBuilder`",
                "كلفة خطية بمخزن قابل للنمو",
                "لصق `+=` الحلقي كلفته تربيعية وتخصيصات مهدرة",
              ],
              cellsEn: [
                "Building text in a large loop",
                "StringBuilder",
                "Linear cost with a growable buffer",
                "Loop += concatenation is quadratic with wasted allocations",
              ],
            },
            {
              cellsAr: [
                "رقم أو تاريخ لملف أو واجهة برمجية",
                "`InvariantCulture` وصيغة `ISO`",
                "قراءة آلية ثابتة مهما كان بلد الجهاز",
                "ثقافة الجهاز في التخزين تفسد البيانات عند النقل",
              ],
              cellsEn: [
                "Number or date for a file or API",
                "InvariantCulture and ISO format",
                "Stable machine reading regardless of device country",
                "Device culture in storage corrupts data when moved",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `0.1 + 0.2 != 0.3` في `double` حقيقة لا خطأ",
            en: "Warning: 0.1 + 0.2 != 0.3 in double is a fact, not a bug",
          },
          body: {
            ar: "الكسور العشرية لا تُمثَّل بدقة في الثنائي، فالمجموع يختلف بجزء ضئيل يظهر عند المقارنة المباشرة. قارن `double` بسماحية، واستخدم `decimal` حيث المساواة العشرية التامة مطلب محاسبي.",
            en: "Decimal fractions have no exact binary representation, so the sum differs by a tiny amount surfacing in direct comparison. Compare double with tolerance, and use decimal where exact decimal equality is an accounting requirement.",
          },
        },
      },
      {
        title: {
          ar: "التحويلات الآمنة: من نص المستخدم إلى قيم موثوقة",
          en: "Safe conversions: from user text to trusted values",
        },
        paragraphs: {
          ar: [
            "كل إدخال خارجي نص حتى يثبت العكس: نموذج ويب، ووسيط سطر أوامر، وسطر ملف. تحويله بـ`int.Parse` يرمي استثناء عند أول حرف غريب، والاستثناءات للظروف الاستثنائية لا لتدفق تحقق متوقع. النمط الصحيح `int.TryParse` يعيد نجاحًا منطقيًا وقيمة عبر `out`، فتعالج الفشل برسالة واضحة وتعيد الطلب. ولكل نوع رقمي وزمني نسخته: `decimal.TryParse` بثقافة محددة، و`DateTime.TryParseExact` بصيغة صارمة، و`Guid.TryParse` للمعرفات. حدّد الثقافة دائمًا عند تحليل أرقام من مصادر آلية، فالنص `1.234` يعني ألفًا ومئتين في ثقافة وواحدًا وكسرًا في أخرى.",
            "وبين الأنواع الرقمية نفسها، التحويل الضمني آمن حين لا فقد: `int` إلى `long` إلى `decimal` مسار صاعد لا يخسر. التحويل الصريح بقوسين `(int)doubleValue` يقطع الكسر نحو الصفر ويلفّ عند الفيض في سياق غير مفحوص، فلا تستخدمه إلا بقصد وفحص مدى سابق. كلمة `checked` حول عملية حسابية تجعل الفيض استثناء `OverflowException` مكشوفًا، وهي واجبة في حسابات مالية وعدّادات أمان. وأداة `Convert` تتعامل مع `null` بتحويله صفرًا أو قيمة افتراضية، وهو تساهل قد يخفي خطأ بيانات؛ فضّل `TryParse` الصريح الذي يجبرك على قرار عند الفشل والغياب معًا.",
          ],
          en: [
            "All external input is text until proven otherwise: a web form, a command-line argument, a file line. Converting with int.Parse throws an exception at the first strange character, and exceptions are for exceptional circumstances, not expected validation flow. The correct pattern int.TryParse returns a boolean success and a value via out, so you handle failure with a clear message and re-prompt. Every numeric and time type has its version: decimal.TryParse with a specified culture, DateTime.TryParseExact with a strict format, Guid.TryParse for identifiers. Always specify culture when parsing numbers from machine sources, because the text 1.234 means one thousand two hundred in one culture and one-and-a-fraction in another.",
            "Between numeric types themselves, implicit conversion is safe when lossless: int to long to decimal is an ascending path losing nothing. Explicit cast with parentheses (int)doubleValue truncates toward zero and wraps on overflow in unchecked contexts, so use it only with intent and a prior range check. The checked keyword around arithmetic turns overflow into a caught OverflowException, mandatory in financial calculations and safety counters. The Convert tool treats null as zero or default, a leniency that may hide data errors; prefer explicit TryParse forcing a decision on both failure and absence.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `using System.Globalization;

string[] inputs = { "42", "  7 ", "abc", "99999999999999999999", "" };
foreach (string raw in inputs)
{
    bool ok = int.TryParse(raw, NumberStyles.Integer,
                           CultureInfo.InvariantCulture, out int value);
    Console.WriteLine(ok ? $"'{raw}' -> {value}" : $"'{raw}' -> invalid");
}

// فيض: التفاف صامت مقابل استثناء checked.
int big = int.MaxValue;
try
{
    int wrapped = checked(big + 1);
    Console.WriteLine(wrapped);
}
catch (OverflowException)
{
    Console.WriteLine("overflow caught instead of silent corruption");
}

double ratio = 9.99;
int truncated = (int)ratio;   // صريح: قص الكسر، بقصد
Console.WriteLine($"(int){ratio} = {truncated}");`,
          explanation: {
            ar: "`TryParse` يعالج كل إدخال فاسد دون استثناء، و`checked` يكشف الفيض بدل لفّ صامت، والتحويل الصريح يقطع الكسر بقصد معلن.",
            en: "TryParse handles every bad input without exceptions, checked catches overflow instead of silent wrapping, and the explicit cast truncates by declared intent.",
          },
          expectedOutput:
            "42 and 7 parse successfully, abc, the huge number, and empty are invalid, then overflow caught, then (int)9.99 = 9.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: الاستثناءات للاستثنائي، و`TryParse` للمتوقع",
            en: "Tip: exceptions for the exceptional, TryParse for the expected",
          },
          body: {
            ar: "إدخال مستخدم خاطئ حدث متوقع يوميًا لا ظرف استثنائي؛ معالجته باستثناءات أبطأ وأقبح وتخفي أخطاء حقيقية في الضجيج. احتفظ بالاستثناءات لما لا يجب أن يحدث أبدًا في برنامج صحيح.",
            en: "Wrong user input is a daily expected event, not an exceptional circumstance; handling it with exceptions is slower, uglier, and hides real bugs in noise. Reserve exceptions for what must never happen in a correct program.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: استخدام `double` للمال ثم مطاردة فروق القرش",
          en: "Pitfall: using double for money then chasing penny differences",
        },
        body: {
          ar: "أخطاء التقريب الثنائي تتراكم عبر آلاف العمليات فتختلف المجاميع عن دفاتر المحاسبة بلا سبب ظاهر. المال `decimal` من أول سطر، وتحويله لاحقًا بعد انتشار `double` في النظام جراحة مؤلمة.",
          en: "Binary rounding errors accumulate over thousands of operations so totals diverge from accounting books for no visible reason. Money is decimal from the first line; converting later after double spreads through the system is painful surgery.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: لصق نص المستخدم في استعلام أو صفحة دون هروب",
          en: "Security pitfall: concatenating user text into a query or page without escaping",
        },
        body: {
          ar: "بناء `SQL` أو `HTML` بلصق سلاسل من إدخال مستخدم يفتح حقن `SQL` و`XSS`، أخطر ثغرات الويب تاريخيًا. الاستعلامات معاملية دائمًا، والعرض يهرب المحتوى، والاستيفاء للعرض الداخلي الآمن فقط لا لبناء أوامر.",
          en: "Building SQL or HTML by concatenating user-input strings opens SQL injection and XSS, historically the web's most dangerous flaws. Queries are always parameterized, display escapes content, and interpolation is for safe internal display only, never command building.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: إسكات تحذيرات العدم بعلامة `!` في كل مكان",
          en: "Pitfall: silencing null warnings with ! everywhere",
        },
        body: {
          ar: "علامة `!` تقول للمترجم «ثق بي» دون أي فحص فعلي؛ انتشارها يلغي حماية `nullable` كلها ويعيد انهيارات `NullReferenceException` إلى الإنتاج. أصلح الإعلان أو عالج الاحتمال، واحتفظ بـ`!` لبرهان موثق نادر.",
          en: "The ! operator tells the compiler 'trust me' with no actual check; its spread cancels all nullable protection and returns NullReferenceException crashes to production. Fix the declaration or handle the possibility, reserving ! for rare documented proof.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محوّل عملات آمن بأنواع صحيحة",
          en: "Exercise 1: a safe currency converter with correct types",
        },
        prompt: {
          ar: "اكتب برنامجًا يقرأ مبلغًا وسعر صرف من وسائط سطر الأوامر كنصوص، ويحوّلهما بـ`decimal.TryParse` بثقافة ثابتة، ويرفض القيم السالبة والصفرية برسائل واضحة، ثم يحسب الناتج ويطبعه بتنسيق عملة عربي مصري وبصيغة تبادل ثابتة معًا.",
          en: "Write a program reading an amount and exchange rate from command-line arguments as text, converting them with decimal.TryParse in invariant culture, rejecting negative and zero values with clear messages, then computing the result and printing it in Egyptian Arabic currency format and invariant exchange format together.",
        },
        requirements: {
          ar: [
            "لا `Parse` ولا استثناءات للتحقق؛ كل فشل تحويل أو مدى رسالة واضحة وخروج برمز غير صفري.",
            "كل الحساب بـ`decimal` ولاحقة `m` حيث يلزم، ولا `double` في أي خطوة مالية.",
            "الخرج مزدوج: عرض بثقافة `ar-EG` وتبادل بـ`InvariantCulture` بصيغة `F2`.",
          ],
          en: [
            "No Parse and no exceptions for validation; every conversion or range failure is a clear message and non-zero exit code.",
            "All arithmetic in decimal with m suffix where needed, and no double in any financial step.",
            "Dual output: display in ar-EG culture and exchange in InvariantCulture with F2 format.",
          ],
        },
        hint: {
          ar: "تحقق من عدد الوسائط أولًا، ثم حوّل كلًا على حدة لتعرف أيهما فشل، واجعل دالة التحويل تعيد `decimal?` فيكون العدم إشارة فشل صريحة يعالجها المستدعي.",
          en: "Check argument count first, convert each separately to know which failed, and let the conversion helper return decimal? so null is an explicit failure signal the caller handles.",
        },
        solution: {
          language: "csharp",
          code: `using System.Globalization;

if (args.Length != 2)
{
    Console.Error.WriteLine("Usage: convert <amount> <rate>");
    return 1;
}

decimal? ParseMoney(string raw) =>
    decimal.TryParse(raw, NumberStyles.Number,
                     CultureInfo.InvariantCulture, out decimal v) && v > 0
        ? v
        : null;

decimal? amount = ParseMoney(args[0]);
decimal? rate = ParseMoney(args[1]);
if (amount is null || rate is null)
{
    Console.Error.WriteLine("Amount and rate must be positive numbers.");
    return 1;
}

decimal result = amount.Value * rate.Value;
Console.WriteLine(result.ToString("C", CultureInfo.GetCultureInfo("ar-EG")));
Console.WriteLine(result.ToString("F2", CultureInfo.InvariantCulture));
return 0;`,
          explanation: {
            ar: "التحويل الآمن والتحقق من المدى والعدم الصريح يجعل كل إدخال فاسد رسالة لا انهيارًا، والحساب العشري التام يحفظ المال من تقريب ثنائي.",
            en: "Safe conversion, range validation, and explicit nullability turn every bad input into a message, not a crash, and exact decimal arithmetic protects money from binary rounding.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تقرير نصي كبير بلا تخصيصات مهدرة",
          en: "Exercise 2: a large text report without wasted allocations",
        },
        prompt: {
          ar: "ولّد تقريرًا من ألف سطر دروس بأسماء ودقائق وحالة إتمام، مرة بلصق سلاسل في حلقة ومرة بـ`StringBuilder`، وقارن الزمن وعدد الأحرف، ثم أعد كتابة النسخة الفائزة بتنسيق محاذاة أعمدة واستيفاء داخل الباني.",
          en: "Generate a thousand-line lesson report with names, minutes, and completion status, once by string concatenation in a loop and once with StringBuilder, compare time and character count, then rewrite the winning version with column alignment formatting and interpolation inside the builder.",
        },
        requirements: {
          ar: [
            "قياس زمني بـ`Stopwatch` لكل نسخة وطباعة النتيجتين وعدد أحرف متطابق يثبت تساوي الخرج.",
            "النسخة النهائية `StringBuilder` بسعة ابتدائية مقدرة تجنبًا لإعادة تخصيص المخزن.",
            "محاذاة أعمدة بعرض ثابت في الاستيفاء حتى تصطف الدقائق والحالة بصريًا.",
          ],
          en: [
            "Stopwatch timing for each version, printing both results and identical character counts proving equal output.",
            "The final version uses StringBuilder with an estimated initial capacity avoiding buffer reallocation.",
            "Fixed-width column alignment in interpolation so minutes and status line up visually.",
          ],
        },
        hint: {
          ar: "قدّر السعة بضرب عدد الأسطر في متوسط طول السطر، واستخدم `AppendLine` مع استيفاء محاذاة مثل `{minutes,4}` لعرض أربعة أحرف بمحاذاة يمين.",
          en: "Estimate capacity as line count times average line length, and use AppendLine with alignment interpolation such as {minutes,4} for right-aligned width four.",
        },
        solution: {
          language: "csharp",
          code: `using System.Diagnostics;
using System.Text;

string BuildSlow()
{
    string text = "";
    for (int i = 1; i <= 1000; i++)
        text += $"Lesson {i}: {20 + i % 40} minutes\\n";
    return text;
}

string BuildFast()
{
    var sb = new StringBuilder(capacity: 1000 * 28);
    for (int i = 1; i <= 1000; i++)
        sb.AppendLine($"Lesson {i,4}: {20 + i % 40,3} minutes");
    return sb.ToString();
}

var watch = Stopwatch.StartNew();
string slow = BuildSlow();
watch.Stop();
Console.WriteLine($"concat: {watch.ElapsedMilliseconds} ms, {slow.Length} chars");

watch.Restart();
string fast = BuildFast();
watch.Stop();
Console.WriteLine($"builder: {watch.ElapsedMilliseconds} ms, {fast.Length} chars");`,
          explanation: {
            ar: "اللصق الحلقي ينسخ النص المتراكم كل مرة بكلفة تربيعية، والباني يضيف في مخزن واحد بكلفة خطية؛ القياس يجعل الفرق مرئيًا لا نظريًا.",
            en: "Loop concatenation copies the accumulated text every time at quadratic cost, while the builder appends into one buffer at linear cost; measurement makes the difference visible, not theoretical.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اختر أضيق نوع يصف بياناتك بصدق: `long` للمعرفات، و`decimal` للمال، و`double` للقياس، و`bool` بلا تحويلات خفية.",
      "`var` استنتاج وقت ترجمة بأنواع صارمة، يستخدم حين النوع واضح ويُترك حين يخفي معلومة مهمة.",
      "أنواع `nullable` تجعل العدم إعلانًا صريحًا يفحصه المترجم؛ عالج الاحتمال ولا تسكته بـ`!` روتينيًا.",
      "السلاسل غير قابلة للتعديل: استيفاء للصق القليل، و`StringBuilder` للبناء الحلقي، وثقافة ثابتة للتبادل وعرض بثقافة المستخدم.",
      "التحويل الآمن بـ`TryParse` وثقافة محددة، والفيض يُكشف بـ`checked`، والتحويل الصريح قصد معلن لا عادة.",
    ],
    takeawaysEn: [
      "Choose the narrowest type honestly describing your data: long for identifiers, decimal for money, double for measurement, bool with no hidden conversions.",
      "var is compile-time inference with strict types, used when the type is clear and avoided when it hides important information.",
      "Nullable types make absence an explicit declaration the compiler checks; handle the possibility rather than routinely silencing it with !.",
      "Strings are immutable: interpolation for small concatenation, StringBuilder for loop building, invariant culture for exchange and user culture for display.",
      "Safe conversion uses TryParse with a specified culture, overflow is caught with checked, and explicit casts are declared intent, not habit.",
    ],
    glossary: [
      {
        term: "Nullable Reference Types",
        definition: {
          ar: "نظام يجعل `string` وعدًا بعدم العدم و`string?` إعلانًا باحتماله، فيحذّر المترجم من استخدام غير معالج قبل أن ينهار وقت التشغيل.",
          en: "A system making string a non-null promise and string? a declaration of possible null, so the compiler warns about unhandled use before runtime crashes.",
        },
      },
      {
        term: "var (Type Inference)",
        definition: {
          ar: "استنتاج المترجم نوع المتغير من قيمة تهيئته وقت الترجمة وتثبيته صارمًا؛ اختصار كتابة لا نوع ديناميكي.",
          en: "The compiler inferring a variable's type from its initializer at compile time and fixing it strictly; a writing shortcut, not a dynamic type.",
        },
      },
      {
        term: "String Interpolation",
        definition: {
          ar: "بناء نص بتضمين تعبيرات وتنسيقات داخل سلسلة مسبوقة بـ`$`، مقروء وآمن للعرض الداخلي لا لبناء أوامر من إدخال مستخدم.",
          en: "Building text by embedding expressions and formats inside a $-prefixed string; readable and safe for internal display, not for building commands from user input.",
        },
      },
      {
        term: "decimal vs double",
        definition: {
          ar: "`decimal` تمثيل عشري دقيق للمال والمحاسبة، و`double` تمثيل ثنائي تقريبي سريع للقياسات العلمية والرسوميات.",
          en: "decimal is exact decimal representation for money and accounting; double is fast approximate binary representation for scientific measurement and graphics.",
        },
      },
      {
        term: "TryParse",
        definition: {
          ar: "نمط تحويل نص إلى قيمة يعيد نجاحًا منطقيًا وقيمة عبر `out` بدل رمي استثناء، وهو الصحيح لأي إدخال خارجي متوقع الفشل.",
          en: "A text-to-value conversion pattern returning boolean success and a value via out instead of throwing, correct for any external input expected to fail sometimes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-types-nullable-strings-demo.js
// يحاكي decimal مقابل double، ومعالجة nullable، والتحليل الآمن.

// double تقريبي ثنائيًا؛ مال decimal يحتاج سنتات دقيقة.
console.log("0.1 + 0.2 in double =", 0.1 + 0.2, "(not exactly 0.3)");
const cents = 10 + 20; // تفكير decimal: وحدات صغرى صحيحة
console.log("10 cents + 20 cents =", cents, "cents exactly");

// Nullable: الغياب صريح ومعالَج، أبدًا انهيار.
function contactLine(email) {
  const shown = email ?? "no email on file";
  const length = email === null ? "n/a" : String(email.length);
  return shown + " (length: " + length + ")";
}
console.log(contactLine(null));
console.log(contactLine("sara@example.com"));

// نمط TryParse: الفشل قيمة، لا استثناء.
function tryParseInt(raw) {
  if (!/^-?[0-9]+$/.test(raw.trim())) return { ok: false, value: 0 };
  const value = Number(raw.trim());
  if (value > 2147483647 || value < -2147483648) return { ok: false, value: 0 };
  return { ok: true, value: value };
}
for (const raw of ["42", " 7 ", "abc", "99999999999999999999", ""]) {
  const result = tryParseInt(raw);
  console.log("'" + raw + "' -> " + (result.ok ? result.value : "invalid"));
}

// فكرة StringBuilder: ضمّ الأجزاء مرة بدل دمج تربيعي.
const parts = [];
for (let i = 1; i <= 3; i++) parts.push("Lesson " + i + ": " + i * 20 + " minutes");
console.log(parts.join("\\n"));`,
    quiz: [
      {
        questionAr:
          "نظام فوترة يستخدم `double` للمبالغ فتظهر فروق قرش متفرقة في تقارير نهاية الشهر. ما السبب الجذري والإصلاح؟",
        questionEn:
          "A billing system uses double for amounts and scattered penny differences appear in month-end reports. What is the root cause and fix?",
        optionsAr: [
          "خطأ في تجميع التقارير؛ أعد تشغيلها ليلًا",
          "المعالج يقرّب عشوائيًا؛ بدّل الخادم",
          "عرض الأرقام يحتاج منزلتين عشريتين فقط",
          "`double` ثنائي تقريبي يراكم خطأ كسور عشرية؛ المال يجب أن يكون `decimal` من المصدر إلى التخزين",
        ],
        optionsEn: [
          "A report aggregation bug; rerun them at night",
          "The CPU rounds randomly; change the server",
          "Number display just needs two decimal places",
          "double is binary-approximate accumulating decimal fraction error; money must be decimal from source to storage",
        ],
        answer: 3,
        explanationAr:
          "كسور مثل 0.1 لا تُمثَّل بدقة ثنائيًا فيتراكم الخطأ عبر العمليات؛ `decimal` يمثلها عشريًا بدقة تامة فتختفي الفروق.",
        explanationEn:
          "Fractions like 0.1 have no exact binary form so error accumulates across operations; decimal represents them exactly in decimal and differences vanish.",
      },
      {
        questionAr:
          "فعّلت `Nullable` فظهرت مئات التحذيرات، واقترح زميل إضافة `!` بعد كل استخدام لإسكاتها دفعة واحدة. ما الحكم المهني؟",
        questionEn:
          "You enable Nullable and hundreds of warnings appear; a colleague suggests adding ! after every use to silence them at once. What is the professional verdict?",
        optionsAr: [
          "صحيح؛ التحذيرات ضجيج والعلامة تحلها",
          "خطأ؛ `!` بلا فحص فعلي تلغي الحماية كلها، والصواب إصلاح الإعلانات ومعالجة الاحتمالات الحقيقية تدريجيًا",
          "صحيح بشرط توثيق كل علامة بتعليق",
          "الأفضل إيقاف `Nullable` نهائيًا لتجنب التحذيرات",
        ],
        optionsEn: [
          "Correct; warnings are noise and the operator resolves them",
          "Wrong; ! performs no actual check and cancels all protection; fix declarations and handle genuine possibilities gradually",
          "Correct provided each operator is documented with a comment",
          "Best to disable Nullable entirely to avoid warnings",
        ],
        answer: 1,
        explanationAr:
          "كل تحذير انهيار `null` محتمل مكشوف مبكرًا؛ إسكاته بلا معالجة يعيد الخطر إلى الإنتاج ويلغي فائدة تفعيل النظام أصلًا.",
        explanationEn:
          "Each warning is a potential null crash caught early; silencing without handling returns the danger to production and cancels the point of enabling the system.",
      },
      {
        questionAr:
          "تقرير يُبنى بلصق سلسلة داخل حلقة مئة ألف سطر فيستغرق ثواني ويضغط جامع القمامة. ما الإصلاح الأصح؟",
        questionEn:
          "A report built by string concatenation inside a hundred-thousand-line loop takes seconds and pressures the GC. What is the soundest fix?",
        optionsAr: [
          "زيادة ذاكرة العملية لاستيعاب السلاسل الوسيطة",
          "استخدام `StringBuilder` بسعة مقدرة؛ إضافة في مخزن واحد بكلفة خطية بدل نسخ متراكم تربيعي",
          "تحويل الحلقة إلى متوازية لتوزيع اللصق على الأنوية",
          "تقصير الأسطر لتقليل حجم كل سلسلة وسيطة",
        ],
        optionsEn: [
          "Increase process memory to hold intermediate strings",
          "Use StringBuilder with estimated capacity; appending into one buffer at linear cost instead of quadratic accumulated copying",
          "Parallelize the loop to spread concatenation across cores",
          "Shorten lines to reduce each intermediate string's size",
        ],
        answer: 2,
        explanationAr:
          "عدم قابلية `string` للتعديل تجعل كل لصق نسخًا للنص المتراكم كله؛ الباني القابل للتعديل يلغي النسخ والتخصيصات الوسيطة معًا.",
        explanationEn:
          "String immutability makes each concatenation copy the whole accumulated text; the mutable builder eliminates both copying and intermediate allocations.",
      },
      {
        questionAr:
          "واجهة برمجية تستقبل عمرًا نصيًا من المستخدم وينهار الخادم عند إدخال حروف بسبب `int.Parse`. ما النمط الصحيح؟",
        questionEn:
          "An API receives age as text from the user and the server crashes on letter input due to int.Parse. What is the correct pattern?",
        optionsAr: [
          "`int.TryParse` مع فحص مدى، فيتحول الفشل إلى رسالة تحقق واضحة لا استثناء ينهار به الطلب",
          "التقاط الاستثناء وإعادة رميه برسالة أجمل",
          "تحويل النص إلى `double` أولًا ثم تقريبه",
          "رفض كل الطلبات التي لا تبدأ برقم عند جدار الحماية",
        ],
        optionsEn: [
          "int.TryParse with range checking, turning failure into a clear validation message, not a request-crashing exception",
          "Catch the exception and rethrow it with a nicer message",
          "Convert text to double first, then round it",
          "Reject all requests not starting with a digit at the firewall",
        ],
        answer: 0,
        explanationAr:
          "إدخال فاسد حدث متوقع يعالج بقيمة نجاح منطقية وفحص مدى، والاستثناءات محفوظة لما لا يجب أن يحدث في برنامج صحيح.",
        explanationEn:
          "Bad input is an expected event handled by boolean success and range checks; exceptions are reserved for what must never happen in a correct program.",
      },
    ],
  },
  {
    slug: "csharp-control-flow-pattern-matching",
    titleAr:
      "التحكم في التدفق ومطابقة الأنماط: عبارات وتعبيرات `switch`، وأنماط الأنواع والخصائص والقوائم، والحلقات، ولمحة `yield` والاستثناءات",
    titleEn:
      "Control flow and pattern matching: switch statements and expressions, type, property, and list patterns, loops, and a first look at yield and exceptions",
    summaryAr:
      "التحكم في التدفق في `C#` الحديثة تجاوز `if` و`for` الكلاسيكيين إلى نظام **مطابقة أنماط** (`Pattern Matching`) تعبيري يجعل منطق القرار مقروءًا وآمنًا وقت الترجمة. نبدأ بالأساس الصلب: `if` و`else` وشرطي ثلاثي، وحلقات `for` و`foreach` و`while` و`do-while` ومتى تختار كلًا، وكلمات `break` و`continue` و`return` المبكر لتبسيط التعشيش. ثم تعبيرات `switch` (`Switch Expressions`) التي تعيد قيمة وتفرض الشمولية، وأنماط الأنواع (`Type Patterns`) والخصائص (`Property Patterns`) والعلاقات (`Relational Patterns`) والقوائم (`List Patterns`) وشروط `when`. ولمحتان تمهيديتان لموضوعين كبيرين: `yield return` لتوليد تسلسلات كسولة دون قوائم وسيطة، والاستثناءات (`Exceptions`) بفلسفتها الصحيحة: للظروف الاستثنائية لا لتدفق التحكم، مع `try/catch/finally` ومرشحات `when` وإعادة الرمي السليمة. الهدف كود قرارات يقرأ كجدول قواعد لا كمتاهة شروط متعششة.",
    summaryEn:
      "Control flow in modern C# has moved beyond classic if and for into an expressive **pattern matching** system making decision logic readable and compile-time safe. We start with the solid base: if and else and the ternary conditional, for, foreach, while, and do-while loops and when to choose each, and break, continue, and early return to flatten nesting. Then switch expressions that return a value and enforce exhaustiveness, and type patterns, property patterns, relational patterns, list patterns, and when guards. Plus two introductory looks at big topics: yield return for generating lazy sequences without intermediate lists, and exceptions with their correct philosophy—for exceptional circumstances, not control flow—with try/catch/finally, when filters, and sound rethrowing. The goal is decision code reading like a rules table, not a maze of nested conditions.",
    duration: "130 دقيقة",
    source:
      "https://learn.microsoft.com/en-us/dotnet/csharp/language-reference/operators/patterns",
    prerequisitesAr: [
      "الدروس السابقة: الأنواع و`nullable` والسلاسل وبناء مشروع يعمل؛ سنطبّق القرارات على بيانات حقيقية الأنواع.",
      "إلمام بمفهوم الشروط والحلقات من أي لغة سابقة، وراحة مع فكرة أن الكود يقرأ ويُصان أكثر مما يُكتب.",
      "لا حاجة لخبرة سابقة بمطابقة الأنماط أو الاستثناءات؛ تبدآن هنا من الصفر وتتعمقان في وحدات لاحقة.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, nullable, strings, and a working project; we apply decisions to realistically typed data.",
      "Familiarity with conditions and loops from any prior language, and comfort with code being read and maintained more than written.",
      "No prior pattern matching or exception experience needed; both start here from zero and deepen in later units.",
    ],
    objectivesAr: [
      "كتابة قرارات واضحة بـ`if` وشرطي ثلاثي وعودة مبكرة (`Guard Clauses`) تخفف التعشيش وتبرز الحالات الاستثنائية أولًا.",
      "اختيار الحلقة الصحيحة: `foreach` للتجول الآمن، و`for` للفهارس والخطوات، و`while` لشرط غير معلوم العدد، مع `break` و`continue` بذوق.",
      "استخدام تعبيرات `switch` الشاملة بأنماط الأنواع والخصائص والعلاقات والقوائم وشروط `when` بدل سلاسل `if-else` الطويلة.",
      "توليد تسلسلات كسولة بـ`yield return` وفهم التنفيذ المؤجل ومتى يفيد الذاكرة والأداء.",
      "معالجة الاستثناءات بفلسفة سليمة: التقاط محدد، ومرشحات `when`، وإعادة رمي تحفظ أثر التتبع، وتنظيف بـ`finally` و`using`.",
    ],
    objectivesEn: [
      "Write clear decisions with if, the ternary conditional, and early return guard clauses that flatten nesting and surface exceptional cases first.",
      "Choose the right loop: foreach for safe traversal, for for indexes and steps, while for unknown-count conditions, with tasteful break and continue.",
      "Use exhaustive switch expressions with type, property, relational, and list patterns and when guards instead of long if-else chains.",
      "Generate lazy sequences with yield return and understand deferred execution and when it helps memory and performance.",
      "Handle exceptions with sound philosophy: specific catching, when filters, rethrowing that preserves stack traces, and cleanup with finally and using.",
    ],
    explanationAr: [
      "قرار `if` الجيد يقرأ كقصة: حالات استثنائية أولًا بعودة مبكرة (`Guard Clauses`)، ثم المسار الرئيسي مستقيمًا دون تعشيش عميق. قارن هرم `if` داخل `if` داخل `if` بنسخة ترفض المدخلات الفاسدة في الأعلى ثم تنفّذ العمل بثقة؛ الثانية أقصر وأسهل اختبارًا وتعديلًا. الشرطي الثلاثي `condition ? a : b` تعبير يعيد قيمة، مثالي لاختيار بسيط بين قيمتين، وكارثي حين يتعشش ثلاثيًا داخل ثلاثي فيصبح لغزًا. والحلقات اختيار دلالي: `foreach` تجول آمن بلا فهارس ولا تجاوز حدود، وهو الافتراضي على المجموعات؛ `for` حين تحتاج الفهرس أو خطوة غير واحد أو تجولًا عكسيًا؛ `while` حين عدد التكرارات مجهول مرتبط بشرط كقراءة حتى نهاية ملف؛ `do-while` حين التنفيذ مرة واحدة على الأقل مضمون كقائمة تفاعلية. كلمتا `break` و`continue` أدوات مشروعة لتوضيح قصد الخروج أو التخطي، وإساءة استخدامهما في منطق ملتوي علامة حاجة لإعادة هيكلة لا قاعدة تحريم.",
      "**تعبير `switch`** نقلة نوعية عن عبارة `switch` القديمة: يعيد قيمة، وأذرعه أنماط لا ثوابت فقط، والمترجم يحذّر إن لم يغطِّ كل الاحتمالات (`Exhaustiveness`) فلا حالة منسية صامتة. نمط العلاقة `>= 90` يصنّف مديات، ونمط الخصائص `{ IsActive: true, Balance: > 0 }` يفحص شكل كائن بعمق، ونمط النوع `string s` يفحص ويحوّل في خطوة، ونمط القائمة `[1, 2, ..]` يطابق تسلسلات ببدايات ونهايات، وشرط `when` يضيف قيدًا منطقيًا فوق النمط. النتيجة جدول قواعد عمودي يقرأ من الأعلى للأسفل، كل ذراع حالة ونتيجتها، بدل سلاسل `if-else` تتكرر فيها الشروط وتتخفى الفجوات. وحين تضيف قيمة جديدة إلى تعداد (`enum`) يطالبك المترجم بتحديث كل تعبير `switch` عليه، وهي شبكة أمان صيانة لا تقدر بثمن في الأنظمة الحية.",
      "مطابقة الأنماط تعمل أيضًا خارج `switch`: عبارة `is` تختبر وتحوّل بأمان `if (obj is string text)` فيصبح `text` متاحًا مضيّق النوع داخل الفرع، ونمط `is not null` فحص عدم يفهمه تحليل التدفق، وأنماط منطقية `and` و`or` و`not` تركّب الشروط بقراءة طبيعية: `score is >= 0 and <= 100`. هذه الأدوات تلغي التحويلات القسرية الخطيرة `(string)obj` التي تنهار وقت التشغيل، وتستبدلها فحصًا وتحويلًا ذريين آمنين. القاعدة المهنية: كل تحويل قسري في كودك سؤال يجب أن يجيب عنه نمط، وكل سلسلة فحوص نوع متعششة مرشحة لتعبير `switch` واحد. لكن لا تبالغ: قرار بسيط بشرط واحد مكانه `if` واضحة، والنمط المعقد الذي يحتاج شرحًا أطول من الكود نفسه علامة إفراط في الذكاء.",
      "لمحتان ختاميتان تفتحان أبوابًا كبيرة. **`yield return`** يحوّل دالة إلى مولّد تسلسل كسول: كل استدعاء للمستهلك يستأنف التنفيذ حتى القيمة التالية، فتولّد ملايين العناصر أو تسلسلًا لا نهائيًا دون قائمة وسيطة في الذاكرة، وهو أساس عمل `LINQ` الكسول الذي ستدرسه لاحقًا. احذر التنفيذ المؤجل: الكود لا يعمل عند الاستدعاء بل عند التجول، فالأخطاء والآثار الجانبية تتأخر توقيتها. و**الاستثناءات** آلية إبلاغ عن ظرف لا يستطيع الكود المحلي معالجته: ارمِ استثناء محددًا برسالة واضحة، والتقط ما تعرف علاجه فقط، ودع الباقي يصعد لمن يملك سياقًا أوسع، ونظّف الموارد بـ`finally` أو `using`. إعادة الرمي بـ`throw;` تحفظ أثر التتبع الأصلي بينما `throw ex;` يمحوه ويضلّل التحقيق. وأهم فلسفة: الاستثناء ليس تدفق تحكم؛ نتيجة متوقعة كغياب عنصر أو فشل تحقق تعالج بقيم وفحوص، لا برمي والتقاط في كل مرة.",
    ],
    explanationEn: [
      "A good if decision reads like a story: exceptional cases first with early return guard clauses, then the main path straight without deep nesting. Compare a pyramid of if inside if inside if with a version rejecting bad input at the top then doing the work confidently; the second is shorter and easier to test and change. The ternary conditional condition ? a : b is an expression returning a value, ideal for a simple choice between two values and catastrophic when nested ternary inside ternary into a puzzle. Loops are a semantic choice: foreach is safe traversal without indexes or out-of-bounds, the default over collections; for when you need the index, a non-unit step, or reverse traversal; while when repetition count is unknown and condition-bound such as reading to end of file; do-while when at least one execution is guaranteed such as an interactive menu. The break and continue keywords are legitimate tools clarifying exit or skip intent, and their abuse in convoluted logic signals a need to restructure, not a prohibition rule.",
      "The **switch expression** is a qualitative leap over the old switch statement: it returns a value, its arms are patterns not just constants, and the compiler warns if it does not cover every possibility (exhaustiveness), so no case is silently forgotten. A relational pattern >= 90 classifies ranges, a property pattern { IsActive: true, Balance: > 0 } inspects an object's shape deeply, a type pattern string s checks and converts in one step, a list pattern [1, 2, ..] matches sequences by beginnings and endings, and a when guard adds a logical constraint above the pattern. The result is a vertical rules table read top to bottom, each arm a case and its outcome, instead of if-else chains repeating conditions and hiding gaps. When you add a new value to an enum, the compiler demands updating every switch expression over it—a maintenance safety net beyond price in living systems.",
      "Pattern matching also works outside switch: the is expression tests and converts safely, if (obj is string text), making text available type-narrowed inside the branch; the is not null pattern is a null check flow analysis understands; and logical patterns and, or, not compose conditions readably: score is >= 0 and <= 100. These tools eliminate dangerous forced casts (string)obj that crash at runtime, replacing them with atomic safe check-and-convert. The professional rule: every forced cast in your code is a question a pattern should answer, and every nested type-check chain is a candidate for one switch expression. But do not overdo it: a simple one-condition decision belongs in a clear if, and a complex pattern needing explanation longer than the code itself signals excessive cleverness.",
      "Two closing glimpses open big doors. **yield return** turns a method into a lazy sequence generator: each consumer pull resumes execution to the next value, so you generate millions of items or an infinite sequence without an intermediate list in memory—the foundation of lazy LINQ you will study later. Beware deferred execution: code does not run at call time but at enumeration, so errors and side effects are delayed in timing. **Exceptions** are a reporting mechanism for a circumstance local code cannot handle: throw a specific exception with a clear message, catch only what you know how to remedy, let the rest rise to whoever holds wider context, and clean resources with finally or using. Rethrowing with throw; preserves the original stack trace while throw ex; erases it and misleads investigation. The key philosophy: an exception is not control flow; an expected outcome such as a missing item or validation failure is handled with values and checks, not throw-and-catch every time.",
    ],
    sections: [
      {
        title: {
          ar: "قرارات مسطحة وحلقات دلالية: كود يقرأ كقصة",
          en: "Flat decisions and semantic loops: code that reads like a story",
        },
        paragraphs: {
          ar: [
            "أعد هيكلة دالة تسجيل طالب: بدل تعشيش فحوص الاسم والعمر والبريد داخل بعضها، ارفض كل حالة فاسدة بسطر عودة مبكرة في الأعلى، ثم نفّذ التسجيل في مسار مستقيم واثق. كل حارس (`Guard`) سطر واحد يوثّق شرطًا، وإضافة شرط جديد سطر جديد لا إعادة تشكيل هرم. هذا الأسلوب يجعل اختبار الحالات الحدية مباشرًا: كل رفض له مدخل وخرج واضحان. وحين تكون النتيجة اختيار قيمة بسيطًا فالشرطي الثلاثي أقرأ من `if` كاملة، بشرط بقائه سطرًا واحدًا مفهومًا بلا تعشيش.",
            "وفي الحلقات، اختر بحسب القصد لا العادة: تجول على قائمة دروس بـ`foreach` فلا فهرس يخطئ ولا حدود تُتجاوز، وعدّ تنازلي أو خطوة زوجية بـ`for`، وقراءة إدخال حتى كلمة إيقاف بـ`while`، وقائمة خيارات تعرض مرة على الأقل بـ`do-while`. داخل الحلقة، `continue` لتخطي عنصر لا ينطبق عليه العمل أقرأ من تعشيش جسم الحلقة كله داخل `if`، و`break` عند العثور على الهدف يوفّر تجولًا عبثيًا. واحذر تعديل مجموعة أثناء تجولها بـ`foreach`؛ فهو خطأ وقت تشغيل صريح، والعلاج التجول على نسخة أو جمع التعديلات وتطبيقها بعد الحلقة.",
          ],
          en: [
            "Restructure a student registration method: instead of nesting name, age, and email checks inside each other, reject each bad case with an early-return line at the top, then perform registration in a straight confident path. Each guard is one line documenting a condition, and adding a new condition is a new line, not pyramid reshaping. This style makes edge-case testing direct: every rejection has a clear input and output. When the result is a simple value choice, the ternary is more readable than a full if, provided it stays one understandable line without nesting.",
            "In loops, choose by intent not habit: traverse a lesson list with foreach so no index errs and no bounds are crossed, count down or step by twos with for, read input until a stop word with while, and show an options menu at least once with do-while. Inside a loop, continue to skip an inapplicable item reads better than nesting the whole body inside an if, and break upon finding the target saves pointless traversal. Beware modifying a collection while traversing it with foreach; it is an explicit runtime error, cured by traversing a copy or collecting changes and applying them after the loop.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `string Register(string? name, int age, string? email)
{
    // عبارات حارسة: ارفض مبكرًا، المسار الرئيسي يبقى مسطحًا.
    if (string.IsNullOrWhiteSpace(name)) return "error: name required";
    if (age is < 5 or > 120) return "error: age out of range";
    if (email is not null && !email.Contains('@')) return "error: bad email";

    string tier = age >= 18 ? "adult" : "junior";
    return $"registered {name.Trim()} ({tier})";
}

Console.WriteLine(Register("Sara", 21, "sara@example.com"));
Console.WriteLine(Register("", 21, null));
Console.WriteLine(Register("Omar", 3, null));

var lessons = new[] { "Intro", "Toolchain", "Types", "Flow" };
foreach (string lesson in lessons)
{
    if (lesson == "Types") continue;   // تخطَّ، بوضوح
    Console.WriteLine($"study: {lesson}");
}`,
          explanation: {
            ar: "حراس عودة مبكرة يسطّحون القرار، وشرطي ثلاثي لاختيار بسيط، و`foreach` مع `continue` لتجول آمن مقروء القصد.",
            en: "Early-return guards flatten the decision, a ternary handles a simple choice, and foreach with continue gives safe traversal with clear intent.",
          },
          expectedOutput:
            "registered Sara (adult), then name and age errors, then study lines for Intro, Toolchain, and Flow skipping Types.",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: عمق التعشيش مقياس جودة",
            en: "Note: nesting depth is a quality metric",
          },
          body: {
            ar: "حين يتجاوز تعشيش دالة ثلاثة مستويات، فهي تصرخ طلبًا لحراس عودة مبكرة أو استخراج دالة مساعدة أو تعبير `switch`. القارئ يحتفظ بسياق كل مستوى في ذاكرته؛ سطّح الكود رحمة به وبنفسك بعد أشهر.",
            en: "When a method's nesting exceeds three levels, it is screaming for guard clauses, an extracted helper, or a switch expression. The reader holds each level's context in memory; flatten the code as mercy to them and to yourself months later.",
          },
        },
      },
      {
        title: {
          ar: "تعبيرات `switch` والأنماط: جدول قواعد يفحصه المترجم",
          en: "Switch expressions and patterns: a rules table the compiler checks",
        },
        paragraphs: {
          ar: [
            "صنّف طلبات متجر بحسب حالتها ومبلغها وعميلها في تعبير `switch` واحد: أنماط خصائص تفحص شكل الطلب، وعلاقات تصنّف المبالغ، وشروط `when` تضيف قيودًا كعميل مميز، وذراع أخيرة `_` تلتقط الباقي بوعي. قارن هذا الجدول العمودي بسلسلة `if-else` مكافئة: الشروط هنا لا تتكرر، وترتيب الأولوية مرئي من الأعلى للأسفل، وإضافة حالة جديدة ذراع جديد في موضعه الصحيح. والمترجم شريكك: إن نسيت حالة تعداد حذّرك، وإن كتبت ذراعًا لا يُبلغ أبدًا نبهك، فتتحول أخطاء منطق صامتة إلى تحذيرات ترجمة صريحة.",
            'وأنماط القوائم تفتح بابًا جديدًا: مطابقة تسلسل ببدايته أو نهايته أو طوله، كأوامر سطر أوامر تُحلَّل بأنماط `["add", var name]` و`["remove", var id]` و`[]` للفراغ، فيصبح محلل أوامر صغير جدول أنماط أنيقًا. وأنماط الأنواع مع `when` تصنّف كائنات مختلطة الأنواع كأشكال هندسية تحسب مساحتها بحسب نوعها وقيودها. احذر إغراء تحويل كل قرار إلى نمط معقد: البساطة فضيلة، والنمط الذي يقرأه فريقك بلا شرح هو الحد؛ ما تجاوزه فكّكه إلى دوال مسماة توثّق قصدها.',
          ],
          en: [
            "Classify store orders by status, amount, and customer in one switch expression: property patterns inspect the order's shape, relational patterns classify amounts, when guards add constraints such as a premium customer, and a final _ arm consciously catches the rest. Compare this vertical table with an equivalent if-else chain: conditions do not repeat here, priority order is visible top to bottom, and adding a new case is a new arm in its right place. The compiler is your partner: forget an enum case and it warns you; write an unreachable arm and it alerts you, turning silent logic errors into explicit compile warnings.",
            'List patterns open a new door: matching a sequence by its start, end, or length, such as command-line commands parsed by patterns ["add", var name], ["remove", var id], and [] for empty, turning a small command parser into an elegant pattern table. Type patterns with when classify mixed-type objects such as geometric shapes computing area by kind and constraints. Beware the temptation to turn every decision into a complex pattern: simplicity is a virtue, and the limit is a pattern your team reads without explanation; beyond it, decompose into named methods documenting intent.',
          ],
        },
        code: {
          language: "csharp",
          snippet: `string Classify(Order order) => order switch
{
    { IsCancelled: true } => "cancelled: no action",
    { Total: >= 1000m, Customer.IsPremium: true } => "premium large: priority shipping",
    { Total: >= 1000m } => "large: manager approval",
    { Total: <= 0m } => "invalid: non-positive total",
    _ => "standard: normal processing",
};

var orders = new[]
{
    new Order(1500m, new Customer(true), false),
    new Order(1500m, new Customer(false), false),
    new Order(50m, new Customer(false), true),
    new Order(200m, new Customer(false), false),
};
foreach (var order in orders)
    Console.WriteLine($"{order.Total:C} -> {Classify(order)}");

// أنماط القوائم: محلل أوامر صغير كجدول أنماط.
string Run(string[] args) => args switch
{
    [] => "usage: add <name> | remove <id>",
    ["add", var name] => $"adding {name}",
    ["remove", var id] => $"removing {id}",
    _ => "unknown command",
};
Console.WriteLine(Run(new[] { "add", "Sara" }));
Console.WriteLine(Run(Array.Empty<string>()));

record Customer(bool IsPremium);
record Order(decimal Total, Customer Customer, bool IsCancelled);`,
          explanation: {
            ar: "أنماط خصائص وعلاقات تصنّف الطلبات بجدول أولوية مرئي، وأنماط قوائم تحلّل الأوامر؛ والمترجم يفحص الشمولية والأذرع الميتة.",
            en: "Property and relational patterns classify orders in a visible priority table, and list patterns parse commands; the compiler checks exhaustiveness and dead arms.",
          },
          expectedOutput:
            "Four classification lines in priority order (premium large, large, cancelled, standard), then adding Sara, then the usage line.",
        },
        table: {
          title: {
            ar: "جدول قرار: أداة التحكم المناسبة لكل قرار",
            en: "Decision table: the right control tool for each decision",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا", "احذر"],
            en: ["Situation", "Tool", "Why", "Beware"],
          },
          rows: [
            {
              cellsAr: [
                "رفض مدخلات فاسدة متعددة",
                "حراس عودة مبكرة",
                "مسار رئيسي مسطح وكل شرط سطر موثق",
                "عودات مبكرة في منتصف منطق معقد تخفي التدفق",
              ],
              cellsEn: [
                "Rejecting multiple bad inputs",
                "Early-return guards",
                "Flat main path, each condition a documented line",
                "Early returns mid-complex-logic hide the flow",
              ],
            },
            {
              cellsAr: [
                "تصنيف متعدد الحالات بقيمة ناتجة",
                "تعبير `switch` بأنماط",
                "جدول أولوية وشمولية يفحصها المترجم",
                "ذراع `_` شاملة تخفي حالات جديدة منسية",
              ],
              cellsEn: [
                "Multi-case classification producing a value",
                "Switch expression with patterns",
                "Priority table with compiler-checked exhaustiveness",
                "A catch-all _ arm hides forgotten new cases",
              ],
            },
            {
              cellsAr: [
                "تجول مجموعة دون فهرس",
                "`foreach`",
                "آمن من تجاوز الحدود ومقروء القصد",
                "تعديل المجموعة أثناء التجول خطأ وقت تشغيل",
              ],
              cellsEn: [
                "Traversing a collection without index",
                "foreach",
                "Safe from out-of-bounds, intent-readable",
                "Modifying the collection during traversal is a runtime error",
              ],
            },
            {
              cellsAr: [
                "توليد تسلسل كبير أو لا نهائي",
                "`yield return` كسول",
                "بلا قائمة وسيطة وذاكرة ثابتة",
                "تنفيذ مؤجل يؤخر الأخطاء والآثار الجانبية",
              ],
              cellsEn: [
                "Generating a large or infinite sequence",
                "Lazy yield return",
                "No intermediate list, constant memory",
                "Deferred execution delays errors and side effects",
              ],
            },
            {
              cellsAr: [
                "فشل لا يعالجه الكود المحلي",
                "استثناء محدد يصعد",
                "سياق أوسع يقرر المعالجة والتنظيف مضمون",
                "استثناء لتدفق متوقع يبطئ ويخفي الأخطاء",
              ],
              cellsEn: [
                "Failure local code cannot remedy",
                "Specific exception rising",
                "Wider context decides handling, cleanup guaranteed",
                "Exceptions for expected flow slow and hide bugs",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ذراع `_` الشاملة سلاح ذو حدين",
            en: "Warning: the catch-all _ arm is a double-edged sword",
          },
          body: {
            ar: "ذراع `_` تسكت تحذير الشمولية، فحين تضيف حالة تعداد جديدة لن يطالبك المترجم بمعالجتها وستسقط صامتة في الافتراضي. على التعدادات المغلقة عدّد الحالات صراحة ودع المترجم يحرسك، واحتفظ بـ`_` للمديات المفتوحة فعلًا.",
            en: "The _ arm silences the exhaustiveness warning, so when you add a new enum case the compiler will not demand handling it and it falls silently into the default. On closed enums enumerate cases explicitly and let the compiler guard you; reserve _ for genuinely open ranges.",
          },
        },
      },
      {
        title: {
          ar: "لمحتا `yield` والاستثناءات: كسل منتج وفشل منضبط",
          en: "Glimpses of yield and exceptions: productive laziness and disciplined failure",
        },
        paragraphs: {
          ar: [
            "دالة تولّد أعدادًا أولية أو صفحات نتائج أو أسطر ملف ضخم بـ`yield return` لا تبني قائمة؛ المستهلك يسحب عنصرًا فيستأنف المولّد من حيث توقف، ذاكرة ثابتة مهما طال التسلسل، وتوقف مبكر عند `break` يوقف التوليد فورًا بلا هدر. هذا هو محرك `LINQ` الكسول و`IEnumerable<T>` الذي ستبني عليه في درس المجموعات. لكن التنفيذ المؤجل فخ توقيت: استدعاء المولّد لا ينفّذ سطرًا واحدًا منه، ففحص الوسائط داخله يتأخر حتى أول سحب؛ النمط المهني فصل التحقق الفوري في دالة عادية عن التوليد الكسول في دالة داخلية. وتجول التسلسل مرتين يعيد التوليد مرتين، فحوّله قائمة بـ`ToList()` حين تحتاج إعادة استخدام أو عددًا معلومًا.",
            "والاستثناءات انضباط فشل: ارمِ نوعًا محددًا (`ArgumentException` لوسيط فاسد، و`InvalidOperationException` لحالة غير صالحة) برسالة تخبر ما حدث وما المتوقع، والتقط فقط ما تستطيع علاجه فعلًا كإعادة محاولة شبكة أو ترجمة خطأ لرسالة مستخدم، ودع الباقي يصعد لمعالج عام يسجّل ويرد بأمان. مرشح `when` يلتقط بشرط دون فك تكديس المكدّس عبثًا، و`finally` أو `using` يضمن التنظيف في كل المسارات. محظورات مهنية: التقاط `Exception` العام وابتلاعه صامتًا، واستخدام الاستثناء لتدفق متوقع كبحث لا يجد عنصرًا، وإعادة الرمي بـ`throw ex;` الماحية لأثر التتبع. الاستثناء الجيد نادر وغني بالسياق وصادق عن العجز المحلي.",
          ],
          en: [
            "A method generating prime numbers, result pages, or huge-file lines with yield return builds no list; the consumer pulls an item and the generator resumes where it stopped, memory constant however long the sequence, and early break stops generation instantly without waste. This is the engine of lazy LINQ and IEnumerable<T> you will build on in the collections lesson. But deferred execution is a timing trap: calling the generator executes not one line of it, so argument validation inside is delayed until first pull; the professional pattern separates immediate validation in a normal method from lazy generation in an inner one. Enumerating a sequence twice regenerates twice, so materialize with ToList() when you need reuse or a known count.",
            "Exceptions are failure discipline: throw a specific type (ArgumentException for a bad argument, InvalidOperationException for an invalid state) with a message saying what happened and what was expected, catch only what you can actually remedy such as a network retry or translating an error into a user message, and let the rest rise to a general handler that logs and responds safely. A when filter catches conditionally without needless stack unwinding, and finally or using guarantees cleanup on every path. Professional prohibitions: catching general Exception and swallowing it silently, using exceptions for expected flow such as a search finding nothing, and rethrowing with throw ex; erasing the stack trace. A good exception is rare, context-rich, and honest about local inability.",
          ],
        },
        code: {
          language: "csharp",
          snippet: `IEnumerable<int> EvensUpTo(int max)
{
    // كسول: لا شيء يعمل حتى يسحب المستهلك.
    for (int i = 0; i <= max; i += 2)
        yield return i;
}

foreach (int n in EvensUpTo(1_000_000))
{
    if (n > 10) break;              // التوليد يتوقف فورًا
    Console.Write($"{n} ");
}
Console.WriteLine();

decimal Withdraw(decimal balance, decimal amount)
{
    if (amount <= 0)
        throw new ArgumentException("Amount must be positive.", nameof(amount));
    if (amount > balance)
        throw new InvalidOperationException("Insufficient funds.");
    return balance - amount;
}

try
{
    Console.WriteLine(Withdraw(100m, 150m));
}
catch (InvalidOperationException ex) when (ex.Message.Contains("funds"))
{
    Console.WriteLine($"declined: {ex.Message}");
}
finally
{
    Console.WriteLine("transaction closed");
}`,
          explanation: {
            ar: "مولّد كسول يتوقف عند كسر المستهلك بلا قائمة وسيطة، واستثناءات محددة بمرشح `when` وتنظيف `finally` مضمون في كل مسار.",
            en: "A lazy generator stopping at consumer break with no intermediate list, and specific exceptions with a when filter and finally cleanup guaranteed on every path.",
          },
          expectedOutput:
            "Even numbers 0 2 4 6 8 10, then declined: Insufficient funds., then transaction closed.",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: التقط لتعالج أو لتضيف سياقًا، وإلا دع الاستثناء يصعد",
            en: "Tip: catch to remedy or add context, otherwise let it rise",
          },
          body: {
            ar: "كل `catch` لا يعالج ولا يضيف معلومة ولا يترجم الخطأ هو ضجيج يخفي أثر التتبع ويؤخر اكتشاف العطل. المعالج العام في قمة التطبيق يسجّل وينهي بأمان؛ الطبقات الوسطى تمرّر بصمت ما لا تفهمه.",
            en: "Every catch that neither remedies, adds information, nor translates the error is noise hiding the stack trace and delaying fault discovery. The general handler at the application top logs and ends safely; middle layers silently pass what they do not understand.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: هرم تعشيش `if` يخفي المسار الرئيسي",
          en: "Pitfall: an if-nesting pyramid hiding the main path",
        },
        body: {
          ar: "كل مستوى تعشيش سياق يحمله القارئ، والمسار الناجح مدفون في العمق بينما الرفض منتشر على الحواف. حراس العودة المبكرة يقلبون الصورة: رفض سريع في الأعلى ونجاح مستقيم بلا إزاحة متراكمة.",
          en: "Each nesting level is context the reader carries, with the success path buried deep while rejections scatter at the edges. Early-return guards flip the picture: fast rejection at the top and straight success without accumulated indentation.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: تسريب تفاصيل الاستثناءات للمستخدم الخارجي",
          en: "Security pitfall: leaking exception details to external users",
        },
        body: {
          ar: "أثر التتبع ورسائل قاعدة البيانات ومسارات الملفات في رد واجهة برمجية خريطة مجانية لمهاجم يستكشف نظامك. سجّل التفاصيل داخليًا بمعرف ارتباط، وردّ على الخارج برسالة عامة آمنة لا تكشف بنية ولا بيانات.",
          en: "Stack traces, database messages, and file paths in an API response are a free map for an attacker reconnoitering your system. Log details internally with a correlation id, and answer externally with a safe general message revealing neither structure nor data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: ابتلاع الاستثناءات صامتًا أو استخدامها تدفقًا",
          en: "Pitfall: swallowing exceptions silently or using them as flow",
        },
        body: {
          ar: "`catch { }` فارغ يحوّل عطلًا قابلًا للتشخيص إلى سلوك غامض بعد أسابيع، ورمي استثناء لنتيجة متوقعة يبطئ ويشوّش. عالج ما تفهمه، وسجّل ما تمرّره، وعبّر عن المتوقع بقيم وفحوص لا برمي والتقاط.",
          en: "An empty catch { } turns a diagnosable fault into mysterious behavior weeks later, and throwing for an expected outcome slows and obscures. Handle what you understand, log what you pass, and express the expected with values and checks, not throw-and-catch.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مصنّف درجات ومنح بتعبير `switch` شامل",
          en: "Exercise 1: a grade and scholarship classifier with an exhaustive switch expression",
        },
        prompt: {
          ar: "اكتب دالة تصنّف طالبًا من معدله وحضوره وحالته المالية إلى قرار منحة: أنماط علاقات للمعدل، وشرط `when` للحضور، ونمط خصائص للحالة، وذراع أخيرة واعية، مع تعداد حالة مغلق يعدّد حالاته صراحة دون ذراع شاملة تخفي جديدًا.",
          en: "Write a method classifying a student by average, attendance, and financial status into a scholarship decision: relational patterns for average, a when guard for attendance, a property pattern for status, and a conscious final arm, with a closed status enum enumerating its cases explicitly without a catch-all hiding new ones.",
        },
        requirements: {
          ar: [
            "تعبير `switch` واحد يعيد القرار، بلا سلسلة `if-else` موازية تكرر الشروط.",
            "تعداد الحالة معالَج بحالاته كلها صراحة، وإضافة حالة جديدة يجب أن تولّد تحذير ترجمة.",
            "اختبار خمس حالات حدية على الأقل تشمل حدود المعدل بالضبط وحضورًا ناقصًا وحالة مالية خاصة.",
          ],
          en: [
            "One switch expression returning the decision, with no parallel if-else chain repeating conditions.",
            "The status enum handled with all its cases explicitly, so adding a new case must produce a compile warning.",
            "At least five edge cases tested including exact average boundaries, insufficient attendance, and special financial status.",
          ],
        },
        hint: {
          ar: "رتّب الأذرع من الأخص إلى الأعم لأن أول مطابقة تفوز، وضع شرط الحضور في `when` فوق نمط المعدل حتى لا يتكرر في كل ذراع.",
          en: "Order arms from most specific to most general because first match wins, and put the attendance condition in a when guard above the average pattern so it does not repeat per arm.",
        },
        solution: {
          language: "csharp",
          code: `string Decide(double average, double attendance, Status status) =>
    (average, status) switch
    {
        (< 0 or > 100, _) => "invalid average",
        (_, Status.Orphan) when attendance >= 0.7 => "full scholarship (social)",
        (>= 90, _) when attendance >= 0.85 => "full scholarship (merit)",
        (>= 80, _) when attendance >= 0.85 => "half scholarship",
        (>= 80, Status.Athlete) => "sports grant review",
        (>= 60, _) => "no scholarship, good standing",
        _ => "academic warning",
    }

;

Console.WriteLine(Decide(95, 0.9, Status.Regular));

Console.WriteLine(Decide(95, 0.5, Status.Regular));

Console.WriteLine(Decide(70, 0.8, Status.Orphan));

Console.WriteLine(Decide(85, 0.6, Status.Athlete));

Console.WriteLine(Decide(45, 0.9, Status.Regular));

enum Status { Regular, Orphan, Athlete }`,
          explanation: {
            ar: "أنماط صفوف وعلاقات وشروط `when` تصنع جدول أولوية واحدًا، وترتيب الأذرع من الأخص للأعم يجعل كل قرار مقصودًا وقابلًا للاختبار الحدي.",
            en: "Tuple, relational patterns, and when guards form one priority table, and arm ordering from specific to general makes every decision intentional and edge-testable.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مولّد صفحات كسول ومعالجة فشل منضبطة",
          en: "Exercise 2: a lazy page generator with disciplined failure handling",
        },
        prompt: {
          ar: "اكتب مولّدًا بـ`yield return` يقسّم عدد عناصر كليًا إلى صفحات (رقم صفحة وحجم فعلي) دون قائمة وسيطة، مع تحقق فوري من الوسائط قبل التوليد الكسول، ومستهلك يطبع أول ثلاث صفحات فقط ويتوقف، ومعالجة استثناء وسيط فاسد برسالة واضحة.",
          en: "Write a yield return generator splitting a total item count into pages (page number and actual size) without an intermediate list, with immediate argument validation before lazy generation, a consumer printing only the first three pages and stopping, and clear handling of a bad-argument exception.",
        },
        requirements: {
          ar: [
            "التحقق من الوسائط فوري عند الاستدعاء لا مؤجل حتى أول سحب، بفصل دالة تحقق عن دالة توليد داخلية.",
            "المستهلك يكسر بعد ثلاث صفحات فيتوقف التوليد، مع إثبات بعدّاد أو طباعة داخل المولّد.",
            "وسيط فاسد يرمي `ArgumentException` محددًا يلتقطه المستدعي ويعرض رسالته دون أثر تتبع للمستخدم.",
          ],
          en: [
            "Argument validation immediate at call time, not deferred to first pull, by separating a validation method from an inner generator.",
            "The consumer breaks after three pages so generation stops, proven by a counter or print inside the generator.",
            "A bad argument throws a specific ArgumentException the caller catches, showing its message without a stack trace to the user.",
          ],
        },
        hint: {
          ar: "الدالة الخارجية العادية تتحقق ثم تعيد استدعاء دالة محلية مولّدة؛ هكذا يعمل التحقق فورًا ويبقى التوليد كسولًا، وهو النمط الذي تستخدمه مكتبات `LINQ` نفسها.",
          en: "The outer normal method validates then returns a call to a local generator function; validation runs immediately while generation stays lazy—the pattern LINQ libraries themselves use.",
        },
        solution: {
          language: "csharp",
          code: `IEnumerable<(int Page, int Size)> Pages(int totalItems, int pageSize)
{
    // تحقق فوري: هذه الدالة بلا yield.
    if (totalItems < 0)
        throw new ArgumentException("Total cannot be negative.", nameof(totalItems));
    if (pageSize <= 0)
        throw new ArgumentException("Page size must be positive.", nameof(pageSize));
    return Core();

    IEnumerable<(int, int)> Core()
    {
        int remaining = totalItems;
        int page = 1;
        while (remaining > 0)
        {
            int size = Math.Min(pageSize, remaining);
            Console.WriteLine($"  generating page {page}");
            yield return (page, size);
            remaining -= size;
            page++;
        }
    }
}

foreach (var (page, size) in Pages(95, 10))
{
    Console.WriteLine($"page {page}: {size} items");
    if (page == 3) break;   // المولّد يتوقف هنا
}

try { Pages(-1, 10); }
catch (ArgumentException ex) { Console.WriteLine($"error: {ex.Message}"); }`,
          explanation: {
            ar: "فصل التحقق الفوري عن التوليد الكسول يحل فخ تأخر الأخطاء، وكسر المستهلك يوقف المولّد فلا تُحسب صفحات لا يحتاجها أحد.",
            en: "Separating immediate validation from lazy generation solves the delayed-error trap, and consumer break stops the generator so unneeded pages are never computed.",
          },
        },
      },
    ],
    takeawaysAr: [
      "حراس العودة المبكرة يسطّحون القرارات، والشرطي الثلاثي لاختيار قيمة بسيط بلا تعشيش.",
      "الحلقة بحسب القصد: `foreach` للتجول، و`for` للفهرس والخطوة، و`while` لشرط مجهول العدد.",
      "تعبير `switch` جدول قواعد بأنماط خصائص وعلاقات وقوائم وشمولية يفحصها المترجم.",
      "أنماط `is` و`and/or/not` تلغي التحويلات القسرية الخطيرة وتضيّق الأنواع بأمان.",
      "`yield return` توليد كسول بذاكرة ثابتة، والاستثناءات للاستثنائي فقط بمعالجة محددة وتنظيف مضمون.",
    ],
    takeawaysEn: [
      "Early-return guards flatten decisions, and the ternary is for simple value choice without nesting.",
      "Loop by intent: foreach for traversal, for for index and step, while for unknown-count conditions.",
      "The switch expression is a rules table with property, relational, and list patterns and compiler-checked exhaustiveness.",
      "is and and/or/not patterns eliminate dangerous forced casts and narrow types safely.",
      "yield return is lazy generation with constant memory, and exceptions are for the exceptional only, with specific handling and guaranteed cleanup.",
    ],
    glossary: [
      {
        term: "Pattern Matching",
        definition: {
          ar: "فحص قيمة مقابل شكل أو نوع أو علاقة أو بنية قائمة مع تحويل آمن وربط متغيرات، في تعبيرات `switch` و`is` وشروط `when`.",
          en: "Checking a value against a shape, type, relation, or list structure with safe conversion and variable binding, in switch expressions, is, and when guards.",
        },
      },
      {
        term: "Guard Clause",
        definition: {
          ar: "فحص مبكر في أول الدالة يرفض حالة فاسدة بعودة فورية، فيبقى المسار الرئيسي مسطحًا بلا تعشيش متراكم.",
          en: "An early check at a method's top rejecting a bad case with immediate return, keeping the main path flat without accumulated nesting.",
        },
      },
      {
        term: "Exhaustiveness",
        definition: {
          ar: "تغطية تعبير `switch` كل الاحتمالات الممكنة، يحذّر المترجم عند نقص حالة تعداد فلا تُنسى حالة صامتة.",
          en: "A switch expression covering every possible case, with the compiler warning on a missing enum case so none is silently forgotten.",
        },
      },
      {
        term: "yield return",
        definition: {
          ar: "إنتاج عنصر تسلسل كسول واحد واستئناف التنفيذ عند سحب المستهلك التالي، بذاكرة ثابتة ودون قائمة وسيطة.",
          en: "Producing one lazy sequence item and resuming execution on the consumer's next pull, with constant memory and no intermediate list.",
        },
      },
      {
        term: "Exception",
        definition: {
          ar: "إبلاغ عن ظرف فشل لا يعالجه الكود المحلي، بنوع محدد ورسالة سياقية، يصعد لمن يملك قرار المعالجة مع تنظيف مضمون.",
          en: "Reporting a failure circumstance local code cannot remedy, with a specific type and contextual message, rising to whoever owns the handling decision with guaranteed cleanup.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// csharp-control-flow-pattern-matching-demo.js
// يحاكي تصنيف تعبير switch، والحراس، وyield الكسول.

// عبارات حارسة: ارفض مبكرًا، المسار الرئيسي مسطح.
function register(name, age) {
  if (!name || name.trim() === "") return "error: name required";
  if (age < 5 || age > 120) return "error: age out of range";
  return "registered " + name.trim() + " (" + (age >= 18 ? "adult" : "junior") + ")";
}
console.log(register("Sara", 21));
console.log(register("", 21));
console.log(register("Omar", 3));

// تعبير switch كجدول قواعد: أول تطابق يفوز.
function classify(order) {
  if (order.cancelled) return "cancelled: no action";
  if (order.total >= 1000 && order.premium) return "premium large: priority";
  if (order.total >= 1000) return "large: manager approval";
  if (order.total <= 0) return "invalid: non-positive total";
  return "standard: normal processing";
}
const orders = [
  { total: 1500, premium: true, cancelled: false },
  { total: 1500, premium: false, cancelled: false },
  { total: 50, premium: false, cancelled: true },
  { total: 200, premium: false, cancelled: false },
];
for (const order of orders) console.log(order.total + " -> " + classify(order));

// مولّد كسول: كسر المستهلك يوقف الإنتاج.
function* evensUpTo(max) {
  for (let i = 0; i <= max; i += 2) yield i;
}
const shown = [];
for (const n of evensUpTo(1000000)) {
  if (n > 10) break;
  shown.push(n);
}
console.log("evens shown: " + shown.join(" "));

// تحليل أوامر بأسلوب أنماط القوائم.
function run(args) {
  if (args.length === 0) return "usage: add <name> | remove <id>";
  if (args[0] === "add" && args.length === 2) return "adding " + args[1];
  if (args[0] === "remove" && args.length === 2) return "removing " + args[1];
  return "unknown command";
}
console.log(run(["add", "Sara"]));
console.log(run([]));`,
    quiz: [
      {
        questionAr:
          "دالة فيها خمسة مستويات تعشيش `if` والمسار الناجح في العمق، وكل تعديل يكسر حالة حدية. ما إعادة الهيكلة الأصح؟",
        questionEn:
          "A method has five levels of if nesting with the success path deep inside, and every change breaks an edge case. What is the soundest restructuring?",
        optionsAr: [
          "حراس عودة مبكرة ترفض الحالات الفاسدة في الأعلى فيستقيم المسار الرئيسي مسطحًا قابلًا للاختبار",
          "إضافة تعليقات تشرح كل مستوى تعشيش",
          "تحويل كل الشروط إلى شرطي ثلاثي متعشش واحد",
          "نسخ الدالة لكل حالة حدية على حدة",
        ],
        optionsEn: [
          "Early-return guards rejecting bad cases at the top so the main path runs flat and testable",
          "Adding comments explaining each nesting level",
          "Converting all conditions into one nested ternary",
          "Copying the method separately for each edge case",
        ],
        answer: 0,
        explanationAr:
          "تسطيح القرار بالحراس يجعل كل رفض سطرًا مستقلًا والنجاح مسارًا مستقيمًا، فتقل الحالات الحدية المتفاعلة ويُختبر كل شرط وحده.",
        explanationEn:
          "Flattening with guards makes each rejection an independent line and success a straight path, reducing interacting edge cases and letting each condition be tested alone.",
      },
      {
        questionAr:
          "أضفت قيمة جديدة إلى تعداد حالة طلب، فبنى المشروع بنجاح لكن الطلبات الجديدة تُعالج كقياسية صامتة. ما السبب والوقاية؟",
        questionEn:
          "You add a new value to an order-status enum; the project builds, but new orders are silently processed as standard. What is the cause and prevention?",
        optionsAr: [
          "التعداد يحتاج إعادة ترجمة يدوية لكل مشروع",
          "تعبيرات `switch` فيها ذراع `_` شاملة تسكت تحذير الشمولية؛ عدّد حالات التعداد صراحة ليدق المترجم ناقوسًا عند أي جديد",
          "القيمة الجديدة تحتاج رقمًا صريحًا أكبر من السابقات",
          "المعالجة القياسية هي السلوك الصحيح دائمًا للحالات الجديدة",
        ],
        optionsEn: [
          "Enums need manual recompilation of every project",
          "Switch expressions have a catch-all _ arm silencing the exhaustiveness warning; enumerate enum cases explicitly so the compiler alarms on any new one",
          "The new value needs an explicit number larger than previous ones",
          "Standard processing is always the correct behavior for new cases",
        ],
        answer: 1,
        explanationAr:
          "الذراع الشاملة تلتقط الجديد بصمت؛ تعداد الحالات صراحة يجعل المترجم شريك صيانة يطالب بمعالجة كل حالة عند إضافتها.",
        explanationEn:
          "The catch-all arm silently absorbs the new case; enumerating cases explicitly makes the compiler a maintenance partner demanding handling for each addition.",
      },
      {
        questionAr:
          "مولّد `yield` يتحقق من وسيطه داخله، فاستدعاه زميل بوسيط فاسد ولم يظهر خطأ حتى تجوّل التسلسل بعد دقائق في مكان آخر. ما التفسير والإصلاح؟",
        questionEn:
          "A yield generator validates its argument inside itself; a colleague calls it with a bad argument and no error appears until enumeration minutes later elsewhere. What is the explanation and fix?",
        optionsAr: [
          "الاستثناءات تتأخر دائمًا في `.NET`؛ لا إصلاح",
          "الوسيط الفاسد صُحح تلقائيًا عند التجول",
          "التنفيذ المؤجل: جسم المولّد لا يعمل عند الاستدعاء؛ افصل تحققًا فوريًا في دالة عادية عن توليد كسول داخلي",
          "يجب تحويل التسلسل إلى قائمة عند كل استدعاء",
        ],
        optionsEn: [
          "Exceptions always delay in .NET; no fix exists",
          "The bad argument auto-corrected at enumeration",
          "Deferred execution: the generator body does not run at call time; separate immediate validation in a normal method from inner lazy generation",
          "The sequence must be materialized to a list at every call",
        ],
        answer: 2,
        explanationAr:
          "الكسل يعني تأجيل كل الجسم بما فيه التحقق؛ نمط الدالة الخارجية المتحققة والداخلية المولّدة يعطي فشلًا فوريًا عند الخطأ وتوليدًا كسولًا عند الصواب.",
        explanationEn:
          "Laziness defers the whole body including validation; the outer-validating, inner-generating pattern gives immediate failure on error and lazy generation on success.",
      },
      {
        questionAr:
          "كود يلتقط `Exception` العام في كل طبقة ويعيد رميه بـ`throw ex;` فتصل السجلات بلا أثر تتبع مفيد. ما الممارسة الصحيحة؟",
        questionEn:
          "Code catches general Exception at every layer and rethrows with throw ex;, so logs arrive without a useful stack trace. What is the correct practice?",
        optionsAr: [
          "التقاط أضيق والتسجيل برسائل أطول في كل طبقة",
          "إعادة الرمي بـ`throw ex;` مع إضافة رسالة جديدة كل مرة",
          "ابتلاع الاستثناء في أول طبقة لمنع ضجيج السجلات",
          "التقاط ما يُعالج أو يُضاف إليه سياق فقط، وإعادة الرمي بـ`throw;` الحافظة لأثر التتبع، ومعالج عام واحد في القمة يسجّل وينهي بأمان",
        ],
        optionsEn: [
          "Catching narrower and logging longer messages at every layer",
          "Rethrowing with throw ex; adding a new message each time",
          "Swallowing the exception at the first layer to prevent log noise",
          "Catching only what is remedied or given context, rethrowing with throw; preserving the stack trace, and one general handler at the top logging and ending safely",
        ],
        answer: 3,
        explanationAr:
          "`throw ex;` يعيد ضبط أثر التتبع فيمحو منشأ العطل، والالتقاط العبثي في كل طبقة ضجيج؛ الانضباط التقاط هادف وأثر محفوظ ومعالج قمة واحد.",
        explanationEn:
          "throw ex; resets the stack trace erasing the fault's origin, and pointless catching at every layer is noise; discipline is purposeful catching, preserved trace, and one top handler.",
      },
    ],
  },
];
