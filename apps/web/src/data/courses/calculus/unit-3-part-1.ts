import type { CourseLesson } from "@/data/course-types";

export const calculusUnit3Part1Lessons: CourseLesson[] = [
  {
    slug: "sequences-series-convergence",
    titleAr:
      "المتتاليات والمتسلسلات والتقارب (Sequences, Series and Convergence): جمع لا نهائي منضبط",
    titleEn:
      "Sequences, series, and convergence: disciplined infinite summation",
    summaryAr:
      "متتالية ونهايتها، متسلسلة ومجاميع جزئية، هندسية وتوافقية، اختبارات تباعد ونسبة ومقارنة، وتقارب مطلق وشرطي بحدود.",
    summaryEn:
      "Sequence and its limit, series and partial sums, geometric and harmonic, divergence, ratio, and comparison tests, and absolute versus conditional convergence with limits.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-2",
    prerequisitesAr: [
      "الدرس السابق: معادلات تفاضلية ونمو ومشروع تكامل (Differential Equations, Growth and Integration Project): قانون معدل يولد مستقبلًا.",
    ],
    prerequisitesEn: [
      "Previous lesson: Differential equations, growth, and integration project: a rate law generates the future.",
    ],
    objectivesAr: [
      "تمييز متتالية من متسلسلة ومجموع جزئي.",
      "حكم تقارب متتالية ومتسلسلة هندسية بصيغة مجموع.",
      "شرح تباعد توافقية رغم حدود تؤول صفرًا.",
      "تطبيق اختبارات تباعد ونسبة ومقارنة باختيار.",
      "تمييز تقارب مطلق وشرطي وإعادة ترتيب.",
    ],
    objectivesEn: [
      "Distinguish sequence from series and partial sum.",
      "Judge geometric sequence and series convergence by sum formula.",
      "Explain harmonic divergence despite terms to zero.",
      "Apply divergence, ratio, comparison tests by choice.",
      "Distinguish absolute and conditional convergence and rearrangement.",
    ],
    explanationAr: [
      "متتالية (Sequence) قائمة مرتبة a_n ونهايتها قيمة اقتراب إن وجدت. متسلسلة (Series) مجموع حدود لا نهائي يعرف نهاية مجاميع جزئية (Partial Sums). حدود تؤول صفرًا شرط لازم لتقارب متسلسلة لا كافٍ؛ توافقية 1/n حدودها صفر ومجموعها ينفجر.",
      "هندسية (Geometric Series) Σar^n تتقارب إن |r|<1 لمجموع a/(1−r)، وتتباعد غير ذلك. نصف+ربع+ثمن يقترب1. فائدة وارتداد كرة ونموذج مضاعف تطبيقاتها.",
      "اختبارات: حد عام لا يصفر تباعد فوري، نسبة حدود متتالية نهاية أقل1 تقارب مطلق وأكبر1 تباعد، مقارنة بمعلومة p-series أو هندسية، وتكامل يربط متسلسلة بتكامل غير حقيقي. اختيار اختبار ببنية حد: عاملي وأسي نسبة، كسرية مقارنة/p.",
      "تقارب مطلق (Absolute) مجموع قيم مطلقة متقارب فيضمن أصلي، وشرطي (Conditional) أصلي متقارب ومطلق متباعد كتوافقية متناوبة. إعادة ترتيب شرطية قد تغير مجموعًا؛ لا نهاية لا تخضع جبر منتهٍ بلا شروط.",
    ],
    explanationEn: [
      "Sequence is ordered list a_n, limit approached value if exists. Series is infinite term sum defined as partial-sum limit. Terms to zero necessary for series convergence, not sufficient; harmonic 1/n terms zero, sum explodes.",
      "Geometric series Σar^n converges if |r|<1 to a/(1−r), diverges otherwise. Half+quarter+eighth approaches1. Interest, bouncing ball, multiplier models applications.",
      "Tests: general term not to zero immediate divergence; ratio successive terms limit below1 absolute convergence, above1 divergence; comparison with known p-series/geometric; integral links series to improper integral. Test choice by term structure: factorial/exponential ratio, rational comparison/p.",
      "Absolute convergence sum absolute values converges guaranteeing original; conditional original converges absolute diverges like alternating harmonic. Rearranging conditional may change sum; infinity does not obey finite algebra without conditions.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "متسلسلة نصف+ربع+ثمن+... مجاميعها الجزئية تقترب1. هندسية a=1/2 وr=1/2 مجموعها (1/2)/(1−1/2)=1. برنامج مجاميع جزئية يري تقاربًا.",
            "شرح سطرًا سطرًا: (1) total مجموع جزئي يبدأ صفرًا. (2) حلقة حدود (1/2)^n من1 إلى10. (3) طباعة مجاميع تقترب1 من تحت. (4) صيغة هندسية دقيقة. حدود تصغر بسرعة كافية لتقارب.",
            "غيّر r إلى1/3 وa=1 وتوقع مجموع1.5 قبل كود، ثم r=1 حدود ثابتة تباعد واضح.",
          ],
          en: [
            "Series half+quarter+eighth+... partial sums approach1. Geometric a=1/2 r=1/2 sum (1/2)/(1−1/2)=1. Partial-sum program shows convergence.",
            "Line by line: (1) total partial sum starts zero. (2) loop terms (1/2)^n 1 to10. (3) print sums approaching1 below. (4) exact geometric formula. Terms shrink fast enough to converge.",
            "Change r to1/3 a=1 predict sum1.5 before code; then r=1 constant terms clear divergence.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'total = 0\nfor n in range(1, 11):\n    total += (1/2) ** n\n    print(n, round(total, 5))\nprint("exact sum:", (1/2) / (1 - 1/2))',
          explanation: {
            ar: "مجاميع جزئية هندسية تقترب مجموعًا.",
            en: "Geometric partial sums approaching sum.",
          },
          expectedOutput:
            "1 0.5\n2 0.75\n3 0.875\n4 0.9375\n5 0.96875\n6 0.98438\n7 0.99219\n8 0.99609\n9 0.99805\n10 0.99902\nexact sum: 1.0",
        },
      },
      {
        title: {
          ar: "توافقية تتباعد ببطء",
          en: "Harmonic diverges slowly",
        },
        paragraphs: {
          ar: [
            "مجاميع توافقية تتجاوز أي حد بتجميع كتل: نصفان ورباعيات كل كتلة فوق نصف. حدود صغيرة كثيرة تتراكم انفجارًا بطيئًا؛ حاسوب بجمع ملايين لا يثبت تقاربًا. برهان كتل يهزم حدس حدود صفرية.",
            "p-series Σ1/n^p تتقارب p>1 كتكاملها؛ عتبة واحدة لذيل.",
          ],
          en: [
            "Harmonic partial sums exceed any bound by blocks: halves and quarters each block above half. Many small terms accumulate slow explosion; computer summing millions does not prove convergence. Block proof defeats zero-term intuition.",
            "P-series Σ1/n^p converges p>1 like its integral; one tail threshold.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for n in [10,100,1000,10000]:\n    print(n, round(sum(1/k for k in range(1,n+1)),3))",
          explanation: {
            ar: "مجاميع توافقية تنمو بلا حد ببطء.",
            en: "Harmonic sums growing unbounded slowly.",
          },
          expectedOutput: "10 2.929\n100 5.187\n1000 7.485\n10000 9.788",
        },
      },
      {
        title: {
          ar: "اختبار نسبة لعاملي وأسي",
          en: "Ratio test factorial and exponential",
        },
        paragraphs: {
          ar: [
            "Σx^n/n! نسبة حد تالٍ لسابق |x|/(n+1) تقترب صفرًا فتقارب مطلق لكل x، وهي متسلسلة e^x لاحقًا. عاملي يهزم قوة. Σn!/10^n نسبة تنفجر تباعد. بنية حد تختار نسبة.",
            "نسبة نهاية1 صامتة: توافقية وp=2 كلتاهما نسبة1 وحكمان مختلفان.",
          ],
          en: [
            "Σx^n/n! next-to-current ratio |x|/(n+1) approaches zero, absolute convergence all x; later e^x series. Factorial beats power. Σn!/10^n ratio explodes divergence. Term structure chooses ratio.",
            "Ratio limit1 silent: harmonic and p=2 both ratio1, opposite verdicts.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nx=2\nprint(sum(x**n/math.factorial(n) for n in range(15)), math.exp(2))",
          explanation: {
            ar: "متسلسلة أسية تقترب e².",
            en: "Exponential series approaching e².",
          },
          expectedOutput: "7.389056070325911 7.38905609893065",
        },
      },
      {
        title: {
          ar: "متناوبة وشرطي",
          en: "Alternating and conditional",
        },
        paragraphs: {
          ar: [
            "توافقية متناوبة 1−1/2+1/3−... تتقارب ln2 باختبار متناوبة حدود تناقص لصفر، ومطلقها توافقية متباعدة فشرطية. خطأ مجمع جزئي أقل حد تالٍ. إعادة ترتيب حدود موجبة وسالبة قد تغير مجموعًا؛ ترتيب جزء تعريف.",
            "تقارب مطلق يسمح إعادة ترتيب وضرب متسلسلات بأمان نسبي.",
          ],
          en: [
            "Alternating harmonic1−1/2+1/3−... converges ln2 by alternating test terms decreasing to zero; absolute harmonic diverges so conditional. Partial-sum error below next term. Rearranging positive/negative terms may change sum; order is part of definition.",
            "Absolute convergence permits rearrangement and series multiplication relatively safely.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\ns=sum(((-1)**(n+1))/n for n in range(1,10001))\nprint(round(s,5), round(math.log(2),5))",
          explanation: {
            ar: "متناوبة توافقية تقترب لوغاريتم2.",
            en: "Alternating harmonic approaching log2.",
          },
          expectedOutput: "0.6931 0.69315",
        },
        table: {
          title: {
            ar: "قرار: اختبار تقارب بأي بنية؟",
            en: "Decision: convergence test by structure?",
          },
          headers: {
            ar: ["البنية", "الاختبار", "حكم"],
            en: ["Structure", "Test", "Verdict"],
          },
          rows: [
            {
              cellsAr: ["حد عام لا يصفر", "تباعد حد عام", "متباعدة فورًا"],
              cellsEn: [
                "General term not zero",
                "Term divergence",
                "Immediately divergent",
              ],
            },
            {
              cellsAr: ["هندسية نسبة r", "صيغة هندسية", "|r|<1 تقارب"],
              cellsEn: [
                "Geometric ratio r",
                "Geometric formula",
                "|r|<1 converges",
              ],
            },
            {
              cellsAr: ["عاملي/أسي", "نسبة حدود", "أقل1 مطلق"],
              cellsEn: ["Factorial/exponential", "Ratio", "Below1 absolute"],
            },
            {
              cellsAr: ["كسرية ذيل p", "مقارنة/p-series", "p>1 تقارب"],
              cellsEn: [
                "Rational p-tail",
                "Comparison/p-series",
                "p>1 converges",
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
          ar: "خطأ: حدود صفرية تعني تقاربًا",
          en: "Mistake: zero terms mean convergence",
        },
        body: {
          ar: "توافقية حدودها صفر ومجموعها ينفجر؛ شرط لازم لا كافٍ.",
          en: "Harmonic terms zero sum explodes; necessary not sufficient.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: نسبة1 تعني تقاربًا",
          en: "Mistake: ratio1 means convergence",
        },
        body: {
          ar: "اختبار نسبة صامت عند1؛ اختر مقارنة أو تكامل أو متناوبة.",
          en: "Ratio test silent at1; choose comparison, integral, alternating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: إعادة ترتيب شرطية بحرية",
          en: "Mistake: freely rearranging conditional",
        },
        body: {
          ar: "ترتيب يغير مجموع شرطية؛ مطلق فقط بأمان إعادة.",
          en: "Order changes conditional sum; absolute only safe rearrangement.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: مجموع هندسية",
          en: "Exercise: geometric sum",
        },
        prompt: {
          ar: "مجموع Σ_{n=0}^∞ 3(1/4)^n ومجاميع جزئية تحقق.",
          en: "Sum Σ_{n=0}^∞ 3(1/4)^n with partial-sum check.",
        },
        requirements: {
          ar: ["a=3 وr=1/4.", "صيغة a/(1−r)."],
          en: ["a=3 r=1/4.", "Formula a/(1−r)."],
        },
        hint: {
          ar: "3/(3/4)=4.",
          en: "3/(3/4)=4.",
        },
        solution: {
          language: "python",
          code: "print(sum(3*(1/4)**n for n in range(20)))\nprint(3/(1-1/4))",
          explanation: {
            ar: "مجموع4 تقتربه مجاميع جزئية.",
            en: "Sum4 approached by partial sums.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: حكم تقارب",
          en: "Exercise: convergence verdicts",
        },
        prompt: {
          ar: "احكم Σ1/n² وΣn/(n+1) وΣ(-1)^n/n مع سبب.",
          en: "Judge Σ1/n², Σn/(n+1), Σ(-1)^n/n with reasons.",
        },
        requirements: {
          ar: ["p-series وحد عام ومتناوبة.", "مطلق أو شرطي."],
          en: [
            "P-series, general term, alternating.",
            "Absolute or conditional.",
          ],
        },
        hint: {
          ar: "أولى p=2 وثانية حد1 وثالثة متناوبة.",
          en: "First p=2 second term1 third alternating.",
        },
        solution: {
          language: "python",
          code: 'print("p=2 converges; term->1 diverges; alternating conditional")',
          explanation: {
            ar: "متقاربة ومتباعدة وشرطية على ترتيب.",
            en: "Convergent, divergent, conditional respectively.",
          },
        },
      },
    ],
    takeawaysAr: [
      "متسلسلة نهاية مجاميع جزئية.",
      "هندسية تتقارب |r|<1 لمجموع صيغة.",
      "حدود صفرية لازم لا كافٍ وتوافقية شاهد.",
      "اختبار ببنية حد ونسبة1 صامتة.",
      "مطلق آمن وشرطي ترتيبه مهم.",
    ],
    takeawaysEn: [
      "Series is partial-sum limit.",
      "Geometric converges |r|<1 formula sum.",
      "Zero terms necessary not sufficient; harmonic witness.",
      "Test by term structure; ratio1 silent.",
      "Absolute safe; conditional order matters.",
    ],
    glossary: [
      {
        term: "Sequence / Series",
        termAr: "متتالية / متسلسلة",
        definition: {
          ar: "قائمة مرتبة ومجموع حدودها لا نهائيًا.",
          en: "Ordered list and infinite sum of terms.",
        },
      },
      {
        term: "Partial sum",
        termAr: "مجموع جزئي",
        definition: {
          ar: "مجموع أول n حدود متسلسلة.",
          en: "Sum first n series terms.",
        },
      },
      {
        term: "Geometric series",
        termAr: "متسلسلة هندسية",
        definition: {
          ar: "حدود بنسبة ثابتة r بين متتالية.",
          en: "Terms constant ratio r between successive.",
        },
      },
      {
        term: "Absolute / conditional convergence",
        termAr: "تقارب مطلق / شرطي",
        definition: {
          ar: "مطلق متقارب أو أصلي فقط متقارب.",
          en: "Absolute converges or original only converges.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Series demo: geometric partial sums\ntotal=0\nfor n in range(8):\n    total += (1/3)**n\n    print(n, round(total,5))",
    quiz: [
      {
        questionAr: "Σ(1/2)^n من n=0 مجموعها؟",
        questionEn: "Σ(1/2)^n from n=0 sum?",
        optionsAr: ["1", "0.5", "2", "متباعدة"],
        optionsEn: ["1", "0.5", "2", "Diverges"],
        answer: 2,
        explanationAr: "a=1 وr=1/2 صيغة1/(1−1/2).",
        explanationEn: "A=1 r=1/2 formula1/(1−1/2).",
      },
      {
        questionAr: "حدود متسلسلة تقترب2. حكم؟",
        questionEn: "Series terms approach2. Verdict?",
        optionsAr: ["متقاربة2", "شرطية", "هندسية", "متباعدة باختبار حد عام"],
        optionsEn: [
          "Converges2",
          "Conditional",
          "Geometric",
          "Diverges term test",
        ],
        answer: 3,
        explanationAr: "حد عام لا يصفر يمنع تقاربًا.",
        explanationEn: "General term not zero prevents convergence.",
      },
      {
        questionAr: "توافقية Σ1/n؟",
        questionEn: "Harmonic Σ1/n?",
        optionsAr: [
          "متباعدة رغم حدود صفرية",
          "متقاربة1",
          "متقاربة ln2",
          "مطلقة",
        ],
        optionsEn: [
          "Diverges despite zero terms",
          "Converges1",
          "Converges ln2",
          "Absolute",
        ],
        answer: 0,
        explanationAr: "كتل مجاميع تتجاوز أي حد.",
        explanationEn: "Block sums exceed any bound.",
      },
      {
        questionAr: "نسبة حدود نهاية0.5 تعني؟",
        questionEn: "Ratio limit0.5 means?",
        optionsAr: ["تباعد", "تقارب مطلق", "صمت اختبار", "شرطي فقط"],
        optionsEn: [
          "Divergence",
          "Absolute convergence",
          "Test silent",
          "Conditional only",
        ],
        answer: 1,
        explanationAr: "أقل1 تقارب مطلق بنسبة.",
        explanationEn: "Below1 absolute convergence by ratio.",
      },
    ],
  },
  {
    slug: "taylor-series-approximation",
    titleAr:
      "متسلسلات تايلور والتقريب (Taylor Series and Approximation): دوال ككثيرات حدود لا نهائية",
    titleEn:
      "Taylor series and approximation: functions as infinite polynomials",
    summaryAr:
      "كثير حدود تايلور حول نقطة ودرجاته، متسلسلات e^x وsin وcos وln(1+x)، نصف قطر تقارب وخطأ تقريب، وتطبيقات حساب عددي وفيزياء صغيرة زاوية.",
    summaryEn:
      "Taylor polynomial around point and degrees, series for e^x, sin, cos, ln(1+x), radius of convergence and approximation error, and numeric computation and small-angle physics applications.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-2",
    prerequisitesAr: [
      "الدرس السابق: المتتاليات والمتسلسلات والتقارب (Sequences, Series and Convergence): جمع لا نهائي منضبط.",
    ],
    prerequisitesEn: [
      "Previous lesson: Sequences, series, and convergence: disciplined infinite summation.",
    ],
    objectivesAr: [
      "بناء كثير حدود تايلور بمشتقات عند مركز.",
      "كتابة متسلسلات أساسية e وsin وcos وln.",
      "تقدير خطأ تقريب بحد تالٍ أو باقي.",
      "تحديد نصف قطر وفترة تقارب باختبار نسبة.",
      "استخدام تقريب زاوية صغيرة وحدود صلاحيته.",
    ],
    objectivesEn: [
      "Build Taylor polynomial by derivatives at center.",
      "Write basic series e, sin, cos, ln.",
      "Estimate approximation error by next term or remainder.",
      "Determine radius and interval of convergence by ratio test.",
      "Use small-angle approximation and validity limits.",
    ],
    explanationAr: [
      "كثير حدود تايلور (Taylor Polynomial) حول a يطابق دالة ومشتقاتها عند مركز: f(a)+f'(a)(x−a)+f''(a)(x−a)²/2!+... درجة أعلى تقريب أوسع غالبًا داخل نصف قطر. ماكلورين (Maclaurin) مركز صفر خاص.",
      "متسلسلات: e^x=Σx^n/n! كل x، وsin x=x−x³/3!+x⁵/5!−...، وcos x=1−x²/2!+x⁴/4!−...، وln(1+x)=x−x²/2+x³/3−... ل−1<x≤1. آلة حاسبة ومكتبات عددية تقرب دوال بمتسلسلات واختزال مدى.",
      "نصف قطر تقارب (Radius of Convergence) مسافة مركز يضمن داخلها تقاربًا مطلقًا وخارجها تباعدًا، وطرفان يفحصان منفصلين. خطأ تقريب متناوبة أقل حد محذوف أول إن تناقصت حدود، وباقي لاغرانج حد عام بمشتقة تالية.",
      "زاوية صغيرة sin x≈x وcos x≈1−x²/2 بالراديان تبسط بندولًا وبصريات. تقريب بلا مجال خطأ ادعاء؛ اذكر مركزًا ودرجة ومدى وخطأ.",
    ],
    explanationEn: [
      "Taylor polynomial around a matches function and derivatives at center: f(a)+f'(a)(x−a)+f''(a)(x−a)²/2!+... Higher degree usually wider approximation inside radius. Maclaurin is center zero special.",
      "Series: e^x=Σx^n/n! all x; sin x=x−x³/3!+x⁵/5!−...; cos x=1−x²/2!+x⁴/4!−...; ln(1+x)=x−x²/2+x³/3−... for −1<x≤1. Calculators and numeric libraries approximate functions by series and range reduction.",
      "Radius of convergence distance from center guaranteeing absolute convergence inside, divergence outside; endpoints checked separately. Alternating approximation error below first omitted term if terms decrease; Lagrange remainder general bound by next derivative.",
      "Small angle sin x≈x and cos x≈1−x²/2 radians simplify pendulum and optics. Approximation without error domain is claim; state center, degree, range, error.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "تقريب e^1 بمتسلسلة حتى حد x⁵/5!: مجموع يقترب2.718. درجات أعلى تضيف حدودًا أصغر بسرعة عاملي.",
            "شرح سطرًا سطرًا: (1) x=1 وtotal صفر. (2) حلقة حدود x^n/n! حتى10 وfactorial عاملي. (3) طباعة مجاميع تقترب e. (4) مقارنة math.e. خطأ بعد حد5 أقل حد تالٍ تقريبًا1/720.",
            "جرّب x=2 ولاحظ حدودًا أكبر قبل تناقص؛ تقريب بعيد مركز يحتاج درجات أكثر.",
          ],
          en: [
            "Approximate e^1 by series through x⁵/5!: sum approaches2.718. Higher degrees add rapidly smaller factorial terms.",
            "Line by line: (1) x=1 total zero. (2) loop terms x^n/n! to10, factorial. (3) print sums approaching e. (4) compare math.e. Error after term5 below roughly next term1/720.",
            "Try x=2, note larger terms before decreasing; approximation far from center needs more degrees.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'import math\nx = 1\ntotal = 0\nfor n in range(11):\n    total += x**n / math.factorial(n)\n    print(n, round(total, 6))\nprint("e =", round(math.e, 6))',
          explanation: {
            ar: "متسلسلة أسية تقترب e بمجاميع جزئية.",
            en: "Exponential series approaching e by partial sums.",
          },
          expectedOutput:
            "0 1.0\n1 2.0\n2 2.5\n3 2.666667\n4 2.708333\n5 2.716667\n6 2.718056\n7 2.718254\n8 2.718279\n9 2.718282\n10 2.718282\ne = 2.718282",
        },
      },
      {
        title: {
          ar: "زاوية صغيرة وبندول",
          en: "Small angle and pendulum",
        },
        paragraphs: {
          ar: [
            "sin0.1≈0.09983 تقريب x خطؤه0.00017، وcos0.1≈0.995 تقريب1−x²/2. بندول زاوية صغيرة معادلة خطية ودور بسيط؛ زاوية كبيرة تصحيحات متسلسلة. راديان شرط تقريب.",
            "بصريات محور موازٍ وهندسة اهتزاز تستخدم تقريبات معلنة مدى.",
          ],
          en: [
            "Sin0.1≈0.09983 approximation x error0.00017; cos0.1≈0.995 approximation1−x²/2. Small-angle pendulum linear equation simple period; large angle series corrections. Radians approximation condition.",
            "Paraxial optics and vibration engineering use range-declared approximations.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nx=0.1\nprint(math.sin(x), x, math.cos(x), 1-x*x/2)",
          explanation: {
            ar: "تقريب زاوية صغيرة وخطؤه.",
            en: "Small-angle approximation and error.",
          },
          expectedOutput: "0.09983341664682815 0.1 0.9950041652780258 0.995",
        },
      },
      {
        title: {
          ar: "نصف قطر وطرفان",
          en: "Radius and endpoints",
        },
        paragraphs: {
          ar: [
            "ln(1+x) نصف قطر1 حول صفر: داخل (−1,1) مطلق، عند1 شرطي ln2، وعند−1 متباعد. متسلسلة هندسية 1/(1−x) نصف قطر1 وطرفان متباعدان. اختبار نسبة يعطي نصف قطر وطرفان فحص مستقل.",
            "دالة ناعمة حقيقية قد لا تساوي تايلورها خارج نصف قطر بسبب تفرد مركب؛ تحليل مركب لاحق يفسر.",
          ],
          en: [
            "Ln(1+x) radius1 around zero: inside (−1,1) absolute, at1 conditional ln2, at−1 divergent. Geometric1/(1−x) radius1 both endpoints divergent. Ratio test gives radius; endpoints independent check.",
            "Smooth real function may not equal Taylor outside radius due complex singularity; later complex analysis explains.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "import math\nfor n in [5,20,100]:\n    s=sum(((-1)**(k+1))/k for k in range(1,n+1))\n    print(n, round(s,5), round(math.log(2),5))",
          explanation: {
            ar: "طرف لوجاريتم شرطي يقترب ln2 ببطء.",
            en: "Log endpoint conditional approaching ln2 slowly.",
          },
          expectedOutput:
            "5 0.78333 0.69315\n20 0.66877 0.69315\n100 0.68817 0.69315",
        },
      },
      {
        title: {
          ar: "حساب عددي واختزال مدى",
          en: "Numeric computation and range reduction",
        },
        paragraphs: {
          ar: [
            "مكتبات لا تجمع متسلسلة خام لأي x؛ تختزل مدى بهويات دورية/أسية ثم كثير حدود دقيق على فترة صغيرة. خطأ تقريب وخطأ تقريب عددي فاصلة عائمة معًا يصممان.",
            "تقريب تايلور أساس طرق عددية معادلات تفاضلية وتحسين محلي.",
          ],
          en: [
            "Libraries do not sum raw series for any x; range-reduce by periodic/exponential identities then accurate polynomial on small interval. Approximation error and floating rounding designed together.",
            "Taylor approximation grounds numeric differential equation methods and local optimization.",
          ],
        },
        table: {
          title: {
            ar: "قرار: تقريب تايلور بأي مركز ودرجة؟",
            en: "Decision: Taylor approximation center and degree?",
          },
          headers: {
            ar: ["الحاجة", "الاختيار", "فحص"],
            en: ["Need", "Choice", "Check"],
          },
          rows: [
            {
              cellsAr: ["قرب صفر دوال أساسية", "ماكلورين", "نصف قطر وخطأ"],
              cellsEn: [
                "Near zero basic functions",
                "Maclaurin",
                "Radius and error",
              ],
            },
            {
              cellsAr: ["قرب نقطة تشغيل", "تايلور حول a", "مشتقات مركز"],
              cellsEn: [
                "Near operating point",
                "Taylor around a",
                "Center derivatives",
              ],
            },
            {
              cellsAr: [
                "دقة عالية مدى أوسع",
                "درجة أعلى/اختزال مدى",
                "حد تالٍ وباقي",
              ],
              cellsEn: [
                "High accuracy wider range",
                "Higher degree/range reduction",
                "Next term and remainder",
              ],
            },
            {
              cellsAr: [
                "خارج نصف قطر",
                "لا تستخدم متسلسلة",
                "طريقة أخرى/مركز جديد",
              ],
              cellsEn: [
                "Outside radius",
                "Do not use series",
                "Other method/new center",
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
          ar: "خطأ: تايلور يساوي دالة everywhere بلا نصف قطر",
          en: "Mistake: Taylor equals function everywhere no radius",
        },
        body: {
          ar: "ln وهندسية حدود تقارب صارمة؛ طرفان ونصف قطر فحص واجب.",
          en: "Log and geometric strict convergence bounds; endpoints and radius required.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: زاوية صغيرة بدرجات",
          en: "Mistake: small angle in degrees",
        },
        body: {
          ar: "sin x≈x بالراديان فقط؛ حول درجة لراديان أولًا.",
          en: "Sin x≈x radians only; convert degrees first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: درجة أعلى دائمًا أدق عمليًا",
          en: "Mistake: higher degree always practically more accurate",
        },
        body: {
          ar: "خارج نصف قطر تتباعد، وعدديًا إلغاء حدود كبيرة قد يفسد.",
          en: "Outside radius diverges; numerically large-term cancellation may corrupt.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تايلور جيب تمام",
          en: "Exercise: cosine Taylor",
        },
        prompt: {
          ar: "قرب cos0.5 حتى حد x⁴ وقارنه دقيقًا وخطأ حد تالٍ.",
          en: "Approximate cos0.5 through x⁴ term, compare exact and next-term error.",
        },
        requirements: {
          ar: ["1−x²/2+x⁴/24.", "حد تالٍ x⁶/720."],
          en: ["1−x²/2+x⁴/24.", "Next term x⁶/720."],
        },
        hint: {
          ar: "x=0.5 تعويض.",
          en: "Substitute x=0.5.",
        },
        solution: {
          language: "python",
          code: "import math\nx=0.5\napprox=1-x*x/2+x**4/24\nprint(round(approx,6), round(math.cos(x),6), round(x**6/720,6))",
          explanation: {
            ar: "تقريب قريب جدًا وخطأ بحد تالٍ صغير.",
            en: "Very close approximation, small next-term error.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نصف قطر هندسية مزاحة",
          en: "Exercise: shifted geometric radius",
        },
        prompt: {
          ar: "متسلسلة Σ(x−2)^n/3^n مركز ونصف قطر وفترة تقارب؟",
          en: "Series Σ(x−2)^n/3^n center, radius, convergence interval?",
        },
        requirements: {
          ar: ["نسبة |x−2|/3 أقل1.", "طرفان حدود لا تصفر."],
          en: ["Ratio |x−2|/3 below1.", "Endpoints terms not zero."],
        },
        hint: {
          ar: "مركز2 ونصف قطر3.",
          en: "Center2 radius3.",
        },
        solution: {
          language: "python",
          code: 'print("center 2 radius 3 interval (-1,5)")',
          explanation: {
            ar: "فترة مفتوحة −1 إلى5.",
            en: "Open interval −1 to5.",
          },
        },
      },
    ],
    takeawaysAr: [
      "تايلور يطابق مشتقات عند مركز.",
      "أسية وجيب وجيب تمام كل x، لوغاريتم نصف قطر1.",
      "خطأ بحد تالٍ أو باقي معلن.",
      "نصف قطر وطرفان فحصان منفصلان.",
      "زاوية صغيرة راديان ومدى خطأ.",
    ],
    takeawaysEn: [
      "Taylor matches derivatives at center.",
      "Exponential/sine/cosine all x; log radius1.",
      "Error by next term or declared remainder.",
      "Radius and endpoints separate checks.",
      "Small angle radians and error range.",
    ],
    glossary: [
      {
        term: "Taylor polynomial",
        termAr: "كثير حدود تايلور",
        definition: {
          ar: "تقريب بمشتقات دالة عند مركز.",
          en: "Approximation by function derivatives at center.",
        },
      },
      {
        term: "Maclaurin series",
        termAr: "متسلسلة ماكلورين",
        definition: {
          ar: "تايلور حول صفر.",
          en: "Taylor around zero.",
        },
      },
      {
        term: "Radius of convergence",
        termAr: "نصف قطر تقارب",
        definition: {
          ar: "مسافة مركز يضمن داخلها تقارب مطلق.",
          en: "Center distance guaranteeing absolute convergence inside.",
        },
      },
      {
        term: "Remainder",
        termAr: "باقي تقريب",
        definition: {
          ar: "فرق دالة وكثير حدود تايلور وحد خطئه.",
          en: "Function minus Taylor polynomial and error bound.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Taylor demo: sin approximation\nimport math\nx=0.5\nprint(x-x**3/6+x**5/120, math.sin(x))",
    quiz: [
      {
        questionAr: "متسلسلة e^x حد x³؟",
        questionEn: "E^x series x³ term?",
        optionsAr: ["x³/3", "x³", "x²/6", "x³/6"],
        optionsEn: ["x³/3", "x³", "x²/6", "x³/6"],
        answer: 3,
        explanationAr: "عاملي3 يساوي6.",
        explanationEn: "Factorial3 equals6.",
      },
      {
        questionAr: "sin x تقريب زاوية صغيرة وحدته؟",
        questionEn: "Sin x small-angle approximation unit?",
        optionsAr: ["x بالراديان", "x بالدرجات", "1−x²/2", "x²"],
        optionsEn: ["x in radians", "x in degrees", "1−x²/2", "x²"],
        answer: 0,
        explanationAr: "أول حد ماكلورين جيب.",
        explanationEn: "First Maclaurin sine term.",
      },
      {
        questionAr: "ln(1+x) نصف قطر حول صفر؟",
        questionEn: "Ln(1+x) radius around zero?",
        optionsAr: ["∞", "1", "0", "2"],
        optionsEn: ["∞", "1", "0", "2"],
        answer: 1,
        explanationAr: "تفرد عند x=−1 مسافة1.",
        explanationEn: "Singularity x=−1 distance1.",
      },
      {
        questionAr: "خطأ متناوبة متناقصة حدود أقل؟",
        questionEn: "Alternating decreasing-terms error below?",
        optionsAr: [
          "آخر حد مضاف دائمًا صفر",
          "مجموع كلي",
          "أول حد محذوف قيمة مطلقة",
          "لا حد خطأ",
        ],
        optionsEn: [
          "Last added always zero",
          "Total sum",
          "First omitted term absolute value",
          "No error bound",
        ],
        answer: 2,
        explanationAr: "باقي متناوبة بحد تالٍ.",
        explanationEn: "Alternating remainder by next term.",
      },
    ],
  },
  {
    slug: "partial-derivatives-gradient",
    titleAr:
      "المشتقات الجزئية والتدرج (Partial Derivatives and Gradient): دوال متعددة متغيرات واتجاه أسرع صعود",
    titleEn:
      "Partial derivatives and gradient: multivariable functions and steepest ascent direction",
    summaryAr:
      "دالة متغيرين وسطح ومستويات، مشتقة جزئية بتثبيت آخر، تدرج واتجاه أسرع زيادة، مشتقة اتجاهية، ونزول تدرجي في تعلم آلة.",
    summaryEn:
      "Two-variable function, surface and level curves, partial derivative holding other fixed, gradient and steepest increase direction, directional derivative, and gradient descent in machine learning.",
    duration: "100 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-3",
    prerequisitesAr: [
      "الدرس السابق: متسلسلات تايلور والتقريب (Taylor Series and Approximation): دوال ككثيرات حدود لا نهائية.",
    ],
    prerequisitesEn: [
      "Previous lesson: Taylor series and approximation: functions as infinite polynomials.",
    ],
    objectivesAr: [
      "قراءة دالة متغيرين سطحًا ومنحنيات مستوى.",
      "حساب مشتقات جزئية بتثبيت متغير آخر.",
      "بناء تدرج وتفسير اتجاه وحجم أسرع صعود.",
      "حساب مشتقة اتجاهية بضرب نقطي ومتجه وحدة.",
      "شرح نزول تدرجي وخطوة تعلم وحدوده.",
    ],
    objectivesEn: [
      "Read two-variable function as surface and level curves.",
      "Compute partial derivatives holding other variable fixed.",
      "Build gradient and interpret steepest ascent direction/magnitude.",
      "Compute directional derivative by dot product unit vector.",
      "Explain gradient descent, learning rate, and limits.",
    ],
    explanationAr: [
      "دالة متعددة f(x,y) سطح فوق مستوى xy، ومنحنيات مستوى (Level Curves) f(x,y)=c خرائط ارتفاع. مشتقة جزئية (Partial Derivative) ∂f/∂x معدل تغير x مع تثبيت y، و∂f/∂y عكسها. قواعد اشتقاق واحدة ومتغير آخر ثابت مؤقت.",
      "تدرج (Gradient) ∇f=(∂f/∂x,∂f/∂y) متجه اتجاه أسرع صعود وحجمه معدل ذلك الصعود، وعمودي على منحنى مستوى. مشتقة اتجاهية باتجاه وحدة u هي ∇f·u، أقصاها باتجاه تدرج وصفر على مستوى.",
      "نزول تدرجي (Gradient Descent) تحديث نقطة عكس تدرج خطوة تعلم η لتقليل خسارة تعلم آلة: θ:=θ−η∇L(θ). خطوة صغيرة بطيئة وكبيرة تتذبذب أو تنفجر، وقاع محلي وسرج تحديات تحسين.",
      "مشتقات جزئية مختلطة متساوية غالبًا بنعومة كافية، وهسيان مصفوفة ثانية لانحناء وتحسين متعدد لاحقًا. سلسلة متعددة تجمع مسارات تأثير متغيرات.",
    ],
    explanationEn: [
      "Multivariable f(x,y) surface above xy plane; level curves f(x,y)=c elevation maps. Partial derivative ∂f/∂x rate in x holding y fixed; ∂f/∂y reverse. Same derivative rules, other variable temporary constant.",
      "Gradient ∇f=(∂f/∂x,∂f/∂y) vector steepest ascent direction, magnitude that ascent rate, perpendicular to level curve. Directional derivative unit direction u is ∇f·u, maximum gradient direction, zero along level.",
      "Gradient descent updates point opposite gradient by learning rate η to minimize machine-learning loss: θ:=θ−η∇L(θ). Small step slow, large oscillates/diverges; local minima and saddles optimization challenges.",
      "Mixed partials usually equal under sufficient smoothness; Hessian second-derivative matrix curvature and multivariable optimization later. Multivariable chain sums variable influence paths.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "دالة f(x,y)=x²+3y² عند (1,1): جزئية x هي2x=2 وجزئية y هي6y=6، فتدرج (2,6) اتجاه أسرع صعود يميل y أكثر. تحقق عددي بتثبيت متغير.",
            "شرح سطرًا سطرًا: (1) f دالة متغيرين. (2) خارج قسمة x مع y=1 ثابت يقرب جزئية x. (3) خارج قسمة y مع x=1 ثابت يقرب جزئية y. (4) طباعة تدرج. تثبيت آخر جوهر جزئية.",
            "احسب تدرج عند (2,0) ذهنيًا: (4,0) صعود x فقط لأن قاع y.",
          ],
          en: [
            "Function f(x,y)=x²+3y² at (1,1): x partial2x=2, y partial6y=6, gradient(2,6) steepest ascent leaning more y. Numeric check holding variable fixed.",
            "Line by line: (1) f two-variable function. (2) x quotient y=1 fixed approximates x partial. (3) y quotient x=1 fixed approximates y partial. (4) print gradient. Holding other fixed is partial essence.",
            "Hand-compute gradient at (2,0): (4,0), x ascent only because y valley.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "def f(x, y):\n    return x*x + 3*y*y\nh = 0.0001\nfx = (f(1+h,1)-f(1,1))/h\nfy = (f(1,1+h)-f(1,1))/h\nprint(round(fx,3), round(fy,3))",
          explanation: {
            ar: "مشتقتان جزئيتان عدديًا بتثبيت متغير.",
            en: "Partial derivatives numerically holding variable fixed.",
          },
          expectedOutput: "2.0 6.0",
        },
      },
      {
        title: {
          ar: "منحنيات مستوى وخرائط",
          en: "Level curves and maps",
        },
        paragraphs: {
          ar: [
            "f=x²+y² مستويات دوائر، وتدرج (2x,2y) شعاعي للخارج عمودي عليها. خريطة طقس ضغط وحرارة مستوياتها تقرأ تدرجًا بكثافة خطوط: متقاربة تغير سريع. سطح ومستوى وتدرج ثلاث قراءات.",
            "قيد مستوى في تحسين لاغرانج لاحقًا تدرج هدف موازٍ تدرج قيد عند أمثل.",
          ],
          en: [
            "F=x²+y² levels circles; gradient(2x,2y) radial outward perpendicular. Weather pressure/temperature maps levels read gradient by line density: close lines rapid change. Surface, level, gradient three readings.",
            "Level constraint in later Lagrange optimization objective gradient parallel constraint gradient at optimum.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "for x,y in [(1,0),(0,1),(1,1)]:\n    print((x,y), (2*x,2*y))",
          explanation: {
            ar: "تدرج شعاعي لدالة دائرية.",
            en: "Radial gradient circular function.",
          },
          expectedOutput: "(1, 0) (2, 0)\n(0, 1) (0, 2)\n(1, 1) (2, 2)",
        },
      },
      {
        title: {
          ar: "نزول تدرجي لخسارة تربيعية",
          en: "Gradient descent quadratic loss",
        },
        paragraphs: {
          ar: [
            "خسارة L(θ)=(θ−3)² تدرجها2(θ−3)، بدء0 وخطوة0.1 يقترب3 تكراريًا. خطوة0.6 تتذبذب حول أمثل و1.1 تنفجر. تعلم آلة يضبط خطوة وجدولة ودفعات بيانات.",
            "تدرج صفر نقطة حرجة قد قاع أو قمة أو سرج؛ هسيان وسياق يصنفان.",
          ],
          en: [
            "Loss L(θ)=(θ−3)² gradient2(θ−3), start0 step0.1 approaches3 iteratively. Step0.6 oscillates around optimum,1.1 diverges. Machine learning tunes step, schedule, data batches.",
            "Zero gradient critical point may valley, peak, saddle; Hessian and context classify.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "theta=0.0\nfor i in range(10):\n    theta -= 0.1*2*(theta-3)\n    print(i+1, round(theta,3))",
          explanation: {
            ar: "نزول تدرجي يقترب أمثل تربيعي.",
            en: "Gradient descent approaching quadratic optimum.",
          },
          expectedOutput:
            "1 0.6\n2 1.08\n3 1.464\n4 1.771\n5 2.017\n6 2.214\n7 2.371\n8 2.497\n9 2.597\n10 2.678",
        },
      },
      {
        title: {
          ar: "سلسلة متعددة ومسارات تأثير",
          en: "Multivariable chain and influence paths",
        },
        paragraphs: {
          ar: [
            "z=f(x,y) وx,y دالتا t: dz/dt=∂f/∂x dx/dt+∂f/∂y dy/dt مجموع مساري تأثير. شبكة عصبية انتشار خلفي سلسلة متعددة منظمة بمصفوفات. كل معلمة تؤثر خسارة عبر مسارات.",
            "مشتقة كلية تتبع تغيرًا فعليًا بمتغيرات مترابطة، وجزئية تثبت أخرى افتراضيًا.",
          ],
          en: [
            "Z=f(x,y), x,y functions t: dz/dt=∂f/∂x dx/dt+∂f/∂y dy/dt sum influence paths. Neural network backpropagation organized multivariable chain by matrices. Each parameter affects loss through paths.",
            "Total derivative tracks actual change correlated variables; partial holds others hypothetically.",
          ],
        },
        table: {
          title: {
            ar: "قرار: جزئية أم تدرج أم اتجاهية؟",
            en: "Decision: partial, gradient, or directional?",
          },
          headers: {
            ar: ["السؤال", "الأداة", "معنى"],
            en: ["Question", "Tool", "Meaning"],
          },
          rows: [
            {
              cellsAr: ["معدل x بثبات y", "∂f/∂x", "ميل مقطع سطح"],
              cellsEn: ["X rate holding y", "∂f/∂x", "Surface slice slope"],
            },
            {
              cellsAr: ["أسرع صعود اتجاه وحجم", "تدرج ∇f", "عمودي مستوى"],
              cellsEn: [
                "Steepest ascent direction/magnitude",
                "Gradient ∇f",
                "Perpendicular level",
              ],
            },
            {
              cellsAr: ["معدل باتجاه محدد", "∇f·u وحدة", "إسقاط تدرج"],
              cellsEn: [
                "Rate specified direction",
                "∇f·u unit",
                "Gradient projection",
              ],
            },
            {
              cellsAr: ["تقليل خسارة تكراريًا", "نزول تدرجي", "عكس تدرج بخطوة"],
              cellsEn: [
                "Iteratively minimize loss",
                "Gradient descent",
                "Opposite gradient step",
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
          ar: "خطأ: جزئية بلا تثبيت متغير آخر",
          en: "Mistake: partial without holding other fixed",
        },
        body: {
          ar: "تعريف جزئية تثبيت؛ تغير مترابط مشتقة كلية بسلسلة.",
          en: "Partial definition holds fixed; correlated change total derivative chain.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: اتجاهية بمتجه غير وحدة",
          en: "Mistake: directional with non-unit vector",
        },
        body: {
          ar: "ضرب نقطي يتضخم بطول اتجاه؛ طبع متجه لوحدة أولًا.",
          en: "Dot product scales direction length; normalize unit first.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: خطوة تعلم كبيرة أسرع دائمًا",
          en: "Mistake: large learning step always faster",
        },
        body: {
          ar: "تذبذب وانفجار حول أمثل؛ خطوة وجدولة ضبط تجريبي.",
          en: "Oscillation/divergence around optimum; step and schedule empirical tuning.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: جزئيات وتدرج",
          en: "Exercise: partials and gradient",
        },
        prompt: {
          ar: "f(x,y)=x²y+3y عند (2,1): جزئيتان وتدرج؟",
          en: "f(x,y)=x²y+3y at (2,1): partials and gradient?",
        },
        requirements: {
          ar: ["∂x=2xy و∂y=x²+3.", "عوض نقطة."],
          en: ["∂x=2xy, ∂y=x²+3.", "Substitute point."],
        },
        hint: {
          ar: "عند نقطة4 و7.",
          en: "At point4 and7.",
        },
        solution: {
          language: "python",
          code: "x,y=2,1\nprint(2*x*y, x*x+3)",
          explanation: {
            ar: "تدرج (4,7) أسرع صعود.",
            en: "Gradient(4,7) steepest ascent.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: نزول تدرجي خطوات",
          en: "Exercise: gradient descent steps",
        },
        prompt: {
          ar: "L(θ)=(θ+2)² بدء θ=2 وخطوة0.25. ثلاث خطوات نزول؟",
          en: "L(θ)=(θ+2)² start θ=2 step0.25. Three descent steps?",
        },
        requirements: {
          ar: ["تدرج2(θ+2).", "تحديث عكس تدرج."],
          en: ["Gradient2(θ+2).", "Update opposite gradient."],
        },
        hint: {
          ar: "أمثل θ=−2.",
          en: "Optimum θ=−2.",
        },
        solution: {
          language: "python",
          code: "theta=2.0\nfor i in range(3):\n    theta -= 0.25*2*(theta+2)\n    print(round(theta,3))",
          explanation: {
            ar: "يقترب −2 تدريجيًا.",
            en: "Approaches −2 gradually.",
          },
        },
      },
    ],
    takeawaysAr: [
      "جزئية معدل بتثبيت متغير آخر.",
      "تدرج أسرع صعود عمودي مستوى.",
      "اتجاهية إسقاط تدرج على وحدة.",
      "نزول تدرجي خطوة تعلم مضبوطة.",
      "مستويات سطح وتدرج قراءات متكاملة.",
    ],
    takeawaysEn: [
      "Partial rate holding other fixed.",
      "Gradient steepest ascent perpendicular level.",
      "Directional gradient projection unit.",
      "Gradient descent tuned learning step.",
      "Levels, surface, gradient integrated readings.",
    ],
    glossary: [
      {
        term: "Partial derivative",
        termAr: "مشتقة جزئية",
        definition: {
          ar: "معدل متغير مع تثبيت بقية متغيرات.",
          en: "Variable rate holding other variables fixed.",
        },
      },
      {
        term: "Gradient",
        termAr: "تدرج",
        definition: {
          ar: "متجه جزئيات اتجاه أسرع صعود وحجمه.",
          en: "Partial vector steepest ascent direction and magnitude.",
        },
      },
      {
        term: "Level curve",
        termAr: "منحنى مستوى",
        definition: {
          ar: "نقاط دالة متعددة بقيمة ثابتة.",
          en: "Multivariable function points constant value.",
        },
      },
      {
        term: "Directional derivative",
        termAr: "مشتقة اتجاهية",
        definition: {
          ar: "معدل باتجاه وحدة إسقاط تدرج.",
          en: "Rate unit direction gradient projection.",
        },
      },
      {
        term: "Gradient descent",
        termAr: "نزول تدرجي",
        definition: {
          ar: "تقليل تكراري بعكس تدرج وخطوة تعلم.",
          en: "Iterative minimization opposite gradient learning step.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Gradient demo\ndef grad(x,y): return (2*x,6*y)\nprint(grad(1,1), grad(2,0))",
    quiz: [
      {
        questionAr: "f=x²y جزئية x؟",
        questionEn: "F=x²y x partial?",
        optionsAr: ["2xy", "x²", "2x", "y"],
        optionsEn: ["2xy", "x²", "2x", "y"],
        answer: 0,
        explanationAr: "y ثابت مضاعف وقوة x.",
        explanationEn: "Y constant multiple, x power.",
      },
      {
        questionAr: "تدرج اتجاهه؟",
        questionEn: "Gradient direction?",
        optionsAr: [
          "أسرع هبوط",
          "أسرع صعود وعمودي مستوى",
          "على منحنى مستوى",
          "صفر دائمًا",
        ],
        optionsEn: [
          "Steepest descent",
          "Steepest ascent perpendicular level",
          "Along level curve",
          "Always zero",
        ],
        answer: 1,
        explanationAr: "أقصى مشتقة اتجاهية باتجاهه.",
        explanationEn: "Maximum directional derivative its direction.",
      },
      {
        questionAr: "اتجاهية باتجاه عمودي تدرج؟",
        questionEn: "Directional perpendicular gradient?",
        optionsAr: ["أقصى", "أدنى سالب", "صفر لحظيًا على مستوى", "لا نهائية"],
        optionsEn: [
          "Maximum",
          "Minimum negative",
          "Zero instantaneously along level",
          "Infinite",
        ],
        answer: 2,
        explanationAr: "ضرب نقطي متعامدين صفر.",
        explanationEn: "Perpendicular dot product zero.",
      },
      {
        questionAr: "خطوة نزول تدرجي ضخمة خطرها؟",
        questionEn: "Huge gradient descent step danger?",
        optionsAr: [
          "تقارب فوري مضمون",
          "تدرج يختفي",
          "خسارة سالبة",
          "تذبذب أو انفجار بعيد أمثل",
        ],
        optionsEn: [
          "Guaranteed instant convergence",
          "Gradient vanishes",
          "Negative loss",
          "Oscillation or divergence from optimum",
        ],
        answer: 3,
        explanationAr: "تجاوز أمثل متكرر متزايد.",
        explanationEn: "Repeated growing optimum overshoot.",
      },
    ],
  },
  {
    slug: "double-integrals-multivariable-optimization",
    titleAr:
      "تكاملات مزدوجة وتحسين متعدد (Double Integrals and Multivariable Optimization): حجم وتراكم على منطقة",
    titleEn:
      "Double integrals and multivariable optimization: volume and accumulation over a region",
    summaryAr:
      "تكامل مزدوج كحجم وتراكم، تكامل متكرر وحدود منطقة، إحداثيات قطبية، نقاط حرجة وهسيان وقيد لاغرانج، وتطبيقات احتمال وكتلة.",
    summaryEn:
      "Double integral as volume and accumulation, iterated integral and region bounds, polar coordinates, critical points, Hessian, Lagrange constraint, and probability and mass applications.",
    duration: "105 دقيقة",
    source: "https://openstax.org/details/books/calculus-volume-3",
    prerequisitesAr: [
      "الدرس السابق: المشتقات الجزئية والتدرج (Partial Derivatives and Gradient): دوال متعددة متغيرات واتجاه أسرع صعود.",
    ],
    prerequisitesEn: [
      "Previous lesson: Partial derivatives and gradient: multivariable functions and steepest ascent direction.",
    ],
    objectivesAr: [
      "تفسير تكامل مزدوج حجمًا وتراكمًا على منطقة.",
      "حساب تكامل متكرر بحدود مستطيل ومنطقة عامة.",
      "تحويل قطبي لدوائر بعامل r.",
      "تصنيف نقاط حرجة متعددة بهسيان وسرج.",
      "حل تحسين مقيد بلاغرانج بسيط وتفسير مضاعف.",
    ],
    objectivesEn: [
      "Interpret double integral volume and accumulation over region.",
      "Compute iterated integral rectangle and general region bounds.",
      "Convert polar for circles with r factor.",
      "Classify multivariable critical points Hessian and saddle.",
      "Solve simple Lagrange constrained optimization interpret multiplier.",
    ],
    explanationAr: [
      "تكامل مزدوج (Double Integral) ∬_R f(x,y)dA تراكم شرائح/أعمدة صغيرة على منطقة: إن f ارتفاع فحجم تحت سطح، وإن كثافة فكتلة/احتمال. تكامل متكرر (Iterated Integral) داخلي ثم خارجي بحدود منطقة؛ مستطيل حدود ثابتة ومنطقة عامة حدود دالة.",
      "ترتيب تكامل يختار حدودًا أبسط، وفوبيني يسمح تبديلًا بشروط. رسم منطقة ووصف شرائح عمودية/أفقية قبل صيغة. إحداثيات قطبية (Polar Coordinates) دوائر: x=r cosθ وy=r sinθ وعنصر مساحة r dr dθ عامل r جاكوبي لا ينسى.",
      "نقطة حرجة متعددة تدرج صفر؛ هسيان (Hessian) مصفوفة مشتقات ثانية يصنف قاعًا وقمة وسرجًا (Saddle) بمحدد وإشارة. تحسين مقيد لاغرانج (Lagrange Multipliers): عند أمثل على قيد تدرج هدف موازٍ تدرج قيد ∇f=λ∇g، ومضاعف λ حساسية قيمة أمثل لتخفيف قيد.",
      "كثافة احتمال مشتركة تكاملها على كل منطقة1، وكتلة صفيحة كثافة متغيرة تكامل مزدوج. تراكم متعدد لغة فيزياء واحتمال وتعلم آلة.",
    ],
    explanationEn: [
      "Double integral ∬_R f(x,y)dA accumulates small slices/columns over region: if f height volume under surface; density mass/probability. Iterated integral inner then outer region bounds; rectangle constant bounds, general region function bounds.",
      "Integration order chooses simpler bounds; Fubini permits swapping under conditions. Draw region and describe vertical/horizontal slices before formula. Polar coordinates circles: x=r cosθ y=r sinθ area element r dr dθ Jacobian r factor not forgotten.",
      "Multivariable critical point gradient zero; Hessian second-derivative matrix classifies valley, peak, saddle by determinant/sign. Lagrange constrained optimization: at constrained optimum objective gradient parallel constraint gradient ∇f=λ∇g; multiplier λ sensitivity optimal value relaxing constraint.",
      "Joint probability density integral whole region1; variable-density plate mass double integral. Multivariable accumulation language physics, probability, machine learning.",
    ],
    sections: [
      {
        title: {
          ar: "ابدأ من هنا: مثال سهل أولًا",
          en: "Start here: an easy example first",
        },
        paragraphs: {
          ar: [
            "حجم تحت سطح ثابت f=3 على مستطيل x من0 إلى2 وy من0 إلى4: مساحة قاعدة8 في ارتفاع3 يساوي24. تكامل متكرر يعطيه.",
            "شرح سطرًا سطرًا: (1) أبعاد مستطيل وارتفاع. (2) حجم قاعدة في ارتفاع. (3) ريمان شرائح صغيرة يقرب تكاملًا مزدوجًا عدديًا. (4) مقارنة دقيق. سطح متغير ارتفاعه يتبدل بموضع فيجمع أعمدة.",
            "غيّر ارتفاعًا لدالة x ولاحظ حجمًا متوسط ارتفاع على منطقة؛ تكامل داخلي x أولًا.",
          ],
          en: [
            "Volume under constant surface f=3 rectangle x0 to2 y0 to4: base area8 height3 equals24. Iterated integral gives it.",
            "Line by line: (1) rectangle dimensions and height. (2) volume base times height. (3) small-slice Riemann approximates double integral numerically. (4) compare exact. Variable surface height changes position summing columns.",
            "Change height function x and note volume average height over region; integrate x inner first.",
          ],
        },
        code: {
          language: "python",
          snippet:
            'width, depth, height = 2, 4, 3\nprint("volume:", width*depth*height)\nn = 200\ndx, dy = width/n, depth/n\napprox = sum(3*dx*dy for i in range(n) for j in range(n))\nprint("riemann:", round(approx,3))',
          explanation: {
            ar: "حجم سطح ثابت بتكامل مزدوج وشرائح.",
            en: "Constant surface volume double integral slices.",
          },
          expectedOutput: "volume: 24\nriemann: 24.0",
        },
      },
      {
        title: {
          ar: "منطقة مثلث وحدود متكررة",
          en: "Triangle region and iterated bounds",
        },
        paragraphs: {
          ar: [
            "تكامل1 على مثلث x≥0,y≥0,x+y≤1 مساحته نصف: داخلي y من0 إلى1−x وخارجي x0 إلى1. وصف شرائح عمودية يحدد حدودًا؛ عكس ترتيب حدود متماثلة. رسم منطقة نصف حل.",
            "منطقة بين منحنيين حدود داخلية أسفل وأعلى بدلالة خارجي.",
          ],
          en: [
            "Integral1 over triangle x≥0,y≥0,x+y≤1 area half: inner y0 to1−x outer x0 to1. Vertical slice description determines bounds; reversed order symmetric bounds. Drawing region half solution.",
            "Region between curves inner bounds bottom/top functions of outer.",
          ],
        },
        code: {
          language: "python",
          snippet:
            "n=400\ndx=1/n\napprox=sum((1-i*dx)*dx for i in range(n))\nprint(round(approx,4))",
          explanation: {
            ar: "مساحة مثلث بشرائح عمودية.",
            en: "Triangle area vertical slices.",
          },
          expectedOutput: "0.5012",
        },
      },
      {
        title: {
          ar: "قطبي وعامل r",
          en: "Polar and r factor",
        },
        paragraphs: {
          ar: [
            "مساحة قرص نصف قطر2 تكامل قطبي ∫θ0^2π∫r0^2 r dr dθ=4π. عامل r لأن شرائح بعيدة أوسع. كثافة غاوسية ثنائية قطبي يفك تكاملها الشهير. نسيان r خطأ قطبي كلاسيكي.",
            "حدود زاوية ونصف قطر من رسم منطقة دائرية/قطاعية.",
          ],
          en: [
            "Disk radius2 area polar ∫θ0^2π∫r0^2 r dr dθ=4π. R factor because far slices wider. Two-dimensional Gaussian density polar unlocks famous integral. Forgetting r classic polar error.",
            "Angle and radius bounds from circular/sector region drawing.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(round(4*math.pi,3))",
          explanation: {
            ar: "مساحة قرص بتكامل قطبي.",
            en: "Disk area polar integral.",
          },
          expectedOutput: "12.566",
        },
      },
      {
        title: {
          ar: "هسيان وسرج ولاغرانج",
          en: "Hessian, saddle, Lagrange",
        },
        paragraphs: {
          ar: [
            "f=x²−y² عند صفر تدرج صفر وهسيان قطري2 و−2 محدد سالب سرج: صعود x وهبوط y. تحسين مقيد دائرة x²+y²=1 تعظيم x+y لاغرانج يعطي نقطة قطرية قيمة√2 ومضاعف حساسية نصف قطر.",
            "أمثل مقيد قد عند حدود منطقة لا حرجة داخلية؛ فحص مرشحين شامل.",
          ],
          en: [
            "F=x²−y² at zero gradient zero Hessian diagonal2,−2 determinant negative saddle: ascent x descent y. Constrained maximize x+y circle x²+y²=1 Lagrange diagonal point value√2 multiplier radius sensitivity.",
            "Constrained optimum may region boundary not interior critical; comprehensive candidate check.",
          ],
        },
        code: {
          language: "python",
          snippet: "import math\nprint(round(math.sqrt(2),4))",
          explanation: {
            ar: "قيمة أمثل مقيد على دائرة.",
            en: "Constrained optimum value on circle.",
          },
          expectedOutput: "1.4142",
        },
        table: {
          title: {
            ar: "قرار: تكامل مزدوج بأي وصف؟",
            en: "Decision: double integral which description?",
          },
          headers: {
            ar: ["المنطقة", "الوصف", "تنبيه"],
            en: ["Region", "Description", "Caution"],
          },
          rows: [
            {
              cellsAr: ["مستطيل", "حدود ثابتة متكررة", "ترتيب حر غالبًا"],
              cellsEn: [
                "Rectangle",
                "Constant iterated bounds",
                "Order usually free",
              ],
            },
            {
              cellsAr: ["بين منحنيين", "شرائح عمودية/أفقية", "رسم وتقاطعات"],
              cellsEn: [
                "Between curves",
                "Vertical/horizontal slices",
                "Graph and intersections",
              ],
            },
            {
              cellsAr: ["قرص/قطاع", "قطبي r dr dθ", "عامل r واجب"],
              cellsEn: ["Disk/sector", "Polar r dr dθ", "R factor required"],
            },
            {
              cellsAr: ["قيد مساواة أمثل", "لاغرانج ∇f=λ∇g", "مرشحو حدود أيضًا"],
              cellsEn: [
                "Equality constrained optimum",
                "Lagrange ∇f=λ∇g",
                "Boundary candidates too",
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
          ar: "خطأ: نسيان عامل r قطبي",
          en: "Mistake: forgetting polar r factor",
        },
        body: {
          ar: "عنصر مساحة قطبي r dr dθ لأن شرائح تتسع ببعد.",
          en: "Polar area element r dr dθ slices widen with distance.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: حدود منطقة بلا رسم",
          en: "Mistake: region bounds without drawing",
        },
        body: {
          ar: "داخلي وخارجي يختلطان؛ ارسم وصف شريحة قبل تكامل.",
          en: "Inner/outer mix; draw slice description before integrating.",
        },
      },
      {
        kind: "warning",
        title: {
          ar: "خطأ: تدرج صفر يعني قاعًا",
          en: "Mistake: zero gradient means valley",
        },
        body: {
          ar: "سرج وقمة أيضًا؛ هسيان وسياق يصنفان.",
          en: "Saddle and peak too; Hessian and context classify.",
        },
      },
    ],
    exercises: [
      {
        title: {
          ar: "تمرين: تكامل مستطيل",
          en: "Exercise: rectangle integral",
        },
        prompt: {
          ar: "احسب ∬(x+y)dA على x0..1 وy0..2 بتكامل متكرر.",
          en: "Compute ∬(x+y)dA x0..1 y0..2 iterated integral.",
        },
        requirements: {
          ar: ["داخلي y ثم x أو عكس.", "تحقق ريمان عددي."],
          en: ["Inner y then x or reverse.", "Numeric Riemann check."],
        },
        hint: {
          ar: "تكامل x مساحة2×0.5=1 وy مساحة1×2=2 مجموع3.",
          en: "X integral area2×0.5=1 y area1×2=2 total3.",
        },
        solution: {
          language: "python",
          code: "n=200\ndx,dy=1/n,2/n\napprox=sum(((i+0.5)*dx+(j+0.5)*dy)*dx*dy for i in range(n) for j in range(n))\nprint(round(approx,3))",
          explanation: {
            ar: "تقريب3 يطابق دقيقًا.",
            en: "Approximation3 matches exact.",
          },
        },
      },
      {
        title: {
          ar: "تمرين: لاغرانج بسيط",
          en: "Exercise: simple Lagrange",
        },
        prompt: {
          ar: "عظم xy بقيد x+y=10 موجبين. نقطة وقيمة؟",
          en: "Maximize xy constraint x+y=10 positive. Point and value?",
        },
        requirements: {
          ar: ["تدرجا هدف وقيد متوازيان يعطيان x=y.", "قيد يحدد5."],
          en: [
            "Objective/constraint gradients parallel gives x=y.",
            "Constraint gives5.",
          ],
        },
        hint: {
          ar: "نقطة(5,5) قيمة25.",
          en: "Point(5,5) value25.",
        },
        solution: {
          language: "python",
          code: "print(5*5)",
          explanation: {
            ar: "أمثل متوازن عند تساوي متغيرين.",
            en: "Balanced optimum equal variables.",
          },
        },
      },
    ],
    takeawaysAr: [
      "مزدوج تراكم أعمدة على منطقة.",
      "حدود من رسم ووصف شرائح.",
      "قطبي عامل r واجب.",
      "هسيان يصنف حرجة وسرجًا.",
      "لاغرانج تدرجا هدف وقيد متوازيان.",
    ],
    takeawaysEn: [
      "Double accumulates columns over region.",
      "Bounds from drawing slice description.",
      "Polar r factor required.",
      "Hessian classifies critical and saddle.",
      "Lagrange objective/constraint gradients parallel.",
    ],
    glossary: [
      {
        term: "Double integral",
        termAr: "تكامل مزدوج",
        definition: {
          ar: "تراكم دالة على منطقة ثنائية الأبعاد.",
          en: "Accumulation function over two-dimensional region.",
        },
      },
      {
        term: "Iterated integral",
        termAr: "تكامل متكرر",
        definition: {
          ar: "تكامل داخلي ثم خارجي بحدود منطقة.",
          en: "Inner then outer integral region bounds.",
        },
      },
      {
        term: "Polar coordinates",
        termAr: "إحداثيات قطبية",
        definition: {
          ar: "موضع بنصف قطر وزاوية وعنصر مساحة r.",
          en: "Position radius angle area element r.",
        },
      },
      {
        term: "Hessian",
        termAr: "هسيان",
        definition: {
          ar: "مصفوفة مشتقات ثانية لانحناء متعدد.",
          en: "Second-derivative matrix multivariable curvature.",
        },
      },
      {
        term: "Lagrange multiplier",
        termAr: "مضاعف لاغرانج",
        definition: {
          ar: "معامل موازاة تدرجين وحساسية قيد.",
          en: "Gradient parallelism coefficient constraint sensitivity.",
        },
      },
    ],
    playgroundMode: "readonly",
    code: "# Sanad Academy — Double integral demo: rectangle volume\nprint(2*4*3)",
    quiz: [
      {
        questionAr: "تكامل مزدوج ثابت3 على مساحة قاعدة8؟",
        questionEn: "Double integral constant3 base area8?",
        optionsAr: ["11", "24", "3", "8"],
        optionsEn: ["11", "24", "3", "8"],
        answer: 1,
        explanationAr: "ارتفاع في مساحة قاعدة حجم.",
        explanationEn: "Height times base area volume.",
      },
      {
        questionAr: "عنصر مساحة قطبي؟",
        questionEn: "Polar area element?",
        optionsAr: ["dr dθ", "r² dr dθ", "r dr dθ", "dθ/r"],
        optionsEn: ["dr dθ", "r² dr dθ", "r dr dθ", "dθ/r"],
        answer: 2,
        explanationAr: "شرائح تتسع مع نصف قطر.",
        explanationEn: "Slices widen with radius.",
      },
      {
        questionAr: "تدرج صفر وهسيان محدد سالب؟",
        questionEn: "Zero gradient Hessian determinant negative?",
        optionsAr: ["قاع مؤكد", "قمة مؤكدة", "لا حرجة", "نقطة سرج"],
        optionsEn: [
          "Certain valley",
          "Certain peak",
          "Not critical",
          "Saddle point",
        ],
        answer: 3,
        explanationAr: "انحناء متعاكس اتجاهين.",
        explanationEn: "Opposite curvature directions.",
      },
      {
        questionAr: "لاغرانج عند أمثل مقيد يعني؟",
        questionEn: "Lagrange at constrained optimum means?",
        optionsAr: [
          "تدرج هدف موازٍ تدرج قيد",
          "تدرجان صفر دائمًا",
          "قيد يلغى",
          "مضاعف صفر دائمًا",
        ],
        optionsEn: [
          "Objective gradient parallel constraint gradient",
          "Both gradients always zero",
          "Constraint cancels",
          "Multiplier always zero",
        ],
        answer: 0,
        explanationAr: "حركة على قيد لا تحسن هدفًا أوليًا.",
        explanationEn:
          "Movement along constraint no first-order objective improvement.",
      },
    ],
  },
];
