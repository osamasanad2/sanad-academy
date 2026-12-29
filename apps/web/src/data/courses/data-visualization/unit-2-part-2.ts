import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "part-to-whole-pie-treemap",
    titleAr: "الجزء من الكل (Part to Whole): دائرة (Pie) وحدودها وبدائل أقوى",
    titleEn:
      "Part to whole: pie charts, their limits, and stronger alternatives",
    summaryAr:
      "ترسم حصصًا من كل بدائرة صغيرة عند فئات قليلة، وتعرف متى تخدع الزوايا، وتستبدلها بأعمدة مرتبة أو مكدس 100% أو خريطة شجرية.",
    summaryEn:
      "Chart shares of a whole with a small pie for few categories, know when angles deceive, and replace it with sorted bars, 100% stacked, or a treemap.",
    duration: "75 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.pie.html",
    prerequisitesAr: [
      "الدرس السابق: التوزيع (Distribution): مدرج تكراري (Histogram) وصندوق (Box Plot) ومتوسط ووسيط.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Distribution: histogram, box plot, mean, and median.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "رسم دائرة بحصص ونسب مكتوبة",
      "معرفة حدود الدائرة: فئات كثيرة وحصص متقاربة",
      "استبدال أعمدة مرتبة بالمقارنة الدقيقة",
      "مكدس 100% لحصص عبر مجموعات",
      "فكرة الخريطة الشجرية للهرميات",
    ],
    objectivesEn: [
      "Draw a pie with shares and percent labels",
      "Know pie limits: many categories, close shares",
      "Replace with sorted bars for precise comparison",
      "100% stacked for shares across groups",
      "Treemap idea for hierarchies",
    ],
    explanationAr: [
      "الدائرة (Pie Chart) تقسم قرصًا لشرائح بزوايا تتناسب مع الحصص. تنجح بفئات قليلة (أربع أو أقل) وحصة مهيمنة واضحة ورسالة «جزء من كل» بسيطة.",
      "العين تقارن الأطوال أدق من الزوايا والمساحات؛ حصتان 24% و26% تبدوان متساويتين في دائرة وتفرقان فورًا في أعمدة مرتبة. لذلك الأعمدة بديل أقوى غالبًا.",
      "الدونات (Donut Chart) دائرة بفراغ وسطي يضع رقم الكل؛ لا يصلح عيوب الزوايا لكنه يعرض المجموع. والخريطة الشجرية (Treemap) مستطيلات متداخلة لهرمية كفئات داخل أقسام.",
      "شرط الحصة كلٌّ حقيقي: أجزاء تجمع 100% بلا تداخل. نسب إجابات متعددة الاختيار تجمع فوق 100 فلا دائرة لها؛ أعمدة بنسب كل خيار هي الصواب.",
    ],
    explanationEn: [
      "A pie chart splits a disc into slices with angles proportional to shares. It works with few categories (four or fewer), one clear dominant share, and a simple part-of-whole message.",
      "Eyes compare lengths more precisely than angles and areas; 24% vs 26% look equal in a pie and separate instantly in sorted bars. Bars are usually the stronger alternative.",
      "A donut is a pie with a center hole holding the total; it does not fix angle flaws but shows the whole. A treemap uses nested rectangles for hierarchies like categories within departments.",
      "Shares need a real whole: parts summing to 100% without overlap. Multiple-choice percentages sum above 100, so no pie; bars per option are correct.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — دائرة ثلاث حصص",
          en: "Start here: easy example first — three-share pie",
        },
        paragraphs: {
          ar: [
            "ثلاث فئات وحصة مهيمنة: حالة الدائرة المثالية. نسب مكتوبة على الشرائح.",
            "أضف فئات صغيرة كثيرة ولاحظ انهيار القراءة.",
          ],
          en: [
            "Three categories, one dominant: the pie's ideal case. Percentages written on slices.",
            "Add many small categories and watch readability collapse.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nlabels = ["Coffee", "Tea", "Juice"]\nshares = [50, 30, 20]\nfig, ax = plt.subplots()\nax.pie(shares, labels=labels, autopct="%1.0f%%",\n       colors=["#2a7f62", "#e0a458", "#c9c9c9"],\n       startangle=90)\nax.set_title("Share of items sold")\nfig.savefig("pie.png")\nprint("total share:", sum(shares))',
          explanation: {
            ar: "(1) استيراد. (2) أسماء الفئات. (3) حصص تجمع 100. (4) لوحة ومحاور. (5)(6)(7) pie بشرائح ونسب تلقائية وألوان وبدء من الأعلى. (8) عنوان. (9) حفظ. (10) تحقق المجموع 100.",
            en: "(1) Import. (2) Category names. (3) Shares summing to 100. (4) Figure/axes. (5)(6)(7) pie with slices, automatic percents, colors, start at top. (8) Title. (9) Save. (10) Verify total 100.",
          },
          expectedOutput: "total share: 100",
        },
        table: {
          title: {
            ar: "قرار: دائرة أم بديل؟",
            en: "Decision: pie or alternative?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["≤4 فئات وحصة مهيمنة", "دائرة/دونات", "جزء من كل بسيط"],
              cellsEn: [
                "≤4 categories, dominant share",
                "Pie/donut",
                "Simple part of whole",
              ],
            },
            {
              cellsAr: [
                "حصص متقاربة تقارن",
                "أعمدة مرتبة",
                "أطوال أدق من زوايا",
              ],
              cellsEn: [
                "Close shares to compare",
                "Sorted bars",
                "Lengths beat angles",
              ],
            },
            {
              cellsAr: ["حصص عبر مجموعات", "مكدس 100%", "تركيب يقارن"],
              cellsEn: [
                "Shares across groups",
                "100% stacked",
                "Composition compares",
              ],
            },
            {
              cellsAr: ["هرمية أقسام وفئات", "خريطة شجرية", "مستطيلات متداخلة"],
              cellsEn: [
                "Hierarchy of departments",
                "Treemap",
                "Nested rectangles",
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
          ar: "البديل الأقوى: أعمدة حصص مرتبة",
          en: "Stronger alternative: sorted share bars",
        },
        paragraphs: {
          ar: [
            "نفس البيانات أعمدة أفقية مرتبة بنسب مكتوبة؛ المقارنة أدق والترتيب فوري.",
            "قارن بعينك: أي رسم يفرق 30 من 20 أسرع؟",
          ],
          en: [
            "Same data as sorted horizontal bars with percent labels; comparison is precise, ranking instant.",
            "Compare by eye: which separates 30 from 20 faster?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'pairs = sorted(zip(shares, labels))\nfig, ax = plt.subplots()\nbars = ax.barh([p[1] for p in pairs], [p[0] for p in pairs],\n               color="#2a7f62")\nax.bar_label(bars, fmt="%g%%")\nax.set_xlabel("Share of items sold (%)")\nax.set_title("Coffee is half of sales")\nfig.savefig("share-bars.png")\nprint("saved share-bars.png")',
          explanation: {
            ar: "(1) ترتيب الحصص تصاعديًا للأفقي. (2) لوحة ومحاور. (3)(4) أعمدة أفقية مرتبة. (5) نسب عند نهاية الأعمدة. (6) وحدة النسبة. (7) عنوان نتيجة. (8) حفظ. (9) تأكيد.",
            en: "(1) Sort shares ascending for horizontal. (2) Figure/axes. (3)(4) Sorted horizontal bars. (5) Percents at bar ends. (6) Percent unit. (7) Result title. (8) Save. (9) Confirm.",
          },
          expectedOutput: "saved share-bars.png",
        },
      },
      {
        title: {
          ar: "حصص عبر مجموعات: مكدس 100% أفقي",
          en: "Shares across groups: horizontal 100% stacked",
        },
        paragraphs: {
          ar: [
            "تركيب مبيعات فرعين في شريطين أفقيين طولهما 100%؛ مقارنة الحصص مباشرة.",
            "اكتب مجموع كل فرع بجانب شريطه حتى لا يختفي الحجم.",
          ],
          en: [
            "Sales mix of two branches in two horizontal 100% bars; share comparison is direct.",
            "Write each branch total beside its bar so size does not vanish.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'branches = ["Branch A (n=90)", "Branch B (n=90)"]\ncoffee_pct = [67, 44]\ntea_pct = [33, 56]\nfig, ax = plt.subplots()\nax.barh(branches, coffee_pct, label="Coffee", color="#2a7f62")\nax.barh(branches, tea_pct, left=coffee_pct, label="Tea",\n        color="#e0a458")\nax.set_xlabel("Share (%)")\nax.legend()\nax.set_title("Sales mix by branch")\nfig.savefig("share-stacked.png")\nprint("saved share-stacked.png")',
          explanation: {
            ar: "(1) فرعان مع حجم كل منهما. (2)(3) نسب القهوة والشاي تجمع 100 لكل فرع. (4) لوحة ومحاور. (5) جزء القهوة من اليسار. (6)(7) الشاي بعده بـleft. (8) وحدة النسبة. (9) وسيلة إيضاح. (10) عنوان. (11) حفظ. (12) تأكيد.",
            en: "(1) Branches with sizes. (2)(3) Coffee/tea percents summing to 100 each. (4) Figure/axes. (5) Coffee part from left. (6)(7) Tea after it via left. (8) Percent unit. (9) Legend. (10) Title. (11) Save. (12) Confirm.",
          },
          expectedOutput: "saved share-stacked.png",
        },
      },
      {
        title: {
          ar: "دائرة قليلة شرائح أو أعمدة حصص أوضح",
          en: "Few-slice pie or clearer share bars",
        },
        paragraphs: {
          ar: [
            "جزء من كل سؤال حصة: دائرة تناسب شرائح قليلة مختلفة بوضوح ومجموع ذا معنى، وتفشل بشرائح كثيرة متقاربة لأن عينًا تقارن زوايا ومساحات بصعوبة. أعمدة مرتبة بحصة أو عمود مكدس واحد يقارن بدقة أعلى. في الكود حصص قنوات بيع وفحص عدد شرائح؛ أكثر من خمس أو ست شرائح إشارة بديل. وسمّ كل شريحة باسم ونسبة مباشرة، فوسيلة إيضاح بعيدة ترهق مطابقة ألوان.",
            "وخريطة شجرية Treemap لمساحات متداخلة هرمية كفئات ومنتجات، بمساحة تتناسب قيمة وتسميات أكبر أجزاء فقط. وتأكد مجموع حصص مئة بالمئة وفئة أخرى موثقة لا تخفي مهمًا. وثلاثية أبعاد دائرة تشوه مساحات أمامية فتمنع. اختيار جزء من كل بصدق: إن كان سؤال مقارنة دقيقة فأعمدة، وإن انطباع حصة عام بشرائح قليلة فدائرة مقبولة.",
          ],
          en: [
            "Part-to-whole is a share question: a pie suits few clearly different slices with a meaningful total, and fails with many close slices because the eye compares angles and areas with difficulty. Sorted share bars or one stacked bar compare with higher precision. The code shows sales-channel shares and slice-count check; more than five or six slices signals an alternative. Label each slice with name and percentage directly, because a distant legend tires color matching.",
            "A treemap for nested hierarchical areas like categories and products, with area proportional to value and labels for largest parts only. Ensure shares sum to one hundred percent and an 'other' category is documented, not hiding something important. Three-dimensional pie distorts front areas and is banned. Honest part-to-whole choice: if the question is precise comparison, bars; if a general share impression with few slices, a pie is acceptable.",
          ],
        },
        code: {
          language: "python",
          snippet: "shares = {\"online\": 46, \"store\": 32, \"phone\": 12, \"partner\": 10}\nprint(\"total:\", sum(shares.values()), \"%\")\nprint(\"slices:\", len(shares))\nfor name, pct in sorted(shares.items(), key=lambda kv: -kv[1]):\n    print(f\"{name:8s} {pct}% {'#' * (pct // 2)}\")\nprint(\"sorted bars compare shares more precisely than pie angles\")",
          explanation: {
            ar: "حصص قنوات مرتبة بأعمدة نصية تقارن بدقة أعلى من زوايا دائرة، ومجموعها مئة بالمئة متحقق.",
            en: "Channel shares sorted in text bars compare more precisely than pie angles, with their hundred-percent total verified.",
          },
          expectedOutput: "total: 100 %\nslices: 4\nonline   46% #######################\nstore    32% ################\nphone    12% ######\npartner  10% #####\nsorted bars compare shares more precisely than pie angles",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: دائرة بفئات كثيرة",
          en: "Mistake: pie with many categories",
        },
        body: {
          ar: "شرائح صغيرة لا تقرأ؛ أعمدة مرتبة أو جمّع «أخرى» بحذر.",
          en: "Tiny slices unreadable; sorted bars or a careful 'Other'.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دائرة لنسب لا تجمع 100",
          en: "Mistake: pie for percents not summing to 100",
        },
        body: {
          ar: "اختيار متعدد لا كل له؛ أعمدة لكل خيار.",
          en: "Multiple choice has no whole; bars per option.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مقارنة دائرتين بأحجام مختلفة",
          en: "Mistake: comparing two pies of different sizes",
        },
        body: {
          ar: "المساحات تخدع؛ مكدس 100% مع مجاميع.",
          en: "Areas deceive; 100% stacked with totals.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "دائرة أم أعمدة؟",
          en: "Pie or bars?",
        },
        prompt: {
          ar: "حصص ستة منتجات متقاربة. اختر وبرر وارسم اختيارك.",
          en: "Shares of six close products. Choose, justify, and draw your choice.",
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
          code: 'import matplotlib.pyplot as plt\nproducts = ["A","B","C","D","E","F"]\nshares = [22, 20, 18, 16, 13, 11]\npairs = sorted(zip(shares, products))\nfig, ax = plt.subplots()\nax.barh([p[1] for p in pairs], [p[0] for p in pairs])\nax.set_xlabel("Share (%)")\nfig.savefig("six-shares.png")\nprint("Bars: close shares need lengths")',
          explanation: {
            ar: "ست فئات متقاربة تحتاج أطوال أعمدة لا زوايا دائرة.",
            en: "Six close categories need bar lengths, not pie angles.",
          },
        },
      },
      {
        title: {
          ar: "تحقق الكل",
          en: "Verify the whole",
        },
        prompt: {
          ar: "تحقق أن حصص [40,35,25] تجمع 100 واطبع حصة أكبرها.",
          en: "Verify shares [40,35,25] sum to 100 and print the largest share.",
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
          code: 'shares = [40, 35, 25]\nprint("sum:", sum(shares))\nprint("largest:", max(shares), "%")',
          explanation: {
            ar: "المجموع 100 والأكبر 40%.",
            en: "Sum 100, largest 40%.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الدائرة لفئات قليلة وحصة مهيمنة فقط",
      "الأطوال أدق من الزوايا للمقارنة",
      "لا دائرة بلا كل يجمع 100%",
      "مكدس 100% لحصص عبر مجموعات",
    ],
    takeawaysEn: [
      "Pie only for few categories, dominant share",
      "Lengths beat angles for comparison",
      "No pie without a 100% whole",
      "100% stacked for shares across groups",
    ],
    glossary: [
      {
        term: "Pie Chart",
        termAr: "الرسم الدائري",
        definition: {
          ar: "شرائح زواياها بنسب الحصص.",
          en: "Slices with angles proportional to shares.",
        },
      },
      {
        term: "Donut Chart",
        termAr: "رسم الدونات",
        definition: {
          ar: "دائرة بفراغ وسطي لرقم الكل.",
          en: "Pie with center hole for the total.",
        },
      },
      {
        term: "Treemap",
        termAr: "الخريطة الشجرية",
        definition: {
          ar: "مستطيلات متداخلة لهرمية وحصص.",
          en: "Nested rectangles for hierarchy and shares.",
        },
      },
      {
        term: "Share",
        termAr: "الحصة",
        definition: {
          ar: "جزء من كل كنسبة مئوية.",
          en: "Part of a whole as a percentage.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nlabels = ["Coffee", "Tea", "Juice"]\nshares = [50, 30, 20]\nfig, ax = plt.subplots()\nax.pie(shares, labels=labels, autopct="%1.0f%%",\n       colors=["#2a7f62", "#e0a458", "#c9c9c9"],\n       startangle=90)\nax.set_title("Share of items sold")\nfig.savefig("pie.png")\nprint("total share:", sum(shares))',
    quiz: [
      {
        questionAr: "حصص 24% و26% تقارن بدقة أكبر في:",
        questionEn: "24% vs 26% compares more precisely in:",
        optionsAr: ["أعمدة مرتبة", "دائرة", "دونات", "خريطة شجرية"],
        optionsEn: ["Sorted bars", "Pie", "Donut", "Treemap"],
        answer: 0,
        explanationAr: "الأطوال أدق إدراكيًا من الزوايا.",
        explanationEn: "Lengths are perceptually finer than angles.",
      },
      {
        questionAr: "نسب اختيار متعدد تجمع 160%. الرسم الصواب:",
        questionEn: "Multiple-choice percents sum to 160%. Correct chart:",
        optionsAr: ["دائرة", "أعمدة نسبة لكل خيار", "دونات", "مكدس 100%"],
        optionsEn: ["Pie", "Percent bars per option", "Donut", "100% stacked"],
        answer: 1,
        explanationAr: "لا كل حقيقي يجمع 100.",
        explanationEn: "No real whole sums to 100.",
      },
      {
        questionAr: "دائرة تنجح عندما:",
        questionEn: "A pie succeeds when:",
        optionsAr: [
          "عشر فئات متقاربة",
          "مقارنة سنتين",
          "فئات قليلة وحصة مهيمنة ورسالة بسيطة",
          "قيم سالبة",
        ],
        optionsEn: [
          "Ten close categories",
          "Comparing two years",
          "Few categories, dominant share, simple message",
          "Negative values",
        ],
        answer: 2,
        explanationAr: "شرطها البساطة والهيمنة.",
        explanationEn: "Its conditions: simplicity and dominance.",
      },
      {
        questionAr: "مقارنة تركيب مبيعات فرعين:",
        questionEn: "Comparing sales mix of two branches:",
        optionsAr: [
          "دائرتان مختلفتا الحجم",
          "خط زمني",
          "مبعثر",
          "مكدس 100% مع المجاميع",
        ],
        optionsEn: [
          "Two differently sized pies",
          "Time line",
          "Scatter",
          "100% stacked with totals",
        ],
        answer: 3,
        explanationAr: "حصص تقارن وحجم لا يختفي.",
        explanationEn: "Shares compare, size preserved.",
      },
    ],
  },
  {
    slug: "maps-geospatial-choropleth",
    titleAr:
      "الخرائط (Maps) والبيانات الجغرافية: خريطة ملونة (Choropleth) وتطبيع بالمعدل",
    titleEn: "Maps and geospatial data: choropleth maps and rate normalization",
    summaryAr:
      "ترسم قيمة لكل منطقة على خريطة، وتطبع بالمعدل لكل فرد بدل العدد الخام، وتختار تدرجًا آمنًا وشريط ألوان واضحًا، وتعرف متى الخريطة ليست الجواب.",
    summaryEn:
      "Map a value per region, normalize by per-person rate instead of raw counts, choose a safe gradient and clear colorbar, and know when a map is not the answer.",
    duration: "85 دقيقة",
    source: "https://matplotlib.org/stable/users/explain/colors/colormaps.html",
    prerequisitesAr: [
      "الدرس السابق: الجزء من الكل (Part to Whole): دائرة (Pie) وحدودها وبدائل أقوى.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Part to whole: pie charts, their limits, and stronger alternatives.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "شرح الخريطة الملونة Choropleth",
      "التطبيع: معدل لكل 100 ألف بدل عدد خام",
      "اختيار تدرج لوني وشريط ألوان بوحدة",
      "نقاط على خريطة لمواقع وأحداث",
      "قرار: خريطة أم أعمدة مرتبة؟",
    ],
    objectivesEn: [
      "Explain a choropleth map",
      "Normalize: rate per 100k instead of raw count",
      "Choose gradient and colorbar with unit",
      "Points on a map for locations/events",
      "Decide: map or sorted bars?",
    ],
    explanationAr: [
      "البيانات الجغرافية (Geospatial Data) قيم مرتبطة بمكان: محافظة أو مدينة أو إحداثيات. الخريطة الملونة (Choropleth) تلوّن كل منطقة بلون يمثل قيمتها على تدرج.",
      "التطبيع (Normalization) قسمة العدد على حجم السكان للحصول على معدل (Rate): إصابات لكل 100 ألف نسمة. مدينة كبيرة تتصدر العدد الخام دائمًا تقريبًا، والمعدل يقارن بعدل.",
      "شريط الألوان (Colorbar) مفتاح التدرج: يربط اللون برقم ووحدة. بلا شريط أو بوحدة غامضة تصبح الخريطة لوحة فنية لا دليلًا.",
      "مساحة المنطقة على الخريطة ليست قيمتها: محافظة واسعة قليلة السكان تهيمن بصريًا. إن كان السؤال ترتيب مناطق فقط فأعمدة مرتبة بالمعدل أدق وأسرع.",
    ],
    explanationEn: [
      "Geospatial data are values tied to place: province, city, or coordinates. A choropleth colors each region by its value on a gradient.",
      "Normalization divides counts by population to get a rate: cases per 100,000 people. A big city almost always leads raw counts; rates compare fairly.",
      "The colorbar is the gradient key linking color to number and unit. Without it, or with a vague unit, a map is artwork, not evidence.",
      "A region's map area is not its value: a vast sparse province dominates visually. If the question is only ranking regions, sorted bars by rate are more precise and faster.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — معدل قبل الخريطة",
          en: "Start here: easy example first — rate before map",
        },
        paragraphs: {
          ar: [
            "قبل أي خريطة احسب المعدل: مدينة أ إصابات أكثر عددًا لكن معدلها أقل من ب الصغيرة.",
            "غيّر سكان ب ولاحظ انعكاس الترتيب بين العدد والمعدل.",
          ],
          en: [
            "Before any map compute rates: city A has more cases but a lower rate than small city B.",
            "Change B's population and watch ranking flip between count and rate.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["A", "B"],\n    "cases": [1000, 300],\n    "population": [1000000, 100000],\n})\ndf["rate_per_100k"] = df["cases"] / df["population"] * 100000\nprint(df[["city", "cases", "rate_per_100k"]])',
          explanation: {
            ar: "(1) استيراد Pandas. (2) بناء الجدول. (3) مدينتان. (4) إصابات خام. (5) سكان كل مدينة. (6) إغلاق. (7) المعدل: قسمة على السكان وضرب 100 ألف. (8) عرض العدد والمعدل معًا للمقارنة.",
            en: "(1) Import Pandas. (2) Build table. (3) Two cities. (4) Raw cases. (5) Populations. (6) Close. (7) Rate: divide by population, times 100k. (8) Show count and rate together.",
          },
          expectedOutput:
            "  city  cases  rate_per_100k\n0    A   1000          100.0\n1    B    300          300.0",
        },
        table: {
          title: {
            ar: "قرار: خريطة أم بديل؟",
            en: "Decision: map or alternative?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "نمط مكاني يهم",
                "خريطة ملونة بالمعدل",
                "الجغرافيا جزء من الرسالة",
              ],
              cellsEn: [
                "Spatial pattern matters",
                "Choropleth by rate",
                "Geography is part of message",
              ],
            },
            {
              cellsAr: [
                "ترتيب مناطق فقط",
                "أعمدة مرتبة بالمعدل",
                "أطوال أدق من ألوان",
              ],
              cellsEn: [
                "Ranking regions only",
                "Sorted bars by rate",
                "Lengths beat colors",
              ],
            },
            {
              cellsAr: ["مواقع فروع وأحداث", "نقاط على خريطة", "أين تتركز؟"],
              cellsEn: [
                "Branch/event locations",
                "Points on map",
                "Where do they cluster?",
              ],
            },
            {
              cellsAr: [
                "عدد خام بسكان مختلفين",
                "طبّع لمعدل أولًا",
                "العدد يظلم الصغير",
              ],
              cellsEn: [
                "Raw counts, differing populations",
                "Normalize to rate first",
                "Counts punish small places",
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
          ar: "خريطة شبكية مبسطة بتدرج وشريط ألوان",
          en: "Simplified grid map with gradient and colorbar",
        },
        paragraphs: {
          ar: [
            "بدون مكتبات جغرافية ثقيلة: شبكة مربعات تمثل مناطق، لونها بالمعدل، وشريط ألوان بوحدة. الفكرة نفسها في خرائط حقيقية بملفات حدود.",
            "في العمل الحقيقي تستبدل الشبكة بملف حدود GeoJSON ومكتبة جغرافية، وتبقى قواعد المعدل والتدرج والشريط.",
          ],
          en: [
            "Without heavy geo libraries: a grid of squares as regions, colored by rate, with a unit colorbar. Real maps with boundary files follow the same idea.",
            "In real work you swap the grid for a GeoJSON boundary file and a geo library; rate, gradient, and colorbar rules stay.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nimport numpy as np\nrates = np.array([[100, 140, 90],\n                  [300, 180, 120],\n                  [80, 110, 160]])\nfig, ax = plt.subplots()\nimage = ax.imshow(rates, cmap="viridis")\nax.set_title("Cases per 100k by region")\nbar = fig.colorbar(image, ax=ax)\nbar.set_label("Per 100,000 people")\nax.set_xticks([])\nax.set_yticks([])\nfig.savefig("choropleth-grid.png")\nprint("max rate:", rates.max())',
          explanation: {
            ar: "(1)(2) استيراد الرسم وNumPy. (3)(4)(5) مصفوفة معدلات تسع مناطق. (6) لوحة ومحاور. (7) imshow يلون كل مربع بمعدله بتدرج viridis. (8) عنوان بالوحدة. (9) شريط ألوان. (10) وحدة الشريط. (11)(12) إخفاء علامات محاور لا معنى لها. (13) حفظ. (14) أعلى معدل تحققًا.",
            en: "(1)(2) Import plotting and NumPy. (3)(4)(5) Rate matrix for nine regions. (6) Figure/axes. (7) imshow colors each square by rate in viridis. (8) Title with unit. (9) Colorbar. (10) Colorbar unit. (11)(12) Hide meaningless axis ticks. (13) Save. (14) Max rate check.",
          },
          expectedOutput: "max rate: 300",
        },
      },
      {
        title: {
          ar: "نقاط مواقع وحجم بقيمة",
          en: "Location points sized by value",
        },
        paragraphs: {
          ar: [
            "فروع على إحداثيات: نقطة لكل فرع وحجمها مبيعاته ولونها منطقته. خريطة نقاط تجيب أين تتركز الفروع؟",
            "لا تضع نقاطًا دقيقة لعناوين أفراد؛ الخصوصية في درس الأخلاقيات.",
          ],
          en: [
            "Branches at coordinates: a point per branch, size by sales, color by region. A point map answers where branches cluster.",
            "Never plot exact individual addresses; privacy comes in the ethics lesson.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'lon = [31.2, 31.4, 30.1, 32.0]\nlat = [30.0, 30.2, 29.9, 31.1]\nsales = [90, 50, 70, 40]\nfig, ax = plt.subplots()\nax.scatter(lon, lat, s=[v * 3 for v in sales],\n           color="#2a7f62", alpha=0.6)\nax.set_xlabel("Longitude")\nax.set_ylabel("Latitude")\nax.set_title("Branch locations, size = sales")\nfig.savefig("map-points.png")\nprint("branches:", len(lon))',
          explanation: {
            ar: "(1) خطوط طول الفروع. (2) خطوط عرضها. (3) مبيعات كل فرع. (4) لوحة ومحاور. (5)(6) نقاط بحجم متناسب مع المبيعات وشفافية. (7)(8) اسما الإحداثيات. (9) عنوان يشرح الحجم. (10) حفظ. (11) عدد الفروع.",
            en: "(1) Branch longitudes. (2) Latitudes. (3) Each branch's sales. (4) Figure/axes. (5)(6) Points sized by sales with transparency. (7)(8) Coordinate labels. (9) Title explaining size. (10) Save. (11) Branch count.",
          },
          expectedOutput: "branches: 4",
        },
      },
      {
        title: {
          ar: "خريطة ملونة بمعدل لا بعدد خام",
          en: "Choropleth by rate, not raw count",
        },
        paragraphs: {
          ar: [
            "خريطة ملونة Choropleth تلون مناطق بقيمة، وخطرها الأول عدد خام: مدينة كبيرة تبدو أشد دائمًا لأن سكانها أكثر، لا لأن ظاهرة أعلى معدلًا. طبّع بمعدل لكل ألف ساكن أو نسبة، واذكر مقامًا في عنوان. في الكود مدينتان بعدد ومعدل يعكسان ترتيبًا؛ قرار موارد بمعدل يختلف جذريًا عن عدد. وخطر ثانٍ مساحة منطقة بصرية: منطقة واسعة قليلة سكان تهيمن عينًا رغم أهمية أقل.",
            "وتدرج لون واحد من فاتح لغامق لكمية، وفئات مقياس بحدود ذات معنى لا حدود تخفي فرقًا أو تصنعه. وبيانات جغرافية بمصدر وحدود وتاريخ، فحدود إدارية تتغير. وخريطة بلا سؤال مكاني حقيقي زخرفة؛ جدول مرتب قد يجيب مقارنة مدن أسرع. اسأل: هل مكان جزء من قرار كتوزيع فروع وخدمات؟ إن نعم خريطة قوية، وإلا أعمدة أصدق.",
          ],
          en: [
            "A choropleth colors regions by value, and its first danger is raw count: a big city always looks more intense because its population is larger, not because the phenomenon's rate is higher. Normalize by rate per thousand residents or percentage, and state the denominator in the title. In the code, two cities by count and rate reverse ranking; a resource decision by rate differs radically from count. A second danger is region visual area: a wide sparsely populated region dominates the eye despite less importance.",
            "A single color gradient light to dark for quantity, and scale classes with meaningful boundaries, not boundaries hiding or manufacturing a difference. Geographic data with source, boundaries, and date, because administrative boundaries change. A map without a real spatial question is decoration; a sorted table may answer city comparison faster. Ask: is place part of a decision like branch and service distribution? If yes, a map is strong; otherwise bars are honester.",
          ],
        },
        code: {
          language: "python",
          snippet: "cities = [(\"Big City\", 900, 1_000_000), (\"Small Town\", 200, 100_000)]\n# (name, cases, population)\nfor name, cases, pop in cities:\n    print(f\"{name}: {cases} cases, rate {cases/pop*1000:.1f} per 1000\")\nprint(\"raw count ranks Big City first; rate ranks Small Town first\")",
          explanation: {
            ar: "عدد خام يرتب مدينة كبيرة أولًا ومعدل لكل ألف يعكس ترتيبًا، فتطبيع شرط خريطة عادلة لا تحسين اختياري.",
            en: "Raw count ranks the big city first and rate per thousand reverses ranking, so normalization is a fair-map condition, not optional improvement.",
          },
          expectedOutput: "Big City: 900 cases, rate 0.9 per 1000\nSmall Town: 200 cases, rate 2.0 per 1000\nraw count ranks Big City first; rate ranks Small Town first",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: تلوين بعدد خام",
          en: "Mistake: coloring by raw count",
        },
        body: {
          ar: "الكبيرة تتصدر دائمًا؛ المعدل لكل فرد هو العدل.",
          en: "Big places always lead; per-person rate is fair.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خريطة بلا شريط ألوان ووحدة",
          en: "Mistake: map without colorbar/unit",
        },
        body: {
          ar: "اللون بلا رقم لوحة لا دليل.",
          en: "Color without numbers is artwork, not evidence.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساحة منطقة توهم بأهمية",
          en: "Mistake: region area implying importance",
        },
        body: {
          ar: "واسعة قليلة السكان تهيمن بصريًا؛ فكر في أعمدة.",
          en: "Vast sparse regions dominate visually; consider bars.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "احسب معدلات",
          en: "Compute rates",
        },
        prompt: {
          ar: "مدينتان: ج 500 إصابة و250 ألف نسمة، د 200 و50 ألفًا. احسب المعدلين لكل 100 ألف.",
          en: "Two cities: C 500 cases/250k people, D 200/50k. Compute rates per 100k.",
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
          code: 'for name, cases, pop in [("C", 500, 250000), ("D", 200, 50000)]:\n    print(name, cases / pop * 100000)',
          explanation: {
            ar: "المخرجات C 200.0 ثم D 400.0؛ د أعلى معدلًا رغم عدد أقل.",
            en: "Output C 200.0 then D 400.0; D higher rate despite fewer cases.",
          },
        },
      },
      {
        title: {
          ar: "خريطة أم أعمدة؟",
          en: "Map or bars?",
        },
        prompt: {
          ar: "سؤالان: أين تتركز الإصابات جغرافيًا؟ أي محافظة أعلى معدلًا؟ اختر لكل واطبع.",
          en: "Two questions: where do cases cluster geographically? Which province has the highest rate? Choose and print.",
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
          code: 'print("Cluster where? -> choropleth map by rate")\nprint("Highest rate? -> sorted bars by rate")',
          explanation: {
            ar: "النمط المكاني خريطة والترتيب أعمدة مرتبة.",
            en: "Spatial pattern map; ranking sorted bars.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الخريطة الملونة لون لكل منطقة بقيمتها",
      "طبّع لمعدل لكل فرد قبل التلوين",
      "شريط ألوان بوحدة أو لا خريطة",
      "الترتيب فقط؟ أعمدة مرتبة أدق",
    ],
    takeawaysEn: [
      "Choropleth colors each region by value",
      "Normalize to per-person rate before coloring",
      "Colorbar with unit or no map",
      "Ranking only? Sorted bars are finer",
    ],
    glossary: [
      {
        term: "Choropleth",
        termAr: "الخريطة الملونة",
        definition: {
          ar: "مناطق ملونة بقيمها على تدرج.",
          en: "Regions colored by value on a gradient.",
        },
      },
      {
        term: "Normalization",
        termAr: "التطبيع",
        definition: {
          ar: "قسمة على حجم للحصول على معدل عادل.",
          en: "Dividing by size for a fair rate.",
        },
      },
      {
        term: "Rate",
        termAr: "المعدل",
        definition: {
          ar: "عدد لكل وحدة سكان ك100 ألف.",
          en: "Count per population unit like 100k.",
        },
      },
      {
        term: "Colorbar",
        termAr: "شريط الألوان",
        definition: {
          ar: "مفتاح يربط اللون برقم ووحدة.",
          en: "Key linking color to number and unit.",
        },
      },
    ],
    code: 'import pandas as pd\ndf = pd.DataFrame({\n    "city": ["A", "B"],\n    "cases": [1000, 300],\n    "population": [1000000, 100000],\n})\ndf["rate_per_100k"] = df["cases"] / df["population"] * 100000\nprint(df[["city", "cases", "rate_per_100k"]])',
    quiz: [
      {
        questionAr: "مدينة كبيرة تتصدر خريطة إصابات بعدد خام. المشكلة:",
        questionEn: "A big city leads a raw-count case map. Problem:",
        optionsAr: [
          "لونها غامق",
          "سكانها أكثر؛ المعدل أعدل",
          "اسمها طويل",
          "حدودها واسعة",
        ],
        optionsEn: [
          "Its color is dark",
          "More people; rate is fairer",
          "Its name is long",
          "Its borders are wide",
        ],
        answer: 1,
        explanationAr: "العدد الخام يكافئ الحجم لا الخطر.",
        explanationEn: "Raw counts reward size, not risk.",
      },
      {
        questionAr: "شريط الألوان وظيفته:",
        questionEn: "The colorbar's job:",
        optionsAr: [
          "تزيين الخريطة",
          "حذف المناطق الصغيرة",
          "ربط اللون برقم ووحدة",
          "ترتيب المدن",
        ],
        optionsEn: [
          "Decorate the map",
          "Remove small regions",
          "Link color to number and unit",
          "Sort cities",
        ],
        answer: 2,
        explanationAr: "بلاه اللون بلا معنى كمي.",
        explanationEn: "Without it color has no quantitative meaning.",
      },
      {
        questionAr: "سؤال «أي محافظة أعلى معدلًا؟» فقط. الأدق:",
        questionEn: "'Which province has the highest rate?' only. Finest:",
        optionsAr: [
          "خريطة ملونة",
          "نقاط مواقع",
          "دائرة",
          "أعمدة مرتبة بالمعدل",
        ],
        optionsEn: [
          "Choropleth",
          "Location points",
          "Pie",
          "Sorted bars by rate",
        ],
        answer: 3,
        explanationAr: "الأطوال تقارن أدق من الألوان.",
        explanationEn: "Lengths compare finer than colors.",
      },
      {
        questionAr: "معدل 300 لكل 100 ألف يعني:",
        questionEn: "A rate of 300 per 100k means:",
        optionsAr: [
          "300 حالة مقابل كل 100 ألف نسمة",
          "300 ألف حالة",
          "300 مدينة",
          "نسبة 300%",
        ],
        optionsEn: [
          "300 cases per 100,000 people",
          "300,000 cases",
          "300 cities",
          "300 percent",
        ],
        answer: 0,
        explanationAr: "معدل مطبع بحجم السكان.",
        explanationEn: "A population-normalized rate.",
      },
    ],
  },
  {
    slug: "heatmaps-small-multiples-advanced-choice",
    titleAr:
      "خرائط حرارية (Heatmaps) ولوحات صغيرة (Small Multiples) وإعادة صنع رسم سيئ",
    titleEn: "Heatmaps, small multiples, and remaking a bad chart",
    summaryAr:
      "ترسم مصفوفة قيم بخريطة حرارية كساعة×يوم، وتقارن مجموعات بلوحات صغيرة بنفس المقاييس، وتعيد صنع رسم مزدحم إلى رسم واضح خطوة خطوة.",
    summaryEn:
      "Chart a value matrix as a heatmap like hour×day, compare groups with small multiples on shared scales, and remake a cluttered chart into a clear one step by step.",
    duration: "95 دقيقة",
    source:
      "https://matplotlib.org/stable/api/_as_gen/matplotlib.axes.Axes.imshow.html",
    prerequisitesAr: [
      "الدرس السابق: الخرائط (Maps) والبيانات الجغرافية: خريطة ملونة (Choropleth) وتطبيع بالمعدل.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Maps and geospatial data: choropleth maps and rate normalization.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "رسم خريطة حرارية لمصفوفة قيم",
      "تسمية صفوف وأعمدة وكتابة قيم الخلايا",
      "لوحات صغيرة بمقاييس موحدة للمقارنة",
      "تشخيص ازدحام رسم وإعادة صنعه",
      "اختيار متقدم بين أنواع متقاربة",
    ],
    objectivesEn: [
      "Draw a heatmap for a value matrix",
      "Label rows/columns and annotate cell values",
      "Small multiples with shared scales",
      "Diagnose chart clutter and remake it",
      "Advanced choice among similar types",
    ],
    explanationAr: [
      "الخريطة الحرارية (Heatmap) جدول ملون: صفوف وأعمدة وكل خلية لونها بقيمتها، كمبيعات ساعة×يوم تكشف ذروة مساء الجمعة بنظرة. تدرج واحد وشريط ألوان وقيم مكتوبة عند الحاجة.",
      "اللوحات الصغيرة (Small Multiples) رسوم صغيرة متكررة بنفس النوع والمقاييس لمجموعات مختلفة: خط لكل فرع في لوحته. العين تقارن الأشكال بلا تشابك خطوط كثيرة في رسم واحد.",
      "شرط المقارنة العادلة مقاييس موحدة (Shared Scales): نفس حدود المحاور في كل لوحة، وإلا لوحة صغيرة القيم تبدو كالكبيرة. وحّد واذكر ذلك.",
      "إعادة الصنع (Chart Remake) مهارة مهنية: شخّص الازدحام (ألوان كثيرة، ثلاثي أبعاد، محور مقصوص، عنوان غامض) ثم أعد البناء بسؤال واحد ونوع مناسب وترتيب وتسمية مباشرة.",
    ],
    explanationEn: [
      "A heatmap is a colored table: rows, columns, each cell colored by value—like hour×day sales revealing Friday-evening peaks at a glance. One gradient, a colorbar, and cell values when needed.",
      "Small multiples repeat the same chart type and scales for different groups: one line per branch in its own panel. Eyes compare shapes without many tangled lines in one chart.",
      "Fair comparison needs shared scales: identical axis limits in every panel, else small-value panels look like big ones. Unify and say so.",
      "Chart remaking is a professional skill: diagnose clutter—many colors, 3D, truncated axis, vague title—then rebuild with one question, fitting type, sorting, and direct labels.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — حرارة أسبوع",
          en: "Start here: easy example first — week heatmap",
        },
        paragraphs: {
          ar: [
            "صفوف أيام وأعمدة فترات: أغمق خلية ذروة مبيعات. اكتب القيم داخل الخلايا لقراءة دقيقة.",
            "غيّر قيمة خلية لتصبح الأعلى ولاحظ انتقال الذروة البصرية.",
          ],
          en: [
            "Rows days, columns periods: darkest cell is the sales peak. Write values inside cells for precision.",
            "Change a cell to become highest and watch the visual peak move.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nimport numpy as np\nsales = np.array([[5, 8, 12],\n                  [6, 9, 20],\n                  [4, 7, 10]])\nfig, ax = plt.subplots()\nimage = ax.imshow(sales, cmap="viridis")\nax.set_xticks([0, 1, 2], ["Morning", "Noon", "Evening"])\nax.set_yticks([0, 1, 2], ["Thu", "Fri", "Sat"])\nfor i in range(3):\n    for j in range(3):\n        ax.text(j, i, sales[i, j], ha="center", color="white")\nfig.colorbar(image, ax=ax, label="Items")\nax.set_title("Sales by day and period")\nfig.savefig("heatmap.png")\nprint("peak:", sales.max())',
          explanation: {
            ar: "(1)(2) استيراد الرسم وNumPy. (3)(4)(5) مصفوفة مبيعات أيام×فترات. (6) لوحة ومحاور. (7) imshow يلون الخلايا. (8)(9) أسماء الفترات والأيام. (10)(11)(12) حلقتان تكتبان قيمة كل خلية. (13) شريط ألوان بوحدة. (14) عنوان. (15) حفظ. (16) الذروة تحققًا.",
            en: "(1)(2) Import plotting/NumPy. (3)(4)(5) Day×period sales matrix. (6) Figure/axes. (7) imshow colors cells. (8)(9) Period/day labels. (10)(11)(12) Nested loops write each cell value. (13) Colorbar with unit. (14) Title. (15) Save. (16) Peak check.",
          },
          expectedOutput: "peak: 20",
        },
        table: {
          title: {
            ar: "قرار: حرارة أم لوحات أم رسم واحد؟",
            en: "Decision: heatmap, multiples, or one chart?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["مصفوفة صف×عمود", "خريطة حرارية", "نمط خلايا بنظرة"],
              cellsEn: [
                "Row×column matrix",
                "Heatmap",
                "Cell pattern at a glance",
              ],
            },
            {
              cellsAr: [
                "مجموعات كثيرة تتشابك",
                "لوحات صغيرة موحدة",
                "شكل لكل مجموعة",
              ],
              cellsEn: [
                "Many tangled groups",
                "Shared-scale multiples",
                "Shape per group",
              ],
            },
            {
              cellsAr: [
                "سلسلتان أو ثلاث",
                "رسم واحد بتسمية مباشرة",
                "مقارنة في مكان واحد",
              ],
              cellsEn: [
                "Two or three series",
                "One chart, direct labels",
                "Comparison in one place",
              ],
            },
            {
              cellsAr: [
                "رسم مزدحم موروث",
                "تشخيص ثم إعادة صنع",
                "سؤال ونوع وترتيب",
              ],
              cellsEn: [
                "Inherited cluttered chart",
                "Diagnose then remake",
                "Question, type, sorting",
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
          ar: "لوحات صغيرة بمقاييس موحدة",
          en: "Small multiples with shared scales",
        },
        paragraphs: {
          ar: [
            "خط لكل فرع في لوحته بنفس حدود المحور العمودي؛ شكل النمو يقارن بعدل.",
            "sharey=True يفرض مقياسًا موحدًا تلقائيًا في subplots.",
          ],
          en: [
            "One line per branch in its panel with identical y-limits; growth shapes compare fairly.",
            "sharey=True enforces a shared scale automatically in subplots.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'branches = {\n    "A": [10, 12, 15, 14],\n    "B": [20, 19, 22, 25],\n    "C": [5, 7, 6, 9],\n    "D": [12, 12, 13, 13],\n}\nfig, axes = plt.subplots(2, 2, sharex=True, sharey=True)\nfor ax, (name, values) in zip(axes.flat, branches.items()):\n    ax.plot(values, marker="o", color="#2a7f62")\n    ax.set_title(f"Branch {name}")\nfig.suptitle("Weekly sales by branch (shared scale)")\nfig.tight_layout()\nfig.savefig("small-multiples.png")\nprint("saved small-multiples.png")',
          explanation: {
            ar: "(1) قاموس فروع. (2)-(5) قيم كل فرع أسبوعيًا. (6) إغلاق. (7) شبكة لوحات 2×2 بمقاييس موحدة. (8) حلقة على اللوحات والفروع معًا. (9) خط كل فرع. (10) عنوان لوحته. (11) عنوان عام يذكر توحيد المقياس. (12) منع قص. (13) حفظ. (14) تأكيد.",
            en: "(1) Branch dictionary. (2)-(5) Weekly values per branch. (6) Close. (7) 2×2 panels, shared scales. (8) Loop panels and branches together. (9) Each branch line. (10) Panel title. (11) Overall title noting shared scale. (12) Prevent clipping. (13) Save. (14) Confirm.",
          },
          expectedOutput: "saved small-multiples.png",
        },
      },
      {
        title: {
          ar: "إعادة صنع: من مزدحم إلى واضح",
          en: "Remake: from cluttered to clear",
        },
        paragraphs: {
          ar: [
            "رسم سيئ: دائرة عشر فئات بألوان قوس قزح وعنوان «بيانات». الإعادة: أعمدة أفقية مرتبة بلون واحد مبرز وعنوان نتيجة.",
            "اكتب تشخيصك ثلاث نقاط قبل إعادة البناء؛ الإعادة بلا تشخيص ذوق لا مهنة.",
          ],
          en: [
            "Bad chart: ten-category rainbow pie titled 'Data'. Remake: sorted horizontal bars, one highlight color, result title.",
            "Write a three-point diagnosis before rebuilding; remaking without diagnosis is taste, not craft.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'products = ["A","B","C","D","E"]\nshares = [30, 25, 20, 15, 10]\npairs = sorted(zip(shares, products))\ncolors = ["#c9c9c9"] * 4 + ["#2a7f62"]\nfig, ax = plt.subplots()\nbars = ax.barh([p[1] for p in pairs], [p[0] for p in pairs],\n               color=colors)\nax.bar_label(bars, fmt="%g%%")\nax.set_title("Product A leads with 30% of sales")\nax.set_xlabel("Share (%)")\nfig.savefig("remake.png")\nprint("saved remake.png")',
          explanation: {
            ar: "(1)(2) منتجات وحصصها. (3) ترتيب تصاعدي للأفقي. (4) رمادي للكل وقوي للأعلى أخيرًا. (5) لوحة ومحاور. (6)(7) أعمدة مرتبة مبرزة. (8) نسب عند النهايات. (9) عنوان نتيجة. (10) وحدة. (11) حفظ. (12) تأكيد.",
            en: "(1)(2) Products and shares. (3) Ascending sort for horizontal. (4) Gray all, strong for top last. (5) Figure/axes. (6)(7) Sorted highlighted bars. (8) Percents at ends. (9) Result title. (10) Unit. (11) Save. (12) Confirm.",
          },
          expectedOutput: "saved remake.png",
        },
      },
      {
        title: {
          ar: "خريطة حرارية لساعة ويوم ولوحات صغيرة بمقياس واحد",
          en: "Heatmap for hour and day, small multiples with one scale",
        },
        paragraphs: {
          ar: [
            "خريطة حرارية جدول ملون يري نمط بعدين: طلبات بساعة ويوم تكشف ذروة مساء جمعة في نظرة. تدرج لون واحد ووسيلة مقياس وتسميات صفوف وأعمدة، وقيم نصية عند حاجة دقة. في الكود مصفوفة طلبات صغيرة وأعلى خلية؛ نمط يقرأ من لون وتأكيد برقم. وحذر فئات مقياس: حدود لون قد تصنع قفزة بصرية عند فرق صغير، فمقياس متصل أو حدود معلنة.",
            "ولوحات صغيرة Small Multiples رسوم متماثلة لكل فئة بمقاييس موحدة، تقارن أنماط مدن أو منتجات بلا ازدحام خطوط. توحيد مقياس شرط مقارنة عادلة، وترتيب لوحات بقيمة أو معنى. وإعادة صنع رسم سيئ تمرين مهني: حدد عيوبه، أعد بناءه ببيانات نفسها، واشرح كل تغيير. اختيار متقدم ليس رسمًا نادرًا بل أنسب شكل لسؤال متعدد أبعاد بلا تضليل.",
          ],
          en: [
            "A heatmap is a colored table showing a two-dimension pattern: orders by hour and day reveal a Friday-evening peak at a glance. A single color gradient, scale legend, row and column labels, and text values when precision is needed. In the code, a small orders matrix and top cell; pattern reads from color with number confirmation. Beware scale classes: color boundaries may manufacture a visual jump at a small difference, so a continuous scale or declared boundaries.",
            "Small multiples are identical charts per category with unified scales, comparing city or product patterns without line crowding. Scale unification is a fair-comparison condition, and panels ordered by value or meaning. Remaking a bad chart is a professional exercise: identify its flaws, rebuild it with the same data, and explain each change. Advanced choice is not a rare chart but the most suitable shape for a multi-dimension question without misleading.",
          ],
        },
        code: {
          language: "python",
          snippet: "orders = {\"Fri\": [20, 35, 80, 95], \"Sat\": [30, 55, 90, 70]}\nhours = [\"12:00\", \"15:00\", \"18:00\", \"21:00\"]\nbest = max((v, day, hours[i]) for day, row in orders.items()\n           for i, v in enumerate(row))\nprint(\"peak cell:\", best[1], best[2], best[0], \"orders\")\nfor day, row in orders.items():\n    print(day, row)",
          explanation: {
            ar: "مصفوفة يوم وساعة تكشف ذروة جمعة مساء برقم أعلى خلية، وخريطة حرارية تجعل نمطها مرئيًا بنظرة.",
            en: "A day-and-hour matrix reveals a Friday-evening peak by top-cell number, and a heatmap makes its pattern visible at a glance.",
          },
          expectedOutput: "peak cell: Fri 21:00 95 orders\nFri [20, 35, 80, 95]\nSat [30, 55, 90, 70]",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: لوحات بمقاييس مختلفة",
          en: "Mistake: panels with different scales",
        },
        body: {
          ar: "صغير يبدو ككبير؛ وحّد الحدود واذكرها.",
          en: "Small looks big; unify limits and state them.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حرارة بلا قيم ولا شريط",
          en: "Mistake: heatmap without values/colorbar",
        },
        body: {
          ar: "لون بلا رقم انطباع لا قراءة.",
          en: "Color without numbers is impression, not reading.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثلاثي أبعاد للزينة",
          en: "Mistake: decorative 3D",
        },
        body: {
          ar: "يشوه الأطوال والزوايا؛ ثنائي الأبعاد أصدق.",
          en: "Distorts lengths/angles; 2D is honester.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "حرارة مصغرة",
          en: "Mini heatmap",
        },
        prompt: {
          ar: "مصفوفة 2×2 مبيعات صباح/مساء ليومين؛ ارسمها بقيم وشريط.",
          en: "2×2 morning/evening sales for two days; draw with values and colorbar.",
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
          code: 'import matplotlib.pyplot as plt, numpy as np\ndata = np.array([[5, 12], [7, 20]])\nfig, ax = plt.subplots()\nimage = ax.imshow(data, cmap="viridis")\nax.set_xticks([0, 1], ["Morning", "Evening"])\nax.set_yticks([0, 1], ["Thu", "Fri"])\nfig.colorbar(image, ax=ax, label="Items")\nfig.savefig("mini-heat.png")\nprint("peak:", data.max())',
          explanation: {
            ar: "الذروة 20 مساء الجمعة.",
            en: "Peak 20 on Friday evening.",
          },
        },
      },
      {
        title: {
          ar: "شخّص وأعد",
          en: "Diagnose and remake",
        },
        prompt: {
          ar: "اكتب ثلاث مشاكل في دائرة عشر فئات قوس قزح بلا نسب، واطبعها.",
          en: "Write three problems in a ten-category rainbow pie without percents; print them.",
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
          code: 'problems = ["Too many slices to read",\n            "Rainbow colors carry no meaning",\n            "No percent labels"]\nfor p in problems:\n    print("-", p)',
          explanation: {
            ar: "التشخيص يقود الإعادة لأعمدة مرتبة مبرزة.",
            en: "Diagnosis leads to sorted highlighted bars.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الحرارة جدول ملون لنمط صف×عمود",
      "لوحات صغيرة بمقاييس موحدة دائمًا",
      "تشخيص قبل إعادة صنع أي رسم",
      "ثلاثي الأبعاد الزخرفي يشوه",
    ],
    takeawaysEn: [
      "Heatmap is a colored row×column table",
      "Small multiples always on shared scales",
      "Diagnose before remaking any chart",
      "Decorative 3D distorts",
    ],
    glossary: [
      {
        term: "Heatmap",
        termAr: "الخريطة الحرارية",
        definition: {
          ar: "جدول خلاياه ملونة بقيمها.",
          en: "Table with cells colored by value.",
        },
      },
      {
        term: "Small Multiples",
        termAr: "اللوحات الصغيرة",
        definition: {
          ar: "رسوم متكررة بنفس المقاييس لمجموعات.",
          en: "Repeated same-scale charts for groups.",
        },
      },
      {
        term: "Shared Scales",
        termAr: "المقاييس الموحدة",
        definition: {
          ar: "حدود محاور متطابقة للمقارنة العادلة.",
          en: "Identical axis limits for fair comparison.",
        },
      },
      {
        term: "Chart Remake",
        termAr: "إعادة صنع الرسم",
        definition: {
          ar: "تشخيص ازدحام وإعادة بناء بوضوح.",
          en: "Diagnosing clutter and rebuilding clearly.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nimport numpy as np\nsales = np.array([[5, 8, 12],\n                  [6, 9, 20],\n                  [4, 7, 10]])\nfig, ax = plt.subplots()\nimage = ax.imshow(sales, cmap="viridis")\nax.set_xticks([0, 1, 2], ["Morning", "Noon", "Evening"])\nax.set_yticks([0, 1, 2], ["Thu", "Fri", "Sat"])\nfor i in range(3):\n    for j in range(3):\n        ax.text(j, i, sales[i, j], ha="center", color="white")\nfig.colorbar(image, ax=ax, label="Items")\nax.set_title("Sales by day and period")\nfig.savefig("heatmap.png")\nprint("peak:", sales.max())',
    quiz: [
      {
        questionAr: "مبيعات ساعة×يوم لاكتشاف ذروة نمط:",
        questionEn: "Hour×day sales to find peak pattern:",
        optionsAr: ["دائرة", "مبعثر", "خريطة حرارية", "صندوق"],
        optionsEn: ["Pie", "Scatter", "Heatmap", "Box"],
        answer: 2,
        explanationAr: "مصفوفة ملونة تكشف النمط بنظرة.",
        explanationEn: "Colored matrix reveals pattern at a glance.",
      },
      {
        questionAr: "شرط عدالة اللوحات الصغيرة:",
        questionEn: "Fairness condition for small multiples:",
        optionsAr: [
          "ألوان مختلفة لكل لوحة",
          "عناوين طويلة",
          "حجم أكبر",
          "مقاييس موحدة في كل لوحة",
        ],
        optionsEn: [
          "Different colors per panel",
          "Long titles",
          "Bigger size",
          "Shared scales in every panel",
        ],
        answer: 3,
        explanationAr: "بدونها صغير يبدو ككبير.",
        explanationEn: "Without it small looks big.",
      },
      {
        questionAr: "عشرة خطوط متشابكة في رسم واحد. الحل:",
        questionEn: "Ten tangled lines in one chart. Solution:",
        optionsAr: [
          "لوحات صغيرة لكل سلسلة",
          "ألوان أكثر",
          "خطوط أسمك",
          "حذف المحاور",
        ],
        optionsEn: [
          "Small multiples per series",
          "More colors",
          "Thicker lines",
          "Remove axes",
        ],
        answer: 0,
        explanationAr: "شكل كل سلسلة في لوحتها.",
        explanationEn: "Each series shape in its panel.",
      },
      {
        questionAr: "أول خطوة إعادة صنع رسم سيئ:",
        questionEn: "First step remaking a bad chart:",
        optionsAr: [
          "تغيير ألوانه عشوائيًا",
          "تشخيص مشاكله كتابة",
          "تكبيره",
          "إضافة ثلاثي أبعاد",
        ],
        optionsEn: [
          "Randomly recolor",
          "Write its diagnosis",
          "Enlarge it",
          "Add 3D",
        ],
        answer: 1,
        explanationAr: "التشخيص يقود الإعادة.",
        explanationEn: "Diagnosis drives the remake.",
      },
    ],
  },
];
