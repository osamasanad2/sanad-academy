import type { CourseLesson } from "@/data/course-types";

export const cppUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "cpp-mental-model-compilation",
    titleAr:
      "البداية الجامعية في C++: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in C++: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. مدخل دورة `C++` في مجال اللغات (`Languages Domain`)، لغة المسارات التي تطلب تحكمًا كاملًا في الذاكرة والأداء: الأنظمة (`Systems`)، والبرمجة عالية الأداء (`Performance`)، ومحركات الألعاب (`Game Engines`)، والأنظمة المدمجة (`Embedded`). من جاء من `Python` أو `Java` يملك مفاهيم المتغيرات والدوال والأصناف، لكنه سيقابل هنا عقدًا مختلفًا: لا آلة افتراضية، ولا جامع قمامة، ولا شبكة أمان وقت التشغيل؛ بل مترجم (`Compiler`) يحوّل شيفرتك إلى شيفرة آلة أصلية، وذاكرة تديرها أنت أو تديرها أنماط الملكية الحديثة عنك. نبني في هذا الدرس النموذج الذهني الذي يفسّر كل ما يأتي: مبدأ التجريد بلا كلفة إضافية (`Zero-Overhead Abstraction`)، ودلالات القيمة (`Value Semantics`)، وخط التجميع من المعالجة المسبقة إلى الربط، والفرق بين المكدّس (`Stack`) والكومة (`Heap`)، ولماذا السلوك غير المعرّف (`Undefined Behavior`) أخطر من أي استثناء عرفته سابقًا.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. The entry to the C++ course in the languages domain, serving the paths that demand full control over memory and performance: systems programming, high-performance software, game engines, and embedded systems. Coming from Python or Java you already own variables, functions, and classes, but here you meet a different contract: no virtual machine, no garbage collector, and no runtime safety net; instead a compiler translates your code into native machine code, and memory is managed by you or by modern ownership patterns on your behalf. In this lesson we build the mental model that explains everything ahead: zero-overhead abstraction, value semantics, the compilation pipeline from preprocessing to linking, the difference between stack and heap, and why undefined behavior is more dangerous than any exception you have met before.",
    duration: "135 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/ub",
    prerequisitesAr: [
      "مجال اللغات، ومساراتها الأنظمة والأداء والألعاب والمدمجة؛ نفترض أساسيات برمجة سابقة بأي لغة، لا خبرة `C++` إطلاقًا.",
      "راحة مع الطرفية (`Terminal`): التنقل بين المجلدات وتشغيل أوامر وقراءة رسائل خطأ نصية؛ سنبني ونشغّل من سطر الأوامر طوال الدورة.",
      "لا حاجة لمعرفة `C` مسبقًا، بل العكس: سنعلّم `C++` الحديثة (`C++20`) مباشرة، ونحذّر صراحة من عادات `C` القديمة حين تظهر.",
    ],
    prerequisitesEn: [
      "The languages domain, serving systems, performance, game, and embedded paths; we assume prior programming basics in any language and zero C++ experience.",
      "Terminal comfort: moving between folders, running commands, and reading textual error messages; we build and run from the command line throughout the course.",
      "No prior C knowledge needed; in fact we teach modern C++ (C++20) directly and explicitly warn against old C habits whenever they appear.",
    ],
    objectivesAr: [
      "شرح مبدأ التجريد بلا كلفة إضافية (`Zero-Overhead`) ولماذا تستطيع `std::vector` و`std::sort` منافسة شيفرة يدوية منخفضة المستوى.",
      "التمييز بين دلالات القيمة (`Value Semantics`) في `C++` ودلالات المرجع الضمنية في `Python` و`Java`، والتنبؤ بمتى يحدث نسخ فعلي.",
      "تتبّع خط التجميع كاملًا: معالجة مسبقة (`Preprocessing`)، ترجمة (`Compilation`) لكل وحدة، ثم ربط (`Linking`)، وتشخيص أي مرحلة أنتجت خطأ ما.",
      "التمييز بين ذاكرة المكدّس (`Stack`) والكومة (`Heap`) من حيث العمر والكلفة والملكية، واختيار موضع كل كائن بوعي.",
      "تعريف السلوك غير المعرّف (`Undefined Behavior`) ولماذا لا يعني «يعمل على جهازي» أنه صحيح، وما أدوات كشفه منذ اليوم الأول.",
    ],
    objectivesEn: [
      "Explain zero-overhead abstraction and why std::vector and std::sort can rival hand-written low-level code.",
      "Distinguish C++ value semantics from the implicit reference semantics of Python and Java, and predict when a real copy happens.",
      "Trace the full compilation pipeline: preprocessing, compilation of each translation unit, then linking, and diagnose which stage produced a given error.",
      "Distinguish stack and heap memory by lifetime, cost, and ownership, and choose where each object lives deliberately.",
      "Define undefined behavior, why 'it works on my machine' does not mean correct, and which tools detect it from day one.",
    ],
    explanationAr: [
      "وُلدت `C++` من سؤال عملي: كيف نكتب تجريدات عالية المستوى — أصنافًا وقوالب ومكتبة قياسية غنية — دون أن ندفع ثمنها أداءً؟ إجابة مصممها بيارن ستروستروب هي مبدأ **التجريد بلا كلفة إضافية**: ما لا تستخدمه لا تدفع ثمنه، وما تستخدمه لا تستطيع كتابته يدويًا بكفاءة أعلى جوهريًا. لا توجد آلة افتراضية تفسر شيفرتك، ولا جامع قمامة يتوقف فجأة، ولا فحص حدود إجباري في كل وصول؛ المترجم يحوّل التجريدات إلى شيفرة آلة مباشرة، وكثير منها يذوب تمامًا وقت الترجمة عبر التضمين (`Inlining`) والتخصص القالبي (`Template Instantiation`). لهذا تهيمن `C++` على محركات الألعاب والمتصفحات وأنظمة التداول والبرمجيات المدمجة: تمنحك لغة عالية المستوى بعقد أداء قريب من لغة التجميع. لكن الحرية نفسها تعني أن المترجم يثق بك؛ حين تخالف قواعد اللغة لا يوقفك وقت التشغيل غالبًا، بل ينتج برنامجًا سلوكه غير مضمون، وهذا هو ثمن العقد الذي يجب أن تفهمه قبل كتابة سطر واحد.",
      "أعمق اختلاف عن `Python` و`Java` هو **دلالات القيمة**: المتغير في `C++` ليس اسمًا يشير إلى كائن يعيش في مكان آخر، بل هو الكائن نفسه محفوظًا في ذاكرة المتغير. حين تكتب إسنادًا بين كائنين فأنت تنسخ القيمة نسخًا حقيقيًا، وحين تمرر كائنًا إلى دالة بالقيمة تحصل الدالة على نسختها المستقلة، وحين يخرج متغير من نطاقه (`Scope`) يُدمَّر كائنه فورًا وبشكل حتمي. هذه الحتمية هي أساس نمط `RAII` الذي سنبنيه في الدرس السادس: ربط عمر المورد بعمر كائن محلي. في المقابل، المراجع (`References`) والمؤشرات (`Pointers`) أدوات صريحة تختارها حين تريد مشاركة أو إحالة، لا سلوك افتراضي خفي. من يفهم دلالات القيمة يفهم لماذا النسخ قد يكون مكلفًا، ولماذا `const&` هو التمرير الافتراضي للكائنات الكبيرة، ولماذا لا توجد «تسريبات ذاكرة» غامضة بل ملكية واضحة يجب تصميمها.",
      "برنامج `C++` لا «يُشغَّل» من الشيفرة المصدرية مباشرة، بل يمر **بخط تجميع** من مراحل منفصلة يجب أن تميّز أخطاء كل منها. أولًا المعالج المسبق (`Preprocessor`) يعالج التوجيهات مثل `#include` فيلصق نص الترويسات مكانها ويوسّع الماكرو. ثم يترجم المترجم كل ملف مصدري مع ترويساته — ما يسمى وحدة ترجمة (`Translation Unit`) — إلى ملف كائن (`Object File`) فيه شيفرة آلة ورموز غير محلولة بعد. أخيرًا يربط الرابط (`Linker`) ملفات الكائنات والمكتبات في ملف تنفيذي واحد، محلّلًا كل رمز إلى تعريفه. أخطاء الصياغة والأنواع تأتي من المترجم وتشير إلى سطر؛ أما «مرجع غير معرّف» (`Undefined Reference`) فيأتي من الرابط ويعني أنك أعلنت شيئًا ولم تعرّفه أو لم تربط مكتبته. فهم هذا الخط يفسّر أيضًا لماذا الترويسات تحمل إعلانات غالبًا، ولماذا تغيير ترويسة يعيد ترجمة كل ما يضمّنها، ولماذا أنظمة البناء مثل `CMake` موجودة أصلًا.",
      "أين تعيش كائناتك؟ في مكانين رئيسيين. **المكدّس** (`Stack`) ذاكرة تلقائية مرتبطة باستدعاءات الدوال: كل استدعاء يدفع إطارًا (`Frame`) فيه متغيراته المحلية، وعند العودة يُسحب الإطار وتُدمَّر الكائنات بترتيب عكسي، بسرعة شبه مجانية وحتمية كاملة، لكن حجمه محدود ولا يصلح لبيانات تعيش بعد عودة الدالة أو ضخمة الحجم. **الكومة** (`Heap`) ذاكرة ديناميكية تطلبها صراحة أو عبر حاويات مثل `std::vector` و`std::string`، تعيش حتى تحرّرها، وكلفتها أعلى وإدارتها مسؤوليتك — ولهذا تخفيها المكتبة القياسية خلف ملكية آمنة. وفوق الاثنين يلوح **السلوك غير المعرّف**: تجاوز حدود مصفوفة، أو استخدام مؤشر بعد تحريره، أو قراءة متغير غير مهيأ، كلها أخطاء لا يفرض المعيار لها أي سلوك؛ قد «يعمل» البرنامج اليوم وينهار غدًا أو يفتح ثغرة أمنية. الصدق المهني هنا: `C++` ليست لغة آمنة افتراضيًا، لكن `C++` الحديثة بأدواتها — الحاويات، والملكية الذكية، والمعقّمات (`Sanitizers`)، والتحذيرات الصارمة — تجعل كتابة شيفرة آمنة وسريعة ممكنة لمن يلتزم أنماطها.",
    ],
    explanationEn: [
      "C++ was born from a practical question: how do we write high-level abstractions—classes, templates, a rich standard library—without paying for them in performance? Its designer Bjarne Stroustrup answered with the **zero-overhead abstraction** principle: what you do not use, you do not pay for, and what you do use, you could not hand-write substantially more efficiently. There is no virtual machine interpreting your code, no garbage collector pausing unpredictably, and no mandatory bounds check on every access; the compiler turns abstractions into direct machine code, and many dissolve entirely at compile time through inlining and template instantiation. That is why C++ dominates game engines, browsers, trading systems, and embedded software: a high-level language with a performance contract close to assembly. But the same freedom means the compiler trusts you; when you break the language rules it usually does not stop you at runtime, it produces a program whose behavior is not guaranteed, and that is the price of the contract you must understand before writing a single line.",
      "The deepest difference from Python and Java is **value semantics**: a variable in C++ is not a name pointing at an object living elsewhere, it is the object itself stored in the variable's memory. Assigning one object to another copies the value for real, passing an object to a function by value gives the function its own independent copy, and when a variable leaves its scope its object is destroyed immediately and deterministically. This determinism is the foundation of the RAII pattern we build in lesson six: tying a resource's lifetime to a local object's lifetime. References and pointers, by contrast, are explicit tools you choose when you want sharing or indirection, not a hidden default. Whoever understands value semantics understands why copies can be expensive, why const& is the default way to pass large objects, and why there are no mysterious 'memory leaks' but clear ownership that must be designed.",
      "A C++ program is not 'run' directly from source; it passes through a **compilation pipeline** of separate stages whose errors you must distinguish. First the preprocessor handles directives such as #include, pasting header text in place and expanding macros. Then the compiler translates each source file together with its headers—a translation unit—into an object file containing machine code and still-unresolved symbols. Finally the linker joins object files and libraries into one executable, resolving every symbol to its definition. Syntax and type errors come from the compiler and point at a line; an 'undefined reference', however, comes from the linker and means you declared something without defining it or without linking its library. Understanding this pipeline also explains why headers mostly carry declarations, why changing a header recompiles everything that includes it, and why build systems such as CMake exist at all.",
      "Where do your objects live? In two main places. The **stack** is automatic memory tied to function calls: each call pushes a frame holding its local variables, and on return the frame is popped and objects are destroyed in reverse order, at near-zero cost and with full determinism, but its size is limited and it cannot hold data that must outlive the function or huge buffers. The **heap** is dynamic memory you request explicitly or through containers such as std::vector and std::string; it lives until you release it, costs more, and its management is your responsibility—which is why the standard library hides it behind safe ownership. Above both looms **undefined behavior**: indexing past an array, using a pointer after freeing it, or reading an uninitialized variable are errors for which the standard mandates no behavior at all; the program may 'work' today, crash tomorrow, or open a security hole. Professional honesty here: C++ is not safe by default, but modern C++ with its tools—containers, smart ownership, sanitizers, and strict warnings—makes writing safe and fast code achievable for those who follow its patterns.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل C++",
          en: "University start 1: what programming is, before C++",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (C++ هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (C++ here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت C++ والمحرر خطوة بخطوة",
          en: "University start 2: install C++ and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت مترجمًا: على ويندوز Visual Studio مع عبء Desktop development with C++ أو MinGW-w64، وعلى macOS أدوات Xcode بـ xcode-select --install، وعلى Linux حزمة build-essential. تحقق بـ g++ --version أو cl. ثبّت VS Code مع إضافة C/C++.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install a compiler: Visual Studio C++ workload or MinGW-w64 on Windows, Xcode tools on macOS, build-essential on Linux. Check g++ --version. Install VS Code with the C/C++ extension.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في C++",
          en: "University start 3: your first Hello World in C++",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه hello.cpp واكتب الكود التالي كما هو، ثم شغّله بالأمر: g++ -std=c++20 hello.cpp -o hello && ./hello. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named hello.cpp, write this code exactly, then run: g++ -std=c++20 hello.cpp -o hello && ./hello. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "cpp",
          snippet:
            '#include <iostream>\nint main() {\n    std::cout << "Hello, World!\\n";\n    return 0;\n}',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) #include <iostream> يجلب أدوات الطباعة. (2) int main() نقطة بدء البرنامج. (3) std::cout << يطبع النص، و\\n تعني سطرًا جديدًا. (4) return 0 تعني انتهى البرنامج بنجاح.",
            en: "Line by line: include brings printing tools, main is the entry point, std::cout << prints, \\n is a new line, and return 0 means success.",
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
            "أنواع C++ الأساسية: int للعدد الصحيح، double للعشري، bool للمنطقي، char لحرف واحد، وstd::string للنص. النوع يُكتب قبل الاسم، واختيار النوع الصحيح مهم لأن C++ تتحكم بالذاكرة بدقة.",
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core C++ types: int, double, bool, char, and std::string. The type precedes the name, and choosing it matters because C++ controls memory precisely.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "cpp",
          snippet:
            'std::string name = "سارة";\nint age = 20;\nbool isStudent = true;\nstd::cout << name << " " << age << " " << isStudent << "\\n";',
          explanation: {
            ar: "شرح سطرًا سطرًا: النوع ثم الاسم ثم = ثم القيمة ثم فاصلة منقوطة. std::string نص (يحتاج #include <string>)، int عدد صحيح، bool منطقي يطبع 1 بدل true. علامة << ترسل القيم واحدة بعد الأخرى إلى الشاشة.",
            en: "Type, name, equals, value, semicolon. std::string is text, int a whole number, bool prints 1 for true, and << sends values to the screen in order.",
          },
          expectedOutput: "سارة 20 1",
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
          ar: "دلالات القيمة بيدك: النسخ حقيقي والتدمير حتمي",
          en: "Value semantics in your hands: copies are real, destruction is deterministic",
        },
        paragraphs: {
          ar: [
            "جرّب الفرق بنفسك: أنشئ `std::string` ثم انسخها إلى متغير ثانٍ وعدّل النسخة؛ الأصل لا يتأثر، لأن لكل متغير ذاكرته الخاصة. قارن ذلك بـ`Python` حيث الإسناد يربط اسمًا ثانيًا بالكائن نفسه فيتأثر الطرفان بالتعديل. في `C++` المشاركة قرار صريح: مرجع (`Reference`) باسم آخر للكائن نفسه، أو مؤشر يحمل عنوانه، وكلاهما تكتبه بيدك وتراه في الشيفرة. هذه الصراحة هي ما يجعل تحليل الأداء ممكنًا: ترى النسخ في التوقيعات، وترى الإحالة في الأنواع، ولا شيء يحدث خلف ظهرك إلا ما صممته المكتبة ووثّقته.",
            "والوجه الآخر للحتمية هو التدمير: حين يخرج كائن محلي من نطاقه يُستدعى مدمّره (`Destructor`) فورًا، بترتيب عكسي للإنشاء، سواء خرجت بعودة طبيعية أو باستثناء. لا انتظار لجامع قمامة ولا توقيت غامض؛ لهذا تستطيع ربط إغلاق ملف أو تحرير قفل أو إعادة ذاكرة بلحظة خروج النطاق، وهو قلب `RAII`. في المثال التالي صنف صغير يطبع إنشاءه وتدميره لترى العمر بعينيك، ولاحظ أن نسخ الكائن ينشئ كائنًا جديدًا مستقلًا بمدمّر خاص به.",
          ],
          en: [
            "Try the difference yourself: create a std::string, copy it into a second variable, and modify the copy; the original is unaffected because each variable owns its memory. Compare Python, where assignment binds a second name to the same object so both sides see mutations. In C++ sharing is an explicit decision: a reference as another name for the same object, or a pointer holding its address, and you write both by hand and see them in the code. This explicitness is what makes performance analysis possible: you see copies in signatures, you see indirection in types, and nothing happens behind your back except what the library designed and documented.",
            "The other face of determinism is destruction: when a local object leaves its scope, its destructor runs immediately, in reverse order of construction, whether you exit by normal return or by exception. No waiting for a garbage collector and no mysterious timing; that is why you can tie closing a file, releasing a lock, or returning memory to the moment of scope exit, which is the heart of RAII. In the example below a small class prints its construction and destruction so you see lifetime with your own eyes, and note that copying the object creates a new كائن مستقل with its own destructor.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

struct Tracer {
    std::string name;
    explicit Tracer(std::string n) : name(std::move(n)) {
        std::cout << "constructed: " << name << '\\n';
    }
    ~Tracer() { std::cout << "destroyed:   " << name << '\\n'; }
};

int main() {
    std::string original = "sanad";
    std::string copy = original;   // نسخة حقيقية مستقلة
    copy += "-academy";
    std::cout << original << " | " << copy << '\\n';

    Tracer outer{"outer"};
    {
        Tracer inner{"inner"};
        std::cout << "inside inner scope\\n";
    }  // الداخلي يُدمّر هنا حتميًا
    std::cout << "back in main\\n";
}  // الخارجي يُدمّر هنا`,
          explanation: {
            ar: "النسخ مستقل فلا يتأثر الأصل، والمدمّرات تعمل لحظة خروج النطاق بترتيب عكسي؛ هذا هو عقد دلالات القيمة والحتمية الذي تُبنى عليه الملكية الحديثة.",
            en: "The copy is independent so the original is unaffected, and destructors run the moment scope exits in reverse order; this is the value-semantics determinism contract modern ownership builds on.",
          },
          expectedOutput: `sanad | sanad-academy
constructed: outer
constructed: inner
inside inner scope
destroyed:   inner
back in main
destroyed:   outer`,
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: النسخ ليس عدوًا، النسخ الخفي هو العدو",
            en: "Note: copies are not the enemy; hidden copies are",
          },
          body: {
            ar: "نسخ كائنات صغيرة رخيص وآمن وغالبًا الأسرع. المشكلة نسخ حاويات ضخمة دون قصد في حلقة أو تمرير دالة؛ وعلاجها `const&` والنقل (`Move Semantics`) لاحقًا، لا الخوف من القيم نفسها.",
            en: "Copying small objects is cheap, safe, and often fastest. The problem is unintentionally copying huge containers in a loop or function pass; the cure is const& and later move semantics, not fear of values themselves.",
          },
        },
      },
      {
        title: {
          ar: "خط التجميع ومواضع الذاكرة: أين حدث الخطأ وأين يعيش الكائن؟",
          en: "The pipeline and memory places: where did the error happen, and where does the object live?",
        },
        paragraphs: {
          ar: [
            "حين يفشل البناء اسأل أولًا: أي مرحلة تتكلم؟ رسالة فيها اسم ملف ورقم سطر ونوع غير متطابق من المترجم؛ رسالة «`undefined reference to`» بلا سطر من الرابط وتعني تعريفًا مفقودًا أو مكتبة غير مربوطة؛ ورسالة من المعالج المسبق تعني ترويسة غير موجودة أو ماكرو مكسورًا. كل ملف `.cpp` مع ترويساته وحدة ترجمة مستقلة تُترجم وحدها، فلا يرى المترجم تعريفات ملفات أخرى بل إعلاناتها فقط، ولهذا تفصل الترويسات الإعلان عن التنفيذ. أنظمة البناء مثل `CMake` تدير هذا كله: أي ملفات تُترجم، وبأي أعلام، وبأي مكتبات تُربط، وهو موضوع الدرس التالي عمليًا.",
            "وموضع الذاكرة قرار تصميم يومي: متغير محلي صغير على المكدّس مجانًا تقريبًا ويُدمَّر تلقائيًا؛ بيانات ضخمة أو طويلة العمر على الكومة لكن عبر مالك آمن مثل `std::vector` الذي يعيش هو نفسه على المكدّس بينما عناصره على الكومة. هذا النمط — مقبض صغير محلي يملك موردًا ديناميكيًا — هو روح `C++` الحديثة كلها. الجدول التالي يلخص قرارات الموضع والمرحلة التي ستواجهها يوميًا، واحفظه مرجعًا للوحدة كلها.",
          ],
          en: [
            "When a build fails, first ask: which stage is speaking? A message with a file name, line number, and type mismatch is from the compiler; an 'undefined reference to' message with no line is from the linker and means a missing definition or an unlinked library; a preprocessor message means a missing header or a broken macro. Each .cpp file with its headers is an independent translation unit compiled alone, so the compiler never sees other files' definitions, only their declarations, which is why headers separate declaration from implementation. Build systems such as CMake manage all of this: which files compile, with which flags, and linked against which libraries, which is next lesson's practical topic.",
            "Memory placement is a daily design decision: a small local variable on the stack is nearly free and destroyed automatically; large or long-lived data belongs on the heap but through a safe owner such as std::vector, which itself lives on the stack while its elements live on the heap. This pattern—a small local handle owning a dynamic resource—is the spirit of all modern C++. The table below summarizes the placement and stage decisions you will face daily; keep it as a reference for the whole unit.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <vector>

int main() {
    int local = 42;                    // المكدس: تلقائي ومجاني
    std::vector<int> data(1'000'000);  // المقبض على المكدس والعناصر على الكومة
    data[0] = local;
    std::cout << "local=" << local
              << " size=" << data.size()
              << " first=" << data[0] << '\\n';
    // لا تحرير يدوي: مدمّر vector يحرر كتلة الكومة.
    // مراحل بناء: معالجة قبلية -> ترجمة كل .cpp -> ربط تنفيذي.
}`,
          explanation: {
            ar: "المقبض المحلي على المكدّس يملك كتلة كومة ضخمة ويحررها حتميًا عند خروج النطاق؛ لا `new` ولا `delete` يدويان في شيفرة حديثة سليمة.",
            en: "The local handle on the stack owns a huge heap block and releases it deterministically at scope exit; no manual new or delete in sound modern code.",
          },
          expectedOutput: "local=42 size=1000000 first=42",
        },
        table: {
          title: {
            ar: "جدول قرار: مرحلة الخطأ وموضع الذاكرة",
            en: "Decision table: error stage and memory placement",
          },
          headers: {
            ar: [
              "الموقف",
              "المرحلة أو الموضع",
              "ماذا يعني فعلًا",
              "قرارك العملي",
            ],
            en: [
              "Situation",
              "Stage or place",
              "What it really means",
              "Your practical decision",
            ],
          },
          rows: [
            {
              cellsAr: [
                "خطأ نوع أو صياغة برقم سطر",
                "المترجم (`Compiler`)",
                "وحدة ترجمة واحدة خالفت قواعد اللغة",
                "اقرأ أول خطأ فقط وأصلحه؛ الباقي غالبًا صداه",
              ],
              cellsEn: [
                "Type or syntax error with a line number",
                "Compiler",
                "One translation unit broke language rules",
                "Read only the first error and fix it; the rest is usually its echo",
              ],
            },
            {
              cellsAr: [
                "`undefined reference to f()`",
                "الرابط (`Linker`)",
                "أُعلنت `f` ولم يوجد تعريفها أو مكتبتها",
                "عرّف الدالة أو اربط المكتبة في `CMake`",
              ],
              cellsEn: [
                "undefined reference to f()",
                "Linker",
                "f was declared but its definition or library is missing",
                "Define the function or link the library in CMake",
              ],
            },
            {
              cellsAr: [
                "متغير محلي صغير قصير العمر",
                "المكدّس (`Stack`)",
                "عمر مرتبط بالنطاق وتدمير حتمي مجاني",
                "الاختيار الافتراضي؛ لا تطلب كومة بلا سبب",
              ],
              cellsEn: [
                "Small short-lived local variable",
                "Stack",
                "Scope-bound lifetime, free deterministic destruction",
                "The default choice; do not request heap without a reason",
              ],
            },
            {
              cellsAr: [
                "بيانات ضخمة أو عمرها أطول من الدالة",
                "الكومة عبر مالك (`Heap` via owner)",
                "مقبض محلي يملك كتلة ديناميكية ويحررها",
                "استخدم `std::vector` أو `std::string` أو مؤشرًا ذكيًا",
              ],
              cellsEn: [
                "Huge data or lifetime beyond the function",
                "Heap via an owner",
                "A local handle owns and releases a dynamic block",
                "Use std::vector, std::string, or a smart pointer",
              ],
            },
            {
              cellsAr: [
                "تجاوز حدود أو مؤشر محرَّر",
                "سلوك غير معرّف (`UB`)",
                "المعيار لا يضمن أي نتيجة إطلاقًا",
                "فعّل المعقّمات والتحذيرات؛ لا تثق بـ«يعمل عندي»",
              ],
              cellsEn: [
                "Out-of-bounds or freed pointer",
                "Undefined behavior (UB)",
                "The standard guarantees no result at all",
                "Enable sanitizers and warnings; never trust 'works for me'",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: «يعمل على جهازي» ليست حجة في `C++`",
            en: "Warning: 'works on my machine' is not an argument in C++",
          },
          body: {
            ar: "السلوك غير المعرّف قد يبدو سليمًا بمترجم ومستوى تحسين، وينهار أو يُستغل أمنيًا بآخر. الحكم الوحيد هو قواعد اللغة وأدوات الفحص: تحذيرات صارمة، ومعقّم عناوين وسلوك (`ASan`/`UBSan`) في كل بناء تطويري.",
            en: "Undefined behavior may look fine under one compiler and optimization level, and crash or become a security exploit under another. The only judge is the language rules plus checking tools: strict warnings and address/undefined sanitizers (ASan/UBSan) in every development build.",
          },
        },
      },
      {
        title: {
          ar: "التجريد بلا كلفة عمليًا: لماذا المكتبة القياسية سريعة؟",
          en: "Zero-overhead in practice: why is the standard library fast?",
        },
        paragraphs: {
          ar: [
            "حين تستدعي `std::sort` على `std::vector<int>` فأنت لا تستدعي دالة عامة بطيئة تفحص الأنواع وقت التشغيل؛ القوالب (`Templates`) تولّد وقت الترجمة شيفرة متخصصة لنوع عناصرك ومقارنتك بالضبط، وتُضمَّن المقارنات الصغيرة داخل الحلقات، فيقترب الناتج مما تكتبه يدويًا لمصفوفة خام — بل يتفوق غالبًا لأن خوارزمية المكتبة مضبوطة ومختبَرة على نطاق واسع. هذا هو التجريد بلا كلفة وهو يعمل: تعبير عالٍ مقروء، وشيفرة آلة لا تحمل ضريبة التجريد. ولهذا قاعدة الدورة الذهبية: استخدم مكتبة `std` أولًا، ولا تكتب حاويات أو خوارزميات يدوية إلا لتعلم أو لقياس يثبت حاجة.",
            "لكن «بلا كلفة» لا تعني «بلا مسؤولية»: المترجم يفترض أن برنامجك خالٍ من السلوك غير المعرّف ويحسّن على هذا الأساس، فتجاوز حدود واحد قد يبرر له حذف فحوص كاملة أو إعادة ترتيب شيفرة بطرق تفاجئك. الأمان في `C++` الحديثة نظام متكامل لا خاصية واحدة: حاويات تملك ذاكرتها، ومراجع بدل مؤشرات خام، و`const` يمنع التعديل العرضي، وتحذيرات `-Wall -Wextra`، ومعقّمات تكشف التجاوز والتسريب وقت التشغيل التجريبي. من يلتزم هذا النظام يكتب شيفرة تنافس `C` أداءً وتقترب من اللغات المدارة أمانًا عمليًا، ومن يتجاهله يكتب قنابل موقوتة سريعة.",
          ],
          en: [
            "When you call std::sort on a std::vector<int> you are not calling a slow generic function that checks types at runtime; templates generate, at compile time, code specialized for exactly your element type and comparator, and small comparisons are inlined into the loops, so the result approaches what you would hand-write for a raw array—and often beats it, because the library algorithm is tuned and tested at scale. That is zero-overhead abstraction at work: readable high-level expression, machine code carrying no abstraction tax. Hence the course's golden rule: use the std library first, and hand-write containers or algorithms only for learning or when measurement proves a need.",
            "But 'zero cost' does not mean 'zero responsibility': the compiler assumes your program is free of undefined behavior and optimizes on that basis, so a single out-of-bounds access may justify it deleting whole checks or reordering code in ways that surprise you. Safety in modern C++ is an integrated system, not one feature: containers that own their memory, references instead of raw pointers, const preventing accidental mutation, -Wall -Wextra warnings, and sanitizers catching overflows and leaks in test runs. Whoever follows this system writes code rivaling C in performance while approaching managed languages in practical safety; whoever ignores it writes fast time bombs.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <algorithm>
#include <iostream>
#include <vector>

int main() {
    std::vector<int> scores{72, 95, 61, 88, 95, 40};
    std::sort(scores.begin(), scores.end(), std::greater{});
    for (int s : scores) std::cout << s << ' ';
    std::cout << '\\n';
    auto top = std::count_if(scores.begin(), scores.end(),
                             [](int s) { return s >= 90; });
    std::cout << "scores >= 90: " << top << '\\n';
}`,
          explanation: {
            ar: "فرز وعدّ بتعبير عالٍ، وشيفرة متخصصة مولّدة وقت الترجمة لنوع `int` بالضبط؛ لا فحص أنواع وقت التشغيل ولا ضريبة تجريد.",
            en: "Sorting and counting in high-level expression, with code specialized at compile time for exactly int; no runtime type checks and no abstraction tax.",
          },
          expectedOutput: `95 95 88 72 61 40 
scores >= 90: 2`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ثق بالمكتبة وقِس قبل أن «تحسّن» يدويًا",
            en: "Tip: trust the library and measure before hand-optimizing",
          },
          body: {
            ar: "أغلب «التحسينات» اليدوية المبكرة أبطأ من `std` وأخطر. اكتب الواضح بالمكتبة، ثم قِس بملف تعريف (`Profiler`)، وحسّن فقط ما يثبت القياس أنه عنق زجاجة.",
            en: "Most early hand optimizations are slower than std and more dangerous. Write the clear library version, measure with a profiler, and optimize only what measurement proves is a bottleneck.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: افتراض دلالات مرجع كما في `Python` و`Java`",
          en: "Pitfall: assuming reference semantics as in Python and Java",
        },
        body: {
          ar: "إسناد كائن إلى آخر ينسخه، وتمريره بالقيمة ينسخه، وتعديل النسخة لا يلمس الأصل. إن أردت مشاركة فاكتب مرجعًا `&` صراحة، وإن أردت كفاءة بلا تعديل فاكتب `const&`؛ الصمت في `C++` يعني نسخًا.",
          en: "Assigning an object copies it, passing by value copies it, and mutating the copy never touches the original. If you want sharing write a reference & explicitly, and for efficiency without mutation write const&; silence in C++ means a copy.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: معاملة السلوك غير المعرّف كخطأ عادي",
          en: "Security pitfall: treating undefined behavior as an ordinary bug",
        },
        body: {
          ar: "تجاوز حدود أو استخدام بعد تحرير ليس «قد ينهار» بل ثغرة محتملة يستغلها مهاجم، والمترجم قد يحذف فحوصك اعتمادًا على افتراض غيابه. فعّل `ASan` و`UBSan` في التطوير والاختبارات دائمًا، وعامل أي تقرير منهما كفشل بناء.",
          en: "An out-of-bounds access or use-after-free is not 'might crash' but a potential exploitable vulnerability, and the compiler may delete your checks assuming its absence. Always enable ASan and UBSan in development and tests, and treat any report from them as a build failure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: كتابة `C` بامتداد `.cpp`",
          en: "Pitfall: writing C with a .cpp extension",
        },
        body: {
          ar: "مصفوفات خام ومؤشرات مالكة و`malloc` و`printf` في كل مكان تعني أنك دفعت كلفة `C++` دون مكاسبها. القاعدة: `std::vector` و`std::string` وملكية `RAII` و`std::cout` أو `std::format`، ولا تنزل للمستوى الخام إلا بقياس وسبب موثق.",
          en: "Raw arrays, owning pointers, malloc, and printf everywhere mean you paid C++'s cost without its gains. The rule: std::vector, std::string, RAII ownership, and std::cout or std::format, dropping to the raw level only with measurement and a documented reason.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أثبت النسخ والمشاركة والتدمير ببرنامج واحد",
          en: "Exercise 1: prove copy, sharing, and destruction in one program",
        },
        prompt: {
          ar: "اكتب برنامجًا فيه صنف `Tracer` يطبع الإنشاء والتدمير، وأنشئ كائنًا وانسخه ومرجعًا إليه، وعدّل عبر المرجع، وأثبت بالخرج أن النسخة مستقلة وأن المرجع يشارك الأصل وأن التدمير يحدث عند خروج النطاق بترتيب عكسي.",
          en: "Write a program with a Tracer class printing construction and destruction; create an object, a copy, and a reference to it, mutate through the reference, and prove by output that the copy is independent, the reference shares the original, and destruction happens at scope exit in reverse order.",
        },
        requirements: {
          ar: [
            "الصنف يحمل `std::string name` ومدمّرًا يطبع الاسم، دون أي إدارة ذاكرة يدوية.",
            "عدّل الاسم عبر المرجع واطبع الأصل والنسخة لإثبات الاستقلال والمشاركة معًا.",
            "ضع كائنًا داخل نطاق داخلي `{ }` وأثبت تدميره قبل سطر ما بعد النطاق.",
          ],
          en: [
            "The class holds a std::string name and a destructor printing it, with no manual memory management.",
            "Mutate the name through the reference and print original and copy to prove independence and sharing together.",
            "Place an object inside an inner { } scope and prove it is destroyed before the line after the scope.",
          ],
        },
        hint: {
          ar: "المرجع يُعرَّف بـ`Tracer& alias = original;` ولا ينشئ كائنًا جديدًا فلا مدمّر له؛ قارن عدد رسائل الإنشاء بعدد رسائل التدمير.",
          en: "A reference is declared Tracer& alias = original; and creates no new object, so it has no destructor; compare construction message count with destruction count.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>

struct Tracer {
    std::string name;
    explicit Tracer(std::string n) : name(std::move(n)) {
        std::cout << "ctor " << name << '\\n';
    }
    Tracer(const Tracer& other) : name(other.name + "-copy") {
        std::cout << "copy-ctor " << name << '\\n';
    }
    ~Tracer() { std::cout << "dtor " << name << '\\n'; }
};

int main() {
    Tracer original{"original"};
    Tracer copy = original;        // كائن مستقل
    Tracer& alias = original;      // الكائن نفسه واسم ثانٍ
    alias.name = "renamed";
    std::cout << original.name << " | " << copy.name << '\\n';
    {
        Tracer inner{"inner"};
    }  // المدمّر الداخلي يُطبع هنا
    std::cout << "after inner scope\\n";
}`,
          explanation: {
            ar: "المرجع غيّر الأصل لأنه الاسم الثاني للكائن نفسه، والنسخة بقيت باسمها المستقل، والمدمّرات ظهرت عند حدود النطاقات بترتيب عكسي للإنشاء.",
            en: "The reference renamed the original because it is a second name for the same object, the copy kept its independent name, and destructors appeared at scope boundaries in reverse construction order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: شخّص مرحلة كل خطأ بناء",
          en: "Exercise 2: diagnose the stage of each build error",
        },
        prompt: {
          ar: "لديك ثلاثة أعطال: ترويسة غير موجودة، وخطأ نوع في سطر محدد، و`undefined reference` لدالة معلنة. اكتب لكل عطل: المرحلة المسؤولة، والدليل في الرسالة، والإصلاح الصحيح، ثم أنشئ العطل الثالث فعليًا وأصلحه بتعريف الدالة.",
          en: "You have three failures: a missing header, a type error on a specific line, and an undefined reference to a declared function. For each write the responsible stage, the evidence in the message, and the correct fix; then actually create the third failure and fix it by defining the function.",
        },
        requirements: {
          ar: [
            "تصنيف صحيح للمراحل الثلاث: معالج مسبق، مترجم، رابط، مع دليل نصي من كل رسالة.",
            "إعادة إنتاج `undefined reference` بإعلان دالة واستدعائها دون تعريف، وحفظ رسالة الرابط.",
            "الإصلاح بتعريف الدالة لا بحذف الاستدعاء، وإثبات نجاح الربط والتشغيل.",
          ],
          en: [
            "Correct classification of the three stages: preprocessor, compiler, linker, with textual evidence from each message.",
            "Reproduce the undefined reference by declaring and calling a function without defining it, saving the linker message.",
            "Fix by defining the function, not deleting the call, and prove successful linking and running.",
          ],
        },
        hint: {
          ar: "غياب رقم السطر في رسالة الرابط هو الدليل: الرابط يتعامل مع رموز وملفات كائنات لا مع أسطر مصدرية.",
          en: "The absence of a line number in the linker message is the evidence: the linker deals with symbols and object files, not source lines.",
        },
        solution: {
          language: "cpp",
          code: `// تشخيص مرحلة:
// 1) fatal error: missing.h: No such file -> preprocessor (#include)
// 2) error: cannot convert 'string' to 'int' at line 12 -> compiler
// 3) undefined reference to 'greet()' -> linker (declared, not defined)
#include <iostream>
#include <string>

std::string greet();  // إعلان فقط: يُترجم ويفشل الربط

int main() {
    std::cout << greet() << '\\n';
}

// الإصلاح تعريف في هذا الملف أو .cpp آخر:
std::string greet() { return "hello from the linker stage"; }`,
          explanation: {
            ar: "الإعلان وحده يكفي المترجم ليتجاوز الاستدعاء، لكن الرابط يحتاج تعريفًا فعليًا؛ إضافة التعريف تحل العطل في مرحلته الصحيحة دون لمس منطق البرنامج.",
            en: "A declaration alone satisfies the compiler at the call site, but the linker needs an actual definition; adding the definition fixes the failure at its correct stage without touching program logic.",
          },
        },
      },
    ],
    takeawaysAr: [
      "موضع `C++` في المسار: مجال اللغات بعد `Python` و`Java`، لمسارات الأنظمة والأداء والألعاب والمدمجة حيث التحكم الكامل مطلوب.",
      "التجريد بلا كلفة: ما لا تستخدمه لا تدفع ثمنه، ومكتبة `std` المتخصصة قالبيًا تنافس الشيفرة اليدوية وتتفوق أمانًا.",
      "دلالات القيمة هي الافتراضي: الإسناد والتمرير ينسخان، والمشاركة صريحة بمرجع أو مؤشر، والتدمير حتمي عند خروج النطاق.",
      "خط التجميع ثلاث مراحل مميزة الأخطاء: معالجة مسبقة، ترجمة وحدات، ربط؛ شخّص المرحلة قبل محاولة الإصلاح.",
      "المكدّس للصغير قصير العمر، والكومة عبر مالك آمن للضخم وطويل العمر، والسلوك غير المعرّف خط أحمر تكشفه المعقّمات لا التجربة.",
    ],
    takeawaysEn: [
      "C++ placement in the path: the languages domain after Python and Java, for systems, performance, game, and embedded paths where full control is required.",
      "Zero-overhead abstraction: what you do not use you do not pay for, and the template-specialized std library rivals hand-written code while beating it on safety.",
      "Value semantics are the default: assignment and passing copy, sharing is explicit via reference or pointer, and destruction is deterministic at scope exit.",
      "The pipeline has three stages with distinct errors: preprocessing, compiling units, linking; diagnose the stage before attempting a fix.",
      "Stack for small short-lived data, heap through a safe owner for large long-lived data, and undefined behavior is a red line detected by sanitizers, not by trial.",
    ],
    glossary: [
      {
        term: "Zero-Overhead Abstraction",
        definition: {
          ar: "مبدأ `C++` الأساسي: التجريدات لا تفرض كلفة أداء على من لا يستخدمها، ومن يستخدمها لا يكتب يدويًا أسرع منها جوهريًا.",
          en: "C++'s core principle: abstractions impose no performance cost on those who do not use them, and users could not hand-write substantially faster code.",
        },
      },
      {
        term: "Value Semantics",
        definition: {
          ar: "كون المتغير هو الكائن نفسه في ذاكرته، فالإسناد والتمرير بالقيمة نسخ حقيقي مستقل، لا ربط اسم ثانٍ بكائن مشترك.",
          en: "The variable being the object itself in its own memory, so assignment and pass-by-value are real independent copies, not a second name bound to a shared object.",
        },
      },
      {
        term: "Translation Unit",
        definition: {
          ar: "ملف مصدري واحد مع كل الترويسات التي يضمّنها بعد المعالجة المسبقة، وهو وحدة الترجمة المستقلة التي يحوّلها المترجم إلى ملف كائن.",
          en: "One source file together with all headers it includes after preprocessing; the independent unit the compiler turns into an object file.",
        },
      },
      {
        term: "Stack / Heap",
        definition: {
          ar: "المكدّس ذاكرة تلقائية مرتبطة بالنطاقات والاستدعاءات وتدميرها حتمي، والكومة ذاكرة ديناميكية طويلة العمر تُدار عبر مالك آمن في `C++` الحديثة.",
          en: "The stack is automatic scope-and-call-bound memory with deterministic destruction; the heap is long-lived dynamic memory managed through a safe owner in modern C++.",
        },
      },
      {
        term: "Undefined Behavior (UB)",
        definition: {
          ar: "حالة يخالف فيها البرنامج قواعد اللغة فلا يفرض المعيار أي سلوك؛ قد يعمل أو ينهار أو يُستغل، والمترجم يحسّن مفترضًا غيابه.",
          en: "A state where the program breaks language rules so the standard mandates no behavior; it may work, crash, or be exploited, and the compiler optimizes assuming its absence.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-mental-model-compilation-demo.js
// يحاكي دلالات قيمة وتدمير نطاق وخط بناء.

function makeTracer(name) {
  return { name: name, destroyed: false };
}

// دلالات قيمة: الإسناد ينسخ والتعديل لا يتسرب عائدًا.
const original = makeTracer("original");
const copy = { name: original.name, destroyed: false };
copy.name = "copy-renamed";
console.log("original:", original.name, "| copy:", copy.name);

// دلالات مرجع (صريحة في C++): الاسم البديل يتشارك الكائن.
const alias = original;
alias.name = "renamed-via-alias";
console.log("after alias rename, original:", original.name);

// تدمير حتمي: مكدس نطاق يُدمّر بترتيب عكسي.
const scopeStack = [];
function enterScope(label) {
  scopeStack.push(label);
  console.log("enter scope:", label);
}
function exitScope() {
  const label = scopeStack.pop();
  console.log("destroy locals of:", label, "(destructors run now)");
}
enterScope("main");
enterScope("inner-block");
exitScope();
console.log("back in main; inner objects already destroyed");
exitScope();

// مراحل خط ترجمة وأخطاؤها المميزة.
const pipeline = [
  ["preprocess", "#include pasted, macros expanded", "missing header"],
  ["compile", "each translation unit -> object file", "type error + line"],
  ["link", "object files + libraries -> executable", "undefined reference"],
];
for (const stage of pipeline) {
  console.log(stage[0] + ": " + stage[1] + " | typical error: " + stage[2]);
}

// قرار موضع مكدس مقابل كومة.
function placement(sizeBytes, outlivesFunction) {
  if (outlivesFunction || sizeBytes > 65536) return "heap via owner (vector/string)";
  return "stack (automatic, deterministic)";
}
console.log("int local ->", placement(4, false));
console.log("1M ints ->", placement(4000000, false));
console.log("returned buffer ->", placement(256, true));
console.log("UB warning: out-of-bounds may 'work' here and crash optimized.");`,
    quiz: [
      {
        questionAr:
          "زميل قادم من `Java` كتب إسنادًا بين كائنين `std::string` ثم عدّل الثاني متوقعًا أن يتغير الأول لأنهما «يشيران للكائن نفسه». ماذا يحدث فعلًا ولماذا؟",
        questionEn:
          "A colleague from Java assigns one std::string to another then mutates the second, expecting the first to change because they 'point to the same object'. What actually happens and why?",
        optionsAr: [
          "لا يتغير الأول؛ الإسناد في `C++` نسخ قيمة حقيقي لكل متغير ذاكرته المستقلة",
          "يتغير الأول؛ السلاسل في `C++` مراجع ضمنية كما في `Java`",
          "ينهار البرنامج؛ إسناد السلاسل ممنوع دون مؤشر",
          "يتغير الأول فقط إذا كانا في النطاق نفسه",
        ],
        optionsEn: [
          "The first does not change; assignment in C++ is a real value copy and each variable owns its memory",
          "The first changes; strings in C++ are implicit references as in Java",
          "The program crashes; assigning strings is forbidden without a pointer",
          "The first changes only if both are in the same scope",
        ],
        answer: 0,
        explanationAr:
          "دلالات القيمة هي الافتراضي: المتغير هو الكائن نفسه، والإسناد ينسخ. المشاركة تحتاج مرجعًا صريحًا `std::string&`.",
        explanationEn:
          "Value semantics are the default: the variable is the object itself and assignment copies. Sharing requires an explicit reference std::string&.",
      },
      {
        questionAr:
          "فشل البناء برسالة `undefined reference to compute()` دون أي رقم سطر، رغم أن إعلان الدالة موجود والاستدعاء صحيح الأنواع. أين العطل وما الإصلاح؟",
        questionEn:
          "The build fails with 'undefined reference to compute()' and no line number, although the declaration exists and the call is type-correct. Where is the fault and what is the fix?",
        optionsAr: [
          "المعالج المسبق؛ أضف `#include` آخر",
          "الرابط؛ الدالة معلنة غير معرّفة، فعرّفها أو اربط مكتبتها",
          "المترجم؛ غيّر نوع إرجاع الدالة",
          "وقت التشغيل؛ أعد تشغيل البرنامج بصلاحيات أعلى",
        ],
        optionsEn: [
          "The preprocessor; add another #include",
          "The linker; the function is declared but not defined, so define it or link its library",
          "The compiler; change the function's return type",
          "Runtime; rerun the program with higher privileges",
        ],
        answer: 1,
        explanationAr:
          "غياب رقم السطر ورمز غير محلول بصمة الرابط: الإعلان يكفي المترجم، والتعريف أو المكتبة واجب مرحلة الربط.",
        explanationEn:
          "No line number and an unresolved symbol is the linker's fingerprint: the declaration satisfies the compiler, while the definition or library is the linking stage's requirement.",
      },
      {
        questionAr:
          "برنامج يقرأ عنصرًا بعد نهاية `std::vector` بموضع واحد، ويعمل «بشكل صحيح» في بناء التطوير منذ أسابيع. ما الحكم المهني الصحيح؟",
        questionEn:
          "A program reads one element past the end of a std::vector and has 'worked correctly' in the development build for weeks. What is the correct professional verdict?",
        optionsAr: [
          "صحيح ما دام يعمل؛ التجاوز بموضع واحد مسموح عمليًا",
          "صحيح في التطوير وسيُصلح نفسه في بناء الإصدار المحسّن",
          "سلوك غير معرّف خطير؛ قد ينهار أو يُستغل مع مترجم أو تحسين آخر، ويجب كشفه بالمعقّمات وإصلاحه",
          "خطأ أسلوبي فقط لا يؤثر في النتائج",
        ],
        optionsEn: [
          "Correct as long as it works; one past the end is practically allowed",
          "Correct in development and will fix itself in the optimized release build",
          "Dangerous undefined behavior; it may crash or be exploited under another compiler or optimization, and must be caught with sanitizers and fixed",
          "A mere style issue that does not affect results",
        ],
        answer: 2,
        explanationAr:
          "المعيار لا يضمن أي سلوك بعد التجاوز، والمترجم يحسّن مفترضًا غيابه؛ «يعمل عندي» ليست دليل سلامة أبدًا.",
        explanationEn:
          "The standard guarantees no behavior after an out-of-bounds access, and the compiler optimizes assuming its absence; 'works for me' is never proof of safety.",
      },
      {
        questionAr:
          "دالة تحتاج مخزنًا مؤقتًا من عشرة ملايين `double` أثناء حسابها فقط. ما الموضع الصحيح ولماذا؟",
        questionEn:
          "A function needs a temporary buffer of ten million doubles during its computation only. What is the correct placement and why?",
        optionsAr: [
          "مصفوفة محلية خام على المكدّس؛ أسرع دائمًا مهما كبرت",
          "متغير عام ثابت؛ يعيش طوال البرنامج فلا يُحرَّر أبدًا",
          "كومة عبر `new` خام و`delete` يدوي في نهاية الدالة",
          "كومة عبر مالك محلي `std::vector<double>`؛ الحجم يفوق المكدّس، والمدمّر يحرر حتميًا عند الخروج",
        ],
        optionsEn: [
          "A raw local array on the stack; always fastest however large",
          "A static global variable; it lives for the whole program so is never freed",
          "Heap via raw new and manual delete at the end of the function",
          "Heap via a local owner std::vector<double>; the size exceeds the stack, and the destructor frees deterministically on exit",
        ],
        answer: 3,
        explanationAr:
          "ثمانون ميغابايت تفوق حد المكدّس النموذجي وتسبب فيضًا؛ المقبض المحلي المالك على الكومة هو النمط الحديث الآمن والحتمي.",
        explanationEn:
          "Eighty megabytes exceeds a typical stack limit and overflows it; a local owning handle to heap memory is the safe deterministic modern pattern.",
      },
    ],
  },
  {
    slug: "cpp-toolchain-first-program",
    titleAr:
      "سلسلة الأدوات وأول برنامج: `g++` و`Clang` و`MSVC`، و`CMake`، و`std::cout` و`std::cin`، وفضاءات الأسماء، والتحذيرات والمعقّمات",
    titleEn:
      "The toolchain and your first program: g++, Clang and MSVC, CMake, std::cout and std::cin, namespaces, warnings and sanitizers",
    summaryAr:
      "ننتقل من النموذج الذهني إلى يدك على لوحة المفاتيح: تثبيت سلسلة أدوات (`Toolchain`) حديثة واختيار مترجمك — `g++` من مشروع `GCC` على لينكس وويندوز عبر `MinGW`، أو `Clang` برسائله الأوضح على كل المنصات، أو `MSVC` على ويندوز — وفهم أن اللغة واحدة والمعيار واحد والمترجمات تنفيذات متنافسة له. نبني أول برنامج حقيقي يقرأ اسمًا وعمرًا بـ`std::cin` ويطبع تحية بـ`std::cout` ويتعامل مع `std::string`، ونفهم فضاءات الأسماء (`Namespaces`) ولماذا `std::` ليست زخرفة بل حماية من التصادم، ولماذا `using namespace std;` في الترويسات عادة سيئة. ثم نؤسس عادة مهنية من أول يوم: البناء بأعلام صارمة `-std=c++20 -Wall -Wextra`، ونظام بناء `CMake` بسيط يفصل الوصف عن المترجم، ومعقّمات (`Sanitizers`) تكشف أخطاء الذاكرة والسلوك غير المعرّف وقت التطوير، ولمحة صادقة عن الترويسات (`Headers`) مقابل الوحدات (`Modules`) في `C++20`.",
    summaryEn:
      "We move from the mental model to your hands on the keyboard: installing a modern toolchain and choosing your compiler—g++ from the GCC project on Linux and Windows via MinGW, Clang with its clearer messages on every platform, or MSVC on Windows—and understanding that the language is one, the standard is one, and compilers are competing implementations of it. We build a first real program that reads a name and age with std::cin, prints a greeting with std::cout, and handles std::string, and we understand namespaces and why std:: is not decoration but collision protection, and why using namespace std; in headers is a bad habit. Then we establish a professional habit from day one: building with strict flags -std=c++20 -Wall -Wextra, a simple CMake build system separating description from compiler, sanitizers that catch memory errors and undefined behavior during development, and an honest look at headers versus C++20 modules.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/io/basic_ostream",
    prerequisitesAr: [
      "الدرس السابق: النموذج الذهني وخط التجميع ودلالات القيمة والسلوك غير المعرّف؛ سنطبّق المراحل الثلاث بأوامر حقيقية.",
      "جهاز تستطيع تثبيت مترجم عليه وطرفية تعمل؛ سنغطي لينكس وويندوز و`macOS` باختصار عملي دون افتراض نظام بعينه.",
      "لا خبرة بأنظمة بناء مطلوبة؛ `CMake` يبدأ هنا من ملف واحد من خمسة أسطر.",
    ],
    prerequisitesEn: [
      "The previous lesson: the mental model, compilation pipeline, value semantics, and undefined behavior; we apply the three stages with real commands.",
      "A machine where you can install a compiler and a working terminal; we cover Linux, Windows, and macOS briefly and practically without assuming one system.",
      "No build-system experience required; CMake starts here from a single five-line file.",
    ],
    objectivesAr: [
      "اختيار مترجم حديث وتثبيته والتحقق من إصداره، وفهم علاقة `g++` و`Clang` و`MSVC` بمعيار `C++20` الواحد.",
      "كتابة وبناء وتشغيل أول برنامج تفاعلي بـ`std::cout` و`std::cin` و`std::string` وقراءة سطر كامل بـ`std::getline`.",
      "شرح فضاءات الأسماء (`Namespaces`) ولماذا التأهيل بـ`std::` هو الأصل و`using namespace std;` خطر في الترويسات.",
      "البناء بأعلام صارمة `-std=c++20 -Wall -Wextra -Wpedantic` ومعاملة التحذيرات كأخطاء يجب فهمها لا إسكاتها.",
      "إنشاء مشروع `CMake` أدنى يبني تنفيذيًا، وتفعيل معقّمي العناوين والسلوك (`ASan`/`UBSan`) في بناء التطوير، وتمييز الترويسات من الوحدات (`Modules`).",
    ],
    objectivesEn: [
      "Choose and install a modern compiler and verify its version, understanding how g++, Clang, and MSVC relate to the single C++20 standard.",
      "Write, build, and run a first interactive program with std::cout, std::cin, and std::string, reading a full line with std::getline.",
      "Explain namespaces, why qualifying with std:: is the default, and why using namespace std; is dangerous in headers.",
      "Build with strict flags -std=c++20 -Wall -Wextra -Wpedantic and treat warnings as errors to understand, not silence.",
      "Create a minimal CMake project that builds an executable, enable address and undefined sanitizers (ASan/UBSan) in development builds, and distinguish headers from modules.",
    ],
    explanationAr: [
      "لا توجد «لغة `C++`» واحدة تعمل في مكان واحد، بل معيار (`Standard`) تصدره لجنة `ISO` كل ثلاث سنوات تقريبًا — `C++17` ثم `C++20` ثم `C++23` — ومترجمات متنافسة تنفّذه: `GCC` بأداته `g++`، و`Clang` من مشروع `LLVM`، و`MSVC` من مايكروسوفت. شيفرتك الصحيحة وفق المعيار يجب أن تعمل على الثلاثة، ورسائل الخطأ والأعلام تختلف بينها. عمليًا: على لينكس ثبّت `g++` من مدير الحزم، وعلى `macOS` يأتي `Clang` مع أدوات `Xcode`، وعلى ويندوز إما `MSVC` عبر `Visual Studio` أو `g++`/`Clang` عبر `MSYS2`. تحقق دائمًا بـ`g++ --version` أو `clang++ --version` واختر إصدارًا حديثًا يدعم `C++20` جيدًا؛ مترجم قديم هو أول أسباب «الشيفرة في الدرس لا تعمل عندي». وستبني الدورة كلها على `C++20` بوصفه خط الأساس الحديث المستقر.",
      "أول برنامج في `C++` الحديثة ليس طباعة سطر فحسب، بل تعلّم عقد الإدخال والإخراج: `std::cout` تيار خرج (`Output Stream`) تدفع إليه القيم بمشغّل الإدراج `<<`، و`std::cin` تيار دخل تسحب منه بمشغّل الاستخراج `>>` الذي يتخطى الفراغات ويقرأ رمزًا واحدًا، بينما `std::getline` يقرأ سطرًا كاملًا بفراغاته. النصوص نوعها `std::string`: كائن مالك لذاكرته يعرف طوله ويُنسخ ويُقارن ويُلصق بـ`+` بأمان، بعيدًا عن مصفوفات `char` الخام وأخطائها التاريخية. وكل هذه الأسماء تعيش في فضاء الأسماء `std`، فتكتبها مؤهلة `std::cout`؛ التأهيل ليس إطالة عبثية بل إعلان مصدر الاسم وحماية من تصادمه مع أسمائك. عادة `using namespace std;` تختصر الكتابة لكنها تسكب آلاف الأسماء في نطاقك، وفي الترويسات تفرضها على كل من يضمّن ملفك، فتُمنع مهنيًا هناك وتُتجنب غالبًا في كل مكان.",
      "البناء اليدوي بأمر واحد يكفي لملف واحد: `g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o app`. كل علم له وظيفة: `-std=c++20` يختار المعيار، و`-Wall -Wextra` يفعّلان تحذيرات واسعة تكشف متغيرات غير مستخدمة ومقارنات موقعة/غير موقعة وشروطًا مشبوهة، و`-Wpedantic` ينبّه لامتدادات غير قياسية، و`-g` يضيف معلومات تنقيح. التحذير في `C++` ليس ضجيجًا: أغلب التحذيرات أخطاء حقيقية لم تنضج بعد، والقاعدة المهنية بناء نظيف بلا تحذيرات. وحين يكبر المشروع لملفات ومكتبات متعددة يأتي `CMake`: تصف في `CMakeLists.txt` ما يُبنى وبأي معيار وأعلام، وهو يولّد ملفات البناء المناسبة لمنصتك ومترجمك، فتبقى شيفرتك محمولة بين لينكس وويندوز دون إعادة كتابة أوامر. تعلّم `CMake` الأدنى اليوم يوفر عليك فوضى الأوامر الطويلة غدًا.",
      "شبكة الأمان التي تعوّض غياب الفحص وقت التشغيل هي **المعقّمات** (`Sanitizers`): أعلام مثل `-fsanitize=address,undefined` تحقن في بناء التطوير فحوصًا تكشف تجاوز حدود الكومة والمكدّس، والاستخدام بعد التحرير، والتسريبات، وفيض الأعداد الموقعة، وتوقف البرنامج عند أول خطأ بتقرير دقيق بالملف والسطر. كلفتها بطء وتضخم مقبولان في التطوير، ولا تُستخدم في بناء الإصدار. اجعلها افتراضية في كل مشروع تعليمي؛ هي الفرق بين خطأ ذاكرة يظهر فورًا وخطأ يختبئ أسابيع. وأخيرًا الترويسات والوحدات: الترويسة (`Header`) نص يُلصق بـ`#include` في كل وحدة ترجمة، بكل كلفة إعادة الترجمة ومخاطر الماكرو؛ وحدات `C++20` (`Modules`) بديل حديث بواجهات مترجمة مرة واحدة وعزل حقيقي، لكن دعم الأدوات والمكتبات ما زال يتفاوت، فستتعلم الترويسات أساسًا وتفهم الوحدات اتجاهًا قادمًا دون أن تعتمد عليها بعد.",
    ],
    explanationEn: [
      "There is no single 'C++ language' running in one place, but a standard issued by the ISO committee roughly every three years—C++17, then C++20, then C++23—and competing compilers implementing it: GCC with its g++ tool, Clang from the LLVM project, and Microsoft's MSVC. Code correct by the standard should work on all three, while error messages and flags differ between them. Practically: on Linux install g++ from the package manager, on macOS Clang comes with the Xcode tools, and on Windows use either MSVC via Visual Studio or g++/Clang via MSYS2. Always verify with g++ --version or clang++ --version and choose a recent release with good C++20 support; an old compiler is the first cause of 'the lesson code does not work for me'. The whole course builds on C++20 as the stable modern baseline.",
      "A first program in modern C++ is not just printing a line, but learning the input/output contract: std::cout is an output stream you push values into with the insertion operator <<, std::cin is an input stream you pull from with the extraction operator >>, which skips whitespace and reads one token, while std::getline reads a whole line including spaces. Text has type std::string: an object owning its memory, knowing its length, safely copied, compared, and concatenated with +, far from raw char arrays and their historical bugs. All these names live in the std namespace, so you write them qualified as std::cout; qualification is not pointless lengthening but a declaration of the name's origin and protection against colliding with your names. The using namespace std; habit shortens typing but pours thousands of names into your scope, and in headers imposes them on everyone including your file, so it is professionally banned there and mostly avoided everywhere.",
      "A manual one-command build suffices for one file: g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o app. Each flag has a job: -std=c++20 selects the standard, -Wall -Wextra enable broad warnings catching unused variables, signed/unsigned comparisons, and suspicious conditions, -Wpedantic warns about non-standard extensions, and -g adds debug information. A warning in C++ is not noise: most warnings are real bugs not yet matured, and the professional rule is a clean build with zero warnings. When the project grows to multiple files and libraries, CMake arrives: in CMakeLists.txt you describe what to build, with which standard and flags, and it generates the build files suited to your platform and compiler, keeping your code portable between Linux and Windows without rewriting commands. Learning minimal CMake today saves you from long-command chaos tomorrow.",
      "The safety net compensating for absent runtime checks is the **sanitizers**: flags such as -fsanitize=address,undefined inject into development builds checks that catch heap and stack out-of-bounds, use-after-free, leaks, and signed integer overflow, stopping the program at the first error with a precise file-and-line report. Their cost is acceptable slowness and size in development, and they are not used in release builds. Make them the default in every learning project; they are the difference between a memory bug surfacing immediately and one hiding for weeks. Finally, headers and modules: a header is text pasted by #include into every translation unit, with all the recompilation cost and macro hazards; C++20 modules are the modern alternative with interfaces compiled once and real isolation, but tool and library support still varies, so you will learn headers as the foundation and understand modules as the coming direction without depending on them yet.",
    ],
    sections: [
      {
        title: {
          ar: "أول برنامج تفاعلي: قراءة وطباعة وسلسلة آمنة",
          en: "First interactive program: reading, printing, and a safe string",
        },
        paragraphs: {
          ar: [
            "اكتب البرنامج التالي في `main.cpp` وابنِه بالأمر الصارم ثم شغّله. لاحظ ثلاث قرارات حديثة: الترويسات `<iostream>` و`<string>` بلا امتداد `.h`، والتأهيل الكامل `std::` لكل اسم مكتبة، و`'\\n'` لنهاية السطر بدل `std::endl` الذي يفرّغ التيار قسرًا ويبطئ الإخراج المتكرر بلا حاجة غالبًا. قراءة الاسم بـ`std::getline` تلتقط الاسم الكامل بفراغاته، بينما قراءة العمر بـ`>>` تسحب عددًا وتترك نهاية السطر في التيار؛ ترتيب القراءتين هنا مقصود لتتجنب فخ بقايا السطر الشهير الذي سنفككه في المزالق.",
            "وتحقق من الإدخال واجب لا ترف: `std::cin` قد يفشل إذا كتب المستخدم حروفًا مكان العمر، فيدخل التيار حالة فشل وتبقى القيمة دون تغيير موثوق. فحص نجاح القراءة في شرط `if` هو أبسط دفاع، وسنبني عليه عادات تحقق أوسع لاحقًا. أما `std::string` فيدير ذاكرته بنفسه: يطول ويقصر ويُنسخ بأمان، وطوله بـ`.size()`، ومقارنته بـ`==` تقارن المحتوى لا العناوين، على عكس مصفوفات `C` التي تقارن مؤشراتها وتخدع المبتدئين.",
          ],
          en: [
            "Write the following program in main.cpp, build it with the strict command, and run it. Notice three modern decisions: headers <iostream> and <string> with no .h extension, full std:: qualification for every library name, and '\\n' for line ends instead of std::endl, which force-flushes the stream and slows repeated output needlessly in most cases. Reading the name with std::getline captures the full name with spaces, while reading the age with >> pulls a number and leaves the line end in the stream; the order of the two reads here is deliberate, avoiding the famous leftover-newline trap we dissect in the pitfalls.",
            "Validating input is a duty, not a luxury: std::cin can fail if the user types letters where the age belongs, putting the stream into a fail state and leaving the value unreliably unchanged. Checking the read's success in an if condition is the simplest defense, and we build broader validation habits on it later. std::string manages its own memory: it grows, shrinks, and copies safely, its length is .size(), and comparing with == compares content, not addresses, unlike C arrays whose pointer comparison deceives beginners.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

int main() {
    std::cout << "Your full name: ";
    std::string name;
    std::getline(std::cin, name);

    std::cout << "Your age: ";
    int age = 0;
    if (!(std::cin >> age)) {
        std::cout << "Age must be a number.\\n";
        return 1;
    }

    std::cout << "Hello, " << name << "! Next year you turn "
              << (age + 1) << ".\\n";
    std::cout << "Name length: " << name.size() << " bytes\\n";
    return 0;
}
// Build: g++ -std=c++20 -Wall -Wextra -Wpedantic -g main.cpp -o app
// Run:   ./app`,
          explanation: {
            ar: "قراءة سطر كامل ثم عدد مع فحص فشل، وطباعة مؤهلة بـ`std::` ونهايات أسطر خفيفة؛ هذا قالب كل برنامج تفاعلي قادم في الوحدة.",
            en: "Reading a full line then a number with failure checking, qualified std:: printing and light line ends; this is the template for every interactive program ahead in the unit.",
          },
          expectedOutput:
            "With input 'Sara Ali' and 20: Hello, Sara Ali! Next year you turn 21. Name length: 8 bytes",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: `'\\n'` افتراضيًا و`std::endl` عند الحاجة للفراغ فقط",
            en: "Tip: '\\n' by default, std::endl only when you need a flush",
          },
          body: {
            ar: "`std::endl` يكتب نهاية سطر ويفرّغ مخزن التيار إلى الشاشة أو الملف فورًا؛ في حلقات طباعة ضخمة هذا التفريغ المتكرر كلفة حقيقية. استخدم `'\\n'`، وافرّغ صراحة فقط قبل قراءة تفاعلية أو عند نقاط حرجة.",
            en: "std::endl writes a line end and flushes the stream buffer to screen or file immediately; in huge printing loops that repeated flush is a real cost. Use '\\n', and flush explicitly only before interactive reads or at critical points.",
          },
        },
      },
      {
        title: {
          ar: "`CMake` الأدنى وأعلام البناء: وصف واحد لكل المنصات",
          en: "Minimal CMake and build flags: one description for every platform",
        },
        paragraphs: {
          ar: [
            "حين يتجاوز مشروعك ملفًا واحدًا تصبح أوامر البناء اليدوية عبئًا هشًا: ملفات متعددة، وأعلام متكررة، ومكتبات تُربط، وبناء تطوير بمعقّمات مقابل بناء إصدار محسّن. `CMake` يحل هذا بوصف تصريحي في `CMakeLists.txt`: اسم المشروع، ومعيار اللغة، والتنفيذي وملفاته، وأعلام التحذير، ثم يولّد هو ملفات `Makefile` أو `Ninja` أو مشروع `Visual Studio` بحسب منصتك. أنت تصف «ماذا» مرة واحدة، والأداة تترجمها إلى «كيف» لكل بيئة. هذا هو معيار الصناعة الفعلي لمشاريع `C++`، وتعلمه المبكر بصورته الدنيا استثمار يرافقك في كل مشروع لاحق.",
            "والأعلام ليست زينة: `-std=c++20` يثبّت المعيار فلا تعتمد على افتراضي مترجمك المتغير، و`-Wall -Wextra` شبكة تحذير واسعة، وبناء التطوير يضيف `-g` والمعقّمات، بينما بناء الإصدار يضيف `-O2` للتحسين. في `CMake` تعبّر عن المعيار بـ`CMAKE_CXX_STANDARD` وعن التحذيرات بخيارات ترجمة لكل هدف. الجدول التالي يقارن المترجمات الثلاثة وأدوارها لتختار بوعي وتفهم رسائل غيرك مهما كانت بيئتهم.",
          ],
          en: [
            "Once your project exceeds one file, manual build commands become a fragile burden: multiple files, repeated flags, libraries to link, a development build with sanitizers versus an optimized release build. CMake solves this with a declarative description in CMakeLists.txt: project name, language standard, the executable and its files, warning flags; then it generates Makefiles, Ninja files, or a Visual Studio project according to your platform. You describe the 'what' once, and the tool translates it to the 'how' for each environment. This is the de facto industry standard for C++ projects, and learning it early in minimal form is an investment accompanying every later project.",
            "Flags are not decoration: -std=c++20 pins the standard so you do not depend on your compiler's changing default, -Wall -Wextra are a broad warning net, the development build adds -g and sanitizers, while the release build adds -O2 optimization. In CMake you express the standard with CMAKE_CXX_STANDARD and warnings as per-target compile options. The table below compares the three compilers and their roles so you choose consciously and understand others' messages whatever their environment.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `# CMakeLists.txt -- CMake حديث أدنى لتنفيذي واحد
cmake_minimum_required(VERSION 3.20)
project(sanad_app LANGUAGES CXX)

set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(app main.cpp)
target_compile_options(app PRIVATE -Wall -Wextra -Wpedantic)
# شبكة أمان تطوير (GCC/Clang):
# target_compile_options(app PRIVATE -fsanitize=address,undefined -g)
# target_link_options(app PRIVATE -fsanitize=address,undefined)

# إعداد وبناء:
#   cmake -S . -B build
#   cmake --build build
#   ./build/app`,
          explanation: {
            ar: "وصف تصريحي واحد: معيار مثبت، وامتدادات غير قياسية مغلقة، وتحذيرات صارمة، ومعقّمات جاهزة للتفعيل في التطوير؛ `CMake` يولّد الباقي لمنصتك.",
            en: "One declarative description: pinned standard, non-standard extensions off, strict warnings, sanitizers ready to enable in development; CMake generates the rest for your platform.",
          },
          expectedOutput:
            "cmake configures a build directory; cmake --build build compiles app with zero warnings; ./build/app runs the greeting program.",
        },
        table: {
          title: {
            ar: "جدول قرار: أي مترجم وأي بناء؟",
            en: "Decision table: which compiler and which build?",
          },
          headers: {
            ar: ["الخيار", "أين يبرع", "الأعلام المميزة", "متى تختاره"],
            en: [
              "Option",
              "Where it excels",
              "Distinctive flags",
              "When you choose it",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`g++` (`GCC`)",
                "لينكس، وويندوز عبر `MSYS2`، وخوادم الإنتاج",
                "`-Wall -Wextra -fsanitize=...`",
                "بيئة لينكس أو تعلم عام بمعقّمات كاملة",
              ],
              cellsEn: [
                "g++ (GCC)",
                "Linux, Windows via MSYS2, production servers",
                "-Wall -Wextra -fsanitize=...",
                "Linux environment or general learning with full sanitizers",
              ],
            },
            {
              cellsAr: [
                "`Clang` (`LLVM`)",
                "كل المنصات، ورسائل خطأ الأوضح، و`macOS` افتراضيًا",
                "نفس أعلام `GCC` غالبًا، و`-Weverything` بحذر",
                "`macOS`، أو حين تريد تشخيصات ألطف وأدوات تحليل",
              ],
              cellsEn: [
                "Clang (LLVM)",
                "Every platform, clearest error messages, macOS by default",
                "Mostly GCC-compatible flags; -Weverything with care",
                "macOS, or when you want friendlier diagnostics and analysis tools",
              ],
            },
            {
              cellsAr: [
                "`MSVC`",
                "ويندوز وتطويره الأصلي وألعاب `Windows`",
                "`/std:c++20 /W4 /permissive-`",
                "مشروع ويندوز أصلي أو فريق يعمل بـ`Visual Studio`",
              ],
              cellsEn: [
                "MSVC",
                "Windows, its native development, and Windows games",
                "/std:c++20 /W4 /permissive-",
                "A native Windows project or a Visual Studio team",
              ],
            },
            {
              cellsAr: [
                "بناء تطوير (`Debug`)",
                "كشف الأخطاء: معقّمات ورموز تنقيح وبلا تحسين",
                "`-g -fsanitize=address,undefined`",
                "كل عملك اليومي واختباراتك حتى الإصدار",
              ],
              cellsEn: [
                "Development build (Debug)",
                "Catching bugs: sanitizers, debug symbols, no optimization",
                "-g -fsanitize=address,undefined",
                "All your daily work and tests until release",
              ],
            },
            {
              cellsAr: [
                "بناء إصدار (`Release`)",
                "الأداء النهائي للمستخدم",
                "`-O2` أو `-O3` بلا معقّمات",
                "التسليم وقياس الأداء الحقيقي فقط",
              ],
              cellsEn: [
                "Release build",
                "Final user performance",
                "-O2 or -O3 without sanitizers",
                "Delivery and real performance measurement only",
              ],
            },
          ],
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: المعيار واحد والأعلام لهجات",
            en: "Note: one standard, flags are dialects",
          },
          body: {
            ar: "شيفرة `C++20` الصحيحة محمولة، لكن أعلام المترجمات ليست: `-Wall` لهجة `GCC`/`Clang` و`/W4` لهجة `MSVC`. لهذا يصف `CMake` النية ويترجمها، ولهذا لا تنسخ أوامر بناء من الإنترنت دون فهم منصتها.",
            en: "Correct C++20 code is portable, but compiler flags are not: -Wall is GCC/Clang dialect and /W4 is MSVC dialect. That is why CMake describes intent and translates it, and why you never copy build commands from the internet without knowing their platform.",
          },
        },
      },
      {
        title: {
          ar: "فضاءات الأسماء والترويسات والوحدات: تنظيم الأسماء والشيفرة",
          en: "Namespaces, headers, and modules: organizing names and code",
        },
        paragraphs: {
          ar: [
            "فضاء الأسماء (`Namespace`) حاوية أسماء تمنع التصادم: مكتبة القياس تضع كل شيء في `std`، وأنت تضع شيفرة مشروعك في فضاء باسم مشروعك، فلا يتصادم `sanad::sort` مع `std::sort` ولا مع `sort` مكتبة أخرى. التأهيل بـ`::` هو كتابة العنوان الكامل للاسم، و`using` الانتقائي لاسم واحد (`using std::string;`) داخل نطاق ضيق مقبول، بينما فتح فضاء كامل (`using namespace std;`) في ترويسة يلوث كل ملف يضمّنها بأسماء لم يطلبها وقد يكسر شيفرته بتغير إصدار المكتبة. القاعدة المهنية صارمة وبسيطة: لا `using namespace` في الترويسات أبدًا، وتأهيل كامل أو `using` مفرد محدود في ملفات التنفيذ.",
            "أما تنظيم الشيفرة عبر الملفات فتاريخه الترويسات: `#include <string>` يلصق إعلانات المكتبة في وحدة ترجمتك، وكل ترويسة تضمّنها يعاد تحليلها في كل ملف، وهو ما يجعل بناء المشاريع الضخمة بطيئًا ويجعل الماكرو يتسرب عبر الحدود. وحدات `C++20` (`Modules`) تعالج هذا جذريًا: واجهة تُترجم مرة إلى صيغة ثنائية، واستيراد صريح `import`، وعزل لا يتسرب منه ماكرو ولا أسماء خفية. لكن دعم المترجمات وأنظمة البناء والمكتبات للوحدات ما زال متفاوت النضج، فالواقع المهني اليوم ترويسات بحرّاس تضمين (`Include Guards` أو `#pragma once`) مع فهم الوحدات واعتمادها تدريجيًا حيث تنضج الأدوات. الصدق هنا أفضل من حماس يصطدم بأدواتك.",
          ],
          en: [
            "A namespace is a name container preventing collisions: the standard library puts everything in std, you put your project code in a namespace named after your project, so sanad::sort collides neither with std::sort nor with another library's sort. Qualifying with :: is writing a name's full address, a selective using for one name (using std::string;) inside a narrow scope is acceptable, while opening a whole namespace (using namespace std;) in a header pollutes every file including it with names it never asked for and may break its code when the library version changes. The professional rule is strict and simple: never using namespace in headers, and full qualification or a limited single using in implementation files.",
            "Organizing code across files historically means headers: #include <string> pastes library declarations into your translation unit, and every header you include is re-parsed in every file, which makes huge project builds slow and lets macros leak across boundaries. C++20 modules address this at the root: an interface compiled once to a binary form, explicit import, and isolation leaking neither macros nor hidden names. But compiler, build-system, and library support for modules is still unevenly mature, so today's professional reality is headers with include guards (or #pragma once), understanding modules and adopting them gradually where tools mature. Honesty here beats enthusiasm colliding with your tools.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

namespace sanad {
std::string greet(const std::string& name) {
    return "Hello, " + name + "!";
}
}  // namespace sanad

int main() {
    using std::string;  // اسم واحد ونطاق ضيق: مقبول
    string learner = "Omar";
    std::cout << sanad::greet(learner) << '\\n';
    // لا using namespace std; في أي مكان: التأهيل هو الافتراضي.
    // معاينة وحدات (C++20 ودعم أدوات متفاوت):
    //   import std;            // حيث يُدعم
    //   auto s = std::string{"modules"};
    return 0;
}`,
          explanation: {
            ar: "فضاء مشروعك يحمي أسماءك، والتأهيل الكامل هو الأصل، و`using` المفرد الضيق استثناء محسوب؛ والوحدات اتجاه قادم لا اعتماد أعمى بعد.",
            en: "Your project namespace protects your names, full qualification is the default, a narrow single using is a calculated exception; modules are the coming direction, not yet a blind dependency.",
          },
          expectedOutput: "Hello, Omar!",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `using namespace std;` في ترويسة قنبلة تصادم",
            en: "Warning: using namespace std; in a header is a collision bomb",
          },
          body: {
            ar: "ترويستك تُضمَّن في ملفات لا تعرفها، وفتح `std` فيها قد يجعل استدعاءات غامضة أو يغيّر معنى أسماء موجودة عند ترقية المكتبة. اكتب `std::` كاملة في الترويسات دائمًا؛ الإطالة أرخص من كسر بناء فريق كامل.",
            en: "Your header is included in files you do not know, and opening std there can make calls ambiguous or change existing names' meaning on a library upgrade. Always write full std:: in headers; verbosity is cheaper than breaking a whole team's build.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: بقايا نهاية السطر بعد `>>` قبل `getline`",
          en: "Pitfall: the leftover newline after >> before getline",
        },
        body: {
          ar: "قراءة عدد بـ`>>` تترك `\\n` في التيار، فتلتقطه `getline` التالية فورًا وتعيد سلسلة فارغة تبدو كأن المستخدم لم يكتب شيئًا. العلاج: اقرأ السطر أولًا، أو تجاهل البقايا بـ`std::cin.ignore(...)` قبل `getline`، أو وحّد القراءة كلها بسطور ثم حوّل.",
          en: "Reading a number with >> leaves \\n in the stream, so the next getline captures it immediately and returns an empty string as if the user typed nothing. The cure: read the line first, ignore leftovers with std::cin.ignore(...) before getline, or read everything as lines and convert.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: تجاهل التحذيرات لأن «البرنامج يعمل»",
          en: "Pitfall: ignoring warnings because 'the program works'",
        },
        body: {
          ar: "تحذير متغير غير مهيأ أو مقارنة موقعة/غير موقعة أو إرجاع مفقود هو خطأ ينتظر مدخلًا مناسبًا ليظهر. ابنِ بـ`-Wall -Wextra` واعتبر أي تحذير فشلًا يجب فهمه؛ فرق كاملة تفعّل `-Werror` لهذا السبب بالضبط.",
          en: "A warning about an uninitialized variable, a signed/unsigned comparison, or a missing return is a bug waiting for the right input to appear. Build with -Wall -Wextra and treat any warning as a failure to understand; whole teams enable -Werror for exactly this reason.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: بناء تطوير بلا معقّمات ثم إصدار مفاجئ",
          en: "Security pitfall: development without sanitizers, then a surprising release",
        },
        body: {
          ar: "أخطاء الذاكرة والسلوك غير المعرّف قد تختبئ في بناء غير معقّم وتظهر في الإصدار المحسّن انهيارًا أو ثغرة. اجعل `-fsanitize=address,undefined` افتراضيًا في التطوير والاختبارات، ولا تثق ببرنامج لم يمر بهما.",
          en: "Memory errors and undefined behavior can hide in an unsanitized build and surface in the optimized release as a crash or vulnerability. Make -fsanitize=address,undefined the default in development and tests, and never trust a program that has not passed through them.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: برنامج تعريف تفاعلي بتحقق كامل",
          en: "Exercise 1: an interactive introduction program with full validation",
        },
        prompt: {
          ar: "اكتب برنامجًا يقرأ الاسم الكامل بسطر، وسنة الميلاد بعدد، ويتحقق من نجاح القراءتين ومن معقولية السنة، ثم يطبع الاسم والعمر التقريبي وطول الاسم، مبنيًا بأعلام صارمة وبلا أي تحذير.",
          en: "Write a program reading the full name as a line and birth year as a number, validating both reads and the year's plausibility, then printing the name, approximate age, and name length, built with strict flags and zero warnings.",
        },
        requirements: {
          ar: [
            "قراءة الاسم بـ`std::getline` والسنة بـ`>>` مع فحص فشل كل قراءة ورسالة خطأ واضحة ورمز خروج غير صفري.",
            "رفض سنة خارج نطاق معقول تحدده وتوثقه، دون افتراض صحة إدخال المستخدم أبدًا.",
            "بناء بـ`-std=c++20 -Wall -Wextra -Wpedantic` نظيف تمامًا، وتأهيل `std::` كامل بلا `using namespace`.",
          ],
          en: [
            "Read the name with std::getline and the year with >>, checking each read's failure with a clear error message and non-zero exit code.",
            "Reject a year outside a reasonable range you define and document, never assuming user input is valid.",
            "Build cleanly with -std=c++20 -Wall -Wextra -Wpedantic, full std:: qualification, no using namespace.",
          ],
        },
        hint: {
          ar: "اقرأ السطر أولًا لتتجنب بقايا نهاية السطر، وافحص `if (!(std::cin >> year))` قبل أي استخدام للقيمة.",
          en: "Read the line first to avoid leftover-newline issues, and check if (!(std::cin >> year)) before any use of the value.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>

int main() {
    std::cout << "Full name: ";
    std::string name;
    if (!std::getline(std::cin, name) || name.empty()) {
        std::cout << "A non-empty name is required.\\n";
        return 1;
    }
    std::cout << "Birth year: ";
    int year = 0;
    if (!(std::cin >> year) || year < 1900 || year > 2026) {
        std::cout << "Birth year must be between 1900 and 2026.\\n";
        return 1;
    }
    std::cout << name << ", approximate age " << (2026 - year)
              << ", name length " << name.size() << " bytes\\n";
    return 0;
}`,
          explanation: {
            ar: "تحقق صريح عند كل قراءة وحدود موثقة للسنة، فلا قيمة غير مهيأة ولا افتراض ثقة بإدخال المستخدم؛ هذا هو الحد الأدنى المهني لأي إدخال.",
            en: "Explicit validation at every read and documented year bounds, so no uninitialized value and no assumed trust in user input; this is the professional minimum for any input.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مشروع `CMake` ببناءي تطوير وإصدار",
          en: "Exercise 2: a CMake project with development and release builds",
        },
        prompt: {
          ar: "حوّل برنامج التمرين الأول إلى مشروع `CMake`: ملف `CMakeLists.txt` يثبّت `C++20` والتحذيرات، وبناء تطوير بالمعقّمات، وبناء إصدار بالتحسين، ووثّق الأوامر الثلاثة لكل بناء ومتى تستخدمه.",
          en: "Turn exercise one's program into a CMake project: a CMakeLists.txt pinning C++20 and warnings, a development build with sanitizers, a release build with optimization, documenting the three commands for each build and when to use it.",
        },
        requirements: {
          ar: [
            "`CMAKE_CXX_STANDARD 20` مع `REQUIRED ON` و`EXTENSIONS OFF` وتحذيرات `-Wall -Wextra -Wpedantic` على الهدف.",
            "بناء تطوير مفعّل فيه `address,undefined` ترجمةً وربطًا، يمر بلا تقارير على إدخال سليم.",
            "بناء إصدار منفصل المجلد بـ`CMAKE_BUILD_TYPE=Release`، وتوثيق الفرق ومتى يُستخدم كل بناء.",
          ],
          en: [
            "CMAKE_CXX_STANDARD 20 with REQUIRED ON and EXTENSIONS OFF, and -Wall -Wextra -Wpedantic warnings on the target.",
            "A development build with address,undefined enabled for compile and link, passing with no reports on valid input.",
            "A separate-directory release build with CMAKE_BUILD_TYPE=Release, documenting the difference and when each build is used.",
          ],
        },
        hint: {
          ar: "المعقّمات تحتاج علمين: واحدًا للترجمة وواحدًا للربط؛ نسيان علم الربط خطأ شائع يظهر رموزًا مفقودة عند الربط.",
          en: "Sanitizers need two flags: one for compiling and one for linking; forgetting the link flag is a common error surfacing as missing symbols at link time.",
        },
        solution: {
          language: "cpp",
          code: `# CMakeLists.txt
cmake_minimum_required(VERSION 3.20)
project(intro_app LANGUAGES CXX)
set(CMAKE_CXX_STANDARD 20)
set(CMAKE_CXX_STANDARD_REQUIRED ON)
set(CMAKE_CXX_EXTENSIONS OFF)

add_executable(app main.cpp)
target_compile_options(app PRIVATE -Wall -Wextra -Wpedantic)

option(SANITIZE "Enable ASan+UBSan (development)" OFF)
if(SANITIZE)
  target_compile_options(app PRIVATE -fsanitize=address,undefined -g)
  target_link_options(app PRIVATE -fsanitize=address,undefined)
endif()

# تطوير: cmake -S . -B build-dev -DSANITIZE=ON
#              cmake --build build-dev && ./build-dev/app
# Release:     cmake -S . -B build-rel -DCMAKE_BUILD_TYPE=Release
#              cmake --build build-rel && ./build-rel/app`,
          explanation: {
            ar: "خيار `SANITIZE` يفصل نية التطوير عن الإصدار في الوصف نفسه، ومجلدا بناء منفصلان يمنعان خلط الأعلام؛ هذا هيكل مشروع مهني مصغر.",
            en: "The SANITIZE option separates development intent from release inside the description itself, and separate build directories prevent flag mixing; this is a miniature professional project structure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعيار واحد والمترجمات تنفيذات: `g++` و`Clang` و`MSVC`، وخط أساس الدورة `C++20` بمترجم حديث متحقق من إصداره.",
      "`std::cout` و`std::cin` و`std::getline` عقد الإدخال والإخراج، و`std::string` مالك آمن لذاكرته، والتحقق من كل قراءة واجب.",
      "التأهيل بـ`std::` هو الأصل، و`using namespace std;` ممنوع في الترويسات لأنه يلوث كل من يضمّنها.",
      "ابنِ دائمًا بـ`-std=c++20 -Wall -Wextra -Wpedantic` واعتبر التحذير خطأ لم ينضج، وصف مشروعك بـ`CMake` لا بأوامر متناثرة.",
      "المعقّمات `ASan`/`UBSan` شبكة أمان التطوير الافتراضية، والترويسات واقع اليوم والوحدات اتجاه `C++20` القادم متفاوت النضج.",
    ],
    takeawaysEn: [
      "One standard, compilers are implementations: g++, Clang, and MSVC, with C++20 as the course baseline on a verified modern compiler.",
      "std::cout, std::cin, and std::getline are the I/O contract, std::string safely owns its memory, and validating every read is a duty.",
      "Qualifying with std:: is the default, and using namespace std; is banned in headers because it pollutes every includer.",
      "Always build with -std=c++20 -Wall -Wextra -Wpedantic, treat warnings as immature bugs, and describe your project with CMake, not scattered commands.",
      "ASan/UBSan sanitizers are the default development safety net; headers are today's reality and modules the coming, unevenly mature C++20 direction.",
    ],
    glossary: [
      {
        term: "Toolchain",
        definition: {
          ar: "مجموعة أدوات البناء كاملة: المترجم والرابط والمكتبة القياسية وأدوات التنقيح، مثل `GCC` أو `LLVM` أو `MSVC`.",
          en: "The complete build toolset: compiler, linker, standard library, and debugging tools, such as GCC, LLVM, or MSVC.",
        },
      },
      {
        term: "Namespace",
        definition: {
          ar: "حاوية أسماء تمنع التصادم بين المكتبات والمشاريع، مثل `std` للمكتبة القياسية، ويُؤهَّل الاسم بها عبر `::`.",
          en: "A name container preventing collisions between libraries and projects, such as std for the standard library, qualifying names via ::.",
        },
      },
      {
        term: "CMake",
        definition: {
          ar: "نظام وصف بناء تصريحي يولّد ملفات البناء المناسبة لكل منصة ومترجم من `CMakeLists.txt` واحد.",
          en: "A declarative build-description system generating the right build files for each platform and compiler from one CMakeLists.txt.",
        },
      },
      {
        term: "Sanitizer (ASan/UBSan)",
        definition: {
          ar: "فحوص محقونة في بناء التطوير تكشف تجاوز الذاكرة والاستخدام بعد التحرير والسلوك غير المعرّف بتقارير دقيقة الموضع.",
          en: "Checks injected into development builds catching memory overflows, use-after-free, and undefined behavior with precise location reports.",
        },
      },
      {
        term: "Header / Module",
        definition: {
          ar: "الترويسة نص إعلانات يُلصق بـ`#include` في كل وحدة ترجمة، والوحدة واجهة `C++20` مترجمة مرة واحدة بعزل حقيقي.",
          en: "A header is declaration text pasted by #include into every translation unit; a module is a C++20 interface compiled once with real isolation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-toolchain-first-program-demo.js
// يحاكي غرائب إدخال تدفق وفضاءات أسماء وخيارات أعلام بناء.

// مخزن std::cin محاكى: >> يقرأ رمزًا ويترك سطرًا جديدًا.
let buffer = "20\\nSara Ali\\n";
function extractToken() {
  buffer = buffer.replace(/^\\s+/, "");
  const match = buffer.match(/^\\S+/);
  const token = match ? match[0] : "";
  buffer = buffer.slice(token.length);
  return token;
}
function getline() {
  const idx = buffer.indexOf("\\n");
  const line = idx === -1 ? buffer : buffer.slice(0, idx);
  buffer = idx === -1 ? "" : buffer.slice(idx + 1);
  return line;
}
const age = Number(extractToken());
const leftover = getline();
const name = getline();
console.log("age:", age, "| leftover line:", JSON.stringify(leftover));
console.log("name after ignoring leftover:", name);
console.log("lesson: >> leaves the newline; getline captures it first.");

// فضاءات أسماء تمنع تصادمات: اسم نفسه وبيوت مختلفة.
const stdLib = { sort: function () { return "std::sort"; } };
const sanad = { sort: function () { return "sanad::sort"; } };
console.log(stdLib.sort(), "vs", sanad.sort(), "- qualification decides");

// قرار علم بناء بحسب قصد.
function buildFlags(intent) {
  if (intent === "development") {
    return "-std=c++20 -Wall -Wextra -Wpedantic -g -fsanitize=address,undefined";
  }
  return "-std=c++20 -Wall -Wextra -Wpedantic -O2";
}
console.log("dev flags:    ", buildFlags("development"));
console.log("release flags:", buildFlags("release"));
console.log("compilers: g++ (GCC), clang++ (LLVM), MSVC - one C++20 standard");`,
    quiz: [
      {
        questionAr:
          "برنامج يقرأ العمر بـ`std::cin >> age` ثم الاسم بـ`std::getline`، فيظهر الاسم فارغًا دائمًا رغم كتابة المستخدم له. ما السبب والإصلاح؟",
        questionEn:
          "A program reads age with std::cin >> age then the name with std::getline, and the name always comes out empty despite the user typing it. What is the cause and fix?",
        optionsAr: [
          "`getline` لا تعمل بعد `>>` أبدًا ويجب حذفها",
          "بقيت نهاية سطر في التيار بعد `>>` فالتقطتها `getline`؛ تجاهل البقايا أو اقرأ السطر أولًا",
          "الاسم أطول من مخزن `std::string` الافتراضي",
          "فضاء `std` غير مفتوح ففشلت القراءة بصمت",
        ],
        optionsEn: [
          "getline never works after >> and must be removed",
          "A newline remained in the stream after >> and getline captured it; ignore leftovers or read the line first",
          "The name exceeds std::string's default buffer",
          "The std namespace is not open so the read silently failed",
        ],
        answer: 1,
        explanationAr:
          "`>>` يتوقف قبل نهاية السطر ويتركها، و`getline` يقرأ حتى أول نهاية سطر فيجدها فورًا؛ هذا فخ التيارات الأشهر وعلاجه التجاهل أو الترتيب.",
        explanationEn:
          ">> stops before the newline and leaves it, and getline reads to the first newline finding it immediately; this is the most famous stream trap, cured by ignoring or reordering.",
      },
      {
        questionAr:
          "زميل يضع `using namespace std;` في أعلى كل ترويسة «لاختصار الكتابة». ما الخطر المهني الحقيقي؟",
        questionEn:
          "A colleague puts using namespace std; atop every header 'to shorten typing'. What is the real professional danger?",
        optionsAr: [
          "إبطاء تشغيل البرنامج النهائي بشكل ملحوظ",
          "منع المترجم من استخدام مكتبة `std` أصلًا",
          "تلويث كل ملف يضمّن الترويسة بآلاف الأسماء، فتتصادم أو تتغير معاني استدعاءات قائمة",
          "لا خطر؛ هذه ممارسة موصى بها في الترويسات",
        ],
        optionsEn: [
          "Noticeably slowing the final program's runtime",
          "Preventing the compiler from using the std library at all",
          "Polluting every file including the header with thousands of names, colliding with or changing the meaning of existing calls",
          "No danger; this is recommended practice in headers",
        ],
        answer: 2,
        explanationAr:
          "الترويسة تُضمَّن في ملفات لا يملكها كاتبها، وفتح فضاء كامل فيها يفرض أسماءه على الجميع؛ التأهيل الكامل في الترويسات قاعدة صارمة.",
        explanationEn:
          "A header is included in files its author does not own, and opening a whole namespace there imposes its names on everyone; full qualification in headers is a strict rule.",
      },
      {
        questionAr:
          "بناء التطوير نظيف ويعمل، لكن بناء الإصدار المحسّن `-O2` ينهار أحيانًا. ما الخطوة التشخيصية الأولى الصحيحة؟",
        questionEn:
          "The development build is clean and works, but the optimized -O2 release build sometimes crashes. What is the correct first diagnostic step?",
        optionsAr: [
          "إلغاء التحسين نهائيًا والاكتفاء ببناء التطوير للإصدار",
          "إعادة كتابة البرنامج بلغة أخرى فورًا",
          "تجاهل الانهيار ما دام متقطعًا",
          "تشغيل بناء التطوير والاختبارات بمعقّمي `ASan`/`UBSan`؛ غالبًا سلوك غير معرّف خفي كشفه التحسين",
        ],
        optionsEn: [
          "Disable optimization permanently and ship the development build",
          "Rewrite the program in another language immediately",
          "Ignore the crash as long as it is intermittent",
          "Run the development build and tests with ASan/UBSan; likely hidden undefined behavior exposed by optimization",
        ],
        answer: 3,
        explanationAr:
          "التحسين يفترض غياب السلوك غير المعرّف فيعيد ترتيب الشيفرة حوله؛ المعقّمات في التطوير هي أداة كشفه قبل أن يصل للإصدار.",
        explanationEn:
          "Optimization assumes undefined behavior is absent and reorders code around it; sanitizers in development are the tool to expose it before it reaches release.",
      },
      {
        questionAr:
          "مشروع سيُبنى على لينكس وويندوز بملفات متعددة ومكتبات. ما أداة الوصف الصحيحة ولماذا؟",
        questionEn:
          "A project will build on Linux and Windows with multiple files and libraries. What is the correct description tool and why?",
        optionsAr: [
          "`CMake`؛ وصف تصريحي واحد يولّد بناء كل منصة ومترجم بأعلامه الصحيحة",
          "أمر `g++` طويل واحد ينسخه كل مطور يدويًا",
          "ملف دفعي ويندوز وآخر لينكس يُحدَّثان منفصلين دائمًا",
          "تضمين كل الشيفرة في ملف واحد لتجنب البناء أصلًا",
        ],
        optionsEn: [
          "CMake; one declarative description generating each platform and compiler's build with correct flags",
          "One long g++ command every developer copies manually",
          "A Windows batch file and a Linux one, always updated separately",
          "Including all code in one file to avoid building altogether",
        ],
        answer: 0,
        explanationAr:
          "`CMake` معيار الصناعة الفعلي: تصف النية مرة، وهو يترجمها لأعلام وملفات كل بيئة، فلا تتفرق أوامر البناء بين المنصات والمطورين.",
        explanationEn:
          "CMake is the de facto industry standard: describe intent once and it translates to each environment's flags and files, so build commands never diverge across platforms and developers.",
      },
    ],
  },
  {
    slug: "cpp-types-variables-const",
    titleAr:
      "الأنواع والمتغيرات والثوابت: التهيئة بالأقواس، و`const` و`constexpr`، و`auto`، والمراجع والمؤشرات، وفيض الأعداد",
    titleEn:
      "Types, variables, and constants: brace initialization, const and constexpr, auto, references vs pointers, and integer overflow",
    summaryAr:
      "في `C++` النوع عقد ذاكرة وسلوك معًا: يحدد حجم القيمة وتمثيلها والعمليات المسموحة وكلفة النسخ، والمترجم يفحص هذا العقد وقت الترجمة بصرامة لا تعرفها اللغات الديناميكية. نرسم خريطة الأنواع الأساسية — `bool` و`char` والأعداد الصحيحة بأحجامها وإشاراتها و`double` — ونختار لكل قيمة نوعها الصحيح بدل `int` لكل شيء، مع أنواع صريحة الحجم من `<cstdint>` حين يهم التمثيل. نتعلم التهيئة الحديثة بالأقواس المعقوفة (`Brace Initialization`) التي تمنع التضييق الصامت (`Narrowing`)، وفرق `const` وقت التشغيل عن `constexpr` وقت الترجمة، واستنتاج النوع بـ`auto` دون فقدان الصرامة. ثم مدخل حذر للمراجع (`References`) والمؤشرات (`Pointers`): الاسم الثاني الآمن مقابل العنوان الصريح القابل للعدم والحساب، ومتى تختار كلًا. ونختم بصدق عددي: فيض الصحيح الموقّع سلوك غير معرّف، وغير الموقّع يلتف، والفاصلة العائمة تقريب لا حقيقة عشرية.",
    summaryEn:
      "In C++ a type is a contract of memory and behavior together: it determines a value's size, representation, allowed operations, and copy cost, and the compiler checks this contract at compile time with a strictness dynamic languages do not know. We map the fundamental types—bool, char, integers with their sizes and signedness, and double—and choose each value's correct type instead of int for everything, with explicit-size types from <cstdint> when representation matters. We learn modern brace initialization, which prevents silent narrowing, the difference between runtime const and compile-time constexpr, and type deduction with auto without losing strictness. Then a careful introduction to references and pointers: the safe second name versus the explicit nullable, arithmetic-capable address, and when to choose each. We close with numeric honesty: signed integer overflow is undefined behavior, unsigned wraps, and floating point is approximation, not decimal truth.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/types",
    prerequisitesAr: [
      "الدرسان السابقان: دلالات القيمة وخط التجميع، وبناء برنامج تفاعلي بأعلام صارمة ومعقّمات.",
      "إلمام بأنواع `Python` أو `Java` الأساسية لتقارن: هنا الأحجام والتمثيل جزء من العقد لا تفصيل مخفي.",
      "لا حاجة لخبرة مؤشرات سابقة؛ المراجع والمؤشرات تُقدَّم هنا من الصفر وبحذر.",
    ],
    prerequisitesEn: [
      "The previous two lessons: value semantics and the pipeline, and building an interactive program with strict flags and sanitizers.",
      "Familiarity with basic Python or Java types for comparison: here sizes and representation are part of the contract, not hidden detail.",
      "No prior pointer experience needed; references and pointers are introduced here from zero, carefully.",
    ],
    objectivesAr: [
      "اختيار النوع الأساسي الصحيح لكل قيمة: `bool` و`char` وصحيح بحجم وإشارة مناسبين و`double`، وأنواع `<cstdint>` عند أهمية التمثيل.",
      "استخدام التهيئة بالأقواس المعقوفة لمنع التضييق الصامت، وتمييز التهيئة من الإسناد ومن متغير غير مهيأ خطير.",
      "التمييز بين `const` و`constexpr` واختيار الثبات افتراضيًا، واستخدام `auto` لاستنتاج النوع مع بقاء الفحص صارمًا.",
      "التمييز بين المرجع (`Reference`) والمؤشر (`Pointer`): الارتباط والعدم وإعادة التوجيه والحساب، واختيار الأداة الصحيحة لكل موقف.",
      "التنبؤ بفيض الأعداد: الموقّع سلوك غير معرّف، وغير الموقّع التفاف معرّف، وحذر الفاصلة العائمة في المقارنة والمال.",
    ],
    objectivesEn: [
      "Choose the correct fundamental type for each value: bool, char, an integer of suitable size and signedness, and double, with <cstdint> types when representation matters.",
      "Use brace initialization to prevent silent narrowing, distinguishing initialization from assignment and from a dangerous uninitialized variable.",
      "Distinguish const from constexpr, defaulting to immutability, and use auto for type deduction while checking stays strict.",
      "Distinguish references from pointers: binding, nullability, reseating, and arithmetic, choosing the right tool for each situation.",
      "Predict integer overflow: signed is undefined behavior, unsigned is defined wraparound, with floating-point caution in comparison and money.",
    ],
    explanationAr: [
      "النوع في `C++` ليس تسمية توثيقية بل **عقد تمثيل**: `int` غالبًا أربعة بايتات بمدى يقارب ±2.1 مليار، و`long long` ثمانية بمدى أوسع بكثير، و`double` ثمانية بايتات بتمثيل ثنائي تقريبي، و`bool` قيمة منطقية، و`char` بايت حرفي. اختيار النوع قرار هندسي: عدّاد قد يتجاوز مليارين يحتاج `long long`، وحجم حاوية نوعه `std::size_t` غير الموقّع، وبروتوكول شبكي يحتاج `std::int32_t` صريح الحجم من `<cstdint>` لا افتراضات منصة. والقاعدة العملية: `int` للعدادات الصغيرة العادية، و`long long` حين يكبر المدى، و`double` للقياسات العلمية، وتجنب الأنواع غير الموقعة في الحساب العام لأن طرحها يلتف إلى أعداد ضخمة صامتة. المترجم يفحص توافق الأنواع وقت الترجمة، فخطأ النوع يُكتشف قبل أن يرى البرنامج مستخدمًا واحدًا.",
      "التهيئة الحديثة بالأقواس المعقوفة — `int age{20};` — ليست أسلوبًا جماليًا بل حماية: تمنع **التضييق** (`Narrowing`) الصامت الذي يحوّل `double` إلى `int` فيفقد كسره، أو عددًا ضخمًا إلى نوع أصغر فيتشوه، وتجعله خطأ ترجمة صريحًا بدل مفاجأة تشغيل. قارن التهيئة بالإسناد: التهيئة ولادة الكائن بقيمته الأولى، والإسناد تغيير لاحق، ومتغير محلي بلا تهيئة قيمة غير محددة قراءتها سلوك غير معرّف، لا صفر مضمون كما قد تتوقع من لغات أخرى. لهذا قاعدة الدورة: هيّئ كل متغير عند تعريفه، بالأقواس، وبقيمة ذات معنى. و`auto` يستنتج النوع من المهيئ دون أن يضعف الفحص: `auto total = 42;` نوعه `int` يقينًا وقت الترجمة، وفائدته الكبرى مع الأنواع الطويلة والمكررات (`Iterators`)، بشرط أن يبقى النوع واضحًا لقارئ الشيفرة من السياق.",
      "**الثبات افتراضيًا** عادة `C++` المهنية الأولى: `const` تعني أن القيمة لا تتغير بعد تهيئتها، فيمنع المترجم التعديل العرضي ويوثق نيتك ويحسّن بثقة. أما `constexpr` فأقوى: قيمة أو دالة تُحسب وقت الترجمة، فتصلح أبعاد مصفوفات وثوابت بروتوكول وفحوصًا مبكرة، وتنقل أخطاء من التشغيل إلى البناء حيث اكتشافها أرخص. اجعل كل ما لا يتغير `const`، وكل ثابت معروف وقت الترجمة `constexpr`، وستندهش كم خطأ يختفي قبل أن يُكتب. والثبات يتسلل إلى التوقيعات أيضًا: تمرير `const std::string&` يعد القارئ والمترجم معًا بعدم التعديل، وهو ما يجعل واجهاتك عقودًا مقروءة لا تخمينات.",
      "المرجع والمؤشر أداتا الإحالة الصريحتان، والفرق بينهما عقد أمان. **المرجع** (`int& r = x;`) اسم ثانٍ لكائن موجود حتمًا: يُربط عند تعريفه، لا يكون عدمًا، لا يُعاد توجيهه لكائن آخر، ولا حساب عليه؛ هو الخيار الافتراضي للمشاركة والتعديل الآمن. **المؤشر** (`int* p = &x;`) متغير يحمل عنوانًا: قد يكون `nullptr`، ويُعاد توجيهه، ويقبل حساب عناوين، ويحتاج فك إحالة `*p`؛ قوته في التعبير عن «ربما لا شيء» وعن التجوال في الذاكرة، وخطره في العدم والتحرر والتجاوز. القاعدة الحديثة: مرجع كلما أمكن، ومؤشر فقط حين تحتاج العدم أو إعادة التوجيه أو حسابًا، ومؤشر خام لا يملك أبدًا في شيفرة حديثة. وفوق كل هذا صدق عددي: فيض الصحيح الموقّع سلوك غير معرّف يحسّن المترجم مفترضًا غيابه، وغير الموقّع يلتف تعريفًا، و`0.1 + 0.2 != 0.3` في الفاصلة العائمة لأن التمثيل الثنائي تقريب؛ المال يُحسب بوحدات صحيحة صغرى لا بـ`double`.",
    ],
    explanationEn: [
      "A type in C++ is not a documentation label but a **representation contract**: int is usually four bytes with a range near ±2.1 billion, long long is eight with a far wider range, double is eight bytes of approximate binary representation, bool is a logical value, and char is a character byte. Choosing a type is an engineering decision: a counter that may exceed two billion needs long long, a container's size has unsigned type std::size_t, and a network protocol needs explicit-size std::int32_t from <cstdint>, not platform assumptions. The practical rule: int for ordinary small counters, long long when range grows, double for scientific measurements, and avoid unsigned types in general arithmetic because their subtraction wraps silently to huge numbers. The compiler checks type compatibility at compile time, so a type error is caught before the program sees a single user.",
      "Modern brace initialization—int age{20};—is not a stylistic flourish but protection: it prevents silent **narrowing** that converts a double to int losing its fraction, or a huge number to a smaller type distorting it, turning it into an explicit compile error instead of a runtime surprise. Contrast initialization with assignment: initialization is an object's birth with its first value, assignment is later change, and a local variable without initialization holds an indeterminate value whose reading is undefined behavior, not a guaranteed zero as other languages might lead you to expect. Hence the course rule: initialize every variable at definition, with braces, to a meaningful value. And auto deduces the type from the initializer without weakening checking: auto total = 42; has type int with compile-time certainty, and its great benefit is with long types and iterators, provided the type stays clear to the code reader from context.",
      "**Immutability by default** is C++'s first professional habit: const means the value does not change after initialization, so the compiler prevents accidental mutation, documents your intent, and optimizes with confidence. constexpr is stronger: a value or function computed at compile time, fit for array dimensions, protocol constants, and early checks, moving errors from runtime to build time where catching them is cheaper. Make everything that does not change const, and every compile-time-known constant constexpr, and you will be amazed how many bugs vanish before being written. Immutability flows into signatures too: passing const std::string& promises reader and compiler alike no mutation, making your interfaces readable contracts, not guesses.",
      "References and pointers are the two explicit indirection tools, and their difference is a safety contract. A **reference** (int& r = x;) is a second name for an object that certainly exists: bound at definition, never null, never reseated to another object, no arithmetic on it; it is the default choice for safe sharing and mutation. A **pointer** (int* p = &x;) is a variable holding an address: it may be nullptr, it can be reseated, it accepts address arithmetic, and it needs dereferencing *p; its power is expressing 'maybe nothing' and roaming memory, its danger is null, freeing, and overrun. The modern rule: reference whenever possible, pointer only when you need nullability, reseating, or arithmetic, and a raw pointer never owns in modern code. Above all this, numeric honesty: signed integer overflow is undefined behavior the compiler optimizes assuming absent, unsigned wraps by definition, and 0.1 + 0.2 != 0.3 in floating point because binary representation is approximation; money is computed in small integer units, not double.",
    ],
    sections: [
      {
        title: {
          ar: "اختيار النوع والتهيئة بالأقواس: عقد يفحصه المترجم",
          en: "Choosing types and brace initialization: a contract the compiler checks",
        },
        paragraphs: {
          ar: [
            "انظر إلى كل قيمة واسأل: ما مداها؟ هل سالبة؟ هل كسرية؟ هل تمثيلها يهم بروتوكولًا أو ملفًا؟ عدّاد زيارات موقع قد يتجاوز مدى `int` فيحتاج `long long`، ونسبة مئوية قياسية `double`، وعلم منطقي `bool` لا عدد صحيح متنكر، وحرف `char`. وحين يهم الحجم الدقيق — ملف ثنائي، بروتوكول، تشفير — استخدم `std::int32_t` و`std::uint64_t` من `<cstdint>` بدل تخمين أحجام المنصة، لأن `long` مثلًا أربعة بايتات على ويندوز وثمانية على لينكس غالبًا. صراحة النوع هنا ليست تعقيدًا بل توثيق قابل للفحص الآلي.",
            "والتهيئة بالأقواس حارسك عند الولادة: `int port{8080};` سليم، أما تحويل `double ratio{0.75}` إلى `int` بالأقواس فيرفضه المترجم تضييقًا بدل أن يقتطع الكسر صامتًا كما يفعل الإسناد القديم. و`auto` يختصر حين النوع بديهي من المهيئ أو طويل الاسم، لكنه لا يخفي: النوع محسوم وقت الترجمة والفحص كامل. اجمع الثلاثة — نوع مقصود، وتهيئة بالأقواس، وثبات حيث أمكن — وتصبح تعريفاتك عقودًا يقرؤها البشر ويفحصها المترجم معًا.",
          ],
          en: [
            "Look at each value and ask: what is its range? Can it be negative? Is it fractional? Does its representation matter to a protocol or file? A website visit counter may exceed int range and needs long long, a measurement ratio is double, a logical flag is bool not a disguised integer, a character is char. When exact size matters—a binary file, a protocol, cryptography—use std::int32_t and std::uint64_t from <cstdint> instead of guessing platform sizes, because long, for example, is four bytes on Windows and usually eight on Linux. Type explicitness here is not complexity but machine-checkable documentation.",
            "Brace initialization is your guard at birth: int port{8080}; is sound, while converting double ratio{0.75} into an int with braces is rejected by the compiler as narrowing instead of silently truncating the fraction as old assignment does. And auto abbreviates when the type is obvious from the initializer or long-named, but it hides nothing: the type is settled at compile time and checking is complete. Combine the three—deliberate type, brace initialization, immutability where possible—and your definitions become contracts read by humans and checked by the compiler together.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cstdint>
#include <iostream>
#include <string>

int main() {
    int age{20};
    long long visits{3'500'000'000LL};   // خارج نطاق int
    double ratio{0.75};
    bool active{true};
    std::int32_t port{8080};             // حجم صريح لبروتوكولات
    const std::string course{"C++20"};
    constexpr int maxRetries{3};         // ثابت وقت ترجمة
    auto total = age + maxRetries;       // int مستنتج ومفحوص كاملًا

    // int narrowed{ratio};  // خطأ ترجمة: تضييق double -> int
    std::cout << course << " age=" << age << " visits=" << visits
              << " ratio=" << ratio << " active=" << active
              << " port=" << port << " total=" << total << '\\n';
}`,
          explanation: {
            ar: "كل قيمة بنوع مقصود وتهيئة بالأقواس، وثابت وقت ترجمة، واستنتاج `auto` آمن؛ وسطر التضييق المعلّق يريك ما يرفضه المترجم حماية لك.",
            en: "Every value with a deliberate type and brace initialization, a ثابت وقت ترجمة, and safe auto deduction; the commented narrowing line shows what the compiler rejects to protect you.",
          },
          expectedOutput:
            "C++20 age=20 visits=3500000000 ratio=0.75 active=1 port=8080 total=23",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: فواصل الأرقام `'` للقراءة البشرية",
            en: "Tip: digit separators ' for human readability",
          },
          body: {
            ar: "كتابة `3'500'000'000` بدل سلسلة أصفار تمنع أخطاء عدّ الأصفار، والمترجم يتجاهل الفواصل. استخدمها في كل ثابت عددي طويل، مع لاحقة `LL` حين يتجاوز الثابت مدى `int`.",
            en: "Writing 3'500'000'000 instead of a string of zeros prevents zero-counting errors, and the compiler ignores the separators. Use them in every long numeric literal, with the LL suffix when the literal exceeds int range.",
          },
        },
      },
      {
        title: {
          ar: "المرجع مقابل المؤشر: قرار أمان قبل أن يكون قرار صياغة",
          en: "Reference vs pointer: a safety decision before a syntax decision",
        },
        paragraphs: {
          ar: [
            "حين تحتاج مشاركة كائن أو تعديله دون نسخه، اسأل: هل الكائن موجود حتمًا؟ إن نعم فمرجع: اسم ثانٍ آمن لا عدم فيه ولا إعادة توجيه ولا فك إحالة، ويقرأ كالمتغير الأصلي تمامًا. إن كان «ربما لا شيء» جزءًا من المعنى — نتيجة بحث قد لا توجد، أو عضو اختياري — فمؤشر قد يكون `nullptr`، مع فحص عدم قبل كل فك إحالة. وحين تحتاج التجوال في مصفوفة أو حساب عناوين فالمؤشر أداته، لكن الحاويات والمكررات غالبًا تغني عنه بأمان أعلى. أغلب شيفرة `C++` الحديثة مراجع وقيم، والمؤشرات الخام ضيوف نادرون مبررون، لا سكان دائمون كما في `C`.",
            "والثبات يركب على الاثنين: `const int&` مرجع قراءة فقط هو تمرير الكائنات الكبيرة الافتراضي، و`const int*` مؤشر لثابت لا يعدّل ما يشير إليه. انتبه لموضع `const` مع المؤشرات فهو يغيّر المعنى: قبل النجمة يحمي المشار إليه، وبعدها يحمي العنوان نفسه من إعادة التوجيه. الجدول التالي يلخص قرار المرجع والمؤشر والقيمة الذي ستتخذه في كل توقيع دالة من الآن فصاعدًا، وهو من أهم جداول الوحدة.",
          ],
          en: [
            "When you need to share or mutate an object without copying it, ask: does the object certainly exist? If yes, a reference: a safe second name with no null, no reseating, no dereferencing, reading exactly like the original variable. If 'maybe nothing' is part of the meaning—a search result that may not exist, an optional member—then a pointer that may be nullptr, with a null check before every dereference. When you need to roam an array or compute addresses, the pointer is its tool, but containers and iterators usually replace it more safely. Most modern C++ code is references and values; raw pointers are rare justified guests, not permanent residents as in C.",
            "Immutability rides on both: const int& is a read-only reference and the default for passing large objects, and const int* is a pointer to constant that does not mutate what it points at. Mind const's position with pointers because it changes meaning: before the star it protects the pointee, after it protects the address itself from reseating. The table below summarizes the reference, pointer, and value decision you will make in every function signature from now on, and it is among the unit's most important tables.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

void rename(std::string& target, const std::string& next) {
    target = next;  // مرجع: يعدّل كائن مستدعٍ ولا عدم أبدًا
}

const std::string* findLabel(bool present) {
    static const std::string label{"found"};
    return present ? &label : nullptr;  // مؤشر: ربما لا شيء
}

int main() {
    std::string name{"old"};
    rename(name, "new-name");
    std::cout << name << '\\n';

    if (const std::string* p = findLabel(true)) {
        std::cout << "label: " << *p << '\\n';
    }
    if (findLabel(false) == nullptr) {
        std::cout << "absent: nullptr handled explicitly\\n";
    }
}`,
          explanation: {
            ar: "المرجع للتعديل المضمون الوجود، والمؤشر لمعنى «ربما لا شيء» مع فحص عدم صريح قبل فك الإحالة؛ كل أداة في موقفها الصحيح.",
            en: "Reference for guaranteed-existence mutation, pointer for 'maybe nothing' meaning with an explicit null check before dereferencing; each tool in its correct situation.",
          },
          expectedOutput: `new-name
label: found
absent: nullptr handled explicitly`,
        },
        table: {
          title: {
            ar: "جدول قرار: قيمة أم مرجع أم مؤشر؟",
            en: "Decision table: value, reference, or pointer?",
          },
          headers: {
            ar: ["الأداة", "العدم ممكن؟", "إعادة التوجيه", "متى تختارها"],
            en: ["Tool", "Nullable?", "Reseating", "When you choose it"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة (`T`)",
                "لا؛ كائن مستقل دائمًا",
                "إسناد ينسخ قيمة جديدة",
                "كائنات صغيرة، أو نسخة مستقلة مقصودة، أو ملكية",
              ],
              cellsEn: [
                "Value (T)",
                "No; always an كائن مستقل",
                "Assignment copies a new value",
                "Small objects, a deliberately independent copy, or ownership",
              ],
            },
            {
              cellsAr: [
                "مرجع (`T&`)",
                "لا؛ مرتبط بكائن موجود حتمًا",
                "مستحيلة؛ الاسم ثابت لكائنه",
                "مشاركة أو تعديل مضمون الوجود دون نسخ",
              ],
              cellsEn: [
                "Reference (T&)",
                "No; bound to a certainly existing object",
                "Impossible; the name is fixed to its object",
                "Sharing or mutating guaranteed existence without copying",
              ],
            },
            {
              cellsAr: [
                "مرجع ثابت (`const T&`)",
                "لا؛ موجود ولا يُعدَّل عبره",
                "مستحيلة",
                "تمرير كائن كبير للقراءة؛ الافتراضي في التوقيعات",
              ],
              cellsEn: [
                "Const reference (const T&)",
                "No; exists and is not mutated through it",
                "Impossible",
                "Passing a large object for reading; the signature default",
              ],
            },
            {
              cellsAr: [
                "مؤشر (`T*`)",
                "نعم؛ `nullptr` معنى مشروع",
                "ممكنة؛ العنوان متغير",
                "«ربما لا شيء»، أو تجوال وحساب عناوين مبرر",
              ],
              cellsEn: [
                "Pointer (T*)",
                "Yes; nullptr is a legitimate meaning",
                "Possible; the address is a variable",
                "'Maybe nothing', or justified roaming and address arithmetic",
              ],
            },
            {
              cellsAr: [
                "مؤشر مالك خام",
                "—",
                "—",
                "أبدًا في شيفرة حديثة؛ الملكية لحاوية أو مؤشر ذكي",
              ],
              cellsEn: [
                "Owning raw pointer",
                "—",
                "—",
                "Never in modern code; ownership belongs to a container or smart pointer",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: مرجع لكائن ميت أخطر من مؤشر عدم",
            en: "Warning: a reference to a dead object is worse than a null pointer",
          },
          body: {
            ar: "المرجع لا يحمي من انتهاء عمر كائنه: إرجاع مرجع لمتغير محلي أو الاحتفاظ بمرجع بعد تدمير صاحبه سلوك غير معرّف صامت. راقب الأعمار دائمًا؛ الأمان في العقد لا في الصياغة وحدها.",
            en: "A reference does not protect against its object's lifetime ending: returning a reference to a local variable or keeping one after its owner is destroyed is silent undefined behavior. Always watch lifetimes; safety is in the contract, not syntax alone.",
          },
        },
      },
      {
        title: {
          ar: "الصدق العددي: الفيض والتفاف غير الموقّع وتقريب الفاصلة",
          en: "Numeric honesty: overflow, unsigned wraparound, and floating approximation",
        },
        paragraphs: {
          ar: [
            "الأعداد الصحيحة في `C++` محدودة المدى، وتجاوزها ليس خطأً مهذبًا: فيض الموقّع (`Signed Overflow`) سلوك غير معرّف، قد يفترض المترجم استحالته فيحذف فحص حدود كتبته بعده، فتحول حمايتك إلى وهم. أما غير الموقّع فيلتف تعريفًا بمقياس 2^N: طرح واحد من صفر `unsigned` يعطي أكبر قيمة ممكنة، وهو سلوك معرّف لكنه فخ منطقي صامت في الحساب العام. الدفاعات عملية: اختر مدى أوسع مما تحتاج، وافحص قبل العملية لا بعدها، وفعّل `UBSan` الذي يصرخ عند فيض موقّع في التطوير، وتجنب غير الموقّع إلا لأحجام وتمثيلات وبروتوكولات حيث الالتفاف مقصود وموثق.",
            "والفاصلة العائمة تقريب ثنائي لا كسر عشري دقيق: `0.1` لا يُمثَّل تمامًا، فمجموعه مع `0.2` لا يساوي `0.3` بالضبط، والمقارنة المباشرة بـ`==` بعد حسابات فخ كلاسيكي. قارن بتسامح (`Epsilon`) يناسب مقياس قيمك، واحسب المال بوحدات صحيحة صغرى — قروش لا جنيهات كسرية — واعرض التقريب عند الطباعة لا في التخزين. هذه ليست دقائق أكاديمية: أنظمة مالية وملاحية انهارت أو خسرت بسبب افتراض دقة عشرية لم توجد قط. الصدق العددي جزء من احتراف `C++` حيث لا طبقة تخفي التمثيل عنك.",
          ],
          en: [
            "Integers in C++ have finite range, and exceeding it is not a polite error: signed overflow is undefined behavior; the compiler may assume its impossibility and delete a bounds check you wrote after it, turning your protection into illusion. Unsigned, by contrast, wraps by definition modulo 2^N: subtracting one from unsigned zero yields the largest possible value, defined behavior but a silent logic trap in general arithmetic. Defenses are practical: choose a wider range than you need, check before the operation not after, enable UBSan which screams at signed overflow in development, and avoid unsigned except for sizes, representations, and protocols where wraparound is intended and documented.",
            "Floating point is binary approximation, not exact decimal fractions: 0.1 is not represented exactly, so its sum with 0.2 does not equal 0.3 exactly, and direct == comparison after computations is a classic trap. Compare with an epsilon tolerance suited to your values' scale, compute money in small integer units—cents, not fractional pounds—and round at display, not in storage. These are not academic niceties: financial and navigation systems have crashed or lost money assuming decimal exactness that never existed. Numeric honesty is part of C++ professionalism, where no layer hides representation from you.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <cmath>
#include <iostream>
#include <limits>

int main() {
    unsigned int zero{0};
    std::cout << "unsigned 0 - 1 = " << (zero - 1)
              << " (defined wraparound)\\n";

    long long big{4'000'000'000LL};
    std::cout << "long long holds " << big
              << ", int max is " << std::numeric_limits<int>::max() << '\\n';

    double sum = 0.1 + 0.2;
    std::cout << "0.1 + 0.2 == 0.3 ? " << (sum == 0.3) << '\\n';
    bool close = std::abs(sum - 0.3) < 1e-9;
    std::cout << "close within 1e-9 ? " << close << '\\n';

    long long priceCents{1999};  // مال بوحدات صغرى صحيحة
    std::cout << "price cents=" << priceCents << '\\n';
}`,
          explanation: {
            ar: "التفاف غير الموقّع معرّف لكنه مفاجئ، والمدى الأوسع يمنع الفيض، ومقارنة الفاصلة بتسامح، والمال بوحدات صحيحة؛ أربعة دروس عددية في برنامج واحد.",
            en: "Unsigned wraparound is defined but surprising, wider range prevents overflow, floating comparison uses tolerance, and money uses integer units; four numeric lessons in one program.",
          },
          expectedOutput: `unsigned 0 - 1 = 4294967295 (defined wraparound)
long long holds 4000000000, int max is 2147483647
0.1 + 0.2 == 0.3 ? 0
close within 1e-9 ? 1
price cents=1999`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: فحص الفيض بعد العملية قد يُحذف",
            en: "Security warning: an overflow check after the operation may be deleted",
          },
          body: {
            ar: "إذا فاض صحيح موقّع ثم فحصت النتيجة، فالمترجم قد يفترض عدم الفيض ويحذف فحصك كله، فتنهار حماية حدود ذاكرة مثلًا. افحص المدخلات والمدى قبل العملية، ووسّع النوع، واختبر بـ`UBSan`.",
            en: "If a signed integer overflows and then you check the result, the compiler may assume no overflow and delete your whole check, collapsing memory-bounds protection for example. Check inputs and range before the operation, widen the type, and test with UBSan.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: متغير محلي بلا تهيئة «سيكون صفرًا غالبًا»",
          en: "Pitfall: an uninitialized local that 'will probably be zero'",
        },
        body: {
          ar: "قيمة المتغير المحلي غير المهيأ غير محددة وقراءتها سلوك غير معرّف، مهما بدت صفرًا في تجاربك. هيّئ كل متغير عند تعريفه بالأقواس، وفعّل التحذيرات والمعقّمات لتكشف ما نسيته.",
          en: "An uninitialized local's value is indeterminate and reading it is undefined behavior, however zero it looked in your trials. Initialize every variable at definition with braces, and enable warnings and sanitizers to catch what you forgot.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: `unsigned` لكل ما «لا يكون سالبًا»",
          en: "Pitfall: unsigned for everything that 'cannot be negative'",
        },
        body: {
          ar: "العمر والكمية لا يسالان، لكن طرحهما قد يمر بالسالب وسيطًا فيلتف غير الموقّع إلى مليارات صامتة، ومقارنته بموقّع تحوّل السالب إلى ضخم. استخدم الموقّع في الحساب العام، وغير الموقّع للأحجام والتمثيل فقط.",
          en: "Age and quantity are never negative, but subtracting them may pass through negative intermediates, wrapping unsigned to silent billions, and comparing with signed converts negatives to huge values. Use signed in general arithmetic, unsigned only for sizes and representation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: مقارنة `double` بـ`==` وحساب مال بالفاصلة",
          en: "Pitfall: comparing double with == and computing money in floating point",
        },
        body: {
          ar: "التقريب الثنائي يجعل مساواة الفاصلة بعد حساب غير موثوقة، وأخطاء القروش تتراكم في المال. قارن بتسامح مناسب للمقياس، واحسب المال بوحدات صحيحة صغرى واعرضه مقربًا عند الطباعة فقط.",
          en: "Binary approximation makes floating equality after computation unreliable, and cent errors accumulate in money. Compare with scale-appropriate tolerance, compute money in small integer units, and round only when displaying.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: بطاقة أنواع آمنة بلا تضييق ولا فيض",
          en: "Exercise 1: a safe type card with no narrowing or overflow",
        },
        prompt: {
          ar: "عرّف قيمًا لمنتج: اسمًا ثابتًا، وسعرًا بالقروش الصحيحة، وكمية، وعدد مشاهدات قد يتجاوز مليارين، ونسبة خصم كسرية، وعلم توفر؛ هيّئ الكل بالأقواس، واحسب الإجمالي بنوع واسع، واطبع بطاقة، مع تعليق يبرر كل نوع.",
          en: "Define product values: a constant name, price in integer cents, quantity, a view count possibly exceeding two billion, a fractional discount ratio, and an availability flag; brace-initialize all, compute the total in a wide type, print a card, with a comment justifying each type.",
        },
        requirements: {
          ar: [
            "كل تعريف بتهيئة أقواس ونوع مبرر بتعليق: مدى أو تمثيل أو ثبات.",
            "الإجمالي `long long` من ضرب سعر القروش في الكمية دون فيض `int` وسيط.",
            "الثابت النصي `const` ونسبة الخصم مقارنة بتسامح لا بمساواة مباشرة إن قارنتها.",
          ],
          en: [
            "Every definition brace-initialized with a type justified by comment: range, representation, or immutability.",
            "The total is long long from multiplying cent price by quantity with no intermediate int overflow.",
            "The text constant is const, and the discount ratio compared with tolerance, not direct equality, if you compare it.",
          ],
        },
        hint: {
          ar: "حوّل أحد طرفي الضرب إلى `long long` قبل العملية، فالضرب بنوعين `int` يفيض قبل أن يصل للنوع الواسع.",
          en: "Convert one multiplication operand to long long before the operation; multiplying two ints overflows before reaching the wide type.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>

int main() {
    const std::string name{"Sanad Course"};  // const: لا يتغير أبدًا
    long long priceCents{1999};              // مال: وحدات صغرى صحيحة
    int quantity{3};                         // عدّاد عادي صغير
    long long views{3'500'000'000LL};        // نطاق خارج int
    double discount{0.15};                   // قياس كسري
    bool available{true};                    // علم منطقي لا int

    long long totalCents = priceCents * quantity;  // واسع من البداية
    std::cout << name << " totalCents=" << totalCents
              << " views=" << views << " discount=" << discount
              << " available=" << available << '\\n';
}`,
          explanation: {
            ar: "كل نوع قرار موثق: مال صحيح، ومدى واسع للمشاهدات والإجمالي، وثبات للاسم، وعلم منطقي حقيقي؛ لا `int` لكل شيء ولا فاصلة للمال.",
            en: "Each type is a documented decision: integer money, wide range for views and total, immutability for the name, a real logical flag; no int for everything and no floating money.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تبادل وتعديل بالمراجع وبحث بالمؤشر",
          en: "Exercise 2: swap and mutate with references, search with a pointer",
        },
        prompt: {
          ar: "اكتب دالة تبادل قيمتين صحيحتين بالمراجع، ودالة تزيد قيمة عبر مرجع ثابت المقدار، ودالة بحث في مصفوفة صغيرة تعيد مؤشرًا للعنصر أو `nullptr`، وبرهن الاستخدامات الثلاثة بفحص عدم صريح.",
          en: "Write a function swapping two integers via references, a function increasing a value via reference by a constant amount, and a search function over a small array returning a pointer to the element or nullptr, demonstrating all three uses with an explicit null check.",
        },
        requirements: {
          ar: [
            "التبادل والزيادة بمراجع `int&` دون مؤشرات، ومقدار الزيادة `const` أو `constexpr`.",
            "البحث يعيد `const int*` و`nullptr` عند الغياب، والمستدعي يفحص قبل فك الإحالة دائمًا.",
            "لا إرجاع مرجع أو مؤشر لمتغير محلي ميت؛ المؤشر لعنصر مصفوفة يعيش عند المستدعي.",
          ],
          en: [
            "Swap and increment via int& references without pointers, the increment amount const or constexpr.",
            "Search returns const int* and nullptr when absent, and the caller always checks before dereferencing.",
            "No returning a reference or pointer to a dead local; the pointer targets an array element living at the caller.",
          ],
        },
        hint: {
          ar: "المرجع في التوقيع `int& a` يجعل الاستدعاء `swapValues(x, y)` طبيعيًا، والمؤشر في الإرجاع يعبّر وحده عن احتمال الغياب.",
          en: "A reference in the signature int& a makes the call swapValues(x, y) natural, and the pointer return alone expresses possible absence.",
        },
        solution: {
          language: "cpp",
          code: `#include <array>
#include <iostream>

void swapValues(int& a, int& b) {
    int tmp = a;
    a = b;
    b = tmp;
}

void addAmount(int& value, int amount) { value += amount; }

const int* findValue(const std::array<int, 5>& data, int target) {
    for (const int& item : data) {
        if (item == target) return &item;
    }
    return nullptr;
}

int main() {
    int x{10};
    int y{20};
    swapValues(x, y);
    constexpr int step{5};
    addAmount(x, step);
    std::cout << "x=" << x << " y=" << y << '\\n';

    std::array<int, 5> data{3, 7, 11, 18, 25};
    if (const int* hit = findValue(data, 11)) {
        std::cout << "found " << *hit << '\\n';
    }
    if (findValue(data, 99) == nullptr) {
        std::cout << "99 absent, nullptr handled\\n";
    }
}`,
          explanation: {
            ar: "المراجع للتعديل المضمون بلا صياغة عناوين، والمؤشر لاحتمال الغياب مع فحص صريح، والعمر مضمون لأن المصفوفة عند المستدعي تعيش بعد عودة البحث.",
            en: "References for guaranteed mutation without address syntax, pointer for possible absence with explicit checking, and lifetime guaranteed because the caller's array outlives the search return.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوع عقد تمثيل ومدى وسلوك يفحصه المترجم؛ اختره بقرار موثق لا بعاده `int` لكل شيء.",
      "هيّئ كل متغير عند تعريفه بالأقواس المعقوفة فتمنع التضييق الصامت وقراءة قيم غير محددة.",
      "الثبات افتراضيًا: `const` لما لا يتغير و`constexpr` لما يُحسب وقت الترجمة، و`auto` استنتاج صارم لا إخفاء.",
      "المرجع اسم ثانٍ آمن مضمون الوجود، والمؤشر عنوان قابل للعدم وإعادة التوجيه؛ مرجع كلما أمكن ومؤشر لسبب.",
      "فيض الموقّع سلوك غير معرّف، وغير الموقّع التفاف مفاجئ، والفاصلة تقريب؛ وسّع وافحص قبل العملية واحسب المال صحيحًا.",
    ],
    takeawaysEn: [
      "A type is a representation, range, and behavior contract the compiler checks; choose it by documented decision, not int-for-everything habit.",
      "Initialize every variable at definition with braces, preventing silent narrowing and reads of indeterminate values.",
      "Immutability by default: const for what does not change, constexpr for compile-time computation, and auto as strict deduction, not hiding.",
      "A reference is a safe second name with guaranteed existence; a pointer is a nullable, reseatable address; reference whenever possible, pointer for a reason.",
      "Signed overflow is undefined behavior, unsigned wraparound surprises, floating point approximates; widen, check before operating, and compute money in integers.",
    ],
    glossary: [
      {
        term: "Brace Initialization / Narrowing",
        definition: {
          ar: "التهيئة بالأقواس المعقوفة ترفض التضييق، أي تحويلًا يفقد قيمة كتحويل كسر إلى صحيح، وتجعله خطأ ترجمة صريحًا.",
          en: "Brace initialization rejects narrowing, a conversion losing value such as fraction to integer, making it an explicit compile error.",
        },
      },
      {
        term: "const / constexpr",
        definition: {
          ar: "`const` قيمة لا تتغير بعد التهيئة وقت التشغيل، و`constexpr` قيمة أو دالة تُحسب وقت الترجمة فتصلح ثوابت وأبعادًا وفحوصًا مبكرة.",
          en: "const is a value unchanging after runtime initialization; constexpr is a value or function computed at compile time, fit for constants, dimensions, and early checks.",
        },
      },
      {
        term: "Reference",
        definition: {
          ar: "اسم ثانٍ لكائن موجود حتمًا، يُربط عند التعريف ولا يكون عدمًا ولا يُعاد توجيهه، وهو أداة المشاركة والتعديل الآمنة الافتراضية.",
          en: "A second name for a certainly existing object, bound at definition, never null, never reseated; the default safe sharing and mutation tool.",
        },
      },
      {
        term: "Pointer / nullptr",
        definition: {
          ar: "متغير يحمل عنوان كائن أو `nullptr` لمعنى لا شيء، قابل لإعادة التوجيه وحساب العناوين، ويحتاج فحص عدم قبل فك الإحالة.",
          en: "A variable holding an object's address or nullptr meaning nothing, reseatable with address arithmetic, needing a null check before dereferencing.",
        },
      },
      {
        term: "Integer Overflow",
        definition: {
          ar: "تجاوز مدى النوع الصحيح: الموقّع سلوك غير معرّف يحسّن المترجم مفترضًا غيابه، وغير الموقّع التفاف معرّف بمقياس قوة الاثنين.",
          en: "Exceeding an integer type's range: signed is undefined behavior the compiler optimizes assuming absent; unsigned is defined wraparound modulo a power of two.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-types-variables-const-demo.js
// يحاكي فحوص تضييق وقواعد فيض وتقريب عشري.

// تهيئة أقواس ترفض تضييقًا: حاكِ الفحص.
function braceInitInt(value) {
  if (!Number.isInteger(value)) {
    return "compile error: narrowing " + value + " to int";
  }
  return "int{" + value + "} ok";
}
console.log(braceInitInt(20));
console.log(braceInitInt(0.75));

// التفاف غير موقّع 32-bit معرّف؛ وفيض موقّع سلوك غير معرّف في C++.
const unsignedZero = 0;
const wrapped = (unsignedZero - 1) >>> 0;
console.log("unsigned 0 - 1 =", wrapped, "(defined wraparound)");
console.log("signed overflow in C++ = undefined behavior, use UBSan");

// نقطة عائمة تقريب ثنائي لا حقيقة عشرية.
const sum = 0.1 + 0.2;
console.log("0.1 + 0.2 =", sum, "| === 0.3 ?", sum === 0.3);
console.log("close within 1e-9 ?", Math.abs(sum - 0.3) < 1e-9);

// مال بوحدات صغرى صحيحة يتجنب أخطاء سنت عشري.
const priceCents = 1999;
const quantity = 3;
console.log("total cents:", priceCents * quantity);

// قرار مرجع مقابل مؤشر.
function chooseTool(existsCertainly, maybeAbsent) {
  if (maybeAbsent) return "pointer (T* / nullptr)";
  if (existsCertainly) return "reference (T& or const T&)";
  return "value (T)";
}
console.log("mutate caller var ->", chooseTool(true, false));
console.log("search may miss   ->", chooseTool(false, true));
console.log("small copy        ->", chooseTool(false, false));`,
    quiz: [
      {
        questionAr:
          "كتب مطور `int count = 3.9;` فعمل البرنامج بقيمة 3 صامتًا وفقد الكسر. ما الصياغة الحديثة التي تجعل هذا خطأ ترجمة صريحًا؟",
        questionEn:
          "A developer wrote int count = 3.9; and the program silently ran with 3, losing the fraction. What modern syntax makes this an explicit compile error?",
        optionsAr: [
          "إضافة `const` قبل التعريف",
          "استخدام `auto` بدل `int`",
          "التهيئة بالأقواس `int count{3.9};` التي ترفض التضييق",
          "تسمية المتغير بحرف كبير",
        ],
        optionsEn: [
          "Adding const before the definition",
          "Using auto instead of int",
          "Brace initialization int count{3.9}; which rejects narrowing",
          "Capitalizing the variable name",
        ],
        answer: 2,
        explanationAr:
          "الأقواس المعقوفة تمنع التحويلات المضيّقة الفاقدة للقيمة وتحوّلها من مفاجأة تشغيل صامتة إلى خطأ بناء واضح.",
        explanationEn:
          "Braces prevent value-losing narrowing conversions, turning them from a silent runtime surprise into a clear build error.",
      },
      {
        questionAr:
          "دالة تستقبل كائن `std::string` ضخمًا للقراءة فقط ولا تعدّله. ما التوقيع الصحيح ولماذا؟",
        questionEn:
          "A function receives a huge std::string for reading only and does not mutate it. What is the correct signature and why?",
        optionsAr: [
          "بالقيمة `std::string`؛ النسخ أأمن دائمًا مهما كبر",
          "بمؤشر خام مالك `std::string*` مع حذف يدوي",
          "بمرجع قابل للتعديل `std::string&` ولو لم تعدّل",
          "بمرجع ثابت `const std::string&`؛ بلا نسخ وبلا تعديل وبلا عدم",
        ],
        optionsEn: [
          "By value std::string; copying is always safer however large",
          "By owning raw pointer std::string* with manual delete",
          "By mutable reference std::string& even if you do not mutate",
          "By const reference const std::string&; no copy, no mutation, no null",
        ],
        answer: 3,
        explanationAr:
          "`const&` هو افتراضي تمرير الكبير للقراءة: يلغي كلفة النسخ ويعد بعدم التعديل ويضمن الوجود، ثلاث مزايا في توقيع واحد.",
        explanationEn:
          "const& is the default for passing large objects to read: it removes copy cost, promises no mutation, and guarantees existence, three benefits in one signature.",
      },
      {
        questionAr:
          "عدّاد `int` يقترب من 2.1 مليار وسيتجاوزه قريبًا، والشيفرة تفحص الفيض بعد الجمع. ما الحكم والإصلاح؟",
        questionEn:
          "An int counter approaches 2.1 billion and will soon exceed it, and the code checks overflow after adding. What is the verdict and fix?",
        optionsAr: [
          "فيض الموقّع سلوك غير معرّف والفحص اللاحق قد يُحذف؛ وسّع إلى `long long` وافحص قبل العملية واختبر بـ`UBSan`",
          "سليم؛ الفيض يلتف إلى السالب ويمكن فحصه بعده بثقة",
          "حوّله إلى `unsigned int` فيختفي الخطر نهائيًا دون أي فخ",
          "حوّله إلى `double` فالدقة العشرية مضمونة للعدّادات",
        ],
        optionsEn: [
          "Signed overflow is undefined behavior and the later check may be deleted; widen to long long, check before operating, test with UBSan",
          "Sound; overflow wraps to negative and can be checked afterward confidently",
          "Convert to unsigned int and the danger vanishes entirely with no trap",
          "Convert to double, whose decimal exactness is guaranteed for counters",
        ],
        answer: 0,
        explanationAr:
          "المترجم يحسّن مفترضًا غياب فيض الموقّع فقد يحذف الفحص اللاحق؛ التوسيع والفحص القبلي والمعقّم هي الدفاع الصحيح.",
        explanationEn:
          "The compiler optimizes assuming signed overflow is absent and may delete the later check; widening, pre-checking, and the sanitizer are the correct defense.",
      },
      {
        questionAr:
          "نتيجة بحث عن مستخدم قد لا توجد في قاعدة البيانات. ما نوع الإرجاع الأنسب في واجهة `C++` حديثة من خيارات هذا الدرس؟",
        questionEn:
          "A user search result may not exist in the database. What is the most suitable return type in a modern C++ interface among this lesson's options?",
        optionsAr: [
          "مرجع `User&` دائمًا، ونخترع مستخدمًا فارغًا عند الغياب",
          "مؤشر `const User*` قد يكون `nullptr`، مع فحص عدم عند المستدعي",
          "قيمة `User` منسوخة دائمًا مهما كبرت",
          "عدد صحيح `int` يمثل العنوان",
        ],
        optionsEn: [
          "Always a reference User&, inventing an empty user when absent",
          "A pointer const User* that may be nullptr, with a null check at the caller",
          "Always a copied value User however large",
          "An integer int representing the address",
        ],
        answer: 1,
        explanationAr:
          "معنى «ربما لا شيء» هو مبرر المؤشر الأساسي؛ المرجع يعد بوجود حتمي لا يملكه البحث، والعدم الصريح أصدق من كائن مخترع.",
        explanationEn:
          "'Maybe nothing' meaning is the pointer's core justification; a reference promises certain existence the search does not have, and explicit null is honester than an invented object.",
      },
    ],
  },
  {
    slug: "cpp-control-flow-functions",
    titleAr:
      "التحكم والدوال: `if` و`switch` بتهيئات، والحلقات و`range-for`، والتحميل الزائد، وقرار التمرير، والاستدعاء الذاتي",
    titleEn:
      "Control flow and functions: if and switch with initializers, loops and range-for, overloading, the passing decision, and recursion",
    summaryAr:
      "نبني منطق البرامج الحقيقية: تفرّع بـ`if` و`else` مع تهيئة داخل الشرط (`Init Statement`) تحصر عمر المتغير في فرعه، واختيار متعدد بـ`switch` على قيم صحيحة وتعدادات مع انتباه لخطر السقوط (`Fallthrough`)، وحلقات `for` و`while` و`do-while` باختيار واعٍ، وحلقة النطاق (`Range-For`) الحديثة التي تتجول في الحاويات بلا مؤشرات حدود ولا أخطاء تجاوز. ثم الدوال بوصفها وحدات تصميم: توقيع واضح، وقيم افتراضية (`Default Arguments`)، وتحميل زائد (`Overloading`) بأسماء واحدة لمعانٍ متقاربة، وقرار التمرير الحاسم بين القيمة والمرجع والمرجع الثابت بحسب الحجم والتعديل والملكية. ونختم بالاستدعاء الذاتي (`Recursion`) وقوته في البنى الشجرية وحدّه الصارم: عمق مكدّس الاستدعاءات (`Stack Depth`) الذي ينهار بفيض إن لم توجد حالة أساس أو طال العمق، ومتى تختار الحلقة بدلًا منه بوعي مهني كامل يحمي برنامجك من انهيار مفاجئ في الإنتاج الحقيقي.",
    summaryEn:
      "We build real program logic: branching with if and else plus an init statement confining a variable's lifetime to its branch, multi-way choice with switch over integer and enum values while watching the fallthrough hazard, for, while, and do-while loops chosen consciously, and the modern range-for loop roaming containers with no index bounds and no overrun errors. Then functions as design units: a clear signature, default arguments, overloading with one name for related meanings, and the decisive passing decision between value, reference, and const reference according to size, mutation, and ownership. We close with recursion, its power on tree structures and its strict limit: call stack depth, which collapses in overflow without a حالة أساس or with excessive depth, and when to choose a loop instead with professional awareness.",
    duration: "125 دقيقة",
    source: "https://en.cppreference.com/w/cpp/language/range-for",
    prerequisitesAr: [
      "الدروس السابقة: الأنواع والتهيئة بالأقواس و`const` والمراجع والمؤشرات وصدق الأعداد.",
      "خبرة تفرّع وحلقات ودوال من `Python` أو `Java`؛ هنا نضيف صرامة الأنواع وعقود التمرير والأعمار.",
      "بناء صارم بالتحذيرات والمعقّمات كما تأسس في درس سلسلة الأدوات.",
    ],
    prerequisitesEn: [
      "Previous lessons: types, brace initialization, const, references and pointers, and numeric honesty.",
      "Branching, loop, and function experience from Python or Java; here we add type strictness, passing contracts, and lifetimes.",
      "Strict building with warnings and sanitizers as established in the toolchain lesson.",
    ],
    objectivesAr: [
      "كتابة تفرّع `if`/`else` مع تهيئة داخل الشرط تحصر العمر، وتجنب أخطاء الإسناد مكان المقارنة والشروط الغامضة.",
      "استخدام `switch` على تعدادات وقيم صحيحة مع `break` واعٍ أو `[[fallthrough]]` موثق، وفهم لماذا لا يقبل سلاسل نصية.",
      "اختيار الحلقة الصحيحة بين `for` و`while` و`range-for`، والتجوال بمرجع أو مرجع ثابت دون نسخ خفي.",
      "تصميم دوال بتوقيعات واضحة وقيم افتراضية وتحميل زائد مبرر، وقرار تمرير صحيح بين قيمة ومرجع ومرجع ثابت.",
      "كتابة استدعاء ذاتي بحالة أساس وتقدم مضمون، وتقدير عمق المكدّس واختيار الحلقة حين يهدد العمق بالفيض.",
    ],
    objectivesEn: [
      "Write if/else branching with an init statement confining lifetime, avoiding assignment-instead-of-comparison and ambiguous conditions.",
      "Use switch over enums and integer values with conscious break or documented [[fallthrough]], understanding why it rejects strings.",
      "Choose the right loop among for, while, and range-for, iterating by reference or const reference without hidden copies.",
      "Design functions with clear signatures, justified default arguments and overloading, and a correct passing decision among value, reference, and const reference.",
      "Write recursion with a حالة أساس and guaranteed progress, estimating stack depth and choosing a loop when depth threatens overflow.",
    ],
    explanationAr: [
      "التفرّع في `C++` صارم الأنواع: شرط `if` قيمة منطقية أو قابلة للتحويل إليها، والإسناد داخل الشرط خطأ كلاسيكي تحذّر منه الأعلام الصارمة لأن `=` واحدة بدل `==` تغيّر المتغير وتختبر نتيجته. الجديد الحديث **تهيئة الشرط** (`if (auto it = map.find(k); it != map.end())`): تعرّف متغيرًا يعيش فقط داخل التفرّع بفرعيه، فلا يتسرب اسم مؤقت إلى بقية الدالة ولا يُستخدم بعد انتهاء صلاحيته. هذا حصر العمر (`Scope`) فلسفة `C++` متكررة: أضيق نطاق ممكن لكل اسم. أما `switch` فيختار بين قيم صحيحة أو تعداد (`enum`) ثابتة وقت الترجمة، ويولّد غالبًا جدول قفز سريعًا، لكنه لا يقبل `std::string`، وسقوط التنفيذ من حالة إلى التالية بلا `break` سلوك تاريخي خطير يجب أن يكون مقصودًا وموثقًا بـ`[[fallthrough]]` أو لا يكون.",
      "الحلقات ثلاث عائلات بقرار واضح: `for` التقليدية حين تحتاج العداد نفسه أو خطوات غير منتظمة، و`while` حين شرط الاستمرار هو المعنى ولا عداد معروف، و**`range-for`** الحديثة حين تتجول في كل عناصر حاوية: `for (const auto& item : items)` بلا حدود يدوية ولا خطر تجاوز ولا خطأ واحد زائد (`Off-by-One`) الشهير. صياغة عنصر الحلقة قرار كلفة: بالقيمة تنسخ كل عنصر، وبالمرجع تعدّل الأصل، وبالمرجع الثابت تقرأ بلا نسخ ولا تعديل، وهو الافتراضي الصحيح للقراءة. و`break` و`continue` أداتا تحكم مشروعتان حين توضحان المنطق، لا بديلان عن شرط حلقة مفهوم. وحين تحتاج العداد مع العنصر معًا في `C++20` توجد طرق نظيفة سنلمحها، لكن القاعدة تبدأ بسيطة: لا مؤشر حدود يدوي إن لم تحتجه فعلًا.",
      "الدالة في `C++` عقد توقيع: اسم ونوع إرجاع وأنواع وسائط، والمترجم يطابق الاستدعاء بالعقد وقت الترجمة. **القيم الافتراضية** تسمح بوسائط اختيارية أخيرة بقيم معقولة موثقة في الإعلان، و**التحميل الزائد** (`Overloading`) يسمح بالاسم نفسه لمعانٍ متقاربة بأنواع مختلفة، يختار المترجم بينها بأنواع الوسائط؛ قوته في واجهات طبيعية كطباعة أنواع متعددة، وخطره في غموض الاستدعاءات والتحويلات الضمنية، فلا تحمّل إلا معنى واحدًا متماسكًا. وقرار **التمرير** هو قلب تصميم الواجهة: صغير رخيص النسخ بالقيمة، وكبير للقراءة بمرجع ثابت، ومعدَّل عند المستدعي بمرجع، ومالك منقول بالقيمة ثم نقل لاحقًا. توقيع الدالة بهذا يقرأ كوثيقة: من يملك، ومن يعدّل، ومن يقرأ فقط.",
      "**الاستدعاء الذاتي** دالة تستدعي نفسها على مسألة أصغر حتى حالة أساس (`Base Case`) تتوقف عندها، وهو التعبير الطبيعي عن الأشجار والتقسيم والتراجع (`Backtracking`). لكن كل استدعاء يدفع إطارًا على مكدّس الاستدعاءات، فعمق بلا حد — قائمة مرتبطة من مليون عقدة، أو حالة أساس مفقودة، أو تقدم لا يقترب منها — يعني فيض مكدّس (`Stack Overflow`) وانهيارًا فوريًا لا استثناءً مهذبًا. القاعدة المهنية: استدعاء ذاتي حين البنية شجرية والعمق محدود ومعروف تقريبًا، وحلقة صريحة حين العمق خطي كبير أو غير مضمون، ومكدّس يدوي صريح حين تحتاج منطق التراجع بعمق ضخم. ولاحظ أن تحسين الاستدعاء الذيلي (`Tail Call`) غير مضمون في معيار `C++`، فلا تبنِ سلامة برنامجك على أمل أن يحذف المترجم الإطارات عنك.",
    ],
    explanationEn: [
      "Branching in C++ is type-strict: an if condition is a logical value or convertible to one, and assignment inside a condition is a classic bug strict flags warn about because one = instead of == mutates the variable and tests its result. The modern addition is the **init statement** (if (auto it = map.find(k); it != map.end())): you define a variable living only inside the branch with both arms, so a temporary name never leaks into the rest of the function or gets used after its validity ends. This scope confinement is a recurring C++ philosophy: the narrowest possible scope for every name. switch chooses among integer or enum values constant at compile time and often generates a fast jump table, but it does not accept std::string, and execution falling through from one case to the next without break is a dangerous historical behavior that must be intended and documented with [[fallthrough]] or not happen.",
      "Loops are three families with a clear decision: classic for when you need the counter itself or irregular steps, while when the continuation condition is the meaning and no counter is known, and the modern **range-for** when roaming all elements of a container: for (const auto& item : items) with no manual bounds, no overrun risk, and no famous off-by-one error. The loop element's form is a cost decision: by value copies each element, by reference mutates the original, by const reference reads with no copy and no mutation, which is the correct reading default. break and continue are legitimate control tools when they clarify logic, not substitutes for an understandable loop condition. When you need counter and element together, C++20 offers clean ways we will glimpse, but the rule starts simple: no manual index if you do not truly need it.",
      "A function in C++ is a signature contract: name, return type, and parameter types, and the compiler matches calls against the contract at compile time. **Default arguments** allow trailing optional parameters with reasonable documented values in the declaration, and **overloading** allows the same name for related meanings with different types, the compiler choosing by argument types; its power is natural interfaces like printing many types, its danger is call ambiguity and implicit conversions, so overload only one coherent meaning. The **passing decision** is the heart of interface design: small cheap-to-copy by value, large for reading by const reference, mutated at the caller by reference, owned-and-moved by value then move later. The function signature thus reads as documentation: who owns, who mutates, who only reads.",
      "**Recursion** is a function calling itself on a smaller problem until a حالة أساس stops it, and it is the natural expression of trees, divide-and-conquer, and backtracking. But every call pushes a frame on the call stack, so unbounded depth—a linked list of a million nodes, a missing حالة أساس, or progress never approaching it—means stack overflow and immediate collapse, not a polite exception. The professional rule: recursion when the structure is tree-like and depth is limited and roughly known, an explicit loop when depth is large and linear or unguaranteed, and an explicit manual stack when you need backtracking logic at huge depth. Note that tail-call optimization is not guaranteed by the C++ standard, so never build your program's safety on hoping the compiler deletes frames for you.",
    ],
    sections: [
      {
        title: {
          ar: "تفرّع محصور العمر و`switch` على تعداد آمن",
          en: "Scope-confined branching and switch over a safe enum",
        },
        paragraphs: {
          ar: [
            "تهيئة الشرط تحل مشكلتين معًا: متغير مؤقت لا يلوث بقية الدالة، وقيمة تُفحص وتُستخدم في النطاق نفسه الذي تصلح فيه. النمط الأشهر بحث في خريطة أو فحص نتيجة قد تفشل، وستراه في كل شيفرة حديثة. وحين تتعدد الحالات المنفصلة على قيمة تعداد، `switch` أوضح من سلسلة `if` طويلة وأسرع غالبًا بجدول قفز، والمترجم يحذّر إن نسيت حالة تعداد بلا `default` يخفيها، وهي حماية تصميمية: أضف قيمة تعداد جديدة فينبّهك كل `switch` ناقص. لهذا التعدادات المحدودة النطاق (`enum class`) مع `switch` ثنائي مهني أساسي.",
            "انتبه لقواعد `switch` الصارمة: الحالات ثوابت ترجمة صحيحة أو تعدادية، وكل حالة تحتاج `break` أو إرجاعًا وإلا سقط التنفيذ للتالية، والسقوط المقصود يُوثَّق بـ`[[fallthrough]];` ليسكت التحذير بوعي لا بإهمال. وحالة `default` قرار: إما معالجة حقيقية لقيم غير متوقعة، أو حذفها مع تعداد مغلق ليحذّرك المترجم عند نقص حالة. أما مقارنة سلاسل نصية متعددة فليست عمل `switch`؛ استخدم خريطة بحث أو سلسلة شروط واضحة، ولا تحاول حيل بصمات نصية هشة.",
          ],
          en: [
            "The init statement solves two problems together: a temporary variable does not pollute the rest of the function, and a value is checked and used in the very scope where it is valid. The most famous pattern is searching a map or checking a possibly failing result, and you will see it in all modern code. When discrete cases multiply over an enum value, switch is clearer than a long if chain and often faster via a jump table, and the compiler warns if you forget an enum case with no default hiding it, which is design protection: add a new enum value and every incomplete switch alerts you. That is why scoped enums (enum class) with switch are a core professional pair.",
            "Mind switch's strict rules: cases are compile-time integer or enum constants, each case needs break or return or execution falls into the next, and intended fallthrough is documented with [[fallthrough]]; to silence the warning consciously, not negligently. The default case is a decision: either real handling of unexpected values, or omitting it with a closed enum so the compiler warns on a missing case. Comparing multiple strings is not switch's job; use a lookup map or a clear condition chain, and do not attempt fragile string-hash tricks.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <map>
#include <string>

enum class Level { Beginner, Intermediate, Advanced };

std::string label(Level level) {
    switch (level) {
        case Level::Beginner: return "beginner";
        case Level::Intermediate: return "intermediate";
        case Level::Advanced: return "advanced";
    }
    return "unknown";  // غير قابل للوصول لتعداد صالح ويهدئ مترجمًا
}

int main() {
    std::map<std::string, int> scores{{"Sara", 95}, {"Omar", 72}};
    if (auto it = scores.find("Sara"); it != scores.end()) {
        std::cout << "Sara score: " << it->second << '\\n';
    } else {
        std::cout << "Sara not found\\n";
    }  // يموت هنا: أضيق نطاق

    Level level = Level::Intermediate;
    std::cout << "level: " << label(level) << '\\n';
}`,
          explanation: {
            ar: "تهيئة شرط تحصر مكرر البحث في فرعه، و`switch` على `enum class` بإرجاع لكل حالة فلا سقوط ولا حالة منسية بلا تحذير مترجم.",
            en: "An init statement confines the search iterator to its branch, and switch over enum class returns per case so no fallthrough and no forgotten case without a compiler warning.",
          },
          expectedOutput: `Sara score: 95
level: intermediate`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: احذف `default` مع تعداد مغلق لتكسب تحذير النقص",
            en: "Tip: omit default with a closed enum to gain missing-case warnings",
          },
          body: {
            ar: "وجود `default` يخفي حالة تعداد جديدة نسيتها، وحذفه يجعل `-Wall` ينبّهك عند كل `switch` ناقص. أبقِ `default` فقط حين القيم غير المتوقعة ممكنة فعلًا وتحتاج معالجة حقيقية.",
            en: "A default hides a new enum case you forgot, while omitting it makes -Wall alert you at every incomplete switch. Keep default only when unexpected values are truly possible and need real handling.",
          },
        },
      },
      {
        title: {
          ar: "الحلقات وقرار التمرير: جدول واحد يحكم التوقيعات والتجوال",
          en: "Loops and the passing decision: one table governing signatures and iteration",
        },
        paragraphs: {
          ar: [
            "تجوال الحاوية الافتراضي `for (const auto& item : items)`: مرجع ثابت يلغي نسخ كل عنصر ويمنع تعديله عرضًا، فإذا أردت التعديل اكتب `auto&` صراحة فيرى القارئ نيتك، وإذا أردت نسخة مستقلة لكل عنصر اكتب القيمة وادفع كلفتها بوعي. الحلقة التقليدية بمؤشر حدود تبقى للأدوات التي تحتاج الموضع نفسه أو تجوالًا عكسيًا أو خطوات خاصة، و`while` لشرط استمرار لا عداد له كقراءة حتى نهاية دخل. اختيار الحلقة بهذا إعلان نية: من يقرأ `range-for` يعرف أن كل عنصر سيُزار مرة بلا قفزات حدودية مخفية.",
            "وقرار التمرير في الدوال هو القرار نفسه بثوب آخر: الحجم والتعديل والملكية. الصغير الرخيص — عدد، علم، تعداد — بالقيمة أبسط وأسرع غالبًا. الكبير للقراءة — سلسلة، حاوية، كائن مركب — بمرجع ثابت. المعدَّل عند المستدعي بمرجع صريح الاسم في التوقيع. والمالك الذي ستحتفظ به الدالة يأتي بالقيمة ثم يُنقل لمخزنه، وهو نمط سنعمقه مع دلالات النقل. الجدول التالي مرجعك الدائم، وكل توقيع تخالفه يحتاج تبريرًا مكتوبًا في مراجعة الشيفرة.",
          ],
          en: [
            "The default container traversal is for (const auto& item : items): a const reference eliminating each element's copy and preventing accidental mutation; if you want mutation write auto& explicitly so the reader sees your intent, and if you want an independent copy per element write the value and pay its cost consciously. The classic index loop remains for tools needing the position itself, reverse traversal, or special steps, and while for a continuation condition with no counter, like reading until input ends. Loop choice is thus an intent declaration: whoever reads range-for knows every element will be visited once with no hidden index jumps.",
            "The function passing decision is the same decision in other clothing: size, mutation, and ownership. Small and cheap—a number, a flag, an enum—by value is simplest and often fastest. Large for reading—a string, a container, a composite object—by const reference. Mutated at the caller by an explicit reference named in the signature. And an قيمة مملوكة the function will keep arrives by value then moves into storage, a pattern we deepen with move semantics. The table below is your permanent reference, and every signature violating it needs a written justification in code review.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>
#include <vector>

double average(const std::vector<int>& values) {  // كبير وللقراءة فقط
    long long sum = 0;
    for (int v : values) sum += v;  // int صغير: نسخة قيمة جيدة
    return values.empty() ? 0.0
                          : static_cast<double>(sum) / values.size();
}

void addBonus(std::vector<int>& values, int bonus) {  // يعدّل مستدعيًا
    for (int& v : values) v += bonus;  // مرجع: يحرر أصليات
}

int main() {
    std::vector<int> scores{70, 80, 90};
    std::cout << "average: " << average(scores) << '\\n';
    addBonus(scores, 5);
    for (const int& s : scores) std::cout << s << ' ';
    std::cout << '\\n';
}`,
          explanation: {
            ar: "مرجع ثابت للقراءة الكبيرة، ومرجع للتعديل، وقيمة للصغير، وتجوال بمرجع ثابت أو مرجع بحسب النية؛ التوقيعات والحلقات تعلن عقودها بنفسها.",
            en: "Const reference for large reading, reference for mutation, value for the small, and iteration by const reference or reference according to intent; signatures and loops declare their own contracts.",
          },
          expectedOutput: `average: 80
75 85 95 `,
        },
        table: {
          title: {
            ar: "جدول قرار: كيف تمرر وكيف تتجول؟",
            en: "Decision table: how do you pass and how do you iterate?",
          },
          headers: {
            ar: ["الموقف", "الصياغة", "الكلفة والعقد", "مثال"],
            en: ["Situation", "Form", "Cost and contract", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "صغير رخيص النسخ",
                "قيمة `T`",
                "نسخة تافهة، استقلال كامل",
                "`int`, `bool`, `enum class`",
              ],
              cellsEn: [
                "Small, cheap to copy",
                "Value T",
                "Trivial copy, full independence",
                "int, bool, enum class",
              ],
            },
            {
              cellsAr: [
                "كبير للقراءة فقط",
                "مرجع ثابت `const T&`",
                "بلا نسخ، وعد بعدم التعديل",
                "`const std::string&`, `const std::vector<int>&`",
              ],
              cellsEn: [
                "Large, read-only",
                "Const reference const T&",
                "No copy, promise of no mutation",
                "const std::string&, const std::vector<int>&",
              ],
            },
            {
              cellsAr: [
                "تعديل عند المستدعي",
                "مرجع `T&`",
                "بلا نسخ، تعديل مرئي في التوقيع",
                "دالة تبادل أو زيادة أو تعبئة نتيجة",
              ],
              cellsEn: [
                "Mutate at the caller",
                "Reference T&",
                "No copy, mutation visible in signature",
                "Swap, increment, or fill-result function",
              ],
            },
            {
              cellsAr: [
                "تجوال قراءة في حاوية",
                "`for (const auto& x : c)`",
                "بلا نسخ عناصر، بلا تعديل عرضي",
                "طباعة أو جمع أو بحث",
              ],
              cellsEn: [
                "Read-traverse a container",
                "for (const auto& x : c)",
                "No element copies, no accidental mutation",
                "Printing, summing, or searching",
              ],
            },
            {
              cellsAr: [
                "تجوال تعديل في حاوية",
                "`for (auto& x : c)`",
                "تعديل الأصول صراحة",
                "إضافة مكافأة أو تطبيع قيم",
              ],
              cellsEn: [
                "Mutate-traverse a container",
                "for (auto& x : c)",
                "Explicitly mutates originals",
                "Adding a bonus or normalizing values",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: `for (auto x : container)` نسخ صامت لكل عنصر",
            en: "Warning: for (auto x : container) silently copies every element",
          },
          body: {
            ar: "غياب `&` يعني نسخ كل عنصر في كل دورة، كارثة أداء مع سلاسل أو كائنات ضخمة، وتعديل النسخة لا يلمس الأصل فيخدع المنطق. اكتب `const auto&` افتراضيًا و`auto&` للتعديل، والقيمة فقط بقصد موثق.",
            en: "A missing & means copying every element each iteration, a performance disaster with strings or huge objects, and mutating the copy never touches the original, deceiving logic. Write const auto& by default and auto& for mutation, value only with documented intent.",
          },
        },
      },
      {
        title: {
          ar: "التحميل الزائد والقيم الافتراضية والاستدعاء الذاتي بحدوده",
          en: "Overloading, default arguments, and recursion with its limits",
        },
        paragraphs: {
          ar: [
            "التحميل الزائد الجيد واجهة طبيعية: `print(int)` و`print(const std::string&)` معنى واحد بأنواع مختلفة يختار المترجم بينها يقينًا. التحميل السيئ أسماء واحدة لمعانٍ متباعدة أو وسائط تتحول ضمنيًا بين النسخ فيغموض الاستدعاء أو يختار نسخة لم تقصدها. والقيم الافتراضية تختصر الاستدعاءات الشائعة — دالة رسم بعرض افتراضي معقول — لكنها جزء من الإعلان في الترويسة، وتغييرها يعيد ترجمة المستدعين، وإفراطها يخفي سلوكًا. القاعدة: حمّل لمعنى متماسك واحد، وافترض قيمًا بديهية موثقة قليلة، وفضّل اسمًا مختلفًا صريحًا حين يختلف المعنى فعلًا.",
            "والاستدعاء الذاتي يحتاج ثلاثة أركان لا تفاوض عليها: حالة أساس تتوقف، وتقدم مضمون نحوها في كل استدعاء، وعمق أقصى مقدر لا يفيض المكدّس. مضروب عدد صغير أو بحث شجري متوازن أمثلة آمنة، أما تجوال قائمة خطية بمليون عنصر استدعاءً ذاتيًا ففيض مؤجل. وحين العمق خطي وكبير اكتب حلقة، وحين منطق التراجع عميق استخدم مكدّسًا صريحًا في حاوية. ولا تعتمد على تحسين الاستدعاء الذيلي لأنه غير مضمون معياريًا في `C++`؛ سلامة العمق مسؤولية تصميمك لا أملك في المترجم.",
          ],
          en: [
            "Good overloading is a natural interface: print(int) and print(const std::string&) are one meaning with different types the compiler chooses between with certainty. Bad overloading is one name for distant meanings, or parameters implicitly converting between versions so calls become ambiguous or pick a version you did not intend. Default arguments shorten common calls—a drawing function with a reasonable default width—but they are part of the header declaration, changing them recompiles callers, and excess hides behavior. The rule: overload for one coherent meaning, default few obvious documented values, and prefer a different explicit name when meaning truly differs.",
            "Recursion needs three non-negotiable pillars: a حالة أساس that stops, guaranteed progress toward it in every call, and an estimated maximum depth that does not overflow the stack. Factorial of a small number or balanced tree search are safe examples, while traversing a million-element linear list recursively is postponed overflow. When depth is linear and large write a loop, and when backtracking logic is deep use an explicit stack in a container. Never rely on tail-call optimization because it is not standard-guaranteed in C++; depth safety is your design's responsibility, not your hope in the compiler.",
          ],
        },
        code: {
          language: "cpp",
          snippet: `#include <iostream>
#include <string>

void print(int value) { std::cout << "int: " << value << '\\n'; }
void print(const std::string& value) {
    std::cout << "text: " << value << '\\n';
}

std::string banner(const std::string& title, int width = 20) {
    return "[" + title + "] width=" + std::to_string(width);
}

long long factorial(int n) {
    if (n <= 1) return 1;              // حالة أساس
    return n * factorial(n - 1);       // تقدم نحو أساس
}

int main() {
    print(42);
    print(std::string{"sanad"});
    std::cout << banner("C++") << '\\n';
    std::cout << banner("C++", 40) << '\\n';
    std::cout << "5! = " << factorial(5) << '\\n';
    // factorial(100000) سيفيض مكدس نداء: استخدم حلقة.
}`,
          explanation: {
            ar: "تحميل لمعنى طباعة واحد بأنواع مختلفة، وقيمة افتراضية موثقة، واستدعاء ذاتي بحالة أساس وتقدم، مع تحذير صريح من عمق يفيض المكدّس.",
            en: "Overloading for one printing meaning with different types, a documented default value, and recursion with حالة أساس and progress, with an explicit warning about stack-overflowing depth.",
          },
          expectedOutput: `int: 42
text: sanad
[C++] width=20
[C++] width=40
5! = 120`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: لا تحسين استدعاء ذيلي مضمون في `C++`",
            en: "Warning: no guaranteed tail-call optimization in C++",
          },
          body: {
            ar: "قد يحذف مترجم إطارات استدعاء ذيلي في بناء وآخر لا، والمعيار لا يعدك. إن كان العمق قد يكبر خطيًا فالحلقة هي الضمان، لا صياغة الاستدعاء الذاتي الأنيقة.",
            en: "One compiler may delete tail-call frames in a build and another may not, and the standard does not promise you. If depth may grow linearly, the loop is the guarantee, not elegant recursive phrasing.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فخ: سقوط `switch` الصامت بين الحالات",
          en: "Pitfall: silent switch fallthrough between cases",
        },
        body: {
          ar: "نسيان `break` ينفّذ الحالة التالية أيضًا بلا أي خطأ ترجمة، فيتضاعف أثر أو تتلوث نتيجة. اختم كل حالة بـ`break` أو إرجاع، ووثّق السقوط المقصود بـ`[[fallthrough]];` وفعّل تحذيراته.",
          en: "Forgetting break also executes the next case with no compile error, doubling an effect or polluting a result. End every case with break or return, document intended fallthrough with [[fallthrough]];, and enable its warnings.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فخ: نسخ خفي في التمرير والتجوال",
          en: "Pitfall: hidden copies in passing and iterating",
        },
        body: {
          ar: "تمرير حاوية ضخمة بالقيمة أو تجوالها بـ`auto` بلا `&` ينسخ كل شيء صامتًا فينهار الأداء وتضيع التعديلات. راجع كل توقيع وحلقة: كبير للقراءة `const&`، وتعديل `&`، وقيمة للصغير أو المقصود فقط.",
          en: "Passing a huge container by value or iterating it with auto and no & copies everything silently, collapsing performance and losing mutations. Review every signature and loop: large read-only const&, mutation &, value only for the small or deliberate.",
        },
      },
      {
        kind: "security",
        title: {
          ar: "فخ أمني: استدعاء ذاتي بعمق يتحكم فيه المهاجم",
          en: "Security pitfall: recursion with attacker-controlled depth",
        },
        body: {
          ar: "تحليل بنية متداخلة من إدخال خارجي باستدعاء ذاتي بلا حد عمق يعني فيض مكدّس وانهيار خدمة بمدخل مصمم. حدّد عمقًا أقصى وافحصه، أو حوّل لحلقة بمكدّس صريح محدود، خاصة في المحللات والشبكات.",
          en: "Parsing a nested structure from external input with unbounded recursion means stack overflow and service collapse from crafted input. Set and check a maximum depth, or convert to a loop with a bounded explicit stack, especially in parsers and networking.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مصنّف درجات بتفرّع وحلقات نظيفة",
          en: "Exercise 1: a grade classifier with clean branching and loops",
        },
        prompt: {
          ar: "اكتب دالة تصنف درجة إلى تقدير نصي بتفرّع واضح، ودالة تحسب متوسط حاوية درجات وعدد الناجحين بتجوال مرجع ثابت، واطبع تقريرًا، مع معالجة حاوية فارغة دون قسمة على صفر.",
          en: "Write a function classifying a score into a textual grade with clear branching, and a function computing a score container's average and pass count with const-reference iteration, printing a report and handling an empty container without division by zero.",
        },
        requirements: {
          ar: [
            "التصنيف حدوده موثقة ومتسقة، ودرجة خارج 0–100 تُرفض أو تُصنف خطأ صريحًا لا تقديرًا صامتًا.",
            "التجوال `const auto&` أو `int` صغير بوعي، والمجموع نوع واسع، والفارغ يُعالج قبل القسمة.",
            "لا نسخ حاوية في أي توقيع؛ القراءة بمرجع ثابت في كل مكان.",
          ],
          en: [
            "Classification bounds documented and consistent, and a score outside 0-100 rejected or explicitly classified as error, not silently graded.",
            "Iteration by const auto& or conscious small int, sum in a wide type, and emptiness handled before division.",
            "No container copy in any signature; reading by const reference everywhere.",
          ],
        },
        hint: {
          ar: "افحص الفراغ أولًا وأعد قيمة متفقًا عليها أو اطبع تقرير فارغ؛ القسمة على صفر صحيح انهيار، وعلى فاصلة قيمة لا نهائية تخدع.",
          en: "Check emptiness first and return an agreed value or print an empty report; integer division by zero crashes, floating gives a deceiving infinity.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>
#include <string>
#include <vector>

std::string grade(int score) {
    if (score < 0 || score > 100) return "invalid";
    if (score >= 90) return "excellent";
    if (score >= 75) return "very good";
    if (score >= 60) return "pass";
    return "fail";
}

void report(const std::vector<int>& scores) {
    if (scores.empty()) {
        std::cout << "no scores\\n";
        return;
    }
    long long sum = 0;
    int passed = 0;
    for (int s : scores) {
        sum += s;
        if (s >= 60) ++passed;
        std::cout << s << " -> " << grade(s) << '\\n';
    }
    double avg = static_cast<double>(sum) / scores.size();
    std::cout << "average=" << avg << " passed=" << passed << '\\n';
}

int main() {
    report({95, 72, 58, 88});
    report({});
}`,
          explanation: {
            ar: "حدود تصنيف صريحة ورفض خارج النطاق، وتجوال بلا نسخ حاوية، ومعالجة فراغ قبل القسمة؛ منطق تقرير مهني مصغر كامل العقود.",
            en: "Explicit classification bounds with out-of-range rejection, iteration without container copy, and emptiness handled before division; miniature professional report logic with complete contracts.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فيبوناتشي بالاستدعاء الذاتي والحلقة معًا",
          en: "Exercise 2: Fibonacci by recursion and by loop together",
        },
        prompt: {
          ar: "نفّذ فيبوناتشي باستدعاء ذاتي ساذج لمدخل صغير، وبنسخة حلقة لمدخل أكبر، وقارن النتائج والزمن تقريبيًا، واشرح لماذا النسخة الساذجة تنفجر زمنيًا ومتى يهدد العمق المكدّس.",
          en: "Implement Fibonacci with naive recursion for a small input and a loop version for a larger input, compare results and approximate time, and explain why the naive version explodes in time and when depth threatens the stack.",
        },
        requirements: {
          ar: [
            "النسخة الذاتية بحالتي أساس واضحتين وتقدم مضمون، وتُستدعى لمدخل صغير فقط موثق الحد.",
            "نسخة الحلقة بنوع واسع `long long` وحد مدخل يمنع فيض النتيجة أو يوثقه.",
            "شرح مكتوب: انفجار الاستدعاءات المتكررة زمنيًا، وعمق المكدّس خطي في المدخل رغم انفجار العدد الكلي.",
          ],
          en: [
            "The recursive version with two clear حالة أساسs and guaranteed progress, called only for a small documented-limit input.",
            "The loop version with wide long long type and an input limit preventing or documenting result overflow.",
            "A written explanation: repeated calls explode in time, while stack depth is linear in input despite the total call count exploding.",
          ],
        },
        hint: {
          ar: "عمق أطول سلسلة استدعاءات هو المدخل نفسه، لكن العدد الكلي للاستدعاءات أسي؛ فرّق بين العمق والعدد في شرحك.",
          en: "The longest call chain's depth is the input itself, but total call count is exponential; distinguish depth from count in your explanation.",
        },
        solution: {
          language: "cpp",
          code: `#include <iostream>

long long fibRecursive(int n) {
    if (n <= 1) return n;  // two حالة أساسs: 0 and 1
    return fibRecursive(n - 1) + fibRecursive(n - 2);
}

long long fibLoop(int n) {
    long long a = 0;
    long long b = 1;
    for (int i = 0; i < n; ++i) {
        long long next = a + b;
        a = b;
        b = next;
    }
    return a;
}

int main() {
    std::cout << "recursive fib(20)=" << fibRecursive(20) << '\\n';
    std::cout << "loop      fib(50)=" << fibLoop(50) << '\\n';
    // تكرار ذاتي ساذج يعيد حساب مسائل فرعية أسيًا (زمن)،
    // بينما عمق مكدسه الأقصى n إطارات فقط. الحلقة O(n)
    // زمنًا ومكدس O(1). وخارج fib(92) يفيض long long.
}`,
          explanation: {
            ar: "النتيجة واحدة والكلفة مختلفة جذريًا: ذاتي ساذج أسي الزمن خطي العمق، وحلقة خطية الزمن ثابتة المكدّس؛ اختيار الأداة قرار تعقيد وعمق معًا.",
            en: "Same result, radically different cost: naive recursion is exponential time and linear depth, the loop is linear time and constant stack; tool choice is a complexity and depth decision together.",
          },
        },
      },
    ],
    takeawaysAr: [
      "احصر عمر كل اسم بأضيق نطاق: تهيئة الشرط للمؤقتات، و`switch` على تعداد مغلق بلا سقوط صامت.",
      "تجوال الحاوية افتراضيًا `for (const auto& x : c)`، والتعديل بـ`auto&` صراحة، والقيمة نسخ مقصود فقط.",
      "قرار التمرير عقد واجهة: صغير بالقيمة، وكبير قراءة بمرجع ثابت، ومعدَّل بمرجع، ومالك بالقيمة ثم نقل.",
      "التحميل الزائد لمعنى متماسك واحد والقيم الافتراضية قليلة موثقة، وإلا فاسم مختلف أصرح.",
      "الاستدعاء الذاتي يحتاج أساسًا وتقدمًا وعمقًا مقدرًا؛ العمق الخطي الكبير أو غير المضمون مكانه حلقة لا مكدّس استدعاءات.",
    ],
    takeawaysEn: [
      "Confine every name to the narrowest scope: init statements for temporaries, switch over a closed enum with no silent fallthrough.",
      "Default container traversal is for (const auto& x : c), mutation by explicit auto&, and value only as a deliberate copy.",
      "The passing decision is an interface contract: small by value, large read-only by const reference, mutated by reference, owned by value then move.",
      "Overloading for one coherent meaning and few documented defaults; otherwise a different name is clearer.",
      "Recursion needs a حالة أساس, progress, and estimated depth; large or unguaranteed linear depth belongs in a loop, not the call stack.",
    ],
    glossary: [
      {
        term: "Init Statement",
        definition: {
          ar: "تهيئة داخل `if` أو `switch` تعرّف متغيرًا يعيش فقط داخل التفرّع، فتحصر عمره وتمنع تسربه لبقية الدالة.",
          en: "An initializer inside if or switch defining a variable living only inside the branch, confining its lifetime and preventing leakage into the rest of the function.",
        },
      },
      {
        term: "Fallthrough",
        definition: {
          ar: "سقوط تنفيذ `switch` من حالة إلى التالية لغياب `break`؛ مقصودًا يُوثَّق بـ`[[fallthrough]]` وإلا فهو خطأ صامت شائع.",
          en: "Switch execution falling from one case into the next for lack of break; when intended it is documented with [[fallthrough]], otherwise a common silent bug.",
        },
      },
      {
        term: "Range-For",
        definition: {
          ar: "حلقة تجوال كل عناصر حاوية بلا مؤشر حدود يدوي، وصياغة عنصرها قيمة أو مرجع أو مرجع ثابت قرار كلفة وتعديل.",
          en: "A loop traversing all container elements with no manual index; its element form—value, reference, or const reference—is a cost and mutation decision.",
        },
      },
      {
        term: "Overloading / Default Arguments",
        definition: {
          ar: "التحميل الزائد اسم واحد لمعنى متقارب بأنواع مختلفة يختار المترجم بينها، والقيم الافتراضية وسائط أخيرة اختيارية موثقة في الإعلان.",
          en: "Overloading is one name for a related meaning with different types chosen by the compiler; default arguments are trailing optional parameters documented in the declaration.",
        },
      },
      {
        term: "Recursion / Stack Depth",
        definition: {
          ar: "الاستدعاء الذاتي حل مسألة أصغر حتى حالة أساس، وكل استدعاء إطار مكدّس؛ عمق مفرط يعني فيض مكدّس وانهيارًا فوريًا.",
          en: "Recursion solves a smaller problem until a حالة أساس, each call a stack frame; excessive depth means stack overflow and immediate collapse.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `// cpp-control-flow-functions-demo.js
// يحاكي كلفة نسخ range-for وسقوط switch وعمق تكرار ذاتي.

// صيغة عنصر range-for تقرر نسخًا مقابل تعديل.
const scores = [70, 80, 90];
const byValue = scores.map(function (s) { return s + 5; });
console.log("by-value copies changed:", byValue.join(" "));
console.log("originals untouched:   ", scores.join(" "));
for (let i = 0; i < scores.length; i++) scores[i] += 5;
console.log("by-reference mutated:  ", scores.join(" "));

// سقوط switch: غياب break ينفذ حالة تالية أيضًا.
function labelWithFallthrough(level) {
  let out = "";
  switch (level) {
    case "beginner": out += "beginner ";
    case "intermediate": out += "intermediate ";
    default: out += "done";
  }
  return out;
}
console.log("fallthrough result:", labelWithFallthrough("beginner"));

// قرار تمرير بحسب حجم وتعديل.
function passingForm(size, mutates) {
  if (mutates) return "T& (reference)";
  if (size === "large") return "const T& (const reference)";
  return "T (value)";
}
console.log("int flag      ->", passingForm("small", false));
console.log("big string    ->", passingForm("large", false));
console.log("fill result   ->", passingForm("large", true));

// عمق تكرار ذاتي مقابل حلقة: عمق ينمو مع n ومكدس حلقة ثابت.
function fibLoop(n) {
  let a = 0;
  let b = 1;
  for (let i = 0; i < n; i++) {
    const next = a + b;
    a = b;
    b = next;
  }
  return a;
}
console.log("fibLoop(50) =", fibLoop(50), "| loop stack depth: constant");
console.log("naive recursion depth = n frames; huge n overflows stack");`,
    quiz: [
      {
        questionAr:
          "حلقة `for (auto name : names)` تعدّل `name` داخلها لكن عناصر `names` الأصلية لا تتغير، والأداء بطيء مع سلاسل طويلة. ما التشخيص والإصلاح؟",
        questionEn:
          "A loop for (auto name : names) mutates name inside but the original names elements never change, and performance is slow with long strings. What is the diagnosis and fix?",
        optionsAr: [
          "`auto` لا يعمل مع السلاسل ويجب حذفه",
          "الحاوية تحتاج فرزًا قبل التجوال",
          "المشكلة في `names` نفسها ويجب إعادة إنشائها",
          "غياب `&` ينسخ كل عنصر؛ اكتب `auto&` للتعديل أو `const auto&` للقراءة",
        ],
        optionsEn: [
          "auto does not work with strings and must be removed",
          "The container needs sorting before traversal",
          "The problem is names itself and it must be recreated",
          "The missing & copies every element; write auto& for mutation or const auto& for reading",
        ],
        answer: 3,
        explanationAr:
          "عنصر الحلقة بالقيمة نسخة مستقلة: تعديلها لا يلمس الأصل ونسخها يكلف؛ المرجع أو المرجع الثابت هو الصياغة الصحيحة بحسب النية.",
        explanationEn:
          "A by-value loop element is an independent copy: mutating it never touches the original and copying it costs; reference or const reference is the correct form by intent.",
      },
      {
        questionAr:
          "دالة تستقبل `std::vector<int>` ضخمًا للقراءة وحساب متوسط فقط، وتوقيعها الحالي بالقيمة. ما الحكم المهني؟",
        questionEn:
          "A function receives a huge std::vector<int> only to read and compute an average, and its current signature is by value. What is the professional verdict?",
        optionsAr: [
          "نسخ خفي مكلف بلا مبرر؛ غيّرها إلى `const std::vector<int>&`",
          "صحيح؛ القيمة أأمن دائمًا مهما كبر الحجم",
          "غيّرها إلى مؤشر خام مالك مع حذف يدوي",
          "غيّرها إلى مرجع قابل للتعديل ولو لم تعدّل",
        ],
        optionsEn: [
          "An unjustified expensive hidden copy; change it to const std::vector<int>&",
          "Correct; value is always safer however large",
          "Change it to an owning raw pointer with manual delete",
          "Change it to a mutable reference even though you do not mutate",
        ],
        answer: 0,
        explanationAr:
          "كبير للقراءة بمرجع ثابت هو عقد التمرير الافتراضي: بلا نسخ وبلا تعديل وبلا عدم، والقيمة هنا كلفة صامتة بلا مقابل.",
        explanationEn:
          "Large read-only by const reference is the default passing contract: no copy, no mutation, no null, and value here is silent cost with no return.",
      },
      {
        questionAr:
          "حالة `switch` تنفّذ عملها ثم عمل الحالة التالية أيضًا دون قصد، بلا أي خطأ ترجمة. ما السبب والعلاج والتوثيق عند القصد؟",
        questionEn:
          "A switch case executes its work then the next case's work too, unintentionally, with no compile error. What is the cause, cure, and documentation when intended?",
        optionsAr: [
          "المترجم يعيد ترتيب الحالات؛ أعد تسميتها أبجديًا",
          "سقوط لغياب `break`؛ اختم بـ`break` أو إرجاع، ووثّق القصد بـ`[[fallthrough]];`",
          "التعداد ناقص قيمة؛ أضف `default` فقط",
          "الحالات تحتاج أقواسًا معقوفة حول كل حالة دائمًا",
        ],
        optionsEn: [
          "The compiler reorders cases; rename them alphabetically",
          "Fallthrough from a missing break; end with break or return, and document intent with [[fallthrough]];",
          "The enum is missing a value; just add default",
          "Cases always need braces around each case",
        ],
        answer: 1,
        explanationAr:
          "السقوط سلوك تاريخي صامت في `switch`؛ الإنهاء الصريح هو الأصل، والسقوط المقصود يُعلن بـ`[[fallthrough]]` ليعرف القارئ والمترجم أنه قرار.",
        explanationEn:
          "Fallthrough is switch's silent historical behavior; explicit termination is the default, and intended fallthrough is declared with [[fallthrough]] so reader and compiler know it is a decision.",
      },
      {
        questionAr:
          "محلل يعالج بنية متداخلة من إدخال شبكي باستدعاء ذاتي بلا حد عمق، وينهار بمدخل مصمم عميق التداخل. ما الإصلاح المهني؟",
        questionEn:
          "A parser processes a nested structure from network input with unbounded recursion and crashes on crafted deeply nested input. What is the professional fix?",
        optionsAr: [
          "زيادة حجم مكدّس النظام والاعتماد عليه",
          "تحويل الاستدعاء لذيلي والأمل في تحسين المترجم",
          "حد عمق أقصى مفحوص أو حلقة بمكدّس صريح محدود؛ العمق الخارجي لا يُوثق به",
          "تجاهل الانهيار لأنه يحتاج مدخلًا مصممًا",
        ],
        optionsEn: [
          "Increase the system stack size and rely on it",
          "Convert to tail recursion and hope for compiler optimization",
          "A checked maximum depth or a loop with a bounded explicit stack; external depth is never trusted",
          "Ignore the crash because it needs crafted input",
        ],
        answer: 2,
        explanationAr:
          "عمق يتحكم فيه مهاجم بلا حد هو فيض مكدّس وانهيار خدمة؛ الحد المفحوص أو المكدّس الصريح المحدود هو الدفاع، وتحسين الذيلي غير مضمون معياريًا.",
        explanationEn:
          "Attacker-controlled unbounded depth is stack overflow and service collapse; a checked limit or bounded explicit stack is the defense, and tail optimization is not standard-guaranteed.",
      },
    ],
  },
];
