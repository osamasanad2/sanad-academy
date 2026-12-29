import type { CourseLesson } from "@/data/course-types";

export const dataVisualizationUnit3Part2Lessons: CourseLesson[] = [
  {
    slug: "ethics-misleading-charts-privacy",
    titleAr:
      "الأخلاقيات (Ethics): رسوم مضللة (Misleading Charts) وخصوصية وانتقاء",
    titleEn: "Ethics: misleading charts, privacy, and cherry-picking",
    summaryAr:
      "تكشف حيل التضليل: محور مقصوص وانتقاء فترة ومحور مزدوج ومساحات خادعة، وتحمي خصوصية الأفراد، وتلتزم مصدرًا وحدودًا وسياقًا كاملًا.",
    summaryEn:
      "Expose misleading tricks: truncated axes, cherry-picked periods, dual axes, deceptive areas; protect individual privacy; and commit to source, limitations, and full context.",
    duration: "105 دقيقة",
    source: "https://matplotlib.org/stable/users/explain/axes/axes_intro.html",
    prerequisitesAr: [
      "الدرس السابق: تصميم اللوحات وأداؤها ومشاركتها: تخزين مؤقت وعربي RTL وإتاحة.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Dashboard design, performance, and sharing: caching, Arabic RTL, and accessibility.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "كشف محور أعمدة مقصوص وإصلاحه",
      "كشف انتقاء فترة زمنية مضلل",
      "نقد محور مزدوج ومساحات خادعة",
      "حماية خصوصية بتجميع وإخفاء هوية",
      "قائمة أمانة: مصدر وسياق وحدود",
    ],
    objectivesEn: [
      "Spot and fix a truncated bar axis",
      "Spot misleading period cherry-picking",
      "Critique dual axes and deceptive areas",
      "Protect privacy by aggregation/anonymization",
      "Honesty checklist: source, context, limits",
    ],
    explanationAr: [
      "الرسم المضلل (Misleading Chart) صحيح الأرقام كاذب الانطباع: محور مقصوص يضخم فرقًا، أو فترة منتقاة تخفي اتجاهًا، أو مساحة أيقونة تتضاعف مربعًا. الأمانة في الانطباع لا الرقم فقط.",
      "انتقاء البيانات (Cherry-Picking) اختيار فترة أو مجموعة تؤيد قصتك وإخفاء الباقي. اعرض السياق الكامل أو برر الاختيار بمعيار معلن قبل النتيجة.",
      "المحور المزدوج (Dual Axis) مقياسان على رسم واحد قد يصنعان تقاطعًا وارتباطًا وهميًا بضبط الحدود. غالبًا لوحتان أو تطبيع لمؤشر واحد أصدق.",
      "الخصوصية (Privacy): لا تنشر نقاط أفراد بعناوين أو رواتب فردية؛ جمّع لمجموعات كافية الحجم، واحذف معرفات، وراجع خطر إعادة التعرف من تركيبات نادرة.",
    ],
    explanationEn: [
      "A misleading chart has correct numbers and a false impression: truncated axis exaggerating a gap, cherry-picked period hiding trend, icon area squaring growth. Honesty lives in impression, not numbers only.",
      "Cherry-picking selects a period or group supporting your story and hides the rest. Show full context or justify selection by a criterion declared before results.",
      "A dual axis—two scales on one chart—can manufacture crossings and fake correlation by tuning limits. Two panels or indexing to one base is usually honester.",
      "Privacy: never publish individual points with addresses or salaries; aggregate to sufficiently large groups, remove identifiers, and check re-identification risk from rare combinations.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — محور مقصوص وإصلاحه",
          en: "Start here: easy example first — truncated axis and fix",
        },
        paragraphs: {
          ar: [
            "قيما 95 و100 بمحور يبدأ 90 يبدو الفرق مضاعفًا. الإصلاح صفر للأعمدة أو نقاط بمحور معلن.",
            "احسب النسبة الحقيقية: فرق 5 من 95 نحو 5% لا ضعفًا.",
          ],
          en: [
            "Values 95 and 100 with axis from 90 look doubled. Fix: zero for bars or dots with declared axis.",
            "Compute the true ratio: 5 over 95 is about 5%, not double.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import matplotlib.pyplot as plt\nlabels = ["A", "B"]\nvalues = [95, 100]\nfig, axes = plt.subplots(1, 2)\naxes[0].bar(labels, values, color="#c0392b")\naxes[0].set_ylim(90, 102)\naxes[0].set_title("Misleading: starts at 90")\naxes[1].bar(labels, values, color="#2a7f62")\naxes[1].set_ylim(0, 110)\naxes[1].set_title("Honest: starts at 0")\nfig.savefig("truncated.png")\nprint("true gain %:", round((100-95)/95*100, 1))',
          explanation: {
            ar: "(1) استيراد. (2) فئتان. (3) قيمتان متقاربتان. (4) لوحتان للمقارنة. (5) أعمدة مضللة. (6) محور مقصوص من 90. (7) عنوان يسمي التضليل. (8) أعمدة صادقة. (9) محور من صفر. (10) عنوان الصدق. (11) حفظ. (12) نسبة حقيقية تحققًا.",
            en: "(1) Import. (2) Two categories. (3) Close values. (4) Two panels to compare. (5) Misleading bars. (6) Axis truncated at 90. (7) Title naming it. (8) Honest bars. (9) Axis from zero. (10) Honesty title. (11) Save. (12) True percent check.",
          },
          expectedOutput: "true gain %: 5.3",
        },
        table: {
          title: {
            ar: "قرار: كشف تضليل وإصلاحه",
            en: "Decision: spot and fix misleading tricks",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["محور أعمدة مقصوص", "ابدأ صفرًا", "أطوال صادقة"],
              cellsEn: [
                "Truncated bar axis",
                "Start at zero",
                "Honest lengths",
              ],
            },
            {
              cellsAr: ["فترة منتقاة", "سياق كامل مع تعليم", "اتجاه لا يخفى"],
              cellsEn: [
                "Cherry-picked period",
                "Full context marked",
                "Trend not hidden",
              ],
            },
            {
              cellsAr: [
                "محور مزدوج مضبوط",
                "لوحتان أو مؤشر موحد",
                "لا تقاطع وهمي",
              ],
              cellsEn: [
                "Tuned dual axis",
                "Two panels or indexed",
                "No fake crossing",
              ],
            },
            {
              cellsAr: [
                "نقاط أفراد حساسة",
                "تجميع وإخفاء هوية",
                "خصوصية محفوظة",
              ],
              cellsEn: [
                "Sensitive individual points",
                "Aggregate and anonymize",
                "Privacy preserved",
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
          ar: "انتقاء فترة مقابل سياق كامل",
          en: "Cherry-picked period vs full context",
        },
        paragraphs: {
          ar: [
            "هبوط شهر منتقى يخفي نمو سنة. اعرض السنة وعلّم الشهر داخل سياقه.",
            "اسأل دائمًا: ماذا قبل الفترة المعروضة وبعدها؟",
          ],
          en: [
            "A cherry-picked month's drop hides a year's growth. Show the year and mark the month in context.",
            "Always ask: what came before and after the shown period?",
          ],
        },
        code: {
          language: "python",
          snippet:
            'months = list(range(1, 13))\nsales = [80,82,85,88,90,95,100,102,98,105,108,110]\nfig, ax = plt.subplots()\nax.plot(months, sales, marker="o", color="#2a7f62")\nax.annotate("One dip in a growing year", xy=(9, 98),\n            xytext=(5, 84), arrowprops={"arrowstyle": "->"})\nax.set_xlabel("Month")\nax.set_ylabel("Items")\nax.set_title("Full year context")\nfig.savefig("context.png")\nprint("year change %:", round((110-80)/80*100))',
          explanation: {
            ar: "(1) أشهر سنة. (2) مبيعات نامية مع هبوط واحد. (3) لوحة ومحاور. (4) خط السنة كاملة. (5)(6) تعليق يضع الهبوط في سياقه. (7)(8) اسما المحورين. (9) عنوان سياق. (10) حفظ. (11) تغير السنة تحققًا.",
            en: "(1) Year months. (2) Growing sales with one dip. (3) Figure/axes. (4) Full-year line. (5)(6) Annotation placing dip in context. (7)(8) Axis labels. (9) Context title. (10) Save. (11) Year change check.",
          },
          expectedOutput: "year change %: 38",
        },
      },
      {
        title: {
          ar: "خصوصية: تجميع قبل النشر",
          en: "Privacy: aggregate before publishing",
        },
        paragraphs: {
          ar: [
            "رواتب أفراد لا تنشر نقاطًا؛ متوسطات أقسام كبيرة الحجم تنشر. مجموعة صغيرة جدًا قد تكشف فردًا.",
            "احذف أسماء ومعرفات وراجع تركيبات نادرة قبل أي مشاركة.",
          ],
          en: [
            "Individual salaries are not published as points; large-department means are. A tiny group can expose a person.",
            "Remove names/identifiers and review rare combinations before sharing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndf = pd.DataFrame({\n    "dept": ["Sales"]*4 + ["Tech"]*4,\n    "salary": [3,4,4,5, 6,7,7,8],\n})\nsummary = df.groupby("dept")["salary"].agg(["mean", "count"])\nprint(summary)\nprint("Publish department means, not individual salaries")',
          explanation: {
            ar: "(1) استيراد Pandas. (2) بناء جدول. (3) قسمان مكرران. (4) رواتب فردية داخلية. (5) إغلاق. (6) تجميع متوسط وعدد لكل قسم. (7) عرض الملخص الآمن. (8) قاعدة النشر مطبوعة.",
            en: "(1) Import Pandas. (2) Build table. (3) Two departments repeated. (4) Internal individual salaries. (5) Close. (6) Aggregate mean/count per department. (7) Show safe summary. (8) Publishing rule printed.",
          },
          expectedOutput:
            "       mean  count\ndept              \nSales   4.0      4\nTech    7.0      4\nPublish department means, not individual salaries",
        },
      },
      {
        title: {
          ar: "فحص تضليل قبل نشر: محور وانتقاء وخصوصية",
          en: "Misleading check before publishing: axis, selection, and privacy",
        },
        paragraphs: {
          ar: [
            "رسم مضلل بأدوات كثيرة: محور مقصوص يضخم فرقًا، وفترة منتقاة تخفي اتجاهًا معاكسًا، ومقياس مزدوج يصنع علاقة، ودائرة ثلاثية تشوه حصصًا، ومتوسط يخفي توزيعًا. في الكود فحص قائمة قبل نشر؛ اسأل هل سأقبل هذا رسم لو أيد نتيجة أعاكسها؟ انتقاء بيانات وفترة بقاعدة معلنة قبل رؤية نتيجة يحمي من صيد دلالة. واعرض فترة كاملة أو علل اختيارًا بسياق عمل لا نتيجة مرغوبة.",
            "وخصوصية بيانات أشخاص: تجميع يخفي أفرادًا، وحذف معرّفات، وحذر مجموعات صغيرة تكشف فردًا بتقاطع فلاتر. وموافقة وغرض جمع يحددان استخدامًا ونشرًا. ورسم عن فئات حساسة بلا وصم أو تعميم ظالم، وسياق يمنع قراءة عنصرية أو جنسية مختزلة. أخلاقيات تصور ثقة طويلة؛ رسم مضلل واحد مكشوف يهدم مصداقية تقارير سنوات.",
          ],
          en: [
            "A misleading chart has many tools: a truncated axis inflating difference, a selected period hiding opposite trend, dual scale manufacturing relationship, three-dimensional pie distorting shares, and a mean hiding distribution. The code shows a pre-publish checklist; ask would I accept this chart if it supported a result I oppose? Selecting data and period by a declared rule before seeing the result protects from significance hunting. Show the full period or justify choice by business context, not desired result.",
            "Privacy of people's data: aggregation hiding individuals, removing identifiers, and caution with small groups revealing an individual by filter intersection. Consent and collection purpose bound use and publishing. Charting sensitive categories without stigma or unjust generalization, with context preventing reductive readings. Visualization ethics is long trust; one exposed misleading chart destroys years of report credibility.",
          ],
        },
        code: {
          language: "python",
          snippet: "checks = [\"bar axis starts at zero\", \"full period shown or choice justified\",\n          \"source and date stated\", \"no individual identifiable\",\n          \"mean shown with median/spread\"]\nfor c in checks:\n    print(\"[ ]\", c)\nprint(\"publish only when every box is honestly checked\")",
          explanation: {
            ar: "قائمة فحص قبل نشر تصيد محورًا مقصوصًا وانتقاء فترة وكشف أفراد، فتحمي ثقة جمهور قبل وقوع ضرر.",
            en: "A pre-publish checklist catches truncated axis, period selection, and individual exposure, protecting audience trust before harm occurs.",
          },
          expectedOutput: "[ ] bar axis starts at zero\n[ ] full period shown or choice justified\n[ ] source and date stated\n[ ] no individual identifiable\n[ ] mean shown with median/spread\npublish only when every box is honestly checked",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: أرقام صحيحة وانطباع كاذب",
          en: "Mistake: correct numbers, false impression",
        },
        body: {
          ar: "الأمانة في ما يراه القارئ لا جدولك الداخلي.",
          en: "Honesty is what readers see, not your internal table.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء مصدر أو حدود",
          en: "Mistake: hiding source or limits",
        },
        body: {
          ar: "مصدر وفترة وحذف مفقود تعلن دائمًا.",
          en: "Source, period, dropped missing always declared.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أيقونات مساحتها تتضاعف",
          en: "Mistake: icons whose area multiplies",
        },
        body: {
          ar: "طول مضاعف يعني مساحة أربعة أضعاف؛ أطوال أعمدة أصدق.",
          en: "Double length means quadruple area; bar lengths honester.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "أصلح محورًا",
          en: "Fix an axis",
        },
        prompt: {
          ar: "قيما 48 و50 رسما بمحور من 45. ارسم الصادق واحسب النسبة الحقيقية.",
          en: "Values 48 and 50 drawn from axis 45. Draw honestly and compute true percent.",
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
          code: 'import matplotlib.pyplot as plt\nfig, ax = plt.subplots()\nax.bar(["A", "B"], [48, 50])\nax.set_ylim(0, 55)\nfig.savefig("honest.png")\nprint("gain %:", round((50-48)/48*100, 1))',
          explanation: {
            ar: "المكسب الحقيقي 4.2% لا ما يوحي به القص.",
            en: "True gain 4.2%, not what truncation implies.",
          },
        },
      },
      {
        title: {
          ar: "قائمة أمانة",
          en: "Honesty checklist",
        },
        prompt: {
          ar: "اكتب خمسة فحوص قبل نشر رسم واطبعها مرقمة.",
          en: "Write five pre-publish chart checks and print numbered.",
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
          code: 'checks = ["Zero baseline for bars", "Full context shown",\n          "Source and period stated", "Missing data documented",\n          "Privacy aggregated"]\nfor i, c in enumerate(checks, 1):\n    print(i, c)',
          explanation: {
            ar: "قائمة قصيرة تمنع أكثر التضليل شيوعًا.",
            en: "A short list preventing common misleading tricks.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الأمانة انطباع صادق لا رقم صحيح فقط",
      "سياق كامل ضد انتقاء الفترة",
      "محور مزدوج يصنع وهمًا غالبًا",
      "جمّع وأخفِ هوية قبل النشر",
    ],
    takeawaysEn: [
      "Honesty is true impression, not just correct numbers",
      "Full context against cherry-picking",
      "Dual axes often manufacture illusion",
      "Aggregate and anonymize before publishing",
    ],
    glossary: [
      {
        term: "Misleading Chart",
        termAr: "الرسم المضلل",
        definition: {
          ar: "أرقام صحيحة وانطباع كاذب.",
          en: "Correct numbers, false impression.",
        },
      },
      {
        term: "Cherry-Picking",
        termAr: "انتقاء البيانات",
        definition: {
          ar: "اختيار ما يؤيد القصة وإخفاء الباقي.",
          en: "Selecting supporting data, hiding the rest.",
        },
      },
      {
        term: "Dual Axis",
        termAr: "المحور المزدوج",
        definition: {
          ar: "مقياسان على رسم واحد قد يوهمَان بارتباط.",
          en: "Two scales on one chart, may fake correlation.",
        },
      },
      {
        term: "Privacy",
        termAr: "الخصوصية",
        definition: {
          ar: "حماية هوية الأفراد وبياناتهم الحساسة.",
          en: "Protecting individual identity and sensitive data.",
        },
      },
    ],
    code: 'import matplotlib.pyplot as plt\nlabels = ["A", "B"]\nvalues = [95, 100]\nfig, axes = plt.subplots(1, 2)\naxes[0].bar(labels, values, color="#c0392b")\naxes[0].set_ylim(90, 102)\naxes[0].set_title("Misleading: starts at 90")\naxes[1].bar(labels, values, color="#2a7f62")\naxes[1].set_ylim(0, 110)\naxes[1].set_title("Honest: starts at 0")\nfig.savefig("truncated.png")\nprint("true gain %:", round((100-95)/95*100, 1))',
    quiz: [
      {
        questionAr: "أعمدة 95 و100 بمحور من 90 توهم:",
        questionEn: "Bars 95/100 from axis 90 imply:",
        optionsAr: [
          "فرقًا صفريًا",
          "تساويًا تامًا",
          "هبوطًا",
          "فرقًا مضاعفًا وهو نحو 5%",
        ],
        optionsEn: [
          "Zero gap",
          "Exact equality",
          "A decline",
          "Doubled gap; truly about 5%",
        ],
        answer: 3,
        explanationAr: "القص يضخم الانطباع.",
        explanationEn: "Truncation exaggerates impression.",
      },
      {
        questionAr: "عرض شهر هابط فقط من سنة نامية:",
        questionEn: "Showing only a down month from a growing year:",
        optionsAr: [
          "انتقاء فترة مضلل",
          "سياق كامل",
          "تطبيع معدل",
          "إخفاء هوية",
        ],
        optionsEn: [
          "Misleading cherry-picking",
          "Full context",
          "Rate normalization",
          "Anonymization",
        ],
        answer: 0,
        explanationAr: "يخفي الاتجاه العام.",
        explanationEn: "Hides the overall trend.",
      },
      {
        questionAr: "نشر رواتب أفراد بنقاط وأسماء:",
        questionEn: "Publishing individual salaries as named points:",
        optionsAr: [
          "أمانة قصوى",
          "انتهاك خصوصية؛ جمّع بأقسام",
          "تطبيع",
          "قصة جيدة",
        ],
        optionsEn: [
          "Ultimate honesty",
          "Privacy violation; aggregate by department",
          "Normalization",
          "Good story",
        ],
        answer: 1,
        explanationAr: "التجميع يحمي الأفراد.",
        explanationEn: "Aggregation protects individuals.",
      },
      {
        questionAr: "محور مزدوج بحدود مضبوطة قد يصنع:",
        questionEn: "A tuned dual axis can manufacture:",
        optionsAr: [
          "مصدرًا واضحًا",
          "خصوصية",
          "تقاطعًا وارتباطًا وهميًا",
          "ترتيبًا حجميًا",
        ],
        optionsEn: [
          "Clear source",
          "Privacy",
          "Fake crossing/correlation",
          "Size ranking",
        ],
        answer: 2,
        explanationAr: "لوحتان أصدق غالبًا.",
        explanationEn: "Two panels usually honester.",
      },
    ],
  },
  {
    slug: "professional-workflow-portfolio",
    titleAr:
      "سير عمل مهني (Professional Workflow): قابلية إعادة إنتاج وقاموس بيانات ومعرض أعمال",
    titleEn:
      "Professional workflow: reproducibility, data dictionary, and portfolio",
    summaryAr:
      "تنظم مشروع تصور كمحترف: مجلدات وسكربت يعيد الإنتاج وقاموس بيانات وفحص جودة، وتختار بين كود وأدوات ذكاء أعمال، وتبني معرض أعمال.",
    summaryEn:
      "Organize a visualization project professionally: folders, a reproducible script, data dictionary, quality checks; choose code vs BI tools; and build a portfolio.",
    duration: "75 دقيقة",
    source: "https://pandas.pydata.org/docs/user_guide/io.html",
    prerequisitesAr: [
      "الدرس السابق: الأخلاقيات (Ethics): رسوم مضللة (Misleading Charts) وخصوصية وانتقاء.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Ethics: misleading charts, privacy, and cherry-picking.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "هيكل مشروع: بيانات وسكربتات ومخرجات",
      "سكربت واحد يعيد إنتاج كل الرسوم",
      "قاموس بيانات يشرح كل عمود",
      "فحص جودة آلي قبل النشر",
      "اختيار كود أو BI وبناء معرض أعمال",
    ],
    objectivesEn: [
      "Project structure: data, scripts, outputs",
      "One script reproducing every chart",
      "Data dictionary explaining every column",
      "Automated quality checks before publishing",
      "Choose code or BI and build a portfolio",
    ],
    explanationAr: [
      "قابلية إعادة الإنتاج (Reproducibility) أن يشغّل غيرك سكربتك على البيانات فيحصل على رسومك نفسها. لا خطوات يدوية خفية ولا أرقام منسوخة بيد.",
      "قاموس البيانات (Data Dictionary) جدول يشرح كل عمود: معناه ووحدته ومصدره وقيمه الممكنة. بدونه يخمن كل قارئ جديد معنى sales_total.",
      "أدوات ذكاء الأعمال (BI Tools) كTableau وPower BI لوحات سحب وإفلات سريعة لفرق العمل؛ الكود أعمق تخصيصًا وأتمتة ومراجعة نسخ. كثير من المحترفين يجمعون: استكشاف بالكود ولوحة تشغيل بـBI.",
      "معرض الأعمال (Portfolio) ثلاث إلى خمس قصص بيانات كاملة: سؤال وبيانات وتنظيف ورسم وقرار وحدود، بروابط سكربتات. مشروع واحد عميق صادق أقوى من عشر صور جميلة بلا سياق.",
    ],
    explanationEn: [
      "Reproducibility means others run your script on the data and get your exact charts. No hidden manual steps, no hand-copied numbers.",
      "A data dictionary explains every column: meaning, unit, source, possible values. Without it each new reader guesses what sales_total means.",
      "BI tools like Tableau and Power BI give drag-and-drop dashboards fast for teams; code gives deeper customization, automation, and version review. Many professionals combine: explore in code, operate dashboards in BI.",
      "A portfolio is three to five complete data stories: question, data, cleaning, chart, decision, limits, with script links. One deep honest project beats ten pretty context-free images.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — هيكل وسكربت",
          en: "Start here: easy example first — structure and script",
        },
        paragraphs: {
          ar: [
            "مجلدات data وscripts وoutputs وملف README يشرح التشغيل. سكربت واحد من قراءة لحفظ.",
            "شغّل السكربت مرتين واحصل على الناتج نفسه؛ هذه إعادة الإنتاج.",
          ],
          en: [
            "Folders data, scripts, outputs, and a README explaining how to run. One script from load to save.",
            "Run the script twice and get identical output; that is reproducibility.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import os\nfor folder in ["data", "scripts", "outputs"]:\n    os.makedirs(folder, exist_ok=True)\n    print("ready:", folder)',
          explanation: {
            ar: "(1) مكتبة نظام التشغيل. (2) حلقة على المجلدات الثلاثة. (3) إنشاء كل مجلد إن غاب دون خطأ إن وجد. (4) تأكيد جاهزية كل مجلد.",
            en: "(1) OS module. (2) Loop over three folders. (3) Create each if missing, no error if present. (4) Confirm each ready.",
          },
          expectedOutput: "ready: data\nready: scripts\nready: outputs",
        },
        table: {
          title: {
            ar: "قرار: كود أم أداة BI؟",
            en: "Decision: code or BI tool?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "لوحة فريق يومية سريعة",
                "BI كPower BI/Tableau",
                "سحب وإفلات ومشاركة",
              ],
              cellsEn: [
                "Fast daily team dashboard",
                "BI like Power BI/Tableau",
                "Drag-drop and sharing",
              ],
            },
            {
              cellsAr: ["تحليل عميق مؤتمت", "كود Python", "تخصيص ومراجعة نسخ"],
              cellsEn: [
                "Deep automated analysis",
                "Python code",
                "Customization and version review",
              ],
            },
            {
              cellsAr: ["استكشاف ثم تشغيل", "كود ثم BI", "أفضل العالمين"],
              cellsEn: ["Explore then operate", "Code then BI", "Best of both"],
            },
            {
              cellsAr: [
                "معرض أعمال شخصي",
                "كود موثق بقصص",
                "مهارة تثبت بسكربتات",
              ],
              cellsEn: [
                "Personal portfolio",
                "Documented code stories",
                "Skill proven by scripts",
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
          ar: "قاموس بيانات وفحص جودة آلي",
          en: "Data dictionary and automated quality checks",
        },
        paragraphs: {
          ar: [
            "قاموس في جدول يطبع مع المشروع، وفحوص assert توقف النشر عند كسر قاعدة: لا مفقود، حصص تجمع 100.",
            "assert تعني افترض واوقف إن خاب؛ حارس جودة بسيط قوي.",
          ],
          en: [
            "A dictionary table shipped with the project, and assert checks stopping publication when a rule breaks: no missing, shares sum to 100.",
            "assert means assume and stop if false; a simple strong quality guard.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\ndictionary = pd.DataFrame({\n    "column": ["product", "sales"],\n    "meaning": ["Product name", "Items sold"],\n    "unit": ["category", "items"],\n})\nprint(dictionary)\ndf = pd.DataFrame({"product": ["A", "B"], "sales": [70, 30]})\nassert df["sales"].notna().all()\nassert df["sales"].sum() == 100\nprint("quality checks passed")',
          explanation: {
            ar: "(1) استيراد Pandas. (2) بناء قاموس. (3) أسماء أعمدة. (4) معنى كل عمود. (5) وحدة كل عمود. (6) إغلاق. (7) عرض القاموس. (8) بيانات مثال. (9) فحص لا مفقود. (10) فحص مجموع 100. (11) نجاح الفحوص.",
            en: "(1) Import Pandas. (2) Build dictionary. (3) Column names. (4) Each meaning. (5) Each unit. (6) Close. (7) Show dictionary. (8) Example data. (9) No-missing check. (10) Sum-100 check. (11) Checks passed.",
          },
          expectedOutput:
            "  column       meaning      unit\n0  product  Product name  category\n1    sales    Items sold     items\nquality checks passed",
        },
      },
      {
        title: {
          ar: "كود أم BI؟ قرار بمعايير",
          en: "Code or BI? A criteria decision",
        },
        paragraphs: {
          ar: [
            "اسأل عن الجمهور والتحديث والتخصيص والمراجعة. لوحة فريق يومية بـBI، تحليل عميق مؤتمت بالكود.",
            "مهارتك في المفاهيم تنتقل بين الأدوات؛ لا تعبد أداة واحدة.",
          ],
          en: [
            "Ask about audience, refresh, customization, and review. Daily team dashboard in BI; deep automated analysis in code.",
            "Your concept skills transfer across tools; worship no single tool.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def choose_tool(team_dashboard, deep_automation):\n    if deep_automation:\n        return "code"\n    if team_dashboard:\n        return "BI tool"\n    return "code or BI"\nprint(choose_tool(True, False))\nprint(choose_tool(False, True))',
          explanation: {
            ar: "(1) تعريف دالة قرار. (2) إن أتمتة عميقة. (3) كود. (4) وإن لوحة فريق. (5) أداة BI. (6) وإلا أيهما. (7) تجربة لوحة فريق. (8) تجربة أتمتة عميقة.",
            en: "(1) Define decision function. (2) If deep automation. (3) Code. (4) Else if team dashboard. (5) BI tool. (6) Else either. (7) Try team dashboard. (8) Try deep automation.",
          },
          expectedOutput: "BI tool\ncode",
        },
      },
      {
        title: {
          ar: "قابلية إعادة إنتاج: من خام إلى رسم بسكربت واحد",
          en: "Reproducibility: from raw to chart in one script",
        },
        paragraphs: {
          ar: [
            "سير عمل مهني قابل إعادة إنتاج: بيانات خام محفوظة لا تعدل، وسكربت تنظيف ورسم واحد يعيد بناء مخرجات، وقاموس بيانات، ومتطلبات إصدارات، وتقرير يربط أرقامه بمخرجات. في الكود بنية مشروع وفحص ملفات؛ زميل جديد يشغّل أمرًا واحدًا فيحصل رسومًا مطابقة. عمل يدوي بنقرات لا توثق يموت بغياب صاحبه ويستحيل تدقيقه عند سؤال عن رقم.",
            "ومعرض أعمال بثلاثة مشاريع عميقة: سؤال وبيانات وقرار وأثر، ورسوم قبل وبعد إصلاح، وكود منظم يقرأ. صاحب عمل يقيّم تفكيرًا وصدقًا واتساق أرقام لا عدد أدوات مذكورة. وحدّث معرضًا بمشروع حقيقي دوريًا واحذف ضعيفًا قديمًا. مهنية تصور عادة نظام: كل رسم له مصدر وسكربت وقرار يخدمه، فتتراكم ثقة ومحفظة معًا.",
          ],
          en: [
            "A reproducible professional workflow: raw data kept unedited, one cleaning-and-charting script rebuilding outputs, a data dictionary, version requirements, and a report linking its numbers to outputs. The code shows project structure and file check; a new colleague runs one command and gets identical charts. Manual click work undocumented dies with its owner's absence and is impossible to audit when a number is questioned.",
            "A portfolio with three deep projects: question, data, decision, and effect, before-and-after fixed charts, and organized readable code. An employer evaluates thinking, honesty, and number consistency, not tool-name count. Update the portfolio with a real project periodically and remove old weak ones. Visualization professionalism is a system habit: every chart has a source, script, and decision it serves, so trust and portfolio accumulate together.",
          ],
        },
        code: {
          language: "python",
          snippet: "project = [\"data/raw/orders.csv (never edited)\",\n           \"scripts/clean_and_chart.py (one command rebuilds)\",\n           \"docs/data-dictionary.md\",\n           \"requirements.txt (pinned versions)\",\n           \"outputs/report.pdf + charts/\"]\nfor item in project:\n    print(\"-\", item)",
          explanation: {
            ar: "بنية مشروع بخام محمي وسكربت إعادة بناء وقاموس ومتطلبات تجعل رسومًا قابلة تدقيق وتحديث بلا صاحبها الأصلي.",
            en: "A project structure with protected raw data, rebuild script, dictionary, and requirements makes charts auditable and updatable without their original owner.",
          },
          expectedOutput: "- data/raw/orders.csv (never edited)\n- scripts/clean_and_chart.py (one command rebuilds)\n- docs/data-dictionary.md\n- requirements.txt (pinned versions)\n- outputs/report.pdf + charts/",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوات يدوية خفية",
          en: "Mistake: hidden manual steps",
        },
        body: {
          ar: "لا إعادة إنتاج؛ كل شيء في سكربت واحد.",
          en: "No reproducibility; everything in one script.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: أعمدة بلا قاموس",
          en: "Mistake: columns without dictionary",
        },
        body: {
          ar: "تخمين معانٍ ووحدات يفسد التحليل.",
          en: "Guessing meanings/units corrupts analysis.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معرض صور بلا سياق",
          en: "Mistake: portfolio images without context",
        },
        body: {
          ar: "قصة كاملة بسؤال وقرار وحدود أقوى.",
          en: "Complete story with question/decision/limits is stronger.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "فحوص جودة",
          en: "Quality checks",
        },
        prompt: {
          ar: "اكتب فحصين assert لجدول حصص: لا مفقود ومجموع 100.",
          en: "Write two assert checks for a shares table: no missing, sum 100.",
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
          code: 'import pandas as pd\ndf = pd.DataFrame({"share": [40, 35, 25]})\nassert df["share"].notna().all()\nassert df["share"].sum() == 100\nprint("passed")',
          explanation: {
            ar: "إن كسرت قاعدة توقف البرنامج برسالة خطأ واضحة المكان.",
            en: "If a rule breaks, the program stops at a clear place.",
          },
        },
      },
      {
        title: {
          ar: "قاموس مصغر",
          en: "Mini dictionary",
        },
        prompt: {
          ar: "اكتب قاموس عمودين city وrate بمعنى ووحدة واطبعه.",
          en: "Write a two-column dictionary for city and rate with meaning/unit; print it.",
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
          code: 'import pandas as pd\nd = pd.DataFrame({\n    "column": ["city", "rate"],\n    "meaning": ["City name", "Cases per 100k"],\n    "unit": ["category", "per 100,000"],\n})\nprint(d)',
          explanation: {
            ar: "قاموس يمنع تخمين معنى rate ووحدته.",
            en: "Dictionary prevents guessing rate meaning/unit.",
          },
        },
      },
    ],
    takeawaysAr: [
      "سكربت واحد يعيد إنتاج كل شيء",
      "قاموس بيانات لكل عمود ووحدة",
      "فحوص assert تحرس الجودة",
      "مفاهيم تنتقل بين كود وBI",
    ],
    takeawaysEn: [
      "One script reproduces everything",
      "Data dictionary for every column/unit",
      "Assert checks guard quality",
      "Concepts transfer between code and BI",
    ],
    glossary: [
      {
        term: "Reproducibility",
        termAr: "قابلية إعادة الإنتاج",
        definition: {
          ar: "تشغيل السكربت يعطي الناتج نفسه.",
          en: "Running the script gives identical output.",
        },
      },
      {
        term: "Data Dictionary",
        termAr: "قاموس البيانات",
        definition: {
          ar: "شرح معنى ووحدة ومصدر كل عمود.",
          en: "Meaning, unit, source of every column.",
        },
      },
      {
        term: "BI Tools",
        termAr: "أدوات ذكاء الأعمال",
        definition: {
          ar: "لوحات سحب وإفلات كTableau وPower BI.",
          en: "Drag-drop dashboards like Tableau/Power BI.",
        },
      },
      {
        term: "Portfolio",
        termAr: "معرض الأعمال",
        definition: {
          ar: "قصص بيانات كاملة تثبت المهارة.",
          en: "Complete data stories proving skill.",
        },
      },
    ],
    code: 'import os\nfor folder in ["data", "scripts", "outputs"]:\n    os.makedirs(folder, exist_ok=True)\n    print("ready:", folder)',
    quiz: [
      {
        questionAr: "إعادة الإنتاج تعني:",
        questionEn: "Reproducibility means:",
        optionsAr: [
          "سكربت يعطي الناتج نفسه عند إعادة تشغيله",
          "نسخ صورة مرتين",
          "حفظ بلا بيانات",
          "رسم يدوي متكرر",
        ],
        optionsEn: [
          "Script gives same output when rerun",
          "Copying an image twice",
          "Saving without data",
          "Repeated hand drawing",
        ],
        answer: 0,
        explanationAr: "لا خطوات خفية.",
        explanationEn: "No hidden steps.",
      },
      {
        questionAr: "قاموس البيانات يشرح:",
        questionEn: "A data dictionary explains:",
        optionsAr: [
          "ألوان الرسم",
          "معنى ووحدة ومصدر كل عمود",
          "أسماء الملفات فقط",
          "كلمات المرور",
        ],
        optionsEn: [
          "Chart colors",
          "Meaning, unit, source of each column",
          "Only file names",
          "Passwords",
        ],
        answer: 1,
        explanationAr: "يمنع التخمين.",
        explanationEn: "Prevents guessing.",
      },
      {
        questionAr: "لوحة فريق يومية سريعة غالبًا:",
        questionEn: "Fast daily team dashboard usually:",
        optionsAr: ["سكربت معقد", "رسم ورقي", "أداة BI", "دائرة"],
        optionsEn: ["Complex script", "Paper chart", "BI tool", "Pie"],
        answer: 2,
        explanationAr: "سحب وإفلات ومشاركة فريق.",
        explanationEn: "Drag-drop team sharing.",
      },
      {
        questionAr: "معرض أعمال قوي يحتوي:",
        questionEn: "A strong portfolio contains:",
        optionsAr: [
          "صورًا جميلة فقط",
          "ألوانًا كثيرة",
          "شهادات فقط",
          "قصصًا كاملة بسؤال وقرار وحدود وسكربتات",
        ],
        optionsEn: [
          "Pretty images only",
          "Many colors",
          "Certificates only",
          "Complete stories: question, decision, limits, scripts",
        ],
        answer: 3,
        explanationAr: "عمق صادق يثبت مهارة.",
        explanationEn: "Honest depth proves skill.",
      },
    ],
  },
  {
    slug: "capstone-data-story-dashboard",
    titleAr:
      "المشروع الختامي (Capstone): قصة بيانات ولوحة قرار كاملة بروبرك 100",
    titleEn:
      "Capstone: a complete data story and decision dashboard with a 100-point rubric",
    summaryAr:
      "مشروعك الختامي: سؤال حقيقي وبيانات منظفة وثلاثة رسوم قصة ولوحة تفاعلية وتقرير حدود ومصدر، يقيم بروبرك 100 وشهادة إتمام.",
    summaryEn:
      "Your capstone: a real question, cleaned data, three story charts, an interactive dashboard, and a limits/source report, graded by a 100-point rubric with a certificate.",
    duration: "85 دقيقة",
    source: "https://plotly.com/python/plotly-express/",
    prerequisitesAr: [
      "الدرس السابق: سير عمل مهني (Professional Workflow): قابلية إعادة إنتاج وقاموس بيانات ومعرض أعمال.",
      "موضع الكورس: تحليل وهندسة البيانات، من الصفر إلى لوحات قرار مهنية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Professional workflow: reproducibility, data dictionary, and portfolio.",
      "Course placement: data analysis and engineering, from zero to professional decision dashboards.",
    ],
    objectivesAr: [
      "اختيار سؤال قرار وبيانات مناسبة",
      "تنظيف وتجميع موثق قابل لإعادة إنتاج",
      "ثلاثة رسوم قصة: مقارنة واتجاه وتوزيع أو علاقة",
      "لوحة تفاعلية بمؤشرات وفلاتر",
      "تقرير حدود ومصدر وعرض قرار",
    ],
    objectivesEn: [
      "Choose a decision question and fitting data",
      "Documented reproducible cleaning/aggregation",
      "Three story charts: comparison, trend, distribution/relation",
      "Interactive dashboard with KPIs and filters",
      "Limits/source report and decision presentation",
    ],
    explanationAr: [
      "المشروع الختامي (Capstone) دمج كل الكورس في منتج واحد يقدم لصاحب قرار: قصة من ثلاث رسوم ولوحة متابعة. اختر سؤالًا يهمك ببيانات تستطيع الحصول عليها قانونيًا.",
      "روبرك التقييم (Rubric) معايير معلنة بنقاط: سؤال وبيانات 20، تنظيف وتوثيق 20، رسوم صحيحة واضحة 30، قصة وقرار 20، أخلاقيات وحدود 10. المجموع 100 وبوابة نجاح 60.",
      "العرض الختامي عشر دقائق: سياق دقيقتان، أدلة خمس، قرار وحدود ثلاث. كل رسم عنوان نتيجة ورسالة واحدة، واللوحة تعرض حية بفلتر واحد على الأقل.",
      "شهادة الإتمام (Certificate) بعد اجتياز بوابات الوحدات والامتحان النهائي والمشروع. قيمتها بما يثبته معرضك من مهارة، فاجعله رابطًا في سيرتك.",
    ],
    explanationEn: [
      "The capstone integrates the whole course into one product for a decision-maker: a three-chart story plus a monitoring dashboard. Choose a question you care about with legally obtainable data.",
      "The rubric is declared criteria with points: question/data 20, cleaning/documentation 20, correct clear charts 30, story/decision 20, ethics/limits 10. Total 100, pass gate 60.",
      "Final presentation ten minutes: context two, evidence five, decision/limits three. Each chart a result title and one message; dashboard shown live with at least one filter.",
      "The certificate follows passing unit gates, final exam, and project. Its value is the skill your portfolio proves, so link it in your CV.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا — خطة مشروع في صفحة",
          en: "Start here: easy example first — one-page project plan",
        },
        paragraphs: {
          ar: [
            "اكتب خطتك قبل البيانات: سؤال وقرار وجمهور وثلاثة رسوم مخططة ومصدر بيانات.",
            "خطة صفحة تمنع مشروعًا يتوسع بلا نهاية.",
          ],
          en: [
            "Write your plan before data: question, decision, audience, three planned charts, data source.",
            "A one-page plan prevents endless scope creep.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'plan = {\n    "question": "Which branch needs support?",\n    "decision": "Allocate marketing budget",\n    "audience": "Shop owner",\n    "charts": ["bar compare", "line trend", "box distribution"],\n    "source": "Shop log CSV, Dec 2026",\n}\nfor key, value in plan.items():\n    print(key, "->", value)',
          explanation: {
            ar: "(1) قاموس الخطة. (2) سؤال قرار. (3) قرار يتخذ. (4) جمهور. (5) ثلاثة رسوم مخططة بعائلاتها. (6) مصدر وفترة. (7) إغلاق. (8) حلقة طباعة. (9) كل بند وقيمته.",
            en: "(1) Plan dictionary. (2) Decision question. (3) Decision to make. (4) Audience. (5) Three planned charts by family. (6) Source/period. (7) Close. (8) Print loop. (9) Each item and value.",
          },
          expectedOutput:
            "question -> Which branch needs support?\ndecision -> Allocate marketing budget\naudience -> Shop owner\ncharts -> ['bar compare', 'line trend', 'box distribution']\nsource -> Shop log CSV, Dec 2026",
        },
        table: {
          title: {
            ar: "قرار: روبرك المشروع الختامي 100",
            en: "Decision: capstone rubric 100",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["سؤال وبيانات", "20 نقطة", "قرار وجمهور ومصدر"],
              cellsEn: [
                "Question and data",
                "20 points",
                "Decision, audience, source",
              ],
            },
            {
              cellsAr: ["تنظيف وتوثيق", "20 نقطة", "قاموس وفحوص وإعادة إنتاج"],
              cellsEn: [
                "Cleaning and documentation",
                "20 points",
                "Dictionary, checks, reproducibility",
              ],
            },
            {
              cellsAr: [
                "رسوم صحيحة واضحة",
                "30 نقطة",
                "نوع وترتيب وعناوين نتيجة",
              ],
              cellsEn: [
                "Correct clear charts",
                "30 points",
                "Type, sorting, result titles",
              ],
            },
            {
              cellsAr: ["قصة وقرار وأخلاقيات", "30 نقطة", "سياق وحدود وخصوصية"],
              cellsEn: [
                "Story, decision, ethics",
                "30 points",
                "Context, limits, privacy",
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
          ar: "هيكل سكربت المشروع الكامل",
          en: "Full project script skeleton",
        },
        paragraphs: {
          ar: [
            "سكربت واحد: قراءة وتنظيف وفحوص وتجميع ورسوم وحفظ ولوحة. شغّله من الصفر قبل التسليم.",
            "أسماء ملفات مخرجات واضحة بتاريخ أو إصدار حتى لا تختلط النسخ.",
          ],
          en: [
            "One script: load, clean, checks, aggregate, charts, save, dashboard. Run it from scratch before delivery.",
            "Clear output filenames with date/version so versions never mix.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import pandas as pd\nimport matplotlib.pyplot as plt\ndf = pd.DataFrame({\n    "branch": ["A","A","B","B","C","C"],\n    "month": [1,2,1,2,1,2],\n    "sales": [100,110,80,75,60,72],\n})\nassert df["sales"].notna().all()\ntotal = df.groupby("branch")["sales"].sum().sort_values(ascending=False)\nfig, ax = plt.subplots()\nbars = ax.bar(total.index, total.values, color="#2a7f62")\nax.bar_label(bars)\nax.set_title("Branch A leads total sales")\nax.set_ylabel("Items")\nfig.savefig("capstone-bars.png", dpi=150)\nprint(total.to_dict())',
          explanation: {
            ar: "(1)(2) استيراد Pandas والرسم. (3) بناء بيانات مشروع. (4) فروع. (5) شهور. (6) مبيعات. (7) إغلاق. (8) فحص جودة لا مفقود. (9) تجميع وترتيب. (10) لوحة ومحاور. (11) أعمدة مقارنة. (12) قيم فوقها. (13) عنوان نتيجة. (14) وحدة. (15) حفظ. (16) مجاميع تحققًا.",
            en: "(1)(2) Import Pandas/plotting. (3) Build project data. (4) Branches. (5) Months. (6) Sales. (7) Close. (8) No-missing quality check. (9) Aggregate/sort. (10) Figure/axes. (11) Comparison bars. (12) Values on top. (13) Result title. (14) Unit. (15) Save. (16) Totals check.",
          },
          expectedOutput: "{'A': 210, 'B': 155, 'C': 132}",
        },
      },
      {
        title: {
          ar: "تقييم ذاتي بالروبرك قبل التسليم",
          en: "Self-grading with the rubric before delivery",
        },
        paragraphs: {
          ar: [
            "قيّم نفسك بصدق على المعايير الخمسة واصلح أضعفها أولًا؛ غالبًا الحدود والقصة لا الرسوم.",
            "اطلب قارئًا جديدًا يفهم رسالتك في دقيقة دون شرحك.",
          ],
          en: [
            "Grade yourself honestly on five criteria and fix the weakest first; usually limits/story, not charts.",
            "Ask a fresh reader to grasp your message in a minute without your explanation.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'rubric = {\n    "question_data": 18,\n    "cleaning_docs": 16,\n    "charts": 27,\n    "story_decision": 17,\n    "ethics_limits": 9,\n}\nprint("total:", sum(rubric.values()), "/ 100")\nprint("weakest:", min(rubric, key=rubric.get))',
          explanation: {
            ar: "(1) قاموس روبرك. (2) سؤال وبيانات من 20. (3) تنظيف وتوثيق من 20. (4) رسوم من 30. (5) قصة وقرار من 20. (6) أخلاقيات وحدود من 10. (7) إغلاق. (8) مجموع من 100. (9) أضعف معيار للإصلاح أولًا.",
            en: "(1) Rubric dictionary. (2) Question/data of 20. (3) Cleaning/docs of 20. (4) Charts of 30. (5) Story/decision of 20. (6) Ethics/limits of 10. (7) Close. (8) Total of 100. (9) Weakest criterion to fix first.",
          },
          expectedOutput: "total: 87 / 100\nweakest: ethics_limits",
        },
      },
      {
        title: {
          ar: "مشروع ختامي: قصة ولوحة قرار بأدلة متسقة",
          en: "Capstone: decision story and dashboard with consistent evidence",
        },
        paragraphs: {
          ar: [
            "مشروع ختامي قصة بيانات ولوحة قرار كاملة: سؤال عمل، وبيانات منظمة منظفة موثقة، ورسوم مختارة بسؤال وعناوين نتيجة، ولوحة مؤشرات وفلاتر، وتوصية بكلفة وأثر وحدود. في الكود روبرك تقييم بأوزان؛ أرقام نص ورسوم ولوحة متطابقة، فتناقض واحد يخصم ثقة. واختبر لوحة وقصة على مستخدم حقيقي بمهمة قرار وقِس زمن فهمه وصحته، ثم حسّن أضعف نقطة.",
            "واعرض مشروعًا بسرد قصير: مشكلة ودليل وقرار وما تعلمته من بيانات مفاجئة. واحفظ إعادة إنتاج كاملة بسكربت ومتطلبات وقاموس. محفظة ختامية بهذا نظام تثبت مهارة تصور مهنية: سؤال صادق، ورسم أمين، وتفاعل مبرر، وقرار مسؤول. بعد كورس، مشروع بيانات حقيقية جديدة كل فترة يبني عينًا نقدية لا تنمو بمشاهدة رسوم جميلة وحدها.",
          ],
          en: [
            "A capstone complete data story and decision dashboard: business question, documented tidy cleaned data, charts chosen by question with result titles, an indicator-and-filter dashboard, and a recommendation with cost, effect, and limits. The code shows a weighted rubric; text, chart, and dashboard numbers match, because one contradiction deducts trust. Test dashboard and story on a real user with a decision task, measure understanding time and correctness, then improve the weakest point.",
            "Present the project in a short narrative: problem, evidence, decision, and what you learned from surprising data. Keep full reproducibility with script, requirements, and dictionary. A capstone portfolio with this system proves professional visualization skill: honest question, faithful chart, justified interaction, responsible decision. After the course, a new real data project each period builds a critical eye that does not grow by watching pretty charts alone.",
          ],
        },
        code: {
          language: "python",
          snippet: "rubric = {\"question + tidy data\": 20, \"honest charts\": 25,\n          \"story + decision\": 20, \"dashboard usability\": 20,\n          \"reproducibility\": 15}\nscores = {\"question + tidy data\": 18, \"honest charts\": 23,\n          \"story + decision\": 18, \"dashboard usability\": 17,\n          \"reproducibility\": 14}\nprint(\"capstone score:\", sum(scores.values()), \"/\", sum(rubric.values()))\nfor k in rubric:\n    print(k, scores[k], \"/\", rubric[k])",
          explanation: {
            ar: "روبرك موزون من سؤال وبيانات لرسوم أمينة ولوحة وإعادة إنتاج يجعل مشروعًا ختاميًا قابل تقييم وتحسين محدد.",
            en: "A weighted rubric from question and data to honest charts, dashboard, and reproducibility makes the capstone assessable with specific improvement.",
          },
          expectedOutput: "capstone score: 90 / 100\nquestion + tidy data 18 / 20\nhonest charts 23 / 25\nstory + decision 18 / 20\ndashboard usability 17 / 20\nreproducibility 14 / 15",
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: مشروع بلا سؤال قرار",
          en: "Mistake: project without decision question",
        },
        body: {
          ar: "رسوم جميلة لا تقرر شيئًا؛ ابدأ بالقرار والجمهور.",
          en: "Pretty charts deciding nothing; start with decision/audience.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تسليم بلا تشغيل من الصفر",
          en: "Mistake: delivering without fresh run",
        },
        body: {
          ar: "سكربت ينكسر عند غيرك؛ شغّل نظيفًا قبل التسليم.",
          en: "Script breaks for others; run clean before delivery.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إخفاء حدود لتبدو أقوى",
          en: "Mistake: hiding limits to look stronger",
        },
        body: {
          ar: "حدود صادقة جزء من الروبرك والثقة.",
          en: "Honest limits are rubric and trust.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروعك الكامل",
          en: "Your full project",
        },
        prompt: {
          ar: "نفذ خطتك: بيانات وتنظيف وثلاثة رسوم ولوحة وتقرير حدود، وقيم بالروبرك.",
          en: "Execute your plan: data, cleaning, three charts, dashboard, limits report; grade by rubric.",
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
          code: '# Deliverables checklist\nitems = ["plan", "clean script", "3 charts",\n         "dashboard", "limits report", "rubric self-grade"]\nfor item in items:\n    print("[ ]", item)',
          explanation: {
            ar: "علّم كل بند عند إنجازه واربط السكربتات في معرضك.",
            en: "Tick each item when done; link scripts in your portfolio.",
          },
        },
      },
      {
        title: {
          ar: "عرض عشر دقائق",
          en: "Ten-minute presentation",
        },
        prompt: {
          ar: "اكتب توقيت عرضك: سياق وأدلة وقرار وحدود واطبعه.",
          en: "Write your presentation timing: context, evidence, decision, limits; print it.",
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
          code: 'agenda = [("Context", 2), ("Evidence", 5),\n          ("Decision and limits", 3)]\nfor part, minutes in agenda:\n    print(part, minutes, "min")\nprint("total", sum(m for _, m in agenda), "min")',
          explanation: {
            ar: "المجموع عشر دقائق برسالة واحدة لكل رسم.",
            en: "Total ten minutes, one message per chart.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مشروع قرار لا معرض صور",
      "روبرك 100 معلن قبل البدء",
      "شغّل من الصفر قبل التسليم",
      "حدود صادقة جزء من القوة",
    ],
    takeawaysEn: [
      "A decision project, not an image gallery",
      "100-point rubric declared before starting",
      "Run from scratch before delivery",
      "Honest limits are part of strength",
    ],
    glossary: [
      {
        term: "Capstone",
        termAr: "المشروع الختامي",
        definition: {
          ar: "منتج دمج شامل لمهارات الكورس.",
          en: "Integrating product of whole-course skills.",
        },
      },
      {
        term: "Rubric",
        termAr: "روبرك التقييم",
        definition: {
          ar: "معايير معلنة بنقاط لكل جزء.",
          en: "Declared criteria with points per part.",
        },
      },
      {
        term: "Certificate",
        termAr: "شهادة الإتمام",
        definition: {
          ar: "إثبات اجتياز بوابات وامتحان ومشروع.",
          en: "Proof of passing gates, exam, and project.",
        },
      },
      {
        term: "Decision Dashboard",
        termAr: "لوحة القرار",
        definition: {
          ar: "لوحة متابعة تدعم قرارًا متكررًا.",
          en: "Monitoring dashboard supporting repeated decisions.",
        },
      },
    ],
    code: 'plan = {\n    "question": "Which branch needs support?",\n    "decision": "Allocate marketing budget",\n    "audience": "Shop owner",\n    "charts": ["bar compare", "line trend", "box distribution"],\n    "source": "Shop log CSV, Dec 2026",\n}\nfor key, value in plan.items():\n    print(key, "->", value)',
    quiz: [
      {
        questionAr: "أكبر وزن في روبرك المشروع:",
        questionEn: "Largest capstone rubric weight:",
        optionsAr: [
          "ألوان جميلة 30",
          "رسوم صحيحة واضحة 30",
          "حجم بيانات 30",
          "سرعة عرض 30",
        ],
        optionsEn: [
          "Pretty colors 30",
          "Correct clear charts 30",
          "Data size 30",
          "Presentation speed 30",
        ],
        answer: 1,
        explanationAr: "قلب الكورس رسوم صادقة واضحة.",
        explanationEn: "Course core: honest clear charts.",
      },
      {
        questionAr: "قبل تسليم سكربت المشروع:",
        questionEn: "Before delivering the project script:",
        optionsAr: [
          "حذف التعليقات",
          "إخفاء المصدر",
          "تشغيل نظيف من الصفر",
          "تكبير الصور",
        ],
        optionsEn: [
          "Delete comments",
          "Hide source",
          "Clean run from scratch",
          "Enlarge images",
        ],
        answer: 2,
        explanationAr: "إعادة إنتاج مضمونة لغيرك.",
        explanationEn: "Guaranteed reproducibility for others.",
      },
      {
        questionAr: "عرض ختامي ناجح ينتهي بـ:",
        questionEn: "A successful final presentation ends with:",
        optionsAr: [
          "شكرًا فقط",
          "رسوم إضافية",
          "اعتذار عن البيانات",
          "قرار وحدود وخطوة تالية",
        ],
        optionsEn: [
          "Thanks only",
          "Extra charts",
          "Apology for data",
          "Decision, limits, next step",
        ],
        answer: 3,
        explanationAr: "قصة تنتهي بفعل.",
        explanationEn: "Story ends in action.",
      },
      {
        questionAr: "شهادة الإتمام تتطلب:",
        questionEn: "The certificate requires:",
        optionsAr: [
          "بوابات وحدات وامتحان نهائي ومشروع",
          "مشاهدة فقط",
          "رسمًا واحدًا",
          "تثبيت مكتبات",
        ],
        optionsEn: [
          "Unit gates, final exam, and project",
          "Watching only",
          "One chart",
          "Installing libraries",
        ],
        answer: 0,
        explanationAr: "إتقان مثبت لا حضور.",
        explanationEn: "Proven mastery, not attendance.",
      },
    ],
  },
];
