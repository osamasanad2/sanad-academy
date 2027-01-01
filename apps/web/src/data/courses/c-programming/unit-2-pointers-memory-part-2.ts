import type { CourseLesson } from "@/data/course-types";

export const cUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "c-dynamic-memory-stack-heap",
    titleAr: "الذاكرة الديناميكية: المكدّس والكومة وmalloc وfree",
    titleEn: "Dynamic memory: stack, heap, malloc, and free",
    summaryAr:
      "حين لا تعرف الحجم قبل التشغيل: فرق المكدّس والكومة في العمر والإدارة، malloc وcalloc وrealloc وfree، فحص NULL، ونمط المصفوفة النامية بمضاعفة السعة، وقواعد الملكية التي تمنع التسرب والتحرير المزدوج.",
    summaryEn:
      "When size is unknown before runtime: stack versus heap in lifetime and management; malloc, calloc, realloc, and free; NULL checking; the growing-array pattern with capacity doubling; and ownership rules preventing leaks and double free.",
    duration: "95 دقيقة",
    source: "https://en.cppreference.com/w/c/memory/malloc",
    prerequisitesAr: ["المؤشرات وحسابها والمصفوفات."],
    prerequisitesEn: ["Pointers, pointer arithmetic, and arrays."],
    objectivesAr: [
      "التمييز بين ذاكرة المكدّس التلقائية وذاكرة الكومة اليدوية في العمر والحجم.",
      "تخصيص مصفوفة بـ malloc وفحص NULL وتحريرها بـ free وتصفير المؤشر.",
      "استخدام calloc لذاكرة مصفّرة وrealloc للنمو دون فقدان الأصل عند الفشل.",
      "بناء مصفوفة نامية بمضاعفة السعة وفهم كلفتها المستهلَكة.",
      "تطبيق قواعد الملكية: كل تخصيص له مالك واحد يحرره مرة واحدة.",
    ],
    objectivesEn: [
      "Distinguish automatic stack memory from manual heap memory in lifetime and size.",
      "Allocate an array with malloc, check NULL, free it, and null the pointer.",
      "Use calloc for zeroed memory and realloc for growth without losing the original on failure.",
      "Build a growing array with capacity doubling and understand its amortized cost.",
      "Apply ownership rules: every allocation has one owner who frees it exactly once.",
    ],
    explanationAr: [
      "ذاكرة المكدّس (Stack) للمتغيرات المحلية: تُحجز عند دخول الدالة وتُحرر تلقائيًا عند خروجها، سريعة لكن محدودة الحجم وعمرها عمر الاستدعاء. ذاكرة الكومة (Heap) تطلبها صراحة بـ malloc فتعيش حتى تحررها بـ free، بحجم يقرره وقت التشغيل. تحتاج الكومة حين يعتمد الحجم على إدخال المستخدم أو يجب أن تعيش البيانات بعد خروج الدالة المنشئة.",
      "`malloc(count * sizeof(*values))` يطلب بايتات كافية ويرجع عنوانها أو NULL عند الفشل؛ افحص دائمًا قبل الاستخدام. الذاكرة المخصصة غير مهيأة تحمل قمامة؛ calloc يصفّرها. free يعيد الذاكرة، وبعده المؤشر معلّق (Dangling) يشير لذاكرة لم تعد لك؛ صفّره فورًا `values = NULL;` فيصبح أي استخدام خاطئ لاحق فحصًا واضحًا لا فسادًا صامتًا. تحرير الذاكرة نفسها مرتين سلوك غير معرّف.",
      "realloc يغيّر حجم تخصيص قائم وقد ينقله لعنوان جديد ناسخًا المحتوى. النمط الآمن: خزّن النتيجة في مؤشر مؤقت؛ إن فشلت ورجعت NULL بقي الأصل صالحًا لتقرر، وإن نجحت حدّث مؤشرك. المصفوفة النامية بمضاعفة السعة عند الامتلاء تجعل كلفة الإضافة متوسطة ثابتة، وهي فكرة vector في كل اللغات. الملكية قاعدة ذهبية: لكل تخصيص مالك واحد مسؤول عن تحريره مرة واحدة، ووثّق من المالك في تعليق أو اسم.",
    ],
    explanationEn: [
      "Stack memory is for local variables: reserved when a function is entered and freed automatically when it exits, fast but limited in size and lifetime tied to the call. Heap memory you request explicitly with malloc and it lives until you free it, with a size decided at runtime. You need the heap when size depends on user input or data must outlive the creating function.",
      "`malloc(count * sizeof(*values))` requests enough bytes and returns their address or NULL on failure; always check before use. Allocated memory is uninitialized garbage; calloc zeroes it. free returns the memory, after which the pointer dangles, pointing at memory no longer yours; null it immediately `values = NULL;` so later misuse becomes a clear check, not silent corruption. Freeing the same memory twice is undefined behavior.",
      "realloc changes an existing allocation's size and may move it to a new address, copying contents. The safe pattern: store the result in a temporary pointer; if it fails and returns NULL the original stays valid for you to decide, and if it succeeds update your pointer. A growing array doubling capacity when full makes append cost amortized constant — the vector idea in every language. Ownership is the golden rule: every allocation has one owner responsible for freeing it exactly once; document who the owner is in a comment or name.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مصفوفة على الكومة",
          en: "Start here: an array on the heap",
        },
        paragraphs: {
          ar: [
            "أربعة أعداد مخصصة ديناميكيًا، تُملأ وتُطبع ثم تُحرر. لاحظ دورة الحياة الكاملة: تخصيص، فحص، استخدام، تحرير، تصفير مؤشر.",
          ],
          en: [
            "Four dynamically allocated numbers, filled, printed, then freed. Notice the full lifecycle: allocate, check, use, free, null the pointer.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t count = 4;\n    int *values = malloc(count * sizeof(*values));\n    if (values == NULL) {\n        fprintf(stderr, "Out of memory\\n");\n        return 1;\n    }\n    for (size_t i = 0; i < count; i++) {\n        values[i] = (int)(i + 1) * 10;\n    }\n    for (size_t i = 0; i < count; i++) {\n        printf("%d ", values[i]);\n    }\n    printf("\\n");\n    free(values);\n    values = NULL;\n    return 0;\n}\n',
          expectedOutput: "10 20 30 40 ",
          explanation: {
            ar: "(1) `malloc(count * sizeof(*values))` بايتات لأربعة int؛ sizeof(*values) يبقى صحيحًا إن تغير النوع. (2) فحص NULL قبل أي استخدام، ورسالة الخطأ إلى stderr. (3) values[i] تعمل كما المصفوفة تمامًا لأن المؤشر عنوان أول عنصر. (4) `free(values); values = NULL;` تحرير ثم تصفير ضد الاستخدام المعلّق.",
            en: "(1) `malloc(count * sizeof(*values))` bytes for four ints; sizeof(*values) stays correct if the type changes. (2) NULL check before any use, error message to stderr. (3) values[i] works exactly like an array because the pointer is the first element's address. (4) `free(values); values = NULL;` free then null against dangling use.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفة نامية بمضاعفة السعة",
          en: "A growing array with capacity doubling",
        },
        paragraphs: {
          ar: [
            "نبدأ بسعة 2 ونضيف 5 عناصر؛ عند الامتلاء نضاعف بـ realloc الآمن. هذا هو قلب كل قائمة ديناميكية في أي لغة.",
          ],
          en: [
            "Start with capacity 2 and append 5 elements; when full, double with safe realloc. This is the heart of every dynamic list in any language.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t capacity = 2;\n    size_t count = 0;\n    int *values = malloc(capacity * sizeof(*values));\n    if (values == NULL) return 1;\n    for (int next = 1; next <= 5; next++) {\n        if (count == capacity) {\n            capacity *= 2;\n            int *grown = realloc(values, capacity * sizeof(*grown));\n            if (grown == NULL) {\n                free(values);\n                return 1;\n            }\n            values = grown;\n            printf("Grew to capacity %zu\\n", capacity);\n        }\n        values[count++] = next;\n    }\n    for (size_t i = 0; i < count; i++) printf("%d ", values[i]);\n    printf("\\n");\n    free(values);\n    return 0;\n}\n',
          expectedOutput: "Grew to capacity 4\nGrew to capacity 8\n1 2 3 4 5 ",
          explanation: {
            ar: "(1) capacity السعة المحجوزة وcount العناصر الفعلية؛ فرّق بينهما دائمًا. (2) عند count == capacity نضاعف السعة. (3) realloc في مؤشر مؤقت grown؛ الفشل يبقي الأصل فنحرره ونخرج بنظافة. (4) الإضافة values[count++] تكتب ثم تزيد العدد. النمو حدث مرتين فقط لخمس إضافات.",
            en: "(1) capacity is reserved space, count is actual elements; always distinguish them. (2) When count == capacity, double the capacity. (3) realloc into a temporary grown pointer; failure keeps the original so we free it and exit cleanly. (4) Appending values[count++] writes then increments count. Growth happened only twice for five appends.",
          },
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: مصفوفة بحجم يقرره المستخدم وقت التشغيل",
          "en": "Hands-on: an array whose size the user decides at runtime"
        },
        "paragraphs": {
          "ar": [
            "الذاكرة الديناميكية (Dynamic Memory) ذاكرة تطلبها من الكومة (Heap) وقت التشغيل بحجم لا تعرفه عند كتابة البرنامج، وتحرّرها بنفسك عند الانتهاء. تخيّل برنامج درجات لا يعرف عدد الطلاب إلا حين يسأل المستخدم. المصفوفة العادية حجمها ثابت في الشيفرة، أما malloc فيحجز الحجم المطلوب فعلًا.",
            "سطرًا سطرًا: malloc(n * sizeof(int)) يحجز مكانًا لعدد n من الأعداد الصحيحة ويعيد عنوانه، أو NULL إن فشل الحجز. فحص NULL إلزامي قبل الاستخدام، فالكتابة عبر مؤشر فارغ تنهار بالبرنامج. الحلقة تملأ الخانات كما في المصفوفة العادية تمامًا، لأن grades[i] تعمل على العنوان المحجوز. وأخيرًا free(grades) يعيد الذاكرة للنظام؛ نسيانها تسريب (Leak) يتراكم في البرامج الطويلة، وتحريرها مرتين خطأ يفسد الذاكرة. كل malloc يقابله free واحد، هذه هي القاعدة."
          ],
          "en": [
            "Dynamic memory is memory you request from the heap at runtime, in a size unknown when writing the program, and free yourself when done. Imagine a grades program that learns the student count only by asking the user. A normal array's size is fixed in code, while malloc reserves exactly the requested size.",
            "Line by line: malloc(n * sizeof(int)) reserves space for n integers and returns its address, or NULL if allocation fails. Checking NULL is mandatory before use; writing through a null pointer crashes the program. The loop fills slots exactly as with a normal array, because grades[i] works on the reserved address. Finally free(grades) returns the memory to the system; forgetting it is a leak accumulating in long-running programs, and freeing twice corrupts memory. Every malloc is matched by exactly one free: that is the rule."
          ]
        },
        "code": {
          "language": "c",
          "snippet": "#include <stdio.h>\n#include <stdlib.h>  // malloc وfree\n\nint main(void) {\n    int n = 4;  // عدد الطلاب، يقرره المستخدم عادة\n    int *grades = malloc(n * sizeof(int)); // حجز على الكومة\n    if (grades == NULL) return 1;          // فشل الحجز؟ توقف بأمان\n    for (int i = 0; i < n; i++) grades[i] = 80 + i * 5;\n    printf(\"last grade=%d\\n\", grades[n - 1]);\n    free(grades);  // إعادة الذاكرة: كل malloc يقابله free\n    return 0;\n}",
          "explanation": {
            "ar": "حجز بحجم وقت التشغيل مع فحص الفشل وتحرير واحد مقابل كل حجز.",
            "en": "Runtime-sized allocation with failure checking and one free matching each allocation."
          },
          "expectedOutput": "last grade=95"
        },
        "table": {
          "title": {
            "ar": "جدول: المكدس مقابل الكومة",
            "en": "Table: stack versus heap"
          },
          "headers": {
            "ar": [
              "الوجه",
              "المكدس (Stack)",
              "الكومة (Heap)"
            ],
            "en": [
              "Aspect",
              "Stack",
              "Heap"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "الحجم",
                "معروف عند الترجمة غالبًا",
                "يُقرر وقت التشغيل"
              ],
              "cellsEn": [
                "Size",
                "Usually known at compile time",
                "Decided at runtime"
              ]
            },
            {
              "cellsAr": [
                "العمر",
                "ينتهي بخروج الدالة",
                "يبقى حتى free"
              ],
              "cellsEn": [
                "Lifetime",
                "Ends when the function returns",
                "Lasts until free"
              ]
            },
            {
              "cellsAr": [
                "من يحرّر",
                "النظام تلقائيًا",
                "أنت، مرة واحدة"
              ],
              "cellsEn": [
                "Who frees",
                "The system automatically",
                "You, exactly once"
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
          ar: "تسرب الذاكرة",
          en: "Memory leak",
        },
        body: {
          ar: "تخصيص بلا تحرير يبقى محجوزًا حتى نهاية البرنامج؛ في برنامج طويل يتراكم حتى النفاد. كل malloc يقابله free في مسار واضح.",
          en: "An allocation without free stays reserved until program end; in a long program it accumulates to exhaustion. Every malloc has a matching free on a clear path.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام بعد التحرير",
          en: "Use after free",
        },
        body: {
          ar: "المؤشر المعلّق يقرأ ذاكرة أعيد تخصيصها لغيرك. صفّر المؤشر فور التحرير وافحصه.",
          en: "A dangling pointer reads memory reallocated to someone else. Null the pointer immediately after freeing and check it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "realloc في المؤشر نفسه",
          en: "realloc into the same pointer",
        },
        body: {
          ar: "values = realloc(values, ...) يفقد الأصل عند الفشل فلا تستطيع تحريره. استخدم مؤشرًا مؤقتًا دائمًا.",
          en: "values = realloc(values, ...) loses the original on failure so you cannot free it. Always use a temporary pointer.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مصفوفة مصفّرة بـ calloc",
          en: "Zeroed array with calloc",
        },
        prompt: {
          ar: "خصّص 3 أعداد بـ calloc واطبعها ثم حررها.",
          en: "Allocate 3 numbers with calloc, print them, then free.",
        },
        requirements: {
          ar: ["فحص NULL", "تحرير وتصفير"],
          en: ["NULL check", "Free and null"],
        },
        hint: {
          ar: "calloc(count, sizeof(int)) يصفّر الذاكرة.",
          en: "calloc(count, sizeof(int)) zeroes the memory.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    int *values = calloc(3, sizeof(*values));\n    if (values == NULL) return 1;\n    for (int i = 0; i < 3; i++) printf("%d ", values[i]);\n    printf("\\n");\n    free(values);\n    values = NULL;\n    return 0;\n}\n',
          explanation: {
            ar: "calloc يضمن أصفارًا بدل قمامة malloc.",
            en: "calloc guarantees zeros instead of malloc garbage.",
          },
        },
      },
      {
        title: {
          ar: "نسخة ديناميكية من نص",
          en: "A dynamic copy of a string",
        },
        prompt: {
          ar: "خصّص ذاكرة بحجم نص + 1 وانسخه بـ memcpy واطبعه ثم حرره.",
          en: "Allocate memory sized string + 1, copy with memcpy, print, then free.",
        },
        requirements: {
          ar: ["حجم strlen + 1", "تحرير بعد الطباعة"],
          en: ["Size strlen + 1", "Free after printing"],
        },
        hint: {
          ar: "لا تنس بايت الخاتمة الصفرية في الحجم والنسخ.",
          en: "Do not forget the terminator byte in size and copy.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n#include <string.h>\n\nint main(void) {\n    const char *source = "dynamic";\n    size_t size = strlen(source) + 1;\n    char *copy = malloc(size);\n    if (copy == NULL) return 1;\n    memcpy(copy, source, size);\n    printf("%s\\n", copy);\n    free(copy);\n    return 0;\n}\n',
          explanation: {
            ar: "النسخ يشمل الخاتمة لأن الحجم strlen + 1.",
            en: "The copy includes the terminator because size is strlen + 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المكدّس تلقائي محدود العمر، والكومة يدوية تعيش حتى free.",
      "افحص NULL دائمًا، وحرر مرة واحدة، وصفّر المؤشر بعدها.",
      "realloc بمؤشر مؤقت، ونمو بمضاعفة السعة.",
      "لكل تخصيص مالك واحد مسؤول عن تحريره.",
    ],
    takeawaysEn: [
      "The stack is automatic with limited lifetime; the heap is manual until free.",
      "Always check NULL, free exactly once, and null the pointer after.",
      "realloc through a temporary pointer; grow by doubling capacity.",
      "Every allocation has one owner responsible for freeing it.",
    ],
    glossary: [
      {
        term: "Stack",
        termAr: "المكدّس",
        definition: {
          ar: "ذاكرة المتغيرات المحلية التلقائية بعمر الاستدعاء.",
          en: "Automatic local-variable memory with call lifetime.",
        },
      },
      {
        term: "Heap",
        termAr: "الكومة",
        definition: {
          ar: "ذاكرة ديناميكية تطلبها بـ malloc وتحررها بـ free.",
          en: "Dynamic memory requested with malloc and freed with free.",
        },
      },
      {
        term: "Memory leak",
        termAr: "تسرب الذاكرة",
        definition: {
          ar: "تخصيص لم يُحرر فبقي محجوزًا بلا فائدة.",
          en: "An allocation never freed, staying reserved uselessly.",
        },
      },
      {
        term: "Dangling pointer",
        termAr: "المؤشر المعلّق",
        definition: {
          ar: "مؤشر لذاكرة حُررت ولم تعد صالحة.",
          en: "A pointer to freed memory that is no longer valid.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    size_t count = 4;\n    int *values = malloc(count * sizeof(*values));\n    if (values == NULL) {\n        fprintf(stderr, "Out of memory\\n");\n        return 1;\n    }\n    for (size_t i = 0; i < count; i++) {\n        values[i] = (int)(i + 1) * 10;\n    }\n    for (size_t i = 0; i < count; i++) {\n        printf("%d ", values[i]);\n    }\n    printf("\\n");\n    free(values);\n    values = NULL;\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "متى تحتاج الكومة بدل المكدّس؟",
        questionEn: "When do you need the heap instead of the stack?",
        optionsAr: [
          "حجم يعتمد على وقت التشغيل أو عمر يتجاوز الدالة",
          "لكل متغير صغير",
          "للطباعة",
          "حين لا توجد دوال",
        ],
        optionsEn: [
          "Size depends on runtime or lifetime outlives the function",
          "For every small variable",
          "For printing",
          "When there are no functions",
        ],
        answer: 0,
        explanationAr: "المكدّس محدود العمر والحجم؛ الكومة مرنة بمسؤولية.",
        explanationEn:
          "The stack is limited in lifetime and size; the heap is flexible with responsibility.",
      },
      {
        questionAr: "malloc رجعت NULL؛ ماذا تفعل؟",
        questionEn: "malloc returned NULL; what do you do?",
        optionsAr: [
          "استخدمه بحذر",
          "لا تستخدم المؤشر؛ عالج الفشل واخرج أو أعد المحاولة",
          "حرره",
          "اكتب فيه صفرًا",
        ],
        optionsEn: [
          "Use it carefully",
          "Do not use the pointer; handle failure and exit or retry",
          "Free it",
          "Write zero into it",
        ],
        answer: 1,
        explanationAr: "NULL تعني لا ذاكرة؛ فك إشارتها انهيار.",
        explanationEn: "NULL means no memory; dereferencing it crashes.",
      },
      {
        questionAr: "لماذا realloc في مؤشر مؤقت؟",
        questionEn: "Why realloc into a temporary pointer?",
        optionsAr: [
          "للسرعة",
          "لأن realloc تفرضه نحوًا",
          "عند الفشل يبقى الأصل صالحًا للتحرير أو الاستخدام",
          "لتصفير الذاكرة",
        ],
        optionsEn: [
          "For speed",
          "Because realloc syntax requires it",
          "On failure the original stays valid to free or use",
          "To zero the memory",
        ],
        answer: 2,
        explanationAr: "التعيين المباشر يفقد الأصل عند رجوع NULL.",
        explanationEn:
          "Direct assignment loses the original when NULL returns.",
      },
      {
        questionAr: "بعد free(values) الخطوة الصحيحة؟",
        questionEn: "After free(values), the correct step?",
        optionsAr: [
          "free(values) مرة أخرى",
          "قراءة values[0] للتأكد",
          "لا شيء أبدًا",
          "values = NULL ضد الاستخدام المعلّق",
        ],
        optionsEn: [
          "free(values) again",
          "Read values[0] to check",
          "Nothing ever",
          "values = NULL against dangling use",
        ],
        answer: 3,
        explanationAr: "التصفير يجعل الخطأ فحصًا واضحًا لا فسادًا صامتًا.",
        explanationEn:
          "Nulling makes misuse a clear check, not silent corruption.",
      },
    ],
  },
  {
    slug: "c-structs-unions-enums",
    titleAr: "الهياكل والاتحادات والتعدادات: أنواع من صنعك",
    titleEn: "Structs, unions, and enums: types of your own",
    summaryAr:
      "تجميع بيانات مرتبطة في struct واحد بحقول مسماة، الوصول بالنقطة والسهم، typedef للاختصار، enum لثوابت مسماة آمنة المعنى، وunion لذاكرة مشتركة، مع لمحة محاذاة وحشو تفسر الأحجام.",
    summaryEn:
      "Grouping related data in one struct with named fields, access by dot and arrow, typedef for brevity, enum for meaningfully named constants, and union for shared memory, with a glimpse of alignment and padding explaining sizes.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/language/struct",
    prerequisitesAr: ["المؤشرات والذاكرة الديناميكية والسلاسل."],
    prerequisitesEn: ["Pointers, dynamic memory, and strings."],
    objectivesAr: [
      "تعريف struct بحقول وتهيئته والوصول لحقوله بالنقطة.",
      "استخدام مؤشر لهيكل والسهم -> وتمرير الهيكل لدالة بمؤشر const.",
      "اختصار النوع بـ typedef وقراءة إعلاناته.",
      "استخدام enum لثوابت مسماة بدل أرقام سحرية.",
      "فهم union ذاكرة مشتركة ومتى يكون مناسبًا وخطر قراءة عضو غير المكتوب.",
    ],
    objectivesEn: [
      "Define a struct with fields, initialize it, and access fields by dot.",
      "Use a struct pointer with arrow -> and pass a struct to a function by const pointer.",
      "Shorten the type with typedef and read its declarations.",
      "Use enum for named constants instead of magic numbers.",
      "Understand union shared memory, when it fits, and the danger of reading the unwritten member.",
    ],
    explanationAr: [
      "الهيكل (Struct) نوع تجمعه أنت من حقول مسماة بأنواع مختلفة: طالب له اسم وعمر ومعدل في وحدة واحدة تنسخ وتُمرر وتُخزن في مصفوفة. الوصول بالنقطة `sara.age`، وعبر مؤشر بالسهم `p->age` اختصار `(*p).age`. تمرير الهيكل بالقيمة ينسخه كله؛ للهياكل الكبيرة مرر مؤشرًا، وconst إن كانت قراءة فقط. typedef يعطي اسمًا مختصرًا: `typedef struct { ... } Student;` فتكتب Student بدل struct Student.",
      "التعداد (Enum) ثوابت صحيحة مسماة: `enum Color { RED, GREEN, BLUE };` قيمها 0 و1 و2 افتراضيًا وتستطيع تعيين قيم صريحة. فائدته المعنى: كود يقول GREEN أوضح وأأمن من رقم 1 السحري، وswitch على تعداد يحذّر المترجم إن نسيت حالة. الاتحاد (Union) حقول تتشارك الذاكرة نفسها؛ حجمه حجم أكبر عضو، وكتابة عضو وقراءة آخر تفسير مختلف للبتات نفسها، مفيد في البروتوكولات والأنواع المتغيرة مع وسم يحدد العضو الحالي.",
      "حجم الهيكل قد يتجاوز مجموع حقوله بسبب المحاذاة (Alignment) والحشو (Padding): المعالج يفضل عناوين مضاعفة لحجم النوع فيُدخل فراغات بين الحقول. ترتيب الحقول من الأكبر إلى الأصغر يقلل الحشو غالبًا. لا تفترض تخطيطًا عند كتابة ملفات أو شبكات؛ سسلسل الحقول صراحة بايتًا بايتًا.",
    ],
    explanationEn: [
      "A struct is a type you assemble from named fields of different types: a student with name, age, and GPA in one unit that copies, passes, and stores in arrays. Access by dot `sara.age`, and through a pointer by arrow `p->age`, shorthand for `(*p).age`. Passing a struct by value copies it whole; for large structs pass a pointer, const if read-only. typedef gives a short name: `typedef struct { ... } Student;` so you write Student instead of struct Student.",
      "An enum is named integer constants: `enum Color { RED, GREEN, BLUE };` values 0, 1, 2 by default, and you can assign explicit values. Its benefit is meaning: code saying GREEN is clearer and safer than magic number 1, and switch over an enum warns if you forget a case. A union's fields share the same memory; its size is its largest member, and writing one member and reading another reinterprets the same bits — useful in protocols and variant types with a tag marking the current member.",
      "A struct's size may exceed the sum of its fields due to alignment and padding: the CPU prefers addresses that are multiples of the type size, inserting gaps between fields. Ordering fields largest to smallest usually reduces padding. Never assume layout when writing files or networks; serialize fields explicitly byte by byte.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: طالب بهيكل وسهم",
          en: "Start here: a student struct and arrow",
        },
        paragraphs: {
          ar: [
            "هيكل طالب مهيأ بقيم، طباعة حقوله بالنقطة، ثم تعديل عمره عبر مؤشر بالسهم، وقياس حجمه الحقيقي مع الحشو.",
          ],
          en: [
            "A student struct initialized with values, fields printed by dot, age modified through a pointer by arrow, and its real size measured with padding.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <string.h>\n\nstruct Student {\n    char name[32];\n    int age;\n    double gpa;\n};\n\nint main(void) {\n    struct Student sara = {"Sara", 21, 3.75};\n    printf("%s, age %d, GPA %.2f\\n", sara.name, sara.age, sara.gpa);\n    struct Student *p = &sara;\n    p->age = 22;\n    printf("Next year: %d\\n", sara.age);\n    printf("Size of Student: %zu bytes\\n", sizeof(struct Student));\n    return 0;\n}\n',
          expectedOutput:
            "Sara, age 21, GPA 3.75\nNext year: 22\nSize of Student: 48 bytes",
          explanation: {
            ar: "(1) `struct Student { char name[32]; int age; double gpa; };` تعريف نوع جديد بثلاثة حقول. (2) التهيئة بقيم بترتيب الحقول. (3) `sara.name` و`sara.age` وصول بالنقطة. (4) `p->age = 22;` سهم عبر مؤشر يعدّل الأصل. (5) الحجم 48 رغم أن 32+4+8=44؛ أربعة بايتات حشو لمحاذاة double.",
            en: "(1) `struct Student { char name[32]; int age; double gpa; };` defines a new type with three fields. (2) Initialization with values in field order. (3) `sara.name` and `sara.age` dot access. (4) `p->age = 22;` arrow through a pointer modifies the original. (5) Size is 48 although 32+4+8=44; four padding bytes align the double.",
          },
        },
      },
      {
        title: {
          ar: "enum وunion",
          en: "enum and union",
        },
        paragraphs: {
          ar: [
            "ثوابت مسماة بألوان، واتحاد يكتب عددًا فيقرأ حرفًا من البتات نفسها، وحجمه حجم أكبر عضو.",
          ],
          en: [
            "Named color constants, and a union writing a number then reading a character from the same bits, sized as its largest member.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nenum Color { RED, GREEN, BLUE };\n\nunion Value {\n    int as_int;\n    double as_double;\n    char as_char;\n};\n\nint main(void) {\n    enum Color favorite = GREEN;\n    printf("GREEN = %d\\n", favorite);\n    union Value v;\n    v.as_int = 65;\n    printf("as_int: %d, as_char: %c\\n", v.as_int, v.as_char);\n    printf("Size of union: %zu bytes\\n", sizeof(union Value));\n    return 0;\n}\n',
          expectedOutput:
            "GREEN = 1\nas_int: 65, as_char: A\nSize of union: 8 bytes",
          explanation: {
            ar: "(1) `enum Color { RED, GREEN, BLUE };` قيم تبدأ من صفر فـ GREEN تساوي 1. (2) `v.as_int = 65;` كتابة العضو الصحيح. (3) قراءة v.as_char تعطي 'A' لأن 65 رمزها في ASCII والذاكرة مشتركة. (4) حجم الاتحاد 8 بحجم double أكبر أعضائه.",
            en: "(1) `enum Color { RED, GREEN, BLUE };` values start at zero so GREEN equals 1. (2) `v.as_int = 65;` writes the integer member. (3) Reading v.as_char gives 'A' because 65 is its ASCII code and memory is shared. (4) The union's size is 8, its largest member double.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "note",
        title: {
          ar: "حجم الهيكل ليس مجموع حقوله",
          en: "Struct size is not the sum of fields",
        },
        body: {
          ar: "الحشو للمحاذاة يضيف فراغات. لا تكتب هيكلًا خامًا في ملف أو شبكة متوقعًا تخطيطًا ثابتًا.",
          en: "Alignment padding adds gaps. Do not write a raw struct to a file or network expecting fixed layout.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "قراءة عضو اتحاد غير مكتوب",
          en: "Reading an unwritten union member",
        },
        body: {
          ar: "تفسير بتات كتبها عضو آخر؛ مشروع أحيانًا بوعي وخطر بلا وسم يحدد العضو الحالي.",
          en: "Reinterpreting bits written by another member; sometimes legitimate with care, dangerous without a tag marking the current member.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "مرر الهيكل الكبير بمؤشر const",
          en: "Pass large structs by const pointer",
        },
        body: {
          ar: "النسخ بالقيمة مكلف للهياكل الكبيرة؛ مؤشر const يقرأ بلا نسخ وبلا تعديل.",
          en: "By-value copying is costly for large structs; a const pointer reads without copying or modifying.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "نقطة ومجموع إحداثيين",
          en: "Point and coordinate sum",
        },
        prompt: {
          ar: "عرّف هيكل Point بحقلين x وy واطبع مجموعهما.",
          en: "Define a Point struct with x and y fields and print their sum.",
        },
        requirements: {
          ar: ["تعريف هيكل وتهيئة", "وصول بالنقطة"],
          en: ["Struct definition and initialization", "Dot access"],
        },
        hint: {
          ar: "typedef struct { int x; int y; } Point;",
          en: "typedef struct { int x; int y; } Point;",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\ntypedef struct {\n    int x;\n    int y;\n} Point;\n\nint main(void) {\n    Point p = {3, 4};\n    printf("x + y = %d\\n", p.x + p.y);\n    return 0;\n}\n',
          explanation: {
            ar: "typedef يختصر الاسم، والحقول تُقرأ بالنقطة.",
            en: "typedef shortens the name; fields read by dot.",
          },
        },
      },
      {
        title: {
          ar: "حالة طلب بـ enum",
          en: "Order status with enum",
        },
        prompt: {
          ar: "عرّف enum لحالات طلب واطبع رسالة بحسب الحالة بـ switch.",
          en: "Define an enum for order states and print a message by state with switch.",
        },
        requirements: {
          ar: ["enum بثلاث حالات", "switch كاملة"],
          en: ["Enum with three states", "Complete switch"],
        },
        hint: {
          ar: "كل حالة case وbreak.",
          en: "Each state a case with break.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\ntypedef enum { PENDING, SHIPPED, DELIVERED } Status;\n\nint main(void) {\n    Status status = SHIPPED;\n    switch (status) {\n        case PENDING: printf("Pending\\n"); break;\n        case SHIPPED: printf("Shipped\\n"); break;\n        case DELIVERED: printf("Delivered\\n"); break;\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "أسماء الحالات أوضح من أرقام، والمترجم يحذّر إن نسيت حالة.",
            en: "State names are clearer than numbers, and the compiler warns if a case is forgotten.",
          },
        },
      },
    ],
    takeawaysAr: [
      "struct يجمع حقولًا مسماة؛ نقطة للكائن وسهم للمؤشر.",
      "typedef يختصر، وتمرير الكبير بمؤشر const.",
      "enum معنى بدل أرقام سحرية، وunion ذاكرة مشتركة بوسم.",
      "الحشو والمحاذاة يفسران الحجم؛ لا تفترض تخطيطًا خارجيًا.",
    ],
    takeawaysEn: [
      "A struct groups named fields; dot for the object, arrow for a pointer.",
      "typedef shortens; pass large structs by const pointer.",
      "enum is meaning instead of magic numbers; union is shared memory with a tag.",
      "Padding and alignment explain size; never assume external layout.",
    ],
    glossary: [
      {
        term: "Struct",
        termAr: "الهيكل",
        definition: {
          ar: "نوع مركب من حقول مسماة بأنواع مختلفة.",
          en: "A composite type of named fields of different types.",
        },
      },
      {
        term: "Enum",
        termAr: "التعداد",
        definition: {
          ar: "ثوابت صحيحة مسماة لمعنى واضح.",
          en: "Named integer constants for clear meaning.",
        },
      },
      {
        term: "Union",
        termAr: "الاتحاد",
        definition: {
          ar: "حقول تتشارك الذاكرة نفسها بحجم أكبر عضو.",
          en: "Fields sharing the same memory, sized as the largest member.",
        },
      },
      {
        term: "Padding",
        termAr: "الحشو",
        definition: {
          ar: "فراغات محاذاة داخل الهيكل بين الحقول.",
          en: "Alignment gaps inside a struct between fields.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <string.h>\n\nstruct Student {\n    char name[32];\n    int age;\n    double gpa;\n};\n\nint main(void) {\n    struct Student sara = {"Sara", 21, 3.75};\n    printf("%s, age %d, GPA %.2f\\n", sara.name, sara.age, sara.gpa);\n    struct Student *p = &sara;\n    p->age = 22;\n    printf("Next year: %d\\n", sara.age);\n    printf("Size of Student: %zu bytes\\n", sizeof(struct Student));\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "p مؤشر لهيكل؛ الوصول لحقل age؟",
        questionEn: "p is a struct pointer; access field age?",
        optionsAr: [
          "p->age",
          "p.age",
          "*p.age بلا أقواس دائمًا صحيحة",
          "p[age]",
        ],
        optionsEn: [
          "p->age",
          "p.age",
          "*p.age without parentheses always correct",
          "p[age]",
        ],
        answer: 0,
        explanationAr: "السهم اختصار (*p).age.",
        explanationEn: "Arrow abbreviates (*p).age.",
      },
      {
        questionAr: "لماذا حجم Student أكبر من مجموع حقوله؟",
        questionEn: "Why is Student's size larger than its fields' sum?",
        optionsAr: [
          "خطأ في sizeof",
          "حشو محاذاة قبل double",
          "الاسم مضاعف",
          "المترجم يضيف دوال",
        ],
        optionsEn: [
          "A sizeof bug",
          "Alignment padding before the double",
          "The name is doubled",
          "The compiler adds functions",
        ],
        answer: 1,
        explanationAr: "المحاذاة تدخل فراغات بين الحقول.",
        explanationEn: "Alignment inserts gaps between fields.",
      },
      {
        questionAr: "فائدة enum على أرقام سحرية؟",
        questionEn: "Benefit of enum over magic numbers?",
        optionsAr: [
          "حجم أصغر دائمًا",
          "سرعة مضمونة",
          "معنى واضح وتحذير عند نسيان حالة في switch",
          "إلغاء الحاجة لشروط",
        ],
        optionsEn: [
          "Always smaller size",
          "Guaranteed speed",
          "Clear meaning and a warning when a switch case is forgotten",
          "No need for conditions",
        ],
        answer: 2,
        explanationAr: "الاسم يشرح القصد والمترجم يساعد.",
        explanationEn: "The name explains intent and the compiler helps.",
      },
      {
        questionAr: "حجم union يساوي؟",
        questionEn: "A union's size equals?",
        optionsAr: [
          "مجموع الأعضاء",
          "حجم أصغر عضو",
          "صفر",
          "حجم أكبر أعضائه مع المحاذاة",
        ],
        optionsEn: [
          "Sum of members",
          "Smallest member size",
          "Zero",
          "Its largest member's size with alignment",
        ],
        answer: 3,
        explanationAr: "الحقول تتشارك الذاكرة نفسها.",
        explanationEn: "Fields share the same memory.",
      },
    ],
  },
  {
    slug: "c-files-io",
    titleAr: "الملفات: قراءة وكتابة نصية وثنائية بأمان",
    titleEn: "Files: safe text and binary reading and writing",
    summaryAr:
      "حفظ البيانات بعد انتهاء البرنامج: fopen بأنماطها وفحص NULL وperror، كتابة fprintf وقراءة fgets سطرًا سطرًا، إغلاق fclose، وملفات ثنائية بـ fwrite وfread مع حدود النقل بين المنصات.",
    summaryEn:
      "Persisting data beyond program end: fopen modes, NULL checking and perror, writing with fprintf and reading line by line with fgets, closing with fclose, and binary files with fwrite and fread plus portability limits.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/io/fopen",
    prerequisitesAr: ["السلاسل والهياكل والإدخال والإخراج."],
    prerequisitesEn: ["Strings, structs, and input/output."],
    objectivesAr: [
      "فتح ملف بأنماط r وw وa وفحص NULL مع perror لسبب الفشل.",
      "كتابة نص بـ fprintf وقراءته سطرًا سطرًا بـ fgets حتى النهاية.",
      "إغلاق الملفات بـ fclose وفهم التخزين المؤقت ومتى يُفرغ.",
      "كتابة وقراءة بيانات ثنائية بـ fwrite وfread وفحص العدد المقروء.",
      "معرفة حدود الثنائي الخام: محاذاة وترتيب بايتات بين المنصات.",
    ],
    objectivesEn: [
      "Open a file with r, w, a modes and check NULL with perror for the failure reason.",
      "Write text with fprintf and read it line by line with fgets to the end.",
      "Close files with fclose and understand buffering and when it flushes.",
      "Write and read binary data with fwrite and fread, checking the count read.",
      "Know raw binary limits: alignment and byte order across platforms.",
    ],
    explanationAr: [
      'الملف (File) بيانات محفوظة على قرص تبقى بعد انتهاء البرنامج. `fopen("notes.txt", "w")` يفتح للكتابة ويمسح محتوى قائمًا، و"r" للقراءة ويفشل إن غاب الملف، و"a" للإلحاق بنهايته. النتيجة مؤشر FILE* أو NULL عند الفشل؛ افحص دائمًا واطبع السبب بـ perror التي تشرح خطأ نظام التشغيل بلغة بشرية. كل فتح يقابله fclose يفرغ المخزن المؤقت ويحرر المورد.',
      "الكتابة النصية fprintf كـ printf لكن لوجهة ملف، والقراءة fgets سطرًا سطرًا حتى ترجع NULL عند النهاية أو الخطأ. البيانات تُخزن مؤقتًا (Buffering) في الذاكرة وتُكتب دفعات لكفاءة؛ الإغلاق يضمن وصولها، وانهيار البرنامج قبل الإغلاق قد يفقد آخر دفعة. fflush يفرغ يدويًا عند الحاجة.",
      "الملفات الثنائية fwrite وfread تنسخ بايتات الذاكرة كما هي: سريعة ومدمجة لكنها رهينة تخطيط منصتك: حجم int وترتيب البايتات (Endianness) وحشو الهياكل. لملف يتبادل بين أنظمة أو يعيش طويلًا، صمّم صيغة صريحة: نص منسق أو تسلسل حقول بايتًا بايتًا بترتيب متفق. افحص دائمًا عدد العناصر المقروءة فعلًا من fread.",
    ],
    explanationEn: [
      'A file is data stored on disk surviving program end. `fopen("notes.txt", "w")` opens for writing and erases existing content, "r" for reading and fails if the file is absent, "a" for appending at its end. The result is a FILE* pointer or NULL on failure; always check and print the reason with perror, which explains the operating system\'s error in human language. Every open has a matching fclose flushing the buffer and releasing the resource.',
      "Text writing is fprintf, like printf but to a file destination, and reading is fgets line by line until it returns NULL at end or error. Data is buffered in memory and written in batches for efficiency; closing guarantees arrival, and a crash before closing may lose the last batch. fflush flushes manually when needed.",
      "Binary files with fwrite and fread copy memory bytes as they are: fast and compact but hostage to your platform's layout: int size, byte order (endianness), and struct padding. For a file exchanged between systems or living long, design an explicit format: formatted text or field-by-field serialization in an agreed order. Always check the element count actually read by fread.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: اكتب ملفًا ثم اقرأه",
          en: "Start here: write a file then read it",
        },
        paragraphs: {
          ar: [
            "دورة حياة ملف كاملة: فتح كتابة وفحص وطباعة وإغلاق، ثم فتح قراءة وحلقة fgets حتى النهاية وإغلاق.",
          ],
          en: [
            "A full file lifecycle: open for writing, check, print, close; then open for reading, fgets loop to the end, close.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    FILE *out = fopen("notes.txt", "w");\n    if (out == NULL) {\n        perror("fopen");\n        return 1;\n    }\n    fprintf(out, "First line\\n");\n    fprintf(out, "Score: %d\\n", 95);\n    fclose(out);\n\n    FILE *in = fopen("notes.txt", "r");\n    if (in == NULL) {\n        perror("fopen");\n        return 1;\n    }\n    char line[128];\n    while (fgets(line, sizeof(line), in) != NULL) {\n        printf("Read: %s", line);\n    }\n    fclose(in);\n    return 0;\n}\n',
          expectedOutput: "Read: First line\nRead: Score: 95\n",
          explanation: {
            ar: '(1) `fopen("notes.txt", "w")` ينشئ الملف أو يمسح محتواه. (2) فحص NULL وperror تشرح السبب إن فشل. (3) fprintf تكتب سطرين منسقين. (4) fclose يفرغ ويغلق قبل إعادة الفتح للقراءة. (5) حلقة fgets تقرأ سطرًا سطرًا حتى NULL؛ كل سطر يحتفظ بـ \\n فلا نضيف سطرًا جديدًا في printf.',
            en: '(1) `fopen("notes.txt", "w")` creates the file or erases its content. (2) NULL check and perror explain the reason on failure. (3) fprintf writes two formatted lines. (4) fclose flushes and closes before reopening for reading. (5) The fgets loop reads line by line until NULL; each line keeps its \\n so printf adds no newline.',
          },
        },
      },
      {
        title: {
          ar: "ملف ثنائي بـ fwrite وfread",
          en: "A binary file with fwrite and fread",
        },
        paragraphs: {
          ar: [
            "ثلاثة أعداد تُكتب بايتات خام وتُقرأ عودة مع فحص العدد. سريع ومدمج، لكن الصيغة رهينة منصتك كما في الشرح.",
          ],
          en: [
            "Three numbers written as raw bytes and read back with a count check. Fast and compact, but the format is hostage to your platform, as explained.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    FILE *file = fopen("data.bin", "wb");\n    if (file == NULL) return 1;\n    int values[3] = {10, 20, 30};\n    fwrite(values, sizeof(int), 3, file);\n    fclose(file);\n\n    file = fopen("data.bin", "rb");\n    if (file == NULL) return 1;\n    int loaded[3] = {0, 0, 0};\n    size_t read = fread(loaded, sizeof(int), 3, file);\n    fclose(file);\n    printf("Read %zu values: %d %d %d\\n", read, loaded[0], loaded[1], loaded[2]);\n    return 0;\n}\n',
          expectedOutput: "Read 3 values: 10 20 30",
          explanation: {
            ar: '(1) النمط "wb" كتابة ثنائية و"rb" قراءة ثنائية. (2) `fwrite(values, sizeof(int), 3, file)` يكتب 3 عناصر بحجم int. (3) `fread` يقرأ ويعيد عدد العناصر المقروءة فعلًا فنفحصه ونطبعه. (4) القيم تعود كما كُتبت على المنصة نفسها.',
            en: '(1) Mode "wb" binary write and "rb" binary read. (2) `fwrite(values, sizeof(int), 3, file)` writes 3 int-sized elements. (3) `fread` reads and returns the count actually read, which we check and print. (4) Values return as written on the same platform.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "نمط w يمسح المحتوى",
          en: "Mode w erases content",
        },
        body: {
          ar: "فتح ملف قائم بـ w يفرغه فورًا. للإضافة استخدم a، وللقراءة الآمنة r.",
          en: "Opening an existing file with w empties it immediately. Use a to append, r for safe reading.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان fclose يفقد بيانات",
          en: "Forgetting fclose loses data",
        },
        body: {
          ar: "المخزن المؤقت قد لا يُفرغ إلا عند الإغلاق. أغلق كل ملف في كل مسار خروج.",
          en: "The buffer may not flush until close. Close every file on every exit path.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "perror تشرح السبب",
          en: "perror explains the reason",
        },
        body: {
          ar: "بدل رسالة غامضة، perror تطبع سبب نظام التشغيل: لا ملف، لا صلاحية، قرص ممتلئ.",
          en: "Instead of a vague message, perror prints the OS reason: no file, no permission, disk full.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: افحص نجاح فتح الملف وصلاحيات إنشائه",
          "en": "Security and privacy: check file-open success and creation permissions"
        },
        "body": {
          "ar": "فتح ملف دون فحص نتيجة fopen قد يكتب في مؤشر فارغ فينهار البرنامج، وإنشاء ملف حساس بصلاحيات واسعة يتيح لكل مستخدمي الجهاز قراءته. افحص النتيجة دائمًا، وأنشئ الملفات الحساسة بصلاحيات ضيقة منذ اللحظة الأولى لا بعد الكتابة، واحذر مسارات يتحكم بها المستخدم فقد تشير خارج المجلد المقصود. الملف باب، فاعرف من يملك مفتاحه.",
          "en": "Opening a file without checking fopen's result may write through a null pointer and crash, and creating a sensitive file with wide permissions lets every user on the machine read it. Always check the result, create sensitive files with narrow permissions from the first moment rather than after writing, and beware user-controlled paths that may point outside the intended folder. A file is a door; know who holds its key."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "عدّ أسطر ملف",
          en: "Count a file's lines",
        },
        prompt: {
          ar: "اكتب ثلاثة أسطر في ملف ثم اقرأه وعدّ أسطره واطبع العدد.",
          en: "Write three lines to a file, read it back, count lines, and print the count.",
        },
        requirements: {
          ar: ["حلقة fgets وعدّاد", "إغلاق الملفين"],
          en: ["fgets loop and counter", "Close both files"],
        },
        hint: {
          ar: "كل fgets ناجحة سطر واحد.",
          en: "Each successful fgets is one line.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    FILE *out = fopen("lines.txt", "w");\n    if (out == NULL) return 1;\n    fprintf(out, "one\\ntwo\\nthree\\n");\n    fclose(out);\n    FILE *in = fopen("lines.txt", "r");\n    if (in == NULL) return 1;\n    char line[64];\n    int count = 0;\n    while (fgets(line, sizeof(line), in) != NULL) count++;\n    fclose(in);\n    printf("Lines: %d\\n", count);\n    return 0;\n}\n',
          explanation: {
            ar: "ثلاثة أسطر مكتوبة فالعدّاد يصل إلى 3.",
            en: "Three lines written, so the counter reaches 3.",
          },
        },
      },
      {
        title: {
          ar: "إلحاق دون مسح",
          en: "Append without erasing",
        },
        prompt: {
          ar: "اكتب سطرًا بـ w ثم ألحق سطرًا ثانيًا بـ a واقرأ الملف كله.",
          en: "Write a line with w, append a second with a, and read the whole file.",
        },
        requirements: {
          ar: ["نمطا w ثم a", "قراءة وطباعة"],
          en: ["Modes w then a", "Read and print"],
        },
        hint: {
          ar: "a يفتح عند النهاية دون مسح.",
          en: "a opens at the end without erasing.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    FILE *f = fopen("log.txt", "w");\n    if (f == NULL) return 1;\n    fprintf(f, "start\\n");\n    fclose(f);\n    f = fopen("log.txt", "a");\n    if (f == NULL) return 1;\n    fprintf(f, "appended\\n");\n    fclose(f);\n    f = fopen("log.txt", "r");\n    if (f == NULL) return 1;\n    char line[64];\n    while (fgets(line, sizeof(line), f) != NULL) printf("%s", line);\n    fclose(f);\n    return 0;\n}\n',
          explanation: {
            ar: "السطران موجودان لأن a لم يمسح الأول.",
            en: "Both lines exist because a did not erase the first.",
          },
        },
      },
    ],
    takeawaysAr: [
      "fopen بأنماط وفحص NULL وperror، وfclose لكل فتح.",
      "fprintf كتابة وfgets قراءة سطرًا سطرًا حتى NULL.",
      "التخزين المؤقت يُفرغ عند الإغلاق أو fflush.",
      "الثنائي الخام سريع رهين المنصة؛ صمّم صيغة صريحة للتبادل.",
    ],
    takeawaysEn: [
      "fopen with modes, NULL check and perror, fclose for every open.",
      "fprintf writes, fgets reads line by line until NULL.",
      "Buffering flushes on close or fflush.",
      "Raw binary is fast but platform-bound; design an explicit format for exchange.",
    ],
    glossary: [
      {
        term: "FILE pointer",
        termAr: "مؤشر الملف",
        definition: {
          ar: "مقبض ملف مفتوح تديره المكتبة القياسية.",
          en: "A handle to an open file managed by the standard library.",
        },
      },
      {
        term: "Buffering",
        termAr: "التخزين المؤقت",
        definition: {
          ar: "تجميع البيانات في الذاكرة وكتابتها دفعات.",
          en: "Collecting data in memory and writing it in batches.",
        },
      },
      {
        term: "Endianness",
        termAr: "ترتيب البايتات",
        definition: {
          ar: "ترتيب بايتات العدد متعدد البايتات في الذاكرة.",
          en: "The byte order of a multi-byte number in memory.",
        },
      },
      {
        term: "Serialization",
        termAr: "التسلسل",
        definition: {
          ar: "تحويل بيانات لصيغة بايتات صريحة متفق عليها.",
          en: "Converting data to an explicit agreed byte format.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    FILE *out = fopen("notes.txt", "w");\n    if (out == NULL) {\n        perror("fopen");\n        return 1;\n    }\n    fprintf(out, "First line\\n");\n    fprintf(out, "Score: %d\\n", 95);\n    fclose(out);\n\n    FILE *in = fopen("notes.txt", "r");\n    if (in == NULL) {\n        perror("fopen");\n        return 1;\n    }\n    char line[128];\n    while (fgets(line, sizeof(line), in) != NULL) {\n        printf("Read: %s", line);\n    }\n    fclose(in);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "فتح ملف قائم بنمط w ماذا يفعل؟",
        questionEn: "Opening an existing file with mode w does what?",
        optionsAr: [
          "يمسح محتواه فورًا",
          "يلحق بنهايته",
          "يقرأه فقط",
          "يرفض الفتح",
        ],
        optionsEn: [
          "Erases its content immediately",
          "Appends at its end",
          "Reads it only",
          "Refuses to open",
        ],
        answer: 0,
        explanationAr: "للإلحاق استخدم a.",
        explanationEn: "Use a for appending.",
      },
      {
        questionAr: "fopen رجعت NULL؛ الخطوة الصحيحة؟",
        questionEn: "fopen returned NULL; correct step?",
        optionsAr: [
          "الكتابة فيه بحذر",
          "perror لسبب الفشل وعدم استخدام المؤشر",
          "إغلاقه",
          "تجاهل الأمر",
        ],
        optionsEn: [
          "Write into it carefully",
          "perror for the reason and do not use the pointer",
          "Close it",
          "Ignore it",
        ],
        answer: 1,
        explanationAr: "NULL تعني لا ملف مفتوحًا.",
        explanationEn: "NULL means no open file.",
      },
      {
        questionAr: "حلقة قراءة الأسطر تتوقف متى؟",
        questionEn: "A line-reading loop stops when?",
        optionsAr: [
          "بعد 10 أسطر دائمًا",
          "عند أول سطر فارغ حتمًا",
          "fgets ترجع NULL عند النهاية أو الخطأ",
          "لا تتوقف",
        ],
        optionsEn: [
          "Always after 10 lines",
          "Necessarily at the first empty line",
          "fgets returns NULL at end or error",
          "It never stops",
        ],
        answer: 2,
        explanationAr: "NULL علامة نهاية القراءة في هذا النمط.",
        explanationEn: "NULL marks the end of reading in this pattern.",
      },
      {
        questionAr: "خطر الملف الثنائي الخام بين منصات؟",
        questionEn: "Raw binary file danger across platforms?",
        optionsAr: [
          "بطء شديد",
          "لا يقبل أعدادًا",
          "يمسح نفسه",
          "اختلاف حجم الأنواع وترتيب البايتات والحشو",
        ],
        optionsEn: [
          "Extreme slowness",
          "Rejects numbers",
          "Erases itself",
          "Different type sizes, byte order, and padding",
        ],
        answer: 3,
        explanationAr: "الصيغة الصريحة تحل مشكلة التبادل.",
        explanationEn: "An explicit format solves exchange.",
      },
    ],
  },
  {
    slug: "c-preprocessor-macros-bitwise-multifile",
    titleAr: "المعالج القبلي والماكرو والعمليات البتية وملفات متعددة",
    titleEn: "Preprocessor, macros, bitwise operations, and multiple files",
    summaryAr:
      "مرحلة ما قبل الترجمة: include وdefine وشرطية التجميع وحراس الترويسات، ماكرو آمن بالأقواس وحدوده أمام الدوال، عمليات بتية للأعلام، وتنظيم مشروع بملفات ترويسة وتنفيذ وربط.",
    summaryEn:
      "The stage before compilation: include, define, conditional compilation and header guards; safe parenthesized macros and their limits versus functions; bitwise operations for flags; and organizing a project with header and implementation files and linking.",
    duration: "90 دقيقة",
    source: "https://en.cppreference.com/w/c/preprocessor",
    prerequisitesAr: ["الملفات والهياكل والدوال وخط التجميع."],
    prerequisitesEn: [
      "Files, structs, functions, and the compilation pipeline.",
    ],
    objectivesAr: [
      "استخدام define لثوابت وماكرو دالي بأقواس كاملة حول كل وسيط والنتيجة.",
      "فهم التجميع الشرطي ifdef وحراس الترويسات ضد التضمين المكرر.",
      "تطبيق العمليات البتية AND وOR وXOR والإزاحة على أعلام مضغوطة.",
      "تنظيم مشروع: ترويسة .h للإعلانات وتنفيذ .c للتعريفات وربطهما.",
      "معرفة حدود الماكرو: تقييم مكرر وغياب فحص الأنواع ومتى تفضل دالة.",
    ],
    objectivesEn: [
      "Use define for constants and function-like macros with full parentheses around arguments and result.",
      "Understand conditional compilation ifdef and header guards against repeated inclusion.",
      "Apply bitwise AND, OR, XOR, and shifts to packed flags.",
      "Organize a project: .h header for declarations, .c implementation for definitions, linked together.",
      "Know macro limits: repeated evaluation, no type checking, and when to prefer a function.",
    ],
    explanationAr: [
      "المعالج القبلي (Preprocessor) يعمل نصيًا قبل الترجمة: `#include` ينسخ ملفًا، `#define MAX 30` يستبدل كل MAX بـ 30، والماكرو الدالي `#define SQUARE(x) ((x) * (x))` يستبدل الاستدعاء بتعبير. الأقواس حول كل وسيط والنتيجة إلزامية وإلا كسرت الأولوية النتيجة: SQUARE(2+3) بلا أقواس تصبح 2+3*2+3. الماكرو لا يفحص أنواعًا وقد يقيّم وسيطه مرتين؛ الدالة العادية أو static inline أأمن غالبًا، والماكرو للثوابت والتجميع الشرطي أساسًا.",
      "التجميع الشرطي `#ifdef DEBUG` يضمّن شيفرة عند تعريف رمز، فيبني نسخة تصحيح وأخرى إصدار من المصدر نفسه؛ عرّف الرمز من سطر الأوامر `-DDEBUG`. حراس الترويسات `#ifndef FILE_H / #define FILE_H / ... / #endif` تمنع تضمين الترويسة مرتين في وحدة الترجمة نفسها فتتجنب تعريفات مكررة. المشروع متعدد الملفات: ترويسة تعلن الدوال والأنواع، وملف تنفيذ يعرفها، وgcc يترجم كل .c ويربط النتائج: `gcc main.c util.c -o app`.",
      "العمليات البتية تعمل على بتات العدد: & AND يختبر بتًا، | OR يضبطه، ^ XOR يقلبه، ~ NOT يعكس، و<< و>> إزاحة يسارًا ويمينًا. نمط الأعلام: كل بت خيار، `flags |= (1u << 2)` يضبط الخيار الثاني، و`flags & (1u << 2)` يختبره. هكذا تُضغط خيارات كثيرة في عدد واحد، وهو نمط واجهات الأنظمة والعتاد في كل مكان.",
    ],
    explanationEn: [
      "The preprocessor works textually before compilation: `#include` copies a file, `#define MAX 30` replaces every MAX with 30, and a function-like macro `#define SQUARE(x) ((x) * (x))` replaces the call with an expression. Parentheses around every argument and the result are mandatory or precedence breaks it: SQUARE(2+3) without parentheses becomes 2+3*2+3. Macros do not check types and may evaluate an argument twice; an ordinary or static inline function is usually safer, and macros serve mainly constants and conditional compilation.",
      "Conditional compilation `#ifdef DEBUG` includes code when a symbol is defined, building debug and release versions from the same source; define the symbol from the command line with `-DDEBUG`. Header guards `#ifndef FILE_H / #define FILE_H / ... / #endif` prevent including a header twice in one translation unit, avoiding duplicate definitions. A multi-file project: a header declares functions and types, an implementation file defines them, and gcc compiles each .c and links the results: `gcc main.c util.c -o app`.",
      "Bitwise operations work on a number's bits: & AND tests a bit, | OR sets it, ^ XOR flips it, ~ NOT inverts, and << and >> shift left and right. The flags pattern: each bit is an option, `flags |= (1u << 2)` sets option two, and `flags & (1u << 2)` tests it. That packs many options into one number, the pattern of system and hardware interfaces everywhere.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ماكرو آمن وأعلام بتية",
          en: "Start here: a safe macro and bitwise flags",
        },
        paragraphs: {
          ar: [
            "ثابت وماكرو تربيع بأقواس كاملة تثبت صحته مع 2+3، ثم علمان مضبوطان بالإزاحة وOR واختبار بت بـ AND.",
          ],
          en: [
            "A constant and a fully parenthesized square macro proven correct with 2+3, then two flags set by shift and OR and a bit tested by AND.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\n#define MAX_STUDENTS 30\n#define SQUARE(x) ((x) * (x))\n\nint main(void) {\n    printf("Max students: %d\\n", MAX_STUDENTS);\n    printf("Square of 5: %d\\n", SQUARE(5));\n    printf("Square of 2+3: %d\\n", SQUARE(2 + 3));\n    unsigned int flags = 0;\n    flags |= (1u << 2);\n    flags |= (1u << 0);\n    printf("Flags: %u\\n", flags);\n    printf("Bit 2 set? %s\\n", (flags & (1u << 2)) ? "yes" : "no");\n    return 0;\n}\n',
          expectedOutput:
            "Max students: 30\nSquare of 5: 25\nSquare of 2+3: 25\nFlags: 5\nBit 2 set? yes",
          explanation: {
            ar: "(1) `#define MAX_STUDENTS 30` استبدال نصي قبل الترجمة. (2) `SQUARE(x) ((x) * (x))` أقواس حول الوسيط والنتيجة فـ SQUARE(2+3) تساوي 25 لا 11. (3) `(1u << 2)` عدد بلا إشارة أُزيح بتين فيساوي 4، وOR يضبطه في flags. (4) ضبط البت 0 يضيف 1 فتصبح flags تساوي 5. (5) AND مع قناع البت يختبر ضبطه.",
            en: "(1) `#define MAX_STUDENTS 30` textual replacement before compilation. (2) `SQUARE(x) ((x) * (x))` parentheses around argument and result, so SQUARE(2+3) equals 25, not 11. (3) `(1u << 2)` an unsigned number shifted two bits equals 4, and OR sets it in flags. (4) Setting bit 0 adds 1, making flags equal 5. (5) AND with the bit mask tests whether it is set.",
          },
        },
      },
      {
        title: {
          ar: "تجميع شرطي وstatic داخلي",
          en: "Conditional compilation and internal static",
        },
        paragraphs: {
          ar: [
            "ماكرو محروس بـ ifndef، ودالة ومتغير static على مستوى الملف لا يُريان خارجه، وفرع DEBUG يختار وقت التجميع. جرّب التجميع بـ -DDEBUG ولاحظ تغير السطر الأخير.",
          ],
          en: [
            "A macro guarded by ifndef, a file-level static function and variable invisible outside, and a DEBUG branch chosen at compile time. Try compiling with -DDEBUG and notice the last line change.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\n#ifndef GREETING\n#define GREETING "Hello from a macro"\n#endif\n\nstatic int helper_calls = 0;\n\nstatic int next_id(void) {\n    helper_calls++;\n    return helper_calls;\n}\n\nint main(void) {\n    printf("%s\\n", GREETING);\n    int first = next_id();\n    int second = next_id();\n    int third = next_id();\n    printf("IDs: %d %d %d\\n", first, second, third);\n#ifdef DEBUG\n    printf("Debug build\\n");\n#else\n    printf("Release build\\n");\n#endif\n    return 0;\n}\n',
          expectedOutput: "Hello from a macro\nIDs: 1 2 3\nRelease build",
          explanation: {
            ar: "(1) `#ifndef GREETING` يعرّف الماكرو فقط إن لم يُعرَّف من سطر الأوامر. (2) `static int helper_calls` و`static int next_id` على مستوى الملف: رؤية داخلية فقط فلا تتصادم الأسماء بين ملفات المشروع. (3) كل استدعاء next_id يزيد العدّاد المحفوظ. (4) بلا -DDEBUG يُترجم فرع Release فقط؛ شيفرة Debug لا توجد في التنفيذي أصلًا.",
            en: "(1) `#ifndef GREETING` defines the macro only if not defined from the command line. (2) File-level `static int helper_calls` and `static int next_id` have internal visibility, so names never collide across project files. (3) Each next_id call increments the preserved counter. (4) Without -DDEBUG only the Release branch compiles; Debug code does not exist in the executable at all.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "ماكرو بلا أقواس يكسر الأولوية",
          en: "A macro without parentheses breaks precedence",
        },
        body: {
          ar: "SQUARE(2+3) بلا أقواس نتيجة خاطئة صامتة. أقواس حول كل وسيط والنتيجة دائمًا، أو دالة بدل ماكرو.",
          en: "SQUARE(2+3) without parentheses is a silently wrong result. Parenthesize every argument and the result always, or use a function instead.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الماكرو يقيّم وسيطه مرتين",
          en: "A macro evaluates its argument twice",
        },
        body: {
          ar: "SQUARE(i++) يزيد i مرتين. لا تمرر آثارًا جانبية لماكرو؛ الدالة تقيّم مرة واحدة.",
          en: "SQUARE(i++) increments i twice. Never pass side effects to a macro; a function evaluates once.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "حراس لكل ترويسة",
          en: "Guards for every header",
        },
        body: {
          ar: "كل ملف .h يبدأ بحارس ifndef وينتهي بـ endif، فيُضمَّن بأمان من أي عدد ملفات.",
          en: "Every .h file starts with an ifndef guard and ends with endif, so it includes safely from any number of files.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ماكرو أكبر قيمة آمن",
          en: "Safe maximum macro",
        },
        prompt: {
          ar: "عرّف MAX(a,b) بأقواس كاملة واختبره على 4 و9 وعلى تعبيرين.",
          en: "Define MAX(a,b) with full parentheses and test it on 4 and 9 and on two expressions.",
        },
        requirements: {
          ar: ["أقواس حول الوسيطين والنتيجة", "اختباران"],
          en: ["Parentheses around arguments and result", "Two tests"],
        },
        hint: {
          ar: "((a) > (b) ? (a) : (b))",
          en: "((a) > (b) ? (a) : (b))",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\n#define MAX(a, b) ((a) > (b) ? (a) : (b))\n\nint main(void) {\n    printf("%d\\n", MAX(4, 9));\n    printf("%d\\n", MAX(2 + 3, 4));\n    return 0;\n}\n',
          explanation: {
            ar: "الأقواس تجعل MAX(2+3, 4) تقارن 5 بـ 4 فترجع 5.",
            en: "Parentheses make MAX(2+3, 4) compare 5 with 4, returning 5.",
          },
        },
      },
      {
        title: {
          ar: "أعلام صلاحيات",
          en: "Permission flags",
        },
        prompt: {
          ar: "عرّف أعلام قراءة وكتابة وتنفيذ ببتات 0 و1 و2، واضبط قراءة وتنفيذ واختبر الكتابة.",
          en: "Define read, write, execute flags at bits 0, 1, 2; set read and execute; test write.",
        },
        requirements: {
          ar: ["إزاحات وOR للضبط", "AND للاختبار"],
          en: ["Shifts and OR to set", "AND to test"],
        },
        hint: {
          ar: "القراءة 1 والتنفيذ 4 فالمجموع 5 والكتابة غير مضبوطة.",
          en: "Read is 1 and execute is 4, total 5, write unset.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    const unsigned int READ = 1u << 0;\n    const unsigned int WRITE = 1u << 1;\n    const unsigned int EXECUTE = 1u << 2;\n    unsigned int perms = READ | EXECUTE;\n    printf("perms: %u\\n", perms);\n    printf("write? %s\\n", (perms & WRITE) ? "yes" : "no");\n    return 0;\n}\n',
          explanation: {
            ar: "نمط صلاحيات الملفات في Unix نفسه: بت لكل صلاحية.",
            en: "The very Unix file-permission pattern: one bit per permission.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المعالج القبلي نصي: include وdefine وشرطية قبل الترجمة.",
      "ماكرو آمن بأقواس كاملة، والدالة أأمن من ماكرو دالي غالبًا.",
      "حراس ترويسات وترويسة إعلانات وتنفيذ تعريفات وربط.",
      "الأعلام البتية تضغط خيارات في عدد: OR ضبط وAND اختبار.",
    ],
    takeawaysEn: [
      "The preprocessor is textual: include, define, and conditionals before compilation.",
      "A safe macro is fully parenthesized; a function is usually safer than a function-like macro.",
      "Header guards, declaration headers, definition implementations, linking.",
      "Bit flags pack options into one number: OR sets, AND tests.",
    ],
    glossary: [
      {
        term: "Macro",
        termAr: "الماكرو",
        definition: {
          ar: "استبدال نصي يعرّفه define قبل الترجمة.",
          en: "A textual replacement defined by define before compilation.",
        },
      },
      {
        term: "Header guard",
        termAr: "حارس الترويسة",
        definition: {
          ar: "شرط يمنع تضمين الترويسة مرتين في وحدة ترجمة.",
          en: "A condition preventing a header being included twice in one translation unit.",
        },
      },
      {
        term: "Bitwise operation",
        termAr: "العملية البتية",
        definition: {
          ar: "عملية على بتات العدد: AND وOR وXOR وإزاحة.",
          en: "An operation on a number's bits: AND, OR, XOR, shift.",
        },
      },
      {
        term: "Translation unit",
        termAr: "وحدة الترجمة",
        definition: {
          ar: "ملف .c بعد المعالجة القبلية يترجم مستقلًا.",
          en: "A .c file after preprocessing, compiled independently.",
        },
      },
    ],
    code: '#include <stdio.h>\n\n#define MAX_STUDENTS 30\n#define SQUARE(x) ((x) * (x))\n\nint main(void) {\n    printf("Max students: %d\\n", MAX_STUDENTS);\n    printf("Square of 5: %d\\n", SQUARE(5));\n    printf("Square of 2+3: %d\\n", SQUARE(2 + 3));\n    unsigned int flags = 0;\n    flags |= (1u << 2);\n    flags |= (1u << 0);\n    printf("Flags: %u\\n", flags);\n    printf("Bit 2 set? %s\\n", (flags & (1u << 2)) ? "yes" : "no");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "SQUARE بلا أقواس مع 2+3 تعطي؟",
        questionEn: "SQUARE without parentheses on 2+3 gives?",
        optionsAr: [
          "نتيجة خاطئة بسبب الأولوية",
          "25 دائمًا",
          "خطأ تجميع",
          "صفرًا",
        ],
        optionsEn: [
          "A wrong result due to precedence",
          "Always 25",
          "Compile error",
          "Zero",
        ],
        answer: 0,
        explanationAr: "الاستبدال النصي 2+3*2+3 يساوي 11 لا 25.",
        explanationEn: "Textual replacement 2+3*2+3 equals 11, not 25.",
      },
      {
        questionAr: "فائدة حارس الترويسة؟",
        questionEn: "Benefit of a header guard?",
        optionsAr: [
          "تسريع البرنامج",
          "منع التضمين المكرر والتعريفات المكررة",
          "تشفير الترويسة",
          "إلغاء الربط",
        ],
        optionsEn: [
          "Speeding the program",
          "Preventing repeated inclusion and duplicate definitions",
          "Encrypting the header",
          "Removing linking",
        ],
        answer: 1,
        explanationAr: "الترويسة قد تُضمَّن عبر مسارات كثيرة في وحدة واحدة.",
        explanationEn:
          "A header may be included through many paths in one unit.",
      },
      {
        questionAr: "flags |= (1u << 2) تفعل؟",
        questionEn: "flags |= (1u << 2) does what?",
        optionsAr: [
          "تصفّر flags",
          "تقلب كل البتات",
          "تضبط البت الثاني دون مس بقية البتات",
          "تضرب في 2",
        ],
        optionsEn: [
          "Zeroes flags",
          "Flips all bits",
          "Sets bit two without touching other bits",
          "Multiplies by 2",
        ],
        answer: 2,
        explanationAr: "OR مع قناع يضبط بتًا واحدًا.",
        explanationEn: "OR with a mask sets one bit.",
      },
      {
        questionAr: "متى تفضل دالة على ماكرو دالي؟",
        questionEn: "When prefer a function over a function-like macro?",
        optionsAr: [
          "أبدًا",
          "حين تريد أخطاء صامتة",
          "للطباعة فقط",
          "غالبًا: فحص أنواع وتقييم واحد وتصحيح أسهل",
        ],
        optionsEn: [
          "Never",
          "When you want silent bugs",
          "For printing only",
          "Usually: type checking, single evaluation, easier debugging",
        ],
        answer: 3,
        explanationAr: "الماكرو للثوابت والشرطية أساسًا.",
        explanationEn: "Macros are mainly for constants and conditionals.",
      },
    ],
  },
];
