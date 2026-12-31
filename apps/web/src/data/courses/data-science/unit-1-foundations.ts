import type { CourseLesson } from "@/data/course-types";

export const dataScienceUnit1Lessons: CourseLesson[] = [
  {
    slug: "data-science-from-zero-tools-first-success",
    titleAr:
      "علوم البيانات (Data Science) من الصفر بلا خلفية: الأدوات وأول نجاح بمتوسط مبيعات",
    titleEn:
      "Data science from zero, no background: tools and a first success with average sales",
    summaryAr:
      "مدخل الكورس لمن لم يبرمج ولم يحلّل بيانات من قبل: ما علوم البيانات، تجهيز Python وجدول بيانات خطوة بخطوة، وأول نجاح عملي بحساب متوسط مبيعات أسبوع وتفسيره بجملة قرار.",
    summaryEn:
      "Course entry for someone who has never programmed or analysed data: what data science is, setting up Python and a spreadsheet step by step, and a first practical success computing average weekly sales and interpreting it as a decision sentence.",
    duration: "75 دقيقة",
    source: "https://docs.python.org/3/tutorial/",
    prerequisitesAr: [
      "لا خلفية سابقة إطلاقًا: لا برمجة ولا إحصاء ولا جداول بيانات. نبدأ من تثبيت الأدوات وأول نجاح.",
      "موضع الكورس: تحليل وهندسة البيانات، يمهّد لتعلم الآلة ويتكامل مع ذكاء الأعمال.",
    ],
    prerequisitesEn: [
      "No prior background at all: no programming, statistics, or spreadsheets. We start with tool setup and a first success.",
      "Placement: data analysis and engineering, preparing for machine learning and complementing business intelligence.",
    ],
    objectivesAr: [
      "تعريف علوم البيانات والفرق بينها وبين التحليل وذكاء الأعمال وتعلم الآلة.",
      "تجهيز Python ومحرر وجدول بيانات والتحقق من الإصدار.",
      "قراءة جدول صغير: صف وعمود وقيمة ونوع بيانات.",
      "حساب مجموع ومتوسط بPython وبصيغة جدول والتحقق من تطابقهما.",
      "صياغة نتيجة رقمية كجملة قرار مع حدّها.",
    ],
    objectivesEn: [
      "Define data science and distinguish it from analysis, BI, and machine learning.",
      "Set up Python, an editor, and a spreadsheet and verify versions.",
      "Read a small table: row, column, value, and data type.",
      "Compute sum and average in Python and a spreadsheet formula and check they match.",
      "State a numeric result as a decision sentence with its limit.",
    ],
    explanationAr: [
      "علوم البيانات (Data Science) تحويل أرقام وسجلات إلى قرار: نسأل سؤالًا واضحًا، نجمع بيانات، ننظّفها، نلخّصها، نبني نموذجًا إن لزم، ثم نتحقق ونعرض النتيجة. ليست سحرًا ولا برمجة فقط؛ نصف العمل فهم السؤال وجودة البيانات.",
      "أدواتنا من الصفر: Python لغة برمجة سهلة القراءة من python.org، ومحرر VS Code من code.visualstudio.com لكتابة الكود، وجدول بيانات (Spreadsheet) مثل Excel أو Google Sheets أو LibreOffice Calc لرؤية الجداول بسرعة. بديل بلا تثبيت: Google Colab في المتصفح. ثبّت Python وفعّل خيار Add to PATH في ويندوز، ثم افتح الطرفية (Terminal: نافذة كتابة الأوامر) واكتب python --version.",
      "الجدول (Table) صفوف (Rows) كل صف حالة واحدة كيوم مبيعات، وأعمدة (Columns) كل عمود صفة كالمبلغ. القيمة (Value) خلية واحدة. قبل أي حساب اسأل: ما وحدة القياس؟ وما الفترة؟ وهل توجد قيم مفقودة؟ هذه الأسئلة تحميك من متوسط صحيح حسابيًا وخاطئ معنويًا.",
      "أول نجاح اليوم صغير عمدًا: متوسط مبيعات سبعة أيام. في الجدول اكتب القيم في A1:A7 ثم الصيغة =AVERAGE(A1:A7). وفي Python المثال التالي. إذا تطابق الرقمان فقد أكملت دورة كاملة: بيانات ثم حساب ثم تحقق ثم تفسير.",
    ],
    explanationEn: [
      "Data science turns numbers and records into decisions: ask a clear question, collect data, clean it, summarise it, model if needed, then validate and present. It is not magic or only coding; half the work is the question and data quality.",
      "Our tools from zero: Python from python.org, VS Code from code.visualstudio.com to write code, and a spreadsheet such as Excel, Google Sheets, or LibreOffice Calc to see tables quickly. A no-install alternative is Google Colab. Install Python, tick Add to PATH on Windows, open the terminal, and run python --version.",
      "A table has rows (one case each, e.g. a sales day) and columns (one attribute each, e.g. amount). A value is one cell. Before computing ask: what unit, what period, any missing values? These questions prevent an average that is arithmetically right but meaningless.",
      "Today's first success is deliberately small: average sales over seven days. In a spreadsheet put values in A1:A7 and =AVERAGE(A1:A7). In Python use the example below. If both match, you completed a full cycle: data, computation, check, interpretation.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مبيعات سبعة أيام بالألف جنيه مثلًا؛ نريد المجموع والمتوسط اليومي.",
            "شرح الأسطر بالترتيب: (1) sales قائمة (List) بين قوسين مربعين تحمل سبعة أرقام، وعلامة = تعني «خزّن في». (2) sum تجمع كل عناصر القائمة وتخزّن الناتج في total. (3) len تعدّ العناصر (7)، والقسمة / تعطي المتوسط. (4) print تعرض المجموع على الشاشة. (5) round تقرّب المتوسط لرقمين عشريين ثم يُعرض.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Seven days of sales, say in thousands; we want the total and daily average.",
            "Line by line: (1) sales is a list in square brackets holding seven numbers; = means store in. (2) sum adds every element and stores it in total. (3) len counts elements (7); / divides to give the average. (4) print shows the total. (5) round rounds the average to two decimals, then it is printed.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "sales = [120, 150, 90, 200, 170, 160, 110]\ntotal = sum(sales)\naverage = total / len(sales)\nprint(total)\nprint(round(average, 2))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "1000\n142.86",
        },
      },
      {
        title: {
          ar: "من السؤال إلى القرار: دورة عمل عالم البيانات",
          en: "From question to decision: the data scientist's cycle",
        },
        paragraphs: {
          ar: [
            "الدورة المهنية: (1) سؤال قابل للقياس، (2) بيانات ومصدرها، (3) تنظيف، (4) استكشاف وتلخيص، (5) نموذج عند الحاجة، (6) تحقق على بيانات لم تُرَ، (7) عرض وقرار ومتابعة. تخطي التحقق هو أشهر سبب لنماذج تبدو ممتازة وتفشل في الواقع.",
            "مثال: «هل نزيد الإعلان؟» سؤال غامض. «هل زادت مبيعات الأيام ذات الإعلان عن غيرها في آخر 60 يومًا؟» سؤال قابل للقياس. صياغة السؤال نصف الحل.",
          ],
          en: [
            "The professional cycle: (1) measurable question, (2) data and source, (3) cleaning, (4) exploration, (5) modelling if needed, (6) validation on unseen data, (7) presentation, decision, follow-up. Skipping validation is the classic reason models look great and fail live.",
            "“Should we advertise more?” is vague. “Did advertised days outsell others in the last 60 days?” is measurable. Framing the question is half the solution.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "advertised = [200, 170, 160]\nplain = [120, 150, 90, 110]\nprint(round(sum(advertised)/len(advertised), 2))\nprint(round(sum(plain)/len(plain), 2))",
          explanation: {
            ar: "مقارنة متوسطين بسيطة قبل أي نموذج.",
            en: "Comparing two averages before any model.",
          },
          expectedOutput: "176.67\n117.5",
        },
        table: {
          title: {
            ar: "قرار: أي تخصص تحتاج؟",
            en: "Decision: which specialty do you need?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة مؤشرات يومية للإدارة",
                "ذكاء أعمال BI",
                "تقارير متكررة موثوقة",
              ],
              cellsEn: [
                "Daily KPI dashboard for management",
                "Business intelligence",
                "Repeated trusted reporting",
              ],
            },
            {
              cellsAr: [
                "فهم سبب انخفاض المبيعات",
                "تحليل بيانات",
                "استكشاف وفرضيات",
              ],
              cellsEn: [
                "Understand why sales fell",
                "Data analysis",
                "Exploration and hypotheses",
              ],
            },
            {
              cellsAr: [
                "التنبؤ بمبيعات الغد",
                "علوم بيانات ونمذجة",
                "نموذج يتحقق منه",
              ],
              cellsEn: [
                "Predict tomorrow's sales",
                "Data science and modelling",
                "A validated model",
              ],
            },
            {
              cellsAr: [
                "جدول واحد سريع لمرة واحدة",
                "جدول بيانات",
                "أسرع بلا كود",
              ],
              cellsEn: [
                "One quick one-off table",
                "Spreadsheet",
                "Fastest, no code",
              ],
            },
          ],
        },
      },
      {
        title: {
          ar: "تجهيز بيئة العمل والتحقق منها",
          en: "Setting up and verifying your workspace",
        },
        paragraphs: {
          ar: [
            "أنشئ مجلدًا اسمه sanad-data-science وافتحه في VS Code، وداخله ملف first.py. شغّله من الطرفية بـpython first.py. إن ظهر خطأ «python غير معروف» فالمشكلة في PATH لا فيك؛ أعد التثبيت مع تفعيل الخيار أو استخدم Colab مؤقتًا.",
            "ثبّت لاحقًا مكتبات البيانات بأمر pip install pandas matplotlib، والمكتبة (Library) كود جاهز نستدعيه بدل كتابته. لا تثبّت كل شيء اليوم؛ أداة واحدة تعمل خير من عشر معطلة.",
          ],
          en: [
            "Create a folder sanad-data-science, open it in VS Code, add first.py, run python first.py in the terminal. If python is not recognised, it is a PATH issue, not you; reinstall ticking the option or use Colab meanwhile.",
            "Later install data libraries with pip install pandas matplotlib; a library is ready code we import. Do not install everything today; one working tool beats ten broken ones.",
          ],
        },
        code: {
          language: "bash",
          snippet: "python --version\npip --version\npython first.py",
          explanation: {
            ar: "التحقق من الإصدار ثم تشغيل أول ملف.",
            en: "Verify versions, then run your first file.",
          },
          expectedOutput: "Python 3.12.x\npip 24.x\n1000\n142.86",
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: دفتر ملاحظات لكل درس",
            en: "Tip: a notebook per lesson",
          },
          body: {
            ar: "اكتب بيدك تعريف كل مصطلح جديد ومثالًا واحدًا؛ الكتابة اليدوية تثبّت المصطلحات أسرع من إعادة القراءة.",
            en: "Handwrite each new term and one example; handwriting fixes terminology faster than rereading.",
          },
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "متوسط بلا وحدة ولا فترة",
          en: "Average with no unit or period",
        },
        body: {
          ar: "«المتوسط 142» بلا عملة ولا فترة رقم أعمى؛ اذكر الوحدة والفترة وعدد المشاهدات دائمًا.",
          en: "“Average 142” with no currency or period is blind; always state unit, period, and count.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "الخلط بين الارتباط والسببية",
          en: "Confusing correlation with causation",
        },
        body: {
          ar: "أيام الإعلان أعلى مبيعات لا يعني أن الإعلان السبب؛ قد تكون عطلات أسبوعية. السببية تحتاج تجربة أو ضبط متغيرات.",
          en: "Advertised days selling more does not prove ads caused it; they may be weekends. Causation needs experiments or controls.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "البدء بالنموذج قبل فهم البيانات",
          en: "Modelling before understanding data",
        },
        body: {
          ar: "نموذج على بيانات ملوثة يعطي ثقة زائفة؛ نظّف واستكشف أولًا دائمًا.",
          en: "A model on dirty data gives false confidence; clean and explore first, always.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: متوسط درجات",
          en: "Exercise 1: average grades",
        },
        prompt: {
          ar: "احسب متوسط الدرجات [80, 90, 70, 100] واطبعه.",
          en: "Compute and print the average of [80, 90, 70, 100].",
        },
        requirements: {
          ar: ["استخدم sum وlen."],
          en: ["Use sum and len."],
        },
        hint: {
          ar: "نفس مثال الدرس.",
          en: "Same as the lesson example.",
        },
        solution: {
          language: "python",
          code: "grades = [80, 90, 70, 100]\nprint(sum(grades) / len(grades))",
          explanation: {
            ar: "المجموع 340 على 4 يساوي 85.0.",
            en: "340 over 4 equals 85.0.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: جملة قرار",
          en: "Exercise 2: decision sentence",
        },
        prompt: {
          ar: "اكتب جملة قرار من متوسط المبيعات 142.86 مع وحدة وفترة وحدّ واحد.",
          en: "Write a decision sentence from average sales 142.86 with unit, period, and one limit.",
        },
        requirements: {
          ar: ["وحدة وفترة وعدد أيام.", "حدّ واحد على الأقل."],
          en: ["Unit, period, day count.", "At least one limit."],
        },
        hint: {
          ar: "ابدأ بـ«في آخر 7 أيام…».",
          en: "Start with “In the last 7 days…”.",
        },
        solution: {
          language: "text",
          code: "في آخر 7 أيام بلغ متوسط المبيعات اليومي 142.86 ألف جنيه (المجموع 1000 ألف). الحد: أسبوع واحد قصير ولا يمثل المواسم.",
          explanation: {
            ar: "جملة كاملة بالوحدة والفترة والحد.",
            en: "Complete sentence with unit, period, and limit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "علوم البيانات دورة من سؤال إلى قرار ومتابعة.",
      "Python وجدول بيانات ومحرر يكفون للبداية.",
      "صف حالة وعمود صفة وقيمة خلية.",
      "كل رقم يحتاج وحدة وفترة وعدد مشاهدات.",
      "تحقق بحساب ثانٍ مستقل قبل التفسير.",
    ],
    takeawaysEn: [
      "Data science is a cycle from question to decision and follow-up.",
      "Python, a spreadsheet, and an editor suffice to start.",
      "Row is a case, column an attribute, value a cell.",
      "Every number needs unit, period, and count.",
      "Verify with a second independent computation before interpreting.",
    ],
    glossary: [
      {
        term: "Data science",
        termAr: "علوم البيانات",
        definition: {
          ar: "تحويل البيانات إلى قرارات ونماذج متحقق منها.",
          en: "Turning data into decisions and validated models.",
        },
      },
      {
        term: "Spreadsheet",
        termAr: "جدول بيانات",
        definition: {
          ar: "برنامج جداول وصيغ مثل Excel وSheets.",
          en: "Table-and-formula software such as Excel and Sheets.",
        },
      },
      {
        term: "List",
        termAr: "قائمة",
        definition: {
          ar: "مجموعة مرتبة من القيم بين قوسين مربعين.",
          en: "Ordered collection of values in square brackets.",
        },
      },
      {
        term: "Average",
        termAr: "متوسط",
        definition: {
          ar: "المجموع مقسومًا على العدد.",
          en: "Sum divided by count.",
        },
      },
      {
        term: "Terminal",
        termAr: "طرفية",
        definition: {
          ar: "نافذة كتابة الأوامر النصية.",
          en: "Window for typing text commands.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Data Science demo: first success\nsales = [120, 150, 90, 200, 170, 160, 110]\nprint(sum(sales))\nprint(round(sum(sales) / len(sales), 2))",
    quiz: [
      {
        questionAr: "مدير يطلب لوحة مؤشرات مبيعات يومية ثابتة. الأنسب؟",
        questionEn:
          "A manager wants a fixed daily sales KPI dashboard. Best fit?",
        optionsAr: [
          "ذكاء الأعمال BI",
          "نموذج تعلم عميق",
          "تجربة عشوائية",
          "قاعدة بيانات فقط",
        ],
        optionsEn: [
          "Business intelligence",
          "Deep learning model",
          "Randomised trial",
          "Database only",
        ],
        answer: 0,
        explanationAr: "التقارير المتكررة الموثوقة عمل BI الأساسي.",
        explanationEn: "Repeated trusted reporting is core BI work.",
      },
      {
        questionAr: "ظهر خطأ python غير معروف بعد التثبيت. أول فحص؟",
        questionEn: "python not recognised after install. First check?",
        optionsAr: [
          "حذف VS Code",
          "خيار Add to PATH أو استخدام Colab",
          "تغيير كلمة المرور",
          "إعادة كتابة الكود",
        ],
        optionsEn: [
          "Delete VS Code",
          "Add to PATH option or use Colab",
          "Change password",
          "Rewrite code",
        ],
        answer: 1,
        explanationAr: "المشكلة مسار النظام لا الكود.",
        explanationEn: "It is a system path issue, not code.",
      },
      {
        questionAr: "متوسط مبيعات 142.86 بلا أي معلومة أخرى. النقص الأهم؟",
        questionEn: "Average sales 142.86 with nothing else. Biggest gap?",
        optionsAr: [
          "لون الرسم",
          "اسم الملف",
          "الوحدة والفترة وعدد المشاهدات",
          "نوع الخط",
        ],
        optionsEn: [
          "Chart colour",
          "File name",
          "Unit, period, and observation count",
          "Font type",
        ],
        answer: 2,
        explanationAr: "بلا سياق لا يمكن اتخاذ قرار.",
        explanationEn: "Without context no decision is possible.",
      },
      {
        questionAr: "أيام الإعلان أعلى مبيعات. الاستنتاج السليم؟",
        questionEn: "Advertised days sell more. Sound conclusion?",
        optionsAr: [
          "الإعلان سبب مؤكد",
          "نوقف الإعلان فورًا",
          "البيانات خاطئة حتمًا",
          "ارتباط يحتاج ضبطًا أو تجربة لإثبات السبب",
        ],
        optionsEn: [
          "Ads are certainly the cause",
          "Stop ads immediately",
          "Data must be wrong",
          "Correlation needing controls or an experiment to prove cause",
        ],
        answer: 3,
        explanationAr: "قد تتداخل العطلات والمواسم.",
        explanationEn: "Weekends and seasons may confound.",
      },
    ],
  },
  {
    slug: "python-essentials-for-data",
    titleAr:
      "Python من الصفر للبيانات (Python Essentials): متغيرات وقوائم وقواميس وحلقات ودوال",
    titleEn:
      "Python from zero for data: variables, lists, dictionaries, loops, and functions",
    summaryAr:
      "أساس Python الذي تحتاجه البيانات فقط: أنواع ومتغيرات وقوائم وقواميس وشروط وحلقات ودوال، بأمثلة مبيعات صغيرة قابلة للتشغيل.",
    summaryEn:
      "Only the Python foundation data work needs: types, variables, lists, dictionaries, conditions, loops, and functions, with small runnable sales examples.",
    duration: "90 دقيقة",
    source: "https://docs.python.org/3/tutorial/introduction.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «علوم البيانات (Data Science) من الصفر بلا خلفية: الأدوات وأول نجاح بمتوسط مبيعات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 2 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data science from zero, no background: tools and a first success with average sales”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 2 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "استخدام المتغيرات والأنواع الأساسية نص وعدد ومنطقي.",
      "بناء قوائم وقواميس والوصول لعناصرها.",
      "كتابة شرط if وحلقة for على بيانات.",
      "تعريف دالة تعيد قيمة وإعادة استخدامها.",
      "قراءة رسالة خطأ وإصلاحها بهدوء.",
    ],
    objectivesEn: [
      "Use variables and basic types: text, number, boolean.",
      "Build lists and dictionaries and access their items.",
      "Write if conditions and for loops over data.",
      "Define a function returning a value and reuse it.",
      "Read an error message and fix it calmly.",
    ],
    explanationAr: [
      "المتغير (Variable) اسم يخزّن قيمة: price = 50. الأنواع: عدد صحيح int وعشري float ونص str بين علامتي تنصيص ومنطقي bool قيمته True أو False. Python تستنتج النوع من القيمة.",
      'القائمة (List) ترتيب قيم بفهرس يبدأ من صفر: sales[0] أول عنصر. القاموس (Dictionary) أزواج مفتاح وقيمة: product = {"name": "قلم", "price": 20} ونصل بـproduct["price"]. القائمة لصفوف متشابهة والقاموس لسجل واحد بصفات مسماة.',
      "الشرط if ينفّذ كتلة عند تحقق شرط، والحلقة for تكرر على كل عنصر. المسافة البادئة (Indentation) أربع مسافات تحدد الكتلة؛ خطؤها أشهر خطأ مبتدئين.",
      "الدالة (Function) كتلة مسماة تأخذ مدخلات وتعيد مخرجًا بـreturn. نعرّف متوسطًا مرة ونستخدمه على أي قائمة، فلا نكرر الكود ولا نخطئ في نسخة واحدة.",
    ],
    explanationEn: [
      "A variable is a name storing a value: price = 50. Types: int, float, str in quotes, and bool True or False. Python infers the type from the value.",
      'A list is ordered values indexed from zero: sales[0] is first. A dictionary is key-value pairs: product = {"name": "pen", "price": 20}, accessed via product["price"]. Lists suit similar rows; dictionaries suit one named record.',
      "if runs a block when a condition holds; for repeats over each item. Indentation of four spaces defines blocks; getting it wrong is the most common beginner error.",
      "A function is a named block taking inputs and returning output with return. Define average once and reuse it on any list instead of repeating code.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "ثلاثة أسعار ونريد ضعف كل سعر؛ الحلقة توفر التكرار اليدوي.",
            "شرح الأسطر بالترتيب: (1) prices قائمة بثلاثة أسعار. (2) for تعني: خذ كل عنصر بالترتيب وسمّه price مؤقتًا، والنقطتان : تعلنان بدء الكتلة. (3) السطر المزاح للداخل يُنفّذ لكل عنصر: اضرب في 2 واعرض.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Three prices; we want double each. A loop saves manual repetition.",
            "Line by line: (1) prices is a list of three prices. (2) for means take each item in turn, call it price; the colon starts the block. (3) The indented line runs per item: multiply by 2 and print.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "prices = [20, 35, 50]\nfor price in prices:\n    print(price * 2)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "40\n70\n100",
        },
      },
      {
        title: {
          ar: "قواميس وسجلات وشروط",
          en: "Dictionaries, records, and conditions",
        },
        paragraphs: {
          ar: [
            "سجل منتج قاموس، وقائمة منتجات قائمة قواميس: هكذا تبدو البيانات الحقيقية قبل pandas. الشرط يصفّي: منتجات أغلى من 30 فقط.",
            "المقارنات: أكبر > وأصغر < ويساوي == (علامتان) ولا يساوي !=. علامة = واحدة للإسناد واثنتان للمقارنة؛ الخلط بينهما خطأ كلاسيكي.",
          ],
          en: [
            "A product record is a dictionary; a product list is a list of dictionaries: that is how real data looks before pandas. A condition filters: only products pricier than 30.",
            "Comparisons: > greater, < smaller, == equal (two signs), != not equal. One = assigns, two compare; mixing them is a classic error.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'products = [{"name": "pen", "price": 20}, {"name": "bag", "price": 80}]\nfor p in products:\n    if p["price"] > 30:\n        print(p["name"], p["price"])',
          explanation: {
            ar: "تصفية سجلات بشرط.",
            en: "Filtering records with a condition.",
          },
          expectedOutput: "bag 80",
        },
      },
      {
        title: {
          ar: "دوال قابلة لإعادة الاستخدام وقراءة الأخطاء",
          en: "Reusable functions and reading errors",
        },
        paragraphs: {
          ar: [
            "def تعرّف دالة، وبين القوسين المدخلات، وreturn تعيد الناتج لمن استدعاها. بلا return تعيد الدالة None أي لا شيء.",
            "رسالة الخطأ تقرأ من الأسفل: نوع الخطأ والسطر. NameError اسم غير معرّف، وTypeError عملية على نوع خاطئ كجمع نص وعدد، وIndentationError مسافة بادئة. أصلح خطأ واحدًا ثم أعد التشغيل.",
          ],
          en: [
            "def defines a function, parentheses hold inputs, return sends the result back. Without return it returns None.",
            "Read errors bottom-up: type and line. NameError undefined name, TypeError wrong-type operation, IndentationError spacing. Fix one error, rerun.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def average(values):\n    return sum(values) / len(values)\n\nprint(average([10, 20, 30]))\nprint(average([5, 15]))",
          explanation: {
            ar: "دالة واحدة لقائمتين مختلفتين.",
            en: "One function for two different lists.",
          },
          expectedOutput: "20.0\n10.0",
        },
        table: {
          title: {
            ar: "قرار: قائمة أم قاموس؟",
            en: "Decision: list or dictionary?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["أسعار مرتبة كثيرة", "قائمة", "فهرس وترتيب"],
              cellsEn: ["Many ordered prices", "List", "Index and order"],
            },
            {
              cellsAr: ["منتج بصفات مسماة", "قاموس", "مفاتيح واضحة"],
              cellsEn: [
                "Product with named attributes",
                "Dictionary",
                "Clear keys",
              ],
            },
            {
              cellsAr: [
                "صفوف جدول كاملة",
                "قائمة قواميس ثم pandas",
                "بنية الجدول",
              ],
              cellsEn: [
                "Full table rows",
                "List of dicts, then pandas",
                "Table structure",
              ],
            },
            {
              cellsAr: ["قيم فريدة بلا تكرار", "مجموعة set", "إزالة تكرار"],
              cellsEn: ["Unique values", "Set", "Deduplication"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "الفهرس يبدأ من واحد",
          en: "Index starts at one",
        },
        body: {
          ar: "أول عنصر فهرسه 0 وآخر عنصر len-1؛ طلب sales[7] لقائمة من 7 يسبب IndexError.",
          en: "First index is 0, last is len-1; sales[7] on 7 items raises IndexError.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "= بدل ==",
          en: "= instead of ==",
        },
        body: {
          ar: "في الشرط استخدم == للمقارنة؛ = للإسناد فقط.",
          en: "Use == to compare in conditions; = only assigns.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دالة بلا return",
          en: "Function without return",
        },
        body: {
          ar: "طباعة داخل الدالة لا تعني إعادة قيمة؛ استخدم return لتخزين الناتج.",
          en: "Printing inside is not returning; use return to keep the result.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ الكبار",
          en: "Exercise 1: count big values",
        },
        prompt: {
          ar: "عدّ القيم الأكبر من 100 في [90, 120, 200, 50].",
          en: "Count values over 100 in [90, 120, 200, 50].",
        },
        requirements: {
          ar: ["حلقة وشرط وعدّاد."],
          en: ["Loop, condition, counter."],
        },
        hint: {
          ar: "ابدأ count = 0.",
          en: "Start count = 0.",
        },
        solution: {
          language: "python",
          code: "values = [90, 120, 200, 50]\ncount = 0\nfor v in values:\n    if v > 100:\n        count += 1\nprint(count)",
          explanation: {
            ar: "قيمتان فوق 100.",
            en: "Two values exceed 100.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: دالة مجموع",
          en: "Exercise 2: total function",
        },
        prompt: {
          ar: "عرّف دالة total تعيد مجموع قائمة واختبرها على [1,2,3].",
          en: "Define total returning a list sum; test on [1,2,3].",
        },
        requirements: {
          ar: ["def وreturn."],
          en: ["def and return."],
        },
        hint: {
          ar: "sum جاهزة.",
          en: "sum is built in.",
        },
        solution: {
          language: "python",
          code: "def total(values):\n    return sum(values)\n\nprint(total([1, 2, 3]))",
          explanation: {
            ar: "المجموع 6.",
            en: "The sum is 6.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متغير اسم لقيمة ونوعها يحدد العمليات.",
      "قائمة بفهرس من صفر وقاموس بمفاتيح.",
      "for تكرر وif تصفّي والمسافة تحدد الكتلة.",
      "دالة بـreturn تعيد استخدام المنطق.",
      "اقرأ الخطأ من الأسفل وأصلح واحدًا كل مرة.",
    ],
    takeawaysEn: [
      "A variable names a value; its type defines operations.",
      "Lists index from zero; dictionaries use keys.",
      "for repeats, if filters, indentation defines blocks.",
      "Functions with return reuse logic.",
      "Read errors bottom-up; fix one at a time.",
    ],
    glossary: [
      {
        term: "Variable",
        termAr: "متغير",
        definition: {
          ar: "اسم يخزّن قيمة.",
          en: "Name storing a value.",
        },
      },
      {
        term: "Dictionary",
        termAr: "قاموس",
        definition: {
          ar: "أزواج مفتاح وقيمة.",
          en: "Key-value pairs.",
        },
      },
      {
        term: "Loop",
        termAr: "حلقة",
        definition: {
          ar: "تكرار كتلة على عناصر.",
          en: "Repeating a block over items.",
        },
      },
      {
        term: "Function",
        termAr: "دالة",
        definition: {
          ar: "كتلة مسماة بمدخلات ومخرج.",
          en: "Named block with inputs and output.",
        },
      },
      {
        term: "Indentation",
        termAr: "مسافة بادئة",
        definition: {
          ar: "إزاحة تحدد كتلة الكود.",
          en: "Spacing defining a code block.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Python essentials for data\ndef average(values):\n    return sum(values) / len(values)\n\nprint(average([120, 150, 90, 200]))",
    quiz: [
      {
        questionAr: "sales[0] في قائمة مبيعات يعني؟",
        questionEn: "sales[0] in a sales list means?",
        optionsAr: ["آخر عنصر", "أول عنصر", "المجموع", "عدد العناصر"],
        optionsEn: [
          "Last element",
          "The first element",
          "The sum",
          "The count",
        ],
        answer: 1,
        explanationAr: "الفهرسة تبدأ من صفر.",
        explanationEn: "Indexing starts at zero.",
      },
      {
        questionAr: "منتج بصفات اسم وسعر ومخزون. الأنسب؟",
        questionEn: "Product with name, price, stock. Best fit?",
        optionsAr: [
          "عدد واحد",
          "نص واحد",
          "قاموس بمفاتيح مسماة",
          "قائمة فارغة",
        ],
        optionsEn: [
          "One number",
          "One string",
          "Dictionary with named keys",
          "Empty list",
        ],
        answer: 2,
        explanationAr: "الصفات المسماة مفاتيح قاموس.",
        explanationEn: "Named attributes are dictionary keys.",
      },
      {
        questionAr: "دالة تطبع الناتج لكن المتغير المستلم None. السبب؟",
        questionEn: "Function prints but receiver is None. Cause?",
        optionsAr: [
          "كثرة المدخلات",
          "اسم الدالة طويل",
          "القائمة قصيرة",
          "غياب return",
        ],
        optionsEn: [
          "Too many inputs",
          "Long function name",
          "Short list",
          "Missing return",
        ],
        answer: 3,
        explanationAr: "الطباعة عرض لا إعادة.",
        explanationEn: "Printing displays; it does not return.",
      },
      {
        questionAr: "شرط if price = 50 يخطئ لأن؟",
        questionEn: "if price = 50 errors because?",
        optionsAr: [
          "المقارنة تحتاج ==",
          "السعر كبير",
          "if لا تقبل أرقامًا",
          "النقطتان ناقصتان",
        ],
        optionsEn: [
          "Comparison needs ==",
          "Price too big",
          "if rejects numbers",
          "Missing colon",
        ],
        answer: 0,
        explanationAr: "= إسناد و== مقارنة.",
        explanationEn: "= assigns, == compares.",
      },
    ],
  },
  {
    slug: "tables-csv-pandas-dataframe",
    titleAr:
      "الجداول وCSV وpandas (DataFrame): قراءة البيانات واستكشافها أول مرة",
    titleEn:
      "Tables, CSV, and pandas DataFrame: reading and first exploring data",
    summaryAr:
      "من جدول يدوي إلى pandas: قراءة CSV، فهم DataFrame وSeries، فحص الشكل والأنواع والرأس، وتصفية وفرز وأعمدة محسوبة.",
    summaryEn:
      "From manual tables to pandas: reading CSV, understanding DataFrame and Series, checking shape, types, and head, plus filtering, sorting, and computed columns.",
    duration: "90 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/10min.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «Python من الصفر للبيانات (Python Essentials): متغيرات وقوائم وقواميس وحلقات ودوال». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 3 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Python from zero for data: variables, lists, dictionaries, loops, and functions”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 3 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "شرح CSV وDataFrame وSeries بلغة بسيطة.",
      "قراءة ملف CSV وفحص الشكل والأنواع والقيم المفقودة.",
      "اختيار أعمدة وتصفية صفوف بشرط.",
      "فرز الجدول وإضافة عمود محسوب.",
      "حفظ نتيجة نظيفة في CSV جديد.",
    ],
    objectivesEn: [
      "Explain CSV, DataFrame, and Series simply.",
      "Read a CSV and check shape, types, and missing values.",
      "Select columns and filter rows by condition.",
      "Sort the table and add a computed column.",
      "Save a clean result to a new CSV.",
    ],
    explanationAr: [
      "CSV ملف نصي قيمه مفصولة بفواصل: كل سطر صف والفواصل تفصل الأعمدة. يفتح في جداول البيانات وPython معًا، وهو صيغة تبادل البيانات الأشهر.",
      "pandas مكتبة جداول في Python. DataFrame هو الجدول كله، وSeries عمود واحد. نستدعيها بـimport pandas as pd اختصارًا متفقًا عليه عالميًا.",
      "أول فحص لأي جدول: shape عدد الصفوف والأعمدة، وhead أول صفوف، وinfo الأنواع والمفقود، وdescribe ملخص رقمي. لا تحلّل جدولًا لم تنظر إليه.",
      'التصفية بقناع منطقي (Boolean Mask): df[df["amount"] > 100] يعيد الصفوف المحققة فقط. والعمود المحسوب عملية على عمود كامل دفعة واحدة دون حلقة.',
    ],
    explanationEn: [
      "CSV is a text file with comma-separated values: each line a row, commas splitting columns. It opens in spreadsheets and Python alike and is the commonest data exchange format.",
      "pandas is Python's table library. A DataFrame is the whole table; a Series is one column. We import it as pd, the universal convention.",
      "First check of any table: shape rows and columns, head first rows, info types and missing, describe numeric summary. Never analyse a table you have not looked at.",
      'Filtering uses a boolean mask: df[df["amount"] > 100] returns matching rows only. A computed column operates on a whole column at once, no loop.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "جدول صغير من ثلاثة أيام نبنيه داخل الكود قبل قراءة ملفات.",
            'شرح الأسطر بالترتيب: (1) import تستدعي مكتبة pandas واختصارها pd. (2) DataFrame يبني جدولًا من قاموس: كل مفتاح عمود وقيمته قائمة الصفوف. (3) shape يعرض (صفوف، أعمدة) أي 3 و2. (4) df["sales"] عمود المبيعات وmean متوسطه 120.',
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A small three-day table built in code before reading files.",
            'Line by line: (1) import loads pandas as pd. (2) DataFrame builds a table from a dict: each key a column, its list the rows. (3) shape shows (rows, columns): 3 and 2. (4) df["sales"] is the sales column; mean is 120.',
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ndf = pd.DataFrame({"day": ["Sat", "Sun", "Mon"], "sales": [120, 150, 90]})\nprint(df.shape)\nprint(df["sales"].mean())',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "(3, 2)\n120.0",
        },
      },
      {
        title: {
          ar: "قراءة CSV وفحصه كالمحترف",
          en: "Reading and inspecting a CSV like a professional",
        },
        paragraphs: {
          ar: [
            'pd.read_csv يقرأ الملف، وencoding="utf-8" للنص العربي. إن ظهرت الأعمدة ملتصقة فالفاصل ليس فاصلة؛ جرّب sep=";" الشائع في ملفات Excel الأوروبية.',
            "info تخبرك أن عمود مبلغ قُرئ نصًا بسبب رمز عملة، وisna().sum() تعدّ المفقود لكل عمود. هذه الدقيقة الأولى تمنع ساعات أخطاء لاحقة.",
          ],
          en: [
            'pd.read_csv reads the file; encoding="utf-8" for Arabic text. If columns stick together the separator is not a comma; try sep=";" common in European Excel files.',
            "info reveals an amount column read as text due to a currency symbol; isna().sum() counts missing per column. This first minute prevents hours of later errors.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\nfrom io import StringIO\n\ncsv = "city,sales\\nCairo,120\\nGiza,90\\nCairo,150"\ndf = pd.read_csv(StringIO(csv))\nprint(df.shape)\nprint(df["sales"].sum())',
          explanation: {
            ar: "قراءة CSV من نص ليتشغل المثال بلا ملف.",
            en: "Reading CSV from text so the example runs without a file.",
          },
          expectedOutput: "(3, 2)\n360",
        },
      },
      {
        title: {
          ar: "تصفية وفرز وعمود محسوب وحفظ",
          en: "Filter, sort, computed column, and save",
        },
        paragraphs: {
          ar: [
            'sort_values يفرز، وascending=False تنازلي. العمود المحسوب df["tax"] = df["sales"] * 0.14 يضيف ضريبة لكل صف دفعة واحدة.',
            "to_csv يحفظ النتيجة، وindex=False يمنع عمود فهرس زائدًا. احفظ دائمًا في ملف جديد ولا تكتب فوق الخام أبدًا.",
          ],
          en: [
            'sort_values sorts; ascending=False descending. df["tax"] = df["sales"] * 0.14 adds tax to every row at once.',
            "to_csv saves; index=False prevents an extra index column. Always save to a new file, never overwrite raw data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Cairo", "Giza"], "sales": [270, 90]})\ndf["tax"] = df["sales"] * 0.14\nprint(df.sort_values("sales", ascending=False).iloc[0]["city"])\nprint(round(df["tax"].sum(), 2))',
          explanation: {
            ar: "فرز وعمود ضريبة محسوب.",
            en: "Sorting and a computed tax column.",
          },
          expectedOutput: "Cairo\n50.4",
        },
        table: {
          title: {
            ar: "قرار: أين أعمل على الجدول؟",
            en: "Decision: where to work on the table?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نظرة سريعة وتعديل يدوي صغير",
                "جدول بيانات",
                "بصري فوري",
              ],
              cellsEn: [
                "Quick look, small manual edit",
                "Spreadsheet",
                "Instant and visual",
              ],
            },
            {
              cellsAr: ["خطوات تتكرر شهريًا", "pandas", "قابل لإعادة التشغيل"],
              cellsEn: ["Steps repeated monthly", "pandas", "Re-runnable"],
            },
            {
              cellsAr: [
                "ملايين الصفوف واستعلامات",
                "SQL وقاعدة بيانات",
                "أداء وفهارس",
              ],
              cellsEn: [
                "Millions of rows and queries",
                "SQL database",
                "Performance and indexes",
              ],
            },
            {
              cellsAr: ["لوحة إدارة متكررة", "أداة BI", "نشر وصلاحيات"],
              cellsEn: [
                "Recurring management dashboard",
                "BI tool",
                "Publishing and permissions",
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
          ar: "الكتابة فوق الملف الخام",
          en: "Overwriting the raw file",
        },
        body: {
          ar: "الخام مرجع لا يُمس؛ احفظ النظيف باسم جديد دائمًا.",
          en: "Raw data is untouchable reference; always save cleaned output under a new name.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عمود رقمي قُرئ نصًا",
          en: "Numeric column read as text",
        },
        body: {
          ar: "رمز عملة أو مسافة يحوّل العمود لنص فتفشل الحسابات؛ افحص info أولًا.",
          en: "A currency symbol or space turns a column to text and breaks maths; check info first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "فهرس زائد في الحفظ",
          en: "Extra index on save",
        },
        body: {
          ar: "نسيان index=False يضيف عمودًا غامضًا يتراكم كل حفظ.",
          en: "Forgetting index=False adds a mystery column that accumulates.",
        },
      },
      {
        "kind": "security",
        "title": {
          "ar": "أمن وخصوصية: ملف CSV قد يحمل بيانات شخصية كاملة",
          "en": "Security and privacy: a CSV file may carry complete personal data"
        },
        "body": {
          "ar": "ملف جدولي واحد قد يضم أسماء عملاء وأرقام هواتفهم وعناوينهم، ونسخه على جهازك الشخصي أو رفعه لأداة خارجية تسرّب بحد ذاته. قبل التحليل: احذف الأعمدة الشخصية التي لا تحتاجها، واستبدل المعرّفات برموز مجهولة، واحفظ الملف في مكان مصرح به فقط. اسأل دائمًا: هل أحتاج هذا العمود فعلًا للإجابة؟",
          "en": "One spreadsheet file may hold customer names, phone numbers, and addresses; copying it to your personal machine or uploading it to an external tool is itself a leak. Before analysis: drop personal columns you do not need, replace identifiers with anonymous codes, and keep the file only in an authorized place. Always ask: do I truly need this column for the answer?"
        }
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أكبر قيمة",
          en: "Exercise 1: maximum value",
        },
        prompt: {
          ar: "اطبع أكبر مبيعات في جدول [120, 150, 90].",
          en: "Print max sales in [120, 150, 90].",
        },
        requirements: {
          ar: ["استخدم max على العمود."],
          en: ["Use max on the column."],
        },
        hint: {
          ar: 'df["sales"].max()',
          en: 'df["sales"].max()',
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\n\ndf = pd.DataFrame({"sales": [120, 150, 90]})\nprint(df["sales"].max())',
          explanation: {
            ar: "الأكبر 150.",
            en: "The maximum is 150.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصفية",
          en: "Exercise 2: filtering",
        },
        prompt: {
          ar: "عدّ الصفوف التي مبيعاتها فوق 100 في [120, 150, 90].",
          en: "Count rows with sales over 100 in [120, 150, 90].",
        },
        requirements: {
          ar: ["قناع منطقي ثم len."],
          en: ["Boolean mask then len."],
        },
        hint: {
          ar: 'df[df["sales"] > 100]',
          en: 'df[df["sales"] > 100]',
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\n\ndf = pd.DataFrame({"sales": [120, 150, 90]})\nprint(len(df[df["sales"] > 100]))',
          explanation: {
            ar: "صفان فوق 100.",
            en: "Two rows exceed 100.",
          },
        },
      },
    ],
    takeawaysAr: [
      "CSV نص بفواصل يفتح في كل الأدوات.",
      "DataFrame جدول وSeries عمود.",
      "افحص shape وinfo والمفقود قبل التحليل.",
      "القناع المنطقي يصفّي الصفوف.",
      "لا تكتب فوق الخام أبدًا.",
    ],
    takeawaysEn: [
      "CSV is comma text opening everywhere.",
      "DataFrame is the table, Series a column.",
      "Check shape, info, and missing before analysis.",
      "A boolean mask filters rows.",
      "Never overwrite raw data.",
    ],
    glossary: [
      {
        term: "CSV",
        termAr: "ملف قيم مفصولة بفواصل",
        definition: {
          ar: "نص جدولي بفواصل بين الأعمدة.",
          en: "Tabular text with commas between columns.",
        },
      },
      {
        term: "DataFrame",
        termAr: "إطار بيانات",
        definition: {
          ar: "جدول pandas بصفوف وأعمدة مسماة.",
          en: "pandas table with rows and named columns.",
        },
      },
      {
        term: "Series",
        termAr: "سلسلة",
        definition: {
          ar: "عمود واحد في pandas.",
          en: "One pandas column.",
        },
      },
      {
        term: "Boolean mask",
        termAr: "قناع منطقي",
        definition: {
          ar: "قيم صح/خطأ لتصفية الصفوف.",
          en: "True/false values filtering rows.",
        },
      },
      {
        term: "Missing value",
        termAr: "قيمة مفقودة",
        definition: {
          ar: "خلية فارغة بلا قيمة مسجلة.",
          en: "Empty cell with no recorded value.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — pandas first table\nimport pandas as pd\n\ndf = pd.DataFrame({"day": ["Sat", "Sun", "Mon"], "sales": [120, 150, 90]})\nprint(df.shape)\nprint(df["sales"].mean())',
    quiz: [
      {
        questionAr: "أعمدة CSV ظهرت ملتصقة في عمود واحد. أول تجربة؟",
        questionEn: "CSV columns appear glued into one. First try?",
        optionsAr: [
          "حذف الملف",
          "تغيير لون المحرر",
          "تغيير الفاصل sep",
          "إعادة التثبيت",
        ],
        optionsEn: [
          "Delete the file",
          "Change editor colour",
          "Change the separator sep",
          "Reinstall",
        ],
        answer: 2,
        explanationAr: "الفاصل قد يكون فاصلة منقوطة.",
        explanationEn: "The separator may be a semicolon.",
      },
      {
        questionAr: "عمود مبلغ لا يقبل الجمع. فحص أول؟",
        questionEn: "Amount column refuses to sum. First check?",
        optionsAr: [
          "حذف العمود",
          "فرز الجدول",
          "حفظ الملف",
          "info لمعرفة نوعه",
        ],
        optionsEn: [
          "Drop the column",
          "Sort the table",
          "Save the file",
          "info to see its type",
        ],
        answer: 3,
        explanationAr: "غالبًا قُرئ نصًا لرمز عملة.",
        explanationEn: "It was likely read as text due to a currency symbol.",
      },
      {
        questionAr: "خطوات تنظيف تتكرر كل شهر. الأنسب؟",
        questionEn: "Cleaning steps repeat monthly. Best fit?",
        optionsAr: [
          "سكربت pandas يعاد تشغيله",
          "تعديل يدوي كل مرة",
          "لقطة شاشة",
          "طباعة الجدول",
        ],
        optionsEn: [
          "A re-runnable pandas script",
          "Manual edit each time",
          "Screenshot",
          "Print the table",
        ],
        answer: 0,
        explanationAr: "القابلية لإعادة التشغيل توفر الخطأ والوقت.",
        explanationEn: "Re-runnability saves error and time.",
      },
      {
        questionAr: "حفظت النظيف فوق الخام ثم اكتشفت خطأ. الدرس؟",
        questionEn:
          "Cleaned output overwrote raw, then an error appeared. Lesson?",
        optionsAr: [
          "احذف النسخ الاحتياطية",
          "احفظ دائمًا باسم جديد",
          "لا تحفظ أبدًا",
          "غيّر الامتداد فقط",
        ],
        optionsEn: [
          "Delete backups",
          "Always save under a new name",
          "Never save",
          "Only change extension",
        ],
        answer: 1,
        explanationAr: "الخام مرجع الاسترداد الوحيد.",
        explanationEn: "Raw data is the only recovery reference.",
      },
    ],
  },
  {
    slug: "data-cleaning-missing-duplicates-types",
    titleAr:
      "تنظيف البيانات (Data Cleaning): مفقود ومكرر وأنواع وقيم شاذة بلا تدمير المعنى",
    titleEn:
      "Data cleaning: missing, duplicates, types, and outliers without destroying meaning",
    summaryAr:
      "أهم مهارة يومية: تشخيص المفقود والمكرر والأنواع الخاطئة والقيم الشاذة، واختيار علاج موثق لكل منها بدل الحذف الأعمى.",
    summaryEn:
      "The key daily skill: diagnosing missing values, duplicates, wrong types, and outliers, and choosing a documented remedy for each instead of blind deletion.",
    duration: "95 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/missing_data.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الجداول وCSV وpandas (DataFrame): قراءة البيانات واستكشافها أول مرة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 4 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Tables, CSV, and pandas DataFrame: reading and first exploring data”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 4 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "عدّ المفقود وتفسير سببه قبل علاجه.",
      "اختيار حذف أو تعويض بمتوسط أو وسيط بمعيار.",
      "كشف المكرر وإزالته بمفتاح واضح.",
      "تحويل الأنواع بأمان مع أخطاء صريحة.",
      "توثيق كل قرار تنظيف وأثره على الصفوف.",
    ],
    objectivesEn: [
      "Count missing values and interpret their cause before treating.",
      "Choose drop or impute with mean or median by criterion.",
      "Detect duplicates and remove them by a clear key.",
      "Convert types safely with explicit errors.",
      "Document every cleaning decision and its row impact.",
    ],
    explanationAr: [
      "التنظيف (Cleaning) إصلاح مشكلات البيانات قبل التحليل: مفقود ومكرر وأنواع خاطئة ونصوص غير موحدة وقيم مستحيلة. دراسات مهنية تقدره بنصف وقت المشروع؛ ليس عملًا جانبيًا بل صلب المهنة.",
      "المفقود (Missing) قد يعني لم يُقَس أو لا ينطبق أو خطأ إدخال، وكل معنى علاج مختلف. احذف الصف إن كان المفقود قليلًا وعشوائيًا، وعوّض بالوسيط (Imputation) إن كان الحذف يفقد كثيرًا، وأنشئ مؤشر مفقود إن كان الغياب نفسه معلومة.",
      "المكرر (Duplicate) صف تكرر بخطأ إدخال أو دمج. عرّف مفتاح التكرار: كل الأعمدة أم رقم طلب فقط؟ طلبان بنفس المبلغ واليوم قد يكونان شرعيين، ونفس رقم الطلب مرتين خطأ.",
      'تحويل النوع بـpd.to_numeric مع errors="coerce" يحوّل غير الرقمي إلى مفقود NaN بدل إيقاف البرنامج، ثم نفحص ما تحول. والقيمة الشاذة (Outlier) بعيدة جدًا قد تكون خطأ أو حدثًا حقيقيًا مهمًا؛ لا تحذفها قبل التحقق من مصدرها.',
    ],
    explanationEn: [
      "Cleaning fixes data problems before analysis: missing, duplicates, wrong types, inconsistent text, impossible values. Professional estimates put it near half the project time; it is the core, not a side task.",
      "Missing can mean not measured, not applicable, or entry error, each with a different remedy. Drop rows if missingness is small and random, impute with the median if dropping loses too much, and add a missing indicator if absence itself is information.",
      "A duplicate row repeats through entry or merge error. Define the duplicate key: all columns or order id only? Two orders with same amount and day can be legitimate; the same order id twice is an error.",
      'pd.to_numeric with errors="coerce" turns non-numeric into NaN instead of crashing, then we inspect what changed. An outlier far from the rest may be error or an important real event; never delete before checking its source.',
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "قيمة مفقودة واحدة نعدّها ثم نعوّضها بالوسيط.",
            "شرح الأسطر بالترتيب: (1) Series عمود فيه NaN أي قيمة مفقودة. (2) isna تختبر المفقود وsum تعدّها: واحدة. (3) median الوسيط 120 وfillna تعوّض المفقود به، وtolist تعرض قائمة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "One missing value: count it, then fill with the median.",
            "Line by line: (1) A Series containing NaN, a missing value. (2) isna tests missingness and sum counts: one. (3) median is 120, fillna fills missing with it, tolist shows a list.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import pandas as pd\nimport numpy as np\n\ns = pd.Series([120.0, np.nan, 90.0, 150.0])\nprint(s.isna().sum())\nprint(s.fillna(s.median()).tolist())",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "1\n[120.0, 120.0, 90.0, 150.0]",
        },
      },
      {
        title: {
          ar: "أنواع ونصوص موحدة ومكرر بمفتاح",
          en: "Types, consistent text, and keyed duplicates",
        },
        paragraphs: {
          ar: [
            'النصوص: "Cairo" و"cairo " و"القاهرة" مدينة واحدة بثلاث صور. وحّد بstrip لإزالة المسافات وlower لتوحيد الحالة وقاموس ترجمة للأسماء، قبل أي تجميع وإلا تفتتت النتائج.',
            'drop_duplicates(subset=["order_id"]) يبقي أول ظهور لكل طلب. سجّل عدد الصفوف قبل وبعد كل خطوة في دفتر المشروع.',
          ],
          en: [
            'Text: "Cairo", "cairo ", and "القاهرة" are one city in three forms. Normalise with strip, lower, and a translation dictionary before grouping or results fragment.',
            'drop_duplicates(subset=["order_id"]) keeps the first occurrence per order. Log row counts before and after each step.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ndf = pd.DataFrame({"order_id": [1, 1, 2], "city": ["Cairo", "cairo ", "Giza"]})\ndf["city"] = df["city"].str.strip().str.lower()\ndf = df.drop_duplicates(subset=["order_id"])\nprint(len(df))\nprint(df["city"].tolist())',
          explanation: {
            ar: "توحيد نص وإزالة مكرر بمفتاح الطلب.",
            en: "Normalising text and deduping by order key.",
          },
          expectedOutput: "2\n['cairo', 'giza']",
        },
      },
      {
        title: {
          ar: "قيم شاذة: خطأ أم حدث؟",
          en: "Outliers: error or event?",
        },
        paragraphs: {
          ar: [
            "مبيعات يوم 12000 وبقية الأيام حول 120: إما صفر زائد خطأ إدخال أو حملة ناجحة. تحقق من المصدر وسجل الأحداث قبل القرار، ووثّق. حذف حدث حقيقي يمحو أهم معلومة.",
            "قاعدة عملية للفحص: قيم خارج 1.5 ضعف المدى الربيعي تستحق النظر لا الحذف التلقائي. الوسيط مقاوم للشواذ والمتوسط حساس لها، لذا نفضله للتعويض.",
          ],
          en: [
            "One day at 12000 while others sit near 120: an extra zero or a successful campaign. Check the source and event log before deciding, and document. Deleting a real event erases the most important information.",
            "A practical screen: values beyond 1.5 times the interquartile range deserve inspection, not automatic deletion. The median resists outliers while the mean does not, so we prefer it for imputation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import pandas as pd\n\ns = pd.Series([110, 120, 90, 150, 12000])\nprint(s.mean())\nprint(s.median())",
          explanation: {
            ar: "المتوسط ينفجر بالشاذة والوسيط ثابت.",
            en: "Mean explodes with the outlier; median stays stable.",
          },
          expectedOutput: "2494.0\n120.0",
        },
        table: {
          title: {
            ar: "قرار: علاج المفقود",
            en: "Decision: treating missing values",
          },
          headers: {
            ar: ["الحالة", "العلاج", "لماذا"],
            en: ["Case", "Remedy", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مفقود قليل عشوائي",
                "حذف الصفوف",
                "فقد ضئيل بلا تحيز كبير",
              ],
              cellsEn: [
                "Little random missingness",
                "Drop rows",
                "Tiny loss, little bias",
              ],
            },
            {
              cellsAr: [
                "مفقود كثير في عمود رقمي",
                "تعويض بالوسيط",
                "الحفاظ على الصفوف ومقاومة الشواذ",
              ],
              cellsEn: [
                "Much missing in numeric column",
                "Median imputation",
                "Keep rows, resist outliers",
              ],
            },
            {
              cellsAr: [
                "الغياب نفسه معلومة",
                "مؤشر مفقود + تعويض",
                "النموذج يتعلم من الغياب",
              ],
              cellsEn: [
                "Absence itself is information",
                "Missing indicator + impute",
                "Model learns from absence",
              ],
            },
            {
              cellsAr: [
                "عمود شبه فارغ",
                "حذف العمود",
                "لا معلومة تستحق التعويض",
              ],
              cellsEn: [
                "Nearly empty column",
                "Drop column",
                "No information worth imputing",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: تنظيف جدول مبيعات قبل أي تحليل",
          "en": "Hands-on: cleaning a sales table before any analysis"
        },
        "paragraphs": {
          "ar": [
            "التنظيف (Data Cleaning) إصلاح مشكلات البيانات الخام قبل الحساب: قيم مفقودة، صفوف مكررة، أنواع خاطئة كرقم محفوظ كنص. تخيّل جدول مبيعات متجر فيه طلب مكرر بالخطأ وطلب بلا مبلغ. لو حسبت المتوسط قبل التنظيف لحصلت على رقم واثق الشكل خاطئ المضمون، وهو أخطر أنواع الخطأ.",
            "سطرًا سطرًا: drop_duplicates يحذف الصف المكرر تمامًا فيبقى طلب واحد لكل عملية. dropna(subset=['amount']) يحذف الصف الذي بلا مبلغ لأننا لا نستطيع تخمينه بأمانة. بعدها يصبح حساب المجموع والمتوسط صادقًا: 100 و200 و300 مجموعها 600 ومتوسطها 200. القاعدة العملية: وثّق كل حذف وسببه في دفتر التحليل، فالتنظيف قرار علمي يجب أن يستطيع غيرك مراجعته، لا خطوة صامتة."
          ],
          "en": [
            "Data cleaning fixes raw-data problems before computation: missing values, duplicate rows, wrong types such as a number stored as text. Imagine a shop sales table with one accidentally duplicated order and one order with no amount. Averaging before cleaning gives a confident-looking, wrong number, the most dangerous kind of error.",
            "Line by line: drop_duplicates removes the exact duplicate row, leaving one row per transaction. dropna(subset=['amount']) removes the row with no amount because we cannot honestly guess it. Then sum and mean become truthful: 100, 200, and 300 sum to 600 with mean 200. The practical rule: document every deletion and its reason in the analysis notebook; cleaning is a scientific decision others must be able to review, not a silent step."
          ]
        },
        "code": {
          "language": "python",
          "snippet": "import pandas as pd  # مكتبة الجداول\n# جدول مبيعات خام: صف مكرر وصف بلا مبلغ\ndf = pd.DataFrame({\n    'order': [1, 2, 2, 3, 4],\n    'amount': [100, 200, 200, 300, None],\n})\nclean = df.drop_duplicates()          # حذف التكرار\nclean = clean.dropna(subset=['amount'])  # حذف بلا مبلغ\nprint('rows:', len(clean))\nprint('total:', clean['amount'].sum())\nprint('mean:', clean['amount'].mean())",
          "explanation": {
            "ar": "حذف التكرار والمفقود قبل الحساب يجعل المجموع والمتوسط صادقين وقابلين للمراجعة.",
            "en": "Removing duplicates and missing values before computing makes the total and mean truthful and reviewable."
          },
          "expectedOutput": "rows: 3\ntotal: 600.0\nmean: 200.0"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "حذف كل صف فيه مفقود تلقائيًا",
          en: "Automatically dropping any row with missing",
        },
        body: {
          ar: "قد تفقد نصف البيانات وتحيّز النتيجة لمن أكملوا بياناتهم فقط.",
          en: "You may lose half the data and bias results toward complete responders.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تعويض بمتوسط متأثر بالشواذ",
          en: "Imputing with an outlier-skewed mean",
        },
        body: {
          ar: "متوسط منفجر يعوّض بقيمة غير واقعية؛ الوسيط أسلم غالبًا.",
          en: "An exploded mean imputes unrealistic values; median is usually safer.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "إزالة مكرر بلا مفتاح",
          en: "Deduping without a key",
        },
        body: {
          ar: "صفان متشابهان قد يكونان حدثين شرعيين؛ حدد المفتاح أولًا.",
          en: "Two similar rows may be legitimate events; define the key first.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: عدّ المفقود",
          en: "Exercise 1: count missing",
        },
        prompt: {
          ar: "عدّ المفقود في [1, None, 3, None].",
          en: "Count missing in [1, None, 3, None].",
        },
        requirements: {
          ar: ["isna وsum."],
          en: ["isna and sum."],
        },
        hint: {
          ar: "pd.Series أولًا.",
          en: "pd.Series first.",
        },
        solution: {
          language: "python",
          code: "import pandas as pd\n\ns = pd.Series([1, None, 3, None])\nprint(s.isna().sum())",
          explanation: {
            ar: "قيمتان مفقودتان.",
            en: "Two missing values.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تحويل آمن",
          en: "Exercise 2: safe conversion",
        },
        prompt: {
          ar: 'حوّل ["10", "x", "30"] لأرقام مع coerce واطبع المفقود.',
          en: 'Convert ["10", "x", "30"] to numbers with coerce; print missing count.',
        },
        requirements: {
          ar: ["to_numeric وerrors."],
          en: ["to_numeric with errors."],
        },
        hint: {
          ar: 'errors="coerce"',
          en: 'errors="coerce"',
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\n\ns = pd.to_numeric(pd.Series(["10", "x", "30"]), errors="coerce")\nprint(s.isna().sum())',
          explanation: {
            ar: "قيمة واحدة تحولت لمفقود.",
            en: "One value became missing.",
          },
        },
      },
    ],
    takeawaysAr: [
      "افهم سبب المفقود قبل علاجه.",
      "الوسيط أسلم من المتوسط للتعويض غالبًا.",
      "المكرر يحتاج مفتاحًا معرّفًا.",
      "وحّد النصوص قبل التجميع.",
      "وثّق الصفوف قبل وبعد كل خطوة.",
    ],
    takeawaysEn: [
      "Understand why values are missing before treating.",
      "Median is usually safer than mean for imputation.",
      "Duplicates need a defined key.",
      "Normalise text before grouping.",
      "Log rows before and after each step.",
    ],
    glossary: [
      {
        term: "Imputation",
        termAr: "تعويض",
        definition: {
          ar: "ملء المفقود بقيمة مقدرة كالوسيط.",
          en: "Filling missing with an estimated value such as median.",
        },
      },
      {
        term: "Outlier",
        termAr: "قيمة شاذة",
        definition: {
          ar: "قيمة بعيدة جدًا عن بقية البيانات.",
          en: "Value far from the rest of the data.",
        },
      },
      {
        term: "NaN",
        termAr: "ليس رقمًا",
        definition: {
          ar: "علامة pandas للقيمة المفقودة الرقمية.",
          en: "pandas marker for numeric missing.",
        },
      },
      {
        term: "Duplicate",
        termAr: "مكرر",
        definition: {
          ar: "صف تكرر بخطأ أو دمج.",
          en: "Row repeated by error or merge.",
        },
      },
      {
        term: "Median",
        termAr: "وسيط",
        definition: {
          ar: "القيمة الوسطى بعد الفرز.",
          en: "Middle value after sorting.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — cleaning missing values\nimport pandas as pd\nimport numpy as np\n\ns = pd.Series([120.0, np.nan, 90.0, 150.0])\nprint(s.isna().sum())\nprint(s.fillna(s.median()).tolist())",
    quiz: [
      {
        questionAr:
          "40% من عمود دخل مفقود والغياب مرتبط بالدخل نفسه. أخطر علاج؟",
        questionEn:
          "40% of income missing and absence relates to income itself. Riskiest remedy?",
        optionsAr: [
          "مؤشر مفقود",
          "توثيق القرار",
          "فحص المصدر",
          "حذف الصفوف بلا فحص",
        ],
        optionsEn: [
          "Missing indicator",
          "Documenting",
          "Checking source",
          "Dropping rows without inspection",
        ],
        answer: 3,
        explanationAr: "الحذف يحيّز العينة لمن صرّحوا.",
        explanationEn: "Dropping biases the sample to declarers.",
      },
      {
        questionAr: "طلبان نفس المبلغ واليوم برقمي طلب مختلفين. مكرر؟",
        questionEn:
          "Two orders, same amount and day, different ids. Duplicate?",
        optionsAr: [
          "لا، حدثان شرعيان غالبًا",
          "نعم احذف واحدًا",
          "احذف الاثنين",
          "ادمجهما",
        ],
        optionsEn: [
          "No, likely two legitimate events",
          "Yes delete one",
          "Delete both",
          "Merge them",
        ],
        answer: 0,
        explanationAr: "المفتاح رقم الطلب لا التشابه.",
        explanationEn: "The key is order id, not similarity.",
      },
      {
        questionAr: "يوم مبيعات 100 ضعف المعتاد أثناء حملة موثقة. القرار؟",
        questionEn:
          "Sales day 100x normal during a documented campaign. Decision?",
        optionsAr: [
          "حذفه تلقائيًا",
          "إبقاؤه وتوثيقه حدثًا حقيقيًا",
          "تصفيره",
          "تجاهل الحملة",
        ],
        optionsEn: [
          "Auto-delete",
          "Keep and document as a real event",
          "Zero it",
          "Ignore the campaign",
        ],
        answer: 1,
        explanationAr: "الشاذة الحقيقية أهم معلومة.",
        explanationEn: "A real outlier is key information.",
      },
      {
        questionAr: "مدينة ظهرت بثلاث صور إملائية قبل التجميع. الإصلاح؟",
        questionEn: "A city appears in three spellings before grouping. Fix?",
        optionsAr: [
          "تجميع كما هو",
          "حذف المدينة",
          "توحيد النص وقاموس أسماء",
          "فرز فقط",
        ],
        optionsEn: [
          "Group as-is",
          "Drop the city",
          "Normalise text with a name dictionary",
          "Sort only",
        ],
        answer: 2,
        explanationAr: "وإلا تفتتت المدينة لثلاث نتائج.",
        explanationEn: "Otherwise the city fragments into three results.",
      },
    ],
  },
  {
    slug: "groupby-merge-sql-for-data-science",
    titleAr:
      "التجميع والربط (GroupBy & Merge) وSQL لعالم البيانات: من صفوف إلى إجابات",
    titleEn: "GroupBy, merge, and SQL for data science: from rows to answers",
    summaryAr:
      "تجميع المبيعات بمدينة وشهر، ربط جداول العملاء والطلبات بأنواع الربط، ولمحة SQL تحليلية بنفس المنطق.",
    summaryEn:
      "Aggregating sales by city and month, joining customer and order tables with join types, and an analytical SQL glimpse with the same logic.",
    duration: "95 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/groupby.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تنظيف البيانات (Data Cleaning): مفقود ومكرر وأنواع وقيم شاذة بلا تدمير المعنى». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 5 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data cleaning: missing, duplicates, types, and outliers without destroying meaning”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 5 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "تجميع بعمود أو عمودين بدوال متعددة.",
      "التمييز بين ربط داخلي وأيسر وأثره على الصفوف.",
      "فحص مفاتيح الربط وتكرارها قبل الدمج.",
      "كتابة استعلام SQL تجميعي مكافئ.",
      "التحقق من إجماليات قبل التجميع وبعده.",
    ],
    objectivesEn: [
      "Group by one or two columns with multiple functions.",
      "Distinguish inner and left joins and their row impact.",
      "Check join keys and their duplication before merging.",
      "Write an equivalent aggregating SQL query.",
      "Verify totals before and after aggregation.",
    ],
    explanationAr: [
      "التجميع (GroupBy) تقسيم الصفوف لمجموعات ثم تطبيق دالة ثم دمج النتائج: مجموع مبيعات كل مدينة. هو سؤال «لكل X احسب Y» الأكثر تكرارًا في العمل.",
      "الربط (Merge/Join) دمج جدولين بمفتاح مشترك كرقم عميل. الداخلي (Inner) يبقي المتطابق فقط، والأيسر (Left) يبقي كل صفوف الجدول الأول ويملأ غير المتطابق بمفقود. اختيار خاطئ يفقد عملاء بصمت.",
      "قبل الربط افحص: هل المفتاح فريد في جدول البعد؟ تكراره يضاعف صفوف الطلبات وينفخ المجاميع، وهو خطأ صامت شهير. قارن عدد الصفوف والمجموع قبل الربط وبعده.",
      "SQL لغة الاستعلام من قواعد البيانات: SELECT وGROUP BY وJOIN بنفس منطق pandas. عالم البيانات يحتاجها لجلب البيانات من مصدرها بدل ملفات مرسلة.",
    ],
    explanationEn: [
      "GroupBy splits rows into groups, applies a function, and combines results: total sales per city. It is the most repeated work question: for each X compute Y.",
      "A merge joins two tables on a shared key such as customer id. Inner keeps matches only; left keeps all left rows and fills unmatched with missing. The wrong choice silently loses customers.",
      "Before merging check: is the key unique in the dimension table? Duplication multiplies order rows and inflates totals, a famous silent error. Compare row counts and totals before and after.",
      "SQL queries databases: SELECT, GROUP BY, and JOIN with the same logic as pandas. Data scientists need it to fetch data from its source instead of emailed files.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "مبيعات مدينتين ونريد مجموع كل مدينة.",
            'شرح الأسطر بالترتيب: (1) جدول بعمود مدينة وعمود مبيعات وثلاثة صفوف. (2) groupby تقسّم بمدينة، و["sales"] تختار العمود، وsum تجمع كل مجموعة، وto_dict تعرض قاموسًا.',
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Sales in two cities; we want each city's total.",
            'Line by line: (1) A table with city and sales columns, three rows. (2) groupby splits by city, ["sales"] picks the column, sum totals each group, to_dict shows a dict.',
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo"], "sales": [120, 90, 150]})\nprint(df.groupby("city")["sales"].sum().to_dict())',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "{'Cairo': 270, 'Giza': 90}",
        },
      },
      {
        title: {
          ar: "ربط العملاء بالطلبات بلا فقدان صامت",
          en: "Joining customers to orders without silent loss",
        },
        paragraphs: {
          ar: [
            "عميل بلا طلبات يختفي في الربط الداخلي ويبقى بمفقود في الأيسر. لتقرير «كل العملاء ومبيعاتهم» الأيسر صحيح، ولتقرير «طلبات مكتملة ببيانات عميل» الداخلي مقبول بوعي.",
            'validate="many_to_one" في merge تجعل pandas تتحقق أن مفتاح البعد فريد وتخطئ بصوت عالٍ بدل تضخيم صامت. استخدمها دائمًا في العمل المهني.',
          ],
          en: [
            "A customer with no orders vanishes in an inner join and stays with missing in a left join. For “all customers and their sales” left is right; for “completed orders with customer data” inner is a conscious choice.",
            'validate="many_to_one" makes pandas verify dimension-key uniqueness and fail loudly instead of silently inflating. Always use it professionally.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\n\ncustomers = pd.DataFrame({"id": [1, 2], "name": ["Sara", "Omar"]})\norders = pd.DataFrame({"customer_id": [1, 1], "amount": [50, 70]})\nmerged = customers.merge(orders, left_on="id", right_on="customer_id", how="left")\nprint(len(merged))\nprint(merged["amount"].isna().sum())',
          explanation: {
            ar: "ربط أيسر يبقي عميلًا بلا طلبات.",
            en: "Left join keeps a customer with no orders.",
          },
          expectedOutput: "3\n1",
        },
      },
      {
        title: {
          ar: "SQL بنفس المنطق",
          en: "SQL with the same logic",
        },
        paragraphs: {
          ar: [
            'SELECT city, SUM(sales) FROM orders GROUP BY city هو groupby نفسه. وLEFT JOIN هو how="left". تعلّم المنطق مرة وطبّقه في الأداتين.',
            "في SQL أضف ORDER BY للترتيب وHAVING لتصفية المجموعات بعد التجميع، مقابل WHERE لتصفية الصفوف قبله.",
          ],
          en: [
            'SELECT city, SUM(sales) FROM orders GROUP BY city is the same groupby. LEFT JOIN is how="left". Learn the logic once, apply it in both tools.',
            "In SQL, ORDER BY sorts and HAVING filters groups after aggregation, while WHERE filters rows before it.",
          ],
        },
        code: {
          language: "sql",
          snippet:
            "SELECT city, SUM(sales) AS total_sales, COUNT(*) AS orders_count\nFROM orders\nGROUP BY city\nORDER BY total_sales DESC;",
          explanation: {
            ar: "مجموع وعدد طلبات كل مدينة مرتبًا تنازليًا.",
            en: "Total and order count per city, descending.",
          },
          expectedOutput:
            "city  | total_sales | orders_count\nCairo | 270         | 2\nGiza  | 90          | 1",
        },
        table: {
          title: {
            ar: "قرار: نوع الربط",
            en: "Decision: join type",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "كل العملاء حتى بلا طلبات",
                "أيسر Left",
                "لا فقدان صامت",
              ],
              cellsEn: [
                "All customers even without orders",
                "Left",
                "No silent loss",
              ],
            },
            {
              cellsAr: [
                "طلبات لها عميل مؤكد فقط",
                "داخلي Inner",
                "متطابق فقط بوعي",
              ],
              cellsEn: [
                "Orders with confirmed customer only",
                "Inner",
                "Matches only, consciously",
              ],
            },
            {
              cellsAr: [
                "تدقيق ما لا يتطابق من الطرفين",
                "خارجي Outer",
                "يكشف الفجوات",
              ],
              cellsEn: [
                "Audit unmatched on both sides",
                "Outer",
                "Reveals gaps",
              ],
            },
            {
              cellsAr: [
                "كل تركيبة ممكنة",
                "تقاطعي Cross بحذر",
                "ينفجر عدد الصفوف",
              ],
              cellsEn: [
                "Every combination",
                "Cross, carefully",
                "Row count explodes",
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
          ar: "مفتاح بعد مكرر ينفخ المجاميع",
          en: "Duplicated dimension key inflates totals",
        },
        body: {
          ar: "عميل مكرر في جدول العملاء يضاعف طلباته؛ تحقق بـvalidate وعدد الصفوف.",
          en: "A duplicated customer doubles their orders; verify with validate and row counts.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "داخلي بدل أيسر في تقرير كل العملاء",
          en: "Inner instead of left for all customers",
        },
        body: {
          ar: "عملاء بلا طلبات يختفون فيبدو الاحتفاظ أفضل مما هو.",
          en: "Orderless customers vanish, flattering retention.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجميع بلا تحقق إجمالي",
          en: "Aggregation without total check",
        },
        body: {
          ar: "مجموع المجموعات يجب أن يساوي مجموع الخام؛ قارن دائمًا.",
          en: "Group totals must equal the raw total; always compare.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: متوسط بمدينة",
          en: "Exercise 1: mean by city",
        },
        prompt: {
          ar: "احسب متوسط مبيعات كل مدينة في مثال الدرس.",
          en: "Compute mean sales per city in the lesson example.",
        },
        requirements: {
          ar: ["groupby وmean."],
          en: ["groupby and mean."],
        },
        hint: {
          ar: "استبدل sum بـmean.",
          en: "Replace sum with mean.",
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\n\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo"], "sales": [120, 90, 150]})\nprint(df.groupby("city")["sales"].mean().to_dict())',
          explanation: {
            ar: "القاهرة 135 والجيزة 90.",
            en: "Cairo 135, Giza 90.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: SQL مكافئ",
          en: "Exercise 2: equivalent SQL",
        },
        prompt: {
          ar: "اكتب SQL لمتوسط مبيعات كل مدينة.",
          en: "Write SQL for mean sales per city.",
        },
        requirements: {
          ar: ["AVG وGROUP BY."],
          en: ["AVG and GROUP BY."],
        },
        hint: {
          ar: "نفس بنية الدرس.",
          en: "Same structure as the lesson.",
        },
        solution: {
          language: "sql",
          code: "SELECT city, AVG(sales) AS avg_sales\nFROM orders\nGROUP BY city;",
          explanation: {
            ar: "AVG مكافئ mean في pandas.",
            en: "AVG mirrors pandas mean.",
          },
        },
      },
    ],
    takeawaysAr: [
      "GroupBy سؤال لكل X احسب Y.",
      "الأيسر يبقي الكل والداخلي المتطابق فقط.",
      "افحص فرادة مفتاح البعد قبل الربط.",
      "SQL وpandas منطق واحد بأداتين.",
      "قارن الإجماليات قبل وبعد دائمًا.",
    ],
    takeawaysEn: [
      "GroupBy answers for each X compute Y.",
      "Left keeps all; inner keeps matches only.",
      "Check dimension-key uniqueness before merging.",
      "SQL and pandas share one logic in two tools.",
      "Always compare totals before and after.",
    ],
    glossary: [
      {
        term: "GroupBy",
        termAr: "تجميع بمجموعات",
        definition: {
          ar: "تقسيم ثم دالة ثم دمج نتائج.",
          en: "Split, apply, combine.",
        },
      },
      {
        term: "Join",
        termAr: "ربط",
        definition: {
          ar: "دمج جدولين بمفتاح مشترك.",
          en: "Merging two tables on a shared key.",
        },
      },
      {
        term: "Key",
        termAr: "مفتاح",
        definition: {
          ar: "عمود يعرّف الصف أو يربط الجداول.",
          en: "Column identifying rows or linking tables.",
        },
      },
      {
        term: "Aggregation",
        termAr: "تجميع حسابي",
        definition: {
          ar: "تلخيص صفوف كثيرة برقم كمجموع أو متوسط.",
          en: "Summarising many rows into a number.",
        },
      },
      {
        term: "Dimension table",
        termAr: "جدول بعد",
        definition: {
          ar: "جدول وصف كعملاء بصف لكل عميل.",
          en: "Descriptive table such as customers, one row each.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — groupby sales by city\nimport pandas as pd\n\ndf = pd.DataFrame({"city": ["Cairo", "Giza", "Cairo"], "sales": [120, 90, 150]})\nprint(df.groupby("city")["sales"].sum().to_dict())',
    quiz: [
      {
        questionAr: "تقرير كل العملاء ومبيعاتهم وعميل بلا طلبات اختفى. السبب؟",
        questionEn: "All-customers report lost an orderless customer. Cause?",
        optionsAr: [
          "ربط داخلي بدل أيسر",
          "فرز خاطئ",
          "عمود مفقود",
          "خطأ طباعة",
        ],
        optionsEn: [
          "Inner instead of left join",
          "Wrong sort",
          "Missing column",
          "Print error",
        ],
        answer: 0,
        explanationAr: "الداخلي يبقي المتطابق فقط.",
        explanationEn: "Inner keeps matches only.",
      },
      {
        questionAr: "بعد ربط تضاعف مجموع المبيعات. فحص أول؟",
        questionEn: "After a merge, total sales doubled. First check?",
        optionsAr: [
          "لون الرسم",
          "تكرار مفتاح جدول البعد",
          "اسم العمود",
          "حجم الملف",
        ],
        optionsEn: [
          "Chart colour",
          "Duplicated dimension key",
          "Column name",
          "File size",
        ],
        answer: 1,
        explanationAr: "التكرار يضاعف صفوف الطلبات.",
        explanationEn: "Duplication multiplies order rows.",
      },
      {
        questionAr: "تصفية مجموعات بعد التجميع في SQL تكون بـ؟",
        questionEn: "Filtering groups after aggregation in SQL uses?",
        optionsAr: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
        optionsEn: ["WHERE", "ORDER BY", "HAVING", "LIMIT"],
        answer: 2,
        explanationAr: "WHERE للصفوف قبل التجميع.",
        explanationEn: "WHERE filters rows before grouping.",
      },
      {
        questionAr: "مجموع المجموعات لا يساوي مجموع الخام. معنى ذلك؟",
        questionEn: "Group totals do not equal raw total. Meaning?",
        optionsAr: [
          "طبيعي دائمًا",
          "الفرز السبب",
          "لا أهمية له",
          "خطأ تجميع أو فقدان صفوف يجب تتبعه",
        ],
        optionsEn: [
          "Always normal",
          "Sorting caused it",
          "Irrelevant",
          "Aggregation error or lost rows to trace",
        ],
        answer: 3,
        explanationAr: "التحقق الإجمالي كشف خللًا.",
        explanationEn: "The total check caught a defect.",
      },
    ],
  },
  {
    slug: "descriptive-statistics-distributions",
    titleAr:
      "الإحصاء الوصفي والتوزيعات (Descriptive Statistics): مركز وانتشار وشكل بلا خداع",
    titleEn:
      "Descriptive statistics and distributions: centre, spread, and shape without deception",
    summaryAr:
      "متوسط ووسيط ومنوال وانحراف معياري وربيعيات ونسب مئوية، وقراءة شكل التوزيع واختيار الملخص الصادق لبيانات ملتوية.",
    summaryEn:
      "Mean, median, mode, standard deviation, quartiles, and percentiles; reading distribution shape and choosing the honest summary for skewed data.",
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/library/statistics.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التجميع والربط (GroupBy & Merge) وSQL لعالم البيانات: من صفوف إلى إجابات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 6 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “GroupBy, merge, and SQL for data science: from rows to answers”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 6 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "حساب مركز البيانات بمتوسط ووسيط واختيار الأنسب.",
      "قياس الانتشار بمدى وانحراف معياري وربيعيات.",
      "قراءة التواء التوزيع وأثره على الملخص.",
      "تفسير نسبة مئوية وربيع بلغة قرار.",
      "اكتشاف ملخص مضلل وإصلاحه.",
    ],
    objectivesEn: [
      "Compute centre with mean and median and choose appropriately.",
      "Measure spread with range, standard deviation, and quartiles.",
      "Read skewness and its effect on summaries.",
      "Interpret percentiles and quartiles in decision language.",
      "Spot a misleading summary and fix it.",
    ],
    explanationAr: [
      "المركز (Centre) قيمة نموذجية: المتوسط مجموع على عدد، والوسيط القيمة الوسطى، والمنوال الأكثر تكرارًا. في دخل ملتوي بأغنياء قلة يتجاوز المتوسط الوسيط كثيرًا، فالوسيط أصدق لوصف النموذجي.",
      "الانتشار (Spread) تباعد القيم: المدى أكبر ناقص أصغر، والانحراف المعياري (Standard Deviation) متوسط البعد عن المتوسط تقريبًا، والمدى الربيعي IQR بين الربيعين الأول والثالث ويحتوي النصف الأوسط.",
      "التوزيع (Distribution) شكل انتشار القيم: متماثل كجرس، أو ملتوي يمينًا بذيل طويل نحو الكبار كالدخل والمبيعات، أو يسارًا. الشكل يحدد الملخص والأدوات المناسبة لاحقًا.",
      "النسبة المئوية (Percentile): القيمة التي يقع تحتها 90% من البيانات هي المئوي 90. لزمن توصيل، المئوي 90 أهم من المتوسط لأنه يصف أسوأ تجربة شائعة لا النموذجية فقط.",
    ],
    explanationEn: [
      "Centre is a typical value: mean is sum over count, median the middle value, mode the most frequent. In skewed income with a few rich, mean far exceeds median, so median describes the typical person more honestly.",
      "Spread is how far values lie apart: range is max minus min, standard deviation roughly the typical distance from the mean, and the IQR between first and third quartiles holds the middle half.",
      "A distribution is the shape of values: symmetric bell, right-skewed with a long tail toward large values like income and sales, or left-skewed. Shape determines suitable summaries and later tools.",
      "A percentile: the value below which 90% of data fall is the 90th percentile. For delivery time, the 90th percentile matters more than the mean because it describes the common worst experience.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "دخول ستة أشخاص بالألف، أحدهم غني جدًا؛ قارن المتوسط والوسيط.",
            "شرح الأسطر بالترتيب: (1) statistics مكتبة إحصاء في Python القياسية. (2) قائمة دخول فيها قيمة كبيرة 40. (3) mean المتوسط 10.33 متأثر بالغني. (4) median الوسيط 4.5 أقرب لنموذجي الأفراد.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Six incomes in thousands, one very rich; compare mean and median.",
            "Line by line: (1) statistics is Python's standard statistics library. (2) Income list containing a large 40. (3) mean is 10.33, pulled by the rich value. (4) median 4.5 is closer to a typical person.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import statistics as st\n\nincome = [3, 4, 4, 5, 6, 40]\nprint(round(st.mean(income), 2))\nprint(st.median(income))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "10.33\n4.5",
        },
      },
      {
        title: {
          ar: "انتشار وربيعيات بلغة عملية",
          en: "Spread and quartiles in practical language",
        },
        paragraphs: {
          ar: [
            "انحراف معياري صغير يعني قيمًا متقاربة وتوقعًا أسهل، وكبير يعني تقلبًا. قارنه دائمًا بالمتوسط: انحراف 10 حول متوسط 20 تقلب هائل، وحول 1000 ضئيل.",
            "الربيع الأول Q1 يقع تحته ربع البيانات، والثالث Q3 تحته ثلاثة أرباعها. تقرير صادق: الوسيط والمدى الربيعي معًا بدل متوسط وحيد.",
          ],
          en: [
            "Small standard deviation means values cluster and prediction is easier; large means volatility. Always compare it to the mean: deviation 10 around mean 20 is huge, around 1000 tiny.",
            "Q1 has a quarter of data below it, Q3 three quarters. An honest report gives median and IQR together instead of a lone mean.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import pandas as pd\n\ns = pd.Series([10, 12, 11, 13, 12, 40])\nprint(s.median())\nprint(s.quantile(0.75) - s.quantile(0.25))",
          explanation: {
            ar: "وسيط ومدى ربيعي مقاومان للشاذة.",
            en: "Median and IQR resist the outlier.",
          },
          expectedOutput: "12.0\n1.5",
        },
      },
      {
        title: {
          ar: "ملخصات مضللة وكشفها",
          en: "Misleading summaries and spotting them",
        },
        paragraphs: {
          ar: [
            "«متوسط الدخل ارتفع» قد يعني غنيًا واحدًا ازداد غنى بينما الوسيط ثابت. اسأل دائمًا: متوسط أم وسيط؟ وما الانتشار؟ وكم مشاهدة؟ وهل تغيرت تركيبة العينة؟",
            "نسبة مئوية بلا أساس مضللة: «نمو 100%» من عميلين لأربعة غير نمو من مليونين لأربعة ملايين. اذكر الأساس دائمًا.",
          ],
          en: [
            "“Average income rose” may mean one rich person got richer while the median stayed flat. Always ask: mean or median? What spread? How many observations? Did sample composition change?",
            "A percentage without a base misleads: 100% growth from two to four customers differs from two to four million. Always state the base.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "before = [3, 4, 4, 5, 6, 20]\nafter = [3, 4, 4, 5, 6, 40]\nimport statistics as st\nprint(round(st.mean(before), 2), st.median(before))\nprint(round(st.mean(after), 2), st.median(after))",
          explanation: {
            ar: "المتوسط ارتفع والوسيط ثابت.",
            en: "Mean rose while median stayed flat.",
          },
          expectedOutput: "7 4.5\n10.33 4.5",
        },
        table: {
          title: {
            ar: "قرار: أي ملخص؟",
            en: "Decision: which summary?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["دخل أو مبيعات ملتوية", "وسيط وIQR", "مقاومة الشواذ"],
              cellsEn: [
                "Skewed income or sales",
                "Median and IQR",
                "Outlier resistance",
              ],
            },
            {
              cellsAr: [
                "توزيع متماثل بلا شواذ",
                "متوسط وانحراف",
                "يستعمل كل القيم",
              ],
              cellsEn: [
                "Symmetric, no outliers",
                "Mean and deviation",
                "Uses all values",
              ],
            },
            {
              cellsAr: ["زمن توصيل وتجربة سيئة", "مئوي 90", "يصف الذيل المؤلم"],
              cellsEn: [
                "Delivery time, bad experience",
                "90th percentile",
                "Describes painful tail",
              ],
            },
            {
              cellsAr: ["أكثر منتج مبيعًا", "منوال أو عدّ", "تكرار لا قيمة"],
              cellsEn: [
                "Best-selling product",
                "Mode or count",
                "Frequency, not value",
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
          ar: "متوسط وحيد لبيانات ملتوية",
          en: "Lone mean for skewed data",
        },
        body: {
          ar: "يصف شخصًا غير موجود؛ أضف الوسيط والانتشار.",
          en: "It describes a person who does not exist; add median and spread.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "انحراف بلا مقارنة بالمتوسط",
          en: "Deviation without mean context",
        },
        body: {
          ar: "رقم الانتشار وحده لا يقول إن كان التقلب كبيرًا نسبيًا.",
          en: "Spread alone does not say whether volatility is relatively large.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسبة نمو بلا أساس",
          en: "Growth percentage without base",
        },
        body: {
          ar: "100% من 2 غيرها من مليونين؛ اذكر الأساس.",
          en: "100% from 2 differs from two million; state the base.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: وسيط",
          en: "Exercise 1: median",
        },
        prompt: {
          ar: "احسب وسيط [5, 1, 9, 3].",
          en: "Compute median of [5, 1, 9, 3].",
        },
        requirements: {
          ar: ["statistics.median."],
          en: ["statistics.median."],
        },
        hint: {
          ar: "الفرز أولًا ذهنيًا.",
          en: "Sort mentally first.",
        },
        solution: {
          language: "python",
          code: "import statistics as st\n\nprint(st.median([5, 1, 9, 3]))",
          explanation: {
            ar: "الوسط بين 3 و5 هو 4.0.",
            en: "Middle between 3 and 5 is 4.0.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: مدى",
          en: "Exercise 2: range",
        },
        prompt: {
          ar: "احسب مدى [10, 25, 7, 40].",
          en: "Compute range of [10, 25, 7, 40].",
        },
        requirements: {
          ar: ["أكبر ناقص أصغر."],
          en: ["Max minus min."],
        },
        hint: {
          ar: "max وmin.",
          en: "max and min.",
        },
        solution: {
          language: "python",
          code: "values = [10, 25, 7, 40]\nprint(max(values) - min(values))",
          explanation: {
            ar: "المدى 33.",
            en: "Range is 33.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الوسيط أصدق مع الالتواء والشواذ.",
      "الانتشار نصف القصة مع المركز.",
      "شكل التوزيع يختار الأدوات.",
      "المئوي 90 يصف التجربة السيئة الشائعة.",
      "كل نسبة تحتاج أساسًا.",
    ],
    takeawaysEn: [
      "Median is honester with skew and outliers.",
      "Spread is half the story alongside centre.",
      "Distribution shape chooses the tools.",
      "90th percentile describes common bad experience.",
      "Every percentage needs a base.",
    ],
    glossary: [
      {
        term: "Mean",
        termAr: "متوسط حسابي",
        definition: {
          ar: "المجموع على العدد.",
          en: "Sum over count.",
        },
      },
      {
        term: "Standard deviation",
        termAr: "انحراف معياري",
        definition: {
          ar: "البعد النموذجي عن المتوسط.",
          en: "Typical distance from the mean.",
        },
      },
      {
        term: "Quartile",
        termAr: "ربيع",
        definition: {
          ar: "قيمة تقسم البيانات أرباعًا.",
          en: "Value splitting data into quarters.",
        },
      },
      {
        term: "Skewness",
        termAr: "التواء",
        definition: {
          ar: "عدم تماثل التوزيع بذيل طويل.",
          en: "Asymmetry with a long tail.",
        },
      },
      {
        term: "Percentile",
        termAr: "مئوي",
        definition: {
          ar: "قيمة يقع تحتها نسبة من البيانات.",
          en: "Value below which a percentage falls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — mean vs median under skew\nimport statistics as st\n\nincome = [3, 4, 4, 5, 6, 40]\nprint(round(st.mean(income), 2))\nprint(st.median(income))",
    quiz: [
      {
        questionAr: "متوسط الدخل ضعف الوسيط. التفسير الأرجح؟",
        questionEn: "Mean income is double the median. Likeliest reading?",
        optionsAr: [
          "توزيع متماثل",
          "التواء يمينًا بأغنياء قلة",
          "خطأ حتمي",
          "لا دخل لأحد",
        ],
        optionsEn: [
          "Symmetric distribution",
          "Right skew from a few rich",
          "Certain error",
          "Nobody has income",
        ],
        answer: 1,
        explanationAr: "الذيل الكبير يسحب المتوسط.",
        explanationEn: "The large tail pulls the mean.",
      },
      {
        questionAr: "زمن توصيل متوسطه جيد لكن شكاوى كثيرة. مؤشر فحص؟",
        questionEn: "Mean delivery time fine but many complaints. Check?",
        optionsAr: [
          "المنوال",
          "عدد المنتجات",
          "المئوي 90 لزمن التوصيل",
          "لون التطبيق",
        ],
        optionsEn: [
          "Mode",
          "Product count",
          "90th percentile of delivery time",
          "App colour",
        ],
        answer: 2,
        explanationAr: "الذيل المؤلم يختبئ خلف المتوسط.",
        explanationEn: "The painful tail hides behind the mean.",
      },
      {
        questionAr: "نمو عملاء 100% من 2 إلى 4 يُعرض كإنجاز ضخم. الخلل؟",
        questionEn: "100% customer growth from 2 to 4 shown as huge. Flaw?",
        optionsAr: [
          "النسبة خاطئة حسابيًا",
          "العملاء كثيرون",
          "لا خلل",
          "غياب الأساس الصغير",
        ],
        optionsEn: [
          "Percentage miscalculated",
          "Too many customers",
          "No flaw",
          "Missing small base",
        ],
        answer: 3,
        explanationAr: "النسبة صحيحة والسياق مضلل.",
        explanationEn: "Percentage is right; context misleads.",
      },
      {
        questionAr: "انحراف معياري 10 ومتوسط 1000. التقلب النسبي؟",
        questionEn: "Deviation 10, mean 1000. Relative volatility?",
        optionsAr: ["ضئيل نسبيًا", "هائل", "مستحيل", "يساوي المتوسط"],
        optionsEn: ["Relatively tiny", "Huge", "Impossible", "Equals mean"],
        answer: 0,
        explanationAr: "قارن الانتشار بالمركز.",
        explanationEn: "Compare spread to centre.",
      },
    ],
  },
  {
    slug: "data-visualization-honest-charts",
    titleAr:
      "تصور البيانات (Data Visualization): رسوم صادقة تختارها بالسؤال لا بالزخرفة",
    titleEn:
      "Data visualization: honest charts chosen by the question, not decoration",
    summaryAr:
      "اختيار الرسم بالسؤال: أعمدة وخطوط وتشتت ومدرج تكراري، ومحاور صادقة وعناوين تقول الرسالة، بـmatplotlib وجداول البيانات.",
    summaryEn:
      "Choosing charts by question: bars, lines, scatter, and histograms, with honest axes and titles stating the message, using matplotlib and spreadsheets.",
    duration: "90 دقيقة",
    source: "https://matplotlib.org/stable/plot_types/index.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الإحصاء الوصفي والتوزيعات (Descriptive Statistics): مركز وانتشار وشكل بلا خداع». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 7 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Descriptive statistics and distributions: centre, spread, and shape without deception”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 7 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "اختيار نوع رسم مناسب لسؤال ومقارنة.",
      "رسم أعمدة وخط وتشتت بـmatplotlib وحفظها.",
      "كشف محور مقطوع ومقياس مضلل وإصلاحه.",
      "كتابة عنوان رسالة ووسم محاور ووحدات.",
      "اختيار ألوان ميسرة لعمى الألوان.",
    ],
    objectivesEn: [
      "Choose a chart type fitting the question and comparison.",
      "Draw bar, line, and scatter charts with matplotlib and save them.",
      "Spot truncated axes and misleading scales and fix them.",
      "Write a message title and label axes and units.",
      "Choose colour-blind friendly colours.",
    ],
    explanationAr: [
      "الرسم (Chart) ترجمة بصرية لعلاقة: أعمدة للمقارنة بين فئات، وخط للزمن، وتشتت لعلاقة متغيرين، ومدرج تكراري (Histogram) لشكل توزيع. اختيار خاطئ يخفي الرسالة ولو كان جميلًا.",
      "matplotlib مكتبة رسم Python. نرسم ثم نوسم المحاور والعنوان ثم نحفظ PNG. في جدول البيانات: حدّد البيانات ثم إدراج رسم؛ المنطق نفسه.",
      "المحور المقطوع (Truncated Axis) يبدأ من غير الصفر فيضخّم فروق الأعمدة بصريًا. للأعمدة ابدأ من صفر دائمًا؛ للخطوط الزمنية قد يبرر التركيز مع تنبيه واضح.",
      "العنوان الجيد يقول الرسالة: «مبيعات القاهرة ضعف الجيزة» لا «رسم المبيعات». ووسم الوحدة والفترة والمصدر يجعل الرسم قابلًا للتحقق لا للإعجاب فقط.",
    ],
    explanationEn: [
      "A chart visually translates a relationship: bars compare categories, lines show time, scatter shows two-variable relations, histograms show distribution shape. The wrong choice hides the message however pretty.",
      "matplotlib is Python's plotting library. Draw, label axes and title, save PNG. In a spreadsheet: select data, insert chart; same logic.",
      "A truncated axis starting above zero visually exaggerates bar differences. Bars always start at zero; time lines may justify focus with a clear note.",
      "A good title states the message: “Cairo sales double Giza” not “Sales chart”. Unit, period, and source labels make a chart verifiable, not just admirable.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "رسم أعمدة يقارن مدينتين ويحفظ صورة.",
            "شرح الأسطر بالترتيب: (1) Agg محرك رسم بلا نافذة مناسب للحفظ. (2) pyplot واجهة الرسم واختصارها plt. (3) bar ترسم أعمدة: فئات ثم قيم. (4) title عنوان الرسالة وylabel وسم المحور والوحدة. (5) savefig تحفظ صورة وprint تؤكد.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A bar chart comparing two cities, saved as an image.",
            "Line by line: (1) Agg is a no-window backend for saving. (2) pyplot is the plotting interface, shortened to plt. (3) bar draws bars: categories then values. (4) title is the message; ylabel labels axis and unit. (5) savefig saves the image; print confirms.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\nplt.bar(["Cairo", "Giza"], [270, 90])\nplt.title("Cairo sales triple Giza")\nplt.ylabel("Sales (thousand EGP)")\nplt.savefig("sales.png")\nprint("saved sales.png")',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "saved sales.png",
        },
      },
      {
        title: {
          ar: "خط زمني وتشتت ومدرج",
          en: "Time line, scatter, and histogram",
        },
        paragraphs: {
          ar: [
            "الخط يصل نقاطًا زمنية مرتبة فيُظهر اتجاهًا وموسمية. التشتت نقطة لكل مشاهدة فيُظهر علاقة إعلان ومبيعات مع شواذها. المدرج أعمدة فئات رقمية متصلة تُظهر شكل التوزيع والتواءه.",
            "لا تصل نقاط فئات غير مرتبة بخط؛ الخط يوحي باستمرارية غير موجودة بين مدن مثلًا.",
          ],
          en: [
            "A line connects ordered time points showing trend and seasonality. Scatter plots one point per observation showing ad-sales relation with outliers. A histogram bins numeric ranges showing distribution shape and skew.",
            "Never connect unordered categories with a line; it implies continuity that does not exist between cities.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\ndays = [1, 2, 3, 4]\nsales = [120, 150, 90, 200]\nplt.plot(days, sales, marker="o")\nplt.xlabel("Day")\nplt.ylabel("Sales")\nplt.savefig("trend.png")\nprint("saved trend.png")',
          explanation: {
            ar: "خط زمني بنقاط ظاهرة.",
            en: "Time line with visible points.",
          },
          expectedOutput: "saved trend.png",
        },
      },
      {
        title: {
          ar: "ألوان وإتاحة وصدق بصري",
          en: "Colour, accessibility, and visual honesty",
        },
        paragraphs: {
          ar: [
            "استخدم لونًا واحدًا مميزًا للرسالة ورماديًا للباقي، وتجنب الأحمر والأخضر وحدهما للتمييز لعمى الألوان؛ أضف وسومًا مباشرة على الأعمدة بدل مفتاح بعيد.",
            "الفطيرة (Pie) تضعف مقارنة الزوايا؛ أعمدة مرتبة أوضح غالبًا. وثلاثي الأبعاد زخرفة تشوّه القيم؛ تجنبه في التقارير المهنية.",
          ],
          en: [
            "Use one accent colour for the message and grey for the rest; avoid red-green alone for colour blindness; label bars directly instead of a distant legend.",
            "Pies weaken angle comparison; sorted bars are usually clearer. 3D decoration distorts values; avoid it in professional reports.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'cities = ["Cairo", "Giza", "Alex"]\nsales = [270, 90, 180]\norder = sorted(zip(sales, cities), reverse=True)\nprint([c for s, c in order])',
          explanation: {
            ar: "فرز تنازلي قبل رسم الأعمدة.",
            en: "Sorting descending before bar chart.",
          },
          expectedOutput: "['Cairo', 'Alex', 'Giza']",
        },
        table: {
          title: {
            ar: "قرار: أي رسم؟",
            en: "Decision: which chart?",
          },
          headers: {
            ar: ["السؤال", "الرسم", "لماذا"],
            en: ["Question", "Chart", "Why"],
          },
          rows: [
            {
              cellsAr: ["مقارنة مدن", "أعمدة مرتبة", "طول يقارن بدقة"],
              cellsEn: [
                "Compare cities",
                "Sorted bars",
                "Length compares precisely",
              ],
            },
            {
              cellsAr: ["اتجاه عبر أشهر", "خط زمني", "استمرارية واتجاه"],
              cellsEn: [
                "Trend over months",
                "Time line",
                "Continuity and trend",
              ],
            },
            {
              cellsAr: ["علاقة إعلان بمبيعات", "تشتت", "نقطة لكل مشاهدة"],
              cellsEn: [
                "Ads vs sales relation",
                "Scatter",
                "Point per observation",
              ],
            },
            {
              cellsAr: ["شكل توزيع دخل", "مدرج تكراري", "التواء وشواذ"],
              cellsEn: [
                "Income distribution shape",
                "Histogram",
                "Skew and outliers",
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
          ar: "أعمدة تبدأ من غير الصفر",
          en: "Bars starting above zero",
        },
        body: {
          ar: "تضخيم بصري للفروق؛ ابدأ من صفر.",
          en: "Visual exaggeration; start at zero.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خط بين فئات غير مرتبة",
          en: "Line across unordered categories",
        },
        body: {
          ar: "يوحي باستمرارية وهمية بين مدن.",
          en: "Implies fake continuity between cities.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عنوان وصفي بلا رسالة",
          en: "Descriptive title, no message",
        },
        body: {
          ar: "القارئ يخمّن؛ قل الاستنتاج في العنوان.",
          en: "Reader guesses; state the conclusion in the title.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: اختيار رسم",
          en: "Exercise 1: chart choice",
        },
        prompt: {
          ar: "اختر رسمًا لعلاقة ساعات مذاكرة ودرجات وبرّر بجملة.",
          en: "Choose a chart for study hours vs grades; justify in one sentence.",
        },
        requirements: {
          ar: ["نوع وسبب."],
          en: ["Type and reason."],
        },
        hint: {
          ar: "متغيران رقميان.",
          en: "Two numeric variables.",
        },
        solution: {
          language: "text",
          code: "رسم تشتت: نقطة لكل طالب تُظهر العلاقة والشواذ بين الساعات والدرجة.",
          explanation: {
            ar: "تشتت لعلاقة متغيرين رقميين.",
            en: "Scatter for two numeric variables.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عنوان رسالة",
          en: "Exercise 2: message title",
        },
        prompt: {
          ar: "حوّل عنوان «المبيعات» لرسالة إن كانت القاهرة 270 والجيزة 90.",
          en: "Turn title “Sales” into a message if Cairo is 270 and Giza 90.",
        },
        requirements: {
          ar: ["مقارنة رقمية واضحة."],
          en: ["Clear numeric comparison."],
        },
        hint: {
          ar: "270 ثلاثة أضعاف 90.",
          en: "270 is triple 90.",
        },
        solution: {
          language: "text",
          code: "مبيعات القاهرة (270) ثلاثة أضعاف الجيزة (90) هذا الأسبوع",
          explanation: {
            ar: "عنوان يقول الرسالة بالأرقام.",
            en: "Title stating the message with numbers.",
          },
        },
      },
    ],
    takeawaysAr: [
      "السؤال يختار الرسم لا الزخرفة.",
      "أعمدة من صفر وخط للزمن وتشتت لعلاقة.",
      "العنوان يقول الرسالة والوسوم الوحدة والفترة.",
      "لون مميز واحد ووسوم مباشرة وإتاحة.",
      "تجنب فطيرة وثلاثي أبعاد للمقارنات الدقيقة.",
    ],
    takeawaysEn: [
      "The question chooses the chart, not decoration.",
      "Bars from zero, lines for time, scatter for relations.",
      "Title states message; labels give unit and period.",
      "One accent colour, direct labels, accessibility.",
      "Avoid pies and 3D for precise comparisons.",
    ],
    glossary: [
      {
        term: "Bar chart",
        termAr: "رسم أعمدة",
        definition: {
          ar: "أعمدة بطول يمثل القيمة للمقارنة.",
          en: "Bars whose length encodes value for comparison.",
        },
      },
      {
        term: "Scatter plot",
        termAr: "رسم تشتت",
        definition: {
          ar: "نقاط لعلاقة متغيرين رقميين.",
          en: "Points for a two-numeric-variable relation.",
        },
      },
      {
        term: "Histogram",
        termAr: "مدرج تكراري",
        definition: {
          ar: "أعمدة فئات رقمية لشكل التوزيع.",
          en: "Binned bars showing distribution shape.",
        },
      },
      {
        term: "Truncated axis",
        termAr: "محور مقطوع",
        definition: {
          ar: "محور يبدأ فوق الصفر فيضخم الفروق.",
          en: "Axis starting above zero, exaggerating differences.",
        },
      },
      {
        term: "Accessibility",
        termAr: "إتاحة",
        definition: {
          ar: "تصميم يصل إليه الجميع بمن فيهم عمى الألوان.",
          en: "Design usable by everyone including colour blindness.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — honest bar chart\nimport matplotlib\nmatplotlib.use("Agg")\nimport matplotlib.pyplot as plt\n\nplt.bar(["Cairo", "Giza"], [270, 90])\nplt.title("Cairo sales triple Giza")\nplt.ylabel("Sales (thousand EGP)")\nplt.savefig("sales.png")\nprint("saved sales.png")',
    quiz: [
      {
        questionAr:
          "أعمدة مبيعات تبدأ من 80 فتبدو مدينة ضعف أخرى بفارق صغير. الخلل؟",
        questionEn:
          "Sales bars start at 80, making a small gap look double. Flaw?",
        optionsAr: [
          "ألوان كثيرة",
          "عنوان طويل",
          "محور مقطوع مضلل",
          "فرز تنازلي",
        ],
        optionsEn: [
          "Too many colours",
          "Long title",
          "Misleading truncated axis",
          "Descending sort",
        ],
        answer: 2,
        explanationAr: "الأعمدة تبدأ من صفر.",
        explanationEn: "Bars start at zero.",
      },
      {
        questionAr: "علاقة إعلان يومي بمبيعات يومية. الرسم؟",
        questionEn: "Daily ads vs daily sales relation. Chart?",
        optionsAr: ["فطيرة", "أعمدة مدن", "خريطة", "تشتت"],
        optionsEn: ["Pie", "City bars", "Map", "Scatter"],
        answer: 3,
        explanationAr: "متغيران رقميان لكل يوم.",
        explanationEn: "Two numeric variables per day.",
      },
      {
        questionAr: "عنوان «رسم بياني» فوق لوحة إدارة. الإصلاح؟",
        questionEn: "Title “Chart” on a management dashboard. Fix?",
        optionsAr: [
          "عنوان يقول الرسالة والفترة",
          "تكبير الخط فقط",
          "إضافة ألوان",
          "حذف المحاور",
        ],
        optionsEn: [
          "Title stating message and period",
          "Bigger font only",
          "More colours",
          "Remove axes",
        ],
        answer: 0,
        explanationAr: "العنوان استنتاج لا وصف.",
        explanationEn: "Title is a conclusion, not a description.",
      },
      {
        questionAr: "تمييز ربح وخسارة بالأحمر والأخضر فقط. مشكلة إتاحة؟",
        questionEn:
          "Profit/loss distinguished by red/green only. Accessibility issue?",
        optionsAr: [
          "الشاشة صغيرة",
          "عمى ألوان أحمر أخضر",
          "الملف كبير",
          "الخط عريض",
        ],
        optionsEn: [
          "Small screen",
          "Red-green colour blindness",
          "Large file",
          "Bold font",
        ],
        answer: 1,
        explanationAr: "أضف وسومًا وأشكالًا أيضًا.",
        explanationEn: "Add labels and shapes too.",
      },
    ],
  },
];
