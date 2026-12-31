import type { CourseLesson } from "@/data/course-types";

export const cUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "c-arrays",
    titleAr: "المصفوفات: قيم كثيرة باسم واحد وفهرس",
    titleEn: "Arrays: many values under one name and an index",
    summaryAr:
      "المصفوفة عناصر متجاورة من نوع واحد تُفهرس من صفر: إعلان وتهيئة ومرور بحلقة، مصفوفات متعددة الأبعاد، حساب العدد بـ sizeof، ولماذا لا فحص حدود في C ومسؤوليتك أنت.",
    summaryEn:
      "An array is adjacent elements of one type indexed from zero: declaration, initialization, and loop traversal; multidimensional arrays; counting with sizeof; and why C has no bounds checking and the responsibility is yours.",
    duration: "80 دقيقة",
    source: "https://en.cppreference.com/w/c/language/array",
    prerequisitesAr: ["الحلقات والدوال والأنواع."],
    prerequisitesEn: ["Loops, functions, and types."],
    objectivesAr: [
      "إعلان مصفوفة وتهيئتها والوصول لعناصرها بفهرس من صفر.",
      "المرور على مصفوفة بحلقة لحساب مجموع ومتوسط وأكبر قيمة.",
      "استخدام مصفوفة ثنائية الأبعاد كجدول صفوف وأعمدة.",
      "حساب عدد العناصر بـ sizeof في موضع الإعلان.",
      "فهم غياب فحص الحدود وخطر تجاوز آخر عنصر.",
    ],
    objectivesEn: [
      "Declare and initialize an array and access elements by zero-based index.",
      "Traverse an array with a loop to compute sum, average, and maximum.",
      "Use a two-dimensional array as a rows-and-columns table.",
      "Count elements with sizeof at the declaration site.",
      "Understand the absence of bounds checking and the danger of passing the last element.",
    ],
    explanationAr: [
      "المصفوفة (Array) مجموعة عناصر من النوع نفسه متجاورة في الذاكرة تحت اسم واحد، وكل عنصر يُصل إليه بفهرس (Index) يبدأ من صفر: `scores[0]` الأول و`scores[4]` الخامس والأخير في مصفوفة من خمسة. لماذا من صفر؟ لأن الفهرس إزاحة من البداية: العنصر الأول إزاحته صفر. هذا يربط المصفوفات بالمؤشرات التي سنراها بعد درسين.",
      "المرور بحلقة هو النمط الأساسي: مجمّع للمجموع، متغير للأكبر يبدأ من أول عنصر، عدّاد لشرط. عدد العناصر عند موضع الإعلان: `sizeof(values) / sizeof(values[0])` حجم الكل مقسومًا على حجم عنصر. المصفوفة ثنائية الأبعاد جدول: `grid[r][c]` صف ثم عمود، وتُمر بحلقتين متداخلتين.",
      "C لا تفحص الحدود: `scores[10]` في مصفوفة من خمسة يقرأ ذاكرة مجاورة أو يكتب فوقها بصمت — سلوك غير معرّف قد ينهار أو يفسد بيانات أو يفتح ثغرة. مسؤوليتك أن يبقى الفهرس بين 0 والعدد-1، وأن تمرر العدد مع المصفوفة لأي دالة تعالجها، لأن المصفوفة عند تمريرها تفقد حجمها كما سنرى مع المؤشرات.",
    ],
    explanationEn: [
      "An array is a group of same-type elements adjacent in memory under one name, each reached by an index starting from zero: `scores[0]` is the first and `scores[4]` the fifth and last in an array of five. Why zero? Because the index is an offset from the start: the first element's offset is zero. This connects arrays to pointers, which we meet in two lessons.",
      "Loop traversal is the core pattern: an accumulator for the sum, a maximum variable starting from the first element, a counter for a condition. The element count at the declaration site: `sizeof(values) / sizeof(values[0])`, total size divided by one element's size. A two-dimensional array is a table: `grid[r][c]`, row then column, traversed with nested loops.",
      "C does not check bounds: `scores[10]` in an array of five silently reads or writes neighboring memory — undefined behavior that may crash, corrupt data, or open a hole. Your responsibility is keeping the index between 0 and count-1, and passing the count along with the array to any function processing it, because an array loses its size when passed, as we will see with pointers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: درجات ومتوسطها",
          en: "Start here: scores and their average",
        },
        paragraphs: {
          ar: [
            "خمس درجات في مصفوفة واحدة بدل خمسة متغيرات، وحلقة تطبع وتجمع. لاحظ أن الفهرس يبدأ من 0 وينتهي عند 4.",
          ],
          en: [
            "Five scores in one array instead of five variables, and a loop that prints and sums. Notice the index starts at 0 and ends at 4.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {70, 85, 90, 60, 100};\n    int sum = 0;\n    for (int i = 0; i < 5; i++) {\n        printf("scores[%d] = %d\\n", i, scores[i]);\n        sum += scores[i];\n    }\n    printf("Average: %.1f\\n", sum / 5.0);\n    return 0;\n}\n',
          expectedOutput:
            "scores[0] = 70\nscores[1] = 85\nscores[2] = 90\nscores[3] = 60\nscores[4] = 100\nAverage: 81.0",
          explanation: {
            ar: "(1) `int scores[5] = {70, ...};` مصفوفة خمسة عناصر مهيأة بقيم. (2) الحلقة `i < 5` تمر بالفهارس 0 إلى 4 بالضبط. (3) `scores[i]` العنصر الحالي للطباعة والجمع. (4) `sum / 5.0` قسمة عشرية للمتوسط. جرّب i <= 5 وراقب التحذير أو القيمة الغريبة في التكرار السادس — هذا تجاوز حدود حقيقي.",
            en: "(1) `int scores[5] = {70, ...};` a five-element array initialized with values. (2) The loop `i < 5` visits indices 0 to 4 exactly. (3) `scores[i]` is the current element for printing and summing. (4) `sum / 5.0` decimal division for the average. Try i <= 5 and watch the warning or strange value in the sixth repetition — that is a real bounds violation.",
          },
        },
      },
      {
        title: {
          ar: "جدول ثنائي وحساب العدد والأكبر",
          en: "A 2D table, counting, and maximum",
        },
        paragraphs: {
          ar: [
            "مصفوفة 2×3 تُطبع صفًا صفًا، ثم حساب عدد عناصر مصفوفة غير معلن حجمها صراحة وإيجاد أكبرها.",
          ],
          en: [
            "A 2x3 array printed row by row, then counting an array whose size was not declared explicitly and finding its maximum.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int grid[2][3] = {{1, 2, 3}, {4, 5, 6}};\n    for (int r = 0; r < 2; r++) {\n        for (int c = 0; c < 3; c++) {\n            printf("%d ", grid[r][c]);\n        }\n        printf("\\n");\n    }\n    int values[] = {5, 2, 9, 1};\n    size_t count = sizeof(values) / sizeof(values[0]);\n    int max = values[0];\n    for (size_t i = 1; i < count; i++) {\n        if (values[i] > max) max = values[i];\n    }\n    printf("Count: %zu, Max: %d\\n", count, max);\n    return 0;\n}\n',
          expectedOutput: "1 2 3 \n4 5 6 \nCount: 4, Max: 9",
          explanation: {
            ar: "(1) `grid[2][3]` صفان وثلاثة أعمدة، والتهيئة بأقواس داخلية لكل صف. (2) حلقة الصفوف خارجية والأعمدة داخلية، وprintf للسطر الجديد بعد كل صف. (3) `int values[] = {...}` المترجم يستنتج العدد من القيم. (4) `sizeof(values)/sizeof(values[0])` يساوي 4 هنا فقط لأننا في موضع الإعلان. (5) الأكبر يبدأ من أول عنصر لا من صفر، حتى تعمل المصفوفات السالبة.",
            en: "(1) `grid[2][3]` two rows, three columns, initialized with inner braces per row. (2) Row loop outer, column loop inner, newline printf after each row. (3) `int values[] = {...}` the compiler infers the count from values. (4) `sizeof(values)/sizeof(values[0])` equals 4 here only because we are at the declaration site. (5) Maximum starts from the first element, not zero, so all-negative arrays work.",
          },
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: متوسط درجات خمسة طلاب بمصفوفة وحلقة",
          "en": "Hands-on: five students' average with an array and a loop"
        },
        "paragraphs": {
          "ar": [
            "المصفوفة (Array) مجموعة عناصر من النوع نفسه متجاورة في الذاكرة، تُفهرس من الصفر: أول عنصر رقمه 0 لا 1. تخيّل درجات خمسة طلاب تريد مجموعها ومتوسطها. بلا مصفوفة تكتب خمسة متغيرات وخمسة أسطر جمع، وبالمصفوفة حلقة واحدة تعمل لأي عدد.",
            "سطرًا سطرًا: int grades[5] يحجز خمس خانات أعداد صحيحة ويملؤها بالقيم بين القوسين. الحلقة تبدأ i من صفر وتستمر ما دام i أصغر من 5، فتلمس الخانات 0 إلى 4 بالضبط. sum += grades[i] يضيف الدرجة الحالية إلى المجموع. في النهاية القسمة على 5.0 لا 5 حتى تكون النتيجة عشرية لا مقصوصة. جرّب تغيير درجة وتوقّع المتوسط الجديد قبل التشغيل، وجرّب أيضًا قراءة grades[5] لترى بنفسك أن C لا يمنعك من تجاوز الحد، بل يتركك تقرأ ذاكرة ليست لك؛ لهذا الانضباط في الفهارس مسؤوليتك أنت."
          ],
          "en": [
            "An array is a group of same-type elements adjacent in memory, indexed from zero: the first element is number 0, not 1. Imagine five students' grades whose sum and average you want. Without an array you write five variables and five addition lines; with an array one loop works for any count.",
            "Line by line: int grades[5] reserves five integer slots filled with the values in braces. The loop starts i at zero and continues while i is less than 5, touching slots 0 to 4 exactly. sum += grades[i] adds the current grade to the total. Finally division by 5.0, not 5, so the result is decimal, not truncated. Change a grade and predict the new average before running; also try reading grades[5] to see that C does not stop you crossing the boundary, it lets you read memory that is not yours. Index discipline is your responsibility."
          ]
        },
        "code": {
          "language": "c",
          "snippet": "#include <stdio.h>\n\nint main(void) {\n    int grades[5] = {90, 85, 78, 92, 80}; // خمس درجات\n    int sum = 0;                          // المجموع يبدأ صفرًا\n    for (int i = 0; i < 5; i++) {         // الفهارس 0 إلى 4\n        sum += grades[i];                 // أضف الدرجة الحالية\n    }\n    printf(\"sum=%d average=%.1f\\n\", sum, sum / 5.0);\n    return 0;\n}",
          "explanation": {
            "ar": "حلقة واحدة تجمع أي عدد من الدرجات، والقسمة على 5.0 تجعل المتوسط عشريًا.",
            "en": "One loop sums any number of grades, and dividing by 5.0 makes the average decimal."
          },
          "expectedOutput": "sum=425 average=85.0"
        },
        "table": {
          "title": {
            "ar": "جدول: فهارس المصفوفة وقيمها",
            "en": "Table: array indexes and values"
          },
          "headers": {
            "ar": [
              "الفهرس",
              "0",
              "1",
              "2",
              "3",
              "4"
            ],
            "en": [
              "Index",
              "0",
              "1",
              "2",
              "3",
              "4"
            ]
          },
          "rows": [
            {
              "cellsAr": [
                "القيمة",
                "90",
                "85",
                "78",
                "92",
                "80"
              ],
              "cellsEn": [
                "Value",
                "90",
                "85",
                "78",
                "92",
                "80"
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
          ar: "تجاوز آخر عنصر",
          en: "Passing the last element",
        },
        body: {
          ar: "مصفوفة من 5 فهارسها 0..4؛ scores[5] خارجها. الشرط i < count لا i <= count.",
          en: "An array of 5 has indices 0..4; scores[5] is outside. The condition is i < count, not i <= count.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "الأكبر لا يبدأ من صفر",
          en: "Maximum does not start at zero",
        },
        body: {
          ar: "إن كانت كل القيم سالبة فالصفر أكبر كاذب. ابدأ من أول عنصر دائمًا.",
          en: "If all values are negative, zero is a false maximum. Always start from the first element.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "مرر العدد مع المصفوفة",
          en: "Pass the count with the array",
        },
        body: {
          ar: "الدالة المستقبلة لا تعرف الحجم؛ اجعل العدد معاملًا صريحًا في كل دالة تعالج مصفوفة.",
          en: "The receiving function does not know the size; make the count an explicit parameter in every array-processing function.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "عدّ الناجحين",
          en: "Count the passing",
        },
        prompt: {
          ar: "عدّ كم درجة من درجات الدرس أكبر من أو تساوي 75 واطبع العدد.",
          en: "Count how many of the lesson's scores are at least 75 and print the count.",
        },
        requirements: {
          ar: ["حلقة وعدّاد شرطي", "طباعة العدد"],
          en: ["Loop and conditional counter", "Print the count"],
        },
        hint: {
          ar: "إن تحقق الشرط زد العدّاد.",
          en: "If the condition holds, increment the counter.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {70, 85, 90, 60, 100};\n    int passing = 0;\n    for (int i = 0; i < 5; i++) {\n        if (scores[i] >= 75) passing++;\n    }\n    printf("Passing: %d\\n", passing);\n    return 0;\n}\n',
          explanation: {
            ar: "الدرجات الناجحة 85 و90 و100 فالعدد 3.",
            en: "Passing scores are 85, 90, 100, so the count is 3.",
          },
        },
      },
      {
        title: {
          ar: "عكس مصفوفة طباعةً",
          en: "Print an array reversed",
        },
        prompt: {
          ar: "اطبع عناصر {1,2,3,4} بترتيب عكسي بحلقة تنازلية.",
          en: "Print the elements of {1,2,3,4} in reverse with a descending loop.",
        },
        requirements: {
          ar: ["فهرس من الأخير إلى صفر", "طباعة بمسافات"],
          en: ["Index from last to zero", "Print with spaces"],
        },
        hint: {
          ar: "ابدأ i من 3 وانقص حتى 0.",
          en: "Start i at 3 and decrement to 0.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int values[4] = {1, 2, 3, 4};\n    for (int i = 3; i >= 0; i--) {\n        printf("%d ", values[i]);\n    }\n    printf("\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "الفهارس 3،2،1،0 تعطي 4 3 2 1.",
            en: "Indices 3,2,1,0 give 4 3 2 1.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الفهرس إزاحة من صفر؛ آخر فهرس هو العدد-1.",
      "المرور بحلقة: مجموع وأكبر وعدّ بأنماط ثابتة.",
      "العدد بـ sizeof عند الإعلان فقط، ومرره مع المصفوفة للدوال.",
      "لا فحص حدود في C؛ التجاوز سلوك غير معرّف صامت.",
    ],
    takeawaysEn: [
      "The index is a zero-based offset; the last index is count-1.",
      "Loop traversal: sum, maximum, and count in fixed patterns.",
      "Count via sizeof only at declaration; pass it with the array to functions.",
      "No bounds checking in C; overflow is silent undefined behavior.",
    ],
    glossary: [
      {
        term: "Array",
        termAr: "المصفوفة",
        definition: {
          ar: "عناصر متجاورة من نوع واحد باسم واحد وفهارس.",
          en: "Adjacent same-type elements under one name with indices.",
        },
      },
      {
        term: "Index",
        termAr: "الفهرس",
        definition: {
          ar: "إزاحة العنصر من بداية المصفوفة، تبدأ من صفر.",
          en: "An element's offset from the array start, beginning at zero.",
        },
      },
      {
        term: "Bounds",
        termAr: "الحدود",
        definition: {
          ar: "مدى الفهارس الصالحة من 0 إلى العدد-1.",
          en: "The valid index range from 0 to count-1.",
        },
      },
      {
        term: "Traversal",
        termAr: "المرور",
        definition: {
          ar: "زيارة كل عنصر مرة بحلقة.",
          en: "Visiting every element once with a loop.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int scores[5] = {70, 85, 90, 60, 100};\n    int sum = 0;\n    for (int i = 0; i < 5; i++) {\n        printf("scores[%d] = %d\\n", i, scores[i]);\n        sum += scores[i];\n    }\n    printf("Average: %.1f\\n", sum / 5.0);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "مصفوفة من 5 عناصر، ما آخر فهرس صالح؟",
        questionEn: "An array of 5 elements, what is the last valid index?",
        optionsAr: ["4", "5", "0", "لا حد"],
        optionsEn: ["4", "5", "0", "No limit"],
        answer: 0,
        explanationAr: "الفهارس 0..4 لأن البداية صفر.",
        explanationEn: "Indices 0..4 because the start is zero.",
      },
      {
        questionAr: "لماذا يبدأ الفهرس من صفر؟",
        questionEn: "Why does the index start at zero?",
        optionsAr: [
          "خطأ تاريخي بلا معنى",
          "لأنه إزاحة من بداية المصفوفة",
          "لأن الصفر أصغر",
          "لتوفير ذاكرة",
        ],
        optionsEn: [
          "A meaningless historical mistake",
          "Because it is an offset from the array start",
          "Because zero is smaller",
          "To save memory",
        ],
        answer: 1,
        explanationAr: "العنصر الأول إزاحته صفر من العنوان الأساسي.",
        explanationEn:
          "The first element's offset from the base address is zero.",
      },
      {
        questionAr: "scores[10] في مصفوفة من 5 ماذا يفعل؟",
        questionEn: "scores[10] in an array of 5 does what?",
        optionsAr: [
          "يرجع صفرًا بأمان",
          "يوقف التجميع دائمًا",
          "يصل لذاكرة مجاورة: سلوك غير معرّف صامت",
          "يكبّر المصفوفة",
        ],
        optionsEn: [
          "Safely returns zero",
          "Always stops compilation",
          "Accesses neighboring memory: silent undefined behavior",
          "Grows the array",
        ],
        answer: 2,
        explanationAr: "لا فحص حدود في C؛ المسؤولية عليك.",
        explanationEn: "No bounds checking in C; the responsibility is yours.",
      },
      {
        questionAr: "أكبر قيمة في مصفوفة كلها سالبة، تبدأ من؟",
        questionEn: "Maximum in an all-negative array, start from?",
        optionsAr: ["صفر", "واحد", "آخر عنصر حتمًا", "أول عنصر"],
        optionsEn: [
          "Zero",
          "One",
          "Necessarily the last element",
          "The first element",
        ],
        answer: 3,
        explanationAr: "الصفر أكبر كاذب إن كانت كلها سالبة.",
        explanationEn: "Zero is a false maximum if all are negative.",
      },
    ],
  },
  {
    slug: "c-strings-char-arrays",
    titleAr: "السلاسل النصية: مصفوفات حروف بخاتمة صفرية",
    titleEn: "Strings: character arrays with a zero terminator",
    summaryAr:
      "النص في C مصفوفة char تنتهي بـ '\\0': الفرق بين مصفوفة قابلة للتعديل ومؤشر لنص حرفي، دوال string.h الأساسية، القراءة الآمنة بـ fgets، والتنسيق الآمن بـ snprintf.",
    summaryEn:
      "Text in C is a char array ending with '\\0': the difference between a modifiable array and a pointer to a string literal, the core string.h functions, safe reading with fgets, and safe formatting with snprintf.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/string/byte",
    prerequisitesAr: ["المصفوفات والإدخال والإخراج."],
    prerequisitesEn: ["Arrays and input/output."],
    objectivesAr: [
      "شرح تمثيل النص: حروف متتالية وخاتمة صفرية '\\0' تحدد النهاية.",
      "التمييز بين char name[] القابلة للتعديل وchar *name لنص حرفي لا يُعدَّل.",
      "استخدام strlen وstrcmp وstrcpy الآمنة الحدود وstrcat بحذر.",
      "قراءة سطر كامل بـ fgets وإزالة سطر النهاية.",
      "تنسيق نص في مخزن بـ snprintf دون تجاوز حجمه.",
    ],
    objectivesEn: [
      "Explain text representation: consecutive characters and a '\\0' terminator marking the end.",
      "Distinguish modifiable char name[] from char *name pointing to a literal that must not be modified.",
      "Use strlen, strcmp, and bounds-safe copying and concatenation carefully.",
      "Read a full line with fgets and strip the trailing newline.",
      "Format text into a buffer with snprintf without exceeding its size.",
    ],
    explanationAr: [
      "لا نوع نص مستقل في C؛ النص (String) مصفوفة char تنتهي بحرف خاص قيمته صفر يُكتب '\\0' اسمه الخاتمة الصفرية (Null Terminator). `\"Sara\"` خمسة بايتات: S وa وr وa و\\0. كل دوال النصوص تسير حتى تجد الصفر؛ إن غاب استمرت في ذاكرة مجاورة حتى تصادف صفرًا أو تنهار. طول النص strlen يعدّ الحروف دون الخاتمة.",
      '`char name[] = "Sara";` مصفوفة خاصة بك قابلة للتعديل. أما `char *name = "Sara";` فمؤشر إلى نص حرفي قد يعيش في ذاكرة للقراءة فقط، وتعديله سلوك غير معرّف ينهار غالبًا. القاعدة: إن أردت تعديلًا أو قراءة إدخال فمصفوفة بحجم معلن، وإن أردت نصًا ثابتًا للعرض فالمؤشر مقبول مع const: `const char *name`.',
      "دوال `<string.h>`: strlen للطول، strcmp للمقارنة (ترجع صفرًا عند التساوي، لا تقارن النصوص بـ == فذلك يقارن العناوين)، ونسخ آمن يجب أن يحترم حجم الوجهة. القراءة الآمنة fgets(buffer, sizeof(buffer), stdin) لا تتجاوز المخزن وتحتفظ بسطر النهاية \\n فنزيله بـ strcspn. والتنسيق في مخزن بـ snprintf يقتطع بأمان بدل فيض strcpy وsprintf القديمتين الخطرتين.",
    ],
    explanationEn: [
      "C has no separate string type; a string is a char array ending with a special zero-valued character written '\\0', the null terminator. `\"Sara\"` is five bytes: S, a, r, a, \\0. Every string function walks until it finds the zero; if missing, it continues into neighboring memory until it hits a zero or crashes. strlen counts characters without the terminator.",
      '`char name[] = "Sara";` is your own modifiable array. But `char *name = "Sara";` is a pointer to a string literal possibly living in read-only memory; modifying it is undefined behavior that usually crashes. The rule: for modification or reading input, a sized array; for a fixed display text, a pointer with const: `const char *name`.',
      "The `<string.h>` functions: strlen for length, strcmp for comparison (returns zero when equal; never compare strings with ==, that compares addresses), and safe copying must respect the destination size. Safe reading fgets(buffer, sizeof(buffer), stdin) never exceeds the buffer and keeps the trailing \\n, which we strip with strcspn. Formatting into a buffer with snprintf truncates safely instead of overflowing like the old dangerous strcpy and sprintf.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: اسم وطوله وتعديله",
          en: "Start here: a name, its length, and modifying it",
        },
        paragraphs: {
          ar: [
            "مصفوفة حروف قابلة للتعديل: نطبعها ونقيس طولها ونغيّر أول حرف. لاحظ أن الطول 4 رغم أن المصفوفة 5 بايتات مع الخاتمة.",
          ],
          en: [
            "A modifiable character array: print it, measure its length, change its first letter. Note the length is 4 although the array is 5 bytes with the terminator.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[] = "Sara";\n    printf("Name: %s\\n", name);\n    printf("Length: %zu\\n", strlen(name));\n    printf("First letter: %c\\n", name[0]);\n    name[0] = \'M\';\n    printf("Changed: %s\\n", name);\n    return 0;\n}\n',
          expectedOutput:
            "Name: Sara\nLength: 4\nFirst letter: S\nChanged: Mara",
          explanation: {
            ar: "(1) `char name[] = \"Sara\";` مصفوفة 5 بايتات آخرها \\0 تلقائيًا. (2) `%s` تطبع حتى الخاتمة الصفرية. (3) `strlen` تعدّ 4 حروف دون الخاتمة وترجع size_t تُطبع بـ %zu. (4) `name[0] = 'M';` تعديل حرف واحد في مصفوفتنا الخاصة. جرّب sizeof(name) وقارنه بـ strlen.",
            en: "(1) `char name[] = \"Sara\";` a 5-byte array ending with \\0 automatically. (2) `%s` prints until the null terminator. (3) `strlen` counts 4 characters without the terminator and returns size_t printed with %zu. (4) `name[0] = 'M';` modifies one character in our own array. Try sizeof(name) and compare with strlen.",
          },
        },
      },
      {
        title: {
          ar: "قراءة آمنة بـ fgets وتنسيق بـ snprintf",
          en: "Safe reading with fgets and formatting with snprintf",
        },
        paragraphs: {
          ar: [
            "النمط الاحترافي لقراءة سطر: مخزن بحجم معلن، fgets بحد الحجم، إزالة سطر النهاية، ثم snprintf لبناء نص جديد بأمان. المخرجات بافتراض إدخال Sara.",
          ],
          en: [
            "The professional line-reading pattern: a sized buffer, fgets bounded by size, strip the newline, then snprintf to build a new string safely. Output assumes input Sara.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char buffer[64];\n    printf("Enter your name: ");\n    if (fgets(buffer, sizeof(buffer), stdin) == NULL) {\n        return 1;\n    }\n    buffer[strcspn(buffer, "\\n")] = \'\\0\';\n    printf("Hello, %s! (%zu letters)\\n", buffer, strlen(buffer));\n    char greeting[80];\n    snprintf(greeting, sizeof(greeting), "Welcome, %s", buffer);\n    printf("%s\\n", greeting);\n    return 0;\n}\n',
          expectedOutput:
            "Enter your name: Hello, Sara! (4 letters)\nWelcome, Sara",
          explanation: {
            ar: "(1) `char buffer[64];` مخزن 64 بايتًا للإدخال. (2) `fgets(buffer, sizeof(buffer), stdin)` تقرأ سطرًا ولا تتجاوز 63 حرفًا + خاتمة أبدًا. (3) `buffer[strcspn(buffer, \"\\n\")] = '\\0';` تستبدل سطر النهاية بخاتمة صفرية. (4) `snprintf` تكتب في greeting بحد حجمها فتقتطع بأمان إن طال النص.",
            en: "(1) `char buffer[64];` a 64-byte input buffer. (2) `fgets(buffer, sizeof(buffer), stdin)` reads a line, never exceeding 63 characters plus terminator. (3) `buffer[strcspn(buffer, \"\\n\")] = '\\0';` replaces the newline with a terminator. (4) `snprintf` writes into greeting bounded by its size, truncating safely if text is long.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل نص حرفي",
          en: "Modifying a string literal",
        },
        body: {
          ar: "char *p = \"Sara\"; ثم p[0]='M' سلوك غير معرّف. للتعديل استخدم مصفوفة char name[].",
          en: "char *p = \"Sara\"; then p[0]='M' is undefined behavior. For modification use a char name[] array.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "مقارنة النصوص بـ ==",
          en: "Comparing strings with ==",
        },
        body: {
          ar: "== يقارن العنوانين لا المحتوى. استخدم strcmp(a, b) == 0 للتساوي.",
          en: "== compares addresses, not content. Use strcmp(a, b) == 0 for equality.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نسيان مكان الخاتمة",
          en: "Forgetting room for the terminator",
        },
        body: {
          ar: "نص من 4 حروف يحتاج مصفوفة 5 على الأقل. احسب +1 دائمًا عند تحديد الأحجام.",
          en: "A 4-character string needs an array of at least 5. Always add +1 when sizing.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن: سلسلة بلا صفر ختامي قراءة مفتوحة في الذاكرة",
          "en": "Security: a string without its terminating zero is an open read into memory"
        },
        "body": {
          "ar": "سلاسل C تنتهي ببايت صفري، وكل دالة تعتمد عليه لتقف. إن ملأت مصفوفة حروف بالكامل دون مكان للصفر، قرأت الدوال ما بعدها في الذاكرة حتى تصادف صفرًا عشوائيًا، فتسرّب بيانات أو تنهار. الدفاع: احجز دائمًا خانة إضافية للصفر، واستخدم دوال محدودة الطول مثل snprintf التي لا تتجاوز حجم المخزن، وعامل أي نص قادم من مستخدم كعدوّ للحدود.",
          "en": "C strings end with a zero byte, and every function relies on it to stop. If you fill a character array completely with no room for the zero, functions read beyond it in memory until hitting a random zero, leaking data or crashing. Defense: always reserve an extra slot for the zero, use length-bounded functions such as snprintf that never exceed the buffer size, and treat any user-supplied text as hostile to boundaries."
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "عدّ حروف كلمة",
          en: "Count a word's letters",
        },
        prompt: {
          ar: "خزّن كلمة Programming في مصفوفة واطبع طولها وأول وآخر حرف.",
          en: "Store the word Programming in an array and print its length and first and last letters.",
        },
        requirements: {
          ar: ["strlen للطول", "آخر حرف بفهرس الطول-1"],
          en: ["strlen for length", "Last letter at index length-1"],
        },
        hint: {
          ar: "آخر فهرس = strlen - 1.",
          en: "Last index = strlen - 1.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char word[] = "Programming";\n    size_t len = strlen(word);\n    printf("Length: %zu\\n", len);\n    printf("First: %c, Last: %c\\n", word[0], word[len - 1]);\n    return 0;\n}\n',
          explanation: {
            ar: "الطول 11، والأول P والأخير g.",
            en: "Length 11, first P, last g.",
          },
        },
      },
      {
        title: {
          ar: "مقارنة كلمتين",
          en: "Compare two words",
        },
        prompt: {
          ar: "قارن apple وapple ثم apple وbanana بـ strcmp واطبع النتيجة نصيًا.",
          en: "Compare apple with apple, then apple with banana, using strcmp and print the result as text.",
        },
        requirements: {
          ar: ["strcmp == 0 للتساوي", "عامل ثلاثي للطباعة"],
          en: ["strcmp == 0 for equality", "Ternary for printing"],
        },
        hint: {
          ar: "strcmp ترجع صفرًا عند التساوي تمامًا.",
          en: "strcmp returns zero exactly when equal.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    printf("%s\\n", strcmp("apple", "apple") == 0 ? "equal" : "different");\n    printf("%s\\n", strcmp("apple", "banana") == 0 ? "equal" : "different");\n    return 0;\n}\n',
          explanation: {
            ar: "الأولى متساوية والثانية مختلفة.",
            en: "The first pair is equal, the second different.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النص مصفوفة char بخاتمة صفرية؛ بلا خاتمة لا نهاية.",
      "مصفوفة للتعديل والإدخال، ومؤشر const للنص الثابت.",
      "المقارنة بـ strcmp لا ==، والقراءة بـ fgets، والتنسيق بـ snprintf.",
      "حجم المخزن = أطول نص + 1 للخاتمة.",
    ],
    takeawaysEn: [
      "A string is a char array with a null terminator; without it, no end.",
      "Array for modification and input, const pointer for fixed text.",
      "Compare with strcmp not ==, read with fgets, format with snprintf.",
      "Buffer size = longest string + 1 for the terminator.",
    ],
    glossary: [
      {
        term: "Null terminator",
        termAr: "الخاتمة الصفرية",
        definition: {
          ar: "حرف '\\0' يحدد نهاية النص في الذاكرة.",
          en: "The '\\0' character marking a string's end in memory.",
        },
      },
      {
        term: "String literal",
        termAr: "النص الحرفي",
        definition: {
          ar: "نص بين علامتي تنصيص في الشيفرة، لا يُعدَّل.",
          en: "Quoted text in code, not to be modified.",
        },
      },
      {
        term: "Buffer",
        termAr: "المخزن",
        definition: {
          ar: "مصفوفة مؤقتة تستقبل بيانات بحجم معلن.",
          en: "A temporary array receiving data with a declared size.",
        },
      },
      {
        term: "strcmp",
        termAr: "دالة مقارنة النصوص",
        definition: {
          ar: "تقارن نصين وترجع صفرًا عند التساوي.",
          en: "Compares two strings, returning zero when equal.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <string.h>\n\nint main(void) {\n    char name[] = "Sara";\n    printf("Name: %s\\n", name);\n    printf("Length: %zu\\n", strlen(name));\n    printf("First letter: %c\\n", name[0]);\n    name[0] = \'M\';\n    printf("Changed: %s\\n", name);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: 'كم بايتًا يشغل "Sara" في الذاكرة؟',
        questionEn: 'How many bytes does "Sara" occupy in memory?',
        optionsAr: ["5 مع الخاتمة الصفرية", "4", "8", "يعتمد على الشاشة"],
        optionsEn: [
          "5 with the null terminator",
          "4",
          "8",
          "Depends on the screen",
        ],
        answer: 0,
        explanationAr: "أربعة حروف + \\0.",
        explanationEn: "Four characters plus \\0.",
      },
      {
        questionAr: "أي تعريف يسمح بتعديل الحروف؟",
        questionEn: "Which definition allows modifying characters?",
        optionsAr: [
          'char *name = "Sara";',
          'char name[] = "Sara";',
          'const char *name = "Sara";',
          "كلها",
        ],
        optionsEn: [
          'char *name = "Sara";',
          'char name[] = "Sara";',
          'const char *name = "Sara";',
          "All of them",
        ],
        answer: 1,
        explanationAr: "المصفوفة نسختك الخاصة؛ النص الحرفي لا يُعدَّل.",
        explanationEn:
          "The array is your own copy; a literal must not be modified.",
      },
      {
        questionAr: "كيف تختبر تساوي نصين؟",
        questionEn: "How do you test two strings for equality?",
        optionsAr: [
          "a == b",
          "a = b",
          "strcmp(a, b) == 0",
          "strlen(a) == strlen(b) يكفي دائمًا",
        ],
        optionsEn: [
          "a == b",
          "a = b",
          "strcmp(a, b) == 0",
          "strlen(a) == strlen(b) always suffices",
        ],
        answer: 2,
        explanationAr: "== يقارن العناوين، وتساوي الطول لا يعني تساوي المحتوى.",
        explanationEn:
          "== compares addresses, and equal length does not mean equal content.",
      },
      {
        questionAr: "لماذا fgets بدل scanf للنصوص؟",
        questionEn: "Why fgets instead of scanf for strings?",
        optionsAr: [
          "أسرع دائمًا",
          "تقرأ أرقامًا فقط",
          "تلغي الحاجة لمخزن",
          "تأخذ حجم المخزن فلا تتجاوزه أبدًا",
        ],
        optionsEn: [
          "Always faster",
          "Reads numbers only",
          "Removes the need for a buffer",
          "It takes the buffer size and never exceeds it",
        ],
        answer: 3,
        explanationAr: "حد الحجم يمنع فيض المخزن.",
        explanationEn: "The size bound prevents buffer overflow.",
      },
    ],
  },
  {
    slug: "c-pointers-basics",
    titleAr: "المؤشرات من الأساس: العنوان وفك الإشارة وNULL",
    titleEn: "Pointers from the ground up: address, dereference, and NULL",
    summaryAr:
      "قلب لغة C: المتغير له قيمة وعنوان، المؤشر يخزن عنوانًا، & تأخذ العنوان و* تصل للقيمة، NULL تعني لا شيء، وتمرير العناوين للدوال لتعديل الأصل كما في swap.",
    summaryEn:
      "The heart of C: a variable has a value and an address; a pointer stores an address; & takes the address and * reaches the value; NULL means nothing; and passing addresses to functions to modify the original, as in swap.",
    duration: "90 دقيقة",
    source: "https://en.cppreference.com/w/c/language/pointer",
    prerequisitesAr: ["المصفوفات والسلاسل والدوال والتمرير بالقيمة."],
    prerequisitesEn: ["Arrays, strings, functions, and pass-by-value."],
    objectivesAr: [
      "التمييز بين قيمة المتغير وعنوانه في الذاكرة.",
      "إعلان مؤشر وتهيئته بعنوان متغير وفك إشارته قراءة وكتابة.",
      "استخدام NULL مؤشرًا فارغًا وفحصه قبل أي فك إشارة.",
      "تمرير عنوان لدالة لتعديل متغير المستدعي: swap وincrement.",
      "قراءة إعلانات مؤشرات بسيطة دون ارتباك النجمة.",
    ],
    objectivesEn: [
      "Distinguish a variable's value from its memory address.",
      "Declare a pointer, initialize it with a variable's address, and dereference it for reading and writing.",
      "Use NULL as an empty pointer and check it before any dereference.",
      "Pass an address to a function to modify the caller's variable: swap and increment.",
      "Read simple pointer declarations without star confusion.",
    ],
    explanationAr: [
      "كل متغير يعيش في موضع ذاكرة له عنوان (Address) رقمي، كرقم منزل في شارع. عامل & يعطيك عنوان المتغير: `&x`. المؤشر (Pointer) متغير يخزن عنوانًا: `int *p = &x;` تقرأ: p مؤشر إلى int يحمل عنوان x. عامل * أمام المؤشر يفك الإشارة (Dereference): `*p` هي القيمة عند العنوان، قراءة وكتابة؛ `*p = 100;` تغيّر x نفسها لأن p يشير إليها. نجمة الإعلان تعني «مؤشر» ونجمة الاستخدام تعني «القيمة عند»؛ السياق يفرّق.",
      "NULL قيمة مؤشر خاصة تعني «لا يشير إلى شيء». فك إشارة NULL انهيار فوري عادة، فافحص قبل الاستخدام: `if (p != NULL)`. مؤشر غير مهيأ يحمل عنوانًا عشوائيًا وفك إشارته سلوك غير معرّف؛ هيّئ كل مؤشر عند إعلانه بعنوان صالح أو NULL. نوع المؤشر مهم: مؤشر int يعرف أن القيمة عند العنوان عدد صحيح بحجمه.",
      "تذكّر التمرير بالقيمة: الدالة تستلم نسخة فلا تعدّل الأصل. الحل تمرير العنوان: `swap(&x, &y)` تستلم الدالة مؤشرين وتعدّل القيمتين الأصليتين عبر فك الإشارة. هكذا تعمل scanf بـ &age، وهكذا ستبني كل هياكل البيانات لاحقًا. المؤشرات ليست موضوعًا جانبيًا في C؛ هي اللغة نفسها.",
    ],
    explanationEn: [
      "Every variable lives at a memory location with a numeric address, like a house number on a street. The & operator gives a variable's address: `&x`. A pointer is a variable storing an address: `int *p = &x;` reads: p is a pointer to int holding x's address. The * operator before a pointer dereferences it: `*p` is the value at the address, for reading and writing; `*p = 100;` changes x itself because p points at it. The star in a declaration means 'pointer' and in use means 'value at'; context distinguishes.",
      "NULL is a special pointer value meaning 'points to nothing'. Dereferencing NULL usually crashes immediately, so check before use: `if (p != NULL)`. An uninitialized pointer holds a random address and dereferencing it is undefined behavior; initialize every pointer at declaration with a valid address or NULL. The pointer's type matters: an int pointer knows the value at the address is an integer of its size.",
      "Recall pass-by-value: a function receives a copy and cannot modify the original. The solution is passing the address: `swap(&x, &y)` receives two pointers and modifies the original values through dereferencing. That is how scanf works with &age, and how you will build all data structures later. Pointers are not a side topic in C; they are the language itself.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مؤشر يغيّر متغيره",
          en: "Start here: a pointer changes its variable",
        },
        paragraphs: {
          ar: [
            "x قيمتها 42، وp يحمل عنوانها. الكتابة عبر *p تغيّر x نفسها، وهذا هو جوهر المؤشرات في ثلاثة أسطر.",
          ],
          en: [
            "x holds 42 and p holds its address. Writing through *p changes x itself; that is the essence of pointers in three lines.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;\n    printf("x = %d\\n", x);\n    printf("*p = %d\\n", *p);\n    *p = 100;\n    printf("After *p = 100, x = %d\\n", x);\n    return 0;\n}\n',
          expectedOutput: "x = 42\n*p = 42\nAfter *p = 100, x = 100",
          explanation: {
            ar: "(1) `int x = 42;` متغير عادي له قيمة وعنوان. (2) `int *p = &x;` p مؤشر يخزن عنوان x؛ & تأخذ العنوان. (3) `*p` تقرأ القيمة عند العنوان فتعطي 42. (4) `*p = 100;` تكتب عند العنوان فتصبح x مئة. جرّب طباعة العنوان نفسه بـ %p ولاحظ أنه رقم سداسي عشري يختلف كل تشغيل غالبًا.",
            en: "(1) `int x = 42;` an ordinary variable with a value and an address. (2) `int *p = &x;` p is a pointer storing x's address; & takes the address. (3) `*p` reads the value at the address, giving 42. (4) `*p = 100;` writes at the address, making x one hundred. Try printing the address itself with %p and notice it is a hexadecimal number that usually differs each run.",
          },
        },
      },
      {
        title: {
          ar: "تمرير العناوين: swap وincrement وNULL",
          en: "Passing addresses: swap, increment, and NULL",
        },
        paragraphs: {
          ar: [
            "دالتان تعدّلان متغيرات المستدعي عبر مؤشرات، ومؤشر NULL يُفحص قبل الاستخدام. هذا النمط ستراه في كل شيفرة C احترافية.",
          ],
          en: [
            "Two functions modify the caller's variables through pointers, and a NULL pointer is checked before use. You will see this pattern in all professional C code.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nvoid swap(int *a, int *b) {\n    int temp = *a;\n    *a = *b;\n    *b = temp;\n}\n\nvoid increment(int *counter) {\n    (*counter)++;\n}\n\nint main(void) {\n    int x = 3, y = 7;\n    swap(&x, &y);\n    printf("x = %d, y = %d\\n", x, y);\n    increment(&x);\n    printf("After increment, x = %d\\n", x);\n    int *nothing = NULL;\n    printf("NULL pointer check: %s\\n", nothing == NULL ? "is NULL" : "not NULL");\n    return 0;\n}\n',
          expectedOutput:
            "x = 7, y = 3\nAfter increment, x = 8\nNULL pointer check: is NULL",
          explanation: {
            ar: "(1) `swap(int *a, int *b)` تستلم عنوانين؛ temp يحفظ *a، ثم تُنسخ القيم عبر فك الإشارة فيتبادل الأصلان. (2) `(*counter)++` الأقواس ضرورية: زد القيمة عند العنوان لا العنوان نفسه. (3) الاستدعاء بـ &x و&y يمرر العناوين. (4) `int *nothing = NULL;` مؤشر فارغ يُفحص ولا يُفك.",
            en: "(1) `swap(int *a, int *b)` receives two addresses; temp saves *a, then values copy through dereferencing so the originals exchange. (2) `(*counter)++` parentheses are essential: increment the value at the address, not the address itself. (3) Calling with &x and &y passes the addresses. (4) `int *nothing = NULL;` an empty pointer, checked and never dereferenced.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فك إشارة NULL أو مؤشر عشوائي",
          en: "Dereferencing NULL or a random pointer",
        },
        body: {
          ar: "انهيار أو فساد صامت. هيّئ كل مؤشر وافحص NULL قبل فك الإشارة.",
          en: "A crash or silent corruption. Initialize every pointer and check NULL before dereferencing.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "نجمة الإعلان غير نجمة الاستخدام",
          en: "Declaration star vs use star",
        },
        body: {
          ar: "في int *p النجمة جزء من النوع؛ في *p = 5 النجمة عملية فك إشارة. السياق يحدد.",
          en: "In int *p the star is part of the type; in *p = 5 it is the dereference operation. Context decides.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "الأقواس في (*p)++",
          en: "Parentheses in (*p)++",
        },
        body: {
          ar: "*p++ يزيد المؤشر لا القيمة بسبب الأولوية. اكتب (*p)++ حين تقصد القيمة.",
          en: "*p++ increments the pointer, not the value, due to precedence. Write (*p)++ when you mean the value.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "ضاعف عبر مؤشر",
          en: "Double through a pointer",
        },
        prompt: {
          ar: "عرّف x=21 ومؤشرًا إليها، وضاعف قيمتها عبر المؤشر واطبع x.",
          en: "Define x=21 and a pointer to it, double its value through the pointer, and print x.",
        },
        requirements: {
          ar: ["كتابة عبر *p", "طباعة x الأصلية"],
          en: ["Write through *p", "Print the original x"],
        },
        hint: {
          ar: "*p = *p * 2;",
          en: "*p = *p * 2;",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int x = 21;\n    int *p = &x;\n    *p = *p * 2;\n    printf("x = %d\\n", x);\n    return 0;\n}\n',
          explanation: {
            ar: "القراءة والكتابة عبر العنوان نفسه فتصبح x تساوي 42.",
            en: "Reading and writing through the same address makes x equal 42.",
          },
        },
      },
      {
        title: {
          ar: "دالة تصفير",
          en: "Zeroing function",
        },
        prompt: {
          ar: "اكتب دالة zero تستقبل مؤشر int وتصفّر قيمته، واختبرها.",
          en: "Write a zero function taking an int pointer and setting its value to zero, and test it.",
        },
        requirements: {
          ar: ["معامل مؤشر", "استدعاء بـ &"],
          en: ["Pointer parameter", "Call with &"],
        },
        hint: {
          ar: "داخل الدالة: *p = 0;",
          en: "Inside the function: *p = 0;",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nvoid zero(int *p) {\n    *p = 0;\n}\n\nint main(void) {\n    int score = 99;\n    zero(&score);\n    printf("score = %d\\n", score);\n    return 0;\n}\n',
          explanation: {
            ar: "العنوان الممرر يتيح للدالة تصفير الأصل.",
            en: "The passed address lets the function zero the original.",
          },
        },
      },
    ],
    takeawaysAr: [
      "& تأخذ العنوان، والمؤشر يخزنه، و* تصل للقيمة عنده قراءة وكتابة.",
      "NULL لا شيء: افحص قبل فك الإشارة وهيّئ كل مؤشر.",
      "تمرير العنوان يتيح للدالة تعديل أصل المستدعي.",
      "نوع المؤشر يحدد تفسير القيمة عند العنوان.",
    ],
    takeawaysEn: [
      "& takes the address, a pointer stores it, * reaches the value there for reading and writing.",
      "NULL is nothing: check before dereferencing and initialize every pointer.",
      "Passing an address lets a function modify the caller's original.",
      "The pointer type decides how the value at the address is interpreted.",
    ],
    glossary: [
      {
        term: "Pointer",
        termAr: "المؤشر",
        definition: {
          ar: "متغير يخزن عنوان موضع ذاكرة.",
          en: "A variable storing a memory location's address.",
        },
      },
      {
        term: "Address",
        termAr: "العنوان",
        definition: {
          ar: "رقم موضع المتغير في الذاكرة.",
          en: "The number of a variable's location in memory.",
        },
      },
      {
        term: "Dereference",
        termAr: "فك الإشارة",
        definition: {
          ar: "الوصول للقيمة عند عنوان المؤشر بـ *.",
          en: "Reaching the value at a pointer's address with *.",
        },
      },
      {
        term: "NULL",
        termAr: "المؤشر الفارغ",
        definition: {
          ar: "قيمة خاصة تعني لا يشير إلى شيء.",
          en: "A special value meaning points to nothing.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int x = 42;\n    int *p = &x;\n    printf("x = %d\\n", x);\n    printf("*p = %d\\n", *p);\n    *p = 100;\n    printf("After *p = 100, x = %d\\n", x);\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "ماذا يعطي &x؟",
        questionEn: "What does &x give?",
        optionsAr: ["عنوان x في الذاكرة", "قيمة x", "حجم x", "نسخة من x"],
        optionsEn: [
          "x's address in memory",
          "x's value",
          "x's size",
          "A copy of x",
        ],
        answer: 0,
        explanationAr: "& عامل أخذ العنوان.",
        explanationEn: "& is the address-of operator.",
      },
      {
        questionAr: "p يشير إلى x وقيمتها 42؛ *p = 7 ماذا يحدث؟",
        questionEn: "p points to x worth 42; *p = 7 does what?",
        optionsAr: [
          "يتغير عنوان p فقط",
          "تصبح x تساوي 7",
          "خطأ تجميع",
          "لا شيء",
        ],
        optionsEn: [
          "Only p's address changes",
          "x becomes 7",
          "Compile error",
          "Nothing",
        ],
        answer: 1,
        explanationAr: "الكتابة عبر المؤشر تكتب في موضع x نفسه.",
        explanationEn:
          "Writing through the pointer writes into x's own location.",
      },
      {
        questionAr: "لماذا نفحص NULL قبل فك الإشارة؟",
        questionEn: "Why check NULL before dereferencing?",
        optionsAr: [
          "للطباعة أجمل",
          "NULL أبطأ",
          "فك إشارة NULL سلوك غير معرّف ينهار عادة",
          "المترجم يفرضه",
        ],
        optionsEn: [
          "For prettier printing",
          "NULL is slower",
          "Dereferencing NULL is undefined behavior that usually crashes",
          "The compiler enforces it",
        ],
        answer: 2,
        explanationAr: "NULL تعني لا موضع صالحًا للوصول.",
        explanationEn: "NULL means no valid location to access.",
      },
      {
        questionAr: "swap تحتاج مؤشرات لأن؟",
        questionEn: "swap needs pointers because?",
        optionsAr: [
          "المصفوفات تتطلب ذلك",
          "printf تتطلب ذلك",
          "للسرعة فقط",
          "التمرير بالقيمة نسخة لا تعدّل الأصلين",
        ],
        optionsEn: [
          "Arrays require it",
          "printf requires it",
          "For speed only",
          "Pass-by-value copies cannot modify the originals",
        ],
        answer: 3,
        explanationAr: "العنوان يتيح تعديل متغيرات المستدعي.",
        explanationEn: "The address allows modifying the caller's variables.",
      },
    ],
  },
  {
    slug: "c-pointer-arithmetic-arrays",
    titleAr: "حساب المؤشرات وعلاقة المصفوفة بالمؤشر",
    titleEn: "Pointer arithmetic and the array-pointer relationship",
    summaryAr:
      "اسم المصفوفة عنوان أول عنصر، وp+1 يقفز بمقدار حجم النوع، وvalues[i] هي *(values+i)، وتمرير المصفوفات للدوال مع العدد وconst للقراءة فقط.",
    summaryEn:
      "An array name is its first element's address, p+1 jumps by the type's size, values[i] is *(values+i), and passing arrays to functions with a count and const for read-only access.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/language/pointer_arithmetic",
    prerequisitesAr: ["المؤشرات من الأساس والمصفوفات."],
    prerequisitesEn: ["Pointer basics and arrays."],
    objectivesAr: [
      "شرح أن اسم المصفوفة يتحول لعنوان أول عنصر في معظم السياقات.",
      "حساب p+1 وp-1 بمقياس حجم النوع لا بايت واحد.",
      "إثبات أن values[i] مكافئة لـ *(values + i).",
      "تمرير مصفوفة لدالة مع عدد عناصرها واستخدام const للحماية.",
      "المرور بمؤشر متحرك وحد نهاية values + count دون تجاوزه فكًا.",
    ],
    objectivesEn: [
      "Explain that an array name converts to its first element's address in most contexts.",
      "Compute p+1 and p-1 scaled by the type size, not one byte.",
      "Prove values[i] equals *(values + i).",
      "Pass an array to a function with its count and use const for protection.",
      "Traverse with a moving pointer and an end bound values + count without dereferencing past it.",
    ],
    explanationAr: [
      "حين تكتب `int *p = values;` فاسم المصفوفة يتحول (Decay) إلى عنوان أول عنصرها، فـ p يشير إلى values[0]. حساب المؤشرات مقيّس بالنوع: `p + 1` يتقدم بمقدار sizeof(int) بايتات ليصل للعنصر التالي، لا بايتًا واحدًا. و`values[i]` ليست إلا اختصارًا لـ `*(values + i)`؛ لهذا الفهرس إزاحة من الصفر كما تعلمنا.",
      "مؤشر ما بعد الأخير `values + count` عنوان صالح للمقارنة كحد نهاية، لكن فك إشارته ممنوع. نمط المرور بمؤشر: `for (int *q = values; q < values + 4; q++)` يزور كل عنصر مرة. وطرح مؤشرين من المصفوفة نفسها يعطي عدد العناصر بينهما. الحساب خارج حدود المصفوفة وما بعد آخرها بواحد سلوك غير معرّف حتى لو لم تفك الإشارة.",
      "تمرير مصفوفة لدالة يمرر عنوان أول عنصر فقط؛ الحجم يضيع، لذا العدد معامل إلزامي: `sum_array(data, 5)`. المعامل `const int *values` وعد بأن الدالة لن تعدّل العناصر، فيحمي بيانات المستدعي ويوثق القصد. وsizeof داخل الدالة على المعامل يعطي حجم المؤشر لا المصفوفة، فخ شهير تجنبه بالعدد الصريح.",
    ],
    explanationEn: [
      "When you write `int *p = values;`, the array name decays to its first element's address, so p points at values[0]. Pointer arithmetic is scaled by type: `p + 1` advances by sizeof(int) bytes to reach the next element, not one byte. And `values[i]` is merely shorthand for `*(values + i)`; that is why the index is a zero-based offset, as we learned.",
      "The one-past-the-end pointer `values + count` is a valid address for comparison as an end bound, but dereferencing it is forbidden. The moving-pointer traversal pattern: `for (int *q = values; q < values + 4; q++)` visits each element once. Subtracting two pointers into the same array gives the element count between them. Arithmetic outside the array and its one-past-end is undefined behavior even without dereferencing.",
      "Passing an array to a function passes only the first element's address; the size is lost, so the count is a mandatory parameter: `sum_array(data, 5)`. A `const int *values` parameter promises the function will not modify elements, protecting the caller's data and documenting intent. And sizeof on the parameter inside gives the pointer's size, not the array's — a famous trap avoided by the explicit count.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: ثلاث طرق للوصول نفسه",
          en: "Start here: three ways to the same access",
        },
        paragraphs: {
          ar: [
            "*p و*(p+1) وp[2] ومرور بمؤشر متحرك: كلها وجوه لحقيقة واحدة هي أن الفهرس إزاحة مقيّسة بالنوع.",
          ],
          en: [
            "*p, *(p+1), p[2], and a moving-pointer traversal: all faces of one truth, that the index is a type-scaled offset.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint main(void) {\n    int values[4] = {10, 20, 30, 40};\n    int *p = values;\n    printf("*p = %d\\n", *p);\n    printf("*(p + 1) = %d\\n", *(p + 1));\n    printf("p[2] = %d\\n", p[2]);\n    for (int *q = values; q < values + 4; q++) {\n        printf("%d ", *q);\n    }\n    printf("\\n");\n    return 0;\n}\n',
          expectedOutput: "*p = 10\n*(p + 1) = 20\np[2] = 30\n10 20 30 40 ",
          explanation: {
            ar: "(1) `int *p = values;` p عنوان أول عنصر. (2) `*p` أول قيمة 10. (3) `*(p + 1)` يقفز عنصرًا كاملًا (4 بايتات غالبًا) فيصل 20؛ الأقواس ضرورية لأن * تسبق +. (4) `p[2]` اختصار *(p+2) فيعطي 30. (5) حلقة المؤشر q تتحرك حتى values+4 حد النهاية دون فك إشارته.",
            en: "(1) `int *p = values;` p is the first element's address. (2) `*p` first value 10. (3) `*(p + 1)` jumps a whole element (usually 4 bytes) reaching 20; parentheses are essential because * binds tighter than +. (4) `p[2]` abbreviates *(p+2), giving 30. (5) The q pointer loop moves until values+4, the end bound, without dereferencing it.",
          },
        },
      },
      {
        title: {
          ar: "مصفوفات في دوال: عدد وconst",
          en: "Arrays in functions: count and const",
        },
        paragraphs: {
          ar: [
            "دالة ملء تعدّل العناصر ودالة جمع تقرأ فقط بـ const. كلتاهما تستقبل العدد صراحة لأن الحجم لا يسافر مع العنوان.",
          ],
          en: [
            "A fill function modifies elements and a sum function reads only with const. Both receive the count explicitly because size does not travel with the address.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n\nint sum_array(const int *values, size_t count) {\n    int total = 0;\n    for (size_t i = 0; i < count; i++) {\n        total += values[i];\n    }\n    return total;\n}\n\nvoid fill(int *values, size_t count, int value) {\n    for (size_t i = 0; i < count; i++) {\n        values[i] = value;\n    }\n}\n\nint main(void) {\n    int data[5];\n    fill(data, 5, 7);\n    printf("Sum: %d\\n", sum_array(data, 5));\n    printf("First: %d, Last: %d\\n", data[0], data[4]);\n    return 0;\n}\n',
          expectedOutput: "Sum: 35\nFirst: 7, Last: 7",
          explanation: {
            ar: "(1) `fill(data, 5, 7)` تمرر عنوان أول عنصر والعدد والقيمة. (2) داخل fill، values[i] تكتب في مصفوفة المستدعي نفسها لأن العنوان مشترك. (3) `sum_array(const int *values, ...)` const تمنع التعديل داخلها. (4) المجموع 5×7=35. لاحظ أن data بلا تهيئة قبل fill؛ الملء الكامل يجعلها آمنة.",
            en: "(1) `fill(data, 5, 7)` passes the first element's address, count, and value. (2) Inside fill, values[i] writes into the caller's own array because the address is shared. (3) `sum_array(const int *values, ...)` const forbids modification inside. (4) The sum is 5x7=35. Note data is uninitialized before fill; complete filling makes it safe.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "فك إشارة ما بعد الأخير",
          en: "Dereferencing one-past-the-end",
        },
        body: {
          ar: "values + count حد مقارنة فقط؛ *(values + count) سلوك غير معرّف. توقف قبلها دائمًا.",
          en: "values + count is a comparison bound only; *(values + count) is undefined behavior. Always stop before it.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "sizeof المعامل حجم مؤشر",
          en: "sizeof a parameter is pointer size",
        },
        body: {
          ar: "داخل الدالة sizeof(values) يعطي 8 غالبًا لا حجم المصفوفة. مرر العدد صراحة.",
          en: "Inside the function sizeof(values) usually gives 8, not the array size. Pass the count explicitly.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "const في معامل القراءة",
          en: "const on read-only parameters",
        },
        body: {
          ar: "const int * يوثق القصد ويمنع تعديلًا عرضيًا ويقبل مصفوفات ثابتة ومتغيرة معًا.",
          en: "const int * documents intent, prevents accidental modification, and accepts both const and mutable arrays.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أكبر قيمة بدالة",
          en: "Maximum by function",
        },
        prompt: {
          ar: "اكتب دالة max_array تستقبل مصفوفة const وعددها وترجع أكبر قيمة، واختبرها.",
          en: "Write max_array taking a const array and its count, returning the maximum, and test it.",
        },
        requirements: {
          ar: ["معامل const وعدد", "بدء من أول عنصر"],
          en: ["const parameter and count", "Start from first element"],
        },
        hint: {
          ar: "نمط الأكبر من درس المصفوفات داخل دالة.",
          en: "The maximum pattern from the arrays lesson, inside a function.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint max_array(const int *values, size_t count) {\n    int max = values[0];\n    for (size_t i = 1; i < count; i++) {\n        if (values[i] > max) max = values[i];\n    }\n    return max;\n}\n\nint main(void) {\n    int data[] = {4, 9, 2, 9, 5};\n    printf("Max: %d\\n", max_array(data, 5));\n    return 0;\n}\n',
          explanation: {
            ar: "الأكبر 9، والدالة لا تعدّل المصفوفة بفضل const.",
            en: "The maximum is 9, and const keeps the function from modifying the array.",
          },
        },
      },
      {
        title: {
          ar: "مرور عكسي بمؤشر",
          en: "Reverse traversal by pointer",
        },
        prompt: {
          ar: "اطبع مصفوفة {1,2,3} عكسيًا بمؤشر يبدأ من آخر عنصر وينقص.",
          en: "Print array {1,2,3} reversed with a pointer starting at the last element and decrementing.",
        },
        requirements: {
          ar: ["بدء من values + 2", "شرط توقف آمن"],
          en: ["Start at values + 2", "Safe stop condition"],
        },
        hint: {
          ar: "قارن q >= values قبل الطباعة والإنقاص.",
          en: "Compare q >= values before printing and decrementing.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint main(void) {\n    int values[3] = {1, 2, 3};\n    for (int *q = values + 2; q >= values; q--) {\n        printf("%d ", *q);\n    }\n    printf("\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "المؤشر يزور العناصر 3 ثم 2 ثم 1 ويتوقف قبل تجاوز البداية فكًا.",
            en: "The pointer visits 3, then 2, then 1, stopping before dereferencing past the start.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اسم المصفوفة عنوان أول عنصر، وp+1 يقفز بحجم النوع.",
      "values[i] هي *(values + i) حرفيًا.",
      "ما بعد الأخير حد مقارنة لا يُفك.",
      "المصفوفة تسافر بعنوانها فقط؛ العدد معامل إلزامي وconst للقراءة.",
    ],
    takeawaysEn: [
      "An array name is its first element's address, and p+1 jumps by the type size.",
      "values[i] is literally *(values + i).",
      "One-past-the-end is a comparison bound, never dereferenced.",
      "An array travels by address only; count is mandatory, const for reading.",
    ],
    glossary: [
      {
        term: "Decay",
        termAr: "تحول المصفوفة",
        definition: {
          ar: "تحول اسم المصفوفة لعنوان أول عنصر في معظم السياقات.",
          en: "An array name converting to its first element's address in most contexts.",
        },
      },
      {
        term: "Pointer arithmetic",
        termAr: "حساب المؤشرات",
        definition: {
          ar: "جمع وطرح على المؤشرات بمقياس حجم النوع.",
          en: "Adding and subtracting pointers scaled by the type size.",
        },
      },
      {
        term: "One-past-the-end",
        termAr: "ما بعد الأخير",
        definition: {
          ar: "عنوان بعد آخر عنصر بواحد، للمقارنة فقط.",
          en: "The address one past the last element, for comparison only.",
        },
      },
      {
        term: "const pointer parameter",
        termAr: "معامل مؤشر ثابت",
        definition: {
          ar: "وعد بعدم تعديل ما يشير إليه المؤشر.",
          en: "A promise not to modify what the pointer points at.",
        },
      },
    ],
    code: '#include <stdio.h>\n\nint main(void) {\n    int values[4] = {10, 20, 30, 40};\n    int *p = values;\n    printf("*p = %d\\n", *p);\n    printf("*(p + 1) = %d\\n", *(p + 1));\n    printf("p[2] = %d\\n", p[2]);\n    for (int *q = values; q < values + 4; q++) {\n        printf("%d ", *q);\n    }\n    printf("\\n");\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "p مؤشر int إلى مصفوفة؛ p + 1 يتقدم كم بايتًا غالبًا؟",
        questionEn:
          "p is an int pointer into an array; p + 1 advances how many bytes typically?",
        optionsAr: ["4، بحجم int", "1", "8 دائمًا", "حجم المصفوفة"],
        optionsEn: ["4, the size of int", "1", "Always 8", "The array size"],
        answer: 0,
        explanationAr: "حساب المؤشرات مقيّس بحجم النوع.",
        explanationEn: "Pointer arithmetic is scaled by the type size.",
      },
      {
        questionAr: "values[2] مكافئة لأي تعبير؟",
        questionEn: "values[2] equals which expression?",
        optionsAr: ["*values + 2", "*(values + 2)", "values + 2", "&values[2]"],
        optionsEn: ["*values + 2", "*(values + 2)", "values + 2", "&values[2]"],
        answer: 1,
        explanationAr: "الفهرس إزاحة ثم فك إشارة.",
        explanationEn: "Index is offset then dereference.",
      },
      {
        questionAr: "لماذا تمرر العدد مع المصفوفة لدالة؟",
        questionEn: "Why pass the count with an array to a function?",
        optionsAr: [
          "للسرعة",
          "printf تتطلبه",
          "الحجم يضيع عند تمرير العنوان فقط",
          "المترجم يفرضه دائمًا",
        ],
        optionsEn: [
          "For speed",
          "printf requires it",
          "The size is lost when only the address is passed",
          "The compiler always enforces it",
        ],
        answer: 2,
        explanationAr: "الدالة تستلم مؤشرًا لا مصفوفة كاملة الحجم.",
        explanationEn: "The function receives a pointer, not a sized array.",
      },
      {
        questionAr: "*(values + count) ماذا يفعل؟",
        questionEn: "*(values + count) does what?",
        optionsAr: [
          "يرجع آخر عنصر",
          "يرجع صفرًا",
          "خطأ تجميع دائمًا",
          "سلوك غير معرّف: فك ما بعد الأخير",
        ],
        optionsEn: [
          "Returns the last element",
          "Returns zero",
          "Always a compile error",
          "Undefined behavior: dereferencing one-past-the-end",
        ],
        answer: 3,
        explanationAr: "ما بعد الأخير للمقارنة فقط.",
        explanationEn: "One-past-the-end is for comparison only.",
      },
    ],
  },
  {
    slug: "c-pointer-to-pointer-function-pointers",
    titleAr: "مؤشر لمؤشر ومؤشرات الدوال وqsort",
    titleEn: "Pointer to pointer, function pointers, and qsort",
    summaryAr:
      "مستوى ثانٍ من الإشارة: مؤشر لمؤشر لتعديل مؤشر المستدعي ومصفوفات النصوص، ومؤشرات دوال لاختيار سلوك وقت التشغيل، وqsort بمقارن من صنعك كما في المكتبة القياسية.",
    summaryEn:
      "A second level of indirection: pointer to pointer for modifying a caller's pointer and arrays of strings; function pointers for choosing behavior at runtime; and qsort with your own comparator, as in the standard library.",
    duration: "85 دقيقة",
    source: "https://en.cppreference.com/w/c/algorithm/qsort",
    prerequisitesAr: ["حساب المؤشرات والمصفوفات والسلاسل."],
    prerequisitesEn: ["Pointer arithmetic, arrays, and strings."],
    objectivesAr: [
      "قراءة وكتابة مؤشر لمؤشر int ** وفك إشارته مرتين.",
      "فهم مصفوفة مؤشرات نصوص const char *names[] واستخدامها.",
      "إعلان مؤشر دالة وتعيينه واستدعاؤه وتبديله وقت التشغيل.",
      "كتابة مقارن qsort صحيح الإشارة دون فيض طرح.",
      "معرفة متى تحتاج مستوى إشارة إضافيًا ومتى يكون تعقيدًا زائدًا.",
    ],
    objectivesEn: [
      "Read and write a pointer to pointer int ** and dereference it twice.",
      "Understand an array of string pointers const char *names[] and use it.",
      "Declare a function pointer, assign it, call it, and swap it at runtime.",
      "Write a qsort comparator with correct sign and no subtraction overflow.",
      "Know when you need another indirection level and when it is excess complexity.",
    ],
    explanationAr: [
      "المؤشر متغير له عنوان أيضًا، فيمكن لمؤشر آخر أن يشير إليه: `int **pp = &p;` و`**pp` تفك مرتين لتصل إلى x. تحتاجه حين تريد دالة أن تعدّل مؤشر المستدعي نفسه لا ما يشير إليه، كدالة تخصص ذاكرة وتضع العنوان في مؤشرك. ومصفوفة النصوص `const char *names[3]` مصفوفة مؤشرات كل منها يشير لنص حرفي؛ تمريرها لدالة يعطي مؤشرًا لمؤشر عمليًا.",
      "مؤشر الدالة (Function Pointer) يخزن عنوان دالة فيُستدعى كدالة ويُبدَّل وقت التشغيل: `int (*operation)(int, int) = add;` الأقواس حول *operation ضرورية وإلا صار إعلان دالة ترجع مؤشرًا. بهذا تختار سلوكًا ببيانات: جداول عمليات، معالجات أحداث، ومقارنات فرز مخصصة.",
      "qsort من المكتبة القياسية تفرز أي عناصر إن أعطيتها مقارنًا: دالة تستقبل مؤشرين void* لعنصرين وترجع سالبًا إن كان الأول أصغر وصفرًا عند التساوي وموجبًا إن كان أكبر. لا تطرح القيم مباشرة `return left - right;` فقد يفيض الطرح مع قيم قصوى فيقلب الإشارة؛ الصيغة الآمنة `(left > right) - (left < right)`.",
    ],
    explanationEn: [
      "A pointer is a variable with an address too, so another pointer can point at it: `int **pp = &p;` and `**pp` dereferences twice to reach x. You need it when a function must modify the caller's pointer itself, not what it points at, such as a function allocating memory and storing the address in your pointer. An array of strings `const char *names[3]` is an array of pointers each pointing at a literal; passing it to a function effectively gives a pointer to pointer.",
      "A function pointer stores a function's address, is called like a function, and can be swapped at runtime: `int (*operation)(int, int) = add;` The parentheses around *operation are essential, otherwise it declares a function returning a pointer. With it you choose behavior by data: operation tables, event handlers, custom sort comparators.",
      "The standard library's qsort sorts any elements if you give it a comparator: a function receiving two void* element pointers and returning negative if the first is smaller, zero if equal, positive if larger. Do not subtract values directly `return left - right;` because subtraction can overflow with extreme values and flip the sign; the safe form is `(left > right) - (left < right)`.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: أسماء ومؤشر لمؤشر",
          en: "Start here: names and pointer to pointer",
        },
        paragraphs: {
          ar: [
            "مصفوفة مؤشرات نصوص تُطبع بحلقة، ثم مؤشر لمؤشر يقرأ x ويغيّرها بفك إشارة مزدوج.",
          ],
          en: [
            "An array of string pointers printed in a loop, then a pointer to pointer reading and changing x by double dereference.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    const char *names[3] = {"Sara", "Omar", "Lina"};\n    for (int i = 0; i < 3; i++) {\n        printf("%s\\n", names[i]);\n    }\n    int x = 5;\n    int *p = &x;\n    int **pp = &p;\n    printf("x via **pp = %d\\n", **pp);\n    **pp = 9;\n    printf("x now = %d\\n", x);\n    (void)names;\n    return 0;\n}\n',
          expectedOutput: "Sara\nOmar\nLina\nx via **pp = 5\nx now = 9",
          explanation: {
            ar: "(1) `const char *names[3]` ثلاثة مؤشرات لنصوص ثابتة. (2) names[i] مؤشر النص الحالي و%s تطبع ما يشير إليه. (3) `int **pp = &p;` pp يحمل عنوان p الذي يحمل عنوان x. (4) `**pp` فك أول يصل p وفك ثانٍ يصل x. (5) الكتابة عبر **pp تغيّر x إلى 9.",
            en: "(1) `const char *names[3]` three pointers to fixed strings. (2) names[i] is the current string pointer and %s prints what it points at. (3) `int **pp = &p;` pp holds p's address, which holds x's address. (4) `**pp` first dereference reaches p, second reaches x. (5) Writing through **pp changes x to 9.",
          },
        },
      },
      {
        title: {
          ar: "qsort ومؤشر دالة يتبدل",
          en: "qsort and a swapping function pointer",
        },
        paragraphs: {
          ar: [
            "فرز أعداد بمقارن آمن الإشارة، ثم مؤشر دالة يشير إلى add ثم إلى multiply فيتغير السلوك دون تغيير الاستدعاء.",
          ],
          en: [
            "Sorting numbers with a sign-safe comparator, then a function pointer pointing to add then multiply, changing behavior without changing the call.",
          ],
        },
        code: {
          language: "c",
          snippet:
            '#include <stdio.h>\n#include <stdlib.h>\n\nint compare_ints(const void *a, const void *b) {\n    int left = *(const int *)a;\n    int right = *(const int *)b;\n    return (left > right) - (left < right);\n}\n\nint add(int a, int b) { return a + b; }\nint multiply(int a, int b) { return a * b; }\n\nint main(void) {\n    int values[] = {5, 2, 9, 1, 7};\n    qsort(values, 5, sizeof(int), compare_ints);\n    for (int i = 0; i < 5; i++) printf("%d ", values[i]);\n    printf("\\n");\n    int (*operation)(int, int) = add;\n    printf("add: %d\\n", operation(3, 4));\n    operation = multiply;\n    printf("multiply: %d\\n", operation(3, 4));\n    return 0;\n}\n',
          expectedOutput: "1 2 5 7 9 \nadd: 7\nmultiply: 12",
          explanation: {
            ar: "(1) المقارن يستقبل const void* فيحوّله إلى const int* ثم يفك إشارته. (2) `(left > right) - (left < right)` يعطي 1 أو 0 أو -1 دون فيض. (3) `qsort(values, 5, sizeof(int), compare_ints)` تمرر اسم المقارن كمؤشر دالة. (4) `int (*operation)(int, int)` مؤشر دالة؛ تعيينه add ثم multiply يبدّل السلوك والاستدعاء نفسه operation(3, 4).",
            en: "(1) The comparator receives const void* and casts to const int* then dereferences. (2) `(left > right) - (left < right)` yields 1, 0, or -1 without overflow. (3) `qsort(values, 5, sizeof(int), compare_ints)` passes the comparator's name as a function pointer. (4) `int (*operation)(int, int)` is a function pointer; assigning add then multiply swaps behavior while the call operation(3, 4) stays the same.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "طرح في مقارن qsort",
          en: "Subtraction in a qsort comparator",
        },
        body: {
          ar: "return a - b يفيض مع قيم قصوى فيقلب الترتيب. استخدم صيغة المقارنتين الآمنة.",
          en: "return a - b overflows with extreme values and flips order. Use the safe two-comparison form.",
        },
      },
      {
        kind: "note",
        title: {
          ar: "أقواس مؤشر الدالة",
          en: "Function pointer parentheses",
        },
        body: {
          ar: "int *f(int) دالة ترجع مؤشرًا، وint (*f)(int) مؤشر لدالة. الأقواس تغيّر المعنى كليًا.",
          en: "int *f(int) is a function returning a pointer; int (*f)(int) is a pointer to a function. Parentheses change the meaning entirely.",
        },
      },
      {
        kind: "tip",
        title: {
          ar: "لا مستوى إشارة بلا حاجة",
          en: "No indirection level without need",
        },
        body: {
          ar: "كل نجمة إضافية تعقيد. أضف مستوى فقط حين تحتاج تعديل مؤشر المستدعي أو بنية مؤشرات حقيقية.",
          en: "Each extra star is complexity. Add a level only when you must modify a caller's pointer or have a real pointer structure.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فرز تنازلي",
          en: "Descending sort",
        },
        prompt: {
          ar: "عدّل مقارن الدرس ليفرز تنازليًا واختبره على المصفوفة نفسها.",
          en: "Modify the lesson comparator to sort descending and test it on the same array.",
        },
        requirements: {
          ar: ["عكس إشارة المقارن بأمان", "طباعة الناتج"],
          en: ["Safely reverse the comparator sign", "Print the result"],
        },
        hint: {
          ar: "بدّل left وright في صيغة المقارنة.",
          en: "Swap left and right in the comparison form.",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n#include <stdlib.h>\n\nint compare_desc(const void *a, const void *b) {\n    int left = *(const int *)a;\n    int right = *(const int *)b;\n    return (left < right) - (left > right);\n}\n\nint main(void) {\n    int values[] = {5, 2, 9, 1, 7};\n    qsort(values, 5, sizeof(int), compare_desc);\n    for (int i = 0; i < 5; i++) printf("%d ", values[i]);\n    printf("\\n");\n    return 0;\n}\n',
          explanation: {
            ar: "عكس المقارنة يعكس الترتيب كله بأمان.",
            en: "Reversing the comparison reverses the whole order safely.",
          },
        },
      },
      {
        title: {
          ar: "جدول عمليات",
          en: "Operation table",
        },
        prompt: {
          ar: "عرّف مؤشري دالة للجمع والطرح ومررهما لحلقة تطبع نتيجتيهما على 10 و3.",
          en: "Define function pointers for add and subtract and loop over them printing results on 10 and 3.",
        },
        requirements: {
          ar: ["مصفوفة مؤشرات دوال", "حلقة استدعاء"],
          en: ["Array of function pointers", "Call loop"],
        },
        hint: {
          ar: "int (*ops[2])(int, int) = {add, subtract};",
          en: "int (*ops[2])(int, int) = {add, subtract};",
        },
        solution: {
          language: "c",
          code: '#include <stdio.h>\n\nint add(int a, int b) { return a + b; }\nint subtract(int a, int b) { return a - b; }\n\nint main(void) {\n    int (*ops[2])(int, int) = {add, subtract};\n    for (int i = 0; i < 2; i++) {\n        printf("%d\\n", ops[i](10, 3));\n    }\n    return 0;\n}\n',
          explanation: {
            ar: "مصفوفة مؤشرات دوال تجعل السلوك بيانات قابلة للمرور.",
            en: "An array of function pointers makes behavior data you can iterate.",
          },
        },
      },
    ],
    takeawaysAr: [
      "int ** مؤشر لمؤشر؛ ** تفك مرتين لتصل للقيمة.",
      "مصفوفة النصوص مصفوفة مؤشرات const char *.",
      "مؤشر الدالة يبدّل السلوك وقت التشغيل، والأقواس حاسمة.",
      "مقارن qsort آمن الإشارة بلا طرح قيم.",
    ],
    takeawaysEn: [
      "int ** is a pointer to pointer; ** dereferences twice to the value.",
      "An array of strings is an array of const char * pointers.",
      "A function pointer swaps behavior at runtime; parentheses are decisive.",
      "A qsort comparator is sign-safe without subtracting values.",
    ],
    glossary: [
      {
        term: "Pointer to pointer",
        termAr: "مؤشر لمؤشر",
        definition: {
          ar: "مؤشر يخزن عنوان مؤشر آخر.",
          en: "A pointer storing another pointer's address.",
        },
      },
      {
        term: "Function pointer",
        termAr: "مؤشر الدالة",
        definition: {
          ar: "متغير يخزن عنوان دالة ويُستدعى كدالة.",
          en: "A variable storing a function's address, called like a function.",
        },
      },
      {
        term: "Comparator",
        termAr: "المقارن",
        definition: {
          ar: "دالة تخبر qsort أي عنصرين أصغر.",
          en: "A function telling qsort which of two elements is smaller.",
        },
      },
      {
        term: "void pointer",
        termAr: "المؤشر العام",
        definition: {
          ar: "مؤشر void* يشير لأي نوع ويُحوَّل قبل الفك.",
          en: "A void* pointer to any type, cast before dereferencing.",
        },
      },
    ],
    code: '#include <stdio.h>\n#include <stdlib.h>\n\nint main(void) {\n    const char *names[3] = {"Sara", "Omar", "Lina"};\n    for (int i = 0; i < 3; i++) {\n        printf("%s\\n", names[i]);\n    }\n    int x = 5;\n    int *p = &x;\n    int **pp = &p;\n    printf("x via **pp = %d\\n", **pp);\n    **pp = 9;\n    printf("x now = %d\\n", x);\n    (void)names;\n    return 0;\n}\n',
    playgroundMode: "readonly",
    quiz: [
      {
        questionAr: "**pp مع pp=&p وp=&x تعطي؟",
        questionEn: "**pp with pp=&p and p=&x gives?",
        optionsAr: ["قيمة x", "عنوان x", "عنوان p", "خطأ دائمًا"],
        optionsEn: [
          "x's value",
          "x's address",
          "p's address",
          "Always an error",
        ],
        answer: 0,
        explanationAr: "فك أول يصل p وثانٍ يصل x.",
        explanationEn: "First dereference reaches p, second reaches x.",
      },
      {
        questionAr: "متى تحتاج int ** في معامل دالة؟",
        questionEn: "When do you need int ** as a function parameter?",
        optionsAr: [
          "حين تقرأ قيمة فقط",
          "حين تعدّل الدالة مؤشر المستدعي نفسه",
          "دائمًا مع المصفوفات",
          "للطباعة",
        ],
        optionsEn: [
          "When only reading a value",
          "When the function modifies the caller's pointer itself",
          "Always with arrays",
          "For printing",
        ],
        answer: 1,
        explanationAr: "تعديل المؤشر يحتاج عنوانه.",
        explanationEn: "Modifying a pointer needs its address.",
      },
      {
        questionAr: "int (*f)(int) تعني؟",
        questionEn: "int (*f)(int) means?",
        optionsAr: [
          "دالة ترجع مؤشرًا",
          "مصفوفة مؤشرات",
          "مؤشر لدالة تأخذ int وترجع int",
          "متغير int عادي",
        ],
        optionsEn: [
          "A function returning a pointer",
          "An array of pointers",
          "A pointer to a function taking int and returning int",
          "A plain int variable",
        ],
        answer: 2,
        explanationAr: "الأقواس تجعل النجمة للمؤشر لا للإرجاع.",
        explanationEn:
          "Parentheses make the star belong to the pointer, not the return.",
      },
      {
        questionAr: "لماذا لا return left - right في المقارن؟",
        questionEn: "Why not return left - right in the comparator?",
        optionsAr: [
          "أبطأ دائمًا",
          "qsort تمنعه نحوًا",
          "يرجع double",
          "الطرح قد يفيض فيقلب الإشارة",
        ],
        optionsEn: [
          "Always slower",
          "qsort forbids it syntactically",
          "It returns double",
          "Subtraction can overflow and flip the sign",
        ],
        answer: 3,
        explanationAr: "القيم القصوى تكسر الطرح؛ صيغة المقارنتين آمنة.",
        explanationEn:
          "Extreme values break subtraction; the two-comparison form is safe.",
      },
    ],
  },
];
