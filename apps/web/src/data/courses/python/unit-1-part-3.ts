import type { CourseLesson } from "@/data/course-types";

export const pythonUnit1Part3: CourseLesson[] = [
  {
    slug: "python-dicts-sets",
    titleAr: "القواميس والمجموعات (`dict` و`set` و`frozenset` و`Counter`)",
    titleEn: "Dictionaries & sets (`dict`, `set`, `frozenset`, and `Counter`)",
    summaryAr:
      "فهم البنية الداخلية لـ`dict` و`set` في Python (جداول التجزئة Hash Tables بزمن بحث متوسط `O(1)`): شرط القابلية للتجزئة (Hashability)، ضمان ترتيب الإدراج منذ Python 3.7، العمليات الآمنة (`get`, `setdefault`, `|`, `|=`)، dict/set comprehensions، عمليات المجموعات الرياضية، و`Counter`/`defaultdict`.",
    summaryEn:
      "Understand Python's hash-table collections (`dict` and `set`) with average `O(1)` lookup: hashability rules, insertion-order guarantee (Python 3.7+), safe operations (`get`, `setdefault`, `|`, `|=`), dict/set comprehensions, set algebra, and `Counter`/`defaultdict`.",
    duration: "60 دقيقة",
    source:
      "https://docs.python.org/3/tutorial/datastructures.html#dictionaries",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان القوائم (`list`) والصفوف (`tuple`) والفهم الجيد لأنواع البيانات غير القابلة للتغيير.",
      "معرفة أساسيات الحلقات و`for` و`if`.",
    ],
    prerequisitesEn: [
      "Comfort with lists, tuples, and immutable vs. mutable types.",
      "Familiarity with `for` loops and conditionals.",
    ],
    objectivesAr: [
      "شرح كيف تتيح جداول التجزئة (Hash Tables) بحثًا بمتوسّط `O(1)` ولماذا يجب أن تكون مفاتيح `dict` وعناصر `set` قابلة للتجزئة (hashable).",
      "استخدام `get()` و`setdefault()` وعامِل الدمج `|` / `|=` (Python 3.9+) لتفادي أخطاء `KeyError`.",
      "تطبيق عمليات المجموعات الرياضية (`|`, `&`, `-`, `^`) وdict/set comprehensions لتبسيط تحليل البيانات.",
      "اختيار `collections.Counter` و`defaultdict` عند العدّ والتجميع بدل كتابة شروط يدوية متكررة.",
    ],
    objectivesEn: [
      "Explain how hash tables deliver `O(1)` average lookup and why keys/elements must be hashable.",
      "Use `get()`, `setdefault()`, and merge operators (`|`, `|=`) safely to avoid `KeyError`.",
      "Apply set algebra (`|`, `&`, `-`, `^`) and dict/set comprehensions for concise data pipelines.",
      "Reach for `collections.Counter` and `defaultdict` instead of manual counting boilerplate.",
    ],
    explanationAr: [
      "القاموس والمجموعة مبنيان على جداول التجزئة: بحث بزمن متوسط ثابت، بشرط أن يكون المفتاح قابلًا للتجزئة، مع ضمان ترتيب الإدراج في القواميس منذ Python 3.7. العمليات الآمنة `get` و`setdefault` ودمج `|` تمنع استثناءات المفاتيح المفقودة وأخطاء التعديل أثناء التكرار.",
      "المجموعات تجيب أسئلة العضوية والتقاطع والفرق بلا حلقات يدوية، و`Counter` و`defaultdict` يختصران العدّ والتجميع اللذين ستكتبهما في كل مشروع. هذه الأدوات هي الفرق بين شيفرة تعمل وشيفرة Pythonic مقروءة.",
    ],
    explanationEn: [
      "Dicts and sets are built on hash tables: average constant-time lookup, provided keys are hashable, with insertion order guaranteed for dicts since Python 3.7. Safe operations `get`, `setdefault`, and merge `|` prevent missing-key exceptions and mutation-during-iteration bugs.",
      "Sets answer membership, intersection, and difference questions without manual loops, and `Counter` and `defaultdict` shorten the counting and grouping you will write in every project. These tools are the difference between code that works and readable Pythonic code.",
    ],
    sections: [
      {
        title: {
          ar: "كيف يعمل `dict` داخليًا؟ (Hash Tables وترتيب الإدراج)",
          en: "How `dict` works internally: hash tables and insertion order",
        },
        paragraphs: {
          ar: [
            "يعتمد القاموس **`dict`** في Python على بنية **جدول التجزئة (Hash Table)**: عند تخزين `d[key] = value` يستدعي المحرك دالة `hash(key)` ليحصل على رقم يحدّد مكان الخانة مباشرةً في الذاكرة. لهذا يستغرق البحث عن مفتاح زمنًا **ثابتًا في المتوسط `O(1)`** مهما كان حجم القاموس، مقارنةً بالبحث الخطّي `O(n)` داخل `list`!",
            "بسبب اعتماد `hash(key)` على ثبات القيمة طوال بقائها مفتاحًا، يجب أن يكون المفتاح **قابلًا للتجزئة (Hashable)** — أي غير قابل للتغيير مثل `str` و`int` و`tuple` (إن احتوت عناصر قابلة للتجزئة فقط). أما `list` و`dict` و`set` فتُطلق `TypeError: unhashable type`. ومنذ **Python 3.7** يضمن المعيار رسميًا الحفاظ على **ترتيب الإدراج** داخل كل `dict`.",
          ],
          en: [
            "Python's **`dict`** is backed by a **hash table**: assigning `d[key] = value` calls `hash(key)` to map the key directly to a memory slot, delivering **`O(1)` average lookup** regardless of dictionary size—far faster than `O(n)` membership tests on lists.",
            "Because hashing requires stable keys, dictionary keys and set elements must be **hashable** (typically immutable: `str`, `int`, `float`, `tuple` of hashables). Mutable types like `list`, `dict`, and `set` raise `TypeError: unhashable type`. Since **Python 3.7**, insertion order is guaranteed by the language specification.",
          ],
        },
        code: {
          language: "Python",
          snippet: `user = {"name": "أمينة", "role": "student"}

# قراءة آمنة بدون KeyError
city = user.get("city", "غير محدد")

# دمج قاموسين بإنشاء نسخة جديدة (Python 3.9+)
defaults = {"role": "guest", "lang": "ar"}
merged = defaults | user  # قيم user تطغى على defaults

# Dict Comprehension لفلترة وتحويل القيم
scores = {"html": 92, "css": 88, "js": 55, "react": 95}
passed = {course: score for course, score in scores.items() if score >= 60}
print(city, merged, passed)`,
          expectedOutput: `غير محدد {'role': 'student', 'lang': 'ar', 'name': 'أمينة'} {'html': 92, 'css': 88, 'react': 95}`,
          explanation: {
            ar: "المعامل `|` يُنشئ قاموسًا جديدًا دون تعديل القاموسَين الأصليَّين، و`get()` تتجنب استثناء `KeyError` عند غياب المفتاح.",
            en: "The `|` operator creates a merged copy without mutating inputs, and `get()` avoids `KeyError` on missing keys.",
          },
        },
      },
      {
        title: {
          ar: "المجموعات (`set` / `frozenset`) وأدوات `collections`",
          en: "Sets (`set` / `frozenset`) and `collections` helpers",
        },
        paragraphs: {
          ar: [
            "تُخزّن **`set`** عناصر فريدة فقط (بلا تكرار) بالآلية نفسها (`hash`), وتدعم عمليات المجموعات الرياضية مباشرةً: الاتحاد **`a | b`**، التقاطع **`a & b`**، الفرق **`a - b`**، والفرق التناظري **`a ^ b`**. أما **`frozenset`** فهي النسخة غير القابلة للتغيير، ولذلك يمكن استخدامها كمفتاح داخل `dict` أو كعنصر داخل `set` أخرى!",
            "وفي المكتبة القياسية `collections` توفّر **`Counter`** عدّ التكرارات وإيجاد الأكثر شيوعًا (`most_common(k)`), بينما تنشئ **`defaultdict(list)`** القيمة الافتراضية تلقائيًا عند أول وصول لمفتاح جديد.",
          ],
          en: [
            "**`set`** stores unique hashable elements with native set algebra: union **`a | b`**, intersection **`a & b`**, difference **`a - b`**, and symmetric difference **`a ^ b`**. **`frozenset`** is its immutable counterpart, making it valid as a dictionary key or nested set element.",
            "From the standard library's `collections`, **`Counter`** simplifies frequency counting (`most_common(k)`), while **`defaultdict(list)`** eliminates repetitive key-initialization checks when grouping items.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين `list` و`tuple` و`dict` و`set`",
            en: "Choosing between `list`, `tuple`, `dict`, and `set`",
          },
          headers: {
            ar: ["النوع", "قابل للتغيير؟", "تكرار؟", "متوسّط البحث (`in`)"],
            en: ["Type", "Mutable?", "Duplicates?", "Avg lookup (`in`)"],
          },
          rows: [
            {
              cellsAr: ["`list`", "نعم", "نعم", "`O(n)`"],
              cellsEn: ["`list`", "Yes", "Yes", "`O(n)`"],
            },
            {
              cellsAr: ["`tuple`", "لا", "نعم", "`O(n)`"],
              cellsEn: ["`tuple`", "No", "Yes", "`O(n)`"],
            },
            {
              cellsAr: ["`dict`", "نعم", "المفاتيح لا", "`O(1)`"],
              cellsEn: ["`dict`", "Yes", "Keys: No", "`O(1)`"],
            },
            {
              cellsAr: ["`set`", "نعم (`frozenset`: لا)", "لا", "`O(1)`"],
              cellsEn: ["`set`", "Yes (`frozenset`: No)", "No", "`O(1)`"],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "ملاحظة أمنية: عشوائية التجزئة (`PYTHONHASHSEED`) وحظر المفاتيح غير الموثوقة",
            en: "Security note: randomized hashing and validating external keys",
          },
          body: {
            ar: "تُفعّل Python عشوائية قيمة `hash()` بين التشغيلات لحماية التطبيقات من هجمات تصادم التجزئة (HashDoS). لكن عند استقبال JSON من المستخدم وتحويله إلى `dict`، تحقّق دائمًا من قائمة المفاتيح المسموحة (allowlist) قبل تمريره إلى دوال أو تحديث نماذج البيانات.",
            en: "Python randomizes `hash()` seeds per process to mitigate HashDoS attacks. Still, when accepting external JSON dictionaries, always filter keys against an explicit allowlist before applying updates.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إنشاء مجموعة فارغة بـ`{}`",
          en: "Trying to create an empty set with `{}`",
        },
        body: {
          ar: "الصياغة `{}` تنشئ قاموسًا فارغًا (`dict`) لا مجموعة! استخدم `set()` دائمًا لإنشاء مجموعة فارغة.",
          en: "`{}` creates an empty `dict`, not a `set`! Always call `set()` for an empty set.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعديل `dict` أو `set` أثناء التكرار عليه مباشرةً",
          en: "Mutating a `dict` or `set` size while iterating over it",
        },
        body: {
          ar: "حذف أو إضافة مفاتيح أثناء `for k in d:` يطلق `RuntimeError: dictionary changed size during iteration`. كرّر على نسخة عبر `list(d.keys())` أو ابنِ قاموسًا جديدًا بـcomprehension.",
          en: "Adding or deleting keys inside `for k in d:` raises `RuntimeError`. Iterate over `list(d.keys())` or build a new dict via comprehension.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: عدّ الكلمات وإيجاد المهارات المشتركة",
          en: "Hands-on exercise: word frequencies and skill overlap",
        },
        prompt: {
          ar: "استخدم `Counter` لحساب تكرار الكلمات في جملة، واستخدم تقاطع المجموعات (`&`) لإيجاد المهارات المشتركة بين متعلّمين.",
          en: "Use `Counter` to count word frequencies in a sentence and set intersection (`&`) to find skills shared by two learners.",
        },
        hint: {
          ar: "قسّم النص بـ`text.lower().split()` ومرّره مباشرةً إلى `Counter(...)`.",
          en: "Split normalized text with `text.lower().split()` and pass it to `Counter(...)`.",
        },
        solution: {
          language: "Python",
          code: `from collections import Counter

text = "python css python html react python css"
freq = Counter(text.split())
print(freq.most_common(2))  # [('python', 3), ('css', 2)]

a = {"html", "css", "python", "sql"}
b = {"python", "react", "sql", "docker"}
print("Shared:", a & b)
print("Only A:", a - b)`,
          explanation: {
            ar: "`Counter` تختصر حلقة العدّ اليدوية في سطر واحد، و`&` تُعيد العناصر المشتركة بزمن فعّال.",
            en: "`Counter` replaces manual tally loops in one line, and `&` computes intersections concisely.",
          },
        },
      },
    ],
    takeawaysAr: [
      "`dict` و`set` تعتمدان على Hash Tables وتعطيان بحثًا بمتوسّط `O(1)`.",
      "مفاتيح `dict` وعناصر `set` يجب أن تكون قابلة للتجزئة (مثل `str`/`int`/`tuple`/`frozenset`).",
      "استخدم `{}` لإنشاء قاموس فارغ، و`set()` لإنشاء مجموعة فارغة.",
      "`Counter` و`defaultdict` من `collections` تجعلان شيفرة التجميع والعدّ أنظف وأقل خطأً.",
    ],
    takeawaysEn: [
      "`dict` and `set` use hash tables for `O(1)` average lookup.",
      "Keys and set members must be hashable (`str`, `int`, `tuple`, `frozenset`).",
      "`{}` creates an empty dict; always use `set()` for an empty set.",
      "`collections.Counter` and `defaultdict` eliminate boilerplate grouping loops.",
    ],
    glossary: [
      {
        term: "Hashable",
        definition: {
          ar: "كائن له قيمة `hash()` ثابتة طوال عمره ويمكن مقارنته بالمساواة (`==`)، مما يسمح باستخدامه كمفتاح في `dict` أو عنصر في `set`.",
          en: "An object with a stable `hash()` value and equality comparison, making it valid as a `dict` key or `set` element.",
        },
      },
    ],
    code: `from collections import Counter, defaultdict

enrollments = [
    ("أمينة", "python"),
    ("كريم", "html"),
    ("أمينة", "css"),
    ("ليلى", "python"),
    ("كريم", "python"),
]

by_course = defaultdict(set)
for student, course in enrollments:
    by_course[course].add(student)

for course, students in by_course.items():
    print(f"{course}: {sorted(students)}")

counts = Counter(course for _, course in enrollments)
print("Most popular:", counts.most_common(2))`,
    quiz: [
      {
        questionAr:
          "أي من الأنواع التالية لا يصلح كمفتاح داخل قاموس `dict` في Python؟",
        questionEn:
          "Which of the following types CANNOT be used as a key in a Python `dict`?",
        optionsAr: ["`str`", "`tuple` من أرقام", "`list`", "`frozenset`"],
        optionsEn: ["`str`", "`tuple` of ints", "`list`", "`frozenset`"],
        answer: 2,
        explanationAr:
          "القائمة (`list`) قابلة للتغيير وغير قابلة للتجزئة (unhashable)، فتطلق `TypeError`.",
        explanationEn:
          "Lists are mutable and therefore unhashable, raising `TypeError` when used as dict keys.",
      },
      {
        questionAr: "ماذا ينشئ التعبير `items = {}` في Python؟",
        questionEn: "What does `items = {}` create in Python?",
        optionsAr: [
          "مجموعة فارغة (`set`)",
          "قاموسًا فارغًا (`dict`)",
          "قائمة فارغة (`list`)",
          "صفًا فارغًا (`tuple`)",
        ],
        optionsEn: [
          "An empty `set`",
          "An empty `dict`",
          "An empty `list`",
          "An empty `tuple`",
        ],
        answer: 1,
        explanationAr:
          "لإنشاء مجموعة فارغة يجب كتابة `set()` صراحةً، لأن `{}` مخصّصة للقاموس الفارغ.",
        explanationEn:
          "Use `set()` for an empty set; `{}` always constructs an empty dictionary.",
      },
      {
        questionAr: "ما تعقيد البحث `key in my_dict` في المتوسط؟",
        questionEn: "What is the average time complexity of `key in my_dict`?",
        optionsAr: ["`O(1)`", "`O(log n)`", "`O(n)`", "`O(n²)`"],
        optionsEn: ["`O(1)`", "`O(log n)`", "`O(n)`", "`O(n²)`"],
        answer: 0,
        explanationAr:
          "يستخدم `dict` جدول تجزئة (hash table) يمنح بحثًا ثابتًا في المتوسط.",
        explanationEn:
          "Hash-table indexing gives Python dictionaries constant `O(1)` average lookup time.",
      },
      {
        questionAr:
          "أي معامل يحسب **التقاطع** (العناصر المشتركة) بين مجموعتَين `a` و`b`؟",
        questionEn:
          "Which operator computes the **intersection** of two sets `a` and `b`?",
        optionsAr: ["`a | b`", "`a - b`", "`a ^ b`", "`a & b`"],
        optionsEn: ["`a | b`", "`a - b`", "`a ^ b`", "`a & b`"],
        answer: 3,
        explanationAr:
          "`&` تعيد التقاطع، بينما `|` للاتحاد و`-` للفرق و`^` للفرق التناظري.",
        explanationEn:
          "`&` returns intersection, `|` union, `-` difference, and `^` symmetric difference.",
      },
    ],
  },
  {
    slug: "python-unit-1-project",
    titleAr: "مشروع الوحدة 1 في Python: متتبّع المصاريف والميزانية",
    titleEn: "Python Unit 1 Project: CLI Expense & Budget Tracker",
    summaryAr:
      "مشروع ختامي يدمج أساسيات الوحدة الأولى في برنامج Python نظيف وقابل للتشغيل: حسابات مالية دقيقة باستخدام `Decimal` (لا `float`!)، قواميس ومجموعات للتصنيف، دوال نقية بمعاملات `keyword-only`، مطابقة أنماط `match/case`، والتحقق الدفاعي من المدخلات.",
    summaryEn:
      "A clean capstone applying all Unit 1 fundamentals: exact currency math with `Decimal` (never `float`), `dict`/`set` categorization, pure functions with keyword-only parameters, `match/case` command routing, and defensive input validation.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/library/decimal.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الوحدة الأولى في Python: الأنواع والعوامل، التحكم بالتدفّق، الدوال، والقوائم والقواميس والمجموعات.",
    ],
    prerequisitesEn: [
      "Completion of Python Unit 1: types/operators, control flow, functions, lists/tuples, and dicts/sets.",
    ],
    objectivesAr: [
      "تمثيل المبالغ المالية بدقة كاملة باستخدام `decimal.Decimal` وتجنّب أخطاء `0.1 + 0.2`.",
      "فصل المنطق الحسابي في دوال نقية عن طبقة طباعة النتائج أو أوامر المستخدم.",
      "استخدام `match/case` لتوجيه الأوامر بوضوح، و`defaultdict(Decimal)` للتجميع حسب التصنيف.",
      "كتابة فحوص تحقق سريعة بـ`assert` لإثبات سلامة الحسابات والحالات الحدّية.",
    ],
    objectivesEn: [
      "Represent money accurately with `decimal.Decimal` instead of binary floating-point.",
      "Separate pure calculation helpers from command routing and formatted display.",
      "Use `match/case` for command dispatch and `defaultdict(Decimal)` for category rollups.",
      "Verify core invariants and edge cases with concise `assert` checks.",
    ],
    explanationAr: [
      "هذا المشروع بوابة الوحدة الأولى: متتبّع مصاريف وميزانية يجمع الأنواع والتحكم والدوال والقوائم والقواميس في برنامج واحد قابل للتشغيل. المال بـ`Decimal` لا `float`، والتصنيف بالقواميس والمجموعات، والدوال نقية بمعاملات مسماة فقط، والتحقق الدفاعي من كل مدخل قبل أن يلوّث الحساب.",
      "معايير القبول معلنة وقابلة للقياس: إضافة مصروف، ورفض مبلغ سالب أو فئة فارغة برسالة واضحة، وتقرير بمجموع كل فئة والمتبقي من الميزانية. لا تنتقل للوحدة الثانية حتى يحقق مشروعك المعايير كلها؛ فالبوابة هنا تحمي تعلمك لا تؤخره.",
    ],
    explanationEn: [
      "This project is the first unit's gate: an expense and budget tracker combining types, control flow, functions, lists, and dicts in one runnable program. Money uses `Decimal`, not `float`; categorization uses dicts and sets; functions are pure with keyword-only parameters; and every input is defensively validated before it can pollute the calculation.",
      "Acceptance criteria are explicit and measurable: add an expense, reject a negative amount or empty category with a clear message, and report each category total plus remaining budget. Do not move to unit two until your project meets every criterion; the gate protects your learning, it does not delay it.",
    ],
    sections: [
      {
        title: {
          ar: "لماذا `Decimal` إلزامية للحسابات المالية في Python؟",
          en: "Why `Decimal` is mandatory for money calculations in Python",
        },
        paragraphs: {
          ar: [
            'الأعداد العشرية الثنائية `float` لا تمثّل الكسور العشرية مثل `0.1` بدقة مطلقة، فتتراكم فروق مثل `0.30000000000000004` في الفواتير والتقارير المالية. الحل الرسمي في المكتبة القياسية هو **`Decimal("12.50")`** (بتمرير **نص** وليس `float`!) لإجراء جمع وطرح وتقريب عشري دقيق 100%.',
          ],
          en: [
            'Binary `float` cannot represent `0.1` exactly, causing rounding drift like `0.30000000000000004` across invoices and ledgers. Python\'s standard **`Decimal("12.50")`** (constructed from **strings**, never floats) guarantees exact base-10 arithmetic.',
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم مشروع الوحدة الأولى (Rubric)",
            en: "Python Unit 1 project rubric",
          },
          headers: {
            ar: ["المعيار", "الممارسة المطبّقة"],
            en: ["Criterion", "Applied practice"],
          },
          rows: [
            {
              cellsAr: ["دقة المال", "`Decimal` من نصوص، صفر `float`"],
              cellsEn: [
                "Currency accuracy",
                "`Decimal` from strings, zero `float`",
              ],
            },
            {
              cellsAr: [
                "تصميم الدوال",
                "دوال نقية بمعاملات `keyword-only` (`*`)",
              ],
              cellsEn: [
                "Function design",
                "Pure helpers with keyword-only (`*`) args",
              ],
            },
            {
              cellsAr: [
                "هياكل البيانات",
                "`defaultdict(Decimal)` للتجميع و`set` للتصنيفات",
              ],
              cellsEn: [
                "Data structures",
                "`defaultdict(Decimal)` rollups and `set` categories",
              ],
            },
            {
              cellsAr: [
                "توجيه الأوامر والتحقق",
                "`match/case` + `ValueError` + `assert`",
              ],
              cellsEn: [
                "Dispatch & checks",
                "`match/case`, `ValueError`, and `assert` tests",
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
          ar: 'إنشاء `Decimal(0.1)` من `float` بدل `Decimal("0.1")`',
          en: "Passing a `float` into `Decimal(0.1)` instead of a string",
        },
        body: {
          ar: 'عند تمرير `0.1` كـ`float` يورّث `Decimal` خطأ التمثيل الثنائي نفسه (`0.10000000000000000555...`). مرّر نصًا دائمًا: `Decimal("0.1")`.',
          en: '`Decimal(0.1)` inherits the float\'s binary rounding error. Always construct `Decimal` from a string like `Decimal("0.1")`.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: إضافة تنبيه تجاوز الميزانية الشهرية",
          en: "Extension: add a monthly budget threshold warning",
        },
        prompt: {
          ar: "أضف دالة `budget_status(expenses, *, limit)` تعيد نسبة الاستهلاك ورسالة تحذير واضحة إذا تجاوز المجموع `limit`.",
          en: "Add `budget_status(expenses, *, limit)` returning percent spent and a warning message when total spending exceeds `limit`.",
        },
        hint: {
          ar: "قارن `total_spent(expenses)` بـ`Decimal(str(limit))` واحرص على منع القسمة على صفر.",
          en: "Compare `total_spent(expenses)` against `Decimal(str(limit))` and guard against zero limits.",
        },
      },
    ],
    takeawaysAr: [
      'استخدم `Decimal("...")` دائمًا عند التعامل مع الأموال والفواتير.',
      "المعاملات `keyword-only` (`*`) تجعل استدعاء الدوال أوضح وأقل عرضة لأخطاء الترتيب.",
      "`match/case` مع `defaultdict` يبسطان شيفرة التقارير والتحليلات في Python.",
    ],
    takeawaysEn: [
      'Always use string-initialized `Decimal("...")` for money.',
      "Keyword-only parameters (`*`) make function call sites self-documenting.",
      "`match/case` and `defaultdict` keep CLI reporting code crisp and maintainable.",
    ],
    glossary: [
      {
        term: "Keyword-Only Argument",
        definition: {
          ar: "معامل يُكتب بعد `*` في توقيع الدالة ولا يمكن تمريره إلا باسمه الصريح عند الاستدعاء.",
          en: "A parameter placed after `*` in a function signature that callers must pass by explicit name.",
        },
      },
    ],
    code: `from collections import defaultdict
from decimal import Decimal, InvalidOperation


def add_expense(ledger: list[dict], *, title: str, amount: str, category: str) -> None:
    clean_title = title.strip()
    clean_category = category.strip().lower()
    if not clean_title or not clean_category:
        raise ValueError("Title and category are required.")
    try:
        value = Decimal(amount)
    except InvalidOperation as exc:
        raise ValueError(f"Invalid amount: {amount}") from exc
    if value <= 0:
        raise ValueError("Amount must be positive.")

    ledger.append({"title": clean_title, "amount": value, "category": clean_category})


def totals_by_category(ledger: list[dict]) -> dict[str, Decimal]:
    totals: dict[str, Decimal] = defaultdict(lambda: Decimal("0.00"))
    for entry in ledger:
        totals[entry["category"]] += entry["amount"]
    return dict(totals)


def run_command(ledger: list[dict], command: tuple) -> str:
    match command:
        case ("add", title, amount, category):
            add_expense(ledger, title=title, amount=amount, category=category)
            return f"Added: {title}"
        case ("summary",):
            total = sum((e["amount"] for e in ledger), Decimal("0.00"))
            return f"Total spent: {total:.2f} | Categories: {totals_by_category(ledger)}"
        case _:
            return "Unknown command"


expenses: list[dict] = []
print(run_command(expenses, ("add", "استضافة سحابية", "12.50", "infra")))
print(run_command(expenses, ("add", "نطاق سنوي", "14.99", "infra")))
print(run_command(expenses, ("add", "كتب برمجة", "25.00", "learning")))
print(run_command(expenses, ("summary",)))

summary = totals_by_category(expenses)
assert summary["infra"] == Decimal("27.49")
assert summary["learning"] == Decimal("25.00")
print("All assertions passed!")`,
    quiz: [
      {
        questionAr:
          "ما الطريقة الصحيحة لإنشاء قيمة `Decimal` مالية بدون خطأ تقريب ثنائي؟",
        questionEn:
          "What is the right way to construct a `Decimal` value without binary float drift?",
        optionsAr: [
          "`Decimal(0.1)`",
          '`Decimal("0.1")`',
          '`Decimal(float("0.1"))`',
          "`round(0.1, 2)`",
        ],
        optionsEn: [
          "`Decimal(0.1)`",
          '`Decimal("0.1")`',
          '`Decimal(float("0.1"))`',
          "`round(0.1, 2)`",
        ],
        answer: 1,
        explanationAr:
          'تمرير نص (`"0.1"`) يبني القيمة العشرية بدقة مطلقة دون المرور بتمثيل `float` الثنائي. أما Decimal(0.1) فيرث خطأ float الثنائي قبل أن يبدأ.',
        explanationEn:
          'Passing a string (`"0.1"`) constructs an exact base-10 Decimal without binary float inaccuracy. Decimal(0.1) inherits the binary float error before it even starts.',
      },
      {
        questionAr:
          "ماذا يعني الرمز `*` في توقيع `def add_expense(ledger, *, title, amount):`؟",
        questionEn:
          "What does the standalone `*` do in `def add_expense(ledger, *, title, amount):`?",
        optionsAr: [
          "يحوّل المعاملات إلى `tuple`",
          "يجعل `title` و`amount` اختياريتين",
          "يجبر المستدعي على تمرير `title` و`amount` بالاسم فقط (keyword-only)",
          "يسمح بقبول عدد لا نهائي من المعاملات",
        ],
        optionsEn: [
          "Packs arguments into a `tuple`",
          "Makes `title` and `amount` optional",
          "Forces callers to pass `title` and `amount` by keyword name only",
          "Accepts unlimited positional arguments",
        ],
        answer: 2,
        explanationAr:
          "المعاملات بعد `*` تصبح `keyword-only` مما يمنع خلط ترتيبها عند الاستدعاء.",
        explanationEn:
          "Parameters following `*` are keyword-only, preventing positional mix-ups at call sites.",
      },
      {
        questionAr:
          'لماذا مرّرنا `Decimal("0.00")` كقيمة ابتدائية لدالة `sum()` في المشروع؟',
        questionEn: 'Why pass `Decimal("0.00")` as the start value to `sum()`?',
        optionsAr: [
          "لأن القيمة الابتدائية الافتراضية هي `int` (`0`) ولن تعود نتيجة `Decimal` عند خلو القائمة",
          "لأن `sum()` لا تعمل مع الحلقات",
          "لتحويل القاموس إلى قائمة",
          "لتسريع `match/case`",
        ],
        optionsEn: [
          "Because the default start value is `0` (`int`), so an empty list would return `int` instead of `Decimal`",
          "Because `sum()` cannot run on generators",
          "To convert dictionaries into lists",
          "To optimize `match/case`",
        ],
        answer: 0,
        explanationAr:
          'البدء بـ`Decimal("0.00")` يحافظ على اتساق نوع النتيجة حتى عندما تكون قائمة المصاريف فارغة. أما تسريع match/case فلا علاقة له بقيمة sum الابتدائية.',
        explanationEn:
          'Starting from `Decimal("0.00")` keeps the return type consistent even when the ledger is empty. Speeding up match/case has nothing to do with the sum start value.',
      },
      {
        questionAr: "ما فائدة `case _:` في نهاية جملة `match command:`؟",
        questionEn:
          "What is the role of `case _:` at the end of a `match command:` block?",
        optionsAr: [
          "إيقاف البرنامج بخطأ `SyntaxError`",
          "إعادة تشغيل الحلقة من البداية",
          "حذف متغير `command`",
          "التقاط جميع الحالات غير المطابقة كحالة افتراضية آمنة",
        ],
        optionsEn: [
          "Raising a `SyntaxError`",
          "Restarting the loop",
          "Deleting the `command` variable",
          "Acting as the wildcard fallback matching any unhandled command",
        ],
        answer: 3,
        explanationAr:
          "الرمز `_` يعمل كـwildcard يلتقط أي أمر لم تطابقه الأنماط السابقة.",
        explanationEn:
          "The `_` wildcard pattern catches any value not matched by earlier `case` clauses.",
      },
    ],
  },
];
