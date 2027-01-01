import type { CourseLesson } from "@/data/course-types";

export const pythonUnit2Part2: CourseLesson[] = [
  {
    slug: "python-files-pathlib-data",
    titleAr:
      "الملفات و`pathlib` والبيانات المهيكلة: القراءة والكتابة الآمنة بـUTF-8، `json`، `csv`، والتدفّق",
    titleEn:
      "Files, `pathlib`, and structured data: safe UTF-8 I/O, `json`, `csv`, and streaming",
    summaryAr:
      'التعامل الحديث مع مسارات نظام الملفات باستخدام `pathlib.Path` بدلًا من `os.path`، القراءة والكتابة النصية الآمنة بترميز `encoding="utf-8"`، بثّ الملفات الضخمة سطرًا بسطر بذاكرة ثابتة، معالجة البيانات عبر `json` (`load`/`dump`) و`csv` (`DictReader`/`DictWriter` مع `newline=""`)، والدفاع ضد ثغرة اختراق المسار (`path traversal`) باستخدام `.resolve()` و`.is_relative_to()`.',
    summaryEn:
      'Modern filesystem handling with `pathlib.Path` over `os.path`, safe text I/O with explicit `encoding="utf-8"`, streaming large files line-by-line in constant memory, structured data with `json` (`load`/`dump`) and `csv` (`DictReader`/`DictWriter` with `newline=""`), and defending against path traversal with `.resolve()` and `.is_relative_to()`.',
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/library/pathlib.html",
    prerequisitesAr: [
      "فهم الدوال، والقوائم، والقواميس، والحلقات التكرارية في Python 3.12+.",
      "معرفة أساسية بمفاهيم الملفات، والمجلدات، والمسارات النسبية والمطلقة في نظام التشغيل.",
    ],
    prerequisitesEn: [
      "Comfort with functions, lists, dictionaries, and loops in Python 3.12+.",
      "Basic familiarity with files, directories, and relative vs. absolute filesystem paths.",
    ],
    objectivesAr: [
      "بناء المسارات وفحصها والبحث فيها باستخدام `pathlib.Path` بطريقة كائنية عابرة للأنظمة بدلًا من `os.path`.",
      'قراءة الملفات النصية وكتابتها بأمان مع تحديد `encoding="utf-8"` وتطبيق البث سطرًا بسطر للملفات الكبيرة.',
      'تحويل البيانات المهيكلة وحفظها باستخدام `json` (`load`/`dump`) و`csv` (`DictReader`/`DictWriter` مع `newline=""`).',
      "منع ثغرات اختراق المسار (`path traversal`) بالتحقق من احتواء المسار عبر `.resolve()` و`.is_relative_to()`.",
    ],
    objectivesEn: [
      "Construct, inspect, and traverse filesystem paths cross-platform using `pathlib.Path` instead of string-based `os.path` calls.",
      'Read and write text files safely with explicit `encoding="utf-8"` and stream large files line-by-line in constant memory.',
      'Serialize and parse structured data using `json` (`load`/`dump`) and `csv` (`DictReader`/`DictWriter` with `newline=""`).',
      "Defend against path traversal vulnerabilities by validating resolved paths with `.resolve()` and `.is_relative_to()`.",
    ],
    explanationAr: [
      "الملفات حدود خارجية لا تثق بها: افتح دائمًا بترميز `utf-8` صريح، واستخدم `with` ليُغلق الملف حتى عند الاستثناء، و`pathlib` لبناء المسارات ككائنات لا سلاسل ملصقة بفواصل تختلف بين الأنظمة.",
      "البيانات المهيكلة لها أدواتها: `json` للتبادل مع الحذر من أنواعه المحدودة، و`csv` للجداول مع الانتباه للفواصل والاقتباس، والتدفق سطرًا سطرًا للملفات الضخمة بدل تحميلها كلها في الذاكرة. كل قراءة خارجية تحتاج تحققًا قبل الاستخدام.",
    ],
    explanationEn: [
      "Files are untrusted external boundaries: always open with explicit `utf-8` encoding, use `with` so the file closes even on exceptions, and `pathlib` to build paths as objects, not strings glued with OS-specific separators.",
      "Structured data has its tools: `json` for exchange with care for its limited types, `csv` for tables with attention to delimiters and quoting, and line-by-line streaming for huge files instead of loading everything into memory. Every external read needs validation before use.",
    ],
    sections: [
      {
        title: {
          ar: "مسارات نظام الملفات الحديثة: `pathlib.Path` بدلًا من `os.path`",
          en: "Modern filesystem paths: `pathlib.Path` over `os.path`",
        },
        paragraphs: {
          ar: [
            "اعتمدت شيفرات Python القديمة على دمج المسارات كنصوص عادية عبر دوال وحدة `os.path` مثل `os.path.join` و`os.path.dirname`، وهو أسلوب عرضة لأخطاء فواصل المسارات وتكرار الدوال المتداخلة. وفق التوثيق الرسمي لـPython 3.12+، تقدّم وحدة `pathlib` تمثيلًا **كائني التوجّه (`object-oriented`)** للمسارات عبر الفئة `Path`، يتكيّف تلقائيًا مع فواصل POSIX (`/`) وWindows (`\\`).",
            "يُستخدَم المعامل `/` لتركيب المسارات بوضوح، وتوفّر الكائنات خصائص جاهزة مثل `.name` و`.stem` و`.suffix` و`.parent` و`.parts`، إضافة إلى توابع عملية مثل `.exists()` و`.is_file()` و`.mkdir(parents=True, exist_ok=True)` و`.glob()` و`.rglob()`. يمكنك أيضًا تمرير كائن `Path` مباشرةً إلى `open()` أو أي دالة تدعم بروتوكول `os.PathLike`.",
          ],
          en: [
            "Legacy Python code manipulated filesystem paths as plain strings through `os.path` helpers such as `os.path.join` and `os.path.dirname`, leading to nested calls and separator mistakes. In modern Python 3.12+, the `pathlib` module represents paths as rich **objects** via `Path`, automatically handling POSIX (`/`) and Windows (`\\`) semantics.",
            "The `/` operator joins path segments cleanly, and properties like `.name`, `.stem`, `.suffix`, `.parent`, and `.parts` replace fragile string slicing. Helper methods including `.exists()`, `.is_file()`, `.mkdir(parents=True, exist_ok=True)`, `.glob()`, and `.rglob()` cover everyday tasks, and `Path` objects work directly with `open()` via the `os.PathLike` protocol.",
          ],
        },
        table: {
          title: {
            ar: "مقارنة سريعة بين `os.path` و`pathlib.Path`",
            en: "Quick comparison: `os.path` vs. `pathlib.Path`",
          },
          headers: {
            ar: ["العملية", "أسلوب `os.path`", "أسلوب `pathlib.Path`"],
            en: ["Operation", "`os.path` style", "`pathlib.Path` style"],
          },
          rows: [
            {
              cellsAr: [
                "دمج المسارات",
                '`os.path.join(base, "data", "app.json")`',
                '`base / "data" / "app.json"`',
              ],
              cellsEn: [
                "Join segments",
                '`os.path.join(base, "data", "app.json")`',
                '`base / "data" / "app.json"`',
              ],
            },
            {
              cellsAr: ["المجلد الأب", "`os.path.dirname(p)`", "`p.parent`"],
              cellsEn: [
                "Parent directory",
                "`os.path.dirname(p)`",
                "`p.parent`",
              ],
            },
            {
              cellsAr: [
                "اسم الملف والامتداد",
                "`os.path.splitext(os.path.basename(p))`",
                "`p.stem` و`p.suffix`",
              ],
              cellsEn: [
                "Stem and extension",
                "`os.path.splitext(os.path.basename(p))`",
                "`p.stem` and `p.suffix`",
              ],
            },
            {
              cellsAr: [
                "المسار المطلق بعد فكّ الروابط",
                "`os.path.realpath(p)`",
                "`p.resolve()`",
              ],
              cellsEn: [
                "Canonical absolute path",
                "`os.path.realpath(p)`",
                "`p.resolve()`",
              ],
            },
            {
              cellsAr: [
                "إنشاء مجلد مع آبائه",
                "`os.makedirs(p, exist_ok=True)`",
                "`p.mkdir(parents=True, exist_ok=True)`",
              ],
              cellsEn: [
                "Create directory tree",
                "`os.makedirs(p, exist_ok=True)`",
                "`p.mkdir(parents=True, exist_ok=True)`",
              ],
            },
          ],
        },
        code: {
          language: "Python",
          snippet: `from pathlib import Path

base = Path("projects") / "sanad"
report = base / "reports" / "summary.json"

print("Name:", report.name)
print("Stem:", report.stem)
print("Suffix:", report.suffix)
print("Parent:", report.parent)
print("Parts:", report.parts)`,
          explanation: {
            ar: "بناء كائن `Path` باستخدام المعامل `/` لا يُنشئ ملفًا على القرص، بل يتيح لك فحص مكوناته أو تعديل امتداده بسهولة قبل أي عملية إدخال/إخراج.",
            en: "Constructing a `Path` with `/` does not touch the disk; it lets you inspect segments, stems, suffixes, and parents safely before performing I/O.",
          },
          expectedOutput: `Name: summary.json
Stem: summary
Suffix: .json
Parent: projects/sanad/reports
Parts: ('projects', 'sanad', 'reports', 'summary.json')`,
        },
      },
      {
        title: {
          ar: 'القراءة والكتابة الآمنة باستخدام `encoding="utf-8"`',
          en: 'Safe text reading and writing with `encoding="utf-8"`',
        },
        paragraphs: {
          ar: [
            "عند فتح ملف نصي دون تحديد المعامل `encoding`، تعتمد Python على الترميز الافتراضي للنظام (`locale.getencoding()`), وهو قد يكون `UTF-8` على Linux وmacOS لكنه غالبًا `cp1252` أو `cp1256` على بعض بيئات Windows. هذا التباين يؤدي إلى أخطاء `UnicodeDecodeError` أو تلف الحروف العربية عند نقل الشيفرة بين الأجهزة.",
            'تنصح Python (وPEP 597 الذي أضاف تحذير `EncodingWarning` عند تشغيل `-X warn_default_encoding`) بتحديد `encoding="utf-8"` صراحةً في كل عملية نصية، سواء عبر `open(path, mode, encoding="utf-8")` داخل جملة `with` أو عبر التوابع المختصرة `Path.read_text(encoding="utf-8")` و`Path.write_text(text, encoding="utf-8")` المناسبة للملفات الصغيرة.',
          ],
          en: [
            "When you open a text file without specifying `encoding`, Python falls back to the platform's locale encoding (`locale.getencoding()`). While commonly UTF-8 on Linux and macOS, it can be `cp1252` or another legacy code page on Windows—causing `UnicodeDecodeError` or corrupted Arabic text when code moves across machines.",
            'Python\'s documentation and PEP 597 (which introduces `EncodingWarning` under `-X warn_default_encoding`) strongly recommend passing `encoding="utf-8"` explicitly on every text I/O call. For small files, `Path.read_text(encoding="utf-8")` and `Path.write_text(text, encoding="utf-8")` provide concise wrappers around `with open(...)`.',
          ],
        },
        table: {
          title: {
            ar: "أوضاع فتح الملفات الشائعة في `open()`",
            en: "Common file modes for `open()`",
          },
          headers: {
            ar: ["الوضع", "السلوك", "ملاحظة"],
            en: ["Mode", "Behavior", "Note"],
          },
          rows: [
            {
              cellsAr: [
                '`"r"`',
                "قراءة فقط (الافتراضي)",
                "يرفع `FileNotFoundError` إذا لم يوجد الملف",
              ],
              cellsEn: [
                '`"r"`',
                "Read-only (default)",
                "Raises `FileNotFoundError` if missing",
              ],
            },
            {
              cellsAr: [
                '`"w"`',
                "كتابة مع مسح المحتوى السابق",
                "يُنشئ الملف إن لم يوجد؛ انتبه لفقدان البيانات",
              ],
              cellsEn: [
                '`"w"`',
                "Write (truncates existing file)",
                "Creates the file if missing; overwrites existing content",
              ],
            },
            {
              cellsAr: [
                '`"a"`',
                "إلحاق في نهاية الملف",
                "يحافظ على المحتوى السابق ويُنشئ الملف إن لم يوجد",
              ],
              cellsEn: [
                '`"a"`',
                "Append to end of file",
                "Preserves existing content and creates if missing",
              ],
            },
            {
              cellsAr: [
                '`"x"`',
                "إنشاء حصري للكتابة",
                "يرفع `FileExistsError` إذا كان الملف موجودًا",
              ],
              cellsEn: [
                '`"x"`',
                "Exclusive creation for writing",
                "Raises `FileExistsError` if the file already exists",
              ],
            },
            {
              cellsAr: [
                '`"b"`',
                "وضع ثنائي (`bytes`)",
                'يُدمج مثل `"rb"` أو `"wb"` ولا يقبل `encoding`',
              ],
              cellsEn: [
                '`"b"`',
                "Binary mode (`bytes`)",
                'Combined as `"rb"`/`"wb"`; does not take `encoding`',
              ],
            },
          ],
        },
        code: {
          language: "Python",
          snippet: `from pathlib import Path
import tempfile

with tempfile.TemporaryDirectory() as tmp:
    note_path = Path(tmp) / "welcome.txt"
    note_path.write_text("مرحبًا بك في Sanad Academy\\n", encoding="utf-8")

    with note_path.open("a", encoding="utf-8") as fh:
        fh.write("سطر إضافي بأمان عبر UTF-8.\\n")

    print(note_path.read_text(encoding="utf-8"))`,
          explanation: {
            ar: 'نستخدم `TemporaryDirectory` لتجربة الكتابة دون تلويث مجلد العمل، ونمرّر `encoding="utf-8"` في القراءة والإلحاق معًا.',
            en: '`TemporaryDirectory` keeps the example self-contained while explicitly passing `encoding="utf-8"` to both `write_text`/`read_text` and `open()`.',
          },
          expectedOutput: `مرحبًا بك في Sanad Academy
سطر إضافي بأمان عبر UTF-8.
`,
        },
      },
      {
        title: {
          ar: "بثّ الملفات الكبيرة سطرًا بسطر (الذاكرة الثابتة)",
          en: "Streaming large files line-by-line (constant memory)",
        },
        paragraphs: {
          ar: [
            "استدعاء `fh.read()` أو `fh.readlines()` يحمّل الملف بالكامل داخل الذاكرة العشوائية دفعةً واحدة، مما قد يُعطّل البرنامج عند معالجة سجلات (`logs`) أو ملفات بيانات بحجم عدة غيغابايت. في المقابل، كائن الملف النصي في Python هو **مكرِّر كسول (`lazy iterator`)** يقرأ سطرًا واحدًا في كل مرّة.",
            "باستخدام `for line in fh:` يبقى استهلاك الذاكرة شبه ثابت $O(1)$ بغضّ النظر عن حجم الملف. أما للملفات الثنائية الضخمة (مثل الصور أو الأرشيفات) فيُفضَّل قراءتها على دفعات ثابتة الحجم مثل `8192` أو `65536` بايت.",
          ],
          en: [
            "Calling `fh.read()` or `fh.readlines()` loads the entire file into RAM at once, which can exhaust memory on multi-gigabyte logs or datasets. By contrast, a Python file object is a **lazy iterator** that yields one line at a time.",
            "Iterating with `for line in fh:` keeps memory usage roughly constant regardless of total file size. For large binary files such as images or archives, read fixed-size chunks (for example `8192` or `65536` bytes) in a loop.",
          ],
        },
        code: {
          language: "Python",
          snippet: "from pathlib import Path\n\n\ndef count_errors(log_path: Path) -> int:\n    \"\"\"Count lines containing 'ERROR' without loading the full file into RAM.\"\"\"\n    errors = 0\n    with log_path.open(\"r\", encoding=\"utf-8\") as fh:\n        for line in fh:\n            if \"ERROR\" in line:\n                errors += 1\n    return errors\nPath(\"app.log\").write_text(\"INFO ok\\nERROR boom\\nERROR again\\nINFO done\\nERROR last\\n\", encoding=\"utf-8\")\nprint(count_errors(Path(\"app.log\")))",
          expectedOutput: "3",
          explanation: {
            ar: "كل دورة في الحلقة تعالج سطرًا واحدًا ثم تتيح لجامع القمامة التخلّص منه قبل قراءة السطر التالي.",
            en: "Each loop iteration inspects a single line and discards it before fetching the next, making it safe for very large log files.",
          },
        },
      },
      {
        title: {
          ar: "البيانات المهيكلة بـ`json`: `load`/`dump` ومعالجة الأخطاء",
          en: "Structured data with `json`: `load`/`dump` and error handling",
        },
        paragraphs: {
          ar: [
            "تُعدّ صيغة JSON المعيار الأكثر شيوعًا لتبادل البيانات وملفات الإعدادات. توفّر وحدة `json` القياسية أربعة دوال رئيسية: `load()` و`dump()` للتعامل مع **الملفات (streams)**، و`loads()` و`dumps()` للتعامل مع **السلاسل النصية (`strings`)**. لاحظ حرف `s` في نهاية الاسمين الأخيرين (وهو يرمز إلى `string`).",
            'عند حفظ نصوص عربية أو غير لاتينية، مرّر `ensure_ascii=False` مع `encoding="utf-8"` حتى تُكتَب الحروف بشكل مقروء بدلًا من تسلسلات `\\u0645`. كما يُستحسَن استخدام `indent=2` لملفات الإعدادات المقروءة بشريًا، والتقاط الاستثناء `json.JSONDecodeError` عند قراءة مدخلات قد تكون تالفة أو غير مكتملة.',
          ],
          en: [
            "JSON is the standard format for configuration files and API payloads. Python's `json` module exposes four primary functions: `load()` and `dump()` for **file objects**, and `loads()` and `dumps()` for **strings** (remember the trailing `s` stands for `string`).",
            'When writing Arabic or other non-ASCII text, pass `ensure_ascii=False` alongside `encoding="utf-8"` so characters remain human-readable instead of `\\uXXXX` escapes. Use `indent=2` for readable configs, and always guard untrusted input with `except json.JSONDecodeError`.',
          ],
        },
        table: {
          title: {
            ar: "تحويل الأنواع بين Python وJSON",
            en: "Type conversion between Python and JSON",
          },
          headers: {
            ar: ["Python", "JSON"],
            en: ["Python", "JSON"],
          },
          rows: [
            {
              cellsAr: ["`dict`", "`object`"],
              cellsEn: ["`dict`", "`object`"],
            },
            {
              cellsAr: ["`list`, `tuple`", "`array`"],
              cellsEn: ["`list`, `tuple`", "`array`"],
            },
            {
              cellsAr: ["`str`", "`string`"],
              cellsEn: ["`str`", "`string`"],
            },
            {
              cellsAr: ["`int`, `float`", "`number`"],
              cellsEn: ["`int`, `float`", "`number`"],
            },
            {
              cellsAr: ["`True` / `False`", "`true` / `false`"],
              cellsEn: ["`True` / `False`", "`true` / `false`"],
            },
            {
              cellsAr: ["`None`", "`null`"],
              cellsEn: ["`None`", "`null`"],
            },
          ],
        },
        code: {
          language: "Python",
          snippet: `import json
from pathlib import Path
import tempfile

profile = {"name": "سارة", "level": 2, "active": True}

with tempfile.TemporaryDirectory() as tmp:
    cfg = Path(tmp) / "profile.json"
    with cfg.open("w", encoding="utf-8") as fh:
        json.dump(profile, fh, ensure_ascii=False, indent=2)

    with cfg.open("r", encoding="utf-8") as fh:
        loaded = json.load(fh)
    print("Loaded:", loaded)

try:
    json.loads("{invalid json}")
except json.JSONDecodeError as err:
    print(f"Parse error at line {err.lineno}, col {err.colno}")`,
          explanation: {
            ar: "يُحفظ الاسم العربي مقروءًا داخل الملف بفضل `ensure_ascii=False`، وتلتقط الكتلة الثانية أي صيغة JSON غير صالحة عبر `JSONDecodeError`.",
            en: "`ensure_ascii=False` keeps Arabic characters readable in the file, and `json.JSONDecodeError` exposes the exact line and column of malformed input.",
          },
          expectedOutput: `Loaded: {'name': 'سارة', 'level': 2, 'active': True}
Parse error at line 1, col 2`,
        },
      },
      {
        title: {
          ar: 'البيانات الجدولية بـ`csv`: `DictReader`/`DictWriter` وأهمية `newline=""`',
          en: 'Tabular data with `csv`: `DictReader`/`DictWriter` and `newline=""`',
        },
        paragraphs: {
          ar: [
            'توفر وحدة `csv` أدوات موثوقة لقراءة الجداول وكتابتها مع معالجة علامات الاقتباس والفواصل داخل الحقول تلقائيًا — وهو ما تفشل فيه عمليات `.split(",")` البسيطة. يوفّر الصفّان `DictReader` و`DictWriter` وصولًا للأعمدة بالاسم (`row["score"]`) بدلًا من الفهارس الرقمية الهشّة.',
            'ينصّ التوثيق الرسمي لوحدة `csv` في Python على **ضرورة تمرير `newline=""`** عند فتح ملف CSV للقراءة أو الكتابة. السبب أن وحدة `csv` تتولّى بنفسها ترجمة نهايات الأسطر (بما فيها الأسطر الجديدة المضمَّنة داخل خلايا مقتبسة)، وإذا لم تعطّل الترجمة التلقائية بـ`newline=""` فقد تظهر أسطر فارغة إضافية على Windows أو تُفسَّر القيم المقتبسة بشكل خاطئ.',
          ],
          en: [
            'Python\'s `csv` module properly handles quoting, escaping, and delimiters inside cells—cases where naive `.split(",")` breaks. `DictReader` and `DictWriter` map each row to a dictionary keyed by column header, making code clearer and less brittle than positional indexing.',
            'The official Python `csv` documentation explicitly requires passing **`newline=""`** to `open()` for both reading and writing. Because the `csv` module performs its own universal newline handling (including embedded newlines inside quoted fields), leaving Python\'s default translation enabled can insert blank rows on Windows or mis-parse quoted records.',
          ],
        },
        code: {
          language: "Python",
          snippet: `import csv
from pathlib import Path
import tempfile

rows = [
    {"student": "Omar", "track": "Python", "score": "92"},
    {"student": "Lina", "track": "Web", "score": "95"},
]

with tempfile.TemporaryDirectory() as tmp:
    csv_path = Path(tmp) / "grades.csv"
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=["student", "track", "score"])
        writer.writeheader()
        writer.writerows(rows)

    with csv_path.open("r", encoding="utf-8", newline="") as fh:
        for record in csv.DictReader(fh):
            print(f"{record['student']} -> {record['score']}")`,
          explanation: {
            ar: 'لاحظ أن `csv.DictReader` يُعيد جميع القيم كسلاسل نصية (`str`)، لذا يجب تحويل الأرقام صراحةً (مثل `int(record["score"])`) قبل الحسابات.',
            en: 'Note that `csv.DictReader` always returns field values as strings (`str`), so convert numeric columns explicitly (e.g., `int(record["score"])`) before arithmetic.',
          },
          expectedOutput: `Omar -> 92
Lina -> 95`,
        },
      },
      {
        title: {
          ar: "الأمن في التعامل مع الملفات: الدفاع ضد اختراق المسار (`Path Traversal`)",
          en: "File security: defending against path traversal",
        },
        paragraphs: {
          ar: [
            "إذا كان تطبيقك يبني مسار ملف انطلاقًا من مدخلات المستخدم (مثل اسم ملف مرفوع أو معرّف تقرير)، فقد يُمرّر مهاجم سلسلة مثل `../../etc/passwd` للخروج من المجلد المسموح به وقراءة ملفات حسّاسة أو الكتابة فوقها. تُعرَف هذه الثغرة باسم **اختراق المسار (`path traversal`)**.",
            "الحل الآمن في Python 3.9+ هو تطبيع المسار الأساسي والمسار الهدف عبر `.resolve()` (لفكّ `..` والروابط الرمزية `symlinks`)، ثم التحقق عبر `.is_relative_to(base_dir)` — وليس بمقارنة النصوص عبر `startswith()` التي قد يُخدَع بها إذا تشابهت بادئات الأسماء مثل `/srv/data` و`/srv/data_private`.",
          ],
          en: [
            "Whenever an application builds a file path from user input (such as a download filename or report ID), an attacker can supply sequences like `../../etc/passwd` to escape the intended directory and read or overwrite sensitive files. This vulnerability is known as **path traversal**.",
            "In Python 3.9+, canonicalize both the trusted base directory and the target path with `.resolve()` (which expands `..` and resolves symlinks), then verify containment with `.is_relative_to(base_dir)`. Avoid string prefix checks like `startswith()`, which are fooled by sibling directories such as `/srv/data` and `/srv/data_private`.",
          ],
        },
        code: {
          language: "Python",
          snippet: "from pathlib import Path\n\n\ndef resolve_safe_path(base_dir: Path, user_input: str) -> Path:\n    \"\"\"Resolve user_input inside base_dir or raise ValueError.\"\"\"\n    base = base_dir.resolve()\n    target = (base / user_input).resolve()\n    if not target.is_relative_to(base):\n        raise ValueError(f\"Path escapes allowed directory: {user_input!r}\")\n    return target\nprint(resolve_safe_path(Path(\"/srv/files\"), \"docs/a.txt\"))\ntry:\n    resolve_safe_path(Path(\"/srv/files\"), \"../secret.txt\")\nexcept ValueError as e:\n    print(\"ValueError:\", e)",
          expectedOutput: "/srv/files/docs/a.txt\nValueError: Path escapes allowed directory: '../secret.txt'",
          explanation: {
            ar: "تحقّق `target.is_relative_to(base)` يعمل على مستوى أجزاء المسار الحقيقية بعد فكّ الروابط الرمزية، ويرفض أي مسار يخرج من `base`.",
            en: "`target.is_relative_to(base)` checks path-component containment after resolving `..` and symlinks, rejecting any attempt to escape `base`.",
          },
        },
        callout: {
          kind: "security",
          title: {
            ar: "لا تعتمد أبدًا على `str(target).startswith(str(base))`",
            en: "Never rely on `str(target).startswith(str(base))`",
          },
          body: {
            ar: "المسار `/app/uploads_secret/key.pem` يبدأ نصيًا بـ`/app/uploads` لكنه **خارج** المجلد المسموح! استخدم دائمًا `target.is_relative_to(base)` بعد `.resolve()` في Python 3.9+.",
            en: "The path `/app/uploads_secret/key.pem` starts with the string `/app/uploads` even though it is **outside** the allowed directory. Always use `target.is_relative_to(base)` after `.resolve()`.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: 'إغفال `encoding="utf-8"` في الملفات النصية',
          en: 'Omitting `encoding="utf-8"` on text files',
        },
        body: {
          ar: "ترك الترميز افتراضيًا يجعل الشيفرة تتصرف بشكل مختلف بين أنظمة التشغيل ويُسبّب أعطال `UnicodeDecodeError` مع النصوص العربية والرموز.",
          en: "Relying on the locale default causes inconsistent behavior across operating systems and triggers `UnicodeDecodeError` on non-ASCII text.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: 'نسيان `newline=""` مع وحدة `csv`',
          en: 'Forgetting `newline=""` with the `csv` module',
        },
        body: {
          ar: 'بدون `newline=""` قد تنتج أسطر فارغة مضاعفة عند الكتابة على Windows أو تفشل قراءة الحقول المقتبسة التي تحوي أسطرًا جديدة.',
          en: 'Without `newline=""`, writing CSVs on Windows can produce doubled blank lines and quoted multiline fields can parse incorrectly.',
        },
      },
      {
        kind: "security",
        title: {
          ar: "تمرير اسم ملف من المستخدم مباشرةً إلى `open()`",
          en: "Passing user filenames straight into `open()`",
        },
        body: {
          ar: "حتى لو أضفت مجلدًا ثابتًا مثل `BASE / filename`، فإن قيمة مثل `../../secret` أو `/etc/passwd` تتجاوز `BASE`. يجب التحقق عبر `.resolve()` و`.is_relative_to(BASE)`.",
          en: "Even `BASE / filename` can escape `BASE` if `filename` contains `..` or is an absolute path. Always validate with `.resolve()` and `.is_relative_to(BASE)`.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قارئ إعدادات JSON آمن مع قيمة افتراضية",
          en: "Exercise 1: Safe JSON config loader with fallback",
        },
        prompt: {
          ar: "اكتب دالة `load_config(path: Path) -> dict[str, object]` تقرأ ملف JSON بترميز UTF-8، وتُعيد قاموسًا فارغًا إذا كان الملف غير موجود (`FileNotFoundError`)، وترفع `ValueError` واضحة إذا كان محتوى JSON تالفًا.",
          en: "Write `load_config(path: Path) -> dict[str, object]` that reads a UTF-8 JSON file, returns `{}` if the file is missing, and raises a clear `ValueError` if JSON decoding fails.",
        },
        hint: {
          ar: "التقط `FileNotFoundError` لإعادة `{}` والتقط `json.JSONDecodeError` ثم أعد رفعه كـ`ValueError` باستخدام `from err`.",
          en: "Catch `FileNotFoundError` to return `{}` and catch `json.JSONDecodeError` to re-raise as `ValueError` with `from err`.",
        },
        solution: {
          language: "Python",
          code: `import json
from pathlib import Path


def load_config(path: Path) -> dict[str, object]:
    """Load a UTF-8 JSON object from path, returning {} if missing."""
    try:
        raw = path.read_text(encoding="utf-8")
    except FileNotFoundError:
        return {}

    try:
        data = json.loads(raw)
    except json.JSONDecodeError as err:
        raise ValueError(f"Invalid JSON in {path}") from err

    if not isinstance(data, dict):
        raise ValueError(f"Expected a JSON object in {path}")
    return data`,
          explanation: {
            ar: "تفصل الدالة بين غياب الملف وتلف محتواه، وتتحقق أيضًا أن الجذر من نوع `dict` وليس قائمة أو قيمة بدائية.",
            en: "The function distinguishes a missing file from corrupt JSON and verifies the top-level value is a JSON object (`dict`).",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصفية ملف CSV بالتدفّق سطرًا بسطر",
          en: "Exercise 2: Stream-filtering a CSV file",
        },
        prompt: {
          ar: "اكتب دالة `filter_passing(src: Path, dst: Path, min_score: int) -> int` تنسخ فقط الطلاب الذين يحققون `score >= min_score` من `src` إلى `dst` دون تحميل الملف كاملًا في الذاكرة، وتُعيد عدد الصفوف المكتوبة.",
          en: "Write `filter_passing(src: Path, dst: Path, min_score: int) -> int` that streams rows from `src` and writes only rows with `score >= min_score` to `dst`, returning the count written.",
        },
        hint: {
          ar: 'افتح الملفين معًا داخل جملة `with` واحدة مع تمرير `encoding="utf-8"` و`newline=""` لكليهما.',
          en: 'Open both files in a single `with` statement using `encoding="utf-8"` and `newline=""`.',
        },
        solution: {
          language: "Python",
          code: `import csv
from pathlib import Path


def filter_passing(src: Path, dst: Path, min_score: int = 60) -> int:
    """Stream rows from src and write passing students to dst."""
    written = 0
    with (
        src.open("r", encoding="utf-8", newline="") as fin,
        dst.open("w", encoding="utf-8", newline="") as fout,
    ):
        reader = csv.DictReader(fin)
        fieldnames = reader.fieldnames or []
        writer = csv.DictWriter(fout, fieldnames=fieldnames)
        writer.writeheader()
        for row in reader:
            if int(row["score"]) >= min_score:
                writer.writerow(row)
                written += 1
    return written`,
          explanation: {
            ar: "تمرير القارئ مباشرةً إلى حلقة `for` يضمن معالجة صفّ واحد فقط في الذاكرة في كل لحظة.",
            en: "Iterating directly over `csv.DictReader` keeps memory usage constant even for very large CSV files.",
          },
        },
      },
    ],
    takeawaysAr: [
      "استخدم `pathlib.Path` بدلًا من `os.path` لتركيب المسارات وفحصها بطريقة واضحة وعابرة للأنظمة.",
      'مرّر `encoding="utf-8"` صراحةً في كل عملية قراءة أو كتابة نصية.',
      "مرّر `for line in fh:` لبثّ الملفات الكبيرة سطرًا بسطر بدلًا من `read()` أو `readlines()`.",
      'استخدم `ensure_ascii=False` مع `json.dump` للنصوص العربية، و`newline=""` مع `csv` دائمًا.',
      "تحقّق من مسارات المستخدم عبر `.resolve()` ثم `.is_relative_to(base_dir)` لمنع ثغرة `path traversal`.",
    ],
    takeawaysEn: [
      "Prefer `pathlib.Path` over `os.path` for readable, cross-platform path manipulation.",
      'Always pass `encoding="utf-8"` explicitly on text file operations.',
      "Iterate line-by-line (`for line in fh:`) to stream large files in constant memory.",
      'Use `ensure_ascii=False` for readable non-ASCII JSON and always pass `newline=""` when opening CSV files.',
      "Defend against path traversal by checking `target.resolve().is_relative_to(base_dir.resolve())`.",
    ],
    glossary: [
      {
        term: "pathlib.Path",
        definition: {
          ar: "الفئة الكائنية الحديثة في Python لتمثيل مسارات نظام الملفات والتعامل معها عبر الأنظمة.",
          en: "Python's object-oriented class for representing and operating on filesystem paths across platforms.",
        },
      },
      {
        term: "Path traversal",
        definition: {
          ar: "ثغرة أمنية يستغل فيها المهاجم مقاطع مثل `..` للوصول إلى ملفات خارج المجلد المسموح.",
          en: "A vulnerability where attacker-controlled input such as `..` escapes the intended directory to access arbitrary files.",
        },
      },
      {
        term: "is_relative_to()",
        definition: {
          ar: "تابع في `Path` (منذ Python 3.9) يتحقق بدقة مما إذا كان المسار يقع داخل مجلد أب محدد.",
          en: "A `Path` method (Python 3.9+) that safely verifies whether a path is contained within another directory path.",
        },
      },
      {
        term: "JSONDecodeError",
        definition: {
          ar: "الاستثناء الذي ترفعه `json.load`/`json.loads` عند مصادفة نص JSON غير صالح.",
          en: "The exception raised by `json.load`/`json.loads` when parsing malformed JSON input.",
        },
      },
      {
        term: 'newline=""',
        definition: {
          ar: "معامل يُمرَّر لـ`open()` لتعطيل ترجمة نهايات الأسطر التلقائية وتركها لوحدة `csv`.",
          en: "An `open()` argument required by the `csv` module so it can manage line endings and quoted newlines itself.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Safe file handling with pathlib, UTF-8, streaming, JSON, and CSV."""

import csv
import json
import tempfile
from pathlib import Path


def resolve_safe_path(base_dir: Path, filename: str) -> Path:
    """Ensure filename stays within base_dir after resolution."""
    base = base_dir.resolve()
    target = (base / filename).resolve()
    if not target.is_relative_to(base):
        raise ValueError(f"Blocked path traversal attempt: {filename!r}")
    return target


with tempfile.TemporaryDirectory() as tmp:
    workspace = Path(tmp)

    # 1. كتابة وقراءة JSON آمنة
    meta_path = resolve_safe_path(workspace, "course.json")
    meta = {"title": "أكاديمية سند", "unit": 2, "topics": ["pathlib", "json", "csv"]}
    with meta_path.open("w", encoding="utf-8") as fh:
        json.dump(meta, fh, ensure_ascii=False, indent=2)
    with meta_path.open("r", encoding="utf-8") as fh:
        print("JSON:", json.load(fh))

    # 2. CSV DictWriter and DictReader with newline=""
    csv_path = resolve_safe_path(workspace, "scores.csv")
    with csv_path.open("w", encoding="utf-8", newline="") as fh:
        writer = csv.DictWriter(fh, fieldnames=["name", "score"])
        writer.writeheader()
        writer.writerow({"name": "Sara", "score": "94"})
        writer.writerow({"name": "Omar", "score": "88"})

    with csv_path.open("r", encoding="utf-8", newline="") as fh:
        for row in csv.DictReader(fh):
            print(f"CSV row: {row['name']} = {int(row['score'])}")

    # 3. تدفق سطر بسطر
    with meta_path.open("r", encoding="utf-8") as fh:
        line_count = sum(1 for _ in fh)
    print("Streamed JSON lines:", line_count)`,
    quiz: [
      {
        questionAr:
          'لماذا يوصي التوثيق الرسمي لوحدة `csv` بتمرير `newline=""` إلى الدالة `open()`؟',
        questionEn:
          'Why does Python\'s official `csv` documentation require passing `newline=""` to `open()`?',
        optionsAr: [
          "لضغط الملف وحذف جميع فواصل الأسطر.",
          "لتحويل الملف تلقائيًا إلى صيغة JSON.",
          "للسماح لوحدة `csv` بمعالجة نهايات الأسطر والأسطر الجديدة داخل الحقول المقتبسة بشكل صحيح دون أسطر فارغة زائدة.",
          "لإجبار Python على استخدام ترميز ASCII فقط.",
        ],
        optionsEn: [
          "To compress the file by stripping all line breaks.",
          "To automatically convert the file to JSON.",
          "To let the `csv` module handle line endings and embedded newlines inside quoted fields without inserting blank lines.",
          "To force Python to use ASCII encoding.",
        ],
        answer: 2,
        explanationAr:
          'وحدة `csv` تتعامل بنفسها مع نهايات الأسطر؛ تعطيل الترجمة التلقائية بـ`newline=""` يمنع تلف الحقول المقتبسة والأسطر الفارغة المضاعفة على Windows. أما ضغط الملف فلا يحدث؛ newline="" يخص نهايات الأسطر فقط.',
        explanationEn:
          'The `csv` module performs its own newline handling; `newline=""` prevents doubled blank lines on Windows and broken quoted multiline fields. No compression happens; newline="" concerns line endings only.',
      },
      {
        questionAr:
          "ما الطريقة الأكثر أمانًا في Python 3.9+ لمنع ثغرة `path traversal` عند دمج اسم ملف من المستخدم مع مجلد `base_dir`؟",
        questionEn:
          "What is the safest way in Python 3.9+ to prevent path traversal when joining user input with `base_dir`?",
        optionsAr: [
          "تطبيق `.resolve()` على `base_dir` و`(base_dir / user_input)` ثم التحقق عبر `target.is_relative_to(base)`.",
          "فحص `str(target).startswith(str(base))` فقط.",
          "حذف أول حرف `/` من مدخلات المستخدم.",
          "استخدام `os.path.join` بدلًا من المعامل `/`.",
        ],
        optionsEn: [
          "Call `.resolve()` on both `base_dir` and `target`, then verify `target.is_relative_to(base)`.",
          "Check `str(target).startswith(str(base))` only.",
          "Strip leading `/` characters from user input.",
          "Use `os.path.join` instead of the `/` operator.",
        ],
        answer: 0,
        explanationAr:
          "`.resolve()` يفكّ `..` والروابط الرمزية، بينما يتحقق `is_relative_to()` من الاحتواء على مستوى مكونات المسار الحقيقية وليس مجرد بادئة نصية.",
        explanationEn:
          "`.resolve()` canonicalizes `..` and symlinks, while `is_relative_to()` checks true path-component containment rather than a fragile string prefix.",
      },
      {
        questionAr: "ما الفرق بين `json.dump()` و`json.dumps()`؟",
        questionEn:
          "What is the difference between `json.dump()` and `json.dumps()`?",
        optionsAr: [
          "`json.dump()` تُستخدَم مع الأعداد فقط.",
          "`json.dumps()` تحفظ البيانات مضغوطةً بصيغة ثنائية.",
          "لا يوجد فرق؛ الاسمان مترادفان.",
          "`json.dump()` تكتب مباشرةً إلى كائن ملف (stream)، بينما `json.dumps()` تُعيد سلسلة نصية (`str`).",
        ],
        optionsEn: [
          "`json.dump()` only supports numeric data.",
          "`json.dumps()` writes compressed binary output.",
          "There is no difference; they are aliases.",
          "`json.dump()` writes to a file-like stream, while `json.dumps()` returns a `str`.",
        ],
        answer: 3,
        explanationAr:
          "حرف `s` في `dumps` و`loads` يشير إلى `string`، بينما النسختان بدون `s` تتعاملان مع كائنات الملفات.",
        explanationEn:
          "The trailing `s` in `dumps`/`loads` stands for `string`; `dump`/`load` operate on file-like objects.",
      },
      {
        questionAr:
          "أي أسلوب يقرأ ملف سجل نصي حجمه 10 GB دون استهلاك الذاكرة العشوائية بالكامل؟",
        questionEn:
          "Which approach reads a 10 GB text log file without loading it all into RAM?",
        optionsAr: [
          "`lines = fh.readlines()` ثم المرور على `lines`.",
          "التكرار المباشر على كائن الملف: `for line in fh:`.",
          "`content = fh.read()` ثم `content.splitlines()`.",
          '`Path(p).read_text(encoding="utf-8")`.',
        ],
        optionsEn: [
          "`lines = fh.readlines()` followed by looping over `lines`.",
          "Iterating directly over the file object: `for line in fh:`.",
          "`content = fh.read()` followed by `content.splitlines()`.",
          '`Path(p).read_text(encoding="utf-8")`.',
        ],
        answer: 1,
        explanationAr:
          "التكرار المباشر `for line in fh:` يقرأ سطرًا واحدًا فقط في كل دورة بذاكرة شبه ثابتة، بينما بقية الخيارات تحمّل الملف كاملًا في الذاكرة.",
        explanationEn:
          "Iterating with `for line in fh:` streams one line at a time in constant memory, whereas all other options load the entire file into RAM.",
      },
    ],
  },
  {
    slug: "python-exceptions-context-managers",
    titleAr:
      "الاستثناءات ومديرو السياق في Python: `try/except/else/finally`، الربط، و`with`",
    titleEn:
      "Exceptions and context managers in Python: `try/except/else/finally`, chaining, and `with`",
    summaryAr:
      "إدارة الأخطاء باحترافية في Python 3.12+: تدفّق `try/except/else/finally`، التسلسل الهرمي بين `BaseException` و`Exception`، سبب خطورة `except:` الفارغة، ربط الاستثناءات عبر `raise ... from err`، تصميم استثناءات مخصّصة نظيفة، وبناء مديري السياق باستخدام `with` و`__enter__`/`__exit__` و`@contextlib.contextmanager`.",
    summaryEn:
      "Robust error handling in Python 3.12+: `try/except/else/finally` control flow, the `BaseException` vs. `Exception` hierarchy, why bare `except:` is dangerous, exception chaining with `raise ... from err`, custom domain exceptions, and context managers via `with`, `__enter__`/`__exit__`, and `@contextlib.contextmanager`.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/errors.html",
    prerequisitesAr: [
      "أساسيات الفئات والتوابع في Python أو فهم مبسّط للوراثة والتوابع الخاصة (`dunder methods`).",
      "استخدام جملة `with open(...)` عند التعامل مع الملفات.",
    ],
    prerequisitesEn: [
      "Familiarity with Python functions, generators (`yield`), and basic class syntax.",
      "Prior experience using `with open(...)` for file I/O.",
    ],
    objectivesAr: [
      "كتابة كتل `try/except/else/finally` نظيفة تضع الحد الأدنى من الشيفرة داخل `try` وتضمن التنظيف في `finally`.",
      "التمييز بين `BaseException` و`Exception` وتفسير سبب خطورة استخدام `except:` الفارغة.",
      "ربط الاستثناءات عبر `raise ... from err` وتصميم استثناءات مخصّصة ترث من `Exception`.",
      "إنشاء مديري سياق قابلين لإعادة الاستخدام سواء بفئة (`__enter__`/`__exit__`) أو بمولّد مزخرف بـ`@contextlib.contextmanager`.",
    ],
    objectivesEn: [
      "Structure `try/except/else/finally` blocks cleanly so `try` stays minimal and `finally` guarantees cleanup.",
      "Distinguish `BaseException` from `Exception` and explain why bare `except:` clauses are dangerous.",
      "Preserve root causes with exception chaining (`raise ... from err`) and design custom subclasses of `Exception`.",
      "Build reusable context managers using both `__enter__`/`__exit__` classes and `@contextlib.contextmanager`.",
    ],
    explanationAr: [
      "الاستثناء إشارة فشل متوقعة لا كارثة: `try/except/else/finally` يفصل المحاولة عن المعالجة عن التنظيف، والتسلسل الهرمي يجعلك تمسك الدقيق قبل العام، و`except:` الفارغة تبتلع حتى أخطاء البرمجة وإيقاف المستخدم فتخفي السبب الحقيقي.",
      "اربط السبب بـ`raise ... from err`، وصمّم استثناءات مخصصة تحمل سياقًا مفيدًا، وابنِ مديري سياق بـ`with` و`@contextmanager` لضمان تحرير الموارد. القاعدة: عالِج حيث تملك قرارًا، وارفع حيث لا تملك.",
    ],
    explanationEn: [
      "An exception is an expected failure signal, not a catastrophe: `try/except/else/finally` separates attempt, handling, and cleanup; the hierarchy lets you catch specific before general; and bare `except:` swallows even programming errors and user interrupts, hiding the real cause.",
      "Chain causes with `raise ... from err`, design custom exceptions carrying useful context, and build context managers with `with` and `@contextmanager` to guarantee resource release. The rule: handle where you own a decision, raise where you do not.",
    ],
    sections: [
      {
        title: {
          ar: "تدفّق التحكم في `try / except / else / finally`",
          en: "Control flow in `try / except / else / finally`",
        },
        paragraphs: {
          ar: [
            "يوفّر بيان `try` أربع كتل متكاملة للتحكم الدقيق في الأخطاء. نضع داخل `try` **أقل عدد ممكن من الأسطر** التي قد ترفع الاستثناء المتوقع، ثم نلتقط الأنواع المحدّدة داخل `except`. وجود كتلة `else` يسمح بوضع الشيفرة التي يجب تنفيذها **فقط إذا نجح `try` دون أي استثناء** — وبذلك نتفادى التقاط استثناءات غير مقصودة لو وُضعت تلك الشيفرة داخل `try`.",
            "أما كتلة `finally` فتُنفَّذ **دائمًا** قبل الخروج من بيان `try`، سواء نجحت العملية، أو التُقط استثناء، أو أُعيدت قيمة بـ`return`، أو خرج استثناء لم يُلتقَط. لذلك فهي المكان المثالي لأعمال التنظيف وتفريغ الموارد إن لم يتوفر مدير سياق جاهز.",
          ],
          en: [
            "Python's `try` statement provides four clauses for precise error control. Keep the `try` block as **small as possible**—wrapping only the operation expected to fail—and match specific exception types in `except`. The `else` clause runs **only when `try` completes without raising**, preventing your `except` handler from accidentally swallowing bugs in follow-up logic.",
            "The `finally` clause **always runs** as control leaves the `try` statement—whether execution succeeded, an exception was caught, a `return` executed, or an unhandled exception propagated—making it the reliable place for cleanup when a context manager is not available.",
          ],
        },
        table: {
          title: {
            ar: "متى تُنفَّذ كل كتلة في بيان `try`؟",
            en: "When each clause of a `try` statement executes",
          },
          headers: {
            ar: ["الكتلة", "شرط التنفيذ", "الاستخدام المثالي"],
            en: ["Clause", "When it runs", "Best used for"],
          },
          rows: [
            {
              cellsAr: [
                "`try`",
                "دائمًا عند البداية",
                "العملية الوحيدة المتوقع فشلها",
              ],
              cellsEn: [
                "`try`",
                "Always entered first",
                "Minimal code expected to raise",
              ],
            },
            {
              cellsAr: [
                "`except E`",
                "عند رفع استثناء يطابق `E`",
                "التعافي المحدّد أو تسجيل الخطأ",
              ],
              cellsEn: [
                "`except E`",
                "When an exception matching `E` is raised",
                "Targeted recovery or contextual wrapping",
              ],
            },
            {
              cellsAr: [
                "`else`",
                "فقط إذا انتهى `try` بلا استثناء",
                "استكمال المعالجة بعد نجاح `try`",
              ],
              cellsEn: [
                "`else`",
                "Only if `try` raised no exception",
                "Follow-up logic that should not be caught",
              ],
            },
            {
              cellsAr: [
                "`finally`",
                "دائمًا قبل مغادرة الكتلة",
                "إغلاق الموارد وإعادة الحالة كما كانت",
              ],
              cellsEn: [
                "`finally`",
                "Always on exit (even on `return`)",
                "Guaranteed cleanup and resource release",
              ],
            },
          ],
        },
        code: {
          language: "Python",
          snippet: `def parse_ratio(raw_num: str, raw_den: str) -> float | None:
    """Parse two integers and return their ratio, or None on invalid input."""
    try:
        numerator = int(raw_num)
        denominator = int(raw_den)
        ratio = numerator / denominator
    except (ValueError, ZeroDivisionError) as err:
        print(f"Cannot compute ratio: {err}")
        return None
    else:
        print(f"Computed cleanly: {ratio:.2f}")
        return ratio
    finally:
        print("Attempt finished.")


print(parse_ratio("10", "4"))
print(parse_ratio("10", "0"))`,
          explanation: {
            ar: "لاحظ أن `finally` تُنفَّذ حتى عند وجود `return` داخل `except` أو `else`.",
            en: "Notice that `finally` executes even when `except` or `else` executes a `return` statement.",
          },
          expectedOutput: `Computed cleanly: 2.50
Attempt finished.
2.5
Cannot compute ratio: division by zero
Attempt finished.
None`,
        },
      },
      {
        title: {
          ar: "التسلسل الهرمي: `BaseException` مقابل `Exception`، ولماذا `except:` خطرة؟",
          en: "Hierarchy: `BaseException` vs. `Exception`, and why bare `except:` is dangerous",
        },
        paragraphs: {
          ar: [
            "ترث جميع الاستثناءات في Python من الجذر `BaseException`، لكن ليس كل ما يرث من `BaseException` هو خطأ في برنامجك. الاستثناءات الخاصة بالتحكم في إنهاء البرنامج مثل `KeyboardInterrupt` (عند ضغط `Ctrl+C`) و`SystemExit` (عند استدعاء `sys.exit()`) و`GeneratorExit` ترث **مباشرةً من `BaseException`** وليس من `Exception`.",
            "لهذا السبب يُعدّ استخدام **`except:` الفارغة** (أو `except BaseException:`) خطأً شائعًا وخطرًا: فهي تبتلع إشارات الإيقاف `Ctrl+C` وتُخفي أخطاء البرمجة مثل `NameError` و`TypeError`، مما يجعل البرنامج يعلق أو يفشل بصمت. التقط دائمًا **أضيق نوع استثناء ممكن**، وعند الحاجة لالتقاط أخطاء عامة استخدم `except Exception as err:` ولا تنسَ التسجيل أو إعادة الرفع.",
          ],
          en: [
            "All exceptions in Python inherit from `BaseException`, but not every `BaseException` represents an application error. System-exiting signals—`KeyboardInterrupt` (Ctrl+C), `SystemExit` (`sys.exit()`), and `GeneratorExit`—inherit **directly from `BaseException`**, deliberately outside `Exception`.",
            "A **bare `except:`** (or `except BaseException:`) catches everything, including Ctrl+C, preventing users from terminating your script and hiding bugs like `NameError` or `AttributeError`. Always catch the narrowest exception type you can handle; use `except Exception:` only at explicit top-level boundaries where you log or re-raise.",
          ],
        },
        table: {
          title: {
            ar: "موقع الاستثناءات الشائعة في التسلسل الهرمي لـPython",
            en: "Where common exceptions sit in Python's hierarchy",
          },
          headers: {
            ar: ["الفئة", "الأب المباشر", "المعنى"],
            en: ["Class", "Direct parent", "Meaning"],
          },
          rows: [
            {
              cellsAr: [
                "`KeyboardInterrupt`",
                "`BaseException`",
                "مقاطعة المستخدم بـ`Ctrl+C`",
              ],
              cellsEn: [
                "`KeyboardInterrupt`",
                "`BaseException`",
                "User pressed Ctrl+C",
              ],
            },
            {
              cellsAr: [
                "`SystemExit`",
                "`BaseException`",
                "طلب إنهاء العملية (`sys.exit()`)",
              ],
              cellsEn: [
                "`SystemExit`",
                "`BaseException`",
                "Process exit requested via `sys.exit()`",
              ],
            },
            {
              cellsAr: [
                "`ValueError`",
                "`Exception`",
                "النوع صحيح لكن القيمة غير صالحة",
              ],
              cellsEn: [
                "`ValueError`",
                "`Exception`",
                "Right type, inappropriate value",
              ],
            },
            {
              cellsAr: [
                "`TypeError`",
                "`Exception`",
                "العملية غير مدعومة لهذا النوع",
              ],
              cellsEn: [
                "`TypeError`",
                "`Exception`",
                "Operation applied to wrong type",
              ],
            },
            {
              cellsAr: [
                "`KeyError` / `IndexError`",
                "`LookupError` (`Exception`)",
                "مفتاح أو فهرس غير موجود",
              ],
              cellsEn: [
                "`KeyError` / `IndexError`",
                "`LookupError` (`Exception`)",
                "Missing mapping key or sequence index",
              ],
            },
          ],
        },
        callout: {
          kind: "warning",
          title: {
            ar: "PEP 8 تمنع `except:` الفارغة",
            en: "PEP 8 warns against bare `except:`",
          },
          body: {
            ar: "إذا احتجت في موضع حدودي لالتقاط جميع أخطاء التطبيق غير المتوقعة، اكتب `except Exception:` (مع تسجيل السبب) حتى تبقى إشارات `KeyboardInterrupt` و`SystemExit` تعمل بشكل طبيعي.",
            en: "If a top-level boundary genuinely must catch unexpected application errors, use `except Exception:` (and log it) so `KeyboardInterrupt` and `SystemExit` keep working.",
          },
        },
      },
      {
        title: {
          ar: "ربط الاستثناءات (`raise ... from err`) والاستثناءات المخصّصة",
          en: "Exception chaining (`raise ... from err`) and custom exceptions",
        },
        paragraphs: {
          ar: [
            'عندما تلتقط استثناءً تقنيًا منخفض المستوى (مثل `KeyError` أو `JSONDecodeError`) وتريد ترجمته إلى خطأ أوضح خاص بمجال تطبيقك، استخدم صيغة **ربط الاستثناءات الصريح**: `raise ConfigError("missing port") from err`. هذا يحفظ الاستثناء الأصلي في الخاصية `__cause__` وتُعرَض السلسلة كاملةً في تقرير التتبّع (`traceback`) لتسهيل التشخيص. وإذا أردت إخفاء التفاصيل الداخلية تمامًا فاكتب `from None`.',
            "لبناء **استثناءات مخصّصة**، أنشئ فئة أساسية ترث من `Exception` (مثل `class AcademyError(Exception):`) ثم اشتقّ منها أخطاء أدق مثل `InvalidScoreError`. هذا يسمح لمستخدمي مكتبتك بالتقاط الخطأ المحدّد أو التقاط الفئة الأساسية كلها دفعة واحدة.",
          ],
          en: [
            'When translating a low-level error (such as `KeyError` or `JSONDecodeError`) into a domain-specific exception, use **explicit exception chaining**: `raise ConfigError("missing port") from err`. Python stores the original exception on `__cause__` and prints both in the traceback. Use `from None` only when you intentionally want to suppress the noisy original context.',
            "To define **custom exceptions**, create a base class inheriting from `Exception` (never `BaseException`), then derive specific errors from it. Callers can then catch either a granular error or your package's entire exception family cleanly.",
          ],
        },
        code: {
          language: "Python",
          snippet: `class AcademyError(Exception):
    """Base exception for Sanad Academy domain errors."""


class InvalidGradeError(AcademyError):
    """Raised when a grade value cannot be parsed or is out of range."""


def parse_grade(raw: str) -> int:
    try:
        value = int(raw)
    except ValueError as err:
        raise InvalidGradeError(f"Grade must be an integer, got {raw!r}") from err

    if not 0 <= value <= 100:
        raise InvalidGradeError(f"Grade out of range (0..100): {value}")
    return value


try:
    parse_grade("ninety")
except InvalidGradeError as err:
    print("Caught:", err)
    print("Original cause:", type(err.__cause__).__name__)`,
          explanation: {
            ar: "تحتفظ `err.__cause__` بالاستثناء الأصلي `ValueError`، فلا يضيع سياق الخطأ الحقيقي عند تحويله إلى `InvalidGradeError`.",
            en: "`err.__cause__` preserves the original `ValueError`, ensuring root-cause debugging context is never lost when translating exceptions.",
          },
          expectedOutput: `Caught: Grade must be an integer, got 'ninety'
Original cause: ValueError`,
        },
      },
      {
        title: {
          ar: "مديرو السياق: `with` و`__enter__`/`__exit__` و`@contextlib.contextmanager`",
          en: "Context managers: `with`, `__enter__`/`__exit__`, and `@contextlib.contextmanager`",
        },
        paragraphs: {
          ar: [
            "يُنفّذ بيان `with` بروتوكول **مدير السياق (`context manager`)** لضمان اكتساب المورد وتحريره بأمان حتى عند حدوث استثناء. يتكوّن البروتوكول من تابعين خاصّين: `__enter__(self)` يُستدعى عند الدخول وتُربَط قيمته المرجعة بالمتغيّر بعد `as`، و`__exit__(self, exc_type, exc_val, exc_tb)` يُستدعى دائمًا عند الخروج.",
            "إذا أعاد `__exit__` قيمة `True` فإنه **يكتم الاستثناء** (`suppress`)، أما إعادته `False` أو `None` (وهو السلوك الطبيعي) فتسمح للاستثناء بالانتشار. وللحالات البسيطة تقدّم وحدة `contextlib` المزخرف `@contextmanager` الذي يحوّل دالة مولّد (`generator`) تستخدم `yield` واحدًا مع `try...finally` إلى مدير سياق كامل وأنيق.",
          ],
          en: [
            "The `with` statement implements the **context manager protocol** to guarantee deterministic setup and teardown even when exceptions occur. A class-based context manager defines `__enter__(self)` (whose return value binds to the `as` target) and `__exit__(self, exc_type, exc_val, exc_tb)` (always called on exit).",
            "Returning a truthy value (`True`) from `__exit__` **suppresses** the exception; returning `False` or `None` lets it propagate normally. For lightweight use cases, `@contextlib.contextmanager` turns a generator function with a single `yield` (and a `try...finally` block) into a full context manager.",
          ],
        },
        code: {
          language: "Python",
          snippet: `from collections.abc import Iterator
from contextlib import contextmanager


class StepLogger:
    def __init__(self, label: str) -> None:
        self.label = label

    def __enter__(self) -> "StepLogger":
        print(f"[ENTER] {self.label}")
        return self

    def __exit__(self, exc_type: object, exc_val: object, exc_tb: object) -> bool:
        status = "ERROR" if exc_type is not None else "OK"
        print(f"[EXIT]  {self.label} ({status})")
        return False  # لا تكبت استثناءات


@contextmanager
def managed_step(label: str) -> Iterator[None]:
    print(f"[START] {label}")
    try:
        yield
    finally:
        print(f"[END]   {label}")


with StepLogger("class-based"):
    print("  working...")

with managed_step("decorator-based"):
    print("  working...")`,
          explanation: {
            ar: "كلا الأسلوبين يضمن طباعة رسالة الخروج حتى لو حدث استثناء داخل جسم كتلة `with`. في `@contextmanager`، وضع التنظيف داخل `finally` أمر حاسم.",
            en: "Both forms guarantee cleanup runs even if the `with` body raises. In `@contextmanager`, wrapping `yield` in `try...finally` is essential for exception safety.",
          },
          expectedOutput: `[ENTER] class-based
  working...
[EXIT]  class-based (OK)
[START] decorator-based
  working...
[END]   decorator-based`,
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "استخدام `except:` الفارغة أو كتم الاستثناءات بـ`pass`",
          en: "Using bare `except:` or swallowing errors with `pass`",
        },
        body: {
          ar: "ابتلاع الأخطاء بصمت يخفي الأعطال الحقيقية ويجعل التصحيح مستحيلًا، بينما `except:` الفارغة تمنع حتى إيقاف البرنامج عبر `Ctrl+C`.",
          en: "Silently swallowing exceptions hides real bugs and makes debugging miserable, while bare `except:` even intercepts Ctrl+C (`KeyboardInterrupt`).",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "وضع شيفرة زائدة داخل `try` بدلًا من `else`",
          en: "Putting too much code inside `try` instead of `else`",
        },
        body: {
          ar: "إذا وضعت معالجة ما بعد العملية داخل `try`، فقد يلتقط `except` خطأً برمجيًا لا علاقة له بالعملية الأصلية.",
          en: "Putting post-processing logic inside `try` risks catching unrelated exceptions raised by your own follow-up code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان `try...finally` داخل `@contextmanager`",
          en: "Forgetting `try...finally` inside `@contextmanager`",
        },
        body: {
          ar: "إذا رفع جسم كتلة `with` استثناءً ولم يكن `yield` محاطًا بـ`try...finally`، فلن تُنفَّذ شيفرة التنظيف بعد `yield` أبدًا.",
          en: "If the `with` block raises and `yield` is not wrapped in `try...finally`, the cleanup code after `yield` will never execute.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: مدير سياق يقيس زمن تنفيذ كتلة برمجية",
          en: "Exercise 1: Timing context manager with `@contextmanager`",
        },
        prompt: {
          ar: "اكتب مدير سياق باسم `measure_time(label: str)` باستخدام `@contextlib.contextmanager` و`time.perf_counter()` يطبع المدة المستغرقة بالملّي ثانية عند الخروج حتى لو رُفع استثناء داخل الكتلة.",
          en: "Write a `measure_time(label: str)` context manager using `@contextlib.contextmanager` and `time.perf_counter()` that prints elapsed milliseconds on exit even if the block raises.",
        },
        hint: {
          ar: "احفظ `start = time.perf_counter()` قبل `try: yield`، ثم احسب الفرق واطبعه داخل `finally:`.",
          en: "Record `start = time.perf_counter()` before `try: yield`, then compute and print the elapsed time in `finally:`.",
        },
        solution: {
          language: "Python",
          code: `import time
from collections.abc import Iterator
from contextlib import contextmanager


@contextmanager
def measure_time(label: str) -> Iterator[None]:
    """Print elapsed execution time for a block in milliseconds."""
    start = time.perf_counter()
    try:
        yield
    finally:
        elapsed_ms = (time.perf_counter() - start) * 1000
        print(f"{label}: {elapsed_ms:.2f} ms")


with measure_time("sum-squares"):
    total = sum(i * i for i in range(100_000))
    print("Total:", total)`,
          explanation: {
            ar: "`time.perf_counter()` هي الساعة الرتيبة الأعلى دقةً لقياس المدد القصيرة، وكتلة `finally` تضمن طباعة الوقت في جميع الحالات.",
            en: "`time.perf_counter()` is the highest-resolution monotonic clock for benchmarking, and `finally` ensures reporting even on error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: استخراج قيمة عددية من قاموس مع ربط الاستثناءات",
          en: "Exercise 2: Extracting a typed field with exception chaining",
        },
        prompt: {
          ar: 'اكتب استثناءً مخصّصًا `ConfigFieldError(Exception)` ودالة `get_port(cfg: dict[str, object]) -> int` تحوّل `cfg["port"]` إلى عدد صحيح، وترفع `ConfigFieldError` مربوطًا بالسبب الأصلي (`from err`) إذا كان المفتاح مفقودًا أو القيمة غير صالحة.',
          en: 'Define `ConfigFieldError(Exception)` and write `get_port(cfg: dict[str, object]) -> int` that converts `cfg["port"]` to `int`, raising `ConfigFieldError` chained with `from err` if missing or invalid.',
        },
        hint: {
          ar: "التقط `(KeyError, TypeError, ValueError) as err` وارفع `ConfigFieldError(...) from err`.",
          en: "Catch `(KeyError, TypeError, ValueError) as err` and raise `ConfigFieldError(...) from err`.",
        },
        solution: {
          language: "Python",
          code: `class ConfigFieldError(Exception):
    """Raised when a required configuration field is missing or invalid."""


def get_port(cfg: dict[str, object]) -> int:
    try:
        raw = cfg["port"]
        port = int(str(raw))
    except (KeyError, TypeError, ValueError) as err:
        raise ConfigFieldError("Invalid or missing 'port' setting") from err

    if not 1 <= port <= 65535:
        raise ConfigFieldError(f"Port out of range: {port}")
    return port`,
          explanation: {
            ar: "جمع الأخطاء المتوقعة وربطها بـ`from err` يمنح المستدعي واجهة أخطاء واضحة دون فقدان سبب العطل الأصلي.",
            en: "Translating expected failures into `ConfigFieldError` with `from err` keeps the API clean while preserving the original traceback.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أبقِ كتلة `try` أصغر ما يمكن، وانقل شيفرة المتابعة التي لا يفترض التقاطها إلى `else`.",
      "استثناءات الإيقاف `KeyboardInterrupt` و`SystemExit` ترث من `BaseException` وليس من `Exception`.",
      "تجنّب `except:` الفارغة دائمًا، والتقط أضيق استثناء يمكنك التعامل معه.",
      "استخدم `raise CustomError(...) from err` لحفظ السبب الأصلي في `__cause__`.",
      "اعتمد مديري السياق (`with`، أو `__enter__`/`__exit__`، أو `@contextlib.contextmanager` مع `try...finally`) لضمان تحرير الموارد.",
    ],
    takeawaysEn: [
      "Keep `try` minimal and place non-guarded follow-up code inside `else`.",
      "`KeyboardInterrupt` and `SystemExit` inherit from `BaseException`, not `Exception`.",
      "Never write bare `except:`; always catch the narrowest exception type you can handle.",
      "Use `raise CustomError(...) from err` to preserve the original cause on `__cause__`.",
      "Use context managers (`with`, `__enter__`/`__exit__`, or `@contextlib.contextmanager` with `try...finally`) for reliable resource cleanup.",
    ],
    glossary: [
      {
        term: "BaseException",
        definition: {
          ar: "الجذر الأعلى لجميع الاستثناءات في Python، بما فيها `KeyboardInterrupt` و`SystemExit`.",
          en: "The root base class for all Python exceptions, including `KeyboardInterrupt` and `SystemExit`.",
        },
      },
      {
        term: "Exception chaining",
        definition: {
          ar: "ربط استثناء جديد بالاستثناء الأصلي عبر `raise NewError from err` لحفظ سلسلة السبب.",
          en: "Attaching an original exception to a new one via `raise NewError from err` so `__cause__` is preserved.",
        },
      },
      {
        term: "else clause",
        definition: {
          ar: "كتلة في بيان `try` لا تُنفَّذ إلا إذا اكتملت كتلة `try` دون رفع أي استثناء.",
          en: "The `try`-statement block that runs only when the `try` body completes without raising.",
        },
      },
      {
        term: "Context manager",
        definition: {
          ar: "كائن يطبّق `__enter__` و`__exit__` ويعمل مع بيان `with` لإدارة الموارد بأمان.",
          en: "An object implementing `__enter__` and `__exit__` used with `with` for deterministic setup and teardown.",
        },
      },
      {
        term: "Suppress exception",
        definition: {
          ar: "إعادة `True` من التابع `__exit__` لمنع انتشار الاستثناء الذي حدث داخل كتلة `with`.",
          en: "Returning `True` from `__exit__` to stop an exception raised inside the `with` block from propagating.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: `"""Exceptions, chaining, custom errors, and context managers in Python 3.12+."""

from collections.abc import Iterator
from contextlib import contextmanager


class AcademyError(Exception):
    """Base error class for domain-specific exceptions."""


class ValidationError(AcademyError):
    """Raised when user input fails validation."""


@contextmanager
def transaction(name: str) -> Iterator[None]:
    """Simulate a safe resource transaction with guaranteed teardown."""
    print(f"[OPEN]   {name}")
    try:
        yield
    except AcademyError as err:
        print(f"[ABORT]  {name}: {err}")
        raise
    else:
        print(f"[COMMIT] {name}")
    finally:
        print(f"[CLOSE]  {name}")


def parse_age(raw: str) -> int:
    try:
        age = int(raw)
    except ValueError as err:
        raise ValidationError(f"Expected integer age, got {raw!r}") from err
    if age < 0:
        raise ValidationError("Age cannot be negative")
    return age


with transaction("valid-user"):
    print("Parsed age:", parse_age("21"))

try:
    with transaction("invalid-user"):
        parse_age("abc")
except ValidationError as err:
    print("Handled:", err)
    print("Chained from:", type(err.__cause__).__name__)`,
    quiz: [
      {
        questionAr:
          "متى تُنفَّذ كتلة `else` داخل بيان `try / except / else / finally`؟",
        questionEn:
          "When does the `else` block run in a `try / except / else / finally` statement?",
        optionsAr: [
          "فقط عندما يرفع `try` استثناءً.",
          "فقط عندما ينتهي `try` دون رفع أي استثناء.",
          "دائمًا بعد `finally`.",
          "فقط عندما تفشل كتلة `except` في مطابقة الاستثناء.",
        ],
        optionsEn: [
          "Only when `try` raises an exception.",
          "Only when `try` completes without raising an exception.",
          "Always after `finally`.",
          "Only when `except` fails to match the exception.",
        ],
        answer: 1,
        explanationAr:
          "كتلة `else` مخصّصة للشيفرة التي يجب أن تعمل فقط عند نجاح `try` دون أخطاء، وذلك لمنع التقاط استثناءات عرضية منها.",
        explanationEn:
          "`else` runs only if the `try` body succeeds with no exception, keeping unrelated errors out of the `except` handler.",
      },
      {
        questionAr: "لماذا تُعدّ كتابة `except:` الفارغة ممارسةً خطيرة في Python؟",
        questionEn:
          "Why is writing a bare `except:` clause considered dangerous in Python?",
        optionsAr: [
          "لأنها ترفع `SyntaxError` في Python 3.12+.",
          "لأنها تمنع تنفيذ كتلة `finally`.",
          "لأنها تُبطئ سرعة الحلقات التكرارية بمقدار النصف.",
          "لأنها تلتقط `BaseException` كاملةً بما فيها `KeyboardInterrupt` و`SystemExit`، مما يمنع إيقاف البرنامج ويُخفي الأخطاء البرمجية.",
        ],
        optionsEn: [
          "It raises a `SyntaxError` in Python 3.12+.",
          "It prevents the `finally` block from running.",
          "It cuts loop performance in half.",
          "It catches all `BaseException` subclasses including `KeyboardInterrupt` and `SystemExit`, blocking Ctrl+C and hiding bugs.",
        ],
        answer: 3,
        explanationAr:
          "إشارات النظام مثل `KeyboardInterrupt` و`SystemExit` ترث مباشرةً من `BaseException` وليس من `Exception`، لذلك تبتلعها `except:` الفارغة.",
        explanationEn:
          "System signals such as `KeyboardInterrupt` and `SystemExit` inherit directly from `BaseException`, so bare `except:` swallows them.",
      },
      {
        questionAr:
          'ماذا تفعل الصيغة `raise ValidationError("bad input") from err`؟',
        questionEn:
          'What does `raise ValidationError("bad input") from err` do?',
        optionsAr: [
          "ترفع `ValidationError` مع ربط `err` كسبب أصلي في الخاصية `__cause__`.",
          "تمسح تتبّع الأخطاء وتخفي `err` تمامًا.",
          "تعيد تنفيذ كتلة `try` تلقائيًا.",
          "تحوّل `err` إلى تحذير غير قاتل.",
        ],
        optionsEn: [
          "Raises `ValidationError` while attaching `err` as the explicit root cause on `__cause__`.",
          "Erases the traceback and hides `err` completely.",
          "Retries the `try` block automatically.",
          "Downgrades `err` into a non-fatal warning.",
        ],
        answer: 0,
        explanationAr:
          "ربط الاستثناءات عبر `from err` يحفظ السبب الأصلي في `__cause__` ويُظهره في التتبّع الكامل لتسهيل التصحيح.",
        explanationEn:
          "Explicit chaining with `from err` records the original exception on `__cause__` so debugging context is preserved.",
      },
      {
        questionAr:
          "ماذا يحدث إذا أعاد التابع `__exit__` في مدير سياق القيمة `True`؟",
        questionEn:
          "What happens when a context manager's `__exit__` method returns `True`?",
        optionsAr: [
          "يُعاد تنفيذ كتلة `with` من بدايتها.",
          "يُعاد رفع الاستثناء مرتين.",
          "يُكتَم الاستثناء الذي وقع داخل كتلة `with` ولا ينتشر خارجها.",
          "يُغلَق برنامج Python فورًا.",
        ],
        optionsEn: [
          "The `with` block is re-executed from the start.",
          "The exception is raised twice.",
          "Any exception raised inside the `with` block is suppressed and does not propagate.",
          "The Python interpreter exits immediately.",
        ],
        answer: 2,
        explanationAr:
          "القيمة الصادقة (`True`) من `__exit__` تخبر Python أن مدير السياق قد عالج الاستثناء ويجب عدم نشره؛ بينما `False` أو `None` تسمح بانتشاره.",
        explanationEn:
          "A truthy return value from `__exit__` tells Python to suppress the exception; returning `False` or `None` lets it propagate.",
      },
    ],
  },
];
