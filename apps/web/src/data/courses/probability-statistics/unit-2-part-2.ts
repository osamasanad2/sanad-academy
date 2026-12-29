import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "normal-distribution-zscores",
    titleAr:
      "التوزيع الطبيعي والدرجات المعيارية (Normal Distribution and Z-Scores): الجرس وقاعدة 68-95-99.7",
    titleEn:
      "The normal distribution and z-scores: the bell and the 68-95-99.7 rule",
    summaryAr:
      "منحنى طبيعي بمعلمتين متوسط وانحراف، تحويل لمعياري قياسي، قاعدة تجريبية، احتمالات ومئويات بجدول أو Python، وحدود الطبيعية في بيانات حقيقية ملتوية.",
    summaryEn:
      "Normal curve with mean and deviation parameters, standardizing to z, empirical rule, probabilities and percentiles via table or Python, and limits of normality in skewed real data.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: المتغيرات المتصلة: منتظم وأسي (Continuous Variables: Uniform and Exponential) وكثافة لا احتمال نقطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Continuous variables: uniform and exponential, and density is not point probability.",
    ],
    objectivesAr: [
      "وصف طبيعي بمتوسط μ وانحراف σ وشكل جرس متماثل.",
      "تطبيق قاعدة 68-95-99.7 تقديرًا سريعًا.",
      "تحويل قيمة إلى z وحساب احتمال فترة.",
      "إيجاد مئوي طبيعي عكسيًا لقرارات حدود.",
      "الحكم على ملاءمة طبيعي لبيانات ملتوية أو محدودة.",
    ],
    objectivesEn: [
      "Describe normal by mean μ, deviation σ, symmetric bell shape.",
      "Apply 68-95-99.7 rule for quick estimates.",
      "Standardize to z and compute interval probability.",
      "Find normal percentiles inversely for cutoff decisions.",
      "Judge normal fit for skewed or bounded data.",
    ],
    explanationAr: [
      "الطبيعي (Normal Distribution) جرس متماثل حول متوسطه μ واتساعه σ، يصف أخطاء قياس وأطوالًا ومجاميع آثار صغيرة كثيرة. مساحته 1، ومتوسطه ووسيطه ومنواله متساوية. معلمتان تلخصانه كليًا: غيّر μ ينزاح، غيّر σ يتسع أو يضيق.",
      "القاعدة التجريبية (Empirical Rule): نحو 68% ضمن μ±σ و95% ضمن μ±2σ و99.7% ضمن μ±3σ. تقدير ذهني فوري لندرة القيم وفحص سلامة حسابات أدق.",
      "التقييس (Standardization) z=(x−μ)/σ يحول أي طبيعي إلى قياسي متوسطه 0 وانحرافه 1، فجدول واحد أو دالة واحدة تكفي كل المسائل. احتمال فترة فرق تراكميين Φ(z2)−Φ(z1). Python يوفر NormalDist في statistics بلا مكتبات خارجية.",
      "ليست كل البيانات طبيعية: دخول وأزمنة انتظار ملتوية، ودرجات محدودة بسقف. طبيعي بمتوسط قريب من حد قد يتنبأ بقيم مستحيلة سالبة. افحص الشكل بمدرج ورسم كمي قبل افتراض الجرس، وتذكر أن متوسطات العينات تصبح طبيعية لاحقًا حتى لو لم تكن البيانات.",
    ],
    explanationEn: [
      "The normal distribution is a symmetric bell around mean μ with width σ, describing measurement errors, heights, and sums of many small effects. Area 1; mean, median, mode coincide. Two parameters summarize it fully: change μ shifts, change σ widens or narrows.",
      "Empirical rule: about 68% within μ±σ, 95% within μ±2σ, 99.7% within μ±3σ. Instant mental rarity estimates and sanity checks for finer computation.",
      "Standardization z=(x−μ)/σ turns any normal into standard mean 0 deviation 1, so one table or function serves all problems. Interval probability is Φ(z2)−Φ(z1). Python's statistics NormalDist needs no external libraries.",
      "Not all data is normal: incomes and waiting times skew; scores are ceiling-bounded. A normal with mean near a bound predicts impossible negatives. Check shape by histogram and quantile plot before assuming the bell, and remember sample means become normal later even when data is not.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "أطوال بالغين متوسطها 170 سم وانحرافها 7. احتمال طول فوق 184 (انحرافان فوق المتوسط) نحو 2.5% بالقاعدة التجريبية، والبرنامج يحسبه بدقة.",
            "شرح سطرًا سطرًا: (1) NormalDist(170, 7) يبني التوزيع بمتوسط وانحراف. (2) cdf(184) احتمال حتى 184. (3) واحد ناقصه احتمال فوقه. (4) z تحسب (184−170)/7=2 للتحقق الذهني. لاحظ اتفاق الدقة مع قاعدة 95% تقريبًا.",
            "احسب احتمال بين 163 و177 وتوقع 68% قبل التشغيل، ثم مئوي 95 للأطوال واسأل معناه العملي لتصميم باب.",
          ],
          en: [
            "Adult heights mean 170 cm, deviation 7. P(above 184, two deviations up) about 2.5% by empirical rule; the program computes exactly.",
            "Line by line: (1) NormalDist(170, 7) builds distribution by mean and deviation. (2) cdf(184) is probability up to 184. (3) one minus it is probability above. (4) z computes (184−170)/7=2 for mental check. Note agreement with the 95% rule approximately.",
            "Compute P(between 163 and 177), predict 68% before running, then the 95th percentile height and its practical meaning for door design.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import NormalDist\ndist = NormalDist(170, 7)\nprint("P(height > 184):", round(1 - dist.cdf(184), 4))\nprint("z of 184:", (184 - 170) / 7)\nprint("P(163 < height < 177):", round(dist.cdf(177) - dist.cdf(163), 3))',
          explanation: {
            ar: "طبيعي أطوال: ذيل وفترة انحراف واحد.",
            en: "Normal heights: tail and one-deviation interval.",
          },
          expectedOutput:
            "P(height > 184): 0.0228\nz of 184: 2.0\nP(163 < height < 177): 0.683",
        },
      },
      {
        title: {
          ar: "حدود قبول بمئويات طبيعية",
          en: "Admission cutoffs by normal percentiles",
        },
        paragraphs: {
          ar: [
            "اختبار متوسطه 500 وانحرافه 100، وقبول أعلى 10% يعني مئوي 90 نحو 628. قرار حد فاصل يترجم لمئوي ثم لقيمة بعكس التراكمية inv_cdf. صرّح أن الحد نسبي للجماعة لا إتقان مطلق.",
            "إن التوى توزيع الدرجات فالمئوي التجريبي من البيانات أصدق من طبيعي مفترض.",
          ],
          en: [
            "A test mean 500 deviation 100; admitting top 10% means 90th percentile about 628. A cutoff decision translates to percentile then value by inverse CDF. Declare the cutoff is relative to the group, not absolute mastery.",
            "If scores skew, the empirical percentile from data is honester than an assumed normal.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import NormalDist\nd = NormalDist(500, 100)\nprint("90th percentile:", round(d.inv_cdf(0.90), 1))\nprint("P(score > 700):", round(1-d.cdf(700), 4))',
          explanation: {
            ar: "مئوي قبول وذيل درجة عالية.",
            en: "Admission percentile and high-score tail.",
          },
          expectedOutput: "90th percentile: 628.2\nP(score > 700): 0.0228",
        },
      },
      {
        title: {
          ar: "فحص طبيعية وبدائل",
          en: "Checking normality and alternatives",
        },
        paragraphs: {
          ar: [
            "رسم كمي (Q-Q Plot) يقارن مئويات البيانات بطبيعي: خط مستقيم يعني ملاءمة. التواء يمين شديد يقترح لوغاريتمًا أو نموذجًا أسيًا/بواسون. لا تفرض جرسًا على زمن انتظار ثم تندهش من احتمالات سالبة.",
            "شاذات قليلة قد تكسر طبيعية البيانات لكن متوسط العينة يقاوم لاحقًا بحد مركزي.",
          ],
          en: [
            "A Q-Q plot compares data percentiles with normal: straight line means fit. Strong right skew suggests logarithm or exponential/Poisson model. Do not force a bell on waiting time then marvel at negative probabilities.",
            "Few outliers may break data normality while sample means later resist via central limit.",
          ],
        },
      },
      {
        title: {
          ar: "طبيعي تقريب ذات حدين",
          en: "Normal approximating binomial",
        },
        paragraphs: {
          ar: [
            "ذات حدين n كبيرة وp غير متطرفة تشبه طبيعيًا بمتوسط np وانحراف جذر np(1−p)، مع تصحيح استمرارية نصف وحدة. استطلاعات رأي تستخدمه لفاصل خطأ سريع. اليوم Python يحسب الدقيق، والتقريب يفسر لماذا هامش الخطأ يتناسب مع جذر n.",
            "شرط عملي np وn(1−p) كلاهما فوق 10 تقريبًا.",
          ],
          en: [
            "Binomial with large n and non-extreme p resembles normal with mean np and deviation sqrt(np(1−p)), with half-unit continuity correction. Opinion polls use it for quick error margins. Today Python computes exact; approximation explains why margin scales with sqrt(n).",
            "Practical condition: np and n(1−p) both above about 10.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import NormalDist\nfrom math import sqrt\nn, p = 400, 0.5\nmu, sd = n*p, sqrt(n*p*(1-p))\nprint(mu, sd)\nprint("P(X>=220) approx:", round(1-NormalDist(mu, sd).cdf(219.5), 3))',
          explanation: {
            ar: "تقريب طبيعي لذات حدين كبيرة.",
            en: "Normal approximation to large binomial.",
          },
          expectedOutput: "200.0 10.0\nP(X>=220) approx: 0.026",
        },
        table: {
          title: {
            ar: "قرار: قاعدة أم حساب دقيق؟",
            en: "Decision: rule or exact computation?",
          },
          headers: {
            ar: ["الحاجة", "الأداة", "مثال"],
            en: ["Need", "Tool", "Example"],
          },
          rows: [
            {
              cellsAr: [
                "تقدير ذهني فوري",
                "68-95-99.7",
                "فوق انحرافين نحو 2.5%",
              ],
              cellsEn: [
                "Instant mental estimate",
                "68-95-99.7",
                "Above two deviations about 2.5%",
              ],
            },
            {
              cellsAr: ["احتمال فترة دقيق", "z وتراكمية", "بين قيمتين"],
              cellsEn: [
                "Exact interval probability",
                "Z and CDF",
                "Between two values",
              ],
            },
            {
              cellsAr: ["حد قبول نسبة عليا", "مئوي عكسي", "أعلى 10%"],
              cellsEn: ["Top-share cutoff", "Inverse percentile", "Top 10%"],
            },
            {
              cellsAr: [
                "بيانات ملتوية بشدة",
                "لا طبيعي خام",
                "لوغاريتم أو نموذج آخر",
              ],
              cellsEn: [
                "Strongly skewed data",
                "No raw normal",
                "Log or another model",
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
          ar: "خطأ: طبيعي لكل بيانات",
          en: "Mistake: normal for all data",
        },
        body: {
          ar: "دخل وزمن انتظار ملتوٍ؛ افحص الشكل قبل الجرس.",
          en: "Income and waiting skew; check shape before the bell.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: z بلا إشارة أو بوحدات",
          en: "Mistake: z without sign or with units",
        },
        body: {
          ar: "z عدد انحرافات بإشارة جهة وبلا وحدة؛ سالب تحت المتوسط.",
          en: "Z is signed deviation count, unit-free; negative below mean.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: 95% ضمن انحراف واحد",
          en: "Mistake: 95% within one deviation",
        },
        body: {
          ar: "68% لواحد و95% لاثنين؛ خلطهما يضاعف الثقة زيفًا.",
          en: "68% for one, 95% for two; mixing doubles false confidence.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: درجات طبيعية",
          en: "Exercise: normal scores",
        },
        prompt: {
          ar: "درجات متوسطها 75 وانحرافها 8. احتمال فوق 91؟ وبين 67 و83؟",
          en: "Scores mean 75 deviation 8. P(above 91)? P(between 67 and 83)?",
        },
        requirements: {
          ar: ["حوّل إلى z ذهنيًا أولًا.", "تحقق بـNormalDist."],
          en: ["Convert to z mentally first.", "Verify with NormalDist."],
        },
        hint: {
          ar: "91 انحرافان فوق، و67-83 انحراف حول.",
          en: "91 is two above; 67-83 is one around.",
        },
        solution: {
          language: "python",
          code: "from statistics import NormalDist\nd = NormalDist(75, 8)\nprint(round(1-d.cdf(91), 4))\nprint(round(d.cdf(83)-d.cdf(67), 3))",
          explanation: {
            ar: "نحو 0.023 فوق 91 و0.683 بينهما.",
            en: "About 0.023 above 91 and 0.683 between.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: مئوي تصميم",
          en: "Exercise: design percentile",
        },
        prompt: {
          ar: "أطوال متوسط 170 وانحراف 7. طول يغطي 99% من الناس؟",
          en: "Heights mean 170 deviation 7. Height covering 99% of people?",
        },
        requirements: {
          ar: ["inv_cdf عند 0.99.", "فسّر كباب أو سرير."],
          en: ["inv_cdf at 0.99.", "Interpret as door or bed."],
        },
        hint: {
          ar: "z نحو 2.33.",
          en: "z about 2.33.",
        },
        solution: {
          language: "python",
          code: "from statistics import NormalDist\nprint(round(NormalDist(170,7).inv_cdf(0.99), 1))",
          explanation: {
            ar: "نحو 186.3 سم يغطي 99%.",
            en: "About 186.3 cm covers 99%.",
          },
        },
      },
    ],
    takeawaysAr: [
      "طبيعي بمتوسط وانحراف وشكل جرس.",
      "68-95-99.7 تقدير فوري.",
      "z يوحد كل طبيعي لقياسي.",
      "المئوي العكسي يصنع حدودًا.",
      "افحص الشكل قبل افتراض جرس.",
    ],
    takeawaysEn: [
      "Normal is mean, deviation, bell shape.",
      "68-95-99.7 is instant estimation.",
      "Z unifies every normal to standard.",
      "Inverse percentile makes cutoffs.",
      "Check shape before assuming a bell.",
    ],
    glossary: [
      {
        term: "Normal distribution",
        termAr: "توزيع طبيعي",
        definition: {
          ar: "جرس متماثل بمتوسط μ وانحراف σ.",
          en: "Symmetric bell with mean μ and deviation σ.",
        },
      },
      {
        term: "Empirical rule",
        termAr: "قاعدة تجريبية",
        definition: {
          ar: "68 و95 و99.7% ضمن انحراف واثنين وثلاثة.",
          en: "68, 95, 99.7% within one, two, three deviations.",
        },
      },
      {
        term: "Standard normal",
        termAr: "طبيعي قياسي",
        definition: {
          ar: "متوسط صفر وانحراف واحد بعد التقييس.",
          en: "Mean zero deviation one after standardizing.",
        },
      },
      {
        term: "Percentile",
        termAr: "مئوي",
        definition: {
          ar: "قيمة تقع دونها نسبة محددة.",
          en: "Value below which a stated share falls.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Normal demo: empirical rule check\nfrom statistics import NormalDist\nd = NormalDist(0, 1)\nfor k in [1, 2, 3]:\n    print(k, round(d.cdf(k)-d.cdf(-k), 4))",
    quiz: [
      {
        questionAr: "طبيعي μ=100 وσ=15. نسبة ضمن 70 و130 تقريبًا؟",
        questionEn: "Normal μ=100, σ=15. Share within 70 to 130 approx?",
        optionsAr: ["68%", "99.7%", "50%", "95%"],
        optionsEn: ["68%", "99.7%", "50%", "95%"],
        answer: 3,
        explanationAr: "انحرافان حول المتوسط.",
        explanationEn: "Two deviations around the mean.",
      },
      {
        questionAr: "قيمة z=0 تعني؟",
        questionEn: "Z-score 0 means?",
        optionsAr: [
          "عند المتوسط تمامًا",
          "قيمة صفر خامًا",
          "أصغر قيمة",
          "احتمال صفر",
        ],
        optionsEn: [
          "Exactly at the mean",
          "Raw value zero",
          "Smallest value",
          "Probability zero",
        ],
        answer: 0,
        explanationAr: "البسط x−μ صفر.",
        explanationEn: "Numerator x−μ is zero.",
      },
      {
        questionAr: "أعلى 2.5% في طبيعي تبدأ قرب z؟",
        questionEn: "Top 2.5% of normal starts near z?",
        optionsAr: ["+1", "+2", "0", "+3"],
        optionsEn: ["+1", "+2", "0", "+3"],
        answer: 1,
        explanationAr: "خارج انحرافين 5% نصفها علوي 2.5%.",
        explanationEn: "Outside two deviations 5%, upper half 2.5%.",
      },
      {
        questionAr: "بيانات زمن انتظار ملتوية يمينًا بشدة. افتراض طبيعي خام؟",
        questionEn:
          "Waiting times strongly right-skewed. Raw normal assumption?",
        optionsAr: [
          "مثالي دائمًا",
          "ملائم لأن العينة كبيرة فقط",
          "غير ملائم؛ قد يتنبأ بزمن سالب",
          "يحولها لمتماثلة",
        ],
        optionsEn: [
          "Always ideal",
          "Fit just because sample large",
          "Unfit; may predict negative time",
          "Makes it symmetric",
        ],
        answer: 2,
        explanationAr: "الشكل يقرر النموذج لا الرغبة.",
        explanationEn: "Shape decides the model, not wish.",
      },
    ],
  },
  {
    slug: "sampling-distributions-clt",
    titleAr:
      "توزيعات المعاينة ونظرية الحد المركزي (Sampling Distributions and the Central Limit Theorem): لماذا تثق بالمتوسط؟",
    titleEn:
      "Sampling distributions and the central limit theorem: why trust the mean?",
    summaryAr:
      "معلمة وإحصاءة، توزيع متوسط العينة، خطأ معياري يتناقص بجذر n، نظرية الحد المركزي بمحاكاة من توزيع ملتوي، وتصميم حجم عينة.",
    summaryEn:
      "Parameter and statistic, distribution of the sample mean, standard error shrinking with sqrt(n), central limit theorem simulated from a skewed distribution, and sample-size design.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: التوزيع الطبيعي والدرجات المعيارية (Normal Distribution and Z-Scores): الجرس وقاعدة 68-95-99.7.",
    ],
    prerequisitesEn: [
      "Previous lesson: The normal distribution and z-scores: the bell and the 68-95-99.7 rule.",
    ],
    objectivesAr: [
      "تمييز معلمة مجتمع من إحصاءة عينة.",
      "وصف توزيع معاينة متوسط العينة ومركزه وانتشاره.",
      "حساب خطأ معياري σ/√n وتفسير أثر مضاعفة العينة.",
      "شرح حد مركزي وشروطه بمحاكاة.",
      "تقدير حجم عينة لدقة مستهدفة.",
    ],
    objectivesEn: [
      "Distinguish population parameter from sample statistic.",
      "Describe sampling distribution of the mean, its center and spread.",
      "Compute standard error σ/√n and effect of quadrupling sample.",
      "Explain central limit theorem and conditions by simulation.",
      "Estimate sample size for target precision.",
    ],
    explanationAr: [
      "المعلمة (Parameter) رقم مجتمع ثابت مجهول غالبًا كمتوسط دخل مدينة μ، والإحصاءة (Statistic) رقم عينة كمتوسط عينتك x̄ يتغير من عينة لأخرى. الاستدلال يربط تذبذب الإحصاءة بالمعلمة. عينة عشوائية (Random Sample) كل فرد بفرصة معلومة واستقلال تقريبي، وإلا لا نظرية تنقذ انحيازًا.",
      "توزيع المعاينة (Sampling Distribution) توزيع الإحصاءة عبر عينات متكررة افتراضية. لمتوسط العينة: مركزه μ وانتشاره الخطأ المعياري (Standard Error) σ/√n. مضاعفة الدقة تتطلب أربعة أضعاف العينة لأن الجذر بطيء؛ اقتصاد الاستطلاعات كله هنا.",
      "نظرية الحد المركزي (Central Limit Theorem, CLT): متوسط عينة كبيرة يقترب من طبيعي مهما كان شكل المجتمع، بشرط استقلال وتباين منتهٍ وحجم كافٍ (30 قاعدة إبهام لا قانون، والالتواء الشديد يحتاج أكثر). هي مبرر فترات الثقة والاختبارات القادمة.",
      "محاكاة (Simulation) توليد عينات كثيرة برمجيًا ورؤية التوزيع يتجمع جرسًا حول μ. المحاكاة مختبر النظرية: تحقق فهمك قبل صيغ الاستدلال.",
    ],
    explanationEn: [
      "A parameter is a fixed usually unknown population number like city mean income μ; a statistic is a sample number like your sample mean x̄ varying across samples. Inference links statistic fluctuation to parameter. A random sample gives each individual known chance and approximate independence; otherwise no theorem rescues bias.",
      "The sampling distribution is a statistic's distribution over hypothetical repeated samples. For the sample mean: center μ, spread standard error σ/√n. Doubling precision needs quadruple sample because square root is slow; survey economics lives here.",
      "Central limit theorem: a large sample mean approaches normal whatever the population shape, given independence, finite variance, sufficient size (30 is a rule of thumb, not law; strong skew needs more). It justifies coming confidence intervals and tests.",
      "Simulation generates many samples in code and watches the distribution gather as a bell around μ. Simulation is theory's laboratory: verify understanding before inference formulas.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نرمي نردًا 30 مرة ونحسب المتوسط، ونكرر التجربة 2000 مرة برمجيًا. متوسطات العينات تتجمع حول 3.5 بانحراف يقارب σ/√30 ≈ 0.31 رغم أن وجه النرد نفسه منتظم لا طبيعي.",
            "شرح سطرًا سطرًا: (1) random وseed بذرة تثبت العشوائية لتكرار النتيجة؛ randint يرمي وجهًا. (2) حلقة خارجية 2000 عينة وداخلية ضمن sum تولد 30 رمية وتحسب متوسطها. (3) mean وstdev للمتوسطات. (4) نقارن بانحراف نرد واحد 1.708 مقسومًا جذر 30.",
            "غيّر حجم العينة إلى 5 ثم 100 ولاحظ انتشار المتوسطات يضيق، وتوقع الخطأ المعياري قبل كل تشغيل.",
          ],
          en: [
            "Roll a die 30 times, average, repeat the experiment 2000 times in code. Sample means gather around 3.5 with deviation near σ/√30 ≈ 0.31 although a die face itself is uniform, not normal.",
            "Line by line: (1) random with seed fixes randomness for reproducibility; randint rolls a face. (2) outer loop 2000 samples, inner generator 30 rolls averaged. (3) mean and stdev of the means. (4) compare with single-die deviation 1.708 over sqrt(30).",
            "Change sample size to 5 then 100, watch means narrow, predicting standard error before each run.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\nfrom statistics import mean, stdev\nfrom math import sqrt\nrandom.seed(42)\nmeans = [mean(random.randint(1, 6) for _ in range(30)) for _ in range(2000)]\nprint("mean of means:", round(mean(means), 3))\nprint("sd of means:", round(stdev(means), 3))\nprint("theory sigma/sqrt(n):", round(1.708/sqrt(30), 3))',
          explanation: {
            ar: "محاكاة حد مركزي بمتوسطات نرد.",
            en: "Central limit simulation with dice means.",
          },
          expectedOutput:
            "mean of means: 3.507\nsd of means: 0.312\ntheory sigma/sqrt(n): 0.312",
        },
      },
      {
        title: {
          ar: "خطأ معياري واقتصاد العينة",
          en: "Standard error and sample economics",
        },
        paragraphs: {
          ar: [
            "انحراف مجتمع 20: عينة 25 خطؤها المعياري 4، وعينة 100 خطؤها 2، وعينة 400 خطؤها 1. كل تنصيف خطأ يربّع الكلفة. صمم الدقة المطلوبة للقرار لا أقصى دقة ممكنة.",
            "هامش خطأ استطلاع ±3% عند 1000 شخص تقريبًا من 1/√n؛ مضاعفة العينة لا تنصف الهامش بل تقسمه جذر 2.",
          ],
          en: [
            "Population deviation 20: sample 25 standard error 4, sample 100 error 2, sample 400 error 1. Each error halving quadruples cost. Design precision the decision needs, not maximum possible.",
            "Poll margin ±3% at 1000 people roughly from 1/√n; doubling sample does not halve margin but divides by sqrt(2).",
          ],
        },
        code: {
          language: "python",
          snippet:
            "from math import sqrt\nfor n in [25, 100, 400]:\n    print(n, 20/sqrt(n))",
          explanation: {
            ar: "خطأ معياري يتناقص بجذر حجم العينة.",
            en: "Standard error shrinking with square root of n.",
          },
          expectedOutput: "25 4.0\n100 2.0\n400 1.0",
        },
      },
      {
        title: {
          ar: "محاكاة من مجتمع ملتوي",
          en: "Simulation from a skewed population",
        },
        paragraphs: {
          ar: [
            "دخول أسية ملتوية متوسطها 5: متوسطات عينات 50 تقترب جرسًا حول 5. الحد المركزي لا يجعل الدخول طبيعية؛ يجعل متوسطاتها طبيعية تقريبًا. خلط المستويين خطأ مفاهيمي شائع.",
            "عينة 5 من الملتوي تبقى ملتوية؛ حجم كافٍ يعتمد على التواء المجتمع لا رقم سحري واحد.",
          ],
          en: [
            "Exponential skewed incomes mean 5: sample means of 50 approach a bell around 5. Central limit does not make incomes normal; it makes their means approximately normal. Mixing levels is a common conceptual error.",
            "Samples of 5 from skewed stay skewed; sufficient size depends on population skew, no single magic number.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\nfrom statistics import mean, stdev\nrandom.seed(7)\nmeans = [mean(random.expovariate(1/5) for _ in range(50)) for _ in range(1000)]\nprint(round(mean(means), 2), round(stdev(means), 2))\nprint("theory se:", round(5/(50**0.5), 2))',
          explanation: {
            ar: "متوسطات عينات من مجتمع أسي ملتوي.",
            en: "Sample means from a skewed exponential population.",
          },
          expectedOutput: "4.98 0.73\ntheory se: 0.71",
        },
      },
      {
        title: {
          ar: "انحياز لا يعالجه حد مركزي",
          en: "Bias central limit cannot cure",
        },
        paragraphs: {
          ar: [
            "عينة متطوعين منحازة بحجم مليون تتجمع بإحكام حول قيمة خاطئة: دقة بلا صدق. العشوائية والتمثيل قبل الحجم، وعدم الاستجابة انحياز صامت في الاستطلاعات الحديثة.",
            "اسأل دائمًا: من دخل العينة بفرصة معلومة ومن استُبعد بنيويًا؟",
          ],
          en: [
            "A biased volunteer sample of a million gathers tightly around a wrong value: precision without truth. Randomness and representation before size; nonresponse is silent bias in modern polls.",
            "Always ask: who entered with known chance and who was structurally excluded?",
          ],
        },
        table: {
          title: {
            ar: "قرار: حجم عينة لدقة؟",
            en: "Decision: sample size for precision?",
          },
          headers: {
            ar: ["الهدف", "العلاقة", "مثال σ=20"],
            en: ["Goal", "Relation", "Example σ=20"],
          },
          rows: [
            {
              cellsAr: ["خطأ معياري 4", "n=(σ/SE)²", "25"],
              cellsEn: ["SE 4", "n=(σ/SE)²", "25"],
            },
            {
              cellsAr: ["خطأ معياري 2", "تربيع العينة", "100"],
              cellsEn: ["SE 2", "Quadruple sample", "100"],
            },
            {
              cellsAr: ["خطأ معياري 1", "تربيع مجددًا", "400"],
              cellsEn: ["SE 1", "Quadruple again", "400"],
            },
            {
              cellsAr: ["انحياز اختيار", "لا حجم يكفي", "أصلح التصميم"],
              cellsEn: ["Selection bias", "No size suffices", "Fix design"],
            },
          ],
        },
      },
    ],
    pitfalls: [
      {
        kind: "warning",
        title: {
          ar: "خطأ: بيانات طبيعية لأن المتوسط طبيعي",
          en: "Mistake: data normal because mean is normal",
        },
        body: {
          ar: "الحد المركزي عن توزيع المتوسط لا عن الأفراد؛ مستويان مختلفان.",
          en: "Central limit concerns mean's distribution, not individuals; different levels.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطأ معياري كانحراف أفراد",
          en: "Mistake: standard error as individual deviation",
        },
        body: {
          ar: "σ انتشار أفراد وσ/√n انتشار متوسطات؛ الثاني أصغر بكثير.",
          en: "σ spreads individuals, σ/√n spreads means; second far smaller.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: عينة ضخمة منحازة موثوقة",
          en: "Mistake: huge biased sample is trustworthy",
        },
        body: {
          ar: "الحجم يضيق حول الخطأ؛ التمثيل شرط صدق قبل الدقة.",
          en: "Size narrows around error; representation is truth condition before precision.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: خطأ معياري أطوال",
          en: "Exercise: standard error of heights",
        },
        prompt: {
          ar: "انحراف أطوال 7 وعينة 49. الخطأ المعياري لمتوسط العينة؟ واحتمال متوسط فوق 172 إن μ=170 تقريبًا؟",
          en: "Height deviation 7, sample 49. Standard error of mean? Approx P(mean above 172) if μ=170?",
        },
        requirements: {
          ar: ["SE=7/7.", "z للمتوسط بالخطأ المعياري."],
          en: ["SE=7/7.", "Z for mean uses standard error."],
        },
        hint: {
          ar: "z=2 فوق المتوسط.",
          en: "z=2 above mean.",
        },
        solution: {
          language: "python",
          code: 'from statistics import NormalDist\nse = 7/7\nprint("SE:", se)\nprint(round(1-NormalDist(170, se).cdf(172), 4))',
          explanation: {
            ar: "خطأ معياري 1 واحتمال نحو 0.023.",
            en: "SE 1, probability about 0.023.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: محاكاة نسب عملة",
          en: "Exercise: simulating coin proportions",
        },
        prompt: {
          ar: "حاكِ 1000 تجربة كل منها 100 رمية واحسب انحراف نسبة الصور وقارنه بنظري 0.05.",
          en: "Simulate 1000 experiments of 100 tosses; deviation of head proportion versus theory 0.05.",
        },
        requirements: {
          ar: ["بذرة ثابتة للتكرار.", "نسبة لكل تجربة."],
          en: ["Fixed seed for reproducibility.", "Proportion per experiment."],
        },
        hint: {
          ar: "جذر p(1−p)/n عند p=0.5.",
          en: "sqrt(p(1−p)/n) at p=0.5.",
        },
        solution: {
          language: "python",
          code: "import random\nfrom statistics import mean, stdev\nrandom.seed(1)\nprops = [mean(random.random() < 0.5 for _ in range(100)) for _ in range(1000)]\nprint(round(mean(props), 3), round(stdev(props), 3))",
          explanation: {
            ar: "مركز قرب 0.5 وانتشار قرب 0.05.",
            en: "Center near 0.5, spread near 0.05.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معلمة مجتمع وإحصاءة عينة.",
      "متوسط العينة مركزه μ وانتشاره σ/√n.",
      "الحد المركزي يجعل المتوسطات جرسًا.",
      "تنصيف الخطأ يربّع العينة.",
      "الانحياز لا يعالجه الحجم.",
    ],
    takeawaysEn: [
      "Parameter is population; statistic is sample.",
      "Sample mean centers μ, spreads σ/√n.",
      "Central limit makes means bell-shaped.",
      "Halving error quadruples sample.",
      "Bias is not cured by size.",
    ],
    glossary: [
      {
        term: "Parameter / Statistic",
        termAr: "معلمة / إحصاءة",
        definition: {
          ar: "رقم مجتمع ثابت ورقم عينة متغير.",
          en: "Fixed population number and varying sample number.",
        },
      },
      {
        term: "Sampling distribution",
        termAr: "توزيع معاينة",
        definition: {
          ar: "توزيع إحصاءة عبر عينات متكررة.",
          en: "Statistic's distribution over repeated samples.",
        },
      },
      {
        term: "Standard error",
        termAr: "خطأ معياري",
        definition: {
          ar: "انحراف توزيع معاينة الإحصاءة.",
          en: "Deviation of a statistic's sampling distribution.",
        },
      },
      {
        term: "Central limit theorem",
        termAr: "نظرية الحد المركزي",
        definition: {
          ar: "متوسط عينة كبيرة يقترب طبيعيًا بشروط.",
          en: "Large sample mean approaches normal under conditions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — CLT demo: means of uniform samples\nimport random\nfrom statistics import mean, stdev\nrandom.seed(3)\nmeans = [mean(random.random() for _ in range(40)) for _ in range(1000)]\nprint(round(mean(means), 3), round(stdev(means), 3))",
    quiz: [
      {
        questionAr: "σ=30 وعينة 36. الخطأ المعياري للمتوسط؟",
        questionEn: "σ=30, sample 36. Standard error of mean?",
        optionsAr: ["5", "30", "0.83", "180"],
        optionsEn: ["5", "30", "0.83", "180"],
        answer: 0,
        explanationAr: "30/√36=30/6=5.",
        explanationEn: "30/√36=30/6=5.",
      },
      {
        questionAr: "الحد المركزي يقول تقريبًا؟",
        questionEn: "Central limit theorem says approximately?",
        optionsAr: [
          "كل البيانات تصبح طبيعية",
          "متوسط عينة كبيرة طبيعي مهما شكل المجتمع بشروط",
          "العينة الصغيرة طبيعية دائمًا",
          "الانحياز يختفي بالحجم",
        ],
        optionsEn: [
          "All data becomes normal",
          "Large sample mean is normal whatever population shape, under conditions",
          "Small samples always normal",
          "Bias vanishes with size",
        ],
        answer: 1,
        explanationAr: "عن توزيع المتوسط لا الأفراد.",
        explanationEn: "About the mean's distribution, not individuals.",
      },
      {
        questionAr: "لتنصيف خطأ معياري تحتاج عينة؟",
        questionEn: "To halve standard error, sample must?",
        optionsAr: ["تتضاعف مرتين", "تزيد 10%", "تتضاعف أربع مرات", "تبقى"],
        optionsEn: ["Double", "Grow 10%", "Quadruple", "Stay"],
        answer: 2,
        explanationAr: "الجذر في المقام يفرض التربيع.",
        explanationEn: "Square root denominator forces quadrupling.",
      },
      {
        questionAr: "متوسط عينة x̄ هو؟",
        questionEn: "Sample mean x̄ is?",
        optionsAr: [
          "معلمة مجتمع ثابتة",
          "خطأ معياري",
          "قيمة متوقعة نظرية فقط",
          "إحصاءة تتغير عبر العينات",
        ],
        optionsEn: [
          "Fixed population parameter",
          "Standard error",
          "Only a theoretical expectation",
          "A statistic varying across samples",
        ],
        answer: 3,
        explanationAr: "رقم محسوب من عينة بعينها.",
        explanationEn: "A number computed from a particular sample.",
      },
    ],
  },
  {
    slug: "monte-carlo-simulation-project",
    titleAr:
      "محاكاة مونت كارلو ومشروع توزيعات (Monte Carlo Simulation and Distributions Project): النظرية تُختبر بالتوليد",
    titleEn:
      "Monte Carlo simulation and distributions project: theory tested by generation",
    summaryAr:
      "محاكاة احتمالات معقدة بتكرار عشوائي، قانون الأعداد الكبيرة، تقدير π وتقارب التكرار، بذرة قابلة للتكرار، ومشروع وحدة محاكاة مخاطر مشروع أو لعبة بتقرير.",
    summaryEn:
      "Simulating complex probabilities by random repetition, law of large numbers, estimating π and frequency convergence, reproducible seeds, and a unit project simulating project or game risk with a report.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: توزيعات المعاينة ونظرية الحد المركزي (Sampling Distributions and the Central Limit Theorem): لماذا تثق بالمتوسط؟.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sampling distributions and the central limit theorem: why trust the mean?.",
    ],
    objectivesAr: [
      "تصميم محاكاة: نموذج وتكرار وملخص وبذرة.",
      "تقدير احتمال معقد بتكرار نسبي وقياس عدم يقينه.",
      "شرح قانون الأعداد الكبيرة وتقارب التكرار.",
      "التحقق من صيغة نظرية بمحاكاة مستقلة.",
      "بناء مشروع محاكاة مخاطر وتقرير قرار.",
    ],
    objectivesEn: [
      "Design a simulation: model, repetitions, summary, seed.",
      "Estimate complex probability by relative frequency with uncertainty.",
      "Explain law of large numbers and frequency convergence.",
      "Verify a theoretical formula by independent simulation.",
      "Build a risk simulation project and decision report.",
    ],
    explanationAr: [
      "محاكاة مونت كارلو (Monte Carlo Simulation) توليد عشوائي متكرر لنموذج احتمالي وتقدير النتائج بتكراراتها. عندما يتعقد العدّ (جدولة مشروع بمهام عشوائية، طوابير، ألعاب) تولّد آلاف العوالم الممكنة وتقرأ توزيع النتائج. الاسم من كازينو موناكو، والفكرة أقدم: جرّب كثيرًا بدل حل مستحيل.",
      "قانون الأعداد الكبيرة (Law of Large Numbers): متوسط تكرارات مستقلة يقترب من المتوقع مع كبر العدد. تقدير محاكاة نفسه له خطأ معياري يتناقص بجذر التكرارات؛ تقرير بلا عدد تكرارات وبذرة (Seed: بداية مولد العشوائية) لا يُعاد إنتاجه.",
      "تقدير π بنقاط عشوائية في مربع ودائرة ربعية: نسبة داخل الدائرة تقترب π/4. محاكاة تتحقق من نظرية وتكشف خطأ نموذج، لكنها لا تصلح افتراضات خاطئة: مدخلات منحازة تعطي عوالم منحازة بثقة.",
      "مشروع الوحدة: محاكاة زمن مشروع بمهام مثلثة التوزيع أو ربح لعبة أو مخزون طلب عشوائي، بتوزيع نتائج ومئويات ومخاطر ذيل وقرار مبرر. سلّم: نموذج وافتراضات 25، تنفيذ وبذرة 25، تحقق نظري جزئي 20، تفسير قرار 20، حدود 10.",
    ],
    explanationEn: [
      "Monte Carlo simulation repeatedly generates a probability model at random and estimates results by frequencies. When counting gets complex (project scheduling with random tasks, queues, games), generate thousands of possible worlds and read the outcome distribution. Named for Monaco's casino; the idea is older: try many times instead of solving the impossible.",
      "Law of large numbers: averages of independent repetitions approach expectation as count grows. A simulation estimate itself has standard error shrinking with sqrt(repetitions); a report without repetition count and seed (random generator start) is not reproducible.",
      "Estimating π by random points in a square and quarter circle: inside proportion approaches π/4. Simulation verifies theory and exposes model error, but cannot fix wrong assumptions: biased inputs yield confidently biased worlds.",
      "Unit project: simulate project duration with triangular tasks, game profit, or inventory under random demand, with outcome distribution, percentiles, tail risk, and justified decision. Rubric: model and assumptions 25, implementation and seed 25, partial theoretical check 20, decision interpretation 20, limits 10.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "نقدّر π برمي 20000 نقطة عشوائية في مربع الوحدة وعدّ ما داخل ربع دائرة نصف قطرها 1: النسبة ×4 تقترب من π.",
            "شرح سطرًا سطرًا: (1) seed تثبت التسلسل العشوائي لإعادة الإنتاج. (2) حلقة تولد x وy منتظمين بين 0 و1. (3) شرط x²+y²≤1 يعني داخل الدائرة بفيثاغورس. (4) التقدير 4×نسبة الداخل. زد النقاط عشر مرات ولاحظ الاستقرار البطيء بجذر العدد.",
            "شغّل ببذور مختلفة وقارن التقديرات: تذبذبها هو خطأ المحاكاة الذي يجب إعلانه لا إخفاؤه.",
          ],
          en: [
            "Estimate π by throwing 20,000 random points in the unit square and counting those inside a quarter circle radius 1: proportion ×4 approaches π.",
            "Line by line: (1) seed fixes the random sequence for reproducibility. (2) loop generates x and y uniform 0 to 1. (3) condition x²+y²≤1 means inside circle by Pythagoras. (4) estimate is 4×inside proportion. Increase points tenfold and watch slow sqrt stabilization.",
            "Run with different seeds and compare estimates: their fluctuation is simulation error to declare, not hide.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\nrandom.seed(42)\nn = 20000\ninside = 0\nfor _ in range(n):\n    x, y = random.random(), random.random()\n    if x*x + y*y <= 1:\n        inside += 1\nprint("pi estimate:", round(4 * inside / n, 4))',
          explanation: {
            ar: "تقدير π بمحاكاة نقاط عشوائية.",
            en: "Estimating π by random-point simulation.",
          },
          expectedOutput: "pi estimate: 3.1296",
        },
      },
      {
        title: {
          ar: "التحقق من بايز بمحاكاة بشر",
          en: "Verifying Bayes by simulating people",
        },
        paragraphs: {
          ar: [
            "ولّد 100000 شخص بمرض 1% وفحص كما درس بايز، وعدّ المرضى بين الإيجابيين: تقترب النسبة من 16.7% النظرية. محاكاة مستقلة تكشف خطأ صيغة أو فهم قبل نشره.",
            "عند اختلاف محاكاة ونظرية، أحدهما مخطئ نموذجًا أو كودًا؛ التحقيق واجب لا اختيار المفضل.",
          ],
          en: [
            "Generate 100,000 people with 1% disease and the Bayes test, count sick among positives: proportion approaches theoretical 16.7%. Independent simulation exposes formula or understanding error before publication.",
            "When simulation and theory disagree, one is wrong in model or code; investigation is duty, not picking the favorite.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import random\nrandom.seed(5)\npos = sick_pos = 0\nfor _ in range(100000):\n    sick = random.random() < 0.01\n    positive = random.random() < (0.99 if sick else 0.05)\n    if positive:\n        pos += 1\n        sick_pos += sick\nprint(pos, sick_pos, round(sick_pos/pos, 3))",
          explanation: {
            ar: "محاكاة فحص طبي تتحقق من بايز.",
            en: "Medical test simulation verifying Bayes.",
          },
          expectedOutput: "5923 988 0.167",
        },
      },
      {
        title: {
          ar: "مخاطر مشروع بمهام عشوائية",
          en: "Project risk with random tasks",
        },
        paragraphs: {
          ar: [
            "مشروع ثلاث مهام متسلسلة كل منها منتظمة بين حدين: مجموعها توزيع يقرأ مئويه التسعون كموعد وعد آمن نسبيًا بدل متوسط متفائل. محاكاة الجدولة تكشف أن مسارات متوازية تخلق انحياز دمج: الأبطأ يحكم.",
            "قرار إداري بمئويات: وعد عند p50 نصف المشاريع تتأخر عنه؛ p85 أصدق لالتزام خارجي.",
          ],
          en: [
            "A project of three sequential tasks each uniform between bounds: their sum distribution's 90th percentile is a safer promise date than an optimistic mean. Schedule simulation reveals parallel paths create merge bias: the slowest governs.",
            "Managerial decision by percentiles: promising at p50, half of projects run late; p85 is honester for external commitment.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import random\nfrom statistics import mean\nrandom.seed(9)\ntotals = []\nfor _ in range(5000):\n    totals.append(random.uniform(2,5)+random.uniform(3,7)+random.uniform(1,4))\ntotals.sort()\nprint("mean", round(mean(totals),1), "p50", round(totals[2500],1), "p90", round(totals[4500],1))',
          explanation: {
            ar: "توزيع زمن مشروع ومئوياته بالمحاكاة.",
            en: "Project duration distribution and percentiles by simulation.",
          },
          expectedOutput: "mean 11.0 p50 10.9 p90 13.2",
        },
      },
      {
        title: {
          ar: "أخلاق المحاكاة وافتراضاتها",
          en: "Simulation ethics and assumptions",
        },
        paragraphs: {
          ar: [
            "نموذج محاكاة يخفي افتراضاته أخطر من صيغة مكشوفة: توزيعات مدخلة مخترعة تعطي مئويات دقيقة المظهر. وثّق مصدر كل توزيع وحساسية النتيجة لتغييره، واعرض سيناريوهات لا رقمًا واحدًا مقدسًا.",
            "بذرة وتكرارات وكود قابل لإعادة التشغيل شروط علمية لا زخرفة.",
          ],
          en: [
            "A simulation hiding assumptions is more dangerous than an exposed formula: invented input distributions yield precise-looking percentiles. Document each distribution's source and result sensitivity, show scenarios not one sacred number.",
            "Seed, repetitions, and rerunnable code are scientific conditions, not decoration.",
          ],
        },
        table: {
          title: {
            ar: "قرار: نظرية أم محاكاة؟",
            en: "Decision: theory or simulation?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "لماذا"],
            en: ["Situation", "Tool", "Why"],
          },
          rows: [
            {
              cellsAr: ["صيغة بسيطة معروفة", "نظرية دقيقة", "لا خطأ محاكاة"],
              cellsEn: [
                "Simple known formula",
                "Exact theory",
                "No simulation error",
              ],
            },
            {
              cellsAr: ["نظام معقد متفاعل", "مونت كارلو", "عوالم مولدة كثيرة"],
              cellsEn: [
                "Complex interacting system",
                "Monte Carlo",
                "Many generated worlds",
              ],
            },
            {
              cellsAr: ["التحقق من اشتقاق", "محاكاة مستقلة", "كشف خطأ فهم"],
              cellsEn: [
                "Verifying derivation",
                "Independent simulation",
                "Expose understanding error",
              ],
            },
            {
              cellsAr: [
                "افتراضات مدخلة مجهولة",
                "سيناريوهات وحساسية",
                "لا دقة زائفة",
              ],
              cellsEn: [
                "Unknown input assumptions",
                "Scenarios and sensitivity",
                "No false precision",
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
          ar: "خطأ: محاكاة بلا بذرة أو تكرارات معلنة",
          en: "Mistake: simulation without seed or repetitions",
        },
        body: {
          ar: "لا إعادة إنتاج ولا خطأ مقدر؛ وثّق البذرة والعدد والكود.",
          en: "No reproducibility, no estimated error; document seed, count, code.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مدخلات مخترعة ومخرجات مقدسة",
          en: "Mistake: invented inputs, sacred outputs",
        },
        body: {
          ar: "المئوي الدقيق من توزيع مخترع وهم؛ حساسية وسيناريوهات واجبة.",
          en: "Precise percentile from invented distribution is illusion; sensitivity and scenarios required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تكرارات قليلة لذيل نادر",
          en: "Mistake: few repetitions for a rare tail",
        },
        body: {
          ar: "حدث 0.1% يحتاج مئات آلاف التكرارات لتقدير مستقر؛ طابق العدد مع الندرة.",
          en: "A 0.1% event needs hundreds of thousands of repetitions for stable estimate; match count to rarity.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: احتمال مجموع نردين بمحاكاة",
          en: "Exercise: two-dice sum by simulation",
        },
        prompt: {
          ar: "حاكِ 20000 رمية نردين وقدّر P(مجموع 7) وقارنه بنظري 1/6.",
          en: "Simulate 20,000 two-dice rolls, estimate P(sum 7), compare with theory 1/6.",
        },
        requirements: {
          ar: ["بذرة ثابتة.", "اطبع الفرق."],
          en: ["Fixed seed.", "Print difference."],
        },
        hint: {
          ar: "عدّ المجموع 7 ÷ الكل.",
          en: "Count sum 7 / total.",
        },
        solution: {
          language: "python",
          code: "import random\nrandom.seed(11)\nn = 20000\nhits = sum(1 for _ in range(n) if random.randint(1,6)+random.randint(1,6)==7)\nprint(round(hits/n, 4), round(1/6, 4))",
          explanation: {
            ar: "تقدير قرب 0.167 بخطأ محاكاة صغير.",
            en: "Estimate near 0.167 with small simulation error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: ربح لعبة متكررة",
          en: "Exercise: repeated game profit",
        },
        prompt: {
          ar: "لعبة درس المتغيرات: اربح 6 عند ستة واخسر 1 غير ذلك، 100 لعبة. حاكِ 1000 سلسلة ومتوسط الربح الكلي ومئويه العاشر.",
          en: "Earlier game: win 6 on six, lose 1 otherwise, 100 plays. Simulate 1000 runs; mean total profit and 10th percentile.",
        },
        requirements: {
          ar: ["متوقع نظري 16.7 لكل 100.", "رتب النتائج للمئوي."],
          en: [
            "Theoretical expectation 16.7 per 100.",
            "Sort results for percentile.",
          ],
        },
        hint: {
          ar: "كل لعبة نرد مستقل.",
          en: "Each game an independent die.",
        },
        solution: {
          language: "python",
          code: "import random\nfrom statistics import mean\nrandom.seed(13)\ntotals = [sum(6 if random.randint(1,6)==6 else -1 for _ in range(100)) for _ in range(1000)]\ntotals.sort()\nprint(round(mean(totals),1), totals[100])",
          explanation: {
            ar: "متوسط قرب 16.7 ومئوي عاشر قد يكون سالبًا: مخاطرة رغم توقع موجب.",
            en: "Mean near 16.7, tenth percentile may be negative: risk despite positive expectation.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مونت كارلو عوالم مولدة لقرارات معقدة.",
      "قانون الأعداد الكبيرة يقرب التكرار للمتوقع.",
      "بذرة وتكرارات وخطأ محاكاة تُعلن.",
      "المحاكاة تتحقق ولا تصلح افتراضات.",
      "المئويات أصدق وعودًا من المتوسط.",
    ],
    takeawaysEn: [
      "Monte Carlo generates worlds for complex decisions.",
      "Law of large numbers pulls frequency to expectation.",
      "Seed, repetitions, simulation error are declared.",
      "Simulation verifies; it does not fix assumptions.",
      "Percentiles promise honester than means.",
    ],
    glossary: [
      {
        term: "Monte Carlo simulation",
        termAr: "محاكاة مونت كارلو",
        definition: {
          ar: "تقدير بتوليد عشوائي متكرر لنموذج.",
          en: "Estimation by repeated random generation of a model.",
        },
      },
      {
        term: "Law of large numbers",
        termAr: "قانون الأعداد الكبيرة",
        definition: {
          ar: "متوسط التكرار يقترب من المتوقع مع كبر العدد.",
          en: "Repeat average approaches expectation as count grows.",
        },
      },
      {
        term: "Seed",
        termAr: "بذرة",
        definition: {
          ar: "بداية مولد عشوائية تجعل النتيجة قابلة للتكرار.",
          en: "Random generator start making results reproducible.",
        },
      },
      {
        term: "Tail risk",
        termAr: "مخاطر ذيل",
        definition: {
          ar: "احتمال نتائج متطرفة سيئة وحجمها.",
          en: "Probability and size of extreme bad outcomes.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Monte Carlo demo: birthday collisions\nimport random\nrandom.seed(21)\nn = 23\ntrials = 5000\nhits = 0\nfor _ in range(trials):\n    days = [random.randint(1,365) for _ in range(n)]\n    hits += len(set(days)) < n\nprint("P(shared birthday, 23 people) ~", round(hits/trials, 3))',
    quiz: [
      {
        questionAr:
          "تقدير محاكاة من 100 تكرار لاحتمال 0.5. خطؤه المعياري تقريبًا؟",
        questionEn:
          "Simulation estimate from 100 repetitions of probability 0.5. Approx standard error?",
        optionsAr: ["0.005", "0.05", "0.5", "صفر"],
        optionsEn: ["0.005", "0.05", "0.5", "Zero"],
        answer: 1,
        explanationAr: "جذر 0.25/100 = 0.05.",
        explanationEn: "sqrt(0.25/100) = 0.05.",
      },
      {
        questionAr: "قانون الأعداد الكبيرة يضمن؟",
        questionEn: "Law of large numbers guarantees?",
        optionsAr: [
          "تعويض قريب بعد خسائر",
          "نتيجة كل مرة تساوي المتوقع",
          "اقتراب متوسط التكرار من المتوقع مع كبر العدد",
          "انعدام التذبذب تمامًا",
        ],
        optionsEn: [
          "Near-term compensation after losses",
          "Each result equals expectation",
          "Repeat average approaches expectation as count grows",
          "Zero fluctuation",
        ],
        answer: 2,
        explanationAr: "تقارب طويل لا وعد قصير.",
        explanationEn: "Long-run convergence, not short promise.",
      },
      {
        questionAr: "محاكاة تختلف عن نظرية موثوقة اختلافًا كبيرًا. أول استنتاج؟",
        questionEn:
          "Simulation differs greatly from trusted theory. First conclusion?",
        optionsAr: [
          "النظرية باطلة حتمًا",
          "زيادة بذور حتى توافق",
          "تجاهل الاثنين",
          "فحص نموذج المحاكاة وكودها وافتراضاتها",
        ],
        optionsEn: [
          "Theory necessarily false",
          "Add seeds until agreement",
          "Ignore both",
          "Inspect simulation model, code, assumptions",
        ],
        answer: 3,
        explanationAr: "الاختلاف إنذار خطأ في أحد الطرفين يحقق فيه.",
        explanationEn: "Disagreement signals error on a side to investigate.",
      },
      {
        questionAr: "وعد مشروع عند p90 يعني؟",
        questionEn: "Promising a project at p90 means?",
        optionsAr: [
          "90% من العوالم المحاكاة تنتهي قبله أو عنده",
          "90% تأخير مؤكد",
          "متوسط الزمن",
          "أسرع زمن ممكن",
        ],
        optionsEn: [
          "90% of simulated worlds finish by then",
          "90% certain delay",
          "Mean duration",
          "Fastest possible time",
        ],
        answer: 0,
        explanationAr: "مئوي توزيع زمن الإنهاء المحاكى.",
        explanationEn: "Percentile of simulated completion-time distribution.",
      },
    ],
  },
];
