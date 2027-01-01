import type { LessonExercise } from "@/data/course-types";

/**
 * تمارين تدرّجية بثلاثة مستويات (predict / fix / build) لدروس
 * تأسيسية مختارة، على نمط سجلّ التفاعلي: مفتاح course/lesson
 * دون تعديل ملفات الدروس نفسها. تُعرض قبل تمارين الدرس الأصلية،
 * فتبقى البيانات القديمة كما هي (backward-compatible).
 * التغطية الحالية: 10 دروس في 5 كورسات × 3 تمارين = 30 تمرينًا
 * (python وsql وgit-github وnodejs وreact، درسان لكل كورس).
 */

type ExerciseInput = {
  kind: "predict" | "fix" | "build";
  title: [string, string];
  prompt: [string, string];
  lang: string;
  code: string;
  hints: [[string, string], [string, string]];
  solution: string;
  explanation: [string, string];
  checklist?: [string[], string[]];
};

function ex(input: ExerciseInput): LessonExercise {
  return {
    kind: input.kind,
    title: { ar: input.title[0], en: input.title[1] },
    prompt: { ar: input.prompt[0], en: input.prompt[1] },
    code: { language: input.lang, snippet: input.code },
    hints: input.hints.map(([ar, en]) => ({ ar, en })),
    solution: {
      language: input.lang,
      code: input.solution,
      explanation: { ar: input.explanation[0], en: input.explanation[1] },
    },
    checklist: input.checklist
      ? { ar: input.checklist[0], en: input.checklist[1] }
      : undefined,
  };
}

