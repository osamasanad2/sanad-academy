import type { CourseLesson } from "@/data/course-types";

export const dataScienceUnit2Lessons: CourseLesson[] = [
  {
    slug: "probability-sampling-bias",
    titleAr:
      "الاحتمالات والعينات والتحيز (Probability & Sampling): من عينة صغيرة إلى تعميم حذر",
    titleEn:
      "Probability, sampling, and bias: from a small sample to careful generalisation",
    summaryAr:
      "احتمال حدث، عينة ومجتمع، عشوائية وطبقية، وتحيز اختيار وبقاء، ومحاكاة بPython ترى بها قانون الأعداد الكبيرة.",
    summaryEn:
      "Event probability, sample and population, random and stratified sampling, selection and survivorship bias, and a Python simulation showing the law of large numbers.",
    duration: "95 دقيقة",
    source: "https://docs.python.org/3/library/random.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «تصور البيانات (Data Visualization): رسوم صادقة تختارها بالسؤال لا بالزخرفة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 8 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Data visualization: honest charts chosen by the question, not decoration”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 8 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "حساب احتمال بسيط كنسبة حالات.",
      "التمييز بين مجتمع وعينة ومعلمة وإحصاءة.",
      "اختيار عينة عشوائية أو طبقية بمعيار.",
      "كشف تحيز اختيار وبقاء في دراسة.",
      "محاكاة رمي عملة وملاحظة استقرار النسبة.",
    ],
    objectivesEn: [
      "Compute simple probability as a ratio of cases.",
      "Distinguish population, sample, parameter, and statistic.",
      "Choose random or stratified sampling by criterion.",
      "Spot selection and survivorship bias in a study.",
      "Simulate coin flips and observe the ratio stabilising.",
    ],
    explanationAr: [
      "الاحتمال (Probability) نسبة بين صفر وواحد: حالات مواتية على كل الحالات عند تساوي الفرص. عملة عادلة احتمال صورة 0.5. الاحتمال وصف عدم يقين لا وعد بنتيجة فردية.",
      "المجتمع (Population) كل من يهمك، والعينة (Sample) جزء تقيسه. معلمة المجتمع الحقيقية مجهولة غالبًا، وإحصاءة العينة تقديرها. تعميم بلا عينة ممثلة قفزة غير مبررة.",
      "العينة العشوائية (Random Sample) لكل فرد فرصة معروفة، والطبقية (Stratified) تقسم المجتمع طبقات كمدن وتأخذ من كل طبقة بنسبتها. استطلاع متابعي حسابك ليس عينة من السوق كله.",
      "تحيز الاختيار (Selection Bias) عينة لا تمثل المجتمع، وتحيز البقاء (Survivorship Bias) رؤية الناجين فقط كشركات ناجحة دون الفاشلة. اسأل دائمًا: من غاب عن البيانات ولماذا؟",
    ],
    explanationEn: [
      "Probability is a ratio between zero and one: favourable over total cases when chances are equal. A fair coin gives heads 0.5. Probability describes uncertainty, not a promise for one outcome.",
      "The population is everyone you care about; the sample is the part you measure. The true population parameter is usually unknown; the sample statistic estimates it. Generalising without a representative sample is an unjustified leap.",
      "A random sample gives everyone a known chance; stratified sampling divides the population into strata such as cities and samples each proportionally. Polling your followers is not a sample of the whole market.",
      "Selection bias means the sample does not represent the population; survivorship bias sees only survivors, like successful firms without failed ones. Always ask: who is missing from the data and why?",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "محاكاة عشر رميات عملة ببذرة ثابتة لتتكرر النتيجة نفسها.",
            "شرح الأسطر بالترتيب: (1) random مكتبة العشوائية وseed تثبّت البذرة لقابلية التكرار. (2) choice تختار صورة أو كتابة، وrange(10) تكرر عشرًا في فهم قائمة. (3) نعرض الرميات ثم نسبة الصور 0.8 رغم أن الاحتمال 0.5؛ عينة صغيرة تتقلب.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Simulating ten coin flips with a fixed seed so results repeat.",
            "Line by line: (1) random is the randomness library; seed fixes reproducibility. (2) choice picks heads or tails; range(10) repeats ten times in a list comprehension. (3) We show flips then heads ratio 0.8 although probability is 0.5; small samples fluctuate.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\n\nrandom.seed(42)\nflips = [random.choice(["H", "T"]) for _ in range(10)]\nprint(flips)\nprint(flips.count("H") / len(flips))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput:
            "['H', 'H', 'T', 'H', 'H', 'H', 'H', 'H', 'T', 'H']\n0.8",
        },
      },
      {
        title: {
          ar: "قانون الأعداد الكبيرة بالمحاكاة",
          en: "Law of large numbers by simulation",
        },
        paragraphs: {
          ar: [
            "كلما كبرت العينة اقتربت النسبة من الاحتمال الحقيقي، لا لأن العملة تتذكر بل لأن التقلبات النسبية تصغر. مغالطة المقامر اعتقاد أن سلسلة كتابات تجعل الصورة مستحقة؛ كل رمية مستقلة.",
            "في الأعمال: معدل تحويل من 20 زائرًا يتقلب بعنف، ومن 20000 يستقر. قرارات على عينات صغيرة مقامرة متنكرة.",
          ],
          en: [
            "As the sample grows, the ratio approaches the true probability, not because the coin remembers but because relative fluctuations shrink. The gambler's fallacy believes a tails streak makes heads due; each flip is independent.",
            "In business: conversion from 20 visitors swings wildly; from 20,000 it stabilises. Decisions on tiny samples are disguised gambling.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\n\nrandom.seed(1)\nfor n in [10, 100, 1000, 10000]:\n    heads = sum(random.choice([0, 1]) for _ in range(n))\n    print(n, round(heads / n, 3))",
          explanation: {
            ar: "النسبة تستقر مع كبر العينة.",
            en: "Ratio stabilises as sample grows.",
          },
          expectedOutput: "10 0.5\n100 0.51\n1000 0.511\n10000 0.494",
        },
      },
      {
        title: {
          ar: "تحيزات تفسد الاستنتاج",
          en: "Biases that ruin conclusions",
        },
        paragraphs: {
          ar: [
            "دراسة رضا من ردّوا على الاستطلاع فقط: الغاضبون والمتحمسون يردون أكثر. ودراسة شركات ناجحة فقط تنسى آلاف الفاشلة بنفس الصفات. العينة المتحيزة بدقة حسابية تعطي إجابة خاطئة بثقة.",
            "علاج عملي: عرّف المجتمع، واختر عشوائيًا أو طبقيًا، وتابع غير المستجيبين، ووثّق من غاب.",
          ],
          en: [
            "Satisfaction studied only among respondents: the angry and enthusiastic reply more. Studying only successful firms forgets thousands of failures with the same traits. A biased sample with precise arithmetic gives a confidently wrong answer.",
            "Practical remedy: define the population, sample randomly or stratified, follow up non-respondents, and document who is missing.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'population = {"Cairo": 600, "Giza": 300, "Alex": 100}\ntotal = sum(population.values())\nfor city, size in population.items():\n    print(city, round(size / total * 100))',
          explanation: {
            ar: "حصص طبقية بنسب المجتمع لعينة 100.",
            en: "Stratified shares by population proportion for a sample of 100.",
          },
          expectedOutput: "Cairo 60\nGiza 30\nAlex 10",
        },
        table: {
          title: {
            ar: "قرار: طريقة عينة",
            en: "Decision: sampling method",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "مجتمع متجانس وقائمة كاملة",
                "عشوائية بسيطة",
                "فرصة متساوية",
              ],
              cellsEn: [
                "Homogeneous population, full list",
                "Simple random",
                "Equal chance",
              ],
            },
            {
              cellsAr: ["مدن بنسب مختلفة مهمة", "طبقية", "تمثيل كل طبقة"],
              cellsEn: [
                "Cities with differing shares matter",
                "Stratified",
                "Each stratum represented",
              ],
            },
            {
              cellsAr: ["متابعو حسابك فقط", "لا تعمم على السوق", "تحيز اختيار"],
              cellsEn: [
                "Only your followers",
                "Do not generalise to market",
                "Selection bias",
              ],
            },
            {
              cellsAr: [
                "ناجون فقط في البيانات",
                "ابحث عن الفاشلين الغائبين",
                "تحيز بقاء",
              ],
              cellsEn: [
                "Only survivors in data",
                "Find missing failures",
                "Survivorship bias",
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
          ar: "مغالطة المقامر",
          en: "Gambler's fallacy",
        },
        body: {
          ar: "سلسلة نتائج لا تغيّر احتمال رمية مستقلة تالية.",
          en: "A streak does not change the next independent flip.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عينة ملائمة وتعميم واسع",
          en: "Convenience sample, broad generalisation",
        },
        body: {
          ar: "متابعوك ليسوا السوق؛ حدّد نطاق الاستنتاج.",
          en: "Your followers are not the market; bound the conclusion.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نسيان الغائبين",
          en: "Forgetting the missing",
        },
        body: {
          ar: "من لم يرد أو فشل قد يحمل الإشارة الأهم.",
          en: "Non-respondents and failures may carry the key signal.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: احتمال نرد",
          en: "Exercise 1: dice probability",
        },
        prompt: {
          ar: "احسب احتمال عدد زوجي في نرد عادل.",
          en: "Compute probability of an even number on a fair die.",
        },
        requirements: {
          ar: ["حالات مواتية على الكل."],
          en: ["Favourable over total."],
        },
        hint: {
          ar: "3 من 6.",
          en: "3 of 6.",
        },
        solution: {
          language: "python",
          code: "print(3 / 6)",
          explanation: {
            ar: "الاحتمال 0.5.",
            en: "Probability is 0.5.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: حصص طبقية",
          en: "Exercise 2: stratified shares",
        },
        prompt: {
          ar: "مجتمع 800 و200، عينة 50 طبقية: كم من كل طبقة؟",
          en: "Population 800 and 200, stratified sample 50: how many per stratum?",
        },
        requirements: {
          ar: ["بنسبة كل طبقة."],
          en: ["By stratum proportion."],
        },
        hint: {
          ar: "80% و20%.",
          en: "80% and 20%.",
        },
        solution: {
          language: "python",
          code: "print(round(50 * 0.8), round(50 * 0.2))",
          explanation: {
            ar: "40 و10.",
            en: "40 and 10.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الاحتمال وصف عدم يقين لا وعد فردي.",
      "العينة الممثلة شرط التعميم.",
      "الطبقية تمثل كل فئة مهمة.",
      "اسأل من غاب عن البيانات.",
      "عينات صغيرة تتقلب؛ كبّر قبل القرار.",
    ],
    takeawaysEn: [
      "Probability describes uncertainty, not individual promises.",
      "A representative sample is required to generalise.",
      "Stratification represents each important group.",
      "Ask who is missing from the data.",
      "Small samples swing; grow before deciding.",
    ],
    glossary: [
      {
        term: "Population",
        termAr: "مجتمع",
        definition: {
          ar: "كل من يهمك الاستنتاج عنهم.",
          en: "Everyone you want conclusions about.",
        },
      },
      {
        term: "Sample",
        termAr: "عينة",
        definition: {
          ar: "جزء مقاس من المجتمع.",
          en: "Measured part of the population.",
        },
      },
      {
        term: "Selection bias",
        termAr: "تحيز اختيار",
        definition: {
          ar: "عينة لا تمثل المجتمع.",
          en: "Sample not representing the population.",
        },
      },
      {
        term: "Survivorship bias",
        termAr: "تحيز بقاء",
        definition: {
          ar: "رؤية الناجين فقط دون الفاشلين.",
          en: "Seeing only survivors, not failures.",
        },
      },
      {
        term: "Law of large numbers",
        termAr: "قانون الأعداد الكبيرة",
        definition: {
          ar: "استقرار النسبة مع كبر العينة.",
          en: "Ratio stabilising as sample grows.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — coin simulation with seed\nimport random\n\nrandom.seed(42)\nflips = [random.choice(["H", "T"]) for _ in range(10)]\nprint(flips)\nprint(flips.count("H") / len(flips))',
    quiz: [
      {
        questionAr: "استطلاع متابعي متجرك أظهر رضا 95%. تعميم على السوق؟",
        questionEn:
          "Your store followers poll shows 95% satisfaction. Generalise to market?",
        optionsAr: [
          "نعم بثقة",
          "نعم إن كبر العدد فقط",
          "احذف النتيجة",
          "لا، تحيز اختيار واضح",
        ],
        optionsEn: [
          "Yes confidently",
          "Yes if n is large only",
          "Delete result",
          "No, clear selection bias",
        ],
        answer: 3,
        explanationAr: "كبر عينة متحيزة لا يصلح تمثيلها.",
        explanationEn: "A large biased sample is still unrepresentative.",
      },
      {
        questionAr: "خمس كتابات متتالية، احتمال الصورة التالية بعملة عادلة؟",
        questionEn:
          "Five tails in a row; probability of heads next on a fair coin?",
        optionsAr: ["0.5 كما دائمًا", "أعلى من 0.5", "أقل من 0.5", "واحد مؤكد"],
        optionsEn: ["0.5 as always", "Above 0.5", "Below 0.5", "Certainly one"],
        answer: 0,
        explanationAr: "الرمية مستقلة عن الماضي.",
        explanationEn: "Flips are independent of the past.",
      },
      {
        questionAr: "دراسة عادات شركات ناجحة فقط لاستنتاج سر النجاح. الخلل؟",
        questionEn: "Studying only successful firms to find the secret. Flaw?",
        optionsAr: ["عينة طبقية", "تحيز بقاء", "احتمال خاطئ", "لا خلل"],
        optionsEn: [
          "Stratified sample",
          "Survivorship bias",
          "Wrong probability",
          "No flaw",
        ],
        answer: 1,
        explanationAr: "الفاشلون بنفس العادات غائبون.",
        explanationEn: "Failures with same habits are missing.",
      },
      {
        questionAr: "مدن بنسب 60 و30 و10 وعينة 100 طبقية. حصة الثانية؟",
        questionEn: "Cities 60/30/10, stratified sample 100. Second share?",
        optionsAr: ["10", "60", "30", "33"],
        optionsEn: ["10", "60", "30", "33"],
        answer: 2,
        explanationAr: "بنسبة الطبقة في المجتمع.",
        explanationEn: "By stratum population proportion.",
      },
    ],
  },
  {
    slug: "statistical-inference-confidence-pvalue",
    titleAr:
      "الاستدلال الإحصائي (Inference): فترات ثقة واختبار فرضيات وقيمة p بلا خرافات",
    titleEn:
      "Statistical inference: confidence intervals, hypothesis tests, and p-values without myths",
    summaryAr:
      "تقدير بفترة ثقة، فرضية صفرية وقيمة p وتفسيرها الصحيح، وحجم أثر وأخطاء نوع أول وثانٍ، بقرارات أعمال واقعية.",
    summaryEn:
      "Estimating with confidence intervals, null hypotheses and correct p-value interpretation, effect size, and type I/II errors, with real business decisions.",
    duration: "100 دقيقة",
    source: "https://docs.python.org/3/library/statistics.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الاحتمالات والعينات والتحيز (Probability & Sampling): من عينة صغيرة إلى تعميم حذر». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 9 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Probability, sampling, and bias: from a small sample to careful generalisation”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 9 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "بناء فترة ثقة لمتوسط وتفسيرها بحذر.",
      "صياغة فرضية صفرية وبديلة لسؤال عمل.",
      "تفسير قيمة p بما تعنيه وما لا تعنيه.",
      "التمييز بين دلالة إحصائية وأهمية عملية بحجم أثر.",
      "شرح خطأي النوع الأول والثاني بكلفة قرار.",
    ],
    objectivesEn: [
      "Build a confidence interval for a mean and interpret it carefully.",
      "State null and alternative hypotheses for a business question.",
      "Interpret a p-value for what it does and does not mean.",
      "Distinguish statistical significance from practical importance via effect size.",
      "Explain type I and II errors through decision cost.",
    ],
    explanationAr: [
      "الاستدلال (Inference) تعميم من عينة لمجتمع مع قياس عدم اليقين. فترة الثقة (Confidence Interval) مدى قيم معقولة للمعلمة؛ فترة 95% تعني أن الطريقة تلتقط الحقيقة في 95% من العينات المتكررة، لا أن احتمال الحقيقة داخل هذه الفترة 95% بالمعنى البسيط.",
      "الفرضية الصفرية (Null Hypothesis) ادعاء لا فرق أو لا أثر، والبديلة وجود فرق. قيمة p احتمال رؤية بيانات بهذا التطرف أو أكثر لو صحت الصفرية. ليست احتمال أن الصفرية صحيحة، ولا حجم الأثر.",
      "دلالة إحصائية بلا حجم أثر (Effect Size) قد تعني فرقًا تافهًا بعينة ضخمة: تحسين تحويل 0.01% دال إحصائيًا ولا يغطي كلفة التنفيذ. اسأل دائمًا: كم الفرق؟ وما قيمته بالمال؟",
      "خطأ النوع الأول إيجابية كاذبة: اعتماد تغيير لا يعمل. والنوع الثاني سلبية كاذبة: تفويت تغيير يعمل. خفض أحدهما يرفع الآخر غالبًا؛ اختر بحسب كلفة كل خطأ.",
    ],
    explanationEn: [
      "Inference generalises from sample to population while measuring uncertainty. A confidence interval is a range of plausible parameter values; a 95% interval means the method captures truth in 95% of repeated samples, not a simple 95% probability for this interval.",
      "The null hypothesis claims no difference or effect; the alternative claims a difference. A p-value is the probability of data this extreme or more if the null were true. It is not the probability the null is true, nor the effect size.",
      "Statistical significance without effect size can mean a trivial difference in a huge sample: a 0.01% conversion lift may be significant yet not cover implementation cost. Always ask: how large, and worth how much money?",
      "Type I error is a false positive: adopting a change that does not work. Type II is a false negative: missing one that works. Lowering one usually raises the other; choose by each error's cost.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "متوسط مبيعات عينة وفترة ثقة تقريبية حوله.",
            "شرح الأسطر بالترتيب: (1) statistics وmath مكتبتا حساب. (2) عينة ثمانية أيام مبيعات. (3) mean متوسط العينة 142.5. (4) se الخطأ المعياري: انحراف العينة على جذر عددها، يقيس تقلب المتوسط. (5) فترة تقريبية: المتوسط زائد ناقص 1.96 في الخطأ المعياري.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Sample sales mean and an approximate confidence interval around it.",
            "Line by line: (1) statistics and math are calculation libraries. (2) An eight-day sales sample. (3) mean is the sample mean 142.5. (4) se is standard error: sample deviation over root n, measuring mean variability. (5) Approximate interval: mean plus/minus 1.96 standard errors.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import statistics as st\nimport math\n\nsample = [120, 150, 90, 200, 170, 160, 110, 140]\nmean = st.mean(sample)\nse = st.stdev(sample) / math.sqrt(len(sample))\nprint(round(mean, 2))\nprint(round(mean - 1.96 * se, 2), round(mean + 1.96 * se, 2))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "142.5\n118.0 167.0",
        },
      },
      {
        title: {
          ar: "قيمة p بمحاكاة لا بحفظ",
          en: "p-values by simulation, not memorisation",
        },
        paragraphs: {
          ar: [
            "لو لا فرق حقيقي بين مجموعتين، كم مرة يظهر فرق بهذا الحجم بالصدفة؟ محاكاة خلط التسميات (Permutation) تجيب بلا صيغ معقدة: اخلط القيم عشوائيًا مرات كثيرة وعدّ الفروق المتطرفة.",
            "p صغيرة تعني بيانات غريبة تحت الصفرية، فنشك فيها؛ لا تعني أثرًا كبيرًا ولا مهمًا. اقرأها مع حجم الأثر وفترة الثقة دائمًا.",
          ],
          en: [
            "If no real difference exists, how often would a gap this large appear by chance? Permutation simulation answers without complex formulas: shuffle labels many times and count extreme gaps.",
            "A small p means data are strange under the null, so we doubt it; it does not mean a large or important effect. Always read it with effect size and interval.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\n\nrandom.seed(7)\na = [150, 160, 170, 180]\nb = [100, 110, 120, 130]\nobserved = sum(a)/len(a) - sum(b)/len(b)\npool = a + b\nextreme = 0\nfor _ in range(2000):\n    random.shuffle(pool)\n    diff = sum(pool[:4])/4 - sum(pool[4:])/4\n    if abs(diff) >= observed:\n        extreme += 1\nprint(observed)\nprint(round(extreme / 2000, 3))",
          explanation: {
            ar: "اختبار خلط لمقارنة مجموعتين.",
            en: "Permutation test comparing two groups.",
          },
          expectedOutput: "50.0\n0.028",
        },
      },
      {
        title: {
          ar: "قرار عملي: دلالة وأثر وكلفة",
          en: "Practical decision: significance, effect, and cost",
        },
        paragraphs: {
          ar: [
            "تجربة صفحة: تحويل من 10.00% إلى 10.05% بقيمة p=0.01 وعينة مليون. دال إحصائيًا لكن الأثر 0.05 نقطة؛ احسب إيراده مقابل كلفة الصيانة قبل الاعتماد.",
            "وعكسًا: أثر كبير 3 نقاط بعينة صغيرة p=0.08 قد يستحق عينة أكبر لا رفضًا نهائيًا. غياب الدلالة ليس دليل غياب الأثر.",
          ],
          en: [
            "Page experiment: conversion 10.00% to 10.05%, p=0.01, sample one million. Statistically significant but effect is 0.05 points; compute revenue versus maintenance cost before adopting.",
            "Conversely a large 3-point effect with small sample p=0.08 may deserve a bigger sample, not final rejection. Absence of significance is not evidence of absence.",
          ],
        },
        code: {
          language: "python",
          snippet: "visitors = 100000\nlift = 0.0005\nprint(visitors * lift)",
          explanation: {
            ar: "طلبات إضافية من أثر صغير على زوار كثيرين.",
            en: "Extra orders from a small effect on many visitors.",
          },
          expectedOutput: "50.0",
        },
        table: {
          title: {
            ar: "قرار: قراءة نتيجة اختبار",
            en: "Decision: reading a test result",
          },
          headers: {
            ar: ["النتيجة", "التفسير", "الخطوة"],
            en: ["Result", "Interpretation", "Next step"],
          },
          rows: [
            {
              cellsAr: [
                "p صغيرة وأثر كبير",
                "دليل وأهمية معًا",
                "اعتمد بمتابعة",
              ],
              cellsEn: [
                "Small p, large effect",
                "Evidence and importance",
                "Adopt with monitoring",
              ],
            },
            {
              cellsAr: [
                "p صغيرة وأثر تافه",
                "دلالة بلا قيمة",
                "احسب الكلفة أولًا",
              ],
              cellsEn: [
                "Small p, trivial effect",
                "Significance without value",
                "Compute cost first",
              ],
            },
            {
              cellsAr: [
                "p كبيرة وأثر كبير محتمل",
                "عينة صغيرة غالبًا",
                "كبّر العينة",
              ],
              cellsEn: [
                "Large p, possibly large effect",
                "Probably small sample",
                "Grow the sample",
              ],
            },
            {
              cellsAr: [
                "فترة ثقة واسعة جدًا",
                "عدم يقين عالٍ",
                "بيانات أكثر قبل قرار",
              ],
              cellsEn: [
                "Very wide interval",
                "High uncertainty",
                "More data before deciding",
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
          ar: "p احتمال صحة الصفرية",
          en: "p as probability null is true",
        },
        body: {
          ar: "تعريف خاطئ شائع؛ p احتمال البيانات تحت الصفرية.",
          en: "A common wrong definition; p is data probability under the null.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "دال يعني مهم",
          en: "Significant means important",
        },
        body: {
          ar: "عينة ضخمة تجعل التافه دالًا؛ انظر لحجم الأثر.",
          en: "Huge samples make trivia significant; look at effect size.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "غير دال يعني لا أثر",
          en: "Non-significant means no effect",
        },
        body: {
          ar: "قد تكون العينة صغيرة؛ الفترة الواسعة تعني جهلًا لا صفرًا.",
          en: "The sample may be small; a wide interval means ignorance, not zero.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تفسير p",
          en: "Exercise 1: interpret p",
        },
        prompt: {
          ar: "فسّر p=0.03 بجملة صحيحة واحدة.",
          en: "Interpret p=0.03 in one correct sentence.",
        },
        requirements: {
          ar: ["بشرط صحة الصفرية."],
          en: ["Conditional on the null."],
        },
        hint: {
          ar: "احتمال بيانات بهذا التطرف لو لا فرق.",
          en: "Probability of such data if no difference.",
        },
        solution: {
          language: "text",
          code: "لو لم يوجد فرق حقيقي، احتمال رؤية فرق بهذا التطرف أو أكثر بالصدفة هو 3%.",
          explanation: {
            ar: "تفسير مشروط بالصفرية.",
            en: "Interpretation conditional on the null.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: فترة أضيق",
          en: "Exercise 2: narrower interval",
        },
        prompt: {
          ar: "ماذا يحدث لعرض فترة الثقة لو تضاعفت العينة أربع مرات تقريبًا؟",
          en: "What happens to interval width if sample quadruples, roughly?",
        },
        requirements: {
          ar: ["علاقة الجذر التربيعي."],
          en: ["Square-root relation."],
        },
        hint: {
          ar: "الخطأ المعياري على جذر n.",
          en: "Standard error over root n.",
        },
        solution: {
          language: "text",
          code: "ينخفض الخطأ المعياري للنصف تقريبًا فتضيق الفترة للنصف.",
          explanation: {
            ar: "جذر 4 يساوي 2.",
            en: "Root of 4 is 2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فترة الثقة مدى معقول لا نقطة يقين.",
      "p احتمال بيانات تحت الصفرية لا صحة الصفرية.",
      "حجم الأثر يقرر الأهمية العملية.",
      "غير دال قد يعني عينة صغيرة.",
      "اختر أخطاءك بحسب كلفتها.",
    ],
    takeawaysEn: [
      "An interval is a plausible range, not certain point.",
      "p is data probability under null, not null truth.",
      "Effect size decides practical importance.",
      "Non-significant may mean small sample.",
      "Choose your errors by their cost.",
    ],
    glossary: [
      {
        term: "Confidence interval",
        termAr: "فترة ثقة",
        definition: {
          ar: "مدى قيم معقولة للمعلمة بطريقة موثوقة.",
          en: "Range of plausible parameter values by a reliable method.",
        },
      },
      {
        term: "Null hypothesis",
        termAr: "فرضية صفرية",
        definition: {
          ar: "ادعاء لا فرق أو لا أثر.",
          en: "Claim of no difference or effect.",
        },
      },
      {
        term: "p-value",
        termAr: "قيمة p",
        definition: {
          ar: "احتمال بيانات متطرفة لو صحت الصفرية.",
          en: "Probability of extreme data if null true.",
        },
      },
      {
        term: "Effect size",
        termAr: "حجم أثر",
        definition: {
          ar: "مقدار الفرق العملي لا دلالته فقط.",
          en: "Magnitude of practical difference, not just significance.",
        },
      },
      {
        term: "Standard error",
        termAr: "خطأ معياري",
        definition: {
          ar: "تقلب تقدير العينة حول الحقيقة.",
          en: "Variability of sample estimate around truth.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — confidence interval for a mean\nimport statistics as st\nimport math\n\nsample = [120, 150, 90, 200, 170, 160, 110, 140]\nmean = st.mean(sample)\nse = st.stdev(sample) / math.sqrt(len(sample))\nprint(round(mean, 2))\nprint(round(mean - 1.96 * se, 2), round(mean + 1.96 * se, 2))",
    quiz: [
      {
        questionAr: "p=0.02 تعني بدقة؟",
        questionEn: "p=0.02 precisely means?",
        optionsAr: [
          "احتمال بيانات بهذا التطرف لو لا فرق حقيقي 2%",
          "احتمال صحة الصفرية 2%",
          "احتمال نجاح التغيير 98%",
          "الأثر كبير حتمًا",
        ],
        optionsEn: [
          "2% probability of such extreme data if no real difference",
          "Null is 2% likely true",
          "Change succeeds 98%",
          "Effect certainly large",
        ],
        answer: 0,
        explanationAr: "تعريف مشروط بالصفرية.",
        explanationEn: "Definition conditional on the null.",
      },
      {
        questionAr:
          "تحسين 0.01% دال إحصائيًا بعينة مليون وكلفة تنفيذ عالية. قرار؟",
        questionEn:
          "0.01% lift significant with million sample, high implementation cost. Decision?",
        optionsAr: [
          "اعتمد فورًا للدلالة",
          "احسب قيمة الأثر مقابل الكلفة قبل الاعتماد",
          "ارفض العلم",
          "كبّر العينة أكثر",
        ],
        optionsEn: [
          "Adopt immediately for significance",
          "Compute effect value versus cost before adopting",
          "Reject science",
          "Grow sample more",
        ],
        answer: 1,
        explanationAr: "الدلالة لا تعني أهمية.",
        explanationEn: "Significance is not importance.",
      },
      {
        questionAr: "أثر محتمل كبير وp=0.09 بعينة 30. خطوة حكيمة؟",
        questionEn: "Possibly large effect, p=0.09, sample 30. Wise step?",
        optionsAr: [
          "إعلان لا أثر نهائيًا",
          "حذف البيانات",
          "عينة أكبر لتقليل عدم اليقين",
          "تغيير الفرضية بعد النتيجة",
        ],
        optionsEn: [
          "Declare no effect forever",
          "Delete data",
          "Larger sample to reduce uncertainty",
          "Change hypothesis after result",
        ],
        answer: 2,
        explanationAr: "غياب الدلالة ليس دليل غياب.",
        explanationEn: "Absence of significance is not evidence of absence.",
      },
      {
        questionAr: "اعتماد تغيير لا يعمل فعلًا يسمى؟",
        questionEn: "Adopting a change that truly does not work is?",
        optionsAr: [
          "خطأ نوع ثانٍ",
          "تحيز بقاء",
          "قيمة شاذة",
          "خطأ نوع أول إيجابية كاذبة",
        ],
        optionsEn: [
          "Type II error",
          "Survivorship bias",
          "Outlier",
          "Type I false positive",
        ],
        answer: 3,
        explanationAr: "إيجابية كاذبة.",
        explanationEn: "A false positive.",
      },
    ],
  },
  {
    slug: "correlation-linear-regression",
    titleAr:
      "الارتباط والانحدار الخطي (Correlation & Linear Regression): علاقة وتنبؤ بحدود واضحة",
    titleEn:
      "Correlation and linear regression: relationship and prediction with clear limits",
    summaryAr:
      "معامل ارتباط بيرسون، خط انحدار بسيط بميل وتقاطع، تنبؤ وتفسير، وخطر الاستقراء خارج البيانات والسببية.",
    summaryEn:
      "Pearson correlation, simple regression line with slope and intercept, prediction and interpretation, and the dangers of extrapolation and causal claims.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/modules/linear_model.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الاستدلال الإحصائي (Inference): فترات ثقة واختبار فرضيات وقيمة p بلا خرافات». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 10 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Statistical inference: confidence intervals, hypothesis tests, and p-values without myths”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 10 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "حساب ارتباط وتفسير قوته واتجاهه.",
      "بناء خط انحدار بسيط وتفسير ميله وتقاطعه.",
      "التنبؤ بقيمة جديدة داخل نطاق البيانات.",
      "التمييز بين ارتباط وسببية بمتغير مربك.",
      "رفض استقراء خارج النطاق بلا مبرر.",
    ],
    objectivesEn: [
      "Compute correlation and interpret strength and direction.",
      "Build a simple regression line and interpret slope and intercept.",
      "Predict a new value inside the data range.",
      "Distinguish correlation from causation via a confounder.",
      "Reject unjustified extrapolation outside the range.",
    ],
    explanationAr: [
      "الارتباط (Correlation) قوة واتجاه علاقة خطية بين متغيرين بين -1 و1. قرب 1 علاقة طردية قوية، وقرب صفر لا علاقة خطية، وقرب -1 عكسية. علاقة منحنية قوية قد تعطي ارتباطًا ضعيفًا؛ انظر للتشتت دائمًا.",
      "الانحدار الخطي (Linear Regression) خط y = a + b x يلخص العلاقة ويتنبأ. الميل b تغير y المتوقع لكل وحدة x، والتقاطع a قيمة y عند x صفر وقد لا معنى عملي له إن كان الصفر خارج البيانات.",
      "الخط يختار بأقل مجموع مربعات أخطاء (Least Squares): يعاقب الأخطاء الكبيرة أكثر. البواقي (Residuals) فرق الحقيقي عن المتوقع، ونمط فيها يعني نموذجًا ناقصًا.",
      "ارتباط مبيعات الآيس كريم والغرق سببه الحر متغير مربك (Confounder). والتنبؤ خارج نطاق x استقراء (Extrapolation) خطير: علاقة داخل 10-50 إعلانًا لا تضمن عند 500.",
    ],
    explanationEn: [
      "Correlation measures strength and direction of a linear relation between -1 and 1. Near 1 strong positive, near zero no linear relation, near -1 negative. A strong curved relation can give weak correlation; always look at the scatter.",
      "Linear regression is a line y = a + b x summarising the relation and predicting. Slope b is expected y change per unit x; intercept a is y at x zero, possibly meaningless if zero lies outside the data.",
      "The line minimises squared errors: large errors are penalised more. Residuals are actual minus predicted; a pattern in them means a missing structure.",
      "Ice-cream sales and drowning correlate through heat, a confounder. Predicting outside the x range is extrapolation: a relation within 10-50 ad spend does not guarantee at 500.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "علاقة خطية تامة: كل زيادة x بواحد تزيد y باثنين.",
            "شرح الأسطر بالترتيب: (1) x مدخل وy مخرج بأربع مشاهدات. (2) الميل فرق y على فرق x ويساوي 2. (3) التقاطع قيمة y عند صفر ويساوي 1. (4) نعرض الميل والتقاطع. (5) تنبؤ عند x=5 يعطي 11.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A perfect linear relation: each unit x adds two to y.",
            "Line by line: (1) x input and y output, four observations. (2) Slope is y difference over x difference: 2. (3) Intercept is y at zero: 1. (4) Print slope and intercept. (5) Prediction at x=5 gives 11.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = [1, 2, 3, 4]\ny = [3, 5, 7, 9]\nslope = (y[-1] - y[0]) / (x[-1] - x[0])\nintercept = y[0] - slope * x[0]\nprint(slope, intercept)\nprint(intercept + slope * 5)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "2.0 1.0\n11.0",
        },
      },
      {
        title: {
          ar: "انحدار حقيقي بأقل مربعات",
          en: "Real regression by least squares",
        },
        paragraphs: {
          ar: [
            "بيانات حقيقية لا تقع على خط تام؛ أقل المربعات يوازن الأخطاء. مكتبة sklearn توفر LinearRegression بنفس الفكرة وواجهة موحدة fit ثم predict ستقابلها في كل النماذج.",
            "فسّر الميل بوحدات: كل ألف إعلان إضافي يرتبط بزيادة متوقعة كذا في المبيعات، داخل النطاق المرصود وبافتراض ثبات الباقي.",
          ],
          en: [
            "Real data do not lie on a perfect line; least squares balances errors. sklearn provides LinearRegression with the same idea and a uniform fit-then-predict interface you will meet in every model.",
            "Interpret slope in units: each extra thousand of ads associates with an expected sales increase of so much, within the observed range, other things equal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "x = [10, 20, 30, 40]\ny = [120, 150, 190, 220]\nmx = sum(x)/len(x)\nmy = sum(y)/len(y)\nslope = sum((a-mx)*(b-my) for a,b in zip(x,y)) / sum((a-mx)**2 for a in x)\nintercept = my - slope*mx\nprint(round(slope, 2), round(intercept, 2))\nprint(round(intercept + slope*50, 2))",
          explanation: {
            ar: "انحدار إعلان ومبيعات بصيغة أقل المربعات.",
            en: "Ads-sales regression by least-squares formula.",
          },
          expectedOutput: "3.4 85.0\n255.0",
        },
      },
      {
        title: {
          ar: "بواقٍ وسببية واستقراء",
          en: "Residuals, causation, and extrapolation",
        },
        paragraphs: {
          ar: [
            "بواقٍ على شكل قوس تعني علاقة منحنية يفوتها الخط. وباقٍ ضخم واحد قد يسحب الخط كله؛ افحص الشواذ المؤثرة قبل الوثوق بالميل.",
            "لإثبات سببية إعلان تحتاج تجربة عشوائية أو ضبط موسم وسعر ومنافسين. الانحدار وحده على بيانات رصدية يصف ارتباطًا مضبوطًا لا سببًا مؤكدًا.",
          ],
          en: [
            "Arc-shaped residuals mean a curved relation the line misses. One huge residual can drag the whole line; inspect influential outliers before trusting slope.",
            "Proving ad causation needs a randomised experiment or controlling season, price, and competitors. Regression alone on observational data describes adjusted association, not certain cause.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "actual = [120, 150, 190, 220]\npredicted = [119, 153, 187, 221]\nresiduals = [a-p for a,p in zip(actual,predicted)]\nprint(residuals)",
          explanation: {
            ar: "بواقٍ صغيرة بلا نمط واضح.",
            en: "Small residuals with no clear pattern.",
          },
          expectedOutput: "[1, -3, 3, -1]",
        },
        table: {
          title: {
            ar: "قرار: ادعاء مسموح؟",
            en: "Decision: allowed claim?",
          },
          headers: {
            ar: ["الحالة", "الادعاء", "لماذا"],
            en: ["Case", "Claim", "Why"],
          },
          rows: [
            {
              cellsAr: ["ارتباط رصدي قوي", "يرتبط بـ لا يسبب", "مربكات محتملة"],
              cellsEn: [
                "Strong observational correlation",
                "Associated with, not causes",
                "Possible confounders",
              ],
            },
            {
              cellsAr: [
                "تجربة عشوائية مضبوطة",
                "أثر سببي بتقدير وفترة",
                "عشوائية تكسر المربكات",
              ],
              cellsEn: [
                "Controlled randomised experiment",
                "Causal effect with interval",
                "Randomisation breaks confounders",
              ],
            },
            {
              cellsAr: ["تنبؤ داخل النطاق", "مقبول بفحص بواقٍ", "بيانات تدعمه"],
              cellsEn: [
                "Prediction inside range",
                "Acceptable with residual check",
                "Data support it",
              ],
            },
            {
              cellsAr: [
                "تنبؤ بعيد خارج النطاق",
                "تحذير استقراء",
                "علاقة قد تنكسر",
              ],
              cellsEn: [
                "Far outside range",
                "Extrapolation warning",
                "Relation may break",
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
          ar: "ارتباط يعني سببية",
          en: "Correlation means causation",
        },
        body: {
          ar: "متغير مربك قد يصنع العلاقة كلها.",
          en: "A confounder may create the whole relation.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "استقراء بعيد بثقة",
          en: "Confident far extrapolation",
        },
        body: {
          ar: "الخط لا يعرف ما بعد بياناته.",
          en: "The line knows nothing beyond its data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تجاهل شكل التشتت",
          en: "Ignoring scatter shape",
        },
        body: {
          ar: "ارتباط ضعيف قد يخفي منحنى قويًا.",
          en: "Weak correlation may hide a strong curve.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: تنبؤ",
          en: "Exercise 1: predict",
        },
        prompt: {
          ar: "خط y=10+3x، تنبأ عند x=4.",
          en: "Line y=10+3x; predict at x=4.",
        },
        requirements: {
          ar: ["تعويض مباشر."],
          en: ["Direct substitution."],
        },
        hint: {
          ar: "10+12.",
          en: "10+12.",
        },
        solution: {
          language: "python",
          code: "print(10 + 3 * 4)",
          explanation: {
            ar: "التنبؤ 22.",
            en: "Prediction is 22.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تفسير ميل",
          en: "Exercise 2: interpret slope",
        },
        prompt: {
          ar: "ميل 3.4 لمبيعات مقابل إعلان بالألف: فسّر بجملة.",
          en: "Slope 3.4 for sales vs ads in thousands: interpret in a sentence.",
        },
        requirements: {
          ar: ["وحدات ونطاق وارتباط لا سببية."],
          en: ["Units, range, association not causation."],
        },
        hint: {
          ar: "كل ألف إعلان إضافي يرتبط بـ…",
          en: "Each extra thousand of ads associates with…",
        },
        solution: {
          language: "text",
          code: "كل ألف جنيه إعلان إضافي يرتبط بزيادة متوقعة 3.4 ألف في المبيعات داخل النطاق المرصود.",
          explanation: {
            ar: "تفسير بالوحدة والنطاق.",
            en: "Interpretation with unit and range.",
          },
        },
      },
    ],
    takeawaysAr: [
      "الارتباط قوة خطية واتجاه بين -1 و1.",
      "الميل تغير متوقع لكل وحدة مدخل.",
      "البواقي تشخّص نقص النموذج.",
      "ارتباط رصدي لا يثبت سببية.",
      "لا تستقرئ بعيدًا عن بياناتك.",
    ],
    takeawaysEn: [
      "Correlation is linear strength and direction in [-1,1].",
      "Slope is expected change per input unit.",
      "Residuals diagnose model lack.",
      "Observational correlation does not prove causation.",
      "Do not extrapolate far from your data.",
    ],
    glossary: [
      {
        term: "Correlation",
        termAr: "ارتباط",
        definition: {
          ar: "قوة واتجاه علاقة خطية.",
          en: "Strength and direction of linear relation.",
        },
      },
      {
        term: "Slope",
        termAr: "ميل",
        definition: {
          ar: "تغير المخرج لكل وحدة مدخل.",
          en: "Output change per input unit.",
        },
      },
      {
        term: "Intercept",
        termAr: "تقاطع",
        definition: {
          ar: "قيمة المخرج عند مدخل صفر.",
          en: "Output value at zero input.",
        },
      },
      {
        term: "Residual",
        termAr: "باقٍ",
        definition: {
          ar: "الحقيقي ناقص المتوقع.",
          en: "Actual minus predicted.",
        },
      },
      {
        term: "Confounder",
        termAr: "متغير مربك",
        definition: {
          ar: "سبب مشترك يصنع ارتباطًا وهميًا.",
          en: "Common cause creating spurious correlation.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — simple linear relation\nx = [1, 2, 3, 4]\ny = [3, 5, 7, 9]\nslope = (y[-1] - y[0]) / (x[-1] - x[0])\nintercept = y[0] - slope * x[0]\nprint(slope, intercept)\nprint(intercept + slope * 5)",
    quiz: [
      {
        questionAr: "مبيعات مظلات وحوادث مرور ترتبطان. تفسير حذر؟",
        questionEn:
          "Umbrella sales and traffic accidents correlate. Careful reading?",
        optionsAr: [
          "المظلات تسبب حوادث",
          "المطر مربك محتمل للاثنين",
          "الحوادث تبيع مظلات",
          "لا علاقة إطلاقًا",
        ],
        optionsEn: [
          "Umbrellas cause accidents",
          "Rain may confound both",
          "Accidents sell umbrellas",
          "No relation at all",
        ],
        answer: 1,
        explanationAr: "سبب مشترك يفسر الارتباط.",
        explanationEn: "A common cause explains correlation.",
      },
      {
        questionAr: "نموذج إعلان من 10 إلى 50 وتنبؤ عند 500. الخطر؟",
        questionEn: "Ad model from 10-50, predicting at 500. Danger?",
        optionsAr: [
          "ميل سالب",
          "تقاطع صفر",
          "استقراء خارج النطاق",
          "بواقٍ صغيرة",
        ],
        optionsEn: [
          "Negative slope",
          "Zero intercept",
          "Extrapolation outside range",
          "Small residuals",
        ],
        answer: 2,
        explanationAr: "العلاقة قد تشبع أو تنكسر.",
        explanationEn: "Relation may saturate or break.",
      },
      {
        questionAr: "ارتباط صفر لكن التشتت منحنى U واضح. الاستنتاج؟",
        questionEn: "Zero correlation but clear U-shaped scatter. Conclusion?",
        optionsAr: [
          "لا علاقة إطلاقًا",
          "علاقة تامة",
          "بيانات خاطئة",
          "لا علاقة خطية لكن علاقة منحنية موجودة",
        ],
        optionsEn: [
          "No relation at all",
          "Perfect relation",
          "Wrong data",
          "No linear relation, but a curved one exists",
        ],
        answer: 3,
        explanationAr: "بيرسون يقيس الخطي فقط.",
        explanationEn: "Pearson measures linear only.",
      },
      {
        questionAr: "ميل مبيعات مقابل سعر يساوي -2. تفسير؟",
        questionEn: "Sales vs price slope is -2. Interpretation?",
        optionsAr: [
          "كل وحدة سعر إضافية ترتبط بانخفاض متوقع وحدتين مبيعات",
          "السعر يسبب حتمًا",
          "المبيعات صفر",
          "التقاطع -2",
        ],
        optionsEn: [
          "Each extra price unit associates with expected two-unit sales drop",
          "Price certainly causes",
          "Sales are zero",
          "Intercept is -2",
        ],
        answer: 0,
        explanationAr: "ميل بوحدات وارتباط.",
        explanationEn: "Slope in units, association language.",
      },
    ],
  },
  {
    slug: "multiple-regression-evaluation-leakage",
    titleAr:
      "الانحدار المتعدد والتقييم والتسرب (Multiple Regression & Leakage): نموذج يصدق على بيانات جديدة",
    titleEn:
      "Multiple regression, evaluation, and leakage: a model honest on new data",
    summaryAr:
      "مدخلات متعددة، تقسيم تدريب واختبار، مقاييس R² وRMSE وMAE، وتسرب بيانات يصنع دقة وهمية وكشفه.",
    summaryEn:
      "Multiple inputs, train-test splitting, R², RMSE, and MAE metrics, and data leakage creating illusory accuracy and how to detect it.",
    duration: "100 دقيقة",
    source: "https://scikit-learn.org/stable/modules/cross_validation.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الارتباط والانحدار الخطي (Correlation & Linear Regression): علاقة وتنبؤ بحدود واضحة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 11 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Correlation and linear regression: relationship and prediction with clear limits”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 11 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "بناء انحدار بمدخلات متعددة وتفسير معاملاته بحذر.",
      "تقسيم تدريب واختبار قبل أي معالجة متعلمة.",
      "اختيار مقياس تقييم مناسب لكلفة الخطأ.",
      "كشف تسرب هدف وميزات من المستقبل.",
      "مقارنة نموذج بأساس ساذج قبل الاحتفال.",
    ],
    objectivesEn: [
      "Build multiple regression and interpret coefficients carefully.",
      "Split train and test before any learned preprocessing.",
      "Choose an evaluation metric fitting error cost.",
      "Detect target and future-feature leakage.",
      "Compare a model to a naive baseline before celebrating.",
    ],
    explanationAr: [
      "الانحدار المتعدد (Multiple Regression) مخرج من مدخلات عدة: مبيعات من إعلان وسعر وموسم. معامل كل مدخل أثره مع تثبيت الباقي رياضيًا، لكن مدخلات مترابطة بشدة تجعل المعاملات متقلبة.",
      "تقسيم التدريب والاختبار (Train-Test Split): نبني على التدريب ونقيس على اختبار لم يره النموذج. قياس على بيانات التدريب نفسها تفاؤل مضلل كامتحان بأسئلة محفوظة.",
      "المقاييس: MAE متوسط الخطأ المطلق بوحدة الهدف، وRMSE جذر متوسط مربع الخطأ يعاقب الكبار، وR² نسبة تباين يفسرها النموذج. اختر بحسب كلفة الخطأ الكبير في قرارك.",
      "التسرب (Leakage) معلومة في التدريب لا تتوفر وقت التنبؤ أو مشتقة من الهدف: عمود «تم الشحن» للتنبؤ بإتمام طلب، أو تعويض مفقود بمتوسط كل البيانات قبل التقسيم. يصنع دقة مذهلة تنهار في الإنتاج.",
    ],
    explanationEn: [
      "Multiple regression predicts an outcome from several inputs: sales from ads, price, and season. Each coefficient is its effect holding others fixed mathematically, but highly correlated inputs make coefficients unstable.",
      "Train-test split: build on training data, measure on test data the model never saw. Measuring on training data is misleading optimism, like an exam with memorised questions.",
      "Metrics: MAE is mean absolute error in target units, RMSE root mean squared error penalises large errors, R² is variance share explained. Choose by the cost of large errors in your decision.",
      "Leakage is information in training unavailable at prediction time or derived from the target: a shipped column predicting order completion, or imputing with the whole-data mean before splitting. It creates amazing accuracy that collapses in production.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أخطاء تنبؤ ثلاثة ومتوسطها المطلق MAE.",
            "شرح الأسطر بالترتيب: (1) قيم حقيقية ومتوقعة لثلاثة أيام. (2) abs قيمة مطلقة تجعل الخطأ موجبًا، وzip تقرن كل حقيقي بمتوقعه. (3) نعرض الأخطاء ثم متوسطها 8.33 بوحدة المبيعات.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Three prediction errors and their mean absolute error.",
            "Line by line: (1) Actual and predicted values for three days. (2) abs makes errors positive; zip pairs actual with predicted. (3) Show errors then their mean 8.33 in sales units.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "actual = [100, 120, 140]\npredicted = [110, 115, 150]\nerrors = [abs(a - p) for a, p in zip(actual, predicted)]\nprint(errors)\nprint(round(sum(errors) / len(errors), 2))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "[10, 5, 10]\n8.33",
        },
      },
      {
        title: {
          ar: "أساس ساذج أولًا ثم نموذج",
          en: "Naive baseline first, then model",
        },
        paragraphs: {
          ar: [
            "الأساس (Baseline) أبسط تنبؤ: متوسط التدريب أو قيمة الأمس. نموذج لا يهزم الأساس على الاختبار لا قيمة له مهما تعقد. كثير من «نماذج ذكاء اصطناعي» تخسر أمام متوسط.",
            "قارن دائمًا على نفس الاختبار وبنفس المقياس، وسجّل الأساس بجانب النموذج في كل تقرير.",
          ],
          en: [
            "A baseline is the simplest prediction: training mean or yesterday's value. A model not beating the baseline on test data is worthless however complex. Many “AI models” lose to a mean.",
            "Always compare on the same test set and metric, and report the baseline beside the model.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "train = [100, 120, 140, 160]\ntest = [150, 170]\nbaseline = sum(train) / len(train)\nmae = sum(abs(y - baseline) for y in test) / len(test)\nprint(baseline, mae)",
          explanation: {
            ar: "أساس متوسط التدريب على اختبار جديد.",
            en: "Training-mean baseline on new test data.",
          },
          expectedOutput: "130.0 30.0",
        },
      },
      {
        title: {
          ar: "تسرب: الدقة الوهمية",
          en: "Leakage: illusory accuracy",
        },
        paragraphs: {
          ar: [
            "علامات تسرب: دقة شبه تامة، وميزة أهميتها طاغية، وأداء ينهار عند النشر. اسأل لكل ميزة: هل أعرفها لحظة التنبؤ؟ وهل اشتقت من الهدف نفسه؟",
            "المعالجة المتعلمة كتعويض وتقييس تُركّب على التدريب فقط ثم تطبق على الاختبار؛ تركيبها على الكل قبل التقسيم تسرب خفيف شائع.",
          ],
          en: [
            "Leakage signs: near-perfect accuracy, one dominating feature, collapse at deployment. Ask of each feature: do I know it at prediction moment? Is it derived from the target?",
            "Learned preprocessing such as imputation and scaling is fitted on training only, then applied to test; fitting on everything before splitting is common mild leakage.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'features_at_order = ["price", "city", "ads"]\nleaky = ["shipped_at", "refund_reason", "final_status"]\nprint([f for f in leaky if f not in features_at_order])',
          explanation: {
            ar: "ميزات مستقبلية لا تعرف وقت الطلب.",
            en: "Future features unknown at order time.",
          },
          expectedOutput: "['shipped_at', 'refund_reason', 'final_status']",
        },
        table: {
          title: {
            ar: "قرار: مقياس تقييم",
            en: "Decision: evaluation metric",
          },
          headers: {
            ar: ["كلفة الخطأ", "المقياس", "لماذا"],
            en: ["Error cost", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: ["خطأ كبير كارثي", "RMSE", "يعاقب الكبار بمربع"],
              cellsEn: [
                "Large error catastrophic",
                "RMSE",
                "Squares penalise large errors",
              ],
            },
            {
              cellsAr: ["خطأ نموذجي بوحدة واضحة", "MAE", "متوسط مطلق مفهوم"],
              cellsEn: [
                "Typical error in clear units",
                "MAE",
                "Understandable mean absolute",
              ],
            },
            {
              cellsAr: ["شرح تباين لجمهور عام", "R² مع MAE", "نسبة وخطأ معًا"],
              cellsEn: [
                "Explaining variance generally",
                "R² with MAE",
                "Share plus error together",
              ],
            },
            {
              cellsAr: [
                "مقارنة بأساس",
                "نفس المقياس والاختبار",
                "عدالة المقارنة",
              ],
              cellsEn: [
                "Baseline comparison",
                "Same metric and test",
                "Fair comparison",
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
          ar: "تقييم على التدريب",
          en: "Evaluating on training data",
        },
        body: {
          ar: "تفاؤل محفوظ؛ الاختبار لم يُرَ شرط الصدق.",
          en: "Memorised optimism; unseen test is the honesty condition.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "ميزة من المستقبل",
          en: "Future feature",
        },
        body: {
          ar: "تسرب ينهار عند النشر؛ اسأل عن لحظة المعرفة.",
          en: "Leakage collapses at deployment; ask when it is known.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "نموذج بلا أساس",
          en: "Model without baseline",
        },
        body: {
          ar: "قد يخسر أمام متوسط ولا تعلم.",
          en: "It may lose to a mean and you would not know.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: MAE",
          en: "Exercise 1: MAE",
        },
        prompt: {
          ar: "احسب MAE لحقيقي [10,20] ومتوقع [12,18].",
          en: "Compute MAE for actual [10,20], predicted [12,18].",
        },
        requirements: {
          ar: ["أخطاء مطلقة ومتوسط."],
          en: ["Absolute errors and mean."],
        },
        hint: {
          ar: "خطآن 2 و2.",
          en: "Errors 2 and 2.",
        },
        solution: {
          language: "python",
          code: "actual = [10, 20]\npredicted = [12, 18]\nprint(sum(abs(a-p) for a,p in zip(actual,predicted)) / len(actual))",
          explanation: {
            ar: "MAE يساوي 2.0.",
            en: "MAE equals 2.0.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: كشف تسرب",
          en: "Exercise 2: spot leakage",
        },
        prompt: {
          ar: "تنبؤ بتخلف عميل قبل الشراء بميزة عدد مرتجعاته بعد الشراء. الحكم؟",
          en: "Predicting churn before purchase using post-purchase returns. Verdict?",
        },
        requirements: {
          ar: ["لحظة معرفة الميزة."],
          en: ["When the feature is known."],
        },
        hint: {
          ar: "بعد الشراء مستقبل.",
          en: "After purchase is future.",
        },
        solution: {
          language: "text",
          code: "تسرب: الميزة لا تعرف لحظة التنبؤ قبل الشراء، فالدقة وهمية.",
          explanation: {
            ar: "ميزة مستقبلية تسرب.",
            en: "Future feature is leakage.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معاملات متعددة بتثبيت الباقي رياضيًا.",
      "اختبار لم يُرَ شرط تقييم صادق.",
      "MAE وRMSE وR² أسئلة مختلفة.",
      "التسرب دقة وهمية تنهار نشرًا.",
      "اهزم أساسًا ساذجًا أولًا.",
    ],
    takeawaysEn: [
      "Multiple coefficients hold others fixed mathematically.",
      "Unseen test data is required for honest evaluation.",
      "MAE, RMSE, and R² answer different questions.",
      "Leakage is illusory accuracy collapsing at deployment.",
      "Beat a naive baseline first.",
    ],
    glossary: [
      {
        term: "Train-test split",
        termAr: "تقسيم تدريب واختبار",
        definition: {
          ar: "بناء على جزء وقياس على جزء لم يُرَ.",
          en: "Build on one part, measure on unseen part.",
        },
      },
      {
        term: "MAE",
        termAr: "متوسط خطأ مطلق",
        definition: {
          ar: "متوسط الفرق المطلق بوحدة الهدف.",
          en: "Mean absolute difference in target units.",
        },
      },
      {
        term: "RMSE",
        termAr: "جذر متوسط مربع الخطأ",
        definition: {
          ar: "مقياس يعاقب الأخطاء الكبيرة.",
          en: "Metric penalising large errors.",
        },
      },
      {
        term: "Leakage",
        termAr: "تسرب بيانات",
        definition: {
          ar: "معلومة مستقبلية أو من الهدف في التدريب.",
          en: "Future or target-derived information in training.",
        },
      },
      {
        term: "Baseline",
        termAr: "أساس مرجعي",
        definition: {
          ar: "أبسط تنبؤ يقارن به النموذج.",
          en: "Simplest prediction a model must beat.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — MAE by hand\nactual = [100, 120, 140]\npredicted = [110, 115, 150]\nerrors = [abs(a - p) for a, p in zip(actual, predicted)]\nprint(errors)\nprint(round(sum(errors) / len(errors), 2))",
    quiz: [
      {
        questionAr:
          "دقة نموذج 99.9% بميزة حالة الشحن النهائية للتنبؤ بإتمام طلب. شك أول؟",
        questionEn:
          "99.9% accuracy using final shipping status to predict order completion. First suspicion?",
        optionsAr: [
          "نموذج عبقري",
          "بيانات قليلة",
          "تسرب ميزة مستقبلية",
          "فرز خاطئ",
        ],
        optionsEn: [
          "Genius model",
          "Little data",
          "Future-feature leakage",
          "Wrong sort",
        ],
        answer: 2,
        explanationAr: "الحالة النهائية تعرف بعد الحدث.",
        explanationEn: "Final status is known after the event.",
      },
      {
        questionAr: "نموذج RMSE له 30 وأساس متوسط 28 على الاختبار. الحكم؟",
        questionEn: "Model RMSE 30, mean baseline 28 on test. Verdict?",
        optionsAr: [
          "النموذج أفضل لتعقيده",
          "لا يمكن الحكم",
          "الأساس ممنوع",
          "النموذج أسوأ من الأساس",
        ],
        optionsEn: [
          "Model better for complexity",
          "Cannot judge",
          "Baseline forbidden",
          "Model is worse than baseline",
        ],
        answer: 3,
        explanationAr: "الأقل خطأ أفضل هنا.",
        explanationEn: "Lower error wins here.",
      },
      {
        questionAr: "تعويض مفقود بمتوسط كل البيانات قبل التقسيم. المشكلة؟",
        questionEn: "Imputing with whole-data mean before splitting. Problem?",
        optionsAr: [
          "تسرب خفيف من الاختبار للتدريب",
          "سرعة زائدة",
          "لا مشكلة إطلاقًا",
          "خطأ فرز",
        ],
        optionsEn: [
          "Mild leakage from test into training",
          "Too fast",
          "No problem at all",
          "Sort error",
        ],
        answer: 0,
        explanationAr: "المعالجة المتعلمة على التدريب فقط.",
        explanationEn: "Learned preprocessing fits training only.",
      },
      {
        questionAr: "خطأ تنبؤ كبير واحد كارثي ماليًا. مقياس أنسب؟",
        questionEn:
          "One large prediction error is financially catastrophic. Metric?",
        optionsAr: [
          "المنوال",
          "RMSE لعقابه الكبار",
          "عدد الصفوف",
          "الوسيط وحده",
        ],
        optionsEn: [
          "Mode",
          "RMSE for penalising large errors",
          "Row count",
          "Median alone",
        ],
        answer: 1,
        explanationAr: "المربع يضخم عقوبة الكبير.",
        explanationEn: "Squaring amplifies large-error penalty.",
      },
    ],
  },
  {
    slug: "classification-logistic-confusion-matrix",
    titleAr:
      "التصنيف والانحدار اللوجستي (Classification): احتمالات ومصفوفة ارتباك وكلفة قرار",
    titleEn:
      "Classification and logistic regression: probabilities, confusion matrix, and decision cost",
    summaryAr:
      "تنبؤ بفئة لا رقم: احتمال لوجستي وعتبة قرار ودقة واستدعاء وF1، ولماذا دقة 99% قد تكون عديمة القيمة.",
    summaryEn:
      "Predicting a category, not a number: logistic probability, decision threshold, precision, recall, and F1, and why 99% accuracy can be worthless.",
    duration: "100 دقيقة",
    source:
      "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «الانحدار المتعدد والتقييم والتسرب (Multiple Regression & Leakage): نموذج يصدق على بيانات جديدة». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 12 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Multiple regression, evaluation, and leakage: a model honest on new data”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 12 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين تصنيف وانحدار بهدف وفئة.",
      "تفسير احتمال لوجستي وعتبة قرار.",
      "بناء مصفوفة ارتباك وقراءة خلاياها.",
      "حساب دقة تصنيف واستدعاء وF1 واختيارها بالكلفة.",
      "كشف دقة مضللة مع فئات غير متوازنة.",
    ],
    objectivesEn: [
      "Distinguish classification from regression by target type.",
      "Interpret logistic probability and decision threshold.",
      "Build a confusion matrix and read its cells.",
      "Compute precision, recall, and F1 and choose by cost.",
      "Spot misleading accuracy with imbalanced classes.",
    ],
    explanationAr: [
      "التصنيف (Classification) تنبؤ بفئة: سيشتري أم لا، احتيال أم سليم. الانحدار اللوجستي (Logistic Regression) رغم اسمه مصنّف يعطي احتمالًا بين صفر وواحد عبر دالة سيجمويد تضغط أي رقم لهذا المدى.",
      "العتبة (Threshold) تحول الاحتمال لقرار: فوق 0.5 إيجابي افتراضيًا. خفضها يلتقط إيجابيات أكثر بإنذارات كاذبة أكثر؛ العتبة قرار كلفة لا ثابت طبيعي.",
      "مصفوفة الارتباك (Confusion Matrix) أربع خلايا: إيجابية صحيحة وكاذبة وسلبية صحيحة وكاذبة. منها الدقة التنبؤية Precision نسبة إنذاراتك الصحيحة، والاستدعاء Recall نسبة الحالات الحقيقية التي التقطتها.",
      "احتيال نسبته 1% ونموذج يقول دائمًا سليم دقته 99% واستدعاؤه صفر: عديم القيمة. مع عدم توازن اقرأ الاستدعاء والدقة التنبؤية لا الدقة العامة وحدها.",
    ],
    explanationEn: [
      "Classification predicts a category: will buy or not, fraud or legit. Logistic regression, despite its name, is a classifier giving probability between zero and one via a sigmoid squashing any number into that range.",
      "A threshold turns probability into a decision: above 0.5 positive by default. Lowering it catches more positives with more false alarms; threshold is a cost decision, not a natural constant.",
      "The confusion matrix has four cells: true/false positives and true/false negatives. Precision is the share of your alarms that were right; recall is the share of real cases you caught.",
      "Fraud at 1% and a model always saying legit scores 99% accuracy with zero recall: worthless. With imbalance read recall and precision, not overall accuracy alone.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "درجة خام تتحول بسيجمويد لاحتمال ثم قرار بعتبة.",
            "شرح الأسطر بالترتيب: (1) math مكتبة رياضيات للدالة الأسية. (2) score درجة خام قد تكون أي رقم موجب أو سالب. (3) سيجمويد 1/(1+e^-score) تضغطها لاحتمال 0.769. (4) مقارنة بعتبة 0.5 تعطي قرار إيجابي True.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A raw score becomes a probability via sigmoid, then a threshold decision.",
            "Line by line: (1) math provides the exponential function. (2) score is a raw value, any positive or negative number. (3) Sigmoid 1/(1+e^-score) squashes it to probability 0.769. (4) Comparison with threshold 0.5 gives positive decision True.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\n\nscore = 1.2\nprobability = 1 / (1 + math.exp(-score))\nprint(round(probability, 3))\nprint(probability >= 0.5)",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "0.769\nTrue",
        },
      },
      {
        title: {
          ar: "مصفوفة ارتباك بأرقام حقيقية",
          en: "Confusion matrix with real numbers",
        },
        paragraphs: {
          ar: [
            "من 100 معاملة احتيال حقيقي التقط النموذج 80 وفوّت 20، وأنذر كذبًا 40 مرة. الاستدعاء 80% والدقة التنبؤية 80 من 120 إنذارًا أي 67%.",
            "أي خطأ أغلى؟ تفويت احتيال يكلف مالًا، وإنذار كاذب يزعج عميلًا. كلفة كل خلية تختار العتبة والمقياس.",
          ],
          en: [
            "Of 100 real frauds the model caught 80 and missed 20, with 40 false alarms. Recall is 80%; precision is 80 of 120 alarms, 67%.",
            "Which error costs more? Missing fraud costs money; a false alarm annoys a customer. Each cell's cost chooses threshold and metric.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "tp, fn, fp, tn = 80, 20, 40, 860\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nprint(round(precision, 3), round(recall, 3))\nprint(round((tp + tn) / (tp + tn + fp + fn), 3))",
          explanation: {
            ar: "دقة تنبؤية واستدعاء ودقة عامة من مصفوفة.",
            en: "Precision, recall, and accuracy from a matrix.",
          },
          expectedOutput: "0.667 0.8\n0.94",
        },
      },
      {
        title: {
          ar: "عتبة وفئات غير متوازنة",
          en: "Threshold and imbalanced classes",
        },
        paragraphs: {
          ar: [
            "خفض العتبة من 0.5 إلى 0.2 في كشف مرض خطير يرفع الاستدعاء بإنذارات كاذبة أكثر؛ مقبول إن كان تفويت مريض أغلى بكثير من فحص إضافي.",
            "معالجة عدم توازن: أوزان فئات، أو عتبة مضبوطة، أو مقاييس مناسبة؛ لا تحذف الأغلبية عشوائيًا بلا فهم أثره على الاحتمالات.",
          ],
          en: [
            "Lowering threshold from 0.5 to 0.2 in serious-disease screening raises recall with more false alarms; acceptable if missing a patient costs far more than an extra test.",
            "Handling imbalance: class weights, tuned threshold, or suitable metrics; do not randomly delete the majority without understanding effects on probabilities.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "probs = [0.9, 0.4, 0.25, 0.1]\nfor t in [0.5, 0.2]:\n    print(t, sum(p >= t for p in probs))",
          explanation: {
            ar: "عتبة أخفض تلتقط إيجابيات أكثر.",
            en: "Lower threshold flags more positives.",
          },
          expectedOutput: "0.5 1\n0.2 3",
        },
        table: {
          title: {
            ar: "قرار: مقياس تصنيف",
            en: "Decision: classification metric",
          },
          headers: {
            ar: ["الكلفة الأعلى", "المقياس", "لماذا"],
            en: ["Higher cost", "Metric", "Why"],
          },
          rows: [
            {
              cellsAr: [
                "تفويت حالة خطيرة",
                "استدعاء Recall",
                "التقاط الحقيقي أولًا",
              ],
              cellsEn: [
                "Missing serious case",
                "Recall",
                "Catch real cases first",
              ],
            },
            {
              cellsAr: [
                "إنذار كاذب مزعج أو مكلف",
                "دقة تنبؤية Precision",
                "إنذارات موثوقة",
              ],
              cellsEn: [
                "False alarm costly",
                "Precision",
                "Trustworthy alarms",
              ],
            },
            {
              cellsAr: ["كلفتان متقاربتان", "F1", "توازن الاثنين"],
              cellsEn: ["Costs similar", "F1", "Balances both"],
            },
            {
              cellsAr: [
                "فئات متوازنة وكلفة متماثلة",
                "دقة عامة Accuracy",
                "ملخص كافٍ حينها",
              ],
              cellsEn: [
                "Balanced classes, symmetric cost",
                "Accuracy",
                "Sufficient summary then",
              ],
            },
          ],
        },
      },
      {
        "title": {
          "ar": "تطبيق عملي: قراءة مصفوفة الارتباك في كشف رسائل مزعجة",
          "en": "Hands-on: reading a confusion matrix in spam detection"
        },
        "paragraphs": {
          "ar": [
            "مصفوفة الارتباك (Confusion Matrix) جدول يقارن توقع النموذج بالحقيقة: كم رسالة مزعجة أمسكها، وكم رسالة سليمة اتهمها ظلمًا. الدقة وحدها تخدع: نموذج يقول «ليست مزعجة» دائمًا يحقق دقة عالية إن كانت المزعجة قليلة، وهو عديم الفائدة. لذلك نقرأ الخانات الأربع لا رقمًا واحدًا.",
            "في المثال: من 100 رسالة مزعجة أمسك النموذج 90 وفاتته 10، ومن 900 سليمة اتهم 20 ظلمًا وترك 880. الاستدعاء (Recall) نسبة المزعجة التي أمسكها: 90 من 100 أي 90%. والدقة النوعية (Precision) نسبة اتهاماته الصحيحة: 90 من 110 أي نحو 82%. أيهما أهم؟ في بريدك، اتهام رسالة عمل مهمة بالمزعجة أخطر من مرور مزعجة واحدة، فترفع عتبة الاتهام. القرار تجاري قبل أن يكون رياضيًا، والمصفوفة تجعله مرئيًا."
          ],
          "en": [
            "A confusion matrix compares model predictions with truth: how much spam it caught and how many good messages it falsely accused. Accuracy alone deceives: a model always saying 'not spam' scores high accuracy when spam is rare, and is useless. So we read the four cells, not one number.",
            "In the example: of 100 spam messages the model caught 90 and missed 10; of 900 good ones it falsely accused 20 and left 880. Recall is the share of spam caught: 90 of 100, or 90%. Precision is the share of its accusations that were right: 90 of 110, about 82%. Which matters more? In your inbox, accusing an important work message is worse than one spam slipping through, so you raise the accusation threshold. The decision is commercial before it is mathematical, and the matrix makes it visible."
          ]
        },
        "code": {
          "language": "python",
          "snippet": "# نتائج نموذج كشف رسائل مزعجة على 1000 رسالة\ntp, fn = 90, 10    # مزعجة: أُمسكت، فاتت\nfp, tn = 20, 880   # سليمة: اتُّهمت ظلمًا، تُركت\nrecall = tp / (tp + fn)       # نسبة المزعجة المُمسكة\nprecision = tp / (tp + fp)    # نسبة الاتهامات الصحيحة\nprint(f'recall: {recall:.0%}')\nprint(f'precision: {precision:.0%}')",
          "explanation": {
            "ar": "رقمان من المصفوفة يلخصان المفاضلة: كم أمسكت، وكم من اتهاماتك كان صحيحًا.",
            "en": "Two numbers from the matrix summarize the trade-off: how much you caught, and how many accusations were right."
          },
          "expectedOutput": "recall: 90%\nprecision: 82%"
        }
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "دقة 99% مع احتيال 1%",
          en: "99% accuracy with 1% fraud",
        },
        body: {
          ar: "قول سليم دائمًا يحققها باستدعاء صفر.",
          en: "Always saying legit achieves it with zero recall.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "عتبة 0.5 مقدسة",
          en: "Sacred 0.5 threshold",
        },
        body: {
          ar: "العتبة قرار كلفة يضبط بالمصلحة.",
          en: "Threshold is a cost decision tuned to stakes.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "احتمال غير معاير كحقيقة",
          en: "Uncalibrated probability as truth",
        },
        body: {
          ar: "احتمال 0.8 قد لا يعني حدوث 80% فعلًا؛ عاير وافحص.",
          en: "0.8 may not mean 80% occurrence; calibrate and check.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: استدعاء",
          en: "Exercise 1: recall",
        },
        prompt: {
          ar: "إيجابية صحيحة 30 وكاذبة سلبية 10: احسب الاستدعاء.",
          en: "True positives 30, false negatives 10: compute recall.",
        },
        requirements: {
          ar: ["TP على TP+FN."],
          en: ["TP over TP+FN."],
        },
        hint: {
          ar: "30 على 40.",
          en: "30 over 40.",
        },
        solution: {
          language: "python",
          code: "tp, fn = 30, 10\nprint(tp / (tp + fn))",
          explanation: {
            ar: "الاستدعاء 0.75.",
            en: "Recall is 0.75.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: عتبة مرض",
          en: "Exercise 2: disease threshold",
        },
        prompt: {
          ar: "فحص مرض خطير نادر: ترفع العتبة أم تخفضها ولماذا؟",
          en: "Screening a serious rare disease: raise or lower threshold, why?",
        },
        requirements: {
          ar: ["كلفة التفويت مقابل إنذار."],
          en: ["Miss cost versus alarm cost."],
        },
        hint: {
          ar: "تفويت مريض أغلى.",
          en: "Missing a patient costs more.",
        },
        solution: {
          language: "text",
          code: "أخفض العتبة لرفع الاستدعاء، وأقبل إنذارات كاذبة أكثر لأن تفويت مريض أغلى من فحص إضافي.",
          explanation: {
            ar: "عتبة بكلفة الخطأ.",
            en: "Threshold by error cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "لوجستي يعطي احتمالًا وعتبة تصنع قرارًا.",
      "مصفوفة الارتباك أصل كل مقاييس التصنيف.",
      "استدعاء للالتقاط ودقة تنبؤية لموثوقية الإنذار.",
      "دقة عامة تخدع مع عدم توازن.",
      "كلفة الخلية تختار العتبة والمقياس.",
    ],
    takeawaysEn: [
      "Logistic gives probability; threshold makes the decision.",
      "Confusion matrix underlies all classification metrics.",
      "Recall for catching, precision for alarm trust.",
      "Accuracy deceives under imbalance.",
      "Cell costs choose threshold and metric.",
    ],
    glossary: [
      {
        term: "Classification",
        termAr: "تصنيف",
        definition: {
          ar: "تنبؤ بفئة لا رقم مستمر.",
          en: "Predicting a category, not a continuous number.",
        },
      },
      {
        term: "Sigmoid",
        termAr: "سيجمويد",
        definition: {
          ar: "دالة تضغط أي رقم بين صفر وواحد.",
          en: "Function squashing any number into (0,1).",
        },
      },
      {
        term: "Threshold",
        termAr: "عتبة قرار",
        definition: {
          ar: "حد تحويل الاحتمال لقرار.",
          en: "Cutoff turning probability into decision.",
        },
      },
      {
        term: "Precision",
        termAr: "دقة تنبؤية",
        definition: {
          ar: "نسبة الإنذارات الصحيحة.",
          en: "Share of alarms that were correct.",
        },
      },
      {
        term: "Recall",
        termAr: "استدعاء",
        definition: {
          ar: "نسبة الحالات الحقيقية الملتقطة.",
          en: "Share of real cases caught.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — sigmoid probability\nimport math\n\nscore = 1.2\nprobability = 1 / (1 + math.exp(-score))\nprint(round(probability, 3))\nprint(probability >= 0.5)",
    quiz: [
      {
        questionAr: "نموذج احتيال دقته 99% واستدعاؤه صفر. الحكم؟",
        questionEn: "Fraud model 99% accuracy, zero recall. Verdict?",
        optionsAr: [
          "ممتاز",
          "يحتاج لونًا",
          "دقيق ومفيد",
          "عديم القيمة يقول سليم دائمًا",
        ],
        optionsEn: [
          "Excellent",
          "Needs colour",
          "Accurate and useful",
          "Worthless, always says legit",
        ],
        answer: 3,
        explanationAr: "عدم توازن يخدع الدقة العامة.",
        explanationEn: "Imbalance deceives overall accuracy.",
      },
      {
        questionAr: "تفويت مريض خطير أغلى بكثير من فحص إضافي. العتبة؟",
        questionEn:
          "Missing a serious patient far costlier than extra test. Threshold?",
        optionsAr: [
          "خفضها لرفع الاستدعاء",
          "رفعها لخفض الإنذارات",
          "تثبيتها 0.5 دائمًا",
          "حذف النموذج",
        ],
        optionsEn: [
          "Lower it to raise recall",
          "Raise to cut alarms",
          "Fix at 0.5 always",
          "Delete model",
        ],
        answer: 0,
        explanationAr: "كلفة التفويت تقرر.",
        explanationEn: "Miss cost decides.",
      },
      {
        questionAr: "إنذارات كثيرة أغلبها كاذب تزعج العملاء. مقياس تركيز؟",
        questionEn: "Many mostly-false alarms annoy customers. Focus metric?",
        optionsAr: [
          "الاستدعاء فقط",
          "الدقة التنبؤية Precision",
          "عدد الصفوف",
          "التقاطع",
        ],
        optionsEn: ["Recall only", "Precision", "Row count", "Intercept"],
        answer: 1,
        explanationAr: "موثوقية الإنذار هي المشكلة.",
        explanationEn: "Alarm trustworthiness is the problem.",
      },
      {
        questionAr: "احتمال لوجستي 0.8 يعني بدقة؟",
        questionEn: "Logistic probability 0.8 precisely means?",
        optionsAr: [
          "حدوث مؤكد 80 مرة",
          "درجة خام",
          "تقدير احتمال إيجابية يحتاج معايرة وفحصًا",
          "عتبة قرار",
        ],
        optionsEn: [
          "Certain 80 occurrences",
          "Raw score",
          "Estimated positive probability needing calibration checks",
          "Decision threshold",
        ],
        answer: 2,
        explanationAr: "احتمال مقدر لا حقيقة معايرة تلقائيًا.",
        explanationEn:
          "Estimated probability, not automatically calibrated truth.",
      },
    ],
  },
  {
    slug: "decision-trees-random-forests",
    titleAr:
      "أشجار القرار والغابات العشوائية (Trees & Forests): قواعد مقروءة وقوة جماعية",
    titleEn:
      "Decision trees and random forests: readable rules and ensemble strength",
    summaryAr:
      "شجرة قرار بأسئلة متسلسلة، عمق وفرط تخصيص، غابة عشوائية بتصويت أشجار، وأهمية ميزات وحدود تفسيرها.",
    summaryEn:
      "Decision trees as sequential questions, depth and overfitting, random forests voting across trees, and feature importance with interpretation limits.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/modules/tree.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «التصنيف والانحدار اللوجستي (Classification): احتمالات ومصفوفة ارتباك وكلفة قرار». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 13 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Classification and logistic regression: probabilities, confusion matrix, and decision cost”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 13 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "قراءة شجرة قرار كقواعد إن-إذن.",
      "شرح تقسيم يقلل اختلاط الفئات.",
      "ضبط عمق الشجرة ضد فرط التخصيص.",
      "شرح غابة عشوائية وتصويت أشجارها.",
      "تفسير أهمية ميزات بحذر من الارتباط.",
    ],
    objectivesEn: [
      "Read a decision tree as if-then rules.",
      "Explain a split reducing class impurity.",
      "Control tree depth against overfitting.",
      "Explain a random forest and its tree voting.",
      "Interpret feature importance cautiously under correlation.",
    ],
    explanationAr: [
      "شجرة القرار (Decision Tree) أسئلة متسلسلة: هل الدخل فوق كذا؟ هل العمر فوق كذا؟ حتى ورقة تعطي فئة أو قيمة. مقروءة كقواعد عمل، وتتعامل مع علاقات غير خطية وتفاعلات تلقائيًا.",
      "كل تقسيم يختار سؤالًا يقلل اختلاط الفئات (Impurity) في الأبناء: أوراق أنقى أقدر على قرار. بلا حد عمق تحفظ الشجرة التدريب ضجيجًا وتفشل على الجديد: فرط تخصيص (Overfitting).",
      "الغابة العشوائية (Random Forest) أشجار كثيرة على عينات وميزات عشوائية جزئيًا تصوّت بالأغلبية. تنوع الأشجار يقلل تقلب شجرة واحدة ويرفع الدقة غالبًا بثمن قابلية تفسير أقل.",
      "أهمية الميزات (Feature Importance) ترتيب مساهمة في التقسيمات، لكن ميزات مترابطة تتقاسم الأهمية وقد تخفي بعضها، وأهمية عالية لا تعني سببية. فسّرها إشارة فحص لا حكمًا نهائيًا.",
    ],
    explanationEn: [
      "A decision tree asks sequential questions: income above X? age above Y? until a leaf gives a class or value. It reads as business rules and handles non-linear relations and interactions automatically.",
      "Each split chooses a question reducing class impurity in children: purer leaves decide better. Unlimited depth memorises training noise and fails on new data: overfitting.",
      "A random forest grows many trees on partly random samples and features voting by majority. Tree diversity reduces single-tree variance and usually raises accuracy at the cost of interpretability.",
      "Feature importance ranks contribution to splits, but correlated features share and hide importance, and high importance is not causation. Treat it as an inspection signal, not a final verdict.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "شجرة قرار يدوية صغيرة لقرض: أسئلة متسلسلة حتى قرار.",
            "شرح الأسطر بالترتيب: (1) def تعرّف دالة قرار بدخل ودين. (2) شرط أول: دخل عالٍ ودين منخفض يعني موافقة. (3) شرط ثانٍ: دخل متوسط يعني مراجعة. (4) غير ذلك رفض. (5) ثلاث حالات تخرج قراراتها الثلاثة.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "A small hand-written loan decision tree: sequential questions to a decision.",
            "Line by line: (1) def defines a decision function with income and debt. (2) First condition: high income and low debt means approve. (3) Second: medium income means review. (4) Otherwise reject. (5) Three cases produce their three decisions.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'def decide(income, debt):\n    if income >= 10 and debt <= 3:\n        return "approve"\n    if income >= 7:\n        return "review"\n    return "reject"\n\nprint(decide(12, 2))\nprint(decide(8, 5))\nprint(decide(4, 1))',
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "approve\nreview\nreject",
        },
      },
      {
        title: {
          ar: "عمق وفرط تخصيص وتقليم",
          en: "Depth, overfitting, and pruning",
        },
        paragraphs: {
          ar: [
            "شجرة عمقها 2 قواعد عامة قد تخطئ بتحيز، وعمقها 20 تحفظ كل عميل تدريب وتتقلب. ضبط العمق وأقل عينات ورقة بتحقق متقاطع يوازن.",
            "منحنى تعلم: خطأ تدريب ينخفض دائمًا مع العمق وخطأ اختبار ينخفض ثم يرتفع؛ نقطة الارتفاع بداية فرط التخصيص.",
          ],
          en: [
            "Depth 2 gives general rules that may err with bias; depth 20 memorises every training customer and fluctuates. Tuning depth and minimum leaf samples by cross-validation balances.",
            "Learning curve: training error always falls with depth, test error falls then rises; the rise marks overfitting onset.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "depths = [2, 4, 8, 16]\ntrain_err = [0.20, 0.12, 0.05, 0.01]\ntest_err = [0.22, 0.15, 0.14, 0.19]\nbest = depths[test_err.index(min(test_err))]\nprint(best)",
          explanation: {
            ar: "أفضل عمق بأقل خطأ اختبار لا تدريب.",
            en: "Best depth by lowest test, not training, error.",
          },
          expectedOutput: "8",
        },
      },
      {
        title: {
          ar: "غابة تصوّت وأهمية بحذر",
          en: "Forest voting and cautious importance",
        },
        paragraphs: {
          ar: [
            "خمس أشجار تصوّت: ثلاث موافقة واثنتان رفض فقرار الغابة موافقة بثقة 60%. تصويت كثيرين متنوعين أثبت من شجرة واحدة حساسة لبياناتها.",
            "ميزتان مترابطتان كدخل وحد ائتمان قد تبدو إحداهما غير مهمة لأن الأخرى تحمل المعلومة؛ حذفها بلا فحص قد يضر عند تغير العلاقة.",
          ],
          en: [
            "Five trees vote: three approve, two reject, so forest approves with 60% confidence. Diverse voters are steadier than one data-sensitive tree.",
            "Correlated features like income and credit limit may make one look unimportant because the other carries the information; deleting it unchecked can hurt when relations change.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'votes = ["approve", "reject", "approve", "approve", "reject"]\napprove = votes.count("approve")\nprint(approve, len(votes) - approve)\nprint(round(approve / len(votes), 2))',
          explanation: {
            ar: "تصويت غابة صغيرة ونسبة موافقة.",
            en: "Small forest vote and approval share.",
          },
          expectedOutput: "3 2\n0.6",
        },
        table: {
          title: {
            ar: "قرار: شجرة أم غابة؟",
            en: "Decision: tree or forest?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "لماذا"],
            en: ["Need", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["قواعد يشرحها موظف لعميل", "شجرة ضحلة", "تفسير كامل"],
              cellsEn: [
                "Rules staff explain to clients",
                "Shallow tree",
                "Full interpretability",
              ],
            },
            {
              cellsAr: ["أقصى دقة تنبؤ", "غابة عشوائية", "تنوع وتصويت"],
              cellsEn: [
                "Maximum predictive accuracy",
                "Random forest",
                "Diversity and voting",
              ],
            },
            {
              cellsAr: [
                "بيانات صغيرة جدًا",
                "شجرة بسيطة أو لوجستي",
                "تعقيد أقل",
              ],
              cellsEn: [
                "Very small data",
                "Simple tree or logistic",
                "Less complexity",
              ],
            },
            {
              cellsAr: ["علاقات خطية بسيطة", "انحدار لوجستي", "أبسط وأثبت"],
              cellsEn: [
                "Simple linear relations",
                "Logistic regression",
                "Simpler and steadier",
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
          ar: "عمق بلا حد",
          en: "Unlimited depth",
        },
        body: {
          ar: "حفظ ضجيج التدريب وانهيار على الجديد.",
          en: "Memorising training noise and collapsing on new data.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "أهمية تعني سببية",
          en: "Importance means causation",
        },
        body: {
          ar: "مساهمة تنبؤية لا سبب؛ مترابطات تتقاسمها.",
          en: "Predictive contribution, not cause; correlated features share it.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "شجرة واحدة مستقرة ظاهريًا",
          en: "One seemingly stable tree",
        },
        body: {
          ar: "تغيير بيانات صغير قد يبدل تقسيماتها كلها.",
          en: "Small data changes can flip all its splits.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: قاعدة شجرة",
          en: "Exercise 1: tree rule",
        },
        prompt: {
          ar: "اكتب قاعدة ورقة: دخل>=10 ودين<=3 يعطي موافقة، بصيغة إن-إذن.",
          en: "Write leaf rule income>=10 and debt<=3 gives approve, as if-then.",
        },
        requirements: {
          ar: ["شرط ونتيجة."],
          en: ["Condition and outcome."],
        },
        hint: {
          ar: "إن كان… فإن…",
          en: "If… then…",
        },
        solution: {
          language: "text",
          code: "إن كان الدخل 10 آلاف فأكثر والدين 3 آلاف فأقل فإن القرار موافقة.",
          explanation: {
            ar: "قاعدة مقروءة كاملة.",
            en: "Complete readable rule.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تصويت",
          en: "Exercise 2: voting",
        },
        prompt: {
          ar: "أصوات [نعم، لا، نعم، نعم، لا، نعم، لا]: قرار الغابة؟",
          en: "Votes [yes,no,yes,yes,no,yes,no]: forest decision?",
        },
        requirements: {
          ar: ["عدّ الأغلبية."],
          en: ["Count majority."],
        },
        hint: {
          ar: "نعم 4 ولا 3.",
          en: "Yes 4, no 3.",
        },
        solution: {
          language: "python",
          code: 'votes = ["yes", "no", "yes", "yes", "no", "yes", "no"]\nprint(votes.count("yes"), votes.count("no"))',
          explanation: {
            ar: "نعم بأربعة مقابل ثلاثة.",
            en: "Yes by four to three.",
          },
        },
      },
    ],
    takeawaysAr: [
      "شجرة أسئلة متسلسلة لقرار مقروء.",
      "تقسيم ينقي الفئات وعمق يضبط الحفظ.",
      "غابة متنوعة تصوّت أثبت من شجرة.",
      "أهمية ميزات إشارة لا سببية.",
      "اختر تعقيدًا يناسب بياناتك وشرحك.",
    ],
    takeawaysEn: [
      "A tree is sequential questions to a readable decision.",
      "Splits purify classes; depth controls memorisation.",
      "A diverse voting forest is steadier than one tree.",
      "Feature importance is a signal, not causation.",
      "Choose complexity fitting data and explanation needs.",
    ],
    glossary: [
      {
        term: "Decision tree",
        termAr: "شجرة قرار",
        definition: {
          ar: "أسئلة متسلسلة حتى ورقة قرار.",
          en: "Sequential questions to a decision leaf.",
        },
      },
      {
        term: "Impurity",
        termAr: "اختلاط فئات",
        definition: {
          ar: "تنوع الفئات داخل عقدة يراد تقليله.",
          en: "Class mix inside a node to reduce.",
        },
      },
      {
        term: "Overfitting",
        termAr: "فرط تخصيص",
        definition: {
          ar: "حفظ تدريب يفشل على جديد.",
          en: "Memorising training, failing on new data.",
        },
      },
      {
        term: "Random forest",
        termAr: "غابة عشوائية",
        definition: {
          ar: "أشجار متنوعة تصوّت بالأغلبية.",
          en: "Diverse trees voting by majority.",
        },
      },
      {
        term: "Feature importance",
        termAr: "أهمية ميزات",
        definition: {
          ar: "مساهمة ميزة في تقسيمات النموذج.",
          en: "Feature contribution to model splits.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — hand-written decision tree\ndef decide(income, debt):\n    if income >= 10 and debt <= 3:\n        return "approve"\n    if income >= 7:\n        return "review"\n    return "reject"\n\nprint(decide(12, 2))\nprint(decide(8, 5))\nprint(decide(4, 1))',
    quiz: [
      {
        questionAr: "خطأ تدريب صفر واختبار مرتفع بشجرة عميقة. التشخيص؟",
        questionEn:
          "Zero training error, high test error, deep tree. Diagnosis?",
        optionsAr: [
          "فرط تخصيص وحفظ ضجيج",
          "تحيز عالٍ",
          "بيانات مثالية",
          "عتبة خاطئة",
        ],
        optionsEn: [
          "Overfitting and noise memorisation",
          "High bias",
          "Perfect data",
          "Wrong threshold",
        ],
        answer: 0,
        explanationAr: "حفظ التدريب لا يعمم.",
        explanationEn: "Memorising training does not generalise.",
      },
      {
        questionAr: "موظف يجب أن يشرح سبب رفض قرض لعميل. نموذج أنسب؟",
        questionEn: "Staff must explain a loan rejection to a client. Model?",
        optionsAr: [
          "غابة 500 شجرة",
          "شجرة ضحلة مقروءة",
          "شبكة عميقة",
          "لا شرح",
        ],
        optionsEn: [
          "500-tree forest",
          "Readable shallow tree",
          "Deep network",
          "No explanation",
        ],
        answer: 1,
        explanationAr: "قواعد إن-إذن قابلة للشرح.",
        explanationEn: "If-then rules are explainable.",
      },
      {
        questionAr:
          "ميزة أهميتها صفر لكنها مترابطة بشدة مع أهم ميزة. حذف فوري؟",
        questionEn:
          "Feature importance zero but highly correlated with top feature. Delete now?",
        optionsAr: [
          "نعم دائمًا",
          "احذف الاثنين",
          "لا، قد تحمل المعلومة عند تغير العلاقة",
          "الأهمية سببية",
        ],
        optionsEn: [
          "Yes always",
          "Delete both",
          "No, it may carry information if relations change",
          "Importance is causation",
        ],
        answer: 2,
        explanationAr: "المترابطات تتقاسم الأهمية وتخفيها.",
        explanationEn: "Correlated features share and hide importance.",
      },
      {
        questionAr: "لماذا غابة أثبت من شجرة؟",
        questionEn: "Why is a forest steadier than a tree?",
        optionsAr: [
          "شجرة أعمق دائمًا",
          "بيانات أكثر تلقائيًا",
          "لا أخطاء إطلاقًا",
          "تنوع أشجار وتصويت يقلل التقلب",
        ],
        optionsEn: [
          "Always deeper tree",
          "Automatically more data",
          "No errors at all",
          "Tree diversity and voting reduce variance",
        ],
        answer: 3,
        explanationAr: "متوسط متنوعين أثبت.",
        explanationEn: "Averaging diverse voters is steadier.",
      },
    ],
  },
  {
    slug: "clustering-pca-unsupervised",
    titleAr:
      "التجميع وتقليل الأبعاد (Clustering & PCA): اكتشاف شرائح بلا تسميات",
    titleEn:
      "Clustering and dimensionality reduction: discovering segments without labels",
    summaryAr:
      "تعلم غير موجه: K-Means لشرائح عملاء، تقييس قبل مسافات، اختيار عدد عناقيد، وPCA لضغط أبعاد بفقد محسوب.",
    summaryEn:
      "Unsupervised learning: K-Means customer segments, scaling before distances, choosing cluster count, and PCA compressing dimensions with measured loss.",
    duration: "95 دقيقة",
    source: "https://scikit-learn.org/stable/modules/clustering.html",
    prerequisitesAr: [
      "متطلب سابق: الدرس السابق «أشجار القرار والغابات العشوائية (Trees & Forests): قواعد مقروءة وقوة جماعية». لا تحتاج خلفية خارج هذا الكورس؛ كل مصطلح جديد يشرح عند أول ظهوره.",
      "موضع الدرس: علوم البيانات ضمن تحليل وهندسة البيانات، الدرس 14 من 21 بترتيب من الأساس إلى الاحتراف.",
    ],
    prerequisitesEn: [
      "Prerequisite: previous lesson “Decision trees and random forests: readable rules and ensemble strength”. No background outside this course is needed; every new term is explained at first use.",
      "Placement: Data science within data analysis and engineering, lesson 14 of 21, ordered from foundations to professional practice.",
    ],
    objectivesAr: [
      "التمييز بين تعلم موجه وغير موجه.",
      "شرح K-Means بمراكز وإسناد وتحديث.",
      "تقييس ميزات قبل حساب مسافات.",
      "اختيار عدد عناقيد بفائدة عمل لا رقم سحري.",
      "شرح PCA وتباين مفسر وفقد معلومة.",
    ],
    objectivesEn: [
      "Distinguish supervised from unsupervised learning.",
      "Explain K-Means via centres, assignment, and update.",
      "Scale features before computing distances.",
      "Choose cluster count by business usefulness, not magic.",
      "Explain PCA, explained variance, and information loss.",
    ],
    explanationAr: [
      "التعلم غير الموجه (Unsupervised) بلا إجابات صحيحة معروفة: نكتشف بنية كشرائح عملاء متشابهين. العنقود (Cluster) مجموعة نقاط متقاربة، وتسميته البشرية تأتي بعد فحص صفاته لا قبله.",
      "K-Means يختار K مراكز، يسند كل نقطة لأقرب مركز، يعيد حساب المراكز متوسطات، ويكرر حتى الاستقرار. حساس للبداية والشواذ، ويحب عناقيد كروية متقاربة الأحجام.",
      "المسافة تتأثر بمقياس الميزات: دخل بالآلاف يطغى على عمر بالعشرات. التقييس (Scaling) يوحد المقاييس قبل التجميع، وإلا عناقيدك عناقيد وحدات لا سلوك.",
      "PCA تحليل مكونات رئيسية يضغط أبعادًا كثيرة في مكونات أقل تحفظ أكبر تباين ممكن. مكونان يفسران 85% تباينًا يعني فقد 15%؛ للتصور والسرعة مفيد، وللتفسير المباشر أصعب لأن المكون خليط ميزات.",
    ],
    explanationEn: [
      "Unsupervised learning has no known correct answers: we discover structure such as similar customer segments. A cluster is a group of close points; its human label comes after inspecting its traits, not before.",
      "K-Means picks K centres, assigns each point to the nearest, recomputes centres as means, and repeats until stable. It is sensitive to initialisation and outliers and prefers spherical, similar-sized clusters.",
      "Distance is affected by feature scale: income in thousands dominates age in tens. Scaling unifies scales before clustering, otherwise clusters reflect units, not behaviour.",
      "PCA compresses many dimensions into fewer components preserving maximum variance. Two components explaining 85% means 15% lost; useful for visualisation and speed, harder to interpret because components mix features.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا، سطرًا سطرًا",
          en: "Start here: an easy example first, line by line",
        },
        paragraphs: {
          ar: [
            "أربع نقاط ومركزان: كل نقطة تنتمي لأقرب مركز.",
            "شرح الأسطر بالترتيب: (1) points نقاط بإحداثيين وcenters مركزا عنقودين. (2) حلقة على كل نقطة. (3) مسافة مربعة لكل مركز بفرق الإحداثيات. (4) index أصغر مسافة يعطي رقم العنقود.",
            "انسخ المثال وشغّله كما هو، ثم غيّر قيمة واحدة فقط ولاحظ الفرق في المخرجات؛ هكذا تتحقق بنفسك أنك فهمت.",
          ],
          en: [
            "Four points and two centres: each point joins the nearest centre.",
            "Line by line: (1) points have two coordinates; centers are two cluster centres. (2) Loop over each point. (3) Squared distance to each centre from coordinate differences. (4) index of smallest distance gives cluster number.",
            "Copy and run it as-is, then change exactly one value and watch the output change; that is how you verify your understanding.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "points = [(1, 1), (1, 2), (9, 9), (9, 8)]\ncenters = [(1, 1), (9, 9)]\nfor p in points:\n    dists = [(p[0]-c[0])**2 + (p[1]-c[1])**2 for c in centers]\n    print(p, dists.index(min(dists)))",
          explanation: {
            ar: "مثال صغير كامل يعمل من أول مرة.",
            en: "A small complete example that works first time.",
          },
          expectedOutput: "(1, 1) 0\n(1, 2) 0\n(9, 9) 1\n(9, 8) 1",
        },
      },
      {
        title: {
          ar: "شرائح عملاء قابلة للفعل",
          en: "Actionable customer segments",
        },
        paragraphs: {
          ar: [
            "عناقيد بلا فعل تسويقي مختلف زخرفة. شريحة «كثيرو شراء حساسون للسعر» وشريحة «نادرون عالو قيمة» تستحقان رسائل مختلفة؛ إن لم يتغير الفعل فلا قيمة للتقسيم.",
            "سمِّ العنقود بصفاته المركزية وقارن حجمه وقيمته، واحذر تسمية متحيزة تتحول لمعاملة غير عادلة.",
          ],
          en: [
            "Clusters without different marketing action are decoration. “Frequent price-sensitive” and “rare high-value” segments deserve different messages; if action does not change, segmentation has no value.",
            "Name clusters by central traits, compare size and value, and avoid biased labels turning into unfair treatment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'segments = {"frequent": 1200, "rare_high": 300, "new": 500}\ntotal = sum(segments.values())\nfor name, size in segments.items():\n    print(name, round(size / total * 100))',
          explanation: {
            ar: "أحجام شرائح كنسب من العملاء.",
            en: "Segment sizes as customer percentages.",
          },
          expectedOutput: "frequent 60\nrare_high 15\nnew 25",
        },
      },
      {
        title: {
          ar: "اختيار K وPCA بلا أوهام",
          en: "Choosing K and PCA without illusions",
        },
        paragraphs: {
          ar: [
            "طريقة الكوع (Elbow) تنظر لانخفاض خطأ التجميع مع K وتختار حيث يتباطأ التحسن، لكن فائدة العمل تحسم: خمس شرائح يديرها فريقك خير من اثنتي عشرة لا يديرها.",
            "PCA قبل نموذج قد يسرّع ويزيل ضجيجًا، لكنه يمحو تفسير الميزات الأصلية. للتقارير التنفيذية ميزات أصلية مفهومة غالبًا أثمن.",
          ],
          en: [
            "The elbow method watches clustering error fall with K and picks where improvement slows, but business usefulness decides: five segments your team can run beat twelve it cannot.",
            "PCA before a model can speed and denoise, but erases original-feature interpretation. For executive reports, understandable original features are often worth more.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "explained = [0.55, 0.30, 0.10, 0.05]\nprint(round(sum(explained[:2]), 2))",
          explanation: {
            ar: "مكونان يفسران 85% من التباين.",
            en: "Two components explain 85% of variance.",
          },
          expectedOutput: "0.85",
        },
        table: {
          title: {
            ar: "قرار: تجميع أم تصنيف؟",
            en: "Decision: clustering or classification?",
          },
          headers: {
            ar: ["الحالة", "الاختيار", "لماذا"],
            en: ["Case", "Choice", "Why"],
          },
          rows: [
            {
              cellsAr: ["تسميات تاريخية معروفة", "تصنيف موجه", "إجابات للتعلم"],
              cellsEn: [
                "Known historical labels",
                "Supervised classification",
                "Answers to learn from",
              ],
            },
            {
              cellsAr: [
                "اكتشاف شرائح مجهولة",
                "تجميع غير موجه",
                "بنية بلا تسميات",
              ],
              cellsEn: [
                "Discover unknown segments",
                "Unsupervised clustering",
                "Structure without labels",
              ],
            },
            {
              cellsAr: [
                "أبعاد كثيرة للتصور",
                "PCA لمكونين",
                "رسم ثنائي بفقد محسوب",
              ],
              cellsEn: [
                "Many dimensions to visualise",
                "PCA to two components",
                "2D plot with measured loss",
              ],
            },
            {
              cellsAr: ["شرح تنفيذي بميزات أصلية", "لا PCA", "تفسير مباشر"],
              cellsEn: [
                "Executive explanation, original features",
                "No PCA",
                "Direct interpretation",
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
          ar: "تجميع بلا تقييس",
          en: "Clustering without scaling",
        },
        body: {
          ar: "ميزة كبيرة الوحدة تطغى على المسافة.",
          en: "Large-unit feature dominates distance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "تسمية عنقود قبل فحصه",
          en: "Labelling a cluster before inspecting",
        },
        body: {
          ar: "اسم متحيز قد يوجه معاملة غير عادلة.",
          en: "Biased name may drive unfair treatment.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "K كبير بلا قدرة فعل",
          en: "Large K with no action capacity",
        },
        body: {
          ar: "شرائح لا يديرها فريقك بلا قيمة.",
          en: "Segments your team cannot run are worthless.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين 1: أقرب مركز",
          en: "Exercise 1: nearest centre",
        },
        prompt: {
          ar: "نقطة (2,2) ومركزان (1,1) و(9,9): لأي عنقود؟",
          en: "Point (2,2), centres (1,1) and (9,9): which cluster?",
        },
        requirements: {
          ar: ["مسافة مربعة."],
          en: ["Squared distance."],
        },
        hint: {
          ar: "2 مقابل 98.",
          en: "2 versus 98.",
        },
        solution: {
          language: "python",
          code: "p = (2, 2)\ncenters = [(1, 1), (9, 9)]\ndists = [(p[0]-c[0])**2 + (p[1]-c[1])**2 for c in centers]\nprint(dists)",
          explanation: {
            ar: "الأقرب المركز الأول.",
            en: "Nearest is the first centre.",
          },
        },
      },
      {
        title: {
          ar: "تمرين 2: تباين مفسر",
          en: "Exercise 2: explained variance",
        },
        prompt: {
          ar: "مكونات تفسر 0.5 و0.25 و0.25: كم يفسر أول مكونين؟",
          en: "Components explain 0.5, 0.25, 0.25: how much do first two explain?",
        },
        requirements: {
          ar: ["جمع النسبتين."],
          en: ["Sum the two shares."],
        },
        hint: {
          ar: "0.75.",
          en: "0.75.",
        },
        solution: {
          language: "python",
          code: "print(0.5 + 0.25)",
          explanation: {
            ar: "75% من التباين.",
            en: "75% of variance.",
          },
        },
      },
    ],
    takeawaysAr: [
      "غير موجه يكتشف بنية بلا تسميات.",
      "K-Means إسناد لأقرب مركز وتحديث متوسطات.",
      "قيّس قبل مسافات دائمًا.",
      "عدد عناقيد بقدرة فعل لا كوع فقط.",
      "PCA ضغط بفقد تباين محسوب.",
    ],
    takeawaysEn: [
      "Unsupervised discovers structure without labels.",
      "K-Means assigns to nearest centre and updates means.",
      "Always scale before distances.",
      "Cluster count by action capacity, not elbow only.",
      "PCA compresses with measured variance loss.",
    ],
    glossary: [
      {
        term: "Unsupervised learning",
        termAr: "تعلم غير موجه",
        definition: {
          ar: "اكتشاف بنية بلا إجابات معروفة.",
          en: "Discovering structure without known answers.",
        },
      },
      {
        term: "Cluster",
        termAr: "عنقود",
        definition: {
          ar: "مجموعة نقاط متقاربة متشابهة.",
          en: "Group of close, similar points.",
        },
      },
      {
        term: "Centroid",
        termAr: "مركز عنقود",
        definition: {
          ar: "متوسط نقاط العنقود.",
          en: "Mean of cluster points.",
        },
      },
      {
        term: "Scaling",
        termAr: "تقييس",
        definition: {
          ar: "توحيد مقاييس الميزات قبل مسافات.",
          en: "Unifying feature scales before distances.",
        },
      },
      {
        term: "PCA",
        termAr: "تحليل مكونات رئيسية",
        definition: {
          ar: "ضغط أبعاد بحفظ أكبر تباين.",
          en: "Compressing dimensions preserving maximum variance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — nearest-centre assignment\npoints = [(1, 1), (1, 2), (9, 9), (9, 8)]\ncenters = [(1, 1), (9, 9)]\nfor p in points:\n    dists = [(p[0]-c[0])**2 + (p[1]-c[1])**2 for c in centers]\n    print(p, dists.index(min(dists)))",
    quiz: [
      {
        questionAr: "تجميع عملاء بدخل بآلاف وعمر بعشرات بلا تقييس. الخلل؟",
        questionEn:
          "Clustering customers by income in thousands and age in tens, unscaled. Flaw?",
        optionsAr: [
          "العمر يطغى",
          "الدخل يطغى على المسافة بوحدته",
          "لا خلل",
          "عناقيد مثالية",
        ],
        optionsEn: [
          "Age dominates",
          "Income dominates distance by its unit",
          "No flaw",
          "Perfect clusters",
        ],
        answer: 1,
        explanationAr: "المسافة حساسة للمقياس.",
        explanationEn: "Distance is scale-sensitive.",
      },
      {
        questionAr: "اثنتا عشرة شريحة وفريق يدير ثلاث حملات فقط. قرار؟",
        questionEn:
          "Twelve segments, team runs only three campaigns. Decision?",
        optionsAr: [
          "مزيد من العناقيد",
          "حذف البيانات",
          "عناقيد أقل قابلة للفعل",
          "تسمية أجمل",
        ],
        optionsEn: [
          "More clusters",
          "Delete data",
          "Fewer actionable clusters",
          "Prettier names",
        ],
        answer: 2,
        explanationAr: "فائدة العمل تحسم K.",
        explanationEn: "Business usefulness decides K.",
      },
      {
        questionAr: "مكونا PCA يفسران 85% تباينًا. الفقد؟",
        questionEn: "Two PCA components explain 85% variance. Loss?",
        optionsAr: ["صفر", "85%", "لا يمكن معرفته", "15% من التباين"],
        optionsEn: ["Zero", "85%", "Unknowable", "15% of variance"],
        answer: 3,
        explanationAr: "الباقي فقد معلومة.",
        explanationEn: "The remainder is information loss.",
      },
      {
        questionAr: "تسميات احتيال تاريخية متوفرة لتنبؤ مستقبلي. الأسلوب؟",
        questionEn:
          "Historical fraud labels available for future prediction. Approach?",
        optionsAr: ["تصنيف موجه لا تجميع", "تجميع فقط", "لا نموذج", "PCA وحده"],
        optionsEn: [
          "Supervised classification, not clustering",
          "Clustering only",
          "No model",
          "PCA alone",
        ],
        answer: 0,
        explanationAr: "تسميات معروفة تعني إشرافًا.",
        explanationEn: "Known labels mean supervision.",
      },
    ],
  },
];
