import type { LessonInteractive } from "@/data/lesson-interactives";

/** Interactive simulations for every math foundations lesson, keyed by course/lesson slug. */
export const mathFoundationsInteractives: Record<string, LessonInteractive> = {
  "math-foundations/numbers-number-line-absolute-value": {
    title: {
      ar: "محاكاة: رحلة عدد على خط الأعداد",
      en: "Simulation: a number's journey on the number line",
    },
    intro: {
      ar: "تتبّع عددًا من عائلته إلى موضعه إلى مقارنته إلى مسافته، وانقر كل عقدة.",
      en: "Follow a number from its family to its position, comparison, and distance; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "family",
        label: {
          ar: "عائلة العدد (Number Family)",
          en: "Number family",
        },
        role: {
          ar: "طبيعي أم صحيح أم نسبي",
          en: "Natural, integer, or rational",
        },
        detail: {
          ar: "−5 عدد صحيح، و3/4 نسبي، و√2 حقيقي؛ العائلة تحدد العمليات المسموحة.",
          en: "−5 is an integer, 3/4 rational, √2 real; family decides allowed operations.",
        },
        examples: ["-5", "3/4", "√2"],
        hue: 210,
      },
      {
        id: "line",
        label: {
          ar: "الموضع على الخط (Position)",
          en: "Position on the line",
        },
        role: {
          ar: "أيسر أصغر وأيمن أكبر",
          en: "Left is smaller, right is larger",
        },
        detail: {
          ar: "−5 أيسر من −2 لذلك −5 < −2 رغم أن 5 أكبر من 2.",
          en: "−5 is left of −2, so −5 < −2 even though 5 > 2.",
        },
        examples: ["-5 < -2"],
        hue: 180,
      },
      {
        id: "compare",
        label: {
          ar: "المقارنة (Comparison)",
          en: "Comparison",
        },
        role: {
          ar: "رمز يفتح نحو الأكبر",
          en: "Symbol opens toward the larger",
        },
        detail: {
          ar: "< أصغر من و> أكبر من؛ الموضع على الخط هو المعنى.",
          en: "< is less than, > greater than; line position is the meaning.",
        },
        examples: ["-2 > -5"],
        hue: 150,
      },
      {
        id: "distance",
        label: {
          ar: "القيمة المطلقة مسافة (Absolute Value)",
          en: "Absolute value as distance",
        },
        role: {
          ar: "بعد عن الصفر بلا إشارة",
          en: "Distance from zero, unsigned",
        },
        detail: {
          ar: "|−5| = 5 والمسافة بين −3 و8 هي 11.",
          en: "|−5| = 5 and distance between −3 and 8 is 11.",
        },
        examples: ["|-5|=5", "|-3-8|=11"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التصنيف",
          en: "1 · Classify",
        },
        body: {
          ar: "نحدد عائلة العدد أولًا.",
          en: "Identify the number's family first.",
        },
        nodeIndex: 0,
        payload: "-5 integer",
      },
      {
        title: {
          ar: "2 · الوضع",
          en: "2 · Place",
        },
        body: {
          ar: "نضعه على خط الأعداد.",
          en: "Place it on the number line.",
        },
        nodeIndex: 1,
        payload: "-5 < -2",
      },
      {
        title: {
          ar: "3 · المقارنة",
          en: "3 · Compare",
        },
        body: {
          ar: "نقرأ الترتيب من الموضع.",
          en: "Read order from position.",
        },
        nodeIndex: 2,
        payload: "-2 > -5",
      },
      {
        title: {
          ar: "4 · المسافة",
          en: "4 · Distance",
        },
        body: {
          ar: "نحسب البعد عن الصفر وبين عددين.",
          en: "Compute distance from zero and between numbers.",
        },
        nodeIndex: 3,
        payload: "|-5|=5",
      },
    ],
  },
  "math-foundations/arithmetic-order-of-operations": {
    title: {
      ar: "محاكاة: ترتيب العمليات خطوة خطوة",
      en: "Simulation: order of operations step by step",
    },
    intro: {
      ar: "تتبّع تعبيرًا من الأقواس إلى الأسس إلى الضرب إلى الجمع، وانقر كل عقدة.",
      en: "Follow an expression from parentheses to exponents to multiplication to addition; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "parens",
        label: {
          ar: "الأقواس أولًا (Parentheses)",
          en: "Parentheses first",
        },
        role: {
          ar: "تجبر ما بداخلها",
          en: "They force their contents",
        },
        detail: {
          ar: "(2+3)×4 = 20 لأن الجمع داخل القوس يسبق الضرب.",
          en: "(2+3)×4 = 20 because parenthesized addition precedes multiplication.",
        },
        examples: ["(2+3)*4=20"],
        hue: 210,
      },
      {
        id: "exp",
        label: {
          ar: "الأسس (Exponents)",
          en: "Exponents",
        },
        role: {
          ar: "ضرب متكرر قبل الضرب العادي",
          en: "Repeated multiplication before ordinary multiplication",
        },
        detail: {
          ar: "2×3² = 18 لأن 3² = 9 أولًا.",
          en: "2×3² = 18 because 3² = 9 first.",
        },
        examples: ["2*3^2=18"],
        hue: 180,
      },
      {
        id: "muldiv",
        label: {
          ar: "الضرب والقسمة (Multiply/Divide)",
          en: "Multiply and divide",
        },
        role: {
          ar: "من اليسار إلى اليمين",
          en: "Left to right",
        },
        detail: {
          ar: "12/3×2 = 8 لا 2؛ الترتيب اليساري يحسم.",
          en: "12/3×2 = 8, not 2; left-to-right decides.",
        },
        examples: ["12/3*2=8"],
        hue: 150,
      },
      {
        id: "addsub",
        label: {
          ar: "الجمع والطرح (Add/Subtract)",
          en: "Add and subtract",
        },
        role: {
          ar: "أخيرًا من اليسار",
          en: "Last, left to right",
        },
        detail: {
          ar: "2 + 3×4 = 14 لأن الضرب سبق الجمع.",
          en: "2 + 3×4 = 14 because multiplication preceded addition.",
        },
        examples: ["2+3*4=14"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأقواس",
          en: "1 · Parentheses",
        },
        body: {
          ar: "نحسب داخل الأقواس أولًا.",
          en: "Compute inside parentheses first.",
        },
        nodeIndex: 0,
        payload: "(2+3)=5",
      },
      {
        title: {
          ar: "2 · الأسس",
          en: "2 · Exponents",
        },
        body: {
          ar: "ثم القوى والجذور.",
          en: "Then powers and roots.",
        },
        nodeIndex: 1,
        payload: "3^2=9",
      },
      {
        title: {
          ar: "3 · الضرب والقسمة",
          en: "3 · Multiply/divide",
        },
        body: {
          ar: "ثم الضرب والقسمة يسارًا ليمين.",
          en: "Then multiply and divide left to right.",
        },
        nodeIndex: 2,
        payload: "3*4=12",
      },
      {
        title: {
          ar: "4 · الجمع والطرح",
          en: "4 · Add/subtract",
        },
        body: {
          ar: "أخيرًا الجمع والطرح.",
          en: "Finally addition and subtraction.",
        },
        nodeIndex: 3,
        payload: "2+12=14",
      },
    ],
  },
  "math-foundations/fractions-decimals-percent": {
    title: {
      ar: "محاكاة: كسر بثلاث صور",
      en: "Simulation: a fraction in three forms",
    },
    intro: {
      ar: "تتبّع 3/4 من كسر إلى عشري إلى مئوية إلى عملية، وانقر كل عقدة.",
      en: "Follow 3/4 from fraction to decimal to percent to operation; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "fraction",
        label: {
          ar: "الكسر (Fraction)",
          en: "Fraction",
        },
        role: {
          ar: "بسط يعدّ ومقام يسمّي الحجم",
          en: "Numerator counts, denominator sizes",
        },
        detail: {
          ar: "3/4 ثلاثة أجزاء من كل مقسّم أربعة.",
          en: "3/4 is three parts of a whole split in four.",
        },
        examples: ["3/4"],
        hue: 210,
      },
      {
        id: "decimal",
        label: {
          ar: "العشري (Decimal)",
          en: "Decimal",
        },
        role: {
          ar: "قسمة البسط على المقام",
          en: "Numerator divided by denominator",
        },
        detail: {
          ar: "3/4 = 0.75 بالقسمة المباشرة.",
          en: "3/4 = 0.75 by direct division.",
        },
        examples: ["0.75"],
        hue: 180,
      },
      {
        id: "percent",
        label: {
          ar: "المئوية (Percent)",
          en: "Percent",
        },
        role: {
          ar: "جزء من مئة",
          en: "Parts per hundred",
        },
        detail: {
          ar: "0.75×100 = 75%؛ خصم 25% يعني دفع 75%.",
          en: "0.75×100 = 75%; 25% off means paying 75%.",
        },
        examples: ["75%"],
        hue: 150,
      },
      {
        id: "operate",
        label: {
          ar: "العمليات (Operations)",
          en: "Operations",
        },
        role: {
          ar: "مقام موحد للجمع وقلب للقسمة",
          en: "Common denominator to add, flip to divide",
        },
        detail: {
          ar: "1/2 + 1/3 = 5/6 بمقام موحد 6.",
          en: "1/2 + 1/3 = 5/6 with common denominator 6.",
        },
        examples: ["1/2+1/3=5/6"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الكسر",
          en: "1 · Fraction",
        },
        body: {
          ar: "نقرأ البسط والمقام.",
          en: "Read numerator and denominator.",
        },
        nodeIndex: 0,
        payload: "3/4",
      },
      {
        title: {
          ar: "2 · العشري",
          en: "2 · Decimal",
        },
        body: {
          ar: "نقسم للحصول على العشري.",
          en: "Divide for the decimal.",
        },
        nodeIndex: 1,
        payload: "0.75",
      },
      {
        title: {
          ar: "3 · المئوية",
          en: "3 · Percent",
        },
        body: {
          ar: "نضرب في 100 للمئوية.",
          en: "Multiply by 100 for percent.",
        },
        nodeIndex: 2,
        payload: "75%",
      },
      {
        title: {
          ar: "4 · العملية",
          en: "4 · Operate",
        },
        body: {
          ar: "نجمع بمقام موحد.",
          en: "Add with a common denominator.",
        },
        nodeIndex: 3,
        payload: "5/6",
      },
    ],
  },
  "math-foundations/ratios-rates-proportions-units": {
    title: {
      ar: "محاكاة: من نسبة إلى معدل وحدة إلى تناسب",
      en: "Simulation: ratio to unit rate to proportion",
    },
    intro: {
      ar: "تتبّع مقارنة كميتين حتى قرار عادل، وانقر كل عقدة.",
      en: "Follow a two-quantity comparison to a fair decision; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "ratio",
        label: {
          ar: "النسبة (Ratio)",
          en: "Ratio",
        },
        role: {
          ar: "مقارنة بالقسمة تُبسّط",
          en: "Comparison by division, simplified",
        },
        detail: {
          ar: "12:18 تُبسّط إلى 2:3 بقسمة الطرفين على 6.",
          en: "12:18 simplifies to 2:3 dividing both sides by 6.",
        },
        examples: ["12:18=2:3"],
        hue: 210,
      },
      {
        id: "unit",
        label: {
          ar: "معدل الوحدة (Unit Rate)",
          en: "Unit rate",
        },
        role: {
          ar: "مقام واحد لمقارنة عادلة",
          en: "Denominator one for fair comparison",
        },
        detail: {
          ar: "240 كم في 3 ساعات يعني 80 كم/ساعة.",
          en: "240 km in 3 hours means 80 km/h.",
        },
        examples: ["80 km/h"],
        hue: 180,
      },
      {
        id: "proportion",
        label: {
          ar: "التناسب (Proportion)",
          en: "Proportion",
        },
        role: {
          ar: "مساواة نسبتين بضرب تبادلي",
          en: "Equal ratios, cross-multiply",
        },
        detail: {
          ar: "8/100 = x/350 يعطي x = 28.",
          en: "8/100 = x/350 gives x = 28.",
        },
        examples: ["x=28"],
        hue: 150,
      },
      {
        id: "units",
        label: {
          ar: "تحويل الوحدات (Units)",
          en: "Unit conversion",
        },
        role: {
          ar: "ضرب في كسر يساوي واحدًا",
          en: "Multiply by a fraction equal to one",
        },
        detail: {
          ar: "90 كم/ساعة = 25 م/ث بالقسمة على 3.6.",
          en: "90 km/h = 25 m/s dividing by 3.6.",
        },
        examples: ["25 m/s"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النسبة",
          en: "1 · Ratio",
        },
        body: {
          ar: "نبسّط النسبة أولًا.",
          en: "Simplify the ratio first.",
        },
        nodeIndex: 0,
        payload: "2:3",
      },
      {
        title: {
          ar: "2 · معدل الوحدة",
          en: "2 · Unit rate",
        },
        body: {
          ar: "نجعل المقام واحدًا.",
          en: "Make the denominator one.",
        },
        nodeIndex: 1,
        payload: "80 km/h",
      },
      {
        title: {
          ar: "3 · التناسب",
          en: "3 · Proportion",
        },
        body: {
          ar: "نحل بالضرب التبادلي.",
          en: "Solve by cross-multiplication.",
        },
        nodeIndex: 2,
        payload: "x=28",
      },
      {
        title: {
          ar: "4 · الوحدات",
          en: "4 · Units",
        },
        body: {
          ar: "نحوّل الوحدة بكسور الواحد.",
          en: "Convert units with fractions of one.",
        },
        nodeIndex: 3,
        payload: "25 m/s",
      },
    ],
  },
  "math-foundations/variables-expressions-simplifying": {
    title: {
      ar: "محاكاة: تعبير جبري يُبسّط ويُعوّض",
      en: "Simulation: an algebraic expression simplified and substituted",
    },
    intro: {
      ar: "تتبّع تعبيرًا من حدوده إلى تبسيطه إلى قيمته، وانقر كل عقدة.",
      en: "Follow an expression from its terms to simplification to value; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "terms",
        label: {
          ar: "الحدود والمعامل (Terms)",
          en: "Terms and coefficient",
        },
        role: {
          ar: "معامل وثابت ومتغير",
          en: "Coefficient, constant, variable",
        },
        detail: {
          ar: "في 3x + 5 المعامل 3 والثابت 5 والحدان 3x و5.",
          en: "In 3x + 5, coefficient 3, constant 5, terms 3x and 5.",
        },
        examples: ["3x+5"],
        hue: 210,
      },
      {
        id: "like",
        label: {
          ar: "حدود متشابهة (Like Terms)",
          en: "Like terms",
        },
        role: {
          ar: "نفس الحرف والأس فقط",
          en: "Same letter and exponent only",
        },
        detail: {
          ar: "4x − 2x = 2x أما 2x + 3 فتبقى كما هي.",
          en: "4x − 2x = 2x, while 2x + 3 stays as is.",
        },
        examples: ["2x"],
        hue: 180,
      },
      {
        id: "expand",
        label: {
          ar: "فك الأقواس (Expand)",
          en: "Expand parentheses",
        },
        role: {
          ar: "توزيع على كل حد",
          en: "Distribute to every term",
        },
        detail: {
          ar: "3(x + 2) − x = 2x + 6 بعد الفك والجمع.",
          en: "3(x + 2) − x = 2x + 6 after expanding and combining.",
        },
        examples: ["2x+6"],
        hue: 150,
      },
      {
        id: "substitute",
        label: {
          ar: "التعويض (Substitution)",
          en: "Substitution",
        },
        role: {
          ar: "قيمة مكان المتغير",
          en: "A value in place of the variable",
        },
        detail: {
          ar: "3x + 5 عند x = 4 تساوي 17؛ آلة مدخل ومخرج.",
          en: "3x + 5 at x = 4 equals 17; an input-output machine.",
        },
        examples: ["f(4)=17"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحدود",
          en: "1 · Terms",
        },
        body: {
          ar: "نحدد المعامل والثابت.",
          en: "Identify coefficient and constant.",
        },
        nodeIndex: 0,
        payload: "3x+5",
      },
      {
        title: {
          ar: "2 · التشابه",
          en: "2 · Like terms",
        },
        body: {
          ar: "نجمع المتشابه فقط.",
          en: "Combine like terms only.",
        },
        nodeIndex: 1,
        payload: "2x",
      },
      {
        title: {
          ar: "3 · الفك",
          en: "3 · Expand",
        },
        body: {
          ar: "نفك الأقواس بالتوزيع.",
          en: "Expand by distribution.",
        },
        nodeIndex: 2,
        payload: "2x+6",
      },
      {
        title: {
          ar: "4 · التعويض",
          en: "4 · Substitute",
        },
        body: {
          ar: "نعوّض بقيمة ونتحقق.",
          en: "Substitute a value and verify.",
        },
        nodeIndex: 3,
        payload: "17",
      },
    ],
  },
  "math-foundations/powers-roots-scientific-notation": {
    title: {
      ar: "محاكاة: قوة وجذر وترميز علمي",
      en: "Simulation: power, root, and scientific notation",
    },
    intro: {
      ar: "تتبّع عددًا من ضرب متكرر إلى جذر إلى ترميز علمي، وانقر كل عقدة.",
      en: "Follow a number from repeated multiplication to root to scientific notation; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "power",
        label: {
          ar: "القوة (Power)",
          en: "Power",
        },
        role: {
          ar: "أس يعدّ مرات الضرب",
          en: "Exponent counts multiplications",
        },
        detail: {
          ar: "2⁵ = 32 ضرب 2 في نفسها خمس مرات.",
          en: "2⁵ = 32, multiplying 2 by itself five times.",
        },
        examples: ["2^5=32"],
        hue: 210,
      },
      {
        id: "laws",
        label: {
          ar: "قوانين الأسس (Exponent Laws)",
          en: "Exponent laws",
        },
        role: {
          ar: "عدّ عوامل لا حفظ",
          en: "Counting factors, not memorization",
        },
        detail: {
          ar: "x³·x⁴ = x⁷ بجمع الأسين عدًّا للعوامل.",
          en: "x³·x⁴ = x⁷ by adding exponents, counting factors.",
        },
        examples: ["x^7"],
        hue: 180,
      },
      {
        id: "root",
        label: {
          ar: "الجذر التربيعي (Square Root)",
          en: "Square root",
        },
        role: {
          ar: "عكس التربيع",
          en: "Inverse of squaring",
        },
        detail: {
          ar: "√144 = 12 لأن 12² = 144.",
          en: "√144 = 12 because 12² = 144.",
        },
        examples: ["√144=12"],
        hue: 150,
      },
      {
        id: "scientific",
        label: {
          ar: "الترميز العلمي (Scientific Notation)",
          en: "Scientific notation",
        },
        role: {
          ar: "معامل في قوة عشرة",
          en: "Coefficient times power of ten",
        },
        detail: {
          ar: "3.2×10⁶ = 3,200,000 و4.5×10⁻³ = 0.0045.",
          en: "3.2×10⁶ = 3,200,000 and 4.5×10⁻³ = 0.0045.",
        },
        examples: ["3.2e6"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القوة",
          en: "1 · Power",
        },
        body: {
          ar: "نكتب الضرب المتكرر أسًا.",
          en: "Write repeated multiplication as a power.",
        },
        nodeIndex: 0,
        payload: "2^5",
      },
      {
        title: {
          ar: "2 · القوانين",
          en: "2 · Laws",
        },
        body: {
          ar: "نعدّ العوامل لتطبيق القانون.",
          en: "Count factors to apply the law.",
        },
        nodeIndex: 1,
        payload: "x^7",
      },
      {
        title: {
          ar: "3 · الجذر",
          en: "3 · Root",
        },
        body: {
          ar: "نعكس التربيع بالجذر.",
          en: "Invert squaring with the root.",
        },
        nodeIndex: 2,
        payload: "12",
      },
      {
        title: {
          ar: "4 · الترميز",
          en: "4 · Notation",
        },
        body: {
          ar: "نكتب الكبير والصغير علميًا.",
          en: "Write large and small scientifically.",
        },
        nodeIndex: 3,
        payload: "3.2e6",
      },
    ],
  },
  "math-foundations/linear-equations-one-variable": {
    title: {
      ar: "محاكاة: ميزان معادلة يتوازن",
      en: "Simulation: an equation balance leveling",
    },
    intro: {
      ar: "تتبّع معادلة من بناءها إلى فكها إلى التحقق، وانقر كل عقدة.",
      en: "Follow an equation from construction to undoing to verification; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "balance",
        label: {
          ar: "الميزان (Balance)",
          en: "Balance",
        },
        role: {
          ar: "عملية على الطرفين معًا",
          en: "Operation on both sides",
        },
        detail: {
          ar: "ما تفعله بطرف افعله بالآخر فيبقى التوازن.",
          en: "Whatever you do to one side, do to the other.",
        },
        examples: ["2x+3=11"],
        hue: 210,
      },
      {
        id: "undo",
        label: {
          ar: "عمليات عكسية (Inverse Operations)",
          en: "Inverse operations",
        },
        role: {
          ar: "فك آخر بناء أولًا",
          en: "Undo last-built first",
        },
        detail: {
          ar: "اطرح 3 ثم اقسم على 2 فيبقى x = 4.",
          en: "Subtract 3, then divide by 2, leaving x = 4.",
        },
        examples: ["x=4"],
        hue: 180,
      },
      {
        id: "gather",
        label: {
          ar: "جمع المتغير (Gather)",
          en: "Gather the variable",
        },
        role: {
          ar: "طرف للمتغير وطرف للثوابت",
          en: "One side variable, one constants",
        },
        detail: {
          ar: "5x − 2 = 3x + 6 تصبح 2x = 8 ثم x = 4.",
          en: "5x − 2 = 3x + 6 becomes 2x = 8, then x = 4.",
        },
        examples: ["2x=8"],
        hue: 150,
      },
      {
        id: "verify",
        label: {
          ar: "التحقق (Verify)",
          en: "Verify",
        },
        role: {
          ar: "تعويض في الأصلية",
          en: "Substitute into the original",
        },
        detail: {
          ar: "2×4 + 3 = 11 يطابق الطرف الأيمن فالحل صحيح.",
          en: "2×4 + 3 = 11 matches the right side; solution correct.",
        },
        examples: ["11=11"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الميزان",
          en: "1 · Balance",
        },
        body: {
          ar: "نقرأ المعادلة توازنًا.",
          en: "Read the equation as balance.",
        },
        nodeIndex: 0,
        payload: "2x+3=11",
      },
      {
        title: {
          ar: "2 · الفك",
          en: "2 · Undo",
        },
        body: {
          ar: "نعكس العمليات بترتيب عكسي.",
          en: "Reverse operations in reverse order.",
        },
        nodeIndex: 1,
        payload: "x=4",
      },
      {
        title: {
          ar: "3 · الجمع",
          en: "3 · Gather",
        },
        body: {
          ar: "نجمع المتغير في طرف.",
          en: "Gather the variable on one side.",
        },
        nodeIndex: 2,
        payload: "2x=8",
      },
      {
        title: {
          ar: "4 · التحقق",
          en: "4 · Verify",
        },
        body: {
          ar: "نعوّض في الأصلية.",
          en: "Substitute into the original.",
        },
        nodeIndex: 3,
        payload: "11=11",
      },
    ],
  },
  "math-foundations/inequalities-intervals-absolute-value": {
    title: {
      ar: "محاكاة: حل متباينة فترة على الخط",
      en: "Simulation: an inequality solution as an interval",
    },
    intro: {
      ar: "تتبّع متباينة من حلها إلى قلب الإشارة إلى الفترة، وانقر كل عقدة.",
      en: "Follow an inequality from solving to sign flip to interval; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "many",
        label: {
          ar: "حلول كثيرة (Many Solutions)",
          en: "Many solutions",
        },
        role: {
          ar: "مجموعة قيم لا عدد واحد",
          en: "A value set, not one number",
        },
        detail: {
          ar: "2x + 3 < 11 حلها كل x أصغر من 4.",
          en: "2x + 3 < 11 is solved by every x below 4.",
        },
        examples: ["x<4"],
        hue: 210,
      },
      {
        id: "flip",
        label: {
          ar: "قلب الإشارة (Sign Flip)",
          en: "Sign flip",
        },
        role: {
          ar: "عند الضرب أو القسمة على سالب",
          en: "When multiplying or dividing by a negative",
        },
        detail: {
          ar: "−3x > 12 تصبح x < −4 بعد القسمة والقلب.",
          en: "−3x > 12 becomes x < −4 after dividing and flipping.",
        },
        examples: ["x<-4"],
        hue: 180,
      },
      {
        id: "interval",
        label: {
          ar: "ترميز الفترة (Interval)",
          en: "Interval notation",
        },
        role: {
          ar: "مربع يشمل ودائري يستبعد",
          en: "Square includes, round excludes",
        },
        detail: {
          ar: "−1 ≤ x < 5 هي [−1, 5) واللانهاية دائرية دائمًا.",
          en: "−1 ≤ x < 5 is [−1, 5); infinity is always round.",
        },
        examples: ["[-1,5)"],
        hue: 150,
      },
      {
        id: "absdist",
        label: {
          ar: "قيمة مطلقة مسافة (Absolute Distance)",
          en: "Absolute distance",
        },
        role: {
          ar: "داخل فترة أو خارجها",
          en: "Inside an interval or outside",
        },
        detail: {
          ar: "|x − 3| < 5 تعني الفترة (−2, 8).",
          en: "|x − 3| < 5 means the interval (−2, 8).",
        },
        examples: ["(-2,8)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الحلول",
          en: "1 · Solutions",
        },
        body: {
          ar: "نرى الحل مجموعة قيم.",
          en: "See the solution as a value set.",
        },
        nodeIndex: 0,
        payload: "x<4",
      },
      {
        title: {
          ar: "2 · القلب",
          en: "2 · Flip",
        },
        body: {
          ar: "نقلب عند القسمة على سالب.",
          en: "Flip when dividing by a negative.",
        },
        nodeIndex: 1,
        payload: "x<-4",
      },
      {
        title: {
          ar: "3 · الفترة",
          en: "3 · Interval",
        },
        body: {
          ar: "نكتب الحل ترميز فترة.",
          en: "Write the solution in interval notation.",
        },
        nodeIndex: 2,
        payload: "[-1,5)",
      },
      {
        title: {
          ar: "4 · المسافة",
          en: "4 · Distance",
        },
        body: {
          ar: "نفسر القيمة المطلقة مسافة.",
          en: "Interpret absolute value as distance.",
        },
        nodeIndex: 3,
        payload: "(-2,8)",
      },
    ],
  },
  "math-foundations/coordinate-plane-slope-lines": {
    title: {
      ar: "محاكاة: من نقطتين إلى معادلة خط",
      en: "Simulation: from two points to a line's equation",
    },
    intro: {
      ar: "تتبّع خطًا من نقطتيه إلى ميله إلى معادلته إلى معناه، وانقر كل عقدة.",
      en: "Follow a line from its two points to slope to equation to meaning; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "points",
        label: {
          ar: "نقطتان (Two Points)",
          en: "Two points",
        },
        role: {
          ar: "زوجان مرتبان أفقي ثم عمودي",
          en: "Ordered pairs, horizontal then vertical",
        },
        detail: {
          ar: "(1,3) و(4,9) نقطتا الخط في مثالنا.",
          en: "(1,3) and (4,9) are our example line's points.",
        },
        examples: ["(1,3)", "(4,9)"],
        hue: 210,
      },
      {
        id: "slope",
        label: {
          ar: "الميل (Slope)",
          en: "Slope",
        },
        role: {
          ar: "فرق y على فرق x معدلًا",
          en: "y difference over x difference, a rate",
        },
        detail: {
          ar: "الميل (9−3)/(4−1) = 2: صعود وحدتين لكل خطوة.",
          en: "Slope (9−3)/(4−1) = 2: climb two per step.",
        },
        examples: ["m=2"],
        hue: 180,
      },
      {
        id: "equation",
        label: {
          ar: "المعادلة (Equation)",
          en: "Equation",
        },
        role: {
          ar: "y = mx + b بمقطع b",
          en: "y = mx + b with intercept b",
        },
        detail: {
          ar: "الخط y = 2x + 1 مقطعه الصادي 1.",
          en: "The line y = 2x + 1 has y-intercept 1.",
        },
        examples: ["y=2x+1"],
        hue: 150,
      },
      {
        id: "meaning",
        label: {
          ar: "المعنى (Meaning)",
          en: "Meaning",
        },
        role: {
          ar: "ميل معدل ومقطع بداية",
          en: "Slope a rate, intercept a start",
        },
        detail: {
          ar: "مبيعات y = 8x + 50: نمو 8 شهريًا من بداية 50.",
          en: "Sales y = 8x + 50: growth 8 monthly from start 50.",
        },
        examples: ["8/month"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النقطتان",
          en: "1 · Points",
        },
        body: {
          ar: "نحدد نقطتي الخط.",
          en: "Fix the line's two points.",
        },
        nodeIndex: 0,
        payload: "(1,3) (4,9)",
      },
      {
        title: {
          ar: "2 · الميل",
          en: "2 · Slope",
        },
        body: {
          ar: "نحسب فرق y على فرق x.",
          en: "Compute y difference over x difference.",
        },
        nodeIndex: 1,
        payload: "m=2",
      },
      {
        title: {
          ar: "3 · المعادلة",
          en: "3 · Equation",
        },
        body: {
          ar: "نكتب y = mx + b.",
          en: "Write y = mx + b.",
        },
        nodeIndex: 2,
        payload: "y=2x+1",
      },
      {
        title: {
          ar: "4 · المعنى",
          en: "4 · Meaning",
        },
        body: {
          ar: "نفسر الميل والمقطع بوحدات.",
          en: "Interpret slope and intercept with units.",
        },
        nodeIndex: 3,
        payload: "rate+start",
      },
    ],
  },
  "math-foundations/systems-of-linear-equations": {
    title: {
      ar: "محاكاة: خطان يتقاطعان في حل",
      en: "Simulation: two lines intersecting in a solution",
    },
    intro: {
      ar: "تتبّع نظامًا من معادلتيه إلى حله إلى تصنيفه، وانقر كل عقدة.",
      en: "Follow a system from its equations to solution to classification; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "two",
        label: {
          ar: "معادلتان (Two Equations)",
          en: "Two equations",
        },
        role: {
          ar: "كل واحدة خط",
          en: "Each one a line",
        },
        detail: {
          ar: "x + y = 7 وx − y = 1 خطان في المستوى.",
          en: "x + y = 7 and x − y = 1 are two lines in the plane.",
        },
        examples: ["x+y=7", "x-y=1"],
        hue: 210,
      },
      {
        id: "elim",
        label: {
          ar: "الحذف (Elimination)",
          en: "Elimination",
        },
        role: {
          ar: "جمع يخفي متغيرًا",
          en: "Adding hides a variable",
        },
        detail: {
          ar: "بجمع المعادلتين 2x = 8 فـx = 4 وy = 3.",
          en: "Adding gives 2x = 8, so x = 4, y = 3.",
        },
        examples: ["(4,3)"],
        hue: 180,
      },
      {
        id: "subst",
        label: {
          ar: "التعويض (Substitution)",
          en: "Substitution",
        },
        role: {
          ar: "متغير معزول في الأخرى",
          en: "Isolated variable into the other",
        },
        detail: {
          ar: "y = 2x + 1 في x + y = 7 يعطي x = 2 وy = 5.",
          en: "y = 2x + 1 into x + y = 7 gives x = 2, y = 5.",
        },
        examples: ["(2,5)"],
        hue: 150,
      },
      {
        id: "classify",
        label: {
          ar: "التصنيف (Classify)",
          en: "Classify",
        },
        role: {
          ar: "واحد أو لا حل أو لا نهائي",
          en: "One, none, or infinitely many",
        },
        detail: {
          ar: "متوازيان لا حل وخط مكرر حلول لا نهائية.",
          en: "Parallel means no solution; repeated line, infinitely many.",
        },
        examples: ["1 / 0 / ∞"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المعادلتان",
          en: "1 · Equations",
        },
        body: {
          ar: "نقرأ كل معادلة خطًا.",
          en: "Read each equation as a line.",
        },
        nodeIndex: 0,
        payload: "2 lines",
      },
      {
        title: {
          ar: "2 · الحذف",
          en: "2 · Eliminate",
        },
        body: {
          ar: "نجمع لإخفاء متغير.",
          en: "Add to hide a variable.",
        },
        nodeIndex: 1,
        payload: "2x=8",
      },
      {
        title: {
          ar: "3 · التعويض",
          en: "3 · Substitute",
        },
        body: {
          ar: "نعوّض معزولًا في الأخرى.",
          en: "Substitute the isolated variable.",
        },
        nodeIndex: 2,
        payload: "(2,5)",
      },
      {
        title: {
          ar: "4 · التصنيف",
          en: "4 · Classify",
        },
        body: {
          ar: "نصنّف عدد الحلول هندسيًا.",
          en: "Classify solution count geometrically.",
        },
        nodeIndex: 3,
        payload: "1/0/∞",
      },
    ],
  },
  "math-foundations/functions-notation-domain-range": {
    title: {
      ar: "محاكاة: آلة دالة مدخل ومخرج",
      en: "Simulation: a function machine, input and output",
    },
    intro: {
      ar: "تتبّع قيمة تدخل دالة وتخرج، مع مجالها ومداها، وانقر كل عقدة.",
      en: "Follow a value entering and leaving a function, with domain and range; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "input",
        label: {
          ar: "المدخل (Input)",
          en: "Input",
        },
        role: {
          ar: "من المجال المسموح",
          en: "From the allowed domain",
        },
        detail: {
          ar: "مدخل 3 في f(x) = x² − 2x من مجال كل الحقيقي.",
          en: "Input 3 into f(x) = x² − 2x from all-real domain.",
        },
        examples: ["x=3"],
        hue: 210,
      },
      {
        id: "rule",
        label: {
          ar: "القاعدة (Rule)",
          en: "Rule",
        },
        role: {
          ar: "مخرج واحد لكل مدخل",
          en: "One output per input",
        },
        detail: {
          ar: "القاعدة تربّع ثم تطرح ضعف المدخل.",
          en: "The rule squares, then subtracts twice the input.",
        },
        examples: ["x²-2x"],
        hue: 180,
      },
      {
        id: "output",
        label: {
          ar: "المخرج (Output)",
          en: "Output",
        },
        role: {
          ar: "قيمة f عند المدخل",
          en: "f's value at the input",
        },
        detail: {
          ar: "f(3) = 3 وf(−1) = 3 أيضًا: تكرار مخرج مسموح.",
          en: "f(3) = 3 and f(−1) = 3 too: repeated output allowed.",
        },
        examples: ["f(3)=3"],
        hue: 150,
      },
      {
        id: "domain",
        label: {
          ar: "المجال والمدى (Domain/Range)",
          en: "Domain and range",
        },
        role: {
          ar: "قيود مقام وجذر وسياق",
          en: "Denominator, root, context restrictions",
        },
        detail: {
          ar: "1/(x−2) مجالها كل الحقيقي عدا 2.",
          en: "1/(x−2) has domain all reals except 2.",
        },
        examples: ["x≠2"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المدخل",
          en: "1 · Input",
        },
        body: {
          ar: "نختار مدخلًا من المجال.",
          en: "Choose an input from the domain.",
        },
        nodeIndex: 0,
        payload: "x=3",
      },
      {
        title: {
          ar: "2 · القاعدة",
          en: "2 · Rule",
        },
        body: {
          ar: "نطبق قاعدة الدالة.",
          en: "Apply the function's rule.",
        },
        nodeIndex: 1,
        payload: "9-6",
      },
      {
        title: {
          ar: "3 · المخرج",
          en: "3 · Output",
        },
        body: {
          ar: "نقرأ قيمة f عند المدخل.",
          en: "Read f's value at the input.",
        },
        nodeIndex: 2,
        payload: "3",
      },
      {
        title: {
          ar: "4 · المجال",
          en: "4 · Domain",
        },
        body: {
          ar: "نتحقق من قيود المجال.",
          en: "Check domain restrictions.",
        },
        nodeIndex: 3,
        payload: "x≠2",
      },
    ],
  },
  "math-foundations/function-graphs-transformations": {
    title: {
      ar: "محاكاة: رسم يتحول إزاحة وتمديدًا",
      en: "Simulation: a graph shifting and stretching",
    },
    intro: {
      ar: "تتبّع قطعًا أساسيًا يزاح ويمدّد وينعكس، وانقر كل عقدة.",
      en: "Follow a parent parabola shifting, stretching, and reflecting; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "parent",
        label: {
          ar: "الأساسي (Parent)",
          en: "Parent",
        },
        role: {
          ar: "y = x² قاعه الأصل",
          en: "y = x², vertex at origin",
        },
        detail: {
          ar: "القطع الأساسي قاعه (0,0) وينفتح أعلى.",
          en: "The parent parabola has vertex (0,0), opening upward.",
        },
        examples: ["y=x²"],
        hue: 210,
      },
      {
        id: "shift",
        label: {
          ar: "الإزاحة (Shift)",
          en: "Shift",
        },
        role: {
          ar: "أفقي بعكس الإشارة وعمودي بها",
          en: "Horizontal sign-reversed, vertical direct",
        },
        detail: {
          ar: "(x − 3)² + 2 قاعه (3,2): يمينًا 3 وصعودًا 2.",
          en: "(x − 3)² + 2 has vertex (3,2): right 3, up 2.",
        },
        examples: ["(3,2)"],
        hue: 180,
      },
      {
        id: "stretch",
        label: {
          ar: "التمديد (Stretch)",
          en: "Stretch",
        },
        role: {
          ar: "معامل أكبر من 1 يضيّق",
          en: "Coefficient above 1 narrows",
        },
        detail: {
          ar: "2x² أضيق من x² لأن القيم تكبر أسرع.",
          en: "2x² is narrower than x² because values grow faster.",
        },
        examples: ["2x²"],
        hue: 150,
      },
      {
        id: "reflect",
        label: {
          ar: "الانعكاس (Reflection)",
          en: "Reflection",
        },
        role: {
          ar: "سالب يقلب حول محور x",
          en: "Negative flips about the x-axis",
        },
        detail: {
          ar: "−x² ينفتح أسفل وقاعه يصبح قمة.",
          en: "−x² opens downward; its vertex becomes a maximum.",
        },
        examples: ["-x²"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الأساسي",
          en: "1 · Parent",
        },
        body: {
          ar: "نبدأ بالدالة الأساسية.",
          en: "Start with the parent function.",
        },
        nodeIndex: 0,
        payload: "y=x²",
      },
      {
        title: {
          ar: "2 · الإزاحة",
          en: "2 · Shift",
        },
        body: {
          ar: "نزيح أفقيًا وعموديًا.",
          en: "Shift horizontally and vertically.",
        },
        nodeIndex: 1,
        payload: "(3,2)",
      },
      {
        title: {
          ar: "3 · التمديد",
          en: "3 · Stretch",
        },
        body: {
          ar: "نمدّد عموديًا بالمعامل.",
          en: "Stretch vertically by the coefficient.",
        },
        nodeIndex: 2,
        payload: "2x²",
      },
      {
        title: {
          ar: "4 · الانعكاس",
          en: "4 · Reflect",
        },
        body: {
          ar: "نعكس بالإشارة السالبة.",
          en: "Reflect with the negative sign.",
        },
        nodeIndex: 3,
        payload: "-x²",
      },
    ],
  },
  "math-foundations/quadratic-equations-parabolas": {
    title: {
      ar: "محاكاة: قطع مكافئ جذراه وقاعه",
      en: "Simulation: a parabola, its roots and vertex",
    },
    intro: {
      ar: "تتبّع تربيعية من تحليلها إلى جذريها إلى قاعها، وانقر كل عقدة.",
      en: "Follow a quadratic from factoring to roots to vertex; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "factor",
        label: {
          ar: "التحليل (Factoring)",
          en: "Factoring",
        },
        role: {
          ar: "عاملان مجموعهما وحاصل ضربهما",
          en: "Two factors by sum and product",
        },
        detail: {
          ar: "x² + 5x + 6 = (x + 2)(x + 3).",
          en: "x² + 5x + 6 = (x + 2)(x + 3).",
        },
        examples: ["(x+2)(x+3)"],
        hue: 210,
      },
      {
        id: "roots",
        label: {
          ar: "الجذران (Roots)",
          en: "Roots",
        },
        role: {
          ar: "تقاطع محور x حيث القيمة صفر",
          en: "x-axis crossings where value is zero",
        },
        detail: {
          ar: "الحلان −2 و−3 بخاصية الضرب الصفري.",
          en: "Solutions −2 and −3 by the zero-product property.",
        },
        examples: ["-2, -3"],
        hue: 180,
      },
      {
        id: "formula",
        label: {
          ar: "الصيغة العامة (Formula)",
          en: "Quadratic formula",
        },
        role: {
          ar: "مميز يعدّ الحلول",
          en: "Discriminant counts solutions",
        },
        detail: {
          ar: "D موجب حلان وصفر مكرر وسالب لا حل حقيقي.",
          en: "D positive: two; zero: repeated; negative: no real solution.",
        },
        examples: ["D=b²-4ac"],
        hue: 150,
      },
      {
        id: "vertex",
        label: {
          ar: "القاع (Vertex)",
          en: "Vertex",
        },
        role: {
          ar: "عند −b/(2a) قيمة قصوى",
          en: "At −b/(2a), extreme value",
        },
        detail: {
          ar: "قاع مثالنا عند −2.5 وقيمته −0.25 صغرى.",
          en: "Our example's vertex at −2.5, value −0.25, a minimum.",
        },
        examples: ["(-2.5,-0.25)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · التحليل",
          en: "1 · Factor",
        },
        body: {
          ar: "نحلّل لعاملين.",
          en: "Factor into two factors.",
        },
        nodeIndex: 0,
        payload: "(x+2)(x+3)",
      },
      {
        title: {
          ar: "2 · الجذران",
          en: "2 · Roots",
        },
        body: {
          ar: "نصفّر كل عامل.",
          en: "Zero each factor.",
        },
        nodeIndex: 1,
        payload: "-2, -3",
      },
      {
        title: {
          ar: "3 · الصيغة",
          en: "3 · Formula",
        },
        body: {
          ar: "نستخدم الصيغة والمميز عند الحاجة.",
          en: "Use formula and discriminant when needed.",
        },
        nodeIndex: 2,
        payload: "D",
      },
      {
        title: {
          ar: "4 · القاع",
          en: "4 · Vertex",
        },
        body: {
          ar: "نوجد القاع وقيمته القصوى.",
          en: "Find vertex and extreme value.",
        },
        nodeIndex: 3,
        payload: "(-2.5,-0.25)",
      },
    ],
  },
  "math-foundations/polynomials-factoring-rational-expressions": {
    title: {
      ar: "محاكاة: كثير حدود يُحلّل ويُختصر",
      en: "Simulation: a polynomial factored and cancelled",
    },
    intro: {
      ar: "تتبّع تعبيرًا من درجته إلى تحليله إلى اختصاره بقيوده، وانقر كل عقدة.",
      en: "Follow an expression from degree to factoring to cancellation with restrictions; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "degree",
        label: {
          ar: "الدرجة (Degree)",
          en: "Degree",
        },
        role: {
          ar: "أعلى أس ومعامله الرئيسي",
          en: "Highest exponent and leading coefficient",
        },
        detail: {
          ar: "3x⁴ − 2x + 7 درجته 4 ومعامله الرئيسي 3.",
          en: "3x⁴ − 2x + 7 has degree 4, leading coefficient 3.",
        },
        examples: ["deg 4"],
        hue: 210,
      },
      {
        id: "common",
        label: {
          ar: "عامل مشترك (Common Factor)",
          en: "Common factor",
        },
        role: {
          ar: "أول خطوة تحليل دائمًا",
          en: "Always the first factoring step",
        },
        detail: {
          ar: "2x² − 8 = 2(x² − 4) قبل فرق المربعين.",
          en: "2x² − 8 = 2(x² − 4) before difference of squares.",
        },
        examples: ["2(x²-4)"],
        hue: 180,
      },
      {
        id: "diffsq",
        label: {
          ar: "فرق مربعين (Difference of Squares)",
          en: "Difference of squares",
        },
        role: {
          ar: "a² − b² عاملان متقابلان",
          en: "a² − b² into conjugate factors",
        },
        detail: {
          ar: "x² − 16 = (x − 4)(x + 4).",
          en: "x² − 16 = (x − 4)(x + 4).",
        },
        examples: ["(x-4)(x+4)"],
        hue: 150,
      },
      {
        id: "cancel",
        label: {
          ar: "اختصار بقيود (Cancel)",
          en: "Cancel with restrictions",
        },
        role: {
          ar: "عوامل كاملة وقيد يبقى",
          en: "Whole factors; restriction stays",
        },
        detail: {
          ar: "(x² − 9)/(x − 3) = x + 3 بشرط x ≠ 3.",
          en: "(x² − 9)/(x − 3) = x + 3 provided x ≠ 3.",
        },
        examples: ["x+3, x≠3"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · الدرجة",
          en: "1 · Degree",
        },
        body: {
          ar: "نحدد الدرجة والمعامل الرئيسي.",
          en: "Identify degree and leading coefficient.",
        },
        nodeIndex: 0,
        payload: "deg 4",
      },
      {
        title: {
          ar: "2 · المشترك",
          en: "2 · Common",
        },
        body: {
          ar: "نخرج العامل المشترك أولًا.",
          en: "Factor out the common factor first.",
        },
        nodeIndex: 1,
        payload: "2(x²-4)",
      },
      {
        title: {
          ar: "3 · فرق المربعين",
          en: "3 · Diff. squares",
        },
        body: {
          ar: "نحلّل فرق المربعين.",
          en: "Factor the difference of squares.",
        },
        nodeIndex: 2,
        payload: "(x-4)(x+4)",
      },
      {
        title: {
          ar: "4 · الاختصار",
          en: "4 · Cancel",
        },
        body: {
          ar: "نختصر عاملًا ونكتب القيد.",
          en: "Cancel a factor and state the restriction.",
        },
        nodeIndex: 3,
        payload: "x≠3",
      },
    ],
  },
  "math-foundations/exponential-functions-growth-decay": {
    title: {
      ar: "محاكاة: نمو أسي يتسارع واضمحلال يتباطأ",
      en: "Simulation: exponential growth accelerating, decay slowing",
    },
    intro: {
      ar: "قارن خطيًا بأسي من بداية واحدة حتى انفجار الفجوة، وانقر كل عقدة.",
      en: "Compare linear and exponential from one start until the gap explodes; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "start",
        label: {
          ar: "البداية (Start)",
          en: "Start",
        },
        role: {
          ar: "قيمة a عند الزمن صفر",
          en: "Value a at time zero",
        },
        detail: {
          ar: "النموذجان يبدآن 100 في مثالنا.",
          en: "Both models start at 100 in our example.",
        },
        examples: ["a=100"],
        hue: 210,
      },
      {
        id: "linear",
        label: {
          ar: "الخطي يضيف (Linear Adds)",
          en: "Linear adds",
        },
        role: {
          ar: "ثابت كل خطوة",
          en: "A constant each step",
        },
        detail: {
          ar: "خطي يضيف 10 فيصل 200 بعد عشر خطوات.",
          en: "Linear adds 10, reaching 200 after ten steps.",
        },
        examples: ["200"],
        hue: 180,
      },
      {
        id: "expo",
        label: {
          ar: "الأسي يضرب (Exponential Multiplies)",
          en: "Exponential multiplies",
        },
        role: {
          ar: "عامل نمو كل خطوة",
          en: "Growth factor each step",
        },
        detail: {
          ar: "أسي يضرب في 1.1 فيصل نحو 259 بعد عشر خطوات.",
          en: "Exponential multiplies by 1.1, reaching about 259 after ten.",
        },
        examples: ["259"],
        hue: 150,
      },
      {
        id: "decay",
        label: {
          ar: "الاضمحلال (Decay)",
          en: "Decay",
        },
        role: {
          ar: "عامل أصغر من 1 نحو الصفر",
          en: "Factor below 1 toward zero",
        },
        detail: {
          ar: "نصف عمر يتنصّف كل فترة ولا يبلغ الصفر.",
          en: "Half-life halves each period, never reaching zero.",
        },
        examples: ["80→40→20"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البداية",
          en: "1 · Start",
        },
        body: {
          ar: "بداية واحدة للنموذجين.",
          en: "One start for both models.",
        },
        nodeIndex: 0,
        payload: "100",
      },
      {
        title: {
          ar: "2 · الخطي",
          en: "2 · Linear",
        },
        body: {
          ar: "إضافة ثابتة كل خطوة.",
          en: "Constant addition each step.",
        },
        nodeIndex: 1,
        payload: "200",
      },
      {
        title: {
          ar: "3 · الأسي",
          en: "3 · Exponential",
        },
        body: {
          ar: "ضرب بعامل كل خطوة.",
          en: "Multiplication by a factor each step.",
        },
        nodeIndex: 2,
        payload: "259",
      },
      {
        title: {
          ar: "4 · الاضمحلال",
          en: "4 · Decay",
        },
        body: {
          ar: "تنصيف متكرر نحو الصفر.",
          en: "Repeated halving toward zero.",
        },
        nodeIndex: 3,
        payload: "80→40→20",
      },
    ],
  },
  "math-foundations/logarithms-inverse-rules": {
    title: {
      ar: "محاكاة: لوغاريتم يسأل عن الأس",
      en: "Simulation: a logarithm asking for the exponent",
    },
    intro: {
      ar: "تتبّع سؤالًا عكسيًا من تعريفه إلى قوانينه إلى حل معادلة، وانقر كل عقدة.",
      en: "Follow an inverse question from definition to laws to solving an equation; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "question",
        label: {
          ar: "السؤال العكسي (Inverse Question)",
          en: "Inverse question",
        },
        role: {
          ar: "أي أس يعطي العدد؟",
          en: "What exponent gives the number?",
        },
        detail: {
          ar: "log₂(8) = 3 لأن 2³ = 8.",
          en: "log₂(8) = 3 because 2³ = 8.",
        },
        examples: ["log2(8)=3"],
        hue: 210,
      },
      {
        id: "bases",
        label: {
          ar: "الأساسان المشهوران (Bases)",
          en: "Famous bases",
        },
        role: {
          ar: "عشري log وطبيعي ln",
          en: "Common log and natural ln",
        },
        detail: {
          ar: "log(1000) = 3 رتبة مقدار وln رفيق النمو المستمر.",
          en: "log(1000) = 3 is order of magnitude; ln accompanies continuous growth.",
        },
        examples: ["log, ln"],
        hue: 180,
      },
      {
        id: "laws",
        label: {
          ar: "القوانين (Laws)",
          en: "Laws",
        },
        role: {
          ar: "ضرب جمع وقسمة طرح وقوة معامل",
          en: "Product adds, quotient subtracts, power coefficients",
        },
        detail: {
          ar: "log(xy) = log x + log y ولا قانون لمجموع.",
          en: "log(xy) = log x + log y; no law for a sum.",
        },
        examples: ["log(xy)"],
        hue: 150,
      },
      {
        id: "solve",
        label: {
          ar: "حل أسية (Solve Exponential)",
          en: "Solve exponential",
        },
        role: {
          ar: "لوغاريتم الطرفين",
          en: "Logarithm of both sides",
        },
        detail: {
          ar: "2ˣ = 50 يعطي x ≈ 5.64 باللوغاريتم.",
          en: "2ˣ = 50 gives x ≈ 5.64 by logarithms.",
        },
        examples: ["x≈5.64"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · السؤال",
          en: "1 · Question",
        },
        body: {
          ar: "نسأل عن الأس المجهول.",
          en: "Ask for the unknown exponent.",
        },
        nodeIndex: 0,
        payload: "2^?=8",
      },
      {
        title: {
          ar: "2 · الأساس",
          en: "2 · Base",
        },
        body: {
          ar: "نحدد أساس اللوغاريتم.",
          en: "Fix the logarithm's base.",
        },
        nodeIndex: 1,
        payload: "log2",
      },
      {
        title: {
          ar: "3 · القوانين",
          en: "3 · Laws",
        },
        body: {
          ar: "نطبق قانون الضرب أو القسمة.",
          en: "Apply product or quotient law.",
        },
        nodeIndex: 2,
        payload: "log x+log y",
      },
      {
        title: {
          ar: "4 · الحل",
          en: "4 · Solve",
        },
        body: {
          ar: "نأخذ لوغاريتم الطرفين.",
          en: "Take logarithms of both sides.",
        },
        nodeIndex: 3,
        payload: "x≈5.64",
      },
    ],
  },
  "math-foundations/sequences-series-sigma": {
    title: {
      ar: "محاكاة: متتالية حدودها تُجمع سيغما",
      en: "Simulation: a sequence whose terms sum in sigma",
    },
    intro: {
      ar: "تتبّع نمطًا من فرقه أو نسبته إلى حده العام إلى مجموعه، وانقر كل عقدة.",
      en: "Follow a pattern from difference or ratio to general term to sum; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "pattern",
        label: {
          ar: "النمط (Pattern)",
          en: "Pattern",
        },
        role: {
          ar: "فرق ثابت أم نسبة ثابتة",
          en: "Constant difference or ratio",
        },
        detail: {
          ar: "3,7,11 فرق 4 حسابية و3,6,12 نسبة 2 هندسية.",
          en: "3,7,11 difference 4 arithmetic; 3,6,12 ratio 2 geometric.",
        },
        examples: ["d=4 / r=2"],
        hue: 210,
      },
      {
        id: "general",
        label: {
          ar: "الحد العام (General Term)",
          en: "General term",
        },
        role: {
          ar: "صيغة الحد النوني",
          en: "Formula for the nth term",
        },
        detail: {
          ar: "حسابيًا a₁+(n−1)d وهندسيًا a₁·rⁿ⁻¹.",
          en: "Arithmetic a₁+(n−1)d; geometric a₁·rⁿ⁻¹.",
        },
        examples: ["a_n"],
        hue: 180,
      },
      {
        id: "series",
        label: {
          ar: "المتسلسلة (Series)",
          en: "Series",
        },
        role: {
          ar: "مجموع الحدود بصيغة مغلقة",
          en: "Sum of terms by closed formula",
        },
        detail: {
          ar: "مجموع 1 إلى 100 هو 5050 بحيلة غاوس.",
          en: "Sum 1 to 100 is 5050 by Gauss's trick.",
        },
        examples: ["5050"],
        hue: 150,
      },
      {
        id: "sigma",
        label: {
          ar: "سيغما (Sigma)",
          en: "Sigma",
        },
        role: {
          ar: "اختصار مجموع بمؤشر وحدود",
          en: "Sum abbreviation with index and bounds",
        },
        detail: {
          ar: "Σ من k=1 إلى 50 لـk تساوي 1275.",
          en: "Σ from k=1 to 50 of k equals 1275.",
        },
        examples: ["Σk=1275"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · النمط",
          en: "1 · Pattern",
        },
        body: {
          ar: "نفحص الفروق ثم النسب.",
          en: "Check differences, then ratios.",
        },
        nodeIndex: 0,
        payload: "d / r",
      },
      {
        title: {
          ar: "2 · الحد العام",
          en: "2 · General term",
        },
        body: {
          ar: "نكتب صيغة الحد النوني.",
          en: "Write the nth-term formula.",
        },
        nodeIndex: 1,
        payload: "a_n",
      },
      {
        title: {
          ar: "3 · المجموع",
          en: "3 · Sum",
        },
        body: {
          ar: "نجمع بصيغة مغلقة.",
          en: "Sum by closed formula.",
        },
        nodeIndex: 2,
        payload: "5050",
      },
      {
        title: {
          ar: "4 · سيغما",
          en: "4 · Sigma",
        },
        body: {
          ar: "نكتب المجموع بسيغما.",
          en: "Write the sum in sigma.",
        },
        nodeIndex: 3,
        payload: "Σ",
      },
    ],
  },
  "math-foundations/logic-propositions-truth-tables": {
    title: {
      ar: "محاكاة: قضايا تتركب وجدول يختبرها",
      en: "Simulation: propositions combining, a table testing them",
    },
    intro: {
      ar: "تتبّع قضيتين عبر روابطهما إلى استلزام ونقيضه، وانقر كل عقدة.",
      en: "Follow two propositions through connectives to implication and contrapositive; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "prop",
        label: {
          ar: "القضية (Proposition)",
          en: "Proposition",
        },
        role: {
          ar: "قيمة صدق واحدة",
          en: "One truth value",
        },
        detail: {
          ar: "«7 أولي» صادقة و«2+2=5» كاذبة وكلتاهما قضية.",
          en: "'7 is prime' true, '2+2=5' false; both propositions.",
        },
        examples: ["T / F"],
        hue: 210,
      },
      {
        id: "connect",
        label: {
          ar: "الروابط (Connectives)",
          en: "Connectives",
        },
        role: {
          ar: "نفي ووصل وفصل",
          en: "Negation, conjunction, disjunction",
        },
        detail: {
          ar: "الوصل يحتاج الطرفين والفصل يكفيه طرف.",
          en: "Conjunction needs both; disjunction needs one.",
        },
        examples: ["¬ ∧ ∨"],
        hue: 180,
      },
      {
        id: "imply",
        label: {
          ar: "الاستلزام (Implication)",
          en: "Implication",
        },
        role: {
          ar: "وعد يكذب بمقدمة صادقة ونتيجة كاذبة",
          en: "Promise false only with true premise, false conclusion",
        },
        detail: {
          ar: "مطر بلا مظلة وحده يكسر وعد المظلة.",
          en: "Rain without umbrella alone breaks the umbrella promise.",
        },
        examples: ["p→q"],
        hue: 150,
      },
      {
        id: "contra",
        label: {
          ar: "النقيض (Contrapositive)",
          en: "Contrapositive",
        },
        role: {
          ar: "يكافئ الأصل دائمًا",
          en: "Always equivalent to the original",
        },
        detail: {
          ar: "¬q → ¬p أداة برهان قياسية.",
          en: "¬q → ¬p is a standard proof tool.",
        },
        examples: ["¬q→¬p"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · القضية",
          en: "1 · Proposition",
        },
        body: {
          ar: "نحدد قيمة صدق كل قضية.",
          en: "Fix each proposition's truth value.",
        },
        nodeIndex: 0,
        payload: "T/F",
      },
      {
        title: {
          ar: "2 · الروابط",
          en: "2 · Connectives",
        },
        body: {
          ar: "نركّب بنفي ووصل وفصل.",
          en: "Combine with negation, conjunction, disjunction.",
        },
        nodeIndex: 1,
        payload: "¬∧∨",
      },
      {
        title: {
          ar: "3 · الاستلزام",
          en: "3 · Implication",
        },
        body: {
          ar: "نختبر الوعد بجدول الصدق.",
          en: "Test the promise by truth table.",
        },
        nodeIndex: 2,
        payload: "p→q",
      },
      {
        title: {
          ar: "4 · النقيض",
          en: "4 · Contrapositive",
        },
        body: {
          ar: "نبدّل وننفي للحصول على المكافئ.",
          en: "Swap and negate for the equivalent.",
        },
        nodeIndex: 3,
        payload: "¬q→¬p",
      },
    ],
  },
  "math-foundations/sets-venn-counting-intro": {
    title: {
      ar: "محاكاة: دائرتا فن ومناطقهما",
      en: "Simulation: two Venn circles and their regions",
    },
    intro: {
      ar: "تتبّع مجموعتين عبر اتحادهما وتقاطعهما إلى عدّ بلا تكرار، وانقر كل عقدة.",
      en: "Follow two sets through union and intersection to counting without repetition; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "sets",
        label: {
          ar: "المجموعتان (Sets)",
          en: "Sets",
        },
        role: {
          ar: "عناصر متميزة بلا تكرار",
          en: "Distinct elements, no repetition",
        },
        detail: {
          ar: "A = {2,4,6,8} وB = {4,8,10} في مثالنا.",
          en: "A = {2,4,6,8} and B = {4,8,10} in our example.",
        },
        examples: ["A", "B"],
        hue: 210,
      },
      {
        id: "inter",
        label: {
          ar: "التقاطع (Intersection)",
          en: "Intersection",
        },
        role: {
          ar: "المشترك في كليهما",
          en: "Shared in both",
        },
        detail: {
          ar: "A ∩ B = {4,8} منطقة تداخل الدائرتين.",
          en: "A ∩ B = {4,8}, the circles' overlap region.",
        },
        examples: ["{4,8}"],
        hue: 180,
      },
      {
        id: "union",
        label: {
          ar: "الاتحاد (Union)",
          en: "Union",
        },
        role: {
          ar: "في أي منهما بلا تكرار",
          en: "In either, without repetition",
        },
        detail: {
          ar: "A ∪ B = {2,4,6,8,10} خمسة عناصر.",
          en: "A ∪ B = {2,4,6,8,10}, five elements.",
        },
        examples: ["5 elements"],
        hue: 150,
      },
      {
        id: "count",
        label: {
          ar: "الشمول والاستبعاد (Inclusion-Exclusion)",
          en: "Inclusion-exclusion",
        },
        role: {
          ar: "المشترك عُدّ مرتين فيُطرح",
          en: "Overlap counted twice, subtract once",
        },
        detail: {
          ar: "|A ∪ B| = 4 + 3 − 2 = 5.",
          en: "|A ∪ B| = 4 + 3 − 2 = 5.",
        },
        examples: ["4+3-2=5"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المجموعتان",
          en: "1 · Sets",
        },
        body: {
          ar: "نعرّف المجموعتين وعناصرهما.",
          en: "Define both sets and elements.",
        },
        nodeIndex: 0,
        payload: "A, B",
      },
      {
        title: {
          ar: "2 · التقاطع",
          en: "2 · Intersection",
        },
        body: {
          ar: "نملأ منطقة التداخل أولًا.",
          en: "Fill the overlap region first.",
        },
        nodeIndex: 1,
        payload: "{4,8}",
      },
      {
        title: {
          ar: "3 · الاتحاد",
          en: "3 · Union",
        },
        body: {
          ar: "نجمع المناطق بلا تكرار.",
          en: "Gather regions without repetition.",
        },
        nodeIndex: 2,
        payload: "{2,4,6,8,10}",
      },
      {
        title: {
          ar: "4 · العدّ",
          en: "4 · Count",
        },
        body: {
          ar: "نعدّ بالشمول والاستبعاد.",
          en: "Count by inclusion-exclusion.",
        },
        nodeIndex: 3,
        payload: "5",
      },
    ],
  },
  "math-foundations/trigonometry-unit-circle-intro": {
    title: {
      ar: "محاكاة: نقطة تدور على دائرة الوحدة",
      en: "Simulation: a point rotating on the unit circle",
    },
    intro: {
      ar: "تتبّع زاوية من مثلث قائم إلى نقطة دائرة إلى مركّبتي متجه، وانقر كل عقدة.",
      en: "Follow an angle from right triangle to circle point to vector components; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "triangle",
        label: {
          ar: "المثلث القائم (Right Triangle)",
          en: "Right triangle",
        },
        role: {
          ar: "نسب أضلاع لزاوية",
          en: "Side ratios for an angle",
        },
        detail: {
          ar: "مثلث 3-4-5 جيب زاويته 0.6 وجيب تمامها 0.8.",
          en: "3-4-5 triangle: sine 0.6, cosine 0.8.",
        },
        examples: ["0.6, 0.8"],
        hue: 210,
      },
      {
        id: "circle",
        label: {
          ar: "دائرة الوحدة (Unit Circle)",
          en: "Unit circle",
        },
        role: {
          ar: "نقطة إحداثياها cos وsin",
          en: "Point coordinates cos and sin",
        },
        detail: {
          ar: "عند 90° النقطة (0,1) وعند 0° النقطة (1,0).",
          en: "At 90° point (0,1); at 0° point (1,0).",
        },
        examples: ["(cosθ,sinθ)"],
        hue: 180,
      },
      {
        id: "radian",
        label: {
          ar: "الراديان (Radian)",
          en: "Radian",
        },
        role: {
          ar: "قياس بطول قوس",
          en: "Measure by arc length",
        },
        detail: {
          ar: "π راديان = 180° والدورة الكاملة 2π.",
          en: "π radians = 180°; full turn 2π.",
        },
        examples: ["π=180°"],
        hue: 150,
      },
      {
        id: "vector",
        label: {
          ar: "المتجه (Vector)",
          en: "Vector",
        },
        role: {
          ar: "مركّبتان من طول وزاوية",
          en: "Components from length and angle",
        },
        detail: {
          ar: "طول 10 وزاوية 60° يعطيان (5, 8.66).",
          en: "Length 10, angle 60° give (5, 8.66).",
        },
        examples: ["(5,8.66)"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · المثلث",
          en: "1 · Triangle",
        },
        body: {
          ar: "نحسب نسب الأضلاع.",
          en: "Compute side ratios.",
        },
        nodeIndex: 0,
        payload: "0.6/0.8",
      },
      {
        title: {
          ar: "2 · الدائرة",
          en: "2 · Circle",
        },
        body: {
          ar: "نقرأ النقطة على دائرة الوحدة.",
          en: "Read the unit-circle point.",
        },
        nodeIndex: 1,
        payload: "(cos,sin)",
      },
      {
        title: {
          ar: "3 · الراديان",
          en: "3 · Radians",
        },
        body: {
          ar: "نحوّل الدرجات لراديان.",
          en: "Convert degrees to radians.",
        },
        nodeIndex: 2,
        payload: "π/3",
      },
      {
        title: {
          ar: "4 · المتجه",
          en: "4 · Vector",
        },
        body: {
          ar: "نفكك متجهًا لمركّبتين.",
          en: "Decompose a vector into components.",
        },
        nodeIndex: 3,
        payload: "(5,8.66)",
      },
    ],
  },
  "math-foundations/capstone-modeling-bridge": {
    title: {
      ar: "محاكاة: من بيانات إلى نموذج إلى قرار",
      en: "Simulation: from data to model to decision",
    },
    intro: {
      ar: "تتبّع مشروعك من نقطتي بيانات إلى نموذجين إلى خطأ إلى قرار مقيد، وانقر كل عقدة.",
      en: "Follow your project from two data points to two models to error to constrained decision; click each node.",
    },
    layout: "flow",
    nodes: [
      {
        id: "data",
        label: {
          ar: "البيانات (Data)",
          en: "Data",
        },
        role: {
          ar: "نقطتا بناء ونقطة اختبار",
          en: "Two building points and a test point",
        },
        detail: {
          ar: "1000 عند 0 و1440 عند 4 للبناء و2100 عند 8 للاختبار.",
          en: "1000 at 0 and 1440 at 4 to build; 2100 at 8 to test.",
        },
        examples: ["1000,1440,2100"],
        hue: 210,
      },
      {
        id: "models",
        label: {
          ar: "النموذجان (Models)",
          en: "Models",
        },
        role: {
          ar: "خطي بميل وأسي بعامل نمو",
          en: "Linear by slope, exponential by factor",
        },
        detail: {
          ar: "ميل 110 شهريًا مقابل عامل نمو 1.095 شهريًا.",
          en: "Slope 110 monthly versus growth factor 1.095 monthly.",
        },
        examples: ["110 / 1.095"],
        hue: 180,
      },
      {
        id: "error",
        label: {
          ar: "الخطأ (Error)",
          en: "Error",
        },
        role: {
          ar: "مطلق ونسبي على نقطة اختبار",
          en: "Absolute and relative on a test point",
        },
        detail: {
          ar: "خطي خطؤه 10.5% وأسي 1.3% فيُختار الأسي.",
          en: "Linear error 10.5%, exponential 1.3%; choose exponential.",
        },
        examples: ["1.3%"],
        hue: 150,
      },
      {
        id: "decision",
        label: {
          ar: "القرار المقيد (Decision)",
          en: "Constrained decision",
        },
        role: {
          ar: "سعة وميزانية وأفق صلاحية",
          en: "Capacity, budget, validity horizon",
        },
        detail: {
          ar: "سعة 3000 تُبلغ نحو الشهر 12.1 فالتوسعة قبلها.",
          en: "Capacity 3000 reached about month 12.1; expand before.",
        },
        examples: ["month 12.1"],
        hue: 120,
      },
    ],
    steps: [
      {
        title: {
          ar: "1 · البيانات",
          en: "1 · Data",
        },
        body: {
          ar: "نجمع نقطتي بناء ونقطة اختبار.",
          en: "Gather two building points and a test point.",
        },
        nodeIndex: 0,
        payload: "1000→1440",
      },
      {
        title: {
          ar: "2 · النموذجان",
          en: "2 · Models",
        },
        body: {
          ar: "نبني خطيًا وأسيًا متنافسين.",
          en: "Build competing linear and exponential models.",
        },
        nodeIndex: 1,
        payload: "110/1.095",
      },
      {
        title: {
          ar: "3 · الخطأ",
          en: "3 · Error",
        },
        body: {
          ar: "نحسب خطأ كل نموذج مستقلًا.",
          en: "Compute each model's independent error.",
        },
        nodeIndex: 2,
        payload: "1.3%",
      },
      {
        title: {
          ar: "4 · القرار",
          en: "4 · Decision",
        },
        body: {
          ar: "نقرر تحت قيود وبأفق معلن.",
          en: "Decide under constraints with stated horizon.",
        },
        nodeIndex: 3,
        payload: "expand <12.1",
      },
    ],
  },
};
