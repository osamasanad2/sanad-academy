import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit1Part1Lessons: CourseLesson[] = [
  {
    slug: "what-is-data-and-a-chart",
    titleAr:
      "ما البيانات (Data) وما الرسم البياني (Chart)؟ من سؤال بسيط إلى أول صورة",
    titleEn:
      "What is data and what is a chart? From a simple question to your first picture",
    summaryAr:
      "بداية من الصفر تمامًا: البيانات حقائق مسجلة، والرسم البياني صورة منظمة لها تجيب عن سؤال. تتعلم الصف والعمود والقيمة والفئة، وترسم أول أعمدة نصية بيدك قبل أي مكتبة.",
    summaryEn:
      "A true zero start: data are recorded facts and a chart is an organized picture of them answering a question. Learn row, column, value, and category, and draw your first text bars by hand before any library.",
    duration: "75 دقيقة",
    source: "https://matplotlib.org/stable/tutorials/pyplot.html",
    prerequisitesAr: [
      "لا متطلب سابق: كورس من الصفر تمامًا، لا برمجة ولا إحصاء مسبقًا.",
      "موضع الكورس: تحليل وهندسة البيانات، قبل علوم البيانات وذكاء الأعمال.",
    ],
    prerequisitesEn: [
      "No prerequisite: a true zero course, no prior programming or statistics.",
      "Course placement: data analysis and engineering, before data science and business intelligence.",
    ],
    objectivesAr: [
      "تعريف البيانات والرسم البياني بكلماتك",
      "تمييز الصف والعمود والقيمة والفئة في جدول",
      "صياغة سؤال واحد واضح قبل الرسم",
      "رسم أعمدة نصية من قائمتين في Python",
      "قراءة رسم: ماذا يقول وما لا يقوله؟",
    ],
    objectivesEn: [
      "Define data and chart in your own words",
      "Tell row, column, value, and category apart in a table",
      "Write one clear question before charting",
      "Draw text bars from two Python lists",
      "Read a chart: what it says and does not say",
    ],
    explanationAr: [
      "البيانات (Data) حقائق مسجلة: أرقام أو كلمات أو تواريخ، مثل مبيعات كل يوم. وحدها في جدول طويل يصعب مقارنتها، لأن العين تقرأ الأرقام واحدًا واحدًا.",
      "الرسم البياني (Chart) صورة منظمة تحول القيم إلى أطوال أو مواضع أو ألوان تراها العين دفعة واحدة. تصور البيانات (Data Visualization) هو هذا التحويل كله: من جدول خام إلى صورة تجيب عن سؤال وتدعم قرارًا.",
      "الجدول يتكون من صفوف (Rows) كل صف سجل واحد كيوم أو منتج، وأعمدة (Columns) كل عمود صفة واحدة كالتاريخ أو المبيعات، وقيمة (Value) هي الخلية عند تقاطعهما. الفئة (Category) اسم مجموعة مثل «قهوة» أو «شاي».",
      "كل رسم جيد يبدأ بسؤال: «أي منتج باع أكثر؟» لا «ارسم كل شيء». السؤال يختار البيانات ونوع الرسم، وبدونه تحصل على صورة جميلة لا تقول شيئًا. غيّر قيمة واحدة في المثال ولاحظ كيف يتغير طول العمود.",
    ],
    explanationEn: [
      "Data are recorded facts: numbers, words, or dates, such as each day's sales. Alone in a long table they are hard to compare because the eye reads numbers one by one.",
      "A chart is an organized picture turning values into lengths, positions, or colors the eye sees at once. Data visualization is that whole conversion: from a raw table to a picture answering a question and supporting a decision.",
      "A table has rows—each one record such as a day or product—and columns—each one attribute such as date or sales; a value is the cell where they meet. A category is a group name such as Coffee or Tea.",
      "Every good chart starts with a question: 'Which product sold most?' not 'draw everything.' The question chooses the data and chart type; without it you get a pretty picture saying nothing. Change one value in the example and watch the bar length change.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أعمدة من علامات #",
          en: "Start here: easy example first — bars made of # marks",
        },
        paragraphs: {
          ar: [
            "قبل أي مكتبة، ارسم بعلامات #: كل علامة تمثل وحدة مبيعات واحدة. هكذا ترى الفكرة نفسها: قيمة أكبر تعني عمودًا أطول.",
            "انسخ المثال وشغّله كما هو، ثم غيّر الرقم 8 إلى 3 ولاحظ قصر عمود القهوة.",
          ],
          en: [
            "Before any library, draw with # marks: each mark is one sales unit. You see the idea itself: a bigger value means a longer bar.",
            "Copy and run the example as-is, then change 8 to 3 and watch the Coffee bar shrink.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'products = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfor name, value in zip(products, sales):\n    print(name, "#" * value, value)',
          explanation: {
            ar: "(1) products قائمة أسماء الفئات بين قوسين مربعين. (2) sales قائمة القيم بنفس الترتيب: 8 للقهوة. (3) for تكرر مرة لكل زوج، وzip يجمع الاسم مع قيمته. (4) print تطبع الاسم ثم # مكررة بعدد القيمة ثم الرقم نفسه.",
            en: "(1) products is a list of category names in square brackets. (2) sales is the values list in the same order: 8 for Coffee. (3) for repeats once per pair and zip pairs name with value. (4) print shows the name, then # repeated value times, then the number.",
          },
          expectedOutput: "Coffee ######## 8\nTea ##### 5\nJuice ###### 6",
        },
        table: {
          title: {
            ar: "قرار: ماذا أرسم أولًا؟",
            en: "Decision: what do I draw first?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "أقارن فئات (منتجات)",
                "أعمدة (Bar Chart)",
                "الطول يقارن بوضوح",
              ],
              cellsEn: [
                "Compare categories (products)",
                "Bar chart",
                "Length compares clearly",
              ],
            },
            {
              cellsAr: [
                "أرى تغيرًا عبر الزمن",
                "خط (Line Chart)",
                "الخط يصل النقاط بالترتيب",
              ],
              cellsEn: [
                "See change over time",
                "Line chart",
                "The line connects points in order",
              ],
            },
            {
              cellsAr: [
                "أرى علاقة رقمين",
                "نقاط مبعثرة (Scatter)",
                "كل نقطة زوج قيم",
              ],
              cellsEn: [
                "See a relation of two numbers",
                "Scatter plot",
                "Each point is a value pair",
              ],
            },
            {
              cellsAr: [
                "أرى حصة من كل",
                "أعمدة أو دائرة صغيرة",
                "الحصة تحتاج كلًا واضحًا",
              ],
              cellsEn: [
                "See a share of a whole",
                "Bars or a small pie",
                "A share needs a clear whole",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "من جدول إلى سؤال إلى رسم",
          en: "From table to question to chart",
        },
        paragraphs: {
          ar: [
            "الخطوات دائمًا: سؤال، ثم بيانات تجيبه، ثم رسم يناسب نوع البيانات، ثم قراءة صادقة. تخطي السؤال هو أشهر سبب لرسوم بلا معنى.",
            "لاحظ أن الرسم أجاب «القهوة أكثر» لكنه لا يقول لماذا، ولا هل الربح أعلى؛ الرسم يصف ولا يفسر السبب وحده.",
          ],
          en: [
            "The steps are always: question, data answering it, a chart fitting the data type, then an honest reading. Skipping the question is the commonest cause of meaningless charts.",
            "Notice the chart answered 'Coffee is most' but not why, nor whether profit is higher; a chart describes and does not alone explain causes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'question = "Which product sold most?"\nbest = max(zip(sales, products))\nprint(question)\nprint("Answer:", best[1], "with", best[0])',
          explanation: {
            ar: "(1) question نص السؤال الذي يقود الرسم. (2) zip يزاوج القيمة مع الاسم وmax تختار الزوج الأكبر قيمة. (3) print تطبع السؤال. (4) best[1] الاسم وbest[0] الرقم، لأن العد يبدأ من صفر.",
            en: "(1) question is the text guiding the chart. (2) zip pairs value with name and max picks the largest-value pair. (3) print shows the question. (4) best[1] is the name and best[0] the number, because counting starts at zero.",
          },
          expectedOutput: "Which product sold most?\nAnswer: Coffee with 8",
        },
      },
      {
        title: {
          ar: "قراءة رسم في ثلاث خطوات",
          en: "Reading a chart in three steps",
        },
        paragraphs: {
          ar: [
            "اقرأ العنوان أولًا لتعرف السؤال، ثم المحاور والوحدات لتعرف ماذا تقيس الأطوال، ثم قارن الأعمدة واكتب جملة واحدة بالنتيجة.",
            "إذا غاب العنوان أو الوحدة فالرسم ناقص مهما كان جميلًا؛ اسأل: مبيعات بماذا؟ قطع أم جنيهات؟ وفي أي فترة؟",
          ],
          en: [
            "Read the title first to know the question, then axes and units to know what lengths measure, then compare bars and write one sentence with the result.",
            "If title or unit is missing the chart is incomplete however pretty; ask: sales in what—items or money? Over which period?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'total = sum(sales)\nshare = sales[0] / total * 100\nprint("Total:", total)\nprint(f"Coffee share: {share:.0f}%")',
          explanation: {
            ar: "(1) sum تجمع القيم الثلاث. (2) نقسم مبيعات القهوة على المجموع ونضرب في 100 لنحصل على نسبة مئوية. (3) print تعرض المجموع. (4) f-string تضع النسبة داخل النص و:.0f تعني بلا منازل عشرية.",
            en: "(1) sum adds the three values. (2) We divide Coffee sales by the total and multiply by 100 for a percentage. (3) print shows the total. (4) The f-string embeds the share and :.0f means no decimal places.",
          },
          expectedOutput: "Total: 19\nCoffee share: 42%",
        },
      },
      {
        title: {
          ar: "من سؤال إلى رقم إلى صورة: مثال مبيعات أسبوع",
          en: "From question to number to picture: a week of sales",
        },
        paragraphs: {
          ar: [
            "بيانات أرقام ووصف مسجل لشيء، ورسم بياني تحويل بصري يجعل نمطًا يرى في ثانية بدل قراءة جدول. ابدأ دائمًا بسؤال: أي يوم باع أكثر؟ ثم بيانات تجيب، ثم رسم يناسب سؤال مقارنة. في الكود مبيعات أسبوع وحساب أعلى يوم ومتوسط؛ رسم أعمدة لهذه بيانات يجعل ذروة نهاية أسبوع قفزة عين. رسم بلا سؤال زخرفة، وسؤال بلا بيانات رأي.",
            "وكل رسم ادعاء بصري مسؤول: عنوان يقول نتيجة، ومحاور بتسميات ووحدات، ومصدر وتاريخ. واسأل قبل تصديق أي رسم: من جمع بيانات؟ وما مستبعد؟ وهل مقياس يبدأ صفرًا حيث يلزم؟ عادة نقد هادئة تحميك من رسوم تسويقية مضللة وتصنع رسومك جديرة ثقة. أول مهارة تصور ليست مكتبة بل سؤال دقيق وبيانات صادقة.",
          ],
          en: [
            "Data is recorded numbers and description of something, and a chart is a visual transformation making a pattern seen in a second instead of reading a table. Always start with a question: which day sold most? Then data answering, then a chart suiting a comparison question. In the code, a week of sales calculating top day and average; a bar chart of this data makes the weekend peak an eye jump. A chart without a question is decoration, and a question without data is opinion.",
            "Every chart is a responsible visual claim: a title stating a result, axes with labels and units, source and date. Ask before believing any chart: who collected the data? What is excluded? Does the scale start at zero where needed? A calm critical habit protects you from misleading marketing charts and makes your charts trustworthy. The first visualization skill is not a library but a precise question and honest data.",
          ],
        },
        code: {
          language: "python",
          snippet: "sales = {\"Mon\": 42, \"Tue\": 38, \"Wed\": 45, \"Thu\": 51,\n         \"Fri\": 78, \"Sat\": 96, \"Sun\": 64}  # orders per day\nbest = max(sales, key=sales.get)\nprint(\"best day:\", best, sales[best], \"orders\")\nprint(\"daily average:\", round(sum(sales.values())/len(sales), 1))\nprint(\"weekend share:\", f\"{(sales['Sat']+sales['Sun'])/sum(sales.values()):.0%}\")",
          explanation: {
            ar: "سؤال أعلى يوم يجاب من بيانات أسبوع برقم ومتوسط وحصة نهاية أسبوع، ورسم أعمدة يجعل ذروة سبت مرئية فورًا.",
            en: "The top-day question is answered from a week of data with a number, average, and weekend share, and a bar chart makes Saturday's peak instantly visible.",
          },
          expectedOutput: "best day: Sat 96 orders\ndaily average: 59.1\nweekend share: 39%",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: الرسم قبل السؤال",
          en: "Mistake: charting before the question",
        },
        body: {
          ar: "ستحصل على صورة لا تجيب عن شيء؛ اكتب السؤال جملة واحدة أولًا.",
          en: "You get a picture answering nothing; write the question as one sentence first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خلط الوحدات",
          en: "Mistake: mixing units",
        },
        body: {
          ar: "قطع وجنيهات في عمود واحد مقارنة كاذبة؛ وحّد الوحدة أو افصل الرسم.",
          en: "Items and money in one bar is a false comparison; unify the unit or split the chart.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ادعاء سبب من وصف",
          en: "Mistake: claiming cause from description",
        },
        body: {
          ar: "الأعلى مبيعًا لا يعني أن الإعلان سببه؛ الرسم يصف والسبب يحتاج دليلًا آخر.",
          en: "Top seller does not mean ads caused it; charts describe, causes need other evidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أعمدة فاكهة",
          en: "Fruit bars",
        },
        prompt: {
          ar: "ارسم أعمدة نصية لمبيعات: تفاح 4، موز 9، برتقال 6، واطبع الأعلى.",
          en: "Draw text bars for sales: Apple 4, Banana 9, Orange 6, and print the top one.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'names = ["Apple", "Banana", "Orange"]\nvalues = [4, 9, 6]\nfor n, v in zip(names, values):\n    print(n, "#" * v, v)\nprint("Top:", max(zip(values, names))[1])',
          explanation: {
            ar: "القائمتان بنفس الترتيب، والحلقة تطبع عمودًا لكل فاكهة، وmax تختار الأعلى.",
            en: "Both lists share order, the loop prints a bar per fruit, and max picks the top.",
          },
        },
      },
      {
        title: {
          ar: "سؤال وقراءة",
          en: "Question and reading",
        },
        prompt: {
          ar: "اكتب سؤالًا لبيانات درجات خمسة طلاب، واحسب المتوسط واطبعه.",
          en: "Write a question for five students' grades, compute the mean, and print it.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'grades = [70, 85, 90, 60, 95]\nprint("What is the average grade?")\nprint("Average:", sum(grades) / len(grades))',
          explanation: {
            ar: "sum تجمع الدرجات وlen تعدها والقسمة تعطي المتوسط 80.0.",
            en: "sum adds grades, len counts them, division gives the mean 80.0.",
          },
        },
      },
    ],
    takeawaysAr: [
      "البيانات حقائق مسجلة والرسم صورة تجيب عن سؤال",
      "صف سجل وعمود صفة وقيمة خلية وفئة مجموعة",
      "السؤال أولًا ثم البيانات ثم نوع الرسم ثم القراءة",
      "الرسم يصف ولا يثبت السبب وحده",
    ],
    takeawaysEn: [
      "Data are recorded facts; a chart is a picture answering a question",
      "Row is a record, column an attribute, value a cell, category a group",
      "Question first, then data, chart type, and reading",
      "A chart describes; it does not alone prove cause",
    ],
    glossary: [
      {
        term: "Data",
        termAr: "البيانات",
        definition: {
          ar: "حقائق مسجلة: أرقام وكلمات وتواريخ.",
          en: "Recorded facts: numbers, words, and dates.",
        },
      },
      {
        term: "Chart",
        termAr: "الرسم البياني",
        definition: {
          ar: "صورة منظمة تحول القيم إلى أطوال ومواضع وألوان.",
          en: "An organized picture turning values into lengths, positions, and colors.",
        },
      },
      {
        term: "Category",
        termAr: "الفئة",
        definition: {
          ar: "اسم مجموعة مثل منتج أو مدينة.",
          en: "A group name such as a product or city.",
        },
      },
      {
        term: "Value",
        termAr: "القيمة",
        definition: {
          ar: "الرقم أو النص في خلية واحدة.",
          en: "The number or text in one cell.",
        },
      },
    ],
    code: 'products = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfor name, value in zip(products, sales):\n    print(name, "#" * value, value)',
    quiz: [
      {
        questionAr: "ما أول خطوة قبل رسم أي بيانات؟",
        questionEn: "What is the first step before charting any data?",
        optionsAr: [
          "كتابة سؤال واضح يجيب عنه الرسم",
          "اختيار ألوان جميلة",
          "حذف القيم الصغيرة",
          "تكبير الخط",
        ],
        optionsEn: [
          "Write a clear question the chart answers",
          "Pick pretty colors",
          "Delete small values",
          "Enlarge the font",
        ],
        answer: 0,
        explanationAr: "السؤال يختار البيانات ونوع الرسم.",
        explanationEn: "The question chooses data and chart type.",
      },
      {
        questionAr: "في جدول مبيعات، الصف الواحد يمثل غالبًا:",
        questionEn: "In a sales table, one row usually represents:",
        optionsAr: [
          "صفة واحدة كالسعر",
          "سجلًا واحدًا كيوم أو منتج",
          "العنوان فقط",
          "المجموع الكلي",
        ],
        optionsEn: [
          "One attribute such as price",
          "One record such as a day or product",
          "Only the title",
          "The grand total",
        ],
        answer: 1,
        explanationAr: "الصف سجل والعمود صفة.",
        explanationEn: "Row is a record, column an attribute.",
      },
      {
        questionAr: "رسم أظهر القهوة الأعلى مبيعًا. ماذا نستنتج بأمان؟",
        questionEn:
          "A chart shows Coffee selling most. What can we safely conclude?",
        optionsAr: [
          "الإعلان سبب تفوقها حتمًا",
          "ربحها الأعلى حتمًا",
          "القهوة باعت أكثر في هذه البيانات والفترة",
          "ستبقى الأعلى دائمًا",
        ],
        optionsEn: [
          "Ads certainly caused it",
          "Its profit is certainly highest",
          "Coffee sold most in this data and period",
          "It will always stay top",
        ],
        answer: 2,
        explanationAr: "الرسم يصف هذه البيانات فقط.",
        explanationEn: "The chart describes only this data.",
      },
      {
        questionAr: "أي رسم يناسب مقارنة مبيعات منتجات؟",
        questionEn: "Which chart fits comparing product sales?",
        optionsAr: ["خط عبر الزمن", "خريطة", "سحابة كلمات", "أعمدة"],
        optionsEn: ["A time line", "A map", "A word cloud", "Bars"],
        answer: 3,
        explanationAr: "الأطوال تقارن الفئات بوضوح.",
        explanationEn: "Lengths compare categories clearly.",
      },
    ],
  },
  {
    slug: "install-tools-python-matplotlib-pandas",
    titleAr: "تثبيت الأدوات (Tools): Python وMatplotlib وPandas والتحقق منها",
    titleEn:
      "Installing the tools: Python, Matplotlib, and Pandas, and verifying them",
    summaryAr:
      "تثبت Python ولغته، ومكتبة Matplotlib للرسم، ومكتبة Pandas للجداول، بأداة pip، وتتحقق بإصدارات مطبوعة قبل أول رسم حقيقي.",
    summaryEn:
      "Install Python, the Matplotlib charting library, and the Pandas table library with pip, and verify with printed versions before your first real chart.",
    duration: "85 دقيقة",
    source: "https://matplotlib.org/stable/install/index.html",
    prerequisitesAr: [
      "الدرس السابق: ما البيانات (Data) وما الرسم البياني (Chart)؟ من سؤال بسيط إلى أول صورة.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: What is data and what is a chart? From a simple question to your first picture.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "شرح ما Python والمكتبة وpip",
      "التحقق من وجود Python وإصداره",
      "تثبيت Matplotlib وPandas بـpip",
      "استيراد المكتبتين وطباعة إصداريهما",
      "تشخيص أشهر أخطاء التثبيت",
    ],
    objectivesEn: [
      "Explain Python, a library, and pip",
      "Check Python exists and its version",
      "Install Matplotlib and Pandas with pip",
      "Import both libraries and print versions",
      "Diagnose common install errors",
    ],
    explanationAr: [
      "Python لغة برمجة (Programming Language) تكتب بها أوامر يفهمها الحاسوب. المكتبة (Library) مجموعة أوامر جاهزة كتبها آخرون تستعيرها بدل بنائها من الصفر.",
      "Matplotlib مكتبة الرسم الأساسية في Python: أعمدة وخطوط ونقاط وحفظ صور. Pandas مكتبة الجداول: تقرأ ملفات CSV وتنظف وتجمع. معًا هما مطبخ هذا الكورس.",
      "pip أداة تثبيت الحزم (Package Installer) المرافقة لـPython: تكتب pip install ثم اسم المكتبة فتنزلها من الإنترنت. البيئة الافتراضية (Virtual Environment) مجلد معزول لمكتبات مشروعك حتى لا تتعارض المشاريع.",
      "القاعدة الذهبية: بعد التثبيت تحقق فورًا باستيراد المكتبة وطباعة إصدارها. الاستيراد (Import) يعني جلب المكتبة إلى ملفك بسطر import. إن طبع الإصدار فأنت جاهز.",
    ],
    explanationEn: [
      "Python is a programming language: commands a computer understands. A library is ready-made commands written by others that you borrow instead of building from scratch.",
      "Matplotlib is Python's core charting library: bars, lines, points, saving images. Pandas is the table library: reads CSV files, cleans, and aggregates. Together they are this course's kitchen.",
      "pip is the package installer bundled with Python: type pip install plus a library name and it downloads it. A virtual environment is an isolated folder for your project's libraries so projects do not clash.",
      "The golden rule: after installing, verify at once by importing the library and printing its version. Import means bringing the library into your file with an import line. If the version prints, you are ready.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هل Python موجود؟",
          en: "Start here: easy example first — is Python there?",
        },
        paragraphs: {
          ar: [
            "افتح الطرفية (Terminal) وهي نافذة تكتب فيها أوامر نصية، واكتب الأمر التالي. إن ظهر رقم إصدار فـPython مثبت.",
            "إن ظهر خطأ «غير معروف» فثبّت Python من python.org وفعّل خيار Add to PATH في ويندوز، ثم أغلق الطرفية وافتحها.",
          ],
          en: [
            "Open the terminal—the window where you type text commands—and run the command below. If a version number appears, Python is installed.",
            "If you get a 'not recognized' error, install Python from python.org, tick Add to PATH on Windows, then reopen the terminal.",
          ],
        },
        code: {
          language: "bash",
          snippet: "python --version\npython -m pip --version",
          explanation: {
            ar: "(1) python --version يطلب من Python طباعة إصداره؛ x تعني رقمًا يختلف عندك. (2) python -m pip يشغّل pip التابع لنفس Python، وهذا أضمن من pip وحده.",
            en: "(1) python --version asks Python to print its version; x differs on your machine. (2) python -m pip runs the pip belonging to that same Python, safer than pip alone.",
          },
          expectedOutput: "Python 3.12.x\npip 24.x from ... (python 3.12)",
        },
        table: {
          title: {
            ar: "قرار: أي أداة لأي مهمة؟",
            en: "Decision: which tool for which job?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "رسم أعمدة وخطوط",
                "Matplotlib",
                "مكتبة الرسم الأساسية",
              ],
              cellsEn: [
                "Draw bars and lines",
                "Matplotlib",
                "Core charting library",
              ],
            },
            {
              cellsAr: ["قراءة جدول وتنظيفه", "Pandas", "مصمم للجداول"],
              cellsEn: ["Read and clean a table", "Pandas", "Built for tables"],
            },
            {
              cellsAr: ["تثبيت مكتبة", "pip install", "أداة الحزم الرسمية"],
              cellsEn: [
                "Install a library",
                "pip install",
                "Official package tool",
              ],
            },
            {
              cellsAr: [
                "عزل مشروع عن غيره",
                "بيئة افتراضية venv",
                "مكتبات مستقلة لكل مشروع",
              ],
              cellsEn: [
                "Isolate a project",
                "venv virtual environment",
                "Separate libraries per project",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "تثبيت المكتبتين في بيئة افتراضية",
          en: "Installing both libraries in a virtual environment",
        },
        paragraphs: {
          ar: [
            "أنشئ مجلد مشروع وبيئة افتراضية داخله، فعّلها، ثم ثبّت المكتبتين. التفعيل يجعل أوامر python تشير لبيئتك المعزولة.",
            "على ويندوز أمر التفعيل .venv\\Scripts\\activate وعلى ماك ولينكس source .venv/bin/activate. علامة النجاح ظهور (.venv) أول السطر.",
          ],
          en: [
            "Create a project folder and a virtual environment inside it, activate it, then install both libraries. Activation makes python commands point to your isolated environment.",
            "On Windows activation is .venv\\Scripts\\activate; on Mac/Linux source .venv/bin/activate. Success shows (.venv) at the line start.",
          ],
        },
        code: {
          language: "bash",
          snippet:
            "python -m venv .venv\npython -m pip install matplotlib pandas\npython -m pip list",
          explanation: {
            ar: "(1) venv ينشئ مجلد .venv المعزول. (2) pip install ينزل Matplotlib وPandas واعتمادياتهما. (3) pip list يعرض المثبت لتتأكد بعينك.",
            en: "(1) venv creates the isolated .venv folder. (2) pip install downloads Matplotlib, Pandas, and their dependencies. (3) pip list shows what is installed so you can confirm.",
          },
          expectedOutput: "matplotlib  3.9.x\npandas      2.2.x",
        },
      },
      {
        title: {
          ar: "التحقق بالاستيراد وطباعة الإصدار",
          en: "Verifying by import and version print",
        },
        paragraphs: {
          ar: [
            "أنشئ ملف check.py بالأسطر التالية وشغّله بـpython check.py. اختصار plt وpd عرف متفق عليه بين المبرمجين.",
            "غيّر اسم مكتبة عمدًا لترى خطأ ModuleNotFoundError، ثم أعده؛ معرفة شكل الخطأ نصف إصلاحه.",
          ],
          en: [
            "Create check.py with the lines below and run python check.py. The plt and pd shortcuts are a shared convention among programmers.",
            "Deliberately mistype a library name to see ModuleNotFoundError, then fix it; knowing an error's shape is half its cure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib\nimport pandas as pd\nprint("matplotlib", matplotlib.__version__)\nprint("pandas", pd.__version__)\nprint("Ready to draw")',
          explanation: {
            ar: "(1) import matplotlib يجلب مكتبة الرسم. (2) as pd يعطي Pandas اسمًا قصيرًا. (3) و(4) __version__ خاصية تحمل رقم الإصدار. (5) رسالة أخيرة تؤكد أن كل شيء يعمل.",
            en: "(1) import matplotlib brings in the charting library. (2) as pd gives Pandas a short name. (3) and (4) __version__ holds the version number. (5) A final message confirms all works.",
          },
          expectedOutput: "matplotlib 3.9.x\npandas 2.2.x\nReady to draw",
        },
      },
      {
        title: {
          ar: "تحقق تثبيت بثلاثة أسطر قبل أي رسم",
          en: "Verify installation in three lines before any chart",
        },
        paragraphs: {
          ar: [
            "بيئة عمل سليمة توفر ساعات أخطاء غامضة: بايثون حديث، وبيئة افتراضية لمشروع، ومكتبتا Pandas لجداول وMatplotlib لرسم. في الكود فحص إصدارات وعمليات صغيرة بكل مكتبة؛ نجاحها يعني تثبيتًا يعمل فعلًا لا مجرد أمر بلا خطأ. سجل إصدارات في ملف متطلبات حتى يعيد غيرك إنتاج رسومك بنفس بيئة، فاختلاف إصدار قد يغير سلوكًا أو مظهرًا.",
            "ومحرر كود بدفتر تفاعلي للاستكشاف وملفات نصية للإنتاج القابل مراجعة. وافصل بيانات خام لا تعدل أبدًا عن مخرجات رسوم تولد بسكربت، فإعادة تشغيل تعيد بناء كل شيء. واختبر حفظ صورة وقراءتها. إعداد مهني صغير في بداية مشروع يمنع فوضى ملفات ورسوم لا يعرف أحد كيف صنعت بعد شهر.",
          ],
          en: [
            "A sound work environment saves hours of vague errors: modern Python, a virtual environment per project, and Pandas for tables and Matplotlib for charts. The code checks versions and small operations in each library; their success means a truly working installation, not just an error-free command. Record versions in a requirements file so others reproduce your charts in the same environment, because a version difference may change behavior or appearance.",
            "A code editor with an interactive notebook for exploration and text files for reviewable production. Separate raw data never edited from chart outputs generated by script, so rerunning rebuilds everything. Test saving and reading an image. Small professional setup at project start prevents file chaos and charts nobody knows how were made a month later.",
          ],
        },
        code: {
          language: "python",
          snippet: "import sys\nprint(\"python:\", sys.version.split()[0])\ntry:\n    import pandas, matplotlib\n    print(\"pandas:\", pandas.__version__)\n    print(\"matplotlib:\", matplotlib.__version__)\n    df = pandas.DataFrame({\"day\": [\"Sat\"], \"orders\": [96]})\n    print(df.to_string(index=False))\nexcept ImportError as e:\n    print(\"missing:\", e.name, \"-> pip install pandas matplotlib\")",
          explanation: {
            ar: "فحص إصدارات وتجربة جدول صغير يثبت بيئة رسم عاملة، ورسالة غياب مكتبة توجه تثبيتًا محددًا لا تخمينًا.",
            en: "Version checks and a small table trial prove a working charting environment, and a missing-library message directs specific installation, not guessing.",
          },
          expectedOutput: "python: 3.12.3\npandas: 2.1.4\nmatplotlib: 3.6.3\nday  orders\nSat      96",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: pip لنسخة Python أخرى",
          en: "Mistake: pip for another Python",
        },
        body: {
          ar: "استخدم python -m pip دائمًا لضمان نفس النسخة.",
          en: "Always use python -m pip to guarantee the same Python.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسيان تفعيل البيئة",
          en: "Mistake: forgetting to activate",
        },
        body: {
          ar: "بدون (.venv) تثبت في مكان آخر؛ فعّل ثم ثبّت.",
          en: "Without (.venv) you install elsewhere; activate, then install.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أسماء ملفات تحجب المكتبات",
          en: "Mistake: filenames shadowing libraries",
        },
        body: {
          ar: "لا تسمِّ ملفك pandas.py فيستورد نفسه بدل المكتبة.",
          en: "Never name your file pandas.py or it imports itself.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فحص بيئتك",
          en: "Check your environment",
        },
        prompt: {
          ar: "اكتب ملفًا يطبع إصدار Python والمكتبتين في ثلاثة أسطر.",
          en: "Write a file printing Python and both library versions in three lines.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: "import sys, matplotlib, pandas as pd\nprint(sys.version.split()[0])\nprint(matplotlib.__version__, pd.__version__)",
          explanation: {
            ar: "sys.version نص الإصدار الكامل وsplit()[0] يأخذ الرقم فقط.",
            en: "sys.version is the full version text; split()[0] takes just the number.",
          },
        },
      },
      {
        title: {
          ar: "تشخيص خطأ",
          en: "Diagnose an error",
        },
        prompt: {
          ar: "ماذا يعني ModuleNotFoundError: No module named 'panda'؟ أصلحه بسطرين.",
          en: "What does ModuleNotFoundError: No module named 'panda' mean? Fix it in two lines.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: '# The name is pandas with s, and it must be installed:\n# python -m pip install pandas\nimport pandas as pd\nprint("pandas", pd.__version__)',
          explanation: {
            ar: "الاسم الصحيح pandas بحرف s، ويجب تثبيته في البيئة المفعلة.",
            en: "The correct name is pandas with s, installed in the active environment.",
          },
        },
      },
    ],
    takeawaysAr: [
      "Python لغة والمكتبة أوامر جاهزة تستعيرها",
      "Matplotlib للرسم وPandas للجداول",
      "python -m pip يضمن التثبيت للنسخة الصحيحة",
      "تحقق دائمًا بالاستيراد وطباعة الإصدار",
    ],
    takeawaysEn: [
      "Python is the language; a library is borrowed ready commands",
      "Matplotlib draws, Pandas handles tables",
      "python -m pip installs into the right Python",
      "Always verify by importing and printing the version",
    ],
    glossary: [
      {
        term: "Library",
        termAr: "المكتبة",
        definition: {
          ar: "أوامر جاهزة كتبها آخرون تستعيرها بـimport.",
          en: "Ready commands by others, borrowed with import.",
        },
      },
      {
        term: "pip",
        termAr: "أداة تثبيت الحزم",
        definition: {
          ar: "تنزل المكتبات من الإنترنت وتثبتها.",
          en: "Downloads and installs libraries from the internet.",
        },
      },
      {
        term: "Virtual Environment",
        termAr: "البيئة الافتراضية",
        definition: {
          ar: "مجلد معزول لمكتبات مشروع واحد.",
          en: "An isolated folder for one project's libraries.",
        },
      },
      {
        term: "Import",
        termAr: "الاستيراد",
        definition: {
          ar: "جلب مكتبة إلى ملفك بسطر import.",
          en: "Bringing a library into your file with import.",
        },
      },
    ],
    code: "python --version\npython -m pip --version",
    quiz: [
      {
        questionAr: "ما وظيفة Matplotlib؟",
        questionEn: "What does Matplotlib do?",
        optionsAr: [
          "قراءة البريد",
          "رسم الرسوم البيانية",
          "تشغيل الخادم",
          "ضغط الملفات",
        ],
        optionsEn: [
          "Read email",
          "Draw charts",
          "Run a server",
          "Compress files",
        ],
        answer: 1,
        explanationAr: "هي مكتبة الرسم الأساسية.",
        explanationEn: "It is the core charting library.",
      },
      {
        questionAr: "لماذا نكتب python -m pip بدل pip وحدها؟",
        questionEn: "Why python -m pip instead of pip alone?",
        optionsAr: [
          "لأنه أسرع دائمًا",
          "لأنه بلا إنترنت",
          "لضمان التثبيت لنفس نسخة Python",
          "لأنه يرسم أيضًا",
        ],
        optionsEn: [
          "It is always faster",
          "It needs no internet",
          "To install into the same Python",
          "It also draws",
        ],
        answer: 2,
        explanationAr: "يمنع التثبيت لنسخة أخرى بالخطأ.",
        explanationEn: "It prevents installing into another Python.",
      },
      {
        questionAr: "ظهر ModuleNotFoundError عند import pandas. أول فحص؟",
        questionEn: "ModuleNotFoundError on import pandas. First check?",
        optionsAr: [
          "هل الشاشة مضيئة؟",
          "هل الملف كبير؟",
          "هل الخط عربي؟",
          "هل ثبّتّها في البيئة المفعلة والاسم صحيح؟",
        ],
        optionsEn: [
          "Is the screen bright?",
          "Is the file large?",
          "Is the font Arabic?",
          "Installed in the active environment and name correct?",
        ],
        answer: 3,
        explanationAr: "غالبًا تثبيت ناقص أو بيئة غير مفعلة أو اسم خاطئ.",
        explanationEn:
          "Usually missing install, inactive environment, or wrong name.",
      },
      {
        questionAr: "ما البيئة الافتراضية؟",
        questionEn: "What is a virtual environment?",
        optionsAr: [
          "مجلد معزول لمكتبات المشروع",
          "حاسوب سحابي",
          "نوع رسم",
          "متصفح خاص",
        ],
        optionsEn: [
          "An isolated folder for project libraries",
          "A cloud computer",
          "A chart type",
          "A special browser",
        ],
        answer: 0,
        explanationAr: "تعزل مكتبات كل مشروع عن غيره.",
        explanationEn: "It isolates each project's libraries.",
      },
    ],
  },
  {
    slug: "first-chart-matplotlib-bar",
    titleAr: "أول رسم حقيقي (First Chart): أعمدة Matplotlib وحفظها صورة",
    titleEn: "Your first real chart: Matplotlib bars saved as an image",
    summaryAr:
      "ترسم أعمدة مبيعات حقيقية بـMatplotlib مع عنوان وأسماء محاور وقيم فوق الأعمدة، وتحفظها ملف PNG تشاركه، سطرًا سطرًا.",
    summaryEn:
      "Draw real sales bars with Matplotlib—title, axis labels, values on bars—and save a shareable PNG, line by line.",
    duration: "95 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.pyplot.bar.html",
    prerequisitesAr: [
      "الدرس السابق: تثبيت الأدوات (Tools): Python وMatplotlib وPandas والتحقق منها.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Installing the tools: Python, Matplotlib, and Pandas, and verifying them.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "إنشاء شكل ومحاور بـplt.subplots",
      "رسم أعمدة بـax.bar",
      "إضافة عنوان وأسماء محاور ووحدات",
      "كتابة القيم فوق الأعمدة",
      "حفظ الرسم PNG وفتحه",
    ],
    objectivesEn: [
      "Create a figure and axes with plt.subplots",
      "Draw bars with ax.bar",
      "Add title, axis labels, and units",
      "Label values above bars",
      "Save the chart as PNG and open it",
    ],
    explanationAr: [
      "الشكل (Figure) هو اللوحة كلها، والمحاور (Axes) هي منطقة الرسم داخلها حيث تعيش الأعمدة والخطوط. plt.subplots ينشئهما معًا، وهذا الأسلوب المهني من أول يوم.",
      "المحور الأفقي (X-Axis) يحمل الفئات غالبًا، والعمودي (Y-Axis) يحمل القيم ووحدتها. بلا أسماء محاور لا يعرف القارئ ماذا تقيس الأطوال.",
      "العنوان الجيد جملة تخبر بالنتيجة أو السؤال: «مبيعات اليوم بالقطع» أوضح من «رسم بياني». أضف مصدر البيانات وتاريخها في ملاحظة صغيرة عند المشاركة.",
      "حفظ الصورة بـsavefig يجعل رسمك قابلًا للمشاركة في تقرير أو عرض. dpi تعني نقاطًا في البوصة: 150 للشاشة و300 للطباعة غالبًا.",
    ],
    explanationEn: [
      "The figure is the whole canvas; the axes are the plotting area inside where bars and lines live. plt.subplots creates both together—the professional style from day one.",
      "The horizontal x-axis usually carries categories; the vertical y-axis carries values and their unit. Without axis labels readers cannot know what lengths measure.",
      "A good title states the result or question: 'Today's sales in items' beats 'Chart'. Add data source and date in a small note when sharing.",
      "Saving with savefig makes your chart shareable in a report or slides. dpi means dots per inch: 150 for screen, 300 for print, typically.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — ثلاثة أعمدة",
          en: "Start here: easy example first — three bars",
        },
        paragraphs: {
          ar: [
            "أصغر رسم كامل: استيراد، بيانات، أعمدة، حفظ. شغّله وافتح ملف first-chart.png بجانب ملفك.",
            "غيّر قيمة الشاي من 5 إلى 12 وأعد التشغيل؛ سترى عموده يطول ويتجاوز القهوة.",
          ],
          en: [
            "The smallest complete chart: import, data, bars, save. Run it and open first-chart.png beside your file.",
            "Change Tea from 5 to 12 and rerun; its bar grows past Coffee.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfig, ax = plt.subplots()\nax.bar(products, sales)\nfig.savefig("first-chart.png")\nprint("saved first-chart.png")',
          explanation: {
            ar: "(1) نستورد جزء الرسم pyplot باسم plt. (2) و(3) الفئات وقيمها بنفس الترتيب. (4) subplots ينشئ اللوحة fig ومنطقة الرسم ax. (5) ax.bar يرسم عمودًا لكل فئة بارتفاع قيمتها. (6) savefig يحفظ صورة PNG. (7) نطبع تأكيدًا حرفيًا.",
            en: "(1) Import the pyplot drawing part as plt. (2) and (3) Categories and values in the same order. (4) subplots creates canvas fig and plot area ax. (5) ax.bar draws a bar per category at its value height. (6) savefig saves a PNG. (7) Print a literal confirmation.",
          },
          expectedOutput: "saved first-chart.png",
        },
        table: {
          title: {
            ar: "قرار: تفاصيل الرسم الأول",
            en: "Decision: first-chart details",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["مقارنة فئات", "رتّب تنازليًا", "الترتيب يظهر فورًا"],
              cellsEn: [
                "Compare categories",
                "Sort descending",
                "Ranking shows instantly",
              ],
            },
            {
              cellsAr: ["أيام أسبوع", "الترتيب الطبيعي", "الزمن له تسلسل"],
              cellsEn: ["Weekdays", "Natural order", "Time has a sequence"],
            },
            {
              cellsAr: ["مشاركة في تقرير", "PNG بـdpi=200", "وضوح بلا حجم ضخم"],
              cellsEn: [
                "Share in a report",
                "PNG at dpi=200",
                "Clear without huge size",
              ],
            },
            {
              cellsAr: ["طباعة", "PNG بـdpi=300", "حدة على الورق"],
              cellsEn: ["Print", "PNG at dpi=300", "Sharp on paper"],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "عنوان ومحاور وقيم فوق الأعمدة",
          en: "Title, axes, and values on bars",
        },
        paragraphs: {
          ar: [
            "الآن اجعل الرسم يشرح نفسه: عنوان يقول ماذا ومتى، واسم محور عمودي بالوحدة، ورقم فوق كل عمود.",
            "bar_label يكتب القيم تلقائيًا؛ لا تكتبها بيدك فتخطئ عند تغير البيانات.",
          ],
          en: [
            "Now make the chart explain itself: a title saying what and when, a y-label with the unit, and a number above each bar.",
            "bar_label writes values automatically; never type them by hand or they go stale when data changes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'fig, ax = plt.subplots()\nbars = ax.bar(products, sales, color="#2a7f62")\nax.bar_label(bars)\nax.set_title("Items sold today")\nax.set_ylabel("Items")\nax.set_ylim(0, 10)\nfig.tight_layout()\nfig.savefig("sales-today.png", dpi=150)\nprint("saved sales-today.png")',
          explanation: {
            ar: "(1) لوحة ومحاور جديدة. (2) أعمدة بلون واحد هادئ ونحتفظ بها في bars. (3) bar_label يكتب 8 و5 و6 فوق الأعمدة. (4) العنوان يحدد اليوم. (5) اسم المحور بالوحدة: قطع. (6) حد عمودي حتى 10 ليتنفس الرقم. (7) tight_layout يمنع قص النصوص. (8) حفظ بدقة شاشة. (9) تأكيد مطبوع.",
            en: "(1) New figure and axes. (2) Bars in one calm color, kept in bars. (3) bar_label writes 8, 5, 6 above bars. (4) Title fixes the day. (5) Y-label with unit: items. (6) Y limit to 10 so labels breathe. (7) tight_layout prevents clipped text. (8) Save at screen resolution. (9) Printed confirmation.",
          },
          expectedOutput: "saved sales-today.png",
        },
      },
      {
        title: {
          ar: "ترتيب الأعمدة من الأكبر",
          en: "Sorting bars from largest",
        },
        paragraphs: {
          ar: [
            "عند المقارنة رتّب الأعمدة تنازليًا فيرى القارئ الترتيب فورًا، إلا إذا كان للفئات ترتيب طبيعي كأيام الأسبوع.",
            "sorted مع zip وreverse=True يعطيك الأزواج مرتبة؛ فكّها لقائمتين قبل الرسم.",
          ],
          en: [
            "For comparisons sort bars descending so ranking is instant—unless categories have a natural order like weekdays.",
            "sorted with zip and reverse=True gives sorted pairs; unpack them into two lists before drawing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "pairs = sorted(zip(sales, products), reverse=True)\nvalues = [p[0] for p in pairs]\nnames = [p[1] for p in pairs]\nprint(names)\nprint(values)",
          explanation: {
            ar: "(1) zip يزاوج القيمة بالاسم وsorted يرتب تنازليًا. (2) قائمة مختصرة تأخذ القيم فقط. (3) وأخرى تأخذ الأسماء بنفس الترتيب. (4) و(5) نطبع للتحقق قبل الرسم.",
            en: "(1) zip pairs value with name and sorted orders descending. (2) A comprehension takes only values. (3) Another takes names in the same order. (4) and (5) Print to verify before drawing.",
          },
          expectedOutput: "['Coffee', 'Juice', 'Tea']\n[8, 6, 5]",
        },
      },
      {
        title: {
          ar: "أول رسم أعمدة بعنوان نتيجة وحفظ صورة",
          en: "First bar chart with a result title and saved image",
        },
        paragraphs: {
          ar: [
            "رسم أعمدة Matplotlib بثلاث طبقات: بيانات، ورسم، وتسميات. عنوان نتيجة «مبيعات السبت الأعلى» خير من «رسم مبيعات» لأنه يخبر قارئًا بما يرى. محاور بتسميات ووحدات، وشبكة خفيفة، وحفظ بدقة كافية لعرض أو تقرير. في الكود بناء رسم وحفظه ملفًا مع طباعة تأكيد؛ افتح صورة محفوظة بعينك دائمًا، فقص تسميات أو تداخلها لا يظهر في كود.",
            "ورتب أعمدة بترتيب معنى: أيام بترتيب زمني، وفئات بقيمة تنازلية حين مقارنة. ولون واحد هادئ وتمييز أعلى عمود بلون مختلف إن كان رسالة. وتجنب زخرفة ثلاثية الأبعاد تشوه مقارنة أطوال. أول رسم مهني بسيط صادق يقرأ في خمس ثوانٍ؛ تعقيد لاحق يبرره سؤال لا استعراض مكتبة.",
          ],
          en: [
            "A Matplotlib bar chart in three layers: data, drawing, labels. A result title 'Saturday sales are highest' beats 'sales chart' because it tells the reader what to see. Axes with labels and units, light grid, and saving at sufficient resolution for presentation or report. The code builds a chart and saves it to a file with confirmation printed; always open the saved image with your eyes, because clipped or overlapping labels do not show in code.",
            "Order bars by meaning: days in time order, categories by descending value for comparison. One calm color and highlighting the top bar differently if it is the message. Avoid three-dimensional decoration distorting length comparison. A first professional chart is simple and honest, read in five seconds; later complexity is justified by a question, not library showmanship.",
          ],
        },
        code: {
          language: "python",
          snippet: "import matplotlib\nmatplotlib.use(\"Agg\")\nimport matplotlib.pyplot as plt\n\ndays = [\"Mon\", \"Tue\", \"Wed\", \"Thu\", \"Fri\", \"Sat\", \"Sun\"]\norders = [42, 38, 45, 51, 78, 96, 64]\ncolors = [\"#c0392b\" if v == max(orders) else \"#4a7ebb\" for v in orders]\nplt.figure(figsize=(8, 4))\nplt.bar(days, orders, color=colors)\nplt.title(\"Saturday sales are highest (96 orders)\")\nplt.ylabel(\"orders\")\nplt.tight_layout()\nplt.savefig(\"/tmp/first-chart.png\", dpi=150)\nprint(\"saved /tmp/first-chart.png\")",
          explanation: {
            ar: "رسم أعمدة بعنوان نتيجة وتمييز أعلى عمود وحفظ صورة، ثم فتحها للتحقق بصريًا من تسميات وقص.",
            en: "A bar chart with a result title, top bar highlighted, and image saved, then opened to visually verify labels and cropping.",
          },
          expectedOutput: "saved /tmp/first-chart.png",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: رسم بلا عنوان أو وحدة",
          en: "Mistake: no title or unit",
        },
        body: {
          ar: "القارئ لا يعرف ماذا ومتى وبأي وحدة؛ أضف الثلاثة دائمًا.",
          en: "Readers cannot tell what, when, or which unit; always add all three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قص النصوص عند الحفظ",
          en: "Mistake: clipped text when saving",
        },
        body: {
          ar: "استدعِ fig.tight_layout() قبل savefig.",
          en: "Call fig.tight_layout() before savefig.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ألوان كثيرة بلا معنى",
          en: "Mistake: many meaningless colors",
        },
        body: {
          ar: "لون واحد للمقارنة، ولون مميز فقط لما تريد إبرازه.",
          en: "One color for comparison; a highlight only for what matters.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أعمدة درجات",
          en: "Grade bars",
        },
        prompt: {
          ar: "ارسم أعمدة درجات: رياضيات 90، عربي 85، إنجليزي 78، مع عنوان وقيم، واحفظ grades.png.",
          en: "Draw grade bars: Math 90, Arabic 85, English 78, with title and labels; save grades.png.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import matplotlib.pyplot as plt\nsubjects = ["Math", "Arabic", "English"]\ngrades = [90, 85, 78]\nfig, ax = plt.subplots()\nbars = ax.bar(subjects, grades)\nax.bar_label(bars)\nax.set_title("My grades")\nax.set_ylim(0, 100)\nfig.savefig("grades.png")\nprint("saved grades.png")',
          explanation: {
            ar: "نفس نمط الدرس: بيانات ثم أعمدة ثم تسميات ثم حد 100 لأن الدرجة من مئة.",
            en: "Same lesson pattern: data, bars, labels, limit 100 because grades are out of 100.",
          },
        },
      },
      {
        title: {
          ar: "رتب وارسم",
          en: "Sort and draw",
        },
        prompt: {
          ar: "رتب مبيعات: خبز 12، حليب 7، بيض 20 تنازليًا واطبع الأسماء المرتبة.",
          en: "Sort sales Bread 12, Milk 7, Eggs 20 descending and print sorted names.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'names = ["Bread", "Milk", "Eggs"]\nvalues = [12, 7, 20]\npairs = sorted(zip(values, names), reverse=True)\nprint([p[1] for p in pairs])',
          explanation: {
            ar: "المخرجات ['Eggs', 'Bread', 'Milk'] لأن 20 أكبر ثم 12 ثم 7.",
            en: "Output ['Eggs', 'Bread', 'Milk'] because 20 > 12 > 7.",
          },
        },
      },
    ],
    takeawaysAr: [
      "fig اللوحة وax منطقة الرسم",
      "ax.bar يرسم عمودًا لكل فئة",
      "عنوان ووحدة وقيم فوق الأعمدة دائمًا",
      "savefig يحفظ PNG وtight_layout يمنع القص",
    ],
    takeawaysEn: [
      "fig is the canvas, ax the plot area",
      "ax.bar draws one bar per category",
      "Always title, unit, and bar labels",
      "savefig saves PNG; tight_layout prevents clipping",
    ],
    glossary: [
      {
        term: "Figure",
        termAr: "الشكل/اللوحة",
        definition: {
          ar: "اللوحة كلها التي تحمل الرسم.",
          en: "The whole canvas holding the chart.",
        },
      },
      {
        term: "Axes",
        termAr: "المحاور/منطقة الرسم",
        definition: {
          ar: "منطقة الرسم داخل اللوحة.",
          en: "The plotting area inside the figure.",
        },
      },
      {
        term: "Axis Label",
        termAr: "اسم المحور",
        definition: {
          ar: "نص يشرح ماذا يقيس المحور ووحدته.",
          en: "Text explaining what an axis measures and its unit.",
        },
      },
      {
        term: "dpi",
        termAr: "نقاط في البوصة",
        definition: {
          ar: "دقة الصورة المحفوظة.",
          en: "Resolution of the saved image.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nproducts = ["Coffee", "Tea", "Juice"]\nsales = [8, 5, 6]\nfig, ax = plt.subplots()\nax.bar(products, sales)\nfig.savefig("first-chart.png")\nprint("saved first-chart.png")',
    quiz: [
      {
        questionAr: "في fig, ax = plt.subplots() ما ax؟",
        questionEn: "In fig, ax = plt.subplots(), what is ax?",
        optionsAr: [
          "اسم الملف",
          "لون الأعمدة",
          "منطقة الرسم داخل اللوحة",
          "قائمة البيانات",
        ],
        optionsEn: [
          "The file name",
          "Bar color",
          "The plot area inside the figure",
          "The data list",
        ],
        answer: 2,
        explanationAr: "ax تحمل الأعمدة والمحاور والعنوان.",
        explanationEn: "ax holds bars, axes, and title.",
      },
      {
        questionAr: "لماذا نكتب الوحدة في اسم المحور؟",
        questionEn: "Why put the unit in the axis label?",
        optionsAr: [
          "للزينة",
          "لتصغير الصورة",
          "لإخفاء القيم",
          "ليعرف القارئ ماذا تقيس الأطوال",
        ],
        optionsEn: [
          "For decoration",
          "To shrink the image",
          "To hide values",
          "So readers know what lengths measure",
        ],
        answer: 3,
        explanationAr: "بلا وحدة الرقم غامض.",
        explanationEn: "Without a unit the number is ambiguous.",
      },
      {
        questionAr: "أي أمر يحفظ الرسم صورة؟",
        questionEn: "Which command saves the chart as an image?",
        optionsAr: [
          'fig.savefig("chart.png")',
          "ax.bar(...)",
          "plt.subplots()",
          "print(fig)",
        ],
        optionsEn: [
          'fig.savefig("chart.png")',
          "ax.bar(...)",
          "plt.subplots()",
          "print(fig)",
        ],
        answer: 0,
        explanationAr: "savefig يكتب ملف الصورة.",
        explanationEn: "savefig writes the image file.",
      },
      {
        questionAr: "متى لا نرتب الأعمدة تنازليًا؟",
        questionEn: "When should bars not be sorted descending?",
        optionsAr: [
          "دائمًا نرتب",
          "عند ترتيب طبيعي كأيام الأسبوع",
          "عند ثلاث فئات",
          "عند الحفظ PNG",
        ],
        optionsEn: [
          "Always sort",
          "With a natural order like weekdays",
          "With three categories",
          "When saving PNG",
        ],
        answer: 1,
        explanationAr: "التسلسل الزمني أهم من الترتيب الحجمي.",
        explanationEn: "Time sequence beats size ranking.",
      },
    ],
  },
  {
    slug: "data-types-tidy-csv-pandas",
    titleAr:
      "أنواع البيانات (Data Types) والجدول المنظم (Tidy Data) وقراءة CSV بـPandas",
    titleEn: "Data types, tidy data, and reading CSV with Pandas",
    summaryAr:
      "تميز الرقمي والفئوي والتاريخي والنصي، وتقرأ ملف CSV في DataFrame، وتفحص شكله وأنواعه وأول صفوفه قبل أي رسم.",
    summaryEn:
      "Distinguish numeric, categorical, date, and text data; read a CSV into a DataFrame; and inspect its shape, types, and first rows before any chart.",
    duration: "105 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/10min.html",
    prerequisitesAr: [
      "الدرس السابق: أول رسم حقيقي (First Chart): أعمدة Matplotlib وحفظها صورة.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Your first real chart: Matplotlib bars saved as an image.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "تصنيف عمود: رقمي أو فئوي أو تاريخي أو نصي",
      "شرح الجدول المنظم Tidy Data",
      "قراءة CSV بـpd.read_csv",
      "فحص shape وdtypes وhead",
      "تحويل عمود تاريخ ونص رقمي لأنواع صحيحة",
    ],
    objectivesEn: [
      "Classify a column: numeric, categorical, date, or text",
      "Explain tidy data",
      "Read a CSV with pd.read_csv",
      "Inspect shape, dtypes, and head",
      "Convert date and numeric-text columns to true types",
    ],
    explanationAr: [
      "البيانات الرقمية (Numeric Data) أعداد تقاس وتجمع كالمبيعات، والفئوية (Categorical Data) أسماء مجموعات كالمدينة، والتاريخية (Date Data) لحظات زمنية، والنصية (Text Data) كلمات حرة كالتعليقات. نوع العمود يقرر الرسم الممكن.",
      "الجدول المنظم (Tidy Data) قاعدة ذهبية: كل عمود صفة واحدة، وكل صف سجل واحد، وكل خلية قيمة واحدة. الجداول المبعثرة (عنوان مدمج، قيمتان في خلية) تكسر كل أدوات الرسم.",
      "ملف CSV نص بسيط: سطر لكل صف وفواصل بين الأعمدة، وهو لغة تبادل الجداول بين البرامج. Pandas يقرأه في DataFrame وهو جدول ذكي داخل Python بأسماء أعمدة وأنواع.",
      "قبل الرسم افحص دائمًا: shape عدد الصفوف والأعمدة، وdtypes نوع كل عمود، وhead أول صفوف بعينك. أخطر خطأ صامت: أرقام مقروءة كنص فلا تجمع ولا ترسم.",
    ],
    explanationEn: [
      "Numeric data are measurable numbers like sales; categorical data are group names like city; date data are time points; text data are free words like comments. A column's type decides which charts are possible.",
      "Tidy data is a golden rule: each column one attribute, each row one record, each cell one value. Messy tables—merged titles, two values per cell—break every charting tool.",
      "A CSV file is plain text: one line per row, commas between columns—the table exchange language between programs. Pandas reads it into a DataFrame, a smart table inside Python with column names and types.",
      "Before charting always inspect: shape (rows and columns), dtypes (each column's type), and head (first rows by eye). The most dangerous silent error: numbers read as text that will not sum or plot.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — جدول صغير بيدك",
          en: "Start here: easy example first — a small table by hand",
        },
        paragraphs: {
          ar: [
            "أنشئ DataFrame من قاموس: كل مفتاح اسم عمود وقيمته قائمة الصفوف. هكذا ترى بنية الجدول قبل الملفات.",
            "اطبع الجدول وشكله؛ shape يعيد زوجًا (صفوف، أعمدة).",
          ],
          en: [
            "Build a DataFrame from a dictionary: each key is a column name, its value the row list. See table structure before files.",
            "Print the table and its shape; shape returns a (rows, columns) pair.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [8, 5, 6],\n})\nprint(df)\nprint(df.shape)',
          explanation: {
            ar: "(1) نستورد Pandas باسم pd. (2) DataFrame يبني جدولًا من قاموس. (3) عمود product فئوي أسماء. (4) عمود sales رقمي قيم. (5) إغلاق القاموس والقوس. (6) print يعرض الجدول مع فهرس يبدأ صفرًا. (7) shape يعني 3 صفوف وعمودين.",
            en: "(1) Import Pandas as pd. (2) DataFrame builds a table from a dictionary. (3) product column: categorical names. (4) sales column: numeric values. (5) Close dictionary and bracket. (6) print shows the table with a zero-based index. (7) shape means 3 rows, 2 columns.",
          },
          expectedOutput:
            "  product  sales\n0  Coffee      8\n1     Tea      5\n2   Juice      6\n(3, 2)",
        },
        table: {
          title: {
            ar: "قرار: نوع العمود ورسمه",
            en: "Decision: column type and its chart",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["فئوي + رقمي", "أعمدة", "مقارنة مجموعات"],
              cellsEn: ["Categorical + numeric", "Bars", "Compare groups"],
            },
            {
              cellsAr: ["تاريخي + رقمي", "خط", "تغير عبر الزمن"],
              cellsEn: ["Date + numeric", "Line", "Change over time"],
            },
            {
              cellsAr: ["رقمي + رقمي", "نقاط مبعثرة", "علاقة عددين"],
              cellsEn: [
                "Numeric + numeric",
                "Scatter",
                "Relation of two numbers",
              ],
            },
            {
              cellsAr: ["نص حر", "عدّ كلمات أولًا", "النص لا يرسم مباشرة"],
              cellsEn: [
                "Free text",
                "Count words first",
                "Text does not plot directly",
              ],
            },
          ],
        },
        callout: {
          kind: "tip",
          title: {
            ar: "نصيحة: غيّر قيمة واحدة ولاحظ",
            en: "Tip: change one value and observe",
          },
          body: {
            ar: "بعد تشغيل المثال كما هو، غيّر قيمة واحدة فقط وأعد التشغيل؛ ملاحظة الفرق أسرع طريق للفهم العميق.",
            en: "After running the example as-is, change exactly one value and rerun; noticing the difference is the fastest path to deep understanding.",
          },
        },
      },
      {
        title: {
          ar: "قراءة ملف CSV وفحصه",
          en: "Reading and inspecting a CSV file",
        },
        paragraphs: {
          ar: [
            "احفظ ملف sales.csv بسطر عناوين ثم صفوف، واقرأه بـread_csv. العناوين في أول سطر تصبح أسماء الأعمدة.",
            "افحص dtypes: int64 رقم صحيح وobject غالبًا نص؛ وdescribe يلخص الأعمدة الرقمية.",
          ],
          en: [
            "Save sales.csv with a header line then rows, and read it with read_csv. First-line headers become column names.",
            "Check dtypes: int64 is an integer, object usually text; describe summarizes numeric columns.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'df = pd.read_csv("sales.csv")\nprint(df.head(2))\nprint(df.dtypes)\nprint(df["sales"].sum())',
          explanation: {
            ar: '(1) read_csv يقرأ الملف جدولًا. (2) head(2) يعرض أول صفين للفحص البصري. (3) dtypes يعرض نوع كل عمود. (4) df["sales"] يختار العمود وsum يجمعه: 19.',
            en: '(1) read_csv reads the file as a table. (2) head(2) shows the first two rows for visual checking. (3) dtypes shows each column type. (4) df["sales"] selects the column and sum totals it: 19.',
          },
          expectedOutput:
            "  product  sales\n0  Coffee      8\n1     Tea      5\nproduct    object\nsales       int64\ndtype: object\n19",
        },
      },
      {
        title: {
          ar: "إصلاح الأنواع: تاريخ ورقم كنص",
          en: "Fixing types: dates and numbers-as-text",
        },
        paragraphs: {
          ar: [
            "تواريخ مقروءة كنص لا ترتب زمنيًا صح، وأرقام فيها فواصل أو عملة تصبح نصًا. to_datetime وto_numeric يصلحانها.",
            'errors="coerce" يحول الفاسد إلى NaN أي قيمة مفقودة تراها وتعالجها بدل انهيار البرنامج.',
          ],
          en: [
            "Dates read as text sort wrongly; numbers with commas or currency become text. to_datetime and to_numeric fix them.",
            'errors="coerce" turns bad entries into NaN—missing values you can see and handle instead of a crash.',
          ],
        },
        code: {
          language: "python",
          snippet:
            'raw = pd.DataFrame({"day": ["2026-12-01", "2026-12-02"],\n                    "sales": ["10", "bad"]})\nraw["day"] = pd.to_datetime(raw["day"])\nraw["sales"] = pd.to_numeric(raw["sales"], errors="coerce")\nprint(raw.dtypes)\nprint(raw["sales"].isna().sum())',
          explanation: {
            ar: "(1) و(2) جدول خام: تاريخ كنص ورقم كنص وقيمة فاسدة. (3) to_datetime يحول لتواريخ حقيقية. (4) to_numeric يحول لأرقام والفاسد NaN. (5) الأنواع الآن صحيحة. (6) isna().sum() يعد المفقود: واحد.",
            en: "(1) and (2) Raw table: date as text, number as text, one bad value. (3) to_datetime makes real dates. (4) to_numeric makes numbers, bad becomes NaN. (5) Types are now correct. (6) isna().sum() counts missing: one.",
          },
          expectedOutput:
            "day      datetime64[ns]\nsales           float64\ndtype: object\n1",
        },
      },
      {
        title: {
          ar: "جدول منظم: كل صف ملاحظة وكل عمود متغير",
          en: "Tidy table: each row an observation, each column a variable",
        },
        paragraphs: {
          ar: [
            "جدول منظم Tidy: كل صف ملاحظة واحدة، وكل عمود متغير واحد، وكل خلية قيمة واحدة. جدول مبيعات بأعمدة لكل يوم فوضوي للتحليل؛ تحويله صفوف يوم وقيمة يجعل تجميع ورسم Pandas سطرًا. في الكود قراءة CSV نصي وفحص أنواع وأبعاد؛ أنواع خاطئة كأرقام نصية تفسد تجميعًا صامتًا، فافحص دائمًا بعد قراءة. تاريخ يقرأ تاريخًا لا نصًا حتى يرتب زمنيًا صحيحًا.",
            "وأنواع بيانات توجه رسمًا: فئوي كمدينة بأعمدة، وعددي كمبيعات بمحور كمي، وزمني بخط، وترتيبي كرضا منخفض متوسط عالٍ بترتيب معنى لا أبجدي. وملف CSV بترميز وفاصل وترويسة موثقة، وقاموس بيانات يشرح كل عمود ووحدته. تنظيم جدول نصف عمل رسم؛ رسم على فوضى ينتج صورة جميلة لمعنى خاطئ.",
          ],
          en: [
            "A tidy table: each row one observation, each column one variable, each cell one value. A sales table with a column per day is chaotic for analysis; converting it to day-and-value rows makes Pandas aggregation and charting one line. The code reads text CSV and checks types and shape; wrong types like numbers as text silently corrupt aggregation, so always check after reading. A date is read as date, not text, so it sorts correctly in time.",
            "Data types guide charting: categorical like city with bars, numeric like sales with a quantitative axis, temporal with a line, and ordinal like low-medium-high satisfaction in meaning order, not alphabetical. A CSV file with documented encoding, separator, and header, and a data dictionary explaining each column and unit. Organizing the table is half the chart work; charting chaos produces a pretty picture of a wrong meaning.",
          ],
        },
        code: {
          language: "python",
          snippet: "import io, pandas as pd\ncsv = \"day,orders,revenue\\nSat,96,4800\\nSun,64,3200\\nMon,42,2100\\n\"\ndf = pd.read_csv(io.StringIO(csv))\nprint(df.dtypes.to_string())\nprint(\"shape:\", df.shape)\nprint(\"revenue per order:\", (df.revenue / df.orders).tolist())",
          explanation: {
            ar: "قراءة CSV وفحص أنواع وأبعاد واشتقاق عمود إيراد لكل طلب يثبت جدولًا منظمًا جاهز تجميع ورسم.",
            en: "Reading CSV, checking types and shape, and deriving revenue per order proves a tidy table ready for aggregation and charting.",
          },
          expectedOutput: "day        object\norders      int64\nrevenue     int64\nshape: (3, 3)\nrevenue per order: [50.0, 50.0, 50.0]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام كنص object",
          en: "Mistake: numbers as object text",
        },
        body: {
          ar: "افحص dtypes وحول بـto_numeric قبل الرسم.",
          en: "Check dtypes and convert with to_numeric before charting.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: جدول غير منظم",
          en: "Mistake: untidy table",
        },
        body: {
          ar: "قيمتان في خلية أو عناوين مدمجة؛ نظّف لبنية عمود/صف/قيمة.",
          en: "Two values per cell or merged headers; clean to column/row/value.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: الرسم دون فحص head",
          en: "Mistake: charting without head",
        },
        body: {
          ar: "أول صفوف تكشف أعمدة منزاحة وترميزًا خاطئًا فورًا.",
          en: "First rows reveal shifted columns and bad encoding at once.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "جدول مدن",
          en: "Cities table",
        },
        prompt: {
          ar: "أنشئ DataFrame مدن وسكان لثلاث مدن واطبع shape ومجموع السكان.",
          en: "Build a cities/population DataFrame for three cities; print shape and total population.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'import pandas as pd\ndf = pd.DataFrame({"city": ["Cairo", "Riyadh", "Dubai"],\n                   "pop": [10, 7, 4]})\nprint(df.shape)\nprint(df["pop"].sum())',
          explanation: {
            ar: "المخرجات (3, 2) ثم 21.",
            en: "Output (3, 2) then 21.",
          },
        },
      },
      {
        title: {
          ar: "صنف الأعمدة",
          en: "Classify columns",
        },
        prompt: {
          ar: "صنف: العمر، المدينة، تاريخ الشراء، تعليق العميل. واكتب الإجابة تعليقًا ثم اطبعها.",
          en: "Classify: age, city, purchase date, customer comment. Write answers and print them.",
        },
        requirements: {
          ar: [
            "شغّل الحل وقارن المخرجات بالمطلوب حرفيًا.",
            "غيّر قيمة واحدة ولاحظ الفرق قبل الانتقال.",
          ],
          en: [
            "Run the solution and compare output literally with the requirement.",
            "Change one value and observe the difference before moving on.",
          ],
        },
        hint: {
          ar: "ابدأ بمثال الدرس الأول وعدّله تدريجيًا بدل البدء من صفحة فارغة.",
          en: "Start from the lesson's first example and modify it gradually instead of a blank page.",
        },
        solution: {
          language: "python",
          code: 'answers = ["numeric", "categorical", "date", "text"]\nfor a in answers:\n    print(a)',
          explanation: {
            ar: "العمر رقمي والمدينة فئوية والتاريخ تاريخي والتعليق نصي.",
            en: "Age numeric, city categorical, date is date, comment text.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نوع العمود يقرر الرسم الممكن",
      "Tidy: عمود صفة وصف سجل وخلية قيمة",
      "افحص shape وdtypes وhead قبل الرسم",
      "to_datetime وto_numeric يصلحان الأنواع",
    ],
    takeawaysEn: [
      "Column type decides possible charts",
      "Tidy: column attribute, row record, cell value",
      "Inspect shape, dtypes, head before charting",
      "to_datetime and to_numeric fix types",
    ],
    glossary: [
      {
        term: "DataFrame",
        termAr: "إطار البيانات/الجدول",
        definition: {
          ar: "جدول Pandas بأعمدة مسماة وأنواع.",
          en: "Pandas table with named, typed columns.",
        },
      },
      {
        term: "Tidy Data",
        termAr: "البيانات المنظمة",
        definition: {
          ar: "عمود لكل صفة وصف لكل سجل وقيمة لكل خلية.",
          en: "One column per attribute, row per record, value per cell.",
        },
      },
      {
        term: "CSV",
        termAr: "ملف قيم مفصولة بفواصل",
        definition: {
          ar: "نص جدولي بسيط لتبادل البيانات.",
          en: "Plain-text table format for exchanging data.",
        },
      },
      {
        term: "dtype",
        termAr: "نوع البيانات في العمود",
        definition: {
          ar: "نوع قيم العمود كرقم أو نص أو تاريخ.",
          en: "The type of a column's values: number, text, date.",
        },
      },
    ],
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "product": ["Coffee", "Tea", "Juice"],\n    "sales": [8, 5, 6],\n})\nprint(df)\nprint(df.shape)',
    quiz: [
      {
        questionAr: "عمود «المدينة» نوعه:",
        questionEn: "A 'city' column is:",
        optionsAr: ["رقمي", "تاريخي", "منطقي", "فئوي"],
        optionsEn: ["Numeric", "Date", "Boolean", "Categorical"],
        answer: 3,
        explanationAr: "أسماء مجموعات لا تقاس.",
        explanationEn: "Group names, not measurements.",
      },
      {
        questionAr: "قاعدة Tidy Data:",
        questionEn: "The tidy data rule:",
        optionsAr: [
          "عمود صفة وصف سجل وخلية قيمة",
          "كل شيء في عمود واحد",
          "عناوين مدمجة جميلة",
          "قيمتان في خلية توفير",
        ],
        optionsEn: [
          "Column attribute, row record, cell value",
          "Everything in one column",
          "Merged headers look nice",
          "Two values per cell saves space",
        ],
        answer: 0,
        explanationAr: "بنية واحدة تفهمها كل الأدوات.",
        explanationEn: "One structure every tool understands.",
      },
      {
        questionAr: "df.shape أعاد (100, 5). معناه:",
        questionEn: "df.shape returned (100, 5). It means:",
        optionsAr: [
          "100 عمود و5 صفوف",
          "100 صف و5 أعمدة",
          "100 قيمة مفقودة",
          "حجم الملف",
        ],
        optionsEn: [
          "100 columns and 5 rows",
          "100 rows and 5 columns",
          "100 missing values",
          "File size",
        ],
        answer: 1,
        explanationAr: "الزوج (صفوف، أعمدة).",
        explanationEn: "The pair is (rows, columns).",
      },
      {
        questionAr: "أرقام ظهرت object في dtypes. الحل:",
        questionEn: "Numbers show as object in dtypes. The fix:",
        optionsAr: [
          "رسمها كما هي",
          "حذف العمود",
          "pd.to_numeric للتحويل",
          "تكبير الخط",
        ],
        optionsEn: [
          "Plot as-is",
          "Delete the column",
          "Convert with pd.to_numeric",
          "Enlarge font",
        ],
        answer: 2,
        explanationAr: "هي نصوص متنكرة كأرقام.",
        explanationEn: "They are text disguised as numbers.",
      },
    ],
  },
];
