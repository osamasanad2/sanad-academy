import type { CourseLesson } from "@/data/course-types";

export const pythonUnit1Part2: CourseLesson[] = [
  {
    slug: "python-functions-scope",
    titleAr:
      "الدوال والنطاقات في Python: المعاملات المتقدّمة، `LEGB`، الإغلاقات والتكرار الذاتي",
    titleEn:
      "Functions and scope in Python: advanced parameters, LEGB, closures, and recursion",
    summaryAr:
      "بناء دوال واضحة وقابلة لإعادة الاستخدام عبر `def`، فهم جميع أنواع المعاملات (الموضعية، المُسمّاة، `*args` و`**kwargs`، وفواصل `/` و`*` في Python 3.8+)، تجنّب فخ القيمة الافتراضية المتغيّرة (`def f(x=[])`)، الدوال ككائنات من الدرجة الأولى وتعبيرات `lambda`، قاعدة حلّ الأسماء `LEGB`، كلمتا `global` و`nonlocal`، الإغلاقات (`closures`)، والتكرار الذاتي (`recursion`) وحدّه الأقصى في Python 3.12+.",
    summaryEn:
      "Writing clear, reusable functions with `def`, mastering all parameter kinds (positional, keyword, `*args`, `**kwargs`, `/` positional-only, and `*` keyword-only), avoiding the mutable default argument trap (`def f(x=[])`), first-class functions and `lambda`, the LEGB scope resolution rule, `global` and `nonlocal`, closures, and recursion with Python's recursion limit.",
    duration: "95 دقيقة",
    source:
      "https://docs.python.org/3/tutorial/controlflow.html#defining-functions",
    prerequisitesAr: [
      "أساسيات Python 3.12+: المتغيّرات، الأنواع الأساسية، الجمل الشرطية، وحلقات `for` و`while`.",
      "فهم مبدئي للمراجع والكائنات القابلة للتغيير (`mutable`) وغير القابلة للتغيير (`immutable`).",
    ],
    prerequisitesEn: [
      "Python 3.12+ basics: variables, built-in types, conditionals, and `for` / `while` loops.",
      "A basic understanding of object references and mutable vs. immutable types.",
    ],
    objectivesAr: [
      "تصميم تواقيع دوال دقيقة باستخدام المعاملات الموضعية والمُسمّاة، و`*args`/`**kwargs`، وفواصل `/` و`*`.",
      "تفسير سبب خطأ القيمة الافتراضية المتغيّرة (`def f(x=[])`) وتطبيق نمط `None` الآمن بدلًا منه.",
      "تتبّع حلّ الأسماء وفق قاعدة `LEGB` واستخدام `global` و`nonlocal` والإغلاقات (`closures`) بشكل صحيح.",
      "استخدام الدوال ككائنات من الدرجة الأولى و`lambda` عند ملاءمتهما، وكتابة دوال تكرارية ذات شرط توقف واضح مع وعي بحدّ التكرار.",
    ],
    objectivesEn: [
      "Design precise function signatures using positional, keyword, `*args`/`**kwargs`, `/` positional-only, and `*` keyword-only parameters.",
      "Explain why mutable default arguments (`def f(x=[])`) leak state across calls and apply the safe `None` sentinel pattern.",
      "Trace name lookup using the LEGB rule and correctly apply `global`, `nonlocal`, and closures.",
      "Use first-class functions and `lambda` idiomatically, and write recursive functions with explicit base cases while respecting Python's recursion limit.",
    ],
    explanationAr: [
      "الدالة الجيدة عقد واضح: مدخلات معلنة بأنواع المعاملات كلها — موضعية ومسماة و`*args` و`**kwargs` وفواصل `/` و`*` — ومخرجات متوقعة، بلا آثار جانبية خفية. ستتجنب فخ القيمة الافتراضية المتغيرة، وتعامل الدوال ككائنات من الدرجة الأولى تمرَّر وتُعاد، وتستخدم `lambda` حيث تخدم الوضوح لا حيث تختصره.",
      "النطاقات تحكم أين يُبحث عن الاسم: قاعدة LEGB من المحلي إلى المحيط إلى العام إلى المدمج، مع `global` و`nonlocal` والإغلاقات التي تحتفظ بحالة محيطة، والتكرار الذاتي بحالة أساس صريحة. إذا فهمت هذا الدرس، فهمت لماذا تعمل المزخرفات لاحقًا كما تعمل.",
    ],
    explanationEn: [
      "A good function is a clear contract: declared inputs across all parameter kinds — positional, keyword, `*args`, `**kwargs`, and the `/` and `*` separators — predictable outputs, and no hidden side effects. You will avoid the mutable-default trap, treat functions as first-class objects that are passed and returned, and use `lambda` where it serves clarity, not where it merely shortens.",
      "Scopes govern where a name is looked up: the LEGB rule from local to enclosing to global to built-in, with `global`, `nonlocal`, closures retaining surrounding state, and recursion with an explicit base case. Understand this lesson and you understand why decorators later work as they do.",
    ],
    sections: [
      {
        title: {
          ar: "تعريف الدوال بـ`def` وأنواع المعاملات (`/` و`*` و`*args` و`**kwargs`)",
          en: "Defining functions with `def` and parameter kinds (`/`, `*`, `*args`, `**kwargs`)",
        },
        paragraphs: {
          ar: [
            "في Python تُعرَّف الدالة باستخدام الكلمة المفتاحية `def` وتُنشئ كائن دالة جديدًا يُربَط باسمها في النطاق الحالي. وفق التوثيق الرسمي لـPython 3.12+، تدعم تواقيع الدوال خمس فئات من المعاملات تمنحك تحكمًا دقيقًا في كيفية استدعاء الدالة: معاملات **موضعية فقط (`positional-only`)** قبل الفاصل `/`، ومعاملات **موضعية أو مُسمّاة (`positional-or-keyword`)**، ومعاملات **مُسمّاة فقط (`keyword-only`)** بعد الفاصل `*` (أو بعد `*args`).",
            "يُجمّع المعامل `*args` أي عدد من الوسائط الموضعية الزائدة داخل **`tuple`**، بينما يجمّع `**kwargs` أي وسائط مُسمّاة غير مطابقة داخل **`dict`**. استخدام الفاصل `/` مفيد عندما يكون اسم المعامل تفصيلًا داخليًا قد يتغيّر مستقبلًا (أو لتشابه الدوال المدمجة مثل `len(obj, /)` و`pow(base, exp, /)`), بينما يحمي الفاصل `*` الدوال ذات الخيارات المنطقية أو المتعددة من أخطاء ترتيب الوسائط.",
          ],
          en: [
            "In Python, `def` creates a function object and binds it to the function name in the current scope. According to the official Python 3.12+ docs, a function signature can control exactly how callers pass arguments using the `/` and `*` separators: **positional-only** parameters appear before `/`, **positional-or-keyword** parameters sit between `/` and `*`, and **keyword-only** parameters appear after `*` (or after `*args`).",
            "A `*args` parameter collects extra positional arguments into a **`tuple`**, while `**kwargs` collects unmatched keyword arguments into a **`dict`**. Placing `/` helps when a parameter name is an implementation detail you may want to rename later without breaking callers (mirroring built-ins such as `len(obj, /)`), while `*` prevents argument-order bugs for optional flags and configuration parameters.",
          ],
        },
        table: {
          title: {
            ar: "أنواع معاملات الدوال في Python 3.12+",
            en: "Function parameter kinds in Python 3.12+",
          },
          headers: {
            ar: ["الصيغة في التوقيع", "النوع", "طريقة التمرير"],
            en: ["Signature syntax", "Kind", "How callers pass it"],
          },
          rows: [
            {
              cellsAr: [
                "`a, /`",
                "موضعي فقط (`positional-only`)",
                "بالترتيب فقط؛ التمرير بالاسم يرفع `TypeError`",
              ],
              cellsEn: [
                "`a, /`",
                "Positional-only",
                "By position only; passing by name raises `TypeError`",
              ],
            },
            {
              cellsAr: [
                "`b`",
                "موضعي أو مُسمّى (`positional-or-keyword`)",
                "بالترتيب أو عبر `b=value`",
              ],
              cellsEn: [
                "`b`",
                "Positional-or-keyword",
                "By position or as `b=value`",
              ],
            },
            {
              cellsAr: [
                "`*args`",
                "موضعي متغيّر (`var-positional`)",
                "يُجمَّع في `tuple`",
              ],
              cellsEn: [
                "`*args`",
                "Var-positional",
                "Collected into a `tuple`",
              ],
            },
            {
              cellsAr: [
                "`*, c`",
                "مُسمّى فقط (`keyword-only`)",
                "عبر `c=value` فقط؛ التمرير الموضعي يرفع `TypeError`",
              ],
              cellsEn: [
                "`*, c`",
                "Keyword-only",
                "As `c=value` only; positional raises `TypeError`",
              ],
            },
            {
              cellsAr: [
                "`**kwargs`",
                "مُسمّى متغيّر (`var-keyword`)",
                "يُجمَّع في `dict`",
              ],
              cellsEn: ["`**kwargs`", "Var-keyword", "Collected into a `dict`"],
            },
          ],
        },
        code: {
          language: "Python",
          snippet: `def format_grade(
    name: str,
    /,
    score: float,
    *bonus_notes: str,
    passing: float = 60.0,
    **metadata: object,
) -> str:
    """Format a student's grade report with strict parameter rules."""
    status = "PASS" if score >= passing else "RETRY"
    summary = f"{name}: {score:.1f} ({status})"
    if bonus_notes:
        summary += f" | notes={', '.join(bonus_notes)}"
    if metadata:
        summary += f" | meta={metadata}"
    return summary


print(format_grade("Sara", 88.5))
print(format_grade("Omar", 72, "extra lab", passing=70, cohort=3))`,
          explanation: {
            ar: "`name` يجب تمريره موضعيًا بسبب `/`, و`score` يقبل الوضعين، و`bonus_notes` تُجمَّع في `tuple`، و`passing` مُسمّى فقط لأنه بعد `*bonus_notes`، و`metadata` تُجمَّع في `dict`.",
            en: "`name` must be positional due to `/`, `score` accepts either form, `bonus_notes` captures extra positionals in a `tuple`, `passing` is keyword-only because it follows `*bonus_notes`, and `metadata` captures extra keywords in a `dict`.",
          },
          expectedOutput: `Sara: 88.5 (PASS)
Omar: 72.0 (PASS) | notes=extra lab | meta={'cohort': 3}`,
        },
      },
      {
        title: {
          ar: "فخ القيمة الافتراضية المتغيّرة (`def f(x=[])`)",
          en: "The mutable default argument trap (`def f(x=[])`)",
        },
        paragraphs: {
          ar: [
            "تنصّ وثائق Python الرسمية صراحةً على أن **القيم الافتراضية للمعاملات تُقيَّم مرّة واحدة فقط وقت تنفيذ جملة `def`** — وليس عند كل استدعاء للدالة. هذا يعني أنك إذا كتبت `def add_item(item, bucket=[])` فإن Python يُنشئ قائمة واحدة في الذاكرة ويحتفظ بها داخل الكائن نفسه (`add_item.__defaults__`).",
            "عندما تُغيّر الدالة هذه القائمة عبر `bucket.append(item)` فإن **جميع الاستدعاءات المستقبلية** التي تعتمد على القيمة الافتراضية ستتشارك القائمة ذاتها وتتراكم فيها العناصر بصورة غير متوقعة. الحل القياسي المعتمد في PEP 8 والتوثيق الرسمي هو تعيين القيمة الافتراضية إلى `None`، ثم إنشاء كائن جديد داخل جسم الدالة باستخدام `if bucket is None: bucket = []`.",
          ],
          en: [
            "The official Python documentation states clearly that **default parameter values are evaluated only once, when the `def` statement executes**—not each time the function is called. If you write `def add_item(item, bucket=[])`, Python creates a single list object and stores it on the function (`add_item.__defaults__`).",
            "Every call that mutates `bucket` via `append()` modifies that **same shared list**, leaking state across unrelated calls. The idiomatic Python fix is to use `None` as the default sentinel and allocate a fresh list inside the function body with `if bucket is None: bucket = []`.",
          ],
        },
        code: {
          language: "Python",
          snippet: `def add_item_buggy(item: str, bucket: list[str] = []) -> list[str]:
    bucket.append(item)
    return bucket


def add_item_safe(item: str, bucket: list[str] | None = None) -> list[str]:
    if bucket is None:
        bucket = []
    bucket.append(item)
    return bucket


print("Buggy:", add_item_buggy("a"), add_item_buggy("b"))
print("Safe:", add_item_safe("a"), add_item_safe("b"))`,
          explanation: {
            ar: "تُظهر `add_item_buggy` تراكم `'a'` و`'b'` في نفس القائمة المشتركة، بينما تُنشئ `add_item_safe` قائمة مستقلة لكل استدعاء.",
            en: "`add_item_buggy` accumulates `'a'` and `'b'` in the same shared list, whereas `add_item_safe` allocates a fresh list for each call.",
          },
          expectedOutput: `Buggy: ['a', 'b'] ['a', 'b']
Safe: ['a'] ['b']`,
        },
        callout: {
          kind: "tip",
          title: {
            ar: "استخدم `is None` وليس `or []`",
            en: "Prefer `is None` over `or []`",
          },
          body: {
            ar: "إذا مرّر المستدعي قائمة فارغة عن قصد `existing = []` فإن `bucket = bucket or []` ستستبدلها بقائمة جديدة وتفقد التعديل على `existing`. الفحص الصريح `if bucket is None:` يحفظ القائمة المُمرَّرة كما هي.",
            en: "If a caller intentionally passes an empty list `existing = []`, writing `bucket = bucket or []` discards it and creates a new list. Checking `if bucket is None:` preserves the caller's list.",
          },
        },
      },
      {
        title: {
          ar: "الدوال ككائنات من الدرجة الأولى وتعبيرات `lambda`",
          en: "First-class functions and `lambda` expressions",
        },
        paragraphs: {
          ar: [
            "في Python، الدوال **كائنات من الدرجة الأولى (`first-class objects`)**: يمكنك إسنادها إلى متغيّرات، وتخزينها في قوائم أو قواميس، وتمريرها كوسائط إلى دوال أخرى (مثل `sorted` و`map` و`filter`)، وإرجاعها من دوال أخرى. هذا يسمح بكتابة دوال ذات رتبة عالية (`higher-order functions`) ونمط الاستدعاء التوجيهي (`dispatch table`) بدلًا من سلاسل طويلة من `if`/`elif`.",
            "يتيح التعبير `lambda` إنشاء دالة مجهولة صغيرة مكوّنة من **تعبير واحد فقط** يُرجَع ناتجه تلقائيًا بدون كلمة `return`. لكن وفق **PEP 8** (القسم الخاص بالـProgramming Recommendations)، يُفضَّل استخدام `def` بدلًا من إسناد `lambda` إلى متغيّر (`f = lambda x: ...`)؛ لأن `def` تمنح الدالة اسمًا واضحًا في رسائل التتبع (`tracebacks`)، بينما يُحصر استخدام `lambda` في الدوال القصيرة الموضعية مثل `key=lambda item: item[1]`.",
          ],
          en: [
            "In Python, functions are **first-class objects**: you can bind them to variables, store them in lists or dictionaries, pass them as arguments to higher-order functions (such as `sorted`, `map`, and `filter`), and return them from other functions. This enables clean dispatch tables and composable data pipelines.",
            "A `lambda` expression creates a small anonymous function restricted to a **single expression** whose value is implicitly returned. Per **PEP 8**, avoid assigning a `lambda` to a variable (`f = lambda x: ...`); always use `def` for named functions so tracebacks and introspection display meaningful names. Reserve `lambda` for short inline callbacks such as `key=lambda item: item[1]`.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from collections.abc import Callable


def apply_transform(
    values: list[int],
    transform: Callable[[int], int],
) -> list[int]:
    """Apply a callable to every integer in values."""
    return [transform(v) for v in values]


def double(n: int) -> int:
    return n * 2


scores = [10, 25, 40]
print("Named def:", apply_transform(scores, double))
print("Inline lambda:", apply_transform(scores, lambda n: n + 5))`,
          explanation: {
            ar: "تستقبل `apply_transform` أي دالة مطابقة للتوقيع `Callable[[int], int]`، سواء كانت دالة مُسمّاة بـ`def` أو دالة موضعية قصيرة بـ`lambda`.",
            en: "`apply_transform` accepts any callable matching `Callable[[int], int]`, whether a named `def` function or a short inline `lambda`.",
          },
          expectedOutput: `Named def: [20, 50, 80]
Inline lambda: [15, 30, 45]`,
        },
      },
      {
        title: {
          ar: "قاعدة النطاقات `LEGB`، وكلمتا `global` و`nonlocal`، والإغلاقات (`Closures`)",
          en: "The LEGB scope rule, `global`, `nonlocal`, and closures",
        },
        paragraphs: {
          ar: [
            "عندما تُشير Python إلى اسم متغيّر داخل دالة، تبحث عنه بالترتيب الصارم التالي المعروف بقاعدة **`LEGB`**: أولًا **Local** (النطاق المحلي داخل الدالة الحالية)، ثم **Enclosing** (نطاقات الدوال المحيطة بها من الأقرب للأبعد)، ثم **Global** (نطاق الوحدة `module`)، وأخيرًا **Built-in** (الأسماء المدمجة مثل `len` و`print`). إذا لم يُعثر عليه، ترفع `NameError`.",
            "الأهم أن أي **إسناد** (`x = ...`) داخل دالة يجعل Python تعتبر `x` متغيّرًا محليًا بالكامل على مستوى تلك الدالة ما لم تصرّح بغير ذلك. لذلك قد يصادفك `UnboundLocalError` إذا حاولت قراءة متغيّر خارجي قبل إسناد قيمة جديدة له في الدالة نفسها. لتعديل متغيّر في نطاق الوحدة نستخدم `global` (ويُفضَّل تقليل استخدامه لتجنّب الحالة العامة الخفيّة)، ولتعديل متغيّر في دالة خارجية محيطة نستخدم `nonlocal`.",
            "عندما تُرجع دالة خارجية دالةً داخلية تشير إلى متغيّرات من النطاق المحيط، تحتفظ الدالة الداخلية بهذه المتغيّرات حتى بعد انتهاء تنفيذ الدالة الخارجية؛ وهذا ما يُسمّى **الإغلاقة (`closure`)**. الإغلاقات مثالية لبناء مصانع دوال (`function factories`) مثل مولّد عدّاد مستقل أو معامِل ضرب قابل للتهيئة.",
          ],
          en: [
            "When Python resolves a variable name, it searches four scopes in strict order—the **LEGB** rule: **Local** (inside the current function), **Enclosing** (any enclosing `def` scopes, innermost first), **Global** (the module namespace), and **Built-in** (predefined names such as `len` and `print`). If none matches, Python raises `NameError`.",
            "Crucially, **assigning** to a name inside a function makes it local throughout that function unless declared otherwise. Reading a variable before assigning to it in the same function raises `UnboundLocalError`. Use `global` to rebind a module-level name (sparingly, as shared mutable globals make code harder to test), and use `nonlocal` to rebind a variable in the nearest enclosing function scope.",
            "When an outer function returns an inner function that references variables from the enclosing scope, Python preserves those bindings in cell objects even after the outer call finishes. This mechanism is a **closure**—ideal for stateful counters and parameterized function factories.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from collections.abc import Callable


def make_counter(start: int = 0) -> Callable[[], int]:
    """Return a closure that increments and returns an isolated counter."""
    count = start

    def increment() -> int:
        nonlocal count
        count += 1
        return count

    return increment


counter_a = make_counter()
counter_b = make_counter(10)
print(counter_a(), counter_a())
print(counter_b())`,
          explanation: {
            ar: "كل استدعاء لـ`make_counter` يُنشئ نطاقًا محيطًا مستقلًا بمتغيّر `count` خاص به، وتستخدم `increment` الكلمة `nonlocal` لإعادة ربط `count` داخل تلك الإغلاقة.",
            en: "Each call to `make_counter` creates an independent enclosing scope with its own `count`. The inner function uses `nonlocal` to rebind that captured variable.",
          },
          expectedOutput: `1 2
11`,
        },
      },
      {
        title: {
          ar: "التكرار الذاتي (`Recursion`) وحدّ التكرار في Python",
          en: "Recursion and Python's recursion limit",
        },
        paragraphs: {
          ar: [
            "الدالة التكرارية هي دالة تستدعي نفسها لتقسيم مسألة كبيرة إلى مسائل فرعية أصغر من النوع ذاته. كل دالة تكرارية صحيحة تتكوّن من جزأين: **حالة أساس (`base case`)** توقف الاستدعاء، و**خطوة تكرارية (`recursive step`)** تقترب من حالة الأساس في كل استدعاء.",
            "على عكس بعض اللغات الوظيفية، لا تطبّق Python **تحسين تكرار الذيل (`tail-call optimization`)**؛ لأن Python تحرص على حفظ إطارات التتبع (`tracebacks`) كاملةً لأغراض التصحيح. لذلك لكل استدعاء متداخل إطار جديد على مكدّس الاستدعاءات (`call stack`)، ويحمي المفسّر العملية برفع **`RecursionError`** عند تجاوز الحد الافتراضي (عادةً `1000` إطار، ويمكن قراءته عبر `sys.getrecursionlimit()`). عند التعامل مع عمق كبير، يُفضَّل تحويل الحل إلى حلقة تكرارية (`iterative`) بدلًا من رفع الحد عشوائيًا.",
          ],
          en: [
            "A recursive function solves a problem by calling itself on smaller subproblems of the same shape. Every sound recursive function needs a **base case** that terminates recursion and a **recursive step** that strictly moves toward that base case.",
            "Unlike some functional languages, CPython intentionally does **not** perform **tail-call optimization (TCO)** so that full stack tracebacks remain accurate for debugging. Each nested call consumes a stack frame, and Python raises **`RecursionError`** once depth hits the recursion limit (typically `1000`, inspectable via `sys.getrecursionlimit()`). For deep inputs, prefer an iterative loop over blindly raising the limit with `sys.setrecursionlimit()`.",
          ],
        },
        code: {
          language: "Python",
          snippet: `import sys


def factorial(n: int) -> int:
    """Compute n! recursively for non-negative integers."""
    if n < 0:
        raise ValueError("n must be non-negative")
    if n <= 1:
        return 1
    return n * factorial(n - 1)


print("Default limit:", sys.getrecursionlimit())
print("5! =", factorial(5))`,
          explanation: {
            ar: "تتحقّق الدالة من صلاحية المدخل أولًا، ثم توقف التكرار عند `n <= 1`، وتُظهر `sys.getrecursionlimit()` الحد الافتراضي في بيئة التشغيل.",
            en: "The function validates negative inputs, stops at the base case `n <= 1`, and prints the runtime's default recursion limit.",
          },
          expectedOutput: `Default limit: 1000
5! = 120`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تشارُك الحالة عبر قيمة افتراضية متغيّرة",
          en: "Shared state via mutable default arguments",
        },
        body: {
          ar: "تجنّب كتابة `def f(items=[])` أو `def f(cfg={})`. لأن القيمة الافتراضية تُنشأ مرّة واحدة وقت `def`، استخدم `None` كقيمة افتراضية وأنشئ الكائن داخل الدالة.",
          en: "Avoid `def f(items=[])` or `def f(cfg={})`. Because defaults are evaluated once at `def` time, default to `None` and instantiate inside the function body.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الوقوع في `UnboundLocalError` عند تعديل متغيّر خارجي",
          en: "Triggering `UnboundLocalError` when updating an outer variable",
        },
        body: {
          ar: "كتابة `total += 1` داخل دالة دون `nonlocal` أو `global` تجعل Python تعتبر `total` محليًا منذ بداية الدالة، فيفشل السطر نفسه عند محاولة قراءته قبل تهيئته.",
          en: "Writing `total += 1` inside a function without `nonlocal` or `global` marks `total` as local for the entire function body, causing an `UnboundLocalError` on read.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "التقاط متغيّر الحلقة داخل الإغلاقات (`late binding`)",
          en: "Late-binding closure trap inside loops",
        },
        body: {
          ar: "عند إنشاء دوال `lambda` داخل حلقة `for i in range(3): funcs.append(lambda: i)`، فإن جميع الدوال تشترك في آخر قيمة للمتغيّر `i` (`2`). الحل الشائع هو تثبيت القيمة كمعامل افتراضي: `lambda i=i: i`.",
          en: "Closures look up enclosing variables when called, not when defined. In `for i in range(3): funcs.append(lambda: i)`, all functions return `2`. Capture the current value explicitly via a default argument: `lambda i=i: i`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مُجمّع سجلات آمن بقيمة افتراضية `None` ومعامل مُسمّى فقط",
          en: "Exercise 1: Safe log collector with `None` default and keyword-only option",
        },
        prompt: {
          ar: "اكتب دالة `record_events(*events, target=None, uppercase=False)` تقبل أي عدد من النصوص عبر `*events`، وتجعل `target` و`uppercase` مُسمّيين فقط، وتتجنّب فخ القائمة الافتراضية المتغيّرة.",
          en: "Write `record_events(*events, target=None, uppercase=False)` accepting any number of event strings via `*events`, keeping `target` and `uppercase` keyword-only, and avoiding the mutable default trap.",
        },
        requirements: {
          ar: [
            "إذا كانت `target` تساوي `None` أنشئ قائمة جديدة داخل الدالة.",
            "إذا كان `uppercase=True` حوّل النصوص باستخدام `.upper()` قبل إضافتها.",
            "تحقّق أن استدعاء الدالة مرتين بدون تمرير `target` يعيد قائمتين منفصلتين.",
          ],
          en: [
            "When `target is None`, allocate a new list inside the function.",
            "When `uppercase=True`, normalize strings with `.upper()` before appending.",
            "Confirm that two calls without `target` return independent lists.",
          ],
        },
        hint: {
          ar: "بما أن `target` و`uppercase` يأتيان بعد `*events`، فهما تلقائيًا مُسمّيان فقط (`keyword-only`).",
          en: "Any parameter declared after `*events` is automatically keyword-only.",
        },
        solution: {
          language: "Python",
          code: `def record_events(
    *events: str,
    target: list[str] | None = None,
    uppercase: bool = False,
) -> list[str]:
    """Append event messages into target (or a new list) and return it."""
    if target is None:
        target = []
    for event in events:
        target.append(event.upper() if uppercase else event)
    return target


print(record_events("start", "tick"))
print(record_events("done", uppercase=True))`,
          explanation: {
            ar: "تحقّق `if target is None:` يمنع تشارك الحالة بين الاستدعاءات، ووجود `*events` يفرض تمرير `target` و`uppercase` بالاسم فقط.",
            en: "Checking `if target is None:` isolates calls, while `*events` enforces keyword-only calls for `target` and `uppercase`.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مصنع دالة مُضاعِف باستخدام الإغلاقات (`Closure`)",
          en: "Exercise 2: Multiplier factory using a closure",
        },
        prompt: {
          ar: "اكتب دالة `make_multiplier(factor)` تُعيد دالة داخلية تقبل رقمًا وتُرجعه مضروبًا في `factor`، ثم استخدمها لإنشاء `triple` وحساب `triple(7)`.",
          en: "Write `make_multiplier(factor)` returning an inner function that multiplies its input by `factor`, then create `triple` and compute `triple(7)`.",
        },
        hint: {
          ar: "لا تحتاج إلى `nonlocal` هنا لأن الدالة الداخلية تقرأ `factor` فقط ولا تعيد إسنادها.",
          en: "You do not need `nonlocal` here because the inner function only reads `factor` without rebinding it.",
        },
        solution: {
          language: "Python",
          code: `from collections.abc import Callable


def make_multiplier(factor: int) -> Callable[[int], int]:
    def multiply(value: int) -> int:
        return value * factor

    return multiply


triple = make_multiplier(3)
print(triple(7))`,
          explanation: {
            ar: "تحتفظ الدالة `multiply` بالمرجع إلى `factor` من نطاق `make_multiplier` حتى بعد انتهاء استدعاء المصنع.",
            en: "The inner `multiply` function retains access to `factor` from `make_multiplier`'s enclosing scope even after it returns.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `/` للمعاملات الموضعية فقط و`*` للمعاملات المُسمّاة فقط لجعل واجهة الدالة واضحة ومقاومة لأخطاء الترتيب.",
      "القيم الافتراضية تُقيَّم مرّة واحدة وقت `def`؛ استخدم `None` بدلًا من `[]` أو `{}` كقيمة افتراضية.",
      "قاعدة `LEGB` تحدّد ترتيب البحث عن الأسماء: Local → Enclosing → Global → Built-in.",
      "استخدم `nonlocal` لإعادة ربط متغيّر في إغلاقة، وقلّل الاعتماد على `global` قدر الإمكان.",
      "لا تطبّق Python تحسين تكرار الذيل؛ عند تجاوز عمق التكرار استخدم حلًا تكراريًا (`iterative`).",
    ],
    takeawaysEn: [
      "Use `/` for positional-only and `*` for keyword-only parameters to make call sites explicit and resilient.",
      "Default values are evaluated once at `def` time; use `None` instead of mutable defaults like `[]` or `{}`.",
      "Python resolves names in LEGB order: Local -> Enclosing -> Global -> Built-in.",
      "Use `nonlocal` when rebinding a variable captured by a closure, and minimize `global` state.",
      "CPython does not perform tail-call optimization; convert deeply recursive algorithms to loops.",
    ],
    glossary: [
      {
        term: "Positional-only parameter",
        definition: {
          ar: "معامل يأتي قبل `/` في توقيع الدالة ولا يمكن تمريره بالاسم.",
          en: "A parameter placed before `/` in a signature that callers must pass by position only.",
        },
      },
      {
        term: "Keyword-only parameter",
        definition: {
          ar: "معامل يأتي بعد `*` أو `*args` ويجب تمريره بصيغة `name=value`.",
          en: "A parameter placed after `*` or `*args` that callers must pass by keyword.",
        },
      },
      {
        term: "LEGB",
        definition: {
          ar: "الترتيب الذي تبحث به Python عن أسماء المتغيّرات: محلي، محيط، عام، ثم مدمج.",
          en: "Python's name resolution order: Local, Enclosing, Global, and Built-in.",
        },
      },
      {
        term: "Closure",
        definition: {
          ar: "دالة داخلية تتذكّر المتغيّرات من النطاق المحيط بها حتى بعد انتهاء تنفيذ الدالة الخارجية.",
          en: "An inner function that remembers bindings from its enclosing scope after the outer function has returned.",
        },
      },
      {
        term: "RecursionError",
        definition: {
          ar: "استثناء يُرفع عندما يتجاوز عمق استدعاءات الدالة الحد الأقصى للمكدّس (`sys.getrecursionlimit()`).",
          en: "The exception raised when call depth exceeds Python's recursion limit (`sys.getrecursionlimit()`).",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Demonstration of Python 3.12+ functions, scope, closures, and recursion."""

from collections.abc import Callable


def make_scorer(
    label: str,
    /,
    *,
    bonus: int = 0,
) -> Callable[..., dict[str, object]]:
    """Build a closure that tracks call count and computes final scores."""
    attempts = 0

    def score_submission(
        *scores: int,
        weights: list[int] | None = None,
    ) -> dict[str, object]:
        nonlocal attempts
        attempts += 1

        if weights is None:
            weights = [1] * len(scores)
        total = sum(s * w for s, w in zip(scores, weights, strict=False)) + bonus
        return {"label": label, "attempt": attempts, "total": total}

    return score_submission


def countdown_sum(n: int) -> int:
    """Recursively sum integers from 1 to n."""
    if n <= 0:
        return 0
    return n + countdown_sum(n - 1)


math_scorer = make_scorer("Math Quiz", bonus=5)
print(math_scorer(10, 15, 20))
print(math_scorer(10, 20, weights=[2, 1]))
print("Sum 1..5:", countdown_sum(5))`,
    quiz: [
      {
        questionAr:
          "ما ناتج تنفيذ `def f(x, acc=[]): acc.append(x); return acc` عند استدعاء `f(1)` ثم `f(2)`؟",
        questionEn:
          "What does `f(2)` return after calling `f(1)` on `def f(x, acc=[]): acc.append(x); return acc`?",
        optionsAr: ["`[1, 2]`", "`[2]`", "`[[1], [2]]`", "يرفع `TypeError`"],
        optionsEn: ["`[1, 2]`", "`[2]`", "`[[1], [2]]`", "Raises `TypeError`"],
        answer: 0,
        explanationAr:
          "القائمة الافتراضية `[]` تُنشأ مرّة واحدة فقط عند تنفيذ `def`، لذلك يتشارك الاستدعاءان القائمة نفسها.",
        explanationEn:
          "The default list `[]` is created once at `def` time, so both calls mutate and share the same list.",
      },
      {
        questionAr:
          "ما معنى الفاصل `/` في توقيع الدالة `def power(base, exp, /):`؟",
        questionEn:
          "What does the `/` separator enforce in `def power(base, exp, /):`?",
        optionsAr: [
          "أن `base` و`exp` معاملان مُسمّيان فقط.",
          "أن `base` و`exp` يجب أن يُمرَّرا موضعيًا فقط ولا يُقبَلان بالاسم.",
          "أن الدالة تقبل قسمة الأعداد الصحيحة فقط.",
          "أن `exp` يأخذ قيمة افتراضية تساوي `None`.",
        ],
        optionsEn: [
          "`base` and `exp` are keyword-only parameters.",
          "`base` and `exp` are positional-only and cannot be passed by name.",
          "The function accepts only integer division arguments.",
          "`exp` defaults to `None`.",
        ],
        answer: 1,
        explanationAr:
          "أي معامل قبل `/` يكون موضعيًا فقط (`positional-only`)، وتمريره بالاسم يرفع `TypeError`.",
        explanationEn:
          "Every parameter before `/` is positional-only; passing it as a keyword argument raises `TypeError`.",
      },
      {
        questionAr:
          "أي كلمة مفتاحية نحتاجها داخل دالة داخلية لإعادة إسناد متغيّر معرَّف في الدالة الخارجية المحيطة بها؟",
        questionEn:
          "Which keyword allows an inner function to rebind a variable from its enclosing function scope?",
        optionsAr: ["`outer`", "`global`", "`nonlocal`", "`static`"],
        optionsEn: ["`outer`", "`global`", "`nonlocal`", "`static`"],
        answer: 2,
        explanationAr:
          "`nonlocal` تستهدف أقرب نطاق دالة خارجي محيط (Enclosing)، بينما `global` تستهدف نطاق الوحدة (Module).",
        explanationEn:
          "`nonlocal` targets the nearest enclosing function scope, whereas `global` targets the module scope.",
      },
      {
        questionAr:
          "لماذا ترفع Python الاستثناء `RecursionError` بدلًا من تشغيل تحسين تكرار الذيل؟",
        questionEn:
          "Why does CPython raise `RecursionError` instead of performing tail-call optimization?",
        optionsAr: [
          "لأن Python لا تدعم استدعاء الدوال من داخل نفسها.",
          "لأن جميع الدوال تُنفَّذ في خيوط منفصلة.",
          "لأن Python تحفظ السعة فقط لـ`lambda`.",
          "لأن CPython تحافظ على إطارات مكدّس الاستدعاءات كاملةً لوضوح رسائل التتبع (`tracebacks`) وتحدّ العمق افتراضيًا لحماية الذاكرة.",
        ],
        optionsEn: [
          "Python does not allow functions to call themselves.",
          "Every function runs in a separate OS thread.",
          "Python only reserves stack space for `lambda` expressions.",
          "CPython intentionally keeps full call frames for clear tracebacks and caps stack depth via the recursion limit.",
        ],
        answer: 3,
        explanationAr:
          "تُفضّل Python وضوح تتبّع الأخطاء (`tracebacks`) على TCO، وتوفّر حدّ تكرار يمكن قراءته بـ`sys.getrecursionlimit()`.",
        explanationEn:
          "CPython favors accurate stack tracebacks over tail-call optimization and enforces a limit readable via `sys.getrecursionlimit()`.",
      },
    ],
  },
  {
    slug: "python-lists-tuples",
    titleAr:
      "القوائم (`list`) والصفوف (`tuple`) في Python: البنية الداخلية، الشرائح، الفك، الفهم والترتيب",
    titleEn:
      "Lists and tuples in Python: dynamic array internals, slicing, unpacking, comprehensions, and sorting",
    summaryAr:
      "فهم البنية الداخلية للقائمة `list` كمصفوفة ديناميكية في CPython (لماذا `append()` هو `O(1)` مُطفَأ بينما `insert(0)` و`pop(0)` هما `O(n)`)، الشرائح وفخ النسخ السطحي (`[[0]*3]*3`)، عدم قابلية التغيير في `tuple` والحزم والفك الممتد (`a, *rest, b`)، مقدمة إلى `collections.namedtuple`، فهم القوائم (`list comprehensions`)، والترتيب عبر `list.sort()` مقابل `sorted()` ومعامل `key=` واستقرار خوارزمية Timsort.",
    summaryEn:
      "Understanding `list` as a CPython dynamic array (amortized O(1) `append` vs. O(n) `insert(0)`/`pop(0)`), slicing and shallow copy traps (`[[0]*3]*3`), `tuple` immutability and extended unpacking (`a, *rest, b`), introducing `collections.namedtuple`, list comprehensions, and sorting (`sort` vs. `sorted`, `key=`, and stability).",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3/tutorial/datastructures.html",
    prerequisitesAr: [
      "أساسيات Python 3.12+: الحلقات، الدوال، وتعبيرات `lambda`.",
      "مفهوم المراجع والكائنات القابلة للتغيير في الذاكرة.",
    ],
    prerequisitesEn: [
      "Python 3.12+ basics: loops, functions, and `lambda` expressions.",
      "Basic understanding of object references and mutability.",
    ],
    objectivesAr: [
      "تحليل تعقيد عمليات `list` الشائعة بناءً على عملها كمصفوفة ديناميكية (`O(1)` مُطفَأ مقابل `O(n)`).",
      "استخدام الشرائح (`slicing`) وتجنّب فخ النسخ السطحي وتكرار المراجع (`[[0]*3]*3`).",
      "تطبيق `tuple` غير القابل للتغيير وفكّه المتقدّم (`a, *rest, b`) وتمييز استخدام `collections.namedtuple`.",
      "كتابة `list comprehensions` واضحة واختيار `sort()` أو `sorted()` مع `key=` بالاستفادة من استقرار الترتيب.",
    ],
    objectivesEn: [
      "Reason about the time complexity of common `list` operations based on its dynamic array layout (amortized O(1) vs. O(n)).",
      "Use slicing correctly and avoid shallow copy and shared-reference traps such as `[[0]*3]*3`.",
      "Apply immutable `tuple` packing/unpacking (`a, *rest, b`) and introduce structured records with `collections.namedtuple`.",
      "Write readable list comprehensions and choose between `list.sort()` and `sorted()` with `key=` while leveraging sort stability.",
    ],
    explanationAr: [
      "القائمة مصفوفة ديناميكية: الإلحاق في النهاية سريع مُطفأ، والإدراج أو الحذف من البداية يحرّك كل العناصر. الشرائح تصنع نسخًا سطحية، وفخ `[[0]*3]*3` يعلّمك الفرق بين تكرار المرجع وتكرار الكائن. فهم القوائم (Comprehensions) يختصر التحويل والتصفية في تعبير مقروء واحد.",
      "الصف `tuple` ثابت لا يتغير، يصلح مفتاحًا وسجلًا خفيفًا، مع الحزم والفك الممتد `a, *rest, b` و`namedtuple` عندما تستحق الحقول أسماء. اختر بينهما بسؤال واحد: هل ستتغير هذه المجموعة بعد إنشائها؟",
    ],
    explanationEn: [
      "A list is a dynamic array: appending at the end is amortized-fast, while inserting or deleting at the front shifts every element. Slices make shallow copies, and the `[[0]*3]*3` trap teaches the difference between repeating a reference and repeating an object. Comprehensions compress transform-and-filter into one readable expression.",
      "A `tuple` is immutable, fit as a key and a lightweight record, with packing, extended unpacking `a, *rest, b`, and `namedtuple` when fields deserve names. Choose between them with one question: will this collection change after creation?",
    ],
    sections: [
      {
        title: {
          ar: "البنية الداخلية للقائمة `list`: المصفوفة الديناميكية والتعقيد الزمني",
          en: "`list` dynamic array internals and time complexity",
        },
        paragraphs: {
          ar: [
            "في CPython، النوع **`list`** ليس قائمة مترابطة (`linked list`)، بل **مصفوفة ديناميكية من المؤشّرات (`dynamic array of object pointers`)**. ولتقليل عدد مرات إعادة حجز الذاكرة عند الإضافة المستمرة، تحجز Python مساحة إضافية مسبقة (**over-allocation**). لذلك فإن الإضافة في النهاية عبر `append()` والحذف من النهاية عبر `pop()` يكونان بتعقيد **`O(1)` مُطفَأ (`amortized O(1)`)**، والوصول بالفهرس `items[i]` هو `O(1)`.",
            "في المقابل، فإن الإدراج أو الحذف في البداية أو المنتصف — مثل `items.insert(0, x)` أو `items.pop(0)` — يضطر Python إلى **إزاحة جميع المؤشّرات التالية** في الذاكرة، لذا يكون تعقيده **`O(n)`**. إذا كان برنامجك يضيف ويحذف كثيرًا من الطرفين (طابور `FIFO`)، فاستخدم `collections.deque` التي توفّر `appendleft()` و`popleft()` بتعقيد `O(1)`.",
          ],
          en: [
            "In CPython, a **`list`** is not a linked list—it is a **contiguous dynamic array of object pointers**. To avoid reallocating memory on every append, CPython **over-allocates** spare capacity as the list grows. Consequently, indexing `items[i]` is `O(1)`, and `append()` / `pop()` at the end are **amortized `O(1)`**.",
            "By contrast, inserting or removing at the front or middle—such as `insert(0, x)` or `pop(0)`—forces CPython to **shift every subsequent pointer** in memory, making those operations **`O(n)`**. When you need a fast FIFO queue with frequent pops from the left, reach for `collections.deque`, which offers `O(1)` `appendleft()` and `popleft()`.",
          ],
        },
        table: {
          title: {
            ar: "التعقيد الزمني لعمليات `list` الشائعة في CPython",
            en: "Time complexity of common CPython `list` operations",
          },
          headers: {
            ar: ["العملية", "التعقيد الزمني", "السبب"],
            en: ["Operation", "Complexity", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "`items[i]`",
                "`O(1)`",
                "حساب إزاحة مباشر في مصفوفة المؤشّرات",
              ],
              cellsEn: [
                "`items[i]`",
                "`O(1)`",
                "Direct offset lookup in contiguous pointer array",
              ],
            },
            {
              cellsAr: [
                "`items.append(x)`",
                "`O(1)` مُطفَأ",
                "مساحة محجوزة مسبقًا (`over-allocation`)",
              ],
              cellsEn: [
                "`items.append(x)`",
                "Amortized `O(1)`",
                "Spare capacity via over-allocation",
              ],
            },
            {
              cellsAr: [
                "`items.pop()`",
                "`O(1)`",
                "إزالة آخر مؤشّر دون إزاحة العناصر",
              ],
              cellsEn: [
                "`items.pop()`",
                "`O(1)`",
                "Removes the last pointer with no shifting",
              ],
            },
            {
              cellsAr: [
                "`items.insert(0, x)` / `items.pop(0)`",
                "`O(n)`",
                "إزاحة جميع العناصر التالية في الذاكرة",
              ],
              cellsEn: [
                "`items.insert(0, x)` / `items.pop(0)`",
                "`O(n)`",
                "Shifts all subsequent pointers in memory",
              ],
            },
            {
              cellsAr: ["`x in items`", "`O(n)`", "بحث خطي عن العنصر"],
              cellsEn: [
                "`x in items`",
                "`O(n)`",
                "Linear scan through elements",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الشرائح (`Slicing`) وفخ النسخ السطحي (`[[0] * 3] * 3`)",
          en: "Slicing and shallow copy traps (`[[0] * 3] * 3`)",
        },
        paragraphs: {
          ar: [
            "تتيح صيغة الشرائح `seq[start:stop:step]` استخراج جزء من التسلسل (مع تضمين `start` واستبعاد `stop`) دون تعديل الأصل. مثلًا `nums[::-1]` تعيد قائمة معكوسة، و`nums[:]` تنشئ **نسخة سطحية (`shallow copy`)** من القائمة (ومثلها `nums.copy()` و`list(nums)`).",
            "المشكلة الكبرى تحدث مع **القوائم المتداخلة**: النسخة السطحية تنسخ مراجع الصفوف الداخلية فقط، لا الكائنات نفسها. والأسوأ من ذلك كتابة **`grid = [[0] * 3] * 3`**: فمعامل `*` لا ينشئ ثلاثة صفوف مستقلة، بل **يكرّر المرجع إلى نفس القائمة الداخلية ثلاث مرات**! وبالتالي تعديل `grid[0][0] = 9` يغيّر العنصر الأول في جميع الصفوف معًا. الحل الصحيح هو استخدام comprehension لإنشاء قائمة جديدة لكل صف: `[[0] * 3 for _ in range(3)]`.",
          ],
          en: [
            "Slicing (`seq[start:stop:step]`) extracts a subsequence with `start` inclusive and `stop` exclusive without modifying the original. For instance, `nums[::-1]` returns a reversed copy, and `nums[:]` (like `nums.copy()` and `list(nums)`) creates a **shallow copy**.",
            "With **nested lists**, shallow copies only duplicate references to inner lists—not the inner lists themselves. Even sneakier is **`grid = [[0] * 3] * 3`**: list multiplication repeats **three references to the exact same inner list**. Assigning `grid[0][0] = 9` mutates every row simultaneously. Always build independent nested rows with a comprehension: `[[0] * 3 for _ in range(3)]`.",
          ],
        },
        code: {
          language: "Python",
          snippet: `bad_grid = [[0] * 3] * 3
bad_grid[0][0] = 9
print("Bad grid:", bad_grid)

good_grid = [[0] * 3 for _ in range(3)]
good_grid[0][0] = 9
print("Good grid:", good_grid)

nums = [10, 20, 30, 40, 50]
print("Slice [1:4]:", nums[1:4])
print("Reversed:", nums[::-1])`,
          explanation: {
            ar: "في `bad_grid` تشير الصفوف الثلاثة إلى نفس القائمة في الذاكرة، أما في `good_grid` فلكل صف قائمته المستقلة.",
            en: "In `bad_grid`, all three rows point to the same inner list object; in `good_grid`, each row is an independent list.",
          },
          expectedOutput: `Bad grid: [[9, 0, 0], [9, 0, 0], [9, 0, 0]]
Good grid: [[9, 0, 0], [0, 0, 0], [0, 0, 0]]
Slice [1:4]: [20, 30, 40]
Reversed: [50, 40, 30, 20, 10]`,
        },
      },
      {
        title: {
          ar: "الصفوف (`tuple`)، الحزم والفك الممتد، ومقدمة إلى `namedtuple`",
          en: "`tuple` immutability, packing/unpacking, and `namedtuple`",
        },
        paragraphs: {
          ar: [
            "النوع **`tuple`** تسلسل **غير قابل للتغيير (`immutable`)** يُستخدم غالبًا لتمثيل سجلات ثابتة غير متجانسة (مثل إحداثيات `(x, y)` أو صف من قاعدة بيانات) وكـمفتاح في `dict` أو عنصر في `set` ما دامت عناصره نفسها قابلة للتجزئة (`hashable`). تذكّر أن **الفاصلة** هي التي تُنشئ الـ`tuple` لا الأقواس؛ فالصف ذو العنصر الواحد يُكتب `(42,)` وليس `(42)`.",
            "يتيح **فك التسلسلات (`unpacking`)** تفريغ العناصر في متغيّرات متعددة بوضوح، وتُتيح الصيغة الممتدة `a, *rest, b` (المعروفة منذ Python 3 عبر PEP 3132) التقاط العناصر الوسطى داخل **`list`**. وعندما تصبح الفهارس الرقمية مثل `point[0]` و`point[1]` صعبة القراءة، يقدّم `collections.namedtuple` نوع صف فرعي غير قابل للتغيير يتيح الوصول بالأسماء (`point.x`, `point.y`) مع الحفاظ على خفّة الذاكرة والتوافق الكامل مع الفك والفهارس.",
          ],
          en: [
            "A **`tuple`** is an **immutable** sequence best suited for fixed, heterogeneous records (such as `(x, y)` coordinates or database rows). Tuples are hashable—and therefore valid `dict` keys or `set` members—whenever all of their elements are hashable. Remember that **the comma**, not the parentheses, creates a tuple: a single-element tuple must be written `(42,)`, not `(42)`.",
            "Python's **unpacking** syntax assigns sequence items directly to names, and **starred unpacking** (`a, *rest, b`) captures any middle items into a **`list`**. When numeric indices like `point[0]` hurt readability, `collections.namedtuple` creates a lightweight, immutable tuple subclass with named attribute access (`point.x`, `point.y`) while still supporting indexing and unpacking.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from collections import namedtuple

# Single-element tuple needs a trailing comma
singleton = (42,)
print("Type:", type(singleton).__name__)

# Starred unpacking captures middle elements in a list
first, *middle, last = (10, 20, 30, 40, 50)
print(first, middle, last)

# Lightweight structured record with namedtuple
Point = namedtuple("Point", ["x", "y"])
origin = Point(x=0, y=0)
px, py = origin
print(f"Point x={origin.x}, y={origin.y}, unpacked=({px}, {py})")`,
          explanation: {
            ar: "`middle` تكون دائمًا `list` حتى عند فك `tuple`، ويمنحك `namedtuple` خصائص واضحة مثل `origin.x` مع بقاء الكائن غير قابل للتغيير.",
            en: "`middle` is always bound to a `list` even when unpacking a `tuple`, and `namedtuple` adds readable attributes while remaining immutable.",
          },
          expectedOutput: `Type: tuple
10 [20, 30, 40] 50
Point x=0, y=0, unpacked=(0, 0)`,
        },
      },
      {
        title: {
          ar: "فهم القوائم (`List Comprehensions`) والترتيب (`sort` مقابل `sorted`)",
          en: "List comprehensions and sorting (`sort` vs. `sorted`, `key=`, stability)",
        },
        paragraphs: {
          ar: [
            "يوفّر **فهم القوائم (`list comprehension`)** صيغة مقتضبة وواضحة لبناء قائمة جديدة بتحويل أو تصفية تسلسل موجود: `[expr for item in iterable if condition]`. عادةً ما يكون أسهل في القراءة وأسرع قليلًا من حلقة `for` مع `append()`، لكن إذا تداخلت أكثر من حلقتين أو أصبحت التعبيرات معقدة، فارجع إلى حلقة `for` عادية للحفاظ على وضوح الشيفرة.",
            "لترتيب البيانات، توفّر Python طريقتين: **`list.sort()`** التي ترتّب القائمة **في مكانها (`in-place`)** وتُرجع **`None`** (تذكيرًا بأنها غيّرت الأصل)، ودالة **`sorted(iterable)`** المدمجة التي تقبل أي `iterable` (بما فيها `tuple` و`set`) وتُرجع **قائمة جديدة مرتّبة**. تقبل كلتا الطريقتين المعامل **`key=`** (مثل `key=len` أو `key=str.casefold`) والمعامل `reverse=True`.",
            "تستخدم Python خوارزمية **Timsort** المضمون **استقرارها (`stability`)**: إذا تساوى عنصران في قيمة `key`، فإنهما يحتفظان بترتيبهما النسبي الأصلي. هذه الخاصية تجعل الترتيب متعدد المعايير بسيطًا للغاية عبر الترتيب من المعيار الثانوي أولًا ثم الأساسي.",
          ],
          en: [
            "**List comprehensions** (`[expr for item in iterable if condition]`) provide a concise, Pythonic way to transform and filter iterables into a new list. They are generally clearer and slightly faster than an explicit `for` + `append()` loop. Keep them readable—if logic grows complex or deeply nested, prefer a regular `for` loop.",
            "For sorting, Python offers two options: **`list.sort()`** mutates the list **in place** and returns **`None`** (deliberately signaling mutation), while the built-in **`sorted(iterable)`** accepts any iterable (lists, tuples, sets) and returns a **new sorted list**. Both accept a **`key=`** callable (such as `key=len` or `key=str.casefold`) and `reverse=True`.",
            "Python's **Timsort** algorithm is guaranteed to be **stable**: when two items compare equal (or yield the same `key`), their original relative order is preserved. This lets you perform reliable multi-pass sorting by sorting on the secondary criterion first, then the primary criterion.",
          ],
        },
        code: {
          language: "Python",
          snippet: `words = ["Python", "API", "django", "SQL", "web"]
short_upper = [w.upper() for w in words if len(w) <= 3]
print("Filtered:", short_upper)

# Non-mutating sort using key= (case-insensitive)
print("Sorted:", sorted(words, key=str.casefold))

# Stability demo: sort by name first, then descending score
students = [("Zain", 90), ("Amira", 90), ("Lina", 85)]
students.sort(key=lambda s: s[0])
students.sort(key=lambda s: s[1], reverse=True)
print("Ranked:", students)`,
          explanation: {
            ar: "تُظهر النتيجة النهائية بقاء `Amira` قبل `Zain` رغم تساويهما في الدرجة `90` لأن خوارزمية الترتيب في Python مستقرة (`stable`).",
            en: "`Amira` stays ahead of `Zain` despite both having score `90` because Python's Timsort preserves their relative order from the first pass.",
          },
          expectedOutput: `Filtered: ['API', 'SQL', 'WEB']
Sorted: ['API', 'django', 'Python', 'SQL', 'web']
Ranked: [('Amira', 90), ('Zain', 90), ('Lina', 85)]`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "إسناد ناتج `list.sort()` إلى متغيّر",
          en: "Assigning the return value of `list.sort()`",
        },
        body: {
          ar: "كتابة `nums = nums.sort()` تضع `None` في `nums` لأن `.sort()` تعدّل القائمة في مكانها ولا تُرجعها. استخدم `nums.sort()` وحدها أو `nums = sorted(nums)`.",
          en: "`nums = nums.sort()` replaces `nums` with `None` because `.sort()` mutates in place. Either call `nums.sort()` as a statement or use `nums = sorted(nums)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بناء مصفوفة ثنائية الأبعاد باستخدام `*`",
          en: "Creating a 2D list with multiplication (`[[0] * 3] * 3`)",
        },
        body: {
          ar: "يكرّر الضرب نفس المرجع للصف الداخلي، مما يجعل تعديل صف واحد يعدّل جميع الصفوف. استخدم `[[0] * 3 for _ in range(3)]`.",
          en: "Multiplying a nested list repeats references to the same inner list, causing edits in one row to appear in all rows. Use `[[0] * 3 for _ in range(3)]`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان الفاصلة في `tuple` ذي العنصر الواحد",
          en: "Forgetting the trailing comma in a 1-element tuple",
        },
        body: {
          ar: "التعبير `('hello')` هو نص `str` وليس `tuple`. الصحيح هو `('hello',)`.",
          en: "`('hello')` evaluates to a `str`, not a `tuple`. Write `('hello',)` with a trailing comma.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنشاء شبكة `n × n` مستقلة وتحديثها",
          en: "Exercise 1: Build an independent `n × n` grid and update a cell",
        },
        prompt: {
          ar: "اكتب دالة `make_grid(size, fill=0)` تُعيد مصفوفة ثنائية الأبعاد (`size × size`) تكون جميع صفوفها مستقلة في الذاكرة، ثم غيّر الخلية `(0, 1)` إلى `1` وتحقّق أن الصفوف الأخرى لم تتغيّر.",
          en: "Write `make_grid(size, fill=0)` returning a `size × size` nested list where every row is an independent object, update `(0, 1)` to `1`, and confirm other rows remain untouched.",
        },
        hint: {
          ar: "استخدم `list comprehension` لإنشاء صف جديد في كل دورة: `[[fill] * size for _ in range(size)]`.",
          en: "Use a list comprehension so each row is allocated separately: `[[fill] * size for _ in range(size)]`.",
        },
        solution: {
          language: "Python",
          code: `def make_grid(size: int, fill: int = 0) -> list[list[int]]:
    """Return a size x size grid with independent row lists."""
    return [[fill] * size for _ in range(size)]


grid = make_grid(3)
grid[0][1] = 1
print(grid)`,
          explanation: {
            ar: "كل دورة في `for _ in range(size)` تنفّذ `[fill] * size` لتوليد قائمة جديدة مستقلة تمامًا عن بقية الصفوف.",
            en: "Each iteration allocates a separate row list via `[fill] * size`, preventing shared-reference bugs.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: ترتيب قائمة مهام بـ`namedtuple` واستقرار Timsort",
          en: "Exercise 2: Sort `namedtuple` tasks using `sorted()` and stability",
        },
        prompt: {
          ar: "عرّف `Task = namedtuple('Task', ['title', 'priority'])`، وأنشئ قائمة مهام، ثم رتّبها أبجديًا حسب العنوان وبعدها حسب الأولوية (الأعلى رقمًا أولًا) مع الحفاظ على القائمة الأصلية دون تعديل.",
          en: "Define `Task = namedtuple('Task', ['title', 'priority'])`, create a list of tasks, and produce a new list sorted by title alphabetically and then by priority descending without mutating the original list.",
        },
        solution: {
          language: "Python",
          code: `from collections import namedtuple

Task = namedtuple("Task", ["title", "priority"])

tasks = [
    Task("Write tests", 2),
    Task("Fix bug", 3),
    Task("Audit logs", 2),
]

by_title = sorted(tasks, key=lambda t: t.title.casefold())
ranked = sorted(by_title, key=lambda t: t.priority, reverse=True)
print("Ranked:", ranked)
print("Original:", tasks)`,
          explanation: {
            ar: "استخدام `sorted()` يُبقي `tasks` الأصلية كما هي، واستقرار الترتيب يضمن بقاء `Audit logs` قبل `Write tests` لتساويهما في الأولوية `2`.",
            en: "Using `sorted()` leaves `tasks` untouched, and stability keeps `Audit logs` before `Write tests` for tied priority `2`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "القائمة `list` مصفوفة ديناميكية من المؤشّرات: `append()`/`pop()` هما `O(1)` مُطفَأ، بينما `insert(0)`/`pop(0)` هما `O(n)`.",
      "الشرائح و`copy()` تنشئ نسخًا سطحية فقط؛ استخدم `[[0] * 3 for _ in range(3)]` لتجنّب مشاركة الصفوف.",
      "النوع `tuple` غير قابل للتغيير وتُحدِّده الفاصلة لا الأقواس؛ واستخدم `a, *rest, b` للفك الممتد و`namedtuple` للوضوح.",
      "اختر `list.sort()` للترتيب في المكان (يُرجع `None`) و`sorted()` لإنشاء قائمة جديدة مرتّبة مع أي `iterable`.",
      "خوارزمية Timsort في Python مستقرة، ما يجعل الترتيب متعدد المعايير سهلًا عبر الترتيب المتتالي.",
    ],
    takeawaysEn: [
      "A Python `list` is a dynamic array of pointers: `append()`/`pop()` are amortized `O(1)`, while `insert(0)`/`pop(0)` are `O(n)`.",
      "Slicing and `copy()` make shallow copies; use `[[0] * 3 for _ in range(3)]` to avoid shared nested rows.",
      "Tuples are immutable and defined by commas; use `a, *rest, b` for extended unpacking and `namedtuple` for named fields.",
      "Use `list.sort()` to sort in place (returns `None`) and `sorted()` to return a new list from any iterable.",
      "Python's Timsort is stable, enabling clean multi-pass sorting with `key=` callables.",
    ],
    glossary: [
      {
        term: "Dynamic array",
        definition: {
          ar: "مصفوفة متجاورة في الذاكرة تتوسّع تلقائيًا عبر حجز مساحة إضافية مسبقة عند امتلائها.",
          en: "A contiguous array that grows automatically by over-allocating spare capacity when full.",
        },
      },
      {
        term: "Shallow copy",
        definition: {
          ar: "نسخة جديدة من الحاوية الخارجية تظل تشترك في نفس مراجع الكائنات الداخلية.",
          en: "A new outer container that still holds references to the same inner objects.",
        },
      },
      {
        term: "Starred unpacking",
        definition: {
          ar: "صيغة مثل `a, *rest, b` تجمع العناصر المتبقية داخل `list` أثناء فك التسلسل.",
          en: "Unpacking syntax like `a, *rest, b` that collects remaining items into a `list`.",
        },
      },
      {
        term: "namedtuple",
        definition: {
          ar: "مصنع في وحدة `collections` يُنشئ نوع صف غير قابل للتغيير يمكن الوصول إلى حقوله بالاسم.",
          en: "A factory in `collections` that produces an immutable tuple subclass with named fields.",
        },
      },
      {
        term: "Stable sort",
        definition: {
          ar: "ترتيب يحافظ على الموقع النسبي الأصلي للعناصر المتساوية في مفتاح المقارنة.",
          en: "A sort that preserves the original relative order of elements whose sort keys compare equal.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Demonstration of Python 3.12+ lists, tuples, namedtuple, and sorting."""

from collections import namedtuple

ScoreRow = namedtuple("ScoreRow", ["name", "points"])

raw_rows = [
    ScoreRow("Mona", 88),
    ScoreRow("Tariq", 95),
    ScoreRow("Ali", 88),
    ScoreRow("Noor", 72),
]

# Extended unpacking on a tuple sequence
top_raw, *others, last_raw = raw_rows
print("First unpacked:", top_raw.name, "| Middle count:", len(others))

# List comprehension for honor roll (points >= 85)
honor_names = [row.name for row in raw_rows if row.points >= 85]
print("Honor roll:", honor_names)

# Stable multi-key sort: name ascending, then points descending
by_name = sorted(raw_rows, key=lambda r: r.name.casefold())
leaderboard = sorted(by_name, key=lambda r: r.points, reverse=True)
print("Leaderboard:", leaderboard)

# Independent 2D matrix (safe pattern)
matrix = [[r * 3 + c for c in range(3)] for r in range(2)]
print("Matrix:", matrix)`,
    quiz: [
      {
        questionAr:
          "ما التعقيد الزمني لكل من `items.append(x)` و`items.pop(0)` لقائمة `list` في CPython؟",
        questionEn:
          "What is the time complexity of `items.append(x)` vs. `items.pop(0)` on a CPython `list`?",
        optionsAr: [
          "كلاهما `O(1)`",
          "`append` هي `O(n)` و`pop(0)` هي `O(1)`",
          "`append` هي `O(1)` مُطفَأ و`pop(0)` هي `O(n)`",
          "كلاهما `O(log n)`",
        ],
        optionsEn: [
          "Both are `O(1)`",
          "`append` is `O(n)` and `pop(0)` is `O(1)`",
          "`append` is amortized `O(1)` and `pop(0)` is `O(n)`",
          "Both are `O(log n)`",
        ],
        answer: 2,
        explanationAr:
          "بسبب الحجز المسبق للمساحة تكون `append` ذات تكلفة `O(1)` مُطفَأ، بينما تتطلب `pop(0)` إزاحة جميع المؤشّرات التالية بتكلفة `O(n)`.",
        explanationEn:
          "Over-allocation makes `append` amortized `O(1)`, while `pop(0)` shifts every remaining pointer, costing `O(n)`.",
      },
      {
        questionAr: "ماذا يطبع `g = [[0] * 2] * 2; g[0][1] = 5; print(g)`؟",
        questionEn:
          "What does `g = [[0] * 2] * 2; g[0][1] = 5; print(g)` output?",
        optionsAr: [
          "`[[0, 5], [0, 5]]`",
          "`[[0, 5], [0, 0]]`",
          "`[[5, 0], [0, 0]]`",
          "يرفع `IndexError`",
        ],
        optionsEn: [
          "`[[0, 5], [0, 5]]`",
          "`[[0, 5], [0, 0]]`",
          "`[[5, 0], [0, 0]]`",
          "Raises `IndexError`",
        ],
        answer: 0,
        explanationAr:
          "المعامل `*` يكرّر مرجع القائمة الداخلية نفسها، لذا يتأثر الصفّان معًا عند تعديل أحدهما.",
        explanationEn:
          "Multiplying a nested list repeats references to the exact same inner list, so mutating one row mutates both.",
      },
      {
        questionAr:
          "ما نوع المتغيّر `mid` بعد تنفيذ `head, *mid, tail = (1, 2, 3, 4)`؟",
        questionEn:
          "What is the type and value of `mid` after `head, *mid, tail = (1, 2, 3, 4)`?",
        optionsAr: [
          "`tuple`: `(2, 3)`",
          "`list`: `[2, 3]`",
          "`int`: `2`",
          "`set`: `{2, 3}`",
        ],
        optionsEn: [
          "`tuple`: `(2, 3)`",
          "`list`: `[2, 3]`",
          "`int`: `2`",
          "`set`: `{2, 3}`",
        ],
        answer: 1,
        explanationAr:
          "المعامل النجمي `*mid` في الفك الممتد يُنتج دائمًا `list` حتى لو كان التسلسل الأصلي `tuple`.",
        explanationEn:
          "A starred target (`*mid`) always collects the remaining unpacked elements into a `list`, even when unpacking a `tuple`.",
      },
      {
        questionAr: "ما الفرق الأساسي بين `items.sort()` و`sorted(items)`؟",
        questionEn:
          "What is the main difference between `items.sort()` and `sorted(items)`?",
        optionsAr: [
          "`sorted()` تقبل القوائم فقط، بينما `.sort()` تقبل أي `iterable`.",
          "`.sort()` لا تدعم المعامل `key=`.",
          "`sorted()` غير مستقرة، بينما `.sort()` مستقرة.",
          "`.sort()` ترتّب القائمة في مكانها وتُرجع `None`، بينما `sorted()` تُرجع قائمة جديدة وتقبل أي `iterable`.",
        ],
        optionsEn: [
          "`sorted()` only accepts lists, while `.sort()` accepts any iterable.",
          "`.sort()` does not support the `key=` argument.",
          "`sorted()` is unstable, while `.sort()` is stable.",
          "`.sort()` mutates the list in place and returns `None`, whereas `sorted()` returns a new list from any iterable.",
        ],
        answer: 3,
        explanationAr:
          "كلاهما يدعم `key=` و`reverse=` ويستخدم Timsort المستقرة، لكن `.sort()` متبدّلة وتُرجع `None` بينما `sorted()` تُنشئ قائمة جديدة.",
        explanationEn:
          "Both support `key=` and `reverse=` and use stable Timsort; `.sort()` mutates in place returning `None`, while `sorted()` returns a new list.",
      },
    ],
  },
];
