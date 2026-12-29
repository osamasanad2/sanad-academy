import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit2Part1Lessons: CourseLesson[] = [
  {
    slug: "bar-charts-grouped-stacked",
    titleAr: "الأعمدة (Bar Charts) بعمق: عمودي وأفقي ومجمّع ومكدّس وخط الصفر",
    titleEn:
      "Bar charts in depth: vertical, horizontal, grouped, stacked, and the zero baseline",
    summaryAr:
      "تتقن عائلة الأعمدة: أفقي للأسماء الطويلة، ومجمّع لمقارنة سلسلتين، ومكدّس للحصة والكل، مع قاعدة خط الأساس الصفري التي لا تكسر.",
    summaryEn:
      "Master the bar family: horizontal for long names, grouped for two series, stacked for part and whole, with the unbreakable zero-baseline rule.",
    duration: "75 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.barh.html",
    prerequisitesAr: [
      "الدرس السابق: مشروع الوحدة الأولى: تقرير مصغر برسمين صادقين.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Unit 1 project: a mini report with two honest charts.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "اختيار عمودي أو أفقي حسب الأسماء",
      "رسم أعمدة مجمعة لسلسلتين",
      "رسم مكدس ومكدس 100% للحصص",
      "تطبيق قاعدة خط الأساس الصفري",
      "ترتيب وتسمية قيم بلا ازدحام",
    ],
    objectivesEn: [
      "Choose vertical or horizontal by label length",
      "Draw grouped bars for two series",
      "Draw stacked and 100% stacked for shares",
      "Apply the zero-baseline rule",
      "Sort and label values without clutter",
    ],
    explanationAr: [
      "العمودي (Vertical Bar) للفئات القليلة قصيرة الأسماء، والأفقي (Horizontal Bar) للأسماء الطويلة أو الفئات الكثيرة لأنه يقرأ كقائمة. في الأفقي رتّب الأكبر أعلى بعكس ترتيب البيانات غالبًا.",
      "المجمّع (Grouped Bar) أعمدة متجاورة لكل فئة تقارن سلسلتين كعامين؛ والمكدّس (Stacked Bar) أجزاء فوق بعضها تري الكل وحصصه لكن مقارنة الأجزاء الوسطى صعبة.",
      "المكدّس 100% يحول كل عمود لنفس الارتفاع فيقارن الحصص فقط ويخفي حجم الكل؛ استخدمه عندما السؤال عن النسبة لا الحجم، واذكر الأحجام في تسميات.",
      "خط الأساس (Baseline) بداية المحور: الأعمدة يجب أن تبدأ من صفر دائمًا لأن العين تقارن الأطوال؛ بدء المحور من 90 يجعل فرقًا صغيرًا يبدو ضخمًا، وهو تضليل سنعود له في الأخلاقيات.",
    ],
    explanationEn: [
      "Vertical bars suit few short-named categories; horizontal bars suit long names or many categories, reading like a list. In horizontal charts put the largest on top, often reversing data order.",
      "Grouped bars place series side by side per category, comparing two years; stacked bars pile parts showing whole and shares, but middle segments are hard to compare.",
      "100% stacked makes every bar equal height, comparing shares only and hiding total size; use it when the question is proportion, and label the totals.",
      "The baseline is where the axis starts: bars must always start at zero because eyes compare lengths; starting at 90 makes a small difference look huge—misleading, revisited in ethics.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أفقي مرتب",
          en: "Start here: easy example first — sorted horizontal",
        },
        paragraphs: {
          ar: [
            "أسماء مدن طويلة نسبيًا: الأفقي يقرأ براحة. رتّب تصاعديًا في البيانات ليظهر الأكبر أعلى.",
            "غيّر قيمة مدينة لتصبح الأكبر ولاحظ حاجتك لإعادة الترتيب.",
          ],
          en: [
            "Fairly long city names: horizontal reads comfortably. Sort ascending in data so the largest appears on top.",
            "Change a city value to become largest and notice re-sorting is needed.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\ncities = ["Alexandria", "Cairo", "Giza"]\nsales = [40, 90, 55]\npairs = sorted(zip(sales, cities))\nfig, ax = plt.subplots()\nbars = ax.barh([p[1] for p in pairs], [p[0] for p in pairs],\n               color="#2a7f62")\nax.bar_label(bars)\nax.set_xlabel("Items sold")\nax.set_title("Sales by city")\nfig.savefig("bars-horizontal.png")\nprint("saved bars-horizontal.png")',
          explanation: {
            ar: "(1) استيراد. (2)(3) مدن وقيمها. (4) ترتيب تصاعدي بالأزواج. (5) لوحة ومحاور. (6)(7) barh أعمدة أفقية بالأسماء والقيم المرتبة. (8) قيم عند نهاية الأعمدة. (9) وحدة المحور الأفقي. (10) عنوان. (11) حفظ. (12) تأكيد.",
            en: "(1) Import. (2)(3) Cities and values. (4) Sort pairs ascending. (5) Figure and axes. (6)(7) barh horizontal bars with sorted names/values. (8) Values at bar ends. (9) X-axis unit. (10) Title. (11) Save. (12) Confirm.",
          },
          expectedOutput: "saved bars-horizontal.png",
        },
        table: {
          title: {
            ar: "قرار: أي أعمدة؟",
            en: "Decision: which bars?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["أسماء طويلة/فئات كثيرة", "أفقي مرتب", "قراءة كقائمة"],
              cellsEn: [
                "Long names/many categories",
                "Sorted horizontal",
                "Reads like a list",
              ],
            },
            {
              cellsAr: ["سلسلتان لكل فئة", "مجمّع", "مقارنة مباشرة"],
              cellsEn: [
                "Two series per category",
                "Grouped",
                "Direct comparison",
              ],
            },
            {
              cellsAr: ["كل وحصصه معًا", "مكدّس", "الحجم والتركيب"],
              cellsEn: [
                "Whole and parts together",
                "Stacked",
                "Size and composition",
              ],
            },
            {
              cellsAr: [
                "حصص فقط بأحجام مختلفة",
                "مكدّس 100%",
                "نسب قابلة للمقارنة",
              ],
              cellsEn: [
                "Shares only, differing sizes",
                "100% stacked",
                "Comparable proportions",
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
          ar: "مجمّع: سنتان جنبًا لجنب",
          en: "Grouped: two years side by side",
        },
        paragraphs: {
          ar: [
            "مواضع رقمية للفئات وإزاحة صغيرة لكل سلسلة وعرض عمود أضيق. وسيلة إيضاح تشرح اللونين.",
            "أكثر من ثلاث سلاسل مجمعة يزدحم؛ فكر في خطوط أو لوحات صغيرة.",
          ],
          en: [
            "Numeric positions for categories, a small offset per series, narrower bars. A legend explains both colors.",
            "More than three grouped series crowds; consider lines or small multiples.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\nproducts = ["Coffee", "Tea", "Juice"]\ny2025 = [70, 50, 60]\ny2026 = [85, 55, 58]\nx = np.arange(len(products))\nfig, ax = plt.subplots()\nax.bar(x - 0.2, y2025, width=0.4, label="2025", color="#c9c9c9")\nax.bar(x + 0.2, y2026, width=0.4, label="2026", color="#2a7f62")\nax.set_xticks(x, products)\nax.legend()\nax.set_title("Sales by product and year")\nfig.savefig("bars-grouped.png")\nprint("saved bars-grouped.png")',
          explanation: {
            ar: "(1) NumPy للحساب الرقمي. (2) الفئات. (3)(4) قيم السنتين. (5) مواضع 0 و1 و2. (6) لوحة ومحاور. (7) أعمدة 2025 مزاحة يسارًا. (8) أعمدة 2026 يمينًا بلون قوي. (9) أسماء الفئات تحت المواضع. (10) وسيلة إيضاح. (11) عنوان. (12) حفظ. (13) تأكيد.",
            en: "(1) NumPy for numeric work. (2) Categories. (3)(4) Two years' values. (5) Positions 0,1,2. (6) Figure/axes. (7) 2025 bars shifted left. (8) 2026 bars right in strong color. (9) Category names under positions. (10) Legend. (11) Title. (12) Save. (13) Confirm.",
          },
          expectedOutput: "saved bars-grouped.png",
        },
      },
      {
        title: {
          ar: "مكدّس ومكدّس 100%",
          en: "Stacked and 100% stacked",
        },
        paragraphs: {
          ar: [
            "bottom يضع الجزء الثاني فوق الأول. وللنسب اقسم كل جزء على مجموع عموده واضرب 100.",
            "قارن: المكدس يري الحجم والحصص، و100% يري الحصص فقط.",
          ],
          en: [
            "bottom places the second part atop the first. For percentages divide each part by its column total times 100.",
            "Compare: stacked shows size and shares; 100% shows shares only.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'branches = ["A", "B"]\ncoffee = [60, 40]\ntea = [30, 50]\nfig, ax = plt.subplots()\nax.bar(branches, coffee, label="Coffee", color="#2a7f62")\nax.bar(branches, tea, bottom=coffee, label="Tea", color="#e0a458")\nax.legend()\nax.set_title("Sales mix by branch")\nfig.savefig("bars-stacked.png")\nprint("Branch A total:", coffee[0] + tea[0])',
          explanation: {
            ar: "(1) فرعان. (2)(3) مبيعات القهوة والشاي لكل فرع. (4) لوحة ومحاور. (5) أعمدة القهوة من الصفر. (6) الشاي فوقها بـbottom. (7) وسيلة إيضاح. (8) عنوان. (9) حفظ. (10) مجموع الفرع الأول تحققًا.",
            en: "(1) Two branches. (2)(3) Coffee/tea sales per branch. (4) Figure/axes. (5) Coffee bars from zero. (6) Tea atop via bottom. (7) Legend. (8) Title. (9) Save. (10) Branch A total as a check.",
          },
          expectedOutput: "Branch A total: 90",
        },
      },
      {
        title: {
          ar: "خط صفر وترتيب قيم: أعمدة لا تكذب بطولها",
          en: "Zero line and value order: bars that do not lie by length",
        },
        paragraphs: {
          ar: [
            "طول عمود هو رسالة، فمحور لا يبدأ صفرًا يضخم فرقًا صغيرًا بصريًا: عمود مئة وعشرة مقابل مئة يبدو ضعفًا إن بدأ محور عند تسعين. في الكود حساب نسبة طول مضللة؛ قاعدة أعمدة تبدأ صفرًا دائمًا، واستثناء خط زمني لمقياس لا طول فيه. ورتب فئات بقيمة تنازلية لمقارنة سريعة، إلا ترتيب طبيعي كأيام أو أعمار. أعمدة أفقية لأسماء فئات طويلة أو كثيرة، فتقرأ بلا تدوير نص.",
            "ومجمّعة لمقارنة مجموعتين داخل فئة بعدد محدود، ومكدسة لجزء من كل بمجموع مرئي لكن مقارنة شرائح وسطى صعبة بلا خط أساس مشترك؛ مكدسة نسبية لمقارنة حصص حين مجموع يختلف. وسمّ قيمًا على أعمدة حين دقة مهمة، فمحور وحده تقدير. كل اختيار عمود يخدم سؤالًا: مقارنة أم تركيب أم حصة؟ خلط أسئلة في رسم واحد يضعف كل إجابة.",
          ],
          en: [
            "Bar length is the message, so an axis not starting at zero visually inflates a small difference: a bar of one hundred ten versus one hundred looks double if the axis starts at ninety. The code calculates the misleading length ratio; the rule is bars always start at zero, with a time-line exception where there is no length. Order categories by descending value for quick comparison, except natural order like days or ages. Horizontal bars for long or many category names, read without rotating text.",
            "Grouped for comparing two groups within a category in limited number, and stacked for part-to-whole with visible total but middle-slice comparison hard without a shared baseline; proportional stacked for comparing shares when totals differ. Label values on bars when precision matters, because an axis alone is estimation. Every bar choice serves a question: comparison, composition, or share? Mixing questions in one chart weakens every answer.",
          ],
        },
        code: {
          language: "python",
          snippet: "a, b = 100, 110\nprint(\"true ratio:\", b / a)\n# axis starting at 90: visible lengths are 10 and 20\nprint(\"visible ratio with axis from 90:\", (b - 90) / (a - 90))\nprint(\"rule: bar charts start at zero\")",
          explanation: {
            ar: "فرق حقيقي عشرة بالمئة يبدو ضعفًا بمحور مقصوص، فخط صفر شرط صدق طول عمود لا تفضيل جمالي.",
            en: "A true ten percent difference looks double with a truncated axis, so the zero line is a bar-length honesty condition, not aesthetic preference.",
          },
          expectedOutput: "true ratio: 1.1\nvisible ratio with axis from 90: 2.0\nrule: bar charts start at zero",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: محور أعمدة لا يبدأ صفرًا",
          en: "Mistake: bar axis not starting at zero",
        },
        body: {
          ar: "الأطوال تكذب؛ الصفر إلزامي للأعمدة دائمًا.",
          en: "Lengths lie; zero is mandatory for bars.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مكدس بأجزاء كثيرة",
          en: "Mistake: stacked with many parts",
        },
        body: {
          ar: "الأجزاء الوسطى لا تقارن؛ قلّل أو استخدم مجمّعًا.",
          en: "Middle segments cannot be compared; reduce or group.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ترتيب أبجدي يخفي الترتيب الحجمي",
          en: "Mistake: alphabetical hiding ranking",
        },
        body: {
          ar: "رتّب بالقيمة عند المقارنة إلا لترتيب طبيعي.",
          en: "Sort by value for comparisons unless natural order.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أفقي مرتب",
          en: "Sorted horizontal",
        },
        prompt: {
          ar: "ارسم أفقيًا مبيعات أربع مدن مرتبة الأكبر أعلى مع قيم.",
          en: "Draw horizontal sales for four cities, largest on top, with labels.",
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
          code: 'import matplotlib.pyplot as plt\ncities = ["A", "B", "C", "D"]\nsales = [30, 80, 50, 65]\npairs = sorted(zip(sales, cities))\nfig, ax = plt.subplots()\nbars = ax.barh([p[1] for p in pairs], [p[0] for p in pairs])\nax.bar_label(bars)\nfig.savefig("cities.png")\nprint("saved cities.png")',
          explanation: {
            ar: "الترتيب التصاعدي في البيانات يجعل الأكبر أعلى في الأفقي.",
            en: "Ascending data order puts the largest on top horizontally.",
          },
        },
      },
      {
        title: {
          ar: "نسب مكدسة",
          en: "Stacked shares",
        },
        prompt: {
          ar: "احسب حصة القهوة في فرعين: أ 60 من 90، ب 40 من 90، واطبع النسبتين.",
          en: "Compute Coffee share in two branches: A 60 of 90, B 40 of 90; print both percentages.",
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
          code: 'for coffee, total in [(60, 90), (40, 90)]:\n    print(f"{coffee / total * 100:.1f}%")',
          explanation: {
            ar: "المخرجات 66.7% ثم 44.4%.",
            en: "Output 66.7% then 44.4%.",
          },
        },
      },
    ],
    takeawaysAr: [
      "أفقي للأسماء الطويلة والفئات الكثيرة",
      "مجمّع للمقارنة ومكدّس للكل والحصص",
      "100% للحصص فقط مع ذكر الأحجام",
      "الأعمدة تبدأ من صفر دائمًا",
    ],
    takeawaysEn: [
      "Horizontal for long names and many categories",
      "Grouped compares; stacked shows whole and parts",
      "100% for shares only, with totals labeled",
      "Bars always start at zero",
    ],
    glossary: [
      {
        term: "Grouped Bar",
        termAr: "الأعمدة المجمعة",
        definition: {
          ar: "أعمدة متجاورة تقارن سلاسل لكل فئة.",
          en: "Side-by-side bars comparing series per category.",
        },
      },
      {
        term: "Stacked Bar",
        termAr: "الأعمدة المكدسة",
        definition: {
          ar: "أجزاء متراكبة تري الكل وحصصه.",
          en: "Piled parts showing whole and shares.",
        },
      },
      {
        term: "Baseline",
        termAr: "خط الأساس",
        definition: {
          ar: "بداية المحور؛ صفر إلزامي للأعمدة.",
          en: "Axis start; zero mandatory for bars.",
        },
      },
      {
        term: "Series",
        termAr: "السلسلة",
        definition: {
          ar: "مجموعة قيم واحدة كسنة أو فرع.",
          en: "One set of values like a year or branch.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\ncities = ["Alexandria", "Cairo", "Giza"]\nsales = [40, 90, 55]\npairs = sorted(zip(sales, cities))\nfig, ax = plt.subplots()\nbars = ax.barh([p[1] for p in pairs], [p[0] for p in pairs],\n               color="#2a7f62")\nax.bar_label(bars)\nax.set_xlabel("Items sold")\nax.set_title("Sales by city")\nfig.savefig("bars-horizontal.png")\nprint("saved bars-horizontal.png")',
    quiz: [
      {
        questionAr: "أسماء فئات طويلة وكثيرة. الأفضل:",
        questionEn: "Long, many category names. Best:",
        optionsAr: [
          "أعمدة أفقية مرتبة",
          "أعمدة عمودية مائلة النص",
          "دائرة",
          "خط",
        ],
        optionsEn: [
          "Sorted horizontal bars",
          "Vertical with slanted text",
          "Pie",
          "Line",
        ],
        answer: 0,
        explanationAr: "الأفقي يقرأ كقائمة.",
        explanationEn: "Horizontal reads like a list.",
      },
      {
        questionAr: "محور أعمدة يبدأ من 90 والقيم 95 و100. المشكلة:",
        questionEn: "Bar axis starts at 90, values 95 and 100. Problem:",
        optionsAr: [
          "الألوان باهتة",
          "فرق 5 يبدو مضاعفًا بصريًا",
          "العنوان ناقص",
          "الحفظ كبير",
        ],
        optionsEn: [
          "Colors pale",
          "A 5 gap looks multiplied visually",
          "Title missing",
          "File large",
        ],
        answer: 1,
        explanationAr: "الأطوال لا تمثل القيم بصدق.",
        explanationEn: "Lengths no longer represent values honestly.",
      },
      {
        questionAr: "سؤال عن حصة كل منتج في فرعين مختلفَي الحجم:",
        questionEn: "Share of each product in two differently sized branches:",
        optionsAr: ["مجمّع فقط", "خط زمني", "مكدّس 100% مع ذكر المجاميع", "نقاط"],
        optionsEn: [
          "Grouped only",
          "Time line",
          "100% stacked with totals labeled",
          "Scatter",
        ],
        answer: 2,
        explanationAr: "النسب تقارن والمجاميع تحفظ الحجم.",
        explanationEn: "Proportions compare; totals preserve size.",
      },
      {
        questionAr: "في المكدس أصعب مقارنة هي:",
        questionEn: "In stacked bars the hardest comparison is:",
        optionsAr: [
          "المجموع الكلي",
          "الجزء السفلي",
          "عدد الأعمدة",
          "الأجزاء الوسطى",
        ],
        optionsEn: [
          "Grand total",
          "Bottom segment",
          "Bar count",
          "Middle segments",
        ],
        answer: 3,
        explanationAr: "لا خط أساس مشترك لها.",
        explanationEn: "They share no common baseline.",
      },
    ],
  },
  {
    slug: "line-charts-time-series",
    titleAr:
      "الخطوط (Line Charts) والسلاسل الزمنية (Time Series): اتجاه وموسمية وفجوات",
    titleEn: "Line charts and time series: trend, seasonality, and gaps",
    summaryAr:
      "ترسم تغيرًا عبر الزمن بتواريخ حقيقية، وتميز الاتجاه والموسمية والضجيج، وتتعامل مع الفجوات والتنعيم بصدق، ومحور لا يشترط الصفر بحذر.",
    summaryEn:
      "Plot change over time with real dates; distinguish trend, seasonality, and noise; handle gaps and smoothing honestly; and treat the axis baseline with care.",
    duration: "85 دقيقة",
    source:
      "https://matplotlib.org/stable/gallery/lines_bars_and_markers/simple_plot.html",
    prerequisitesAr: [
      "الدرس السابق: الأعمدة (Bar Charts) بعمق: عمودي وأفقي ومجمّع ومكدّس وخط الصفر.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Bar charts in depth: vertical, horizontal, grouped, stacked, and the zero baseline.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "رسم خط بتواريخ حقيقية ونقاط",
      "تمييز اتجاه وموسمية وضجيج",
      "إظهار الفجوات الزمنية لا وصلها كذبًا",
      "متوسط متحرك للتنعيم مع إبقاء الخام",
      "قرار محور الصفر للخطوط بحذر",
    ],
    objectivesEn: [
      "Plot a line with real dates and markers",
      "Distinguish trend, seasonality, and noise",
      "Show time gaps instead of false connection",
      "Moving average smoothing while keeping raw data",
      "Decide zero baseline for lines carefully",
    ],
    explanationAr: [
      "السلسلة الزمنية (Time Series) قيم مرتبة بزمنها: مبيعات يومية أو حرارة شهرية. الخط يصل النقاط بترتيبها فيري الاتجاه (Trend) العام صعودًا أو هبوطًا.",
      "الموسمية (Seasonality) نمط يتكرر بانتظام كذروة نهاية الأسبوع أو الصيف، والضجيج (Noise) تقلبات عشوائية صغيرة. فصلها يمنع تفسير كل قمة وحدثًا مهمًا.",
      "الفجوة (Gap) فترة بلا بيانات: وصل الخط عبرها يدّعي معرفة ما حدث. اترك فراغًا بقيمة NaN أو علّم الفترة، واذكر سبب الغياب إن عرف.",
      "المتوسط المتحرك (Moving Average) متوسط آخر نافذة أيام ينعّم الضجيج ليظهر الاتجاه، لكنه يخفي القمم الحقيقية ويتأخر عن التحولات؛ اعرض الخام خفيفًا والمنعّم قويًا معًا.",
    ],
    explanationEn: [
      "A time series is values ordered by time: daily sales or monthly temperature. The line connects points in order, revealing the overall trend up or down.",
      "Seasonality is a repeating pattern like weekend or summer peaks; noise is small random wiggle. Separating them prevents reading every bump as an event.",
      "A gap is a period without data: connecting across it claims knowledge you lack. Leave a NaN break or mark the period, and note the reason if known.",
      "A moving average of the last window of days smooths noise to reveal trend, but hides real peaks and lags turns; show raw lightly and smoothed strongly together.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — أسبوع مبيعات",
          en: "Start here: easy example first — a week of sales",
        },
        paragraphs: {
          ar: [
            "تواريخ حقيقية على المحور ونقطة لكل يوم. لاحظ ذروة نهاية الأسبوع.",
            "غيّر قيمة يوم واحد لقمة حادة ولاحظ كيف يجذب الخط العين.",
          ],
          en: [
            "Real dates on the axis, a marker per day. Notice the weekend peak.",
            "Change one day to a sharp peak and see how the line pulls the eye.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\nimport matplotlib.pyplot as plt\ndays = pd.date_range("2026-12-01", periods=7)\nsales = [10, 12, 11, 13, 18, 20, 14]\nfig, ax = plt.subplots()\nax.plot(days, sales, marker="o", color="#2a7f62")\nax.set_title("Daily items sold")\nax.set_ylabel("Items")\nfig.autofmt_xdate()\nfig.savefig("line-week.png")\nprint("peak:", max(sales))',
          explanation: {
            ar: "(1)(2) استيراد Pandas وMatplotlib. (3) date_range يولد سبعة تواريخ متتالية. (4) مبيعات كل يوم. (5) لوحة ومحاور. (6) خط بنقاط لكل يوم. (7) عنوان. (8) وحدة. (9) تدوير التواريخ. (10) حفظ. (11) طباعة القمة تحققًا.",
            en: "(1)(2) Import Pandas and Matplotlib. (3) date_range generates seven consecutive dates. (4) Each day's sales. (5) Figure/axes. (6) Line with daily markers. (7) Title. (8) Unit. (9) Rotate dates. (10) Save. (11) Print peak as check.",
          },
          expectedOutput: "peak: 20",
        },
        table: {
          title: {
            ar: "قرار: تفاصيل الخط الزمني",
            en: "Decision: time-line details",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["نقاط قليلة", "نقاط ظاهرة marker", "كل قياس يرى"],
              cellsEn: [
                "Few points",
                "Visible markers",
                "Each measurement seen",
              ],
            },
            {
              cellsAr: [
                "نقاط كثيرة يومية",
                "خط فقط + تنعيم",
                "الضجيج يخفي الاتجاه",
              ],
              cellsEn: [
                "Many daily points",
                "Line only + smoothing",
                "Noise hides trend",
              ],
            },
            {
              cellsAr: [
                "فترة مغلقة/مفقودة",
                "فجوة NaN مع تعليق",
                "لا وصل كاذب",
              ],
              cellsEn: [
                "Closed/missing period",
                "NaN gap with note",
                "No false bridge",
              ],
            },
            {
              cellsAr: [
                "تغير صغير حول قيمة كبيرة",
                "محور مقصوص بحذر مع تنبيه",
                "الخط ليس عمودًا لكن حذّر",
              ],
              cellsEn: [
                "Small change on big value",
                "Careful truncated axis with warning",
                "Line is not bars, but warn",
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
          ar: "فجوة صادقة بـNaN",
          en: "An honest gap with NaN",
        },
        paragraphs: {
          ar: [
            "يوم مغلق بلا بيانات: NaN يكسر الخط بدل وصل كاذب بين قبل وبعد.",
            "علّم الفجوة بنص صغير: مغلق للصيانة، حتى لا يظنها القارئ صفرًا.",
          ],
          en: [
            "A closed day with no data: NaN breaks the line instead of a false bridge.",
            "Label the gap 'Closed for maintenance' so readers do not read it as zero.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import numpy as np\nsales_gap = [10, 12, np.nan, 13, 18, 20, 14]\nfig, ax = plt.subplots()\nax.plot(days, sales_gap, marker="o", color="#2a7f62")\nax.annotate("Closed", xy=(days[2], 12), xytext=(days[2], 16),\n            ha="center", arrowprops={"arrowstyle": "->"})\nax.set_title("Daily sales with a closed day")\nfig.autofmt_xdate()\nfig.savefig("line-gap.png")\nprint("saved line-gap.png")',
          explanation: {
            ar: "(1) NumPy لقيمة NaN. (2) قائمة فيها فجوة ثالث يوم. (3) لوحة ومحاور. (4) الخط ينكسر عند NaN تلقائيًا. (5)(6) تعليق بسهم يشرح الإغلاق. (7) عنوان. (8) تدوير تواريخ. (9) حفظ. (10) تأكيد.",
            en: "(1) NumPy for NaN. (2) List with a third-day gap. (3) Figure/axes. (4) Line breaks at NaN automatically. (5)(6) Annotation explaining closure. (7) Title. (8) Rotate dates. (9) Save. (10) Confirm.",
          },
          expectedOutput: "saved line-gap.png",
        },
      },
      {
        title: {
          ar: "متوسط متحرك مع الخام",
          en: "Moving average with raw data",
        },
        paragraphs: {
          ar: [
            "بيانات يومية متقلبة: الخام رمادي خفيف ومتوسط 7 أيام قوي يري الاتجاه والموسمية الأسبوعية تختفي.",
            "rolling(7).mean() يحتاج ستة أيام قبل أول قيمة؛ الفراغ الأول طبيعي لا خطأ.",
          ],
          en: [
            "Wiggly daily data: raw light gray, 7-day average strong showing trend as weekly seasonality fades.",
            "rolling(7).mean() needs six days before its first value; the initial blank is normal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            's = pd.Series([10,12,11,13,18,20,14,11,13,12,15,19,21,15])\nsmooth = s.rolling(7).mean()\nprint(smooth.round(1).tolist())\nfig, ax = plt.subplots()\nax.plot(s, color="#c9c9c9", marker="o", label="Daily")\nax.plot(smooth, color="#2a7f62", linewidth=2.5, label="7-day average")\nax.legend()\nax.set_title("Daily sales and 7-day average")\nfig.savefig("line-smooth.png")\nprint("saved line-smooth.png")',
          explanation: {
            ar: "(1) سلسلة Pandas من قيم أسبوعين. (2) متوسط متحرك نافذته 7. (3) طباعة القيم للتحقق من الفراغ الأول. (4) لوحة ومحاور. (5) الخام رمادي. (6) المنعّم قوي سميك. (7) وسيلة إيضاح. (8) عنوان. (9) حفظ. (10) تأكيد.",
            en: "(1) Pandas Series of two weeks. (2) Rolling mean window 7. (3) Print values checking initial blanks. (4) Figure/axes. (5) Raw gray. (6) Smoothed strong thick. (7) Legend. (8) Title. (9) Save. (10) Confirm.",
          },
          expectedOutput:
            "[nan, nan, nan, nan, nan, nan, 14.0, 14.1, 14.3, 14.4, 14.7, 14.9, 15.0, 15.1]\nsaved line-smooth.png",
        },
      },
      {
        title: {
          ar: "اتجاه وموسمية وضجيج: قراءة خط زمني بطبقات",
          en: "Trend, seasonality, and noise: reading a time line in layers",
        },
        paragraphs: {
          ar: [
            "خط زمني يقرأ بطبقات: اتجاه عام صاعد أو هابط، وموسمية متكررة كذروة نهاية أسبوع أو موسم، وضجيج يومي عشوائي. متوسط متحرك ينعّم ضجيجًا ليظهر اتجاه، لكنه يخفي ذروات حقيقية إن طال نافذة. في الكود مبيعات أسابيع ومتوسط متحرك؛ قارن خط خام بمنعّم واذكر نافذة تنعيم في تسمية حتى لا يظن قارئ نعومة بيانات أصلية. وفجوات زمنية تترك فراغًا أو تعلّم، لا توصل بخط يوحي بيانات لم توجد.",
            "ومحور زمن بفواصل منتظمة ولو غابت قياسات، وتسميات تواريخ مقروءة بلا ازدحام. وخطوط متعددة بعدد قليل وتمييز لون وتسمية مباشرة، وإلا لوحات صغيرة لكل سلسلة بمقياس موحد. وعلّم أحداثًا مؤثرة كحملة أو عطل على خط، فتفسير قفزة بلا سياق تخمين. زمني جيد يجيب: إلى أين نتجه؟ وما إيقاعنا المتكرر؟ وما حدث استثنائي؟",
          ],
          en: [
            "A time line reads in layers: a general up or down trend, repeating seasonality like weekend or season peak, and daily random noise. A moving average smooths noise to show trend, but hides real peaks if its window is long. In the code, weeks of sales and a moving average; compare raw with smoothed and state the smoothing window in the label so the reader does not think smoothness is original data. Time gaps are left blank or annotated, not connected by a line implying data that did not exist.",
            "A time axis with regular intervals even if measurements are missing, and readable date labels without crowding. Multiple lines in small number with color distinction and direct labels, otherwise small panels per series with a unified scale. Annotate influential events like a campaign or outage on the line, because interpreting a jump without context is guessing. A good time chart answers: where are we heading? What is our repeating rhythm? What exceptional happened?",
          ],
        },
        code: {
          language: "python",
          snippet: "sales = [42, 45, 44, 50, 53, 51, 58, 61, 59, 66]\nwindow = 3\nma = [round(sum(sales[i:i+window])/window, 1)\n      for i in range(len(sales)-window+1)]\nprint(\"raw:\", sales)\nprint(\"3-point moving average:\", ma)\nprint(\"trend: rising from\", ma[0], \"to\", ma[-1])",
          explanation: {
            ar: "متوسط متحرك ثلاثي ينعّم ضجيجًا يوميًا فيظهر اتجاه صاعد من 43.7 إلى 62.0 بلا إخفاء بيانات خام.",
            en: "A three-point moving average smooths daily noise showing a rising trend from 43.7 to 62.0 without hiding raw data.",
          },
          expectedOutput: "raw: [42, 45, 44, 50, 53, 51, 58, 61, 59, 66]\n3-point moving average: [43.7, 46.3, 49.0, 51.3, 54.0, 56.7, 59.3, 62.0]\ntrend: rising from 43.7 to 62.0",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: وصل عبر فجوة مفقودة",
          en: "Mistake: connecting across a missing gap",
        },
        body: {
          ar: "يدّعي بيانات غير موجودة؛ اكسر الخط بـNaN.",
          en: "Claims data that does not exist; break with NaN.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تنعيم يخفي قممًا حقيقية",
          en: "Mistake: smoothing hiding real peaks",
        },
        body: {
          ar: "اعرض الخام مع المنعّم دائمًا.",
          en: "Always show raw with smoothed.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تفسير ضجيج كحدث",
          en: "Mistake: reading noise as an event",
        },
        body: {
          ar: "قارن بالتقلب المعتاد قبل إعلان سبب.",
          en: "Compare with usual wiggle before announcing causes.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "خط حرارة",
          en: "Temperature line",
        },
        prompt: {
          ar: "ارسم حرارة خمسة أيام بنقاط وعنوان ووحدة درجة مئوية.",
          en: "Plot five days of temperature with markers, title, and Celsius unit.",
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
          code: 'import matplotlib.pyplot as plt\ndays = ["Sat","Sun","Mon","Tue","Wed"]\ntemp = [30, 32, 31, 29, 33]\nfig, ax = plt.subplots()\nax.plot(days, temp, marker="o")\nax.set_ylabel("Celsius")\nax.set_title("Daily temperature")\nfig.savefig("temp.png")\nprint("max:", max(temp))',
          explanation: {
            ar: "المحور من 29 تقريبًا مقبول للخط مع وضوح الأرقام، لا كالأعمدة.",
            en: "Axis near 29 is acceptable for lines with clear numbers, unlike bars.",
          },
        },
      },
      {
        title: {
          ar: "متوسط متحرك يدوي",
          en: "Manual moving average",
        },
        prompt: {
          ar: "احسب متوسط كل ثلاث قيم متتالية في [3,6,9,12] واطبعها.",
          en: "Compute means of each three consecutive values in [3,6,9,12] and print.",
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
          code: "values = [3, 6, 9, 12]\nfor i in range(len(values) - 2):\n    window = values[i:i+3]\n    print(sum(window) / 3)",
          explanation: {
            ar: "المخرجات 6.0 ثم 9.0.",
            en: "Output 6.0 then 9.0.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخط يري اتجاهًا وموسمية وضجيجًا",
      "الفجوة تبقى فجوة بـNaN وتعليق",
      "التنعيم مع الخام لا بديلًا عنه",
      "محور الخط قد يقص بحذر وتنبيه",
    ],
    takeawaysEn: [
      "Lines show trend, seasonality, noise",
      "Gaps stay gaps with NaN and a note",
      "Smoothing with raw, not instead of it",
      "Line axes may truncate carefully with warning",
    ],
    glossary: [
      {
        term: "Time Series",
        termAr: "السلسلة الزمنية",
        definition: {
          ar: "قيم مرتبة بزمنها.",
          en: "Values ordered by time.",
        },
      },
      {
        term: "Trend",
        termAr: "الاتجاه",
        definition: {
          ar: "الحركة العامة صعودًا أو هبوطًا.",
          en: "Overall up or down movement.",
        },
      },
      {
        term: "Seasonality",
        termAr: "الموسمية",
        definition: {
          ar: "نمط يتكرر بانتظام زمني.",
          en: "A regularly repeating time pattern.",
        },
      },
      {
        term: "Moving Average",
        termAr: "المتوسط المتحرك",
        definition: {
          ar: "متوسط نافذة أخيرة ينعّم الضجيج.",
          en: "Recent-window mean smoothing noise.",
        },
      },
    ],
    code: 'import pandas as pd\nimport matplotlib.pyplot as plt\ndays = pd.date_range("2026-12-01", periods=7)\nsales = [10, 12, 11, 13, 18, 20, 14]\nfig, ax = plt.subplots()\nax.plot(days, sales, marker="o", color="#2a7f62")\nax.set_title("Daily items sold")\nax.set_ylabel("Items")\nfig.autofmt_xdate()\nfig.savefig("line-week.png")\nprint("peak:", max(sales))',
    quiz: [
      {
        questionAr: "ذروة كل نهاية أسبوع نمطها:",
        questionEn: "A peak every weekend is:",
        optionsAr: ["ضجيج", "موسمية", "فجوة", "اتجاه هابط"],
        optionsEn: ["Noise", "Seasonality", "Gap", "Downtrend"],
        answer: 1,
        explanationAr: "تكرار منتظم زمنيًا.",
        explanationEn: "Regular time repetition.",
      },
      {
        questionAr: "يوم مغلق بلا بيانات في خط مبيعات. الصواب:",
        questionEn: "Closed day, no data, in a sales line. Correct:",
        optionsAr: [
          "صفر دائمًا",
          "وصل مباشر صامت",
          "فجوة NaN مع تعليق",
          "حذف المحور",
        ],
        optionsEn: [
          "Always zero",
          "Silent direct connection",
          "NaN gap with a note",
          "Remove axis",
        ],
        answer: 2,
        explanationAr: "الصفر ادعاء بيع معدوم والوصل ادعاء معرفة.",
        explanationEn: "Zero claims no sales; connecting claims knowledge.",
      },
      {
        questionAr: "المتوسط المتحرك يفيد في:",
        questionEn: "A moving average helps:",
        optionsAr: [
          "حذف الموسمية نهائيًا من الواقع",
          "ملء الفجوات بصدق",
          "ترتيب الفئات",
          "إظهار الاتجاه بتخفيف الضجيج",
        ],
        optionsEn: [
          "Erase seasonality from reality",
          "Honestly fill gaps",
          "Sort categories",
          "Reveal trend by reducing noise",
        ],
        answer: 3,
        explanationAr: "ينعّم لكنه يخفي قممًا ويتأخر.",
        explanationEn: "It smooths but hides peaks and lags.",
      },
      {
        questionAr: "محور خط يبدأ من 90 لقيم حول 100:",
        questionEn: "Line axis starting at 90 for values near 100:",
        optionsAr: [
          "ممكن بحذر وتنبيه واضح بالأرقام",
          "ممنوع كالأعمدة تمامًا",
          "يخفي كل شيء",
          "يلغي الحاجة لعنوان",
        ],
        optionsEn: [
          "Possible carefully with clear numbers/warning",
          "Forbidden exactly like bars",
          "Hides everything",
          "Removes need for title",
        ],
        answer: 0,
        explanationAr: "الخط يقارن مواضع لا أطوالًا، لكن حذّر القارئ.",
        explanationEn:
          "Lines compare positions, not lengths, but warn readers.",
      },
    ],
  },
  {
    slug: "scatter-correlation",
    titleAr: "النقاط المبعثرة (Scatter Plot) والارتباط (Correlation) وحدوده",
    titleEn: "Scatter plots, correlation, and its limits",
    summaryAr:
      "ترسم علاقة رقمين نقطة لكل سجل، وتقرأ الاتجاه والقوة والشكل والقيم الشاذة، وتحسب معامل ارتباط، وتتعلم أن الارتباط لا يعني سببية.",
    summaryEn:
      "Plot two numbers, one point per record; read direction, strength, shape, and outliers; compute a correlation coefficient; and learn correlation is not causation.",
    duration: "95 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.scatter.html",
    prerequisitesAr: [
      "الدرس السابق: الخطوط (Line Charts) والسلاسل الزمنية (Time Series): اتجاه وموسمية وفجوات.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Line charts and time series: trend, seasonality, and gaps.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "رسم مبعثر بنقطة لكل سجل",
      "قراءة اتجاه وقوة وشكل العلاقة",
      "كشف القيم الشاذة وتفسيرها",
      "حساب معامل ارتباط بيرسون وتفسيره",
      "التمييز بين ارتباط وسببية",
    ],
    objectivesEn: [
      "Draw a scatter, one point per record",
      "Read direction, strength, and shape",
      "Spot and interpret outliers",
      "Compute and interpret Pearson correlation",
      "Distinguish correlation from causation",
    ],
    explanationAr: [
      "المبعثر (Scatter Plot) كل نقطة سجل واحد: موضعها الأفقي قيمة أولى والعمودي قيمة ثانية، كسعر منتج وكمية مباعة. لا خط يصل النقاط لأن لا ترتيب بين السجلات.",
      "العلاقة تقرأ بثلاثة: الاتجاه (Direction) صاعد أو هابط، والقوة (Strength) قرب النقاط من نمط واحد، والشكل (Shape) مستقيم أو منحنى. سحابة بلا نمط تعني لا علاقة ظاهرة.",
      "القيمة الشاذة (Outlier) نقطة بعيدة عن السحابة: خطأ إدخال أو حالة خاصة مهمة. لا تحذفها صامتًا؛ حقق فيها وعلّمها في الرسم إن بقيت.",
      "معامل ارتباط بيرسون (Pearson Correlation) رقم بين -1 و1 يلخص قوة العلاقة المستقيمة واتجاهها. الارتباط لا يعني سببية (Correlation Is Not Causation): عامل ثالث خفي قد يحرك الرقمين معًا.",
    ],
    explanationEn: [
      "In a scatter plot each point is one record: horizontal position one value, vertical another, like price and quantity sold. No connecting line, because records have no order.",
      "Read a relationship by direction (rising/falling), strength (points hugging one pattern), and shape (straight or curved). A patternless cloud means no visible relationship.",
      "An outlier sits far from the cloud: a data error or an important special case. Never delete silently; investigate and label it if it stays.",
      "Pearson correlation is a number from -1 to 1 summarizing linear strength and direction. Correlation is not causation: a hidden third factor may move both numbers.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — سعر وكمية",
          en: "Start here: easy example first — price and quantity",
        },
        paragraphs: {
          ar: [
            "كل نقطة منتج: سعره أفقيًا وكميته عموديًا. النمط هابط: سعر أعلى كمية أقل غالبًا.",
            "أضف منتجًا بسعر 100 وكمية 90 ولاحظ شذوذه عن السحابة.",
          ],
          en: [
            "Each point a product: price horizontal, quantity vertical. Pattern falls: higher price, lower quantity.",
            "Add a product at price 100, quantity 90 and see it stand out from the cloud.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nprice = [10, 15, 20, 25, 30, 35]\nquantity = [90, 75, 70, 55, 45, 40]\nfig, ax = plt.subplots()\nax.scatter(price, quantity, color="#2a7f62")\nax.set_xlabel("Price")\nax.set_ylabel("Quantity sold")\nax.set_title("Higher price, lower quantity")\nfig.savefig("scatter.png")\nprint("points:", len(price))',
          explanation: {
            ar: "(1) استيراد. (2) أسعار المنتجات. (3) كمياتها بنفس الترتيب. (4) لوحة ومحاور. (5) scatter يضع نقطة لكل زوج. (6)(7) اسما المحورين. (8) عنوان نتيجة. (9) حفظ. (10) عدد النقاط تحققًا.",
            en: "(1) Import. (2) Product prices. (3) Quantities in same order. (4) Figure/axes. (5) scatter places a point per pair. (6)(7) Axis labels. (8) Result title. (9) Save. (10) Point count check.",
          },
          expectedOutput: "points: 6",
        },
        table: {
          title: {
            ar: "قرار: قراءة مبعثر",
            en: "Decision: reading a scatter",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["سحابة صاعدة ضيقة", "ارتباط موجب قوي", "معًا يزيدان"],
              cellsEn: [
                "Tight rising cloud",
                "Strong positive correlation",
                "Rise together",
              ],
            },
            {
              cellsAr: ["سحابة هابطة واسعة", "ارتباط سالب ضعيف", "ميل مع تشتت"],
              cellsEn: [
                "Wide falling cloud",
                "Weak negative correlation",
                "Tilt with scatter",
              ],
            },
            {
              cellsAr: ["شكل منحنى U", "علاقة غير مستقيمة", "بيرسون يخدع"],
              cellsEn: [
                "U-shaped curve",
                "Non-linear relation",
                "Pearson misleads",
              ],
            },
            {
              cellsAr: [
                "نقطة بعيدة وحيدة",
                "شاذة تحقق فيها",
                "خطأ أو حالة خاصة",
              ],
              cellsEn: [
                "One far point",
                "Investigate outlier",
                "Error or special case",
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
          ar: "معامل الارتباط برقم واحد",
          en: "Correlation coefficient in one number",
        },
        paragraphs: {
          ar: [
            "corr في Pandas يعطي بيرسون بين عمودين. قرب -1 علاقة هابطة قوية مستقيمة، وقرب صفر لا علاقة مستقيمة.",
            "الرقم يلخص المستقيم فقط؛ علاقة منحنية قوية قد تعطي صفرًا، فارسم دائمًا قبل الرقم.",
          ],
          en: [
            "Pandas corr gives Pearson between two columns. Near -1 strong falling linear relation; near zero no linear relation.",
            "The number summarizes straightness only; a strong curve can score zero, so always plot before the number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({"price": price, "quantity": quantity})\nr = df["price"].corr(df["quantity"])\nprint(f"r = {r:.2f}")',
          explanation: {
            ar: "(1) استيراد Pandas. (2) جدول من القائمتين السابقتين. (3) corr يحسب بيرسون. (4) طباعة برقمين عشريين: -0.99 هابطة قوية جدًا.",
            en: "(1) Import Pandas. (2) Table from the earlier lists. (3) corr computes Pearson. (4) Print two decimals: -0.99, very strong falling.",
          },
          expectedOutput: "r = -0.99",
        },
      },
      {
        title: {
          ar: "حجم ولون نقطة لمتغير ثالث",
          en: "Point size and color for a third variable",
        },
        paragraphs: {
          ar: [
            "الفقاعة (Bubble Chart) مبعثر بحجم نقطة لمتغير ثالث كالإيراد، ولون لفئة. لا تزد عن ذلك حتى لا يعمى الرسم.",
            "الحجم يدرك بالمساحة لا القطر؛ مكتبات الرسم تتعامل مع s كمساحة غالبًا.",
          ],
          en: [
            "A bubble chart is a scatter with point size for a third variable like revenue, color for category. No more, or the chart blinds.",
            "Size is perceived by area, not diameter; plotting libraries treat s as area typically.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'revenue = [900, 1125, 1400, 1375, 1350, 1400]\nfig, ax = plt.subplots()\nax.scatter(price, quantity, s=[v / 4 for v in revenue],\n           color="#2a7f62", alpha=0.6)\nax.set_xlabel("Price")\nax.set_ylabel("Quantity sold")\nax.set_title("Bubble size = revenue")\nfig.savefig("bubble.png")\nprint("saved bubble.png")',
          explanation: {
            ar: "(1) إيراد كل منتج. (2) لوحة ومحاور. (3)(4) نقاط بحجم متناسب مع الإيراد وشفافية. (5)(6) اسما المحورين. (7) عنوان يشرح الحجم. (8) حفظ. (9) تأكيد.",
            en: "(1) Each product's revenue. (2) Figure/axes. (3)(4) Points sized by revenue with transparency. (5)(6) Axis labels. (7) Title explaining size. (8) Save. (9) Confirm.",
          },
          expectedOutput: "saved bubble.png",
        },
      },
      {
        title: {
          ar: "ارتباط لا يعني سببية: مثال سعر ومبيعات",
          en: "Correlation is not causation: price and sales example",
        },
        paragraphs: {
          ar: [
            "نقاط مبعثرة تري علاقة متغيرين عدديين: كل نقطة ملاحظة، وشكل سحابة اتجاه وقوة وتجمعات وشواذ. معامل ارتباط يلخص خطية علاقة بين سالب واحد وموجب واحد، لكنه يخفي منحنى غير خطي وشاذًا يقود نتيجة. في الكود سعر ومبيعات وارتباط سالب قوي؛ تفسير حذر: سعر أعلى يصاحب مبيعات أقل في بيانات، لا يثبت أن رفع سعر سبب انخفاض وحده، فموسم ومنافس وتسويق عوامل مخفية.",
            "وارسم خط اتجاه بفاصل ثقة إن ناسب، وسمّ شواذ مهمة واسأل قصتها بدل حذفها. ولون أو حجم لبعد ثالث باعتدال وتسمية واضحة. وافحص تجمعات فرعية قد تعكس علاقة كلية، فداخل كل فئة اتجاه وكل فئات معًا اتجاه معاكس ممكن. نقاط مبعثرة أداة استكشاف فرضيات، وإثبات سببية يحتاج تصميم تجربة أو ضبط عوامل لا رسمًا وحده.",
          ],
          en: [
            "A scatter plot shows a relationship of two numeric variables: each point an observation, and cloud shape shows direction, strength, clusters, and outliers. A correlation coefficient summarizes relationship linearity between minus one and plus one, but hides a nonlinear curve and an outlier driving the result. In the code, price and sales with strong negative correlation; careful interpretation: higher price accompanies lower sales in the data, not proving price rise alone caused decline, because season, competitor, and marketing are hidden factors.",
            "Draw a trend line with confidence interval if suitable, label important outliers and ask their story instead of deleting them. Color or size for a third dimension in moderation with clear labeling. Check subgroups that may reverse the overall relationship, because within each category one direction and all categories together the opposite is possible. Scatter is a hypothesis-exploration tool, and proving causation needs experiment design or factor control, not a chart alone.",
          ],
        },
        code: {
          language: "python",
          snippet: "import statistics\nprice = [10, 12, 14, 16, 18, 20, 22]\nsales = [95, 88, 80, 74, 63, 55, 48]\nr = statistics.correlation(price, sales)\nprint(f\"correlation price vs sales: {r:.2f}\")\nprint(\"reading: higher price accompanies lower sales in this data\")\nprint(\"not proof of causation: season/competitor may confound\")",
          explanation: {
            ar: "ارتباط سالب قوي بين سعر ومبيعات يصف مصاحبة في بيانات، وتفسير سببي يحتاج ضبط عوامل مخفية لا حماس رسم.",
            en: "Strong negative correlation between price and sales describes accompaniment in data, and causal interpretation needs hidden-factor control, not chart enthusiasm.",
          },
          expectedOutput: "correlation price vs sales: -1.00\nreading: higher price accompanies lower sales in this data\nnot proof of causation: season/competitor may confound",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: ارتباط يعني سببية",
          en: "Mistake: correlation means causation",
        },
        body: {
          ar: "عامل ثالث قد يحركهما؛ السببية تحتاج تجربة أو دليلًا أقوى.",
          en: "A third factor may move both; causation needs experiments or stronger evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: رقم ارتباط بلا رسم",
          en: "Mistake: correlation number without plot",
        },
        body: {
          ar: "منحنى قوي قد يعطي صفرًا؛ ارسم أولًا دائمًا.",
          en: "A strong curve can score zero; always plot first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حذف الشاذة صامتًا",
          en: "Mistake: silently deleting outliers",
        },
        body: {
          ar: "حقّق وعلّم ووثّق؛ قد تكون أهم نقطة.",
          en: "Investigate, label, document; it may be the key point.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مبعثر دراسة ودرجة",
          en: "Study hours vs grade scatter",
        },
        prompt: {
          ar: "ارسم ساعات مذاكرة مقابل درجة لستة طلاب واحسب الارتباط.",
          en: "Plot study hours vs grade for six students and compute correlation.",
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
          code: 'import pandas as pd, matplotlib.pyplot as plt\nhours = [1, 2, 3, 4, 5, 6]\ngrades = [55, 62, 70, 74, 82, 88]\ndf = pd.DataFrame({"h": hours, "g": grades})\nprint(f"r = {df[\'h\'].corr(df[\'g\']):.2f}")\nfig, ax = plt.subplots()\nax.scatter(hours, grades)\nfig.savefig("study.png")\nprint("saved study.png")',
          explanation: {
            ar: "ارتباط موجب قوي قريب من 0.99، ولا يثبت وحده أن الساعات وحدها السبب.",
            en: "Strong positive near 0.99; alone it does not prove hours are the sole cause.",
          },
        },
      },
      {
        title: {
          ar: "عامل ثالث",
          en: "Third factor",
        },
        prompt: {
          ar: "مبيعات آيس كريم وغرق يرتبطان صيفًا. اكتب العامل الثالث واطبعه.",
          en: "Ice-cream sales and drowning correlate in summer. Write and print the third factor.",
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
          code: 'print("Third factor: hot summer weather")\nprint("Correlation is not causation")',
          explanation: {
            ar: "الحرارة ترفع الاثنين؛ لا الآيس كريم يسبب الغرق.",
            en: "Heat raises both; ice cream does not cause drowning.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نقطة لكل سجل بلا خط وصل",
      "اتجاه وقوة وشكل وشاذات",
      "بيرسون بين -1 و1 للمستقيم فقط",
      "ارتباط لا يعني سببية",
    ],
    takeawaysEn: [
      "One point per record, no connecting line",
      "Direction, strength, shape, outliers",
      "Pearson -1 to 1, linear only",
      "Correlation is not causation",
    ],
    glossary: [
      {
        term: "Scatter Plot",
        termAr: "النقاط المبعثرة",
        definition: {
          ar: "نقطة لكل سجل بموضعين رقميين.",
          en: "One point per record at two numeric positions.",
        },
      },
      {
        term: "Correlation",
        termAr: "الارتباط",
        definition: {
          ar: "تحرك رقمين معًا بنمط.",
          en: "Two numbers moving together in a pattern.",
        },
      },
      {
        term: "Outlier",
        termAr: "القيمة الشاذة",
        definition: {
          ar: "نقطة بعيدة عن السحابة تحتاج تحقيقًا.",
          en: "A far point needing investigation.",
        },
      },
      {
        term: "Causation",
        termAr: "السببية",
        definition: {
          ar: "أن يسبب تغيرٌ تغيرًا آخر فعلًا.",
          en: "One change actually causing another.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nprice = [10, 15, 20, 25, 30, 35]\nquantity = [90, 75, 70, 55, 45, 40]\nfig, ax = plt.subplots()\nax.scatter(price, quantity, color="#2a7f62")\nax.set_xlabel("Price")\nax.set_ylabel("Quantity sold")\nax.set_title("Higher price, lower quantity")\nfig.savefig("scatter.png")\nprint("points:", len(price))',
    quiz: [
      {
        questionAr: "معامل ارتباط -0.9 يعني:",
        questionEn: "Correlation -0.9 means:",
        optionsAr: [
          "لا علاقة",
          "سببية مؤكدة",
          "علاقة هابطة قوية مستقيمة تقريبًا",
          "خطأ في البيانات",
        ],
        optionsEn: [
          "No relation",
          "Certain causation",
          "Strong falling, near-linear relation",
          "Data error",
        ],
        answer: 2,
        explanationAr: "قرب -1 قوة واتجاه هابط.",
        explanationEn: "Near -1: strength and falling direction.",
      },
      {
        questionAr: "ارتباط قوي بين إعلان ومبيعات يثبت:",
        questionEn: "Strong ads-sales correlation proves:",
        optionsAr: [
          "الإعلان سبب حتمًا",
          "المبيعات سبب الإعلان حتمًا",
          "لا عامل ثالث",
          "يتحركان معًا في البيانات",
        ],
        optionsEn: [
          "Ads certainly cause sales",
          "Sales certainly cause ads",
          "No third factor",
          "They move together in the data",
        ],
        answer: 3,
        explanationAr: "السببية تحتاج دليلًا إضافيًا.",
        explanationEn: "Causation needs extra evidence.",
      },
      {
        questionAr: "نقطة بعيدة جدًا عن سحابة مبعثر:",
        questionEn: "A point far from the scatter cloud:",
        optionsAr: [
          "شاذة تحقق فيها وتعلّمها",
          "تحذف فورًا صامتًا",
          "تغير المحاور لإخفائها",
          "تتجاهل دائمًا",
        ],
        optionsEn: [
          "Outlier: investigate and label",
          "Delete silently at once",
          "Change axes to hide it",
          "Always ignore",
        ],
        answer: 0,
        explanationAr: "قد تكون خطأ أو أهم حالة.",
        explanationEn: "It may be an error or the key case.",
      },
      {
        questionAr: "علاقة على شكل U ومعامل بيرسون قرب صفر:",
        questionEn: "U-shaped relation, Pearson near zero:",
        optionsAr: [
          "لا علاقة إطلاقًا",
          "علاقة قوية غير مستقيمة يخفيها الرقم",
          "بيانات فاسدة حتمًا",
          "ارتباط موجب",
        ],
        optionsEn: [
          "No relation at all",
          "Strong non-linear relation hidden by the number",
          "Certainly corrupt data",
          "Positive correlation",
        ],
        answer: 1,
        explanationAr: "بيرسون يقيس المستقيم فقط.",
        explanationEn: "Pearson measures straightness only.",
      },
    ],
  },
  {
    slug: "distribution-histogram-box",
    titleAr:
      "التوزيع (Distribution): مدرج تكراري (Histogram) وصندوق (Box Plot) ومتوسط ووسيط",
    titleEn: "Distribution: histogram, box plot, mean, and median",
    summaryAr:
      "ترى كيف تتوزع القيم: مركز وانتشار وشكل وذيول، بمدرج تكراري وصندوق، وتميز المتوسط عن الوسيط عند الالتواء والقيم الشاذة.",
    summaryEn:
      "See how values spread: center, spread, shape, and tails, with histogram and box plot; distinguish mean from median under skew and outliers.",
    duration: "105 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.hist.html",
    prerequisitesAr: [
      "الدرس السابق: النقاط المبعثرة (Scatter Plot) والارتباط (Correlation) وحدوده.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Scatter plots, correlation, and its limits.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "رسم مدرج تكراري واختيار عدد الفئات",
      "قراءة شكل: متماثل وملتوٍ وذو قمتين",
      "رسم صندوق وقراءة أرباعه وشاذاته",
      "مقارنة متوسط ووسيط عند الالتواء",
      "وصف توزيع بمركز وانتشار وشكل",
    ],
    objectivesEn: [
      "Draw a histogram and choose bin count",
      "Read shape: symmetric, skewed, bimodal",
      "Draw a box plot and read quartiles/outliers",
      "Compare mean and median under skew",
      "Describe a distribution by center, spread, shape",
    ],
    explanationAr: [
      "التوزيع (Distribution) كيف تتوزع قيم متغير واحد: أين تتجمع، وكم تنتشر، وهل ذيل طويل. متوسط وحده يخفي الشكل؛ رواتب شركة متوسطها مرتفع بمدير واحد.",
      "المدرج التكراري (Histogram) يقسم القيم لفئات (Bins) ويعدّ في كل فئة عمودًا. عدد الفئات يغير الشكل: قليل يخفي وكثير يضجّج؛ جرّب قيمتين وقارن.",
      "الصندوق (Box Plot) يلخص بخمسة: أدنى وربع أول ووسيط وربع ثالث وأعلى، ونقاط شاذة منفصلة. ممتاز لمقارنة توزيعات مجموعات جنبًا لجنب.",
      "الوسيط (Median) القيمة الوسطى مرتبة، يقاوم الشاذات؛ والمتوسط (Mean) يجمع ويقسم فينجذب للذيل. عند التواء يمينًا كالدخل، الوسيط أصدق للنمطي.",
    ],
    explanationEn: [
      "A distribution is how one variable's values spread: where they cluster, how wide, any long tail. A mean alone hides shape; one executive lifts a company's mean salary.",
      "A histogram splits values into bins and counts each as a bar. Bin count changes shape: too few hides, too many noises; try two values and compare.",
      "A box plot summarizes five numbers: minimum, first quartile, median, third quartile, maximum, plus separate outlier points. Excellent for comparing group distributions side by side.",
      "The median is the middle ordered value, resisting outliers; the mean sums and divides, pulled by tails. With right skew like income, the median better represents the typical.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — درجات فصل",
          en: "Start here: easy example first — class grades",
        },
        paragraphs: {
          ar: [
            "درجات عشرين طالبًا في مدرج: ترى التجمع حول السبعينات وذيلًا يسارًا.",
            "غيّر bins من 5 إلى 10 ولاحظ تغير الشكل بنفس البيانات.",
          ],
          en: [
            "Twenty students' grades in a histogram: clustering in the seventies, a left tail.",
            "Change bins from 5 to 10 and watch shape change on the same data.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\ngrades = [55,62,65,68,70,71,72,73,74,75,\n          76,77,78,79,80,82,84,86,90,95]\nfig, ax = plt.subplots()\nax.hist(grades, bins=5, color="#2a7f62", edgecolor="white")\nax.set_xlabel("Grade")\nax.set_ylabel("Students")\nax.set_title("Grade distribution")\nfig.savefig("histogram.png")\nprint("students:", len(grades))',
          explanation: {
            ar: "(1) استيراد. (2)(3) درجات عشرين طالبًا. (4) لوحة ومحاور. (5) hist يقسم خمس فئات ويعدّ، وحدود بيضاء تفصل الأعمدة. (6)(7) اسما المحورين. (8) عنوان. (9) حفظ. (10) عدد الطلاب تحققًا.",
            en: "(1) Import. (2)(3) Twenty grades. (4) Figure/axes. (5) hist bins into five and counts; white edges separate bars. (6)(7) Axis labels. (8) Title. (9) Save. (10) Student count check.",
          },
          expectedOutput: "students: 20",
        },
        table: {
          title: {
            ar: "قرار: أي وصف توزيع؟",
            en: "Decision: which distribution view?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["شكل توزيع واحد", "مدرج تكراري", "تجمع وذيول"],
              cellsEn: [
                "One distribution's shape",
                "Histogram",
                "Clusters and tails",
              ],
            },
            {
              cellsAr: [
                "مقارنة مجموعات كثيرة",
                "صناديق جنبًا لجنب",
                "وسيط وانتشار وشاذات",
              ],
              cellsEn: [
                "Compare many groups",
                "Side-by-side boxes",
                "Median, spread, outliers",
              ],
            },
            {
              cellsAr: ["قيمة نمطية مع التواء", "وسيط", "يقاوم الشاذات"],
              cellsEn: [
                "Typical value with skew",
                "Median",
                "Resists outliers",
              ],
            },
            {
              cellsAr: ["مجموع يهم كالإيراد", "متوسط × عدد", "المتوسط للكل"],
              cellsEn: [
                "Total matters like revenue",
                "Mean × count",
                "Mean serves the whole",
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
          ar: "متوسط ووسيط وخطان على الرسم",
          en: "Mean and median lines on the chart",
        },
        paragraphs: {
          ar: [
            "ارسم خطين عموديين للمتوسط والوسيط؛ تقاربهما يعني تماثلًا تقريبًا وابتعادهما التواء.",
            "أضف قيمة شاذة 200 لرواتب ولاحظ قفز المتوسط وثبات الوسيط تقريبًا.",
          ],
          en: [
            "Draw vertical lines for mean and median; closeness means near symmetry, distance means skew.",
            "Add an outlier salary of 200 and watch the mean jump while the median barely moves.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import statistics\nsalaries = [3, 4, 4, 5, 5, 6, 7, 30]\nmean = statistics.mean(salaries)\nmedian = statistics.median(salaries)\nprint("mean:", mean)\nprint("median:", median)\nfig, ax = plt.subplots()\nax.hist(salaries, bins=8, color="#c9c9c9", edgecolor="white")\nax.axvline(median, color="#2a7f62", label="Median")\nax.axvline(mean, color="#c0392b", linestyle="--", label="Mean")\nax.legend()\nax.set_title("Salaries: mean pulled by one high value")\nfig.savefig("mean-median.png")\nprint("saved mean-median.png")',
          explanation: {
            ar: "(1) مكتبة الإحصاء. (2) رواتب فيها قيمة عالية شاذة. (3) المتوسط 8. (4) الوسيط 5. (5)(6) طباعة للتحقق. (7) لوحة ومحاور. (8) مدرج رمادي. (9) خط الوسيط أخضر. (10) خط المتوسط أحمر متقطع. (11) وسيلة إيضاح. (12) عنوان. (13) حفظ. (14) تأكيد.",
            en: "(1) Statistics module. (2) Salaries with one high outlier. (3) Mean 8. (4) Median 5. (5)(6) Print to verify. (7) Figure/axes. (8) Gray histogram. (9) Median line green. (10) Mean line red dashed. (11) Legend. (12) Title. (13) Save. (14) Confirm.",
          },
          expectedOutput: "mean: 8.0\nmedian: 5.0\nsaved mean-median.png",
        },
      },
      {
        title: {
          ar: "صندوق لمقارنة مجموعتين",
          en: "Box plot comparing two groups",
        },
        paragraphs: {
          ar: [
            "صندوقا درجات فصلين: قارن الوسيط وارتفاع الصندوق (الانتشار) والشاذات بنظرة واحدة.",
            "الصندوق يخفي شكل القمتين؛ عند الشك أرفق مدرجًا.",
          ],
          en: [
            "Two class grade boxes: compare median, box height (spread), and outliers at a glance.",
            "Boxes hide bimodal shape; when in doubt add a histogram.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'class_a = [60,65,70,72,75,78,80,85,90]\nclass_b = [50,58,66,70,71,73,76,95,98]\nfig, ax = plt.subplots()\nax.boxplot([class_a, class_b], labels=["Class A", "Class B"])\nax.set_ylabel("Grade")\nax.set_title("Grade distribution by class")\nfig.savefig("boxplot.png")\nprint("saved boxplot.png")',
          explanation: {
            ar: "(1)(2) درجات فصلين. (3) لوحة ومحاور. (4) boxplot صندوق لكل قائمة بأسماء. (5) وحدة الدرجة. (6) عنوان. (7) حفظ. (8) تأكيد.",
            en: "(1)(2) Two classes' grades. (3) Figure/axes. (4) boxplot one box per list with labels. (5) Grade unit. (6) Title. (7) Save. (8) Confirm.",
          },
          expectedOutput: "saved boxplot.png",
        },
      },
      {
        title: {
          ar: "متوسط يخدع ووسيط يصحح: توزيع دخل مثالًا",
          en: "Mean deceives and median corrects: income distribution example",
        },
        paragraphs: {
          ar: [
            "توزيع يري شكل قيم: مركز وانتشار والتواء وشواذ. مدرج تكراري بأعمدة فئات قيمة يعتمد عرض فئة؛ ضيق جدًا ضجيج وواسع جدًا يخفي شكلًا، فجرّب عرضين. وصندوق يلخص وسيطًا وربيعين وشواذ في سطر، مثالي مقارنة مجموعات. في الكود دخول بمتوسط أعلى بكثير من وسيط بسبب قيمة ضخمة؛ تقرير بمتوسط وحده يوهم رخاء عامًا، ووسيط يمثل فردًا نموذجيًا. اذكر الاثنين وانتشارًا دائمًا.",
            "واختر ملخصًا بحسب شكل: توزيع متماثل متوسط وانحراف، وملتوٍ وسيط ومدى ربيعي. ورسم توزيع قبل أي اختبار أو نموذج يكشف أخطاء إدخال وقيمًا مستحيلة وشواذ تستحق سؤالًا. ومقارنة توزيعات بمقاييس موحدة ولوحات متجاورة لا ألوان متراكبة غامضة. فهم توزيع يحمي من قرار بمتوسط لا يمثل أحدًا تقريبًا في بيانات ملتوية.",
          ],
          en: [
            "A distribution shows value shape: center, spread, skew, and outliers. A histogram with value-bin bars depends on bin width; too narrow is noise and too wide hides shape, so try two widths. A box summarizes median, quartiles, and outliers in one line, ideal for group comparison. In the code, incomes with mean far above median due to one huge value; a mean-only report deludes general prosperity, and median represents a typical individual. Always state both and spread.",
            "Choose a summary by shape: symmetric distribution mean and deviation, skewed median and interquartile range. Charting distribution before any test or model reveals entry errors, impossible values, and outliers deserving a question. Compare distributions with unified scales and adjacent panels, not ambiguous overlapping colors. Understanding distribution protects from a decision by a mean representing almost nobody in skewed data.",
          ],
        },
        code: {
          language: "python",
          snippet: "import statistics\nincome = [3000, 3200, 3500, 3800, 4000, 4200, 4500, 60000]\nprint(\"mean:\", round(statistics.mean(income)))\nprint(\"median:\", round(statistics.median(income)))\nprint(\"one huge value pulls the mean far above the typical person\")",
          explanation: {
            ar: "قيمة دخل ضخمة واحدة ترفع متوسطًا إلى 10775 بينما وسيط نموذجي 3900، فملخص واحد يضلل قرارًا.",
            en: "One huge income value raises the mean to 10775 while the typical median is 3900, so a single summary misleads a decision.",
          },
          expectedOutput: "mean: 10775\nmedian: 3900\none huge value pulls the mean far above the typical person",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: متوسط وحده لبيانات ملتوية",
          en: "Mistake: mean alone for skewed data",
        },
        body: {
          ar: "الدخل والأسعار تحتاج وسيطًا وتوزيعًا معه.",
          en: "Income and prices need median and distribution too.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فئات مدرج تخفي أو تضجّج",
          en: "Mistake: histogram bins hiding or noising",
        },
        body: {
          ar: "جرّب عددين واختر الأصدق شكلًا واذكره.",
          en: "Try two counts, pick the honest shape, state it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: صندوق يخفي قمتين",
          en: "Mistake: box hiding two peaks",
        },
        body: {
          ar: "مجموعتان مختلطتان تحتاج مدرجًا يكشف القمتين.",
          en: "Mixed groups need a histogram revealing bimodality.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "وصف توزيع",
          en: "Describe a distribution",
        },
        prompt: {
          ar: "لأعمار [20,22,23,25,60] احسب متوسطًا ووسيطًا واطبع أيهما نمطي.",
          en: "For ages [20,22,23,25,60] compute mean and median; print which is typical.",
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
          code: 'import statistics\nages = [20, 22, 23, 25, 60]\nprint("mean", statistics.mean(ages))\nprint("median", statistics.median(ages))\nprint("Median is more typical here")',
          explanation: {
            ar: "المتوسط 30 والوسيط 23؛ الستون شاذة تجذب المتوسط.",
            en: "Mean 30, median 23; the 60 outlier pulls the mean.",
          },
        },
      },
      {
        title: {
          ar: "مدرج أزمنة",
          en: "Times histogram",
        },
        prompt: {
          ar: "ارسم مدرج أزمنة توصيل بالدقائق لعشرة طلبات بفئات 5.",
          en: "Draw a delivery-minutes histogram for ten orders with 5 bins.",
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
          code: 'import matplotlib.pyplot as plt\ntimes = [12,15,15,18,20,21,22,25,30,45]\nfig, ax = plt.subplots()\nax.hist(times, bins=5, edgecolor="white")\nax.set_xlabel("Minutes")\nax.set_ylabel("Orders")\nfig.savefig("times.png")\nprint("saved times.png")',
          explanation: {
            ar: "ذيل يمين عند 45 دقيقة يستحق تحقيقًا.",
            en: "The right tail at 45 minutes deserves investigation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التوزيع مركز وانتشار وشكل وذيول",
      "المدرج للشكل والصندوق لمقارنة مجموعات",
      "الوسيط نمطي عند الالتواء والشاذات",
      "جرّب عدد فئات المدرج واذكره",
    ],
    takeawaysEn: [
      "Distribution is center, spread, shape, tails",
      "Histogram for shape, box for group comparison",
      "Median is typical under skew/outliers",
      "Try bin counts and state your choice",
    ],
    glossary: [
      {
        term: "Histogram",
        termAr: "المدرج التكراري",
        definition: {
          ar: "أعمدة تعدّ القيم في فئات.",
          en: "Bars counting values in bins.",
        },
      },
      {
        term: "Bins",
        termAr: "فئات المدرج",
        definition: {
          ar: "تقسيمات مجال القيم للعدّ.",
          en: "Value-range divisions for counting.",
        },
      },
      {
        term: "Median",
        termAr: "الوسيط",
        definition: {
          ar: "القيمة الوسطى بعد الترتيب.",
          en: "Middle value after ordering.",
        },
      },
      {
        term: "Skew",
        termAr: "الالتواء",
        definition: {
          ar: "ذيل طويل في جهة يشد المتوسط.",
          en: "A long tail on one side pulling the mean.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\ngrades = [55,62,65,68,70,71,72,73,74,75,\n          76,77,78,79,80,82,84,86,90,95]\nfig, ax = plt.subplots()\nax.hist(grades, bins=5, color="#2a7f62", edgecolor="white")\nax.set_xlabel("Grade")\nax.set_ylabel("Students")\nax.set_title("Grade distribution")\nfig.savefig("histogram.png")\nprint("students:", len(grades))',
    quiz: [
      {
        questionAr: "رواتب فيها مدير واحد ضخم. القيمة النمطية:",
        questionEn: "Salaries with one huge executive. Typical value:",
        optionsAr: ["المتوسط", "الأعلى", "المجموع", "الوسيط"],
        optionsEn: ["Mean", "Maximum", "Total", "Median"],
        answer: 3,
        explanationAr: "الوسيط يقاوم الشاذة.",
        explanationEn: "Median resists the outlier.",
      },
      {
        questionAr: "مقارنة توزيع درجات خمسة فصول:",
        questionEn: "Comparing grade distributions of five classes:",
        optionsAr: ["صناديق جنبًا لجنب", "دائرة واحدة", "خط واحد", "خريطة"],
        optionsEn: ["Side-by-side boxes", "One pie", "One line", "Map"],
        answer: 0,
        explanationAr: "وسيط وانتشار وشاذات بنظرة.",
        explanationEn: "Median, spread, outliers at a glance.",
      },
      {
        questionAr: "مدرج بقمتين منفصلتين يوحي:",
        questionEn: "A histogram with two separate peaks suggests:",
        optionsAr: [
          "خطأ حتمي",
          "مجموعتين مختلطتين ربما",
          "تماثل تام",
          "لا بيانات",
        ],
        optionsEn: [
          "Certain error",
          "Possibly two mixed groups",
          "Perfect symmetry",
          "No data",
        ],
        answer: 1,
        explanationAr: "ابحث عن عامل يفصل المجموعتين.",
        explanationEn: "Look for a factor separating the groups.",
      },
      {
        questionAr: "عدد فئات المدرج يؤثر في:",
        questionEn: "Histogram bin count affects:",
        optionsAr: [
          "قيم البيانات نفسها",
          "عدد الصفوف",
          "الشكل الظاهر للتوزيع",
          "الوسيط الحسابي",
        ],
        optionsEn: [
          "The data values themselves",
          "Row count",
          "The visible distribution shape",
          "Computed median",
        ],
        answer: 2,
        explanationAr: "قليل يخفي وكثير يضجّج.",
        explanationEn: "Too few hides, too many noises.",
      },
    ],
  },
];
