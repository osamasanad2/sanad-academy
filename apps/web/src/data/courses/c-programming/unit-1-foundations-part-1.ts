import type { CourseLesson } from "@/data/course-types";

export const cUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "c-what-is-programming-and-c",
    titleAr: "ما البرمجة وما لغة C؟ البداية من الصفر المطلق",
    titleEn: "What is programming and what is C? Starting from absolute zero",
    summaryAr:
      "أول درس في الكورس ويفترض صفر خلفية: ما البرمجة أصلًا، وكيف ينفّذ الحاسوب التعليمات، وما لغة C ومن صنعها ولماذا ما زالت في قلب أنظمة التشغيل والمترجمات والأنظمة المدمجة، مع أول مثال صغير تراه يعمل قبل أي نظرية عميقة.",
    summaryEn:
      "The first lesson assumes zero background: what programming is, how a computer executes instructions, what C is, who created it, and why it still sits at the heart of operating systems, compilers, and embedded systems, with a first small example you see working before any deep theory.",
    duration: "75 دقيقة",
    source: "https://en.cppreference.com/w/c/language",
    prerequisitesAr: [
      "لا شيء إطلاقًا: هذا الدرس مصمم لمن لم يكتب سطر برمجة في حياته.",
    ],
    prerequisitesEn: [
      "Nothing at all: this lesson is designed for someone who has never written a line of code.",
    ],
    objectivesAr: [
      "تعريف البرمجة بلغة بسيطة: تعليمات دقيقة مرتبة ينفّذها الحاسوب خطوة خطوة.",
      "شرح ما لغة C ومن ابتكرها ومتى ولماذا، وأين تُستخدم اليوم.",
      "التمييز بين الشيفرة المصدرية والبرنامج التنفيذي ودور المترجم بينهما.",
      "قراءة برنامج C صغير وفهم دور كل سطر فيه فهمًا أوليًا.",
      "معرفة خريطة الكورس: من الأساسيات إلى المؤشرات والذاكرة ثم برمجة الأنظمة والمشاريع.",
    ],
    objectivesEn: [
      "Define programming in simple words: precise ordered instructions a computer executes step by step.",
      "Explain what C is, who created it, when and why, and where it is used today.",
      "Distinguish source code from the executable program and the compiler's role between them.",
      "Read a small C program and understand, at a first level, what each line does.",
      "Know the course map: from basics to pointers and memory, then systems programming and projects.",
    ],
    explanationAr: [
      "البرمجة (Programming) هي كتابة تعليمات دقيقة ومرتبة لحاسوب لا يفهم النوايا بل ينفّذ حرفيًا ما كتبت. تخيّل وصفة طبخ لروبوت: إن نسيت خطوة «أضف الماء» لن يخمّنها. الحاسوب في داخله ينفّذ تعليمات آلة (Machine Instructions) بسيطة جدًا: اجمع رقمين، انسخ قيمة من الذاكرة، قارن واقفز. كتابة هذه التعليمات مباشرة مرهقة، فاخترع البشر لغات برمجة (Programming Languages) يكتبون بها بلغة أقرب للإنسان، ثم يحوّلها برنامج خاص اسمه المترجم (Compiler) إلى تعليمات آلة يفهمها المعالج (CPU).",
      "لغة C ابتكرها دينيس ريتشي (Dennis Ritchie) في مختبرات Bell عام 1972 لبناء نظام التشغيل Unix، فصارت لغة الأنظمة الأولى: نواة Linux مكتوبة بها، ومعظم مترجمات اللغات الأخرى ومفسراتها (مثل Python وPHP) مبنية بها، وتعمل في السيارات والطائرات والأجهزة الطبية والمتحكمات الصغيرة. فلسفتها: ثقة كاملة بالمبرمج وقرب شديد من العتاد؛ لا جامع قمامة (Garbage Collector) ينظّف عنك، ولا فحوص حدود تلقائية، بل تحكم كامل في الذاكرة والأداء مقابل مسؤولية كاملة. من يفهم C يفهم كيف تعمل اللغات الأخرى من الداخل.",
      "في هذا الكورس نمشي بترتيب جامعي من الصفر: أساسيات وتثبيت وأول برنامج، ثم متغيرات وأنواع وتحكم ودوال، ثم مصفوفات وسلاسل ومؤشرات وذاكرة ديناميكية، ثم هياكل وملفات وماكرو، ثم سلوك غير معرّف وأمان ذاكرة وأدوات تصحيح وبناء، وأخيرًا برمجة أنظمة POSIX: عمليات وخيوط ومقابس شبكية، ونختم بمشاريع حقيقية: صدفة أوامر (Shell) ومخصّص ذاكرة وعميل/خادم TCP. كل مثال في الكورس مترجم ومشغَّل فعليًا بـ gcc ومخرجاته حرفية كما ستراها عندك.",
    ],
    explanationEn: [
      "Programming is writing precise, ordered instructions for a computer that does not understand intentions but executes literally what you wrote. Imagine a recipe for a robot: if you forget the 'add water' step, it will not guess it. Inside, the computer executes very simple machine instructions: add two numbers, copy a value from memory, compare and jump. Writing those directly is exhausting, so humans invented programming languages to write in a human-friendlier form, and a special program called a compiler translates them into machine instructions the CPU understands.",
      "C was created by Dennis Ritchie at Bell Labs in 1972 to build the Unix operating system, and it became the first language of systems: the Linux kernel is written in it, most other languages' compilers and interpreters (such as Python and PHP) are built with it, and it runs in cars, planes, medical devices, and tiny controllers. Its philosophy is complete trust in the programmer and closeness to the hardware: no garbage collector cleaning up for you, no automatic bounds checks, but full control over memory and performance in exchange for full responsibility. Whoever understands C understands how other languages work inside.",
      "In this course we follow a university order from zero: basics, installation, and a first program; then variables, types, control flow, and functions; then arrays, strings, pointers, and dynamic memory; then structs, files, and macros; then undefined behavior, memory safety, and debugging/build tools; and finally POSIX systems programming: processes, threads, and network sockets, ending with real projects: a shell, a memory allocator, and a TCP client/server. Every example in the course is actually compiled and run with gcc, and its output is literal, exactly as you will see it.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "قبل أي نظرية، انظر إلى برنامج C كامل وصغير. لا تحفظه الآن؛ فقط لاحظ أن فيه سطرًا يخزّن رقمًا وسطرًا يطبعه. سنشرح كل سطر بالتفصيل في درس Hello World، وهنا يكفي أن ترى الشكل العام وأن النتيجة مفهومة.",
          ],
          en: [
            "Before any theory, look at a complete small C program. Do not memorize it now; just notice a line that stores a number and a line that prints it. We will explain every line in detail in the Hello World lesson; here it is enough to see the general shape and that the result makes sense.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int age = 20;\n    printf("Age: %d\\n", age);\n    return 0;\n}\n',
          expectedOutput: "Age: 20",
          explanation: {
            ar: "(1) `#include <stdio.h>` يجلب تعريفات الإدخال والإخراج ومنها `printf`. (2) `int main(void)` بداية البرنامج، ومنها يبدأ التنفيذ دائمًا. (3) `int age = 20;` يخزّن الرقم 20 في متغير اسمه age. (4) `printf` يطبع النص ويضع قيمة age مكان `%d`. (5) `return 0;` يخبر نظام التشغيل أن البرنامج انتهى بنجاح. جرّب تغيير 20 إلى عمرك ولاحظ تغيّر النتيجة.",
            en: "(1) `#include <stdio.h>` brings in input/output definitions, including `printf`. (2) `int main(void)` is the program's start; execution always begins there. (3) `int age = 20;` stores the number 20 in a variable named age. (4) `printf` prints the text and puts age's value where `%d` is. (5) `return 0;` tells the operating system the program ended successfully. Try changing 20 to your age and watch the result change.",
          },
        },
      },
      {
        title: {
          ar: "لماذا C تحديدًا؟ مقارنة صادقة",
          en: "Why C specifically? An honest comparison",
        },
        paragraphs: {
          ar: [
            "C ليست أسهل لغة للبدء السريع، لكنها الأعمق تعليمًا: تريك الذاكرة والعناوين والمكدّس والكومة كما هي، بلا طبقات تخفيها. إن كان هدفك موقعًا سريعًا فابدأ بـ JavaScript أو Python؛ وإن كان هدفك فهم الأنظمة والأداء والأمن وبناء أدوات منخفضة المستوى، فـ C هي الأساس الذي تُبنى عليه بقية اللغات. الجدول يلخّص المفاضلة بصدق.",
          ],
          en: [
            "C is not the easiest language for a quick start, but it is the deepest teacher: it shows you memory, addresses, the stack, and the heap as they are, with no layers hiding them. If your goal is a quick website, start with JavaScript or Python; if your goal is understanding systems, performance, security, and building low-level tools, C is the foundation other languages are built on. The table summarizes the trade-off honestly.",
          ],
        },
        table: {
          title: {
            ar: "متى تختار ماذا؟",
            en: "When to choose what",
          },
          headers: {
            ar: ["الهدف", "الاختيار الأنسب"],
            en: ["Goal", "Best fit"],
          },
          rows: [
            {
              cellsAr: ["فهم الحاسوب والذاكرة من الداخل", "C"],
              cellsEn: [
                "Understanding the computer and memory from inside",
                "C",
              ],
            },
            {
              cellsAr: ["نواة نظام تشغيل أو تعريف عتاد", "C"],
              cellsEn: ["Operating-system kernel or hardware driver", "C"],
            },
            {
              cellsAr: ["موقع ويب سريع", "JavaScript / Python"],
              cellsEn: ["A quick website", "JavaScript / Python"],
            },
            {
              cellsAr: ["نظام آمن الذاكرة حديث", "Rust"],
              cellsEn: ["A modern memory-safe system", "Rust"],
            },
            {
              cellsAr: ["ألعاب ومحركات ضخمة", "C++"],
              cellsEn: ["Games and large engines", "C++"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "note",
        title: {
          ar: "C ليست C++",
          en: "C is not C++",
        },
        body: {
          ar: "رغم تشابه الاسم، C++ لغة أخرى أوسع فيها أصناف وقوالب. هذا الكورس يعلّم C نفسها (معيار C17 أساسًا) لأن فهمها يسبق فهم كل ما بُني عليها.",
          en: "Despite the similar name, C++ is a different, larger language with classes and templates. This course teaches C itself (mainly the C17 standard) because understanding it precedes everything built on it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الحاسوب لا يخمّن",
          en: "The computer does not guess",
        },
        body: {
          ar: "أي خطأ إملائي في اسم أو فاصلة منقوطة منسية يوقف الترجمة. هذا طبيعي للمبتدئين؛ رسائل المترجم صديقك لا عدوك، وسنتعلم قراءتها درسًا بعد درس.",
          en: "Any typo in a name or a forgotten semicolon stops compilation. This is normal for beginners; compiler messages are your friend, not your enemy, and we will learn to read them lesson by lesson.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "غيّر قيمة واحدة كل مرة",
          en: "Change one value at a time",
        },
        body: {
          ar: "أسرع طريقة للتعلم: شغّل المثال كما هو، ثم غيّر رقمًا أو كلمة واحدة ولاحظ الفرق. هكذا تبني حدسًا حقيقيًا بدل الحفظ.",
          en: "The fastest way to learn: run the example as is, then change one number or word and observe the difference. That builds real intuition instead of memorization.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اطبع اسمك وسنتك",
          en: "Print your name and year",
        },
        prompt: {
          ar: "عدّل مثال الدرس ليطبع سطرين: اسمك، وسنة ميلادك.",
          en: "Modify the lesson example to print two lines: your name, and your birth year.",
        },
        requirements: {
          ar: ["سطرا طباعة منفصلان", "استخدام متغير للسنة"],
          en: ["Two separate print lines", "Use a variable for the year"],
        },
        hint: {
          ar: "انسخ المثال وغيّر النص والقيمة، وأضف printf ثانية.",
          en: "Copy the example, change the text and value, and add a second printf.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int year = 2005;\n    printf("Name: Sara\\n");\n    printf("Year: %d\\n", year);\n    return 0;\n}\n',
          explanation: {
            ar: "كل printf تطبع سطرًا لأن النص ينتهي بـ \\n (سطر جديد). المتغير year يحمل الرقم ويُطبع مكان %d.",
            en: "Each printf prints one line because the text ends with \\n (newline). The variable year holds the number and is printed where %d is.",
          },
        },
      },
      {
        title: {
          ar: "اجمع رقمين",
          en: "Add two numbers",
        },
        prompt: {
          ar: "خزّن رقمين في متغيرين واطبع مجموعهما.",
          en: "Store two numbers in variables and print their sum.",
        },
        requirements: {
          ar: ["متغيران ومتغير للمجموع", "طباعة النتيجة بـ %d"],
          en: ["Two variables and one for the sum", "Print the result with %d"],
        },
        hint: {
          ar: "المجموع = a + b؛ علامة + تجمع، وعلامة = تخزّن النتيجة.",
          en: "sum = a + b; the + adds, and = stores the result.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int a = 7;\n    int b = 5;\n    int sum = a + b;\n    printf("%d + %d = %d\\n", a, b, sum);\n    return 0;\n}\n',
          explanation: {
            ar: "ثلاثة مواضع %d تُملأ بالترتيب من a ثم b ثم sum.",
            en: "The three %d placeholders are filled in order from a, then b, then sum.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البرمجة تعليمات دقيقة مرتبة، والمترجم يحوّل شيفرتك إلى تعليمات آلة.",
      "C لغة الأنظمة منذ 1972: قرب من العتاد وتحكم كامل مقابل مسؤولية كاملة.",
      "كل برنامج C يبدأ من main ويُختم عادة بـ return 0.",
      "الكورس من الصفر إلى برمجة الأنظمة والمشاريع، وكل مثال مشغَّل فعليًا.",
    ],
    takeawaysEn: [
      "Programming is precise ordered instructions, and the compiler turns your code into machine instructions.",
      "C is the systems language since 1972: closeness to hardware and full control for full responsibility.",
      "Every C program starts at main and usually ends with return 0.",
      "The course goes from zero to systems programming and projects, with every example actually run.",
    ],
    glossary: [
      {
        term: "Compiler",
        termAr: "المترجم",
        definition: {
          ar: "برنامج يحوّل الشيفرة المصدرية إلى برنامج تنفيذي يفهمه المعالج.",
          en: "A program that translates source code into an executable the CPU understands.",
        },
      },
      {
        term: "Source code",
        termAr: "الشيفرة المصدرية",
        definition: {
          ar: "النص الذي يكتبه المبرمج بلغة مثل C قبل الترجمة.",
          en: "The text a programmer writes in a language like C before compilation.",
        },
      },
      {
        term: "CPU",
        termAr: "المعالج",
        definition: {
          ar: "وحدة المعالجة المركزية التي تنفّذ تعليمات الآلة.",
          en: "The central processing unit that executes machine instructions.",
        },
      },
      {
        term: "Memory",
        termAr: "الذاكرة",
        definition: {
          ar: "مكان تخزين البيانات والتعليمات أثناء عمل البرنامج، مقسم إلى خلايا مرقمة بالعناوين.",
          en: "Where data and instructions live while a program runs, divided into address-numbered cells.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int age = 20;\n    printf("Age: %d\\n", age);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ما البرمجة في أبسط تعريف؟",
        questionEn: "What is programming in the simplest definition?",
        optionsAr: [
          "كتابة تعليمات دقيقة مرتبة ينفّذها الحاسوب حرفيًا",
          "رسم واجهات جميلة للمواقع",
          "إصلاح أعطال العتاد يدويًا",
          "حفظ أوامر الطرفية عن ظهر قلب",
        ],
        optionsEn: [
          "Writing precise ordered instructions the computer executes literally",
          "Drawing beautiful website interfaces",
          "Fixing hardware faults by hand",
          "Memorizing terminal commands by heart",
        ],
        answer: 0,
        explanationAr: "الحاسوب ينفّذ ما كتبت حرفيًا ولا يخمّن النوايا.",
        explanationEn:
          "The computer executes what you wrote literally and does not guess intentions.",
      },
      {
        questionAr: "من ابتكر لغة C ولماذا؟",
        questionEn: "Who created C and why?",
        optionsAr: [
          "شركة ألعاب لبناء محرك رسوميات",
          "دينيس ريتشي عام 1972 لبناء نظام Unix",
          "جامعة لتعليم الأطفال البرمجة",
          "متصفح ويب لتشغيل الصفحات",
        ],
        optionsEn: [
          "A game company to build a graphics engine",
          "Dennis Ritchie in 1972 to build Unix",
          "A university to teach children programming",
          "A web browser to run pages",
        ],
        answer: 1,
        explanationAr: "وُلدت C في مختبرات Bell لبناء Unix فصارت لغة الأنظمة.",
        explanationEn:
          "C was born at Bell Labs to build Unix and became the systems language.",
      },
      {
        questionAr: "ما دور المترجم (Compiler)؟",
        questionEn: "What does the compiler do?",
        optionsAr: [
          "يطبع النتائج على الشاشة",
          "يخزّن المتغيرات أثناء التشغيل",
          "يحوّل الشيفرة المصدرية إلى برنامج تنفيذي",
          "يصلح أخطاء المنطق تلقائيًا",
        ],
        optionsEn: [
          "Prints results to the screen",
          "Stores variables while running",
          "Translates source code into an executable program",
          "Fixes logic errors automatically",
        ],
        answer: 2,
        explanationAr:
          "المترجم يترجم مرة واحدة قبل التشغيل؛ الطباعة مهمة printf وقت التشغيل.",
        explanationEn:
          "The compiler translates once before running; printing is printf's job at run time.",
      },
      {
        questionAr: "من أين يبدأ تنفيذ أي برنامج C؟",
        questionEn: "Where does every C program start executing?",
        optionsAr: [
          "من أول سطر في الملف مهما كان",
          "من آخر دالة مكتوبة",
          "من سطر include",
          "من الدالة main",
        ],
        optionsEn: [
          "From the first line of the file whatever it is",
          "From the last function written",
          "From the include line",
          "From the main function",
        ],
        answer: 3,
        explanationAr: "نظام التشغيل يستدعي main دائمًا كنقطة بداية.",
        explanationEn:
          "The operating system always calls main as the entry point.",
      },
    ],
  },
  {
    slug: "c-install-gcc-editor",
    titleAr: "تثبيت أدوات C والمحرر والتحقق خطوة بخطوة",
    titleEn: "Installing the C tools and editor, verified step by step",
    summaryAr:
      "تجهيز بيئة العمل من الصفر: ما المترجم gcc وما المحرر، تثبيتهما على Linux وWindows وmacOS، التحقق بأمر واضح، وإنشاء أول ملف وتجميعه وتشغيله من الطرفية مع فهم كل أمر.",
    summaryEn:
      "Setting up the work environment from zero: what the gcc compiler and an editor are, installing them on Linux, Windows, and macOS, verifying with a clear command, and creating, compiling, and running your first file from the terminal, understanding every command.",
    duration: "60 دقيقة",
    source: "https://gcc.gnu.org/onlinedocs/gcc/Invoking-GCC.html",
    prerequisitesAr: [
      "الدرس السابق: ما البرمجة وما C. لا حاجة لأي خبرة طرفية؛ نشرح كل أمر.",
    ],
    prerequisitesEn: [
      "The previous lesson: what programming and C are. No terminal experience needed; we explain every command.",
    ],
    objectivesAr: [
      "التمييز بين المحرر (كتابة الشيفرة) والمترجم gcc (تحويلها لبرنامج) والطرفية (تشغيل الأوامر).",
      "تثبيت gcc والمحرر VS Code على نظامك والتحقق من نجاح التثبيت.",
      "إنشاء ملف hello.c وتجميعه بأعلام صارمة وتشغيله.",
      "قراءة رسالة خطأ مترجم بسيطة وتحديد ملفها وسطرها.",
      "معرفة معنى الأعلام -Wall -Wextra -std=c17 ولماذا نستخدمها من اليوم الأول.",
    ],
    objectivesEn: [
      "Distinguish the editor (writing code), the gcc compiler (turning it into a program), and the terminal (running commands).",
      "Install gcc and the VS Code editor on your system and verify the installation.",
      "Create hello.c, compile it with strict flags, and run it.",
      "Read a simple compiler error and locate its file and line.",
      "Know what -Wall -Wextra -std=c17 mean and why we use them from day one.",
    ],
    explanationAr: [
      "تحتاج ثلاث أدوات فقط: محرر نصوص (Editor) تكتب فيه الشيفرة مثل VS Code المجاني، ومترجم (Compiler) يحوّل ملف .c إلى برنامج تنفيذي، وطرفية (Terminal) تكتب فيها الأوامر. المترجم الذي نستخدمه طوال الكورس هو gcc من مشروع GNU، وهو المعيار في Linux ومتاح على كل الأنظمة. على Ubuntu/Debian: `sudo apt update && sudo apt install build-essential` ثم تحقق بـ `gcc --version`. على macOS: `xcode-select --install` يعطيك clang المتوافق مع أوامر gcc. على Windows: ثبّت WSL2 مع Ubuntu من متجر Microsoft ثم أوامر Linux نفسها، أو MSYS2 مع حزمة mingw-w64-gcc؛ ننصح بـ WSL لأن دروس POSIX لاحقًا تحتاج بيئة Linux حقيقية.",
      "سير العمل اليومي: تكتب الشيفرة في ملف ينتهي بـ .c، ثم في الطرفية داخل مجلد الملف تنفّذ `gcc -std=c17 -Wall -Wextra -o hello hello.c` فينتج ملف تنفيذي اسمه hello، ثم `./hello` لتشغيله. العلم `-std=c17` يختار معيار اللغة، و`-Wall -Wextra` يفعّلان تحذيرات كثيرة تكشف أخطاء شائعة قبل التشغيل، و`-o` يسمّي الناتج. اعتبر التحذير خطأً يجب فهمه لا تجاهله؛ في C كثير من التحذيرات أخطاء حقيقية صامتة.",
      "حين يفشل التجميع يطبع gcc رسالة بصيغة: اسم الملف، رقم السطر، ثم وصف المشكلة. اقرأ أول رسالة فقط، اذهب إلى ذلك السطر، أصلح، وأعد التجميع؛ بقية الرسائل غالبًا تبعات للأولى. هذه الحلقة — اكتب، جمّع، اقرأ الخطأ، أصلح، شغّل — هي حياة مبرمج C اليومية، وستصبح طبيعية خلال أيام.",
    ],
    explanationEn: [
      "You need only three tools: a text editor to write code in, such as the free VS Code; a compiler to turn a .c file into an executable; and a terminal to type commands in. The compiler we use throughout the course is gcc from the GNU project, the standard on Linux and available everywhere. On Ubuntu/Debian: `sudo apt update && sudo apt install build-essential`, then verify with `gcc --version`. On macOS: `xcode-select --install` gives you clang, compatible with gcc commands. On Windows: install WSL2 with Ubuntu from the Microsoft Store and use the same Linux commands, or MSYS2 with the mingw-w64-gcc package; we recommend WSL because the later POSIX lessons need a real Linux environment.",
      "The daily workflow: write code in a file ending in .c, then in a terminal inside that folder run `gcc -std=c17 -Wall -Wextra -o hello hello.c` to produce an executable named hello, then `./hello` to run it. The `-std=c17` flag selects the language standard, `-Wall -Wextra` enable many warnings that catch common mistakes before running, and `-o` names the output. Treat a warning as an error to understand, not ignore; in C many warnings are real silent bugs.",
      "When compilation fails, gcc prints a message in the form: file name, line number, then a description of the problem. Read only the first message, go to that line, fix it, and recompile; the rest are usually consequences of the first. This loop — write, compile, read the error, fix, run — is a C programmer's daily life, and it becomes natural within days.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أول ملف وتجميع وتشغيل",
          en: "Start here: first file, compile, and run",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه hello.c والصق فيه الشيفرة التالية، ثم جمّع وشغّل بالأمرين في الشرح. إن رأيت النتيجة نفسها فبيئتك جاهزة تمامًا.",
          ],
          en: [
            "Create a file named hello.c, paste the following code, then compile and run with the two commands in the explanation. If you see the same result, your environment is fully ready.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    printf("gcc is ready!\\n");\n    return 0;\n}\n',
          expectedOutput: "gcc is ready!",
          explanation: {
            ar: "(1) احفظ الملف باسم hello.c. (2) في الطرفية: `gcc -std=c17 -Wall -Wextra -o hello hello.c` — إن لم يطبع شيئًا فقد نجح التجميع بلا تحذيرات. (3) `./hello` يشغّل البرنامج؛ النقطة والشرطة تعنيان «من المجلد الحالي». (4) النتيجة سطر واحد كما في المخرجات الحرفية.",
            en: "(1) Save the file as hello.c. (2) In the terminal: `gcc -std=c17 -Wall -Wextra -o hello hello.c` — if it prints nothing, compilation succeeded with no warnings. (3) `./hello` runs the program; dot-slash means 'from the current folder'. (4) The result is one line, as in the literal output.",
          },
        },
      },
      {
        title: {
          ar: "أوامر التثبيت والتحقق لكل نظام",
          en: "Install and verify commands per system",
        },
        paragraphs: {
          ar: [
            "اختر سطر نظامك فقط. بعد التثبيت نفّذ أمر التحقق؛ يجب أن ترى رقم إصدار. إن ظهر «command not found» فالتثبيت لم يكتمل أو الطرفية تحتاج إعادة فتح.",
          ],
          en: [
            "Pick only your system's row. After installing, run the verify command; you should see a version number. If you see 'command not found', the install did not finish or the terminal needs reopening.",
          ],
        },
        table: {
          title: {
            ar: "التثبيت حسب النظام",
            en: "Installation by system",
          },
          headers: {
            ar: ["النظام", "أمر التثبيت", "التحقق"],
            en: ["System", "Install command", "Verify"],
          },
          rows: [
            {
              cellsAr: [
                "Ubuntu / Debian",
                "sudo apt install build-essential",
                "gcc --version",
              ],
              cellsEn: [
                "Ubuntu / Debian",
                "sudo apt install build-essential",
                "gcc --version",
              ],
            },
            {
              cellsAr: ["macOS", "xcode-select --install", "gcc --version"],
              cellsEn: ["macOS", "xcode-select --install", "gcc --version"],
            },
            {
              cellsAr: [
                "Windows (WSL2 + Ubuntu)",
                "sudo apt install build-essential",
                "gcc --version",
              ],
              cellsEn: [
                "Windows (WSL2 + Ubuntu)",
                "sudo apt install build-essential",
                "gcc --version",
              ],
            },
            {
              cellsAr: [
                "المحرر (كل الأنظمة)",
                "VS Code من code.visualstudio.com",
                "code --version",
              ],
              cellsEn: [
                "Editor (all systems)",
                "VS Code from code.visualstudio.com",
                "code --version",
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
          ar: "نسيان ./ قبل اسم البرنامج",
          en: "Forgetting ./ before the program name",
        },
        body: {
          ar: "كتابة hello وحدها تبحث في مجلدات النظام لا مجلدك، فتفشل. اكتب ./hello دائمًا لتشغيل برنامجك المحلي.",
          en: "Typing hello alone searches system folders, not yours, and fails. Always write ./hello to run your local program.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "التحذير ليس نجاحًا نظيفًا",
          en: "A warning is not a clean success",
        },
        body: {
          ar: "إن جمّع البرنامج مع تحذيرات فقد يعمل اليوم وينهار غدًا. هدفنا تجميع صامت تمامًا مع -Wall -Wextra.",
          en: "If the program compiles with warnings it may work today and crash tomorrow. Our goal is a completely silent compile with -Wall -Wextra.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "مجلد واحد لكل تجربة",
          en: "One folder per experiment",
        },
        body: {
          ar: "أنشئ مجلد c-course وضع كل ملفاتك فيه؛ التنظيم من اليوم الأول يوفّر عليك فوضى لاحقة.",
          en: "Create a c-course folder and put all your files in it; organizing from day one saves later chaos.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحقق من بيئتك",
          en: "Verify your environment",
        },
        prompt: {
          ar: "ثبّت الأدوات وجمّع مثال الدرس وشغّله حتى ترى النتيجة حرفيًا، ثم غيّر النص إلى اسمك وأعد التجميع والتشغيل.",
          en: "Install the tools, compile the lesson example, and run it until you see the literal result; then change the text to your name and recompile and rerun.",
        },
        requirements: {
          ar: ["تجميع بلا تحذيرات", "نتيجة معدّلة باسمك"],
          en: ["Warning-free compile", "Modified result with your name"],
        },
        hint: {
          ar: "إن ظهر خطأ، اقرأ أول رسالة: فيها اسم الملف ورقم السطر.",
          en: "If an error appears, read the first message: it has the file name and line number.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    printf("Hello, I am Sara and gcc works!\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "نفس البنية؛ تغيّر النص فقط. إعادة التجميع ضرورية بعد كل تعديل لأن التنفيذي القديم لا يتحدث وحده.",
            en: "Same structure; only the text changed. Recompiling is required after every edit because the old executable does not update itself.",
          },
        },
      },
      {
        title: {
          ar: "اكسرها عمدًا ثم أصلحها",
          en: "Break it on purpose, then fix it",
        },
        prompt: {
          ar: "احذف الفاصلة المنقوطة بعد printf وجمّع، واقرأ رسالة الخطأ، ثم أعدها وجمّع بنجاح.",
          en: "Delete the semicolon after printf and compile, read the error message, then restore it and compile successfully.",
        },
        requirements: {
          ar: ["ملاحظة رقم السطر في الرسالة", "تجميع ناجح بعد الإصلاح"],
          en: [
            "Notice the line number in the message",
            "Successful compile after the fix",
          ],
        },
        hint: {
          ar: "رسالة gcc تبدأ بـ hello.c:رقم السطر.",
          en: "The gcc message starts with hello.c:line-number.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    printf("gcc is ready!\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "الحل هو الشيفرة الأصلية بالفاصلة المنقوطة؛ الهدف أن ترى شكل الخطأ في بيئة آمنة.",
            en: "The solution is the original code with the semicolon; the goal is to see an error's shape in a safe setting.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ثلاث أدوات: محرر للكتابة، gcc للتجميع، طرفية للتشغيل.",
      "أمر التجميع القياسي: gcc -std=c17 -Wall -Wextra -o hello hello.c ثم ./hello.",
      "التحذيرات أخطاء محتملة؛ التجميع النظيف صامت.",
      "اقرأ أول رسالة خطأ فقط: ملف وسطر ووصف.",
    ],
    takeawaysEn: [
      "Three tools: an editor to write, gcc to compile, a terminal to run.",
      "The standard compile command: gcc -std=c17 -Wall -Wextra -o hello hello.c, then ./hello.",
      "Warnings are probable bugs; a clean compile is silent.",
      "Read only the first error message: file, line, description.",
    ],
    glossary: [
      {
        term: "gcc",
        termAr: "مترجم GNU C",
        definition: {
          ar: "المترجم القياسي للغة C في Linux ومتاح على كل الأنظمة.",
          en: "The standard C compiler on Linux, available on all systems.",
        },
      },
      {
        term: "Terminal",
        termAr: "الطرفية",
        definition: {
          ar: "نافذة تكتب فيها أوامر نصية لنظام التشغيل.",
          en: "A window where you type text commands to the operating system.",
        },
      },
      {
        term: "Executable",
        termAr: "الملف التنفيذي",
        definition: {
          ar: "ناتج التجميع: برنامج جاهز للتشغيل مباشرة.",
          en: "The output of compilation: a program ready to run directly.",
        },
      },
      {
        term: "Warning",
        termAr: "تحذير",
        definition: {
          ar: "تنبيه من المترجم عن شيفرة مشبوهة قد تكون خطأ.",
          en: "A compiler alert about suspicious code that may be a bug.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    printf("gcc is ready!\\n");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ما وظيفة gcc؟",
        questionEn: "What is gcc's job?",
        optionsAr: [
          "تجميع ملف .c إلى برنامج تنفيذي",
          "تحرير الشيفرة وتلوينها",
          "تشغيل البرنامج وطباعة نتائجه",
          "تثبيت نظام التشغيل",
        ],
        optionsEn: [
          "Compiling a .c file into an executable",
          "Editing and coloring code",
          "Running the program and printing results",
          "Installing the operating system",
        ],
        answer: 0,
        explanationAr: "المحرر للكتابة، وgcc للتجميع، والطرفية للتشغيل.",
        explanationEn: "The editor writes, gcc compiles, the terminal runs.",
      },
      {
        questionAr: "ماذا يفعل العلم -Wall -Wextra؟",
        questionEn: "What does -Wall -Wextra do?",
        optionsAr: [
          "يجعل البرنامج أسرع",
          "يفعّل تحذيرات كثيرة تكشف أخطاء شائعة",
          "يحذف التحذيرات كلها",
          "يغيّر اسم الناتج",
        ],
        optionsEn: [
          "Makes the program faster",
          "Enables many warnings that catch common mistakes",
          "Deletes all warnings",
          "Changes the output name",
        ],
        answer: 1,
        explanationAr: "التحذيرات شبكة أمان مبكرة؛ نريدها قصوى من اليوم الأول.",
        explanationEn:
          "Warnings are an early safety net; we want them maximal from day one.",
      },
      {
        questionAr: "كيف تشغّل برنامجًا تنفيذيًا اسمه hello في مجلدك؟",
        questionEn: "How do you run an executable named hello in your folder?",
        optionsAr: ["hello فقط", "gcc hello", "./hello", "run hello"],
        optionsEn: ["hello alone", "gcc hello", "./hello", "run hello"],
        answer: 2,
        explanationAr: "النقطة والشرطة تعنيان المجلد الحالي.",
        explanationEn: "Dot-slash means the current folder.",
      },
      {
        questionAr: "ظهرت رسائل خطأ كثيرة؛ من أين تبدأ؟",
        questionEn: "Many error messages appeared; where do you start?",
        optionsAr: [
          "من آخر رسالة",
          "أعيد كتابة الملف كله",
          "أتجاهلها إن اشتغل البرنامج",
          "من أول رسالة: ملفها وسطرها",
        ],
        optionsEn: [
          "From the last message",
          "Rewrite the whole file",
          "Ignore them if the program runs",
          "From the first message: its file and line",
        ],
        answer: 3,
        explanationAr: "بقية الرسائل غالبًا تبعات للخطأ الأول.",
        explanationEn: "The rest are usually consequences of the first error.",
      },
    ],
  },
  {
    slug: "c-hello-world-compilation-pipeline",
    titleAr: "Hello World سطرًا سطرًا وخط التجميع كاملًا",
    titleEn: "Hello World line by line and the full compilation pipeline",
    summaryAr:
      "أول برنامج حقيقي مشروح سطرًا سطرًا بلغة بسيطة، ثم رحلة الشيفرة من المعالج القبلي إلى التجميع إلى الربط، ولماذا تظهر أخطاء معينة في مرحلة دون أخرى.",
    summaryEn:
      "Your first real program explained line by line in simple language, then the code's journey from preprocessing to compilation to linking, and why certain errors appear in one stage and not another.",
    duration: "70 دقيقة",
    source: "https://en.cppreference.com/w/c/language/main_function",
    prerequisitesAr: ["تثبيت gcc والمحرر من الدرس السابق وتجميع مثال بنجاح."],
    prerequisitesEn: [
      "gcc and the editor installed from the previous lesson, with one example compiled successfully.",
    ],
    objectivesAr: [
      "شرح كل سطر في Hello World: include وmain وprintf وreturn والفاصلة المنقوطة والأقواس.",
      "وصف مراحل خط التجميع الأربع: معالجة قبلية، تجميع، تجميع آلة، ربط.",
      "التمييز بين خطأ ترجمة وخطأ ربط وخطأ تشغيل من رسالته.",
      "فهم معنى \\n و%d داخل نص printf.",
      "تعديل البرنامج بثقة وإعادة تجميعه وتشغيله.",
    ],
    objectivesEn: [
      "Explain every line of Hello World: include, main, printf, return, semicolons, and braces.",
      "Describe the four compilation stages: preprocessing, compilation, assembly, linking.",
      "Distinguish a compile error, a link error, and a runtime error from its message.",
      "Understand \\n and %d inside a printf string.",
      "Modify the program confidently, recompile, and run it.",
    ],
    explanationAr: [
      "برنامج Hello World تقليد عمره عقود: أول ما يكتبه المبرمج بلغة جديدة ليثبت أن الأدوات تعمل. في C هو خمسة أسطر تحمل بذور اللغة كلها: جلب مكتبة، دالة بداية، استدعاء طباعة، وإرجاع حالة نجاح. سنمر عليها سطرًا سطرًا في القسم الأول، بلا أي افتراض سابق.",
      "بين كتابة الشيفرة وتشغيلها أربع مراحل: المعالج القبلي (Preprocessor) ينفّذ الأسطر التي تبدأ بـ # فينسخ محتوى الترويسات ويوسّع الماكرو؛ ثم المترجم (Compiler) يحوّل C إلى لغة تجميع (Assembly) قريبة من الآلة؛ ثم المجمّع (Assembler) يحوّلها إلى ملف كائن (Object File) فيه تعليمات آلة ناقصة المراجع الخارجية؛ وأخيرًا الرابط (Linker) يجمع ملفات الكائنات والمكتبات في تنفيذي واحد ويصل كل استدعاء بتعريفه. أمر gcc واحد يدير المراحل كلها، لكن فهمها يفسّر لماذا خطأ «undefined reference» خطأ ربط لا خطأ شيفرة.",
      "أنواع الأخطاء الثلاثة: خطأ ترجمة يمنع إنتاج التنفيذي (فاصلة منسية، اسم غير معرّف)، وخطأ ربط يعني أن تعريف دالة مستخدمة غير موجود، وخطأ تشغيل يحدث أثناء العمل (قسمة على صفر، وصول لذاكرة غير صالحة). لكل نوع أدواته، وسنبني عادات تمنع معظمها: أعلام صارمة، تجميع متكرر صغير، وقراءة أول رسالة.",
    ],
    explanationEn: [
      "Hello World is a decades-old tradition: the first thing a programmer writes in a new language to prove the tools work. In C it is five lines carrying the seeds of the whole language: importing a library, a starting function, a print call, and returning a success status. We go through them line by line in the first section, assuming nothing.",
      "Between writing code and running it there are four stages: the preprocessor executes lines starting with #, copying header contents and expanding macros; then the compiler translates C into assembly, close to the machine; then the assembler turns that into an object file with machine instructions and unresolved external references; finally the linker combines object files and libraries into one executable and connects every call to its definition. One gcc command manages all stages, but understanding them explains why 'undefined reference' is a link error, not a code error.",
      "The three error kinds: a compile error prevents producing the executable (forgotten semicolon, undefined name); a link error means a used function's definition is missing; a runtime error happens while working (division by zero, invalid memory access). Each kind has its tools, and we will build habits that prevent most of them: strict flags, frequent small compiles, and reading the first message.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: Hello World سطرًا سطرًا",
          en: "Start here: Hello World line by line",
        },
        paragraphs: {
          ar: [
            "اكتب هذا الملف باسم hello.c وجمّعه وشغّله كما في الدرس السابق، ثم اقرأ الشرح سطرًا سطرًا.",
          ],
          en: [
            "Write this file as hello.c, compile and run it as in the previous lesson, then read the line-by-line explanation.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>   // brings in printf\n\nint main(void) {     // program starts here\n    printf("Hello, World!\\n");\n    return 0;        // success\n}\n',
          expectedOutput: "Hello, World!",
          explanation: {
            ar: '(1) `#include <stdio.h>`: اطلب من المعالج القبلي نسخ تعريفات الإدخال/الإخراج هنا، ومنها إعلان printf. بلا هذا السطر لا يعرف المترجم ما printf. (2) سطر فارغ للقراءة فقط. (3) `int main(void) {`: تعريف دالة اسمها main ترجع عددًا صحيحًا (int) ولا تأخذ مدخلات (void)؛ القوس { يفتح جسمها. (4) `printf("Hello, World!\\n");`: استدعاء دالة الطباعة؛ النص بين علامتي تنصيص، و\\n تعني سطرًا جديدًا بعد النص، والفاصلة المنقوطة تنهي الجملة. (5) `return 0;`: أعد الرقم 0 لنظام التشغيل علامة نجاح. (6) `}` يغلق جسم main. جرّب حذف \\n ولاحظ أين يقف مؤشر الطرفية.',
            en: "(1) `#include <stdio.h>`: ask the preprocessor to copy input/output definitions here, including printf's declaration. Without it the compiler does not know printf. (2) A blank line for readability only. (3) `int main(void) {`: defines a function named main returning an integer (int) and taking no inputs (void); { opens its body. (4) `printf(\"Hello, World!\\n\");`: calls the print function; the text is in quotes, \\n means a newline after the text, and the semicolon ends the statement. (5) `return 0;`: return 0 to the operating system as a success signal. (6) `}` closes main's body. Try deleting \\n and notice where the terminal cursor stops.",
          },
        },
      },
      {
        title: {
          ar: "خطوة تالية: دالة من صنعك",
          en: "Next step: a function of your own",
        },
        paragraphs: {
          ar: [
            "الدالة (Function) قطعة شيفرة مسماة تأخذ مدخلات وترجع نتيجة. هنا دالة square تربّع رقمًا، وmain تستدعيها. لاحظ أن تعريف الدالة قبل main حتى يعرفها المترجم عند الاستدعاء.",
          ],
          en: [
            "A function is a named piece of code that takes inputs and returns a result. Here square squares a number and main calls it. Notice the function is defined before main so the compiler knows it at the call.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint square(int x) {\n    return x * x;\n}\n\nint main(void) {\n    printf("5 squared = %d\\n", square(5));\n    return 0;\n}\n',
          expectedOutput: "5 squared = 25",
          explanation: {
            ar: "(1) `int square(int x)`: دالة ترجع int وتأخذ int اسمه x. (2) `return x * x;`: احسب حاصل الضرب وأعده للمستدعي. (3) في main: `square(5)` تُحسب أولًا فتصبح 25، ثم printf تطبعها مكان %d. غيّر 5 إلى 9 وتوقّع النتيجة قبل التشغيل.",
            en: "(1) `int square(int x)`: a function returning int and taking an int named x. (2) `return x * x;`: compute the product and return it to the caller. (3) In main, `square(5)` is computed first becoming 25, then printf prints it where %d is. Change 5 to 9 and predict the result before running.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان الفاصلة المنقوطة",
          en: "Forgetting the semicolon",
        },
        body: {
          ar: "كل جملة في C تنتهي بـ ; والخطأ يظهر غالبًا في السطر التالي، فابحث قبل السطر المذكور أيضًا.",
          en: "Every C statement ends with ; and the error often appears on the next line, so look before the reported line too.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "return 0 ليست زينة",
          en: "return 0 is not decoration",
        },
        body: {
          ar: "قيمة الإرجاع تخبر نظام التشغيل والسكربتات بنجاح البرنامج أو فشله؛ 0 نجاح وأي رقم آخر فشل باتفاق عام.",
          en: "The return value tells the operating system and scripts whether the program succeeded; 0 is success and anything else is failure by convention.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "undefined reference يعني رابطًا",
          en: "undefined reference means the linker",
        },
        body: {
          ar: "إن رأيت هذه الرسالة فالشيفرة ترجمت لكن تعريف دالة مفقود؛ ابحث عن ملف أو مكتبة لم تربطها.",
          en: "If you see this message the code compiled but a function definition is missing; look for a file or library you did not link.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ثلاثة أسطر ترحيب",
          en: "Three greeting lines",
        },
        prompt: {
          ar: "اطبع ثلاثة أسطر مختلفة بثلاثة استدعاءات printf.",
          en: "Print three different lines with three printf calls.",
        },
        requirements: {
          ar: ["كل سطر ينتهي بـ \\n", "تجميع بلا تحذيرات"],
          en: ["Each line ends with \\n", "Warning-free compile"],
        },
        hint: {
          ar: "انسخ سطر printf وغيّر النص.",
          en: "Copy the printf line and change the text.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    printf("Welcome to C!\\n");\n    printf("Step by step.\\n");\n    printf("You can do it.\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "ثلاث جمل طباعة متتالية تنفّذ بالترتيب من الأعلى إلى الأسفل.",
            en: "Three print statements execute in order from top to bottom.",
          },
        },
      },
      {
        title: {
          ar: "دالة مكعب",
          en: "Cube function",
        },
        prompt: {
          ar: "اكتب دالة cube ترجع مكعب الرقم واطبع مكعب 3.",
          en: "Write a cube function returning a number's cube and print the cube of 3.",
        },
        requirements: {
          ar: ["دالة قبل main", "طباعة النتيجة بـ %d"],
          en: ["Function before main", "Print the result with %d"],
        },
        hint: {
          ar: "المكعب = x * x * x.",
          en: "The cube is x * x * x.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint cube(int x) {\n    return x * x * x;\n}\n\nint main(void) {\n    printf("3 cubed = %d\\n", cube(3));\n    return 0;\n}\n',
          explanation: {
            ar: "cube(3) تساوي 27 وتُطبع مكان %d.",
            en: "cube(3) equals 27 and is printed where %d is.",
          },
        },
      },
    ],
    takeawaysAr: [
      "include يجلب التعريفات، وmain نقطة البداية، وprintf للطباعة، وreturn 0 للنجاح.",
      "خط التجميع: معالج قبلي ثم مترجم ثم مجمّع ثم رابط.",
      "أخطاء الترجمة والربط والتشغيل ثلاثة أنواع مختلفة الرسائل والأدوات.",
      "\\n سطر جديد و%d موضع عدد صحيح في printf.",
    ],
    takeawaysEn: [
      "include brings definitions, main is the entry point, printf prints, return 0 signals success.",
      "The pipeline: preprocessor, compiler, assembler, linker.",
      "Compile, link, and runtime errors are three different kinds with different messages and tools.",
      "\\n is a newline and %d is an integer placeholder in printf.",
    ],
    glossary: [
      {
        term: "Preprocessor",
        termAr: "المعالج القبلي",
        definition: {
          ar: "مرحلة تنفّذ أسطر # قبل الترجمة: تضمين وماكرو.",
          en: "The stage that executes # lines before compilation: includes and macros.",
        },
      },
      {
        term: "Linker",
        termAr: "الرابط",
        definition: {
          ar: "يجمع ملفات الكائنات والمكتبات في تنفيذي واحد.",
          en: "Combines object files and libraries into one executable.",
        },
      },
      {
        term: "Function",
        termAr: "الدالة",
        definition: {
          ar: "قطعة شيفرة مسماة تأخذ مدخلات وترجع نتيجة.",
          en: "A named piece of code taking inputs and returning a result.",
        },
      },
      {
        term: "Statement",
        termAr: "الجملة",
        definition: {
          ar: "تعليمة واحدة تنتهي بفاصلة منقوطة.",
          en: "One instruction ending with a semicolon.",
        },
      },
    ],
    code: '#include <stdio.h>   // brings in printf\n\nint main(void) {     // program starts here\n    printf("Hello, World!\\n");\n    return 0;        // success\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ماذا يفعل سطر #include <stdio.h>؟",
        questionEn: "What does #include <stdio.h> do?",
        optionsAr: [
          "يجلب تعريفات الإدخال والإخراج ومنها printf",
          "يطبع النص على الشاشة",
          "يبدأ تنفيذ البرنامج",
          "يربط المكتبات في التنفيذي",
        ],
        optionsEn: [
          "Brings in input/output definitions including printf",
          "Prints text to the screen",
          "Starts program execution",
          "Links libraries into the executable",
        ],
        answer: 0,
        explanationAr: "المعالج القبلي ينسخ الترويسة قبل الترجمة.",
        explanationEn: "The preprocessor copies the header before compilation.",
      },
      {
        questionAr: "رسالة undefined reference تعني خطأ في أي مرحلة؟",
        questionEn:
          "An undefined reference message means an error in which stage?",
        optionsAr: [
          "المعالجة القبلية",
          "الربط: تعريف دالة مفقود",
          "التشغيل بعد الطباعة",
          "المحرر",
        ],
        optionsEn: [
          "Preprocessing",
          "Linking: a function definition is missing",
          "Runtime after printing",
          "The editor",
        ],
        answer: 1,
        explanationAr: "الشيفرة ترجمت لكن الرابط لم يجد التعريف.",
        explanationEn:
          "The code compiled but the linker could not find the definition.",
      },
      {
        questionAr: "ما معنى \\n داخل نص printf؟",
        questionEn: "What does \\n mean inside a printf string?",
        optionsAr: ["حرف n عادي", "نهاية البرنامج", "سطر جديد", "مسافة"],
        optionsEn: [
          "A plain letter n",
          "End of program",
          "A newline",
          "A space",
        ],
        answer: 2,
        explanationAr: "\\n تسلسل هروب يمثل حرف السطر الجديد.",
        explanationEn: "\\n is an escape sequence for the newline character.",
      },
      {
        questionAr: "لماذا نعرّف square قبل main؟",
        questionEn: "Why define square before main?",
        optionsAr: [
          "لأن main يجب أن تكون أخيرة دائمًا قانونًا",
          "للطباعة أسرع",
          "لا سبب، أي ترتيب يعمل دائمًا بلا إعلان",
          "ليعرفها المترجم عند استدعائها في main",
        ],
        optionsEn: [
          "Because main must legally always be last",
          "For faster printing",
          "No reason, any order always works without a declaration",
          "So the compiler knows it when main calls it",
        ],
        answer: 3,
        explanationAr:
          "المترجم يقرأ من الأعلى؛ الاسم يجب أن يكون معروفًا قبل الاستخدام أو مُعلنًا.",
        explanationEn:
          "The compiler reads top-down; a name must be known or declared before use.",
      },
    ],
  },
  {
    slug: "c-variables-types-sizes",
    titleAr: "المتغيرات والأنواع والأحجام بالتفصيل",
    titleEn: "Variables, types, and sizes in detail",
    summaryAr:
      "المتغير صندوق مسمى في الذاكرة له نوع يحدد حجمه وما يقبله: الأعداد الصحيحة والعشرية والحروف والمنطقي، الأحجام والمديات، الثوابت، والتسمية الجيدة، مع sizeof لقياس الحقيقة على جهازك.",
    summaryEn:
      "A variable is a named box in memory whose type decides its size and what it accepts: integers, floating point, characters, and boolean; sizes and ranges, constants, good naming, and sizeof to measure the truth on your machine.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/language/arithmetic_types",
    prerequisitesAr: ["Hello World وخط التجميع؛ تجميع وتشغيل بثقة."],
    prerequisitesEn: [
      "Hello World and the compilation pipeline; compiling and running confidently.",
    ],
    objectivesAr: [
      "تعريف المتغير والنوع والتهيئة والإسناد والفرق بينها.",
      "اختيار النوع المناسب: char وint وlong وlong long وfloat وdouble و_Bool.",
      "معرفة أحجام الأنواع ومدياتها ولماذا تختلف بين المنصات وكيف تقيسها بـ sizeof.",
      "استخدام الأنواع ثابتة العرض من stdint.h مثل int32_t وuint64_t.",
      "كتابة ثوابت بـ const وتسمية متغيرات بأسماء واضحة.",
    ],
    objectivesEn: [
      "Define variable, type, initialization, and assignment, and tell them apart.",
      "Choose the right type: char, int, long, long long, float, double, and _Bool.",
      "Know type sizes and ranges, why they differ across platforms, and how to measure with sizeof.",
      "Use fixed-width types from stdint.h such as int32_t and uint64_t.",
      "Write constants with const and name variables clearly.",
    ],
    explanationAr: [
      "المتغير (Variable) اسم لموضع في الذاكرة يحمل قيمة، والنوع (Type) يحدد كم بايتًا يشغل وكيف تُفسَّر بتاته وما العمليات المسموحة. `int students = 30;` إعلان مع تهيئة: احجز موضعًا لعدد صحيح وضع فيه 30. الإسناد لاحقًا `students = 31;` يغيّر القيمة دون إعادة إعلان. متغير بلا تهيئة يحمل قيمة عشوائية من بقايا الذاكرة؛ هيّئ دائمًا عند الإعلان.",
      "الأنواع الأساسية: `char` حرف واحد (بايت واحد)، `int` عدد صحيح (غالبًا 4 بايتات، مداه نحو ±2.1 مليار)، `long` و`long long` أوسع، `float` و`double` أعداد عشرية بدقة مفردة ومزدوجة، و`_Bool` قيمة منطقية 0 أو 1 (ومع stdbool.h تكتب bool وtrue وfalse). الأنواع غير الموقعة `unsigned` لا تقبل السالب وتضاعف الحد الأعلى. الأحجام الدقيقة يحددها المعيار بحدود دنيا فقط، لذا قس بـ `sizeof` ولا تفترض، وعند حاجة عرض ثابت (ملفات، شبكات) استخدم `int32_t` و`uint64_t` من `<stdint.h>`.",
      "الثابت `const double PI = 3.14159;` قيمة لا تتغير، والمترجم يمنع تعديلها فيكشف أخطاء مبكرة. أسماء المتغيرات تبدأ بحرف أو _ وتتكون من حروف وأرقام و_، وحساسة لحالة الأحرف: Age وage متغيران مختلفان. اختر أسماء تصف المعنى (student_count لا x) فالشيفرة تُقرأ أكثر مما تُكتب.",
    ],
    explanationEn: [
      "A variable is a name for a place in memory holding a value, and its type decides how many bytes it occupies, how its bits are interpreted, and which operations are allowed. `int students = 30;` is a declaration with initialization: reserve a place for an integer and put 30 in it. Later assignment `students = 31;` changes the value without redeclaring. An uninitialized variable holds a random leftover value; always initialize at declaration.",
      "The basic types: `char` one character (one byte), `int` an integer (usually 4 bytes, range about ±2.1 billion), `long` and `long long` wider, `float` and `double` decimal numbers with single and double precision, and `_Bool` a logical 0 or 1 (with stdbool.h you write bool, true, false). Unsigned types accept no negatives and double the upper limit. Exact sizes are only given minimums by the standard, so measure with `sizeof` and do not assume; when you need a fixed width (files, networks) use `int32_t` and `uint64_t` from `<stdint.h>`.",
      "A constant `const double PI = 3.14159;` never changes, and the compiler forbids modifying it, catching errors early. Variable names start with a letter or _ and consist of letters, digits, and _; they are case-sensitive: Age and age are different variables. Choose names that describe meaning (student_count, not x); code is read more than written.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ثلاثة أنواع في مثال واحد",
          en: "Start here: three types in one example",
        },
        paragraphs: {
          ar: [
            "عدد صحيح وعدد عشري وحرف، ولكل نوع رمز طباعة خاص: %d للصحيح، %f للعشري، %c للحرف.",
          ],
          en: [
            "An integer, a decimal, and a character, each with its own print code: %d for integer, %f for decimal, %c for character.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int students = 30;\n    double average = 87.5;\n    char grade = \'A\';\n    printf("Students: %d\\n", students);\n    printf("Average: %.1f\\n", average);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}\n',
          expectedOutput: "Students: 30\nAverage: 87.5\nGrade: A",
          explanation: {
            ar: "(1) `int students = 30;` عدد صحيح. (2) `double average = 87.5;` عدد عشري بدقة مزدوجة. (3) `char grade = 'A';` حرف واحد بين علامتي اقتباس مفردتين — لاحظ الفرق عن النص بعلامتين مزدوجتين. (4) `%.1f` تطبع العشري برقم واحد بعد الفاصلة. (5) `%c` تطبع الحرف. غيّر القيم وتوقّع الناتج قبل التشغيل.",
            en: "(1) `int students = 30;` an integer. (2) `double average = 87.5;` a double-precision decimal. (3) `char grade = 'A';` one character in single quotes — note the difference from a string in double quotes. (4) `%.1f` prints the decimal with one digit after the point. (5) `%c` prints the character. Change the values and predict the output before running.",
          },
        },
      },
      {
        title: {
          ar: "قس الأحجام بنفسك بـ sizeof",
          en: "Measure sizes yourself with sizeof",
        },
        paragraphs: {
          ar: [
            "sizeof عامل يعطي حجم النوع أو المتغير بالبايت وقت الترجمة. شغّل المثال على جهازك؛ الأرقام التالية من بيئة Linux x86-64 النموذجية وقد تختلف عندك، وهذا هو الدرس نفسه: لا تفترض، قس.",
          ],
          en: [
            "sizeof is an operator giving a type's or variable's size in bytes at compile time. Run the example on your machine; the numbers below are from a typical Linux x86-64 environment and may differ for you — that is the lesson itself: do not assume, measure.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <limits.h>\n\nint main(void) {\n    printf("char: %zu byte(s)\\n", sizeof(char));\n    printf("int: %zu byte(s), max %d\\n", sizeof(int), INT_MAX);\n    printf("long long: %zu byte(s)\\n", sizeof(long long));\n    printf("double: %zu byte(s)\\n", sizeof(double));\n    return 0;\n}\n',
          expectedOutput:
            "char: 1 byte(s)\nint: 4 byte(s), max 2147483647\nlong long: 8 byte(s)\ndouble: 8 byte(s)",
          explanation: {
            ar: "(1) `#include <limits.h>` يجلب حدود الأنواع مثل INT_MAX. (2) `sizeof(char)` يساوي 1 دائمًا بتعريف اللغة. (3) `%zu` رمز طباعة نتيجة sizeof. (4) INT_MAX أكبر قيمة int على منصتك. قارن ناتجك بالمخرجات الحرفية ولاحظ أي اختلاف.",
            en: "(1) `#include <limits.h>` brings type limits such as INT_MAX. (2) `sizeof(char)` is always 1 by language definition. (3) `%zu` is the print code for sizeof's result. (4) INT_MAX is the largest int on your platform. Compare your output with the literal output and note any difference.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متغير بلا تهيئة قيمة عشوائية",
          en: "An uninitialized variable holds garbage",
        },
        body: {
          ar: "في C لا توجد قيمة افتراضية صفر للمتغيرات المحلية؛ هيّئ عند الإعلان دائمًا وإلا قرأت بقايا ذاكرة.",
          en: "C gives local variables no default zero; always initialize at declaration or you read memory leftovers.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "'A' حرف و\"A\" نص",
          en: "'A' is a character, \"A\" is a string",
        },
        body: {
          ar: "علامتا اقتباس مفردتان لحرف واحد، ومزدوجتان لنص من حرفين (A وخاتمة صفرية). الخلط بينهما خطأ مبتدئين كلاسيكي.",
          en: "Single quotes for one character, double quotes for a string of two characters (A plus a zero terminator). Mixing them is a classic beginner error.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "اختر النوع على قدر الحاجة",
          en: "Size the type to the need",
        },
        body: {
          ar: "عدّاد صغير يكفيه int، وعدّاد ملفات ضخم يحتاج long long أو uint64_t. الفيض صامت في C فاختر بوعي.",
          en: "A small counter needs only int; a huge file counter needs long long or uint64_t. Overflow is silent in C, so choose deliberately.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "بطاقة طالب",
          en: "Student card",
        },
        prompt: {
          ar: "عرّف متغيرات للاسم الأول كحرف، والعمر، والمعدل، واطبعها في سطر واحد.",
          en: "Define variables for a first initial as char, age, and GPA, and print them on one line.",
        },
        requirements: {
          ar: ["ثلاثة أنواع مختلفة", "سطر طباعة واحد"],
          en: ["Three different types", "One print line"],
        },
        hint: {
          ar: "اجمع الرموز %c و%d و%.2f في printf واحدة.",
          en: "Combine %c, %d, and %.2f in one printf.",
        },
        solution: {
          language: "c",
          code: "#include <stdio.h>\n\nint main(void) {\n    char initial = 'S';\n    int age = 21;\n    double gpa = 3.75;\n    printf(\"%c, age %d, GPA %.2f\\n\", initial, age, gpa);\n    return 0;\n}\n",
          explanation: {
            ar: "كل رمز يُملأ من المتغير المقابل بالترتيب، و%.2f برقمين عشريين.",
            en: "Each code is filled from the matching variable in order, and %.2f uses two decimal digits.",
          },
        },
      },
      {
        title: {
          ar: "مساحة مستطيل بثابت",
          en: "Rectangle area with a constant",
        },
        prompt: {
          ar: "عرّف طولًا وعرضًا عشريين وثابتًا const لمعامل تحويل، واحسب المساحة واطبعها.",
          en: "Define decimal length and width and a const conversion factor, compute the area, and print it.",
        },
        requirements: {
          ar: ["استخدام const", "حساب وطباعة"],
          en: ["Use const", "Compute and print"],
        },
        hint: {
          ar: "المساحة = الطول × العرض.",
          en: "Area = length × width.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    const double factor = 1.0;\n    double length = 4.5;\n    double width = 2.0;\n    double area = length * width * factor;\n    printf("Area: %.2f\\n", area);\n    return 0;\n}\n',
          explanation: {
            ar: "const يمنع تعديل factor لاحقًا؛ النتيجة 9.00.",
            en: "const forbids later changes to factor; the result is 9.00.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النوع يحدد الحجم والتفسير والعمليات؛ هيّئ كل متغير عند إعلانه.",
      "char بايت واحد، وint غالبًا 4، وdouble غالبًا 8؛ قس بـ sizeof ولا تفترض.",
      "للعرض الثابت استخدم int32_t وuint64_t من stdint.h.",
      "const للثوابت وأسماء وصفية للمتغيرات.",
    ],
    takeawaysEn: [
      "The type decides size, interpretation, and operations; initialize every variable at declaration.",
      "char is one byte, int usually 4, double usually 8; measure with sizeof, do not assume.",
      "For fixed width use int32_t and uint64_t from stdint.h.",
      "const for constants and descriptive names for variables.",
    ],
    glossary: [
      {
        term: "Variable",
        termAr: "المتغير",
        definition: {
          ar: "اسم لموضع ذاكرة يحمل قيمة من نوع محدد.",
          en: "A name for a memory location holding a value of a specific type.",
        },
      },
      {
        term: "Initialization",
        termAr: "التهيئة",
        definition: {
          ar: "إعطاء المتغير قيمة أولى عند إعلانه.",
          en: "Giving a variable its first value at declaration.",
        },
      },
      {
        term: "sizeof",
        termAr: "عامل الحجم",
        definition: {
          ar: "يعطي حجم نوع أو متغير بالبايت وقت الترجمة.",
          en: "Gives a type's or variable's size in bytes at compile time.",
        },
      },
      {
        term: "Overflow",
        termAr: "الفيض",
        definition: {
          ar: "تجاوز قيمة حد النوع الأقصى فتلتف أو يصبح السلوك غير معرّف للموقّع.",
          en: "Exceeding a type's maximum so it wraps, or is undefined for signed types.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int students = 30;\n    double average = 87.5;\n    char grade = \'A\';\n    printf("Students: %d\\n", students);\n    printf("Average: %.1f\\n", average);\n    printf("Grade: %c\\n", grade);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ماذا يحدث لمتغير محلي بلا تهيئة؟",
        questionEn: "What happens to an uninitialized local variable?",
        optionsAr: [
          "يحمل قيمة عشوائية من بقايا الذاكرة",
          "يبدأ بصفر دائمًا",
          "يمنع التجميع",
          "يبدأ فارغًا آمنًا",
        ],
        optionsEn: [
          "It holds a random leftover memory value",
          "It always starts at zero",
          "It prevents compilation",
          "It starts safely empty",
        ],
        answer: 0,
        explanationAr: "لا قيمة افتراضية في C؛ هيّئ دائمًا.",
        explanationEn: "C has no default value; always initialize.",
      },
      {
        questionAr: "أي رمز طباعة للعدد العشري double؟",
        questionEn: "Which print code is for a double?",
        optionsAr: ["%d", "%f", "%c", "%s"],
        optionsEn: ["%d", "%f", "%c", "%s"],
        answer: 1,
        explanationAr: "%d للصحيح و%c للحرف و%s للنص و%f للعشري.",
        explanationEn: "%d integer, %c character, %s string, %f decimal.",
      },
      {
        questionAr: "لماذا نستخدم int32_t أحيانًا بدل int؟",
        questionEn: "Why use int32_t instead of int sometimes?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لأنه يقبل نصوصًا",
          "لضمان عرض ثابت 32 بت على كل المنصات",
          "لإلغاء الحاجة للتهيئة",
        ],
        optionsEn: [
          "Because it is always faster",
          "Because it accepts strings",
          "To guarantee a fixed 32-bit width on all platforms",
          "To remove the need to initialize",
        ],
        answer: 2,
        explanationAr:
          "حجم int يختلف بين المنصات؛ الأنواع ثابتة العرض تضمن الحجم.",
        explanationEn:
          "int's size varies by platform; fixed-width types guarantee the size.",
      },
      {
        questionAr: "ما فائدة const؟",
        questionEn: "What is const for?",
        optionsAr: [
          "تسريع الطباعة",
          "جعل المتغير عامًا",
          "حجز ذاكرة أكبر",
          "منع تعديل قيمة ثابتة وكشف الخطأ وقت الترجمة",
        ],
        optionsEn: [
          "Speeding up printing",
          "Making the variable global",
          "Reserving more memory",
          "Preventing changes to a constant and catching it at compile time",
        ],
        answer: 3,
        explanationAr: "المترجم يرفض أي إسناد لثابت.",
        explanationEn: "The compiler rejects any assignment to a constant.",
      },
    ],
  },
  {
    slug: "c-operators-expressions-conversions",
    titleAr: "العوامل والتعبيرات والتحويلات بين الأنواع",
    titleEn: "Operators, expressions, and type conversions",
    summaryAr:
      "الحساب في C: الجمع والطرح والضرب والقسمة الصحيحة وباقي القسمة، أولوية العوامل، الإسناد المركب والزيادة، والمقارنات والمنطق، والتحويلات الضمنية والصريحة التي تفاجئ المبتدئين.",
    summaryEn:
      "Arithmetic in C: addition, subtraction, multiplication, integer division and remainder, operator precedence, compound assignment and increment, comparisons and logic, and the implicit and explicit conversions that surprise beginners.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/c/language/operator_precedence",
    prerequisitesAr: ["المتغيرات والأنواع والأحجام."],
    prerequisitesEn: ["Variables, types, and sizes."],
    objectivesAr: [
      "استخدام العوامل الحسابية الخمسة وفهم القسمة الصحيحة وباقيها.",
      "تطبيق أولوية العوامل واستخدام الأقواس للوضوح لا للزينة.",
      "استخدام الإسناد المركب += و-= والزيادة ++ والنقصان -- بأمان.",
      "كتابة مقارنات == و!= و< و> وتعبيرات منطقية && و|| و!.",
      "التنبؤ بالتحويلات الضمنية واستخدام التحويل الصريح (cast) عند الحاجة.",
    ],
    objectivesEn: [
      "Use the five arithmetic operators and understand integer division and remainder.",
      "Apply operator precedence and use parentheses for clarity, not decoration.",
      "Use compound assignment +=, -= and increment ++, decrement -- safely.",
      "Write comparisons ==, !=, <, > and logical expressions &&, ||, !.",
      "Predict implicit conversions and use an explicit cast when needed.",
    ],
    explanationAr: [
      "العوامل الحسابية: + و- و* و/ و% (باقي القسمة). المفاجأة الأولى: قسمة عددين صحيحين في C صحيحة، فـ 17 / 5 تساوي 3 لا 3.4، والباقي 17 % 5 يساوي 2. باقي القسمة أداة قوية: x % 2 يختبر الزوجية، وx % 10 يعطي آخر رقم عشري. القسمة على صفر للصحيح تنهار وقت التشغيل، فافحص المقام قبل القسمة دائمًا.",
      "أولوية العوامل (Precedence) تشبه الرياضيات: الضرب والقسمة والباقي قبل الجمع والطرح، والأقواس تغيّر كل شيء. اكتب الأقواس للوضوح حتى لو لم تلزم؛ قارئ شيفرتك إنسان. الإسناد المركب `x += 3` اختصار `x = x + 3`، و`x++` يزيد واحدًا. احذر الخلط الأشهر: `=` إسناد و`==` مقارنة؛ كتابة `if (x = 5)` تُسند ثم تختبر، والمترجم يحذّر عنها مع -Wall.",
      "حين تختلط الأنواع في تعبير يحوّل C الأصغر إلى الأكبر تلقائيًا: int مع double يعطي double. لكن التحويل يحدث بعد حساب كل جزء بنوعه؛ `7 / 2` صحيحة قبل أن تصل إلى double. الحل التحويل الصريح (Cast): `(double)total / count` يحوّل أولًا فتصبح القسمة عشرية. التحويل من عشري إلى صحيح يقتطع الكسر ولا يقرّب: (int)3.9 تساوي 3.",
    ],
    explanationEn: [
      "The arithmetic operators: +, -, *, /, and % (remainder). The first surprise: dividing two integers in C is integer division, so 17 / 5 equals 3, not 3.4, and the remainder 17 % 5 equals 2. Remainder is a powerful tool: x % 2 tests evenness, and x % 10 gives the last decimal digit. Integer division by zero crashes at runtime, so always check the denominator first.",
      "Operator precedence resembles mathematics: multiplication, division, and remainder before addition and subtraction, and parentheses change everything. Write parentheses for clarity even when not required; your code's reader is human. Compound assignment `x += 3` abbreviates `x = x + 3`, and `x++` adds one. Beware the most famous mix-up: `=` assigns and `==` compares; writing `if (x = 5)` assigns then tests, and the compiler warns about it with -Wall.",
      "When types mix in an expression, C converts the smaller to the larger automatically: int with double gives double. But conversion happens after each part is computed in its own type; `7 / 2` is integer before reaching a double. The fix is an explicit cast: `(double)total / count` converts first, making the division decimal. Converting decimal to integer truncates the fraction, never rounds: (int)3.9 equals 3.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: العمليات الخمس",
          en: "Start here: the five operations",
        },
        paragraphs: {
          ar: [
            "مثال واحد يعرض العمليات كلها على الرقمين نفسيهما. توقّع كل نتيجة قبل التشغيل، خاصة القسمة والباقي.",
          ],
          en: [
            "One example shows all operations on the same two numbers. Predict each result before running, especially division and remainder.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int a = 17, b = 5;\n    printf("a + b = %d\\n", a + b);\n    printf("a - b = %d\\n", a - b);\n    printf("a * b = %d\\n", a * b);\n    printf("a / b = %d\\n", a / b);\n    printf("a %% b = %d\\n", a % b);\n    return 0;\n}\n',
          expectedOutput:
            "a + b = 22\na - b = 12\na * b = 85\na / b = 3\na % b = 2",
          explanation: {
            ar: "(1) `int a = 17, b = 5;` إعلان متغيرين في سطر واحد. (2) الجمع والطرح والضرب كما تتوقع. (3) `a / b` قسمة صحيحة: 3 والكسر يضيع. (4) `a % b` الباقي: 2 لأن 5×3=15 والباقي 2. (5) لطباعة علامة % نفسها نكتب %% في نص printf. غيّر b إلى 4 وتوقّع السطرين الأخيرين.",
            en: "(1) `int a = 17, b = 5;` declares two variables in one line. (2) Addition, subtraction, multiplication as expected. (3) `a / b` integer division: 3, the fraction is lost. (4) `a % b` the remainder: 2 because 5x3=15 with 2 left. (5) To print a literal % sign we write %% in the printf string. Change b to 4 and predict the last two lines.",
          },
        },
      },
      {
        title: {
          ar: "فخ القسمة الصحيحة وعلاجه بالتحويل",
          en: "The integer-division trap and its cast cure",
        },
        paragraphs: {
          ar: [
            "أشهر خطأ حسابي للمبتدئين: متوسط يخرج مقتطعًا لأن القسمة حدثت صحيحة قبل التحويل. المثال يعرض الخطأ والصواب معًا، ثم الإسناد المركب والزيادة.",
          ],
          en: [
            "The most famous beginner arithmetic bug: an average comes out truncated because division happened as integers before conversion. The example shows wrong and right together, then compound assignment and increment.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int total = 7, count = 2;\n    double wrong = total / count;\n    double right = (double)total / count;\n    printf("integer division first: %.1f\\n", wrong);\n    printf("cast first: %.1f\\n", right);\n    int x = 5;\n    x += 3;\n    x++;\n    printf("x = %d\\n", x);\n    return 0;\n}\n',
          expectedOutput: "integer division first: 3.0\ncast first: 3.5\nx = 9",
          explanation: {
            ar: "(1) `total / count` كلاهما int فالنتيجة 3 صحيحة، ثم تُخزن في double فتصبح 3.0 — الكسر ضاع قبل التخزين. (2) `(double)total` يحوّل total إلى عشري أولًا فتصبح القسمة عشرية: 3.5. (3) `x += 3` تجعل x تساوي 8، و`x++` تزيدها إلى 9.",
            en: "(1) `total / count` are both int so the result is integer 3, then stored in a double becoming 3.0 — the fraction was lost before storing. (2) `(double)total` converts total to decimal first, making the division decimal: 3.5. (3) `x += 3` makes x equal 8, and `x++` raises it to 9.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "= ليست ==",
          en: "= is not ==",
        },
        body: {
          ar: "الأولى إسناد والثانية مقارنة. داخل شرط، الإسناد الواحد خطأ صامت كلاسيكي يحذّر عنه gcc.",
          en: "The first assigns, the second compares. Inside a condition, a single = is a classic silent bug gcc warns about.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "القسمة على صفر تنهار",
          en: "Division by zero crashes",
        },
        body: {
          ar: "قسمة الصحيح على صفر تنهي البرنامج فورًا. افحص المقام قبل القسمة، خاصة إن جاء من مستخدم.",
          en: "Integer division by zero ends the program immediately. Check the denominator before dividing, especially if it came from a user.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "التحويل يقتطع ولا يقرّب",
          en: "Conversion truncates, never rounds",
        },
        body: {
          ar: "(int)3.9 تساوي 3 و(int)-3.9 تساوي -3. للتقريب استخدم round من math.h.",
          en: "(int)3.9 is 3 and (int)-3.9 is -3. For rounding use round from math.h.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "زوجي أم فردي؟",
          en: "Even or odd?",
        },
        prompt: {
          ar: "استخدم باقي القسمة لطباعة باقي قسمة 42 على 2 وباقي قسمة 43 على 2.",
          en: "Use remainder to print 42 mod 2 and 43 mod 2.",
        },
        requirements: {
          ar: ["استخدام % مرتين", "طباعة النتيجتين"],
          en: ["Use % twice", "Print both results"],
        },
        hint: {
          ar: "الباقي 0 يعني زوجيًا و1 يعني فرديًا.",
          en: "Remainder 0 means even, 1 means odd.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    printf("42 %% 2 = %d\\n", 42 % 2);\n    printf("43 %% 2 = %d\\n", 43 % 2);\n    return 0;\n}\n',
          explanation: {
            ar: "42 زوجي فباقيه 0، و43 فردي فباقيه 1.",
            en: "42 is even so remainder 0; 43 is odd so remainder 1.",
          },
        },
      },
      {
        title: {
          ar: "متوسط صحيح التحويل",
          en: "A correctly cast average",
        },
        prompt: {
          ar: "احسب متوسط 10 و15 و20 بتحويل صريح واطبعه برقمين عشريين.",
          en: "Compute the average of 10, 15, and 20 with an explicit cast and print it with two decimals.",
        },
        requirements: {
          ar: ["تحويل صريح قبل القسمة", "%.2f في الطباعة"],
          en: ["Explicit cast before division", "%.2f in printing"],
        },
        hint: {
          ar: "المجموع صحيح؛ حوّله إلى double قبل القسمة على 3.",
          en: "The sum is an integer; cast it to double before dividing by 3.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int sum = 10 + 15 + 20;\n    double average = (double)sum / 3;\n    printf("Average: %.2f\\n", average);\n    return 0;\n}\n',
          explanation: {
            ar: "المجموع 45، والتحويل يجعل القسمة عشرية فالنتيجة 15.00.",
            en: "The sum is 45; the cast makes division decimal, giving 15.00.",
          },
        },
      },
    ],
    takeawaysAr: [
      "قسمة الصحيحين صحيحة والباقي بـ %؛ افحص المقام قبل القسمة.",
      "الضرب والقسمة قبل الجمع والطرح، والأقواس للوضوح.",
      "= إسناد و== مقارنة، والخلط بينهما خطأ كلاسيكي.",
      "التحويل الصريح قبل القسمة ينقذ المتوسطات من الاقتطاع.",
    ],
    takeawaysEn: [
      "Integer division is integer and remainder is %; check the denominator first.",
      "Multiplication and division before addition and subtraction; parentheses for clarity.",
      "= assigns and == compares; mixing them is a classic bug.",
      "An explicit cast before division saves averages from truncation.",
    ],
    glossary: [
      {
        term: "Operator",
        termAr: "العامل",
        definition: {
          ar: "رمز ينفّذ عملية مثل + أو == أو %.",
          en: "A symbol performing an operation such as +, ==, or %.",
        },
      },
      {
        term: "Precedence",
        termAr: "الأولوية",
        definition: {
          ar: "ترتيب تنفيذ العوامل في تعبير واحد.",
          en: "The order operators execute in one expression.",
        },
      },
      {
        term: "Cast",
        termAr: "التحويل الصريح",
        definition: {
          ar: "طلب تحويل قيمة إلى نوع آخر بكتابة النوع بين قوسين.",
          en: "Requesting conversion of a value to another type by writing the type in parentheses.",
        },
      },
      {
        term: "Expression",
        termAr: "التعبير",
        definition: {
          ar: "تركيبة قيم وعوامل تُحسب إلى قيمة واحدة.",
          en: "A combination of values and operators computed into one value.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int a = 17, b = 5;\n    printf("a + b = %d\\n", a + b);\n    printf("a - b = %d\\n", a - b);\n    printf("a * b = %d\\n", a * b);\n    printf("a / b = %d\\n", a / b);\n    printf("a %% b = %d\\n", a % b);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ما قيمة 17 / 5 في C إن كانا صحيحين؟",
        questionEn: "What is 17 / 5 in C if both are integers?",
        optionsAr: ["3", "3.4", "2", "خطأ تجميع"],
        optionsEn: ["3", "3.4", "2", "Compile error"],
        answer: 0,
        explanationAr: "القسمة الصحيحة تقتطع الكسر؛ الباقي 2 بـ %.",
        explanationEn:
          "Integer division truncates; the remainder 2 comes from %.",
      },
      {
        questionAr: "ما قيمة 2 + 3 * 4؟",
        questionEn: "What is 2 + 3 * 4?",
        optionsAr: ["20", "14", "24", "9"],
        optionsEn: ["20", "14", "24", "9"],
        answer: 1,
        explanationAr: "الضرب أولًا: 3*4=12 ثم +2.",
        explanationEn: "Multiplication first: 3*4=12, then +2.",
      },
      {
        questionAr: "متوسط total/count خرج 3.0 بدل 3.5؛ السبب؟",
        questionEn: "The average total/count came out 3.0 not 3.5; why?",
        optionsAr: [
          "printf تقتطع دائمًا",
          "double لا يقبل الكسور",
          "القسمة حدثت صحيحة قبل التحويل إلى double",
          "المتغيرات غير مهيأة",
        ],
        optionsEn: [
          "printf always truncates",
          "double accepts no fractions",
          "Division happened as integers before converting to double",
          "Variables are uninitialized",
        ],
        answer: 2,
        explanationAr: "حوّل أحد الطرفين صراحة قبل القسمة.",
        explanationEn: "Cast one side explicitly before dividing.",
      },
      {
        questionAr: "ما الفرق بين = و==؟",
        questionEn: "What is the difference between = and ==?",
        optionsAr: [
          "كلاهما مقارنة",
          "= مقارنة و== إسناد",
          "لا فرق في C",
          "= إسناد و== مقارنة",
        ],
        optionsEn: [
          "Both compare",
          "= compares and == assigns",
          "No difference in C",
          "= assigns and == compares",
        ],
        answer: 3,
        explanationAr: "الخلط بينهما داخل الشرط خطأ صامت شهير.",
        explanationEn: "Mixing them inside a condition is a famous silent bug.",
      },
    ],
  },
];
