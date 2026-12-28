import type { CourseLesson } from "@/data/course-types";

export const pythonUnit2Part1: CourseLesson[] = [
  {
    slug: "python-oop-classes",
    titleAr:
      "البرمجة كائنية التوجّه في Python: الأصناف، `@property`، الدوال الخاصة، و`@dataclass`",
    titleEn:
      "Python OOP & Classes: `__init__`, `self`, `@property`, classmethods, dunders, and `@dataclass`",
    summaryAr:
      "تصميم أصناف Python حديثة وفق نموذج البيانات الرسمي: بنية `class` ودور `__init__` و`self`، والفرق الدقيق بين سمات الكائن وسمات الصنف مع فخ السمات القابلة للتغيير، والتغليف عبر `@property`، والمقارنة بين `@classmethod` و`@staticmethod`، والدوال الخاصة `__repr__` و`__str__` و`__eq__`، وبناء كائنات قيمة خفيفة وغير قابلة للتغيير عبر `@dataclass(frozen=True, slots=True)`.",
    summaryEn:
      "Designing modern Python classes grounded in the official data model: `class`, `__init__`, and `self`, instance vs class attributes (and the mutable class attribute trap), encapsulation with `@property` getters and setters, `@classmethod` vs `@staticmethod`, dunder methods `__repr__`, `__str__`, and `__eq__`, and lightweight immutable value objects with `@dataclass(frozen=True, slots=True)`.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/classes.html",
    prerequisitesAr: [
      "إتقان الدوال، وتلميحات الأنواع الأساسية، والبنى البيانية (`list` و`dict` و`tuple`).",
      "فهم أن كل قيمة في Python كائن له هوية (`id()`) ونوع (`type()`) وقيمة.",
    ],
    prerequisitesEn: [
      "Comfort with Python functions, basic type hints, and built-in containers (`list`, `dict`, `tuple`).",
      "Understanding that every value in Python is an object with an identity (`id()`), a `type()`, and a value.",
    ],
    objectivesAr: [
      "بناء أصناف واضحة تستخدم `__init__` و`self` والتمييز بدقة بين سمات الكائن (Instance) وسمات الصنف (Class) وتجنّب فخ السمات القابلة للتغيير.",
      "حماية حالة الكائن باستخدام `@property` (Getters وSetters) وتطبيق `@classmethod` كمنشئات بديلة مقابل `@staticmethod`.",
      "تطبيق الدوال الخاصة `__repr__` و`__str__` و`__eq__` وفق عقد نموذج البيانات الرسمي في Python 3.12.",
      "إنشاء كائنات بيانات غير قابلة للتغيير وموفّرة للذاكرة باستخدام `@dataclass(frozen=True, slots=True)` و`field(default_factory=...)`.",
    ],
    objectivesEn: [
      "Define clean classes with `__init__` and `self`, distinguishing instance vs class attributes and avoiding the mutable class attribute trap.",
      "Encapsulate object invariants with `@property` getters/setters and choose appropriately between `@classmethod` and `@staticmethod`.",
      "Implement `__repr__`, `__str__`, and `__eq__` according to Python 3.12's official data model contracts.",
      "Build immutable, memory-efficient value objects using `@dataclass(frozen=True, slots=True)` and `field(default_factory=...)`.",
    ],
    explanationAr: [
      "الصنف قالب كائنات: `__init__` يهيئ الحالة، و`self` هو الكائن نفسه، والفرق بين سمة الكائن وسمة الصنف مصدر فخ القوائم المشتركة الشهير. التغليف في Python اتفاقي لا قسري: `@property` يمنحك واجهة نظيفة مع تحقق عند الإسناد دون كسر مستدعيك لاحقًا.",
      "الدوال الخاصة `__repr__` و`__str__` و`__eq__` تجعل كائناتك تتصرف كأنواع اللغة نفسها في الطباعة والمقارنة، و`@dataclass` يولّد التهيئة والمقارنة والتمثيل من إعلان الحقول وحده. صمّم كائنات قيمة صغيرة ثابتة كلما أمكن؛ فالثبات يلغي فئة كاملة من الأخطاء.",
    ],
    explanationEn: [
      "A class is an object template: `__init__` initializes state, `self` is the object itself, and the instance-versus-class attribute distinction is the source of the famous shared-list trap. Encapsulation in Python is conventional, not enforced: `@property` gives a clean interface with validation on assignment without breaking callers later.",
      "Special methods `__repr__`, `__str__`, and `__eq__` make your objects behave like the language's own types in printing and comparison, and `@dataclass` generates initialization, comparison, and representation from field declarations alone. Design small immutable value objects whenever possible; immutability eliminates a whole class of bugs.",
    ],
    sections: [
      {
        title: {
          ar: "الأصناف (`class`)، المُهيّئ `__init__`، والمرجع الصريح `self`",
          en: "Classes, `__init__`, and the explicit `self` parameter",
        },
        paragraphs: {
          ar: [
            "يجمع **الصنف (Class)** بين البيانات (السمات / Attributes) والسلوك (التوابع / Methods) في نوع مخصّص جديد. عندما تستدعي `Course('CS101', 12)`، ينشئ CPython أوّلًا الكائن الفارغ عبر **`__new__`** ثم يمرّره تلقائيًا كأوّل وسيط إلى المُهيّئ **`__init__(self, ...)`** لضبط حالته الأولية. لاحظ أن `__init__` ليس دالة إنشاء بالمعنى الحرفي بل دالة تهيئة، ويجب أن يُعيد `None` دائمًا.",
            "على خلاف بعض اللغات التي تخفي المرجع إلى الكائن الحالي خلف كلمة مفتاحية ضمنية مثل `this`، تلتزم Python بقاعدة «الصريح أفضل من الضمني» (PEP 20) فتجعل **`self`** المعامل الأوّل الصريح لكل تابع كائن (Instance Method). اسم `self` عُرف قياسي في PEP 8 وليس كلمة محجوزة، لكن استخدامه إلزامي تقريبًا لضمان وضوح الشيفرة مع الفريق والأدوات.",
          ],
          en: [
            "A **class** bundles data (attributes) and behavior (methods) into a custom type. When you call `Course('CS101', 12)`, CPython first allocates the new instance with **`__new__`** and then passes it automatically as the first argument to **`__init__(self, ...)`** to initialize its state. Because `__init__` only initializes an already-created object, it must always return `None`.",
            "Unlike languages that hide the current receiver behind an implicit `this` keyword, Python follows PEP 20 (*explicit is better than implicit*) and passes **`self`** as the first parameter of every instance method. Calling it `self` is a universal PEP 8 convention rather than a reserved keyword, so always stick to it for readability and tooling compatibility.",
          ],
        },
        code: {
          language: "python",
          snippet: `class Course:
    """Represent a single academy course with an enrollment limit."""

    def __init__(self, code: str, title: str, capacity: int) -> None:
        self.code = code
        self.title = title
        self.capacity = capacity
        self.enrolled: list[str] = []

    def enroll(self, student: str) -> bool:
        """Add a student if seats remain; return True on success."""
        if len(self.enrolled) >= self.capacity:
            return False
        self.enrolled.append(student)
        return True


python_101 = Course("PY101", "Python Foundations", 2)
print(python_101.enroll("Lina"))   # True
print(python_101.enroll("Omar"))   # True
print(python_101.enroll("Zaid"))   # False (at capacity)
print(python_101.enrolled)`,
          explanation: {
            ar: "تستقبل كل طريقة مثل `enroll(self, student)` الكائن `python_101` عبر `self` فتعدّل قائمته الخاصة `self.enrolled` فقط.",
            en: "When `python_101.enroll('Lina')` runs, Python binds `self` to `python_101` so only that instance's `self.enrolled` list is updated.",
          },
          expectedOutput: `True
True
False
['Lina', 'Omar']`,
        },
      },
      {
        title: {
          ar: "سمات الكائن مقابل سمات الصنف (وفخ السمة القابلة للتغيير)",
          en: "Instance vs class attributes (and the mutable class attribute trap)",
        },
        paragraphs: {
          ar: [
            "تُخزَّن **سمات الكائن (Instance Attributes)** داخل القاموس `__dict__` الخاص بكل كائن على حدة، وتُعرَّف عادةً داخل `__init__` عبر `self.x = ...`. أما **سمات الصنف (Class Attributes)** فتُعرَّف مباشرةً داخل جسم `class` وتُشارَك بين جميع الكائنات المشتقّة منه، لذا تناسب الثوابت أو العدادات المشتركة مثل `DEFAULT_CREDITS = 3`.",
            "عند قراءة `obj.attr`، يبحث CPython أوّلًا في `obj.__dict__`، ثم في `type(obj).__dict__`، ثم يصعد في سلسلة الوراثة (MRO). **الخطأ الكلاسيكي الخطير** هو وضع قيمة قابلة للتغيير (مثل `list` أو `dict` أو `set`) كسمة صنف ثم تعديلها موضعيًا عبر `self.tags.append(...)`: عندها تُعدَّل القائمة المشتركة الواحدة نفسها لكل الكائنات في البرنامج!",
          ],
          en: [
            "**Instance attributes** live inside each object's own `__dict__` and are normally assigned inside `__init__` via `self.x = ...`. **Class attributes** live directly on the class object and are shared across all instances, making them ideal for constants or shared metadata such as `DEFAULT_CREDITS = 3`.",
            "On attribute lookup (`obj.attr`), CPython checks `obj.__dict__` first, then `type(obj).__dict__`, and then walks the class's MRO. The **classic mutable class attribute trap** happens when you put a mutable object (like a `list`, `dict`, or `set`) on the class body and mutate it via `self.items.append(...)` — every instance silently mutates the exact same shared container.",
          ],
        },
        code: {
          language: "python",
          snippet: `# BAD: mutable class attribute shared by every instance
class BrokenCart:
    items: list[str] = []


a = BrokenCart()
b = BrokenCart()
a.items.append("book")
print("Broken:", a.items, b.items)  # Both show ['book']!


# GOOD: initialize mutable state per instance inside __init__
class Cart:
    currency: str = "USD"  # Safe: immutable shared class attribute

    def __init__(self) -> None:
        self.items: list[str] = []


c1 = Cart()
c2 = Cart()
c1.items.append("book")
print("Fixed:", c1.items, c2.items)  # ['book'] []`,
          explanation: {
            ar: "في `BrokenCart` لم يُنشأ مفتاح `items` في `a.__dict__`، فوصل `a.items.append()` إلى القائمة المشتركة على مستوى الصنف. في `Cart` يحصل كل كائن على قائمته المستقلة داخل `__init__`.",
            en: "In `BrokenCart`, `items` is absent from `a.__dict__`, so `a.items.append()` mutates the single list stored on `BrokenCart`. `Cart` allocates a fresh list per instance inside `__init__`.",
          },
          expectedOutput: `Broken: ['book'] ['book']
Fixed: ['book'] []`,
        },
        callout: {
          kind: "warning",
          title: {
            ar: "انتبه: القراءة تبحث صعودًا، لكن الإسناد يُنشئ سمة على الكائن",
            en: "Subtle rule: reading falls back to the class, assignment shadows on the instance",
          },
          body: {
            ar: "كتابة `c1.currency = 'EUR'` لا تغيّر `Cart.currency` بل تُنشئ سمة كائن جديدة تحجب (Shadow) سمة الصنف لدى `c1` فقط. لتعديل سمة صنف مشتركة صراحةً استخدم `Cart.currency = 'EUR'` أو `@classmethod`.",
            en: "Running `c1.currency = 'EUR'` does not update `Cart.currency`; it creates a new instance attribute that shadows the class attribute on `c1` only. Update shared class attributes explicitly via `Cart.currency` or a `@classmethod`.",
          },
        },
      },
      {
        title: {
          ar: "التغليف الحديث باستخدام `@property` (Getters وSetters)",
          en: "Pythonic encapsulation with `@property` getters and setters",
        },
        paragraphs: {
          ar: [
            "في Python لا نبدأ بكتابة دوال `get_balance()` و`set_balance()` كما في لغات أخرى؛ بل نكشف السمات مباشرةً طالما لا توجد قيود، وعندما نحتاج إلى **تحقق (Validation)** أو **حساب ديناميكي (Computed Attribute)** نحوّل السمة إلى **خاصية (`@property`)** دون كسر واجهة المستخدمين (`obj.balance` تبقى كما هي).",
            "يعمل `@property` داخليًا عبر **بروتوكول الواصفات (Descriptor Protocol)**: تُعرّف الدالة المزخرفة بـ `@property` عملية القراءة (Getter)، بينما تُعرّف `@price.setter` عملية الكتابة وتفرض القيود (مثل رفض القيم السالبة)، وإذا لم تُعرّف Setter تصبح الخاصية **للقراءة فقط (Read-only)** وترفع `AttributeError` عند محاولة إسناد قيمة لها. وبموجب عُرف PEP 8 نُخزّن الحقل الداخلي باسم يبدأ بشرطة سفلية واحدة مثل `self._price`.",
          ],
          en: [
            "Idiomatic Python avoids Java-style `get_balance()` / `set_balance()` boilerplate upfront. Start with plain public attributes; when you later need **validation**, **normalization**, or **computed values**, upgrade the attribute to a **`@property`** without breaking caller syntax (`item.price` stays `item.price`).",
            "Under the hood, `@property` implements Python's **descriptor protocol**. `@property` defines the getter, `@price.setter` intercepts assignments to enforce invariants, and omitting a setter makes the attribute **read-only** (raising `AttributeError` on assignment). By PEP 8 convention, store the backing field with a single leading underscore such as `self._price` to signal it is internal.",
          ],
        },
        code: {
          language: "python",
          snippet: `class Product:
    """Product whose unit price must always be non-negative."""

    def __init__(self, name: str, price: float) -> None:
        self.name = name
        self.price = price  # Routes through the setter for validation!

    @property
    def price(self) -> float:
        return self._price

    @price.setter
    def price(self, value: float) -> None:
        if value < 0:
            raise ValueError("Price cannot be negative.")
        self._price = float(value)

    @property
    def price_with_tax(self) -> float:
        """Read-only computed property including 15% VAT."""
        return round(self._price * 1.15, 2)


item = Product("Keyboard", 80)
print(item.price, item.price_with_tax)
item.price = 100
print(item.price, item.price_with_tax)`,
          explanation: {
            ar: "إسناد `self.price = price` داخل `__init__` يمرّر القيمة الابتدائية عبر `@price.setter` تلقائيًا، فلا تتكرر شيفرة التحقق.",
            en: "Assigning `self.price = price` inside `__init__` routes initialization straight through `@price.setter`, keeping validation logic in one place.",
          },
          expectedOutput: `80.0 92.0
100.0 115.0`,
        },
      },
      {
        title: {
          ar: "مقارنة `@classmethod` و`@staticmethod` وتوابع الكائن",
          en: "`@classmethod` vs `@staticmethod` vs instance methods",
        },
        paragraphs: {
          ar: [
            "يعتمد اختيار نوع التابع داخل الصنف على نوع السياق الذي يحتاج إلى الوصول إليه. يحتاج **تابع الكائن (Instance Method)** إلى `self` لقراءة أو تعديل حالة كائن محدد. ويستقبل **`@classmethod`** الصنف نفسه عبر **`cls`** كأوّل وسيط، وهو الخيار القياسي لبناء **منشئات بديلة (Alternative Constructors)** مثل `User.from_dict(payload)` لأنه يعمل بدقة حتى عند الوراثة (يعيد كائن الصنف الفرعي لا الأساسي).",
            "أما **`@staticmethod`** فلا يستقبل `self` ولا `cls`، بل يعمل كدالة مساعدة مرتبطة منطقيًا بمجال الصنف (مثل دالة تحقق من صيغة بريد إلكتروني أو معادلة تحويل). إذا لم تكن الدالة مرتبطة بمفهوم الصنف، فالأفضل في Python وضعها كدالة مستقلة على مستوى الوحدة (Module-level function).",
          ],
          en: [
            "Choose a method decorator based on what state it needs. A regular **instance method** receives `self` to inspect or mutate one object. A **`@classmethod`** receives the class itself as **`cls`**, making it ideal for **alternative constructors** like `User.from_dict(payload)` because calling it on a subclass properly instantiates that subclass.",
            "A **`@staticmethod`** receives neither `self` nor `cls` — it is simply a helper function namespaced inside the class for logical cohesion (such as a format validator). If a helper does not belong conceptually to the class, prefer a plain module-level function.",
          ],
        },
        code: {
          language: "python",
          snippet: `class Student:
    """Represent a student with an alternative CSV constructor."""

    def __init__(self, name: str, email: str) -> None:
        if not self.is_valid_email(email):
            raise ValueError(f"Invalid email: {email!r}")
        self.name = name
        self.email = email

    @classmethod
    def from_csv_row(cls, row: str) -> "Student":
        """Create a Student (or subclass) from 'name,email' text."""
        name, email = (part.strip() for part in row.split(",", maxsplit=1))
        return cls(name, email)

    @staticmethod
    def is_valid_email(email: str) -> bool:
        """Lightweight structural check for an email address."""
        return "@" in email and "." in email.split("@", maxsplit=1)[1]


s = Student.from_csv_row("Salma, salma@example.org")
print(s.name, s.email, Student.is_valid_email("bad-email"))`,
          explanation: {
            ar: "استخدم `from_csv_row` الوسيط `cls` بدل الاسم الصلب `Student`، لذا فإن أي صنف يرث من `Student` سيحصل على كائن من نوعه الجديد عند الاستدعاء.",
            en: "Because `from_csv_row` calls `cls(...)` instead of hard-coding `Student(...)`, any subclass inheriting it returns an instance of the subclass.",
          },
          expectedOutput: `Salma salma@example.org False`,
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين أنواع التوابع داخل أصناف Python",
            en: "Comparison of method types in Python classes",
          },
          headers: {
            ar: ["النوع", "المعامل الأوّل", "ما الذي يصل إليه؟", "أشهر استخدام"],
            en: ["Kind", "First argument", "Can access", "Typical use case"],
          },
          rows: [
            {
              cellsAr: [
                "تابع كائن (عادي)",
                "`self`",
                "سمات الكائن والصنف",
                "قراءة أو تعديل حالة كائن محدد",
              ],
              cellsEn: [
                "Instance method",
                "`self`",
                "Instance & class state",
                "Reading or updating a specific object",
              ],
            },
            {
              cellsAr: [
                "`@classmethod`",
                "`cls`",
                "حالة الصنف فقط",
                "منشئات بديلة (`from_dict`, `from_csv_row`) ومصانع كائنات",
              ],
              cellsEn: [
                "`@classmethod`",
                "`cls`",
                "Class state only",
                "Alternative constructors (`from_dict`, `from_csv_row`)",
              ],
            },
            {
              cellsAr: [
                "`@staticmethod`",
                "لا يوجد",
                "معاملاته الصريحة فقط",
                "دالة مساعدة مرتبطة منطقيًا بمجال الصنف",
              ],
              cellsEn: [
                "`@staticmethod`",
                "None",
                "Explicit arguments only",
                "Namespaced utility or validation helper",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "الدوال الخاصة (Dunder Methods): `__repr__` و`__str__` و`__eq__`",
          en: "Special (dunder) methods: `__repr__`, `__str__`, and `__eq__`",
        },
        paragraphs: {
          ar: [
            "تتيح **الدوال الخاصة (Magic / Dunder Methods)** لأصنافك الاندماج بسلاسة مع نموذج البيانات في Python. الفرق الأساسي بين **`__repr__`** و**`__str__`** في التوثيق الرسمي أن `__repr__` موجّهة للمطوّرين وأدوات التصحيح (Debugging) ويجب أن تكون **غير ملتبسة** (ويُفضّل أن تبدو كتعبير Python صالح لإعادة إنشاء الكائن مثل `Point(x=3, y=4)`). أما `__str__` فموجّهة للمستخدم النهائي وتُستدعى عبر `print()` و`str()`. وإذا لم تُعرّف `__str__` تستخدم Python ناتج `__repr__` تلقائيًا، لذا احرص على تعريف `__repr__` أوّلًا دائمًا.",
            "بشكل افتراضي، تعتمد المقارنة `==` في الأصناف المخصّصة على **الهوية (`is`)** أي عنوان الذاكرة لا القيم. لتفعيل **المساواة بالقيمة (Value Equality)** نعرّف **`__eq__(self, other)`**؛ وتقضي القاعدة الرسمية بإرجاع **`NotImplemented`** (لا `False` ولا رفع استثناء) عندما يكون `other` من نوع غير مدعوم حتى تتيح Python للطرف الآخر تجربة مقارنته. انتبه أيضًا إلى أن تعريف `__eq__` دون تعريف `__hash__` يجعل الصنف **غير قابل للتجزئة (Unhashable)** تلقائيًا (`__hash__ = None`) فلا يمكن وضعه داخل `set` أو استخدامه كمفتاح في `dict`.",
          ],
          en: [
            "**Dunder methods** let custom classes plug directly into Python's data model. According to the official docs, **`__repr__`** targets developers and debuggers: it must be **unambiguous** and ideally look like valid Python code to recreate the object (e.g., `Point(x=3, y=4)`). **`__str__`** targets end users and is invoked by `print()` and `str()`. When `__str__` is omitted, Python falls back to `__repr__`, so always implement `__repr__` first.",
            "By default, custom classes inherit identity-based equality (`is`). To compare by **value**, implement **`__eq__(self, other)`**. Always return the singleton **`NotImplemented`** (rather than `False`) when `other` is an unrelated type so Python can try the reflected comparison `other.__eq__(self)`. Note that defining `__eq__` without `__hash__` automatically sets `__hash__ = None`, making instances unhashable (unusable as `dict` keys or `set` members).",
          ],
        },
        code: {
          language: "python",
          snippet: `class Point:
    """2D integer coordinate with value equality."""

    def __init__(self, x: int, y: int) -> None:
        self.x = x
        self.y = y

    def __repr__(self) -> str:
        return f"{type(self).__name__}(x={self.x!r}, y={self.y!r})"

    def __str__(self) -> str:
        return f"({self.x}, {self.y})"

    def __eq__(self, other: object) -> bool:
        if not isinstance(other, Point):
            return NotImplemented
        return self.x == other.x and self.y == other.y


p1, p2 = Point(3, 4), Point(3, 4)
print(repr(p1))       # Point(x=3, y=4)
print(str(p1))        # (3, 4)
print(p1 == p2)       # True (value equality)
print(p1 is p2)       # False (distinct objects)
print(p1 == (3, 4))   # False (via NotImplemented fallback)`,
          explanation: {
            ar: "استخدام `type(self).__name__` داخل `__repr__` يضمن دقّة المخرجات حتى مع الأصناف الفرعية، وإرجاع `NotImplemented` يحترم بروتوكول المقارنة الثنائية في Python.",
            en: "Using `type(self).__name__` inside `__repr__` keeps subclass output accurate, and returning `NotImplemented` preserves Python's binary comparison protocol.",
          },
          expectedOutput: `Point(x=3, y=4)
(3, 4)
True
False
False`,
        },
      },
      {
        title: {
          ar: "كائنات القيمة الحديثة عبر `@dataclass(frozen=True, slots=True)`",
          en: "Modern value objects with `@dataclass(frozen=True, slots=True)`",
        },
        paragraphs: {
          ar: [
            "توفر وحدة **`dataclasses`** القياسية المُزخرف **`@dataclass`** الذي يولّد تلقائيًا `__init__` و`__repr__` و`__eq__` اعتمادًا على تلميحات الأنواع، مما يزيل الشيفرة المكرّرة ويمنع الأخطاء اليدوية.",
            "في **Python 3.10+ و3.12** يُعدّ **`@dataclass(frozen=True, slots=True)`** النمط الموصى به لكائنات القيمة (Value Objects): يفرض **`frozen=True`** عدم القابلية للتغيير (Immutability) فيرفع `FrozenInstanceError` عند محاولة تعديل حقل، كما يولّد `__hash__` تلقائيًا (إذا كانت جميع الحقول قابلة للتجزئة). أما **`slots=True`** فيُلغي إنشاء القاموس `__dict__` لكل كائن ويستبدله بـ `__slots__`، مما يقلّل استهلاك الذاكرة بشكل ملحوظ ويسرّع الوصول للسمات ويمنع إضافة سمات عشوائية غير معرّفة.",
          ],
          en: [
            "Python's standard-library **`dataclasses`** module eliminates boilerplate by generating `__init__`, `__repr__`, and `__eq__` directly from type annotations.",
            "In **Python 3.10+ / 3.12**, **`@dataclass(frozen=True, slots=True)`** is the go-to pattern for value objects. **`frozen=True`** enforces immutability (raising `FrozenInstanceError` on mutation) and auto-generates `__hash__` when fields are hashable. **`slots=True`** replaces each instance's dynamic `__dict__` with fixed `__slots__`, cutting memory overhead, speeding up attribute access, and catching typos when setting unknown attributes.",
          ],
        },
        code: {
          language: "python",
          snippet: `from dataclasses import dataclass, field


@dataclass(frozen=True, slots=True)
class Money:
    """Immutable monetary value object."""

    amount_cents: int
    currency: str = "USD"


@dataclass(slots=True)
class Playlist:
    """Mutable dataclass using default_factory for list fields."""

    title: str
    tracks: list[str] = field(default_factory=list)


price_a = Money(1500, "USD")
price_b = Money(1500, "USD")
print(price_a)                       # Money(amount_cents=1500, currency='USD')
print(price_a == price_b)            # True
print(len({price_a, price_b}))       # 1 (hashable because frozen=True)

pl = Playlist("Focus")
pl.tracks.append("Track 1")
print(pl)`,
          explanation: {
            ar: "ترفض `@dataclass` وضع قيمة افتراضية قابلة للتغيير مباشرةً مثل `tracks: list[str] = []` وترفع `ValueError`، بل تلزمك باستخدام `field(default_factory=list)` لحمايتك من مشاركة القائمة نفسها.",
            en: "`@dataclass` actively rejects mutable defaults like `tracks: list[str] = []` with a `ValueError` and requires `field(default_factory=list)` so every instance receives its own list.",
          },
          expectedOutput: `Money(amount_cents=1500, currency='USD')
True
1
Playlist(title='Focus', tracks=['Track 1'])`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام قوائم أو قواميس كسمات صنف (Mutable Class Attributes)",
          en: "Defining mutable containers directly as class attributes",
        },
        body: {
          ar: "كتابة `tags = []` في جسم `class` تجعل جميع الكائنات تشترك في القائمة نفسها. أنشئ السمات القابلة للتغيير دائمًا داخل `__init__` أو استخدم `field(default_factory=...)` مع `@dataclass`.",
          en: "Placing `tags = []` in the class body shares a single list across all instances. Always initialize mutable state per instance inside `__init__` or via `field(default_factory=...)`.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إرجاع `False` من `__eq__` لأنواع غير متوافقة أو نسيان `__hash__`",
          en: "Returning `False` instead of `NotImplemented` in `__eq__`",
        },
        body: {
          ar: "إرجاع `False` يمنع Python من استدعاء المقارنة العكسية للطرف الآخر. أرجِع `NotImplemented` عند اختلاف النوع، وتذكّر أن تعريف `__eq__` يعطّل `__hash__` ما لم تُضفه أو تستخدم `@dataclass(frozen=True)`.",
          en: "Returning `False` short-circuits Python's reflected comparison protocol. Return `NotImplemented` for unsupported types, and remember that defining `__eq__` sets `__hash__ = None` unless you define it or use `@dataclass(frozen=True)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: صنف `BankAccount` مع `@property` و`@classmethod`",
          en: "Exercise 1: `BankAccount` with `@property` and `@classmethod`",
        },
        prompt: {
          ar: "أنشئ صنفًا باسم `BankAccount` يقبل `owner` و`balance` (افتراضيًا `0.0`). أضف خاصية `@property` للرصيد للقراءة فقط، وتوابع `deposit(amount)` و`withdraw(amount)` ترفض المبالغ غير الموجبة أو السحب الذي يتجاوز الرصيد، ومنشئًا بديلًا `from_opening_dict(data)` باستخدام `@classmethod`.",
          en: "Create a `BankAccount` class accepting `owner` and `balance` (default `0.0`). Expose `balance` as a read-only `@property`, add `deposit(amount)` and `withdraw(amount)` methods validating positive amounts and sufficient funds, and provide a `from_opening_dict(data)` `@classmethod` constructor.",
        },
        hint: {
          ar: "خزّن الرصيد داخليًا في `self._balance` وارفع `ValueError` عند أي مبلغ غير صالح، واستخدم `cls(...)` داخل `@classmethod`.",
          en: "Store the internal balance in `self._balance`, raise `ValueError` on invalid amounts, and return `cls(...)` inside the `@classmethod`.",
        },
        solution: {
          language: "python",
          code: `class BankAccount:
    """Simple bank account enforcing non-negative balance invariants."""

    def __init__(self, owner: str, balance: float = 0.0) -> None:
        if balance < 0:
            raise ValueError("Opening balance cannot be negative.")
        self.owner = owner
        self._balance = float(balance)

    @property
    def balance(self) -> float:
        return self._balance

    def deposit(self, amount: float) -> None:
        if amount <= 0:
            raise ValueError("Deposit amount must be positive.")
        self._balance += amount

    def withdraw(self, amount: float) -> None:
        if amount <= 0 or amount > self._balance:
            raise ValueError("Invalid withdrawal amount.")
        self._balance -= amount

    @classmethod
    def from_opening_dict(cls, data: dict[str, object]) -> "BankAccount":
        return cls(str(data["owner"]), float(data.get("balance", 0.0)))

    def __repr__(self) -> str:
        return f"{type(self).__name__}(owner={self.owner!r}, balance={self._balance:.2f})"


acc = BankAccount.from_opening_dict({"owner": "Nadia", "balance": 100})
acc.deposit(50)
acc.withdraw(20)
print(acc)`,
          explanation: {
            ar: "تبقى `balance` للقراءة فقط فلا يستطيع المستدعي تعديلها مباشرةً متجاوزًا قواعد `deposit` و`withdraw`.",
            en: "Keeping `balance` read-only guarantees all mutations pass through `deposit` and `withdraw` validation.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كائن قيمة غير قابل للتغيير لبيانات كتاب",
          en: "Exercise 2: Immutable value object for a book record",
        },
        prompt: {
          ar: "عرّف صنف `BookRef` باستخدام `@dataclass(frozen=True, slots=True)` يحمل `isbn: str` و`title: str` و`year: int`، وأضف `__str__` تُرجع صيغة مقروءة مثل `'Title (2024)'`، ثم تحقق من إمكانية وضعه داخل `set`.",
          en: "Define a `BookRef` class with `@dataclass(frozen=True, slots=True)` holding `isbn: str`, `title: str`, and `year: int`. Add a readable `__str__` returning `'Title (2024)'` and verify instances can be deduplicated in a `set`.",
        },
        hint: {
          ar: "لأن الصنف `frozen=True` وكل حقوله غير قابلة للتغيير، يولّد `@dataclass` دالة `__hash__` تلقائيًا.",
          en: "With `frozen=True` and immutable fields, `@dataclass` automatically generates `__hash__`.",
        },
        solution: {
          language: "python",
          code: `from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class BookRef:
    isbn: str
    title: str
    year: int

    def __str__(self) -> str:
        return f"{self.title} ({self.year})"


b1 = BookRef("978-1", "Clean Python", 2024)
b2 = BookRef("978-1", "Clean Python", 2024)
print(str(b1))
print(len({b1, b2}))  # 1`,
          explanation: {
            ar: "يُدمج `b1` و`b2` كعنصر واحد في `set` لأن `__eq__` و`__hash__` وُلِّدا تلقائيًا من الحقول الثلاثة.",
            en: "`b1` and `b2` deduplicate to one item in the `set` because `@dataclass(frozen=True)` generated matching `__eq__` and `__hash__`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `self` صراحةً في توابع الكائن، وتذكّر أن `__init__` يهيّئ الكائن ويُرجع `None`.",
      "لا تضع قيمًا قابلة للتغيير كسمات صنف؛ أنشئها داخل `__init__` أو عبر `field(default_factory=...)`.",
      "استخدم `@property` للتغليف والتحقق، و`@classmethod` للمنشئات البديلة عبر `cls`، و`@staticmethod` للمساعدات المستقلة.",
      "عرّف `__repr__` بدقّة دائمًا، وأرجِع `NotImplemented` في `__eq__` للأنواع المختلفة، وفضّل `@dataclass(frozen=True, slots=True)` لكائنات القيمة.",
    ],
    takeawaysEn: [
      "Pass `self` explicitly on instance methods, and remember `__init__` initializes the instance and must return `None`.",
      "Never store mutable containers as class attributes; allocate them inside `__init__` or with `field(default_factory=...)`.",
      "Use `@property` for validation/computed values, `@classmethod` with `cls` for alternative constructors, and `@staticmethod` for cohesive helpers.",
      "Always implement an unambiguous `__repr__`, return `NotImplemented` for unrelated types in `__eq__`, and prefer `@dataclass(frozen=True, slots=True)` for value objects.",
    ],
    glossary: [
      {
        term: "Descriptor (`@property`)",
        definition: {
          ar: "كائن ينفّذ بروتوكول `__get__`/`__set__` لتخصيص الوصول إلى السمات، ويُبنى `@property` فوقه مباشرةً.",
          en: "An object implementing `__get__`/`__set__` to customize attribute access; `@property` is built on this protocol.",
        },
      },
      {
        term: "Dunder Method",
        definition: {
          ar: "دالة خاصة يبدأ اسمها وينتهي بشرطتَين سفليتَين مثل `__init__` و`__repr__` لربط الصنف بنموذج البيانات في Python.",
          en: "A special method with double leading/trailing underscores (e.g., `__init__`, `__repr__`) hooking into Python's data model.",
        },
      },
      {
        term: "`__slots__`",
        definition: {
          ar: "آلية لتخزين سمات الكائن في بنية ثابتة بدل القاموس `__dict__` لتقليل استهلاك الذاكرة وتسريع الوصول.",
          en: "A declaration replacing per-instance `__dict__` with fixed attribute storage to reduce memory usage and speed up lookups.",
        },
      },
      {
        term: "`NotImplemented`",
        definition: {
          ar: "قيمة مفردة خاصة تُرجعها دوال المقارنة مثل `__eq__` عند عدم دعم نوع الطرف الآخر كي تجرّب Python المقارنة العكسية.",
          en: "A built-in singleton returned by comparison dunders like `__eq__` for unsupported types so Python can try the reflected operation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Python 3.12 OOP & dataclass showcase."""

from dataclasses import dataclass


@dataclass(frozen=True, slots=True)
class LessonCard:
    """Immutable value object representing a course lesson."""

    slug: str
    title: str
    minutes: int

    def __str__(self) -> str:
        return f"{self.title} ({self.minutes} min)"


class StudyPlan:
    """Mutable plan with validated target minutes and alternative constructor."""

    def __init__(self, target_minutes: int) -> None:
        self.target_minutes = target_minutes
        self._lessons: list[LessonCard] = []

    @property
    def target_minutes(self) -> int:
        return self._target_minutes

    @target_minutes.setter
    def target_minutes(self, value: int) -> None:
        if value <= 0:
            raise ValueError("Target minutes must be positive.")
        self._target_minutes = value

    @property
    def total_minutes(self) -> int:
        return sum(card.minutes for card in self._lessons)

    def add(self, card: LessonCard) -> None:
        self._lessons.append(card)

    @classmethod
    def default_weekly(cls) -> "StudyPlan":
        return cls(target_minutes=180)

    def __repr__(self) -> str:
        return (
            f"{type(self).__name__}(target={self._target_minutes}, "
            f"total={self.total_minutes}, count={len(self._lessons)})"
        )


def main() -> None:
    plan = StudyPlan.default_weekly()
    plan.add(LessonCard("python-oop-classes", "OOP & Classes", 60))
    plan.add(LessonCard("python-inheritance-composition", "Inheritance", 55))
    print(plan)
    print(plan.total_minutes, "/", plan.target_minutes)


if __name__ == "__main__":
    main()`,
    quiz: [
      {
        questionAr:
          "ماذا يحدث عندما تعرّف `items = []` داخل جسم الصنف مباشرةً وتستدعي `self.items.append(x)` في الكائنات؟",
        questionEn:
          "What happens when you define `items = []` directly in the class body and call `self.items.append(x)` on instances?",
        optionsAr: [
          "تحصل كل نسخة جديدة على قائمة مستقلة تلقائيًا",
          "تتشارك جميع الكائنات القائمة نفسها، فيظهر التعديل في كل الكائنات",
          "يرفع CPython خطأ `SyntaxError` فور تعريف الصنف",
          "تتحوّل القائمة تلقائيًا إلى `tuple` غير قابلة للتغيير",
        ],
        optionsEn: [
          "Each instance automatically receives its own independent list copy",
          "All instances mutate the exact same shared list object",
          "CPython raises a `SyntaxError` when defining the class",
          "Python automatically converts the list into an immutable `tuple`",
        ],
        answer: 1,
        explanationAr:
          "سمات الصنف القابلة للتغيير تُشارَك بين جميع الكائنات؛ يجب تهيئة القوائم داخل `__init__` أو عبر `field(default_factory=list)`.",
        explanationEn:
          "Mutable class attributes are shared across every instance; initialize per-instance containers inside `__init__` or via `field(default_factory=list)`.",
      },
      {
        questionAr:
          "لماذا يُفضَّل استخدام `@classmethod` مع الوسيط `cls` عند كتابة منشئ بديل مثل `from_csv_row`؟",
        questionEn:
          "Why is `@classmethod` with `cls` preferred for alternative constructors like `from_csv_row`?",
        optionsAr: [
          "لأنه أسرع بعشر مرات من `__init__`",
          "لأنه يمنع إنشاء أي كائنات من الصنف الأساسي",
          "لأنه لا يقبل أي معاملات سوى `cls`",
          "لأنه يُنشئ كائنًا من الصنف الفعلي الذي استُدعيت عليه الدالة حتى لو كان صنفًا فرعيًا",
        ],
        optionsEn: [
          "Because it runs ten times faster than `__init__`",
          "Because it blocks direct instantiation of the base class",
          "Because it forbids passing any arguments other than `cls`",
          "Because it constructs an instance of whichever class (including subclasses) it was called on",
        ],
        answer: 3,
        explanationAr:
          "عند استدعاء `cls(...)` داخل `@classmethod` ترجع أصناف الوراثة الفرعية كائنات من نوعها الجديد تلقائيًا.",
        explanationEn:
          "Calling `cls(...)` inside a `@classmethod` ensures subclasses automatically receive instances of their own subclass type.",
      },
      {
        questionAr:
          "ماذا يجب أن تُرجع دالة `__eq__(self, other)` عند مقارنة كائنك بكائن من نوع غير مدعوم؟",
        questionEn:
          "What should `__eq__(self, other)` return when `other` is an unsupported type?",
        optionsAr: [
          "`NotImplemented` كي تتيح Python للطرف الآخر تجربة المقارنة العكسية",
          "`None` للإشارة إلى عدم وجود نتيجة",
          "`False` لإيقاف المقارنة فورًا ومنع أي استدعاء آخر",
          "رفع خطأ `TypeError` دائمًا",
        ],
        optionsEn: [
          "`NotImplemented` so Python can try the reflected comparison on `other`",
          "`None` to indicate no result",
          "`False` to short-circuit any further comparison",
          "Always raise `TypeError`",
        ],
        answer: 0,
        explanationAr:
          "إرجاع القيمة المفردة `NotImplemented` يحترم بروتوكول المقارنة الثنائية الرسمي في Python ويسمح للطرف الآخر بتقديم مقارنة متوافقة قبل السقوط إلى `False`.",
        explanationEn:
          "Returning the `NotImplemented` singleton follows Python's binary comparison protocol, allowing the other object to attempt comparison before Python falls back to `False`.",
      },
      {
        questionAr:
          "ما الفائدة الأساسية من تمرير `frozen=True, slots=True` إلى `@dataclass` في Python 3.12؟",
        questionEn:
          "What is the primary benefit of `@dataclass(frozen=True, slots=True)` in Python 3.12?",
        optionsAr: [
          "تحويل الصنف إلى وحدة مستقلة قابلة للاستيراد",
          "تعطيل `__repr__` و`__eq__` تمامًا لتسريع التشغيل",
          "جعل الكائن غير قابل للتغيير (وقابلًا للتجزئة) مع إلغاء `__dict__` لتوفير الذاكرة وتسريع الوصول",
          "إجبار Python على فحص تلميحات الأنواع وقت التشغيل تلقائيًا",
        ],
        optionsEn: [
          "Turning the class into a separately importable module",
          "Disabling `__repr__` and `__eq__` entirely for speed",
          "Making instances immutable (and hashable) while eliminating per-instance `__dict__` to save memory",
          "Enforcing type annotations at runtime automatically",
        ],
        answer: 2,
        explanationAr:
          "`frozen=True` يمنع التعديل ويولّد `__hash__`، بينما يستبدل `slots=True` القاموس `__dict__` بـ `__slots__` الأقل استهلاكًا للذاكرة.",
        explanationEn:
          "`frozen=True` enforces immutability and generates `__hash__`, while `slots=True` replaces per-instance `__dict__` with fixed `__slots__` for lower memory usage.",
      },
    ],
  },
  {
    slug: "python-inheritance-composition",
    titleAr:
      "الوراثة والتركيب في Python: `super()`، خوارزمية MRO، الأصناف المجرّدة، و`Protocol`",
    titleEn:
      "Inheritance & Composition: `super()`, MRO (C3), ABCs, `typing.Protocol`, and Duck Typing",
    summaryAr:
      "فهم الوراثة الأحادية والمتعددة في Python وكيف يعمل `super()` وفق ترتيب حل التوابع (MRO / C3 Linearization)، وفحص الأنواع عبر `isinstance()` و`issubclass()`، وفرض العقود عبر `abc.ABC` و`@abstractmethod`، ومقارنتها بالتنميط البنيوي (`typing.Protocol`) والتنميط البطّي (Duck Typing)، ولماذا نُفضّل التركيب على الوراثة (Composition over Inheritance) في الأنظمة الواقعية.",
    summaryEn:
      "Single and multiple inheritance in Python, cooperative `super()` and Method Resolution Order (C3 linearization), runtime checks with `isinstance()` and `issubclass()`, nominal contracts via `abc.ABC` and `@abstractmethod`, structural subtyping with `typing.Protocol` vs duck typing, and why experienced engineers favor composition over inheritance.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/classes.html#inheritance",
    prerequisitesAr: [
      "إكمال درس الأصناف و`__init__` و`self` و`@dataclass`.",
      "فهم أساسيات تلميحات الأنواع (Type Hints) في Python.",
    ],
    prerequisitesEn: [
      "Completion of the Python OOP & Classes lesson (`__init__`, `self`, `@dataclass`).",
      "Familiarity with Python type annotations.",
    ],
    objectivesAr: [
      "تطبيق الوراثة الأحادية والمتعددة باستخدام `super()` وتفسير ترتيب حل التوابع `cls.__mro__` (C3 Linearization).",
      "التمييز بين `isinstance()` و`issubclass()` ومقارنة `type(x) is Cls` بها.",
      "اختيار الأداة المناسبة لفرض العقود البرمجية: `abc.ABC` (اسمي)، `typing.Protocol` (بنيوي)، أو Duck Typing.",
      "إعادة تصميم علاقات الفئات المعقّدة باستخدام مبدأ التركيب بدل الوراثة (Composition over Inheritance).",
    ],
    objectivesEn: [
      "Implement single and multiple inheritance with cooperative `super()` and trace `cls.__mro__` (C3 linearization).",
      "Use `isinstance()` and `issubclass()` accurately and distinguish them from strict `type(x) is Cls` checks.",
      "Choose between nominal contracts (`abc.ABC`), structural subtyping (`typing.Protocol`), and duck typing.",
      "Refactor fragile deep class hierarchies by applying composition over inheritance.",
    ],
    explanationAr: [
      "الوراثة علاقة «هو نوع من» لا أداة إعادة استخدام عامة: `super()` يتبع ترتيب حل التوابع MRO لا الأب المباشر فقط، والوراثة المتعددة تُدار بخوارزمية C3. العقود الصريحة بـ`abc.ABC` و`@abstractmethod` تفرض التنفيذ، بينما `Protocol` يفرض الشكل بنيويًا دون وراثة.",
      "القاعدة العملية: فضّل التركيب — كائن يحتوي كائنات ويفوّض لها — على الوراثة العميقة، ولا ترث إلا عندما يصمد اختبار الاستبدال: كل موضع يقبل الأب يجب أن يقبل الابن دون مفاجأة.",
    ],
    explanationEn: [
      "Inheritance is an 'is-a' relationship, not a general reuse tool: `super()` follows the method resolution order, not just the direct parent, and multiple inheritance is governed by C3 linearization. Explicit contracts with `abc.ABC` and `@abstractmethod` enforce implementation, while `Protocol` enforces shape structurally without inheritance.",
      "The practical rule: prefer composition — an object containing and delegating to other objects — over deep inheritance, and inherit only when substitution holds: every place accepting the parent must accept the child without surprise.",
    ],
    sections: [
      {
        title: {
          ar: "الوراثة الأحادية وإعادة التعريف وفحص الأنواع (`isinstance` / `issubclass`)",
          en: "Single inheritance, overriding, and `isinstance()` / `issubclass()`",
        },
        paragraphs: {
          ar: [
            "ترث جميع الأصناف في Python 3 ضمنيًا من الكائن الجذر **`object`**. عندما يرث صنف فرعي مثل `class Admin(User):` من صنف أساسي، يحصل على جميع سماته وتوابعه، ويمكنه **إعادة تعريف (Override)** أي تابع لتخصيص سلوكه مع استدعاء سلوك الصنف الأساسي عبر **`super()`** دون الحاجة لذكر اسم الصنف الأساسي صراحةً.",
            "للتحقق من النوع وقت التشغيل، استخدم **`isinstance(obj, User)`** لأنها تعيد `True` لكائنات `User` ولجميع الأصناف الفرعية المشتقّة منه، بينما `type(obj) is User` ترفض الأصناف الفرعية وتخالف مبدأ استبدال ليسكوف (Liskov Substitution). أما **`issubclass(Admin, User)`** فتتحقق من العلاقة بين صنفَين لا كائنَين.",
          ],
          en: [
            "In Python 3 every class implicitly inherits from **`object`**. A subclass (`class Admin(User):`) inherits the base class's methods and attributes and can **override** behavior while delegating back via **`super()`** without hard-coding the base class name.",
            "For runtime checks, prefer **`isinstance(obj, User)`** because it returns `True` for `User` and any subclass (supporting polymorphism). By contrast, `type(obj) is User` rejects subclasses. Use **`issubclass(Admin, User)`** to check inheritance relationships between two classes.",
          ],
        },
        code: {
          language: "python",
          snippet: `class User:
    def __init__(self, username: str) -> None:
        self.username = username

    def permissions(self) -> list[str]:
        return ["read"]


class Admin(User):
    def __init__(self, username: str, level: int) -> None:
        super().__init__(username)
        self.level = level

    def permissions(self) -> list[str]:
        return [*super().permissions(), "write", "delete"]


admin = Admin("kareem", level=2)
print(admin.permissions())
print(isinstance(admin, User))     # True
print(type(admin) is User)         # False
print(issubclass(Admin, User))     # True`,
          explanation: {
            ar: "يستفيد `Admin` من `__init__` و`permissions` في `User` عبر `super()` دون تكرار المنطق.",
            en: "`Admin` extends both `__init__` and `permissions` cleanly by delegating to `super()`.",
          },
          expectedOutput: `['read', 'write', 'delete']
True
False
True`,
        },
      },
      {
        title: {
          ar: "الوراثة المتعددة، `super()` التعاوني، وخوارزمية MRO (C3 Linearization)",
          en: "Multiple inheritance, cooperative `super()`, and MRO (C3 linearization)",
        },
        paragraphs: {
          ar: [
            "تدعم Python **الوراثة المتعددة (Multiple Inheritance)**، ما يثير ما يُعرف بـ **مشكلة الماسة (Diamond Problem)** حين يرث صنف `D` من `B` و`C` وكلاهما يرث من `A`. تحل Python ذلك بحساب ترتيب خطّي وحيد وحتمي يُسمّى **ترتيب حل التوابع (Method Resolution Order — MRO)** باستخدام خوارزمية **C3 Linearization**، ويمكنك فحصه في أي وقت عبر `D.__mro__` أو `D.mro()`.",
            "النقطة الحاسمة في Python هي أن **`super()` لا يعني «الصنف الأب المباشر»**؛ بل يعني **«الصنف التالي في `MRO` الخاص بالكائن الفعلي»**. لذا يجب أن تصمَّم الأصناف المشاركة في الوراثة المتعددة بشكل **تعاوني (Cooperative)**: كل تابع يستدعي `super()` ويمرّر الوسائط الزائدة بـ `*args, **kwargs` كي تُستدعى كل طبقة مرّةً واحدة بالضبط دون تكرار `A`.",
          ],
          en: [
            "Python supports **multiple inheritance**, which raises the classic **diamond problem** when `D` inherits from `B` and `C`, both inheriting from `A`. Python resolves lookups deterministically with a single **Method Resolution Order (MRO)** computed via **C3 linearization**, inspectable at runtime via `D.__mro__` or `D.mro()`.",
            "Crucially, **`super()` does NOT mean 'my parent class'** — it means **'the next class in the runtime instance's MRO'**. For cooperative multiple inheritance, every class in the hierarchy calls `super()` and forwards unused arguments via `**kwargs`, ensuring the shared base `A` executes exactly once.",
          ],
        },
        code: {
          language: "python",
          snippet: `class Base:
    def process(self, text: str) -> str:
        return text


class StripMixin(Base):
    def process(self, text: str) -> str:
        return super().process(text.strip())


class LowerMixin(Base):
    def process(self, text: str) -> str:
        return super().process(text.lower())


class Normalizer(StripMixin, LowerMixin):
    pass


n = Normalizer()
print([cls.__name__ for cls in Normalizer.__mro__])
print(repr(n.process("  Sanad Academy  ")))`,
          explanation: {
            ar: "التسلسل في `Normalizer.__mro__` هو `Normalizer -> StripMixin -> LowerMixin -> Base -> object`. عندما يستدعي `StripMixin` الدالة `super().process(...)` ينتقل التنفيذ إلى `LowerMixin` لا إلى `Base` مباشرةً.",
            en: "`Normalizer.__mro__` is `Normalizer -> StripMixin -> LowerMixin -> Base -> object`. When `StripMixin` calls `super().process(...)`, execution flows to `LowerMixin` — not straight to `Base`.",
          },
          expectedOutput: `['Normalizer', 'StripMixin', 'LowerMixin', 'Base', 'object']
'sanad academy'`,
        },
      },
      {
        title: {
          ar: "الأصناف المجرّدة (`abc.ABC` و`@abstractmethod`)",
          en: "Abstract Base Classes (`abc.ABC` and `@abstractmethod`)",
        },
        paragraphs: {
          ar: [
            "عندما تريد فرض عقد واضح (Interface Contract) على مجموعة من الأصناف الفرعية ضمن شجرة وراثة **اسمية (Nominal)**، استخدم الوحدة القياسية **`abc`** بتوريث **`ABC`** وتزيين التوابع الإلزامية بـ **`@abstractmethod`**.",
            "يمنع CPython إنشاء أي كائن مباشر من الصنف المجرّد أو من أي صنف فرعي ينسى تطبيق أحد التوابع المجرّدة، ويرفع `TypeError` فورًا عند محاولة الإنشاء (لا عند الاستدعاء المتأخر). هذا الأسلوب ممتاز لأُطر العمل ومحرّكات الإضافات (Plugins) التي تتطلب قاعدة مشتركة واضحة.",
          ],
          en: [
            "When you want to enforce an explicit **nominal** contract across subclasses, inherit from **`abc.ABC`** and mark required methods with **`@abstractmethod`**.",
            "CPython refuses to instantiate either the abstract base class itself or any subclass that omits an abstract method, raising `TypeError` immediately at instantiation time rather than failing later during a call. This fits frameworks and plugin hierarchies that share base behavior.",
          ],
        },
        code: {
          language: "python",
          snippet: `from abc import ABC, abstractmethod


class Notifier(ABC):
    """Nominal interface that all notification channels must implement."""

    @abstractmethod
    def send(self, recipient: str, message: str) -> None:
        """Deliver a message to a recipient."""


class EmailNotifier(Notifier):
    def send(self, recipient: str, message: str) -> None:
        print(f"Email -> {recipient}: {message}")


# Notifier()  -> TypeError: Can't instantiate abstract class Notifier
EmailNotifier().send("team@example.org", "Build passed")`,
          explanation: {
            ar: "محاولة تنفيذ `Notifier()` أو إنشاء صنف فرعي بلا دالة `send` ترفع `TypeError` فورًا، مما يكتشف الأخطاء مبكرًا.",
            en: "Calling `Notifier()` directly or defining a subclass without `send()` immediately raises `TypeError`.",
          },
          expectedOutput: `Email -> team@example.org: Build passed`,
        },
      },
      {
        title: {
          ar: "التنميط البطّي (Duck Typing) والتنميط البنيوي عبر `typing.Protocol`",
          en: "Duck typing and structural subtyping with `typing.Protocol`",
        },
        paragraphs: {
          ar: [
            "تعتمد ثقافة Python تقليديًا على **التنميط البطّي (Duck Typing)**: «إذا كان يمشي كبطّة ويصدر صوت البطّة، فهو بطّة» — أي أننا نركّز على التوابع التي يوفّرها الكائن لا على اسم الصنف الذي يرث منه. هذا يُبقي الشيفرة مرنة جدًا ولكن يصعب توثيق عقده لمحلّلات الأنواع الساكنة مثل `mypy`.",
            "يحل **`typing.Protocol`** (PEP 544) هذه الفجوة عبر **التنميط البنيوي (Structural Subtyping)**: يعرّف واجهةً تقبل أي صنف يملك التوابع والسمات المطلوبة بالتوقيع نفسه **دون أن يضطر إلى الوراثة منها**. ولهذا يُفضَّل `Protocol` كثيرًا في مكتبات Python الحديثة عند ربط شيفرتك بأنواع خارجية لا تملك السيطرة على وراثتها.",
          ],
          en: [
            "Python has always embraced **duck typing**: care about *what an object can do*, not *which base class it inherits from*. Pure duck typing maximizes flexibility, though static type checkers cannot verify those implicit expectations.",
            "**`typing.Protocol`** (PEP 544) bridges that gap with **structural subtyping**: any class implementing the required methods with compatible signatures satisfies the protocol **without explicitly inheriting from it**. This decouples your code from third-party libraries whose inheritance trees you do not control.",
          ],
        },
        code: {
          language: "python",
          snippet: `from typing import Protocol


class HasClose(Protocol):
    def close(self) -> None: ...


class FileHandle:
    """Does NOT inherit from HasClose, yet satisfies the Protocol!"""

    def close(self) -> None:
        print("FileHandle closed")


def shutdown(resource: HasClose) -> None:
    resource.close()


shutdown(FileHandle())`,
          explanation: {
            ar: "يتوافق `FileHandle` مع `HasClose` بنيويًا لدى أدوات الفحص الساكن (`mypy` / `pyright`) دون أي وراثة صريحة.",
            en: "`FileHandle` satisfies `HasClose` structurally for static checkers (`mypy` / `pyright`) with zero inheritance coupling.",
          },
          expectedOutput: `FileHandle closed`,
        },
        table: {
          title: {
            ar: "متى تستخدم `ABC` أم `Protocol` أم Duck Typing؟",
            en: "Choosing between `abc.ABC`, `typing.Protocol`, and duck typing",
          },
          headers: {
            ar: ["الأسلوب", "نوع التطابق", "يتطلب وراثة؟", "أفضل حالة استخدام"],
            en: [
              "Approach",
              "Typing style",
              "Requires inheritance?",
              "Best for",
            ],
          },
          rows: [
            {
              cellsAr: [
                "`abc.ABC`",
                "اسمي (Nominal)",
                "نعم",
                "مشاركة شيفرة أساسية وفرض العقد وقت التشغيل",
              ],
              cellsEn: [
                "`abc.ABC`",
                "Nominal",
                "Yes",
                "Sharing base code and enforcing contracts at runtime",
              ],
            },
            {
              cellsAr: [
                "`typing.Protocol`",
                "بنيوي (Structural)",
                "لا",
                "فك الارتباط مع مكتبات خارجية ودعم `mypy`/`pyright`",
              ],
              cellsEn: [
                "`typing.Protocol`",
                "Structural",
                "No",
                "Decoupling from external classes with static type safety",
              ],
            },
            {
              cellsAr: [
                "Duck Typing",
                "ديناميكي وقت التشغيل",
                "لا",
                "سكربتات صغيرة ونماذج أولية سريعة",
              ],
              cellsEn: [
                "Duck typing",
                "Runtime dynamic",
                "No",
                "Small scripts and quick internal helpers",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "التركيب بدل الوراثة (Composition over Inheritance)",
          en: "Composition over inheritance ('has-a' vs 'is-a')",
        },
        paragraphs: {
          ar: [
            "تمثّل الوراثة علاقة **«هو نوع من» (`is-a`)**، بينما يمثّل **التركيب (Composition)** علاقة **«يمتلك» (`has-a`)**. المشكلة في سلاسل الوراثة العميقة أنها تربط الصنف الفرعي بتفاصيل التنفيذ الداخلية للصنف الأساسي (Fragile Base Class)، مما يجعل أي تعديل صغير في الأعلى يكسر فئات كثيرة بالأسفل.",
            "عند استخدام التركيب، نمرّر الكائنات المتعاونة كاعتماديات (Dependency Injection) داخل `__init__` (عادةً مكتوبةً بـ `Protocol`). عندها يمكنك تبديل السلوك في وقت التشغيل أو حقن كائنات وهمية (Fakes) في الاختبارات بسهولة تامة دون تضخيم شجرة الوراثة.",
          ],
          en: [
            "Inheritance models an **'is-a'** relationship, whereas **composition** models a **'has-a'** relationship. Deep inheritance trees tightly couple subclasses to base-class internals (the fragile base class problem), making changes ripple unpredictably.",
            "With composition, you inject collaborators (often typed via `Protocol`) into `__init__`. That lets you swap behavior at runtime and pass lightweight fakes in unit tests without exploding your class hierarchy.",
          ],
        },
        code: {
          language: "python",
          snippet: `from typing import Protocol


class StorageBackend(Protocol):
    def save(self, key: str, value: str) -> None: ...


class MemoryStorage:
    def __init__(self) -> None:
        self.data: dict[str, str] = {}

    def save(self, key: str, value: str) -> None:
        self.data[key] = value


class ReportService:
    """Composes a StorageBackend rather than inheriting from it."""

    def __init__(self, storage: StorageBackend) -> None:
        self._storage = storage

    def publish(self, report_id: str, body: str) -> None:
        self._storage.save(report_id, body)


store = MemoryStorage()
service = ReportService(store)
service.publish("q1", "Revenue report")
print(store.data)`,
          explanation: {
            ar: "`ReportService` لا يرث من `MemoryStorage` بل يمتلك اعتمادية تتوافق مع `StorageBackend`، لذا يمكن تبديلها بسهولة بقاعدة بيانات أو تخزين سحابي لاحقًا.",
            en: "`ReportService` composes a `StorageBackend` instead of inheriting from `MemoryStorage`, making it trivial to swap in a database or cloud store later.",
          },
          expectedOutput: `{'q1': 'Revenue report'}`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن `super()` يستدعي الصنف الأب المباشر دائمًا",
          en: "Assuming `super()` always calls the direct parent class",
        },
        body: {
          ar: "في الوراثة المتعددة، يتبع `super()` الترتيب المحسوب في `cls.__mro__`. استدعاء `Parent.__init__(self)` مباشرةً بدل `super()` يكسر التسلسل التعاوني وقد ينفّذ الصنف المشترك مرّتَين.",
          en: "Under multiple inheritance, `super()` advances to the next class in `cls.__mro__`. Calling `Parent.__init__(self)` directly breaks cooperative chaining and can run the shared base twice.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الإفراط في الوراثة لنقل شيفرة مساعدة",
          en: "Using inheritance just to reuse helper methods",
        },
        body: {
          ar: "إذا لم تكن العلاقة «is-a» حقيقيةً (مثل وراثة `Order` من `list` أو `DatabaseClient`)، فاستخدم التركيب بتمرير الكائن كسمة خاصة داخل `__init__`.",
          en: "If the relationship is not a true 'is-a' (e.g., inheriting `Order` from `list` or `DatabaseClient`), use composition and hold the collaborator as a field.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تتبّع MRO في ماسة وراثة",
          en: "Exercise 1: Trace MRO in a diamond hierarchy",
        },
        prompt: {
          ar: "أنشئ أربعة أصناف `A` و`B(A)` و`C(A)` و`D(B, C)` مع دالة `log(self)` تطبع اسم الصنف ثم تستدعي `super().log()` (باستثناء `A`). اطبع `D.__mro__` وناتج `D().log()` وتأكّد أن `A` طُبعت مرّة واحدة فقط.",
          en: "Create four classes `A`, `B(A)`, `C(A)`, and `D(B, C)` with a `log(self)` method that prints its class name and calls `super().log()` (stopping at `A`). Print `D.__mro__` and the result of `D().log()`, confirming `A` runs once.",
        },
        hint: {
          ar: "توقّف عن استدعاء `super().log()` في `A` لأن `object` لا يملك تابع `log`.",
          en: "Stop calling `super().log()` inside `A` because `object` does not define `log`.",
        },
        solution: {
          language: "python",
          code: `class A:
    def log(self) -> None:
        print("A")


class B(A):
    def log(self) -> None:
        print("B")
        super().log()


class C(A):
    def log(self) -> None:
        print("C")
        super().log()


class D(B, C):
    def log(self) -> None:
        print("D")
        super().log()


print([c.__name__ for c in D.__mro__])
D().log()`,
          explanation: {
            ar: "تضمن خوارزمية C3 أن الترتيب هو `D -> B -> C -> A -> object` فتُنفَّذ `A` مرّة واحدة فقط.",
            en: "C3 linearization orders the hierarchy `D -> B -> C -> A -> object`, ensuring `A` executes exactly once.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: إعادة هيكلة خدمة باستخدام `Protocol` والتركيب",
          en: "Exercise 2: Decouple a service with `Protocol` and composition",
        },
        prompt: {
          ar: "عرّف بروتوكولًا `Formatter` يملك دالة `format(self, text: str) -> str`، وأنشئ منفّذَين `UpperFormatter` و`BracketFormatter` دون وراثة، ثم مرّرهما إلى صنف `Printer` عبر التركيب.",
          en: "Define a `Formatter` `Protocol` with `format(self, text: str) -> str`, create two unrelated implementations `UpperFormatter` and `BracketFormatter`, and inject them into a `Printer` class via composition.",
        },
        hint: {
          ar: "لا يحتاج `UpperFormatter` إلى كتابة `(Formatter)` في تعريفه كي يتوافق مع البروتوكول.",
          en: "`UpperFormatter` does not need to subclass `Formatter` to satisfy the protocol.",
        },
        solution: {
          language: "python",
          code: `from typing import Protocol


class Formatter(Protocol):
    def format(self, text: str) -> str: ...


class UpperFormatter:
    def format(self, text: str) -> str:
        return text.upper()


class BracketFormatter:
    def format(self, text: str) -> str:
        return f"[{text}]"


class Printer:
    def __init__(self, formatter: Formatter) -> None:
        self._formatter = formatter

    def show(self, text: str) -> None:
        print(self._formatter.format(text))


Printer(UpperFormatter()).show("sanad")
Printer(BracketFormatter()).show("sanad")`,
          explanation: {
            ar: "يمكن تبديل طريقة التنسيق بتمرير كائن مختلف فقط دون إنشاء أصناف فرعية من `Printer`.",
            en: "Formatting behavior changes cleanly by injecting a different collaborator — no `Printer` subclasses required.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `isinstance()` و`issubclass()` لدعم تعدّد الأشكال (Polymorphism) بدل `type(x) is Cls`.",
      "يتقدّم `super()` نحو الصنف التالي في `cls.__mro__` (C3 Linearization)، لا نحو الصنف الأب فقط.",
      "اختر `abc.ABC` عندما تريد عقدًا اسميًا ومنع الإنشاء وقت التشغيل، و`typing.Protocol` لعقود بنيوية مفكوكة الارتباط.",
      "فضّل التركيب (`has-a`) على الوراثة العميقة (`is-a`) لجعل الأنظمة أسهل في الاختبار والتغيير.",
    ],
    takeawaysEn: [
      "Use `isinstance()` and `issubclass()` instead of strict `type(x) is Cls` checks to preserve polymorphism.",
      "`super()` follows the next class in `cls.__mro__` (C3 linearization), not simply the lexical parent.",
      "Pick `abc.ABC` for nominal runtime-enforced contracts and `typing.Protocol` for decoupled structural subtyping.",
      "Prefer composition (`has-a`) over deep inheritance (`is-a`) for testable, flexible designs.",
    ],
    glossary: [
      {
        term: "MRO (C3 Linearization)",
        definition: {
          ar: "الترتيب الخطّي الحتمي الذي تحسبه Python للبحث عن السمات والتوابع في شجرة الوراثة المتعددة.",
          en: "The deterministic linear order computed by Python to resolve attribute and method lookups across inheritance hierarchies.",
        },
      },
      {
        term: "Abstract Base Class (ABC)",
        definition: {
          ar: "صنف مجرّد موروث من `abc.ABC` يفرض توابع `@abstractmethod` ويمنع إنشاء كائنات غير مكتملة.",
          en: "A base class inheriting from `abc.ABC` that declares `@abstractmethod` requirements and blocks incomplete instantiation.",
        },
      },
      {
        term: "`typing.Protocol`",
        definition: {
          ar: "آلية للتنميط البنيوي (PEP 544) تتحقق من وجود التوابع المطلوبة دون فرض الوراثة الصريحة.",
          en: "A structural subtyping construct (PEP 544) matching classes by required methods without explicit inheritance.",
        },
      },
      {
        term: "Composition",
        definition: {
          ar: "أسلوب تصميمي يبني السلوك عبر امتلاك كائنات متعاونة وتمريرها (`has-a`) بدل الوراثة منها (`is-a`).",
          en: "A design technique building behavior by holding and delegating to collaborating objects (`has-a`) instead of subclassing (`is-a`).",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Composition, ABCs, Protocols, and cooperative MRO in Python 3.12."""

from abc import ABC, abstractmethod
from typing import Protocol


class Exporter(Protocol):
    """Structural contract for output exporters."""

    def export(self, line: str) -> None: ...


class ConsoleExporter:
    def export(self, line: str) -> None:
        print(f"[EXPORT] {line}")


class Report(ABC):
    """Nominal base class enforcing a body rendering method."""

    def __init__(self, title: str) -> None:
        self.title = title

    @abstractmethod
    def render_body(self) -> str:
        """Return the report body text."""


class SummaryReport(Report):
    def render_body(self) -> str:
        return f"Summary for {self.title}"


class Publisher:
    """Composes an Exporter rather than inheriting from one."""

    def __init__(self, exporter: Exporter) -> None:
        self._exporter = exporter

    def publish(self, report: Report) -> None:
        self._exporter.export(report.render_body())


def main() -> None:
    report = SummaryReport("Unit 2")
    print(f"is Report={isinstance(report, Report)}")
    Publisher(ConsoleExporter()).publish(report)


if __name__ == "__main__":
    main()`,
    quiz: [
      {
        questionAr:
          "في Python، ما الصنف الذي تستدعيه دالة `super()` عند تنفيذها داخل وراثة متعددة؟",
        questionEn:
          "In Python multiple inheritance, which class does `super()` delegate to?",
        optionsAr: [
          "دائمًا أوّل صنف مذكور بين أقواس تعريف الصنف الحالي",
          "دائمًا الكائن الجذر `object`",
          "الصنف التالي في `MRO` (ترتيب C3) الخاص بالكائن الفعلي وقت التشغيل",
          "آخر صنف تم تعريفه في الملف",
        ],
        optionsEn: [
          "Always the first class listed in the current class's parentheses",
          "Always the root `object` class",
          "The next class in the runtime instance's MRO (C3 linearization)",
          "The last class defined in the module",
        ],
        answer: 2,
        explanationAr:
          "تحل Python `super()` ديناميكيًا بالانتقال إلى العنصر التالي في `type(self).__mro__` ما يمكّن الوراثة التعاونية.",
        explanationEn:
          "Python resolves `super()` dynamically to the next entry in `type(self).__mro__`, enabling cooperative multiple inheritance.",
      },
      {
        questionAr:
          "ما الفرق الجوهري بين `abc.ABC` و`typing.Protocol` عند تصميم واجهة في Python؟",
        questionEn:
          "What is the key difference between `abc.ABC` and `typing.Protocol`?",
        optionsAr: [
          "`ABC` يفرض وراثة صريحة (اسمي) ويمنع الإنشاء الناقص وقت التشغيل، بينما `Protocol` يطابق بنيويًا دون وراثة",
          "`Protocol` يرفع خطأ `TypeError` تلقائيًا في كل استدعاء وقت التشغيل",
          "لا يعمل `ABC` مع Python 3.12",
          "`Protocol` مخصّص فقط لدوال `@staticmethod`",
        ],
        optionsEn: [
          "`ABC` uses nominal inheritance and blocks incomplete instantiation at runtime, whereas `Protocol` uses structural matching without inheritance",
          "`Protocol` automatically raises `TypeError` on every call at runtime",
          "`ABC` is deprecated in Python 3.12",
          "`Protocol` can only declare `@staticmethod` functions",
        ],
        answer: 0,
        explanationAr:
          "يطابق `Protocol` الأصناف حسب توابعها دون الحاجة لتوريثه، في حين يفرض `ABC` عقدًا اسميًا يمنع إنشاء الأصناف الفرعية الناقصة.",
        explanationEn:
          "`Protocol` matches types structurally by method signatures with zero inheritance, while `ABC` enforces nominal subclassing at instantiation time.",
      },
      {
        questionAr:
          "أي تعبير يتحقق بأمان من دعم تعدّد الأشكال لكائن `admin` مع الصنف `User`؟",
        questionEn:
          "Which check properly supports polymorphism when testing if `admin` is a `User`?",
        optionsAr: [
          "`type(admin) is User`",
          "`admin.__name__ == 'User'`",
          "`issubclass(admin, User)`",
          "`isinstance(admin, User)`",
        ],
        optionsEn: [
          "`type(admin) is User`",
          "`admin.__name__ == 'User'`",
          "`issubclass(admin, User)`",
          "`isinstance(admin, User)`",
        ],
        answer: 3,
        explanationAr:
          "`isinstance(admin, User)` تعيد `True` لكائنات `User` وأصنافها الفرعية، بينما `issubclass` تُستدعى على الأصناف لا الكائنات.",
        explanationEn:
          "`isinstance(admin, User)` returns `True` for `User` and any subclass, whereas `issubclass` compares classes rather than instances.",
      },
      {
        questionAr:
          "لماذا يوصى بمبدأ «التركيب بدل الوراثة» (Composition over Inheritance)؟",
        questionEn: "Why is composition over inheritance commonly recommended?",
        optionsAr: [
          "لأن Python تمنع الوراثة لأكثر من مستوى واحد",
          "لتقليل الارتباط الهش وتسهيل تبديل السلوك وحقن الاعتماديات في الاختبارات",
          "لأن التركيب يلغي الحاجة إلى `__init__`",
          "لأنه يجعل الكائن غير قابل للتغيير تلقائيًا",
        ],
        optionsEn: [
          "Because Python forbids inheritance deeper than one level",
          "To reduce fragile coupling and make swapping dependencies easy in production and tests",
          "Because composition removes the need for `__init__`",
          "Because it automatically makes objects immutable",
        ],
        answer: 1,
        explanationAr:
          "امتلاك كائن متعاون (`has-a`) عبر حقن الاعتماديات يفك الارتباط بتفاصيل الأصناف الأساسية ويجعل الاختبار والتوسعة أبسط.",
        explanationEn:
          "Holding a collaborator (`has-a`) via dependency injection avoids fragile base-class coupling and simplifies testing and extension.",
      },
    ],
  },
  {
    slug: "python-modules-venv-packaging",
    titleAr:
      "الوحدات والحزم والبيئات الافتراضية والتغليف في Python: `sys.path`، `venv`، و`pyproject.toml`",
    titleEn:
      "Modules, Packages, `venv` & Packaging: `sys.path`, `__main__`, imports, `pip`, and `pyproject.toml`",
    summaryAr:
      "تنظيم مشاريع Python بشكل احترافي: الفرق بين الوحدة (Module) والحزمة (Package) وحزم الأسماء (PEP 420)، ومسار البحث `sys.path`، وحارس التشغيل `if __name__ == '__main__':`، والاستيراد المطلق مقابل النسبي، وعزل المشاريع عبر `python -m venv`، وإدارة الحزم بمعيار `pyproject.toml` الحديث (PEP 518 / PEP 621)، وتثبيت الإصدارات وأمن سلسلة التوريد.",
    summaryEn:
      "Structuring Python projects professionally: modules vs regular & namespace packages (PEP 420), how `sys.path` resolves imports, the `if __name__ == '__main__':` guard, absolute vs relative imports, isolated environments with `python -m venv`, modern metadata with `pip` and `pyproject.toml` (PEP 518 / PEP 621), dependency pinning, and supply-chain security.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/modules.html",
    prerequisitesAr: [
      "إلمام بتشغيل أوامر الطرفية (`python` أو `python3`) وتنظيم الملفات في مجلدات.",
      "معرفة أساسية بالدوال والأصناف في Python.",
    ],
    prerequisitesEn: [
      "Comfort running commands in a terminal and organizing files into folders.",
      "Basic understanding of Python functions and classes.",
    ],
    objectivesAr: [
      "التمييز بين الوحدة والحزمة العادية وحزمة الأسماء (PEP 420) وشرح كيف يبحث Python عبر `sys.path` و`sys.modules`.",
      "استخدام `if __name__ == '__main__':` لمنع الآثار الجانبية عند الاستيراد والاختيار الصحيح بين الاستيراد المطلق والنسبي.",
      "إنشاء بيئة افتراضية معزولة وتفعيلها باستخدام `python -m venv` وتثبيت الحزم بأمان عبر `pip`.",
      "إعداد ملف `pyproject.toml` أساسي وتطبيق ممارسات تثبيت الإصدارات وأمن سلسلة التوريد (Supply-Chain Security).",
    ],
    objectivesEn: [
      "Distinguish modules, regular packages, and namespace packages (PEP 420), and trace `sys.path` and `sys.modules`.",
      "Use `if __name__ == '__main__':` to prevent import-time side effects and choose correctly between absolute and relative imports.",
      "Create and activate isolated virtual environments using `python -m venv` and install packages safely with `pip`.",
      "Author a basic `pyproject.toml` and apply dependency pinning and supply-chain security practices.",
    ],
    explanationAr: [
      "تنظيم المشروع يبدأ من الفرق بين الوحدة والحزمة، ومسار البحث `sys.path` الذي يفسّر لماذا يعمل الاستيراد هنا ويفشل هناك، وحارس `if __name__ == '__main__'` الذي يفصل الاستيراد عن التنفيذ. الاستيراد المطلق أوضح من النسبي في أغلب المشاريع.",
      "البيئة الافتراضية `venv` تعزل تبعيات كل مشروع عن النظام وعن المشاريع الأخرى، و`pyproject.toml` هو إعلان المشروع الحديث: الاسم والإصدار والتبعيات وأدوات البناء في ملف واحد. من يتقن هذا الدرس لا يعاني «يعمل على جهازي» أبدًا.",
    ],
    explanationEn: [
      "Project organization starts with module versus package, the `sys.path` search path explaining why an import works here and fails there, and the `if __name__ == '__main__'` guard separating import from execution. Absolute imports are clearer than relative ones in most projects.",
      "A `venv` virtual environment isolates each project's dependencies from the system and from other projects, and `pyproject.toml` is the modern project declaration: name, version, dependencies, and build tools in one file. Master this lesson and you never suffer 'works on my machine'.",
    ],
    sections: [
      {
        title: {
          ar: "الوحدات والحزم وكيف يبحث `import` عبر `sys.path`",
          en: "Modules vs packages and how `import` searches `sys.path`",
        },
        paragraphs: {
          ar: [
            "**الوحدة (Module)** هي ببساطة أي ملف Python بامتداد `.py` يحتوي على تعريفات وتعليمات قابلة لإعادة الاستخدام. أما **الحزمة العادية (Regular Package)** فهي مجلد يجمع عدة وحدات ويحتوي على ملف **`__init__.py`** (قد يكون فارغًا أو يصدّر واجهة الحزمة العامة). ومنذ PEP 420 يدعم Python أيضًا **حزم الأسماء (Namespace Packages)** وهي مجلدات بلا `__init__.py` يمكن أن تمتد عبر أكثر من مسار.",
            "عند تنفيذ `import foo`، يفحص CPython أوّلًا ذاكرة التخزين المؤقت **`sys.modules`**؛ فإن لم تكن الوحدة محمّلة بعد، يبحث بالترتيب في الوحدات المدمجة ثم في قائمة المسارات **`sys.path`**: مجلد السكربت المشغَّل أوّلاً (أو المجلد الحالي في الوضع التفاعلي)، ثم المسارات في `PYTHONPATH`، ثم المكتبة القياسية ومجلد `site-packages`. هذا الترتيب يفسّر خطر تسمية ملفك باسم وحدة قياسية مثل `random.py` أو `json.py` لأن ملفك سيحجب (Shadow) الوحدة الرسمية!",
          ],
          en: [
            "A **module** is any `.py` file containing reusable definitions. A **regular package** is a directory containing an **`__init__.py`** file (empty or exposing a clean public API) that groups related modules. Since PEP 420, Python also supports **namespace packages** — directories without `__init__.py` that can even span multiple directories on disk.",
            "When executing `import foo`, CPython first checks the **`sys.modules`** cache. On a cache miss, it searches built-in modules and then **`sys.path`** in order: the script's directory (or working directory in the REPL), any `PYTHONPATH` entries, the standard library, and `site-packages`. That order is why naming your own file `random.py` or `json.py` dangerously **shadows** the standard library module.",
          ],
        },
        code: {
          language: "python",
          snippet: `import sys
from pathlib import Path

# Inspect the module search order used by import
for index, entry in enumerate(sys.path[:5]):
    print(f"{index}: {entry or '<cwd>'}")

# Check whether 'pathlib' is cached in sys.modules
print("pathlib cached:", "pathlib" in sys.modules)
print("pathlib file:", Path(sys.modules["pathlib"].__file__ or "").name)`,
          expectedOutput: "0: <cwd>\n1: /usr/lib/python3.12\n...\npathlib cached: True\npathlib file: pathlib.py\n(المسارات تختلف حسب جهازك؛ المهم ترتيب البحث)",
          explanation: {
            ar: "يُحمّل Python كل وحدة مرّةً واحدة فقط في `sys.modules` طوال عمر العملية لتجنّب إعادة تنفيذها في كل `import`.",
            en: "Python caches each imported module inside `sys.modules` so repeated imports reuse the same module object without re-executing it.",
          },
        },
        table: {
          title: {
            ar: "مقارنة الوحدات والحزم في Python 3.12",
            en: "Modules vs regular packages vs namespace packages",
          },
          headers: {
            ar: [
              "البنية",
              "الشكل على القرص",
              "يحتاج `__init__.py`؟",
              "الاستخدام الشائع",
            ],
            en: [
              "Structure",
              "On-disk layout",
              "Needs `__init__.py`?",
              "Common use",
            ],
          },
          rows: [
            {
              cellsAr: [
                "وحدة (Module)",
                "ملف `utils.py`",
                "لا",
                "ملف منطق واحد",
              ],
              cellsEn: [
                "Module",
                "`utils.py` file",
                "No",
                "Single self-contained file",
              ],
            },
            {
              cellsAr: [
                "حزمة عادية",
                "مجلد `app/` مع `__init__.py`",
                "نعم",
                "معظم التطبيقات والمكتبات",
              ],
              cellsEn: [
                "Regular package",
                "`app/` dir with `__init__.py`",
                "Yes",
                "Most apps and libraries",
              ],
            },
            {
              cellsAr: [
                "حزمة أسماء (PEP 420)",
                "مجلد بلا `__init__.py`",
                "لا",
                "حزم مقسّمة إلى إضافات متعددة",
              ],
              cellsEn: [
                "Namespace package (PEP 420)",
                "Dir without `__init__.py`",
                "No",
                "Plugin ecosystems split across distributions",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "حارس نقطة الدخول `if __name__ == '__main__':`",
          en: "Script entry points with `if __name__ == '__main__':`",
        },
        paragraphs: {
          ar: [
            "يُسنِد Python لكل وحدة متغيرًا مدمجًا اسمه **`__name__`**. عندما تشغّل الملف مباشرةً (`python app.py` أو `python -m pkg.app`) تصبح قيمة `__name__` هي **`'__main__'`**؛ أما عندما يُستورَد الملف نفسه من وحدة أخرى (`import app`) فتكون `__name__` مساويةً لاسم الوحدة الكامل (مثل `'pkg.app'`).",
            "بوضع منطق التشغيل والاختبار داخل `if __name__ == '__main__':` تضمن عدم تنفيذ آثار جانبية غير مقصودة (مثل فتح اتصال قاعدة بيانات أو طباعة مخرجات أو تشغيل حلقة خادم) عند استيراد الوحدة في الاختبارات أو في ملفات أخرى.",
          ],
          en: [
            "Python sets the built-in **`__name__`** attribute on every module. When you run a file directly (`python app.py` or `python -m pkg.app`), `__name__` equals **`'__main__'`**; when another module imports it, `__name__` equals its full module path (e.g., `'pkg.app'`).",
            "Guarding CLI or demo code behind `if __name__ == '__main__':` prevents unintended side effects (printing, network calls, or running servers) whenever the module is imported by tests or other code.",
          ],
        },
        code: {
          language: "python",
          snippet: `"""Reusable greeting module that also works as a CLI script."""


def build_greeting(name: str) -> str:
    return f"Welcome, {name}!"


def main() -> None:
    print(build_greeting("Sanad"))


if __name__ == "__main__":
    main()`,
          explanation: {
            ar: "عند استيراد `build_greeting` من ملف اختبار، لا تُستدعى `main()`؛ وعند تشغيل الملف مباشرةً تعمل `main()` فورًا.",
            en: "Importing `build_greeting` from a test suite does not invoke `main()`, while running the script directly executes `main()`.",
          },
          expectedOutput: `Welcome, Sanad!`,
        },
      },
      {
        title: {
          ar: "الاستيراد المطلق مقابل الاستيراد النسبي (Absolute vs Relative Imports)",
          en: "Absolute vs relative imports",
        },
        paragraphs: {
          ar: [
            "**الاستيراد المطلق (Absolute Import)** يكتب المسار الكامل بدءًا من الجذر الموجود في `sys.path` مثل `from sanad_app.services import auth`. يوصي **PEP 8** بالاستيراد المطلق افتراضيًا لأنه أوضح عند القراءة ولا ينكسر عند نقل الملفات.",
            "أما **الاستيراد النسبي (Relative Import)** فيستخدم النقاط للإشارة إلى الحزمة الحالية (`.`) أو الحزمة الأب (`..`) مثل `from .helpers import slugify`. ينجح الاستيراد النسبي فقط عندما تُحمَّل الوحدة كجزء من حزمة (عبر `python -m pkg.module`). تشغيل الملف مباشرةً عبر `python pkg/module.py` يجعل `__package__` فارغةً ويرفع `ImportError: attempted relative import with no known parent package`.",
          ],
          en: [
            "**Absolute imports** specify the full path from a `sys.path` root, such as `from sanad_app.services import auth`. **PEP 8** recommends absolute imports by default because they are easier to read and produce clearer error messages.",
            "**Relative imports** use leading dots to refer to the current (`.`) or parent (`..`) package, such as `from .helpers import slugify`. They only work when the module is executed as part of a package (`python -m pkg.module`). Running `python pkg/module.py` directly leaves `__package__` empty and raises `ImportError: attempted relative import with no known parent package`.",
          ],
        },
        code: {
          language: "python",
          snippet: `# Example package layout:
# src/
#   academy/
#     __init__.py
#     models.py
#     services.py

# Preferred (PEP 8): absolute import
from academy.models import Course

# Valid inside academy/services.py ONLY when run as part of the package:
# from .models import Course
# Run via: python -m academy.services`,
          expectedOutput: "لا خرج عند الاستيراد الناجح؛ يصبح Course متاحًا:\n>>> Course\n<class 'academy.models.Course'>",
          explanation: {
            ar: "شغّل دائمًا الوحدات الداخلية في حزمتك عبر `python -m package.module` حتى يتعرّف Python على الحزمة الأب.",
            en: "Always invoke internal package modules with `python -m package.module` so Python resolves package context cleanly.",
          },
        },
      },
      {
        title: {
          ar: "عزل المشاريع باستخدام البيئات الافتراضية (`python -m venv`)",
          en: "Isolating projects with virtual environments (`python -m venv`)",
        },
        paragraphs: {
          ar: [
            "لا تثبّت اعتماديات مشاريعك على Python العالمي للنظام! اختلاف إصدارات المكتبات بين مشروعَين سيؤدي حتمًا إلى تعارضات (كما أن أنظمة Linux الحديثة تحمي Python النظام عبر **PEP 668** وتمنع `pip install` العالمي).",
            "توفّر Python الوحدة القياسية **`venv`** لإنشاء بيئة معزولة لكل مشروع تحوي مفسّرها ومجلد `site-packages` الخاص بها. أنشئ البيئة مرّةً واحدة بـ **`python -m venv .venv`** ثم فعّلها وأضف `.venv/` إلى `.gitignore` حتى لا تُرفَع آلاف الملفات الثنائية إلى المستودع.",
          ],
          en: [
            "Never install project dependencies into the global system Python. Conflicting library versions across projects will quickly break things — and modern Linux distributions actively enforce **PEP 668** (`externally-managed-environment`) to protect system packages.",
            "Python ships **`venv`** in the standard library to create lightweight, isolated environments with their own `site-packages`. Create it once with **`python -m venv .venv`**, activate it, and always add `.venv/` to `.gitignore`.",
          ],
        },
        code: {
          language: "bash",
          snippet: `# Create an isolated virtual environment inside .venv
python3 -m venv .venv

# Activate on Linux / macOS
source .venv/bin/activate

# Activate on Windows (PowerShell)
# .venv\\Scripts\\Activate.ps1

# Upgrade pip inside the active venv using python -m pip
python -m pip install --upgrade pip`,
          expectedOutput: "$ python3 -m venv .venv\n$ source .venv/bin/activate\n(.venv) $ python -m pip install --upgrade pip\nSuccessfully installed pip-<version>\n(يظهر (.venv) في بداية الموجّه دليلًا على التفعيل)",
          explanation: {
            ar: "استخدام `python -m pip` يضمن أن `pip` يثبّت الحزم في المفسّر النشط نفسه دون أي التباس بين إصدارات Python متعددة على الجهاز.",
            en: "Invoking `python -m pip` guarantees packages install into the exact Python interpreter you expect, avoiding PATH mismatches.",
          },
        },
      },
      {
        title: {
          ar: "أداة `pip` والمعيار الحديث `pyproject.toml` (PEP 518 / PEP 621)",
          en: "`pip` and modern packaging with `pyproject.toml` (PEP 518 / PEP 621)",
        },
        paragraphs: {
          ar: [
            "استُبدلت ملفات الإعداد القديمة المتفرّقة (`setup.py` و`setup.cfg`) بملف قياسي موحّد هو **`pyproject.toml`** (وفق PEP 518 وPEP 621). يصف قسم `[build-system]` أداة البناء مثل `hatchling` أو `setuptools`، بينما يصف `[project]` الاسم والإصدار والحد الأدنى لـ Python والاعتماديات.",
            "أثناء التطوير، يمكنك تثبيت مشروعك في الوضع القابل للتعديل عبر **`python -m pip install -e '.[dev]'`** فتظهر تعديلاتك فورًا دون إعادة التثبيت، وتفصل أدوات التطوير (مثل `pytest` و`ruff`) عن اعتماديات التشغيل الإنتاجي.",
          ],
          en: [
            "Legacy scattered config files (`setup.py`, `setup.cfg`) have been standardized into a single **`pyproject.toml`** file (PEP 518 / PEP 621). `[build-system]` declares the build backend (e.g., `hatchling` or `setuptools`), while `[project]` holds metadata, Python version constraints, and runtime dependencies.",
            "During development, **`python -m pip install -e '.[dev]'`** performs an editable install so code edits take effect immediately while keeping dev tools (`pytest`, `ruff`) separate from production dependencies.",
          ],
        },
        code: {
          language: "toml",
          snippet: `[build-system]
requires = ["hatchling>=1.25"]
build-backend = "hatchling.build"

[project]
name = "sanad-sample"
version = "0.1.0"
description = "Sample Python 3.12 package"
requires-python = ">=3.12"
dependencies = [
    "httpx>=0.27,<1.0",
]

[project.optional-dependencies]
dev = [
    "pytest>=8.0",
    "ruff>=0.6",
]`,
          expectedOutput: "لا خرج؛ عند البناء يقرأ pip الملف فيثبّت:\nhttpx>=0.27,<1.0\nومع [dev]: pytest>=8.0, ruff>=0.6\nويشترط Python >=3.12",
          explanation: {
            ar: "تُحدَّد اعتماديات التشغيل في `dependencies` بمدى متوافق، بينما تُفصل أدوات الفحص والاختبار تحت `[project.optional-dependencies]`.",
            en: "Runtime packages live under `dependencies` with safe version bounds, while testing and linting tools stay isolated under optional `dev` dependencies.",
          },
        },
      },
      {
        title: {
          ar: "تثبيت الإصدارات وأمن سلسلة التوريد (Dependency Pinning & Security)",
          en: "Dependency pinning and supply-chain security",
        },
        paragraphs: {
          ar: [
            "في المكتبات القابلة لإعادة الاستخدام نستخدم نطاقات إصدارات مرنة في `pyproject.toml` (مثل `httpx>=0.27,<1.0`). أما في **التطبيقات النهائية (Deployable Apps)** فيجب **تثبيت الإصدارات بدقّة (Exact Pinning)** عبر ملف قفل (Lockfile) أو `pip freeze > requirements.txt` كي تحصل بيئة الإنتاج وبيئة التطوير على الشيفرة نفسها بالبايت.",
            "ولأن الحزم الخارجية تنفّذ شيفرة داخل جهازك وخادمك، فإن أمن سلسلة التوريد أمر غير قابل للتفاوض.",
          ],
          en: [
            "Reusable libraries declare compatible version ranges in `pyproject.toml` (e.g., `httpx>=0.27,<1.0`). **Deployable applications**, however, must **pin exact versions** via a lockfile or `pip freeze > requirements.txt` so CI and production install the exact same code every time.",
            "Because third-party packages execute arbitrary code on your machine and servers, treating package hygiene as a security boundary is essential.",
          ],
        },
        callout: {
          kind: "security",
          title: {
            ar: "تنبيه أمني: حماية سلسلة التوريد في Python",
            en: "Security callout: Python supply-chain hygiene",
          },
          body: {
            ar: "تحقّق دائمًا من تهجئة اسم الحزمة قبل تثبيتها لتجنّب هجمات **Typosquatting** (مثل `reqeusts` بدل `requests`). استخدم `pip install --require-hashes -r requirements.txt` للتحقق من البصمات التشفيرية، ولا تشغّل `sudo pip install` أبدًا، وراجع الثغرات دوريًا بأدوات فحص مثل `pip-audit`.",
            en: "Double-check package names to avoid **typosquatting** attacks (e.g., `reqeusts` instead of `requests`). Verify cryptographic integrity with `pip install --require-hashes -r requirements.txt`, never run `sudo pip install`, and audit installed dependencies regularly with tools like `pip-audit`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حجب وحدات المكتبة القياسية (Module Shadowing)",
          en: "Shadowing standard-library modules with your filenames",
        },
        body: {
          ar: "تسمية ملفك `json.py` أو `random.py` أو `email.py` تجعل `sys.path[0]` يحمّل ملفك بدل مكتبة Python الرسمية، فتنكسر مكتبات أخرى بصمت أو ترفع `AttributeError` غامضًا.",
          en: "Naming a file `json.py`, `random.py`, or `email.py` makes Python import your script instead of the standard library, causing confusing `AttributeError` failures.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "رفع `.venv/` إلى مستودع Git",
          en: "Committing `.venv/` into Git",
        },
        body: {
          ar: "البيئات الافتراضية غير قابلة للنقل بين أنظمة التشغيل ومليئة بملفات ثنائية ضخمة. أضف `.venv/` إلى `.gitignore` واحفظ فقط `pyproject.toml` وملف القفل.",
          en: "Virtual environments are platform-specific and bloated with binaries. Always put `.venv/` in `.gitignore` and commit only `pyproject.toml` plus your lockfile.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إنشاء بيئة افتراضية وتثبيت إصدارات مقفَلة",
          en: "Exercise 1: Create a venv and capture pinned dependencies",
        },
        prompt: {
          ar: "اكتب أوامر الطرفية اللازمة لإنشاء بيئة افتراضية `.venv`، وتفعيلها على Linux/macOS، وترقية `pip`، وتوليد ملف `requirements.txt` يحتوي على الإصدارات المثبّتة بدقة.",
          en: "Write the terminal commands to create a `.venv` virtual environment, activate it on Linux/macOS, upgrade `pip`, and export exact pinned versions into `requirements.txt`.",
        },
        hint: {
          ar: "استخدم `python3 -m venv` و`python -m pip freeze > requirements.txt`.",
          en: "Use `python3 -m venv` and `python -m pip freeze > requirements.txt`.",
        },
        solution: {
          language: "bash",
          code: `python3 -m venv .venv
source .venv/bin/activate
python -m pip install --upgrade pip
python -m pip freeze > requirements.txt`,
          explanation: {
            ar: "يُنشئ `pip freeze` قائمة دقيقة بصيغة `package==version` مناسبة لبناء صور إنتاجية قابلة للتكرار.",
            en: "`pip freeze` outputs exact `package==version` pins suitable for reproducible builds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: وحدة قابلة لإعادة الاستخدام مع حارس `__main__`",
          en: "Exercise 2: Reusable module with a `__main__` guard",
        },
        prompt: {
          ar: "اكتب وحدة `text_stats.py` توفّر دالة `word_count(text: str) -> int` مع docstring، وأضف حارس `if __name__ == '__main__':` يطبع عدد كلمات جملة تجريبية عند التشغيل المباشر فقط.",
          en: "Write a module `text_stats.py` providing `word_count(text: str) -> int` with a docstring, plus an `if __name__ == '__main__':` block that prints the word count of a sample sentence only when executed directly.",
        },
        hint: {
          ar: "استخدم `len(text.split())` لحساب الكلمات المفصولة بمسافات بيضاء.",
          en: "Use `len(text.split())` to count whitespace-separated words.",
        },
        solution: {
          language: "python",
          code: `"""Simple text statistics helpers."""


def word_count(text: str) -> int:
    """Return the number of whitespace-separated words in text."""
    return len(text.split())


def main() -> None:
    sample = "Python modules keep code organized"
    print(f"Words: {word_count(sample)}")


if __name__ == "__main__":
    main()`,
          explanation: {
            ar: "عند استيراد `word_count` من اختبار `pytest`، لن تُطبع عبارة `Words:` لأن `__name__` لن يساوي `'__main__'`.",
            en: "Importing `word_count` from `pytest` produces no stdout because `__name__` is `'text_stats'`, not `'__main__'`.",
          },
        },
      },
    ],
    takeawaysAr: [
      "يتحقق Python من `sys.modules` ثم يبحث في `sys.path`؛ لا تسمّ ملفاتك بأسماء وحدات قياسية.",
      "ضع منطق التشغيل داخل `if __name__ == '__main__':` لمنع الآثار الجانبية عند الاستيراد.",
      "فضّل الاستيراد المطلق وفق PEP 8، وشغّل الحزم عبر `python -m pkg.mod` عند استخدام الاستيراد النسبي.",
      "اعزل كل مشروع بـ `python -m venv .venv`، وعرّفه بـ `pyproject.toml`، وثبّت الإصدارات وافحص أمن الحزم.",
    ],
    takeawaysEn: [
      "Python checks `sys.modules` then walks `sys.path`; never shadow standard-library module names.",
      "Guard entry-point logic with `if __name__ == '__main__':` to prevent import-time side effects.",
      "Prefer absolute imports (PEP 8), and run packages with `python -m pkg.mod` when using relative imports.",
      "Isolate every project with `python -m venv .venv`, configure metadata in `pyproject.toml`, pin versions, and audit dependencies.",
    ],
    glossary: [
      {
        term: "`sys.path`",
        definition: {
          ar: "قائمة المسارات التي يبحث فيها Python بالترتيب عند تنفيذ عبارة `import`.",
          en: "The ordered list of directory paths Python searches when resolving an `import` statement.",
        },
      },
      {
        term: "Namespace Package (PEP 420)",
        definition: {
          ar: "حزمة Python لا تتطلب ملف `__init__.py` ويمكن أن تتوزع ملفاتها عبر عدة مجلدات.",
          en: "A Python package without an `__init__.py` file whose submodules can span multiple directories.",
        },
      },
      {
        term: "Virtual Environment (`venv`)",
        definition: {
          ar: "بيئة معزولة لكل مشروع تحوي مفسّرها ومكتباتها الخاصة لمنع تعارض الإصدارات.",
          en: "An isolated per-project directory containing its own interpreter and `site-packages` to prevent version conflicts.",
        },
      },
      {
        term: "`pyproject.toml`",
        definition: {
          ar: "الملف القياسي الحديث (PEP 518 / PEP 621) لتعريف نظام البناء وبيانات الحزمة واعتمادياتها.",
          en: "The standard modern configuration file (PEP 518 / PEP 621) declaring build backends, package metadata, and dependencies.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Inspecting module metadata and __name__ guard in Python 3.12."""

import sys


def describe_runtime() -> dict[str, object]:
    """Return non-sensitive summary information about the active interpreter."""
    return {
        "module_name": __name__,
        "python_version": f"{sys.version_info.major}.{sys.version_info.minor}",
        "in_venv": sys.prefix != sys.base_prefix,
        "cached_modules": len(sys.modules),
    }


def main() -> None:
    info = describe_runtime()
    for key, value in info.items():
        print(f"{key}: {value}")


if __name__ == "__main__":
    main()`,
    quiz: [
      {
        questionAr:
          "ما قيمة المتغير `__name__` داخل ملف `utils.py` عندما يُستورَد عبر `import utils`؟",
        questionEn:
          "What is the value of `__name__` inside `utils.py` when it is imported via `import utils`?",
        optionsAr: [
          "`'__main__'`",
          "`'__init__'`",
          "`'sys.modules'`",
          "`'utils'`",
        ],
        optionsEn: [
          "`'__main__'`",
          "`'__init__'`",
          "`'sys.modules'`",
          "`'utils'`",
        ],
        answer: 3,
        explanationAr:
          "تكون `__name__` مساويةً لـ `'__main__'` فقط عند تشغيل الملف مباشرةً، بينما تأخذ اسم الوحدة عند استيرادها.",
        explanationEn:
          "`__name__` is `'__main__'` only when a module runs as the top-level script; when imported it holds the module's name.",
      },
      {
        questionAr:
          "ماذا يحدث عند تشغيل ملف يستخدم استيرادًا نسبيًا (`from .models import User`) بالأمر `python pkg/service.py`؟",
        questionEn:
          "What happens if you run a file containing `from .models import User` via `python pkg/service.py`?",
        optionsAr: [
          "يعمل دائمًا دون أي مشكلة",
          "يرفع `ImportError: attempted relative import with no known parent package` لأن الملف لم يُشغَّل عبر `python -m pkg.service`",
          "ينشئ ملف `__init__.py` تلقائيًا في المجلد",
          "يحذف `sys.path[0]` ويعيد تشغيل المفسّر",
        ],
        optionsEn: [
          "It always succeeds automatically",
          "It raises `ImportError: attempted relative import with no known parent package` because it was not run with `python -m pkg.service`",
          "Python automatically generates an `__init__.py` file",
          "Python deletes `sys.path[0]` and restarts",
        ],
        answer: 1,
        explanationAr:
          "تحتاج الاستيرادات النسبية إلى معرفة الحزمة الأب، وهو ما يتوفر عند تشغيل الوحدة بـ `python -m pkg.service`.",
        explanationEn:
          "Relative imports require package context, which is provided when invoking the module with `python -m pkg.service`.",
      },
      {
        questionAr:
          "ما الملف القياسي الحديث لتعريف بيانات الحزمة واعتمادياتها ونظام البناء في Python (PEP 518 / PEP 621)؟",
        questionEn:
          "Which file is the modern standard for build config, metadata, and dependencies in Python (PEP 518 / PEP 621)?",
        optionsAr: [
          "`package.json`",
          "`manifest.ini`",
          "`pyproject.toml`",
          "`modules.yaml`",
        ],
        optionsEn: [
          "`package.json`",
          "`manifest.ini`",
          "`pyproject.toml`",
          "`modules.yaml`",
        ],
        answer: 2,
        explanationAr:
          "يوحّد `pyproject.toml` تعريف `[build-system]` و`[project]` والاعتماديات الاختيارية في ملف واحد قياسي.",
        explanationEn:
          "`pyproject.toml` unifies `[build-system]`, `[project]` metadata, and optional dependency groups in one standard file.",
      },
      {
        questionAr:
          "أيّ من الممارسات التالية تعزّز أمن سلسلة التوريد عند تثبيت حزم Python؟",
        questionEn:
          "Which practice strengthens supply-chain security when installing Python dependencies?",
        optionsAr: [
          "تثبيت الإصدارات بدقة والتحقق من البصمات (`--require-hashes`) وتجنّب `sudo pip install` والتحقق من تهجئة أسماء الحزم",
          "تثبيت أحدث إصدار دائمًا دون أي تثبيت أو فحص في بيئة الإنتاج",
          "رفع مجلد `.venv/` إلى مستودع Git العام",
          "تجاهل تحذيرات Typosquatting طالما أن الحزمة تُثبَّت بسرعة",
        ],
        optionsEn: [
          "Pinning versions, verifying hashes (`--require-hashes`), avoiding `sudo pip install`, and double-checking package names",
          "Always installing unpinned latest versions directly in production",
          "Committing `.venv/` directly to a public Git repository",
          "Ignoring typosquatting checks as long as installation succeeds quickly",
        ],
        answer: 0,
        explanationAr:
          "تثبيت الإصدارات والتحقق من البصمات التشفيرية وفحص الأسماء وتجنّب `sudo pip install` هي ركائز أساسية لأمن سلسلة التوريد.",
        explanationEn:
          "Exact pinning, hash verification, careful spelling checks, and never running `sudo pip install` protect against supply-chain attacks.",
      },
    ],
  },
];
