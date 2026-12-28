import type { CourseLesson } from "@/data/course-types";

export const dataStructuresUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-data-first-list",
    titleAr:
      "ما البيانات؟ ولماذا ننظّمها؟ أول قائمة في حياتك البرمجية (What Is Data? Your First List)",
    titleEn: "What is data, and why organize it? Your first list",
    summaryAr:
      "نبدأ من الصفر تمامًا: البيانات (Data) هي أي معلومة نريد حفظها واستعمالها — اسم، سعر، درجة — وهيكل البيانات (Data Structure) هو طريقة تنظيمها حتى نجدها ونضيف إليها ونحذف منها بسرعة ووضوح. ستبني أول قائمة تسوّق (List) في Python وتفهم كل رمز فيها.",
    summaryEn:
      "We start from absolute zero: data is any information we want to store and use—a name, a price, a grade—and a data structure is a way of organizing it so we can find, add, and remove items quickly and clearly. You will build your first Python shopping list and understand every symbol in it.",
    duration: "75 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "لا خبرة برمجة سابقة: نبدأ من معنى «بيانات» نفسه، ونشرح كل رمز في Python عند أول ظهوره.",
      "موضع الكورس: علوم الحاسوب بعد مدخل إلى علوم الحاسوب، وقبل الخوارزميات المتقدمة.",
    ],
    prerequisitesEn: [
      "No prior programming: we start from what “data” itself means and explain every Python symbol at first use.",
      "Course placement: computer science, after Introduction to Computer Science and before advanced algorithms.",
    ],
    objectivesAr: [
      "تعريف البيانات وهيكل البيانات بلغة يومية قبل أي مصطلح.",
      "إنشاء قائمة (List) وقراءة عناصرها وعدّها في Python.",
      "شرح معنى المتغير (Variable) وعلامة = ودالة print وlen.",
      "التمييز بين قيمة واحدة ومجموعة قيم منظمة.",
      "ربط تنظيم البيانات بمشكلات يومية: تسوّق وجهات اتصال ومهام.",
    ],
    objectivesEn: [
      "Define data and data structure in everyday language before any jargon.",
      "Create a list, read its items, and count them in Python.",
      "Explain variable, the = sign, and the print and len functions.",
      "Distinguish one value from an organized collection of values.",
      "Connect organizing data to daily problems: shopping, contacts, tasks.",
    ],
    explanationAr: [
      "تخيّل أنك ذاهب إلى السوق. «حليب» و«خبز» و«بيض» معلومات تريد تذكّرها؛ هذه هي البيانات (Data): أي معلومة — كلمة أو رقم أو صورة — يحفظها البرنامج ليستعملها لاحقًا. لو كتبتها على ورقة واحدة بلا ترتيب قد تنسى شيئًا، ولو رتّبتها في قائمة مرقّمة تجد كل غرض بسرعة وتشطب ما اشتريته. التنظيم نفسه جزء من الحل، لا زينة بعده.",
      "هيكل البيانات (Data Structure) هو طريقة محددة لتنظيم البيانات داخل البرنامج: ما الذي يُحفظ، وبأي ترتيب، وكيف نصل إليه ونضيف ونحذف. القائمة (List) أبسط هيكل: عناصر (Elements) مرتبة واحدًا بعد آخر، ولكل عنصر موضع (Position) نسميه الفهرس (Index). اختيار الهيكل يشبه اختيار أثاث التخزين: رفّ للكتب اليومية، وخزانة ملفات للبحث بالاسم، وكومة أطباق تأخذ من أعلاها فقط — ولكلٍّ درس في هذا الكورس.",
      "لماذا يهمّ التنظيم؟ لأن البرنامج لا «يفهم» كالإنسان؛ هو يتبع خطوات. لو عندك مليون اسم بلا تنظيم وبحثت عن اسم واحد، قد يفحص البرنامج الأسماء واحدًا واحدًا حتى يجده. ولو نظّمتها جيدًا قد يجده في خطوات قليلة جدًا. الفرق بين تطبيق سريع وآخر بطيء كثيرًا ما يكون هيكل البيانات، لا سرعة الحاسوب.",
      "في هذا الكورس نستعمل لغة Python لأنها قريبة من الإنجليزية البسيطة، ونشرح كل رمز عند أول ظهوره: المتغير (Variable) اسم نلصقه بقيمة لنستعملها لاحقًا، وعلامة = تعني «احفظ القيمة اليمنى في الاسم الأيسر» لا «يساوي» رياضيًا، وprint تعرض النتيجة على الشاشة. لا تحتاج خبرة سابقة؛ تحتاج أن تجرّب وتغيّر قيمة وتلاحظ.",
    ],
    explanationEn: [
      "Imagine going to the market. “Milk”, “bread”, and “eggs” are information you want to remember; that is data: any information—a word, a number, a picture—a program stores to use later. Written on one sheet with no order you may forget something; arranged as a numbered list you find each item fast and cross off what you bought. The organization itself is part of the solution, not decoration after it.",
      "A data structure is a specific way of organizing data inside a program: what is stored, in what order, and how we reach, add, and remove it. A list is the simplest structure: elements arranged one after another, each with a position called its index. Choosing a structure is like choosing storage furniture: a shelf for daily books, a filing cabinet to search by name, a stack of plates you take only from the top—each gets a lesson in this course.",
      "Why does organization matter? Because a program does not “understand” like a human; it follows steps. With a million unorganized names, searching for one may check them one by one. Organized well, it may find it in very few steps. The difference between a fast app and a slow one is often the data structure, not the computer's speed.",
      "In this course we use Python because it reads close to plain English, and we explain every symbol at first use: a variable is a name we attach to a value to use later, the = sign means “store the right value in the left name”, not mathematical equality, and print shows a result on screen. You need no prior experience; you need to try, change a value, and observe.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قائمة تسوّق (Start here: an easy example first)",
          en: "Start here: an easy example first—a shopping list",
        },
        paragraphs: {
          ar: [
            "هذا أصغر برنامج مفيد: نحفظ ثلاثة أغراض في قائمة واحدة ثم نعرضها ونعدّها. انسخه وشغّله كما هو، ثم غيّر «eggs» إلى غرض تحبه وشغّله ثانية.",
            "شرح سطرًا سطرًا: (1) shopping اسم متغير، و= تحفظ فيه القائمة اليمنى؛ القوسان [] يعنيان «قائمة»، والفواصل تفصل العناصر، وعلامتا التنصيص حول كل كلمة تعنيان نصًا (String) لا أمرًا. (2) print تعرض القائمة كما هي بين قوسين. (3) len اختصار length أي الطول، تعدّ العناصر فتعطي 3، وprint تعرض العدد. لو حذفت عنصرًا من السطر الأول صار العدد 2 تلقائيًا — لهذا نحفظ في هيكل واحد بدل ثلاثة متغيرات منفصلة.",
          ],
          en: [
            "This is the smallest useful program: store three items in one list, show it, and count it. Copy and run it as is, then change “eggs” to an item you like and run it again.",
            "Line by line: (1) shopping is a variable name and = stores the list on the right in it; the brackets [] mean “a list”, commas separate elements, and quotes around each word mean text (a string), not a command. (2) print displays the list as is. (3) len, short for length, counts the elements giving 3, and print shows the count. Remove an element from line 1 and the count becomes 2 automatically—that is why we store in one structure instead of three separate variables.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'shopping = ["milk", "bread", "eggs"]\nprint(shopping)\nprint(len(shopping))',
          explanation: {
            ar: "قائمة من ثلاثة نصوص، عرضها وعدّ عناصرها.",
            en: "A list of three strings, displayed and counted.",
          },
          expectedOutput: "['milk', 'bread', 'eggs']\n3",
        },
        table: {
          title: {
            ar: "قرار: متغيرات منفصلة أم هيكل واحد؟ (Decision: separate variables or one structure?)",
            en: "Decision: separate variables or one structure?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "قيمة واحدة ثابتة كاسمك",
                "متغير واحد",
                "لا مجموعة أصلًا",
              ],
              cellsEn: [
                "One fixed value like your name",
                "One variable",
                "No collection at all",
              ],
            },
            {
              cellsAr: [
                "أغراض تتغير عددًا وترتيبًا",
                "قائمة",
                "إضافة وحذف وعدّ بسهولة",
              ],
              cellsEn: [
                "Items changing in count and order",
                "A list",
                "Easy add, remove, count",
              ],
            },
            {
              cellsAr: [
                "بحث بالاسم كرقم هاتف",
                "قاموس لاحقًا",
                "مفتاح يقود لقيمة",
              ],
              cellsEn: [
                "Lookup by name, like a phone number",
                "A dictionary, later",
                "A key leads to a value",
              ],
            },
            {
              cellsAr: [
                "مهام تنفّذ بالأقدم أولًا",
                "طابور لاحقًا",
                "ترتيب الوصول هو القاعدة",
              ],
              cellsEn: [
                "Tasks done oldest first",
                "A queue, later",
                "Arrival order is the rule",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "التعلم هنا بالتجربة الصغيرة: بدّل عنصرًا، أضف رابعًا، احذف الكل واترك [] فارغة، وخمّن النتيجة قبل التشغيل.",
            en: "Learning here is by small experiments: swap an item, add a fourth, remove all leaving an empty [], and guess the result before running.",
          },
        },
      },
      {
        title: {
          ar: "من قائمة أغراض إلى قائمة مهام حيّة (From a shopping list to a living task list)",
          en: "From a shopping list to a living task list",
        },
        paragraphs: {
          ar: [
            "القائمة الحقيقية تتغير: نضيف مهمة جديدة في النهاية بـappend (أضِف)، ونقرأ أول مهمة بفهرسها، ونحذف ما أُنجز. الفهرس (Index) يبدأ من 0 لا 1 — أول عنصر رقمه 0، والثاني 1 — لأن الفهرس يعني «كم خطوة من البداية».",
            "شرح سطرًا سطرًا: (1) قائمة مهام من عنصرين. (2) append تضيف «call Sara» في النهاية فتصير ثلاثة. (3) tasks[0] يعني العنصر ذا الفهرس 0 أي الأول، فيُعرض read. (4) remove تحذف أول ظهور للقيمة المذكورة. (5) نعرض القائمة النهائية. لاحظ أن append وremove تعدّلان القائمة نفسها ولا تصنعان قائمة جديدة.",
          ],
          en: [
            "A real list changes: we add a new task at the end with append, read the first task by its index, and remove what is done. The index starts at 0, not 1—the first element is number 0, the second 1—because an index means “how many steps from the start”.",
            "Line by line: (1) A task list of two items. (2) append adds “call Sara” at the end, making three. (3) tasks[0] means the element at index 0, the first, so read is shown. (4) remove deletes the first occurrence of the given value. (5) We display the final list. Note append and remove modify the same list; they do not create a new one.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'tasks = ["read", "write"]\ntasks.append("call Sara")\nprint(tasks[0])\ntasks.remove("read")\nprint(tasks)',
          explanation: {
            ar: "إضافة في النهاية وقراءة بالفهرس وحذف بالقيمة.",
            en: "Append at the end, read by index, remove by value.",
          },
          expectedOutput: "read\n['write', 'call Sara']",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: الفهرس يبدأ من صفر",
            en: "Warning: indexing starts at zero",
          },
          body: {
            ar: "طلب tasks[3] في قائمة من ثلاثة عناصر خطأ (IndexError) لأن الفهارس 0 و1 و2 فقط. آخر فهرس دائمًا len(tasks) - 1.",
            en: "Asking for tasks[3] in a three-item list is an error (IndexError) because indexes are only 0, 1, 2. The last index is always len(tasks) - 1.",
          },
        },
      },
      {
        title: {
          ar: "البيانات حولك: أين تختبئ الهياكل؟ (Data around you: where do structures hide?)",
          en: "Data around you: where do structures hide?",
        },
        paragraphs: {
          ar: [
            "كل تطبيق تستعمله هياكل بيانات متنكرة: قائمة تشغيل الأغاني قائمة مرتبة، وجهات الاتصال بحث بالاسم، وزر التراجع (Undo) كومة تأخذ آخر إجراء، وطابور الطباعة أقدم ملف أولًا، وخريطة المدينة شبكة طرق. حين ترى المشكلة كهيكل، يصبح الحل واضحًا.",
            "شرح سطرًا سطرًا: (1) قائمة أسماء تطبيقات. (2) for تعني «كرّر»؛ app متغير يأخذ كل عنصر بدوره. (3) السطر المزاح للداخل (Indented) هو ما يتكرر: عرض اسم التطبيق. المسافة البادئة في Python ليست تجميلًا؛ هي التي تحدد ما داخل التكرار. (4) بعد انتهاء التكرار نعرض رسالة أخيرة بلا إزاحة.",
          ],
          en: [
            "Every app you use is data structures in disguise: a music playlist is an ordered list, contacts are lookup by name, the Undo button is a stack taking the last action, the print queue is oldest file first, and a city map is a network of roads. When you see the problem as a structure, the solution becomes clear.",
            "Line by line: (1) A list of app names. (2) for means “repeat”; app is a variable taking each element in turn. (3) The indented line is what repeats: showing the app name. Indentation in Python is not decoration; it defines what is inside the loop. (4) After the loop ends we show a final message with no indentation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'apps = ["music", "contacts", "maps"]\nfor app in apps:\n    print("open", app)\nprint("done")',
          explanation: {
            ar: "تكرار for يمر على كل عنصر في القائمة.",
            en: "A for loop visits every element in the list.",
          },
          expectedOutput: "open music\nopen contacts\nopen maps\ndone",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الاسم يصف المحتوى",
            en: "Note: the name describes the content",
          },
          body: {
            ar: "سمِّ المتغير بما يحتويه (shopping, tasks) لا x وy؛ بعد أسبوع ستقرأ شيفرتك كأنها لشخص آخر، والاسم الواضح هدية لذلك الشخص.",
            en: "Name variables after their content (shopping, tasks), not x and y; in a week you will read your code like a stranger, and a clear name is a gift to that person.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الخلط بين = و==",
          en: "Mistake: confusing = with ==",
        },
        body: {
          ar: "علامة = واحدة تحفظ قيمة، وعلامتان == تسألان «هل يتساويان؟». كتابة shopping = [...] حفظ، وshopping == [...] سؤال جوابه True أو False.",
          en: "One = stores a value; two == ask “are they equal?”. shopping = [...] stores, shopping == [...] is a question answered True or False.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان علامتي التنصيص حول النص",
          en: "Mistake: forgetting quotes around text",
        },
        body: {
          ar: 'milk بلا تنصيص اسم متغير يبحث عنه Python فيفشل، و"milk" نص حرفي. النصوص دائمًا بين علامتي تنصيص.',
          en: 'milk without quotes is a variable name Python looks up and fails on; "milk" is literal text. Strings always wear quotes.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار القائمة نسخة آمنة تلقائيًا",
          en: "Mistake: assuming a list copies itself",
        },
        body: {
          ar: "إسناد قائمة لاسم ثانٍ يجعل الاسمين يشيران للقائمة نفسها؛ تعديل أحدهما يظهر في الآخر. سنفصّل هذا في درس المصفوفات الديناميكية.",
          en: "Assigning a list to a second name makes both names point to the same list; editing one shows in the other. We detail this in the dynamic arrays lesson.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: قائمة أصدقاء",
          en: "Exercise: a friends list",
        },
        prompt: {
          ar: "أنشئ قائمة بثلاثة أسماء، أضف اسمًا رابعًا بـappend، واعرض العدد والأول والأخير.",
          en: "Create a list of three names, append a fourth, and show the count, first, and last.",
        },
        requirements: {
          ar: ["استعمل len للعدد.", "الأخير بفهرس len(...) - 1 أو -1."],
          en: ["Use len for the count.", "Last via len(...) - 1 or -1."],
        },
        hint: {
          ar: "الفهرس -1 يعني آخر عنصر في Python.",
          en: "Index -1 means the last element in Python.",
        },
        solution: {
          language: "python",
          code: 'friends = ["Omar", "Lina", "Yusuf"]\nfriends.append("Maha")\nprint(len(friends))\nprint(friends[0], friends[-1])',
          explanation: {
            ar: "إضافة وعدّ وقراءة أول وآخر عنصر.",
            en: "Append, count, and read first and last elements.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: درجات ومتوسط بسيط",
          en: "Exercise: grades and a simple average",
        },
        prompt: {
          ar: "قائمة درجات [80, 90, 100]: اعرض مجموعها بـsum ومتوسطها بقسمة المجموع على العدد.",
          en: "Grades list [80, 90, 100]: show its sum with sum and its average by dividing sum by count.",
        },
        requirements: {
          ar: ["sum تجمع الأرقام.", "/ قسمة عادية تعطي عددًا عشريًا."],
          en: ["sum adds numbers.", "/ is ordinary division giving a decimal."],
        },
        hint: {
          ar: "المتوسط = المجموع ÷ العدد.",
          en: "Average = sum ÷ count.",
        },
        solution: {
          language: "python",
          code: "grades = [80, 90, 100]\nprint(sum(grades))\nprint(sum(grades) / len(grades))",
          explanation: {
            ar: "مجموع ومتوسط من هيكل واحد.",
            en: "Sum and average from one structure.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيانات معلومة محفوظة، وهيكل البيانات طريقة تنظيمها للوصول والإضافة والحذف.",
      "القائمة عناصر مرتبة بفهارس تبدأ من 0.",
      "المتغير اسم لقيمة، و= تحفظ، وprint تعرض، وlen تعدّ.",
      "التنظيم الجيد يجعل البحث سريعًا حتى مع ملايين العناصر.",
      "كل تطبيق حولك هياكل بيانات: قوائم وكومات وطوابير وخرائط.",
    ],
    takeawaysEn: [
      "Data is stored information; a data structure organizes it for access, adding, and removal.",
      "A list is ordered elements with indexes starting at 0.",
      "A variable names a value, = stores, print shows, len counts.",
      "Good organization keeps search fast even with millions of items.",
      "Every app around you is data structures: lists, stacks, queues, maps.",
    ],
    glossary: [
      {
        term: "Data",
        definition: {
          ar: "بيانات: أي معلومة يحفظها البرنامج ليستعملها.",
          en: "Any information a program stores to use.",
        },
      },
      {
        term: "Data structure",
        definition: {
          ar: "هيكل بيانات: طريقة تنظيم البيانات وعملياتها.",
          en: "A way of organizing data and its operations.",
        },
      },
      {
        term: "List",
        definition: {
          ar: "قائمة: عناصر مرتبة بفهارس من 0.",
          en: "Ordered elements indexed from 0.",
        },
      },
      {
        term: "Variable",
        definition: {
          ar: "متغير: اسم مرتبط بقيمة.",
          en: "A name bound to a value.",
        },
      },
      {
        term: "Index",
        definition: {
          ar: "فهرس: موضع العنصر من بداية القائمة.",
          en: "An element's position from the list start.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Data Structures demo: your first list\nshopping = ["milk", "bread", "eggs"]\nshopping.append("rice")\nprint("items:", len(shopping))\nfor item in shopping:\n    print("-", item)',
    quiz: [
      {
        questionAr:
          "عندك مليون اسم وتريد إيجاد اسم واحد بسرعة كل مرة. ما الذي يصنع الفرق الأكبر؟",
        questionEn:
          "You have a million names and must find one quickly every time. What makes the biggest difference?",
        optionsAr: [
          "تنظيم البيانات في هيكل مناسب للبحث",
          "حاسوب أسرع قليلًا",
          "شاشة أكبر",
          "أسماء أقصر",
        ],
        optionsEn: [
          "Organizing data in a search-friendly structure",
          "A slightly faster computer",
          "A bigger screen",
          "Shorter names",
        ],
        answer: 0,
        explanationAr:
          "الهيكل المناسب يقلل عدد الخطوات جذريًا، لا مجرد تسريع كل خطوة.",
        explanationEn:
          "The right structure drastically cuts the number of steps, not just speeds each step.",
      },
      {
        questionAr: 'في tasks = ["read", "write"] ما قيمة tasks[0]؟',
        questionEn: 'In tasks = ["read", "write"], what is tasks[0]?',
        optionsAr: ["write", "read", "خطأ", "2"],
        optionsEn: ["write", "read", "An error", "2"],
        answer: 1,
        explanationAr: "الفهرس يبدأ من 0، فالأول رقمه 0.",
        explanationEn: "Indexing starts at 0, so the first item is number 0.",
      },
      {
        questionAr: 'ماذا تفعل علامة = في shopping = ["milk"]؟',
        questionEn: 'What does = do in shopping = ["milk"]?',
        optionsAr: [
          "تسأل هل يتساويان",
          "تحذف القائمة",
          "تحفظ القائمة في الاسم shopping",
          "تطبع القائمة",
        ],
        optionsEn: [
          "Asks whether they are equal",
          "Deletes the list",
          "Stores the list in the name shopping",
          "Prints the list",
        ],
        answer: 2,
        explanationAr: "= للحفظ، و== للسؤال عن التساوي.",
        explanationEn: "= stores; == asks about equality.",
      },
      {
        questionAr: "أي موقف يناسبه هيكل «الأقدم يُخدم أولًا»؟",
        questionEn: "Which situation fits an “oldest served first” structure?",
        optionsAr: [
          "زر التراجع",
          "بحث برقم الهاتف",
          "ترتيب أبجدي",
          "طابور طباعة الملفات",
        ],
        optionsEn: [
          "The Undo button",
          "Lookup by phone number",
          "Alphabetical order",
          "A file print queue",
        ],
        answer: 3,
        explanationAr: "الطابور يخدم بترتيب الوصول، كطابور الطباعة.",
        explanationEn: "A queue serves in arrival order, like a print queue.",
      },
    ],
  },
  {
    slug: "operations-and-cost-big-o",
    titleAr:
      "العمليات وكلفتها: عدّ الخطوات وBig-O بلغة بسيطة (Operations, Cost, and Big-O)",
    titleEn:
      "Operations and their cost: counting steps and Big-O in plain language",
    summaryAr:
      "قبل حفظ الهياكل، تعلّم كيف نحكم عليها: العملية (Operation) فعل كالبحث والإضافة، وكلفتها عدد الخطوات مع نمو عدد العناصر n. ستفهم O(1) وO(n) وO(log n) بأمثلة عددية لا بمعادلات مخيفة.",
    summaryEn:
      "Before memorizing structures, learn how to judge them: an operation is an action like searching or adding, and its cost is the number of steps as the element count n grows. You will understand O(1), O(n), and O(log n) with numbers, not scary equations.",
    duration: "80 دقيقة",
    source:
      "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/",
    prerequisitesAr: [
      "الدرس السابق: ما البيانات؟ ولماذا ننظّمها؟ أول قائمة في حياتك البرمجية (What Is Data? Your First List).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: What is data, and why organize it? Your first list.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "تعريف العملية وn وكلفة النمو.",
      "التمييز بين O(1) وO(n) وO(log n) وO(n²) بأعداد حقيقية.",
      "عدّ خطوات بحث خطي فعليًا في شيفرة.",
      "فهم أسوأ حالة (Worst Case) ومتوسط الحالة (Average Case).",
      "اختيار هيكل بحسب العملية الأكثر تكرارًا.",
    ],
    objectivesEn: [
      "Define operation, n, and growth cost.",
      "Distinguish O(1), O(n), O(log n), and O(n²) with real numbers.",
      "Actually count linear-search steps in code.",
      "Understand worst case and average case.",
      "Choose a structure by its most frequent operation.",
    ],
    explanationAr: [
      "العملية (Operation) هي فعل واحد نطلبه من الهيكل: ابحث عن اسم، أضف عنصرًا، احذف عنصرًا، اقرأ العنصر رقم 5. وn رمز يعني عدد العناصر الحالي؛ لو القائمة فيها 10 عناصر فـn=10، ولو مليون فـn=1,000,000. سؤال الكلفة: إذا كبرت n مئة ضعف، كم تكبر الخطوات؟",
      "ترميز Big-O طريقة مختصرة لوصف نمو الخطوات: O(1) تعني خطوات ثابتة مهما كبرت n، كقراءة عنصر بفهرسه. وO(n) تعني خطوات تنمو مع n، كفحص كل عنصر. وO(log n) تعني نموًا بطيئًا جدًا: كل مضاعفة لـn تضيف خطوة واحدة تقريبًا، كالبحث بتقسيم النطاق نصفًا. وO(n²) تعني انفجارًا: مضاعفة n تربّع الخطوات أربع مرات.",
      "نهتم عادة بأسوأ حالة (Worst Case): أطول ما قد تستغرقه العملية، لأنها ضمان لا يتجاوزه البرنامج. ومتوسط الحالة (Average Case) ما يحدث غالبًا. بحثك عن اسم في آخر القائمة أسوأ حالة، وفي منتصفها متوسط تقريبي. الحكم بهيكل دون معرفة عمليته المتكررة وكلفتها تخمين.",
      "الذاكرة كلفة أيضًا: هيكل يحفظ نسخًا إضافية يسرع البحث لكنه يستهلك مساحة. المقايضة (Trade-off) بين الوقت والذاكرة قلب تصميم الهياكل. القاعدة العملية: حدّد العملية الأكثر تكرارًا، واختر هيكلًا يجعلها رخيصة، واقبل غلاء عملية نادرة.",
    ],
    explanationEn: [
      "An operation is one action we ask of a structure: find a name, add an element, delete an element, read element number 5. The symbol n means the current element count; 10 items means n=10, a million means n=1,000,000. The cost question: if n grows a hundredfold, how much do the steps grow?",
      "Big-O notation is shorthand for how steps grow: O(1) means constant steps however large n grows, like reading by index. O(n) means steps grow with n, like checking every element. O(log n) means very slow growth: each doubling of n adds about one step, like searching by halving the range. O(n²) means explosion: doubling n quadruples the steps.",
      "We usually care about the worst case: the longest an operation may take, because it is a guarantee the program never exceeds. The average case is what usually happens. Finding a name at the list's end is worst case; in the middle, roughly average. Judging a structure without its frequent operation and cost is guessing.",
      "Memory is a cost too: a structure storing extra copies speeds search but consumes space. The time-versus-memory trade-off is the heart of structure design. The practical rule: identify the most frequent operation, choose a structure making it cheap, and accept an expensive rare operation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — عدّ خطوات البحث (Start here: counting search steps)",
          en: "Start here: an easy example first—counting search steps",
        },
        paragraphs: {
          ar: [
            "نبحث عن اسم في قائمة صغيرة ونعدّ كم اسمًا فحصنا حتى وجدناه. هذا العدّ هو بداية Big-O كلها.",
            'شرح سطرًا سطرًا: (1) قائمة أربعة أسماء. (2) target الاسم المطلوب. (3) steps عدّاد يبدأ صفرًا. (4) for تمر على كل اسم وتضعه في name. (5) steps += 1 تعني زد العدّاد واحدًا؛ += اختصار «اجمع واحفظ». (6) if تسأل: هل name يساوي المطلوب؟ == للسؤال لا للحفظ. (7) عند التساوي نعرض الخطوات. (8) break توقف التكرار فورًا فلا نفحص الباقي. جرّب target = "Omar" وستكون خطوة واحدة، و"Ziad" أربع خطوات.',
          ],
          en: [
            "We search for a name in a small list and count how many names we checked until found. This counting is the beginning of all Big-O.",
            'Line by line: (1) A list of four names. (2) target is the wanted name. (3) steps is a counter starting at zero. (4) for visits each name, placing it in name. (5) steps += 1 means increase the counter by one; += is shorthand for add-and-store. (6) if asks: does name equal the target? == asks, not stores. (7) On equality we show the steps. (8) break stops the loop immediately so we skip the rest. Try target = "Omar" for one step and "Ziad" for four.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Omar", "Lina", "Yusuf", "Ziad"]\ntarget = "Yusuf"\nsteps = 0\nfor name in names:\n    steps += 1\n    if name == target:\n        print("found in", steps, "steps")\n        break',
          explanation: {
            ar: "بحث خطي مع عدّاد خطوات صريح.",
            en: "Linear search with an explicit step counter.",
          },
          expectedOutput: "found in 3 steps",
        },
        table: {
          title: {
            ar: "قرار: أي نمو يناسب أي عملية؟ (Decision: which growth fits which operation?)",
            en: "Decision: which growth fits which operation?",
          },
          headers: {
            ar: ["النمو", "معناه عند n=1,000,000", "مثال"],
            en: ["Growth", "Meaning at n=1,000,000", "Example"],
          },
          rows: [
            {
              cellsAr: ["O(1)", "خطوة ثابتة", "قراءة بفهرس"],
              cellsEn: ["O(1)", "Constant step", "Read by index"],
            },
            {
              cellsAr: ["O(log n)", "نحو 20 خطوة", "بحث ثنائي مرتب"],
              cellsEn: ["O(log n)", "About 20 steps", "Sorted binary search"],
            },
            {
              cellsAr: ["O(n)", "حتى مليون خطوة", "فحص كل عنصر"],
              cellsEn: ["O(n)", "Up to a million steps", "Check every element"],
            },
            {
              cellsAr: ["O(n²)", "تريليون خطوة", "مقارنة كل زوج"],
              cellsEn: ["O(n²)", "A trillion steps", "Compare every pair"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: جرّب الأطراف",
            en: "Tip: test the extremes",
          },
          body: {
            ar: "اختبر دائمًا أول عنصر وآخر عنصر وعنصرًا غير موجود؛ هذه الحالات الحدّية (Edge Cases) تكشف الكلفة والأخطاء معًا.",
            en: "Always test the first element, the last, and a missing one; these edge cases reveal both cost and bugs.",
          },
        },
      },
      {
        title: {
          ar: "من العدّ إلى الحكم: مضاعفة n (From counting to judgment: doubling n)",
          en: "From counting to judgment: doubling n",
        },
        paragraphs: {
          ar: [
            "لو بحث خطي في 100 عنصر يفحص حتى 100، ففي 200 يفحص حتى 200: تضاعفت الخطوات مع n، فهو O(n). ولو بحث يقسّم النطاق نصفًا: 100 عنصر يحتاج نحو 7 خطوات، و200 نحو 8 فقط: خطوة إضافية واحدة، فهو O(log n). الفرق يظهر عند الكبر لا عند الصغر.",
            "شرح سطرًا سطرًا: (1) قائمة أحجام نجرّبها. (2) for تمر على كل حجم في n. (3) نعرض الحجم وخطوات البحث الخطي الأسوأ وهي n نفسها. لاحظ أننا لا نبني قوائم فعلية؛ نحسب النمو فقط. جرّب إضافة 1000000 ولاحظ القفزة.",
          ],
          en: [
            "If linear search over 100 items checks up to 100, over 200 it checks up to 200: steps doubled with n, so O(n). A halving search: 100 items need about 7 steps, 200 about 8 only—one extra step—so O(log n). The difference shows at scale, not when small.",
            "Line by line: (1) A list of sizes to try. (2) for visits each size in n. (3) We show the size and worst linear steps, which equal n itself. Note we build no real lists; we compute growth only. Add 1000000 and watch the jump.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'sizes = [10, 100, 1000, 10000]\nfor n in sizes:\n    print(n, "items -> up to", n, "checks")',
          explanation: {
            ar: "نمو خطي: الخطوات تساوي n في أسوأ حالة.",
            en: "Linear growth: steps equal n in the worst case.",
          },
          expectedOutput:
            "10 items -> up to 10 checks\n100 items -> up to 100 checks\n1000 items -> up to 1000 checks\n10000 items -> up to 10000 checks",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الثوابت تُهمل في Big-O",
            en: "Note: constants are ignored in Big-O",
          },
          body: {
            ar: "فحص عنصرين لكل عنصر هو 2n خطوة لكنه يبقى O(n)؛ Big-O يصف شكل النمو لا العدد الدقيق. عند الأحجام الصغيرة قد يفوز الأبسط رغم نموّه الأكبر.",
            en: "Checking two things per element is 2n steps but still O(n); Big-O describes growth shape, not exact count. At small sizes the simpler option may win despite bigger growth.",
          },
        },
      },
      {
        title: {
          ar: "العملية المتكررة تقود الاختيار (The frequent operation drives the choice)",
          en: "The frequent operation drives the choice",
        },
        paragraphs: {
          ar: [
            "تطبيق جهات اتصال يبحث بالاسم ألف مرة ويضيف مرة؛ اختر هيكل بحث سريع ولو غلت الإضافة. ومشغّل أغانٍ يقرأ بالترتيب دائمًا؛ القائمة البسيطة تكفي. لا يوجد «أفضل هيكل» مطلقًا، بل أنسب هيكل لعملياتك وبياناتك.",
            "شرح سطرًا سطرًا: (1) قاموس صغير يربط عملية بعدد مراتها اليومية؛ القاموس (Dictionary) مفتاح وقيمة وسنفصّله لاحقًا، الآن اقرأه كجدول. (2) for تمر على أزواج المفتاح والقيمة بـitems. (3) نعرض كل عملية وعددها. الأكثر تكرارًا هنا البحث، فهو ما يجب أن يكون رخيصًا.",
          ],
          en: [
            "A contacts app searches by name a thousand times and adds once; choose fast search even if adding is pricey. A music player always reads in order; a simple list suffices. There is no absolute “best structure”, only the best fit for your operations and data.",
            "Line by line: (1) A small dictionary mapping an operation to its daily count; a dictionary is key-and-value and gets its own lesson—for now read it as a table. (2) for visits key-value pairs via items. (3) We show each operation and count. Search is most frequent here, so it must be cheap.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'usage = {"search": 1000, "add": 5, "delete": 2}\nfor operation, count in usage.items():\n    print(operation, count)',
          explanation: {
            ar: "عدّ تكرار العمليات قبل اختيار الهيكل.",
            en: "Count operation frequency before choosing a structure.",
          },
          expectedOutput: "search 1000\nadd 5\ndelete 2",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: لا تحسّن ما لا يُستعمل",
            en: "Warning: do not optimize what is unused",
          },
          body: {
            ar: "تسريع عملية تحدث مرة في الشهر على حساب عملية تحدث كل ثانية مقايضة خاسرة مهما بدت ذكية.",
            en: "Speeding a monthly operation at the expense of a per-second one is a losing trade however clever it looks.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الحكم بالسرعة على بيانات صغيرة",
          en: "Mistake: judging speed on tiny data",
        },
        body: {
          ar: "كل شيء سريع مع 10 عناصر. احكم بالنمو عند 10,000 و1,000,000 لا بانطباع التجربة الأولى.",
          en: "Everything is fast with 10 items. Judge by growth at 10,000 and 1,000,000, not first-trial impressions.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اعتبار O(1) تعني فوريًا دائمًا",
          en: "Mistake: thinking O(1) means instant",
        },
        body: {
          ar: "O(1) تعني ثابتًا لا صفرًا؛ عملية ثابتة قد تكون بطيئة بذاتها كقراءة قرص، لكنها لا تسوء مع نمو n.",
          en: "O(1) means constant, not zero; a constant operation can itself be slow, like a disk read, but it does not worsen as n grows.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان كلفة الذاكرة",
          en: "Mistake: forgetting memory cost",
        },
        body: {
          ar: "هيكل أسرع بذاكرة مضاعفة قد يفشل على هاتف ضعيف. الوقت والذاكرة معًا في الحكم.",
          en: "A faster structure using double memory may fail on a weak phone. Time and memory both count.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطوات بحث غير موجود",
          en: "Exercise: steps for a missing name",
        },
        prompt: {
          ar: "عدّل مثال البحث ليبحث عن اسم غير موجود واعرض الخطوات ورسالة عدم الوجود.",
          en: "Modify the search example to seek a missing name and show steps plus a not-found message.",
        },
        requirements: {
          ar: [
            "استعمل متغير found يبدأ False.",
            "False تعني «لا» وTrue تعني «نعم».",
          ],
          en: [
            "Use a found variable starting False.",
            "False means no, True means yes.",
          ],
        },
        hint: {
          ar: "بعد التكرار، if not found تعني لم نجده.",
          en: "After the loop, if not found means we did not find it.",
        },
        solution: {
          language: "python",
          code: 'names = ["Omar", "Lina", "Yusuf"]\ntarget = "Maha"\nsteps = 0\nfound = False\nfor name in names:\n    steps += 1\n    if name == target:\n        found = True\n        break\nprint("found:", found, "steps:", steps)',
          explanation: {
            ar: "بحث كامل بلا نتيجة يفحص الكل.",
            en: "A fruitless search checks everything.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نمو تربيعي",
          en: "Exercise: quadratic growth",
        },
        prompt: {
          ar: "اعرض n وn*n للأحجام 10 و100 و1000 ولاحظ قفزة المقارنة الزوجية.",
          en: "Show n and n*n for sizes 10, 100, 1000 and observe the pairwise-comparison jump.",
        },
        requirements: {
          ar: ["* تعني ضربًا."],
          en: ["* means multiplication."],
        },
        hint: {
          ar: "مضاعفة n تربّع الناتج أربع مرات.",
          en: "Doubling n quadruples the result.",
        },
        solution: {
          language: "python",
          code: "for n in [10, 100, 1000]:\n    print(n, n * n)",
          explanation: {
            ar: "نمو O(n²) ينفجر سريعًا.",
            en: "O(n²) growth explodes quickly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "العملية فعل، وn عدد العناصر، والكلفة نمو الخطوات مع n.",
      "O(1) ثابت، وO(n) خطي، وO(log n) بطيء النمو، وO(n²) منفجر.",
      "أسوأ حالة ضمان، ومتوسط الحالة ما يحدث غالبًا.",
      "اختر الهيكل لعمليتك الأكثر تكرارًا.",
      "الوقت والذاكرة مقايضة دائمة.",
    ],
    takeawaysEn: [
      "An operation is an action, n is element count, cost is step growth with n.",
      "O(1) constant, O(n) linear, O(log n) slow growth, O(n²) explosive.",
      "Worst case is a guarantee; average case is typical.",
      "Choose the structure for your most frequent operation.",
      "Time and memory are a permanent trade-off.",
    ],
    glossary: [
      {
        term: "Operation",
        definition: {
          ar: "عملية: فعل كبحث أو إضافة أو حذف.",
          en: "An action like search, add, or delete.",
        },
      },
      {
        term: "Big-O",
        definition: {
          ar: "ترميز نمو الخطوات مع حجم البيانات.",
          en: "Notation for step growth with data size.",
        },
      },
      {
        term: "Worst case",
        definition: {
          ar: "أسوأ حالة: أطول كلفة ممكنة.",
          en: "The longest possible cost.",
        },
      },
      {
        term: "Trade-off",
        definition: {
          ar: "مقايضة: مكسب مقابل خسارة كوقت مقابل ذاكرة.",
          en: "A gain against a loss, like time versus memory.",
        },
      },
      {
        term: "Edge case",
        definition: {
          ar: "حالة حدّية: طرف أو غياب أو فراغ.",
          en: "An extreme, missing, or empty situation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — counting search steps\nnames = ["Omar", "Lina", "Yusuf", "Ziad", "Maha"]\nfor target in ["Omar", "Maha", "Nour"]:\n    steps = 0\n    for name in names:\n        steps += 1\n        if name == target:\n            break\n    print(target, "checked", steps)',
    quiz: [
      {
        questionAr: "قراءة العنصر رقم 5000 بفهرسه في مصفوفة: كلفتها؟",
        questionEn: "Reading element 5000 by index in an array: its cost?",
        optionsAr: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
        optionsEn: ["O(n)", "O(1)", "O(n²)", "O(log n)"],
        answer: 1,
        explanationAr: "الفهرس يقود مباشرة للموضع مهما كبرت n.",
        explanationEn:
          "The index leads straight to the position however large n.",
      },
      {
        questionAr: "بحث يفحص كل عنصر في 1,000,000 عنصر، أسوأ خطواته؟",
        questionEn:
          "A search checking every one of 1,000,000 elements: worst steps?",
        optionsAr: ["20", "1", "1,000,000", "2,000,000,000"],
        optionsEn: ["20", "1", "1,000,000", "2,000,000,000"],
        answer: 2,
        explanationAr: "الفحص الكامل O(n) فيساوي n في الأسوأ.",
        explanationEn: "Full checking is O(n), equal to n at worst.",
      },
      {
        questionAr:
          "تطبيق يبحث بالاسم 1000 مرة يوميًا ويضيف 5 مرات. أولوية الاختيار؟",
        questionEn:
          "An app searches by name 1000 times daily, adds 5 times. Choice priority?",
        optionsAr: ["إضافة رخيصة", "حذف رخيص", "ذاكرة أقل فقط", "بحث رخيص"],
        optionsEn: [
          "Cheap adding",
          "Cheap deleting",
          "Less memory only",
          "Cheap searching",
        ],
        answer: 3,
        explanationAr: "العملية الأكثر تكرارًا يجب أن تكون الأرخص.",
        explanationEn: "The most frequent operation must be the cheapest.",
      },
      {
        questionAr: "ماذا يعني O(log n) عمليًا عند مضاعفة n؟",
        questionEn: "What does O(log n) mean when n doubles?",
        optionsAr: [
          "تزيد خطوة واحدة تقريبًا",
          "تتضاعف الخطوات",
          "تتربع الخطوات",
          "تنقص الخطوات",
        ],
        optionsEn: [
          "About one extra step",
          "Steps double",
          "Steps quadruple",
          "Steps decrease",
        ],
        answer: 0,
        explanationAr: "التقسيم نصفًا يضيف خطوة لكل مضاعفة.",
        explanationEn: "Halving adds one step per doubling.",
      },
    ],
  },
  {
    slug: "arrays-and-indexes",
    titleAr: "المصفوفات والفهارس: رفّ مرقّم في الذاكرة (Arrays and Indexes)",
    titleEn: "Arrays and indexes: a numbered shelf in memory",
    summaryAr:
      "المصفوفة (Array) عناصر متجاورة في الذاكرة بفهارس متتالية، لذا قراءة أي عنصر بفهرسه خطوة واحدة O(1). ستتعلم القراءة والتعديل والمرور والبحث، ولماذا الإدراج في المنتصف مكلف.",
    summaryEn:
      "An array is elements side by side in memory with consecutive indexes, so reading any element by index is one step, O(1). You will learn reading, updating, traversing, and searching, and why inserting in the middle is costly.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "الدرس السابق: العمليات وكلفتها: عدّ الخطوات وBig-O بلغة بسيطة (Operations, Cost, and Big-O).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Operations and their cost: counting steps and Big-O in plain language.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "شرح تجاور المصفوفة في الذاكرة وسبب O(1) للقراءة.",
      "قراءة وتعديل عناصر بالفهرس والسالب منه.",
      "المرور (Traversal) على كل العناصر وحساب مجموع وأكبر قيمة.",
      "بحث خطي وثنائي في مصفوفة مرتبة.",
      "تفسير كلفة الإدراج والحذف في المنتصف.",
    ],
    objectivesEn: [
      "Explain array contiguity in memory and why reads are O(1).",
      "Read and update elements by index, including negative.",
      "Traverse all elements, computing sum and maximum.",
      "Linear and binary search in a sorted array.",
      "Explain middle insertion and deletion cost.",
    ],
    explanationAr: [
      "تخيّل رفًا مرقّم الخانات: خانة 0 وخانة 1 وخانة 2 متجاورة. المصفوفة (Array) كذلك في ذاكرة الحاسوب: عناصر متجاورة، وكل خانة بحجم ثابت، فيحسب الحاسوب موضع الخانة رقم k بضرب k في حجم الخانة وإضافته لبداية الرف — حساب واحد مهما كبر k. لهذا قراءة scores[5000] كقراءة scores[0] سرعةً: O(1).",
      "في Python، القائمة (List) مصفوفة ديناميكية في داخلها: خانات متجاورة تحمل مراجع (References) أي عناوين القيم لا القيم نفسها غالبًا. المرجع سهم يشير لمكان القيمة. هذا يسمح بخلط أنواع في قائمة واحدة، ويجعل نسخ القائمة نسخ أسهم لا نسخ قيم — تفصيل يهم عند التعديل.",
      "قوة المصفوفة في القراءة بالفهرس والمرور المتتالي السريع لأن العناصر متجاورة فيقرأها المعالج دفعات في ذاكرته المؤقتة (Cache). ضعفها الإدراج والحذف في المنتصف: إدخال عنصر عند الفهرس 2 يزيح كل ما بعده خانة لليمين، حذفٌ يزيح لليسار — حتى n إزاحة، أي O(n).",
      "البحث في مصفوفة غير مرتبة خطي O(n). فإن كانت مرتبة، البحث الثنائي (Binary Search) يقارن بالمنتصف ويستبعد نصفًا كل مرة: O(log n). شرطه الترتيب؛ تطبيقه على غير مرتب يعطي إجابات خاطئة بثقة. الترتيب استثمار يدفع مرة ويوفّر في كل بحث.",
    ],
    explanationEn: [
      "Imagine a shelf with numbered slots: slot 0, slot 1, slot 2 side by side. An array is that in computer memory: adjacent elements, each slot fixed size, so the computer computes slot k's position by multiplying k by slot size and adding the shelf start—one calculation however large k. Hence scores[5000] reads as fast as scores[0]: O(1).",
      "In Python, a list is internally a dynamic array: adjacent slots holding references—addresses of values rather than the values themselves, usually. A reference is an arrow pointing to a value's location. This allows mixed types in one list and makes copying a list copy arrows, not values—a detail that matters when editing.",
      "An array's strength is index reading and fast sequential traversal because adjacent elements are read by the processor in batches into its cache. Its weakness is middle insertion and deletion: inserting at index 2 shifts everything after it one slot right; deleting shifts left—up to n shifts, O(n).",
      "Searching an unsorted array is linear, O(n). If sorted, binary search compares with the middle and discards half each time: O(log n). Its condition is sortedness; applying it unsorted gives confidently wrong answers. Sorting is an investment paid once, saving on every search.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — درجات على رفّ (Start here: grades on a shelf)",
          en: "Start here: an easy example first—grades on a shelf",
        },
        paragraphs: {
          ar: [
            "أربع درجات في قائمة، نقرأ أولها وثالثها وآخرها. الفهرس يبدأ من 0، و-1 يعني الأخير.",
            "شرح سطرًا سطرًا: (1) scores قائمة أرقام بلا تنصيص لأنها أعداد لا نصوص. (2) scores[0] أول درجة 80. (3) scores[2] ثالث درجة لأن العدّ 0،1،2. (4) scores[-1] آخر درجة 95؛ السالب يعدّ من النهاية. غيّر درجة ولاحظ أن الفهارس لا تتغير، القيم فقط.",
          ],
          en: [
            "Four grades in a list; we read the first, third, and last. Indexing starts at 0, and -1 means the last.",
            "Line by line: (1) scores is a list of numbers without quotes because they are numbers, not text. (2) scores[0] is the first grade, 80. (3) scores[2] is the third because counting goes 0,1,2. (4) scores[-1] is the last grade, 95; negatives count from the end. Change a grade and note indexes stay, only values change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "scores = [80, 90, 70, 95]\nprint(scores[0])\nprint(scores[2])\nprint(scores[-1])",
          explanation: {
            ar: "قراءة بالفهرس الموجب والسالب.",
            en: "Reading by positive and negative index.",
          },
          expectedOutput: "80\n70\n95",
        },
        table: {
          title: {
            ar: "قرار: أي عملية رخيصة في المصفوفة؟ (Decision: which operation is cheap in an array?)",
            en: "Decision: which operation is cheap in an array?",
          },
          headers: {
            ar: ["العملية", "الكلفة", "لماذا"],
            en: ["Operation", "Cost", "Why"],
          },
          rows: [
            {
              cellsAr: ["قراءة بفهرس", "O(1)", "حساب موضع مباشر"],
              cellsEn: ["Read by index", "O(1)", "Direct position calculation"],
            },
            {
              cellsAr: ["تعديل بفهرس", "O(1)", "كتابة في خانة معلومة"],
              cellsEn: ["Update by index", "O(1)", "Write to a known slot"],
            },
            {
              cellsAr: ["بحث بلا ترتيب", "O(n)", "فحص متتالٍ"],
              cellsEn: ["Unsorted search", "O(n)", "Sequential checking"],
            },
            {
              cellsAr: ["إدراج في المنتصف", "O(n)", "إزاحة ما بعد الموضع"],
              cellsEn: [
                "Middle insertion",
                "O(n)",
                "Shifting everything after",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ارسم الخانات",
            en: "Tip: draw the slots",
          },
          body: {
            ar: "ارسم على ورقة خانات مرقمة وضع القيم فيها؛ نصف أخطاء الفهارس يختفي حين ترى الرفّ.",
            en: "Draw numbered slots on paper and place values in them; half of index errors vanish when you see the shelf.",
          },
        },
      },
      {
        title: {
          ar: "المرور والتعديل: أكبر درجة (Traversal and update: the highest grade)",
          en: "Traversal and update: the highest grade",
        },
        paragraphs: {
          ar: [
            "المرور (Traversal) زيارة كل عنصر مرة. به نحسب أكبر درجة دون دالة جاهزة، لترى الآلية التي تخفيها max.",
            "شرح سطرًا سطرًا: (1) درجات. (2) best يبدأ بأول درجة افتراضًا. (3) for تمر على كل درجة في score. (4) if تسأل هل score أكبر من best؟ > تعني أكبر من. (5) عندها best تأخذ score. (6) نعرض الأكبر. جرّب وضع 99 أولًا ولاحظ أن best لا يتغير بعدها.",
          ],
          en: [
            "Traversal visits every element once. With it we compute the highest grade without a ready function, to see the mechanism max hides.",
            "Line by line: (1) Grades. (2) best starts as the first grade by assumption. (3) for visits each grade in score. (4) if asks whether score exceeds best; > means greater than. (5) Then best takes score. (6) We show the maximum. Put 99 first and note best never changes after.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'scores = [80, 90, 70, 95]\nbest = scores[0]\nfor score in scores:\n    if score > best:\n        best = score\nprint("best:", best)',
          explanation: {
            ar: "مرور كامل لحساب القيمة العظمى.",
            en: "Full traversal computing the maximum.",
          },
          expectedOutput: "best: 95",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: قائمة فارغة",
            en: "Warning: empty list",
          },
          body: {
            ar: "scores[0] على قائمة فارغة خطأ IndexError. تحقق من len أولًا أو ابدأ best بقيمة محايدة مناسبة.",
            en: "scores[0] on an empty list raises IndexError. Check len first or start best with a suitable neutral value.",
          },
        },
      },
      {
        title: {
          ar: "بحث ثنائي في مصفوفة مرتبة (Binary search in a sorted array)",
          en: "Binary search in a sorted array",
        },
        paragraphs: {
          ar: [
            "أسماء مرتبة أبجديًا: نقارن بالمنتصف، فإن كان المطلوب أصغر بحثنا يسارًا وإلا يمينًا. كل خطوة تستبعد نصفًا.",
            "شرح سطرًا سطرًا: (1) أسماء مرتبة. (2) المطلوب. (3) lo وhi حدّا نطاق البحث: البداية والنهاية. (4) while تعني كرّر ما دام الشرط صحيحًا؛ <= تعني أصغر أو يساوي. (5) mid منتصف النطاق؛ // قسمة صحيحة بلا كسور. (6) إن تساوى المنتصف والمطلوب نعرض موضعه. (7) break توقف. (8) elif تعني وإلا إن كان اسم المنتصف أصغر أبجديًا فالمطلوب يمينًا. (9) نحرّك lo بعد المنتصف. (10) else تعني الباقي: المطلوب يسارًا. (11) نحرّك hi قبل المنتصف.",
          ],
          en: [
            "Alphabetically sorted names: compare with the middle; if the target is smaller search left, else right. Each step discards half.",
            "Line by line: (1) Sorted names. (2) The target. (3) lo and hi bound the search range: start and end. (4) while means repeat while the condition holds; <= means less-or-equal. (5) mid is the range middle; // is integer division without fractions. (6) If middle equals target, show its position. (7) break stops. (8) elif means else-if the middle name is alphabetically smaller, target is right. (9) Move lo past the middle. (10) else is the remaining case: target is left. (11) Move hi before the middle.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'names = ["Lina", "Maha", "Omar", "Yusuf", "Ziad"]\ntarget = "Yusuf"\nlo, hi = 0, len(names) - 1\nwhile lo <= hi:\n    mid = (lo + hi) // 2\n    if names[mid] == target:\n        print("found at", mid)\n        break\n    elif names[mid] < target:\n        lo = mid + 1\n    else:\n        hi = mid - 1',
          explanation: {
            ar: "بحث ثنائي يستبعد نصف النطاق كل خطوة.",
            en: "Binary search discards half the range each step.",
          },
          expectedOutput: "found at 3",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: الترتيب شرط لا اقتراح",
            en: "Note: sortedness is a condition, not a suggestion",
          },
          body: {
            ar: "بحث ثنائي على قائمة غير مرتبة قد يعلن غياب عنصر موجود. رتّب أولًا أو ابحث خطيًا.",
            en: "Binary search on an unsorted list may declare a present element missing. Sort first or search linearly.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فهرس خارج النطاق",
          en: "Mistake: index out of range",
        },
        body: {
          ar: "آخر فهرس len-1. طلب len نفسه خطأ شائع لأن العدّ يبدأ صفرًا.",
          en: "The last index is len-1. Asking for len itself is a common error because counting starts at zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل القائمة أثناء المرور عليها",
          en: "Mistake: modifying a list while traversing it",
        },
        body: {
          ar: "حذف عناصر أثناء for يتخطى عناصر. مرّ على نسخة أو اجمع ما ستحذفه ثم احذف بعد التكرار.",
          en: "Deleting during for skips elements. Traverse a copy or collect deletions and apply after the loop.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظنّ الإدراج في المنتصف رخيصًا",
          en: "Mistake: assuming middle insertion is cheap",
        },
        body: {
          ar: "insert عند البداية يزيح كل العناصر. لو إدراجك دائمًا في المقدمة، هيكل آخر أنسب كالقائمة المرتبطة أو deque.",
          en: "insert at the start shifts every element. If you always insert at the front, another structure fits better, like a linked list or deque.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: عدّل درجة واعرض المجموع",
          en: "Exercise: update a grade and show the sum",
        },
        prompt: {
          ar: "غيّر ثاني درجة إلى 100 ثم اعرض القائمة ومجموعها.",
          en: "Change the second grade to 100, then show the list and its sum.",
        },
        requirements: {
          ar: ["التعديل بفهرس: scores[1] = 100."],
          en: ["Update by index: scores[1] = 100."],
        },
        hint: {
          ar: "الفهرس 1 هو العنصر الثاني.",
          en: "Index 1 is the second element.",
        },
        solution: {
          language: "python",
          code: "scores = [80, 90, 70, 95]\nscores[1] = 100\nprint(scores)\nprint(sum(scores))",
          explanation: {
            ar: "تعديل O(1) ومجموع بمرور.",
            en: "O(1) update and traversal sum.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّ الناجحين",
          en: "Exercise: count passing grades",
        },
        prompt: {
          ar: "عدّ كم درجة 60 فأكثر بمرور وعدّاد.",
          en: "Count how many grades are 60 or more with traversal and a counter.",
        },
        requirements: {
          ar: ["ابدأ العدّاد صفرًا.", "زيديه عند تحقق الشرط."],
          en: [
            "Start the counter at zero.",
            "Increment when the condition holds.",
          ],
        },
        hint: {
          ar: ">= تعني أكبر أو يساوي.",
          en: ">= means greater-or-equal.",
        },
        solution: {
          language: "python",
          code: 'scores = [80, 45, 70, 95, 59]\npassed = 0\nfor score in scores:\n    if score >= 60:\n        passed += 1\nprint("passed:", passed)',
          explanation: {
            ar: "عدّ شرطي بمرور واحد.",
            en: "Conditional counting in one traversal.",
          },
        },
      },
    ],
    takeawaysAr: [
      "المصفوفة خانات متجاورة مرقمة، قراءتها بفهرس O(1).",
      "قائمة Python مصفوفة ديناميكية من المراجع.",
      "الإدراج والحذف في المنتصف إزاحة O(n).",
      "البحث الثنائي O(log n) بشرط الترتيب.",
      "المرور يزور كل عنصر مرة لحساب أو عدّ.",
    ],
    takeawaysEn: [
      "An array is adjacent numbered slots; index reads are O(1).",
      "A Python list is a dynamic array of references.",
      "Middle insertion and deletion shift: O(n).",
      "Binary search is O(log n) given sortedness.",
      "Traversal visits each element once to compute or count.",
    ],
    glossary: [
      {
        term: "Array",
        definition: {
          ar: "مصفوفة: عناصر متجاورة بفهارس متتالية.",
          en: "Adjacent elements with consecutive indexes.",
        },
      },
      {
        term: "Reference",
        definition: {
          ar: "مرجع: سهم لعنوان قيمة في الذاكرة.",
          en: "An arrow to a value's memory address.",
        },
      },
      {
        term: "Traversal",
        definition: {
          ar: "مرور: زيارة كل عنصر مرة.",
          en: "Visiting every element once.",
        },
      },
      {
        term: "Binary search",
        definition: {
          ar: "بحث ثنائي: استبعاد نصف مرتب كل خطوة.",
          en: "Discarding half a sorted range each step.",
        },
      },
      {
        term: "Cache",
        definition: {
          ar: "ذاكرة مؤقتة سريعة قرب المعالج.",
          en: "Fast memory near the processor.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — array reads and traversal\nscores = [80, 90, 70, 95]\nprint("first:", scores[0], "last:", scores[-1])\nprint("average:", sum(scores) / len(scores))\nprint("best:", max(scores))',
    quiz: [
      {
        questionAr: "لماذا قراءة scores[5000] سريعة كقراءة scores[0]؟",
        questionEn: "Why is scores[5000] as fast as scores[0]?",
        optionsAr: [
          "لأن القائمة قصيرة",
          "لأن Python يخمن",
          "لأن الموضع يُحسب مباشرة من الفهرس",
          "لأن الدرجات متشابهة",
        ],
        optionsEn: [
          "Because the list is short",
          "Because Python guesses",
          "Because position is computed directly from the index",
          "Because grades are similar",
        ],
        answer: 2,
        explanationAr: "التجاور وحجم الخانة الثابت يجعلان الحساب خطوة واحدة.",
        explanationEn: "Adjacency and fixed slot size make it one calculation.",
      },
      {
        questionAr: "إدراج عنصر في بداية مصفوفة من مليون عنصر: الكلفة؟",
        questionEn: "Inserting at the start of a million-element array: cost?",
        optionsAr: ["O(1)", "O(log n)", "صفر", "O(n) إزاحة للكل"],
        optionsEn: ["O(1)", "O(log n)", "Zero", "O(n) shifting all"],
        answer: 3,
        explanationAr: "كل عنصر يتحرك خانة لليمين.",
        explanationEn: "Every element moves one slot right.",
      },
      {
        questionAr: "بحث ثنائي على قائمة غير مرتبة: المشكلة؟",
        questionEn: "Binary search on an unsorted list: the problem?",
        optionsAr: [
          "قد يفوّت عنصرًا موجودًا",
          "بطيء فقط",
          "يحذف عناصر",
          "يحتاج ذاكرة مضاعفة",
        ],
        optionsEn: [
          "May miss a present element",
          "Only slow",
          "Deletes elements",
          "Needs double memory",
        ],
        answer: 0,
        explanationAr: "استبعاد النصف يعتمد على الترتيب.",
        explanationEn: "Discarding half relies on sortedness.",
      },
      {
        questionAr: "ما آخر فهرس في قائمة من 7 عناصر؟",
        questionEn: "What is the last index in a 7-element list?",
        optionsAr: ["7", "6", "0", "-7"],
        optionsEn: ["7", "6", "0", "-7"],
        answer: 1,
        explanationAr: "الفهارس من 0 إلى len-1 أي 6.",
        explanationEn: "Indexes run 0 to len-1, i.e. 6.",
      },
    ],
  },
  {
    slug: "dynamic-arrays-list-growth",
    titleAr:
      "المصفوفات الديناميكية: كيف تكبر قائمة Python؟ (Dynamic Arrays: How a Python List Grows)",
    titleEn: "Dynamic arrays: how a Python list grows",
    summaryAr:
      "المصفوفة الثابتة لا تكبر، فالقائمة الديناميكية (Dynamic Array) تحجز سعة (Capacity) إضافية وتنسخ لرفّ أكبر عند الامتلاء. ستفهم append المُستهلَكة (Amortized) والتقطيع (Slicing) والنسخ والسلاسل النصية.",
    summaryEn:
      "A fixed array cannot grow, so a dynamic array reserves extra capacity and copies to a bigger shelf when full. You will understand amortized append, slicing, copying, and strings.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "الدرس السابق: المصفوفات والفهارس: رفّ مرقّم في الذاكرة (Arrays and Indexes).",
      "أمثلة Python قصيرة تُشرح سطرًا سطرًا؛ غيّر قيمة واحدة في كل مثال ولاحظ الفرق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Arrays and indexes: a numbered shelf in memory.",
      "Short Python examples explained line by line; change one value in each and observe the difference.",
    ],
    objectivesAr: [
      "التمييز بين الحجم (Size) والسعة (Capacity).",
      "شرح نمو القائمة بالنسخ المضاعف وكلفة append المستهلَكة.",
      "استعمال التقطيع وفهم أنه ينسخ.",
      "التمييز بين إسناد اسم ونسخ قائمة فعليًا.",
      "معرفة أن النص (String) مصفوفة حروف غير قابلة للتعديل.",
    ],
    objectivesEn: [
      "Distinguish size from capacity.",
      "Explain doubling growth and amortized append cost.",
      "Use slicing and understand it copies.",
      "Distinguish aliasing a name from truly copying a list.",
      "Know a string is an immutable array of characters.",
    ],
    explanationAr: [
      "المصفوفة الكلاسيكية ثابتة الحجم: رفّ من 4 خانات لا يقبل خامسًا. القائمة الديناميكية (Dynamic Array) تحلها بحجز سعة (Capacity) أكبر من الحجم (Size) الحالي: رفّ 8 خانات فيه 5 عناصر و3 فارغة جاهزة. الإضافة في النهاية تملأ خانة فارغة: O(1) غالبًا.",
      "عند امتلاء السعة، تحجز القائمة رفًا أكبر — غالبًا ضعفًا تقريبًا — وتنسخ كل العناصر إليه ثم تحرر القديم. تلك الإضافة الواحدة O(n)، لكنها نادرة: بين نسختين إضافات رخيصة كثيرة. المتوسط على المدى الطويل ثابت، ونسميه كلفة مستهلَكة (Amortized Cost): O(1) مستهلَكة لـappend.",
      "التقطيع (Slicing) scores[1:3] يصنع قائمة جديدة من الفهرس 1 حتى قبل 3. هو نسخ O(k) بعدد المقطوع، وتعديل النسخة لا يمس الأصل. أما b = a فلا ينسخ؛ اسم ثانٍ للقائمة نفسها (Aliasing)، وتعديل b يظهر في a. والنسخ الصريح a.copy() أو a[:] يصنع رفًا جديدًا بأسهم جديدة لقيم نفسها — نسخ سطحي (Shallow Copy).",
      "النص (String) في Python مصفوفة حروف غير قابلة للتعديل (Immutable): word[0] قراءة مسموحة، وتغيير حرف في مكانه ممنوع؛ تصنع نصًا جديدًا. عدم القابلية يجعل النص آمنًا كمفتاح قاموس لاحقًا، ويجعل وصل نصوص كثيرة بـ+ في تكرار مكلفًا؛ الأفضل جمعها في قائمة ثم join مرة واحدة.",
    ],
    explanationEn: [
      "A classic array is fixed-size: a 4-slot shelf takes no fifth item. A dynamic array solves this by reserving capacity larger than current size: an 8-slot shelf holding 5 items with 3 empty ready. Appending fills an empty slot: usually O(1).",
      "When capacity fills, the list reserves a bigger shelf—roughly double—and copies all elements, freeing the old. That one append is O(n), but rare: many cheap appends occur between copies. The long-run average is constant, called amortized cost: append is amortized O(1).",
      "Slicing scores[1:3] makes a new list from index 1 up to before 3. It copies O(k) for k sliced items, and editing the copy does not touch the original. But b = a does not copy; it is a second name for the same list (aliasing), and editing b shows in a. Explicit a.copy() or a[:] makes a new shelf with new arrows to the same values—a shallow copy.",
      "A Python string is an immutable array of characters: word[0] reading is allowed, changing a character in place is forbidden; you make a new string. Immutability makes strings safe as dictionary keys later, and makes joining many strings with + in a loop costly; better collect in a list and join once.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قائمة تكبر (Start here: a growing list)",
          en: "Start here: an easy example first—a growing list",
        },
        paragraphs: {
          ar: [
            "نبدأ بقائمة فارغة ونضيف ثلاثة عناصر واحدًا واحدًا. append تضيف في النهاية دائمًا.",
            "شرح سطرًا سطرًا: (1) cart قائمة فارغة [] بلا عناصر. (2) append تضيف milk فتصير عنصرًا واحدًا. (3) append ثانية تضيف bread بعدها. (4) نعرض القائمة. لاحظ أننا لم نحدد حجمًا مسبقًا؛ القائمة تدبر سعتها بنفسها. جرّب إضافة عنصر رابع قبل العرض.",
          ],
          en: [
            "We start with an empty list and add three items one by one. append always adds at the end.",
            "Line by line: (1) cart is an empty list [] with no elements. (2) append adds milk, making one element. (3) A second append adds bread after it. (4) We show the list. Note we declared no size in advance; the list manages its own capacity. Try adding a fourth item before displaying.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'cart = []\ncart.append("milk")\ncart.append("bread")\nprint(cart)',
          explanation: {
            ar: "نمو قائمة فارغة بإضافات متتالية.",
            en: "An empty list growing by successive appends.",
          },
          expectedOutput: "['milk', 'bread']",
        },
        table: {
          title: {
            ar: "قرار: إضافة أين؟ (Decision: add where?)",
            en: "Decision: add where?",
          },
          headers: {
            ar: ["الموضع", "الكلفة", "الأداة"],
            en: ["Position", "Cost", "Tool"],
          },
          rows: [
            {
              cellsAr: ["النهاية", "O(1) مستهلَكة", "append"],
              cellsEn: ["End", "Amortized O(1)", "append"],
            },
            {
              cellsAr: ["البداية", "O(n) إزاحة", "insert(0, x)"],
              cellsEn: ["Start", "O(n) shifting", "insert(0, x)"],
            },
            {
              cellsAr: ["المنتصف", "O(n) إزاحة جزئية", "insert(i, x)"],
              cellsEn: ["Middle", "O(n) partial shifting", "insert(i, x)"],
            },
            {
              cellsAr: ["نهاية بلا ترتيب يهم", "O(1) غالبًا", "مجموعة لاحقًا"],
              cellsEn: [
                "End, order irrelevant",
                "Usually O(1)",
                "A set, later",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: ابنِ بـappend لا بـ+",
            en: "Tip: build with append, not +",
          },
          body: {
            ar: "قائمة + [عنصر] في تكرار تنسخ القائمة كل مرة O(n²). append في مكانها هي الطريقة الصحيحة للبناء التدريجي.",
            en: "list + [item] in a loop copies the list each time, O(n²). In-place append is the right way to build gradually.",
          },
        },
      },
      {
        title: {
          ar: "اسم ثانٍ أم نسخة؟ (Second name or a copy?)",
          en: "Second name or a copy?",
        },
        paragraphs: {
          ar: [
            "أخطر مفاجأة للمبتدئ: b = a لا ينسخ. سنرى التعديل يظهر في الاسمين، ثم النسخ الصريح يفصلهما.",
            "شرح سطرًا سطرًا: (1) a قائمة رقمين. (2) b اسم ثانٍ للقائمة نفسها. (3) نضيف 3 عبر b. (4) نعرض a فنجد 3 فيها لأنها القائمة ذاتها. (5) c نسخة صريحة بـcopy. (6) نضيف 4 عبر c. (7) نعرض a فلا نجد 4؛ النسخة انفصلت.",
          ],
          en: [
            "The beginner's biggest surprise: b = a does not copy. We will see an edit appear under both names, then explicit copying separate them.",
            "Line by line: (1) a is a two-number list. (2) b is a second name for the same list. (3) We append 3 via b. (4) Showing a reveals 3 because it is the very same list. (5) c is an explicit copy via copy. (6) We append 4 via c. (7) Showing a has no 4; the copy separated.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'a = [1, 2]\nb = a\nb.append(3)\nprint("a:", a)\nc = a.copy()\nc.append(4)\nprint("a:", a, "c:", c)',
          explanation: {
            ar: "الإسناد يشارك، وcopy تنسخ.",
            en: "Assignment shares; copy duplicates.",
          },
          expectedOutput: "a: [1, 2, 3]\na: [1, 2, 3] c: [1, 2, 3, 4]",
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تنبيه: نسخ سطحي",
            en: "Warning: shallow copy",
          },
          body: {
            ar: "copy تنسخ الأسهم لا القيم العميقة؛ قائمة داخل قائمة تبقى مشتركة بين النسختين. عند الحاجة انسخ بعمق أو أعد البناء.",
            en: "copy duplicates arrows, not deep values; a list inside a list stays shared between copies. When needed, deep-copy or rebuild.",
          },
        },
      },
      {
        title: {
          ar: "التقطيع والنصوص (Slicing and strings)",
          en: "Slicing and strings",
        },
        paragraphs: {
          ar: [
            "التقطيع يأخذ جزءًا كنسخة جديدة، والنص يُقطع كالقائمة لكنه لا يُعدَّل في مكانه.",
            "شرح سطرًا سطرًا: (1) قائمة حروف. (2) letters[1:3] من الفهرس 1 حتى قبل 3: عنصران b وc. (3) word نص. (4) word[0] أول حرف S. (5) word[0:5] أول خمسة حروف Sanad. لاحظ أن نهاية التقطيع غير مشمولة دائمًا؛ هذا يجعل طول المقطع = النهاية - البداية.",
          ],
          en: [
            "Slicing takes a part as a new copy, and a string slices like a list but cannot be edited in place.",
            "Line by line: (1) A list of letters. (2) letters[1:3] from index 1 up to before 3: two items b and c. (3) word is a string. (4) word[0] is the first character S. (5) word[0:5] is the first five characters Sanad. Note the slice end is always excluded; this makes slice length = end - start.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'letters = ["a", "b", "c", "d"]\nprint(letters[1:3])\nword = "Sanad Academy"\nprint(word[0])\nprint(word[0:5])',
          explanation: {
            ar: "تقطيع قائمة ونص بنفس القاعدة.",
            en: "Slicing a list and a string by the same rule.",
          },
          expectedOutput: "['b', 'c']\nS\nSanad",
        },
        callout: {
          kind: "note",
          title: {
            ar: "ملاحظة: join أسرع من وصل متكرر",
            en: "Note: join beats repeated concatenation",
          },
          body: {
            ar: 'اجمع الأجزاء في قائمة ثم " ".join(parts) مرة واحدة؛ كل + على نص يصنع نصًا جديدًا كاملًا.',
            en: 'Collect parts in a list then " ".join(parts) once; every + on a string builds a whole new string.',
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ظنّ b = a نسخًا",
          en: "Mistake: thinking b = a copies",
        },
        body: {
          ar: "هو اسم ثانٍ. للنسخ استعمل copy أو تقطيع [:].",
          en: "It is a second name. To copy use copy or the [:] slice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بناء قائمة بـ+ في تكرار",
          en: "Mistake: building a list with + in a loop",
        },
        body: {
          ar: "كل + تنسخ الكل. append في مكانها O(1) مستهلَكة.",
          en: "Each + copies everything. In-place append is amortized O(1).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تعديل حرف في نص",
          en: "Mistake: editing a string character",
        },
        body: {
          ar: "النص غير قابل للتعديل؛ اصنع نصًا جديدًا بالتقطيع والوصل أو الاستبدال replace.",
          en: "Strings are immutable; build a new string via slicing and joining or replace.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: ابنِ قائمة مربعات",
          en: "Exercise: build a squares list",
        },
        prompt: {
          ar: "قائمة فارغة، أضف مربعات 1 إلى 4 بتكرار وappend، واعرضها.",
          en: "Empty list; append squares of 1 to 4 in a loop and show it.",
        },
        requirements: {
          ar: ["range(1, 5) يعطي 1،2،3،4.", "المربع n * n."],
          en: ["range(1, 5) gives 1,2,3,4.", "Square is n * n."],
        },
        hint: {
          ar: "range نهايتها غير مشمولة كالتقطيع.",
          en: "range excludes its end, like slicing.",
        },
        solution: {
          language: "python",
          code: "squares = []\nfor n in range(1, 5):\n    squares.append(n * n)\nprint(squares)",
          explanation: {
            ar: "بناء تدريجي بـappend.",
            en: "Gradual building with append.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نسخة آمنة للتجربة",
          en: "Exercise: a safe copy to experiment on",
        },
        prompt: {
          ar: "انسخ قائمة أسعار، غيّر أول سعر في النسخة، واعرض الأصل والنسخة.",
          en: "Copy a prices list, change the first price in the copy, show original and copy.",
        },
        requirements: {
          ar: ["استعمل copy."],
          en: ["Use copy."],
        },
        hint: {
          ar: "تعديل النسخة لا يمس الأصل.",
          en: "Editing the copy must not touch the original.",
        },
        solution: {
          language: "python",
          code: "prices = [10, 20, 30]\ndiscounted = prices.copy()\ndiscounted[0] = 8\nprint(prices)\nprint(discounted)",
          explanation: {
            ar: "نسخ صريح يفصل التعديل.",
            en: "Explicit copy separates edits.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحجم عناصر موجودة، والسعة خانات محجوزة.",
      "append مستهلَكة O(1) رغم نسخ نادر O(n).",
      "b = a مشاركة، وcopy نسخ سطحي، والتقطيع نسخ جزئي.",
      "النص مصفوفة حروف غير قابلة للتعديل.",
      "ابنِ تدريجيًا بـappend واجمع النصوص بـjoin.",
    ],
    takeawaysEn: [
      "Size is existing elements; capacity is reserved slots.",
      "append is amortized O(1) despite rare O(n) copying.",
      "b = a shares, copy shallow-copies, slicing partially copies.",
      "A string is an immutable character array.",
      "Build gradually with append; join strings with join.",
    ],
    glossary: [
      {
        term: "Dynamic array",
        definition: {
          ar: "مصفوفة ديناميكية: تكبر بنسخ لرف أكبر.",
          en: "Grows by copying to a bigger shelf.",
        },
      },
      {
        term: "Capacity",
        definition: {
          ar: "سعة: خانات محجوزة جاهزة.",
          en: "Reserved ready slots.",
        },
      },
      {
        term: "Amortized cost",
        definition: {
          ar: "كلفة مستهلَكة: متوسط طويل المدى.",
          en: "Long-run average cost.",
        },
      },
      {
        term: "Aliasing",
        definition: {
          ar: "مشاركة: اسمان لهيكل واحد.",
          en: "Two names for one structure.",
        },
      },
      {
        term: "Immutable",
        definition: {
          ar: "غير قابل للتعديل في مكانه.",
          en: "Cannot be changed in place.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — dynamic array growth\ncart = []\nfor item in ["milk", "bread", "eggs", "rice"]:\n    cart.append(item)\n    print(len(cart), cart)\nprint("first two:", cart[0:2])',
    quiz: [
      {
        questionAr: "قائمة حجمها 5 وسعتها 8: append التالية؟",
        questionEn: "A list of size 5, capacity 8: the next append?",
        optionsAr: [
          "تنسخ الكل",
          "خطأ امتلاء",
          "تزيح الكل",
          "تملأ خانة فارغة O(1)",
        ],
        optionsEn: [
          "Copies everything",
          "Full error",
          "Shifts everything",
          "Fills an empty slot, O(1)",
        ],
        answer: 3,
        explanationAr: "السعة الإضافية جاهزة لاستقبالها.",
        explanationEn: "Extra capacity is ready to receive it.",
      },
      {
        questionAr: "لماذا append مستهلَكة O(1) رغم نسخ أحيانًا؟",
        questionEn: "Why is append amortized O(1) despite occasional copying?",
        optionsAr: [
          "إضافات رخيصة كثيرة بين النسخات النادرة",
          "النسخ مجاني",
          "لا نسخ أبدًا",
          "الحاسوب سريع",
        ],
        optionsEn: [
          "Many cheap appends between rare copies",
          "Copying is free",
          "No copying ever",
          "The computer is fast",
        ],
        answer: 0,
        explanationAr: "المتوسط الطويل ثابت رغم قفزات نادرة.",
        explanationEn: "The long average is constant despite rare jumps.",
      },
      {
        questionAr: "بعد b = a ثم b.append(9): ماذا في a؟",
        questionEn: "After b = a then b.append(9): what is in a?",
        optionsAr: ["لا شيء جديد", "9 موجودة فيها أيضًا", "خطأ", "قائمة فارغة"],
        optionsEn: [
          "Nothing new",
          "9 is in it too",
          "An error",
          "An empty list",
        ],
        answer: 1,
        explanationAr: "اسمان لقائمة واحدة.",
        explanationEn: "Two names, one list.",
      },
      {
        questionAr: "letters[1:3] من قائمة 4 عناصر: كم عنصرًا؟",
        questionEn: "letters[1:3] from a 4-element list: how many items?",
        optionsAr: ["3", "1", "2", "4"],
        optionsEn: ["3", "1", "2", "4"],
        answer: 2,
        explanationAr: "النهاية غير مشمولة: الفهرسان 1 و2.",
        explanationEn: "End excluded: indexes 1 and 2.",
      },
    ],
  },
];
