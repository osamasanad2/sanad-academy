import type { CourseLesson } from "@/data/course-types";

export const calculusUnit2Part2Lessons: CourseLesson[] = [
  {
    slug: "integral-applications-area-volume",
    titleAr:
      "تطبيقات تكامل: مساحة وحجم ومتوسط وشغل (Integral Applications: Area, Volume, Average and Work)",
    titleEn: "Integral applications: area, volume, average, and work",
    summaryAr:
      "مساحة بين منحنيين بتقسيم تقاطعات، حجم دوران بأقراص وحلقات، متوسط قيمة، شغل قوة متغيرة وتراكم اقتصادي، ونمذجة شرائح عامة.",
    summaryEn:
      "Area between curves splitting intersections, volume of revolution by disks and washers, average value, variable-force work and economic accumulation, and general slice modeling.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: تكامل بالتعويض وبالتجزئة (Integration by Substitution and Parts): سلسلة وضرب معكوسان.",
    ],
    prerequisitesEn: [
      "Previous lesson: Integration by substitution and parts: chain and product reversed.",
    ],
    objectivesAr: [
      "حساب مساحة بين منحنيين بأعلى ناقص أسفل وتقسيم.",
      "بناء حجم دوران بأقراص وحلقات من شريحة.",
      "حساب متوسط قيمة وتفسيره بوحدات.",
      "حساب شغل قوة متغيرة وتراكم معدل اقتصادي.",
      "نمذجة كمية بشرائح صغيرة وتكاملها بحدود صحيحة.",
    ],
    objectivesEn: [
      "Compute area between curves top minus bottom with splitting.",
      "Build revolution volume by disks and washers from slice.",
      "Compute average value and interpret units.",
      "Compute variable-force work and economic rate accumulation.",
      "Model quantity by small slices and integrate correct bounds.",
    ],
    explanationAr: [
      "مساحة بين منحنيين ∫(أعلى−أسفل)dx على فترة ترتيب ثابت؛ تقاطعات تقسم حيث يتبادل أعلى. بالنسبة y شرائح أفقية ∫(يمين−يسار)dy أحيانًا أبسط. رسم وتقاطعات قبل تكامل.",
      "حجم دوران حول محور بأقراص (Disk Method): شريحة قرص نصف قطره R(x) وحجمها πR²dx، تكاملها حجم. فراغ داخلي حلقات (Washer) π(R²−r²)dx. محور غير x يعدل نصف قطر بمسافة منحنى لمحور.",
      "شغل (Work) قوة متغيرة ∫F(x)dx تراكم قوة في مسافة، ومتوسط قيمة تكامل على طول، وفائض مستهلك مساحة بين طلب وسعر. كل تطبيق شريحة صغيرة كمية تقريبية ثم نهاية تكامل.",
      "نمذجة شرائح: اختر متغير تقسيم، عبر كمية شريحة بدلالته، حدودًا من هندسة/سياق، كامل وتحقق وحدات وحجم معقول. صيغة محفوظة بلا شريحة تنهار عند محور أو شكل جديد.",
    ],
    explanationEn: [
      "Area between curves ∫(top−bottom)dx on fixed-order interval; intersections split where top swaps. With respect to y horizontal slices ∫(right−left)dy sometimes simpler. Graph and intersections before integral.",
      "Revolution volume around axis by disks: slice disk radius R(x), volume πR²dx, integrate. Inner void washers π(R²−r²)dx. Non-x axis adjusts radius by curve-to-axis distance.",
      "Work variable force ∫F(x)dx accumulates force over distance; average value integral over length; consumer surplus area between demand and price. Every application small slice approximate quantity then integral limit.",
      "Slice modeling: choose partition variable, express slice quantity in it, bounds from geometry/context, integrate, check units and reasonable size. Memorized formula without slice collapses at new axis or shape.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "مساحة بين y=x وy=x² من 0 إلى1: خط أعلى من قطع داخل فترة، تكامل x−x² يساوي 1/2−1/3=1/6. تقاطعان عند صفر وواحد حدود طبيعية.",
            "شرح سطرًا سطرًا: (1) دالة فرق أعلى ناقص أسفل. (2) ريمان شرائح يقرب مساحة. (3) صيغة دقيقة 1/6. (4) مقارنة تقارب. رسم يحدد أعلى قبل جبر؛ عكس فرق يعطي سالبًا ينذر.",
            "اسأل مساحة بينهما من 1 إلى2: قطع أعلى بعد تقاطع، فرق ينعكس. تقسيم عند تقاطع واجب.",
          ],
          en: [
            "Area between y=x and y=x² 0 to1: line above parabola inside interval, integral x−x² equals 1/2−1/3=1/6. Intersections at zero and one natural bounds.",
            "Line by line: (1) top-minus-bottom difference function. (2) Riemann slices approximate area. (3) exact formula 1/6. (4) compare convergence. Graph determines top before algebra; reversed difference gives negative warning.",
            "Ask area between them 1 to2: parabola above after intersection, difference reverses. Splitting at intersection required.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "n = 10000\ndx = 1/n\napprox = sum(((i*dx) - (i*dx)**2) * dx for i in range(n))\nprint(round(approx, 5), round(1/6, 5))",
          explanation: {
            ar: "مساحة بين منحنيين بشرائح ودقيق.",
            en: "Area between curves by slices and exact.",
          },
          expectedOutput: "0.16667 0.16667",
        },
      },
      {
        title: {
          ar: "حجم دوران بأقراص وحلقات",
          en: "Revolution volume disks and washers",
        },
        paragraphs: {
          ar: [
            "دوران y=√x حول x من 0 إلى4: أقراص نصف قطر √x وحجم π∫x dx=8π. منطقة بين منحنى ومحور فراغها حلقة خارجي وداخلي. ارسم شريحة عمودية على محور دوران لتقرأ نصف قطر.",
            "قشرات أسطوانية شرائح موازية محور بديل عندما أقراص تعقد حل x بدلالة y.",
          ],
          en: [
            "Rotating y=√x around x 0 to4: disks radius √x, volume π∫x dx=8π. Region between curve and axis void is washer outer and inner. Draw slice perpendicular to rotation axis to read radius.",
            "Cylindrical shells parallel slices alternative when disks complicate solving x in y.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(round(8*math.pi,3))",
          explanation: {
            ar: "حجم دوران جذر بأقراص.",
            en: "Root revolution volume by disks.",
          },
          expectedOutput: "25.133",
        },
      },
      {
        title: {
          ar: "شغل نابض وقوة متغيرة",
          en: "Spring work and variable force",
        },
        paragraphs: {
          ar: [
            "قانون هوك F=kx شغل تمديد من 0 إلى0.2 بk=100 هو ∫100x dx=2 جول. قوة ثابتة شغلها ضرب بسيط ومتغيرة تكامل شرائح. وحدات نيوتن متر جول تتحقق.",
            "رفع سائل متغير العمق شرائح أفقية وزن ومسافة لكل شريحة؛ نموذج شرائح عام.",
          ],
          en: [
            "Hooke law F=kx work stretching 0 to0.2 with k=100 is ∫100x dx=2 joules. Constant force work simple product; variable integrates slices. Newton-meter joule units check.",
            "Pumping variable-depth liquid horizontal slices weight and distance each; general slice model.",
          ],
        },
        code: {
          language: "python",
          snippet: "k=100\nprint(0.5*k*0.2**2)",
          explanation: {
            ar: "شغل نابض بتكامل قوة خطية.",
            en: "Spring work integrating linear force.",
          },
          expectedOutput: "2.0000000000000004",
        },
      },
      {
        title: {
          ar: "فائض وتراكم اقتصادي",
          en: "Surplus and economic accumulation",
        },
        paragraphs: {
          ar: [
            "طلب p=20−q وسعر توازن 12 عند q=8: فائض مستهلك مساحة مثلث/تكامل (20−q−12) من0 إلى8 يساوي32. تراكم إيراد حدي إلى إيراد كلي تكامل مشتقة عكسية بثابت.",
            "خصم زمني وقيمة حالية تكامل تدفق مضروب عامل خصم أسي؛ اقتصاد رياضي بتكامل.",
          ],
          en: [
            "Demand p=20−q, equilibrium price 12 at q=8: consumer surplus triangle/integral (20−q−12) 0 to8 equals32. Marginal revenue accumulation to total revenue integrates antiderivative with constant.",
            "Time discounting and present value integrate flow times exponential discount factor; mathematical economics by integral.",
          ],
        },
        code: {
          language: "python",
          snippet: "def F(q): return 8*q-q*q/2\nprint(F(8)-F(0))",
          explanation: {
            ar: "فائض مستهلك بتكامل طلب ناقص سعر.",
            en: "Consumer surplus integrating demand minus price.",
          },
          expectedOutput: "32.0",
        },
        table: {
          title: {
            ar: "قرار: شريحة تطبيق بأي اتجاه؟",
            en: "Decision: application slice which direction?",
          },
          headers: {
            ar: ["الكمية", "شريحة", "صيغة"],
            en: ["Quantity", "Slice", "Formula"],
          },
          rows: [
            {
              cellsAr: [
                "مساحة بين منحنيين",
                "عمودية أعلى−أسفل",
                "∫(top−bottom)dx",
              ],
              cellsEn: [
                "Area between curves",
                "Vertical top−bottom",
                "∫(top−bottom)dx",
              ],
            },
            {
              cellsAr: ["حجم دوران حول x", "قرص عمودي", "π∫R²dx"],
              cellsEn: ["Revolution around x", "Perpendicular disk", "π∫R²dx"],
            },
            {
              cellsAr: ["فراغ داخلي دوران", "حلقة", "π∫(R²−r²)dx"],
              cellsEn: ["Revolution inner void", "Washer", "π∫(R²−r²)dx"],
            },
            {
              cellsAr: ["شغل قوة متغيرة", "قوة في مسافة صغيرة", "∫F(x)dx"],
              cellsEn: [
                "Variable-force work",
                "Force times small distance",
                "∫F(x)dx",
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
          ar: "خطأ: أعلى وأسفل بلا رسم وتقاطعات",
          en: "Mistake: top/bottom without graph and intersections",
        },
        body: {
          ar: "ترتيب يتبادل عند تقاطع؛ قسم فترة أو قيمة مطلقة فرق.",
          en: "Order swaps at intersection; split interval or absolute difference.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نصف قطر دوران قيمة y دائمًا",
          en: "Mistake: revolution radius always y value",
        },
        body: {
          ar: "محور غير x أو منطقة لا تلامسه يعدل نصف قطر بمسافة.",
          en: "Non-x axis or region not touching it adjusts radius by distance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: مساحة سالبة أو حجم سالب",
          en: "Mistake: negative area or volume",
        },
        body: {
          ar: "إشارة سالبة تنذر فرقًا معكوسًا أو حدودًا مقلوبة؛ هندسة موجبة.",
          en: "Negative sign warns reversed difference or bounds; geometry positive.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مساحة بين قطع وخط",
          en: "Exercise: area parabola and line",
        },
        prompt: {
          ar: "مساحة بين y=2x وy=x² من 0 إلى2؟",
          en: "Area between y=2x and y=x² 0 to2?",
        },
        requirements: {
          ar: ["خط أعلى داخل فترة.", "تكامل فرق."],
          en: ["Line top inside interval.", "Integrate difference."],
        },
        hint: {
          ar: "∫(2x−x²)=4−8/3.",
          en: "∫(2x−x²)=4−8/3.",
        },
        solution: {
          language: "python",
          code: "def F(x): return x*x-x**3/3\nprint(round(F(2)-F(0),3))",
          explanation: {
            ar: "مساحة 4/3 تقريبًا 1.333.",
            en: "Area 4/3 about 1.333.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حجم مخروط بأقراص",
          en: "Exercise: cone volume by disks",
        },
        prompt: {
          ar: "دوران y=x حول x من0 إلى3 حجم؟ وقارن صيغة مخروط.",
          en: "Rotating y=x around x 0 to3 volume? Compare cone formula.",
        },
        requirements: {
          ar: ["π∫x²dx.", "مخروط نصف قطر3 ارتفاع3."],
          en: ["π∫x²dx.", "Cone radius3 height3."],
        },
        hint: {
          ar: "π×9=9π وصيغة ثلث قاعدة ارتفاع.",
          en: "π×9=9π, one-third base height formula.",
        },
        solution: {
          language: "python",
          code: "import math\nprint(round(math.pi*9,3), round((1/3)*math.pi*9*3,3))",
          explanation: {
            ar: "حجم 9π يطابق مخروطًا.",
            en: "Volume 9π matches cone.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مساحة أعلى ناقص أسفل وتقسيم تقاطع.",
      "حجم أقراص وحلقات شرائح عمودية.",
      "شغل وتراكم تكامل معدل في متغير.",
      "شريحة صغيرة نموذج كل تطبيق.",
      "وحدات وحجم معقول فحص أخير.",
    ],
    takeawaysEn: [
      "Area top minus bottom, split intersections.",
      "Volume disks/washers perpendicular slices.",
      "Work and accumulation integrate rate over variable.",
      "Small slice models every application.",
      "Units and reasonable size final check.",
    ],
    glossary: [
      {
        term: "Area between curves",
        termAr: "مساحة بين منحنيين",
        definition: {
          ar: "تكامل أعلى ناقص أسفل على فترة.",
          en: "Integral top minus bottom over interval.",
        },
      },
      {
        term: "Disk method",
        termAr: "طريقة أقراص",
        definition: {
          ar: "حجم دوران شرائح قرصية πR²dx.",
          en: "Revolution volume disk slices πR²dx.",
        },
      },
      {
        term: "Washer method",
        termAr: "طريقة حلقات",
        definition: {
          ar: "حجم دوران بفراغ خارجي ناقص داخلي.",
          en: "Revolution volume outer minus inner void.",
        },
      },
      {
        term: "Work",
        termAr: "شغل",
        definition: {
          ar: "تكامل قوة متغيرة على مسافة.",
          en: "Integral variable force over distance.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Area demo: between curves\ndef F(x): return x*x/2-x**3/3\nprint(round(F(1)-F(0),4))",
    quiz: [
      {
        questionAr: "مساحة بين y=x وy=x² من0 إلى1؟",
        questionEn: "Area between y=x and y=x² 0 to1?",
        optionsAr: ["1/2", "1/3", "5/6", "1/6"],
        optionsEn: ["1/2", "1/3", "5/6", "1/6"],
        answer: 3,
        explanationAr: "تكامل x−x² يساوي 1/2−1/3.",
        explanationEn: "Integral x−x² equals 1/2−1/3.",
      },
      {
        questionAr: "حجم دوران y=2 حول x من0 إلى3؟",
        questionEn: "Revolution y=2 around x 0 to3 volume?",
        optionsAr: ["12π أسطوانة", "6π", "4π", "36π"],
        optionsEn: ["12π cylinder", "6π", "4π", "36π"],
        answer: 0,
        explanationAr: "π×4×3=12π.",
        explanationEn: "π×4×3=12π.",
      },
      {
        questionAr: "شريحة حلقة حجمها؟",
        questionEn: "Washer slice volume?",
        optionsAr: ["π(R−r)²dx", "π(R²−r²)dx", "2πRdx", "(R²−r²)dx"],
        optionsEn: ["π(R−r)²dx", "π(R²−r²)dx", "2πRdx", "(R²−r²)dx"],
        answer: 1,
        explanationAr: "مساحة حلقة في سماكة شريحة.",
        explanationEn: "Annulus area times slice thickness.",
      },
      {
        questionAr: "شغل قوة متغيرة F(x) من a إلى b؟",
        questionEn: "Variable force work F(x) a to b?",
        optionsAr: [
          "F(b)−F(a)",
          "F'(b)",
          "∫_a^b F(x)dx",
          "متوسط قوة فقط بلا مسافة",
        ],
        optionsEn: [
          "F(b)−F(a)",
          "F'(b)",
          "∫_a^b F(x)dx",
          "Average force only no distance",
        ],
        answer: 2,
        explanationAr: "تراكم قوة في مسافات صغيرة.",
        explanationEn: "Accumulate force over small distances.",
      },
    ],
  },
  {
    slug: "improper-integrals-lhopital",
    titleAr:
      "تكاملات غير حقيقية وقاعدة لوبيتال (Improper Integrals and L'Hôpital's Rule): لا نهاية بحدود منضبطة",
    titleEn:
      "Improper integrals and L'Hôpital's rule: infinity with disciplined limits",
    summaryAr:
      "تكامل على فترة لا نهائية أو دالة منفجرة كنهاية، تقارب وتباعد p-series تكاملي، مقارنة تكاملات، لوبيتال لصور 0/0 و∞/∞ وشروطها، واحتمال كثافة ذيل.",
    summaryEn:
      "Integral over infinite interval or exploding function as limit, convergence and divergence p-integral, integral comparison, L'Hôpital for 0/0 and ∞/∞, and probability density tails.",
    duration: "95 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: تطبيقات تكامل: مساحة وحجم ومتوسط وشغل (Integral Applications: Area, Volume, Average and Work).",
    ],
    prerequisitesEn: [
      "Previous lesson: Integral applications: area, volume, average, and work.",
    ],
    objectivesAr: [
      "تعريف تكامل غير حقيقي كنهاية تكامل محدد.",
      "حكم تقارب ∫_1^∞ dx/x^p بحسب p.",
      "فحص انفجار عند نقطة داخلية وتقسيم فترة.",
      "تطبيق لوبيتال بشروط صورة غير معينة واشتقاق منفصل.",
      "ربط ذيل كثافة احتمال بتقارب تكامل.",
    ],
    objectivesEn: [
      "Define improper integral as definite integral limit.",
      "Judge convergence ∫_1^∞ dx/x^p by p.",
      "Inspect explosion at interior point and split interval.",
      "Apply L'Hôpital under indeterminate form differentiating separately.",
      "Link probability density tail to integral convergence.",
    ],
    explanationAr: [
      "تكامل غير حقيقي (Improper Integral) حد لا نهائي أو دالة تنفجر داخل فترة، يعرف نهاية تكاملات محددة تقترب حدًا. ∫_1^∞ dx/x² نهاية 1−1/b عند b→∞ تساوي1 متقارب (Convergent) رغم فترة لا نهائية؛ ∫dx/x لوغاريتم ينفجر متباعد (Divergent).",
      "اختبار p: ∫_1^∞ x^(−p)dx يتقارب إن p>1 ويتباعد إن p≤1. قرب صفر ينعكس: ∫_0^1 x^(−p)dx يتقارب إن p<1. مقارنة بدالة معلومة تحسم بلا حساب دقيق إن إشارة موجبة وحدود مناسبة.",
      "لوبيتال (L'Hôpital's Rule): نهاية نسبة بصورة 0/0 أو ∞/∞ تساوي نهاية نسبة مشتقتين منفصلتين إن وجدت وشروط. ليست قاعدة قسمة مشتقة ولا تطبق على صورة معينة. صور ∞−∞ و0·∞ و1^∞ تحول جبريًا/لوغاريتميًا أولًا.",
      "كثافة احتمال على لا نهاية تكاملها1 تقارب ضروري؛ ذيل ثقيل قد يمنع متوسطًا منتهيًا كتوزيع كوشي. لا نهاية منضبطة بحدود هي لغة احتمال وقياس حديث.",
    ],
    explanationEn: [
      "Improper integral has infinite bound or exploding function inside interval, defined as limit of definite integrals approaching bound. ∫_1^∞ dx/x² limit 1−1/b as b→∞ equals1 convergent despite infinite interval; ∫dx/x logarithm explodes divergent.",
      "P-test: ∫_1^∞ x^(−p)dx converges if p>1, diverges p≤1. Near zero reverses: ∫_0^1 x^(−p)dx converges if p<1. Comparison with known function decides without exact computation given positive sign and suitable bounds.",
      "L'Hôpital: limit ratio 0/0 or ∞/∞ equals limit ratio of separate derivatives if exists and conditions. Not quotient-rule derivative, not applied to determinate form. ∞−∞, 0·∞, 1^∞ transform algebraically/logarithmically first.",
      "Probability density over infinity integral1 necessary convergence; heavy tail may prevent finite mean like Cauchy. Disciplined infinity by limits is modern probability and measure language.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تكامل 1/x² من1 إلى b يساوي1−1/b، وكلما كبر b اقترب1. مساحة ذيل لا نهائي منتهية لأن دالة تهبط بسرعة كافية.",
            "شرح سطرًا سطرًا: (1) قيم b متزايدة. (2) صيغة تكامل محدد 1−1/b من مشتقة عكسية −1/x. (3) طباعة اقتراب1. (4) قارن 1/x تكامله ln b ينمو بلا حد. سرعة هبوط تحسم تقاربًا.",
            "جرّب p=1.5 و0.5 بصيغة نهاية ذهنية: أول متقارب وثانٍ متباعد بحسب عتبة1.",
          ],
          en: [
            "Integral 1/x² 1 to b equals1−1/b; as b grows approaches1. Infinite tail area finite because function decays fast enough.",
            "Line by line: (1) increasing b values. (2) definite formula1−1/b from antiderivative −1/x. (3) print approach1. (4) compare1/x integral ln b grows unbounded. Decay speed decides convergence.",
            "Try p=1.5 and0.5 by limit formula mentally: first convergent, second divergent by threshold1.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'for b in [2, 10, 100, 1000]:\n    print(b, round(1 - 1/b, 5))\nprint("improper integral = 1")',
          explanation: {
            ar: "تكامل غير حقيقي متقارب كنهاية حدود.",
            en: "Convergent improper integral as bound limit.",
          },
          expectedOutput:
            "2 0.5\n10 0.9\n100 0.99\n1000 0.999\nimproper integral = 1",
        },
      },
      {
        title: {
          ar: "انفجار عند نقطة داخلية",
          en: "Explosion at interior point",
        },
        paragraphs: {
          ar: [
            "∫_0^1 dx/√x نهاية من ε إلى1 تساوي2−2√ε تقترب2 متقارب رغم انفجار عند صفر. ∫_0^1 dx/x لوغاريتم ينفجر متباعد. انفجار داخلي يقسم فترتين وكلتاهما تتقارب لزومًا؛ إلغاء لا نهايتين ممنوع.",
            "∫_-1^1 dx/x² متباعد رغم صيغة حدود وهمية سالبة؛ تقسيم عند صفر يكشف انفجارين موجبين.",
          ],
          en: [
            "∫_0^1 dx/√x limit ε to1 equals2−2√ε approaches2 convergent despite explosion at zero. ∫_0^1 dx/x logarithm explodes divergent. Interior explosion splits two intervals both must converge; cancelling infinities forbidden.",
            "∫_-1^1 dx/x² divergent despite illusory negative bound formula; splitting at zero reveals two positive explosions.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor eps in [0.01,0.0001]:\n    print(eps, round(2-2*math.sqrt(eps),4))",
          explanation: {
            ar: "تكامل جذر منفجر متقارب.",
            en: "Convergent exploding root integral.",
          },
          expectedOutput: "0.01 1.8\n0.0001 1.98",
        },
      },
      {
        title: {
          ar: "لوبيتال بصور غير معينة",
          en: "L'Hôpital indeterminate forms",
        },
        paragraphs: {
          ar: [
            "نهاية ln x/x عند لا نهاية صورة ∞/∞، مشتقتان منفصلتان (1/x)/1 تقترب صفرًا: لوغاريتم أبطأ خطي. نهاية (e^x−1)/x عند صفر 0/0 مشتقتان e^x/1 تقترب1. تحقق صورة قبل اشتقاق وكرر إن بقيت غير معينة.",
            "نهاية x sin(1/x) ليست لوبيتال مباشرة؛ حصر بضغط يعطي صفرًا. أداة بحسب بنية.",
          ],
          en: [
            "Limit ln x/x at infinity ∞/∞, separate derivatives (1/x)/1 approach zero: logarithm slower than linear. Limit (e^x−1)/x at zero 0/0 derivatives e^x/1 approach1. Verify form before differentiating, repeat if still indeterminate.",
            "Limit x sin(1/x) not direct L'Hôpital; squeeze gives zero. Tool by structure.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor x in [10,100,1000]:\n    print(x, round(math.log(x)/x,5))",
          explanation: {
            ar: "لوغاريتم على خطي يقترب صفرًا.",
            en: "Log over linear approaches zero.",
          },
          expectedOutput: "10 0.23026\n100 0.04605\n1000 0.00691",
        },
      },
      {
        title: {
          ar: "مقارنة ذيول وكثافة احتمال",
          en: "Tail comparison and probability density",
        },
        paragraphs: {
          ar: [
            "كثافة أسي λe^(−λx) على [0,∞) تكاملها1 بذيل سريع. كثافة ذيل 1/x² قابلة تطبيع ومتوسطها قد ينفجر بضرب x فيعطي1/x. وجود توزيع لا يضمن متوسطًا؛ لحظات شروط تقارب أشد.",
            "مقارنة: دالة موجبة أصغر من متقاربة تتقارب، وأكبر من متباعدة تتباعد.",
          ],
          en: [
            "Exponential density λe^(−λx) on [0,∞) integral1 fast tail. Tail density1/x² normalizable, mean may explode multiplying x giving1/x. Distribution existence does not guarantee mean; moments need stronger convergence.",
            "Comparison: positive function below convergent converges; above divergent diverges.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nlam=0.5\nfor b in [2,5,10]:\n    print(b, round(1-math.exp(-lam*b),4))",
          explanation: {
            ar: "تراكم كثافة أسية يقترب واحدًا.",
            en: "Exponential density accumulation approaches one.",
          },
          expectedOutput: "2 0.6321\n5 0.9179\n10 0.9933",
        },
        table: {
          title: {
            ar: "قرار: تقارب أم لوبيتال؟",
            en: "Decision: convergence or L'Hôpital?",
          },
          headers: {
            ar: ["الصورة", "الأداة", "عتبة/شرط"],
            en: ["Form", "Tool", "Threshold/condition"],
          },
          rows: [
            {
              cellsAr: ["∫_1^∞ x^-p", "اختبار p", "يتقارب p>1"],
              cellsEn: ["∫_1^∞ x^-p", "P-test", "Converges p>1"],
            },
            {
              cellsAr: ["∫_0^1 x^-p", "اختبار p قرب صفر", "يتقارب p<1"],
              cellsEn: ["∫_0^1 x^-p", "P-test near zero", "Converges p<1"],
            },
            {
              cellsAr: ["نهاية 0/0 أو ∞/∞", "لوبيتال", "مشتقتان منفصلتان"],
              cellsEn: [
                "Limit 0/0 or ∞/∞",
                "L'Hôpital",
                "Separate derivatives",
              ],
            },
            {
              cellsAr: ["نهاية معينة عدد", "تعويض/قوانين", "لا لوبيتال"],
              cellsEn: [
                "Determinate numeric limit",
                "Substitution/laws",
                "No L'Hôpital",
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
          ar: "خطأ: لوبيتال على أي نسبة",
          en: "Mistake: L'Hôpital on any ratio",
        },
        body: {
          ar: "صورة معينة ك2/3 اشتقاقها يفسد؛ تحقق 0/0 أو ∞/∞ أولًا.",
          en: "Determinate form like2/3 differentiating corrupts; verify0/0 or∞/∞ first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إلغاء لا نهايتين بتكامل داخلي",
          en: "Mistake: cancelling infinities interior integral",
        },
        body: {
          ar: "كل جانب يتقارب مستقلًا؛ قيمة رئيسية كوشي مفهوم آخر معلن.",
          en: "Each side converges independently; Cauchy principal value is another declared concept.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: فترة لا نهائية تعني مساحة لا نهائية",
          en: "Mistake: infinite interval means infinite area",
        },
        body: {
          ar: "هبوط سريع يجعل ذيلًا منتهيًا ك1/x².",
          en: "Fast decay makes finite tail like1/x².",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تقارب p",
          en: "Exercise: p convergence",
        },
        prompt: {
          ar: "احكم ∫_1^∞ dx/x^1.5 و∫_1^∞ dx/√x وقيمة أول إن تقارب.",
          en: "Judge ∫_1^∞ dx/x^1.5 and ∫_1^∞ dx/sqrt(x); value first if converges.",
        },
        requirements: {
          ar: ["عتبة p>1.", "مشتقة عكسية أول −2/√x."],
          en: ["Threshold p>1.", "First antiderivative −2/sqrt(x)."],
        },
        hint: {
          ar: "أول p=1.5 وثانٍ0.5.",
          en: "First p=1.5 second0.5.",
        },
        solution: {
          language: "python",
          code: 'print("first converges to 2; second diverges")',
          explanation: {
            ar: "أول متقارب لقيمة2 وثانٍ متباعد.",
            en: "First converges value2; second diverges.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لوبيتال أسية",
          en: "Exercise: exponential L'Hôpital",
        },
        prompt: {
          ar: "نهاية (e^x−1−x)/x² عند صفر بلوبيتال مرتين.",
          en: "Limit (e^x−1−x)/x² at zero by L'Hôpital twice.",
        },
        requirements: {
          ar: ["صورة0/0 مرتين.", "مشتقتان منفصلتان كل مرة."],
          en: ["0/0 form twice.", "Separate derivatives each time."],
        },
        hint: {
          ar: "تصبح e^x/2 تقترب نصفًا.",
          en: "Becomes e^x/2 approaches half.",
        },
        solution: {
          language: "python",
          code: "import math\nfor x in [0.1,0.01,0.001]:\n    print(x, round((math.exp(x)-1-x)/x**2,4))",
          explanation: {
            ar: "تقترب0.5 عدديًا ونظريًا.",
            en: "Approaches0.5 numerically and theoretically.",
          },
        },
      },
    ],
    takeawaysAr: [
      "غير حقيقي نهاية تكاملات محددة.",
      "ذيل p يتقارب فوق واحد عند لا نهاية.",
      "انفجار داخلي يقسم ويتقارب جانبان.",
      "لوبيتال صور غير معينة فقط.",
      "كثافة ذيل تقارب شرط وجود.",
    ],
    takeawaysEn: [
      "Improper is definite-integral limit.",
      "P-tail converges above one at infinity.",
      "Interior explosion splits; both sides converge.",
      "L'Hôpital only indeterminate forms.",
      "Density tail convergence existence condition.",
    ],
    glossary: [
      {
        term: "Improper integral",
        termAr: "تكامل غير حقيقي",
        definition: {
          ar: "حد لا نهائي أو دالة منفجرة يعرف بنهاية.",
          en: "Infinite bound or exploding function defined by limit.",
        },
      },
      {
        term: "Convergent / divergent",
        termAr: "متقارب / متباعد",
        definition: {
          ar: "نهاية منتهية موجودة أو غير موجودة/لا نهائية.",
          en: "Finite limit exists or not/infinite.",
        },
      },
      {
        term: "L'Hôpital's rule",
        termAr: "قاعدة لوبيتال",
        definition: {
          ar: "نهاية نسبة غير معينة بنسبة مشتقتين منفصلتين.",
          en: "Indeterminate ratio limit by separate derivative ratio.",
        },
      },
      {
        term: "Indeterminate form",
        termAr: "صورة غير معينة",
        definition: {
          ar: "0/0 أو ∞/∞ لا تحدد نهاية بلا عمل.",
          en: "0/0 or ∞/∞ not determining limit without work.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Improper integral demo\nfor b in [10,100,1000]:\n    print(b, round(1-1/b,5))",
    quiz: [
      {
        questionAr: "∫_1^∞ dx/x²؟",
        questionEn: "∫_1^∞ dx/x²?",
        optionsAr: ["متقارب لقيمة1", "متباعد", "صفر", "لا نهائي"],
        optionsEn: ["Converges value1", "Diverges", "Zero", "Infinite"],
        answer: 0,
        explanationAr: "p=2 فوق عتبة ونهاية1−1/b.",
        explanationEn: "P=2 above threshold, limit1−1/b.",
      },
      {
        questionAr: "∫_0^1 dx/x؟",
        questionEn: "∫_0^1 dx/x?",
        optionsAr: ["متقارب1", "متباعد لوغاريتميًا", "صفر", "متقارب2"],
        optionsEn: [
          "Converges1",
          "Diverges logarithmically",
          "Zero",
          "Converges2",
        ],
        answer: 1,
        explanationAr: "قرب صفر p=1 عتبة تباعد.",
        explanationEn: "Near zero p=1 divergence threshold.",
      },
      {
        questionAr: "نهاية ln x/x عند لا نهاية؟",
        questionEn: "Limit ln x/x at infinity?",
        optionsAr: ["1", "∞", "0 بلوبيتال", "غير موجودة"],
        optionsEn: ["1", "∞", "0 by L'Hôpital", "Does not exist"],
        answer: 2,
        explanationAr: "مشتقتان1/x على1 تقترب صفرًا.",
        explanationEn: "Derivatives1/x over1 approach zero.",
      },
      {
        questionAr: "لوبيتال تطبق على نهاية (x+1)/(x+2) عند صفر؟",
        questionEn: "L'Hôpital on limit (x+1)/(x+2) at zero?",
        optionsAr: [
          "نعم تعطي1",
          "نعم تعطي صفرًا",
          "حتمًا مرتين",
          "لا؛ صورة معينة1/2 تعويضًا",
        ],
        optionsEn: [
          "Yes gives1",
          "Yes gives0",
          "Necessarily twice",
          "No; determinate1/2 by substitution",
        ],
        answer: 3,
        explanationAr: "ليست غير معينة.",
        explanationEn: "Not indeterminate.",
      },
    ],
  },
  {
    slug: "differential-equations-growth-project",
    titleAr:
      "معادلات تفاضلية ونمو ومشروع تكامل (Differential Equations, Growth and Integration Project): قانون معدل يولد مستقبلًا",
    titleEn:
      "Differential equations, growth, and integration project: a rate law generates the future",
    summaryAr:
      "معادلة تفاضلية وحل وشرط ابتدائي، فصل متغيرات لنمو أسي ولوجستي، تبريد نيوتن وخلط، حقول ميل واستقرار، ومشروع وحدة نموذج تغير ببيانات.",
    summaryEn:
      "Differential equation, solution, initial condition, separation of variables for exponential and logistic growth, Newton cooling and mixing, slope fields and stability, and unit change-model project with data.",
    duration: "110 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-1",
    prerequisitesAr: [
      "الدرس السابق: تكاملات غير حقيقية وقاعدة لوبيتال (Improper Integrals and L'Hôpital's Rule): لا نهاية بحدود منضبطة.",
    ],
    prerequisitesEn: [
      "Previous lesson: Improper integrals and L'Hôpital's rule: infinity with disciplined limits.",
    ],
    objectivesAr: [
      "تمييز معادلة تفاضلية وحلها وشرطها الابتدائي.",
      "حل فصل متغيرات y'=ky ولوجستي بسيط.",
      "نمذجة تبريد ونمو وخلط بمعادلة وحدات.",
      "قراءة حقل ميل وتوازن واستقرار نوعيًا.",
      "بناء مشروع نموذج تغير وتحقق ببيانات وحساسية.",
    ],
    objectivesEn: [
      "Distinguish differential equation, solution, initial condition.",
      "Solve separation y'=ky and simple logistic.",
      "Model cooling, growth, mixing by equation and units.",
      "Read slope field, equilibrium, stability qualitatively.",
      "Build change-model project validated with data and sensitivity.",
    ],
    explanationAr: [
      "معادلة تفاضلية (Differential Equation) علاقة دالة بمشتقاتها: y'=ky معدل يتناسب وحجم. حلها دالة تحققها، وشرط ابتدائي يختار ثابتًا. فصل متغيرات (Separation of Variables): dy/y=k dx وتكامل يعطي ln|y|=kx+C فy=Ae^(kx). نمو سكان وبكتيريا وفائدة مستمرة.",
      "لوجستي (Logistic) y'=ry(1−y/K) نمو يتباطأ قرب سعة تحمل K، توازنات صفر وK واستقرار K لموجب. انتشار منتج ووباء مبسط وموارد محدودة. أسي بلا قيد نموذج قصير أفق غالبًا.",
      "تبريد نيوتن T'=−k(T−T_env) فرق حرارة يضمحل أسيًا، وخلط خزان معدل دخول ناقص خروج. وحدات معادلة تتحقق: معدل كمية لكل زمن. حقل ميل (Slope Field) مماسات صغيرة ترسم حلولًا نوعية وتوازنًا واستقرارًا بلا صيغة.",
      "مشروع وحدة: نموذج تغير ببيانات حقيقية أو محاكاة موثقة، تقدير معلمات، حل وتحقق، حساسية وحدود تنبؤ. سلّم: نموذج وافتراضات25، حل30، تحقق بيانات25، تفسير وحدود20.",
    ],
    explanationEn: [
      "Differential equation relates function and derivatives: y'=ky rate proportional to size. Solution function satisfies it; initial condition selects constant. Separation dy/y=k dx integrates ln|y|=kx+C so y=Ae^(kx). Population, bacteria, continuous interest growth.",
      "Logistic y'=ry(1−y/K) growth slows near carrying capacity K; equilibria zero and K, K stable for positive. Product diffusion, simplified epidemic, limited resources. Unconstrained exponential usually short-horizon model.",
      "Newton cooling T'=−k(T−T_env) temperature difference decays exponentially; tank mixing inflow minus outflow rate. Equation units check: quantity rate per time. Slope field small tangents draw qualitative solutions, equilibrium, stability without formula.",
      "Unit project: change model with real or documented simulated data, parameter estimation, solution and validation, sensitivity and prediction limits. Rubric: model/assumptions25, solution30, data validation25, interpretation/limits20.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "بكتيريا تبدأ100 وتتضاعف كل ساعتين: نموذج P=100e^(kt) وk=ln2/2≈0.347. بعد6 ساعات800. البرنامج يحسب قيمًا ومعدل نمو لحظي kP.",
            "شرح سطرًا سطرًا: (1) k من شرط مضاعفة e^(2k)=2. (2) P دالة حل أسية بشرط ابتدائي100. (3) قيم عند أزمنة. (4) معدل kP عند6 يتناسب وحجم800. تحقق مشتقة حل تحقق معادلة P'=kP.",
            "غيّر زمن مضاعفة إلى3 ساعات وتوقع k أصغر وقيمة بعد6 قبل كود:400.",
          ],
          en: [
            "Bacteria start100 doubling every two hours: model P=100e^(kt), k=ln2/2≈0.347. After6 hours800. Program computes values and instant growth rate kP.",
            "Line by line: (1) k from doubling condition e^(2k)=2. (2) P exponential solution initial100. (3) values at times. (4) rate kP at6 proportional size800. Derivative check satisfies P'=kP.",
            "Change doubling time to3 hours, predict smaller k and value after6 before code:400.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nk = math.log(2) / 2\ndef P(t):\n    return 100 * math.exp(k*t)\nfor t in [0, 2, 4, 6]:\n    print(t, round(P(t),1))\nprint("rate at 6:", round(k*P(6),1))',
          explanation: {
            ar: "نمو أسي بشرط مضاعفة ومعدله.",
            en: "Exponential growth doubling condition and rate.",
          },
          expectedOutput:
            "0 100.0\n2 200.0\n4 400.0\n6 800.0\nrate at 6: 277.3",
        },
      },
      {
        title: {
          ar: "تبريد نيوتن وشرط بيئة",
          en: "Newton cooling and environment condition",
        },
        paragraphs: {
          ar: [
            "قهوة90° بيئة20 وk=0.1/دقيقة: T=20+70e^(−0.1t)، بعد10 دقائق نحو45.7. فرق عن بيئة يضمحل لا حرارة نفسها لصفر. تقدير k من قياسين لوغاريتم نسبة فروق.",
            "عزل وكوب يغيران k؛ نموذج معلمة تجريبية لا ثابت طبيعة عالمي.",
          ],
          en: [
            "Coffee90° environment20 k=0.1/min: T=20+70e^(−0.1t), after10 minutes about45.7. Difference from environment decays, not temperature itself to zero. Estimate k from two measurements by log difference ratio.",
            "Insulation and cup change k; model parameter empirical not universal nature constant.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor t in [0,5,10,20]:\n    print(t, round(20+70*math.exp(-0.1*t),1))",
          explanation: {
            ar: "تبريد أسي نحو حرارة بيئة.",
            en: "Exponential cooling toward environment temperature.",
          },
          expectedOutput: "0 90.0\n5 62.5\n10 45.8\n20 29.5",
        },
      },
      {
        title: {
          ar: "لوجستي وسعة تحمل",
          en: "Logistic and carrying capacity",
        },
        paragraphs: {
          ar: [
            "منتج سوقه K=10000 ونمو r=0.4 وبداية100: حل لوجستي S منحنى يتسارع ثم يتباطأ قرب سعة. نقطة انعطاف عند نصف سعة أقصى معدل انتشار. تنبؤ بعيد حساس لتقدير K.",
            "توازن K مستقر من تحت وفوق، وصفر غير مستقر لموجب صغير ينمو بعيدًا.",
          ],
          en: [
            "Product market K=10000 growth r=0.4 start100: logistic S curve accelerates then slows near capacity. Inflection at half capacity maximum spread rate. Far prediction sensitive to K estimate.",
            "Equilibrium K stable from below and above; zero unstable for small positive growing away.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nK,r,P0=10000,0.4,100\nA=(K-P0)/P0\nfor t in [0,5,10,15]:\n    print(t, round(K/(1+A*math.exp(-r*t))))",
          explanation: {
            ar: "انتشار لوجستي نحو سعة سوق.",
            en: "Logistic diffusion toward market capacity.",
          },
          expectedOutput: "0 100\n5 695\n10 3555\n15 8030",
        },
      },
      {
        title: {
          ar: "حقول ميل واستقرار نوعي",
          en: "Slope fields and qualitative stability",
        },
        paragraphs: {
          ar: [
            "معادلة y'=y(1−y) ميل موجب بين صفر وواحد وسالب فوق واحد وتحت صفر، فحلول تتجه1. حقل ميل يري مصيرًا بلا حل صريح، وأساليب عددية أويلر تتبع مماسات بخطوات وخطأ خطوة.",
            "توازن مستقر يجذب جوارًا وغير مستقر يطرده؛ سياسة ونظام بيئي يقرآن استقرارًا قبل أرقام.",
          ],
          en: [
            "Equation y'=y(1−y) slope positive between zero and one, negative above one and below zero, solutions head to1. Slope field shows fate without explicit solution; Euler numeric methods follow tangents in steps with step error.",
            "Stable equilibrium attracts neighborhood, unstable repels; policy and ecosystems read stability before numbers.",
          ],
        },
        code: {
          language: "python",
          snippet: "for y in [-0.5,0,0.5,1,1.5]:\n    print(y, y*(1-y))",
          explanation: {
            ar: "إشارة ميل حول توازنات لوجستية.",
            en: "Slope sign around logistic equilibria.",
          },
          expectedOutput: "-0.5 -0.75\n0 0\n0.5 0.25\n1 0\n1.5 -0.75",
        },
        table: {
          title: {
            ar: "قرار: نموذج معدل بأي قانون؟",
            en: "Decision: rate model by which law?",
          },
          headers: {
            ar: ["الظاهرة", "المعادلة", "حل/سلوك"],
            en: ["Phenomenon", "Equation", "Solution/behavior"],
          },
          rows: [
            {
              cellsAr: ["نمو بلا قيد قصير", "y'=ky", "أسي مضاعفة"],
              cellsEn: [
                "Unconstrained short growth",
                "y'=ky",
                "Exponential doubling",
              ],
            },
            {
              cellsAr: ["سعة محدودة", "y'=ry(1−y/K)", "لوجستي S"],
              cellsEn: ["Limited capacity", "y'=ry(1−y/K)", "Logistic S"],
            },
            {
              cellsAr: ["تبريد نحو بيئة", "T'=−k(T−Tenv)", "اضمحلال فرق"],
              cellsEn: [
                "Cooling toward environment",
                "T'=−k(T−Tenv)",
                "Difference decay",
              ],
            },
            {
              cellsAr: ["خزان خلط", "معدل دخول−خروج", "توازن تركيز"],
              cellsEn: [
                "Mixing tank",
                "Inflow−outflow rate",
                "Concentration equilibrium",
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
          ar: "خطأ: أسي أبدي بلا سعة",
          en: "Mistake: eternal exponential without capacity",
        },
        body: {
          ar: "موارد وسوق تحد نموًا؛ أفق نموذج ولوجستي عند قيد.",
          en: "Resources and market limit growth; model horizon and logistic under constraint.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: ثابت حل بلا شرط ابتدائي",
          en: "Mistake: solution constant without initial condition",
        },
        body: {
          ar: "عائلة حلول لا تنبؤ محدد؛ شرط يختار منحنى.",
          en: "Solution family no specific prediction; condition selects curve.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: معلمات مخترعة وتنبؤ واثق",
          en: "Mistake: invented parameters confident prediction",
        },
        body: {
          ar: "قدر من بيانات وحساسية وحدود أفق واجبة في مشروع.",
          en: "Estimate from data, sensitivity, horizon limits required in project.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "مشروع: نموذج تغير ببيانات",
          en: "Project: change model with data",
        },
        prompt: {
          ar: "اختر نموًا أو تبريدًا أو انتشارًا، صغ معادلة وشرطًا، قدر معلمات من بيانات، حل وتحقق وحساسية وحدود.",
          en: "Choose growth, cooling, or diffusion; formulate equation and condition, estimate parameters from data, solve, validate, sensitivity, limits.",
        },
        requirements: {
          ar: [
            "وحدات وافتراضات معلنة.",
            "تحقق بنقطة لم تستخدم تقديرًا.",
            "حساسية معلمة رئيسية.",
          ],
          en: [
            "Units and assumptions declared.",
            "Validate on point not used estimating.",
            "Main parameter sensitivity.",
          ],
        },
        hint: {
          ar: "ابدأ قانون معدل بسيط قابل دحض ببيانات.",
          en: "Start simple rate law falsifiable by data.",
        },
        solution: {
          language: "python",
          code: 'import math\n# skeleton: exponential fit from two points\nP0, P1, t1 = 100, 180, 4\nk = math.log(P1/P0)/t1\nprint("k", round(k,3), "predict t=8", round(P0*math.exp(k*8),1))',
          explanation: {
            ar: "هيكل تقدير معلمة نمو من نقطتين وتنبؤ.",
            en: "Skeleton estimating growth parameter from two points and predicting.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: فصل متغيرات",
          en: "Exercise: separation of variables",
        },
        prompt: {
          ar: "حل y'=3y وy(0)=2 وقيمة عند1.",
          en: "Solve y'=3y, y(0)=2, value at1.",
        },
        requirements: {
          ar: ["dy/y=3dx.", "ثابت شرط ابتدائي."],
          en: ["dy/y=3dx.", "Constant initial condition."],
        },
        hint: {
          ar: "y=2e^(3x).",
          en: "y=2e^(3x).",
        },
        solution: {
          language: "python",
          code: "import math\nprint(round(2*math.exp(3),2))",
          explanation: {
            ar: "عند واحد نحو40.17.",
            en: "At one about40.17.",
          },
        },
      },
    ],
    takeawaysAr: [
      "معادلة تفاضلية قانون معدل وحل دالة.",
      "فصل متغيرات يحل نموًا أسيًا.",
      "لوجستي سعة واستقرار توازن.",
      "شرط ابتدائي يختار مستقبلًا محددًا.",
      "نموذج ببيانات وحساسية وحدود أفق.",
    ],
    takeawaysEn: [
      "Differential equation rate law, solution function.",
      "Separation solves exponential growth.",
      "Logistic capacity and equilibrium stability.",
      "Initial condition selects specific future.",
      "Model with data, sensitivity, horizon limits.",
    ],
    glossary: [
      {
        term: "Differential equation",
        termAr: "معادلة تفاضلية",
        definition: {
          ar: "علاقة دالة بمشتقاتها قانون معدل.",
          en: "Relation function and derivatives, rate law.",
        },
      },
      {
        term: "Separation of variables",
        termAr: "فصل متغيرات",
        definition: {
          ar: "تجميع كل متغير بجانب وتكامل طرفين.",
          en: "Grouping each variable side and integrating both.",
        },
      },
      {
        term: "Logistic growth",
        termAr: "نمو لوجستي",
        definition: {
          ar: "نمو يتباطأ قرب سعة تحمل K.",
          en: "Growth slowing near carrying capacity K.",
        },
      },
      {
        term: "Equilibrium / stability",
        termAr: "توازن / استقرار",
        definition: {
          ar: "حل ثابت وجذب أو طرد جوار له.",
          en: "Constant solution and neighborhood attraction/repulsion.",
        },
      },
      {
        term: "Slope field",
        termAr: "حقل ميل",
        definition: {
          ar: "مماسات صغيرة ترسم حلول معادلة نوعيًا.",
          en: "Small tangents drawing equation solutions qualitatively.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Differential equation demo: logistic\nimport math\nK=1000\nfor t in [0,2,4,6]:\n    print(t, round(K/(1+99*math.exp(-0.5*t))))",
    quiz: [
      {
        questionAr: "حل y'=2y وy(0)=3؟",
        questionEn: "Solution y'=2y, y(0)=3?",
        optionsAr: ["y=3e^x", "y=3e^(2x)", "y=2e^(3x)", "y=3+2x"],
        optionsEn: ["y=3e^x", "y=3e^(2x)", "y=2e^(3x)", "y=3+2x"],
        answer: 1,
        explanationAr: "فصل وثابت شرط ابتدائي3.",
        explanationEn: "Separation, initial constant3.",
      },
      {
        questionAr: "لوجستي K=500 توازن مستقر موجب؟",
        questionEn: "Logistic K=500 stable positive equilibrium?",
        optionsAr: ["0 فقط", "250 حتمًا توازن", "500 سعة تحمل", "لا توازن"],
        optionsEn: [
          "0 only",
          "250 necessarily equilibrium",
          "500 carrying capacity",
          "No equilibrium",
        ],
        answer: 2,
        explanationAr: "معدل صفر عند K ويجذب جوارًا موجبًا.",
        explanationEn: "Rate zero at K, attracts positive neighborhood.",
      },
      {
        questionAr: "تبريد نحو بيئة20 وحرارة ابتدائية90. حد بعيد؟",
        questionEn: "Cooling toward environment20 initial90. Far limit?",
        optionsAr: ["0", "90", "70", "20"],
        optionsEn: ["0", "90", "70", "20"],
        answer: 3,
        explanationAr: "فرق يضمحل وحرارة تقترب بيئة.",
        explanationEn: "Difference decays, temperature approaches environment.",
      },
      {
        questionAr: "شرط ابتدائي في معادلة تفاضلية يفعل؟",
        questionEn: "Initial condition in differential equation does?",
        optionsAr: [
          "يختار حلًا محددًا من عائلة",
          "يلغي مشتقة",
          "يغير قانون معدل",
          "يجعل نموًا خطيًا",
        ],
        optionsEn: [
          "Selects specific solution from family",
          "Cancels derivative",
          "Changes rate law",
          "Makes growth linear",
        ],
        answer: 0,
        explanationAr: "ثابت تكامل يحدد بقياس أولي.",
        explanationEn: "Integration constant fixed by initial measurement.",
      },
    ],
  },
];
