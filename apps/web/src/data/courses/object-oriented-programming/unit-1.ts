import type { CourseLesson } from "@/data/course-types";

export const oopUnit1Lessons: CourseLesson[] = [
  {
    slug: "objects-classes-first-steps",
    titleAr:
      "الكائنات والفئات من الصفر (Objects & Classes): أول كائن في Python",
    titleEn: "Objects and classes from zero: your first Python object",
    summaryAr:
      "مدخل من الصفر بلا خلفية: لماذا نجمع بيانات وسلوكًا في كائن، فئة قالب وكائن نسخة، على نظام مكتبة يرافقك طوال الكورس.",
    summaryEn:
      "From-zero entry: why bundle data and behavior in an object, class as template and object as instance, on a library system accompanying you throughout.",
    duration: "70 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح كائن وفئة ونسخة بمثال يومي.",
      "إنشاء فئة وكائنات منها في Python.",
      "التمييز بين بيانات كائن وسلوكه.",
      "مقارنة إجرائي وكائني لمشكلة واحدة.",
      "قراءة خطأ AttributeError وتشخيصه.",
    ],
    objectivesEn: [
      "Explain object, class, instance with daily example.",
      "Create a class and objects in Python.",
      "Distinguish object data and behavior.",
      "Compare procedural vs object solution.",
      "Read and diagnose AttributeError.",
    ],
    explanationAr: [
      "كائن (Object) شيء له بيانات وسلوك معًا: كتاب له عنوان ومؤلف ومتاح، ويُعار ويُرجع. برمجة كائنية التوجه (OOP) تنظم البرنامج كائنات تتعاون بدل دوال وقواميس متناثرة.",
      "فئة (Class) قالب يعرّف شكل كائنات نوع واحد، وكائن/نسخة (Instance) فرد حقيقي من القالب ببياناته الخاصة. قالب كعك واحد وكعكات كثيرة مختلفة الحشو.",
      "في Python كلمة class تعرّف قالبًا، واستدعاء اسمه كدالة يصنع كائنًا. نقطة ‎.‎ تصل لبيانات الكائن وسلوكه: book.title وbook.borrow().",
      "إجرائيًا قاموس كتاب ودوال خارجية تعرف مفاتيحه؛ كائنيًا الكتاب نفسه يعرف قواعده. حين يكبر النظام، تجميع القواعد مع بياناتها يمنع تناقضًا ويسهل تغييرًا.",
    ],
    explanationEn: [
      "An object bundles data and behavior: a book has title, author, availability, and can be borrowed and returned. OOP organizes programs as cooperating objects instead of scattered functions and dicts.",
      "A class is a template defining shape of one kind of object; an instance is a real individual from template with own data. One cookie cutter, many cookies with different fillings.",
      "In Python, class defines template; calling its name like a function makes an object. Dot accesses object data/behavior: book.title, book.borrow().",
      "Procedurally, a book dict plus external functions knowing its keys; object-oriented, book itself knows its rules. As system grows, bundling rules with data prevents inconsistency and eases change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "أول فئة وكائن في خمسة أسطر.",
            "(1) تعريف فئة Book قالبًا. (2) pass يعني لا محتوى بعد. (3) سطر فارغ للقراءة. (4) صنع كائن book من القالب. (5) إضافة بيانات عنوان للكائن. (6) طباعة عنوان الكائن بالنقطة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "First class and object in five lines.",
            "(1) Define Book class template. (2) pass means no content yet. (3) Blank line for readability. (4) Make book object from template. (5) Add title data to object. (6) Print object title via dot.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    pass\n\nbook = Book()\nbook.title = "Python Basics"\nprint(book.title)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "Python Basics",
        },
      },
      {
        title: {
          ar: "كائنان مستقلان",
          en: "Two independent objects",
        },
        paragraphs: {
          ar: [
            "كل كائن بياناته الخاصة: تغيير عنوان كتاب لا يمس آخر. الاستقلال أساس نمذجة أشياء حقيقية كثيرة من نوع واحد.",
          ],
          en: [
            "Each object has own data: changing one book title does not touch another. Independence models many real things of one kind.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    pass\na=Book(); a.title='A'\nb=Book(); b.title='B'\nprint(a.title,b.title)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "A B",
        },
      },
      {
        title: {
          ar: "قاموس مقابل كائن",
          en: "Dict versus object",
        },
        paragraphs: {
          ar: [
            "قاموس مرن لكن بلا قواعد: أي مفتاح خطأ يمر صامتًا. كائن بفئة يعلن شكله وسلوكه في مكان واحد يقرأه الفريق.",
          ],
          en: [
            "Dict is flexible but ruleless: any wrong key passes silently. Class object declares shape and behavior in one place team reads.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "book={'title':'Python','available':True}\nprint(book['title'],book['available'])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Python True",
        },
        table: {
          title: {
            ar: "قرار: قاموس أم فئة؟",
            en: "Decision: dict or class?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["بيانات عابرة بسيطة", "قاموس", "سرعة ومرونة"],
              cellsEn: ["Simple transient data", "Dict", "Speed/flexibility"],
            },
            {
              cellsAr: ["قواعد وسلوك متكرر", "فئة", "قواعد مع بيانات"],
              cellsEn: ["Repeated rules/behavior", "Class", "Rules with data"],
            },
            {
              cellsAr: ["أفراد كثر من نوع", "فئة", "قالب واحد"],
              cellsEn: ["Many individuals one kind", "Class", "One template"],
            },
            {
              cellsAr: ["JSON وارد", "قاموس ثم تحويل", "حدود نظام"],
              cellsEn: [
                "Incoming JSON",
                "Dict then convert",
                "System boundary",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "فئة قالب وكائنات نسخ مستقلة بذاكرة خاصة",
          en: "Class as template, objects as independent copies with their own memory",
        },
        paragraphs: {
          ar: [
            "فئة قالب يعرّف بيانات وسلوكًا، وكائن نسخة حية ببيانات خاصة. كتابان من فئة واحدة بعنوانين مختلفين لا يتشاركان عنوانًا؛ تعديل أحدهما لا يمس آخر. في الكود فئة كتاب وكائنان وطباعة عنوان كل منهما وهوية مختلفة؛ استقلال نسخ أساس نمذجة أشياء كثيرة بقالب واحد. ومتغير يحمل مرجع كائن لا نسخة منه، فإسناده لمتغير آخر يجعل الاسمين يشيران كائنًا واحدًا، وتعديل عبر أحدهما يرى بالآخر.",
            "واختر فئة لشيء له هوية وبيانات وسلوك مرتبط، لا لكل مجموعة دوال. فئة حساب بنكي بمالك ورصيد وعمليات إيداع وسحب متماسكة، أما دوال حسابية صرفة فدوال عادية أبسط. ونمذجة جيدة أسماء من مجال عمل يفهمها قارئ بلا شرح تقني. ابدأ صغيرًا: فئة واحدة وكائنات وطباعة، ثم أضف سلوكًا تدريجيًا باختبار كل خطوة.",
          ],
          en: [
            "A class is a template defining data and behavior, and an object is a live copy with its own data. Two books from one class with different titles do not share a title; modifying one does not touch the other. In the code, a book class and two objects printing each title and different identity; copy independence is the basis of modeling many things with one template. A variable holds an object reference, not a copy of it, so assigning it to another variable makes both names point to one object, and modification through one is seen by the other.",
            "Choose a class for a thing with identity, data, and related behavior, not for every function group. A bank account class with owner, balance, and deposit and withdraw operations is cohesive, while pure mathematical functions are simpler as ordinary functions. Good modeling uses domain names a reader understands without technical explanation. Start small: one class, objects, and printing, then add behavior gradually testing each step.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Book:\n    def __init__(self, title):\n        self.title = title\n\na = Book(\"Python Basics\")\nb = Book(\"Data Structures\")\na.title = \"Python Basics, 2nd edition\"\nprint(a.title)\nprint(b.title)  # unchanged: independent object\nprint(\"same object?\", a is b)",
          explanation: {
            ar: "كائنان من فئة واحدة ببيانات مستقلة، وتعديل عنوان أحدهما لا يمس آخر، وهوية كل منهما مختلفة.",
            en: "Two objects from one class with independent data, modifying one's title does not touch the other, and each identity differs.",
          },
          expectedOutput: "Python Basics, 2nd edition\nData Structures\nsame object? False",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: فئة وكائن شيء واحد",
          en: "Mistake: class and object same",
        },
        body: {
          ar: "قالب مقابل نسخة حقيقية.",
          en: "Template vs real instance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات بلا سلوك دائمًا",
          en: "Mistake: data never behavior",
        },
        body: {
          ar: "قواميس متنكرة بفئات.",
          en: "Dicts disguised as classes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اسم فئة بحرف صغير",
          en: "Mistake: lowercase class name",
        },
        body: {
          ar: "اتفاق Python: CapWords للفئات.",
          en: "Python convention: CapWords classes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فئة طالب",
          en: "Exercise: Student class",
        },
        prompt: {
          ar: "اصنع فئة Student وكائنين باسمين واطبعهما.",
          en: "Make Student class, two objects with names, print them.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Student:\n    pass\na=Student();a.name='Sara'\nb=Student();b.name='Omar'\nprint(a.name,b.name)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: كتابان",
          en: "Exercise: two books",
        },
        prompt: {
          ar: "كتابان بعنوان ومتاح، غيّر متاح أحدهما فقط.",
          en: "Two books title/available; change one availability only.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    pass\na=Book();a.available=True\nb=Book();b.available=True\na.available=False\nprint(a.available,b.available)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح كائن وفئة ونسخة بمثال يومي.",
      "إنشاء فئة وكائنات منها في Python.",
      "التمييز بين بيانات كائن وسلوكه.",
      "مقارنة إجرائي وكائني لمشكلة واحدة.",
      "قراءة خطأ AttributeError وتشخيصه.",
    ],
    takeawaysEn: [
      "Explain object, class, instance with daily example.",
      "Create a class and objects in Python.",
      "Distinguish object data and behavior.",
      "Compare procedural vs object solution.",
      "Read and diagnose AttributeError.",
    ],
    glossary: [
      {
        term: "Class",
        definition: {
          ar: "فئة: قالب كائنات.",
          en: "Template for objects.",
        },
      },
      {
        term: "Object/Instance",
        definition: {
          ar: "كائن/نسخة حقيقية من فئة.",
          en: "Real individual from class.",
        },
      },
      {
        term: "Attribute",
        definition: {
          ar: "خاصية بيانات على كائن.",
          en: "Data attribute on object.",
        },
      },
      {
        term: "Method",
        definition: {
          ar: "سلوك/دالة داخل فئة.",
          en: "Behavior/function in class.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "book={'title':'Python','available':True}\nprint(book['title'],book['available'])",
    quiz: [
      {
        questionAr: "Book قالب وbook نسخة. book هو؟",
        questionEn: "Book template, book instance. book is?",
        optionsAr: ["كائن ببياناته الخاصة", "فئة أخرى", "دالة", "قاموس"],
        optionsEn: [
          "Object with own data",
          "Another class",
          "Function",
          "Dict",
        ],
        answer: 0,
        explanationAr: "نسخة حقيقية من قالب.",
        explanationEn: "Real instance of template.",
      },
      {
        questionAr: "تغيير a.title يؤثر b.title؟",
        questionEn: "Changing a.title affects b.title?",
        optionsAr: [
          "نعم دائمًا",
          "لا، لكل كائن بياناته",
          "أحيانًا عشوائيًا",
          "يحذف b",
        ],
        optionsEn: [
          "Always yes",
          "No, each object own data",
          "Randomly sometimes",
          "Deletes b",
        ],
        answer: 1,
        explanationAr: "استقلال النسخ.",
        explanationEn: "Instance independence.",
      },
      {
        questionAr: "بيانات بقواعد إعارة متكررة؟",
        questionEn: "Data with repeated borrowing rules?",
        optionsAr: [
          "قواميس متناثرة",
          "متغيرات عالمية",
          "فئة تجمع قواعد وبيانات",
          "نصوص",
        ],
        optionsEn: [
          "Scattered dicts",
          "Global variables",
          "Class bundling rules and data",
          "Strings",
        ],
        answer: 2,
        explanationAr: "تجميع يمنع تناقضًا.",
        explanationEn: "Bundling prevents inconsistency.",
      },
      {
        questionAr: "book.titel خطأ إملائي عند قراءة؟",
        questionEn: "Reading misspelled book.titel?",
        optionsAr: [
          "يرجع None صامتًا",
          "ينشئ خاصية",
          "يطبع عنوانًا",
          "AttributeError",
        ],
        optionsEn: [
          "Returns None silently",
          "Creates attribute",
          "Prints title",
          "AttributeError",
        ],
        answer: 3,
        explanationAr: "خاصية غير موجودة خطأ واضح.",
        explanationEn: "Missing attribute is clear error.",
      },
    ],
  },
  {
    slug: "attributes-methods-self",
    titleAr: "الخصائص والتوابع وself: بيانات الكائن وسلوكه",
    titleEn: "Attributes, methods, and self: object data and behavior",
    summaryAr:
      "خصائص نسخة وفئة، توابع تستقبل self، وحالة كائن تتغير بسلوك مضبوط بدل تعديل خارجي عشوائي.",
    summaryEn:
      "Instance and class attributes, methods receiving self, object state changing through controlled behavior.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "كتابة تابع بمعامل self.",
      "التمييز خاصية نسخة وفئة.",
      "تغيير حالة كائن عبر تابع.",
      "استدعاء تابع من تابع آخر.",
      "تجنب خصائص فئة قابلة تعديل مشتركة.",
    ],
    objectivesEn: [
      "Write method with self parameter.",
      "Distinguish instance vs class attribute.",
      "Change object state via method.",
      "Call method from another method.",
      "Avoid shared mutable class attributes.",
    ],
    explanationAr: [
      "تابع (Method) دالة داخل فئة، أول معاملها self يشير للكائن نفسه المستدعى عليه. book.borrow() تعني borrow(book) ضمنيًا؛ self ليست كلمة محجوزة بل اتفاق اسم.",
      "خاصية نسخة (Instance Attribute) لكل كائن قيمتها: عنوان كل كتاب. خاصية فئة (Class Attribute) مشتركة لكل النسخ: اسم مكتبة أو عدّاد. قائمة خاصية فئة يتشاركها الكل خطر شائع.",
      "حالة (State) كائن قيم خصائصه الآن. سلوك جيد يغير حالة بقواعد: borrow يرفض إن لم يكن متاحًا، بدل أن يقلب أي كود خارجي available عشوائيًا.",
      "توابع صغيرة مركزة تقرأ كجمل: book.is_available() وbook.borrow(). تابع عملاق يفعل كل شيء يعاد تقسيمه كدالة عملاقة تمامًا.",
    ],
    explanationEn: [
      "A method is a function in a class; first parameter self refers to the object called on. book.borrow() means borrow(book) implicitly; self is naming convention, not keyword.",
      "Instance attribute has per-object value: each book title. Class attribute shared by all instances: library name or counter. List class attribute shared by all is common trap.",
      "Object state is current attribute values. Good behavior changes state by rules: borrow refuses if unavailable, instead of external code flipping available arbitrarily.",
      "Small focused methods read like sentences: book.is_available(), book.borrow(). Giant method doing everything gets split like giant function.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "تابع إعارة يغير حالة.",
            "(1) تعريف فئة كتاب. (2) تابع borrow يستقبل self الكائن. (3) تغيير حالة الكائن لغير متاح. (4) إرجاع رسالة نجاح. (5) صنع كائن. (6) استدعاء تابع وطباعة نتيجة وحالة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Borrow method changing state.",
            "(1) Define Book class. (2) borrow method receives self object. (3) Change object state unavailable. (4) Return success message. (5) Make object. (6) Call method, print result and state.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def borrow(self):\n        self.available = False\n        return "borrowed"\n\nbook = Book()\nprint(book.borrow(), book.available)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "borrowed False",
        },
      },
      {
        title: {
          ar: "خاصية فئة مشتركة",
          en: "Shared class attribute",
        },
        paragraphs: {
          ar: [
            "اسم مكتبة واحد لكل الكتب خاصية فئة؛ عنوان كل كتاب خاصية نسخة. قراءة مشتركة عبر نسخة ممكنة وتعديلها عبر فئة يعم الكل.",
          ],
          en: [
            "One library name for all books is class attribute; each title instance attribute. Shared readable via instance; changing via class affects all.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    library='Sanad'\na=Book();b=Book()\nprint(a.library,b.library)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Sanad Sanad",
        },
      },
      {
        title: {
          ar: "فخ قائمة مشتركة",
          en: "Shared list trap",
        },
        paragraphs: {
          ar: [
            "قائمة وسوم خاصية فئة تتشاركها كل النسخ فتتسرب وسوم كتاب لآخر. أنشئ قائمة داخل منشئ لكل نسخة كما في الدرس التالي.",
          ],
          en: [
            "Tags list as class attribute shared by all instances, leaking one book tags to another. Create list in constructor per instance, next lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    tags=[]\na=Book();b=Book();a.tags.append('python')\nprint(b.tags)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['python']",
        },
        table: {
          title: {
            ar: "قرار: خاصية نسخة أم فئة؟",
            en: "Decision: instance or class attribute?",
          },
          headers: {
            ar: ["البيانات", "النوع", "لماذا"],
            en: ["Data", "Type", "Why"],
          },
          rows: [
            {
              cellsAr: ["عنوان كتاب", "نسخة", "يختلف لكل كتاب"],
              cellsEn: ["Book title", "Instance", "Differs per book"],
            },
            {
              cellsAr: ["اسم مكتبة", "فئة", "مشترك ثابت"],
              cellsEn: ["Library name", "Class", "Shared constant"],
            },
            {
              cellsAr: ["وسوم كتاب", "نسخة قائمة", "لكل كتاب وسومه"],
              cellsEn: ["Book tags", "Instance list", "Own tags each"],
            },
            {
              cellsAr: ["عدّاد كتب منشأة", "فئة", "مشترك مقصود"],
              cellsEn: [
                "Created books counter",
                "Class",
                "Intentionally shared",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "self مرجع الكائن الحالي وخصائص فئة مشتركة بحذر",
          en: "self as current-object reference and shared class attributes with care",
        },
        paragraphs: {
          ar: [
            "خاصية بيانات كائن، وتابع سلوك يعمل على بياناته. وself مرجع الكائن الحالي الذي استدعي التابع عليه، يمرره بايثون آليًا؛ كتابة حساب.إيداع مبلغ تعني تابعًا يعرف أي حساب يعدل رصيده. في الكود حسابان وإيداع في أحدهما؛ self يميز رصيد كل كائن فلا يختلطان. ونسيان self في تعريف تابع خطأ مبتدئ شائع يظهر عند استدعاء بعدد وسائط غير متوقع.",
            "وخاصية فئة مشتركة بين كل كائنات كعداد نسخ أو ثابت، وخاصية كائن خاصة بكل نسخة. قائمة كخاصية فئة فخ كلاسيكي: كل كائنات تتشارك قائمة واحدة فتظهر إضافات عند الجميع؛ قوائم وأقواميس تنشأ داخل منشئ لكل كائن. وقراءة خاصية غير موجودة خطأ واضح، وإنشاء خاصية جديدة خارج فئة ممكن بايثونيًا لكنه يشتت نموذجًا؛ عرّف خصائص في منشئ دائمًا.",
          ],
          en: [
            "An attribute is object data, and a method is behavior working on its data. self is the reference to the current object the method was called on, passed automatically by Python; writing account.deposit(amount) means a method knowing which account's balance to modify. In the code, two accounts and a deposit in one; self distinguishes each object's balance so they do not mix. Forgetting self in a method definition is a common beginner error appearing at call with unexpected argument count.",
            "A class attribute is shared among all objects like an instance counter or constant, and an instance attribute is specific to each copy. A list as class attribute is a classic trap: all objects share one list so additions appear for everyone; lists and dicts are created inside the constructor per object. Reading a nonexistent attribute is a clear error, and creating a new attribute outside the class is Pythonically possible but scatters the model; always define attributes in the constructor.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Account:\n    bank = \"Sanad Bank\"  # class attribute, shared\n    def __init__(self, owner, balance):\n        self.owner = owner      # instance attributes\n        self.balance = balance\n    def deposit(self, amount):\n        self.balance += amount\n        return self.balance\n\na = Account(\"Sara\", 100)\nb = Account(\"Omar\", 50)\nprint(a.deposit(25), b.balance)  # only a changes\nprint(a.bank, b.bank)",
          explanation: {
            ar: "إيداع عبر self يعدل حساب سارة فقط، وخاصية بنك فئة مشتركة تقرأ من الكائنين معًا.",
            en: "Deposit through self modifies Sara's account only, and the shared class bank attribute reads from both objects.",
          },
          expectedOutput: "125 50\nSanad Bank Sanad Bank",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان self",
          en: "Mistake: forgetting self",
        },
        body: {
          ar: "خطأ استدعاء واضح.",
          en: "Clear call error.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قائمة خاصية فئة",
          en: "Mistake: list class attribute",
        },
        body: {
          ar: "تشارك غير مقصود.",
          en: "Unintended sharing.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قلب حالة خارجيًا بلا قاعدة",
          en: "Mistake: flipping state externally ruleless",
        },
        body: {
          ar: "حالة متناقضة ممكنة.",
          en: "Inconsistent state possible.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: إرجاع كتاب",
          en: "Exercise: return book",
        },
        prompt: {
          ar: "أضف return_book يعيد متاحًا ويطبع حالة.",
          en: "Add return_book restoring availability, print state.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    def return_book(self):\n        self.available=True\n        return 'returned'\nb=Book();print(b.return_book(),b.available)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: عدّاد",
          en: "Exercise: counter",
        },
        prompt: {
          ar: "خاصية فئة count تزيد عند إنشاء كائنات يدويًا.",
          en: "Class count incremented manually on creation.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    count=0\nBook.count+=1;Book.count+=1\nprint(Book.count)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتابة تابع بمعامل self.",
      "التمييز خاصية نسخة وفئة.",
      "تغيير حالة كائن عبر تابع.",
      "استدعاء تابع من تابع آخر.",
      "تجنب خصائص فئة قابلة تعديل مشتركة.",
    ],
    takeawaysEn: [
      "Write method with self parameter.",
      "Distinguish instance vs class attribute.",
      "Change object state via method.",
      "Call method from another method.",
      "Avoid shared mutable class attributes.",
    ],
    glossary: [
      {
        term: "self",
        definition: {
          ar: "إشارة الكائن الحالي داخل تابع.",
          en: "Current object inside method.",
        },
      },
      {
        term: "Instance attribute",
        definition: {
          ar: "خاصية لكل نسخة قيمة.",
          en: "Per-instance value.",
        },
      },
      {
        term: "Class attribute",
        definition: {
          ar: "خاصية مشتركة كل نسخ.",
          en: "Shared by all instances.",
        },
      },
      {
        term: "State",
        definition: {
          ar: "حالة خصائص كائن الآن.",
          en: "Current attribute values.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Book:\n    tags=[]\na=Book();b=Book();a.tags.append('python')\nprint(b.tags)",
    quiz: [
      {
        questionAr: "book.borrow() تمرر ضمنيًا؟",
        questionEn: "book.borrow() implicitly passes?",
        optionsAr: ["book نفسه إلى self", "الفئة فقط", "لا شيء", "نص borrow"],
        optionsEn: [
          "book itself as self",
          "Class only",
          "Nothing",
          "Text borrow",
        ],
        answer: 0,
        explanationAr: "self هو المستدعى عليه.",
        explanationEn: "self is called-on object.",
      },
      {
        questionAr: "قائمة tags خاصية فئة؟",
        questionEn: "tags list class attribute?",
        optionsAr: [
          "لكل نسخة نسختها",
          "تتشاركها كل النسخ خطرًا",
          "تُحذف تلقائيًا",
          "تصبح نصًا",
        ],
        optionsEn: [
          "Each own copy",
          "Shared by all instances, trap",
          "Auto-deleted",
          "Becomes string",
        ],
        answer: 1,
        explanationAr: "قابلة تعديل مشتركة.",
        explanationEn: "Shared mutable.",
      },
      {
        questionAr: "اسم مكتبة ثابت لكل كتب؟",
        questionEn: "Fixed library name all books?",
        optionsAr: [
          "خاصية نسخة مكررة",
          "متغير عالمي فقط",
          "خاصية فئة",
          "قاموس",
        ],
        optionsEn: [
          "Repeated instance attr",
          "Global only",
          "Class attribute",
          "Dict",
        ],
        answer: 2,
        explanationAr: "مشترك ثابت.",
        explanationEn: "Shared constant.",
      },
      {
        questionAr: "تغيير حالة عبر تابع بقاعدة؟",
        questionEn: "State change via ruled method?",
        optionsAr: [
          "أبطأ دائمًا بلا فائدة",
          "ممنوع",
          "يخفي بيانات",
          "يمنع حالة متناقضة",
        ],
        optionsEn: [
          "Always slower useless",
          "Forbidden",
          "Hides data",
          "Prevents inconsistent state",
        ],
        answer: 3,
        explanationAr: "سلوك يحرس حالة.",
        explanationEn: "Behavior guards state.",
      },
    ],
  },
  {
    slug: "constructors-invariants",
    titleAr: "المنشئات (Constructors) و__init__ وثوابت الكائن (Invariants)",
    titleEn: "Constructors, __init__, and object invariants",
    summaryAr:
      "كائن يولد صالحًا دائمًا: __init__ يهيئ خصائص ويتحقق مدخلات، وثوابت لا تُكسر طوال حياة الكائن.",
    summaryEn:
      "Objects born valid always: __init__ initializes attributes and validates input; invariants never broken through object life.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "كتابة __init__ بمعاملات وتهيئة.",
      "التحقق مدخلات ورفع ValueError.",
      "تعريف ثابت كائن وحمايته.",
      "قيم افتراضية آمنة بلا قائمة مشتركة.",
      "منشئات بديلة classmethod لاحقًا تمهيدًا.",
    ],
    objectivesEn: [
      "Write __init__ with parameters/initialization.",
      "Validate input, raise ValueError.",
      "Define and protect object invariant.",
      "Safe defaults without shared list.",
      "Preview alternative constructors classmethod.",
    ],
    explanationAr: [
      "منشئ (Constructor) في Python هو __init__: يستدعى تلقائيًا عند صنع كائن لتهيئة خصائصه من معاملات. Book('Python','Sara') يولد كتابًا كاملًا لا هيكلًا فارغًا ينتظر إسنادات.",
      "ثابت (Invariant) قاعدة صحيحة دائمًا عن كائن: صفحات كتاب موجبة، متاح أو معار لا كلاهما، رصيد لا سالب. منشئ وتوابع تحرس ثوابت عند كل تغيير.",
      "تحقق مبكر يفشل بسرعة ووضوح: ValueError عند صفحات سالبة أفضل من كائن فاسد ينفجر بعيدًا لاحقًا. رسالة خطأ تذكر القاعدة والقيمة.",
      "قيمة افتراضية قائمة [] في معامل تتشارك بين استدعاءات؛ استخدم None ثم أنشئ قائمة جديدة داخل. فخ Python كلاسيكي في دوال ومنشئات.",
    ],
    explanationEn: [
      "Python constructor __init__ runs automatically on object creation initializing attributes from parameters. Book('Python','Sara') is born complete, not empty shell awaiting assignments.",
      "Invariant is rule always true about object: book pages positive, available or borrowed not both, balance non-negative. Constructor and methods guard invariants at every change.",
      "Early validation fails fast and clearly: ValueError on negative pages beats corrupt object exploding far later. Error message states rule and value.",
      "Default list [] parameter shared across calls; use None then create new list inside. Classic Python trap in functions and constructors.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "منشئ كتاب بعنوان وصفحات.",
            "(1) تعريف فئة. (2) __init__ يستقبل كائنًا ومعاملين. (3) حفظ عنوان خاصية نسخة. (4) حفظ صفحات. (5) صنع كائن بقيمتين. (6) طباعة خصائص مولودة جاهزة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Book constructor title/pages.",
            "(1) Define class. (2) __init__ receives object and two parameters. (3) Store title instance attribute. (4) Store pages. (5) Make object with two values. (6) Print born-ready attributes.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def __init__(self, title, pages):\n        self.title = title\n        self.pages = pages\n\nbook = Book("Python", 300)\nprint(book.title, book.pages)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "Python 300",
        },
      },
      {
        title: {
          ar: "تحقق ثابت صفحات",
          en: "Pages invariant validation",
        },
        paragraphs: {
          ar: [
            "صفحات صفر أو سالبة ValueError فورًا؛ كائن فاسد لا يولد أصلًا. كل تابع يغير صفحات يعيد تحقق نفسه.",
          ],
          en: [
            "Zero/negative pages ValueError immediately; corrupt object never born. Any method changing pages revalidates.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self,pages):\n        if pages<=0: raise ValueError('pages must be positive')\n        self.pages=pages\ntry:\n    Book(0)\nexcept ValueError as e:\n    print(e)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "pages must be positive",
        },
      },
      {
        title: {
          ar: "افتراضي آمن None",
          en: "Safe None default",
        },
        paragraphs: {
          ar: [
            "وسوم افتراضية None ثم قائمة جديدة لكل كائن؛ وسوم كتاب لا تتسرب لآخر أبدًا.",
          ],
          en: [
            "Tags default None then new list per object; one book tags never leak to another.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self,tags=None):\n        self.tags=list(tags) if tags else []\na=Book();b=Book();a.tags.append('x')\nprint(a.tags,b.tags)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['x'] []",
        },
        table: {
          title: {
            ar: "قرار: تحقق أين؟",
            en: "Decision: validate where?",
          },
          headers: {
            ar: ["القاعدة", "المكان", "لماذا"],
            en: ["Rule", "Place", "Why"],
          },
          rows: [
            {
              cellsAr: ["صفحات موجبة", "منشئ وكل تغيير", "ثابت دائم"],
              cellsEn: [
                "Pages positive",
                "Constructor and changes",
                "Always invariant",
              ],
            },
            {
              cellsAr: ["عنوان غير فارغ", "منشئ", "ولادة صالحة"],
              cellsEn: ["Title non-empty", "Constructor", "Born valid"],
            },
            {
              cellsAr: ["إعارة متاح فقط", "تابع borrow", "قاعدة انتقال"],
              cellsEn: [
                "Borrow only available",
                "borrow method",
                "Transition rule",
              ],
            },
            {
              cellsAr: ["مدخل مستخدم خام", "حدود نظام + منشئ", "دفاع طبقات"],
              cellsEn: [
                "Raw user input",
                "Boundary + constructor",
                "Layered defense",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "منشئ يرفض كائنًا غير صالح من لحظة ولادته",
          en: "Constructor rejecting an invalid object from its birth moment",
        },
        paragraphs: {
          ar: [
            "منشئ __init__ يهيئ كائنًا جديدًا ببيانات أولية، وثابت كائن قاعدة صحة يجب تبقى دائمًا: رصيد لا يسالب، وعمر بين صفر ومئة وخمسين، وبريد بصيغة. منشئ يتحقق ويرفض قيمًا مستحيلة يمنع كائنات فاسدة تنتشر في نظام وتفجر بعيدًا عن سببها. في الكود حساب يرفض رصيدًا سالبًا برسالة واضحة؛ فشل مبكر عند إنشاء أرخص تشخيصًا من فشل متأخر عند استخدام.",
            "وثوابت تحرس أيضًا في توابع تعديل لا منشئ فقط، فسحب أكبر من رصيد يرفض أو يعامل بقاعدة عمل معلنة. ووسائط افتراضية قابلة تعديل كقائمة فخ مشاركة بين استدعاءات؛ استخدم None وأنشئ داخل. ومنشئ بسيط تهيئة وتحقق، لا منطق ثقيل وشبكة وملفات يجعل إنشاء كائن بطيئًا ومفاجئًا؛ عمليات ثقيلة توابع صريحة أو مصنع منفصل.",
          ],
          en: [
            "The __init__ constructor initializes a new object with initial data, and an object invariant is a validity rule that must always hold: balance never negative, age between zero and one hundred fifty, email in format. A constructor validating and rejecting impossible values prevents corrupt objects spreading in a system and exploding far from their cause. In the code, an account rejects a negative balance with a clear message; early failure at creation is cheaper to diagnose than late failure at use.",
            "Invariants are also guarded in modifying methods, not constructor only, so withdrawing more than balance is rejected or handled by a declared business rule. Mutable default arguments like a list are a sharing trap between calls; use None and create inside. A simple constructor does initialization and validation, not heavy logic, network, and files making object creation slow and surprising; heavy operations are explicit methods or a separate factory.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Account:\n    def __init__(self, owner, balance):\n        if balance < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self.owner, self.balance = owner, balance\n    def withdraw(self, amount):\n        if amount > self.balance:\n            raise ValueError(\"insufficient funds\")\n        self.balance -= amount\n        return self.balance\n\nacc = Account(\"Sara\", 100)\nprint(acc.withdraw(30))\ntry:\n    Account(\"Bad\", -10)\nexcept ValueError as e:\n    print(\"rejected:\", e)",
          explanation: {
            ar: "منشئ وسحب يحرسان ثابت رصيد غير سالب، فيرفض كائن فاسد عند ولادته وسحب زائد عند محاولته.",
            en: "Constructor and withdraw guard the non-negative balance invariant, rejecting a corrupt object at birth and excess withdrawal at attempt.",
          },
          expectedOutput: "70\nrejected: balance cannot be negative",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: كائن فارغ ثم إسنادات",
          en: "Mistake: empty object then assignments",
        },
        body: {
          ar: "حالة ناقصة تنتشر.",
          en: "Incomplete state spreads.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: افتراضي قائمة مشتركة",
          en: "Mistake: shared list default",
        },
        body: {
          ar: "تسرب بين كائنات.",
          en: "Leak between objects.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تحقق عند استخدام فقط",
          en: "Mistake: validate only at use",
        },
        body: {
          ar: "فساد ينفجر بعيدًا.",
          en: "Corruption explodes far away.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: منشئ طالب",
          en: "Exercise: Student constructor",
        },
        prompt: {
          ar: "طالب باسم وعمر متحقق موجب.",
          en: "Student name and validated positive age.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Student:\n    def __init__(self,name,age):\n        if age<=0: raise ValueError('age positive')\n        self.name=name;self.age=age\nprint(Student('Sara',20).name)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: وسوم آمنة",
          en: "Exercise: safe tags",
        },
        prompt: {
          ar: "كتاب بوسوم افتراضية آمنة وكائنان مستقلان.",
          en: "Book safe default tags, two independent objects.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    def __init__(self,tags=None): self.tags=list(tags or [])\na=Book();b=Book();a.tags.append('x');print(b.tags)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "كتابة __init__ بمعاملات وتهيئة.",
      "التحقق مدخلات ورفع ValueError.",
      "تعريف ثابت كائن وحمايته.",
      "قيم افتراضية آمنة بلا قائمة مشتركة.",
      "منشئات بديلة classmethod لاحقًا تمهيدًا.",
    ],
    takeawaysEn: [
      "Write __init__ with parameters/initialization.",
      "Validate input, raise ValueError.",
      "Define and protect object invariant.",
      "Safe defaults without shared list.",
      "Preview alternative constructors classmethod.",
    ],
    glossary: [
      {
        term: "Constructor",
        definition: {
          ar: "منشئ يهيئ كائنًا عند ولادته.",
          en: "Initializes object at birth.",
        },
      },
      {
        term: "__init__",
        definition: {
          ar: "تابع تهيئة Python.",
          en: "Python initialization method.",
        },
      },
      {
        term: "Invariant",
        definition: {
          ar: "قاعدة صحيحة دائمًا عن كائن.",
          en: "Always-true object rule.",
        },
      },
      {
        term: "ValueError",
        definition: {
          ar: "خطأ قيمة غير صالحة.",
          en: "Invalid value error.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Book:\n    def __init__(self,tags=None):\n        self.tags=list(tags) if tags else []\na=Book();b=Book();a.tags.append('x')\nprint(a.tags,b.tags)",
    quiz: [
      {
        questionAr: "Book(0) صفحات بصفر مع تحقق؟",
        questionEn: "Book(0) pages zero with validation?",
        optionsAr: [
          "ValueError ولا يولد كائن فاسد",
          "كائن بصفر صامت",
          "صفحات تصبح 1",
          "حذف فئة",
        ],
        optionsEn: [
          "ValueError, no corrupt object born",
          "Silent zero object",
          "Pages become 1",
          "Class deleted",
        ],
        answer: 0,
        explanationAr: "فشل مبكر واضح.",
        explanationEn: "Fail fast clearly.",
      },
      {
        questionAr: "افتراضي tags=[] في منشئ؟",
        questionEn: "Default tags=[] in constructor?",
        optionsAr: ["آمن تمامًا", "قائمة مشتركة تتسرب", "لكل كائن نسخة", "نص"],
        optionsEn: [
          "Fully safe",
          "Shared list leaks",
          "Per-object copy",
          "String",
        ],
        answer: 1,
        explanationAr: "استخدم None.",
        explanationEn: "Use None.",
      },
      {
        questionAr: "ثابت رصيد لا سالب يحرسه؟",
        questionEn: "Non-negative balance invariant guarded by?",
        optionsAr: [
          "واجهة فقط",
          "تعليق كود",
          "منشئ وكل تابع يغير رصيدًا",
          "اسم متغير",
        ],
        optionsEn: [
          "UI only",
          "Code comment",
          "Constructor and every balance-changing method",
          "Variable name",
        ],
        answer: 2,
        explanationAr: "كل انتقال حالة.",
        explanationEn: "Every state transition.",
      },
      {
        questionAr: "__init__ يستدعى؟",
        questionEn: "__init__ called?",
        optionsAr: [
          "يدويًا فقط",
          "عند حذف",
          "عند طباعة",
          "تلقائيًا عند صنع كائن",
        ],
        optionsEn: [
          "Manually only",
          "On deletion",
          "On print",
          "Automatically on object creation",
        ],
        answer: 3,
        explanationAr: "تهيئة ولادة.",
        explanationEn: "Birth initialization.",
      },
    ],
  },
  {
    slug: "encapsulation-properties",
    titleAr: "التغليف (Encapsulation) والخصائص المحسوبة property واتفاق _ و__",
    titleEn: "Encapsulation, property, and _ / __ conventions",
    summaryAr:
      "إخفاء تفاصيل داخلية خلف واجهة مضبوطة: property بتحقق، و_ اتفاق خصوصية، و__ تشويه اسم لا أمن.",
    summaryEn:
      "Hiding internals behind controlled interface: validating property, _ privacy convention, __ name mangling not security.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/library/functions.html#property",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح تغليف وفائدته تغييرًا آمنًا.",
      "استخدام property قراءة وكتابة بتحقق.",
      "التمييز _ و__ في Python.",
      "خاصية محسوبة بلا تخزين مكرر.",
      "واجهة عامة صغيرة مقصودة.",
    ],
    objectivesEn: [
      "Explain encapsulation and safe change.",
      "Use property getter/setter with validation.",
      "Distinguish _ and __ in Python.",
      "Computed property without duplicate storage.",
      "Small intentional public interface.",
    ],
    explanationAr: [
      "تغليف (Encapsulation) إخفاء تفاصيل تنفيذ خلف واجهة عامة صغيرة، فيتغير الداخل دون كسر مستخدمي الفئة. كتاب يعرض borrow وavailable لا بنية تخزين إعارته.",
      "property يجعل وصولًا يبدو خاصية لكنه تابع: قراءة محسوبة أو كتابة بتحقق. pages خاصية تحرس ثابت موجب عند كل إسناد كأنه منشئ مصغر.",
      "بادئة _ اتفاق: داخلي لا تلمسه من خارج، بلا منع تقني. بادئة __ تشويه اسم (Name Mangling) يمنع تصادم وراثة عرضي، ليست أمنًا؛ Python يثق بالمبرمج.",
      "خاصية محسوبة مثل is_long من pages لا تخزن نسخة ثانية قد تتناقض. مصدر حقيقة واحد وقيم مشتقة تحسب عند طلب.",
    ],
    explanationEn: [
      "Encapsulation hides implementation behind small public interface, so internals change without breaking class users. Book exposes borrow and available, not loan storage structure.",
      "property makes access look like attribute but runs method: computed read or validating write. pages property guards positive invariant at every assignment like mini-constructor.",
      "_ prefix convention: internal, do not touch outside, no technical block. __ name mangling prevents accidental inheritance collision, not security; Python trusts programmer.",
      "Computed property like is_long from pages stores no second copy to contradict. One source of truth, derived values computed on demand.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "property صفحات بتحقق.",
            "(1) تعريف فئة. (2) منشئ يسند عبر property فيتحقق. (3) حفظ إسناد منشئ. (4) مزيّن property لقراءة. (5) تابع قراءة pages. (6) إرجاع قيمة داخلية _pages. (7) مزيّن كتابة setter. (8) تابع كتابة بقيمة جديدة. (9) فحص موجب. (10) رفع خطأ عند غير موجب. (11) حفظ داخلي بعد تحقق. (12) صنع كتاب وطباعة صفحات.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Validating pages property.",
            "(1) Define class. (2) Constructor assigns via property, validating. (3) Store constructor assignment. (4) property decorator for reading. (5) pages getter method. (6) Return internal _pages. (7) Setter decorator. (8) Setter with new value. (9) Check positive. (10) Raise on non-positive. (11) Store internal after validation. (12) Make book, print pages.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def __init__(self, pages):\n        self.pages = pages\n    @property\n    def pages(self):\n        return self._pages\n    @pages.setter\n    def pages(self, value):\n        if value <= 0:\n            raise ValueError("pages positive")\n        self._pages = value\n\nprint(Book(300).pages)',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "300",
        },
      },
      {
        title: {
          ar: "خاصية محسوبة",
          en: "Computed property",
        },
        paragraphs: {
          ar: [
            "is_long مشتقة من pages فورًا؛ غيّر pages تتحدث بلا مزامنة يدوية أو تناقض مخزن.",
          ],
          en: [
            "is_long derived from pages instantly; change pages and it updates with no manual sync or stored contradiction.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self,pages): self.pages=pages\n    @property\n    def is_long(self): return self.pages>400\nprint(Book(500).is_long)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "True",
        },
      },
      {
        title: {
          ar: "تشويه اسم __",
          en: "Name mangling __",
        },
        paragraphs: {
          ar: [
            "__secret داخل فئة يصبح _Book__secret خارجها؛ يمنع تصادم وراثة لا يمنع وصولًا مقصودًا. لا تعتمد عليه أمنًا.",
          ],
          en: [
            "__secret inside class becomes _Book__secret outside; prevents inheritance collision, not intentional access. Never rely on it for security.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def __init__(self): self.__code=7\nb=Book()\nprint(b._Book__code)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "7",
        },
        table: {
          title: {
            ar: "قرار: واجهة كيف؟",
            en: "Decision: interface how?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "لماذا"],
            en: ["Need", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["كتابة بتحقق", "property setter", "حارس ثابت"],
              cellsEn: [
                "Validating write",
                "property setter",
                "Invariant guard",
              ],
            },
            {
              cellsAr: ["قيمة مشتقة", "property قراءة", "مصدر حقيقة واحد"],
              cellsEn: [
                "Derived value",
                "property getter",
                "One source of truth",
              ],
            },
            {
              cellsAr: ["داخلي اتفاقًا", "_name", "إشارة لا منع"],
              cellsEn: [
                "Conventionally internal",
                "_name",
                "Signal, not block",
              ],
            },
            {
              cellsAr: ["منع تصادم وراثة", "__name", "تشويه اسم"],
              cellsEn: [
                "Avoid inheritance collision",
                "__name",
                "Name mangling",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "خاصية محسوبة بتحقق عند كل إسناد",
          en: "Computed property with validation at every assignment",
        },
        paragraphs: {
          ar: [
            "تغليف إخفاء تفاصيل داخلية خلف واجهة مستقرة: مستخدم حساب يودع ويسحب ولا يعدل رصيدًا مباشرة بقيم مستحيلة. اتفاق شرطة سفلية _رصد يعني داخلي لا تلمس من خارج، وشرطتان __ تشوه اسمًا لحماية أقوى لكنها ليست سرية حقيقية في بايثون. في الكود خاصية property برصيد يقرأ كخاصية ويتحقق عند إسناد؛ واجهة بسيطة وحماية ثابت معًا، وتغيير تخزين داخلي لاحقًا لا يكسر مستخدمين.",
            "وخاصية محسوبة لقيمة مشتقة كاسم كامل من أول وأخير، تحسب عند قراءة فلا تتقادم نسخة مخزنة. ولا تغلف كل خاصية بلا سبب؛ بيانات بسيطة عامة أوضح، وتغليف يبرره تحقق أو حساب أو تغيير مستقبلي محتمل. إفراط getter وsetter لكل حقل ضجيج يخفي نموذجًا بسيطًا. تغليف جيد حدود مسؤولية: داخل فئة يحرس ثوابته، وخارجها يطلب سلوكًا لا يعبث بيانات.",
          ],
          en: [
            "Encapsulation hides internal details behind a stable interface: an account user deposits and withdraws and does not directly modify balance with impossible values. The underscore convention _balance means internal, do not touch from outside, and double underscore __ name-mangles for stronger protection but is not real secrecy in Python. In the code, a balance property reads like an attribute and validates on assignment; simple interface and invariant protection together, and later internal storage change does not break users.",
            "A computed property for a derived value like full name from first and last, calculated on read so no stored copy goes stale. Do not encapsulate every attribute without reason; simple public data is clearer, and encapsulation is justified by validation, computation, or likely future change. Excess getter and setter for every field is noise hiding a simple model. Good encapsulation is a responsibility boundary: inside the class guards its invariants, outside requests behavior and does not tamper with data.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Account:\n    def __init__(self, balance):\n        self.balance = balance  # goes through setter validation\n    @property\n    def balance(self):\n        return self._balance\n    @balance.setter\n    def balance(self, value):\n        if value < 0:\n            raise ValueError(\"balance cannot be negative\")\n        self._balance = value\n\nacc = Account(100)\nacc.balance = 150\nprint(acc.balance)\ntry:\n    acc.balance = -5\nexcept ValueError as e:\n    print(\"rejected:\", e, \"balance still\", acc.balance)",
          explanation: {
            ar: "خاصية برصيد تتحقق عند كل إسناد فترفض سالبًا وتبقي قيمة صحيحة، بواجهة قراءة وكتابة بسيطة.",
            en: "A balance property validates at every assignment, rejecting negative and keeping the correct value, with a simple read-write interface.",
          },
          expectedOutput: "150\nrejected: balance cannot be negative balance still 150",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: __ أمن",
          en: "Mistake: __ is security",
        },
        body: {
          ar: "تشويه اسم فقط.",
          en: "Name mangling only.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تخزين مشتق ومصدره",
          en: "Mistake: storing derived and source",
        },
        body: {
          ar: "تناقض مزامنة.",
          en: "Sync contradiction.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة عامة كل شيء",
          en: "Mistake: everything public interface",
        },
        body: {
          ar: "تغيير داخلي يكسر الكل.",
          en: "Internal change breaks all.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وتصميم: التغليف حارس قواعد لا مجرد إخفاء",
          "en": "Security and design: encapsulation guards rules, not mere hiding"
        },
        "body": {
          "ar": "حين تتيح خاصية تعديل رصيد حساب لأي قيمة يمررها المستدعي، فقد كسرت قاعدة العمل ولو بدت الشيفرة نظيفة. التغليف الحقيقي أن تمر كل التعديلات عبر عمليات تتحقق من القواعد: لا رصيد سالبًا، لا عمر فوق حد معقول، لا حالة تناقض حالة أخرى. اسأل عن كل خاصية قابلة للكتابة: ما القيم التي يجب رفضها، وأين يُفرض الرفض؟",
          "en": "When a property lets any caller set an account balance to any value, you have broken the business rule however clean the code looks. Real encapsulation routes every change through operations that enforce rules: no negative balance, no implausible age, no state contradicting another. Ask of every writable property: which values must be rejected, and where is the rejection enforced?"
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: سعر متحقق",
          en: "Exercise: validated price",
        },
        prompt: {
          ar: "منتج بسعر property لا سالب.",
          en: "Product with non-negative price property.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Product:\n    def __init__(self,price): self.price=price\n    @property\n    def price(self): return self._price\n    @price.setter\n    def price(self,v):\n        if v<0: raise ValueError('price')\n        self._price=v\nprint(Product(10).price)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: خاصية محسوبة",
          en: "Exercise: computed property",
        },
        prompt: {
          ar: "مستطيل بمساحة محسوبة من عرض وارتفاع.",
          en: "Rectangle computed area from width/height.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Rect:\n    def __init__(self,w,h): self.w=w;self.h=h\n    @property\n    def area(self): return self.w*self.h\nprint(Rect(3,4).area)",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح تغليف وفائدته تغييرًا آمنًا.",
      "استخدام property قراءة وكتابة بتحقق.",
      "التمييز _ و__ في Python.",
      "خاصية محسوبة بلا تخزين مكرر.",
      "واجهة عامة صغيرة مقصودة.",
    ],
    takeawaysEn: [
      "Explain encapsulation and safe change.",
      "Use property getter/setter with validation.",
      "Distinguish _ and __ in Python.",
      "Computed property without duplicate storage.",
      "Small intentional public interface.",
    ],
    glossary: [
      {
        term: "Encapsulation",
        definition: {
          ar: "تغليف تفاصيل خلف واجهة.",
          en: "Hiding details behind interface.",
        },
      },
      {
        term: "property",
        definition: {
          ar: "وصول خاصية ينفذ تابعًا.",
          en: "Attribute access running method.",
        },
      },
      {
        term: "Name mangling",
        definition: {
          ar: "تشويه اسم __ لمنع تصادم.",
          en: "__ renaming preventing collision.",
        },
      },
      {
        term: "Public interface",
        definition: {
          ar: "واجهة عامة مقصودة صغيرة.",
          en: "Small intentional public surface.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Book:\n    def __init__(self): self.__code=7\nb=Book()\nprint(b._Book__code)",
    quiz: [
      {
        questionAr: "إسناد pages=-1 مع setter متحقق؟",
        questionEn: "Assign pages=-1 with validating setter?",
        optionsAr: [
          "ValueError وثابت محفوظ",
          "يقبل صامتًا",
          "يصبح صفرًا",
          "يحذف كائنًا",
        ],
        optionsEn: [
          "ValueError, invariant kept",
          "Accepts silently",
          "Becomes zero",
          "Deletes object",
        ],
        answer: 0,
        explanationAr: "حارس عند كل كتابة.",
        explanationEn: "Guard at every write.",
      },
      {
        questionAr: "__secret في Python؟",
        questionEn: "__secret in Python?",
        optionsAr: ["تشفير", "تشويه اسم لا أمن", "منع وصول مطلق", "حذف تلقائي"],
        optionsEn: [
          "Encryption",
          "Name mangling, not security",
          "Absolute access block",
          "Auto-delete",
        ],
        answer: 1,
        explanationAr: "يثق بالمبرمج.",
        explanationEn: "Trusts programmer.",
      },
      {
        questionAr: "is_long مخزنة وpages متغيرة؟",
        questionEn: "Stored is_long, pages changing?",
        optionsAr: [
          "أدق دائمًا",
          "أسرع بلا مخاطرة",
          "تناقض مزامنة محتمل",
          "مطلوب",
        ],
        optionsEn: [
          "Always more accurate",
          "Faster no risk",
          "Possible sync contradiction",
          "Required",
        ],
        answer: 2,
        explanationAr: "احسب مشتقًا.",
        explanationEn: "Compute derived.",
      },
      {
        questionAr: "_internal اتفاق يعني؟",
        questionEn: "_internal convention means?",
        optionsAr: [
          "ممنوع تقنيًا",
          "عام رسمي",
          "محذوف",
          "داخلي لا تلمسه خارجيًا",
        ],
        optionsEn: [
          "Technically forbidden",
          "Officially public",
          "Deleted",
          "Internal, do not touch outside",
        ],
        answer: 3,
        explanationAr: "إشارة اجتماعية.",
        explanationEn: "Social signal.",
      },
    ],
  },
  {
    slug: "abstraction-interfaces-protocols",
    titleAr: "التجريد (Abstraction) والواجهات: ABC وProtocol وعقود سلوك",
    titleEn: "Abstraction and interfaces: ABC, Protocol, behavior contracts",
    summaryAr:
      "إخفاء كيف خلف ماذا: فئات مجردة تفرض توابع، وبروتوكولات هيكلية، وعقد يثق به مستدعٍ دون معرفة تنفيذ.",
    summaryEn:
      "Hiding how behind what: abstract classes enforcing methods, structural protocols, contract callers trust without knowing implementation.",
    duration: "110 دقيقة",
    source: "https://docs.python.org/3/library/abc.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح تجريد وواجهة وعقد.",
      "فئة مجردة ABC بتابع مجرد.",
      "Protocol هيكلي بلا وراثة.",
      "اختيار ABC مقابل Protocol.",
      "برمجة لواجهة لا تنفيذ.",
    ],
    objectivesEn: [
      "Explain abstraction, interface, contract.",
      "ABC with abstract method.",
      "Structural Protocol without inheritance.",
      "Choose ABC vs Protocol.",
      "Program to interface, not implementation.",
    ],
    explanationAr: [
      "تجريد (Abstraction) عرض ماذا يفعل كائن وإخفاء كيف: دافع يدفع مبلغًا، سواء بطاقة أو محفظة. مستدعٍ يعتمد عقدًا لا تفاصيل مزود.",
      "فئة مجردة (Abstract Base Class) بقالب توابع مجردة لا تُنشأ مباشرة؛ فئة فرعية يجب تنفيذ كل مجرد وإلا خطأ إنشاء. فرض صريح داخل عائلة تملكها.",
      "Protocol وصف هيكلي: أي كائن له تابع pay مطابق الشكل يصلح، بلا وراثة منك. مناسب مكتبات خارجية وفحص أنواع ثابت دون ربط تنفيذ.",
      "عقد جيد صغير وواضح أخطاء: pay(amount) يرجع إيصالًا أو يرفع PaymentError. واجهة عملاقة بتوابع كثيرة تجبر منفذين على كذب أو فراغ.",
    ],
    explanationEn: [
      "Abstraction shows what object does, hides how: payer pays amount, card or wallet. Caller depends on contract, not provider details.",
      "Abstract base class with abstract methods cannot instantiate directly; subclass must implement all abstract or creation errors. Explicit enforcement within family you own.",
      "Protocol is structural description: any object with matching pay method qualifies, no inheritance from you. Fits external libraries and static type checking without coupling implementation.",
      "Good contract small with clear errors: pay(amount) returns receipt or raises PaymentError. Giant interface forces implementers to lie or stub emptily.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "فئة مجردة دافع وتنفيذ بطاقة.",
            "(1) استيراد ABC وabstractmethod. (2) فارغ. (3) فئة مجردة Payer. (4) مزيّن تابع مجرد. (5) عقد pay بمبلغ. (6) لا تنفيذ في مجردة. (7) فارغ. (8) بطاقة ترث دافعًا. (9) تنفيذ pay فعلي. (10) إرجاع إيصال نصي. (11) فارغ. (12) صنع بطاقة ودفع وطباعة.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Abstract payer, card implementation.",
            "(1) Import ABC, abstractmethod. (2) Blank. (3) Abstract Payer class. (4) Abstract method decorator. (5) pay contract with amount. (6) No implementation in abstract. (7) Blank. (8) Card inherits payer. (9) Actual pay implementation. (10) Return text receipt. (11) Blank. (12) Make card, pay, print.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from abc import ABC, abstractmethod\n\nclass Payer(ABC):\n    @abstractmethod\n    def pay(self, amount):\n        pass\n\nclass Card(Payer):\n    def pay(self, amount):\n        return f"paid {amount} by card"\n\nprint(Card().pay(50))',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "paid 50 by card",
        },
      },
      {
        title: {
          ar: "Protocol بلا وراثة",
          en: "Protocol without inheritance",
        },
        paragraphs: {
          ar: [
            "أي كائن له pay يطابق بروتوكول دافع هيكليًا؛ فحص أنواع يتحقق شكلًا دون ربط عائلة وراثة.",
          ],
          en: [
            "Any object with pay structurally matches payer protocol; type checker verifies shape without inheritance family coupling.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from typing import Protocol\nclass Payer(Protocol):\n    def pay(self,amount:int)->str: ...\nclass Wallet:\n    def pay(self,amount:int)->str: return f'wallet {amount}'\ndef checkout(p:Payer): return p.pay(20)\nprint(checkout(Wallet()))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "wallet 20",
        },
      },
      {
        title: {
          ar: "نسيان تنفيذ مجرد",
          en: "Forgetting abstract implementation",
        },
        paragraphs: {
          ar: [
            "فئة فرعية بلا pay لا تُنشأ وخطأ يسمي الناقص؛ عقد مفروض مبكرًا أفضل من فشل عند دفع حقيقي.",
          ],
          en: [
            "Subclass without pay cannot instantiate, error names missing; contract enforced early beats failure at real payment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from abc import ABC,abstractmethod\nclass Payer(ABC):\n    @abstractmethod\n    def pay(self,a): pass\nclass Broken(Payer): pass\ntry:\n    Broken()\nexcept TypeError as e:\n    print('cannot instantiate')",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "cannot instantiate",
        },
        table: {
          title: {
            ar: "قرار: ABC أم Protocol؟",
            en: "Decision: ABC or Protocol?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Situation", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["عائلة تملكها وفرض صريح", "ABC", "إنشاء يمنع ناقصًا"],
              cellsEn: [
                "Owned family explicit enforcement",
                "ABC",
                "Creation blocks incomplete",
              ],
            },
            {
              cellsAr: ["مكتبة خارجية بشكل مطابق", "Protocol", "بلا وراثة"],
              cellsEn: [
                "External lib matching shape",
                "Protocol",
                "No inheritance",
              ],
            },
            {
              cellsAr: ["سلوك مشترك أساسي", "ABC بتابع عادي", "إعادة استخدام"],
              cellsEn: ["Shared base behavior", "ABC concrete method", "Reuse"],
            },
            {
              cellsAr: ["فحص أنواع فقط", "Protocol", "هيكلي خفيف"],
              cellsEn: ["Type checking only", "Protocol", "Light structural"],
            },
          ],
        },
      },
      {
        title: {
          ar: "عقد سلوك بلا فرض وراثة: بروتوكول دفع",
          en: "Behavior contract without forcing inheritance: payment protocol",
        },
        paragraphs: {
          ar: [
            "تجريد إظهار ماذا يفعل شيء وإخفاء كيف: دافع يدفع مبلغًا، وتفاصيل بطاقة أو محفظة أو تحويل داخل كل تنفيذ. واجهة عقد سلوك بتوابع مطلوبة؛ فئة مجردة ABC تفرض تنفيذ توابع عند وراثة، وبروتوكول Protocol يكتفي بشكل كائن له توابع مطلوبة دون وراثة. في الكود دافعان مختلفان بواجهة دفع واحدة وكود يستخدمهما بلا معرفة نوع؛ إضافة وسيلة دفع جديدة لا تعدل كود استخدام.",
            "واختر ABC حين تشارك تنفيذًا أساسيًا وتريد فرضًا صريحًا، وبروتوكولًا حين مكتبات خارجية أو مرونة شكل. وواجهة صغيرة متماسكة خير من ضخمة تجبر منفذين على توابع لا يحتاجونها. وتجريد مبكر بلا تنفيذين حقيقيين تعقيد تخميني؛ ابدأ ملموسًا واستخرج واجهة عند تكرار حقيقي. عقد واضح يوثق مدخلات ومخرجات وأخطاء، لا أسماء توابع فقط.",
          ],
          en: [
            "Abstraction shows what a thing does and hides how: a payer pays an amount, and card, wallet, or transfer details live inside each implementation. An interface is a behavior contract with required methods; an abstract class ABC forces method implementation on inheritance, and a Protocol suffices with an object shape having required methods without inheritance. In the code, two different payers with one payment interface and code using them without knowing type; adding a new payment method does not modify usage code.",
            "Choose ABC when sharing base implementation and wanting explicit enforcement, and Protocol for external libraries or shape flexibility. A small cohesive interface beats a huge one forcing implementers into methods they do not need. Early abstraction without two real implementations is speculative complexity; start concrete and extract an interface at real repetition. A clear contract documents inputs, outputs, and errors, not method names only.",
          ],
        },
        code: {
          language: "python",
          snippet: "class CardPayment:\n    def pay(self, amount):\n        return f\"card charged {amount}\"\n\nclass WalletPayment:\n    def pay(self, amount):\n        return f\"wallet debited {amount}\"\n\ndef checkout(payer, amount):  # depends on contract, not concrete type\n    return payer.pay(amount)\n\nprint(checkout(CardPayment(), 50))\nprint(checkout(WalletPayment(), 50))",
          explanation: {
            ar: "وسيلتا دفع مختلفتان بعقد دفع واحد، وكود شراء يعمل مع أي منفذ عقد بلا معرفة تفاصيله الداخلية.",
            en: "Two different payment methods with one pay contract, and checkout code works with any contract implementer without knowing its internal details.",
          },
          expectedOutput: "card charged 50\nwallet debited 50",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: واجهة عملاقة",
          en: "Mistake: giant interface",
        },
        body: {
          ar: "منفذون يكذبون بفراغ.",
          en: "Implementers stub-lie.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجريد بلا منفذ ثانٍ أبدًا",
          en: "Mistake: abstraction never second impl",
        },
        body: {
          ar: "تعقيد بلا عائد أحيانًا.",
          en: "Complexity no return sometimes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عقد أخطاء غامض",
          en: "Mistake: vague error contract",
        },
        body: {
          ar: "مستدعٍ لا يعرف يعالج.",
          en: "Caller cannot handle.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: محفظة دافع",
          en: "Exercise: wallet payer",
        },
        prompt: {
          ar: "نفذ Payer بمحفظة وادفع مبلغًا.",
          en: "Implement Payer with wallet, pay amount.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "from abc import ABC,abstractmethod\nclass Payer(ABC):\n    @abstractmethod\n    def pay(self,a): pass\nclass Wallet(Payer):\n    def pay(self,a): return f'wallet {a}'\nprint(Wallet().pay(30))",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: بروتوكول قابل طباعة",
          en: "Exercise: printable protocol",
        },
        prompt: {
          ar: "Protocol بتابع render وكائن مطابق.",
          en: "Protocol render method, matching object.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "from typing import Protocol\nclass Renderable(Protocol):\n    def render(self)->str: ...\nclass Page:\n    def render(self): return 'page'\nprint(Page().render())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح تجريد وواجهة وعقد.",
      "فئة مجردة ABC بتابع مجرد.",
      "Protocol هيكلي بلا وراثة.",
      "اختيار ABC مقابل Protocol.",
      "برمجة لواجهة لا تنفيذ.",
    ],
    takeawaysEn: [
      "Explain abstraction, interface, contract.",
      "ABC with abstract method.",
      "Structural Protocol without inheritance.",
      "Choose ABC vs Protocol.",
      "Program to interface, not implementation.",
    ],
    glossary: [
      {
        term: "Abstraction",
        definition: {
          ar: "عرض ماذا وإخفاء كيف.",
          en: "Show what, hide how.",
        },
      },
      {
        term: "ABC",
        definition: {
          ar: "فئة مجردة تفرض توابع.",
          en: "Abstract class enforcing methods.",
        },
      },
      {
        term: "Protocol",
        definition: {
          ar: "وصف هيكلي شكل سلوك.",
          en: "Structural behavior shape.",
        },
      },
      {
        term: "Contract",
        definition: {
          ar: "عقد واجهة وأخطاء.",
          en: "Interface/error contract.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "from abc import ABC,abstractmethod\nclass Payer(ABC):\n    @abstractmethod\n    def pay(self,a): pass\nclass Broken(Payer): pass\ntry:\n    Broken()\nexcept TypeError as e:\n    print('cannot instantiate')",
    quiz: [
      {
        questionAr: "فئة فرعية بلا تنفيذ مجرد؟",
        questionEn: "Subclass missing abstract impl?",
        optionsAr: [
          "لا تُنشأ وخطأ يسمي ناقصًا",
          "تنشأ وتعمل",
          "تُحذف",
          "تصبح قاموسًا",
        ],
        optionsEn: [
          "Cannot instantiate, error names missing",
          "Creates and works",
          "Deleted",
          "Becomes dict",
        ],
        answer: 0,
        explanationAr: "فرض مبكر.",
        explanationEn: "Early enforcement.",
      },
      {
        questionAr: "Protocol يطابق بـ؟",
        questionEn: "Protocol matches by?",
        optionsAr: [
          "اسم فئة فقط",
          "شكل توابع هيكليًا بلا وراثة",
          "وراثة إجبارية",
          "لون كود",
        ],
        optionsEn: [
          "Class name only",
          "Structural method shape, no inheritance",
          "Mandatory inheritance",
          "Code color",
        ],
        answer: 1,
        explanationAr: "هيكلي لا اسمي.",
        explanationEn: "Structural not nominal.",
      },
      {
        questionAr: "واجهة بعشرين تابعًا لمنفذ يحتاج اثنين؟",
        questionEn: "20-method interface, implementer needs two?",
        optionsAr: [
          "تصميم مثالي",
          "أمان أعلى",
          "واجهة عملاقة تجبر كذبًا",
          "سرعة",
        ],
        optionsEn: [
          "Ideal design",
          "Higher security",
          "Giant interface forcing stubs",
          "Speed",
        ],
        answer: 2,
        explanationAr: "عقد صغير مركز.",
        explanationEn: "Small focused contract.",
      },
      {
        questionAr: "مستدعٍ يعتمد عقد pay لا مزودًا؟",
        questionEn: "Caller depends pay contract not provider?",
        optionsAr: [
          "بطء حتمي",
          "منع اختبار",
          "حذف أخطاء",
          "تبديل تنفيذ بلا كسر مستدعٍ",
        ],
        optionsEn: [
          "Inevitable slowness",
          "Blocks testing",
          "Deletes errors",
          "Swap implementation without breaking caller",
        ],
        answer: 3,
        explanationAr: "برمجة لواجهة.",
        explanationEn: "Program to interface.",
      },
    ],
  },
  {
    slug: "inheritance-super-overriding",
    titleAr: "الوراثة (Inheritance) وsuper وتجاوز التوابع بمسؤولية",
    titleEn: "Inheritance, super, and responsible method overriding",
    summaryAr:
      "علاقة هو نوع من: كتاب إلكتروني كتاب، إعادة استخدام وتخصص، super لاستدعاء أب، ومخاطر تسلسل عميق.",
    summaryEn:
      "Is-a relationship: ebook is a book, reuse and specialization, super calling parent, deep hierarchy risks.",
    duration: "70 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html#inheritance",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "نمذجة علاقة is-a صحيحة.",
      "وراثة خصائص وتوابع وتخصصها.",
      "استخدام super في منشئ وتابع.",
      "تجاوز تابع مع حفظ عقد أب.",
      "كشف وراثة خاطئة لتشابه كود فقط.",
    ],
    objectivesEn: [
      "Model correct is-a relationship.",
      "Inherit and specialize attributes/methods.",
      "Use super in constructor/method.",
      "Override preserving parent contract.",
      "Spot wrong inheritance for code similarity only.",
    ],
    explanationAr: [
      "وراثة (Inheritance) فئة فرعية تأخذ خصائص وتوابع أب وتضيف أو تخصص. شرطها علاقة هو نوع من (is-a) حقيقية: كتاب إلكتروني كتاب، سيارة ليست محركًا بل لها محرك.",
      "super() يستدعي تنفيذ أب: منشئ فرعي يهيئ جزء أب بـsuper().__init__ ثم يضيف خاصه، فلا يكرر تحققًا ولا ينسى خاصية.",
      "تجاوز (Overriding) إعادة تعريف تابع أب بسلوك متخصص مع حفظ عقد: نفس معاملات ومعنى وإرجاع متوافق. كسر عقد يفاجئ مستدعين يثقون أبًا.",
      "تسلسل وراثة عميق هش: تغيير جد يكسر أحفادًا بعيدين. فضّل عمقًا ضحلًا وتركيبًا حين علاقة ليست is-a صارمة، كما في وحدة لاحقة.",
    ],
    explanationEn: [
      "Inheritance: subclass takes parent attributes/methods, adds or specializes. Requires true is-a: ebook is a book; car is not engine, it has engine.",
      "super() calls parent implementation: subclass constructor initializes parent part via super().__init__, then adds own—no duplicated validation or forgotten attribute.",
      "Overriding redefines parent method with specialized behavior preserving contract: same parameters, meaning, compatible return. Breaking contract surprises callers trusting parent.",
      "Deep inheritance hierarchy is fragile: grandparent change breaks distant descendants. Prefer shallow depth and composition when not strict is-a, later unit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "كتاب إلكتروني يرث كتابًا.",
            "(1) فئة أب كتاب. (2) منشئ أب بعنوان. (3) حفظ عنوان. (4) تابع وصف أب. (5) إرجاع وصف عنوان. (6) فارغ. (7) كتاب إلكتروني يرث كتابًا. (8) منشئ فرعي بعنوان وحجم. (9) تهيئة جزء أب بـsuper. (10) حفظ حجم خاص. (11) فارغ. (12) صنع إلكتروني واستخدام تابع موروث.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "Ebook inherits book.",
            "(1) Parent Book class. (2) Parent constructor title. (3) Store title. (4) Parent describe method. (5) Return title description. (6) Blank. (7) EBook inherits Book. (8) Subclass constructor title/size. (9) Initialize parent part via super. (10) Store own size. (11) Blank. (12) Make ebook, use inherited method.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def __init__(self, title):\n        self.title = title\n    def describe(self):\n        return f"Book: {self.title}"\n\nclass EBook(Book):\n    def __init__(self, title, size_mb):\n        super().__init__(title)\n        self.size_mb = size_mb\n\nprint(EBook("Python", 5).describe())',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "Book: Python",
        },
      },
      {
        title: {
          ar: "تجاوز متخصص",
          en: "Specialized override",
        },
        paragraphs: {
          ar: [
            "EBook يصف بحجم ملف مضافًا لوصف أب عبر super().describe()؛ تخصص بلا تكرار ولا كسر عقد نصي.",
          ],
          en: [
            "EBook describes with file size added to parent description via super().describe(); specialization without duplication or breaking text contract.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Book:\n    def describe(self): return 'Book'\nclass EBook(Book):\n    def describe(self): return super().describe()+' (ebook)'\nprint(EBook().describe())",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "Book (ebook)",
        },
      },
      {
        title: {
          ar: "is-a مقابل has-a",
          en: "is-a versus has-a",
        },
        paragraphs: {
          ar: [
            "مكتبة ليست كتابًا بل لها كتب؛ وراثة مكتبة من كتاب لتشابه عنوان عبث يكسر معنى. تركيب قائمة كتب داخل مكتبة صحيح.",
          ],
          en: [
            "Library is not a book, it has books; inheriting library from book for title similarity is nonsense breaking meaning. Composing book list inside library is correct.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Library:\n    def __init__(self): self.books=[]\nlib=Library();lib.books.append('Python')\nprint(lib.books)",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['Python']",
        },
        table: {
          title: {
            ar: "قرار: وراثة أم تركيب؟",
            en: "Decision: inheritance or composition?",
          },
          headers: {
            ar: ["العلاقة", "الاختيار", "مثال"],
            en: ["Relationship", "Choice", "Example"],
          },
          rows: [
            {
              cellsAr: ["هو نوع من", "وراثة", "إلكتروني كتاب"],
              cellsEn: ["Is-a", "Inheritance", "Ebook is book"],
            },
            {
              cellsAr: ["له جزء", "تركيب", "سيارة لها محرك"],
              cellsEn: ["Has-a", "Composition", "Car has engine"],
            },
            {
              cellsAr: ["تشابه كود فقط", "دالة/تركيب", "لا قرابة معنى"],
              cellsEn: [
                "Code similarity only",
                "Function/composition",
                "No meaning kinship",
              ],
            },
            {
              cellsAr: ["عقد سلوك فقط", "واجهة/Protocol", "دافع بأشكال"],
              cellsEn: [
                "Behavior contract only",
                "Interface/Protocol",
                "Payer forms",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "وراثة علاقة هو وsuper يستدعي أبًا بمسؤولية",
          en: "Inheritance as is-a relation and super calling parent responsibly",
        },
        paragraphs: {
          ar: [
            "وراثة علاقة «هو نوع من»: حساب توفير هو حساب بفائدة، فيرث رصيدًا وإيداعًا ويضيف أو يعدل سلوكًا. تجاوز تابع يعيد تعريفه في ابن، وsuper يستدعي تنفيذ أب ليبني عليه لا يكرره. في الكود حساب توفير يرث منشئ أب عبر super ويضيف فائدة؛ تهيئة أب لا تنسى فلا كائن نصف مهيأ. ووراثة عميقة متسلسلة هشة: تغيير أب يكسر أحفادًا بعيدين، فعمق ضحل وتركيب غالبًا أسلم.",
            "واختبر علاقة هو بصدق: مربع هو مستطيل رياضيًا لكن تعديل عرض مستقل يكسر ثابت مربع برمجيًا، فالوراثة قد تخون توقعات مستخدم أب. ابن يجب يقبل حيث يتوقع أب دون مفاجأة سلوك. وإن كانت علاقة «يملك» كسيارة تملك محركًا فتركيب لا وراثة. وراثة أداة مشاركة سلوك وعقد، لا اختصار نسخ كود بأي ثمن.",
          ],
          en: [
            "Inheritance is an 'is a kind of' relation: a savings account is an account with interest, inheriting balance and deposit and adding or modifying behavior. Overriding a method redefines it in the child, and super calls the parent implementation to build on it, not repeat it. In the code, a savings account inherits the parent constructor via super and adds interest; parent initialization is not forgotten, so no half-initialized object. Deep chained inheritance is fragile: a parent change breaks distant descendants, so shallow depth and composition are usually safer.",
            "Test the is-a relation honestly: a square is a rectangle mathematically, but independently modifying width breaks the square invariant in code, so inheritance may betray parent-user expectations. A child must be acceptable where a parent is expected without behavior surprise. If the relation is 'has a', like a car has an engine, composition not inheritance. Inheritance is a behavior-and-contract sharing tool, not a code-copying shortcut at any price.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Account:\n    def __init__(self, owner, balance):\n        self.owner, self.balance = owner, balance\n    def describe(self):\n        return f\"{self.owner}: {self.balance}\"\n\nclass SavingsAccount(Account):\n    def __init__(self, owner, balance, rate):\n        super().__init__(owner, balance)\n        self.rate = rate\n    def add_interest(self):\n        self.balance = round(self.balance * (1 + self.rate), 2)\n        return self.balance\n\nacc = SavingsAccount(\"Sara\", 1000, 0.05)\nprint(acc.describe())\nprint(\"after interest:\", acc.add_interest())",
          explanation: {
            ar: "حساب توفير يرث تهيئة ووصف أب عبر super ويضيف فائدة، فمشاركة سلوك بلا تكرار كود أب.",
            en: "A savings account inherits parent initialization and description via super and adds interest, sharing behavior without repeating parent code.",
          },
          expectedOutput: "Sara: 1000\nafter interest: 1050.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وراثة لتشابه كود",
          en: "Mistake: inheritance for code similarity",
        },
        body: {
          ar: "قرابة كاذبة هشة.",
          en: "False fragile kinship.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان super منشئ",
          en: "Mistake: forgetting super constructor",
        },
        body: {
          ar: "خصائص أب مفقودة.",
          en: "Missing parent attributes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تجاوز يكسر عقدًا",
          en: "Mistake: override breaking contract",
        },
        body: {
          ar: "مستدعو أب ينكسرون.",
          en: "Parent callers break.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: كتاب صوتي",
          en: "Exercise: audiobook",
        },
        prompt: {
          ar: "AudioBook يرث Book بمدة ووصف متخصص.",
          en: "AudioBook inherits Book with duration, specialized describe.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Book:\n    def __init__(self,t): self.title=t\n    def describe(self): return self.title\nclass AudioBook(Book):\n    def __init__(self,t,h): super().__init__(t);self.hours=h\n    def describe(self): return f'{self.title} {self.hours}h'\nprint(AudioBook('Python',6).describe())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: موظف ومدير",
          en: "Exercise: employee/manager",
        },
        prompt: {
          ar: "Manager يرث Employee بفريق وحفظ عقد وصف.",
          en: "Manager inherits Employee with team, preserving describe contract.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Employee:\n    def __init__(self,n): self.name=n\n    def describe(self): return self.name\nclass Manager(Employee):\n    def describe(self): return super().describe()+' manager'\nprint(Manager('Sara').describe())",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نمذجة علاقة is-a صحيحة.",
      "وراثة خصائص وتوابع وتخصصها.",
      "استخدام super في منشئ وتابع.",
      "تجاوز تابع مع حفظ عقد أب.",
      "كشف وراثة خاطئة لتشابه كود فقط.",
    ],
    takeawaysEn: [
      "Model correct is-a relationship.",
      "Inherit and specialize attributes/methods.",
      "Use super in constructor/method.",
      "Override preserving parent contract.",
      "Spot wrong inheritance for code similarity only.",
    ],
    glossary: [
      {
        term: "Inheritance",
        definition: {
          ar: "وراثة خصائص وتوابع أب.",
          en: "Taking parent attributes/methods.",
        },
      },
      {
        term: "super()",
        definition: {
          ar: "استدعاء تنفيذ أب.",
          en: "Call parent implementation.",
        },
      },
      {
        term: "Overriding",
        definition: {
          ar: "تجاوز تابع بسلوك متخصص.",
          en: "Redefine method specialized.",
        },
      },
      {
        term: "is-a",
        definition: {
          ar: "علاقة هو نوع من.",
          en: "Is-a relationship.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Library:\n    def __init__(self): self.books=[]\nlib=Library();lib.books.append('Python')\nprint(lib.books)",
    quiz: [
      {
        questionAr: "سيارة ومحرك علاقة؟",
        questionEn: "Car and engine relationship?",
        optionsAr: [
          "has-a تركيب لا وراثة",
          "is-a وراثة",
          "لا علاقة",
          "واجهة فقط",
        ],
        optionsEn: [
          "Has-a composition, not inheritance",
          "Is-a inheritance",
          "No relation",
          "Interface only",
        ],
        answer: 0,
        explanationAr: "سيارة لها محرك.",
        explanationEn: "Car has engine.",
      },
      {
        questionAr: "منشئ فرعي بلا super؟",
        questionEn: "Subclass constructor without super?",
        optionsAr: [
          "أسرع وآمن",
          "خصائص أب قد تفتقد",
          "يهيئ تلقائيًا",
          "يحذف أبًا",
        ],
        optionsEn: [
          "Faster and safe",
          "Parent attributes may be missing",
          "Auto-initializes",
          "Deletes parent",
        ],
        answer: 1,
        explanationAr: "هيئ جزء أب صراحة.",
        explanationEn: "Initialize parent part explicitly.",
      },
      {
        questionAr: "تجاوز يغير معنى إرجاع جذريًا؟",
        questionEn: "Override radically changes return meaning?",
        optionsAr: ["تخصص سليم", "مطلوب", "كسر عقد أب", "أسرع"],
        optionsEn: [
          "Sound specialization",
          "Required",
          "Breaks parent contract",
          "Faster",
        ],
        answer: 2,
        explanationAr: "حفظ عقد مستدعين.",
        explanationEn: "Preserve caller contract.",
      },
      {
        questionAr: "تسلسل وراثة عميق جدًا؟",
        questionEn: "Very deep hierarchy?",
        optionsAr: [
          "أقوى دائمًا",
          "بلا كلفة",
          "يمنع أخطاء",
          "هش تغيير جد يكسر أحفادًا",
        ],
        optionsEn: [
          "Always stronger",
          "No cost",
          "Prevents errors",
          "Fragile, grandparent change breaks descendants",
        ],
        answer: 3,
        explanationAr: "ضحل وتركيب غالبًا.",
        explanationEn: "Shallow and composition usually.",
      },
    ],
  },
  {
    slug: "polymorphism-duck-typing",
    titleAr: "تعدد الأشكال (Polymorphism) وكتابة البطة (Duck Typing) في Python",
    titleEn: "Polymorphism and duck typing in Python",
    summaryAr:
      "واجهة واحدة سلوكيات كثيرة: قائمة كتب وأقراص تصف نفسها، وبطة Python تثق بسلوك لا نسب.",
    summaryEn:
      "One interface many behaviors: books and discs describe themselves; Python duck typing trusts behavior, not lineage.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/tutorial/classes.html",
    prerequisitesAr: [
      "موضع الكورس: عائلة هندسة البرمجيات، من الصفر بـPython؛ يفيد بعد أساسيات Python لكن كل مصطلح يشرح عند أول ظهوره.",
      "من الصفر: كل مصطلح جديد يُشرح بلغة بسيطة عند أول ظهوره مع اسمه الإنجليزي.",
    ],
    prerequisitesEn: [
      "Placement: software engineering family, from zero in Python; Python basics help but every term is explained at first use.",
      "From zero: every new term is explained simply at first use with its English name.",
    ],
    objectivesAr: [
      "شرح تعدد أشكال بمثال قائمة.",
      "استدعاء تابع موحد على أنواع مختلفة.",
      "كتابة بطة وحدودها أخطاء.",
      "إضافة نوع جديد بلا تعديل مستدعٍ.",
      "تمييز تعدد أشكال وراثة وبروتوكول.",
    ],
    objectivesEn: [
      "Explain polymorphism with list example.",
      "Call uniform method on different types.",
      "Duck typing and error limits.",
      "Add new type without modifying caller.",
      "Distinguish inheritance/protocol polymorphism.",
    ],
    explanationAr: [
      "تعدد أشكال (Polymorphism) استدعاء واحد describe() على كتاب وإلكتروني وصوتي، كل ينفذ بطريقته. مستدعٍ لا يفحص نوعًا بسلسلة if؛ يثق عقدًا.",
      "كتابة بطة (Duck Typing): إن مشى كبطة وصاح كبطة فهو بطة لغرضك. Python يهتم بوجود تابع لا نسب فئة؛ مرونة قوية وخطأ واضح إن غاب تابع.",
      "إضافة نوع جديد بتنفيذ عقد توسع نظامًا بلا لمس مستدعٍ: مبدأ مفتوح للإضافة مغلق للتعديل تمهيدًا لوحدة SOLID.",
      "حدود بطة: كائن له pay بمعنى مختلف صدفة يمر شكلًا ويكسر معنى. عقود موثقة واختبارات وبروتوكولات تحرس دلالة لا شكلًا فقط.",
    ],
    explanationEn: [
      "Polymorphism: one describe() call on book, ebook, audiobook, each implementing own way. Caller does not type-check with if-chain; trusts contract.",
      "Duck typing: if it walks and quacks like a duck, it is a duck for your purpose. Python cares method exists, not class lineage; strong flexibility, clear error if method missing.",
      "Adding new type implementing contract extends system without touching caller: open for extension, closed for modification, previewing SOLID unit.",
      "Duck limit: object with pay meaning different thing passes shape, breaks semantics. Documented contracts, tests, protocols guard meaning, not just shape.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا (Easy Example First)",
          en: "Start here: easy example first",
        },
        paragraphs: {
          ar: [
            "قائمة أنواع تصف نفسها.",
            "(1) فئة كتاب. (2) تابع وصف كتاب. (3) إرجاع book. (4) فارغ. (5) فئة قرص مستقلة. (6) تابع وصف قرص بنفس اسم. (7) إرجاع disc. (8) فارغ. (9) حلقة على قائمة نوعين. (10) استدعاء موحد كل يتصرف بطريقته.",
            "غيّر قيمة واحدة في المثال وشغّله مجددًا ولاحظ الفرق؛ التجربة الصغيرة تثبّت الفكرة قبل التفاصيل.",
          ],
          en: [
            "List of types describing themselves.",
            "(1) Book class. (2) Book describe method. (3) Return book. (4) Blank. (5) Independent Disc class. (6) Disc describe same name. (7) Return disc. (8) Blank. (9) Loop over two types. (10) Uniform call, each behaves own way.",
            "Change one value, run it again, and observe the difference; the small experiment fixes the idea before details.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class Book:\n    def describe(self):\n        return "book"\n\nclass Disc:\n    def describe(self):\n        return "disc"\n\nfor item in [Book(), Disc()]:\n    print(item.describe())',
          explanation: {
            ar: "مثال صغير كامل قابل للنسخ والتشغيل؛ شرحه سطرًا سطرًا أعلاه.",
            en: "A small complete copy-and-run example; explained line by line above.",
          },
          expectedOutput: "book\ndisc",
        },
      },
      {
        title: {
          ar: "بلا سلسلة if نوع",
          en: "No type if-chain",
        },
        paragraphs: {
          ar: [
            "مستدعٍ يطبع describe لكل عنصر؛ إضافة مجلة بتنفيذ describe تدخل قائمة بلا تعديل حلقة. توسع بلا جراحة مستدعٍ.",
          ],
          en: [
            "Caller prints describe per item; adding magazine implementing describe enters list without loop change. Extension without caller surgery.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Magazine:\n    def describe(self): return 'magazine'\nprint([x.describe() for x in [Magazine()]])",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "['magazine']",
        },
      },
      {
        title: {
          ar: "بطة بلا نسب",
          en: "Duck without lineage",
        },
        paragraphs: {
          ar: [
            "قرص لا يرث كتابًا لكنه يصف؛ Python يقبله في حلقة وصف. نسب ليس شرط سلوك في لغة ديناميكية.",
          ],
          en: [
            "Disc does not inherit book but describes; Python accepts in describe loop. Lineage is not behavior requirement in dynamic language.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "class Disc:\n    def describe(self): return 'disc'\ndef show(x): return x.describe()\nprint(show(Disc()))",
          explanation: {
            ar: "لاحظ كيف يبني هذا على المثال السهل خطوة واحدة في كل مرة.",
            en: "Notice how this builds on the easy example one step at a time.",
          },
          expectedOutput: "disc",
        },
        table: {
          title: {
            ar: "قرار: تعدد أشكال كيف؟",
            en: "Decision: polymorphism how?",
          },
          headers: {
            ar: ["الحالة", "الأسلوب", "لماذا"],
            en: ["Situation", "Style", "Why"],
          },
          rows: [
            {
              cellsAr: ["عائلة is-a", "وراثة وتجاوز", "عقد أب"],
              cellsEn: [
                "Is-a family",
                "Inheritance/override",
                "Parent contract",
              ],
            },
            {
              cellsAr: ["أنواع مستقلة بشكل", "بطة/Protocol", "مرونة بلا نسب"],
              cellsEn: [
                "Independent types same shape",
                "Duck/Protocol",
                "Flexibility no lineage",
              ],
            },
            {
              cellsAr: ["إضافة أنواع متكررة", "عقد موحد", "بلا تعديل مستدعٍ"],
              cellsEn: [
                "Frequent new types",
                "Uniform contract",
                "No caller change",
              ],
            },
            {
              cellsAr: ["معنى مختلف صدفة", "عقد موثق واختبار", "دلالة لا شكل"],
              cellsEn: [
                "Accidental different meaning",
                "Documented contract/tests",
                "Semantics not shape",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تعدد أشكال: كود واحد وأشكال سلوك كثيرة",
          en: "Polymorphism: one code, many behavior shapes",
        },
        paragraphs: {
          ar: [
            "تعدد أشكال كود واحد يعمل مع أنواع كثيرة بسلوك كل نوع: قائمة أشكال ترسم كل منها بطريقتها، أو وسائل دفع تدفع كل منها بتفاصيلها. كتابة بطة في بايثون: إن مشى كبطة وصاح كبطة عاملناه بطة، أي عقد بشكل توابع لا شجرة وراثة مفروضة. في الكود إشعارات بريد ورسائل بواجهة إرسال واحدة وحلقة موحدة؛ إضافة قناة جديدة لا تعدل حلقة.",
            "وقوة تعدد أشكال إلغاء سلاسل شرط نوع متناثرة: بدل فحص نوع في كل مكان، سلوك داخل كل فئة. وخطر كتابة بطة أخطاء عقد تظهر وقت تشغيل متأخرًا؛ اختبارات عقد وتلميحات أنواع وبروتوكولات تضبطها. وواجهة موحدة بمعنى موحد: تابع إرسال يرجع نجاحًا ويرفع أخطاء متوقعة بنفس دلالة عبر قنوات، وإلا تعدد أشكال شكلي يخفي مفاجآت.",
          ],
          en: [
            "Polymorphism is one code working with many types by each type's behavior: a list of shapes each drawing its way, or payment methods each paying with its details. Duck typing in Python: if it walks like a duck and quacks like a duck, treat it as a duck, meaning a contract by method shape, not a forced inheritance tree. In the code, email and SMS notifications with one send interface and a unified loop; adding a new channel does not modify the loop.",
            "Polymorphism's power is eliminating scattered type-condition chains: instead of checking type everywhere, behavior lives inside each class. Duck typing's danger is contract errors appearing late at runtime; contract tests, type hints, and protocols control it. A unified interface with unified meaning: a send method returns success and raises expected errors with the same semantics across channels, otherwise formal polymorphism hides surprises.",
          ],
        },
        code: {
          language: "python",
          snippet: "class Email:\n    def send(self, msg):\n        return f\"email: {msg}\"\n\nclass Sms:\n    def send(self, msg):\n        return f\"sms: {msg}\"\n\nfor channel in [Email(), Sms()]:\n    print(channel.send(\"Your order shipped\"))",
          explanation: {
            ar: "قناتا إشعار مختلفتان بواجهة إرسال واحدة وحلقة موحدة، فإضافة قناة ثالثة لا تعدل كود إرسال.",
            en: "Two different notification channels with one send interface and a unified loop, so adding a third channel does not modify sending code.",
          },
          expectedOutput: "email: Your order shipped\nsms: Your order shipped",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: سلسلة if نوع",
          en: "Mistake: type if-chain",
        },
        body: {
          ar: "كل نوع جديد يعدل مستدعيًا.",
          en: "Each new type modifies caller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: شكل بلا معنى",
          en: "Mistake: shape without meaning",
        },
        body: {
          ar: "بطة كاذبة تكسر دلالة.",
          en: "False duck breaks semantics.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عقد غير موثق",
          en: "Mistake: undocumented contract",
        },
        body: {
          ar: "منفذون يخمنون معنى.",
          en: "Implementers guess meaning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: أشكال مساحة",
          en: "Exercise: shape areas",
        },
        prompt: {
          ar: "دائرة ومربع بتابع area وحلقة موحدة.",
          en: "Circle/square area method, uniform loop.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Square:\n    def area(self): return 16\nclass Circle:\n    def area(self): return 28.27\nprint([s.area() for s in [Square(),Circle()]])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: إشعارات",
          en: "Exercise: notifications",
        },
        prompt: {
          ar: "بريد ورسالة بتابع send وحلقة إرسال.",
          en: "Email/SMS send method, sending loop.",
        },
        requirements: {
          ar: [
            "نفّذ بنفسك قبل قراءة الحل.",
            "تحقق من المخرجات حرفيًا وغيّر قيمة واحدة.",
          ],
          en: [
            "Do it yourself before reading the solution.",
            "Verify output literally and change one value.",
          ],
        },
        hint: {
          ar: "ابدأ من المثال السهل في أول الدرس وعدّله تدريجيًا.",
          en: "Start from the easy example at the lesson start and modify gradually.",
        },
        solution: {
          language: "python",
          code: "class Email:\n    def send(self,m): return 'email '+m\nclass Sms:\n    def send(self,m): return 'sms '+m\nprint([c.send('hi') for c in [Email(),Sms()]])",
          explanation: {
            ar: "حل كامل قابل للتشغيل؛ قارنه بحلك واشرح الفرق.",
            en: "Complete runnable solution; compare with yours and explain the difference.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شرح تعدد أشكال بمثال قائمة.",
      "استدعاء تابع موحد على أنواع مختلفة.",
      "كتابة بطة وحدودها أخطاء.",
      "إضافة نوع جديد بلا تعديل مستدعٍ.",
      "تمييز تعدد أشكال وراثة وبروتوكول.",
    ],
    takeawaysEn: [
      "Explain polymorphism with list example.",
      "Call uniform method on different types.",
      "Duck typing and error limits.",
      "Add new type without modifying caller.",
      "Distinguish inheritance/protocol polymorphism.",
    ],
    glossary: [
      {
        term: "Polymorphism",
        definition: {
          ar: "واجهة واحدة سلوكيات كثيرة.",
          en: "One interface many behaviors.",
        },
      },
      {
        term: "Duck typing",
        definition: {
          ar: "ثقة بسلوك لا نسب.",
          en: "Trust behavior not lineage.",
        },
      },
      {
        term: "Contract",
        definition: {
          ar: "عقد معنى وتابع.",
          en: "Meaning/method contract.",
        },
      },
      {
        term: "Extension",
        definition: {
          ar: "إضافة نوع بلا تعديل مستدعٍ.",
          en: "Add type without caller change.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "class Disc:\n    def describe(self): return 'disc'\ndef show(x): return x.describe()\nprint(show(Disc()))",
    quiz: [
      {
        questionAr: "حلقة describe على أنواع مختلفة؟",
        questionEn: "describe loop over different types?",
        optionsAr: ["تعدد أشكال", "وراثة إجبارية", "قاموس", "استثناء"],
        optionsEn: [
          "Polymorphism",
          "Mandatory inheritance",
          "Dict",
          "Exception",
        ],
        answer: 0,
        explanationAr: "استدعاء موحد سلوكيات كثيرة.",
        explanationEn: "Uniform call many behaviors.",
      },
      {
        questionAr: "كائن بلا describe في حلقة؟",
        questionEn: "Object without describe in loop?",
        optionsAr: [
          "يتخطى صامتًا",
          "AttributeError واضح",
          "يرجع None",
          "ينشئ تابعًا",
        ],
        optionsEn: [
          "Skips silently",
          "Clear AttributeError",
          "Returns None",
          "Creates method",
        ],
        answer: 1,
        explanationAr: "بطة غائبة الصوت.",
        explanationEn: "Duck missing quack.",
      },
      {
        questionAr: "إضافة مجلة بعقد describe؟",
        questionEn: "Add magazine with describe contract?",
        optionsAr: [
          "تعديل كل حلقة",
          "حذف كتاب",
          "تدخل بلا تعديل مستدعٍ",
          "وراثة إجبارية قرص",
        ],
        optionsEn: [
          "Modify every loop",
          "Delete book",
          "Enters without caller change",
          "Must inherit disc",
        ],
        answer: 2,
        explanationAr: "مفتوح إضافة.",
        explanationEn: "Open for extension.",
      },
      {
        questionAr: "pay بمعنى مختلف صدفة؟",
        questionEn: "pay with different meaning accidentally?",
        optionsAr: ["مثالي", "أمان", "سرعة", "شكل يمر ومعنى ينكسر"],
        optionsEn: [
          "Ideal",
          "Security",
          "Speed",
          "Shape passes, semantics break",
        ],
        answer: 3,
        explanationAr: "عقد دلالي واختبار.",
        explanationEn: "Semantic contract and tests.",
      },
    ],
  },
];
