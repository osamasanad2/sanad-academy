import type { CourseLesson } from "@/data/course-types";

export const pythonUnit1Part1: CourseLesson[] = [
  {
    slug: "python-basics",
    titleAr:
      "البداية الجامعية في Python: أساسيات البرمجة، التثبيت، Hello World، المتغيرات والأنواع",
    titleEn:
      "University start in Python: programming basics, installation, Hello World, variables and types",
    summaryAr:
      "يبدأ الدرس بداية جامعية: أساسيات البرمجة، ثم تثبيت اللغة والمحرر، ثم أول كود Hello World، ثم المتغيرات وأنواعها بالتفصيل، قبل أي موضوع متقدم. ثم قواعد المسافات البادئة ومعيار PEP 8، ودالتا `print()` و`input()` مع تنبيه أمني حول تحويل المدخلات، وتنسيق النصوص عبر f-strings، والتعليقات وسلاسل التوثيق (Docstrings). تفاصيل CPython الداخلية والتنميط العميق تأتي في الدرس التالي بعد إتقان الأنواع.",
    summaryEn:
      "Starts university-style: programming basics, installing the language and editor, your first Hello World, then variables and their types in detail, before any advanced topic. Then indentation rules and PEP 8, `print()` and `input()` with an input-validation security note, modern f-strings (PEP 701 in Python 3.12), and comments vs docstrings. CPython internals and deep typing come in the next lesson after types.",
    duration: "60 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/introduction.html",
    prerequisitesAr: [
      "إلمام أساسي بمفهوم البرمجة واستخدام الطرفية (Terminal) لتشغيل الأوامر.",
      "تثبيت Python 3.12 أو أحدث للتحقّق من الأمثلة عمليًا.",
    ],
    prerequisitesEn: [
      "Basic familiarity with programming concepts and running commands in a terminal.",
      "Python 3.12 or newer installed to try the examples locally.",
    ],
    objectivesAr: [
      "تثبيت Python والمحرر وتشغيل أول برنامج Hello World بنفسك.",
      "إنشاء متغيرات بأنواع أساسية (نص وعدد صحيح وعشري ومنطقي) والتعرف على نوع كل قيمة.",
      "كتابة شيفرة Python متوافقة مع معيار PEP 8 باستخدام المسافات البادئة (4 مسافات) والتعليقات وسلاسل التوثيق.",
      "استخدام `print()` و`input()` وf-strings الحديثة في Python 3.12 بأمان ووضوح مع التحقق من مدخلات المستخدم.",
    ],
    objectivesEn: [
      "Install Python and an editor and run your first Hello World program yourself.",
      "Create variables of basic types (text, integer, float, boolean) and recognize each value's type.",
      "Write PEP 8–compliant Python using 4-space indentation, purposeful comments, and docstrings.",
      "Use `print()`, `input()`, and modern Python 3.12 f-strings cleanly while validating untrusted user input.",
    ],
    explanationAr: [
      "هذا الدرس بداية خفيفة مقصودة: ما البرمجة، تثبيت Python والمحرر، أول برنامج يعمل، ثم المتغيرات وأنواعها الأساسية. لا تفاصيل داخلية الآن؛ نموذج تنفيذ CPython والتنميط العميق يأتيان في الدرس التالي بعد أن تلمس الأنواع بيدك، لأن الأساس العملي أولًا يجعل النظرية لاحقًا مفهومة لا محفوظة.",
      "عمليًا ستبدأ فورًا: تثبيت Python 3.12، تشغيل أول برنامج، الطباعة بـ`print`، والتنسيق بـf-strings، مع قواعد PEP 8 التي تجعل شيفرتك مقروءة من أول يوم. شغّل كل مثال بنفسك وغيّر قيمة واحدة في كل مرة؛ فالملاحظة المباشرة لما يتغير هي أسرع طريق لبناء الحدس الصحيح.",
    ],
    explanationEn: [
      "This lesson is a deliberately light start: what programming is, installing Python and an editor, a first working program, then variables and their basic types. No internals yet; CPython's execution model and deep typing come next lesson after you touch types yourself, because practical grounding first makes later theory understood, not memorized.",
      "Practically, you start immediately: install Python 3.12, run your first program, print with `print`, and format with f-strings, following PEP 8 so your code is readable from day one. Run every example yourself and change one value at a time; directly observing what changes is the fastest way to build correct intuition.",
    ],
    sections: [
      {
        title: {
          ar: "البداية الجامعية 1: ما البرمجة أصلًا؟ قبل Python",
          en: "University start 1: what programming is, before Python",
        },
        paragraphs: {
          ar: [
            "البرنامج (Program) مجموعة تعليمات مرتبة ينفّذها الحاسوب خطوة بعد خطوة. كل برنامج تقريبًا يعمل بثلاث مراحل: إدخال (Input) مثل كتابة اسم، ثم معالجة (Processing) مثل حساب أو مقارنة، ثم إخراج (Output) مثل طباعة نتيجة. الخوارزمية (Algorithm) هي خطة الحل مرتبة قبل كتابة الكود، مثل وصفة طبخ دقيقة.",
            "لغة البرمجة (Python هنا) هي وسيلة كتابة هذه التعليمات بكلمات يفهمها الإنسان، ثم يحوّلها مترجم (Compiler) أو مفسّر (Interpreter) إلى تعليمات يفهمها المعالج. الخطأ (Error) جزء طبيعي من التعلم: رسالة الخطأ تخبرك أين المشكلة غالبًا، فاقرأها بهدوء ولا تخف منها.",
          ],
          en: [
            "A program is an ordered set of instructions a computer executes step by step. Almost every program does input, processing, then output. An algorithm is the ordered plan before writing code, like a precise recipe.",
            "A programming language (Python here) lets humans write those instructions; a compiler or interpreter turns them into machine instructions. Errors are a normal part of learning: read the message calmly, it usually points at the problem.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 2: تثبيت Python والمحرر خطوة بخطوة",
          en: "University start 2: install Python and the editor",
        },
        paragraphs: {
          ar: [
            "ثبّت Python 3.12 أو أحدث من python.org، وفي ويندوز فعّل خيار Add python.exe to PATH أثناء التثبيت. افتح الطرفية (Terminal: نافذة كتابة الأوامر) واكتب python --version؛ ظهور رقم الإصدار يعني نجاح التثبيت. على macOS/Linux جرّب python3 --version إذا لم يعمل python.",
            "المحرر (Editor) هو برنامج كتابة الكود، وأشهره VS Code: يلوّن الكلمات، ويكمل الكتابة، وينبّه للأخطاء. أنشئ مجلدًا خاصًا بتمارينك، وافتحه في المحرر، واحفظ كل تمرين في ملف مستقل حتى تبني عادة تنظيم من أول يوم.",
          ],
          en: [
            "Install Python 3.12 or newer from python.org; on Windows tick Add python.exe to PATH. Open a terminal and run python --version (or python3 --version on macOS/Linux). A version number means success.",
            "The editor is where you write code; VS Code is the most common, with coloring, completion, and error hints. Create a folder for your exercises, open it in the editor, and save each exercise in its own file.",
          ],
        },
      },
      {
        title: {
          ar: "البداية الجامعية 3: أول كود Hello World في Python",
          en: "University start 3: your first Hello World in Python",
        },
        paragraphs: {
          ar: [
            "أنشئ ملفًا اسمه hello.py واكتب الكود التالي كما هو، ثم شغّله بالأمر: python hello.py. إذا ظهرت عبارة Hello, World! فقد كتبت وشغّلت أول برنامج لك بنجاح، وهي البداية التقليدية في الجامعات منذ عقود.",
          ],
          en: [
            "Create a file named hello.py, write this code exactly, then run: python hello.py. Seeing Hello, World! means your first program works — the traditional university starting point.",
          ],
        },
        code: {
          language: "python",
          snippet: 'print("Hello, World!")',
          explanation: {
            ar: "سطر واحد فقط: print تعني «اطبع على الشاشة»، وما بين علامتي التنصيص نص (String) يُعرض كما هو، والقوسان يحتويان ما نريد طباعته. غيّر النص وشغّل مجددًا لترى الفرق.",
            en: "One line: print means show on screen, the quoted text is a string displayed as-is, and the parentheses hold what to print. Change the text and run again.",
          },
          expectedOutput: "Hello, World!",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 4: المتغيرات ثم أنواعها بالتفصيل",
          en: "University start 4: variables, then their types in detail",
        },
        paragraphs: {
          ar: [
            "المتغير (Variable) اسم نعطيه لقيمة مخزّنة في الذاكرة حتى نستخدمها لاحقًا، مثل بطاقة على صندوق. نختار اسمًا واضحًا يصف المحتوى (age أوضح من x)، وبلا مسافات، وغالبًا بحروف إنجليزية. علامة = في أغلب اللغات تعني «خزّن القيمة في المتغير» لا «يساوي» كما في الرياضيات.",
            'أنواع Python الأساسية: str للنص مثل "سارة"، int للعدد الصحيح 20، float للعدد العشري 3.5، bool للمنطقي True/False، وNone لمعنى «لا قيمة». القاعدة الذهبية: النص بين تنصيص، والرقم بلا تنصيص، وTrue/False بحرف كبير أول.',
            "جرّب بنفسك: غيّر الاسم والعمر في المثال التالي وشغّله، ثم جرّب وضع رقم بين تنصيص ولاحظ الفرق في النوع والسلوك.",
          ],
          en: [
            "A variable is a name for a value stored in memory, like a label on a box. Choose clear names without spaces. In most languages = means store this value, not mathematical equality.",
            "Core Python types: str text, int whole numbers, float decimals, bool True/False, and None for no value. Text uses quotes, numbers do not, and True/False start with a capital.",
            "Try it: change the name and age below and run again, then put a number in quotes and notice the difference.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'name = "سارة"\nage = 20\nis_student = True\nprint(name, age, is_student)',
          explanation: {
            ar: "شرح سطرًا سطرًا: (1) name متغير يخزّن نصًا؛ = تعني خزّن. (2) age يخزّن عددًا صحيحًا بلا تنصيص. (3) is_student قيمة منطقية True تعني نعم/صح. (4) print يعرض القيم الثلاث. Python تعرف النوع من القيمة نفسها، ويمكنك إعادة إسناد قيمة أخرى لاحقًا.",
            en: "Line by line: (1) name stores text; = means store. (2) age stores a whole number without quotes. (3) is_student is a boolean True. (4) print shows all three. Python infers the type from the value.",
          },
          expectedOutput: "سارة 20 True",
        },
      },
      {
        title: {
          ar: "البداية الجامعية 5: خريطة الترتيب بعد ذلك",
          en: "University start 5: the order from here",
        },
        paragraphs: {
          ar: [
            "بعد المتغيرات والأنواع يأتي الترتيب الجامعي الكامل: الشروط (Conditions) لاتخاذ القرارات، ثم الحلقات (Loops) للتكرار، ثم الدوال (Functions) لتغليف الخطوات المتكررة، ثم هياكل البيانات (Data Structures) لتنظيم مجموعات القيم كالقوائم والقواميس، ثم معالجة الأخطاء (Error Handling) للتعامل الآمن مع ما يفشل بدل انهيار البرنامج، ثم الملفات والوحدات والمكتبات، ثم البرمجة كائنية التوجه (OOP)، ثم الموضوعات المتقدمة والتفاصيل الداخلية أخيرًا. ستجدها في دروس هذا الكورس بهذا الترتيب المنطقي.",
            "الموضوعات المتقدمة مثل البرمجة كائنية التوجه (OOP) والتفاصيل الداخلية للغة تأتي لاحقًا بعد إتقان الأساسيات، لأنها تُبنى عليها. إذا واجهت مصطلحًا صعبًا في بقية هذا الدرس فارجع إليه بعد الدروس الأساسية؛ لن يفوتك شيء.",
          ],
          en: [
            "After variables and types comes the usual university order: conditions for decisions, loops for repetition, then functions to package repeated steps under one reusable name. The next lessons in this unit follow that order.",
            "Advanced topics such as OOP and language internals come later, built on these basics. If a term later in this lesson feels hard, return to it after the basic lessons; nothing will be lost.",
          ],
        },
      },
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا قبل أي تفصيل متقدم",
          en: "Start here: an easy example first, before any advanced detail",
        },
        paragraphs: {
          ar: [
            "لا تبدأ بحفظ ما يحدث داخل Python. ابدأ ببرنامج صغير يعمل: نخزّن اسمًا وعمرًا، ثم نطبع جملة. إذا فهمت هذه الأسطر الثلاثة فأنت جاهز لبقية الدرس، وكل ما بعده يشرح كيف يعمل هذا المثال من الداخل.",
          ],
          en: [
            "Do not start by memorizing Python internals. Start with a tiny working program: store a name and an age, then print a sentence. Once these three lines make sense, the rest of the lesson explains how this example works inside.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'name = "سارة"\nage = 20\nprint(f"مرحبًا {name}، عمرك {age} سنة")',
          explanation: {
            ar: 'شرح سطرًا سطرًا: (1) `name = "سارة"` يخزّن النص «سارة» في متغير اسمه name، وعلامة = هنا تعني «خزّن» لا «يساوي» في الرياضيات. (2) `age = 20` يخزّن الرقم 20 في متغير age، ولاحظ أن الرقم بلا علامتي تنصيص لأنه عدد لا نص. (3) `print(...)` يطبع ما بين القوسين على الشاشة، وحرف f قبل النص يعني أن ما داخل {} يُستبدل بقيمة المتغير، فيظهر الاسم والعمر داخل الجملة.',
            en: "Line by line: (1) `name = \"سارة\"` stores the text in a variable called name; here = means 'store', not mathematical equality. (2) `age = 20` stores the number 20, with no quotes because it is a number, not text. (3) `print(...)` shows the text on screen; the f before the string means each {} is replaced by the variable's value.",
          },
          expectedOutput: "مرحبًا سارة، عمرك 20 سنة",
        },
      },
      {
        title: {
          ar: "المسافات البادئة (Indentation) ومعيار PEP 8 والتعليقات وDocstrings",
          en: "Indentation, PEP 8 conventions, comments, and docstrings",
        },
        paragraphs: {
          ar: [
            "على عكس اللغات التي تستخدم الأقواس `{}` لتحديد الكتل البرمجية، تعتمد Python على **المسافات البادئة (Indentation)** كجزء جوهري من قواعد اللغة. يؤدي خلط المسافات (Spaces) مع علامات الجدولة (Tabs) داخل الكتلة نفسها إلى رفع `TabError`. يوصي الدليل الرسمي للأسلوب **PEP 8** باستخدام **4 مسافات** لكل مستوى إزاحة، وتسمية المتغيرات والدوال بنمط **`snake_case`**، والأصناف بنمط **`PascalCase`**، والثوابت بأحرف كبيرة **`UPPER_SNAKE_CASE`**، وحصر طول السطر عند 79–88 حرفًا.",
            'للتوثيق داخل الشيفرة، استخدم **التعليقات** (`#`) لشرح **لماذا** اتُّخذ قرار غير بديهي لا ما يفعله السطر حرفيًا. أما **سلاسل التوثيق (Docstrings)** فتُكتب كنص ثلاثي علامات الاقتباس `"""..."""` كأوّل عبارة داخل وحدة أو دالة أو صنف، وتُحفَظ في السمة `__doc__` لتستخدمها أدوات التوثيق ودالة `help()`.',
          ],
          en: [
            "Instead of curly braces `{}`, Python uses **indentation** as syntactic block structure. Mixing tabs and spaces inside the same block raises `TabError`. **PEP 8**, Python's official style guide, standardizes **4 spaces** per indentation level, **`snake_case`** for functions and variables, **`PascalCase`** for classes, **`UPPER_SNAKE_CASE`** for module-level constants, and readable line lengths (79 chars in PEP 8; commonly 88 with formatters).",
            'Use **comments** (`#`) sparingly to explain **why** a non-obvious decision was made. Use **docstrings** (`"""..."""`) as the first statement of a module, class, or function to describe its contract; Python stores them in `__doc__` and exposes them via `help()`.',
          ],
        },
        code: {
          language: "python",
          snippet: `MAX_RETRIES = 3  # ثابت وحدة بـUPPER_SNAKE_CASE


def calculate_discount(price: float, rate: float) -> float:
    """Return the discounted price for a non-negative base price."""
    # احرس مجاميع سالبة حين ترويج يتجاوز 100%
    if rate >= 1.0:
        return 0.0
    return price * (1.0 - rate)


print(calculate_discount.__doc__)`,
          explanation: {
            ar: "لاحظ استخدام `UPPER_SNAKE_CASE` للثابت، و`snake_case` للدالة، و4 مسافات للإزاحة، وDocstring من سطر واحد متاحة عبر `__doc__`.",
            en: "Notice `UPPER_SNAKE_CASE` for the constant, `snake_case` for the function, 4-space indentation, and a concise docstring accessible via `__doc__`.",
          },
          expectedOutput: `Return the discounted price for a non-negative base price.`,
        },
      },
      {
        title: {
          ar: "الإدخال والإخراج (`print()` / `input()`) وتنسيق النصوص عبر f-strings",
          en: "I/O (`print()` / `input()`) and modern f-strings (PEP 701)",
        },
        paragraphs: {
          ar: [
            "تُعد دالة **`print(*objects, sep=' ', end='\\n')`** الأداة الأساسية للطباعة، وتدعم تخصيص الفاصل `sep` ونهاية السطر `end` أو التوجيه إلى ملف عبر `file=`. في المقابل، تقرأ **`input(prompt)`** سطرًا من الإدخال القياسي وتُعيد دائمًا قيمة من نوع **`str`** حتى لو كتب المستخدم أرقامًا، لذا يجب تحويلها صراحةً باستخدام `int()` أو `float()` مع معالجة الأخطاء.",
            "أما **f-strings** (السلاسل النصية المنسَّقة بدءًا من Python 3.6)، فهي الطريقة الأسرع والأوضح لدمج التعبيرات داخل النصوص، كما تدعم مُحدِّدات التنسيق مثل `:.2f` ومُصحِّح الطباعة السريع `=`. وفي **Python 3.12 (PEP 701)** أُعيد تصميم محلّل f-strings ليسمح بإعادة استخدام علامات الاقتباس نفسها داخل `{}`، وكتابة تعبيرات متعددة الأسطر مع تعليقات، واستخدام الشرطات المائلة العكسية `\\` داخل التعبيرات.",
          ],
          en: [
            "**`print(*objects, sep=' ', end='\\n')`** is Python's built-in output helper, accepting custom separators (`sep`), line endings (`end`), and output streams (`file=`). Conversely, **`input(prompt)`** reads a line from standard input and **always returns a `str`**, even if the user types digits — so convert explicitly with `int()` or `float()` and handle invalid input.",
            "**f-strings** are Python's fastest, clearest string interpolation syntax, supporting format specifiers like `:.2f` and debug formatting with `=`. In **Python 3.12 (PEP 701)**, f-strings became even more flexible: you can reuse the same quote character inside `{}`, write multi-line expressions with comments, and include backslashes `\\` inside expressions.",
          ],
        },
        code: {
          language: "python",
          snippet: `user_name = "Nadia"
score = 94.678
items = ["math", "python"]

# محدد تنسيق وتعبير تصحيح موثّق ذاتيًا (=)
print(f"Student: {user_name} | Score: {score:.1f}%")
print(f"{score = :.2f}")

# Python 3.12 (PEP 701): إعادة استخدام اقتباسات مزدوجة داخل f-string مزدوج اقتباس
print(f"Courses: {", ".join(items)}")`,
          explanation: {
            ar: 'في Python 3.12 فقط يسمح PEP 701 بكتابة `", ".join(items)` داخل f-string محاطة بعلامتَي اقتباس مزدوجتَين دون خطأ نحوي.',
            en: 'Thanks to PEP 701 in Python 3.12, reusing double quotes inside a double-quoted f-string (`", ".join(items)`) is completely valid.',
          },
          expectedOutput: `Student: Nadia | Score: 94.7%
score = 94.68
Courses: math, python`,
        },
        callout: {
          kind: "security",
          title: {
            ar: "تحذير أمني: لا تمرّر ناتج `input()` إلى `eval()` أو `exec()`",
            en: "Security warning: never pass `input()` to `eval()` or `exec()`",
          },
          body: {
            ar: "تتعامل مع `input()` كبيانات غير موثوقة دائمًا. استخدام `eval(input())` لقراءة رقم يفتح ثغرة تنفيذ شيفرة عن بُعد (Remote Code Execution) كاملة. بدلاً من ذلك استخدم `int(raw)` أو `float(raw)` أو `ast.literal_eval()` للبيانات الحرفية فقط، وتحقق من النطاق المسموح.",
            en: "Always treat `input()` as untrusted data. Calling `eval(input())` to parse numbers introduces an immediate arbitrary code execution vulnerability. Use `int(raw)`, `float(raw)`, or `json.loads()` instead, and validate expected bounds.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الاعتقاد بأن تلميحات الأنواع تُمنَع تلقائيًا وقت التشغيل",
          en: "Assuming type hints are enforced at runtime",
        },
        body: {
          ar: 'الصيغة `age: int = "twenty"` لا ترفع خطأ في CPython؛ التلميحات مخصّصة للتوثيق وأدوات التحليل الساكن مثل `mypy` و`pyright` ومحرّرات الشيفرة.',
          en: '`age: int = "twenty"` does not raise a runtime error in CPython; type annotations are metadata for editors and static checkers such as `mypy` or `pyright`.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان أن `input()` تُعيد نصًا دائمًا",
          en: "Forgetting that `input()` always returns a `str`",
        },
        body: {
          ar: 'كتابة `a = input(); b = input(); print(a + b)` تدمج النصّين (`"2" + "3" -> "23"`) بدل جمعهما عدديًا. حوّل القيم باستخدام `int()` أو `float()` قبل الحساب.',
          en: 'Running `a = input(); b = input(); print(a + b)` concatenates strings (`"2" + "3" -> "23"`) instead of adding numbers. Convert explicitly with `int()` or `float()`.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاسبة فاتورة آمنة ومنسّقة بـ f-string",
          en: "Exercise 1: Safe formatted receipt using f-strings",
        },
        prompt: {
          ar: "اكتب دالة `format_receipt(item_name: str, unit_price: float, quantity: int) -> str` تعيد سطرًا منسّقًا يظهر اسم الصنف، الكمية، والإجمالي بدقتَين عشريتَين، مع docstring واضحة والتحقق من أن الكمية والسعر غير سالبَين.",
          en: "Write a function `format_receipt(item_name: str, unit_price: float, quantity: int) -> str` that returns a formatted line showing the item name, quantity, and total to two decimal places, with a clear docstring and checks that price and quantity are non-negative.",
        },
        hint: {
          ar: "ارفع `ValueError` إذا كان `unit_price < 0` أو `quantity < 0`، واستخدم `:.2f` داخل f-string.",
          en: "Raise `ValueError` if `unit_price < 0` or `quantity < 0`, and format the total with `:.2f` inside an f-string.",
        },
        solution: {
          language: "python",
          code: `def format_receipt(item_name: str, unit_price: float, quantity: int) -> str:
    """Return a formatted receipt line for a non-negative purchase."""
    if unit_price < 0 or quantity < 0:
        raise ValueError("Price and quantity must be non-negative.")
    total = unit_price * quantity
    return f"{item_name} x{quantity} -> \${total:.2f}"


print(format_receipt("Python Handbook", 19.5, 2))`,
          explanation: {
            ar: "يتحقق التابع من صحة المدخلات قبل الحساب، ويستخدم f-string لتنسيق المبلغ بدقة عشريّتَين.",
            en: "The function validates inputs before computing the total and uses an f-string to format currency to two decimals.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تتبّع مراجع الكائنات وهوية المتغيرات",
          en: "Exercise 2: Trace object references and identities",
        },
        prompt: {
          ar: "أنشئ متغيرَين يشيران إلى القائمة نفسها `a = [1, 2]` و`b = a`، ثم أضف العنصر `3` عبر `b.append(3)`. اطبع `a` و`b` وقارن `id(a) == id(b)` لتفسير النتيجة.",
          en: "Create two variables referencing the same list (`a = [1, 2]`, `b = a`), then append `3` via `b.append(3)`. Print `a`, `b`, and `id(a) == id(b)` and explain why both changed.",
        },
        hint: {
          ar: "القائمة كائن قابل للتغيير (Mutable)، وإسناد `b = a` ينسخ المرجع لا الكائن نفسه.",
          en: "Lists are mutable objects, and `b = a` copies the reference rather than cloning the list.",
        },
        solution: {
          language: "python",
          code: `a = [1, 2]
b = a
b.append(3)

print(a, b)             # [1, 2, 3] [1, 2, 3]
print(id(a) == id(b))   # True: نفس كائن قائمة أساسي`,
          explanation: {
            ar: "لأن `a` و`b` يشيران إلى كائن القائمة نفسه، فإن التعديل الموضعي عبر `append()` يظهر عبر كلا الاسمين.",
            en: "Because `a` and `b` point to the exact same list object, in-place mutation via `append()` is visible through both names.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البرنامج تعليمات مرتبة: إدخال ثم معالجة ثم إخراج، وأول نجاح عملي Hello World يبني الثقة قبل النظرية.",
      "المتغير اسم يشير إلى قيمة لها نوع؛ النص بين تنصيص والعدد بلا تنصيص، والخلط بينهما خطأ شائع.",
      "دالة input() تعيد نصًا دائمًا؛ حوّله لعدد بعد التحقق قبل أي حساب، ولا تمرّره إلى eval() أبدًا.",
      "التزم بـ PEP 8 (4 مسافات، `snake_case`)، واستخدم f-strings في Python 3.12، ولا تمرّر مدخلات المستخدم إلى `eval()`.",
    ],
    takeawaysEn: [
      "A program is ordered instructions: input, processing, output; a first Hello World success builds confidence before theory.",
      "A variable is a name referring to a typed value; text in quotes, numbers without, and mixing them is a common error.",
      "input() always returns text; convert it to a number after validation before arithmetic, and never pass it to eval().",
      "Follow PEP 8 (4 spaces, `snake_case`), prefer Python 3.12 f-strings, and never pass user input to `eval()`.",
    ],
    glossary: [
      {
        term: "Bytecode",
        definition: {
          ar: "تمثيل وسيط منخفض المستوى يولّده CPython من الشيفرة المصدرية لتنفّذه آلة Python الافتراضية (PVM).",
          en: "Intermediate low-level instructions compiled from Python source and executed by the CPython virtual machine.",
        },
      },
      {
        term: "PEP 8",
        definition: {
          ar: "دليل الأسلوب الرسمي لكتابة شيفرة Python واضحة ومتسقة (4 مسافات، تسمية `snake_case`، إلخ).",
          en: "Python's official style guide covering indentation, naming conventions, and readability standards.",
        },
      },
      {
        term: "Docstring",
        definition: {
          ar: "سلسلة نصية تُكتب كأول عبارة في وحدة أو دالة أو صنف لتوثيق غرضها وتُخزَّن في `__doc__`.",
          en: "A string literal placed as the first statement of a module, class, or function, stored in `__doc__`.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Python 3.12 basics demonstration."""

APP_NAME = "Sanad Python Lab"


def summarize_user(name: str, completed_lessons: int) -> str:
    """Return a clean summary line using Python 3.12 f-strings."""
    label = "lesson" if completed_lessons == 1 else "lessons"
    return f"[{APP_NAME}] {name} finished {completed_lessons} {label}."


def main() -> None:
    sample_count = 3
    alias_count = sample_count
    print(f"type={type(sample_count).__name__}, same_id={id(sample_count) == id(alias_count)}")
    print(summarize_user("Tariq", sample_count))


if __name__ == "__main__":
    main()`,
    quiz: [
      {
        questionAr: "ماذا يطبع البرنامج التالي؟ name = \"سارة\" ثم print(name)",
        questionEn: "What does this program print? name = \"Sara\" then print(name)",
        optionsAr: ["name", "سارة", "\"سارة\" مع علامتي التنصيص", "خطأ لأن المتغير غير معرّف"],
        optionsEn: ["name", "Sara", "\"Sara\" including the quotes", "An error because the variable is undefined"],
        answer: 1,
        explanationAr:
          "المتغير name يشير إلى النص سارة، ودالة print تطبع قيمة المتغير لا اسمه، وبلا علامتي تنصيص.",
        explanationEn:
          "The variable name refers to the text Sara, and print outputs the variable's value, not its name, without quotes.",
      },
      {
        questionAr: "أي خيار يصف قيمة ترجعها دالة input() في Python دائمًا؟",
        questionEn: "Which option describes what input() always returns in Python?",
        optionsAr: [
          "عدد صحيح إن كتب المستخدم أرقامًا",
          "نص (str) دائمًا، وتحوّله بنفسك عند الحاجة",
          "قيمة منطقية True أو False",
          "قائمة من الكلمات",
        ],
        optionsEn: [
          "An integer if the user types digits",
          "Always text (str), which you convert yourself when needed",
          "A boolean True or False",
          "A list of words",
        ],
        answer: 1,
        explanationAr:
          "دالة input() تعيد نصًا دائمًا حتى لو كتب المستخدم أرقامًا؛ حوّله بـint() أو float() بعد التحقق قبل أي حساب.",
        explanationEn:
          "input() always returns text even if the user types digits; convert with int() or float() after validation before any arithmetic.",
      },
      {
        questionAr: "لماذا تُعد المسافة البادئة (Indentation) في Python جزءًا من اللغة؟",
        questionEn: "Why is indentation part of the language in Python?",
        optionsAr: [
          "للزخرفة فقط ويمكن تجاهلها",
          "لأنها تحدد الكتل البرمجية بدل الأقواس المعقوفة",
          "لأنها تسرّع تنفيذ البرنامج",
          "لأنها مطلوبة في التعليقات فقط",
        ],
        optionsEn: [
          "It is decoration only and can be ignored",
          "It defines code blocks instead of curly braces",
          "It makes the program run faster",
          "It is required only in comments",
        ],
        answer: 1,
        explanationAr:
          "Python تستخدم المسافة البادئة (4 مسافات عادة) لتحديد ما ينتمي إلى كتلة كشرط أو دالة، بدل أقواس لغات أخرى.",
        explanationEn:
          "Python uses indentation (usually 4 spaces) to define what belongs to a block such as a condition or function, instead of other languages' braces.",
      },
      {
        questionAr:
          "أيّ من التالي يتوافق مع معيار PEP 8 وأمان التعامل مع `input()`؟",
        questionEn: "Which option follows PEP 8 and handles `input()` safely?",
        optionsAr: [
          "استخدام `eval(input())` لقراءة عدد صحيح بسرعة",
          "استخدام 4 مسافات للإزاحة وتحويل ناتج `input()` عبر `int()` مع معالجة الأخطاء",
          "خلط tabs مع مسافات داخل الكتلة نفسها لمرونة العرض",
          "تسمية الدوال بنمط `PascalCase` والثوابت بنمط `camelCase`",
        ],
        optionsEn: [
          "Using `eval(input())` as a shortcut to read integers",
          "Using 4-space indentation and parsing `input()` explicitly with `int()` plus error handling",
          "Mixing tabs and spaces inside the same block for visual flexibility",
          "Naming functions in `PascalCase` and constants in `camelCase`",
        ],
        answer: 1,
        explanationAr:
          "يوصي PEP 8 بـ 4 مسافات للإزاحة، وتجنّب `eval(input())` ضروري أمنيًا لمنع تنفيذ شيفرة عشوائية.",
        explanationEn:
          "PEP 8 standardizes 4-space indentation, and avoiding `eval(input())` prevents arbitrary code execution vulnerabilities.",
      },
    ],
  },
  {
    slug: "python-types-and-operators",
    titleAr:
      "الأنواع الأساسية والمعاملات: `int` و`float` و`bool` و`str` و`None` و`==` مقابل `is`",
    titleEn:
      "Core Types & Operators: `int`, `float`, `bool`, `str`, `None`, `==` vs `is`, and `:=`",
    summaryAr:
      "تفصيل الأنواع الأساسية في Python 3.12: الأعداد الصحيحة بدقة غير محدودة (`int`)، والأعداد العشرية بنظام IEEE 754 ولماذا يعطي `0.1 + 0.2` ناتجًا تقريبيًا ومتى نستخدم `Decimal`، وكون `bool` صنفًا فرعيًا من `int`، والسلاسل النصية غير القابلة للتغيير (`str`) وتقطيعها (Slicing) ودعم Unicode، والقيمة المفردة `None`، والفرق الدقيق بين `==` و`is` وفخ إعادة استخدام النسخ الجاهزة (Interning)، والقيم التي تُعامل كصحيحة أو خاطئة في الشروط (Truthiness)، والمعاملات، والتقييم المختصر (Short-circuiting)، ومعامل الإسناد التعبيري Walrus `:=`.",
    summaryEn:
      "Deep dive into Python 3.12 built-in scalar and text types: arbitrary-precision `int`, IEEE 754 `float` (`0.1 + 0.2` and `Decimal`), `bool` as a subclass of `int`, immutable Unicode `str` and slicing, `None`, `==` vs `is` (and the interning trap), truthiness rules, arithmetic/comparison operators, short-circuiting `and`/`or`, and the walrus operator `:=`.",
    duration: "70 دقيقة",
    source: "https://docs.python.org/3.12/library/stdtypes.html",
    prerequisitesAr: [
      "الدرس السابق: أساسيات Python 3.12 والكائنات والمراجع (`id()` و`type()`).",
      "فهم أساسي للنظام العشري والثنائي في الحوسبة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Python 3.12 basics, objects, and references (`id()` & `type()`).",
      "Basic awareness of decimal vs binary number representation.",
    ],
    objectivesAr: [
      "التعامل بثقة مع `int` غير محدود الدقة و`float` (IEEE 754) واختيار `Decimal` أو `math.isclose()` عند الحاجة لدقة مالية أو تقريبية.",
      "شرح لماذا يُعدّ `bool` صنفًا فرعيًا من `int` واستغلال عدم قابلية تغيير `str` وتقطيعها (Slicing).",
      "التمييز بين المساواة القيمية (`==`) والمطابقة الهوية (`is`) وتجنّب فخ إعادة استخدام النسخ الجاهزة (Interning).",
      "تطبيق القيم التي تُعامل كصحيحة أو خاطئة في الشروط (Truthiness) والتقييم المختصر ومعامل Walrus `:=` لكتابة شيفرة موجزة وواضحة.",
    ],
    objectivesEn: [
      "Work accurately with arbitrary-precision `int` and IEEE 754 `float`, choosing `Decimal` or `math.isclose()` when precision matters.",
      "Explain why `bool` subclasses `int` and use immutable Unicode `str` slicing idioms.",
      "Distinguish value equality (`==`) from object identity (`is`) and avoid the interning trap.",
      "Apply truthiness, short-circuit evaluation, and the walrus operator `:=` to write concise, safe expressions.",
    ],
    explanationAr: [
      "الأنواع الأساسية هي مفرداتك اليومية: `int` بدقة غير محدودة، و`float` بنظام IEEE 754 الذي يفسّر لماذا لا يساوي `0.1 + 0.2` العدد `0.3` تمامًا ومتى تستبدله بـ`Decimal` في المال، و`bool` بوصفه صنفًا فرعيًا من `int`، و`str` غير القابلة للتغيير مع التقطيع ودعم Unicode، و`None` بوصفها قيمة غياب صريحة لا صفرًا ولا نصًا فارغًا.",
      "القاعدة التي تحميك من أخطاء صامتة: قارن القيم بـ`==` والهوية بـ`is`، ولا تستخدم `is` إلا مع `None` وأمثالها. جرّب كل معامل على قيم حدّية بنفسك، فمعظم أخطاء المبتدئين لا تأتي من جهل الصيغة بل من افتراض سلوك نوع لم يُختبر.",
    ],
    explanationEn: [
      "The basic types are your daily vocabulary: `int` with unlimited precision, `float` in IEEE 754 explaining why `0.1 + 0.2` is not exactly `0.3` and when `Decimal` replaces it for money, `bool` as a subclass of `int`, immutable `str` with slicing and Unicode support, and `None` as an explicit absence, not zero or empty text.",
      "The rule that protects you from silent bugs: compare values with `==` and identity with `is`, reserving `is` for `None` and its kin. Try every operator on edge values yourself; most beginner bugs come not from unknown syntax but from assuming untested type behavior.",
    ],
    sections: [
      {
        title: {
          ar: "الأعداد: `int` بدقة غير محدودة و`float` (IEEE 754) و`Decimal`",
          en: "Numbers: arbitrary-precision `int`, IEEE 754 `float`, and `Decimal`",
        },
        paragraphs: {
          ar: [
            "يمتاز النوع **`int`** في Python بدقّة **غير محدودة (Arbitrary Precision)**: لا يتعرض لفيض عددي (Integer Overflow) كما في C أو Java، بل يتوسّع في الذاكرة طالما توفّرت مساحة (ويمكنك استخدام الشرطة السفلية `1_000_000` لتحسين القراءة). لاحظ أمنيًا أن Python 3.11+ تفرض حدًا افتراضيًا (`4300` رقمًا) عند تحويل `int` ضخم إلى `str` أو العكس للحماية من هجمات حجب الخدمة (DoS).",
            'أما **`float`** فيمثَّل داخليًا بمعيار **IEEE 754** ثنائي بدقة مزدوجة (64 بت). ولأن بعض الكسور العشرية مثل `0.1` و`0.2` لا تُكتَب بتمثيل ثنائي منتهٍ، فإن **`0.1 + 0.2 == 0.3`** يُرجع **`False`** (`0.30000000000000004`). لذلك، استخدم **`math.isclose()`** لمقارنة القياسات العلمية، واستخدم **`decimal.Decimal`** مع **نصوص** (مثل `Decimal("0.1")`) للحسابات المالية الدقيقة.',
          ],
          en: [
            "Python's **`int`** has **arbitrary precision**: it never overflows a 32- or 64-bit register, growing dynamically with available memory (and supports underscore separators like `1_000_000`). For DoS safety, Python 3.11+ limits string-to-int and int-to-string conversions to 4,300 digits by default (`sys.get_int_max_str_digits()`).",
            'Python\'s **`float`** follows IEEE 754 64-bit binary floating point. Because base-10 fractions like `0.1` and `0.2` repeat infinitely in binary, **`0.1 + 0.2 == 0.3`** evaluates to **`False`** (`0.30000000000000004`). Use **`math.isclose()`** for approximate comparisons, and **`decimal.Decimal`** initialized from **strings** (`Decimal("0.1")`) for exact monetary math.',
          ],
        },
        code: {
          language: "python",
          snippet: `import math
from decimal import Decimal

# عدد صحيح دقة عشوائية بشرطات سفلية مقروءة
huge = 10_000_000 ** 10
print(huge > 10**60)  # True

# دقة نقطة عائمة IEEE 754
print(0.1 + 0.2)                          # 0.30000000000000004
print(0.1 + 0.2 == 0.3)                   # False
print(math.isclose(0.1 + 0.2, 0.3))       # True

# حساب قاعدة 10 دقيق لمالية (مرّر سلاسل، لا عائمات!)
price = Decimal("0.1") + Decimal("0.2")
print(price == Decimal("0.3"))            # True`,
          explanation: {
            ar: 'تمرير `Decimal(0.1)` (كـ float) يحفظ خطأ التقريب الثنائي مسبقًا؛ لذا مرّر القيمة كنص `Decimal("0.1")` دائمًا.',
            en: 'Passing a float literal like `Decimal(0.1)` imports the binary rounding error; always construct exact decimals from strings (`Decimal("0.1")`).',
          },
          expectedOutput: `True
0.30000000000000004
False
True
True`,
        },
      },
      {
        title: {
          ar: "`bool` كصنف فرعي من `int`، و`str` غير القابل للتغيير وUnicode، و`None`",
          en: "`bool` as an `int` subclass, immutable Unicode `str`, and `None`",
        },
        paragraphs: {
          ar: [
            "لأسباب تاريخية، يرث النوع **`bool`** مباشرةً من **`int`**: **`True == 1`** و**`False == 0`** و`isinstance(True, int)` يُرجع `True`، لذا يمكنك كتابة `sum(flags)` لعدّ القيم الصائبة في قائمة! لكن يُفضَّل دائمًا عدم خلط البولياني مع الحسابات العامة إلّا في أنماط واضحة مثل عدّ الشروط.",
            "النوع **`str`** هو تسلسل **غير قابل للتغيير (Immutable)** من نقاط ترميز **Unicode**؛ كل عملية مثل `.upper()` أو `.replace()` تُنشئ سلسلةً جديدة دون تعديل الأصلية. يدعم **التقطيع (Slicing)** بالصيغة `s[start:stop:step]` (مثل `s[::-1]` لعكس السلسلة). أما **`None`** فهو كائن مفرد (Singleton) من نوع **`NoneType`** يمثّل غياب القيمة، وتُختَبَر قيمته دائمًا بـ **`is None`** أو **`is not None`**.",
          ],
          en: [
            "For historical compatibility, **`bool`** is a direct subclass of **`int`**: **`True == 1`**, **`False == 0`**, and `isinstance(True, int)` is `True`. That makes idioms like `sum(x > 0 for x in nums)` work cleanly, though you should avoid obscure boolean arithmetic.",
            "Python's **`str`** is an **immutable** sequence of **Unicode** code points (ideal for Arabic, emoji, and multilingual text). Methods like `.upper()` return a new string rather than mutating in place, and slicing uses `s[start:stop:step]` (`s[::-1]` reverses a string). **`None`** is the sole singleton instance of **`NoneType`** representing absence of a value; always compare against it with **`is None`** or **`is not None`**.",
          ],
        },
        code: {
          language: "python",
          snippet: `print(isinstance(True, int), True + True)  # True 2

word = "Python"
print(word[0:3], word[-2:], word[::-1])    # Pyt on nohtyP

# Unicode عربي يعمل أصليًا في str
greeting = "مرحبا"
print(len(greeting), greeting.encode("utf-8"))

result = None
print(result is None)                      # True (فحص اصطلاحي)`,
          explanation: {
            ar: 'لاحظ أن `len("مرحبا")` يُرجع `5` (عدد نقاط Unicode) بينما `encode("utf-8")` يمثّلها بـ 10 بايتات (2 بايت لكل حرف عربي).',
            en: '`len("مرحبا")` counts 5 Unicode code points, whereas UTF-8 encoding takes 10 bytes (2 bytes per Arabic letter).',
          },
          expectedOutput: `True 2
Pyt on nohtyP
5 b'\\xd9\\x85\\xd8\\xb1\\xd8\\xad\\xd8\\xa8\\xd8\\xa7'
True`,
        },
      },
      {
        title: {
          ar: "`==` مقابل `is` وفخ إعادة استخدام النسخ الجاهزة (Interning Trap)",
          en: "`==` vs `is` and the interning trap",
        },
        paragraphs: {
          ar: [
            "يقارن المعامل **`==`** **المساواة في القيمة** (باستدعاء `__eq__`)، بينما يقارن المعامل **`is`** **المطابقة في الهوية** (`id(a) == id(b)` — هل هما نفس الكائن بالضبط في الذاكرة؟).",
            "يقع الكثير من المطورين في **فخ إعادة استخدام النسخ الجاهزة (Interning Trap)**: يحتفظ CPython بنسخ مُخبّأة للأعداد الصحيحة الصغيرة من **`-5` إلى `256`** وبعض السلاسل النصية التي تشبه المعرّفات، لذا قد يُرجع `a is b` القيمة `True` للعدد `100` و`False` للعدد `1000` (خصوصًا عند إنشائهما ديناميكيًا)! القاعدة الذهبية: استخدم **`is`** فقط مع **`None`** والكائنات المفردة (Sentinels)، واستخدم **`==`** لمقارنة كل القيم الأخرى.",
          ],
          en: [
            "**`==`** checks **value equality** (calling `__eq__`), whereas **`is`** checks **object identity** (`id(a) == id(b)` — whether both names reference the exact same object in memory).",
            "This causes the notorious **interning trap**: CPython caches small integers (**`-5` through `256`**) and certain identifier-like strings as an implementation optimization. So `a is b` may accidentally return `True` for `100` and `False` for `1000` computed at runtime! Rule of thumb: reserve **`is`** for **`None`** and intentional singletons; always use **`==`** for values.",
          ],
        },
        code: {
          language: "python",
          snippet: `small_a, small_b = 100, int("100")
big_a, big_b = 1000, int("1000")

print(small_a == small_b, small_a is small_b)  # True True (int صغير مخزّن)
print(big_a == big_b, big_a is big_b)          # True False (كائنات مختلفة!)

list_a = [1, 2]
list_b = [1, 2]
print(list_a == list_b, list_a is list_b)      # True False`,
          explanation: {
            ar: 'تُظهر مقارنة `1000` مع `int("1000")` أن `==` يظل موثوقًا دائمًا بينما `is` يعتمد على تفاصيل تحسين الذاكرة في CPython.',
            en: 'Comparing `1000` with `int("1000")` proves why `==` is reliable for values while `is` exposes CPython caching details.',
          },
          expectedOutput: `True True
True False
True False`,
        },
      },
      {
        title: {
          ar: "القيم التي تُعامل كصحيحة أو خاطئة في الشروط (Truthiness)، والمعاملات، والتقييم المختصر، وWalrus `:=`",
          en: "Truthiness, operators, short-circuiting, and the walrus operator `:=`",
        },
        paragraphs: {
          ar: [
            'يمكن اختبار أي كائن في سياق منطقي في Python (مثل `if x:`). القيم الخاطئة (**Falsy**) المحدّدة قياسيًا هي: `None`، و`False`، والأصفار (`0`, `0.0`, `0j`, `Decimal(0)`), والمجموعات والنصوص الفارغة (`""`, `[]`, `{}`, `set()`, `()`, `range(0)`). كل ما عدا ذلك يُعَدّ صادقًا (**Truthy**).',
            "المعاملات الحسابية تشمل القسمة الحقيقية `/` (تُعيد دائمًا `float`)، والقسمة الصحيحة `//` (نحو الأسفل نحو −∞)، والباقي `%`، والأس `**`. كما تدعم Python **سلسلة المقارنات** الطبيعية مثل `0 <= score <= 100`. أمّا **`and`** و**`or`** فتعملان بـ **التقييم المختصر (Short-Circuiting)** وتُعيدان **أحد المُعاملَين الفعليَّين** وليس بالضرورة `bool`! وأخيرًا يتيح **معامل Walrus (`:=`)** (PEP 572) إسناد قيمة لمتغير وإعادتها داخل تعبير واحد مثل شرط `if` أو حلقة `while`.",
          ],
          en: [
            'Any Python object can be tested for truthiness. Standard **falsy** values are `None`, `False`, zero numbers (`0`, `0.0`, `0j`, `Decimal(0)`), and empty sequences/collections (`""`, `[]`, `{}`, `set()`, `()`, `range(0)`). Everything else is **truthy** unless its class customizes `__bool__` or `__len__`.',
            "Arithmetic operators distinguish true division `/` (always returns `float`), floor division `//` (rounds toward negative infinity), modulo `%`, and exponentiation `**`. Comparisons can be **chained** naturally (`0 <= score <= 100`). **`and`** and **`or`** **short-circuit** and return the deciding **operand itself** (not always a `bool`). Finally, the **walrus operator `:=`** (PEP 572) assigns and returns a value inside an expression, avoiding duplicate computation.",
          ],
        },
        code: {
          language: "python",
          snippet: `print(7 / 2, 7 // 2, -7 // 2, 7 % 2, 2 ** 3)  # 3.5 3 -4 1 8

# قصر دائرة يعيد قيمة معامل فعلية
raw_name = ""
display_name = raw_name or "Guest"
print(display_name)  # Guest

# مقارنة متسلسلة
score = 85
print(0 <= score <= 100)  # True

# عامل walrus := (أسند واختبر في تعبير واحد)
text = "Python 3.12"
if (n := len(text)) > 8:
    print(f"Length is {n}")`,
          explanation: {
            ar: 'لاحظ أن `-7 // 2` يساوي `-4` (وليس `-3`) لأن `//` يقرّب نحو سالب ما لا نهاية، وأن `raw_name or "Guest"` أعاد النص `"Guest"` مباشرةً.',
            en: '`-7 // 2` evaluates to `-4` (not `-3`) because Python\'s floor division rounds toward −∞, and `raw_name or "Guest"` returns the fallback string directly.',
          },
          expectedOutput: `3.5 3 -4 1 8
Guest
True
Length is 11`,
        },
        table: {
          title: {
            ar: "ملخص المعاملات وسلوكها الدقيق في Python",
            en: "Quick reference of key Python operators",
          },
          headers: {
            ar: ["المعامل", "الوظيفة", "ملاحظة مهمة"],
            en: ["Operator", "Purpose", "Key nuance"],
          },
          rows: [
            {
              cellsAr: [
                "`/` مقابل `//`",
                "قسمة حقيقية / صحيحة",
                "`/` تُعيد `float` دائمًا؛ `//` تقرّب نحو −∞",
              ],
              cellsEn: [
                "`/` vs `//`",
                "True / floor division",
                "`/` always yields `float`; `//` floors toward −∞",
              ],
            },
            {
              cellsAr: [
                "`==` مقابل `is`",
                "مساواة قيمة / هوية",
                "استخدم `is` فقط مع `None` والكائنات المفردة",
              ],
              cellsEn: [
                "`==` vs `is`",
                "Value / identity equality",
                "Reserve `is` for `None` and singletons",
              ],
            },
            {
              cellsAr: [
                "`and` / `or`",
                "منطق مختصر",
                "يُرجع المُعامل الفعلي لا `bool` فقط",
              ],
              cellsEn: [
                "`and` / `or`",
                "Short-circuit logic",
                "Returns the actual operand, not just `bool`",
              ],
            },
            {
              cellsAr: [
                "`:=`",
                "إسناد تعبيري (Walrus)",
                "يُحاط بأقواس عند الحاجة مثل `if (n := len(x)):`",
              ],
              cellsEn: [
                "`:=`",
                "Assignment expression (Walrus)",
                "Parenthesize inside comparisons like `if (n := len(x)) > 5:`",
              ],
            },
          ],
        },
      },
          {
        title: {
          ar: "تعمّق من الدرس الأول: كيف يعمل CPython والتنميط من الداخل",
          en: "Deepening from lesson one: how CPython and typing work inside",
        },
        paragraphs: {
          ar: [
            "القسمين التاليين نُقلا من الدرس الأول حتى تبدأ خفيفًا بالمتغيرات والطباعة، والآن بعد معرفة الأنواع صار وقتهما: نموذج تنفيذ CPython من المصدر إلى bytecode، والتنميط الديناميكي والقوي ومراجع الكائنات. اقرأهما الآن واربطهما بما رأيته في أنواع هذا الدرس، خاصة فرق == عن is وفخ إعادة استخدام النسخ.",
          ],
          en: [
            "The next two sections moved from lesson one so you could start light with variables and printing; now that you know types, their time has come: CPython's execution model from source to bytecode, and dynamic strong typing with object references. Read them now and connect them to this lesson's types, especially == versus is and the interning trap.",
          ],
        },
      },
      {
        title: {
          ar: "نموذج تنفيذ CPython: من الشيفرة المصدرية إلى bytecode ثم الآلة الافتراضية",
          en: "The CPython execution model: source code to bytecode to virtual machine",
        },
        paragraphs: {
          ar: [
            "يُقال عادةً إن **Python** لغة مُفسَّرة (Interpreted)، لكن الدقّة الهندسية في المفسّر الرسمي **CPython** أن التنفيذ يمرّ بمرحلتَين متكاملتَين: أوّلًا يترجم المفسّر شيفرة المصدر (`.py`) إلى **شيفرة بايت (Bytecode)** مستقلة عن المنصّة ويُخزّنها مؤقتًا للوحدات المستوردة داخل المجلد **`__pycache__`** بامتداد `.pyc`. ثانيًا، تقوم **آلة Python الافتراضية (PVM)** بتنفيذ تعليمات الـ bytecode خطوةً بخطوة داخل حلقة التقييم الرئيسية.",
            "بفضل هذه المعمارية، تتجنّب Python إعادة تحليل وترجمة الوحدات المستوردة في كل تشغيل، مع احتفاظها بسهولة التجربة والتطوير السريع. يمكنك فحص تعليمات الـ bytecode لأي دالة باستخدام الوحدة القياسية **`dis`**.",
          ],
          en: [
            "Python is commonly called an interpreted language, but in the reference **CPython** implementation execution actually happens in two steps: first, source code (`.py`) is compiled into platform-independent **bytecode** (cached for imported modules under **`__pycache__`** as `.pyc` files). Second, the **Python Virtual Machine (PVM)** executes those bytecode instructions one by one inside its evaluation loop.",
            "This design avoids re-parsing imported modules on every run while preserving Python's rapid edit-run workflow. You can inspect the bytecode generated for any function with the standard-library **`dis`** module.",
          ],
        },
        code: {
          language: "python",
          snippet: `import dis


def greet(name: str) -> str:
    return f"Hello, {name}!"


# افحص بايت كود منفذ بـCPython VM
dis.dis(greet)`,
          expectedOutput:
            "RESUME 0\nLOAD_CONST 1 ('Hello, ')\nLOAD_FAST 0 (name)\nFORMAT_VALUE 0\nLOAD_CONST 2 ('!')\nBUILD_STRING 3\nRETURN_VALUE\n(تختلف الإزاحات باختلاف إصدار CPython)",
          explanation: {
            ar: "تُظهر الدالة `dis.dis()` تعليمات الـ bytecode الفعلية التي ينفّذها CPython مثل `LOAD_FAST` و`FORMAT_VALUE` و`BUILD_STRING` و`RETURN_VALUE`.",
            en: "`dis.dis()` prints the exact bytecode instructions CPython executes, such as `LOAD_FAST`, `FORMAT_VALUE`, `BUILD_STRING`, and `RETURN_VALUE`.",
          },
        },
      },
      {
        title: {
          ar: "التنميط الديناميكي والقوي، والكائنات والمراجع (`id()` و`type()`)",
          en: "Dynamic vs strong typing, objects, and references (`id()` & `type()`)",
        },
        paragraphs: {
          ar: [
            'تمتلك Python نظام أنواع **ديناميكيًا (Dynamic)** و**قويًا (Strong)** في آنٍ واحد. يعني **ديناميكيًا** أن النوع يرتبط بالقيمة (الكائن) نفسه في وقت التشغيل لا باسم المتغير، لذا يمكنك إعادة إسناد اسم المتغير إلى قيمة من نوع مختلف. أما **قويًا** فيعني أن Python لا تُجري تحويلات ضمنية خطرة بين أنواع غير متوافقة: التعبير `"5" + 3` يرفع خطأ `TypeError` مباشرةً بدل أن ينتج `"53"` أو `8`.',
            "في Python، **كل قيمة هي كائن (Object)** يملك ثلاث صفات أساسية وفق نموذج البيانات الرسمي: **هوية** فريدة طوال عمره يُرجعها `id(obj)` (تمثّل عنوان الذاكرة في CPython)، و**نوع** ثابت يُرجعه `type(obj)`، و**قيمة** قد تكون قابلة للتغيير (Mutable) أو غير قابلة للتغيير (Immutable). فكّر في اسم المتغير كبطاقة (Label / Reference) تشير إلى الكائن لا كصندوق يحتوي عليه؛ فعند كتابة `b = a` يشير الاسمان إلى الكائن نفسه تمامًا.",
          ],
          en: [
            'Python is both **dynamically typed** and **strongly typed**. **Dynamic** means types belong to runtime objects rather than variable names, so a name can later be rebound to an object of another type. **Strong** means Python refuses unsafe implicit coercions between incompatible types: `"5" + 3` raises `TypeError` instead of silently producing `"53"` or `8`.',
            "According to Python's data model, **every value is an object** with three attributes: an **identity** returned by `id(obj)` (its memory address in CPython while alive), a fixed **type** returned by `type(obj)`, and a **value** (mutable or immutable). Treat variables as **labels referencing objects**, not boxes storing bytes: `b = a` binds a second name to the exact same object.",
          ],
        },
        code: {
          language: "python",
          snippet: `x = 42
y = x  # اسمان يشيران نفس كائن int

print(type(x))        # <class 'int'>
print(id(x) == id(y)) # True: هوية كائن متطابقة

# إعادة ربط x تشير وسمًا لكائن جديد؛ y يبقى بلا لمس
x = "forty-two"
print(type(x), type(y))  # <class 'str'> <class 'int'>

# كتابة قوية: Python يحظر دمج str + int ضمنيًا
# print("Age: " + 25)  -> TypeError: can only concatenate str (not "int") to str`,
          explanation: {
            ar: "عند إعادة إسناد `x` إلى نص، ينتقل الملصق `x` إلى كائن `str` جديد بينما يبقى `y` مشيرًا إلى الكائن `42` دون أي تعديل.",
            en: "Rebinding `x` to a string moves only the `x` label to a new `str` object; `y` still references the original `42` integer.",
          },
          expectedOutput: `<class 'int'>
True
<class 'str'> <class 'int'>`,
        },
        table: {
          title: {
            ar: "تصنيف أنظمة الأنواع: مقارنة Python مع لغات أخرى",
            en: "Type system matrix: dynamic/static vs strong/weak",
          },
          headers: {
            ar: ["الخاصية", "المعنى", "مثال سلوكي في Python"],
            en: ["Property", "Meaning", "Behavior in Python"],
          },
          rows: [
            {
              cellsAr: [
                "ديناميكي (Dynamic)",
                "فحص الأنواع يتم وقت التشغيل وعلى مستوى الكائن",
                '`x = 10; x = "hi"` مسموح',
              ],
              cellsEn: [
                "Dynamic",
                "Types live on objects and are checked at runtime",
                '`x = 10; x = "hi"` is valid',
              ],
            },
            {
              cellsAr: [
                "قوي (Strong)",
                "لا تحويلات ضمنية غير آمنة بين أنواع مختلفة",
                '`"10" + 5` يرفع `TypeError`',
              ],
              cellsEn: [
                "Strong",
                "No unsafe implicit coercion across incompatible types",
                '`"10" + 5` raises `TypeError`',
              ],
            },
            {
              cellsAr: [
                "تلميحات الأنواع (Type Hints)",
                "اختيارية وتُفحص بأدوات خارجية مثل mypy",
                "`count: int = 0` لا يمنع الإسناد وقت التشغيل",
              ],
              cellsEn: [
                "Type hints",
                "Optional annotations checked by static tools like mypy",
                "`count: int = 0` is not enforced at runtime",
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
          ar: "مقارنة `float` مباشرةً عبر `==` في العمليات المالية",
          en: "Comparing floats with `==` for monetary calculations",
        },
        body: {
          ar: 'بسبب أخطاء التقريب الثنائي في IEEE 754 (`0.1 + 0.2 != 0.3`)، لا تستخدم `float` أبدًا للمبالغ المالية؛ استخدم `Decimal("...")` أو خزّن المبالغ كأعداد صحيحة بأصغر وحدة (مثل القروش أو السنتات).',
          en: 'Binary rounding (`0.1 + 0.2 != 0.3`) makes `float` unsafe for currency. Use `Decimal("...")` or store integer minor units (e.g., cents).',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الاعتماد على `if value:` عندما تكون القيمة `0` صالحة",
          en: 'Using `if value:` when `0` or `""` is a valid value',
        },
        body: {
          ar: "العدد `0` قيمة خاطئة (Falsy)، لذا `if count:` يتجاهل الصفر! للتمييز بين الصفر وغياب القيمة استخدم `if count is not None:`.",
          en: "`0` is falsy, so `if count:` treats a valid zero as missing. When distinguishing `0` from absent data, write `if count is not None:`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: حاسبة فاتورة دقيقة بـ `Decimal`",
          en: "Exercise 1: Exact tax calculation with `Decimal`",
        },
        prompt: {
          ar: "اكتب دالة `total_with_tax(subtotal: str, tax_rate: str) -> Decimal` تحسب الإجمالي بدقة عشرية كاملة وتقرّبه لمنزلتَين عشريتَين باستخدام `ROUND_HALF_UP`.",
          en: "Write `total_with_tax(subtotal: str, tax_rate: str) -> Decimal` to compute the exact total rounded to two decimal places using `ROUND_HALF_UP`.",
        },
        hint: {
          ar: 'استخدم `total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`.',
          en: 'Use `total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)`.',
        },
        solution: {
          language: "python",
          code: `from decimal import Decimal, ROUND_HALF_UP


def total_with_tax(subtotal: str, tax_rate: str) -> Decimal:
    """Calculate exact subtotal + tax rounded to 2 decimal places."""
    base = Decimal(subtotal)
    rate = Decimal(tax_rate)
    total = base * (Decimal("1") + rate)
    return total.quantize(Decimal("0.01"), rounding=ROUND_HALF_UP)


print(total_with_tax("19.99", "0.15"))  # 22.99`,
          explanation: {
            ar: "تحافظ `Decimal` على الدقة العشرية التامة وتُقرّب النتيجة النهائية وفق قاعدة محاسبية صريحة.",
            en: "`Decimal` keeps exact base-10 precision throughout and applies explicit monetary rounding at the end.",
          },
        },
      },
    ],
    takeawaysAr: [
      '`int` في Python بدقة غير محدودة، بينما `float` يخضع لـ IEEE 754 — استخدم `Decimal("...")` للأموال و`math.isclose()` للقياسات.',
      "`bool` يرث من `int` (`True == 1`)، و`str` غير قابل للتغيير ويدعم Unicode والتقطيع `s[start:stop:step]`.",
      "استخدم `is` فقط مع `None` والكائنات المفردة، و`==` لقيم الأعداد والنصوص لتفادي فخ إعادة استخدام النسخ الجاهزة (Interning).",
      "معاملات `and`/`or` تُعيد أحد المُعاملَين الفعليَّين بالتقييم المختصر، و`:=` يجمع الإسناد والتقييم في تعبير واحد.",
    ],
    takeawaysEn: [
      'Python `int` has arbitrary precision; `float` follows IEEE 754 — prefer `Decimal("...")` for money and `math.isclose()` for floats.',
      "`bool` subclasses `int` (`True == 1`), and `str` is an immutable Unicode sequence supporting slicing.",
      "Reserve `is` for `None` and singletons; use `==` for values to avoid the CPython interning trap.",
      "`and`/`or` short-circuit returning actual operands, while `:=` binds and returns a value inside an expression.",
    ],
    glossary: [
      {
        term: "IEEE 754",
        definition: {
          ar: "المعيار القياسي لتمثيل الأعداد العشرية الثنائية في الحاسوب، وهو سبب عدم تمثيل `0.1` بدقة تامة في `float`.",
          en: "The standard binary floating-point representation where base-10 fractions like `0.1` cannot be stored exactly.",
        },
      },
      {
        term: "Interning",
        definition: {
          ar: "تحسين في CPython يعيد استخدام الكائن نفسه لبعض الأعداد الصغيرة (`-5..256`) وبعض النصوص، مما يجعل `is` مضلِّلًا للقيم.",
          en: "A CPython optimization that reuses objects for small ints (`-5..256`) and certain strings, making `is` misleading for value comparisons.",
        },
      },
      {
        term: "Truthiness",
        definition: {
          ar: "قاعدة تقييم أي كائن في سياق منطقي مثل `if x:` إلى صادق أو خاطئ.",
          en: "Python's rules for evaluating any object as true or false in a boolean context.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Core types, operators, and precision demo in Python 3.12."""

import math
from decimal import Decimal


def summarize_order(unit_price: str, count: int, coupon: str = "") -> str:
    """Compute exact order total and display label cleanly."""
    total = Decimal(unit_price) * count
    label = coupon or "No coupon"
    in_range = 1 <= count <= 100
    if (length := len(label)) > 0 and in_range:
        return f"Items: {count} | Total: \${total:.2f} | Tag: {label} ({length} chars)"
    return "Invalid order parameters."


print(summarize_order("12.30", 3))
print(f"float trap: {0.1 + 0.2}, isclose={math.isclose(0.1 + 0.2, 0.3)}")
print(f"bool subclass of int: {isinstance(True, int)}, sum={sum([True, False, True])}")`,
    quiz: [
      {
        questionAr:
          "لماذا يُرجع التعبير `0.1 + 0.2 == 0.3` القيمة `False` في Python؟",
        questionEn:
          "Why does `0.1 + 0.2 == 0.3` evaluate to `False` in Python?",
        optionsAr: [
          "لأن Python تقرّب كل الأعداد إلى أقرب عدد صحيح قبل المقارنة",
          "لأن `float` يتبع معيار IEEE 754 الثنائي الذي لا يمثّل `0.1` و`0.2` بدقة تامة",
          "لأن `==` يقارن هوية الكائنات بدل قيمتها",
          "لأن `0.3` يُعامَل كسلسلة نصية تلقائيًا",
        ],
        optionsEn: [
          "Because Python truncates floats to integers before comparing them",
          "Because `float` uses IEEE 754 binary representation where `0.1` and `0.2` are repeating fractions",
          "Because `==` compares object identity rather than numeric value",
          "Because `0.3` is implicitly parsed as a string literal",
        ],
        answer: 1,
        explanationAr:
          "الأعداد العشرية `float` ثنائية التمثيل (IEEE 754)، لذا `0.1 + 0.2` ينتج `0.30000000000000004`. استخدم `Decimal` أو `math.isclose()`.",
        explanationEn:
          "Binary IEEE 754 floats produce `0.30000000000000004` for `0.1 + 0.2`. Use `Decimal` for exact decimal math or `math.isclose()` for tolerances.",
      },
      {
        questionAr:
          "ما النتيجة المتوقعة للتعبير `isinstance(True, int)` و`True + 4`؟",
        questionEn:
          "What do `isinstance(True, int)` and `True + 4` evaluate to?",
        optionsAr: [
          "`False` ثم `TypeError`",
          "`True` ثم `TypeError`",
          "`False` ثم `4`",
          "`True` ثم `5`",
        ],
        optionsEn: [
          "`False`, then `TypeError`",
          "`True`, then `TypeError`",
          "`False`, then `4`",
          "`True`, then `5`",
        ],
        answer: 3,
        explanationAr:
          "النوع `bool` صنف فرعي مباشر من `int` في Python، حيث `True` يساوي `1` و`False` يساوي `0`.",
        explanationEn:
          "`bool` subclasses `int` in Python, with `True` equal to `1` and `False` equal to `0`.",
      },
      {
        questionAr:
          "متى يجب استخدام المعامل `is` بدلًا من `==` في شيفرة Python؟",
        questionEn:
          "When should you prefer the `is` operator over `==` in Python?",
        optionsAr: [
          "عند المقارنة مع الكائنات المفردة مثل `None` أو التحقّق من الهوية نفسه",
          "عند مقارنة الأعداد الصحيحة الصغيرة بين `-5` و`256`",
          "عند مقارنة سلسلتَين نصيتَين قادمَتين من المستخدم",
          "عند مقارنة قائمتَين تحتويان على القيم نفسها",
        ],
        optionsEn: [
          "When checking against singletons like `None` or explicitly testing object identity",
          "When comparing small integers between `-5` and `256`",
          "When comparing two strings received from user input",
          "When comparing two lists containing identical elements",
        ],
        answer: 0,
        explanationAr:
          "المقارنة بـ `is` تختبر الهوية (`id`) فقط وقد تتأثر بإعادة استخدام النسخ الجاهزة (Interning) للأعداد والنصوص؛ لذا تُخصَّص لـ `None` والكائنات المفردة.",
        explanationEn:
          "`is` checks object identity and is affected by interning for ints and strings, so it should be reserved for `None` and singletons.",
      },
      {
        questionAr: 'ما ناتج التعبير `"" or "default"` في Python؟',
        questionEn:
          'What does the expression `"" or "default"` evaluate to in Python?',
        optionsAr: ["`True`", "`False`", '`"default"`', '`""`'],
        optionsEn: ["`True`", "`False`", '`"default"`', '`""`'],
        answer: 2,
        explanationAr:
          'المعامل `or` يعمل بالتقييم المختصر ويُعيد أوّل قيمة صادقة (Truthy) فعليًا وهي `"default"`، لا القيمة البوليانية `True`.',
        explanationEn:
          'The `or` operator short-circuits and returns the first truthy operand itself (`"default"`), not the boolean `True`.',
      },
          {
        questionAr: "ما الترتيب الصحيح لمراحل تنفيذ ملف Python في CPython؟",
        questionEn:
          "What is the accurate execution pipeline for a Python file in CPython?",
        optionsAr: [
          "تحويل مباشر إلى شيفرة آلة أصلية (Native Binary) قبل التشغيل",
          "تنفيذ النص حرفًا بحرف دون أي مرحلة تحليل أو ترجمة",
          "تحويل المصدر إلى bytecode ثم تنفيذه على آلة Python الافتراضية (PVM)",
          "تحويله إلى JavaScript ثم تشغيله داخل المتصفح",
        ],
        optionsEn: [
          "Direct ahead-of-time compilation to a native machine binary",
          "Character-by-character interpretation with no parsing or compilation step",
          "Compiling source to bytecode, then executing it on the Python Virtual Machine (PVM)",
          "Transpiling to JavaScript for execution inside a browser",
        ],
        answer: 2,
        explanationAr:
          "يترجم CPython الشيفرة المصدرية أوّلًا إلى bytecode (وتُحفَظ للوحدات المستوردة في `__pycache__`) ثم تنفّذها الآلة الافتراضية.",
        explanationEn:
          "CPython compiles source code into bytecode (cached in `__pycache__` for imported modules) and then executes it on the PVM.",
      },
      {
        questionAr: 'ماذا يحدث عند تنفيذ التعبير `"10" + 5` في Python ولماذا؟',
        questionEn:
          'What happens when you evaluate `"10" + 5` in Python, and why?',
        optionsAr: [
          "يرفع `TypeError` لأن Python قوية التنميط ولا تدمج `str` مع `int` ضمنيًا",
          'يُرجع `"105"` لأنها تحوّل الرقم إلى نص تلقائيًا',
          "يُرجع `15` لأنها تحوّل النص إلى عدد صحيح تلقائيًا",
          "يُرجع `None` بصمت",
        ],
        optionsEn: [
          "Raises `TypeError` because Python is strongly typed and rejects implicit `str + int` coercion",
          'Returns `"105"` by automatically converting the integer to a string',
          "Returns `15` by automatically parsing the string as an integer",
          "Silently returns `None`",
        ],
        answer: 0,
        explanationAr:
          "التنميط القوي في Python يمنع التحويلات الضمنية غير الآمنة بين أنواع غير متوافقة ويرفع `TypeError`.",
        explanationEn:
          "Strong typing prevents unsafe implicit coercions between incompatible types, immediately raising `TypeError`.",
      },
      {
        questionAr: "أي خيار يصف الدالة `id(obj)` في Python بدقة؟",
        questionEn: "Which statement accurately describes `id(obj)` in Python?",
        optionsAr: [
          "تُرجع قيمة النص العشوائي لتسمية المتغير",
          'تُرجع نوع الكائن كنص مثل `"int"`',
          "تُرجع نسخة جديدة من الكائن في الذاكرة",
          "تُرجع عددًا صحيحًا يمثّل الهوية الفريدة للكائن طوال فترة بقائه حيًا",
        ],
        optionsEn: [
          "Returns the hash of the variable's identifier name",
          'Returns the object\'s type name as a string such as `"int"`',
          "Returns a deep copy of the object in memory",
          "Returns an integer representing the object's unique identity for its lifetime",
        ],
        answer: 3,
        explanationAr:
          "`id(obj)` يُرجع هوية الكائن الفريدة (عنوانه في الذاكرة في CPython طوال عمره)، بينما `type(obj)` يُرجع نوعه.",
        explanationEn:
          "`id(obj)` returns a unique integer identity for the object while it exists (its memory address in CPython), whereas `type(obj)` returns its type.",
      },
    ],
  },
  {
    slug: "python-control-flow",
    titleAr:
      "التحكّم بالتدفق: `if/elif/else`، مطابقة الأنماط `match/case`، الحلقات، وجملة `else` للحلقات",
    titleEn:
      "Control Flow: `if/elif/else`, `match/case` structural pattern matching, loops, and loop `else`",
    summaryAr:
      "كيف تتحكّم بمسار التنفيذ في Python 3.12 بأسلوب Pythonic: عبارات `if/elif/else`، والتعبير الشرطي المختصر، ومطابقة الأنماط الهيكلية `match/case` (مع الحراس `if` وأنماط القوائم والقواميس وفخ التقاط الأسماء)، وحلقة `for` عبر الكائنات القابلة للتكرار (Iterables)، وأدوات التكرار النظيفة `range()` و`enumerate()` و`zip(..., strict=True)`، وحلقة `while`، وتعليمات `break` و`continue` و`pass`، والدلالة الحقيقية لجملة `else` بعد الحلقات.",
    summaryEn:
      "Writing Pythonic control flow in Python 3.12: `if/elif/else`, conditional expressions, structural pattern matching with `match/case` (PEP 634 guards, OR/sequence/mapping patterns, capture-name pitfall), `for` over iterables, `range()`, `enumerate()`, `zip(..., strict=True)`, `while`, `break`/`continue`/`pass`, and the loop `else` ('no-break') clause.",
    duration: "70 دقيقة",
    source: "https://docs.python.org/3.12/tutorial/controlflow.html",
    prerequisitesAr: [
      "الدرس السابق: الأنواع الأساسية، القيم التي تُعامل كصحيحة أو خاطئة في الشروط (Truthiness)، والمعاملات المنطقية.",
      "فهم مفهوم القوائم (Lists) والصفوف (Tuples) والقواميس (Dicts) بشكل أولي.",
    ],
    prerequisitesEn: [
      "Previous lesson: core types, truthiness, and logical operators.",
      "Introductory familiarity with lists, tuples, and dictionaries.",
    ],
    objectivesAr: [
      "كتابة تفرّعات واضحة باستخدام `if/elif/else` والتعبير الشرطي الثلاثي دون تعقيد متداخل.",
      "تطبيق مطابقة الأنماط الهيكلية `match/case` (بما فيها الحراس `if` وأنماط التسلسلات والقواميس) مع تفادي فخ التقاط المتغيرات.",
      "استخدام `for` مع `range()` و`enumerate()` و`zip(..., strict=True)` بأسلوب Pythonic بدل الفهارس اليدوية.",
      "التحكم بالحلقات عبر `break` و`continue` و`pass` وشرح معنى جملة `else` المرفقة بالحلقة (لم يُنفَّذ `break`).",
    ],
    objectivesEn: [
      "Write flat, readable branches with `if/elif/else` and ternary conditional expressions.",
      "Apply structural pattern matching via `match/case` (guards, sequence/mapping patterns) while avoiding the capture-variable pitfall.",
      "Iterate idiomatically with `for`, `range()`, `enumerate()`, and `zip(..., strict=True)` instead of manual index counters.",
      "Control loops using `break`, `continue`, `pass`, and the loop `else` ('no-break') clause.",
    ],
    explanationAr: [
      "التحكم بالتدفق هو اتخاذ القرار داخل البرنامج: `if/elif/else` للفروع، والتعبير الشرطي المختصر للقيم، ومطابقة الأنماط الهيكلية `match/case` عندما تصف شكل البيانات لا قيمتها فقط، مع الحراس وأنماط القوائم والقواميس وفخ التقاط الأسماء الذي يحوّل ما تظنه ثابتًا إلى متغير جديد.",
      "في الحلقات، فكّر بـ`for` على قابل للتكرار لا بعدّاد يدوي، واستخدم `range` و`enumerate` و`zip` لشيفرة نظيفة، وافهم جملة `else` للحلقات بوصفها «لم يحدث كسر». كل مثال هنا صغير عمدًا: شغّله، ثم اكسر شرطًا واحدًا ولاحظ تغيّر المسار.",
    ],
    explanationEn: [
      "Control flow is decision-making inside the program: `if/elif/else` for branches, the conditional expression for values, and structural pattern matching `match/case` when you describe data shape, not just value, with guards, sequence and mapping patterns, and the name-capture trap that turns what you think is a constant into a new variable.",
      "In loops, think `for` over an iterable, not a manual counter; use `range`, `enumerate`, and `zip` for clean code, and understand loop `else` as 'no break happened'. Every example is deliberately small: run it, then break one condition and watch the path change.",
    ],
    sections: [
      {
        title: {
          ar: "عبارات `if/elif/else` والتعبير الشرطي المختصر",
          en: "`if/elif/else` statements and conditional expressions",
        },
        paragraphs: {
          ar: [
            "تُقيَّم سلسلة **`if / elif / else`** من الأعلى إلى الأسفل وتنفّذ **أوّل فرع صادق فقط** ثم تتخطى الباقي. في الدوال، يُنصح بنمط **العودة المبكرة (Guard Clauses)** لتقليل تداخل المسافات البادئة وجعل المسار الأساسي واضحًا للقارئ.",
            "لاختيار قيمة واحدة من شرط بسيط، توفّر Python **التعبير الشرطي (Conditional Expression)**: **`a if condition else b`**. لاحظ ترتيبها القريب من اللغة الطبيعية، ولا تُسرف في تداخل تعبيرين شرطيين في سطر واحد حتى لا يضعف الوضوح.",
          ],
          en: [
            "An **`if / elif / else`** chain evaluates conditions top-to-bottom, executing **only the first truthy branch**. Inside functions, prefer **guard clauses** (early `return`) to keep nesting shallow and the main path easy to read.",
            "For selecting between two values inline, Python provides the **conditional expression**: **`a if condition else b`**. Avoid nesting multiple conditional expressions on a single line — fall back to a regular `if/elif/else` block whenever readability drops.",
          ],
        },
        code: {
          language: "python",
          snippet: `def grade_label(score: int) -> str:
    """Map a 0-100 score to a concise letter grade."""
    if not (0 <= score <= 100):
        raise ValueError("Score must be between 0 and 100.")
    if score >= 90:
        return "A"
    elif score >= 80:
        return "B"
    elif score >= 70:
        return "C"
    return "D"


status = "Pass" if 85 >= 70 else "Review"
print(grade_label(92), status)`,
          explanation: {
            ar: "تحقّق `not (0 <= score <= 100)` يعالج الإدخال الخاطئ مبكرًا (Guard Clause)، والتعبير الثلاثي يحدّد `status` في سطر واحد مقروء.",
            en: "The guard clause rejects out-of-range scores up front, and the conditional expression picks `status` cleanly inline.",
          },
          expectedOutput: `A Pass`,
        },
      },
      {
        title: {
          ar: "مطابقة الأنماط الهيكلية `match/case` (PEP 634)",
          en: "Structural pattern matching with `match/case` (PEP 634)",
        },
        paragraphs: {
          ar: [
            "أضافت Python 3.10 عبارة **`match/case`**، وهي ليست مجرّد `switch` تقليدية بل **مطابقة أنماط هيكلية (Structural Pattern Matching)**: تفحص شكل البيانات (قائمة، قاموس، كائن، صف) وتفكّك قيمها إلى متغيرات في آنٍ واحد. يدعم كل `case` نمط البديل **`|`** (OR)، وحارسًا شرطيًا إضافيًا **`if ...`** (Guard)، وحرف البدل **`_`** لمطابقة أي حالة متبقية.",
            "**انتبه لفخ مهم:** الاسم المجرّد داخل `case` (مثل `case target:`) يعمل كـ **نمط التقاط (Capture Pattern)** يقبل أي قيمة ويُسندها إلى متغير محلي، **ولا يقارن** بقيمة متغير موجود مسبقًا! لمقارنة قيمة ثابتة، استخدم اسمًا منقوطًا (مثل `Status.OK` أو `Color.RED`).",
          ],
          en: [
            "Introduced in Python 3.10, **`match/case`** is far more powerful than a C-style `switch`: it performs **structural pattern matching**, checking the shape of sequences, mappings, tuples, and objects while unpacking their fields directly. Cases support **`|`** OR-patterns, conditional **guards** (`if ...`), and the wildcard **`_`** catch-all.",
            "**Important pitfall:** a bare variable name in a `case` (like `case expected:`) is a **capture pattern** — it matches *anything* and binds it to `expected`, rather than comparing against an existing variable! To match a constant value, use a dotted attribute lookup (like `HTTPStatus.OK` or an `Enum` member).",
          ],
        },
        code: {
          language: "python",
          snippet: `def handle_event(event: dict[str, object]) -> str:
    """Dispatch structured API-like events using match/case."""
    match event:
        case {"type": "login", "user": str(name)}:
            return f"User logged in: {name}"
        case {"type": "purchase", "amount": amount} if isinstance(amount, (int, float)) and amount > 0:
            return f"Charged \${amount:.2f}"
        case {"type": "logout" | "timeout"}:
            return "Session ended"
        case _:
            return "Ignored unknown event"


print(handle_event({"type": "login", "user": "Sami"}))
print(handle_event({"type": "purchase", "amount": 49.5}))
print(handle_event({"type": "timeout"}))`,
          explanation: {
            ar: "تحقّق الأنماط من بنية القاموس ونوع `user` وقيمة `amount` عبر الحارس `if` في صيغة تصريحية واضحة تمامًا.",
            en: "Each `case` matches the dictionary structure, checks types (`str(name)`), or applies an `if` guard cleanly without nested lookups.",
          },
          expectedOutput: `User logged in: Sami
Charged $49.50
Session ended`,
        },
      },
      {
        title: {
          ar: "حلقات `for` عبر الكائنات القابلة للتكرار و`range()` و`enumerate()` و`zip()`",
          en: "`for` over iterables with `range()`, `enumerate()`, and `zip()`",
        },
        paragraphs: {
          ar: [
            "لا تُشبه حلقة **`for`** في Python حلقة `for (i = 0; i < n; i++)` التقليدية؛ بل تمرّ مباشرةً عبر عناصر أي **كائن قابل للتكرار (Iterable)** مثل قائمة أو نص أو قاموس أو ملف. تجنّب كتابة `for i in range(len(items)):` متى أمكنك التكرار مباشرةً أو استخدام الأدوات القياسية.",
            "للتكرار العددي، تُنتج **`range(start, stop, step)`** كائنًا كسولًا (Lazy) لا يحجز قائمة كاملة في الذاكرة (الحد الأعلى `stop` **غير مُضمَّن**). وعند الحاجة للفهرس مع العنصر استخدم **`enumerate(items, start=1)`**. أمّا للمرور بالتوازي على أكثر من تسلسل، فاستخدم **`zip(a, b, strict=True)`** (المضافة في Python 3.10) التي ترفع `ValueError` بدل بتر العناصر الصامت إذا اختلفت الأطوال.",
          ],
          en: [
            "Python's **`for`** loop iterates directly over elements of any **iterable** (lists, strings, dicts, generators, files). Prefer direct iteration over `for i in range(len(items)):` for clearer, safer code.",
            "**`range(start, stop, step)`** generates numbers lazily without allocating a list in memory (`stop` is **exclusive**). Use **`enumerate(items, start=1)`** whenever you need both index and value. When iterating multiple sequences in parallel, pass **`strict=True`** to **`zip(a, b, strict=True)`** so mismatched lengths raise `ValueError` instead of silently truncating.",
          ],
        },
        code: {
          language: "python",
          snippet: `students = ["Amina", "Youssef", "Lina"]
scores = [95, 88, 91]

# تكرار مقترن اصطلاحي بفحص طول صارم
for rank, (name, score) in enumerate(zip(students, scores, strict=True), start=1):
    print(f"{rank}. {name}: {score}")

# range كسول بخطوة (توقف حصري)
evens = list(range(0, 10, 2))
print("Evens:", evens)`,
          explanation: {
            ar: "الجمع بين `enumerate(..., start=1)` و`zip(..., strict=True)` يلغي الحاجة لمتغيرات فهرسة يدوية ويحمي من اختلاف أطوال القوائم.",
            en: "Combining `enumerate(..., start=1)` with `zip(..., strict=True)` removes manual index counters and catches mismatched list lengths immediately.",
          },
          expectedOutput: `1. Amina: 95
2. Youssef: 88
3. Lina: 91
Evens: [0, 2, 4, 6, 8]`,
        },
      },
      {
        title: {
          ar: "حلقة `while`، وتعليمات `break` و`continue` و`pass`، وجملة `else` للحلقات",
          en: "`while`, `break`/`continue`/`pass`, and the loop `else` clause",
        },
        paragraphs: {
          ar: [
            "استخدم **`while`** عندما لا يكون عدد التكرارات معروفًا مسبقًا ويعتمد على شرط ديناميكي (مع التأكد من تحديث حالة الشرط لتجنّب الحلقات اللانهائية). داخل أي حلقة: توقف **`break`** الحلقة فورًا، وتنتقل **`continue`** مباشرةً إلى الدورة التالية، أما **`pass`** فتعليمة فارغة لا تفعل شيئًا (تُستخدم كعنصر نائب نحوي).",
            "توفّر Python ميزة فريدة يُساء فهمها كثيرًا: **جملة `else` بعد `for` أو `while`**. تُنفَّذ كتلة `else` **فقط إذا انتهت الحلقة طبيعيًا دون أن تُقطع عبر `break`** (أي يمكنك قراءتها ذهنيًا كـ *«إن لم نكسر الحلقة» / no-break*). وهذا يجعلها أنيقة جدًا لحالات البحث عن عنصر.",
          ],
          en: [
            "Use **`while`** when the number of iterations isn't known up front and depends on a changing condition (always guarantee progress toward termination). Inside any loop, **`break`** exits immediately, **`continue`** skips to the next iteration, and **`pass`** is a syntactic no-op placeholder.",
            "Python also supports a distinctive **`else` clause on `for` and `while` loops**. It runs **only if the loop finishes normally without hitting `break`** (mentally read it as *'no-break'*). That makes search loops clean without needing an extra `found = False` flag.",
          ],
        },
        code: {
          language: "python",
          snippet: `def find_first_even(numbers: list[int]) -> int | None:
    """Return the first even number, or None if none exists."""
    for num in numbers:
        if num % 2 != 0:
            continue
        print(f"Found even: {num}")
        return num
    return None


# عبارة else حلقة: تنفذ فقط حين 'break' لا يُضرب أبدًا
def is_prime(n: int) -> bool:
    if n < 2:
        return False
    for divisor in range(2, int(n ** 0.5) + 1):
        if n % divisor == 0:
            break
    else:
        return True  # لا قاسم كسر حلقة -> أولي!
    return False


print(find_first_even([1, 3, 5, 8, 9]))
print(is_prime(13), is_prime(15))`,
          explanation: {
            ar: "في `is_prime(13)` لم يتحقق `n % divisor == 0` لذا لم يُنفَّذ `break`، فدخل التنفيذ كتلة `else` وأعاد `True`.",
            en: "In `is_prime(13)`, no divisor triggers `break`, so control flows into the loop's `else` block and returns `True`.",
          },
          expectedOutput: `Found even: 8
8
True False`,
        },
        table: {
          title: {
            ar: "مقارنة أدوات التحكم داخل الحلقات",
            en: "Summary of loop control statements",
          },
          headers: {
            ar: ["التعليمة", "التأثير", "هل تُنفَّذ `else` للحلقة؟"],
            en: ["Statement", "Effect", "Does loop `else` run?"],
          },
          rows: [
            {
              cellsAr: [
                "انتهاء طبيعي",
                "استنفاد جميع العناصر أو زوال شرط `while`",
                "نعم",
              ],
              cellsEn: [
                "Normal exhaustion",
                "All items visited or `while` becomes false",
                "Yes",
              ],
            },
            {
              cellsAr: ["`break`", "إنهاء الحلقة فورًا", "لا"],
              cellsEn: [
                "`break`",
                "Exits the innermost loop immediately",
                "No",
              ],
            },
            {
              cellsAr: [
                "`continue`",
                "تخطي بقية الدورة الحالية والانتقال للتالية",
                "نعم (إذا انتهت الحلقة بلا `break`)",
              ],
              cellsEn: [
                "`continue`",
                "Skips to the next iteration",
                "Yes (if no `break` runs later)",
              ],
            },
            {
              cellsAr: [
                "`pass`",
                "لا شيء (عنصر نائب نحوي)",
                "لا يؤثر على التدفق",
              ],
              cellsEn: ["`pass`", "No-op syntactic placeholder", "Unchanged"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "تعديل القائمة أثناء التكرار عليها مباشرةً",
          en: "Mutating a list while iterating over it",
        },
        body: {
          ar: "حذف عناصر من قائمة `items` داخل `for x in items:` يربك المؤشر الداخلي ويتخطّى عناصر! كرّر على نسخة `items.copy()` أو ابنِ قائمة جديدة عبر list comprehension.",
          en: "Removing items from `items` inside `for x in items:` shifts indices and silently skips elements. Iterate over `items.copy()` or build a filtered list instead.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استخدام متغير مجرّد في `case` ظنًا أنه مقارنة ثابت",
          en: "Using a bare variable in `match/case` expecting equality comparison",
        },
        body: {
          ar: "كتابة `EXPECTED = 200` ثم `case EXPECTED:` لا تقارن بـ `200`؛ بل تعيد إسناد أي قيمة إلى `EXPECTED` وتطابق كل شيء! استخدم `Enum` أو قيمة حرفية أو حارس `if x == EXPECTED`.",
          en: "Writing `EXPECTED = 200` followed by `case EXPECTED:` does *not* compare against `200` — it matches anything and overwrites `EXPECTED`! Use a dotted `Enum` member, literal, or guard.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: محلّل أوامر مبسّط عبر `match/case`",
          en: "Exercise 1: Mini command parser with `match/case`",
        },
        prompt: {
          ar: 'اكتب دالة `parse_command(raw: str) -> str` تقسّم النص إلى كلمات (`raw.split()`) وتطابقه عبر `match/case`: أمر `["quit"]`، أو `["move", direction]` حيث `direction` ضمن الاتجاهات الأربعة (`north`, `south`, `east`, `west`)، أو أي أمر غير معروف.',
          en: 'Write `parse_command(raw: str) -> str` that splits input (`raw.split()`) and dispatches it via `match/case`: `["quit"]`, `["move", direction]` where `direction` is one of `north`/`south`/`east`/`west`, and a fallback for unknown commands.',
        },
        hint: {
          ar: 'استخدم نمط البديل `"north" | "south" | "east" | "west"` مع التقاط القيمة عبر `as direction`.',
          en: 'Combine an OR pattern `"north" | "south" | "east" | "west"` with `as direction`.',
        },
        solution: {
          language: "python",
          code: `def parse_command(raw: str) -> str:
    """Parse simple text commands using structural pattern matching."""
    match raw.lower().split():
        case ["quit" | "exit"]:
            return "Goodbye!"
        case ["move", ("north" | "south" | "east" | "west") as direction]:
            return f"Moving {direction}."
        case ["move", other]:
            return f"Unknown direction: {other}"
        case _:
            return "Unrecognized command."


print(parse_command("move north"))
print(parse_command("move up"))
print(parse_command("QUIT"))`,
          explanation: {
            ar: "يتيح `as direction` التحقّق من صحة الاتجاه والتقاطه في خطوة واحدة واضحة وقابلة للتوسيع.",
            en: "The `as direction` pattern validates allowed directions and captures the matched string cleanly in one case.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `if/elif/else` مع العودة المبكرة (Guard Clauses)، واحصر `a if cond else b` في الحالات البسيطة.",
      "`match/case` يطابق بنية البيانات ويدعم الحراس `if`، وتذكّر أن الاسم المجرّد داخل `case` يلتقط القيمة ولا يقارنها.",
      "فضّل `for` المباشر مع `enumerate()` و`zip(..., strict=True)` و`range()` الكسول على الفهارس اليدوية.",
      "جملة `else` بعد `for`/`while` تُنفَّذ فقط إذا لم يُنفَّذ `break` داخل الحلقة.",
    ],
    takeawaysEn: [
      "Use `if/elif/else` with early guard clauses, keeping `a if cond else b` for simple single-line selections.",
      "`match/case` matches data structure and supports guards; remember bare names capture values instead of comparing them.",
      "Prefer direct `for` iteration with `enumerate()`, `zip(..., strict=True)`, and lazy `range()` over manual index loops.",
      "A loop's `else` clause runs only when the loop terminates naturally without executing `break`.",
    ],
    glossary: [
      {
        term: "Structural Pattern Matching",
        definition: {
          ar: "ميزة `match/case` (Python 3.10+) التي تفحص شكل البيانات وتستخرج قيمها بأسلوب تصريحي.",
          en: "Python's `match/case` feature (3.10+) for matching the shape of data and binding extracted values declaratively.",
        },
      },
      {
        term: "Iterable",
        definition: {
          ar: "أي كائن يمكن المرور على عناصره في حلقة `for` مثل `list` و`str` و`dict` و`range`.",
          en: "Any Python object capable of returning its members one at a time in a `for` loop (e.g., `list`, `str`, `dict`, `range`).",
        },
      },
      {
        term: "Guard Clause",
        definition: {
          ar: "شرط مبكر في بداية دالة يوقف التنفيذ أو يعود فورًا لتقليل تداخل `if/else`.",
          en: "An early check that returns or raises immediately to keep the rest of a function flat and readable.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Control flow & structural pattern matching in Python 3.12."""


def analyze_scores(names: list[str], scores: list[int]) -> None:
    """Print ranked results and highlight whether all students passed."""
    for rank, (name, score) in enumerate(zip(names, scores, strict=True), start=1):
        match score:
            case s if s >= 90:
                tier = "Excellent"
            case s if s >= 75:
                tier = "Good"
            case s if s >= 60:
                tier = "Pass"
            case _:
                tier = "Needs Review"
        print(f"{rank}. {name:<8} -> {score:>3} ({tier})")

    # else حلقة: افحص إن أي طالب سجل تحت 60
    for score in scores:
        if score < 60:
            print("Result: At least one student needs review.")
            break
    else:
        print("Result: Every student passed!")


analyze_scores(["Omar", "Huda", "Ziad"], [94, 78, 86])`,
    quiz: [
      {
        questionAr:
          "في Python، متى تُنفَّذ كتلة `else` المرفقة بحلقة `for` أو `while`؟",
        questionEn:
          "When does the `else` clause attached to a `for` or `while` loop execute?",
        optionsAr: [
          "دائمًا بعد انتهاء الحلقة بغض النظر عن `break`",
          "فقط عندما تنقطع الحلقة باستخدام `break`",
          "فقط إذا كانت الحلقة تحتوي على `continue`",
          "فقط عندما تنتهي الحلقة طبيعيًا دون أن تُقطع عبر `break`",
        ],
        optionsEn: [
          "Always after the loop finishes, whether or not `break` ran",
          "Only when the loop is exited early via `break`",
          "Only if `continue` was executed at least once",
          "Only when the loop completes normally without encountering `break`",
        ],
        answer: 3,
        explanationAr:
          "كتلة `else` للحلقات تعني «لم يُنفَّذ `break`»، وهي مفيدة جدًا عند البحث عن عنصر دون الحاجة لمتغير منطقي إضافي.",
        explanationEn:
          "A loop `else` clause means 'no break occurred', making search loops clean without extra flag variables.",
      },
      {
        questionAr:
          "ماذا يفعل السطر `case status:` إذا كان `status = 200` معرَّفًا مسبقًا خارج جملة `match`؟",
        questionEn:
          "What does `case status:` do if `status = 200` was already defined before the `match` statement?",
        optionsAr: [
          "يقارن القيمة المطابَقة مع `200` فقط",
          "يطابق أي قيمة ويعيد إسنادها للمتغير `status` (نمط التقاط)",
          "يرفع خطأ `NameError` دائمًا",
          "يتجاهل هذا الفرع وينتقل إلى `case _:`",
        ],
        optionsEn: [
          "Compares the subject strictly against the value `200`",
          "Matches *any* value and rebinds it to `status` (a capture pattern)",
          "Always raises a `NameError`",
          "Skips the branch and falls through to `case _:`",
        ],
        answer: 1,
        explanationAr:
          "في `match/case` يُعامَل أي اسم مجرّد كنمط التقاط يطابق أي قيمة. للمقارنة بثابت استخدم سمة منقوطة مثل `Enum` أو حارس `if`.",
        explanationEn:
          "In `match/case`, bare names act as capture patterns that match anything. Use a dotted `Enum` attribute or guard to compare constants.",
      },
      {
        questionAr:
          "ما الفائدة العملية من تمرير `strict=True` إلى دالة `zip(a, b, strict=True)`؟",
        questionEn:
          "What is the practical benefit of passing `strict=True` to `zip(a, b, strict=True)`?",
        optionsAr: [
          "فرز عناصر القائمتَين أبجديًا قبل الدمج",
          "تسريع التنفيذ عن طريق إلغاء فحص الأنواع",
          "رفع `ValueError` إذا اختلف طول التسلسلَين بدل بتر العناصر بصمت",
          "إرجاع قائمة جاهزة بدل مكرّر كسول",
        ],
        optionsEn: [
          "Sorting both sequences alphabetically before pairing them",
          "Speeding up execution by skipping type checks",
          "Raising `ValueError` on mismatched lengths instead of silently truncating",
          "Returning an eager `list` instead of a lazy iterator",
        ],
        answer: 2,
        explanationAr:
          "بشكل افتراضي تتوقف `zip` عند أقصر تسلسل دون تحذير؛ إضافة `strict=True` تكشف عدم تطابق الأطوال فورًا.",
        explanationEn:
          "By default `zip` stops at the shortest iterable silently; `strict=True` catches length mismatches immediately with a `ValueError`.",
      },
      {
        questionAr: "ما العناصر التي تُنتجها `list(range(2, 9, 3))`؟",
        questionEn: "What does `list(range(2, 9, 3))` produce?",
        optionsAr: [
          "`[2, 5, 8]`",
          "`[2, 5, 8, 9]`",
          "`[2, 4, 6, 8]`",
          "`[0, 3, 6]`",
        ],
        optionsEn: [
          "`[2, 5, 8]`",
          "`[2, 5, 8, 9]`",
          "`[2, 4, 6, 8]`",
          "`[0, 3, 6]`",
        ],
        answer: 0,
        explanationAr:
          "تبدأ `range(2, 9, 3)` من `2` وتزيد بمقدار `3` وتتوقف قبل `9` لأن `stop` غير مضمَّن، فتنتج `[2, 5, 8]`.",
        explanationEn:
          "`range(2, 9, 3)` starts at `2`, steps by `3`, and stops before the exclusive upper bound `9`, yielding `[2, 5, 8]`.",
      },
    ],
  },
];
