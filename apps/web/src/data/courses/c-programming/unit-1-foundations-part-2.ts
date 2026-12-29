import type { CourseLesson } from "@/data/course-types";

export const cUnit1Part2Lessons: CourseLesson[] = [
  {
    slug: "c-input-output-printf-scanf",
    titleAr: "الإدخال والإخراج: printf وscanf بأمان",
    titleEn: "Input and output: printf and scanf safely",
    summaryAr:
      "الحديث مع المستخدم: تنسيق printf بالعرض والدقة والمحاذاة، قراءة scanf مع علامة & وفحص قيمة إرجاعها، ولماذا scanf للنصوص خطرة وما البديل الآمن fgets.",
    summaryEn:
      "Talking to the user: printf formatting with width, precision, and alignment; reading with scanf, the & sign, and checking its return value; and why scanf for strings is dangerous and fgets is the safe alternative.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/c/io/fprintf",
    prerequisitesAr: ["المتغيرات والأنواع والعوامل."],
    prerequisitesEn: ["Variables, types, and operators."],
    objectivesAr: [
      "تنسيق مخرجات printf بالعرض والدقة والمحاذاة يمينًا ويسارًا.",
      "قراءة عدد بـ scanf مع فهم دور & وفحص قيمة الإرجاع.",
      "التمييز بين stdout وstderr ومتى تكتب لكل منهما.",
      "معرفة خطر scanf مع النصوص واستخدام fgets بديلًا آمنًا.",
      "التعامل مع إدخال فاسد دون انهيار أو حلقة لا نهائية.",
    ],
    objectivesEn: [
      "Format printf output with width, precision, and left/right alignment.",
      "Read a number with scanf, understanding & and checking the return value.",
      "Distinguish stdout from stderr and when to write to each.",
      "Know scanf's danger with strings and use fgets as the safe alternative.",
      "Handle invalid input without crashing or looping forever.",
    ],
    explanationAr: [
      "printf تطبع نصًا منسقًا: رموز مثل %d و%f و%c و%s تُستبدل بقيم تمررها بعد النص. بين % والحرف يمكنك تحديد العرض والدقة: `%8.1f` يعني عرضًا كليًا 8 خانات ورقمًا عشريًا واحدًا، و`%-8s` نصًا محاذى لليسار في 8 خانات. هكذا تبني جداول مرتبة في الطرفية. كل رمز يجب أن يطابق نوع القيمة الممررة، وإلا سلوك غير معرّف قد يطبع قمامة أو ينهار.",
      'scanf تقرأ من لوحة المفاتيح وفق رموز مشابهة، لكنها تحتاج عنوان المتغير لا قيمته: `scanf("%d", &age)` وعلامة & تعني «عنوان age في الذاكرة» لتعرف الدالة أين تكتب. scanf ترجع عدد العناصر التي قرأتها بنجاح؛ افحصه دائمًا: إن لم يكن 1 فالمستخدم أدخل شيئًا غير رقم، ومتغيرك لم يتغير. تجاهل الفحص هو باب أخطاء صامتة.',
      "للنصوص، scanf بـ %s بلا حد عرض تكتب فوق نهاية المصفوفة إن طال الإدخال — ثغرة أمنية كلاسيكية. البديل الآمن fgets التي تأخذ حجم المخزن فلا تتجاوزه أبدًا، وسنستخدمها من درس السلاسل فصاعدًا. وأخيرًا: المخرجات العادية تذهب إلى stdout ورسائل الخطأ إلى stderr عبر fprintf(stderr, ...)، فيستطيع المستخدم فصل النتائج عن الأخطاء عند إعادة التوجيه.",
    ],
    explanationEn: [
      "printf prints formatted text: codes like %d, %f, %c, and %s are replaced by values you pass after the string. Between % and the letter you can set width and precision: `%8.1f` means total width 8 with one decimal digit, and `%-8s` a left-aligned string in 8 columns. That is how you build tidy terminal tables. Every code must match the passed value's type, or undefined behavior may print garbage or crash.",
      "scanf reads from the keyboard with similar codes, but it needs the variable's address, not its value: `scanf(\"%d\", &age)`, where & means 'the address of age in memory' so the function knows where to write. scanf returns how many items it read successfully; always check it: if it is not 1, the user entered something non-numeric and your variable is unchanged. Ignoring the check invites silent bugs.",
      "For strings, scanf with %s and no width limit writes past the array's end if input is long — a classic security hole. The safe alternative is fgets, which takes the buffer size and never exceeds it; we will use it from the strings lesson onward. Finally: normal output goes to stdout and error messages to stderr via fprintf(stderr, ...), so users can separate results from errors when redirecting.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: اقرأ عمرًا واطبع عمر العام القادم",
          en: "Start here: read an age and print next year's",
        },
        paragraphs: {
          ar: [
            "شغّل البرنامج واكتب عمرك ثم Enter. جرّب أيضًا كتابة كلمة بدل الرقم ولاحظ رسالة الخطأ بدل الانهيار.",
          ],
          en: [
            "Run the program, type your age, and press Enter. Also try typing a word instead of a number and notice the error message instead of a crash.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int age = 0;\n    printf("Enter your age: ");\n    if (scanf("%d", &age) != 1) {\n        printf("Invalid input.\\n");\n        return 1;\n    }\n    printf("Next year you will be %d.\\n", age + 1);\n    return 0;\n}\n',
          expectedOutput: "Enter your age: Next year you will be 21.",
          explanation: {
            ar: '(1) `int age = 0;` تهيئة آمنة قبل القراءة. (2) printf بلا \\n تبقي المؤشر على السطر نفسه بجانب السؤال. (3) `scanf("%d", &age)` تقرأ عددًا وتكتبه في عنوان age؛ & ضرورية هنا. (4) فحص الإرجاع `!= 1` يعني فشل القراءة فنطبع خطأ ونرجع 1. (5) النجاح يطبع age + 1. المخرجات الحرفية بافتراض إدخال 20.',
            en: '(1) `int age = 0;` safe initialization before reading. (2) printf without \\n keeps the cursor on the same line beside the question. (3) `scanf("%d", &age)` reads a number and writes it at age\'s address; & is essential here. (4) Checking the return `!= 1` means reading failed, so we print an error and return 1. (5) Success prints age + 1. The literal output assumes input 20.',
          },
        },
      },
      {
        title: {
          ar: "تنسيق جدول وstderr",
          en: "Table formatting and stderr",
        },
        paragraphs: {
          ar: [
            "العرض والمحاذاة يصنعان جدولًا مقروءًا، وسطر stderr منفصل عن النتائج. لاحظ أن stderr يظهر على الشاشة أيضًا لكنه قناة مختلفة.",
          ],
          en: [
            "Width and alignment make a readable table, and the stderr line is separate from results. Note stderr also appears on screen but is a different channel.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    printf("|%-8s|%8s|\\n", "Name", "Score");\n    printf("|%-8s|%8.1f|\\n", "Sara", 92.5);\n    printf("|%-8s|%8.1f|\\n", "Omar", 87.0);\n    fflush(stdout);\n    fprintf(stderr, "This line goes to stderr.\\n");\n    return 0;\n}\n',
          expectedOutput:
            "|Name    |   Score|\n|Sara    |    92.5|\n|Omar    |    87.0|\nThis line goes to stderr.",
          explanation: {
            ar: "(1) `%-8s` نص يسار المحاذاة في 8 خانات. (2) `%8s` و`%8.1f` يمين المحاذاة في 8 خانات فتصطف الأعمدة. (3) `fprintf(stderr, ...)` يكتب في قناة الخطأ. جرّب إعادة التوجيه `./prog > out.txt` ولاحظ أن سطر stderr وحده يبقى على الشاشة.",
            en: "(1) `%-8s` left-aligns a string in 8 columns. (2) `%8s` and `%8.1f` right-align in 8 columns so columns line up. (3) `fprintf(stderr, ...)` writes to the error channel. Try redirecting `./prog > out.txt` and notice only the stderr line stays on screen.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نسيان & في scanf",
          en: "Forgetting & in scanf",
        },
        body: {
          ar: "scanf تحتاج العنوان لتكتب فيه؛ بلا & تمرر قيمة عشوائية كعنوان فينهار البرنامج أو يفسد الذاكرة.",
          en: "scanf needs the address to write into; without & you pass a random value as an address and the program crashes or corrupts memory.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "scanf للنصوص بلا حد",
          en: "Unbounded scanf for strings",
        },
        body: {
          ar: "%s بلا عرض أقصى فيض مخزن كلاسيكي. استخدم fgets دائمًا للنصوص.",
          en: "%s with no maximum width is a classic buffer overflow. Always use fgets for strings.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "رمز لا يطابق النوع",
          en: "A code mismatching the type",
        },
        body: {
          ar: "تمرير double إلى %d سلوك غير معرّف. طابق كل رمز مع نوع قيمته، وgcc يحذّر عن معظمها.",
          en: "Passing a double to %d is undefined behavior. Match every code to its value's type; gcc warns about most.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اقرأ رقمين واجمعهما",
          en: "Read two numbers and add them",
        },
        prompt: {
          ar: "اقرأ عددين صحيحين بـ scanf واحدة واطبع مجموعهما مع فحص الإرجاع.",
          en: "Read two integers with one scanf and print their sum, checking the return value.",
        },
        requirements: {
          ar: ["فحص أن الإرجاع يساوي 2", "طباعة المجموع"],
          en: ["Check the return equals 2", "Print the sum"],
        },
        hint: {
          ar: 'scanf("%d %d", &a, &b) ترجع 2 عند نجاح القراءتين.',
          en: 'scanf("%d %d", &a, &b) returns 2 when both reads succeed.',
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int a = 0, b = 0;\n    printf("Enter two numbers: ");\n    if (scanf("%d %d", &a, &b) != 2) {\n        printf("Invalid input.\\n");\n        return 1;\n    }\n    printf("Sum: %d\\n", a + b);\n    return 0;\n}\n',
          explanation: {
            ar: "قراءة واحدة لعنصرين، والفحص يضمن سلامتهما قبل الجمع.",
            en: "One read for two items, and the check guarantees both before adding.",
          },
        },
      },
      {
        title: {
          ar: "جدول أسعار منسق",
          en: "A formatted price table",
        },
        prompt: {
          ar: "اطبع منتجين وسعريهما في أعمدة محاذاة كما في مثال الدرس.",
          en: "Print two products and their prices in aligned columns as in the lesson example.",
        },
        requirements: {
          ar: ["محاذاة يسار للاسم ويمين للسعر", "رقمان عشريان للسعر"],
          en: ["Left-align name, right-align price", "Two decimals for price"],
        },
        hint: {
          ar: "استخدم %-10s و%8.2f.",
          en: "Use %-10s and %8.2f.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    printf("%-10s%8s\\n", "Item", "Price");\n    printf("%-10s%8.2f\\n", "Book", 12.5);\n    printf("%-10s%8.2f\\n", "Pen", 1.75);\n    return 0;\n}\n',
          explanation: {
            ar: "العرض الثابت يجعل الأعمدة تصطف مهما اختلفت الأطوال.",
            en: "Fixed width aligns columns whatever the lengths.",
          },
        },
      },
    ],
    takeawaysAr: [
      "printf تنسق بالعرض والدقة والمحاذاة، وكل رمز يطابق نوع قيمته.",
      "scanf تحتاج & وفحص قيمة إرجاعها دائمًا.",
      "النصوص تُقرأ بـ fgets لا scanf.",
      "الأخطاء إلى stderr والنتائج إلى stdout.",
    ],
    takeawaysEn: [
      "printf formats with width, precision, and alignment; every code matches its value's type.",
      "scanf needs & and always checking its return value.",
      "Strings are read with fgets, not scanf.",
      "Errors go to stderr, results to stdout.",
    ],
    glossary: [
      {
        term: "stdout",
        termAr: "المخرجات القياسية",
        definition: {
          ar: "قناة النتائج العادية للبرنامج.",
          en: "The program's normal results channel.",
        },
      },
      {
        term: "stderr",
        termAr: "مخرجات الخطأ",
        definition: {
          ar: "قناة رسائل الخطأ المنفصلة عن النتائج.",
          en: "The error-message channel, separate from results.",
        },
      },
      {
        term: "Format specifier",
        termAr: "رمز التنسيق",
        definition: {
          ar: "رمز مثل %d يحدد كيف تُطبع قيمة أو تُقرأ.",
          en: "A code like %d deciding how a value is printed or read.",
        },
      },
      {
        term: "Buffer overflow",
        termAr: "فيض المخزن",
        definition: {
          ar: "كتابة تتجاوز نهاية مصفوفة فتفسد ذاكرة مجاورة.",
          en: "Writing past an array's end, corrupting neighboring memory.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int age = 0;\n    printf("Enter your age: ");\n    if (scanf("%d", &age) != 1) {\n        printf("Invalid input.\\n");\n        return 1;\n    }\n    printf("Next year you will be %d.\\n", age + 1);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "لماذا نكتب &age في scanf؟",
        questionEn: "Why write &age in scanf?",
        optionsAr: [
          "لتمرير عنوان المتغير لتعرف الدالة أين تكتب",
          "لتحويله إلى نص",
          "لجعله ثابتًا",
          "للطباعة أسرع",
        ],
        optionsEn: [
          "To pass the variable's address so the function knows where to write",
          "To convert it to text",
          "To make it constant",
          "For faster printing",
        ],
        answer: 0,
        explanationAr: "scanf تكتب في الذاكرة فتحتاج العنوان لا القيمة.",
        explanationEn:
          "scanf writes into memory, so it needs the address, not the value.",
      },
      {
        questionAr: "scanf رجعت 0 عند قراءة عدد؛ ماذا يعني؟",
        questionEn:
          "scanf returned 0 when reading a number; what does it mean?",
        optionsAr: [
          "قُرئ العدد صفر بنجاح حتمًا",
          "فشلت القراءة والإدخال ليس رقمًا",
          "انتهى البرنامج",
          "المتغير أصبح صفرًا",
        ],
        optionsEn: [
          "The number zero was surely read",
          "Reading failed; the input is not a number",
          "The program ended",
          "The variable became zero",
        ],
        answer: 1,
        explanationAr: "الإرجاع عدد العناصر المقروءة بنجاح.",
        explanationEn: "The return is the count of successfully read items.",
      },
      {
        questionAr: "ما البديل الآمن لقراءة نص؟",
        questionEn: "What is the safe alternative for reading a string?",
        optionsAr: [
          "scanf بـ %s بلا حد",
          "gets",
          "fgets مع حجم المخزن",
          "printf",
        ],
        optionsEn: [
          "scanf with unbounded %s",
          "gets",
          "fgets with the buffer size",
          "printf",
        ],
        answer: 2,
        explanationAr:
          "fgets لا تتجاوز حجم المخزن أبدًا؛ gets محذوفة من المعيار لخطرها.",
        explanationEn:
          "fgets never exceeds the buffer; gets was removed from the standard for its danger.",
      },
      {
        questionAr: "أين تذهب رسائل الخطأ احترافيًا؟",
        questionEn: "Where do error messages professionally go?",
        optionsAr: [
          "stdout دائمًا",
          "ملف الشيفرة",
          "عنوان البرنامج",
          "stderr عبر fprintf",
        ],
        optionsEn: [
          "Always stdout",
          "The source file",
          "The program title",
          "stderr via fprintf",
        ],
        answer: 3,
        explanationAr: "فصل القنوات يسمح بإعادة توجيه النتائج وحدها.",
        explanationEn: "Separating channels lets results alone be redirected.",
      },
    ],
  },
  {
    slug: "c-conditions-branches",
    titleAr: "الشروط والتفرع: if وswitch والعامل الثلاثي",
    titleEn: "Conditions and branching: if, switch, and the ternary operator",
    summaryAr:
      "اتخاذ القرار في البرنامج: if وelse if وelse بترتيب من الأخص، switch للحالات الثابتة مع break، العامل الثلاثي للاختيارات القصيرة، وتركيب الشروط بـ && و|| مع قصر الدائرة.",
    summaryEn:
      "Decision-making in a program: if, else if, and else ordered most-specific first; switch for fixed cases with break; the ternary operator for short choices; and combining conditions with && and || plus short-circuiting.",
    duration: "75 دقيقة",
    source: "https://en.cppreference.com/w/c/language/if",
    prerequisitesAr: ["العوامل والمقارنات والإدخال والإخراج."],
    prerequisitesEn: ["Operators, comparisons, and input/output."],
    objectivesAr: [
      "كتابة سلاسل if / else if / else مرتبة من الأخص إلى الأعم.",
      "استخدام switch وcase وdefault وbreak دون سقوط غير مقصود.",
      "استخدام العامل الثلاثي ?: لاختيار قيمة قصير وواضح.",
      "تركيب الشروط بـ && و|| و! وفهم قصر الدائرة.",
      "تجنب فخ = بدل == وفخ الفاصلة المنقوطة بعد الشرط.",
    ],
    objectivesEn: [
      "Write if / else if / else chains ordered most-specific to most-general.",
      "Use switch, case, default, and break without unintended fall-through.",
      "Use the ternary ?: for a short, clear value choice.",
      "Combine conditions with &&, ||, ! and understand short-circuiting.",
      "Avoid the = instead of == trap and the semicolon-after-condition trap.",
    ],
    explanationAr: [
      "الشرط تعبير قيمته صفر (خطأ) أو غير صفر (صحيح). `if (score >= 90)` ينفّذ كتلته عند الصحة فقط، و`else if` يختبر شرطًا تاليًا، و`else` الأخيرة تلتقط الباقي. الترتيب حاسم: اختبر الأخص أولًا؛ لو بدأت بـ >= 50 لابتلعت كل الناجحين ولما وصلت إلى >= 90 أبدًا. ضع أقواسًا {} دائمًا حتى لجملة واحدة، فهي تمنع أخطاء إضافة سطر لاحقًا.",
      "switch تختار بناء على قيمة صحيحة واحدة مقابل حالات ثابتة case، وdefault للباقي. بلا break يستمر التنفيذ ساقطًا إلى الحالة التالية (Fall-through)؛ أحيانًا مقصود لتجميع حالات، وغالبًا خطأ. العامل الثلاثي `شرط ? قيمة_صحيحة : قيمة_خاطئة` يختار قيمة واحدة باختصار، مناسب للاختيارات القصيرة لا للمنطق المتفرع الطويل.",
      "ركّب الشروط: && تعني «و» و|| تعني «أو» و! تعني «ليس». التقييم قصير الدائرة (Short-circuit): في `a && b` إن كان a خطأ لا يُقيَّم b أصلًا، وفي `a || b` إن كان a صحيحًا لا يُقيَّم b. هذا يحميك: `if (p != NULL && *p > 0)` آمن لأن الجزء الثاني لا يعمل إلا عند وجود p. وفخان شهيران: `if (x = 5)` إسناد لا مقارنة، و`if (x > 0);` فاصلة منقوطة تجعل الجسم فارغًا.",
    ],
    explanationEn: [
      "A condition is an expression worth zero (false) or non-zero (true). `if (score >= 90)` runs its block only when true, `else if` tests a next condition, and a final `else` catches the rest. Order is decisive: test the most specific first; starting with >= 50 would swallow every passing score and never reach >= 90. Always use braces {} even for one statement; they prevent errors when adding a line later.",
      "switch chooses based on one integer value against constant case labels, with default for the rest. Without break, execution falls through into the next case; sometimes intended to group cases, usually a bug. The ternary operator `condition ? true_value : false_value` picks one value concisely, fit for short choices, not long branching logic.",
      "Combine conditions: && means 'and', || means 'or', ! means 'not'. Evaluation short-circuits: in `a && b`, if a is false, b is never evaluated; in `a || b`, if a is true, b is never evaluated. This protects you: `if (p != NULL && *p > 0)` is safe because the second part runs only when p exists. Two famous traps: `if (x = 5)` assigns instead of comparing, and `if (x > 0);` has a semicolon making the body empty.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: تقدير درجة بسلسلة شروط",
          en: "Start here: grading a score with a condition chain",
        },
        paragraphs: {
          ar: [
            "غيّر score إلى قيم مختلفة (95، 60، 40) وتوقّع التقدير قبل كل تشغيل، ولاحظ أن أول شرط صحيح يفوز ويُتخطى الباقي.",
          ],
          en: [
            "Change score to different values (95, 60, 40), predict the grade before each run, and notice the first true condition wins and the rest are skipped.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int score = 85;\n    if (score >= 90) {\n        printf("Excellent\\n");\n    } else if (score >= 75) {\n        printf("Very good\\n");\n    } else if (score >= 50) {\n        printf("Pass\\n");\n    } else {\n        printf("Fail\\n");\n    }\n    return 0;\n}\n',
          expectedOutput: "Very good",
          explanation: {
            ar: "(1) `score >= 90` خطأ لأن 85 أصغر. (2) `score >= 75` صحيح فيُطبع Very good. (3) بقية الفروع تُتخطى كلها رغم أن >= 50 صحيح أيضًا؛ أول فائز ينهي السلسلة. (4) لهذا الترتيب من الأعلى إلى الأدنى إلزامي هنا.",
            en: "(1) `score >= 90` is false because 85 is smaller. (2) `score >= 75` is true, printing Very good. (3) All remaining branches are skipped even though >= 50 is also true; the first winner ends the chain. (4) That is why ordering from highest to lowest is mandatory here.",
          },
        },
      },
      {
        title: {
          ar: "switch والعامل الثلاثي",
          en: "switch and the ternary operator",
        },
        paragraphs: {
          ar: [
            "حين تقارن قيمة واحدة بحالات ثابتة كثيرة، switch أوضح من سلسلة if طويلة. والعامل الثلاثي يختار نصًا بحسب العمر في سطر واحد.",
          ],
          en: [
            "When comparing one value against many fixed cases, switch is clearer than a long if chain. The ternary picks a text by age in one line.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int day = 3;\n    switch (day) {\n        case 1: printf("Monday\\n"); break;\n        case 2: printf("Tuesday\\n"); break;\n        case 3: printf("Wednesday\\n"); break;\n        default: printf("Another day\\n"); break;\n    }\n    int age = 20;\n    printf("%s\\n", age >= 18 ? "Adult" : "Minor");\n    return 0;\n}\n',
          expectedOutput: "Wednesday\nAdult",
          explanation: {
            ar: '(1) `switch (day)` يقفز إلى case المطابقة لقيمة day وهي 3. (2) `break` يخرج من switch؛ بدونه لاستمر الطبع إلى default. (3) `age >= 18 ? "Adult" : "Minor"` يختار Adult لأن الشرط صحيح، و%s تطبع النص المختار.',
            en: '(1) `switch (day)` jumps to the case matching day\'s value, 3. (2) `break` exits the switch; without it printing would continue into default. (3) `age >= 18 ? "Adult" : "Minor"` picks Adult because the condition is true, and %s prints the chosen string.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ترتيب الشروط يبتلع الحالات",
          en: "Condition order swallows cases",
        },
        body: {
          ar: "شرط عام قبل خاص يجعل الخاص ميتًا لا يُصل إليه. رتّب من الأخص إلى الأعم دائمًا.",
          en: "A general condition before a specific one makes the specific dead code. Always order most-specific first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان break في switch",
          en: "Forgetting break in switch",
        },
        body: {
          ar: "السقوط للحالة التالية صامت ولا يحذّر عنه دائمًا. ضع break في نهاية كل case إلا قصدًا موثقًا.",
          en: "Falling into the next case is silent and not always warned about. End every case with break unless intentionally documented.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "فاصلة منقوطة بعد if",
          en: "Semicolon after if",
        },
        body: {
          ar: "`if (x > 0); { ... }` يجعل الكتلة تعمل دائمًا لأن جسم الشرط فارغ. لا فاصلة بعد قوس الشرط.",
          en: "`if (x > 0); { ... }` makes the block always run because the condition's body is empty. No semicolon after the condition's parenthesis.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تصنيف حرارة",
          en: "Temperature classification",
        },
        prompt: {
          ar: "صنّف حرارة 30 إلى: بارد أقل من 10، معتدل أقل من 25، حار غير ذلك.",
          en: "Classify a temperature of 30: cold below 10, mild below 25, hot otherwise.",
        },
        requirements: {
          ar: ["سلسلة if مرتبة", "طباعة التصنيف"],
          en: ["Ordered if chain", "Print the classification"],
        },
        hint: {
          ar: "ابدأ بالأصغر حدًا.",
          en: "Start with the smallest threshold.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int temp = 30;\n    if (temp < 10) {\n        printf("Cold\\n");\n    } else if (temp < 25) {\n        printf("Mild\\n");\n    } else {\n        printf("Hot\\n");\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "30 لا تحقق الشرطين الأولين فتسقط في else: حار.",
            en: "30 meets neither first condition, so it falls to else: Hot.",
          },
        },
      },
      {
        title: {
          ar: "زوجي بالثلاثي",
          en: "Even with the ternary",
        },
        prompt: {
          ar: "اطبع Even أو Odd للرقم 7 باستخدام العامل الثلاثي وباقي القسمة.",
          en: "Print Even or Odd for 7 using the ternary operator and remainder.",
        },
        requirements: {
          ar: ["عامل ثلاثي واحد", "% 2 للاختبار"],
          en: ["One ternary", "% 2 for the test"],
        },
        hint: {
          ar: "الباقي 0 يعني زوجيًا.",
          en: "Remainder 0 means even.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int n = 7;\n    printf("%s\\n", n % 2 == 0 ? "Even" : "Odd");\n    return 0;\n}\n',
          explanation: {
            ar: "7 % 2 يساوي 1 فالشرط خطأ ويُختار Odd.",
            en: "7 % 2 is 1, so the condition is false and Odd is chosen.",
          },
        },
      },
    ],
    takeawaysAr: [
      "رتّب شروط else if من الأخص إلى الأعم وأقواس دائمًا.",
      "switch للحالات الثابتة وbreak في نهاية كل case.",
      "الثلاثي لاختيار قيمة قصير، و&& و|| قصيرا الدائرة يحميان الفحوص.",
      "احذر = بدل == والفاصلة المنقوطة بعد الشرط.",
    ],
    takeawaysEn: [
      "Order else if conditions most-specific first, with braces always.",
      "switch for fixed cases, break at the end of every case.",
      "Ternary for short value choices; short-circuit && and || protect checks.",
      "Beware = instead of == and a semicolon after the condition.",
    ],
    glossary: [
      {
        term: "Condition",
        termAr: "الشرط",
        definition: {
          ar: "تعبير قيمته صفر خطأ وغير الصفر صحيح.",
          en: "An expression worth zero for false, non-zero for true.",
        },
      },
      {
        term: "Fall-through",
        termAr: "السقوط",
        definition: {
          ar: "استمرار تنفيذ switch إلى الحالة التالية بلا break.",
          en: "switch execution continuing into the next case without break.",
        },
      },
      {
        term: "Short-circuit",
        termAr: "قصر الدائرة",
        definition: {
          ar: "توقف تقييم && أو || متى حُسمت النتيجة.",
          en: "&& or || evaluation stopping once the result is decided.",
        },
      },
      {
        term: "Ternary operator",
        termAr: "العامل الثلاثي",
        definition: {
          ar: "?: يختار قيمة من اثنتين بحسب شرط.",
          en: "?: picks one of two values by a condition.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int score = 85;\n    if (score >= 90) {\n        printf("Excellent\\n");\n    } else if (score >= 75) {\n        printf("Very good\\n");\n    } else if (score >= 50) {\n        printf("Pass\\n");\n    } else {\n        printf("Fail\\n");\n    }\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "score=85 وسلسلة تبدأ بـ >=50 ثم >=75؛ ما المشكلة؟",
        questionEn:
          "score=85 and a chain starting >=50 then >=75; what is the problem?",
        optionsAr: [
          "الشرط العام يفوز أولًا فلا يُصل إلى الأخص",
          "خطأ تجميع",
          "لا مشكلة إطلاقًا",
          "يطبع الاثنين",
        ],
        optionsEn: [
          "The general condition wins first, so the specific is never reached",
          "Compile error",
          "No problem at all",
          "Both print",
        ],
        answer: 0,
        explanationAr: "أول شرط صحيح ينهي السلسلة؛ رتّب من الأخص.",
        explanationEn:
          "The first true condition ends the chain; order most-specific first.",
      },
      {
        questionAr: "ماذا يحدث بلا break في case؟",
        questionEn: "What happens without break in a case?",
        optionsAr: [
          "يخرج من البرنامج",
          "يستمر التنفيذ إلى الحالة التالية",
          "خطأ ربط",
          "يعود للبداية",
        ],
        optionsEn: [
          "It exits the program",
          "Execution continues into the next case",
          "Link error",
          "It returns to the start",
        ],
        answer: 1,
        explanationAr: "السقوط سلوك افتراضي في switch.",
        explanationEn: "Fall-through is switch's default behavior.",
      },
      {
        questionAr: "في p != NULL && *p > 0 لماذا الترتيب آمن؟",
        questionEn: "In p != NULL && *p > 0 why is the order safe?",
        optionsAr: [
          "المترجم يعيد الترتيب",
          "NULL يساوي صفرًا دائمًا فيطبع",
          "قصر الدائرة يمنع تقييم الثاني إن فشل الأول",
          "لا أمان فيه",
        ],
        optionsEn: [
          "The compiler reorders",
          "NULL always equals zero so it prints",
          "Short-circuiting prevents evaluating the second if the first fails",
          "It is not safe",
        ],
        answer: 2,
        explanationAr: "&& يتوقف عند أول خطأ.",
        explanationEn: "&& stops at the first false.",
      },
      {
        questionAr: "if (x = 5) ماذا تفعل؟",
        questionEn: "What does if (x = 5) do?",
        optionsAr: [
          "تقارن x بـ 5",
          "خطأ تجميع دائمًا",
          "تزيد x خمسًا",
          "تُسند 5 إلى x ثم تختبرها صحيحة دائمًا",
        ],
        optionsEn: [
          "Compares x with 5",
          "Always a compile error",
          "Adds five to x",
          "Assigns 5 to x then tests it, always true",
        ],
        answer: 3,
        explanationAr: "= إسناد و== مقارنة؛ gcc يحذّر.",
        explanationEn: "= assigns, == compares; gcc warns.",
      },
    ],
  },
  {
    slug: "c-loops-iteration",
    titleAr: "الحلقات: for وwhile وdo-while وbreak وcontinue",
    titleEn: "Loops: for, while, do-while, break, and continue",
    summaryAr:
      "التكرار المنضبط: for للعدّ المعروف، while لشرط مفتوح، do-while لتنفيذ واحد على الأقل، break وcontinue للتحكم، والحلقات المتداخلة، وتجنب الحلقة اللانهائية وأخطاء الحدود.",
    summaryEn:
      "Disciplined repetition: for for known counts, while for open conditions, do-while for at least one run, break and continue for control, nested loops, and avoiding infinite loops and boundary errors.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/c/language/for",
    prerequisitesAr: ["الشروط والتفرع والعوامل."],
    prerequisitesEn: ["Conditions, branching, and operators."],
    objectivesAr: [
      "كتابة for بتهيئة وشرط وخطوة وفهم ترتيب تنفيذها.",
      "اختيار while حين لا تعرف عدد التكرارات مسبقًا.",
      "استخدام do-while لضمان تنفيذ واحد على الأقل كقوائم الإدخال.",
      "التحكم بـ break للخروج وcontinue للتخطي بوعي.",
      "تجنب أخطاء الحدود: < مقابل <= والحلقات اللانهائية.",
    ],
    objectivesEn: [
      "Write for with initialization, condition, and step, understanding execution order.",
      "Choose while when the repetition count is not known ahead.",
      "Use do-while to guarantee at least one run, as in input menus.",
      "Control with break to exit and continue to skip, deliberately.",
      "Avoid boundary errors: < versus <= and infinite loops.",
    ],
    explanationAr: [
      "حلقة for تجمع ثلاثة أجزاء: تهيئة مرة واحدة (`int i = 1`)، شرط يُختبر قبل كل تكرار (`i <= 5`)، وخطوة بعد كل تكرار (`i++`). هي اختيارك حين تعرف عدد المرات أو تعدّ عبر مدى. المتغير المعلن داخلها يعيش فيها فقط. خطأ الحدود الأشهر: الخلط بين < و<= فيزيد التكرار مرة أو ينقص؛ اختبر دائمًا أول قيمة وآخرها ذهنيًا.",
      "while تختبر الشرط قبل كل تكرار وتناسب المجهول العدد: اقرأ حتى نهاية الإدخال، قسّم حتى تصل إلى 1. مسؤوليتك أن يتقدم شيء داخل الحلقة نحو إنهاء الشرط، وإلا حلقة لانهائية تجمّد البرنامج (Ctrl+C للخروج). do-while تنفّذ الجسم مرة ثم تختبر، فتناسب القوائم: اعرض واقرأ ثم قرر التكرار.",
      "break يخرج من الحلقة فورًا، وcontinue يتخطى بقية التكرار الحالي إلى التالي. استخدمهما بوضوح لا كقفزات غامضة. الحلقات المتداخلة (حلقة داخل حلقة) تصنع جداول وشبكات: الخارجية صفوف والداخلية أعمدة، وكلفتهما حاصل ضرب التكرارات، فانتبه حين تكبر الأحجام.",
    ],
    explanationEn: [
      "A for loop gathers three parts: initialization once (`int i = 1`), a condition tested before each repetition (`i <= 5`), and a step after each (`i++`). It is your choice when you know the count or count across a range. A variable declared inside lives only there. The most famous boundary error: mixing < and <=, repeating once too many or too few; always mentally test the first and last values.",
      "while tests the condition before each repetition and fits unknown counts: read until input ends, divide until reaching 1. Your responsibility is that something inside progresses toward ending the condition, or an infinite loop freezes the program (Ctrl+C to escape). do-while runs the body once then tests, fitting menus: show, read, then decide to repeat.",
      "break exits the loop immediately; continue skips the rest of the current repetition to the next. Use them clearly, not as mysterious jumps. Nested loops (a loop inside a loop) make tables and grids: the outer is rows, the inner columns, and their cost is the product of repetitions, so watch out as sizes grow.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: جمع 1 إلى 5 بتتبع ظاهر",
          en: "Start here: summing 1 to 5 with a visible trace",
        },
        paragraphs: {
          ar: [
            "كل تكرار يطبع i والمجموع الجاري، فترى الحلقة تعمل خطوة خطوة بدل نتيجة نهائية غامضة.",
          ],
          en: [
            "Each repetition prints i and the running sum, so you see the loop work step by step instead of a mysterious final result.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum += i;\n        printf("i=%d sum=%d\\n", i, sum);\n    }\n    printf("Total: %d\\n", sum);\n    return 0;\n}\n',
          expectedOutput:
            "i=1 sum=1\ni=2 sum=3\ni=3 sum=6\ni=4 sum=10\ni=5 sum=15\nTotal: 15",
          explanation: {
            ar: "(1) `int sum = 0;` المجمّع يبدأ من صفر قبل الحلقة. (2) `for (int i = 1; i <= 5; i++)`: ابدأ i=1، كرر ما دام i لا يتجاوز 5، وزد i بعد كل مرة. (3) `sum += i;` أضف i الحالي للمجموع. (4) الطباعة داخل الحلقة تُظهر التتبع، وبعدها النتيجة النهائية. غيّر الحد إلى 10 وتوقّع المجموع (55).",
            en: "(1) `int sum = 0;` the accumulator starts at zero before the loop. (2) `for (int i = 1; i <= 5; i++)`: start i=1, repeat while i does not exceed 5, increment i after each. (3) `sum += i;` adds current i to the sum. (4) Printing inside shows the trace; after it, the final result. Change the limit to 10 and predict the sum (55).",
          },
        },
      },
      {
        title: {
          ar: "while مفتوحة وbreak وcontinue",
          en: "Open-ended while, break, and continue",
        },
        paragraphs: {
          ar: [
            "مسألة كولاتز: إن كان العدد زوجيًا اقسمه على 2 وإلا اضربه في 3 وزد 1، وكرر حتى 1. لا نعرف عدد الخطوات مسبقًا فـ while هي الأداة. ثم حلقة تعرض break وcontinue معًا.",
          ],
          en: [
            "The Collatz problem: if even divide by 2, else multiply by 3 and add 1, repeat until 1. We do not know the step count ahead, so while is the tool. Then a loop showing break and continue together.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int n = 27;\n    int steps = 0;\n    while (n != 1) {\n        if (n % 2 == 0) {\n            n = n / 2;\n        } else {\n            n = 3 * n + 1;\n        }\n        steps++;\n    }\n    printf("Steps to reach 1: %d\\n", steps);\n    for (int i = 1; i <= 10; i++) {\n        if (i % 2 == 0) continue;\n        if (i > 7) break;\n        printf("%d ", i);\n    }\n    printf("\\n");\n    return 0;\n}\n',
          expectedOutput: "Steps to reach 1: 111\n1 3 5 7 ",
          explanation: {
            ar: "(1) `while (n != 1)` تكرر حتى يصل n إلى 1، وكل تكرار يغيّر n فيتقدم نحو النهاية. (2) `steps++` تعدّ الخطوات: 111 خطوة للبدء من 27. (3) في الحلقة الثانية: continue يتخطى الزوجي، وbreak يوقف عند تجاوز 7، فتُطبع الأعداد الفردية حتى 7.",
            en: "(1) `while (n != 1)` repeats until n reaches 1, and each repetition changes n, progressing toward the end. (2) `steps++` counts steps: 111 from 27. (3) In the second loop, continue skips evens and break stops past 7, printing odd numbers up to 7.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حلقة لا تتقدم نحو النهاية",
          en: "A loop that never progresses",
        },
        body: {
          ar: "إن لم يتغير متغير الشرط داخل while فلن تنتهي. اسأل دائمًا: ما الذي يقربني من الخروج كل تكرار؟",
          en: "If the condition variable never changes inside while, it never ends. Always ask: what moves me toward exit each repetition?",
        },
      },
      {
        kind: "note",
        title: {
          ar: "< مقابل <=",
          en: "< versus <=",
        },
        body: {
          ar: "i < 5 يكرر 1..4 وi <= 5 يكرر 1..5. اختبر أول وآخر قيمة قبل التشغيل.",
          en: "i < 5 repeats 1..4 and i <= 5 repeats 1..5. Test first and last values before running.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "المجمّع قبل الحلقة لا داخلها",
          en: "Accumulator before the loop, not inside",
        },
        body: {
          ar: "تعريف sum داخل الحلقة يصفّره كل تكرار. عرّفه وهيّئه قبلها وحدّثه داخلها.",
          en: "Defining sum inside the loop resets it every repetition. Define and initialize before, update inside.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جدول ضرب 3",
          en: "Multiplication table of 3",
        },
        prompt: {
          ar: "اطبع جدول ضرب 3 من 1 إلى 5 بصيغة 3 x i = النتيجة.",
          en: "Print the 3 times table from 1 to 5 as 3 x i = result.",
        },
        requirements: {
          ar: ["حلقة for من 1 إلى 5", "طباعة منسقة"],
          en: ["for loop 1 to 5", "Formatted printing"],
        },
        hint: {
          ar: "النتيجة 3 * i داخل printf.",
          en: "The result 3 * i inside printf.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    for (int i = 1; i <= 5; i++) {\n        printf("3 x %d = %d\\n", i, 3 * i);\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "كل تكرار يطبع سطرًا بقيمة i الحالية.",
            en: "Each repetition prints a line with the current i.",
          },
        },
      },
      {
        title: {
          ar: "عدّ تنازلي بـ while",
          en: "Countdown with while",
        },
        prompt: {
          ar: "عدّ من 5 إلى 1 بـ while ثم اطبع Liftoff.",
          en: "Count from 5 down to 1 with while, then print Liftoff.",
        },
        requirements: {
          ar: ["شرط n >= 1", "إنقاص داخل الحلقة"],
          en: ["Condition n >= 1", "Decrement inside the loop"],
        },
        hint: {
          ar: "n-- بعد الطباعة حتى لا تنسى التقدم.",
          en: "n-- after printing so progress is not forgotten.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int n = 5;\n    while (n >= 1) {\n        printf("%d\\n", n);\n        n--;\n    }\n    printf("Liftoff!\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "حين يصل n إلى 0 يفشل الشرط فتخرج الحلقة وتُطبع Liftoff.",
            en: "When n reaches 0 the condition fails, the loop exits, and Liftoff prints.",
          },
        },
      },
    ],
    takeawaysAr: [
      "for للعدّ المعروف، while للمجهول، do-while لمرة على الأقل.",
      "كل حلقة يجب أن تتقدم نحو شرط خروجها.",
      "break يخرج وcontinue يتخطى، واختبر حدود < و<=.",
      "المجمّعات تُهيأ قبل الحلقة وتُحدّث داخلها.",
    ],
    takeawaysEn: [
      "for for known counts, while for unknown, do-while for at least once.",
      "Every loop must progress toward its exit condition.",
      "break exits and continue skips; test < and <= boundaries.",
      "Accumulators initialize before the loop and update inside it.",
    ],
    glossary: [
      {
        term: "Loop",
        termAr: "الحلقة",
        definition: {
          ar: "تكرار كتلة شيفرة ما دام شرط صحيحًا.",
          en: "Repeating a code block while a condition holds.",
        },
      },
      {
        term: "Iteration",
        termAr: "التكرار",
        definition: {
          ar: "تنفيذ واحد لجسم الحلقة.",
          en: "One execution of the loop body.",
        },
      },
      {
        term: "Accumulator",
        termAr: "المجمّع",
        definition: {
          ar: "متغير يجمع نتيجة عبر التكرارات.",
          en: "A variable collecting a result across repetitions.",
        },
      },
      {
        term: "Infinite loop",
        termAr: "الحلقة اللانهائية",
        definition: {
          ar: "حلقة لا يتحقق شرط خروجها أبدًا.",
          en: "A loop whose exit condition never becomes true.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int sum = 0;\n    for (int i = 1; i <= 5; i++) {\n        sum += i;\n        printf("i=%d sum=%d\\n", i, sum);\n    }\n    printf("Total: %d\\n", sum);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "متى تختار while بدل for؟",
        questionEn: "When choose while over for?",
        optionsAr: [
          "حين لا تعرف عدد التكرارات مسبقًا",
          "حين تعدّ من 1 إلى 10",
          "دائمًا، for ملغاة",
          "للطباعة فقط",
        ],
        optionsEn: [
          "When the repetition count is not known ahead",
          "When counting 1 to 10",
          "Always; for is deprecated",
          "For printing only",
        ],
        answer: 0,
        explanationAr: "for للمدى المعروف وwhile للشرط المفتوح.",
        explanationEn: "for for known ranges, while for open conditions.",
      },
      {
        questionAr: "for (int i = 1; i < 5; i++) كم تكرارًا؟",
        questionEn: "for (int i = 1; i < 5; i++) how many repetitions?",
        optionsAr: ["5", "4", "3", "لا نهائي"],
        optionsEn: ["5", "4", "3", "Infinite"],
        answer: 1,
        explanationAr: "i تأخذ 1،2،3،4 وتتوقف عند 5.",
        explanationEn: "i takes 1,2,3,4 and stops at 5.",
      },
      {
        questionAr: "ما الفرق بين break وcontinue؟",
        questionEn: "Difference between break and continue?",
        optionsAr: [
          "كلاهما يخرج",
          "continue يخرج وbreak يتخطى",
          "break يخرج من الحلقة وcontinue يتخطى للتكرار التالي",
          "لا فرق",
        ],
        optionsEn: [
          "Both exit",
          "continue exits, break skips",
          "break exits the loop, continue skips to the next repetition",
          "No difference",
        ],
        answer: 2,
        explanationAr: "break إنهاء وcontinue تخطٍّ جزئي.",
        explanationEn: "break ends, continue partially skips.",
      },
      {
        questionAr: "حلقة while تجمّد البرنامج؛ السبب الأرجح؟",
        questionEn: "A while loop freezes the program; likeliest cause?",
        optionsAr: [
          "printf بطيئة",
          "الذاكرة ممتلئة حتمًا",
          "المترجم معطوب",
          "لا شيء داخلها يغيّر متغير الشرط نحو الخروج",
        ],
        optionsEn: [
          "printf is slow",
          "Memory is surely full",
          "The compiler is broken",
          "Nothing inside changes the condition variable toward exit",
        ],
        answer: 3,
        explanationAr: "بلا تقدم نحو النهاية تدور للأبد.",
        explanationEn: "Without progress toward the end it spins forever.",
      },
    ],
  },
  {
    slug: "c-functions-calculator-project",
    titleAr: "الدوال ومشروع آلة حاسبة: تنظيم الشيفرة من البداية",
    titleEn:
      "Functions and a calculator project: organizing code from the start",
    summaryAr:
      "الدوال بمعاملات وقيم إرجاع ونطاق محلي وتمرير بالقيمة، النماذج الأولية، وتفكيك مشكلة إلى دوال صغيرة، ونختم الوحدة بمشروع آلة حاسبة آمنة من القسمة على صفر.",
    summaryEn:
      "Functions with parameters, return values, local scope, and pass-by-value; prototypes; decomposing a problem into small functions; and we close the unit with a calculator project safe from division by zero.",
    duration: "90 دقيقة",
    source: "https://en.cppreference.com/w/c/language/functions",
    prerequisitesAr: ["الحلقات والشروط والعوامل والإدخال والإخراج."],
    prerequisitesEn: ["Loops, conditions, operators, and input/output."],
    objectivesAr: [
      "تعريف دالة بمعاملات وأنواع إرجاع واستدعاؤها بوسائط.",
      "فهم النطاق المحلي: متغيرات الدالة لا تُرى خارجها.",
      "فهم التمرير بالقيمة: الدالة تعمل على نسخة لا على الأصل.",
      "استخدام نموذج أولي (Prototype) لتعريف الدالة بعد main.",
      "تفكيك مشروع آلة حاسبة إلى دوال صغيرة قابلة للاختبار.",
    ],
    objectivesEn: [
      "Define a function with parameters and a return type and call it with arguments.",
      "Understand local scope: a function's variables are invisible outside it.",
      "Understand pass-by-value: the function works on a copy, not the original.",
      "Use a prototype to define a function after main.",
      "Decompose a calculator project into small testable functions.",
    ],
    explanationAr: [
      "الدالة (Function) وحدة شيفرة مسماة: نوع إرجاع، اسم، معاملات بين قوسين، وجسم. `int add(int a, int b)` تعد بإرجاع int وتستقبل عددين. الاستدعاء `add(3, 4)` ينسخ القيمتين إلى المعاملين، ينفّذ الجسم، و`return` يعيد النتيجة ويخرج فورًا. دالة لا ترجع شيئًا نوعها void. فوائد الدوال: إعادة استخدام، أسماء تشرح القصد، واختبار كل قطعة وحدها.",
      "النطاق (Scope) حدود رؤية الاسم: متغير معلن داخل دالة محلي لا يوجد خارجها، ومعاملان بنفس الاسم في دالتين مختلفين لا علاقة بينهما. التمرير في C دائمًا بالقيمة (Pass by Value): الدالة تستلم نسخة، فتعديل المعامل داخلها لا يمس متغير المستدعي. حين نحتاج تعديل الأصل نمرر عنوانه بمؤشر، وهو موضوع الوحدة التالية بعمق.",
      "المترجم يقرأ من الأعلى: استدعاء دالة غير معروفة خطأ. الحل تعريفها قبل المستدعي، أو نموذج أولي (Prototype) سطر واحد يعلن توقيعها `int add(int, int);` ثم تعريفها لاحقًا أينما شئت. مشروع الوحدة: آلة حاسبة بدالة apply تستقبل رقمين وعاملًا وترجع النتيجة مع حماية القسمة على صفر، وmain تختبرها بحالات معروفة النتائج.",
    ],
    explanationEn: [
      "A function is a named code unit: return type, name, parameters in parentheses, and a body. `int add(int a, int b)` promises to return an int and receives two numbers. The call `add(3, 4)` copies the values into the parameters, runs the body, and `return` sends back the result and exits immediately. A function returning nothing has type void. Benefits: reuse, names that explain intent, and testing each piece alone.",
      "Scope is the boundary of a name's visibility: a variable declared inside a function is local and does not exist outside it, and same-named parameters in two functions are unrelated. Passing in C is always by value: the function receives a copy, so modifying a parameter inside never touches the caller's variable. When we need to modify the original we pass its address with a pointer, the next unit's deep topic.",
      "The compiler reads top-down: calling an unknown function is an error. The fix is defining it before the caller, or a prototype, one line declaring its signature `int add(int, int);`, then defining it later wherever you like. The unit project: a calculator with an apply function taking two numbers and an operator, returning the result with division-by-zero protection, and main testing it with known-result cases.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: دالتان واستدعاءان",
          en: "Start here: two functions, two calls",
        },
        paragraphs: {
          ar: [
            "دالة تجمع ودالة تحسب متوسطًا. لاحظ أن average تقسم على 2.0 العشرية لا 2 حتى لا تقع في فخ القسمة الصحيحة من درس العوامل.",
          ],
          en: [
            "One function adds, one averages. Notice average divides by decimal 2.0, not 2, avoiding the integer-division trap from the operators lesson.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\ndouble average(int a, int b) {\n    return (a + b) / 2.0;\n}\n\nint main(void) {\n    printf("add: %d\\n", add(3, 4));\n    printf("average: %.1f\\n", average(3, 4));\n    return 0;\n}\n',
          expectedOutput: "add: 7\naverage: 3.5",
          explanation: {
            ar: "(1) `int add(int a, int b)` تعريف: يرجع int ويأخذ عددين. (2) `return a + b;` يحسب ويعيد ويخرج. (3) `average` ترجع double وتقسم على 2.0 فالنتيجة عشرية 3.5. (4) في main الاستدعاء داخل printf: تُحسب الدالة أولًا ثم تُطبع نتيجتها. أضف دالة subtract بنفس النمط واختبرها.",
            en: "(1) `int add(int a, int b)` definition: returns int, takes two numbers. (2) `return a + b;` computes, returns, exits. (3) `average` returns double and divides by 2.0, giving decimal 3.5. (4) In main the call sits inside printf: the function computes first, then its result prints. Add a subtract function in the same pattern and test it.",
          },
        },
      },
      {
        title: {
          ar: "مشروع الوحدة: آلة حاسبة آمنة",
          en: "Unit project: a safe calculator",
        },
        paragraphs: {
          ar: [
            "دالة واحدة apply تختار العملية بـ switch وتحمي القسمة على صفر بالعامل الثلاثي. main تختبر العمليات الأربع وحالة الصفر؛ نتائج معروفة مسبقًا هي أبسط اختبار.",
          ],
          en: [
            "One apply function chooses the operation with switch and guards division by zero with the ternary. main tests the four operations and the zero case; known results are the simplest test.",
          ],
        },
        code: {
          language: "c",
          snippet:
            "#include <stdio.h>\n\ndouble apply(double a, double b, char op) {\n    switch (op) {\n        case '+': return a + b;\n        case '-': return a - b;\n        case '*': return a * b;\n        case '/': return b != 0 ? a / b : 0;\n        default: return 0;\n    }\n}\n\nint main(void) {\n    printf(\"10 + 4 = %.1f\\n\", apply(10, 4, '+'));\n    printf(\"10 - 4 = %.1f\\n\", apply(10, 4, '-'));\n    printf(\"10 * 4 = %.1f\\n\", apply(10, 4, '*'));\n    printf(\"10 / 4 = %.1f\\n\", apply(10, 4, '/'));\n    printf(\"10 / 0 = %.1f (guarded)\\n\", apply(10, 0, '/'));\n    return 0;\n}\n",
          expectedOutput:
            "10 + 4 = 14.0\n10 - 4 = 6.0\n10 * 4 = 40.0\n10 / 4 = 2.5\n10 / 0 = 0.0 (guarded)",
          explanation: {
            ar: "(1) `apply` تستقبل عددين عشريين وحرف العامل. (2) كل case ترجع نتيجتها مباشرة بـ return فلا حاجة break. (3) حالة القسمة تختبر المقام أولًا: صفر يعني إرجاع 0 بدل الانهيار. (4) default لأي عامل مجهول. وسّع المشروع: اقرأ الرقمين والعامل من المستخدم بـ scanf وفحص إرجاعها.",
            en: "(1) `apply` receives two decimals and the operator character. (2) Each case returns its result directly, so no break is needed. (3) The division case tests the denominator first: zero returns 0 instead of crashing. (4) default handles any unknown operator. Extend the project: read the numbers and operator from the user with scanf and check its return.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل المعامل لا يغيّر الأصل",
          en: "Modifying a parameter does not change the original",
        },
        body: {
          ar: "التمرير بالقيمة نسخة. دالة تزيد معاملها لا تزيد متغير المستدعي؛ لتعديل الأصل مرر عنوانه بمؤشر (الوحدة التالية).",
          en: "Pass-by-value is a copy. A function incrementing its parameter does not increment the caller's variable; to modify the original pass its address with a pointer (next unit).",
        },
      },
      {
        kind: "note",
        title: {
          ar: "دالة بلا return في كل المسارات",
          en: "A function missing return on some path",
        },
        body: {
          ar: "إن وعدت الدالة بإرجاع قيمة وخرجت دونها فالنتيجة قمامة. تأكد أن كل مسار يرجع، وgcc يحذّر.",
          en: "If a function promises a value and exits without one, the result is garbage. Ensure every path returns; gcc warns.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "دالة واحدة مهمة واحدة",
          en: "One function, one job",
        },
        body: {
          ar: "دالة تفعل شيئًا واحدًا باسم واضح أسهل اختبارًا وإعادة استخدام من دالة عملاقة تفعل كل شيء.",
          en: "A function doing one thing with a clear name is easier to test and reuse than a giant doing everything.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دالة أكبر رقمين",
          en: "Maximum of two",
        },
        prompt: {
          ar: "اكتب دالة max ترجع الأكبر من عددين واختبرها بـ 8 و13.",
          en: "Write a max function returning the larger of two numbers and test it with 8 and 13.",
        },
        requirements: {
          ar: ["شرط أو ثلاثي داخل الدالة", "اختبار في main"],
          en: ["Condition or ternary inside", "Test in main"],
        },
        hint: {
          ar: "return a > b ? a : b;",
          en: "return a > b ? a : b;",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint max(int a, int b) {\n    return a > b ? a : b;\n}\n\nint main(void) {\n    printf("max: %d\\n", max(8, 13));\n    return 0;\n}\n',
          explanation: {
            ar: "الثلاثي يختار الأكبر في سطر واحد واضح.",
            en: "The ternary picks the larger in one clear line.",
          },
        },
      },
      {
        title: {
          ar: "دالة فحص زوجية",
          en: "Evenness check function",
        },
        prompt: {
          ar: "اكتب دالة is_even ترجع 1 إن كان العدد زوجيًا و0 غير ذلك، واختبرها برقمين.",
          en: "Write is_even returning 1 if even and 0 otherwise, and test it with two numbers.",
        },
        requirements: {
          ar: ["إرجاع 1 أو 0", "اختباران"],
          en: ["Return 1 or 0", "Two tests"],
        },
        hint: {
          ar: "n % 2 == 0 شرط الزوجية.",
          en: "n % 2 == 0 is the evenness condition.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint is_even(int n) {\n    return n % 2 == 0;\n}\n\nint main(void) {\n    printf("10 even? %d\\n", is_even(10));\n    printf("7 even? %d\\n", is_even(7));\n    return 0;\n}\n',
          explanation: {
            ar: "المقارنة نفسها قيمة 1 أو 0 فتُرجع مباشرة.",
            en: "The comparison itself is worth 1 or 0, so return it directly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدالة وحدة مسماة بمعاملات وإرجاع؛ return يخرج فورًا.",
      "النطاق محلي والتمرير بالقيمة نسخة لا أصل.",
      "النموذج الأولي يعلن الدالة قبل تعريفها.",
      "مشروع الآلة الحاسبة: تفكيك وحماية قسمة واختبار بنتائج معروفة.",
    ],
    takeawaysEn: [
      "A function is a named unit with parameters and a return; return exits immediately.",
      "Scope is local and pass-by-value is a copy, not the original.",
      "A prototype declares a function before its definition.",
      "The calculator project: decomposition, division guard, testing with known results.",
    ],
    glossary: [
      {
        term: "Parameter",
        termAr: "المعامل",
        definition: {
          ar: "متغير في تعريف الدالة يستقبل قيمة عند الاستدعاء.",
          en: "A variable in a function's definition receiving a value at call time.",
        },
      },
      {
        term: "Argument",
        termAr: "الوسيط",
        definition: {
          ar: "القيمة الفعلية الممررة عند الاستدعاء.",
          en: "The actual value passed at the call.",
        },
      },
      {
        term: "Scope",
        termAr: "النطاق",
        definition: {
          ar: "حدود رؤية اسم داخل الشيفرة.",
          en: "The visibility boundary of a name in code.",
        },
      },
      {
        term: "Prototype",
        termAr: "النموذج الأولي",
        definition: {
          ar: "إعلان توقيع الدالة قبل تعريفها الكامل.",
          en: "Declaring a function's signature before its full definition.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint add(int a, int b) {\n    return a + b;\n}\n\ndouble average(int a, int b) {\n    return (a + b) / 2.0;\n}\n\nint main(void) {\n    printf("add: %d\\n", add(3, 4));\n    printf("average: %.1f\\n", average(3, 4));\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "دالة تزيد معاملها؛ هل يتغير متغير المستدعي؟",
        questionEn:
          "A function increments its parameter; does the caller's variable change?",
        optionsAr: [
          "لا، التمرير بالقيمة نسخة",
          "نعم دائمًا",
          "فقط إن كان int",
          "فقط في main",
        ],
        optionsEn: [
          "No, pass-by-value is a copy",
          "Yes always",
          "Only if int",
          "Only in main",
        ],
        answer: 0,
        explanationAr: "لتعديل الأصل نمرر عنوانه بمؤشر.",
        explanationEn:
          "To modify the original we pass its address with a pointer.",
      },
      {
        questionAr: "ما فائدة النموذج الأولي؟",
        questionEn: "What is a prototype for?",
        optionsAr: [
          "تسريع التنفيذ",
          "إعلان الدالة قبل تعريفها ليعرفها المترجم عند الاستدعاء",
          "حجز ذاكرة",
          "إخفاء الدالة",
        ],
        optionsEn: [
          "Speeding execution",
          "Declaring the function before its definition so the compiler knows it at the call",
          "Reserving memory",
          "Hiding the function",
        ],
        answer: 1,
        explanationAr: "المترجم يقرأ من الأعلى ويحتاج الاسم معروفًا.",
        explanationEn: "The compiler reads top-down and needs the name known.",
      },
      {
        questionAr: "دالة نوعها void تعني؟",
        questionEn: "A function of type void means?",
        optionsAr: [
          "ترجع صفرًا",
          "تقبل أي معاملات",
          "لا ترجع قيمة",
          "لا تُستدعى",
        ],
        optionsEn: [
          "It returns zero",
          "It accepts any parameters",
          "It returns no value",
          "It cannot be called",
        ],
        answer: 2,
        explanationAr: "void إرجاع يعني عملًا بلا نتيجة مرجعة.",
        explanationEn: "void return means work with no returned result.",
      },
      {
        questionAr: "في آلة الحاسبة، لماذا نفحص المقام قبل القسمة؟",
        questionEn:
          "In the calculator, why check the denominator before dividing?",
        optionsAr: [
          "للطباعة أجمل",
          "لأن switch تتطلب ذلك",
          "لا حاجة فعلًا",
          "القسمة على صفر تنهار أو تعطي قيمة غير صالحة",
        ],
        optionsEn: [
          "For prettier printing",
          "Because switch requires it",
          "No real need",
          "Division by zero crashes or yields an invalid value",
        ],
        answer: 3,
        explanationAr: "الحماية قبل العملية أرخص من معالجة الانهيار.",
        explanationEn:
          "Guarding before the operation is cheaper than handling a crash.",
      },
    ],
  },
];
