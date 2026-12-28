import type { CourseLesson } from "@/data/course-types";

export const pythonUnit2Part3: CourseLesson[] = [
  {
    slug: "python-iterators-generators-decorators",
    titleAr:
      "المكرّرات والمولّدات والمزخرفات (`Iterators`, `Generators`, `Decorators`)",
    titleEn: "Iterators, generators, and decorators in Python",
    summaryAr:
      "فهم الأدوات التعبيرية الأقوى في Python لكتابة شيفرة كسولة وموفّرة للذاكرة وقابلة لإعادة الاستخدام: بروتوكول التكرار (`__iter__`/`__next__`)، المولّدات (`yield` و`yield from`)، `itertools`، المزخرفات (`@functools.wraps`)، والمزخرفات ذات المعاملات مع `@lru_cache`.",
    summaryEn:
      "Master Python's expressive abstractions for lazy, reusable code: the iterator protocol (`__iter__`/`__next__`), generators (`yield`, `yield from`), `itertools`, decorators with `@functools.wraps`, parameterized decorators, and `@lru_cache`.",
    duration: "60 دقيقة",
    source: "https://docs.python.org/3/howto/functional.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتقان الدوال والإغلاقات (closures) والـ`comprehensions`.",
      "فهم أساسيات الأصناف (OOP) في Python.",
    ],
    prerequisitesEn: [
      "Comfort with functions, closures, and comprehensions.",
      "Familiarity with Python classes and special methods.",
    ],
    objectivesAr: [
      "بناء كائن قابل للتكرار (Iterable) ومكرّر (Iterator) باستخدام `__iter__` و`__next__` و`StopIteration`.",
      "استخدام `yield` و`yield from` لإنشاء خطوط معالجة كسولة تستهلك ذاكرة ثابتة `O(1)` مع الملفات الضخمة.",
      "استخدام `itertools` (`islice`, `chain`, `groupby`) بدل بناء قوائم وسطية ضخمة.",
      "كتابة Decorator يحافظ على بيانات الدالة الأصلية بـ`@functools.wraps` وتوظيف `@lru_cache` للتسريع.",
    ],
    objectivesEn: [
      "Implement the iterator protocol using `__iter__`, `__next__`, and `StopIteration`.",
      "Build lazy generator pipelines with `yield` and `yield from` for `O(1)` memory streaming.",
      "Combine `itertools` helpers (`islice`, `chain`, `groupby`) without materializing giant intermediate lists.",
      "Write metadata-preserving decorators with `@functools.wraps` and memoize pure functions with `@lru_cache`.",
    ],
    explanationAr: [
      "بروتوكول التكرار `__iter__` و`__next__` هو ما يجعل `for` تعمل على أي شيء، والمولدات بـ`yield` تنتج القيم كسولًا واحدة تلو الأخرى بذاكرة ثابتة مهما كبرت البيانات، مع `yield from` للتفويض و`itertools` لأدوات تركيب جاهزة.",
      "المزخرف دالة تلفّ دالة: تضيف قياسًا أو تخزينًا مؤقتًا أو تحققًا دون لمس جسمها، مع `@functools.wraps` لحفظ هويتها، ومزخرفات ذات معاملات و`@lru_cache` للنتائج المتكررة. هذه أقوى أدوات Python التعبيرية، وتُستخدم باعتدال مقروء.",
    ],
    explanationEn: [
      "The iteration protocol `__iter__` and `__next__` is what makes `for` work on anything, and generators with `yield` produce values lazily one at a time in constant memory however large the data, with `yield from` for delegation and `itertools` for ready composition tools.",
      "A decorator is a function wrapping a function: adding timing, caching, or validation without touching its body, with `@functools.wraps` preserving identity, parameterized decorators, and `@lru_cache` for repeated results. These are Python's most expressive tools, used with readable moderation.",
    ],
    sections: [
      {
        title: {
          ar: "بروتوكول التكرار والمولّدات (`yield`)",
          en: "The iterator protocol and lazy generators (`yield`)",
        },
        paragraphs: {
          ar: [
            "عندما تكتب `for x in obj:` يستدعي Python داخليًا `iter(obj)` للحصول على مكرّر، ثم يستدعي `next(it)` في كل خطوة حتى يُطلق استثناء **`StopIteration`**. كتابة صنف يدوي ينفّذ `__iter__` و`__next__` ممتعة للتعلّم، لكن **المولّدات (`yield`)** تعطيك النتيجة نفسها بربع الشيفرة!",
            "المولّد لا يحسب كل العناصر دفعةً واحدة مثل `list`؛ بل **يعلّق حالته المحلية** عند `yield` ويستأنف من السطر التالي عند طلب العنصر القادم. لذلك فإن معالجة ملف سجلّات حجمه 10GB بـgenerator expression تستهلك كيلوبايتات فقط بدل تعطل الذاكرة.",
          ],
          en: [
            "Every `for x in obj:` loop calls `iter(obj)` to obtain an iterator, then repeatedly calls `next(it)` until **`StopIteration`** is raised. Implementing `__iter__`/`__next__` manually teaches the protocol, while **generator functions (`yield`)** express the same behavior in a fraction of the code.",
            "Unlike a `list`, a generator computes values **lazily on demand**, suspending its local frame at each `yield` and resuming on the next `next()` call—processing multi-gigabyte log files with constant `O(1)` memory.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from itertools import islice

def fibonacci():
    a, b = 0, 1
    while True:
        yield a
        a, b = b, a + b

# نستهلك فقط أول 8 أرقام من تسلسل لا نهائي!
print(list(islice(fibonacci(), 8)))  # [0, 1, 1, 2, 3, 5, 8, 13]

# مقارنة الذاكرة بين list comprehension وgenerator expression
nums_list = [x * x for x in range(100_000)]     # تُخزَّن كاملةً في الذاكرة
nums_gen = (x * x for x in range(100_000))      # كائن كسول يحسب عنصرًا بعنصر
print(sum(nums_gen))`,
          expectedOutput: "[0, 1, 1, 2, 3, 5, 8, 13]\n333328333350000",
          explanation: {
            ar: "المولّد اللانهائي `fibonacci()` يعمل بأمان تام مع `islice()` لأنه لا يحسب إلا العناصر المطلوبة فقط.",
            en: "An infinite generator like `fibonacci()` is completely safe with `islice()` because values are computed on demand.",
          },
        },
      },
      {
        title: {
          ar: "المزخرفات (`Decorators`) و`@functools.wraps` و`@lru_cache`",
          en: "Decorators, `@functools.wraps`, and `@lru_cache`",
        },
        paragraphs: {
          ar: [
            "المزخرف (**Decorator**) هو دالة تستقبل دالة أخرى وتُعيد دالة مغلَّفة تضيف سلوكًا مشتركًا مثل تسجيل الأداء (timing)، التحقق من الصلاحيات، أو إعادة المحاولة. استخدم دائمًا **`@functools.wraps(func)`** داخل الغلاف كي لا تضيع `__name__` و`__doc__` وتلميحات الأنواع للدالة الأصلية!",
            "وفي المكتبة القياسية `functools` يوفّر **`@lru_cache(maxsize=128)`** تخزينًا مؤقتًا تلقائيًا لنتائج الدوال النقية ذات المعاملات القابلة للتجزئة (hashable)، مما يحوّل حسابات متكررة بطيئة إلى زمن `O(1)`.",
          ],
          en: [
            "A **decorator** wraps a function to layer cross-cutting behavior—timing, logging, retries, or access checks—without duplicating logic. Always annotate the wrapper with **`@functools.wraps(func)`** so `__name__`, `__doc__`, and introspection metadata survive.",
            "`functools.lru_cache(maxsize=128)` automatically memoizes pure functions with hashable arguments, eliminating redundant recomputation cleanly.",
          ],
        },
        code: {
          language: "Python",
          snippet: `import functools
import time

def timed(func):
    @functools.wraps(func)
    def wrapper(*args, **kwargs):
        start = time.perf_counter()
        result = func(*args, **kwargs)
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"{func.__name__} took {elapsed_ms:.3f} ms")
        return result
    return wrapper

@timed
@functools.lru_cache(maxsize=64)
def fib(n: int) -> int:
    if n < 2:
        return n
    return fib(n - 1) + fib(n - 2)

print(fib(30))`,
          expectedOutput: "fib took <زمن صغير> ms\n832040\n(الزمن يختلف حسب الجهاز؛ القيمة ثابتة)",
          explanation: {
            ar: "`@functools.wraps(func)` تحافظ على اسم الدالة الحقيقي `fib` عند الطباعة داخل `timed`.",
            en: "`@functools.wraps(func)` preserves `func.__name__` (`fib`) inside `timed` and debugging tools.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "محاولة تكرار مولّد (Generator) مرتين",
          en: "Iterating over the same generator twice",
        },
        body: {
          ar: "المولّد يُستهلك **مرة واحدة فقط**! بعد انتهاء الحلقة الأولى يصبح فارغًا وتعود الحلقة الثانية بصفر عناصر. إن احتجت البيانات مرتين، خزّنها في `list` أو أعد استدعاء دالة المولّد.",
          en: "A generator is single-pass and exhausts after one iteration. Re-invoke the generator function or materialize a `list` if you need multiple passes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين عملي: مولّد يقرأ دفعات (`chunked`)",
          en: "Hands-on exercise: build a lazy `chunked(iterable, size)` generator",
        },
        prompt: {
          ar: "اكتب دالة مولّدة `chunked(iterable, size)` تقسّم أي تسلسل إلى دفعات بحجم `size` باستخدام `itertools.islice` دون تحميل كامل التسلسل في الذاكرة.",
          en: "Write a generator `chunked(iterable, size)` yielding batches of length `size` using `itertools.islice` lazily.",
        },
        hint: {
          ar: "حوّل `iterable` إلى `it = iter(iterable)` ثم كرّر `batch = tuple(islice(it, size))` حتى تصبح فارغة.",
          en: "Wrap `it = iter(iterable)` and yield `tuple(islice(it, size))` in a loop until empty.",
        },
        solution: {
          language: "Python",
          code: `from itertools import islice

def chunked(iterable, size: int):
    if size <= 0:
        raise ValueError("size must be positive")
    it = iter(iterable)
    while batch := tuple(islice(it, size)):
        yield batch

print(list(chunked(range(10), 3)))  # [(0,1,2), (3,4,5), (6,7,8), (9,)]`,
          explanation: {
            ar: "يُنتج `chunked` كل دفعة عند الطلب فقط ويعمل مع أي iterable بما فيها الملفات الضخمة.",
            en: "`chunked` yields each batch on demand and works on any iterable, including file streams.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم المولّدات (`yield`) وgenerator expressions لمعالجة البيانات الكبيرة بذاكرة ثابتة `O(1)`.",
      "المولّد يُستهلك مرة واحدة فقط؛ استخدم `list` إذا احتجت التكرار أكثر من مرة.",
      "أضف `@functools.wraps(func)` في كل Decorator للحفاظ على هوية الدالة الأصلية.",
      "`@lru_cache` تسرّع الدوال النقية ذات المعاملات القابلة للتجزئة تلقائيًا.",
    ],
    takeawaysEn: [
      "Use `yield` generators and generator expressions to stream huge datasets in `O(1)` memory.",
      "Generators are single-pass iterators; convert to a list when re-iteration is needed.",
      "Always decorate wrappers with `@functools.wraps(func)` to preserve metadata.",
      "Apply `@lru_cache` to memoize pure functions with hashable arguments.",
    ],
    glossary: [
      {
        term: "Generator",
        definition: {
          ar: "دالة تحتوي على `yield` وتعيد كائن مكرّر كسول يعلّق ويستأنف حالته عند كل عنصر.",
          en: "A function using `yield` that returns a lazy iterator suspending and resuming execution per item.",
        },
      },
    ],
    code: `import functools
from itertools import islice

def require_positive(func):
    @functools.wraps(func)
    def wrapper(n: int):
        if n < 0:
            raise ValueError("n must be >= 0")
        return func(n)
    return wrapper

@require_positive
@functools.lru_cache(maxsize=64)
def square(n: int) -> int:
    return n * n

def squares(limit: int):
    for i in range(limit):
        yield square(i)

print("First 6:", list(islice(squares(100), 6)))`,
    quiz: [
      {
        questionAr:
          "ما الاستثناء الذي يوقِف حلقة `for` عند انتهاء المكرّر (Iterator)؟",
        questionEn:
          "Which exception signals the end of a Python iterator inside a `for` loop?",
        optionsAr: [
          "`IndexError`",
          "`KeyError`",
          "`StopIteration`",
          "`EOFError`",
        ],
        optionsEn: [
          "`IndexError`",
          "`KeyError`",
          "`StopIteration`",
          "`EOFError`",
        ],
        answer: 2,
        explanationAr:
          "يطلق `next()` استثناء `StopIteration` عندما لا تتبقى عناصر، فتنهي `for` التكرار بهدوء.",
        explanationEn:
          "`next()` raises `StopIteration` when exhausted, which `for` loops catch cleanly to terminate.",
      },
      {
        questionAr: "لماذا نضع `@functools.wraps(func)` داخل الـDecorator؟",
        questionEn:
          "Why decorate the inner wrapper with `@functools.wraps(func)`?",
        optionsAr: [
          "لتسريع الدالة عشر مرات",
          "للحفاظ على `__name__` و`__doc__` وبيانات الدالة الأصلية",
          "لجعل الدالة غير متزامنة",
          "لتفعيل `lru_cache` تلقائيًا",
        ],
        optionsEn: [
          "To make the wrapped function 10x faster",
          "To preserve `__name__`, `__doc__`, and metadata from the original function",
          "To convert the function into a coroutine",
          "To enable `lru_cache` automatically",
        ],
        answer: 1,
        explanationAr:
          "دون `@wraps` يظهر اسم الدالة `wrapper` بدل اسمها الحقيقي، مما يُضعف التنقيح والتوثيق.",
        explanationEn:
          "Without `@wraps`, debugging and introspection see `wrapper` instead of the wrapped function's identity.",
      },
      {
        questionAr:
          "ماذا يحدث عند المرور بحلقة `for` ثانيةً على نفس كائن المولّد (Generator)؟",
        questionEn:
          "What happens if you loop over the exact same generator object a second time?",
        optionsAr: [
          "لا يُنتج أي عنصر لأنه استُهلك بالكامل في المرة الأولى",
          "يعيد جميع العناصر من البداية تلقائيًا",
          "يعيد العناصر بترتيب معكوس",
          "يطلق `MemoryError`",
        ],
        optionsEn: [
          "It yields nothing because it was exhausted on the first pass",
          "It automatically restarts from the beginning",
          "It yields items in reverse order",
          "It raises `MemoryError`",
        ],
        answer: 0,
        explanationAr:
          "المولّدات مكرّرات أحادية المرور؛ يجب استدعاء دالة المولّد مجددًا لإنتاج تسلسل جديد.",
        explanationEn:
          "Generators are single-use iterators; call the generator function again for a fresh pass.",
      },
      {
        questionAr: "ما الشرط الأساسي لاستخدام `@lru_cache` على دالة؟",
        questionEn:
          "What requirement must arguments satisfy to use `@lru_cache`?",
        optionsAr: [
          "أن تكون كلها نصوصًا",
          "أن تكون أقل من 100 حرف",
          "أن تكون قوائم (`list`)",
          "أن تكون قابلة للتجزئة (hashable) ويفضَّل أن تكون الدالة نقية",
        ],
        optionsEn: [
          "All arguments must be strings",
          "All arguments must be under 100 characters",
          "All arguments must be lists",
          "Arguments must be hashable and the function should be pure",
        ],
        answer: 3,
        explanationAr:
          "يخزّن `lru_cache` النتائج في قاموس يعتمد على `hash()` للمعاملات.",
        explanationEn:
          "`lru_cache` keys its internal memo dict by argument hashes, so unhashable args raise `TypeError`.",
      },
    ],
  },
  {
    slug: "python-unit-2-project",
    titleAr: "مشروع الوحدة 2 في Python: محلّل سجلّات الأداء بتدفّق كسول",
    titleEn: "Python Unit 2 Project: Streaming Log Analyzer & Report Generator",
    summaryAr:
      "مشروع ختامي متكامل للوحدة الثانية يجمع `@dataclass(frozen=True, slots=True)`، خط أنابيب مولّدات كسول (`yield`) لمعالجة سجلّات ضخمة بذاكرة ثابتة، `@contextmanager` لقياس الزمن، استثناءً مخصّصًا مع `raise ... from`، و`Counter`/`json` مع اختبارات `assert`.",
    summaryEn:
      "A cohesive Unit 2 capstone combining `@dataclass(frozen=True, slots=True)`, a lazy `yield` streaming pipeline for huge logs, a `@contextmanager` timer, a custom exception with `raise ... from`, `Counter`/`json` reporting, and `assert` verification.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/library/contextlib.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الوحدة الثانية في Python: OOP و`@dataclass`، الوحدات، الملفات، الاستثناءات و`with`، والمولّدات والمزخرفات.",
    ],
    prerequisitesEn: [
      "Completion of Python Unit 2: OOP/`@dataclass`, modules, files, exceptions/context managers, and generators/decorators.",
    ],
    objectivesAr: [
      "تمثيل كل سطر سجلّ في كائن خفيف غير قابل للتغيير باستخدام `@dataclass(frozen=True, slots=True)`.",
      "بناء خط أنابيب تحليل كسول يعالج ملايين الأسطر دون تحميل الملف كاملًا في الذاكرة.",
      "كتابة Context Manager لقياس مدة التنفيذ بوضوح وتصنيف الأخطاء باستخدام استثناء مخصّص.",
      "إنتاج ملخّص JSON قابل للتصدير والتأكد من صحته بـ`assert`.",
    ],
    objectivesEn: [
      "Model parsed records cleanly with `@dataclass(frozen=True, slots=True)`.",
      "Compose a lazy streaming generator pipeline that avoids loading whole log files into RAM.",
      "Wrap execution timing inside a `@contextmanager` and raise contextual custom exceptions.",
      "Produce structured JSON reports verified by concise `assert` checks.",
    ],
    explanationAr: [
      "مشروع الوحدة الثانية محلّل سجلات أداء بتدفق كسول: خط أنابيب مولدات يعالج ملفًا ضخمًا بذاكرة ثابتة، وكائنات قيمة مجمدة بـ`@dataclass(frozen=True, slots=True)`، ومدير سياق لقياس الزمن، واستثناء مخصص مربوط بسببه، وتقرير بـ`Counter` و`json`.",
      "معايير القبول: لا تحميل كامل للملف في الذاكرة، وتجاوز الأسطر التالفة مع عدّها لا الانهيار عندها، واختبارات `assert` على عينة معروفة النتيجة. اجتز البوابة قبل الوحدة الثالثة؛ فالتدفق الكسول مهارة ستعتمد عليها في كل معالجة بيانات لاحقة.",
    ],
    explanationEn: [
      "Unit two's project is a lazy-streaming performance log analyzer: a generator pipeline processing a huge file in constant memory, frozen value objects via `@dataclass(frozen=True, slots=True)`, a timing context manager, a custom exception chained to its cause, and a `Counter`/`json` report.",
      "Acceptance criteria: never load the whole file into memory, skip and count malformed lines instead of crashing on them, and `assert` tests on a sample with known results. Pass the gate before unit three; lazy streaming is a skill every later data task depends on.",
    ],
    sections: [
      {
        title: {
          ar: "تصميم خط الأنابيب الكسول (Streaming Pipeline)",
          en: "Designing the lazy streaming pipeline",
        },
        paragraphs: {
          ar: [
            "يمرّر هذا المشروع كل سطر من السجلّات عبر سلسلة دوال مولّدة: `parse_lines()` ← تصفية الأخطاء (`filter_level`) ← تجميع الإحصاءات بـ`Counter`. بفضل `yield` لا يحتفظ البرنامج بأكثر من سطر واحد قيد المعالجة في أي لحظة!",
          ],
          en: [
            "Each log line flows through composable generators: `parse_lines()` → `filter_level()` → `Counter` aggregation. Because every stage yields lazily, only one parsed record resides in memory at a time.",
          ],
        },
        table: {
          title: {
            ar: "معيار تقييم مشروع الوحدة الثانية (Rubric)",
            en: "Python Unit 2 project rubric",
          },
          headers: {
            ar: ["المعيار", "الأداة المستخدمة"],
            en: ["Criterion", "Applied Python feature"],
          },
          rows: [
            {
              cellsAr: [
                "نمذجة البيانات",
                "`@dataclass(frozen=True, slots=True)`",
              ],
              cellsEn: [
                "Data modeling",
                "`@dataclass(frozen=True, slots=True)`",
              ],
            },
            {
              cellsAr: ["كفاءة الذاكرة", "مولّدات متسلسلة (`yield`)"],
              cellsEn: ["Memory efficiency", "Chained `yield` generators"],
            },
            {
              cellsAr: [
                "إدارة السياق والخطأ",
                "`@contextmanager` + `LogParseError`",
              ],
              cellsEn: [
                "Context & errors",
                "`@contextmanager` + `LogParseError`",
              ],
            },
            {
              cellsAr: [
                "التقرير والتحقق",
                "`Counter` + `json.dumps` + `assert`",
              ],
              cellsEn: [
                "Reporting & checks",
                "`Counter` + `json.dumps` + `assert`",
              ],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "security",
        title: {
          ar: "تسجيل بيانات حساسة أو كلمات مرور في ملفات الـLog",
          en: "Writing passwords or tokens into application logs",
        },
        body: {
          ar: "احرص دائمًا على عدم طباعة أو حفظ `Authorization` headers أو كلمات المرور أو الرموز السرية داخل السجلّات التي يقرأها محلّل الأداء.",
          en: "Never emit passwords, cookies, or API tokens into log lines consumed by analytics or error-tracking pipelines.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "توسعة: قراءة السجل من ملف حقيقي بـ`pathlib.Path`",
          en: "Extension: stream lines from a file via `pathlib.Path`",
        },
        prompt: {
          ar: "اكتب دالة `read_log_file(path, allowed_root)` تتحقق أولًا من أن المسار داخل `allowed_root` (`resolve().is_relative_to`) لمنع Path Traversal ثم تُعيد الأسطر بـ`yield`.",
          en: "Write `read_log_file(path, allowed_root)` verifying path containment (`resolve().is_relative_to`) before yielding lines safely.",
        },
        hint: {
          ar: 'افتح الملف داخل `with target.open(encoding="utf-8") as fh:` واستخدم `yield line.rstrip()`.',
          en: 'Open inside `with target.open(encoding="utf-8") as fh:` and yield each stripped line.',
        },
      },
    ],
    takeawaysAr: [
      "`@dataclass(frozen=True, slots=True)` تمنحك كائنات بيانات واضحة وخفيفة وآمنة.",
      "تسلسل المولّدات يبني معالجات بيانات ضخمة بزمن وتكلفة ذاكرة ممتازة.",
      "`@contextmanager` تبسّط كتابة `with` مخصّصة للقياس والتنظيف.",
    ],
    takeawaysEn: [
      "`@dataclass(frozen=True, slots=True)` delivers concise, immutable, low-memory records.",
      "Chained generators process massive logs effortlessly in constant memory.",
      "`@contextmanager` makes custom `with` blocks concise and reliable.",
    ],
    glossary: [
      {
        term: "`slots=True`",
        definition: {
          ar: "خيار في `@dataclass` يستغني عن قاموس `__dict__` لكل كائن، مما يقلّل استهلاك الذاكرة ويسرّع الوصول للخصائص.",
          en: "A dataclass option replacing per-instance `__dict__` with fixed slots to cut memory usage.",
        },
      },
    ],
    code: `from collections import Counter
from contextlib import contextmanager
from dataclasses import dataclass
import json
import time


class LogParseError(ValueError):
    """Raised when a log line does not match the expected format."""


@dataclass(frozen=True, slots=True)
class LogEntry:
    level: str
    service: str
    message: str


@contextmanager
def measure(label: str):
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed = (time.perf_counter() - start) * 1000
        print(f"[{label}] finished in {elapsed:.3f} ms")


def parse_lines(lines):
    for lineno, raw in enumerate(lines, start=1):
        parts = raw.strip().split("|", maxsplit=2)
        if len(parts) != 3:
            raise LogParseError(f"Line {lineno} malformed: {raw!r}")
        level, service, message = (p.strip() for p in parts)
        yield LogEntry(level=level.upper(), service=service, message=message)


def build_report(entries) -> dict:
    levels = Counter()
    error_services = Counter()
    for entry in entries:
        levels[entry.level] += 1
        if entry.level == "ERROR":
            error_services[entry.service] += 1
    return {
        "levels": dict(levels),
        "top_error_services": dict(error_services.most_common(3)),
    }


sample_logs = [
    "INFO | auth | User signed in",
    "ERROR | payments | Timeout connecting to gateway",
    "WARN | auth | Rate limit nearing threshold",
    "ERROR | payments | Retry exhausted",
    "ERROR | api | Invalid payload schema",
]

with measure("log-analysis"):
    report = build_report(parse_lines(sample_logs))

print(json.dumps(report, ensure_ascii=False, indent=2))
assert report["levels"]["ERROR"] == 3
assert report["top_error_services"]["payments"] == 2
print("All assertions passed!")`,
    quiz: [
      {
        questionAr:
          "ما الفائدة الرئيسية من تمرير `slots=True` إلى `@dataclass`؟",
        questionEn:
          "What is the main benefit of `slots=True` on a Python `@dataclass`?",
        optionsAr: [
          "تقليل استهلاك الذاكرة بمنع إنشاء `__dict__` لكل كائن",
          "تصدير الكائن تلقائيًا إلى JSON",
          "جعله قابلًا للتشغيل في `asyncio`",
          "منع الأخطاء داخل `try/except`",
        ],
        optionsEn: [
          "Reducing memory footprint by omitting per-instance `__dict__`",
          "Automatically serializing instances to JSON",
          "Making instances awaitable in `asyncio`",
          "Suppressing exceptions in `try/except`",
        ],
        answer: 0,
        explanationAr:
          "`slots=True` تخصّص خانات ثابتة للخصائص وتقلّل حجم الكائنات عند معالجة مئات الآلاف من السجلّات.",
        explanationEn:
          "`slots=True` stores attributes in fixed slots, dramatically lowering RAM usage for large streams.",
      },
      {
        questionAr: "ما دور كتلة `finally` داخل دالة `@contextmanager`؟",
        questionEn:
          "Why put the timing print inside `finally` in a `@contextmanager`?",
        optionsAr: [
          "لإخفاء أي استثناء يحدث داخل كتلة `with`",
          "لضمان تنفيذ التنظيف أو القياس حتى لو حدث خطأ داخل `with`",
          "لتشغيل الكتلة مرتين",
          "لمنع `yield` من الإرجاع",
        ],
        optionsEn: [
          "To swallow exceptions raised inside `with`",
          "To guarantee cleanup/measurement runs even if the `with` body raises",
          "To execute the block twice",
          "To prevent `yield` from pausing",
        ],
        answer: 1,
        explanationAr:
          "تُنفَّذ `finally` دائمًا عند الخروج من `with` سواء بنجاح أو باستثناء.",
        explanationEn:
          "`finally` always runs when exiting the `with` block, even on unhandled exceptions.",
      },
      {
        questionAr:
          'لماذا استخدمنا `maxsplit=2` في `raw.strip().split("|", maxsplit=2)`؟',
        questionEn:
          'Why pass `maxsplit=2` in `raw.strip().split("|", maxsplit=2)`?',
        optionsAr: [
          "لحذف الحقل الأول",
          "لجعل الناتج قاموسًا",
          "لتبقى أي علامة `|` داخل نص الرسالة جزءًا من `message` دون كسر التحليل",
          "لمنع استخدام `yield`",
        ],
        optionsEn: [
          "To drop the first field",
          "To return a dictionary instead of a list",
          "So any `|` character inside the message text stays intact as part of `message`",
          "To disable generator laziness",
        ],
        answer: 2,
        explanationAr:
          "تقسيم النص على أوّل فاصلَين فقط يحمي تحليل السجلّ إذا احتوت رسالة الخطأ نفسها على `|`.",
        explanationEn:
          "Splitting at most twice ensures extra `|` characters inside error messages do not break parsing.",
      },
      {
        questionAr: "أي ممارسة أمنية إلزامية عند كتابة سجلّات التطبيقات (logs)؟",
        questionEn:
          "Which security practice is mandatory when generating application logs?",
        optionsAr: [
          "طباعة كلمات المرور لتسهيل التنقيح",
          "تخزين `API keys` كاملة في كل سطر",
          "تعطيل `utf-8` عند القراءة",
          "عدم تسجيل كلمات المرور أو الرموز السرية داخل السجلّات",
        ],
        optionsEn: [
          "Logging plaintext passwords to simplify debugging",
          "Recording full API keys on every line",
          "Disabling UTF-8 encoding",
          "Never logging passwords, cookies, or secret tokens",
        ],
        answer: 3,
        explanationAr:
          "السجلّات قد تُرسل لأدوات مراقبة متعددة؛ تسريب الأسرار فيها خطر أمني مباشر.",
        explanationEn:
          "Logs are widely accessible across monitoring tools, so redacting secrets is essential.",
      },
    ],
  },
];