export const wave2Exercises: Record<string, LessonExercise[]> = {
  "python/python-types-and-operators": [
    ex({
      kind: "predict",
      title: ["توقّع: القسمة والنوع", "Predict: division and type"],
      prompt: [
        "قبل التشغيل: ماذا سيطبع كل سطر؟ ولماذا يختلف نوع النتيجة بين السطرين؟ جرّب بعدها في مختبر التجربة أعلاه.",
        "Before running: what does each line print, and why do the result types differ? Then try it in the playground above.",
      ],
      lang: "python",
      code: "print(7 / 2)\nprint(7 // 2)\nprint(type(7 / 2))",
      hints: [
        [
          "تذكّر: / قسمة عادية، و// قسمة أرضية (floor division) تُسقط الكسر.",
          "Recall: / is true division; // is floor division, dropping the fraction.",
        ],
        [
          "النوع float يعني عددًا عشريًا، وint يعني عددًا صحيحًا.",
          "float means a decimal number; int means a whole number.",
        ],
      ],
      solution:
        "# 7 / 2 = 3.5 (قسمة عادية تعطي float دائمًا)\nprint(7 / 2)\n# 7 // 2 = 3 (قسمة أرضية: أكبر عدد صحيح لا يتجاوز النتيجة)\nprint(7 // 2)\nprint(type(7 / 2))  # <class 'float'>",
      explanation: [
        "المخرج: 3.5 ثم 3 ثم <class 'float'>. القسمة العادية / تعطي float حتى لو كانت النتيجة صحيحة، بينما // تعطي int عند قسمة عددين صحيحين.",
        "Output: 3.5, then 3, then <class 'float'>. True division / always yields float, while // yields int for two ints.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: جمع نص وعدد", "Fix: adding text and a number"],
      prompt: [
        "هذا الكود يرمي TypeError. ما السبب؟ أصلحه بسطر واحد حتى يطبع: العمر: 20",
        "This code raises TypeError. Why? Fix it in one line so it prints the age line.",
      ],
      lang: "python",
      code: 'age = 20\nprint("العمر: " + age)',
      hints: [
        [
          "علامة + بين نصين تدمجهما، لكن age عدد لا نص.",
          "+ joins two strings, but age is a number, not a string.",
        ],
        [
          "حوّل العدد إلى نص بـ str()، أو استخدم f-string.",
          "Convert with str(), or use an f-string.",
        ],
      ],
      solution:
        '# f-string يحوّل القيمة إلى نص تلقائيًا داخل {} \nage = 20\nprint(f"العمر: {age}")',
      explanation: [
        "Python لا يحوّل الأنواع تلقائيًا عند الجمع: نص + عدد خطأ مقصود حتى لا تختبئ الأخطاء. f-string هي الطريقة الأوضح للطباعة المختلطة.",
        "Python never converts types implicitly on +: string + int is a deliberate error. An f-string is the clearest way to print mixed values.",
      ],
    }),
    ex({
      kind: "build",
      title: ["ابنِ: حاسبة خصم صغيرة", "Build: a small discount calculator"],
      prompt: [
        "اكتب برنامجًا: سعر أصلي 200، وخصم 15%، يطبع السعر بعد الخصم ومبلغ التوفير، كلًّا في سطر بصيغة واضحة.",
        "Write a program: original price 200, 15% discount; print the final price and the saved amount, one clear line each.",
      ],
      lang: "python",
      code: "price = 200\ndiscount_rate = 0.15\n# أكمل هنا",
      hints: [
        [
          "مبلغ الخصم = السعر × النسبة، والسعر النهائي = السعر − مبلغ الخصم.",
          "Saved = price × rate; final = price − saved.",
        ],
        [
          "هيكل جزئي: saved = price * discount_rate ثم final = price - saved ثم اطبع بـ f-string.",
          "Skeleton: saved = price * discount_rate, final = price - saved, print with f-strings.",
        ],
      ],
      solution:
        'price = 200\ndiscount_rate = 0.15\nsaved = price * discount_rate  # مبلغ التوفير\nfinal = price - saved          # السعر بعد الخصم\nprint(f"التوفير: {saved}")\nprint(f"السعر النهائي: {final}")',
      explanation: [
        "المخرج: التوفير: 30.0 ثم السعر النهائي: 170.0. النتيجة float لأن النسبة عشرية، وهذا طبيعي في حسابات النسب.",
        "Output: saved 30.0, final 170.0. Results are float because the rate is decimal — normal for percentage math.",
      ],
      checklist: [
        [
          "عرّفت السعر والنسبة في متغيرين واضحي الاسم",
          "حسبت مبلغ التوفير والسعر النهائي منفصلين",
          "طبعت النتيجتين بصيغة مقروءة (f-string)",
          "شغّلت الكود في المختبر وتحققت من 30.0 و170.0",
        ],
        [
          "Named variables for price and rate",
          "Computed saved and final separately",
          "Printed both readably (f-string)",
          "Ran it in the playground and verified 30.0 and 170.0",
        ],
      ],
    }),
  ],
  "python/python-lists-tuples": [
    ex({
      kind: "predict",
      title: [
        "توقّع: قائمة تُشارَك لا تُنسَخ",
        "Predict: a list is shared, not copied",
      ],
      prompt: [
        "ماذا سيطبع print؟ كثيرون يتوقعون [1, 2] و[1, 2, 3] — هل هذا صحيح؟ ولماذا؟",
        "What does print show? Many expect [1, 2] and [1, 2, 3] — is that right, and why?",
      ],
      lang: "python",
      code: "a = [1, 2]\nb = a\nb.append(3)\nprint(a, b)",
      hints: [
        [
          "المتغير في Python اسم يشير إلى كائن (object)، لا صندوق يحمل نسخة.",
          "A Python variable is a name pointing at an object, not a box holding a copy.",
        ],
        [
          "b = a يجعل الاسمين يشيران إلى القائمة نفسها.",
          "b = a makes both names point at the same list.",
        ],
      ],
      solution:
        "# b = a لا ينسخ القائمة؛ الاسمـان يشيران للكائن نفسه\na = [1, 2]\nb = a\nb.append(3)\nprint(a, b)  # [1, 2, 3] [1, 2, 3]",
      explanation: [
        "المخرج [1, 2, 3] مرتين: append عدّلت القائمة الوحيدة التي يشير إليها الاسمان. للنسخ الحقيقي استخدم a.copy() أو a[:].",
        "Output is [1, 2, 3] twice: append mutated the single list both names point to. For a real copy use a.copy() or a[:].",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: فهرس خارج القائمة", "Fix: index out of range"],
      prompt: [
        "الكود يرمي IndexError. ما آخر فهرس صالح؟ أصلحه ليطبع آخر عنصر دون كتابة رقمه يدويًا.",
        "This raises IndexError. What is the last valid index? Fix it to print the last item without hard-coding its number.",
      ],
      lang: "python",
      code: 'lessons = ["HTML", "CSS", "Python"]\nprint(lessons[3])',
      hints: [
        [
          "الفهارس تبدأ من 0، فآخر فهرس = الطول − 1.",
          "Indexes start at 0, so the last index is length − 1.",
        ],
        [
          "الفهرس السالب -1 يعني آخر عنصر دائمًا.",
          "Index -1 always means the last item.",
        ],
      ],
      solution:
        'lessons = ["HTML", "CSS", "Python"]\nprint(lessons[-1])  # آخر عنصر مهما تغيّر طول القائمة',
      explanation: [
        "طول القائمة 3 وفهارسها 0 و1 و2. lessons[-1] يطبع Python ويبقى صحيحًا لو أضفت عناصر لاحقًا.",
        "Length is 3, indexes 0, 1, 2. lessons[-1] prints Python and stays correct if items are added later.",
      ],
    }),
    ex({
      kind: "build",
      title: ["ابنِ: مجموع ومتوسط الدرجات", "Build: sum and average of scores"],
      prompt: [
        "عندك درجات [80, 95, 70, 100]. اطبع المجموع والمتوسط وأعلى درجة، باستخدام دوال Python الجاهزة.",
        "Given scores [80, 95, 70, 100], print the sum, average, and highest score using built-in functions.",
      ],
      lang: "python",
      code: "scores = [80, 95, 70, 100]\n# أكمل هنا",
      hints: [
        ["الدوال الجاهزة: sum وlen وmax.", "Built-ins: sum, len, max."],
        [
          "المتوسط = sum(scores) / len(scores).",
          "Average = sum(scores) / len(scores).",
        ],
      ],
      solution:
        'scores = [80, 95, 70, 100]\ntotal = sum(scores)              # المجموع\naverage = total / len(scores)    # المتوسط\nprint(f"المجموع: {total}")\nprint(f"المتوسط: {average}")\nprint(f"الأعلى: {max(scores)}")',
      explanation: [
        "المخرج: المجموع 345، المتوسط 86.25، الأعلى 100. استخدام len بدل كتابة 4 يجعل الكود صحيحًا لأي عدد درجات.",
        "Output: total 345, average 86.25, max 100. Using len instead of hard-coding 4 keeps it correct for any count.",
      ],
      checklist: [
        [
          "استخدمت sum وlen وmax بدل الحساب اليدوي",
          "المتوسط قسمة عادية / لا قسمة أرضية",
          "تحققت من المخرج في المختبر",
        ],
        [
          "Used sum, len, max instead of manual math",
          "Average uses true division /",
          "Verified the output in the playground",
        ],
      ],
    }),
  ],
  "sql/select-where-filtering": [
    ex({
      kind: "predict",
      title: ["توقّع: كم صفًا يعود؟", "Predict: how many rows return?"],
      prompt: [
        "في القاعدة التعليمية الجاهزة بالمختبر: منتجات بأسعار 39 و45 و89 و25 و27.5. كم صفًا يعيد هذا الاستعلام؟ وما أسماؤها؟ توقّع ثم شغّل.",
        "In the playground teaching database, products cost 39, 45, 89, 25, 27.5. How many rows return, and which names? Predict, then run.",
      ],
      lang: "sql",
      code: "SELECT name, price FROM products WHERE price > 40;",
      hints: [
        [
          "قارن كل سعر بـ 40 واحدًا واحدًا.",
          "Compare each price to 40 one by one.",
        ],
        [
          "الأسعار الأكبر من 40 هي 45 و89 فقط.",
          "Only 45 and 89 are greater than 40.",
        ],
      ],
      solution:
        "-- صفّان فقط: SQL Book بسعر 45 وMechanical Keyboard بسعر 89\nSELECT name, price FROM products WHERE price > 40;",
      explanation: [
        "يعود صفّان: SQL Book (45) وMechanical Keyboard (89). WHERE تُبقي الصفوف التي شرطها صحيح فقط وتستبعد الباقي قبل عرض الأعمدة.",
        "Two rows return: SQL Book (45) and Mechanical Keyboard (89). WHERE keeps only rows whose condition is true.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: مقارنة نص بلا علامات", "Fix: unquoted text comparison"],
      prompt: [
        "الاستعلام يفشل. لماذا؟ أصلحه ليعيد عملاء القاهرة فقط.",
        "This query fails. Why? Fix it to return only Cairo customers.",
      ],
      lang: "sql",
      code: "SELECT name FROM customers WHERE city = Cairo;",
      hints: [
        [
          "Cairo بلا علامات تُقرأ اسم عمود، لا قيمة نصية.",
          "Unquoted Cairo is read as a column name, not a text value.",
        ],
        [
          "القيم النصية في SQL بين علامتي اقتباس مفردتين.",
          "Text values in SQL use single quotes.",
        ],
      ],
      solution:
        "-- النصوص بين '...' دائمًا\nSELECT name FROM customers WHERE city = 'Cairo';",
      explanation: [
        "يعيد Sara Ahmed وLina Haddad. بلا اقتباس يبحث المحرك عن عمود اسمه Cairo فلا يجده. لاحظ: علامة مفردة ' للنصوص، لا مزدوجة.",
        "Returns Sara Ahmed and Lina Haddad. Without quotes the engine looks for a column named Cairo. Note single quotes for text.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: منتجات رخيصة ومتوفرة",
        "Build: cheap and in-stock products",
      ],
      prompt: [
        "اكتب استعلامًا يعيد اسم وسعر المنتجات التي سعرها أقل من 40 ومخزونها أكبر من 10، مرتبة من الأرخص.",
        "Write a query returning name and price of products under 40 with stock over 10, cheapest first.",
      ],
      lang: "sql",
      code: "-- اكتب استعلامك هنا\nSELECT ...",
      hints: [
        [
          "شرطان معًا يعني AND، والترتيب ORDER BY.",
          "Two conditions together means AND; ordering is ORDER BY.",
        ],
        [
          "هيكل: SELECT name, price FROM products WHERE ... AND ... ORDER BY price;",
          "Skeleton: SELECT name, price FROM products WHERE ... AND ... ORDER BY price;",
        ],
      ],
      solution:
        "-- شرطان بـ AND وترتيب تصاعدي بالسعر\nSELECT name, price FROM products\nWHERE price < 40 AND stock > 10\nORDER BY price;",
      explanation: [
        "يعيد Desk Lamp (27.5) ثم Python Book (39). Mouse سعره 25 لكن مخزونه 5 فيُستبعد بشرط المخزون — AND تتطلب تحقق الشرطين معًا.",
        "Returns Desk Lamp (27.5) then Python Book (39). Mouse costs 25 but stock is 5, so AND excludes it — both conditions must hold.",
      ],
      checklist: [
        [
          "اخترت عمودي name وprice فقط",
          "جمعت الشرطين بـ AND لا OR",
          "رتّبت بـ ORDER BY price",
          "شغّلت الاستعلام في المختبر وقارنت النتيجة",
        ],
        [
          "Selected only name and price",
          "Combined conditions with AND, not OR",
          "Ordered by price",
          "Ran it in the playground and compared",
        ],
      ],
    }),
  ],
  "sql/joins-inner-left": [
    ex({
      kind: "predict",
      title: [
        "توقّع: من يختفي في INNER JOIN؟",
        "Predict: who disappears in INNER JOIN?",
      ],
      prompt: [
        "العملاء 4، والطلبات لعميلين فقط (Sara وOmar). كم صفًا يعيد هذا الربط؟ ومن لا يظهر؟",
        "There are 4 customers but orders belong to only Sara and Omar. How many rows return, and who is missing?",
      ],
      lang: "sql",
      code: "SELECT c.name, o.id FROM customers c\nJOIN orders o ON o.customer_id = c.id;",
      hints: [
        [
          "INNER JOIN يُبقي الصفوف ذات التطابق في الطرفين فقط.",
          "INNER JOIN keeps only rows matching on both sides.",
        ],
        [
          "Sara لها طلبان وOmar طلب واحد؛ Lina وYusuf بلا طلبات.",
          "Sara has two orders, Omar one; Lina and Yusuf have none.",
        ],
      ],
      solution:
        "-- 3 صفوف: Sara مرتين وOmar مرة؛ Lina وYusuf يختفيان\nSELECT c.name, o.id FROM customers c\nJOIN orders o ON o.customer_id = c.id;",
      explanation: [
        "يعيد 3 صفوف. العميل بلا طلبات لا تطابق له فيختفي من INNER JOIN — وهذا أهم فرق عن LEFT JOIN الذي يُبقيه بقيم NULL.",
        "Three rows return. A customer with no orders has no match and vanishes from INNER JOIN — the key difference from LEFT JOIN, which keeps them with NULLs.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: ربط بلا شرط ON", "Fix: join without ON"],
      prompt: [
        "الاستعلام يعيد صفوفًا أكثر بكثير مما يجب (حاصل ضرب ديكارتي Cartesian product). ما الناقص؟",
        "This returns far too many rows (a Cartesian product). What is missing?",
      ],
      lang: "sql",
      code: "SELECT c.name, o.id FROM customers c JOIN orders o;",
      hints: [
        [
          "بلا شرط ربط يقترن كل عميل بكل طلب: 4 × 3 = 12 صفًا.",
          "Without a join condition every customer pairs with every order: 4 × 3 = 12 rows.",
        ],
        [
          "الشرط يربط orders.customer_id بـ customers.id.",
          "The condition links orders.customer_id to customers.id.",
        ],
      ],
      solution:
        "-- شرط ON يقول أي طلب يخص أي عميل\nSELECT c.name, o.id FROM customers c\nJOIN orders o ON o.customer_id = c.id;",
      explanation: [
        "بشرط ON يعود 3 صفوف صحيحة بدل 12 صفًا عشوائي الاقتران. كل JOIN يحتاج شرط ربط صريحًا إلا إن قصدت الحاصل الديكارتي فعلًا.",
        "With ON, 3 correct rows return instead of 12 random pairings. Every JOIN needs an explicit condition unless you truly want the Cartesian product.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: كل العملاء وطلباتهم إن وُجدت",
        "Build: all customers and their orders if any",
      ],
      prompt: [
        "اكتب استعلامًا يعرض كل العملاء الأربعة، ومع كل عميل رقم طلبه إن وُجد، وإلا NULL.",
        "Write a query showing all four customers, with an order id where one exists, otherwise NULL.",
      ],
      lang: "sql",
      code: "-- اكتب استعلامك هنا",
      hints: [
        [
          "النوع الذي يُبقي كل صفوف الجدول الأيسر هو LEFT JOIN.",
          "The join keeping every left-table row is LEFT JOIN.",
        ],
        [
          "هيكل: FROM customers c LEFT JOIN orders o ON o.customer_id = c.id",
          "Skeleton: FROM customers c LEFT JOIN orders o ON o.customer_id = c.id",
        ],
      ],
      solution:
        "-- LEFT JOIN يُبقي كل العملاء؛ من لا طلب له يظهر بـ NULL\nSELECT c.name, o.id AS order_id FROM customers c\nLEFT JOIN orders o ON o.customer_id = c.id\nORDER BY c.id, o.id;",
      explanation: [
        "يعيد 5 صفوف: Sara مرتين، Omar مرة، وLina وYusuf مرة لكل منهما مع NULL. NULL هنا تعني «لا طلب» لا خطأ.",
        "Five rows: Sara twice, Omar once, Lina and Yusuf once each with NULL. Here NULL means 'no order', not an error.",
      ],
      checklist: [
        [
          "استخدمت LEFT JOIN لا JOIN العادي",
          "الجدول الأيسر هو customers",
          "تحققت أن Lina وYusuf ظهرا بـ NULL",
          "شغّلت الاستعلام في المختبر",
        ],
        [
          "Used LEFT JOIN, not plain JOIN",
          "Left table is customers",
          "Verified Lina and Yusuf appear with NULL",
          "Ran it in the playground",
        ],
      ],
    }),
  ],
  "git-github/git-staging-commits": [
    ex({
      kind: "predict",
      title: [
        "توقّع: ما الذي يدخل الـ commit؟",
        "Predict: what enters the commit?",
      ],
      prompt: [
        "عدّلت ملفين a.txt وb.txt، ثم نفّذت الأوامر التالية. ما الذي سيحتويه الـ commit؟ وماذا يبقى خارجًا؟",
        "You edited a.txt and b.txt, then ran these commands. What does the commit contain, and what stays out?",
      ],
      lang: "bash",
      code: 'git add a.txt\ngit commit -m "update a"',
      hints: [
        [
          "منطقة التجهيز (staging area) هي قائمة ما سيدخل الـ commit التالي.",
          "The staging area is the list of what enters the next commit.",
        ],
        ["add وضع a.txt فقط في منطقة التجهيز.", "add staged only a.txt."],
      ],
      solution:
        '# الـ commit يحتوي a.txt فقط؛ b.txt يبقى معدّلًا غير مجهّز\ngit add a.txt\ngit commit -m "update a"\ngit status  # سيُظهر b.txt كمعدّل لم يُجهَّز بعد',
      explanation: [
        "يدخل a.txt وحده. Git لا يلتقط كل التعديلات تلقائيًا؛ add يختار بدقة ما يدخل، وهذا يتيح commits صغيرة مركزة حتى لو عدّلت ملفات كثيرة.",
        "Only a.txt enters. Git never grabs all changes automatically; add picks exactly what goes in, enabling small focused commits.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: commit بلا تجهيز", "Fix: commit with nothing staged"],
      prompt: [
        "المبتدئ عدّل ملفًا ثم نفّذ commit مباشرة فقال Git: nothing to commit. ما الخطوة الناقصة؟",
        "A beginner edited a file and committed directly; Git said 'nothing to commit'. What step is missing?",
      ],
      lang: "bash",
      code: '# عدّلت index.html ثم:\ngit commit -m "fix title"',
      hints: [
        [
          "commit يلتقط منطقة التجهيز فقط، وهي فارغة الآن.",
          "commit snapshots only the staging area, which is empty.",
        ],
        [
          "قبل commit يأتي git add للملف أو git add . للكل.",
          "Before commit comes git add for the file, or git add . for all.",
        ],
      ],
      solution:
        'git add index.html          # تجهيز الملف أولًا\ngit commit -m "fix title"   # ثم الالتقاط',
      explanation: [
        "الترتيب دائمًا: عدّل، ثم add للتجهيز، ثم commit للالتقاط. git status في أي لحظة يريك أين يقف كل ملف.",
        "The order is always: edit, add to stage, commit to snapshot. git status shows where every file stands at any moment.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: أول مستودع بثلاثة commits",
        "Build: first repository with three commits",
      ],
      prompt: [
        "على جهازك: أنشئ مجلدًا ومستودعًا، واعمل ثلاثة commits منفصلة: ملف README، ثم صفحة index، ثم تعديل على README. تحقق بـ git log.",
        "On your machine: create a folder and repository, make three separate commits: README, then an index page, then a README edit. Verify with git log.",
      ],
      lang: "bash",
      code: "mkdir my-site && cd my-site\ngit init\n# أكمل هنا",
      hints: [
        [
          "كل commit يحتاج add قبله، ورسالة تصف التغيير.",
          "Each commit needs add before it and a message describing the change.",
        ],
        [
          "هيكل: أنشئ ملفًا، git add، git commit -m، وكرر ثلاث مرات.",
          "Skeleton: create file, git add, git commit -m, repeat three times.",
        ],
      ],
      solution:
        'mkdir my-site && cd my-site\ngit init\necho "# My Site" > README.md\ngit add README.md && git commit -m "add readme"\necho "<h1>مرحبا</h1>" > index.html\ngit add index.html && git commit -m "add home page"\necho "سطر جديد" >> README.md\ngit add README.md && git commit -m "extend readme"\ngit log --oneline  # ثلاثة أسطر، الأحدث أولًا',
      explanation: [
        "git log --oneline يعرض ثلاثة commits بترتيب عكسي زمني. كل commit لقطة كاملة للمشروع في لحظتها، لا مجرد فرق.",
        "git log --oneline shows three commits newest-first. Each commit is a full snapshot of the project at that moment, not just a diff.",
      ],
      checklist: [
        [
          "أنشأت المستودع بـ git init",
          "ثلاثة commits منفصلة برسائل واضحة",
          "تحققت بـ git log --oneline",
          "جرّبت git status قبل كل commit مرة على الأقل",
        ],
        [
          "Initialized with git init",
          "Three separate commits with clear messages",
          "Verified with git log --oneline",
          "Ran git status before a commit at least once",
        ],
      ],
    }),
  ],
  "git-github/git-branching-merging": [
    ex({
      kind: "predict",
      title: ["توقّع: أين يتحرك HEAD؟", "Predict: where does HEAD move?"],
      prompt: [
        "أنت على main. أنشأت فرع feature وانتقلت إليه وعملت commit. أي فرع تحرّك؟ وأين يقف main؟",
        "You are on main. You create branch feature, switch to it, and commit. Which branch moved, and where is main?",
      ],
      lang: "bash",
      code: 'git switch -c feature\n# تعديل ملف\ngit add . && git commit -m "new feature"',
      hints: [
        [
          "الفرع مؤشر متحرك إلى commit؛ commit يحرّك مؤشر الفرع الحالي فقط.",
          "A branch is a moving pointer to a commit; committing moves only the current branch pointer.",
        ],
        [
          "HEAD يشير إلى feature الآن، فهو الذي يتقدم.",
          "HEAD points at feature now, so feature advances.",
        ],
      ],
      solution:
        '# feature تقدم بـ commit جديد؛ main بقي حيث كان تمامًا\ngit switch -c feature\ngit add . && git commit -m "new feature"\ngit log --oneline --all --graph  # يرسم الفرعين',
      explanation: [
        "تحرّك feature وحده وبقي main عند commit السابق. لهذا الفروع آمنة: تجربتك لا تلمس main حتى تدمجها قصدًا.",
        "Only feature moved; main stayed at the previous commit. That is why branches are safe: experiments never touch main until you merge deliberately.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: دمج في الاتجاه الخاطئ", "Fix: merging the wrong way"],
      prompt: [
        "تريد إدخال feature إلى main، لكن الأوامر التالية لا تحقق ذلك. لماذا؟ وما الصحيح؟",
        "You want feature merged into main, but these commands do not achieve it. Why, and what is correct?",
      ],
      lang: "bash",
      code: "git switch feature\ngit merge main",
      hints: [
        [
          "merge يدمج الفرع المذكور داخل الفرع الحالي الذي تقف عليه.",
          "merge merges the named branch into the branch you are currently on.",
        ],
        [
          "قف على الفرع الهدف أولًا: main.",
          "Stand on the target branch first: main.",
        ],
      ],
      solution:
        "git switch main      # قف على الهدف\ngit merge feature    # ادمج feature داخله",
      explanation: [
        "الأوامر الأصلية دمَجت main داخل feature — مفيدة أحيانًا لتحديث فرعك، لكنها لا تنشر عملك. القاعدة: switch إلى الهدف، ثم merge المصدر.",
        "The original merged main into feature — sometimes useful to update your branch, but it does not publish your work. Rule: switch to target, then merge source.",
      ],
    }),
    ex({
      kind: "build",
      title: ["ابنِ: فرع ودمج كاملان", "Build: a full branch and merge"],
      prompt: [
        "في مستودع تجريبي: أنشئ فرع add-about، أضف ملف about.html وcommit، عُد إلى main وادمج، ثم احذف الفرع المدمج.",
        "In a practice repo: create branch add-about, add about.html and commit, return to main, merge, then delete the merged branch.",
      ],
      lang: "bash",
      code: "git switch -c add-about\n# أكمل هنا",
      hints: [
        [
          "الدمج يتم وأنت على main، وحذف الفرع المدمج آمن بـ -d.",
          "Merge while on main; deleting a merged branch is safe with -d.",
        ],
        [
          "هيكل: switch -c، إنشاء ملف، add، commit، switch main، merge، branch -d.",
          "Skeleton: switch -c, create file, add, commit, switch main, merge, branch -d.",
        ],
      ],
      solution:
        'git switch -c add-about\necho "<h1>من نحن</h1>" > about.html\ngit add about.html && git commit -m "add about page"\ngit switch main\ngit merge add-about     # دمج سريع غالبًا (fast-forward)\ngit branch -d add-about # حذف آمن بعد الدمج',
      explanation: [
        "إن لم يتقدم main أثناء عملك يكون الدمج fast-forward: يتقدم مؤشر main فقط. حذف الفرع بعدها لا يفقد شيئًا لأن commits صارت جزءًا من main.",
        "If main did not advance meanwhile, the merge is fast-forward: main's pointer simply moves. Deleting the branch loses nothing since its commits are now part of main.",
      ],
      checklist: [
        [
          "عملت على فرع منفصل لا على main مباشرة",
          "دمجت وأنت واقف على main",
          "حذفت الفرع بـ -d بعد الدمج",
          "تحققت بـ git log --oneline --graph",
        ],
        [
          "Worked on a separate branch, not main",
          "Merged while standing on main",
          "Deleted the branch with -d after merging",
          "Verified with git log --oneline --graph",
        ],
      ],
    }),
  ],
  "nodejs/nodejs-architecture-event-loop": [
    ex({
      kind: "predict",
      title: ["توقّع: ترتيب الطباعة", "Predict: print order"],
      prompt: [
        "ماذا يطبع هذا الكود وبأي ترتيب؟ انتبه: Promise وsetTimeout كلاهما «لاحقًا» لكن ليسا في الطابور نفسه.",
        "What prints, in what order? Note Promise and setTimeout are both 'later' but not in the same queue.",
      ],
      lang: "javascript",
      code: 'console.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");',
      hints: [
        [
          "الكود المتزامن يعمل أولًا كاملًا قبل أي رد نداء (callback).",
          "Synchronous code runs fully before any callback.",
        ],
        [
          "مهام microtasks (microtasks) مثل Promise تسبق المؤقتات (macrotasks).",
          "Microtasks like Promise run before timers (macrotasks).",
        ],
      ],
      solution:
        '// الترتيب: 1 ثم 4 (متزامن)، ثم 3 (microtask)، ثم 2 (timer)\nconsole.log("1");\nsetTimeout(() => console.log("2"), 0);\nPromise.resolve().then(() => console.log("3"));\nconsole.log("4");',
      explanation: [
        "الترتيب 1، 4، 3، 2. حلقة الأحداث (event loop) تفرغ طابور microtasks كاملًا بعد كل مهمة، قبل الانتقال للمؤقتات.",
        "Order: 1, 4, 3, 2. The event loop drains the whole microtask queue after each task, before timers.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: حظر حلقة الأحداث", "Fix: blocking the event loop"],
      prompt: [
        "هذا الخادم يتجمد مع كل طلب ولا يرد على غيره حتى ينتهي الحساب. ما المشكلة؟ وما بديلان عمليان؟",
        "This server freezes on every request and answers nothing else until the calculation ends. What is wrong, and what are two practical alternatives?",
      ],
      lang: "javascript",
      code: "// داخل معالج طلب HTTP:\nlet total = 0;\nfor (let i = 0; i < 5e9; i++) total += i;\nres.end(String(total));",
      hints: [
        [
          "Node بخيط واحد لتنفيذ JavaScript؛ حلقة طويلة تحجز الخيط كله.",
          "Node runs JavaScript on one thread; a long loop holds the whole thread.",
        ],
        [
          "الحساب الثقيل مكانه worker thread أو خدمة منفصلة، لا معالج الطلب.",
          "Heavy computation belongs in a worker thread or separate service, not the request handler.",
        ],
      ],
      solution:
        '// انقل الحساب الثقيل إلى worker thread حتى تبقى الحلقة حرة\nconst { Worker } = require("node:worker_threads");\nconst worker = new Worker("./heavy-calc.js");\nworker.on("message", (total) => res.end(String(total)));',
      explanation: [
        "الحلقة الطويلة تحظر event loop فتتوقف كل الطلبات. الحل: worker_threads للحساب داخل العملية، أو تقسيم العمل دفعات صغيرة، أو خدمة حساب منفصلة.",
        "The long loop blocks the event loop, stalling every request. Fix: worker_threads for in-process computation, chunking the work, or a separate compute service.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: خادم HTTP بمسارين",
        "Build: an HTTP server with two routes",
      ],
      prompt: [
        "اكتب خادمًا بـ node:http وحده: المسار / يرد «مرحبا»، و/health يرد JSON فيه ok:true، وأي مسار آخر 404.",
        "Write a server with node:http alone: / replies a greeting, /health replies JSON ok:true, anything else 404.",
      ],
      lang: "javascript",
      code: 'const http = require("node:http");\n// أكمل هنا',
      hints: [
        [
          "req.url هو المسار، وres.writeHead يضبط الحالة والترويسات.",
          "req.url is the path; res.writeHead sets status and headers.",
        ],
        [
          "هيكل: createServer((req,res)=>{ if/else على req.url }) ثم listen(3000).",
          "Skeleton: createServer((req,res)=>{ if/else on req.url }) then listen(3000).",
        ],
      ],
      solution:
        'const http = require("node:http");\nconst server = http.createServer((req, res) => {\n  if (req.url === "/") {\n    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" });\n    res.end("مرحبا من Node");\n  } else if (req.url === "/health") {\n    res.writeHead(200, { "Content-Type": "application/json" });\n    res.end(JSON.stringify({ ok: true }));\n  } else {\n    res.writeHead(404);\n    res.end("Not found");\n  }\n});\nserver.listen(3000); // جرّب http://localhost:3000/health',
      explanation: [
        "ثلاثة فروع تغطي كل الحالات، وكل فرع ينهي الرد بـ res.end وإلا علق الطلب. ترويسة Content-Type تخبر المتصفح كيف يفسر الجسم.",
        "Three branches cover all cases, each ending the response with res.end or the request hangs. Content-Type tells the client how to interpret the body.",
      ],
      checklist: [
        [
          "استخدمت node:http دون مكتبات خارجية",
          "المساران / و/health يعملان",
          "مسار مجهول يعيد 404",
          "كل فرع ينادي res.end",
        ],
        [
          "Used node:http with no external libraries",
          "Both / and /health work",
          "Unknown path returns 404",
          "Every branch calls res.end",
        ],
      ],
    }),
  ],
  "nodejs/nodejs-events-async-patterns": [
    ex({
      kind: "predict",
      title: [
        "توقّع: await لا يوقف العالم",
        "Predict: await does not stop the world",
      ],
      prompt: [
        "ماذا يطبع وبأي ترتيب؟ الدالة async تبدأ فورًا عند استدعائها، لكن await يعلّق بقية الدالة فقط.",
        "What prints, in what order? An async function starts immediately when called, but await suspends only the rest of that function.",
      ],
      lang: "javascript",
      code: 'async function load() {\n  console.log("a");\n  await Promise.resolve();\n  console.log("b");\n}\nload();\nconsole.log("c");',
      hints: [
        [
          "حتى أول await يعمل جسم الدالة متزامنًا.",
          "The function body runs synchronously until the first await.",
        ],
        [
          "ما بعد await يصبح microtask يعمل بعد انتهاء الكود الحالي.",
          "Code after await becomes a microtask running after current code finishes.",
        ],
      ],
      solution:
        '// الترتيب: a ثم c ثم b\nasync function load() {\n  console.log("a");      // فوري عند الاستدعاء\n  await Promise.resolve(); // تعليق بقية الدالة فقط\n  console.log("b");      // microtask لاحقًا\n}\nload();\nconsole.log("c");',
      explanation: [
        "الترتيب a، c، b. await لا يحظر الخيط؛ يعلّق الدالة ويعيد التحكم فورًا لمن استدعاها.",
        "Order: a, c, b. await never blocks the thread; it suspends the function and returns control to the caller immediately.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: خطأ async بلا معالجة", "Fix: unhandled async error"],
      prompt: [
        "إن فشل fetch هنا ينهار البرنامج بتحذير unhandled rejection. أصلحه بمعالجة خطأ واضحة.",
        "If fetch fails here, the program crashes with an unhandled rejection. Fix it with clear error handling.",
      ],
      lang: "javascript",
      code: 'async function showUser() {\n  const res = await fetch("https://api.example.com/user");\n  const data = await res.json();\n  console.log(data.name);\n}\nshowUser();',
      hints: [
        [
          "كل await قد يرمي؛ مكانه داخل try/catch.",
          "Every await can throw; it belongs inside try/catch.",
        ],
        [
          "هيكل: try { ... } catch (err) { رسالة للمستخدم }",
          "Skeleton: try { ... } catch (err) { user-facing message }",
        ],
      ],
      solution:
        'async function showUser() {\n  try {\n    const res = await fetch("https://api.example.com/user");\n    if (!res.ok) throw new Error(`HTTP ${res.status}`);\n    const data = await res.json();\n    console.log(data.name);\n  } catch (err) {\n    console.error("تعذّر جلب المستخدم:", err.message);\n  }\n}\nshowUser();',
      explanation: [
        "try/catch يلتقط فشل الشبكة، وفحص res.ok يلتقط أخطاء HTTP لأن fetch لا يرمي عند 404 أو 500. بدونهما يضيع الخطأ أو ينهار البرنامج.",
        "try/catch catches network failure, and checking res.ok catches HTTP errors since fetch does not throw on 404/500. Without them the error is lost or crashes the program.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: طلبان بالتوازي لا بالتتابع",
        "Build: two requests in parallel, not sequence",
      ],
      prompt: [
        "عندك دالتان async بطيئتان fetchA وfetchB. اكتب كودًا يشغّلهما معًا وينتظر نتيجتيهما، واشرح لماذا هو أسرع من await مرتين متتاليتين.",
        "Given two slow async functions fetchA and fetchB, run them together and await both results; explain why it beats two sequential awaits.",
      ],
      lang: "javascript",
      code: "async function main() {\n  // أكمل هنا\n}",
      hints: [
        [
          "استدعاء الدالة يبدأ العمل؛ await هو الانتظار فقط.",
          "Calling the function starts the work; await is only the waiting.",
        ],
        [
          "Promise.all ينتظر مجموعة وعود معًا.",
          "Promise.all waits for a group of promises together.",
        ],
      ],
      solution:
        "async function main() {\n  // الاستدعاءان يبدآن العمل فورًا بالتوازي\n  const [a, b] = await Promise.all([fetchA(), fetchB()]);\n  console.log(a, b);\n}\nmain();",
      explanation: [
        "بالتتابع: زمن A + زمن B. بالتوازي: الأطول منهما فقط، لأن الطلبين في الهواء معًا. Promise.all يرمي إن فشل أي منهما، فلفّه بـ try/catch عند الحاجة.",
        "Sequential: time A + time B. Parallel: only the longer, since both requests are in flight together. Promise.all rejects if either fails, so wrap in try/catch when needed.",
      ],
      checklist: [
        [
          "استدعيت الدالتين قبل أي await",
          "استخدمت Promise.all",
          "فككت النتيجتين بترتيبهما الصحيح",
        ],
        [
          "Called both functions before any await",
          "Used Promise.all",
          "Destructured results in the right order",
        ],
      ],
    }),
  ],
  "react/use-state-and-immutability": [
    ex({
      kind: "predict",
      title: ["توقّع: كم مرة تزيد؟", "Predict: how much does it increase?"],
      prompt: [
        "العداد يبدأ 0. ضغطة واحدة تنفّذ المعالج التالي. ما القيمة المعروضة بعدها: 1 أم 2 أم 3؟",
        "The counter starts at 0. One click runs this handler. What shows afterwards: 1, 2, or 3?",
      ],
      lang: "jsx",
      code: "function handleClick() {\n  setCount(count + 1);\n  setCount(count + 1);\n  setCount(count + 1);\n}",
      hints: [
        [
          "count قيمة ثابتة داخل هذا التصيير (render)؛ كل سطر يحسب 0 + 1.",
          "count is fixed within this render; every line computes 0 + 1.",
        ],
        [
          "الشكل الدالي setCount(c => c + 1) يستخدم أحدث قيمة دائمًا.",
          "The updater form setCount(c => c + 1) always uses the latest value.",
        ],
      ],
      solution:
        "// النتيجة 1: الأسطر الثلاثة طلبت القيمة نفسها (1)\n// للزيادة ثلاث مرات استخدم الشكل الدالي:\nfunction handleClick() {\n  setCount((c) => c + 1);\n  setCount((c) => c + 1);\n  setCount((c) => c + 1); // النتيجة 3\n}",
      explanation: [
        "النتيجة 1 لأن count لقطة من التصيير الحالي لا تتغير أثناء المعالج. الشكل الدالي يتلقى أحدث قيمة معلّقة فيتراكم التحديث صحيحًا.",
        "Result is 1 because count is a snapshot from the current render. The updater form receives the latest pending value, so updates accumulate correctly.",
      ],
    }),
    ex({
      kind: "fix",
      title: ["أصلح: تعديل الحالة مباشرة", "Fix: mutating state directly"],
      prompt: [
        "إضافة عنصر بهذه الطريقة قد لا تعيد التصيير. لماذا؟ وما الإصلاح؟",
        "Adding an item this way may not re-render. Why, and what is the fix?",
      ],
      lang: "jsx",
      code: 'const [items, setItems] = useState(["a"]);\nfunction add() {\n  items.push("b");\n  setItems(items);\n}',
      hints: [
        [
          "React يقارن المرجع (reference): المصفوفة نفسها تعني «لا تغيير».",
          "React compares references: the same array means 'no change'.",
        ],
        [
          'أنشئ مصفوفة جديدة بنشر القديمة: [...items, "b"].',
          'Create a new array by spreading: [...items, "b"].',
        ],
      ],
      solution:
        'const [items, setItems] = useState(["a"]);\nfunction add() {\n  // مصفوفة جديدة بمرجع جديد، فتلاحظ React التغيير\n  setItems([...items, "b"]);\n}',
      explanation: [
        "push يعدّل المصفوفة نفسها فيبقى المرجع كما هو وقد تتخطى React التصيير. عدم التعديل المباشر (immutability) قاعدة أساسية في حالة React.",
        "push mutates the same array, so the reference is unchanged and React may skip rendering. Immutability is a core rule of React state.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: عدّاد بخطوة قابلة للضبط",
        "Build: a counter with adjustable step",
      ],
      prompt: [
        "ابنِ مكوّنًا فيه عدّاد وزر زيادة وزر نقصان وزر تصفير، باستخدام الشكل الدالي في كل تحديث.",
        "Build a component with a counter and increment, decrement, and reset buttons, using the updater form for every update.",
      ],
      lang: "jsx",
      code: "function Counter() {\n  // أكمل هنا\n}",
      hints: [
        [
          "حالة واحدة count، وثلاثة معالجات.",
          "One count state, three handlers.",
        ],
        [
          "هيكل: useState(0)، أزرار onClick، وعرض {count}.",
          "Skeleton: useState(0), onClick buttons, render {count}.",
        ],
      ],
      solution:
        "function Counter() {\n  const [count, setCount] = useState(0);\n  return (\n    <div>\n      <p>العدد: {count}</p>\n      <button onClick={() => setCount((c) => c + 1)}>+1</button>\n      <button onClick={() => setCount((c) => c - 1)}>-1</button>\n      <button onClick={() => setCount(0)}>تصفير</button>\n    </div>\n  );\n}",
      explanation: [
        "كل تحديث يعتمد على القيمة السابقة يستخدم الشكل الدالي، والتصفير قيمة مطلقة لا تعتمد على السابق. الضغط المتكرر السريع يتراكم صحيحًا.",
        "Updates depending on the previous value use the updater form; reset is absolute. Rapid repeated clicks accumulate correctly.",
      ],
      checklist: [
        [
          "حالة count واحدة بـ useState",
          "الزيادة والنقصان بالشكل الدالي",
          "زر تصفير يعيد 0",
          "العرض يتحدث فورًا مع كل ضغطة",
        ],
        [
          "Single count state with useState",
          "Increment/decrement use updater form",
          "Reset returns to 0",
          "Display updates instantly per click",
        ],
      ],
    }),
  ],
  "react/react-components": [
    ex({
      kind: "predict",
      title: [
        "توقّع: ماذا يعرض المكوّن؟",
        "Predict: what does the component render?",
      ],
      prompt: [
        "ماذا سيظهر في الصفحة؟ انتبه لطريقة تمرير الخاصية (prop) name.",
        "What appears on the page? Watch how the name prop is passed.",
      ],
      lang: "jsx",
      code: 'function Welcome({ name }) {\n  return <h1>مرحبا {name}</h1>;\n}\n// الاستخدام:\n<Welcome name="سارة" />',
      hints: [
        [
          "الخاصية name تصل إلى الدالة كجزء من كائن الخصائص (props).",
          "The name prop arrives inside the props object.",
        ],
        [
          "الأقواس {name} في JSX تعني: ضع قيمة المتغير هنا.",
          "Braces {name} in JSX mean: put the variable value here.",
        ],
      ],
      solution:
        'function Welcome({ name }) {\n  return <h1>مرحبا {name}</h1>; // يعرض: مرحبا سارة\n}\n<Welcome name="سارة" />',
      explanation: [
        "يظهر عنوان «مرحبا سارة». المكوّن دالة تستقبل props وتعيد وصفًا للواجهة (JSX)، وReact يحوّله إلى عناصر حقيقية.",
        "A heading 'مرحبا سارة' appears. A component is a function receiving props and returning a UI description (JSX) that React turns into real elements.",
      ],
    }),
    ex({
      kind: "fix",
      title: [
        "أصلح: مكوّن يعيد عنصرين",
        "Fix: component returning two elements",
      ],
      prompt: [
        "هذا المكوّن يرمي خطأ ترجمة. ما القاعدة التي كسرها؟ وأصلحه بأقل تغيير.",
        "This component throws a compile error. Which rule does it break, and what is the smallest fix?",
      ],
      lang: "jsx",
      code: "function Profile() {\n  return (\n    <h1>سارة</h1>\n    <p>طالبة برمجة</p>\n  );\n}",
      hints: [
        [
          "المكوّن يعيد عنصرًا جذريًا واحدًا فقط.",
          "A component returns exactly one root element.",
        ],
        [
          "الجزء الفارغ <>...</> يجمع دون عنصر إضافي في الصفحة.",
          "A fragment <>...</> groups without adding a page element.",
        ],
      ],
      solution:
        "function Profile() {\n  return (\n    <>\n      <h1>سارة</h1>\n      <p>طالبة برمجة</p>\n    </>\n  );\n}",
      explanation: [
        "JSX يتحول إلى استدعاء دالة واحد، فلا بد من جذر واحد. Fragment يجمع العناصر دون div زائد يفسد التخطيط أو دلالة HTML.",
        "JSX compiles to a single function call, so one root is required. A fragment groups elements without an extra div harming layout or semantics.",
      ],
    }),
    ex({
      kind: "build",
      title: [
        "ابنِ: بطاقة كورس قابلة لإعادة الاستخدام",
        "Build: a reusable course card",
      ],
      prompt: [
        "ابنِ مكوّن CourseCard يستقبل title وlessons ويعرضهما، ثم استخدمه مرتين بكورسين مختلفين.",
        "Build a CourseCard component receiving title and lessons, then use it twice with two different courses.",
      ],
      lang: "jsx",
      code: "function CourseCard({ title, lessons }) {\n  // أكمل هنا\n}",
      hints: [
        [
          "الخصائص تُفكك في وسائط الدالة مباشرة.",
          "Props destructure directly in the function parameters.",
        ],
        [
          "هيكل: article فيه h3 للعنوان وp لعدد الدروس.",
          "Skeleton: an article with h3 title and p lesson count.",
        ],
      ],
      solution:
        'function CourseCard({ title, lessons }) {\n  return (\n    <article>\n      <h3>{title}</h3>\n      <p>{lessons} درسًا</p>\n    </article>\n  );\n}\n// إعادة الاستخدام ببيانات مختلفة:\n<CourseCard title="Python" lessons={24} />\n<CourseCard title="SQL" lessons={22} />',
      explanation: [
        "المكوّن الواحد يعرض بيانات مختلفة بحسب props، وهذا جوهر إعادة الاستخدام في React: وصف واحد، نسخ كثيرة.",
        "One component renders different data per props — the essence of reuse in React: one description, many instances.",
      ],
      checklist: [
        [
          "المكوّن يستقبل title وlessons كخصائص",
          "العرض يستخدم القيمتين داخل JSX",
          "استخدمته مرتين ببيانات مختلفة",
          "لا حالة داخلية بلا حاجة",
        ],
        [
          "Component receives title and lessons props",
          "Both values render inside JSX",
          "Used twice with different data",
          "No unneeded internal state",
        ],
      ],
    }),
  ],
};

export function getWave2Exercises(
  courseSlug: string,
  lessonSlug: string,
): LessonExercise[] {
  return wave2Exercises[`${courseSlug}/${lessonSlug}`] ?? [];
}
