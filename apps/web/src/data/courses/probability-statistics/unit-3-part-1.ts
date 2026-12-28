import type { CourseLesson } from "@/data/course-types";

export const probabilityUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "estimation-confidence-intervals",
    titleAr:
      "التقدير وفترات الثقة للمتوسط (Estimation and Confidence Intervals for the Mean): رقم بهامش صدق",
    titleEn:
      "Estimation and confidence intervals for the mean: a number with an honesty margin",
    summaryAr:
      "مقدّر نقطي وفترة ثقة، تفسير 95% الصحيح، توزيع t عند انحراف مجهول وعينات صغيرة، أثر حجم العينة والثقة في العرض، وتقرير نتيجة بلا مبالغة.",
    summaryEn:
      "Point estimator and confidence interval, correct 95% interpretation, t distribution for unknown deviation and small samples, effects of sample size and confidence on width, and reporting without exaggeration.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: محاكاة مونت كارلو ومشروع توزيعات (Monte Carlo Simulation and Distributions Project): النظرية تُختبر بالتوليد.",
    ],
    prerequisitesEn: [
      "Previous lesson: Monte Carlo simulation and distributions project: theory tested by generation.",
    ],
    objectivesAr: [
      "تمييز مقدّر نقطي من فترة ثقة ولماذا الفترة أصدق.",
      "بناء فترة ثقة لمتوسط بانحراف معلوم ومجهول.",
      "تفسير 95% كنجاح إجراء متكرر لا احتمال معلمة.",
      "التنبؤ بعرض الفترة مع n ومستوى الثقة والانتشار.",
      "حساب حجم عينة لهامش خطأ مستهدف.",
    ],
    objectivesEn: [
      "Distinguish point estimate from confidence interval and why interval is honester.",
      "Build mean confidence interval with known and unknown deviation.",
      "Interpret 95% as repeated-procedure success, not parameter probability.",
      "Predict interval width with n, confidence level, and spread.",
      "Compute sample size for a target margin of error.",
    ],
    explanationAr: [
      "المقدّر النقطي (Point Estimator) رقم واحد كمتوسط عينة يقدّر معلمة، وفترة الثقة (Confidence Interval) مدى حوله بهامش خطأ يعكس عدم يقين المعاينة. تقرير «متوسط الدخل 5200» بلا هامش يدعي دقة لا يملكها؛ «5200 ± 300 بثقة 95%» صادق وقابل لقرار.",
      "فترة متوسط: x̄ ± قيمة حرجة × خطأ معياري. انحراف مجتمع معلوم وطبيعي/عينة كبيرة: z. انحراف مجهول نقدّره من العينة: توزيع t (Student's t) أثقل ذيلًا يعوض عدم يقين الانحراف، ودرجات حرية (Degrees of Freedom) n−1 تحدد شكله وتقترب من طبيعي مع كبر n.",
      "تفسير 95% الصحيح: لو كررنا العينة والفترة مرات كثيرة لغطت نحو 95% من الفترات المعلمة الثابتة. فترتك الواحدة إما تغطي أو لا؛ لا نقول احتمال المعلمة داخلها 95% في الإطار التكراري. لغة دقيقة تحمي من قرارات واثقة زيفًا.",
      "عرض الفترة يزيد بثقة أعلى وانتشار أكبر، وينقص بجذر n. هامش مستهدف يحدد حجم عينة قبل الجمع: n ≈ (zσ/E)². تصميم قبل البيانات لا ترقيع بعدها.",
    ],
    explanationEn: [
      "A point estimator is one number like a sample mean estimating a parameter; a confidence interval is a range around it with margin of error reflecting sampling uncertainty. Reporting 'mean income 5200' without margin claims precision it lacks; '5200 ± 300 at 95% confidence' is honest and decidable.",
      "Mean interval: x̄ ± critical value × standard error. Known population deviation and normal/large sample: z. Unknown deviation estimated from sample: Student's t, heavier-tailed, compensating deviation uncertainty; degrees of freedom n−1 shape it, approaching normal as n grows.",
      "Correct 95% interpretation: repeating sample and interval many times, about 95% of intervals would cover the fixed parameter. Your one interval either covers or not; we do not say parameter probability inside it is 95% in the frequentist frame. Precise language guards against falsely confident decisions.",
      "Interval width grows with higher confidence and larger spread, shrinks with sqrt(n). A target margin determines sample size before collection: n ≈ (zσ/E)². Design before data, not patching after.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "عينة 36 طالبًا متوسط درجاتها 75 وانحراف مجتمع معلوم 12. خطأ معياري 2، وفترة ثقة 95% تقريبًا 75 ± 1.96×2 أي من 71.1 إلى 78.9.",
            "شرح سطرًا سطرًا: (1) xbar وsigma وn مدخلات. (2) se خطأ معياري sigma/√n. (3) margin هامش 1.96×se وقيمة 1.96 مئوي طبيعي 97.5. (4) نطبع الطرفين. ضاعف n إلى 144 وتوقع الهامش ينصف قبل التشغيل.",
            "جرّب ثقة 99% بقيمة 2.576 ولاحظ اتساع الفترة: ثقة أعلى تشترى بعرض أكبر لا مجانًا.",
          ],
          en: [
            "Sample of 36 students, mean score 75, known population deviation 12. Standard error 2; 95% interval about 75 ± 1.96×2, i.e. 71.1 to 78.9.",
            "Line by line: (1) xbar, sigma, n inputs. (2) se is standard error sigma/√n. (3) margin is 1.96×se; 1.96 is normal 97.5th percentile. (4) print endpoints. Quadruple n to 144 and predict margin halving before running.",
            "Try 99% confidence with 2.576 and watch interval widen: higher confidence is bought with width, not free.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from math import sqrt\nxbar, sigma, n = 75, 12, 36\nse = sigma / sqrt(n)\nmargin = 1.96 * se\nprint("SE:", se, "margin:", round(margin, 2))\nprint("95% CI:", round(xbar-margin, 1), "to", round(xbar+margin, 1))',
          explanation: {
            ar: "فترة ثقة متوسط بانحراف معلوم.",
            en: "Mean confidence interval with known deviation.",
          },
          expectedOutput: "SE: 2.0 margin: 3.92\n95% CI: 71.1 to 78.9",
        },
      },
      {
        title: {
          ar: "t لعينة صغيرة وانحراف مجهول",
          en: "t for small sample, unknown deviation",
        },
        paragraphs: {
          ar: [
            "قياسات 9 أجهزة متوسطها 50.2 وانحراف عينتها 1.8: خطأ معياري 0.6 وقيمة t حرجة بدرجات 8 عند 95% نحو 2.306 لا 1.96، فهامش 1.38. ذيل t الأثقل ثمن تقدير الانحراف من عينة صغيرة.",
            "افتراض طبيعية المجتمع أهم مع صغر n؛ شاذ واحد قد يفسد فترة t. افحص البيانات لا الصيغة فقط.",
          ],
          en: [
            "Measurements of 9 devices, mean 50.2, sample deviation 1.8: standard error 0.6, t critical with 8 degrees at 95% about 2.306 not 1.96, margin 1.38. Heavier t tail is the price of estimating deviation from a small sample.",
            "Population normality matters more at small n; one outlier can ruin a t interval. Inspect data, not only formula.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "xbar, s, n = 50.2, 1.8, 9\nse = s / n**0.5\nmargin = 2.306 * se\nprint(round(xbar-margin, 2), round(xbar+margin, 2))",
          explanation: {
            ar: "فترة t لعينة صغيرة.",
            en: "t interval for a small sample.",
          },
          expectedOutput: "48.82 51.58",
        },
      },
      {
        title: {
          ar: "حجم عينة لهامش مستهدف",
          en: "Sample size for a target margin",
        },
        paragraphs: {
          ar: [
            "انحراف متوقع 20 وهامش 2 بثقة 95%: n≈(1.96×20/2)²≈384. هامش 1 يحتاج 1537. ميزانية البحث تُبنى على دقة القرار: هل فرق 2 يغير فعلًا؟ إن لا، هامش أوسع وعينة أرخص.",
            "انحراف متوقع من دراسة استطلاعية أو أدبيات؛ حساسية الحجم له تربيعية فاحذر تفاؤلًا.",
          ],
          en: [
            "Expected deviation 20, margin 2 at 95%: n≈(1.96×20/2)²≈384. Margin 1 needs 1537. Research budget builds on decision precision: does a difference of 2 change action? If not, wider margin and cheaper sample.",
            "Expected deviation from a pilot or literature; size sensitivity to it is quadratic, so beware optimism.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor margin in [4, 2, 1]:\n    n = (1.96*20/margin)**2\n    print(margin, math.ceil(n))",
          explanation: {
            ar: "حجم عينة مقابل هامش خطأ.",
            en: "Sample size versus margin of error.",
          },
          expectedOutput: "4 97\n2 385\n1 1537",
        },
      },
      {
        title: {
          ar: "فترات في تقارير مهنية",
          en: "Intervals in professional reports",
        },
        paragraphs: {
          ar: [
            "اكتب: عينة عشوائية n=36 من طلاب الكلية، متوسط 75 وفترة ثقة 95% [71.1, 78.9]، بافتراض... وحدود عدم استجابة. القارئ يرى دقة وسياقًا وحدودًا في سطرين. فترة بلا تصميم عينة زخرفة رياضية.",
            "مقارنة فترتين متداخلتين ليست اختبار فرق رسميًا؛ درس الاختبارات يعالج الفرق مباشرة.",
          ],
          en: [
            "Write: random sample n=36 of college students, mean 75, 95% CI [71.1, 78.9], assuming... with nonresponse limits. Reader sees precision, context, limits in two lines. An interval without sampling design is mathematical decoration.",
            "Overlapping intervals are not a formal difference test; the tests lesson handles differences directly.",
          ],
        },
        table: {
          title: {
            ar: "قرار: z أم t؟",
            en: "Decision: z or t?",
          },
          headers: {
            ar: ["الحالة", "الأداة", "سبب"],
            en: ["Situation", "Tool", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "σ معلوم وعينة كبيرة/طبيعي",
                "z بقيمة 1.96 ل95%",
                "لا عدم يقين انحراف",
              ],
              cellsEn: [
                "σ known, large/normal",
                "z, 1.96 for 95%",
                "No deviation uncertainty",
              ],
            },
            {
              cellsAr: ["σ مجهول نقدّره s", "t بدرجات n−1", "ذيل أثقل تعويضًا"],
              cellsEn: [
                "σ unknown, estimate s",
                "t with n−1 df",
                "Heavier tail compensation",
              ],
            },
            {
              cellsAr: [
                "n صغيرة وملتوية بشدة",
                "حذر/تحويل/لا معلمي",
                "افتراض طبيعية هش",
              ],
              cellsEn: [
                "Small n, strong skew",
                "Caution/transform/nonparametric",
                "Normality assumption fragile",
              ],
            },
            {
              cellsAr: [
                "هامش مستهدف قبل جمع",
                "صيغة حجم عينة",
                "تصميم لا ترقيع",
              ],
              cellsEn: [
                "Target margin before collection",
                "Sample-size formula",
                "Design, not patching",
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
          ar: "خطأ: احتمال المعلمة داخل فترتي 95%",
          en: "Mistake: parameter probability inside my interval is 95%",
        },
        body: {
          ar: "المعلمة ثابتة والفترة عشوائية قبل السحب؛ 95% نجاح إجراء متكرر.",
          en: "Parameter fixed, interval random before sampling; 95% is repeated-procedure success.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: z لعينة صغيرة بانحراف مقدّر",
          en: "Mistake: z for small sample with estimated deviation",
        },
        body: {
          ar: "يقلل الهامش زيفًا؛ t بدرجات الحرية هو الصحيح.",
          en: "Understates margin falsely; t with degrees of freedom is correct.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فترة ضيقة من عينة منحازة موثوقة",
          en: "Mistake: narrow interval from biased sample is trustworthy",
        },
        body: {
          ar: "الدقة حول قيمة خاطئة؛ تصميم العينة قبل صيغة الفترة.",
          en: "Precision around a wrong value; sampling design before interval formula.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: فترة زمن استجابة",
          en: "Exercise: response-time interval",
        },
        prompt: {
          ar: "عينة 100 طلب متوسطها 210ms وانحراف مجتمع 50. فترة ثقة 95% للمتوسط؟",
          en: "Sample of 100 requests, mean 210ms, population deviation 50. 95% CI for mean?",
        },
        requirements: {
          ar: ["SE=5.", "هامش 1.96×SE."],
          en: ["SE=5.", "Margin 1.96×SE."],
        },
        hint: {
          ar: "210 ± 9.8.",
          en: "210 ± 9.8.",
        },
        solution: {
          language: "python",
          code: "se = 50/10\nprint(210-1.96*se, 210+1.96*se)",
          explanation: {
            ar: "من 200.2 إلى 219.8 مللي ثانية.",
            en: "200.2 to 219.8 milliseconds.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أثر ثقة 99%",
          en: "Exercise: effect of 99% confidence",
        },
        prompt: {
          ar: "ببيانات المثال السهل احسب فترة 99% وقارن عرضها ب95%.",
          en: "With the easy-example data compute 99% interval and compare width with 95%.",
        },
        requirements: {
          ar: ["قيمة حرجة 2.576.", "العرض ضعف الهامش."],
          en: ["Critical value 2.576.", "Width is twice margin."],
        },
        hint: {
          ar: "SE يبقى 2.",
          en: "SE stays 2.",
        },
        solution: {
          language: "python",
          code: "se = 2\nfor z in [1.96, 2.576]:\n    print(z, round(75-z*se,1), round(75+z*se,1), round(2*z*se,1))",
          explanation: {
            ar: "99% أوسع: نحو 69.8 إلى 80.2.",
            en: "99% wider: about 69.8 to 80.2.",
          },
        },
      },
    ],
    takeawaysAr: [
      "فترة الثقة رقم بهامش صدق.",
      "95% نجاح إجراء متكرر.",
      "t يعوض انحرافًا مقدّرًا.",
      "ثقة أعلى وعينة أصغر توسعان الفترة.",
      "صمم n لهامش قرار قبل الجمع.",
    ],
    takeawaysEn: [
      "Confidence interval is a number with honesty margin.",
      "95% is repeated-procedure success.",
      "T compensates estimated deviation.",
      "Higher confidence and smaller sample widen interval.",
      "Design n for decision margin before collection.",
    ],
    glossary: [
      {
        term: "Point estimate",
        termAr: "مقدّر نقطي",
        definition: {
          ar: "رقم عينة واحد يقدّر معلمة.",
          en: "One sample number estimating a parameter.",
        },
      },
      {
        term: "Confidence interval",
        termAr: "فترة ثقة",
        definition: {
          ar: "مدى حول مقدّر بهامش خطأ ومستوى ثقة.",
          en: "Range around estimate with margin and confidence level.",
        },
      },
      {
        term: "Margin of error",
        termAr: "هامش خطأ",
        definition: {
          ar: "نصف عرض فترة الثقة.",
          en: "Half the confidence interval width.",
        },
      },
      {
        term: "t distribution",
        termAr: "توزيع t",
        definition: {
          ar: "توزيع أثقل ذيلًا لتقدير متوسط بانحراف مجهول.",
          en: "Heavier-tailed distribution for mean with unknown deviation.",
        },
      },
      {
        term: "Degrees of freedom",
        termAr: "درجات حرية",
        definition: {
          ar: "معلمة شكل t غالبًا n−1 هنا.",
          en: "Shape parameter of t, here usually n−1.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — CI demo: width vs sample size\nfrom math import sqrt\nfor n in [36, 144, 576]:\n    print(n, round(1.96*12/sqrt(n), 2))",
    quiz: [
      {
        questionAr: "فترة ثقة 95% [10,14] تفسيرها التكراري الصحيح؟",
        questionEn: "95% CI [10,14] correct frequentist reading?",
        optionsAr: [
          "احتمال المعلمة داخلها 95%",
          "95% من البيانات داخلها",
          "إجراء يغطي المعلمة في 95% من التكرارات",
          "المعلمة 12 حتمًا",
        ],
        optionsEn: [
          "Parameter probability inside is 95%",
          "95% of data inside it",
          "Procedure covering parameter in 95% of repetitions",
          "Parameter certainly 12",
        ],
        answer: 2,
        explanationAr: "الفترة عشوائية والمعلمة ثابتة.",
        explanationEn: "Interval random, parameter fixed.",
      },
      {
        questionAr: "عينة صغيرة وانحراف مجهول. قيمة حرجة؟",
        questionEn: "Small sample, unknown deviation. Critical value?",
        optionsAr: ["z=1.96 دائمًا", "لا قيمة حرجة", "σ نفسه", "t بدرجات n−1"],
        optionsEn: [
          "z=1.96 always",
          "No critical value",
          "σ itself",
          "t with n−1 degrees",
        ],
        answer: 3,
        explanationAr: "تقدير الانحراف يثقل الذيل.",
        explanationEn: "Estimating deviation heavies the tail.",
      },
      {
        questionAr: "مضاعفة ثقة من 95 إلى 99 مع ثبات n تفعل بالعرض؟",
        questionEn:
          "Raising confidence 95 to 99 at fixed n does what to width?",
        optionsAr: ["يتسع", "يضيق", "يثبت", "ينعدم"],
        optionsEn: ["Widens", "Narrows", "Stays", "Vanishes"],
        answer: 0,
        explanationAr: "ثقة أعلى تشترى بعرض أكبر.",
        explanationEn: "Higher confidence bought with width.",
      },
      {
        questionAr: "هامش خطأ مستهدف ينصف. حجم العينة؟",
        questionEn: "Target margin halved. Sample size?",
        optionsAr: ["يتضاعف مرتين", "يتضاعف أربع مرات تقريبًا", "يثبت", "ينصف"],
        optionsEn: ["Doubles", "Roughly quadruples", "Stays", "Halves"],
        answer: 1,
        explanationAr: "علاقة عكسية تربيعية مع الهامش.",
        explanationEn: "Inverse-square relation with margin.",
      },
    ],
  },
  {
    slug: "confidence-intervals-proportions",
    titleAr:
      "فترات ثقة النسب وحجم العينة (Confidence Intervals for Proportions and Sample Size): استطلاعات بهامش معلن",
    titleEn:
      "Confidence intervals for proportions and sample size: polls with declared margin",
    summaryAr:
      "نسبة عينة وخطؤها المعياري، فترة والد وحدودها عند التطرف، هامش خطأ استطلاع وحجم عينة محافظ، وفرق نسبتين تمهيدًا لاختبارات A/B.",
    summaryEn:
      "Sample proportion and its standard error, Wald interval and its extreme-value limits, poll margin of error and conservative sample size, and difference of proportions preparing A/B tests.",
    duration: "90 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: التقدير وفترات الثقة للمتوسط (Estimation and Confidence Intervals for the Mean): رقم بهامش صدق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Estimation and confidence intervals for the mean: a number with an honesty margin.",
    ],
    objectivesAr: [
      "حساب نسبة عينة وخطأ معياري جذر p(1−p)/n.",
      "بناء فترة ثقة نسبة وتفسير هامش استطلاع.",
      "فحص شروط تقريب طبيعي للنسبة.",
      "حساب حجم عينة محافظ عند p=0.5.",
      "تقدير فرق نسبتين وفترته لقرار A/B.",
    ],
    objectivesEn: [
      "Compute sample proportion and standard error sqrt(p(1−p)/n).",
      "Build proportion confidence interval and interpret poll margin.",
      "Check normal approximation conditions for proportions.",
      "Compute conservative sample size at p=0.5.",
      "Estimate difference of proportions and its interval for A/B decisions.",
    ],
    explanationAr: [
      "نسبة العينة p̂ = نجاحات/n تقدّر نسبة مجتمع p. خطؤها المعياري جذر p̂(1−p̂)/n من تباين ذات حدين وحد مركزي. فترة والد (Wald Interval) p̂ ± 1.96×SE بسيطة وشائعة، وهامشها ما تعلنه الاستطلاعات.",
      "تقريب طبيعي يحتاج نجاحات وإخفاقات كافية (قاعدة 10 لكل منهما تقريبًا)؛ عند نسب متطرفة أو n صغيرة فترة والد قد تتجاوز [0,1] أو تغطي بسوء، وفترات ويلسون (Wilson) أصدق. أداة بلا فحص شروط مخاطرة.",
      "حجم عينة لهامش E: n≈(1.96/E)² p(1−p)، وأقصى p(1−p) عند 0.5 فيعطي حجمًا محافظًا: هامش 3% يحتاج نحو 1067، وهامش 5% نحو 384. لهذا استطلاعات وطنية قرب ألف لا مليون.",
      "فرق نسبتين p̂1−p̂2 خطؤه جذر مجموع مربعي خطأي النسبتين لعينتين مستقلتين، وفترته أساس قرار A/B: هل تشمل صفرًا؟ حجم أثر عملي قبل دلالة إحصائية.",
    ],
    explanationEn: [
      "Sample proportion p̂ = successes/n estimates population proportion p. Its standard error sqrt(p̂(1−p̂)/n) comes from binomial variance and central limit. Wald interval p̂ ± 1.96×SE is simple and common; its margin is what polls announce.",
      "Normal approximation needs enough successes and failures (rule of about 10 each); at extreme proportions or small n Wald may exceed [0,1] or cover poorly, and Wilson intervals are honester. A tool without condition checks is a risk.",
      "Sample size for margin E: n≈(1.96/E)² p(1−p), maximized at p=0.5 giving conservative size: 3% margin needs about 1067, 5% about 384. Hence national polls near a thousand, not a million.",
      "Difference of proportions p̂1−p̂2 has standard error sqrt of sum of squared proportion errors for independent samples; its interval grounds A/B decisions: does it include zero? Practical effect size before statistical significance.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "استطلاع 400 شخص أيد 220 منهم قرارًا: نسبة 55% وخطأ معياري نحو 2.5% وفترة 95% تقريبًا 50.1% إلى 59.9%. الأغلبية غير محسومة بثقة لأن الحد الأدنى قرب النصف.",
            "شرح سطرًا سطرًا: (1) phat نسبة العينة. (2) se جذر phat(1−phat)/n؛ **0.5 جذر تربيعي. (3) margin هامش 1.96×se. (4) نطبع النسبة والفترة بنسب مئوية. لاحظ هامش قرب 5 نقاط عند 400 شخص.",
            "ضاعف العينة إلى 1600 بنفس النسبة وتوقع الهامش ينصف إلى 2.5 نقطة قبل التشغيل.",
          ],
          en: [
            "Poll of 400, 220 support a decision: proportion 55%, standard error about 2.5%, 95% interval roughly 50.1% to 59.9%. Majority is not confidently settled because lower bound nears half.",
            "Line by line: (1) phat sample proportion. (2) se is sqrt(phat(1−phat)/n); **0.5 is square root. (3) margin 1.96×se. (4) print proportion and interval as percentages. Note margin near 5 points at 400 people.",
            "Quadruple sample to 1600 at same proportion and predict margin halving to 2.5 points before running.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'n, x = 400, 220\nphat = x / n\nse = (phat * (1 - phat) / n) ** 0.5\nmargin = 1.96 * se\nprint("phat:", phat, "SE:", round(se, 4))\nprint("95% CI:", round(phat-margin, 3), "to", round(phat+margin, 3))',
          explanation: {
            ar: "فترة ثقة نسبة استطلاع.",
            en: "Poll proportion confidence interval.",
          },
          expectedOutput: "phat: 0.55 SE: 0.0249\n95% CI: 0.501 to 0.599",
        },
      },
      {
        title: {
          ar: "هامش استطلاع وحجم محافظ",
          en: "Poll margin and conservative size",
        },
        paragraphs: {
          ar: [
            "هامش 3 نقاط بثقة 95% وحجم محافظ p=0.5 يحتاج 1067 مستجيبًا فعليًا، لا دعوات مرسلة. عدم استجابة وانحياز إطار معاينة أخطاء لا يظهرها الهامش المعلن؛ الهامش خطأ معاينة فقط.",
            "استطلاع إلكتروني ذاتي الاختيار بمليون صوت هامشه الرياضي ضئيل وصدقه مجهول.",
          ],
          en: [
            "Margin 3 points at 95% with conservative p=0.5 needs 1067 actual respondents, not invitations sent. Nonresponse and sampling-frame bias are errors the announced margin does not show; margin is sampling error only.",
            "A self-selected online poll with a million votes has tiny mathematical margin and unknown truth.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor e in [0.05, 0.03, 0.01]:\n    print(e, math.ceil((1.96/e)**2 * 0.25))",
          explanation: {
            ar: "حجم عينة محافظ لهوامش استطلاع.",
            en: "Conservative sample size for poll margins.",
          },
          expectedOutput: "0.05 385\n0.03 1068\n0.01 9604",
        },
      },
      {
        title: {
          ar: "فرق نسبتين في اختبار A/B",
          en: "Difference of proportions in A/B test",
        },
        paragraphs: {
          ar: [
            "صفحة أ تحويلها 120/1000=12% وب 150/1000=15%: فرق 3 نقاط وخطؤه نحو 1.53 نقطة وفترة 95% تقريبًا 0.0 إلى 6.0 نقاط. حد الصفر يجعل القرار هشًا؛ عينة أكبر أو أثر عملي أوضح مطلوب قبل إطلاق مكلف.",
            "اختبار A/B عشوائي التخصيص يعطي سببية أقوى من مقارنة رصدية، بشرط عدم إيقاف مبكر انتهازي عند أول دلالة.",
          ],
          en: [
            "Page A converts 120/1000=12%, B 150/1000=15%: difference 3 points, standard error about 1.53 points, 95% interval roughly 0.0 to 6.0 points. Zero boundary makes decision fragile; larger sample or clearer practical effect needed before costly launch.",
            "Randomized A/B assignment gives stronger causality than observational comparison, provided no opportunistic early stopping at first significance.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "p1, p2, n = 0.12, 0.15, 1000\nse = (p1*(1-p1)/n + p2*(1-p2)/n) ** 0.5\ndiff = p2 - p1\nprint(round(diff,3), round(se,4), round(diff-1.96*se,3), round(diff+1.96*se,3))",
          explanation: {
            ar: "فترة فرق تحويل A/B.",
            en: "A/B conversion difference interval.",
          },
          expectedOutput: "0.03 0.0153 0.0 0.06",
        },
      },
      {
        title: {
          ar: "نسب متطرفة وفترة ويلسون",
          en: "Extreme proportions and Wilson interval",
        },
        paragraphs: {
          ar: [
            "عيوب 1 من 200: نسبة 0.5% وفترة والد قد تنزل تحت صفر. ويلسون يضيف نجاحين وإخفاقين افتراضيين تقريبًا فينكمش نحو النصف ويغطي أصدق عند التطرف. في جودة وسلامة، طريقة الفترة قرار مهني لا تفصيل.",
            "قاعدة فحص: نجاحات وإخفاقات فوق 10 لوالد، وإلا ويلسون أو دقيق.",
          ],
          en: [
            "Defects 1 of 200: proportion 0.5%, Wald interval may go below zero. Wilson effectively adds about two successes and two failures, shrinking toward half and covering honester at extremes. In quality and safety, interval method is a professional decision, not a detail.",
            "Check rule: successes and failures above 10 for Wald, else Wilson or exact.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "n, x = 200, 1\nphat = x/n\nse = (phat*(1-phat)/n)**0.5\nprint(phat, round(phat-1.96*se,4), round(phat+1.96*se,4))",
          explanation: {
            ar: "والد يتجاوز صفرًا عند نسبة متطرفة.",
            en: "Wald crossing below zero at extreme proportion.",
          },
          expectedOutput: "0.005 -0.0048 0.0148",
        },
        table: {
          title: {
            ar: "قرار: فترة نسبة بأي طريقة؟",
            en: "Decision: proportion interval by which method?",
          },
          headers: {
            ar: ["الحالة", "الطريقة", "سبب"],
            en: ["Situation", "Method", "Reason"],
          },
          rows: [
            {
              cellsAr: [
                "نجاحات وإخفاقات وفيرة",
                "والد p̂±1.96SE",
                "تقريب طبيعي سليم",
              ],
              cellsEn: [
                "Plentiful successes/failures",
                "Wald p̂±1.96SE",
                "Sound normal approximation",
              ],
            },
            {
              cellsAr: [
                "نسبة متطرفة أو n صغيرة",
                "ويلسون/دقيق",
                "تغطية أصدق وحدود منطقية",
              ],
              cellsEn: [
                "Extreme proportion/small n",
                "Wilson/exact",
                "Honester coverage, logical bounds",
              ],
            },
            {
              cellsAr: ["تصميم هامش استطلاع", "حجم محافظ p=0.5", "أقصى تباين"],
              cellsEn: [
                "Designing poll margin",
                "Conservative size p=0.5",
                "Maximum variance",
              ],
            },
            {
              cellsAr: ["قرار A/B", "فترة فرق نسبتين", "أثر وصفر معًا"],
              cellsEn: [
                "A/B decision",
                "Difference interval",
                "Effect and zero together",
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
          ar: "خطأ: هامش خطأ يشمل كل الأخطاء",
          en: "Mistake: margin of error includes all errors",
        },
        body: {
          ar: "الهامش معاينة فقط؛ انحياز وعدم استجابة وصياغة سؤال خارج الرقم.",
          en: "Margin is sampling only; bias, nonresponse, wording sit outside the number.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: والد عند نسبة صفر أو واحد",
          en: "Mistake: Wald at proportion zero or one",
        },
        body: {
          ar: "خطأ معياري صفر وفترة نقطة كاذبة اليقين؛ ويلسون أو قاعدة ثلاثة.",
          en: "Zero standard error and point interval of false certainty; Wilson or rule of three.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إيقاف A/B عند أول دلالة",
          en: "Mistake: stopping A/B at first significance",
        },
        body: {
          ar: "فحص متكرر يضخم إيجابيات كاذبة؛ حدد حجمًا ومدة سلفًا.",
          en: "Repeated peeking inflates false positives; predefine size and duration.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: رضا عملاء",
          en: "Exercise: customer satisfaction",
        },
        prompt: {
          ar: "راضٍ 340 من 500 عميل. نسبة وفترة ثقة 95% وهامش؟",
          en: "Satisfied 340 of 500 customers. Proportion, 95% CI, margin?",
        },
        requirements: {
          ar: ["phat=0.68.", "SE بالصيغة."],
          en: ["phat=0.68.", "SE by formula."],
        },
        hint: {
          ar: "جذر 0.68×0.32/500.",
          en: "sqrt(0.68×0.32/500).",
        },
        solution: {
          language: "python",
          code: "n, x = 500, 340\np = x/n\nse = (p*(1-p)/n)**0.5\nprint(p, round(1.96*se,3), round(p-1.96*se,3), round(p+1.96*se,3))",
          explanation: {
            ar: "68% بهامش نحو 4.1 نقاط.",
            en: "68% with margin about 4.1 points.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجم لهامش نقطتين",
          en: "Exercise: size for two-point margin",
        },
        prompt: {
          ar: "حجم محافظ لهامش 2% بثقة 95%؟ وقارنه بهامش 4%.",
          en: "Conservative size for 2% margin at 95%? Compare 4%.",
        },
        requirements: {
          ar: ["p=0.5 محافظ.", "تربيع العلاقة."],
          en: ["p=0.5 conservative.", "Square relation."],
        },
        hint: {
          ar: "(1.96/0.02)²×0.25.",
          en: "(1.96/0.02)²×0.25.",
        },
        solution: {
          language: "python",
          code: "import math\nfor e in [0.04, 0.02]:\n    print(e, math.ceil((1.96/e)**2*0.25))",
          explanation: {
            ar: "601 لهامش 4% و2401 لهامش 2%: تنصيف يربّع.",
            en: "601 for 4%, 2401 for 2%: halving quadruples.",
          },
        },
      },
    ],
    takeawaysAr: [
      "نسبة عينة بخطأ جذر p(1−p)/n.",
      "الهامش خطأ معاينة فقط.",
      "والد يحتاج نجاحات وإخفاقات كافية.",
      "حجم محافظ عند p=0.5.",
      "فرق نسبتين أساس A/B.",
    ],
    takeawaysEn: [
      "Sample proportion error sqrt(p(1−p)/n).",
      "Margin is sampling error only.",
      "Wald needs enough successes and failures.",
      "Conservative size at p=0.5.",
      "Difference of proportions grounds A/B.",
    ],
    glossary: [
      {
        term: "Sample proportion",
        termAr: "نسبة عينة",
        definition: {
          ar: "نجاحات مقسومة على حجم العينة.",
          en: "Successes divided by sample size.",
        },
      },
      {
        term: "Wald interval",
        termAr: "فترة والد",
        definition: {
          ar: "تقريب طبيعي بسيط لفترة نسبة.",
          en: "Simple normal approximation proportion interval.",
        },
      },
      {
        term: "Wilson interval",
        termAr: "فترة ويلسون",
        definition: {
          ar: "فترة نسبة أصدق تغطية عند التطرف.",
          en: "Proportion interval with honester extreme coverage.",
        },
      },
      {
        term: "A/B test",
        termAr: "اختبار A/B",
        definition: {
          ar: "تجربة عشوائية تقارن نسختين بأثر مقاس.",
          en: "Randomized experiment comparing two versions by measured effect.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Proportion CI demo: poll margin vs n\nfor n in [100, 400, 1600]:\n    print(n, round(1.96*(0.25/n)**0.5, 3))",
    quiz: [
      {
        questionAr: "p̂=0.5 وn=100. خطأ معياري النسبة؟",
        questionEn: "p̂=0.5, n=100. Proportion standard error?",
        optionsAr: ["0.5", "0.005", "0.25", "0.05"],
        optionsEn: ["0.5", "0.005", "0.25", "0.05"],
        answer: 3,
        explanationAr: "جذر 0.25/100=0.05.",
        explanationEn: "sqrt(0.25/100)=0.05.",
      },
      {
        questionAr: "هامش استطلاع ±3% لا يشمل؟",
        questionEn: "Poll margin ±3% does not include?",
        optionsAr: [
          "انحياز عدم الاستجابة وصياغة السؤال",
          "خطأ المعاينة العشوائية",
          "تذبذب عينة لأخرى",
          "أثر حجم العينة",
        ],
        optionsEn: [
          "Nonresponse bias and question wording",
          "Random sampling error",
          "Sample-to-sample fluctuation",
          "Sample size effect",
        ],
        answer: 0,
        explanationAr: "الهامش معاينة فقط.",
        explanationEn: "Margin is sampling only.",
      },
      {
        questionAr: "عيوب 0 من 50 وفترة والد؟",
        questionEn: "Defects 0 of 50, Wald interval?",
        optionsAr: [
          "فترة مثالية",
          "نقطة صفر كاذبة اليقين؛ يلزم ويلسون/دقيق",
          "هامش 50%",
          "نسبة مجتمع صفر مؤكدة",
        ],
        optionsEn: [
          "Perfect interval",
          "False-certainty zero point; need Wilson/exact",
          "Margin 50%",
          "Population proportion certainly zero",
        ],
        answer: 1,
        explanationAr: "غياب مشاهد لا يعني استحالة.",
        explanationEn: "Unobserved does not mean impossible.",
      },
      {
        questionAr: "حجم محافظ لهامش أصغر يحتاج p تصميم؟",
        questionEn: "Conservative size for smaller margin uses design p?",
        optionsAr: ["0 لأدنى تباين", "1", "0.5 لأقصى تباين", "لا يهم"],
        optionsEn: [
          "0 for minimum variance",
          "1",
          "0.5 for maximum variance",
          "Irrelevant",
        ],
        answer: 2,
        explanationAr: "p(1−p) أقصى عند النصف.",
        explanationEn: "p(1−p) maximal at half.",
      },
    ],
  },
  {
    slug: "hypothesis-testing-pvalues",
    titleAr:
      "اختبار الفرضيات وقيمة p (Hypothesis Testing and P-Values): دليل ضد ادعاء لا إثبات مطلق",
    titleEn:
      "Hypothesis testing and p-values: evidence against a claim, not absolute proof",
    summaryAr:
      "فرضية صفرية وبديلة، إحصاءة اختبار وقيمة p، مستوى دلالة وأخطاء نوع أول وثانٍ وقوة، تفسيرات خاطئة شائعة، وقرار عملي بحجم أثر.",
    summaryEn:
      "Null and alternative hypotheses, test statistic and p-value, significance level, type I/II errors and power, common misinterpretations, and practical decisions with effect size.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: فترات ثقة النسب وحجم العينة (Confidence Intervals for Proportions and Sample Size): استطلاعات بهامش معلن.",
    ],
    prerequisitesEn: [
      "Previous lesson: Confidence intervals for proportions and sample size: polls with declared margin.",
    ],
    objectivesAr: [
      "صياغة فرضية صفرية وبديلة باتجاه مبرر قبل البيانات.",
      "حساب إحصاءة z وقيمة p لمتوسط أو نسبة.",
      "تمييز خطأ نوع أول وثانٍ وقوة اختبار.",
      "تفسير p صحيحًا ونفي تفسيرات شائعة خاطئة.",
      "ربط دلالة إحصائية بحجم أثر وقرار عملي.",
    ],
    objectivesEn: [
      "State null and alternative with justified direction before data.",
      "Compute z statistic and p-value for mean or proportion.",
      "Distinguish type I/II errors and test power.",
      "Interpret p correctly and reject common misreadings.",
      "Link statistical significance to effect size and practical decision.",
    ],
    explanationAr: [
      "اختبار الفرضيات (Hypothesis Testing) محاكمة ادعاء: فرضية صفرية (Null Hypothesis, H0) وضع قائم أو لا أثر، وبديلة (Alternative, H1) ما نبحث دليلًا له. نفترض H0 مؤقتًا ونسأل: بياناتنا متطرفة كم تحتها؟ اتجاه البديلة يحدد قبل رؤية البيانات وإلا غش إحصائي.",
      "قيمة p (P-Value) احتمال بيانات بهذا التطرف أو أكثر لو صحت H0. صغيرة تعني تعارضًا مع H0 لا احتمال كذبها ولا حجم أثر. مستوى الدلالة (Significance Level, α) عتبة قرار مسبقة غالبًا 0.05: p≤α نرفض H0، وإلا لا نرفضها ولا «نقبلها» إثباتًا.",
      "خطأ نوع أول (Type I Error) رفض H0 صحيحة باحتمال α، ونوع ثانٍ (Type II) إخفاق رفض خاطئة باحتمال β، وقوة (Power) 1−β كشف أثر حقيقي بحجم معين. عينة أكبر وقوة أعلى، وعتبة أشد تخفض أول وترفع ثانٍ غالبًا: مقايضة قرار لا مجانية.",
      "دلالة بلا حجم أثر قد تكون تافهة عمليًا بعينة ضخمة، وأثر كبير غير دال بعينة صغيرة قد يستحق متابعة. تقرير مهني: تقدير وفترة وقيمة p وحجم عينة وتصميم، لا نجمة دلالة وحيدة.",
    ],
    explanationEn: [
      "Hypothesis testing tries a claim: null hypothesis H0 is status quo or no effect; alternative H1 is what we seek evidence for. Assume H0 temporarily and ask: how extreme is our data under it? Alternative direction is set before seeing data, else statistical cheating.",
      "P-value is probability of data this extreme or more if H0 were true. Small means conflict with H0, not probability H0 is false nor effect size. Significance level α is a preset decision threshold, often 0.05: p≤α reject H0; otherwise fail to reject, never 'accept' as proof.",
      "Type I error rejects true H0 with probability α; type II fails to reject false H0 with probability β; power 1−β detects a real effect of stated size. Larger sample raises power; stricter threshold lowers type I and usually raises type II: a decision tradeoff, not free.",
      "Significance without effect size can be practically trivial at huge sample; a large non-significant effect at small sample may deserve follow-up. Professional report: estimate, interval, p-value, sample size, design—not a lone significance star.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "ادعاء متوسط درجات 70 وانحراف 12 وعينة 36 متوسطها 75. إحصاءة z=(75−70)/2=2.5 وقيمة p ثنائية الجانب نحو 0.012: بيانات متطرفة تحت الادعاء، نرفضه عند 0.05.",
            "شرح سطرًا سطرًا: (1) mu0 ادعاء صفري وxbar مشاهدة. (2) se خطأ معياري. (3) z بعد المشاهدة عن الادعاء بأخطاء معيارية. (4) p ضعف ذيل طبيعي قياسي فوق |z| لاختبار ثنائي الجانب. لاحظ p ليست احتمال صحة الادعاء.",
            "غيّر متوسط العينة إلى 72 وتوقع z=1 وp قرب 0.32: لا رفض، ولا إثبات أن الادعاء صحيح.",
          ],
          en: [
            "Claim mean score 70, deviation 12, sample 36 mean 75. Statistic z=(75−70)/2=2.5, two-sided p about 0.012: data extreme under claim; reject at 0.05.",
            "Line by line: (1) mu0 null claim, xbar observation. (2) se standard error. (3) z is observation distance from claim in standard errors. (4) p doubles standard normal tail above |z| for two-sided test. Note p is not probability claim is true.",
            "Change sample mean to 72, predict z=1 and p near 0.32: no rejection, and no proof claim is true.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import NormalDist\nmu0, xbar, sigma, n = 70, 75, 12, 36\nse = sigma / n**0.5\nz = (xbar - mu0) / se\np = 2 * (1 - NormalDist(0, 1).cdf(abs(z)))\nprint("z:", z, "p:", round(p, 4))',
          explanation: {
            ar: "اختبار متوسط بقيمة p ثنائية الجانب.",
            en: "Mean test with two-sided p-value.",
          },
          expectedOutput: "z: 2.5 p: 0.0124",
        },
      },
      {
        title: {
          ar: "محكمة وأخطاء قرار",
          en: "Courtroom and decision errors",
        },
        paragraphs: {
          ar: [
            "H0 براءة متهم: نوع أول إدانة بريء ونوع ثانٍ تبرئة مذنب. نظام عدالة يتشدد ضد الأول فيرفع الثاني حتمًا. اختبار طبي وفحص جودة مقايضات مشابهة بكلف مختلفة؛ α قرار قيمي واقتصادي لا رقم مقدس.",
            "قوة منخفضة تعني دراسة غير حاسمة؛ نتيجة غير دالة منها لا تنفي أثرًا.",
          ],
          en: [
            "H0 defendant innocent: type I convicts innocent, type II acquits guilty. A justice system strict against the first necessarily raises the second. Medical testing and quality inspection are similar tradeoffs with different costs; α is a value and economic decision, not a sacred number.",
            "Low power means an inconclusive study; its non-significant result does not negate an effect.",
          ],
        },
      },
      {
        title: {
          ar: "صيد الدلالة وتعدد الاختبارات",
          en: "Significance hunting and multiple tests",
        },
        paragraphs: {
          ar: [
            "اختبار 20 فرضية عشوائية عند α=0.05 يتوقع واحدة دالة زيفًا. صيد p بتجربة متغيرات وتقسيمات حتى تظهر دلالة (P-Hacking) يفسد العلم. دفاعات: تسجيل مسبق للفرضية والتحليل، تصحيح تعدد، تكرار مستقل، ونشر نتائج صفرية.",
            "قيمة p=0.049 و0.051 ليستا عالمين مختلفين؛ عتبة قرار لا حد طبيعة. اعرض p دقيقة وفترة أثر.",
          ],
          en: [
            "Testing 20 random hypotheses at α=0.05 expects one falsely significant. P-hacking by trying variables and splits until significance appears corrupts science. Defenses: preregister hypothesis and analysis, multiplicity correction, independent replication, publish null results.",
            "P=0.049 and 0.051 are not different worlds; a decision threshold is not a nature boundary. Show exact p and effect interval.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'print("expected false positives in 20 tests:", 20*0.05)\nprint("P(at least one):", round(1-0.95**20, 3))',
          explanation: {
            ar: "إيجابيات كاذبة متوقعة بتعدد اختبارات.",
            en: "Expected false positives under multiple testing.",
          },
          expectedOutput:
            "expected false positives in 20 tests: 1.0\nP(at least one): 0.642",
        },
      },
      {
        title: {
          ar: "قوة وحجم أثر قابل للكشف",
          en: "Power and detectable effect size",
        },
        paragraphs: {
          ar: [
            "قبل دراسة احسب حجم عينة لكشف أثر يهم عمليًا بقوة 80% غالبًا. دراسة صغيرة لا تكشف إلا آثارًا ضخمة، ودلالتها عندئذ مبالغ بحجمها غالبًا (لعنة الفائز). تصميم قوة جزء أخلاقي: لا تعرض مشاركين لدراسة عاجزة.",
            "أثر معياري (Cohen's d) فرق مقسوم انحراف يقارن عبر مقاييس، لكن أهميته العملية بسياق القرار.",
          ],
          en: [
            "Before a study compute sample size to detect a practically important effect, often 80% power. A small study detects only huge effects, and its significance then usually exaggerates size (winner's curse). Power design is ethical: do not expose participants to a helpless study.",
            "Standardized effect (Cohen's d), difference over deviation, compares across scales, but practical importance is decision context.",
          ],
        },
        table: {
          title: {
            ar: "قرار: نتيجة اختبار وماذا تعني؟",
            en: "Decision: test result and meaning?",
          },
          headers: {
            ar: ["الحالة", "القرار", "تنبيه"],
            en: ["Situation", "Decision", "Caution"],
          },
          rows: [
            {
              cellsAr: [
                "p≤α وأثر عملي مهم",
                "ارفض H0 وتصرّف بحذر",
                "تحقق تصميم وتكرار",
              ],
              cellsEn: [
                "p≤α, important effect",
                "Reject H0, act cautiously",
                "Check design and replication",
              ],
            },
            {
              cellsAr: [
                "p≤α وأثر تافه",
                "دلالة بلا أهمية",
                "عينة ضخمة قد تصنعها",
              ],
              cellsEn: [
                "p≤α, trivial effect",
                "Significance without importance",
                "Huge sample can manufacture it",
              ],
            },
            {
              cellsAr: ["p>α وقوة منخفضة", "غير حاسم", "لا تنفِ الأثر"],
              cellsEn: [
                "p>α, low power",
                "Inconclusive",
                "Do not negate effect",
              ],
            },
            {
              cellsAr: [
                "اختبارات كثيرة بلا تصحيح",
                "شك إيجابية كاذبة",
                "سجل مسبق وصحح",
              ],
              cellsEn: [
                "Many tests uncorrected",
                "Suspect false positive",
                "Preregister and correct",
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
          ar: "خطأ: p احتمال صحة H0",
          en: "Mistake: p is probability H0 is true",
        },
        body: {
          ar: "p احتمال بيانات متطرفة بافتراض H0؛ عكس الشرط مغالطة بايز مجددًا.",
          en: "P is probability of extreme data assuming H0; reversing condition is Bayes fallacy again.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: قبول H0 عند p كبيرة",
          en: "Mistake: accepting H0 at large p",
        },
        body: {
          ar: "لا نرفض فقط؛ قوة منخفضة قد تخفي أثرًا حقيقيًا.",
          en: "We only fail to reject; low power may hide a real effect.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: دلالة تساوي أهمية",
          en: "Mistake: significance equals importance",
        },
        body: {
          ar: "أثر 0.1% دال بمليون عينة قد لا يغير قرارًا؛ حجم أثر وفترة واجبان.",
          en: "A 0.1% effect significant at a million may change no decision; effect size and interval required.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: اختبار نسبة تحويل",
          en: "Exercise: conversion proportion test",
        },
        prompt: {
          ar: "ادعاء تحويل 10% وعينة 400 فيها 56 تحويلًا. اختبر ثنائي الجانب عند 0.05.",
          en: "Claimed conversion 10%, sample 400 with 56 conversions. Two-sided test at 0.05.",
        },
        requirements: {
          ar: ["خطأ معياري تحت H0 بجذر 0.1×0.9/400.", "z وقيمة p."],
          en: ["Standard error under H0 sqrt(0.1×0.9/400).", "Z and p-value."],
        },
        hint: {
          ar: "نسبة مشاهدة 14%.",
          en: "Observed proportion 14%.",
        },
        solution: {
          language: "python",
          code: "from statistics import NormalDist\np0, phat, n = 0.10, 56/400, 400\nse = (p0*(1-p0)/n)**0.5\nz = (phat-p0)/se\np = 2*(1-NormalDist(0,1).cdf(abs(z)))\nprint(round(phat,3), round(z,2), round(p,4))",
          explanation: {
            ar: "z نحو 2.67 وp نحو 0.008: رفض ادعاء 10%.",
            en: "Z about 2.67, p about 0.008: reject 10% claim.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: أخطاء محكمة",
          en: "Exercise: courtroom errors",
        },
        prompt: {
          ar: "صنف: إدانة بريء، تبرئة مذنب، رفض دواء فعال في تجربة، اعتماد دواء عديم أثر. بنوعي الخطأ بفرضية صفرية مناسبة.",
          en: "Classify: convicting innocent, acquitting guilty, rejecting effective drug in trial, approving ineffective drug, by error type with suitable null.",
        },
        requirements: {
          ar: ["عرّف H0 لكل سياق.", "نوع أول رفض صفرية صحيحة."],
          en: ["Define H0 per context.", "Type I rejects true null."],
        },
        hint: {
          ar: "براءة وعدم أثر فرضيتان صفريتان.",
          en: "Innocence and no-effect are nulls.",
        },
        solution: {
          language: "python",
          code: 'print("convict innocent: type I")\nprint("acquit guilty: type II")\nprint("reject effective drug (H0 no effect): type II")\nprint("approve ineffective drug: type I")',
          explanation: {
            ar: "تصنيف يعتمد تعريف الفرضية الصفرية وكلفة كل خطأ.",
            en: "Classification depends on null definition and each error's cost.",
          },
        },
      },
    ],
    takeawaysAr: [
      "H0 ادعاء يُختبر وH1 بديل مسبق.",
      "p تطرف بيانات تحت H0 لا صحة H0.",
      "α عتبة قرار ونوعا خطأ مقايضة.",
      "لا رفض لا يعني إثبات صفرية.",
      "دلالة وحجم أثر وقوة معًا.",
    ],
    takeawaysEn: [
      "H0 is tested claim; H1 preset alternative.",
      "P is data extremity under H0, not H0 truth.",
      "α is decision threshold; error types trade off.",
      "Failing to reject does not prove null.",
      "Significance, effect size, power together.",
    ],
    glossary: [
      {
        term: "Null hypothesis",
        termAr: "فرضية صفرية",
        definition: {
          ar: "ادعاء وضع قائم أو لا أثر يُختبر.",
          en: "Status-quo or no-effect claim under test.",
        },
      },
      {
        term: "P-value",
        termAr: "قيمة p",
        definition: {
          ar: "احتمال بيانات بهذا التطرف أو أكثر تحت H0.",
          en: "Probability of data this extreme or more under H0.",
        },
      },
      {
        term: "Type I / II error",
        termAr: "خطأ نوع أول / ثانٍ",
        definition: {
          ar: "رفض صفرية صحيحة أو إخفاق رفض خاطئة.",
          en: "Rejecting true null or failing to reject false null.",
        },
      },
      {
        term: "Power",
        termAr: "قوة اختبار",
        definition: {
          ar: "احتمال كشف أثر حقيقي بحجم محدد.",
          en: "Probability of detecting a real effect of stated size.",
        },
      },
      {
        term: "Effect size",
        termAr: "حجم أثر",
        definition: {
          ar: "مقدار فرق عملي لا مجرد دلالته.",
          en: "Magnitude of practical difference, not just significance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Hypothesis demo: z and p\nfrom statistics import NormalDist\nz = 1.96\nprint("two-sided p at z=1.96:", round(2*(1-NormalDist(0,1).cdf(z)), 4))',
    quiz: [
      {
        questionAr: "p=0.03 تعني بدقة؟",
        questionEn: "P=0.03 means precisely?",
        optionsAr: [
          "بيانات بهذا التطرف احتمالها 3% لو صحت H0",
          "احتمال H0 صحيحة 3%",
          "احتمال البديلة 97%",
          "حجم أثر 3%",
        ],
        optionsEn: [
          "Data this extreme has 3% probability if H0 true",
          "H0 true probability 3%",
          "Alternative probability 97%",
          "Effect size 3%",
        ],
        answer: 0,
        explanationAr: "شرط على H0 لا احتمالها.",
        explanationEn: "Conditional on H0, not its probability.",
      },
      {
        questionAr: "p=0.40 وقوة دراسة 30%. الاستنتاج؟",
        questionEn: "P=0.40 and study power 30%. Conclusion?",
        optionsAr: [
          "H0 مثبتة",
          "غير حاسم؛ لا إثبات لعدم أثر",
          "أثر مؤكد",
          "خطأ نوع أول وقع",
        ],
        optionsEn: [
          "H0 proven",
          "Inconclusive; no proof of no effect",
          "Effect certain",
          "Type I error occurred",
        ],
        answer: 1,
        explanationAr: "قوة منخفضة تخفي آثارًا حقيقية غالبًا.",
        explanationEn: "Low power often hides real effects.",
      },
      {
        questionAr: "α=0.05 يضبط احتمال؟",
        questionEn: "α=0.05 controls probability of?",
        optionsAr: [
          "خطأ نوع ثانٍ دائمًا",
          "صحة البديلة",
          "خطأ نوع أول عند صحة H0",
          "حجم الأثر",
        ],
        optionsEn: [
          "Type II always",
          "Alternative truth",
          "Type I error when H0 true",
          "Effect size",
        ],
        answer: 2,
        explanationAr: "عتبة رفض خاطئ لصفرية صحيحة.",
        explanationEn: "False-rejection threshold for true null.",
      },
      {
        questionAr: "أثر تحويل +0.05 نقطة مئوية وp=0.001 بعينة مليون. قرار؟",
        questionEn:
          "Conversion effect +0.05 percentage points, p=0.001 at a million sample. Decision?",
        optionsAr: [
          "إطلاق فوري حتمًا",
          "تجاهل لأن p صغيرة",
          "أثر ضخم حتمًا",
          "دال لكنه قد يكون تافهًا عمليًا؛ قارن كلفة ومنفعة",
        ],
        optionsEn: [
          "Immediate launch necessarily",
          "Ignore because p small",
          "Necessarily huge effect",
          "Significant but may be practically trivial; compare cost and benefit",
        ],
        answer: 3,
        explanationAr: "الدلالة ليست أهمية عملية.",
        explanationEn: "Significance is not practical importance.",
      },
    ],
  },
  {
    slug: "t-tests-chi-square-anova",
    titleAr:
      "اختبارات t ومربع كاي وتحليل التباين (t-Tests, Chi-Square and ANOVA): اختيار الاختبار بسؤال البيانات",
    titleEn:
      "t-tests, chi-square, and ANOVA: choosing the test by the data question",
    summaryAr:
      "t لعينة ومجموعتين ومزدوج، مربع كاي لاستقلال فئات وجداول توافق، تحليل تباين لمقارنة متوسطات كثيرة، افتراضات كل اختبار وبدائل لا معلمية.",
    summaryEn:
      "One-sample, two-sample, and paired t, chi-square for categorical independence and contingency tables, ANOVA for many means, each test's assumptions and nonparametric alternatives.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/introductory-statistics-2e",
    prerequisitesAr: [
      "الدرس السابق: اختبار الفرضيات وقيمة p (Hypothesis Testing and P-Values): دليل ضد ادعاء لا إثبات مطلق.",
    ],
    prerequisitesEn: [
      "Previous lesson: Hypothesis testing and p-values: evidence against a claim, not absolute proof.",
    ],
    objectivesAr: [
      "اختيار اختبار بحسب نوع متغير وعدد مجموعات واقتران.",
      "حساب t مزدوج ومستقل وتفسير فترة فرق.",
      "بناء جدول توافق ومتوقع مربع كاي ودرجات حرية.",
      "شرح ANOVA وF ولماذا لا اختبارات t متكررة.",
      "فحص افتراضات واختيار بديل لا معلمي عند الحاجة.",
    ],
    objectivesEn: [
      "Choose test by variable type, group count, and pairing.",
      "Compute paired and independent t and interpret difference interval.",
      "Build contingency table, chi-square expected counts, degrees of freedom.",
      "Explain ANOVA and F and why not repeated t-tests.",
      "Check assumptions and choose nonparametric alternative when needed.",
    ],
    explanationAr: [
      "سؤال البيانات يختار الاختبار: متوسط مجموعة مقابل قيمة؟ t عينة واحدة. مجموعتان مستقلتان؟ t مستقل (ويلش غالبًا بتباينين مختلفين). قياسان لنفس الأفراد قبل/بعد؟ t مزدوج على الفروق يلغي تباين الأفراد ويزيد قوة. فئات وجدول؟ مربع كاي. متوسطات ثلاث مجموعات فأكثر؟ تحليل تباين.",
      "مربع كاي (Chi-Square) يقارن مشاهد بمتوقع تحت استقلال: Σ(مشاهد−متوقع)²/متوقع، ودرجات حرية (صفوف−1)(أعمدة−1). متوقعات صغيرة تضعف تقريبه. يقول ارتباطًا لا سببية ولا اتجاهًا وحده؛ نسب صفوف تكمل القصة.",
      "تحليل التباين (ANOVA) يختبر تساوي متوسطات كثيرة بنسبة تباين بين مجموعات إلى داخلها F. اختبارات t متكررة تضخم خطأ نوع أول. ANOVA دال يعني فرقًا ما في مكان ما، ومقارنات بعدية مضبوطة تحدد أين.",
      "افتراضات: استقلال دائمًا، طبيعية تقريبية أو عينات كافية للمتوسطات، تجانس تباين لبعض الصيغ. بدائل لا معلمية (Nonparametric) رتبية عند التواء شديد أو ترتيبي: مان-ويتني وويلكوكسون وكروسكال. الاختبار الصحيح بسؤال وتصميم لا بعاده برنامج.",
    ],
    explanationEn: [
      "Data question chooses test: one group mean versus value? One-sample t. Two independent groups? Independent t (Welch usually, unequal variances). Two measures on same individuals before/after? Paired t on differences removes individual variation and gains power. Categories and table? Chi-square. Three or more group means? ANOVA.",
      "Chi-square compares observed with expected under independence: Σ(observed−expected)²/expected, degrees of freedom (rows−1)(columns−1). Small expected counts weaken approximation. It signals association, not causation or direction alone; row proportions complete the story.",
      "ANOVA tests equality of many means by ratio of between-group to within-group variance, F. Repeated t-tests inflate type I error. Significant ANOVA means some difference somewhere; controlled post-hoc comparisons locate it.",
      "Assumptions: independence always, approximate normality or sufficient samples for means, variance homogeneity for some forms. Nonparametric rank alternatives under strong skew or ordinal data: Mann-Whitney, Wilcoxon, Kruskal. Right test follows question and design, not software habit.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "درجات 8 طلاب قبل تدريب وبعده: فروقهم موجبة غالبًا. t مزدوج على الفروق يختبر متوسط فرق صفر، والبرنامج يحسب إحصاءته يدويًا.",
            "شرح سطرًا سطرًا: (1) before وafter قائمتا قياسين لنفس الطلاب بالترتيب. (2) diffs فروق بعد ناقص قبل لكل طالب. (3) متوسط فروق وانحرافها وخطؤها المعياري. (4) t متوسط فرق ÷ خطئه؛ قيمة كبيرة تعني فرقًا ثابت الاتجاه نسبة تذبذبه. قارن بجدول t درجات 7.",
            "بدّل ترتيب after عشوائيًا ولاحظ انهيار الاقتران: التصميم المزدوج معلومة لا ترتيب قائمة.",
          ],
          en: [
            "Scores of 8 students before and after training: differences mostly positive. Paired t on differences tests zero mean difference; program computes its statistic manually.",
            "Line by line: (1) before and after are two measurements of same students in order. (2) diffs are after minus before per student. (3) mean difference, its deviation, standard error. (4) t is mean difference over its error; large means consistent-direction difference relative to fluctuation. Compare t table with 7 degrees.",
            "Shuffle after order and watch pairing collapse: paired design is information, not list order.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'from statistics import mean, stdev\nbefore = [60, 65, 70, 55, 80, 72, 68, 74]\nafter  = [68, 70, 78, 60, 84, 79, 75, 80]\ndiffs = [a-b for a, b in zip(after, before)]\nt = mean(diffs) / (stdev(diffs) / len(diffs)**0.5)\nprint("diffs:", diffs)\nprint("mean diff:", mean(diffs), "t:", round(t, 2))',
          explanation: {
            ar: "t مزدوج لفروق قبل وبعد.",
            en: "Paired t for before-after differences.",
          },
          expectedOutput:
            "diffs: [8, 5, 8, 5, 4, 7, 7, 6]\nmean diff: 6.25 t: 11.88",
        },
      },
      {
        title: {
          ar: "مربع كاي: قناة وشراء",
          en: "Chi-square: channel and purchase",
        },
        paragraphs: {
          ar: [
            "جدول قناتين وشراء/لا: بريد 40/60 واجتماعي 25/75 من كل 100. تحت استقلال متوقع شراء كل قناة 32.5. مربع كاي يجمع انحرافات الخلايا الأربع ودرجات حرية 1؛ قيمة قرب 5.13 وp قرب 0.024. نسب شراء 40% مقابل 25% اتجاه وحجم.",
            "قناة لم تُعين عشوائيًا غالبًا؛ ارتباط قد يعكس جمهورًا مختلفًا لا أثر قناة سببي.",
          ],
          en: [
            "Table of two channels and buy/not: email 40/60, social 25/75 per 100. Under independence expected buys per channel 32.5. Chi-square sums four cell deviations, df 1; value near 5.13, p near 0.024. Buy rates 40% versus 25% give direction and size.",
            "Channel usually not randomly assigned; association may reflect different audiences, not causal channel effect.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'obs = [[40, 60], [25, 75]]\nrow = [sum(r) for r in obs]\ncol = [obs[0][j]+obs[1][j] for j in range(2)]\ntotal = sum(row)\nchi2 = sum((obs[i][j]-row[i]*col[j]/total)**2/(row[i]*col[j]/total) for i in range(2) for j in range(2))\nprint("chi2:", round(chi2, 2), "df: 1")',
          explanation: {
            ar: "مربع كاي جدول توافق 2×2.",
            en: "Chi-square for 2×2 contingency table.",
          },
          expectedOutput: "chi2: 5.13 df: 1",
        },
      },
      {
        title: {
          ar: "ANOVA: ثلاث طرق تدريس",
          en: "ANOVA: three teaching methods",
        },
        paragraphs: {
          ar: [
            "متوسطات ثلاث طرق 70 و75 و80 وانحراف داخل كل 10 وأحجام 30: تباين بين أكبر من داخل فيرفض F تساوي الكل غالبًا. لا يعني كل زوج مختلف؛ مقارنات بعدية بتصحيح تحدد الفروق وفتراتها.",
            "تصميم عشوائي لطلاب على طرق يعطي سببية أقوى من فصول قائمة مختلفة أصلًا.",
          ],
          en: [
            "Three method means 70, 75, 80, within deviation 10, sizes 30: between variance exceeds within so F likely rejects all equal. It does not mean every pair differs; corrected post-hoc comparisons locate differences and intervals.",
            "Randomly assigning students to methods gives stronger causality than pre-existing different classes.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'means = [70, 75, 80]\ngrand = sum(means)/3\nss_between = 30*sum((m-grand)**2 for m in means)\nms_between = ss_between/2\nms_within = 10**2\nprint("F:", ms_between/ms_within)',
          explanation: {
            ar: "F تحليل تباين من متوسطات وتباين داخل.",
            en: "ANOVA F from means and within variance.",
          },
          expectedOutput: "F: 7.5",
        },
      },
      {
        title: {
          ar: "اختيار بديل لا معلمي",
          en: "Choosing a nonparametric alternative",
        },
        paragraphs: {
          ar: [
            "أزمنة انتظار ملتوية بشدة وعينات صغيرة: مقارنة وسيطات برتب مان-ويتني أصدق من t متوسطات يهيمن عليها شاذ. لكنها تختبر توزيعات/رتب لا متوسطًا بالضبط؛ صرّح بسؤالك. تحويل لوغاريتمي قد يعيد t لبيانات موجبة ملتوية.",
            "لا اختبار ينقذ اعتمادًا بين مشاهدات أو انحياز اختيار.",
          ],
          en: [
            "Strongly skewed waiting times, small samples: rank-based Mann-Whitney median comparison honester than means t dominated by outliers. But it tests distributions/ranks, not exactly means; declare your question. Log transform may restore t for positive skewed data.",
            "No test rescues dependent observations or selection bias.",
          ],
        },
        table: {
          title: {
            ar: "قرار: أي اختبار لهذا التصميم؟",
            en: "Decision: which test for this design?",
          },
          headers: {
            ar: ["التصميم", "الاختبار", "ملاحظة"],
            en: ["Design", "Test", "Note"],
          },
          rows: [
            {
              cellsAr: ["قبل/بعد نفس أفراد", "t مزدوج على فروق", "اقتران قوة"],
              cellsEn: [
                "Before/after same individuals",
                "Paired t on differences",
                "Pairing is power",
              ],
            },
            {
              cellsAr: [
                "مجموعتان مستقلتان متوسط",
                "t مستقل ويلش",
                "تباينان مختلفان غالبًا",
              ],
              cellsEn: [
                "Two independent group means",
                "Independent Welch t",
                "Usually unequal variances",
              ],
            },
            {
              cellsAr: [
                "فئتان وجدول توافق",
                "مربع كاي استقلال",
                "متوقعات كافية",
              ],
              cellsEn: [
                "Two categorical, contingency table",
                "Chi-square independence",
                "Adequate expected counts",
              ],
            },
            {
              cellsAr: [
                "ثلاث متوسطات فأكثر",
                "ANOVA ثم بعدي مضبوط",
                "لا t متكرر",
              ],
              cellsEn: [
                "Three or more means",
                "ANOVA then controlled post-hoc",
                "No repeated t",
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
          ar: "خطأ: t مستقل لبيانات مزدوجة",
          en: "Mistake: independent t for paired data",
        },
        body: {
          ar: "يهدر اقترانًا ويضعف قوة؛ فروق الأفراد وحدة التحليل.",
          en: "Wastes pairing and weakens power; individual differences are analysis unit.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اختبارات t لكل زوج بلا تصحيح",
          en: "Mistake: t-tests for every pair uncorrected",
        },
        body: {
          ar: "تضخم إيجابيات كاذبة؛ ANOVA وبعدي مضبوط.",
          en: "Inflates false positives; ANOVA and controlled post-hoc.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مربع كاي سببية",
          en: "Mistake: chi-square as causation",
        },
        body: {
          ar: "ارتباط جدول رصدي قد يكون خلطًا؛ تصميم عشوائي للسببية.",
          en: "Observational table association may be confounding; randomization for causation.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: t مجموعتين بفترة فرق",
          en: "Exercise: two-group t with difference interval",
        },
        prompt: {
          ar: "مجموعة أ متوسط 80 انحراف 10 عدد 25، وب متوسط 74 انحراف 12 عدد 25. خطأ فرق وإحصاءة t تقريبية؟",
          en: "Group A mean 80 sd 10 n 25; B mean 74 sd 12 n 25. Difference standard error and approximate t?",
        },
        requirements: {
          ar: ["ويلش: جذر s1²/n1+s2²/n2.", "فرق 6 على خطئه."],
          en: ["Welch: sqrt(s1²/n1+s2²/n2).", "Difference 6 over its error."],
        },
        hint: {
          ar: "جذر 4+5.76.",
          en: "sqrt(4+5.76).",
        },
        solution: {
          language: "python",
          code: "se = (10**2/25 + 12**2/25) ** 0.5\nprint(round(se,2), round(6/se,2))",
          explanation: {
            ar: "خطأ نحو 3.12 وt نحو 1.92: حدي الدلالة.",
            en: "SE about 3.12, t about 1.92: borderline significance.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: متوقع مربع كاي",
          en: "Exercise: chi-square expected counts",
        },
        prompt: {
          ar: "جدول صفاه 100 و100 وعموداه 65 و135. متوقع كل خلية تحت استقلال؟",
          en: "Table rows 100 and 100, columns 65 and 135. Expected each cell under independence?",
        },
        requirements: {
          ar: ["صف×عمود÷مجموع.", "مجموع 200."],
          en: ["Row×column/total.", "Total 200."],
        },
        hint: {
          ar: "100×65/200 و100×135/200.",
          en: "100×65/200 and 100×135/200.",
        },
        solution: {
          language: "python",
          code: "for col in [65, 135]:\n    print(100*col/200)",
          explanation: {
            ar: "32.5 و67.5 لكل صف.",
            en: "32.5 and 67.5 per row.",
          },
        },
      },
    ],
    takeawaysAr: [
      "التصميم يختار الاختبار.",
      "المزدوج يحلل فروق أفراد.",
      "مربع كاي ارتباط فئات بمتوقعات.",
      "ANOVA يمنع تضخم t متكرر.",
      "افتراضات وبدائل رتبية عند التواء.",
    ],
    takeawaysEn: [
      "Design chooses the test.",
      "Paired analyzes individual differences.",
      "Chi-square associates categories via expected counts.",
      "ANOVA prevents repeated-t inflation.",
      "Assumptions and rank alternatives under skew.",
    ],
    glossary: [
      {
        term: "Paired t-test",
        termAr: "اختبار t مزدوج",
        definition: {
          ar: "اختبار متوسط فروق قياسين لنفس الأفراد.",
          en: "Test of mean differences for same individuals.",
        },
      },
      {
        term: "Chi-square test",
        termAr: "اختبار مربع كاي",
        definition: {
          ar: "مقارنة مشاهد بمتوقع تحت استقلال فئات.",
          en: "Comparing observed with expected under categorical independence.",
        },
      },
      {
        term: "ANOVA",
        termAr: "تحليل التباين",
        definition: {
          ar: "اختبار تساوي متوسطات مجموعات كثيرة بنسبة F.",
          en: "Testing equality of many group means by F ratio.",
        },
      },
      {
        term: "Nonparametric test",
        termAr: "اختبار لا معلمي",
        definition: {
          ar: "اختبار رتبي بافتراضات توزيع أخف.",
          en: "Rank test with lighter distribution assumptions.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: '# Sanad Academy — Tests demo: chi-square expected counts\nobs = [[40,60],[25,75]]\nprint("buy rates:", 40/100, 25/100)\nprint("expected buys per channel:", 100*65/200)',
    quiz: [
      {
        questionAr: "قياس ضغط قبل دواء وبعده لنفس مرضى. الاختبار؟",
        questionEn: "Blood pressure before/after drug, same patients. Test?",
        optionsAr: [
          "t مستقل",
          "t مزدوج على فروق",
          "مربع كاي",
          "ANOVA ثلاث مجموعات",
        ],
        optionsEn: [
          "Independent t",
          "Paired t on differences",
          "Chi-square",
          "Three-group ANOVA",
        ],
        answer: 1,
        explanationAr: "اقتران أفراد يلغي تباينهم الأساسي.",
        explanationEn: "Individual pairing removes baseline variation.",
      },
      {
        questionAr: "جدول 3×4 مربع كاي درجات حريته؟",
        questionEn: "3×4 chi-square table degrees of freedom?",
        optionsAr: ["12", "7", "6", "2"],
        optionsEn: ["12", "7", "6", "2"],
        answer: 2,
        explanationAr: "(3−1)(4−1)=6.",
        explanationEn: "(3−1)(4−1)=6.",
      },
      {
        questionAr: "ANOVA دال يعني؟",
        questionEn: "Significant ANOVA means?",
        optionsAr: [
          "كل الأزواج مختلفة",
          "سببية مؤكدة",
          "تباينات متساوية",
          "متوسط واحد على الأقل يختلف؛ بعدي يحدد أين",
        ],
        optionsEn: [
          "All pairs differ",
          "Causation certain",
          "Variances equal",
          "At least one mean differs; post-hoc locates where",
        ],
        answer: 3,
        explanationAr: "اختبار شامل لا مقارنات زوجية.",
        explanationEn: "Omnibus test, not pairwise comparisons.",
      },
      {
        questionAr: "أزمنة ملتوية بشدة عينات صغيرة مقارنة مجموعتين؟",
        questionEn: "Strongly skewed times, small samples, two groups?",
        optionsAr: [
          "بديل رتبي كمان-ويتني أو تحويل مبرر",
          "t دائمًا بلا فحص",
          "مربع كاي متوسطات",
          "حذف شاذ صامتًا",
        ],
        optionsEn: [
          "Rank alternative like Mann-Whitney or justified transform",
          "Always t unchecked",
          "Chi-square of means",
          "Silently delete outliers",
        ],
        answer: 0,
        explanationAr: "افتراض طبيعية هش وشاذ يهيمن.",
        explanationEn: "Normality fragile, outliers dominate.",
      },
    ],
  },
];
