import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for key Calculus lessons. */
export const calculusLessonInteractives: Record<string, LessonInteractive> = {
  "calculus/calculus-from-zero-functions-rates": {
    title: {
      ar: "محاكاة: من معدل متوسط إلى لحظي (Average to Instantaneous Rate)",
      en: "Simulation: from average to instantaneous rate",
    },
    intro: {
      ar: "تتبّع قاطعًا يتقلص حول نقطة حتى يصبح مماسًا بمعدل لحظي، وانقر كل عقدة.",
      en: "Follow a secant shrinking around a point until it becomes a tangent with instantaneous rate; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "function",
        label: { ar: "دالة ومنحنى (Function)", en: "Function and curve" },
        role: { ar: "مدخل واحد لمخرج واحد", en: "One input, one output" },
        detail: {
          ar: "f(x)=x² منحنى قطع مكافئ يشتد صعودًا كلما كبر x.",
          en: "f(x)=x² is a parabola steepening as x grows.",
        },
        examples: ["f(x) = x²", "f(3) = 9"],
        hue: 265,
      },
      {
        id: "secant",
        label: {
          ar: "قاطع ومعدل متوسط (Secant)",
          en: "Secant and average rate",
        },
        role: { ar: "ميل بين نقطتين", en: "Slope between two points" },
        detail: {
          ar: "بين x=2 وx=4 معدل متوسط 6: ميل خط يصل النقطتين.",
          en: "Between x=2 and x=4 average rate 6: slope joining the points.",
        },
        examples: ["Δy/Δx = 6"],
        hue: 220,
      },
      {
        id: "shrink",
        label: {
          ar: "تقليص فترة (Shrinking Interval)",
          en: "Shrinking interval",
        },
        role: { ar: "h يقترب صفرًا", en: "h approaches zero" },
        detail: {
          ar: "فترات أصغر حول x=3 معدلاتها تقترب 6 من جهتين.",
          en: "Smaller intervals around x=3 have rates approaching 6 from both sides.",
        },
        examples: ["h → 0", "rate → 6"],
        hue: 170,
      },
      {
        id: "tangent",
        label: {
          ar: "مماس ومعدل لحظي (Tangent)",
          en: "Tangent and instant rate",
        },
        role: { ar: "ميل عند نقطة واحدة", en: "Slope at one point" },
        detail: {
          ar: "عند x=3 ميل مماس 6: سرعة عداد لحظية لا متوسط رحلة.",
          en: "At x=3 tangent slope 6: speedometer instant rate, not trip average.",
        },
        examples: ["f'(3) = 6"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · منحنى", en: "1 · Curve" },
        body: {
          ar: "دالة تربط مدخلًا بمخرج وترسم منحنى.",
          en: "A function links input to output and draws a curve.",
        },
        nodeIndex: 0,
        payload: "y = x²",
      },
      {
        title: { ar: "2 · قاطع", en: "2 · Secant" },
        body: {
          ar: "خط بين نقطتين ميله معدل متوسط.",
          en: "Line between two points, slope is average rate.",
        },
        nodeIndex: 1,
        payload: "avg rate",
      },
      {
        title: { ar: "3 · قلّص", en: "3 · Shrink" },
        body: {
          ar: "قرّب النقطة الثانية من الأولى بلا وصول.",
          en: "Move second point toward first without arriving.",
        },
        nodeIndex: 2,
        payload: "h → 0",
      },
      {
        title: { ar: "4 · مماس", en: "4 · Tangent" },
        body: {
          ar: "نهاية قواطع مماس بمعدل لحظي.",
          en: "Secant limit is tangent with instantaneous rate.",
        },
        nodeIndex: 3,
        payload: "f'(3) = 6 ✓",
      },
    ],
  },
  "calculus/derivative-definition-tangent": {
    title: {
      ar: "محاكاة: خارج قسمة فرق إلى مشتقة (Difference Quotient to Derivative)",
      en: "Simulation: difference quotient to derivative",
    },
    intro: {
      ar: "من معدل متوسط على فترة h إلى نهاية مشتقة ومماس وتقريب خطي، وانقر كل عقدة.",
      en: "From average rate over interval h to derivative limit, tangent, and linear approximation; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "quotient",
        label: {
          ar: "خارج قسمة فرق (Difference Quotient)",
          en: "Difference quotient",
        },
        role: { ar: "[f(a+h)−f(a)]/h", en: "[f(a+h)−f(a)]/h" },
        detail: {
          ar: "معدل متوسط على فترة عرضها h حول a.",
          en: "Average rate over interval width h around a.",
        },
        examples: ["h = 0.1", "avg rate"],
        hue: 265,
      },
      {
        id: "limit",
        label: { ar: "نهاية h→0 (Limit)", en: "Limit h→0" },
        role: {
          ar: "اقتراب بلا تعويض صفر",
          en: "Approach without zero substitution",
        },
        detail: {
          ar: "h لا يساوي صفرًا في حساب؛ نهاية معدلات هي مشتقة.",
          en: "H never equals zero in computation; rate limit is derivative.",
        },
        examples: ["lim h→0"],
        hue: 220,
      },
      {
        id: "derivative",
        label: { ar: "مشتقة (Derivative)", en: "Derivative" },
        role: { ar: "ميل مماس ومعدل لحظي", en: "Tangent slope, instant rate" },
        detail: {
          ar: "لx² عند3 مشتقة6 بوحدات y لكل x.",
          en: "For x² at3 derivative6 in y units per x.",
        },
        examples: ["f'(3) = 6"],
        hue: 170,
      },
      {
        id: "approx",
        label: {
          ar: "تقريب خطي (Linear Approximation)",
          en: "Linear approximation",
        },
        role: {
          ar: "مماس بديل منحنى قرب نقطة",
          en: "Tangent replaces curve near point",
        },
        detail: {
          ar: "قرب نقطة يتنبأ مماس بقيم منحنى بخطأ صغير يكبر ببعد.",
          en: "Near point tangent predicts curve values with small error growing by distance.",
        },
        examples: ["y ≈ f(a)+f'(a)(x−a)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · متوسط", en: "1 · Average" },
        body: {
          ar: "خارج قسمة فرق معدل فترة h.",
          en: "Difference quotient is interval-h average rate.",
        },
        nodeIndex: 0,
        payload: "Δy/h",
      },
      {
        title: { ar: "2 · نهاية", en: "2 · Limit" },
        body: {
          ar: "قلّص h نحو صفر من جهتين.",
          en: "Shrink h toward zero from both sides.",
        },
        nodeIndex: 1,
        payload: "h → 0",
      },
      {
        title: { ar: "3 · مشتقة", en: "3 · Derivative" },
        body: {
          ar: "نهاية مستقرة ميل مماس لحظي.",
          en: "Stable limit is instantaneous tangent slope.",
        },
        nodeIndex: 2,
        payload: "f'(a)",
      },
      {
        title: { ar: "4 · قرّب", en: "4 · Approximate" },
        body: {
          ar: "مماس يتنبأ قرب نقطة بخطأ معلن مدى.",
          en: "Tangent predicts near point with declared error range.",
        },
        nodeIndex: 3,
        payload: "approx ✓",
      },
    ],
  },
  "calculus/fundamental-theorem-calculus": {
    title: {
      ar: "محاكاة: تراكم ومعدله عكسان (Accumulation and Rate as Inverses)",
      en: "Simulation: accumulation and rate as inverses",
    },
    intro: {
      ar: "من شرائح ريمان إلى دالة تراكم فمشتقتها وحساب محدد بحدود، وانقر كل عقدة.",
      en: "From Riemann slices to accumulation function, its derivative, and definite bound computation; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "slices",
        label: { ar: "شرائح ريمان (Riemann Slices)", en: "Riemann slices" },
        role: {
          ar: "مستطيلات تراكم صغيرة",
          en: "Small accumulation rectangles",
        },
        detail: {
          ar: "كل شريحة ارتفاع f(x) في عرض dx تراكم جزئي.",
          en: "Each slice height f(x) times width dx is partial accumulation.",
        },
        examples: ["f(x) dx"],
        hue: 265,
      },
      {
        id: "accum",
        label: { ar: "دالة تراكم (Accumulation)", en: "Accumulation function" },
        role: { ar: "A(x)=∫_a^x f(t)dt", en: "A(x)=∫_a^x f(t)dt" },
        detail: {
          ar: "مساحة موقعة متراكمة حتى حد متغير x.",
          en: "Signed area accumulated up to variable bound x.",
        },
        examples: ["A(x)"],
        hue: 220,
      },
      {
        id: "deriv",
        label: {
          ar: "مشتقة تراكم (Accumulation Derivative)",
          en: "Accumulation derivative",
        },
        role: { ar: "A'(x)=f(x)", en: "A'(x)=f(x)" },
        detail: {
          ar: "معدل نمو تراكم عند طرفه ارتفاع دالة هناك.",
          en: "Accumulation growth rate at endpoint is function height there.",
        },
        examples: ["A' = f"],
        hue: 170,
      },
      {
        id: "definite",
        label: {
          ar: "محدد بحدود (Definite by Bounds)",
          en: "Definite by bounds",
        },
        role: { ar: "F(b)−F(a)", en: "F(b)−F(a)" },
        detail: {
          ar: "أي مشتقة عكسية فرق حدودها تراكم كلي وثابت يلغى.",
          en: "Any antiderivative bound difference is total accumulation; constant cancels.",
        },
        examples: ["F(b)−F(a) ✓"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: { ar: "1 · شرّح", en: "1 · Slice" },
        body: {
          ar: "قسم فترة شرائح صغيرة ارتفاعها معدل.",
          en: "Divide interval into small slices height rate.",
        },
        nodeIndex: 0,
        payload: "f(x) dx",
      },
      {
        title: { ar: "2 · راكم", en: "2 · Accumulate" },
        body: {
          ar: "اجمع شرائح حتى حد متغير x.",
          en: "Sum slices up to variable bound x.",
        },
        nodeIndex: 1,
        payload: "A(x)",
      },
      {
        title: { ar: "3 · اشتق", en: "3 · Differentiate" },
        body: {
          ar: "معدل تراكم يعيد دالة أصلية.",
          en: "Accumulation rate returns original function.",
        },
        nodeIndex: 2,
        payload: "A'(x)=f(x)",
      },
      {
        title: { ar: "4 · احسب", en: "4 · Compute" },
        body: {
          ar: "فرق مشتقة عكسية عند حدود تراكم كلي.",
          en: "Antiderivative bound difference total accumulation.",
        },
        nodeIndex: 3,
        payload: "F(b)−F(a) ✓",
      },
    ],
  },
};
