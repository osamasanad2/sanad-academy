import type { CourseLesson } from "@/data/course-types";

// الوحدة الرابعة: جسر Python إلى مسار الذكاء الاصطناعي.
// تُكمل موضوعات مرحلة التأسيس البرمجي للمسار التي كانت سطحية أو غائبة
// (النصوص بعمق، تصحيح الأخطاء، اختبار الوحدات، التوازي العملي، بيئة AI)
// دون تغيير ترتيب الدروس المنشورة 1-21 أو روابطها.
export const pythonUnit4Lessons: CourseLesson[] = [
  {
    slug: "python-strings-text-processing",
    titleAr: "النصوص (`Strings`) بعمق ومعالجة البيانات النصية للذكاء الاصطناعي",
    titleEn: "Strings in depth and text processing for AI",
    summaryAr:
      "إتقان دوال النصوص (`strip` و`split` و`join` و`replace` و`casefold`)، التنسيق بـf-strings، التعبيرات النمطية (`re`)، وبناء خط تنظيف نصي صغير كما يحدث قبل أي نموذج لغة أو تصنيف نصوص.",
    summaryEn:
      "Master string methods (`strip`, `split`, `join`, `replace`, `casefold`), f-string formatting, regular expressions (`re`), and a small text-cleaning pipeline like the one that precedes any language model or text classifier.",
    duration: "75 دقيقة",
    source:
      "https://docs.python.org/3/library/stdtypes.html#text-sequence-type-str",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام وحدات Python الثلاث: الأنواع والدوال وهياكل البيانات و`Counter`.",
    ],
    prerequisitesEn: [
      "Completion of the three Python units: types, functions, data structures, and `Counter`.",
    ],
    objectivesAr: [
      "تنظيف نص خام بـ`strip()` و`lower()`/`casefold()` وتقسيمه بـ`split()` وإعادة وصله بـ`join()`.",
      "استخدام دوال الفحص والبحث (`startswith` و`endswith` و`find` و`count` و`in`) واختيار الأداة الصحيحة لكل مهمة.",
      "تنسيق الأرقام والنسب داخل f-strings بمواصفات تنسيق دقيقة مثل `{score:.1%}`.",
      "استخراج الأنماط من النص بـ`re.findall` وتنظيف المسافات بـ`re.sub` دون إفراط في التعبيرات النمطية.",
      "بناء خط تنظيف نصي (تطبيع، إزالة ترقيم، تقطيع، عدّ تكرار) بوصفه مدخل معالجة اللغة في مسار الذكاء الاصطناعي.",
    ],
    objectivesEn: [
      "Clean raw text with `strip()` and `lower()`/`casefold()`, split it with `split()`, and rejoin it with `join()`.",
      "Use inspection and search methods (`startswith`, `endswith`, `find`, `count`, `in`) and pick the right tool per task.",
      "Format numbers and percentages inside f-strings with precise format specs such as `{score:.1%}`.",
      "Extract patterns with `re.findall` and normalize whitespace with `re.sub` without overusing regex.",
      "Build a text-cleaning pipeline (normalize, strip punctuation, tokenize, count) as the entry to language processing in the AI track.",
    ],
    explanationAr: [
      "أغلب بيانات الذكاء الاصطناعي تبدأ نصًا فوضويًا: مسافات زائدة، وحروف كبيرة وصغيرة مختلطة، وعلامات ترقيم. قبل أي نموذج، يجب تنظيف هذا النص وتقطيعه إلى كلمات (tokens) وعدّها. هذا الدرس يبني تلك المهارة من دوال النصوص الأساسية حتى خط تنظيف كامل.",
      "النص في Python غير قابل للتغيير (immutable): كل دالة مثل `strip()` أو `replace()` تُعيد نصًا جديدًا ولا تعدّل الأصلي. تذكّر هذه القاعدة يمنع نصف أخطاء المبتدئين مع النصوص.",
    ],
    explanationEn: [
      "Most AI data starts as messy text: extra spaces, mixed upper and lower case, and punctuation. Before any model, that text must be cleaned, split into words (tokens), and counted. This lesson builds that skill from core string methods up to a full cleaning pipeline.",
      "A Python string is immutable: every method such as `strip()` or `replace()` returns a new string and never modifies the original. Remembering this rule prevents half of all beginner string bugs.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — تنظيف سطر نصي",
          en: "Start here: an easy example first — cleaning one text line",
        },
        paragraphs: {
          ar: [
            'شرح سطرًا سطرًا: (1) `raw` نص خام كما يصلك من ملف أو مستخدم، بمسافات زائدة في الطرفين. (2) `strip()` تحذف مسافات الطرفين، و`lower()` تجعل كل الحروف صغيرة حتى لا تُحسب `Python` و`python` كلمتين مختلفتين؛ والنتيجة تُحفظ في متغير جديد لأن النص الأصلي لا يتغير. (3) `split(", ")` تقطع النص عند كل فاصلة ومسافة فتنتج قائمة كلمات. (4) طباعة النص النظيف للتحقق. (5) طباعة القائمة. (6) `" | ".join(words)` تلصق عناصر القائمة بفاصل من اختيارك — لاحظ أن الفاصل هو من يستدعي الدالة. (7) `replace` تستبدل كلمة بأخرى وتعيد نصًا جديدًا.',
            "جرّب بنفسك: غيّر قيمة `raw` إلى اسمك بمسافات زائدة وحروف كبيرة، ولاحظ كيف يخرج نظيفًا.",
          ],
          en: [
            'Line by line: (1) `raw` is text as it arrives from a file or a user, with extra spaces at both ends. (2) `strip()` removes the edge spaces and `lower()` makes every letter small so `Python` and `python` are not counted as two different words; the result is stored in a new variable because the original never changes. (3) `split(", ")` cuts the text at every comma-plus-space, producing a list of words. (4) Print the clean text to verify. (5) Print the list. (6) `" | ".join(words)` glues list items with a separator of your choice — note the separator is what calls the method. (7) `replace` swaps one word for another and returns a new string.',
            "Try it yourself: change `raw` to your own name with extra spaces and capital letters, and watch it come out clean.",
          ],
        },
        code: {
          language: "Python",
          snippet: `raw = "  Python, Data, AI  "
clean = raw.strip().lower()
words = clean.split(", ")
print(clean)
print(words)
print(" | ".join(words))
print(clean.replace("data", "machine learning"))`,
          expectedOutput:
            "python, data, ai\n['python', 'data', 'ai']\npython | data | ai\npython, machine learning, ai",
          explanation: {
            ar: "سلسلة `strip().lower()` تعمل لأن كل دالة تعيد نصًا جديدًا تستطيع الدالة التالية العمل عليه.",
            en: "Chaining `strip().lower()` works because each method returns a new string the next method can act on.",
          },
        },
      },
      {
        title: {
          ar: "دوال الفحص والبحث والتنسيق",
          en: "Inspection, search, and formatting methods",
        },
        paragraphs: {
          ar: [
            "`startswith` و`endswith` تفحصان البداية والنهاية (مفيدتان لامتدادات الملفات والبادئات)، و`find` تعيد موضع أول ظهور أو `-1` عند الغياب، و`count` تعدّ التكرار، وكلمة `in` أبسط فحص احتواء. أما التنسيق داخل f-string فيتحكم في العرض: `{score:.1%}` تعرض الكسر نسبةً مئوية بخانة عشرية واحدة، و`{price:,.2f}` تفصل الآلاف بفواصل مع خانتين عشريتين — وهي مهارة يومية في تقارير البيانات.",
            "للمقارنات غير الحساسة لحالة الحروف في لغات ذات حروف خاصة (مثل الألمانية ß) استخدم `casefold()` بدل `lower()`؛ فهي مصممة خصيصًا للمطابقة. وفي العربية انتبه للهمزات والتشكيل: «إسلام» و«اسلام» نصان مختلفان عند الحاسوب، وتوحيدهما خطوة تطبيع (normalization) تسبق أي تحليل.",
          ],
          en: [
            "`startswith` and `endswith` check prefixes and suffixes (handy for file extensions), `find` returns the first index or `-1` when absent, `count` counts occurrences, and `in` is the simplest containment test. Formatting inside an f-string controls display: `{score:.1%}` shows a fraction as a percentage with one decimal, and `{price:,.2f}` adds thousands separators with two decimals — a daily skill in data reports.",
            "For case-insensitive matching in languages with special letters (such as German ß), use `casefold()` instead of `lower()`; it is designed exactly for matching. In Arabic, watch hamza forms and diacritics: «إسلام» and «اسلام» are different strings to a computer, and unifying them is a normalization step before any analysis.",
          ],
        },
        code: {
          language: "Python",
          snippet: `text = "sanad academy"
print(text.title(), text.startswith("sanad"), text.find("academy"), text.count("a"))
score = 0.925
print(f"{score:.1%}")`,
          expectedOutput: "Sanad Academy True 6 4\n92.5%",
          explanation: {
            ar: "`find` أعادت 6 لأن كلمة academy تبدأ عند الفهرس 6 (العدّ من الصفر).",
            en: "`find` returned 6 because the word academy starts at index 6 (counting from zero).",
          },
        },
      },
      {
        title: {
          ar: "التعبيرات النمطية (`re`): استخراج الأنماط",
          en: "Regular expressions (`re`): extracting patterns",
        },
        paragraphs: {
          ar: [
            "عندما يكون النمط متغيرًا — أرقام داخل جملة، أو بريد إلكتروني، أو تاريخ — تأتي وحدة `re`. النمط `\\d+` يعني «رقمًا واحدًا أو أكثر»، و`findall` تعيد كل المطابقات قائمةً. والنمط `\\s+` يعني «مسافة بيضاء واحدة أو أكثر» (مسافة أو تاب أو سطر جديد)، واستبداله بمسافة واحدة عبر `re.sub` يوحّد المسافات الفوضوية.",
            "قاعدة عملية: ابدأ دائمًا بدوال النصوص البسيطة (`split` و`replace` و`in`)، ولا تنتقل إلى `re` إلا عندما يعجز الحل البسيط؛ فالتعبير النمطي المعقد يصعب قراءته وتصحيحه، ولا تستخدمه أبدًا لتحليل HTML أو JSON — لتلك أدواتها المخصصة.",
          ],
          en: [
            "When the pattern varies — numbers inside a sentence, an email, a date — the `re` module steps in. The pattern `\\d+` means “one or more digits”, and `findall` returns every match as a list. The pattern `\\s+` means “one or more whitespace characters” (space, tab, or newline), and replacing it with a single space via `re.sub` unifies messy spacing.",
            "Practical rule: always start with plain string methods (`split`, `replace`, `in`), and move to `re` only when the simple solution fails; a complex regex is hard to read and debug, and never use it to parse HTML or JSON — those have dedicated tools.",
          ],
        },
        code: {
          language: "Python",
          snippet: `import re

line = "طلب 12 بسعر 450 ريال وطلب 7 بسعر 90"
print(re.findall(r"\\d+", line))
print(re.sub(r"\\s+", " ", "  a   b\\tc "))`,
          expectedOutput: "['12', '450', '7', '90']\n a b c ",
          explanation: {
            ar: "لاحظ أن `re.sub` وحّدت المسافات الداخلية لكنها لم تحذف مسافات الطرفين؛ تلك مهمة `strip()`.",
            en: "Note that `re.sub` unified inner whitespace but did not remove edge spaces; that is `strip()`'s job.",
          },
        },
      },
      {
        title: {
          ar: "خط تنظيف نصي كامل: من جملة إلى عدّ كلمات",
          en: "A full text-cleaning pipeline: from sentence to word counts",
        },
        paragraphs: {
          ar: [
            "هذا هو شكل المعالجة الأولية (preprocessing) قبل تصنيف النصوص أو تدريب نموذج لغة صغير: توحيد الحالة، إزالة الترقيم، التقطيع إلى كلمات، ثم العدّ بـ`Counter` الذي عرفته في درس القواميس. في كورسات معالجة اللغة الطبيعية لاحقًا ستستبدل هذه الخطوات اليدوية بأدوات متخصصة، لكن الفكرة واحدة.",
          ],
          en: [
            "This is the shape of preprocessing before text classification or training a small language model: unify case, remove punctuation, tokenize into words, then count with the `Counter` you met in the dictionaries lesson. In later NLP courses specialized tools replace these manual steps, but the idea is the same.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from collections import Counter

def clean_words(text: str) -> list[str]:
    text = text.lower()
    for mark in ".,!?،":
        text = text.replace(mark, " ")
    return text.split()

print(Counter(clean_words("Python, python! Data. python data")).most_common(2))`,
          expectedOutput: "[('python', 3), ('data', 2)]",
          explanation: {
            ar: "بدون توحيد الحالة وإزالة الترقيم لكانت `Python,` و`python!` و`python` ثلاث كلمات مختلفة عند العدّ.",
            en: "Without case unification and punctuation removal, `Python,`, `python!`, and `python` would count as three different words.",
          },
        },
        table: {
          title: {
            ar: "جدول قرار: أي أداة نصية متى؟",
            en: "Decision table: which text tool when?",
          },
          headers: {
            ar: ["المهمة", "الأداة", "لماذا"],
            en: ["Task", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "حذف مسافات الطرفين",
                "`strip()`",
                "مباشرة ولا تمس الداخل",
              ],
              cellsEn: [
                "Trim edge spaces",
                "`strip()`",
                "Direct, leaves the inside untouched",
              ],
            },
            {
              cellsAr: [
                "تقطيع بفاصل ثابت",
                "`split(sep)`",
                "أوضح من أي تعبير نمطي",
              ],
              cellsEn: [
                "Split on a fixed separator",
                "`split(sep)`",
                "Clearer than any regex",
              ],
            },
            {
              cellsAr: [
                "وصل قائمة نصوص",
                "`sep.join(items)`",
                "أسرع وأوضح من `+` المتكرر",
              ],
              cellsEn: [
                "Join a list of strings",
                "`sep.join(items)`",
                "Faster and clearer than repeated `+`",
              ],
            },
            {
              cellsAr: [
                "مطابقة غير حساسة للحالة",
                "`casefold()`",
                "مصممة للمطابقة عبر اللغات",
              ],
              cellsEn: [
                "Case-insensitive matching",
                "`casefold()`",
                "Designed for matching across languages",
              ],
            },
            {
              cellsAr: [
                "استخراج نمط متغير (أرقام/تواريخ)",
                "`re.findall`",
                "النمط لا يُعبَّر عنه بفاصل ثابت",
              ],
              cellsEn: [
                "Extract a variable pattern (numbers/dates)",
                "`re.findall`",
                "No fixed separator expresses the pattern",
              ],
            },
            {
              cellsAr: [
                "تحليل JSON أو HTML",
                "وحدة مخصصة (`json`)",
                "التعبير النمطي ينكسر عند أول تعقيد",
              ],
              cellsEn: [
                "Parse JSON or HTML",
                "Dedicated module (`json`)",
                "Regex breaks at the first nesting",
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
          ar: "تعديل النص في مكانه مستحيل",
          en: "You cannot modify a string in place",
        },
        body: {
          ar: "`s[0] = 'A'` ترفع `TypeError` لأن النصوص غير قابلة للتغيير. الحل: ابنِ نصًا جديدًا بالشرائح أو `replace` وأعد إسناده: `s = 'A' + s[1:]`. ونسيان إعادة الإسناد (`s.strip()` وحدها في سطر) خطأ صامت: النتيجة تُحسب ثم تُرمى.",
          en: "`s[0] = 'A'` raises `TypeError` because strings are immutable. Build a new string with slicing or `replace` and reassign it: `s = 'A' + s[1:]`. Forgetting the reassignment (`s.strip()` alone on a line) is a silent bug: the result is computed and thrown away.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: '`split(",")` تترك مسافات ملتصقة بالكلمات',
          en: '`split(",")` leaves spaces stuck to words',
        },
        body: {
          ar: "تقسيم `\"a, b\"` عند الفاصلة فقط يعطي `['a', ' b']` بمسافة في بداية العنصر الثاني، فتفشل المقارنات لاحقًا. قسّم عند `\", \"` أو نظّف كل عنصر بـ`strip()` داخل comprehension. وفي المقابل `split()` بلا وسيط تقسم عند أي مسافات متتالية وتحذف الفارغات — وهي الأنسب لتقطيع الجمل إلى كلمات.",
          en: "Splitting `\"a, b\"` on the comma alone gives `['a', ' b']` with a leading space on the second item, breaking later comparisons. Split on `\", \"` or `strip()` each item in a comprehension. By contrast, `split()` with no argument splits on any run of whitespace and drops empties — ideal for tokenizing sentences.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "بناء نص طويل بـ`+` داخل حلقة",
          en: "Building a long string with `+` in a loop",
        },
        body: {
          ar: 'كل `result += piece` ينسخ النص كاملًا من جديد لأن النصوص غير قابلة للتغيير، فيصبح العمل تربيعيًا مع آلاف القطع. اجمع القطع في قائمة ثم `"" .join(parts)` مرة واحدة في النهاية — وهي الطريقة نفسها التي تبني بها تقارير البيانات.',
          en: 'Each `result += piece` copies the whole string again because strings are immutable, turning thousands of pieces into quadratic work. Collect pieces in a list and `"" .join(parts)` once at the end — the same way you will build data reports.',
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنظيف قائمة أسماء",
          en: "Exercise 1: clean a list of names",
        },
        prompt: {
          ar: "اكتب دالة `clean_names(names)` تستقبل قائمة أسماء فوضوية (مسافات زائدة وحالات مختلطة وبعضها فارغ) وتعيد قائمة نظيفة بأسماء مبدوءة بحرف كبير ودون الفارغة.",
          en: "Write `clean_names(names)` taking a messy list of names (extra spaces, mixed case, some empty) and returning a clean list of title-cased names with empties removed.",
        },
        hint: {
          ar: "استخدم comprehension مع `strip()` و`title()` وشرط يرفض النص الفارغ بعد التنظيف.",
          en: "Use a comprehension with `strip()`, `title()`, and a condition rejecting names that are empty after cleaning.",
        },
        solution: {
          language: "Python",
          code: `def clean_names(names: list[str]) -> list[str]:
    return [n.strip().title() for n in names if n.strip()]

print(clean_names(["  sara ", "OMAR", "", "  layla  "]))`,
          explanation: {
            ar: "المخرجات: `['Sara', 'Omar', 'Layla']` — حُذف العنصر الفارغ ونُظّف الباقي.",
            en: "Output: `['Sara', 'Omar', 'Layla']` — the empty item is dropped and the rest cleaned.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: أكثر كلمة تكرارًا",
          en: "Exercise 2: the most frequent word",
        },
        prompt: {
          ar: "باستخدام `clean_words` من الدرس و`Counter`، اكتب دالة تعيد أكثر كلمة تكرارًا في نص وعدد مرات ظهورها، وتعيد `(None, 0)` عند نص فارغ.",
          en: "Using the lesson's `clean_words` and `Counter`, write a function returning the most frequent word in a text and its count, or `(None, 0)` for empty text.",
        },
        hint: {
          ar: "`Counter(words).most_common(1)` تعيد قائمة بزوج واحد؛ افحص الفراغ قبلها.",
          en: "`Counter(words).most_common(1)` returns a one-pair list; check emptiness first.",
        },
        solution: {
          language: "Python",
          code: `from collections import Counter

def clean_words(text: str) -> list[str]:
    text = text.lower()
    for mark in ".,!?،":
        text = text.replace(mark, " ")
    return text.split()

def top_word(text: str):
    words = clean_words(text)
    if not words:
        return (None, 0)
    return Counter(words).most_common(1)[0]

print(top_word("AI data AI models AI"))`,
          explanation: {
            ar: "المخرجات: `('ai', 3)` بعد توحيد الحالة.",
            en: "Output: `('ai', 3)` after case unification.",
          },
        },
      },
    ],
    takeawaysAr: [
      "النصوص غير قابلة للتغيير: كل دالة تعيد نصًا جديدًا، فأعد الإسناد دائمًا.",
      "`strip` و`casefold` و`split` و`join` هي رباعية تنظيف النص اليومية.",
      "ابدأ بدوال النصوص البسيطة، ولا تستخدم `re` إلا للأنماط المتغيرة.",
      "تنظيف النص وتقطيعه وعدّه هو مدخل معالجة اللغة في مسار الذكاء الاصطناعي.",
    ],
    takeawaysEn: [
      "Strings are immutable: every method returns a new string, so always reassign.",
      "`strip`, `casefold`, `split`, and `join` are the daily text-cleaning quartet.",
      "Start with plain string methods; use `re` only for variable patterns.",
      "Cleaning, tokenizing, and counting text is the entry to language processing in the AI track.",
    ],
    glossary: [
      {
        term: "Tokenization",
        termAr: "التقطيع إلى وحدات",
        definition: {
          ar: "تقسيم النص إلى وحدات صغيرة (كلمات غالبًا) تتعامل معها النماذج والعدّادات.",
          en: "Splitting text into small units (usually words) that models and counters operate on.",
        },
      },
      {
        term: "Normalization",
        termAr: "التطبيع",
        definition: {
          ar: "توحيد صور النص المختلفة (حالة الحروف، الهمزات، المسافات) في صورة قياسية واحدة قبل التحليل.",
          en: "Unifying variant forms of text (case, hamza forms, spacing) into one standard form before analysis.",
        },
      },
      {
        term: "Regular expression",
        termAr: "التعبير النمطي",
        definition: {
          ar: "نمط يصف مجموعة نصوص (مثل `\\d+` للأرقام) للبحث والاستخراج والاستبدال عبر وحدة `re`.",
          en: "A pattern describing a set of strings (such as `\\d+` for digits) for searching, extracting, and replacing via the `re` module.",
        },
      },
    ],
    code: `from collections import Counter
import re

def clean_words(text: str) -> list[str]:
    text = re.sub(r"\\s+", " ", text.casefold())
    for mark in ".,!?،":
        text = text.replace(mark, " ")
    return text.split()

reviews = ["Python is great!", "python for data, python for AI", "Data data data"]
counter = Counter()
for review in reviews:
    counter.update(clean_words(review))
print(counter.most_common(3))`,
    quiz: [
      {
        questionAr: 'ماذا يطبع `s = "  hi  "; s.strip(); print(repr(s))`؟',
        questionEn:
          'What does `s = "  hi  "; s.strip(); print(repr(s))` print?',
        optionsAr: [
          "`'  hi  '` لأن نتيجة `strip` لم تُسنَد",
          "`'hi'`",
          "`'hi  '`",
          "خطأ `TypeError`",
        ],
        optionsEn: [
          "`'  hi  '` because the `strip` result was never assigned",
          "`'hi'`",
          "`'hi  '`",
          "A `TypeError`",
        ],
        answer: 0,
        explanationAr:
          "النصوص غير قابلة للتغيير؛ `strip()` تعيد نصًا جديدًا يُرمى إن لم يُسنَد.",
        explanationEn:
          "Strings are immutable; `strip()` returns a new string that is discarded if not assigned.",
      },
      {
        questionAr:
          "أي طريقة تقسم جملة إلى كلمات متجاهلةً المسافات المتتالية والفارغات؟",
        questionEn:
          "Which call splits a sentence into words ignoring repeated spaces and empties?",
        optionsAr: [
          '`split(" ")`',
          "`split()` بلا وسيط",
          '`split("")`',
          '`partition(" ")`',
        ],
        optionsEn: [
          '`split(" ")`',
          "`split()` with no argument",
          '`split("")`',
          '`partition(" ")`',
        ],
        answer: 1,
        explanationAr:
          "`split()` بلا وسيط تقسم عند أي تتابع مسافات بيضاء وتحذف العناصر الفارغة.",
        explanationEn:
          "`split()` with no argument splits on any whitespace run and drops empty items.",
      },
      {
        questionAr:
          'لماذا نفضّل `"-".join(parts)` على جمع النصوص بـ`+` داخل حلقة طويلة؟',
        questionEn:
          'Why prefer `"-".join(parts)` over concatenating with `+` in a long loop?',
        optionsAr: [
          "لأن `+` ممنوعة مع النصوص",
          "لأن `join` ترتّب العناصر أبجديًا",
          "لأن كل `+` تنسخ النص كاملًا، بينما `join` تبنيه مرة واحدة",
          "لأن `join` تحذف التكرارات",
        ],
        optionsEn: [
          "Because `+` is forbidden with strings",
          "Because `join` sorts items alphabetically",
          "Because each `+` copies the whole string, while `join` builds it once",
          "Because `join` removes duplicates",
        ],
        answer: 2,
        explanationAr:
          "عدم قابلية النص للتغيير يجعل الجمع المتكرر تربيعيًا؛ `join` تحسب الحجم وتبني مرة واحدة.",
        explanationEn:
          "Immutability makes repeated concatenation quadratic; `join` sizes and builds once.",
      },
      {
        questionAr:
          "في خط تنظيف نصوص لتصنيف المشاعر، ما الخطوة الصحيحة قبل عدّ الكلمات؟",
        questionEn:
          "In a sentiment-classification text pipeline, what is the right step before counting words?",
        optionsAr: [
          "حذف كل الكلمات القصيرة عشوائيًا",
          "ترجمة النص إلى الإنجليزية دائمًا",
          "عكس ترتيب الكلمات",
          "توحيد حالة الحروف وإزالة الترقيم حتى لا تتفتت الكلمة الواحدة",
        ],
        optionsEn: [
          "Randomly deleting all short words",
          "Always translating the text to English",
          "Reversing word order",
          "Unifying case and removing punctuation so one word does not fragment",
        ],
        answer: 3,
        explanationAr:
          "بدون التطبيع تُحسب `Python,` و`python` كلمتين مختلفتين فيتشتت العدّ.",
        explanationEn:
          "Without normalization, `Python,` and `python` count as different words and fragment the counts.",
      },
    ],
  },
  {
    slug: "python-debugging-unittest",
    titleAr: "تصحيح الأخطاء (`Debugging`) واختبار الوحدات (`unittest`) عمليًا",
    titleEn: "Debugging and unit testing with `unittest` in practice",
    summaryAr:
      "قراءة تقرير التتبع (`traceback`) من الأسفل إلى الأعلى، إيقاف البرنامج عند نقطة بـ`breakpoint()` و`pdb`، التسجيل المنظم بـ`logging` بدل `print`، وكتابة اختبارات وحدات بـ`unittest` المدمجة ومقارنتها بـ`pytest`.",
    summaryEn:
      "Read a traceback bottom-up, pause execution with `breakpoint()` and `pdb`, log properly with `logging` instead of `print`, and write unit tests with the built-in `unittest`, compared with `pytest`.",
    duration: "80 دقيقة",
    source: "https://docs.python.org/3/library/pdb.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام دروس الاستثناءات ومديري السياق واختبار `pytest` في الوحدتين الثانية والثالثة.",
    ],
    prerequisitesEn: [
      "Completion of the exceptions/context-managers and `pytest` lessons in units two and three.",
    ],
    objectivesAr: [
      "قراءة `traceback` بترتيب صحيح: نوع الخطأ ورسالته أخيرًا، ثم تتبع الاستدعاءات إلى سطرك.",
      "إيقاف التنفيذ عند سطر محدد بـ`breakpoint()` وفحص المتغيرات بأوامر `pdb` الأساسية (`p` و`n` و`s` و`c` و`q`).",
      "استخدام `logging` بمستوياته (`DEBUG` إلى `CRITICAL`) بدل طباعات `print` المؤقتة.",
      "كتابة اختبارات وحدات بـ`unittest.TestCase` وتأكيداتها (`assertEqual` و`assertRaises`) وتشغيلها من سطر الأوامر.",
      "الاختيار الواعي بين `unittest` المدمجة و`pytest` بحسب بيئة المشروع.",
    ],
    objectivesEn: [
      "Read a traceback in the right order: error type and message last, then trace calls back to your line.",
      "Pause execution at a chosen line with `breakpoint()` and inspect variables with core `pdb` commands (`p`, `n`, `s`, `c`, `q`).",
      "Use `logging` with its levels (`DEBUG` to `CRITICAL`) instead of temporary `print` statements.",
      "Write unit tests with `unittest.TestCase` and its assertions (`assertEqual`, `assertRaises`) and run them from the command line.",
      "Choose deliberately between built-in `unittest` and `pytest` based on the project environment.",
    ],
    explanationAr: [
      "نصف وقت المبرمج يذهب في إصلاح الأخطاء، والفرق بين المبتدئ والمحترف ليس غياب الأخطاء بل سرعة تحديد مكانها. هذا الدرس يحوّل رسالة الخطأ من جدار مخيف إلى خريطة: آخر سطر يقول ما حدث، والأسطر فوقه تقول أين.",
      "ثم تأتي الوقاية: اختبار الوحدة يثبّت سلوك دالة صغيرة بحيث يصرخ فورًا إذا كسره تعديل لاحق. عرفت `pytest` في الوحدة الثالثة؛ هنا تتعلم `unittest` المدمجة في المكتبة القياسية، لأنها تعمل دون تثبيت أي حزمة — مهم في البيئات المقيدة ومشاريع الذكاء الاصطناعي الأولى.",
    ],
    explanationEn: [
      "Half of a programmer's time goes to fixing bugs, and the difference between beginner and professional is not the absence of bugs but the speed of locating them. This lesson turns an error message from a scary wall into a map: the last line says what happened, the lines above say where.",
      "Then comes prevention: a unit test pins down a small function's behavior so it screams immediately when a later change breaks it. You met `pytest` in unit three; here you learn the standard-library `unittest`, because it works with nothing installed — important in restricted environments and first AI projects.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — قراءة تقرير التتبع",
          en: "Start here: an easy example first — reading a traceback",
        },
        paragraphs: {
          ar: [
            "شرح سطرًا سطرًا: (1) تعريف دالة `average` تحسب متوسط قائمة. (2) جسمها: مجموع العناصر مقسومًا على عددها. (3) استدعاؤها بقائمة سليمة وطباعة النتيجة. لو استدعيتها بقائمة فارغة `average([])` لظهر تقرير تتبع ينتهي بسطر `ZeroDivisionError: division by zero`، وقبله سطر يشير إلى سطر القسمة داخل الدالة، وقبله سطر الاستدعاء في برنامجك. اقرأ دائمًا من الأسفل: نوع الخطأ أولًا، ثم اصعد حتى أول سطر من شيفرتك أنت — هناك يبدأ الإصلاح (فحص القائمة الفارغة ورفع `ValueError` برسالة واضحة).",
            "جرّب بنفسك: شغّل `average([])` واقرأ التقرير كاملًا قبل أن تصلحه، وحدد بنفسك أي سطر هو سطرك.",
          ],
          en: [
            "Line by line: (1) Define `average`, computing a list's mean. (2) Its body: the sum divided by the count. (3) Call it with a healthy list and print the result. Calling `average([])` instead would print a traceback ending in `ZeroDivisionError: division by zero`, preceded by a line pointing at the division inside the function, preceded by your call site. Always read bottom-up: the error type first, then climb to the first line of your own code — that is where the fix starts (check for an empty list and raise `ValueError` with a clear message).",
            "Try it yourself: run `average([])`, read the whole traceback before fixing it, and identify which line is yours.",
          ],
        },
        code: {
          language: "Python",
          snippet: `def average(values: list[float]) -> float:
    return sum(values) / len(values)

print(average([10, 20, 30]))`,
          expectedOutput: "20.0",
          explanation: {
            ar: "مع قائمة فارغة يصبح المقام صفرًا فيظهر `ZeroDivisionError`؛ الإصلاح فحص مسبق برسالة أوضح.",
            en: "With an empty list the denominator is zero and `ZeroDivisionError` appears; the fix is an explicit check with a clearer message.",
          },
        },
      },
      {
        title: {
          ar: "نقطة التوقف التفاعلية: `breakpoint()` و`pdb`",
          en: "Interactive breakpoints: `breakpoint()` and `pdb`",
        },
        paragraphs: {
          ar: [
            "عندما لا يكفي التقرير، ضع `breakpoint()` في السطر المشبوه: يتوقف البرنامج هناك ويفتح موجّه `pdb`. أهم الأوامر: `p name` لطباعة قيمة متغير، و`n` لتنفيذ السطر التالي دون دخول الدوال، و`s` للدخول داخل الاستدعاء، و`l` لعرض الشيفرة حولك، و`c` للمتابعة حتى النهاية أو نقطة التوقف التالية، و`q` للخروج. وتستطيع أيضًا تشغيل أي ملف تحت المصحح مباشرة: `python -m pdb script.py`.",
            "ميزة `breakpoint()` على استيراد `pdb` يدويًا أنها قابلة للتحكم بمتغير البيئة `PYTHONBREAKPOINT`: عيّنه إلى `0` لتعطيل كل نقاط التوقف دفعة واحدة في بيئة الإنتاج دون حذفها من الشيفرة. ومع ذلك، لا تترك نقاط توقف في شيفرة تُسلَّم للآخرين.",
          ],
          en: [
            "When the traceback is not enough, put `breakpoint()` on the suspicious line: the program pauses there and opens the `pdb` prompt. The essential commands: `p name` prints a variable, `n` executes the next line without entering calls, `s` steps into a call, `l` lists surrounding code, `c` continues to the end or next breakpoint, and `q` quits. You can also run any file under the debugger directly: `python -m pdb script.py`.",
            "`breakpoint()` beats importing `pdb` manually because the `PYTHONBREAKPOINT` environment variable controls it: set it to `0` to disable every breakpoint at once in production without deleting them from the code. Still, never ship breakpoints in code handed to others.",
          ],
        },
        code: {
          language: "Python",
          snippet: "def total_price(items: list[float], tax_rate: float) -> float:\n    subtotal = sum(items)\n    # breakpoint()  # فعّلها لتتوقف هنا وتفحص: p subtotal\n    return subtotal * (1 + tax_rate)\n\nprint(total_price([100.0, 50.0], 0.15))",
          expectedOutput: "172.5",
          explanation: {
            ar: "عند التشغيل يتوقف البرنامج عند `breakpoint()`؛ اكتب `p subtotal` ثم `c` فيكمل ويطبع 172.5.",
            en: "When run, the program pauses at `breakpoint()`; type `p subtotal` then `c` and it finishes printing 172.5.",
          },
        },
      },
      {
        title: {
          ar: "التسجيل المنظم بـ`logging` بدل `print`",
          en: "Structured logging with `logging` instead of `print`",
        },
        paragraphs: {
          ar: [
            "طباعات `print` للتصحيح تُنسى في الشيفرة وتختلط بمخرجات البرنامج الحقيقية. وحدة `logging` تعطيك مستويات: `DEBUG` للتفاصيل أثناء التطوير، و`INFO` للأحداث الطبيعية، و`WARNING` لما يستحق الانتباه، و`ERROR` و`CRITICAL` للأعطال. تتحكم في ما يظهر بسطر إعداد واحد، وتستطيع توجيه السجل إلى ملف دون لمس بقية الشيفرة — وهو ما تحتاجه خطوط معالجة البيانات والنماذج التي تعمل ساعات.",
          ],
          en: [
            "Debug `print` statements get forgotten in code and mix with real program output. The `logging` module gives you levels: `DEBUG` for development detail, `INFO` for normal events, `WARNING` for things deserving attention, `ERROR` and `CRITICAL` for failures. One configuration line controls what appears, and you can redirect the log to a file without touching the rest of the code — exactly what data pipelines and models running for hours need.",
          ],
        },
        code: {
          language: "Python",
          snippet: "import logging\n\nimport sys\nlogging.basicConfig(level=logging.INFO, format=\"%(levelname)s: %(message)s\", stream=sys.stdout)\nlogging.info(\"بدأت المعالجة\")\nlogging.warning(\"وجدنا 3 صفوف ناقصة وتم تخطيها\")",
          expectedOutput:
            "INFO: بدأت المعالجة\nWARNING: وجدنا 3 صفوف ناقصة وتم تخطيها",
          explanation: {
            ar: "لو غيّرت المستوى إلى `WARNING` لاختفت رسالة INFO وبقي التحذير فقط، دون حذف أي سطر.",
            en: "Raising the level to `WARNING` would hide the INFO line and keep only the warning, deleting nothing.",
          },
        },
      },
      {
        title: {
          ar: "اختبارات الوحدات بـ`unittest` المدمجة",
          en: "Unit tests with the built-in `unittest`",
        },
        paragraphs: {
          ar: [
            "صنف يرث `unittest.TestCase`، وكل توابع تبدأ بـ`test_` هي اختبار مستقل. التأكيدات جاهزة: `assertEqual` للمساواة، و`assertRaises` لتوقع استثناء، و`assertIn` للاحتواء. شغّلها من سطر الأوامر بـ`python -m unittest discover` فيكتشف ملفات `test_*.py` تلقائيًا. قارن مع `pytest` من الوحدة الثالثة: `pytest` أقصر كتابة وأغنى تجهيزات، لكن `unittest` لا تحتاج تثبيتًا وتعمل في أي بيئة Python — و`pytest` نفسه يشغّل اختبارات `unittest` كما هي، فلا تخسر شيئًا بالبدء بها.",
          ],
          en: [
            "A class inheriting `unittest.TestCase`, where every method starting with `test_` is an independent test. Assertions are built in: `assertEqual` for equality, `assertRaises` for expected exceptions, `assertIn` for containment. Run them with `python -m unittest discover`, which finds `test_*.py` files automatically. Compare with `pytest` from unit three: `pytest` is terser with richer fixtures, but `unittest` needs no installation and works in any Python environment — and `pytest` runs `unittest` tests as-is, so starting here loses nothing.",
          ],
        },
        code: {
          language: "Python",
          snippet: `import unittest

def slugify(text: str) -> str:
    return "-".join(text.lower().split())

class TestSlugify(unittest.TestCase):
    def test_spaces_become_dashes(self):
        self.assertEqual(slugify("Hello World"), "hello-world")

    def test_empty_text(self):
        self.assertEqual(slugify(""), "")

result = unittest.TextTestRunner(verbosity=0).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestSlugify)
)
print(result.testsRun, result.wasSuccessful())`,
          expectedOutput: "2 True",
          explanation: {
            ar: "شغّلنا الاختبارين برمجيًا وطبعنا العدد والنجاح؛ وفي مشروع حقيقي يكفي `python -m unittest` من الطرفية.",
            en: "We ran both tests programmatically and printed count and success; in a real project `python -m unittest` in the terminal suffices.",
          },
        },
        table: {
          title: {
            ar: "جدول قرار: أداة التشخيص والاختبار المناسبة",
            en: "Decision table: the right diagnosis and testing tool",
          },
          headers: {
            ar: ["الموقف", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "انهار البرنامج برسالة خطأ",
                "قراءة `traceback` من الأسفل",
                "يحدد النوع والسطر قبل أي تخمين",
              ],
              cellsEn: [
                "Program crashed with an error",
                "Read the traceback bottom-up",
                "Identifies type and line before any guessing",
              ],
            },
            {
              cellsAr: [
                "النتيجة خاطئة دون انهيار",
                "`breakpoint()` وفحص المتغيرات",
                "ترى القيم الفعلية لحظة الحساب",
              ],
              cellsEn: [
                "Wrong result, no crash",
                "`breakpoint()` and inspect variables",
                "See actual values at computation time",
              ],
            },
            {
              cellsAr: [
                "برنامج طويل يعمل في الخلفية",
                "`logging` بمستويات",
                "سجل دائم قابل للتصفية لا يلوث المخرجات",
              ],
              cellsEn: [
                "Long-running background program",
                "Leveled `logging`",
                "A permanent, filterable record that does not pollute output",
              ],
            },
            {
              cellsAr: [
                "تثبيت سلوك دالة ضد الكسر لاحقًا",
                "اختبار وحدة (`unittest`/`pytest`)",
                "يصرخ فورًا عند أول تراجع",
              ],
              cellsEn: [
                "Pin a function's behavior against future breakage",
                "Unit test (`unittest`/`pytest`)",
                "Screams immediately at the first regression",
              ],
            },
            {
              cellsAr: [
                "بيئة بلا صلاحية تثبيت حزم",
                "`unittest` المدمجة",
                "تعمل مع أي Python دون `pip`",
              ],
              cellsEn: [
                "Environment where installing packages is impossible",
                "Built-in `unittest`",
                "Works with any Python, no `pip` needed",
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
          ar: "ابتلاع الاستثناء يخفي التقرير كاملًا",
          en: "Swallowing an exception hides the whole traceback",
        },
        body: {
          ar: '`except Exception: pass` تجعل الخطأ يختفي بصمت فتطارد شبحًا. إن اضطررت للالتقاط، سجّل التقرير كاملًا بـ`logging.exception("...")` داخل كتلة `except`، أو أعد الرفع بـ`raise` بعد التنظيف. التقرير هو خريطتك؛ لا تمزقه.',
          en: '`except Exception: pass` makes the error vanish silently and leaves you chasing a ghost. If you must catch, log the full traceback with `logging.exception("...")` inside the `except` block, or re-raise with `raise` after cleanup. The traceback is your map; do not tear it up.',
        },
      },
      {
        kind: "warning",
        title: {
          ar: "اختبارات تعتمد على ترتيب التنفيذ أو حالة مشتركة",
          en: "Tests that depend on execution order or shared state",
        },
        body: {
          ar: "إذا نجح الاختبار وحده وفشل ضمن المجموعة، فغالبًا يشارك قائمة أو ملفًا أو متغيرًا عامًا مع اختبار آخر. كل اختبار يجب أن يبني بياناته بنفسه (في `setUp` عند الحاجة) وينظف بعده، حتى يعمل بأي ترتيب وبالتوازي.",
          en: "If a test passes alone but fails in the suite, it probably shares a list, file, or global with another test. Each test must build its own data (in `setUp` when needed) and clean up after itself, so it runs in any order and in parallel.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ترك `breakpoint()` وطباعات التصحيح في الشيفرة المسلَّمة",
          en: "Leaving `breakpoint()` and debug prints in shipped code",
        },
        body: {
          ar: "نقطة توقف منسية توقف برنامج المستخدم عند موجّه غامض، وطباعات التصحيح تلوث المخرجات وتكشف بيانات داخلية. قبل التسليم ابحث في المشروع عن `breakpoint` و`print(`، وحوّل ما يلزم بقاؤه إلى `logging` بمستوى مناسب.",
          en: "A forgotten breakpoint halts the user's program at a cryptic prompt, and debug prints pollute output and leak internals. Before shipping, search the project for `breakpoint` and `print(`, and convert anything that must stay into leveled `logging`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: إصلاح `average` واختبارها",
          en: "Exercise 1: fix `average` and test it",
        },
        prompt: {
          ar: "عدّل دالة `average` من الدرس لترفع `ValueError` برسالة واضحة عند قائمة فارغة، ثم اكتب اختبارَي `unittest`: واحدًا لقيمة صحيحة وآخر يتوقع الاستثناء بـ`assertRaises`.",
          en: "Modify the lesson's `average` to raise `ValueError` with a clear message on an empty list, then write two `unittest` tests: one for a correct value and one expecting the exception with `assertRaises`.",
        },
        hint: {
          ar: "`with self.assertRaises(ValueError): average([])` داخل توابع الاختبار.",
          en: "`with self.assertRaises(ValueError): average([])` inside the test method.",
        },
        solution: {
          language: "Python",
          code: `import unittest

def average(values: list[float]) -> float:
    if not values:
        raise ValueError("average of an empty list is undefined")
    return sum(values) / len(values)

class TestAverage(unittest.TestCase):
    def test_simple_mean(self):
        self.assertEqual(average([10, 20, 30]), 20.0)

    def test_empty_raises(self):
        with self.assertRaises(ValueError):
            average([])

result = unittest.TextTestRunner(verbosity=0).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestAverage)
)
print(result.testsRun, result.wasSuccessful())`,
          explanation: {
            ar: "المخرجات: `2 True` — الخطأ الغامض أصبح عقدًا واضحًا مختبرًا.",
            en: "Output: `2 True` — the cryptic crash became a clear, tested contract.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: من `print` إلى `logging`",
          en: "Exercise 2: from `print` to `logging`",
        },
        prompt: {
          ar: "حوّل طباعات تصحيح في دالة معالجة ملف إلى `logging`: بداية المعالجة بمستوى INFO، وعدد الصفوف المتخطاة بمستوى WARNING، وتفاصيل كل صف بمستوى DEBUG لا تظهر إلا عند رفع المستوى.",
          en: "Convert debug prints in a file-processing function to `logging`: processing start at INFO, skipped-row count at WARNING, and per-row detail at DEBUG that only appears when the level is lowered.",
        },
        hint: {
          ar: "مرّر القيم كوسائط `%s` بدل دمجها بـf-string حتى لا تُبنى الرسالة إن كان مستواها مخفيًا.",
          en: "Pass values as `%s` arguments instead of f-strings so hidden-level messages are never built.",
        },
        solution: {
          language: "Python",
          code: `import logging

logging.basicConfig(level=logging.INFO, format="%(levelname)s: %(message)s")

def process(rows: list[str]) -> int:
    logging.info("بدأت معالجة %d صفًا", len(rows))
    kept = 0
    for row in rows:
        logging.debug("صف: %r", row)
        if row.strip():
            kept += 1
    logging.warning("تم تخطي %d صفًا فارغًا", len(rows) - kept)
    return kept

print(process(["a", "", "b", "  "]))`,
          explanation: {
            ar: "المخرجات: رسالتا INFO وWARNING ثم `2`؛ ورسائل DEBUG مخفية حتى تخفض المستوى إليها.",
            en: "Output: the INFO and WARNING lines then `2`; DEBUG lines stay hidden until you lower the level to them.",
          },
        },
      },
    ],
    takeawaysAr: [
      "اقرأ `traceback` من الأسفل: النوع والرسالة أولًا، ثم اصعد إلى أول سطر من شيفرتك.",
      "`breakpoint()` مع أوامر `pdb` (`p` و`n` و`s` و`c`) أسرع من طباعات التخمين.",
      "`logging` بمستوياته بديل `print` في أي شيفرة تعيش أكثر من يوم.",
      "`unittest` تعمل دون تثبيت، و`pytest` يشغّل اختباراتها — ابدأ بما هو متاح واختبر دائمًا.",
    ],
    takeawaysEn: [
      "Read tracebacks bottom-up: type and message first, then climb to your first line.",
      "`breakpoint()` with `pdb` commands (`p`, `n`, `s`, `c`) beats guessing with prints.",
      "Leveled `logging` replaces `print` in any code that lives longer than a day.",
      "`unittest` needs no installation and `pytest` runs its tests — start with what is available, and always test.",
    ],
    glossary: [
      {
        term: "Traceback",
        termAr: "تقرير التتبع",
        definition: {
          ar: "تقرير يعرض سلسلة الاستدعاءات التي أدت إلى الاستثناء، وينتهي بنوع الخطأ ورسالته.",
          en: "A report showing the call chain that led to an exception, ending with the error type and message.",
        },
      },
      {
        term: "Breakpoint",
        termAr: "نقطة التوقف",
        definition: {
          ar: "سطر يتوقف عنده التنفيذ مؤقتًا لفحص قيم المتغيرات تفاعليًا عبر المصحح.",
          en: "A line where execution pauses so variable values can be inspected interactively in the debugger.",
        },
      },
      {
        term: "Unit test",
        termAr: "اختبار الوحدة",
        definition: {
          ar: "اختبار صغير يتحقق من سلوك وحدة واحدة (دالة أو صنف) بمعزل عن بقية النظام.",
          en: "A small test verifying one unit's behavior (a function or class) in isolation from the rest of the system.",
        },
      },
    ],
    code: `import logging
import unittest

logging.basicConfig(level=logging.WARNING, format="%(levelname)s: %(message)s")

def clean_scores(raw: list[str]) -> list[float]:
    scores = []
    for item in raw:
        try:
            scores.append(float(item))
        except ValueError:
            logging.warning("قيمة غير رقمية تم تخطيها: %r", item)
    return scores

class TestCleanScores(unittest.TestCase):
    def test_skips_bad_values(self):
        self.assertEqual(clean_scores(["90", "x", "75.5"]), [90.0, 75.5])

result = unittest.TextTestRunner(verbosity=0).run(
    unittest.defaultTestLoader.loadTestsFromTestCase(TestCleanScores)
)
print(clean_scores(["90", "x", "75.5"]), result.wasSuccessful())`,
    quiz: [
      {
        questionAr: "عند ظهور `traceback` طويل، من أين تبدأ القراءة؟",
        questionEn:
          "When a long traceback appears, where do you start reading?",
        optionsAr: [
          "من أول سطر في الأعلى",
          "من آخر سطر: نوع الخطأ ورسالته، ثم الصعود إلى أول سطر من شيفرتك",
          "من منتصف التقرير",
          "تتجاهله وتعيد التشغيل",
        ],
        optionsEn: [
          "From the first line at the top",
          "From the last line: error type and message, then climb to your first line",
          "From the middle of the report",
          "Ignore it and rerun",
        ],
        answer: 1,
        explanationAr:
          "آخر سطر يقول ما حدث، والأسطر فوقه ترتّب الاستدعاءات حتى سطرك المسؤول.",
        explanationEn:
          "The last line says what happened; the lines above order the calls up to your responsible line.",
      },
      {
        questionAr:
          "أنت داخل `pdb` وتريد تنفيذ السطر التالي دون الدخول في الدالة المستدعاة. أي أمر؟",
        questionEn:
          "You are in `pdb` and want to execute the next line without entering the called function. Which command?",
        optionsAr: ["`s`", "`c`", "`n`", "`q`"],
        optionsEn: ["`s`", "`c`", "`n`", "`q`"],
        answer: 2,
        explanationAr:
          "`n` (next) تنفّذ السطر كاملًا؛ و`s` (step) تدخل داخل الاستدعاء.",
        explanationEn:
          "`n` (next) runs the whole line; `s` (step) enters the call.",
      },
      {
        questionAr:
          "برنامج معالجة بيانات يعمل ليلًا دون مراقبة. ما وسيلة تتبع أحداثه الصحيحة؟",
        questionEn:
          "A data-processing program runs overnight unattended. What is the right way to trace its events?",
        optionsAr: [
          "طباعات `print` في كل مكان",
          "`breakpoint()` عند كل خطوة",
          "لا شيء؛ الصمت علامة نجاح",
          "`logging` بمستويات تُحفظ في ملف وتُراجع صباحًا",
        ],
        optionsEn: [
          "`print` statements everywhere",
          "`breakpoint()` at every step",
          "Nothing; silence means success",
          "Leveled `logging` saved to a file and reviewed in the morning",
        ],
        answer: 3,
        explanationAr:
          "السجل الدائم المصفّى بالمستوى هو أداة البرامج الطويلة؛ الطباعات تضيع ونقاط التوقف توقف العمل.",
        explanationEn:
          "A permanent level-filtered log is the long-running program's tool; prints get lost and breakpoints halt the work.",
      },
      {
        questionAr:
          "ما ميزة `unittest` الحاسمة مقارنة بـ`pytest` في بيئة مقيدة؟",
        questionEn:
          "What is `unittest`'s decisive advantage over `pytest` in a restricted environment?",
        optionsAr: [
          "مدمجة في المكتبة القياسية فتعمل دون تثبيت أي حزمة",
          "أسرع عشر مرات دائمًا",
          "تكتب الاختبارات نيابة عنك",
          "لا تحتاج تأكيدات",
        ],
        optionsEn: [
          "It is in the standard library, so it works with nothing installed",
          "It is always ten times faster",
          "It writes the tests for you",
          "It needs no assertions",
        ],
        answer: 0,
        explanationAr:
          "لا `pip` ولا صلاحيات: أي Python يشغّل `python -m unittest` فورًا.",
        explanationEn:
          "No `pip`, no permissions: any Python runs `python -m unittest` immediately.",
      },
    ],
  },
  {
    slug: "python-parallelism-ai-environment",
    titleAr:
      "التوازي العملي (`threading` و`multiprocessing`) وبيئة Python للذكاء الاصطناعي (`Jupyter` والحزم العلمية)",
    titleEn:
      "Practical parallelism (`threading` and `multiprocessing`) and the Python AI environment (`Jupyter` and the scientific stack)",
    summaryAr:
      "تنفيذ مهام متوازية عمليًا بـ`ThreadPoolExecutor` و`ProcessPoolExecutor` مع فهم قفل GIL، ثم تجهيز بيئة الذكاء الاصطناعي: دفتر `Jupyter`، وخريطة الحزم العلمية (`NumPy` و`Pandas` و`Matplotlib` و`scikit-learn`)، وقابلية إعادة الإنتاج بالبذور وتثبيت الإصدارات.",
    summaryEn:
      "Run parallel work hands-on with `ThreadPoolExecutor` and `ProcessPoolExecutor` while understanding the GIL, then set up the AI environment: a `Jupyter` notebook, a map of the scientific stack (`NumPy`, `Pandas`, `Matplotlib`, `scikit-learn`), and reproducibility through seeds and pinned versions.",
    duration: "85 دقيقة",
    source: "https://docs.python.org/3/library/concurrent.futures.html",
    playgroundMode: "readonly",
    prerequisitesAr: [
      "إتمام درس `asyncio` والتزامن ودرس الوحدات والبيئات الافتراضية و`pip`.",
    ],
    prerequisitesEn: [
      "Completion of the `asyncio`/concurrency lesson and the modules/`venv`/`pip` lesson.",
    ],
    objectivesAr: [
      "تشغيل مهام إدخال/إخراج متوازية بـ`ThreadPoolExecutor` والحصول على النتائج بترتيب الإدخال عبر `map`.",
      'تشغيل مهام حسابية ثقيلة بـ`ProcessPoolExecutor` مع حارس `if __name__ == "__main__"` وفهم سبب الحاجة إليه.',
      "التمييز عمليًا بين مهام I/O ومهام CPU واختيار `threading` أو `multiprocessing` أو `asyncio` بناءً على ذلك وقفل GIL.",
      "تجهيز دفتر `Jupyter` داخل بيئة افتراضية وتشغيل خلاياه بترتيب قابل لإعادة الإنتاج.",
      "رسم خريطة الحزم العلمية ودور كل منها، وتثبيت الإصدارات والبذور العشوائية لقابلية إعادة إنتاج التجارب.",
    ],
    objectivesEn: [
      "Run parallel I/O tasks with `ThreadPoolExecutor` and collect results in input order via `map`.",
      'Run heavy CPU tasks with `ProcessPoolExecutor` behind the `if __name__ == "__main__"` guard and understand why it is required.',
      "Distinguish I/O-bound from CPU-bound work in practice and choose `threading`, `multiprocessing`, or `asyncio` accordingly, given the GIL.",
      "Set up a `Jupyter` notebook inside a virtual environment and run its cells in a reproducible order.",
      "Map the scientific stack and each library's role, and pin versions and random seeds for reproducible experiments.",
    ],
    explanationAr: [
      "في درس `asyncio` عرفت النماذج نظريًا؛ هنا تنفذها بيدك. القاعدة الحاكمة واحدة: إذا كان برنامجك ينتظر (شبكة، قرص، قاعدة بيانات) فالخيوط أو `asyncio` تملأ وقت الانتظار بعمل آخر، وإذا كان يحسب (معالجة صور، تدريب نموذج، تشفير) فلا يكسر قفل GIL إلا عمليات منفصلة على أنوية متعددة.",
      "ثم نعبر الجسر إلى مسار الذكاء الاصطناعي: بيئة العمل اليومية لعالم البيانات هي دفتر Jupyter داخل بيئة افتراضية، فوق حزم علمية لكل منها دور واضح. هذا الدرس يرسم الخريطة ويجهز البيئة، أما إتقان كل حزمة فهو موضوع كورسات تحليل البيانات وتعلم الآلة التالية في المسار.",
    ],
    explanationEn: [
      "In the `asyncio` lesson you met the models in theory; here you run them yourself. One rule governs: if your program waits (network, disk, database), threads or `asyncio` fill the waiting time with other work; if it computes (image processing, model training, encryption), only separate processes on multiple cores break past the GIL.",
      "Then we cross the bridge into the AI track: a data scientist's daily workplace is a Jupyter notebook inside a virtual environment, on top of scientific libraries each with a clear role. This lesson draws the map and prepares the environment; mastering each library is the job of the data-analysis and machine-learning courses next in the track.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خيوط متوازية بسطرين",
          en: "Start here: an easy example first — parallel threads in two lines",
        },
        paragraphs: {
          ar: [
            "شرح سطرًا سطرًا: (1) استيراد `ThreadPoolExecutor` من `concurrent.futures`، وهي واجهة موحدة للخيوط والعمليات. (2-3) تعريف دالة العمل `square` التي ستعمل على كل عنصر. (4) فتح مجمّع بثلاثة خيوط عاملة داخل `with` حتى يُغلق نظيفًا. (5) `pool.map` توزع العناصر على الخيوط وتعيد النتائج بترتيب الإدخال نفسه مهما اختلف ترتيب الانتهاء، ونحوّلها قائمة للطباعة.",
            "جرّب بنفسك: اجعل الدالة تنام ثانية بـ`time.sleep(1)` قبل الإرجاع، وقارن زمن أربعة عناصر بخيط واحد مقابل أربعة خيوط — الانتظار هو ما تتقاسمه الخيوط.",
          ],
          en: [
            "Line by line: (1) Import `ThreadPoolExecutor` from `concurrent.futures`, the unified interface for threads and processes. (2-3) Define the work function `square` applied to each item. (4) Open a pool of three worker threads inside `with` so it closes cleanly. (5) `pool.map` distributes items across threads and returns results in input order regardless of completion order; we list-ify them for printing.",
            "Try it yourself: make the function sleep one second with `time.sleep(1)` before returning, and compare four items on one thread versus four threads — waiting is what threads share.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from concurrent.futures import ThreadPoolExecutor

def square(n: int) -> int:
    return n * n

with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(square, [1, 2, 3, 4])))`,
          expectedOutput: "[1, 4, 9, 16]",
          explanation: {
            ar: "النتيجة مرتبة كالإدخال دائمًا مع `map`؛ إن أردت النتائج بترتيب الانتهاء استخدم `as_completed`.",
            en: "`map` always returns results in input order; use `as_completed` for completion order.",
          },
        },
      },
      {
        title: {
          ar: "العمليات المنفصلة للحساب الثقيل وقفل GIL",
          en: "Separate processes for heavy computation and the GIL",
        },
        paragraphs: {
          ar: [
            "قفل المفسّر العام (GIL) يعني أن خيطًا واحدًا فقط ينفّذ شيفرة Python في اللحظة نفسها داخل العملية الواحدة؛ لذلك لا تسرّع الخيوط الحساب الصرف. الحل `ProcessPoolExecutor`: عمليات Python مستقلة، لكل منها مفسّرها وقفلها، تعمل على أنوية مختلفة فعلًا. الثمن: البيانات تعبر بين العمليات بالتسلسل (pickling)، فلا تمرر إلا ما يقبل التسلسل، وتجنب المهام الصغيرة جدًا لأن كلفة الإطلاق تلتهم المكسب.",
            'حارس `if __name__ == "__main__":` إلزامي هنا: العمليات الوليدة تستورد ملفك من جديد، وبدون الحارس ستعيد إطلاق مجمّعات لا نهائية. الدالة العاملة نفسها يجب أن تكون في المستوى الأعلى للملف لا داخل دالة أخرى، حتى تستطيع العمليات الوليدة استيرادها بالاسم.',
          ],
          en: [
            "The Global Interpreter Lock (GIL) means only one thread executes Python bytecode at a time inside a single process, so threads do not speed up pure computation. The answer is `ProcessPoolExecutor`: independent Python processes, each with its own interpreter and lock, truly running on different cores. The price: data crosses between processes by pickling, so pass only picklable values, and avoid tiny tasks whose launch cost eats the gain.",
            'The `if __name__ == "__main__":` guard is mandatory here: child processes re-import your file, and without the guard they would spawn pools forever. The worker function itself must live at the file\'s top level, not nested, so children can import it by name.',
          ],
        },
        code: {
          language: "Python",
          snippet: `from concurrent.futures import ProcessPoolExecutor

def square(n: int) -> int:
    return n * n

if __name__ == "__main__":
    with ProcessPoolExecutor(max_workers=2) as pool:
        print(list(pool.map(square, [1, 2, 3, 4])))`,
          expectedOutput: "[1, 4, 9, 16]",
          explanation: {
            ar: "الشيفرة نفسها تقريبًا كالخيوط؛ الفرق كلمة واحدة (`Process` بدل `Thread`) وحارس الدخول.",
            en: "Nearly identical code to threads; the difference is one word (`Process` vs `Thread`) plus the entry guard.",
          },
        },
      },
      {
        title: {
          ar: "بيئة الذكاء الاصطناعي: Jupyter والحزم العلمية",
          en: "The AI environment: Jupyter and the scientific stack",
        },
        paragraphs: {
          ar: [
            "دفتر Jupyter ملف يجمع خلايا شيفرة ونتائجها وشرحًا نصيًا في وثيقة واحدة قابلة للمشاركة؛ تشغّل الخلية فترى النتيجة فورًا تحتها، وهو مثالي لاستكشاف البيانات ورسمها. جهّزه داخل بيئتك الافتراضية كما تعلمت في درس `venv`: أنشئ البيئة وفعّلها، ثم `pip install jupyterlab numpy pandas matplotlib scikit-learn`، ثم `jupyter lab`. كل حزمة لها دور: `NumPy` للمصفوفات والحساب العددي السريع، و`Pandas` للجداول وتنظيفها، و`Matplotlib` للرسوم، و`scikit-learn` لنماذج تعلم الآلة الكلاسيكية. في هذا الكورس نرسم الخريطة فقط؛ التعمق في كورسات تحليل البيانات وتعلم الآلة.",
            "قابلية إعادة الإنتاج (reproducibility) شرط علمي لا رفاهية: ثبّت إصدارات الحزم في ملف (`pip freeze > requirements.txt`) حتى تعمل تجربتك بعد سنة كما عملت اليوم، وثبّت البذرة العشوائية (`random.seed(42)` ونظائرها في الحزم) حتى تتكرر النتائج نفسها عند إعادة التشغيل، وشغّل خلايا الدفتر من الأعلى إلى الأسفل دائمًا قبل المشاركة حتى لا تخدعك حالة خفية من تشغيل قديم.",
          ],
          en: [
            "A Jupyter notebook is a file combining code cells, their outputs, and explanatory text in one shareable document; run a cell and see its result immediately beneath it, ideal for exploring and plotting data. Set it up inside your virtual environment as in the `venv` lesson: create and activate the environment, then `pip install jupyterlab numpy pandas matplotlib scikit-learn`, then `jupyter lab`. Each library has a role: `NumPy` for arrays and fast numerical computing, `Pandas` for tables and cleaning them, `Matplotlib` for plots, and `scikit-learn` for classical machine-learning models. This course only draws the map; depth belongs to the data-analysis and machine-learning courses.",
            "Reproducibility is a scientific requirement, not a luxury: pin package versions to a file (`pip freeze > requirements.txt`) so your experiment runs next year as it does today, fix the random seed (`random.seed(42)` and its counterparts in the libraries) so reruns repeat the same results, and always run notebook cells top-to-bottom before sharing so hidden state from an old run cannot deceive you.",
          ],
        },
        code: {
          language: "Python",
          snippet: `import random
import statistics

scores = [80, 90, 100]
print(statistics.mean(scores), statistics.median(scores))
random.seed(42)
print(random.randint(1, 100))`,
          expectedOutput: "90 90\n82",
          explanation: {
            ar: "بالمكتبة القياسية وحدها تحسب المتوسط والوسيط، وبالبذرة الثابتة يخرج الرقم العشوائي نفسه في كل تشغيل: 82.",
            en: "The standard library alone computes mean and median, and the fixed seed makes the random number repeat every run: 82.",
          },
        },
        table: {
          title: {
            ar: "جدول قرار: نموذج التنفيذ والحزمة المناسبة",
            en: "Decision table: the right execution model and library",
          },
          headers: {
            ar: ["المهمة", "الاختيار", "لماذا"],
            en: ["Task", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "آلاف طلبات شبكة متزامنة",
                "`asyncio`",
                "خيط واحد يبدّل تعاونيًا عند كل انتظار",
              ],
              cellsEn: [
                "Thousands of concurrent network requests",
                "`asyncio`",
                "One thread switches cooperatively at each wait",
              ],
            },
            {
              cellsAr: [
                "قراءة ملفات كثيرة أو استدعاء مكتبات متزامنة",
                "`ThreadPoolExecutor`",
                "الخيوط تتقاسم الانتظار وتحرر GIL أثناءه",
              ],
              cellsEn: [
                "Reading many files or calling blocking libraries",
                "`ThreadPoolExecutor`",
                "Threads share waiting and release the GIL during it",
              ],
            },
            {
              cellsAr: [
                "حساب ثقيل على أنوية متعددة",
                "`ProcessPoolExecutor`",
                "عمليات مستقلة تتجاوز GIL فعلًا",
              ],
              cellsEn: [
                "Heavy computation across cores",
                "`ProcessPoolExecutor`",
                "Independent processes truly bypass the GIL",
              ],
            },
            {
              cellsAr: [
                "مصفوفات وحساب عددي",
                "`NumPy`",
                "عمليات متجهية سريعة بلغة C تحت الغطاء",
              ],
              cellsEn: [
                "Arrays and numerical computing",
                "`NumPy`",
                "Fast vectorized operations in C under the hood",
              ],
            },
            {
              cellsAr: [
                "جداول بيانات وتنظيفها",
                "`Pandas`",
                "DataFrame بأعمدة مسماة وعمليات جاهزة",
              ],
              cellsEn: [
                "Data tables and cleaning",
                "`Pandas`",
                "Named-column DataFrame with ready operations",
              ],
            },
            {
              cellsAr: [
                "استكشاف ورسم تفاعلي",
                "`Jupyter` + `Matplotlib`",
                "خلايا بنتائج فورية ورسوم داخل الوثيقة",
              ],
              cellsEn: [
                "Interactive exploration and plotting",
                "`Jupyter` + `Matplotlib`",
                "Cells with immediate outputs and in-document plots",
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
          ar: "توقع تسريع الحساب بالخيوط",
          en: "Expecting threads to speed up computation",
        },
        body: {
          ar: "حلقة حسابية صرفة موزعة على أربعة خيوط تعمل بسرعة خيط واحد تقريبًا بسبب GIL، بل أبطأ قليلًا بكلفة التبديل. قِس أولًا: إن كان الانتظار هو الغالب فالخيوط، وإن كان الحساب فالعمليات — ولا تخمّن.",
          en: "A pure computation loop spread over four threads runs at roughly one thread's speed because of the GIL, or slightly slower from switching costs. Measure first: if waiting dominates, threads; if computing dominates, processes — do not guess.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حالة مشتركة قابلة للتغيير بين الخيوط",
          en: "Shared mutable state between threads",
        },
        body: {
          ar: "قائمة أو قاموس يعدّله خيطان معًا ينتج نتائج متقطعة يصعب تكرارها (race condition). اجعل كل مهمة تعيد نتيجتها قيمةً مستقلة واجمعها في الخيط الرئيسي عبر `map`، بدل أن تكتب الخيوط في بنية مشتركة.",
          en: "A list or dict mutated by two threads produces intermittent, hard-to-reproduce results (a race condition). Have each task return its own value and collect them in the main thread via `map`, instead of threads writing into a shared structure.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "حالة الدفتر الخفية ونتائج لا تتكرر",
          en: "Hidden notebook state and irreproducible results",
        },
        body: {
          ar: "تشغيل خلايا Jupyter بترتيب عشوائي يترك متغيرات من تشغيلات قديمة، فيعمل الدفتر عندك وينهار عند غيرك. قبل المشاركة: أعد تشغيل النواة وشغّل كل الخلايا من الأعلى (Restart & Run All)، وثبّت الإصدارات والبذور، حتى تكون الوثيقة دليلًا لا ذكرى.",
          en: "Running Jupyter cells in random order leaves variables from old runs, so the notebook works for you and crashes for others. Before sharing: restart the kernel and run all cells top-to-bottom (Restart & Run All), and pin versions and seeds, so the document is evidence, not memory.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أطوال الكلمات بالخيوط",
          en: "Exercise 1: word lengths with threads",
        },
        prompt: {
          ar: "باستخدام `ThreadPoolExecutor` و`map`، احسب طول كل كلمة في قائمة جمل نصية (عدد كلمات كل جملة بعد `split`) وأعد النتائج بترتيب الإدخال.",
          en: "Using `ThreadPoolExecutor` and `map`, compute the word count of each sentence in a list (words after `split`) and return results in input order.",
        },
        hint: {
          ar: "عرّف دالة `word_count(sentence)` ثم مرّرها مع القائمة إلى `pool.map`.",
          en: "Define `word_count(sentence)` and pass it with the list to `pool.map`.",
        },
        solution: {
          language: "Python",
          code: `from concurrent.futures import ThreadPoolExecutor

def word_count(sentence: str) -> int:
    return len(sentence.split())

sentences = ["python for ai", "data", "machine learning models learn"]
with ThreadPoolExecutor(max_workers=3) as pool:
    print(list(pool.map(word_count, sentences)))`,
          explanation: {
            ar: "المخرجات: `[3, 1, 4]` بترتيب الجمل نفسه.",
            en: "Output: `[3, 1, 4]` in the sentences' own order.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تجربة قابلة لإعادة الإنتاج",
          en: "Exercise 2: a reproducible experiment",
        },
        prompt: {
          ar: "اكتب شيفرة تولّد عينة من 5 أرقام عشوائية بين 1 و100 ببذرة ثابتة، وتطبع متوسطها، بحيث تخرج النتيجة نفسها في كل تشغيل وعلى أي جهاز.",
          en: "Write code generating a sample of 5 random numbers between 1 and 100 with a fixed seed and printing their mean, so the result is identical on every run and machine.",
        },
        hint: {
          ar: "`random.seed(7)` قبل التوليد، و`statistics.mean` للمتوسط.",
          en: "`random.seed(7)` before generating, `statistics.mean` for the average.",
        },
        solution: {
          language: "Python",
          code: `import random
import statistics

random.seed(7)
sample = [random.randint(1, 100) for _ in range(5)]
print(sample)
print(statistics.mean(sample))`,
          explanation: {
            ar: "المخرجات ثابتة دائمًا: `[42, 20, 51, 84, 7]` ومتوسطها `40.8` — هكذا تُبنى التجارب القابلة للتحقق.",
            en: "Output is always `[42, 20, 51, 84, 7]` with mean `40.8` — this is how verifiable experiments are built.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الانتظار للخيوط و`asyncio`، والحساب الثقيل للعمليات المنفصلة — وقفل GIL هو السبب.",
      "`concurrent.futures` واجهة واحدة للنموذجين، و`map` تحفظ ترتيب النتائج.",
      "بيئة الذكاء الاصطناعي: Jupyter داخل `venv` فوق NumPy وPandas وMatplotlib وscikit-learn.",
      "ثبّت الإصدارات والبذور وشغّل الدفتر من الأعلى: قابلية إعادة الإنتاج شرط علمي.",
      "بهذا اكتملت منهجية Python لمسار الذكاء الاصطناعي؛ الخطوة التالية الرياضيات وتحليل البيانات.",
    ],
    takeawaysEn: [
      "Waiting belongs to threads and `asyncio`, heavy computing to separate processes — the GIL is why.",
      "`concurrent.futures` is one interface for both models, and `map` preserves result order.",
      "The AI environment: Jupyter inside a `venv` on NumPy, Pandas, Matplotlib, and scikit-learn.",
      "Pin versions and seeds and run notebooks top-to-bottom: reproducibility is a scientific requirement.",
      "With this, Python's methodology for the AI track is complete; next come mathematics and data analysis.",
    ],
    glossary: [
      {
        term: "GIL (Global Interpreter Lock)",
        termAr: "قفل المفسّر العام",
        definition: {
          ar: "قفل في CPython يسمح لخيط واحد فقط بتنفيذ شيفرة Python في اللحظة نفسها داخل العملية.",
          en: "A lock in CPython allowing only one thread to execute Python bytecode at a time within a process.",
        },
      },
      {
        term: "I/O-bound vs CPU-bound",
        termAr: "مقيّد بالإدخال/الإخراج مقابل مقيّد بالمعالج",
        definition: {
          ar: "الأول يقضي وقته منتظرًا الشبكة أو القرص، والثاني يقضيه حاسبًا على المعالج؛ ولكل منهما نموذج توازٍ مختلف.",
          en: "The first spends its time waiting on network or disk, the second computing on the CPU; each needs a different parallelism model.",
        },
      },
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة الإنتاج",
        definition: {
          ar: "قدرة أي شخص على إعادة تشغيل التجربة بالشيفرة والبيانات والإصدارات والبذور نفسها والحصول على النتائج نفسها.",
          en: "Anyone's ability to rerun an experiment with the same code, data, versions, and seeds and obtain the same results.",
        },
      },
    ],
    code: `from concurrent.futures import ThreadPoolExecutor
import random
import statistics

def word_count(sentence: str) -> int:
    return len(sentence.split())

sentences = ["python for ai", "data science", "models learn from data"]
with ThreadPoolExecutor(max_workers=3) as pool:
    counts = list(pool.map(word_count, sentences))
print(counts, statistics.mean(counts))

random.seed(42)
print([random.randint(1, 100) for _ in range(3)])`,
    quiz: [
      {
        questionAr:
          "برنامج يحسب بصمات تشفير لملفات ضخمة وتريد تسريعه على أنوية متعددة. ما الاختيار؟",
        questionEn:
          "A program computes cryptographic hashes of huge files and you want it faster across cores. What do you choose?",
        optionsAr: [
          "`ThreadPoolExecutor` بأربعة خيوط",
          "`asyncio` بحلقة أحداث واحدة",
          "`ProcessPoolExecutor` بعمليات منفصلة",
          "رفع حد التكرار الذاتي",
        ],
        optionsEn: [
          "`ThreadPoolExecutor` with four threads",
          "`asyncio` with a single event loop",
          "`ProcessPoolExecutor` with separate processes",
          "Raising the recursion limit",
        ],
        answer: 2,
        explanationAr:
          "التشفير حساب صرف مقيّد بالمعالج؛ الخيوط يوقفها GIL، والعمليات المستقلة تعمل على أنوية حقيقية.",
        explanationEn:
          "Hashing is pure CPU-bound computation; the GIL stops threads, while independent processes run on real cores.",
      },
      {
        questionAr:
          'لماذا ينهار برنامج `multiprocessing` دون حارس `if __name__ == "__main__"`؟',
        questionEn:
          'Why does a `multiprocessing` program break without the `if __name__ == "__main__"` guard?',
        optionsAr: [
          "لأن الحارس يسرّع الحساب",
          "لأن العمليات الوليدة تستورد الملف فتعيد إطلاق مجمّعات بلا نهاية",
          "لأن `map` تحتاج الحارس لترتيب النتائج",
          "لأن GIL يمنع الاستيراد بدونه",
        ],
        optionsEn: [
          "Because the guard speeds up computation",
          "Because child processes re-import the file and would spawn pools endlessly",
          "Because `map` needs the guard to order results",
          "Because the GIL blocks imports without it",
        ],
        answer: 1,
        explanationAr:
          "العملية الوليدة تستورد ملفك لتصل إلى الدالة العاملة؛ الحارس يمنع إعادة تنفيذ شيفرة الإطلاق عندها.",
        explanationEn:
          "Child processes import your file to reach the worker function; the guard prevents re-running the launching code there.",
      },
      {
        questionAr:
          "أي حزمة هي أداة الجداول وتنظيف البيانات في الحزمة العلمية؟",
        questionEn:
          "Which library is the table and data-cleaning tool in the scientific stack?",
        optionsAr: ["`Matplotlib`", "`NumPy`", "`scikit-learn`", "`Pandas`"],
        optionsEn: ["`Matplotlib`", "`NumPy`", "`scikit-learn`", "`Pandas`"],
        answer: 3,
        explanationAr:
          "`Pandas` ببنية DataFrame للجداول؛ وNumPy للمصفوفات، وMatplotlib للرسوم، وscikit-learn للنماذج.",
        explanationEn:
          "`Pandas` with its DataFrame handles tables; NumPy arrays, Matplotlib plots, scikit-learn models.",
      },
      {
        questionAr:
          "زميلك شغّل دفتر Jupyter عندك فحصل على نتائج مختلفة. ما الأسباب المرجحة وإصلاحها؟",
        questionEn:
          "A colleague ran your Jupyter notebook and got different results. Likely causes and fixes?",
        optionsAr: [
          "إصدارات حزم غير مثبّتة وبذرة عشوائية غير ثابتة وحالة خلايا خفية؛ تُصلح بالتثبيت والبذرة وإعادة التشغيل من الأعلى",
          "الدفتر يحتاج إعادة تسمية",
          "الخلايا كثيرة العدد",
          "الشاشة أصغر عند الزميل",
        ],
        optionsEn: [
          "Unpinned package versions, unfixed random seed, and hidden cell state; fix by pinning, seeding, and rerunning top-to-bottom",
          "The notebook needs renaming",
          "There are too many cells",
          "The colleague's screen is smaller",
        ],
        answer: 0,
        explanationAr:
          "هذه ثلاثية كسر قابلية إعادة الإنتاج الكلاسيكية، وعلاجها التثبيت والبذرة والتشغيل النظيف الكامل.",
        explanationEn:
          "This is the classic reproducibility-breaking trio, cured by pinning, seeding, and a clean full run.",
      },
    ],
  },
];
