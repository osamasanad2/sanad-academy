import type { CourseLesson } from "@/data/course-types";

export const pythonUnit3Part1: CourseLesson[] = [
  {
    slug: "python-typing-modern",
    titleAr:
      "تلميحات الأنواع الحديثة في Python 3.12: `X | Y`، الأنواع المدمجة العامة، `Literal` و`TypedDict`، صيغة `type` وGenerics، و`Protocol`",
    titleEn:
      "Modern Python 3.12 Typing: `X | Y`, built-in generics, `Literal` & `TypedDict`, PEP 695 `type` aliases & generics, and `Protocol`",
    summaryAr:
      "كيف تكتب تلميحات أنواع واضحة وحديثة في Python 3.12 باستخدام صيغة الاتحاد `X | Y` والأنواع المدمجة `list[str]` و`dict[str, int]`، وتقييد القيم بـ `Literal` وهيكلة القواميس بـ `TypedDict`، واستخدام تعليمة `type` وبنية الأنواع العامة الجديدة `def first[T](...)` (PEP 695)، والتنميط البنيوي عبر `Protocol`، مع التمييز الصارم بين الفحص الساكن (`mypy` / `pyright`) وسلوك وقت التشغيل.",
    summaryEn:
      "How to write modern Python 3.12 type annotations using `X | Y` unions and built-in generics (`list[str]`, `dict[str, int]`), constraining values with `Literal` and shaping dicts with `TypedDict`, declaring aliases and generics with PEP 695 (`type` statement and `def first[T](items: list[T]) -> T`), structural subtyping with `Protocol`, and understanding static checking (`mypy` / `pyright`) vs runtime behavior.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3.12/library/typing.html",
    prerequisitesAr: [
      "إتقان أساسيات الدوال والأصناف والقوائم والقواميس في Python 3.12.",
      "فهم الفرق بين التنميط الديناميكي والقوي ومفهوم أن القيم في Python كائنات.",
    ],
    prerequisitesEn: [
      "Comfort with Python 3.12 functions, classes, lists, and dictionaries.",
      "Understanding dynamic vs strong typing and Python's object model.",
    ],
    objectivesAr: [
      "استخدام صيغة الأنواع الحديثة في Python 3.12 (`X | Y` و`list[str]` و`dict[str, int]`) بدل الصيغ القديمة المستوردة من `typing`.",
      "تطبيق `Literal` و`TypedDict` وتعليمة `type` الجديدة في PEP 695 لوصف عقود البيانات بدقّة.",
      "كتابة دوال وأصناف عامة باستخدام `def first[T](items: list[T]) -> T` وتصميم واجهات مرنة عبر `Protocol`.",
      "التمييز بين التحقّق الساكن باستخدام `mypy` و`pyright` وعدم فرض التلميحات تلقائيًا أثناء التشغيل في CPython.",
    ],
    objectivesEn: [
      "Use modern Python 3.12 syntax (`X | Y`, `list[str]`, `dict[str, int]`) instead of legacy `typing.Union`/`List`/`Dict` aliases.",
      "Model precise data contracts with `Literal`, `TypedDict`, and the PEP 695 `type` statement.",
      "Author generic functions with `def first[T](items: list[T]) -> T` and structural interfaces with `Protocol`.",
      "Distinguish static type checking (`mypy` / `pyright`) from CPython runtime behavior and input validation.",
    ],
    explanationAr: [
      "تلميحات الأنواع توثيق قابل للفحص الآلي: صيغة الاتحاد `X | Y`، والأنواع المدمجة العامة `list[str]`، وتقييد القيم بـ`Literal`، وهيكلة القواميس بـ`TypedDict`، وصيغة `type` والأنواع العامة الجديدة في Python 3.12. الفاحص الساكن يمسك فئة أخطاء قبل التشغيل أصلًا.",
      "`Protocol` يعبّر عن التنميط البنيوي: يكفي أن يمتلك الكائن الأساليب المطلوبة دون وراثة معلنة. ابدأ بالتلميح في حدود الدوال العامة وواجهات المشروع، ولا تحوّل كل متغير محلي إلى إعلان نوع؛ فالوضوح هدف لا الاستعراض.",
    ],
    explanationEn: [
      "Type hints are machine-checkable documentation: union syntax `X | Y`, built-in generics `list[str]`, value restriction with `Literal`, dict shaping with `TypedDict`, and Python 3.12's `type` statement and new generics. A static checker catches a class of bugs before runtime even starts.",
      "`Protocol` expresses structural typing: an object need only have the required methods, with no declared inheritance. Start hinting at public function boundaries and project interfaces, and do not turn every local variable into a type declaration; clarity is the goal, not display.",
    ],
    sections: [
      {
        title: {
          ar: "الصيغة الحديثة في Python 3.12: `X | Y` والأنواع المدمجة العامة (`list[str]` و`dict[str, int]`)",
          en: "Modern syntax: `X | Y` unions and built-in generics (`list[str]`, `dict[str, int]`)",
        },
        paragraphs: {
          ar: [
            "منذ Python 3.9 (PEP 585) وPython 3.10 (PEP 604)، لم تعُد بحاجة إلى استيراد `List` أو `Dict` أو `Optional` أو `Union` من وحدة `typing` لمعظم التعريفات اليومية. يمكنك استخدام الأنواع المدمجة مباشرةً مثل `list[str]` و`dict[str, int]` و`tuple[int, ...]`، واستبدال `Optional[str]` بصيغة الاتحاد الواضحة **`str | None`**، واستبدال `Union[int, float]` بـ **`int | float`**.",
            "تجعل هذه الصيغة التوقيعات أقصر وأكثر قابلية للقراءة وتقلّل عدد الاستيرادات غير الضرورية. كما أنها تعمل مع أدوات مثل `isinstance(value, int | str)` في وقت التشغيل لأن عامل `|` ينشئ كائن `types.UnionType` فعليًا.",
          ],
          en: [
            "Since Python 3.9 (PEP 585) and Python 3.10 (PEP 604), you no longer need to import `List`, `Dict`, `Optional`, or `Union` from `typing` for everyday annotations. Built-in collections support subscripting directly (`list[str]`, `dict[str, int]`, `tuple[int, ...]`), `Optional[str]` becomes **`str | None`**, and `Union[int, float]` becomes **`int | float`**.",
            "This syntax is shorter, easier to scan, and cuts boilerplate imports. Because `|` creates a real `types.UnionType` object at runtime, union expressions even work directly in `isinstance(value, int | str)` checks.",
          ],
        },
        code: {
          language: "python",
          snippet: `def normalize_scores(
    raw_scores: dict[str, int | float],
    fallback: int | None = None,
) -> list[str]:
    """Format student scores using modern Python 3.12 built-in generics."""
    lines: list[str] = []
    for student, score in raw_scores.items():
        if isinstance(score, int | float):
            lines.append(f"{student}: {score:.1f}")
        elif fallback is not None:
            lines.append(f"{student}: {fallback:.1f}")
    return lines


print(normalize_scores({"Lina": 95, "Omar": 88.5}))`,
          explanation: {
            ar: "لاحظ غياب أي استيراد من `typing`: كل من `dict[str, int | float]` و`int | None` و`list[str]` مدعوم أصليًا في Python 3.12.",
            en: "No imports from `typing` are needed: `dict[str, int | float]`, `int | None`, and `list[str]` are all built-in Python 3.12 syntax.",
          },
          expectedOutput: `['Lina: 95.0', 'Omar: 88.5']`,
        },
      },
      {
        title: {
          ar: "تضييق القيم وهيكلة القواميس: `Literal` و`TypedDict`",
          en: "Constraining values and shaping dicts: `Literal` and `TypedDict`",
        },
        paragraphs: {
          ar: [
            'عندما لا يقبل معامل دالة إلا مجموعة محدّدة من القيم الثابتة (مثل أدوار المستخدمين أو أوضاع الترتيب)، فإن كتابة `mode: str` فضفاضة جدًا ولا تكتشف الأخطاء الإملائية. يتيح **`Literal`** تقييد النوع بقيم حرفية دقيقة مثل `Literal["asc", "desc"]` بحيث يُبلّغ مدقّق الأنواع فورًا عن أي قيمة مثل `"ascending"`.',
            "أما عند التعامل مع كائنات JSON أو قواميس ذات مفاتيح ثابتة وأنواع مختلفة لكل مفتاح، فإن `dict[str, object]` يُضيّع معلومات الأنواع. هنا يأتي دور **`TypedDict`** لتحديد المخطّط (Schema) المتوقّع للمفاتيح، مع دعم `NotRequired` للمفاتيح الاختيارية (أو `total=False`) دون الحاجة لتحويل القاموس إلى صنف كامل.",
          ],
          en: [
            'When a parameter accepts only a small fixed set of constants (such as roles or sort directions), `mode: str` is too loose to catch typos. **`Literal`** narrows the type to exact values like `Literal["asc", "desc"]`, letting static checkers flag mistakes like `"ascending"` immediately.',
            "When working with JSON payloads or dictionaries whose keys carry different value types, `dict[str, object]` discards type precision. **`TypedDict`** declares the expected key-by-key schema (with `total=False` or `NotRequired` for optional keys) while keeping the runtime object a plain `dict`.",
          ],
        },
        code: {
          language: "python",
          snippet: `from typing import Literal, NotRequired, TypedDict

SortOrder = Literal["asc", "desc"]


class UserProfile(TypedDict):
    id: int
    username: str
    role: Literal["student", "instructor", "admin"]
    bio: NotRequired[str]


def sort_usernames(users: list[UserProfile], order: SortOrder = "asc") -> list[str]:
    names = [u["username"] for u in users]
    return sorted(names, reverse=(order == "desc"))


records: list[UserProfile] = [
    {"id": 1, "username": "zayd", "role": "student"},
    {"id": 2, "username": "amal", "role": "instructor", "bio": "Backend engineer"},
]
print(sort_usernames(records, order="desc"))`,
          explanation: {
            ar: "`UserProfile` يمنحك تحققًا ساكنًا لمفاتيح القاموس وأنواعها بينما يبقى الكائن `dict` عاديًا وقت التشغيل.",
            en: "`UserProfile` gives static checkers key-level type information while keeping the runtime values plain Python dictionaries.",
          },
          expectedOutput: `['zayd', 'amal']`,
        },
      },
      {
        title: {
          ar: "الأسماء المستعارة والأنواع العامة الجديدة في Python 3.12 (PEP 695)",
          en: "PEP 695 in Python 3.12: `type` aliases and generic functions",
        },
        paragraphs: {
          ar: [
            'قبل Python 3.12، كان إنشاء نوع عام يتطلّب تعريف `T = TypeVar("T")` في أعلى الملف واستخدام `TypeAlias` لتمييز الأسماء المستعارة عن المتغيرات العادية. قدّمت **PEP 695** في **Python 3.12** صيغة مدمجة أنظف: تعليمة **`type`** لتعريف الأسماء المستعارة للأنواع (وتُقيَّم كسولًا Lazy مما يحل مشكلات المراجع الأمامية والذاتية مثل الأشجار وJSON)، وقوسَي النوع **`[T]`** مباشرةً بعد اسم الدالة أو الصنف.',
            "باستخدام `def first[T](items: list[T]) -> T`، يفهم مدقّق الأنواع تلقائيًا أن نوع القيمة المُرجَعة هو نفس نوع عناصر القائمة المُمرَّرة، دون الحاجة لإعلان `TypeVar` يدويًا. كما يمكنك تقييد `T` بنوع أساسي عبر `def clamp[T: (int, float)](...)` أو الحد الأعلى `T: Comparable`.",
          ],
          en: [
            'Before Python 3.12, authoring generics required declaring `T = TypeVar("T")` at module scope and annotating aliases with `TypeAlias`. **PEP 695** in **Python 3.12** introduced cleaner built-in syntax: the **`type`** statement for type aliases (lazily evaluated, solving forward and recursive references like JSON trees) and inline **`[T]`** type parameter lists on functions and classes.',
            "With `def first[T](items: list[T]) -> T`, static checkers automatically preserve the element type from input to output with zero `TypeVar` boilerplate. Note that `TypeAlias` from `typing` still exists for older Python versions, while `type` is preferred in 3.12+.",
          ],
        },
        code: {
          language: "python",
          snippet: `# PEP 695 (Python 3.12+): lazy type alias (even recursive)
type JSONValue = str | int | float | bool | None | list[JSONValue] | dict[str, JSONValue]


def first[T](items: list[T]) -> T:
    """Return the first element of a non-empty list while preserving type T."""
    if not items:
        raise ValueError("items must not be empty")
    return items[0]


# Compatible pre-3.12 alternative for reference:
# from typing import TypeAlias
# LegacyUserId: TypeAlias = int | str

head_number = first([10, 20, 30])  # inferred as int
head_name = first(["sara", "ali"])  # inferred as str
print(head_number, head_name)`,
          explanation: {
            ar: "تُقيِّم تعليمة `type JSONValue = ...` التعبير بشكل كسول (Lazy)، لذا تقبل الإشارة الذاتية دون علامات اقتباس ودون `from __future__ import annotations`.",
            en: "The `type JSONValue = ...` statement evaluates lazily, allowing recursive self-references without quoting strings or importing `__future__.annotations`.",
          },
          expectedOutput: `10 sara`,
        },
      },
      {
        title: {
          ar: "التنميط البنيوي باستخدام `Protocol` والفحص الساكن (`mypy` / `pyright`) مقابل وقت التشغيل",
          en: "Structural subtyping with `Protocol` and static checking vs runtime",
        },
        paragraphs: {
          ar: [
            "في Python التقليدية نعتمد على مبدأ **Duck Typing** (إذا كان الكائن يملك دالة `.save()` فيمكن التعامل معه ككائن قابل للحفظ). ينقل **`Protocol`** من وحدة `typing` هذا المفهوم إلى الفحص الساكن (Structural Subtyping): أي صنف ينفّذ الدوال المطلوبة بالـ signature المطابق يُعدّ متوافقًا تلقائيًا مع البروتوكول **دون أن يرث منه**.",
            "وتذكّر القاعدة الذهبية: **CPython لا يفرض تلميحات الأنواع في وقت التشغيل**. أدوات التحليل الساكن مثل **`mypy`** و**`pyright`** تقرأ التلميحات قبل التشغيل لاكتشاف الأخطاء المنطقية، بينما في حدود النظام (مثل API أو مدخلات المستخدم) يجب عليك دائمًا التحقّق الفعلي من البيانات في وقت التشغيل (عبر `isinstance` أو مكتبات تحقق مخصّصة).",
          ],
          en: [
            "Idiomatic Python relies on **duck typing**: if an object implements `.send()`, it can be sent. **`Protocol`** brings that flexibility to static type checkers via **structural subtyping** — any class providing the required method signatures satisfies the protocol **without inheriting from it**.",
            "Always remember: **CPython does not enforce type annotations at runtime**. Static checkers like **`mypy`** and **`pyright`** analyze your annotations ahead of execution to catch mismatches early, but untrusted runtime boundaries (HTTP payloads, user input, files) still require explicit runtime validation.",
          ],
        },
        code: {
          language: "python",
          snippet: `from typing import Protocol


class Notifier(Protocol):
    def send(self, recipient: str, message: str) -> None: ...


class EmailNotifier:
    # Does NOT inherit from Notifier, yet satisfies it structurally
    def send(self, recipient: str, message: str) -> None:
        print(f"Email to {recipient}: {message}")


def notify_user(notifier: Notifier, recipient: str, message: str) -> None:
    notifier.send(recipient, message)


notify_user(EmailNotifier(), "dev@example.com", "Build passed")`,
          explanation: {
            ar: "`EmailNotifier` لم يرث من `Notifier` لكنه متوافق معه بنيويًا لأن توقيع دالة `send` يطابق البروتوكول تمامًا.",
            en: "`EmailNotifier` does not inherit from `Notifier`, yet satisfies it structurally because its `send` method matches the protocol signature.",
          },
          expectedOutput: `Email to dev@example.com: Build passed`,
        },
        table: {
          title: {
            ar: "مقارنة بين الفحص الساكن ووقت التشغيل في Python",
            en: "Static type checking vs runtime execution in Python",
          },
          headers: {
            ar: [
              "الجانب",
              "الفحص الساكن (`mypy` / `pyright`)",
              "وقت التشغيل (CPython)",
            ],
            en: [
              "Aspect",
              "Static checking (`mypy` / `pyright`)",
              "Runtime (CPython)",
            ],
          },
          rows: [
            {
              cellsAr: [
                "متى يعمل؟",
                "قبل التشغيل (في المحرّر أو CI)",
                "أثناء تنفيذ الشيفرة فعليًا",
              ],
              cellsEn: [
                "When it runs",
                "Before execution (editor or CI)",
                "While bytecode executes",
              ],
            },
            {
              cellsAr: [
                'هل يمنع `x: int = "bad"`؟',
                "نعم، يُبلّغ عن خطأ نوع",
                "لا، يُنفَّذ دون خطأ تلقائي",
              ],
              cellsEn: [
                'Blocks `x: int = "bad"`?',
                "Yes, reports a type error",
                "No, executes without raising",
              ],
            },
            {
              cellsAr: [
                "التحقق من بيانات API/المستخدم",
                "لا يرى القيم القادمة من الشبكة",
                "ضروري دائمًا (`isinstance` / validation)",
              ],
              cellsEn: [
                "Untrusted API/user data",
                "Cannot inspect dynamic network values",
                "Always required (`isinstance` / validation)",
              ],
            },
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: لا تعتمد على `TypedDict` أو التلميحات لحماية حدود API",
            en: "Security note: never treat `TypedDict` or type hints as runtime validation",
          },
          body: {
            ar: "استقبال JSON من مستخدم وكتابة `payload: UserProfile = json.loads(raw)` لا يتحقّق أبدًا من وجود المفاتيح أو صحة أنواعها وقت التشغيل. افحص المدخلات غير الموثوقة صراحةً على الخادم قبل تمريرها لمنطق العمل.",
            en: "Annotating `payload: UserProfile = json.loads(raw)` performs zero runtime checking. Always validate untrusted payloads explicitly on the server before using them in business logic.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الخلط بين `list[int]` و`list[object]` (التباين / Invariance)",
          en: "Confusing `list[int]` with `list[float]` or `list[object]` (invariance)",
        },
        body: {
          ar: "النوع `list` قابل للتغيير لذا فهو **غير متباين (Invariant)**؛ لا يمكنك تمرير `list[int]` إلى دالة تتوقع `list[float]` لأن الدالة قد تضيف `1.5` إلى قائمتك. إذا كانت الدالة تقرأ فقط، استخدم `Sequence[float]` من `collections.abc`.",
          en: "`list` is mutable and therefore **invariant**: passing `list[int]` where `list[float]` is expected fails static checks because the callee could append a `float`. Prefer read-only `Sequence[float]` from `collections.abc` for inputs you only read.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام `Any` لإسكات أخطاء مدقّق الأنواع",
          en: "Overusing `Any` to silence type-checker errors",
        },
        body: {
          ar: "`Any` يعطّل فحص الأنواع تمامًا ويمتد تأثيره كالفيروس إلى المتغيرات المشتقة. عندما لا تعرف نوع القيمة بعد، استخدم `object` ثم ضيّق النوع بـ `isinstance()`.",
          en: "`Any` disables type checking and propagates silently across callers. When a value's type is unknown, prefer `object` and narrow it explicitly with `isinstance()`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: كتابة دالة عامة مع `TypedDict` و`Literal`",
          en: "Exercise 1: Generic helper with `TypedDict` and `Literal`",
        },
        prompt: {
          ar: 'عرّف `TypedDict` باسم `TaskItem` يحوي `title: str` و`priority: Literal["low", "medium", "high"]`. ثم اكتب دالة عامة `pick_last[T](items: list[T]) -> T | None` تعيد آخر عنصر أو `None` إذا كانت القائمة فارغة.',
          en: 'Define a `TypedDict` named `TaskItem` with `title: str` and `priority: Literal["low", "medium", "high"]`. Then write a generic function `pick_last[T](items: list[T]) -> T | None` that returns the last element or `None` if empty.',
        },
        hint: {
          ar: "استخدم `if not items: return None` قبل الوصول إلى `items[-1]`.",
          en: "Guard with `if not items: return None` before indexing `items[-1]`.",
        },
        solution: {
          language: "python",
          code: `from typing import Literal, TypedDict


class TaskItem(TypedDict):
    title: str
    priority: Literal["low", "medium", "high"]


def pick_last[T](items: list[T]) -> T | None:
    """Return the last item of a list, or None if the list is empty."""
    if not items:
        return None
    return items[-1]


tasks: list[TaskItem] = [
    {"title": "Write tests", "priority": "high"},
    {"title": "Run mypy", "priority": "medium"},
]
print(pick_last(tasks))`,
          explanation: {
            ar: "يستنتج مدقّق الأنواع أن ناتج `pick_last(tasks)` من نوع `TaskItem | None` دون الحاجة لأي `TypeVar` يدوي.",
            en: "Static checkers infer `pick_last(tasks)` as `TaskItem | None` with no manual `TypeVar` declaration.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استبدال الوراثة ببروتوكول `Protocol`",
          en: "Exercise 2: Replace rigid inheritance with a `Protocol`",
        },
        prompt: {
          ar: "أنشئ بروتوكول `Formatter` يتطلّب دالة `format(self, value: str) -> str`، وصنفَين مستقلَّين (`UpperFormatter` و`TrimFormatter`) لا يرثان منه، ودالة `apply_format` تقبل أي كائن يحقّق `Formatter`.",
          en: "Create a `Formatter` protocol requiring `format(self, value: str) -> str`, two independent classes (`UpperFormatter`, `TrimFormatter`) that do not inherit from it, and `apply_format` accepting any `Formatter`.",
        },
        hint: {
          ar: "ضع `...` في جسم دالة البروتوكول، واستخدم الصنفين مباشرةً مع `apply_format`.",
          en: "Use `...` as the body of the protocol method and pass instances of both classes to `apply_format`.",
        },
        solution: {
          language: "python",
          code: `from typing import Protocol


class Formatter(Protocol):
    def format(self, value: str) -> str: ...


class UpperFormatter:
    def format(self, value: str) -> str:
        return value.upper()


class TrimFormatter:
    def format(self, value: str) -> str:
        return value.strip()


def apply_format(formatter: Formatter, text: str) -> str:
    return formatter.format(text)


print(apply_format(UpperFormatter(), "hello"))
print(apply_format(TrimFormatter(), "  python  "))`,
          explanation: {
            ar: "يسمح `Protocol` بفصل الواجهة عن شجرة الوراثة فيعمل مع أي صنف يحقّق التوقيع المطلوب.",
            en: "`Protocol` decouples the interface from inheritance hierarchies so any conforming class works seamlessly.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `X | Y` والأنواع المدمجة `list[str]` و`dict[str, int]` بدل `Union` و`List` و`Dict` القديمة.",
      "`Literal` يضيّق القيم الحرفية المسموحة و`TypedDict` يصف مخطّط القواميس ذات المفاتيح الثابتة.",
      "قدّمت Python 3.12 (PEP 695) تعليمة `type` الكسولة وصيغة `def first[T](items: list[T]) -> T` الأنظف.",
      "`Protocol` يوفّر تنميطًا بنيويًا (Structural Subtyping)، لكن تذكّر أن CPython لا يفرض التلميحات وقت التشغيل.",
    ],
    takeawaysEn: [
      "Use `X | Y` and built-in generics (`list[str]`, `dict[str, int]`) instead of legacy `typing` aliases.",
      "`Literal` constrains allowed constant values and `TypedDict` types fixed-key dictionary schemas.",
      "Python 3.12 (PEP 695) introduces lazy `type` aliases and inline `def first[T](items: list[T]) -> T` generics.",
      "`Protocol` enables structural subtyping, and static checkers (`mypy`/`pyright`) complement — never replace — runtime validation.",
    ],
    glossary: [
      {
        term: "PEP 695",
        definition: {
          ar: "اقتراح تحسين في Python 3.12 أضاف تعليمة `type` وصيغة معاملات النوع `[T]` مباشرةً على الدوال والأصناف.",
          en: "Python 3.12 specification introducing the `type` alias statement and inline `[T]` generic syntax.",
        },
      },
      {
        term: "Protocol",
        definition: {
          ar: "آلية في `typing` للتنميط البنيوي تتحقّق من توفر الدوال والسمات المطلوبة دون فرض وراثة صريحة.",
          en: "A `typing` construct for structural subtyping based on required methods/attributes rather than inheritance.",
        },
      },
      {
        term: "Static Type Checker",
        definition: {
          ar: "أداة مثل `mypy` أو `pyright` تحلّل الشيفرة وتلميحات الأنواع قبل التشغيل لاكتشاف تعارضات الأنواع مبكرًا.",
          en: "A tool like `mypy` or `pyright` that verifies type annotations ahead of execution without running the code.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Modern Python 3.12 typing showcase."""

from typing import Literal, NotRequired, Protocol, TypedDict

type Score = int | float


class StudentRecord(TypedDict):
    name: str
    role: Literal["student", "mentor"]
    scores: list[Score]
    note: NotRequired[str]


class Scorer(Protocol):
    def average(self, scores: list[Score]) -> float: ...


class SimpleScorer:
    def average(self, scores: list[Score]) -> float:
        return sum(scores) / len(scores) if scores else 0.0


def first[T](items: list[T]) -> T:
    """Return the first element while preserving its static type T."""
    if not items:
        raise ValueError("items cannot be empty")
    return items[0]


def report(scorer: Scorer, students: list[StudentRecord]) -> str:
    lead = first(students)
    avg = scorer.average(lead["scores"])
    return f"{lead['name']} ({lead['role']}): avg={avg:.1f}"


def main() -> None:
    cohort: list[StudentRecord] = [
        {"name": "Nadia", "role": "student", "scores": [90, 95.5, 92]},
        {"name": "Karim", "role": "mentor", "scores": [98, 99]},
    ]
    print(report(SimpleScorer(), cohort))


if __name__ == "__main__":
    main()`,
    quiz: [
      {
        questionAr:
          "أي خيار يصف تعليمة `type` الجديدة في Python 3.12 (PEP 695) بدقة؟",
        questionEn:
          "Which statement accurately describes the PEP 695 `type` statement in Python 3.12?",
        optionsAr: [
          "تعريف اسم مستعار للنوع يُقيَّم كسولًا ويدعم المراجع الذاتية دون علامات اقتباس",
          "فرض فحص صارم للأنواع وقت التشغيل ورفع `TypeError` عند أي مخالفة",
          "بديل عن الدالة المدمجة `type(obj)` لمعرفة نوع كائن حي",
          "تعريف ثابت نصي غير قابل للتعديل في قاعدة البيانات",
        ],
        optionsEn: [
          "Declares a lazily evaluated type alias that supports recursive references without quoting",
          "Enforces strict runtime type checking and raises `TypeError` on mismatches",
          "Replaces the built-in `type(obj)` inspection function",
          "Creates an immutable runtime database constant",
        ],
        answer: 0,
        explanationAr:
          "تعليمة `type Alias = ...` في Python 3.12 تُنشئ اسمًا مستعارًا للنوع يُقيَّم بشكل كسول، مما يسمح بكتابة أنواع تكرارية مثل `JSONValue` مباشرةً.",
        explanationEn:
          "PEP 695 `type Alias = ...` creates a lazily evaluated type alias, enabling forward and recursive type references without string quotes.",
      },
      {
        questionAr:
          "ما الميزة الأساسية لاستخدام `Protocol` مقارنةً بالوراثة التقليدية؟",
        questionEn:
          "What is the main advantage of using `Protocol` over traditional inheritance?",
        optionsAr: [
          "يزيد سرعة تنفيذ حلقات `for` بمرتَين",
          "يمكّن التنميط البنيوي بحيث يتوافق أي صنف ينفّذ الدوال المطلوبة دون أن يرث من البروتوكول",
          "يمنع إنشاء أي مثيلات من الأصناف في وقت التشغيل",
          "يحوّل القواميس تلقائيًا إلى `dataclass`",
        ],
        optionsEn: [
          "Makes `for` loops twice as fast at runtime",
          "Enables structural subtyping so any class implementing the required methods conforms without inheriting",
          "Prevents classes from being instantiated at runtime",
          "Automatically converts dictionaries into dataclasses",
        ],
        answer: 1,
        explanationAr:
          "`Protocol` يطبّق التنميط البنيوي (Static Duck Typing)، مما يسمح بفصل الواجهات عن شجرة الوراثة.",
        explanationEn:
          "`Protocol` provides static duck typing (structural subtyping), decoupling interfaces from explicit inheritance hierarchies.",
      },
      {
        questionAr:
          'لماذا لا يرفع السطر `count: int = "abc"` خطأً عند تشغيله في CPython؟',
        questionEn:
          'Why does `count: int = "abc"` not raise an error when executed in CPython?',
        optionsAr: [
          'لأن Python تحوّل `"abc"` إلى عدد صحيح تلقائيًا',
          "لأن الأعداد الصحيحة والنصوص النوع نفسه في Python",
          "لأن تلميحات الأنواع لا تُفرَض تلقائيًا وقت التشغيل بل تُستخدم للأدوات الساكنة مثل `mypy` و`pyright`",
          "لأن المتغير `count` كلمة محجوزة",
        ],
        optionsEn: [
          'Python automatically converts `"abc"` to an integer',
          "Integers and strings share the same runtime type in Python",
          "Type hints are not enforced at runtime; they are analyzed by static tools like `mypy` and `pyright`",
          "`count` is a reserved keyword",
        ],
        answer: 2,
        explanationAr:
          "تُخزَّن التلميحات كبيانات وصفية للمحرّرات ومدقّقات الأنواع الساكنة فقط، ولا يرفضها CPython وقت التشغيل.",
        explanationEn:
          "CPython stores annotations as metadata for editors and static checkers and does not enforce them at runtime.",
      },
      {
        questionAr:
          "أي صيغة هي الأنسب في Python 3.12 لتمرير قائمة نصوص أو `None` وإرجاع قيمة واحدة فقط من نوع عنصر؟",
        questionEn:
          "Which Python 3.12 signature best accepts a list of strings or `None` and declares a generic `first` function?",
        optionsAr: [
          "`def first(items: Optional[List[str]]) -> str` مع استيراد إلزامي لـ `TypeVar`",
          "`def first(items: list | None)` بدون أي معاملات نوعية",
          "`def first(items: Any) -> Any` لتفادي الأخطاء",
          "`def first[T](items: list[T]) -> T` للعامة و`list[str] | None` لاتحاد القائمة مع `None`",
        ],
        optionsEn: [
          "`def first(items: Optional[List[str]]) -> str` with mandatory `TypeVar`",
          "`def first(items: list | None)` with no type parameters",
          "`def first(items: Any) -> Any` to avoid checker errors",
          "`def first[T](items: list[T]) -> T` for generics and `list[str] | None` for optional lists",
        ],
        answer: 3,
        explanationAr:
          "صيغتا `list[str] | None` و`def first[T](items: list[T]) -> T` هما المعيار الحديث والمدمج في Python 3.12.",
        explanationEn:
          "`list[str] | None` and PEP 695's `def first[T](items: list[T]) -> T` are the modern, concise Python 3.12 standard.",
      },
    ],
  },
  {
    slug: "python-testing-pytest",
    titleAr:
      "اختبار شيفرة Python بـ `pytest`: نمط AAA، التجهيزات (Fixtures)، `parametrize`، `pytest.raises`، المحاكاة (Mocking)، والتغطية",
    titleEn:
      "Testing Python with `pytest`: AAA pattern, fixtures, `parametrize`, `pytest.raises`, mocking, and coverage hygiene",
    summaryAr:
      "كيف تفكّر في الاختبارات الآلية كشبكة أمان هندسية، وتكتب اختبارات واضحة وفق نمط Arrange–Act–Assert (AAA)، وتُدير بيانات التجهيز والتنظيف عبر `pytest` fixtures و`yield`، وتختبر عدة حالات بـ `@pytest.mark.parametrize`، وتتحقّق من الاستثناءات بـ `pytest.raises`، وتعزل الاعتماديات الخارجية عبر `unittest.mock.patch` و`monkeypatch`، وتقيس التغطية بوعي داخل خطوط CI.",
    summaryEn:
      "How to build reliable automated tests as an engineering safety net: structuring tests with Arrange–Act–Assert (AAA), managing setup and teardown with `pytest` fixtures and `yield`, covering edge cases with `@pytest.mark.parametrize`, verifying exceptions with `pytest.raises`, isolating external dependencies via `unittest.mock.patch` and `monkeypatch`, and keeping coverage and CI fast and deterministic.",
    duration: "85 دقيقة",
    source: "https://docs.pytest.org/en/stable/",
    prerequisitesAr: [
      "إتقان الدوال والاستثناءات و`with` context managers في Python.",
      "القدرة على تشغيل أوامر الطرفية وتثبيت الحزم داخل بيئة افتراضية (`venv`).",
    ],
    prerequisitesEn: [
      "Comfort with Python functions, exceptions, and `with` context managers.",
      "Ability to run terminal commands and install packages inside a virtual environment.",
    ],
    objectivesAr: [
      "تنظيم اختبارات الوحدات وفق نمط Arrange–Act–Assert مع التركيز على سلوك قابل للتكرار ومستقل.",
      "إنشاء `pytest` fixtures قابلة لإعادة الاستخدام مع تنظيف آمن عبر `yield` وتطبيق `@pytest.mark.parametrize`.",
      "التحقّق من رفع الاستثناءات المتوقّعة ورسائلها عبر `pytest.raises` ومحاكاة الاعتماديات باستخدام `monkeypatch` و`unittest.mock.patch`.",
      "قياس تغطية الاختبارات (`coverage` / `pytest-cov`) وضبط ممارسات CI للحفاظ على اختبارات سريعة وموثوقة.",
    ],
    objectivesEn: [
      "Structure clear, independent unit tests using the Arrange–Act–Assert (AAA) pattern.",
      "Reuse setup and teardown cleanly with `pytest` fixtures (`yield`) and eliminate duplication with `@pytest.mark.parametrize`.",
      "Assert raised exceptions with `pytest.raises` and isolate side effects using `monkeypatch` and `unittest.mock.patch`.",
      "Track test coverage meaningfully and apply CI hygiene rules to keep suites fast and deterministic.",
    ],
    explanationAr: [
      "الاختبار شبكة أمان هندسية لا طقس شكلي: نمط AAA يرتب كل اختبار ترتيبًا وتنفيذًا وتأكيدًا، والتجهيزات Fixtures تدير بيانات الإعداد والتنظيف بـ`yield`، و`parametrize` يختبر حالات كثيرة بلا نسخ، و`pytest.raises` يتحقق من الاستثناءات المتوقعة.",
      "المحاكاة Mocking تعزل الاعتماديات الخارجية كالشبكة والزمن، والتغطية تقيس ما لم يُختبر لا جودة ما اختُبر. اختبر السلوك المعلن والحدود والحالات التالفة، لا تفاصيل التنفيذ الداخلية التي ستتغير.",
    ],
    explanationEn: [
      "Testing is an engineering safety net, not a ritual: the AAA pattern arranges, acts, and asserts; fixtures manage setup and teardown data with `yield`; `parametrize` tests many cases without copying; and `pytest.raises` verifies expected exceptions.",
      "Mocking isolates external dependencies like network and time, and coverage measures what was not tested, not the quality of what was. Test declared behavior, boundaries, and malformed cases, not internal implementation details that will change.",
    ],
    sections: [
      {
        title: {
          ar: "عقلية الاختبار ونمط Arrange–Act–Assert (AAA)",
          en: "The testing mindset and the Arrange–Act–Assert (AAA) pattern",
        },
        paragraphs: {
          ar: [
            "الغرض الحقيقي من الاختبارات الآلية ليس إثبات غياب كل خطأ ممكن، بل بناء **شبكة أمان سريعة وحتمية (Deterministic)** تسمح لك بإعادة هيكلة الشيفرة وإضافة ميزات بثقة. الاختبار الجيد يختبر **سلوكًا واحدًا محددًا**، لا يعتمد على ترتيب تشغيل الاختبارات الأخرى، ولا يتصل بشبكة حقيقية أو يعتمد على الساعة الفعلية إلا عند الحاجة الصريحة.",
            "أوضح طريقة لتنظيم أي اختبار هي نمط **AAA**: أوّلًا **Arrange** (تهيئة البيانات والاعتماديات)، ثانيًا **Act** (استدعاء السلوك المراد اختباره مرة واحدة)، ثالثًا **Assert** (التحقّق من النتيجة المتوقّعة بعبارة `assert` بسيطة في `pytest`). تفصل الأسطر الفارغة بين المراحل الثلاث ليسهل قراءة الاختبار كقصة قصيرة.",
          ],
          en: [
            "Automated tests do not prove software is bug-free; they give you a **fast, deterministic safety net** so you can refactor and ship with confidence. A strong unit test verifies **one behavior**, stays independent of execution order, and avoids real network calls, filesystems, or wall-clock drift.",
            "The clearest way to structure a test is **AAA**: **Arrange** inputs and dependencies, **Act** by invoking the behavior under test once, and **Assert** the expected outcome using plain `assert` statements (which `pytest` rewrites for rich failure diffs). Separating the three phases with blank lines makes each test effortless to scan.",
          ],
        },
        code: {
          language: "python",
          snippet: `def calculate_discount(price: float, percent: float) -> float:
    if not 0 <= percent <= 100:
        raise ValueError("discount percent must be between 0 and 100")
    return round(price * (1 - percent / 100), 2)


def test_calculate_discount_applies_percentage() -> None:
    # Arrange
    base_price = 200.0
    discount_percent = 15.0

    # Act
    final_price = calculate_discount(base_price, discount_percent)

    # Assert
    assert final_price == 170.0`,
          expectedOutput: "$ pytest -q\n.                                                                        [100%]\n1 passed in 0.01s",
          explanation: {
            ar: "يكتشف `pytest` تلقائيًا كل ملف يبدأ بـ `test_` وكل دالة تبدأ بـ `test_`، ويعرض تفاصيل مقارنة دقيقة عند فشل `assert`.",
            en: "`pytest` automatically discovers `test_*.py` files and `test_*` functions, rewriting plain `assert` statements to produce detailed failure diffs.",
          },
        },
      },
      {
        title: {
          ar: "التجهيزات (`@pytest.fixture`) والاختبار المعلمي (`@pytest.mark.parametrize`)",
          en: "Reusable setup with fixtures and edge cases with `@pytest.mark.parametrize`",
        },
        paragraphs: {
          ar: [
            "عندما تحتاج عدة اختبارات إلى بيانات مهيّأة متشابهة أو مورد مؤقت مثل اتصال قاعدة بيانات أو مجلد ملفات، تمنع **`@pytest.fixture`** تكرار شيفرة التجهيز. تُحقَن الـ fixture تلقائيًا عبر مطابقة اسم معامل دالة الاختبار. وعند استخدام **`yield`** داخلها، يُنفَّذ ما قبل `yield` قبل الاختبار، وما بعده يُنفَّذ كمرحلة **تنظيف (Teardown)** حتى لو فشل الاختبار. كما توفّر `pytest` تجهيزات مدمجة قوية مثل `tmp_path` و`capsys`.",
            "أما عند التحقّق من نفس المنطق عبر مدخلات وحدود متعددة (صفر، سالب، فارغ، قيمة طبيعية)، فلا تنسخ دالة الاختبار خمس مرات. استخدم **`@pytest.mark.parametrize`** لتوليد حالة اختبار مستقلة لكل صف بيانات، مما يُبقي التقرير واضحًا ويحدّد أي حالة فشلت بالضبط.",
          ],
          en: [
            "When multiple tests need the same prepared state or a temporary resource, **`@pytest.fixture`** removes duplication. Fixtures are injected by matching the test parameter name. Using **`yield`** turns a fixture into a setup/teardown wrapper: code after `yield` runs even if the test fails. `pytest` also ships essential built-in fixtures such as `tmp_path` and `capsys`.",
            "When testing the same behavior across multiple inputs and boundary cases, avoid copy-pasting tests. **`@pytest.mark.parametrize`** runs the test function once per row, reporting each case independently so you immediately see which edge case failed.",
          ],
        },
        code: {
          language: "python",
          snippet: `import pytest


@pytest.fixture
def sample_cart() -> list[dict[str, float]]:
    items = [{"price": 10.0, "qty": 2}, {"price": 5.0, "qty": 1}]
    yield items
    items.clear()  # Teardown runs after the test completes


@pytest.mark.parametrize(
    ("raw", "expected"),
    [
        ("  Hello ", "hello"),
        ("PYTHON", "python"),
        ("", ""),
    ],
)
def test_normalize_tag(raw: str, expected: str) -> None:
    assert raw.strip().lower() == expected


def test_cart_total_uses_fixture(sample_cart: list[dict[str, float]]) -> None:
    total = sum(item["price"] * item["qty"] for item in sample_cart)
    assert total == 25.0`,
          expectedOutput: "$ pytest -q\n....                                                                     [100%]\n4 passed in 0.02s\n(3 حالات parametrize + اختبار السلة: المجموع 25.0)",
          explanation: {
            ar: "كل صف في `parametrize` يُنفَّذ كحالة اختبار منفصلة، ويعمل التنظيف بعد `yield` تلقائيًا بعد انتهاء `test_cart_total_uses_fixture`.",
            en: "Each row in `parametrize` runs as an isolated test case, and teardown code after `yield` always runs once the test finishes.",
          },
        },
      },
      {
        title: {
          ar: "اختبار الاستثناءات بـ `pytest.raises` والمحاكاة بـ `monkeypatch` و`unittest.mock.patch`",
          en: "Asserting exceptions (`pytest.raises`) and mocking (`monkeypatch` / `unittest.mock.patch`)",
        },
        paragraphs: {
          ar: [
            "معالجة الأخطاء جزء أساسي من عقد أي دالة، لذا يجب اختبار الحالات الفاشلة لا السعيدة فقط. يتيح مدير السياق **`with pytest.raises(ValueError, match=...):`** التأكّد من رفع نوع الاستثناء الصحيح ومطابقة جزء من رسالته دون إيقاف الاختبار.",
            "لعزل الاختبار عن الخدمات الخارجية (مثل HTTP APIs أو متغيرات البيئة أو الساعة)، توفّر Python أداة **`unittest.mock.patch`** في المكتبة القياسية وتوفّر `pytest` تجهيز **`monkeypatch`**. القاعدة الذهبية للمحاكاة: **عدّل الاسم في المكان الذي يُستخدَم فيه (where it is looked up)** لا في المكان الذي عُرِّف فيه أصلًا، حتى ينعكس الاستبدال على الدالة المختبَرة فعليًا.",
          ],
          en: [
            "Error handling is part of your function's contract, so test failure paths just as deliberately as happy paths. The **`with pytest.raises(ValueError, match=...):`** context manager verifies both the exception type and message pattern cleanly.",
            "To isolate unit tests from HTTP calls, environment variables, or the system clock, use `pytest`'s built-in **`monkeypatch`** fixture or standard-library **`unittest.mock.patch`**. Golden rule of patching: **patch where the symbol is looked up** (the module under test), not where it was originally defined.",
          ],
        },
        code: {
          language: "python",
          snippet: `import os
from unittest.mock import patch

import pytest


def fetch_api_url() -> str:
    url = os.environ.get("API_BASE_URL")
    if not url:
        raise RuntimeError("API_BASE_URL is not configured")
    return url


def send_alert(sender: object, msg: str) -> str:
    return f"sent:{msg}"


def test_fetch_api_url_raises_when_missing(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("API_BASE_URL", raising=False)
    with pytest.raises(RuntimeError, match="API_BASE_URL"):
        fetch_api_url()


def test_fetch_api_url_reads_env(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("API_BASE_URL", "https://api.example.test")
    assert fetch_api_url() == "https://api.example.test"


def test_patch_example() -> None:
    with patch("__main__.send_alert", return_value="mocked") as mock_send:
        assert send_alert(None, "ping") == "mocked"
        mock_send.assert_called_once_with(None, "ping")`,
          expectedOutput: "$ pytest -q\n...                                                                      [100%]\n3 passed in 0.03s",
          explanation: {
            ar: "`monkeypatch` يعيد متغيرات البيئة تلقائيًا بعد انتهاء الاختبار، و`patch` يحاكي الدالة داخل الكتلة فقط مع إمكانية التحقّق من طريقة الاستدعاء عبر `assert_called_once_with`.",
            en: "`monkeypatch` restores environment variables automatically after the test, while `patch` swaps the target only inside the `with` block and records call arguments.",
          },
        },
      },
      {
        title: {
          ar: "تغطية الاختبارات (`coverage`) ونظافة خطوط CI",
          en: "Coverage metrics and CI hygiene",
        },
        paragraphs: {
          ar: [
            "تخبرك أدوات التغطية مثل `coverage.py` (أو الإضافة `pytest-cov`) أي أسطر وفروع من الشيفرة لم تنفّذها الاختبارات إطلاقًا. استخدمها **لاكتشاف المناطق العمياء** في المنطق الحرج (خاصةً معالجة الأخطاء والتحقق الأمني)، لا كرقم شكلي تسعى لرفعه إلى 100% باختبارات ضعيفة بلا تأكيدات حقيقية.",
            "في خطوط التكامل المستمر (**CI**)، شغّل الاختبارات بسرعة وبشكل حتمي: اجعل الاختبارات السريعة المعزولة (`unit`) تعمل في كل Pull Request، وفعّل فحص الفروع (`--cov-branch`)، واضبط `pytest -q` أو `--strict-markers` لمنع الأخطاء الإملائية في الوسوم مثل `@pytest.mark.slow`.",
          ],
          en: [
            "Coverage tools (`coverage.py` / `pytest-cov`) show which lines and branches were never executed during tests. Use coverage to **spot blind spots** in critical logic (especially error paths and validation), never as a vanity metric chased to 100% with assertion-free tests.",
            "For healthy **CI**, keep unit tests fast, isolated, and deterministic on every pull request. Enable branch coverage (`--cov-branch`), use `--strict-markers` to catch typos in custom marks like `@pytest.mark.slow`, and separate slow integration tests so developers get feedback in seconds.",
          ],
        },
        table: {
          title: {
            ar: "اختيار أداة المحاكاة المناسبة في `pytest`",
            en: "Choosing the right isolation tool in `pytest`",
          },
          headers: {
            ar: ["السيناريو", "الأداة المفضّلة", "السبب"],
            en: ["Scenario", "Preferred tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "متغيرات البيئة أو سمات بسيطة",
                "`monkeypatch`",
                "مدمج في `pytest` ويعيد الحالة تلقائيًا بأقل شيفرة",
              ],
              cellsEn: [
                "Env vars or simple attributes",
                "`monkeypatch`",
                "Built into `pytest` with automatic teardown",
              ],
            },
            {
              cellsAr: [
                "التحقّق من استدعاء دالة ووسائطها",
                "`unittest.mock.patch` / `Mock`",
                "يوفّر `assert_called_once_with` وسجل استدعاءات كامل",
              ],
              cellsEn: [
                "Verifying call count and arguments",
                "`unittest.mock.patch` / `Mock`",
                "Provides `assert_called_once_with` and call history",
              ],
            },
            {
              cellsAr: [
                "القراءة والكتابة على الملفات",
                "fixture `tmp_path`",
                "مجلد مؤقت معزول لكل اختبار يُنظَّف تلقائيًا",
              ],
              cellsEn: [
                "Filesystem read/write tests",
                "`tmp_path` fixture",
                "Isolated temporary directory cleaned up automatically",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: لا تختبر تفاصيل التنفيذ الداخلية",
            en: "Tip: test observable behavior, not private internals",
          },
          body: {
            ar: "إذا انكسرت اختباراتك عند إعادة تسمية دالة داخلية رغم أن النتيجة النهائية لم تتغيّر، فاختبارك مقترن بشدة بالتنفيذ. اختبر المدخلات والمخرجات والعقود العامة للدالة.",
            en: "If renaming a private helper breaks ten tests while public behavior stays identical, your tests are over-coupled. Assert observable inputs, outputs, and public contracts.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل الرمز في المكان الخطأ عند استخدام `patch`",
          en: "Patching where a function is defined instead of where it is imported",
        },
        body: {
          ar: 'إذا نفّذ الملف `service.py` العبارة `from client import fetch`، فإن `patch("client.fetch")` لن يغيّر المرجع الذي يراه `service.py`. الصواب هو `patch("service.fetch")`.',
          en: 'If `service.py` does `from client import fetch`, then `patch("client.fetch")` leaves `service.py`\'s local binding untouched. Patch `"service.fetch"` instead.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ترك حالة مشتركة قابلة للتغيير بين الاختبارات",
          en: "Leaking mutable shared state across tests",
        },
        body: {
          ar: 'استخدام قائمة أو قاموس عام على مستوى الوحدة داخل fixture بنطاق `scope="module"` يجعل الاختبار الأول يلوّث بيانات الثاني. أبقِ الـ fixtures على نطاق `function` الافتراضي ما لم تكن القراءة فقط.',
          en: 'Sharing a mutable fixture with `scope="module"` lets one test mutate state seen by another. Stick to the default `function` scope for mutable data.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختبار دالة `divide` مع `parametrize` و`pytest.raises`",
          en: "Exercise 1: Test `divide` with `parametrize` and `pytest.raises`",
        },
        prompt: {
          ar: "اكتب دالة `divide(a: float, b: float) -> float` ترفع `ZeroDivisionError` عند `b == 0`، ثم اكتب اختبارًا معلميًا يغطي 3 حالات صالحة واختبارًا يتحقق من رفع `ZeroDivisionError`.",
          en: "Write `divide(a: float, b: float) -> float` raising `ZeroDivisionError` when `b == 0`, then write a parametrized test covering 3 valid cases and a separate test asserting `ZeroDivisionError`.",
        },
        hint: {
          ar: 'استخدم `@pytest.mark.parametrize(("a", "b", "expected"), [...])` و`with pytest.raises(ZeroDivisionError):`.',
          en: 'Use `@pytest.mark.parametrize(("a", "b", "expected"), [...])` and `with pytest.raises(ZeroDivisionError):`.',
        },
        solution: {
          language: "python",
          code: `import pytest


def divide(a: float, b: float) -> float:
    if b == 0:
        raise ZeroDivisionError("cannot divide by zero")
    return a / b


@pytest.mark.parametrize(
    ("a", "b", "expected"),
    [
        (10, 2, 5.0),
        (-9, 3, -3.0),
        (0, 5, 0.0),
    ],
)
def test_divide_valid(a: float, b: float, expected: float) -> None:
    assert divide(a, b) == expected


def test_divide_by_zero_raises() -> None:
    with pytest.raises(ZeroDivisionError, match="zero"):
        divide(10, 0)`,
          explanation: {
            ar: "يفصل الاختبار بين الحالات الصحيحة المتعدّدة وحالة الخطأ لضمان وضوح تشخيص أي إخفاق.",
            en: "Separating valid parametrized cases from the error case keeps failure reports crystal clear.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: اختبار القراءة من متغير بيئة بـ `monkeypatch`",
          en: "Exercise 2: Test reading an env var using `monkeypatch`",
        },
        prompt: {
          ar: 'اكتب دالة `is_debug_enabled() -> bool` تعيد `True` فقط عندما يساوي متغير البيئة `APP_DEBUG` القيمة `"1"`، ثم اختبر الحالتَين (`"1"` وغير معرّف) باستخدام `monkeypatch`.',
          en: 'Write `is_debug_enabled() -> bool` returning `True` only when env var `APP_DEBUG` equals `"1"`, then test both `"1"` and unset states with `monkeypatch`.',
        },
        hint: {
          ar: "استخدم `monkeypatch.setenv` و`monkeypatch.delenv(..., raising=False)`.",
          en: "Use `monkeypatch.setenv` and `monkeypatch.delenv(..., raising=False)`.",
        },
        solution: {
          language: "python",
          code: `import os

import pytest


def is_debug_enabled() -> bool:
    return os.environ.get("APP_DEBUG") == "1"


def test_debug_enabled(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_DEBUG", "1")
    assert is_debug_enabled() is True


def test_debug_disabled_when_unset(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.delenv("APP_DEBUG", raising=False)
    assert is_debug_enabled() is False`,
          explanation: {
            ar: "يعيد `monkeypatch` قيمة `APP_DEBUG` إلى ما كانت عليه قبل الاختبار تلقائيًا حتى لا تتأثر بقية الاختبارات.",
            en: "`monkeypatch` automatically restores `APP_DEBUG` after each test so tests never leak state.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نظّم الاختبارات وفق نمط Arrange–Act–Assert (AAA) وأبقها مستقلة وحتمية.",
      "استخدم `@pytest.fixture` مع `yield` للتنظيف الآمن و`@pytest.mark.parametrize` لتغطية الحالات الحدية دون تكرار.",
      "تحقّق من الاستثناءات عبر `pytest.raises` واعزل الاعتماديات الخارجية بـ `monkeypatch` أو `unittest.mock.patch`.",
      "استخدم تقارير التغطية (`--cov-branch`) لاكتشاف الفجوات الحرجة وليس كمقياس شكلي للوصول إلى 100%.",
    ],
    takeawaysEn: [
      "Structure tests with Arrange–Act–Assert (AAA) and keep them independent and deterministic.",
      "Use `@pytest.fixture` with `yield` for teardown and `@pytest.mark.parametrize` to cover edge cases without duplication.",
      "Assert errors with `pytest.raises` and isolate external side effects with `monkeypatch` or `unittest.mock.patch`.",
      "Use branch coverage to expose untested critical logic, not as a vanity target.",
    ],
    glossary: [
      {
        term: "AAA (Arrange–Act–Assert)",
        definition: {
          ar: "نمط هيكلة الاختبار إلى ثلاث مراحل واضحة: تهيئة المدخلات، تنفيذ السلوك، ثم التحقق من النتيجة.",
          en: "A test layout dividing each test into setup (Arrange), execution (Act), and verification (Assert).",
        },
      },
      {
        term: "Fixture",
        definition: {
          ar: "دالة في `pytest` توفّر بيانات أو موارد جاهزة وتُحقَن بالاسم في الاختبارات، مع دعم التنظيف عبر `yield`.",
          en: "A `pytest` helper function that supplies reusable setup state and optional `yield`-based teardown to tests.",
        },
      },
      {
        term: "Monkeypatching",
        definition: {
          ar: "استبدال مؤقت لدالة أو سمة أو متغير بيئة أثناء اختبار واحد فقط ثم إعادته تلقائيًا لحالته الأصلية.",
          en: "Temporarily replacing a function, attribute, or environment variable for the duration of a single test.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Self-contained pytest unit test module example."""

import os

import pytest


def calculate_total(prices: list[float], tax_rate: float = 0.0) -> float:
    """Return total with tax, rejecting negative prices or tax rates."""
    if tax_rate < 0 or any(p < 0 for p in prices):
        raise ValueError("prices and tax_rate must be non-negative")
    return round(sum(prices) * (1 + tax_rate), 2)


def get_currency() -> str:
    return os.environ.get("APP_CURRENCY", "USD")


@pytest.fixture
def sample_prices() -> list[float]:
    return [10.0, 20.0, 5.0]


@pytest.mark.parametrize(
    ("prices", "tax_rate", "expected"),
    [
        ([100.0], 0.15, 115.0),
        ([], 0.15, 0.0),
        ([10.0, 15.0], 0.0, 25.0),
    ],
)
def test_calculate_total_cases(
    prices: list[float], tax_rate: float, expected: float
) -> None:
    assert calculate_total(prices, tax_rate) == expected


def test_calculate_total_with_fixture(sample_prices: list[float]) -> None:
    assert calculate_total(sample_prices, tax_rate=0.1) == 38.5


def test_calculate_total_rejects_negative() -> None:
    with pytest.raises(ValueError, match="non-negative"):
        calculate_total([-1.0])


def test_get_currency_env(monkeypatch: pytest.MonkeyPatch) -> None:
    monkeypatch.setenv("APP_CURRENCY", "EUR")
    assert get_currency() == "EUR"`,
    quiz: [
      {
        questionAr:
          "ما الترتيب الصحيح لمراحل نمط AAA في كتابة اختبارات الوحدات؟",
        questionEn:
          "What is the correct order of phases in the AAA testing pattern?",
        optionsAr: [
          "Assert ثم Act ثم Arrange",
          "Arrange ثم Act ثم Assert",
          "Act ثم Assert ثم Arrange",
          "Arrange ثم Assert ثم Act",
        ],
        optionsEn: [
          "Assert, Act, Arrange",
          "Arrange, Act, Assert",
          "Act, Assert, Arrange",
          "Arrange, Assert, Act",
        ],
        answer: 1,
        explanationAr:
          "في نمط AAA تهيّئ البيانات والاعتماديات أوّلًا (Arrange)، ثم تنفّذ السلوك (Act)، وأخيرًا تتحقّق من النتيجة (Assert).",
        explanationEn:
          "AAA prepares inputs first (Arrange), invokes the unit under test (Act), and verifies the outcome (Assert).",
      },
      {
        questionAr:
          "إذا استورد ملف `app.py` الدالة بالعبارة `from api import fetch_user`، فأين يجب استخدام `patch()`؟",
        questionEn:
          "If `app.py` runs `from api import fetch_user`, which target should you pass to `unittest.mock.patch()`?",
        optionsAr: [
          "`api.fetch_user` دائمًا",
          "`builtins.fetch_user`",
          "`app.fetch_user` لأن التعديل يتم في مكان الاستخدام",
          "لا يمكن محاكاة دوال مستوردة بـ `from ... import ...`",
        ],
        optionsEn: [
          "Always `api.fetch_user`",
          "`builtins.fetch_user`",
          "`app.fetch_user` — patch where the symbol is looked up",
          "Functions imported with `from ... import ...` cannot be mocked",
        ],
        answer: 2,
        explanationAr:
          "يجب استهداف الاسم في الوحدة التي تستدعيه (`app.fetch_user`) لأن `from ... import ...` ينشئ مرجعًا محليًا داخل `app`.",
        explanationEn:
          "`from ... import ...` creates a local reference in `app`, so patching `app.fetch_user` ensures the test intercepts the call.",
      },
      {
        questionAr:
          "ماذا يفعل السطر المكتوب بعد كلمة `yield` داخل `@pytest.fixture`؟",
        questionEn:
          "When does code placed after `yield` inside a `@pytest.fixture` execute?",
        optionsAr: [
          "لا يُنفَّذ أبدًا إلا عند نجاح الاختبار",
          "يُنفَّذ قبل بدء الاختبار لتجهيز البيانات",
          "يُنفَّذ فقط عند تمرير الخيار `--teardown`",
          "يُنفَّذ كمرحلة تنظيف (Teardown) بعد انتهاء الاختبار حتى لو فشل",
        ],
        optionsEn: [
          "Only if the test passes",
          "Before the test starts during setup",
          "Only when `--teardown` is passed on the CLI",
          "As teardown after the test completes, even if the test fails",
        ],
        answer: 3,
        explanationAr:
          "تضمن `pytest` تنفيذ شيفرة التنظيف بعد `yield` فور انتهاء الاختبار سواء نجح أو رفع استثناءً.",
        explanationEn:
          "`pytest` guarantees teardown code after `yield` runs after the test ends, regardless of pass or failure.",
      },
      {
        questionAr:
          "أي خيار يعبّر عن الاستخدام الأفضل لمقياس تغطية الاختبارات (Coverage)؟",
        questionEn:
          "Which statement best reflects healthy test coverage hygiene?",
        optionsAr: [
          "استخدامها لاكتشاف الفروع غير المختبَرة في المنطق الحرج وحالات الخطأ",
          "السعي لتحقيق 100% حتى عبر اختبارات لا تحوي أي `assert`",
          "تجاهل تغطية الفروع (`--cov-branch`) لأنها غير مفيدة",
          "إلغاء اختبارات الوحدات ما دامت التغطية فوق 50%",
        ],
        optionsEn: [
          "Using it to uncover untested branches in critical logic and error paths",
          "Chasing 100% even with tests containing no assertions",
          "Ignoring branch coverage because it adds no value",
          "Removing unit tests once coverage passes 50%",
        ],
        answer: 0,
        explanationAr:
          "التغطية أداة تشخيصية لاكتشاف المناطق العمياء في الشيفرة، وليست بديلًا عن جودة التأكيدات (Assertions).",
        explanationEn:
          "Coverage is a diagnostic signal for blind spots, never a substitute for meaningful assertions.",
      },
    ],
  },
  {
    slug: "python-asyncio-concurrency",
    titleAr:
      "التزامن غير المتزامن في Python 3.12 (`asyncio`): GIL، التزامن مقابل التوازي، `TaskGroup`، `asyncio.timeout`، و`Semaphore`",
    titleEn:
      "Modern Python 3.12 `asyncio`: GIL, concurrency vs parallelism, `TaskGroup`, `asyncio.timeout`, and `Semaphore`",
    summaryAr:
      "التمييز الدقيق بين التزامن (Concurrency) والتوازي (Parallelism) ودور **GIL** في CPython، وكيف تختار بين `threading` و`multiprocessing` و`asyncio`، وفهم الكوروتينات (`async def` و`await`)، ومقارنة `asyncio.gather()` مع **`asyncio.TaskGroup`** (Python 3.11+)، وإدارة المهلات الزمنية بـ **`asyncio.timeout`**، وتقييد معدل الطلبات بـ **`asyncio.Semaphore`**، ولماذا يجب ألا تحجب حلقة الأحداث (Event Loop) أبدًا.",
    summaryEn:
      "Understanding the GIL, concurrency vs parallelism, and choosing between `threading`, `multiprocessing`, and `asyncio`; writing coroutines with `async def` and `await`; comparing `asyncio.gather()` with structured concurrency via **`asyncio.TaskGroup`** (Python 3.11+); bounding operations with **`asyncio.timeout`**; rate limiting with **`asyncio.Semaphore`**; and never blocking the event loop.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3.12/library/asyncio.html",
    prerequisitesAr: [
      "إتقان الدوال ومديري السياق (`with`) والاستثناءات في Python.",
      "فهم أساسي للفرق بين العمليات المحدودة بالمعالج (CPU-bound) والمحدودة بالإدخال والإخراج (I/O-bound).",
    ],
    prerequisitesEn: [
      "Comfort with Python functions, context managers (`with`), and exceptions.",
      "Basic distinction between CPU-bound and I/O-bound workloads.",
    ],
    objectivesAr: [
      "تفسير أثر GIL في CPython واختيار النموذج الأنسب (`asyncio` أو `threading` أو `multiprocessing`) حسب طبيعة الحمل.",
      "كتابة الكوروتينات بـ `async def`/`await` وتشغيلها بشكل متزامن ومنظَّم باستخدام `asyncio.TaskGroup` و`asyncio.gather()`.",
      "فرض مهلات زمنية واضحة باستخدام `asyncio.timeout` وتحديد التزامن الأقصى عبر `asyncio.Semaphore`.",
      "تجنّب حجب حلقة الأحداث (Event Loop) ونقل المهام الحاجبة إلى خيط منفصل عبر `asyncio.to_thread()`.",
    ],
    objectivesEn: [
      "Explain CPython's GIL and pick between `asyncio`, `threading`, and `multiprocessing` for a given workload.",
      "Write coroutines with `async def`/`await` and orchestrate them with `asyncio.TaskGroup` vs `asyncio.gather()`.",
      "Apply cancellation-safe deadlines with `asyncio.timeout` and bound concurrency with `asyncio.Semaphore`.",
      "Prevent event-loop starvation by offloading blocking calls with `asyncio.to_thread()`.",
    ],
    explanationAr: [
      "التزامن ليس توازيًا: `asyncio` يبدّل بين مهام تنتظر الإدخال والإخراج على خيط واحد، و`threading` يناسب الانتظار مع مكتبات حاجبة، و`multiprocessing` وحده يتجاوز قفل GIL للحساب الثقيل. اختيار الأداة الخاطئة يجعل الشيفرة أبطأ وأعقد معًا.",
      "الكوروتينات بـ`async def` و`await`، وإدارة المهام بـ`TaskGroup` الذي يلغي الأخوات عند فشل واحدة، والمهلات بـ`asyncio.timeout`، وتحديد التوازي بـ`Semaphore`. لا تحجب حلقة الأحداث أبدًا بعمل متزامن طويل.",
    ],
    explanationEn: [
      "Concurrency is not parallelism: `asyncio` switches between tasks waiting on I/O on one thread, `threading` suits waiting with blocking libraries, and only `multiprocessing` bypasses the GIL for heavy computation. Choosing the wrong tool makes code both slower and more complex.",
      "Coroutines use `async def` and `await`; task management uses `TaskGroup`, which cancels siblings when one fails; timeouts use `asyncio.timeout`; and `Semaphore` bounds parallelism. Never block the event loop with long synchronous work.",
    ],
    sections: [
      {
        title: {
          ar: "GIL والتزامن مقابل التوازي: متى تختار `threading` أو `multiprocessing` أو `asyncio`؟",
          en: "The GIL and concurrency vs parallelism: `threading` vs `multiprocessing` vs `asyncio`",
        },
        paragraphs: {
          ar: [
            "**التزامن (Concurrency)** هو إدارة عدّة مهام متداخلة في الوقت نفسه عبر التبديل بينها أثناء فترات الانتظار، بينما **التوازي (Parallelism)** هو تنفيذ عدّة مهام حسابية في اللحظة نفسها فعليًا على أنوية معالج متعدّدة. في CPython التقليدي، يسمح قفل المفسّر العام (**GIL — Global Interpreter Lock**) لخيط واحد فقط بتنفيذ Python bytecode في كل لحظة، لذا لا تسرّع الخيوط (`threading`) المهام الحسابية الكثيفة (CPU-bound).",
            "بناءً على ذلك: استخدم **`asyncio`** لآلاف مهام I/O المتزامنة (الشبكة وقواعد البيانات) داخل خيط واحد بتبديل تعاوني سريع. واستخدم **`threading`** للمهام I/O البسيطة مع مكتبات متزامنة تحرّر الـ GIL أثناء الانتظار. أما للمهام الحسابية الثقيلة (**CPU-bound**) مثل معالجة الصور أو التشفير، فاستخدم **`multiprocessing`** (أو `ProcessPoolExecutor`) للاستفادة من عدّة أنوية.",
          ],
          en: [
            "**Concurrency** is structuring multiple overlapping tasks so they make progress while others wait; **parallelism** is executing multiple CPU instructions at the exact same instant across multiple cores. In standard CPython, the **Global Interpreter Lock (GIL)** allows only one thread to execute Python bytecode at a time, so threads do not speed up pure Python CPU-bound loops.",
            "Choose by workload: use **`asyncio`** for high-concurrency **I/O-bound** work (APIs, sockets, DB drivers) with minimal memory overhead; use **`threading`** for blocking I/O libraries that release the GIL while waiting; and use **`multiprocessing`** (or `ProcessPoolExecutor`) for **CPU-bound** work that needs multiple CPU cores.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة نماذج التنفيذ في Python 3.12",
            en: "Choosing a concurrency model in Python 3.12",
          },
          headers: {
            ar: ["النموذج", "أنسب نوع عمل", "التأثير مع GIL"],
            en: ["Model", "Best workload", "GIL impact"],
          },
          rows: [
            {
              cellsAr: [
                "`asyncio`",
                "I/O-bound كثيف (آلاف الاتصالات)",
                "خيط واحد بتبديل تعاوني عند `await`",
              ],
              cellsEn: [
                "`asyncio`",
                "High-concurrency I/O (thousands of sockets)",
                "Single thread, cooperative switching at `await`",
              ],
            },
            {
              cellsAr: [
                "`threading`",
                "I/O-bound مع مكتبات حاجبة",
                "تتداخل المهام لأن I/O يحرّر GIL، لا يفيد CPU-bound",
              ],
              cellsEn: [
                "`threading`",
                "I/O-bound with synchronous/blocking libraries",
                "Overlaps I/O waits (GIL released); no speedup for CPU-bound",
              ],
            },
            {
              cellsAr: [
                "`multiprocessing`",
                "CPU-bound (حسابات وتحليل بيانات)",
                "يتجاوز GIL لأن كل عملية تملك مفسّرًا وذاكرة مستقلة",
              ],
              cellsEn: [
                "`multiprocessing`",
                "CPU-bound computation",
                "Bypasses GIL with separate interpreter processes",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الكوروتينات (`async def` و`await`) و`asyncio.TaskGroup` مقابل `asyncio.gather()`",
          en: "Coroutines (`async def` / `await`) and `asyncio.TaskGroup` vs `asyncio.gather()`",
        },
        paragraphs: {
          ar: [
            "الدالة المعرّفة بـ **`async def`** لا تنفّذ جسمها عند استدعائها مباشرةً؛ بل تُعيد كائن **Coroutine**. ولكي تُشغّلها، تستخدم **`await`** داخل كوروتين آخر (أو تبدأ نقطة الدخول بـ `asyncio.run(...)`). تمثّل كلمة `await` النقطة الوحيدة التي يتنازل فيها الكوروتين عن التحكم لحلقة الأحداث حتى تنفّذ مهام أخرى أثناء الانتظار.",
            "لتشغيل عدّة مهام بالتزامن، كانت `asyncio.gather()` هي الأداة الشائعة لكنها قد تترك مهامّ فرعية يتيمة أو تُخفي أخطاء إذا لم تُضبط بعناية. منذ **Python 3.11**، يوفّر **`asyncio.TaskGroup`** نموذج **التزامن المنظَّم (Structured Concurrency)**: عند فشل أي مهمة داخل الكتلة، يلغي بقية المهام تلقائيًا ويرفع **`ExceptionGroup`** عند الخروج من `async with`، مما يجعل إدارة العمر والأخطاء أأمن بكثير.",
          ],
          en: [
            "Calling an **`async def`** function does not execute its body immediately; it returns a **coroutine object**. You suspend and resume it with **`await`** inside another coroutine (started at the top level with `asyncio.run(...)`). Every `await` marks a cooperative yield point where the event loop can run other ready tasks.",
            "Historically, `asyncio.gather()` ran multiple coroutines concurrently, but partial failures required careful cleanup. Since **Python 3.11**, **`asyncio.TaskGroup`** provides **structured concurrency**: if any child task raises an unhandled exception, the group automatically cancels all sibling tasks, waits for them to clean up, and raises an **`ExceptionGroup`** on exit.",
          ],
        },
        code: {
          language: "python",
          snippet: `import asyncio


async def fetch_item(item_id: int, delay: float) -> str:
    await asyncio.sleep(delay)
    return f"item-{item_id}"


async def run_with_task_group() -> list[str]:
    async with asyncio.TaskGroup() as tg:
        tasks = [
            tg.create_task(fetch_item(1, 0.05)),
            tg.create_task(fetch_item(2, 0.02)),
            tg.create_task(fetch_item(3, 0.03)),
        ]
    # All tasks are guaranteed finished once exiting the async with block
    return [t.result() for t in tasks]


async def run_with_gather() -> list[str]:
    return await asyncio.gather(
        fetch_item(1, 0.05),
        fetch_item(2, 0.02),
        fetch_item(3, 0.03),
    )


print(asyncio.run(run_with_task_group()))`,
          explanation: {
            ar: "عند الخروج من كتلة `async with asyncio.TaskGroup()`، يكون مضمونًا أن جميع المهام انتهت بنجاح (وإلا أُلغيَت المهام الأخرى ورُفع `ExceptionGroup`).",
            en: "Exiting `async with asyncio.TaskGroup()` guarantees every task completed — or siblings were cancelled cleanly and errors surfaced via `ExceptionGroup`.",
          },
          expectedOutput: `['item-1', 'item-2', 'item-3']`,
        },
      },
      {
        title: {
          ar: "إدارة المهلات (`asyncio.timeout`) وتقييد المعدّل بـ `asyncio.Semaphore`",
          en: "Deadlines with `asyncio.timeout` and rate limiting with `asyncio.Semaphore`",
        },
        paragraphs: {
          ar: [
            "في الأنظمة الشبكية الحقيقية، الانتظار إلى ما لا نهاية يعطّل الخدمة. يوفّر **Python 3.11+** مدير السياق **`async with asyncio.timeout(seconds):`** لتطبيق مهلة واضحة: إذا لم تنتهِ العمليات داخل الكتلة في الوقت المحدّد، تُلغى تلقائيًا ويُرفع **`TimeoutError`**.",
            "كما أن إطلاق 5000 طلب متزامن على API خارجي قد يسبّب رفض الخدمة أو حظر عنوانك. هنا يعمل **`asyncio.Semaphore(limit)`** كحارس يحدّ عدد الكوروتينات المسموح لها بدخول القسم الحرج في اللحظة نفسها (مثل 5 طلبات متزامنة كحد أقصى).",
          ],
          en: [
            "Production network calls must never hang forever. **Python 3.11+** provides the clean **`async with asyncio.timeout(seconds):`** context manager: if work inside the block exceeds the deadline, it is cancelled and **`TimeoutError`** is raised.",
            "Similarly, firing thousands of concurrent requests at an upstream API can overwhelm it or trigger rate limits. **`asyncio.Semaphore(limit)`** caps how many coroutines may enter a critical section simultaneously (for example, at most 5 in-flight requests).",
          ],
        },
        code: {
          language: "python",
          snippet: `import asyncio


async def bounded_fetch(sem: asyncio.Semaphore, url_id: int) -> str:
    async with sem:
        async with asyncio.timeout(0.2):
            await asyncio.sleep(0.05)
            return f"ok:{url_id}"


async def main() -> list[str]:
    sem = asyncio.Semaphore(2)  # At most 2 concurrent fetches
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(bounded_fetch(sem, i)) for i in range(4)]
    return [t.result() for t in tasks]


print(asyncio.run(main()))`,
          explanation: {
            ar: "يُشغَّل طلبان فقط في اللحظة نفسها بفضل `Semaphore(2)`، ويُفرض سقف زمني 0.2 ثانية لكل طلب عبر `asyncio.timeout(0.2)`.",
            en: "`Semaphore(2)` caps concurrent fetches at 2, while `asyncio.timeout(0.2)` bounds each individual request.",
          },
          expectedOutput: `['ok:0', 'ok:1', 'ok:2', 'ok:3']`,
        },
      },
      {
        title: {
          ar: "القاعدة الذهبية: لا تحجب حلقة الأحداث (Never Block the Event Loop)",
          en: "Golden rule: never block the event loop",
        },
        paragraphs: {
          ar: [
            "لأن جميع مهام `asyncio` تعمل على **خيط واحد**، فإن استدعاء أي عملية متزامنة حاجبة مثل `time.sleep(5)` أو قراءة ملف ضخم أو حساب CPU ثقيل داخل دالة `async def` يجمّد **كل المهام الأخرى** في الحلقة حتى تنتهي تلك العملية.",
            "إذا اضطررت لاستدعاء دالة I/O حاجبة من مكتبة قديمة لا تدعم `async`، انقلها إلى مجموعة خيوط منفصلة باستخدام **`await asyncio.to_thread(blocking_fn, *args)`**. أما للحسابات الثقيلة فاستخدم `loop.run_in_executor(process_pool, cpu_fn, *args)`.",
          ],
          en: [
            "Because `asyncio` schedules all coroutines onto a **single thread**, calling a blocking function such as `time.sleep(5)` or synchronous disk/network I/O inside `async def` freezes the **entire event loop** — stalling every other task.",
            "When you must call a blocking I/O helper from an async coroutine, offload it with **`await asyncio.to_thread(blocking_fn, *args)`**. For CPU-heavy work, offload to a `ProcessPoolExecutor` via `loop.run_in_executor(...)`.",
          ],
        },
        code: {
          language: "python",
          snippet: `import asyncio
import time


def blocking_work(label: str) -> str:
    time.sleep(0.05)  # Legacy synchronous call
    return f"done:{label}"


async def main() -> None:
    # Offload blocking call to a worker thread so the event loop stays responsive
    async with asyncio.TaskGroup() as tg:
        t1 = tg.create_task(asyncio.to_thread(blocking_work, "A"))
        t2 = tg.create_task(asyncio.to_thread(blocking_work, "B"))
    print(t1.result(), t2.result())


asyncio.run(main())`,
          explanation: {
            ar: "`asyncio.to_thread()` يبقي حلقة الأحداث حرة لمعالجة المهام الأخرى أثناء انتظار انتهاء `blocking_work` في خيط عامل.",
            en: "`asyncio.to_thread()` keeps the event loop responsive by executing the blocking function in a worker thread.",
          },
          expectedOutput: `done:A done:B`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "تحذير: ابتلاع `asyncio.CancelledError` يفسد الإلغاء والمهلات",
            en: "Warning: never swallow `asyncio.CancelledError`",
          },
          body: {
            ar: "تستخدم `asyncio.timeout` و`TaskGroup` الاستثناء `CancelledError` لإيقاف المهام بأمان. في Python 3.8+ يرث من `BaseException` لذا لا يلتقطه `except Exception:`، لكن تجنّب كتابة `except:` العارية أو منع إعادة رفعه.",
            en: "`asyncio.timeout` and `TaskGroup` rely on `CancelledError` for cooperative cancellation. It inherits from `BaseException` so `except Exception:` skips it, but avoid bare `except:` blocks that swallow it.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استدعاء `time.sleep()` داخل `async def` بدل `asyncio.sleep()`",
          en: "Calling `time.sleep()` instead of `asyncio.sleep()` inside `async def`",
        },
        body: {
          ar: "`time.sleep()` يجمّد الخيط والحلقة بالكامل فلا تتقدم أي مهمة أخرى. استخدم دائمًا `await asyncio.sleep(...)` داخل الكوروتينات.",
          en: "`time.sleep()` blocks the entire thread and stalls all other coroutines. Always use `await asyncio.sleep(...)` inside async code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `await` عند استدعاء كوروتين",
          en: "Forgetting to `await` a coroutine call",
        },
        body: {
          ar: "استدعاء `fetch_data()` دون `await` أو `create_task()` لا ينفّذ الدالة إطلاقًا، بل ينشئ كائن coroutine مهمَلًا ويطبع تحذير `RuntimeWarning: coroutine was never awaited`.",
          en: "Calling `fetch_data()` without `await` or `create_task()` never runs its body and triggers `RuntimeWarning: coroutine was never awaited`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تشغيل مهام متزامنة بحد أقصى `Semaphore` ومهلة `timeout`",
          en: "Exercise 1: Run bounded concurrent tasks with `Semaphore` and `timeout`",
        },
        prompt: {
          ar: "اكتب كوروتين `process_batch(ids: list[int]) -> list[int]` يعالج كل معرّف بانتظار `asyncio.sleep(0.02)` ويعيد `id * 2`، على ألا يتجاوز عدد المهام المتزامنة 2 عبر `asyncio.Semaphore(2)` وتكون مهلة كل مهمة 0.2 ثانية.",
          en: "Write a coroutine `process_batch(ids: list[int]) -> list[int]` that awaits `asyncio.sleep(0.02)` per id and returns `id * 2`, capping concurrency at 2 with `asyncio.Semaphore(2)` and setting a 0.2s per-task timeout.",
        },
        hint: {
          ar: "ادمج `asyncio.TaskGroup()` مع `async with sem:` و`async with asyncio.timeout(0.2):`.",
          en: "Combine `asyncio.TaskGroup()` with `async with sem:` and `async with asyncio.timeout(0.2):`.",
        },
        solution: {
          language: "python",
          code: `import asyncio


async def process_one(sem: asyncio.Semaphore, item_id: int) -> int:
    async with sem:
        async with asyncio.timeout(0.2):
            await asyncio.sleep(0.02)
            return item_id * 2


async def process_batch(ids: list[int]) -> list[int]:
    sem = asyncio.Semaphore(2)
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(process_one(sem, i)) for i in ids]
    return [t.result() for t in tasks]


print(asyncio.run(process_batch([1, 2, 3, 4])))`,
          explanation: {
            ar: "يحافظ `TaskGroup` على ترتيب النتائج عند قراءة `[t.result() for t in tasks]` بينما يقيّد `Semaphore(2)` التزامن الفعلي.",
            en: "Reading `[t.result() for t in tasks]` preserves input order while `Semaphore(2)` enforces the concurrency cap.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: التقاط مهلة `asyncio.timeout` بأمان",
          en: "Exercise 2: Handle `asyncio.timeout` expiration gracefully",
        },
        prompt: {
          ar: 'اكتب كوروتين `safe_wait(delay: float, limit: float) -> str` يعيد `"completed"` إذا انتهى الانتظار ضمن المهلة، أو `"timed_out"` عند انتهاء `asyncio.timeout(limit)`.',
          en: 'Write `safe_wait(delay: float, limit: float) -> str` returning `"completed"` if `asyncio.sleep(delay)` finishes within `limit`, or `"timed_out"` when `asyncio.timeout(limit)` fires.',
        },
        hint: {
          ar: "التقط `TimeoutError` حول كتلة `async with asyncio.timeout(limit):`.",
          en: "Catch `TimeoutError` around the `async with asyncio.timeout(limit):` block.",
        },
        solution: {
          language: "python",
          code: `import asyncio


async def safe_wait(delay: float, limit: float) -> str:
    try:
        async with asyncio.timeout(limit):
            await asyncio.sleep(delay)
            return "completed"
    except TimeoutError:
        return "timed_out"


async def main() -> None:
    print(await safe_wait(0.01, 0.1))
    print(await safe_wait(0.2, 0.03))


asyncio.run(main())`,
          explanation: {
            ar: "تُلغى `asyncio.sleep(0.2)` تلقائيًا بعد 0.03 ثانية ويُرفع `TimeoutError` ليلتقطه الكتلة `except`.",
            en: "`asyncio.sleep(0.2)` is cancelled cleanly at 0.03s and `TimeoutError` is caught safely.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `asyncio` لـ I/O-bound الكثيف، و`threading` لمكتبات I/O الحاجبة، و`multiprocessing` لـ CPU-bound لتجاوز GIL.",
      "فضّل `asyncio.TaskGroup` (Python 3.11+) على `asyncio.gather()` للحصول على تزامن منظَّم وإلغاء تلقائي عند الأخطاء.",
      "استخدم `asyncio.timeout()` لضبط المهلات و`asyncio.Semaphore()` لتقييد معدل الطلبات المتزامنة.",
      "لا تحجب حلقة الأحداث أبدًا: انقل الدوال المتزامنة الحاجبة عبر `asyncio.to_thread()`.",
    ],
    takeawaysEn: [
      "Pick `asyncio` for high-concurrency I/O, `threading` for blocking I/O, and `multiprocessing` to bypass the GIL on CPU-bound work.",
      "Prefer `asyncio.TaskGroup` (Python 3.11+) over `asyncio.gather()` for structured concurrency and automatic sibling cancellation.",
      "Bound deadlines with `asyncio.timeout()` and cap concurrency with `asyncio.Semaphore()`.",
      "Never block the event loop; offload synchronous blocking calls with `asyncio.to_thread()`.",
    ],
    glossary: [
      {
        term: "GIL (Global Interpreter Lock)",
        definition: {
          ar: "قفل في CPython يسمح لخيط واحد فقط بتنفيذ Python bytecode في اللحظة نفسها، مما يحدّ توازي المهام الحسابية بالخيوط.",
          en: "A CPython mutex allowing only one thread to execute Python bytecode at a time, limiting CPU-bound threading.",
        },
      },
      {
        term: "Structured Concurrency",
        definition: {
          ar: "نمط (كما في `asyncio.TaskGroup`) يضمن أن جميع المهام الفرعية تنتهي أو تُلغى قبل الخروج من النطاق الذي أنشأها.",
          en: "A concurrency model (e.g., `asyncio.TaskGroup`) ensuring child tasks finish or cancel before their parent scope exits.",
        },
      },
      {
        term: "Semaphore",
        definition: {
          ar: "أداة تزامن تحتفظ بعدّاد لتقييد الحد الأقصى من المهام المسموح لها بتنفيذ قسم محدّد في الوقت نفسه.",
          en: "A synchronization primitive holding a counter that caps how many tasks can enter a section concurrently.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Modern Python 3.12 asyncio with TaskGroup, timeout, and Semaphore."""

import asyncio


async def fetch_lesson(sem: asyncio.Semaphore, lesson_id: int) -> str:
    """Simulate a rate-limited, deadline-bounded async fetch."""
    async with sem:
        async with asyncio.timeout(0.5):
            await asyncio.sleep(0.03)
            return f"lesson-{lesson_id}:ready"


async def main() -> None:
    sem = asyncio.Semaphore(2)
    async with asyncio.TaskGroup() as tg:
        tasks = [tg.create_task(fetch_lesson(sem, i)) for i in range(1, 5)]

    results = [task.result() for task in tasks]
    print(", ".join(results))


if __name__ == "__main__":
    asyncio.run(main())`,
    quiz: [
      {
        questionAr:
          "أي نموذج هو الأنسب لمعالجة بيانات حسابية كثيفة (CPU-bound) للاستفادة من عدّة أنوية في CPython؟",
        questionEn:
          "Which model is best suited for CPU-bound work across multiple cores in CPython?",
        optionsAr: [
          "`asyncio` داخل خيط واحد",
          "`threading` لأن الخيوط تتجاوز GIL تلقائيًا",
          "`multiprocessing` لأن كل عملية تملك مفسّرًا وذاكرة مستقلة",
          "استخدام `asyncio.sleep(0)` داخل حلقة حسابية",
        ],
        optionsEn: [
          "`asyncio` on a single thread",
          "`threading` because threads bypass the GIL automatically",
          "`multiprocessing` because each process has its own interpreter and memory",
          "Calling `asyncio.sleep(0)` inside the heavy loop",
        ],
        answer: 2,
        explanationAr:
          "في CPython يمنع GIL توازي Python bytecode بين الخيوط، لذا تُستخدم العمليات (`multiprocessing`) للاستفادة من عدّة أنوية.",
        explanationEn:
          "Because the GIL serializes Python bytecode across threads, `multiprocessing` is required to parallelize CPU-bound Python work.",
      },
      {
        questionAr:
          "ما السلوك المميّز لـ `asyncio.TaskGroup` عند رفع استثناء غير معالَج في إحدى المهام الفرعية؟",
        questionEn:
          "How does `asyncio.TaskGroup` behave when one child task raises an unhandled exception?",
        optionsAr: [
          "يتجاهل الخطأ ويكمل بقية المهام بصمت",
          "يجمّد حلقة الأحداث إلى الأبد",
          "ينشئ خيطًا جديدًا لإعادة تشغيل المهمة تلقائيًا",
          "يلغي بقية المهام الفرعية تلقائيًا ويرفع `ExceptionGroup` عند الخروج من الكتلة",
        ],
        optionsEn: [
          "Silently ignores the failure and continues the rest",
          "Freezes the event loop indefinitely",
          "Spawns a new OS thread to retry the task",
          "Cancels sibling tasks automatically and raises an `ExceptionGroup` on exit",
        ],
        answer: 3,
        explanationAr:
          "يطبق `asyncio.TaskGroup` التزامن المنظَّم: يلغي المهام الشقيقة وينتظر تنظيفها ثم يرفع `ExceptionGroup`.",
        explanationEn:
          "`asyncio.TaskGroup` enforces structured concurrency by cancelling siblings, awaiting cleanup, and surfacing errors in an `ExceptionGroup`.",
      },
      {
        questionAr: "ما الغرض الرئيسي من استخدام `asyncio.Semaphore(5)`؟",
        questionEn: "What is the primary purpose of `asyncio.Semaphore(5)`?",
        optionsAr: [
          "السماح بدخول 5 مهام متزامنة كحد أقصى إلى القسم المحمي في الوقت نفسه",
          "إيقاف كل مهمة تلقائيًا بعد مرور 5 ثوانٍ",
          "تشغيل 5 عمليات نظام تشغيل متوازية",
          "تقليص حجم الذاكرة العشوائية إلى 5 ميجابايت",
        ],
        optionsEn: [
          "Limiting concurrent entry into a guarded section to at most 5 tasks at once",
          "Cancelling every task automatically after 5 seconds",
          "Spawning 5 separate OS processes",
          "Capping RAM usage at 5 megabytes",
        ],
        answer: 0,
        explanationAr:
          "`Semaphore(5)` يقيّد معدل التزامن فلا يتجاوز عدد الكوروتينات النشطة داخل `async with sem:` خمس مهام معًا.",
        explanationEn:
          "`Semaphore(5)` bounds concurrency so no more than 5 coroutines execute inside `async with sem:` simultaneously.",
      },
      {
        questionAr:
          "ما الطريقة الصحيحة لتشغيل دالة I/O حاجبة من مكتبة قديمة داخل كوروتين `async def` دون حجب حلقة الأحداث؟",
        questionEn:
          "How should you run a legacy blocking I/O function from inside `async def` without freezing the event loop?",
        optionsAr: [
          "استدعاؤها مباشرةً داخل `async def`",
          "نقلها إلى خيط منفصل عبر `await asyncio.to_thread(fn, *args)`",
          "استبدالها بـ `time.sleep()` قبل الاستدعاء",
          "كتابة `try/except CancelledError` وإهمال الخطأ",
        ],
        optionsEn: [
          "Call it directly inside `async def`",
          "Offload it to a worker thread using `await asyncio.to_thread(fn, *args)`",
          "Precede the call with `time.sleep()`",
          "Wrap it in `try/except CancelledError` and ignore it",
        ],
        answer: 1,
        explanationAr:
          "تنفّذ `asyncio.to_thread()` الدالة الحاجبة داخل خيط عامل فتظل حلقة الأحداث حرة لخدمة بقية الكوروتينات.",
        explanationEn:
          "`asyncio.to_thread()` executes the blocking call in a thread pool so the event loop remains responsive.",
      },
    ],
  },
];
