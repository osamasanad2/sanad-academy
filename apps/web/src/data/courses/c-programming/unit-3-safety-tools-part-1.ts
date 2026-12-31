import type { CourseLesson } from "@/data/course-types";

export const cUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "c-undefined-behavior-memory-safety",
    titleAr: "السلوك غير المعرّف وأمان الذاكرة: العقد الخطير",
    titleEn: "Undefined behavior and memory safety: the dangerous contract",
    summaryAr:
      "أخطر مفهوم في C: سلوك غير معرّف يعني لا وعد إطلاقًا والمترجم يفترض عدم حدوثه. فيض الموقّع، تجاوز الحدود، استخدام بعد تحرير، متغيرات غير مهيأة، وكيف تحمي نفسك بفحوص وحدود وأدوات.",
    summaryEn:
      "C's most dangerous concept: undefined behavior means no promise at all, and the compiler assumes it never happens. Signed overflow, out-of-bounds access, use after free, uninitialized variables, and how to protect yourself with checks, bounds, and tools.",
    duration: "95 دقيقة",
    source: "https://en.cppreference.com/w/c/language/behavior",
    prerequisitesAr: ["المؤشرات والذاكرة الديناميكية والمصفوفات والسلاسل."],
    prerequisitesEn: ["Pointers, dynamic memory, arrays, and strings."],
    objectivesAr: [
      "تعريف السلوك غير المعرّف ولماذا «يعمل على جهازي» لا يعني صحيحًا.",
      "حصر مصادره الشائعة: فيض موقّع، تجاوز حدود، تحرير مزدوج، استخدام معلّق، غير مهيأ.",
      "التمييز بين فيض غير الموقّع المعرّف التفافًا وفيض الموقّع غير المعرّف.",
      "كتابة فحوص حدود وفيض قبل العمليات لا بعدها.",
      "استخدام أعلام صارمة ومعقّمات كخط دفاع يومي.",
    ],
    objectivesEn: [
      "Define undefined behavior and why 'works on my machine' does not mean correct.",
      "List its common sources: signed overflow, out-of-bounds, double free, dangling use, uninitialized reads.",
      "Distinguish defined unsigned wraparound from undefined signed overflow.",
      "Write bounds and overflow checks before operations, not after.",
      "Use strict flags and sanitizers as a daily line of defense.",
    ],
    explanationAr: [
      "السلوك غير المعرّف (Undefined Behavior - UB) يعني أن معيار C لا يفرض أي نتيجة: قد يعمل البرنامج، قد ينهار، قد ينتج قيمة غريبة، وقد يتغير سلوكه مع مستوى تحسين مختلف. الأخطر أن المترجم يبني تحسيناته على افتراض أن UB لا يحدث أبدًا، فيحذف فحوصًا تبدو منطقية أو يعيد ترتيب شيفرة. لهذا خطأ ذاكرة واحد قد يفسد نتيجة بعيدة عنه تمامًا.",
      "المصادر الشائعة: تجاوز حدود مصفوفة، فك إشارة NULL أو مؤشر معلّق بعد free، تحرير مزدوج، قراءة متغير غير مهيأ، فيض عدد موقّع، قسمة صحيحة على صفر، وحساب مؤشر خارج مصفوفته. في المقابل فيض غير الموقّع معرّف: يلتف modulo 2^n، فـ unsigned صفر ناقص واحد يساوي أكبر قيمة. اعرف الفرق ولا تخلط.",
      "الدفاع عادات لا بطولة: هيّئ كل متغير ومؤشر، افحص الحدود قبل الوصول، افحص الفيض قبل الجمع، صفّر المؤشر بعد free، استخدم دوال محدودة الحجم، وجمّع بـ -Wall -Wextra وشغّل المعقّمات في التطوير كما في الدرس بعد التالي. وأمان الذاكرة أمنيًا: فيض مخزن واحد كان باب اختراقات تاريخية كبرى؛ كل إدخال خارجي عدو حتى يثبت العكس بفحص طول.",
    ],
    explanationEn: [
      "Undefined behavior (UB) means the C standard imposes no result at all: the program may work, may crash, may produce a strange value, and may change behavior with a different optimization level. Worse, the compiler builds optimizations on assuming UB never happens, deleting checks that look logical or reordering code. That is why one memory bug can corrupt a result far away from it.",
      "Common sources: array out-of-bounds, dereferencing NULL or a dangling pointer after free, double free, reading an uninitialized variable, signed integer overflow, integer division by zero, and pointer arithmetic outside its array. In contrast, unsigned overflow is defined: it wraps modulo 2^n, so unsigned zero minus one equals the maximum value. Know the difference and do not mix them.",
      "Defense is habits, not heroics: initialize every variable and pointer, check bounds before access, check overflow before adding, null pointers after free, use size-bounded functions, compile with -Wall -Wextra, and run sanitizers in development as in the lesson after next. And memory safety is security: a single buffer overflow was the door to historic breaches; every external input is hostile until a length check proves otherwise.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: فحص فيض قبل الجمع",
          en: "Start here: overflow check before adding",
        },
        paragraphs: {
          ar: [
            "لا تجمع ثم تختبر؛ افحص قبل العملية بمقارنات لا تفيض هي نفسها. ولاحظ التفاف غير الموقّع المعرّف في آخر سطر.",
          ],
          en: [
            "Do not add then test; check before the operation with comparisons that cannot overflow themselves. Notice defined unsigned wraparound in the last line.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <limits.h>\n#include <stdbool.h>\n\nbool add_overflows(int a, int b) {\n    if (b > 0 && a > INT_MAX - b) return true;\n    if (b < 0 && a < INT_MIN - b) return true;\n    return false;\n}\n\nint main(void) {\n    printf("2000000000 + 500000000 overflows? %s\\n",\n           add_overflows(2000000000, 500000000) ? "yes" : "no");\n    printf("3 + 4 overflows? %s\\n",\n           add_overflows(3, 4) ? "yes" : "no");\n    unsigned int counter = 0;\n    counter--;\n    printf("Unsigned wrap: %u\\n", counter);\n    return 0;\n}\n',
          expectedOutput:
            "2000000000 + 500000000 overflows? yes\n3 + 4 overflows? no\nUnsigned wrap: 4294967295",
          explanation: {
            ar: "(1) `add_overflows` يفحص قبل الجمع: إن كان b موجبًا وa أكبر من INT_MAX - b فالجمع يفيض. (2) الفحص نفسه آمن لأن INT_MAX - b لا يفيض عند b موجب. (3) النتيجة الأولى yes لأن المجموع يتجاوز حد int. (4) `unsigned counter = 0; counter--;` يلتف لأكبر قيمة 4294967295 سلوكًا معرّفًا لا خطأ.",
            en: "(1) `add_overflows` checks before adding: if b is positive and a exceeds INT_MAX - b, the sum overflows. (2) The check itself is safe because INT_MAX - b cannot overflow for positive b. (3) First result is yes because the sum exceeds int's limit. (4) `unsigned counter = 0; counter--;` wraps to the maximum 4294967295 as defined behavior, not an error.",
          },
        },
      },
      {
        title: {
          ar: "حدود قبل النسخ وملكية نظيفة",
          en: "Bounds before copying and clean ownership",
        },
        paragraphs: {
          ar: [
            "اسم أطول من المخزن يُرفض بفحص طول قبل أي نسخ، وتخصيص يُستخدم داخل حدوده ويُحرر ويُصفّر. هكذا تبدو شيفرة آمنة الذاكرة.",
          ],
          en: [
            "A name longer than the buffer is rejected by a length check before any copying, and an allocation is used within bounds, freed, and nulled. This is what memory-safe code looks like.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    char buffer[8];\n    const char *long_name = "AlexanderTheGreat";\n    size_t length = strlen(long_name);\n    if (length >= sizeof(buffer)) {\n        printf("Name too long: %zu chars, buffer holds %zu\\n",\n               length, sizeof(buffer) - 1);\n    } else {\n        memcpy(buffer, long_name, length + 1);\n        printf("Stored: %s\\n", buffer);\n    }\n    int *values = malloc(3 * sizeof(*values));\n    if (values == NULL) return 1;\n    values[0] = 1;\n    values[1] = 2;\n    values[2] = 3;\n    printf("Sum: %d\\n", values[0] + values[1] + values[2]);\n    free(values);\n    values = NULL;\n    return 0;\n}\n',
          expectedOutput: "Name too long: 17 chars, buffer holds 7\nSum: 6",
          explanation: {
            ar: "(1) `length >= sizeof(buffer)` فحص قبل النسخ يشمل مكان الخاتمة. (2) الرفض برسالة واضحة بدل فيض صامت. (3) التخصيص 3 عناصر والوصول لفهارس 0..2 فقط. (4) تحرير وتصفير مؤشر في نهاية واضحة.",
            en: "(1) `length >= sizeof(buffer)` a pre-copy check including terminator room. (2) Rejection with a clear message instead of silent overflow. (3) Allocation of 3 elements accessed only at indices 0..2. (4) Free and null at a clear end.",
          },
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: ثلاثة أخطاء ذاكرة تراها بعينك قبل أن تؤذيك",
          "en": "Hands-on: three memory errors to see with your own eyes before they hurt you"
        },
        "paragraphs": {
          "ar": [
            "السلوك غير المعرّف (Undefined Behavior) حالة لا يعدك معيار اللغة فيها بأي نتيجة: قد يعمل البرنامج اليوم وينهار غدًا أو يعطي رقمًا عشوائيًا. أسبابه الشهيرة ثلاثة: قراءة خارج حدود مصفوفة، استخدام ذاكرة بعد تحريرها، وقسمة عدد صحيح على صفر. خطورته أنه لا يصرخ دائمًا؛ أحيانًا يصمت ويُفسد بيانات بعيدة عن موضعه.",
            "الجدول يلخص كل خطأ ودفاعه، والمثال يريك النمط الآمن المقابل: فحص الفهرس قبل القراءة، وتصفير المؤشر بعد التحرير حتى يصبح أي استخدام لاحق خطأ واضحًا لا فسادًا صامتًا، وفحص المقسوم عليه قبل القسمة. وشغّل برامجك أثناء التعلم بخيارات -Wall -Wextra -fsanitize=address,undefined فتتحول هذه الأخطاء الصامتة إلى تقارير دقيقة بسطر الخطأ. المترجم والمعقّم حليفاك إن طلبت مساعدتهما صراحة."
          ],
          "en": [
            "Undefined behavior is a state where the language standard promises you no result at all: the program may work today, crash tomorrow, or produce a random number. Its famous causes are three: reading outside an array, using memory after freeing it, and integer division by zero. Its danger is that it does not always scream; sometimes it stays silent and corrupts data far from its location.",
            "The table summarizes each error and its defense, and the example shows the safe counterpart pattern: check the index before reading, null the pointer after freeing so any later use is a clear error rather than silent corruption, and check the divisor before dividing. While learning, run your programs with -Wall -Wextra -fsanitize=address,undefined so these silent errors become precise reports naming the faulty line. The compiler and sanitizer are your allies if you explicitly ask for their help."
          ]
        },
        "code": {
          "language": "c",
          "snippet": "#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int grades[3] = {90, 85, 78};\n    int i = 5;                       // فهرس خارج الحدود!\n    if (i >= 0 && i < 3)             // افحص قبل القراءة دائمًا\n        printf(\"%d\\n\", grades[i]);\n    else\n        printf(\"index out of range\\n\");\n    int *p = malloc(sizeof(int));\n    *p = 42;\n    free(p);\n    p = NULL;  // صفّر المؤشر: أي استخدام لاحق خطأ واضح\n    return 0;\n}",
          "explanation": {
            "ar": "فحص الفهرس قبل القراءة وتصفير المؤشر بعد التحرير يحوّلان فسادًا صامتًا إلى أخطاء واضحة.",
            "en": "Checking the index before reading and nulling the pointer after freeing turn silent corruption into clear errors."
          },
          "expectedOutput": "index out of range"
        },
        "table": {
          "title": {
            "ar": "جدول: أخطاء ذاكرة شائعة ودفاعاتها",
            "en": "Table: common memory errors and defenses"
          },
          "headers": {
            "ar": [
              "الخطأ",
              "ماذا يحدث",
              "الدفاع"
            ],
            "en": [
              "Error",
              "What happens",
              "Defense"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "قراءة خارج الحدود",
                "قيمة عشوائية أو انهيار",
                "فحص الفهرس قبل الوصول"
              ],
              "cellsEn": [
                "Out-of-bounds read",
                "Random value or crash",
                "Check the index before access"
              ]
            },
            {
              "cellsAr": [
                "استخدام بعد التحرير",
                "بيانات فاسدة صامتة",
                "تصفير المؤشر بعد free"
              ],
              "cellsEn": [
                "Use after free",
                "Silent data corruption",
                "Null the pointer after free"
              ]
            },
            {
              "cellsAr": [
                "تسريب ذاكرة",
                "نمو استهلاك البرنامج الطويل",
                "free واحد مقابل كل malloc"
              ],
              "cellsEn": [
                "Memory leak",
                "Long program's usage grows",
                "One free per malloc"
              ]
            },
            {
              "cellsAr": [
                "قسمة على صفر",
                "انهيار فوري عادة",
                "فحص المقسوم عليه أولًا"
              ],
              "cellsEn": [
                "Division by zero",
                "Usually an immediate crash",
                "Check the divisor first"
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
          ar: "يعمل على جهازي ليست حجة",
          en: "Works on my machine is not an argument",
        },
        body: {
          ar: "UB قد يعمل اليوم وينهار مع مترجم أو تحسين آخر. الصحة بالعقد والفحص لا بالتجربة الواحدة.",
          en: "UB may work today and crash with another compiler or optimization. Correctness is by contract and checks, not one trial.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فحص بعد العملية متأخر",
          en: "Checking after the operation is too late",
        },
        body: {
          ar: "إن فاض الجمع فقد وقع UB قبل فحصك. افحص الشروط قبل العملية دائمًا.",
          en: "If the addition overflowed, UB already happened before your check. Always check conditions before the operation.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "غير الموقّع يلتف بتعريف",
          en: "Unsigned wraps by definition",
        },
        body: {
          ar: "التفاف unsigned سلوك معرّف modulo 2^n؛ فيض signed غير معرّف. لا تعاملهما سواء.",
          en: "Unsigned wraparound is defined modulo 2^n; signed overflow is undefined. Do not treat them alike.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فحص حدود فهرس",
          en: "Index bounds check",
        },
        prompt: {
          ar: "اكتب دالة get آمنة ترجع عنصر مصفوفة أو -1 إن خرج الفهرس عن الحدود.",
          en: "Write a safe get function returning an array element or -1 if the index is out of bounds.",
        },
        requirements: {
          ar: ["فحص فهرس وعدد", "اختبار داخل وخارج"],
          en: ["Index and count check", "Test inside and outside"],
        },
        hint: {
          ar: "إن كان index >= count ارجع -1 قبل الوصول.",
          en: "If index >= count return -1 before accessing.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint get(const int *values, size_t count, size_t index) {\n    if (index >= count) return -1;\n    return values[index];\n}\n\nint main(void) {\n    int data[3] = {10, 20, 30};\n    printf("%d\\n", get(data, 3, 1));\n    printf("%d\\n", get(data, 3, 9));\n    return 0;\n}\n',
          explanation: {
            ar: "الفهرس 1 يعطي 20، و9 خارج الحدود فيرجع -1 دون وصول خطر.",
            en: "Index 1 gives 20; 9 is out of bounds and returns -1 without dangerous access.",
          },
        },
      },
      {
        title: {
          ar: "قسمة آمنة",
          en: "Safe division",
        },
        prompt: {
          ar: "اكتب دالة تقسم عددين وترجع 0 مع رسالة إن كان المقام صفرًا.",
          en: "Write a function dividing two numbers, returning 0 with a message if the denominator is zero.",
        },
        requirements: {
          ar: ["فحص مقام قبل القسمة", "اختباران"],
          en: ["Denominator check before dividing", "Two tests"],
        },
        hint: {
          ar: "الفحص قبل العملية لا بعدها.",
          en: "Check before the operation, not after.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint safe_divide(int a, int b) {\n    if (b == 0) {\n        printf("Division by zero prevented\\n");\n        return 0;\n    }\n    return a / b;\n}\n\nint main(void) {\n    printf("%d\\n", safe_divide(10, 2));\n    printf("%d\\n", safe_divide(10, 0));\n    return 0;\n}\n',
          explanation: {
            ar: "القسمة الصفرية تُمنع قبل حدوثها فلا انهيار.",
            en: "Zero division is prevented before it happens, so no crash.",
          },
        },
      },
    ],
    takeawaysAr: [
      "UB لا وعد فيه والمترجم يفترض غيابه؛ الصحة بالفحص لا بالتجربة.",
      "افحص الحدود والفيض والمقام قبل العملية.",
      "فيض unsigned معرّف التفافًا وفيض signed غير معرّف.",
      "تهيئة وحدود وتصفير بعد تحرير ومعقّمات: دفاع يومي.",
    ],
    takeawaysEn: [
      "UB carries no promise and the compiler assumes its absence; correctness by checks, not trials.",
      "Check bounds, overflow, and denominators before the operation.",
      "Unsigned overflow is defined wraparound; signed overflow is undefined.",
      "Initialization, bounds, nulling after free, and sanitizers: daily defense.",
    ],
    glossary: [
      {
        term: "Undefined behavior",
        termAr: "السلوك غير المعرّف",
        definition: {
          ar: "حالة لا يفرض المعيار فيها أي نتيجة للبرنامج.",
          en: "A state where the standard imposes no result on the program.",
        },
      },
      {
        term: "Signed overflow",
        termAr: "فيض الموقّع",
        definition: {
          ar: "تجاوز عدد موقّع حده، وهو سلوك غير معرّف.",
          en: "A signed number exceeding its limit, which is undefined behavior.",
        },
      },
      {
        term: "Bounds check",
        termAr: "فحص الحدود",
        definition: {
          ar: "التحقق من الفهرس أو الطول قبل الوصول للذاكرة.",
          en: "Verifying index or length before memory access.",
        },
      },
      {
        term: "Memory safety",
        termAr: "أمان الذاكرة",
        definition: {
          ar: "ضمان عدم الوصول لذاكرة غير صالحة أو تجاوز حدودها.",
          en: "Guaranteeing no access to invalid memory or beyond its bounds.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <limits.h>\n#include <stdbool.h>\n\nbool add_overflows(int a, int b) {\n    if (b > 0 && a > INT_MAX - b) return true;\n    if (b < 0 && a < INT_MIN - b) return true;\n    return false;\n}\n\nint main(void) {\n    printf("2000000000 + 500000000 overflows? %s\\n",\n           add_overflows(2000000000, 500000000) ? "yes" : "no");\n    printf("3 + 4 overflows? %s\\n",\n           add_overflows(3, 4) ? "yes" : "no");\n    unsigned int counter = 0;\n    counter--;\n    printf("Unsigned wrap: %u\\n", counter);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "معنى السلوك غير المعرّف؟",
        questionEn: "Meaning of undefined behavior?",
        optionsAr: [
          "المعيار لا يفرض أي نتيجة والمترجم يفترض عدم حدوثه",
          "نتيجة صفر دائمًا",
          "انهيار فوري مضمون",
          "تحذير فقط",
        ],
        optionsEn: [
          "The standard imposes no result and the compiler assumes it never happens",
          "Always a zero result",
          "Guaranteed immediate crash",
          "Only a warning",
        ],
        answer: 0,
        explanationAr: "قد يعمل أو ينهار أو يفسد بصمت.",
        explanationEn: "It may work, crash, or silently corrupt.",
      },
      {
        questionAr: "أي مما يلي UB؟",
        questionEn: "Which of these is UB?",
        optionsAr: [
          "التفاف unsigned",
          "فيض عدد موقّع",
          "قسمة عشرية على صفر تعطي inf",
          "طباعة نص طويل",
        ],
        optionsEn: [
          "Unsigned wraparound",
          "Signed integer overflow",
          "Floating division by zero giving inf",
          "Printing a long string",
        ],
        answer: 1,
        explanationAr: "فيض signed غير معرّف، والتفاف unsigned معرّف.",
        explanationEn:
          "Signed overflow is undefined; unsigned wraparound is defined.",
      },
      {
        questionAr: "فحص الفيض الصحيح يكون؟",
        questionEn: "Correct overflow checking is?",
        optionsAr: [
          "بعد الجمع بفحص الإشارة",
          "عند الطباعة",
          "قبل العملية بمقارنات آمنة",
          "غير لازم مع التحسين",
        ],
        optionsEn: [
          "After adding by checking the sign",
          "At printing time",
          "Before the operation with safe comparisons",
          "Unneeded with optimization",
        ],
        answer: 2,
        explanationAr: "بعد العملية قد وقع UB أصلًا.",
        explanationEn: "After the operation UB may already have happened.",
      },
      {
        questionAr: "مؤشر بعد free مباشرة؟",
        questionEn: "A pointer right after free?",
        optionsAr: [
          "صالح للقراءة مرة أخيرة",
          "يتحول NULL تلقائيًا",
          "يحرر نفسه",
          "معلّق؛ صفّره وافحصه قبل أي استخدام",
        ],
        optionsEn: [
          "Valid for one last read",
          "Automatically becomes NULL",
          "Frees itself",
          "Dangling; null it and check before any use",
        ],
        answer: 3,
        explanationAr: "التصفير اليدوي عادتك لا عمل free.",
        explanationEn: "Nulling manually is your habit, not free's job.",
      },
    ],
  },
  {
    slug: "c-alignment-representation-endianness",
    titleAr: "تمثيل البيانات والمحاذاة وترتيب البايتات",
    titleEn: "Data representation, alignment, and endianness",
    summaryAr:
      "كيف تُخزن القيم بايتات فعلًا: مكمل الاثنين للسالب، العشري الثنائي وحدود دقته، محاذاة وحشو يفسران أحجام الهياكل، وترتيب بايتات little وbig endian عند التبادل الشبكي والملفي.",
    summaryEn:
      "How values are actually stored as bytes: two's complement for negatives, binary floating point and its precision limits, alignment and padding explaining struct sizes, and little versus big endian byte order for network and file exchange.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/language/object",
    prerequisitesAr: ["الهياكل والأنواع والسلوك غير المعرّف."],
    prerequisitesEn: ["Structs, types, and undefined behavior."],
    objectivesAr: [
      "شرح تمثيل السالب بمكمل الاثنين ولماذا مدى الموقّع غير متماثل.",
      "ترتيب حقول هيكل لتقليل الحشو وقياس الفرق بـ sizeof.",
      "كشف ترتيب بايتات منصتك بفحص بايتات عدد معروف.",
      "فهم أن 0.1 + 0.2 لا تساوي 0.3 تمامًا ولماذا المال بالسنتات الصحيحة.",
      "كتابة تسلسل صريح بترتيب بايتات متفق عند التبادل الخارجي.",
    ],
    objectivesEn: [
      "Explain negative representation in two's complement and why the signed range is asymmetric.",
      "Order struct fields to reduce padding and measure the difference with sizeof.",
      "Detect your platform's byte order by inspecting a known number's bytes.",
      "Understand why 0.1 + 0.2 does not equal 0.3 exactly and why money uses integer cents.",
      "Write explicit serialization in an agreed byte order for external exchange.",
    ],
    explanationAr: [
      "الأعداد الموقّعة تُخزن بمكمل الاثنين (Two's Complement): قلب البتات وزد واحدًا يعطي السالب، وبهذا حساب واحد للجمع والطرح ومدى غير متماثل: int8 من -128 إلى 127 لأن الصفر يأخذ موضعًا موجبًا. التحويل لغير موقّع بنفس العرض يكشف البتات الخام: -5 في 16 بت هي 0xFFFB.",
      "المحاذاة (Alignment) تفضيل المعالج عناوين مضاعفة لحجم النوع، والحشو فراغات تُدخل لتحقيقها. هيكل char ثم int ثم char حجمه 12 غالبًا، بينما int ثم char ثم char حجمه 8؛ ترتيب الحقول تنازلي الحجم يوفر ذاكرة في مصفوفات هياكل ضخمة. لا تعتمد على التخطيط خارجيًا أبدًا.",
      "ترتيب البايتات (Endianness): little-endian يخزن البايت الأقل أهمية أولًا (x86 وARM غالبًا)، وbig-endian الأكبر أولًا وهو ترتيب الشبكة القياسي. العشري الثنائي لا يمثل 0.1 تمامًا كما لا يمثل العشري ثلثًا؛ قارن العشريات بسماحية epsilon لا بمساواة، واحسب المال بسنتات صحيحة. عند كتابة ملف أو شبكة، سسلسل كل حقل بترتيب بايتات معلن صراحة.",
    ],
    explanationEn: [
      "Signed numbers are stored in two's complement: flip the bits and add one gives the negative, yielding one arithmetic for addition and subtraction and an asymmetric range: int8 from -128 to 127 because zero takes a positive slot. Converting to unsigned of the same width reveals the raw bits: -5 in 16 bits is 0xFFFB.",
      "Alignment is the CPU's preference for addresses that are multiples of the type size, and padding is gaps inserted to achieve it. A struct of char, int, char is usually 12 bytes, while int, char, char is 8; ordering fields by descending size saves memory in huge struct arrays. Never depend on layout externally.",
      "Endianness: little-endian stores the least significant byte first (x86 and usually ARM), big-endian the most significant first, which is the standard network order. Binary floating point cannot represent 0.1 exactly, just as decimal cannot represent one third; compare floats with an epsilon tolerance, not equality, and compute money in integer cents. When writing a file or network, serialize each field in an explicitly declared byte order.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: حشو وترتيب بايتات بقياس فعلي",
          en: "Start here: padding and byte order measured",
        },
        paragraphs: {
          ar: [
            "هيكلان بالحقول نفسها بترتيبين مختلفين وحجمان مختلفان، وبايتات عدد معروف تكشف ترتيب منصتك.",
          ],
          en: [
            "Two structs with the same fields in different orders and different sizes, and a known number's bytes revealing your platform's order.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n\nstruct Packed {\n    char tag;\n    int value;\n    char flag;\n};\n\nstruct Ordered {\n    int value;\n    char tag;\n    char flag;\n};\n\nint main(void) {\n    printf("Packed size: %zu\\n", sizeof(struct Packed));\n    printf("Ordered size: %zu\\n", sizeof(struct Ordered));\n    uint32_t number = 0x01020304u;\n    unsigned char bytes[4];\n    memcpy(bytes, &number, sizeof(number));\n    printf("Bytes in memory: %02x %02x %02x %02x\\n",\n           bytes[0], bytes[1], bytes[2], bytes[3]);\n    return 0;\n}\n',
          expectedOutput:
            "Packed size: 12\nOrdered size: 8\nBytes in memory: 04 03 02 01",
          explanation: {
            ar: "(1) Packed: char ثم حشو 3 ثم int ثم char ثم حشو 3 فيساوي 12. (2) Ordered: int ثم charان ثم حشو 2 فيساوي 8. (3) العدد 0x01020304 بايتاته في الذاكرة 04 03 02 01: الأقل أهمية أولًا، أي little-endian على هذه المنصة.",
            en: "(1) Packed: char, 3 padding, int, char, 3 padding equals 12. (2) Ordered: int, two chars, 2 padding equals 8. (3) The number 0x01020304 has memory bytes 04 03 02 01: least significant first, i.e. little-endian on this platform.",
          },
        },
      },
      {
        title: {
          ar: "بتات السالب ودقة العشري",
          en: "Negative bits and float precision",
        },
        paragraphs: {
          ar: [
            "-5 ببتاتها الخام، و0.1+0.2 بدقة كاملة تكشف خطأ التمثيل، والسنتات الصحيحة حل المال الدقيق.",
          ],
          en: [
            "-5 in raw bits, 0.1+0.2 at full precision revealing representation error, and integer cents as the exact money solution.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    int16_t temperature = -5;\n    uint16_t raw = (uint16_t)temperature;\n    printf("Signed: %d, raw bits: 0x%04x\\n", temperature, raw);\n    double price = 0.1 + 0.2;\n    printf("0.1 + 0.2 = %.17f\\n", price);\n    printf("Equals 0.3? %s\\n", price == 0.3 ? "yes" : "no");\n    int cents = 10 + 20;\n    printf("Cents: %d (exact)\\n", cents);\n    return 0;\n}\n',
          expectedOutput:
            "Signed: -5, raw bits: 0xfffb\n0.1 + 0.2 = 0.30000000000000004\nEquals 0.3? no\nCents: 30 (exact)",
          explanation: {
            ar: "(1) تحويل -5 إلى uint16 يكشف بتات مكمل الاثنين 0xFFFB. (2) طباعة %.17f تُظهر أن المجموع ليس 0.3 تمامًا. (3) مساواة العشريات المباشرة تفشل لهذا السبب. (4) سنتات صحيحة تجمع بدقة تامة.",
            en: "(1) Converting -5 to uint16 reveals two's complement bits 0xFFFB. (2) Printing %.17f shows the sum is not exactly 0.3. (3) Direct float equality fails for this reason. (4) Integer cents add with perfect exactness.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "مساواة عشرية مباشرة",
          en: "Direct float equality",
        },
        body: {
          ar: "price == 0.3 قد تفشل لخطأ تمثيل. قارن بفرق أصغر من epsilon مناسب لمقياسك.",
          en: "price == 0.3 may fail from representation error. Compare with a difference smaller than an epsilon fit for your scale.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "تخطيط هيكل ليس صيغة ملف",
          en: "Struct layout is not a file format",
        },
        body: {
          ar: "حشو وترتيب بايتات يختلفان بين منصات ومترجمات. سسلسل الحقول صراحة.",
          en: "Padding and byte order differ across platforms and compilers. Serialize fields explicitly.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "رتب الحقول تنازلي الحجم",
          en: "Order fields by descending size",
        },
        body: {
          ar: "يقلل الحشو غالبًا ويوفر ذاكرة في المصفوفات الضخمة دون أي كلفة منطقية.",
          en: "It usually reduces padding and saves memory in huge arrays at no logical cost.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "قارن عشريين بسماحية",
          en: "Compare floats with tolerance",
        },
        prompt: {
          ar: "قارن 0.1+0.2 مع 0.3 بفرق مطلق أصغر من 1e-9 واطبع النتيجة.",
          en: "Compare 0.1+0.2 with 0.3 by absolute difference below 1e-9 and print the result.",
        },
        requirements: {
          ar: ["استخدام fabs", "سماحية معلنة"],
          en: ["Use fabs", "Declared tolerance"],
        },
        hint: {
          ar: "fabs(a - b) < 1e-9 من math.h.",
          en: "fabs(a - b) < 1e-9 from math.h.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double sum = 0.1 + 0.2;\n    printf("Close enough? %s\\n", fabs(sum - 0.3) < 1e-9 ? "yes" : "no");\n    return 0;\n}\n',
          explanation: {
            ar: "الفرق نحو 5e-17 أصغر من السماحية فالمقارنة تنجح.",
            en: "The difference is about 5e-17, below tolerance, so comparison succeeds.",
          },
        },
      },
      {
        title: {
          ar: "اكتب عددًا بترتيب شبكي",
          en: "Write a number in network order",
        },
        prompt: {
          ar: "سسلسل 0x01020304 بايتًا بايتًا بترتيب big-endian في مصفوفة واطبعها.",
          en: "Serialize 0x01020304 byte by byte in big-endian order into an array and print it.",
        },
        requirements: {
          ar: ["إزاحات وقناع 0xFF", "طباعة سداسية"],
          en: ["Shifts and 0xFF mask", "Hex printing"],
        },
        hint: {
          ar: "البايت الأكبر أولًا: إزاحة 24 ثم 16 ثم 8 ثم 0.",
          en: "Most significant byte first: shifts 24, 16, 8, 0.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdint.h>\n\nint main(void) {\n    uint32_t value = 0x01020304u;\n    unsigned char bytes[4];\n    bytes[0] = (value >> 24) & 0xFFu;\n    bytes[1] = (value >> 16) & 0xFFu;\n    bytes[2] = (value >> 8) & 0xFFu;\n    bytes[3] = value & 0xFFu;\n    printf("%02x %02x %02x %02x\\n", bytes[0], bytes[1], bytes[2], bytes[3]);\n    return 0;\n}\n',
          explanation: {
            ar: "التسلسل الصريح يعطي 01 02 03 04 على أي منصة.",
            en: "Explicit serialization gives 01 02 03 04 on any platform.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السالب بمكمل الاثنين ومداه غير متماثل.",
      "ترتيب الحقول تنازليًا يقلل حشو المحاذاة.",
      "little-endian الأقل أولًا وترتيب الشبكة big-endian.",
      "العشري تقريبي: سماحية للمقارنة وسنتات صحيحة للمال.",
    ],
    takeawaysEn: [
      "Negatives use two's complement with an asymmetric range.",
      "Descending field order reduces alignment padding.",
      "Little-endian is least-significant first; network order is big-endian.",
      "Floats are approximate: tolerance for comparison, integer cents for money.",
    ],
    glossary: [
      {
        term: "Two's complement",
        termAr: "مكمل الاثنين",
        definition: {
          ar: "تمثيل السالب بقلب البتات وزيادة واحد.",
          en: "Negative representation by flipping bits and adding one.",
        },
      },
      {
        term: "Alignment",
        termAr: "المحاذاة",
        definition: {
          ar: "تفضيل عناوين مضاعفة لحجم النوع.",
          en: "Preferring addresses that are multiples of the type size.",
        },
      },
      {
        term: "Endianness",
        termAr: "ترتيب البايتات",
        definition: {
          ar: "أي بايت من العدد متعدد البايتات يُخزن أولًا.",
          en: "Which byte of a multi-byte number is stored first.",
        },
      },
      {
        term: "Epsilon",
        termAr: "السماحية",
        definition: {
          ar: "أصغر فرق مقبول عند مقارنة عشريات.",
          en: "The smallest acceptable difference when comparing floats.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdint.h>\n#include <string.h>\n\nstruct Packed {\n    char tag;\n    int value;\n    char flag;\n};\n\nstruct Ordered {\n    int value;\n    char tag;\n    char flag;\n};\n\nint main(void) {\n    printf("Packed size: %zu\\n", sizeof(struct Packed));\n    printf("Ordered size: %zu\\n", sizeof(struct Ordered));\n    uint32_t number = 0x01020304u;\n    unsigned char bytes[4];\n    memcpy(bytes, &number, sizeof(number));\n    printf("Bytes in memory: %02x %02x %02x %02x\\n",\n           bytes[0], bytes[1], bytes[2], bytes[3]);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "هيكل char,int,char أكبر من int,char,char لماذا؟",
        questionEn: "char,int,char struct larger than int,char,char why?",
        optionsAr: [
          "حشو محاذاة حول int في الترتيب الأول",
          "حقول أكثر",
          "double مخفي",
          "خطأ sizeof",
        ],
        optionsEn: [
          "Alignment padding around int in the first order",
          "More fields",
          "A hidden double",
          "A sizeof bug",
        ],
        answer: 0,
        explanationAr: "الترتيب يغيّر مواضع الحشو.",
        explanationEn: "Order changes padding placement.",
      },
      {
        questionAr: "بايتات 0x01020304 ظهرت 04 03 02 01؛ المنصة؟",
        questionEn: "Bytes of 0x01020304 appeared 04 03 02 01; platform is?",
        optionsAr: [
          "big-endian",
          "little-endian: الأقل أهمية أولًا",
          "عشرية",
          "مكسورة",
        ],
        optionsEn: [
          "big-endian",
          "little-endian: least significant first",
          "Decimal",
          "Broken",
        ],
        answer: 1,
        explanationAr: "البايت الأقل 04 خُزن أولًا.",
        explanationEn: "The least byte 04 was stored first.",
      },
      {
        questionAr: "0.1 + 0.2 == 0.3 تفشل لأن؟",
        questionEn: "0.1 + 0.2 == 0.3 fails because?",
        optionsAr: [
          "المترجم يخطئ",
          "double صغير جدًا دائمًا",
          "العشري الثنائي لا يمثل 0.1 تمامًا",
          "الطباعة تخدع فقط",
        ],
        optionsEn: [
          "The compiler errs",
          "double is always too small",
          "Binary floating point cannot represent 0.1 exactly",
          "Only printing deceives",
        ],
        answer: 2,
        explanationAr: "قارن بسماحية لا بمساواة.",
        explanationEn: "Compare with tolerance, not equality.",
      },
      {
        questionAr: "مال دقيق يُحسب بـ؟",
        questionEn: "Exact money is computed with?",
        optionsAr: ["double دائمًا", "float", "نصوص", "سنتات صحيحة"],
        optionsEn: ["Always double", "float", "Strings", "Integer cents"],
        answer: 3,
        explanationAr: "الصحيح دقيق والعشري تقريبي.",
        explanationEn: "Integers are exact; floats approximate.",
      },
    ],
  },
  {
    slug: "c-gdb-sanitizers-debugging",
    titleAr: "التصحيح بـ GDB والمعقّمات وValgrind",
    titleEn: "Debugging with GDB, sanitizers, and Valgrind",
    summaryAr:
      "أدوات كشف الأخطاء بدل التخمين: تجميع بـ -g، نقاط توقف وخطوات وفحص متغيرات في GDB، معقّما AddressSanitizer وUndefinedBehaviorSanitizer، وValgrind للتسرب، ومنهجية إعادة إنتاج وعزل وسبب جذري.",
    summaryEn:
      "Tools for finding bugs instead of guessing: compiling with -g, breakpoints, stepping, and variable inspection in GDB; AddressSanitizer and UndefinedBehaviorSanitizer; Valgrind for leaks; and a reproduce-isolate-root-cause methodology.",
    duration: "90 دقيقة",
    source: "https://sourceware.org/gdb/documentation/",
    prerequisitesAr: ["السلوك غير المعرّف والذاكرة الديناميكية."],
    prerequisitesEn: ["Undefined behavior and dynamic memory."],
    objectivesAr: [
      "تجميع نسخة تصحيح بـ -g -O0 وتشغيلها في GDB.",
      "وضع نقاط توقف والخطو فوق وداخل الدوال وطباعة المتغيرات وتتبع الاستدعاءات.",
      "تشغيل AddressSanitizer لكشف تجاوز حدود واستخدام بعد تحرير بسطر دقيق.",
      "تشغيل UndefinedBehaviorSanitizer لفيض موقّع وقسمة صفر.",
      "فحص التسرب بـ Valgrind أو LeakSanitizer وقراءة التقرير.",
    ],
    objectivesEn: [
      "Compile a debug build with -g -O0 and run it in GDB.",
      "Set breakpoints, step over and into functions, print variables, and trace calls.",
      "Run AddressSanitizer to catch out-of-bounds and use-after-free with exact lines.",
      "Run UndefinedBehaviorSanitizer for signed overflow and division by zero.",
      "Check leaks with Valgrind or LeakSanitizer and read the report.",
    ],
    explanationAr: [
      "التصحيح منهجية قبل أدوات: أعد إنتاج الخطأ بثبات، صغّر المثال حتى يعزل السبب، ضع فرضية واختبرها، ثم أصلح السبب الجذري وأضف اختبارًا يمنع الرجوع. طباعة printf المؤقتة بداية مشروعة، لكن GDB يوقف البرنامج حيًا عند نقطة توقف (Breakpoint) فتفحص المتغيرات وتخطو سطرًا سطرًا وترى تتبع الاستدعاءات (Backtrace) الذي أوصلك هنا.",
      "جمّع للتصحيح بـ `gcc -g -O0`؛ -g يضمّن معلومات رموز تربط الشيفرة بالأسطر، و-O0 يعطل التحسين فلا تقفز الأسطر. في GDB: `break main` نقطة توقف، `run` تشغيل، `next` خطوة فوق، `step` خطوة داخل دالة، `print x` فحص، `backtrace` سلسلة الاستدعاء، `continue` متابعة. عند انهيار، backtrace أول أمر دائمًا.",
      "المعقّمات (Sanitizers) شيفرة فحص تُحقن وقت التجميع: `-fsanitize=address,undefined -g` يجعل AddressSanitizer يكشف تجاوز حدود واستخدامًا بعد تحرير وتسربًا، وUBSan يكشف فيضًا موقّعًا وقسمة صفر، وكلاهما بتقرير فيه ملف وسطر وتتبع. كلفتهما بطء وذاكرة إضافية فهما للتطوير والاختبار لا الإصدار عادة. Valgrind بديل بلا إعادة تجميع أبطأ لكنه شامل. اجعل تشغيل الاختبارات بالمعقّمات عادة قبل كل تسليم.",
    ],
    explanationEn: [
      "Debugging is methodology before tools: reproduce the bug reliably, shrink the example until it isolates the cause, form a hypothesis and test it, then fix the root cause and add a test preventing regression. Temporary printf is a legitimate start, but GDB stops the program alive at a breakpoint so you inspect variables, step line by line, and see the backtrace that brought you here.",
      "Compile for debugging with `gcc -g -O0`; -g embeds symbol information linking code to lines, and -O0 disables optimization so lines do not jump. In GDB: `break main` breakpoint, `run` start, `next` step over, `step` step into a function, `print x` inspect, `backtrace` call chain, `continue` resume. On a crash, backtrace is always the first command.",
      "Sanitizers are checking code injected at compile time: `-fsanitize=address,undefined -g` makes AddressSanitizer catch out-of-bounds, use-after-free, and leaks, and UBSan catch signed overflow and division by zero, both with a report naming file, line, and trace. Their cost is speed and extra memory, so they are for development and testing, usually not release. Valgrind is a no-recompile alternative, slower but thorough. Make running tests under sanitizers a habit before every delivery.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: برنامج نظيف تتمرن عليه في GDB",
          en: "Start here: a clean program to practice GDB on",
        },
        paragraphs: {
          ar: [
            "جمّع بـ gcc -g -O0 -o fact fact.c ثم شغّل gdb ./fact وضع break factorial وrun وprint n وnext وcontinue. النتيجة الصحيحة معروفة فتركز على الأداة لا الخطأ.",
          ],
          en: [
            "Compile with gcc -g -O0 -o fact fact.c, run gdb ./fact, set break factorial, run, print n, next, continue. The correct result is known, so you focus on the tool, not a bug.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nstatic int factorial(int n) {\n    int result = 1;\n    for (int i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\nint main(void) {\n    for (int n = 0; n <= 5; n++) {\n        printf("%d! = %d\\n", n, factorial(n));\n    }\n    return 0;\n}\n',
          expectedOutput: "0! = 1\n1! = 1\n2! = 2\n3! = 6\n4! = 24\n5! = 120",
          explanation: {
            ar: "(1) factorial تضرب 2..n في result يبدأ 1 فيصح 0! و1!. (2) main تطبع مضروب 0 إلى 5. (3) في GDB: break factorial توقف عند كل استدعاء، print n تعرض الوسيط، next تخطو، continue للاستدعاء التالي. جرّب watch result لتراقب تغيرها.",
            en: "(1) factorial multiplies 2..n into result starting at 1, so 0! and 1! are correct. (2) main prints factorials 0 to 5. (3) In GDB: break factorial stops at each call, print n shows the argument, next steps, continue goes to the next call. Try watch result to observe its changes.",
          },
        },
      },
      {
        title: {
          ar: "برنامج يمر بالمعقّمات نظيفًا",
          en: "A program passing sanitizers cleanly",
        },
        paragraphs: {
          ar: [
            "جمّع بـ gcc -g -fsanitize=address,undefined وشغّل؛ الصمت مع النتيجة الصحيحة يعني لا تجاوز ولا تسرب ولا UB مكتشف. ثم اكسره عمدًا بفهرس 3 واقرأ تقرير ASan.",
          ],
          en: [
            "Compile with gcc -g -fsanitize=address,undefined and run; silence with the correct result means no overflow, leak, or detected UB. Then break it deliberately with index 3 and read the ASan report.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *values = malloc(3 * sizeof(*values));\n    if (values == NULL) return 1;\n    values[0] = 10;\n    values[1] = 20;\n    values[2] = 30;\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        sum += values[i];\n    }\n    printf("Sum: %d\\n", sum);\n    free(values);\n    return 0;\n}\n',
          expectedOutput: "Sum: 60",
          explanation: {
            ar: "(1) تخصيص 3 عناصر وملء فهارس 0..2 داخل الحدود. (2) الجمع بحلقة i < 3. (3) free قبل الخروج فلا تسرب. (4) تحت المعقّمات أي تجاوز لفهرس 3 سيُبلَّغ بملف وسطر وحجم التخصيص. جرّب حذف free ولاحظ تقرير التسرب عند الخروج.",
            en: "(1) Allocate 3 elements and fill indices 0..2 within bounds. (2) Sum with loop i < 3. (3) free before exit, so no leak. (4) Under sanitizers any index-3 overflow is reported with file, line, and allocation size. Try deleting free and notice the leak report at exit.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "note",
        title: {
          ar: "تصحيح بلا -g أعمى",
          en: "Debugging without -g is blind",
        },
        body: {
          ar: "بلا معلومات رموز لا أسطر ولا أسماء متغيرات في GDB أو تقارير المعقّمات. -g دائمًا في التطوير.",
          en: "Without symbol information there are no lines or variable names in GDB or sanitizer reports. Always -g in development.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إصلاح العرض لا السبب",
          en: "Fixing the symptom, not the cause",
        },
        body: {
          ar: "إسكات انهيار بفحص إضافي دون فهم مصدر القيمة الفاسدة يؤجل كارثة. اعزل السبب الجذري أولًا.",
          en: "Silencing a crash with an extra check without understanding the corrupt value's source postpones disaster. Isolate the root cause first.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "اكسر عمدًا لتتعلم التقرير",
          en: "Break deliberately to learn the report",
        },
        body: {
          ar: "تجاوز حدود مقصود تحت ASan يعلّمك قراءة التقرير في بيئة آمنة قبل خطأ حقيقي غامض.",
          en: "A deliberate overflow under ASan teaches you to read the report safely before a real mysterious bug.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جلسة GDB موجهة",
          en: "A guided GDB session",
        },
        prompt: {
          ar: "جمّع مثال المضروب بـ -g -O0 وتمرن: break main وrun وnext وprint وbacktrace داخل factorial.",
          en: "Compile the factorial example with -g -O0 and practice: break main, run, next, print, and backtrace inside factorial.",
        },
        requirements: {
          ar: ["توقف عند main وfactorial", "فحص n وresult"],
          en: ["Stop at main and factorial", "Inspect n and result"],
        },
        hint: {
          ar: "step يدخلك الدالة وnext يتخطاها.",
          en: "step enters the function, next skips over it.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nstatic int factorial(int n) {\n    int result = 1;\n    for (int i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\nint main(void) {\n    for (int n = 0; n <= 5; n++) {\n        printf("%d! = %d\\n", n, factorial(n));\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "الحل هو البرنامج نفسه؛ التمرين في جلسة GDB لا في تعديل الشيفرة.",
            en: "The solution is the program itself; the exercise is the GDB session, not a code change.",
          },
        },
      },
      {
        title: {
          ar: "اصطد تجاوزًا بالمعقّم",
          en: "Catch an overflow with the sanitizer",
        },
        prompt: {
          ar: "خذ مثال القسم الثاني وغيّر حد الحلقة إلى i <= 3 وجمّع بالمعقّمات واقرأ التقرير ثم أصلح.",
          en: "Take the second section example, change the loop bound to i <= 3, compile with sanitizers, read the report, then fix.",
        },
        requirements: {
          ar: ["تقرير يسمي السطر", "إصلاح وإعادة تشغيل نظيفة"],
          en: ["Report naming the line", "Fix and clean rerun"],
        },
        hint: {
          ar: "ASan يسمي heap-buffer-overflow وحجم التخصيص.",
          en: "ASan names heap-buffer-overflow and the allocation size.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *values = malloc(3 * sizeof(*values));\n    if (values == NULL) return 1;\n    values[0] = 10;\n    values[1] = 20;\n    values[2] = 30;\n    int sum = 0;\n    for (int i = 0; i < 3; i++) {\n        sum += values[i];\n    }\n    printf("Sum: %d\\n", sum);\n    free(values);\n    return 0;\n}\n',
          explanation: {
            ar: "الحل هو النسخة السليمة بحد i < 3 وتحرير كامل.",
            en: "The solution is the sound version with bound i < 3 and full freeing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "منهجية: إعادة إنتاج وعزل وفرضية وسبب جذري واختبار منع رجوع.",
      "GDB بـ -g -O0: نقاط توقف وخطوات وفحص وbacktrace.",
      "ASan وUBSan يكشفان أخطاء ذاكرة وUB بسطر دقيق في التطوير.",
      "Valgrind بديل شامل بلا إعادة تجميع.",
    ],
    takeawaysEn: [
      "Methodology: reproduce, isolate, hypothesize, root cause, regression test.",
      "GDB with -g -O0: breakpoints, stepping, inspection, backtrace.",
      "ASan and UBSan catch memory errors and UB with exact lines in development.",
      "Valgrind is a thorough no-recompile alternative.",
    ],
    glossary: [
      {
        term: "Breakpoint",
        termAr: "نقطة التوقف",
        definition: {
          ar: "موضع يوقف عنده المصحح التنفيذ للفحص.",
          en: "A place where the debugger stops execution for inspection.",
        },
      },
      {
        term: "Backtrace",
        termAr: "تتبع الاستدعاءات",
        definition: {
          ar: "سلسلة الدوال التي أوصلت التنفيذ لنقطته الحالية.",
          en: "The chain of functions that brought execution to its current point.",
        },
      },
      {
        term: "Sanitizer",
        termAr: "المعقّم",
        definition: {
          ar: "فحص محقون وقت التجميع يكشف أخطاء ذاكرة وUB.",
          en: "Compile-time injected checking catching memory errors and UB.",
        },
      },
      {
        term: "Symbol information",
        termAr: "معلومات الرموز",
        definition: {
          ar: "ربط شيفرة الآلة بالأسطر والأسماء يضيفه -g.",
          en: "Mapping machine code to lines and names, added by -g.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nstatic int factorial(int n) {\n    int result = 1;\n    for (int i = 2; i <= n; i++) {\n        result *= i;\n    }\n    return result;\n}\n\nint main(void) {\n    for (int n = 0; n <= 5; n++) {\n        printf("%d! = %d\\n", n, factorial(n));\n    }\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "أول أمر في GDB بعد انهيار؟",
        questionEn: "First GDB command after a crash?",
        optionsAr: [
          "backtrace لرؤية سلسلة الاستدعاء",
          "run من جديد فورًا",
          "quit",
          "print بلا متغير",
        ],
        optionsEn: [
          "backtrace to see the call chain",
          "run again immediately",
          "quit",
          "print with no variable",
        ],
        answer: 0,
        explanationAr: "السلسلة تخبرك أين وكيف وصلت للانهيار.",
        explanationEn:
          "The chain tells you where and how you reached the crash.",
      },
      {
        questionAr: "-g -O0 في تجميع التصحيح تعني؟",
        questionEn: "-g -O0 in a debug compile means?",
        optionsAr: [
          "سرعة قصوى",
          "معلومات رموز وبلا تحسين فتطابق الأسطر التنفيذ",
          "حذف التحذيرات",
          "ربط ثابت",
        ],
        optionsEn: [
          "Maximum speed",
          "Symbol information and no optimization so lines match execution",
          "Deleting warnings",
          "Static linking",
        ],
        answer: 1,
        explanationAr: "الأسطر والأسماء تحتاج رموزًا وعدم قفز تحسين.",
        explanationEn:
          "Lines and names need symbols and no optimization jumping.",
      },
      {
        questionAr: "AddressSanitizer يكشف؟",
        questionEn: "AddressSanitizer catches?",
        optionsAr: [
          "أخطاء منطق عامة",
          "بطء خوارزمية",
          "تجاوز حدود واستخدام بعد تحرير وتسرب",
          "أسماء سيئة",
        ],
        optionsEn: [
          "General logic errors",
          "Algorithm slowness",
          "Out-of-bounds, use-after-free, and leaks",
          "Bad names",
        ],
        answer: 2,
        explanationAr: "فحص ذاكرة محقون وقت التجميع.",
        explanationEn: "Compile-time injected memory checking.",
      },
      {
        questionAr: "المعقّمات في الإصدار عادة؟",
        questionEn: "Sanitizers in release usually?",
        optionsAr: [
          "دائمًا إلزامية",
          "تمنع كل الأخطاء",
          "تستبدل الاختبارات",
          "لا، كلفتها سرعة وذاكرة؛ للتطوير والاختبار",
        ],
        optionsEn: [
          "Always mandatory",
          "They prevent all bugs",
          "They replace tests",
          "No, their cost is speed and memory; for development and testing",
        ],
        answer: 3,
        explanationAr: "أداة تطوير قوية لا بديل عن تصميم آمن.",
        explanationEn:
          "A powerful development tool, not a substitute for safe design.",
      },
    ],
  },
  {
    slug: "c-makefiles-linking-libraries",
    titleAr: "Makefiles والربط والمكتبات: بناء مشاريع حقيقية",
    titleEn: "Makefiles, linking, and libraries: building real projects",
    summaryAr:
      "من ملف واحد إلى مشروع: ترجمة منفصلة وملفات كائنات، Makefile بقواعد واعتماديات وبناء تزايدي، مكتبات ساكنة وديناميكية، وأعلام ربط مثل -lm وترتيبها، وأهداف clean وtest.",
    summaryEn:
      "From one file to a project: separate compilation and object files, a Makefile with rules, dependencies, and incremental builds, static and dynamic libraries, link flags such as -lm and their order, and clean and test targets.",
    duration: "85 دقيقة",
    source: "https://www.gnu.org/software/make/manual/make.html",
    prerequisitesAr: ["ملفات متعددة وحراس ترويسات وخط التجميع."],
    prerequisitesEn: [
      "Multiple files, header guards, and the compilation pipeline.",
    ],
    objectivesAr: [
      "ترجمة كل .c لملف كائن .o وربطها تنفيذيًا واحدًا.",
      "كتابة Makefile بقواعد واعتماديات ومتغيرات وأهداف all وclean وtest.",
      "فهم البناء التزايدي: إعادة ترجمة المتغير فقط.",
      "التمييز بين مكتبة ساكنة .a وديناميكية .so ومتى تختار كلًا.",
      "ربط مكتبة رياضيات بـ -lm في موضعها الصحيح بعد المصادر.",
    ],
    objectivesEn: [
      "Compile each .c to an object .o and link them into one executable.",
      "Write a Makefile with rules, dependencies, variables, and all, clean, test targets.",
      "Understand incremental builds: recompiling only what changed.",
      "Distinguish static .a and dynamic .so libraries and when to choose each.",
      "Link the math library with -lm in its correct position after sources.",
    ],
    explanationAr: [
      "الترجمة المنفصلة: كل ملف .c وحدة ترجمة تترجم لملف كائن .o فيه شيفرة آلة ومراجع خارجية غير محلولة، ثم الرابط يجمع الكائنات والمكتبات ويصل كل مرجع بتعريفه. خطأ undefined reference يعني تعريفًا غائبًا عن الربط، وmultiple definition يعني تعريفين لاسم واحد. الترويسات تعلن، والتنفيذات تعرّف مرة واحدة.",
      "Makefile يصف قواعد: هدف واعتماديات وأمر بناء. `app: main.o util.o` ثم أمر الربط، و`%.o: %.c` قاعدة نمطية لترجمة أي مصدر. make يقارن أزمنة التعديل فيعيد بناء المتغير فقط، بناء تزايدي يوفر وقتًا ضخمًا في مشاريع كبيرة. متغيرات CC وCFLAGS توحّد الأعلام، وأهداف .PHONY مثل clean وtest ليست ملفات بل إجراءات.",
      "المكتبة الساكنة .a أرشيف كائنات يُنسخ ما يلزم منه داخل التنفيذي: استقلال أكبر وحجم أكبر وتحديث بإعادة ربط. الديناميكية .so تُحمَّل وقت التشغيل وتتشاركها برامج: حجم أصغر وتحديث مركزي وخطر غيابها أو اختلاف إصدارها. ربط مكتبة نظام بـ -lاسم بعد المصادر والكائنات؛ الترتيب مهم لأن الرابط يعالج من اليسار لليمين غالبًا: `gcc main.c -lm`.",
    ],
    explanationEn: [
      "Separate compilation: each .c file is a translation unit compiled to an object .o with machine code and unresolved external references; then the linker combines objects and libraries and connects every reference to its definition. An undefined reference error means a definition missing from the link; multiple definition means two definitions of one name. Headers declare; implementations define once.",
      "A Makefile describes rules: target, dependencies, and build command. `app: main.o util.o` then the link command, and `%.o: %.c` a pattern rule compiling any source. make compares modification times and rebuilds only what changed — incremental building saving huge time in large projects. CC and CFLAGS variables unify flags, and .PHONY targets like clean and test are actions, not files.",
      "A static library .a is an archive of objects whose needed parts copy into the executable: more independence, larger size, update by relinking. A dynamic .so loads at runtime and is shared by programs: smaller size, central updates, and risk of absence or version mismatch. Link a system library with -lname after sources and objects; order matters because the linker generally processes left to right: `gcc main.c -lm`.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: نواة مشروع وقاعدة بناء",
          en: "Start here: a project kernel and build rule",
        },
        paragraphs: {
          ar: [
            "دالتان static داخل ملف واحد اليوم، وغدًا تنفصلان في util.c مع ترويسة. أمر البناء القياسي بأعلامنا الصارمة هو نواة أي Makefile.",
          ],
          en: [
            "Two static functions in one file today; tomorrow they split into util.c with a header. The standard build command with our strict flags is any Makefile's kernel.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nstatic int add(int a, int b) {\n    return a + b;\n}\n\nstatic int multiply(int a, int b) {\n    return a * b;\n}\n\nint main(void) {\n    printf("add(2, 3) = %d\\n", add(2, 3));\n    printf("multiply(2, 3) = %d\\n", multiply(2, 3));\n    return 0;\n}\n',
          expectedOutput: "add(2, 3) = 5\nmultiply(2, 3) = 6",
          explanation: {
            ar: "(1) دالتان static رؤية ملف فقط. (2) البناء: gcc -std=c17 -Wall -Wextra -g -o app main.c. (3) عند الانفصال: gcc -c util.c ينتج util.o، وgcc -c main.c ينتج main.o، وgcc main.o util.o -o app يربط. (4) Makefile يختصر هذا كله في make واحدة.",
            en: "(1) Two static functions with file-only visibility. (2) Build: gcc -std=c17 -Wall -Wextra -g -o app main.c. (3) When split: gcc -c util.c produces util.o, gcc -c main.c produces main.o, gcc main.o util.o -o app links. (4) A Makefile abbreviates all this into one make.",
          },
        },
      },
      {
        title: {
          ar: "ربط مكتبة الرياضيات بـ -lm",
          en: "Linking the math library with -lm",
        },
        paragraphs: {
          ar: [
            "دوال math.h تحتاج ربط مكتبة الرياضيات على Linux: gcc main.c -lm. جرّب حذف -lm واقرأ خطأ undefined reference لتتعرف عليه.",
          ],
          en: [
            "math.h functions need linking the math library on Linux: gcc main.c -lm. Try removing -lm and read the undefined reference error to recognize it.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <math.h>\n\nint main(void) {\n    double side = 3.0;\n    printf("sqrt(16) = %.1f\\n", sqrt(16.0));\n    printf("pow(2, 10) = %.0f\\n", pow(2.0, 10.0));\n    printf("hypotenuse(3, 4) = %.1f\\n", hypot(side, 4.0));\n    return 0;\n}\n',
          expectedOutput:
            "sqrt(16) = 4.0\npow(2, 10) = 1024\nhypotenuse(3, 4) = 5.0",
          explanation: {
            ar: "(1) `#include <math.h>` يعلن الدوال فقط؛ تعريفاتها في مكتبة منفصلة. (2) sqrt وpow وhypot من المكتبة الرياضية. (3) الربط: gcc -std=c17 -Wall -Wextra main.c -lm و-lm بعد المصدر. (4) بلا -lm خطأ رابط لا خطأ ترجمة.",
            en: "(1) `#include <math.h>` only declares functions; definitions live in a separate library. (2) sqrt, pow, hypot from the math library. (3) Linking: gcc -std=c17 -Wall -Wextra main.c -lm with -lm after the source. (4) Without -lm it is a linker error, not a compile error.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تبويب Makefile لا مسافات",
          en: "Makefile tabs, not spaces",
        },
        body: {
          ar: "أسطر أوامر Makefile تبدأ بحرف Tab حقيقي؛ المسافات خطأ missing separator شهير.",
          en: "Makefile command lines start with a real Tab character; spaces cause the famous missing separator error.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "ترتيب -l بعد المصادر",
          en: "-l order after sources",
        },
        body: {
          ar: "الرابط يعالج يسارًا ليمين؛ مكتبة قبل محتاجها قد تُهمل. ضع -lm أخيرًا.",
          en: "The linker processes left to right; a library before its user may be skipped. Put -lm last.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "هدف clean وtest من اليوم الأول",
          en: "clean and test targets from day one",
        },
        body: {
          ar: "make clean يزيل النواتج وmake test يشغل اختباراتك؛ عادة مشروع محترف منذ البداية.",
          en: "make clean removes outputs and make test runs your tests; a professional project habit from the start.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "اكتب Makefile لمشروع ملفين",
          en: "Write a Makefile for a two-file project",
        },
        prompt: {
          ar: "اكتب Makefile يبني app من main.o وutil.o بقاعدة نمطية وأهداف clean وtest، واختبره ببرنامج القسم الأول مقسمًا.",
          en: "Write a Makefile building app from main.o and util.o with a pattern rule and clean and test targets, testing it on the first section program split in two.",
        },
        requirements: {
          ar: ["متغيرا CC وCFLAGS", "قاعدة نمطية %.o", "هدفا clean وtest"],
          en: [
            "CC and CFLAGS variables",
            "Pattern rule %.o",
            "clean and test targets",
          ],
        },
        hint: {
          ar: "تذكر Tab قبل كل أمر.",
          en: "Remember Tab before every command.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nstatic int add(int a, int b) {\n    return a + b;\n}\n\nstatic int multiply(int a, int b) {\n    return a * b;\n}\n\nint main(void) {\n    printf("add(2, 3) = %d\\n", add(2, 3));\n    printf("multiply(2, 3) = %d\\n", multiply(2, 3));\n    return 0;\n}\n',
          explanation: {
            ar: "الحل البرمجي هو نواة المشروع؛ Makefile المقترح: CC=gcc وCFLAGS=-std=c17 -Wall -Wextra -g وقاعدة app: main.o util.o ثم ربط، وقاعدة %.o: %.c ثم ترجمة، وclean يحذف *.o وapp، وtest يشغل ./app.",
            en: "The code solution is the project kernel; the proposed Makefile: CC=gcc, CFLAGS=-std=c17 -Wall -Wextra -g, rule app: main.o util.o then link, pattern %.o: %.c then compile, clean removes *.o and app, test runs ./app.",
          },
        },
      },
      {
        title: {
          ar: "مكتبة ساكنة صغيرة",
          en: "A small static library",
        },
        prompt: {
          ar: "جمّع util.c إلى util.o ثم أرشفه في libutil.a بـ ar واربط main بها.",
          en: "Compile util.c to util.o, archive it into libutil.a with ar, and link main against it.",
        },
        requirements: {
          ar: ["gcc -c ثم ar rcs", "ربط -L. -lutil"],
          en: ["gcc -c then ar rcs", "Link -L. -lutil"],
        },
        hint: {
          ar: "ar rcs libutil.a util.o ينشئ الأرشيف.",
          en: "ar rcs libutil.a util.o creates the archive.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nstatic int add(int a, int b) {\n    return a + b;\n}\n\nstatic int multiply(int a, int b) {\n    return a * b;\n}\n\nint main(void) {\n    printf("add(2, 3) = %d\\n", add(2, 3));\n    printf("multiply(2, 3) = %d\\n", multiply(2, 3));\n    return 0;\n}\n',
          explanation: {
            ar: "الأوامر: gcc -c util.c ثم ar rcs libutil.a util.o ثم gcc main.c -L. -lutil -o app؛ التنفيذي يحمل نسخة الدوال المستخدمة.",
            en: "Commands: gcc -c util.c, then ar rcs libutil.a util.o, then gcc main.c -L. -lutil -o app; the executable carries a copy of used functions.",
          },
        },
      },
    ],
    takeawaysAr: [
      "ترجمة منفصلة لكائنات ثم ربط؛ undefined reference تعريف غائب.",
      "Makefile قواعد واعتماديات وبناء تزايدي وTab إلزامي.",
      "ساكنة تُنسخ داخل التنفيذي وديناميكية تُحمَّل وقت التشغيل.",
      "-l بعد المصادر، وclean وtest عادة من اليوم الأول.",
    ],
    takeawaysEn: [
      "Separate compilation to objects then linking; undefined reference means a missing definition.",
      "Makefile rules, dependencies, incremental builds, and mandatory Tabs.",
      "Static copies into the executable; dynamic loads at runtime.",
      "-l after sources; clean and test as a day-one habit.",
    ],
    glossary: [
      {
        term: "Object file",
        termAr: "ملف الكائن",
        definition: {
          ar: "ناتج ترجمة وحدة واحدة قبل الربط النهائي.",
          en: "Output of compiling one unit before final linking.",
        },
      },
      {
        term: "Makefile",
        termAr: "ملف البناء",
        definition: {
          ar: "قواعد اعتماديات وأوامر بناء يديرها make.",
          en: "Dependency rules and build commands managed by make.",
        },
      },
      {
        term: "Static library",
        termAr: "المكتبة الساكنة",
        definition: {
          ar: "أرشيف كائنات تُنسخ أجزاؤه اللازمة داخل التنفيذي.",
          en: "An object archive whose needed parts copy into the executable.",
        },
      },
      {
        term: "Dynamic library",
        termAr: "المكتبة الديناميكية",
        definition: {
          ar: "مكتبة تُحمَّل وقت التشغيل وتتشاركها برامج.",
          en: "A library loaded at runtime and shared by programs.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nstatic int add(int a, int b) {\n    return a + b;\n}\n\nstatic int multiply(int a, int b) {\n    return a * b;\n}\n\nint main(void) {\n    printf("add(2, 3) = %d\\n", add(2, 3));\n    printf("multiply(2, 3) = %d\\n", multiply(2, 3));\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "undefined reference تعني؟",
        questionEn: "undefined reference means?",
        optionsAr: [
          "تعريف دالة مستخدمة غائب عن الربط",
          "خطأ إملائي في تعليق",
          "ملف ترويسة مفقود حتمًا",
          "انهيار تشغيل",
        ],
        optionsEn: [
          "A used function's definition is missing from the link",
          "A typo in a comment",
          "Necessarily a missing header",
          "Runtime crash",
        ],
        answer: 0,
        explanationAr: "الترجمة نجحت والرابط لم يجد التعريف.",
        explanationEn:
          "Compilation succeeded and the linker found no definition.",
      },
      {
        questionAr: "البناء التزايدي في make يعني؟",
        questionEn: "Incremental building in make means?",
        optionsAr: [
          "بناء كل شيء دائمًا",
          "إعادة بناء المتغير اعتمادياته فقط",
          "حذف المصادر",
          "تجميع بلا ربط",
        ],
        optionsEn: [
          "Building everything always",
          "Rebuilding only what changed dependencies",
          "Deleting sources",
          "Compiling without linking",
        ],
        answer: 1,
        explanationAr: "مقارنة أزمنة تعديل توفر إعادة ترجمة.",
        explanationEn: "Modification-time comparison saves recompilation.",
      },
      {
        questionAr: "أين يضع -lm؟",
        questionEn: "Where does -lm go?",
        optionsAr: [
          "قبل كل شيء دائمًا",
          "داخل الشيفرة",
          "بعد المصادر والكائنات المحتاجة إليه",
          "في الترويسة",
        ],
        optionsEn: [
          "Always before everything",
          "Inside the code",
          "After the sources and objects needing it",
          "In the header",
        ],
        answer: 2,
        explanationAr: "الرابط يعالج يسارًا ليمين غالبًا.",
        explanationEn: "The linker generally processes left to right.",
      },
      {
        questionAr: "مكتبة ديناميكية تتميز بـ؟",
        questionEn: "A dynamic library is distinguished by?",
        optionsAr: [
          "نسخ كامل داخل كل تنفيذي",
          "غياب الحاجة لربط",
          "عمل بلا نظام تشغيل",
          "تحميل وقت التشغيل ومشاركة بين برامج",
        ],
        optionsEn: [
          "Full copy inside every executable",
          "No linking needed",
          "Working without an OS",
          "Runtime loading and sharing among programs",
        ],
        answer: 3,
        explanationAr: "حجم أصغر وتحديث مركزي مقابل خطر غياب.",
        explanationEn: "Smaller size and central updates versus absence risk.",
      },
    ],
  },
  {
    slug: "c-standard-library-deep",
    titleAr: "المكتبة القياسية بعمق: نصوص وتحويل وعشوائية ووقت",
    titleEn:
      "The standard library in depth: strings, conversion, randomness, time",
    summaryAr:
      "جولة عملية في مكتبة C القياسية: تحويل آمن بـ strtol مع مؤشر نهاية، تصنيف حروف ctype بتحويل unsigned char، عشوائية مزروعة قابلة لإعادة الإنتاج، ووقت وتاريخ، ودوال ذاكرة ونصوص بحدود آمنة.",
    summaryEn:
      "A practical tour of C's standard library: safe conversion with strtol and an end pointer, ctype character classification with unsigned char casts, seeded reproducible randomness, time and date, and bounds-safe memory and string functions.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/string/byte/strtol",
    prerequisitesAr: ["السلاسل والملفات والماكرو."],
    prerequisitesEn: ["Strings, files, and macros."],
    objectivesAr: [
      "تحويل نص لعدد بـ strtol وفحص مؤشر النهاية والمدى بدل atoi الصامتة.",
      "استخدام ctype بتحويل unsigned char لتجنب سلوك غير معرّف مع قيم سالبة.",
      "زرع rand ببذرة ثابتة لاختبارات قابلة لإعادة الإنتاج وفهم حدود جودتها.",
      "قياس زمن تنفيذ بـ clock وحساب فرق توقيتات.",
      "اختيار دوال مكتبة محدودة الحجم ورفض الخطرة منها.",
    ],
    objectivesEn: [
      "Convert text to a number with strtol, checking the end pointer and range instead of silent atoi.",
      "Use ctype with unsigned char casts to avoid undefined behavior on negative values.",
      "Seed rand with a fixed seed for reproducible tests and understand its quality limits.",
      "Measure execution time with clock and compute time differences.",
      "Choose size-bounded library functions and reject dangerous ones.",
    ],
    explanationAr: [
      "تحويل النص لعدد بـ atoi صامت الفشل: لا يميز صفرًا حقيقيًا من خطأ. strtol احترافية: ترجع القيمة وتضع في مؤشر نهاية أول حرف لم يُحوَّل، فتتحقق أن النص كله عدد وأن لا بقايا، مع errno لفيض المدى. قاعدة عامة: أي دالة مكتبة تخبرك بنجاحها افحص إخبارها.",
      "دوال ctype مثل isdigit وtoupper تستقبل int لكن قيمتها الصالحة unsigned char أو EOF فقط؛ تمرير char سالب (حروف عربية في UTF-8 مثلًا) سلوك غير معرّف. الحل تحويل صريح `(unsigned char)c` دائمًا. العشوائية rand مولّد شبه عشوائي تزرعه srand؛ بذرة ثابتة تعطي تسلسلًا قابلًا لإعادة الإنتاج مثاليًا للاختبارات، لكنه غير آمن تشفيريًا أبدًا؛ للأسرار استخدم مولّد نظام التشغيل.",
      "الوقت: time يعطي ثواني منذ epoch، وclock يقيس زمن معالج لقياس أداء تقريبي، وdifftime فرق توقيتين. دوال ذاكرة memcpy وmemmove وmemset وmemcmp تنسخ وتقارن بايتات؛ memmove آمنة مع تداخل وmemcpy لا. اعرف مكتبتك قبل كتابة بدائل رديئة: نصف شيفرة C الاحترافية استدعاءات مكتبة صحيحة الاختيار والفحص.",
    ],
    explanationEn: [
      "Converting text to a number with atoi fails silently: it cannot distinguish a real zero from an error. strtol is professional: it returns the value and sets an end pointer to the first unconverted character, so you verify the whole text was a number with no leftovers, with errno for range overflow. General rule: any library function that reports success, check its report.",
      "ctype functions like isdigit and toupper take int but valid values are only unsigned char or EOF; passing a negative char (Arabic UTF-8 bytes, for example) is undefined behavior. The fix is an explicit `(unsigned char)c` cast always. rand randomness is a pseudo-random generator seeded by srand; a fixed seed gives a reproducible sequence ideal for tests, but it is never cryptographically safe; for secrets use the operating system's generator.",
      "Time: time gives seconds since epoch, clock measures processor time for rough performance measurement, and difftime differences two timestamps. Memory functions memcpy, memmove, memset, and memcmp copy and compare bytes; memmove is overlap-safe and memcpy is not. Know your library before writing poor replacements: half of professional C is well-chosen, well-checked library calls.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: strtol وحروف كبيرة بأمان",
          en: "Start here: strtol and safe uppercasing",
        },
        paragraphs: {
          ar: [
            "نص يبدأ بمسافات ورقم وكلمة: strtol تستخرج الرقم وتدلنا على الباقي، ثم تحويل حروف بتحويل unsigned char الآمن.",
          ],
          en: [
            "Text starting with spaces, a number, and a word: strtol extracts the number and points at the rest, then letters are uppercased with the safe unsigned char cast.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *text = "  42 apples";\n    char *end = NULL;\n    long number = strtol(text, &end, 10);\n    printf("Number: %ld, rest: \'%s\'\\n", number, end);\n    char word[] = "Hello";\n    for (size_t i = 0; word[i] != \'\\0\'; i++) {\n        word[i] = (char)toupper((unsigned char)word[i]);\n    }\n    printf("Upper: %s\\n", word);\n    printf("atoi demo: %d\\n", atoi("7"));\n    return 0;\n}\n',
          expectedOutput:
            "Number: 42, rest: ' apples'\nUpper: HELLO\natoi demo: 7",
          explanation: {
            ar: "(1) `strtol(text, &end, 10)` يحول بأساس عشري ويضع end عند أول حرف غير رقمي. (2) الباقي ' apples' يثبت أن التحويل توقف عند المسافة. (3) `toupper((unsigned char)word[i])` تحويل آمن قبل التصنيف. (4) atoi تعمل لكن بلا إخبار فشل؛ قارن واختر strtol للإدخال الحقيقي.",
            en: "(1) `strtol(text, &end, 10)` converts in base ten and sets end at the first non-digit. (2) The rest ' apples' proves conversion stopped at the space. (3) `toupper((unsigned char)word[i])` safe cast before classification. (4) atoi works but reports no failure; compare and choose strtol for real input.",
          },
        },
      },
      {
        title: {
          ar: "عشوائية مزروعة وبحث بمؤشر",
          en: "Seeded randomness and pointer search",
        },
        paragraphs: {
          ar: [
            "بذرة ثابتة 42 تعطي التسلسل نفسه كل تشغيل على المنصة نفسها، وبحث خطي يرجع مؤشر العنصر وفهرسه بطرح المؤشرات.",
          ],
          en: [
            "A fixed seed 42 gives the same sequence every run on the same platform, and a linear search returns an element pointer and its index by pointer subtraction.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n#include <time.h>\n\nint main(void) {\n    srand(42u);\n    printf("Seeded randoms:");\n    for (int i = 0; i < 5; i++) {\n        printf(" %d", rand() % 100);\n    }\n    printf("\\n");\n    int values[] = {5, 2, 9, 1, 7};\n    int key = 9;\n    int *found = NULL;\n    for (int i = 0; i < 5; i++) {\n        if (values[i] == key) found = &values[i];\n    }\n    printf("Found %d at index %ld\\n", *found, (long)(found - values));\n    return 0;\n}\n',
          expectedOutput: "Seeded randoms: 66 40 81 41 12\nFound 9 at index 2",
          explanation: {
            ar: "(1) `srand(42u)` بذرة ثابتة لإعادة إنتاج. (2) `rand() % 100` أعداد بين 0 و99 مع انحياز طفيف معروف. (3) البحث يحتفظ بمؤشر العنصر المطابق. (4) `found - values` طرح مؤشرين يعطي الفهرس 2. الأرقام العشوائية قد تختلف بين مكتبات منصات أخرى؛ الثبات على منصتك هو الدرس.",
            en: "(1) `srand(42u)` fixed seed for reproducibility. (2) `rand() % 100` numbers 0 to 99 with slight known bias. (3) Search keeps a pointer to the matching element. (4) `found - values` pointer subtraction gives index 2. Random numbers may differ across other platforms' libraries; stability on your platform is the lesson.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "atoi صامتة الفشل",
          en: "atoi fails silently",
        },
        body: {
          ar: "لا تميز خطأ من صفر. للإدخال الحقيقي strtol بمؤشر نهاية وفحص مدى.",
          en: "It cannot distinguish error from zero. For real input, strtol with end pointer and range check.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ctype بقيمة سالبة",
          en: "ctype with a negative value",
        },
        body: {
          ar: "char سالب إلى isdigit سلوك غير معرّف. حوّل إلى unsigned char دائمًا.",
          en: "A negative char to isdigit is undefined behavior. Always cast to unsigned char.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "rand ليست للأسرار",
          en: "rand is not for secrets",
        },
        body: {
          ar: "تسلسلها قابل للتنبؤ من البذرة. كلمات مرور ورموز أمان من مولّد نظام التشغيل فقط.",
          en: "Its sequence is predictable from the seed. Passwords and security tokens only from the OS generator.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تحقق عدد كامل",
          en: "Validate a whole number",
        },
        prompt: {
          ar: "حوّل النص 123abc بـ strtol واطبع الرقم والباقي، ثم قرر إن كان عددًا كاملًا صالحًا.",
          en: "Convert the text 123abc with strtol, print number and rest, then decide if it is a fully valid number.",
        },
        requirements: {
          ar: ["مؤشر نهاية", "حكم ببقاء بقايا"],
          en: ["End pointer", "Judgment by leftovers"],
        },
        hint: {
          ar: "بقاء حروف بعد الرقم يعني نصًا غير نقي.",
          en: "Leftover characters after the number mean impure text.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    const char *text = "123abc";\n    char *end = NULL;\n    long value = strtol(text, &end, 10);\n    printf("Value: %ld, rest: \'%s\'\\n", value, end);\n    printf("Fully numeric? %s\\n", *end == \'\\0\' ? "yes" : "no");\n    return 0;\n}\n',
          explanation: {
            ar: "الباقي abc فالنص ليس عددًا كاملًا رغم نجاح جزئي.",
            en: "The rest is abc, so the text is not a whole number despite partial success.",
          },
        },
      },
      {
        title: {
          ar: "عدّ أرقام في نص",
          en: "Count digits in text",
        },
        prompt: {
          ar: "عدّ الأرقام في النص a1b22c333 بـ isdigit الآمنة واطبع العدد.",
          en: "Count digits in a1b22c333 with safe isdigit and print the count.",
        },
        requirements: {
          ar: ["تحويل unsigned char", "حلقة حتى الخاتمة"],
          en: ["unsigned char cast", "Loop to terminator"],
        },
        hint: {
          ar: "كل حرف رقمي يزيد العدّاد.",
          en: "Each digit character increments the counter.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *text = "a1b22c333";\n    int digits = 0;\n    for (size_t i = 0; text[i] != \'\\0\'; i++) {\n        if (isdigit((unsigned char)text[i])) digits++;\n    }\n    printf("Digits: %d\\n", digits);\n    return 0;\n}\n',
          explanation: {
            ar: "الأرقام 1 و2 و2 و3 و3 و3 مجموعها 6.",
            en: "Digits 1,2,2,3,3,3 total 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "strtol بمؤشر نهاية وفحص مدى بدل atoi الصامتة.",
      "ctype بتحويل unsigned char دائمًا.",
      "بذرة ثابتة لاختبارات قابلة لإعادة الإنتاج وrand ليست للأسرار.",
      "اعرف مكتبتك وافحص إخبار نجاح كل دالة.",
    ],
    takeawaysEn: [
      "strtol with end pointer and range check instead of silent atoi.",
      "ctype always with an unsigned char cast.",
      "Fixed seed for reproducible tests; rand is not for secrets.",
      "Know your library and check every function's success report.",
    ],
    glossary: [
      {
        term: "End pointer",
        termAr: "مؤشر النهاية",
        definition: {
          ar: "يدل على أول حرف لم يحوّله strtol.",
          en: "Points at the first character strtol did not convert.",
        },
      },
      {
        term: "Seed",
        termAr: "البذرة",
        definition: {
          ar: "قيمة بدء مولّد شبه عشوائي تحدد تسلسله.",
          en: "A pseudo-random generator's starting value deciding its sequence.",
        },
      },
      {
        term: "Epoch",
        termAr: "بداية التوقيت",
        definition: {
          ar: "لحظة مرجعية 1970 لعد ثواني الوقت.",
          en: "The 1970 reference moment for counting time seconds.",
        },
      },
      {
        term: "memmove",
        termAr: "نسخ آمن التداخل",
        definition: {
          ar: "نسخ بايتات يصح حتى مع تداخل المصدر والوجهة.",
          en: "Byte copying valid even when source and destination overlap.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n#include <ctype.h>\n\nint main(void) {\n    const char *text = "  42 apples";\n    char *end = NULL;\n    long number = strtol(text, &end, 10);\n    printf("Number: %ld, rest: \'%s\'\\n", number, end);\n    char word[] = "Hello";\n    for (size_t i = 0; word[i] != \'\\0\'; i++) {\n        word[i] = (char)toupper((unsigned char)word[i]);\n    }\n    printf("Upper: %s\\n", word);\n    printf("atoi demo: %d\\n", atoi("7"));\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "لماذا strtol أفضل من atoi للإدخال؟",
        questionEn: "Why is strtol better than atoi for input?",
        optionsAr: [
          "تخبر بالباقي والفيض فتتحقق من النقاء والمدى",
          "أسرع دائمًا",
          "تقبل نصوصًا عربية أعدادًا",
          "لا تحتاج فحصًا",
        ],
        optionsEn: [
          "It reports leftovers and overflow so you verify purity and range",
          "Always faster",
          "Accepts Arabic text as numbers",
          "Needs no checking",
        ],
        answer: 0,
        explanationAr: "إخبار الفشل هو الفرق الاحترافي.",
        explanationEn: "Failure reporting is the professional difference.",
      },
      {
        questionAr: "isdigit((unsigned char)c) لماذا التحويل؟",
        questionEn: "isdigit((unsigned char)c) why the cast?",
        optionsAr: [
          "للسرعة",
          "قيم char السالبة سلوك غير معرّف في ctype",
          "لتحويل الحرف لرقم",
          "زينة أسلوبية",
        ],
        optionsEn: [
          "For speed",
          "Negative char values are undefined behavior in ctype",
          "To convert the letter to a number",
          "Stylistic decoration",
        ],
        answer: 1,
        explanationAr: "الصالح unsigned char أو EOF فقط.",
        explanationEn: "Valid values are unsigned char or EOF only.",
      },
      {
        questionAr: "بذرة rand ثابتة تفيد في؟",
        questionEn: "A fixed rand seed is useful for?",
        optionsAr: [
          "توليد كلمات مرور آمنة",
          "تسريع البرنامج",
          "اختبارات قابلة لإعادة الإنتاج",
          "إلغاء العشوائية",
        ],
        optionsEn: [
          "Generating secure passwords",
          "Speeding the program",
          "Reproducible tests",
          "Removing randomness",
        ],
        answer: 2,
        explanationAr: "التسلسل نفسه كل تشغيل على المنصة نفسها.",
        explanationEn: "The same sequence every run on the same platform.",
      },
      {
        questionAr: "memcpy مع تداخل مصدر ووجهة؟",
        questionEn: "memcpy with overlapping source and destination?",
        optionsAr: [
          "آمن دائمًا",
          "يبطأ فقط",
          "خطأ تجميع",
          "سلوك غير معرّف؛ استخدم memmove",
        ],
        optionsEn: [
          "Always safe",
          "Only slower",
          "Compile error",
          "Undefined behavior; use memmove",
        ],
        answer: 3,
        explanationAr: "memmove مصممة للتداخل.",
        explanationEn: "memmove is designed for overlap.",
      },
    ],
  },
];
